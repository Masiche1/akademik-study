import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 4 English, strand: Writing.
 * Sub-strands: mechanics of writing; guided writing. */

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

const capitalsTable = (missing: boolean) =>
  table(
    ["Use a capital letter for", "Example"],
    [
      ["The first word of a sentence", "The bus is late."],
      ["Names of people", "Wanjiru, Otieno"],
      ["Names of places", "Mombasa, Lake Victoria"],
      ["Days and months", "Monday, December"],
      ["The word I", missing ? "?" : "Brian and I went home."],
    ],
    "When to use capital letters",
  );

const endMarksTable = table(
  ["Mark", "Use it to end", "Example"],
  [
    ["Full stop (.)", "A statement", "I like mandazi."],
    ["Question mark (?)", "A question", "Do you like mandazi?"],
  ],
  "Full stops and question marks",
);

const sentenceCheck = (missing: boolean) =>
  net(
    "Is it a complete sentence?",
    [
      ["start", "Read the group of words", 0.5, 0, "search"],
      ["d1", "Does it say who or what?", 0.5, 0.3, "search", "decision"],
      ["no1", "Not a sentence yet", 0.1, 0.3, "cross", "result"],
      ["d2", "Does it say what happens?", 0.5, 0.65, "search", "decision"],
      ["no2", "Not a sentence yet", 0.1, 0.65, "cross", "result"],
      ["yes", missing ? "?" : "A complete sentence", 0.5, 1, "check", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "no1", "No"],
      ["d1", "d2", "Yes"],
      ["d2", "no2", "No"],
      ["d2", "yes", "Yes"],
    ],
    missing
      ? []
      : [
          ["Read the words", "Say the group of words aloud.", "ear"],
          [
            "Who or what?",
            "A sentence needs a person or thing, such as 'The girl' or 'Our dog'.",
            "people",
          ],
          [
            "What happens?",
            "A sentence needs a verb that says what the person or thing does, such as 'sings' or 'runs'.",
            "check",
          ],
        ],
    {
      aspect: 0.8,
      caption: "A complete sentence has a who and a what happens.",
    },
  );

const compositionFlow = (missing: boolean) =>
  flow(
    "Writing a picture composition",
    [
      [
        "Look at the picture",
        "Look carefully. Who is there? Where are they? What are they doing?",
        "eye",
      ],
      missing
        ? ["?"]
        : [
            "Make a plan",
            "Write down some words: names, place, action, and how people feel.",
            "search",
          ],
      [
        "Write the beginning",
        "Say who, where and when in one or two sentences.",
        "sprout",
      ],
      [
        "Write the middle and the end",
        "Tell what happens and how it finishes.",
        "check",
      ],
      [
        "Read and correct",
        "Check capital letters, full stops and spelling.",
        "ear",
      ],
    ],
    { caption: "Follow these five steps." },
  );

const listTable = table(
  ["Part of a short message", "Example"],
  [
    ["Date", "Monday, 3rd March"],
    ["Greeting", "Dear Mama,"],
    [
      "Message",
      "I have gone to Faith's house to do homework. I will be back at five o'clock.",
    ],
    ["Ending and name", "Your son, Brian"],
  ],
  "A short message",
);

/* ------------------------------------------------------------------ */
/* 1. Capital letters, full stops and question marks                  */
/* ------------------------------------------------------------------ */

