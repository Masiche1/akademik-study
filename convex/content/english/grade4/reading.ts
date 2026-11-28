import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 4 English, strand: Reading.
 * Sub-strands: reading for understanding; reading for information. */

type Difficulty = QuestionSeed["difficulty"];

/** Multiple-choice question: 1 mark, or 2 marks (method + answer) when advanced. */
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
    steps:
      difficulty === "advanced"
        ? [
            s("Check each choice against the text", reason, "M1"),
            s(options[correct], "This is the only choice that fits.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted variant. */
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

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const wambuiStory = (highlight: boolean) =>
  passage(
    "prose",
    [
      highlight
        ? "Wanjiru lives in Nyeri. Every morning she walks to school with her little brother, Kamau. One day it rained heavily and the river near the bridge was full."
        : "Wanjiru lives in Nyeri. Every morning she walks to school with her little brother, Kamau. One day it rained heavily and the river near the bridge was full.",
      "Kamau was afraid to cross. Wanjiru held his hand and said, 'Do not worry. We will use the bridge.' They crossed slowly and safely.",
      "At school the teacher asked why they were late. Wanjiru explained. The teacher smiled and said, 'You were wise and brave. Well done.'",
    ],
    { title: "The full river" },
  );

const synonymTable = (missing: boolean) =>
  table(
    ["Word", "Synonym (same meaning)", "Antonym (opposite)"],
    [
      ["big", "large", "small"],
      ["happy", "glad", "sad"],
      ["begin", "start", missing ? "?" : "finish"],
      ["quick", "fast", "slow"],
      ["clean", "spotless", "dirty"],
    ],
    "Synonyms and antonyms",
  );

const dictionaryFlow = (missing: boolean) =>
  flow(
    "Finding a word in a dictionary",
    [
      [
        "Look at the first letter",
        "Find the part of the dictionary that has words starting with that letter.",
        "eye",
      ],
      missing
        ? ["?"]
        : [
            "Look at the next letters",
            "If the first letters are the same, use the second letter, then the third.",
            "search",
          ],
      [
        "Use the guide words",
        "The two words at the top of the page show the first and last word on that page.",
        "ruler",
      ],
      [
        "Read the meaning",
        "Read the meaning and the example sentence.",
        "check",
      ],
    ],
    { caption: "Four steps for using a dictionary." },
  );

const signsTable = table(
  ["Sign", "What it means"],
  [
    ["STOP", "Do not go any further"],
    ["NO ENTRY", "You are not allowed to go in"],
    ["WET FLOOR", "The floor is slippery. Be careful"],
    ["KEEP LEFT", "Walk or drive on the left side"],
    ["EXIT", "This is the way out"],
  ],
  "Common signs",
);

/* ------------------------------------------------------------------ */
/* 1. Story comprehension                                             */
/* ------------------------------------------------------------------ */

const storyComprehension = makeConcept({
  slug: "e4-story-comprehension",
  title: "Reading short stories for understanding",
  summary:
    "Read a short story and answer who, where, what and why questions about it.",
  lesson: {
    objectives: [
      "Read a short story carefully",
      "Answer who, where, when, what and why questions",
      "Find the lesson or message of a story",
    ],
    explanation: [
      "A story has characters, a setting and events. The characters are the people or animals in the story. The setting is where and when the story happens. The events are what happens, in order.",
      "To understand a story, read it slowly at least twice. First read to enjoy it. Then read again and look for answers. Ask yourself questions: Who is in the story? Where does it happen? What happens first? Why did the character do that?",
      "Some answers are written in the text, so you can point to them. Other answers need you to think. For example, if a girl holds her brother's hand at a river, we think she is kind and caring, even though the story does not say it directly.",
      "Many stories teach a lesson. This lesson is called the message. At the end of a story, ask: What did the character learn? What can I learn from this? Always answer in full sentences and use words from the story to support your answers.",
    ],
    keyFacts: [
      { title: "Characters", statement: "The people or animals in a story." },
      { title: "Setting", statement: "Where and when the story happens." },
      {
        title: "Question words",
        statement: "Who, where, when, what and why help us find answers.",
      },
      { title: "Message", statement: "The lesson a story teaches." },
    ],
    workedExample: {
      problem:
        "Read the story 'The full river'. Why did Wanjiru and Kamau cross using the bridge?",
      diagram: wambuiStory(true),
      steps: [
        "Find the part about the river. The river was full because of heavy rain.",
        "Kamau was afraid, so Wanjiru chose the safe way, the bridge.",
      ],
      answer: "The river was full and the bridge was the safe way to cross.",
    },
    commonMistakes: [
      "Answering without reading the story to the end",
      "Writing answers that are not in the story",
      "Mixing up who and where questions",
    ],
    realLifeLink:
      "Reading stories at home or in the school library helps you learn new words, enjoy reading and learn good habits.",
    diagrams: [
      wambuiStory(true),
      img(
        LANG_IMG.readingTree,
        "Children reading a book under a tree",
        "Read a story twice to understand it well.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Reading for meaning",
      statement: "Read the whole text before you answer questions about it.",
    },
    {
      kind: "definition",
      title: "Setting",
      statement: "The setting is the place and time in which a story happens.",
    },
  ],
  questions: [
    mc(
      "eng4-comp-1",
      "foundation",
      "Read 'The full river'. Where does Wanjiru live?",
      ["Nakuru", "Nyeri", "Mombasa", "Kisumu"],
      1,
      "The story begins: Wanjiru lives in Nyeri.",
      wambuiStory(false),
    ),
    mc(
      "eng4-comp-2",
      "foundation",
      "Who is Kamau?",
      [
        "Wanjiru's teacher",
        "Wanjiru's father",
        "Wanjiru's little brother",
        "Wanjiru's friend",
      ],
      2,
      "The story says she walks to school with her little brother, Kamau.",
      wambuiStory(false),
    ),
    mc(
      "eng4-comp-3",
      "standard",
      "Why was Kamau afraid?",
      [
        "He was late for school",
        "The river was full",
        "He had lost his book",
        "The teacher was angry",
      ],
      1,
      "The heavy rain made the river full.",
      wambuiStory(false),
    ),
    tx(
      "eng4-comp-4",
      "standard",
      "What did Wanjiru hold when she told Kamau not to worry? Write one word.",
      ["hand", "his hand", "Hand", "Kamau's hand"],
      "hand",
      "She held his hand.",
      wambuiStory(false),
    ),
    mc(
      "eng4-comp-5",
      "standard",
      "What did the teacher say about the children?",
      [
        "They were lazy",
        "They were wise and brave",
        "They were noisy",
        "They were late again",
      ],
      1,
      "The teacher said, 'You were wise and brave.'",
      wambuiStory(false),
    ),
    mc(
      "eng4-comp-6",
      "advanced",
      "What is the best lesson from this story?",
      [
        "Never go to school when it rains",
        "Staying calm and choosing the safe way keeps us safe",
        "Brothers should walk alone",
        "Rivers are always empty",
      ],
      1,
      "Wanjiru stayed calm and chose the bridge, which was safe.",
      wambuiStory(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Synonyms and antonyms                                           */
/* ------------------------------------------------------------------ */

const synonymsAntonyms = makeConcept({
  slug: "e4-synonyms-antonyms",
  title: "Word meanings: synonyms and antonyms",
  summary:
    "Find words with the same meaning (synonyms) and words with opposite meanings (antonyms).",
  lesson: {
    objectives: [
      "Say what a synonym is and what an antonym is",
      "Find a synonym or antonym for a common word",
      "Use the clues in a sentence to guess a word's meaning",
    ],
    explanation: [
      "A synonym is a word that means the same or almost the same as another word. Big and large are synonyms. Happy and glad are synonyms. Using synonyms makes your speaking and writing more interesting because you do not repeat the same word again and again.",
      "An antonym is a word that means the opposite. Big and small are antonyms. Happy and sad are antonyms. Hot and cold, up and down, and hard and soft are also antonyms.",
      "When you meet a new word, look at the words around it. They give clues. In the sentence 'The old man was weary, so he sat down to rest,' the words 'sat down to rest' show that weary means tired.",
      "Always check that the new word fits the sentence. Some synonyms are a little different in strength. For example, 'huge' means very big, but 'big' is not as strong. Practise by making a list of word pairs in your exercise book.",
    ],
    keyFacts: [
      {
        title: "Synonym",
        statement:
          "A word with the same or nearly the same meaning: big and large.",
      },
      {
        title: "Antonym",
        statement: "A word with the opposite meaning: big and small.",
      },
      {
        title: "Context clues",
        statement: "The words around a new word help you guess its meaning.",
      },
      {
        title: "Word lists",
        statement: "Keep a list of new word pairs to remember them.",
      },
    ],
    workedExample: {
      problem: "Find a synonym and an antonym for the word 'quick'.",
      diagram: synonymTable(false),
      steps: [
        "Look in the synonym column for quick: it is fast.",
        "Look in the antonym column for quick: it is slow.",
      ],
      answer: "Synonym: fast. Antonym: slow.",
    },
    commonMistakes: [
      "Mixing up synonym (same) and antonym (opposite)",
      "Choosing a word that does not fit the sentence",
      "Thinking that every word has an exact synonym",
    ],
    realLifeLink:
      "When you tell a story, you can say 'the huge elephant' instead of 'the big elephant' to make your listeners picture it better.",
    diagrams: [
      synonymTable(false),
      img(
        LANG_IMG.library,
        "A school library with shelves of books",
        "A dictionary and a thesaurus help you find new words.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Synonym",
      statement:
        "A synonym is a word that has the same or almost the same meaning as another word.",
    },
    {
      kind: "definition",
      title: "Antonym",
      statement:
        "An antonym is a word that has the opposite meaning to another word.",
    },
  ],
  questions: [
    mc(
      "eng4-syn-1",
      "foundation",
      "Which word is a synonym of 'happy'?",
      ["sad", "angry", "glad", "tired"],
      2,
      "Happy and glad have the same meaning.",
    ),
    mc(
      "eng4-syn-2",
      "foundation",
      "Which word is an antonym of 'hot'?",
      ["warm", "cold", "boiling", "sunny"],
      1,
      "Cold is the opposite of hot.",
    ),
    mc(
      "eng4-syn-3",
      "standard",
      "Use the table. What is the missing antonym of 'begin'?",
      ["start", "open", "finish", "play"],
      2,
      "Begin and finish are opposites.",
      synonymTable(true),
    ),
    mc(
      "eng4-syn-4",
      "standard",
      "What does the word 'weary' mean in the story?",
      ["tired", "hungry", "happy", "angry"],
      0,
      "The man sat down to rest, so he was tired.",
      passage(
        "prose",
        [
          "The old man walked a long way to the market. He was [weary], so he sat down under a tree to rest.",
        ],
        { title: "A long walk" },
      ),
    ),
    tx(
      "eng4-syn-5",
      "standard",
      "Write an antonym of 'clean'.",
      ["dirty", "Dirty", "untidy", "filthy", "unclean"],
      "dirty",
      "The opposite of clean is dirty.",
    ),
    mc(
      "eng4-syn-6",
      "advanced",
      "Which sentence uses a synonym of 'big' and an antonym of 'slow'?",
      [
        "The large lion was fast.",
        "The tiny lion was fast.",
        "The large lion was slow.",
        "The tiny lion was slow.",
      ],
      0,
      "Large is a synonym of big and fast is the antonym of slow.",
      synonymTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Alphabetical order and dictionary                               */
/* ------------------------------------------------------------------ */

const alphabetical = makeConcept({
  slug: "e4-alphabetical-order",
  title: "Alphabetical order and using a dictionary",
  summary:
    "Put words in alphabetical order and use a dictionary to find meanings.",
  lesson: {
    objectives: [
      "Arrange words in alphabetical order",
      "Use the second and third letters when the first letters are the same",
      "Use guide words to find a word in a dictionary",
    ],
    explanation: [
      "The English alphabet has 26 letters: a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z. Alphabetical order means arranging words in the order of the letters of the alphabet. For example: apple, banana, mango, orange.",
      "When two words start with the same letter, look at the second letter. For example, 'cat' comes before 'cow' because a comes before o. If the first two letters are also the same, look at the third letter. So 'sand' comes before 'seat' and 'seal' comes before 'seat'.",
      "A dictionary lists words in alphabetical order and gives their meanings. At the top of each page are two guide words. The first guide word is the first word on that page and the second guide word is the last. Any word that comes between them in alphabetical order is on that page.",
      "To find a word, follow the steps in the chart. Look at the first letter, then the next letters, then use the guide words and read the meaning. Dictionaries also show how to say a word and give an example sentence.",
    ],
    keyFacts: [
      { title: "Alphabet", statement: "There are 26 letters, from a to z." },
      {
        title: "Same first letter",
        statement: "Use the second letter, then the third.",
      },
      {
        title: "Guide words",
        statement: "The two words at the top of a dictionary page.",
      },
      {
        title: "Dictionary",
        statement:
          "A book that lists words in alphabetical order with their meanings.",
      },
    ],
    workedExample: {
      problem: "Arrange in alphabetical order: sand, seat, apple, seal.",
      diagram: dictionaryFlow(false),
      steps: [
        "Look at the first letters: apple starts with a, so it is first.",
        "The other three start with s, so look at the second letter. Sand has a, while seat and seal have e. Sand comes next.",
        "Look at the third letter of seat and seal: a is in both, so check the fourth letter. l comes before t, so seal comes before seat.",
      ],
      answer: "apple, sand, seal, seat",
    },
    commonMistakes: [
      "Only looking at the first letter when words start with the same letter",
      "Forgetting the order of the letters in the middle of the alphabet",
      "Not using the guide words to find the right page",
    ],
    realLifeLink:
      "Class registers, phone contact lists and library shelves are all arranged in alphabetical order so we can find things quickly.",
    diagrams: [
      dictionaryFlow(false),
      img(
        LANG_IMG.library,
        "A library with books on shelves",
        "Library books are arranged in an order too.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Alphabetical order",
      statement:
        "Words are arranged using the order of the letters a to z, using later letters when earlier ones are the same.",
    },
    {
      kind: "definition",
      title: "Guide words",
      statement:
        "Guide words show the first and last word on a dictionary page.",
    },
  ],
  questions: [
    mc(
      "eng4-alpha-1",
      "foundation",
      "Which word comes first in alphabetical order?",
      ["mango", "banana", "orange", "apple"],
      3,
      "Apple starts with a, which is the first letter.",
    ),
    mc(
      "eng4-alpha-2",
      "foundation",
      "How many letters are in the English alphabet?",
      ["24", "25", "26", "28"],
      2,
      "There are 26 letters from a to z.",
    ),
    mc(
      "eng4-alpha-3",
      "standard",
      "Which list is in alphabetical order?",
      [
        "cat, cow, dog, goat",
        "cow, cat, dog, goat",
        "dog, cat, cow, goat",
        "goat, dog, cow, cat",
      ],
      0,
      "Cat comes before cow because a comes before o.",
    ),
    tx(
      "eng4-alpha-4",
      "standard",
      "The guide words on a page are 'fan' and 'fish'. Write which word is on this page: farm or frog?",
      ["farm", "Farm"],
      "farm",
      "Farm comes between fan and fish. Frog comes after fish.",
    ),
    mc(
      "eng4-alpha-5",
      "standard",
      "The chart shows how to find a word. What is the missing step?",
      [
        "Look at the next letters",
        "Close the dictionary",
        "Skip the page",
        "Copy the whole page",
      ],
      0,
      "After the first letter, you use the next letters.",
      dictionaryFlow(true),
    ),
    mc(
      "eng4-alpha-6",
      "advanced",
      "Which list shows the words in the correct alphabetical order?",
      [
        "seat, seal, sand, apple",
        "apple, sand, seal, seat",
        "apple, seal, sand, seat",
        "sand, apple, seat, seal",
      ],
      1,
      "Apple first, then sand (sa), then seal and seat (se, with l before t).",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Signs, notices and simple poems                                 */
/* ------------------------------------------------------------------ */

const signsPoems = makeConcept({
  slug: "e4-signs-poems",
  title: "Reading signs, notices and simple poems",
  summary:
    "Read signs and notices to get information and read short poems with rhyming words.",
  lesson: {
    objectives: [
      "Read common signs and say what they mean",
      "Get key information from a simple notice",
      "Find rhyming words in a short poem",
    ],
    explanation: [
      "Signs and notices give us information in few words. A sign such as STOP or EXIT tells us what to do or where to go. A notice gives details of an event, such as what, where, when and who. We read them to stay safe and to know what is happening.",
      "To read a notice, look for the title first. Then find the details: what is happening, the date, the time and the place. Many notices also tell you who to see for more information.",
      "A poem is a short piece of writing arranged in lines. Many poems have rhyme. Rhyming words end with the same sound, like 'day' and 'play' or 'sun' and 'fun'. Poems are often read aloud and the words are chosen to sound musical.",
      "When you read a poem, read it slowly. Look at the title. Think about the picture the words make in your mind. Ask what the poem is about and how it makes you feel.",
    ],
    keyFacts: [
      {
        title: "Signs",
        statement: "Few words or pictures that tell us what to do.",
      },
      {
        title: "Notice",
        statement: "Gives details: what, where, when and who.",
      },
      {
        title: "Rhyme",
        statement: "Words that end with the same sound, such as day and play.",
      },
      {
        title: "Poem",
        statement: "A short piece of writing in lines, often with rhyme.",
      },
    ],
    workedExample: {
      problem: "What does the sign WET FLOOR tell us?",
      diagram: signsTable,
      steps: [
        "Find WET FLOOR in the table.",
        "It means the floor is slippery, so we must be careful.",
      ],
      answer: "The floor is slippery. Be careful.",
    },
    commonMistakes: [
      "Ignoring signs because they have few words",
      "Missing the date or time on a notice",
      "Thinking that rhyming words must be spelled the same way",
    ],
    realLifeLink:
      "On the road to school you see STOP signs and at school you read notices on the board about sports day, exams and prize giving.",
    diagrams: [
      signsTable,
      passage(
        "notice",
        [
          "SPORTS DAY",
          "All pupils are invited to Sports Day.",
          "Date: Friday, 12th March",
          "Time: 9 o'clock in the morning",
          "Place: The school field",
        ],
        { title: "A school notice" },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Reading notices",
      statement: "Look for the title, then the what, where, when and who.",
    },
    {
      kind: "definition",
      title: "Rhyme",
      statement: "Rhyming words have the same ending sound.",
    },
  ],
  questions: [
    mc(
      "eng4-sign-1",
      "foundation",
      "What does the sign EXIT show?",
      ["The way in", "The way out", "A place to play", "A shop"],
      1,
      "Exit means the way out.",
      signsTable,
    ),
    mc(
      "eng4-sign-2",
      "foundation",
      "Which word rhymes with 'day'?",
      ["sun", "play", "tree", "road"],
      1,
      "Day and play end with the same sound.",
    ),
    mc(
      "eng4-sign-3",
      "standard",
      "Read the notice. At what time does Sports Day start?",
      ["8 o'clock", "9 o'clock", "10 o'clock", "12 o'clock"],
      1,
      "The notice says 9 o'clock in the morning.",
      passage(
        "notice",
        [
          "SPORTS DAY",
          "All pupils are invited to Sports Day.",
          "Date: Friday, 12th March",
          "Time: 9 o'clock in the morning",
          "Place: The school field",
        ],
        { title: "A school notice" },
      ),
    ),
    tx(
      "eng4-sign-4",
      "standard",
      "Read the notice. Where will Sports Day be held? Write your answer.",
      [
        "the school field",
        "school field",
        "The school field",
        "on the school field",
        "field",
      ],
      "the school field",
      "The notice gives the place as the school field.",
      passage(
        "notice",
        [
          "SPORTS DAY",
          "All pupils are invited to Sports Day.",
          "Date: Friday, 12th March",
          "Time: 9 o'clock in the morning",
          "Place: The school field",
        ],
        { title: "A school notice" },
      ),
    ),
    mc(
      "eng4-sign-5",
      "standard",
      "Read the poem. Which two words rhyme?",
      [
        "sun and fun",
        "morning and bright",
        "children and happy",
        "sing and shine",
      ],
      0,
      "Sun and fun end with the same sound.",
      passage(
        "poem",
        [
          "The [sun] comes up, the birds all sing,",
          "The day is bright, we play and run,",
          "The children laugh, the church bells ring,",
          "We have so much [fun].",
        ],
        { title: "Morning" },
      ),
    ),
    mc(
      "eng4-sign-6",
      "advanced",
      "A sign at the school gate says KEEP LEFT. A pupil walks on the right. What should she do and why?",
      [
        "Keep walking on the right because it is shorter",
        "Move to the left because the sign tells everyone which side to use",
        "Stop and wait for the bell",
        "Run to avoid other pupils",
      ],
      1,
      "The sign gives an instruction that keeps everyone safe.",
      signsTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const reading4: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "reading-for-understanding",
      title: "Reading for understanding",
      description:
        "Reading short stories for understanding, and word meanings.",
      concepts: [storyComprehension, synonymsAntonyms],
    },
    {
      slug: "reading-for-information",
      title: "Reading for information",
      description:
        "Alphabetical order and dictionaries, and reading signs, notices and simple poems.",
      concepts: [alphabetical, signsPoems],
    },
  ],
};
