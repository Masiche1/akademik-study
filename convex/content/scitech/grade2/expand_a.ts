import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 2 Science and Technology — expansion strand.
 * Strand: Living Things. Covers new topics not in the base file:
 * needs of plants, parts and uses of plants, plant growth,
 * needs of animals, and domestic versus wild animals.
 * Question keys are prefixed "st2a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const plantNeedsTable = table(
  ["Need", "What the plant does with it", "Example"],
  [
    ["Water", "Keeps the plant alive and helps it grow", "Water from rain or a watering can"],
    ["Sunlight", "Helps the plant make its own food", "Sun shining in the sky"],
    ["Air", "Plant breathes through its leaves", "Air all around us"],
    ["Soil and nutrients", "Roots take food from the soil", "Soil with manure or fertiliser"],
  ],
  "What plants need to live and grow",
);

const plantPartsTable = table(
  ["Part of a plant", "What it looks like", "What it does"],
  [
    ["Roots", "Below the ground, thin and stringy", "Take water and food from the soil"],
    ["Stem", "The tall middle part", "Holds the plant up and carries water"],
    ["Leaves", "Flat and green", "Make food for the plant in sunlight"],
    ["Flower", "Colourful, often with petals", "Makes seeds"],
    ["Fruit", "The part that holds seeds", "Protects the seeds; many are eaten"],
  ],
  "Parts of a plant",
);

const plantUsesTable = table(
  ["Plant", "Part we use", "What we use it for"],
  [
    ["Maize", "Grains", "Make ugali, porridge and flour"],
    ["Tea bush", "Leaves", "Make the tea we drink"],
    ["Mango tree", "Fruit and wood", "Eat fruit; wood for firewood and furniture"],
    ["Sugarcane", "Stem", "Chew it for juice; make sugar"],
    ["Eucalyptus", "Wood", "Build houses, poles and furniture"],
  ],
  "Uses of plants in Kenya",
);

const growthFlow = flow(
  "How a seed grows into a plant",
  [
    ["Seed in soil", "A dry seed is put in the soil."],
    ["Takes in water", "The seed swells with water from the soil."],
    ["Root grows", "A root grows down into the soil."],
    ["Shoot grows", "A shoot grows up towards the sun."],
    ["Leaves and flowers", "Leaves make food; flowers make seeds."],
  ],
  { caption: "A seed needs water, air and warmth to grow." },
);

const animalNeedsTable = table(
  ["Need", "Why the animal needs it", "Example"],
  [
    ["Food", "Gives energy to move and grow", "Grass for a cow; insects for a bird"],
    ["Water", "Keeps the body working", "Water from a trough or river"],
    ["Air", "To breathe", "Air we breathe is breathed by animals too"],
    ["Shelter", "Protects from sun, rain and danger", "A cow shed or a bird's nest"],
  ],
  "What animals need to live",
);

const animalTypesTable = table(
  ["Type", "Examples", "How we relate to it"],
  [
    ["Domestic animals", "Cows, goats, chickens, dogs", "We keep them at home for food, milk or help"],
    ["Wild animals", "Lions, elephants, giraffes, zebras", "They live freely in forests and parks"],
  ],
  "Domestic and wild animals",
);

/* ------------------------------------------------------------------ */
/* 1. Needs of plants                                                 */
/* ------------------------------------------------------------------ */

