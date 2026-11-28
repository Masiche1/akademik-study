import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 1 Science and Technology — expansion strand B.
 * Covers new topics: plants and their parts, animals and their needs,
 * weather and seasons, technology around us, and ways of communicating.
 * Question keys are prefixed "st1b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const plantPartsTable = table(
  ["Part of the plant", "What it does"],
  [
    ["Roots", "Take water and food from the soil and hold the plant"],
    ["Stem", "Holds the plant up and carries water to the leaves"],
    ["Leaves", "Make food for the plant using sunlight and air"],
    ["Flower", "Makes seeds and attracts bees and butterflies"],
    ["Fruit", "Holds the seeds, like the mango or orange"],
  ],
  "Parts of a plant",
);

const plantNeedsFlow = flow(
  "What a plant needs to grow",
  [
    ["Sunlight", "Plants need sunlight to make their food."],
    ["Water", "Water from the soil feeds the whole plant."],
    ["Air", "Plants take in air through their leaves."],
    ["Good soil", "Soil holds the roots and gives food."],
  ],
  { caption: "Give a plant all four and it grows well." },
);

const animalNeedsTable = table(
  ["Need", "What it gives the animal"],
  [
    ["Food", "Gives the animal energy to move and grow"],
    ["Water", "Keeps the animal's body working"],
    ["Air", "Animals breathe air all the time"],
    ["Shelter", "A safe place like a coop, pen or den"],
  ],
  "Needs of animals",
);

const habitatTable = table(
  ["Animal", "Where it lives"],
  [
    ["Hen", "In a coop on the farm"],
    ["Goat", "In a pen or on the shamba"],
    ["Fish", "In water like a river or dam"],
    ["Bird", "In a nest on a tree"],
    ["Lion", "In the wild forest or grassland"],
  ],
  "Where animals live",
);

const weatherTable = table(
  ["Weather", "What we see", "What we may wear or do"],
  [
    ["Sunny", "Bright sun and blue sky", "Wear a hat and light clothes"],
    ["Rainy", "Dark clouds and rain falling", "Carry an umbrella or raincoat"],
    ["Windy", "Trees and flags moving", "Hold your hat tight"],
    ["Cloudy", "Grey clouds covering the sky", "A light jacket may help"],
  ],
  "Different kinds of weather",
);

const seasonTable = table(
  ["Season", "Weather", "What happens"],
  [
    ["Rainy season", "Much rain", "Crops grow well; carry raincoats"],
    ["Dry season", "Little or no rain", "Rivers may get low; water plants"],
  ],
  "Seasons in Kenya",
);

const toolsTable = table(
  ["Tool or machine", "What it helps us do"],
  [
    ["Hoe or jembe", "Dig the soil and weed the farm"],
    ["Panga", "Cut grass and clear bushes"],
    ["Bicycle", "Carry things and move around quickly"],
    ["Torch", "Give light when it is dark"],
    ["Radio", "Play news, music and announcements"],
  ],
  "Technology we use every day",
);

const commTable = table(
  ["Way to communicate", "Example"],
  [
    ["Talking", "Two friends talking face to face"],
    ["Telephone or mobile phone", "Calling grandma in another town"],
    ["Letters", "Writing and sending a letter by post"],
    ["Radio", "Hearing announcements and news"],
    ["Signals", "Waving hands or using a drum to send a message"],
  ],
  "Ways of communicating",
);

/* ------------------------------------------------------------------ */
/* 1. Plants                                                          */
/* ------------------------------------------------------------------ */

