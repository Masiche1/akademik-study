import { bq, flow, ring, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 2 Science and Technology — expansion strand B.
 * Strand: Science and Technology Around Us. Covers new topics not in the
 * base file or expand_a.ts: habitats of living things, life cycles,
 * properties of materials, uses of materials and simple tools, and
 * health and hygiene.
 * Question keys are prefixed "st2b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const habitatTable = table(
  ["Habitat", "Where it is", "Animals and plants that live there"],
  [
    ["Forest", "Tall trees, cool and shady", "Monkeys, birds, mushrooms, ferns"],
    ["Savannah", "Open grassland with scattered trees", "Lions, zebras, giraffes, acacia"],
    ["Pond or river", "Water with plants around", "Frogs, fish, hippos, water lilies"],
    ["Desert", "Very dry, sandy land", "Camels, dry bushes, cacti"],
    ["Farm", "Land people plant and keep animals", "Cows, chickens, maize, sukuma wiki"],
  ],
  "Habitats of living things",
);

const butterflyFlow = ring(
  "Life cycle of a butterfly",
  [
    ["Egg", "A female butterfly lays tiny eggs on a leaf."],
    ["Caterpillar", "The egg hatches into a caterpillar that eats leaves."],
    ["Chrysalis", "The caterpillar forms a chrysalis and rests inside."],
    ["Butterfly", "A beautiful butterfly comes out and flies away."],
  ],
  { caption: "A butterfly changes form four times before it can fly." },
);

const materialsTable = table(
  ["Material", "Property", "We use it to make"],
  [
    ["Wood", "Hard and strong", "Tables, chairs, houses, firewood"],
    ["Plastic", "Light and does not rot", "Bottles, buckets, toys, basins"],
    ["Cloth", "Soft and can be folded", "Clothes, sacks, curtains"],
    ["Metal", "Hard and shiny", "Pots, knives, nails, bicycle frames"],
    ["Glass", "Hard, clear and breaks easily", "Windows, bottles, mirrors"],
    ["Paper", "Thin and light", "Books, exercise books, envelopes"],
  ],
  "Common materials and their properties",
);

const hygieneFlow = flow(
  "Washing hands properly",
  [
    ["Wet hands", "Wet your hands with clean running water."],
    ["Use soap", "Rub soap all over your hands for a while."],
    ["Scrub well", "Scrub palms, backs, fingers and under nails."],
    ["Rinse and dry", "Rinse with clean water and dry with a clean towel."],
  ],
  { caption: "Wash hands before eating and after using the toilet." },
);

/* ------------------------------------------------------------------ */
/* 1. Habitats of living things                                       */
/* ------------------------------------------------------------------ */

