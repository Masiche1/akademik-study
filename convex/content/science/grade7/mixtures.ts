import type { StrandSeed } from "../../types.ts";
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
} from "../_helpers.ts";

/* KICD Grade 7 Integrated Science, Strand 2: Mixtures, Elements and Compounds.
 * Sub-strands: mixtures; acids, bases and indicators. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const mixtureTypesTable = table(
  ["Mixture", "Type"],
  [
    ["Sand and salt", "Solid-solid"],
    ["Salt and water", "Solid-liquid (solution)"],
    ["Ethanol and water", "Liquid-liquid, miscible"],
    ["Oil and water", "Liquid-liquid, immiscible"],
    ["Sand and water", "?"],
  ],
  "Types of mixtures",
);

const classifyFlow = (missing: boolean) =>
  net(
    "Pure substance or mixture?",
    [
      ["sample", "Take a sample, e.g. sea water", 0.5, 0, "beaker"],
      [
        "test",
        "Does it separate into different substances?",
        0.5,
        0.52,
        "search",
        "decision",
      ],
      [
        "mixture",
        missing ? "?" : "It is a mixture",
        0.08,
        1,
        "check",
        "result",
      ],
      ["pure", "It may be a pure substance", 0.92, 1, "cross", "result"],
    ],
    [
      ["sample", "test", "Filter, sieve or use a magnet"],
      ["test", "mixture", "Yes"],
      ["test", "pure", "No"],
    ],
    missing
      ? []
      : [
          [
            "Take a sample",
            "Start with the material you want to classify, for example sea water, muddy water or distilled water.",
            "beaker",
          ],
          [
            "Try physical separation",
            "Try filtering, evaporating, sieving or using a magnet. Physical methods separate parts without making new substances.",
            "search",
          ],
          [
            "Yes: a mixture",
            "If two or more different substances come out, the sample was a mixture. Each part keeps its own properties, like salt and water from sea water.",
            "check",
          ],
          [
            "No: may be pure",
            "If nothing separates, the sample may be a pure substance such as distilled water. Checking its fixed melting or boiling point confirms it.",
            "cross",
          ],
        ],
    { aspect: 0.8, caption: "A decision chart for classifying a material." },
  );

const saltSandIronFlow = (missing: boolean) =>
  flow(
    "Separating salt, sand and iron filings",
    [
      [
        "Use a magnet",
        "Pass a magnet over the mixture. Iron filings are attracted and stick to it, so they are removed first.",
      ],
      missing
        ? ["?"]
        : [
            "Add water and stir",
            "Salt dissolves in water but sand does not, so the salt is now in solution and the sand stays as a solid.",
          ],
      [
        "Filter",
        "Pour through filter paper. Sand is trapped as residue; the salt solution (filtrate) passes through.",
      ],
      [
        "Evaporate the filtrate",
        "Heat the filtrate until the water boils away. Solid salt is left in the dish.",
      ],
    ],
    { caption: "Each step uses a different property of the substances." },
  );

const distillationFlow = (missing: boolean) =>
  flow(
    "Simple distillation of salty water",
    [
      [
        "Heat the flask",
        "The salt water in the flask is heated until it boils.",
      ],
      [
        "Water boils",
        "Pure water boils at 100 degrees Celsius and changes to vapour. The salt is left behind in the flask.",
      ],
      missing
        ? ["?"]
        : [
            "Vapour cools in the condenser",
            "Cold water flows round the Liebig condenser. The hot vapour loses heat and changes back to liquid water (condensation).",
          ],
      [
        "Collect the distillate",
        "Pure water drips into the receiving flask. This liquid is called the distillate.",
      ],
    ],
    {
      caption:
        "Distillation separates a liquid from the dissolved solid in it.",
    },
  );

const indicatorTestFlow = (missing: boolean) =>
  flow(
    "Testing a substance with an indicator",
    [
      [
        "Put sample in test tube",
        "Pour about 2 cm depth of the substance, such as lemon juice, into a clean test tube.",
      ],
      missing
        ? ["?"]
        : [
            "Add indicator drops",
            "Add 2 to 3 drops of the indicator, for example litmus solution, and shake gently.",
          ],
      [
        "Observe the colour",
        "Look carefully at the colour change in the test tube.",
      ],
      [
        "Interpret and record",
        "The colour tells you whether the substance is an acid, a base or neutral. Write the result in a table.",
      ],
    ],
    { caption: "Always use clean test tubes and never taste the substances." },
  );

const plantIndicatorFlow = flow(
  "Making a plant extract indicator",
  [
    [
      "Crush the petals",
      "Crush red cabbage leaves or flame-tree flowers using a mortar and pestle so the coloured pigment is released.",
    ],
    [
      "Add ethanol or hot water",
      "The pigment dissolves in the liquid, making a coloured solution.",
    ],
    [
      "Filter",
      "Filter the mixture so that bits of plant stay on the filter paper and only the coloured extract passes through.",
    ],
    [
      "Test with acids and bases",
      "Add drops of the extract to lemon juice and to soap solution. The extract changes to different colours, so it works as an indicator.",
    ],
  ],
  { caption: "Plant pigments change colour in acids and bases." },
);

const limeSoilFlow = (missing: boolean) =>
  flow(
    "Neutralising acidic soil with lime",
    [
      [
        "Test the soil",
        "Mix a soil sample with water and test it with universal indicator.",
      ],
      [
        "Find soil is acidic",
        "A yellow or orange colour shows pH below 7. Many crops, such as maize, grow poorly in very acidic soil.",
      ],
      missing
        ? ["?"]
        : [
            "Spread lime",
            "Lime is a base. It reacts with the acids in the soil and neutralises them, raising the pH.",
          ],
      [
        "Mix and retest",
        "Dig the lime into the soil and test again after some time until the pH is close to 7.",
      ],
    ],
    {
      caption:
        "Farmers in Kericho and Kiambu use lime to improve acidic soils.",
    },
  );

const homeSubstancesTable = table(
  ["Acids from home", "Bases from home"],
  [
    ["Lemon juice", "Soap"],
    ["Vinegar", "Wood ash solution"],
    ["Sour milk", "Baking soda"],
    ["Oranges", "Toothpaste"],
  ],
  "Everyday acids and bases",
);

const indicatorColourTable = table(
  ["Indicator", "In acid", "In neutral", "In base"],
  [
    ["Litmus", "Red", "Purple", "Blue"],
    ["Methyl orange", "Red", "Orange", "Yellow"],
    ["Phenolphthalein", "Colourless", "Colourless", "Pink"],
  ],
  "Indicator colours",
);

const universalTable = table(
  ["pH", "Universal indicator colour", "Nature"],
  [
    ["1-2", "Red", "Strong acid"],
    ["3-4", "Orange", "Acid"],
    ["5-6", "Yellow", "Weak acid"],
    ["7", "Green", "Neutral"],
    ["8-9", "Blue", "Weak base"],
    ["10-11", "Indigo", "Base"],
    ["12-14", "Purple", "Strong base"],
  ],
  "Universal indicator and the pH scale",
);

/* ------------------------------------------------------------------ */
/* 1. Pure substances and mixtures                                    */
/* ------------------------------------------------------------------ */

