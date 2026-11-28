import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 3 English, strand: Grammar and Writing.
 * Sub-strands: nouns, verbs and adjectives; simple composition. */

type Difficulty = QuestionSeed["difficulty"];

const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps: [s(options[correct], reason, "B1")],
  });

const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

const wordTable = table(
  ["Word type", "What it does", "Example"],
  [
    ["Noun", "names a person, place, animal or thing", "teacher, Kisumu, goat, book"],
    ["Verb", "tells what someone or something does", "run, read, sing, eat"],
    ["Adjective", "describes a noun", "big, red, happy, tall"],
  ],
  "Three word types",
);

const wordTypesPassage = passage(
  "prose",
  [
    "The [big] [dog] [ran] to the [market].",
    "It was a [happy] day because the dog [found] a [red] ball.",
    "The dog [carried] the ball [home].",
  ],
  { title: "The dog and the ball" },
);

/* ------------------------------------------------------------------ */
/* 1. Nouns, verbs and adjectives                                      */
/* ------------------------------------------------------------------ */

const nounsVerbsAdjectives = makeConcept({
  slug: "e3-word-types",
  title: "Nouns, verbs and adjectives",
  summary:
    "Recognise nouns that name, verbs that show action and adjectives that describe.",
  lesson: {
    objectives: [
      "Name what a noun, a verb and an adjective do",
      "Find nouns, verbs and adjectives in sentences",
      "Use adjectives to make sentences more interesting",
    ],
    explanation: [
      "A noun is a word that names a person, a place, an animal or a thing. Teacher, Kisumu, goat and book are nouns.",
      "A verb is a word that tells what someone or something does. Run, read, sing and eat are verbs. In the sentence 'The dog ran', 'ran' is the verb.",
      "An adjective is a word that describes a noun. In 'the big dog', 'big' describes the dog. Other adjectives are red, happy and tall.",
      "Adjectives usually come just before the noun they describe: 'a red ball', 'the happy child'.",
    ],
    keyFacts: [
      { title: "Noun", statement: "A noun names a person, place, animal or thing." },
      { title: "Verb", statement: "A verb shows action: run, read, eat." },
      {
        title: "Adjective",
        statement: "An adjective describes a noun: big, red, happy.",
      },
      {
        title: "Order",
        statement: "An adjective usually comes before its noun: the tall boy.",
      },
    ],
    workedExample: {
      problem: "What type of word is 'happy' in 'the happy child'?",
      diagram: wordTable,
      steps: [
        "'Happy' describes the noun 'child'.",
        "A word that describes a noun is an adjective.",
      ],
      answer: "adjective",
    },
    commonMistakes: [
      "Calling a verb a noun because it is in the sentence",
      "Forgetting that adjectives describe nouns, not verbs",
      "Putting the adjective after the noun: 'the dog big'",
    ],
    realLifeLink:
      "When you describe your friend as 'the tall girl' or say 'I eat ugali', you use adjectives and verbs.",
    diagrams: [wordTable, wordTypesPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Noun, verb, adjective",
      statement:
        "A noun names, a verb shows action and an adjective describes a noun.",
    },
    {
      kind: "convention",
      title: "Adjective position",
      statement: "An adjective usually comes before the noun it describes.",
    },
  ],
  questions: [
    mc(
      "eng3-words-1",
      "foundation",
      "Which word is a noun?",
      ["run", "teacher", "happy", "big"],
      1,
      "Teacher names a person, so it is a noun.",
      wordTable,
    ),
    mc(
      "eng3-words-2",
      "foundation",
      "In 'The dog ran to school', which word is the verb?",
      ["dog", "school", "ran", "the"],
      2,
      "'Ran' tells what the dog did, so it is the verb.",
    ),
    mc(
      "eng3-words-3",
      "standard",
      "In 'the happy child', what type of word is 'happy'?",
      ["noun", "verb", "adjective", "conjunction"],
      2,
      "'Happy' describes the noun 'child', so it is an adjective.",
      wordTypesPassage,
    ),
    tx(
      "eng3-words-4",
      "standard",
      "Write a noun in this sentence: 'The boy kicked the ball.'",
      ["boy", "Boy", "ball"],
      "boy",
      "'Boy' names a person, so it is a noun. (Ball is also a noun.)",
    ),
    mc(
      "eng3-words-5",
      "standard",
      "Which sentence uses an adjective correctly?",
      [
        "The dog big ran.",
        "The big dog ran.",
        "Big ran the dog.",
        "The dog ran big.",
      ],
      1,
      "The adjective 'big' comes before the noun 'dog'.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Simple composition                                               */
/* ------------------------------------------------------------------ */

const composition = makeConcept({
  slug: "e3-simple-composition",
  title: "Writing a simple composition",
  summary:
    "Plan and write a short composition with a beginning, a middle and an end.",
  lesson: {
    objectives: [
      "Plan a short story with a beginning, middle and end",
      "Write sentences in the correct order",
      "Check that every sentence starts with a capital and ends with a full stop",
    ],
    explanation: [
      "A composition is a short piece of writing, like a story of three or four sentences. Before you write, plan what happens first, next and last.",
      "The beginning tells who is in the story and where it happens. The middle tells what happens. The end tells how the story finishes.",
      "Use words like 'first', 'then' and 'finally' to join your ideas. For example: 'First, we planted seeds. Then, we watered them. Finally, they grew into flowers.'",
      "After writing, check your work: does every sentence start with a capital letter and end with a full stop? Do the sentences make sense in order?",
    ],
    keyFacts: [
      {
        title: "Beginning, middle, end",
        statement: "Every story has a beginning, a middle and an end.",
      },
      {
        title: "Linking words",
        statement: "Use 'first', 'then' and 'finally' to order events.",
      },
      {
        title: "Check your work",
        statement: "Check capital letters, full stops and sentence order.",
      },
    ],
    workedExample: {
      problem: "Put these sentences in order to make a story.",
      diagram: table(
        ["Order", "Sentence"],
        [
          ["1", "First, Juma planted a seed."],
          ["2", "Then, he watered it every day."],
          ["3", "Finally, a big plant grew."],
        ],
        "The correct order uses first, then and finally.",
      ),
      steps: [
        "'First, Juma planted a seed' is the beginning.",
        "'Then, he watered it' comes next, and 'Finally' ends the story.",
      ],
      answer:
        "First, Juma planted a seed. Then, he watered it every day. Finally, a big plant grew.",
    },
    commonMistakes: [
      "Writing the end of the story first",
      "Forgetting full stops and capital letters",
      "Writing sentences that do not follow from each other",
    ],
    realLifeLink:
      "You write compositions at school and short messages and letters at home.",
    diagrams: [
      table(
        ["Order", "Sentence"],
        [
          ["1", "First, Juma planted a seed."],
          ["2", "Then, he watered it every day."],
          ["3", "Finally, a big plant grew."],
        ],
        "Order the sentences: beginning, middle, end.",
      ),
      img(LANG_IMG.library, "A child writing a composition at a desk"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Composition structure",
      statement:
        "A composition has a beginning, a middle and an end, joined in order.",
    },
    {
      kind: "principle",
      title: "Sentence order",
      statement:
        "Each sentence must follow logically from the one before it.",
    },
  ],
  questions: [
    mc(
      "eng3-comp-1",
      "foundation",
      "Which part of a story tells who is in it and where it happens?",
      ["the end", "the beginning", "a title only", "the middle only"],
      1,
      "The beginning introduces the people and the place.",
    ),
    mc(
      "eng3-comp-2",
      "foundation",
      "Which word helps to order events in a story?",
      ["because", "under", "finally", "very"],
      2,
      "'Finally' shows the last event in the story.",
    ),
    mc(
      "eng3-comp-3",
      "standard",
      "Put the sentences in order. Which sentence comes FIRST?",
      [
        "Finally, everyone clapped.",
        "Then, the actors performed the play.",
        "First, the class chose a story.",
        "The end was a happy one.",
      ],
      2,
      "'First' marks the beginning of the story.",
    ),
    tx(
      "eng3-comp-4",
      "standard",
      "Write the missing linking word: 'First, we swept the class. ___, we arranged the desks.'",
      ["Then", "then", "Finally", "Because"],
      "Then",
      "'Then' shows the next event after 'first'.",
    ),
    mc(
      "eng3-comp-5",
      "standard",
      "Which set of sentences makes the best short composition?",
      [
        "The dog ran. Finally, it was a dog. Then, it ran fast.",
        "First, we planted maize. Then, we watered it. Finally, it grew tall.",
        "Finally, we went home. First, we played. Then, we ate.",
        "It rained. Because, the sun. Very, the dog.",
      ],
      1,
      "The sentences follow a clear order: first, then, finally.",
    ),
  ],
});

/** KICD Grade 3 English: 1 strand, Grammar and Writing. */
export const grammarWriting3: StrandSeed = {
  slug: "grammar-and-writing",
  title: "Grammar and Writing",
  subStrands: [
    {
      slug: "nouns-verbs-adjectives",
      title: "Nouns, verbs and adjectives",
      description:
        "Recognise and use nouns, verbs and adjectives in sentences.",
      concepts: [nounsVerbsAdjectives],
    },
    {
      slug: "simple-composition",
      title: "Simple composition",
      description:
        "Plan and write a short composition with a beginning, middle and end.",
      concepts: [composition],
    },
  ],
};
