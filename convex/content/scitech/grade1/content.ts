import type { StrandSeed } from "../../types.ts";
import {
  flow,
  makeConcept,
  s,
  table,
  vq,
} from "../../science/_helpers.ts";

/* KICD Lower Primary Grade 1 Science and Technology.
 * Strand: Living and Non-living Things. */

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});

const text = (accepted: string[]) => ({
  type: "text" as const,
  accepted,
});

const livingTable = table(
  ["Living thing", "What it does"],
  [
    ["Animal (cow)", "Moves, eats grass, has babies"],
    ["Plant (maize)", "Grows, needs water and sun, makes seeds"],
    ["Human (you)", "Grows, eats, breathes, plays"],
  ],
  "Living things",
);

const nonLivingTable = table(
  ["Thing", "Is it living?"],
  [
    ["Stone", "No"],
    ["Toy car", "No"],
    ["Pencil", "No"],
    ["Water", "No"],
    ["Table", "No"],
  ],
  "Non-living things",
);

const needsFlow = flow(
  "What living things need",
  [
    ["Food", "Living things eat to get energy."],
    ["Water", "Living things drink or take in water."],
    ["Air", "Animals and people breathe air."],
    ["Shelter", "Living things need a safe place to live."],
  ],
  { caption: "Living things need food, water, air and shelter." },
);

/* ------------------------------------------------------------------ */
/* 1. Living things                                                    */
/* ------------------------------------------------------------------ */

