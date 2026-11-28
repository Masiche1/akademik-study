import type { SubStrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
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

/* Grade 10 Chemistry, Strand: Inorganic Chemistry (part A).
 * Sub-strands: introduction to chemistry, the atom, the periodic table. */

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

/** Frozen Bohr-model atom for questions; the readout is hidden so it does not give the answer away. */
const atomQ = (protons: number, neutrons: number, electrons?: number) =>
  sim(
    {
      kind: "atom",
      protons,
      neutrons,
      ...(electrons !== undefined ? { electrons } : {}),
      hideResult: true,
    },
    { interactive: false },
  );

/* ================================================================== */
/* 1. Introduction to Chemistry                                        */
/* ================================================================== */

const apparatusPhoto = img(
  IMG.labApparatus,
  "Common laboratory apparatus",
  "Common apparatus found in a school chemistry laboratory.",
);
const safetyPhoto = img(
  IMG.labSafety,
  "Laboratory safety signs and hazard symbols",
  "Hazard symbols and safety signs used in laboratories.",
);
const firePhoto = img(
  IMG.fireSafety,
  "Fire safety equipment in a laboratory",
  "Fire extinguisher, fire blanket and sand bucket.",
);

const branchesTable = table(
  ["Branch", "What it studies", "Example"],
  [
    ["Organic chemistry", "Compounds of carbon", "Ethanol, plastics, fuels"],
    [
      "Inorganic chemistry",
      "Elements and compounds other than carbon-chain compounds",
      "Metals, salts, acids",
    ],
    [
      "Physical chemistry",
      "Energy changes and rates of reactions",
      "Heat given out when fuel burns",
    ],
    [
      "Analytical chemistry",
      "Identifying and measuring substances in samples",
      "Testing water from Lake Victoria",
    ],
    [
      "Biochemistry",
      "Chemical processes in living things",
      "Digestion of ugali",
    ],
  ],
  "Branches of chemistry",
);

const whatIsChemistry = makeConcept({
  slug: "what-is-chemistry-and-careers",
  title: "What is chemistry? Branches and careers",
  summary:
    "Define chemistry, name its branches and link it to careers and everyday life in Kenya.",
  lesson: {
    objectives: [
      "Define chemistry as the study of matter, its properties, composition and changes",
      "Name the main branches of chemistry and what each studies",
      "Relate chemistry to careers and to everyday life",
    ],
    explanation: [
      "Chemistry is the branch of science that studies matter: what it is made of (composition), how it behaves (properties) and how it changes into other substances. Matter is anything that has mass and occupies space. Cooking sukuma wiki, rusting of an iron roof and burning charcoal in a jiko are all chemistry.",
      "Chemistry is divided into branches. Organic chemistry studies compounds of carbon, such as fuels and plastics. Inorganic chemistry studies the elements and compounds that are not based on carbon chains, such as metals, salts and acids. Physical chemistry studies energy changes and how fast reactions go. Analytical chemistry identifies and measures what is in a sample. Biochemistry studies the chemical processes in living organisms.",
      "Chemistry opens many careers. Pharmacists and doctors use chemistry to make and prescribe medicines. Chemical engineers design factories such as sugar mills and cement plants. Food technologists test and preserve food. Geologists and mining engineers study minerals such as soda ash at Lake Magadi. Environmental scientists test water and soil. KEBS officers use analytical chemistry to check that products are safe.",
      "Chemistry also helps us solve problems: purifying water, making soap, producing fertilisers to raise maize yields and finding clean sources of energy. Learning chemistry also teaches careful observation, safe working and logical reasoning.",
    ],
    keyFacts: [
      {
        title: "Chemistry",
        statement:
          "The study of matter: its composition, properties and the changes it undergoes.",
      },
      {
        title: "Five branches",
        statement: "Organic, inorganic, physical, analytical and biochemistry.",
      },
      {
        title: "Matter",
        statement: "Anything that has mass and occupies space.",
      },
    ],
    workedExample: {
      problem:
        "A KEBS officer tests a sample of maize flour to find out whether it contains harmful chemicals. Name the branch of chemistry involved and give a reason.",
      steps: [
        "Decide what the officer is doing: identifying and measuring substances in a sample.",
        "This is the work of analytical chemistry.",
        "Reason: analytical chemistry identifies and measures the substances present in a sample.",
      ],
      answer: "Analytical chemistry; it identifies substances in a sample",
    },
    commonMistakes: [
      "Saying chemistry is only the study of laboratory chemicals, forgetting food, fuels and rusting",
      "Mixing up organic chemistry (carbon compounds) with biochemistry (chemistry of living things)",
      "Thinking inorganic means harmless or non-living; it simply means not based on carbon chains",
    ],
    realLifeLink:
      "At Mumias and Nzoia sugar factories, chemical engineers and chemists control crushing, boiling and crystallising so that sugar is pure and safe to eat.",
    diagrams: [branchesTable, apparatusPhoto],
  },
  principles: [
    {
      kind: "definition",
      title: "Chemistry",
      statement:
        "The study of the composition, properties and changes of matter.",
    },
    {
      kind: "property",
      title: "Branches",
      statement:
        "Each branch studies a different aspect of matter: carbon compounds, other elements, energy, analysis or living things.",
    },
  ],
  questions: [
    vq({
      key: "chem10-intro-1",
      difficulty: "foundation",
      prompt:
        "Study the table. Which of the following completes the cell marked ?",
      diagram: table(
        ["Branch", "What it studies"],
        [
          ["Organic chemistry", "Compounds of carbon"],
          ["Physical chemistry", "Energy changes and rates of reactions"],
          ["Analytical chemistry", "?"],
        ],
      ),
      answer: mcq(
        [
          "Compounds of carbon",
          "Identifying and measuring substances in samples",
          "Chemical processes in living things",
          "Only metals and salts",
        ],
        1,
      ),
      finalAnswer: "Identifying and measuring substances in samples",
      steps: [
        s(
          "Analytical chemistry identifies and measures substances in samples",
          "Recall the branch definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-2",
      difficulty: "foundation",
      prompt: "Chemistry is best defined as the study of:",
      diagram: apparatusPhoto,
      answer: mcq(
        [
          "Living things only",
          "Matter, its properties, composition and changes",
          "Forces and motion",
          "Weather and climate",
        ],
        1,
      ),
      finalAnswer: "Matter, its properties, composition and changes",
      steps: [
        s(
          "Chemistry studies matter and its changes",
          "Definition of chemistry.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-3",
      difficulty: "standard",
      prompt:
        "Name the branch of chemistry that studies compounds of carbon, such as fuels and plastics.",
      diagram: branchesTable,
      answer: text("organic chemistry", "organic", "organic chem"),
      finalAnswer: "Organic chemistry",
      steps: [
        s(
          "Compounds of carbon belong to organic chemistry",
          "Recall the branch.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-4",
      difficulty: "standard",
      prompt:
        "A pharmacist uses chemistry to prepare medicines. Which statement best explains why chemistry is important in this career?",
      diagram: table(
        ["Career", "How chemistry is used"],
        [
          ["Pharmacist", "?"],
          ["Chemical engineer", "Designs factories such as sugar mills"],
          ["Environmental scientist", "Tests water and soil for pollution"],
        ],
      ),
      answer: mcq(
        [
          "Measures the speed of vehicles",
          "Knows the composition and effects of substances used in drugs",
          "Studies the movement of the planets",
          "Draws maps of Kenya",
        ],
        1,
      ),
      finalAnswer:
        "Knows the composition and effects of substances used in drugs",
      steps: [
        s(
          "Medicines are chemical substances",
          "Link to composition of drugs.",
          "B1",
        ),
        s(
          "The pharmacist must know their composition and effects",
          "Conclusion.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-5",
      difficulty: "standard",
      prompt:
        "A class survey of 30 learners recorded careers they would like. Use the table to find the number of learners who chose a career other than pharmacist.",
      diagram: table(
        ["Career", "Number of learners"],
        [
          ["Pharmacist", "12"],
          ["Chemical engineer", "8"],
          ["Food technologist", "6"],
          ["Geologist", "?"],
        ],
        "Career choices (30 learners)",
      ),
      answer: num(18, "learners"),
      finalAnswer: "18 learners",
      steps: [
        s(
          "Geologist $=30-12-8-6=4$",
          "Find the missing value from the total.",
          "M1",
        ),
        s("Not pharmacist $=30-12=18$", "Subtract the pharmacists.", "A1"),
      ],
    }),
    vq({
      key: "chem10-intro-6",
      difficulty: "advanced",
      prompt:
        "A KEBS laboratory in Nairobi measures the amount of lead in samples of paint. Name the branch of chemistry mainly involved.",
      diagram: safetyPhoto,
      answer: text("analytical chemistry", "analytical", "analytical chem"),
      finalAnswer: "Analytical chemistry",
      steps: [
        s(
          "The laboratory identifies and measures a substance in a sample",
          "Identify what the work involves.",
          "M1",
        ),
        s("This is analytical chemistry", "Name the branch.", "A1"),
      ],
      notes: [
        "Do not accept inorganic chemistry alone: the key idea is testing and measuring a sample.",
      ],
    }),
  ],
});

const apparatusTable = table(
  ["Apparatus", "Use"],
  [
    [
      "Beaker",
      "Holding, mixing and heating liquids (not for accurate volumes)",
    ],
    ["Conical flask", "Holding solutions during titration and mixing"],
    ["Measuring cylinder", "Measuring approximate volumes of liquids"],
    ["Pipette", "Measuring an exact fixed volume, e.g. 25.0 cm³"],
    ["Burette", "Adding measured volumes of liquid drop by drop"],
    [
      "Filter funnel and filter paper",
      "Separating an insoluble solid from a liquid",
    ],
    ["Evaporating dish", "Evaporating a solution to get the solid"],
    ["Test tube", "Small-scale reactions and tests"],
    [
      "Tripod stand and wire gauze",
      "Support a beaker over a flame and spread the heat",
    ],
    ["Thermometer", "Measuring temperature"],
  ],
  "Common laboratory apparatus",
);

const apparatus = makeConcept({
  slug: "laboratory-apparatus-and-uses",
  title: "Laboratory apparatus and their uses",
  summary:
    "Name common apparatus, state what each is used for and choose the right apparatus for a task.",
  lesson: {
    objectives: [
      "Name common laboratory apparatus",
      "State the use of each apparatus",
      "Choose suitable apparatus for measuring, heating and separating",
      "Read a burette to find a volume delivered",
    ],
    explanation: [
      "A laboratory has apparatus for holding, measuring, heating and separating substances. Choosing the correct apparatus makes an experiment safe and accurate. A beaker and conical flask hold liquids. A test tube is used for small reactions and tests. A boiling tube is a larger test tube used for heating.",
      "For measuring volume, a measuring cylinder gives approximate volumes. A pipette delivers one fixed volume, such as 25.0 cm³, very accurately. A burette is a long graduated tube with a tap that adds liquid drop by drop; it is used in titration. The volume delivered is the final reading minus the initial reading.",
      "For heating, a Bunsen burner supplies the flame. A beaker is placed on a wire gauze on a tripod stand; the gauze spreads the heat so that the glass does not crack. A crucible is used to heat solids very strongly, and an evaporating dish is used to evaporate a solution to get crystals. A test tube holder holds a hot test tube.",
      "For separating mixtures, a filter funnel with filter paper separates an insoluble solid from a liquid. The solid left on the paper is the residue and the liquid that passes through is the filtrate. A thermometer measures temperature, and a dropper adds small amounts of a liquid.",
    ],
    keyFacts: [
      {
        title: "Measuring volumes",
        statement:
          "Measuring cylinder: approximate. Pipette: exact fixed volume. Burette: variable volume added drop by drop.",
      },
      {
        title: "Filtration",
        statement:
          "Residue stays on the filter paper; filtrate passes through.",
      },
      {
        title: "Burette volume",
        statement: "Volume delivered = final reading − initial reading.",
      },
    ],
    workedExample: {
      problem:
        "A burette reads 3.20 cm³ at the start of a titration and 28.70 cm³ at the end. Find the volume of liquid delivered.",
      steps: [
        "Volume delivered = final reading − initial reading.",
        "$28.70-3.20=25.50$ cm³.",
      ],
      answer: "25.50 cm³",
    },
    commonMistakes: [
      "Using a beaker or measuring cylinder when an exact volume is needed instead of a pipette",
      "Adding the burette readings instead of subtracting the initial from the final reading",
      "Mixing up the residue (solid left on the paper) with the filtrate (liquid that passes through)",
    ],
    realLifeLink:
      "A salt maker at the Malindi salt pans uses the same ideas on a large scale: sea water is evaporated in shallow pans and the salt is collected.",
    diagrams: [
      apparatusPhoto,
      apparatusTable,
      flow(
        "Separating sand from salty water",
        [
          [
            "Mix and stir",
            "Add the sand and salt mixture to water in a beaker and stir so the salt dissolves.",
            "beaker",
          ],
          [
            "Filter",
            "Pour the mixture through filter paper in a funnel. The sand is the residue and the salt solution is the filtrate.",
            "layers",
          ],
          [
            "Evaporate the filtrate",
            "Heat the filtrate in an evaporating dish until most of the water has gone and crystals start to form.",
            "flame",
          ],
          [
            "Cool and collect",
            "Let the dish cool and collect the dry salt crystals.",
            "check",
          ],
        ],
        {
          caption:
            "Filtration separates the insoluble sand; evaporation recovers the dissolved salt.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Choose the right tool",
      statement:
        "Use a pipette for exact volumes, a burette for variable volumes added carefully, and a measuring cylinder for approximate volumes.",
    },
    {
      kind: "formula",
      title: "Burette reading",
      statement: "Volume delivered = final reading − initial reading.",
    },
  ],
  questions: [
    vq({
      key: "chem10-intro-7",
      difficulty: "foundation",
      prompt:
        "Which apparatus is used to measure exactly 25.0 cm³ of a solution?",
      diagram: apparatusPhoto,
      answer: mcq(["Beaker", "Pipette", "Test tube", "Evaporating dish"], 1),
      finalAnswer: "Pipette",
      steps: [
        s("A pipette delivers one exact fixed volume", "Recall its use.", "B1"),
      ],
    }),
    vq({
      key: "chem10-intro-8",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the use of a filter funnel with filter paper (the cell marked ?)",
      diagram: table(
        ["Apparatus", "Use"],
        [
          ["Measuring cylinder", "Measuring approximate volumes"],
          ["Evaporating dish", "Evaporating a solution to get the solid"],
          ["Filter funnel and paper", "?"],
        ],
      ),
      answer: mcq(
        [
          "Heating solids strongly",
          "Separating an insoluble solid from a liquid",
          "Measuring temperature",
          "Adding acid drop by drop",
        ],
        1,
      ),
      finalAnswer: "Separating an insoluble solid from a liquid",
      steps: [
        s(
          "Filtration separates an insoluble solid from a liquid",
          "Recall its use.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-9",
      difficulty: "standard",
      prompt:
        "Name the apparatus used to add an acid to a conical flask drop by drop during a titration.",
      diagram: apparatusPhoto,
      answer: text("burette", "a burette"),
      finalAnswer: "Burette",
      steps: [
        s(
          "A burette has a tap that adds liquid drop by drop",
          "Recall its use.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-10",
      difficulty: "standard",
      prompt:
        "A burette is used in a titration. Use the table to find the volume of acid delivered.",
      diagram: table(
        ["Reading", "Burette (cm³)"],
        [
          ["Final", "27.80"],
          ["Initial", "2.30"],
          ["Volume delivered", "?"],
        ],
      ),
      answer: num(25.5, "cm³", 0.01),
      finalAnswer: "25.50 cm³",
      steps: [
        s("Volume = final − initial", "Subtract the readings.", "M1"),
        s("$27.80-2.30=25.50$ cm³", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "chem10-intro-11",
      difficulty: "standard",
      prompt:
        "A beaker is heated on a tripod stand. Why is a wire gauze placed between the beaker and the flame?",
      diagram: apparatusTable,
      answer: mcq(
        [
          "To make the flame yellow",
          "To spread the heat evenly and prevent the glass from cracking",
          "To measure the temperature",
          "To stop the gas from escaping",
        ],
        1,
      ),
      finalAnswer:
        "To spread the heat evenly and prevent the glass from cracking",
      steps: [
        s(
          "The gauze spreads the heat from the flame",
          "Function of the gauze.",
          "B1",
        ),
        s(
          "This prevents uneven heating and cracking of the glass",
          "Reason.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-12",
      difficulty: "advanced",
      prompt:
        "A learner separates sand from salty water. One step of the method is missing (marked ?). Which step completes it?",
      diagram: flow("Separating sand from salty water", [
        ["Mix and stir", "Dissolve the salt in water."],
        ["Filter", "The sand stays on the filter paper as residue."],
        ["?"],
        ["Cool and collect", "Collect the dry salt crystals."],
      ]),
      answer: mcq(
        [
          "Heat the residue in a test tube",
          "Evaporate the filtrate in an evaporating dish",
          "Add more sand to the filtrate",
          "Measure the filtrate with a burette",
        ],
        1,
      ),
      finalAnswer: "Evaporate the filtrate in an evaporating dish",
      steps: [
        s(
          "The dissolved salt is in the filtrate",
          "Salt dissolved, so it passes through the filter paper.",
          "B1",
        ),
        s(
          "Evaporating the filtrate leaves the salt",
          "Recovery of the dissolved solid.",
          "B1",
        ),
      ],
    }),
  ],
});

const flameTable = table(
  ["Property", "Luminous flame", "Non-luminous flame"],
  [
    ["Air hole", "Closed", "Open"],
    ["Colour", "Yellow, bright", "Blue, almost invisible"],
    ["Soot", "Deposits soot", "No soot (complete combustion)"],
    ["Heat", "Cooler", "Hotter"],
    ["Use", "Lighting, seeing the flame", "Heating"],
  ],
  "Bunsen burner flames",
);

const lightingFlow = flow(
  "Lighting a Bunsen burner safely",
  [
    [
      "Check the burner",
      "Make sure the rubber tubing is firmly attached with no cracks and the gas tap is off. Tie back long hair and clear loose papers.",
      "search",
    ],
    [
      "Close the air hole",
      "Turn the collar so the air hole is closed. This gives a safe, visible yellow flame when lit.",
      "shield",
    ],
    [
      "Light a match",
      "Strike a match and hold it beside the top of the chimney before turning on the gas.",
      "flame",
    ],
    [
      "Open the gas tap",
      "Turn on the gas slowly and bring the flame to the top of the chimney so that the gas lights.",
      "fuel",
    ],
    [
      "Adjust the air hole",
      "Open the air hole slowly to get a blue non-luminous flame for heating.",
      "check",
    ],
    [
      "Turn off safely",
      "After use, close the air hole and turn off the gas tap at the source.",
      "cross",
    ],
  ],
  { caption: "Always light the match first, then turn on the gas." },
);

const safetyBunsen = makeConcept({
  slug: "laboratory-safety-and-bunsen-burner",
  title: "Safety rules, hazard symbols and the Bunsen burner",
  summary:
    "State laboratory safety rules, interpret hazard symbols and compare luminous and non-luminous Bunsen flames.",
  lesson: {
    objectives: [
      "State and explain laboratory safety rules",
      "Interpret common hazard symbols",
      "Light a Bunsen burner safely",
      "Distinguish a luminous from a non-luminous flame",
    ],
    explanation: [
      "A chemistry laboratory can be dangerous if rules are ignored. Always wear a lab coat and eye protection, tie back long hair, never taste or directly smell chemicals, never run, and never eat or drink in the laboratory. Report spills and breakages to the teacher, wash hands after practicals and know where the fire extinguisher, sand bucket, fire blanket and first aid kit are kept.",
      "Hazard symbols on bottles warn about dangers. A flame means flammable (catches fire easily). A skull and crossbones means toxic (poisonous). A corrosion symbol means corrosive (burns skin and eats metals). A flame over a circle means oxidising (helps other things burn). An exclamation mark means irritant or harmful. A dead tree and fish means harmful to the environment.",
      "The Bunsen burner burns gas for heating. It has a chimney, an air hole controlled by a collar, a gas inlet and a base. When the air hole is closed, the gas burns incompletely, giving a yellow, luminous flame that is cooler and deposits soot. When the air hole is open, the gas burns completely in plenty of air, giving a blue, non-luminous flame that is hotter and does not leave soot.",
      "Use the luminous flame for seeing the flame and the non-luminous flame for heating. To light the burner safely, check the tubing, close the air hole, light a match, then turn on the gas. Never leave a burning Bunsen unattended, and turn off the gas at the tap when done.",
    ],
    keyFacts: [
      {
        title: "Luminous flame",
        statement:
          "Air hole closed; yellow, sooty, cooler; incomplete combustion.",
      },
      {
        title: "Non-luminous flame",
        statement: "Air hole open; blue, no soot, hotter; complete combustion.",
      },
      {
        title: "Lighting rule",
        statement: "Light the match first, then turn on the gas.",
      },
    ],
    workedExample: {
      problem:
        "A learner heats a beaker of water and finds black soot on the bottom of the beaker. Explain what went wrong and how to correct it.",
      steps: [
        "Soot is produced by a yellow luminous flame.",
        "The air hole was closed, so the gas burned incompletely.",
        "Open the air hole to get a blue non-luminous flame, which is hotter and gives no soot.",
      ],
      answer:
        "The air hole was closed (luminous flame); open it for a blue flame",
    },
    commonMistakes: [
      "Turning on the gas before lighting the match",
      "Using the yellow luminous flame for heating, which leaves soot and heats slowly",
      "Saying the blue flame is cooler: the blue non-luminous flame is the hotter one",
    ],
    realLifeLink:
      "A charcoal jiko burns with little flame once glowing, but a gas cooker gives a blue flame because there is plenty of air. A yellow flame on a gas cooker means incomplete burning and leaves black soot on the sufuria.",
    diagrams: [safetyPhoto, lightingFlow, flameTable, firePhoto],
  },
  principles: [
    {
      kind: "principle",
      title: "Complete combustion",
      statement:
        "Plenty of air gives a blue, hotter, soot-free flame; limited air gives a yellow, cooler, sooty flame.",
    },
    {
      kind: "convention",
      title: "Safe lighting",
      statement: "Light the match, then open the gas.",
    },
  ],
  questions: [
    vq({
      key: "chem10-intro-13",
      difficulty: "foundation",
      prompt:
        "A bottle carries the hazard symbol of a flame. What does the symbol warn about?",
      diagram: safetyPhoto,
      answer: mcq(
        [
          "The substance is flammable",
          "The substance is radioactive",
          "The substance is safe to taste",
          "The substance is a good conductor",
        ],
        0,
      ),
      finalAnswer: "The substance is flammable",
      steps: [s("A flame symbol means flammable", "Recall the symbol.", "B1")],
    }),
    vq({
      key: "chem10-intro-14",
      difficulty: "foundation",
      prompt:
        "Study the table. What does a skull and crossbones mean (the cell marked ?)",
      diagram: table(
        ["Hazard symbol", "Meaning"],
        [
          ["Flame", "Flammable"],
          ["Corrosion", "Corrosive"],
          ["Skull and crossbones", "?"],
        ],
      ),
      answer: mcq(
        [
          "Irritant",
          "Toxic (poisonous)",
          "Oxidising",
          "Harmful to the environment",
        ],
        1,
      ),
      finalAnswer: "Toxic (poisonous)",
      steps: [
        s("Skull and crossbones means toxic", "Recall the symbol.", "B1"),
      ],
    }),
    vq({
      key: "chem10-intro-15",
      difficulty: "standard",
      prompt:
        "Name the type of Bunsen burner flame produced when the air hole is closed.",
      diagram: flameTable,
      answer: text(
        "luminous",
        "luminous flame",
        "yellow flame",
        "yellow luminous flame",
        "yellow",
      ),
      finalAnswer: "Luminous (yellow) flame",
      steps: [
        s(
          "Air hole closed gives a yellow flame",
          "Recall the flame type.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-intro-16",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to light a Bunsen burner safely. Which step is missing (marked ?)",
      diagram: flow("Lighting a Bunsen burner safely", [
        [
          "Check the tubing and gas tap",
          "The tubing must be firm and the gas tap off.",
        ],
        ["Close the air hole", "A closed air hole gives a visible flame."],
        ["?"],
        ["Open the gas tap", "Bring the match to the top of the chimney."],
        ["Adjust the air hole", "Open it to get a blue flame."],
      ]),
      answer: mcq(
        [
          "Light a match",
          "Open the air hole fully",
          "Heat the gauze",
          "Remove the chimney",
        ],
        0,
      ),
      finalAnswer: "Light a match",
      steps: [
        s(
          "The match must be burning before the gas is turned on",
          "Gas must be lit immediately.",
          "B1",
        ),
        s("So the missing step is to light a match", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "chem10-intro-17",
      difficulty: "standard",
      prompt:
        "A school store room has bottles with hazard labels, as shown in the table. How many bottles carry labels that warn of fire or poison (flammable and toxic together)?",
      diagram: table(
        ["Hazard label", "Number of bottles"],
        [
          ["Flammable", "5"],
          ["Corrosive", "8"],
          ["Toxic", "3"],
          ["Oxidising", "2"],
        ],
        "Store room audit",
      ),
      answer: num(8, "bottles"),
      finalAnswer: "8 bottles",
      steps: [
        s("Flammable $=5$ and toxic $=3$", "Pick out the two rows.", "M1"),
        s("$5+3=8$ bottles", "Add with the unit.", "A1"),
      ],
    }),
    vq({
      key: "chem10-intro-18",
      difficulty: "advanced",
      prompt:
        "Why is the non-luminous flame preferred to the luminous flame for heating a beaker?",
      diagram: firePhoto,
      answer: mcq(
        [
          "It is hotter and does not deposit soot",
          "It is yellow and easier to see",
          "It uses less gas because the air hole is closed",
          "It is cooler so the glass does not crack",
        ],
        0,
      ),
      finalAnswer: "It is hotter and does not deposit soot",
      steps: [
        s(
          "Open air hole gives complete combustion",
          "Source of the difference.",
          "B1",
        ),
        s(
          "The flame is hotter and gives no soot",
          "Advantages for heating.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 2. The Atom                                                         */
/* ================================================================== */

const particleTable = table(
  ["Particle", "Symbol", "Relative charge", "Relative mass", "Position"],
  [
    ["Proton", "p", "+1", "1", "Nucleus"],
    ["Neutron", "n", "0", "1", "Nucleus"],
    ["Electron", "e", "−1", "about 1/1840", "Energy levels around the nucleus"],
  ],
  "Sub-atomic particles",
);

const subAtomic = makeConcept({
  slug: "sub-atomic-particles-and-numbers",
  title: "Sub-atomic particles, atomic number and mass number",
  summary:
    "Describe protons, neutrons and electrons and use atomic number and mass number to find particles in an atom.",
  lesson: {
    objectives: [
      "Describe the structure of an atom",
      "State the charge, mass and position of protons, neutrons and electrons",
      "Define atomic number and mass number",
      "Calculate the numbers of protons, neutrons and electrons",
    ],
    explanation: [
      "An atom is the smallest particle of an element that can take part in a chemical reaction. It has a tiny, dense centre called the nucleus, which contains protons and neutrons, and electrons that move around the nucleus in energy levels (shells). Most of the atom is empty space.",
      "A proton has a relative charge of +1 and relative mass 1. A neutron has no charge and relative mass 1. An electron has a charge of −1 and a very small mass, about $\\frac{1}{1840}$ of a proton. Atoms are neutral because the number of protons equals the number of electrons.",
      "The atomic number $Z$ is the number of protons in the nucleus. It identifies the element: every atom with 11 protons is sodium. The mass number $A$ is the total number of protons and neutrons in the nucleus. So the number of neutrons is $A-Z$. A nuclide is written as $^{A}_{Z}\\text{X}$, for example $^{23}_{11}\\text{Na}$.",
      "For a neutral atom: number of protons = number of electrons = $Z$, and number of neutrons = $A-Z$. The Bohr model draws the electrons in circular shells around a nucleus that holds the protons and neutrons.",
    ],
    keyFacts: [
      {
        title: "Atomic number Z",
        statement:
          "Number of protons in the nucleus (equals electrons in a neutral atom).",
      },
      {
        title: "Mass number A",
        statement: "Protons plus neutrons in the nucleus.",
      },
      { title: "Neutrons", statement: "Number of neutrons $=A-Z$." },
    ],
    workedExample: {
      problem:
        "Sodium has atomic number 11 and mass number 23. State the number of protons, electrons and neutrons in a neutral sodium atom.",
      diagram: atomQ(11, 12),
      steps: [
        "Protons $=Z=11$.",
        "Neutral atom, so electrons $=11$.",
        "Neutrons $=A-Z=23-11=12$.",
      ],
      answer: "11 protons, 11 electrons, 12 neutrons",
    },
    commonMistakes: [
      "Saying the mass number is the number of neutrons; it is protons plus neutrons",
      "Forgetting that electrons have almost no mass, so they are left out of the mass number",
      "Placing electrons in the nucleus; they move in energy levels outside it",
    ],
    realLifeLink:
      "A PET scan in hospitals such as Kenyatta National Hospital uses radioactive atoms whose nuclei have unusual numbers of neutrons, which shows why counting particles in the nucleus matters.",
    diagrams: [
      sim(
        { kind: "atom", protons: 11, neutrons: 12 },
        {
          caption:
            "Change the number of protons, neutrons and electrons and watch the atom change.",
        },
      ),
      particleTable,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Atomic number",
      statement: "$Z$ is the number of protons in the nucleus of an atom.",
    },
    {
      kind: "formula",
      title: "Neutrons",
      statement: "Number of neutrons $=A-Z$.",
    },
  ],
  questions: [
    vq({
      key: "chem10-atom-1",
      difficulty: "foundation",
      prompt:
        "The neutral atom shown has 3 electrons. How many protons does it have?",
      diagram: atomQ(3, 4),
      answer: mcq(["1", "3", "4", "7"], 1),
      finalAnswer: "3",
      steps: [
        s(
          "A neutral atom has equal numbers of protons and electrons",
          "Atoms are neutral.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-atom-2",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the relative charge of a neutron (the cell marked ?)",
      diagram: table(
        ["Particle", "Relative charge", "Relative mass"],
        [
          ["Proton", "+1", "1"],
          ["Neutron", "?", "1"],
          ["Electron", "−1", "about 1/1840"],
        ],
      ),
      answer: mcq(["+1", "0", "−1", "+2"], 1),
      finalAnswer: "0",
      steps: [s("Neutrons are neutral", "No charge.", "B1")],
    }),
    vq({
      key: "chem10-atom-3",
      difficulty: "standard",
      prompt:
        "Potassium has atomic number 19 and mass number 39. How many neutrons are in one atom?",
      diagram: table(
        ["Element", "Symbol", "Atomic number", "Mass number"],
        [["Potassium", "K", "19", "39"]],
      ),
      answer: num(20),
      finalAnswer: "20",
      steps: [
        s("Neutrons $=A-Z$", "Use the formula.", "M1"),
        s("$39-19=20$", "Substitute.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-4",
      difficulty: "standard",
      prompt:
        "The atom shown has 13 protons and 14 neutrons. What is its mass number?",
      diagram: atomQ(13, 14),
      answer: num(27),
      finalAnswer: "27",
      steps: [
        s("Mass number = protons + neutrons", "Definition.", "M1"),
        s("$13+14=27$", "Add.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-5",
      difficulty: "standard",
      prompt:
        "Name the sub-atomic particle with a charge of −1 and negligible mass that moves around the nucleus.",
      diagram: particleTable,
      answer: text("electron", "electrons", "an electron"),
      finalAnswer: "Electron",
      steps: [
        s(
          "Negative charge and negligible mass describe the electron",
          "Use the table.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-atom-6",
      difficulty: "advanced",
      prompt:
        "The nucleus of an atom contains 27 particles, of which 14 are neutrons. How many electrons are in the neutral atom?",
      diagram: table(
        ["Nucleus", "Number"],
        [
          ["Protons + neutrons", "27"],
          ["Neutrons", "14"],
          ["Protons", "?"],
        ],
      ),
      answer: num(13),
      finalAnswer: "13",
      steps: [
        s("Protons $=27-14=13$", "Mass number minus neutrons.", "M1"),
        s("Neutral atom, so electrons = protons", "Atoms are neutral.", "M1"),
        s("Electrons $=13$", "Conclusion.", "A1"),
      ],
    }),
  ],
});

const isotopeTable = table(
  ["Atom", "Protons", "Neutrons", "Mass number"],
  [
    ["X", "17", "18", "35"],
    ["Y", "17", "20", "37"],
    ["Z", "18", "22", "40"],
  ],
  "Three atoms",
);

const isotopes = makeConcept({
  slug: "isotopes-and-relative-atomic-mass",
  title: "Isotopes and relative atomic mass",
  summary:
    "Define isotopes and calculate relative atomic mass from isotopic abundance.",
  lesson: {
    objectives: [
      "Define isotopes",
      "Give examples of isotopes such as chlorine-35 and chlorine-37",
      "Calculate the relative atomic mass from isotopic abundance",
      "Find an unknown percentage abundance from the relative atomic mass",
    ],
    explanation: [
      "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have the same atomic number but different mass numbers. Isotopes of an element have the same chemical properties because they have the same number of electrons, but slightly different physical properties such as density.",
      "Chlorine has two common isotopes: chlorine-35 with 17 protons and 18 neutrons, and chlorine-37 with 17 protons and 20 neutrons. Hydrogen has three isotopes: hydrogen-1, hydrogen-2 (deuterium) and hydrogen-3 (tritium). Carbon-12 and carbon-14 are also isotopes; carbon-14 is used to date ancient remains.",
      "Because natural elements are mixtures of isotopes, the relative atomic mass (RAM) is not usually a whole number. It is the weighted average mass of the isotopes compared with one-twelfth of the mass of a carbon-12 atom. For an element with isotopes of masses $m_1, m_2$ and percentages $a_1, a_2$: $\\text{RAM}=\\frac{(m_1\\times a_1)+(m_2\\times a_2)}{100}$.",
      "For chlorine with 75% chlorine-35 and 25% chlorine-37: $\\text{RAM}=\\frac{(35\\times75)+(37\\times25)}{100}=\\frac{2625+925}{100}=35.5$. This is why the RAM of chlorine is given as 35.5, and it is closer to 35 because chlorine-35 is more abundant.",
    ],
    keyFacts: [
      {
        title: "Isotopes",
        statement:
          "Atoms of the same element with the same atomic number but different mass numbers.",
      },
      {
        title: "Relative atomic mass",
        statement:
          "$\\text{RAM}=\\frac{\\sum(\\text{mass}\\times\\text{abundance})}{100}$ using percentage abundances.",
      },
      {
        title: "Same chemistry",
        statement:
          "Isotopes have the same number of electrons so they react in the same way.",
      },
    ],
    workedExample: {
      problem:
        "Chlorine has two isotopes: chlorine-35 (75%) and chlorine-37 (25%). Calculate its relative atomic mass.",
      diagram: atomQ(17, 18),
      steps: [
        "$\\text{RAM}=\\frac{(35\\times75)+(37\\times25)}{100}$.",
        "$=\\frac{2625+925}{100}$.",
        "$=\\frac{3550}{100}=35.5$.",
      ],
      answer: "35.5",
    },
    commonMistakes: [
      "Taking the simple average (35 + 37) ÷ 2 = 36, ignoring the percentages",
      "Thinking isotopes have different numbers of protons or electrons; only neutrons differ",
      "Forgetting to divide by 100 when using percentages",
    ],
    realLifeLink:
      "Carbon-14 dating is used by archaeologists to find the age of ancient remains found around Lake Turkana. It works because carbon-14 is an unstable isotope of carbon.",
    diagrams: [
      isotopeTable,
      sim(
        { kind: "atom", protons: 17, neutrons: 18 },
        {
          caption:
            "Chlorine-35: 17 protons, 18 neutrons. Add two neutrons to get chlorine-37.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Isotopes",
      statement:
        "Atoms with the same atomic number but different mass numbers.",
    },
    {
      kind: "formula",
      title: "Relative atomic mass",
      statement:
        "$\\text{RAM}=\\frac{\\sum(\\text{mass number}\\times\\text{percentage})}{100}$.",
    },
  ],
  questions: [
    vq({
      key: "chem10-atom-7",
      difficulty: "foundation",
      prompt:
        "Look at the table. Which two atoms are isotopes of the same element?",
      diagram: isotopeTable,
      answer: mcq(["X and Y", "Y and Z", "X and Z", "None of them"], 0),
      finalAnswer: "X and Y",
      steps: [
        s(
          "X and Y both have 17 protons but different neutrons",
          "Same atomic number, different mass number.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-atom-8",
      difficulty: "foundation",
      prompt:
        "The chlorine atom shown has 17 protons and 18 neutrons. What is its mass number?",
      diagram: atomQ(17, 18),
      answer: num(35),
      finalAnswer: "35",
      steps: [s("$17+18=35$", "Protons plus neutrons.", "B1")],
    }),
    vq({
      key: "chem10-atom-9",
      difficulty: "standard",
      prompt:
        "A sample of chlorine contains 75% chlorine-35 and 25% chlorine-37. Calculate the relative atomic mass of chlorine.",
      diagram: table(
        ["Isotope", "Mass number", "Abundance (%)"],
        [
          ["Chlorine-35", "35", "75"],
          ["Chlorine-37", "37", "25"],
        ],
      ),
      answer: num(35.5, undefined, 0.01),
      finalAnswer: "35.5",
      steps: [
        s(
          "$\\frac{(35\\times75)+(37\\times25)}{100}$",
          "Weighted average.",
          "M1",
        ),
        s("$\\frac{2625+925}{100}$", "Evaluate each product.", "M1"),
        s("$=35.5$", "Final answer.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-10",
      difficulty: "standard",
      prompt:
        "Boron has two isotopes: boron-10 (20%) and boron-11 (80%). Find its relative atomic mass.",
      diagram: table(
        ["Isotope", "Mass number", "Abundance (%)"],
        [
          ["Boron-10", "10", "20"],
          ["Boron-11", "11", "80"],
        ],
      ),
      answer: num(10.8, undefined, 0.01),
      finalAnswer: "10.8",
      steps: [
        s(
          "$\\frac{(10\\times20)+(11\\times80)}{100}$",
          "Weighted average.",
          "M1",
        ),
        s("$\\frac{200+880}{100}$", "Evaluate each product.", "M1"),
        s("$=10.8$", "Final answer.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-11",
      difficulty: "standard",
      prompt:
        "What name is given to atoms of the same element that have different numbers of neutrons?",
      diagram: isotopeTable,
      answer: text("isotopes", "isotope"),
      finalAnswer: "Isotopes",
      steps: [
        s("Same protons, different neutrons: isotopes", "Definition.", "B1"),
      ],
    }),
    vq({
      key: "chem10-atom-12",
      difficulty: "advanced",
      prompt:
        "Element X has two isotopes, X-63 and X-65, and its relative atomic mass is 63.5. Find the percentage abundance of X-63.",
      diagram: table(
        ["Isotope", "Mass number", "Abundance (%)"],
        [
          ["X-63", "63", "?"],
          ["X-65", "65", "100 − ?"],
        ],
      ),
      answer: num(75, "%", 0.5),
      finalAnswer: "75%",
      steps: [
        s(
          "Let X-63 be $x$%: $\\frac{63x+65(100-x)}{100}=63.5$",
          "Set up the equation.",
          "M1",
        ),
        s("$6500-2x=6350$", "Expand and multiply by 100.", "M1"),
        s("$x=75$%", "Solve.", "A1"),
      ],
    }),
  ],
});

const electronTable = table(
  [
    "Element",
    "Z",
    "Electron arrangement",
    "Element",
    "Z",
    "Electron arrangement",
  ],
  [
    ["Hydrogen", "1", "1", "Sodium", "11", "2.8.1"],
    ["Helium", "2", "2", "Magnesium", "12", "2.8.2"],
    ["Lithium", "3", "2.1", "Aluminium", "13", "2.8.3"],
    ["Carbon", "6", "2.4", "Silicon", "14", "2.8.4"],
    ["Nitrogen", "7", "2.5", "Phosphorus", "15", "2.8.5"],
    ["Oxygen", "8", "2.6", "Sulphur", "16", "2.8.6"],
    ["Fluorine", "9", "2.7", "Chlorine", "17", "2.8.7"],
    ["Neon", "10", "2.8", "Argon", "18", "2.8.8"],
  ],
  "Electron arrangements of some elements",
  "Potassium (19) is 2.8.8.1 and calcium (20) is 2.8.8.2.",
);

const electronsIons = makeConcept({
  slug: "electron-arrangement-and-ions",
  title: "Electron arrangement and ions",
  summary:
    "Write electron arrangements for elements 1 to 20 and explain how atoms form positive and negative ions.",
  lesson: {
    objectives: [
      "Write the electron arrangement for elements with atomic numbers 1 to 20",
      "State the maximum number of electrons in the first three energy levels",
      "Explain how atoms form cations and anions",
      "Write the symbols and charges of simple ions",
    ],
    explanation: [
      "Electrons occupy energy levels (shells) around the nucleus. The first energy level holds a maximum of 2 electrons, the second holds 8 and the third holds 8 for the first twenty elements. Electrons fill the lowest energy level first, then the next. Electron arrangement is written with dots between the numbers, for example sodium (11 electrons) is 2.8.1.",
      "The outermost shell is the valence shell, and its electrons are valence electrons. For example, oxygen is 2.6 so it has 6 valence electrons; chlorine is 2.8.7 with 7 valence electrons. Atoms with a full outer shell, such as helium (2), neon (2.8) and argon (2.8.8), are stable and very unreactive.",
      "Other atoms react to gain a full outer shell like the nearest noble gas. Metals lose electrons to form positive ions called cations. Sodium (2.8.1) loses one electron and becomes Na⁺ (2.8); magnesium (2.8.2) loses two to give Mg²⁺ (2.8). Non-metals gain electrons to form negative ions called anions. Chlorine (2.8.7) gains one electron to become Cl⁻ (2.8.8); oxygen (2.6) gains two to give O²⁻ (2.8).",
      "When an ion forms, the number of protons does not change; only the number of electrons changes. A sodium ion has 11 protons and 10 electrons, so its overall charge is +1. The charge of an ion = number of protons − number of electrons.",
    ],
    keyFacts: [
      {
        title: "Shell capacity",
        statement:
          "2 electrons in the first shell, then up to 8 in the second and third shells (elements 1 to 20).",
      },
      {
        title: "Cations and anions",
        statement:
          "Metals lose electrons to form positive ions; non-metals gain electrons to form negative ions.",
      },
      { title: "Charge of an ion", statement: "Charge = protons − electrons." },
    ],
    workedExample: {
      problem:
        "Write the electron arrangement of the magnesium atom (atomic number 12) and of the magnesium ion Mg²⁺.",
      diagram: atomQ(12, 12),
      steps: [
        "Magnesium has 12 electrons: first shell 2, second shell 8, third shell 2, so 2.8.2.",
        "To form Mg²⁺ it loses its 2 outer electrons.",
        "Mg²⁺ has 10 electrons: 2.8.",
      ],
      answer: "Atom 2.8.2; ion Mg²⁺ is 2.8",
    },
    commonMistakes: [
      "Putting more than 2 electrons in the first shell or more than 8 in the second",
      "Changing the number of protons when an ion forms; only electrons are lost or gained",
      "Mixing up the charges: losing electrons gives a positive ion, gaining electrons gives a negative ion",
    ],
    realLifeLink:
      "Table salt used in your ugali is sodium chloride, made of Na⁺ and Cl⁻ ions. Salt from the Magadi and Malindi salt works is held together by the attraction between these oppositely charged ions.",
    diagrams: [
      electronTable,
      sim(
        { kind: "atom", protons: 11, neutrons: 12, electrons: 10 },
        {
          caption:
            "With 11 protons and 10 electrons, sodium becomes the Na+ ion.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Filling energy levels",
      statement:
        "Electrons fill the first shell (2), then the second (8), then the third (8 for elements up to calcium).",
    },
    {
      kind: "formula",
      title: "Ion charge",
      statement: "Charge = number of protons − number of electrons.",
    },
  ],
  questions: [
    vq({
      key: "chem10-atom-13",
      difficulty: "foundation",
      prompt:
        "The neutral atom shown has 12 protons. What is its electron arrangement?",
      diagram: atomQ(12, 12),
      answer: mcq(["2.8", "2.8.2", "2.10", "2.2.8"], 1),
      finalAnswer: "2.8.2",
      steps: [
        s(
          "12 electrons: 2 in the first shell, 8 in the second, 2 in the third",
          "Fill the shells in order.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-atom-14",
      difficulty: "foundation",
      prompt:
        "Write the electron arrangement of oxygen (atomic number 8) using dots, e.g. 2.1.",
      diagram: electronTable,
      answer: text("2.6", "2,6", "2:6", "2 6", "2.6."),
      finalAnswer: "2.6",
      steps: [
        s(
          "8 electrons: 2 in the first shell, 6 in the second",
          "Fill the shells in order.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-atom-15",
      difficulty: "standard",
      prompt:
        "How many electrons are in the outer shell of the chlorine atom shown?",
      diagram: atomQ(17, 18),
      answer: num(7),
      finalAnswer: "7",
      steps: [
        s(
          "Chlorine has 17 electrons: 2.8.7",
          "Fill the shells in order.",
          "M1",
        ),
        s("Outer shell has 7 electrons", "Read off the last number.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-16",
      difficulty: "standard",
      prompt:
        "A particle has 11 protons, 12 neutrons and 10 electrons. What is the charge on the particle?",
      diagram: atomQ(11, 12, 10),
      answer: mcq(["+1", "−1", "+2", "0"], 0),
      finalAnswer: "+1",
      steps: [
        s(
          "Charge = protons − electrons = $11-10$",
          "Compare the positive and negative charges.",
          "M1",
        ),
        s("Charge is +1 (the Na⁺ ion)", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-17",
      difficulty: "standard",
      prompt:
        "Use the table to find the ion formed when a magnesium atom loses two electrons (the cell marked ?).",
      diagram: table(
        ["Atom", "Change", "Ion formed"],
        [
          ["Sodium (2.8.1)", "Loses 1 electron", "Na⁺"],
          ["Magnesium (2.8.2)", "Loses 2 electrons", "?"],
          ["Chlorine (2.8.7)", "Gains 1 electron", "Cl⁻"],
        ],
      ),
      answer: mcq(["Mg⁻", "Mg⁺", "Mg²⁺", "Mg²⁻"], 2),
      finalAnswer: "Mg²⁺",
      steps: [
        s(
          "Losing 2 electrons leaves 2 more protons than electrons",
          "Charge = protons − electrons.",
          "M1",
        ),
        s("Charge is +2, so Mg²⁺", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "chem10-atom-18",
      difficulty: "advanced",
      prompt:
        "An aluminium atom has atomic number 13. How many electrons are in the ion Al³⁺?",
      diagram: electronTable,
      answer: num(10),
      finalAnswer: "10",
      steps: [
        s(
          "Neutral aluminium has 13 electrons (2.8.3)",
          "Atomic number gives the electrons.",
          "M1",
        ),
        s(
          "Al³⁺ has lost 3 electrons",
          "A 3+ charge means 3 electrons lost.",
          "M1",
        ),
        s("$13-3=10$ electrons (2.8)", "Subtract.", "A1"),
      ],
    }),
  ],
});

/* ================================================================== */
/* 3. The Periodic Table                                               */
/* ================================================================== */

const first20 = table(
  ["Element", "Symbol", "Electron arrangement", "Group", "Period"],
  [
    ["Hydrogen", "H", "1", "1", "1"],
    ["Helium", "He", "2", "8", "1"],
    ["Lithium", "Li", "2.1", "1", "2"],
    ["Beryllium", "Be", "2.2", "2", "2"],
    ["Carbon", "C", "2.4", "4", "2"],
    ["Nitrogen", "N", "2.5", "5", "2"],
    ["Oxygen", "O", "2.6", "6", "2"],
    ["Fluorine", "F", "2.7", "7", "2"],
    ["Neon", "Ne", "2.8", "8", "2"],
    ["Sodium", "Na", "2.8.1", "1", "3"],
    ["Magnesium", "Mg", "2.8.2", "2", "3"],
    ["Aluminium", "Al", "2.8.3", "3", "3"],
    ["Sulphur", "S", "2.8.6", "6", "3"],
    ["Chlorine", "Cl", "2.8.7", "7", "3"],
    ["Argon", "Ar", "2.8.8", "8", "3"],
  ],
  "Position of some elements",
);

const positionTree = net(
  "From electron arrangement to group",
  [
    ["start", "Write the electron arrangement", 0.5, 0.06, "atom", "process"],
    ["q", "How many electrons in outer shell?", 0.5, 0.4, "search", "decision"],
    ["g1", "1: Group 1", 0.1, 0.85, undefined, "result"],
    ["g2", "2: Group 2", 0.37, 0.85, undefined, "result"],
    ["g7", "7: Group 7", 0.63, 0.85, undefined, "result"],
    ["g8", "8: Group 8", 0.9, 0.85, undefined, "result"],
  ],
  [
    ["start", "q"],
    ["q", "g1", "1"],
    ["q", "g2", "2"],
    ["q", "g7", "7"],
    ["q", "g8", "8"],
  ],
  [
    [
      "Write the electron arrangement",
      "Fill the shells 2, 8, 8 until all electrons are used.",
    ],
    [
      "Count the outer-shell electrons",
      "Read the last number in the arrangement.",
    ],
    [
      "Read off the group",
      "The number of outer electrons equals the group number (helium, with 2, is in Group 8).",
    ],
    [
      "Count the shells for the period",
      "The number of occupied shells equals the period number.",
    ],
  ],
  {
    aspect: 1.7,
    caption:
      "Outer-shell electrons give the group; the number of shells gives the period.",
  },
);

const groupsPeriods = makeConcept({
  slug: "groups-periods-and-position",
  title: "Groups, periods and position of elements",
  summary:
    "Find an element's group and period from its electron arrangement and tell metals from non-metals.",
  lesson: {
    objectives: [
      "Describe the arrangement of the periodic table in groups and periods",
      "Deduce the group and period from the electron arrangement",
      "Relate position to metallic and non-metallic character",
      "State the trend across a period and down a group",
    ],
    explanation: [
      "The periodic table arranges elements in order of increasing atomic number. Vertical columns are called groups and horizontal rows are called periods. Elements in the same group have the same number of outer-shell electrons, so they have similar chemical properties.",
      "The group number equals the number of electrons in the outer shell (for Groups 1 to 7). The period number equals the number of occupied energy levels. Sodium is 2.8.1: it has 1 outer electron so it is in Group 1, and it has 3 shells so it is in Period 3. Chlorine is 2.8.7: Group 7, Period 3. Neon is 2.8 and argon is 2.8.8: both have full outer shells and are in Group 8 (also called Group 0).",
      "Metals are on the left and the middle of the table; non-metals are on the right. Metals have 1, 2 or 3 outer electrons and lose them to form positive ions. Non-metals have 4 to 7 outer electrons and tend to gain electrons. Across a period, from left to right, the elements change from metals to non-metals. Down a group, metallic character increases.",
      "Hydrogen is a special case. It has 1 electron in its first shell and is placed in Group 1, but it is a non-metal. Helium has a full first shell with 2 electrons, so it belongs with the stable Group 8 elements.",
    ],
    keyFacts: [
      {
        title: "Group number",
        statement:
          "Equals the number of outer-shell electrons (Groups 1 to 8).",
      },
      {
        title: "Period number",
        statement: "Equals the number of occupied energy levels.",
      },
      {
        title: "Metals and non-metals",
        statement: "Metals on the left, non-metals on the right of the table.",
      },
    ],
    workedExample: {
      problem:
        "An element has atomic number 16. State its electron arrangement, group and period, and say whether it is a metal.",
      steps: [
        "16 electrons are arranged 2.8.6.",
        "6 outer electrons, so Group 6.",
        "3 occupied shells, so Period 3.",
        "6 outer electrons means it gains electrons, so it is a non-metal (sulphur).",
      ],
      answer: "2.8.6; Group 6; Period 3; non-metal (sulphur)",
    },
    commonMistakes: [
      "Using the total number of electrons instead of the outer-shell electrons to find the group",
      "Confusing groups (columns) with periods (rows)",
      "Putting helium in Group 2 because it has 2 electrons; it has a full shell so it is a Group 8 element",
    ],
    realLifeLink:
      "Mining companies at Magadi (soda ash) and Kwale (titanium) use the periodic table to predict how elements behave, so that they can extract and process the minerals safely.",
    diagrams: [first20, positionTree],
  },
  principles: [
    {
      kind: "property",
      title: "Group",
      statement:
        "Group number = number of outer-shell electrons (Groups 1 to 8).",
    },
    {
      kind: "property",
      title: "Period",
      statement: "Period number = number of occupied energy levels.",
    },
  ],
  questions: [
    vq({
      key: "chem10-ptable-1",
      difficulty: "foundation",
      prompt:
        "An element has the electron arrangement 2.8.2. To which group does it belong?",
      diagram: first20,
      answer: mcq(["Group 1", "Group 2", "Group 3", "Group 8"], 1),
      finalAnswer: "Group 2",
      steps: [
        s(
          "2 electrons in the outer shell gives Group 2",
          "Outer electrons equal the group.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-2",
      difficulty: "foundation",
      prompt:
        "An element has the electron arrangement 2.8.7. In which period is it found?",
      diagram: atomQ(17, 18),
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s(
          "It has 3 occupied shells, so Period 3",
          "Shells equal the period.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-3",
      difficulty: "standard",
      prompt: "Name the element with electron arrangement 2.8.8.",
      diagram: electronTable,
      answer: text("argon", "ar"),
      finalAnswer: "Argon",
      steps: [
        s(
          "2 + 8 + 8 = 18 electrons, so atomic number 18",
          "Add the electrons.",
          "M1",
        ),
        s("Atomic number 18 is argon", "Name the element.", "A1"),
      ],
    }),
    vq({
      key: "chem10-ptable-4",
      difficulty: "standard",
      prompt:
        "The decision tree below is used to find the group of an element. What is the missing result (marked ?) for an element with 7 outer-shell electrons?",
      diagram: net(
        "Group from outer-shell electrons",
        [
          [
            "q",
            "How many electrons in outer shell?",
            0.5,
            0.15,
            "search",
            "decision",
          ],
          ["a", "1: Group 1", 0.12, 0.8, undefined, "result"],
          ["b", "2: Group 2", 0.38, 0.8, undefined, "result"],
          ["c", "?", 0.64, 0.8, undefined, "result"],
          ["d", "8: Group 8", 0.9, 0.8, undefined, "result"],
        ],
        [
          ["q", "a", "1"],
          ["q", "b", "2"],
          ["q", "c", "7"],
          ["q", "d", "8"],
        ],
        [
          [
            "Count outer electrons",
            "Read the last number of the electron arrangement.",
          ],
          [
            "Match the number to the group",
            "Group number equals the outer electrons.",
          ],
        ],
        { aspect: 1.7 },
      ),
      answer: mcq(["Group 5", "Group 6", "Group 7", "Group 8"], 2),
      finalAnswer: "Group 7",
      steps: [
        s(
          "7 outer electrons gives Group 7",
          "Outer electrons equal the group.",
          "B1",
        ),
        s("The missing result is Group 7", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "chem10-ptable-5",
      difficulty: "standard",
      prompt:
        "Four elements have the electron arrangements shown. Which one is a metal?",
      diagram: table(
        ["Element", "Electron arrangement"],
        [
          ["A", "2.6"],
          ["B", "2.8.7"],
          ["C", "2.1"],
          ["D", "2.8.8"],
        ],
      ),
      answer: mcq(["A", "B", "C", "D"], 2),
      finalAnswer: "C",
      steps: [
        s(
          "Metals have 1, 2 or 3 outer electrons",
          "Metals lose their outer electrons.",
          "M1",
        ),
        s(
          "C (2.1) has 1 outer electron, so it is a metal (lithium)",
          "Conclusion.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-6",
      difficulty: "advanced",
      prompt:
        "An element is in Period 3 and Group 7. What is its atomic number?",
      diagram: positionTree,
      answer: num(17),
      finalAnswer: "17",
      steps: [
        s(
          "Period 3 means three shells: 2.8.x",
          "Shells equal the period.",
          "M1",
        ),
        s(
          "Group 7 means $x=7$, so 2.8.7",
          "Outer electrons equal the group.",
          "M1",
        ),
        s("$2+8+7=17$", "Atomic number equals total electrons.", "A1"),
      ],
    }),
  ],
});

const groupsTable = table(
  ["Group", "Family name", "Examples", "Key properties"],
  [
    [
      "1",
      "Alkali metals",
      "Li, Na, K",
      "Soft, low melting point, very reactive, react with water to give alkalis",
    ],
    [
      "2",
      "Alkaline earth metals",
      "Be, Mg, Ca",
      "Harder than Group 1, less reactive, form 2+ ions",
    ],
    [
      "7",
      "Halogens",
      "F, Cl, Br, I",
      "Reactive non-metals, form 1− ions, coloured",
    ],
    [
      "8",
      "Noble gases",
      "He, Ne, Ar",
      "Unreactive gases with full outer shells",
    ],
  ],
  "Names of some groups",
);

const groupFamilies = makeConcept({
  slug: "groups-1-2-7-and-8",
  title: "Groups 1, 2, 7 and 8",
  summary:
    "Name the families of Groups 1, 2, 7 and 8 and describe their properties and trends.",
  lesson: {
    objectives: [
      "Name the elements in Groups 1, 2, 7 and 8",
      "Describe the physical and chemical properties of each group",
      "Explain trends in reactivity down Group 1 and Group 7",
    ],
    explanation: [
      "Group 1 elements (lithium, sodium, potassium) are called the alkali metals. They are soft metals that can be cut with a knife, have low melting points, are stored under oil and have 1 outer electron, which they lose to form 1+ ions. They react with water to produce hydrogen gas and an alkaline solution (a hydroxide). Reactivity increases down the group, so potassium is more reactive than sodium, which is more reactive than lithium.",
      "Group 2 elements (beryllium, magnesium, calcium) are the alkaline earth metals. They have 2 outer electrons and form 2+ ions. They are harder, denser and less reactive than Group 1 metals, and they have higher melting points. Calcium reacts with cold water, while magnesium reacts with steam.",
      "Group 7 elements (fluorine, chlorine, bromine, iodine) are the halogens. They are non-metals with 7 outer electrons and gain one electron to form 1− ions. At room temperature chlorine is a pale green gas, bromine is a red-brown liquid and iodine is a dark grey solid. Reactivity decreases down Group 7, so chlorine is more reactive than bromine, which is more reactive than iodine.",
      "Group 8 elements (helium, neon, argon) are the noble gases. They have full outer shells, so they are stable and almost never react. They exist as single atoms (monatomic gases). Helium fills balloons because it is light and safe, neon is used in signs, and argon fills electric light bulbs to stop the filament burning.",
    ],
    keyFacts: [
      {
        title: "Group 1 trend",
        statement:
          "Reactivity increases down the group; melting point decreases.",
      },
      {
        title: "Group 7 trend",
        statement:
          "Reactivity decreases down the group; they become darker and denser.",
      },
      {
        title: "Group 8",
        statement: "Full outer shell, so very unreactive monatomic gases.",
      },
    ],
    workedExample: {
      problem: "Explain why argon is used to fill electric light bulbs.",
      steps: [
        "Argon has a full outer shell (2.8.8).",
        "So it is unreactive and does not react with the hot filament.",
        "This stops the filament burning away, so the bulb lasts longer.",
      ],
      answer: "Argon is unreactive because it has a full outer shell",
    },
    commonMistakes: [
      "Saying reactivity increases down Group 7; it decreases",
      "Calling Group 1 the halogens or Group 7 the alkali metals",
      "Thinking noble gases are unreactive because they are lighter than air",
    ],
    realLifeLink:
      "Sodium and potassium form the salts in your body fluids and fertilisers used by farmers around Kericho, and chlorine is added to water by Nairobi City Water to kill germs.",
    diagrams: [
      groupsTable,
      img(
        IMG.metals,
        "Metals from the periodic table",
        "Metals such as iron, copper and aluminium.",
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Group 1",
      statement: "Alkali metals: reactivity increases down the group.",
    },
    {
      kind: "property",
      title: "Group 7",
      statement: "Halogens: reactivity decreases down the group.",
    },
    {
      kind: "property",
      title: "Group 8",
      statement: "Noble gases: unreactive because of full outer shells.",
    },
  ],
  questions: [
    vq({
      key: "chem10-ptable-7",
      difficulty: "foundation",
      prompt:
        "Study the table. What is the family name of Group 1 (the cell marked ?)",
      diagram: table(
        ["Group", "Family name"],
        [
          ["1", "?"],
          ["2", "Alkaline earth metals"],
          ["7", "Halogens"],
          ["8", "Noble gases"],
        ],
      ),
      answer: mcq(
        ["Halogens", "Noble gases", "Alkali metals", "Transition metals"],
        2,
      ),
      finalAnswer: "Alkali metals",
      steps: [
        s(
          "Group 1 elements are alkali metals",
          "Recall the family name.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-8",
      difficulty: "foundation",
      prompt: "Why are the Group 8 elements unreactive?",
      diagram: atomQ(10, 10),
      answer: mcq(
        [
          "They have a full outer shell of electrons",
          "They are heavy metals",
          "They have one outer electron",
          "They have no electrons",
        ],
        0,
      ),
      finalAnswer: "They have a full outer shell of electrons",
      steps: [
        s(
          "The neon atom shown has the arrangement 2.8, a full outer shell",
          "A full shell is stable.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-9",
      difficulty: "standard",
      prompt:
        "Name the family of elements in Group 7 (fluorine, chlorine, bromine and iodine).",
      diagram: groupsTable,
      answer: text("halogens", "the halogens", "halogen"),
      finalAnswer: "Halogens",
      steps: [
        s("Group 7 elements are the halogens", "Recall the family name.", "B1"),
      ],
    }),
    vq({
      key: "chem10-ptable-10",
      difficulty: "standard",
      prompt:
        "The table shows melting points of Group 1 metals. Find the difference in melting point between lithium and potassium.",
      diagram: table(
        ["Metal", "Melting point (°C)"],
        [
          ["Lithium", "181"],
          ["Sodium", "98"],
          ["Potassium", "63"],
        ],
        "Group 1 melting points",
      ),
      answer: num(118, "°C"),
      finalAnswer: "118 °C",
      steps: [
        s("Subtract: lithium − potassium", "Find the difference.", "M1"),
        s("$181-63=118$ °C", "Substitute with the unit.", "A1"),
      ],
    }),
    vq({
      key: "chem10-ptable-11",
      difficulty: "standard",
      prompt:
        "The table shows the halogens at room temperature. What is the state of bromine (the cell marked ?)",
      diagram: table(
        ["Halogen", "Colour", "State at room temperature"],
        [
          ["Chlorine", "Pale green", "Gas"],
          ["Bromine", "Red-brown", "?"],
          ["Iodine", "Dark grey", "Solid"],
        ],
      ),
      answer: mcq(["Gas", "Liquid", "Solid", "Plasma"], 1),
      finalAnswer: "Liquid",
      steps: [
        s(
          "States change from gas to liquid to solid down Group 7",
          "Pattern in the table.",
          "M1",
        ),
        s("Bromine is a liquid", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "chem10-ptable-12",
      difficulty: "advanced",
      prompt:
        "Which of the following correctly compares the reactivity of the metals in Group 1 and the non-metals in Group 7?",
      diagram: groupsTable,
      answer: mcq(
        [
          "Both increase down their groups",
          "Group 1 increases down the group; Group 7 decreases down the group",
          "Group 1 decreases down the group; Group 7 increases down the group",
          "Both decrease down their groups",
        ],
        1,
      ),
      finalAnswer:
        "Group 1 increases down the group; Group 7 decreases down the group",
      steps: [
        s(
          "Group 1 metals lose an outer electron more easily as the atoms get larger",
          "Reactivity of metals increases down the group.",
          "B1",
        ),
        s(
          "Group 7 atoms gain an electron less easily as the atoms get larger",
          "Reactivity of non-metals decreases down the group.",
          "B1",
        ),
      ],
    }),
  ],
});

const valencyTable = table(
  ["Element", "Electron arrangement", "Outer electrons", "Valency"],
  [
    ["Sodium", "2.8.1", "1", "1"],
    ["Magnesium", "2.8.2", "2", "2"],
    ["Aluminium", "2.8.3", "3", "3"],
    ["Nitrogen", "2.5", "5", "3"],
    ["Oxygen", "2.6", "6", "2"],
    ["Chlorine", "2.8.7", "7", "1"],
    ["Neon", "2.8", "8", "0"],
  ],
  "Valency from electron arrangement",
);

const formulaFlow = flow(
  "Writing a chemical formula",
  [
    [
      "Write the symbols",
      "Write the symbols of the two elements side by side, e.g. Ca and Cl.",
      "atom",
    ],
    [
      "Write the valencies",
      "Write each valency below its symbol: Ca has 2 and Cl has 1.",
      "search",
    ],
    [
      "Swap the valencies",
      "Cross over the valencies so the valency of one becomes the subscript of the other.",
      "recycle",
    ],
    [
      "Simplify and write",
      "Remove common factors and omit a subscript of 1. Calcium chloride is CaCl2.",
      "check",
    ],
  ],
  { caption: "Crossing over the valencies gives the simplest formula." },
);

const valency = makeConcept({
  slug: "valency-and-simple-formulae",
  title: "Valency and simple formulae",
  summary:
    "Find the valency of an element from its electron arrangement and write simple chemical formulae.",
  lesson: {
    objectives: [
      "Define valency",
      "Deduce the valency of an element from its electron arrangement",
      "Write formulae for simple compounds by crossing over valencies",
    ],
    explanation: [
      "Valency is the combining power of an atom: the number of electrons an atom loses, gains or shares to get a full outer shell. For Groups 1 to 4, valency equals the number of outer electrons (Na = 1, Mg = 2, Al = 3, C = 4). For Groups 5 to 7, valency equals 8 minus the number of outer electrons (N = 3, O = 2, Cl = 1). The noble gases have a valency of 0.",
      "To write a formula, use the valencies of each element. For sodium chloride, sodium has valency 1 and chlorine has valency 1, so one atom combines with one atom: NaCl. For magnesium oxide, Mg has valency 2 and O has 2, so the formula is MgO (the 2 and 2 simplify to 1 and 1).",
      "For calcium chloride, Ca has valency 2 and Cl has 1. Cross over the valencies: Ca gets the 1 from chlorine and Cl gets the 2 from calcium, giving CaCl2. For aluminium oxide, Al has valency 3 and O has 2. Crossing over gives Al2O3. Hydrogen has valency 1 and oxygen 2, so water is H2O; nitrogen has 3 and hydrogen 1, so ammonia is NH3.",
      "Always check that the total positive valency equals the total negative valency. In Al2O3, 2 × 3 = 6 and 3 × 2 = 6. This balance means the compound is neutral. Subscripts of 1 are not written.",
    ],
    keyFacts: [
      {
        title: "Valency",
        statement:
          "Combining power of an atom: electrons lost, gained or shared to get a full outer shell.",
      },
      {
        title: "Groups 1 to 4",
        statement: "Valency equals the number of outer electrons.",
      },
      {
        title: "Groups 5 to 7",
        statement: "Valency equals 8 minus the number of outer electrons.",
      },
    ],
    workedExample: {
      problem: "Write the formula of aluminium oxide.",
      steps: [
        "Al is 2.8.3, so its valency is 3. O is 2.6, so its valency is 8 − 6 = 2.",
        "Cross over the valencies: Al gets 2 and O gets 3.",
        "The formula is Al2O3. Check: 2 × 3 = 3 × 2 = 6.",
      ],
      answer: "Al2O3",
    },
    commonMistakes: [
      "Using the outer electron count as valency for Groups 5 to 7 instead of 8 minus the outer electrons",
      "Forgetting to simplify, writing Mg2O2 instead of MgO",
      "Changing the subscripts after writing the formula, which changes the compound",
    ],
    realLifeLink:
      "Aluminium oxide, Al2O3, forms the protective layer on aluminium sufurias, and calcium carbonate in Kenyan limestone is used to make cement at the Athi River plants.",
    diagrams: [valencyTable, formulaFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Valency",
      statement: "The combining power of an atom of an element.",
    },
    {
      kind: "principle",
      title: "Balanced formula",
      statement:
        "Total positive valency equals total negative valency in a compound.",
    },
  ],
  questions: [
    vq({
      key: "chem10-ptable-13",
      difficulty: "foundation",
      prompt: "Magnesium has electron arrangement 2.8.2. What is its valency?",
      diagram: valencyTable,
      answer: mcq(["1", "2", "3", "8"], 1),
      finalAnswer: "2",
      steps: [
        s(
          "Group 2 has 2 outer electrons, so valency 2",
          "Valency equals outer electrons for Groups 1 to 4.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-14",
      difficulty: "foundation",
      prompt:
        "Chlorine has the electron arrangement 2.8.7. What is its valency?",
      diagram: atomQ(17, 18),
      answer: mcq(["1", "3", "7", "8"], 0),
      finalAnswer: "1",
      steps: [
        s(
          "It needs 1 more electron for a full shell: $8-7=1$",
          "Groups 5 to 7 use 8 minus outer electrons.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-15",
      difficulty: "standard",
      prompt:
        "Write the formula of sodium chloride using the valencies in the table.",
      diagram: table(
        ["Element", "Symbol", "Valency"],
        [
          ["Sodium", "Na", "1"],
          ["Chlorine", "Cl", "1"],
        ],
      ),
      answer: text("nacl", "NaCl"),
      finalAnswer: "NaCl",
      steps: [
        s(
          "Valencies 1 and 1 give a 1 : 1 ratio",
          "Cross over and simplify.",
          "M1",
        ),
        s("NaCl", "Write the formula.", "A1"),
      ],
    }),
    vq({
      key: "chem10-ptable-16",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to write the formula of calcium chloride. Which step is missing (marked ?)",
      diagram: flow("Writing the formula of calcium chloride", [
        ["Write the symbols", "Ca and Cl."],
        ["Write the valencies", "Ca has 2 and Cl has 1."],
        ["?"],
        ["Write the formula", "CaCl2."],
      ]),
      answer: mcq(
        [
          "Swap (cross over) the valencies",
          "Add the valencies together",
          "Multiply the valencies by the atomic numbers",
          "Remove the symbols",
        ],
        0,
      ),
      finalAnswer: "Swap (cross over) the valencies",
      steps: [
        s(
          "The valency of Ca becomes the subscript of Cl",
          "Cross-over rule.",
          "B1",
        ),
        s("Ca gets 1 and Cl gets 2, giving CaCl2", "Result.", "B1"),
      ],
    }),
    vq({
      key: "chem10-ptable-17",
      difficulty: "standard",
      prompt:
        "The atom shown has 15 protons, so its electron arrangement is 2.8.5. What is its valency?",
      diagram: atomQ(15, 16),
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s("Outer electrons = 5, Group 5", "Read the arrangement.", "M1"),
        s(
          "Valency $=8-5=3$",
          "Groups 5 to 7 use 8 minus outer electrons.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "chem10-ptable-18",
      difficulty: "advanced",
      prompt:
        "Write the formula of aluminium oxide using the valencies in the table.",
      diagram: table(
        ["Element", "Electron arrangement", "Valency"],
        [
          ["Aluminium", "2.8.3", "?"],
          ["Oxygen", "2.6", "?"],
        ],
      ),
      answer: text("al2o3", "Al2O3", "al₂o₃"),
      finalAnswer: "Al2O3",
      steps: [
        s(
          "Al valency 3 (3 outer electrons); O valency 2 (8 − 6)",
          "Find both valencies.",
          "M1",
        ),
        s("Cross over: Al gets 2, O gets 3", "Swap the valencies.", "M1"),
        s("Al2O3", "Write the formula.", "A1"),
      ],
    }),
  ],
});

export const inorganicA: SubStrandSeed[] = [
  {
    slug: "introduction-to-chemistry",
    title: "Introduction to Chemistry",
    description:
      "What chemistry is, its branches and careers, laboratory apparatus, safety rules, hazard symbols and the Bunsen burner.",
    concepts: [whatIsChemistry, apparatus, safetyBunsen],
  },
  {
    slug: "the-atom",
    title: "The Atom",
    description:
      "Sub-atomic particles, atomic and mass numbers, isotopes, relative atomic mass, electron arrangement and ions.",
    concepts: [subAtomic, isotopes, electronsIons],
  },
  {
    slug: "the-periodic-table",
    title: "The Periodic Table",
    description:
      "Groups and periods, position from electron arrangement, metals and non-metals, Groups 1, 2, 7 and 8, valency and simple formulae.",
    concepts: [groupsPeriods, groupFamilies, valency],
  },
];
