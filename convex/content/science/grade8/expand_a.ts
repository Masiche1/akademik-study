import type { StrandSeed } from "../../types.ts";
import {
  bq,
  foodWeb,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
  IMG,
} from "../../_bulk.ts";

/* KICD Grade 8 Integrated Science, expansion strand:
 * Ecosystems and environmental conservation.
 * Topics: producers and consumers, food chains and webs, energy flow,
 * nutrient cycles, pollution and conservation of natural resources.
 * These topics sit under the KICD strand "Living Things and the Environment"
 * but were not covered by the existing grade 8 files. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

const savannaPhoto = img(
  IMG.savanna,
  "The African savanna with grass, trees, zebra and other animals",
  "The savanna is an ecosystem made of living things and their environment.",
);

const savannaChain = flow(
  "A food chain on the savanna",
  [
    [
      "Grass",
      "A producer that makes its own food by photosynthesis using sunlight.",
      "leaf",
    ],
    ["Zebra", "A primary consumer (herbivore) that eats the grass.", "paw"],
    ["Lion", "A secondary consumer (carnivore) that eats the zebra.", "cat"],
    [
      "Decomposers",
      "Bacteria and fungi break down dead grass, zebra and lion remains.",
      "bacteria",
    ],
  ],
  {
    caption:
      "The arrows show the direction of energy flow, from the food to the feeder.",
  },
);

const missingChainFlow = flow("A food chain with one link missing", [
  ["Grass", "Producer."],
  ["?"],
  ["Lion", "Eats the middle animal."],
]);

const savannaWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.08, "leaf"],
    ["acacia", "Acacia tree", 0, 0.5, "tree"],
    ["zebra", "Zebra", 1, 0.15, "paw"],
    ["gazelle", "Gazelle", 1, 0.55, "paw"],
    ["lion", "Lion", 2, 0.35, "cat"],
    ["vulture", "Vulture", 3, 0.75, "bird"],
  ],
  [
    "grass>zebra",
    "acacia>zebra",
    "grass>gazelle",
    "acacia>gazelle",
    "zebra>lion",
    "gazelle>lion",
    "zebra>vulture",
    "gazelle>vulture",
    "lion>vulture",
  ],
  "A food web in the savanna. Arrows point from the food to the feeder.",
);

const energyFlowNet = net(
  "Energy flow through a food chain",
  [
    ["sun", "Sunlight", 0.5, 0, "sun", "process"],
    ["grass", "Grass (producer)", 0.12, 0.35, "leaf"],
    ["zebra", "Zebra (primary consumer)", 0.12, 0.7, "paw"],
    ["lion", "Lion (secondary consumer)", 0.12, 1, "cat"],
    ["heat", "Heat lost to surroundings", 0.85, 0.5, "flame", "result"],
  ],
  [
    ["sun", "grass", "Only about 1% is trapped"],
    ["grass", "zebra", "About 10% passed on"],
    ["zebra", "lion", "About 10% passed on"],
    ["grass", "heat", "Respiration", { dashed: true }],
    ["zebra", "heat", "Movement and respiration", { dashed: true }],
    ["lion", "heat", "Respiration", { dashed: true }],
  ],
  [
    [
      "Sun",
      "The Sun supplies energy to almost every ecosystem, but only a small part of the light falling on plants is trapped by chlorophyll.",
      "sun",
    ],
    [
      "Producer",
      "Grass makes food by photosynthesis and uses some of the energy in respiration, which is lost as heat.",
      "leaf",
    ],
    [
      "Primary consumer",
      "The zebra receives only about 10% of the energy stored in the grass. The rest is lost as heat, used for movement, or left in dung and parts it does not eat.",
      "paw",
    ],
    [
      "Secondary consumer",
      "The lion receives about 10% of the zebra's energy, so far fewer lions than zebra can be supported.",
      "cat",
    ],
    [
      "Losses",
      "At every level most energy is lost as heat. Energy flows in one direction and is not recycled, so the Sun must keep supplying it.",
      "flame",
    ],
  ],
  {
    aspect: 0.9,
    caption:
      "Only about 10% of the energy at one level reaches the next level.",
  },
);

const ecoComponentsTable = table(
  ["Part of the ecosystem", "Examples", "Type"],
  [
    ["Producers", "Grass, acacia trees, maize", "Biotic"],
    ["Consumers", "Zebra, gazelle, lion", "Biotic"],
    ["Decomposers", "Bacteria and fungi", "Biotic"],
    ["Non-living things", "Sunlight, water, soil, air, temperature", "Abiotic"],
  ],
  "What makes up an ecosystem",
);

const carbonCycleNet = net(
  "The carbon cycle",
  [
    ["air", "Carbon dioxide in the air", 0.5, 0, "cloud"],
    ["plants", "Green plants", 0.05, 0.45, "leaf"],
    ["animals", "Animals", 0.05, 1, "rabbit"],
    ["dead", "Dead matter", 0.62, 1, "bacteria"],
    ["fuels", "Fossil fuels and wood", 0.97, 0.5, "fuel"],
  ],
  [
    ["air", "plants", "Photosynthesis"],
    ["plants", "air", "Respiration"],
    ["plants", "animals", "Feeding"],
    ["animals", "air", "Respiration"],
    ["plants", "dead", "Death"],
    ["animals", "dead", "Death and waste"],
    ["dead", "air", "Decay"],
    ["dead", "fuels", "Over millions of years", { dashed: true }],
    ["fuels", "air", "Combustion"],
  ],
  [
    [
      "Photosynthesis",
      "Green plants take in carbon dioxide from the air and use light energy to build food such as glucose and starch.",
      "leaf",
    ],
    [
      "Feeding",
      "Animals get carbon by eating plants or other animals, so carbon compounds pass along food chains.",
      "rabbit",
    ],
    [
      "Respiration",
      "Plants, animals and decomposers all break down food for energy and release carbon dioxide back into the air.",
      "cloud",
    ],
    [
      "Death and decay",
      "Dead plants, animals, dung and urine are broken down by bacteria and fungi, which release the carbon as carbon dioxide.",
      "bacteria",
    ],
    [
      "Fossil fuels",
      "Over millions of years some dead remains are buried and become coal, crude oil and natural gas.",
      "fuel",
    ],
    [
      "Combustion",
      "Burning wood, charcoal, petrol and diesel releases stored carbon as carbon dioxide, adding to global warming.",
      "flame",
    ],
  ],
  {
    aspect: 0.9,
    caption:
      "Carbon moves between the air, plants, animals and dead matter in a cycle.",
  },
);

const nitrogenRing = ring(
  "The nitrogen cycle",
  [
    [
      "Nitrogen fixation",
      "Bacteria in the root nodules of beans and peas, and lightning, change nitrogen gas into usable compounds.",
    ],
    [
      "Absorption",
      "Plant roots absorb nitrates from the soil and use them to make proteins.",
    ],
    [
      "Feeding",
      "Animals get nitrogen for proteins by eating plants or other animals.",
    ],
    [
      "Death and decay",
      "Decomposers break down dead matter, dung and urine into ammonium compounds.",
    ],
    [
      "Nitrification",
      "Nitrifying bacteria change ammonium compounds back into nitrates in the soil.",
    ],
    [
      "Denitrification",
      "In waterlogged soil, denitrifying bacteria return nitrogen gas to the air.",
    ],
  ],
  {
    centre: "Nitrogen gas in the air",
    caption:
      "Plants cannot use nitrogen gas directly, so bacteria and lightning are essential.",
  },
);

const decompositionFlow = flow(
  "Decomposition in an ecosystem",
  [
    [
      "Dead matter",
      "Fallen leaves, dead animals, dung and urine collect on the soil.",
      "leaf",
    ],
    [
      "Decomposers feed",
      "Bacteria and fungi break down the dead matter into simpler substances.",
      "bacteria",
    ],
    [
      "Release nutrients",
      "Carbon dioxide returns to the air while nitrates, minerals and water go into the soil.",
      "droplets",
    ],
    [
      "Plants absorb nutrients",
      "New plants take up the nutrients from the soil to grow, and the cycle continues.",
      "sprout",
    ],
  ],
  {
    caption:
      "Decomposers are nature's recyclers: without them nutrients would stay locked in dead matter.",
  },
);

const waterCycleRing = ring(
  "The water cycle",
  [
    [
      "Evaporation",
      "The Sun heats water in oceans, lakes and rivers into vapour.",
    ],
    ["Transpiration", "Plants lose water vapour through their leaves."],
    ["Condensation", "Vapour cools high in the air and forms clouds."],
    ["Precipitation", "Water falls as rain, hail or snow."],
    [
      "Run-off and infiltration",
      "Water flows into rivers or soaks into the ground.",
    ],
  ],
  {
    centre: "Water is never used up",
    caption:
      "The same water moves between the sea, the air, plants and the land again and again.",
  },
);

const pollutionTable = table(
  ["Type of pollution", "Common causes", "Effects"],
  [
    [
      "Air",
      "Smoke from jikos and open fires indoors, vehicle fumes, dust",
      "Coughs, asthma, lung diseases, smog",
    ],
    [
      "Water",
      "Sewage, oil spills, factory waste, farm chemicals",
      "Cholera, typhoid, dead fish, unsafe drinking water",
    ],
    [
      "Soil",
      "Plastic litter, pesticides, dumped waste",
      "Poor crops, poisoned animals, blocked drains",
    ],
    [
      "Noise",
      "Loud music, generators, heavy traffic",
      "Hearing loss, stress, disturbed sleep",
    ],
  ],
  "Types of pollution",
);

const conservationTable = table(
  ["Resource or problem", "Conservation methods"],
  [
    [
      "Forest",
      "Planting trees, controlled felling, protecting indigenous trees",
    ],
    [
      "Soil",
      "Contour ploughing, terracing, cover crops, mulching, agroforestry",
    ],
    ["Water", "Dams, rainwater harvesting, fixing leaks, avoiding waste"],
    ["Wildlife", "National parks, game reserves, banning hunting"],
  ],
  "Conserving natural resources",
);

const eiaFlow = flow(
  "Environmental impact assessment before a project",
  [
    ["Proposed project", "A factory, dam or quarry is planned.", "factory"],
    [
      "Study the area",
      "Scientists study the soil, water, air and living things in the area.",
      "search",
    ],
    [
      "Predict the impacts",
      "They predict how the project will affect people and the environment.",
      "warning",
    ],
    [
      "Recommend measures",
      "They advise how to reduce or remove the harm.",
      "shield",
    ],
    [
      "Decision",
      "The project goes ahead only if the damage is acceptable.",
      "check",
    ],
  ],
  {
    caption:
      "Kenya requires an environmental impact assessment before big projects start.",
  },
);

const deforestationFlow = flow(
  "Causes and effects of deforestation",
  [
    ["Trees cut down", "For timber, firewood, charcoal and farming land."],
    ["Soil exposed", "Rain hits bare soil, washing away the topsoil."],
    ["Rivers silted", "Eroded soil fills rivers, lowering their water."],
    ["Less rainfall", "Transpiration from trees falls, so less rain falls."],
    [
      "Animals lose homes",
      "Birds, monkeys and other animals lose their shelter and food.",
    ],
  ],
  {
    caption:
      "Deforestation sets off a chain of problems that affect people too.",
  },
);

/* ------------------------------------------------------------------ */
/* 1a. Food chains, food webs and energy flow                          */
/* ------------------------------------------------------------------ */