const mixturesConcept = makeConcept({
  slug: "pure-substances-and-mixtures",
  title: "Pure substances and mixtures",
  summary:
    "Tell a pure substance from a mixture and name the types of mixtures, including miscible and immiscible liquids.",
  lesson: {
    objectives: [
      "Distinguish a pure substance from a mixture",
      "Name and give examples of solid-solid, solid-liquid and liquid-liquid mixtures",
      "Explain the terms miscible and immiscible",
    ],
    explanation: [
      "A pure substance contains only one kind of matter. Distilled water, gold and table salt are pure substances. A mixture contains two or more substances that are only mixed together, not chemically joined. Sea water, soil, milk, air and ugali with sukuma wiki on a plate are all mixtures.",
      "The parts of a mixture keep their own properties and can be separated by physical methods such as filtering or using a magnet. The parts can be in any amount, for example a cup of tea can be weak or strong. A mixture has no fixed melting or boiling point.",
      "Mixtures are grouped by the states of their parts. Solid-solid mixtures include sand and salt, or maize and beans mixed in githeri. Solid-liquid mixtures include salt in water (a solution, because the salt dissolves) and sand in water (it does not dissolve and settles). Liquid-liquid mixtures include ethanol and water, and oil and water.",
      "Two liquids that mix completely to give one layer are miscible, for example ethanol and water or tea and milk. Two liquids that do not mix and form separate layers are immiscible, for example cooking oil and water, or kerosene and water.",
    ],
    keyFacts: [
      {
        title: "Pure substance",
        statement:
          "Made of only one kind of matter, for example distilled water.",
      },
      {
        title: "Mixture",
        statement:
          "Two or more substances not chemically joined; each keeps its own properties.",
      },
      {
        title: "Miscible and immiscible",
        statement:
          "Miscible liquids mix fully; immiscible liquids form layers.",
      },
    ],
    workedExample: {
      problem: "Classify a mixture of cooking oil and water.",
      diagram: mixtureTypesTable,
      steps: [
        "Both parts are liquids, so it is a liquid-liquid mixture.",
        "Oil floats on water and the two form separate layers.",
        "Liquids that do not mix are immiscible.",
      ],
      answer: "A liquid-liquid mixture of immiscible liquids.",
    },
    commonMistakes: [
      "Thinking that clear or colourless means pure; clear sea water is still a mixture",
      "Saying a solution is not a mixture; salt in water is a solid-liquid mixture",
      "Mixing up miscible (mix) and immiscible (do not mix)",
    ],
    realLifeLink:
      "Fresh milk from a Kenyan dairy, sea water at the coast, and the soil on your shamba are all mixtures. Mixing oil and water in a mandazi dough shows how immiscible liquids separate.",
    diagrams: [
      classifyFlow(false),
      mixtureTypesTable,
      img(
        IMG.labApparatus,
        "Apparatus on a laboratory bench",
        "Apparatus used for mixing and separating substances.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Mixture",
      statement:
        "A mixture is two or more substances physically mixed, not chemically combined.",
    },
    {
      kind: "definition",
      title: "Miscible liquids",
      statement:
        "Miscible liquids mix completely and form one layer; immiscible liquids form separate layers.",
    },
  ],
  questions: [
    vq({
      key: "sci7-mix-1",
      difficulty: "foundation",
      prompt: "Which of these is a pure substance?",
      answer: mcq(["Sea water", "Distilled water", "Soil", "Milk"], 1),
      finalAnswer: "Distilled water",
      steps: [
        s(
          "Distilled water",
          "It contains only water; the others have several substances.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mix-2",
      difficulty: "foundation",
      prompt:
        "Cooking oil and water form two separate layers. What type of mixture is this?",
      answer: mcq(
        [
          "Solid-solid",
          "Solid-liquid",
          "Liquid-liquid, miscible",
          "Liquid-liquid, immiscible",
        ],
        3,
      ),
      finalAnswer: "Liquid-liquid, immiscible",
      steps: [
        s(
          "Both are liquids that do not mix",
          "They form layers, so they are immiscible.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mix-3",
      difficulty: "standard",
      prompt: "Use the table. What type of mixture is sand and water?",
      diagram: mixtureTypesTable,
      answer: mcq(
        [
          "Liquid-liquid, miscible",
          "Solid-solid",
          "Solid-liquid",
          "Pure substance",
        ],
        2,
      ),
      finalAnswer: "Solid-liquid",
      steps: [
        s(
          "Sand is a solid and water is a liquid",
          "One solid and one liquid.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mix-4",
      difficulty: "standard",
      prompt: "Which statement is true about a mixture?",
      answer: mcq(
        [
          "Its parts are chemically joined",
          "Its parts keep their own properties",
          "It always has a fixed boiling point",
          "It cannot be separated",
        ],
        1,
      ),
      finalAnswer: "Its parts keep their own properties",
      steps: [
        s(
          "Parts are only mixed, not joined",
          "So each part keeps its own properties and can be separated physically.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-mix-5",
      difficulty: "standard",
      prompt:
        "Use the decision chart. A sample separates into two different substances using a magnet and filter paper. What goes in the box marked ?",
      diagram: classifyFlow(true),
      answer: mcq(
        [
          "It is a pure substance",
          "It is an element",
          "It is a gas",
          "It is a mixture",
        ],
        3,
      ),
      finalAnswer: "It is a mixture",
      steps: [
        s(
          "The sample was separated by physical means into different substances",
          "This is what the missing step shows.",
          "M1",
        ),
        s(
          "Only mixtures can be separated physically",
          "So the sample is a mixture.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-mix-6",
      difficulty: "advanced",
      prompt:
        "A learner says that clear sea water is a pure substance because it looks clear. Which reply is correct?",
      answer: mcq(
        [
          "It is a mixture because it contains dissolved salts that can be separated by evaporation",
          "It is pure because it is colourless",
          "It is pure because it is a liquid",
          "It is a mixture because it is salty tasting only",
        ],
        0,
      ),
      finalAnswer:
        "It is a mixture because dissolved salts can be separated by evaporation",
      steps: [
        s(
          "Appearance does not show purity",
          "Dissolved substances cannot be seen.",
          "M1",
        ),
        s(
          "Evaporating sea water leaves salt behind",
          "So sea water has more than one substance.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Separating mixtures                                             */
/* ------------------------------------------------------------------ */

const methodsTable = (missing: boolean) =>
  table(
    ["Mixture", "Method of separation"],
    [
      ["Chalk dust and water", "Filtration"],
      ["Colours in black ink", "Paper chromatography"],
      ["Iodine and sand", "Sublimation"],
      ["Ethanol and water", missing ? "?" : "Fractional distillation"],
      ["Oil and water", "Separating funnel"],
    ],
    "Choosing a separation method",
  );

const separation = makeConcept({
  slug: "separating-mixtures",
  title: "Separating mixtures",
  summary:
    "Choose and describe methods of separating mixtures, from sieving and filtration to distillation and chromatography, with Kenyan applications.",
  lesson: {
    objectives: [
      "Describe sieving, decantation, filtration, evaporation, crystallisation, distillation, separating funnel, sublimation, magnetic separation and chromatography",
      "Choose a suitable method for a given mixture",
      "Relate methods to salt making, oil refining and water treatment",
    ],
    explanation: [
      "Each method uses a difference in properties. Sieving separates solids of different sizes, such as flour from bran. Decantation pours off a liquid from a settled solid. Filtration uses filter paper to trap an insoluble solid (residue) while the liquid (filtrate) passes through. A magnet separates magnetic materials, such as iron filings from sulphur.",
      "Evaporation heats a solution until the liquid goes off as vapour, leaving the dissolved solid. Crystallisation heats the solution until it is saturated, then cools it slowly so pure crystals form. Sublimation separates a solid that turns directly to gas, such as iodine or ammonium chloride, from one that does not, such as sand. A separating funnel separates immiscible liquids: the denser liquid is run off from the bottom, for example water from oil.",
      "Simple distillation separates a liquid from a dissolved solid. The solution is boiled, the vapour is cooled in a Liebig condenser and the pure liquid, the distillate, is collected. Fractional distillation separates miscible liquids with different boiling points. In ethanol and water, ethanol boils at 78 degrees Celsius and leaves first up a fractionating column, while water boils at 100 degrees Celsius. Crude oil is separated by fractional distillation in refineries into petrol, kerosene, diesel and others.",
      "Paper chromatography separates coloured substances such as the dyes in ink or plant pigments. A spot is placed on a pencil line on chromatography paper, and the bottom edge is dipped in a solvent. The solvent rises and carries the colours up at different speeds, so they separate. Applications include making salt from sea water by evaporation in shallow pans at Malindi and Gongoni, extracting soda ash and salt at Lake Magadi, and treating water using sedimentation, decantation, filtration and chlorination.",
    ],
    keyFacts: [
      {
        title: "Filtration",
        statement:
          "Separates an insoluble solid from a liquid; the solid is the residue and the liquid the filtrate.",
      },
      {
        title: "Distillation",
        statement:
          "Simple distillation separates a liquid from a dissolved solid; fractional distillation separates miscible liquids.",
      },
      {
        title: "Chromatography",
        statement:
          "Separates coloured substances because they move at different speeds up the paper.",
      },
    ],
    workedExample: {
      problem:
        "How can you obtain dry salt from a mixture of salt, sand and iron filings?",
      diagram: saltSandIronFlow(false),
      steps: [
        "Remove the iron filings with a magnet.",
        "Add water to dissolve the salt; sand does not dissolve.",
        "Filter to remove the sand.",
        "Evaporate the filtrate to get the salt.",
      ],
      answer:
        "Magnet, then dissolve in water, filter and evaporate the filtrate.",
    },
    commonMistakes: [
      "Using filtration to separate a dissolved solid such as salt from water",
      "Confusing the residue (stays on the paper) with the filtrate (passes through)",
      "Drawing the chromatography start line in ink instead of pencil, since ink would also run",
    ],
    realLifeLink:
      "Salt makers at Malindi and Gongoni let sea water evaporate in shallow pans under the sun. At Lake Magadi, brine is evaporated to give soda ash and salt, and water works use sedimentation and filtration to give clean tap water.",
    diagrams: [
      saltSandIronFlow(false),
      distillationFlow(false),
      methodsTable(false),
      img(
        IMG.labApparatus,
        "Laboratory apparatus including flasks and glassware",
        "Apparatus used to filter and distil.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Choosing a method",
      statement:
        "Pick a separation method that uses a difference in properties such as size, solubility, boiling point or magnetism.",
    },
    {
      kind: "definition",
      title: "Distillate",
      statement:
        "The distillate is the pure liquid collected after condensing the vapour.",
    },
  ],
  questions: [
    vq({
      key: "sci7-sep-1",
      difficulty: "foundation",
      prompt: "Which method separates sand from water?",
      answer: mcq(
        ["Evaporation", "Filtration", "Sublimation", "Chromatography"],
        1,
      ),
      finalAnswer: "Filtration",
      steps: [
        s(
          "Sand is an insoluble solid",
          "Filter paper traps the sand and lets water pass.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-sep-2",
      difficulty: "foundation",
      prompt:
        "Name the simple method of separating iron filings from sulphur powder.",
      answer: {
        type: "text",
        accepted: [
          "magnet",
          "magnetic separation",
          "using a magnet",
          "a magnet",
          "magnetism",
        ],
      },
      finalAnswer: "Magnetic separation (using a magnet)",
      steps: [
        s(
          "Iron is magnetic and sulphur is not",
          "The magnet picks up the iron.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-sep-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to separate salt, sand and iron filings. What is the missing second step?",
      diagram: saltSandIronFlow(true),
      answer: mcq(
        [
          "Burn the mixture",
          "Cool the mixture",
          "Add water and stir",
          "Sift the mixture",
        ],
        2,
      ),
      finalAnswer: "Add water and stir",
      steps: [
        s(
          "After the magnet, the salt and sand remain",
          "They must be separated next.",
          "M1",
        ),
        s(
          "Add water so that salt dissolves",
          "The sand can then be filtered off.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-sep-4",
      difficulty: "standard",
      prompt:
        "At Malindi, salt is obtained from sea water in shallow pans using the heat of the sun. Which process is this?",
      answer: mcq(
        ["Evaporation", "Filtration", "Sieving", "Magnetic separation"],
        0,
      ),
      finalAnswer: "Evaporation",
      steps: [
        s(
          "Water changes to vapour and leaves salt behind",
          "This is evaporation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-sep-5",
      difficulty: "standard",
      prompt: "Use the table. Which method separates ethanol and water?",
      diagram: methodsTable(true),
      answer: mcq(
        ["Filtration", "Fractional distillation", "Sublimation", "Sieving"],
        1,
      ),
      finalAnswer: "Fractional distillation",
      steps: [
        s(
          "Ethanol and water are miscible liquids",
          "They cannot be separated by a funnel or filter.",
          "M1",
        ),
        s(
          "They have different boiling points",
          "So fractional distillation is used.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-sep-6",
      difficulty: "advanced",
      prompt:
        "In fractional distillation of ethanol and water, ethanol is collected first. Why?",
      diagram: distillationFlow(false),
      answer: mcq(
        [
          "Ethanol is heavier than water",
          "Ethanol is a solid",
          "Ethanol has a lower boiling point than water",
          "Ethanol does not form vapour",
        ],
        2,
      ),
      finalAnswer:
        "Ethanol has a lower boiling point (78 degrees Celsius) than water (100 degrees Celsius)",
      steps: [
        s(
          "Ethanol boils at 78 degrees Celsius, water at 100",
          "The liquid with the lower boiling point turns to vapour first.",
          "M1",
        ),
        s(
          "Ethanol vapour reaches the condenser first",
          "So it is collected first.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Acids and bases                                                 */
/* ------------------------------------------------------------------ */

const acidsBases = makeConcept({
  slug: "acids-and-bases",
  title: "Acids and bases",
  summary:
    "Recognise acids and bases around the home, describe their properties and explain uses such as antacids, lime and treating stings.",
  lesson: {
    objectives: [
      "Give examples of acids and bases found at home",
      "State properties of acids and bases",
      "Describe uses of acids and bases, including antacids and treating stings",
    ],
    explanation: [
      "Acids taste sour and turn blue litmus red. Lemons, oranges, vinegar and sour milk contain acids. Bases feel soapy and taste bitter. Soap, wood ash, baking soda and toothpaste are bases. A base that dissolves in water is called an alkali. Never taste unknown substances in the laboratory, because strong acids and bases can burn.",
      "Strength is different from concentration. A strong acid, like the acid in a car battery, has a very low pH and can burn skin. A weak acid, like the citric acid in lemons or the ethanoic acid in vinegar, has a pH closer to 7. In the same way, drain cleaner is a strong base while baking soda is a weak base. Water that is neither acid nor base is neutral.",
      "Acids and bases have many uses. Antacids, which are bases such as milk of magnesia, relieve indigestion by neutralising extra stomach acid. Farmers add lime to acidic soil to raise its pH. A bee sting is acidic, so it is soothed with a mild base such as baking soda. A wasp sting is a base, so it is soothed with a mild acid such as vinegar or lemon juice. Toothpaste, a base, neutralises acids made by bacteria in the mouth.",
      "Neutralisation is the reaction of an acid with a base to form a neutral product, often salt and water. When we use an antacid or add lime to the soil we are using neutralisation. To test a substance we use an indicator, a substance that has different colours in acids and bases.",
    ],
    keyFacts: [
      {
        title: "Acids",
        statement: "Taste sour, turn blue litmus red, have pH below 7.",
      },
      {
        title: "Bases",
        statement:
          "Feel soapy, turn red litmus blue, have pH above 7; soluble bases are alkalis.",
      },
      {
        title: "Neutralisation",
        statement:
          "An acid and a base react to give a neutral product, as when an antacid treats indigestion.",
      },
    ],
    workedExample: {
      problem:
        "A farmer's soil turns yellow with universal indicator (pH about 5). What should she add and why?",
      diagram: limeSoilFlow(false),
      steps: [
        "Yellow means a weak acid, so the soil is acidic.",
        "A base is needed to neutralise it.",
        "Lime is a base that is cheap and safe to apply.",
      ],
      answer: "Add lime to neutralise the soil acid and raise the pH.",
    },
    commonMistakes: [
      "Tasting chemicals to find out if they are acids",
      "Thinking all bases are alkalis; only bases that dissolve in water are alkalis",
      "Treating a bee sting and a wasp sting with the same substance",
    ],
    realLifeLink:
      "Mothers in Kenyan homes use lemon to remove stains, ash to clean sufuria and baking soda in cooking. Hospitals give antacids for indigestion and farmers in Kericho add lime to acidic tea soils.",
    diagrams: [
      homeSubstancesTable,
      indicatorTestFlow(false),
      limeSoilFlow(false),
      sim(
        {
          kind: "indicator",
          substances: [
            { name: "Lemon juice", pH: 2 },
            { name: "Vinegar", pH: 3 },
            { name: "Sour milk", pH: 5 },
            { name: "Water", pH: 7 },
            { name: "Baking soda", pH: 9 },
            { name: "Soap", pH: 10 },
            { name: "Wood ash solution", pH: 12 },
          ],
          indicator: "universal",
        },
        {
          caption:
            "Choose an indicator and press Add indicator to test home substances.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Acids",
      statement:
        "Acids taste sour, turn blue litmus red and have pH less than 7.",
    },
    {
      kind: "property",
      title: "Bases",
      statement:
        "Bases feel soapy, turn red litmus blue and have pH greater than 7.",
    },
    {
      kind: "definition",
      title: "Neutralisation",
      statement:
        "Neutralisation is the reaction between an acid and a base that gives a neutral product.",
    },
  ],
  questions: [
    vq({
      key: "sci7-acid-1",
      difficulty: "foundation",
      prompt: "Which of these contains an acid?",
      diagram: homeSubstancesTable,
      answer: mcq(["Wood ash", "Soap", "Lemon juice", "Toothpaste"], 2),
      finalAnswer: "Lemon juice",
      steps: [
        s(
          "Lemon juice tastes sour",
          "Sour taste shows it contains an acid.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-acid-2",
      difficulty: "foundation",
      prompt: "What taste do acids have?",
      answer: {
        type: "text",
        accepted: ["sour", "sour taste", "it is sour", "they are sour"],
      },
      finalAnswer: "Sour",
      steps: [s("Acids taste sour", "Like lemon and vinegar.", "B1")],
    }),
    vq({
      key: "sci7-acid-3",
      difficulty: "standard",
      prompt:
        "Lemon juice is tested with litmus in the virtual lab. What colour does litmus turn in lemon juice?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [
            { name: "Lemon juice", pH: 2 },
            { name: "Soap", pH: 10 },
          ],
          indicator: "litmus",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(["Red", "Blue", "Purple", "Colourless"], 0),
      finalAnswer: "Red",
      steps: [
        s("Lemon juice is acidic (pH 2)", "pH below 7 means acid.", "M1"),
        s("Litmus is red in acids", "So the colour is red.", "A1"),
      ],
    }),
    vq({
      key: "sci7-acid-4",
      difficulty: "standard",
      prompt:
        "In the flow chart for testing a substance, which step is missing?",
      diagram: indicatorTestFlow(true),
      answer: mcq(
        [
          "Boil the substance",
          "Taste the substance",
          "Filter the substance",
          "Add a few drops of indicator",
        ],
        3,
      ),
      finalAnswer: "Add a few drops of indicator",
      steps: [
        s(
          "The colour is observed after the missing step",
          "A colour change needs an indicator.",
          "M1",
        ),
        s(
          "Add 2 to 3 drops of indicator",
          "This gives the colour change.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "sci7-acid-5",
      difficulty: "standard",
      prompt:
        "A wasp sting is a base. Which household substance is best for soothing it?",
      answer: mcq(["Baking soda", "Vinegar", "Soap", "Wood ash"], 1),
      finalAnswer: "Vinegar",
      steps: [
        s("A base is neutralised by an acid", "So use a mild acid.", "M1"),
        s("Vinegar is a mild acid", "It soothes the wasp sting.", "A1"),
      ],
    }),
    vq({
      key: "sci7-acid-6",
      difficulty: "advanced",
      prompt:
        "Sour milk, water and baking soda solution are tested with litmus. Which one does litmus show as purple?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [
            { name: "Sour milk", pH: 5 },
            { name: "Water", pH: 7 },
            { name: "Baking soda", pH: 9 },
          ],
          indicator: "litmus",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(["Sour milk", "Baking soda", "Water", "None of them"], 2),
      finalAnswer: "Water",
      steps: [
        s("Litmus is purple in neutral solutions", "Neutral means pH 7.", "M1"),
        s("Water has pH 7", "So water gives purple.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Indicators and the pH scale                                     */
/* ------------------------------------------------------------------ */

const indicatorsPh = makeConcept({
  slug: "indicators-and-the-ph-scale",
  title: "Indicators and the pH scale",
  summary:
    "Use litmus, phenolphthalein, methyl orange, universal indicator and plant extracts, and read the pH scale from 1 to 14.",
  lesson: {
    objectives: [
      "Name common indicators and state their colours in acids and bases",
      "Make and test a plant extract indicator",
      "Use the pH scale to classify solutions as strong or weak acids and bases",
    ],
    explanation: [
      "An indicator is a substance that changes colour depending on whether a solution is acidic, basic or neutral. Litmus is red in acids, blue in bases and purple in neutral solutions. Methyl orange is red in acids, orange in neutral and yellow in bases. Phenolphthalein is colourless in acids and neutral solutions but pink in bases.",
      "You can make an indicator at home or school from plants. Red cabbage and flame-tree flowers contain pigments that change colour. Crush the plant material, add ethanol or hot water, filter and test the extract with lemon juice and soap solution. Your extract may be one colour in acid, another in base.",
      "Universal indicator is a mixture of indicators that gives a range of colours. The pH scale runs from 1 to 14. A pH below 7 is acidic, 7 is neutral and above 7 is basic. Red (pH 1 to 2) shows a strong acid, orange (3 to 4) and yellow (5 to 6) show weaker acids, green is neutral, blue (8 to 9) is a weak base, indigo is a base and purple (12 to 14) is a strong base.",
      "Strong acids and strong bases have extreme pH values, such as 1 or 14, and are dangerous. Weak acids and bases, such as lemon juice and baking soda, have pH closer to 7. The pH scale helps farmers choose soil treatments, helps hospitals choose antacids and helps water works check that drinking water is close to neutral.",
    ],
    keyFacts: [
      {
        title: "Litmus",
        statement: "Red in acid, purple in neutral, blue in base.",
      },
      {
        title: "Phenolphthalein",
        statement: "Pink in a base, colourless in acid or neutral solutions.",
      },
      {
        title: "pH scale",
        statement:
          "Below 7 is acid, 7 is neutral, above 7 is base. Universal indicator is red for strong acid and purple for strong base.",
      },
    ],
    workedExample: {
      problem:
        "Wood ash solution has pH 12. What colour does universal indicator turn and what is its nature?",
      diagram: universalTable,
      steps: [
        "pH 12 is above 11, so universal indicator is purple.",
        "pH above 11 means a strong base.",
      ],
      answer: "Purple; a strong base.",
    },
    commonMistakes: [
      "Saying phenolphthalein is pink in acid; it is colourless in acids",
      "Thinking pH 1 is a strong base; low pH means strong acid",
      "Forgetting that a green universal indicator colour means neutral",
    ],
    realLifeLink:
      "Flame-tree flowers and red cabbage can serve as cheap indicators in Kenyan schools. Water works check pH, and farmers test soil before adding lime or fertiliser.",
    diagrams: [
      img(
        IMG.indicators,
        "Test tubes of rainbow indicator colours next to a lemon and a bar of soap",
        "Universal indicator changes colour across the pH scale.",
      ),
      indicatorColourTable,
      universalTable,
      plantIndicatorFlow,
      limeSoilFlow(false),
      sim(
        {
          kind: "indicator",
          substances: [
            { name: "Vinegar", pH: 3 },
            { name: "Sour milk", pH: 5 },
            { name: "Water", pH: 7 },
            { name: "Toothpaste", pH: 9 },
            { name: "Soap", pH: 10 },
            { name: "Wood ash solution", pH: 12 },
          ],
          indicator: "methylOrange",
        },
        { caption: "Try each of the four indicators and compare the colours." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Indicator",
      statement:
        "An indicator is a substance that shows by its colour whether a solution is acidic, basic or neutral.",
    },
    {
      kind: "convention",
      title: "pH scale",
      statement: "pH 7 is neutral; below 7 is acidic and above 7 is basic.",
    },
    {
      kind: "property",
      title: "Universal indicator",
      statement:
        "Universal indicator is red for strong acids, green for neutral and purple for strong bases.",
    },
  ],
  questions: [
    vq({
      key: "sci7-ph-1",
      difficulty: "foundation",
      prompt: "What is the pH of a neutral solution such as pure water?",
      answer: { type: "numeric", value: 7 },
      finalAnswer: "7",
      steps: [
        s(
          "Neutral solutions have pH 7",
          "Below 7 is acid, above 7 is base.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "sci7-ph-2",
      difficulty: "foundation",
      prompt:
        "Soap (pH 10) is tested with phenolphthalein. What colour does it turn?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [
            { name: "Soap", pH: 10 },
            { name: "Lemon juice", pH: 2 },
          ],
          indicator: "phenolphthalein",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(["Colourless", "Pink", "Yellow", "Red"], 1),
      finalAnswer: "Pink",
      steps: [s("Soap is a base", "Phenolphthalein is pink in bases.", "B1")],
    }),
    vq({
      key: "sci7-ph-3",
      difficulty: "standard",
      prompt:
        "Baking soda solution (pH 9) is tested with methyl orange. What colour is seen?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [
            { name: "Baking soda", pH: 9 },
            { name: "Vinegar", pH: 3 },
          ],
          indicator: "methylOrange",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(["Red", "Orange", "Yellow", "Pink"], 2),
      finalAnswer: "Yellow",
      steps: [
        s(
          "Baking soda is a base (pH above 7)",
          "Methyl orange changes in bases.",
          "M1",
        ),
        s("Methyl orange is yellow in bases", "So the colour is yellow.", "A1"),
      ],
    }),
    vq({
      key: "sci7-ph-4",
      difficulty: "standard",
      prompt:
        "Sour milk of pH 5 is tested with universal indicator. What colour is seen?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [{ name: "Sour milk", pH: 5 }],
          indicator: "universal",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(["Red", "Orange", "Yellow", "Green"], 2),
      finalAnswer: "Yellow (a weak acid)",
      steps: [
        s(
          "pH 5 is between 5 and 6",
          "That range is yellow for universal indicator.",
          "M1",
        ),
        s("pH below 7 is acidic", "So it is a weak acid.", "A1"),
      ],
    }),
    vq({
      key: "sci7-ph-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to treat acidic soil. What is the missing step?",
      diagram: limeSoilFlow(true),
      answer: mcq(
        [
          "Add more acid",
          "Spread lime on the soil",
          "Remove all the soil",
          "Heat the soil",
        ],
        1,
      ),
      finalAnswer: "Spread lime on the soil",
      steps: [
        s("The soil is acidic and needs a base", "Lime is a base.", "M1"),
        s("Spread lime to neutralise the acid", "Then mix and retest.", "A1"),
      ],
    }),
    vq({
      key: "sci7-ph-6",
      difficulty: "advanced",
      prompt:
        "Wood ash solution (pH 12) is tested with universal indicator. What colour is seen and what is its nature?",
      diagram: sim(
        {
          kind: "indicator",
          substances: [{ name: "Wood ash solution", pH: 12 }],
          indicator: "universal",
          hideResult: true,
        },
        { interactive: false },
      ),
      answer: mcq(
        [
          "Purple, strong base",
          "Red, strong acid",
          "Green, neutral",
          "Yellow, weak acid",
        ],
        0,
      ),
      finalAnswer: "Purple, a strong base",
      steps: [
        s(
          "pH 12 is above 11",
          "Universal indicator is purple above pH 11.",
          "M1",
        ),
        s("pH of 11 or more is a strong base", "So it is a strong base.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const mixtures7: StrandSeed = {
  slug: "mixtures-elements-and-compounds",
  title: "Mixtures, Elements and Compounds",
  subStrands: [
    {
      slug: "mixtures",
      title: "Mixtures",
      description:
        "Pure substances and mixtures, types of mixtures and methods of separating mixtures with Kenyan applications.",
      concepts: [mixturesConcept, separation],
    },
    {
      slug: "acids-bases-and-indicators",
      title: "Acids, Bases and Indicators",
      description:
        "Properties and uses of acids and bases, indicators, plant extracts and the pH scale.",
      concepts: [acidsBases, indicatorsPh],
    },
  ],
};
