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

/* KICD Grade 7 English, strand: Writing.
 * Sub-strands: mechanics of writing; composition and functional writing. */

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
            s("Apply the rule to each option", reason, "M1"),
            s(
              options[correct],
              "This is the only option that follows the rule.",
              "A1",
            ),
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

const punctuationTable = (missing: boolean) =>
  table(
    ["Mark", "Use", "Example"],
    [
      ["Full stop .", "Ends a statement", "We went to Kisumu."],
      ["Question mark ?", "Ends a question", "Where is the key?"],
      ["Exclamation mark !", "Shows strong feeling", "Watch out!"],
      [
        "Comma ,",
        "Separates items in a list or clauses",
        "I bought maize, beans, rice and sugar.",
      ],
      [
        "Apostrophe '",
        missing ? "?" : "Shows belonging or a missing letter",
        "Wanjiru's bag; don't",
      ],
      [
        "Speech marks “ ”",
        "Show the exact words spoken",
        "“Come here,” said Mama.",
      ],
    ],
    "Punctuation marks and their uses",
  );

const capitalsTable = table(
  ["Use a capital letter for...", "Example"],
  [
    ["The first word of a sentence", "The bus arrived late."],
    ["The pronoun I", "Yesterday I visited my aunt."],
    ["Names of people and places", "Otieno lives in Kisumu."],
    ["Days, months and holidays", "Monday, December, Madaraka Day"],
    [
      "Titles of books and the first word of speech",
      "Mama said, “Come and eat.”",
    ],
  ],
  "When to use capital letters",
);

const spellingTable = (missing: boolean) =>
  table(
    ["Rule", "Example"],
    [
      ["i before e, except after c", "believe, receive"],
      ["Drop the silent e before -ing", "make → making"],
      ["Change y to i before -es or -ed after a consonant", "carry → carried"],
      [
        "Double the last consonant (one short vowel + one consonant)",
        "run → running",
      ],
      [
        "Add -s to most plurals; -es after s, x, ch, sh",
        missing ? "?" : "box → boxes",
      ],
    ],
    "Spelling rules",
  );

const paragraphFlow = (missing: boolean) =>
  flow(
    "Building a paragraph",
    [
      [
        "Topic sentence",
        "Begin with one sentence that states the main idea of the paragraph.",
        "bulb",
      ],
      missing
        ? ["?"]
        : [
            "Supporting sentences",
            "Add sentences with details, examples or reasons that explain the main idea.",
            "layers",
          ],
      [
        "Concluding sentence",
        "End with a sentence that sums up the idea or leads to the next paragraph.",
        "check",
      ],
    ],
    { caption: "Every sentence in a paragraph must be about the same idea." },
  );

const letterParts = (missing: boolean) =>
  flow(
    "Parts of a friendly letter",
    [
      [
        "Writer's address and date",
        "Write your address on the top right, with the date underneath.",
        "house",
      ],
      [
        "Greeting",
        "Begin with Dear and the name of the person, followed by a comma: Dear Achieng,",
        "heart",
      ],
      [
        "Body",
        "Write the news in paragraphs. Start with a warm opening such as 'I hope you are well'.",
        "layers",
      ],
      missing
        ? ["?"]
        : [
            "Closing",
            "End with a friendly phrase such as 'Yours,' or 'With love,'.",
            "check",
          ],
      ["Signature", "Write your first name under the closing.", "hand"],
    ],
    { caption: "A friendly letter follows these parts in order." },
  );

const friendlyLetter = passage(
  "letter",
  [
    "Box 214\nKitale\n12th March 2026",
    "Dear Achieng,",
    "I hope you are well. I am writing to thank you for the lovely time I had at your home during the holiday. The ride on your father's tractor was the best part!",
    "Back at school, we have started preparing for the Science Congress. Our class is making a model of a solar cooker. Please write and tell me about your new school.",
    "Greet your parents for me.",
    "Yours,",
    "Faith",
  ],
  { title: "A friendly letter" },
);

const narrativeFlow = (missing: boolean) =>
  flow(
    "The plot of a story",
    [
      [
        "Opening",
        "Introduce the characters and the setting: who, where and when.",
        "people",
      ],
      [
        "Rising action",
        "A problem appears and events build up tension.",
        "warning",
      ],
      missing
        ? ["?"]
        : [
            "Climax",
            "The most exciting moment, when the problem is faced.",
            "zap",
          ],
      [
        "Falling action",
        "The problem is solved and events calm down.",
        "check",
      ],
      [
        "Ending",
        "Show what happens in the end and what the character has learnt.",
        "heart",
      ],
    ],
    { caption: "Most good stories follow this shape." },
  );

