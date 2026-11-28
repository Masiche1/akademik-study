import type { StrandSeed, SubStrandSeed } from "../../types.ts";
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
import { photosynthesisNet } from "../../science/cycles.ts";

/* Grade 10 Biology (KICD), Strand: Anatomy and Physiology of Plants.
 * Sub-strands: nutrition, transport, gaseous exchange and respiration. */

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

/** Frozen pondweed-and-lamp diagram; the bubble readout is hidden in questions. */
const photoQ = (lampDistance: number) =>
  sim(
    { kind: "photosynthesis", lampDistance, hideResult: true },
    { interactive: false },
  );

/** Frozen Visking tubing diagram (% sugar inside and outside); result hidden. */
const osmQ = (inside: number, outside: number) =>
  sim(
    { kind: "osmosis", inside, outside, hideResult: true },
    { interactive: false },
  );

/* ================================================================== */
/* Sub-strand 1: Nutrition in plants                                   */
/* ================================================================== */

const leafPhoto = img(
  IMG.leafSection,
  "Cross-section of a leaf showing its layers",
  "Cross-section of a leaf: cuticle, epidermis, palisade and spongy mesophyll, vascular bundle and stomata.",
);

const leafTable = table(
  ["Leaf part", "Adaptation", "Function"],
  [
    [
      "Waxy cuticle",
      "Waterproof, transparent wax",
      "Reduces water loss and lets light through",
    ],
    [
      "Upper epidermis",
      "Thin, transparent, no chloroplasts",
      "Lets light reach the palisade cells",
    ],
    [
      "Palisade mesophyll",
      "Tall, tightly packed, many chloroplasts",
      "Traps maximum light for photosynthesis",
    ],
    [
      "Spongy mesophyll",
      "Loosely packed with air spaces",
      "Allows gases to diffuse through the leaf",
    ],
    [
      "Lower epidermis with stomata",
      "Pores with guard cells",
      "Gaseous exchange and transpiration",
    ],
    [
      "Vascular bundle",
      "Xylem and phloem",
      "Brings water and carries away sugars",
    ],
  ],
  "Leaf structure and adaptations",
);

