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

/* KICD Grade 5 English, strand: Writing.
 * Sub-strands: mechanics of writing; composition. */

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
            s("Apply the rule to each part of the sentence", reason, "M1"),
            s(
              options[correct],
              "This is the only option that fits the rule.",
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
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const commaTable = (missing: boolean) =>
  table(
    ["Mark", "Job", "Example"],
    [
      [
        "Comma in a list",
        "Separates items in a list",
        "We bought maize, beans, rice and sugar.",
      ],
      [
        "Comma after an opening word",
        "Pauses after a time word or a name",
        "Yesterday, we visited Nakuru.",
      ],
      ["Apostrophe of ownership", "Shows who owns something", "Wanjiru's bag"],
      [
        "Apostrophe of contraction",
        missing ? "?" : "Shows letters are missing",
        "don't = do not",
      ],
    ],
    "Commas and apostrophes",
  );

const paragraphFlow = (missing: boolean) =>
  flow(
    "Building a paragraph",
    [
      [
        "Topic sentence",
        "Start with one sentence that tells the main idea, for example: 'Our school garden is a busy place.'",
        "flower",
      ],
      missing
        ? ["?"]
        : [
            "Supporting sentences",
            "Add three or four sentences that give details, examples or reasons about the main idea.",
            "layers",
          ],
      [
        "Concluding sentence",
        "End with a sentence that closes the idea or says why it matters.",
        "check",
      ],
    ],
    { caption: "A paragraph has a beginning, a middle and an end." },
  );

const letterTable = (missing: boolean) =>
  table(
    ["Part of a friendly letter", "What goes there", "Example"],
    [
      [
        "Address and date",
        "Your address and the date, top right",
        "P.O. Box 12, Kisumu, 5th March 2026",
      ],
      ["Greeting", "Dear and the name, followed by a comma", "Dear Achieng,"],
      [
        "Body",
        "Your news in paragraphs",
        "I hope you are well. Our school trip was great.",
      ],
      [
        "Closing",
        missing ? "?" : "Your closing words and a comma",
        "Yours lovingly,",
      ],
      ["Signature", "Your name", "Wanjiru"],
    ],
    "Parts of a friendly letter",
  );

const letterFlow = (missing: boolean) =>
  flow(
    "Writing a friendly letter",
    [
      [
        "Write your address and the date",
        "Put them in the top right corner.",
        "house",
      ],
      [
        "Write the greeting",
        "Begin with Dear and the name, then a comma.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Write the body",
            "Greet your friend, give your news, then ask about theirs. Use new paragraphs for new ideas.",
            "layers",
          ],
      [
        "Close and sign",
        "Write a closing such as Yours truly, and then sign your name.",
        "check",
      ],
    ],
    { caption: "Follow these steps in order." },
  );

const storyTable = (missing: boolean) =>
  table(
    ["Part of a story", "What happens", "Example"],
    [
      [
        "Beginning",
        "Meet the characters and the place",
        "Baraka lived near the river with his grandmother.",
      ],
      [
        "Middle",
        missing ? "?" : "A problem happens and grows",
        "One night the river rose and flooded the path.",
      ],
      [
        "End",
        "The problem is solved and the story closes",
        "Baraka brought help and everyone was safe.",
      ],
    ],
    "The three parts of a story",
  );

const storyFlow = flow(
  "Planning a story",
  [
    [
      "Choose characters and place",
      "Decide who the story is about and where it happens.",
      "people",
    ],
    [
      "Think of a problem",
      "A story needs something that goes wrong or a challenge to meet.",
      "warning",
    ],
    ["Solve the problem", "Say how the characters solve the problem.", "bulb"],
    [
      "Write the end",
      "Show how the characters feel and what they learnt.",
      "check",
    ],
  ],
  { caption: "Plan before you write." },
);

/* ------------------------------------------------------------------ */
/* 1. Commas and apostrophes                                          */
/* ------------------------------------------------------------------ */

const commas = makeConcept({
  slug: "e5-commas-apostrophes",
  title: "Commas and apostrophes",
  summary:
    "Use commas in lists and after opening words, and apostrophes for contractions and ownership.",
  lesson: {
    objectives: [
      "Use commas to separate items in a list",
      "Use a comma after an opening word or phrase",
      "Use apostrophes in short forms and to show ownership",
    ],
    explanation: [
      "A comma is a small mark that tells the reader to pause. We use commas in a list of three or more things: 'Mama bought maize, beans, rice and sugar.' Put a comma between the items, but not before the last 'and'.",
      "We also use a comma after an opening word or phrase: 'Yesterday, we visited Nakuru.' 'Of course, you can come.' We use a comma before the name when we call someone: 'Come here, Atieno.' Commas also go before and after the words of speech, as in: Mama said, 'Wash your hands.'",
      "An apostrophe has two main jobs. First, it shows that letters are missing in a short form: do not becomes don't, I am becomes I'm, it is becomes it's, and she will becomes she'll. Second, it shows ownership: Wanjiru's bag, the teacher's chair.",
      "Be careful: do not use an apostrophe to make a plural. We write 'two books', not 'two book's'. Also remember that its with no apostrophe means belonging to it, and it's means it is.",
    ],
    keyFacts: [
      {
        title: "List commas",
        statement: "Separate items: red, green, blue and yellow.",
      },
      {
        title: "Opening commas",
        statement: "Put a comma after an opening word: Today, we play.",
      },
      {
        title: "Short forms",
        statement:
          "The apostrophe takes the place of missing letters: can't, I'm.",
      },
      {
        title: "Ownership",
        statement: "Add apostrophe and s for one owner: the girl's book.",
      },
    ],
    workedExample: {
      problem: "Punctuate: We saw lions zebras and giraffes at the park",
      diagram: commaTable(false),
      steps: [
        "There are three animals in a list, so separate lions and zebras with a comma.",
        "Put 'and' before the last item, with no comma.",
        "End with a full stop.",
      ],
      answer: "We saw lions, zebras and giraffes at the park.",
    },
    commonMistakes: [
      "Putting an apostrophe in plurals: 'two book's'",
      "Mixing up it's (it is) and its (belonging to it)",
      "Leaving out the comma after an opening word such as Yesterday",
    ],
    realLifeLink:
      "Shopping lists, letters and messages to friends all use commas and apostrophes.",
    diagrams: [commaTable(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Comma",
      statement:
        "A comma separates items in a list and marks a pause after an opening word.",
    },
    {
      kind: "convention",
      title: "Apostrophe",
      statement: "An apostrophe shows missing letters or ownership.",
    },
  ],
  questions: [
    mc(
      "eng5-comma-1",
      "foundation",
      "Which sentence has commas correctly placed?",
      [
        "We ate rice beans, and cabbage.",
        "We ate, rice beans and cabbage.",
        "We ate rice, beans and cabbage.",
        "We, ate rice beans and cabbage.",
      ],
      2,
      "A comma goes between the items, but not before and.",
    ),
    mc(
      "eng5-comma-2",
      "foundation",
      "What is the short form of 'do not'?",
      ["don't", "do'nt", "dont'", "do not'"],
      0,
      "The apostrophe replaces the missing letter o.",
    ),
    mc(
      "eng5-comma-3",
      "standard",
      "Use the table. What is the job of the apostrophe in the short form don't?",
      [
        "Shows that letters are missing",
        "Shows a list",
        "Shows a question",
        "Shows more than one",
      ],
      0,
      "In don't the apostrophe stands in for the missing o.",
      commaTable(true),
    ),
    tx(
      "eng5-comma-4",
      "standard",
      "Write the short form of 'she will'.",
      ["she'll", "She'll"],
      "she'll",
      "The letters wi are replaced by an apostrophe.",
    ),
    mc(
      "eng5-comma-5",
      "standard",
      "Which highlighted word in the note is written incorrectly?",
      ["book's", "Today,", "don't", "pencils,"],
      0,
      "Books here means more than one book, so it needs no apostrophe: books.",
      passage(
        "prose",
        [
          "Today, we need two [book's], three [pencils,] and a ruler. Please [don't] forget your mathematics set.",
        ],
        { title: "A note from the teacher" },
      ),
    ),
    mc(
      "eng5-comma-6",
      "advanced",
      "Which sentence is correctly punctuated?",
      [
        "Yesterday, Atieno's mother bought mangoes, bananas and oranges.",
        "Yesterday Atieno's mother bought, mangoes bananas, and oranges.",
        "Yesterday, Atieno's mother bought mangoes, bananas, and orange's.",
        "Yesterday, Atieno mother's bought mangoes bananas and oranges.",
      ],
      0,
      "It has a comma after the opening word, a correct apostrophe of ownership, and a correct list.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Writing a paragraph                                             */
/* ------------------------------------------------------------------ */

const paragraphs = makeConcept({
  slug: "e5-paragraphs",
  title: "Writing a paragraph",
  summary:
    "Write a paragraph with a topic sentence, supporting details and a concluding sentence.",
  lesson: {
    objectives: [
      "Write a topic sentence",
      "Add supporting sentences that stay on the topic",
      "Finish with a concluding sentence",
    ],
    explanation: [
      "A paragraph is a group of sentences about one main idea. When we begin a new paragraph, we start on a new line and leave a small space at the start of the line. Each paragraph in a composition deals with a different idea.",
      "The first sentence is the topic sentence. It tells the reader what the paragraph is about. For example: 'Our school garden is a busy place.' Then come three or four supporting sentences that give details, examples or reasons. They must stay on the topic.",
      "The last sentence is the concluding sentence. It closes the idea: 'That is why we love working in our garden.' It reminds the reader of the main idea in a fresh way.",
      "Use joining words such as first, then, also and finally to link the sentences. Check that all of your sentences are about the same idea. If one sentence is about something else, take it out or start a new paragraph.",
    ],
    keyFacts: [
      {
        title: "Paragraph",
        statement: "A group of sentences about one main idea.",
      },
      {
        title: "Topic sentence",
        statement: "Tells the main idea, usually the first sentence.",
      },
      {
        title: "Supporting sentences",
        statement: "Give details and examples about the topic.",
      },
      {
        title: "Concluding sentence",
        statement: "Closes the idea at the end.",
      },
    ],
    workedExample: {
      problem:
        "Which sentence does not belong? 1) Our school garden is busy. 2) We grow kale and beans. 3) My uncle drives a lorry. 4) We water the plants every day.",
      diagram: paragraphFlow(false),
      steps: [
        "The topic is the school garden.",
        "Sentences 1, 2 and 4 are about the garden.",
        "Sentence 3 is about a lorry, so it does not belong.",
      ],
      answer: "Sentence 3 does not belong.",
    },
    commonMistakes: [
      "Writing one long paragraph that has many different ideas",
      "Starting without a clear topic sentence",
      "Adding sentences that are not about the topic",
    ],
    realLifeLink:
      "Every composition, letter and school report is built from paragraphs.",
    diagrams: [
      paragraphFlow(false),
      img(
        LANG_IMG.readingTree,
        "Children reading together under a tree",
        "A paragraph about reading under a tree starts with a topic sentence.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "One idea",
      statement: "A paragraph is about only one main idea.",
    },
    {
      kind: "convention",
      title: "Layout",
      statement: "Start each new paragraph on a new line with a small space.",
    },
  ],
  questions: [
    mc(
      "eng5-para-1",
      "foundation",
      "What is a paragraph?",
      [
        "A group of sentences about one main idea",
        "A single word",
        "A list of names",
        "A page of drawings",
      ],
      0,
      "A paragraph holds sentences on one idea.",
    ),
    mc(
      "eng5-para-2",
      "foundation",
      "Which sentence is best as a topic sentence about the market?",
      [
        "The market is a lively place.",
        "I like mangoes.",
        "Then we went home.",
        "It was tired.",
      ],
      0,
      "It names the topic and sums up the main idea.",
    ),
    mc(
      "eng5-para-3",
      "standard",
      "The chart shows how to build a paragraph. What is the missing step?",
      ["Supporting sentences", "Title", "Signature", "Address"],
      0,
      "After the topic sentence we add supporting sentences.",
      paragraphFlow(true),
    ),
    mc(
      "eng5-para-4",
      "standard",
      "Read the paragraph. Which highlighted sentence is the topic sentence?",
      ["Sentence 1", "Sentence 2", "Sentence 3", "Sentence 4"],
      0,
      "Sentence 1 tells the main idea of the whole paragraph.",
      passage(
        "prose",
        [
          "[Our school garden is a busy place.] We grow kale, beans and onions in neat rows. Every morning, the pupils water the plants. [We sell the vegetables to buy new books.]",
        ],
        { title: "Our school garden" },
      ),
    ),
    mc(
      "eng5-para-5",
      "standard",
      "Which sentence does not belong in a paragraph about the school library?",
      [
        "My uncle drives a lorry to Mombasa.",
        "The library has many storybooks.",
        "We borrow books on Fridays.",
        "The librarian helps us find books.",
      ],
      0,
      "It is about a lorry, not the library.",
    ),
    mc(
      "eng5-para-6",
      "advanced",
      "Put the tiles in order to make the best concluding sentence. Which sentence does the order make?",
      [
        "That is why we love our garden.",
        "Garden that is why we love our.",
        "We love that why is our garden.",
        "Our that garden is we why love.",
      ],
      0,
      "The words make a clear closing sentence only in the first order.",
      sentenceSim(["That", "is", "why", "we", "love", "our", "garden."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. The friendly letter                                             */
/* ------------------------------------------------------------------ */

const letter = makeConcept({
  slug: "e5-friendly-letter",
  title: "The friendly letter",
  summary:
    "Write a friendly letter to a friend or relative using the correct layout.",
  lesson: {
    objectives: [
      "Name the parts of a friendly letter",
      "Lay out a friendly letter correctly",
      "Write a friendly tone with news and questions",
    ],
    explanation: [
      "A friendly letter is written to a friend or a family member. It is more relaxed than a formal letter, and it tells news and asks about the other person. It has five parts: the address and date, the greeting, the body, the closing and the signature.",
      "Write your address and the date in the top right corner. Do not write the name of the person you are writing to. Next, on the left, write the greeting: Dear Achieng, with a comma. The body begins on the next line.",
      "In the body, greet your friend first: 'I hope you are well.' Then give your news in paragraphs, and ask about your friend's news. Finish with kind words such as 'Please write soon.'",
      "The closing goes at the bottom right, such as Yours lovingly, or Your friend, with a comma. Below it, write your name. Use your real name, not a nickname, unless your friend uses it.",
    ],
    keyFacts: [
      { title: "Address and date", statement: "Top right corner." },
      { title: "Greeting", statement: "Dear and the name, then a comma." },
      { title: "Body", statement: "News and questions in paragraphs." },
      {
        title: "Closing and signature",
        statement: "Yours lovingly, then your name.",
      },
    ],
    workedExample: {
      problem: "Which greeting is correct for a friendly letter to Achieng?",
      diagram: letterTable(false),
      steps: [
        "A greeting starts with Dear.",
        "It ends with a comma.",
        "So the correct greeting is: Dear Achieng,",
      ],
      answer: "Dear Achieng,",
    },
    commonMistakes: [
      "Forgetting the date or the address",
      "Writing the greeting without a comma or without a capital D",
      "Ending without a closing and a signature",
    ],
    realLifeLink:
      "You can write to a cousin in another town or a grandmother in the village to tell them your news.",
    diagrams: [
      letterTable(false),
      letterFlow(false),
      passage(
        "letter",
        [
          "P.O. Box 12, Kisumu",
          "5th March 2026",
          "",
          "Dear Achieng,",
          "I hope you are well. Last Saturday, our class visited the lake and saw many fishing boats.",
          "How is school in Nyeri? Please write soon.",
          "",
          "Yours lovingly,",
          "Wanjiru",
        ],
        { title: "A friendly letter" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Layout",
      statement:
        "A friendly letter has an address and date, a greeting, a body, a closing and a signature.",
    },
    {
      kind: "convention",
      title: "Greeting",
      statement: "The greeting starts with Dear and ends with a comma.",
    },
  ],
  questions: [
    mc(
      "eng5-letter-1",
      "foundation",
      "Where do you write your address in a friendly letter?",
      ["Top right", "Bottom left", "In the middle", "After the signature"],
      0,
      "The address and date go in the top right corner.",
    ),
    mc(
      "eng5-letter-2",
      "foundation",
      "Which greeting is correct?",
      ["Dear Achieng,", "dear achieng", "Dear Achieng.", "Achieng dear"],
      0,
      "A greeting begins with a capital D, has a capital name and ends with a comma.",
    ),
    mc(
      "eng5-letter-3",
      "standard",
      "Use the table. What goes in the missing box?",
      [
        "Your closing words and a comma",
        "The name of the school",
        "The date",
        "The topic sentence",
      ],
      0,
      "A closing such as Yours lovingly, comes after the body.",
      letterTable(true),
    ),
    mc(
      "eng5-letter-4",
      "standard",
      "The flow chart shows how to write a friendly letter. What is the missing step?",
      [
        "Write the body",
        "Draw a picture",
        "Write the title",
        "Delete the greeting",
      ],
      0,
      "After the greeting comes the body, which has your news.",
      letterFlow(true),
    ),
    mc(
      "eng5-letter-5",
      "standard",
      "Read the letter. Which line is the closing?",
      [
        "Yours lovingly,",
        "Dear Achieng,",
        "5th March 2026",
        "Please write soon.",
      ],
      0,
      "The closing is the line before the signature.",
      passage(
        "letter",
        [
          "P.O. Box 12, Kisumu",
          "5th March 2026",
          "",
          "Dear Achieng,",
          "I hope you are well. Please write soon and tell me about your new school.",
          "",
          "[Yours lovingly,]",
          "Wanjiru",
        ],
        { title: "A letter to Achieng" },
      ),
    ),
    mc(
      "eng5-letter-6",
      "advanced",
      "Which is the best opening sentence for the body of a friendly letter?",
      [
        "I hope you and your family are well.",
        "Dear Sir or Madam, I write to apply for a job.",
        "Yours faithfully,",
        "Give me the money now.",
      ],
      0,
      "A friendly letter has a warm and kind tone, not a formal or rude one.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Writing a story                                                 */
/* ------------------------------------------------------------------ */

const story = makeConcept({
  slug: "e5-story-structure",
  title: "Writing a story: beginning, middle and end",
  summary:
    "Plan and write a short story with a beginning, a middle and an end.",
  lesson: {
    objectives: [
      "Name the three parts of a story",
      "Plan a story with characters, a problem and a solution",
      "Write an interesting beginning and a clear ending",
    ],
    explanation: [
      "Every story has three parts: a beginning, a middle and an end. The beginning introduces the characters, the time and the place. 'Baraka lived near the river with his grandmother.' It should make the reader want to read on.",
      "The middle is where the problem happens and grows. 'One night the river rose and flooded the path.' It is the longest part, with the most action. Use time words such as first, then, suddenly and after that.",
      "The end tells how the problem is solved and how the characters feel. 'Baraka brought help and everyone was safe.' You may also add what the characters learnt. Do not stop suddenly or write 'The end' with no solution.",
      "Plan your story before you write: choose the characters and the place, think of the problem, decide the solution and plan the ending. Write in the past tense and use a new paragraph for each new part. Choose a good title.",
    ],
    keyFacts: [
      {
        title: "Beginning",
        statement: "Introduces characters, time and place.",
      },
      { title: "Middle", statement: "A problem happens and grows." },
      { title: "End", statement: "The problem is solved." },
      { title: "Tense", statement: "Write stories in the past tense." },
    ],
    workedExample: {
      problem:
        "In which part of the story do we meet the characters and the place?",
      diagram: storyTable(false),
      steps: [
        "Look at the table of story parts.",
        "Characters and place are introduced at the start.",
      ],
      answer: "The beginning.",
    },
    commonMistakes: [
      "Missing the problem, so nothing happens in the story",
      "Ending suddenly without solving the problem",
      "Mixing past and present tenses",
    ],
    realLifeLink:
      "Grandmothers, teachers and friends tell stories every day. You can write your own for the school magazine.",
    diagrams: [
      storyTable(false),
      storyFlow,
      img(
        LANG_IMG.familyStory,
        "A grandmother telling a story to her family at night",
        "Stories have a beginning, a middle and an end.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Story structure",
      statement: "A story has a beginning, a middle and an end.",
    },
    {
      kind: "convention",
      title: "Tense",
      statement: "Stories are usually written in the past tense.",
    },
  ],
  questions: [
    mc(
      "eng5-story-1",
      "foundation",
      "Which part of a story solves the problem?",
      ["The end", "The beginning", "The title", "The date"],
      0,
      "The problem is solved in the end.",
    ),
    mc(
      "eng5-story-2",
      "foundation",
      "Which sentence is a good beginning for a story?",
      [
        "Once upon a time, Baraka lived near a river with his grandmother.",
        "The end.",
        "And so they were safe.",
        "Suddenly the flood came.",
      ],
      0,
      "A beginning introduces the character and place.",
    ),
    mc(
      "eng5-story-3",
      "standard",
      "Use the table. What goes in the missing box for the middle of a story?",
      [
        "A problem happens and grows",
        "The title is written",
        "The date is given",
        "The characters say goodbye",
      ],
      0,
      "The middle contains the problem and the action.",
      storyTable(true),
    ),
    mc(
      "eng5-story-4",
      "standard",
      "Read the story. In which part of the story is the sentence in brackets?",
      ["The middle", "The beginning", "The end", "The title"],
      0,
      "The flood is the problem, so it is the middle of the story.",
      passage(
        "prose",
        [
          "Baraka lived near the river with his grandmother in a small village.",
          "[One night, the river rose and flooded the path to the village.]",
          "Baraka ran to the chief for help. By morning, everyone was safe.",
        ],
        { title: "The night of the flood" },
      ),
    ),
    mc(
      "eng5-story-5",
      "standard",
      "Which tense is best for writing a story?",
      ["Past tense", "Future tense", "Command form", "Question form"],
      0,
      "Stories tell what happened, so we use the past tense.",
    ),
    mc(
      "eng5-story-6",
      "advanced",
      "Put the events in the right order for a story: 1) The boy gives the lost goat back. 2) A goat is lost in the market. 3) The boy finds it. 4) The owner thanks him.",
      ["2, 3, 1, 4", "1, 2, 3, 4", "4, 3, 2, 1", "3, 2, 4, 1"],
      0,
      "The problem (the goat is lost) comes first, then finding it, giving it back and being thanked.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing5: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "mechanics-of-writing",
      title: "Mechanics of writing",
      description: "Commas and apostrophes; writing a paragraph.",
      concepts: [commas, paragraphs],
    },
    {
      slug: "composition",
      title: "Composition",
      description:
        "The friendly letter; writing a story with a beginning, middle and end.",
      concepts: [letter, story],
    },
  ],
};
