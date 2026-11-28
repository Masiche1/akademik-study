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
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 5 English, strand: Reading.
 * Sub-strands: reading comprehension; extensive reading. */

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
            s("Check the text for evidence", reason, "M1"),
            s(
              options[correct],
              "This is the only option the text supports.",
              "A1",
            ),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted spelling or variant. */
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
/* Shared passages and diagrams                                       */
/* ------------------------------------------------------------------ */

const ouma = passage(
  "prose",
  [
    "On Saturday morning Ouma woke up early. First, he fetched water from the well. Then he washed his face and ate a slice of bread. After that, he took his bag and walked to the bus stage.",
    "At the stage he met his cousin Naliaka. Together they boarded a bus to Kisumu. Finally, they reached the lake and watched the fishermen bring in their nets.",
  ],
  { title: "A trip to the lake" },
);

const sequenceFlow = (missing: boolean) =>
  flow(
    "What Ouma did on Saturday",
    [
      [
        "Fetched water",
        "Ouma woke up early and fetched water from the well.",
        "droplet",
      ],
      ["Ate bread", "He washed his face and ate a slice of bread.", "house"],
      missing
        ? ["?"]
        : [
            "Walked to the stage",
            "He took his bag and walked to the bus stage.",
            "human",
          ],
      [
        "Boarded the bus",
        "He met Naliaka and they boarded a bus to Kisumu.",
        "car",
      ],
      [
        "Watched the fishermen",
        "They reached the lake and watched the nets come in.",
        "fish",
      ],
    ],
    { caption: "The events in the order they happened." },
  );

const sequenceWords = table(
  ["Order word", "Shows"],
  [
    ["first", "the beginning"],
    ["then, next, after that", "the middle"],
    ["later, soon", "time passing"],
    ["finally, at last", "the end"],
  ],
  "Words that show order",
);

const rainPassage = passage(
  "prose",
  [
    "Rain is very important to farmers in Kenya. When the long rains come, seeds sprout and maize grows tall. Rain also fills the rivers and the tanks, so people and animals have water to drink.",
    "Without enough rain, crops dry up and the harvest is small. Many families then go hungry. That is why farmers pray for rain and why we must protect the water we have.",
  ],
  { title: "Why rain matters" },
);

const mainIdeaTable = (missing: boolean) =>
  table(
    ["Part of a paragraph", "What it does"],
    [
      [
        "Topic sentence",
        "States the main idea; it is often the first sentence",
      ],
      [
        "Supporting details",
        "Give facts, reasons or examples about the main idea",
      ],
      [
        "Concluding sentence",
        missing ? "?" : "Ends the paragraph and sums up the idea",
      ],
    ],
    "Parts of a paragraph",
  );

const rhymePoem = passage(
  "poem",
  [
    "The rain comes down, the rain comes down,",
    "On roofs of tin and fields so brown.",
    "The rivers sing, the maize grows high,",
    "And rainbows paint the washed-up sky.",
    "",
    "The children laugh and splash and play,",
    "In puddles on a rainy day.",
    "The farmers smile, the cattle drink,",
    "And hope comes back, as quick as a wink.",
  ],
  { title: "Rain Song" },
);

const poemTable = (missing: boolean) =>
  table(
    ["Term", "Meaning", "Example"],
    [
      [
        "Rhyme",
        "Words at the ends of lines that sound the same",
        "down - brown",
      ],
      [
        "Rhythm",
        "The beat made by strong and soft sounds",
        "The RAIN comes DOWN",
      ],
      [
        "Stanza",
        "A group of lines in a poem",
        missing ? "?" : "The first four lines of Rain Song",
      ],
      [
        "Line",
        "One row of words in a poem",
        "On roofs of tin and fields so brown.",
      ],
    ],
    "Parts of a poem",
  );

const fableText = passage(
  "prose",
  [
    "A hare often laughed at a slow tortoise. One day the tortoise said, 'Let us race to the big baobab tree.' The hare agreed and ran far ahead.",
    "Sure he would win, the hare lay down under a bush and slept. The tortoise walked slowly and never stopped. When the hare woke up, the tortoise was already at the baobab tree.",
    "Moral: Slow and steady wins the race.",
  ],
  { title: "The Hare and the Tortoise" },
);

