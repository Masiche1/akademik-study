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

/* KICD Grade 1 English, strand: Phonics and Letters.
 * Sub-strands: letters and sounds; making simple words. */

type Difficulty = QuestionSeed["difficulty"];

/** Multiple-choice question with a one-step markscheme. */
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

/** Short written answer: list every accepted spelling. */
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

const letterTable = table(
  ["Letter", "Name", "Sound"],
  [
    ["a", "ay", "a as in ant"],
    ["b", "bee", "b as in ball"],
    ["c", "cee", "c as in cat"],
    ["d", "dee", "d as in dog"],
    ["s", "ess", "s as in sun"],
    ["m", "em", "m as in mat"],
  ],
  "Letter names and sounds",
);

/* ------------------------------------------------------------------ */
/* 1. Letter names and sounds                                          */
/* ------------------------------------------------------------------ */

const letterSounds = makeConcept({
  slug: "e1-letter-sounds",
  title: "Letter names and sounds",
  summary:
    "Learn the names and sounds of letters and hear sounds inside simple words.",
  lesson: {
    objectives: [
      "Name some letters of the alphabet",
      "Say the sound each letter makes",
      "Hear letter sounds at the start of words",
    ],
    explanation: [
      "English has 26 letters, from a to z. Every letter has a name, like 'ay' for a, 'bee' for b and 'cee' for c. But when we read, we mostly use the sound the letter makes, like the a in ant or the s in sun.",
      "A sound is different from a letter name. The letter b is named 'bee', but its sound is /b/ as in ball. The letter m is named 'em', but its sound is /m/ as in mat.",
      "We can hear a letter sound at the start of a word. For example, the word sun starts with the sound /s/, and the word mat starts with /m/.",
    ],
    keyFacts: [
      { title: "26 letters", statement: "The English alphabet has 26 letters, a to z." },
      {
        title: "Letter name",
        statement: "The name of a is 'ay' and the name of b is 'bee'.",
      },
      {
        title: "Letter sound",
        statement: "The sound of s is /s/ as in sun, not 'ess'.",
      },
      {
        title: "First sound",
        statement: "The word dog starts with the sound /d/.",
      },
    ],
    workedExample: {
      problem: "What is the sound of the letter s?",
      diagram: letterTable,
      steps: [
        "Look at the table for the letter s.",
        "Its name is 'ess', but we read its sound, /s/, as in sun.",
      ],
      answer: "/s/ as in sun",
    },
    commonMistakes: [
      "Saying the letter name 'ess' when reading the word sun",
      "Confusing the letters b and d",
      "Forgetting that each letter has its own sound",
    ],
    realLifeLink:
      "When you see signs like 'SCHOOL' or 'MARKET', you use letter sounds to read them.",
    diagrams: [letterTable, img(LANG_IMG.library, "A child reading a book in the library")],
  },
  principles: [
    {
      kind: "definition",
      title: "Letter sound",
      statement:
        "Each letter has a sound we say when we read, like /s/ as in sun.",
    },
    {
      kind: "convention",
      title: "Alphabet",
      statement: "The English alphabet has 26 letters from a to z.",
    },
  ],
  questions: [
    mc(
      "eng1-sound-1",
      "foundation",
      "Which letter makes the sound /s/ as in sun?",
      ["c", "s", "m", "b"],
      1,
      "The letter s makes the /s/ sound, as in sun.",
      letterTable,
    ),
    mc(
      "eng1-sound-2",
      "foundation",
      "What sound does the letter m make?",
      ["/m/ as in mat", "em", "/b/ as in ball", "/d/ as in dog"],
      0,
      "The letter m is named 'em' but its sound is /m/, as in mat.",
    ),
    mc(
      "eng1-sound-3",
      "foundation",
      "Which word starts with the sound /d/?",
      ["cat", "sun", "dog", "mat"],
      2,
      "The word dog starts with the sound /d/.",
    ),
    tx(
      "eng1-sound-4",
      "standard",
      "Write the letter that makes the /c/ sound as in cat.",
      ["c", "C"],
      "c",
      "The letter c makes the /c/ sound, as in cat.",
    ),
    mc(
      "eng1-sound-5",
      "standard",
      "Look at the picture. Which word names what you see?",
      ["cat", "bat", "sat", "mat"],
      0,
      "The picture shows a cat, and the word cat starts with /c/.",
      img(LANG_IMG.readingTree, "A cat under a tree", "A cat is sitting under a tree."),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Making simple words                                              */
/* ------------------------------------------------------------------ */

const simpleWords = makeConcept({
  slug: "e1-simple-words",
  title: "Making simple words",
  summary:
    "Blend letter sounds together to make and read simple three-letter words.",
  lesson: {
    objectives: [
      "Say each sound in a word slowly",
      "Blend the sounds together to read a word",
      "Spell simple words like cat, pen and sun",
    ],
    explanation: [
      "To read a new word, say each sound slowly, then blend them together. For 'cat', say /c/ ... /a/ ... /t/, then say the sounds faster: c-a-t, cat.",
      "Most simple words have three letters: a consonant, a vowel (a, e, i, o or u) and a consonant. Examples are cat, pen, sun, dog and mat.",
      "To spell a word, say it slowly and write each sound you hear. For 'pig', you hear /p/ /i/ /g/, so you write p-i-g.",
      "Some words have two consonants together, like 'stop' or 'frog'. Say each sound: s-t-o-p, frog.",
    ],
    keyFacts: [
      { title: "Say it slowly", statement: "Say each sound in a word slowly first." },
      {
        title: "Blend",
        statement: "Blend the sounds together to make the word: c-a-t becomes cat.",
      },
      {
        title: "Three-letter words",
        statement: "Words like cat, pen and sun have three letters.",
      },
      {
        title: "Vowels", statement: "The vowels are a, e, i, o and u.",
      },
    ],
    workedExample: {
      problem: "Read the word p-e-n.",
      diagram: passage(
        "prose",
        ["p ... e ... n"],
        { title: "Say each sound slowly", caption: "Then blend: pen" },
      ),
      steps: [
        "Say each sound slowly: /p/ ... /e/ ... /n/.",
        "Blend the sounds together faster and faster.",
      ],
      answer: "pen",
    },
    commonMistakes: [
      "Saying letter names instead of sounds: 'pee ee en' instead of pen",
      "Leaving out the middle vowel sound",
      "Mixing up the order of the sounds",
    ],
    realLifeLink:
      "You use blending every time you read a sign, a book or a message on your mother's phone.",
    diagrams: [
      passage(
        "prose",
        ["s ... u ... n"],
        { title: "Blend the sounds", caption: "sun" },
      ),
      sentenceSim(["I", "see", "a", "cat."], {
        hint: "Read each word by blending its sounds.",
      }),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Blending",
      statement:
        "Blend letter sounds together smoothly to read a word.",
    },
    {
      kind: "convention",
      title: "Word order",
      statement: "Sounds in a word must stay in the same order when we read it.",
    },
  ],
  questions: [
    mc(
      "eng1-words-1",
      "foundation",
      "What word do these sounds make? /c/ /a/ /t/",
      ["cat", "cut", "cot", "cap"],
      0,
      "Blend /c/ /a/ /t/ together to make cat.",
    ),
    mc(
      "eng1-words-2",
      "foundation",
      "What word do these sounds make? /s/ /u/ /n/",
      ["son", "sun", "sin", "soon"],
      1,
      "Blend /s/ /u/ /n/ to make sun.",
    ),
    tx(
      "eng1-words-3",
      "standard",
      "Write the word for these sounds: /d/ /o/ /g/",
      ["dog", "dig", "dug", "dag"],
      "dog",
      "Blend /d/ /o/ /g/ to make dog.",
    ),
    mc(
      "eng1-words-4",
      "standard",
      "Which word has the sounds /p/ /e/ /n/?",
      ["pen", "pan", "pin", "pun"],
      0,
      "Only pen has the middle sound /e/.",
    ),
    mc(
      "eng1-words-5",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      [
        "I see a cat.",
        "I see cat a.",
        "See I a cat.",
        "I a see cat.",
      ],
      0,
      "The sentence starts with I, then the verb see, then a and cat.",
      sentenceSim(["I", "see", "a", "cat."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/** KICD Grade 1 English: 1 strand, Phonics and Letters. */
export const phonicsLetters1: StrandSeed = {
  slug: "phonics-and-letters",
  title: "Phonics and Letters",
  subStrands: [
    {
      slug: "letters-and-sounds",
      title: "Letters and sounds",
      description:
        "Letter names, letter sounds and hearing sounds inside words.",
      concepts: [letterSounds],
    },
    {
      slug: "simple-words",
      title: "Making simple words",
      description:
        "Blending sounds to read and spell three-letter words.",
      concepts: [simpleWords],
    },
  ],
};
