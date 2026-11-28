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

/* KICD Grade 6 English, strand: Writing.
 * Sub-strands: functional writing; creative writing. */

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
            s("Apply the rule to the writing task", reason, "M1"),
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

const instructionFlow = (missing: boolean) =>
  flow(
    "Writing good instructions",
    [
      [
        "Give the title and goal",
        "Say what is being made or done, for example 'How to make chapati'.",
        "check",
      ],
      [
        "List what is needed",
        "Write all the things and amounts needed before the steps begin.",
        "box",
      ],
      missing
        ? ["?"]
        : [
            "Number the steps in order",
            "Start each step with a command verb such as mix, add, heat or turn. Keep each step short.",
            "timer",
          ],
      [
        "Finish with the result",
        "Tell the reader what the finished work should look like or taste like.",
        "eye",
      ],
    ],
    { caption: "Follow these steps when you write instructions." },
  );

const recipePassage = passage(
  "notice",
  [
    "How to make mandazi",
    "You need: 2 cups of flour, half a cup of sugar, 1 egg, half a cup of milk, a little cooking oil.",
    "1. Mix the flour and sugar in a bowl.",
    "2. Add the egg and the milk and [knead] the dough.",
    "3. Roll the dough and cut it into triangles.",
    "4. Heat the oil and fry the pieces until they are golden brown.",
  ],
  { title: "A simple recipe" },
);

const diaryPassage = passage(
  "letter",
  [
    "Saturday, 12th July",
    "Dear Diary,",
    "Today I went to Lake Naivasha with my cousins. We watched hippos from a small boat. I felt so excited!",
    "On the way home I was tired, but I was very happy.",
    "Goodnight,",
    "Achieng",
  ],
  { title: "A diary entry" },
);

const senseTable = (missing: boolean) =>
  table(
    ["Sense", "Describing word examples", "Example"],
    [
      ["Sight", "bright, golden, tall", "The golden sun rose over the hills."],
      ["Sound", "loud, soft, buzzing", "The buzzing bees filled the air."],
      [
        "Smell",
        missing ? "?" : "sweet, smoky, fresh",
        "The smoky smell of roasting maize drifted by.",
      ],
      ["Taste", "salty, sour, sweet", "The mango tasted sweet and juicy."],
      [
        "Touch",
        "rough, smooth, cold",
        "The cold water felt smooth on my feet.",
      ],
    ],
    "Writing with the five senses",
  );

const dialogueTable = (missing: boolean) =>
  table(
    ["Rule", "Wrong", "Right"],
    [
      [
        "Put the spoken words inside quotation marks",
        "Wanjiru said I am hungry.",
        "Wanjiru said, \u201CI am hungry.\u201D",
      ],
      [
        "Start a new line for a new speaker",
        "\u201CHello,\u201D said Otieno. \u201CHi,\u201D said Mary.",
        "A new line for Mary",
      ],
      [
        "Put a comma before the opening quotation mark",
        "Mama said \u201CCome here.\u201D",
        missing ? "?" : "Mama said, \u201CCome here.\u201D",
      ],
      [
        "Begin the spoken words with a capital letter",
        "He asked, \u201Cwhere is my pen?\u201D",
        "He asked, \u201CWhere is my pen?\u201D",
      ],
    ],
    "Writing dialogue",
  );

/* ------------------------------------------------------------------ */
/* 1. Instructions and recipes                                        */
/* ------------------------------------------------------------------ */