const plants = makeConcept({
  slug: "g1b-plants",
  title: "Plants and their parts",
  summary:
    "Name the parts of a plant and say what each part does and what plants need to grow.",
  lesson: {
    objectives: [
      "Name the parts of a plant: roots, stem, leaves, flowers and fruit",
      "Say what each part of a plant does",
      "List what plants need to grow: sunlight, water, air and soil",
    ],
    explanation: [
      "A plant has many parts. The roots grow under the ground and take in water and food from the soil. They also hold the plant firmly. The stem stands the plant up and carries water from the roots up to the leaves.",
      "The leaves are the kitchen of the plant. They make food using sunlight, air and water. The flowers are beautiful and attract bees and butterflies. Inside the flower, seeds are made. The fruit, like a mango or orange, holds the seeds.",
      "Plants need four things to grow well: sunlight, water, air and good soil. If a plant does not get these, it will not grow. That is why farmers water crops and pull out weeds. We also take care of plants by not breaking their stems and not picking all the flowers.",
    ],
    keyFacts: [
      {
        title: "Parts of a plant",
        statement:
          "Roots, stem, leaves, flowers and fruit are parts of a plant.",
      },
      {
        title: "What plants need",
        statement:
          "Plants need sunlight, water, air and good soil to grow.",
      },
      {
        title: "Leaves make food",
        statement:
          "Leaves make food for the plant using sunlight, air and water.",
      },
    ],
    workedExample: {
      problem: "Which part of the plant takes in water from the soil?",
      steps: [
        "Water is found in the soil.",
        "The roots grow in the soil.",
        "So the roots take in water and food.",
      ],
      answer: "The roots.",
    },
    commonMistakes: [
      "Thinking leaves drink water instead of making food",
      "Forgetting that roots are under the ground",
      "Thinking plants do not need air",
    ],
    realLifeLink:
      "On a Kenyan shamba, sukuma wiki, maize and beans all need sun and rain. When the dry season comes, farmers water their crops because plants cannot grow well without water.",
    diagrams: [plantPartsTable, plantNeedsFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Plant parts",
      statement:
        "Roots take water from soil, the stem holds the plant up, leaves make food, flowers make seeds and fruit holds seeds.",
    },
    {
      kind: "principle",
      title: "Needs of plants",
      statement:
        "Plants need sunlight, water, air and good soil to grow and stay healthy.",
    },
  ],
  questions: [
    q1(
      "st1b-plants-01",
      "foundation",
      "Which part of the plant grows under the ground?",
      mcq(["Leaves", "Flowers", "Roots", "Fruit"], 2),
      "Roots",
      ["Roots grow under the ground in soil.", "They take in water and food."],
    ),
    q1(
      "st1b-plants-02",
      "foundation",
      "Which part of the plant holds it up?",
      mcq(["Stem", "Roots", "Fruit", "Petals"], 0),
      "Stem",
      ["The stem stands the plant up.", "It also carries water to the leaves."],
    ),
    q1(
      "st1b-plants-03",
      "foundation",
      "Which part of the plant makes food using sunlight?",
      mcq(["Roots", "Leaves", "Fruit", "Stem"], 1),
      "Leaves",
      [
        "Leaves are the kitchen of the plant.",
        "They use sunlight, air and water to make food.",
      ],
    ),
    q1(
      "st1b-plants-04",
      "foundation",
      "Which part of the plant makes seeds?",
      mcq(["Roots", "Stem", "Leaf", "Flower"], 3),
      "Flower",
      ["Flowers make seeds.", "They also attract bees and butterflies."],
    ),
    q1(
      "st1b-plants-05",
      "foundation",
      "Which part of the plant holds the seeds, like the mango?",
      mcq(["Roots", "Stem", "Fruit", "Leaf"], 2),
      "Fruit",
      ["Fruit holds the seeds.", "Mango and orange are fruits."],
    ),
    q1(
      "st1b-plants-06",
      "foundation",
      "Which of these does a plant need to grow?",
      mcq(["Sunlight", "Candies", "Television", "Toys"], 0),
      "Sunlight",
      ["Plants need sunlight to make food.", "Sunlight is one of the four needs."],
    ),
    q1(
      "st1b-plants-07",
      "foundation",
      "Which of these does a plant need to grow?",
      mcq(["Water", "Sweets", "Television", "Games"], 0),
      "Water",
      ["Plants need water from the soil.", "Water feeds the whole plant."],
    ),
    q1(
      "st1b-plants-08",
      "foundation",
      "How many things does a plant need to grow well?",
      mcq(["Two", "Three", "Four", "Ten"], 2),
      "Four",
      [
        "Sunlight, water, air and soil make four.",
        "All four are needed.",
      ],
    ),
    q1(
      "st1b-plants-16",
      "standard",
      "What happens if a plant is kept in a dark room?",
      mcq(
        [
          "It grows faster",
          "It cannot make food because it has no sunlight",
          "It makes more flowers",
          "Nothing changes",
        ],
        1,
      ),
      "It cannot make food without sunlight",
      [
        "Leaves need sunlight to make food.",
        "A dark plant will not grow well.",
      ],
    ),
    q1(
      "st1b-plants-17",
      "standard",
      "Why do leaves look green?",
      mcq(
        [
          "They are painted green",
          "They contain a green substance that helps them make food",
          "They are made of plastic",
          "They are always yellow",
        ],
        1,
      ),
      "They contain a green substance that helps make food",
      ["The green in leaves helps them use sunlight.", "It is called chlorophyll."],
    ),
    q1(
      "st1b-plants-18",
      "standard",
      "A mango tree has flowers in January and mangoes in March. What do the flowers become?",
      mcq(["Roots", "Leaves", "Fruit with seeds", "Soil"], 2),
      "Fruit with seeds",
      [
        "Flowers make seeds and then fruit.",
        "Mangoes grow from the flowers.",
      ],
    ),
    q1(
      "st1b-plants-19",
      "standard",
      "Why is good soil important for plants?",
      mcq(
        [
          "Soil is pretty",
          "Soil holds roots and gives them food and water",
          "Soil makes plants walk",
          "Soil is only for building",
        ],
        1,
      ),
      "Soil holds roots and gives food and water",
      [
        "Roots grow in soil.",
        "Soil holds the plant and feeds it.",
      ],
    ),
    bq({
      key: "st1b-plants-21",
      difficulty: "standard",
      prompt: "Name any two parts of a plant and say what each one does.",
      answer: text([
        "roots water",
        "stem hold",
        "leaves food",
        "flower seeds",
        "fruit seeds",
        "roots take water",
        "stem carries water",
        "leaves make food",
      ]),
      finalAnswer: "e.g. Roots take in water; leaves make food",
      steps: [
        ["Name a plant part", "Roots, stem, leaves, flowers or fruit.", "M1"],
        ["Say what it does", "Roots take water; leaves make food.", "A1"],
        ["Name a second part with its job", "Any other correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct part-plus-function pair, maximum three."],
    }),
    bq({
      key: "st1b-plants-22",
      difficulty: "standard",
      prompt: "List the four things a plant needs to grow well.",
      answer: text([
        "sunlight water air soil",
        "sun water air soil",
        "sunlight water air good soil",
      ]),
      finalAnswer: "Sunlight, water, air and good soil",
      steps: [
        ["List the four needs", "Sunlight, water, air and soil.", "M1"],
        ["Give all four correctly", "All four must be named.", "A1"],
        ["Order does not matter", "Any order is acceptable.", "A1"],
      ],
      notes: ["Award one mark per correct need, maximum four."],
    }),
    q1(
      "st1b-plants-23",
      "standard",
      "Kamau finds a seed in a pawpaw. Which part of the plant was the seed inside?",
      mcq(["Roots", "Stem", "Flower or fruit", "Leaves"], 2),
      "Flower or fruit",
      [
        "Seeds are made in the flower.",
        "They are held inside the fruit like a pawpaw.",
      ],
    ),
    q1(
      "st1b-plants-24",
      "standard",
      "Why do plants have flowers that are bright and sweet-smelling?",
      mcq(
        [
          "To scare people away",
          "To attract bees and butterflies that help make seeds",
          "To look like animals",
          "Flowers do not have a reason",
        ],
        1,
      ),
      "To attract bees and butterflies",
      [
        "Bright colours and smell attract insects.",
        "Insects help pollinate the flowers.",
      ],
    ),
    q1(
      "st1b-plants-26",
      "advanced",
      "A potted plant near a window grows better than one in a dark cupboard. Why?",
      mcq(
        [
          "Windows have better soil",
          "The plant near the window gets sunlight for its leaves to make food",
          "Cupboards are too warm",
          "Plants like being closed in",
        ],
        1,
      ),
      "It gets sunlight for its leaves",
      [
        "Leaves need sunlight to make food.",
        "The dark cupboard blocks sunlight.",
      ],
    ),
    q1(
      "st1b-plants-27",
      "advanced",
      "If all the roots of a plant are damaged, what will most likely happen?",
      mcq(
        [
          "The plant will grow faster",
          "The plant cannot take in water and food, so it will wilt and die",
          "Only the flowers will fall",
          "Nothing will happen",
        ],
        1,
      ),
      "The plant cannot take in water and will die",
      [
        "Roots take in water and food.",
        "Without roots the plant starves and dries.",
      ],
    ),
    bq({
      key: "st1b-plants-29",
      difficulty: "advanced",
      prompt:
        "Wanjiru keeps two bean plants. One gets water and sun; the other is hidden in a box. Predict what happens to each and explain why.",
      answer: text([
        "first grows",
        "second dies",
        "needs sunlight",
        "needs water",
        "box no sun",
        "hidden plant wilt",
      ]),
      finalAnswer:
        "The plant with water and sun grows; the hidden one wilts because it lacks sunlight.",
      steps: [
        ["Plant one has water and sunlight", "Both are needs of plants.", "M1"],
        ["Plant one grows well", "It gets what it needs.", "A1"],
        ["Plant two lacks sunlight", "The box blocks the sun.", "A1"],
        ["Plant two will not grow or will die", "Plants need sunlight to make food.", "A1"],
      ],
      notes: ["Award marks for correct prediction and correct reason each."],
    }),
    bq({
      key: "st1b-plants-30",
      difficulty: "advanced",
      prompt:
        "Match each plant part to its job: roots, stem, leaves, flowers.",
      answer: text([
        "roots water",
        "stem hold",
        "leaves food",
        "flowers seeds",
        "roots soil stem up leaves food flowers seeds",
      ]),
      finalAnswer:
        "Roots—take in water; stem—holds plant up; leaves—make food; flowers—make seeds",
      steps: [
        ["Match roots to taking in water", "Roots grow in soil.", "M1"],
        ["Match stem to holding the plant up", "Stem is like a support.", "A1"],
        ["Match leaves to making food", "Leaves use sunlight.", "A1"],
        ["Match flowers to making seeds", "Seeds grow inside flowers.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Animals                                                         */
/* ------------------------------------------------------------------ */

const animals = makeConcept({
  slug: "g1b-animals",
  title: "Animals and their needs",
  summary:
    "Name what animals need to live and say where different animals live.",
  lesson: {
    objectives: [
      "Name what animals need: food, water, air and shelter",
      "Say where animals live, like coops, pens, nests and forests",
      "Give examples of animals and their homes",
    ],
    explanation: [
      "Animals are living things that move and need food. Just like plants, animals need four things: food, water, air and shelter. Food gives them energy. Water keeps their bodies working. Air lets them breathe. Shelter is a safe place where they sleep and hide from danger.",
      "Different animals live in different homes. A hen lives in a coop. A goat lives in a pen on the shamba. A fish lives in water. A bird builds a nest in a tree. A lion lives in the wild forest or grassland. Animals that live with people, like chickens, goats, cows and dogs, are called domestic animals. Animals that live in the wild, like lions, elephants and monkeys, are called wild animals.",
      "We must take care of animals by feeding them, giving them clean water and keeping their homes clean. Wild animals must be left in their homes so they can live in peace.",
    ],
    keyFacts: [
      {
        title: "Needs of animals",
        statement: "Animals need food, water, air and shelter to live.",
      },
      {
        title: "Animal homes",
        statement:
          "Hens live in coops, goats in pens, fish in water, birds in nests and lions in the wild.",
      },
      {
        title: "Domestic and wild",
        statement:
          "Domestic animals live with people; wild animals live in the wild.",
        },
    ],
    workedExample: {
      problem: "Where does a hen live?",
      steps: [
        "A hen is a domestic animal.",
        "People keep hens for eggs.",
        "Hens sleep in a coop at night.",
      ],
      answer: "A hen lives in a coop.",
    },
    commonMistakes: [
      "Thinking animals do not need water",
      "Forgetting that fish live in water",
      "Thinking all animals live with people",
    ],
    realLifeLink:
      "On a Kenyan shamba you will see hens in a coop, goats in a pen, cows in a kraal and a dog guarding the home. Each animal has a place it calls home.",
    diagrams: [animalNeedsTable, habitatTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Needs of animals",
      statement:
        "Animals need food for energy, water to live, air to breathe and shelter for safety.",
    },
    {
      kind: "definition",
      title: "Domestic and wild animals",
      statement:
        "Domestic animals like hens and goats live with people; wild animals like lions live in the wild.",
    },
  ],
  questions: [
    q1(
      "st1b-animals-01",
      "foundation",
      "Which of these does an animal need to live?",
      mcq(["Food", "Sweets only", "Television", "Books"], 0),
      "Food",
      ["Food gives animals energy.", "Animals need food to grow and move."],
    ),
    q1(
      "st1b-animals-02",
      "foundation",
      "Which of these does an animal need to live?",
      mcq(["Water", "Soap", "Chalk", "Paper"], 0),
      "Water",
      ["Water keeps the animal's body working.", "Animals drink water every day."],
    ),
    q1(
      "st1b-animals-03",
      "foundation",
      "What do animals breathe?",
      mcq(["Water", "Air", "Smoke", "Dust"], 1),
      "Air",
      ["Animals breathe air.", "Without air they cannot live."],
    ),
    q1(
      "st1b-animals-04",
      "foundation",
      "What is shelter for an animal?",
      mcq(
        ["A safe place to sleep and hide",
          "A place to eat only",
          "A kind of food",
          "A toy"],
        0,
      ),
      "A safe place to sleep and hide",
      ["Shelter keeps animals safe.", "Coops, pens and dens are shelter."],
    ),
    q1(
      "st1b-animals-05",
      "foundation",
      "How many needs does an animal have, like a plant?",
      mcq(["Two", "Three", "Four", "Six"], 2),
      "Four",
      [
        "Food, water, air and shelter make four.",
        "Animals and plants share these needs.",
      ],
    ),
    q1(
      "st1b-animals-06",
      "foundation",
      "Where does a hen sleep at night?",
      mcq(["In a tree", "In a coop", "In the river", "On the roof"], 1),
      "In a coop",
      ["Hens live in coops.", "The coop keeps them safe."],
    ),
    q1(
      "st1b-animals-07",
      "foundation",
      "Where does a fish live?",
      mcq(["In the sky", "In water", "In a coop", "In a nest"], 1),
      "In water",
      ["Fish live in water.", "They breathe through gills in water."],
    ),
    q1(
      "st1b-animals-08",
      "foundation",
      "Where does a bird build its home?",
      mcq(["In a coop", "In a nest in a tree", "In the soil", "In a pen"], 1),
      "In a nest in a tree",
      ["Birds build nests.", "Nests are usually in trees."],
    ),
    q1(
      "st1b-animals-16",
      "standard",
      "Why do wild animals need their forest homes protected?",
      mcq(
        [
          "Forests are only for trees",
          "Wild animals need the forest for food, water and shelter",
          "Animals can live anywhere",
          "Forests are dangerous for people only",
        ],
        1,
      ),
      "Wild animals need the forest for food, water and shelter",
      [
        "The forest gives wild animals everything they need.",
        "Cutting forests destroys their homes.",
      ],
    ),
    q1(
      "st1b-animals-17",
      "standard",
      "What is the difference between a domestic and a wild animal?",
      mcq(
        [
          "Domestic animals are bigger",
          "Domestic animals live with people; wild animals live in the wild",
          "Wild animals are smaller",
          "There is no difference",
        ],
        1,
      ),
      "Domestic live with people; wild live in the wild",
      ["Domestic animals are kept by people.", "Wild animals live freely."],
    ),
    q1(
      "st1b-animals-18",
      "standard",
      "A farmer keeps the goat pen clean every day. Why?",
      mcq(
        [
          "Clean pens look nice only",
          "Clean shelters keep animals healthy and free from disease",
          "Goats like dirty pens",
          "It makes no difference",
        ],
        1,
      ),
      "Clean shelters keep animals healthy",
      [
        "Dirty pens spread germs and disease.",
        "Clean water and shelter keep animals well.",
      ],
    ),
    q1(
      "st1b-animals-19",
      "standard",
      "Which animal breathes air using lungs, like humans?",
      mcq(["Fish", "Goat", "Worm", "None of these"], 1),
      "Goat",
      [
        "Goats are mammals and breathe air.",
        "Fish breathe water through gills.",
      ],
    ),
    bq({
      key: "st1b-animals-21",
      difficulty: "standard",
      prompt: "Name any two needs of animals and say why each one matters.",
      answer: text([
        "food energy",
        "water body",
        "air breathe",
        "shelter safe",
        "food grows",
        "water drink",
      ]),
      finalAnswer: "e.g. Food gives energy; shelter keeps animals safe",
      steps: [
        ["Name a need of animals", "Food, water, air or shelter.", "M1"],
        ["Say why it matters", "Food gives energy; shelter keeps safe.", "A1"],
        ["Name a second need with reason", "Any other correct need.", "A1"],
      ],
      notes: ["Award one mark per correct need-with-reason pair, maximum three."],
    }),
    bq({
      key: "st1b-animals-22",
      difficulty: "standard",
      prompt: "Name two domestic animals and two wild animals.",
      answer: text([
        "hen goat cow dog",
        "lion elephant monkey zebra",
        "chicken goat",
        "lion elephant",
        "cow hen dog",
        "monkey zebra",
      ]),
      finalAnswer: "e.g. Domestic: hen and goat; wild: lion and elephant",
      steps: [
        ["Name two domestic animals", "Hens, goats, cows, dogs, sheep.", "M1"],
        ["Name two wild animals", "Lions, elephants, monkeys, zebras.", "A1"],
        ["Do not mix the groups", "Domestic live with people; wild live free.", "A1"],
      ],
      notes: ["Award marks for two correct domestic and two correct wild animals."],
    }),
    q1(
      "st1b-animals-23",
      "standard",
      "A hen, a goat and a cow all live on the same shamba. What do they all need?",
      mcq(
        [
          "Only grass",
          "Food, water, air and shelter",
          "Only a coop",
          "Only a pen",
        ],
        1,
      ),
      "Food, water, air and shelter",
      ["All animals share the same four needs.", "Homes differ but needs are the same."],
    ),
    q1(
      "st1b-animals-24",
      "standard",
      "Where does a lion find shelter in the wild?",
      mcq(["In a coop", "In caves or thick bushes", "In a river", "In a nest"], 1),
      "In caves or thick bushes",
      ["Lions hide in caves or thick bushes.", "These are their natural shelters."],
    ),
    q1(
      "st1b-animals-26",
      "advanced",
      "If a pond dries up in the dry season, which animals are most affected first?",
      mcq(
        [
          "Only birds",
          "Fish and other water animals, because they cannot live without water",
          "Only lions",
          "No animals are affected",
        ],
        1,
      ),
      "Fish and water animals",
      [
        "Fish live in water and cannot leave it.",
        "Land animals can move to find water.",
      ],
    ),
    q1(
      "st1b-animals-27",
      "advanced",
      "Why is it wrong to say that plants and animals have completely different needs?",
      mcq(
        [
          "It is correct; they are totally different",
          "Both need water, air and a place to live; only food differs",
          "Plants need nothing",
          "Animals need nothing",
        ],
        1,
      ),
      "Both need water, air and shelter",
      [
        "Plants and animals share water, air and shelter needs.",
        "Plants make food; animals eat food.",
      ],
    ),
    bq({
      key: "st1b-animals-29",
      difficulty: "advanced",
      prompt:
        "Otieno sees a hen in a coop, a goat in a pen and a lion in a reserve. Sort them as domestic or wild and give a reason for each.",
      answer: text([
        "hen domestic",
        "goat domestic",
        "lion wild",
        "live with people",
        "live in wild",
      ]),
      finalAnswer:
        "Hen and goat are domestic; lion is wild because it lives freely in its reserve.",
      steps: [
        ["Identify domestic animals", "Hen and goat live with people.", "M1"],
        ["Identify the wild animal", "Lion lives freely in the reserve.", "A1"],
        ["Give a reason for each group", "Domestic are kept; wild live in nature.", "A1"],
      ],
      notes: ["Award marks for correct sorting and reasons."],
    }),
    bq({
      key: "st1b-animals-30",
      difficulty: "advanced",
      prompt:
        "Match each animal to its home: hen, fish, bird, lion.",
      answer: text([
        "hen coop",
        "fish water",
        "bird nest",
        "lion forest",
        "hen coop fish water bird nest lion forest",
      ]),
      finalAnswer: "Hen—coop; fish—water; bird—nest; lion—forest",
      steps: [
        ["Match hen to coop", "Hens sleep in coops.", "M1"],
        ["Match fish to water", "Fish live in rivers and ponds.", "A1"],
        ["Match bird to nest", "Birds build nests in trees.", "A1"],
        ["Match lion to forest", "Lions live in wild forests.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Weather                                                         */
/* ------------------------------------------------------------------ */

const weather = makeConcept({
  slug: "g1b-weather",
  title: "Weather and the sky",
  summary:
    "Describe sunny, rainy, windy and cloudy weather and say how weather affects us.",
  lesson: {
    objectives: [
      "Name different kinds of weather: sunny, rainy, windy and cloudy",
      "Say what we see and do in each kind of weather",
      "Explain how weather affects what we wear and do",
    ],
    explanation: [
      "Weather is what the sky and air are like on a day. On a sunny day we see a bright sun and a blue sky. We wear light clothes and a hat. On a rainy day dark clouds cover the sky and rain falls. We carry umbrellas and raincoats, and we stay dry.",
      "On a windy day the wind blows hard and trees and flags move. We hold our hats tight and close windows. On a cloudy day grey clouds cover the sky but it may not rain. The day is cooler and darker than a sunny day.",
      "Weather changes from day to day. We can tell the weather by looking at the sky and feeling the air. Knowing the weather helps us plan: we dry clothes on sunny days, we carry raincoats when it rains and we plant crops before the rains. Farmers watch the sky to know when to plant.",
    ],
    keyFacts: [
      {
        title: "Kinds of weather",
        statement:
          "Sunny, rainy, windy and cloudy are kinds of weather.",
      },
      {
        title: "Weather and clothes",
        statement:
          "We wear light clothes on sunny days and raincoats when it rains.",
      },
      {
        title: "Weather changes",
        statement: "Weather changes every day, so we watch the sky.",
      },
    ],
    workedExample: {
      problem: "What should you carry when the sky is full of dark clouds?",
      steps: [
        "Dark clouds mean rain is coming.",
        "Rain makes us wet.",
        "So we carry an umbrella or raincoat.",
      ],
      answer: "An umbrella or raincoat.",
    },
    commonMistakes: [
      "Thinking weather never changes",
      "Forgetting that clouds can mean rain",
      "Thinking wind only happens at the coast",
    ],
    realLifeLink:
      "In Kenya the weather changes often. You might leave home under a sunny sky and reach school in the rain. That is why many Kenyan children carry a raincoat or umbrella to school.",
    diagrams: [weatherTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Weather",
      statement:
        "Weather is what the sky and air are like on a particular day.",
    },
    {
      kind: "property",
      title: "Weather kinds",
      statement:
        "Sunny, rainy, windy and cloudy describe different kinds of weather.",
    },
  ],
  questions: [
    q1(
      "st1b-weather-01",
      "foundation",
      "What is weather?",
      mcq(
        ["What the sky and air are like on a day",
          "A kind of food",
          "A school subject",
          "A type of animal"],
        0,
      ),
      "What the sky and air are like on a day",
      ["Weather describes the day.", "It can be sunny, rainy or windy."],
    ),
    q1(
      "st1b-weather-02",
      "foundation",
      "On a sunny day we see",
      mcq(["Dark clouds", "A bright sun and blue sky", "Rain", "Snow"], 1),
      "A bright sun and blue sky",
      ["Sunny weather has bright sun.", "The sky is usually blue."],
    ),
    q1(
      "st1b-weather-03",
      "foundation",
      "What falls from the sky on a rainy day?",
      mcq(["Leaves", "Rain", "Suns", "Stars"], 1),
      "Rain",
      ["Rain falls on rainy days.", "We use umbrellas when it rains."],
    ),
    q1(
      "st1b-weather-04",
      "foundation",
      "What moves hard on a windy day?",
      mcq(["The sun", "The wind blows trees and flags", "The moon", "Nothing moves"], 1),
      "The wind blows trees and flags",
      ["Wind makes trees and flags move.", "It can be strong or gentle."],
    ),
    q1(
      "st1b-weather-05",
      "foundation",
      "What covers the sky on a cloudy day?",
      mcq(["Blue sky", "The sun", "Grey clouds", "Stars"], 2),
      "Grey clouds",
      ["Cloudy days have grey clouds.", "It may rain later."],
    ),
    q1(
      "st1b-weather-06",
      "foundation",
      "What should you carry to school on a rainy day?",
      mcq(["A hat only", "A raincoat or umbrella", "A fan", "Sunglasses only"], 1),
      "A raincoat or umbrella",
      ["Rain makes us wet.", "Raincoats and umbrellas keep us dry."],
    ),
    q1(
      "st1b-weather-07",
      "foundation",
      "What should you wear on a very sunny day?",
      mcq(["A raincoat", "A hat and light clothes", "A sweater", "Boots only"], 1),
      "A hat and light clothes",
      ["Sun can burn the skin.", "Hats and light clothes keep us cool."],
    ),
    q1(
      "st1b-weather-08",
      "foundation",
      "How many main kinds of weather did we learn?",
      mcq(["Two", "Three", "Four", "Ten"], 2),
      "Four",
      ["Sunny, rainy, windy and cloudy.", "That makes four kinds."],
    ),
    q1(
      "st1b-weather-16",
      "standard",
      "Why do we say the weather changes every day?",
      mcq(
        [
          "The sun never moves",
          "The sky and air change, so it can be sunny one day and rainy the next",
          "Weather is always the same",
          "Only wind changes",
        ],
        1,
      ),
      "The sky and air change daily",
      ["Weather is not fixed.", "We check the sky each day."],
    ),
    q1(
      "st1b-weather-17",
      "standard",
      "Amani is playing outside and dark clouds appear. What should he do first?",
      mcq(
        [
          "Keep playing in the open",
          "Get ready with a raincoat or go inside",
          "Take off all clothes",
          "Go swimming",
        ],
        1,
      ),
      "Get ready with a raincoat or go inside",
      [
        "Dark clouds mean rain is coming.",
        "Being ready keeps him dry.",
      ],
    ),
    q1(
      "st1b-weather-18",
      "standard",
      "Why is it dangerous to stand under a tall tree during a storm?",
      mcq(
        [
          "Trees give shade in storms",
          "Lightning may strike the tree and strong wind may break it",
          "Trees are always safe",
          "It is not dangerous",
        ],
        1,
      ),
      "Lightning and breaking branches are dangerous",
      [
        "Tall trees attract lightning.",
        "Wind can break branches.",
      ],
    ),
    q1(
      "st1b-weather-19",
      "standard",
      "Which is true about windy weather?",
      mcq(
        [
          "Wind always brings rain",
          "Wind can blow dust, move trees and make it cooler",
          "Wind never affects us",
          "Wind only happens at night",
        ],
        1,
      ),
      "Wind moves trees and can cool us",
      [
        "Wind is moving air.",
        "It affects trees, dust and how we feel.",
      ],
    ),
    bq({
      key: "st1b-weather-21",
      difficulty: "standard",
      prompt: "Name two kinds of weather and say what we see in each.",
      answer: text([
        "sunny sun blue sky",
        "rainy rain clouds",
        "windy wind trees",
        "cloudy grey clouds",
        "sun rain wind clouds",
      ]),
      finalAnswer: "e.g. Sunny—bright sun; rainy—rain from clouds",
      steps: [
        ["Name a kind of weather", "Sunny, rainy, windy or cloudy.", "M1"],
        ["Say what we see in it", "Sun, rain, wind or clouds.", "A1"],
        ["Name a second weather with what we see", "Any other correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct weather-with-description pair."],
    }),
    bq({
      key: "st1b-weather-22",
      difficulty: "standard",
      prompt: "Describe what you would wear or carry on a rainy day.",
      answer: text([
        "raincoat",
        "umbrella",
        "boots",
        "raincoat umbrella",
        "umbrella boots",
      ]),
      finalAnswer: "e.g. A raincoat or umbrella to stay dry",
      steps: [
        ["Choose something that keeps dry", "Raincoat, umbrella or boots.", "M1"],
        ["Explain why", "Rain makes us wet and cold.", "A1"],
      ],
      notes: ["Accept any reasonable rain protection item."],
    }),
    q1(
      "st1b-weather-23",
      "standard",
      "Which weather helps crops grow best?",
      mcq(["Drought", "Rainy weather", "Strong wind only", "Fog"], 1),
      "Rainy weather",
      ["Crops need water.", "Rain waters the crops."],
    ),
    q1(
      "st1b-weather-24",
      "standard",
      "In some countries, small balls of ice fall from the sky during storms. What are they called?",
      mcq(["Rain", "Snow", "Hail", "Fog"], 2),
      "Hail",
      ["Hail is ice that falls like rain.", "It can damage crops and roofs."],
    ),
    q1(
      "st1b-weather-26",
      "advanced",
      "Why do we check the weather before a school trip?",
      mcq(
        [
          "Weather does not matter",
          "So we can prepare clothes and activities for rain, sun or wind",
          "To know the date only",
          "Trips are cancelled always",
        ],
        1,
      ),
      "So we can prepare for the weather",
      [
        "Weather affects what we wear and do.",
        "Checking helps us plan safely.",
      ],
    ),
    q1(
      "st1b-weather-27",
      "advanced",
      "During the dry season, what happens to rivers and crops?",
      mcq(
        [
          "Rivers rise and crops flood",
          "Rivers may get low and crops may dry without rain",
          "Nothing changes",
          "It rains every day",
        ],
        1,
      ),
      "Rivers get low and crops may dry",
      [
        "Dry season has little rain.",
        "Plants and rivers need rain.",
      ],
    ),
    bq({
      key: "st1b-weather-29",
      difficulty: "advanced",
      prompt:
        "Compare a sunny day and a rainy day: what do we see, wear and do differently?",
      answer: text([
        "sunny bright",
        "rainy rain",
        "hat light clothes",
        "raincoat umbrella",
        "dry clothes sunny",
        "stay dry rain",
      ]),
      finalAnswer:
        "Sunny—bright sun, light clothes, dry clothes; rainy—rain, raincoat, stay dry.",
      steps: [
        ["Describe the sunny day", "Bright sun and blue sky.", "M1"],
        ["Describe the rainy day", "Dark clouds and rain.", "A1"],
        ["Compare what we wear or do", "Hat vs raincoat; drying vs staying dry.", "A1"],
        ["Give one correct difference", "Any clear difference scores.", "A1"],
      ],
      notes: ["Award marks for correct descriptions and differences."],
    }),
    bq({
      key: "st1b-weather-30",
      difficulty: "advanced",
      prompt:
        "Match each weather to its sign: sunny, rainy, windy, cloudy.",
      answer: text([
        "sunny sun",
        "rainy rain",
        "windy wind",
        "cloudy clouds",
        "sun rain wind clouds",
      ]),
      finalAnswer: "Sunny—sun; rainy—rain; windy—wind; cloudy—clouds",
      steps: [
        ["Match sunny to sun", "Sunny days have bright sun.", "M1"],
        ["Match rainy to rain", "Rain falls on rainy days.", "A1"],
        ["Match windy to wind", "Wind blows trees and flags.", "A1"],
        ["Match cloudy to clouds", "Grey clouds cover the sky.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum four."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Seasons                                                         */
/* ------------------------------------------------------------------ */

const seasons = makeConcept({
  slug: "g1b-seasons",
  title: "Seasons in Kenya",
  summary:
    "Describe the rainy and dry seasons and say how each one affects plants, animals and people.",
  lesson: {
    objectives: [
      "Name the two main seasons in Kenya: rainy and dry",
      "Say what happens to weather, crops and animals in each season",
      "Explain why seasons matter to farmers and families",
    ],
    explanation: [
      "Kenya does not have four seasons like Europe. Kenya has two main seasons: the rainy season and the dry season. In the rainy season there is much rain, the sky is often cloudy and crops grow well. In the dry season there is little or no rain, the sun is strong and rivers may get low.",
      "Seasons affect everything. In the rainy season farmers plant maize, beans and vegetables because the crops get enough water. Animals find plenty of grass to eat. In the dry season grass becomes dry and brown, water is scarce and farmers may water their crops. Some animals move to find water.",
      "We also change our habits with the seasons. In the rainy season we carry raincoats and umbrellas, and we dry clothes quickly because everything gets wet. In the dry season we drink more water, wear lighter clothes and protect crops from strong sun. Knowing the seasons helps us plan our lives.",
    ],
    keyFacts: [
      {
        title: "Two seasons",
        statement:
          "Kenya has two main seasons: the rainy season and the dry season.",
      },
      {
        title: "Rainy season",
        statement:
          "Much rain falls; crops grow well and animals find food.",
      },
      {
        title: "Dry season",
        statement:
          "Little rain; sun is strong and water may be scarce.",
      },
    ],
    workedExample: {
      problem: "When do farmers plant most of their crops in Kenya?",
      steps: [
        "Crops need water to grow.",
        "The rainy season brings much rain.",
        "So farmers plant at the start of the rains.",
      ],
      answer: "At the start of the rainy season.",
    },
    commonMistakes: [
      "Thinking Kenya has four seasons like winter and summer",
      "Thinking the dry season has no use",
      "Forgetting that seasons affect crops and animals",
    ],
    realLifeLink:
      "In many Kenyan homes, the rainy season means planting maize and beans on the shamba, while the dry season means fetching water early and watering seedlings by hand.",
    diagrams: [seasonTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Season",
      statement:
        "A season is a period of the year with a particular kind of weather. Kenya has a rainy season and a dry season.",
    },
    {
      kind: "principle",
      title: "Seasons affect life",
      statement:
        "Seasons affect weather, crops, animals and what people wear and do.",
    },
  ],
  questions: [
    q1(
      "st1b-seasons-01",
      "foundation",
      "How many main seasons does Kenya have?",
      mcq(["One", "Two", "Four", "Twelve"], 1),
      "Two",
      ["Kenya has two main seasons.", "They are rainy and dry."],
    ),
    q1(
      "st1b-seasons-02",
      "foundation",
      "What are the two main seasons in Kenya?",
      mcq(
        ["Summer and winter",
          "Rainy and dry",
          "Spring and autumn",
          "Hot and cold"],
        1,
      ),
      "Rainy and dry",
      ["Kenya has rainy and dry seasons.", "These are the two main ones."],
    ),
    q1(
      "st1b-seasons-03",
      "foundation",
      "In which season does much rain fall in Kenya?",
      mcq(["Dry season", "Rainy season", "Cold season", "Windy season"], 1),
      "Rainy season",
      ["The rainy season has much rain.", "Crops grow well then."],
    ),
    q1(
      "st1b-seasons-04",
      "foundation",
      "In which season is there little or no rain in Kenya?",
      mcq(["Rainy season", "Dry season", "Stormy season", "Cloudy season"], 1),
      "Dry season",
      ["The dry season has little rain.", "The sun is strong."],
    ),
    q1(
      "st1b-seasons-05",
      "foundation",
      "When do farmers plant most of their crops?",
      mcq(["Dry season", "Rainy season", "Any time", "At night"], 1),
      "Rainy season",
      ["Crops need water.", "Rainy season gives them water."],
    ),
    q1(
      "st1b-seasons-06",
      "foundation",
      "What happens to rivers in the dry season?",
      mcq(["They rise", "They may get low", "They freeze", "They turn salty"], 1),
      "They may get low",
      ["Little rain means less water.", "Rivers can get low in dry season."],
    ),
    q1(
      "st1b-seasons-07",
      "foundation",
      "What do we carry more often in the rainy season?",
      mcq(["Sunglasses", "Raincoats and umbrellas", "Fans", "Heavy coats"], 1),
      "Raincoats and umbrellas",
      ["It rains often in rainy season.", "We stay dry with raincoats."],
    ),
    q1(
      "st1b-seasons-08",
      "foundation",
      "What do we need more of in the dry season?",
      mcq(["Raincoats", "Clean drinking water", "Umbrellas", "Rain boots"], 1),
      "Clean drinking water",
      ["Water is scarce in dry season.", "We must use water carefully."],
    ),
    q1(
      "st1b-seasons-16",
      "standard",
      "Why do farmers in Kenya plant at the start of the rains?",
      mcq(
        [
          "So crops look pretty",
          "So the young plants get water as they grow",
          "Rainy season is cold",
          "They have nothing else to do",
        ],
        1,
      ),
      "So young plants get water as they grow",
      [
        "Seeds need water to sprout.",
        "Planting with the rains gives steady water.",
      ],
    ),
    q1(
      "st1b-seasons-17",
      "standard",
      "What should a family do to save water in the dry season?",
      mcq(
        [
          "Leave taps running",
          "Use water carefully and fix leaks",
          "Water the road",
          "Throw water away",
        ],
        1,
      ),
      "Use water carefully and fix leaks",
      ["Water is scarce in dry season.", "Saving water helps everyone."],
    ),
    q1(
      "st1b-seasons-18",
      "standard",
      "How do seasons affect animals?",
      mcq(
        [
          "They do not affect animals",
          "In rainy season animals find food; in dry season they may move for water",
          "Animals hibernate only",
          "Animals grow wings",
        ],
        1,
      ),
      "Animals find food in rains and move for water in dry season",
      [
        "Grass grows in rainy season.",
        "Dry season makes food and water scarce.",
      ],
    ),
    q1(
      "st1b-seasons-19",
      "standard",
      "Why is the dry season called 'dry'?",
      mcq(
        [
          "Because everything is frozen",
          "Because there is little or no rain",
          "Because there are no plants",
          "Because it is always windy",
        ],
        1,
      ),
      "Because there is little or no rain",
      ["Dry means without water.", "Little rain falls in this season."],
    ),
    bq({
      key: "st1b-seasons-21",
      difficulty: "standard",
      prompt: "Name the two seasons in Kenya and one thing that happens in each.",
      answer: text([
        "rainy much rain",
        "dry little rain",
        "rainy crops grow",
        "dry water scarce",
        "rainy season rain",
        "dry season sun",
      ]),
      finalAnswer: "e.g. Rainy season—much rain; dry season—little rain",
      steps: [
        ["Name the rainy season", "Much rain falls.", "M1"],
        ["Name the dry season", "Little or no rain.", "A1"],
        ["Give one thing that happens in each", "Crops grow; water is scarce.", "A1"],
      ],
      notes: ["Award marks for naming both seasons and describing each."],
    }),
    bq({
      key: "st1b-seasons-22",
      difficulty: "standard",
      prompt: "Say one way people change their habits between the rainy and dry seasons.",
      answer: text([
        "raincoat rainy",
        "umbrella rainy",
        "save water dry",
        "light clothes dry",
        "dry clothes rainy",
        "carry water dry",
      ]),
      finalAnswer: "e.g. Carry raincoats in rainy season; save water in dry season",
      steps: [
        ["Describe a rainy-season habit", "Carry raincoat or umbrella.", "M1"],
        ["Describe a dry-season habit", "Save water or wear light clothes.", "A1"],
      ],
      notes: ["Accept any reasonable habit change between seasons."],
    }),
    q1(
      "st1b-seasons-23",
      "standard",
      "Which season would a farmer prefer for planting maize?",
      mcq(["Dry season", "Rainy season", "Any season", "Foggy season"], 1),
      "Rainy season",
      ["Maize needs water.", "Rainy season provides it."],
    ),
    q1(
      "st1b-seasons-24",
      "standard",
      "What happens to a shamba in the dry season if nobody waters the crops?",
      mcq(
        ["Crops grow bigger",
          "Crops may dry up and die",
          "Nothing changes",
          "Crops turn into trees"],
        1,
      ),
      "Crops may dry up and die",
      ["Plants need water.", "No rain means crops must be watered."],
    ),
    q1(
      "st1b-seasons-26",
      "advanced",
      "Why might a family store water during the rainy season?",
      mcq(
        [
          "Water is free anyway",
          "To use it in the dry season when water is scarce",
          "To sell it only",
          "They do not store water",
        ],
        1,
      ),
      "To use it in the dry season",
      [
        "Rainy season has plenty of water.",
        "Dry season may have little water.",
      ],
    ),
    q1(
      "st1b-seasons-27",
      "advanced",
      "How does the dry season affect wild animals in the forest?",
      mcq(
        [
          "They have more food",
          "They may move to find water and food",
          "They sleep all season",
          "They grow feathers",
        ],
        1,
      ),
      "They may move to find water and food",
      [
        "Less rain means less food and water.",
        "Animals move to survive.",
      ],
    ),
    bq({
      key: "st1b-seasons-29",
      difficulty: "advanced",
      prompt:
        "Compare the rainy season and the dry season: weather, crops and what people do.",
      answer: text([
        "rainy much rain",
        "dry little rain",
        "crops grow",
        "crops dry",
        "raincoat umbrella",
        "save water",
      ]),
      finalAnswer:
        "Rainy—much rain, crops grow, raincoats; dry—little rain, water scarce, save water.",
      steps: [
        ["Compare the weather", "Much rain vs little rain.", "M1"],
        ["Compare crops", "Grow well vs may dry up.", "A1"],
        ["Compare people", "Raincoats vs saving water.", "A1"],
        ["Give one correct contrast", "Any valid contrast scores.", "A1"],
      ],
      notes: ["Award marks for each correct comparison point."],
    }),
    bq({
      key: "st1b-seasons-30",
      difficulty: "advanced",
      prompt:
        "Sort these into rainy or dry season: planting maize, fetching extra water, carrying an umbrella, watering seedlings by hand.",
      answer: text([
        "maize rainy",
        "umbrella rainy",
        "water dry",
        "seedlings dry",
        "rainy plant umbrella",
        "dry water seedlings",
      ]),
      finalAnswer:
        "Rainy: planting maize, umbrella; dry: fetching water, watering seedlings.",
      steps: [
        ["Sort planting maize", "Done in rainy season for rain.", "M1"],
        ["Sort carrying an umbrella", "Needed in rainy season.", "A1"],
        ["Sort fetching water and watering seedlings", "Needed in dry season.", "A1"],
      ],
      notes: ["Award marks for correct sorting with reasons."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Technology around us                                            */
/* ------------------------------------------------------------------ */

const technology = makeConcept({
  slug: "g1b-technology",
  title: "Technology around us",
  summary:
    "Name tools and machines we use every day and say what each one helps us do.",
  lesson: {
    objectives: [
      "Name common tools and machines: hoe, panga, bicycle, torch, radio, phone",
      "Say what each tool or machine helps us do",
      "Explain how technology makes work easier",
    ],
    explanation: [
      "Technology is anything people make to help them do work. A hoe or jembe helps us dig the soil and weed the farm. A panga helps us cut grass and clear bushes. These tools make farm work easier and faster than using hands alone.",
      "Machines help us move and see. A bicycle helps us carry things and travel quickly. A torch gives light when it is dark so we can see. A radio plays music and announcements so we can hear news. A mobile phone lets us talk to people far away.",
      "Technology must be used safely and carefully. We do not play with sharp tools like pangas, we do not touch electric wires, and we share machines so everyone can use them. Technology is a helper, but people must still do the thinking.",
    ],
    keyFacts: [
      {
        title: "Technology",
        statement:
          "Technology is anything people make to help them do work.",
      },
      {
        title: "Farm tools",
        statement:
          "Hoes, jembes and pangas help with digging, weeding and cutting.",
      },
      {
        title: "Machines we use",
        statement:
          "Bicycles, torches, radios and phones help us move, see and communicate.",
      },
    ],
    workedExample: {
      problem: "Which tool helps a farmer clear thick grass on the shamba?",
      steps: [
        "Clearing grass needs cutting.",
        "A panga is a cutting tool.",
        "So a panga is the best tool.",
      ],
      answer: "A panga.",
    },
    commonMistakes: [
      "Thinking technology is only computers and phones",
      "Thinking tools are toys",
      "Using sharp tools unsafely",
    ],
    realLifeLink:
      "In a Kenyan home and shamba, technology is everywhere: the jembe in the farm, the bicycle at the gate, the torch during a power cut, the radio in the kitchen and the phone in a pocket.",
    diagrams: [toolsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Technology",
      statement:
        "Technology is anything people make to help them do work, like tools and machines.",
    },
    {
      kind: "property",
      title: "Tools make work easier",
      statement:
        "Tools and machines make work easier and faster than doing it by hand.",
    },
  ],
  questions: [
    q1(
      "st1b-tech-01",
      "foundation",
      "What is technology?",
      mcq(
        ["Anything people make to help do work",
          "Only computers",
          "A kind of animal",
          "A weather pattern"],
        0,
      ),
      "Anything people make to help do work",
      ["Tools and machines are technology.", "Technology helps us work."],
    ),
    q1(
      "st1b-tech-02",
      "foundation",
      "Which tool helps a farmer dig the soil?",
      mcq(["Panga", "Hoe or jembe", "Torch", "Radio"], 1),
      "Hoe or jembe",
      ["A hoe or jembe digs soil.", "It is a farm tool."],
    ),
    q1(
      "st1b-tech-03",
      "foundation",
      "Which tool helps cut grass and clear bushes?",
      mcq(["Hoe", "Panga", "Broom", "Bucket"], 1),
      "Panga",
      ["A panga cuts grass and bushes.","It is sharp, so use it carefully."],
    ),
    q1(
      "st1b-tech-04",
      "foundation",
      "Which machine gives light when it is dark?",
      mcq(["Radio", "Torch", "Bicycle", "Television only"], 1),
      "Torch",
      ["A torch gives light.", "We use it when there is no power."],
    ),
    q1(
      "st1b-tech-05",
      "foundation",
      "Which machine helps us carry things and travel quickly?",
      mcq(["Hoe", "Torch", "Bicycle", "Broom"], 2),
      "Bicycle",
      ["A bicycle carries people and goods.", "It moves faster than walking."],
    ),
    q1(
      "st1b-tech-06",
      "foundation",
      "Which machine plays music and announcements?",
      mcq(["Torch", "Radio", "Hoe", "Jembe"], 1),
      "Radio",
      ["A radio plays music and news.", "It is a common technology in homes."],
    ),
    q1(
      "st1b-tech-07",
      "foundation",
      "Which of these is a tool, not a machine?",
      mcq(["Bicycle", "Hoe", "Radio", "Phone"], 1),
      "Hoe",
      ["A hoe is a hand tool.", "Bicycles, radios and phones are machines."],
    ),
    q1(
      "st1b-tech-08",
      "foundation",
      "What does a jembe help us do on the farm?",
      mcq(["Cook food", "Dig and weed", "Play music", "Give light"], 1),
      "Dig and weed",
      ["Jembe is used for digging and weeding.", "It makes farm work easier."],
    ),
    q1(
      "st1b-tech-16",
      "standard",
      "Why is a panga dangerous if used carelessly?",
      mcq(
        [
          "It is too heavy",
          "It is sharp and can cut people or animals",
          "It makes noise",
          "It is made of wood",
        ],
        1,
      ),
      "It is sharp and can cut",
      ["A panga has a sharp blade.", "Careless use causes injuries."],
    ),
    q1(
      "st1b-tech-17",
      "standard",
      "How does a torch help during a power cut?",
      mcq(
        [
          "It cooks food",
          "It gives light so we can see and move safely",
          "It plays music only",
          "It does nothing",
        ],
        1,
      ),
      "It gives light so we can see",
      ["Torches work without electricity.", "They use batteries."],
    ),
    q1(
      "st1b-tech-18",
      "standard",
      "Why do farmers use a jembe instead of digging with hands?",
      mcq(
        [
          "Hands cannot dig",
          "A jembe digs faster and deeper with less effort",
          "Jembes are pretty",
          "They must use machines",
        ],
        1,
      ),
      "It digs faster with less effort",
      ["Tools make work easier.", "A jembe is strong for digging."],
    ),
    q1(
      "st1b-tech-19",
      "standard",
      "Which is the best tool for carrying water from the river to home?",
      mcq(
        [
          "A panga",
          "A bucket or jerrycan, carried by hand or bicycle",
          "A torch",
          "A hoe",
        ],
        1,
      ),
      "A bucket or jerrycan",
      [
        "Water must be carried in a container.",
        "A bicycle can help carry heavy loads.",
      ],
    ),
    bq({
      key: "st1b-tech-21",
      difficulty: "standard",
      prompt: "Name two tools or machines and say what each one helps us do.",
      answer: text([
        "hoe dig",
        "panga cut",
        "torch light",
        "bicycle carry",
        "radio music",
        "phone talk",
        "jembe weed",
      ]),
      finalAnswer: "e.g. Hoe—digging; torch—giving light",
      steps: [
        ["Name a tool or machine", "Hoe, panga, torch, bicycle, radio, phone.", "M1"],
        ["Say what it does", "Dig, cut, give light, carry, play, talk.", "A1"],
        ["Name a second one with its job", "Any other correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct tool-with-function pair."],
    }),
    bq({
      key: "st1b-tech-22",
      difficulty: "standard",
      prompt: "Give one example of how technology makes work easier.",
      answer: text([
        "jembe dig faster",
        "bicycle carry",
        "torch see dark",
        "radio news",
        "phone call",
        "panga cut",
      ]),
      finalAnswer: "e.g. A jembe digs soil faster than hands",
      steps: [
        ["Name a technology", "Tool or machine.", "M1"],
        ["Say how it makes work easier", "Faster, safer or less effort.", "A1"],
      ],
      notes: ["Accept any reasonable example of technology helping work."],
    }),
    q1(
      "st1b-tech-23",
      "standard",
      "Which tool would you use to clear a thick bush on the shamba?",
      mcq(["Hoe", "Panga", "Broom", "Bucket"], 1),
      "Panga",
      ["A panga cuts through bushes.", "It is made for clearing vegetation."],
    ),
    q1(
      "st1b-tech-24",
      "standard",
      "Why do we not touch electric wires or sockets?",
      mcq(
        [
          "They are pretty",
          "Electricity can shock and injure us",
          "They do not work",
          "Only adults can look at them",
        ],
        1,
      ),
      "Electricity can shock and injure us",
      ["Electricity is dangerous.", "We must keep away from wires."],
    ),
    q1(
      "st1b-tech-26",
      "advanced",
      "Why is technology not a replacement for human effort?",
      mcq(
        [
          "Technology does everything",
          "People still design, use and think about how to use tools",
          "Tools think for us",
          "Technology is magic",
        ],
        1,
      ),
      "People still design and use tools",
      ["Technology needs people to operate it.", "Thinking and skill are still needed."],
    ),
    q1(
      "st1b-tech-27",
      "advanced",
      "A bicycle and a motorbike both carry people. What is one difference?",
      mcq(
        [
          "No difference",
          "A motorbike uses fuel and is faster; a bicycle is moved by pedalling",
          "Bicycles use fuel",
          "Motorbikes cannot carry people",
        ],
        1,
      ),
      "Motorbike uses fuel; bicycle is pedalled",
      ["Bicycles are human-powered.", "Motorbikes need fuel or electricity."],
    ),
    bq({
      key: "st1b-tech-29",
      difficulty: "advanced",
      prompt:
        "Choose one tool and one machine from home or school. Say what each does and one safety rule for each.",
      answer: text([
        "panga cut careful",
        "torch light safe",
        "hoe dig careful",
        "bicycle carry helmet",
        "radio music safe",
        "phone call safe",
      ]),
      finalAnswer: "e.g. Panga cuts grass—keep it sharp and away from others; torch gives light—keep batteries dry.",
      steps: [
        ["Name a tool and its job", "Panga cuts; hoe digs.", "M1"],
        ["Give a safety rule for it", "Keep sharp tools away from children.", "A1"],
        ["Name a machine and its job", "Torch gives light; bicycle carries.", "A1"],
        ["Give a safety rule for it", "Use safely; do not overload.", "A1"],
      ],
      notes: ["Award marks for correct tool/machine identification and safety rules."],
    }),
    bq({
      key: "st1b-tech-30",
      difficulty: "advanced",
      prompt:
        "Match each technology to its job: hoe, panga, torch, bicycle, radio.",
      answer: text([
        "hoe dig",
        "panga cut",
        "torch light",
        "bicycle carry",
        "radio music",
        "dig cut light carry music",
      ]),
      finalAnswer:
        "Hoe—dig; panga—cut; torch—light; bicycle—carry; radio—music",
      steps: [
        ["Match hoe to digging", "Hoes dig soil.", "M1"],
        ["Match panga to cutting", "Pangas cut grass.", "A1"],
        ["Match torch to light", "Torches give light.", "A1"],
        ["Match bicycle and radio", "Bicycle carries; radio plays.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum five."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Communication                                                    */
/* ------------------------------------------------------------------ */

const communication = makeConcept({
  slug: "g1b-communication",
  title: "Ways of communicating",
  summary:
    "Name ways people communicate, like talking, phones, letters, radio and signals.",
  lesson: {
    objectives: [
      "Define communication as sharing messages or information",
      "Name ways of communicating: talking, phones, letters, radio, signals",
      "Say when each way of communicating is useful",
    ],
    explanation: [
      "Communication means sharing messages, ideas or information with others. The simplest way is talking face to face. We talk to our friends, parents and teachers every day. Talking is fast when people are close together.",
      "When people are far apart we use other ways. A telephone or mobile phone lets us talk to someone in another town or country. Letters let us write messages that are carried by post. Radio carries news, music and announcements to many people at once. Signals like waving hands, drums or flags can send simple messages over a distance.",
      "Each way of communicating has its use. Talking is best when you can see the person. Phones are quick. Letters keep a message safe for a long time. Radio reaches many people. We must communicate clearly and politely so the message is understood.",
    ],
    keyFacts: [
      {
        title: "Communication",
        statement:
          "Communication is sharing messages or information with others.",
      },
      {
        title: "Ways to communicate",
        statement:
          "Talking, phones, letters, radio and signals are ways to communicate.",
      },
      {
        title: "Choosing a way",
        statement:
          "We choose the best way depending on distance and how many people we reach.",
      },
    ],
    workedExample: {
      problem: "How can a mother in Nairobi tell her son in Mombasa that she is coming for a visit?",
      steps: [
        "The two are far apart, so talking face to face is not possible.",
        "A phone call or a letter can carry the message.",
        "So she can call or write a letter.",
      ],
      answer: "By phone call or letter.",
    },
    commonMistakes: [
      "Thinking communication is only talking",
      "Thinking letters are useless today",
      "Forgetting that signals can carry messages",
    ],
    realLifeLink:
      "In Kenya, people communicate at the market by talking, at home by phone calls, in schools by letters and notices, and in villages by drums and announcements on the radio.",
    diagrams: [commTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Communication",
      statement:
        "Communication is sharing messages, ideas or information with others.",
    },
    {
      kind: "property",
      title: "Ways of communicating",
      statement:
        "Talking, phones, letters, radio and signals all carry messages.",
    },
  ],
  questions: [
    q1(
      "st1b-comm-01",
      "foundation",
      "What is communication?",
      mcq(
        ["Sharing messages or information",
          "Playing games",
          "Eating food",
          "Sleeping"],
        0,
      ),
      "Sharing messages or information",
      ["Communication shares ideas.", "It connects people."],
    ),
    q1(
      "st1b-comm-02",
      "foundation",
      "What is the simplest way to communicate?",
      mcq(["Writing letters", "Talking face to face", "Sending signals", "Using radio"], 1),
      "Talking face to face",
      ["Talking is simplest when close.", "We do it every day."],
    ),
    q1(
      "st1b-comm-03",
      "foundation",
      "Which device lets us talk to someone far away?",
      mcq(["Hoe", "Mobile phone", "Panga", "Broom"], 1),
      "Mobile phone",
      ["Phones connect people over distance.", "We can call or message."],
    ),
    q1(
      "st1b-comm-04",
      "foundation",
      "What do we write a message on and send by post?",
      mcq(["A banana", "A letter", "A shoe", "A stone"], 1),
      "A letter",
      ["A letter carries written messages.", "Post delivers it."],
    ),
    q1(
      "st1b-comm-05",
      "foundation",
      "Which machine carries news and music to many people at once?",
      mcq(["Torch", "Radio", "Hoe", "Bucket"], 1),
      "Radio",
      ["Radio broadcasts to many listeners.", "It plays news and music."],
    ),
    q1(
      "st1b-comm-06",
      "foundation",
      "Waving hands or beating a drum to send a message is called",
      mcq(["Writing", "A signal", "A letter", "A phone call"], 1),
      "A signal",
      ["Signals send simple messages.", "They can travel far."],
    ),
    q1(
      "st1b-comm-07",
      "foundation",
      "How many ways of communicating did we name?",
      mcq(["Two", "Three", "Five", "Ten"], 2),
      "Five",
      ["Talking, phones, letters, radio and signals.", "That makes five."],
    ),
    q1(
      "st1b-comm-08",
      "foundation",
      "When two friends talk face to face, they are",
      mcq(["Writing letters", "Communicating", "Sending signals", "Using radio"], 1),
      "Communicating",
      ["Talking shares messages.", "That is communication."],
    ),
    q1(
      "st1b-comm-16",
      "standard",
      "Why is a phone call better than a letter when you need an answer quickly?",
      mcq(
        [
          "Letters are faster",
          "Phone calls are immediate; letters take time to travel",
          "Phones do not work",
          "Letters are only for pictures",
        ],
        1,
      ),
      "Phone calls are immediate",
      ["Calls connect instantly.", "Letters travel by post and take days."],
    ),
    q1(
      "st1b-comm-17",
      "standard",
      "Why do some villages still use drums to send messages?",
      mcq(
        [
          "Drums are the only way",
          "Drum signals can carry simple messages over long distances without phones",
          "Drums are cheap toys",
          "People like noise",
        ],
        1,
      ),
      "Drum signals carry messages far without phones",
      ["Signals work over distance.", "They are useful where phones are scarce."],
    ),
    q1(
      "st1b-comm-18",
      "standard",
      "What is one advantage of a letter over talking?",
      mcq(
        [
          "Letters are instant",
          "Letters keep a record and can be read again later",
          "Letters cannot be kept",
          "Letters are only for fun",
        ],
        1,
      ),
      "Letters keep a record",
      ["Written messages can be kept.", "They can be read many times."],
    ),
    q1(
      "st1b-comm-19",
      "standard",
      "A head teacher wants to tell all students about a sports day. Which is best?",
      mcq(
        ["Call each student one by one",
          "Make an announcement or put up a notice",
          "Send a letter to each parent only",
          "Use a secret signal",
        ],
        1,
      ),
      "Make an announcement or notice",
      ["Announcements reach many quickly.", "Notices are seen by all."],
    ),
    bq({
      key: "st1b-comm-21",
      difficulty: "standard",
      prompt: "Name two ways of communicating and give one example of each.",
      answer: text([
        "talking friends",
        "phone call grandma",
        "letter post",
        "radio news",
        "signal drum",
        "phone call mother",
        "letter school",
      ]),
      finalAnswer: "e.g. Talking—friends chat; phone—calling grandma",
      steps: [
        ["Name a way of communicating", "Talking, phone, letter, radio or signal.", "M1"],
        ["Give an example", "Friends chat; call grandma.", "A1"],
        ["Name a second way with example", "Any other correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct way-with-example pair."],
    }),
    bq({
      key: "st1b-comm-22",
      difficulty: "standard",
      prompt: "When would you use a letter instead of talking? Give one reason.",
      answer: text([
        "far away",
        "long message",
        "record",
        "person far",
        "keep message",
        "write details",
      ]),
      finalAnswer: "e.g. When the person is far away or we need to keep the message",
      steps: [
        ["Choose a situation for a letter", "Person far away or long message.", "M1"],
        ["Give a reason", "Letters travel and are kept.", "A1"],
      ],
      notes: ["Accept any reasonable reason for using a letter."],
    }),
    q1(
      "st1b-comm-23",
      "standard",
      "Which way of communicating reaches the most people at once?",
      mcq(["Talking to one", "Radio broadcast", "Private phone call", "Letter to one"], 1),
      "Radio broadcast",
      ["Radio reaches many listeners.", "It is a mass medium."],
    ),
    q1(
      "st1b-comm-24",
      "standard",
      "What is a message?",
      mcq(
        ["A kind of food",
          "Information or news we share with others",
          "A tool",
          "A plant"],
        1,
      ),
      "Information or news we share",
      ["Messages carry information.", "Communication shares messages."],
    ),
    q1(
      "st1b-comm-26",
      "advanced",
      "Why did people invent letters and phones before the internet?",
      mcq(
        [
          "They did not need to communicate",
          "To share messages over long distances quickly and safely",
          "For fun only",
          "To replace talking",
        ],
        1,
      ),
      "To share messages over distance",
      ["People needed ways to communicate far apart.", "Phones and letters solved this."],
    ),
    q1(
      "st1b-comm-27",
      "advanced",
      "A fisherman uses a flag signal to warn other boats of danger. What kind of communication is this?",
      mcq(["Talking", "A signal", "A letter", "Radio only"], 1),
      "A signal",
      ["Flags send simple messages.", "Signals work over distance."],
    ),
    bq({
      key: "st1b-comm-29",
      difficulty: "advanced",
      prompt:
        "You want to invite your friend to your birthday. Choose the best way to communicate and explain why.",
      answer: text([
        "talking",
        "phone",
        "letter",
        "close friend",
        "quick answer",
        "far away",
        "keep invitation",
      ]),
      finalAnswer: "e.g. Talk if close; phone for quick reply; letter if far or to keep it.",
      steps: [
        ["Choose a way to communicate", "Talk, phone or letter.", "M1"],
        ["Give a reason for the choice", "Close—talk; quick—phone; far—letter.", "A1"],
        ["Show understanding of distance and speed", "Match way to situation.", "A1"],
      ],
      notes: ["Award marks for a sensible choice with correct reasoning."],
    }),
    bq({
      key: "st1b-comm-30",
      difficulty: "advanced",
      prompt:
        "Match each way of communicating to its best use: talking, phone, letter, radio, signal.",
      answer: text([
        "talking face",
        "phone quick",
        "letter record",
        "radio many",
        "signal distance",
        "talk face phone quick letter record radio many signal distance",
      ]),
      finalAnswer:
        "Talking—face to face; phone—quick; letter—record; radio—many; signal—distance",
      steps: [
        ["Match talking to face-to-face", "Best when close.", "M1"],
        ["Match phone to quick communication", "Calls are immediate.", "A1"],
        ["Match letter to keeping a record", "Letters can be kept.", "A1"],
        ["Match radio to many and signal to distance", "Radio reaches crowds; signals cross distance.", "A1"],
      ],
      notes: ["Award one mark per correct match, maximum five."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

export const scitech1ExpandB: StrandSeed = {
  slug: "living-things-weather-and-technology",
  title: "Living Things, Weather and Technology",
  subStrands: [
    {
      slug: "living-things",
      title: "Living Things",
      description:
        "Parts and needs of plants, and needs and homes of animals.",
      concepts: [plants, animals],
    },
    {
      slug: "weather-and-seasons",
      title: "Weather and Seasons",
      description:
        "Kinds of weather, the rainy and dry seasons, and how they affect us.",
      concepts: [weather, seasons],
    },
    {
      slug: "technology-around-us",
      title: "Technology Around Us",
      description:
        "Tools and machines we use, and ways people communicate.",
      concepts: [technology, communication],
    },
  ],
};