const habitats = makeConcept({
  slug: "g2-habitats",
  title: "Where living things live: habitats",
  summary:
    "Name habitats such as forest, savannah, pond, desert and farm, and say which animals and plants live in each.",
  lesson: {
    objectives: [
      "Define a habitat as the home of a living thing",
      "Name habitats: forest, savannah, pond, desert and farm",
      "Say which animals and plants live in each habitat",
    ],
    explanation: [
      "A habitat is the place where a living thing lives. Every living thing has a habitat that gives it food, water, air and shelter. A habitat can be a forest, a savannah, a pond, a desert or even a farm. The habitat must suit the living thing; a fish cannot live in a dry desert, and a camel cannot live in a deep pond.",
      "In a forest, tall trees give shade and many animals live among the trees, like monkeys and birds. In the savannah, there is open grassland with a few trees, where zebras and giraffes graze. In a pond or river, frogs, fish and hippos live in or near the water. In a desert, it is very dry and only special plants and animals like camels can survive. On a farm, people grow crops like maize and keep animals like cows and chickens.",
      "If a habitat is destroyed, the living things that live there suffer. Cutting down forests destroys the homes of monkeys and birds. Drying up a river leaves frogs and fish without water. This is why we must protect habitats by not cutting down trees carelessly, not littering in rivers, and not hunting animals.",
    ],
    keyFacts: [
      {
        title: "Habitat",
        statement:
          "A habitat is the place where a living thing lives and finds its needs.",
      },
      {
        title: "Kenyan habitats",
        statement:
          "Forests, savannahs, ponds and rivers, deserts and farms are all habitats.",
      },
      {
        title: "Protection",
        statement:
          "Destroying a habitat harms the plants and animals that live there.",
      },
    ],
    workedExample: {
      problem:
        "A frog is found sitting on a lily pad in a pond. What is its habitat and why?",
      steps: [
        "The frog lives in or near water.",
        "It finds food, air and shelter there.",
        "So the pond is its habitat.",
      ],
      answer: "The pond is the frog's habitat because it needs water to live.",
    },
    commonMistakes: [
      "Thinking any place is a habitat for any animal",
      "Forgetting that habitats give food, water, air and shelter",
      "Thinking habitats cannot be harmed",
    ],
    realLifeLink:
      "Kenya has many habitats: the Mau Forest, the Maasai Mara savannah, Lake Victoria and the rivers of the coast, and farms all over the country. National parks protect wild habitats.",
    diagrams: [habitatTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Habitat",
      statement:
        "A habitat is the place where a living thing lives and gets its food, water, air and shelter.",
    },
    {
      kind: "principle",
      title: "Suited habitats",
      statement:
        "Each living thing lives in a habitat that suits its needs; a fish needs water, a camel needs a dry land.",
    },
  ],
  questions: [
    q1(
      "st2b-hab-01",
      "foundation",
      "What is a habitat?",
      mcq(
        [
          "A type of food",
          "The place where a living thing lives",
          "A kind of weather",
          "A tool we use",
        ],
        1,
      ),
      "The place where a living thing lives",
      ["A habitat is a living thing's home.", "It gives food, water, air and shelter."],
    ),
    q1(
      "st2b-hab-02",
      "foundation",
      "Which of these is a habitat?",
      mcq(["A pencil", "A forest", "A book", "A shoe"], 1),
      "A forest",
      ["Forests are homes for many living things.", "They are habitats."],
    ),
    q1(
      "st2b-hab-03",
      "foundation",
      "Which animals live in a forest habitat?",
      mcq(["Lions only", "Monkeys and birds", "Cows only", "Fish only"], 1),
      "Monkeys and birds",
      ["Forests have tall trees and shade.", "Monkeys and birds live there."],
    ),
    q1(
      "st2b-hab-04",
      "foundation",
      "Which animals live in a pond or river habitat?",
      mcq(["Cows", "Fish and frogs", "Camels", "Zebras only"], 1),
      "Fish and frogs",
      ["Fish and frogs need water.", "They live in ponds and rivers."],
    ),
    q1(
      "st2b-hab-05",
      "foundation",
      "What kind of habitat is the Maasai Mara?",
      mcq(["Forest", "Savannah", "Pond", "Desert only"], 1),
      "Savannah",
      ["The Maasai Mara is open grassland.", "It is a savannah habitat."],
    ),
    q1(
      "st2b-hab-06",
      "foundation",
      "Which animal lives well in a desert habitat?",
      mcq(["Fish", "Camel", "Frog", "Hippo"], 1),
      "Camel",
      ["Deserts are very dry.", "Camels are suited to dry land."],
    ),
    q1(
      "st2b-hab-07",
      "foundation",
      "On a farm habitat, what do people grow?",
      mcq(["Only wild animals", "Crops like maize and vegetables", "Only fish", "Only trees"], 1),
      "Crops like maize and vegetables",
      ["Farms grow crops.", "People also keep animals there."],
    ),
    q1(
      "st2b-hab-08",
      "foundation",
      "A habitat gives living things which of these?",
      mcq(
        ["Toys and games",
        "Food, water, air and shelter",
        "Only money",
        "Television",
        ],
        1,
      ),
      "Food, water, air and shelter",
      ["A habitat must meet the needs of living things.", "These are the four needs."],
    ),
    q1(
      "st2b-hab-09",
      "foundation",
      "Which of these is NOT a habitat?",
      mcq(["Forest", "River", "Classroom", "Farm"], 2),
      "Classroom",
      ["A classroom is a building for learning.", "It is not a natural habitat."],
    ),
    q1(
      "st2b-hab-10",
      "foundation",
      "How many habitats are shown in the table?",
      mcq(["Three", "Four", "Five", "Seven"], 2),
      "Five",
      [
        "Forest, savannah, pond, desert and farm.",
        "Count the rows in the table.",
      ],
      habitatTable,
    ),
    q1(
      "st2b-hab-11",
      "foundation",
      "What lives in the savannah habitat?",
      mcq(["Only fish", "Zebras and giraffes", "Only frogs", "Only mushrooms"], 1),
      "Zebras and giraffes",
      ["The savannah has open grass.", "Zebras and giraffes graze there."],
    ),
    q1(
      "st2b-hab-12",
      "foundation",
      "Which habitat has tall trees that give shade?",
      mcq(["Desert", "Forest", "Pond", "Farm field only"], 1),
      "Forest",
      ["Forests have tall trees.", "They give shade to animals."],
    ),
    q1(
      "st2b-hab-13",
      "standard",
      "Match the habitat to its feature. A desert habitat is:",
      mcq(
        [
          "Very wet and full of fish",
          "Very dry and sandy",
          "Full of tall trees",
          "Full of open grass only",
        ],
        1,
      ),
      "Very dry and sandy",
      ["Deserts get very little rain.", "They have sandy, dry land."],
    ),
    q1(
      "st2b-hab-14",
      "standard",
      "Why can a fish not live in a dry desert?",
      mcq(
        [
          "Fish are too big",
          "Fish need water, and a desert has almost none",
          "Fish dislike sand only",
          "Fish can live anywhere",
        ],
        1,
      ),
      "Fish need water which a desert lacks",
      [
        "Fish must live in water.",
        "A desert has almost no water.",
      ],
    ),
    q1(
      "st2b-hab-15",
      "standard",
      "If people cut down all the trees in a forest, what happens to the animals there?",
      mcq(
        [
          "They move to another habitat or suffer",
          "Nothing happens",
          "They grow faster",
          "They turn into farm animals",
        ],
        0,
      ),
      "They move away or suffer",
      [
        "Trees give food and shelter in a forest.",
        "Losing the habitat harms the animals.",
      ],
    ),
    q1(
      "st2b-hab-16",
      "standard",
      "Look at the habitat table. Which habitat gives water for fish to live in?",
      mcq(["Forest", "Savannah", "Pond or river", "Desert"], 2),
      "Pond or river",
      [
        "Fish need water to live.",
        "Match the habitat to the animal.",
      ],
      habitatTable,
    ),
    q1(
      "st2b-hab-17",
      "standard",
      "Why is a farm called a habitat?",
      mcq(
        [
          "Because it has buildings only",
          "Because crops and farm animals find their needs there",
          "Because it is very dry",
          "Because no living things live there",
        ],
        1,
      ),
      "Crops and farm animals find their needs there",
      [
        "A farm has soil, water and space.",
        "Plants and animals get what they need there.",
      ],
    ),
    q1(
      "st2b-hab-18",
      "standard",
      "Which pair lives in the same habitat?",
      mcq(
        ["Fish and camels", "Monkeys and birds", "Zebras and frogs", "Cows and hippos only"],
        1,
      ),
      "Monkeys and birds",
      [
        "Both live in forests.",
        "Check each pair's habitat.",
      ],
    ),
    q1(
      "st2b-hab-19",
      "standard",
      "What should we do to protect a habitat like a forest?",
      mcq(
        [
          "Cut down all the trees",
          "Avoid cutting trees carelessly and protect animals",
          "Throw rubbish into rivers",
          "Hunt all the animals",
        ],
        1,
      ),
      "Protect trees and animals",
      ["Habitats give living things their needs.", "We must keep them safe."],
    ),
    bq({
      key: "st2b-hab-20",
      difficulty: "standard",
      prompt: "Name two habitats and one animal or plant that lives in each.",
      answer: text([
        "forest monkey",
        "river fish",
        "savannah zebra",
        "pond frog",
        "farm cow",
        "desert camel",
        "forest bird",
      ]),
      finalAnswer: "e.g. Forest — monkeys; river — fish",
      steps: [
        ["Name a habitat", "Forest, river, savannah, pond, desert, farm.", "M1"],
        ["Name a correct inhabitant", "An animal or plant of that habitat.", "A1"],
        ["Give a second habitat with an inhabitant", "Any correct pair.", "A1"],
      ],
      notes: ["Award one mark per correctly paired habitat and inhabitant, maximum two pairs."],
    }),
    bq({
      key: "st2b-hab-21",
      difficulty: "standard",
      prompt:
        "Explain why a habitat must give a living thing its four needs.",
      answer: text([
        "food water air shelter",
        "habitat home needs",
        "living things survive",
        "without needs die",
      ]),
      finalAnswer: "e.g. A habitat gives food, water, air and shelter so the living thing can survive",
      steps: [
        ["List the four needs", "Food, water, air and shelter.", "M1"],
        ["Link them to survival", "Living things need all four to live.", "A1"],
      ],
      notes: ["Accept any answer naming the four needs and their role."],
    }),
    q1(
      "st2b-hab-22",
      "advanced",
      "A river near a town is being filled with plastic bottles. Which living things are most harmed and why?",
      mcq(
        [
          "Cows in the savannah",
          "Fish and frogs that live in the water",
          "Camels in the desert",
          "No animals are harmed",
        ],
        1,
      ),
      "Fish and frogs in the water",
      [
        "Fish and frogs live in rivers.",
        "Pollution spoils their habitat.",
      ],
    ),
    q1(
      "st2b-hab-23",
      "advanced",
      "Why do different habitats have different animals?",
      mcq(
        [
          "Animals choose randomly",
          "Each animal is suited to the food, water and shelter its habitat offers",
          "All animals are the same",
          "Habitats do not matter",
        ],
        1,
      ),
      "Animals are suited to their habitat's offers",
      [
        "A fish needs water; a camel needs dry land.",
        "Habitats provide different needs.",
      ],
    ),
    q1(
      "st2b-hab-24",
      "advanced",
      "A hippo lives in Lake Victoria but cannot survive on land far from water. What does this tell us?",
      mcq(
        [
          "Hippos are weak animals",
          "The hippo's habitat must provide what it needs — water and food",
          "Hippos like to travel",
          "All animals can live anywhere",
        ],
        1,
      ),
      "Its habitat must suit its needs",
      [
        "Hippos need water to live.",
        "They cannot survive far from it.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Life cycles of animals                                           */
/* ------------------------------------------------------------------ */

const lifeCycles = makeConcept({
  slug: "g2-life-cycles",
  title: "How animals grow: life cycles",
  summary:
    "Describe the life cycle of a butterfly, a frog and a chicken, and explain how young animals grow into adults.",
  lesson: {
    objectives: [
      "Define a life cycle as the stages an animal goes through",
      "Describe the life cycle of a butterfly: egg, caterpillar, chrysalis, butterfly",
      "Describe how a frog and a chicken grow from young to adult",
    ],
    explanation: [
      "A life cycle is the stages an animal goes through from the time it is born or hatched until it grows into an adult and can have young of its own. Different animals have different life cycles. Some change a lot, like a butterfly that starts as an egg. Others grow bigger but look the same, like a chicken chick.",
      "A butterfly's life cycle has four stages. First, the female butterfly lays eggs on a leaf. The egg hatches into a caterpillar, which eats leaves and grows. Then the caterpillar forms a chrysalis, where it rests and changes. Finally a butterfly comes out and can fly. The butterfly lays eggs and the cycle starts again.",
      "A frog starts as an egg laid in water. It hatches into a tadpole with a tail and no legs. The tadpole grows legs and loses its tail, becoming a froglet, then an adult frog. A chicken starts as an egg. The egg hatches into a chick, which grows feathers and gets bigger until it is an adult hen or cock. Young animals need food, water, air and shelter just like adults.",
    ],
    keyFacts: [
      {
        title: "Life cycle",
        statement:
          "A life cycle is the stages an animal goes through from young to adult.",
      },
      {
        title: "Butterfly stages",
        statement:
          "Egg, caterpillar, chrysalis, butterfly — four stages.",
      },
      {
        title: "Frog and chicken",
        statement:
          "A frog grows egg, tadpole, froglet, adult. A chicken grows egg, chick, adult.",
      },
    ],
    workedExample: {
      problem: "A caterpillar is found inside a hard case on a branch. What stage of the butterfly life cycle is this?",
      steps: [
        "The caterpillar has formed a case.",
        "Inside the case it changes into a butterfly.",
        "This stage is called the chrysalis.",
      ],
      answer: "It is the chrysalis stage.",
    },
    commonMistakes: [
      "Thinking a caterpillar is a different animal from a butterfly",
      "Thinking a tadpole has legs from the start",
      "Thinking a chick is born live like a puppy",
    ],
    realLifeLink:
      "In Kenya, chickens lay eggs that hatch into chicks, and butterflies are seen in gardens and farms. Watching a frog change from tadpole to frog shows how living things grow and change.",
    diagrams: [butterflyFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Life cycle",
      statement:
        "A life cycle is the series of stages an animal passes through from birth or hatching to becoming an adult.",
    },
    {
      kind: "principle",
      title: "Change of form",
      statement:
        "Some animals change their bodies a lot during the life cycle, like the caterpillar becoming a butterfly.",
    },
  ],
  questions: [
    q1(
      "st2b-life-01",
      "foundation",
      "What is a life cycle?",
      mcq(
        [
          "A type of food",
          "The stages an animal goes through as it grows",
          "A bicycle wheel",
          "A school timetable",
        ],
        1,
      ),
      "The stages an animal goes through as it grows",
      ["A life cycle shows growth stages.", "From young to adult."],
    ),
    q1(
      "st2b-life-02",
      "foundation",
      "How many stages does a butterfly's life cycle have?",
      mcq(["Two", "Three", "Four", "Seven"], 2),
      "Four",
      ["Egg, caterpillar, chrysalis, butterfly.", "Count the four stages."],
    ),
    q1(
      "st2b-life-03",
      "foundation",
      "What hatches from a butterfly egg?",
      mcq(["A butterfly", "A caterpillar", "A chrysalis", "A bee"], 1),
      "A caterpillar",
      ["The egg hatches into a caterpillar.", "It eats leaves and grows."],
    ),
    q1(
      "st2b-life-04",
      "foundation",
      "What does a caterpillar turn into inside the chrysalis?",
      mcq(["Another caterpillar", "A butterfly", "A beetle", "A frog"], 1),
      "A butterfly",
      ["Inside the chrysalis it changes.", "A butterfly comes out."],
    ),
    q1(
      "st2b-life-05",
      "foundation",
      "A frog starts its life as what?",
      mcq(["A tadpole", "An egg in water", "A froglet", "An adult"], 1),
      "An egg in water",
      ["Frogs lay eggs in water.", "The egg hatches into a tadpole."],
    ),
    q1(
      "st2b-life-06",
      "foundation",
      "What is a tadpole?",
      mcq(
        [
          "A young frog with a tail and no legs",
          "An adult frog",
          "A type of fish food",
          "A baby chicken",
        ],
        0,
      ),
      "A young frog with a tail and no legs",
      ["A tadpole grows legs later.", "It lives in water first."],
    ),
    q1(
      "st2b-life-07",
      "foundation",
      "What hatches from a chicken egg?",
      mcq(["A duckling", "A chick", "A hen", "A frog"], 1),
      "A chick",
      ["A chick hatches from the egg.", "It grows into a hen or cock."],
    ),
    q1(
      "st2b-life-08",
      "foundation",
      "Which stage comes after the egg in a butterfly's life?",
      mcq(["Chrysalis", "Caterpillar", "Butterfly", "Flower"], 1),
      "Caterpillar",
      ["The egg hatches into a caterpillar.", "It is the second stage."],
    ),
    q1(
      "st2b-life-09",
      "foundation",
      "Why is the chrysalis stage important for a butterfly?",
      mcq(
        [
          "It is where the caterpillar rests and changes into a butterfly",
          "It is where the butterfly lays eggs",
          "It is a kind of food",
          "It has no importance",
        ],
        0,
      ),
      "Where it rests and changes",
      ["The chrysalis protects the changing insect.", "A butterfly emerges from it."],
    ),
    q1(
      "st2b-life-10",
      "foundation",
      "Which animal's life cycle HAS a chrysalis stage?",
      mcq(["Frog", "Chicken", "Butterfly", "All animals"], 2),
      "Butterfly",
      ["Only the butterfly has a chrysalis.", "Frogs and chickens do not."],
    ),
    q1(
      "st2b-life-11",
      "foundation",
      "What does an adult butterfly do to continue its life cycle?",
      mcq(["Eat only", "Lay eggs", "Build nests", "Dig holes"], 1),
      "Lay eggs",
      ["The butterfly lays eggs on leaves.", "The cycle starts again."],
    ),
    q1(
      "st2b-life-12",
      "foundation",
      "How does a tadpole breathe and live at first?",
      mcq(
        ["It lives on land",
        "It lives in water with gills",
        "It flies",
        "It lives in a nest",
        ],
        1,
      ),
      "It lives in water",
      ["Young frogs need water.", "They breathe with gills first."],
    ),
    q1(
      "st2b-life-13",
      "standard",
      "Put the butterfly life cycle in order: butterfly, egg, chrysalis, caterpillar.",
      mcq(
        [
          "Egg, caterpillar, chrysalis, butterfly",
          "Butterfly, egg, caterpillar, chrysalis",
          "Caterpillar, egg, butterfly, chrysalis",
          "Chrysalis, butterfly, egg, caterpillar",
        ],
        0,
      ),
      "Egg, caterpillar, chrysalis, butterfly",
      ["The egg comes first.", "Then caterpillar, chrysalis, butterfly."],
    ),
    q1(
      "st2b-life-14",
      "standard",
      "What changes most between the tadpole and the adult frog?",
      mcq(
        [
          "Nothing changes",
          "The tadpole loses its tail and grows legs",
          "The frog grows wings",
          "The tadpole becomes a fish",
        ],
        1,
      ),
      "Loses tail and grows legs",
      ["A tadpole has no legs and a tail.", "An adult frog has legs and no tail."],
    ),
    q1(
      "st2b-life-15",
      "standard",
      "A chick is kept without food or warmth. What will most likely happen?",
      mcq(
        [
          "It will grow into an adult faster",
          "It will become weak or may die",
          "It will turn into a butterfly",
          "Nothing will happen",
        ],
        1,
      ),
      "It will become weak or may die",
      ["Young animals need food, water, air and warmth.", "Without them they cannot grow."],
    ),
    q1(
      "st2b-life-16",
      "standard",
      "Look at the butterfly flow chart. Which stage comes after the caterpillar?",
      mcq(["Egg", "Chrysalis", "Butterfly", "Leaf"], 1),
      "Chrysalis",
      [
        "The caterpillar forms a chrysalis.",
        "Match the stage to the flow.",
      ],
      butterflyFlow,
    ),
    q1(
      "st2b-life-17",
      "standard",
      "Why do we call the young of a chicken a 'chick'?",
      mcq(
        [
          "Because it is very old",
          "Because it has just hatched from an egg",
          "Because it cannot walk",
          "Because it is a frog",
        ],
        1,
      ),
      "Because it has just hatched",
      ["A chick is a young chicken.", "It hatches from an egg."],
    ),
    q1(
      "st2b-life-18",
      "standard",
      "Which pair shows a correct life cycle order?",
      mcq(
        [
          "Frog: tadpole, egg, adult",
          "Frog: egg, tadpole, froglet, adult",
          "Chicken: chick, egg, adult",
          "Butterfly: butterfly, chrysalis, caterpillar, egg",
        ],
        1,
      ),
      "Frog: egg, tadpole, froglet, adult",
      ["Frogs start as eggs in water.", "Then tadpole, then adult."],
    ),
    q1(
      "st2b-life-19",
      "standard",
      "What do caterpillars eat while they grow?",
      mcq(["Meat", "Leaves", "Fish", "Seeds only"], 1),
      "Leaves",
      ["Caterpillars eat leaves.", "This helps them grow big."],
    ),
    bq({
      key: "st2b-life-20",
      difficulty: "standard",
      prompt: "List the four stages of a butterfly's life cycle in order.",
      answer: text([
        "egg caterpillar chrysalis butterfly",
        "egg larva pupa butterfly",
        "caterpillar egg chrysalis butterfly",
      ]),
      finalAnswer: "Egg, caterpillar, chrysalis, butterfly",
      steps: [
        ["Start with the egg", "The female butterfly lays eggs.", "M1"],
        ["Caterpillar then chrysalis", "Correct order of growth.", "A1"],
        ["End with butterfly", "The adult butterfly flies.", "A1"],
      ],
      notes: ["Accept any correct ordered list of the four stages."],
    }),
    bq({
      key: "st2b-life-21",
      difficulty: "standard",
      prompt:
        "Name two animals and say what their young are called.",
      answer: text([
        "chicken chick",
        "frog tadpole",
        "butterfly caterpillar",
        "dog puppy",
        "cat kitten",
        "cow calf",
      ]),
      finalAnswer: "e.g. Chicken — chick; frog — tadpole",
      steps: [
        ["Name an animal and its young", "Chicken-chick, frog-tadpole, butterfly-caterpillar.", "M1"],
        ["Give a second correct pair", "Any correct pair.", "A1"],
      ],
      notes: ["Accept any correct animal-young pair."],
    }),
    q1(
      "st2b-life-22",
      "advanced",
      "A student says 'a caterpillar and a butterfly are different animals.' Is this correct? Explain.",
      mcq(
        [
          "Yes, they are completely different animals",
          "No, they are the same animal at different life cycle stages",
          "Yes, the caterpillar is a worm",
          "No, caterpillars are plants",
        ],
        1,
      ),
      "Same animal, different stages",
      [
        "The caterpillar becomes the butterfly.",
        "They are stages of one life cycle.",
      ],
    ),
    q1(
      "st2b-life-23",
      "advanced",
      "Why must a frog lay its eggs in water?",
      mcq(
        [
          "Because eggs taste better in water",
          "Because the tadpoles need water to breathe and grow",
          "Because frogs cannot swim",
          "Eggs do not need water",
        ],
        1,
      ),
      "Tadpoles need water to live",
      ["Tadpoles breathe with gills in water.", "They need water to grow."],
    ),
    q1(
      "st2b-life-24",
      "advanced",
      "A hen and a chick are both seen in a yard. Which one will lay eggs in future?",
      mcq(
        [
          "The chick",
          "The adult hen",
          "Both will lay eggs tomorrow",
          "Neither",
        ],
        1,
      ),
      "The adult hen",
      [
        "Only adult animals can have young.",
        "The chick must grow first.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Materials and their properties                                  */
/* ------------------------------------------------------------------ */

const materials = makeConcept({
  slug: "g2-materials",
  title: "Materials and their properties",
  summary:
    "Name common materials like wood, plastic, cloth, metal, glass and paper, and describe their properties.",
  lesson: {
    objectives: [
      "Define a material as what objects are made of",
      "Name common materials: wood, plastic, cloth, metal, glass, paper",
      "Describe properties such as hard, soft, rough, smooth, light and strong",
    ],
    explanation: [
      "A material is what a thing is made of. The chair you sit on may be made of wood, your bottle of plastic, your shirt of cloth, and your exercise book of paper. We choose materials because of their properties — how they feel and what they can do. Some materials are hard, like wood and metal. Some are soft, like cloth and sponge. Some are smooth, like glass, and some are rough, like sandpaper.",
      "Wood is hard and strong, so we use it for tables, chairs and houses. Plastic is light and does not rot, so we use it for buckets, bottles and toys. Cloth is soft and folds easily, so we use it for clothes and sacks. Metal is hard and shiny, so we use it for pots, knives and bicycle frames. Glass is hard, clear and breaks easily, so we use it for windows and bottles. Paper is thin and light, so we use it for books and letters.",
      "Some materials absorb water, like cloth and paper, while others do not, like plastic and metal. Some materials float, like wood and plastic, while some sink, like metal and glass. Knowing the properties of materials helps us choose the right material for a job — we would not make a raincoat from paper, and we would not make a window from cloth.",
    ],
    keyFacts: [
      {
        title: "Material",
        statement:
          "A material is what an object is made of, like wood, plastic or cloth.",
      },
      {
        title: "Properties",
        statement:
          "Properties are how a material feels and behaves: hard, soft, rough, smooth, light, strong.",
      },
      {
        title: "Right material for the job",
        statement:
          "We choose materials by their properties — raincoats need waterproof cloth, not paper.",
      },
    ],
    workedExample: {
      problem: "Why is a raincoat made of plastic or treated cloth and not of paper?",
      steps: [
        "Paper absorbs water and tears easily.",
        "A raincoat must keep rain out.",
        "Plastic and treated cloth do not let water through.",
      ],
      answer: "Paper would get soaked and tear; plastic or treated cloth keeps rain out.",
    },
    commonMistakes: [
      "Thinking all materials are hard",
      "Thinking a material's name and its property are the same thing",
      "Choosing a material without thinking about what it will do",
    ],
    realLifeLink:
      "In Kenya we build houses from wood, mud and iron sheets; we carry water in plastic jerricans; we wear cotton clothes; and we write in exercise books made of paper. Every object around us is made of a material chosen for its properties.",
    diagrams: [materialsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Material",
      statement:
        "A material is a substance that objects are made of, such as wood, plastic, cloth, metal, glass or paper.",
    },
    {
      kind: "property",
      title: "Properties",
      statement:
        "Properties describe how a material feels and behaves: hard, soft, rough, smooth, light, strong, absorbent or waterproof.",
    },
  ],
  questions: [
    q1(
      "st2b-mat-01",
      "foundation",
      "What is a material?",
      mcq(
        [
          "A kind of food",
          "What an object is made of",
          "A type of weather",
          "A school subject",
        ],
        1,
      ),
      "What an object is made of",
      ["A material is the substance things are made of.", "Wood, plastic and cloth are materials."],
    ),
    q1(
      "st2b-mat-02",
      "foundation",
      "Which material is a chair usually made of?",
      mcq(["Cloth", "Wood", "Paper", "Glass"], 1),
      "Wood",
      ["Chairs are usually made of wood.", "Wood is hard and strong."],
    ),
    q1(
      "st2b-mat-03",
      "foundation",
      "Which material do we use to make a shirt?",
      mcq(["Metal", "Glass", "Cloth", "Stone"], 2),
      "Cloth",
      ["Shirts are made of cloth.", "Cloth is soft and comfortable."],
    ),
    q1(
      "st2b-mat-04",
      "foundation",
      "Which material is hard, clear and breaks easily?",
      mcq(["Wood", "Plastic", "Glass", "Cloth"], 2),
      "Glass",
      ["Glass is clear and brittle.", "It breaks easily when dropped."],
    ),
    q1(
      "st2b-mat-05",
      "foundation",
      "What property does plastic have that makes it good for buckets?",
      mcq(
        [
          "It is very heavy",
          "It does not let water through and does not rot",
          "It breaks easily",
          "It is soft like cloth",
        ],
        1,
      ),
      "Waterproof and does not rot",
      ["Buckets must hold water.", "Plastic is waterproof."],
    ),
    q1(
      "st2b-mat-06",
      "foundation",
      "Which material is thin and light, used for books?",
      mcq(["Metal", "Wood", "Paper", "Glass"], 2),
      "Paper",
      ["Exercise books are made of paper.", "Paper is thin and light."],
    ),
    q1(
      "st2b-mat-07",
      "foundation",
      "Metal is used to make which of these?",
      mcq(["Clothes", "Pots and knives", "Books", "Sacks"], 1),
      "Pots and knives",
      ["Metal is hard and strong.", "It is used for cooking tools."],
    ),
    q1(
      "st2b-mat-08",
      "foundation",
      "Which of these is a property of cloth?",
      mcq(
        ["Hard and shiny",
        "Soft and folds easily",
        "Clear like glass",
        "Very heavy",
        ],
        1,
      ),
      "Soft and folds easily",
      ["Cloth is soft.", "It can be folded and sewn."],
    ),
    q1(
      "st2b-mat-09",
      "foundation",
      "Why do we use wood to build houses?",
      mcq(
        [
          "Because wood is soft",
          "Because wood is hard and strong",
          "Because wood is clear",
          "Because wood floats only",
        ],
        1,
      ),
      "Wood is hard and strong",
      ["Houses need strong material.", "Wood is hard and strong."],
    ),
    q1(
      "st2b-mat-10",
      "foundation",
      "Which material would soak up water like a sponge?",
      mcq(["Plastic", "Metal", "Cloth", "Glass"], 2),
      "Cloth",
      ["Cloth absorbs water.", "Plastic and metal do not."],
    ),
    q1(
      "st2b-mat-11",
      "foundation",
      "How many materials are listed in the table?",
      mcq(["Four", "Five", "Six", "Eight"], 2),
      "Six",
      [
        "Wood, plastic, cloth, metal, glass, paper.",
        "Count the rows.",
      ],
      materialsTable,
    ),
    q1(
      "st2b-mat-12",
      "foundation",
      "Which material is used for windows because it is clear?",
      mcq(["Wood", "Cloth", "Glass", "Paper"], 2),
      "Glass",
      ["Glass is clear.", "We can see through windows."],
    ),
    q1(
      "st2b-mat-13",
      "standard",
      "Match the property to the material. Which material is rough and used for scrubbing?",
      mcq(["Glass", "Sandpaper or rough cloth", "Plastic", "Paper"], 1),
      "Rough cloth or sandpaper",
      ["Scrubbing needs a rough surface.", "Smooth materials cannot scrub well."],
    ),
    q1(
      "st2b-mat-14",
      "standard",
      "Why is a jerrycan for carrying water made of plastic and not paper?",
      mcq(
        [
          "Because paper is stronger",
          "Because plastic does not absorb water or tear",
          "Because plastic is heavier",
          "Because paper is waterproof",
        ],
        1,
      ),
      "Plastic does not absorb water or tear",
      ["Paper soaks water and tears.", "Plastic keeps water in."],
    ),
    q1(
      "st2b-mat-15",
      "standard",
      "A spoon for stirring food must not melt in hot food. Which material is best?",
      mcq(["Wood", "Plastic", "Paper", "Cloth"], 0),
      "Wood",
      ["Wood does not melt easily.", "Plastic can melt with heat."],
    ),
    q1(
      "st2b-mat-16",
      "standard",
      "Look at the materials table. Which material is used to make a window?",
      mcq(["Wood", "Plastic", "Glass", "Paper"], 2),
      "Glass",
      [
        "Glass is clear and lets light in.",
        "Match the material to its use.",
      ],
      materialsTable,
    ),
    q1(
      "st2b-mat-17",
      "standard",
      "Which statement about materials is TRUE?",
      mcq(
        [
          "All materials are hard",
          "Different materials have different properties",
          "Materials have no uses",
          "Cloth is harder than metal",
        ],
        1,
      ),
      "Different materials have different properties",
      ["Wood is hard, cloth is soft.", "Each material is different."],
    ),
    q1(
      "st2b-mat-18",
      "standard",
      "Why should a raincoat NOT be made of paper?",
      mcq(
        [
          "Because paper is too strong",
          "Because paper absorbs water and tears easily",
          "Because paper is too clear",
          "Because paper is waterproof",
        ],
        1,
      ),
      "Paper absorbs water and tears",
      ["A raincoat must keep rain out.", "Paper cannot do that."],
    ),
    q1(
      "st2b-mat-19",
      "standard",
      "Which pair matches material to property correctly?",
      mcq(
        [
          "Wood — soft and folds",
          "Metal — hard and strong",
          "Cloth — clear like glass",
          "Paper — waterproof",
        ],
        1,
      ),
      "Metal — hard and strong",
      ["Metal is hard and strong.", "The other pairs are wrong."],
    ),
    bq({
      key: "st2b-mat-20",
      difficulty: "standard",
      prompt: "Name three materials and one property of each.",
      answer: text([
        "wood hard",
        "plastic light",
        "cloth soft",
        "metal strong",
        "glass clear",
        "paper thin",
      ]),
      finalAnswer: "e.g. Wood is hard; cloth is soft; glass is clear",
      steps: [
        ["Name a material", "Wood, plastic, cloth, metal, glass, paper.", "M1"],
        ["Give a correct property", "Hard, soft, light, clear, strong, etc.", "A1"],
        ["Give two more correct pairs", "Any three correct pairs.", "A1"],
      ],
      notes: ["Award one mark per correctly paired material and property, maximum three."],
    }),
    bq({
      key: "st2b-mat-21",
      difficulty: "standard",
      prompt:
        "Give two reasons why plastic is used to make buckets and jerrycans.",
      answer: text([
        "waterproof",
        "does not rot",
        "light",
        "strong",
        "cheap",
      ]),
      finalAnswer: "e.g. Plastic does not let water through and does not rot",
      steps: [
        ["Give one property of plastic", "Waterproof, light, does not rot.", "M1"],
        ["Link it to the use", "Buckets must hold water without leaking.", "A1"],
        ["Give a second reason", "Any other correct property.", "A1"],
      ],
      notes: ["Accept any two sensible properties of plastic."],
    }),
    q1(
      "st2b-mat-22",
      "advanced",
      "Why is it a bad idea to make a cooking pot from cloth?",
      mcq(
        [
          "Cloth is too strong",
          "Cloth would burn and cannot hold hot food or water well",
          "Cloth is too clear",
          "It is a good idea",
        ],
        1,
      ),
      "Cloth cannot hold hot food safely",
      [
        "A pot needs to be hard and heat-safe.",
        "Cloth would burn or leak.",
      ],
    ),
    q1(
      "st2b-mat-23",
      "advanced",
      "Two cups look the same but one is glass and one is plastic. How could you tell them apart safely?",
      mcq(
        [
          "By tasting them",
          "Glass is heavier, clearer and harder; plastic is lighter and bends",
          "They cannot be told apart",
          "By the colour only",
        ],
        1,
      ),
      "By weight, clarity and hardness",
      [
        "Glass is heavy, clear and rigid.",
        "Plastic is lighter and can bend.",
      ],
    ),
    q1(
      "st2b-mat-24",
      "advanced",
      "A builder wants a material for a roof that does not let rain through. Which property matters most?",
      mcq(
        [
          "Being soft",
          "Being waterproof",
          "Being clear",
          "Being light only",
        ],
        1,
      ),
      "Being waterproof",
      [
        "A roof must keep rain out.",
        "Waterproof materials are needed.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Uses of materials and simple tools                              */
/* ------------------------------------------------------------------ */

const toolsAndUses = makeConcept({
  slug: "g2-tools-and-uses",
  title: "Using materials and simple tools",
  summary:
    "Say how common objects like a wheelbarrow, knife, hoe and umbrella use materials and simple technology to do work.",
  lesson: {
    objectives: [
      "Explain how tools use materials to do work",
      "Give examples of simple tools: knife, hoe, wheelbarrow, umbrella, lever",
      "Say why we choose a tool or material for a particular job",
    ],
    explanation: [
      "Technology means using tools and materials to do work more easily. A tool is something we use to do a job, like a knife for cutting or a hoe for digging. Every tool is made of materials chosen for their properties. A knife has a metal blade because metal is hard and sharp, and a wooden handle because wood is comfortable to hold.",
      "A wheelbarrow has a wheel that lets us carry heavy loads with less effort — the wheel turns and reduces the work of pulling. An umbrella is made of waterproof cloth or plastic so rain does not reach us. A lever, like a see-saw or a crowbar, lets us lift heavy things by pushing on one end. Even a bottle opener is a simple tool that uses a lever to open a bottle cap.",
      "We choose tools and materials for jobs. To cut grass we use a panga with a sharp metal blade. To carry water we use a jerrycan made of waterproof plastic. To dig we use a hoe with a strong metal blade and a wooden handle. Using the right tool makes work easier, faster and safer. We must also use tools carefully and keep them clean and sharp.",
    ],
    keyFacts: [
      {
        title: "Technology",
        statement:
          "Technology is using tools and materials to do work more easily.",
      },
      {
        title: "Tools and materials",
        statement:
          "Tools are made of materials chosen for their properties — a knife needs a hard sharp blade.",
      },
      {
        title: "Simple machines",
        statement:
          "Wheels, levers and slopes make work easier.",
      },
    ],
    workedExample: {
      problem: "Why does a wheelbarrow have a wheel?",
      steps: [
        "A wheelbarrow carries heavy loads.",
        "The wheel turns so we push rather than drag.",
        "This makes carrying easier.",
      ],
      answer: "The wheel makes carrying heavy loads easier.",
    },
    commonMistakes: [
      "Thinking tools are only big machines",
      "Thinking any material can be used for any tool",
      "Using tools carelessly or for the wrong job",
    ],
    realLifeLink:
      "Kenyan farmers use hoes, pangas, wheelbarrows and sprayers. At home we use knives, spoons, umbrellas and locks. Even a jembe is a simple tool that has helped farmers for generations.",
    diagrams: [materialsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Tool",
      statement:
        "A tool is something we use to do a job, like a knife, hoe or wheelbarrow.",
    },
    {
      kind: "principle",
      title: "Right tool for the job",
      statement:
        "We choose a tool and its material based on the job — sharp metal for cutting, waterproof cloth for rain protection.",
    },
  ],
  questions: [
    q1(
      "st2b-tool-01",
      "foundation",
      "What is a tool?",
      mcq(
        [
          "A type of food",
          "Something we use to do a job",
          "A kind of animal",
          "A weather report",
        ],
        1,
      ),
      "Something we use to do a job",
      ["Tools help us do work.", "A knife and hoe are tools."],
    ),
    q1(
      "st2b-tool-02",
      "foundation",
      "Which of these is a tool?",
      mcq(["A mango", "A knife", "A cloud", "A river"], 1),
      "A knife",
      ["We use a knife to cut.", "It is a tool."],
    ),
    q1(
      "st2b-tool-03",
      "foundation",
      "What is technology?",
      mcq(
        [
          "Using tools and materials to do work more easily",
          "A kind of weather",
          "A school subject only",
          "A type of animal",
        ],
        0,
      ),
      "Using tools to do work easily",
      ["Technology helps us work.", "It uses tools and materials."],
    ),
    q1(
      "st2b-tool-04",
      "foundation",
      "A farmer uses which tool to dig the soil?",
      mcq(["A spoon", "A hoe", "A knife only", "An umbrella"], 1),
      "A hoe",
      ["A hoe is used for digging.", "It has a strong blade."],
    ),
    q1(
      "st2b-tool-05",
      "foundation",
      "What material is a knife blade made of?",
      mcq(["Wood", "Cloth", "Metal", "Paper"], 2),
      "Metal",
      ["Metal is hard and can be sharpened.", "It makes a good blade."],
    ),
    q1(
      "st2b-tool-06",
      "foundation",
      "Why does an umbrella have waterproof cloth or plastic?",
      mcq(
        [
          "To look nice only",
          "To keep rain from reaching us",
          "To make it heavy",
          "To absorb water",
        ],
        1,
      ),
      "To keep rain out",
      ["An umbrella must be waterproof.", "That is why it uses those materials."],
    ),
    q1(
      "st2b-tool-07",
      "foundation",
      "What does a wheelbarrow use to carry heavy loads?",
      mcq(["Only wheels", "A wheel that turns", "A handle only", "Nothing special"], 1),
      "A turning wheel",
      ["The wheel reduces effort.", "It lets us push instead of drag."],
    ),
    q1(
      "st2b-tool-08",
      "foundation",
      "Which tool do we use to cut grass or weeds?",
      mcq(["A hoe", "A panga", "A spoon", "An umbrella"], 1),
      "A panga",
      ["A panga has a sharp blade.", "It cuts grass well."],
    ),
    q1(
      "st2b-tool-09",
      "foundation",
      "Why is a knife handle made of wood or plastic?",
      mcq(
        [
          "Because metal is too expensive",
          "Because wood and plastic are comfortable to hold",
          "Because metal is soft",
          "Because handles must be sharp",
        ],
        1,
      ),
      "Comfortable to hold",
      ["Handles should not be hot or slippery.", "Wood and plastic are comfortable."],
    ),
    q1(
      "st2b-tool-10",
      "foundation",
      "What is a lever?",
      mcq(
        [
          "A kind of animal",
          "A simple tool that lifts heavy things by pushing one end",
          "A type of weather",
          "A plant part",
        ],
        1,
      ),
      "A tool that lifts by pushing",
      ["A see-saw is a lever.", "It makes lifting easier."],
    ),
    q1(
      "st2b-tool-11",
      "foundation",
      "Which simple machine helps a wheelbarrow move easily?",
      mcq(["A lever", "A wheel", "A slope only", "A pulley"], 1),
      "A wheel",
      ["The wheel turns and rolls.", "This makes moving easier."],
    ),
    q1(
      "st2b-tool-12",
      "foundation",
      "How many tools are mentioned in the lesson?",
      mcq(["Two", "Three", "Several", "None"], 2),
      "Several",
      [
        "Knife, hoe, wheelbarrow, umbrella, lever.",
        "Many tools are mentioned.",
      ],
    ),
    q1(
      "st2b-tool-13",
      "standard",
      "Why do we use a sharp metal blade for a panga instead of wood?",
      mcq(
        [
          "Wood is sharper",
          "Metal can be sharpened to cut grass and weeds",
          "Wood is too heavy",
          "Metal is softer",
        ],
        1,
      ),
      "Metal can be sharpened to cut",
      ["Cutting needs a sharp edge.", "Metal can hold a sharp edge."],
    ),
    q1(
      "st2b-tool-14",
      "standard",
      "A see-saw is an example of which simple machine?",
      mcq(["A wheel", "A lever", "A pulley", "A screw"], 1),
      "A lever",
      ["A see-saw lifts by pushing one end.", "It is a lever."],
    ),
    q1(
      "st2b-tool-15",
      "standard",
      "Why is it safer to carry water in a plastic jerrycan than a basket?",
      mcq(
        [
          "Plastic is always safer",
          "Plastic does not leak and is lighter to carry",
          "Baskets cannot carry water",
          "Plastic is heavier",
        ],
        1,
      ),
      "Plastic does not leak and is lighter",
      [
        "A jerrycan has a tight lid.",
        "It is designed for carrying water.",
      ],
    ),
    q1(
      "st2b-tool-16",
      "standard",
      "What material should a raincoat be made of and why?",
      mcq(
        [
          "Paper, because it is light",
          "Waterproof cloth or plastic, because it keeps rain out",
          "Wood, because it is strong",
          "Glass, because it is clear",
        ],
        1,
      ),
      "Waterproof cloth or plastic",
      ["A raincoat must keep rain out.", "Those materials are waterproof."],
    ),
    q1(
      "st2b-tool-17",
      "standard",
      "Which statement about tools is TRUE?",
      mcq(
        [
          "Tools make work harder",
          "Tools make work easier when used correctly",
          "Tools are only for farmers",
          "All tools are the same",
        ],
        1,
      ),
      "Tools make work easier",
      ["Tools are made to help us.", "They reduce effort."],
    ),
    q1(
      "st2b-tool-18",
      "standard",
      "Why should we keep tools like knives and pangas clean and sharp?",
      mcq(
        [
          "To make them look nice only",
          "Clean tools work better and sharp tools cut safely and easily",
          "Sharp tools are dangerous always",
          "Cleanliness does not matter",
        ],
        1,
      ),
      "Clean and sharp tools work better",
      ["A clean tool is hygienic.", "A sharp tool cuts without slipping."],
    ),
    q1(
      "st2b-tool-19",
      "standard",
      "A child wants to open a bottle cap. Which simple tool helps?",
      mcq(["A spoon", "A bottle opener or lever", "A cloth", "An umbrella"], 1),
      "A bottle opener or lever",
      ["A bottle opener uses a lever.", "It lifts the cap off."],
    ),
    bq({
      key: "st2b-tool-20",
      difficulty: "standard",
      prompt: "Name two tools and say what each is used for.",
      answer: text([
        "knife cut",
        "hoe dig",
        "panga cut grass",
        "wheelbarrow carry",
        "umbrella rain",
        "spoon eat",
      ]),
      finalAnswer: "e.g. A knife is used for cutting; a hoe is used for digging",
      steps: [
        ["Name a tool", "Knife, hoe, panga, wheelbarrow, umbrella.", "M1"],
        ["Say what it is used for", "Correct use.", "A1"],
        ["Give a second correct pair", "Any correct pair.", "A1"],
      ],
      notes: ["Award one mark per correctly paired tool and use, maximum two."],
    }),
    bq({
      key: "st2b-tool-21",
      difficulty: "standard",
      prompt:
        "Explain how a wheel makes work easier, using the wheelbarrow as an example.",
      answer: text([
        "wheel turns",
        "push instead of drag",
        "less effort",
        "carry heavy loads",
      ]),
      finalAnswer: "e.g. The wheel turns so we push rather than drag, making it easier to carry heavy loads",
      steps: [
        ["Describe what the wheel does", "It turns and rolls.", "M1"],
        ["Link to less effort", "Pushing is easier than dragging.", "A1"],
      ],
      notes: ["Accept any answer explaining reduced effort from the wheel."],
    }),
    q1(
      "st2b-tool-22",
      "advanced",
      "Why is a jembe or hoe better for digging than a spoon?",
      mcq(
        [
          "A spoon is sharper",
          "A hoe has a strong blade made for breaking soil",
          "A spoon is longer",
          "They are the same",
        ],
        1,
      ),
      "The hoe has a strong blade for soil",
      [
        "Digging needs a strong blade.",
        "A spoon is not made for soil.",
      ],
    ),
    q1(
      "st2b-tool-23",
      "advanced",
      "A lever like a crowbar can lift a heavy stone. Why does it work?",
      mcq(
        [
          "It makes the stone lighter",
          "Pushing on one end lifts the heavy load on the other end with less force",
          "It has wheels",
          "It is magic",
        ],
        1,
      ),
      "It multiplies our force",
      [
        "A lever reduces the effort needed.",
        "The stone is still heavy but easier to move.",
      ],
    ),
    q1(
      "st2b-tool-24",
      "advanced",
      "Which is the best reason to choose a tool before starting work?",
      mcq(
        [
          "Tools are pretty",
          "The right tool makes the job easier, faster and safer",
          "Tools are expensive",
          "Any tool works for any job",
        ],
        1,
      ),
      "Right tool makes work easier and safer",
      [
        "Each tool is designed for a job.",
        "Using the wrong tool can be dangerous.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Health and hygiene                                               */
/* ------------------------------------------------------------------ */

const health = makeConcept({
  slug: "g2-health-hygiene",
  title: "Staying healthy: hygiene and healthy habits",
  summary:
    "Name healthy habits like washing hands, eating balanced food, exercising, sleeping and keeping clean, and say why they matter.",
  lesson: {
    objectives: [
      "Define health as being free from sickness and strong",
      "Name healthy habits: washing hands, eating balanced food, exercising, sleeping, keeping clean",
      "Explain why hygiene prevents sickness",
    ],
    explanation: [
      "Health means being free from sickness and feeling strong. We stay healthy by practising good hygiene and healthy habits. Hygiene means keeping ourselves and our surroundings clean. Washing hands with soap before eating and after using the toilet stops germs from entering our bodies. We also wash our bodies, keep our clothes and home clean, and cover food to keep flies away.",
      "Healthy food gives our bodies energy and helps us grow. A balanced meal has foods from different groups: carbohydrates like ugali and rice for energy, proteins like beans, meat, eggs and milk for growth, and vitamins from fruits and vegetables to keep us well. We should drink clean water and avoid dirty water that carries germs.",
      "Exercise makes our bodies strong — running, playing and helping at home are all exercise. Sleep helps our bodies rest and grow, so children need enough sleep every night. Rest and play are also part of health. If we feel sick, we tell an adult so we can get medicine or see a doctor. Staying healthy means we can learn and play well.",
    ],
    keyFacts: [
      {
        title: "Health",
        statement:
          "Health is being free from sickness and feeling strong.",
      },
      {
        title: "Hygiene",
        statement:
          "Hygiene means keeping the body and surroundings clean to stop germs.",
      },
      {
        title: "Healthy habits",
        statement:
          "Wash hands, eat balanced food, exercise, sleep well and keep clean.",
      },
    ],
    workedExample: {
      problem: "Amina eats with unwashed hands after playing. What could happen?",
      steps: [
        "Unwashed hands may carry germs.",
        "Germs can enter the body through food.",
        "She could get a stomach upset or sickness.",
      ],
      answer: "She could get sick because germs on her hands entered her food.",
    },
    commonMistakes: [
      "Thinking health only means not being sick today",
      "Thinking handwashing is only needed when hands look dirty",
      "Thinking exercise is only for adults",
    ],
    realLifeLink:
      "In Kenya, schools teach handwashing with soap, homes boil or treat drinking water, and families eat a mix of ugali, vegetables, beans and fruit. Good hygiene prevents diseases like cholera and diarrhoea.",
    diagrams: [hygieneFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Health",
      statement:
        "Health is a state of being free from sickness and feeling strong in body and mind.",
    },
    {
      kind: "principle",
      title: "Hygiene prevents sickness",
      statement:
        "Washing hands, keeping clean and drinking clean water stop germs from causing disease.",
    },
  ],
  questions: [
    q1(
      "st2b-health-01",
      "foundation",
      "What does it mean to be healthy?",
      mcq(
        [
          "Being very rich",
          "Being free from sickness and feeling strong",
          "Being very tall",
          "Having many toys",
        ],
        1,
      ),
      "Free from sickness and strong",
      ["Health means no sickness.", "It also means feeling strong."],
    ),
    q1(
      "st2b-health-02",
      "foundation",
      "What is hygiene?",
      mcq(
        [
          "Eating only sweets",
          "Keeping the body and surroundings clean",
          "Sleeping all day",
          "Watching television",
        ],
        1,
      ),
      "Keeping body and surroundings clean",
      ["Hygiene means cleanliness.", "It stops germs."],
    ),
    q1(
      "st2b-health-03",
      "foundation",
      "When should we wash our hands with soap?",
      mcq(
        [
          "Only when they look dirty",
          "Before eating and after using the toilet",
          "Never",
          "Only on Sundays",
        ],
        1,
      ),
      "Before eating and after using the toilet",
      ["Germs are invisible.", "Soap kills germs on hands."],
    ),
    q1(
      "st2b-health-04",
      "foundation",
      "Why do we wash hands with soap?",
      mcq(
        [
          "To make them smell nice only",
          "Soap kills germs that cause sickness",
          "To make them soft",
          "It is not important",
        ],
        1,
      ),
      "Soap kills germs",
      ["Germs cause sickness.", "Soap removes them."],
    ),
    q1(
      "st2b-health-05",
      "foundation",
      "Which food group gives us energy, like ugali and rice?",
      mcq(
        ["Vitamins", "Carbohydrates", "Water only", "Salt only"],
        1,
      ),
      "Carbohydrates",
      ["Ugali and rice give energy.","They are carbohydrates."],
    ),
    q1(
      "st2b-health-06",
      "foundation",
      "Which foods help us grow strong, like beans, eggs and milk?",
      mcq(
        ["Sweets", "Proteins", "Soft drinks", "Biscuits only"],
        1,
      ),
      "Proteins",
      ["Proteins help growth.", "Beans, eggs and milk are proteins."],
    ),
    q1(
      "st2b-health-07",
      "foundation",
      "What should we drink to stay healthy?",
      mcq(
        ["Dirty water", "Clean water", "Soda only", "Milk only every time"],
        1,
      ),
      "Clean water",
      ["Dirty water carries germs.","Clean water keeps us healthy."],
    ),
    q1(
      "st2b-health-08",
      "foundation",
      "Why do children need enough sleep?",
      mcq(
        [
          "To grow tall only",
          "Sleep helps the body rest and grow",
          "Sleep is boring",
          "Children do not need sleep",
        ],
        1,
      ),
      "Sleep helps rest and growth",
      ["The body repairs itself in sleep.", "Children need more sleep."],
    ),
    q1(
      "st2b-health-09",
      "foundation",
      "Which activity is exercise?",
      mcq(
        ["Watching TV all day",
        "Running and playing",
        "Sleeping all day",
        "Sitting still",
        ],
        1,
      ),
      "Running and playing",
      ["Exercise makes the body strong.", "Running and playing are exercise."],
    ),
    q1(
      "st2b-health-10",
      "foundation",
      "What should we do if we feel sick?",
      mcq(
        ["Hide it and play",
        "Tell an adult so we can get help",
        "Eat only sweets",
        "Ignore it completely",
        ],
        1,
      ),
      "Tell an adult",
      ["Adults can get medicine or a doctor.", "Sickness needs care."],
    ),
    q1(
      "st2b-health-11",
      "foundation",
      "Which of these is a healthy habit?",
      mcq(
        ["Not washing hands",
        "Eating fruits and vegetables",
        "Drinking dirty water",
        "Playing in dirty water",
        ],
        1,
      ),
      "Eating fruits and vegetables",
      ["Fruits and vegetables give vitamins.", "They keep us healthy."],
    ),
    q1(
      "st2b-health-12",
      "foundation",
      "What does 'balanced meal' mean?",
      mcq(
        [
          "Eating only one type of food",
          "Eating different foods that give energy, growth and health",
          "Eating only sweets",
          "Skipping meals",
        ],
        1,
      ),
      "Eating different foods for different needs",
      ["A balanced meal has many food types.", "Each gives something different."],
    ),
    q1(
      "st2b-health-13",
      "standard",
      "Look at the handwashing flow chart. What do we use after wetting hands?",
      mcq(["Water only", "Soap", "Oil", "Nothing"], 1),
      "Soap",
      [
        "Soap kills germs.",
        "Match the step to the flow.",
      ],
      hygieneFlow,
    ),
    q1(
      "st2b-health-14",
      "standard",
      "Why do we cover food?",
      mcq(
        [
          "To make it look nice",
          "To keep flies and germs away from the food",
          "To make it cold",
          "To dry it faster",
        ],
        1,
      ),
      "To keep flies and germs away",
      ["Flies carry germs.", "Covering food keeps it clean."],
    ),
    q1(
      "st2b-health-15",
      "standard",
      "A child eats only sweets and biscuits every day. What is the problem?",
      mcq(
        [
          "There is no problem",
          "The child is not eating a balanced meal",
          "Sweets are the best food",
          "The child will grow faster",
        ],
        1,
      ),
      "Not a balanced meal",
      ["Sweets lack proteins and vitamins.", "The body needs different foods."],
    ),
    q1(
      "st2b-health-16",
      "standard",
      "Why is clean water important?",
      mcq(
        [
          "It tastes better only",
          "Dirty water carries germs that cause sickness",
          "Clean water is only for cooking",
          "Water does not matter",
        ],
        1,
      ),
      "Dirty water carries germs",
      ["Germs in dirty water cause disease.", "Clean water keeps us safe."],
    ),
    q1(
      "st2b-health-17",
      "standard",
      "Which of these is good hygiene at home?",
      mcq(
        [
          "Throwing rubbish on the floor",
          "Sweeping and keeping the house clean",
          "Letting dirty water stand everywhere",
          "Never washing dishes",
        ],
        1,
      ),
      "Sweeping and keeping the house clean",
      ["A clean home stops germs.", "Germs like dirt and rubbish."],
    ),
    q1(
      "st2b-health-18",
      "standard",
      "What do fruits and vegetables give our bodies?",
      mcq(
        [
          "Only energy",
          "Vitamins that keep us healthy",
          "Nothing useful",
          "Only sugar",
        ],
        1,
      ),
      "Vitamins",
      ["Fruits and vegetables have vitamins.", "Vitamins protect our bodies."],
    ),
    q1(
      "st2b-health-19",
      "standard",
      "Why should we play and exercise every day?",
      mcq(
        [
          "To get tired only",
          "Exercise makes our bodies strong and healthy",
          "Exercise is useless",
          "Only adults should exercise",
        ],
        1,
      ),
      "Exercise makes bodies strong",
      ["Exercise builds strong muscles and heart.", "It keeps us healthy."],
    ),
    bq({
      key: "st2b-health-20",
      difficulty: "standard",
      prompt: "Name three healthy habits and say why each one matters.",
      answer: text([
        "wash hands germs",
        "eat balanced food energy growth",
        "exercise strong",
        "sleep rest grow",
        "clean water sickness",
      ]),
      finalAnswer: "e.g. Washing hands stops germs; eating balanced food gives energy and growth; exercise makes us strong",
      steps: [
        ["Name a healthy habit", "Handwashing, balanced food, exercise, sleep.", "M1"],
        ["Say why it matters", "Correct reason.", "A1"],
        ["Give two more correct pairs", "Any three correct pairs.", "A1"],
      ],
      notes: ["Award one mark per correctly paired habit and reason, maximum three."],
    }),
    bq({
      key: "st2b-health-21",
      difficulty: "standard",
      prompt:
        "Describe the correct steps for washing hands with soap.",
      answer: text([
        "wet hands soap scrub rinse dry",
        "wet soap rinse dry",
        "soap water towel",
      ]),
      finalAnswer: "Wet hands, use soap, scrub well, rinse and dry",
      steps: [
        ["Wet hands with clean water", "Start with clean running water.", "M1"],
        ["Rub soap and scrub", "Scrub all parts of hands.", "A1"],
        ["Rinse and dry", "Finish with clean water and towel.", "A1"],
      ],
      notes: ["Accept any correct ordered description of handwashing."],
    }),
    q1(
      "st2b-health-22",
      "advanced",
      "Why is drinking water from a dirty stream risky even if it looks clear?",
      mcq(
        [
          "It is not risky",
          "Clear water can still carry germs that cause sickness",
          "Clear water is always safe",
          "Streams are always clean",
        ],
        1,
      ),
      "Clear water can still carry germs",
      ["Germs are invisible.", "Dirty-looking is not the only danger."],
    ),
    q1(
      "st2b-health-23",
      "advanced",
      "A class is planning a healthy lunch. Which menu is best?",
      mcq(
        [
          "Sweets and soda only",
          "Ugali, beans, sukuma wiki and a piece of fruit",
          "Only biscuits",
          "Chips and soda only",
        ],
        1,
      ),
      "Ugali, beans, vegetables and fruit",
      [
        "This meal has carbohydrates, protein and vitamins.",
        "It is balanced and healthy.",
      ],
    ),
    q1(
      "st2b-health-24",
      "advanced",
      "Why do doctors say 'prevention is better than cure'?",
      mcq(
        [
          "Because sickness is good",
          "Staying clean and healthy habits stop sickness before it starts",
          "Because doctors are lazy",
          "Prevention does not work",
        ],
        1,
      ),
      "Prevention stops sickness early",
      [
        "Hygiene prevents disease.",
        "It is easier to stay healthy than to get cured.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

export const scitech2ExpandB: StrandSeed = {
  slug: "science-tech-around-us",
  title: "Science and Technology Around Us",
  subStrands: [
    {
      slug: "living-things-around-us",
      title: "Living Things Around Us",
      description:
        "Habitats of living things and how animals grow through life cycles.",
      concepts: [habitats, lifeCycles],
    },
    {
      slug: "materials-and-technology",
      title: "Materials and Technology",
      description:
        "Properties of materials, and how tools and simple machines make work easier.",
      concepts: [materials, toolsAndUses],
    },
    {
      slug: "health-and-hygiene",
      title: "Health and Hygiene",
      description:
        "Healthy habits, hygiene and keeping the body clean and strong.",
      concepts: [health],
    },
  ],
};