const foodChains = makeConcept({
  slug: "food-chains-food-webs-and-energy-flow",
  title: "Food chains, food webs and energy flow",
  summary:
    "Distinguish producers, consumers and decomposers, arrange organisms into food chains and webs, and apply the ten per cent rule of energy transfer.",
  lesson: {
    objectives: [
      "Define producer, consumer and decomposer with examples",
      "Construct a food chain and explain how a food web differs from a chain",
      "Describe how energy flows through an ecosystem and why only about 10% passes to the next level",
    ],
    explanation: [
      "Every ecosystem is a community of living things interacting with their non-living environment. Organisms are grouped by how they get food. Producers, such as grass, trees and maize, make their own food by photosynthesis. Consumers eat other organisms: primary consumers (herbivores) eat producers, secondary consumers (carnivores) eat primary consumers, and tertiary consumers eat secondary consumers. Decomposers such as bacteria and fungi break down dead matter and waste, returning nutrients to the soil.",
      "A food chain shows one feeding path, written from the producer to the top consumer, with arrows pointing from the food to the feeder because energy moves that way. Grass to zebra to lion is one chain. In nature many chains overlap into a food web, which is more stable: if one food source disappears, an animal can still find others.",
      "Energy enters an ecosystem as sunlight, but plants trap only about 1% of it. At each level only about 10% of the energy is passed on to the next level; the rest is lost as heat, used for movement and other activities, or left in waste and undigested parts. This is why top predators are few and food chains rarely have more than four or five links.",
    ],
    keyFacts: [
      {
        title: "Producers first",
        statement:
          "Every food chain starts with a producer that makes its own food.",
      },
      {
        title: "Arrows",
        statement:
          "Arrows in a food chain point in the direction of energy flow, from food to feeder.",
      },
      {
        title: "Ten per cent rule",
        statement:
          "Only about 10% of the energy at one trophic level reaches the next level.",
      },
      {
        title: "Webs are stable",
        statement:
          "A food web is many linked food chains and is more stable than a single chain.",
      },
    ],
    workedExample: {
      problem:
        "Grass stores 20 000 J of energy. Using the ten per cent rule, find the energy received by the zebra (primary consumer) and by the lion (secondary consumer).",
      diagram: energyFlowNet,
      steps: [
        "Zebra gets 10% of grass energy: 10% of 20 000 = 2 000 J.",
        "Lion gets 10% of zebra energy: 10% of 2 000 = 200 J.",
      ],
      answer: "Zebra: 2 000 J; lion: 200 J",
    },
    commonMistakes: [
      "Writing the food chain with the predator first instead of the producer",
      "Pointing arrows towards the food instead of towards the feeder",
      "Thinking all the energy in grass reaches the lion; most is lost as heat",
      "Calling bacteria producers; they are decomposers",
    ],
    realLifeLink:
      "In the Maasai Mara, a drought that kills the grass reduces the zebra, and then the lions too, because energy cannot reach the top of the chain.",
    diagrams: [savannaPhoto, savannaChain, savannaWeb, energyFlowNet],
  },
  principles: [
    {
      kind: "definition",
      title: "Producer",
      statement:
        "An organism that makes its own food by photosynthesis, for example grass or a tree.",
    },
    {
      kind: "principle",
      title: "Energy transfer",
      statement:
        "Only about 10% of the energy stored at one trophic level is passed to the next level.",
    },
    {
      kind: "definition",
      title: "Food web",
      statement: "Many food chains linked together in an ecosystem.",
    },
  ],
  questions: [
    q1(
      "is8a-food-01",
      "foundation",
      "In the food chain grass to zebra to lion, which organism is the producer?",
      mcq(["Grass", "Zebra", "Lion", "Decomposers"], 0),
      "Grass",
      [
        "A producer makes its own food by photosynthesis.",
        "Recall producers in a food chain.",
      ],
      savannaChain,
    ),
    q1(
      "is8a-food-02",
      "foundation",
      "In the food chain grass to zebra to lion, the zebra is a",
      mcq(
        ["Secondary consumer", "Primary consumer", "Producer", "Decomposer"],
        1,
      ),
      "Primary consumer",
      ["The zebra eats plants directly.", "Herbivores are primary consumers."],
    ),
    q1(
      "is8a-food-03",
      "foundation",
      "Which of these organisms is a decomposer?",
      mcq(["Grass", "Lion", "Bacteria and fungi", "Zebra"], 2),
      "Bacteria and fungi",
      ["Decomposers break down dead matter.", "Recall decomposers."],
    ),
    q1(
      "is8a-food-04",
      "foundation",
      "Name the original source of energy for almost all food chains.",
      text(["the sun", "sun", "sunlight", "the sunlight", "sun's energy"]),
      "The Sun",
      [
        "The Sun supplies the energy that plants trap.",
        "Recall the energy source.",
      ],
    ),
    q1(
      "is8a-food-05",
      "foundation",
      "In a food chain, the arrows show",
      mcq(
        [
          "The direction of energy flow from the food to the feeder",
          "The direction of wind",
          "The size of the organisms",
          "Where the water flows",
        ],
        0,
      ),
      "The direction of energy flow from the food to the feeder",
      [
        "Energy moves from what is eaten to the eater.",
        "Recall arrow convention.",
      ],
    ),
    q1(
      "is8a-food-06",
      "foundation",
      "Which of these is a correct food chain?",
      mcq(
        [
          "Grass, zebra, lion",
          "Lion, zebra, grass",
          "Zebra, grass, lion",
          "Grass, lion, zebra",
        ],
        0,
      ),
      "Grass, zebra, lion",
      ["A food chain starts with a producer.", "Order the feeding path."],
    ),
    q1(
      "is8a-food-07",
      "foundation",
      "A primary consumer that eats only plants is called a",
      mcq(["Carnivore", "Omnivore", "Herbivore", "Decomposer"], 2),
      "Herbivore",
      ["Herbivores eat plants.", "Match diet to name."],
    ),
    q1(
      "is8a-food-08",
      "foundation",
      "Grass stores 5000 J of energy. Using the ten per cent rule, how much energy does the zebra receive?",
      num(500, "J"),
      "500 J",
      ["Zebra gets 10% of 5000 J.", "Apply the ten per cent rule."],
    ),
    q1(
      "is8a-food-09",
      "foundation",
      "A food web is best described as",
      mcq(
        [
          "Many food chains linked together",
          "A single straight feeding path",
          "A list of all animals in a park",
          "A diagram of the water cycle",
        ],
        0,
      ),
      "Many food chains linked together",
      ["Food webs overlap many chains.", "Recall the definition."],
      savannaWeb,
    ),
    q1(
      "is8a-food-10",
      "foundation",
      "Why are there usually fewer lions than zebras in an ecosystem?",
      mcq(
        [
          "Only about 10% of the energy passes from one level to the next",
          "Lions are larger than zebras",
          "Zebras reproduce faster than grass grows",
          "Lions eat less than zebras",
        ],
        0,
      ),
      "Only about 10% of the energy passes from one level to the next",
      [
        "Energy is lost at each level, so fewer top predators can be supported.",
        "Apply the ten per cent rule.",
      ],
    ),
    q1(
      "is8a-food-11",
      "foundation",
      "Give two examples of decomposers.",
      text([
        "bacteria and fungi",
        "fungi and bacteria",
        "bacteria",
        "fungi",
        "mushrooms",
        "earthworms",
        "bacteria, fungi",
      ]),
      "e.g. bacteria and fungi",
      ["Decomposers break down dead matter.", "Name any two."],
    ),
    q1(
      "is8a-food-12",
      "foundation",
      "Which trophic level of a food chain has the most energy available?",
      mcq(
        [
          "Producers",
          "Primary consumers",
          "Secondary consumers",
          "Decomposers",
        ],
        0,
      ),
      "Producers",
      [
        "Energy is lost at each step, so the first level has most.",
        "Recall energy pyramid.",
      ],
    ),
    bq({
      key: "is8a-food-13",
      difficulty: "standard",
      prompt:
        "State two ways in which energy is lost between one trophic level and the next.",
      answer: text([
        "as heat",
        "lost as heat",
        "used for movement",
        "used for other activities",
        "in waste and dung",
        "in undigested parts",
        "respiration",
        "heat, movement",
      ]),
      finalAnswer: "e.g. as heat during respiration and used for movement",
      steps: [
        [
          "Most energy is used by organisms for their own activities.",
          "Respiration releases energy as heat.",
          "B1",
        ],
        [
          "Some energy is lost in waste, dung and undigested food parts.",
          "Not all the food eaten becomes usable energy.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct losses."],
    }),
    q1(
      "is8a-food-14",
      "standard",
      "Use the flow chart of the savanna food chain. Which link is missing at the question mark?",
      mcq(
        [
          "A primary consumer such as a zebra",
          "A producer such as grass",
          "A decomposer such as bacteria",
          "Another predator such as a hyena",
        ],
        0,
      ),
      "A primary consumer such as a zebra",
      [
        "The lion must eat something, and that something eats the producer.",
        "Complete the chain order.",
      ],
      missingChainFlow,
    ),
    q1(
      "is8a-food-15",
      "standard",
      "Grass stores 10 000 J. Find the energy reaching the secondary consumer (lion) in the chain grass to zebra to lion.",
      num(100, "J"),
      "100 J",
      [
        "Zebra gets 10% of 10 000 = 1 000 J.",
        "Lion gets 10% of 1 000 = 100 J.",
      ],
      energyFlowNet,
    ),
    bq({
      key: "is8a-food-16",
      difficulty: "standard",
      prompt: "Give two differences between a food chain and a food web.",
      answer: text([
        "a chain is a single path, a web has many linked chains",
        "a chain shows one feeding path but a web shows many",
        "a web is more stable than a chain",
        "a web has more organisms and links than a chain",
      ]),
      finalAnswer:
        "A food chain is a single feeding path; a food web is many linked chains and is more stable.",
      steps: [
        [
          "A food chain shows one feeding path; a food web shows many linked paths.",
          "Compare structure.",
          "B1",
        ],
        [
          "A food web is more stable because animals have alternative foods if one is lost.",
          "Compare stability.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-food-17",
      "standard",
      "Study the food web. Which organism is both a predator and prey?",
      mcq(["Grass", "Zebra", "Acacia tree", "Vulture"], 1),
      "Zebra",
      [
        "The zebra eats plants and is eaten by the lion.",
        "Check who eats it and what it eats.",
      ],
      savannaWeb,
    ),
    q1(
      "is8a-food-18",
      "standard",
      "Producers in an ecosystem store 40 000 J of energy. How much reaches the secondary consumer?",
      num(400, "J"),
      "400 J",
      [
        "Primary consumer gets 10% of 40 000 = 4 000 J.",
        "Secondary consumer gets 10% of 4 000 = 400 J.",
      ],
      energyFlowNet,
    ),
    q1(
      "is8a-food-19",
      "standard",
      "In a pyramid of numbers for grass, zebra and lion, which level is largest?",
      mcq(
        ["Producers", "Primary consumers", "Secondary consumers", "All equal"],
        0,
      ),
      "Producers",
      [
        "There are usually many producers and few top predators.",
        "Recall the pyramid of numbers.",
      ],
    ),
    bq({
      key: "is8a-food-20",
      difficulty: "standard",
      prompt:
        "Explain why food chains in nature rarely have more than four or five links.",
      answer: text([
        "energy is lost at each level",
        "only about 10% of energy passes to the next level",
        "most energy is lost as heat",
        "there would be too little energy left for more levels",
      ]),
      finalAnswer:
        "Because only about 10% of energy is passed on at each level, too little energy is left to support more levels.",
      steps: [
        [
          "At each level most energy is lost as heat and used by the organism.",
          "State the loss.",
          "B1",
        ],
        [
          "After a few levels too little energy remains for another level.",
          "Conclude why chains are short.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-food-21",
      "standard",
      "What would most likely happen if all the decomposers in an ecosystem died?",
      mcq(
        [
          "Dead matter would pile up and nutrients would not return to the soil",
          "The producers would grow faster",
          "More oxygen would be produced",
          "Nothing would change",
        ],
        0,
      ),
      "Dead matter would pile up and nutrients would not return to the soil",
      [
        "Decomposers recycle nutrients from dead matter.",
        "Reason from the role of decomposers.",
      ],
    ),
    q1(
      "is8a-food-22",
      "standard",
      "In grass to grasshopper to lizard to snake, the lizard occupies which trophic level?",
      mcq(
        ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"],
        2,
      ),
      "Secondary consumer",
      [
        "The lizard eats the grasshopper, a primary consumer.",
        "Count the levels from the producer.",
      ],
    ),
    q1(
      "is8a-food-23",
      "standard",
      "A producer stores 2500 J of energy. How much energy reaches a primary consumer?",
      num(250, "J"),
      "250 J",
      ["Primary consumer gets 10% of 2500.", "Apply the ten per cent rule."],
    ),
    q1(
      "is8a-food-24",
      "standard",
      "Which change would most directly increase the number of lions in an area?",
      mcq(
        [
          "An increase in the grass and zebra populations",
          "A decrease in rainfall",
          "More predators of lions",
          "Less sunlight",
        ],
        0,
      ),
      "An increase in the grass and zebra populations",
      [
        "More food lower in the chain supports more lions.",
        "Reason through the chain.",
      ],
      savannaPhoto,
    ),
    bq({
      key: "is8a-food-25",
      difficulty: "advanced",
      prompt:
        "A producer stores 50 000 J of energy. Calculate the energy reaching the tertiary consumer (fourth level) in a chain of producer, primary, secondary and tertiary consumers.",
      diagram: energyFlowNet,
      answer: num(50, "J"),
      finalAnswer: "50 J",
      steps: [
        [
          "Primary consumer: 10% of 50 000 J.",
          "Only 10% of the energy passes to the next level.",
          "M1",
        ],
        [
          "Secondary consumer: 10% of 5 000 J = 500 J.",
          "Apply the 10% rule again.",
          "M1",
        ],
        [
          "Tertiary consumer: 10% of 500 J = 50 J.",
          "One more 10% transfer reaches the fourth level.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-food-26",
      "advanced",
      "Why do top predators such as lions and eagles usually have the smallest populations in a food web?",
      mcq(
        [
          "They are at the end of the chain where almost all energy has been lost",
          "They are too large to reproduce",
          "They live for a shorter time",
          "They have no predators",
        ],
        0,
      ),
      "They are at the end of the chain where almost all energy has been lost",
      [
        "Energy falls by about 90% at each level.",
        "Apply the ten per cent rule repeatedly.",
      ],
    ),
    bq({
      key: "is8a-food-27",
      difficulty: "advanced",
      prompt:
        "A farmer sprays a pesticide on crops. Explain how this chemical can harm eagles that eat small animals from the sprayed fields.",
      answer: text([
        "the pesticide enters the food chain",
        "it is passed from crops to small animals to eagles",
        "the chemical builds up at higher levels",
        "eagles get a concentrated dose",
      ]),
      finalAnswer:
        "The pesticide enters the food chain and is passed from crops to small animals to eagles, concentrating at the top level.",
      steps: [
        [
          "The pesticide is taken up by the crops and small animals that eat them.",
          "Trace the entry into the chain.",
          "B1",
        ],
        [
          "Eagles eat many small animals, so the chemical collects in their bodies.",
          "Explain concentration at the top.",
          "A1",
        ],
      ],
      notes: [
        "Accept any answer linking spraying to harm at the top of the chain.",
      ],
    }),
    q1(
      "is8a-food-28",
      "advanced",
      "From these organisms, which gives the longest correct food chain?",
      mcq(
        [
          "Grass, grasshopper, lizard, snake, hawk",
          "Hawk, snake, lizard, grasshopper, grass",
          "Grass, hawk, snake",
          "Lizard, grass, hawk",
        ],
        0,
      ),
      "Grass, grasshopper, lizard, snake, hawk",
      [
        "A food chain must start at a producer and follow feeding order.",
        "Order from producer to top predator.",
      ],
    ),
    q1(
      "is8a-food-29",
      "advanced",
      "A mushroom feeding on dead leaves belongs to which group of organisms in the ecosystem?",
      mcq(["Producer", "Consumer", "Decomposer", "Predator"], 2),
      "Decomposer",
      ["It breaks down dead matter.", "Classify by feeding role."],
    ),
    bq({
      key: "is8a-food-30",
      difficulty: "advanced",
      prompt:
        "A student says 'Energy is recycled in an ecosystem just like nutrients.' Explain why this statement is wrong.",
      answer: text([
        "energy flows in one direction and is lost as heat",
        "energy is not recycled",
        "nutrients are recycled by decomposers but energy is not",
        "the sun must keep supplying energy",
      ]),
      finalAnswer:
        "Energy flows in one direction and is lost as heat; only nutrients are recycled by decomposers.",
      steps: [
        [
          "Energy is used and lost as heat at every level; it cannot be reused.",
          "Explain energy flow.",
          "B1",
        ],
        [
          "Nutrients are returned to the soil by decomposers, but energy must come fresh from the Sun.",
          "Contrast with nutrients.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 1b. Ecosystems and nutrient cycles                                  */
/* ------------------------------------------------------------------ */

const ecosystems = makeConcept({
  slug: "ecosystems-and-nutrient-cycles",
  title: "Ecosystems and nutrient cycles",
  summary:
    "Explain what an ecosystem contains, describe the carbon and nitrogen cycles, and show why decomposers are essential to nutrient recycling.",
  lesson: {
    objectives: [
      "Define an ecosystem and distinguish biotic from abiotic components",
      "Describe the carbon cycle and the nitrogen cycle",
      "Explain the role of decomposers in nutrient cycling",
    ],
    explanation: [
      "An ecosystem is a community of living organisms interacting with the non-living environment in a particular area, for example a savanna, a lake or a forest. The biotic (living) components are the producers, consumers and decomposers; the abiotic (non-living) components are sunlight, water, soil, air and temperature. All the parts depend on each other.",
      "Nutrients such as carbon and nitrogen move in cycles through the air, soil, plants, animals and dead matter. In the carbon cycle, plants take in carbon dioxide by photosynthesis, animals get carbon by feeding, and respiration by plants, animals and decomposers returns carbon dioxide to the air. Burning wood, charcoal and fossil fuels adds more carbon dioxide, which contributes to global warming.",
      "In the nitrogen cycle, plants cannot use nitrogen gas in the air directly. Bacteria in the root nodules of legumes such as beans and peas, and lightning, convert nitrogen into compounds. Plants absorb nitrates from the soil to make proteins, animals get nitrogen by feeding, and decomposers return ammonium to the soil, which nitrifying bacteria convert back to nitrates. This is why farmers plant beans with maize: the beans add nitrogen to the soil.",
      "Decomposers are essential because they break down dead plants, animals, dung and urine, releasing nutrients back into the soil and carbon dioxide into the air. Without them, dead matter would pile up and the soil would lose its fertility.",
    ],
    keyFacts: [
      {
        title: "Ecosystem",
        statement:
          "A community of organisms interacting with their non-living environment.",
      },
      {
        title: "Carbon cycle",
        statement:
          "Photosynthesis removes carbon dioxide; respiration, decay and combustion return it.",
      },
      {
        title: "Nitrogen cycle",
        statement:
          "Bacteria and lightning make nitrogen usable; plants absorb nitrates.",
      },
      {
        title: "Recyclers",
        statement: "Decomposers return nutrients from dead matter to the soil.",
      },
    ],
    workedExample: {
      problem:
        "A farmer plants beans together with maize in the same field. Explain how this helps the maize grow well.",
      diagram: nitrogenRing,
      steps: [
        "Beans are legumes whose root nodules contain nitrogen-fixing bacteria.",
        "These bacteria convert nitrogen gas into compounds that become nitrates in the soil.",
        "The maize absorbs the extra nitrates and uses them to make proteins for growth.",
      ],
      answer:
        "The beans add nitrogen to the soil through root-nodule bacteria, which the maize uses for growth.",
    },
    commonMistakes: [
      "Saying plants take in nitrogen gas directly; they absorb nitrates from the soil",
      "Thinking carbon dioxide is only released by animals; plants respire too",
      "Forgetting that decomposers return nutrients to the soil",
      "Confusing abiotic factors (non-living) with biotic factors (living)",
    ],
    realLifeLink:
      "Kenyan farmers rotate maize with beans or peas, and fertilisers such as CAN supply the nitrates that plants cannot get from the air.",
    diagrams: [
      ecoComponentsTable,
      carbonCycleNet,
      nitrogenRing,
      decompositionFlow,
      waterCycleRing,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Ecosystem",
      statement:
        "A community of living organisms interacting with the non-living environment in an area.",
    },
    {
      kind: "definition",
      title: "Nutrient cycle",
      statement:
        "The movement of nutrients such as carbon and nitrogen between air, soil, plants, animals and dead matter.",
    },
    {
      kind: "principle",
      title: "Nitrogen fixation",
      statement:
        "Bacteria in root nodules and lightning change nitrogen gas into compounds plants can use.",
    },
  ],
  questions: [
    q1(
      "is8a-eco-01",
      "foundation",
      "What is an ecosystem?",
      mcq(
        [
          "A community of organisms interacting with their environment",
          "Only the animals in a forest",
          "A place where only plants grow",
          "A list of minerals in the soil",
        ],
        0,
      ),
      "A community of organisms interacting with their environment",
      ["It includes living and non-living parts.", "Recall the definition."],
    ),
    q1(
      "is8a-eco-02",
      "foundation",
      "Which of these is an abiotic (non-living) component of an ecosystem?",
      mcq(["Grass", "Zebra", "Sunlight", "Bacteria"], 2),
      "Sunlight",
      ["Abiotic means non-living.", "Pick the non-living part."],
      ecoComponentsTable,
    ),
    q1(
      "is8a-eco-03",
      "foundation",
      "Use the table. Which group contains only biotic components?",
      mcq(
        [
          "Sunlight, water, soil, air",
          "Producers, consumers, decomposers",
          "Temperature and rainfall",
          "Rocks and minerals",
        ],
        1,
      ),
      "Producers, consumers, decomposers",
      ["Biotic components are living.", "Check the type column."],
      ecoComponentsTable,
    ),
    q1(
      "is8a-eco-04",
      "foundation",
      "In the carbon cycle, green plants remove carbon dioxide from the air by",
      mcq(["Respiration", "Photosynthesis", "Combustion", "Decay"], 1),
      "Photosynthesis",
      [
        "Plants use light energy to build food from carbon dioxide.",
        "Recall the process.",
      ],
      carbonCycleNet,
    ),
    q1(
      "is8a-eco-05",
      "foundation",
      "Which process returns carbon dioxide to the air from living things?",
      mcq(["Photosynthesis", "Osmosis", "Respiration", "Nitrification"], 2),
      "Respiration",
      [
        "Respiration breaks down food for energy and releases carbon dioxide.",
        "Recall respiration.",
      ],
    ),
    q1(
      "is8a-eco-06",
      "foundation",
      "Plants cannot use nitrogen gas directly. Which organisms help make nitrogen available to plants?",
      mcq(
        [
          "Decomposing bacteria and fungi only",
          "Nitrogen-fixing bacteria in root nodules",
          "Carnivores",
          "Viruses",
        ],
        1,
      ),
      "Nitrogen-fixing bacteria in root nodules",
      [
        "Root-nodule bacteria and lightning fix nitrogen.",
        "Recall nitrogen fixation.",
      ],
      nitrogenRing,
    ),
    q1(
      "is8a-eco-07",
      "foundation",
      "What do decomposers release back into the soil?",
      text([
        "nutrients",
        "nitrates",
        "minerals",
        "carbon dioxide",
        "ammonium",
        "nutrients and carbon dioxide",
      ]),
      "Nutrients (and carbon dioxide to the air)",
      [
        "Dead matter is broken into simpler substances.",
        "Recall decomposition products.",
      ],
    ),
    q1(
      "is8a-eco-08",
      "foundation",
      "Which gas makes up about 78% of the air and is the main subject of the nitrogen cycle?",
      mcq(["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 2),
      "Nitrogen",
      ["Most of the air is nitrogen gas.", "Recall air composition."],
    ),
    q1(
      "is8a-eco-09",
      "foundation",
      "In the carbon cycle, fossil fuels such as coal and oil are formed from",
      mcq(
        [
          "Dead remains buried for millions of years",
          "Oxygen in the air",
          "Rain falling on rocks",
          "Sunlight trapped in glass",
        ],
        0,
      ),
      "Dead remains buried for millions of years",
      [
        "Ancient dead matter becomes fossil fuels.",
        "Recall fossil fuel formation.",
      ],
      carbonCycleNet,
    ),
    q1(
      "is8a-eco-10",
      "foundation",
      "Burning wood and charcoal adds which gas to the air?",
      mcq(["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2),
      "Carbon dioxide",
      ["Combustion releases carbon dioxide.", "Recall combustion."],
    ),
    q1(
      "is8a-eco-11",
      "foundation",
      "What is the main role of decomposers in an ecosystem?",
      mcq(
        [
          "Make food by photosynthesis",
          "Break down dead matter and return nutrients",
          "Eat living plants",
          "Produce oxygen",
        ],
        1,
      ),
      "Break down dead matter and return nutrients",
      ["They are nature's recyclers.", "Recall the role of decomposers."],
      decompositionFlow,
    ),
    q1(
      "is8a-eco-12",
      "foundation",
      "Water returns to the atmosphere mainly through",
      mcq(
        [
          "Photosynthesis only",
          "Evaporation and transpiration",
          "Nitrification",
          "Pollination",
        ],
        1,
      ),
      "Evaporation and transpiration",
      [
        "Water changes to vapour from seas and leaves.",
        "Recall the water cycle.",
      ],
      waterCycleRing,
    ),
    bq({
      key: "is8a-eco-13",
      difficulty: "standard",
      prompt:
        "Define an ecosystem and give one example of a biotic and one of an abiotic component.",
      answer: text([
        "a community of organisms interacting with their environment",
        "biotic: plants animals bacteria",
        "abiotic: sunlight water soil air",
      ]),
      finalAnswer:
        "An ecosystem is a community of organisms interacting with their environment; e.g. producers (biotic) and sunlight (abiotic).",
      steps: [
        [
          "An ecosystem is a community of organisms interacting with their non-living environment.",
          "Give the definition.",
          "B1",
        ],
        [
          "One biotic example (plants, animals, bacteria) and one abiotic example (sunlight, water, soil, air).",
          "Award one mark for one correct example of each.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-eco-14",
      "standard",
      "Use the carbon cycle diagram. Which process moves carbon from dead matter back to the air?",
      mcq(
        ["Photosynthesis", "Decay by decomposers", "Nitrification", "Fixation"],
        1,
      ),
      "Decay by decomposers",
      [
        "Decomposers respire and release carbon dioxide.",
        "Follow the arrow from dead matter to air.",
      ],
      carbonCycleNet,
    ),
    q1(
      "is8a-eco-15",
      "standard",
      "In the nitrogen cycle, which process do nitrifying bacteria carry out?",
      mcq(
        [
          "Change ammonium compounds into nitrates",
          "Change nitrogen gas into proteins",
          "Break down dead matter",
          "Return nitrogen gas to the air",
        ],
        0,
      ),
      "Change ammonium compounds into nitrates",
      [
        "Nitrifying bacteria make nitrates that plants absorb.",
        "Recall nitrification.",
      ],
      nitrogenRing,
    ),
    q1(
      "is8a-eco-16",
      "standard",
      "Why do farmers in Kenya plant beans or peas together with maize?",
      mcq(
        [
          "The beans fix nitrogen in the soil through root-nodule bacteria",
          "The beans shade the maize from the sun",
          "The beans attract more rain",
          "The beans kill weeds",
        ],
        0,
      ),
      "The beans fix nitrogen in the soil through root-nodule bacteria",
      ["Legumes add nitrogen to the soil.", "Relate to the nitrogen cycle."],
      nitrogenRing,
    ),
    bq({
      key: "is8a-eco-17",
      difficulty: "standard",
      prompt:
        "Describe the path of carbon from the air to an animal and back to the air.",
      answer: text([
        "photosynthesis, feeding, respiration",
        "plants take in carbon dioxide, animals eat plants, respiration releases carbon dioxide",
      ]),
      finalAnswer:
        "Carbon dioxide is taken in by plants in photosynthesis, passed to animals by feeding, and returned to the air by respiration.",
      steps: [
        [
          "Plants take in carbon dioxide by photosynthesis.",
          "Air to plant.",
          "B1",
        ],
        [
          "Animals get carbon by eating plants; respiration by plants, animals and decomposers returns carbon dioxide to the air.",
          "Complete the path back to the air.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-eco-18",
      "standard",
      "Use the decomposition flow chart. What happens at the step marked by the release of nutrients?",
      mcq(
        [
          "Bacteria and fungi break down dead matter into simpler substances",
          "Plants make food by photosynthesis",
          "Animals hunt for food",
          "Rain falls on the soil",
        ],
        0,
      ),
      "Bacteria and fungi break down dead matter into simpler substances",
      [
        "Decomposers do the breaking down.",
        "Match the step to decomposer action.",
      ],
      decompositionFlow,
    ),
    q1(
      "is8a-eco-19",
      "standard",
      "Which human activity adds the most carbon dioxide to the atmosphere through combustion?",
      mcq(
        [
          "Planting trees",
          "Burning fossil fuels and wood",
          "Composting waste",
          "Walking to school",
        ],
        1,
      ),
      "Burning fossil fuels and wood",
      [
        "Combustion releases stored carbon as carbon dioxide.",
        "Identify the combustion source.",
      ],
    ),
    q1(
      "is8a-eco-20",
      "standard",
      "Denitrifying bacteria in waterlogged soil return which substance to the air?",
      mcq(["Carbon dioxide", "Oxygen", "Nitrogen gas", "Water vapour"], 2),
      "Nitrogen gas",
      [
        "They convert nitrates back to nitrogen gas.",
        "Recall denitrification.",
      ],
      nitrogenRing,
    ),
    q1(
      "is8a-eco-21",
      "standard",
      "A lake has fish, water plants, algae and sunlight. Which is an abiotic factor?",
      mcq(["Fish", "Water plants", "Sunlight", "Algae"], 2),
      "Sunlight",
      ["Abiotic means non-living.", "Pick the non-living factor."],
    ),
    bq({
      key: "is8a-eco-22",
      difficulty: "standard",
      prompt:
        "Explain why decomposers are called the recyclers of an ecosystem.",
      answer: text([
        "they break down dead matter and return nutrients to the soil",
        "they release carbon dioxide back to the air",
        "they make nutrients available again for plants",
      ]),
      finalAnswer:
        "They break down dead matter and waste, returning nutrients to the soil and carbon dioxide to the air for reuse.",
      steps: [
        [
          "Decomposers feed on dead plants, animals, dung and urine.",
          "State what they feed on.",
          "B1",
        ],
        [
          "They release nutrients into the soil and carbon dioxide into the air, so the nutrients can be used again.",
          "Explain the recycling.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-eco-23",
      "standard",
      "Which statement about the water cycle is correct?",
      mcq(
        [
          "Water is used up and disappears",
          "The same water moves between sea, air, plants and land again and again",
          "Only animals return water to the air",
          "Rain is the only process in the cycle",
        ],
        1,
      ),
      "The same water moves between sea, air, plants and land again and again",
      ["Water is recycled in the cycle.", "Recall the water cycle."],
      waterCycleRing,
    ),
    q1(
      "is8a-eco-24",
      "advanced",
      "Use the carbon cycle diagram. Burning fossil fuels increases which gas in the air and what problem does this cause?",
      mcq(
        [
          "Carbon dioxide, which contributes to global warming",
          "Oxygen, which causes drought",
          "Nitrogen gas, which causes floods",
          "Hydrogen, which causes acid rain only",
        ],
        0,
      ),
      "Carbon dioxide, which contributes to global warming",
      ["Combustion releases carbon dioxide.", "Link to global warming."],
      carbonCycleNet,
    ),
    q1(
      "is8a-eco-25",
      "advanced",
      "In the nitrogen cycle, what would happen to plant growth if all nitrogen-fixing bacteria disappeared?",
      mcq(
        [
          "Plants would get less usable nitrogen and grow poorly",
          "Plants would grow faster",
          "Nothing would change because lightning fixes all nitrogen",
          "Plants would make their own nitrogen gas",
        ],
        0,
      ),
      "Plants would get less usable nitrogen and grow poorly",
      [
        "Bacteria are the main source of fixed nitrogen.",
        "Reason from the cycle.",
      ],
      nitrogenRing,
    ),
    bq({
      key: "is8a-eco-26",
      difficulty: "advanced",
      prompt:
        "Explain the interdependence of organisms in an ecosystem using any two examples.",
      answer: text([
        "plants need carbon dioxide from animals and animals need oxygen from plants",
        "decomposers need dead matter and plants need nutrients from decomposers",
        "predators need prey and prey need producers",
      ]),
      finalAnswer:
        "Organisms depend on each other, e.g. plants and animals exchange gases and decomposers supply nutrients to plants.",
      steps: [
        [
          "Give one example of dependence, such as plants needing carbon dioxide and animals needing oxygen.",
          "First example.",
          "B1",
        ],
        [
          "Give a second example, such as decomposers supplying nutrients to plants or predators depending on prey.",
          "Second example.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct examples of interdependence."],
    }),
    q1(
      "is8a-eco-27",
      "advanced",
      "A forest is cleared and the trees are burnt. Using the carbon cycle, explain two ways this affects the carbon dioxide level in the air.",
      mcq(
        [
          "Combustion releases stored carbon and fewer trees take in carbon dioxide",
          "It removes all the oxygen from the air",
          "It produces more nitrogen gas",
          "It has no effect on carbon dioxide",
        ],
        0,
      ),
      "Combustion releases stored carbon and fewer trees take in carbon dioxide",
      [
        "Burning releases carbon; fewer trees mean less photosynthesis.",
        "Apply the carbon cycle.",
      ],
      carbonCycleNet,
    ),
    q1(
      "is8a-eco-28",
      "advanced",
      "Which sequence correctly orders the nitrogen cycle processes starting with nitrogen gas in the air?",
      mcq(
        [
          "Fixation, absorption by plants, feeding, decay, nitrification",
          "Decay, feeding, absorption, fixation, nitrification",
          "Nitrification, decay, feeding, absorption, fixation",
          "Absorption, feeding, fixation, decay, nitrification",
        ],
        0,
      ),
      "Fixation, absorption by plants, feeding, decay, nitrification",
      [
        "Nitrogen is fixed first, then used by plants and animals, then returned by decay.",
        "Order the cycle.",
      ],
      nitrogenRing,
    ),
    q1(
      "is8a-eco-29",
      "advanced",
      "Legume crops such as beans improve soil fertility mainly because their root nodules contain",
      mcq(
        [
          "Decomposing fungi",
          "Nitrogen-fixing bacteria",
          "Photosynthetic algae",
          "Nitrogen-destroying viruses",
        ],
        1,
      ),
      "Nitrogen-fixing bacteria",
      [
        "These bacteria convert nitrogen gas into plant-usable compounds.",
        "Recall nitrogen fixation.",
      ],
    ),
    bq({
      key: "is8a-eco-30",
      difficulty: "advanced",
      prompt:
        "A pond has algae, small fish, big fish and bacteria. Explain how the removal of the bacteria would disturb the nutrient cycle of the pond.",
      answer: text([
        "dead matter would not be broken down",
        "nutrients would not return to the water or soil",
        "algae would lack nutrients and fish food would be affected",
      ]),
      finalAnswer:
        "Without bacteria, dead matter would not decompose, so nutrients would not be recycled and the whole pond ecosystem would be affected.",
      steps: [
        [
          "Bacteria break down dead plants, animals and waste in the pond.",
          "State the decomposer role.",
          "B1",
        ],
        [
          "If they are removed, dead matter accumulates and nutrients cannot return to the water for algae and plants, affecting fish too.",
          "Explain the disturbance.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2a. Pollution                                                       */
/* ------------------------------------------------------------------ */

const pollution = makeConcept({
  slug: "pollution",
  title: "Pollution: types, causes and effects",
  summary:
    "Identify the main types of pollution in Kenya, their causes and their effects on health and the environment.",
  lesson: {
    objectives: [
      "Define pollution and name the main types: air, water, soil and noise",
      "Give examples of causes and effects of each type of pollution",
      "Suggest simple ways to reduce pollution",
    ],
    explanation: [
      "Pollution is the introduction of harmful substances or energy into the environment at a level that makes it less useful or dangerous. In Kenya the main types are air, water, soil and noise pollution. Each has different causes and effects.",
      "Air pollution comes from smoke of burning charcoal, firewood and kerosene indoors, vehicle exhaust fumes, dust and factory smoke. It causes coughs, asthma, lung diseases and eye irritation, and dust plus smoke can cause smog. Water pollution comes from untreated sewage, oil spills (for example in Mombasa harbour), factory waste and farm chemicals. It spreads cholera, typhoid and other water-borne diseases and kills fish. Soil pollution comes from plastic litter, pesticides and dumped waste, which reduce crop yields and poison animals. Noise pollution from loud music, generators and heavy traffic causes hearing loss, stress and disturbed sleep.",
      "Pollution can be reduced by using clean energy such as LPG or biogas instead of charcoal indoors, planting trees, treating sewage before it enters rivers, avoiding littering and plastics, and controlling noise. Individuals and communities both have a role.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement:
          "Pollution is the addition of harmful substances or energy to the environment.",
      },
      {
        title: "Air pollution",
        statement:
          "Caused by smoke, fumes and dust; leads to respiratory diseases.",
      },
      {
        title: "Water pollution",
        statement:
          "Caused by sewage, oil and chemicals; spreads water-borne diseases.",
      },
      {
        title: "Soil pollution",
        statement:
          "Caused by plastics, pesticides and dumped waste; lowers crop yields.",
      },
    ],
    workedExample: {
      problem:
        "A family burns charcoal indoors with the windows closed. What type of pollution is this and what health problem may it cause?",
      diagram: pollutionTable,
      steps: [
        "Charcoal smoke enters the air inside the house.",
        "This is air pollution; breathing the smoke causes coughs and lung diseases.",
      ],
      answer:
        "Air pollution; it can cause respiratory problems such as coughs and asthma.",
    },
    commonMistakes: [
      "Saying pollution only comes from factories; households cause much of it",
      "Confusing water pollution with soil pollution",
      "Thinking plastic litter only affects looks; it also blocks drains and harms animals",
      "Believing noise pollution is harmless",
    ],
    realLifeLink:
      "Many Nairobi households use jikos and charcoal; using a well-ventilated stove or LPG reduces air pollution and the risk of respiratory illness.",
    diagrams: [pollutionTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Pollution",
      statement:
        "The introduction of harmful substances or energy into the environment.",
    },
    {
      kind: "property",
      title: "Types of pollution",
      statement: "Air, water, soil and noise pollution.",
    },
  ],
  questions: [
    q1(
      "is8a-poll-01",
      "foundation",
      "What is pollution?",
      mcq(
        [
          "The introduction of harmful substances or energy into the environment",
          "The cleaning of rivers and forests",
          "The planting of trees",
          "The movement of animals from one place to another",
        ],
        0,
      ),
      "The introduction of harmful substances or energy into the environment",
      ["Recall the definition of pollution."],
    ),
    q1(
      "is8a-poll-02",
      "foundation",
      "Which of these is a source of air pollution in many Kenyan homes?",
      mcq(
        [
          "Burning charcoal indoors",
          "Planting maize",
          "Drinking clean water",
          "Using solar lamps",
        ],
        0,
      ),
      "Burning charcoal indoors",
      [
        "Smoke enters the air when fuel is burnt.",
        "Identify the smoke source.",
      ],
      pollutionTable,
    ),
    q1(
      "is8a-poll-03",
      "foundation",
      "Use the table. Which type of pollution is caused by plastic litter and dumped waste?",
      mcq(["Air", "Water", "Soil", "Noise"], 2),
      "Soil",
      ["Plastics and dumped waste stay on the ground.", "Match cause to type."],
      pollutionTable,
    ),
    q1(
      "is8a-poll-04",
      "foundation",
      "Cholera and typhoid are water-borne diseases spread by",
      mcq(["Clean air", "Polluted water", "Loud noise", "Bright light"], 1),
      "Polluted water",
      [
        "They spread through contaminated water.",
        "Recall water pollution effects.",
      ],
    ),
    q1(
      "is8a-poll-05",
      "foundation",
      "Loud music, generators and heavy traffic are sources of which pollution?",
      mcq(["Air", "Water", "Noise", "Soil"], 2),
      "Noise",
      ["They produce unwanted sound.", "Recall noise pollution."],
    ),
    q1(
      "is8a-poll-06",
      "foundation",
      "An oil spill in a harbour is an example of",
      mcq(
        [
          "Air pollution",
          "Water pollution",
          "Noise pollution",
          "Light pollution",
        ],
        1,
      ),
      "Water pollution",
      ["Oil enters the water and harms fish.", "Classify the spill."],
    ),
    q1(
      "is8a-poll-07",
      "foundation",
      "Which health problem is most linked to air pollution from smoke?",
      mcq(
        [
          "Malaria",
          "Asthma and lung diseases",
          "Broken bones",
          "Skin rash only",
        ],
        1,
      ),
      "Asthma and lung diseases",
      ["Smoke irritates the lungs.", "Recall air pollution effects."],
    ),
    q1(
      "is8a-poll-08",
      "foundation",
      "Plastic bottles thrown on the ground mainly pollute",
      mcq(["The air", "The soil", "The noise level", "The sunlight"], 1),
      "The soil",
      ["They remain on the ground and enter drains.", "Classify litter."],
    ),
    q1(
      "is8a-poll-09",
      "foundation",
      "Which of these is NOT a type of pollution?",
      mcq(
        [
          "Air pollution",
          "Water pollution",
          "Soil pollution",
          "Weather pollution",
        ],
        3,
      ),
      "Weather pollution",
      [
        "The main types are air, water, soil and noise.",
        "Eliminate the odd one out.",
      ],
    ),
    q1(
      "is8a-poll-10",
      "foundation",
      "Factory waste poured directly into a river causes",
      mcq(["Cleaner water", "Water pollution", "More fish", "Less noise"], 1),
      "Water pollution",
      ["Waste makes the water harmful.", "Classify the discharge."],
      pollutionTable,
    ),
    q1(
      "is8a-poll-11",
      "foundation",
      "Name one effect of noise pollution on people.",
      text([
        "hearing loss",
        "stress",
        "disturbed sleep",
        "headaches",
        "hearing problems",
        "loss of hearing",
      ]),
      "e.g. hearing loss or stress",
      ["Loud noise harms people over time.", "Give one effect."],
    ),
    q1(
      "is8a-poll-12",
      "foundation",
      "Smoke from vehicles in Nairobi traffic contributes to",
      mcq(
        [
          "Air pollution",
          "Soil pollution",
          "Water pollution",
          "Noise pollution only",
        ],
        0,
      ),
      "Air pollution",
      ["Exhaust fumes enter the air.", "Classify vehicle fumes."],
    ),
    bq({
      key: "is8a-poll-13",
      difficulty: "standard",
      prompt: "State two causes of water pollution in Kenya.",
      answer: text([
        "untreated sewage",
        "oil spills",
        "factory waste",
        "farm chemicals",
        "sewage",
        "industrial waste",
      ]),
      finalAnswer: "e.g. untreated sewage and oil spills",
      steps: [
        [
          "Name any two correct causes.",
          "Sewage, oil spills, factory waste, farm chemicals all pollute water.",
          "B1",
        ],
        [
          "Award a second mark for a second correct cause.",
          "Two marks maximum.",
          "A1",
        ],
      ],
      notes: ["Accept any two reasonable causes."],
    }),
    q1(
      "is8a-poll-14",
      "standard",
      "Use the table. What is the main effect of soil pollution on farming?",
      mcq(
        [
          "Crops grow better",
          "Poor crops and poisoned animals",
          "More rainfall",
          "Cleaner rivers",
        ],
        1,
      ),
      "Poor crops and poisoned animals",
      [
        "Polluted soil lowers yields and harms animals.",
        "Read the effects column.",
      ],
      pollutionTable,
    ),
    q1(
      "is8a-poll-15",
      "standard",
      "Why is burning charcoal indoors with closed windows dangerous?",
      mcq(
        [
          "It causes air pollution inside the house that can damage the lungs",
          "It makes the house colder",
          "It produces nitrogen gas",
          "It has no effect",
        ],
        0,
      ),
      "It causes air pollution inside the house that can damage the lungs",
      ["Smoke stays trapped in the room.", "Reason from air pollution."],
    ),
    q1(
      "is8a-poll-16",
      "standard",
      "Which pairing of pollution type and example is correct?",
      mcq(
        [
          "Air pollution - plastic bags in a river",
          "Water pollution - exhaust fumes from a matatu",
          "Soil pollution - smoke from a burning bush",
          "Water pollution - oil spill in the sea",
        ],
        3,
      ),
      "Water pollution - oil spill in the sea",
      [
        "Oil enters the water, so it is water pollution.",
        "Match each example to its type.",
      ],
    ),
    bq({
      key: "is8a-poll-17",
      difficulty: "standard",
      prompt:
        "Explain how untreated sewage can cause a cholera outbreak in a town.",
      answer: text([
        "sewage carries germs into water sources",
        "people drink contaminated water and get cholera",
        "the germs spread through polluted water",
      ]),
      finalAnswer:
        "Untreated sewage carries germs into water sources; people who drink or use that water catch cholera.",
      steps: [
        [
          "Sewage contains disease-causing germs.",
          "Identify the contaminant.",
          "B1",
        ],
        [
          "The germs enter drinking water and spread cholera to people.",
          "Link to disease spread.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-poll-18",
      "standard",
      "Which is a simple way a household can reduce air pollution?",
      mcq(
        [
          "Burn more charcoal indoors",
          "Use clean fuels such as LPG or biogas with ventilation",
          "Burn plastics indoors",
          "Close all windows always",
        ],
        1,
      ),
      "Use clean fuels such as LPG or biogas with ventilation",
      [
        "Clean fuels and ventilation reduce smoke.",
        "Choose the reduction method.",
      ],
    ),
    q1(
      "is8a-poll-19",
      "standard",
      "Pesticides washed from farms into a river can kill fish because they",
      mcq(
        [
          "Make the water colourful",
          "Poison the water and the organisms living in it",
          "Increase the oxygen supply",
          "Attract more fish",
        ],
        1,
      ),
      "Poison the water and the organisms living in it",
      [
        "Chemicals are harmful to aquatic life.",
        "Reason from water pollution.",
      ],
    ),
    q1(
      "is8a-poll-20",
      "standard",
      "Noise pollution near a school can be reduced by",
      mcq(
        [
          "Turning up the volume",
          "Using generators at night",
          "Turning down loudspeakers and limiting generator use",
          "Playing louder music",
        ],
        2,
      ),
      "Turning down loudspeakers and limiting generator use",
      [
        "Lower sound levels reduce noise pollution.",
        "Choose the reduction measure.",
      ],
    ),
    q1(
      "is8a-poll-21",
      "standard",
      "E-waste such as old phones and batteries contains chemicals that can pollute",
      mcq(
        [
          "Only the air",
          "Soil and water when dumped",
          "Only the noise level",
          "Nothing",
        ],
        1,
      ),
      "Soil and water when dumped",
      ["Dumped chemicals leach into soil and water.", "Classify e-waste harm."],
    ),
    bq({
      key: "is8a-poll-22",
      difficulty: "advanced",
      prompt:
        "A factory discharges hot, chemical waste directly into a river used for drinking. Explain two ways this endangers the people and wildlife downstream.",
      answer: text([
        "chemicals poison the water and cause disease",
        "hot water reduces oxygen so fish die",
        "people drinking the water get sick",
      ]),
      finalAnswer:
        "The chemicals poison the water and cause disease in people; the heat reduces oxygen so fish die.",
      steps: [
        [
          "Chemical waste makes the water poisonous and spreads disease to people who drink it.",
          "First danger.",
          "B1",
        ],
        [
          "Hot waste lowers dissolved oxygen, killing fish, and toxins accumulate in the food chain.",
          "Second danger.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid dangers."],
    }),
    q1(
      "is8a-poll-23",
      "advanced",
      "Which statement best describes how air pollution can spread beyond one town?",
      mcq(
        [
          "Smoke stays exactly where it is made",
          "Wind can carry smoke and fumes to other areas",
          "Pollution cannot move at all",
          "Only water carries pollution",
        ],
        1,
      ),
      "Wind can carry smoke and fumes to other areas",
      ["Air moves, so pollutants travel.", "Reason about spread."],
    ),
    q1(
      "is8a-poll-24",
      "advanced",
      "Deforestation contributes to soil pollution indirectly because",
      mcq(
        [
          "Tree roots hold the soil; without them rain washes soil into rivers",
          "Trees produce chemicals",
          "Forests create plastic",
          "It has no link to soil",
        ],
        0,
      ),
      "Tree roots hold the soil; without them rain washes soil into rivers",
      [
        "Eroded soil silts up rivers and damages them.",
        "Link deforestation to soil loss.",
      ],
    ),
    bq({
      key: "is8a-poll-25",
      difficulty: "advanced",
      prompt:
        "Suggest three practical measures a community can take to reduce pollution.",
      answer: text([
        "use clean fuels",
        "plant trees",
        "treat sewage",
        "avoid littering",
        "control noise",
        "recycle waste",
      ]),
      finalAnswer:
        "e.g. use clean fuels, plant trees, treat sewage, avoid littering, control noise.",
      steps: [
        [
          "Give any three correct measures.",
          "Clean fuels, tree planting, sewage treatment, no littering, noise control, recycling.",
          "B1",
        ],
        [
          "Award marks for further correct measures up to three.",
          "Three marks maximum.",
          "A1",
        ],
      ],
      notes: ["Any three reasonable measures score."],
    }),
    q1(
      "is8a-poll-26",
      "advanced",
      "A river near a town is choked with plastic waste. Which two effects are most likely?",
      mcq(
        [
          "Blocked drains causing floods and dead fish",
          "More fish and cleaner water",
          "Increased rainfall",
          "No effect on people",
        ],
        0,
      ),
      "Blocked drains causing floods and dead fish",
      [
        "Plastics block water flow and harm aquatic life.",
        "Reason about plastic pollution.",
      ],
    ),
    q1(
      "is8a-poll-27",
      "advanced",
      "Why is indoor air pollution from cooking smoke especially dangerous for children?",
      mcq(
        [
          "Children's lungs are still developing and they breathe faster",
          "Children are immune to smoke",
          "Children spend less time indoors",
          "Smoke does not affect children",
        ],
        0,
      ),
      "Children's lungs are still developing and they breathe faster",
      ["Developing lungs are more vulnerable.", "Reason about susceptibility."],
    ),
    bq({
      key: "is8a-poll-28",
      difficulty: "advanced",
      prompt:
        "A school wants to reduce pollution around its compound. Suggest two measures it could take and explain how each helps.",
      answer: text([
        "plant trees to absorb dust and give clean air",
        "set up bins to stop litter",
        "use LPG or biogas instead of charcoal",
        "control noise from generators",
      ]),
      finalAnswer:
        "e.g. plant trees to absorb dust and use clean cooking fuel to cut smoke.",
      steps: [
        [
          "Suggest a measure such as planting trees or using clean fuel.",
          "First measure.",
          "B1",
        ],
        [
          "Explain how it reduces a type of pollution.",
          "Trees trap dust; clean fuel reduces smoke.",
          "A1",
        ],
        [
          "Suggest a second measure with its explanation.",
          "Bins stop litter; noise control reduces noise.",
          "A1",
        ],
      ],
      notes: ["Accept any two sensible measures with explanations."],
    }),
    q1(
      "is8a-poll-29",
      "advanced",
      "Oil spills harm birds and sea mammals mainly by",
      mcq(
        [
          "Coating their feathers or fur so they cannot fly or stay warm",
          "Making the water sweeter",
          "Increasing the fish supply",
          "Cooling the sea",
        ],
        0,
      ),
      "Coating their feathers or fur so they cannot fly or stay warm",
      [
        "Oil destroys insulation and waterproofing.",
        "Reason about oil spill harm.",
      ],
    ),
    q1(
      "is8a-poll-30",
      "advanced",
      "Which pollutant is most likely to cause smog in a busy town?",
      mcq(
        [
          "Vehicle exhaust fumes and smoke mixing with dust",
          "Clean rain water",
          "Soil from gardens",
          "Bird droppings",
        ],
        0,
      ),
      "Vehicle exhaust fumes and smoke mixing with dust",
      [
        "Smoke plus dust in still air forms smog.",
        "Identify the smog ingredients.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2b. Conservation of natural resources                               */
/* ------------------------------------------------------------------ */

const conservation = makeConcept({
  slug: "conservation-of-natural-resources",
  title: "Conservation of natural resources",
  summary:
    "Explain why natural resources must be conserved and describe methods of conserving forests, soil, water and wildlife.",
  lesson: {
    objectives: [
      "Define conservation and explain why it is necessary",
      "Describe methods of conserving forests, soil, water and wildlife",
      "Explain the role of environmental impact assessment",
    ],
    explanation: [
      "Natural resources such as forests, soil, water and wildlife are limited and many cannot be replaced quickly. Conservation means using these resources wisely so that they are not destroyed or used up, and so that future generations can still benefit from them. Kenya has many resources, but they are under pressure from population growth, farming, logging and pollution.",
      "Forests are conserved by planting trees (Kenya marks tree planting every year), controlling felling, protecting indigenous trees and creating reserves. Soil is conserved by contour ploughing, terracing, cover crops, mulching and agroforestry, which stop rain from washing the topsoil away. Water is conserved by building dams, harvesting rainwater, fixing leaking pipes and avoiding waste. Wildlife is conserved through national parks and game reserves such as Amboseli, Maasai Mara and Kakamega Forest, and by banning illegal hunting.",
      "Before a big project such as a factory, dam or quarry starts, an environmental impact assessment (EIA) is carried out. Scientists study the area, predict the harm the project may cause to people and the environment, and recommend ways to reduce that harm. The project goes ahead only if the damage is acceptable.",
    ],
    keyFacts: [
      {
        title: "Conservation",
        statement:
          "Using natural resources wisely so they are not destroyed or used up.",
      },
      {
        title: "Soil methods",
        statement:
          "Contour ploughing, terracing, cover crops and mulching reduce soil erosion.",
      },
      {
        title: "Protected areas",
        statement:
          "National parks and game reserves protect wildlife, e.g. Amboseli and Maasai Mara.",
      },
      {
        title: "EIA",
        statement:
          "An environmental impact assessment predicts and reduces harm before a project starts.",
      },
    ],
    workedExample: {
      problem:
        "A farmer on a steep hillside notices his soil is washing away. Suggest two soil conservation methods and explain how they help.",
      diagram: conservationTable,
      steps: [
        "Terracing or contour ploughing slows rainwater as it runs down the slope.",
        "Cover crops or mulching protect the soil surface from the impact of rain.",
      ],
      answer:
        "Terracing/contour ploughing and cover crops or mulching reduce soil erosion.",
    },
    commonMistakes: [
      "Thinking conservation means never using resources at all",
      "Saying dams only provide water; they also generate electricity and control floods",
      "Confusing a game reserve with a national park",
      "Thinking an EIA happens after the project is finished",
    ],
    realLifeLink:
      "Kenyan schools mark tree planting day, and communities in dry areas harvest rainwater in tanks because water is a limited resource.",
    diagrams: [conservationTable, deforestationFlow, eiaFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Conservation",
      statement:
        "The wise use of natural resources so they are not exhausted or destroyed.",
    },
    {
      kind: "principle",
      title: "Soil conservation",
      statement:
        "Methods such as terracing, contour ploughing and cover crops prevent soil erosion.",
    },
    {
      kind: "definition",
      title: "Environmental impact assessment",
      statement:
        "A study that predicts the effects of a project on the environment before it is built.",
    },
  ],
  questions: [
    q1(
      "is8a-cons-01",
      "foundation",
      "What does conservation of natural resources mean?",
      mcq(
        [
          "Using resources wisely so they are not destroyed or used up",
          "Using resources as fast as possible",
          "Never using any resources",
          "Selling all resources to other countries",
        ],
        0,
      ),
      "Using resources wisely so they are not destroyed or used up",
      ["Conservation means sustainable use.", "Recall the definition."],
    ),
    q1(
      "is8a-cons-02",
      "foundation",
      "Which of these is a soil conservation method?",
      mcq(
        ["Contour ploughing", "Burning bushes", "Dumping waste", "Overgrazing"],
        0,
      ),
      "Contour ploughing",
      ["It slows rainwater running downhill.", "Identify the soil method."],
      conservationTable,
    ),
    q1(
      "is8a-cons-03",
      "foundation",
      "Use the table. Which method helps conserve water?",
      mcq(["Terracing", "Rainwater harvesting", "Hunting", "Quarrying"], 1),
      "Rainwater harvesting",
      ["It collects rain for later use.", "Match method to resource."],
      conservationTable,
    ),
    q1(
      "is8a-cons-04",
      "foundation",
      "Amboseli and Maasai Mara are examples of",
      mcq(["Factories", "National parks", "Water towers", "Farms"], 1),
      "National parks",
      ["They protect wildlife.", "Recall protected areas."],
    ),
    q1(
      "is8a-cons-05",
      "foundation",
      "Why should forests be conserved?",
      mcq(
        [
          "They provide timber, medicines, rainfall and homes for animals",
          "They have no value",
          "They only take up space",
          "They cause floods",
        ],
        0,
      ),
      "They provide timber, medicines, rainfall and homes for animals",
      ["Forests give many benefits.", "Recall forest values."],
      deforestationFlow,
    ),
    q1(
      "is8a-cons-06",
      "foundation",
      "Terracing is used on steep hills mainly to",
      mcq(
        [
          "Stop soil erosion",
          "Make the land flat for cars",
          "Grow only one crop",
          "Store water for fish",
        ],
        0,
      ),
      "Stop soil erosion",
      ["Steps on the slope slow rainwater.", "Recall terracing purpose."],
    ),
    q1(
      "is8a-cons-07",
      "foundation",
      "An environmental impact assessment is carried out",
      mcq(
        [
          "Before a big project starts",
          "After a project is finished",
          "Only in schools",
          "Once a year by students",
        ],
        0,
      ),
      "Before a big project starts",
      ["It predicts harm before building.", "Recall EIA timing."],
      eiaFlow,
    ),
    q1(
      "is8a-cons-08",
      "foundation",
      "Which is a way to conserve wildlife?",
      mcq(
        [
          "Illegal hunting",
          "Creating national parks and game reserves",
          "Selling animals as pets",
          "Setting forest fires",
        ],
        1,
      ),
      "Creating national parks and game reserves",
      ["Protected areas keep animals safe.", "Identify wildlife conservation."],
    ),
    q1(
      "is8a-cons-09",
      "foundation",
      "Rainwater harvesting means",
      mcq(
        [
          "Collecting rainwater for later use",
          "Drinking rain directly from clouds",
          "Building more dams only",
          "Wasting water",
        ],
        0,
      ),
      "Collecting rainwater for later use",
      ["Tanks and pans store rain.", "Recall water conservation."],
    ),
    q1(
      "is8a-cons-10",
      "foundation",
      "Cover crops and mulching conserve soil by",
      mcq(
        [
          "Protecting the soil surface from rain and sun",
          "Removing all plants",
          "Adding more chemicals",
          "Ploughing deeper every day",
        ],
        0,
      ),
      "Protecting the soil surface from rain and sun",
      ["They shield the soil from erosion.", "Recall soil protection."],
      conservationTable,
    ),
    q1(
      "is8a-cons-11",
      "foundation",
      "Why is it wrong to say conservation means we should never use forests?",
      mcq(
        [
          "Resources can be used sustainably if replaced or managed",
          "It is not wrong; forests must never be used",
          "Forests are infinite",
          "Conservation is only about water",
        ],
        0,
      ),
      "Resources can be used sustainably if replaced or managed",
      ["Conservation allows wise, sustainable use.", "Clarify the meaning."],
    ),
    q1(
      "is8a-cons-12",
      "foundation",
      "Agroforestry means",
      mcq(
        [
          "Growing trees together with crops on the same land",
          "Growing only trees",
          "Keeping animals in forests",
          "Selling forest products",
        ],
        0,
      ),
      "Growing trees together with crops on the same land",
      ["Trees and crops share the land.", "Recall agroforestry."],
      conservationTable,
    ),
    bq({
      key: "is8a-cons-13",
      difficulty: "standard",
      prompt: "State two effects of deforestation.",
      answer: text([
        "soil erosion",
        "loss of habitat for animals",
        "reduced rainfall",
        "rivers silted up",
        "floods",
        "loss of timber and medicines",
      ]),
      finalAnswer: "e.g. soil erosion and loss of animal habitat",
      steps: [
        [
          "Name any two correct effects.",
          "Erosion, habitat loss, less rainfall, silted rivers, floods.",
          "B1",
        ],
        [
          "Award a second mark for a second correct effect.",
          "Two marks maximum.",
          "A1",
        ],
      ],
      notes: ["Accept any two reasonable effects."],
      diagram: deforestationFlow,
    }),
    q1(
      "is8a-cons-14",
      "standard",
      "Use the flow chart. Which step shows how deforestation leads to silted rivers?",
      mcq(
        [
          "Rain hits bare soil and washes the topsoil into rivers",
          "Trees are planted",
          "Animals migrate",
          "Dams are built",
        ],
        0,
      ),
      "Rain hits bare soil and washes the topsoil into rivers",
      ["Exposed soil erodes into rivers.", "Follow the chain of effects."],
      deforestationFlow,
    ),
    q1(
      "is8a-cons-15",
      "standard",
      "A community wants to protect its forest. Which action helps most?",
      mcq(
        [
          "Planting new trees and controlling felling",
          "Cutting all trees for charcoal",
          "Allowing free grazing",
          "Burning the forest for farming",
        ],
        0,
      ),
      "Planting new trees and controlling felling",
      [
        "Replacement and control conserve forests.",
        "Choose the conservation action.",
      ],
    ),
    q1(
      "is8a-cons-16",
      "standard",
      "Use the EIA flow chart. What happens at the step marked Predict the impacts?",
      mcq(
        [
          "Scientists predict how the project will harm people and the environment",
          "The project is built immediately",
          "The area is replanted",
          "Animals are moved abroad",
        ],
        0,
      ),
      "Scientists predict how the project will harm people and the environment",
      ["EIA predicts harm before building.", "Match the step."],
      eiaFlow,
    ),
    bq({
      key: "is8a-cons-17",
      difficulty: "standard",
      prompt: "Give two reasons why water should be conserved in Kenya.",
      answer: text([
        "water is limited especially in dry areas",
        "it is needed for drinking farming and industry",
        "droughts reduce supply",
        "wasted water raises bills",
      ]),
      finalAnswer:
        "Water is limited, especially in dry areas, and is needed for drinking, farming and industry.",
      steps: [
        [
          "Water is a limited resource, especially in arid and semi-arid areas.",
          "First reason.",
          "B1",
        ],
        [
          "It is essential for drinking, cooking, farming, industry and hygiene.",
          "Second reason.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-cons-18",
      "standard",
      "Which pair matches a resource with a correct conservation method?",
      mcq(
        [
          "Soil - terracing",
          "Water - hunting",
          "Wildlife - dumping waste",
          "Forest - overgrazing",
        ],
        0,
      ),
      "Soil - terracing",
      ["Terracing prevents soil erosion.", "Match resource to method."],
      conservationTable,
    ),
    q1(
      "is8a-cons-19",
      "standard",
      "National parks such as Kakamega Forest mainly protect",
      mcq(
        [
          "Factories",
          "Biodiversity and endangered species",
          "Water towers",
          "Roads",
        ],
        1,
      ),
      "Biodiversity and endangered species",
      ["Parks keep many species safe.", "Recall park purpose."],
    ),
    q1(
      "is8a-cons-20",
      "standard",
      "Why do dams help conserve water?",
      mcq(
        [
          "They store water for use in dry seasons and generate electricity",
          "They waste water",
          "They only provide fish",
          "They cause droughts",
        ],
        0,
      ),
      "They store water for use in dry seasons and generate electricity",
      ["Dams store and release water.", "Recall dam benefits."],
    ),
    q1(
      "is8a-cons-21",
      "standard",
      "Illegal hunting of elephants and rhinos is stopped mainly by",
      mcq(
        [
          "Protected areas and laws banning hunting",
          "Selling more ivory",
          "Opening more farms",
          "Ignoring the animals",
        ],
        0,
      ),
      "Protected areas and laws banning hunting",
      [
        "Laws and parks protect endangered animals.",
        "Recall wildlife protection.",
      ],
    ),
    bq({
      key: "is8a-cons-22",
      difficulty: "advanced",
      prompt:
        "Explain why a balance must be struck between using natural resources and conserving them, using one example.",
      answer: text([
        "resources are needed for development",
        "but overuse destroys them for the future",
        "sustainable use meets both needs",
      ]),
      finalAnswer:
        "Resources like timber are needed, but if overused they are destroyed; sustainable use (e.g. controlled felling plus replanting) meets present and future needs.",
      steps: [
        [
          "Resources such as timber, water and soil are needed for development and survival.",
          "State the need for use.",
          "B1",
        ],
        [
          "Overuse destroys them; sustainable use such as controlled felling and replanting meets both present and future needs.",
          "Give the balanced example.",
          "A1",
        ],
      ],
    }),
    q1(
      "is8a-cons-23",
      "advanced",
      "Use the deforestation flow chart. Explain how cutting trees can reduce rainfall in an area.",
      mcq(
        [
          "Trees lose water by transpiration; fewer trees mean less water vapour and less rain",
          "Trees block the rain",
          "Forests create clouds from nothing",
          "Rain only falls on forests",
        ],
        0,
      ),
      "Trees lose water by transpiration; fewer trees mean less water vapour and less rain",
      [
        "Transpiration feeds cloud formation.",
        "Reason through the water cycle.",
      ],
      deforestationFlow,
    ),
    q1(
      "is8a-cons-24",
      "advanced",
      "A company wants to build a quarry near a village. What should happen before construction begins?",
      mcq(
        [
          "An environmental impact assessment to predict and reduce harm",
          "Nothing; build immediately",
          "The village must move without warning",
          "Only an economic study",
        ],
        0,
      ),
      "An environmental impact assessment to predict and reduce harm",
      ["EIA protects people and environment.", "Recall EIA purpose."],
      eiaFlow,
    ),
    bq({
      key: "is8a-cons-25",
      difficulty: "advanced",
      prompt:
        "Compare a national park with a game reserve. (Consider their purpose.)",
      answer: text([
        "both protect wildlife",
        "a national park protects all species and habitat more strictly",
        "a game reserve allows some controlled use such as tourism or hunting in some cases",
      ]),
      finalAnswer:
        "Both protect wildlife; national parks protect all species and habitats more strictly, while game reserves may allow controlled use.",
      steps: [
        [
          "Both are protected areas for wildlife.",
          "State the similarity.",
          "B1",
        ],
        [
          "A national park protects the whole ecosystem and all species strictly; a game reserve may allow controlled activities such as tourism or licensed hunting.",
          "State the difference.",
          "A1",
        ],
      ],
      notes: [
        "Accept answers noting both protect wildlife with differences in strictness.",
      ],
    }),
    q1(
      "is8a-cons-26",
      "advanced",
      "Why is agroforestry better for soil conservation than growing crops alone?",
      mcq(
        [
          "Tree roots hold the soil and leaf litter returns nutrients",
          "Trees compete with crops for no reason",
          "Trees make the soil harder",
          "It uses more chemicals",
        ],
        0,
      ),
      "Tree roots hold the soil and leaf litter returns nutrients",
      ["Trees protect and enrich the soil.", "Reason about agroforestry."],
    ),
    q1(
      "is8a-cons-27",
      "advanced",
      "Use the conservation table. Which method best conserves both soil and trees at the same time?",
      mcq(
        [
          "Agroforestry and terracing together",
          "Burning bushes",
          "Dumping waste",
          "Overgrazing",
        ],
        0,
      ),
      "Agroforestry and terracing together",
      [
        "Both methods protect soil while keeping trees.",
        "Match methods to resources.",
      ],
      conservationTable,
    ),
    bq({
      key: "is8a-cons-28",
      difficulty: "advanced",
      prompt:
        "A proposed hotel is to be built on a beach used by turtles to nest. Describe the steps an EIA would follow.",
      answer: text([
        "study the area including turtles and beach",
        "predict impacts such as loss of nesting sites",
        "recommend measures or reject the project",
      ]),
      finalAnswer:
        "Study the area and predict the impact on turtles; recommend measures to reduce harm before deciding.",
      steps: [
        [
          "Scientists study the area, including wildlife such as nesting turtles.",
          "Step one: study.",
          "B1",
        ],
        [
          "They predict impacts such as loss of nesting sites and recommend measures, then decide whether the project may proceed.",
          "Steps two to four.",
          "A1",
        ],
      ],
      diagram: eiaFlow,
    }),
    q1(
      "is8a-cons-29",
      "advanced",
      "Mulching helps conserve soil mainly by",
      mcq(
        [
          "Covering the soil so rain does not splash it away and moisture is kept",
          "Making the soil dry faster",
          "Removing all nutrients",
          "Attracting pests",
        ],
        0,
      ),
      "Covering the soil so rain does not splash it away and moisture is kept",
      ["A cover protects the soil surface.", "Recall mulching purpose."],
    ),
    q1(
      "is8a-cons-30",
      "advanced",
      "Which statement about sustainable development is correct?",
      mcq(
        [
          "Meeting today's needs without compromising the ability of future generations to meet theirs",
          "Using all resources today with no thought for tomorrow",
          "Only building factories",
          "Never developing any land",
        ],
        0,
      ),
      "Meeting today's needs without compromising the ability of future generations to meet theirs",
      [
        "Sustainable development balances use and conservation.",
        "Recall the definition.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const integratedScience8ExpandA: StrandSeed = {
  slug: "ecosystems-and-environmental-conservation",
  title: "Ecosystems and Environmental Conservation",
  subStrands: [
    {
      slug: "ecosystems",
      title: "Ecosystems",
      description:
        "Producers, consumers and decomposers, food chains and webs, energy flow, nutrient cycles and the role of decomposers.",
      concepts: [foodChains, ecosystems],
    },
    {
      slug: "human-impact-and-conservation",
      title: "Human impact and conservation",
      description:
        "Types of pollution and their effects, and methods of conserving forests, soil, water and wildlife including environmental impact assessment.",
      concepts: [pollution, conservation],
    },
  ],
};
