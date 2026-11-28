import { bq, flow, img, IMG, makeConcept, mcq, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Lower Primary Grade 3 Science and Technology — expansion strand.
 * Covers new topics: living and non-living things, needs of living things,
 * the sun, moon and stars (day and night), caring for the environment,
 * and sources of energy with push and pull forces.
 * Question keys are prefixed "st3a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const livingTable = table(
  ["Thing", "Living or non-living", "Why"],
  [
    ["Maize plant", "Living", "It grows, makes food and reproduces"],
    ["Cow", "Living", "It eats, breathes, grows and reproduces"],
    ["River stone", "Non-living", "It does not grow or need food"],
    ["Plastic toy", "Non-living", "It was made by people; it has no life"],
    ["Rain", "Non-living", "It is water falling from clouds"],
  ],
  "Living and non-living things",
);

const needsTable = table(
  ["Living thing", "Food", "Water", "Air", "Sunlight", "Shelter"],
  [
    ["Human", "Yes", "Yes", "Yes", "Some", "Yes"],
    ["Cow", "Yes", "Yes", "Yes", "No", "Yes"],
    ["Maize plant", "Makes its own", "Yes", "Yes", "Yes", "No"],
    ["Fish", "Eats small food", "Lives in it", "Yes", "No", "Water"],
  ],
  "Needs of living things",
);

const skyTable = table(
  ["Object", "What it is", "What it does"],
  [
    ["Sun", "A star", "Gives light and warmth to Earth"],
    ["Moon", "Not a star; it orbits Earth", "Shines by reflecting sunlight"],
    ["Stars", "Far away balls of hot gas", "Twinkle in the night sky"],
    ["Earth", "Our planet", "Has day and night as it turns"],
  ],
  "Objects in the sky",
);

const wasteTable = table(
  ["Waste", "What to do with it"],
  [
    ["Vegetable peels and leftover food", "Use as compost or animal feed"],
    ["Plastic bottles and bags", "Keep for recycling or dispose safely"],
    ["Paper", "Keep dry for reuse or recycle"],
    ["Broken glass", "Wrap safely and tell an adult"],
  ],
  "Sorting waste",
);

const energyTable = table(
  ["Energy source", "Example of use", "Renewable or not"],
  [
    ["Sunlight", "Solar panels, drying clothes", "Renewable"],
    ["Wind", "Windmills, sailing boats", "Renewable"],
    ["Water", "Hydropower dams", "Renewable"],
    ["Firewood and charcoal", "Cooking, warming", "Not renewable"],
    ["Electricity", "Lights, radios, TVs", "Depends on source"],
  ],
  "Sources of energy",
);

const dayNightFlow = flow(
  "Day and night",
  [
    ["Earth turns", "Earth spins like a top on its axis."],
    ["Day side", "The side facing the sun has daylight."],
    ["Night side", "The side turned away is dark — night."],
    ["Sun seems to move", "The sun appears to rise and set each day."],
  ],
  { caption: "Earth's turning causes day and night." },
);

/* ------------------------------------------------------------------ */
/* 1. Living and non-living things                                    */
/* ------------------------------------------------------------------ */

