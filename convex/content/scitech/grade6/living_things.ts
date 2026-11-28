import type { StrandSeed } from "../../types.ts";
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

/* KICD Grade 6 Science and Technology, Strand: Living Things and their Environment.
 * Sub-strands: fungi; invertebrates; human circulatory system. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const mushroomPartsTable = (missing: boolean) =>
  table(
    ["Part of a mushroom", "Job"],
    [
      ["Cap", "Protects the gills and holds up the spore-making part"],
      ["Gills", missing ? "?" : "Make and release tiny spores"],
      ["Stalk", "Holds the cap up in the air"],
      ["Hyphae (mycelium)", "Thin threads in the soil that absorb food"],
    ],
    "Parts of a mushroom",
  );

const fungiExamplesTable = table(
  ["Fungus", "Where it grows", "Kind"],
  [
    ["Mushroom", "Rotting wood and damp soil", "Many-celled"],
    ["Bread mould", "Old, damp bread", "Many-celled threads"],
    ["Yeast", "Sugary liquids", "One-celled"],
    ["Puffball", "Soil and rotting leaves", "Many-celled"],
  ],
  "Examples of fungi",
);

const usefulHarmfulTable = (missing: boolean) =>
  table(
    ["Fungus", "Useful or harmful?", "Why"],
    [
      ["Yeast", "Useful", "Makes bread dough rise"],
      ["Edible mushroom", "Useful", "Nutritious food"],
      [
        "Penicillium",
        "Useful",
        missing ? "?" : "Used to make the medicine penicillin",
      ],
      ["Ringworm fungus", "Harmful", "Causes skin disease"],
      [
        "Mould on stored maize",
        "Harmful",
        "Spoils food and can make it poisonous",
      ],
    ],
    "Useful and harmful fungi",
  );

const breadMouldFlow = (missing: boolean) =>
  flow(
    "Growing bread mould",
    [
      [
        "Moisten the bread",
        "Sprinkle a few drops of water on a slice of bread. Fungi need moisture to grow.",
        "droplet",
      ],
      missing
        ? ["?"]
        : [
            "Expose to air",
            "Leave the slice in the open for about 30 minutes. Spores floating in the air land on the bread.",
            "wind",
          ],
      [
        "Seal and keep warm",
        "Place the slice in a clear plastic bag, close it and put it in a warm, dark place such as a cupboard.",
        "box",
      ],
      [
        "Observe each day",
        "Look at the bread every day for a week using a hand lens. White fluffy threads appear, then black dots.",
        "eye",
      ],
      [
        "Record and conclude",
        "Draw and write what you see. The mould grew because the bread gave it food, warmth and moisture.",
        "check",
      ],
    ],
    {
      caption:
        "Never open the bag or smell the mould. Wash your hands after the investigation.",
    },
  );

const invertebrateKey = (missing: boolean) =>
  net(
    "Key to invertebrate groups",
    [
      ["start", "Invertebrate animal", 0.5, 0, "bug"],
      ["legs", "Does it have jointed legs?", 0.5, 0.25, "search", "decision"],
      ["count", "How many legs?", 0.25, 0.55, "search", "decision"],
      [
        "shell",
        "Soft body, often with a shell?",
        0.78,
        0.55,
        "search",
        "decision",
      ],
      ["insect", "Insect", 0.08, 1, "bug", "result"],
      ["arachnid", missing ? "?" : "Arachnid", 0.28, 1, "bug", "result"],
      ["myriapod", "Myriapod", 0.48, 1, "bug", "result"],
      ["mollusc", "Mollusc", 0.7, 1, "snail", "result"],
      ["worm", "Worm", 0.92, 1, "worm", "result"],
    ],
    [
      ["start", "legs"],
      ["legs", "count", "Yes"],
      ["legs", "shell", "No"],
      ["count", "insect", "6"],
      ["count", "arachnid", "8"],
      ["count", "myriapod", "Many"],
      ["shell", "mollusc", "Yes"],
      ["shell", "worm", "No"],
    ],
    missing
      ? []
      : [
          [
            "Jointed legs?",
            "Insects, arachnids and myriapods have legs with joints. Molluscs and worms do not.",
            "search",
          ],
          [
            "Count the legs",
            "Six legs is an insect, eight legs is an arachnid, and many legs on a long body is a myriapod.",
            "bug",
          ],
          [
            "Soft body",
            "A soft body with a shell or a muscular foot is a mollusc, for example a snail. A soft, legless, tube-like body is a worm.",
            "snail",
          ],
        ],
    { aspect: 0.9, caption: "A decision-tree key for invertebrates." },
  );

const invertebrateGroupsTable = table(
  ["Group", "Body parts", "Legs", "Examples"],
  [
    ["Insects", "3 (head, thorax, abdomen)", "6", "Housefly, butterfly, ant"],
    ["Arachnids", "2 (head-chest, abdomen)", "8", "Spider, tick, scorpion"],
    ["Myriapods", "Long body in many segments", "Many", "Centipede, millipede"],
    ["Molluscs", "Soft body, often a shell", "None", "Snail, slug"],
    ["Worms", "Soft, long, no legs", "None", "Earthworm, tapeworm"],
  ],
  "Groups of invertebrates",
);

const mosquitoRing = (missing: boolean) =>
  ring(
    "Life cycle of a mosquito",
    [
      [
        "Egg",
        "The female mosquito lays eggs on the surface of still water, such as a puddle or an old tyre.",
        "egg",
      ],
      [
        "Larva",
        "The egg hatches into a larva called a wriggler. It lives in the water and hangs from the surface to breathe.",
        "bug",
      ],
      missing
        ? ["?"]
        : [
            "Pupa",
            "The larva changes into a pupa. It does not feed and rests in the water while its body changes.",
            "droplet",
          ],
      [
        "Adult",
        "An adult mosquito comes out, rests on the water, then flies away. Females bite to take blood.",
        "bug",
      ],
    ],
    {
      centre: "Mosquito",
      caption: "Eggs, larva and pupa all live in water. Only the adult flies.",
    },
  );

const controlTable = table(
  ["Harmful invertebrate", "Harm it does", "Control"],
  [
    [
      "Mosquito",
      "Spreads malaria",
      "Drain still water, sleep under treated nets",
    ],
    [
      "Housefly",
      "Spreads cholera and diarrhoea",
      "Cover food, use latrines, burn rubbish",
    ],
    ["Tick", "Spreads diseases to cattle", "Dip or spray cattle"],
    ["Locust", "Eats crops", "Spray with pesticides"],
  ],
  "Controlling harmful invertebrates",
);

const bloodPathNet = (missing: boolean) =>
  net(
    "Path of blood in the body",
    [
      ["lungs", missing ? "?" : "Lungs", 0.5, 0, "bubbles", "store"],
      ["lheart", "Left side of heart", 0.9, 0.5, "heart", "store"],
      ["body", "Body parts", 0.5, 1, "human", "store"],
      ["rheart", "Right side of heart", 0.1, 0.5, "heart", "store"],
    ],
    [
      ["rheart", "lungs", "Artery: blood low in oxygen"],
      ["lungs", "lheart", "Vein: oxygen-rich blood"],
      ["lheart", "body", "Artery: oxygen-rich blood"],
      ["body", "rheart", "Veins: blood low in oxygen"],
    ],
    missing
      ? []
      : [
          [
            "Right side to lungs",
            "The right side of the heart pumps blood that has little oxygen to the lungs.",
            "heart",
          ],
          [
            "Lungs",
            "In the lungs the blood picks up oxygen and gives away carbon dioxide, which you breathe out.",
            "bubbles",
          ],
          [
            "Back to the left side",
            "Oxygen-rich blood returns to the left side of the heart.",
            "heart",
          ],
          [
            "To the body",
            "The left side pumps the blood through arteries to every part of the body. It gives oxygen to the cells.",
            "human",
          ],
          [
            "Return to the heart",
            "Veins carry blood with little oxygen back to the right side of the heart, and the journey starts again.",
            "heart",
          ],
        ],
    {
      aspect: 0.8,
      caption:
        "Blood makes a double journey: heart to lungs and heart to body.",
    },
  );

const vesselsTable = (missing: boolean) =>
  table(
    ["Blood vessel", "Carries blood", "Special feature"],
    [
      ["Artery", "Away from the heart", "Thick, strong walls"],
      ["Vein", "Towards the heart", missing ? "?" : "Thin walls and valves"],
      [
        "Capillary",
        "Between arteries and veins",
        "Very thin walls, one cell thick",
      ],
    ],
    "Blood vessels",
  );

const bloodTable = (missing: boolean) =>
  table(
    ["Part of blood", "Job"],
    [
      ["Plasma", "Carries digested food, waste and blood cells"],
      ["Red blood cells", missing ? "?" : "Carry oxygen"],
      ["White blood cells", "Fight germs"],
      ["Platelets", "Help blood to clot at a wound"],
    ],
    "Components of blood",
  );

/* ------------------------------------------------------------------ */
/* 1. Fungi: characteristics and examples                             */
/* ------------------------------------------------------------------ */

