import type { SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  sim,
  table,
  vq,
} from "../../science/_helpers.ts";

/* Grade 10 Physics (KICD), Strand 1: Mechanics and Thermal Physics, part A.
 * Sub-strands: introduction to physics, pressure, mechanical properties of materials. g = 10 N/kg. */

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

/** Frozen pressure simulation for questions. */
const solidQ = (force: number, area: number, hide = true): Diagram =>
  sim(
    { kind: "pressure", mode: "solid", force, area, hideResult: hide },
    { interactive: false },
  );
const liquidQ = (depth: number, density: number, hide = true): Diagram =>
  sim(
    { kind: "pressure", mode: "liquid", depth, density, hideResult: hide },
    { interactive: false },
  );

/** Force-extension graph with a straight elastic part and a curved part beyond the elastic limit. */
const hookeGraph: Diagram = {
  type: "graph",
  xRange: [0, 12],
  yRange: [0, 18],
  step: 2,
  xLabel: "Extension (cm)",
  yLabel: "Force (N)",
  lines: [
    { from: [0, 0], to: [6, 12] },
    { from: [6, 12], to: [10, 15] },
  ],
  points: [
    { x: 0, y: 0, label: "A" },
    { x: 3, y: 6, label: "D" },
    { x: 6, y: 12, label: "B" },
    { x: 10, y: 15, label: "C" },
  ],
  caption: "Force-extension graph of a steel spring.",
};

/* ================================================================== */
/* 1. Introduction to Physics                                          */
/* ================================================================== */

const scientificMethod = flow("The scientific method in physics", [
  [
    "Observe",
    "Notice something, such as a heavy matatu sinking deeper into soft ground than a light car.",
    "eye",
  ],
  [
    "Ask a question",
    "Turn the observation into a question that can be tested, for example: does a smaller contact area give more pressure?",
    "search",
  ],
  [
    "Make a hypothesis",
    "Suggest a testable answer: the smaller the area, the greater the pressure.",
    "bulb",
  ],
  [
    "Carry out an experiment",
    "Test the idea by changing one variable at a time and keeping the others fixed.",
    "beaker",
  ],
  [
    "Record and analyse results",
    "Collect measurements in a table, draw graphs and look for patterns.",
    "ruler",
  ],
  [
    "Make a conclusion",
    "State whether the results support the hypothesis, then report your findings.",
    "check",
  ],
]);