const plantNeeds = makeConcept({
  slug: "g2-needs-of-plants",
  title: "What plants need to live",
  summary:
    "Name the things plants need — water, sunlight, air and soil with nutrients — and explain why each one matters.",
  lesson: {
    objectives: [
      "Name the things plants need: water, sunlight, air and soil",
      "Explain what each need does for the plant",
      "Say what happens to a plant that does not get its needs",
    ],
    explanation: [
      "Plants are living things, so they need certain things to live and grow. These are called needs. Plants need water, sunlight, air and soil with nutrients. A plant that does not get its needs will wilt, dry up and may die.",
      "Water keeps the plant alive and helps it stand up. Sunlight helps the leaves make food for the plant. Plants breathe air through tiny holes in their leaves. The roots take food, called nutrients, from the soil. Nutrients come from soil and from things like manure that farmers add.",
      "Farmers and gardeners make sure plants get their needs. They water crops, especially in the dry season. They plant in good soil and add manure. If we pull out a plant and forget to water it, it will wilt because it has no water. If a plant is kept in a dark room with no light, its leaves turn yellow and it cannot make food.",
    ],
    keyFacts: [
      {
        title: "Plant needs",
        statement:
          "Plants need water, sunlight, air and soil with nutrients to live.",
      },
      {
        title: "What each need does",
        statement:
          "Water keeps it alive, sunlight makes food, air is breathed, soil gives nutrients.",
      },
      {
        title: "Without needs",
        statement:
          "A plant without its needs wilts, turns yellow and may die.",
      },
    ],
    workedExample: {
      problem:
        "Kamau keeps a potted plant in a dark cupboard and never waters it. What will happen to the plant?",
      steps: [
        "The plant has no water and no sunlight.",
        "Both are needs of the plant.",
        "The plant will wilt and may die.",
      ],
      answer:
        "The plant will wilt and may die because it has no water and no sunlight.",
    },
    commonMistakes: [
      "Thinking plants need only water, not sunlight and air",
      "Thinking soil is only dirt and gives the plant nothing",
      "Forgetting that a plant without needs will wilt and die",
    ],
    realLifeLink:
      "In Kenya, farmers water maize and sukuma wiki in the dry season, plant in fertile soil, and add manure so crops get nutrients. At home we water flowers and vegetables in our kitchen gardens.",
    diagrams: [plantNeedsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Plant needs",
      statement:
        "Plants are living things and need water, sunlight, air and soil with nutrients to live and grow.",
    },
    {
      kind: "principle",
      title: "Without needs",
      statement:
        "A plant that lacks water, light or nutrients wilts, turns yellow or dies.",
    },
  ],
  questions: [
    q1(
      "st2a-plants-01",
      "foundation",
      "Which of these is a need of plants?",
      mcq(["Sweets", "Water", "Milk", "A bicycle"], 1),
      "Water",
      ["Plants need water to live.", "Water is one of the plant needs."],
    ),
    q1(
      "st2a-plants-02",
      "foundation",
      "Which thing gives light that helps plants make food?",
      mcq(["Moon", "Sun", "Candle only", "Lamp only"], 1),
      "Sun",
      ["The sun gives sunlight.", "Plants use sunlight to make food."],
    ),
    q1(
      "st2a-plants-03",
      "foundation",
      "Plants breathe in air through which part?",
      mcq(["Roots", "Stem", "Leaves", "Flower only"], 2),
      "Leaves",
      ["Plants breathe through holes in their leaves.", "Leaves take in air."],
    ),
    q1(
      "st2a-plants-04",
      "foundation",
      "Where do plant roots take water and food from?",
      mcq(["From the air", "From the soil", "From the sky", "From stones"], 1),
      "From the soil",
      ["Roots grow in the soil.", "Roots take water and nutrients from soil."],
    ),
    q1(
      "st2a-plants-05",
      "foundation",
      "Why do farmers add manure to the soil?",
      mcq(
        [
          "To make the soil smell nice",
          "To give plants nutrients they need",
          "To stop the rain",
          "To keep animals away only",
        ],
        1,
      ),
      "To give plants nutrients",
      [
        "Manure adds nutrients to the soil.",
        "Plants need nutrients from the soil.",
      ],
    ),
    q1(
      "st2a-plants-06",
      "foundation",
      "What happens to a plant that does not get enough water?",
      mcq(
        ["It grows faster", "It wilts and may die", "It turns into a tree", "Nothing happens"],
        1,
      ),
      "It wilts and may die",
      ["Water is a need of plants.", "Without water a plant wilts."],
    ),
    q1(
      "st2a-plants-07",
      "foundation",
      "A plant kept in a dark room with no light will most likely:",
      mcq(
        ["Make more food", "Turn yellow and fail to grow well", "Flower every day", "Grow very tall"],
        1,
      ),
      "Turn yellow and fail to grow well",
      [
        "Plants need sunlight to make food.",
        "No light means no food making.",
      ],
    ),
    q1(
      "st2a-plants-08",
      "foundation",
      "Which of these is NOT a need of plants?",
      mcq(["Water", "Sunlight", "Air", "Money"], 3),
      "Money",
      ["Money is not a plant need.", "Plants need water, light, air and soil."],
    ),
    q1(
      "st2a-plants-09",
      "foundation",
      "How many main needs do plants have?",
      mcq(["Two", "Three", "Four", "Seven"], 2),
      "Four",
      [
        "Water, sunlight, air and soil are four needs.",
        "Count the plant needs.",
      ],
    ),
    q1(
      "st2a-plants-10",
      "foundation",
      "What do the roots of a plant take from the soil?",
      mcq(
        ["Only stones", "Water and nutrients", "Only sand", "Seeds only"],
        1,
      ),
      "Water and nutrients",
      ["Roots absorb water and nutrients.", "Both come from the soil."],
    ),
    q1(
      "st2a-plants-11",
      "foundation",
      "In the dry season, farmers water their crops more because:",
      mcq(
        ["Rain gives too much water", "There is little rain so plants need water", "Plants do not need water then", "Soil has no nutrients"],
        1,
      ),
      "There is little rain so plants need water",
      [
        "Dry season has little rain.",
        "Watering replaces the missing rain.",
      ],
    ),
    q1(
      "st2a-plants-12",
      "foundation",
      "Which plant part makes food for the plant in sunlight?",
      mcq(["Roots", "Stem", "Leaves", "Fruit"], 2),
      "Leaves",
      ["Leaves make food using sunlight.", "This is called photosynthesis."],
    ),
    q1(
      "st2a-plants-13",
      "standard",
      "Match the need to what it does. Water helps a plant by:",
      mcq(
        [
          "Making it smell sweet",
          "Keeping it alive and helping it stand up",
          "Giving it colour",
          "Keeping animals away",
        ],
        1,
      ),
      "Keeping it alive and helping it stand up",
      ["Water keeps the plant alive.", "It also helps the plant stand."],
    ),
    q1(
      "st2a-plants-14",
      "advanced",
      "Why can a plant in a sealed dark box not survive long even if watered?",
      mcq(
        [
          "It has too much water",
          "It has no sunlight to make food and little fresh air",
          "The box is too heavy",
          "Plants do not need air",
        ],
        1,
      ),
      "No sunlight to make food and little fresh air",
      [
        "Plants need sunlight and air.",
        "A sealed dark box gives neither.",
      ],
    ),
    q1(
      "st2a-plants-15",
      "standard",
      "Wanjiru plants sukuma wiki in poor sandy soil. The plants stay small and yellow. What is the most likely problem?",
      mcq(
        [
          "Too much sunlight",
          "The soil lacks nutrients plants need",
          "Too much rain",
          "The seeds were too big",
        ],
        1,
      ),
      "The soil lacks nutrients",
      [
        "Yellow small plants lack nutrients.",
        "Poor soil does not feed the roots well.",
      ],
    ),
    q1(
      "st2a-plants-16",
      "standard",
      "Look at the table of plant needs. Which need comes from the sky?",
      mcq(["Soil", "Sunlight", "Nutrients", "Roots"], 1),
      "Sunlight",
      [
        "Sunlight comes from the sun in the sky.",
        "Match it to the table of needs.",
      ],
      plantNeedsTable,
    ),
    q1(
      "st2a-plants-17",
      "standard",
      "A mango tree in your compound has been watered well but still looks sick and dry. What other need might it be missing?",
      mcq(
        ["Soil only", "Sunlight or air", "Nothing else", "Water only"],
        1,
      ),
      "Sunlight or air",
      [
        "Watered well means water is not the problem.",
        "Plants also need sunlight and air.",
      ],
    ),
    q1(
      "st2a-plants-18",
      "standard",
      "Why do we not pour soapy dirty water on vegetable plants?",
      mcq(
        [
          "It makes plants grow taller",
          "Soap and dirt can harm the plant and its roots",
          "Plants love soapy water",
          "It does not matter at all",
        ],
        1,
      ),
      "Soap and dirt can harm the plant",
      [
        "Plants need clean water.",
        "Dirty soapy water can damage roots and leaves.",
      ],
    ),
    q1(
      "st2a-plants-19",
      "standard",
      "Which statement about plant needs is TRUE?",
      mcq(
        [
          "Plants need only water to survive",
          "Plants need water, sunlight, air and soil",
          "Plants do not need air",
          "Plants get all food from the sun directly",
        ],
        1,
      ),
      "Plants need water, sunlight, air and soil",
      [
        "Plants are living things with several needs.",
        "All four needs are important.",
      ],
    ),
    bq({
      key: "st2a-plants-20",
      difficulty: "standard",
      prompt: "Name three things a plant needs and say what each one does.",
      answer: text([
        "water keeps alive",
        "sunlight makes food",
        "air breathe",
        "soil nutrients",
        "water alive",
        "sunlight food",
        "soil nutrients roots",
      ]),
      finalAnswer: "e.g. Water keeps it alive; sunlight helps it make food; soil gives nutrients",
      steps: [
        ["Name a plant need", "Water, sunlight, air or soil.", "M1"],
        ["Say what it does", "Correct function for each.", "A1"],
        ["Give a third need with function", "Any three correct pairs.", "A1"],
      ],
      notes: ["Award one mark per correctly named need with its function, maximum three."],
    }),
    bq({
      key: "st2a-plants-21",
      difficulty: "standard",
      prompt:
        "Otieno waters his tomato plants every day but they still wilt. Suggest two other things he should check.",
      answer: text([
        "sunlight",
        "air",
        "soil nutrients",
        "pests",
        "too much water",
        "soil quality",
      ]),
      finalAnswer: "e.g. Check the plants get sunlight and that the soil has nutrients",
      steps: [
        ["Identify that water alone is not enough", "Plants have four needs.", "M1"],
        ["Suggest checking sunlight or air", "Any correct missing need.", "A1"],
        ["Suggest checking soil nutrients or drainage", "Any second correct check.", "A1"],
      ],
      notes: ["Accept any two sensible checks related to plant needs."],
    }),
    q1(
      "st2a-plants-22",
      "advanced",
      "A class planted beans in a corner of the school garden. The beans grew tall but had yellow leaves. What do the plants probably need?",
      mcq(
        [
          "More water only",
          "Nutrients from manure or fertiliser",
          "Less sunlight",
          "Nothing, they are healthy",
        ],
        1,
      ),
      "Nutrients from manure or fertiliser",
      [
        "Yellow leaves often mean lack of nutrients.",
        "Tall growth with yellow leaves suggests poor soil.",
      ],
    ),
    q1(
      "st2a-plants-23",
      "advanced",
      "Why is it better to plant crops in the rainy season than the dry season without watering?",
      mcq(
        [
          "Rainy season soil is always richer",
          "Rain provides the water plants need naturally",
          "Plants do not grow in the dry season at all",
          "Rainy season has more sunlight",
        ],
        1,
      ),
      "Rain provides the water plants need",
      [
        "Plants need water to grow.",
        "Rain supplies water without manual watering.",
      ],
    ),
    q1(
      "st2a-plants-24",
      "advanced",
      "A plant in a bottle with water but no soil grows for a while then dies. What does this tell us about plants?",
      mcq(
        [
          "Plants need only water",
          "Plants need more than water, such as nutrients and air",
          "The bottle was too small",
          "Plants cannot grow in bottles",
        ],
        1,
      ),
      "Plants need more than water",
      [
        "Water alone is not enough.",
        "Soil gives nutrients and air is needed too.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Parts of a plant and their uses                                  */
/* ------------------------------------------------------------------ */

const plantParts = makeConcept({
  slug: "g2-parts-of-plants",
  title: "Parts of a plant and their uses",
  summary:
    "Name the roots, stem, leaves, flower and fruit of a plant, say what each does, and give uses of common Kenyan plants.",
  lesson: {
    objectives: [
      "Name the parts of a plant: roots, stem, leaves, flower and fruit",
      "Say what each part does",
      "Give examples of how we use plants in Kenya",
    ],
    explanation: [
      "A plant has five main parts. The roots grow under the soil and take in water and nutrients. The stem holds the plant upright and carries water from the roots to the leaves. The leaves are green and flat; they make food for the plant using sunlight. The flower is often colourful and makes seeds. The fruit holds the seeds and protects them.",
      "We use plants in many ways. We eat maize, beans, sukuma wiki and fruits like mangoes and bananas. We drink tea made from tea leaves and milk from animals that eat grass. We use wood from trees like eucalyptus and mango for building, firewood and furniture. Plants also give us medicine, cloth and shade.",
      "Some parts we eat, like leaves of sukuma wiki and fruit of mango. Some parts we use for building, like wood from trees. Some parts we use for drinks, like tea leaves and coffee beans. Even the roots of some plants, like cassava, are eaten. Knowing the parts helps us understand how plants give us so much.",
    ],
    keyFacts: [
      {
        title: "Plant parts",
        statement:
          "Roots take water, stem holds and carries, leaves make food, flower makes seeds, fruit holds seeds.",
      },
      {
        title: "Food from plants",
        statement:
          "We eat maize, beans, vegetables and fruits like mango and banana.",
      },
      {
        title: "Other uses",
        statement:
          "Wood builds houses, tea leaves make tea, and plants give shade and medicine.",
      },
    ],
    workedExample: {
      problem: "Which part of a maize plant makes the seeds we harvest?",
      steps: [
        "Seeds are made in the flower.",
        "The flower of maize is the tassel and cobs.",
        "So the flower makes the seeds.",
      ],
      answer: "The flower makes the seeds.",
    },
    commonMistakes: [
      "Thinking roots are only for holding the plant, forgetting they take water",
      "Thinking fruit is only for eating, forgetting it holds seeds",
      "Confusing the stem with the roots",
    ],
    realLifeLink:
      "In Kenya we eat ugali from maize, sukuma wiki from vegetable leaves, tea from tea bushes, and we build houses from timber. Every part of a plant can be useful.",
    diagrams: [plantPartsTable, plantUsesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Parts of a plant",
      statement:
        "A plant has roots, a stem, leaves, a flower and a fruit. Each part has a special job.",
    },
    {
      kind: "property",
      title: "Functions",
      statement:
        "Roots take in water and nutrients, stem supports and transports, leaves make food, flower makes seeds, fruit protects seeds.",
    },
  ],
  questions: [
    q1(
      "st2a-parts-01",
      "foundation",
      "Which part of a plant is under the ground?",
      mcq(["Leaves", "Roots", "Flowers", "Fruits"], 1),
      "Roots",
      ["Roots grow under the soil.", "Roots take in water and nutrients."],
    ),
    q1(
      "st2a-parts-02",
      "foundation",
      "What is the tall middle part of a plant called?",
      mcq(["Root", "Leaf", "Stem", "Petal"], 2),
      "Stem",
      ["The stem holds the plant upright.", "It is the middle support part."],
    ),
    q1(
      "st2a-parts-03",
      "foundation",
      "Which part of a plant is usually green and flat?",
      mcq(["Roots", "Stem", "Leaves", "Seeds"], 2),
      "Leaves",
      ["Leaves are flat and green.", "They make food for the plant."],
    ),
    q1(
      "st2a-parts-04",
      "foundation",
      "What does the flower of a plant make?",
      mcq(["Leaves", "Roots", "Seeds", "Soil"], 2),
      "Seeds",
      ["Flowers make seeds.", "Seeds can grow into new plants."],
    ),
    q1(
      "st2a-parts-05",
      "foundation",
      "Which part of a plant holds the seeds?",
      mcq(["Roots", "Stem", "Flower", "Fruit"], 3),
      "Fruit",
      ["The fruit holds and protects seeds.", "Many fruits are eaten."],
    ),
    q1(
      "st2a-parts-06",
      "foundation",
      "Which plant part takes water and nutrients from the soil?",
      mcq(["Leaves", "Flowers", "Roots", "Petals"], 2),
      "Roots",
      ["Roots grow in soil.", "They absorb water and nutrients."],
    ),
    q1(
      "st2a-parts-07",
      "foundation",
      "What do the leaves of a plant make using sunlight?",
      mcq(["Seeds", "Food", "Soil", "Water"], 1),
      "Food",
      ["Leaves make food for the plant.", "Sunlight helps them do this."],
    ),
    q1(
      "st2a-parts-08",
      "foundation",
      "We eat the leaves of which vegetable plant?",
      mcq(["Maize", "Sukuma wiki", "Tea bush only", "Cassava root only"], 1),
      "Sukuma wiki",
      ["Sukuma wiki is eaten for its leaves.", "It is a common Kenyan vegetable."],
    ),
    q1(
      "st2a-parts-09",
      "foundation",
      "The drink we call 'tea' is made from which plant part?",
      mcq(["Roots", "Stem", "Leaves", "Fruit"], 2),
      "Leaves",
      ["Tea is made from tea leaves.", "We boil the leaves to make tea."],
    ),
    q1(
      "st2a-parts-10",
      "foundation",
      "We eat the fruit of which tree?",
      mcq(["Pine", "Mango", "Cypress", "Cedar"], 1),
      "Mango",
      ["Mango is a fruit we eat.", "The mango tree also gives wood."],
    ),
    q1(
      "st2a-parts-11",
      "foundation",
      "Which part of a plant holds it upright like a support?",
      mcq(["Roots", "Leaves", "Stem", "Petals"], 2),
      "Stem",
      ["The stem supports the plant.", "It stands the plant up."],
    ),
    q1(
      "st2a-parts-12",
      "foundation",
      "How many main parts does a plant have?",
      mcq(["Three", "Four", "Five", "Seven"], 2),
      "Five",
      [
        "Roots, stem, leaves, flower and fruit.",
        "Count the five parts.",
      ],
    ),
    q1(
      "st2a-parts-13",
      "standard",
      "Match the part to its job. The roots are to the plant as:",
      mcq(
        [
          "The part that makes food",
          "The part that takes in water and food",
          "The part that holds seeds",
          "The part that gives shade",
        ],
        1,
      ),
      "The part that takes in water and food",
      ["Roots absorb water and nutrients.", "This is their main job."],
    ),
    q1(
      "st2a-parts-14",
      "advanced",
      "Why does a plant need a strong stem?",
      mcq(
        [
          "To make seeds",
          "To hold the plant upright and carry water",
          "To take in nutrients",
          "To attract animals",
        ],
        1,
      ),
      "To hold it upright and carry water",
      [
        "The stem supports the plant.",
        "It also transports water to leaves.",
      ],
    ),
    q1(
      "st2a-parts-15",
      "standard",
      "A farmer wants maize grain to eat. Which part of the maize plant does he harvest?",
      mcq(
        ["The leaves", "The stem", "The fruit or seeds", "The roots"],
        2,
      ),
      "The fruit or seeds",
      [
        "Maize grains are seeds inside the cob.",
        "The cob is the fruit part.",
      ],
    ),
    q1(
      "st2a-parts-16",
      "standard",
      "Which plant part do we use to make wooden chairs and tables?",
      mcq(
        ["Leaves", "Roots", "Stem or wood", "Flowers"],
        2,
      ),
      "Stem or wood",
      [
        "Wood comes from the stem/trunk of trees.",
        "We use timber for furniture.",
      ],
    ),
    q1(
      "st2a-parts-17",
      "standard",
      "Why is the fruit of a plant important?",
      mcq(
        [
          "It only looks nice",
          "It holds and protects seeds, and many are eaten",
          "It takes in water",
          "It makes the stem strong",
        ],
        1,
      ),
      "It holds seeds and is often eaten",
      [
        "Fruit protects seeds.",
        "Many fruits are food for people and animals.",
      ],
    ),
    q1(
      "st2a-parts-18",
      "standard",
      "Look at the table of plant parts. Which part is below the ground?",
      mcq(["Leaves", "Roots", "Flowers", "Fruits"], 1),
      "Roots",
      [
        "Roots grow under the soil.",
        "Match the description to the table.",
      ],
      plantPartsTable,
    ),
    q1(
      "st2a-parts-19",
      "standard",
      "Cassava is eaten for which part of the plant?",
      mcq(["Leaves", "Flowers", "Roots", "Stem only"], 2),
      "Roots",
      [
        "Cassava tubers are roots we eat.",
        "It is a staple in many Kenyan homes.",
      ],
    ),
    bq({
      key: "st2a-parts-20",
      difficulty: "standard",
      prompt: "Name any three parts of a plant and say what each part does.",
      answer: text([
        "roots take water",
        "stem holds",
        "leaves make food",
        "flower seeds",
        "fruit holds seeds",
        "roots soil",
        "leaves food",
      ]),
      finalAnswer: "e.g. Roots take in water; leaves make food; flower makes seeds",
      steps: [
        ["Name a plant part", "Roots, stem, leaves, flower or fruit.", "M1"],
        ["Say what it does", "Correct function.", "A1"],
        ["Give two more correct parts with jobs", "Any three correct pairs.", "A1"],
      ],
      notes: ["Award one mark per correctly named part with its function, maximum three."],
    }),
    bq({
      key: "st2a-parts-21",
      difficulty: "standard",
      prompt:
        "Give two examples of how we use plants in Kenya.",
      answer: text([
        "eat maize",
        "drink tea",
        "build houses",
        "eat sukuma",
        "eat mango",
        "firewood",
        "medicine",
        "shade",
      ]),
      finalAnswer: "e.g. We eat maize and drink tea",
      steps: [
        ["Give one plant use", "Food, drink, building, medicine, shade.", "M1"],
        ["Give a second plant use", "Any other correct use.", "A1"],
      ],
      notes: ["Accept any two reasonable uses of plants in Kenyan life."],
    }),
    q1(
      "st2a-parts-22",
      "advanced",
      "If a plant has no leaves, what will most likely happen?",
      mcq(
        [
          "It will grow taller",
          "It cannot make food and will weaken or die",
          "It will make more flowers",
          "Nothing will change",
        ],
        1,
      ),
      "It cannot make food",
      [
        "Leaves make food for the plant.",
        "No leaves means no food making.",
      ],
    ),
    q1(
      "st2a-parts-23",
      "advanced",
      "Why do we say the fruit is the 'seed carrier' of a plant?",
      mcq(
        [
          "It carries the plant to a new place",
          "It holds and protects the seeds so they can grow",
          "It carries water to the roots",
          "It carries food to the leaves",
        ],
        1,
      ),
      "It holds and protects the seeds",
      [
        "Seeds are inside the fruit.",
        "Fruit protects them until they can grow.",
      ],
    ),
    q1(
      "st2a-parts-24",
      "advanced",
      "A student pulls a weed from the garden and finds white thread-like parts underground. What are they and why are they important?",
      mcq(
        [
          "They are stems for holding",
          "They are roots that take in water and nutrients",
          "They are flowers",
          "They are leaves",
        ],
        1,
      ),
      "Roots that take in water and nutrients",
      [
        "Roots grow under the soil.",
        "They absorb water and food for the plant.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Plant growth                                                     */
/* ------------------------------------------------------------------ */

const plantGrowth = makeConcept({
  slug: "g2-plant-growth",
  title: "How plants grow from seeds",
  summary:
    "Describe the stages of plant growth from seed to plant with leaves and flowers, and what a seed needs to grow.",
  lesson: {
    objectives: [
      "Describe the stages of plant growth from seed to seedling to adult plant",
      "Say what a seed needs to grow: water, air, warmth and soil",
      "Explain why some seeds do not grow",
    ],
    explanation: [
      "A seed is a baby plant wrapped in a hard coat. When a seed gets water, air and warmth, it starts to grow. First it swells as it takes in water. Then a root grows down into the soil to take in water and food. Next a shoot grows up towards the sun.",
      "As the shoot grows, small leaves appear. The leaves then make food for the plant. When the plant is grown, it may flower and make new seeds. Those seeds can be planted to grow more plants. This is how plants continue from one generation to the next.",
      "Not every seed grows. A seed may be too old, too dry, or planted in soil that is too hard or too cold. Seeds also need the right amount of water — too much water can rot them, and too little water stops them growing. Farmers and gardeners choose good seeds and plant them at the right time, like the rainy season, so they get enough water.",
    ],
    keyFacts: [
      {
        title: "Seed to plant",
        statement:
          "A seed takes in water, grows a root down and a shoot up, then leaves and flowers.",
      },
      {
        title: "What seeds need",
        statement:
          "Seeds need water, air, warmth and soil to germinate and grow.",
      },
      {
        title: "Why seeds fail",
        statement:
          "Old, dry or wrongly planted seeds, or wrong water and temperature, stop growth.",
      },
    ],
    workedExample: {
      problem:
        "A teacher plants maize seeds in dry soil and does not water them. Will they grow? Why?",
      steps: [
        "Seeds need water to start growing.",
        "Dry soil gives no water.",
        "So the seeds will not grow.",
      ],
      answer: "No, the seeds will not grow because they need water.",
    },
    commonMistakes: [
      "Thinking seeds need no water to start growing",
      "Thinking the root grows first towards the sun",
      "Forgetting that flowers come after leaves",
    ],
    realLifeLink:
      "Kenyan farmers plant maize, beans and vegetables at the start of the rains so the seeds get water and warmth. Kitchen gardens at home grow sukuma wiki and tomatoes from seeds or seedlings.",
    diagrams: [growthFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Germination",
      statement:
        "Germination is when a seed starts to grow into a plant after taking in water, air and warmth.",
    },
    {
      kind: "principle",
      title: "Order of growth",
      statement:
        "Root grows down first, then shoot grows up, then leaves appear, then flowers and seeds.",
    },
  ],
  questions: [
    q1(
      "st2a-grow-01",
      "foundation",
      "What is a seed?",
      mcq(
        [
          "A small stone",
          "A baby plant wrapped in a coat",
          "A type of soil",
          "A dead leaf",
        ],
        1,
      ),
      "A baby plant wrapped in a coat",
      ["A seed can grow into a new plant.", "It has a hard protective coat."],
    ),
    q1(
      "st2a-grow-02",
      "foundation",
      "Which of these does a seed need to start growing?",
      mcq(["Sweets", "Water", "A bicycle", "A toy"], 1),
      "Water",
      ["Seeds need water to germinate.", "Water is the first need."],
    ),
    q1(
      "st2a-grow-03",
      "foundation",
      "After a seed takes in water, which part grows first?",
      mcq(["Flower", "Root", "Fruit", "Leaf only"], 1),
      "Root",
      ["The root grows down into the soil first.", "It takes in water and food."],
    ),
    q1(
      "st2a-grow-04",
      "foundation",
      "Which part grows up towards the sun after the root?",
      mcq(["Root", "Stem or shoot", "Seed coat", "Soil"], 1),
      "Stem or shoot",
      ["The shoot grows up towards light.", "It carries leaves to the sun."],
    ),
    q1(
      "st2a-grow-05",
      "foundation",
      "What appears on a young plant after the shoot grows?",
      mcq(["Roots only", "Leaves", "Flowers first", "Fruits only"], 1),
      "Leaves",
      ["Leaves appear on the young plant.", "They make food for growth."],
    ),
    q1(
      "st2a-grow-06",
      "foundation",
      "Which part of a grown plant makes new seeds?",
      mcq(["Roots", "Leaves", "Flower", "Stem only"], 2),
      "Flower",
      ["Flowers make seeds.", "Seeds can grow new plants."],
    ),
    q1(
      "st2a-grow-07",
      "foundation",
      "When do Kenyan farmers usually plant maize?",
      mcq(
        ["In the middle of the dry season", "At the start of the rainy season", "During a drought", "At night only"],
        1,
      ),
      "At the start of the rainy season",
      [
        "Rain gives seeds the water they need.",
        "This is the best time to plant.",
      ],
    ),
    q1(
      "st2a-grow-08",
      "foundation",
      "What happens to a seed that is kept dry and never watered?",
      mcq(
        ["It grows very fast", "It does not grow", "It turns into a flower", "It makes fruit"],
        1,
      ),
      "It does not grow",
      ["Seeds need water to germinate.", "A dry seed stays dormant."],
    ),
    q1(
      "st2a-grow-09",
      "foundation",
      "Which of these is a seed we can plant?",
      mcq(["A mango fruit only", "A maize grain", "A leaf", "A root"], 1),
      "A maize grain",
      ["Maize grains are seeds.", "They can be planted to grow maize."],
    ),
    q1(
      "st2a-grow-10",
      "foundation",
      "Why do seeds need warmth to grow?",
      mcq(
        ["Warmth makes them sweet",
        "Warmth helps the seed start growing",
        "Warmth stops animals eating them",
        "Warmth is not needed",
        ],
        1,
      ),
      "Warmth helps the seed start growing",
      ["Seeds need warmth like other living things.", "Cold stops germination."],
    ),
    q1(
      "st2a-grow-11",
      "foundation",
      "A seedling is:",
      mcq(
        ["A very old tree",
        "A young plant just growing from a seed",
        "A type of fruit",
        "A dead plant",
      ],
        1,
      ),
      "A young plant just growing from a seed",
      ["Seedling means a young plant.", "It has just started growing."],
    ),
    q1(
      "st2a-grow-12",
      "foundation",
      "How does a new plant continue from one generation to the next?",
      mcq(
        ["By staying in the same soil forever",
        "By making seeds that grow into new plants",
        "By eating other plants",
        "By turning into animals",
      ],
        1,
      ),
      "By making seeds that grow into new plants",
      ["Flowers make seeds.", "Seeds grow into new plants."],
    ),
    q1(
      "st2a-grow-13",
      "standard",
      "Put these stages in order: leaves appear, seed in soil, flower, root grows.",
      mcq(
        [
          "Seed, root, shoot, leaves, flower",
          "Flower, seed, root, leaves",
          "Leaves, flower, seed, root",
          "Root, seed, flower, leaves",
        ],
        0,
      ),
      "Seed, root, shoot, leaves, flower",
      [
        "Seed goes in soil first.",
        "Then root, leaves, then flower.",
      ],
    ),
    q1(
      "st2a-grow-14",
      "standard",
      "Why does a farmer dig the soil before planting?",
      mcq(
        [
          "To make it look nice",
          "So roots can grow easily and take in water and air",
          "To remove all the water",
          "To stop plants growing",
        ],
        1,
      ),
      "So roots can grow easily",
      [
        "Soft soil lets roots grow.",
        "It also lets water and air reach roots.",
      ],
    ),
    q1(
      "st2a-grow-15",
      "standard",
      "Two maize seeds are planted; one is watered daily, the other is not. What will happen?",
      mcq(
        [
          "Both will grow the same",
          "The watered seed grows, the dry one may not",
          "The dry seed grows faster",
          "Neither will grow",
        ],
        1,
      ),
      "The watered seed grows, the dry one may not",
      [
        "Seeds need water to germinate.",
        "Watering gives the seed its need.",
      ],
    ),
    q1(
      "st2a-grow-16",
      "standard",
      "Look at the growth flow chart. What grows after the seed takes in water?",
      mcq(["Flower", "Root", "Fruit", "Leaf"], 1),
      "Root",
      [
        "The root grows down after water is taken in.",
        "Match the stage to the flow.",
      ],
      growthFlow,
    ),
    q1(
      "st2a-grow-17",
      "advanced",
      "Why might old seeds fail to grow even in good soil with water?",
      mcq(
        [
          "Old seeds are too strong",
          "Old seeds may be dead and cannot germinate",
          "Old seeds need more sunlight only",
          "Old seeds grow faster",
        ],
        1,
      ),
      "Old seeds may be dead",
      [
        "Seeds have a lifespan.",
        "Old seeds often cannot germinate.",
      ],
    ),
    q1(
      "st2a-grow-18",
      "advanced",
      "A seed is planted too deep in hard soil. What might happen?",
      mcq(
        [
          "It will grow faster",
          "The shoot may not reach the surface and the seed may fail",
          "It will make fruit immediately",
          "Nothing changes",
        ],
        1,
      ),
      "The shoot may not reach the surface",
      [
        "The shoot must grow up to light.",
        "Hard deep soil can stop it.",
      ],
    ),
    q1(
      "st2a-grow-19",
      "standard",
      "Which is the correct order of a plant's life?",
      mcq(
        [
          "Seed, flower, root, leaf",
          "Seed, root, shoot, leaves, flower, seeds",
          "Leaf, seed, flower, root",
          "Flower, leaf, seed, root",
        ],
        1,
      ),
      "Seed, root, shoot, leaves, flower, seeds",
      [
        "Seed germinates first.",
        "Root and shoot grow, then leaves and flowers.",
      ],
    ),
    bq({
      key: "st2a-grow-20",
      difficulty: "standard",
      prompt: "List the stages of plant growth from seed to a plant with flowers.",
      answer: text([
        "seed water root shoot leaves flower",
        "seed germinate root shoot leaves flower",
        "seedling flower",
        "seed root leaves flower",
      ]),
      finalAnswer: "Seed, root grows, shoot grows, leaves, flower",
      steps: [
        ["Start with the seed", "Seed in soil takes in water.", "M1"],
        ["Root grows down", "Then shoot grows up.", "A1"],
        ["Leaves then flower", "Correct order of growth.", "A1"],
      ],
      notes: ["Accept any correct ordered list of growth stages."],
    }),
    bq({
      key: "st2a-grow-21",
      difficulty: "standard",
      prompt:
        "Give two reasons why a seed might not grow even when planted.",
      answer: text([
        "no water",
        "too old",
        "too cold",
        "too deep",
        "no air",
        "hard soil",
      ]),
      finalAnswer: "e.g. The seed is too old, or there is not enough water",
      steps: [
        ["Give one reason", "Old seed, no water, cold, deep planting.", "M1"],
        ["Give a second reason", "Any other correct reason.", "A1"],
      ],
      notes: ["Accept any two sensible reasons a seed fails to grow."],
    }),
    q1(
      "st2a-grow-22",
      "standard",
      "Why do we call the first young plant a 'seedling'?",
      mcq(
        [
          "Because it is very old",
          "Because it has just grown from a seed",
          "Because it has no leaves",
          "Because it is a flower",
        ],
        1,
      ),
      "Because it has just grown from a seed",
      ["Seedling means young plant from a seed.", "It is the stage after germination."],
    ),
    q1(
      "st2a-grow-23",
      "advanced",
      "A class planted beans in two pots: one in sunlight, one in a dark cupboard. Both were watered. Which will grow better and why?",
      mcq(
        [
          "The dark one, because it is cool",
          "The sunny one, because leaves need sunlight to make food",
          "Both will grow the same",
          "Neither will grow",
        ],
        1,
      ),
      "The sunny one",
      [
        "Plants need sunlight to make food.",
        "Dark cupboard gives no light.",
      ],
    ),
    q1(
      "st2a-grow-24",
      "advanced",
      "Why is it important that flowers make seeds?",
      mcq(
        [
          "To make the plant look nice only",
          "So new plants can grow and the species continues",
          "To give animals food only",
          "Seeds are not important",
        ],
        1,
      ),
      "So new plants can grow",
      [
        "Seeds grow into new plants.",
        "This continues the plant species.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Needs of animals                                                 */
/* ------------------------------------------------------------------ */

const animalNeeds = makeConcept({
  slug: "g2-needs-of-animals",
  title: "What animals need to live",
  summary:
    "Name the things animals need — food, water, air and shelter — and say why each one matters.",
  lesson: {
    objectives: [
      "Name the things animals need: food, water, air and shelter",
      "Explain what each need does for an animal",
      "Give examples of how we care for animals' needs",
    ],
    explanation: [
      "Animals are living things, so they need certain things to live and grow. These are called needs. Animals need food, water, air and shelter. A dog or cow that does not get its needs will become weak, sick or die.",
      "Food gives animals energy to move, grow and stay healthy. Different animals eat different foods: cows and goats eat grass, chickens eat grains and insects, and lions eat meat. Water keeps the body working; animals drink water every day. Animals breathe air just like people do. Shelter protects them from sun, rain, cold and danger.",
      "We help animals get their needs. Farmers give cows grass or hay, water and a cow shed. At home we give our dogs and chickens food, clean water and a safe place to sleep. If an animal is sick or hungry, we take it to a vet or give it the right food. Wild animals find their own food, water and shelter in forests and parks.",
    ],
    keyFacts: [
      {
        title: "Animal needs",
        statement:
          "Animals need food, water, air and shelter to live.",
      },
      {
        title: "Different foods",
        statement:
          "Cows eat grass, chickens eat grains, lions eat meat — each animal has its own food.",
      },
      {
        title: "Our role",
        statement:
          "We give pets and farm animals food, water and shelter; wild animals find their own.",
      },
    ],
    workedExample: {
      problem:
        "A farmer keeps goats but gives them no water for two days. What will happen?",
      steps: [
        "Goats need water every day.",
        "No water means the goats cannot stay healthy.",
        "They will become weak and may get sick.",
      ],
      answer:
        "The goats will become weak and may get sick because they need water.",
    },
    commonMistakes: [
      "Thinking animals need only food, not water and shelter",
      "Thinking all animals eat the same food",
      "Forgetting that animals need air to breathe",
    ],
    realLifeLink:
      "In Kenya, farmers keep cows for milk, goats for meat, chickens for eggs, and dogs to guard the home. All need food, water and a safe place to live.",
    diagrams: [animalNeedsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Animal needs",
      statement:
        "Animals are living things and need food, water, air and shelter to live and grow.",
    },
    {
      kind: "property",
      title: "Different diets",
      statement:
        "Herbivores eat plants, carnivores eat meat, and some animals eat both.",
    },
  ],
  questions: [
    q1(
      "st2a-animals-01",
      "foundation",
      "Which of these is a need of animals?",
      mcq(["Toys", "Food", "Television", "A bicycle"], 1),
      "Food",
      ["Animals need food to live.", "Food gives them energy."],
    ),
    q1(
      "st2a-animals-02",
      "foundation",
      "Why do animals need water?",
      mcq(
        ["To swim only",
        "To keep their bodies working",
        "To make them grow feathers",
        "Water is not needed",
      ],
        1,
      ),
      "To keep their bodies working",
      ["Animals drink water every day.", "Water keeps the body healthy."],
    ),
    q1(
      "st2a-animals-03",
      "foundation",
      "What do animals breathe to stay alive?",
      mcq(["Water", "Air", "Soil", "Smoke"], 1),
      "Air",
      ["Animals breathe air.", "Air gives them oxygen to live."],
    ),
    q1(
      "st2a-animals-04",
      "foundation",
      "What protects animals from rain and sun?",
      mcq(["A toy", "Shelter", "A stone", "Nothing"], 1),
      "Shelter",
      ["Shelter protects from weather and danger.", "A cow shed or nest is shelter."],
    ),
    q1(
      "st2a-animals-05",
      "foundation",
      "What do cows and goats mainly eat?",
      mcq(["Meat", "Grass", "Fish", "Bread only"], 1),
      "Grass",
      ["Cows and goats are herbivores.", "They eat grass and plants."],
    ),
    q1(
      "st2a-animals-06",
      "foundation",
      "What do lions mainly eat?",
      mcq(["Grass", "Meat", "Leaves only", "Fruit only"], 1),
      "Meat",
      ["Lions are carnivores.", "They hunt and eat other animals."],
    ),
    q1(
      "st2a-animals-07",
      "foundation",
      "How many main needs do animals have?",
      mcq(["Two", "Three", "Four", "Six"], 2),
      "Four",
      [
        "Food, water, air and shelter.",
        "Count the four needs.",
      ],
    ),
    q1(
      "st2a-animals-08",
      "foundation",
      "A dog at home needs which of these?",
      mcq(
        ["Only toys",
        "Food, water and a safe place to sleep",
        "Only grass",
        "Only air",
      ],
        1,
      ),
      "Food, water and a safe place",
      ["Dogs need food, water, air and shelter.", "We provide these at home."],
    ),
    q1(
      "st2a-animals-09",
      "foundation",
      "What do chickens eat?",
      mcq(
        ["Only meat",
        "Grains, insects and kitchen scraps",
        "Only grass",
        "Only milk",
      ],
        1,
      ),
      "Grains, insects and kitchen scraps",
      ["Chickens are omnivores.", "They eat a mix of foods."],
    ),
    q1(
      "st2a-animals-10",
      "foundation",
      "Why do we give cows a shed?",
      mcq(
        ["So they can play only",
        "To shelter them from sun, rain and danger",
        "To make them grow faster only",
        "We do not need to",
      ],
        1,
      ),
      "To shelter them from weather and danger",
      ["Shelter is a need of animals.", "A shed protects cows."],
    ),
    q1(
      "st2a-animals-11",
      "foundation",
      "Which animal eats only plants?",
      mcq(["Lion", "Cow", "Eagle", "Snake"], 1),
      "Cow",
      ["Cows eat grass and plants.", "They are herbivores."],
    ),
    q1(
      "st2a-animals-12",
      "foundation",
      "What happens to an animal that does not get food?",
      mcq(
        ["It grows faster",
        "It becomes weak and may die",
        "It turns into a plant",
        "Nothing happens",
      ],
        1,
      ),
      "It becomes weak and may die",
      ["Food gives energy.", "No food means weakness and sickness."],
    ),
    q1(
      "st2a-animals-13",
      "standard",
      "Match the need to its job. Shelter helps an animal by:",
      mcq(
        [
          "Giving it energy",
          "Protecting it from sun, rain and danger",
          "Helping it breathe",
          "Making it hungry",
        ],
        1,
      ),
      "Protecting it from sun, rain and danger",
      ["Shelter gives protection.", "It keeps animals safe."],
    ),
    q1(
      "st2a-animals-14",
      "standard",
      "Why do different animals eat different foods?",
      mcq(
        [
          "Because they are all the same",
          "Because each animal's body is made for certain foods",
          "Because animals do not need food",
          "Because food does not matter",
        ],
        1,
      ),
      "Each animal's body is made for certain foods",
      [
        "Herbivores eat plants, carnivores eat meat.",
        "Bodies are adapted to different diets.",
      ],
    ),
    q1(
      "st2a-animals-15",
      "advanced",
      "A goat is kept in a small dirty pen with no water. Which two needs are missing?",
      mcq(
        [
          "Food and air",
          "Water and clean shelter",
          "Sunlight and soil",
          "Nothing is missing",
        ],
        1,
      ),
      "Water and clean shelter",
      [
        "The pen has no water.",
        "It is dirty so shelter is poor.",
      ],
    ),
    q1(
      "st2a-animals-16",
      "standard",
      "Look at the table of animal needs. Which need do we provide with a cow shed?",
      mcq(["Food", "Water", "Shelter", "Air"], 2),
      "Shelter",
      [
        "A cow shed gives shelter.",
        "It protects from weather.",
      ],
      animalNeedsTable,
    ),
    q1(
      "st2a-animals-17",
      "standard",
      "Why do we give our pets clean water every day?",
      mcq(
        [
          "To make them sleep only",
          "Because water keeps their bodies working and healthy",
          "To make them grow feathers",
          "Pets do not need water",
        ],
        1,
      ),
      "Water keeps their bodies healthy",
      ["Water is a daily need.", "Clean water prevents sickness."],
    ),
    q1(
      "st2a-animals-18",
      "advanced",
      "A hen lays eggs but the chicks are weak. What might the hen be missing?",
      mcq(
        [
          "Only toys",
          "Proper food and water for the chicks",
          "Nothing",
          "Only air",
        ],
        1,
      ),
      "Proper food and water",
      [
        "Weak chicks suggest poor nutrition.",
        "Chicks need food, water and warmth.",
      ],
    ),
    q1(
      "st2a-animals-19",
      "standard",
      "Which statement about animal needs is TRUE?",
      mcq(
        [
          "Animals need only food",
          "Animals need food, water, air and shelter",
          "Animals do not need air",
          "Animals get all needs from one thing",
        ],
        1,
      ),
      "Animals need food, water, air and shelter",
      [
        "Animals are living things with several needs.",
        "All four needs are important.",
      ],
    ),
    bq({
      key: "st2a-animals-20",
      difficulty: "standard",
      prompt: "Name three things an animal needs and say what each one does.",
      answer: text([
        "food energy",
        "water body",
        "air breathe",
        "shelter protect",
        "food grow",
        "water drink",
      ]),
      finalAnswer: "e.g. Food gives energy; water keeps the body working; shelter protects",
      steps: [
        ["Name an animal need", "Food, water, air or shelter.", "M1"],
        ["Say what it does", "Correct function.", "A1"],
        ["Give two more correct pairs", "Any three correct pairs.", "A1"],
      ],
      notes: ["Award one mark per correctly named need with its function, maximum three."],
    }),
    bq({
      key: "st2a-animals-21",
      difficulty: "standard",
      prompt:
        "Amina keeps a rabbit but forgets to give it water for a day. Explain what might happen and what she should do.",
      answer: text([
        "weak sick",
        "give water",
        "rabbit needs water",
        "may die",
        "keep clean",
      ]),
      finalAnswer: "e.g. The rabbit may become weak; Amina should give it clean water daily",
      steps: [
        ["Identify water as a need", "Animals need water every day.", "M1"],
        ["Say what happens without it", "Weakness, sickness or worse.", "A1"],
        ["Say what to do", "Give clean water regularly.", "A1"],
      ],
      notes: ["Accept any answer that identifies water need and consequence."],
    }),
    q1(
      "st2a-animals-22",
      "standard",
      "Why do wild animals not need us to give them food?",
      mcq(
        [
          "They do not need food",
          "They find their own food, water and shelter in nature",
          "They eat only air",
          "They are always fed by farmers",
        ],
        1,
      ),
      "They find their own needs in nature",
      [
        "Wild animals live in forests and parks.",
        "They hunt or graze for themselves.",
      ],
    ),
    q1(
      "st2a-animals-23",
      "advanced",
      "A farmer notices his cows are thin and weak despite having grass. What other needs might be missing?",
      mcq(
        [
          "Only toys",
          "Water, clean shelter or proper care",
          "Nothing else",
          "Only sunlight",
        ],
        1,
      ),
      "Water, clean shelter or proper care",
      [
        "Grass gives food but not everything.",
        "Cows also need water and shelter.",
      ],
    ),
    q1(
      "st2a-animals-24",
      "advanced",
      "Why is it wrong to say 'animals only need food'?",
      mcq(
        [
          "It is correct",
          "Animals also need water, air and shelter to survive",
          "Animals need nothing",
          "Food is the only need",
        ],
        1,
      ),
      "Animals need more than food",
      [
        "Animals have four needs.",
        "Food alone is not enough.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Domestic and wild animals                                        */
/* ------------------------------------------------------------------ */

const domesticWild = makeConcept({
  slug: "g2-domestic-wild-animals",
  title: "Domestic and wild animals",
  summary:
    "Tell the difference between domestic animals kept by people and wild animals that live freely, and give Kenyan examples.",
  lesson: {
    objectives: [
      "Define domestic animals and give Kenyan examples",
      "Define wild animals and give Kenyan examples",
      "Say how we relate to domestic and wild animals differently",
    ],
    explanation: [
      "Animals can be divided into two groups: domestic animals and wild animals. Domestic animals are animals that people keep at home or on the farm. They depend on people for food, water and shelter. Examples in Kenya are cows, goats, sheep, chickens, ducks, dogs and cats.",
      "Wild animals are animals that live freely in nature — in forests, savannahs, rivers and national parks. They find their own food, water and shelter. Examples in Kenya are lions, elephants, giraffes, zebras, buffaloes, monkeys and hippos.",
      "We depend on domestic animals for food like milk, meat and eggs, and for work like pulling ploughs or guarding homes. Wild animals live in places like the Maasai Mara, Amboseli and Tsavo. We must protect wild animals because they are part of nature. Poaching and destroying forests harm wild animals, so we should not hunt them or cut down their homes.",
    ],
    keyFacts: [
      {
        title: "Domestic animals",
        statement:
          "Domestic animals are kept by people and depend on us: cows, goats, chickens, dogs.",
      },
      {
        title: "Wild animals",
        statement:
          "Wild animals live freely in nature: lions, elephants, giraffes, zebras.",
      },
      {
        title: "Protection",
        statement:
          "We must protect wild animals and their homes from poaching and deforestation.",
      },
    ],
    workedExample: {
      problem: "A lion is seen in Amboseli National Park. Is it domestic or wild?",
      steps: [
        "A lion lives freely in the park.",
        "It is not kept by people.",
        "So it is a wild animal.",
      ],
      answer: "The lion is a wild animal.",
    },
    commonMistakes: [
      "Thinking all animals that live near people are wild",
      "Thinking wild animals are dangerous so we should hurt them",
      "Forgetting that domestic animals depend on people for care",
    ],
    realLifeLink:
      "Kenya is famous for wildlife in parks like the Maasai Mara and Amboseli. At the same time, most Kenyan families keep chickens, goats or cows. Both groups are important to our lives.",
    diagrams: [animalTypesTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Domestic animal",
      statement:
        "A domestic animal is one that people keep at home or on the farm and care for.",
    },
    {
      kind: "definition",
      title: "Wild animal",
      statement:
        "A wild animal lives freely in nature and finds its own food, water and shelter.",
    },
  ],
  questions: [
    q1(
      "st2a-domwild-01",
      "foundation",
      "Which of these is a domestic animal?",
      mcq(["Lion", "Cow", "Elephant", "Giraffe"], 1),
      "Cow",
      ["Cows are kept by farmers.", "They are domestic animals."],
    ),
    q1(
      "st2a-domwild-02",
      "foundation",
      "Which of these is a wild animal?",
      mcq(["Chicken", "Goat", "Zebra", "Dog"], 2),
      "Zebra",
      ["Zebras live freely in the wild.", "They are wild animals."],
    ),
    q1(
      "st2a-domwild-03",
      "foundation",
      "Domestic animals are kept by:",
      mcq(["Nobody", "People", "Other animals only", "The government"], 1),
      "People",
      ["People keep domestic animals.", "We care for them."],
    ),
    q1(
      "st2a-domwild-04",
      "foundation",
      "Wild animals live freely in:",
      mcq(
        ["People's houses",
        "Nature, like forests and parks",
        "Cages only",
        "Schools",
      ],
        1,
      ),
      "Nature, like forests and parks",
      ["Wild animals live in the wild.", "They find their own needs."],
    ),
    q1(
      "st2a-domwild-05",
      "foundation",
      "Which animal gives us milk in Kenya?",
      mcq(["Lion", "Cow", "Zebra", "Monkey"], 1),
      "Cow",
      ["Cows give milk.", "They are domestic animals."],
    ),
    q1(
      "st2a-domwild-06",
      "foundation",
      "Which animal lives in the Maasai Mara?",
      mcq(["Chicken", "Lion", "Rabbit", "Duck"], 1),
      "Lion",
      ["Lions live in Kenyan national parks.", "They are wild animals."],
    ),
    q1(
      "st2a-domwild-07",
      "foundation",
      "How do domestic animals depend on people?",
      mcq(
        ["They do not depend on anyone",
        "People give them food, water and shelter",
        "They hunt people",
        "They live only in forests",
      ],
        1,
      ),
      "People give them food, water and shelter",
      ["Domestic animals rely on us.", "We provide their needs."],
    ),
    q1(
      "st2a-domwild-08",
      "foundation",
      "Which of these is NOT a domestic animal?",
      mcq(["Goat", "Sheep", "Buffalo", "Cat"], 2),
      "Buffalo",
      ["Buffaloes are wild animals in Kenya.", "Goats, sheep and cats are domestic."],
    ),
    q1(
      "st2a-domwild-09",
      "foundation",
      "What do we call animals that live in the wild?",
      mcq(["Pets", "Wild animals", "Farm animals only", "Insects"], 1),
      "Wild animals",
      ["Wild animals live freely in nature.", "They are not kept by people."],
    ),
    q1(
      "st2a-domwild-10",
      "foundation",
      "Which animal do we keep to guard our homes?",
      mcq(["Elephant", "Dog", "Lion", "Giraffe"], 1),
      "Dog",
      ["Dogs guard homes.", "They are domestic animals."],
    ),
    q1(
      "st2a-domwild-11",
      "foundation",
      "Elephants in Amboseli are examples of:",
      mcq(["Domestic animals", "Wild animals", "Pets", "Farm animals"], 1),
      "Wild animals",
      ["Elephants live freely in parks.", "They are wild animals."],
    ),
    q1(
      "st2a-domwild-12",
      "foundation",
      "Which of these animals gives us eggs?",
      mcq(["Cow", "Chicken", "Goat", "Horse"], 1),
      "Chicken",
      ["Chickens lay eggs.", "They are domestic animals."],
    ),
    q1(
      "st2a-domwild-13",
      "standard",
      "A farmer keeps goats for meat and milk. Are goats domestic or wild?",
      mcq(
        ["Wild, because they have horns",
        "Domestic, because people keep and care for them",
        "Neither",
        "Both",
      ],
        1,
      ),
      "Domestic",
      ["People keep goats on farms.", "They depend on people for care."],
    ),
    q1(
      "st2a-domwild-14",
      "advanced",
      "Why must we protect wild animals?",
      mcq(
        [
          "They are useful to us and part of nature",
          "They are dangerous",
          "They eat our food",
          "We do not need to protect them",
        ],
        0,
      ),
      "They are useful and part of nature",
      ["Wild animals are part of the ecosystem.", "They attract tourists and keep balance."],
    ),
    q1(
      "st2a-domwild-15",
      "standard",
      "Look at the table. Which is a pair of domestic animals?",
      mcq(["Lion and elephant", "Cow and chicken", "Zebra and giraffe", "Monkey and hippo"], 1),
      "Cow and chicken",
      [
        "Cows and chickens are kept by people.",
        "Match the examples to the table.",
      ],
      animalTypesTable,
    ),
    q1(
      "st2a-domwild-16",
      "standard",
      "What is one way we use domestic animals?",
      mcq(
        [
          "They guard homes, give milk and eggs",
          "They live only in forests",
          "They hunt wild animals only",
          "They are not useful",
        ],
        0,
      ),
      "They give milk, eggs and guard homes",
      ["Domestic animals provide food and work.", "Dogs guard, cows give milk, chickens give eggs."],
    ),
    q1(
      "st2a-domwild-17",
      "standard",
      "Why do wild animals not depend on people for food?",
      mcq(
        [
          "They are too lazy",
        "They find their own food in nature",
          "People feed them all the time",
          "They do not need food",
        ],
        1,
      ),
      "They find their own food",
      ["Wild animals hunt or graze.","They are self-sufficient."],
    ),
    q1(
      "st2a-domwild-18",
      "standard",
      "Which of these is a wild animal found in Kenya?",
      mcq(["Rabbit", "Duck", "Giraffe", "Sheep"], 2),
      "Giraffe",
      ["Giraffes live in Kenyan savannahs.", "They are wild animals."],
    ),
    q1(
      "st2a-domwild-19",
      "advanced",
      "What harm can poaching cause to wild animals?",
      mcq(
        [
          "It helps them grow",
          "It reduces their numbers and can make them extinct",
          "It gives them more food",
          "It has no effect",
        ],
        1,
      ),
      "It reduces their numbers",
      ["Poaching kills wild animals.","Fewer animals may die out."],
    ),
    bq({
      key: "st2a-domwild-20",
      difficulty: "standard",
      prompt: "Name two domestic animals and two wild animals found in Kenya.",
      answer: text([
        "cow goat chicken",
        "lion elephant zebra",
        "dog cat sheep",
        "giraffe buffalo monkey",
      ]),
      finalAnswer: "e.g. Cow and chicken are domestic; lion and zebra are wild",
      steps: [
        ["Name a domestic animal", "Cow, goat, chicken, dog.", "M1"],
        ["Name a wild animal", "Lion, elephant, zebra, giraffe.", "A1"],
        ["Name one more of each", "Any correct pair.", "A1"],
      ],
      notes: ["Accept any correct domestic and wild animal examples."],
    }),
    bq({
      key: "st2a-domwild-21",
      difficulty: "standard",
      prompt:
        "Explain one way we depend on domestic animals and one way we should protect wild animals.",
      answer: text([
        "milk meat eggs",
        "guard homes",
        "do not poach",
        "protect forests",
        "tourism",
      ]),
      finalAnswer: "e.g. We get milk and eggs from cows and chickens; we protect wild animals by not poaching",
      steps: [
        ["State a use of domestic animals", "Food, milk, eggs, work, guarding.", "M1"],
        ["State a way to protect wild animals", "No poaching, protect habitats.", "A1"],
      ],
      notes: ["Accept any sensible dependence and protection examples."],
    }),
    q1(
      "st2a-domwild-22",
      "standard",
      "A monkey is seen swinging in a tree in a forest. Is it domestic or wild?",
      mcq(
        [
          "Domestic, because monkeys are cute",
          "Wild, because it lives freely in nature",
          "Neither",
          "Both",
        ],
        1,
      ),
      "Wild",
      ["Monkeys live freely in forests.","They are wild animals."],
    ),
    q1(
      "st2a-domwild-23",
      "advanced",
      "Why is it important that both domestic and wild animals exist?",
      mcq(
        [
          "Only domestic animals matter",
          "Domestic animals provide food and work; wild animals keep nature balanced",
          "Wild animals are useless",
          "They are the same",
        ],
        1,
      ),
      "Both serve different important roles",
      [
        "Domestic animals feed and help us.",
        "Wild animals maintain ecosystems.",
      ],
    ),
    q1(
      "st2a-domwild-24",
      "advanced",
      "Cutting down forests in a national park would most likely harm which animals most?",
      mcq(
        [
          "Domestic animals only",
          "Wild animals that live in those forests",
          "No animals",
          "Only pets",
        ],
        1,
      ),
      "Wild animals in those forests",
      [
        "Wild animals need forests for shelter.",
        "Deforestation destroys their homes.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

export const scitech2ExpandA: StrandSeed = {
  slug: "living-things",
  title: "Living Things",
  subStrands: [
    {
      slug: "plants",
      title: "Plants",
      description:
        "Needs of plants, parts and uses of plants, and how plants grow from seeds.",
      concepts: [plantNeeds, plantParts, plantGrowth],
    },
    {
      slug: "animals",
      title: "Animals",
      description:
        "Needs of animals and the difference between domestic and wild animals.",
      concepts: [animalNeeds, domesticWild],
    },
  ],
};