const fableTable = (missing: boolean) =>
  table(
    ["Part of a fable", "Description"],
    [
      ["Characters", "Animals that talk and act like people"],
      [
        "Problem",
        "Something goes wrong because of a weakness, such as pride or laziness",
      ],
      ["Ending", "The weakness has a result"],
      ["Moral", missing ? "?" : "The lesson we learn from the story"],
    ],
    "How a fable works",
  );

/* ------------------------------------------------------------------ */
/* 1. Predicting and sequencing events                                */
/* ------------------------------------------------------------------ */

const sequencing = makeConcept({
  slug: "e5-sequencing",
  title: "Predicting and sequencing events",
  summary:
    "Put the events of a story in order, use order words, and guess what will happen next.",
  lesson: {
    objectives: [
      "Put events of a story in the order in which they happened",
      "Use order words such as first, then and finally",
      "Predict what may happen next using clues",
    ],
    explanation: [
      "Every story is made of events, which are things that happen. Sequencing means putting those events in the order in which they happened: what happened first, what happened next and what happened last.",
      "Order words help us. 'First', 'then', 'next', 'after that', 'later' and 'finally' tell us the order. When we read a passage, we look for these words. When we write, we use them so that our reader can follow our story.",
      "Predicting means guessing what will happen next. We do not guess wildly. We use clues from the text and what we already know. If a passage says dark clouds are gathering and the children are far from home, we can predict that it will soon rain.",
      "After reading, check your prediction. Were you right? If not, what clue did you miss? Good readers predict and check all the time.",
    ],
    keyFacts: [
      {
        title: "Sequence",
        statement: "The order in which events happen: first, next, last.",
      },
      {
        title: "Order words",
        statement: "first, then, next, after that, later, finally.",
      },
      {
        title: "Predict",
        statement: "Use clues from the text to guess what will happen next.",
      },
      {
        title: "Check",
        statement: "After reading, see whether your prediction was right.",
      },
    ],
    workedExample: {
      problem: "In 'A trip to the lake', what did Ouma do after he ate bread?",
      diagram: sequenceFlow(false),
      steps: [
        "Find the sentence about bread: 'Then he washed his face and ate a slice of bread.'",
        "The next sentence begins 'After that': he took his bag and walked to the bus stage.",
      ],
      answer: "He walked to the bus stage.",
    },
    commonMistakes: [
      "Telling the events in the wrong order",
      "Predicting something that the clues do not support",
      "Ignoring order words such as 'finally' and 'after that'",
    ],
    realLifeLink:
      "When you tell your family about your day, or give the steps of how to make tea, you put events in order.",
    diagrams: [sequenceWords, ouma, sequenceFlow(false)],
  },
  principles: [
    {
      kind: "principle",
      title: "Sequencing",
      statement: "Order words and clues in the text show the order of events.",
    },
  ],
  questions: [
    mc(
      "eng5-seq-1",
      "foundation",
      "Which word shows the END of a story?",
      ["First", "Then", "Finally", "Next"],
      2,
      "'Finally' tells us the last event.",
    ),
    mc(
      "eng5-seq-2",
      "foundation",
      "Which word shows the BEGINNING?",
      ["First", "Finally", "Later", "At last"],
      0,
      "'First' tells us what happened at the start.",
    ),
    mc(
      "eng5-seq-3",
      "standard",
      "Read the passage. What did Ouma do first?",
      [
        "Boarded the bus",
        "Fetched water from the well",
        "Met Naliaka",
        "Watched the fishermen",
      ],
      1,
      "The first thing he did after waking up was to fetch water.",
      ouma,
    ),
    mc(
      "eng5-seq-4",
      "standard",
      "Use the chart. What is the missing step?",
      [
        "Walked to the bus stage",
        "Slept again",
        "Cooked lunch",
        "Went to school",
      ],
      0,
      "After eating bread, Ouma took his bag and walked to the stage.",
      sequenceFlow(true),
    ),
    mc(
      "eng5-seq-5",
      "standard",
      "Dark clouds gather, thunder rumbles and Wanjiku is far from home. What will probably happen next?",
      [
        "It will rain",
        "The sun will shine",
        "It will be night at once",
        "Wanjiku will fly",
      ],
      0,
      "Dark clouds and thunder are clues that rain is coming.",
    ),
    mc(
      "eng5-seq-6",
      "advanced",
      "Put the tiles in order to make a sentence that uses an order word. Which word begins the sentence?",
      ["Finally", "lake", "reached", "they"],
      0,
      "The sentence is: Finally, they reached the lake. Order words such as 'Finally' often begin a sentence.",
      sentenceSim(["Finally,", "they", "reached", "the", "lake."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Finding the main idea                                           */
/* ------------------------------------------------------------------ */

const mainIdea = makeConcept({
  slug: "e5-main-idea",
  title: "Finding the main idea",
  summary:
    "Find what a paragraph is mostly about and tell the main idea from supporting details.",
  lesson: {
    objectives: [
      "Find the main idea of a paragraph",
      "Tell the main idea from supporting details",
      "Choose a good title for a passage",
    ],
    explanation: [
      "The main idea is what a paragraph or passage is mostly about. It is the most important point the writer wants to share. Every other sentence in the paragraph helps to explain it.",
      "Many paragraphs have a topic sentence that states the main idea. It is often the first sentence, but it can be in the middle or at the end. Look for a sentence that covers all the other sentences.",
      "Supporting details are facts, reasons and examples that tell more about the main idea. In the passage 'Why rain matters', the main idea is that rain is important to farmers. The details are that seeds sprout, rivers fill and crops dry up without rain.",
      "To find the main idea, ask yourself: 'What is this mostly about?' Then check that your answer fits the whole passage and not just one detail. A good title is also a short way of stating the main idea.",
    ],
    keyFacts: [
      { title: "Main idea", statement: "What the paragraph is mostly about." },
      {
        title: "Topic sentence",
        statement: "The sentence that states the main idea; often the first.",
      },
      {
        title: "Supporting details",
        statement: "Facts, reasons and examples that explain the main idea.",
      },
      {
        title: "Title",
        statement: "A good title tells the main idea in a few words.",
      },
    ],
    workedExample: {
      problem: "What is the main idea of 'Why rain matters'?",
      diagram: rainPassage,
      steps: [
        "Read the first sentence: it says rain is important to farmers.",
        "The other sentences give details about seeds, rivers, water and harvest.",
        "All details support the first sentence.",
      ],
      answer: "Rain is very important to farmers.",
    },
    commonMistakes: [
      "Choosing one small detail as the main idea",
      "Choosing an idea that is too wide, such as 'weather'",
      "Choosing an idea that is true but is not in the passage",
    ],
    realLifeLink:
      "When you tell a friend what a news item or a story was about in one sentence, you are giving the main idea.",
    diagrams: [rainPassage, mainIdeaTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Main idea",
      statement:
        "The main idea is the most important point of a paragraph; details support it.",
    },
  ],
  questions: [
    mc(
      "eng5-main-1",
      "foundation",
      "What is the main idea of a paragraph?",
      [
        "The last word",
        "What it is mostly about",
        "The longest sentence",
        "The title only",
      ],
      1,
      "The main idea is what the paragraph is mostly about.",
    ),
    mc(
      "eng5-main-2",
      "foundation",
      "Where is the topic sentence often found?",
      ["At the beginning", "In the title only", "In the last word", "Nowhere"],
      0,
      "Topic sentences are often the first sentence of a paragraph.",
    ),
    mc(
      "eng5-main-3",
      "standard",
      "Read the passage. What is the main idea?",
      [
        "Maize is tasty",
        "Rain is important to farmers",
        "Rivers are long",
        "Families go hungry",
      ],
      1,
      "The first sentence states it and the rest give details.",
      rainPassage,
    ),
    mc(
      "eng5-main-4",
      "standard",
      "Which sentence from the passage is a supporting detail?",
      [
        "Rain is very important to farmers in Kenya.",
        "Seeds sprout and maize grows tall.",
        "Rain is important.",
        "Farmers are important.",
      ],
      1,
      "Seeds sprouting is a detail that shows why rain is important.",
      rainPassage,
    ),
    mc(
      "eng5-main-5",
      "standard",
      "Use the table. What does the concluding sentence do?",
      [
        "Starts a new topic",
        "Ends the paragraph and sums up the idea",
        "Gives a question",
        "Lists names",
      ],
      1,
      "A concluding sentence ends and sums up.",
      mainIdeaTable(true),
    ),
    mc(
      "eng5-main-6",
      "advanced",
      "Which is the best title for the passage 'Why rain matters'?",
      [
        "The Long Rivers",
        "How Rain Helps People and Crops",
        "A Hungry Family",
        "Maize Recipes",
      ],
      1,
      "A good title covers the whole passage: rain helping crops and people.",
      rainPassage,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Poems: rhyme and rhythm                                         */
/* ------------------------------------------------------------------ */

const rhymeRhythm = makeConcept({
  slug: "e5-rhyme-rhythm",
  title: "Poems: rhyme and rhythm",
  summary:
    "Find rhyming words, feel the rhythm and name the stanzas and lines of a poem.",
  lesson: {
    objectives: [
      "Identify rhyming words at the ends of lines",
      "Clap the rhythm of a poem",
      "Name the lines and stanzas of a poem",
    ],
    explanation: [
      "A poem is written in lines, and groups of lines are called stanzas. Poems use few words to share feelings, pictures and ideas. A poem about the rain can make us feel the drops on a tin roof.",
      "Many poems have rhyme. Rhyming words are usually at the ends of lines. In 'Rain Song', 'down' rhymes with 'brown', and 'high' rhymes with 'sky'. When we use letters to show rhyme, we mark lines that rhyme with the same letter: AABB means the first two lines rhyme and the next two rhyme.",
      "Poems also have rhythm, which is the beat that strong and soft sounds make. Say 'The RAIN comes DOWN' and clap on the strong sounds. Rhythm makes a poem pleasant to read aloud and easy to remember.",
      "When you read a poem, read it slowly, pause at the end of each line and listen for rhyme and rhythm. Then say what picture or feeling the poem gives you.",
    ],
    keyFacts: [
      {
        title: "Rhyme",
        statement:
          "Words at the ends of lines that sound the same: down and brown.",
      },
      {
        title: "Rhythm",
        statement: "The beat of strong and soft sounds in a line.",
      },
      { title: "Stanza", statement: "A group of lines in a poem." },
      {
        title: "Rhyme scheme",
        statement: "AABB means lines 1 and 2 rhyme, and lines 3 and 4 rhyme.",
      },
    ],
    workedExample: {
      problem:
        "Which word rhymes with 'down' in the first stanza of Rain Song?",
      diagram: rhymePoem,
      steps: [
        "'Down' is at the end of line 1.",
        "Line 2 ends with 'brown', which has the same -own ending sound.",
      ],
      answer: "brown",
    },
    commonMistakes: [
      "Choosing words that start the same instead of words that end the same",
      "Reading a poem too fast, so the rhythm is lost",
      "Confusing a stanza with a line",
    ],
    realLifeLink:
      "Songs, nursery rhymes and clapping games at school all use rhyme and rhythm to make words fun to remember.",
    diagrams: [rhymePoem, poemTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Rhyme and rhythm",
      statement:
        "Rhyme is the same ending sound; rhythm is the beat of a line.",
    },
  ],
  questions: [
    mc(
      "eng5-rhy-1",
      "foundation",
      "Which pair of words rhymes?",
      ["down - brown", "rain - roof", "sky - sun", "play - puddle"],
      0,
      "Down and brown end with the same sound.",
    ),
    mc(
      "eng5-rhy-2",
      "foundation",
      "What do we call a group of lines in a poem?",
      ["A stanza", "A page", "A word", "A title"],
      0,
      "A group of lines is a stanza.",
    ),
    mc(
      "eng5-rhy-3",
      "standard",
      "In 'Rain Song', which word rhymes with 'high'?",
      ["sky", "maize", "down", "grows"],
      0,
      "High and sky end with the same sound.",
      rhymePoem,
    ),
    mc(
      "eng5-rhy-4",
      "standard",
      "How many stanzas does 'Rain Song' have?",
      ["One", "Two", "Three", "Four"],
      1,
      "There is a blank line between two groups of four lines.",
      rhymePoem,
    ),
    mc(
      "eng5-rhy-5",
      "standard",
      "Use the table. What goes in the missing box for 'Stanza'?",
      [
        "The first four lines of Rain Song",
        "A single word",
        "The poet's name",
        "The title",
      ],
      0,
      "A stanza is a group of lines; the first group of four lines is one stanza.",
      poemTable(true),
    ),
    mc(
      "eng5-rhy-6",
      "advanced",
      "Look at the first stanza. Lines 1 and 2 rhyme (down, brown) and lines 3 and 4 rhyme (high, sky). What is the rhyme scheme?",
      ["ABAB", "AABB", "ABBA", "AAAA"],
      1,
      "Lines 1 and 2 rhyme as A, lines 3 and 4 rhyme as B, so the pattern is AABB.",
      rhymePoem,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Fables and their morals                                         */
/* ------------------------------------------------------------------ */

const fables = makeConcept({
  slug: "e5-fables",
  title: "Fables and their morals",
  summary:
    "Read short stories with animal characters and find the lesson, or moral, that each teaches.",
  lesson: {
    objectives: [
      "Say what a fable is",
      "Identify the characters and the problem in a fable",
      "State the moral of a fable",
    ],
    explanation: [
      "A fable is a short story, often with animals as characters, that teaches a lesson. The animals talk and behave like people. A fable is not a true event, but the lesson in it is true for people.",
      "A fable usually has few characters, one problem and a quick ending. The problem often comes from a weakness, such as pride, laziness or greed. The ending shows what happens as a result.",
      "The lesson of a fable is called its moral. The moral may be written at the end, or the reader may have to work it out. In 'The Hare and the Tortoise', the hare is proud and lazy, and he loses the race. The moral is that slow and steady wins the race.",
      "Fables are told in many Kenyan communities, often by grandparents in the evening. They teach good values such as hard work, honesty and kindness. After reading, ask: Who are the characters? What went wrong? What lesson can I learn?",
    ],
    keyFacts: [
      {
        title: "Fable",
        statement: "A short story, often about animals, that teaches a lesson.",
      },
      {
        title: "Characters",
        statement: "Animals that talk and act like people.",
      },
      { title: "Moral", statement: "The lesson of the story." },
      {
        title: "Weakness",
        statement: "Pride, laziness or greed usually causes the problem.",
      },
    ],
    workedExample: {
      problem: "What is the moral of 'The Hare and the Tortoise'?",
      diagram: fableText,
      steps: [
        "The hare was sure he would win, so he slept.",
        "The tortoise did not stop and won.",
        "The lesson is that steady effort beats pride and laziness.",
      ],
      answer: "Slow and steady wins the race.",
    },
    commonMistakes: [
      "Thinking a fable really happened",
      "Giving the plot as the moral instead of the lesson",
      "Forgetting that the moral should be a lesson for people, not about one animal only",
    ],
    realLifeLink:
      "A grandmother telling a story by the fire, or a teacher reading a fable in class, uses the animals to teach children about good behaviour.",
    diagrams: [
      fableText,
      fableTable(false),
      img(
        LANG_IMG.familyStory,
        "A grandmother telling a story to her family at night",
        "Fables are often told by grandparents.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Fable",
      statement:
        "A fable is a short story with animal characters that teaches a moral lesson.",
    },
  ],
  questions: [
    mc(
      "eng5-fab-1",
      "foundation",
      "What is a moral?",
      [
        "The lesson of a story",
        "The name of a character",
        "The place of a story",
        "The title",
      ],
      0,
      "The moral is the lesson we learn.",
    ),
    mc(
      "eng5-fab-2",
      "foundation",
      "Who are the main characters in a fable?",
      [
        "Often animals that talk",
        "Only kings",
        "Only machines",
        "Only teachers",
      ],
      0,
      "Fables often use talking animals.",
    ),
    mc(
      "eng5-fab-3",
      "standard",
      "Read the fable. Why did the hare lose the race?",
      [
        "He was slow",
        "He slept under a bush",
        "He got lost",
        "He was too tired from yesterday",
      ],
      1,
      "He was sure he would win and lay down to sleep.",
      fableText,
    ),
    mc(
      "eng5-fab-4",
      "standard",
      "What weakness did the hare show?",
      ["Honesty", "Pride and laziness", "Kindness", "Fear"],
      1,
      "He was proud and lazy because he felt sure of winning.",
      fableText,
    ),
    mc(
      "eng5-fab-5",
      "standard",
      "Use the table. What is the 'moral' of a fable?",
      [
        "The lesson we learn from the story",
        "The animals' names",
        "Where the story is set",
        "The first sentence",
      ],
      0,
      "The moral is the lesson.",
      fableTable(true),
    ),
    tx(
      "eng5-fab-6",
      "advanced",
      "In one word, what value does the tortoise teach us by not giving up? Choose from: laziness, perseverance, greed.",
      ["perseverance", "Perseverance"],
      "perseverance",
      "The tortoise kept going and never stopped, which shows perseverance.",
      fableText,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const reading5: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "reading-comprehension",
      title: "Reading comprehension",
      description:
        "Predicting and sequencing events, and finding the main idea.",
      concepts: [sequencing, mainIdea],
    },
    {
      slug: "extensive-reading",
      title: "Extensive reading",
      description: "Poems with rhyme and rhythm, and fables with their morals.",
      concepts: [rhymeRhythm, fables],
    },
  ],
};
