import type { StrandSeed } from "../../types.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Grade 4 Science and Technology, Strand: Living Things and their Environment.
 * Sub-strands: plants; animals; human digestive system. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const plantPartsTable = (missing: boolean) =>
  table(
    ["Part of the plant", "Function"],
    [
      [
        "Roots",
        "Hold the plant in the soil and take in water and mineral salts",
      ],
      ["Stem", "Holds up the plant and carries water and food"],
      ["Leaves", missing ? "?" : "Make food for the plant using sunlight"],
      ["Flower", "Makes seeds so that new plants can grow"],
    ],
    "Parts of a plant and what they do",
  );

const plantUsesTable = table(
  ["Use", "Example from Kenya"],
  [
    ["Food", "Maize, beans, sukuma wiki, bananas, mangoes"],
    ["Shelter and building", "Timber, grass for thatch, bamboo"],
    ["Fuel", "Firewood and charcoal for the jiko"],
    ["Medicine", "Aloe vera and neem leaves"],
    ["Clothing", "Cotton used to make cloth"],
    ["Cash crops", "Tea, coffee and sugarcane"],
  ],
  "Uses of plants",
);

const flowerDecision = (missing: boolean) =>
  net(
    "Flowering or non-flowering plant?",
    [
      ["plant", "Look at a plant, e.g. a bean plant or a fern", 0.5, 0, "leaf"],
      ["test", "Does it produce flowers?", 0.5, 0.52, "search", "decision"],
      [
        "flowering",
        missing ? "?" : "Flowering plant",
        0.08,
        1,
        "flower",
        "result",
      ],
      ["nonflowering", "Non-flowering plant", 0.92, 1, "sprout", "result"],
    ],
    [
      ["plant", "test", "Observe it closely"],
      ["test", "flowering", "Yes"],
      ["test", "nonflowering", "No"],
    ],
    missing
      ? []
      : [
          [
            "Look at the plant",
            "Choose any plant and look at it carefully, for example a maize plant, a bean plant, a fern or moss.",
            "leaf",
          ],
          [
            "Ask: does it make flowers?",
            "Flowering plants make flowers at some time in their life. The flowers later make fruits and seeds.",
            "search",
          ],
          [
            "Yes: flowering plant",
            "Maize, beans, mango trees and sukuma wiki are flowering plants. They grow seeds inside fruits.",
            "flower",
          ],
          [
            "No: non-flowering plant",
            "Ferns and mosses do not make flowers. They reproduce in other ways, such as by tiny spores.",
            "sprout",
          ],
        ],
    { aspect: 0.8, caption: "A decision chart for classifying plants." },
  );

const animalGroupsTable = table(
  ["Domestic animals", "Wild animals"],
  [
    ["Cow", "Lion"],
    ["Goat", "Elephant"],
    ["Hen", "Zebra"],
    ["Dog", "Giraffe"],
    ["Donkey", "Buffalo"],
  ],
  "Domestic and wild animals",
);

const vertebrateDecision = (missing: boolean) =>
  net(
    "Vertebrate or invertebrate?",
    [
      [
        "animal",
        "Look at an animal, e.g. a fish or a butterfly",
        0.5,
        0,
        "paw",
      ],
      ["test", "Does it have a backbone?", 0.5, 0.52, "bone", "decision"],
      ["vert", missing ? "?" : "Vertebrate", 0.08, 1, "fish", "result"],
      ["invert", "Invertebrate", 0.92, 1, "bug", "result"],
    ],
    [
      ["animal", "test", "Observe it"],
      ["test", "vert", "Yes"],
      ["test", "invert", "No"],
    ],
    missing
      ? []
      : [
          [
            "Look at the animal",
            "Pick an animal such as a cow, a tilapia from Lake Victoria, a grasshopper or an earthworm.",
            "paw",
          ],
          [
            "Ask: does it have a backbone?",
            "A backbone is a row of small bones down the back. You can feel it on your own back.",
            "bone",
          ],
          [
            "Yes: vertebrate",
            "Fish, frogs, snakes, birds and mammals such as cows have backbones. They are vertebrates.",
            "fish",
          ],
          [
            "No: invertebrate",
            "Insects, spiders, snails and worms have no backbone. They are invertebrates.",
            "bug",
          ],
        ],
    { aspect: 0.8, caption: "A decision chart for classifying animals." },
  );

const animalUsesTable = (missing: boolean) =>
  table(
    ["Animal", "What we get from it"],
    [
      ["Cow", "Milk and meat"],
      ["Hen", "Eggs and meat"],
      ["Sheep", "Wool and meat"],
      ["Bee", missing ? "?" : "Honey and wax"],
      ["Donkey", "Carries loads and pulls carts"],
      ["Dog", "Guards the home"],
    ],
    "Uses of animals",
  );

const animalCareTable = table(
  ["Need", "How we care for the animal"],
  [
    ["Food and water", "Give clean water and enough feed every day"],
    ["Shelter", "Build a clean, dry shed or house"],
    [
      "Health",
      "Dip, vaccinate and call the animal doctor (vet) when it is sick",
    ],
    [
      "Safety",
      "Fence or herd animals so that thieves and wild animals cannot harm them",
    ],
  ],
  "Caring for domestic animals",
);

const digestivePartsTable = (missing: boolean) =>
  table(
    ["Part", "Function"],
    [
      ["Mouth", "Teeth chew food; saliva softens it"],
      ["Oesophagus", "Carries food to the stomach"],
      [
        "Stomach",
        missing
          ? "?"
          : "Mixes food with juices and turns it into a thick liquid",
      ],
      ["Small intestine", "Digested food passes into the blood"],
      ["Large intestine", "Takes back water from undigested food"],
      ["Anus", "Passes out faeces"],
    ],
    "Parts of the digestive system",
  );

