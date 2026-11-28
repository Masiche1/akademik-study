import type { StrandSeed } from "../../types.ts";
import {
  bq,
  foodWeb,
  flow,
  IMG,
  img,
  makeConcept,
  mcq,
  num,
  q1,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 6 Science and Technology, Strand: Ecosystems and Nutrition.
 * Sub-strands: feeding relationships (food chains and food webs); nutrition
 * (nutrients, balanced diet and food hygiene). */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const savannaChain = foodWeb(
  [
    ["grass", "Grass", 0, 0.12, "leaf"],
    ["grasshopper", "Grasshopper", 1, 0.45, "bug"],
    ["lizard", "Lizard", 2, 0.72, "bug"],
    ["hawk", "Hawk", 3, 0.93, "bird"],
  ],
  ["grass>grasshopper", "grasshopper>lizard", "lizard>hawk"],
  "Arrows point from the food to the animal that eats it.",
);

const savannaWeb = foodWeb(
  [
    ["grass", "Grass", 0, 0.08, "leaf"],
    ["maize", "Maize", 0, 0.3, "wheat"],
    ["grasshopper", "Grasshopper", 1, 0.18, "bug"],
    ["rabbit", "Rabbit", 1, 0.42, "rabbit"],
    ["mouse", "Mouse", 1, 0.68, "rat"],
    ["lizard", "Lizard", 2, 0.25, "bug"],
    ["snake", "Snake", 2, 0.5, "worm"],
    ["hawk", "Hawk", 3, 0.5, "bird"],
  ],
  [
    "grass>grasshopper",
    "grass>rabbit",
    "grass>mouse",
    "maize>grasshopper",
    "grasshopper>lizard",
    "grasshopper>hawk",
    "rabbit>hawk",
    "mouse>snake",
    "lizard>hawk",
    "snake>hawk",
  ],
  "A food web: many food chains linked together.",
);

const chainRolesTable = table(
  ["Feeding group", "Gets food by", "Examples"],
  [
    ["Producers", "Making food using sunlight", "Grass, maize, trees"],
    ["Herbivores", "Eating plants", "Grasshopper, rabbit, zebra"],
    ["Carnivores", "Eating other animals", "Lizard, hawk, lion"],
    ["Decomposers", "Breaking down dead matter", "Bacteria, fungi, earthworms"],
  ],
  "Who eats whom",
);

const nutrientTable = (missing: boolean) =>
  table(
    ["Nutrient", "Main job", "Food sources"],
    [
      ["Carbohydrates", "Give quick energy", "Ugali, rice, sugar, maize"],
      ["Proteins", "Build and repair the body", "Beans, meat, milk, eggs"],
      ["Fats", "Store energy", "Cooking oil, milk, avocado"],
      ["Vitamins", missing ? "?" : "Protect the body", "Fruits and vegetables"],
      ["Minerals", "Keep bones and blood healthy", "Milk, leafy vegetables"],
      [
        "Roughage",
        "Helps food move through the gut",
        "Vegetables, whole grains",
      ],
    ],
    "Nutrients in food",
  );

const foodGroupsTable = table(
  ["Food group", "Main job", "Examples"],
  [
    ["Energy-giving", "Give energy for work and play", "Ugali, rice, bananas"],
    ["Body-building", "Grow and repair the body", "Beans, meat, milk, eggs"],
    ["Protective", "Fight germs and keep us healthy", "Fruits and vegetables"],
  ],
  "Food groups in a balanced diet",
);

const hygieneFlow = flow(
  "Safe food handling at home",
  [
    [
      "Wash hands",
      "Wash hands with soap and clean water before touching food and after using the latrine.",
      "hand",
    ],
    [
      "Wash the food",
      "Wash fruits and vegetables under clean running water to remove dirt and germs.",
      "droplet",
    ],
    [
      "Cook thoroughly",
      "Cook meat, fish, milk and eggs well so that harmful germs are killed.",
      "flame",
    ],
    [
      "Cover the food",
      "Keep cooked food covered so that flies and dust cannot land on it.",
      "box",
    ],
    [
      "Store safely",
      "Put leftovers in the fridge or a cool, clean place and reheat before eating.",
      "recycle",
    ],
  ],
  {
    caption:
      "Clean hands, clean food, cooked food and clean storage keep germs away.",
  },
);

/* ------------------------------------------------------------------ */
/* 1. Food chains                                                     */
/* ------------------------------------------------------------------ */

const foodChains = makeConcept({
  slug: "g6-food-chains",
  title: "Food chains",
  summary:
    "Describe what a food chain is, identify producers, consumers and decomposers, and read chains written with arrows.",
  lesson: {
    objectives: [
      "Define a food chain",
      "Identify producers, herbivores, carnivores and decomposers",
      "Read and write a food chain using arrows",
      "Explain how energy flows through a chain",
    ],
    explanation: [
      "A food chain shows what eats what in a feeding relationship. It starts with a plant, which makes its own food using sunlight. The plant is called a producer. The animal that eats the plant is a consumer. A chain can have several consumers, ending with the top predator, the animal that nothing else in the chain eats.",
      "Arrows in a food chain point from the food to the animal that eats it. For example, grass > grasshopper > lizard > hawk means the grasshopper eats the grass, the lizard eats the grasshopper and the hawk eats the lizard. Energy flows along the same direction.",
      "Only a small part of the energy, about one tenth, passes from one feeding level to the next. Most of the energy is used by the animal for movement, warmth and other life processes, and the rest is lost as heat. This is why food chains usually have only three or four levels.",
      "Decomposers such as bacteria, fungi and earthworms break down dead plants and animals. They return nutrients to the soil so that producers can grow again. Decomposers complete the recycling of matter in nature.",
    ],
    keyFacts: [
      {
        title: "Food chain",
        statement:
          "A sequence showing what eats what, with energy flowing from food to feeder.",
      },
      {
        title: "Producer",
        statement: "A plant that makes its own food using sunlight.",
      },
      {
        title: "Energy",
        statement: "Only about one tenth passes to the next feeding level.",
      },
      {
        title: "Decomposers",
        statement: "Bacteria, fungi and worms that break down dead matter.",
      },
    ],
    workedExample: {
      problem:
        "Write a food chain for maize, a weevil, a mouse and a snake, and say what the arrows mean.",
      diagram: savannaChain,
      steps: [
        "Maize is a plant, so it is the producer and comes first.",
        "The weevil eats maize, the mouse eats the weevil and the snake eats the mouse.",
        "Maize > weevil > mouse > snake. Each arrow points from food to the eater.",
      ],
      answer:
        "Maize > weevil > mouse > snake; arrows show the direction of energy flow.",
    },
    commonMistakes: [
      "Writing arrows backwards, from predator to prey",
      "Starting a chain with an animal instead of a plant",
      "Thinking all the energy passes to the next level; only about one tenth does",
      "Forgetting that decomposers are living things too",
    ],
    realLifeLink:
      "In Kenyan farms, maize > weevil > mouse > snake shows why farmers control weevils: fewer weevils means less damage, but also fewer mice and snakes.",
    diagrams: [savannaChain, chainRolesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Food chain",
      statement:
        "A food chain is a sequence of feeding relationships showing how energy passes from one living thing to another.",
    },
    {
      kind: "principle",
      title: "Energy transfer",
      statement:
        "Only about one tenth of the energy at one feeding level is passed to the next.",
    },
    {
      kind: "definition",
      title: "Producer",
      statement:
        "A producer is a green plant that makes its own food using sunlight, water and carbon dioxide.",
    },
  ],
  questions: [
    q1(
      "st6a-chain-01",
      "foundation",
      "Which organism is a producer?",
      mcq(["Maize plant", "Lion", "Earthworm", "Mushroom"], 0),
      "Maize plant",
      [
        "A producer makes its own food using sunlight.",
        "Only the maize plant does this.",
      ],
    ),
    q1(
      "st6a-chain-02",
      "foundation",
      "In a food chain, arrows point:",
      mcq(
        [
          "From the feeder to the food",
          "From the food to the feeder",
          "From the sun to the moon",
          "In both directions equally",
        ],
        1,
      ),
      "From the food to the feeder",
      [
        "Arrows show the direction of energy flow.",
        "Energy moves to the animal that eats.",
      ],
    ),
    q1(
      "st6a-chain-03",
      "foundation",
      "What does a food chain show?",
      mcq(
        [
          "How animals sleep",
          "What eats what and how energy flows",
          "Where animals live",
          "How fast animals grow",
        ],
        1,
      ),
      "What eats what and how energy flows",
      [
        "A food chain shows feeding relationships.",
        "Energy flows from food to feeder.",
      ],
    ),
    q1(
      "st6a-chain-04",
      "foundation",
      "What is the name for a plant that makes its own food?",
      text(["producer", "producers", "a producer", "the producer"]),
      "Producer",
      ["Plants that make their own food are producers.", "Recall the term."],
    ),
    q1(
      "st6a-chain-05",
      "foundation",
      "In the chain grass > grasshopper > frog > snake, which animal is a herbivore?",
      mcq(["Grass", "Grasshopper", "Frog", "Snake"], 1),
      "Grasshopper",
      ["A herbivore eats plants only.", "The grasshopper eats grass."],
    ),
    q1(
      "st6a-chain-06",
      "foundation",
      "Which animal in a food chain is the top predator?",
      mcq(
        [
          "The plant at the start",
          "The animal eaten by the most others",
          "The animal that eats the most others",
          "The smallest animal",
        ],
        2,
      ),
      "The animal that eats the most others",
      [
        "The top predator is at the end of the chain.",
        "Nothing else in the chain eats it.",
      ],
    ),
    q1(
      "st6a-chain-07",
      "foundation",
      "What is the job of decomposers such as bacteria and earthworms?",
      text([
        "break down dead matter",
        "break down dead things",
        "decompose dead matter",
        "decay dead matter",
      ]),
      "Break down dead matter",
      [
        "Decomposers feed on dead plants and animals.",
        "They return nutrients to the soil.",
      ],
    ),
    q1(
      "st6a-chain-08",
      "foundation",
      "Which of these organisms makes its own food using sunlight?",
      mcq(["Zebra", "Maize", "Hyena", "Fungus"], 1),
      "Maize",
      ["Only green plants make their own food.", "Maize is a plant."],
    ),
    q1(
      "st6a-chain-09",
      "foundation",
      "Which food chain is written in the correct order?",
      mcq(
        [
          "Maize > weevil > mouse > snake",
          "Snake > mouse > weevil > maize",
          "Mouse > maize > snake > weevil",
          "Weevil > snake > maize > mouse",
        ],
        0,
      ),
      "Maize > weevil > mouse > snake",
      [
        "Chains start with a plant, then the eater of each food.",
        "Weevil eats maize, mouse eats weevil, snake eats mouse.",
      ],
    ),
    q1(
      "st6a-chain-10",
      "foundation",
      "The energy in almost every food chain comes originally from:",
      mcq(["Soil", "Water", "The sun", "Air"], 2),
      "The sun",
      [
        "Plants trap energy from sunlight.",
        "All chains depend on producers, which need sunlight.",
      ],
    ),
    q1(
      "st6a-chain-11",
      "foundation",
      "Which organism in a food chain is NOT a consumer?",
      mcq(["Grasshopper", "Frog", "Grass", "Hawk"], 2),
      "Grass",
      [
        "Consumers eat other living things.",
        "Grass is a producer that makes its own food.",
      ],
    ),
    q1(
      "st6a-chain-12",
      "foundation",
      "A carnivore is an animal that:",
      mcq(
        [
          "Eats only plants",
          "Eats both plants and animals",
          "Eats other animals",
          "Breaks down dead matter",
        ],
        2,
      ),
      "Eats other animals",
      ["Carnivores eat flesh.", "Examples are lions, hawks and snakes."],
    ),
    q1(
      "st6a-chain-13",
      "standard",
      "Name the producer in the chain: grass > rabbit > fox.",
      text(["grass", "the grass", "grass plant"]),
      "Grass",
      [
        "The producer is the plant that starts the chain.",
        "Grass makes its own food.",
      ],
    ),
    bq({
      key: "st6a-chain-14",
      difficulty: "standard",
      prompt:
        "Write a food chain using these organisms in the correct order: maize, weevil, snake, mouse.",
      answer: text([
        "maize > weevil > mouse > snake",
        "maize>weevil>mouse>snake",
        "maize, weevil, mouse, snake",
      ]),
      finalAnswer: "Maize > weevil > mouse > snake",
      steps: [
        [
          "Maize is a plant, so it is the producer and comes first.",
          "A chain always starts with a producer.",
          "B1",
        ],
        [
          "The weevil eats maize, the mouse eats the weevil and the snake eats the mouse.",
          "Each arrow points from the food to the animal that eats it.",
          "A1",
        ],
      ],
      notes: ["Accept arrows drawn as >, -> or commas."],
    }),
    q1(
      "st6a-chain-15",
      "standard",
      "If all the grass in an area died, what would happen to the grasshoppers and the hawks?",
      mcq(
        [
          "Nothing would change",
          "Grasshoppers would have no food and hawks would lose prey",
          "Only the hawks would be affected",
          "The hawks would grow more grass",
        ],
        1,
      ),
      "Grasshoppers would have no food and hawks would lose prey",
      [
        "The whole chain depends on the producer.",
        "Without grass the chain collapses.",
      ],
    ),
    q1(
      "st6a-chain-16",
      "standard",
      "Most of the energy at each feeding level is lost because it is:",
      mcq(
        [
          "Stored in the soil",
          "Used for life processes and lost as heat",
          "Sent back to the sun",
          "Kept by the plants",
        ],
        1,
      ),
      "Used for life processes and lost as heat",
      [
        "Animals use energy for movement, warmth and growth.",
        "Only a small part passes on as food.",
      ],
    ),
    bq({
      key: "st6a-chain-17",
      difficulty: "standard",
      prompt:
        "Name two consumers in the chain: grass > grasshopper > lizard > hawk.",
      answer: text([
        "grasshopper and lizard",
        "grasshopper, lizard",
        "lizard and hawk",
        "grasshopper and hawk",
      ]),
      finalAnswer: "e.g. Grasshopper and lizard",
      steps: [
        [
          "Consumers are animals that eat other living things.",
          "Identify them in the chain.",
          "B1",
        ],
        [
          "Any two of grasshopper, lizard and hawk.",
          "Award 1 mark per correct consumer, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct consumers."],
    }),
    q1(
      "st6a-chain-18",
      "standard",
      "Which organism is a decomposer?",
      mcq(["Rabbit", "Bacteria", "Zebra", "Eagle"], 1),
      "Bacteria",
      [
        "Decomposers break down dead matter.",
        "Bacteria, fungi and earthworms are decomposers.",
      ],
    ),
    q1(
      "st6a-chain-19",
      "standard",
      "What does the arrow in grass > grasshopper tell us?",
      mcq(
        [
          "The grasshopper eats the grass",
          "The grass eats the grasshopper",
          "The grasshopper and grass are the same",
          "The grasshopper makes grass",
        ],
        0,
      ),
      "The grasshopper eats the grass",
      [
        "The arrow points from food to feeder.",
        "Energy flows from grass to grasshopper.",
      ],
    ),
    q1(
      "st6a-chain-20",
      "standard",
      "Why do food chains have only a few levels?",
      mcq(
        [
          "There are few animals in the world",
          "Most energy is used up or lost at each level",
          "Plants cannot grow fast",
          "Arrows cannot be drawn long",
        ],
        1,
      ),
      "Most energy is used up or lost at each level",
      [
        "Only about one tenth of energy passes on.",
        "After three or four levels too little energy remains.",
      ],
    ),
    q1(
      "st6a-chain-21",
      "standard",
      "Which chain is written correctly?",
      mcq(
        [
          "Snake > lizard > grasshopper > grass",
          "Grass > lizard > grasshopper > snake",
          "Grass > grasshopper > lizard > snake",
          "Lizard > grass > snake > grasshopper",
        ],
        2,
      ),
      "Grass > grasshopper > lizard > snake",
      [
        "Start with the plant; each animal eats the one before it.",
        "Grasshopper eats grass, lizard eats grasshopper, snake eats lizard.",
      ],
    ),
    bq({
      key: "st6a-chain-22",
      difficulty: "standard",
      prompt:
        "Explain why a food chain cannot have more than about four feeding levels.",
      answer: text([
        "only one tenth of energy passes to each level so little energy remains",
        "energy is lost at each level",
        "most energy is used or lost as heat",
      ]),
      finalAnswer:
        "Only about one tenth of energy passes on at each level, so after a few levels too little remains to support more animals.",
      steps: [
        [
          "At each level only about one tenth of the energy passes to the next.",
          "The rest is used for life processes or lost as heat.",
          "M1",
        ],
        [
          "After three or four levels the remaining energy is too small.",
          "This limits the number of feeding levels.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-chain-23",
      "standard",
      "How does a consumer differ from a producer?",
      mcq(
        [
          "Consumers make their own food",
          "Consumers eat other living things",
          "Consumers break down dead matter",
          "Consumers are always plants",
        ],
        1,
      ),
      "Consumers eat other living things",
      [
        "Producers make food; consumers must eat to get food.",
        "Animals are consumers.",
      ],
    ),
    q1(
      "st6a-chain-24",
      "standard",
      "In grass > grasshopper > frog > snake, the snake is at which feeding level?",
      mcq(["First", "Second", "Third", "Fourth"], 3),
      "Fourth",
      [
        "Grass is level one, grasshopper two, frog three, snake four.",
        "Count each arrow as a level.",
      ],
    ),
    bq({
      key: "st6a-chain-25",
      difficulty: "advanced",
      prompt:
        "Grass receives 20,000 kJ of energy from the sun. The chain is grass > grasshopper > lizard > hawk. Assuming one tenth of energy passes to each level, calculate the energy that reaches the hawk.",
      answer: num(20, "kJ"),
      finalAnswer: "20 kJ",
      steps: [
        [
          "Grasshopper gets one tenth of 20,000 kJ = 2,000 kJ.",
          "Apply the one-tenth rule at the first level.",
          "M1",
        ],
        [
          "Lizard gets one tenth of 2,000 kJ = 200 kJ.",
          "Apply the rule at the second level.",
          "A1",
        ],
        [
          "Hawk gets one tenth of 200 kJ = 20 kJ.",
          "Apply the rule at the third level.",
          "A1",
        ],
      ],
      notes: ["Accept 20 kJ or 20 kilojoules."],
    }),
    q1(
      "st6a-chain-26",
      "advanced",
      "Which statement best explains why top predators are few in number?",
      mcq(
        [
          "They are too lazy to hunt",
          "Very little energy reaches the top level",
          "They have no enemies",
          "Plants eat them",
        ],
        1,
      ),
      "Very little energy reaches the top level",
      [
        "Only one tenth of energy passes per level.",
        "So few animals can be supported at the top.",
      ],
    ),
    bq({
      key: "st6a-chain-27",
      difficulty: "advanced",
      prompt:
        "A farmer clears all the grass on a field. Predict what happens to the rabbits and the hawks in that area, and explain why.",
      answer: text([
        "rabbits and hawks will decrease or die because their food source is removed",
        "the chain collapses without the producer",
      ]),
      finalAnswer:
        "Rabbits lose their food and hawks lose prey, so both populations fall.",
      steps: [
        [
          "Grass is the producer; rabbits eat grass directly.",
          "Removing grass removes the rabbits' food.",
          "M1",
        ],
        [
          "Hawks eat rabbits, so they lose their prey too.",
          "The effect passes up the whole chain.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-chain-28",
      "advanced",
      "If all the snakes in an area were killed, which change would most likely happen first?",
      mcq(
        [
          "Grass would stop growing",
          "The animals that snakes eat would increase",
          "The hawks would die immediately",
          "Nothing would change",
        ],
        1,
      ),
      "The animals that snakes eat would increase",
      [
        "Removing a predator releases its prey.",
        "Mice or lizards would multiply first.",
      ],
    ),
    bq({
      key: "st6a-chain-29",
      difficulty: "advanced",
      prompt:
        "In the chain dead leaves > earthworm > shrew, name the decomposer and explain its role.",
      answer: text([
        "earthworm; it breaks down dead matter and returns nutrients to the soil",
        "the earthworm decomposes the leaves",
      ]),
      finalAnswer:
        "The earthworm is the decomposer; it breaks down dead leaves and returns nutrients to the soil.",
      steps: [
        [
          "Decomposers feed on dead plants and animals.",
          "Identify the decomposer in the chain.",
          "B1",
        ],
        [
          "The earthworm breaks down the dead leaves.",
          "Nutrients return to the soil for new plants.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-chain-30",
      "advanced",
      "Which statement about energy in a food chain is correct?",
      mcq(
        [
          "Energy increases at each level",
          "All energy passes to the next level",
          "Energy decreases at each level",
          "Energy is created by animals",
        ],
        2,
      ),
      "Energy decreases at each level",
      ["Only about one tenth passes on.", "The rest is used or lost as heat."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Food webs                                                        */
/* ------------------------------------------------------------------ */

const foodWebs = makeConcept({
  slug: "g6-food-webs",
  title: "Food webs",
  summary:
    "Explain how food webs link many food chains, describe the roles of producers, consumers and decomposers, and predict the effect of removing one organism.",
  lesson: {
    objectives: [
      "Define a food web",
      "Distinguish producers, consumers and decomposers in a web",
      "Predict the effect of removing one organism from a web",
      "Explain why a web is more stable than a single chain",
    ],
    explanation: [
      "A food web is made of many food chains joined together. In a real habitat, most animals eat more than one kind of food and are eaten by more than one predator. For example, a hawk may eat a grasshopper, a lizard or a mouse. A grasshopper may eat grass or maize. These links form a web rather than a single line.",
      "Producers such as grass and maize form the base of the web. Herbivores such as rabbits, mice and grasshoppers feed on them. Carnivores such as lizards, snakes and hawks feed on the herbivores and on each other. Decomposers such as bacteria, fungi and earthworms break down dead matter and return nutrients to the soil.",
      "Because animals have several foods, a food web is more stable than one food chain. If one plant dies, herbivores can often switch to another plant, and predators can switch to another prey. However, removing all the producers, or removing a very important animal, can still upset the whole web.",
      "Energy still flows from the sun to producers and then up through the levels, with about one tenth passing on at each step. Decomposers do not sit on a level of their own; they work on dead matter from every level and keep nutrients cycling.",
    ],
    keyFacts: [
      {
        title: "Food web",
        statement:
          "Many food chains linked together, showing all the feeding links in a habitat.",
      },
      {
        title: "Base of the web",
        statement: "Producers such as grass and maize support everything else.",
      },
      {
        title: "Decomposers",
        statement: "Break down dead matter and return nutrients to the soil.",
      },
      {
        title: "Stability",
        statement: "A web is stable because animals have several foods.",
      },
    ],
    workedExample: {
      problem:
        "In a web, hawks eat lizards and mice. If all the mice died, what would the hawks probably do?",
      diagram: savannaWeb,
      steps: [
        "The hawk has more than one food, so it does not depend on mice alone.",
        "It can switch to eating lizards, grasshoppers or other prey.",
        "The hawk population would not collapse as it might in a single chain.",
      ],
      answer:
        "The hawks would switch to other prey such as lizards, showing the stability of a food web.",
    },
    commonMistakes: [
      "Thinking a food web is one long chain",
      "Saying an animal eats only one thing in a web",
      "Forgetting that decomposers are part of the web",
      "Thinking removing one animal always destroys the whole web",
    ],
    realLifeLink:
      "On a Kenyan farm, weeding maize or spraying too much pesticide changes the whole food web: fewer insects means less food for birds, lizards and frogs.",
    diagrams: [savannaWeb, chainRolesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Food web",
      statement:
        "A food web is a network of many food chains showing the feeding relationships in an area.",
    },
    {
      kind: "principle",
      title: "Interdependence",
      statement:
        "Organisms in a web depend on each other; a change in one can affect many others.",
    },
    {
      kind: "property",
      title: "Stability",
      statement:
        "A food web is more stable than a single food chain because most animals have several foods.",
    },
  ],
  questions: [
    q1(
      "st6a-web-01",
      "foundation",
      "A food web is:",
      mcq(
        [
          "One long food chain",
          "Many food chains joined together",
          "A list of plants",
          "A drawing of animals sleeping",
        ],
        1,
      ),
      "Many food chains joined together",
      [
        "A web is a network of feeding links.",
        "Most animals eat and are eaten by several things.",
      ],
    ),
    q1(
      "st6a-web-02",
      "foundation",
      "In a food web, an animal usually:",
      mcq(
        [
          "Eats only one kind of food",
          "Eats several different kinds of food",
          "Is eaten by nothing",
          "Makes its own food",
        ],
        1,
      ),
      "Eats several different kinds of food",
      [
        "That is why the web is more stable.",
        "If one food disappears it can switch to another.",
      ],
    ),
    q1(
      "st6a-web-03",
      "foundation",
      "Use the food web diagram. Which organisms are the producers?",
      text(["grass and maize", "grass, maize", "maize and grass"]),
      "Grass and maize",
      [
        "Producers are the plants at the base of the web.",
        "Grass and maize are at the bottom level.",
      ],
      savannaWeb,
    ),
    q1(
      "st6a-web-04",
      "foundation",
      "Name two decomposers that work in a food web.",
      text([
        "bacteria and fungi",
        "fungi and earthworms",
        "bacteria and worms",
        "fungi and bacteria",
        "earthworms and bacteria",
      ]),
      "e.g. Bacteria and fungi",
      [
        "Decomposers break down dead matter.",
        "Bacteria, fungi and earthworms are examples.",
      ],
    ),
    q1(
      "st6a-web-05",
      "foundation",
      "In a food web, the arrows still point:",
      mcq(
        [
          "From the feeder to the food",
          "From the food to the feeder",
          "In circles only",
          "From top to bottom always",
        ],
        1,
      ),
      "From the food to the feeder",
      [
        "Arrows show the direction of energy flow.",
        "Energy moves to the animal that eats.",
      ],
    ),
    q1(
      "st6a-web-06",
      "foundation",
      "Use the food web diagram. Which organism is a top predator?",
      mcq(["Grass", "Grasshopper", "Rabbit", "Hawk"], 3),
      "Hawk",
      [
        "The hawk is at the top level.",
        "Nothing else in the web eats the hawk.",
      ],
      savannaWeb,
    ),
    q1(
      "st6a-web-07",
      "foundation",
      "Use the food web diagram. Which of these is a herbivore?",
      mcq(["Snake", "Lizard", "Rabbit", "Hawk"], 2),
      "Rabbit",
      ["A herbivore eats plants only.", "The rabbit eats grass."],
      savannaWeb,
    ),
    q1(
      "st6a-web-08",
      "foundation",
      "Decomposers return which useful things to the soil?",
      text(["nutrients", "minerals", "nutrients and minerals"]),
      "Nutrients",
      [
        "Decomposers break down dead matter.",
        "Nutrients go back to the soil for new plants.",
      ],
    ),
    q1(
      "st6a-web-09",
      "foundation",
      "Why is a food web more stable than a single food chain?",
      mcq(
        [
          "It has fewer animals",
          "Animals have several foods to choose from",
          "It has no predators",
          "Plants grow faster",
        ],
        1,
      ),
      "Animals have several foods to choose from",
      [
        "If one food disappears another can be used.",
        "This makes the web less likely to collapse.",
      ],
    ),
    q1(
      "st6a-web-10",
      "foundation",
      "An omnivore is an animal that:",
      mcq(
        [
          "Eats only plants",
          "Eats only animals",
          "Eats both plants and animals",
          "Eats only dead matter",
        ],
        2,
      ),
      "Eats both plants and animals",
      [
        "Omnivores have a mixed diet.",
        "Examples include pigs, rats and humans.",
      ],
    ),
    q1(
      "st6a-web-11",
      "foundation",
      "Name one carnivore that appears in a typical food web.",
      text(["hawk", "snake", "lizard", "lion", "cat", "frog"]),
      "e.g. Hawk",
      [
        "A carnivore eats other animals.",
        "Hawks, snakes and lizards are carnivores.",
      ],
    ),
    q1(
      "st6a-web-12",
      "foundation",
      "Plants are called producers because they:",
      mcq(
        [
          "Eat insects",
          "Make their own food using sunlight",
          "Break down dead matter",
          "Live in the soil",
        ],
        1,
      ),
      "Make their own food using sunlight",
      ["Green plants trap sunlight energy.", "This food feeds the whole web."],
    ),
    bq({
      key: "st6a-web-13",
      difficulty: "standard",
      prompt:
        "Use the food web diagram. Write any two complete food chains you can find in the web.",
      diagram: savannaWeb,
      answer: text([
        "grass > rabbit > hawk",
        "maize > grasshopper > lizard > hawk",
        "grass > grasshopper > hawk",
        "grass > mouse > snake > hawk",
        "maize > grasshopper > hawk",
        "grass > grasshopper > lizard > hawk",
      ]),
      finalAnswer:
        "e.g. grass > rabbit > hawk and maize > grasshopper > lizard > hawk",
      steps: [
        [
          "Start each chain at a producer such as grass or maize.",
          "Producers are the base of every chain.",
          "B1",
        ],
        [
          "Follow the arrows, each pointing from food to feeder.",
          "Any two correct chains earn the marks.",
          "A1",
        ],
      ],
      notes: ["Accept any two chains correctly read from the web."],
    }),
    q1(
      "st6a-web-14",
      "standard",
      "If all the grass in the web died, which animals would be affected FIRST?",
      mcq(
        [
          "The hawks",
          "The herbivores such as rabbits and grasshoppers",
          "The snakes",
          "The decomposers",
        ],
        1,
      ),
      "The herbivores such as rabbits and grasshoppers",
      ["They eat grass directly.", "The effect then spreads up the web."],
      savannaWeb,
    ),
    q1(
      "st6a-web-15",
      "standard",
      "If all the hawks in the web died, what would most likely increase?",
      mcq(
        [
          "The amount of grass",
          "The populations of hawk's prey",
          "The number of producers",
          "Nothing",
        ],
        1,
      ),
      "The populations of hawk's prey",
      [
        "Removing a predator releases its prey.",
        "Lizards, snakes and mice would increase.",
      ],
      savannaWeb,
    ),
    bq({
      key: "st6a-web-16",
      difficulty: "standard",
      prompt: "Explain why a food web is more stable than a single food chain.",
      answer: text([
        "animals have several foods so the web does not collapse if one food is lost",
        "most animals eat more than one thing",
      ]),
      finalAnswer:
        "In a web most animals have several foods, so if one plant or prey disappears they can switch to another.",
      steps: [
        [
          "In a chain each animal depends on one food.",
          "Losing that food collapses the chain.",
          "B1",
        ],
        [
          "In a web animals have several foods and predators.",
          "This makes the web more stable.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-web-17",
      "standard",
      "Which of these is a decomposer in a food web?",
      mcq(["Lion", "Fungi", "Hawk", "Zebra"], 1),
      "Fungi",
      [
        "Decomposers break down dead matter.",
        "Fungi, bacteria and earthworms do this.",
      ],
    ),
    bq({
      key: "st6a-web-18",
      difficulty: "standard",
      prompt:
        "Maize in a food web receives 8,000 kJ of energy. If one tenth passes to each level, calculate the energy that reaches the grasshopper that eats the maize.",
      answer: num(800, "kJ"),
      finalAnswer: "800 kJ",
      steps: [
        [
          "The grasshopper is the first consumer level.",
          "It gets one tenth of the producer's energy.",
          "M1",
        ],
        ["One tenth of 8,000 kJ = 800 kJ.", "Divide by ten.", "A1"],
      ],
    }),
    bq({
      key: "st6a-web-19",
      difficulty: "standard",
      prompt: "State two ways in which decomposers help a food web.",
      answer: text([
        "break down dead matter and return nutrients to the soil",
        "clean up dead plants and animals and recycle nutrients",
      ]),
      finalAnswer:
        "They break down dead matter and return nutrients to the soil so producers can grow.",
      steps: [
        [
          "Decomposers feed on dead plants and animals.",
          "They break down dead matter.",
          "B1",
        ],
        [
          "The nutrients go back to the soil.",
          "Producers need these nutrients to grow.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct points."],
    }),
    q1(
      "st6a-web-20",
      "standard",
      "How does a food web differ from a food chain?",
      mcq(
        [
          "A web has only one chain",
          "A web joins many chains; a chain is a single sequence",
          "A web has no producers",
          "They are exactly the same",
        ],
        1,
      ),
      "A web joins many chains; a chain is a single sequence",
      [
        "A chain is one line; a web is many lines joined.",
        "Real habitats are described by webs.",
      ],
    ),
    q1(
      "st6a-web-21",
      "standard",
      "Use the food web diagram. Name one producer that supports the whole web.",
      text(["grass", "maize", "grass or maize", "maize or grass"]),
      "Grass or maize",
      [
        "Producers are at the base of the web.",
        "Grass and maize both feed the web.",
      ],
      savannaWeb,
    ),
    q1(
      "st6a-web-22",
      "standard",
      "Which statement about an omnivore in a food web is correct?",
      mcq(
        [
          "It eats only plants",
          "It eats plants and animals, so it has many foods",
          "It is always a top predator",
          "It breaks down dead matter",
        ],
        1,
      ),
      "It eats plants and animals, so it has many foods",
      [
        "Omnivores have mixed diets.",
        "This gives them several feeding links in the web.",
      ],
    ),
    bq({
      key: "st6a-web-23",
      difficulty: "standard",
      prompt:
        "Use the food web diagram. List the producers and one top predator.",
      diagram: savannaWeb,
      answer: text([
        "producers: grass and maize; top predator: hawk",
        "grass, maize, hawk",
      ]),
      finalAnswer: "Producers: grass and maize; top predator: hawk",
      steps: [
        [
          "Producers are the plants at the base: grass and maize.",
          "Read the bottom level of the web.",
          "B1",
        ],
        [
          "The hawk is at the top level with no predator above it.",
          "Identify the top predator.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-web-24",
      "standard",
      "What is the likely effect of spraying too much pesticide on a farm food web?",
      mcq(
        [
          "It makes the web stronger",
          "It kills insects and can reduce food for birds and other animals",
          "It creates more producers",
          "It has no effect",
        ],
        1,
      ),
      "It kills insects and can reduce food for birds and other animals",
      [
        "Pesticides kill insects that many animals eat.",
        "The whole web can be upset.",
      ],
    ),
    bq({
      key: "st6a-web-25",
      difficulty: "advanced",
      prompt:
        "Explain what would happen to a food web if all the decomposers disappeared.",
      answer: text([
        "dead matter would pile up, nutrients would not return to the soil, and producers would decline",
        "dead plants and animals would not be broken down",
      ]),
      finalAnswer:
        "Dead matter would not be broken down, nutrients would not return to the soil, and producers would eventually decline.",
      steps: [
        [
          "Decomposers break down dead plants and animals.",
          "Without them dead matter accumulates.",
          "M1",
        ],
        [
          "Nutrients would not return to the soil.",
          "Producers would lack nutrients and the web would weaken.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-web-26",
      "advanced",
      "Why does a diagram of feeding levels often look like a pyramid?",
      mcq(
        [
          "There are more producers than predators",
          "Each level has fewer organisms because less energy is available",
          "Plants are heavier than animals",
          "Decomposers are at the top",
        ],
        1,
      ),
      "Each level has fewer organisms because less energy is available",
      [
        "Only one tenth of energy passes per level.",
        "So fewer animals can be supported higher up.",
      ],
    ),
    bq({
      key: "st6a-web-27",
      difficulty: "advanced",
      prompt:
        "Explain the difference between a food chain and a food web, giving one example of each.",
      answer: text([
        "a chain is one sequence like grass > rabbit > hawk; a web is many chains joined",
        "chain: single sequence; web: many linked chains",
      ]),
      finalAnswer:
        "A food chain is a single sequence such as grass > rabbit > hawk; a food web is many such chains linked together.",
      steps: [
        [
          "A food chain shows one feeding sequence.",
          "Example: grass > rabbit > hawk.",
          "B1",
        ],
        [
          "A food web joins many chains.",
          "Example: grass and maize feeding many herbivores and predators.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-web-28",
      "advanced",
      "Which change would most threaten a whole food web?",
      mcq(
        [
          "The death of one hawk",
          "The loss of all the producers",
          "The death of one rabbit",
          "A rainy season",
        ],
        1,
      ),
      "The loss of all the producers",
      [
        "Producers are the base of the web.",
        "Without them every level is affected.",
      ],
    ),
    bq({
      key: "st6a-web-29",
      difficulty: "advanced",
      prompt:
        "Classify these organisms as producer, herbivore, carnivore or decomposer: maize, grasshopper, hawk, bacteria.",
      answer: text([
        "maize producer, grasshopper herbivore, hawk carnivore, bacteria decomposer",
        "producer herbivore carnivore decomposer",
      ]),
      finalAnswer:
        "Maize is a producer, grasshopper a herbivore, hawk a carnivore and bacteria a decomposer.",
      steps: [
        [
          "Maize makes its own food, so it is a producer.",
          "Plants are producers.",
          "B1",
        ],
        [
          "Grasshopper eats plants, hawk eats animals, bacteria breaks down dead matter.",
          "Match each organism to its feeding group.",
          "A1",
        ],
      ],
      notes: ["Award marks for each correct classification."],
    }),
    q1(
      "st6a-web-30",
      "advanced",
      "What does 'interdependence' mean in a food web?",
      mcq(
        [
          "Animals fight each other",
          "All organisms depend on each other for food and survival",
          "Plants depend on animals for sunlight",
          "Each animal lives alone",
        ],
        1,
      ),
      "All organisms depend on each other for food and survival",
      [
        "Every level depends on the one below it.",
        "A change in one organism affects others.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Nutrients in food                                               */
/* ------------------------------------------------------------------ */

const nutrients = makeConcept({
  slug: "g6-nutrients-in-food",
  title: "Nutrients in food",
  summary:
    "Identify the main nutrients in food, their jobs and their sources, including carbohydrates, proteins, fats, vitamins, minerals and roughage.",
  lesson: {
    objectives: [
      "Name the main nutrients in food",
      "State the job of each nutrient",
      "Give examples of foods rich in each nutrient",
      "Explain why we need water and roughage",
    ],
    explanation: [
      "Food contains nutrients that the body needs to grow, stay healthy and get energy. Carbohydrates such as ugali, rice, maize and sugar give quick energy for work and play. Fats such as cooking oil, milk and avocado store energy for later use.",
      "Proteins such as beans, meat, milk and eggs build and repair the body. A growing child needs plenty of protein. Vitamins and minerals are needed in small amounts but are very important. Vitamins protect the body from disease, and minerals such as calcium keep bones and teeth strong.",
      "Roughage, also called fibre, is the part of plant food that is not digested. It helps food move through the gut and prevents constipation. We get roughage from vegetables, fruits and whole grains. Water is also a nutrient. It does not give energy, but it carries digested food, cools the body and is needed for many body processes. About two thirds of the human body is water.",
      "A simple test can show that a food contains starch. Starch is a carbohydrate. When iodine solution is added to a food containing starch, the mixture turns blue-black. If there is no starch, the iodine stays brown.",
    ],
    keyFacts: [
      {
        title: "Energy nutrients",
        statement: "Carbohydrates give quick energy; fats store energy.",
      },
      {
        title: "Body-building",
        statement: "Proteins build and repair body tissues.",
      },
      {
        title: "Protective",
        statement:
          "Vitamins and minerals protect the body and keep bones healthy.",
      },
      {
        title: "Water and roughage",
        statement:
          "Water carries food and cools the body; roughage aids digestion.",
      },
    ],
    workedExample: {
      problem:
        "A food turns blue-black when iodine is added. What nutrient does it contain and what is that nutrient's main job?",
      diagram: nutrientTable(false),
      steps: [
        "Blue-black with iodine shows that starch is present.",
        "Starch is a carbohydrate.",
        "Carbohydrates give quick energy for the body.",
      ],
      answer:
        "The food contains starch, a carbohydrate, whose main job is to give energy.",
    },
    commonMistakes: [
      "Thinking proteins give energy; their job is building and repairing",
      "Forgetting that water is needed even though it gives no energy",
      "Thinking roughage is digested; it is not digested but helps food move",
      "Saying vitamins are needed in large amounts",
    ],
    realLifeLink:
      "A Kenyan lunch of ugali, beans, sukuma wiki and fruit gives carbohydrates for energy, proteins from the beans, protective vitamins from the greens and fruit, and roughage for healthy digestion.",
    diagrams: [
      nutrientTable(false),
      img(
        IMG.digestiveSimple,
        "The digestive system",
        "Food is broken down so nutrients can be absorbed.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Nutrient",
      statement:
        "A nutrient is a substance in food that the body needs to grow, stay healthy and get energy.",
    },
    {
      kind: "property",
      title: "Protein job",
      statement: "Proteins build and repair body tissues.",
    },
    {
      kind: "property",
      title: "Roughage",
      statement:
        "Roughage is not digested but helps food move through the gut.",
    },
  ],
  questions: [
    q1(
      "st6a-nut-01",
      "foundation",
      "Which nutrient gives the body most of its quick energy?",
      mcq(["Protein", "Carbohydrates", "Vitamins", "Minerals"], 1),
      "Carbohydrates",
      [
        "Carbohydrates are the main energy-giving nutrient.",
        "Ugali, rice and sugar are rich in them.",
      ],
    ),
    q1(
      "st6a-nut-02",
      "foundation",
      "Which nutrient builds and repairs the body?",
      mcq(["Fats", "Carbohydrates", "Proteins", "Roughage"], 2),
      "Proteins",
      [
        "Proteins build body tissues.",
        "Beans, meat, milk and eggs are rich in protein.",
      ],
    ),
    q1(
      "st6a-nut-03",
      "foundation",
      "Which nutrients protect the body from disease?",
      mcq(["Vitamins and minerals", "Fats only", "Water only", "Salt"], 0),
      "Vitamins and minerals",
      ["Vitamins protect the body.", "Minerals keep bones and blood healthy."],
    ),
    q1(
      "st6a-nut-04",
      "foundation",
      "What is the job of roughage in food?",
      text([
        "helps food move through the gut",
        "prevents constipation",
        "aids digestion",
        "helps food move in the intestines",
      ]),
      "Helps food move through the gut",
      ["Roughage is not digested.", "It helps food pass through the gut."],
    ),
    q1(
      "st6a-nut-05",
      "foundation",
      "Which of these foods is rich in protein?",
      mcq(["Sugar", "Cooking oil", "Beans", "White bread"], 2),
      "Beans",
      [
        "Proteins build and repair the body.",
        "Beans, meat, milk and eggs are protein-rich.",
      ],
    ),
    q1(
      "st6a-nut-06",
      "foundation",
      "Which vitamin is found in plenty in oranges and other citrus fruits?",
      mcq(["Vitamin C", "Vitamin A only", "Vitamin D", "Vitamin B12"], 0),
      "Vitamin C",
      [
        "Citrus fruits are rich in vitamin C.",
        "Vitamin C protects against disease.",
      ],
    ),
    q1(
      "st6a-nut-07",
      "foundation",
      "About what fraction of the human body is water?",
      mcq(["One tenth", "One quarter", "One third", "About two thirds"], 3),
      "About two thirds",
      [
        "Most of the body is water.",
        "Water is needed for many body processes.",
      ],
    ),
    q1(
      "st6a-nut-08",
      "foundation",
      "Which nutrient gives quick energy but is not used for building the body?",
      text(["carbohydrates", "carbohydrate", "carbs"]),
      "Carbohydrates",
      [
        "Carbohydrates give energy.",
        "Proteins are for building; carbohydrates are for energy.",
      ],
    ),
    q1(
      "st6a-nut-09",
      "foundation",
      "Fats in food are mainly used by the body to:",
      mcq(["Build muscles", "Store energy", "Carry oxygen", "Fight germs"], 1),
      "Store energy",
      [
        "Fats store energy for later.",
        "Cooking oil, milk and avocado contain fats.",
      ],
    ),
    q1(
      "st6a-nut-10",
      "foundation",
      "Which food helps build strong bones and teeth?",
      mcq(["Soda", "Milk", "Candy", "White sugar"], 1),
      "Milk",
      [
        "Milk contains calcium, a mineral.",
        "Calcium keeps bones and teeth strong.",
      ],
    ),
    q1(
      "st6a-nut-11",
      "foundation",
      "Name the mineral that keeps bones and teeth strong.",
      text(["calcium", "calcium mineral", "calcium (ca)"]),
      "Calcium",
      [
        "Calcium is found in milk and leafy vegetables.",
        "It builds strong bones.",
      ],
    ),
    q1(
      "st6a-nut-12",
      "foundation",
      "Which nutrients are needed in very small amounts but are very important?",
      mcq(["Carbohydrates", "Fats", "Vitamins and minerals", "Water"], 2),
      "Vitamins and minerals",
      [
        "Vitamins and minerals are protective nutrients.",
        "They are needed in small amounts.",
      ],
    ),
    bq({
      key: "st6a-nut-13",
      difficulty: "standard",
      prompt:
        "Use the nutrient table. State the main job of carbohydrates and of proteins.",
      diagram: nutrientTable(true),
      answer: text([
        "carbohydrates give energy and proteins build and repair the body",
        "energy; build and repair",
      ]),
      finalAnswer:
        "Carbohydrates give energy; proteins build and repair the body.",
      steps: [
        [
          "Read the Main job column for carbohydrates.",
          "Carbohydrates give quick energy.",
          "B1",
        ],
        [
          "Read the Main job column for proteins.",
          "Proteins build and repair the body.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-nut-14",
      "standard",
      "Which food is the best source of roughage?",
      mcq(
        ["White sugar", "Soda", "Vegetables and whole grains", "Cooking oil"],
        2,
      ),
      "Vegetables and whole grains",
      [
        "Roughage comes from plant foods.",
        "Vegetables, fruits and whole grains are rich in it.",
      ],
    ),
    q1(
      "st6a-nut-15",
      "standard",
      "Why do we need roughage in our diet?",
      mcq(
        [
          "It gives us energy",
          "It helps food move through the gut and prevents constipation",
          "It builds muscles",
          "It makes us grow taller quickly",
        ],
        1,
      ),
      "It helps food move through the gut and prevents constipation",
      ["Roughage is not digested.", "It keeps food moving through the gut."],
    ),
    bq({
      key: "st6a-nut-16",
      difficulty: "standard",
      prompt: "Name two foods that are rich in protein.",
      answer: text([
        "beans and meat",
        "meat and eggs",
        "milk and beans",
        "eggs and fish",
        "beans and eggs",
      ]),
      finalAnswer: "e.g. Beans and meat",
      steps: [
        [
          "Proteins build and repair the body.",
          "Identify protein-rich foods.",
          "B1",
        ],
        [
          "Any two of beans, meat, milk, eggs, fish.",
          "Award 1 mark per correct food, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two protein-rich foods."],
    }),
    q1(
      "st6a-nut-17",
      "standard",
      "A person who cannot see well at night may lack which vitamin?",
      mcq(["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin K"], 1),
      "Vitamin A",
      [
        "Vitamin A is needed for good eyesight.",
        "Its deficiency causes night blindness.",
      ],
    ),
    q1(
      "st6a-nut-18",
      "standard",
      "Iodine solution turns blue-black when added to a food. What does this show?",
      mcq(
        [
          "The food has protein",
          "The food contains starch",
          "The food is rotten",
          "The food has vitamin C",
        ],
        1,
      ),
      "The food contains starch",
      [
        "Starch gives a blue-black colour with iodine.",
        "Starch is a carbohydrate.",
      ],
    ),
    q1(
      "st6a-nut-19",
      "standard",
      "Which food is a good source of calcium?",
      mcq(["Sweets", "Milk", "Soda", "White bread"], 1),
      "Milk",
      ["Milk contains calcium.", "Calcium keeps bones and teeth strong."],
    ),
    q1(
      "st6a-nut-20",
      "standard",
      "What is the difference between carbohydrates and fats as energy sources?",
      mcq(
        [
          "Carbohydrates store energy; fats give quick energy",
          "Carbohydrates give quick energy; fats store energy",
          "Both build the body",
          "There is no difference",
        ],
        1,
      ),
      "Carbohydrates give quick energy; fats store energy",
      [
        "Carbohydrates are used quickly for energy.",
        "Fats are stored for later use.",
      ],
    ),
    bq({
      key: "st6a-nut-21",
      difficulty: "standard",
      prompt:
        "Explain why we need to drink water even though it gives us no energy.",
      answer: text([
        "water carries digested food, cools the body and is needed for body processes",
        "it transports food and regulates temperature",
      ]),
      finalAnswer:
        "Water carries digested food around the body, cools us, and is needed for many chemical processes, though it gives no energy.",
      steps: [
        [
          "Water does not give energy.",
          "State that it is still essential.",
          "B1",
        ],
        [
          "It carries food, removes waste and cools the body.",
          "Many body processes need water.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-nut-22",
      "standard",
      "Which meal is the most balanced?",
      mcq(
        [
          "Ugali and sugar only",
          "Soda and sweets",
          "Ugali, beans, sukuma wiki and fruit",
          "Meat only",
        ],
        2,
      ),
      "Ugali, beans, sukuma wiki and fruit",
      [
        "A balanced meal has energy, body-building and protective foods.",
        "Ugali gives energy, beans protein, greens and fruit vitamins.",
      ],
    ),
    q1(
      "st6a-nut-23",
      "standard",
      "Which vitamin is important for healthy skin and good eyesight?",
      mcq(["Vitamin C", "Vitamin A", "Vitamin D", "Vitamin E"], 1),
      "Vitamin A",
      [
        "Vitamin A protects eyes and skin.",
        "Its deficiency causes night blindness.",
      ],
    ),
    q1(
      "st6a-nut-24",
      "standard",
      "What is the main job of protein in the body?",
      mcq(
        [
          "Give quick energy",
          "Build and repair body tissues",
          "Store fat",
          "Move food through the gut",
        ],
        1,
      ),
      "Build and repair body tissues",
      [
        "Proteins are body-building nutrients.",
        "Growing children need plenty.",
      ],
    ),
    bq({
      key: "st6a-nut-25",
      difficulty: "advanced",
      prompt:
        "Plan one day's meals for a growing child so that the diet is balanced. Name the foods you would choose.",
      answer: text([
        "ugali or rice, beans or meat, vegetables, fruit and milk",
        "a balanced diet with all food groups",
      ]),
      finalAnswer:
        "e.g. Breakfast: porridge and fruit; lunch: ugali, beans, sukuma wiki; snack: milk; dinner: rice, fish, vegetables.",
      steps: [
        [
          "Include energy-giving foods such as ugali, rice or maize.",
          "Carbohydrates give energy.",
          "B1",
        ],
        [
          "Include body-building foods such as beans, meat, milk or eggs.",
          "Proteins are needed for growth.",
          "A1",
        ],
        [
          "Include protective foods such as vegetables and fruit.",
          "Vitamins and minerals protect health.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible balanced day with all three food groups."],
    }),
    q1(
      "st6a-nut-26",
      "advanced",
      "Why do athletes and manual workers often eat protein-rich foods?",
      mcq(
        [
          "Protein makes them sleep",
          "Protein helps build and repair muscles used in work",
          "Protein gives them sugar",
          "Protein is only for babies",
        ],
        1,
      ),
      "Protein helps build and repair muscles used in work",
      ["Muscles are body tissue.", "Protein builds and repairs tissue."],
    ),
    bq({
      key: "st6a-nut-27",
      difficulty: "advanced",
      prompt:
        "Describe how you would test a sample of food for starch and state the expected result for a positive test.",
      answer: text([
        "add iodine solution; it turns blue-black if starch is present",
        "iodine turns blue-black showing starch",
      ]),
      finalAnswer:
        "Add a few drops of iodine solution to the food; if it turns blue-black, starch is present.",
      steps: [
        [
          "Add iodine solution to the food sample.",
          "Iodine is the test reagent for starch.",
          "M1",
        ],
        [
          "A blue-black colour means starch is present; brown means none.",
          "State the positive result clearly.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-nut-28",
      "advanced",
      "Why is eating too much fatty food harmful?",
      mcq(
        [
          "It gives too much protein",
          "It can cause obesity and heart problems",
          "It removes vitamins",
          "It makes bones weak",
        ],
        1,
      ),
      "It can cause obesity and heart problems",
      [
        "Fats store energy; too much is stored as body fat.",
        "This can lead to obesity and heart disease.",
      ],
    ),
    bq({
      key: "st6a-nut-29",
      difficulty: "advanced",
      prompt:
        "Classify these foods by their main nutrient: sugar, beans, cooking oil, oranges.",
      answer: text([
        "sugar carbohydrate, beans protein, oil fat, oranges vitamins",
        "carbohydrate protein fat vitamin",
      ]),
      finalAnswer:
        "Sugar is a carbohydrate, beans are protein, cooking oil is fat and oranges are rich in vitamins.",
      steps: [
        [
          "Sugar gives quick energy, so it is a carbohydrate.",
          "Match each food to its nutrient.",
          "B1",
        ],
        [
          "Beans are protein, oil is fat, oranges are protective vitamins.",
          "Complete the classification.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-nut-30",
      "advanced",
      "Which statement about nutrients is correct?",
      mcq(
        [
          "We need only carbohydrates",
          "Vitamins are needed in large amounts",
          "All nutrients are needed for health, though in different amounts",
          "Roughage gives us energy",
        ],
        2,
      ),
      "All nutrients are needed for health, though in different amounts",
      [
        "A balanced diet needs all nutrient types.",
        "Vitamins are needed in small amounts; carbohydrates in larger amounts.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Balanced diet and food hygiene                                  */
/* ------------------------------------------------------------------ */

const balancedDiet = makeConcept({
  slug: "g6-balanced-diet-and-hygiene",
  title: "Balanced diet and food hygiene",
  summary:
    "Explain what a balanced diet is, name the food groups, and describe safe food handling and preservation methods.",
  lesson: {
    objectives: [
      "Define a balanced diet",
      "Name the three food groups and their jobs",
      "Describe safe food handling practices",
      "Explain simple ways of preserving food",
    ],
    explanation: [
      "A balanced diet is one that contains all the food groups in the right amounts. The energy-giving group, such as ugali, rice, maize and bananas, gives energy for work and play. The body-building group, such as beans, meat, milk and eggs, grows and repairs the body. The protective group, mainly fruits and vegetables, contains vitamins and minerals that fight germs and keep us healthy.",
      "A growing child needs more body-building foods than an adult. Eating only one food group, such as only ugali and sugar, is not balanced and can cause illness. Eating a variety of foods each day keeps the body healthy.",
      "Food hygiene means handling food safely so that germs do not make us sick. Always wash hands with soap before handling food and after using the latrine. Wash fruits and vegetables under clean running water. Cook meat, fish, eggs and milk thoroughly to kill germs. Cover cooked food so that flies and dust cannot land on it. Store leftovers in a cool, clean place or a fridge, and reheat them before eating.",
      "Food spoils because germs grow on it. We preserve food by removing what germs need. Drying removes water, so dried maize and fish last a long time. Salting or adding sugar draws water out of food. Refrigeration slows germ growth, and smoking adds chemicals that preserve fish and meat. Boiling or treating water kills germs in drinking water.",
    ],
    keyFacts: [
      {
        title: "Balanced diet",
        statement:
          "A diet containing energy-giving, body-building and protective foods.",
      },
      {
        title: "Food hygiene",
        statement:
          "Washing hands and food, cooking thoroughly, covering and storing food safely.",
      },
      {
        title: "Preservation",
        statement:
          "Drying, salting, refrigerating, smoking and boiling stop germs from spoiling food.",
      },
    ],
    workedExample: {
      problem:
        "A mother buys fresh fish at the market. Describe two safe ways to keep the fish fresh for several days.",
      diagram: hygieneFlow,
      steps: [
        "Fish spoils quickly in heat because germs grow on it.",
        "Drying the fish removes water, so germs cannot grow.",
        "Keeping it in a fridge or cool place slows germ growth.",
      ],
      answer:
        "Dry the fish in the sun or keep it refrigerated or in a cool place; both slow spoilage.",
    },
    commonMistakes: [
      "Thinking a balanced diet means eating a lot of food",
      "Eating with unwashed hands or unwashed fruits",
      "Leaving cooked food uncovered so flies land on it",
      "Thinking germs only grow in dirty homes, not on food",
    ],
    realLifeLink:
      "In Kenya, fish from Lake Victoria is preserved by sun-drying or smoking, maize is dried before storage, and milk is boiled or kept cool. These methods prevent diarrhoea and food poisoning.",
    diagrams: [foodGroupsTable, hygieneFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A diet that contains all food groups — energy-giving, body-building and protective — in the right amounts.",
    },
    {
      kind: "principle",
      title: "Food hygiene",
      statement:
        "Clean hands, clean food, thorough cooking and safe storage keep germs away from food.",
    },
    {
      kind: "principle",
      title: "Preservation",
      statement:
        "Preserving food removes water or slows germ growth so food lasts longer.",
    },
  ],
  questions: [
    q1(
      "st6a-diet-01",
      "foundation",
      "A balanced diet is one that:",
      mcq(
        [
          "Contains only energy-giving foods",
          "Contains all food groups in the right amounts",
          "Is the most expensive",
          "Contains only meat",
        ],
        1,
      ),
      "Contains all food groups in the right amounts",
      [
        "Balanced means variety of food groups.",
        "Energy, body-building and protective foods are all needed.",
      ],
    ),
    q1(
      "st6a-diet-02",
      "foundation",
      "Which food group gives most of the body's energy?",
      mcq(["Proteins", "Vitamins", "Carbohydrates", "Minerals"], 2),
      "Carbohydrates",
      [
        "Carbohydrates give quick energy.",
        "Ugali, rice and bananas are energy-giving foods.",
      ],
    ),
    q1(
      "st6a-diet-03",
      "foundation",
      "Which food group grows and repairs the body?",
      mcq(["Fats", "Proteins", "Sugars", "Water"], 1),
      "Proteins",
      [
        "Proteins are body-building.",
        "Beans, meat, milk and eggs belong to this group.",
      ],
    ),
    q1(
      "st6a-diet-04",
      "foundation",
      "Which food group fights germs and keeps us healthy?",
      mcq(["Energy-giving", "Body-building", "Protective", "Fatty"], 2),
      "Protective",
      [
        "Protective foods are fruits and vegetables.",
        "They contain vitamins and minerals.",
      ],
    ),
    q1(
      "st6a-diet-05",
      "foundation",
      "What should you do FIRST before handling food?",
      text(["wash hands", "wash your hands", "wash hands with soap"]),
      "Wash hands",
      ["Clean hands keep germs off food.", "Wash with soap and clean water."],
    ),
    q1(
      "st6a-diet-06",
      "foundation",
      "Why should cooked food be covered?",
      mcq(
        [
          "To make it taste better",
          "To keep flies, dust and germs away",
          "To cool it faster",
          "To make it heavier",
        ],
        1,
      ),
      "To keep flies, dust and germs away",
      ["Flies carry germs onto food.", "A cover keeps food clean."],
    ),
    q1(
      "st6a-diet-07",
      "foundation",
      "Why do we cook meat, fish and eggs thoroughly?",
      mcq(
        [
          "To make them bigger",
          "To kill harmful germs",
          "To remove all nutrients",
          "To make them sweet",
        ],
        1,
      ),
      "To kill harmful germs",
      ["Cooking heat kills germs.", "This prevents food poisoning."],
    ),
    q1(
      "st6a-diet-08",
      "foundation",
      "How does drying preserve food such as maize or fish?",
      mcq(
        [
          "It adds more water",
          "It removes water so germs cannot grow",
          "It makes food colder only",
          "It adds sugar",
        ],
        1,
      ),
      "It removes water so germs cannot grow",
      ["Germs need water to grow.", "Drying removes the water they need."],
    ),
    q1(
      "st6a-diet-09",
      "foundation",
      "Which water is safest to drink?",
      mcq(
        [
          "River water",
          "Puddle water",
          "Boiled or treated water",
          "Dirty drain water",
        ],
        2,
      ),
      "Boiled or treated water",
      ["Boiling kills germs in water.", "Treated water is also safe."],
    ),
    q1(
      "st6a-diet-10",
      "foundation",
      "Why is leftover cooked food kept in a fridge or cool place?",
      mcq(
        [
          "To make it taste better",
          "To slow the growth of germs",
          "To make it dry",
          "To add vitamins",
        ],
        1,
      ),
      "To slow the growth of germs",
      ["Germs grow slowly in cool places.", "This keeps food fresh longer."],
    ),
    q1(
      "st6a-diet-11",
      "foundation",
      "A meal of only ugali and sugar is missing which food groups?",
      text([
        "body-building and protective",
        "protein and vitamins",
        "body building and protective foods",
      ]),
      "Body-building and protective",
      [
        "Ugali and sugar only give energy.",
        "Protein and vitamins/minerals are missing.",
      ],
    ),
    q1(
      "st6a-diet-12",
      "foundation",
      "Why do we wash fruits and vegetables before eating them?",
      mcq(
        [
          "To make them sweeter",
          "To remove dirt and germs",
          "To cook them",
          "To remove all fibre",
        ],
        1,
      ),
      "To remove dirt and germs",
      [
        "Fruits may carry dirt and germs.",
        "Washing under clean water makes them safe.",
      ],
    ),
    bq({
      key: "st6a-diet-13",
      difficulty: "standard",
      prompt:
        "State two rules of food hygiene that every person should follow.",
      answer: text([
        "wash hands before handling food; cook food thoroughly",
        "wash hands and cover food",
        "wash food and store safely",
      ]),
      finalAnswer:
        "e.g. Wash hands with soap before handling food and cook food thoroughly.",
      steps: [
        [
          "Food hygiene keeps germs away from food.",
          "Recall the safe-handling rules.",
          "B1",
        ],
        [
          "Any two: wash hands, wash food, cook thoroughly, cover food, store safely, use clean water.",
          "Award 1 mark per correct rule, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct hygiene rules."],
    }),
    q1(
      "st6a-diet-14",
      "standard",
      "How does refrigeration preserve food?",
      mcq(
        [
          "It kills all germs instantly",
          "It slows the growth of germs",
          "It removes all water",
          "It adds sugar",
        ],
        1,
      ),
      "It slows the growth of germs",
      [
        "Cold slows germs but does not always kill them.",
        "Food lasts longer in a fridge.",
      ],
    ),
    q1(
      "st6a-diet-15",
      "standard",
      "Why is maize dried before it is stored?",
      mcq(
        [
          "To make it taste sweet",
          "To remove water so mould and germs cannot grow",
          "To make it heavier",
          "To add colour",
        ],
        1,
      ),
      "To remove water so mould and germs cannot grow",
      [
        "Germs and mould need moisture.",
        "Dry maize stores safely for a long time.",
      ],
    ),
    bq({
      key: "st6a-diet-16",
      difficulty: "standard",
      prompt: "Name two methods of preserving food.",
      answer: text([
        "drying and salting",
        "refrigeration and smoking",
        "drying and refrigeration",
        "salting and boiling",
        "smoking and drying",
      ]),
      finalAnswer: "e.g. Drying and salting",
      steps: [
        [
          "Preservation stops germs from spoiling food.",
          "Recall preservation methods.",
          "B1",
        ],
        [
          "Any two of drying, salting, refrigerating, smoking, boiling, adding sugar.",
          "Award 1 mark per correct method, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct methods."],
    }),
    q1(
      "st6a-diet-17",
      "standard",
      "Why should leftover food be reheated before eating?",
      mcq(
        [
          "To make it taste better only",
          "To kill any germs that grew while it was stored",
          "To remove all nutrients",
          "It is not necessary",
        ],
        1,
      ),
      "To kill any germs that grew while it was stored",
      ["Germs can grow on stored food.", "Reheating kills them."],
    ),
    q1(
      "st6a-diet-18",
      "standard",
      "Why does a growing child need a balanced diet more than a balanced adult?",
      mcq(
        [
          "Children do not need food",
          "The body is still growing and needs all nutrients",
          "Children only need energy foods",
          "Adults do not need vitamins",
        ],
        1,
      ),
      "The body is still growing and needs all nutrients",
      [
        "Growth needs protein, energy and protective nutrients.",
        "A child needs all three food groups.",
      ],
    ),
    q1(
      "st6a-diet-19",
      "standard",
      "Why do we need protective foods such as fruits and vegetables?",
      mcq(
        [
          "They give the most energy",
          "They contain vitamins and minerals that fight germs",
          "They build muscles",
          "They taste sweet",
        ],
        1,
      ),
      "They contain vitamins and minerals that fight germs",
      [
        "Protective foods keep us healthy.",
        "Vitamins and minerals are found in fruits and vegetables.",
      ],
    ),
    q1(
      "st6a-diet-20",
      "standard",
      "When buying food, what should you check?",
      mcq(
        [
          "Only the colour",
          "That it is clean, fresh and within its safe period",
          "Only the price",
          "Nothing",
        ],
        1,
      ),
      "That it is clean, fresh and within its safe period",
      [
        "Dirty or spoiled food can make us sick.",
        "Check cleanliness and freshness.",
      ],
    ),
    bq({
      key: "st6a-diet-21",
      difficulty: "standard",
      prompt:
        "Explain how flies can make people sick when they land on uncovered food.",
      answer: text([
        "flies carry germs on their bodies and legs and transfer them to food",
        "flies spread germs from dirt and waste onto food",
      ]),
      finalAnswer:
        "Flies carry germs on their bodies and legs and transfer them to the food, which can cause disease.",
      steps: [
        [
          "Flies land on dirt, waste and spoiled things.",
          "They pick up germs.",
          "M1",
        ],
        [
          "When they land on food they transfer germs.",
          "Eating contaminated food can cause illness.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-diet-22",
      "standard",
      "How do salt and sugar help preserve food?",
      mcq(
        [
          "They add water",
          "They draw water out so germs cannot grow",
          "They kill all germs instantly",
          "They make food colder",
        ],
        1,
      ),
      "They draw water out so germs cannot grow",
      [
        "Germs need moisture to grow.",
        "Salted or sugared food has less water.",
      ],
    ),
    q1(
      "st6a-diet-23",
      "standard",
      "What is the safest way to make river or well water safe to drink?",
      mcq(["Add sugar", "Boil it", "Leave it in the sun only", "Add salt"], 1),
      "Boil it",
      ["Boiling kills germs in water.", "Treating water also works."],
    ),
    q1(
      "st6a-diet-24",
      "standard",
      "Which is a BAD food-handling practice?",
      mcq(
        [
          "Washing hands before eating",
          "Eating with unwashed hands",
          "Covering cooked food",
          "Cooking meat thoroughly",
        ],
        1,
      ),
      "Eating with unwashed hands",
      ["Unwashed hands carry germs.", "This spreads disease."],
    ),
    bq({
      key: "st6a-diet-25",
      difficulty: "advanced",
      prompt:
        "Plan a balanced lunch for a school child and explain why each food is included.",
      answer: text([
        "ugali or rice, beans or fish, vegetables and fruit",
        "a balanced lunch with energy, body-building and protective foods",
      ]),
      finalAnswer:
        "e.g. Ugali (energy), beans or fish (protein), sukuma wiki and fruit (vitamins and minerals).",
      steps: [
        [
          "Choose an energy-giving food such as ugali, rice or maize.",
          "Carbohydrates give energy for the day.",
          "M1",
        ],
        [
          "Choose a body-building food such as beans, meat, fish or eggs.",
          "Proteins grow and repair the body.",
          "A1",
        ],
        [
          "Choose protective foods such as vegetables and fruit.",
          "Vitamins and minerals keep the child healthy.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible balanced lunch with all three groups."],
    }),
    q1(
      "st6a-diet-26",
      "advanced",
      "Why does food spoil faster in hot weather?",
      mcq(
        [
          "Germs grow faster in warmth",
          "Food gets heavier",
          "Water disappears",
          "Germs cannot grow in heat",
        ],
        0,
      ),
      "Germs grow faster in warmth",
      [
        "Warmth speeds up germ growth.",
        "This is why food needs refrigeration or preservation.",
      ],
    ),
    bq({
      key: "st6a-diet-27",
      difficulty: "advanced",
      prompt: "Compare drying and refrigeration as methods of preserving food.",
      answer: text([
        "drying removes water so germs cannot grow; refrigeration slows germ growth",
        "drying removes moisture; refrigeration keeps food cold",
      ]),
      finalAnswer:
        "Drying removes water so germs cannot grow at all; refrigeration only slows germ growth but keeps food fresh.",
      steps: [
        [
          "Drying removes water from the food.",
          "Germs need water, so they cannot grow.",
          "M1",
        ],
        [
          "Refrigeration slows germ growth by keeping food cold.",
          "Both preserve food but work differently.",
          "A1",
        ],
      ],
    }),
    q1(
      "st6a-diet-28",
      "advanced",
      "What illness can be caused by eating food contaminated with germs?",
      mcq(
        [
          "Malaria",
          "Diarrhoea or food poisoning",
          "A broken bone",
          "A cold only",
        ],
        1,
      ),
      "Diarrhoea or food poisoning",
      [
        "Germs in food cause stomach illness.",
        "Cholera and diarrhoea spread this way.",
      ],
    ),
    bq({
      key: "st6a-diet-29",
      difficulty: "advanced",
      prompt:
        "List three food hygiene practices that should be followed at home.",
      answer: text([
        "wash hands; wash food; cook thoroughly",
        "cover food; store safely; use clean water",
      ]),
      finalAnswer:
        "e.g. Wash hands before handling food, wash fruits and vegetables, and cook food thoroughly.",
      steps: [
        ["Hygiene keeps germs away from food.", "Recall safe practices.", "B1"],
        [
          "Any three: wash hands, wash food, cook thoroughly, cover food, store safely, use clean water, reheat leftovers.",
          "Award 1 mark per correct practice, max 3.",
          "A1",
        ],
      ],
      notes: ["Accept any three correct practices."],
    }),
    q1(
      "st6a-diet-30",
      "advanced",
      "What is the best way to keep fresh milk safe for the longest time?",
      mcq(
        [
          "Leave it in the sun",
          "Keep it covered at room temperature",
          "Boil it and keep it cool or refrigerated",
          "Add sugar only",
        ],
        2,
      ),
      "Boil it and keep it cool or refrigerated",
      [
        "Boiling kills germs; cool storage slows their growth.",
        "This keeps milk fresh longest.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const scitech6ExpandA: StrandSeed = {
  slug: "ecosystems-and-nutrition",
  title: "Ecosystems and Nutrition",
  subStrands: [
    {
      slug: "feeding-relationships",
      title: "Feeding Relationships",
      description:
        "How energy flows through food chains and food webs in Kenyan habitats.",
      concepts: [foodChains, foodWebs],
    },
    {
      slug: "nutrition",
      title: "Nutrition and Food",
      description:
        "Nutrients in food, balanced diets, food hygiene and preservation.",
      concepts: [nutrients, balancedDiet],
    },
  ],
};
