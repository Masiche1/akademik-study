import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import {
  IMG,
  flow,
  img,
  makeConcept,
  net,
  ring,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Grade 5 Science and Technology, Strand: Living Things and their Environment.
 * Sub-strands: classification of plants; invertebrates; the human breathing system. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const flowerChart = (missing: boolean) =>
  net(
    "Flowering or non-flowering plant?",
    [
      ["plant", "Look at a plant", 0.5, 0, "leaf"],
      [
        "test",
        "Does it make flowers and seeds?",
        0.5,
        0.5,
        "search",
        "decision",
      ],
      ["yes", missing ? "?" : "Flowering plant", 0.12, 1, "flower", "result"],
      ["no", "Non-flowering plant", 0.88, 1, "sprout", "result"],
    ],
    [
      ["plant", "test", "Observe"],
      ["test", "yes", "Yes"],
      ["test", "no", "No"],
    ],
    missing
      ? []
      : [
          [
            "Look at the plant",
            "Study the plant carefully. Look for flowers, fruits or seeds on it, such as on a bean, mango or maize plant.",
            "leaf",
          ],
          [
            "Flowers and seeds: yes",
            "Beans, maize, mango and sukuma wiki make flowers and then seeds. They are flowering plants.",
            "flower",
          ],
          [
            "Flowers and seeds: no",
            "Ferns and mosses make no flowers or seeds. They reproduce using tiny spores, so they are non-flowering plants.",
            "sprout",
          ],
        ],
    {
      aspect: 0.8,
      caption: "A decision chart for sorting plants into two groups.",
    },
  );

const monoDicotChart = (missing: boolean) =>
  net(
    "Monocot or dicot?",
    [
      ["plant", "Take a flowering plant", 0.5, 0, "sprout"],
      ["test", "Are the leaf veins parallel?", 0.5, 0.5, "search", "decision"],
      ["mono", "Monocot (one seed leaf)", 0.12, 1, "wheat", "result"],
      [
        "di",
        missing ? "?" : "Dicot (two seed leaves)",
        0.88,
        1,
        "bean",
        "result",
      ],
    ],
    [
      ["plant", "test", "Look at a leaf"],
      ["test", "mono", "Yes"],
      ["test", "di", "No, net-like"],
    ],
    missing
      ? []
      : [
          [
            "Look at a leaf",
            "Hold a leaf up to the light and study the pattern of the veins.",
            "search",
          ],
          [
            "Parallel veins",
            "Veins that run side by side are parallel. Maize, wheat, sugarcane and grass have them. They are monocots.",
            "wheat",
          ],
          [
            "Net-like veins",
            "Veins that branch like a net belong to dicots such as beans, mango, tomato and sukuma wiki.",
            "bean",
          ],
        ],
    {
      aspect: 0.8,
      caption: "Leaf veins are the quickest clue for sorting flowering plants.",
    },
  );

const monoDicotTable = (missing: boolean) =>
  table(
    ["Feature", "Monocot", "Dicot"],
    [
      ["Seed leaves (cotyledons)", "One", missing ? "?" : "Two"],
      ["Leaf veins", "Parallel", "Net-like"],
      ["Roots", "Fibrous (many thin roots)", "Tap root with side roots"],
      [
        "Examples",
        "Maize, wheat, sugarcane, grass",
        "Beans, mango, tomato, sukuma wiki",
      ],
    ],
    "Monocots and dicots",
  );

const invertebrateChart = (missing: boolean) =>
  net(
    "Classifying invertebrates",
    [
      ["start", "Animal with no backbone", 0.5, 0, "bug"],
      ["legs", "How many legs does it have?", 0.5, 0.45, "search", "decision"],
      ["insect", missing ? "?" : "6 legs: insect", 0.1, 1, "bug", "result"],
      ["spider", "8 legs: spider", 0.37, 1, "bug", "result"],
      ["milli", "Many legs: millipede", 0.64, 1, "worm", "result"],
      ["soft", "No legs: snail or worm", 0.9, 1, "snail", "result"],
    ],
    [
      ["start", "legs", "Count legs"],
      ["legs", "insect", "6"],
      ["legs", "spider", "8"],
      ["legs", "milli", "Many"],
      ["legs", "soft", "None"],
    ],
    missing
      ? []
      : [
          [
            "Animals with no backbone",
            "Invertebrates have no backbone. Start by counting their legs.",
            "bug",
          ],
          [
            "Six legs",
            "An insect has six legs and three body parts, like a housefly, bee or butterfly.",
            "bug",
          ],
          ["Eight legs", "A spider has eight legs and two body parts.", "bug"],
          [
            "Many legs",
            "A millipede has a long body with many legs, two pairs on each segment.",
            "worm",
          ],
          [
            "No legs",
            "Snails and worms have soft bodies and no legs. A snail has a shell; an earthworm has a body made of rings.",
            "snail",
          ],
        ],
    {
      aspect: 0.9,
      caption: "A decision chart for the main groups of invertebrates.",
    },
  );

const butterflyRing = (missing: boolean) =>
  ring(
    "Life cycle of a butterfly",
    [
      [
        "Egg",
        "The female butterfly lays tiny eggs on a leaf, such as a cabbage or citrus leaf.",
        "egg",
      ],
      [
        "Caterpillar (larva)",
        "A caterpillar hatches and eats leaves greedily. It grows and sheds its skin several times.",
        "worm",
      ],
      missing
        ? ["?"]
        : [
            "Pupa (chrysalis)",
            "The caterpillar forms a hard case and rests inside. Its body changes completely.",
            "box",
          ],
      [
        "Adult butterfly",
        "The adult comes out, dries its wings and flies away to feed on nectar and lay eggs.",
        "bug",
      ],
    ],
    {
      centre: "Complete metamorphosis",
      caption: "A butterfly changes shape completely during its life.",
    },
  );

const invertebrateTable = table(
  ["Group", "Legs", "Body parts", "Example"],
  [
    ["Insects", "6", "3", "Housefly, bee"],
    ["Spiders", "8", "2", "Garden spider"],
    ["Millipedes", "Many", "Many segments", "Black millipede"],
    ["Snails", "None", "Soft body with shell", "Garden snail"],
    ["Worms", "None", "Body of rings", "Earthworm"],
  ],
  "Groups of invertebrates",
);

const usefulHarmfulTable = (missing: boolean) =>
  table(
    ["Invertebrate", "Useful or harmful?", "Why"],
    [
      ["Honey bee", "Useful", "Makes honey and pollinates flowers"],
      ["Earthworm", "Useful", "Loosens and enriches soil"],
      [
        "Female Anopheles mosquito",
        missing ? "?" : "Harmful",
        "Spreads malaria",
      ],
      ["Locust", "Harmful", "Eats crops in swarms"],
      ["Tsetse fly", "Harmful", "Spreads sleeping sickness"],
    ],
    "Useful and harmful invertebrates",
  );

const airPath = (missing: boolean) =>
  flow(
    "Path of air into the lungs",
    [
      [
        "Nose",
        "Air enters through the nostrils. Hairs and mucus trap dust and the air is warmed and moistened.",
        "wind",
      ],
      ["Pharynx (throat)", "Air passes down the back of the throat.", "human"],
      missing
        ? ["?"]
        : [
            "Trachea (windpipe)",
            "A tube held open by rings of cartilage carries air down to the chest.",
            "wind",
          ],
      [
        "Bronchi",
        "The windpipe divides into two bronchi, one going to each lung.",
        "wind",
      ],
      [
        "Bronchioles and alveoli",
        "Each bronchus divides into many tiny tubes that end in air sacs called alveoli, where oxygen enters the blood.",
        "bubbles",
      ],
    ],
    { caption: "Air travels in one direction when we breathe in." },
  );

const breathingParts = (missing: boolean) =>
  table(
    ["Part", "Function"],
    [
      ["Nose", "Filters, warms and moistens air"],
      ["Trachea", "Carries air to the bronchi"],
      ["Lungs", "Take in oxygen and give out carbon dioxide"],
      [
        "Diaphragm",
        missing ? "?" : "Muscle under the lungs that moves to help breathing",
      ],
      ["Ribs", "Protect the lungs and move when we breathe"],
    ],
    "Parts of the breathing system",
  );

const breathInOut = (missing: boolean) =>
  table(
    ["Feature", "Breathing in", "Breathing out"],
    [
      ["Ribs", "Move up and out", "Move down and in"],
      ["Diaphragm", "Flattens", missing ? "?" : "Curves upward"],
      ["Chest space", "Gets bigger", "Gets smaller"],
      ["Air", "Enters the lungs", "Leaves the lungs"],
    ],
    "What happens when we breathe",
  );

const diseaseTable = table(
  ["Condition", "Cause or sign", "Prevention or care"],
  [
    [
      "Common cold",
      "Virus; blocked nose, sneezing",
      "Wash hands, rest, cover your nose when sneezing",
    ],
    [
      "Pneumonia",
      "Infection of the lungs; fever and fast breathing",
      "Keep warm, go to hospital early",
    ],
    [
      "Asthma",
      "Narrow airways; wheezing",
      "Avoid dust and smoke, use medicine from a doctor",
    ],
    [
      "Tuberculosis (TB)",
      "Germs spread by coughing",
      "Vaccination, treatment from hospital",
    ],
  ],
  "Diseases of the breathing system",
);

/* ------------------------------------------------------------------ */
/* 1. Classification of plants                                        */
/* ------------------------------------------------------------------ */

const flowering = makeConcept({
  slug: "g5-flowering-and-non-flowering-plants",
  title: "Flowering and non-flowering plants",
  summary:
    "Sort plants into those that make flowers and seeds and those that do not, using a decision chart.",
  lesson: {
    objectives: [
      "Define a flowering plant and a non-flowering plant",
      "Give examples of each group from around your home and school",
      "Use a decision chart to classify plants",
    ],
    explanation: [
      "Plants are living things that make their own food. There are many kinds of plants, so scientists sort them into groups. Sorting living things into groups is called classification. The first way of sorting plants is by asking: does the plant make flowers?",
      "Flowering plants make flowers. After the flower is pollinated, it makes fruits that hold seeds. Maize, beans, mango, tomato, sukuma wiki, sunflower and the flame tree are all flowering plants. Most plants on a Kenyan farm are of this kind.",
      "Non-flowering plants never make flowers or seeds. They reproduce by tiny spores. Ferns, mosses and liverworts are non-flowering plants. Ferns grow in cool, damp places such as forests on Mount Kenya and the Aberdares. Mosses grow as green carpets on wet rocks and tree trunks.",
      "To classify a plant, look at it closely. If it makes flowers and seeds, put it with the flowering plants. If it makes no flowers and no seeds, put it with the non-flowering plants. A decision chart helps you do this step by step.",
    ],
    keyFacts: [
      {
        title: "Flowering plants",
        statement:
          "They make flowers, fruits and seeds, for example maize and beans.",
      },
      {
        title: "Non-flowering plants",
        statement:
          "They make no flowers or seeds and use spores, for example ferns and mosses.",
      },
      {
        title: "Classification",
        statement: "Sorting living things into groups using their features.",
      },
    ],
    workedExample: {
      problem:
        "A learner finds a plant with no flowers or seeds. Brown spots under its leaves hold spores. Is it a flowering plant?",
      diagram: flowerChart(false),
      steps: [
        "Ask: does it make flowers and seeds? The plant does not.",
        "Spores under the leaves show it reproduces by spores.",
        "Follow the chart to the answer 'No'.",
      ],
      answer: "It is a non-flowering plant, probably a fern.",
    },
    commonMistakes: [
      "Thinking that only plants with colourful flowers are flowering plants; maize and grasses also flower",
      "Saying that a plant with no flower today is non-flowering; some plants flower only at certain seasons",
      "Forgetting that ferns and mosses are plants even though they have no flowers",
    ],
    realLifeLink:
      "Farmers grow flowering plants such as maize, beans and kale for food. Ferns are sometimes grown in pots at school and in offices to make places look green.",
    diagrams: [
      flowerChart(false),
      img(
        IMG.flower,
        "A flower showing its petals and parts",
        "A flower is the sign of a flowering plant.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Flowering plant",
      statement: "A flowering plant makes flowers, fruits and seeds.",
    },
    {
      kind: "definition",
      title: "Non-flowering plant",
      statement:
        "A non-flowering plant makes no flowers or seeds and reproduces by spores.",
    },
  ],
  questions: [
    vq({
      key: "st5-classplants-1",
      difficulty: "foundation",
      prompt: "Which of these is a flowering plant?",
      answer: mcq(["Fern", "Moss", "Bean plant", "Liverwort"], 2),
      finalAnswer: "Bean plant",
      steps: [s("Bean plant", "It makes flowers, pods and seeds.", "B1")],
    }),
    vq({
      key: "st5-classplants-2",
      difficulty: "foundation",
      prompt: "Name one example of a non-flowering plant.",
      answer: text(
        "fern",
        "ferns",
        "moss",
        "mosses",
        "liverwort",
        "liverworts",
      ),
      finalAnswer: "Fern (or moss)",
      steps: [
        s("Fern or moss", "These plants make no flowers or seeds.", "B1"),
      ],
    }),
    vq({
      key: "st5-classplants-3",
      difficulty: "standard",
      prompt: "How do non-flowering plants such as ferns reproduce?",
      answer: mcq(["By flowers", "By spores", "By fruits", "By bees"], 1),
      finalAnswer: "By spores",
      steps: [
        s(
          "They make tiny spores",
          "Spores grow into new plants where it is damp.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-classplants-4",
      difficulty: "standard",
      prompt:
        "Use the decision chart. A maize plant makes flowers and seeds. What goes in the box marked ?",
      diagram: flowerChart(true),
      answer: mcq(
        ["Non-flowering plant", "Flowering plant", "Moss", "Animal"],
        1,
      ),
      finalAnswer: "Flowering plant",
      steps: [
        s(
          "Maize makes flowers and seeds, so we answer 'Yes'",
          "The Yes arrow shows the plant makes flowers and seeds.",
          "M1",
        ),
        s(
          "The group is flowering plants",
          "The missing box is Flowering plant.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st5-classplants-5",
      difficulty: "standard",
      prompt:
        "A class has these plants: mango, fern, tomato, moss, sunflower. How many are flowering plants?",
      answer: num(3),
      finalAnswer: "3",
      steps: [
        s(
          "Mango, tomato and sunflower make flowers",
          "They are flowering plants.",
          "M1",
        ),
        s("Count them: 3", "Fern and moss are non-flowering.", "A1"),
      ],
    }),
    vq({
      key: "st5-classplants-6",
      difficulty: "advanced",
      prompt:
        "Wanjiru says a ficus tree in her school compound is non-flowering because she has never seen it flower. What is the best reply?",
      diagram: flowerChart(false),
      answer: mcq(
        [
          "She is right, because she has never seen a flower",
          "Trees are always non-flowering",
          "It is probably a flowering plant, since it grows from seeds and may flower or fruit when she is not looking",
          "Only small plants can have flowers",
        ],
        2,
      ),
      finalAnswer:
        "It is probably a flowering plant that she has not noticed flowering",
      steps: [
        s(
          "Not seeing a flower does not prove there are none",
          "Some flowers are tiny or appear only in some seasons.",
          "M1",
        ),
        s(
          "Check for fruits and seeds instead",
          "A plant with fruits and seeds is a flowering plant.",
          "A1",
        ),
      ],
    }),
  ],
});

const monoDicot = makeConcept({
  slug: "g5-monocots-and-dicots",
  title: "Monocots and dicots",
  summary:
    "Split flowering plants into monocots and dicots using leaf veins, roots and seeds.",
  lesson: {
    objectives: [
      "Name the two groups of flowering plants",
      "Compare monocots and dicots by leaf veins, roots and seeds",
      "Classify common crops as monocots or dicots",
    ],
    explanation: [
      "Flowering plants are split into two groups: monocots and dicots. The groups are named by the number of seed leaves, or cotyledons, inside the seed. A monocot seed has one seed leaf. A dicot seed has two seed leaves.",
      "A maize grain is a monocot seed with one seed leaf. A bean seed splits easily into two halves, which are its two seed leaves, so a bean is a dicot. Soak some seeds overnight and open them to see this for yourself.",
      "Leaves also give a clue. Monocots have parallel veins, running side by side like the lines in an exercise book. Dicots have net-like veins that branch out. Roots differ too. Monocots have fibrous roots, which are many thin roots of similar size. Dicots have a tap root, which is one thick main root with thin side roots.",
      "Maize, wheat, rice, sugarcane, sorghum and grass are monocots. Beans, peas, tomato, mango, avocado and sukuma wiki are dicots. Knowing the group helps farmers plan how to weed and plant their crops.",
    ],
    keyFacts: [
      {
        title: "Monocots",
        statement:
          "One seed leaf, parallel leaf veins and fibrous roots, such as maize.",
      },
      {
        title: "Dicots",
        statement:
          "Two seed leaves, net-like leaf veins and a tap root, such as beans.",
      },
      {
        title: "Cotyledon",
        statement:
          "A seed leaf inside a seed that stores food for the young plant.",
      },
    ],
    workedExample: {
      problem:
        "A plant has parallel leaf veins, fibrous roots and a seed with one seed leaf. Which group is it in?",
      diagram: monoDicotTable(false),
      steps: [
        "Parallel veins point to monocots.",
        "Fibrous roots point to monocots.",
        "One seed leaf also means monocot.",
      ],
      answer: "It is a monocot, like maize or wheat.",
    },
    commonMistakes: [
      "Mixing up the words: mono means one and di means two",
      "Thinking all plants with thin leaves are monocots; check the veins instead",
      "Saying a tap root is the same as fibrous roots",
    ],
    realLifeLink:
      "Maize and wheat farmers in Trans Nzoia grow monocots, while farmers who grow beans, kale or tomatoes grow dicots. A farmer must weed fibrous roots near the surface differently from deep tap roots.",
    diagrams: [
      monoDicotChart(false),
      monoDicotTable(false),
      img(
        IMG.plantParts,
        "A plant showing roots, stem, leaves and flower",
        "Roots, stem and leaves differ in monocots and dicots.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Monocot",
      statement:
        "A flowering plant whose seed has one seed leaf, with parallel veins and fibrous roots.",
    },
    {
      kind: "definition",
      title: "Dicot",
      statement:
        "A flowering plant whose seed has two seed leaves, with net-like veins and a tap root.",
    },
  ],
  questions: [
    vq({
      key: "st5-monodi-1",
      difficulty: "foundation",
      prompt: "How many seed leaves does a monocot seed have?",
      answer: num(1),
      finalAnswer: "1",
      steps: [s("Mono means one", "A monocot seed has one seed leaf.", "B1")],
    }),
    vq({
      key: "st5-monodi-2",
      difficulty: "foundation",
      prompt: "Which of these is a dicot?",
      answer: mcq(["Maize", "Wheat", "Bean", "Sugarcane"], 2),
      finalAnswer: "Bean",
      steps: [
        s("Bean has two seed leaves", "Its seed splits into two halves.", "B1"),
      ],
    }),
    vq({
      key: "st5-monodi-3",
      difficulty: "standard",
      prompt:
        "Use the table. What is missing for the number of seed leaves in dicots?",
      diagram: monoDicotTable(true),
      answer: mcq(["One", "Two", "Three", "None"], 1),
      finalAnswer: "Two",
      steps: [s("Di means two", "Dicots have two seed leaves.", "B1")],
    }),
    vq({
      key: "st5-monodi-4",
      difficulty: "standard",
      prompt: "What type of roots does a maize plant have?",
      answer: text(
        "fibrous",
        "fibrous roots",
        "fibrous root",
        "many thin roots",
      ),
      finalAnswer: "Fibrous roots",
      steps: [
        s(
          "Fibrous roots",
          "Maize is a monocot, and monocots have fibrous roots.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-monodi-5",
      difficulty: "standard",
      prompt:
        "Use the decision chart. Sukuma wiki leaves have net-like veins. What goes in the box marked ?",
      diagram: monoDicotChart(true),
      answer: mcq(
        ["Monocot (one seed leaf)", "Dicot (two seed leaves)", "Fern", "Moss"],
        1,
      ),
      finalAnswer: "Dicot (two seed leaves)",
      steps: [
        s(
          "Net-like veins are not parallel",
          "So we follow the 'No' arrow.",
          "M1",
        ),
        s("That leads to dicot", "The missing box is Dicot.", "A1"),
      ],
    }),
    vq({
      key: "st5-monodi-6",
      difficulty: "advanced",
      prompt:
        "A plant has a thick main root with thin side roots and leaves with branching veins. Which group does it belong to and why?",
      diagram: monoDicotTable(false),
      answer: mcq(
        [
          "Monocot, because it has a thick root",
          "Dicot, because it has a tap root and net-like veins",
          "Monocot, because its leaves have veins",
          "Non-flowering plant, because it has roots",
        ],
        1,
      ),
      finalAnswer: "Dicot, because it has a tap root and net-like veins",
      steps: [
        s(
          "A thick main root with side roots is a tap root",
          "Tap roots are found in dicots.",
          "M1",
        ),
        s(
          "Branching veins are net-like",
          "Net-like veins also show a dicot.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Invertebrates                                                   */
/* ------------------------------------------------------------------ */

const groups = makeConcept({
  slug: "g5-groups-of-invertebrates",
  title: "Characteristics and groups of invertebrates",
  summary:
    "Describe invertebrates and classify them into insects, spiders, snails, worms and millipedes.",
  lesson: {
    objectives: [
      "State that invertebrates are animals without a backbone",
      "Name the main groups of invertebrates and their features",
      "Use a decision chart to classify invertebrates",
    ],
    explanation: [
      "Invertebrates are animals that have no backbone. They are the biggest group of animals on Earth. Most of them are small, such as ants, flies and snails. Many have a hard outer covering, or a shell, that protects the body.",
      "Insects have six legs and three body parts: the head, thorax and abdomen. Most have two antennae, and many have wings. Examples are the housefly, bee, grasshopper and butterfly. Spiders have eight legs and two body parts. They have no wings or antennae. Scorpions and ticks are close relatives.",
      "Millipedes have long bodies made of many segments, with two pairs of legs on each segment. They live under logs and damp leaves and curl up when touched. Snails have a soft body and a hard shell, and move on one muscular foot. Worms, such as the earthworm, have long soft bodies made of rings and no legs.",
      "To classify an invertebrate, count its legs and look at its body. Six legs means insect. Eight legs means spider. Many legs means millipede. No legs with a shell means snail, and no legs with a body of rings means worm.",
    ],
    keyFacts: [
      { title: "Invertebrates", statement: "Animals with no backbone." },
      {
        title: "Insects",
        statement: "Six legs, three body parts, usually two antennae.",
      },
      { title: "Spiders", statement: "Eight legs and two body parts." },
    ],
    workedExample: {
      problem:
        "An animal has no backbone, eight legs and two body parts. Which group is it in?",
      diagram: invertebrateChart(false),
      steps: [
        "No backbone means it is an invertebrate.",
        "Count the legs: eight.",
        "Eight legs on the chart leads to spider.",
      ],
      answer: "It is a spider.",
    },
    commonMistakes: [
      "Calling a spider an insect; insects have six legs and spiders have eight",
      "Thinking a millipede has only a few legs",
      "Saying that all invertebrates are insects; snails and worms are invertebrates too",
    ],
    realLifeLink:
      "Ants on the path, snails after the rains, earthworms in the shamba and spiders in the corners of a classroom are all invertebrates that you can see near your home.",
    diagrams: [
      invertebrateChart(false),
      invertebrateTable,
      img(
        IMG.invertebrates,
        "Different invertebrates such as an insect, a spider and a snail",
        "Invertebrates have no backbone.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Invertebrate",
      statement: "An invertebrate is an animal that has no backbone.",
    },
    {
      kind: "principle",
      title: "Counting legs",
      statement:
        "Counting the legs is a quick way to classify insects (6), spiders (8) and millipedes (many).",
    },
  ],
  questions: [
    vq({
      key: "st5-invert-1",
      difficulty: "foundation",
      prompt: "What is an invertebrate?",
      answer: mcq(
        [
          "An animal with a backbone",
          "An animal without a backbone",
          "A plant with no roots",
          "An animal that lives in water",
        ],
        1,
      ),
      finalAnswer: "An animal without a backbone",
      steps: [s("In- means without", "Invertebrates have no backbone.", "B1")],
    }),
    vq({
      key: "st5-invert-2",
      difficulty: "foundation",
      prompt: "How many legs does an insect have?",
      answer: num(6),
      finalAnswer: "6",
      steps: [s("Insects have six legs", "Three pairs of legs.", "B1")],
    }),
    vq({
      key: "st5-invert-3",
      difficulty: "standard",
      prompt:
        "A spider has 8 legs. How many more legs does a spider have than a housefly?",
      answer: num(2),
      finalAnswer: "2",
      steps: [
        s("A housefly is an insect with 6 legs", "A spider has 8 legs.", "M1"),
        s("8 - 6 = 2", "A spider has 2 more legs.", "A1"),
      ],
    }),
    vq({
      key: "st5-invert-4",
      difficulty: "standard",
      prompt:
        "Use the table. Which group has no legs and a soft body with a shell?",
      diagram: invertebrateTable,
      answer: text("snail", "snails"),
      finalAnswer: "Snails",
      steps: [
        s(
          "Snails",
          "The table shows snails have no legs and a soft body with a shell.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-invert-5",
      difficulty: "standard",
      prompt:
        "Use the decision chart. An animal has no backbone and 6 legs. What goes in the box marked ?",
      diagram: invertebrateChart(true),
      answer: mcq(
        [
          "6 legs: insect",
          "8 legs: spider",
          "Many legs: millipede",
          "No legs: snail or worm",
        ],
        0,
      ),
      finalAnswer: "6 legs: insect",
      steps: [
        s(
          "Follow the arrow marked 6",
          "The arrow starts from counting the legs.",
          "M1",
        ),
        s("It leads to insect", "The missing box is 6 legs: insect.", "A1"),
      ],
    }),
    vq({
      key: "st5-invert-6",
      difficulty: "advanced",
      prompt:
        "Kamau finds an animal with eight legs, two body parts and no wings. He says it is an insect. Explain why he is wrong.",
      diagram: invertebrateTable,
      answer: mcq(
        [
          "Insects have six legs and three body parts, so it is a spider",
          "Insects have no legs, so it is a worm",
          "Insects have eight legs, so he is right",
          "It has a backbone, so it is not an animal",
        ],
        0,
      ),
      finalAnswer:
        "Insects have six legs and three body parts, so it is a spider",
      steps: [
        s(
          "Insects have six legs and three body parts",
          "The animal has eight legs and two parts.",
          "M1",
        ),
        s(
          "Eight legs and two body parts is a spider",
          "Kamau should call it a spider.",
          "A1",
        ),
      ],
    }),
  ],
});

const usefulHarmful = makeConcept({
  slug: "g5-invertebrates-useful-harmful-and-butterfly-life-cycle",
  title: "Useful and harmful invertebrates, and the butterfly life cycle",
  summary:
    "Tell how invertebrates help or harm people, and describe the four stages in the life cycle of a butterfly.",
  lesson: {
    objectives: [
      "Give examples of useful and harmful invertebrates",
      "Name the four stages in the life cycle of a butterfly",
      "Explain why caterpillars are different from adult butterflies",
    ],
    explanation: [
      "Many invertebrates are useful. Honey bees make honey and wax, and they pollinate flowers so crops can make fruits. Earthworms loosen the soil and mix in plant remains, making it fertile. Butterflies and other insects also pollinate flowers. Silkworms make silk, and some termites and grasshoppers are eaten as food in parts of Kenya.",
      "Other invertebrates are harmful. The female Anopheles mosquito spreads malaria. The tsetse fly spreads sleeping sickness. Locusts, armyworms and weevils destroy crops and stored grain. Houseflies carry germs from dirt to food. Ticks suck blood from cattle and spread diseases. We control harmful ones by keeping places clean, using mosquito nets and safe pest control.",
      "A butterfly has a life cycle with four stages. First, the female lays eggs on a leaf. Second, a caterpillar, or larva, hatches and eats leaves. It grows quickly. Third, the caterpillar becomes a pupa, also called a chrysalis. It does not feed, and its body changes inside. Fourth, the adult butterfly comes out with wings.",
      "The cycle then starts again, because the adult lays new eggs. A life cycle with these four stages is called complete metamorphosis. Caterpillars look very different from adult butterflies and eat different food. Caterpillars chew leaves while adult butterflies sip nectar.",
    ],
    keyFacts: [
      {
        title: "Useful invertebrates",
        statement:
          "Bees, earthworms and butterflies help by making honey, improving soil and pollinating.",
      },
      {
        title: "Harmful invertebrates",
        statement:
          "Mosquitoes, tsetse flies, locusts and ticks spread disease or destroy crops.",
      },
      {
        title: "Butterfly life cycle",
        statement: "Egg, caterpillar (larva), pupa, adult.",
      },
    ],
    workedExample: {
      problem:
        "Put these butterfly stages in order: pupa, egg, adult, caterpillar.",
      diagram: butterflyRing(false),
      steps: [
        "The cycle starts with an egg laid on a leaf.",
        "The egg hatches into a caterpillar that eats and grows.",
        "The caterpillar becomes a pupa.",
        "The adult butterfly comes out of the pupa.",
      ],
      answer: "Egg, caterpillar, pupa, adult.",
    },
    commonMistakes: [
      "Thinking the pupa is the adult butterfly; the pupa is a resting stage",
      "Putting the caterpillar after the pupa",
      "Believing all invertebrates are harmful; many are very useful",
    ],
    realLifeLink:
      "Farmers keep bees for honey and for better harvests. Families sleep under mosquito nets to protect against malaria. Cabbage butterflies lay eggs on kale in kitchen gardens, and the caterpillars eat the leaves.",
    diagrams: [
      butterflyRing(false),
      usefulHarmfulTable(false),
      img(
        IMG.invertebrates,
        "Insects and other invertebrates",
        "Some invertebrates help us and some harm us.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Order of the life cycle",
      statement:
        "A butterfly always passes through egg, caterpillar, pupa and adult in that order.",
    },
    {
      kind: "definition",
      title: "Pollination",
      statement:
        "Pollination is the carrying of pollen from one flower to another, often by insects.",
    },
  ],
  questions: [
    vq({
      key: "st5-inuse-1",
      difficulty: "foundation",
      prompt: "Which invertebrate makes honey?",
      answer: mcq(["Locust", "Honey bee", "Tsetse fly", "Tick"], 1),
      finalAnswer: "Honey bee",
      steps: [s("Honey bee", "Bees make honey from nectar.", "B1")],
    }),
    vq({
      key: "st5-inuse-2",
      difficulty: "foundation",
      prompt: "Name the disease spread by the female Anopheles mosquito.",
      answer: text("malaria"),
      finalAnswer: "Malaria",
      steps: [
        s(
          "Malaria",
          "The female Anopheles mosquito carries the malaria germs.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-inuse-3",
      difficulty: "standard",
      prompt: "How many stages are in the life cycle of a butterfly?",
      diagram: butterflyRing(false),
      answer: num(4),
      finalAnswer: "4",
      steps: [
        s(
          "Count the stages: egg, caterpillar, pupa, adult",
          "The diagram shows each one.",
          "M1",
        ),
        s("There are 4", "So the answer is 4.", "A1"),
      ],
    }),
    vq({
      key: "st5-inuse-4",
      difficulty: "standard",
      prompt: "Use the life cycle. What goes in the box marked ?",
      diagram: butterflyRing(true),
      answer: mcq(["Pupa (chrysalis)", "Nectar", "Flower", "Spore"], 0),
      finalAnswer: "Pupa (chrysalis)",
      steps: [
        s(
          "The stage after the caterpillar is the resting stage",
          "The caterpillar changes inside a hard case.",
          "M1",
        ),
        s("This is the pupa", "Then the adult comes out.", "A1"),
      ],
    }),
    vq({
      key: "st5-inuse-5",
      difficulty: "standard",
      prompt:
        "Use the table. Is the female Anopheles mosquito useful or harmful?",
      diagram: usefulHarmfulTable(true),
      answer: text("harmful"),
      finalAnswer: "Harmful",
      steps: [s("Harmful", "It spreads malaria.", "B1")],
    }),
    vq({
      key: "st5-inuse-6",
      difficulty: "advanced",
      prompt:
        "A farmer sprays all insects on his farm, including bees. Give one reason why this could reduce his harvest of fruits.",
      answer: mcq(
        [
          "Bees pollinate flowers, so fewer fruits will form",
          "Bees eat the fruits",
          "Bees water the plants",
          "Bees make the soil acidic",
        ],
        0,
      ),
      finalAnswer: "Bees pollinate flowers, so fewer fruits will form",
      steps: [
        s(
          "Flowers need pollen carried to them",
          "Bees do this job while visiting flowers.",
          "M1",
        ),
        s(
          "Without bees fewer flowers are pollinated",
          "So fewer fruits and seeds are made.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. The human breathing system                                      */
/* ------------------------------------------------------------------ */

const partsConcept = makeConcept({
  slug: "g5-parts-of-the-breathing-system",
  title: "Parts of the breathing system and the path of air",
  summary:
    "Name the parts of the human breathing system, say what each does, and trace the path of air.",
  lesson: {
    objectives: [
      "Name the main parts of the breathing system",
      "State the function of each part",
      "Trace the path of air from the nose to the alveoli",
    ],
    explanation: [
      "The breathing system helps the body take in oxygen from the air and get rid of carbon dioxide. We need oxygen to release energy from food. Carbon dioxide is a waste gas that the body must remove.",
      "The nose is where air enters. Hairs and mucus in the nose trap dust and germs, and the air is warmed and made moist. The air then goes through the throat and into the trachea, or windpipe. The trachea is held open by rings of cartilage. It divides into two bronchi, one for each lung.",
      "Inside each lung, the bronchus divides into many small tubes called bronchioles. These end in tiny air sacs called alveoli. Oxygen passes from the alveoli into the blood, and carbon dioxide passes from the blood into the alveoli. The lungs are protected by the ribs. Under the lungs lies a strong muscle called the diaphragm that helps us to breathe.",
      "So the path of air when we breathe in is: nose, throat, trachea, bronchi, bronchioles and alveoli. When we breathe out, the air takes the same path in the opposite direction.",
    ],
    keyFacts: [
      {
        title: "Main parts",
        statement: "Nose, trachea, bronchi, lungs, ribs and diaphragm.",
      },
      {
        title: "Alveoli",
        statement:
          "Tiny air sacs where oxygen enters the blood and carbon dioxide leaves it.",
      },
      {
        title: "Path of air",
        statement: "Nose, throat, trachea, bronchi, bronchioles, alveoli.",
      },
    ],
    workedExample: {
      problem:
        "Name the tube that carries air from the throat to the two lungs, and the tubes it divides into.",
      diagram: airPath(false),
      steps: [
        "Air passes from the throat into the trachea.",
        "The trachea carries air down to the chest.",
        "At the chest it divides into two bronchi, one for each lung.",
      ],
      answer: "The trachea (windpipe), which divides into two bronchi.",
    },
    commonMistakes: [
      "Saying that the lungs are in the stomach; they are in the chest",
      "Mixing the trachea (windpipe) with the food pipe",
      "Thinking the lungs are muscles that move by themselves; the diaphragm and ribs do the work",
    ],
    realLifeLink:
      "When you run in a school race, you breathe faster because your muscles need more oxygen. A cloth over the nose in dusty places helps to protect your breathing system.",
    diagrams: [
      img(
        IMG.breathingSystem,
        "The human breathing system showing nose, trachea, bronchi and lungs",
        "The breathing system.",
      ),
      airPath(false),
      breathingParts(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Breathing system",
      statement:
        "The organs that take oxygen into the body and remove carbon dioxide.",
    },
    {
      kind: "principle",
      title: "Path of air",
      statement:
        "Air goes nose, throat, trachea, bronchi, bronchioles, alveoli.",
    },
  ],
  questions: [
    vq({
      key: "st5-breath-1",
      difficulty: "foundation",
      prompt: "Which organs take in oxygen when we breathe?",
      answer: mcq(["Stomach", "Lungs", "Heart", "Kidneys"], 1),
      finalAnswer: "Lungs",
      steps: [s("Lungs", "The lungs take in oxygen from the air.", "B1")],
    }),
    vq({
      key: "st5-breath-2",
      difficulty: "foundation",
      prompt: "Name the tube also called the windpipe.",
      answer: text("trachea", "the trachea"),
      finalAnswer: "Trachea",
      steps: [s("Trachea", "It carries air to the lungs.", "B1")],
    }),
    vq({
      key: "st5-breath-3",
      difficulty: "standard",
      prompt: "How many bronchi does the trachea divide into?",
      answer: num(2),
      finalAnswer: "2",
      steps: [s("Two bronchi", "One goes to each lung.", "B1")],
    }),
    vq({
      key: "st5-breath-4",
      difficulty: "standard",
      prompt: "Use the flow chart. What goes in the box marked ?",
      diagram: airPath(true),
      answer: mcq(["Stomach", "Trachea (windpipe)", "Heart", "Liver"], 1),
      finalAnswer: "Trachea (windpipe)",
      steps: [
        s(
          "Air goes from the throat down towards the chest",
          "A tube carries it down.",
          "M1",
        ),
        s("That tube is the trachea", "Next it divides into bronchi.", "A1"),
      ],
    }),
    vq({
      key: "st5-breath-5",
      difficulty: "standard",
      prompt: "Use the table. What is the function of the diaphragm?",
      diagram: breathingParts(true),
      answer: mcq(
        [
          "It moves to help us breathe",
          "It makes blood",
          "It digests food",
          "It filters dust",
        ],
        0,
      ),
      finalAnswer: "A muscle under the lungs that moves to help breathing",
      steps: [
        s(
          "It is a muscle under the lungs",
          "It moves up and down to help air go in and out.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-breath-6",
      difficulty: "advanced",
      prompt:
        "Why is it better to breathe through the nose than through the mouth in a dusty place?",
      answer: mcq(
        [
          "The nose has hairs and mucus that trap dust and germs",
          "The mouth is too small",
          "The nose makes more oxygen",
          "The mouth leads to the heart",
        ],
        0,
      ),
      finalAnswer: "The nose has hairs and mucus that trap dust and germs",
      steps: [
        s(
          "Hairs and mucus in the nose trap dust",
          "Dust cannot then reach the lungs.",
          "M1",
        ),
        s(
          "The mouth has no such filter",
          "So dust and germs can pass straight down.",
          "A1",
        ),
      ],
    }),
  ],
});

const careConcept = makeConcept({
  slug: "g5-breathing-in-and-out-care-and-diseases",
  title: "Breathing in and out, care and diseases",
  summary:
    "Explain how the ribs and diaphragm move when we breathe, and how to care for the breathing system.",
  lesson: {
    objectives: [
      "Describe what happens to the ribs and diaphragm when we breathe in and out",
      "Name diseases of the breathing system",
      "Suggest ways of caring for the breathing system",
    ],
    explanation: [
      "When we breathe in, the ribs move up and out and the diaphragm flattens. The chest space becomes bigger, so air rushes into the lungs. When we breathe out, the ribs move down and in and the diaphragm curves upward. The chest space becomes smaller and air is pushed out of the lungs.",
      "Air that we breathe in has more oxygen. Air that we breathe out has more carbon dioxide and water vapour. You can see the water vapour when you breathe on a cold mirror or a window and it mists up. A healthy adult breathes about 16 to 20 times in one minute, and children breathe a little faster. We breathe faster after running because our muscles need more oxygen.",
      "Diseases can harm the breathing system. A common cold is caused by a virus and gives a blocked nose and sneezing. Pneumonia is an infection of the lungs. Asthma narrows the airways and makes breathing difficult. Tuberculosis, or TB, is spread by germs in the air when an ill person coughs.",
      "We can care for our breathing system. Cover your mouth when you cough or sneeze. Avoid smoke from cigarettes and from cooking on a jiko or three-stone fire in a closed room. Keep rooms well aired, do exercise, eat a balanced diet and keep warm when it is cold. Go to a health centre early if you cough for a long time or breathe with difficulty.",
    ],
    keyFacts: [
      {
        title: "Breathing in",
        statement:
          "Ribs move up and out, diaphragm flattens, and air enters the lungs.",
      },
      {
        title: "Breathing out",
        statement:
          "Ribs move down and in, diaphragm curves up, and air leaves the lungs.",
      },
      {
        title: "Care",
        statement:
          "Avoid smoke and dust, cover coughs and sneezes, and see a doctor early.",
      },
    ],
    workedExample: {
      problem:
        "A learner breathes 18 times in one minute. How many breaths does she take in 5 minutes if she breathes at the same rate?",
      steps: [
        "Breaths in 1 minute = 18.",
        "Multiply by the number of minutes: $18 \\times 5$.",
        "$18 \\times 5 = 90$.",
      ],
      answer: "90 breaths.",
    },
    commonMistakes: [
      "Saying the diaphragm goes up when we breathe in; it flattens and goes down",
      "Thinking that we breathe out only carbon dioxide; we also breathe out oxygen and water vapour",
      "Thinking a cough always means a cold; a long cough needs a check at the hospital",
    ],
    realLifeLink:
      "Many families in Kenya cook on a jiko or firewood fire. Smoke can harm the lungs, so it is good to cook in a well-aired kitchen with a chimney or open window, and to use cleaner stoves where possible.",
    diagrams: [
      breathInOut(false),
      diseaseTable,
      img(
        IMG.breathingSystem,
        "The human breathing system",
        "Healthy lungs help us stay active.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Breathing in",
      statement:
        "Ribs move up and out and the diaphragm flattens, so the chest gets bigger and air enters.",
    },
    {
      kind: "principle",
      title: "Care of the lungs",
      statement:
        "Avoid smoke and dust, and get treatment early for chest illness.",
    },
  ],
  questions: [
    vq({
      key: "st5-breathcare-1",
      difficulty: "foundation",
      prompt: "What happens to the ribs when we breathe in?",
      answer: mcq(
        [
          "They move up and out",
          "They move down and in",
          "They break",
          "They do not move",
        ],
        0,
      ),
      finalAnswer: "They move up and out",
      steps: [s("Ribs move up and out", "This makes the chest bigger.", "B1")],
    }),
    vq({
      key: "st5-breathcare-2",
      difficulty: "foundation",
      prompt: "Name one disease of the breathing system.",
      answer: text(
        "asthma",
        "pneumonia",
        "tuberculosis",
        "tb",
        "common cold",
        "cold",
        "cough",
      ),
      finalAnswer: "Asthma (or pneumonia, TB, common cold)",
      steps: [
        s(
          "Any correct disease",
          "Asthma, pneumonia, TB and the common cold affect breathing.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-breathcare-3",
      difficulty: "standard",
      prompt: "Use the table. What does the diaphragm do when we breathe out?",
      diagram: breathInOut(true),
      answer: mcq(
        ["Flattens", "Curves upward", "Disappears", "Moves sideways"],
        1,
      ),
      finalAnswer: "Curves upward",
      steps: [
        s(
          "It curves upward",
          "This makes the chest smaller and pushes air out.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-breathcare-4",
      difficulty: "standard",
      prompt:
        "Atieno breathes 20 times in one minute. How many breaths does she take in 3 minutes at the same rate?",
      answer: num(60),
      finalAnswer: "60",
      steps: [
        s(
          "Multiply 20 by 3",
          "The number of breaths in 1 minute times the minutes: $20 \\times 3$.",
          "M1",
        ),
        s("$20 \\times 3 = 60$", "She takes 60 breaths.", "A1"),
      ],
    }),
    vq({
      key: "st5-breathcare-5",
      difficulty: "standard",
      prompt: "Which action helps to care for the breathing system?",
      answer: mcq(
        [
          "Cooking in a closed room full of smoke",
          "Covering your mouth when you cough",
          "Sharing cups when you have a cold",
          "Sleeping in dusty rooms",
        ],
        1,
      ),
      finalAnswer: "Covering your mouth when you cough",
      steps: [
        s(
          "Covering your mouth stops germs spreading",
          "The other actions harm the lungs or spread germs.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st5-breathcare-6",
      difficulty: "advanced",
      prompt: "Explain why we breathe faster after running.",
      answer: mcq(
        [
          "Our muscles need more oxygen to release energy",
          "Our lungs get smaller",
          "We have less blood",
          "The air is thinner",
        ],
        0,
      ),
      finalAnswer: "Our muscles need more oxygen to release energy",
      steps: [
        s(
          "Running uses a lot of energy",
          "Muscles need more oxygen to release it from food.",
          "M1",
        ),
        s(
          "Faster breathing brings in more oxygen",
          "It also removes the extra carbon dioxide.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */

export const livingThings5: StrandSeed = {
  slug: "living-things-and-their-environment",
  title: "Living Things and their Environment",
  subStrands: [
    {
      slug: "classification-of-plants",
      title: "Classification of plants",
      description:
        "Flowering and non-flowering plants, and monocots and dicots.",
      concepts: [flowering, monoDicot],
    },
    {
      slug: "invertebrates",
      title: "Invertebrates",
      description:
        "Characteristics and groups of invertebrates, their uses and harm, and the butterfly life cycle.",
      concepts: [groups, usefulHarmful],
    },
    {
      slug: "the-human-breathing-system",
      title: "The human breathing system",
      description:
        "Parts and functions, the path of air, breathing in and out, and care of the system.",
      concepts: [partsConcept, careConcept],
    },
  ],
};