const noticeExample = passage(
  "notice",
  [
    "ST. LUKE'S PRIMARY SCHOOL",
    "PARENTS' MEETING",
    "All parents of Grade 7 pupils are invited to a meeting.",
    "Date: Friday, 20th March 2026",
    "Time: 10:00 a.m.",
    "Venue: School hall",
    "Agenda: Examination results and the school trip",
    "Signed: Mrs J. Njeri, Head Teacher",
  ],
  { title: "A notice" },
);

const noticeParts = (missing: boolean) =>
  table(
    ["Part of a notice", "What it shows"],
    [
      ["Name of the organisation", "Who is giving the notice"],
      ["Heading", "What the notice is about, in capital letters"],
      ["Date, time and venue", "When and where the event takes place"],
      [
        "Details",
        missing
          ? "?"
          : "The reason for the event and what people should bring or do",
      ],
      ["Name and title of the writer", "Who signed it"],
    ],
    "The parts of a notice",
  );

/* ------------------------------------------------------------------ */
/* 1. Punctuation and capital letters                                 */
/* ------------------------------------------------------------------ */

const punctuation = makeConcept({
  slug: "e7-punctuation-capitals",
  title: "Punctuation and capital letters",
  summary:
    "Use full stops, commas, question marks, apostrophes, speech marks and capital letters correctly.",
  lesson: {
    objectives: [
      "Use capital letters correctly",
      "Use full stops, question marks, commas and exclamation marks",
      "Use apostrophes and speech marks correctly",
    ],
    explanation: [
      "Capital letters mark the start of a sentence, the pronoun I, and the names of people, places, days, months and holidays. Compare 'my friend wanjiru lives in nakuru' with 'My friend Wanjiru lives in Nakuru.' The second sentence is easy to read because capital letters show where the names are.",
      "End marks tell the reader what kind of sentence they have read. A full stop ends a statement, a question mark ends a question, and an exclamation mark shows surprise, fear or excitement. A comma separates items in a list and breaks up longer sentences: 'At the market I bought tomatoes, onions, kale and fish.'",
      "An apostrophe has two jobs. It shows belonging, as in Wanjiru's bag (one owner) and the girls' bags (more than one owner). It also shows missing letters in contractions, as in don't (do not) and it's (it is). Remember that its (belonging to it) has no apostrophe.",
      "Speech marks (inverted commas) wrap around the exact words that a person says. Put a comma before the opening speech mark when the speaker comes first, and a comma, question mark or exclamation mark inside the closing mark when the speech comes first: “Come here,” said Mama. Mama said, “Come here.”",
    ],
    keyFacts: [
      {
        title: "Capital letters",
        statement: "Sentence starts, I, names, days, months.",
      },
      {
        title: "End marks",
        statement: "Full stop (.), question mark (?), exclamation mark (!).",
      },
      {
        title: "Apostrophe",
        statement: "Shows belonging (Faith's pen) or missing letters (don't).",
      },
      { title: "Speech marks", statement: "Go around the exact words spoken." },
    ],
    workedExample: {
      problem: "Punctuate: where is my pen asked otieno",
      diagram: punctuationTable(false),
      steps: [
        "Start the sentence and the name with capital letters.",
        "Put speech marks around the words spoken, and a question mark after 'pen'.",
        "Put a comma after the speech mark in the right place.",
      ],
      answer: "“Where is my pen?” asked Otieno.",
    },
    commonMistakes: [
      "Writing 'its' with an apostrophe when it means 'belonging to it'",
      "Using a comma where a full stop is needed (a comma splice)",
      "Forgetting capital letters for days, months and names of places",
    ],
    realLifeLink:
      "A text message such as 'Lets eat grandma' can mean something very different from 'Let's eat, Grandma.' Punctuation changes meaning.",
    diagrams: [punctuationTable(false), capitalsTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Capital letters",
      statement:
        "Begin sentences, the pronoun I, and the names of people, places, days and months with capital letters.",
    },
    {
      kind: "convention",
      title: "Apostrophe",
      statement: "An apostrophe shows possession or missing letters.",
    },
  ],
  questions: [
    mc(
      "eng7-punc-1",
      "foundation",
      "Which mark ends a question?",
      ["?", ".", "!", ","],
      0,
      "A question mark ends a question.",
    ),
    mc(
      "eng7-punc-2",
      "foundation",
      "Which sentence has the correct capital letters?",
      [
        "On Monday, Achieng travelled to Mombasa.",
        "on monday, achieng travelled to mombasa.",
        "On monday, Achieng travelled to mombasa.",
        "On Monday, achieng travelled to Mombasa.",
      ],
      0,
      "The first word, the day and the names of the person and place all need capitals.",
    ),
    mc(
      "eng7-punc-3",
      "standard",
      "Use the table. What goes in the missing box for the apostrophe?",
      [
        "Shows belonging or a missing letter",
        "Ends a question",
        "Separates items in a list",
        "Shows strong feeling",
      ],
      0,
      "An apostrophe shows possession or a missing letter.",
      punctuationTable(true),
    ),
    mc(
      "eng7-punc-4",
      "standard",
      "Which punctuation is correct for this speech?",
      [
        "Mama said, “Come and eat.”",
        "Mama said “come and eat”.",
        "Mama said, Come and eat.",
        "“Mama said, come and eat.”",
      ],
      0,
      "A comma comes before the opening speech mark and the full stop is inside the closing mark.",
    ),
    mc(
      "eng7-punc-5",
      "standard",
      "Which sentence uses the apostrophe correctly?",
      [
        "The girls' bags were wet.",
        "The girls bags' were wet.",
        "The girls bag's were wet.",
        "The girls's bags were wet.",
      ],
      0,
      "The apostrophe goes after the plural 's' when many girls own the bags.",
    ),
    mc(
      "eng7-punc-6",
      "advanced",
      "Read the letter extract. Which pair of corrections is needed?",
      [
        "Add a comma after “Dear Achieng” and add an apostrophe in “fathers”",
        "Remove the comma after “Dear Achieng” and remove the full stop",
        "Change “Yours” to “yours” and add speech marks",
        "No corrections are needed",
      ],
      0,
      "The greeting needs a comma, and 'your father's tractor' needs an apostrophe to show belonging.",
      passage(
        "letter",
        [
          "Box 214\nKitale\n12th March 2026",
          "Dear Achieng",
          "I loved the ride on your fathers tractor.",
          "Yours,",
          "Faith",
        ],
        { title: "A letter with mistakes" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Spelling and paragraph writing                                  */
/* ------------------------------------------------------------------ */

const spellingParagraph = makeConcept({
  slug: "e7-spelling-paragraphs",
  title: "Spelling and paragraph writing",
  summary:
    "Spell common words correctly with rules, and write a paragraph with a topic sentence and supporting details.",
  lesson: {
    objectives: [
      "Apply common spelling rules",
      "Write a topic sentence and supporting sentences",
      "Link sentences so that a paragraph is clear",
    ],
    explanation: [
      "Good spelling helps readers understand you. English spelling has patterns that can be learnt. Remember 'i before e, except after c': believe, receive. When we add -ing to a word that ends in silent e, we drop the e: make, making. When a word ends in a consonant plus y, we change the y to i before -ed or -es: carry, carried; baby, babies. When a short word has one short vowel followed by one consonant, we double the last consonant before -ing or -ed: run, running; stop, stopped.",
      "A paragraph is a group of sentences about one main idea. It begins on a new line and usually has a topic sentence, supporting sentences and a concluding sentence. The topic sentence tells the reader what the paragraph is about. For example: 'Our school garden helps us in many ways.'",
      "Supporting sentences give details, reasons or examples: 'We grow sukuma wiki for the school kitchen. We also learn how to plant and care for crops.' The concluding sentence sums up or links to the next idea: 'That is why every pupil should love the garden.'",
      "Use linking words such as first, next, also, however and finally to join your sentences. Read your work again to check for spelling mistakes before you hand it in.",
    ],
    keyFacts: [
      { title: "i before e", statement: "Except after c: believe, receive." },
      {
        title: "Topic sentence",
        statement: "States the main idea of the paragraph.",
      },
      {
        title: "Supporting sentences",
        statement: "Give examples and details.",
      },
      {
        title: "Stay on one idea",
        statement:
          "Every sentence in a paragraph must relate to the topic sentence.",
      },
    ],
    workedExample: {
      problem:
        "Which sentence is the topic sentence? (a) Dust makes us cough. (b) Dust is a problem in our classroom. (c) We sweep every morning.",
      diagram: paragraphFlow(false),
      steps: [
        "The topic sentence states the main idea in general terms.",
        "Sentence (a) and (c) are details; sentence (b) names the main idea.",
      ],
      answer: "(b) Dust is a problem in our classroom.",
    },
    commonMistakes: [
      "Writing 'recieve' instead of 'receive'",
      "Mixing several different ideas in one paragraph",
      "Forgetting to begin a new paragraph for a new idea",
    ],
    realLifeLink:
      "Essays, school reports and even a good message to the head teacher are written in clear paragraphs.",
    diagrams: [spellingTable(false), paragraphFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Paragraph",
      statement:
        "A paragraph is a group of sentences about one main idea, beginning with a topic sentence.",
    },
    {
      kind: "convention",
      title: "Spelling",
      statement:
        "Many spellings follow rules, for example i before e except after c.",
    },
  ],
  questions: [
    mc(
      "eng7-spell-1",
      "foundation",
      "Which word is spelt correctly?",
      ["receive", "recieve", "receve", "receeve"],
      0,
      "'i before e, except after c' gives receive.",
    ),
    tx(
      "eng7-spell-2",
      "foundation",
      "Write the correct spelling of 'makeing'.",
      ["making", "Making"],
      "making",
      "Drop the silent e before -ing.",
    ),
    mc(
      "eng7-spell-3",
      "standard",
      "Use the table of spelling rules. Which is the correct plural of 'box'?",
      ["boxes", "boxs", "boxies", "boxen"],
      0,
      "Words ending in x take -es in the plural.",
      spellingTable(true),
    ),
    mc(
      "eng7-spell-4",
      "standard",
      "Use the flow chart. What is the missing part of a paragraph?",
      ["Supporting sentences", "A title", "A signature", "The date"],
      0,
      "Between the topic sentence and the conclusion come the supporting sentences with details.",
      paragraphFlow(true),
    ),
    mc(
      "eng7-spell-5",
      "standard",
      "Read the paragraph. Which sentence does NOT belong because it is about a different idea?",
      [
        "My brother plays football on Saturdays.",
        "Our school garden helps us in many ways.",
        "We grow sukuma wiki for the school kitchen.",
        "We also learn how to care for crops.",
      ],
      0,
      "Every sentence in the paragraph should be about the school garden.",
      passage(
        "prose",
        [
          "Our school garden helps us in many ways. We grow sukuma wiki for the school kitchen. My brother plays football on Saturdays. We also learn how to plant and care for crops. That is why every pupil should love the garden.",
        ],
        { title: "The school garden" },
      ),
    ),
    mc(
      "eng7-spell-6",
      "advanced",
      "The words are jumbled. Which is the best topic sentence for a paragraph about reading?",
      [
        "Reading is a habit that helps pupils to learn.",
        "Reading helps pupils learn is a habit that.",
        "Pupils to learn reading helps habit a.",
        "Is a habit reading helps that to pupils learn.",
      ],
      0,
      "Only the first option is a complete, correct sentence stating a main idea.",
      sentenceSim(
        [
          "Reading",
          "is",
          "a",
          "habit",
          "that",
          "helps",
          "pupils",
          "to",
          "learn.",
        ],
        { interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. The friendly letter                                             */
/* ------------------------------------------------------------------ */

const letter = makeConcept({
  slug: "e7-friendly-letter",
  title: "The friendly letter",
  summary:
    "Write a friendly letter to a relative or friend with the right layout, tone and ending.",
  lesson: {
    objectives: [
      "Name the parts of a friendly letter and put them in order",
      "Use a warm, informal tone",
      "Write a short letter with a clear purpose",
    ],
    explanation: [
      "A friendly letter is a letter to someone you know well, such as a friend, a cousin or a grandparent. Its tone is warm and informal. You may use short forms such as I'm and don't, and you may share news, say thank you, or ask questions.",
      "A friendly letter has a fixed layout. At the top right you write your own address and the date. The greeting comes next on the left: 'Dear Achieng,' with a comma. The body is written in paragraphs. The opening paragraph asks about the other person ('I hope you are well'). The middle gives your news. The last paragraph ends politely, for example with a greeting to the family. Then you write a closing such as 'Yours,' followed by your signature, which is your first name.",
      "Do not include the receiver's address in a friendly letter; it goes on the envelope. Use a new paragraph for each idea and check your spelling and punctuation. Give the date in full, for example 12th March 2026.",
      "Use the flow chart to remember the order of the parts, and study the sample letter carefully to see how each part is used.",
    ],
    keyFacts: [
      {
        title: "Layout",
        statement:
          "Writer's address and date, greeting, body, closing, signature.",
      },
      { title: "Greeting", statement: "Dear + name + comma." },
      {
        title: "Tone",
        statement: "Warm and informal, as if speaking to the person.",
      },
      {
        title: "Closing",
        statement:
          "Yours, / With love, / Your friend, followed by your first name.",
      },
    ],
    workedExample: {
      problem:
        "Write the correct opening of a friendly letter from Faith in Kitale to Achieng.",
      diagram: friendlyLetter,
      steps: [
        "Put Faith's address and the date at the top right.",
        "Write the greeting on the next line at the left, followed by a comma.",
        "Begin the body with a warm sentence about the receiver's health.",
      ],
      answer:
        "Box 214, Kitale, 12th March 2026. Dear Achieng, I hope you are well.",
    },
    commonMistakes: [
      "Writing the receiver's address as well as your own",
      "Forgetting the comma after the greeting",
      "Using a formal closing, such as 'Yours faithfully', in a letter to a friend",
    ],
    realLifeLink:
      "Even though we send messages by phone, a handwritten friendly letter to a grandparent shows care and is a good way to practise writing.",
    diagrams: [letterParts(false), friendlyLetter],
  },
  principles: [
    {
      kind: "convention",
      title: "Friendly letter layout",
      statement:
        "A friendly letter has the writer's address and date, a greeting, a body in paragraphs, a closing and a signature.",
    },
  ],
  questions: [
    mc(
      "eng7-let-1",
      "foundation",
      "Which greeting is correct for a friendly letter to a friend called Achieng?",
      [
        "Dear Achieng,",
        "Dear Sir,",
        "To Whom It May Concern",
        "Hello Achieng.",
      ],
      0,
      "A friendly letter begins with Dear and the person's name, followed by a comma.",
    ),
    mc(
      "eng7-let-2",
      "foundation",
      "Which closing is suitable for a friendly letter?",
      [
        "Yours,",
        "Yours faithfully,",
        "Yours sincerely, Sir/Madam",
        "Respectfully,",
      ],
      0,
      "Yours, is a warm, informal closing.",
    ),
    mc(
      "eng7-let-3",
      "standard",
      "Use the flow chart. What is the missing part of a friendly letter?",
      ["Closing", "Receiver's address", "Reference number", "Subject line"],
      0,
      "The closing comes after the body and before the signature.",
      letterParts(true),
    ),
    mc(
      "eng7-let-4",
      "standard",
      "Read the letter. What is the main purpose of the first paragraph?",
      [
        "To thank the receiver and greet them",
        "To ask for money",
        "To complain",
        "To invite them to a wedding",
      ],
      0,
      "Faith greets Achieng and thanks her for the lovely holiday.",
      friendlyLetter,
    ),
    mc(
      "eng7-let-5",
      "standard",
      "In the letter, where does the date appear?",
      [
        "At the top right with the writer's address",
        "At the bottom left",
        "After the signature",
        "Before the greeting on the left",
      ],
      0,
      "In a friendly letter the writer's address and date go at the top right.",
      friendlyLetter,
    ),
    mc(
      "eng7-let-6",
      "advanced",
      "Why is the sentence 'Please write and tell me about your new school.' suitable in a friendly letter?",
      [
        "It is informal and invites a reply",
        "It is a formal request",
        "It states the writer's address",
        "It gives the reference number",
      ],
      0,
      "A friendly letter has a warm tone and often asks the receiver to reply.",
      friendlyLetter,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Narrative composition and notices                               */
/* ------------------------------------------------------------------ */

const narrativeNotices = makeConcept({
  slug: "e7-narrative-notices",
  title: "Narrative composition and notices",
  summary:
    "Plan and write a story with a clear beginning, middle and end, and write a clear notice.",
  lesson: {
    objectives: [
      "Plan a story with characters, setting and plot",
      "Write a narrative with a clear beginning, middle and end",
      "Write a notice with all its parts",
    ],
    explanation: [
      "A narrative composition tells a story. Good stories have characters, a setting (where and when the story happens) and a plot (the events). Begin by planning: who is the story about, where does it happen, what is the problem and how will it end?",
      "Most plots follow a pattern. The opening introduces the characters and the setting. In the rising action, a problem appears and events build up. The climax is the most exciting moment. In the falling action the problem is solved, and the ending shows how things turn out. For example, a story might open at a village near Lake Victoria where a boy, Otieno, loses his goat. The climax is when he finds the goat caught in a thicket during a storm.",
      "Make the story come alive with details that use the five senses, with dialogue, and with strong verbs and adverbs. Write in the simple past tense and keep to it. Use paragraphs to separate different parts of the story and end in a satisfying way, for example with a lesson that the character has learnt.",
      "A notice is a short message displayed in a public place. It must be brief and clear. It usually has the name of the organisation, a heading in capital letters, the date, time and venue, a short detail, and the name and title of the writer. Use the notice example below to see how the parts fit together.",
    ],
    keyFacts: [
      {
        title: "Plot",
        statement: "Opening, rising action, climax, falling action, ending.",
      },
      { title: "Tense", statement: "Write stories in the simple past tense." },
      {
        title: "Notice",
        statement:
          "Short, clear, with heading, date, time, venue and signature.",
      },
      {
        title: "Plan first",
        statement: "A short plan saves time and prevents mistakes.",
      },
    ],
    workedExample: {
      problem:
        "What information must be on a notice about a school football match?",
      diagram: noticeExample,
      steps: [
        "Give the name of the school and a heading, such as FOOTBALL MATCH.",
        "Say who is playing, the date, the time and the venue.",
        "Sign it with the name and title of the writer.",
      ],
      answer:
        "Heading, date, time, venue, short details and the signature of the writer.",
    },
    commonMistakes: [
      "Starting to write without a plan, so the story has no clear ending",
      "Switching between past and present tense in a story",
      "Leaving out the date, time or venue in a notice",
    ],
    realLifeLink:
      "Writing a story helps develop imagination and storytelling skills, and a clear notice helps a school or village to share important information.",
    diagrams: [
      narrativeFlow(false),
      noticeExample,
      img(
        LANG_IMG.storyteller,
        "A grandmother telling a story under a tree to children",
        "Stories have been told in Kenyan homes for generations.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Plot",
      statement:
        "A story has an opening, rising action, climax, falling action and ending.",
    },
    {
      kind: "convention",
      title: "Notice",
      statement:
        "A notice is brief and clear, with a heading, date, time, venue and the writer's name and title.",
    },
  ],
  questions: [
    mc(
      "eng7-narr-1",
      "foundation",
      "In which tense should a narrative composition normally be written?",
      [
        "Simple past tense",
        "Simple future tense",
        "Present continuous tense",
        "Present perfect tense",
      ],
      0,
      "A story tells of events that have already happened.",
    ),
    mc(
      "eng7-narr-2",
      "foundation",
      "What is the 'setting' of a story?",
      [
        "Where and when it happens",
        "The person who tells it",
        "The moral lesson",
        "The title",
      ],
      0,
      "The setting is the place and time of the story.",
    ),
    mc(
      "eng7-narr-3",
      "standard",
      "Use the flow chart. What is the missing part of the plot?",
      ["Climax", "Signature", "Heading", "Address"],
      0,
      "The climax comes after the rising action and is the most exciting moment.",
      narrativeFlow(true),
    ),
    mc(
      "eng7-narr-4",
      "standard",
      "Read the notice. What is the venue of the meeting?",
      ["School hall", "Head teacher's office", "Football field", "Library"],
      0,
      "The venue is given in the notice as the school hall.",
      noticeExample,
    ),
    mc(
      "eng7-narr-5",
      "standard",
      "Use the table. What goes in the missing box for the details of a notice?",
      [
        "The reason for the event and what people should bring or do",
        "The writer's postal address",
        "A long story about the school",
        "A poem",
      ],
      0,
      "A notice gives short details about the event.",
      noticeParts(true),
    ),
    mc(
      "eng7-narr-6",
      "advanced",
      "Which opening line best begins a story about a boy called Otieno who loses his goat near Lake Victoria?",
      [
        "On a cloudy morning at a village near Lake Victoria, Otieno discovered that his goat was missing.",
        "Goats are animals that give milk and meat to many families in Kenya.",
        "I will now write a story about a goat.",
        "My teacher told us to write a story today.",
      ],
      0,
      "A good opening introduces the character, the setting and the problem in the simple past tense.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing7: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "mechanics-of-writing",
      title: "Mechanics of writing",
      description:
        "Punctuation and capital letters, spelling rules and paragraph writing.",
      concepts: [punctuation, spellingParagraph],
    },
    {
      slug: "composition-and-functional-writing",
      title: "Composition and functional writing",
      description: "The friendly letter, narrative composition and notices.",
      concepts: [letter, narrativeNotices],
    },
  ],
};