const fungiFeatures = makeConcept({
  slug: "g6-fungi-characteristics",
  title: "Characteristics and examples of fungi",
  summary:
    "Describe what fungi are, name examples such as mushroom, bread mould, yeast and puffball, and label the parts of a mushroom.",
  lesson: {
    objectives: [
      "State the characteristics of fungi",
      "Give examples of fungi: mushroom, bread mould, yeast and puffball",
      "Name the parts of a mushroom and state what each does",
    ],
    explanation: [
      "Fungi are living things that are not plants or animals. They have no chlorophyll, so they cannot make their own food. They get food from dead things or from living things. Fungi that feed on dead matter, such as rotting wood or old bread, are called saprophytes. Fungi that live on a living host and harm it are parasites.",
      "Most fungi are made of thin threads called hyphae. Many hyphae together form a mycelium. Fungi grow best in warm, damp and dark places. They reproduce by making tiny spores. Spores are very light and are carried by air to new places, where they grow if the place is warm and damp.",
      "Examples of fungi are the mushroom, bread mould, yeast and puffball. Yeast is different because it is only one cell. A puffball is a round fungus. When you touch a ripe puffball, a cloud of spores puffs out.",
      "A mushroom has a cap, gills under the cap, a stalk and hyphae in the soil. The gills make the spores. The stalk holds the cap in the air so that the wind can carry the spores away. The hyphae absorb food from the soil or from rotting wood.",
    ],
    keyFacts: [
      {
        title: "Fungi",
        statement:
          "They have no chlorophyll, so they feed on dead or living things.",
      },
      {
        title: "Spores",
        statement: "Fungi reproduce by tiny spores carried by air.",
      },
      {
        title: "Examples",
        statement: "Mushroom, bread mould, yeast and puffball.",
      },
    ],
    workedExample: {
      problem: "Why can a mushroom grow in the dark but a bean plant cannot?",
      diagram: mushroomPartsTable(false),
      steps: [
        "A bean plant has chlorophyll and needs light to make its food.",
        "A mushroom has no chlorophyll and does not make food using light.",
        "A mushroom absorbs food from dead matter using its hyphae.",
      ],
      answer:
        "A mushroom gets ready-made food from dead matter, so it does not need light.",
    },
    commonMistakes: [
      "Thinking that fungi are plants; they have no chlorophyll and do not make food",
      "Saying that a mushroom's seeds make new mushrooms; fungi use spores, not seeds",
      "Forgetting that yeast is a fungus because it is so small",
    ],
    realLifeLink:
      "Mushrooms grow on rotting logs and on termite mounds after the rains in Kenya. Green or white fuzz on old bread or chapati is bread mould.",
    diagrams: [
      img(
        IMG.fungi,
        "Different kinds of fungi, including mushrooms",
        "Fungi come in many shapes.",
      ),
      fungiExamplesTable,
      mushroomPartsTable(false),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Fungi feeding",
      statement:
        "Fungi have no chlorophyll, so they cannot make food and must feed on other things.",
    },
    {
      kind: "definition",
      title: "Spore",
      statement:
        "A spore is a tiny cell made by a fungus that can grow into a new fungus.",
    },
  ],
  questions: [
    vq({
      key: "st6-fungi-1",
      difficulty: "foundation",
      prompt: "Which of these is a fungus?",
      answer: mcq(["Maize", "Mushroom", "Sukuma wiki", "Beans"], 1),
      finalAnswer: "Mushroom",
      steps: [s("Mushroom is a fungus", "The others are plants.", "B1")],
    }),
    vq({
      key: "st6-fungi-2",
      difficulty: "foundation",
      prompt: "What are the tiny cells by which fungi reproduce called?",
      answer: { type: "text", accepted: ["spores", "spore", "the spores"] },
      finalAnswer: "Spores",
      steps: [s("Fungi make spores", "Spores grow into new fungi.", "B1")],
    }),
    vq({
      key: "st6-fungi-3",
      difficulty: "standard",
      prompt: "Use the table. What is the job of the gills of a mushroom?",
      diagram: mushroomPartsTable(true),
      answer: mcq(
        [
          "To absorb food",
          "To make and release spores",
          "To hold up the cap",
          "To make food using light",
        ],
        1,
      ),
      finalAnswer: "To make and release spores",
      steps: [
        s("Gills are under the cap", "They are the spore-making part.", "M1"),
        s("They release spores", "The spores are carried away by air.", "A1"),
      ],
    }),
    vq({
      key: "st6-fungi-4",
      difficulty: "standard",
      prompt: "Why can fungi not make their own food?",
      answer: mcq(
        [
          "They live in the soil",
          "They have no chlorophyll",
          "They have no hyphae",
          "They grow too slowly",
        ],
        1,
      ),
      finalAnswer: "They have no chlorophyll",
      steps: [
        s(
          "Making food needs chlorophyll",
          "Fungi lack it, so they feed on other things.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-fungi-5",
      difficulty: "standard",
      prompt: "Which fungus is made of only one cell?",
      diagram: fungiExamplesTable,
      answer: { type: "text", accepted: ["yeast", "yeasts", "the yeast"] },
      finalAnswer: "Yeast",
      steps: [
        s("Look at the Kind column", "Only one fungus is one-celled.", "M1"),
        s("It is yeast", "The others are many-celled.", "A1"),
      ],
    }),
    vq({
      key: "st6-fungi-6",
      difficulty: "advanced",
      prompt:
        "After rain, mushrooms appear on a rotting log. Which statement explains how they got food?",
      answer: mcq(
        [
          "They made food using sunlight",
          "They absorbed food from the dead wood using hyphae",
          "They ate insects",
          "They absorbed food from the air",
        ],
        1,
      ),
      finalAnswer: "They absorbed food from the dead wood using hyphae",
      steps: [
        s(
          "Mushrooms cannot make their own food",
          "They have no chlorophyll.",
          "M1",
        ),
        s(
          "Hyphae grow into the log",
          "They absorb food from the dead wood.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Fungi: useful and harmful                                       */
/* ------------------------------------------------------------------ */

const fungiUses = makeConcept({
  slug: "g6-useful-and-harmful-fungi",
  title: "Useful and harmful fungi",
  summary:
    "Explain how fungi help and harm people, and carry out an investigation to grow bread mould.",
  lesson: {
    objectives: [
      "Give examples of useful fungi",
      "Give examples of harmful fungi",
      "Carry out an investigation to grow bread mould",
    ],
    explanation: [
      "Many fungi are useful. Yeast is used to make bread dough rise. It feeds on sugar and gives off a gas that makes small holes in the dough. Some mushrooms are eaten as nutritious food. Fungi called Penicillium are used to make penicillin, a medicine for killing germs. Fungi also rot dead plants and animals, so the nutrients go back to the soil.",
      "Some fungi are harmful. Ringworm and athlete's foot are skin diseases caused by fungi. Mould makes bread, chapati, fruits and leather go bad. Mould on stored maize and groundnuts can produce poison that makes people and animals sick. Some mushrooms are poisonous. Never eat a wild mushroom unless an adult who knows says it is safe. Some fungi also cause plant diseases, such as rust on wheat and smut on maize.",
      "To grow bread mould, moisten a slice of bread and leave it in the air for a short time. Place it in a plastic bag and keep it in a warm, dark place. Look at it each day. After a few days, white fluffy threads appear. Later, tiny black dots show up. The dots hold the spores.",
      "The investigation shows that fungi need food, moisture and warmth. To keep bread fresh, we keep it dry and cool, and we eat it before it spoils. Wash your hands after the activity and do not smell the mould, because the spores can make some people ill.",
    ],
    keyFacts: [
      {
        title: "Useful fungi",
        statement:
          "Yeast for baking, edible mushrooms, penicillin and decay of dead matter.",
      },
      {
        title: "Harmful fungi",
        statement:
          "Skin diseases, spoiled food, poisonous mushrooms and plant diseases.",
      },
      { title: "Bread mould needs", statement: "Food, moisture and warmth." },
    ],
    workedExample: {
      problem:
        "Two slices of bread are left for a week. One is damp and in a warm cupboard. The other is dry and in a cool place. Which grows mould, and why?",
      diagram: breadMouldFlow(false),
      steps: [
        "Fungi need moisture and warmth to grow.",
        "The damp slice in the warm cupboard has both.",
        "The dry, cool slice lacks them.",
      ],
      answer:
        "The damp slice in the warm cupboard grows mould because it has moisture and warmth.",
    },
    commonMistakes: [
      "Saying all fungi are harmful; yeast and some mushrooms are useful",
      "Eating wild mushrooms because they look like the ones we buy",
      "Thinking that mould grows best on dry, cold bread",
    ],
    realLifeLink:
      "Bakeries use yeast for bread. Farmers dry maize well before storing it so that mould does not grow. Ringworm is common among children and is treated with medicine from the clinic.",
    diagrams: [usefulHarmfulTable(false), breadMouldFlow(false)],
  },
  principles: [
    {
      kind: "principle",
      title: "Growth of fungi",
      statement: "Fungi grow where there is food, moisture and warmth.",
    },
    {
      kind: "property",
      title: "Fungi can help and harm",
      statement:
        "Some fungi are useful to people, others cause disease and food spoilage.",
    },
  ],
  questions: [
    vq({
      key: "st6-fungiuse-1",
      difficulty: "foundation",
      prompt: "Which fungus is used to make bread rise?",
      answer: { type: "text", accepted: ["yeast", "yeasts", "the yeast"] },
      finalAnswer: "Yeast",
      steps: [s("Yeast", "It gives off a gas that makes dough rise.", "B1")],
    }),
    vq({
      key: "st6-fungiuse-2",
      difficulty: "foundation",
      prompt: "Which of these diseases is caused by a fungus?",
      answer: mcq(["Malaria", "Ringworm", "Cholera", "Measles"], 1),
      finalAnswer: "Ringworm",
      steps: [
        s(
          "Ringworm is a fungal skin disease",
          "Malaria is spread by mosquitoes, and the others are not caused by fungi.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-fungiuse-3",
      difficulty: "standard",
      prompt: "Use the table. Why is Penicillium useful?",
      diagram: usefulHarmfulTable(true),
      answer: mcq(
        [
          "It makes dough rise",
          "It is used to make medicine for killing germs",
          "It spoils food",
          "It gives us milk",
        ],
        1,
      ),
      finalAnswer: "It is used to make the medicine penicillin",
      steps: [
        s(
          "Penicillium is a useful fungus",
          "Look at the Useful or harmful column.",
          "M1",
        ),
        s("It is used to make penicillin", "Penicillin kills germs.", "A1"),
      ],
    }),
    vq({
      key: "st6-fungiuse-4",
      difficulty: "standard",
      prompt: "Which step is missing from the bread mould investigation?",
      diagram: breadMouldFlow(true),
      answer: mcq(
        [
          "Boil the bread",
          "Leave the bread in the air for a while",
          "Freeze the bread",
          "Cover the bread in oil",
        ],
        1,
      ),
      finalAnswer: "Expose the bread to air",
      steps: [
        s("Spores come from the air", "They must land on the bread.", "M1"),
        s(
          "Expose the bread to air",
          "Then it can be sealed and kept warm.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-fungiuse-5",
      difficulty: "standard",
      prompt:
        "Name one way in which a farmer can stop mould from growing on stored maize.",
      answer: {
        type: "text",
        accepted: [
          "dry it well",
          "dry the maize",
          "drying",
          "keep it dry",
          "store it dry",
          "dry the maize well before storing",
          "dry well",
        ],
      },
      finalAnswer: "Dry the maize well and store it in a dry place",
      steps: [
        s(
          "Fungi need moisture",
          "Dry maize does not allow mould to grow.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-fungiuse-6",
      difficulty: "advanced",
      prompt:
        "A learner put damp bread in a plastic bag in a warm cupboard. After one week there were black dots on it. What are the black dots?",
      answer: mcq(
        [
          "Eggs of insects",
          "Dirt from the cupboard",
          "Parts of the fungus that hold spores",
          "Seeds of the bread",
        ],
        2,
      ),
      finalAnswer: "Parts of the fungus that hold spores",
      steps: [
        s(
          "The bread had food, warmth and moisture",
          "So bread mould grew.",
          "M1",
        ),
        s(
          "The black dots hold the spores",
          "They spread the mould to new places.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Invertebrates: groups                                           */
/* ------------------------------------------------------------------ */

const invertebrateGroups = makeConcept({
  slug: "g6-groups-of-invertebrates",
  title: "Groups of invertebrates",
  summary:
    "Describe the characteristics of insects, arachnids, myriapods, molluscs and worms, and use a decision-tree key to name them.",
  lesson: {
    objectives: [
      "Describe the characteristics of insects, arachnids, myriapods, molluscs and worms",
      "Count body parts and legs to tell insects from arachnids",
      "Use a decision-tree key to classify invertebrates",
    ],
    explanation: [
      "Invertebrates are animals without a backbone. Most animals on Earth are invertebrates. We put them into groups by looking at their body parts and legs.",
      "Insects have a body in three parts: head, thorax and abdomen. They have six legs, and one pair of antennae. Most adults have wings. Examples are the housefly, ant, butterfly, bee and locust. Arachnids have two body parts: a head-chest part and an abdomen. They have eight legs, and they have no antennae and no wings. Examples are the spider, tick, mite and scorpion.",
      "Myriapods have a long body made of many segments, with many legs. A centipede has one pair of legs on each segment. A millipede has two pairs. Molluscs have a soft body and no legs. Many have a hard shell, such as snails, and some do not, such as slugs. Worms have a soft, long body with no legs. Earthworms, tapeworms and roundworms are examples.",
      "A key helps us name a living thing by asking questions. In a decision tree key, each answer leads to the next question until we get a group name. Begin by asking whether the animal has jointed legs. Then count the legs.",
    ],
    keyFacts: [
      { title: "Insects", statement: "Three body parts and six legs." },
      { title: "Arachnids", statement: "Two body parts and eight legs." },
      {
        title: "Others",
        statement: "Myriapods have many legs; molluscs and worms have none.",
      },
    ],
    workedExample: {
      problem:
        "A small animal has two body parts and eight legs. Which group is it in?",
      diagram: invertebrateKey(false),
      steps: [
        "It has jointed legs, so go to the leg count.",
        "Eight legs leads to arachnid on the key.",
        "A spider is an example.",
      ],
      answer: "An arachnid, such as a spider.",
    },
    commonMistakes: [
      "Calling a spider an insect; it has eight legs and two body parts",
      "Thinking that all invertebrates have shells",
      "Mixing up centipedes and millipedes; centipedes have one pair of legs on each segment",
    ],
    realLifeLink:
      "Termites, flies and ants are insects on every Kenyan farm. Ticks that live on cattle are arachnids. Earthworms in the shamba loosen the soil.",
    diagrams: [
      img(
        IMG.invertebrates,
        "A set of different invertebrate animals",
        "Invertebrates have no backbone.",
      ),
      invertebrateGroupsTable,
      invertebrateKey(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Invertebrate",
      statement: "An invertebrate is an animal without a backbone.",
    },
    {
      kind: "property",
      title: "Insects and arachnids",
      statement:
        "Insects have 3 body parts and 6 legs; arachnids have 2 body parts and 8 legs.",
    },
  ],
  questions: [
    vq({
      key: "st6-invert-1",
      difficulty: "foundation",
      prompt: "How many legs does an insect have?",
      answer: { type: "numeric", value: 6 },
      finalAnswer: "6",
      steps: [s("Insects have six legs", "Three pairs of legs.", "B1")],
    }),
    vq({
      key: "st6-invert-2",
      difficulty: "foundation",
      prompt: "Which of these is an arachnid?",
      answer: mcq(["Housefly", "Spider", "Ant", "Butterfly"], 1),
      finalAnswer: "Spider",
      steps: [
        s(
          "A spider has eight legs and two body parts",
          "The others are insects.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-invert-3",
      difficulty: "standard",
      prompt:
        "Use the key. A snail has a soft body and a shell. Which group is it in?",
      diagram: invertebrateKey(false),
      answer: mcq(["Insect", "Arachnid", "Mollusc", "Worm"], 2),
      finalAnswer: "Mollusc",
      steps: [
        s("A snail has no jointed legs", "Follow the No arrow.", "M1"),
        s("It has a soft body and shell", "So it is a mollusc.", "A1"),
      ],
    }),
    vq({
      key: "st6-invert-4",
      difficulty: "standard",
      prompt: "Name the three parts of the body of an insect.",
      answer: {
        type: "text",
        accepted: [
          "head, thorax and abdomen",
          "head thorax abdomen",
          "head, thorax, abdomen",
          "head thorax and abdomen",
          "head, thorax and abdomen.",
        ],
      },
      finalAnswer: "Head, thorax and abdomen",
      steps: [
        s("Head, thorax and abdomen", "These are the three parts.", "B1"),
      ],
    }),
    vq({
      key: "st6-invert-5",
      difficulty: "standard",
      prompt:
        "Look at the key. What is the missing group, which has eight legs?",
      diagram: invertebrateKey(true),
      answer: mcq(["Insect", "Arachnid", "Myriapod", "Mollusc"], 1),
      finalAnswer: "Arachnid",
      steps: [
        s(
          "The box follows the answer 8 legs",
          "Eight legs is for one group.",
          "M1",
        ),
        s("Arachnid", "Examples are spiders and ticks.", "A1"),
      ],
    }),
    vq({
      key: "st6-invert-6",
      difficulty: "advanced",
      prompt:
        "A centipede has 15 body segments and one pair of legs on each segment. How many legs does it have?",
      answer: { type: "numeric", value: 30 },
      finalAnswer: "30",
      steps: [
        s("One pair is 2 legs per segment", "A pair has two legs.", "M1"),
        s("$15 \\times 2 = 30$", "Multiply segments by 2.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Invertebrates: life cycle and control                           */
/* ------------------------------------------------------------------ */

const invertebrateControl = makeConcept({
  slug: "g6-life-cycle-and-control-of-invertebrates",
  title: "Life cycle and control of harmful invertebrates",
  summary:
    "Describe the life cycle of a mosquito and explain how to control harmful invertebrates such as mosquitoes, houseflies and ticks.",
  lesson: {
    objectives: [
      "Describe the life cycle of a mosquito",
      "Name harmful invertebrates and the harm they do",
      "Suggest ways of controlling harmful invertebrates",
    ],
    explanation: [
      "Many insects change shape as they grow. A mosquito goes through four stages: egg, larva, pupa and adult. The female lays her eggs on still water. The eggs hatch into larvae called wrigglers. The larva becomes a pupa, which does not feed. Then an adult mosquito comes out and flies away.",
      "A housefly has the same four stages. The female lays eggs in rubbish, animal dung or rotting food. The larvae are called maggots. They become pupae and then adult flies. Knowing where the young stages live shows us where to stop them.",
      "Some invertebrates are harmful. The female Anopheles mosquito spreads malaria. Houseflies carry germs on their legs from rubbish to food and spread cholera, typhoid and diarrhoea. Ticks suck the blood of cattle and spread diseases. Locusts eat crops and cause hunger.",
      "To control mosquitoes, we drain or cover still water, clear bushes around homes and sleep under treated nets. To control houseflies, we cover food, use latrines, keep rubbish in covered bins and burn or bury waste. Farmers dip or spray cattle to kill ticks. Locusts are controlled by spraying pesticides, often from aeroplanes.",
    ],
    keyFacts: [
      {
        title: "Mosquito life cycle",
        statement: "Egg, larva, pupa, adult. The first three live in water.",
      },
      {
        title: "Housefly life cycle",
        statement:
          "Egg, larva (maggot), pupa, adult. The young live in rubbish.",
      },
      {
        title: "Control",
        statement: "Remove the breeding place and keep food covered.",
      },
    ],
    workedExample: {
      problem:
        "Children find many wrigglers in an old tyre that has rain water in it. What should the school do?",
      diagram: mosquitoRing(false),
      steps: [
        "Wrigglers are mosquito larvae that live in still water.",
        "The tyre is a breeding place.",
        "Emptying the tyre and turning it over stops the cycle.",
      ],
      answer:
        "Empty the water and turn the tyre over or remove it, so mosquitoes cannot breed.",
    },
    commonMistakes: [
      "Thinking that all mosquitoes spread malaria; only some female Anopheles mosquitoes do",
      "Saying that the pupa feeds; it does not",
      "Only killing adults and leaving the breeding places",
    ],
    realLifeLink:
      "In Kenya, treated nets and clearing stagnant water near Lake Victoria help to fight malaria. Dipping cattle weekly controls ticks.",
    diagrams: [mosquitoRing(false), controlTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Breaking the life cycle",
      statement:
        "Removing the places where young stages grow stops harmful insects from increasing.",
    },
    {
      kind: "definition",
      title: "Larva",
      statement:
        "A larva is the young stage of an insect that hatches from an egg.",
    },
  ],
  questions: [
    vq({
      key: "st6-invctrl-1",
      difficulty: "foundation",
      prompt: "Which disease is spread by mosquitoes?",
      answer: mcq(["Malaria", "Ringworm", "Cough", "Mumps"], 0),
      finalAnswer: "Malaria",
      steps: [
        s(
          "Female Anopheles mosquitoes spread malaria",
          "They carry the germ in their bite.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-invctrl-2",
      difficulty: "foundation",
      prompt: "How many stages are in the life cycle of a mosquito?",
      diagram: mosquitoRing(false),
      answer: { type: "numeric", value: 4 },
      finalAnswer: "4",
      steps: [
        s("Egg, larva, pupa and adult", "Count the stages in the ring.", "B1"),
      ],
    }),
    vq({
      key: "st6-invctrl-3",
      difficulty: "standard",
      prompt: "What is the missing stage in the life cycle of a mosquito?",
      diagram: mosquitoRing(true),
      answer: mcq(["Seed", "Pupa", "Nymph", "Maggot"], 1),
      finalAnswer: "Pupa",
      steps: [
        s(
          "The stage comes after the larva",
          "The order is egg, larva, pupa, adult.",
          "M1",
        ),
        s("Pupa", "It rests in the water.", "A1"),
      ],
    }),
    vq({
      key: "st6-invctrl-4",
      difficulty: "standard",
      prompt: "Use the table. How can farmers control ticks on cattle?",
      diagram: controlTable,
      answer: {
        type: "text",
        accepted: [
          "dip them",
          "dipping",
          "spray them",
          "spraying",
          "dip or spray",
          "dipping cattle",
          "spray cattle",
          "dip the cattle",
          "spraying cattle",
          "dip or spray cattle",
        ],
      },
      finalAnswer: "Dip or spray the cattle",
      steps: [
        s(
          "Find ticks in the table",
          "The Control column shows the answer.",
          "M1",
        ),
        s("Dip or spray cattle", "This kills the ticks.", "A1"),
      ],
    }),
    vq({
      key: "st6-invctrl-5",
      difficulty: "standard",
      prompt: "Where does a housefly lay its eggs?",
      answer: mcq(
        [
          "In clean water",
          "In rubbish and dung",
          "In the soil under crops",
          "In bread",
        ],
        1,
      ),
      finalAnswer: "In rubbish and dung",
      steps: [
        s(
          "Flies lay eggs where there is rotting food",
          "The maggots feed on it.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-invctrl-6",
      difficulty: "advanced",
      prompt:
        "Spraying adult mosquitoes kills them, but they come back after a few weeks. Which action gives a longer-lasting solution?",
      answer: mcq(
        [
          "Spraying more often",
          "Draining still water where the larvae live",
          "Painting walls",
          "Keeping doors open",
        ],
        1,
      ),
      finalAnswer: "Draining still water where the larvae live",
      steps: [
        s(
          "New adults come from eggs and larvae in water",
          "So the breeding place is the real source.",
          "M1",
        ),
        s("Remove the still water", "Then no new mosquitoes can grow.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Circulatory system: heart and blood vessels                     */
/* ------------------------------------------------------------------ */

const heartVessels = makeConcept({
  slug: "g6-heart-and-blood-vessels",
  title: "The heart and blood vessels",
  summary:
    "Describe the heart, the three kinds of blood vessels, and the path of blood through the body.",
  lesson: {
    objectives: [
      "State what the circulatory system does",
      "Describe the heart and the arteries, veins and capillaries",
      "Trace the path of blood around the body",
    ],
    explanation: [
      "The circulatory system moves blood around the body. It is made of the heart, the blood vessels and the blood. Blood carries oxygen and digested food to all cells. It also carries waste, such as carbon dioxide, away from the cells.",
      "The heart is a muscle about the size of your fist. It lies in the chest, slightly to the left. It has four chambers and a wall that splits it into a right side and a left side. When it squeezes and relaxes, it pumps blood. You can feel this as your pulse. A resting child has about 70 to 100 heartbeats in one minute.",
      "Blood moves in three kinds of vessels. Arteries carry blood away from the heart. They have thick, strong walls. Veins carry blood back to the heart. They have thinner walls and valves that stop the blood from flowing backwards. Capillaries are very tiny vessels that join the arteries to the veins. Their walls are very thin, so oxygen and food pass out to the cells.",
      "The path of blood has two loops. The right side of the heart pumps blood with little oxygen to the lungs. In the lungs the blood picks up oxygen. It returns to the left side of the heart. The left side pumps it to the whole body. Then the blood returns to the right side through veins.",
    ],
    keyFacts: [
      {
        title: "Heart",
        statement: "A muscle that pumps blood around the body.",
      },
      {
        title: "Vessels",
        statement:
          "Arteries take blood from the heart, veins return it, capillaries join them.",
      },
      {
        title: "Two loops",
        statement: "Heart to lungs, and heart to the rest of the body.",
      },
    ],
    workedExample: {
      problem:
        "Trace the path of blood after it leaves the right side of the heart.",
      diagram: bloodPathNet(false),
      steps: [
        "The right side pumps blood to the lungs.",
        "In the lungs blood gains oxygen and goes to the left side of the heart.",
        "The left side pumps it to the body, then it returns to the right side.",
      ],
      answer:
        "Right side of the heart, lungs, left side of the heart, body, right side of the heart.",
    },
    commonMistakes: [
      "Thinking that the heart is on the far left; it is in the middle of the chest, tilted left",
      "Mixing up arteries and veins; arteries carry blood away from the heart",
      "Thinking that the blood in the veins is blue; it is dark red",
    ],
    realLifeLink:
      "When you run in a game of football, your heart beats faster to take more oxygen to your muscles. Nurses feel the pulse at your wrist to count your heartbeat.",
    diagrams: [
      img(
        IMG.heart,
        "A diagram of the human heart",
        "The heart has four chambers.",
      ),
      bloodPathNet(false),
      vesselsTable(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Artery",
      statement:
        "An artery is a blood vessel that carries blood away from the heart.",
    },
    {
      kind: "definition",
      title: "Vein",
      statement:
        "A vein is a blood vessel that carries blood towards the heart.",
    },
  ],
  questions: [
    vq({
      key: "st6-heart-1",
      difficulty: "foundation",
      prompt: "What does the heart do?",
      answer: mcq(
        ["Digests food", "Pumps blood", "Makes air", "Filters urine"],
        1,
      ),
      finalAnswer: "Pumps blood",
      steps: [
        s(
          "The heart pumps blood",
          "It is a muscle that squeezes and relaxes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-heart-2",
      difficulty: "foundation",
      prompt: "How many chambers does the human heart have?",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "4",
      steps: [
        s(
          "The heart has four chambers",
          "Two on the right and two on the left.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-heart-3",
      difficulty: "standard",
      prompt: "Use the table. Which feature belongs in the box marked ?",
      diagram: vesselsTable(true),
      answer: mcq(
        [
          "Thick walls",
          "Valves to stop backflow",
          "Walls one cell thick",
          "No walls",
        ],
        1,
      ),
      finalAnswer: "Thin walls and valves",
      steps: [
        s(
          "Veins carry blood towards the heart",
          "The blood is under low pressure.",
          "M1",
        ),
        s(
          "They have valves",
          "The valves stop the blood from flowing backwards.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "st6-heart-4",
      difficulty: "standard",
      prompt: "In the path of blood, what is the missing organ marked ?",
      diagram: bloodPathNet(true),
      answer: { type: "text", accepted: ["lungs", "the lungs", "lung"] },
      finalAnswer: "Lungs",
      steps: [
        s(
          "Blood from the right side has little oxygen",
          "It needs to pick up oxygen.",
          "M1",
        ),
        s("It goes to the lungs", "The lungs add oxygen.", "A1"),
      ],
    }),
    vq({
      key: "st6-heart-5",
      difficulty: "standard",
      prompt: "Which blood vessels are the tiniest and join arteries to veins?",
      answer: mcq(["Arteries", "Veins", "Capillaries", "Valves"], 2),
      finalAnswer: "Capillaries",
      steps: [
        s(
          "Capillaries",
          "Their thin walls let oxygen and food pass to the cells.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-heart-6",
      difficulty: "advanced",
      prompt:
        "A girl's heart beats 80 times in one minute. How many times does it beat in 5 minutes?",
      answer: { type: "numeric", value: 400 },
      finalAnswer: "400",
      steps: [
        s("Heartbeats in 1 minute: 80", "Use the rate given.", "M1"),
        s("$80 \\times 5 = 400$", "Multiply by 5 minutes.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Circulatory system: blood and care                              */
/* ------------------------------------------------------------------ */

const bloodAndCare = makeConcept({
  slug: "g6-blood-and-care-of-the-circulatory-system",
  title: "Blood and caring for the circulatory system",
  summary:
    "Name the components of blood and their jobs, and describe ways to keep the heart and blood healthy.",
  lesson: {
    objectives: [
      "Name the components of blood and state their jobs",
      "Explain how the heart rate changes with activity",
      "Describe ways of caring for the circulatory system",
    ],
    explanation: [
      "Blood has four main parts. Plasma is the yellow liquid that makes up more than half of the blood. It carries digested food, waste and blood cells. Red blood cells carry oxygen from the lungs to the body. They contain a red substance called haemoglobin. White blood cells fight germs. Platelets help the blood to clot, which stops bleeding from a cut.",
      "When you exercise, your muscles need more oxygen. So your heart beats faster and you breathe faster. When you rest, your heartbeat slows down. We can measure the pulse at the wrist or neck by counting beats in one minute.",
      "We can take good care of the circulatory system. Eat a balanced diet with fruits and vegetables like sukuma wiki. Eat foods with iron, such as liver, beans and dark green leaves, to make healthy red blood. Do regular exercise, such as running or playing football. Avoid too much fat, sugar and salt. Drink clean water.",
      "We must also avoid things that harm the heart and blood. Smoking, alcohol and drugs damage the heart and blood vessels. Treat cuts quickly to avoid germs entering the blood. Go for regular check-ups at a health centre. Sleep enough every night.",
    ],
    keyFacts: [
      {
        title: "Blood parts",
        statement: "Plasma, red blood cells, white blood cells and platelets.",
      },
      { title: "Red blood cells", statement: "They carry oxygen." },
      {
        title: "Care",
        statement:
          "Balanced diet, exercise, rest and avoiding smoking and drugs.",
      },
    ],
    workedExample: {
      problem: "Why does the heart beat faster when you run?",
      diagram: bloodTable(false),
      steps: [
        "Running makes muscles work harder.",
        "Muscles need more oxygen and food.",
        "The heart pumps faster to deliver more blood.",
      ],
      answer:
        "The muscles need more oxygen, so the heart beats faster to carry more blood.",
    },
    commonMistakes: [
      "Saying that white blood cells carry oxygen; red blood cells do",
      "Thinking that the plasma is a cell; it is a liquid",
      "Believing that exercise is bad for the heart; regular exercise makes it strong",
    ],
    realLifeLink:
      "Eating beans, liver and omena helps to build healthy blood. A child who gets a wound on the knee while playing has platelets that clot the blood to stop bleeding.",
    diagrams: [
      bloodTable(false),
      img(
        IMG.heart,
        "A diagram of the human heart",
        "A healthy heart pumps blood well.",
      ),
    ],
  },
  principles: [
    {
      kind: "property",
      title: "Red blood cells",
      statement:
        "Red blood cells carry oxygen from the lungs to all parts of the body.",
    },
    {
      kind: "principle",
      title: "Heart rate and activity",
      statement:
        "The heart beats faster during exercise because the body needs more oxygen.",
    },
  ],
  questions: [
    vq({
      key: "st6-blood-1",
      difficulty: "foundation",
      prompt: "Which part of the blood carries oxygen?",
      answer: mcq(
        ["Plasma", "Red blood cells", "White blood cells", "Platelets"],
        1,
      ),
      finalAnswer: "Red blood cells",
      steps: [
        s("Red blood cells carry oxygen", "They contain haemoglobin.", "B1"),
      ],
    }),
    vq({
      key: "st6-blood-2",
      difficulty: "foundation",
      prompt: "Which blood cells fight germs?",
      answer: {
        type: "text",
        accepted: [
          "white blood cells",
          "white cells",
          "white blood cell",
          "the white blood cells",
        ],
      },
      finalAnswer: "White blood cells",
      steps: [
        s(
          "White blood cells",
          "They destroy germs that get into the body.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "st6-blood-3",
      difficulty: "standard",
      prompt: "Use the table. Which part of blood helps it to clot at a wound?",
      diagram: bloodTable(false),
      answer: mcq(
        ["Plasma", "Red blood cells", "Platelets", "White blood cells"],
        2,
      ),
      finalAnswer: "Platelets",
      steps: [
        s("Look at the job column", "Find clotting.", "M1"),
        s("Platelets", "They help stop bleeding.", "A1"),
      ],
    }),
    vq({
      key: "st6-blood-4",
      difficulty: "standard",
      prompt: "What is the job of the red blood cells, marked ? in the table?",
      diagram: bloodTable(true),
      answer: mcq(
        [
          "Fight germs",
          "Clot blood",
          "Carry oxygen",
          "Carry digested food only",
        ],
        2,
      ),
      finalAnswer: "Carry oxygen",
      steps: [
        s("Red blood cells contain haemoglobin", "It joins with oxygen.", "M1"),
        s("They carry oxygen", "From the lungs to the body.", "A1"),
      ],
    }),
    vq({
      key: "st6-blood-5",
      difficulty: "standard",
      prompt: "Which action helps to keep the circulatory system healthy?",
      answer: mcq(
        [
          "Smoking",
          "Eating too much fat",
          "Regular exercise",
          "Sleeping very little",
        ],
        2,
      ),
      finalAnswer: "Regular exercise",
      steps: [
        s("Exercise strengthens the heart", "The other choices harm it.", "B1"),
      ],
    }),
    vq({
      key: "st6-blood-6",
      difficulty: "advanced",
      prompt:
        "Amina's pulse is 72 beats per minute at rest. After running it is higher. Explain why.",
      answer: mcq(
        [
          "Her heart is tired",
          "Her muscles need more oxygen, so the heart pumps faster",
          "Her blood is lost",
          "Her lungs stop working",
        ],
        1,
      ),
      finalAnswer: "Her muscles need more oxygen, so the heart pumps faster",
      steps: [
        s(
          "Running makes muscles work harder",
          "They need more oxygen and food.",
          "M1",
        ),
        s("The heart beats faster", "So more blood is delivered.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const livingThings6: StrandSeed = {
  slug: "living-things-and-their-environment",
  title: "Living Things and their Environment",
  subStrands: [
    {
      slug: "fungi",
      title: "Fungi",
      description:
        "Characteristics and examples of fungi, parts of a mushroom, useful and harmful fungi and growing bread mould.",
      concepts: [fungiFeatures, fungiUses],
    },
    {
      slug: "invertebrates-g6",
      title: "Invertebrates",
      description:
        "Groups of invertebrates, a decision-tree key, the life cycle of a mosquito and control of harmful invertebrates.",
      concepts: [invertebrateGroups, invertebrateControl],
    },
    {
      slug: "human-circulatory-system",
      title: "Human Circulatory System",
      description:
        "The heart, blood vessels, path of blood, components of blood and care of the circulatory system.",
      concepts: [heartVessels, bloodAndCare],
    },
  ],
};
