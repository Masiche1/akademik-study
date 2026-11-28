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
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 5 Science and Technology — expansion strand.
 * Sub-strands: vertebrates; the human digestive system.
 * Covers topics not already present in living_things.ts, matter.ts or
 * force_and_energy.ts. All question keys are prefixed "st5a-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const vertebrateTable = (missing: boolean) =>
  table(
    ["Class", "Body covering", "Breathing", "Example"],
    [
      ["Fish", "Scales", "Gills", "Nile perch"],
      [
        "Amphibian",
        "Moist skin",
        missing ? "?" : "Gills young, lungs and skin adult",
        "Frog",
      ],
      ["Reptile", "Dry scales", "Lungs", "Lizard"],
      ["Bird", "Feathers", "Lungs", "Chicken"],
      ["Mammal", "Hair or fur", "Lungs", "Cow"],
    ],
    "The five classes of vertebrates",
  );

const classifyVertebrates = (missing: boolean) =>
  net(
    "Classifying vertebrates",
    [
      ["start", "Animal with a backbone", 0.5, 0, "bone"],
      ["test", "Does it have hair or fur?", 0.5, 0.45, "search", "decision"],
      ["mammal", missing ? "?" : "Mammal", 0.08, 1, "cat", "result"],
      ["other", "No hair or fur", 0.6, 0.7, "search", "decision"],
      ["feather", "Has feathers", 0.35, 1, "bird", "result"],
      ["fish", "Has scales and gills", 0.85, 1, "fish", "result"],
    ],
    [
      ["start", "test", "Look at covering"],
      ["test", "mammal", "Yes"],
      ["test", "other", "No"],
      ["other", "feather", "Yes, feathers"],
      ["other", "fish", "No, scales and gills"],
    ],
    missing
      ? []
      : [
          [
            "Animal with a backbone",
            "All vertebrates have a backbone. First check for hair or fur.",
            "bone",
          ],
          [
            "Hair or fur",
            "Hair or fur means the animal is a mammal, like a cow or a bat.",
            "cat",
          ],
          [
            "Feathers",
            "Feathers mean the animal is a bird, like a chicken or a hawk.",
            "bird",
          ],
          [
            "Scales and gills",
            "Scales with gills and no legs means the animal is a fish.",
            "fish",
          ],
        ],
    {
      aspect: 0.9,
      caption: "A decision chart for classifying vertebrates.",
    },
  );

const frogRing = (missing: boolean) =>
  ring(
    "Life cycle of a frog",
    [
      ["Egg", "A female frog lays many jelly-like eggs in water.", "egg"],
      [
        "Tadpole",
        "A tadpole hatches. It has a tail, no legs and breathes with gills.",
        "fish",
      ],
      missing
        ? ["?"]
        : [
            "Froglet",
            "Legs grow and the tail shrinks. The froglet breathes with lungs.",
            "paw",
          ],
      [
        "Adult frog",
        "A full-grown frog hops on land, swims in water and lays eggs.",
        "paw",
      ],
    ],
    {
      centre: "Complete change of body",
      caption: "A frog changes completely as it grows up.",
    },
  );

const birdMammalTable = (missing: boolean) =>
  table(
    ["Feature", "Birds", "Mammals"],
    [
      ["Body covering", "Feathers", "Hair or fur"],
      ["Body temperature", "Warm-blooded", "Warm-blooded"],
      ["Young", "Hatch from eggs", missing ? "?" : "Most are born live"],
      ["Food for young", "Regurgitated food", "Milk"],
      ["Examples", "Chicken, hawk, ostrich", "Cow, bat, whale"],
    ],
    "Comparing birds and mammals",
  );

const foodPath = (missing: boolean) =>
  flow(
    "Path of food through the digestive system",
    [
      [
        "Mouth",
        "Teeth break food into small pieces. Saliva starts to digest starch.",
        "human",
      ],
      [
        "Oesophagus",
        "Muscles push the food down to the stomach in waves.",
        "human",
      ],
      missing
        ? ["?"]
        : [
            "Stomach",
            "Gastric juice mixes with food and starts protein digestion.",
            "human",
          ],
      [
        "Small intestine",
        "Most digestion and absorption of nutrients happens here.",
        "human",
      ],
      [
        "Large intestine",
        "Water is absorbed and waste is formed into faeces.",
        "human",
      ],
      [
        "Rectum and anus",
        "Faeces are stored briefly in the rectum and leave through the anus.",
        "human",
      ],
    ],
    {
      caption: "Food travels in one direction through the digestive system.",
    },
  );

const digestTable = (missing: boolean) =>
  table(
    ["Part", "Function"],
    [
      ["Mouth and teeth", "Break food into small pieces"],
      ["Saliva", "Starts digesting starch"],
      ["Oesophagus", "Carries food to the stomach"],
      ["Stomach", "Mixes food with gastric juice"],
      ["Small intestine", "Digests food and absorbs nutrients"],
      ["Large intestine", missing ? "?" : "Absorbs water and forms faeces"],
      ["Liver", "Makes bile to digest fats"],
      ["Pancreas", "Makes juice that digests all food types"],
    ],
    "Parts of the digestive system",
  );

const teethTable = (missing: boolean) =>
  table(
    ["Type of tooth", "Shape", "Job"],
    [
      ["Incisors", "Flat and sharp", "Cut food, such as biting an apple"],
      ["Canines", "Pointed", "Tear food, such as meat"],
      [
        "Premolars and molars",
        missing ? "?" : "Flat and broad",
        "Crush and grind food",
      ],
    ],
    "Types of teeth",
  );

const dietTable = table(
  ["Nutrient", "Job in the body", "Foods"],
  [
    ["Carbohydrates", "Give energy", "Ugali, rice, bread, potatoes"],
    ["Proteins", "Build and repair the body", "Beans, meat, fish, milk"],
    ["Vitamins", "Keep the body healthy", "Fruits and vegetables"],
    ["Minerals", "Build strong bones and blood", "Milk, sukuma wiki, eggs"],
    ["Fats", "Store energy and protect organs", "Cooking oil, groundnuts"],
    ["Water and fibre", "Carry food, help digestion", "Water, vegetables"],
  ],
  "Nutrients in food",
);

/* ------------------------------------------------------------------ */
/* 1. Classes of vertebrates: fish, amphibians, reptiles               */
/* ------------------------------------------------------------------ */