const foodPathFlow = (missing: boolean) =>
  flow(
    "The path of food through the body",
    [
      [
        "Mouth",
        "Teeth cut and grind the food. Saliva makes it soft and wet. The tongue pushes it to the back of the mouth.",
        "human",
      ],
      [
        "Oesophagus",
        "Muscles in this long tube squeeze the food down to the stomach. It is also called the food pipe.",
        "bubbles",
      ],
      missing
        ? ["?"]
        : [
            "Stomach",
            "The stomach churns the food and mixes it with juices. The food becomes a thick liquid.",
            "box",
          ],
      [
        "Small intestine",
        "Food is broken down fully here. Useful nutrients pass through the walls into the blood.",
        "droplet",
      ],
      [
        "Large intestine",
        "Water is taken back from the leftover food. The waste becomes solid faeces.",
        "recycle",
      ],
      ["Anus", "Faeces are passed out of the body through the anus.", "check"],
    ],
    { caption: "Food moves in one direction, from the mouth to the anus." },
  );

const careTable = table(
  ["Do", "Do not"],
  [
    ["Wash hands before eating", "Eat food that has fallen on the ground"],
    ["Chew food well", "Eat too fast"],
    [
      "Eat fruits, vegetables and ugali balanced with proteins",
      "Eat too many sweets and fried foods",
    ],
    ["Drink clean, boiled water", "Drink water from dirty streams"],
    ["Brush teeth twice a day", "Use teeth to open bottles"],
  ],
  "Caring for the digestive system",
);

/* ------------------------------------------------------------------ */
/* 1. Parts of a plant                                                */
/* ------------------------------------------------------------------ */