const whatIsPhysics = makeConcept({
  slug: "what-is-physics",
  title: "What is physics?",
  summary:
    "Define physics, name its branches, link it to other subjects and careers, and describe the scientific method.",
  lesson: {
    objectives: [
      "Define physics and name its main branches",
      "Relate physics to other subjects such as chemistry, biology, mathematics and geography",
      "Identify careers that use physics",
      "Describe the steps of the scientific method",
    ],
    explanation: [
      "Physics is the branch of science that studies matter, energy and the way they interact. It tries to explain how things move, why they heat up, how light and sound travel and how electricity flows. Physics uses careful measurements and mathematics, so many physics ideas are written as equations such as $P=\\frac{F}{A}$.",
      "Physics has many branches. Mechanics studies motion and forces. Thermal physics studies heat and temperature. Optics studies light. Acoustics studies sound. Electricity and magnetism study charges, currents and magnets. Atomic and nuclear physics study the structure of atoms. Each branch is linked, for example a solar water heater in Eldoret uses thermal physics, optics and energy ideas together.",
      "Physics links to other subjects. In chemistry it explains atoms and energy changes. In biology it explains lenses in the eye, blood pressure and how bats use sound. In mathematics it provides real problems for equations and graphs. In geography it explains weather, atmospheric pressure and earthquakes.",
      "Many careers use physics: engineers who design bridges and KPLC power lines, pilots, radiographers who use X-rays, solar technicians, meteorologists, architects and mechanics. Learning physics also builds skills of careful observation, problem solving and logical thinking.",
      "Physicists work by the scientific method. They observe, ask a question, suggest a hypothesis, test it by experiment, analyse the results and make a conclusion. A hypothesis that fails the test is changed or rejected.",
    ],
    keyFacts: [
      {
        title: "Physics",
        statement: "The study of matter, energy and their interactions.",
      },
      {
        title: "Main branches",
        statement:
          "Mechanics, thermal physics, optics, acoustics, electricity and magnetism, atomic and nuclear physics.",
      },
      {
        title: "Scientific method",
        statement:
          "Observe, question, hypothesis, experiment, analyse, conclude.",
      },
    ],
    workedExample: {
      problem:
        "A student notices that a sharp panga cuts better than a blunt one. Use the scientific method to plan a test.",
      steps: [
        "Observation: the sharp panga cuts easily, the blunt one does not.",
        "Question: does a smaller edge area make cutting easier?",
        "Hypothesis: the smaller the area of the edge, the greater the pressure and the easier the cut.",
        "Experiment: push a sharp and a blunt blade with the same force into soft soap and compare the depth.",
        "Conclusion: if the sharp blade goes deeper, the hypothesis is supported.",
      ],
      answer:
        "The sharp blade has a smaller area, so it gives greater pressure for the same force",
      diagram: scientificMethod,
    },
    commonMistakes: [
      "Saying physics only deals with calculations; it also involves observation and experiment",
      "Mixing up branches, for example giving optics as the study of sound",
      "Thinking a hypothesis is a proven fact instead of a testable suggestion",
    ],
    realLifeLink:
      "A solar technician in Kisumu uses physics to choose the angle of a solar panel, and a radiographer in Nairobi uses it to take X-ray pictures safely.",
    diagrams: [
      img(
        IMG.labApparatus,
        "Common laboratory apparatus",
        "Physics is learnt by observing and measuring in the laboratory.",
      ),
      table(
        ["Branch", "What it studies", "Example"],
        [
          ["Mechanics", "Motion and forces", "A matatu braking"],
          [
            "Thermal physics",
            "Heat and temperature",
            "Water boiling on a jiko",
          ],
          ["Optics", "Light", "A mirror on a matatu"],
          ["Acoustics", "Sound", "A radio speaker"],
          [
            "Electricity and magnetism",
            "Charges, currents, magnets",
            "A KPLC power line",
          ],
        ],
        "Branches of physics",
      ),
      scientificMethod,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Physics",
      statement: "The study of matter, energy and their interactions.",
    },
    {
      kind: "principle",
      title: "Scientific method",
      statement:
        "A hypothesis is tested by experiment and accepted only if the results support it.",
    },
  ],
  questions: [
    vq({
      key: "phy10-intro-1",
      difficulty: "foundation",
      prompt: "Physics is best defined as the study of:",
      diagram: img(IMG.labApparatus, "Laboratory apparatus"),
      answer: mcq(
        [
          "Living things and their habitats",
          "Matter, energy and their interactions",
          "Substances and their reactions only",
          "Rocks and landforms",
        ],
        1,
      ),
      finalAnswer: "Matter, energy and their interactions",
      steps: [
        s(
          "Matter, energy and their interactions",
          "This is the definition of physics.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-intro-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What does the branch called optics study (the cell marked ?)?",
      diagram: table(
        ["Branch", "What it studies"],
        [
          ["Mechanics", "Motion and forces"],
          ["Optics", "?"],
          ["Acoustics", "Sound"],
        ],
      ),
      answer: mcq(["Heat", "Light", "Magnets", "Atoms"], 1),
      finalAnswer: "Light",
      steps: [
        s(
          "Optics studies light",
          "Mirrors, lenses and rays belong to optics.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-intro-3",
      difficulty: "standard",
      prompt:
        "A solar technician installs solar panels on a school. Which physics idea does the technician mainly use (the cell marked ?)?",
      diagram: table(
        ["Career", "Physics idea used"],
        [
          ["Radiographer", "X-rays"],
          ["Pilot", "Forces and flight"],
          ["Solar technician", "?"],
        ],
      ),
      answer: mcq(
        [
          "Electricity and energy conversion",
          "Cell division",
          "Acid-base reactions",
          "Soil formation",
        ],
        0,
      ),
      finalAnswer: "Electricity and energy conversion",
      steps: [
        s(
          "Solar panels change light energy into electrical energy",
          "This is an energy conversion in electricity.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-intro-4",
      difficulty: "standard",
      prompt: "Name the branch of physics that studies heat and temperature.",
      answer: text(
        "thermal physics",
        "thermal",
        "heat",
        "thermodynamics",
        "heat physics",
      ),
      finalAnswer: "Thermal physics",
      steps: [
        s("Thermal physics", "It deals with heat and temperature.", "B1"),
      ],
    }),
    vq({
      key: "phy10-intro-5",
      difficulty: "standard",
      prompt:
        "Study the table linking physics to other subjects. What is the link to geography (the cell marked ?)?",
      diagram: table(
        ["Subject", "Link to physics"],
        [
          ["Biology", "Lenses in the eye and microscope"],
          ["Mathematics", "Equations and graphs for calculations"],
          ["Geography", "?"],
        ],
      ),
      answer: mcq(
        [
          "Atmospheric pressure and weather",
          "Balancing chemical equations",
          "Cell structure",
          "Writing essays",
        ],
        0,
      ),
      finalAnswer: "Atmospheric pressure and weather",
      steps: [
        s(
          "Atmospheric pressure affects weather",
          "Weather forecasting uses pressure, temperature and wind.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-intro-6",
      difficulty: "advanced",
      prompt:
        "A student wants to find out if a hotter jiko boils water faster. The flow chart of the scientific method has a missing step (marked ?). Name the missing step.",
      diagram: flow("Scientific method", [
        ["Observe", "Water on a hot jiko boils quickly."],
        ["Ask a question", "Does a hotter jiko boil water faster?"],
        ["Make a hypothesis", "A hotter jiko boils water faster."],
        ["?"],
        ["Record and analyse results", "Compare boiling times in a table."],
        ["Make a conclusion", "State if the hypothesis is supported."],
      ]),
      answer: text(
        "experiment",
        "carry out an experiment",
        "do an experiment",
        "perform an experiment",
        "experimenting",
        "testing",
        "test the hypothesis",
        "carry out experiment",
      ),
      finalAnswer: "Carry out an experiment",
      steps: [
        s(
          "A hypothesis must be tested",
          "The step after the hypothesis is testing it.",
          "B1",
        ),
        s(
          "Carry out an experiment",
          "Boil equal amounts of water on jikos of different heat and time them.",
          "B1",
        ),
      ],
    }),
  ],
});

const labSafetyFire = net(
  "Responding to a fire in the laboratory",
  [
    ["start", "Fire starts in lab", 0.5, 0.1, "flame", "store"],
    ["small", "Is the fire small?", 0.5, 0.42, "warning", "decision"],
    ["yes", "Use sand or fire blanket", 0.2, 0.82, "shield", "result"],
    ["no", "Raise alarm and evacuate", 0.8, 0.82, "people", "result"],
  ],
  [
    ["start", "small"],
    ["small", "yes", "Yes"],
    ["small", "no", "No"],
  ],
  [
    [
      "Stay calm and assess",
      "Decide quickly whether the fire is small and can be controlled safely.",
    ],
    [
      "Small fire",
      "Smother it with sand or a fire blanket. Switch off gas and electricity if it is safe.",
    ],
    [
      "Large fire",
      "Raise the alarm, leave through the nearest exit and never use a lift or go back for belongings.",
    ],
  ],
);

const labSafety = makeConcept({
  slug: "laboratory-safety",
  title: "Laboratory safety",
  summary:
    "Follow laboratory rules, read hazard symbols, respond to fires and accidents and use first aid correctly.",
  lesson: {
    objectives: [
      "State the main rules for working safely in a laboratory",
      "Identify common hazard symbols",
      "Choose the correct fire-fighting equipment for different fires",
      "Describe basic first aid for burns, cuts and spills",
    ],
    explanation: [
      "A laboratory has hot objects, electricity, glass and chemicals, so rules protect everyone. Do not eat, drink or run. Wear a lab coat and tie back long hair. Never taste chemicals, and smell them only by wafting the vapour towards you. Read the instructions before starting and report breakages and injuries to the teacher at once.",
      "Hazard symbols warn you about danger. A flame means flammable, a skull and crossbones means toxic (poisonous), a test tube dripping on a hand means corrosive, and an exclamation mark means harmful or irritant. Containers must carry the right label, and chemicals must be stored in a cool, locked place.",
      "Use the right extinguisher for each fire. Water is for wood, paper and cloth fires, but never for electrical or oil fires. Carbon dioxide and dry powder extinguishers are used for electrical and liquid fires. Sand and a fire blanket smother small fires and burning oil. A person whose clothes catch fire should stop, drop and roll.",
      "First aid is quick help given before a doctor arrives. For a burn, cool it under running water for at least 10 minutes. For a cut, press with a clean cloth to stop bleeding. For acid on the skin, rinse with plenty of water. Always dilute acids by adding acid slowly to water, never water to acid, and point the mouth of a heated test tube away from people.",
    ],
    keyFacts: [
      {
        title: "Flame symbol",
        statement: "Flammable substance that catches fire easily.",
      },
      {
        title: "Electrical fires",
        statement: "Use carbon dioxide or dry powder; never water.",
      },
      {
        title: "Diluting acids",
        statement: "Add acid slowly to water, never water to acid.",
      },
    ],
    workedExample: {
      problem:
        "Dilute sulphuric acid is spilled on a student's hand in the laboratory. State what should be done.",
      steps: [
        "Tell the teacher immediately so that help is organised.",
        "Rinse the hand under running water for several minutes to dilute and wash away the acid.",
        "Remove any contaminated clothing or jewellery and seek medical attention.",
      ],
      answer:
        "Rinse with plenty of running water, tell the teacher and seek medical help",
    },
    commonMistakes: [
      "Using water on an electrical fire or burning oil",
      "Adding water to concentrated acid instead of acid to water",
      "Tasting chemicals or sniffing them directly from the container",
    ],
    realLifeLink:
      "The same rules protect a mechanic in a Gikomba garage, where oil, fuel and electricity are always close together.",
    diagrams: [
      img(
        IMG.labSafety,
        "Laboratory safety signs and rules",
        "Know where the exits, extinguishers and first aid box are.",
      ),
      img(
        IMG.fireSafety,
        "Fire safety equipment",
        "Sand, a fire blanket and extinguishers.",
      ),
      labSafetyFire,
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Acid dilution",
      statement: "Always add acid to water slowly, with stirring.",
    },
    {
      kind: "principle",
      title: "Right extinguisher",
      statement: "Match the fire-fighting equipment to the type of fire.",
    },
  ],
  questions: [
    vq({
      key: "phy10-safety-1",
      difficulty: "foundation",
      prompt:
        "Study the table of hazard symbols. What does the flame symbol mean (the cell marked ?)?",
      diagram: table(
        ["Symbol", "Meaning"],
        [
          ["Flame", "?"],
          ["Skull and crossbones", "Toxic"],
          ["Test tube dripping on a hand", "Corrosive"],
        ],
        "Hazard symbols",
      ),
      answer: mcq(["Flammable", "Corrosive", "Toxic", "Safe to use"], 0),
      finalAnswer: "Flammable",
      steps: [
        s(
          "Flame means the substance catches fire easily",
          "It is flammable.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-safety-2",
      difficulty: "foundation",
      prompt:
        "A learner's clothes catch fire in the laboratory. What should the learner do first?",
      diagram: img(IMG.fireSafety, "Fire safety equipment and actions"),
      answer: mcq(
        [
          "Run to the door",
          "Stop, drop and roll",
          "Pour paraffin on the flames",
          "Fan the flames",
        ],
        1,
      ),
      finalAnswer: "Stop, drop and roll",
      steps: [
        s(
          "Stop, drop and roll",
          "This smothers the flames and stops the fire spreading.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-safety-3",
      difficulty: "standard",
      prompt:
        "Study the table. Which extinguisher is suitable for an electrical fire (the cell marked ?)?",
      diagram: table(
        ["Type of fire", "Suitable equipment"],
        [
          ["Wood and paper", "Water"],
          ["Electrical", "?"],
          ["Burning oil", "Sand or foam"],
        ],
      ),
      answer: mcq(["Water", "Carbon dioxide", "Wet cloth", "Soda"], 1),
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "Water conducts electricity and would cause shock",
          "So water must not be used.",
          "B1",
        ),
        s(
          "Carbon dioxide extinguisher",
          "It does not conduct electricity.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-safety-4",
      difficulty: "standard",
      prompt:
        "Name the item, made of thick cloth, used to smother a small fire on a bench or on a person.",
      diagram: img(IMG.fireSafety, "Fire safety equipment"),
      answer: text("fire blanket", "a fire blanket", "blanket", "fire-blanket"),
      finalAnswer: "Fire blanket",
      steps: [
        s("Fire blanket", "It cuts off the oxygen supply to the fire.", "B1"),
      ],
    }),
    vq({
      key: "phy10-safety-5",
      difficulty: "standard",
      prompt:
        "A small fire starts in a beaker. Using the flow chart, what should you do at the box marked ?",
      diagram: net(
        "Responding to a fire in the laboratory",
        [
          ["start", "Fire starts in lab", 0.5, 0.1, "flame", "store"],
          ["small", "Is the fire small?", 0.5, 0.42, "warning", "decision"],
          ["yes", "?", 0.2, 0.82, undefined, "result"],
          ["no", "Raise alarm and evacuate", 0.8, 0.82, "people", "result"],
        ],
        [
          ["start", "small"],
          ["small", "yes", "Yes"],
          ["small", "no", "No"],
        ],
        [["Decide", "Is the fire small and controllable?"]],
      ),
      answer: mcq(
        [
          "Pour water on it",
          "Smother it with sand or a fire blanket",
          "Ignore it",
          "Carry the beaker outside",
        ],
        1,
      ),
      finalAnswer: "Smother it with sand or a fire blanket",
      steps: [
        s(
          "The fire is small, so follow the Yes arrow",
          "Small fires can be controlled.",
          "B1",
        ),
        s(
          "Smother with sand or a fire blanket",
          "This removes the oxygen supply.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-safety-6",
      difficulty: "advanced",
      prompt:
        "A student must prepare dilute sulphuric acid from the concentrated acid. Which procedure is the safest?",
      diagram: img(IMG.labSafety, "Laboratory safety signs and rules"),
      answer: mcq(
        [
          "Pour water quickly into the acid",
          "Add the acid slowly to water while stirring",
          "Pour both liquids together at the same time",
          "Heat the acid first, then add water",
        ],
        1,
      ),
      finalAnswer: "Add the acid slowly to water while stirring",
      steps: [
        s(
          "Mixing acid and water gives out a lot of heat",
          "Adding water to acid can make it spit.",
          "B1",
        ),
        s(
          "Add acid slowly to a larger volume of water",
          "The water absorbs the heat safely.",
          "B1",
        ),
        s("Stir while adding", "Heat spreads evenly.", "B1"),
      ],
    }),
  ],
});

const prefixTable = table(
  ["Prefix", "Symbol", "Multiply by"],
  [
    ["mega", "M", "1 000 000"],
    ["kilo", "k", "1 000"],
    ["centi", "c", "0.01"],
    ["milli", "m", "0.001"],
    ["micro", "µ", "0.000001"],
  ],
  "SI prefixes",
);

const siUnits = makeConcept({
  slug: "si-units-and-measurement",
  title: "SI units and measurement",
  summary:
    "Use base and derived SI units, prefixes and conversions, and choose suitable measuring instruments.",
  lesson: {
    objectives: [
      "State the SI base units for length, mass, time, temperature and current",
      "Use prefixes and convert between units",
      "Express derived units such as area, volume and speed",
      "Select suitable instruments for measuring length, mass, time and volume",
    ],
    explanation: [
      "A physical quantity is something that can be measured. It has a number and a unit. The International System of Units (SI) gives each base quantity one unit: length in metres (m), mass in kilograms (kg), time in seconds (s), temperature in kelvin (K) and electric current in amperes (A).",
      "Derived quantities are made by combining base units. Area is in $\\text{m}^2$, volume in $\\text{m}^3$, density in $\\text{kg/m}^3$, speed in $\\text{m/s}$ and force in newtons (N), where $1\\ \\text{N}=1\\ \\text{kg m/s}^2$. Pressure is in pascals, where $1\\ \\text{Pa}=1\\ \\text{N/m}^2$.",
      "Prefixes make very large or very small numbers easy to write: kilo means 1 000, centi means 0.01, milli means 0.001 and micro means 0.000001. To convert, multiply or divide by the correct factor. Remember that $1\\ \\text{m}^2=10\\,000\\ \\text{cm}^2$ and $1\\ \\text{m}^3=1\\,000\\,000\\ \\text{cm}^3$. To change km/h to m/s, multiply by $\\frac{1000}{3600}$, or divide by 3.6.",
      "Choose an instrument that gives enough accuracy. A metre rule measures lengths to the nearest mm, vernier callipers to 0.1 mm and a micrometer screw gauge to 0.01 mm. A beam balance measures mass, a stopwatch measures time and a measuring cylinder measures liquid volume. Read a measuring cylinder with your eye level with the bottom of the meniscus to avoid parallax error.",
    ],
    keyFacts: [
      {
        title: "SI base units",
        statement:
          "m, kg, s, K and A for length, mass, time, temperature and current.",
      },
      {
        title: "Volume conversion",
        statement: "$1\\ \\text{m}^3=1\\,000\\,000\\ \\text{cm}^3$.",
      },
      { title: "Speed conversion", statement: "km/h to m/s: divide by 3.6." },
    ],
    workedExample: {
      problem:
        "A tank holds 1 500 000 cm³ of water. Express its volume in m³, and convert 36 km/h to m/s.",
      steps: [
        "$1\\ \\text{m}^3=1\\,000\\,000\\ \\text{cm}^3$.",
        "Volume $=\\frac{1\\,500\\,000}{1\\,000\\,000}=1.5\\ \\text{m}^3$.",
        "Speed: $36\\ \\text{km/h}=\\frac{36\\times1000}{3600}=10\\ \\text{m/s}$.",
      ],
      answer: "1.5 m³ and 10 m/s",
    },
    commonMistakes: [
      "Using 100 instead of 1 000 000 when changing cm³ to m³",
      "Dividing by 3.6 to change m/s to km/h instead of multiplying",
      "Writing a number without its unit",
    ],
    realLifeLink:
      "A fuel pump in Mombasa sells petrol in litres, while a matatu speed limit of 80 km/h is the same as about 22 m/s.",
    diagrams: [
      table(
        ["Quantity", "SI unit", "Symbol"],
        [
          ["Length", "metre", "m"],
          ["Mass", "kilogram", "kg"],
          ["Time", "second", "s"],
          ["Temperature", "kelvin", "K"],
          ["Electric current", "ampere", "A"],
        ],
        "SI base units",
      ),
      prefixTable,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "SI units",
      statement: "Length m, mass kg, time s, temperature K, current A.",
    },
    {
      kind: "formula",
      title: "Volume conversion",
      statement: "$1\\ \\text{m}^3=10^6\\ \\text{cm}^3$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-units-1",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the SI unit of mass (the cell marked ?)?",
      diagram: table(
        ["Quantity", "SI unit"],
        [
          ["Length", "metre"],
          ["Mass", "?"],
          ["Time", "second"],
        ],
      ),
      answer: mcq(["Gram", "Kilogram", "Newton", "Tonne"], 1),
      finalAnswer: "Kilogram",
      steps: [
        s(
          "The SI unit of mass is the kilogram",
          "Gram is not the base unit.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-units-2",
      difficulty: "foundation",
      prompt:
        "A road from Nakuru to a trading centre is 3.2 km long. Express this length in metres.",
      diagram: prefixTable,
      answer: num(3200, "m"),
      finalAnswer: "3 200 m",
      steps: [
        s("1 km = 1 000 m", "Kilo means 1 000.", "M1"),
        s("$3.2\\times1000=3200$ m", "Multiply with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-units-3",
      difficulty: "standard",
      prompt:
        "A packet of sugar has a mass of 450 g. Express this mass in kilograms.",
      answer: num(0.45, "kg"),
      finalAnswer: "0.45 kg",
      steps: [
        s("1 kg = 1 000 g", "Divide grams by 1 000.", "M1"),
        s("$\\frac{450}{1000}=0.45$ kg", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-units-4",
      difficulty: "standard",
      prompt:
        "Complete the table. Find the speed of the matatu in m/s (the cell marked ?).",
      diagram: table(
        ["Vehicle", "Speed (km/h)", "Speed (m/s)"],
        [
          ["Bicycle", "18", "5"],
          ["Matatu", "72", "?"],
        ],
      ),
      answer: num(20, "m/s"),
      finalAnswer: "20 m/s",
      steps: [
        s(
          "Divide km/h by 3.6, as the bicycle row shows ($18\\div3.6=5$)",
          "Method for converting speed.",
          "M1",
        ),
        s("$72\\div3.6=20$ m/s", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-units-5",
      difficulty: "standard",
      prompt:
        "A water trough in the shape of a cuboid is shown. Find its volume in m³.",
      diagram: {
        type: "solid",
        shape: "cuboid",
        labels: { length: "25 cm", width: "10 cm", height: "10 cm" },
        dims: [2.5, 1, 1],
      },
      answer: num(0.0025, "m³", 0.00001),
      finalAnswer: "0.0025 m³",
      steps: [
        s(
          "$V=25\\times10\\times10=2500$ cm³",
          "Volume of a cuboid in cm³.",
          "M1",
        ),
        s("$1\\ \\text{m}^3=1\\,000\\,000$ cm³", "Conversion factor.", "B1"),
        s(
          "$\\frac{2500}{1\\,000\\,000}=0.0025$ m³",
          "Convert with unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-units-6",
      difficulty: "advanced",
      prompt:
        "A matatu covers 90 km in 1.5 hours. Find its average speed in m/s, correct to 2 decimal places.",
      answer: num(16.67, "m/s", 0.05),
      finalAnswer: "16.67 m/s",
      steps: [
        s("Distance $=90\\times1000=90\\,000$ m", "Convert km to m.", "B1"),
        s("Time $=1.5\\times3600=5400$ s", "Convert hours to seconds.", "B1"),
        s(
          "Speed $=\\frac{90\\,000}{5400}=16.67$ m/s",
          "Distance divided by time, with unit.",
          "M1 A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 2. Pressure                                                         */
/* ================================================================== */

const pressureSolids = makeConcept({
  slug: "pressure-in-solids",
  title: "Pressure in solids",
  summary:
    "Define pressure, use $P=\\frac{F}{A}$ and explain how area changes the pressure produced by a force.",
  lesson: {
    objectives: [
      "Define pressure and state its SI unit",
      "Calculate pressure using $P=\\frac{F}{A}$",
      "Convert between cm² and m²",
      "Explain how to increase or reduce pressure in everyday situations",
    ],
    explanation: [
      "Pressure is the force acting normally (at right angles) on a surface per unit area: $P=\\frac{F}{A}$. The SI unit is the pascal (Pa), where $1\\ \\text{Pa}=1\\ \\text{N/m}^2$. A large pressure means a large force is concentrated on a small area.",
      "When a solid rests on a surface, the force is its weight $W=mg$, with $g=10$ N/kg. A 50 kg sack of maize weighs 500 N. If the same sack is placed on its narrow side the area is small and the pressure is large; on its wide side the pressure is smaller, though the force is the same.",
      "To increase pressure, reduce the area (sharpen a jembe or panga, use a pointed nail, a needle or a knife edge). To reduce pressure, increase the area (wide tractor tyres, a camel's broad feet, snow shoes, wide straps on a heavy bag, and railway sleepers under the track).",
      "Always change the area to $\\text{m}^2$ before calculating in pascals. Since $1\\ \\text{m}^2=10\\,000\\ \\text{cm}^2$, an area of 5 cm² is $0.0005\\ \\text{m}^2$. Use the simulation to see how changing the force and the area changes the pressure.",
    ],
    keyFacts: [
      {
        title: "Pressure",
        statement: "$P=\\frac{F}{A}$, measured in pascals (Pa).",
      },
      { title: "Pascal", statement: "$1\\ \\text{Pa}=1\\ \\text{N/m}^2$." },
      {
        title: "Weight",
        statement:
          "$W=mg$ with $g=10$ N/kg; weight is the force a solid exerts on its support.",
      },
    ],
    workedExample: {
      problem:
        "A student of mass 60 kg stands on both feet. Each foot has an area of 0.02 m². Find the pressure on the floor.",
      diagram: solidQ(600, 0.04, false),
      steps: [
        "Force $=mg=60\\times10=600$ N.",
        "Total area $=2\\times0.02=0.04\\ \\text{m}^2$.",
        "$P=\\frac{F}{A}=\\frac{600}{0.04}=15\\,000$ Pa.",
      ],
      answer: "15 000 Pa",
    },
    commonMistakes: [
      "Leaving the area in cm² and getting a pressure that is 10 000 times too large",
      "Using the mass in kg as the force instead of the weight in newtons",
      "Using the area of only one foot when the person stands on both",
    ],
    realLifeLink:
      "A farmer sharpens a jembe so that the small blade area gives a large pressure, and a tractor in Kitale uses wide tyres so that it does not sink in wet soil.",
    diagrams: [
      sim(
        { kind: "pressure", mode: "solid", force: 600, area: 0.04 },
        { caption: "Change the force and the area and watch the pressure." },
      ),
      img(
        IMG.machines,
        "Machines and tools used in daily life",
        "Tools use small areas to give large pressure.",
      ),
    ],
  },
  principles: [
    { kind: "formula", title: "Pressure", statement: "$P=\\frac{F}{A}$." },
    {
      kind: "definition",
      title: "Pascal",
      statement: "One pascal is a pressure of one newton on each square metre.",
    },
  ],
  questions: [
    vq({
      key: "phy10-press-1",
      difficulty: "foundation",
      prompt: "The SI unit of pressure, shown in the simulation, is the:",
      diagram: solidQ(100, 0.5),
      answer: mcq(["Newton", "Joule", "Pascal", "Watt"], 2),
      finalAnswer: "Pascal",
      steps: [
        s(
          "Pressure is measured in pascals (N/m²)",
          "The pascal is the SI unit of pressure.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-2",
      difficulty: "foundation",
      prompt:
        "A force of 200 N acts on an area of 0.5 m², as shown. Find the pressure.",
      diagram: solidQ(200, 0.5),
      answer: num(400, "Pa"),
      finalAnswer: "400 Pa",
      steps: [
        s("$P=\\frac{F}{A}$", "Write the formula.", "M1"),
        s("$P=\\frac{200}{0.5}=400$ Pa", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-3",
      difficulty: "standard",
      prompt:
        "A sack of maize of mass 50 kg rests on its base of area 0.25 m², as shown. Find the pressure it exerts on the floor.",
      diagram: solidQ(500, 0.25),
      answer: num(2000, "Pa"),
      finalAnswer: "2 000 Pa",
      steps: [
        s(
          "$F=mg=50\\times10=500$ N",
          "Weight is the force on the floor.",
          "B1",
        ),
        s("$P=\\frac{500}{0.25}$", "Substitute into $P=\\frac{F}{A}$.", "M1"),
        s("$P=2000$ Pa", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-4",
      difficulty: "standard",
      prompt:
        "A force of 300 N is applied on the head of a nail whose tip has an area of 5 cm². Find the pressure at the tip, in pascals.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Force", "300 N"],
          ["Area of tip", "5 cm²"],
          ["Pressure", "?"],
        ],
      ),
      answer: num(600000, "Pa"),
      finalAnswer: "600 000 Pa",
      steps: [
        s(
          "$5\\ \\text{cm}^2=\\frac{5}{10\\,000}=0.0005\\ \\text{m}^2$",
          "Convert the area to m².",
          "B1",
        ),
        s("$P=\\frac{300}{0.0005}$", "Substitute into $P=\\frac{F}{A}$.", "M1"),
        s("$P=600\\,000$ Pa", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-5",
      difficulty: "standard",
      prompt:
        "The table compares the pressure of a tractor of weight 20 000 N on soil. Why are wide tyres preferred on muddy farms?",
      diagram: table(
        ["Tyres", "Contact area (m²)", "Pressure on soil (Pa)"],
        [
          ["Narrow", "0.2", "100 000"],
          ["Wide", "0.8", "25 000"],
        ],
      ),
      answer: mcq(
        [
          "Wide tyres increase the weight of the tractor",
          "Wide tyres increase the area, so the pressure on the soil is smaller",
          "Wide tyres increase the pressure so the tractor grips",
          "Wide tyres make the tractor lighter",
        ],
        1,
      ),
      finalAnswer:
        "Wide tyres increase the area, so the pressure on the soil is smaller",
      steps: [
        s("Weight stays the same", "The force does not change.", "B1"),
        s(
          "Larger area gives smaller pressure, so the tractor sinks less",
          "$P=\\frac{F}{A}$.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-6",
      difficulty: "advanced",
      prompt:
        "A girl of mass 45 kg stands on one foot of area 150 cm², as shown. Find the pressure she exerts on the ground, in pascals.",
      diagram: solidQ(450, 0.015),
      answer: num(30000, "Pa"),
      finalAnswer: "30 000 Pa",
      steps: [
        s("$F=45\\times10=450$ N", "Weight of the girl.", "B1"),
        s(
          "$A=\\frac{150}{10\\,000}=0.015\\ \\text{m}^2$",
          "Convert cm² to m².",
          "B1",
        ),
        s(
          "$P=\\frac{450}{0.015}=30\\,000$ Pa",
          "Substitute with the unit.",
          "M1 A1",
        ),
      ],
    }),
  ],
});

const densityTable = table(
  ["Liquid", "Density (kg/m³)"],
  [
    ["Paraffin", "800"],
    ["Water", "1000"],
    ["Sea water", "1030"],
    ["Mercury", "13 600"],
  ],
  "Densities of some liquids",
);

const pressureLiquids = makeConcept({
  slug: "pressure-in-liquids",
  title: "Pressure in liquids",
  summary:
    "Explain how liquid pressure depends on depth and density and calculate it using $P=h\\rho g$.",
  lesson: {
    objectives: [
      "State the factors that affect pressure in a liquid",
      "Use $P=h\\rho g$ to calculate liquid pressure",
      "Explain why pressure acts in all directions and is equal at the same depth",
      "Explain why dam walls are thicker at the bottom",
    ],
    explanation: [
      "A liquid has weight, so it presses on the bottom and the sides of its container. Pressure at a point inside a liquid acts in all directions and is the same at all points at the same depth in the same liquid. It does not depend on the shape of the container or the area of the surface.",
      "Take a column of liquid of height $h$ and area $A$. Its volume is $Ah$, its mass is $\\rho Ah$ and its weight is $\\rho Ahg$. The pressure at the bottom is weight divided by area, so $P=h\\rho g$. Here $h$ is the depth in metres, $\\rho$ is the density in $\\text{kg/m}^3$ and $g=10$ N/kg.",
      "So pressure increases with depth and with the density of the liquid. Mercury, with a density of 13 600 kg/m³, gives a much larger pressure than water at the same depth. At a depth of 10 m in fresh water the pressure from the water is $10\\times1000\\times10=100\\,000$ Pa, about the same as the atmosphere.",
      "Dam walls such as those at Masinga and Kiambere are built thicker at the bottom because the pressure is greatest there. A diver in Lake Victoria feels a larger pressure on the ears at greater depth. Water in a tower flows with force from a low tap because the depth of water above it is large.",
    ],
    keyFacts: [
      { title: "Liquid pressure", statement: "$P=h\\rho g$." },
      {
        title: "Depends on",
        statement:
          "Depth and density only, not the shape or area of the container.",
      },
      {
        title: "Same depth",
        statement:
          "Pressure is equal at all points at the same depth in a liquid at rest.",
      },
    ],
    workedExample: {
      problem:
        "Find the pressure due to the water on a diver 12 m below the surface of Lake Victoria (density 1000 kg/m³).",
      diagram: liquidQ(12, 1000, false),
      steps: [
        "$P=h\\rho g$.",
        "$P=12\\times1000\\times10$.",
        "$P=120\\,000$ Pa.",
      ],
      answer: "120 000 Pa",
    },
    commonMistakes: [
      "Using the volume of the liquid instead of the depth",
      "Forgetting to multiply by $g$",
      "Thinking a wider container gives a larger pressure at the same depth",
    ],
    realLifeLink:
      "The wall of Masinga Dam is thickest at the bottom because the water pressure is greatest deep down.",
    diagrams: [
      sim(
        { kind: "pressure", mode: "liquid", depth: 12, density: 1000 },
        { caption: "Increase the depth or density to see the pressure grow." },
      ),
      densityTable,
      {
        type: "lineGraph",
        categories: ["0 m", "5 m", "10 m", "15 m"],
        values: [0, 50, 100, 150],
        xLabel: "Depth in water",
        yLabel: "Pressure (kPa)",
        yStep: 50,
        caption: "Pressure in water rises steadily with depth.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Pressure in a liquid",
      statement: "$P=h\\rho g$.",
    },
    {
      kind: "property",
      title: "Equal at same depth",
      statement:
        "At the same depth in the same liquid, pressure is equal in all directions.",
    },
  ],
  questions: [
    vq({
      key: "phy10-press-7",
      difficulty: "foundation",
      prompt: "In the simulation, the pressure in a liquid increases when the:",
      diagram: liquidQ(5, 1000),
      answer: mcq(
        [
          "Depth increases",
          "Container becomes wider",
          "Container becomes taller but depth is unchanged",
          "Surface area of the liquid increases",
        ],
        0,
      ),
      finalAnswer: "Depth increases",
      steps: [
        s(
          "$P=h\\rho g$ so pressure rises with depth",
          "Depth is the factor shown.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-8",
      difficulty: "foundation",
      prompt:
        "Find the pressure due to water at a depth of 3 m (density 1000 kg/m³), as shown.",
      diagram: liquidQ(3, 1000),
      answer: num(30000, "Pa"),
      finalAnswer: "30 000 Pa",
      steps: [
        s("$P=h\\rho g$", "Write the formula.", "M1"),
        s(
          "$P=3\\times1000\\times10=30\\,000$ Pa",
          "Substitute with the unit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-9",
      difficulty: "standard",
      prompt:
        "Use the table to find the pressure due to mercury at a depth of 0.5 m.",
      diagram: densityTable,
      answer: num(68000, "Pa"),
      finalAnswer: "68 000 Pa",
      steps: [
        s("$\\rho=13\\,600$ kg/m³ for mercury", "Read from the table.", "B1"),
        s(
          "$P=0.5\\times13\\,600\\times10$",
          "Substitute into $P=h\\rho g$.",
          "M1",
        ),
        s("$P=68\\,000$ Pa", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-10",
      difficulty: "standard",
      prompt:
        "The water behind Masinga Dam is 25 m deep, as shown. Find the pressure of the water at the bottom of the wall (density 1000 kg/m³).",
      diagram: liquidQ(25, 1000),
      answer: num(250000, "Pa"),
      finalAnswer: "250 000 Pa",
      steps: [
        s("$P=h\\rho g$", "Write the formula.", "M1"),
        s("$P=25\\times1000\\times10$", "Substitute.", "M1"),
        s("$P=250\\,000$ Pa", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-11",
      difficulty: "standard",
      prompt:
        "Use the graph to explain why a dam wall is built thicker at the bottom than at the top.",
      diagram: {
        type: "lineGraph",
        categories: ["0 m", "5 m", "10 m", "15 m"],
        values: [0, 50, 100, 150],
        xLabel: "Depth in water",
        yLabel: "Pressure (kPa)",
        yStep: 50,
      },
      answer: mcq(
        [
          "Water is heavier at the surface",
          "Pressure increases with depth, so the bottom needs more strength",
          "The bottom of the dam has less water",
          "Pressure is the same everywhere but thick walls look better",
        ],
        1,
      ),
      finalAnswer:
        "Pressure increases with depth, so the bottom needs more strength",
      steps: [
        s(
          "The graph shows pressure rising with depth",
          "Greatest pressure at the bottom.",
          "B1",
        ),
        s(
          "A thicker wall resists the larger force",
          "So the base is made thicker.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-12",
      difficulty: "advanced",
      prompt:
        "A diver in a lake feels a total pressure of 220 000 Pa. The atmospheric pressure is 100 000 Pa. Use the table to find the depth of the diver.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Total pressure", "220 000 Pa"],
          ["Atmospheric pressure", "100 000 Pa"],
          ["Density of water", "1000 kg/m³"],
          ["g", "10 N/kg"],
        ],
      ),
      answer: num(12, "m"),
      finalAnswer: "12 m",
      steps: [
        s(
          "Pressure due to water $=220\\,000-100\\,000=120\\,000$ Pa",
          "Remove the atmospheric part.",
          "B1",
        ),
        s(
          "$h=\\frac{P}{\\rho g}=\\frac{120\\,000}{1000\\times10}$",
          "Rearrange $P=h\\rho g$.",
          "M1",
        ),
        s("$h=12$ m", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

const hydraulicBrake = net(
  "Hydraulic brake system of a matatu",
  [
    ["pedal", "Driver presses pedal", 0.15, 0.2, "human", "store"],
    ["master", "Master piston moves", 0.5, 0.2, "cog", "process"],
    ["fluid", "Fluid carries pressure", 0.85, 0.2, "droplets", "store"],
    ["slave", "Slave pistons move out", 0.85, 0.78, "cog", "process"],
    ["pads", "Brake pads squeeze wheel", 0.5, 0.78, "hand", "store"],
    ["wheel", "Wheel slows down", 0.15, 0.78, "car", "result"],
  ],
  [
    ["pedal", "master", "Force"],
    ["master", "fluid", "Pressure"],
    ["fluid", "slave", "Same pressure"],
    ["slave", "pads", "Larger force"],
    ["pads", "wheel", "Friction"],
  ],
  [
    [
      "Pedal force",
      "The driver pushes the pedal, which pushes a small master piston into the brake fluid.",
    ],
    [
      "Pressure is created",
      "The master piston creates pressure in the fluid (pressure = force ÷ area).",
    ],
    [
      "Pressure is transmitted",
      "By Pascal's principle the pressure passes equally through the fluid to all the slave pistons.",
    ],
    [
      "Force is multiplied",
      "The slave pistons have a larger area, so the force on them is larger.",
    ],
    [
      "Friction stops the wheel",
      "Brake pads are pushed on the wheel and friction slows the matatu.",
    ],
  ],
  { aspect: 0.6 },
);

const atmosphericAndApplications = makeConcept({
  slug: "atmospheric-pressure-and-applications",
  title: "Atmospheric pressure and applications",
  summary:
    "Explain atmospheric pressure and use Pascal's principle in hydraulic systems, siphons, drinking straws and manometers.",
  lesson: {
    objectives: [
      "Explain atmospheric pressure and how it changes with altitude",
      "State Pascal's principle and use it to solve hydraulic problems",
      "Explain how a siphon and a drinking straw work",
      "Use a barometer and a manometer to measure pressure",
    ],
    explanation: [
      "The air above us has weight, so it presses on everything. This is atmospheric pressure, about 100 000 Pa at sea level. It is measured with a barometer. Atmospheric pressure falls as altitude increases because the air above is thinner. That is why it is lower on Mount Kenya than in Mombasa, and why water boils at a lower temperature on a mountain.",
      "A simple mercury barometer is a long glass tube filled with mercury and inverted in a dish of mercury. The mercury column stands at about 760 mm, held up by the atmosphere. The pressure is $P=h\\rho g$ for the column. A manometer is a U-tube containing liquid used to measure the pressure of a gas: the difference in liquid levels $h$ gives the pressure difference $h\\rho g$ between the gas and the atmosphere.",
      "A drinking straw works because sucking reduces the pressure inside the straw. The greater atmospheric pressure on the liquid in the glass pushes the liquid up the straw. A siphon is a bent tube filled with liquid used to move liquid to a lower level: the outlet must be lower than the liquid surface, and atmospheric pressure pushes the liquid up the short arm over the bend. Farmers use a siphon to draw water from a tank into irrigation furrows.",
      "Pascal's principle states that pressure applied to an enclosed fluid is transmitted equally to every part of the fluid. In a hydraulic system a small force $F_1$ on a small piston of area $A_1$ gives pressure $\\frac{F_1}{A_1}$. This same pressure acts on a large piston of area $A_2$, giving a force $F_2=P\\times A_2=F_1\\frac{A_2}{A_1}$. The system is a force multiplier, as in a hydraulic brake, a garage jack and a hydraulic press.",
    ],
    keyFacts: [
      {
        title: "Pascal's principle",
        statement:
          "Pressure applied to an enclosed fluid is transmitted equally in all directions.",
      },
      {
        title: "Hydraulic system",
        statement: "$\\frac{F_1}{A_1}=\\frac{F_2}{A_2}$.",
      },
      {
        title: "Altitude",
        statement: "Atmospheric pressure decreases as altitude increases.",
      },
    ],
    workedExample: {
      problem:
        "A hydraulic jack has a small piston of area 5 cm² and a large piston of area 100 cm². A force of 100 N is applied to the small piston. Find the force on the large piston.",
      steps: [
        "Pressure in the fluid $=\\frac{F_1}{A_1}=\\frac{100}{5}=20$ N/cm².",
        "Same pressure acts on the large piston: $F_2=20\\times100=2000$ N.",
        "The force is multiplied by $\\frac{A_2}{A_1}=\\frac{100}{5}=20$.",
      ],
      answer: "2 000 N",
    },
    commonMistakes: [
      "Saying the piston force is the same on both pistons; it is the pressure that is equal",
      "Forgetting that the atmospheric pressure must be added to the liquid pressure to get total pressure",
      "Saying that the liquid in a straw is sucked up; it is pushed up by the atmosphere",
    ],
    realLifeLink:
      "A hydraulic jack in a Nairobi garage lifts a matatu with a small hand force, and the brake fluid in the matatu itself transmits pressure to the wheels.",
    diagrams: [
      hydraulicBrake,
      {
        type: "lineGraph",
        categories: [
          "0 m (Mombasa)",
          "1 000 m",
          "2 000 m",
          "3 000 m",
          "4 000 m",
        ],
        values: [101, 90, 80, 70, 62],
        xLabel: "Altitude",
        yLabel: "Pressure (kPa)",
        yStep: 20,
        caption: "Atmospheric pressure falls with altitude.",
      },
    ],
  },
  principles: [
    {
      kind: "law",
      title: "Pascal's principle",
      statement:
        "Pressure applied to an enclosed fluid is transmitted equally to every part of the fluid.",
    },
    {
      kind: "formula",
      title: "Hydraulic machine",
      statement: "$\\frac{F_1}{A_1}=\\frac{F_2}{A_2}$.",
    },
    {
      kind: "formula",
      title: "Manometer",
      statement: "Pressure difference $=h\\rho g$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-press-13",
      difficulty: "foundation",
      prompt:
        "Study the graph. Compared with Mombasa, the atmospheric pressure on a mountain at 3 000 m is:",
      diagram: {
        type: "lineGraph",
        categories: [
          "0 m (Mombasa)",
          "1 000 m",
          "2 000 m",
          "3 000 m",
          "4 000 m",
        ],
        values: [101, 90, 80, 70, 62],
        xLabel: "Altitude",
        yLabel: "Pressure (kPa)",
        yStep: 20,
      },
      answer: mcq(["Higher", "The same", "Lower", "Zero"], 2),
      finalAnswer: "Lower",
      steps: [
        s(
          "Pressure falls from 101 kPa to 70 kPa",
          "There is less air above at high altitude.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-14",
      difficulty: "foundation",
      prompt:
        "Name the instrument used to measure atmospheric pressure (the cell marked ?).",
      diagram: table(
        ["Instrument", "Measures"],
        [
          ["?", "Atmospheric pressure"],
          ["Manometer", "Gas pressure"],
          ["Thermometer", "Temperature"],
        ],
      ),
      answer: text(
        "barometer",
        "a barometer",
        "mercury barometer",
        "aneroid barometer",
      ),
      finalAnswer: "Barometer",
      steps: [s("Barometer", "It measures atmospheric pressure.", "B1")],
    }),
    vq({
      key: "phy10-press-15",
      difficulty: "standard",
      prompt:
        "In a mercury barometer, the mercury column is 0.75 m high. Find the atmospheric pressure in pascals (density of mercury 13 600 kg/m³).",
      answer: num(102000, "Pa"),
      finalAnswer: "102 000 Pa",
      steps: [
        s("$P=h\\rho g$", "Pressure of the mercury column.", "M1"),
        s("$P=0.75\\times13\\,600\\times10$", "Substitute.", "M1"),
        s("$P=102\\,000$ Pa", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-16",
      difficulty: "standard",
      prompt:
        "A hydraulic press has the details shown. Find the force on the large piston.",
      diagram: table(
        ["Piston", "Area", "Force"],
        [
          ["Small", "4 cm²", "50 N"],
          ["Large", "200 cm²", "?"],
        ],
      ),
      answer: num(2500, "N"),
      finalAnswer: "2 500 N",
      steps: [
        s(
          "$\\frac{F_1}{A_1}=\\frac{F_2}{A_2}$ (Pascal's principle)",
          "The pressure is the same.",
          "M1",
        ),
        s("$F_2=\\frac{50\\times200}{4}$", "Substitute.", "M1"),
        s("$F_2=2500$ N", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-press-17",
      difficulty: "standard",
      prompt:
        "The flow chart shows how the brakes of a matatu work. Which step completes the box marked ?",
      diagram: net(
        "Hydraulic brake system of a matatu",
        [
          ["pedal", "Driver presses pedal", 0.15, 0.2, "human", "store"],
          ["master", "Master piston moves", 0.5, 0.2, "cog", "process"],
          ["fluid", "?", 0.85, 0.2, undefined, "store"],
          ["slave", "Slave pistons move out", 0.85, 0.78, "cog", "process"],
          ["pads", "Brake pads squeeze wheel", 0.5, 0.78, "hand", "store"],
          ["wheel", "Wheel slows down", 0.15, 0.78, "car", "result"],
        ],
        [
          ["pedal", "master"],
          ["master", "fluid"],
          ["fluid", "slave"],
          ["slave", "pads"],
          ["pads", "wheel"],
        ],
        [["Brake fluid", "Fluid fills the pipes between the pistons."]],
        { aspect: 0.6 },
      ),
      answer: mcq(
        [
          "Fluid compresses and absorbs the pressure",
          "Fluid carries the pressure equally to all slave pistons",
          "Fluid turns into gas",
          "Fluid cools the wheel",
        ],
        1,
      ),
      finalAnswer: "Fluid carries the pressure equally to all slave pistons",
      steps: [
        s("Liquids are almost incompressible", "They transmit pressure.", "B1"),
        s(
          "Pascal's principle: pressure is transmitted equally",
          "To every slave piston.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-press-18",
      difficulty: "advanced",
      prompt:
        "A U-tube manometer containing water is connected to a gas supply. The water level in the open arm is 15 cm higher than in the arm connected to the gas. Use the table to find the pressure of the gas.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Height difference", "15 cm"],
          ["Density of water", "1000 kg/m³"],
          ["Atmospheric pressure", "100 000 Pa"],
          ["Gas pressure", "?"],
        ],
      ),
      answer: num(101500, "Pa"),
      finalAnswer: "101 500 Pa",
      steps: [
        s("$h=0.15$ m", "Convert cm to m.", "B1"),
        s(
          "Pressure difference $=h\\rho g=0.15\\times1000\\times10=1500$ Pa",
          "Pressure of the liquid column.",
          "M1",
        ),
        s(
          "The water is higher in the open arm, so the gas pushes the water down in its own arm: gas pressure is greater than atmospheric",
          "Gas pressure is atmospheric plus the column.",
          "B1",
        ),
        s(
          "Gas pressure $=100\\,000+1500=101\\,500$ Pa",
          "Add to atmospheric pressure.",
          "A1",
        ),
      ],
      notes: ["Award no mark for the final step if 98 500 Pa is given."],
    }),
  ],
});

/* ================================================================== */
/* 3. Mechanical properties of materials                              */
/* ================================================================== */

const materialsGraph: Diagram = {
  type: "graph",
  xRange: [0, 12],
  yRange: [0, 20],
  step: 2,
  xLabel: "Extension (cm)",
  yLabel: "Force (N)",
  lines: [
    { from: [0, 0], to: [3, 14], label: "Glass" },
    { from: [0, 0], to: [2, 10] },
    { from: [2, 10], to: [11, 15], label: "Copper" },
  ],
  caption:
    "Force-extension graphs for a glass rod and a copper wire of the same size.",
};

const propertiesOfMaterials = makeConcept({
  slug: "properties-of-materials",
  title: "Properties of materials",
  summary:
    "Define elasticity, plasticity, brittleness, ductility and strength and choose materials for given uses.",
  lesson: {
    objectives: [
      "Define elasticity, plasticity, brittleness, ductility and strength",
      "Give examples of materials with each property",
      "Select suitable materials for given purposes",
      "Interpret the behaviour of materials from force-extension data",
    ],
    explanation: [
      "Mechanical properties describe how a material responds to forces. An elastic material changes shape when a force acts on it and returns to its original shape when the force is removed. Steel springs, rubber bands and bows are elastic within limits. A plastic material is permanently deformed by a force and keeps its new shape, as wet clay and plasticine do.",
      "A brittle material breaks suddenly with little or no bending, for example glass, chalk, cast iron and ceramic cups. A ductile material can be stretched into thin wires without breaking, such as copper and aluminium. A malleable material can be hammered into thin sheets, for example aluminium and gold.",
      "Strength is the ability of a material to withstand a large force without breaking. Tensile strength resists pulling, and compressive strength resists crushing. Hardness is resistance to scratching and dents. A good engineering choice depends on the property needed: steel cables for the suspension bridge, copper wire for electrical conductors, and rubber for tyres that bend and return to shape.",
      "In a force-extension test the material first stretches in proportion to the force, then past a certain point it no longer recovers fully. A brittle material breaks soon after the straight part of the graph, while a ductile material shows a long curve before it breaks.",
    ],
    keyFacts: [
      {
        title: "Elasticity",
        statement:
          "A material returns to its original shape when the force is removed.",
      },
      {
        title: "Plasticity",
        statement: "A material keeps its new shape after the force is removed.",
      },
      {
        title: "Ductile and brittle",
        statement:
          "Ductile materials stretch into wires; brittle materials break suddenly.",
      },
    ],
    workedExample: {
      problem:
        "Choose a material for (a) the cable of a lifting crane and (b) the electrical wire of a KPLC line. Give a property for each.",
      steps: [
        "(a) The cable must carry a large pulling force without breaking: steel, because it has high tensile strength.",
        "(b) The wire must be drawn into long thin wires without breaking: copper or aluminium, because they are ductile.",
        "Both choices are based on the property needed for the use.",
      ],
      answer:
        "(a) Steel, high tensile strength; (b) copper or aluminium, ductile",
    },
    commonMistakes: [
      "Saying brittle means weak; a brittle material such as glass can be strong in compression but still shatter",
      "Mixing ductile (drawn into wires) with malleable (hammered into sheets)",
      "Thinking all elastic materials stretch forever; every material has an elastic limit",
    ],
    realLifeLink:
      "Copper wires are used in houses in Kisumu because copper is ductile and a good conductor, while the steel in a bridge over the Nyali channel needs great tensile strength.",
    diagrams: [
      table(
        ["Property", "Meaning", "Example"],
        [
          ["Elasticity", "Returns to shape", "Rubber band"],
          ["Plasticity", "Keeps new shape", "Wet clay"],
          ["Brittleness", "Breaks without bending", "Glass"],
          ["Ductility", "Drawn into wires", "Copper"],
        ],
        "Mechanical properties",
      ),
      materialsGraph,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Elasticity",
      statement:
        "The property of regaining original shape after the deforming force is removed.",
    },
    {
      kind: "definition",
      title: "Ductility",
      statement: "The ability of a material to be drawn into wires.",
    },
  ],
  questions: [
    vq({
      key: "phy10-mat-1",
      difficulty: "foundation",
      prompt:
        "A piece of wet clay is pressed into a new shape and stays in that shape. The clay is described as:",
      diagram: table(
        ["Material", "After the force is removed"],
        [
          ["Steel spring", "Returns to shape"],
          ["Wet clay", "Keeps new shape"],
        ],
      ),
      answer: mcq(["Elastic", "Plastic", "Brittle", "Ductile"], 1),
      finalAnswer: "Plastic",
      steps: [s("It keeps the deformed shape", "That is plasticity.", "B1")],
    }),
    vq({
      key: "phy10-mat-2",
      difficulty: "foundation",
      prompt:
        "Which of the following materials is elastic and returns to its shape after a small stretch?",
      diagram: table(
        ["Material", "Use"],
        [
          ["Steel spring", "Matatu suspension"],
          ["Chalk", "Writing"],
          ["Modelling clay", "Sculpture"],
          ["Dry twig", "Fuel"],
        ],
      ),
      answer: mcq(["Steel spring", "Chalk", "Modelling clay", "Dry twig"], 0),
      finalAnswer: "Steel spring",
      steps: [
        s(
          "A steel spring regains its shape",
          "Within its elastic limit.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mat-3",
      difficulty: "standard",
      prompt:
        "Name the property of copper that allows it to be drawn into thin wires.",
      answer: text(
        "ductility",
        "ductile",
        "it is ductile",
        "ductility of copper",
      ),
      finalAnswer: "Ductility",
      steps: [s("Ductility", "Ductile materials are drawn into wires.", "B1")],
    }),
    vq({
      key: "phy10-mat-4",
      difficulty: "standard",
      prompt:
        "Study the table. Which material is most suitable for the cable of a suspension bridge?",
      diagram: table(
        ["Material", "Tensile strength", "Stretches before breaking"],
        [
          ["Steel", "Very high", "Yes"],
          ["Cast iron", "Moderate", "No (brittle)"],
          ["Rubber", "Low", "Yes"],
        ],
      ),
      answer: mcq(["Steel", "Cast iron", "Rubber", "Glass"], 0),
      finalAnswer: "Steel",
      steps: [
        s(
          "The cable must have very high tensile strength",
          "It must carry large pulling forces.",
          "B1",
        ),
        s(
          "It should stretch slightly before breaking, so steel",
          "Brittle materials break suddenly.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mat-5",
      difficulty: "standard",
      prompt:
        "Study the table. Which material or property completes the cell marked ?",
      diagram: table(
        ["Property", "Example"],
        [
          ["Elasticity", "Rubber band"],
          ["Plasticity", "Wet clay"],
          ["Brittleness", "?"],
          ["Ductility", "Copper"],
        ],
      ),
      answer: mcq(["Glass", "Copper", "Rubber", "Wet clay"], 0),
      finalAnswer: "Glass",
      steps: [
        s("Glass breaks suddenly without bending", "It is brittle.", "B1"),
      ],
    }),
    vq({
      key: "phy10-mat-6",
      difficulty: "advanced",
      prompt:
        "The graph shows force-extension curves for a glass rod and a copper wire. Which statement is correct?",
      diagram: materialsGraph,
      answer: mcq(
        [
          "Glass is ductile because it breaks at 14 N",
          "Copper is ductile because it extends a long way after the straight part",
          "Copper is brittle because it bends",
          "Glass and copper have the same extension at breaking",
        ],
        1,
      ),
      finalAnswer:
        "Copper is ductile because it extends a long way after the straight part",
      steps: [
        s(
          "Glass breaks soon after the straight line with very little extension",
          "So it is brittle.",
          "B1",
        ),
        s(
          "Copper has a long curved part, extending to 11 cm",
          "So it is ductile.",
          "B1",
        ),
      ],
    }),
  ],
});

const hookeSteps = flow("Verifying Hooke's law with a spring", [
  [
    "Set up the spring",
    "Hang a spring from a clamp next to a vertical metre rule and read its natural length.",
    "ruler",
  ],
  [
    "Add a load",
    "Hang a known mass on the spring and wait until it is steady.",
    "scale",
  ],
  [
    "Measure the new length",
    "Read the length of the spring with your eye level with the pointer to avoid parallax error.",
    "eye",
  ],
  [
    "Calculate the extension",
    "Extension e = new length - natural length.",
    "search",
  ],
  [
    "Repeat with more loads",
    "Increase the load in equal steps and record each extension in a table.",
    "timer",
  ],
  [
    "Plot and conclude",
    "Plot force against extension. A straight line through the origin shows that force is proportional to extension.",
    "check",
  ],
]);

const hookesLaw = makeConcept({
  slug: "hookes-law",
  title: "Hooke's law and the elastic limit",
  summary:
    "State Hooke's law, use $F=ke$, find the spring constant and explain the elastic limit.",
  lesson: {
    objectives: [
      "State Hooke's law",
      "Use $F=ke$ to find force, extension or spring constant",
      "Explain the elastic limit and permanent deformation",
      "Describe an experiment to verify Hooke's law",
    ],
    explanation: [
      "When a load is hung on a spring, the spring stretches. The extension $e$ is the new length minus the natural length. Hooke's law states that, provided the elastic limit is not exceeded, the extension of a spring is directly proportional to the force applied. In symbols $F=ke$, where $k$ is the spring constant measured in N/m or N/cm.",
      "The spring constant $k=\\frac{F}{e}$ tells you the force needed for each metre of extension. A stiff spring has a large $k$ and a soft spring has a small $k$. Always change the extension to metres when you want $k$ in N/m: an extension of 6 cm is 0.06 m.",
      "The elastic limit is the maximum force that a spring can carry and still return to its original length. Beyond it the spring is permanently stretched and Hooke's law no longer applies. On a force-extension graph, the straight line through the origin ends at the elastic limit and the graph then curves.",
      "The gradient of the straight part of the force-extension graph is the spring constant. Spring balances, matatu suspension springs and weighing scales all work because springs obey Hooke's law within the elastic limit.",
    ],
    keyFacts: [
      {
        title: "Hooke's law",
        statement:
          "Extension is directly proportional to force up to the elastic limit: $F=ke$.",
      },
      {
        title: "Spring constant",
        statement:
          "$k=\\frac{F}{e}$, the gradient of the force-extension graph.",
      },
      {
        title: "Elastic limit",
        statement:
          "Beyond it the spring does not return to its original length.",
      },
    ],
    workedExample: {
      problem:
        "A spring of natural length 10 cm is stretched to 14 cm by a force of 4 N. Find the spring constant in N/m and the length when a force of 5 N is applied.",
      diagram: hookeGraph,
      steps: [
        "$e=14-10=4$ cm $=0.04$ m.",
        "$k=\\frac{F}{e}=\\frac{4}{0.04}=100$ N/m.",
        "For 5 N: $e=\\frac{5}{100}=0.05$ m $=5$ cm, so the length is $10+5=15$ cm.",
      ],
      answer: "k = 100 N/m; length = 15 cm",
    },
    commonMistakes: [
      "Using the total length of the spring instead of the extension",
      "Leaving the extension in cm when the spring constant is needed in N/m",
      "Applying Hooke's law beyond the elastic limit",
    ],
    realLifeLink:
      "A spring balance used by a trader in Gikomba weighs goods because each extra kilogram stretches the spring by an equal amount.",
    diagrams: [hookeGraph, hookeSteps],
  },
  principles: [
    {
      kind: "law",
      title: "Hooke's law",
      statement:
        "Within the elastic limit, extension is directly proportional to the applied force: $F=ke$.",
    },
    {
      kind: "formula",
      title: "Spring constant",
      statement: "$k=\\frac{F}{e}$.",
    },
  ],
  questions: [
    vq({
      key: "phy10-mat-7",
      difficulty: "foundation",
      prompt: "In the equation F = ke, what name is given to the constant k?",
      answer: text(
        "spring constant",
        "force constant",
        "the spring constant",
        "stiffness constant",
        "elastic constant",
      ),
      finalAnswer: "Spring constant",
      steps: [
        s(
          "k is the spring constant",
          "It measures the stiffness of the spring.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mat-8",
      difficulty: "foundation",
      prompt:
        "A spring has a spring constant of 50 N/m. Find the force that stretches it by 0.2 m (within the elastic limit).",
      answer: num(10, "N"),
      finalAnswer: "10 N",
      steps: [
        s("$F=ke$", "Hooke's law.", "M1"),
        s("$F=50\\times0.2=10$ N", "Substitute with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-9",
      difficulty: "standard",
      prompt:
        "A spring of natural length 12 cm is stretched to 18 cm by a force of 3 N. Find the spring constant in N/m.",
      diagram: table(
        ["Quantity", "Value"],
        [
          ["Natural length", "12 cm"],
          ["Stretched length", "18 cm"],
          ["Force", "3 N"],
          ["Spring constant", "?"],
        ],
      ),
      answer: num(50, "N/m"),
      finalAnswer: "50 N/m",
      steps: [
        s("$e=18-12=6$ cm $=0.06$ m", "Extension in metres.", "B1"),
        s("$k=\\frac{F}{e}=\\frac{3}{0.06}$", "Substitute.", "M1"),
        s("$k=50$ N/m", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-10",
      difficulty: "standard",
      prompt:
        "The table shows the length of a spring for different loads (within the elastic limit). Find the length of the spring when the load is 5 N.",
      diagram: table(
        ["Load (N)", "Length (cm)"],
        [
          ["0", "10"],
          ["2", "12"],
          ["4", "14"],
          ["5", "?"],
          ["6", "16"],
        ],
      ),
      answer: num(15, "cm"),
      finalAnswer: "15 cm",
      steps: [
        s(
          "Each 2 N adds 2 cm, so extension is 1 cm per N",
          "The values show a constant ratio.",
          "M1",
        ),
        s("Extension at 5 N is 5 cm", "Proportional to force.", "B1"),
        s("Length $=10+5=15$ cm", "Natural length plus extension.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-11",
      difficulty: "standard",
      prompt:
        "The graph shows the force-extension curve of a steel spring. At which point is the elastic limit?",
      diagram: hookeGraph,
      answer: mcq(["Point A", "Point B", "Point C", "Point D"], 1),
      finalAnswer: "Point B",
      steps: [
        s(
          "The graph is a straight line from A to B",
          "Hooke's law is obeyed.",
          "B1",
        ),
        s(
          "It curves after B, so B is the elastic limit",
          "Beyond B the spring is permanently stretched.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mat-12",
      difficulty: "advanced",
      prompt:
        "Use the straight part of the graph to find the spring constant of the spring in N/m.",
      diagram: hookeGraph,
      answer: num(200, "N/m"),
      finalAnswer: "200 N/m",
      steps: [
        s(
          "Use the gradient of the straight line: $\\frac{12\\ \\text{N}}{6\\ \\text{cm}}=2$ N/cm",
          "Read from point B.",
          "M1",
        ),
        s("$2\\ \\text{N/cm}=200$ N/m", "Convert cm to m.", "B1"),
        s("$k=200$ N/m", "Answer with unit.", "A1"),
      ],
    }),
  ],
});

const springGraph: Diagram = {
  type: "graph",
  xRange: [0, 22],
  yRange: [0, 12],
  step: 2,
  xLabel: "Extension (cm)",
  yLabel: "Force (N)",
  lines: [
    { from: [0, 0], to: [5, 10], label: "Spring P" },
    { from: [0, 0], to: [10, 10], label: "Spring R" },
    { from: [0, 0], to: [20, 10], label: "Spring Q" },
  ],
  caption: "Force-extension graphs for three springs.",
};

const springCombinations = makeConcept({
  slug: "spring-combinations-and-graphs",
  title: "Spring combinations and force-extension graphs",
  summary:
    "Find the effective spring constant of springs in series and in parallel and interpret force-extension graphs.",
  lesson: {
    objectives: [
      "Find the effective spring constant for springs in series and parallel",
      "Compare the extension of single, series and parallel arrangements",
      "Use the gradient of a force-extension graph to find $k$",
      "Explain why springs in parallel are stiffer",
    ],
    explanation: [
      "Springs in series are joined end to end. Each spring carries the same force, and the total extension is the sum of the extensions. For two springs, $\\frac{1}{k}=\\frac{1}{k_1}+\\frac{1}{k_2}$. The combination is softer than either spring. Two identical springs in series have a spring constant of $\\frac{k}{2}$.",
      "Springs in parallel are side by side and share the load. Each spring has the same extension, and the forces add up, so $k=k_1+k_2$. The combination is stiffer than either spring. Two identical springs in parallel have a spring constant of $2k$ and extend by only half as much for the same load.",
      "On a force-extension graph, the gradient is $k$. A steep line means a stiff spring (large $k$) and a gentle line means a soft spring (small $k$). If the same force is used on three arrangements, the series arrangement stretches the most and the parallel arrangement the least.",
      "To use the formulae, first find $k_{\\text{effective}}$ and then use $e=\\frac{F}{k}$. This is why suspension systems in a lorry use several springs in parallel to carry large loads with little extension.",
    ],
    keyFacts: [
      {
        title: "Series",
        statement:
          "$\\frac{1}{k}=\\frac{1}{k_1}+\\frac{1}{k_2}$; softer than each spring.",
      },
      {
        title: "Parallel",
        statement: "$k=k_1+k_2$; stiffer than each spring.",
      },
      {
        title: "Graph gradient",
        statement:
          "The gradient of a force-extension graph equals the spring constant.",
      },
    ],
    workedExample: {
      problem:
        "Two identical springs each of spring constant 100 N/m support a 10 N load. Find the extension when they are (a) in series and (b) in parallel.",
      steps: [
        "(a) Series: $k=\\frac{100}{2}=50$ N/m, so $e=\\frac{10}{50}=0.2$ m.",
        "(b) Parallel: $k=100+100=200$ N/m, so $e=\\frac{10}{200}=0.05$ m.",
        "The parallel arrangement extends less because it is stiffer.",
      ],
      answer: "(a) 0.2 m; (b) 0.05 m",
    },
    commonMistakes: [
      "Adding the spring constants for springs in series",
      "Forgetting to flip the fraction after adding $\\frac{1}{k_1}+\\frac{1}{k_2}$",
      "Thinking the parallel arrangement stretches more because there are more springs",
    ],
    realLifeLink:
      "A matatu or lorry uses several suspension springs side by side in parallel, so the combined springs are stiff enough to carry passengers and goods.",
    diagrams: [
      {
        type: "graph",
        xRange: [0, 22],
        yRange: [0, 12],
        step: 2,
        xLabel: "Extension (cm)",
        yLabel: "Force (N)",
        lines: [
          { from: [0, 0], to: [5, 10], label: "Parallel" },
          { from: [0, 0], to: [10, 10], label: "Single" },
          { from: [0, 0], to: [20, 10], label: "Series" },
        ],
        caption: "Two identical springs: series, single spring and parallel.",
      },
      springGraph,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Series",
      statement: "$\\frac{1}{k}=\\frac{1}{k_1}+\\frac{1}{k_2}$.",
    },
    { kind: "formula", title: "Parallel", statement: "$k=k_1+k_2$." },
  ],
  questions: [
    vq({
      key: "phy10-mat-13",
      difficulty: "foundation",
      prompt:
        "The graph compares two identical springs in series, a single spring and the same springs in parallel. Which line represents the series combination?",
      diagram: {
        type: "graph",
        xRange: [0, 22],
        yRange: [0, 12],
        step: 2,
        xLabel: "Extension (cm)",
        yLabel: "Force (N)",
        lines: [
          { from: [0, 0], to: [5, 10], label: "X" },
          { from: [0, 0], to: [10, 10], label: "Y" },
          { from: [0, 0], to: [20, 10], label: "Z" },
        ],
      },
      answer: mcq(["X", "Y", "Z", "None of them"], 2),
      finalAnswer: "Z",
      steps: [
        s(
          "Series springs are softer and extend most for the same force",
          "They have the smallest gradient.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "phy10-mat-14",
      difficulty: "foundation",
      prompt:
        "Two springs of spring constants 40 N/m and 60 N/m are joined in parallel, as shown. Find the combined spring constant.",
      diagram: table(
        ["Spring", "Spring constant"],
        [
          ["A", "40 N/m"],
          ["B", "60 N/m"],
          ["Parallel combination", "?"],
        ],
      ),
      answer: num(100, "N/m"),
      finalAnswer: "100 N/m",
      steps: [
        s("$k=k_1+k_2$", "Parallel springs.", "M1"),
        s("$k=40+60=100$ N/m", "Substitute with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-15",
      difficulty: "standard",
      prompt:
        "Two springs of spring constants 30 N/m and 60 N/m are joined end to end. Find the combined spring constant.",
      answer: num(20, "N/m"),
      finalAnswer: "20 N/m",
      steps: [
        s(
          "$\\frac{1}{k}=\\frac{1}{30}+\\frac{1}{60}$",
          "Springs in series.",
          "M1",
        ),
        s(
          "$\\frac{1}{k}=\\frac{3}{60}=\\frac{1}{20}$",
          "Add the fractions.",
          "M1",
        ),
        s("$k=20$ N/m", "Answer with unit.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-16",
      difficulty: "standard",
      prompt:
        "Two identical springs, each of spring constant 200 N/m, are placed side by side to carry a load of 20 N. Find the extension in centimetres.",
      answer: num(5, "cm"),
      finalAnswer: "5 cm",
      steps: [
        s("Parallel: $k=200+200=400$ N/m", "Combined spring constant.", "B1"),
        s(
          "$e=\\frac{F}{k}=\\frac{20}{400}=0.05$ m",
          "Extension in metres.",
          "M1",
        ),
        s("$0.05$ m $=5$ cm", "Convert and answer.", "A1"),
      ],
    }),
    vq({
      key: "phy10-mat-17",
      difficulty: "standard",
      prompt:
        "The graph shows the force-extension lines of three springs. Which spring is the stiffest?",
      diagram: springGraph,
      answer: mcq(
        ["Spring P", "Spring Q", "Spring R", "They are equally stiff"],
        0,
      ),
      finalAnswer: "Spring P",
      steps: [
        s(
          "Stiffness is the gradient, which is largest for the steepest line",
          "$k=\\frac{F}{e}$.",
          "B1",
        ),
        s("Spring P is the steepest", "It gives 10 N at 5 cm.", "B1"),
      ],
    }),
    vq({
      key: "phy10-mat-18",
      difficulty: "advanced",
      prompt:
        "Two identical springs, each of spring constant 150 N/m, are joined end to end and carry a load of 12 N. Find the total extension in centimetres.",
      diagram: table(
        ["Arrangement", "k of each spring", "Load"],
        [["Series", "150 N/m", "12 N"]],
      ),
      answer: num(16, "cm"),
      finalAnswer: "16 cm",
      steps: [
        s("Series: $k=\\frac{150}{2}=75$ N/m", "Two identical springs.", "B1"),
        s(
          "$e=\\frac{F}{k}=\\frac{12}{75}=0.16$ m",
          "Extension in metres.",
          "M1",
        ),
        s("$0.16$ m $=16$ cm", "Convert and answer.", "A1"),
      ],
    }),
  ],
});

export const mechanicsA: SubStrandSeed[] = [
  {
    slug: "introduction-to-physics",
    title: "Introduction to Physics",
    description:
      "What physics is, its branches, careers and links to other subjects, laboratory safety, SI units and basic measurement.",
    concepts: [whatIsPhysics, labSafety, siUnits],
  },
  {
    slug: "pressure",
    title: "Pressure",
    description:
      "Pressure in solids and liquids, atmospheric pressure, and applications such as hydraulic systems, siphons, drinking straws and manometers.",
    concepts: [pressureSolids, pressureLiquids, atmosphericAndApplications],
  },
  {
    slug: "mechanical-properties-of-materials",
    title: "Mechanical Properties of Materials",
    description:
      "Elasticity, plasticity, brittleness, ductility and strength, Hooke's law, the elastic limit, spring combinations and force-extension graphs.",
    concepts: [propertiesOfMaterials, hookesLaw, springCombinations],
  },
];