const livingThings = makeConcept({
  slug: "g3-living-nonliving",
  title: "Living and non-living things",
  summary:
    "Tell living things from non-living things and name the things all living things do.",
  lesson: {
    objectives: [
      "Define a living thing and a non-living thing",
      "Name things all living things do: grow, feed, breathe, reproduce and respond",
      "Sort objects and materials into living and non-living",
    ],
    explanation: [
      "A living thing is anything that is or was alive. Humans, animals, plants, insects, birds and even tiny germs are living things. Living things grow, need food and water, breathe air, reproduce (make more of their kind) and respond to their surroundings.",
      "A non-living thing never was alive or has stopped living. Rocks, water, air, plastic, metal, paper and toys are non-living. A dead leaf or a dried seed still shows signs it was once alive, but it is no longer living.",
      "We can tell them apart by asking questions: Does it grow? Does it need food and water? Does it breathe? Can it make more of its kind? A bicycle moves but does not grow or breathe, so it is non-living. A maize plant grows and makes seeds, so it is living.",
    ],
    keyFacts: [
      {
        title: "Living things",
        statement:
          "Humans, animals, plants, birds and insects are living things.",
      },
      {
        title: "What living things do",
        statement:
          "They grow, feed, breathe, reproduce and respond to their surroundings.",
      },
      {
        title: "Non-living things",
        statement:
          "Rocks, water, air, plastic, metal and toys are non-living.",
      },
    ],
    workedExample: {
      problem: "Is a potted tomato plant living or non-living? Give a reason.",
      steps: [
        "Ask: does it grow? Yes, the plant grows taller.",
        "Ask: does it need food and water? Yes, it makes food and drinks water.",
        "So it is a living thing.",
      ],
      answer: "Living, because it grows and needs food and water.",
    },
    commonMistakes: [
      "Thinking anything that moves is alive; a car moves but is non-living",
      "Calling a dead leaf or dried seed living; they were alive but are not now",
      "Forgetting that plants and insects are living things too",
    ],
    realLifeLink:
      "On a Kenyan farm you see living things everywhere: the cow, the maize, the chicken, the farmer and the farmer's dog. The jembe, the bucket and the bicycle are non-living things he uses.",
    diagrams: [livingTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Living thing",
      statement:
        "A living thing grows, needs food and water, breathes, reproduces and responds to its surroundings.",
    },
    {
      kind: "definition",
      title: "Non-living thing",
      statement:
        "A non-living thing does not grow, does not need food and cannot reproduce.",
    },
  ],
  questions: [
    q1(
      "st3a-live-01",
      "foundation",
      "Which of these is a living thing?",
      mcq(["A bicycle", "A cow", "A stone", "A pencil"], 1),
      "A cow",
      ["A cow is alive: it eats, breathes and grows.", "The others are non-living."],
    ),
    q1(
      "st3a-live-02",
      "foundation",
      "Which of these is a non-living thing?",
      mcq(["A hen", "A mango tree", "A river stone", "A butterfly"], 2),
      "A river stone",
      [
        "A stone does not grow or need food.",
        "Hen, tree and butterfly are all living.",
      ],
    ),
    q1(
      "st3a-live-03",
      "foundation",
      "What is a living thing?",
      mcq(
        [
          "Anything that is big",
          "Anything that is or was alive",
          "Anything made of metal",
          "Anything that moves",
        ],
        1,
      ),
      "Anything that is or was alive",
      ["Living things have life.", "They grow, feed, breathe and reproduce."],
    ),
    q1(
      "st3a-live-04",
      "foundation",
      "Which of these can a living thing do?",
      mcq(
        ["Grow and reproduce", "Only sit still", "Never need water", "Be made of plastic"],
        0,
      ),
      "Grow and reproduce",
      ["Growing and reproducing are signs of life.", "They are what living things do."],
    ),
    q1(
      "st3a-live-05",
      "foundation",
      "A toy dog and a real dog. Which one is living?",
      mcq(["The toy dog", "The real dog", "Both are living", "Neither is living"], 1),
      "The real dog",
      ["The real dog eats, breathes and grows.", "The toy dog was made by people."],
    ),
    q1(
      "st3a-live-07",
      "foundation",
      "Look at the table. Which thing is non-living?",
      mcq(["Maize plant", "Cow", "River stone", "Hen"], 2),
      "River stone",
      ["The stone does not grow or need food.", "It is in the non-living column."],
      livingTable,
    ),
    q1(
      "st3a-live-08",
      "foundation",
      "Which of these is a living thing?",
      mcq(["A plastic toy", "A book", "An insect", "A metal spoon"], 2),
      "An insect",
      ["Insects are alive.", "They grow, feed and reproduce."],
    ),
    q1(
      "st3a-live-09",
      "foundation",
      "A baby grows into a grown-up. What does this show?",
      mcq(
        ["It is non-living", "Living things grow", "Only people grow", "It is a toy"],
        1,
      ),
      "Living things grow",
      ["Growing is something living things do.", "Babies, animals and plants all grow."],
    ),
    q1(
      "st3a-live-10",
      "foundation",
      "Which of these needs food and water to stay alive?",
      mcq(["A chair", "A living thing", "A rock", "A door"], 1),
      "A living thing",
      ["Food and water keep living things alive.", "Non-living things do not need them."],
    ),
    q1(
      "st3a-live-11",
      "foundation",
      "A cat gives birth to kittens. What does this show?",
      mcq(
        ["The cat is non-living", "Living things reproduce", "Kittens are toys", "Cats cannot reproduce"],
        1,
      ),
      "Living things reproduce",
      ["Reproducing means making more of their kind.", "It is a sign of life."],
    ),
    q1(
      "st3a-live-12",
      "standard",
      "A car moves from place to place. Is it living? Why?",
      mcq(
        [
          "Yes, because it moves",
          "No, because moving alone does not make something living",
          "Yes, because it uses fuel",
          "No, because it is red",
        ],
        1,
      ),
      "No — moving alone does not make something living",
      [
        "A car does not grow, breathe or reproduce.",
        "We must check all signs of life, not just movement.",
      ],
    ),
    q1(
      "st3a-live-13",
      "standard",
      "Which pair are BOTH living things?",
      mcq(
        ["A rock and a book", "A cat and a maize plant", "A bicycle and a river", "A cloud and a stone"],
        1,
      ),
      "A cat and a maize plant",
      ["Both are alive.", "Each grows, feeds and reproduces."],
    ),
    q1(
      "st3a-live-14",
      "standard",
      "Why is soil a non-living thing even though worms live in it?",
      mcq(
        [
          "Soil is living because worms live in it",
          "Soil itself does not grow or reproduce, though it can hold living things",
          "Soil is alive at night only",
          "Worms make soil living",
        ],
        1,
      ),
      "Soil itself does not grow or reproduce",
      [
        "Soil is made of broken rock and dead matter.",
        "Worms living in it does not make the soil itself alive.",
      ],
    ),
    q1(
      "st3a-live-16",
      "standard",
      "A dead leaf falls from a tree. Is the leaf living or non-living now?",
      mcq(
        ["Living, because it was once alive",
         "Non-living, because it is dead and no longer grows",
         "Living, because it is still green",
         "It changes every hour"],
        1,
      ),
      "Non-living, because it is dead",
      ["A dead leaf does not grow or reproduce.", "It was alive, but is not now."],
    ),
    q1(
      "st3a-live-17",
      "standard",
      "Which of these is living: a robot vacuum cleaner or a real dog?",
      mcq(["The robot", "The real dog", "Both", "Neither"], 1),
      "The real dog",
      ["The robot runs on batteries and cannot reproduce.", "The dog is alive."],
    ),
    q1(
      "st3a-live-19",
      "standard",
      "A seed looks dead and dry, but when planted with water it grows into a plant. What does this tell us?",
      mcq(
        [
          "Seeds are non-living",
          "A living thing can be dormant and still be alive",
          "Seeds are toys",
          "Water makes things alive",
        ],
        1,
      ),
      "A living thing can be dormant and still alive",
      [
        "The seed was alive but sleeping.",
        "Water and warmth woke it up to grow.",
      ],
    ),
    bq({
      key: "st3a-live-20",
      difficulty: "standard",
      prompt: "Name two signs that something is a living thing.",
      answer: text([
        "grows",
        "reproduces",
        "needs food",
        "needs water",
        "breathes",
        "responds",
        "makes food",
        "moves by itself",
      ]),
      finalAnswer: "e.g. It grows and it reproduces",
      steps: [
        ["Name one sign of life", "Growing, feeding, breathing or reproducing.", "M1"],
        ["Name a second sign of life", "Any different correct sign.", "A1"],
      ],
      notes: ["Award one mark per correct sign of life, maximum two."],
    }),
    bq({
      key: "st3a-live-21",
      difficulty: "standard",
      prompt: "Sort these into living and non-living: dog, stone, maize plant, bicycle, butterfly, plastic cup.",
      answer: text([
        "living dog maize plant butterfly",
        "non-living stone bicycle plastic cup",
        "dog maize butterfly living stone bicycle cup non-living",
      ]),
      finalAnswer: "Living: dog, maize plant, butterfly. Non-living: stone, bicycle, plastic cup.",
      steps: [
        ["Sort the living things", "Dog, maize plant and butterfly are alive.", "M1"],
        ["Sort the non-living things", "Stone, bicycle and plastic cup are not.", "A1"],
      ],
      notes: ["Award one mark for each correctly sorted group."],
    }),
    q1(
      "st3a-live-22",
      "standard",
      "Why is a river living or non-living? Choose the best answer.",
      mcq(
        [
          "Living, because water moves",
          "Non-living, because water itself does not grow, breathe or reproduce",
          "Living, because fish live in it",
          "It is living only at night",
        ],
        1,
      ),
      "Non-living — water does not grow or reproduce",
      [
        "Movement and holding fish do not make water alive.",
        "Water shows none of the signs of life.",
      ],
    ),
    q1(
      "st3a-live-24",
      "advanced",
      "Mould grows on old bread and looks fuzzy. Is the mould a living thing?",
      mcq(
        [
          "No, because it has no eyes",
          "Yes, it grows and reproduces, so it is living",
          "No, because bread is food",
          "Only when it is black",
        ],
        1,
      ),
      "Yes — it grows and reproduces",
      ["Mould is a tiny living fungus.", "It shows signs of life even though it looks strange."],
    ),
    q1(
      "st3a-live-25",
      "standard",
      "A cloud floats in the sky and rain falls from it. Why are clouds and rain non-living?",
      mcq(
        [
          "Because they are made of water only",
          "Because they do not grow, feed, breathe or reproduce",
          "Because they are white",
          "Because they fall from the sky",
        ],
        1,
      ),
      "They do not grow, feed, breathe or reproduce",
      ["Clouds and rain are water in the air.", "Water is non-living."],
    ),
    q1(
      "st3a-live-27",
      "standard",
      "A dried maize seed and a fresh maize seed look the same. Which is more likely to be alive and why?",
      mcq(
        [
          "The dried seed, because it is lighter",
          "The fresh seed, because it can still absorb water and grow",
          "Both are equally alive",
          "Neither can be alive",
        ],
        1,
      ),
      "The fresh seed — it can still grow",
      ["A seed that has lost its ability to grow is dead.", "Fresh seeds keep their life."],
    ),
    bq({
      key: "st3a-live-28",
      difficulty: "advanced",
      prompt:
        "Explain why a mosquito is a living thing but a mosquito net is not.",
      answer: text([
        "mosquito lives",
        "grows feeds breathes",
        "net made of material",
        "net does not grow",
        "net cannot reproduce",
      ]),
      finalAnswer:
        "The mosquito eats, breathes, grows and reproduces; the net is made material that does none of these",
      steps: [
        ["Give signs the mosquito is living", "It eats, breathes, grows and reproduces.", "M1"],
        ["Give signs the net is non-living", "It does not grow, feed or reproduce.", "A1"],
        ["Conclude the difference", "Life processes decide living vs non-living.", "A1"],
      ],
      notes: ["Award marks for correct signs of life for each item."],
    }),
    q1(
      "st3a-live-30",
      "standard",
      "Why is it important to know the difference between living and non-living things?",
      mcq(
        [
          "So we can sell them",
          "So we know which need care, food and water, and which do not",
          "It has no use",
          "Only teachers need to know",
        ],
        1,
      ),
      "So we know which need care, food and water",
      ["Living things need feeding, water and care.", "Knowing helps us look after them."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Needs of living things                                          */
/* ------------------------------------------------------------------ */

const needsOfLiving = makeConcept({
  slug: "g3-needs-of-living-things",
  title: "What living things need",
  summary:
    "Name the basic needs of humans, animals and plants: food, water, air, sunlight and shelter.",
  lesson: {
    objectives: [
      "Name the needs of humans, animals and plants",
      "Explain why plants need sunlight, water and air",
      "Say what happens when living things lack their needs",
    ],
    explanation: [
      "All living things need certain things to stay alive. Humans need food, clean water, air to breathe, shelter and rest. Animals need food, water, air and shelter — a cow needs grass and a kraal, a fish needs water to live in.",
      "Plants need water, air, sunlight and nutrients from the soil. Plants make their own food using sunlight, water and air in their leaves — a process called photosynthesis. Without sunlight a plant turns pale and weak; without water it wilts.",
      "If living things do not get their needs, they suffer or die. A person without water gets weak and sick. A plant without water wilts and may die. A chick without food and warmth cannot grow. Taking care of living things means giving them what they need.",
    ],
    keyFacts: [
      {
        title: "Needs of humans and animals",
        statement: "Food, water, air and shelter.",
      },
      {
        title: "Needs of plants",
        statement:
          "Water, air, sunlight and nutrients from the soil; plants make their own food.",
      },
      {
        title: "Without needs",
        statement:
          "Living things weaken, get sick or die when their needs are not met.",
      },
    ],
    workedExample: {
      problem: "Why does a potted plant near a window grow better than one in a dark cupboard?",
      steps: [
        "Plants need sunlight to make food.",
        "The window plant gets sunlight; the cupboard plant does not.",
        "So the window plant grows better.",
      ],
      answer: "Because sunlight lets the plant make food and grow well.",
    },
    commonMistakes: [
      "Thinking plants need food given to them like animals; plants make their own food",
      "Forgetting that plants need air as well as water and sunlight",
      "Thinking animals do not need water or air",
    ],
    realLifeLink:
      "In Kenya, farmers water crops, give animals grass and water, and plant seedlings in sunny shambas. At home we give children food, water and a safe place to sleep.",
    diagrams: [needsTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Basic needs",
      statement:
        "Living things need food, water and air. Humans and animals also need shelter; plants need sunlight and soil nutrients.",
    },
    {
      kind: "principle",
      title: "Photosynthesis",
      statement:
        "Plants use sunlight, water and air to make their own food in their leaves.",
    },
  ],
  questions: [
    q1(
      "st3a-needs-01",
      "foundation",
      "Which of these do humans need to stay alive?",
      mcq(["Only toys", "Food, water and air", "Only sweets", "Only money"], 1),
      "Food, water and air",
      ["Food, water and air keep people alive.", "Shelter and rest are also needed."],
    ),
    q1(
      "st3a-needs-02",
      "foundation",
      "What do plants need to grow well?",
      mcq(["Only toys", "Water, sunlight and air", "Only stones", "Only plastic"], 1),
      "Water, sunlight and air",
      ["Plants need water, sunlight, air and soil nutrients.", "They make their own food."],
    ),
    q1(
      "st3a-needs-03",
      "foundation",
      "What does a cow need to stay alive?",
      mcq(
        ["Only grass, no water", "Food, water and air", "Only a blanket", "Only toys"],
        1,
      ),
      "Food, water and air",
      ["A cow eats grass, drinks water and breathes air.", "It also needs shelter."],
    ),
    q1(
      "st3a-needs-04",
      "foundation",
      "What do we call the food-making process of plants using sunlight?",
      mcq(["Digestion", "Photosynthesis", "Burning", "Sleeping"], 1),
      "Photosynthesis",
      ["Plants use sunlight, water and air to make food.", "This is photosynthesis."],
    ),
    q1(
      "st3a-needs-05",
      "foundation",
      "Why do plants need sunlight?",
      mcq(
        ["To sleep", "To make their own food", "To be pretty only", "To drink water"],
        1,
      ),
      "To make their own food",
      ["Sunlight powers photosynthesis.", "Without sunlight plants cannot make food."],
    ),
    q1(
      "st3a-needs-07",
      "foundation",
      "What happens to a plant that gets no water?",
      mcq(
        ["It grows faster", "It wilts and may die", "It turns to stone", "Nothing happens"],
        1,
      ),
      "It wilts and may die",
      ["Water keeps plants firm and alive.", "No water means the plant suffers."],
    ),
    q1(
      "st3a-needs-08",
      "foundation",
      "Which gas do living things need to breathe?",
      mcq(["Carbon dioxide only", "Air (oxygen)", "Smoke", "Steam"], 1),
      "Air (oxygen)",
      ["We breathe air containing oxygen.", "Plants also need air."],
    ),
    q1(
      "st3a-needs-09",
      "foundation",
      "Look at the needs table. What does a fish live in?",
      mcq(["Air", "Soil", "Water", "A nest"], 2),
      "Water",
      ["Fish live in water.", "The water is their home and gives them air to breathe."],
      needsTable,
    ),
    q1(
      "st3a-needs-10",
      "foundation",
      "What do baby animals need from their mother?",
      mcq(["Only toys", "Food and care", "Only water", "Nothing"], 1),
      "Food and care",
      ["Baby animals need milk or food and protection.", "They cannot find food alone."],
    ),
    q1(
      "st3a-needs-11",
      "foundation",
      "Why do we need shelter?",
      mcq(
        ["To look nice only", "For protection from sun, rain and danger", "Shelter is not needed", "Only to store toys"],
        1,
      ),
      "For protection from sun, rain and danger",
      ["Shelter keeps us safe.", "A house or a kraal gives protection."],
    ),
    q1(
      "st3a-needs-12",
      "standard",
      "Plants make their own food. What do we call this?",
      mcq(
        [
          "Eating like animals",
          "Photosynthesis using sunlight, water and air",
          "Drinking only",
          "Sleeping",
        ],
        1,
      ),
      "Photosynthesis",
      ["Plants use sunlight in their leaves to make food.", "This is why plants need sunlight."],
    ),
    q1(
      "st3a-needs-13",
      "standard",
      "A maize seedling in a dark room turns pale yellow and weak. What is the likely cause?",
      mcq(
        ["Too much water", "Lack of sunlight", "Too much air", "Too much food"],
        1,
      ),
      "Lack of sunlight",
      ["Without sunlight the plant cannot make food.", "It becomes weak and pale."],
    ),
    q1(
      "st3a-needs-15",
      "standard",
      "Why do animals need air?",
      mcq(
        ["To make their fur soft",
         "To breathe and stay alive, like humans",
         "Air is only for flying",
         "They do not need air"],
        1,
      ),
      "To breathe and stay alive",
      ["All animals breathe air or take in oxygen.", "Air is a basic need."],
    ),
    q1(
      "st3a-needs-16",
      "standard",
      "A farmer notices his cows look weak. What should he check first?",
      mcq(
        ["Whether they have enough food, water and shelter",
         "Whether their tails are long",
         "Whether they like toys",
         "Whether they are green"],
        0,
      ),
      "Whether they have enough food, water and shelter",
      ["Weak animals usually lack a basic need.", "Check food, water and shelter first."],
    ),
    q1(
      "st3a-needs-18",
      "standard",
      "What happens if a person does not get enough clean water?",
      mcq(
        ["They grow taller faster",
         "They become weak and can get sick",
         "Nothing happens",
         "They turn into plants"],
        1,
      ),
      "They become weak and can get sick",
      ["Water is needed for the body to work.", "Dehydration makes people ill."],
    ),
    bq({
      key: "st3a-needs-19",
      difficulty: "standard",
      prompt: "Name two needs of plants and say why each is important.",
      answer: text([
        "sunlight makes food",
        "water keeps plant firm",
        "air for breathing",
        "soil nutrients for growth",
        "water photosynthesis",
        "sunlight grow",
      ]),
      finalAnswer: "e.g. Sunlight — plants make food with it; water — keeps the plant firm and helps food-making",
      steps: [
        ["Name a plant need", "Sunlight, water, air or soil nutrients.", "M1"],
        ["Give its importance", "e.g. sunlight lets the plant make food.", "A1"],
        ["Name a second need with importance", "Any other correct pair.", "A1"],
      ],
      notes: ["Award one mark per correct need with a reason."],
    }),
    bq({
      key: "st3a-needs-20",
      difficulty: "standard",
      prompt: "Compare what humans and plants need. Name one need they share and one need that is different.",
      answer: text([
        "share water air",
        "humans eat food",
        "plants make food",
        "plants need sunlight",
        "humans need shelter",
      ]),
      finalAnswer: "e.g. Both need water and air; humans eat food while plants make their own food using sunlight",
      steps: [
        ["Name a shared need", "Water or air.", "M1"],
        ["Name a difference", "Humans eat food; plants make food with sunlight.", "A1"],
      ],
      notes: ["Accept any correct shared need and any correct difference."],
    }),
    q1(
      "st3a-needs-21",
      "standard",
      "Why is a kraal important for cattle?",
      mcq(
        [
          "It makes them grow faster only",
          "It gives shelter and protection from danger and weather",
          "Cattle do not need shelter",
          "It is only for decoration",
        ],
        1,
      ),
      "It gives shelter and protection",
      ["Shelter protects animals from rain, sun and predators.", "A kraal is animal shelter."],
    ),
    q1(
      "st3a-needs-23",
      "standard",
      "A cactus in the desert has thick stems that store water. Why is this useful?",
      mcq(
        [
          "It makes the cactus pretty",
          "It helps the plant survive long periods without rain",
          "It stops the cactus breathing",
          "It is a decoration only",
        ],
        1,
      ),
      "It stores water for dry times",
      ["Desert plants adapt to lack of water.", "The thick stem is a water store."],
    ),
    q1(
      "st3a-needs-24",
      "advanced",
      "Why do plants need air (carbon dioxide) even though animals need air (oxygen) to breathe?",
      mcq(
        [
          "Plants and animals need exactly the same air for the same purpose",
          "Plants take in carbon dioxide to make food; animals take in oxygen to breathe",
          "Plants do not really need air",
          "Air is only for animals",
        ],
        1,
      ),
      "Plants use carbon dioxide for food; animals use oxygen to breathe",
      ["Both need air but use different gases.", "This keeps the balance of nature."],
    ),
    q1(
      "st3a-needs-27",
      "standard",
      "Which is the BEST plan for growing healthy maize in a shamba?",
      mcq(
        [
          "Plant seeds in a dark corner with no water",
          "Plant in a sunny place, water regularly and keep weeds away",
          "Cover the seeds with stones",
          "Plant in a swamp with no sun",
        ],
        1,
      ),
      "Sunny place, regular water, weeds removed",
      ["Maize needs sunlight, water and space.", "Weeds compete for these needs."],
    ),
    bq({
      key: "st3a-needs-28",
      difficulty: "advanced",
      prompt:
        "A puppy is kept in a small dark box with no food or water for a day. Explain what is wrong and what the puppy needs.",
      answer: text([
        "needs food",
        "needs water",
        "needs air",
        "needs light space",
        "needs exercise",
        "needs care",
      ]),
      finalAnswer:
        "The puppy lacks food, water, air and space; it needs these plus care to stay healthy",
      steps: [
        ["List the missing needs", "Food, water, air, light and space.", "M1"],
        ["Explain why each matters", "They keep the puppy alive and healthy.", "A1"],
        ["Suggest what to do", "Give food, water, a bigger clean space and care.", "A1"],
      ],
      notes: ["Award marks for identifying needs and sensible care actions."],
    }),
    bq({
      key: "st3a-needs-29",
      difficulty: "advanced",
      prompt:
        "Explain why plants are important to animals and humans.",
      answer: text([
        "plants make food",
        "animals eat plants",
        "oxygen",
        "shade shelter",
        "humans eat plants",
      ]),
      finalAnswer:
        "Plants make food and oxygen; animals and humans depend on them for food and air",
      steps: [
        ["State plants make food and oxygen", "Photosynthesis produces both.", "M1"],
        ["Link to animals", "Herbivores eat plants; all breathe oxygen.", "A1"],
        ["Link to humans", "We eat plant foods and need the oxygen.", "A1"],
      ],
      notes: ["Accept any correct chain of dependence on plants."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. The sun, moon, stars and day/night                               */
/* ------------------------------------------------------------------ */

const earthAndSky = makeConcept({
  slug: "g3-sun-moon-stars",
  title: "The sun, moon, stars and day and night",
  summary:
    "Describe the sun, moon and stars, and explain what causes day and night.",
  lesson: {
    objectives: [
      "Describe the sun, moon and stars",
      "Explain that Earth turning on its axis causes day and night",
      "Say why the sun seems to rise in the east and set in the west",
    ],
    explanation: [
      "The sun is a star — a huge ball of hot gases that gives us light and warmth. It is the centre of our solar system; Earth and the other planets move around it. The sun is much bigger than Earth and is very far away, which is why it looks small in the sky.",
      "The moon is Earth's natural satellite. It does not make its own light; it shines by reflecting sunlight. The moon seems to change shape — new moon, crescent, half moon and full moon — as it moves around Earth. Stars are huge balls of hot gas far away; they twinkle because their light passes through moving air.",
      "Day and night happen because Earth spins on its axis like a top. The side of Earth facing the sun has daylight; the side turned away is dark — night. As Earth turns, different parts of the world face the sun. The sun seems to rise in the east and set in the west because of this turning.",
    ],
    keyFacts: [
      {
        title: "The sun",
        statement:
          "A star that gives Earth light and warmth; the centre of our solar system.",
      },
      {
        title: "The moon",
        statement:
          "Earth's natural satellite; it shines by reflecting sunlight and changes shape.",
      },
      {
        title: "Day and night",
        statement:
          "Caused by Earth spinning on its axis; the sunlit side has day.",
      },
    ],
    workedExample: {
      problem: "Why do we have day and night?",
      steps: [
        "Earth spins on its axis like a top.",
        "The side facing the sun gets light — day.",
        "The side facing away is dark — night.",
      ],
      answer: "Day and night are caused by Earth turning on its axis.",
    },
    commonMistakes: [
      "Thinking the moon makes its own light; it reflects sunlight",
      "Thinking the sun moves around Earth; Earth turns",
      "Forgetting that stars are also suns, just very far away",
    ],
    realLifeLink:
      "In Kenya we tell time by the position of the sun: morning when it rises in the east, midday when it is overhead, and evening when it sets in the west. At night we see the moon and stars.",
    diagrams: [skyTable, dayNightFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Sun, moon, stars",
      statement:
        "The sun is a star giving light and heat. The moon reflects sunlight. Stars are distant suns that twinkle.",
    },
    {
      kind: "principle",
      title: "Day and night",
      statement:
        "Earth spinning on its axis causes day (facing the sun) and night (facing away).",
    },
  ],
  questions: [
    q1(
      "st3a-sky-01",
      "foundation",
      "What is the sun?",
      mcq(["A planet", "A star", "A moon", "A cloud"], 1),
      "A star",
      ["The sun is a star.", "It gives Earth light and warmth."],
    ),
    q1(
      "st3a-sky-02",
      "foundation",
      "What gives us light and warmth during the day?",
      mcq(["The moon", "The sun", "Stars only", "The wind"], 1),
      "The sun",
      ["The sun gives light and warmth.", "We see by its light."],
    ),
    q1(
      "st3a-sky-03",
      "foundation",
      "Where does the sun appear to rise?",
      mcq(["In the west", "In the east", "In the south only", "It does not move"], 1),
      "In the east",
      ["The sun rises in the east.", "This is due to Earth's turning."],
    ),
    q1(
      "st3a-sky-04",
      "foundation",
      "Where does the sun appear to set?",
      mcq(["In the east", "In the west", "In the north only", "It stays up"], 1),
      "In the west",
      ["The sun sets in the west.", "That is the end of daylight."],
    ),
    q1(
      "st3a-sky-05",
      "foundation",
      "What causes day and night?",
      mcq(
        ["The sun going to sleep", "Earth turning on its axis", "Clouds covering the sun", "The moon blocking the sun"],
        1,
      ),
      "Earth turning on its axis",
      ["Earth spins like a top.", "The sunlit side has day; the dark side has night."],
    ),
    q1(
      "st3a-sky-06",
      "foundation",
      "What is the moon?",
      mcq(
        ["A star", "A planet", "Earth's natural satellite", "A cloud of gas"],
        2,
      ),
      "Earth's natural satellite",
      ["The moon moves around Earth.", "It is not a star."],
    ),
    q1(
      "st3a-sky-07",
      "foundation",
      "Where does the moon's light come from?",
      mcq(
        ["It makes its own light like the sun",
         "It reflects sunlight",
         "It burns like fire",
         "It is made of light"],
        1,
      ),
      "It reflects sunlight",
      ["The moon does not make its own light.", "Sunlight bounces off its surface."],
    ),
    q1(
      "st3a-sky-09",
      "foundation",
      "Look at the sky table. Which object gives light and warmth to Earth?",
      mcq(["Moon", "Sun", "Stars", "Clouds"], 1),
      "Sun",
      ["The sun gives light and warmth.", "It is the source of Earth's energy from the sky."],
      skyTable,
    ),
    q1(
      "st3a-sky-10",
      "foundation",
      "What do we call the shape of the moon when it looks fully round?",
      mcq(["New moon", "Full moon", "Half moon", "Crescent moon"], 1),
      "Full moon",
      ["A full moon looks like a complete circle.", "Moon shapes change as it moves around Earth."],
    ),
    q1(
      "st3a-sky-11",
      "foundation",
      "Which is bigger: the sun or the Earth?",
      mcq(["Earth is bigger", "The sun is much bigger", "They are the same", "The moon is biggest"], 1),
      "The sun is much bigger",
      ["The sun is a huge star.", "Earth is much smaller than the sun."],
    ),
    q1(
      "st3a-sky-12",
      "standard",
      "Why do stars appear to twinkle?",
      mcq(
        [
          "They are blinking like eyes",
          "Their light passes through moving air in the atmosphere",
          "They are very close to us",
          "They are made of fireflies",
        ],
        1,
      ),
      "Their light passes through moving air",
      ["Moving air bends the starlight.", "This makes stars seem to twinkle."],
    ),
    q1(
      "st3a-sky-13",
      "standard",
      "If you travel to a place where it is night, where must you be?",
      mcq(
        ["On the side of Earth facing away from the sun",
         "On the moon only",
         "Inside a cloud",
         "Under the ground"],
        0,
      ),
      "On the side of Earth facing away from the sun",
      ["Night happens where sunlight cannot reach.", "Earth's turning brings different places into darkness."],
    ),
    q1(
      "st3a-sky-14",
      "standard",
      "The moon sometimes looks like a thin curve called a crescent. What does this show?",
      mcq(
        [
          "The moon is broken",
          "We see only part of the moon lit by the sun at different positions",
          "The moon is sleeping",
          "Clouds eat the moon",
        ],
        1,
      ),
      "We see only part of the moon lit at different positions",
      ["The moon changes shape as it moves around Earth.", "Different amounts of its sunlit side face us."],
    ),
    q1(
      "st3a-sky-15",
      "standard",
      "Why can we not see stars during the day?",
      mcq(
        [
          "Stars only exist at night",
          "The sun's light is too bright and hides the faint starlight",
          "Stars go to sleep",
          "Clouds cover all stars",
        ],
        1,
      ),
      "The sun's light is too bright",
      ["Stars are always there.", "Daylight is too bright to see them."],
    ),
    q1(
      "st3a-sky-16",
      "standard",
      "What is the sun's relationship to the planets?",
      mcq(
        ["The sun orbits the planets",
         "The planets move around the sun",
         "The sun is a planet too",
         "Planets and sun are unrelated"],
        1,
      ),
      "The planets move around the sun",
      ["The sun is the centre of our solar system.", "Earth and other planets orbit it."],
    ),
    bq({
      key: "st3a-sky-18",
      difficulty: "standard",
      prompt: "Name two differences between the sun and the moon.",
      answer: text([
        "sun makes light moon reflects",
        "sun is star moon satellite",
        "sun gives heat moon does not",
        "sun bigger moon smaller",
      ]),
      finalAnswer: "e.g. The sun makes its own light and is a star; the moon reflects sunlight and orbits Earth",
      steps: [
        ["State one difference", "e.g. sun makes light, moon reflects it.", "M1"],
        ["State a second difference", "e.g. sun is a star; moon is a satellite.", "A1"],
      ],
      notes: ["Award one mark per correct difference."],
    }),
    bq({
      key: "st3a-sky-19",
      difficulty: "standard",
      prompt: "Explain why we cannot see the stars during the day.",
      answer: text([
        "sun too bright",
        "stars always there",
        "starlight faint",
        "daylight hides them",
      ]),
      finalAnswer: "Stars are always present but the sun's bright light hides their faint light during the day",
      steps: [
        ["Say stars are always there", "They do not disappear in daytime.", "M1"],
        ["Explain why hidden", "The sun's light is too bright to see faint starlight.", "A1"],
      ],
      notes: ["Accept answers that mention brightness of daylight."],
    }),
    q1(
      "st3a-sky-21",
      "standard",
      "A shadow is shortest at midday and longest early morning. Why?",
      mcq(
        [
          "The sun is a different size",
          "The sun is highest at midday, so shadows are shorter",
          "Shadows only happen at night",
          "The moon makes shadows"],
        1,
      ),
      "The sun is highest at midday",
      ["A high sun makes short shadows.", "A low sun near sunrise makes long shadows."],
    ),
    q1(
      "st3a-sky-22",
      "advanced",
      "If Earth did not turn on its axis, what would happen to day and night?",
      mcq(
        [
          "Nothing would change",
          "One side of Earth would always have day and the other always night",
          "There would be no sun",
          "Day and night would swap every hour"],
        1,
      ),
      "One side would always have day, the other always night",
      ["Earth's turning is what moves the daylight.", "Without turning, each place would keep the same light."],
    ),
    bq({
      key: "st3a-sky-25",
      difficulty: "standard",
      prompt:
        "A student says 'the sun moves around the Earth, which is why we have day and night.' Correct this statement.",
      answer: text([
        "earth turns",
        "sun does not move around earth",
        "earth spins on axis",
        "sunlit side day",
        "dark side night",
      ]),
      finalAnswer:
        "The sun does not move around Earth; Earth turns on its axis, so different sides face the sun, causing day and night",
      steps: [
        ["Identify the error", "It is Earth that turns, not the sun moving around Earth.", "M1"],
        ["Explain correctly", "Earth spins on its axis; the sunlit side has day.", "A1"],
        ["Link to day and night", "Different places face the sun as Earth turns.", "A1"],
      ],
      notes: ["Award marks for correcting the direction of motion and explaining the cause."],
    }),
    q1(
      "st3a-sky-27",
      "advanced",
      "A solar eclipse happens when the moon passes between the sun and Earth. Why can the moon block the sun?",
      mcq(
        [
          "The moon is bigger than the sun",
          "From Earth, the moon and sun appear to be about the same size even though the sun is much bigger and farther away",
          "The moon makes its own light",
          "The sun moves behind the moon"],
        1,
      ),
      "They appear the same size from Earth",
      ["Distance makes the huge sun look the same size as the moon.", "So the moon can cover the sun's disc briefly."],
    ),
    bq({
      key: "st3a-sky-28",
      difficulty: "standard",
      prompt:
        "Describe what happens in Kenya from sunrise to sunset in terms of the sun's position.",
      answer: text([
        "sun rises east",
        "sun moves across sky",
        "sun highest midday",
        "sun sets west",
        "shadows change",
      ]),
      finalAnswer:
        "The sun rises in the east, climbs high at midday, and sets in the west, changing shadows all day",
      steps: [
        ["Describe sunrise", "Sun appears in the east.", "M1"],
        ["Describe midday", "Sun is high overhead; shadows shortest.", "A1"],
        ["Describe sunset", "Sun sets in the west; shadows lengthen.", "A1"],
      ],
      notes: ["Award marks for a correct east-to-west description."],
    }),
    q1(
      "st3a-sky-29",
      "advanced",
      "Why is it dangerous to look directly at the sun?",
      mcq(
        [
          "The sun is only bright at noon",
          "The sun's strong light and heat can damage our eyes",
          "The sun is made of fire",
          "Looking at the sun makes you sleepy",
        ],
        1,
      ),
      "The sun's strong light and heat can damage eyes",
      ["Sunlight is very powerful.", "Never look directly at the sun."],
    ),
    q1(
      "st3a-sky-30",
      "advanced",
      "Two students in Kenya say it is 'night' at the same time. One is in Nairobi and the other in Mombasa. What does this show?",
      mcq(
        [
          "Only Nairobi has night",
          "When it is night in one part of Kenya, it is night everywhere on Earth's night side at that time",
          "Mombasa has no night",
          "Night only happens in cold places"],
        1,
      ),
      "Night is the same everywhere at the same moment",
      ["Earth's turning brings night to all places on the dark side together.", "Time zones differ, but day/night is shared."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Caring for the environment                                      */
/* ------------------------------------------------------------------ */

const environmentCare = makeConcept({
  slug: "g3-caring-for-environment",
  title: "Caring for the environment",
  summary:
    "Describe how to keep the environment clean and healthy: no littering, planting trees, saving water and energy.",
  lesson: {
    objectives: [
      "Explain why we must keep the environment clean",
      "Name ways to care for the environment: planting trees, saving water, saving energy, not littering",
      "Describe the harm caused by littering and cutting trees",
    ],
    explanation: [
      "The environment is everything around us — air, water, soil, plants, animals and the places we live. A clean, healthy environment keeps people and animals well. Dirty environments spread disease: rubbish attracts flies and mosquitoes that carry germs.",
      "We care for the environment by not littering — putting rubbish in bins or pits. We plant trees because they give us air, shade, fruit and hold soil. We save water by closing taps, harvesting rain and not wasting it. We save energy by switching off unused lights and using less firewood.",
      "Cutting trees carelessly causes soil erosion, floods and less rainfall. Plastic waste does not rot easily and can harm animals that eat it. When we all care for the environment — at home, at school and in the community — we protect our health and the health of the planet.",
    ],
    keyFacts: [
      {
        title: "Clean environment",
        statement:
          "A clean environment prevents disease and keeps people and animals healthy.",
      },
      {
        title: "Ways to care",
        statement:
          "Do not litter, plant trees, save water and save energy.",
      },
      {
        title: "Harm of neglect",
        statement:
          "Littering spreads disease; cutting trees causes erosion and floods.",
      },
    ],
    workedExample: {
      problem: "Why should we plant trees around our school?",
      steps: [
        "Trees give shade and clean air.",
        "They hold soil and make the place beautiful.",
        "So planting trees cares for the environment.",
      ],
      answer: "Trees give air, shade and hold soil, making the environment healthy.",
    },
    commonMistakes: [
      "Thinking one person cannot make a difference; every action helps",
      "Throwing rubbish anywhere because 'someone will clean it'",
      "Thinking plastic rubbish rots like food waste",
    ],
    realLifeLink:
      "In Kenya, many schools have tree-planting days, communities clean rivers and streets, and families harvest rainwater in tanks. The 'Jangwani' clean-up campaigns show how communities care for the environment.",
    diagrams: [wasteTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Environment",
      statement:
        "The environment is everything around us: air, water, soil, plants, animals and our surroundings.",
    },
    {
      kind: "principle",
      title: "Environmental care",
      statement:
        "We keep the environment healthy by not littering, planting trees, saving water and saving energy.",
    },
  ],
  questions: [
    q1(
      "st3a-env-01",
      "foundation",
      "What is the environment?",
      mcq(
        [
          "Only the school buildings",
          "Everything around us: air, water, soil, plants and animals",
          "Only the weather",
          "Only people",
        ],
        1,
      ),
      "Everything around us",
      ["The environment includes air, water, soil, plants and animals.", "It is our surroundings."],
    ),
    q1(
      "st3a-env-02",
      "foundation",
      "Where should we throw rubbish?",
      mcq(["On the ground", "In a bin or rubbish pit", "Into the river", "Under the desk"], 1),
      "In a bin or rubbish pit",
      ["Bins keep the environment clean.", "Littering spreads disease."],
    ),
    q1(
      "st3a-env-03",
      "foundation",
      "Why do we plant trees?",
      mcq(
        ["Only to look nice",
         "For air, shade, fruit and to hold the soil",
         "Trees are toys",
         "To block the sun only"],
        1,
      ),
      "For air, shade, fruit and soil",
      ["Trees give oxygen, shade and fruit.", "Their roots hold soil."],
    ),
    q1(
      "st3a-env-04",
      "foundation",
      "What should you do with a plastic bottle after drinking?",
      mcq(
        ["Throw it anywhere",
         "Keep it for recycling or put it in a bin",
         "Burn it in the house",
         "Hide it under the bed"],
        1,
      ),
      "Keep it for recycling or bin it",
      ["Plastic can be recycled.", "Binning it keeps the environment clean."],
    ),
    q1(
      "st3a-env-05",
      "foundation",
      "Which of these is a way to save water?",
      mcq(
        ["Leave taps running",
         "Close taps when not using water",
         "Pour water on the road",
         "Wash cars with a running hose all day"],
        1,
      ),
      "Close taps when not using water",
      ["Closing taps stops wastage.", "Saving water helps everyone."],
    ),
    q1(
      "st3a-env-07",
      "foundation",
      "Which of these is good for the environment?",
      mcq(
        ["Cutting all trees",
         "Planting trees",
         "Throwing plastic in rivers",
         "Leaving lights on all night"],
        1,
      ),
      "Planting trees",
      ["Trees clean air and hold soil.", "They are good for the environment."],
    ),
    q1(
      "st3a-env-08",
      "foundation",
      "Why should we switch off lights when leaving a room?",
      mcq(
        ["To save electricity", "To make the room darker", "Lights are toys", "It does not matter"],
        0,
      ),
      "To save electricity",
      ["Switching off saves energy.","Saving energy helps the environment and lowers bills."],
    ),
    q1(
      "st3a-env-09",
      "foundation",
      "Look at the waste table. What should we do with vegetable peels?",
      mcq(["Burn them in class", "Use as compost or animal feed", "Throw in the river", "Keep in the desk"], 1),
      "Use as compost or animal feed",
      ["Food waste can become compost.", "It can also feed animals."],
      wasteTable,
    ),
    q1(
      "st3a-env-10",
      "foundation",
      "A dirty environment can cause which problem?",
      mcq(["Better health", "Disease from germs", "More rain", "Nothing bad"], 1),
      "Disease from germs",
      ["Rubbish attracts flies and mosquitoes.", "These carry germs that cause disease."],
    ),
    q1(
      "st3a-env-11",
      "foundation",
      "What does 'reduce, reuse, recycle' mean?",
      mcq(
        ["Only recycle",
         "Use less, use things again, and make new things from waste",
         "Throw everything away",
         "Buy more things"],
        1,
      ),
      "Use less, use again, recycle waste",
      ["Reduce means use less.", "Reuse and recycle cut waste."],
    ),
    q1(
      "st3a-env-12",
      "standard",
      "Why is plastic rubbish harmful to the environment?",
      mcq(
        [
          "Plastic is too heavy to carry",
          "Plastic does not rot easily and can harm animals that eat it",
          "Plastic makes rain fall",
          "Plastic is good for fish",
        ],
        1,
      ),
      "Plastic does not rot and can harm animals",
      ["Plastic stays in the environment for a long time.", "Animals may swallow it and get sick."],
    ),
    q1(
      "st3a-env-13",
      "standard",
      "What can happen if too many trees are cut down?",
      mcq(
        ["The soil becomes richer",
         "Soil erosion, floods and less clean air can happen",
         "Rain will never stop",
         "Animals will have more food"],
        1,
      ),
      "Soil erosion, floods and less clean air",
      ["Tree roots hold soil in place.", "Without trees, soil washes away and floods increase."],
    ),
    q1(
      "st3a-env-14",
      "standard",
      "Your class wants to make the school compound clean. What is the BEST first step?",
      mcq(
        ["Blame the pupils",
         "Provide bins and teach everyone to use them",
         "Leave rubbish where it falls",
         "Burn all rubbish in the open"],
        1,
      ),
      "Provide bins and teach everyone to use them",
      ["Bins make it easy to dispose of waste properly.", "Teaching changes behaviour."],
    ),
    q1(
      "st3a-env-15",
      "standard",
      "Why do we harvest rainwater in Kenya?",
      mcq(
        ["To make clouds angry",
         "To save water for dry times and reduce reliance on scarce sources",
         "Rainwater is only for fish",
         "To waste water faster"],
        1,
      ),
      "To save water for dry times",
      ["Rainwater can be stored in tanks.", "It helps during dry seasons."],
    ),
    q1(
      "st3a-env-16",
      "standard",
      "A pupil drops a sweet wrapper on the school field. What should happen?",
      mcq(
        ["Leave it; someone else will pick it",
         "Pick it up and put it in a bin",
         "Bury it in the flower bed",
         "Throw it in the river"],
        1,
      ),
      "Pick it up and put it in a bin",
      ["Everyone should keep their surroundings clean.", "Binning waste prevents litter."],
    ),
    bq({
      key: "st3a-env-17",
      difficulty: "standard",
      prompt: "Name two ways you can care for the environment at home.",
      answer: text([
        "plant trees",
        "do not litter",
        "save water",
        "save electricity",
        "recycle waste",
        "keep compound clean",
      ]),
      finalAnswer: "e.g. Planting trees and saving water",
      steps: [
        ["Name one way", "Any correct environmental action.", "M1"],
        ["Name a second way", "Any different correct action.", "A1"],
      ],
      notes: ["Award one mark per correct action, maximum two."],
    }),
    bq({
      key: "st3a-env-18",
      difficulty: "standard",
      prompt: "Explain why littering is bad for the environment and for people.",
      answer: text([
        "dirty place",
        "germs disease",
        "flies mosquitoes",
        "water pollution",
        "animals harmed",
      ]),
      finalAnswer:
        "Litter makes places dirty, spreads disease through flies and mosquitoes, and can pollute water and harm animals",
      steps: [
        ["Give one harm", "Dirtiness, disease or polluted water.", "M1"],
        ["Explain the link", "e.g. rubbish attracts disease carriers.", "A1"],
        ["Give a second harm", "Any other correct harm.", "A1"],
      ],
      notes: ["Award marks for harm plus a correct explanation."],
    }),
    q1(
      "st3a-env-21",
      "advanced",
      "A community wants to reduce flooding in a town. Which environmental action would help most?",
      mcq(
        [
          "Build more plastic bags",
          "Plant trees and clear blocked drains",
          "Burn more rubbish",
          "Cut all the trees for firewood"],
        1,
      ),
      "Plant trees and clear blocked drains",
      ["Trees absorb water and hold soil.", "Blocked drains cause floods."],
    ),
    q1(
      "st3a-env-22",
      "standard",
      "Which is the BEST way to deal with food waste at home?",
      mcq(
        [
          "Burn it in the kitchen",
          "Compost it or feed it to animals",
          "Throw it in the river",
          "Hide it under the bed"],
        1,
      ),
      "Compost it or feed it to animals",
      ["Food waste can be turned into useful compost.", "Animals can eat some scraps."],
    ),
    q1(
      "st3a-env-23",
      "advanced",
      "Why is it better to use a 'jiko' (energy-saving stove) than an open fire for cooking?",
      mcq(
        [
          "It looks nicer only",
          "It uses less firewood and produces less smoke, saving trees and protecting health",
          "It cooks slower only",
          "It uses more charcoal"],
        1,
      ),
      "It saves firewood and reduces smoke",
      ["Efficient stoves need less fuel.", "Less smoke means healthier families."],
    ),
    bq({
      key: "st3a-env-25",
      difficulty: "advanced",
      prompt:
        "Explain the chain: cutting trees → less rain retention → flooding. Why does this matter for people?",
      answer: text([
        "trees hold water",
        "roots absorb rain",
        "less trees more runoff",
        "floods damage homes",
        "less clean air",
      ]),
      finalAnswer:
        "Trees hold water and soil; without them rain runs off causing floods that damage homes and farmland",
      steps: [
        ["Explain tree role", "Tree roots hold soil and absorb rainwater.", "M1"],
        ["Link to flooding", "Without trees, rain runs off quickly causing floods.", "A1"],
        ["State impact on people", "Floods damage homes, farms and can cause disease.", "A1"],
      ],
      notes: ["Accept any correct chain linking deforestation to floods."],
    }),
    q1(
      "st3a-env-26",
      "standard",
      "Which action benefits BOTH the environment and saves money for a family?",
      mcq(
        [
          "Buying new shoes every week",
          "Using solar lights instead of kerosene lamps",
          "Leaving all lights on",
          "Throwing food waste away daily"],
        1,
      ),
      "Using solar lights instead of kerosene lamps",
      ["Solar lights need no fuel, saving money.", "They also reduce pollution."],
    ),
    bq({
      key: "st3a-env-28",
      difficulty: "advanced",
      prompt:
        "Plan a 'Clean-Up Day' for your school compound. List three activities and one benefit.",
      answer: text([
        "collect rubbish",
        "plant trees",
        "clean drains",
        "paint bins",
        "clean compound",
        "healthier",
      ]),
      finalAnswer:
        "e.g. Collect rubbish, plant trees and clean drains — this keeps the school clean and healthy",
      steps: [
        ["List activity one", "e.g. collect litter into bins.", "M1"],
        ["List activity two", "e.g. plant trees or clean drains.", "A1"],
        ["Give a benefit", "Cleaner, healthier environment.", "A1"],
      ],
      notes: ["Award marks for two activities plus a benefit."],
    }),
    q1(
      "st3a-env-30",
      "advanced",
      "Which statement BEST describes a healthy environment?",
      mcq(
        [
          "One with lots of rubbish",
          "One that is clean, has trees, clean air and water, and supports living things",
          "One with no plants or animals",
          "One that is always dark"],
        1,
      ),
      "Clean, with trees, clean air and water, supporting life",
      ["A healthy environment supports all living things.", "Cleanliness and green cover are signs of health."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Energy sources and push/pull forces                             */
/* ------------------------------------------------------------------ */

const energyAndForces = makeConcept({
  slug: "g3-energy-and-forces",
  title: "Energy sources and push and pull",
  summary:
    "Name sources of energy — sun, wind, water, fire and electricity — and describe push and pull forces.",
  lesson: {
    objectives: [
      "Name sources of energy: sunlight, wind, water, fire and electricity",
      "Give examples of how each source of energy is used",
      "Describe push and pull forces with examples",
      "Say why we should save energy",
    ],
    explanation: [
      "Energy is what makes things happen — it makes things move, cook, light and work. We get energy from many sources. The sun gives light and warmth; we use it to dry clothes, grow crops and power solar panels. Wind moves windmills and sailing boats. Flowing water turns turbines at dams to make electricity.",
      "Fire (from firewood or charcoal) gives heat for cooking and warmth. Electricity powers lights, radios, TVs and machines; it can come from dams, generators or solar panels. Some sources, like sunlight and wind, renew themselves and will not run out soon. Firewood and charcoal can run out because trees take long to grow.",
      "A force is a push or a pull. We push a wheelbarrow, pull a rope, kick a ball and open a door. Forces make objects move, stop, change direction or change shape. We must use energy carefully: switch off lights, use efficient stoves and choose renewable sources like solar and wind when we can.",
    ],
    keyFacts: [
      {
        title: "Energy sources",
        statement:
          "Sunlight, wind, water, fire and electricity are sources of energy.",
      },
      {
        title: "Renewable vs not",
        statement:
          "Sunlight, wind and water renew; firewood and charcoal can run out.",
      },
      {
        title: "Push and pull",
        statement:
          "Forces are pushes and pulls that make objects move, stop or change.",
      },
    ],
    workedExample: {
      problem: "A solar panel on a roof powers lights at night. Which source of energy is used and is it renewable?",
      steps: [
        "Solar panels use sunlight.",
        "Sunlight is a renewable source — it does not run out.",
        "So the energy source is sunlight, and it is renewable.",
      ],
      answer: "Sunlight — a renewable source of energy.",
    },
    commonMistakes: [
      "Thinking electricity is a natural source; it is often made from other sources",
      "Confusing wind and water as the same source",
      "Thinking only big machines use energy; our bodies and simple tools use it too",
    ],
    realLifeLink:
      "In Kenya, solar panels light homes, wind pumps draw water, hydroelectric dams like Masinga make electricity, and jikos cook food. We push wheelbarrows at the market and pull ropes to fetch water.",
    diagrams: [
      energyTable,
      img(
        IMG.energySources,
        "Sources of energy",
        "The sun, wind, water and fire all give us energy.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Energy",
      statement:
        "Energy is what makes things happen: it makes objects move, produces heat, light and sound.",
    },
    {
      kind: "principle",
      title: "Sources of energy",
      statement:
        "We get energy from sunlight, wind, water, fire and electricity; some sources renew and some do not.",
    },
  ],
  questions: [
    q1(
      "st3a-energy-01",
      "foundation",
      "What is energy?",
      mcq(
        [
          "Something only machines have",
          "What makes things happen — movement, heat, light and work",
          "A kind of food",
          "Only electricity",
        ],
        1,
      ),
      "What makes things happen",
      ["Energy causes movement, heat, light and work.", "We get it from many sources."],
    ),
    q1(
      "st3a-energy-02",
      "foundation",
      "Which of these is a source of energy?",
      mcq(["A stone", "The sun", "A book", "A shoe"], 1),
      "The sun",
      ["The sun gives light and warmth — energy.", "It is a natural source."],
    ),
    q1(
      "st3a-energy-03",
      "foundation",
      "What do windmills use to do work?",
      mcq(["Sunlight only", "Wind", "Water only", "Coal only"], 1),
      "Wind",
      ["Wind pushes the blades of a windmill.", "Wind is a source of energy."],
    ),
    q1(
      "st3a-energy-04",
      "foundation",
      "Which source gives heat for cooking in many Kenyan homes?",
      mcq(["Sunlight only", "Fire (firewood or charcoal)", "Wind", "Rain"], 1),
      "Fire (firewood or charcoal)",
      ["Fire gives heat for cooking.", "Firewood and charcoal are fuels."],
    ),
    q1(
      "st3a-energy-05",
      "foundation",
      "What powers a radio or a light bulb at home?",
      mcq(["Wind", "Electricity", "Rain", "Soil"], 1),
      "Electricity",
      ["Electricity powers lights and appliances.", "It can come from dams or solar panels."],
    ),
    q1(
      "st3a-energy-06",
      "foundation",
      "A push or a pull is called what?",
      mcq(["Energy only", "A force", "A material", "A machine"], 1),
      "A force",
      ["Pushes and pulls are forces.", "They make things move or change."],
    ),
    q1(
      "st3a-energy-07",
      "foundation",
      "Which of these is a push?",
      mcq(
        ["Pulling a rope towards you",
         "Kicking a ball away from you",
         "Opening a door towards you",
         "Drawing water up a well"],
        1,
      ),
      "Kicking a ball away from you",
      ["Kicking pushes the ball away.", "Pushes move things away from you."],
    ),
    q1(
      "st3a-energy-09",
      "foundation",
      "Look at the energy table. Which source is renewable?",
      mcq(["Firewood", "Sunlight", "Charcoal", "Kerosene"], 1),
      "Sunlight",
      ["Sunlight renews every day.", "It will not run out soon."],
      energyTable,
    ),
    q1(
      "st3a-energy-10",
      "foundation",
      "Solar panels on a roof use which energy source?",
      mcq(["Wind", "Water", "Sunlight", "Fire"], 2),
      "Sunlight",
      ["Solar panels capture sunlight.", "They turn it into electricity."],
    ),
    q1(
      "st3a-energy-11",
      "foundation",
      "Which of these uses wind energy?",
      mcq(["A solar cooker", "A sailing boat", "A jiko", "A candle"], 1),
      "A sailing boat",
      ["Wind fills the sails of a boat.", "Wind is a natural energy source."],
    ),
    q1(
      "st3a-energy-12",
      "standard",
      "Why is it important to save energy?",
      mcq(
        [
          "Energy is unlimited and free",
          "Some sources can run out and saving reduces cost and pollution",
          "Saving energy makes things slower only",
          "It does not matter"],
        1,
      ),
      "Sources can run out and saving reduces cost and pollution",
      ["Firewood and charcoal take long to replace.", "Saving also lowers bills and pollution."],
    ),
    q1(
      "st3a-energy-13",
      "standard",
      "Which is a renewable source of energy?",
      mcq(["Charcoal", "Firewood", "Wind", "Petrol"], 2),
      "Wind",
      ["Wind renews naturally and does not run out.", "Charcoal and firewood take long to grow."],
    ),
    q1(
      "st3a-energy-14",
      "standard",
      "A dam like Masinga uses which energy source to make electricity?",
      mcq(["Sunlight", "Wind", "Flowing water", "Fire"], 2),
      "Flowing water",
      ["Dams use water flowing through turbines.", "This is called hydroelectric power."],
    ),
    q1(
      "st3a-energy-15",
      "standard",
      "Which action uses the least energy?",
      mcq(
        ["Leaving lights on all night",
         "Using a solar lamp instead of a kerosene lamp",
         "Cooking with an open fire all day",
         "Running the TV all day unused"],
        1,
      ),
      "Using a solar lamp instead of kerosene",
      ["Solar lamps need no fuel.", "They save energy and money."],
    ),
    bq({
      key: "st3a-energy-16",
      difficulty: "standard",
      prompt: "Name two sources of energy and give one example of how each is used.",
      answer: text([
        "sunlight solar panels",
        "wind windmill",
        "water dam",
        "firewood cooking",
        "electricity lights",
        "wind sailing",
      ]),
      finalAnswer: "e.g. Sunlight — solar panels; wind — windmills",
      steps: [
        ["Name a source with a use", "e.g. sunlight and solar panels.", "M1"],
        ["Name a second source with a use", "e.g. wind and windmills.", "A1"],
      ],
      notes: ["Award one mark per correct source-use pair."],
    }),
    bq({
      key: "st3a-energy-17",
      difficulty: "standard",
      prompt: "Give two examples of push forces and two examples of pull forces.",
      answer: text([
        "push kick",
        "push wheelbarrow",
        "push swing",
        "pull rope",
        "pull door",
        "pull bucket",
      ]),
      finalAnswer: "e.g. Push — kick a ball, push a wheelbarrow. Pull — pull a rope, pull a door",
      steps: [
        ["Give two pushes", "Kicking, pushing a wheelbarrow, pushing a swing.", "M1"],
        ["Give two pulls", "Pulling a rope, door, bucket or swing.", "A1"],
      ],
      notes: ["Award marks for correct push and pull examples."],
    }),
    q1(
      "st3a-energy-18",
      "standard",
      "What can a force make an object do?",
      mcq(
        [
          "Only stay still",
          "Move, stop, change direction or change shape",
          "Disappear",
          "Become alive"],
        1,
      ),
      "Move, stop, change direction or shape",
      ["Forces cause motion and changes.", "Pushes and pulls are forces."],
    ),
    q1(
      "st3a-energy-19",
      "standard",
      "Why is firewood not a renewable source?",
      mcq(
        [
          "It is too heavy",
          "Trees take a long time to grow, so firewood can run out",
          "It is too cheap",
          "It does not burn"],
        1,
      ),
      "Trees take long to grow; firewood can run out",
      ["Renewable sources replace themselves quickly.", "Trees grow slowly, so firewood is limited."],
    ),
    q1(
      "st3a-energy-20",
      "standard",
      "A wind pump draws water from a borehole. What energy source does it use?",
      mcq(["Sunlight", "Fire", "Wind", "Electricity only"], 2),
      "Wind",
      ["Wind turns the pump blades.", "Wind energy lifts the water."],
    ),
    q1(
      "st3a-energy-22",
      "standard",
      "Why is solar energy a good choice for many Kenyan homes?",
      mcq(
        [
          "It is the only energy source",
          "Kenya gets plenty of sunlight, solar is renewable and needs no fuel",
          "It works only at night",
          "It is the cheapest to install always"],
        1,
      ),
      "Kenya has plenty of sunlight; solar is renewable",
      ["Solar suits sunny climates like Kenya.", "No fuel cost after installation."],
    ),
    bq({
      key: "st3a-energy-25",
      difficulty: "advanced",
      prompt:
        "Compare solar energy and firewood as sources of energy. Give one advantage of each.",
      answer: text([
        "solar renewable",
        "solar no smoke",
        "firewood cheap",
        "firewood easy",
        "solar needs panels",
      ]),
      finalAnswer:
        "Solar is renewable and clean; firewood is cheap and easy to get but can run out and causes smoke",
      steps: [
        ["Give a solar advantage", "Renewable, clean, no fuel cost.", "M1"],
        ["Give a firewood advantage", "Cheap and easy to obtain.", "A1"],
        ["Note a firewood disadvantage", "Can run out; smoke harms health.", "A1"],
      ],
      notes: ["Award marks for correct comparison points."],
    }),
    q1(
      "st3a-energy-27",
      "advanced",
      "Why do we say electricity is a 'secondary' source of energy?",
      mcq(
        [
          "It is made in schools",
          "It is often produced from other sources like water, sun, wind or fuel",
          "It is only used at night",
          "It cannot be stored"],
        1,
      ),
      "It is produced from other sources",
      ["Electricity is generated from primary sources.", "Dams, solar and generators all make it."],
    ),
    bq({
      key: "st3a-energy-28",
      difficulty: "advanced",
      prompt:
        "Explain why a force is needed to move a ball, and give two examples of forces at home.",
      answer: text([
        "force changes motion",
        "kick ball",
        "pull door",
        "push swing",
        "kick push",
      ]),
      finalAnswer:
        "A force (push or pull) changes the ball's motion; examples: kicking a ball, pulling a door",
      steps: [
        ["Define the role of force", "A push or pull makes objects move or change.", "M1"],
        ["Give example one", "Kicking a ball or pushing a swing.", "A1"],
        ["Give example two", "Pulling a door or rope.", "A1"],
      ],
      notes: ["Award marks for definition plus two examples."],
    }),
    q1(
      "st3a-energy-30",
      "advanced",
      "A moving bicycle stops when you stop pedalling on a rough path. What force helped it stop?",
      mcq(
        [
          "Magnetism",
          "Friction between tyres and the rough surface",
          "Gravity pulling it up",
          "Electricity"],
        1,
      ),
      "Friction between tyres and the rough surface",
      ["Friction is a force that opposes motion.", "Rough surfaces create more friction."],
    ),
  ],
});

export const scitech3ExpandA: StrandSeed = {
  slug: "living-things-environment-energy",
  title: "Living Things, Environment and Energy",
  subStrands: [
    {
      slug: "living-things",
      title: "Living Things",
      description:
        "Living and non-living things, and the needs of humans, animals and plants.",
      concepts: [livingThings, needsOfLiving],
    },
    {
      slug: "environment-and-energy",
      title: "Environment and Energy",
      description:
        "The sun, moon and stars; caring for the environment; and sources of energy with push and pull forces.",
      concepts: [earthAndSky, environmentCare, energyAndForces],
    },
  ],
};