const capitals = makeConcept({
  slug: "e4-capitals-full-stops",
  title: "Capital letters, full stops and question marks",
  summary:
    "Start sentences and names with capital letters and end sentences with a full stop or a question mark.",
  lesson: {
    objectives: [
      "Use capital letters for the start of a sentence and for names",
      "End a statement with a full stop",
      "End a question with a question mark",
    ],
    explanation: [
      "A capital letter is a big letter, such as A, B or C. Every sentence begins with a capital letter: 'The bus is late.' We also use a capital letter for names of people (Wanjiru, Otieno), places (Mombasa, Lake Victoria), days (Monday) and months (December).",
      "The word I is always a capital letter when it means yourself: 'Brian and I went home.' Do not write capital letters in the middle of a word or for ordinary nouns such as girl, school or river.",
      "A full stop (.) ends a sentence that tells us something. This is called a statement: 'I like mandazi.' A question mark (?) ends a sentence that asks something: 'Do you like mandazi?' Question words such as who, what, where, when, why and how often begin questions.",
      "Read your work aloud. When you stop at the end of an idea, you need a full stop. When your voice goes up to ask something, you need a question mark.",
    ],
    keyFacts: [
      {
        title: "Capital letters",
        statement:
          "Use them for the first word of a sentence and for names of people and places.",
      },
      {
        title: "The word I",
        statement: "The word I is always a capital letter.",
      },
      { title: "Full stop", statement: "End a statement with a full stop." },
      {
        title: "Question mark",
        statement: "End a question with a question mark.",
      },
    ],
    workedExample: {
      problem: "Correct the sentence: where does wanjiru live",
      diagram: capitalsTable(false),
      steps: [
        "Begin the sentence with a capital letter: Where.",
        "Wanjiru is a name, so it needs a capital letter: Wanjiru.",
        "The sentence asks something, so end with a question mark.",
      ],
      answer: "Where does Wanjiru live?",
    },
    commonMistakes: [
      "Forgetting a capital letter at the start of a sentence",
      "Writing names such as nairobi or monday with a small letter",
      "Ending a question with a full stop instead of a question mark",
    ],
    realLifeLink:
      "When you write a note to your teacher or a friend, capital letters and the right ending marks help the reader understand you quickly.",
    diagrams: [capitalsTable(false), endMarksTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Capital letters",
      statement: "Sentences and names begin with capital letters.",
    },
    {
      kind: "convention",
      title: "Ending marks",
      statement:
        "Statements end with a full stop and questions end with a question mark.",
    },
  ],
  questions: [
    mc(
      "eng4-cap-1",
      "foundation",
      "Which sentence begins correctly?",
      [
        "the dog is black.",
        "The dog is black.",
        "the Dog is black.",
        "tHe dog is black.",
      ],
      1,
      "A sentence begins with a capital letter.",
    ),
    mc(
      "eng4-cap-2",
      "foundation",
      "Which mark ends this sentence: What is your name",
      ["full stop (.)", "comma (,)", "question mark (?)", "no mark"],
      2,
      "It asks a question, so it ends with a question mark.",
    ),
    tx(
      "eng4-cap-3",
      "standard",
      "Use the table. Write the missing word that is always a capital letter.",
      ["I", "i"],
      "I",
      "The word I is always a capital letter.",
      capitalsTable(true),
    ),
    mc(
      "eng4-cap-4",
      "standard",
      "Which sentence uses capital letters correctly?",
      [
        "My friend Atieno lives in Kisumu.",
        "my friend atieno lives in kisumu.",
        "My Friend Atieno lives in kisumu.",
        "My friend atieno lives in Kisumu.",
      ],
      0,
      "The sentence starts with a capital. Atieno and Kisumu are names.",
    ),
    mc(
      "eng4-cap-5",
      "standard",
      "Look at the tiles. Which ending mark is needed?",
      ["a full stop", "a question mark", "no mark", "a comma"],
      0,
      "The tiles make a statement, so the sentence ends with a full stop.",
      sentenceSim(["Our", "teacher", "reads", "stories", "every", "Friday"], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "eng4-cap-6",
      "advanced",
      "Read the letter. Which sentence is written correctly?",
      [
        "On monday we went to mombasa. Did you see the sea?",
        "On Monday we went to Mombasa. Did you see the sea?",
        "On Monday we went to Mombasa. Did you see the sea.",
        "on Monday we went to Mombasa? Did you see the sea?",
      ],
      1,
      "Monday and Mombasa need capitals. A question ends with a question mark.",
      passage(
        "letter",
        [
          "Dear Achieng,",
          "On [Monday] we went to [Mombasa]. We swam in the sea.",
          "Your friend,",
          "Brian",
        ],
        { title: "A short letter" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Writing complete sentences                                      */
/* ------------------------------------------------------------------ */

const sentences = makeConcept({
  slug: "e4-complete-sentences",
  title: "Writing complete sentences",
  summary:
    "Write full sentences that say who or what and what happens, and put words in the right order.",
  lesson: {
    objectives: [
      "Say what a complete sentence is",
      "Tell a sentence from a group of words that is not complete",
      "Put words in order to make a sentence",
    ],
    explanation: [
      "A sentence is a group of words that makes complete sense. Every complete sentence has two parts. The first part tells who or what we are talking about, called the subject. The second part tells what the subject does or is, called the verb part. 'Wanjiru sings.' is a complete sentence.",
      "A group of words that does not make complete sense is not a sentence. 'The girl in the red dress' tells us who, but it does not say what she does. 'Runs very fast' tells us what happens, but not who. Both are incomplete.",
      "Words must be in the right order. In English we usually say who first, then the verb, then the rest. 'The boys play football' makes sense. 'Football play boys the' does not.",
      "To make your writing more interesting, add describing words and details about where, when and how: 'The tall boys play football on the field after school.' Always begin with a capital letter and end with the correct mark.",
    ],
    keyFacts: [
      {
        title: "Sentence",
        statement: "A group of words that makes complete sense.",
      },
      { title: "Two parts", statement: "Who or what, and what happens." },
      {
        title: "Word order",
        statement: "Put the subject first, then the verb.",
      },
      {
        title: "Start and end",
        statement:
          "Begin with a capital letter and end with a full stop or question mark.",
      },
    ],
    workedExample: {
      problem: "Is 'The girl in the red dress' a complete sentence?",
      diagram: sentenceCheck(false),
      steps: [
        "It tells us who: the girl in the red dress.",
        "It does not tell us what she does.",
        "Add a verb part: The girl in the red dress sings.",
      ],
      answer: "No. It needs a verb part: The girl in the red dress sings.",
    },
    commonMistakes: [
      "Writing only half a sentence, such as 'Because it was raining.'",
      "Putting the words in the wrong order",
      "Forgetting the verb, as in 'The boys on the field.'",
    ],
    realLifeLink:
      "When you answer a question in class or write a note, a complete sentence helps people understand exactly what you mean.",
    diagrams: [
      sentenceCheck(false),
      sentenceSim(["The", "boys", "play", "football", "after", "school."], {
        hint: "Start with who, then say what they do.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentence",
      statement:
        "A sentence is a group of words that gives a complete thought, with a subject and a verb part.",
    },
  ],
  questions: [
    mc(
      "eng4-sent-1",
      "foundation",
      "Which is a complete sentence?",
      [
        "The big black dog.",
        "Runs fast.",
        "Mama cooks ugali.",
        "In the kitchen.",
      ],
      2,
      "Mama is the subject and cooks tells what she does.",
    ),
    mc(
      "eng4-sent-2",
      "foundation",
      "Which group of words is NOT a sentence?",
      [
        "Juma reads a book.",
        "The girls in the choir.",
        "We went home.",
        "It is raining.",
      ],
      1,
      "It tells who but not what they do.",
    ),
    mc(
      "eng4-sent-3",
      "standard",
      "Look at the tiles. Which is the correct sentence?",
      [
        "Play the boys football after school.",
        "The boys play football after school.",
        "Football the boys after play school.",
        "After the play boys football school.",
      ],
      1,
      "Start with who (The boys), then the verb (play), then the rest.",
      sentenceSim(["The", "boys", "play", "football", "after", "school."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    tx(
      "eng4-sent-4",
      "standard",
      "Use the chart. Write the missing result for a group of words that tells who and what happens.",
      [
        "a complete sentence",
        "complete sentence",
        "A complete sentence",
        "sentence",
      ],
      "A complete sentence",
      "A group of words with who and what happens is a complete sentence.",
      sentenceCheck(true),
    ),
    mc(
      "eng4-sent-5",
      "standard",
      "Read the story. Which highlighted group of words is NOT a complete sentence?",
      [
        "Because it was late.",
        "The children ran home.",
        "Mama waited at the door.",
        "She smiled.",
      ],
      0,
      "Because it was late does not give a complete thought.",
      passage(
        "prose",
        [
          "[The children ran home.] [Because it was late.] [Mama waited at the door.] [She smiled.]",
        ],
        { title: "A late afternoon" },
      ),
    ),
    mc(
      "eng4-sent-6",
      "advanced",
      "Which choice changes 'The girl' into a complete sentence?",
      [
        "The girl in the red dress sings beautifully.",
        "The girl in the red dress.",
        "The girl in the red dress and her friend.",
        "The girl very beautiful red.",
      ],
      0,
      "Only the first choice has a subject and a verb part.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Picture composition                                             */
/* ------------------------------------------------------------------ */

const picture = makeConcept({
  slug: "e4-picture-composition",
  title: "Picture composition",
  summary:
    "Look at a picture, plan your ideas and write a short composition with a beginning, middle and end.",
  lesson: {
    objectives: [
      "Look at a picture and note who, where and what",
      "Plan a composition before writing",
      "Write a short composition in the correct order",
    ],
    explanation: [
      "A picture composition is a short piece of writing about a picture. First, look carefully. Ask yourself: Who is in the picture? Where are they? What are they doing? How do they feel? What may happen next?",
      "Next, make a plan. Write a few words for each part: the names of the people, the place, the actions and the feelings. A plan helps you write in the right order and not forget anything.",
      "Then write your composition. The beginning tells who and where. The middle tells what happens. The end tells how it finishes. Use the simple past tense for a story: 'The children sat under a tree. They read a book.' Use a title and use capital letters and full stops correctly.",
      "Finally, read your work. Check that every sentence makes sense and that your spelling is correct. A good composition is short, clear and interesting.",
    ],
    keyFacts: [
      {
        title: "Look first",
        statement: "Ask who, where, what and how they feel.",
      },
      { title: "Plan", statement: "Write a few key words before you begin." },
      { title: "Three parts", statement: "Beginning, middle and end." },
      {
        title: "Check",
        statement:
          "Read your work for capital letters, full stops and spelling.",
      },
    ],
    workedExample: {
      problem:
        "Write two sentences for the beginning of a composition about children reading under a tree.",
      diagram: img(
        LANG_IMG.readingTree,
        "Children reading under a tree",
        "Children reading under a tree.",
      ),
      steps: [
        "Who? Some children. Where? Under a big tree.",
        "Say who and where in simple past sentences.",
      ],
      answer:
        "One sunny afternoon, four children sat under a big tree. They had brought their favourite books.",
    },
    commonMistakes: [
      "Starting to write without looking at the picture carefully",
      "Writing only one or two sentences",
      "Mixing the past and present tense, for example 'The children sat and read' with 'They are happy'",
    ],
    realLifeLink:
      "Telling a story about a photo or a scene you saw helps you share what happened with your family and friends clearly.",
    diagrams: [
      compositionFlow(false),
      img(
        LANG_IMG.readingTree,
        "Children reading under a tree",
        "Look carefully. Who, where, what?",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Plan before writing",
      statement:
        "A good composition begins with careful looking and a short plan.",
    },
  ],
  questions: [
    mc(
      "eng4-pic-1",
      "foundation",
      "What should you do first when you get a picture composition?",
      [
        "Look carefully at the picture",
        "Write the end",
        "Copy a friend's work",
        "Draw a new picture",
      ],
      0,
      "You must look carefully first.",
    ),
    mc(
      "eng4-pic-2",
      "foundation",
      "Which part of a composition tells how it finishes?",
      ["the beginning", "the middle", "the end", "the title"],
      2,
      "The end tells how the story finishes.",
    ),
    mc(
      "eng4-pic-3",
      "standard",
      "Look at the picture. Which sentence would be best for the beginning of a composition?",
      [
        "One sunny afternoon, some children sat under a big tree.",
        "They finished the book and went home.",
        "The end.",
        "Tomorrow they will be tired.",
      ],
      0,
      "The beginning tells who, where and when.",
      img(LANG_IMG.readingTree, "Children reading under a tree"),
    ),
    mc(
      "eng4-pic-4",
      "standard",
      "The flow chart shows how to write a picture composition. What is the missing step?",
      ["Make a plan", "Close the book", "Draw a border", "Learn a poem"],
      0,
      "After looking, you make a plan.",
      compositionFlow(true),
    ),
    mc(
      "eng4-pic-5",
      "standard",
      "Which tense is best for telling a story about what happened?",
      ["the simple past", "the future", "only questions", "no verbs"],
      0,
      "We use the simple past to tell what happened.",
    ),
    tx(
      "eng4-pic-6",
      "advanced",
      "Look at the picture. Write one word for what the children are doing.",
      ["reading", "Reading", "sitting", "learning"],
      "reading",
      "The children are holding books and reading under a tree.",
      img(LANG_IMG.readingTree, "Children reading under a tree"),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Short messages and lists                                        */
/* ------------------------------------------------------------------ */

const messages = makeConcept({
  slug: "e4-messages-lists",
  title: "Short messages and lists",
  summary:
    "Write a short message with a date, greeting, message and ending, and make clear shopping and to-do lists.",
  lesson: {
    objectives: [
      "Write a short message with the correct parts",
      "Keep a message brief and clear",
      "Write a neat list",
    ],
    explanation: [
      "A short message is a quick note to tell someone something. It may be left at home, given to a teacher or sent on a phone. It should be short and clear so that the reader knows what to do.",
      "A message has four parts: the date, a greeting such as 'Dear Mama,', the message itself, and an ending with your name such as 'Your son, Brian'. In the message, say who, what, where and when. For example: 'I have gone to Faith's house to do homework. I will be back at five o'clock.'",
      "A list is a set of items written one under another. A shopping list can be: maize flour, sugar, milk, soap. A to-do list can be: wash the uniform, read chapter two, feed the chickens. Write one item on each line and use a small dash or a number at the start.",
      "In a list, items usually begin with a small letter unless they are names. Keep each item short. Check your spelling so that the person who reads it buys or does the right thing.",
    ],
    keyFacts: [
      { title: "Four parts", statement: "Date, greeting, message and ending." },
      { title: "Short and clear", statement: "Say who, what, where and when." },
      { title: "List", statement: "Write one item on each line." },
      { title: "Check", statement: "Make sure the spelling is right." },
    ],
    workedExample: {
      problem:
        "Mama is at the market. Write a short message to tell her you went to Faith's house.",
      diagram: listTable,
      steps: [
        "Write the date at the top.",
        "Greet Mama: Dear Mama,",
        "Write the message with where, why and when you will be back.",
        "End with your name.",
      ],
      answer:
        "Dear Mama, I have gone to Faith's house to do homework. I will be back at five o'clock. Your son, Brian.",
    },
    commonMistakes: [
      "Leaving out the name at the end so the reader does not know who wrote the message",
      "Writing a message that is too long or does not say when you will return",
      "Writing a list in one long sentence without separate lines",
    ],
    realLifeLink:
      "At home you may leave a note for your parents, write a shopping list for Mama or make a to-do list for homework.",
    diagrams: [
      listTable,
      img(
        LANG_IMG.market,
        "A busy Kenyan market with stalls of fruit and vegetables",
        "Shopping at the market often begins with a list.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Message layout",
      statement:
        "A short message has a date, greeting, message and ending with the writer's name.",
    },
  ],
  questions: [
    mc(
      "eng4-msg-1",
      "foundation",
      "Which greeting is correct for a message to Mama?",
      ["dear mama", "Dear Mama,", "dear Mama.", "DEAR mama"],
      1,
      "A greeting begins with a capital letter, names have capitals, and a comma follows.",
    ),
    mc(
      "eng4-msg-2",
      "foundation",
      "What should go at the end of a short message?",
      ["your name", "a recipe", "a map", "a poem"],
      0,
      "The reader needs to know who wrote it.",
    ),
    mc(
      "eng4-msg-3",
      "standard",
      "Use the table. Which part of a message comes first?",
      ["the date", "the ending", "the message", "the name"],
      0,
      "The date is written at the top.",
      listTable,
    ),
    tx(
      "eng4-msg-4",
      "standard",
      "Look at the table. Write the word that is missing from the greeting: ___ Mama,",
      ["Dear", "dear"],
      "Dear",
      "A message to Mama begins with Dear Mama.",
      table(
        ["Part", "Example"],
        [
          ["Greeting", "? Mama,"],
          ["Ending", "Your son, Brian"],
        ],
        "A short message",
      ),
    ),
    mc(
      "eng4-msg-5",
      "standard",
      "Read the shopping list. Which item is spelt wrongly?",
      ["suger", "milk", "soap", "maize flour"],
      0,
      "Sugar is spelt with ar at the end.",
      passage(
        "notice",
        ["Shopping list", "- maize flour", "- [suger]", "- milk", "- soap"],
        { title: "From the market" },
      ),
    ),
    mc(
      "eng4-msg-6",
      "advanced",
      "Which message is the best?",
      [
        "Dear Papa, I have gone to the library to read. I will be home at five o'clock. Your daughter, Atieno.",
        "I am out.",
        "Papa i have gone.",
        "Dear Papa I went somewhere and will come back sometime Atieno",
      ],
      0,
      "It has a greeting, says where and when, and ends with a name.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing4: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "mechanics-of-writing",
      title: "Mechanics of writing",
      description:
        "Capital letters, full stops, question marks and complete sentences.",
      concepts: [capitals, sentences],
    },
    {
      slug: "guided-writing",
      title: "Guided writing",
      description: "Picture composition, short messages and lists.",
      concepts: [picture, messages],
    },
  ],
};
