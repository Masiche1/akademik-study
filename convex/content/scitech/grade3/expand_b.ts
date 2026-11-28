import { bq, flow, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 3 Science and Technology — expansion strand B.
 * Covers new topics: habitats and ecosystems, food chains and food webs,
 * states of matter, weather and soil, and technology around us.
 * Question keys are prefixed "st3b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const habitatTable = table(
  ["Habitat", "Animals that live there", "Plants that live there"],
  [
    ["Forest", "Monkey, antelope, bird", "Trees, ferns, bushes"],
    ["Savanna (grassland)", "Zebra, giraffe, lion", "Grass, acacia trees"],
    ["Desert", "Camel, lizard, snake", "Cactus, dry grass"],
    ["Pond or river", "Fish, frog, duck", "Water lilies, algae"],
  ],
  "Different habitats and their living things",
);

const foodChainFlow = flow(
  "A simple food chain",
  [
    ["Sun", "Provides energy to all living things."],
    ["Grass (producer)", "Makes its own food using sunlight."],
    ["Grasshopper (consumer)", "Eats the grass."],
    ["Frog (consumer)", "Eats the grasshopper."],
    ["Snake (consumer)", "Eats the frog."],
    ["Decomposers", "Break down dead plants and animals into the soil."],
  ],
  { caption: "Energy moves along the chain from the sun to each living thing." },
);

const matterTable = table(
  ["State", "Examples", "Properties"],
  [
    ["Solid", "Ice, stone, wood, book", "Has a fixed shape and size"],
    ["Liquid", "Water, milk, juice, oil", "Flows and takes the container's shape"],
    ["Gas", "Air, steam, smoke", "Spreads out and fills any space"],
  ],
  "The three states of matter",
);

const weatherTable = table(
  ["Weather", "What it looks like", "Effect"],
  [
    ["Sunny", "Bright sun, clear sky", "Crops grow; water dries up"],
    ["Rainy", "Clouds and falling rain", "Plants grow; rivers rise"],
    ["Cloudy", "Grey sky covered in clouds", "Less sunlight"],
    ["Windy", "Air moving fast", "Dries clothes; moves clouds"],
    ["Drought", "No rain for a long time", "Crops dry up; animals suffer"],
  ],
  "Types of weather",
);

const techTable = table(
  ["Tool or invention", "What it is used for"],
  [
    ["Telephone / mobile phone", "Talking to people far away"],
    ["Radio", "Listening to news, music and announcements"],
    ["Television", "Watching programmes and news"],
    ["Computer / internet", "Learning, storing and sharing information"],
    ["Bicycle / vehicle", "Transporting people and goods"],
    ["Water pump / tractor", "Making farm work easier and faster"],
  ],
  "Technology around us",
);

/* ------------------------------------------------------------------ */
/* 1. Habitats and ecosystems                                         */
/* ------------------------------------------------------------------ */