const livingThings1 = makeConcept({
  slug: "g1-living-things",
  title: "Living things: animals, plants and humans",
  summary:
    "Name animals, plants and humans as living things, and say what living things need to grow.",
  lesson: {
    objectives: [
      "Name animals, plants and humans as living things",
      "Say what living things need: food, water, air and shelter",
      "Tell the difference between living and non-living things",
    ],
    explanation: [
      "Everything around us is either a living thing or a non-living thing. Living things are animals, plants and humans. A cow, a hen, a dog and a butterfly are animals. A maize plant, a mango tree and a flower are plants. You and your family are humans.",
      "All living things can grow. A baby grows into a big person. A small seed grows into a big tree. Living things also move. Animals walk or fly. Plants move their leaves towards the sun. People walk, run and play.",
      "Living things need food, water, air and shelter to stay alive. Animals eat grass, meat or other food. Plants need sunlight, water and soil to grow. People need food, clean water and a safe home. When living things do not get what they need, they can get sick or die.",
    ],
    keyFacts: [
      {
        title: "Living things",
        statement: "Animals, plants and humans are living things.",
      },
      {
        title: "They grow and move",
        statement:
          "Living things grow bigger and they can move in some way.",
      },
      {
        title: "Their needs",
        statement:
          "Living things need food, water, air and shelter.",
      },
    ],
    workedExample: {
      problem: "Is a hen a living thing? Give two reasons.",
      steps: [
        "A hen is an animal.",
        "It eats food, drinks water and has chicks that grow.",
        "So a hen is a living thing.",
      ],
      answer: "Yes, a hen is a living thing because it grows and needs food and water.",
    },
    commonMistakes: [
      "Thinking plants are not living because they do not walk",
      "Thinking toys or stones are living because we like them",
      "Forgetting that people are also living things",
    ],
    realLifeLink:
      "In your home you are a living thing, the maize in the shamba is a living thing, and even the small ant on the floor is a living thing. We must feed and care for living things.",
    diagrams: [livingTable, needsFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Living thing",
      statement:
        "A living thing grows, needs food, water and air, and can move. Animals, plants and humans are living things.",
    },
    {
      kind: "property",
      title: "Needs of living things",
      statement: "Living things need food, water, air and shelter.",
    },
  ],
  questions: [
    vq({
      key: "sci1-living-1",
      difficulty: "foundation",
      prompt: "Which of these is a living thing?",
      answer: mcq(["Stone", "Toy car", "Cow", "Pencil"], 2),
      finalAnswer: "Cow",
      steps: [
        s("A cow is an animal", "Animals are living things.", "B1"),
      ],
    }),
    vq({
      key: "sci1-living-2",
      difficulty: "foundation",
      prompt: "Which of these is a plant?",
      answer: mcq(["Dog", "Maize plant", "Chair", "River"], 1),
      finalAnswer: "Maize plant",
      steps: [
        s("A maize plant grows from a seed", "Plants are living things.", "B1"),
      ],
    }),
    vq({
      key: "sci1-living-3",
      difficulty: "foundation",
      prompt:
        "Name one thing that all living things need to stay alive.",
      answer: text([
        "food",
        "water",
        "air",
        "shelter",
        "a home",
      ]),
      finalAnswer: "Food (or water, air or shelter)",
      steps: [
        s("Living things need food and water", "They also need air and shelter.", "B1"),
      ],
    }),
    vq({
      key: "sci1-living-4",
      difficulty: "standard",
      prompt:
        "Look at the table of living things. Which living thing is a human?",
      diagram: livingTable,
      answer: mcq(["Cow", "Maize", "You", "Hen"], 2),
      finalAnswer: "You (a human)",
      steps: [
        s("Humans are people", "You and your family are humans.", "M1"),
        s("So 'you' is the human", "It fills the missing row.", "A1"),
      ],
    }),
    vq({
      key: "sci1-living-5",
      difficulty: "standard",
      prompt:
        "A baby grows into a big person. What does this show about living things?",
      answer: mcq(
        [
          "Living things can grow",
          "Living things are made of stone",
          "Living things do not move",
          "Living things are toys",
        ],
        0,
      ),
      finalAnswer: "Living things can grow",
      steps: [
        s("The baby became bigger", "Growing is something living things do.", "M1"),
        s("So living things can grow", "This is one sign of life.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Non-living things                                                */
/* ------------------------------------------------------------------ */

const nonLivingThings1 = makeConcept({
  slug: "g1-non-living-things",
  title: "Non-living things and their uses",
  summary:
    "Name non-living things such as stones, toys and water, and say how we use them.",
  lesson: {
    objectives: [
      "Name non-living things",
      "Say that non-living things do not grow or need food",
      "Give examples of how we use non-living things",
    ],
    explanation: [
      "Non-living things are things that are not alive. A stone, a toy car, a pencil, a table and water are non-living things. They do not grow, they do not eat and they do not need air to live.",
      "Even so, non-living things are very useful. We use stones to build houses and make grinding stones. We use toys to play. We use pencils to write and draw. We use water to drink, wash and cook. We sit on tables and chairs.",
      "We must be careful with some non-living things. Broken glass can cut us. We should not play with fire. Some things, like medicines, are used only by grown-ups. We should use non-living things safely and not waste them.",
    ],
    keyFacts: [
      {
        title: "Non-living things",
        statement:
          "Stones, toys, pencils, tables and water do not grow and do not need food.",
      },
      {
        title: "Their uses",
        statement:
          "We build with stones, write with pencils, play with toys and drink water.",
      },
      {
        title: "Safety",
        statement: "We must use non-living things safely, like not playing with fire.",
      },
    ],
    workedExample: {
      problem: "Is a toy car a living or a non-living thing? Why?",
      steps: [
        "A toy car does not grow.",
        "It does not eat or drink water.",
        "So it is a non-living thing.",
      ],
      answer: "A toy car is a non-living thing because it does not grow and does not need food or water.",
    },
    commonMistakes: [
      "Thinking water is living because living things need water",
      "Thinking a toy pet is alive",
      "Forgetting that non-living things still have uses",
    ],
    realLifeLink:
      "You drink water every day, write with a pencil at school, and play with toys at home. All of these are non-living things that help us.",
    diagrams: [nonLivingTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Non-living thing",
      statement:
        "A non-living thing does not grow, does not eat and does not need air to live. Stones, toys and water are non-living things.",
    },
    {
      kind: "principle",
      title: "Uses of non-living things",
      statement:
        "We use non-living things for building, writing, playing, drinking and many other things.",
    },
  ],
  questions: [
    vq({
      key: "sci1-nonliving-1",
      difficulty: "foundation",
      prompt: "Which of these is a non-living thing?",
      answer: mcq(["Hen", "Flower", "Stone", "Baby"], 2),
      finalAnswer: "Stone",
      steps: [
        s("A stone does not grow or eat", "It is not alive.", "B1"),
      ],
    }),
    vq({
      key: "sci1-nonliving-2",
      difficulty: "foundation",
      prompt: "What do we use a pencil for?",
      answer: mcq(["To eat", "To write", "To sleep", "To grow"], 1),
      finalAnswer: "To write",
      steps: [
        s("A pencil is used for writing", "We use it at school.", "B1"),
      ],
    }),
    vq({
      key: "sci1-nonliving-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which thing in the table is used to build houses?",
      diagram: nonLivingTable,
      answer: mcq(["Pencil", "Table", "Stone", "Water"], 2),
      finalAnswer: "Stone",
      steps: [
        s("Stones are hard", "People build houses with stones.", "M1"),
        s("So the stone is the answer", "It is in the table.", "A1"),
      ],
    }),
    vq({
      key: "sci1-nonliving-4",
      difficulty: "standard",
      prompt: "Why is water a non-living thing?",
      answer: mcq(
        [
          "It does not grow or eat",
          "It is an animal",
          "It walks and runs",
          "It has babies",
        ],
        0,
      ),
      finalAnswer: "It does not grow or eat",
      steps: [
        s("Water does not grow", "It also does not eat food.", "M1"),
        s("So water is non-living", "Even though living things need it.", "A1"),
      ],
    }),
    vq({
      key: "sci1-nonliving-5",
      difficulty: "standard",
      prompt:
        "Which of these should you NOT do with non-living things?",
      answer: mcq(
        [
          "Write with a pencil",
          "Play with toys",
          "Play with fire",
          "Use stones to build",
        ],
        2,
      ),
      finalAnswer: "Play with fire",
      steps: [
        s("Fire can burn and hurt us", "It is dangerous.", "M1"),
        s("So we must not play with fire", "Use non-living things safely.", "A1"),
      ],
    }),
  ],
});

export const livingAndNonLiving1: StrandSeed = {
  slug: "living-and-non-living-things",
  title: "Living and Non-living Things",
  subStrands: [
    {
      slug: "living-things",
      title: "Living things",
      description:
        "Animals, plants and humans, and what living things need to grow.",
      concepts: [livingThings1],
    },
    {
      slug: "non-living-things",
      title: "Non-living things",
      description:
        "Stones, toys, water and other things that are not alive and how we use them.",
      concepts: [nonLivingThings1],
    },
  ],
};