const instructions = makeConcept({
  slug: "e6-instructions-recipes",
  title: "Writing instructions and recipes",
  summary:
    "Write clear, numbered steps with command verbs so that a reader can follow them.",
  lesson: {
    objectives: [
      "Write a list of things needed followed by numbered steps",
      "Use command verbs at the start of each step",
      "Use sequence words such as first, then and finally",
    ],
    explanation: [
      "Instructions tell the reader how to do or make something. A recipe is a set of instructions for cooking. Good instructions are short, clear and in the correct order.",
      "Begin with a title that tells the goal, such as 'How to make mandazi'. Then list the things needed with their amounts. After that, write the steps in numbered order.",
      "Each step begins with a command verb: mix, add, heat, stir, cut, fry. Use short sentences. Write one action in each step. Do not use words like 'I' or 'we'.",
      "You can also use sequence words to join the steps: first, next, then, after that and finally. End by saying what the finished work looks like. The flow chart shows the order to follow.",
    ],
    keyFacts: [
      { title: "Title", statement: "Starts with 'How to' and names the goal." },
      {
        title: "Things needed",
        statement: "A list with amounts, placed before the steps.",
      },
      {
        title: "Command verbs",
        statement: "Each step starts with a verb: mix, add, heat.",
      },
      {
        title: "Order",
        statement: "Number the steps or use first, next, then, finally.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite this as a good step: 'You should probably be putting the flour into a bowl.'",
      diagram: instructionFlow(false),
      steps: [
        "Remove extra words such as 'You should probably be'.",
        "Start with a command verb: put.",
      ],
      answer: "Put the flour into a bowl.",
    },
    commonMistakes: [
      "Writing the steps in the wrong order",
      "Leaving out the list of things needed",
      "Starting steps with 'I' or 'we' instead of a command verb",
    ],
    realLifeLink:
      "You follow instructions when you cook, play a game or use a new phone. You write them when you teach a friend how to do something.",
    diagrams: [instructionFlow(false), recipePassage],
  },
  principles: [
    {
      kind: "convention",
      title: "Instructions",
      statement:
        "Instructions use a goal, a list of things needed, and numbered steps that begin with command verbs.",
    },
  ],
  questions: [
    mc(
      "eng6-instr-1",
      "foundation",
      "Which word begins a good instruction step?",
      ["Mix", "I mixed", "They mixing", "Mixed yesterday"],
      0,
      "A step begins with a command verb.",
    ),
    mc(
      "eng6-instr-2",
      "foundation",
      "Where does the list of things needed go?",
      [
        "Before the steps",
        "After the steps",
        "In the middle of the steps",
        "It is not needed",
      ],
      0,
      "The reader needs to know the items before starting.",
    ),
    mc(
      "eng6-instr-3",
      "standard",
      "The flow chart shows how to write instructions. What is the missing step?",
      [
        "Number the steps in order",
        "Add a long story",
        "Write the end first",
        "Draw a picture only",
      ],
      0,
      "After the list of items, the steps are numbered in order.",
      instructionFlow(true),
    ),
    mc(
      "eng6-instr-4",
      "standard",
      "Read the recipe. What should you do just after you knead the dough?",
      [
        "Roll it and cut it into triangles",
        "Fry the pieces",
        "Add the egg",
        "Mix the flour and sugar",
      ],
      0,
      "Step 3 comes after kneading in step 2.",
      recipePassage,
    ),
    tx(
      "eng6-instr-5",
      "standard",
      "Write the sequence word that means 'at the very end': Finally, or ___?",
      ["lastly", "Lastly"],
      "lastly",
      "Lastly and finally both show the last step.",
    ),
    mc(
      "eng6-instr-6",
      "advanced",
      "Which set of steps is in the correct order for making tea?",
      [
        "Boil the water. Add the tea leaves. Pour in the milk. Serve.",
        "Serve. Pour in the milk. Add the tea leaves. Boil the water.",
        "Add the tea leaves. Serve. Boil the water. Pour in the milk.",
        "Pour in the milk. Boil the water. Serve. Add the tea leaves.",
      ],
      0,
      "Tea is made by boiling water first, then adding leaves and milk, and serving last.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Diary entries                                                   */
/* ------------------------------------------------------------------ */

const diary = makeConcept({
  slug: "e6-diary",
  title: "Diary entries",
  summary:
    "Write about your day in the first person with the date, feelings and past tense.",
  lesson: {
    objectives: [
      "Set out a diary entry with the date and greeting",
      "Write in the first person and mostly in the past tense",
      "Include feelings as well as events",
    ],
    explanation: [
      "A diary is a private record of what happened to you and how you felt. You write it in the first person, using I, me and my. A diary entry is not a letter to another person.",
      "Begin with the day and date at the top. Many people then write 'Dear Diary'. End with a short closing, such as 'Goodnight', and your name or initial.",
      "Write about things that already happened, so use the past tense: 'We watched hippos.' You may use the present tense to say how you feel now: 'I am tired.'",
      "A good entry tells what happened and how you felt. Use feeling words like excited, nervous, proud and sad. Put events in order, and finish with a thought about the day.",
    ],
    keyFacts: [
      { title: "Date", statement: "Write the day and date at the top." },
      { title: "First person", statement: "Use I, me and my." },
      { title: "Tense", statement: "Mostly the past tense for events." },
      {
        title: "Feelings",
        statement: "Say how you felt as well as what happened.",
      },
    ],
    workedExample: {
      problem:
        "Which part of this diary entry shows feeling? 'We went to the river. I felt nervous.'",
      diagram: diaryPassage,
      steps: [
        "'We went to the river' tells an event.",
        "'I felt nervous' tells a feeling.",
      ],
      answer: "I felt nervous.",
    },
    commonMistakes: [
      "Writing in the third person: 'She went to the market' instead of 'I went to the market'",
      "Leaving out the date",
      "Listing events without any feelings",
    ],
    realLifeLink:
      "Writing a diary helps you remember special days like a school trip, a birthday or a visit to your grandmother.",
    diagrams: [diaryPassage],
  },
  principles: [
    {
      kind: "convention",
      title: "Diary",
      statement:
        "A diary entry has a date, is written in the first person, and records events and feelings.",
    },
  ],
  questions: [
    mc(
      "eng6-dia-1",
      "foundation",
      "Which word shows that a diary is written in the first person?",
      ["I", "He", "They", "She"],
      0,
      "A diary uses I, me and my.",
    ),
    mc(
      "eng6-dia-2",
      "foundation",
      "What goes at the top of a diary entry?",
      ["The date", "The ending", "A recipe", "A map"],
      0,
      "A diary entry starts with the day and date.",
    ),
    mc(
      "eng6-dia-3",
      "standard",
      "Read the diary entry. Which sentence tells how Achieng felt?",
      [
        "I felt so excited!",
        "We watched hippos.",
        "I went to Lake Naivasha.",
        "On the way home I was in a boat.",
      ],
      0,
      "Excited is a feeling word.",
      diaryPassage,
    ),
    tx(
      "eng6-dia-4",
      "standard",
      "Write a feeling word from the diary entry that describes how Achieng felt at the end of the day (starts with h).",
      ["happy", "Happy"],
      "happy",
      "She says she was very happy.",
    ),
    mc(
      "eng6-dia-5",
      "standard",
      "Which sentence is best for a diary entry?",
      [
        "Today I played football and scored a goal. I felt proud.",
        "Mary plays football and she scores goals.",
        "Football is a game with a ball.",
        "You must play football.",
      ],
      0,
      "It uses I, the past tense, and a feeling.",
    ),
    mc(
      "eng6-dia-6",
      "advanced",
      "The tiles make a diary sentence. Which order is correct?",
      [
        "Today I visited my grandmother in Kakamega.",
        "I today visited my grandmother in Kakamega.",
        "Visited today I in my grandmother Kakamega.",
        "My grandmother today I visited in Kakamega.",
      ],
      0,
      "The sentence names the time first, then the first-person subject, the past-tense verb and the place.",
      sentenceSim(
        ["Today", "I", "visited", "my", "grandmother", "in", "Kakamega."],
        { interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Descriptive writing                                             */
/* ------------------------------------------------------------------ */

const descriptive = makeConcept({
  slug: "e6-descriptive",
  title: "Descriptive writing using the senses",
  summary:
    "Describe a place or event using sight, sound, smell, taste and touch.",
  lesson: {
    objectives: [
      "Name the five senses used in description",
      "Choose strong describing words for each sense",
      "Write a short description that helps the reader to picture a scene",
    ],
    explanation: [
      "Descriptive writing paints a picture with words. The reader should be able to see, hear, smell, taste and feel what you describe. We use the five senses: sight, sound, smell, taste and touch.",
      "Choose exact describing words. Instead of 'nice', say golden, fresh or smooth. Instead of 'big', say enormous or towering. Strong verbs help too: the bees buzzed, the water splashed.",
      "Use comparisons to make the picture clearer. 'The sun was as bright as a coin.' Add details of place and time. Think of a Kenyan market in the morning with its colours, noises and smells.",
      "Do not use too many words in one sentence. Pick two or three senses and write clear sentences. Look at the picture and the table for ideas.",
    ],
    keyFacts: [
      {
        title: "Five senses",
        statement: "Sight, sound, smell, taste and touch.",
      },
      {
        title: "Exact words",
        statement: "Use golden, fresh and smooth instead of nice.",
      },
      {
        title: "Strong verbs",
        statement: "Buzzed, splashed and rustled paint a picture.",
      },
      {
        title: "Picture",
        statement: "The reader should be able to imagine the scene.",
      },
    ],
    workedExample: {
      problem:
        "Which sense is used in: 'The smoky smell of roasting maize drifted past.'?",
      diagram: senseTable(false),
      steps: [
        "The sentence talks about a smell.",
        "Smell is one of the five senses.",
      ],
      answer: "smell",
    },
    commonMistakes: [
      "Using dull words like nice, good and big all the time",
      "Describing only what you can see",
      "Writing a list of describing words instead of full sentences",
    ],
    realLifeLink:
      "When you tell a friend about a trip to the coast or a busy market, you use the senses to help them imagine it.",
    diagrams: [
      senseTable(false),
      img(
        LANG_IMG.market,
        "A busy Kenyan market with colourful fruit and vegetables",
        "What can you see, hear and smell here?",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Show, do not tell",
      statement:
        "Use the senses and exact words to show a scene instead of saying it is nice.",
    },
  ],
  questions: [
    mc(
      "eng6-desc-1",
      "foundation",
      "Which sense does 'The soup tasted salty' use?",
      ["Taste", "Sight", "Sound", "Touch"],
      0,
      "Salty describes taste.",
    ),
    mc(
      "eng6-desc-2",
      "foundation",
      "Which word is a stronger choice than 'nice' for a ripe mango?",
      ["juicy", "good", "big", "okay"],
      0,
      "Juicy is exact and helps the reader imagine the mango.",
    ),
    mc(
      "eng6-desc-3",
      "standard",
      "Use the table. What describing words belong in the missing box for smell?",
      [
        "sweet, smoky, fresh",
        "loud, soft, buzzing",
        "rough, smooth, cold",
        "bright, golden, tall",
      ],
      0,
      "Sweet, smoky and fresh describe smells.",
      senseTable(true),
    ),
    mc(
      "eng6-desc-4",
      "standard",
      "Read the passage. Which sense is used in the highlighted words?",
      ["Sound", "Taste", "Touch", "Smell"],
      0,
      "Buzzing and chirping are sounds.",
      passage(
        "prose",
        [
          "Early in the morning the garden woke up. Bees were [buzzing] around the flowers and birds were [chirping] in the tall trees.",
          "The cool air smelled of wet soil.",
        ],
        { title: "Morning in the garden" },
      ),
    ),
    tx(
      "eng6-desc-5",
      "standard",
      "Write the sense used in: The cold water felt smooth on my feet.",
      ["touch", "Touch", "feel"],
      "touch",
      "Cold and smooth describe how things feel.",
    ),
    mc(
      "eng6-desc-6",
      "advanced",
      "Which sentence is the best descriptive sentence?",
      [
        "The golden sun rose slowly over the green hills as cocks crowed in the distance.",
        "The sun came up and it was nice.",
        "There was a sun and hills.",
        "It was a good morning with good things.",
      ],
      0,
      "It uses exact describing words and more than one sense: sight and sound.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Stories with dialogue                                           */
/* ------------------------------------------------------------------ */

const narrative = makeConcept({
  slug: "e6-narrative-dialogue",
  title: "Stories with dialogue",
  summary:
    "Add speech to a story using quotation marks, new lines for each speaker and correct punctuation.",
  lesson: {
    objectives: [
      "Write spoken words inside quotation marks",
      "Start a new line for each new speaker",
      "Use speech verbs such as said, asked and shouted",
    ],
    explanation: [
      "Dialogue is the words that characters say to each other. It makes a story lively and shows what the characters are like. We write the exact spoken words inside quotation marks.",
      "Put a comma or a question mark before the closing quotation mark if the speech ends a sentence. 'Mama said, \u201CCome here.\u201D' The first word of the speech begins with a capital letter.",
      "When a new person speaks, start a new line. This helps the reader to know who is talking. You can use speech verbs such as said, asked, replied, shouted and whispered instead of using said every time.",
      "Remember the shape of a story: a beginning, a middle and an end. Use the dialogue to move the story forward and to show feelings. Read the passage to see how it works.",
    ],
    keyFacts: [
      {
        title: "Quotation marks",
        statement: "Put the spoken words inside them.",
      },
      {
        title: "New speaker",
        statement: "Start a new line each time a new person speaks.",
      },
      {
        title: "Capital letter",
        statement: "The first spoken word begins with a capital letter.",
      },
      {
        title: "Speech verbs",
        statement: "said, asked, replied, shouted, whispered",
      },
    ],
    workedExample: {
      problem: "Punctuate: Wanjiru said I am hungry",
      diagram: dialogueTable(false),
      steps: [
        "Put a comma after 'said'.",
        "Put the spoken words in quotation marks, with a capital letter and a full stop inside.",
      ],
      answer: "Wanjiru said, \u201CI am hungry.\u201D",
    },
    commonMistakes: [
      "Forgetting the quotation marks",
      "Putting two speakers on the same line",
      "Starting the spoken words with a small letter",
    ],
    realLifeLink:
      "Stories you read in books, comics and newspapers use dialogue to show how people talk.",
    diagrams: [
      dialogueTable(false),
      passage(
        "prose",
        [
          "\u201CWhere are you going?\u201D asked Baraka.",
          "\u201CTo the river,\u201D replied Atieno. \u201CMama needs water.\u201D",
          "\u201CI will come with you,\u201D said Baraka.",
        ],
        { title: "On the path" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Dialogue",
      statement:
        "Write spoken words in quotation marks and start a new line for each new speaker.",
    },
  ],
  questions: [
    mc(
      "eng6-dial-1",
      "foundation",
      "What do we put around spoken words?",
      ["Quotation marks", "Brackets", "Hyphens", "Capital letters only"],
      0,
      "Spoken words are put inside quotation marks.",
    ),
    mc(
      "eng6-dial-2",
      "foundation",
      "Which speech verb means to speak very softly?",
      ["whispered", "shouted", "walked", "laughed"],
      0,
      "Whispered means speaking softly.",
    ),
    mc(
      "eng6-dial-3",
      "standard",
      "Use the table. What goes in the missing box for the right way to write: Mama said come here?",
      [
        "Mama said, \u201CCome here.\u201D",
        "Mama said \u201Ccome here.\u201D",
        "Mama said, come here.",
        "\u201CMama said come here\u201D",
      ],
      0,
      "A comma comes before the quotation mark and the spoken words begin with a capital letter.",
      dialogueTable(true),
    ),
    mc(
      "eng6-dial-4",
      "standard",
      "Read the story. How many speakers are there?",
      ["Two", "One", "Three", "Four"],
      0,
      "Baraka and Atieno are speaking, and each has a separate line.",
      passage(
        "prose",
        [
          "\u201CWhere are you going?\u201D asked Baraka.",
          "\u201CTo the river,\u201D replied Atieno. \u201CMama needs water.\u201D",
          "\u201CI will come with you,\u201D said Baraka.",
        ],
        { title: "On the path" },
      ),
    ),
    tx(
      "eng6-dial-5",
      "standard",
      "Write the speech verb used when Atieno answers Baraka's question.",
      ["replied", "Replied"],
      "replied",
      "Atieno replied to Baraka's question.",
    ),
    mc(
      "eng6-dial-6",
      "advanced",
      "Which sentence is punctuated correctly?",
      [
        "\u201CWhere is my pen?\u201D asked Otieno.",
        "\u201Cwhere is my pen\u201D asked Otieno.",
        "Where is my pen? asked Otieno.",
        "\u201CWhere is my pen.\u201D asked Otieno.",
      ],
      0,
      "The speech begins with a capital letter and ends with a question mark inside the quotation marks.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing6: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "functional-writing",
      title: "Functional writing",
      description: "Writing instructions and recipes, and diary entries.",
      concepts: [instructions, diary],
    },
    {
      slug: "creative-writing",
      title: "Creative writing",
      description:
        "Descriptive writing using the senses, and stories with dialogue.",
      concepts: [descriptive, narrative],
    },
  ],
};