const habitatsEcosystems = makeConcept({
  slug: "g3-habitats-ecosystems",
  title: "Habitats and ecosystems",
  summary:
    "Define a habitat and an ecosystem, and name habitats such as forest, savanna, desert and water.",
  lesson: {
    objectives: [
      "Define a habitat and an ecosystem",
      "Name different habitats and the living things found in them",
      "Explain how living things are suited to their habitat",
    ],
    explanation: [
      "A habitat is the natural home of an animal or plant — the place where it finds food, water, air and shelter. A forest, a pond, a desert and a Kenyan shamba are all habitats. Different habitats suit different living things.",
      "An ecosystem is a community of living things interacting with each other and with their non-living environment (soil, water, air, sunlight). The living things in an ecosystem are the plants, animals and tiny organisms; the non-living parts are soil, water, air and sunlight.",
      "Living things are suited to their habitat. A fish has fins and gills for water; a camel stores fat and can go long without water in the desert; a giraffe's long neck reaches leaves high in trees; a cactus stores water in its thick stem. If a habitat is destroyed, the living things that depend on it suffer or move away.",
    ],
    keyFacts: [
      {
        title: "Habitat",
        statement:
          "The natural home of a plant or animal where it finds food, water, air and shelter.",
      },
      {
        title: "Ecosystem",
        statement:
          "A community of living things interacting with each other and with their environment.",
      },
      {
        title: "Suitability",
        statement:
          "Living things are suited to their habitat — e.g. fish for water, camels for deserts, giraffes for trees.",
      },
    ],
    workedExample: {
      problem: "Why does a fish live in a pond and not on dry land?",
      steps: [
        "A fish needs water to breathe and move.",
        "A pond is its habitat — it has water, food and shelter.",
        "On land the fish would have no water to live in.",
      ],
      answer: "Because the pond is its habitat and a fish needs water to live.",
    },
    commonMistakes: [
      "Thinking a habitat is only for animals; plants have habitats too",
      "Thinking an ecosystem is only living things; it includes soil, water, air and sunlight",
      "Believing any animal can live anywhere; each is suited to its own habitat",
    ],
    realLifeLink:
      "In Kenya we have many habitats: forests like Kakamega, savannas like the Maasai Mara, deserts in the north, and ponds and rivers everywhere. Each has its own animals and plants.",
    diagrams: [habitatTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Habitat",
      statement:
        "The natural home of a plant or animal, providing food, water, air and shelter.",
    },
    {
      kind: "definition",
      title: "Ecosystem",
      statement:
        "A community of living things plus their non-living environment working together.",
    },
  ],
  questions: [
    q1(
      "st3b-hab-01",
      "foundation",
      "What is a habitat?",
      mcq(
        [
          "A type of food",
          "The natural home where a plant or animal lives",
          "A tool for farming",
          "A weather instrument",
        ],
        1,
      ),
      "The natural home where a plant or animal lives",
      ["A habitat provides food, water, air and shelter.", "It is where living things live."],
    ),
    q1(
      "st3b-hab-02",
      "foundation",
      "Which of these is a habitat?",
      mcq(["A shoe", "A forest", "A pencil", "A bucket"], 1),
      "A forest",
      ["A forest is a natural home for many plants and animals.", "The others are made objects."],
    ),
    q1(
      "st3b-hab-03",
      "foundation",
      "Which animal lives in water?",
      mcq(["A lion", "A fish", "A giraffe", "A camel"], 1),
      "A fish",
      ["Fish live in water such as ponds and rivers.", "Lions, giraffes and camels live on land."],
    ),
    q1(
      "st3b-hab-04",
      "foundation",
      "Which animal is suited to live in a desert?",
      mcq(["A fish", "A frog", "A camel", "A duck"], 2),
      "A camel",
      ["Camels can go long without water in dry places.", "Fish, frogs and ducks need lots of water."],
    ),
    q1(
      "st3b-hab-05",
      "foundation",
      "A giraffe's long neck helps it to...",
      mcq(
        ["Swim fast", "Reach leaves high in trees", "Dig holes", "See at night"],
        1,
      ),
      "Reach leaves high in trees",
      ["The long neck lets the giraffe feed on tall leaves.", "This suits it to forest and savanna habitats."],
    ),
    q1(
      "st3b-hab-06",
      "foundation",
      "A cactus stores water in its thick stem. Where does it live?",
      mcq(["In a pond", "In a desert", "In a forest", "In the sea"], 1),
      "In a desert",
      ["Deserts are dry, so the cactus stores water.", "Its spines also protect it from heat and animals."],
    ),
    q1(
      "st3b-hab-07",
      "foundation",
      "Which of these is NOT part of an ecosystem?",
      mcq(
        ["Plants", "Animals", "Soil and water", "A bicycle"],
        3,
      ),
      "A bicycle",
      ["An ecosystem has living things and their environment.", "A bicycle is a made object, not part of nature."],
    ),
    q1(
      "st3b-hab-08",
      "foundation",
      "What do plants in a habitat need to grow?",
      mcq(
        ["Only toys", "Sunlight, water and soil", "Only air", "Only stones"],
        1,
      ),
      "Sunlight, water and soil",
      ["Plants need sunlight, water, air and nutrients from soil.", "These are provided by the habitat."],
    ),
    q1(
      "st3b-hab-09",
      "foundation",
      "Feathers help a bird to...",
      mcq(["Dig tunnels", "Fly and stay warm", "Store water", "Grow roots"], 1),
      "Fly and stay warm",
      ["Feathers are light and strong for flying.", "They also trap warmth."],
    ),
    q1(
      "st3b-hab-10",
      "foundation",
      "Where do frogs usually live?",
      mcq(["In deserts", "Near ponds and rivers", "In trees only", "On dry sand"], 1),
      "Near ponds and rivers",
      ["Frogs need water to lay eggs and keep skin moist.", "Ponds and rivers are their habitat."],
    ),
    q1(
      "st3b-hab-11",
      "standard",
      "What is an ecosystem?",
      mcq(
        [
          "Only the animals in a place",
          "A community of living things and their non-living environment",
          "A kind of food",
          "A tool used by farmers",
        ],
        1,
      ),
      "Living things plus their environment",
      ["An ecosystem includes plants, animals and soil, water, air, sunlight.", "They all interact together."],
    ),
    q1(
      "st3b-hab-12",
      "standard",
      "Why do different animals live in different habitats?",
      mcq(
        [
          "Because they get bored",
          "Because each is suited to the food, water and shelter found there",
          "Because animals choose randomly",
          "Because habitats are made by people",
        ],
        1,
      ),
      "Each is suited to the food, water and shelter there",
      ["A fish needs water; a camel needs dry land.", "Each habitat meets the needs of its living things."],
    ),
    q1(
      "st3b-hab-13",
      "standard",
      "A fish is taken out of water onto dry land. What happens?",
      mcq(
        [
          "It lives happily",
          "It struggles and may die because it needs water to breathe",
          "It grows wings",
          "Nothing changes",
        ],
        1,
      ),
      "It struggles and may die",
      ["Fish breathe using gills in water.", "They cannot live long without water."],
    ),
    q1(
      "st3b-hab-14",
      "standard",
      "Which animal lives in the savanna grasslands of Kenya?",
      mcq(["A penguin", "A zebra", "A polar bear", "A seal"], 1),
      "A zebra",
      ["Zebras graze on the grasses of the savanna.", "Penguins, polar bears and seals live in cold places."],
    ),
    q1(
      "st3b-hab-15",
      "standard",
      "Which pair of living things share the same habitat — a pond?",
      mcq(
        ["Lion and giraffe", "Fish and water lily", "Camel and cactus", "Eagle and rabbit"],
        1,
      ),
      "Fish and water lily",
      ["Both live in or on pond water.", "The others live in different habitats."],
    ),
    q1(
      "st3b-hab-16",
      "standard",
      "Some frogs hide under leaves during the day and come out at night. Why might they do this?",
      mcq(
        [
          "To sleep in the sun",
          "To stay cool and avoid predators",
          "To catch fish",
          "Because they cannot see",
        ],
        1,
      ),
      "To stay cool and avoid predators",
      ["Night is cooler and fewer predators hunt.", "This behaviour helps the frog survive."],
    ),
    q1(
      "st3b-hab-17",
      "standard",
      "A farmer's shamba with maize, goats and soil is an example of...",
      mcq(["A desert", "An ecosystem", "A rock", "The sky"], 1),
      "An ecosystem",
      ["It has living things (plants, animals) and non-living parts (soil).", "They interact together."],
    ),
    q1(
      "st3b-hab-18",
      "standard",
      "Why do desert plants like the cactus have thick, water-storing stems?",
      mcq(
        [
          "To look nice",
          "To store water because rain is rare",
          "To attract birds",
          "To make shade for animals",
        ],
        1,
      ),
      "To store water because rain is rare",
      ["Deserts get very little rain.", "The stored water helps the plant survive."],
    ),
    q1(
      "st3b-hab-19",
      "standard",
      "Look at the table. Which habitat has fish, frogs and water lilies?",
      mcq(["Forest", "Desert", "Pond or river", "Savanna"], 2),
      "Pond or river",
      ["These living things need water.", "They are listed under the water habitat."],
      habitatTable,
    ),
    q1(
      "st3b-hab-20",
      "standard",
      "If all the trees in a forest are cut down, what happens to forest animals like monkeys?",
      mcq(
        [
          "Nothing changes",
          "They lose food and shelter and may die or move away",
          "They grow bigger",
          "They turn into birds",
        ],
        1,
      ),
      "They lose food and shelter",
      ["Trees provide food, shelter and homes for forest animals.", "Destroying the habitat harms the animals."],
    ),
    q1(
      "st3b-hab-21",
      "advanced",
      "Why can a fish not survive on dry land for long, even with food and water nearby?",
      mcq(
        [
          "Because fish are too heavy",
          "Because its gills can only take oxygen from water, and its body needs water",
          "Because fish cannot see on land",
          "Because land is too hot for all fish",
        ],
        1,
      ),
      "Its gills only work in water",
      ["Gills extract oxygen dissolved in water.", "On land the fish cannot breathe properly."],
    ),
    q1(
      "st3b-hab-22",
      "advanced",
      "A desert and a forest are both habitats. Which statement best compares them?",
      mcq(
        [
          "Both have the same plants and animals",
          "They have different plants and animals suited to different conditions",
          "Only the desert has living things",
          "Habitats do not affect living things",
        ],
        1,
      ),
      "They have different plants and animals suited to conditions",
      ["Deserts are dry; forests are wet and shady.", "Each habitat supports different life."],
    ),
    bq({
      key: "st3b-hab-23",
      difficulty: "standard",
      prompt: "Name two things a habitat provides to the plants and animals living in it.",
      answer: text([
        "food",
        "water",
        "shelter",
        "air",
        "protection",
        "sunlight",
        "space",
      ]),
      finalAnswer: "e.g. Food and shelter",
      steps: [
        ["Name one thing a habitat provides", "Food, water, air, shelter or protection.", "M1"],
        ["Name a second thing", "Any different correct provision.", "A1"],
      ],
      notes: ["Award one mark per correct provision, maximum two."],
    }),
    q1(
      "st3b-hab-24",
      "advanced",
      "Why is it important to protect habitats such as forests and rivers?",
      mcq(
        [
          "So we can build houses everywhere",
          "Because many plants and animals depend on them for food, water and shelter",
          "It is not important",
          "Only to catch animals",
        ],
        1,
      ),
      "Many plants and animals depend on them",
      ["Habitats support whole ecosystems.", "Destroying them harms the living things that live there."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Food chains and food webs                                        */
/* ------------------------------------------------------------------ */

const foodChainsWebs = makeConcept({
  slug: "g3-food-chains-webs",
  title: "Food chains and food webs",
  summary:
    "Describe a food chain, name producers, consumers and decomposers, and explain what a food web is.",
  lesson: {
    objectives: [
      "Define a food chain and identify producers, consumers and decomposers",
      "Put living things in the correct order in a food chain",
      "Explain why a food web is more stable than a single food chain",
    ],
    explanation: [
      "A food chain shows the order in which living things eat each other. It usually starts with the sun, which gives energy to plants. Plants are producers because they make their own food using sunlight, water and air. Animals that eat plants or other animals are consumers. Mushrooms, bacteria and worms are decomposers that break down dead plants and animals and return nutrients to the soil.",
      "In a food chain, arrows point from the food to the eater, showing the direction of energy flow: grass → grasshopper → frog → snake → hawk. If any link is removed, the whole chain is affected. If all the grass dies, the grasshopper has no food, then the frog and snake suffer too.",
      "In nature, food chains join together to make a food web. A rabbit may eat grass and leaves; a hawk may eat rabbit, mouse or lizard. Because each animal has several food sources, a food web is more stable — if one plant or animal disappears, the others can still find food.",
    ],
    keyFacts: [
      {
        title: "Food chain",
        statement:
          "A sequence showing who eats whom; arrows point the way energy flows.",
      },
      {
        title: "Producers",
        statement:
          "Green plants that make their own food using sunlight — the start of every chain.",
      },
      {
        title: "Consumers and decomposers",
        statement:
          "Consumers eat other living things; decomposers break down dead matter into the soil.",
      },
    ],
    workedExample: {
      problem: "Put these in a food chain: snake, grass, grasshopper, frog.",
      steps: [
        "Find the producer: grass makes its own food.",
        "Grasshopper eats grass; frog eats grasshopper; snake eats frog.",
        "Order: grass → grasshopper → frog → snake.",
      ],
      answer: "Grass → grasshopper → frog → snake",
    },
    commonMistakes: [
      "Putting the arrow the wrong way; it points from food to the eater",
      "Forgetting that plants are the first link because they produce food",
      "Thinking decomposers are consumers; they feed on dead matter",
    ],
    realLifeLink:
      "On a Kenyan farm, maize feeds the cow, the cow feeds the family, and worms and bacteria in the soil break down leftovers so the soil stays fertile for the next crop.",
    diagrams: [foodChainFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Food chain",
      statement:
        "A sequence of living things in which each is eaten by the next; energy flows along it.",
    },
    {
      kind: "definition",
      title: "Producer",
      statement:
        "A green plant that makes its own food using sunlight, water and air.",
    },
  ],
  questions: [
    q1(
      "st3b-food-01",
      "foundation",
      "What does a food chain show?",
      mcq(
        [
          "Who eats whom, in order",
          "How big animals are",
          "Where animals sleep",
          "The colour of plants",
        ],
        0,
      ),
      "Who eats whom, in order",
      ["A food chain shows the feeding order.", "Energy flows from one living thing to the next."],
    ),
    q1(
      "st3b-food-02",
      "foundation",
      "What is a producer in a food chain?",
      mcq(
        [
          "An animal that eats plants",
          "A green plant that makes its own food",
          "A decomposer like a mushroom",
          "The sun",
        ],
        1,
      ),
      "A green plant that makes its own food",
      ["Producers make food using sunlight.", "They are the start of every food chain."],
    ),
    q1(
      "st3b-food-03",
      "foundation",
      "Which of these is a producer?",
      mcq(["A cow", "A grasshopper", "A maize plant", "A mushroom"], 2),
      "A maize plant",
      ["The maize plant makes its own food.", "The others eat or decompose."],
    ),
    q1(
      "st3b-food-04",
      "foundation",
      "Which of these is a consumer?",
      mcq(["A mango tree", "A grasshopper", "A fern", "An alga"], 1),
      "A grasshopper",
      ["The grasshopper eats plants.", "Trees, ferns and algae are producers."],
    ),
    q1(
      "st3b-food-05",
      "foundation",
      "In a food chain, the arrow (→) means...",
      mcq(
        [
          "The second animal runs away",
          "The first is eaten by the second — energy flows that way",
          "The two are the same size",
          "Nothing; arrows are decoration",
        ],
        1,
      ),
      "Energy flows from the food to the eater",
      ["Grass → grasshopper means the grasshopper eats the grass.", "The arrow shows energy moving along the chain."],
    ),
    q1(
      "st3b-food-06",
      "foundation",
      "Which is the correct order of this food chain: snake, grass, grasshopper, frog?",
      mcq(
        [
          "Grass → grasshopper → frog → snake",
          "Snake → frog → grasshopper → grass",
          "Grasshopper → grass → snake → frog",
          "Frog → snake → grass → grasshopper",
        ],
        0,
      ),
      "Grass → grasshopper → frog → snake",
      ["The plant comes first; each animal eats the one before it.", "The snake is the top eater."],
    ),
    q1(
      "st3b-food-07",
      "foundation",
      "Which of these is a decomposer?",
      mcq(["A lion", "A mushroom", "A goat", "A bird"], 1),
      "A mushroom",
      ["Mushrooms and fungi break down dead matter.", "Bacteria and worms are decomposers too."],
    ),
    q1(
      "st3b-food-08",
      "foundation",
      "What do decomposers do?",
      mcq(
        [
          "Hunt live animals",
          "Break down dead plants and animals into the soil",
          "Make their own food in the sun",
          "Pollinate flowers",
        ],
        1,
      ),
      "Break down dead plants and animals",
      ["They return nutrients to the soil.", "This keeps the soil fertile."],
    ),
    q1(
      "st3b-food-09",
      "foundation",
      "Which living thing is always first in a food chain?",
      mcq(["The top predator", "A producer (a plant)", "A decomposer", "A human"], 1),
      "A producer (a plant)",
      ["Plants make their own food, so nothing needs to be eaten before them.", "All chains start with producers."],
    ),
    q1(
      "st3b-food-10",
      "foundation",
      "Which animal eats grass directly?",
      mcq(["A lion", "A goat", "A hawk", "A snake"], 1),
      "A goat",
      ["Goats are herbivores that eat grass.", "Lions, hawks and snakes eat other animals."],
    ),
    q1(
      "st3b-food-11",
      "standard",
      "What happens to a food chain if all the producers (plants) die?",
      mcq(
        [
          "Nothing changes",
          "Every animal in the chain loses its food and the chain collapses",
          "Only the top predator dies",
          "Decomposers become producers",
        ],
        1,
      ),
      "Every animal loses its food and the chain collapses",
      ["Plants are the base of every chain.", "No plants means no food for anyone."],
    ),
    q1(
      "st3b-food-12",
      "standard",
      "What is a food web?",
      mcq(
        [
          "One single chain of eating",
          "Many food chains joined together in an ecosystem",
          "A spider's home",
          "A kind of plant",
        ],
        1,
      ),
      "Many food chains joined together",
      ["Animals eat several things, so chains connect.", "The result looks like a web."],
    ),
    q1(
      "st3b-food-13",
      "standard",
      "Why is a food web more stable than one food chain?",
      mcq(
        [
          "Because webs have no animals",
          "Because if one food source disappears, animals can still eat other things",
          "Because chains are too long",
          "Because webs use less energy",
        ],
        1,
      ),
      "Animals can still eat other things",
      ["More food options mean animals survive when one source fails.", "A single chain breaks easily."],
    ),
    q1(
      "st3b-food-14",
      "standard",
      "In the chain grass → rabbit → snake → hawk, which animal is eaten by the hawk?",
      mcq(["The grass", "The rabbit", "The snake", "The hawk eats nothing"], 2),
      "The snake",
      ["The hawk is at the end, so it eats the snake.", "The arrow points from snake to hawk."],
    ),
    q1(
      "st3b-food-15",
      "standard",
      "Why are plants called producers?",
      mcq(
        [
          "Because they produce fruit only",
          "Because they make their own food using sunlight",
          "Because they produce oxygen only at night",
          "Because farmers produce them",
        ],
        1,
      ),
      "They make their own food using sunlight",
      ["Photosynthesis makes food in the leaves.", "No other living thing has to be eaten first."],
    ),
    q1(
      "st3b-food-16",
      "standard",
      "A lion eats a zebra, and bacteria later break down the remains. What role do the bacteria play?",
      mcq(
        [
          "Producers",
          "Consumers",
          "Decomposers",
          "Plants",
        ],
        2,
      ),
      "Decomposers",
      ["Bacteria break down dead matter.", "They return nutrients to the soil."],
    ),
    q1(
      "st3b-food-17",
      "standard",
      "What do decomposers return to the soil?",
      mcq(
        [
          "Plastic",
          "Nutrients that help plants grow",
          "Water from the sea",
          "Sunlight",
        ],
        1,
      ),
      "Nutrients that help plants grow",
      ["Dead matter is broken into nutrients.", "Plants absorb these from the soil."],
    ),
    q1(
      "st3b-food-18",
      "standard",
      "Why does less energy reach the top predator than the plants at the bottom?",
      mcq(
        [
          "Because predators are lazy",
          "Because energy is lost at each step as movement and heat",
          "Because plants make too much food",
          "Because arrows lose energy",
        ],
        1,
      ),
      "Energy is lost at each step",
      ["Each living thing uses energy to move, breathe and stay alive.","Only some energy passes to the next eater."],
    ),
    q1(
      "st3b-food-19",
      "standard",
      "Which of these is a herbivore — an animal that eats only plants?",
      mcq(["A lion", "A cow", "A snake", "An eagle"], 1),
      "A cow",
      ["Cows eat grass and plants.", "Lions, snakes and eagles eat other animals."],
    ),
    q1(
      "st3b-food-20",
      "standard",
      "Which is a carnivore — an animal that eats other animals?",
      mcq(["A goat", "A maize plant", "A lion", "Grass"], 2),
      "A lion",
      ["Lions hunt and eat other animals.", "Goats eat plants; plants make their own food."],
    ),
    q1(
      "st3b-food-21",
      "advanced",
      "If the grass in a savanna food chain dies during a drought, what is the most likely result?",
      mcq(
        [
          "Only the lions die",
          "Zebras lose food, then lions lose prey — the whole chain suffers",
          "Nothing changes because lions eat meat anyway",
          "The grass grows back instantly",
        ],
        1,
      ),
      "Zebras lose food, then lions lose prey",
      ["Every link depends on the one before it.", "A drought at the base affects the whole ecosystem."],
    ),
    q1(
      "st3b-food-22",
      "advanced",
      "Why do scientists say decomposers are essential to an ecosystem?",
      mcq(
        [
          "Because they eat all the animals",
          "Because they break down dead matter and return nutrients to the soil for new plants",
          "Because they make sunlight",
          "They are not essential",
        ],
        1,
      ),
      "They return nutrients to the soil",
      ["Without decomposers, dead matter would pile up.", "Nutrients would not return to plants."],
    ),
    bq({
      key: "st3b-food-23",
      difficulty: "standard",
      prompt: "Write a food chain for: maize, chicken, hawk.",
      answer: text([
        "maize chicken hawk",
        "maize -> chicken -> hawk",
        "maize → chicken → hawk",
        "maize chicken hawk chain",
      ]),
      finalAnswer: "Maize → chicken → hawk",
      steps: [
        ["Identify the producer", "Maize is a plant that makes its own food.", "M1"],
        ["Order the chain", "Chicken eats maize; hawk eats chicken.", "A1"],
      ],
      notes: ["Accept arrows in any common form: -> or →."],
    }),
    q1(
      "st3b-food-24",
      "advanced",
      "A hawk in the savanna can eat a mouse, a lizard or a snake. Why does this help the hawk survive?",
      mcq(
        [
          "Because hawks are lazy",
          "Because if one prey disappears, the hawk can still find other food",
          "Because more prey makes the hawk bigger",
          "It does not help",
        ],
        1,
      ),
      "It can still find other food",
      ["A food web gives each animal several food options.", "This makes the ecosystem more stable."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. States of matter                                                */
/* ------------------------------------------------------------------ */

const statesOfMatter = makeConcept({
  slug: "g3-states-of-matter",
  title: "States of matter",
  summary:
    "Identify solids, liquids and gases, and describe melting, freezing, evaporation and condensation.",
  lesson: {
    objectives: [
      "Name the three states of matter and give examples of each",
      "Describe changes of state: melting, freezing, evaporation, condensation",
      "Explain everyday examples of changes of state",
    ],
    explanation: [
      "Matter is anything that has mass and takes up space — everything around us. Matter exists in three states: solid, liquid and gas. A solid has a fixed shape and size (ice, stone, a book). A liquid flows and takes the shape of its container (water, milk, oil). A gas spreads out to fill any space available (air, steam, smoke).",
      "Matter can change state. Melting is solid to liquid — ice becomes water when warmed. Freezing is liquid to solid — water becomes ice in the freezer. Evaporation is liquid to gas — water dries up as it turns to vapour, like wet clothes drying in the sun. Condensation is gas to liquid — steam turns back to water droplets on a cold lid.",
      "The same substance can be in different states: water is liquid when poured, solid as ice, and gas as steam or water vapour. The water cycle depends on these changes — evaporation lifts water into the air, condensation forms clouds, and rain falls back as liquid.",
    ],
    keyFacts: [
      {
        title: "Three states",
        statement:
          "Solid (fixed shape), liquid (flows, takes container shape), gas (spreads to fill space).",
      },
      {
        title: "Changes of state",
        statement:
          "Melting (solid to liquid), freezing (liquid to solid), evaporation (liquid to gas), condensation (gas to liquid).",
      },
      {
        title: "Water cycle",
        statement:
          "Evaporation and condensation drive the water cycle that returns water to Earth as rain.",
      },
    ],
    workedExample: {
      problem: "What happens to ice left in a warm place?",
      steps: [
        "Ice is a solid.",
        "Warmth makes it melt.",
        "It becomes liquid water.",
      ],
      answer: "The ice melts into liquid water.",
    },
    commonMistakes: [
      "Thinking air is not matter; it is a gas and takes up space",
      "Confusing evaporation (liquid to gas) with boiling; boiling is fast evaporation",
      "Thinking steam is a liquid; it is water as a gas",
    ],
    realLifeLink:
      "Every day we see changes of state: ice cream melts in the sun, water freezes into ice cubes, wet uniforms dry on the line through evaporation, and a cold bottle 'sweats' as steam condenses on it.",
    diagrams: [matterTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Matter",
      statement:
        "Anything that has mass and takes up space; it exists as solid, liquid or gas.",
    },
    {
      kind: "definition",
      title: "Change of state",
      statement:
        "Matter changing between solid, liquid and gas through melting, freezing, evaporation or condensation.",
    },
  ],
  questions: [
    q1(
      "st3b-mat-01",
      "foundation",
      "What are the three states of matter?",
      mcq(
        ["Hot, cold, warm",
         "Solid, liquid, gas",
         "Big, small, medium",
         "Heavy, light, empty"],
        1,
      ),
      "Solid, liquid and gas",
      ["All matter exists in one of these three states.", "Everything around us is one of them."],
    ),
    q1(
      "st3b-mat-02",
      "foundation",
      "Ice is an example of which state of matter?",
      mcq(["Liquid", "Gas", "Solid", "Plasma"], 2),
      "Solid",
      ["Ice has a fixed shape and size.", "It is frozen water."],
    ),
    q1(
      "st3b-mat-03",
      "foundation",
      "Tap water is an example of which state of matter?",
      mcq(["Solid", "Liquid", "Gas", "Wood"], 1),
      "Liquid",
      ["Water flows and takes the shape of its container.", "It is a liquid."],
    ),
    q1(
      "st3b-mat-04",
      "foundation",
      "Steam is an example of which state of matter?",
      mcq(["Solid", "Liquid", "Gas", "Metal"], 2),
      "Gas",
      ["Steam is water vapour — a gas.", "It spreads out and fills space."],
    ),
    q1(
      "st3b-mat-05",
      "foundation",
      "Which of these is a solid?",
      mcq(["Milk", "Air", "A stone", "Cooking oil"], 2),
      "A stone",
      ["A stone has a fixed shape and size.", "Milk, air and oil are liquid or gas."],
    ),
    q1(
      "st3b-mat-06",
      "foundation",
      "Which of these is a gas?",
      mcq(["Ice", "Water", "Air", "A book"], 2),
      "Air",
      ["Air spreads out to fill any space.", "Ice, water and books are solid or liquid."],
    ),
    q1(
      "st3b-mat-07",
      "foundation",
      "What happens to ice when it is warmed?",
      mcq(
        ["It freezes harder",
         "It melts into liquid water",
         "It turns into air",
         "Nothing happens"],
        1,
      ),
      "It melts into liquid water",
      ["Melting is solid changing to liquid.", "Warmth causes ice to melt."],
    ),
    q1(
      "st3b-mat-08",
      "foundation",
      "What happens to water when it is put in a freezer?",
      mcq(
        ["It evaporates",
         "It freezes into ice",
         "It becomes steam",
         "It disappears"],
        1,
      ),
      "It freezes into ice",
      ["Freezing is liquid changing to solid.", "Cold temperatures make water freeze."],
    ),
    q1(
      "st3b-mat-09",
      "foundation",
      "A solid has...",
      mcq(
        ["No shape at all",
         "A fixed shape and size",
         "The shape of its container",
         "No size"],
        1,
      ),
      "A fixed shape and size",
      ["Solids keep their shape whatever container they are in.", "Ice, stone and books are examples."],
    ),
    q1(
      "st3b-mat-10",
      "foundation",
      "A liquid takes the shape of...",
      mcq(["Nothing", "Its container", "The sun", "A solid"], 1),
      "Its container",
      ["Water poured into a cup takes the cup's shape.", "Liquids flow to fit their container."],
    ),
    q1(
      "st3b-mat-11",
      "standard",
      "What is evaporation?",
      mcq(
        [
          "Liquid changing to gas",
          "Gas changing to liquid",
          "Solid changing to liquid",
          "Liquid freezing",
        ],
        0,
      ),
      "Liquid changing to gas",
      ["Wet clothes dry because water evaporates into vapour.", "Heat from the sun speeds it up."],
    ),
    q1(
      "st3b-mat-12",
      "standard",
      "What is condensation?",
      mcq(
        [
          "Liquid turning to gas",
          "Gas turning back into liquid droplets",
          "Solid melting",
          "Ice freezing",
        ],
        1,
      ),
      "Gas turning back into liquid droplets",
      ["Steam on a cold lid condenses into water drops.", "This is how dew forms in the morning."],
    ),
    q1(
      "st3b-mat-13",
      "standard",
      "Why do wet clothes dry faster in the sun than in a dark cupboard?",
      mcq(
        [
          "Because the sun makes clothes smaller",
          "Because heat speeds up evaporation of the water",
          "Because dark cupboards are too small",
          "They do not dry faster",
        ],
        1,
      ),
      "Heat speeds up evaporation",
      ["The water in clothes evaporates faster when warm.", "Sunlight and warmth help drying."],
    ),
    q1(
      "st3b-mat-14",
      "standard",
      "A cold bottle 'sweats' — water drops appear on the outside. What change of state happened?",
      mcq(
        [
          "Evaporation",
          "Condensation of water vapour in the air onto the cold bottle",
          "Melting of the bottle",
          "Freezing of the bottle",
        ],
        1,
      ),
      "Condensation of water vapour",
      ["Water vapour in the air touches the cold bottle and becomes liquid.", "That is condensation."],
    ),
    q1(
      "st3b-mat-15",
      "standard",
      "Which is true about gases?",
      mcq(
        [
          "They have a fixed shape",
          "They spread out to fill all available space",
          "They cannot be seen ever",
          "They always sink to the ground",
        ],
        1,
      ),
      "They spread out to fill all available space",
      ["Air fills a whole room; steam fills a pot.", "Gases have no fixed shape or volume boundary."],
    ),
    q1(
      "st3b-mat-16",
      "standard",
      "Sugar disappears when stirred into hot tea. What happened?",
      mcq(
        [
          "The sugar evaporated into a gas",
          "The sugar dissolved — it mixed into the liquid",
          "The sugar froze",
          "The tea solidified",
        ],
        1,
      ),
      "The sugar dissolved into the liquid",
      ["Dissolving mixes a solid into a liquid evenly.", "The sugar is still there; you just cannot see it."],
    ),
    q1(
      "st3b-mat-17",
      "standard",
      "Which of these is a liquid?",
      mcq(["Ice cube", "Cooking oil", "Air", "A brick"], 1),
      "Cooking oil",
      ["Oil flows and takes its container's shape.", "Ice and brick are solids; air is a gas."],
    ),
    q1(
      "st3b-mat-18",
      "standard",
      "When water freezes it becomes...",
      mcq(["Steam", "Ice", "Milk", "Air"], 1),
      "Ice",
      ["Freezing is liquid to solid.", "Ice is solid water."],
    ),
    q1(
      "st3b-mat-19",
      "standard",
      "When steam cools down it becomes...",
      mcq(["Ice", "Water droplets (liquid)", "Smoke", "A solid"], 1),
      "Water droplets (liquid)",
      ["Cooling gas condenses back to liquid.", "This is condensation."],
    ),
    q1(
      "st3b-mat-20",
      "standard",
      "Look at the table. Which state has a fixed shape and size?",
      mcq(["Liquid", "Gas", "Solid", "All three equally"], 2),
      "Solid",
      ["Solids keep their shape.", "Liquids and gases take the shape of their container."],
      matterTable,
    ),
    q1(
      "st3b-mat-21",
      "advanced",
      "Why is evaporation important for the water cycle?",
      mcq(
        [
          "It makes oceans saltier only",
          "It lifts water vapour into the air so clouds can form and rain can fall",
          "It stops water from falling",
          "It has no role",
        ],
        1,
      ),
      "It lifts water vapour into the air",
      ["The sun evaporates water from seas, rivers and soil.", "Vapour rises, condenses into clouds and falls as rain."],
    ),
    q1(
      "st3b-mat-22",
      "advanced",
      "Which statement correctly lists the changes of state?",
      mcq(
        [
          "Melting: liquid to solid; freezing: solid to liquid",
          "Melting: solid to liquid; freezing: liquid to solid; evaporation: liquid to gas; condensation: gas to liquid",
          "Evaporation: gas to solid",
          "All changes go one way only",
        ],
        1,
      ),
      "Solid↔liquid↔gas as described",
      ["Each change has a named direction.", "Heat generally moves matter toward gas; cooling toward solid."],
    ),
    bq({
      key: "st3b-mat-23",
      difficulty: "standard",
      prompt: "Give one example each of a solid, a liquid and a gas found at home.",
      answer: text([
        "solid stone/ice/book/wood",
        "liquid water/milk/juice/oil",
        "gas air/steam/smoke",
      ]),
      finalAnswer: "e.g. Solid: stone; Liquid: water; Gas: air",
      steps: [
        ["Name a solid example", "Stone, ice, book or wood.", "M1"],
        ["Name a liquid example", "Water, milk, juice or oil.", "A1"],
        ["Name a gas example", "Air, steam or smoke.", "A1"],
      ],
      notes: ["Award one mark per correct state example, maximum three."],
    }),
    q1(
      "st3b-mat-24",
      "advanced",
      "A pot of water is boiled on a fire. The lid gets wet underneath. Explain what happened.",
      mcq(
        [
          "The lid melted and dripped",
          "Water evaporated to steam; the steam condensed back to liquid on the cooler lid",
          "The fire turned water into solid",
          "Nothing happened",
        ],
        1,
      ),
      "Steam condensed on the lid",
      ["Boiling turns water to steam (gas).", "The cool lid makes steam condense into drops."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Weather and soil                                                */
/* ------------------------------------------------------------------ */

const weatherAndSoil = makeConcept({
  slug: "g3-weather-and-soil",
  title: "Weather and soil",
  summary:
    "Describe weather types such as rain, sun and wind; and explain what soil is and how it forms.",
  lesson: {
    objectives: [
      "Describe the weather: sunny, rainy, cloudy, windy",
      "Define soil and explain how it forms from rocks",
      "Explain how weather affects plants, animals and farming",
    ],
    explanation: [
      "Weather is the condition of the air and sky at a particular time and place — sunny, rainy, cloudy, windy or stormy. Rain falls from clouds made of tiny water drops. Wind is moving air. In Kenya we have rainy seasons and dry seasons; too much rain can cause floods, while no rain causes drought.",
      "Soil is the loose top layer of the earth made of broken-down rock, decayed plant and animal matter (humus), minerals, water and air. It forms slowly as rocks are broken down by sun, rain, wind and living things like earthworms. Good soil is dark, crumbly and full of humus — it holds water and nutrients that plants need.",
      "Weather affects everything. Rain helps crops grow but too much causes floods; drought dries up crops and makes animals suffer; strong wind can damage homes and dry the soil. Farmers watch the weather to know when to plant and harvest. Tools like rain gauges and thermometers help us measure weather.",
    ],
    keyFacts: [
      {
        title: "Weather",
        statement:
          "The condition of the air and sky at a time — sunny, rainy, cloudy, windy, stormy.",
      },
      {
        title: "Soil",
        statement:
          "The loose top layer of earth made of broken rock, humus, minerals, water and air.",
      },
      {
        title: "Weather effects",
        statement:
          "Rain feeds crops but floods harm; drought dries crops; farmers plan by the weather.",
      },
    ],
    workedExample: {
      problem: "Why do farmers worry about drought?",
      steps: [
        "Crops need water to grow.",
        "Drought means little or no rain.",
        "Without rain, crops dry up and harvest fails.",
      ],
      answer: "Drought means no rain, so crops fail and food becomes scarce.",
    },
    commonMistakes: [
      "Thinking weather and climate are the same; weather is day-to-day, climate is long-term",
      "Thinking soil is just dirt; it is a living mixture of rock, humus, water and air",
      "Thinking rain is always good; too much causes floods",
    ],
    realLifeLink:
      "Kenyan farmers watch the sky and listen to weather forecasts before planting maize. After the rains, the soil is dark and fertile; in drought, the shamba cracks and crops wither.",
    diagrams: [weatherTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Weather",
      statement:
        "The condition of the air and sky at a particular time — sun, rain, cloud, wind.",
    },
    {
      kind: "definition",
      title: "Soil",
      statement:
        "The loose upper layer of the earth where plants grow, made of rock particles, humus, water and air.",
    },
  ],
  questions: [
    q1(
      "st3b-earth-01",
      "foundation",
      "What is weather?",
      mcq(
        [
          "The condition of the air and sky at a time",
          "A kind of soil",
          "A farming tool",
          "The shape of mountains",
        ],
        0,
      ),
      "The condition of the air and sky",
      ["Weather describes sun, rain, cloud and wind.", "It changes from day to day."],
    ),
    q1(
      "st3b-earth-02",
      "foundation",
      "Rain falls from...",
      mcq(["The sun", "Clouds", "Mountains", "Rivers"], 1),
      "Clouds",
      ["Clouds are made of tiny water drops.", "When drops grow heavy they fall as rain."],
    ),
    q1(
      "st3b-earth-03",
      "foundation",
      "Wind is...",
      mcq([
        "Water falling from clouds",
        "Moving air",
        "A type of rock",
        "Hot sunshine",
      ], 1),
      "Moving air",
      ["Wind is air in motion.", "It can be gentle or very strong."],
    ),
    q1(
      "st3b-earth-04",
      "foundation",
      "Which of these is a type of weather?",
      mcq(["A mountain", "A sunny day", "A river", "A soil type"], 1),
      "A sunny day",
      ["Sunny, rainy, cloudy and windy describe weather.", "Mountains, rivers and soils are features of the land."],
    ),
    q1(
      "st3b-earth-05",
      "foundation",
      "Soil is...",
      mcq(
        [
          "The top layer of earth where plants grow",
          "A type of rock only",
          "Water in a river",
          "A cloud in the sky",
        ],
        0,
      ),
      "The top layer of earth where plants grow",
      ["Soil holds roots and gives plants nutrients.", "It is made of broken rock and humus."],
    ),
    q1(
      "st3b-earth-06",
      "foundation",
      "Plants grow best in...",
      mcq(["Sand only", "Soil", "Air only", "Rock only"], 1),
      "Soil",
      ["Soil provides water, air and nutrients to roots.", "It is where most plants grow."],
    ),
    q1(
      "st3b-earth-07",
      "foundation",
      "Rocks are...",
      mcq([
        "Soft living things",
        "Hard materials that form part of the earth",
        "Made of air",
        "A kind of weather",
      ], 1),
      "Hard materials that form part of the earth",
      ["Rocks are solid parts of the earth's crust.", "They can be broken down to form soil."],
    ),
    q1(
      "st3b-earth-08",
      "foundation",
      "Which tool does a farmer use to dig and turn soil?",
      mcq(["A spoon", "A jembe (hoe)", "A radio", "A phone"], 1),
      "A jembe (hoe)",
      ["The jembe loosens and turns the soil.", "It is a common Kenyan farming tool."],
    ),
    q1(
      "st3b-earth-09",
      "foundation",
      "After heavy rain, the ground becomes...",
      mcq(["Dry and dusty", "Wet and muddy", "Frozen", "On fire"], 1),
      "Wet and muddy",
      ["Rain soaks into the soil.", "Wet soil becomes soft and muddy."],
    ),
    q1(
      "st3b-earth-10",
      "foundation",
      "Where does rain water usually go after falling on the ground?",
      mcq(
        ["Back up to the sky instantly",
         "Into the soil, rivers and lakes",
         "It disappears forever",
         "Into space"],
        1,
      ),
      "Into the soil, rivers and lakes",
      ["Water soaks into soil or runs into rivers.", "It can later evaporate and fall again."],
    ),
    q1(
      "st3b-earth-11",
      "standard",
      "Why is rain important for farmers?",
      mcq(
        [
          "It makes soil dry",
          "It waters crops and helps them grow",
          "It destroys all plants",
          "It has no effect",
        ],
        1,
      ),
      "It waters crops",
      ["Crops need water to grow.", "Rain provides that water naturally."],
    ),
    q1(
      "st3b-earth-12",
      "standard",
      "What is a drought?",
      mcq(
        [
          "A period of heavy flooding",
          "A long period with little or no rain",
          "A strong windstorm",
          "A type of soil",
        ],
        1,
      ),
      "A long period with little or no rain",
      ["Drought means dry conditions for a long time.", "Crops suffer and water becomes scarce."],
    ),
    q1(
      "st3b-earth-13",
      "standard",
      "Too much rain can cause...",
      mcq(["Drought", "Floods", "Strong sunshine", "Snow"], 1),
      "Floods",
      ["Floods happen when water overflows its normal channels.", "They can damage homes and crops."],
    ),
    q1(
      "st3b-earth-14",
      "standard",
      "What is humus?",
      mcq(
        [
          "A type of rock",
          "Decayed plant and animal matter in soil that makes it fertile",
          "A weather instrument",
          "A kind of cloud",
        ],
        1,
      ),
      "Decayed plant and animal matter in soil",
      ["Humus is made by decomposers breaking down dead matter.", "It gives soil nutrients and makes it dark."],
    ),
    q1(
      "st3b-earth-15",
      "standard",
      "Which instrument measures how much rain has fallen?",
      mcq(["A thermometer", "A rain gauge", "A clock", "A jembe"], 1),
      "A rain gauge",
      ["A rain gauge collects and measures rainfall.", "Thermometers measure temperature instead."],
    ),
    q1(
      "st3b-earth-16",
      "standard",
      "Which instrument measures temperature?",
      mcq(["A rain gauge", "A thermometer", "A clock", "A ruler"], 1),
      "A thermometer",
      ["A thermometer shows how hot or cold the air is.", "It is used in weather reports."],
    ),
    q1(
      "st3b-earth-17",
      "standard",
      "Clouds are made of...",
      mcq([
        "Smoke and fire",
        "Tiny water drops and ice crystals",
        "Dust only",
        "Solid rock",
      ], 1),
      "Tiny water drops and ice crystals",
      ["Clouds form when water vapour condenses high in the sky.", "When drops get heavy they fall as rain."],
    ),
    q1(
      "st3b-earth-18",
      "standard",
      "Kenya has two main seasons related to rain. They are...",
      mcq(["Summer and winter", "Wet season and dry season", "Spring and autumn", "Day and night"], 1),
      "Wet season and dry season",
      ["Kenya's climate is tropical with rainy and dry periods.", "Farmers plant during the rains."],
    ),
    q1(
      "st3b-earth-19",
      "standard",
      "How does soil form from rocks?",
      mcq(
        [
          "Rocks melt into soil instantly",
          "Sun, rain, wind and living things slowly break rocks into small particles mixed with humus",
          "People make all soil by hand",
          "Soil always existed; rocks are not involved",
        ],
        1,
      ),
      "Rocks slowly break down and mix with humus",
      ["Weathering breaks rock into particles.", "Decomposers add humus, making soil."],
    ),
    q1(
      "st3b-earth-20",
      "standard",
      "Why is dark, crumbly soil good for farming?",
      mcq(
        [
          "It is pretty",
          "It holds water and nutrients that plants need",
          "It has no rocks",
          "It is always dry",
        ],
        1,
      ),
      "It holds water and nutrients",
      ["Humus-rich soil is fertile.", "Plants grow well in it."],
    ),
    q1(
      "st3b-earth-21",
      "advanced",
      "During a drought, what happens to a shamba and its animals?",
      mcq(
        [
          "Everything grows better",
          "Crops dry up, water becomes scarce and animals suffer or die",
          "Only the soil improves",
          "Nothing happens at all",
        ],
        1,
      ),
      "Crops dry up and animals suffer",
      ["No rain means no water for plants and animals.", "Food becomes scarce."],
    ),
    q1(
      "st3b-earth-22",
      "advanced",
      "Sandy soil drains water quickly, while clay soil holds water longer. Why might a farmer prefer loam (a mix)?",
      mcq(
        [
          "Loam is cheapest",
          "Loam holds enough water for plants but still drains well",
          "Loam has no minerals",
          "Clay is always best",
        ],
        1,
      ),
      "Loam holds water but drains well",
      ["Plants need water but also air around roots.", "Loam balances both needs."],
    ),
    bq({
      key: "st3b-earth-23",
      difficulty: "standard",
      prompt: "Name two types of weather and one effect of each.",
      answer: text([
        "rain grows crops",
        "drought dries crops",
        "sunny warms dries",
        "wind moves dries",
        "flood damages",
        "cloudy less sun",
      ]),
      finalAnswer: "e.g. Rain helps crops grow; drought dries them up",
      steps: [
        ["Name a type of weather", "Rain, sunny, windy, cloudy, drought, storm.", "M1"],
        ["Give its effect", "Rain grows crops; drought dries them; wind moves things.", "A1"],
      ],
      notes: ["Award marks for correct weather type plus matching effect."],
    }),
    q1(
      "st3b-earth-24",
      "advanced",
      "Why do earthworms help farmers even though they are small?",
      mcq(
        [
          "They eat all the crops",
          "They burrow through soil, loosening it and leaving behind nutrient-rich casts",
          "They cause floods",
          "They have no effect",
        ],
        1,
      ),
      "They loosen soil and add nutrients",
      ["Worm tunnels let air and water reach roots.", "Their waste fertilises the soil."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Technology around us                                            */
/* ------------------------------------------------------------------ */

const technologyAroundUs = makeConcept({
  slug: "g3-technology-around-us",
  title: "Technology around us",
  summary:
    "Define technology, name common tools and inventions, and say how they make work easier.",
  lesson: {
    objectives: [
      "Define technology as the use of knowledge to make tools and inventions",
      "Name tools and inventions used for communication, transport and farming",
      "Explain how technology makes work easier, faster and more accurate",
    ],
    explanation: [
      "Technology is the use of scientific knowledge to design tools, machines and systems that help people do things. A jembe, a wheel, a telephone, a radio, a computer and a tractor are all technology. Technology is everywhere — in our homes, schools, farms, hospitals and on the roads.",
      "Different technologies serve different purposes. Communication technology — telephones, radios, televisions, the internet — lets us send and receive messages and information quickly over long distances. Transport technology — bicycles, motorbikes, cars, aeroplanes — moves people and goods. Agricultural technology — tractors, water pumps, improved seeds — helps farmers grow more food with less effort.",
      "Technology makes work easier, faster and more accurate. Writing a letter by hand takes time; a phone sends a message instantly. Digging with a hoe is slow; a tractor ploughs a whole field quickly. Technology also solves problems — solar lamps bring light where there is no electricity, and water pumps bring water to dry farms. However, technology must be used wisely and safely.",
    ],
    keyFacts: [
      {
        title: "Technology",
        statement:
          "The use of knowledge to make tools, machines and systems that help people.",
      },
      {
        title: "Types of technology",
        statement:
          "Communication (phones, radio, internet), transport (vehicles) and farming (tractors, pumps).",
      },
      {
        title: "Benefits",
        statement:
          "Technology makes work easier, faster, safer and more accurate — but must be used wisely.",
      },
    ],
    workedExample: {
      problem: "How does a mobile phone help a trader in Nairobi sell to a customer in Mombasa?",
      steps: [
        "The trader can call or message the customer.",
        "They can agree on an order without travelling.",
        "Technology saves time and money.",
      ],
      answer: "The phone lets them communicate instantly over long distances.",
    },
    commonMistakes: [
      "Thinking technology means only computers and phones; simple tools like the wheel are technology too",
      "Thinking technology is only good; it can cause problems if misused",
      "Thinking nature and technology are the same; technology is made by people",
    ],
    realLifeLink:
      "In Kenya, M-Pesa on mobile phones lets people send money instantly; radios broadcast news in rural areas; tractors and pumps help farmers; and the internet connects students to learning anywhere.",
    diagrams: [techTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Technology",
      statement:
        "The use of scientific knowledge to design tools, machines and systems that help people.",
    },
    {
      kind: "definition",
      title: "Communication technology",
      statement:
        "Tools that send and receive messages and information, such as telephones, radios and the internet.",
    },
  ],
  questions: [
    q1(
      "st3b-tech-01",
      "foundation",
      "What is technology?",
      mcq(
        [
          "The weather in Kenya",
          "The use of knowledge to make tools and inventions that help people",
          "A kind of plant",
          "A type of soil",
        ],
        1,
      ),
      "Using knowledge to make helpful tools and inventions",
      ["Tools, machines and systems designed by people are technology.", "It helps people do work."],
    ),
    q1(
      "st3b-tech-02",
      "foundation",
      "Which of these is an example of technology?",
      mcq(["A wild tree", "A mobile phone", "A river", "A mountain"], 1),
      "A mobile phone",
      ["Phones are made by people to help communicate.", "Trees, rivers and mountains are natural."],
    ),
    q1(
      "st3b-tech-03",
      "foundation",
      "A telephone is used for...",
      mcq([
        "Cooking food",
        "Talking to people far away",
        "Measuring rain",
        "Breaking rocks",
      ], 1),
      "Talking to people far away",
      ["Telephones send sound over long distances.", "They are communication technology."],
    ),
    q1(
      "st3b-tech-04",
      "foundation",
      "A radio is used for...",
      mcq([
        "Growing crops",
        "Listening to news, music and announcements",
        "Driving cars",
        "Cutting wood",
      ], 1),
      "Listening to news, music and announcements",
      ["Radios broadcast sound signals.", "They inform and entertain listeners."],
    ),
    q1(
      "st3b-tech-05",
      "foundation",
      "The wheel is an important invention because it...",
      mcq(
        [
          "Makes things heavier",
          "Lets things roll easily, making transport easier",
          "Stops all movement",
          "Is used only for toys",
        ],
        1,
      ),
      "It lets things roll easily",
      ["Rolling reduces friction compared to dragging.", "It is used in carts, bicycles and vehicles."],
    ),
    q1(
      "st3b-tech-06",
      "foundation",
      "Which of these is NOT technology?",
      mcq(["A bicycle", "A radio", "A natural rock", "A tractor"], 2),
      "A natural rock",
      ["Rocks form naturally; they are not made by people.", "Bicycles, radios and tractors are all made."],
    ),
    q1(
      "st3b-tech-07",
      "foundation",
      "A bicycle helps people to...",
      mcq([
        "Cook food",
        "Transport themselves and goods",
        "Measure temperature",
        "Grow crops faster than machines",
      ], 1),
      "Transport themselves and goods",
      ["Bicycles are a simple transport technology.", "They need human power to move."],
    ),
    q1(
      "st3b-tech-08",
      "foundation",
      "A hammer is used to...",
      mcq([
        "Cut wood",
        "Hit and drive nails into wood",
        "Measure length",
        "Send messages",
      ], 1),
      "Hit and drive nails into wood",
      ["A hammer delivers force to nails and objects.", "It is a basic hand tool."],
    ),
    q1(
      "st3b-tech-09",
      "foundation",
      "Which invention helps farmers work faster on a big field?",
      mcq(["A spoon", "A tractor", "A radio", "A phone"], 1),
      "A tractor",
      ["Tractors plough, plant and harvest quickly.", "They replace much manual labour."],
    ),
    q1(
      "st3b-tech-10",
      "foundation",
      "A camera is used to...",
      mcq([
        "Record images and videos",
        "Measure rainfall",
        "Break stones",
        "Grow plants",
      ], 1),
      "Record images and videos",
      ["Cameras capture light to form pictures.", "They are used for photos and videos."],
    ),
    q1(
      "st3b-tech-11",
      "standard",
      "How does a mobile phone send a message to a friend in another town?",
      mcq(
        [
          "It writes on paper and flies there",
          "It converts the message into signals sent through the network",
          "It shouts very loudly",
          "It uses smoke signals only",
        ],
        1,
      ),
      "It sends signals through the network",
      ["Phones convert sound/text into electronic signals.", "The network carries them to the receiver."],
    ),
    q1(
      "st3b-tech-12",
      "standard",
      "Why do people use technology instead of doing everything by hand?",
      mcq(
        [
          "Because it is always fun",
          "Because it makes work easier, faster and more accurate",
          "Because it uses no energy",
          "They do not; technology is useless",
        ],
        1,
      ),
      "It makes work easier, faster and more accurate",
      ["Machines and tools reduce human effort.", "They also reduce mistakes."],
    ),
    q1(
      "st3b-tech-13",
      "standard",
      "A water pump helps a farmer by...",
      mcq(
        [
          "Making rain",
          "Bringing water from a well or river to dry fields",
          "Planting seeds by itself",
          "Selling crops",
        ],
        1,
      ),
      "Bringing water to dry fields",
      ["Pumps move water where it is needed.", "This helps crops survive dry spells."],
    ),
    q1(
      "st3b-tech-14",
      "standard",
      "Which technology lets people watch programmes and news at home?",
      mcq(["A jembe", "A television", "A wheelbarrow", "A rain gauge"], 1),
      "A television",
      ["Televisions receive broadcast signals and show pictures and sound.", "They are communication technology."],
    ),
    q1(
      "st3b-tech-15",
      "standard",
      "The internet helps students by...",
      mcq(
        [
          "Making books disappear",
          "Giving access to information, lessons and communication worldwide",
          "Stopping all learning",
          "Only playing games",
        ],
        1,
      ),
      "Giving access to information and lessons",
      ["The internet connects computers around the world.", "Students can learn and communicate online."],
    ),
    q1(
      "st3b-tech-16",
      "standard",
      "Match the tool to its job: a saw is used to...",
      mcq(
        [
          "Drive nails",
          "Cut wood into pieces",
          "Measure temperature",
          "Send messages",
        ],
        1,
      ),
      "Cut wood into pieces",
      ["A saw has sharp teeth that cut through wood.", "Different tools do different jobs."],
    ),
    q1(
      "st3b-tech-17",
      "standard",
      "A solar lamp is useful in a home without electricity because it...",
      mcq(
        [
          "Burns firewood",
          "Uses energy from the sun to give light",
          "Needs petrol",
          "Makes rain",
        ],
        1,
      ),
      "It uses energy from the sun",
      ["Solar lamps convert sunlight into electricity for light.", "They are renewable technology."],
    ),
    q1(
      "st3b-tech-18",
      "standard",
      "Which is a simple technology and which is more complex? Pick the correct pair.",
      mcq(
        [
          "Jembe and computer",
          "Computer and jembe",
          "Phone and radio",
          "Radio and bicycle",
        ],
        0,
      ),
      "Jembe (simple) and computer (complex)",
      ["The jembe is a simple hand tool.", "A computer is a complex machine with many parts."],
    ),
    q1(
      "st3b-tech-19",
      "standard",
      "Look at the table. Which tool helps people talk to someone far away?",
      mcq(["Bicycle", "Telephone", "Tractor", "Hammer"], 1),
      "Telephone",
      ["Telephones send sound over long distances.", "The others do different jobs."],
      techTable,
    ),
    q1(
      "st3b-tech-20",
      "standard",
      "Why is the wheel called a 'simple machine' that changed the world?",
      mcq(
        [
          "Because it is round",
          "Because rolling is much easier than dragging heavy loads",
          "Because it is made of metal only",
          "It did not change anything",
        ],
        1,
      ),
      "Rolling is much easier than dragging",
      ["The wheel reduces friction for heavy loads.", "It enabled carts, chariots and modern vehicles."],
    ),
    q1(
      "st3b-tech-21",
      "advanced",
      "A farmer uses a tractor instead of digging by hand. Give one advantage and one thing to be careful about.",
      mcq(
        [
          "Advantage: faster work. Careful: it costs fuel and can damage soil if misused",
          "Advantage: nothing changes. Careful: nothing",
          "Advantage: free fuel. Careful: it is slow",
          "Tractors are not technology",
        ],
        0,
      ),
      "Faster work; needs fuel and careful use",
      ["Machines save time and labour.", "They need fuel/maintenance and can harm soil if overused."],
    ),
    q1(
      "st3b-tech-22",
      "advanced",
      "Why can technology not replace human thinking and decisions?",
      mcq(
        [
          "Because machines are too smart",
          "Because people must decide what technology is for, how to use it and whether it is safe",
          "Because technology has no uses",
          "Machines think better than people",
        ],
        1,
      ),
      "People must decide how to use it safely",
      ["Technology is a tool; people control and decide.", "Wise use requires human judgement."],
    ),
    bq({
      key: "st3b-tech-23",
      difficulty: "standard",
      prompt: "Name two inventions and state what each is used for.",
      answer: text([
        "phone communicate",
        "radio listen news",
        "television watch",
        "computer learn information",
        "bicycle transport",
        "tractor farm",
        "internet information",
        "pump water",
      ]),
      finalAnswer: "e.g. A phone is used to communicate; a tractor is used for farming",
      steps: [
        ["Name one invention and its use", "Phone for communication, tractor for farming, etc.", "M1"],
        ["Name a second invention and its use", "Any different correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct invention-use pair, maximum two."],
    }),
    q1(
      "st3b-tech-24",
      "advanced",
      "A village gets solar lamps instead of candles. Explain two benefits of this technology.",
      mcq(
        [
          "They are brighter and safer; they use renewable sunlight so no fuel cost",
          "They make noise at night",
          "They need firewood",
          "They only work in rain",
        ],
        0,
      ),
      "Brighter/safer and renewable energy",
      ["Solar lamps give clean, bright light without smoke.", "They use the sun's energy — free and renewable."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const scitech3ExpandB: StrandSeed = {
  slug: "ecosystems-matter-technology",
  title: "Ecosystems, Matter and Technology",
  subStrands: [
    {
      slug: "ecosystems-and-food",
      title: "Ecosystems and Food Chains",
      description:
        "Habitats and ecosystems, and how energy flows through food chains and food webs.",
      concepts: [habitatsEcosystems, foodChainsWebs],
    },
    {
      slug: "matter-and-earth",
      title: "Matter and the Earth",
      description:
        "The states of matter and their changes, plus weather and soil.",
      concepts: [statesOfMatter, weatherAndSoil],
    },
    {
      slug: "technology-around-us",
      title: "Technology Around Us",
      description:
        "Tools and inventions for communication, transport and farming that make work easier.",
      concepts: [technologyAroundUs],
    },
  ],
};