const plantParts = makeConcept({
  slug: "g4-parts-of-a-plant",
  title: "Parts of a plant and their functions",
  summary:
    "Name the main parts of a flowering plant, say what each part does, and tell flowering from non-flowering plants.",
  lesson: {
    objectives: [
      "Name the roots, stem, leaves, flower and fruit of a plant",
      "State the function of each part of a plant",
      "Classify plants as flowering or non-flowering",
    ],
    explanation: [
      "Most plants you see have the same main parts. The roots grow under the soil. The stem holds up the plant. The leaves are green and grow on the stem. Some plants also have flowers, which later make fruits and seeds. A maize plant, a bean plant and a mango tree all have these parts.",
      "Each part has a job. The roots hold the plant firmly in the soil. They also take in water and mineral salts. Some roots, like carrots and cassava, also store food. The stem carries water up from the roots and carries food to other parts. It also holds the leaves up to the sunlight.",
      "The leaves make food for the plant. They use sunlight, water and air to do this. That is why leaves are green and flat, so they can catch a lot of light. The flower makes seeds. After the flower is pollinated, it grows into a fruit that holds the seeds. When a seed is planted, it grows into a new plant.",
      "Plants can be sorted into two groups. Flowering plants make flowers, for example maize, beans, sukuma wiki and mango trees. Non-flowering plants never make flowers, for example ferns and mosses. Ferns grow in damp, shady places, such as near streams in the forest.",
    ],
    keyFacts: [
      {
        title: "Roots",
        statement:
          "Hold the plant in the soil and take in water and mineral salts.",
      },
      { title: "Leaves", statement: "Make food for the plant using sunlight." },
      {
        title: "Flowering plants",
        statement:
          "Make flowers, fruits and seeds. Ferns and mosses are non-flowering.",
      },
    ],
    workedExample: {
      problem:
        "A plant is lifted from the soil and its roots are put in coloured water. What job of the roots and stem does this show?",
      diagram: plantPartsTable(false),
      steps: [
        "The roots take in the coloured water.",
        "The stem carries the water up towards the leaves.",
        "So roots take in water and the stem carries it up.",
      ],
      answer: "Roots take in water and the stem carries it up the plant.",
    },
    commonMistakes: [
      "Thinking only the leaves are important; every part has a job",
      "Saying roots make the food; the leaves make the food",
      "Thinking that all plants have flowers; ferns and mosses do not",
    ],
    realLifeLink:
      "When you eat sukuma wiki you eat leaves, when you eat carrots you eat roots, and when you eat maize you eat seeds. Farmers in Kenya plant seeds in the soil so that new plants can grow.",
    diagrams: [
      img(
        IMG.plantParts,
        "A plant showing its roots, stem, leaves and flower",
        "The main parts of a plant.",
      ),
      plantPartsTable(false),
      flowerDecision(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Flowering plant",
      statement:
        "A flowering plant makes flowers, which later make fruits and seeds.",
    },
    {
      kind: "property",
      title: "Function of leaves",
      statement: "Leaves make food for the plant using sunlight.",
    },
  ],
  questions: [
    vq({
      key: "st4-plants-1",
      difficulty: "foundation",
      prompt: "Which part of a plant holds it firmly in the soil?",
      answer: mcq(["Leaf", "Root", "Flower", "Fruit"], 1),
      finalAnswer: "Root",
      steps: [
        s(
          "Roots grow into the soil",
          "They hold the plant firmly in place.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-plants-2",
      difficulty: "foundation",
      prompt: "Name the part of the plant that makes food using sunlight.",
      answer: {
        type: "text",
        accepted: ["leaf", "leaves", "the leaf", "the leaves", "a leaf"],
      },
      finalAnswer: "Leaves",
      steps: [
        s("Leaves make food", "They are green and catch sunlight.", "B1"),
      ],
    }),
    vq({
      key: "st4-plants-3",
      difficulty: "standard",
      prompt:
        "Look at the picture of a plant. Which part carries water from the roots to the leaves?",
      diagram: img(
        IMG.plantParts,
        "A plant showing its roots, stem, leaves and flower",
        "Parts of a plant.",
      ),
      answer: mcq(["Stem", "Flower", "Seed", "Fruit"], 0),
      finalAnswer: "Stem",
      steps: [
        s(
          "The stem joins the roots to the leaves",
          "Water must travel through it.",
          "M1",
        ),
        s("So the stem carries the water", "It also holds the plant up.", "A1"),
      ],
    }),
    vq({
      key: "st4-plants-4",
      difficulty: "standard",
      prompt: "Use the table. What is the function of leaves?",
      diagram: plantPartsTable(true),
      answer: mcq(
        [
          "Make food for the plant",
          "Hold the plant in the soil",
          "Make seeds",
          "Take in water",
        ],
        0,
      ),
      finalAnswer: "Make food for the plant",
      steps: [
        s(
          "Roots, stem and flower already have jobs in the table",
          "So the missing job belongs to leaves.",
          "M1",
        ),
        s(
          "Leaves make food using sunlight",
          "This fills the box marked ?.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-plants-5",
      difficulty: "standard",
      prompt:
        "A bean plant has flowers and later makes pods. Use the decision chart. What goes in the box marked ?",
      diagram: flowerDecision(true),
      answer: mcq(
        ["Non-flowering plant", "Flowering plant", "An animal", "A fern"],
        1,
      ),
      finalAnswer: "Flowering plant",
      steps: [
        s(
          "The bean plant makes flowers",
          "So the answer to the question in the chart is Yes.",
          "M1",
        ),
        s("Yes leads to flowering plant", "This fills the box.", "A1"),
      ],
    }),
    vq({
      key: "st4-plants-6",
      difficulty: "advanced",
      prompt:
        "A fern grows near a stream in a forest and a maize plant grows in a shamba. Which statement is correct?",
      answer: mcq(
        [
          "Both are flowering plants",
          "Both are non-flowering plants",
          "The fern is non-flowering and the maize is flowering",
          "The fern is flowering and the maize is non-flowering",
        ],
        2,
      ),
      finalAnswer: "The fern is non-flowering and the maize is flowering",
      steps: [
        s("Ferns never make flowers", "So the fern is non-flowering.", "M1"),
        s(
          "Maize makes flowers and seeds",
          "So maize is a flowering plant.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Uses of plants                                                  */
/* ------------------------------------------------------------------ */

const plantUses = makeConcept({
  slug: "g4-uses-of-plants",
  title: "Uses of plants",
  summary:
    "Describe how people use plants for food, shelter, fuel, medicine, clothing and money, and why we should protect them.",
  lesson: {
    objectives: [
      "Give examples of how people use plants",
      "Name the plant part that we eat in different foods",
      "Explain why we should take care of plants",
    ],
    explanation: [
      "Plants are very useful to people and animals. We get most of our food from plants. We eat the leaves of sukuma wiki, the roots of carrots and sweet potatoes, the seeds of maize and beans, and the fruits of mangoes and bananas. Animals such as cows and goats also eat plants.",
      "People use plants for many other things. Wood from trees is used to build houses and make furniture. Grass is used to thatch roofs. Firewood and charcoal are used as fuel in the jiko for cooking. Cotton plants give fibre that is made into cloth. Some plants give medicine, such as aloe vera for treating burns.",
      "Plants also help us earn money. Farmers in Kenya grow tea in Kericho, coffee in Nyeri and sugarcane in Kisumu. These are called cash crops. They are sold in Kenya and in other countries. Plants also give us shade, clean air and homes for birds and insects.",
      "We must take good care of plants. We should plant trees to replace the ones we cut. We should not cut trees without need. We should water young plants and keep animals away from them. Trees also hold the soil together so that rain does not wash it away.",
    ],
    keyFacts: [
      {
        title: "Food from plants",
        statement:
          "We eat leaves, roots, seeds and fruits from different plants.",
      },
      {
        title: "Other uses",
        statement: "Plants give timber, fuel, medicine, cloth and cash crops.",
      },
      {
        title: "Caring for plants",
        statement:
          "We plant trees, water young plants and avoid cutting trees without need.",
      },
    ],
    workedExample: {
      problem:
        "Name the part of the plant that we eat when we eat (a) sukuma wiki (b) carrots (c) beans.",
      diagram: plantUsesTable,
      steps: [
        "Sukuma wiki is made of leaves.",
        "Carrots grow under the ground, so they are roots.",
        "Beans are the seeds of the bean plant.",
      ],
      answer: "(a) leaves (b) roots (c) seeds",
    },
    commonMistakes: [
      "Thinking plants are only used as food",
      "Cutting trees but not planting new ones",
      "Thinking that all roots are eaten; most roots cannot be eaten",
    ],
    realLifeLink:
      "Many families cook with firewood on the jiko, build with timber, and earn money from tea, coffee or vegetables. Schools plant trees on Tree Planting Day to protect the environment.",
    diagrams: [
      plantUsesTable,
      img(
        IMG.savanna,
        "Trees and grass on an African savanna",
        "Trees and grass give food and shelter to animals and people.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Plants meet our needs",
      statement:
        "Plants give us food, shelter, fuel, medicine, clothing and money.",
    },
    {
      kind: "principle",
      title: "Protect plants",
      statement:
        "We must plant new trees and avoid cutting trees without need.",
    },
  ],
  questions: [
    vq({
      key: "st4-plants-7",
      difficulty: "foundation",
      prompt: "Which of these is a plant that we eat as a fruit?",
      answer: mcq(["Mango", "Carrot", "Sukuma wiki", "Maize flour"], 0),
      finalAnswer: "Mango",
      steps: [
        s(
          "A mango is the fruit of the mango tree",
          "The others are roots, leaves or seeds.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-plants-8",
      difficulty: "foundation",
      prompt: "Name one plant that is used as fuel in the jiko.",
      answer: {
        type: "text",
        accepted: [
          "firewood",
          "wood",
          "charcoal",
          "trees",
          "tree",
          "dry sticks",
          "sticks",
        ],
      },
      finalAnswer: "Firewood (or charcoal)",
      steps: [
        s(
          "Firewood and charcoal come from trees",
          "They burn to give heat for cooking.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-plants-9",
      difficulty: "standard",
      prompt: "Use the table. Which plant gives the fibre used to make cloth?",
      diagram: plantUsesTable,
      answer: mcq(["Tea", "Cotton", "Aloe vera", "Bamboo"], 1),
      finalAnswer: "Cotton",
      steps: [
        s("Find clothing in the table", "The example given is cotton.", "M1"),
        s("Cotton gives fibre for cloth", "So the answer is cotton.", "A1"),
      ],
    }),
    vq({
      key: "st4-plants-10",
      difficulty: "standard",
      prompt: "Which part of the plant do we eat when we eat sweet potatoes?",
      answer: {
        type: "text",
        accepted: [
          "root",
          "roots",
          "the root",
          "tuber",
          "storage root",
          "the roots",
        ],
      },
      finalAnswer: "The root",
      steps: [
        s(
          "Sweet potatoes grow under the ground",
          "Parts under the ground are roots.",
          "M1",
        ),
        s("They store food", "So the root is the answer.", "A1"),
      ],
    }),
    vq({
      key: "st4-plants-11",
      difficulty: "standard",
      prompt:
        "A farmer in Kericho sells tea leaves to earn money. What do we call a plant grown for sale like this?",
      answer: mcq(["A weed", "A cash crop", "A fern", "A wild plant"], 1),
      finalAnswer: "A cash crop",
      steps: [
        s("Tea is grown to be sold", "It earns money for the farmer.", "M1"),
        s(
          "Plants grown for sale are cash crops",
          "Coffee and sugarcane are other examples.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-plants-12",
      difficulty: "advanced",
      prompt:
        "A school has 30 tree seedlings. Each class of 3 classes plants 8 seedlings. How many seedlings are left to plant?",
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [
        s(
          "3 classes planted 3 x 8 = 24 seedlings",
          "Multiply the classes by the seedlings.",
          "M1",
        ),
        s("30 - 24 = 6 seedlings left", "Subtract from the total.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Domestic and wild animals                                       */
/* ------------------------------------------------------------------ */

const animalTypes = makeConcept({
  slug: "g4-domestic-and-wild-animals",
  title: "Domestic and wild animals; vertebrates and invertebrates",
  summary:
    "Tell domestic from wild animals and sort animals into vertebrates and invertebrates.",
  lesson: {
    objectives: [
      "Give examples of domestic and wild animals",
      "Explain the difference between vertebrates and invertebrates",
      "Classify animals using a decision chart",
    ],
    explanation: [
      "Domestic animals are kept by people. They live at home or on a farm and depend on people for food, water and shelter. Cows, goats, sheep, hens, dogs and donkeys are domestic animals. Wild animals live freely in the forest, bush or water. They find their own food and shelter. Lions, elephants, zebras and giraffes are wild animals. Many of them live in national parks such as Maasai Mara.",
      "Animals can also be sorted by their bodies. A vertebrate has a backbone. You have a backbone too. You can feel it down the middle of your back. Fish, frogs, snakes, birds and mammals are vertebrates. A tilapia from Lake Victoria, a hen and a cow are all vertebrates.",
      "An invertebrate has no backbone. Most animals in the world are invertebrates. Insects such as butterflies and grasshoppers are invertebrates. So are spiders, snails and earthworms. Their bodies may be soft or may have a hard covering on the outside.",
      "To classify an animal, we ask one simple question: does it have a backbone? If yes, it is a vertebrate. If no, it is an invertebrate. Remember that an animal can be both domestic and a vertebrate, for example a cow. The groups are about different things: where it lives and what its body is like.",
    ],
    keyFacts: [
      {
        title: "Domestic animals",
        statement: "Kept by people, for example cows, goats and hens.",
      },
      {
        title: "Wild animals",
        statement:
          "Live freely and find their own food, for example lions and zebras.",
      },
      {
        title: "Vertebrates and invertebrates",
        statement: "Vertebrates have a backbone; invertebrates do not.",
      },
    ],
    workedExample: {
      problem:
        "Classify a grasshopper and a tilapia as vertebrate or invertebrate.",
      diagram: vertebrateDecision(false),
      steps: [
        "A grasshopper has no backbone, so it is an invertebrate.",
        "A tilapia is a fish and has a backbone, so it is a vertebrate.",
      ],
      answer: "Grasshopper: invertebrate. Tilapia: vertebrate.",
    },
    commonMistakes: [
      "Thinking that all small animals are invertebrates; a small fish is a vertebrate",
      "Saying that a wild animal cannot be a vertebrate; lions are vertebrates",
      "Mixing up the groups: domestic and wild is about where animals live, vertebrate is about the backbone",
    ],
    realLifeLink:
      "At home you keep domestic animals such as hens and goats, while in Maasai Mara you see wild animals. Fish at Lake Victoria are vertebrates, and termites in the soil are invertebrates.",
    diagrams: [
      animalGroupsTable,
      vertebrateDecision(false),
      img(
        IMG.invertebrates,
        "Animals without backbones such as insects, a snail and a worm",
        "Invertebrates do not have a backbone.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Vertebrate",
      statement: "A vertebrate is an animal that has a backbone.",
    },
    {
      kind: "definition",
      title: "Invertebrate",
      statement: "An invertebrate is an animal that has no backbone.",
    },
  ],
  questions: [
    vq({
      key: "st4-animals-1",
      difficulty: "foundation",
      prompt: "Which of these is a domestic animal?",
      diagram: animalGroupsTable,
      answer: mcq(["Lion", "Goat", "Zebra", "Giraffe"], 1),
      finalAnswer: "Goat",
      steps: [
        s(
          "People keep goats at home",
          "The others live freely in the wild.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-animals-2",
      difficulty: "foundation",
      prompt: "What do we call an animal that has a backbone?",
      answer: {
        type: "text",
        accepted: ["vertebrate", "a vertebrate", "vertebrates"],
      },
      finalAnswer: "Vertebrate",
      steps: [
        s(
          "An animal with a backbone is a vertebrate",
          "Fish and cows are examples.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-animals-3",
      difficulty: "standard",
      prompt: "Which of these animals is an invertebrate?",
      answer: mcq(["Tilapia", "Hen", "Earthworm", "Frog"], 2),
      finalAnswer: "Earthworm",
      steps: [
        s(
          "An invertebrate has no backbone",
          "A worm has a soft body without bones.",
          "M1",
        ),
        s(
          "The others all have backbones",
          "So the earthworm is the answer.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-animals-4",
      difficulty: "standard",
      prompt:
        "Use the decision chart. A cow has a backbone. What goes in the box marked ?",
      diagram: vertebrateDecision(true),
      answer: mcq(["Invertebrate", "Vertebrate", "Plant", "Insect"], 1),
      finalAnswer: "Vertebrate",
      steps: [
        s(
          "The cow has a backbone",
          "So the answer to the question is Yes.",
          "M1",
        ),
        s("Yes leads to vertebrate", "This fills the box.", "A1"),
      ],
    }),
    vq({
      key: "st4-animals-5",
      difficulty: "standard",
      prompt:
        "A grasshopper, a spider and a snail are all invertebrates. What do they have in common?",
      answer: mcq(
        [
          "They all have wings",
          "They all live in water",
          "They have no backbone",
          "They are all domestic animals",
        ],
        2,
      ),
      finalAnswer: "They have no backbone",
      steps: [
        s(
          "Invertebrates are animals without a backbone",
          "That is what they share.",
          "M1",
        ),
        s("Other features differ", "Only some have wings or shells.", "A1"),
      ],
    }),
    vq({
      key: "st4-animals-6",
      difficulty: "advanced",
      prompt:
        "A farmer keeps 12 hens, 5 goats and 3 cows. How many vertebrate domestic animals does she keep in all?",
      answer: { type: "numeric", value: 20 },
      finalAnswer: "20",
      steps: [
        s(
          "Hens, goats and cows all have backbones and are kept at home",
          "So all are domestic vertebrates.",
          "M1",
        ),
        s("12 + 5 + 3 = 20", "Add the numbers.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Uses and care of animals                                        */
/* ------------------------------------------------------------------ */

const animalCare = makeConcept({
  slug: "g4-uses-and-care-of-animals",
  title: "Uses and care of animals",
  summary:
    "Describe what we get from animals and how to care for domestic animals.",
  lesson: {
    objectives: [
      "State the uses of domestic and wild animals",
      "Describe how to care for domestic animals",
      "Explain why we should protect wild animals",
    ],
    explanation: [
      "Animals are useful to people. Cows and goats give us milk and meat. Hens give us eggs and meat. Sheep give wool. Bees give honey. Donkeys and oxen carry loads and pull ploughs and carts. Dogs guard homes. Animal skins are used to make leather for shoes and bags. Animal waste (dung) is used as manure to help crops grow.",
      "Wild animals are useful too. Tourists from many countries come to see the lions, elephants and zebras in Kenya's national parks. The money they spend helps many Kenyans. Wild animals also take part in food chains and help keep nature in balance.",
      "Domestic animals depend on us, so we must care for them. They need clean water and enough food every day. They need a clean, dry shelter, such as a shed for cows and a house for hens. They need to be kept healthy by dipping, vaccination and visits from the animal doctor (veterinarian) when they are sick.",
      "We should be kind to animals and not beat them. Animals kept in the open should be herded or fenced. We must also protect wild animals. We should not kill them or hunt them illegally. Wildlife parks and game reserves are safe places where they can live.",
    ],
    keyFacts: [
      {
        title: "Animal products",
        statement:
          "Milk, meat, eggs, wool, honey and leather come from animals.",
      },
      {
        title: "Care of domestic animals",
        statement: "Give food, clean water, shelter and treatment when sick.",
      },
      {
        title: "Wild animals",
        statement:
          "They bring tourists and keep nature in balance, so we protect them.",
      },
    ],
    workedExample: {
      problem:
        "Hens give us eggs. Name two things a farmer must do to care for the hens.",
      diagram: animalCareTable,
      steps: [
        "Hens need food and clean water every day.",
        "Hens need a clean, dry house that is safe from thieves and wild animals.",
      ],
      answer: "Give them food and water, and keep them in a clean, safe house.",
    },
    commonMistakes: [
      "Thinking that animals only give us meat",
      "Forgetting to give clean water to animals",
      "Hunting wild animals for fun",
    ],
    realLifeLink:
      "Many Kenyan families depend on cows for milk, hens for eggs and bees for honey. Tourism to Maasai Mara and Amboseli gives jobs to people near the parks.",
    diagrams: [
      animalUsesTable(false),
      animalCareTable,
      img(
        IMG.savanna,
        "Wild animals in the savanna",
        "Wild animals attract tourists and keep nature in balance.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Care for animals",
      statement:
        "Domestic animals need food, water, shelter and treatment when sick.",
    },
    {
      kind: "principle",
      title: "Protect wildlife",
      statement: "Wild animals should be protected in parks and reserves.",
    },
  ],
  questions: [
    vq({
      key: "st4-animals-7",
      difficulty: "foundation",
      prompt: "Which animal gives us eggs?",
      answer: mcq(["Cow", "Hen", "Sheep", "Donkey"], 1),
      finalAnswer: "Hen",
      steps: [s("Hens lay eggs", "Cows, sheep and donkeys do not.", "B1")],
    }),
    vq({
      key: "st4-animals-8",
      difficulty: "foundation",
      prompt: "Name one thing that cows give us.",
      answer: {
        type: "text",
        accepted: ["milk", "meat", "leather", "manure", "dung", "skin", "beef"],
      },
      finalAnswer: "Milk (or meat)",
      steps: [
        s("Cows give milk and meat", "Dung and skins are also used.", "B1"),
      ],
    }),
    vq({
      key: "st4-animals-9",
      difficulty: "standard",
      prompt: "Use the table. What do we get from bees?",
      diagram: animalUsesTable(true),
      answer: mcq(["Wool", "Eggs", "Honey", "Milk"], 2),
      finalAnswer: "Honey",
      steps: [
        s(
          "Bees make something sweet in their hives",
          "The box shows what bees give.",
          "M1",
        ),
        s("This is honey (and wax)", "So honey fills the box.", "A1"),
      ],
    }),
    vq({
      key: "st4-animals-10",
      difficulty: "standard",
      prompt: "A farmer's goat is sick. What should he do?",
      answer: mcq(
        [
          "Leave it alone",
          "Call the animal doctor",
          "Stop giving it water",
          "Chase it away",
        ],
        1,
      ),
      finalAnswer: "Call the animal doctor (veterinarian)",
      steps: [
        s(
          "A sick animal needs treatment",
          "A vet knows how to treat animals.",
          "M1",
        ),
        s("Call the animal doctor", "This is part of good animal care.", "A1"),
      ],
    }),
    vq({
      key: "st4-animals-11",
      difficulty: "standard",
      prompt: "Why do many tourists visit Maasai Mara?",
      answer: mcq(
        [
          "To see wild animals",
          "To buy hens",
          "To plant trees",
          "To milk cows",
        ],
        0,
      ),
      finalAnswer: "To see wild animals",
      steps: [
        s(
          "Maasai Mara is a national park",
          "Wild animals live there freely.",
          "M1",
        ),
        s("Tourists come to see them", "This earns money for Kenya.", "A1"),
      ],
    }),
    vq({
      key: "st4-animals-12",
      difficulty: "advanced",
      prompt:
        "One cow gives 4 litres of milk each day. A family has 3 cows. How many litres of milk do they get in 2 days?",
      answer: { type: "numeric", value: 24 },
      finalAnswer: "24",
      steps: [
        s(
          "In one day: 3 x 4 = 12 litres",
          "Multiply the cows by the litres.",
          "M1",
        ),
        s("In two days: 12 x 2 = 24 litres", "Double the daily amount.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Parts of the digestive system                                   */
/* ------------------------------------------------------------------ */

const digestiveParts = makeConcept({
  slug: "g4-digestive-parts-and-functions",
  title: "Parts of the digestive system and their functions",
  summary:
    "Name the main parts of the human digestive system and say what each part does.",
  lesson: {
    objectives: [
      "Name the main parts of the digestive system",
      "State the function of each part",
      "Explain why we need to digest food",
    ],
    explanation: [
      "The food we eat, such as ugali, rice and sukuma wiki, is too big for the body to use. Digestion is the breaking down of food into very small parts that the body can use. The parts of the body that do this make up the digestive system.",
      "Digestion starts in the mouth. Teeth cut and grind food into small pieces. The tongue moves the food around. Saliva, which is made in the mouth, makes the food soft and wet. Adults have 32 permanent teeth. The soft food is then swallowed and goes down the oesophagus, a long tube that squeezes food into the stomach.",
      "The stomach is like a bag with strong walls. It churns the food and mixes it with juices, which turn it into a thick liquid. The food then moves to the small intestine. This is a very long, coiled tube. Here the food is broken down fully, and the useful parts, called nutrients, pass into the blood. The blood carries them to all parts of the body.",
      "What the body cannot use moves into the large intestine. This part takes back water from the waste. The waste becomes solid and is called faeces. It is stored in the rectum and passed out through the anus. The body needs all these parts to work together.",
    ],
    keyFacts: [
      {
        title: "Digestion",
        statement: "Breaking down food into small parts that the body can use.",
      },
      {
        title: "Small intestine",
        statement: "Nutrients from digested food pass into the blood here.",
      },
      {
        title: "Large intestine",
        statement: "Takes back water from waste, which becomes faeces.",
      },
    ],
    workedExample: {
      problem:
        "Which part of the digestive system takes useful nutrients into the blood, and which takes back water?",
      diagram: digestivePartsTable(false),
      steps: [
        "Find the nutrients in the table; they pass into the blood in the small intestine.",
        "Water is taken back from waste in the large intestine.",
      ],
      answer: "Small intestine (nutrients); large intestine (water).",
    },
    commonMistakes: [
      "Saying that digestion starts in the stomach; it starts in the mouth",
      "Mixing up the small and large intestine; the small intestine is longer but narrower",
      "Thinking food goes into the lungs; food goes down the food pipe",
    ],
    realLifeLink:
      "When you chew your ugali well, you help your digestive system work easily. A snack eaten at break time moves through your body and gives you energy for the afternoon lessons.",
    diagrams: [
      img(
        IMG.digestiveSimple,
        "A simple picture of the human digestive system",
        "The main parts of the digestive system.",
      ),
      digestivePartsTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Digestion",
      statement:
        "Digestion is the breaking down of food into small parts that the body can use.",
    },
    {
      kind: "property",
      title: "Small intestine",
      statement: "Nutrients pass from the small intestine into the blood.",
    },
  ],
  questions: [
    vq({
      key: "st4-digest-1",
      difficulty: "foundation",
      prompt: "In which part of the body does digestion start?",
      answer: mcq(["Stomach", "Mouth", "Anus", "Large intestine"], 1),
      finalAnswer: "Mouth",
      steps: [
        s(
          "Teeth and saliva begin digestion",
          "This happens in the mouth.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-2",
      difficulty: "foundation",
      prompt:
        "What is the name of the long tube that carries food from the mouth to the stomach?",
      answer: {
        type: "text",
        accepted: [
          "oesophagus",
          "esophagus",
          "food pipe",
          "the oesophagus",
          "gullet",
        ],
      },
      finalAnswer: "Oesophagus (food pipe)",
      steps: [
        s(
          "The oesophagus joins the mouth to the stomach",
          "It squeezes food down.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-3",
      difficulty: "standard",
      prompt:
        "Use the picture. Which part makes food into a thick liquid by churning it with juices?",
      diagram: img(
        IMG.digestiveSimple,
        "A simple picture of the human digestive system",
        "Parts of the digestive system.",
      ),
      answer: mcq(["Mouth", "Small intestine", "Stomach", "Anus"], 2),
      finalAnswer: "Stomach",
      steps: [
        s("The stomach is a strong bag", "It churns the food.", "M1"),
        s(
          "It mixes the food with juices",
          "The food becomes a thick liquid.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-4",
      difficulty: "standard",
      prompt: "Use the table. What is the function of the stomach?",
      diagram: digestivePartsTable(true),
      answer: mcq(
        [
          "Takes back water",
          "Passes out faeces",
          "Carries food to the stomach",
          "Mixes food with juices and makes it a thick liquid",
        ],
        3,
      ),
      finalAnswer: "Mixes food with juices and makes it a thick liquid",
      steps: [
        s(
          "The other parts already have different jobs",
          "So the missing job belongs to the stomach.",
          "M1",
        ),
        s(
          "The stomach churns food with juices",
          "This fills the box marked ?.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-5",
      difficulty: "standard",
      prompt: "How many permanent teeth does an adult usually have?",
      answer: { type: "numeric", value: 32 },
      finalAnswer: "32",
      steps: [
        s("Adults have 32 permanent teeth", "Teeth cut and grind food.", "B1"),
      ],
    }),
    vq({
      key: "st4-digest-6",
      difficulty: "advanced",
      prompt:
        "A girl's body takes useful nutrients from food into her blood. In which part does this happen, and why is it important?",
      answer: mcq(
        [
          "Mouth, because teeth make food small",
          "Small intestine, because the blood carries nutrients to all parts of the body",
          "Anus, because it passes out food",
          "Large intestine, because it makes saliva",
        ],
        1,
      ),
      finalAnswer:
        "Small intestine, because the blood carries nutrients to all parts of the body",
      steps: [
        s(
          "Nutrients pass into the blood in the small intestine",
          "This is where digestion is completed.",
          "M1",
        ),
        s(
          "The blood carries them around the body",
          "The body uses them for energy and growth.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Path of food and care of the digestive system                   */
/* ------------------------------------------------------------------ */

const foodPath = makeConcept({
  slug: "g4-path-of-food-and-care",
  title: "Path of food and care of the digestive system",
  summary:
    "Follow food from the mouth to the anus and learn how to keep the digestive system healthy.",
  lesson: {
    objectives: [
      "Describe the order in which food moves through the digestive system",
      "Explain how to care for the digestive system",
      "Name problems caused by poor hygiene and diet",
    ],
    explanation: [
      "Food moves through the body in one direction. It enters the mouth, is chewed and mixed with saliva, and is swallowed. It goes down the oesophagus to the stomach, where it becomes a thick liquid. Next it goes to the small intestine, where nutrients pass into the blood. The waste goes into the large intestine and leaves the body through the anus.",
      "To keep the digestive system healthy, we must eat well. We should eat a balanced diet with energy foods like ugali, body-building foods like beans and fish, and protective foods like fruits and vegetables. We should chew our food well and eat slowly. We should drink plenty of clean, safe water, which helps waste to move along.",
      "Hygiene is also very important. We must wash our hands with soap and water before eating and after using the toilet. We should wash fruits and vegetables before eating them. We should drink only boiled or treated water, and keep food covered to protect it from flies. We should brush our teeth twice a day to keep them strong.",
      "When we are careless, we can get sick. Dirty hands and water can cause diarrhoea, typhoid and cholera. Eating too many sweets harms our teeth. Eating too fast can cause tummy ache. If you have severe stomach pain or diarrhoea, tell an adult and go to a health centre. Drinking more clean water helps replace the water lost.",
    ],
    keyFacts: [
      {
        title: "Path of food",
        statement:
          "Mouth, oesophagus, stomach, small intestine, large intestine, anus.",
      },
      {
        title: "Care of the system",
        statement:
          "Eat a balanced diet, chew well, drink clean water and wash hands.",
      },
      {
        title: "Illnesses",
        statement:
          "Dirty hands and water can cause diarrhoea, typhoid and cholera.",
      },
    ],
    workedExample: {
      problem:
        "Put these parts in the order that food passes through them: stomach, mouth, anus, oesophagus.",
      diagram: foodPathFlow(false),
      steps: [
        "Food enters at the mouth.",
        "It passes down the oesophagus to the stomach.",
        "Waste leaves the body through the anus at the end.",
      ],
      answer: "Mouth, oesophagus, stomach, anus.",
    },
    commonMistakes: [
      "Thinking that food goes into the lungs or the heart",
      "Forgetting to wash hands before eating",
      "Drinking water from untreated sources",
    ],
    realLifeLink:
      "At school we wash hands before meals and drink boiled water. At home, covering food and using a clean latrine helps prevent stomach illnesses such as cholera and typhoid.",
    diagrams: [
      foodPathFlow(false),
      careTable,
      img(
        IMG.digestiveSimple,
        "A simple picture of the human digestive system",
        "Follow the food from the mouth to the anus.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Food path",
      statement:
        "Food moves from the mouth to the oesophagus, stomach, small intestine, large intestine and anus.",
    },
    {
      kind: "principle",
      title: "Care of the digestive system",
      statement:
        "Wash hands, eat a balanced diet and drink clean water to keep the digestive system healthy.",
    },
  ],
  questions: [
    vq({
      key: "st4-digest-7",
      difficulty: "foundation",
      prompt: "Which of these should you do before eating?",
      answer: mcq(
        [
          "Run around",
          "Wash your hands with soap",
          "Eat quickly",
          "Drink dirty water",
        ],
        1,
      ),
      finalAnswer: "Wash your hands with soap",
      steps: [
        s(
          "Clean hands do not carry germs into the mouth",
          "This protects the digestive system.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-8",
      difficulty: "foundation",
      prompt: "Which organ comes after the mouth in the path of food?",
      answer: {
        type: "text",
        accepted: [
          "oesophagus",
          "esophagus",
          "food pipe",
          "the oesophagus",
          "gullet",
        ],
      },
      finalAnswer: "Oesophagus",
      steps: [
        s(
          "Swallowed food goes down the oesophagus",
          "Then it reaches the stomach.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-9",
      difficulty: "standard",
      prompt:
        "The flow chart shows the path of food. Which part is missing in the box marked ?",
      diagram: foodPathFlow(true),
      answer: mcq(["Lungs", "Heart", "Stomach", "Anus"], 2),
      finalAnswer: "Stomach",
      steps: [
        s(
          "The step comes after the oesophagus and before the small intestine",
          "Food must be mixed with juices there.",
          "M1",
        ),
        s("That part is the stomach", "So the answer is stomach.", "A1"),
      ],
    }),
    vq({
      key: "st4-digest-10",
      difficulty: "standard",
      prompt:
        "Use the flow chart. How many parts does food pass through from the mouth to the anus?",
      diagram: foodPathFlow(false),
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [
        s(
          "Count the boxes in the flow chart",
          "Mouth, oesophagus, stomach, small intestine, large intestine and anus.",
          "M1",
        ),
        s("There are 6 parts", "So the answer is 6.", "A1"),
      ],
    }),
    vq({
      key: "st4-digest-11",
      difficulty: "standard",
      prompt: "Which action helps to keep the digestive system healthy?",
      diagram: careTable,
      answer: mcq(
        [
          "Drinking water from a dirty stream",
          "Eating food that has fallen on the ground",
          "Drinking boiled or treated water",
          "Skipping meals every day",
        ],
        2,
      ),
      finalAnswer: "Drinking boiled or treated water",
      steps: [
        s(
          "Dirty water carries germs",
          "It can cause diarrhoea or cholera.",
          "M1",
        ),
        s(
          "Boiled or treated water is safe",
          "So it keeps the system healthy.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st4-digest-12",
      difficulty: "advanced",
      prompt:
        "A boy eats mandazi with dirty hands and later has diarrhoea. Explain what went wrong and what he should do next time.",
      answer: {
        type: "text",
        accepted: [
          "wash hands before eating",
          "dirty hands carried germs, wash hands with soap",
          "germs from dirty hands; wash hands with soap and water before eating",
          "he should wash his hands",
          "wash hands with soap and water",
        ],
      },
      finalAnswer:
        "Germs from his dirty hands got into his food; he should wash his hands with soap and water before eating.",
      steps: [
        s(
          "Dirty hands carry germs to the mouth",
          "The germs cause the illness.",
          "M1",
        ),
        s(
          "Washing hands with soap and water before eating removes germs",
          "This prevents diarrhoea.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const livingThings4: StrandSeed = {
  slug: "living-things-and-their-environment",
  title: "Living Things and their Environment",
  subStrands: [
    {
      slug: "plants",
      title: "Plants",
      description:
        "Parts of a plant and their functions, flowering and non-flowering plants, and uses of plants.",
      concepts: [plantParts, plantUses],
    },
    {
      slug: "animals",
      title: "Animals",
      description:
        "Domestic and wild animals, vertebrates and invertebrates, and the uses and care of animals.",
      concepts: [animalTypes, animalCare],
    },
    {
      slug: "human-digestive-system",
      title: "Human Digestive System",
      description:
        "Parts of the digestive system and their functions, the path of food, and care of the digestive system.",
      concepts: [digestiveParts, foodPath],
    },
  ],
};
