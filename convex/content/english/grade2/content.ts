import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 2 English, strand: Reading and Simple Sentences.
 * Sub-strands: reading short texts; sentences and punctuation. */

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

const story = passage(
  "prose",
  [
    "Amina has a small dog called Bobo.",
    "Every morning, Amina and Bobo walk to the river.",
    "Bobo likes to splash in the water.",
    "One day, Bobo saw a frog and ran after it.",
    "Amina called Bobo, and the dog came back quickly.",
  ],
  { title: "Amina and Bobo" },
);

const punctuationTable = table(
  ["Mark", "Name", "Use it when"],
  [
    [".", "full stop", "a telling sentence ends"],
    ["?", "question mark", "you ask a question"],
    ["!", "exclamation mark", "you show strong feeling"],
  ],
  "End marks",
);

/* ------------------------------------------------------------------ */
/* 1. Reading short texts                                              */
/* ------------------------------------------------------------------ */

const readingShortTexts = makeConcept({
  slug: "e2-reading-short-texts",
  title: "Reading short texts",
  summary:
    "Read a short story carefully and answer who, what, where and when questions.",
  lesson: {
    objectives: [
      "Read a short story slowly and carefully",
      "Find who is in the story and what they do",
      "Put the events of a story in order",
    ],
    explanation: [
      "A story tells about people, animals or things and what happens to them. When you read a story, read it slowly, one sentence at a time.",
      "To answer 'who' questions, look for the names of people or animals. To answer 'what' questions, look for the actions. To answer 'where' questions, look for places like home, school or the river.",
      "Stories have a beginning, a middle and an end. The beginning tells who is in the story, the middle tells what happens, and the end tells how it finishes.",
      "To put events in order, ask yourself: what happened first? What happened next? What happened last?",
    ],
    keyFacts: [
      { title: "Who", statement: "Who questions ask about people or animals in the story." },
      { title: "What", statement: "What questions ask about actions or things." },
      { title: "Where", statement: "Where questions ask about places." },
      {
        title: "Order",
        statement: "A story has a beginning, a middle and an end.",
      },
    ],
    workedExample: {
      problem: "Who is in the story 'Amina and Bobo'?",
      diagram: story,
      steps: [
        "Read the first line: 'Amina has a small dog called Bobo.'",
        "The people and animals are Amina and Bobo.",
      ],
      answer: "Amina and Bobo",
    },
    commonMistakes: [
      "Reading too fast and missing the answer",
      "Answering from memory instead of the story",
      "Mixing up what happened first and what happened last",
    ],
    realLifeLink:
      "You read stories in books, on story-time at school and in messages from family.",
    diagrams: [story, img(LANG_IMG.readingTree, "Children reading under a tree")],
  },
  principles: [
    {
      kind: "principle",
      title: "Reading for meaning",
      statement: "Read slowly and use the words in the text to answer questions.",
    },
    {
      kind: "convention",
      title: "Story order",
      statement: "Events in a story happen in order: beginning, middle, end.",
    },
  ],
  questions: [
    mc(
      "eng2-read-1",
      "foundation",
      "Who has a dog called Bobo?",
      ["Amina", "Bobo", "the frog", "Mum"],
      0,
      "The story says 'Amina has a small dog called Bobo.'",
      story,
    ),
    mc(
      "eng2-read-2",
      "foundation",
      "Where do Amina and Bobo walk every morning?",
      ["to school", "to the river", "to the market", "to church"],
      1,
      "The story says they walk to the river.",
      story,
    ),
    tx(
      "eng2-read-3",
      "standard",
      "What did Bobo see that made him run?",
      ["a frog", "a fish", "a bird", "a cat"],
      "a frog",
      "Bobo saw a frog and ran after it.",
      story,
    ),
    mc(
      "eng2-read-4",
      "standard",
      "Put the events in order. What happened FIRST?",
      [
        "Bobo ran after the frog",
        "Amina called Bobo",
        "Amina and Bobo walked to the river",
        "Bobo splashed in the water",
      ],
      2,
      "The story begins with Amina and Bobo walking to the river.",
      story,
    ),
    mc(
      "eng2-read-5",
      "standard",
      "How did the story end?",
      [
        "Bobo kept running and did not come back",
        "Bobo came back when Amina called him",
        "The frog caught Bobo",
        "Amina gave Bobo a bath",
      ],
      1,
      "Amina called Bobo, and the dog came back quickly.",
      story,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Sentences and punctuation                                        */
/* ------------------------------------------------------------------ */

const sentencesPunctuation = makeConcept({
  slug: "e2-sentences-punctuation",
  title: "Sentences and punctuation",
  summary:
    "Write telling sentences with capital letters and full stops, and questions with question marks.",
  lesson: {
    objectives: [
      "Say what a sentence is",
      "Start sentences with a capital letter and end with a full stop",
      "Use a question mark for questions and an exclamation mark for strong feeling",
    ],
    explanation: [
      "A sentence is a group of words that makes a complete meaning. 'The dog ran.' is a sentence. 'The dog' is not, because it does not tell us everything.",
      "Every sentence starts with a capital letter: 'The sun is hot.' and ends with an end mark. A telling sentence ends with a full stop: 'I like milk.'",
      "A sentence that asks something ends with a question mark: 'Where is my bag?' A sentence that shows strong feeling ends with an exclamation mark: 'What a goal!'",
      "Names of people, places and days always start with capital letters: Amina, Nairobi, Monday.",
    ],
    keyFacts: [
      {
        title: "Capital letter",
        statement: "Every sentence starts with a capital letter.",
      },
      {
        title: "Full stop",
        statement: "A telling sentence ends with a full stop.",
      },
      {
        title: "Question mark",
        statement: "A question ends with a question mark.",
      },
      {
        title: "Names",
        statement: "Names of people and places start with capital letters.",
      },
    ],
    workedExample: {
      problem: "Fix this sentence: 'where is my pen'",
      diagram: punctuationTable,
      steps: [
        "It asks a question, so it ends with a question mark.",
        "Every sentence starts with a capital letter.",
      ],
      answer: "Where is my pen?",
    },
    commonMistakes: [
      "Forgetting the capital letter at the start",
      "Using a full stop for a question",
      "Writing names like 'amina' without a capital letter",
    ],
    realLifeLink:
      "You use punctuation in text messages, letters to grandparents and stories you write.",
    diagrams: [
      punctuationTable,
      sentenceSim(["The", "dog", "ran", "fast."], {
        hint: "Start with a capital letter and end with a full stop.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Sentence marks",
      statement:
        "Sentences start with a capital letter and end with a full stop, question mark or exclamation mark.",
    },
    {
      kind: "definition",
      title: "Sentence",
      statement: "A sentence is a group of words that makes a complete meaning.",
    },
  ],
  questions: [
    mc(
      "eng2-punct-1",
      "foundation",
      "Which sentence is written correctly?",
      [
        "the dog ran.",
        "The dog ran.",
        "The dog ran",
        "the Dog ran.",
      ],
      1,
      "A sentence starts with a capital letter and ends with a full stop.",
    ),
    mc(
      "eng2-punct-2",
      "foundation",
      "Which end mark should this sentence have? 'Where is my bag'",
      [".", "?", "!", "no mark"],
      1,
      "It asks a question, so it ends with a question mark.",
      punctuationTable,
    ),
    tx(
      "eng2-punct-3",
      "standard",
      "Write this sentence with the correct capital letter and end mark: 'i like mangoes'",
      ["I like mangoes.", "i like mangoes.", "I like mangoes"],
      "I like mangoes.",
      "Start with a capital I and end with a full stop.",
    ),
    mc(
      "eng2-punct-4",
      "standard",
      "Which word should start with a capital letter?",
      ["dog", "school", "nairobi", "run"],
      2,
      "Nairobi is the name of a place, so it starts with a capital letter.",
    ),
    mc(
      "eng2-punct-5",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      [
        "What a goal!",
        "What a goal.",
        "what a Goal!",
        "What a goal",
      ],
      0,
      "It shows strong feeling, so it starts with a capital letter and ends with an exclamation mark.",
      sentenceSim(["What", "a", "goal!"], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/** KICD Grade 2 English: 1 strand, Reading and Simple Sentences. */
export const readingSentences2: StrandSeed = {
  slug: "reading-and-simple-sentences",
  title: "Reading and Simple Sentences",
  subStrands: [
    {
      slug: "reading-short-texts",
      title: "Reading short texts",
      description:
        "Read short stories and answer who, what, where and order questions.",
      concepts: [readingShortTexts],
    },
    {
      slug: "sentences-and-punctuation",
      title: "Sentences and punctuation",
      description:
        "Write sentences with capital letters, full stops, question marks and exclamation marks.",
      concepts: [sentencesPunctuation],
    },
  ],
};