const fishAmphibianReptile = makeConcept({
  slug: "g5-fish-amphibians-and-reptiles",
  title: "Vertebrates: fish, amphibians and reptiles",
  summary:
    "Describe vertebrates and classify fish, amphibians and reptiles using body covering, breathing and where they live.",
  lesson: {
    objectives: [
      "Define a vertebrate and give its main feature",
      "Name the five classes of vertebrates",
      "Describe fish, amphibians and reptiles and sort them using a decision chart",
    ],
    explanation: [
      "Vertebrates are animals that have a backbone. They are divided into five classes: fish, amphibians, reptiles, birds and mammals. A backbone gives the body support and protects the spinal cord inside.",
      "Fish live in water. Their bodies are covered with scales, they breathe with gills and they move with fins. Most fish lay eggs in water. The Nile perch, tilapia and catfish are common Kenyan fish.",
      "Amphibians live both in water and on land. They have moist, soft skin without scales and breathe with gills when young and with lungs as adults. Frogs and toads are amphibians. A frog starts life as an egg, then a tadpole with gills, and finally a frog with legs that breathes with lungs.",
      "Reptiles have dry, scaly skin and breathe with lungs. They lay eggs with hard or leathery shells on land. Lizards, snakes, crocodiles and tortoises are reptiles. Fish, amphibians and reptiles are cold-blooded, so their body temperature changes with the weather.",
    ],
    keyFacts: [
      {
        title: "Vertebrate",
        statement: "An animal with a backbone.",
      },
      {
        title: "Fish",
        statement: "Scales, gills and fins; live in water.",
      },
      {
        title: "Amphibian",
        statement: "Moist skin; gills when young, lungs as adults.",
      },
      {
        title: "Reptile",
        statement: "Dry scales, lungs and eggs laid on land.",
      },
    ],
    workedExample: {
      problem:
        "An animal has a backbone, moist skin without scales and breathes with gills as a young and lungs as an adult. Which class is it?",
      diagram: vertebrateTable(false),
      steps: [
        "Moist skin without scales matches amphibians.",
        "Gills when young and lungs when adult also match amphibians.",
        "The animal is an amphibian, like a frog.",
      ],
      answer: "Amphibian.",
    },
    commonMistakes: [
      "Saying all animals with scales are fish; reptiles also have scales",
      "Thinking frogs breathe only with lungs; tadpoles breathe with gills",
      "Calling snakes mammals because some snakes give birth to live young; the snakes found in Kenya lay eggs",
    ],
    realLifeLink:
      "Nile perch and tilapia from Lake Victoria are fish we eat. Frogs live near ponds and streams on farms, and lizards and geckos are common on classroom walls.",
    diagrams: [vertebrateTable(false), classifyVertebrates(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Vertebrate",
      statement: "A vertebrate is an animal that has a backbone.",
    },
    {
      kind: "principle",
      title: "Sorting vertebrates",
      statement:
        "Body covering, breathing and where the animal lives help to sort vertebrates into their classes.",
    },
  ],
  questions: [
    q1(
      "st5a-far-01",
      "foundation",
      "What is a vertebrate?",
      mcq(
        [
          "An animal with a backbone",
          "An animal without a backbone",
          "A plant that makes seeds",
          "An animal that lives in water",
        ],
        0,
      ),
      "An animal with a backbone",
      [
        "Vertebrates have a backbone, also called a spine.",
        "Recall the definition.",
      ],
    ),
    q1(
      "st5a-far-02",
      "foundation",
      "Which of these animals is a vertebrate?",
      mcq(["Housefly", "Earthworm", "Nile perch", "Snail"], 2),
      "Nile perch",
      ["The Nile perch has a backbone.", "The others are invertebrates."],
    ),
    q1(
      "st5a-far-03",
      "foundation",
      "How many legs does a typical fish have?",
      num(0),
      "0",
      [
        "Fish have no legs; they move with fins.",
        "Recall the body plan of a fish.",
      ],
    ),
    q1(
      "st5a-far-04",
      "foundation",
      "What covers the body of most fish?",
      mcq(["Feathers", "Scales", "Fur", "Dry skin"], 1),
      "Scales",
      ["Fish bodies are covered with scales.", "Recall the covering of fish."],
    ),
    q1(
      "st5a-far-05",
      "foundation",
      "Where do most fish live?",
      text([
        "in water",
        "water",
        "under water",
        "in the sea",
        "in rivers and lakes",
      ]),
      "In water",
      [
        "Fish live in water because they breathe with gills.",
        "Recall where fish live.",
      ],
    ),
    q1(
      "st5a-far-06",
      "foundation",
      "What do fish use to breathe underwater?",
      text(["gills", "gill", "with gills"]),
      "Gills",
      ["Gills take oxygen from water.", "Recall the breathing organ of fish."],
    ),
    q1(
      "st5a-far-07",
      "foundation",
      "How does a tadpole breathe?",
      text(["gills", "gill", "with gills", "it breathes with gills"]),
      "With gills",
      [
        "A tadpole is the young of a frog and breathes with gills.",
        "Recall the tadpole stage.",
      ],
    ),
    q1(
      "st5a-far-08",
      "foundation",
      "Name one amphibian.",
      text(["frog", "frogs", "toad", "toads", "salamander"]),
      "Frog (or toad)",
      ["Frogs and toads are amphibians.", "Give one correct example."],
    ),
    q1(
      "st5a-far-09",
      "foundation",
      "What covers the body of a reptile?",
      text(["dry scales", "scales", "dry scaly skin", "scaly skin"]),
      "Dry scales",
      [
        "Reptiles have dry, scaly skin.",
        "Recall the body covering of reptiles.",
      ],
    ),
    q1(
      "st5a-far-10",
      "foundation",
      "Where do most reptiles lay their eggs?",
      text(["on land", "land", "on dry land", "in nests on land"]),
      "On land",
      [
        "Reptile eggs have tough shells and are laid on land.",
        "Recall where reptiles lay eggs.",
      ],
    ),
    q1(
      "st5a-far-11",
      "foundation",
      "Which of these is a reptile?",
      mcq(["Cow", "Lizard", "Chicken", "Rabbit"], 1),
      "Lizard",
      [
        "Lizards have dry scales and lay eggs on land.",
        "Match the animal to the class.",
      ],
    ),
    q1(
      "st5a-far-12",
      "foundation",
      "Which group of animals is cold-blooded?",
      mcq(
        [
          "Fish, amphibians and reptiles",
          "Birds and mammals",
          "Only mammals",
          "Only birds",
        ],
        0,
      ),
      "Fish, amphibians and reptiles",
      [
        "Cold-blooded animals take their body temperature from the surroundings.",
        "Recall which classes are cold-blooded.",
      ],
    ),
    q1(
      "st5a-far-13",
      "standard",
      "How does a young frog (tadpole) differ from an adult frog in breathing?",
      mcq(
        [
          "Both breathe with gills",
          "The tadpole breathes with gills; the adult frog breathes with lungs and skin",
          "The tadpole breathes with lungs; the adult breathes with gills",
          "Neither breathes",
        ],
        1,
      ),
      "The tadpole breathes with gills; the adult frog breathes with lungs and skin",
      ["Breathing changes as the frog grows.", "Compare the two life stages."],
    ),
    q1(
      "st5a-far-14",
      "standard",
      "Why can a fish not live long out of water?",
      mcq(
        [
          "It has no backbone",
          "Its gills cannot take oxygen from air",
          "It is too heavy",
          "It has too many fins",
        ],
        1,
      ),
      "Its gills cannot take oxygen from air",
      [
        "Gills only work in water.",
        "Relate the breathing organ to the habitat.",
      ],
    ),
    q1(
      "st5a-far-15",
      "standard",
      "Use the life cycle. What goes in the box marked ?",
      mcq(["Egg", "Adult frog", "Froglet", "Tadpole"], 2),
      "Froglet",
      [
        "After the tadpole grows legs, the tail shrinks and it becomes a froglet.",
        "Follow the frog life cycle order.",
      ],
      frogRing(true),
    ),
    q1(
      "st5a-far-16",
      "standard",
      "Why do reptile eggs have tough shells?",
      mcq(
        [
          "To help the baby swim",
          "To stop the egg from drying out on land",
          "To make the egg heavier",
          "To attract birds",
        ],
        1,
      ),
      "To stop the egg from drying out on land",
      ["Reptiles lay eggs on dry land.", "Relate the shell to the habitat."],
    ),
    q1(
      "st5a-far-17",
      "standard",
      "Which of these animals lives both in water and on land?",
      mcq(["Nile perch", "Lizard", "Frog", "Crocodile"], 2),
      "Frog",
      [
        "Frogs are amphibians and live in both places.",
        "Recall the habitat of amphibians.",
      ],
    ),
    q1(
      "st5a-far-18",
      "standard",
      "Use the table. What is missing for the breathing of amphibians?",
      mcq(
        [
          "Gills only",
          "Lungs only",
          "Gills when young, lungs and skin when adult",
          "Through the skin only",
        ],
        2,
      ),
      "Gills when young, lungs and skin when adult",
      [
        "Amphibians change how they breathe as they grow.",
        "Read the table row for amphibians.",
      ],
      vertebrateTable(true),
    ),
    q1(
      "st5a-far-19",
      "standard",
      "Which of these is NOT a vertebrate?",
      mcq(["Chicken", "Catfish", "Butterfly", "Lizard"], 2),
      "Butterfly",
      ["A butterfly has no backbone.", "Check each animal for a backbone."],
    ),
    bq({
      key: "st5a-far-20",
      difficulty: "standard",
      prompt: "State two features of a fish.",
      answer: text([
        "scales",
        "gills",
        "fins",
        "lives in water",
        "lays eggs in water",
        "streamlined body",
      ]),
      finalAnswer: "e.g. It has scales and breathes with gills",
      steps: [
        [
          "Fish have scales, gills, fins and live in water.",
          "List any two correct features.",
          "A1",
        ],
        [
          "e.g. scales and gills",
          "Award 1 mark per correct feature, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct features of fish."],
    }),
    bq({
      key: "st5a-far-21",
      difficulty: "standard",
      prompt: "Explain why a frog can live both in water and on land.",
      answer: mcq(
        [
          "It has gills when young and lungs when adult, so it can breathe in both places",
          "It has no legs",
          "It has feathers",
          "It lays eggs only on land",
        ],
        0,
      ),
      finalAnswer:
        "It breathes with gills as a tadpole and with lungs as an adult, so it can live in both places",
      steps: [
        [
          "A tadpole breathes with gills in water.",
          "Recall the young stage.",
          "M1",
        ],
        [
          "The adult frog breathes with lungs and moist skin on land.",
          "Recall the adult stage.",
          "A1",
        ],
      ],
    }),
    q1(
      "st5a-far-22",
      "standard",
      "Which class of vertebrate has feathers, lays eggs and is warm-blooded?",
      text(["bird", "birds"]),
      "Birds",
      ["Birds have feathers and lay eggs.", "Match the features to the class."],
    ),
    q1(
      "st5a-far-23",
      "standard",
      "A snake has no legs but a backbone and dry scales. What class is it?",
      text(["reptile", "reptiles"]),
      "Reptile",
      [
        "Dry scales and a backbone make it a reptile.",
        "Apply the class features.",
      ],
    ),
    q1(
      "st5a-far-24",
      "standard",
      "Use the decision chart. An animal has a backbone, no hair or fur, and scales with gills. What group does it belong to?",
      mcq(["Mammal", "Bird", "Fish", "Reptile"], 2),
      "Fish",
      [
        "Scales with gills and no hair or fur lead to fish.",
        "Follow the decision chart.",
      ],
      classifyVertebrates(true),
    ),
    q1(
      "st5a-far-25",
      "advanced",
      "Why do fish have streamlined (slippery, pointed) bodies?",
      mcq(
        [
          "To look colourful",
          "To move easily through water with less resistance",
          "To catch birds",
          "To breathe air",
        ],
        1,
      ),
      "To move easily through water with less resistance",
      [
        "A smooth body reduces resistance in water.",
        "Relate body shape to movement.",
      ],
    ),
    q1(
      "st5a-far-26",
      "advanced",
      "Why must a frog keep its skin moist?",
      mcq(
        [
          "To keep it warm in winter",
          "Because its skin helps it breathe",
          "To make it slippery for enemies",
          "To help it see",
        ],
        1,
      ),
      "Because its skin helps it breathe",
      [
        "Adult frogs take in oxygen through their skin.",
        "Relate skin moisture to breathing.",
      ],
    ),
    bq({
      key: "st5a-far-27",
      difficulty: "advanced",
      prompt:
        "A new animal is found with a backbone, dry scaly skin, lungs and eggs laid on land. Which class is it? Give two reasons.",
      answer: mcq(
        [
          "Amphibian, because it has a backbone",
          "Reptile, because it has dry scales, lungs and eggs laid on land",
          "Fish, because it has scales",
          "Mammal, because it has a backbone",
        ],
        1,
      ),
      finalAnswer:
        "Reptile, because it has dry scales, lungs and eggs laid on land",
      steps: [
        [
          "Dry scales, lungs and land eggs all match reptiles.",
          "Check each feature against the table.",
          "M1",
        ],
        [
          "The animal is a reptile.",
          "Name the class and give two reasons.",
          "A1",
        ],
      ],
      diagram: vertebrateTable(false),
    }),
    bq({
      key: "st5a-far-28",
      difficulty: "advanced",
      prompt:
        "Compare how fish and reptiles breathe and describe their body coverings.",
      answer: mcq(
        [
          "Fish breathe with gills and have scales; reptiles breathe with lungs and have dry scales",
          "Both breathe with gills",
          "Both have feathers",
          "Reptiles breathe with gills",
        ],
        0,
      ),
      finalAnswer:
        "Fish breathe with gills and have moist scales; reptiles breathe with lungs and have dry scales",
      steps: [
        [
          "Fish breathe with gills; reptiles breathe with lungs.",
          "Compare breathing.",
          "M1",
        ],
        [
          "Fish have scales in water; reptiles have dry scales on land.",
          "Compare body coverings.",
          "A1",
        ],
      ],
      diagram: vertebrateTable(false),
    }),
    q1(
      "st5a-far-29",
      "advanced",
      "A crocodile is often seen in rivers. Why is it still classed as a reptile and not a fish?",
      mcq(
        [
          "It has no backbone",
          "It has dry scales, lungs and lays eggs on land",
          "It has feathers",
          "It gives milk to its young",
        ],
        1,
      ),
      "It has dry scales, lungs and lays eggs on land",
      [
        "Living in water does not make an animal a fish.",
        "Classify by body features, not habitat alone.",
      ],
    ),
    bq({
      key: "st5a-far-30",
      difficulty: "advanced",
      prompt:
        "Explain two ways in which the body covering of a reptile helps it survive on dry land.",
      answer: text([
        "prevents water loss",
        "protects the body",
        "stops drying out",
        "protects from injury",
      ]),
      finalAnswer: "e.g. Dry scales prevent water loss and protect the body",
      steps: [
        [
          "Dry scales stop water escaping from the body.",
          "First way the covering helps.",
          "M1",
        ],
        [
          "Scales also protect the body from injury and drying.",
          "Second way the covering helps.",
          "A1",
        ],
      ],
      notes: ["Accept any two valid advantages of dry scaly skin."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Birds, mammals and life cycles                                   */
/* ------------------------------------------------------------------ */

const birdsMammals = makeConcept({
  slug: "g5-birds-mammals-and-life-cycles",
  title: "Birds, mammals and life cycles",
  summary:
    "Describe birds and mammals, compare them, and order the stages in the life cycle of a frog.",
  lesson: {
    objectives: [
      "State the features of birds and mammals",
      "Compare birds and mammals using a table",
      "Order the four stages of the frog life cycle",
    ],
    explanation: [
      "Birds are vertebrates covered with feathers. They have wings and most can fly, though the ostrich cannot. Birds have two legs and a beak instead of teeth. They lay eggs and are warm-blooded, so their body temperature stays the same in hot or cold weather.",
      "Mammals are vertebrates covered with hair or fur. Most mammals give birth to live young and feed them with milk from the mother's body. All mammals breathe with lungs and are warm-blooded. Cows, goats, dogs, bats and whales are mammals. A whale lives in water but is still a mammal because it has hair as a baby, breathes air and feeds its young with milk.",
      "Birds and mammals are both warm-blooded, which means they can stay active in cold weather. Birds lay eggs while most mammals give birth to live young.",
      "Many vertebrates change as they grow. A frog's life cycle has four stages: egg, tadpole, froglet and adult frog. The young look very different from the adults and change how they breathe and what they eat.",
    ],
    keyFacts: [
      {
        title: "Birds",
        statement: "Feathers, wings, beak, eggs, warm-blooded.",
      },
      {
        title: "Mammals",
        statement: "Hair or fur, most give live birth, feed young with milk.",
      },
      {
        title: "Frog life cycle",
        statement: "Egg, tadpole, froglet, adult frog.",
      },
      {
        title: "Warm-blooded",
        statement: "Body temperature stays the same whatever the weather.",
      },
    ],
    workedExample: {
      problem:
        "Put these frog stages in order: adult frog, egg, tadpole, froglet.",
      diagram: frogRing(false),
      steps: [
        "The cycle starts with an egg laid in water.",
        "The egg hatches into a tadpole.",
        "The tadpole grows legs and becomes a froglet, then an adult frog.",
      ],
      answer: "Egg, tadpole, froglet, adult frog.",
    },
    commonMistakes: [
      "Thinking all birds can fly; ostriches and penguins cannot",
      "Thinking a whale or dolphin is a fish; they are mammals",
      "Putting the froglet after the adult frog in the life cycle",
    ],
    realLifeLink:
      "Chickens, ducks and turkeys are birds kept for eggs and meat. Cows, goats and camels are mammals kept for milk and meat. Watching a frog change from egg to tadpole to frog is a common school science activity.",
    diagrams: [birdMammalTable(false), frogRing(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Warm-blooded",
      statement:
        "Warm-blooded animals keep a steady body temperature whatever the weather.",
    },
    {
      kind: "principle",
      title: "Order of the frog life cycle",
      statement:
        "A frog always passes through egg, tadpole, froglet and adult in that order.",
    },
  ],
  questions: [
    q1(
      "st5a-bm-01",
      "foundation",
      "What covers the body of a bird?",
      text(["feathers", "feather"]),
      "Feathers",
      [
        "Birds are covered with feathers.",
        "Recall the body covering of birds.",
      ],
    ),
    q1(
      "st5a-bm-02",
      "foundation",
      "What do birds have instead of teeth?",
      text(["beak", "a beak"]),
      "A beak",
      ["Birds have a beak for eating.", "Recall the mouth part of birds."],
    ),
    q1(
      "st5a-bm-03",
      "foundation",
      "What covers the body of a mammal?",
      text(["hair", "fur", "hair or fur", "fur or hair"]),
      "Hair or fur",
      ["Mammals have hair or fur.", "Recall the body covering of mammals."],
    ),
    q1(
      "st5a-bm-04",
      "foundation",
      "What do most mammals feed their young with?",
      text(["milk", "their milk"]),
      "Milk",
      [
        "Mammal mothers produce milk for their young.",
        "Recall how mammals feed young.",
      ],
    ),
    q1(
      "st5a-bm-05",
      "foundation",
      "Which of these is a mammal?",
      mcq(["Eagle", "Lizard", "Cow", "Tilapia"], 2),
      "Cow",
      [
        "A cow has fur, gives live birth and feeds milk.",
        "Match the animal to the class.",
      ],
    ),
    q1(
      "st5a-bm-06",
      "foundation",
      "Which of these is a bird?",
      mcq(["Bat", "Ostrich", "Whale", "Frog"], 1),
      "Ostrich",
      [
        "An ostrich has feathers and lays eggs.",
        "Match the animal to the class.",
      ],
    ),
    q1(
      "st5a-bm-07",
      "foundation",
      "What does 'warm-blooded' mean?",
      mcq(
        [
          "The blood feels warm to touch",
          "The body temperature stays the same in any weather",
          "The animal lives near fire",
          "The animal eats hot food",
        ],
        1,
      ),
      "The body temperature stays the same in any weather",
      [
        "Warm-blooded animals control their body temperature.",
        "Recall the meaning of warm-blooded.",
      ],
    ),
    q1(
      "st5a-bm-08",
      "foundation",
      "How many legs does a typical bird have?",
      num(2),
      "2",
      [
        "Birds have two legs for walking and perching.",
        "Recall the body plan of a bird.",
      ],
    ),
    q1(
      "st5a-bm-09",
      "foundation",
      "Name one bird that cannot fly.",
      text(["ostrich", "penguin", "emu", "kiwi"]),
      "Ostrich (or penguin)",
      [
        "Ostriches and penguins have wings but cannot fly.",
        "Give one correct example.",
      ],
    ),
    q1(
      "st5a-bm-10",
      "foundation",
      "What do birds lay?",
      text(["eggs", "egg"]),
      "Eggs",
      ["All birds lay eggs.", "Recall how birds reproduce."],
    ),
    q1(
      "st5a-bm-11",
      "foundation",
      "How do most mammals give birth to their young?",
      text(["live birth", "they are born alive", "born live", "live"]),
      "Live birth",
      ["Most mammals give birth to live young.", "Recall mammal reproduction."],
    ),
    q1(
      "st5a-bm-12",
      "foundation",
      "Which of these animals is a mammal even though it lives in water?",
      mcq(["Tilapia", "Whale", "Crocodile", "Turtle"], 1),
      "Whale",
      [
        "Whales breathe air, have hair as babies and feed milk.",
        "Check features, not habitat.",
      ],
    ),
    q1(
      "st5a-bm-13",
      "standard",
      "Use the table. What is missing for the young of mammals?",
      mcq(
        [
          "Hatch from eggs",
          "Are born live",
          "Are laid as eggs",
          "Hatch in water",
        ],
        1,
      ),
      "Are born live",
      [
        "Most mammals give birth to live young.",
        "Read the mammal column of the table.",
      ],
      birdMammalTable(true),
    ),
    q1(
      "st5a-bm-14",
      "standard",
      "Which of these is a mammal?",
      mcq(["Shark", "Bat", "Eagle", "Lizard"], 1),
      "Bat",
      [
        "A bat has fur and feeds its young with milk.",
        "Check the mammal features.",
      ],
    ),
    q1(
      "st5a-bm-15",
      "standard",
      "Why is a penguin still called a bird even though it cannot fly?",
      mcq(
        [
          "Because it lives in cold places",
          "Because it has feathers and lays eggs",
          "Because it swims well",
          "Because it has fur",
        ],
        1,
      ),
      "Because it has feathers and lays eggs",
      [
        "Feathers and eggs are the key bird features.",
        "Classify by features, not flight.",
      ],
    ),
    q1(
      "st5a-bm-16",
      "standard",
      "Put these frog stages in the correct order: froglet, egg, adult frog, tadpole.",
      text([
        "egg tadpole froglet adult frog",
        "egg, tadpole, froglet, adult frog",
        "egg tadpole froglet adult",
      ]),
      "Egg, tadpole, froglet, adult frog",
      [
        "The life cycle starts with an egg.",
        "Follow the frog life cycle ring.",
      ],
      frogRing(false),
    ),
    q1(
      "st5a-bm-17",
      "standard",
      "Use the life cycle. What goes in the box marked ?",
      mcq(["Egg", "Froglet", "Tadpole", "Adult frog"], 1),
      "Froglet",
      [
        "The stage between tadpole and adult has legs and a shrinking tail.",
        "Follow the frog life cycle.",
      ],
      frogRing(true),
    ),
    bq({
      key: "st5a-bm-18",
      difficulty: "standard",
      prompt: "State two features that all birds share.",
      answer: text([
        "feathers",
        "wings",
        "beak",
        "lay eggs",
        "warm-blooded",
        "two legs",
      ]),
      finalAnswer: "e.g. Feathers and a beak",
      steps: [
        [
          "Birds have feathers, wings, a beak, two legs and lay eggs.",
          "List any two correct features.",
          "A1",
        ],
        [
          "e.g. feathers and a beak",
          "Award 1 mark per correct feature, max 2.",
          "A1",
        ],
      ],
      notes: ["Accept any two correct features of birds."],
    }),
    bq({
      key: "st5a-bm-19",
      difficulty: "standard",
      prompt: "Compare birds and mammals in two ways.",
      answer: mcq(
        [
          "Birds have feathers and lay eggs; mammals have fur and most give live birth",
          "Both have feathers",
          "Both give live birth",
          "Birds have fur",
        ],
        0,
      ),
      finalAnswer:
        "Birds have feathers and lay eggs; mammals have fur and most give live birth",
      steps: [
        [
          "Compare body covering: feathers for birds, fur for mammals.",
          "First comparison.",
          "M1",
        ],
        [
          "Compare young: birds lay eggs, most mammals give live birth.",
          "Second comparison.",
          "A1",
        ],
      ],
      diagram: birdMammalTable(false),
    }),
    q1(
      "st5a-bm-20",
      "standard",
      "Which of these is NOT a mammal?",
      mcq(["Elephant", "Dolphin", "Eagle", "Goat"], 2),
      "Eagle",
      ["An eagle is a bird with feathers.", "Check each animal's features."],
    ),
    q1(
      "st5a-bm-21",
      "standard",
      "Why do birds have feathers?",
      mcq(
        [
          "To swim faster",
          "To keep warm and help them fly",
          "To dig holes",
          "To attract only bees",
        ],
        1,
      ),
      "To keep warm and help them fly",
      ["Feathers insulate and form wings.", "Relate feathers to function."],
    ),
    q1(
      "st5a-bm-22",
      "standard",
      "A platypus lays eggs but feeds its young with milk. What class is it?",
      text(["mammal", "mammals"]),
      "Mammal",
      [
        "Producing milk makes it a mammal even though it lays eggs.",
        "The milk rule decides the class.",
      ],
    ),
    q1(
      "st5a-bm-23",
      "standard",
      "Which of these is a bird?",
      mcq(["Bat", "Ostrich", "Whale", "Crocodile"], 1),
      "Ostrich",
      ["Ostriches have feathers and lay eggs.", "Match features to the class."],
    ),
    q1(
      "st5a-bm-24",
      "advanced",
      "A bat flies at night and has fur. Is it a bird? Explain.",
      mcq(
        [
          "Yes, because it flies",
          "No, because it has fur and feeds its young with milk",
          "Yes, because it sleeps in the day",
          "No, because it has no backbone",
        ],
        1,
      ),
      "No, because it has fur and feeds its young with milk",
      [
        "Flying alone does not make an animal a bird.",
        "Check fur and milk — mammal features.",
      ],
    ),
    q1(
      "st5a-bm-25",
      "advanced",
      "Why do birds and mammals stay active in cold weather while frogs and fish slow down?",
      mcq(
        [
          "They eat more food",
          "They are warm-blooded and keep a steady body temperature",
          "They have bigger bodies",
          "They sleep less",
        ],
        1,
      ),
      "They are warm-blooded and keep a steady body temperature",
      [
        "Warm-blooded animals control their temperature.",
        "Link warm-bloodedness to cold weather.",
      ],
    ),
    bq({
      key: "st5a-bm-26",
      difficulty: "advanced",
      prompt:
        "A whale lives in the sea and has no visible fur. Give two reasons why it is still a mammal.",
      answer: mcq(
        [
          "It breathes air with lungs and feeds its young with milk",
          "It has scales like a fish",
          "It lays eggs",
          "It has gills",
        ],
        0,
      ),
      finalAnswer: "It breathes air with lungs and feeds its young with milk",
      steps: [
        ["Whales breathe air with lungs, not gills.", "First reason.", "M1"],
        [
          "Whales feed their young with milk, a mammal feature.",
          "Second reason.",
          "A1",
        ],
      ],
      notes: ["Also accept: whales have hair as babies."],
    }),
    q1(
      "st5a-bm-27",
      "advanced",
      "Why does a tadpole have a very different body from an adult frog?",
      mcq(
        [
          "So it can hide better",
          "Because it lives in water and breathes with gills",
          "Because it is sick",
          "Because frogs are small",
        ],
        1,
      ),
      "Because it lives in water and breathes with gills",
      [
        "The tadpole is adapted to life in water.",
        "Relate body form to habitat.",
      ],
    ),
    bq({
      key: "st5a-bm-28",
      difficulty: "advanced",
      prompt:
        "Classify these animals as bird or mammal: ostrich, bat, penguin, whale. Give one reason for the penguin.",
      answer: mcq(
        [
          "Birds: ostrich, penguin; mammals: bat, whale. Penguin is a bird because it has feathers and lays eggs.",
          "All are mammals",
          "All are birds",
          "Ostrich is a mammal",
        ],
        0,
      ),
      finalAnswer:
        "Birds: ostrich and penguin; mammals: bat and whale. Penguin is a bird because it has feathers and lays eggs.",
      steps: [
        [
          "Sort by feathers versus fur and eggs versus milk.",
          "Classify each animal.",
          "M1",
        ],
        [
          "Penguin has feathers and lays eggs, so it is a bird.",
          "Give the reason for penguin.",
          "A1",
        ],
      ],
    }),
    q1(
      "st5a-bm-29",
      "standard",
      "Why do young mammals need milk?",
      mcq(
        [
          "To help them fly",
          "Because it gives them the food and protection they need to grow",
          "To make them cold-blooded",
          "To clean their teeth",
        ],
        1,
      ),
      "Because it gives them the food and protection they need to grow",
      ["Milk is the young mammal's first food.", "Relate milk to growth."],
    ),
    bq({
      key: "st5a-bm-30",
      difficulty: "advanced",
      prompt:
        "Explain why classifying animals by where they live alone can be wrong, using a whale as an example.",
      answer: text([
        "a whale lives in water but is a mammal",
        "habitat does not decide the class",
        "whales breathe air and feed milk",
      ]),
      finalAnswer:
        "A whale lives in water but is a mammal because it breathes air and feeds its young with milk",
      steps: [
        [
          "A whale looks like a fish because it lives in water.",
          "State the misleading feature.",
          "M1",
        ],
        [
          "It has lungs, breathes air and feeds milk, so it is a mammal.",
          "Give the correct class and reason.",
          "A1",
        ],
      ],
      notes: ["Accept any explanation using body features to classify."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Parts of the digestive system                                    */
/* ------------------------------------------------------------------ */

const digestiveParts = makeConcept({
  slug: "g5-parts-of-the-digestive-system",
  title: "Parts of the digestive system",
  summary:
    "Name the parts of the human digestive system, say what each does, and trace the path of food.",
  lesson: {
    objectives: [
      "Name the main parts of the digestive system",
      "State the function of each part",
      "Trace the path of food from mouth to anus",
    ],
    explanation: [
      "The digestive system breaks food into small pieces and takes out the nutrients the body needs. Digestion is the breaking down of food so that nutrients can be absorbed into the blood.",
      "Food enters through the mouth, where teeth chew it and saliva starts digesting starch. The tongue mixes the food. The food then travels down the oesophagus, a tube that carries it to the stomach. Muscles in the oesophagus push the food down in waves.",
      "In the stomach, gastric juice mixes with the food and starts to digest proteins. The partly digested food then moves to the small intestine, a long coiled tube where most digestion and absorption of nutrients happens. The liver makes bile to help digest fats, and the pancreas makes a juice that digests all types of food.",
      "What is left moves to the large intestine, where water is absorbed and waste is formed into faeces. The faeces pass to the rectum and leave the body through the anus. The path is: mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus.",
    ],
    keyFacts: [
      {
        title: "Main parts",
        statement:
          "Mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus.",
      },
      {
        title: "Small intestine",
        statement: "Where most nutrients are absorbed into the blood.",
      },
      {
        title: "Large intestine",
        statement: "Absorbs water and forms faeces.",
      },
      {
        title: "Path of food",
        statement:
          "Mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus.",
      },
    ],
    workedExample: {
      problem: "Name the part that carries food from the mouth to the stomach.",
      diagram: foodPath(false),
      steps: [
        "Food leaves the mouth and passes down a tube.",
        "That tube is the oesophagus.",
        "It carries food to the stomach.",
      ],
      answer: "The oesophagus.",
    },
    commonMistakes: [
      "Saying food goes from the mouth straight to the stomach; it first passes down the oesophagus",
      "Thinking the large intestine absorbs nutrients; most absorption happens in the small intestine",
      "Mixing up the rectum and the anus",
    ],
    realLifeLink:
      "When you eat ugali and sukuma wiki, your digestive system breaks them down so your body can use the energy and build your muscles. A doctor may ask where pain is felt to find which part of the system is affected.",
    diagrams: [
      img(
        IMG.digestiveSimple,
        "The human digestive system showing the main organs",
        "The digestive system.",
      ),
      foodPath(false),
      digestTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Digestion",
      statement:
        "Digestion is the breaking down of food into small pieces and nutrients that the body can use.",
    },
    {
      kind: "principle",
      title: "One direction",
      statement:
        "Food always travels one way through the digestive system, from mouth to anus.",
    },
  ],
  questions: [
    q1(
      "st5a-dig-01",
      "foundation",
      "What is digestion?",
      mcq(
        [
          "Breaking food into small pieces and nutrients the body can use",
          "Storing food in the stomach",
          "Breathing in oxygen",
          "Moving food with the hands",
        ],
        0,
      ),
      "Breaking food into small pieces and nutrients the body can use",
      ["Digestion breaks food down for the body.", "Recall the definition."],
    ),
    q1(
      "st5a-dig-02",
      "foundation",
      "Where does food enter the digestive system?",
      text(["mouth", "the mouth"]),
      "Mouth",
      ["Food enters through the mouth.", "Recall the start of the system."],
    ),
    q1(
      "st5a-dig-03",
      "foundation",
      "What breaks food into small pieces in the mouth?",
      text(["teeth", "the teeth"]),
      "Teeth",
      ["Teeth chew food into small pieces.", "Recall the job of teeth."],
    ),
    q1(
      "st5a-dig-04",
      "foundation",
      "What is the tube that carries food from the mouth to the stomach?",
      text(["oesophagus", "esophagus", "the oesophagus", "the esophagus"]),
      "Oesophagus",
      [
        "The oesophagus carries food to the stomach.",
        "Recall the name of the tube.",
      ],
    ),
    q1(
      "st5a-dig-05",
      "foundation",
      "Where does most of the digestion and absorption of nutrients happen?",
      text(["small intestine", "the small intestine", "small intestines"]),
      "Small intestine",
      [
        "The small intestine absorbs most nutrients.",
        "Recall the main absorbing part.",
      ],
    ),
    q1(
      "st5a-dig-06",
      "foundation",
      "What does the large intestine mainly do?",
      mcq(
        [
          "Absorbs most nutrients",
          "Absorbs water and forms faeces",
          "Digests proteins",
          "Stores bile",
        ],
        1,
      ),
      "Absorbs water and forms faeces",
      [
        "The large intestine absorbs water and forms waste.",
        "Recall the function of the large intestine.",
      ],
    ),
    q1(
      "st5a-dig-07",
      "foundation",
      "Through which opening does faeces leave the body?",
      text(["anus", "the anus"]),
      "Anus",
      ["Faeces leave through the anus.", "Recall the end of the system."],
    ),
    q1(
      "st5a-dig-08",
      "foundation",
      "What liquid in the mouth starts to digest starch?",
      text(["saliva", "spit"]),
      "Saliva",
      ["Saliva starts digesting starch.", "Recall the mouth liquid."],
    ),
    q1(
      "st5a-dig-09",
      "foundation",
      "What organ makes bile to help digest fats?",
      text(["liver", "the liver"]),
      "Liver",
      ["The liver makes bile.", "Recall the organ that makes bile."],
    ),
    q1(
      "st5a-dig-10",
      "foundation",
      "What is the name of the waste that leaves the body?",
      text(["faeces", "feces", "waste", "faeces matter"]),
      "Faeces",
      [
        "Undigested waste is called faeces.",
        "Recall the name of digestive waste.",
      ],
    ),
    q1(
      "st5a-dig-11",
      "foundation",
      "Which of these is NOT part of the digestive system?",
      mcq(["Stomach", "Lungs", "Small intestine", "Oesophagus"], 1),
      "Lungs",
      [
        "The lungs belong to the breathing system.",
        "Sort body parts by system.",
      ],
    ),
    q1(
      "st5a-dig-12",
      "foundation",
      "What mixes with food in the stomach?",
      text(["gastric juice", "stomach juice", "acid"]),
      "Gastric juice",
      [
        "Gastric juice mixes with food in the stomach.",
        "Recall the stomach liquid.",
      ],
    ),
    q1(
      "st5a-dig-13",
      "standard",
      "Use the diagram. What goes in the box marked ?",
      mcq(["Stomach", "Large intestine", "Mouth", "Anus"], 0),
      "Stomach",
      ["After the oesophagus comes the stomach.", "Follow the path of food."],
      foodPath(true),
    ),
    q1(
      "st5a-dig-14",
      "standard",
      "Put these parts in the correct order: anus, mouth, stomach, oesophagus.",
      text([
        "mouth oesophagus stomach anus",
        "mouth, oesophagus, stomach, anus",
      ]),
      "Mouth, oesophagus, stomach, anus",
      [
        "Food moves from mouth to anus in one direction.",
        "Recall the path order.",
      ],
      foodPath(false),
    ),
    q1(
      "st5a-dig-15",
      "standard",
      "Why does food need to be broken into small pieces?",
      mcq(
        [
          "So it tastes better",
          "So nutrients can be absorbed into the blood",
          "So it can be seen",
          "So it weighs less",
        ],
        1,
      ),
      "So nutrients can be absorbed into the blood",
      [
        "Small pieces can be digested and absorbed.",
        "Relate breaking down to absorption.",
      ],
    ),
    q1(
      "st5a-dig-16",
      "standard",
      "What is the function of the tongue in digestion?",
      mcq(
        [
          "It makes gastric juice",
          "It mixes food with saliva and helps swallow",
          "It stores bile",
          "It absorbs nutrients",
        ],
        1,
      ),
      "It mixes food with saliva and helps swallow",
      ["The tongue helps mix food in the mouth.", "Recall the tongue's role."],
    ),
    q1(
      "st5a-dig-17",
      "standard",
      "What does the pancreas do for digestion?",
      mcq(
        [
          "Stores waste",
          "Makes a juice that digests all types of food",
          "Breaks food with teeth",
          "Absorbs water",
        ],
        1,
      ),
      "Makes a juice that digests all types of food",
      ["The pancreas makes digestive juice.", "Recall the pancreas function."],
      digestTable(false),
    ),
    bq({
      key: "st5a-dig-18",
      difficulty: "standard",
      prompt:
        "Name the two organs that make juices to help digest food, other than saliva and gastric juice.",
      answer: text([
        "liver",
        "pancreas",
        "the liver and pancreas",
        "liver and pancreas",
      ]),
      finalAnswer: "Liver and pancreas",
      steps: [
        [
          "The liver makes bile; the pancreas makes digestive juice.",
          "Identify the two organs.",
          "M1",
        ],
        ["Liver and pancreas", "Name both organs.", "A1"],
      ],
      diagram: digestTable(false),
    }),
    q1(
      "st5a-dig-19",
      "standard",
      "What happens to most nutrients in the small intestine?",
      mcq(
        [
          "They are stored as fat",
          "They are absorbed into the blood",
          "They leave as faeces",
          "They turn into bile",
        ],
        1,
      ),
      "They are absorbed into the blood",
      [
        "Nutrients pass through the intestine wall into the blood.",
        "Recall absorption.",
      ],
    ),
    q1(
      "st5a-dig-20",
      "standard",
      "Why do muscles in the oesophagus push food in waves?",
      mcq(
        [
          "To keep the stomach warm",
          "To move food down even when we are upside down",
          "To digest proteins",
          "To make saliva",
        ],
        1,
      ),
      "To move food down even when we are upside down",
      [
        "Wave-like muscle movements push food along.",
        "Relate muscle action to transport.",
      ],
    ),
    q1(
      "st5a-dig-21",
      "standard",
      "Use the table. What is missing for the large intestine?",
      mcq(
        [
          "Absorbs most nutrients",
          "Absorbs water and forms faeces",
          "Makes bile",
          "Digests starch",
        ],
        1,
      ),
      "Absorbs water and forms faeces",
      [
        "The large intestine absorbs water and forms waste.",
        "Read the table function.",
      ],
      digestTable(true),
    ),
    q1(
      "st5a-dig-22",
      "standard",
      "What is bile used for?",
      mcq(
        [
          "To digest proteins",
          "To help digest fats",
          "To clean the teeth",
          "To store water",
        ],
        1,
      ),
      "To help digest fats",
      [
        "Bile from the liver helps digest fats.",
        "Recall the function of bile.",
      ],
    ),
    q1(
      "st5a-dig-23",
      "standard",
      "Where are faeces stored briefly before leaving the body?",
      text(["rectum", "the rectum"]),
      "Rectum",
      [
        "Faeces pass through the rectum before the anus.",
        "Recall the part before the anus.",
      ],
      foodPath(false),
    ),
    q1(
      "st5a-dig-24",
      "advanced",
      "Why is the small intestine coiled into many folds?",
      mcq(
        [
          "To fit in the body",
          "To give a large surface area for absorbing nutrients",
          "To make food taste better",
          "To store bile",
        ],
        1,
      ),
      "To give a large surface area for absorbing nutrients",
      ["More surface area means more absorption.", "Relate shape to function."],
    ),
    bq({
      key: "st5a-dig-25",
      difficulty: "advanced",
      prompt: "Trace the path of a piece of food from the mouth to the anus.",
      answer: text([
        "mouth oesophagus stomach small intestine large intestine rectum anus",
        "mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus",
      ]),
      finalAnswer:
        "Mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus",
      steps: [
        [
          "Food starts in the mouth and goes down the oesophagus.",
          "First parts of the path.",
          "M1",
        ],
        [
          "Then stomach, small intestine and large intestine.",
          "Middle parts of the path.",
          "M1",
        ],
        ["Finally rectum and anus.", "Last parts of the path.", "A1"],
      ],
      diagram: foodPath(false),
    }),
    q1(
      "st5a-dig-26",
      "advanced",
      "Why does the stomach produce an acidic juice?",
      mcq(
        [
          "To make food sweet",
          "To start digesting proteins and kill some germs",
          "To clean the teeth",
          "To store water",
        ],
        1,
      ),
      "To start digesting proteins and kill some germs",
      [
        "Gastric juice helps digestion and safety.",
        "Relate stomach juice to function.",
      ],
    ),
    q1(
      "st5a-dig-27",
      "advanced",
      "What would happen if the large intestine did not absorb water?",
      mcq(
        [
          "Nutrients would not be absorbed",
          "Faeces would be too watery and the body would lose water",
          "Food would not be chewed",
          "Bile would not be made",
        ],
        1,
      ),
      "Faeces would be too watery and the body would lose water",
      [
        "The large intestine's job is to absorb water.",
        "Predict the effect of losing that job.",
      ],
    ),
    bq({
      key: "st5a-dig-28",
      difficulty: "advanced",
      prompt: "Explain the roles of the liver and pancreas in digestion.",
      answer: mcq(
        [
          "The liver makes bile for fats; the pancreas makes juice that digests all food types",
          "Both store water",
          "The liver chews food; the pancreas breathes",
          "Both absorb nutrients",
        ],
        0,
      ),
      finalAnswer:
        "The liver makes bile to digest fats; the pancreas makes juice that digests all food types",
      steps: [
        [
          "The liver makes bile, which helps digest fats.",
          "Role of the liver.",
          "M1",
        ],
        [
          "The pancreas makes a juice that digests all types of food.",
          "Role of the pancreas.",
          "A1",
        ],
      ],
      diagram: digestTable(false),
    }),
    q1(
      "st5a-dig-29",
      "standard",
      "Why does the oesophagus use waves of muscle movement instead of gravity alone?",
      mcq(
        [
          "So food digests faster",
          "So food moves down even when we are lying down or upside down",
          "To make the stomach bigger",
          "To stop germs entering",
        ],
        1,
      ),
      "So food moves down even when we are lying down or upside down",
      [
        "Muscle waves move food regardless of body position.",
        "Relate peristalsis to posture.",
      ],
    ),
    bq({
      key: "st5a-dig-30",
      difficulty: "advanced",
      prompt:
        "A learner says the large intestine is the most important part of digestion because it absorbs nutrients. Correct the statement.",
      answer: mcq(
        [
          "The small intestine absorbs most nutrients; the large intestine absorbs water and forms faeces",
          "The statement is correct",
          "The stomach absorbs nutrients",
          "The mouth absorbs nutrients",
        ],
        0,
      ),
      finalAnswer:
        "The small intestine absorbs most nutrients; the large intestine absorbs water and forms faeces",
      steps: [
        [
          "Most nutrient absorption happens in the small intestine.",
          "Correct the absorbing part.",
          "M1",
        ],
        [
          "The large intestine absorbs water and forms faeces.",
          "State the real job of the large intestine.",
          "A1",
        ],
      ],
      diagram: digestTable(false),
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Teeth and a healthy diet                                         */
/* ------------------------------------------------------------------ */

const teethAndDiet = makeConcept({
  slug: "g5-teeth-and-a-balanced-diet",
  title: "Teeth and a balanced diet",
  summary:
    "Name the types of teeth and their jobs, count adult teeth, and describe a balanced diet.",
  lesson: {
    objectives: [
      "Name the types of teeth and what each does",
      "State how many milk teeth and adult teeth there are",
      "Describe the nutrients in a balanced diet and how to care for teeth",
    ],
    explanation: [
      "Teeth are hard structures in the mouth that break food into small pieces. Adults have 32 teeth. Children have 20 milk teeth that are later replaced by adult teeth.",
      "Incisors are flat and sharp at the front; they cut food, like biting into an apple. Canines are pointed and tear food, like meat. Premolars and molars at the back are flat and broad; they crush and grind food, like chewing ugali or sugarcane.",
      "A balanced diet contains all the nutrients the body needs: carbohydrates for energy, proteins for building and repairing the body, vitamins and minerals for health and strong bones, and fats for energy storage. Water and fibre help digestion. Foods such as ugali, beans, sukuma wiki, fruits, milk and fish together provide these nutrients.",
      "To keep teeth healthy, brush twice a day with fluoride toothpaste, avoid too much sugar, and visit a dentist regularly. Untreated tooth decay causes pain and can lead to losing teeth.",
    ],
    keyFacts: [
      {
        title: "Incisors",
        statement: "Flat, sharp front teeth that cut food.",
      },
      {
        title: "Canines",
        statement: "Pointed teeth that tear food.",
      },
      {
        title: "Premolars and molars",
        statement: "Flat, broad back teeth that crush and grind food.",
      },
      {
        title: "Balanced diet",
        statement:
          "Food containing all needed nutrients: carbohydrates, proteins, vitamins, minerals, fats and water.",
      },
    ],
    workedExample: {
      problem: "Which teeth do we use to tear a piece of meat, and why?",
      diagram: teethTable(false),
      steps: [
        "Tearing needs a pointed tooth.",
        "Canines are pointed.",
        "So the canines tear the meat.",
      ],
      answer: "The canines, because they are pointed for tearing.",
    },
    commonMistakes: [
      "Saying adults have 20 teeth; adults have 32 teeth and children have 20 milk teeth",
      "Mixing up canines and incisors; canines tear and incisors cut",
      "Thinking a balanced diet is only one kind of food such as ugali",
    ],
    realLifeLink:
      "A Kenyan balanced meal might be ugali (carbohydrates), beans or fish (protein), sukuma wiki (vitamins and minerals) and water. Brushing teeth after eating sugarcane protects them from decay.",
    diagrams: [
      teethTable(false),
      dietTable,
      img(
        IMG.digestive,
        "The human digestive system and teeth",
        "Teeth start digestion in the mouth.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced diet",
      statement:
        "A balanced diet is food that contains all the nutrients the body needs in the right amounts.",
    },
    {
      kind: "principle",
      title: "Shape matches job",
      statement:
        "Each type of tooth has a shape suited to its job: incisors cut, canines tear, molars grind.",
    },
  ],
  questions: [
    q1(
      "st5a-teeth-01",
      "foundation",
      "How many teeth does a fully grown adult have?",
      num(32),
      "32",
      ["Adults have 32 teeth.", "Recall the number of adult teeth."],
    ),
    q1(
      "st5a-teeth-02",
      "foundation",
      "How many milk teeth do children have?",
      num(20),
      "20",
      ["Children have 20 milk teeth.", "Recall the number of milk teeth."],
    ),
    q1(
      "st5a-teeth-03",
      "foundation",
      "Which teeth are at the front of the mouth and cut food?",
      text(["incisors", "incisor"]),
      "Incisors",
      ["Incisors are flat and sharp for cutting.", "Recall the front teeth."],
      teethTable(false),
    ),
    q1(
      "st5a-teeth-04",
      "foundation",
      "Which teeth are pointed and tear food?",
      text(["canines", "canine"]),
      "Canines",
      ["Canines are pointed for tearing.", "Recall the tearing teeth."],
      teethTable(false),
    ),
    q1(
      "st5a-teeth-05",
      "foundation",
      "Which teeth at the back crush and grind food?",
      text([
        "premolars and molars",
        "molars",
        "premolars",
        "molars and premolars",
      ]),
      "Premolars and molars",
      [
        "Premolars and molars are flat and broad for grinding.",
        "Recall the grinding teeth.",
      ],
      teethTable(false),
    ),
    q1(
      "st5a-teeth-06",
      "foundation",
      "What job do incisors do?",
      text(["cut food", "cutting", "they cut food"]),
      "Cut food",
      ["Incisors cut food, like biting an apple.", "Match tooth to job."],
    ),
    q1(
      "st5a-teeth-07",
      "foundation",
      "What job do canines do?",
      text(["tear food", "tearing", "they tear food"]),
      "Tear food",
      ["Canines tear food, like meat.", "Match tooth to job."],
    ),
    q1(
      "st5a-teeth-08",
      "foundation",
      "What job do premolars and molars do?",
      text(["crush and grind food", "grind food", "crush food", "grinding"]),
      "Crush and grind food",
      ["Molars crush and grind food.", "Match tooth to job."],
    ),
    q1(
      "st5a-teeth-09",
      "foundation",
      "What nutrient gives the body energy?",
      mcq(["Proteins", "Carbohydrates", "Vitamins", "Minerals"], 1),
      "Carbohydrates",
      ["Carbohydrates such as ugali give energy.", "Match nutrient to job."],
      dietTable,
    ),
    q1(
      "st5a-teeth-10",
      "foundation",
      "What nutrient builds and repairs the body?",
      mcq(["Carbohydrates", "Fats", "Proteins", "Water"], 2),
      "Proteins",
      [
        "Proteins such as beans and fish build the body.",
        "Match nutrient to job.",
      ],
      dietTable,
    ),
    q1(
      "st5a-teeth-11",
      "foundation",
      "Which foods are rich in vitamins?",
      text(["fruits and vegetables", "fruit", "vegetables", "fruits"]),
      "Fruits and vegetables",
      ["Fruits and vegetables provide vitamins.", "Recall vitamin sources."],
      dietTable,
    ),
    q1(
      "st5a-teeth-12",
      "foundation",
      "What should you do to keep teeth healthy?",
      mcq(
        [
          "Eat only sweets",
          "Brush twice a day and avoid too much sugar",
          "Never clean teeth",
          "Drink only soda",
        ],
        1,
      ),
      "Brush twice a day and avoid too much sugar",
      ["Brushing and less sugar prevent tooth decay.", "Recall dental care."],
    ),
    q1(
      "st5a-teeth-13",
      "standard",
      "Use the table. What is missing for premolars and molars?",
      mcq(
        ["Pointed", "Flat and broad", "Sharp and thin", "Round and small"],
        1,
      ),
      "Flat and broad",
      [
        "Premolars and molars are flat and broad for grinding.",
        "Read the table shape.",
      ],
      teethTable(true),
    ),
    q1(
      "st5a-teeth-14",
      "standard",
      "Which teeth would you use to bite into a mango?",
      mcq(["Molars", "Incisors", "Canines", "Wisdom teeth"], 1),
      "Incisors",
      ["Incisors cut food like biting fruit.", "Match the job to the tooth."],
    ),
    q1(
      "st5a-teeth-15",
      "standard",
      "A child has 20 teeth. Will the child have more teeth later?",
      mcq(
        [
          "No, 20 is the final number",
          "Yes, milk teeth are replaced by 32 adult teeth",
          "Yes, 50 teeth",
          "No, teeth never change",
        ],
        1,
      ),
      "Yes, milk teeth are replaced by 32 adult teeth",
      [
        "Milk teeth fall out and adult teeth grow.",
        "Compare milk and adult teeth.",
      ],
    ),
    q1(
      "st5a-teeth-16",
      "standard",
      "Which of these is part of a balanced diet?",
      mcq(
        [
          "Ugali, beans, sukuma wiki and water",
          "Only sweets",
          "Only soda",
          "Only chips",
        ],
        0,
      ),
      "Ugali, beans, sukuma wiki and water",
      [
        "A balanced diet has carbohydrates, protein, vitamins and water.",
        "Check the nutrient mix.",
      ],
      dietTable,
    ),
    q1(
      "st5a-teeth-17",
      "standard",
      "What do minerals such as calcium do for the body?",
      mcq(
        [
          "Give quick energy",
          "Build strong bones and blood",
          "Make food sweet",
          "Help digestion only",
        ],
        1,
      ),
      "Build strong bones and blood",
      ["Minerals build strong bones and blood.", "Match mineral to job."],
      dietTable,
    ),
    q1(
      "st5a-teeth-18",
      "standard",
      "Why is fibre important in food?",
      mcq(
        [
          "It makes teeth stronger directly",
          "It helps digestion and prevents constipation",
          "It gives the most energy",
          "It replaces water",
        ],
        1,
      ),
      "It helps digestion and prevents constipation",
      ["Fibre helps move food through the gut.", "Recall the job of fibre."],
      dietTable,
    ),
    bq({
      key: "st5a-teeth-19",
      difficulty: "standard",
      prompt: "Name two types of teeth and the job of each.",
      answer: text([
        "incisors cut",
        "canines tear",
        "molars grind",
        "premolars grind",
      ]),
      finalAnswer: "e.g. Incisors cut food and canines tear food",
      steps: [
        [
          "Incisors cut, canines tear, premolars and molars grind.",
          "Name any two types with jobs.",
          "M1",
        ],
        [
          "e.g. incisors cut and canines tear",
          "Award 1 mark per correct pair, max 2.",
          "A1",
        ],
      ],
      diagram: teethTable(false),
    }),
    q1(
      "st5a-teeth-20",
      "standard",
      "Why do we need protein in our diet?",
      mcq(
        [
          "To give quick energy only",
          "To build and repair the body",
          "To make teeth white",
          "To help us see in the dark",
        ],
        1,
      ),
      "To build and repair the body",
      ["Proteins build and repair body tissues.", "Match protein to job."],
      dietTable,
    ),
    q1(
      "st5a-teeth-21",
      "standard",
      "What happens if teeth are not cleaned regularly?",
      mcq(
        [
          "Teeth grow longer",
          "Germs cause tooth decay and pain",
          "Teeth become sharper",
          "Nothing happens",
        ],
        1,
      ),
      "Germs cause tooth decay and pain",
      ["Plaque and germs decay teeth.", "Relate cleaning to tooth health."],
    ),
    q1(
      "st5a-teeth-22",
      "standard",
      "Which of these foods gives the most protein?",
      mcq(["Soda", "White bread only", "Beans and fish", "Sugarcane only"], 2),
      "Beans and fish",
      ["Beans and fish are rich in protein.", "Match food to nutrient."],
      dietTable,
    ),
    q1(
      "st5a-teeth-23",
      "standard",
      "Why is drinking water important in a diet?",
      mcq(
        [
          "It replaces all food",
          "It carries nutrients and helps digestion",
          "It makes teeth fall out",
          "It is only for swimming",
        ],
        1,
      ),
      "It carries nutrients and helps digestion",
      ["Water carries nutrients and aids digestion.", "Recall water's role."],
      dietTable,
    ),
    q1(
      "st5a-teeth-24",
      "advanced",
      "Why do molars have flat, broad surfaces?",
      mcq(
        [
          "To look nice",
          "To crush and grind food into small pieces",
          "To bite through bone",
          "To help speech",
        ],
        1,
      ),
      "To crush and grind food into small pieces",
      ["Broad surfaces are good for grinding.", "Relate tooth shape to job."],
    ),
    bq({
      key: "st5a-teeth-25",
      difficulty: "advanced",
      prompt:
        "Describe a balanced Kenyan meal and name the nutrient each part provides.",
      answer: mcq(
        [
          "Ugali gives carbohydrates; beans give protein; sukuma wiki gives vitamins and minerals; water helps digestion",
          "Only ugali is enough",
          "Only soda and sweets",
          "Meat only",
        ],
        0,
      ),
      finalAnswer:
        "Ugali (carbohydrates), beans or fish (protein), sukuma wiki (vitamins and minerals), water (helps digestion)",
      steps: [
        [
          "Carbohydrates come from ugali, rice or potatoes.",
          "Energy part of the meal.",
          "M1",
        ],
        [
          "Protein comes from beans, meat or fish; vitamins and minerals from vegetables; water helps digestion.",
          "Other nutrients and their sources.",
          "A1",
        ],
      ],
      diagram: dietTable,
    }),
    q1(
      "st5a-teeth-26",
      "advanced",
      "Why is eating too many sweets bad for teeth?",
      mcq(
        [
          "Sweets make teeth grow",
          "Sugar feeds germs that cause tooth decay",
          "Sweets clean teeth",
          "Sweets replace saliva",
        ],
        1,
      ),
      "Sugar feeds germs that cause tooth decay",
      ["Sugar promotes decay-causing germs.", "Relate sugar to tooth decay."],
    ),
    q1(
      "st5a-teeth-27",
      "advanced",
      "A person eats only ugali and meat every day. What is missing from the diet?",
      mcq(
        [
          "Nothing",
          "Vegetables and fruits for vitamins and minerals, plus water",
          "Only sweets",
          "More soda",
        ],
        1,
      ),
      "Vegetables and fruits for vitamins and minerals, plus water",
      [
        "A balanced diet needs all nutrient groups.",
        "Identify missing nutrient groups.",
      ],
      dietTable,
    ),
    bq({
      key: "st5a-teeth-28",
      difficulty: "advanced",
      prompt: "Explain why each type of tooth has a different shape.",
      answer: mcq(
        [
          "So teeth look different; the shapes match their jobs: incisors cut, canines tear, molars grind",
          "All teeth do the same job",
          "Teeth shapes are random",
          "Only molars matter",
        ],
        0,
      ),
      finalAnswer:
        "Each tooth shape matches its job: incisors cut, canines tear, molars crush and grind",
      steps: [
        [
          "Different foods need different actions: cut, tear, grind.",
          "Identify the different jobs.",
          "M1",
        ],
        [
          "Each tooth shape is suited to its job.",
          "Link shape to function.",
          "A1",
        ],
      ],
      diagram: teethTable(false),
    }),
    q1(
      "st5a-teeth-29",
      "standard",
      "Why do children lose their milk teeth?",
      mcq(
        [
          "Because they eat too much sugar",
          "Because bigger adult teeth grow and push them out",
          "Because teeth fall out by themselves",
          "Because of germs only",
        ],
        1,
      ),
      "Because bigger adult teeth grow and push them out",
      [
        "Adult teeth replace milk teeth as the jaw grows.",
        "Relate tooth loss to growth.",
      ],
    ),
    bq({
      key: "st5a-teeth-30",
      difficulty: "advanced",
      prompt:
        "A friend says 'I only need ugali and meat to be healthy.' Explain why this is wrong and what should be added.",
      answer: mcq(
        [
          "It is wrong because the diet lacks vitamins, minerals, fibre and water; add vegetables, fruits and water",
          "It is correct",
          "Only sweets should be added",
          "Only soda should be added",
        ],
        0,
      ),
      finalAnswer:
        "The diet lacks vitamins, minerals, fibre and water; add vegetables, fruits and water",
      steps: [
        [
          "Ugali gives carbohydrates and meat gives protein only.",
          "What the diet already covers.",
          "M1",
        ],
        [
          "It lacks vitamins, minerals, fibre and water, so add vegetables, fruits and water.",
          "What is missing.",
          "A1",
        ],
      ],
      diagram: dietTable,
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const scitech5ExpandA: StrandSeed = {
  slug: "vertebrates-and-the-digestive-system",
  title: "Vertebrates and the Digestive System",
  subStrands: [
    {
      slug: "vertebrates",
      title: "Vertebrates",
      description:
        "Classify vertebrates into fish, amphibians, reptiles, birds and mammals, and describe the frog life cycle.",
      concepts: [fishAmphibianReptile, birdsMammals],
    },
    {
      slug: "human-digestion",
      title: "The Human Digestive System",
      description:
        "Name the parts of the digestive system, trace the path of food, and describe teeth and a balanced diet.",
      concepts: [digestiveParts, teethAndDiet],
    },
  ],
};