const leafStructure = makeConcept({
  slug: "autotrophism-and-leaf-structure",
  title: "Autotrophism and leaf structure",
  summary:
    "Explain how green plants feed as autotrophs and relate each part of a leaf to its function in photosynthesis.",
  lesson: {
    objectives: [
      "Define autotrophism and give examples of autotrophs",
      "Identify the tissues seen in a cross-section of a dicotyledonous leaf",
      "Relate each leaf tissue to its adaptation for photosynthesis",
      "Explain the role of stomata and guard cells",
    ],
    explanation: [
      "Autotrophism is a mode of nutrition in which an organism makes its own organic food from simple inorganic substances. Green plants, algae and some bacteria are autotrophs. Most use light energy to make food by photosynthesis (photoautotrophs). Animals, fungi and most bacteria are heterotrophs because they depend on ready-made organic food.",
      "The leaf is the main organ of photosynthesis. It is usually broad and thin, which gives a large surface area for absorbing light and a short distance for gases to diffuse. The outside is covered by a waxy cuticle that reduces water loss. Below the cuticle is the upper epidermis, a single layer of transparent cells without chloroplasts, so light passes straight through.",
      "Beneath the upper epidermis is the palisade mesophyll. Its cells are tall, tightly packed and contain the most chloroplasts, and they are near the top of the leaf where light is strongest. Under it is the spongy mesophyll, whose cells are loosely arranged with large air spaces so that carbon dioxide and oxygen can diffuse through the leaf and dissolve in the moist cell walls.",
      "Veins (vascular bundles) run through the mesophyll. The xylem brings water and mineral salts to the leaf cells, while the phloem carries the sugars made by photosynthesis away. The lower epidermis has many tiny pores called stomata, each controlled by a pair of bean-shaped guard cells. When the guard cells are turgid the stomata open to allow gaseous exchange; when they are flaccid the stomata close.",
    ],
    keyFacts: [
      {
        title: "Autotroph",
        statement:
          "An organism that makes its own food from simple inorganic substances, using light or chemical energy.",
      },
      {
        title: "Palisade mesophyll",
        statement:
          "Has the most chloroplasts and is placed near the upper surface to trap maximum light.",
      },
      {
        title: "Stomata",
        statement:
          "Pores in the epidermis, mostly on the lower surface, opened and closed by guard cells.",
      },
    ],
    workedExample: {
      problem:
        "State two ways in which the palisade mesophyll cells are adapted for photosynthesis.",
      diagram: leafPhoto,
      steps: [
        "Look at where the cells are: just beneath the upper epidermis, where light is strongest.",
        "Look at their shape and contents: tall, closely packed cells containing many chloroplasts.",
        "Link each feature to function: many chloroplasts trap a lot of light, and the position near the top receives maximum light.",
      ],
      answer:
        "They contain many chloroplasts to trap light, and they are packed near the upper surface to receive maximum light.",
    },
    commonMistakes: [
      "Saying the spongy mesophyll has the most chloroplasts (it is the palisade layer)",
      "Writing that stomata are mostly on the upper surface, where they would lose more water in the sun",
      "Confusing the cuticle (wax layer) with the epidermis (a layer of cells)",
    ],
    realLifeLink:
      "Sukuma wiki and cabbage leaves in a farm in Kinangop are broad and thin so they catch plenty of sunlight, which is why they grow fast and give a good harvest.",
    diagrams: [leafPhoto, leafTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Autotrophism",
      statement:
        "Making organic food from inorganic substances using energy from light or chemicals.",
    },
    {
      kind: "principle",
      title: "Structure fits function",
      statement:
        "Each leaf tissue has features that suit its role in photosynthesis and gaseous exchange.",
    },
  ],
  questions: [
    vq({
      key: "bio10-pnut-1",
      difficulty: "foundation",
      prompt:
        "Organisms that make their own food from simple inorganic substances are called:",
      answer: mcq(
        ["Heterotrophs", "Autotrophs", "Saprophytes", "Parasites"],
        1,
      ),
      finalAnswer: "Autotrophs",
      steps: [
        s(
          "Autotrophs make their own food",
          "This is the definition of autotrophism.",
          "B1",
        ),
      ],
      notes: ["Heterotrophs depend on ready-made organic food."],
    }),
    vq({
      key: "bio10-pnut-2",
      difficulty: "foundation",
      prompt: "Which layer of the leaf shown contains the most chloroplasts?",
      diagram: leafPhoto,
      answer: mcq(
        [
          "Upper epidermis",
          "Palisade mesophyll",
          "Spongy mesophyll",
          "Lower epidermis",
        ],
        1,
      ),
      finalAnswer: "Palisade mesophyll",
      steps: [
        s(
          "Palisade cells are tall and packed with chloroplasts",
          "They sit near the top where light is strongest.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-3",
      difficulty: "standard",
      prompt:
        "Name the tiny pores found mostly in the lower epidermis of a leaf, through which gases enter and leave.",
      diagram: leafPhoto,
      answer: text("stomata", "stoma", "the stomata"),
      finalAnswer: "Stomata",
      steps: [
        s(
          "Pores in the epidermis are stomata",
          "Each is bordered by two guard cells.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-4",
      difficulty: "standard",
      prompt:
        "The spongy mesophyll has large air spaces between its cells. What is the importance of these air spaces?",
      answer: mcq(
        [
          "They store starch",
          "They allow gases to diffuse through the leaf",
          "They trap light",
          "They carry sugars away",
        ],
        1,
      ),
      finalAnswer: "They allow gases to diffuse through the leaf",
      steps: [
        s(
          "Air spaces connect the stomata to all mesophyll cells",
          "Gases move through them by diffusion.",
          "B1",
        ),
        s(
          "Carbon dioxide reaches the cells and oxygen leaves",
          "This supports photosynthesis.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-5",
      difficulty: "standard",
      prompt:
        "Study the table of leaf adaptations. What is the function of the palisade mesophyll (the cell marked ?)?",
      diagram: table(
        ["Leaf part", "Adaptation", "Function"],
        [
          ["Waxy cuticle", "Waterproof", "Reduces water loss"],
          ["Palisade mesophyll", "Many chloroplasts, tightly packed", "?"],
          ["Spongy mesophyll", "Air spaces", "Gas diffusion"],
        ],
      ),
      answer: mcq(
        [
          "Absorb maximum light for photosynthesis",
          "Reduce water loss",
          "Open and close the stomata",
          "Transport water",
        ],
        0,
      ),
      finalAnswer: "Absorb maximum light for photosynthesis",
      steps: [
        s(
          "Many chloroplasts hold chlorophyll",
          "Chlorophyll traps light energy.",
          "B1",
        ),
        s("Function is to trap light for photosynthesis", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "bio10-pnut-6",
      difficulty: "advanced",
      prompt:
        "A leaf has 280 stomata per mm² on its lower surface and 40 on its upper surface. How many times more stomata are there on the lower surface than the upper surface?",
      diagram: leafPhoto,
      answer: num(7),
      finalAnswer: "7 times",
      steps: [
        s("$\\frac{280}{40}$", "Divide lower by upper.", "M1"),
        s("$=7$", "Evaluate.", "A1"),
      ],
      notes: ["Fewer stomata on the sunny upper surface reduces water loss."],
    }),
  ],
});

const equationTex =
  "$6CO_2 + 6H_2O \\xrightarrow[\\text{chlorophyll}]{\\text{light energy}} C_6H_{12}O_6 + 6O_2$";

const photosynthesisProcess = makeConcept({
  slug: "photosynthesis-light-and-dark-stages",
  title: "Photosynthesis: light and dark stages",
  summary:
    "State the equation for photosynthesis and describe what happens in the light stage and the dark stage.",
  lesson: {
    objectives: [
      "Write the word and chemical equation for photosynthesis",
      "Describe the light stage, including photolysis of water",
      "Describe the dark stage and the products made",
      "State where each stage takes place in the chloroplast",
    ],
    explanation: [
      "Photosynthesis is the process by which green plants make glucose from carbon dioxide and water using light energy trapped by chlorophyll. Word equation: carbon dioxide + water, in the presence of light and chlorophyll, gives glucose + oxygen. Chemical equation: " +
        equationTex +
        ".",
      "Photosynthesis happens in chloroplasts and has two stages. The light stage takes place in the grana, which contain chlorophyll. Light energy is trapped by chlorophyll and used to split water into hydrogen and oxygen. This splitting of water by light is called photolysis. Oxygen is released as a by-product, and light energy is converted into chemical energy in ATP.",
      "The dark stage takes place in the stroma, the fluid around the grana. It does not need light directly, but it needs the hydrogen and ATP made in the light stage. The hydrogen is used to reduce carbon dioxide, which enters through the stomata, to form glucose. This stage is also called the light-independent stage or carbon fixation.",
      "The glucose made is used for respiration to release energy, converted to starch for storage, changed to sucrose for transport in the phloem, or used to make cellulose for cell walls, and together with nitrates to make proteins. Because oxygen is released and carbon dioxide is used, photosynthesis helps to keep the balance of these gases in the atmosphere.",
    ],
    keyFacts: [
      {
        title: "Equation",
        statement:
          "Carbon dioxide + water, with light and chlorophyll, gives glucose + oxygen.",
      },
      {
        title: "Light stage",
        statement:
          "In the grana: light splits water (photolysis) to give hydrogen, ATP and oxygen.",
      },
      {
        title: "Dark stage",
        statement:
          "In the stroma: hydrogen and ATP reduce carbon dioxide to glucose; no light needed directly.",
      },
    ],
    workedExample: {
      problem:
        "How many molecules of carbon dioxide and water are needed to make 3 molecules of glucose?",
      steps: [
        "From the equation, one glucose needs 6 CO₂ and 6 H₂O.",
        "For 3 glucose multiply by 3: CO₂ = 6 × 3 = 18.",
        "Water = 6 × 3 = 18.",
      ],
      answer: "18 molecules of carbon dioxide and 18 molecules of water",
    },
    commonMistakes: [
      "Saying the oxygen released comes from carbon dioxide (it comes from the splitting of water)",
      "Thinking the dark stage only happens at night (it happens whenever the light stage supplies hydrogen and ATP)",
      "Writing the equation without balancing it: 6 CO₂ and 6 H₂O, giving 6 O₂",
    ],
    realLifeLink:
      "Maize and tea plants in the Kericho highlands turn sunlight into glucose, which is stored as starch in the maize grain used to make ugali.",
    diagrams: [
      photosynthesisNet,
      table(
        ["Feature", "Light stage", "Dark stage"],
        [
          ["Site", "Grana", "Stroma"],
          ["Needs light", "Yes", "No (not directly)"],
          [
            "Main events",
            "Photolysis of water, ATP formed",
            "Carbon dioxide reduced to glucose",
          ],
          ["Products", "Hydrogen, ATP and oxygen", "Glucose"],
        ],
        "Stages of photosynthesis",
      ),
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Photosynthesis",
      statement:
        "$6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2$ in the presence of light and chlorophyll.",
    },
    {
      kind: "definition",
      title: "Photolysis",
      statement:
        "The splitting of water by light energy into hydrogen and oxygen.",
    },
  ],
  questions: [
    vq({
      key: "bio10-pnut-7",
      difficulty: "foundation",
      prompt: "Which two raw materials are needed for photosynthesis?",
      diagram: photosynthesisNet,
      answer: mcq(
        [
          "Oxygen and glucose",
          "Carbon dioxide and water",
          "Oxygen and water",
          "Glucose and carbon dioxide",
        ],
        1,
      ),
      finalAnswer: "Carbon dioxide and water",
      steps: [
        s(
          "Carbon dioxide enters through stomata and water comes up the xylem",
          "Raw materials of photosynthesis.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-8",
      difficulty: "foundation",
      prompt:
        "Name the green pigment in chloroplasts that traps light energy for photosynthesis.",
      diagram: leafPhoto,
      answer: text("chlorophyll", "cholorophyll", "chlorophyl"),
      finalAnswer: "Chlorophyll",
      steps: [s("Chlorophyll traps light", "The pigment in the grana.", "B1")],
    }),
    vq({
      key: "bio10-pnut-9",
      difficulty: "standard",
      prompt:
        "Study the table. Which products are made in the light stage (the cell marked ?)?",
      diagram: table(
        ["Stage", "Site", "Products"],
        [
          ["Light stage", "Grana", "?"],
          ["Dark stage", "Stroma", "Glucose"],
        ],
      ),
      answer: mcq(
        [
          "Glucose and starch",
          "Hydrogen, ATP and oxygen",
          "Carbon dioxide and water",
          "Cellulose",
        ],
        1,
      ),
      finalAnswer: "Hydrogen, ATP and oxygen",
      steps: [
        s(
          "Water is split by light in the grana",
          "Photolysis gives hydrogen and oxygen.",
          "B1",
        ),
        s("ATP is also formed", "Light energy becomes chemical energy.", "B1"),
      ],
    }),
    vq({
      key: "bio10-pnut-10",
      difficulty: "standard",
      prompt:
        "Using the equation $6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2$, how many molecules of carbon dioxide are used to make 4 molecules of glucose?",
      answer: num(24),
      finalAnswer: "24",
      steps: [
        s("1 glucose needs 6 CO₂", "From the balanced equation.", "B1"),
        s("$6\\times4=24$", "Multiply by 4.", "M1 A1"),
      ],
    }),
    vq({
      key: "bio10-pnut-11",
      difficulty: "standard",
      prompt: "What is photolysis?",
      answer: mcq(
        [
          "The breakdown of glucose to release energy",
          "The splitting of water by light energy",
          "The loss of water from the leaf",
          "The conversion of glucose into starch",
        ],
        1,
      ),
      finalAnswer: "The splitting of water by light energy",
      steps: [
        s(
          "Photo means light and lysis means splitting",
          "Light splits water into hydrogen and oxygen.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-12",
      difficulty: "advanced",
      prompt:
        "The flow chart shows the two stages of photosynthesis. What passes from the light stage to the dark stage (marked ?)?",
      diagram: net(
        "Two stages of photosynthesis",
        [
          ["light", "Light energy", 0, 0.1, "sun", "process"],
          ["water", "Water", 0, 0.9, "droplet"],
          ["ls", "Light stage (grana)", 0.38, 0.5, "leaf"],
          ["o2", "Oxygen released", 0.5, 0, "bubbles", "result"],
          ["ds", "Dark stage (stroma)", 0.78, 0.5, "cog"],
          ["co2", "Carbon dioxide", 1, 0.95, "wind"],
          ["glu", "Glucose", 1, 0.05, "box", "result"],
        ],
        [
          ["light", "ls"],
          ["water", "ls", "Photolysis"],
          ["ls", "o2"],
          ["ls", "ds", "?"],
          ["co2", "ds"],
          ["ds", "glu"],
        ],
        [],
        { aspect: 1 },
      ),
      answer: mcq(
        [
          "Oxygen and glucose",
          "Hydrogen and ATP",
          "Chlorophyll and starch",
          "Carbon dioxide and water",
        ],
        1,
      ),
      finalAnswer: "Hydrogen and ATP",
      steps: [
        s(
          "Photolysis gives hydrogen, and light energy is stored in ATP",
          "Products of the light stage.",
          "B1",
        ),
        s(
          "The dark stage uses hydrogen and ATP to reduce carbon dioxide to glucose",
          "So these are passed on.",
          "B1",
        ),
      ],
      notes: [
        "Oxygen is released from the leaf and is not used in the dark stage.",
      ],
    }),
  ],
});

const starchTest = flow("Testing a leaf for starch", [
  [
    "Boil the leaf in water",
    "Dip the leaf in boiling water for about one minute. This kills the cells, stops chemical reactions and softens the leaf so iodine can enter.",
    "flame",
  ],
  [
    "Boil in ethanol",
    "Put the leaf in a boiling tube of ethanol and stand it in a hot water bath (switch off the flame, since ethanol is flammable). The ethanol removes the chlorophyll so the leaf turns pale.",
    "beaker",
  ],
  [
    "Rinse in warm water",
    "Dip the leaf in warm water to soften it again, because ethanol makes it brittle, and to wash off the ethanol.",
    "droplet",
  ],
  [
    "Spread on a white tile",
    "Lay the leaf flat on a white tile so any colour change is easy to see.",
    "layers",
  ],
  [
    "Add iodine solution",
    "Drop iodine solution (brown) on the leaf.",
    "testTube",
  ],
  [
    "Observe the colour",
    "A blue-black colour shows starch is present. If the iodine stays brown or yellow-brown, starch is absent.",
    "eye",
  ],
]);

const rateTable = table(
  ["Light intensity (units)", "1", "2", "3", "4", "5"],
  [["Rate of photosynthesis (units)", "2", "4", "6", "6", "6"]],
  "Effect of light intensity on rate of photosynthesis",
);

const factorsAndTest = makeConcept({
  slug: "factors-affecting-photosynthesis-and-starch-test",
  title: "Factors affecting photosynthesis and the starch test",
  summary:
    "Explain how light, carbon dioxide and temperature affect the rate of photosynthesis, and test a leaf for starch.",
  lesson: {
    objectives: [
      "Describe how light intensity, carbon dioxide concentration and temperature affect the rate of photosynthesis",
      "Explain the idea of a limiting factor",
      "Outline the procedure for testing a leaf for starch",
      "Interpret the results of a starch test",
    ],
    explanation: [
      "Light intensity: as light gets brighter the rate of photosynthesis rises steadily, because more energy is available for the light stage. At high light intensity the rate levels off because another factor, such as carbon dioxide or temperature, is in short supply. In the simulation a lamp closer to the pondweed means brighter light and more bubbles of oxygen per minute.",
      "Carbon dioxide concentration: air contains about 0.04% carbon dioxide, which is low. Raising it increases the rate of photosynthesis until the rate levels off. Farmers in greenhouses can enrich the air with carbon dioxide to increase yields of tomatoes and flowers.",
      "Temperature: photosynthesis depends on enzymes in the dark stage. As temperature rises the rate rises, and it is greatest at the optimum, around 30 to 35 °C for many plants. Above about 45 °C the enzymes are denatured and the rate falls sharply. A limiting factor is the factor in shortest supply, which controls the rate even when others are plentiful.",
      "To test a leaf for starch, the leaf is first boiled in water to kill it, then in ethanol to remove the chlorophyll, rinsed, spread on a tile and covered with iodine. A blue-black colour shows that starch is present, which indicates that photosynthesis has taken place. To show that light is needed, a leaf partly covered with black paper or a de-starched plant kept in the dark is tested; the covered part stays brown.",
    ],
    keyFacts: [
      {
        title: "Limiting factor",
        statement:
          "The factor in shortest supply, which sets the rate of photosynthesis.",
      },
      {
        title: "Temperature",
        statement:
          "Rate rises to an optimum, then falls as enzymes are denatured above about 45 °C.",
      },
      {
        title: "Starch test",
        statement: "Iodine solution turns blue-black when starch is present.",
      },
    ],
    workedExample: {
      problem:
        "A pondweed produced 30 bubbles in 5 minutes with the lamp at 20 cm. Find the rate of bubble production per minute.",
      diagram: photoQ(20),
      steps: [
        "Rate = number of bubbles ÷ time.",
        "Rate = 30 ÷ 5.",
        "Rate = 6 bubbles per minute.",
      ],
      answer: "6 bubbles per minute",
    },
    commonMistakes: [
      "Saying the rate keeps rising forever with light, rather than levelling off when another factor limits it",
      "Boiling ethanol directly over a flame instead of in a hot water bath",
      "Stating that iodine turns black for sugar (it detects starch only)",
    ],
    realLifeLink:
      "Flower farms around Naivasha use greenhouses to keep temperature, light and carbon dioxide at levels that give the fastest growth of roses.",
    diagrams: [
      sim(
        { kind: "photosynthesis", lampDistance: 20 },
        { caption: "Move the lamp and watch how the bubble rate changes." },
      ),
      starchTest,
      rateTable,
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Limiting factors",
      statement:
        "The rate of photosynthesis is controlled by the factor in shortest supply.",
    },
    {
      kind: "property",
      title: "Iodine test",
      statement:
        "Iodine solution changes from brown to blue-black in the presence of starch.",
    },
  ],
  questions: [
    vq({
      key: "bio10-pnut-13",
      difficulty: "foundation",
      prompt:
        "What colour does iodine solution turn when it is added to a leaf that contains starch?",
      diagram: starchTest,
      answer: mcq(["Red", "Blue-black", "Green", "Yellow"], 1),
      finalAnswer: "Blue-black",
      steps: [
        s(
          "Starch reacts with iodine to give blue-black",
          "Positive test for starch.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-14",
      difficulty: "foundation",
      prompt:
        "The pondweed shown is 15 cm from the lamp. What will happen to the rate of bubble production if the lamp is moved to 45 cm?",
      diagram: photoQ(15),
      answer: mcq(
        [
          "It will increase",
          "It will decrease",
          "It will stay the same",
          "It will stop completely",
        ],
        1,
      ),
      finalAnswer: "It will decrease",
      steps: [
        s(
          "A greater distance means lower light intensity",
          "Light intensity falls as the lamp moves away.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-15",
      difficulty: "standard",
      prompt: "In the starch test, why is the leaf boiled in ethanol?",
      diagram: starchTest,
      answer: mcq(
        [
          "To kill the leaf",
          "To remove chlorophyll so the colour change is clear",
          "To add starch",
          "To make the leaf green",
        ],
        1,
      ),
      finalAnswer: "To remove chlorophyll so the colour change is clear",
      steps: [
        s("Ethanol dissolves chlorophyll", "The leaf becomes pale.", "B1"),
        s(
          "A colour change with iodine can then be seen",
          "Green would hide it.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-16",
      difficulty: "standard",
      prompt:
        "A student tests a leaf for starch. One step in the flow chart is missing (marked ?). Which step completes the method?",
      diagram: flow("Testing a leaf for starch", [
        [
          "Boil the leaf in water",
          "This kills the cells and softens the leaf.",
        ],
        ["Boil in ethanol in a water bath", "The chlorophyll is removed."],
        ["?"],
        ["Spread on a white tile", "The leaf is laid flat."],
        ["Add iodine solution", "Look for a colour change."],
      ]),
      answer: mcq(
        [
          "Dip in cold iodine",
          "Rinse in warm water",
          "Leave in the dark for a day",
          "Burn the leaf",
        ],
        1,
      ),
      finalAnswer: "Rinse in warm water",
      steps: [
        s(
          "The leaf is brittle after ethanol",
          "It must be softened and washed.",
          "B1",
        ),
        s("Rinse in warm water", "This comes before adding iodine.", "B1"),
      ],
    }),
    vq({
      key: "bio10-pnut-17",
      difficulty: "standard",
      prompt:
        "From the table, the rate stays at 6 units when light intensity is increased from 3 to 5 units. Which of these could be limiting the rate?",
      diagram: rateTable,
      answer: mcq(
        [
          "Light intensity only",
          "Carbon dioxide concentration or temperature",
          "Amount of chlorophyll in the soil",
          "The colour of the lamp",
        ],
        1,
      ),
      finalAnswer: "Carbon dioxide concentration or temperature",
      steps: [
        s(
          "Light is no longer limiting since more light gives no increase",
          "The graph has levelled off.",
          "B1",
        ),
        s(
          "Another factor, carbon dioxide or temperature, is in short supply",
          "It limits the rate.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-pnut-18",
      difficulty: "advanced",
      prompt:
        "A pondweed gave 45 bubbles in 3 minutes with the lamp at 10 cm. When the lamp was moved to 50 cm it gave 30 bubbles in 5 minutes. By how many bubbles per minute did the rate fall?",
      diagram: photoQ(10),
      answer: num(9, "bubbles per minute"),
      finalAnswer: "9 bubbles per minute",
      steps: [
        s("$\\frac{45}{3}=15$ bubbles per minute", "First rate.", "M1"),
        s("$\\frac{30}{5}=6$ bubbles per minute", "Second rate.", "M1"),
        s("$15-6=9$ bubbles per minute", "Difference.", "A1"),
      ],
    }),
  ],
});

const nutrition: SubStrandSeed = {
  slug: "plant-nutrition",
  title: "Nutrition in Plants",
  description:
    "Autotrophism, leaf structure, the light and dark stages of photosynthesis, factors affecting its rate and testing a leaf for starch.",
  concepts: [leafStructure, photosynthesisProcess, factorsAndTest],
};

/* ================================================================== */
/* Sub-strand 2: Transport in plants                                   */
/* ================================================================== */

const xylemPhloemTable = table(
  ["Feature", "Xylem", "Phloem"],
  [
    [
      "Substances carried",
      "Water and mineral salts",
      "Sucrose and amino acids",
    ],
    ["Direction", "Upwards only (roots to leaves)", "Up and down"],
    [
      "Cells",
      "Dead, hollow vessels with lignin",
      "Living sieve tubes and companion cells",
    ],
    [
      "Cell walls",
      "Thickened with lignin, no end walls",
      "Cellulose, with sieve plates at the ends",
    ],
    ["Extra role", "Support for the plant", "Companion cells supply energy"],
  ],
  "Xylem and phloem compared",
);

const movementProcesses = makeConcept({
  slug: "vascular-tissues-and-movement-of-substances",
  title: "Vascular tissues, diffusion, osmosis and active transport",
  summary:
    "Compare xylem and phloem, and explain diffusion, osmosis and active transport in plant cells.",
  lesson: {
    objectives: [
      "Describe the structure of xylem and phloem and relate it to their functions",
      "Define diffusion, osmosis and active transport",
      "Predict the direction of water movement between solutions of different concentration",
      "Give examples of each process in plants",
    ],
    explanation: [
      "Plants have two transport tissues. Xylem is made of dead, hollow vessels joined end to end with no end walls, forming continuous tubes. Their walls are thickened with lignin, which makes them strong and waterproof, so xylem carries water and mineral salts upwards from the roots and also supports the plant. Phloem is made of living sieve tubes, which have perforated end walls called sieve plates, and companion cells with many mitochondria. Phloem carries sucrose and amino acids both up and down.",
      "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient. It needs no energy. Examples are carbon dioxide entering a leaf through stomata and oxygen leaving it.",
      "Osmosis is the net movement of water molecules from a region of high water potential (dilute solution) to a region of low water potential (concentrated solution) through a partially permeable membrane. In the simulation, a Visking tubing bag with more sugar inside than outside gains water and swells; if there is less sugar inside, it loses water and shrinks. In plant cells, osmosis makes cells turgid when they gain water and flaccid when they lose water.",
      "Active transport is the movement of substances from a region of low concentration to a region of high concentration, against the concentration gradient, using energy from respiration (ATP) and carrier proteins in the membrane. Root hair cells use it to absorb mineral ions such as nitrates from the soil even when the soil contains fewer ions than the cell sap. Because it needs energy, it stops if oxygen is lacking or if a poison stops respiration.",
    ],
    keyFacts: [
      {
        title: "Osmosis",
        statement:
          "Water moves from dilute to concentrated solution through a partially permeable membrane.",
      },
      {
        title: "Active transport",
        statement:
          "Movement against a concentration gradient using energy from respiration.",
      },
      {
        title: "Xylem versus phloem",
        statement:
          "Xylem carries water and minerals upwards; phloem carries sucrose and amino acids in both directions.",
      },
    ],
    workedExample: {
      problem:
        "A Visking tubing bag containing 15% sugar solution is placed in a beaker of 5% sugar solution. Describe what happens and explain.",
      diagram: osmQ(15, 5),
      steps: [
        "Compare concentrations: the inside (15%) is more concentrated than the outside (5%).",
        "Water moves by osmosis from the dilute solution outside to the concentrated solution inside, through the partially permeable tubing.",
        "The bag gains water, becomes swollen and its mass increases.",
      ],
      answer: "The bag swells and gains mass because water enters by osmosis.",
    },
    commonMistakes: [
      "Saying that sugar moves through Visking tubing in osmosis (it is water that moves)",
      "Writing that osmosis needs energy (it does not; active transport does)",
      "Stating that xylem is living tissue (mature xylem vessels are dead)",
    ],
    realLifeLink:
      "When salt is sprinkled on wilting sukuma wiki the leaves soften, and fresh vegetables sprinkled with water at a Gikomba market stall become crisp again because of osmosis.",
    diagrams: [
      osmQ(15, 5),
      xylemPhloemTable,
      img(
        IMG.leafSection,
        "Leaf section showing xylem and phloem in the vein",
        "Xylem and phloem together form a vascular bundle in the leaf vein.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Osmosis",
      statement:
        "Net movement of water from a region of high water potential to one of low water potential through a partially permeable membrane.",
    },
    {
      kind: "definition",
      title: "Active transport",
      statement:
        "Movement of substances against a concentration gradient using energy from respiration.",
    },
  ],
  questions: [
    vq({
      key: "bio10-ptrans-1",
      difficulty: "foundation",
      prompt:
        "Which tissue transports water and mineral salts from the roots to the leaves?",
      diagram: xylemPhloemTable,
      answer: mcq(["Phloem", "Xylem", "Epidermis", "Cortex"], 1),
      finalAnswer: "Xylem",
      steps: [
        s(
          "Xylem carries water and mineral salts upwards",
          "It is made of hollow, lignified vessels.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-2",
      difficulty: "foundation",
      prompt:
        "The Visking tubing bag shown contains 10% sugar solution and is placed in pure water (0% sugar). What will happen to the bag?",
      diagram: osmQ(10, 0),
      answer: mcq(
        [
          "It will swell as water enters",
          "It will shrink as water leaves",
          "It will stay the same size",
          "Sugar will leave and the bag will shrink",
        ],
        0,
      ),
      finalAnswer: "It will swell as water enters",
      steps: [
        s(
          "Water moves from the dilute outside to the concentrated inside by osmosis",
          "Pure water has the highest water potential.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-3",
      difficulty: "standard",
      prompt:
        "Root hair cells absorb nitrate ions from the soil even though the soil has a lower concentration of nitrates than the cell sap. Name this process.",
      answer: text("active transport", "active uptake"),
      finalAnswer: "Active transport",
      steps: [
        s(
          "Ions move against the concentration gradient",
          "Low to high concentration.",
          "B1",
        ),
      ],
      notes: ["Accept active uptake. Do not accept diffusion."],
    }),
    vq({
      key: "bio10-ptrans-4",
      difficulty: "standard",
      prompt:
        "The bag shown contains 5% sugar solution and is placed in a beaker of 15% sugar solution. What will happen to the bag after 30 minutes?",
      diagram: osmQ(5, 15),
      answer: mcq(
        [
          "It will become swollen and firm",
          "It will lose water and become flaccid",
          "It will not change",
          "It will burst",
        ],
        1,
      ),
      finalAnswer: "It will lose water and become flaccid",
      steps: [
        s(
          "Outside is more concentrated than inside",
          "Lower water potential outside.",
          "B1",
        ),
        s(
          "Water leaves the bag by osmosis, so it shrinks and goes flaccid",
          "Conclusion.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-5",
      difficulty: "standard",
      prompt:
        "Study the table. What does phloem transport (the cell marked ?)?",
      diagram: table(
        ["Tissue", "Substances transported", "Direction"],
        [
          ["Xylem", "Water and mineral salts", "Upwards"],
          ["Phloem", "?", "Up and down"],
        ],
      ),
      answer: mcq(
        [
          "Sucrose and amino acids",
          "Water and mineral salts",
          "Oxygen and carbon dioxide",
          "Starch and cellulose",
        ],
        0,
      ),
      finalAnswer: "Sucrose and amino acids",
      steps: [
        s(
          "Phloem carries the products of photosynthesis",
          "Sucrose and amino acids.",
          "B1",
        ),
        s("It moves them up and down the plant", "Translocation.", "B1"),
      ],
    }),
    vq({
      key: "bio10-ptrans-6",
      difficulty: "advanced",
      prompt:
        "The Visking tubing bag shown had a mass of 20 g at the start. After 30 minutes its mass was 26 g. Calculate the percentage increase in mass.",
      diagram: osmQ(18, 4),
      answer: num(30, "%"),
      finalAnswer: "30%",
      steps: [
        s("Increase $=26-20=6$ g", "Find the change in mass.", "B1"),
        s("$\\frac{6}{20}\\times100$", "Divide by the original mass.", "M1"),
        s("$=30\\%$", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/** Path of water through a plant. Built with a function so a question can hide one label. */
const waterPathNet = (title: string, missingEdge = false, caption?: string) =>
  net(
    title,
    [
      ["soil", "Soil water", 0.12, 0.92, "shovel"],
      ["hair", "Root hair cell", 0.12, 0.62, "sprout"],
      ["cortex", "Root cortex", 0.12, 0.32, "droplet"],
      ["xylem", "Xylem vessels", 0.5, 0.05, "droplets"],
      ["leaf", "Leaf mesophyll cells", 0.88, 0.32, "leaf"],
      ["stomata", "Stomata", 0.88, 0.62, "bubbles"],
      ["air", "Air (water vapour)", 0.88, 0.92, "cloud", "result"],
    ],
    [
      ["soil", "hair", "Osmosis"],
      ["hair", "cortex", "Osmosis"],
      ["cortex", "xylem", "Osmosis"],
      ["xylem", "leaf", "Transpiration pull"],
      ["leaf", "stomata", missingEdge ? "?" : "Evaporation"],
      ["stomata", "air", "Diffusion"],
    ],
    [
      [
        "Soil to root hair",
        "Water enters the root hair cell by osmosis because its cell sap is more concentrated than the soil water.",
      ],
      [
        "Across the cortex",
        "Water passes from cell to cell by osmosis down a water potential gradient until it reaches the xylem.",
      ],
      [
        "Up the xylem",
        "The transpiration pull from the leaves draws the continuous column of water up the xylem.",
      ],
      [
        "Out of the leaf",
        "Water evaporates from the mesophyll cell walls into the air spaces, then diffuses out through the stomata into the air.",
      ],
    ],
    { aspect: 0.95, ...(caption ? { caption } : {}) },
  );

const waterUptake = makeConcept({
  slug: "water-uptake-and-transpiration-stream",
  title: "Water uptake and the transpiration stream",
  summary:
    "Describe how water enters root hairs, crosses the root and moves up the xylem to leave through the stomata.",
  lesson: {
    objectives: [
      "Describe how root hair cells are adapted to absorb water",
      "Trace the path of water from the soil to the air",
      "Define transpiration and explain transpiration pull",
      "Explain the importance of transpiration",
    ],
    explanation: [
      "Root hair cells are long, thin extensions of epidermal cells near the root tips. They have a very large surface area, thin walls and a cell sap that is more concentrated than the soil water, so water has a lower water potential inside them. Water therefore enters by osmosis. The cells also absorb mineral ions by active transport and diffusion.",
      "From the root hair, water moves across the cortex from cell to cell by osmosis. Each cell nearer the xylem has a lower water potential than the one before it, creating a gradient. Water finally enters the xylem vessels in the centre of the root.",
      "Transpiration is the loss of water vapour from the aerial parts of a plant, mainly through the stomata of the leaves. Water evaporates from the moist surfaces of mesophyll cells into the air spaces, and the vapour diffuses out through the open stomata. As water leaves, mesophyll cells draw water from the xylem, which creates a pull called transpiration pull.",
      "The water molecules stick to each other (cohesion) and to the xylem walls (adhesion), so the water forms an unbroken column that is pulled upwards, even to the top of tall trees. This flow from roots to leaves is the transpiration stream. Transpiration brings mineral salts to the leaves, supplies water for photosynthesis, keeps cells turgid, and cools the leaf by evaporation. Root pressure pushes water up a short distance but is far too weak by itself.",
    ],
    keyFacts: [
      {
        title: "Root hair",
        statement:
          "Large surface area and a concentrated cell sap let it absorb water by osmosis.",
      },
      {
        title: "Transpiration",
        statement:
          "Loss of water vapour from a plant, mainly through the stomata of the leaves.",
      },
      {
        title: "Transpiration pull",
        statement:
          "Evaporation from the leaves pulls a continuous column of water up the xylem by cohesion and adhesion.",
      },
    ],
    workedExample: {
      problem:
        "A maize plant loses 3.6 litres of water through transpiration in 12 hours. Find the average rate of water loss in millilitres per hour.",
      steps: [
        "Convert litres to millilitres: 3.6 L = 3600 mL.",
        "Rate = volume ÷ time = 3600 ÷ 12.",
        "Rate = 300 mL per hour.",
      ],
      answer: "300 mL per hour",
    },
    commonMistakes: [
      "Saying that water is pushed up the xylem mainly by root pressure (transpiration pull does most of the work)",
      "Confusing transpiration (loss of water vapour) with translocation (movement of sugars in the phloem)",
      "Forgetting that water enters root hairs by osmosis, not by active transport",
    ],
    realLifeLink:
      "A tall eucalyptus tree beside a river in Kisumu can pull up hundreds of litres of water a day, which is why such trees are not planted next to springs and wells.",
    diagrams: [
      waterPathNet(
        "Path of water through a plant",
        false,
        "From soil to air: osmosis, transpiration pull and evaporation.",
      ),
      img(
        IMG.leafSection,
        "Leaf section showing stomata and mesophyll",
        "Water vapour leaves through the stomata.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Transpiration",
      statement:
        "The loss of water vapour from the aerial parts of a plant, mainly through stomata.",
    },
    {
      kind: "principle",
      title: "Cohesion and adhesion",
      statement:
        "Water molecules stick to each other and to xylem walls, giving an unbroken column.",
    },
  ],
  questions: [
    vq({
      key: "bio10-ptrans-7",
      difficulty: "foundation",
      prompt:
        "Which feature of a root hair cell helps it to absorb water quickly?",
      answer: mcq(
        [
          "It contains chloroplasts",
          "It has a large surface area",
          "It has a thick waxy wall",
          "It has no vacuole",
        ],
        1,
      ),
      finalAnswer: "It has a large surface area",
      steps: [
        s(
          "A long, thin extension gives a large surface area",
          "More area means faster absorption.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-8",
      difficulty: "foundation",
      prompt:
        "Name the process by which water vapour is lost from the leaves of a plant, mainly through the stomata.",
      diagram: img(
        IMG.leafSection,
        "Leaf section with stomata",
        "Stomata in the lower epidermis.",
      ),
      answer: text("transpiration", "transpirations"),
      finalAnswer: "Transpiration",
      steps: [
        s(
          "Loss of water vapour from aerial parts is transpiration",
          "Definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-9",
      difficulty: "standard",
      prompt:
        "In the flow chart of the path of water, the process at the arrow marked ? takes place in the leaf. Which process is it?",
      diagram: waterPathNet("Path of water through a plant", true),
      answer: mcq(
        ["Osmosis", "Evaporation", "Active transport", "Photosynthesis"],
        1,
      ),
      finalAnswer: "Evaporation",
      steps: [
        s(
          "Water changes from liquid to vapour on the mesophyll cell walls",
          "This happens before it leaves the stomata.",
          "B1",
        ),
        s("Evaporation", "Named process.", "B1"),
      ],
    }),
    vq({
      key: "bio10-ptrans-10",
      difficulty: "standard",
      prompt: "Water moves up the xylem in tall trees mainly because of:",
      answer: mcq(
        [
          "Active transport by the xylem",
          "Transpiration pull and cohesion of water molecules",
          "Pushing by the phloem",
          "Photosynthesis in the roots",
        ],
        1,
      ),
      finalAnswer: "Transpiration pull and cohesion of water molecules",
      steps: [
        s(
          "Evaporation from leaves creates a pull on the water column",
          "Transpiration pull.",
          "B1",
        ),
        s(
          "Cohesion keeps the column unbroken",
          "Water molecules stick together.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-11",
      difficulty: "standard",
      prompt:
        "Three neighbouring root cells have the sugar concentrations shown. In which order does water move by osmosis?",
      diagram: table(
        ["Cell", "Position", "Sugar concentration"],
        [
          ["A", "Root hair", "4%"],
          ["B", "Cortex", "7%"],
          ["C", "Cortex", "10%"],
        ],
      ),
      answer: mcq(
        ["A to B to C", "C to B to A", "B to A and B to C", "No movement"],
        0,
      ),
      finalAnswer: "A to B to C",
      steps: [
        s(
          "Water moves from dilute to more concentrated cells",
          "Osmosis gradient.",
          "M1",
        ),
        s("4% to 7% to 10%, so A to B to C", "Order of movement.", "A1"),
      ],
    }),
    vq({
      key: "bio10-ptrans-12",
      difficulty: "advanced",
      prompt:
        "A potted plant lost 2.4 litres of water in 8 hours. Calculate the average rate of water loss in millilitres per hour.",
      answer: num(300, "mL per hour"),
      finalAnswer: "300 mL per hour",
      steps: [
        s("2.4 L = 2400 mL", "Convert to millilitres.", "B1"),
        s("$\\frac{2400}{8}$", "Divide by time.", "M1"),
        s("$=300$ mL per hour", "Evaluate with units.", "A1"),
      ],
    }),
  ],
});

const potometerFlow = flow("Using a potometer", [
  [
    "Cut a leafy shoot under water",
    "Cut the stem under water so that no air enters the xylem and blocks it.",
    "leaf",
  ],
  [
    "Fit it into the apparatus",
    "Fix the shoot tightly in the potometer under water and make sure all joints are airtight and watertight.",
    "testTube",
  ],
  [
    "Dry the leaves",
    "Dry the leaf surfaces and leave the apparatus to settle in the air.",
    "wind",
  ],
  [
    "Introduce an air bubble",
    "Lift the end of the capillary tube out of the water for a moment to let one air bubble in, then put it back.",
    "bubbles",
  ],
  [
    "Record the bubble position",
    "Note the start position of the bubble on the scale and start the stopwatch.",
    "timer",
  ],
  [
    "Measure distance moved",
    "After a set time (for example 5 minutes), read the new bubble position. Rate = distance moved ÷ time.",
    "ruler",
  ],
]);

const transpirationTable = table(
  ["Factor", "Change", "Effect on transpiration", "Reason"],
  [
    [
      "Temperature",
      "Increase",
      "Increases",
      "Faster evaporation and diffusion",
    ],
    ["Light intensity", "Increase", "Increases", "Stomata open wider"],
    [
      "Humidity",
      "Increase",
      "Decreases",
      "Smaller diffusion gradient out of the leaf",
    ],
    [
      "Wind speed",
      "Increase",
      "Increases",
      "Wind removes humid air near the leaf",
    ],
  ],
  "Factors affecting the rate of transpiration",
);

const potometerConcept = makeConcept({
  slug: "transpiration-factors-potometer-and-translocation",
  title: "Transpiration factors, the potometer and translocation",
  summary:
    "Explain the factors that affect transpiration, measure water uptake with a potometer and describe translocation in the phloem.",
  lesson: {
    objectives: [
      "Explain how temperature, light, humidity and wind affect transpiration",
      "Use a potometer to compare rates of water uptake",
      "Calculate the rate of water uptake",
      "Describe translocation of sucrose and amino acids in the phloem",
    ],
    explanation: [
      "A high temperature speeds up evaporation from the mesophyll cells and diffusion of vapour out of the leaf, so transpiration increases. Bright light makes the guard cells turgid so the stomata open wider and transpiration rises. Low humidity increases the difference in water vapour concentration between the air spaces and the outside air, so transpiration increases; high humidity reduces it. Wind removes the moist air around the leaf and keeps the gradient steep, so it increases transpiration. Lack of water in the soil makes the stomata close and reduces transpiration.",
      "A potometer measures the rate at which a cut shoot takes up water. It consists of a shoot fitted into a water-filled tube joined to a capillary tube with a scale. As the shoot takes up water, an air bubble in the capillary tube moves along the scale. Because almost all the water taken up is lost by transpiration, the distance moved by the bubble per minute gives an estimate of the rate of transpiration. The shoot is cut under water and joints are made airtight.",
      "To find the volume of water taken up, use the volume of a cylinder. For a capillary tube of radius $r$ and a bubble moving a distance $l$, volume $=\\pi r^2 l$. The rate is the volume divided by the time. Using the potometer you can compare conditions, for example a shoot in still air with the same shoot in front of a fan.",
      "Translocation is the movement of organic solutes, mainly sucrose and amino acids, in the phloem. The solutes move from sources, such as photosynthesising leaves, to sinks, such as roots, growing shoot tips, fruits and storage organs. Unlike the movement of water in the xylem, translocation is an active process that needs energy from the companion cells and can occur in both directions. If a ring of bark containing the phloem is removed from a stem, sugars collect above the ring and the roots eventually die.",
    ],
    keyFacts: [
      {
        title: "Raising transpiration",
        statement:
          "High temperature, bright light, low humidity and wind all increase transpiration.",
      },
      {
        title: "Potometer",
        statement:
          "Measures water uptake by a cut shoot; the bubble distance per minute estimates the transpiration rate.",
      },
      {
        title: "Translocation",
        statement:
          "Transport of sucrose and amino acids in the phloem from sources to sinks, using energy.",
      },
    ],
    workedExample: {
      problem:
        "In a potometer the air bubble moved 36 mm in 12 minutes. Calculate the rate of water uptake in mm per minute.",
      steps: [
        "Rate = distance ÷ time.",
        "Rate = 36 ÷ 12.",
        "Rate = 3 mm per minute.",
      ],
      answer: "3 mm per minute",
    },
    commonMistakes: [
      "Saying that higher humidity increases transpiration (it reduces it)",
      "Cutting the shoot in air, which allows air bubbles to block the xylem",
      "Believing that translocation only moves substances downwards (it moves them to wherever the sinks are)",
    ],
    realLifeLink:
      "Clothes and maize drying on a line dry fastest on a hot, dry, windy day in Machakos. The same conditions make plants lose water fastest, so farmers water crops in the evening.",
    diagrams: [potometerFlow, transpirationTable],
  },
  principles: [
    {
      kind: "formula",
      title: "Volume of cylinder",
      statement: "$V=\\pi r^2 l$ for a bubble in a capillary tube.",
    },
    {
      kind: "principle",
      title: "Translocation",
      statement:
        "Sucrose and amino acids move from sources to sinks in the phloem, using energy.",
    },
  ],
  questions: [
    vq({
      key: "bio10-ptrans-13",
      difficulty: "foundation",
      prompt:
        "How does an increase in temperature affect the rate of transpiration?",
      diagram: transpirationTable,
      answer: mcq(
        [
          "It increases the rate",
          "It decreases the rate",
          "It has no effect",
          "It stops transpiration",
        ],
        0,
      ),
      finalAnswer: "It increases the rate",
      steps: [
        s(
          "Higher temperature speeds up evaporation and diffusion",
          "So more vapour is lost.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-14",
      difficulty: "foundation",
      prompt:
        "Name the apparatus used to measure the rate of water uptake by a cut shoot.",
      diagram: potometerFlow,
      answer: text("potometer", "a potometer"),
      finalAnswer: "Potometer",
      steps: [
        s(
          "A potometer measures water uptake",
          "The bubble moves along the scale.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-ptrans-15",
      difficulty: "standard",
      prompt:
        "The table shows conditions on three days. On which day would a plant lose water fastest?",
      diagram: table(
        ["Day", "Temperature", "Humidity", "Wind"],
        [
          ["A", "20 °C", "High", "None"],
          ["B", "32 °C", "Low", "Strong"],
          ["C", "25 °C", "High", "Strong"],
        ],
      ),
      answer: mcq(["Day A", "Day B", "Day C", "All the same"], 1),
      finalAnswer: "Day B",
      steps: [
        s(
          "Hot, dry and windy favour transpiration",
          "All three factors increase the rate.",
          "B1",
        ),
        s("Day B", "Matches those conditions.", "B1"),
      ],
    }),
    vq({
      key: "bio10-ptrans-16",
      difficulty: "standard",
      prompt:
        "The results of a potometer experiment are shown. Calculate the rate of water uptake in mm per minute.",
      diagram: table(
        ["Time (minutes)", "0", "5", "10"],
        [["Bubble position (mm)", "0", "15", "30"]],
        "Potometer results",
      ),
      answer: num(3, "mm per minute"),
      finalAnswer: "3 mm per minute",
      steps: [
        s("$\\frac{30}{10}$", "Distance moved divided by time.", "M1"),
        s("$=3$ mm per minute", "Evaluate with units.", "A1"),
      ],
    }),
    vq({
      key: "bio10-ptrans-17",
      difficulty: "standard",
      prompt:
        "Name the tissue that carries out translocation of sucrose in plants.",
      diagram: img(
        IMG.leafSection,
        "Leaf section with a vascular bundle",
        "Vascular bundle in the leaf.",
      ),
      answer: text("phloem", "the phloem", "sieve tubes", "sieve tube"),
      finalAnswer: "Phloem",
      steps: [s("Sucrose is moved in the phloem", "Translocation.", "B1")],
    }),
    vq({
      key: "bio10-ptrans-18",
      difficulty: "advanced",
      prompt:
        "In a potometer, the capillary tube has a radius of 0.5 mm. The air bubble moves 20 mm in 10 minutes. Calculate the volume of water taken up in mm³ per minute. (Use $\\pi=3.14$.)",
      diagram: potometerFlow,
      answer: num(1.57, "mm³ per minute", 0.02),
      finalAnswer: "1.57 mm³ per minute",
      steps: [
        s(
          "$V=\\pi r^2 l=3.14\\times0.5^2\\times20$",
          "Volume of a cylinder of water.",
          "M1",
        ),
        s("$V=15.7$ mm³", "Evaluate.", "A1"),
        s(
          "$\\frac{15.7}{10}=1.57$ mm³ per minute",
          "Divide by 10 minutes.",
          "M1 A1",
        ),
      ],
    }),
  ],
});

const transport: SubStrandSeed = {
  slug: "plant-transport",
  title: "Transport in Plants",
  description:
    "Xylem and phloem, diffusion, osmosis and active transport, water uptake, transpiration, the potometer and translocation.",
  concepts: [movementProcesses, waterUptake, potometerConcept],
};

/* ================================================================== */
/* Sub-strand 3: Gaseous exchange and respiration in plants            */
/* ================================================================== */

const gasTable = table(
  ["Time", "Photosynthesis and respiration", "Gas taken in", "Gas given out"],
  [
    [
      "Day (bright light)",
      "Both, but photosynthesis is faster",
      "Carbon dioxide",
      "Oxygen",
    ],
    ["Night", "Respiration only", "Oxygen", "Carbon dioxide"],
  ],
  "Gaseous exchange in a leaf during the day and at night",
);

const gaseousExchange = makeConcept({
  slug: "gaseous-exchange-in-plants",
  title: "Gaseous exchange in leaves, stems and roots",
  summary:
    "Explain how stomata open and close and how gases are exchanged in leaves, stems (lenticels) and roots.",
  lesson: {
    objectives: [
      "Explain how guard cells open and close the stomata",
      "Describe gaseous exchange in a leaf by day and by night",
      "State the role of lenticels in woody stems",
      "Explain how roots obtain oxygen",
    ],
    explanation: [
      "Each stoma is bordered by two bean-shaped guard cells. The inner wall facing the pore is thicker than the outer wall, and the cells contain chloroplasts. In light, the guard cells make sugars and take up potassium ions, which lowers their water potential, so water enters by osmosis. The cells become turgid and bend outwards, opening the pore. In darkness or when the plant is short of water, the guard cells lose water, become flaccid and close the stoma.",
      "In a leaf, gases move by diffusion. During the day, carbon dioxide diffuses through the open stomata and air spaces, dissolves in the film of moisture on the mesophyll cell walls and enters the cells for photosynthesis. Oxygen made in photosynthesis diffuses out. Photosynthesis is faster than respiration in bright light, so there is a net intake of carbon dioxide and a net release of oxygen. At night there is no photosynthesis, so the leaf takes in oxygen for respiration and gives out carbon dioxide.",
      "Woody stems are covered with bark, which is waterproof. Gaseous exchange takes place through lenticels, which are small raised areas of loosely arranged cork cells with air spaces between them. Oxygen diffuses in to the living cells beneath the bark and carbon dioxide diffuses out. Young green stems also have stomata.",
      "Roots need oxygen for respiration, to provide energy for active transport of mineral ions. Root hair cells absorb oxygen dissolved in the water in the air spaces between soil particles. In waterlogged soils the air spaces are filled with water, so little oxygen is available and roots may die, which is why maize drowns in flooded fields.",
    ],
    keyFacts: [
      {
        title: "Guard cells",
        statement:
          "Turgid guard cells open the stoma; flaccid guard cells close it.",
      },
      {
        title: "Lenticels",
        statement:
          "Pores in the bark of woody stems that allow gaseous exchange.",
      },
      {
        title: "Day and night",
        statement:
          "By day net intake of carbon dioxide and release of oxygen; at night the reverse.",
      },
    ],
    workedExample: {
      problem:
        "Explain why many plants close their stomata at midday during a long dry spell.",
      steps: [
        "Water loss through the open stomata by transpiration is greatest when it is hot and dry.",
        "When water is short, guard cells lose water by osmosis and become flaccid.",
        "Flaccid guard cells close the stoma, which reduces water loss and prevents wilting.",
      ],
      answer:
        "Closing the stomata reduces water loss; the guard cells become flaccid when water is short.",
    },
    commonMistakes: [
      "Saying that plants only respire at night (they respire all the time)",
      "Writing that guard cells open when they are flaccid",
      "Believing that roots take oxygen from the water molecules (they use dissolved oxygen in soil air)",
    ],
    realLifeLink:
      "Farmers in Budalangi lose maize seedlings when floods cover the fields, because the waterlogged roots cannot get enough oxygen.",
    diagrams: [
      gasTable,
      img(
        IMG.leafSection,
        "Leaf section showing stomata and air spaces",
        "Gases diffuse through the stomata and air spaces.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Stomatal opening",
      statement:
        "Guard cells that gain water by osmosis become turgid and open the stoma.",
    },
    {
      kind: "property",
      title: "Gas exchange surface",
      statement:
        "Gases diffuse across a thin, moist surface down a concentration gradient.",
    },
  ],
  questions: [
    vq({
      key: "bio10-presp-1",
      difficulty: "foundation",
      prompt: "The stomata open when the guard cells are:",
      answer: mcq(["Flaccid", "Turgid", "Dead", "Plasmolysed"], 1),
      finalAnswer: "Turgid",
      steps: [
        s(
          "Guard cells swell with water and bend apart",
          "Turgid cells open the pore.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-presp-2",
      difficulty: "foundation",
      prompt:
        "Name the small pores on the bark of woody stems through which gaseous exchange takes place.",
      answer: text("lenticels", "lenticel", "the lenticels"),
      finalAnswer: "Lenticels",
      steps: [
        s(
          "Lenticels let gases pass through the bark",
          "Loosely arranged cork cells.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-presp-3",
      difficulty: "standard",
      prompt:
        "Why do many plants close their stomata at midday during a long dry spell?",
      diagram: img(
        IMG.leafSection,
        "Leaf section showing stomata",
        "Stomata in the leaf epidermis.",
      ),
      answer: mcq(
        [
          "To take in more carbon dioxide",
          "To reduce water loss by transpiration",
          "To release more oxygen",
          "To absorb more light",
        ],
        1,
      ),
      finalAnswer: "To reduce water loss by transpiration",
      steps: [
        s(
          "Closed stomata stop water vapour leaving",
          "Prevents wilting.",
          "B1",
        ),
        s(
          "Guard cells become flaccid when water is short",
          "Reason for closing.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-presp-4",
      difficulty: "standard",
      prompt:
        "Study the table. At night, which gas is taken in by the leaf (the cell marked ?)?",
      diagram: table(
        ["Time", "Gas taken in", "Gas given out"],
        [
          ["Day (bright light)", "Carbon dioxide", "Oxygen"],
          ["Night", "?", "Carbon dioxide"],
        ],
      ),
      answer: mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 0),
      finalAnswer: "Oxygen",
      steps: [
        s(
          "At night there is no photosynthesis",
          "Only respiration occurs.",
          "B1",
        ),
        s("Respiration takes in oxygen", "So oxygen is taken in.", "B1"),
      ],
    }),
    vq({
      key: "bio10-presp-5",
      difficulty: "standard",
      prompt:
        "Maize seedlings die in a field that has been flooded for several days. The main reason is that the:",
      answer: mcq(
        [
          "Roots cannot get enough oxygen for respiration",
          "Leaves cannot photosynthesise because of the water",
          "Stomata open too wide",
          "Xylem becomes blocked by soil",
        ],
        0,
      ),
      finalAnswer: "Roots cannot get enough oxygen for respiration",
      steps: [
        s(
          "Air spaces in the soil are filled with water",
          "Little oxygen is dissolved.",
          "B1",
        ),
        s(
          "Roots cannot respire, so cannot absorb minerals by active transport",
          "Roots die.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-presp-6",
      difficulty: "advanced",
      prompt:
        "The lower surface of a leaf has 120 stomata per mm². The lower surface has an area of 4 cm². How many stomata are there on the lower surface? (1 cm² = 100 mm².)",
      answer: num(48000),
      finalAnswer: "48 000",
      steps: [
        s("$4\\text{ cm}^2=400\\text{ mm}^2$", "Convert units.", "B1"),
        s("$120\\times400$", "Stomata per mm² times area.", "M1"),
        s("$=48000$", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/** Net flow chart of aerobic versus anaerobic respiration; the anaerobic products can be hidden. */
const respirationNet = (missingProducts = false) =>
  net(
    "Aerobic and anaerobic respiration",
    [
      ["glu", "Glucose", 0.04, 0.5, "box"],
      ["aer", "Aerobic (mitochondria)", 0.5, 0.12, "cog", "process"],
      ["ana", "Anaerobic (cytoplasm)", 0.5, 0.88, "cog", "process"],
      ["aerp", "CO₂ + water + much energy", 0.96, 0.12, "zap", "result"],
      [
        "anap",
        missingProducts ? "?" : "Ethanol + CO₂ + little energy",
        0.96,
        0.88,
        "flame",
        "result",
      ],
    ],
    [
      ["glu", "aer", "With oxygen"],
      ["glu", "ana", "Without oxygen"],
      ["aer", "aerp", "Releases"],
      ["ana", "anap", "Releases"],
    ],
    [
      [
        "Aerobic respiration",
        "Glucose is completely broken down using oxygen to give carbon dioxide, water and a large amount of energy.",
      ],
      [
        "Anaerobic respiration",
        "Without oxygen, glucose is only partly broken down to ethanol and carbon dioxide, releasing much less energy. In yeast this is fermentation.",
      ],
    ],
    { aspect: 0.9 },
  );

const photoVsResp = table(
  ["Feature", "Photosynthesis", "Respiration"],
  [
    [
      "Occurs in",
      "Cells with chlorophyll (chloroplasts)",
      "All living cells (mitochondria and cytoplasm)",
    ],
    ["Time", "Only in light", "Day and night"],
    ["Raw materials", "Carbon dioxide and water", "Glucose and oxygen"],
    ["Products", "Glucose and oxygen", "Carbon dioxide, water and energy"],
    [
      "Energy",
      "Stored (light to chemical)",
      "Released (chemical to ATP and heat)",
    ],
    ["Mass of plant", "Increases", "Decreases"],
  ],
  "Photosynthesis compared with respiration",
);

const respirationConcept = makeConcept({
  slug: "aerobic-and-anaerobic-respiration-in-plants",
  title: "Aerobic and anaerobic respiration",
  summary:
    "Write equations for aerobic and anaerobic respiration, explain fermentation in yeast and compare respiration with photosynthesis.",
  lesson: {
    objectives: [
      "Define respiration and write the equation for aerobic respiration",
      "Write the equation for anaerobic respiration in plants and yeast",
      "Describe uses of fermentation in making busaa and bread",
      "Compare photosynthesis and respiration",
    ],
    explanation: [
      "Respiration is the process by which living cells break down food, mainly glucose, to release energy for life processes. Plants respire all the time, in every living cell. Aerobic respiration needs oxygen and takes place in the mitochondria. Word equation: glucose + oxygen gives carbon dioxide + water + energy. Chemical equation: $C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{energy}$. A large amount of energy (about 2 870 kJ per mole of glucose) is released.",
      "Anaerobic respiration takes place without oxygen, in the cytoplasm, for example in germinating seeds in waterlogged soil, roots in flooded soil, and yeast. In plants and yeast, glucose is changed into ethanol (alcohol) and carbon dioxide, with a small amount of energy (about 118 kJ per mole of glucose): $C_6H_{12}O_6 \\rightarrow 2C_2H_5OH + 2CO_2 + \\text{energy}$. This is called alcoholic fermentation. In animal muscle, lactic acid forms instead.",
      "Fermentation by yeast is used in industry and at home. In baking, yeast ferments the sugar in dough and the carbon dioxide makes bubbles that make the bread rise; the alcohol evaporates during baking. In brewing, such as making busaa from maize or millet flour, yeast ferments the sugars to ethanol and carbon dioxide in an airtight container. Anaerobic respiration releases much less energy than aerobic respiration, so the cell must use much more glucose to get the same energy.",
      "Photosynthesis and respiration are opposite processes. Photosynthesis uses carbon dioxide and water to make glucose and oxygen, and stores energy; it occurs only in cells containing chlorophyll in light. Respiration uses glucose and oxygen to release energy, carbon dioxide and water; it occurs in all living cells all the time. Together they help to balance the levels of oxygen and carbon dioxide in the atmosphere.",
    ],
    keyFacts: [
      {
        title: "Aerobic respiration",
        statement:
          "Glucose + oxygen gives carbon dioxide + water + much energy.",
      },
      {
        title: "Anaerobic respiration in yeast",
        statement:
          "Glucose gives ethanol + carbon dioxide + little energy (fermentation).",
      },
      {
        title: "Compare",
        statement:
          "Photosynthesis stores energy and needs light; respiration releases energy and happens all the time.",
      },
    ],
    workedExample: {
      problem:
        "How many molecules of carbon dioxide are produced when 4 molecules of glucose are fermented by yeast?",
      steps: [
        "From $C_6H_{12}O_6 \\rightarrow 2C_2H_5OH + 2CO_2$, one glucose gives 2 CO₂.",
        "For 4 glucose multiply: 2 × 4 = 8.",
        "So 8 molecules of carbon dioxide are produced.",
      ],
      answer: "8 molecules of carbon dioxide",
    },
    commonMistakes: [
      "Writing lactic acid as the product of anaerobic respiration in yeast and plants (it is ethanol and carbon dioxide)",
      "Saying that plants only respire at night, or that respiration and breathing are the same",
      "Stating that anaerobic respiration releases more energy than aerobic respiration",
    ],
    realLifeLink:
      "When busaa is brewed in a sealed container in western Kenya, yeast ferments the sugars from the maize or millet into alcohol and carbon dioxide, and the same yeast makes mandazi and bread dough rise.",
    diagrams: [respirationNet(), photoVsResp],
  },
  principles: [
    {
      kind: "formula",
      title: "Aerobic respiration",
      statement:
        "$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{much energy}$.",
    },
    {
      kind: "formula",
      title: "Alcoholic fermentation",
      statement:
        "$C_6H_{12}O_6 \\rightarrow 2C_2H_5OH + 2CO_2 + \\text{little energy}$.",
    },
  ],
  questions: [
    vq({
      key: "bio10-presp-7",
      difficulty: "foundation",
      prompt: "Which type of respiration takes place without oxygen?",
      diagram: respirationNet(),
      answer: mcq(
        [
          "Aerobic respiration",
          "Anaerobic respiration",
          "Photosynthesis",
          "Transpiration",
        ],
        1,
      ),
      finalAnswer: "Anaerobic respiration",
      steps: [
        s("Anaerobic means without oxygen", "Releases little energy.", "B1"),
      ],
    }),
    vq({
      key: "bio10-presp-8",
      difficulty: "foundation",
      prompt:
        "Which gas, produced by yeast during fermentation, makes bread dough rise?",
      answer: text(
        "carbon dioxide",
        "carbon (iv) oxide",
        "co2",
        "carbon iv oxide",
      ),
      finalAnswer: "Carbon dioxide",
      steps: [
        s(
          "Yeast ferments sugar to ethanol and carbon dioxide",
          "The gas forms bubbles in the dough.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "bio10-presp-9",
      difficulty: "standard",
      prompt:
        "In the flow chart, what are the products of anaerobic respiration in yeast (marked ?)?",
      diagram: respirationNet(true),
      answer: mcq(
        [
          "Carbon dioxide, water and much energy",
          "Ethanol, carbon dioxide and little energy",
          "Lactic acid and much energy",
          "Glucose and oxygen",
        ],
        1,
      ),
      finalAnswer: "Ethanol, carbon dioxide and little energy",
      steps: [
        s(
          "Glucose is partly broken down without oxygen",
          "Alcoholic fermentation.",
          "B1",
        ),
        s("Ethanol and carbon dioxide with little energy", "Products.", "B1"),
      ],
    }),
    vq({
      key: "bio10-presp-10",
      difficulty: "standard",
      prompt:
        "From the equation $C_6H_{12}O_6 \\rightarrow 2C_2H_5OH + 2CO_2$, how many molecules of ethanol are produced when 5 molecules of glucose are fermented?",
      answer: num(10),
      finalAnswer: "10",
      steps: [
        s("1 glucose gives 2 ethanol", "From the equation.", "B1"),
        s("$2\\times5=10$", "Multiply by 5.", "M1 A1"),
      ],
    }),
    vq({
      key: "bio10-presp-11",
      difficulty: "standard",
      prompt:
        "Study the table. When does respiration occur in a plant (the cell marked ?)?",
      diagram: table(
        ["Feature", "Photosynthesis", "Respiration"],
        [
          ["Occurs in", "Cells with chlorophyll", "All living cells"],
          ["Time", "Only in light", "?"],
          ["Energy", "Stored", "Released"],
        ],
      ),
      answer: mcq(
        [
          "Only at night",
          "Only in light",
          "Day and night",
          "Only when the stomata are closed",
        ],
        2,
      ),
      finalAnswer: "Day and night",
      steps: [
        s(
          "All living cells need energy all the time",
          "So they respire continuously.",
          "B1",
        ),
        s("Day and night", "Conclusion.", "B1"),
      ],
    }),
    vq({
      key: "bio10-presp-12",
      difficulty: "advanced",
      prompt:
        "In making busaa, the mixture of maize flour, sugar and yeast is kept in a tightly closed container. Which statement best explains why?",
      diagram: respirationNet(),
      answer: mcq(
        [
          "Oxygen is needed to turn glucose into ethanol",
          "Keeping oxygen out lets the yeast ferment the sugar to ethanol",
          "Light is needed for fermentation",
          "The yeast needs to photosynthesise",
        ],
        1,
      ),
      finalAnswer:
        "Keeping oxygen out lets the yeast ferment the sugar to ethanol",
      steps: [
        s(
          "Without oxygen yeast respires anaerobically",
          "Alcoholic fermentation.",
          "B1",
        ),
        s(
          "Glucose is changed to ethanol and carbon dioxide",
          "Ethanol makes busaa alcoholic.",
          "B1",
        ),
        s(
          "With oxygen, aerobic respiration would give only carbon dioxide and water",
          "No ethanol.",
          "B1",
        ),
      ],
    }),
  ],
});

const respiration: SubStrandSeed = {
  slug: "plant-gaseous-exchange-and-respiration",
  title: "Gaseous Exchange and Respiration in Plants",
  description:
    "Stomata, gaseous exchange in leaves, stems and roots, aerobic and anaerobic respiration, fermentation and comparing photosynthesis with respiration.",
  concepts: [gaseousExchange, respirationConcept],
};

export const plantPhysiology: StrandSeed = {
  slug: "anatomy-and-physiology-of-plants",
  title: "Anatomy and Physiology of Plants",
  subStrands: [nutrition, transport, respiration],
};
