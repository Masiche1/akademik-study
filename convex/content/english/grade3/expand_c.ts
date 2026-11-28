import {
  bq,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 3 English — THIRD expansion strand.
 * Covers NEW topics not in content.ts (nouns/verbs/adjectives, simple
 * composition) or expand_a.ts (comprehension, story elements, vocabulary,
 * friendly letters, punctuation and dialogue, recounts and reports) or
 * expand_b.ts (plurals/pronouns, prepositions/conjunctions, tenses, poetry,
 * creative writing, listening and speaking): direct and reported speech,
 * formal and informal letters, adjectives and adverbs, and procedural
 * writing.
 * Question keys are prefixed "e3c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const playgroundDialogue = passage(
  "dialogue",
  [
    "Teacher: 'Njeri, why are you late?'",
    "Njeri: 'The matatu broke down on the way.'",
    "Teacher: 'Did you walk from the stage?'",
    "Njeri: 'Yes, teacher. I ran all the way.'",
    "Teacher: 'Well done for trying. Please sit down now.'",
    "Njeri: 'Thank you, teacher.'",
  ],
  { title: "Njeri Is Late", caption: "A short dialogue in class" },
);

const formalLetterExample = passage(
  "letter",
  [
    "Baraka Omondi",
    "P.O. Box 45,",
    "Kakamega.",
    "",
    "The Head Teacher,",
    "Sunflower Primary School,",
    "P.O. Box 78,",
    "Kakamega.",
    "",
    "10 March",
    "",
    "Dear Sir,",
    "Subject: Request for a new football",
    "",
    "Our school football is old and has a hole.",
    "We cannot play properly in matches.",
    "Please give us a new football.",
    "",
    "Yours faithfully,",
    "Baraka Omondi",
  ],
  { title: "A Formal Letter", caption: "A letter to the head teacher" },
);

const teaProcedure = passage(
  "prose",
  [
    "How to Make a Cup of Tea",
    "",
    "First, boil some water in a kettle.",
    "Next, put a tea bag in your cup.",
    "Then, pour the hot water into the cup.",
    "Add two spoons of sugar and some milk.",
    "Finally, stir well and enjoy your tea.",
  ],
  { title: "Making Tea", caption: "A procedure with steps in order" },
);

const describingPassage = passage(
  "prose",
  [
    "Mwangi has a very big dog called Simba.",
    "Simba is the fastest dog in the village.",
    "His fur is soft and brown, and his eyes are bright.",
    "When Mwangi calls him, Simba runs more quickly than any bird.",
    "Everyone says Simba is the best dog ever.",
  ],
  { title: "Simba the Dog", caption: "A passage full of describing words" },
);

const directReportedTable = table(
  ["Direct speech", "Reported speech"],
  [
    ['She said, "I am happy."', 'She said (that) she was happy.'],
    ['He said, "I will come."', 'He said (that) he would come.'],
    ['They asked, "Where is school?"', 'They asked where school was.'],
    ['"I like mangoes," said Achieng.', 'Achieng said (that) she liked mangoes.'],
  ],
  "From direct to reported speech",
);

const letterTypesTable = table(
  ["Part", "Informal letter", "Formal letter"],
  [
    ["Greeting", "Dear Muthoni,", "Dear Sir / Madam,"],
    ["Subject", "Not needed", "Subject: ..."],
    ["Closing", "Your friend, / Love,", "Yours faithfully, / Yours sincerely,"],
    ["Use for", "Friends and family", "Officials and strangers"],
  ],
  "Informal and formal letters",
);

const adjectiveTable = table(
  ["Adjective", "Comparative", "Superlative"],
  [
    ["big", "bigger", "biggest"],
    ["fast", "faster", "fastest"],
    ["good", "better", "best"],
    ["beautiful", "more beautiful", "most beautiful"],
    ["bad", "worse", "worst"],
  ],
  "Comparing adjectives",
);

const procedureTable = table(
  ["Step", "What to do"],
  [
    ["Materials", "List everything you need first"],
    ["Steps", "Numbered actions in the right order"],
    ["Time words", "first, then, next, finally"],
    ["Commands", "Use doing words: boil, pour, stir"],
  ],
  "Parts of a procedure",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Formal and informal language                          */
/* ------------------------------------------------------------------ */

const directReportedSpeech = makeConcept({
  slug: "direct-and-reported-speech",
  title: "Direct and reported speech",
  summary:
    "Tell what someone said using direct speech with speech marks, and change it to reported speech.",
  lesson: {
    objectives: [
      "Punctuate direct speech with speech marks and commas",
      "Use reporting verbs like said, told and asked",
      "Change a sentence of direct speech into reported speech",
    ],
    explanation: [
      "Direct speech is the exact words someone says. We put speech marks around them: Teacher said, 'Open your books.' The comma comes before the opening speech mark, and the punctuation mark for the sentence goes inside the marks.",
      "Reported speech tells what someone said without using their exact words. 'I am happy,' she said becomes She said she was happy. We often add 'that' after said, but it can be left out.",
      "When we report, we change some words: 'I' becomes 'she' or 'he', 'my' becomes 'her' or 'his', and 'am' often becomes 'was'. For questions, we use asked and change 'Where is school?' to asked where school was.",
      "The word 'told' needs a person: She told me (that)... 'Said' can stand alone or with 'to': She said to me... Keep the meaning the same when you report.",
    ],
    keyFacts: [
      {
        title: "Direct speech",
        statement: "The exact words someone says, inside speech marks.",
      },
      {
        title: "Reported speech",
        statement: "What someone said, told in your own words with said/told/asked.",
      },
      {
        title: "Comma before speech",
        statement: "A comma comes before the opening speech mark.",
      },
      {
        title: "Change the words",
        statement: "I → she/he, my → her/his, am → was when reporting.",
      },
    ],
    workedExample: {
      problem: "Change this direct speech into reported speech: 'I am late,' said Njeri.",
      diagram: playgroundDialogue,
      steps: [
        "Find the speaker: Njeri.",
        "Change 'I' to 'she' and 'am' to 'was'.",
      ],
      answer: "Njeri said (that) she was late.",
    },
    commonMistakes: [
      "Forgetting the comma before the speech marks",
      "Leaving 'I' and 'my' unchanged in reported speech",
      "Using 'told' without a person: 'She told she was happy' is wrong",
    ],
    realLifeLink:
      "You report speech every day when you tell your parents what a friend said or what the teacher told the class.",
    diagrams: [playgroundDialogue, directReportedTable, img(LANG_IMG.debate, "Students having a class discussion")],
  },
  principles: [
    {
      kind: "definition",
      title: "Direct speech",
      statement: "Direct speech quotes the exact words a person says inside speech marks.",
    },
    {
      kind: "principle",
      title: "Reporting verbs",
      statement: "said, told and asked introduce reported speech; told needs a person after it.",
    },
  ],
  questions: [
    q1(
      "e3c-speech-01",
      "foundation",
      "What is direct speech?",
      mcq(
        ["Your own ideas", "The exact words someone says", "A question you ask", "A song lyric"],
        1,
      ),
      "The exact words someone says",
      ["Direct speech quotes the exact words inside speech marks."],
    ),
    q1(
      "e3c-speech-02",
      "foundation",
      "Which punctuation marks go around spoken words?",
      mcq(["Brackets ( )", "Speech marks ' '", "Slashes / /", "Asterisks * *"], 1),
      "Speech marks ' '",
      ["Speech marks (single or double) enclose the exact words said."],
    ),
    q1(
      "e3c-speech-03",
      "foundation",
      "In the sentence 'The teacher said, \"Sit down.\"' what comes before the speech marks?",
      mcq(["A full stop", "A comma", "A question mark", "An exclamation mark"], 1),
      "A comma",
      ["A comma separates the reporting words from the speech."],
    ),
    q1(
      "e3c-speech-04",
      "foundation",
      "Which word tells us someone spoke in reported speech?",
      mcq(["jumped", "said", "quickly", "under"], 1),
      "said",
      ["said, told and asked are reporting verbs."],
    ),
    q1(
      "e3c-speech-05",
      "foundation",
      "What does reported speech do?",
      mcq(
        ["Repeats the exact words", "Tells what someone said in your own words", "Asks a new question", "Writes a poem"],
        1,
      ),
      "Tells what someone said in your own words",
      ["Reported speech keeps the meaning but not the exact words."],
    ),
    q1(
      "e3c-speech-06",
      "foundation",
      "Why was Njeri late, according to the dialogue?",
      mcq(["She overslept", "The matatu broke down", "She missed the bus stop", "She was playing"], 1),
      "The matatu broke down",
      ["Njeri said, 'The matatu broke down on the way.'"],
      playgroundDialogue,
    ),
    q1(
      "e3c-speech-07",
      "standard",
      "Change to reported speech: 'I am happy,' said Wanjiru.",
      mcq(
        [
          "Wanjiru said she was happy.",
          "Wanjiru said I am happy.",
          "Wanjiru said she is happy.",
          "Wanjiru said she were happy.",
        ],
        0,
      ),
      "Wanjiru said she was happy.",
      ["Change 'I' to 'she' and 'am' to 'was' when reporting."],
    ),
    q1(
      "e3c-speech-08",
      "standard",
      "Which sentence is correct reported speech for 'I will come,' said Otieno?",
      mcq(
        [
          "Otieno said he will come.",
          "Otieno said he would come.",
          "Otieno said I will come.",
          "Otieno said he come.",
        ],
        1,
      ),
      "Otieno said he would come.",
      ["'will' usually changes to 'would' in reported speech."],
    ),
    q1(
      "e3c-speech-09",
      "standard",
      "How do we report a question? 'Where is school?' asked Juma.",
      mcq(
        [
          "Juma said where is school.",
          "Juma asked where school was.",
          "Juma asked where is school?",
          "Juma told where school.",
        ],
        1,
      ),
      "Juma asked where school was.",
      ["Questions use 'asked'; the question word order changes to statement order."],
    ),
    q1(
      "e3c-speech-10",
      "standard",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          "The teacher said \"Open your books.\"",
          "The teacher said, 'Open your books.'",
          "The teacher, said 'Open your books.'",
          "The teacher said 'Open your books',.",
        ],
        1,
      ),
      "The teacher said, 'Open your books.'",
      ["Comma before the speech marks; the full stop goes inside them."],
    ),
    q1(
      "e3c-speech-11",
      "standard",
      "Which word is NOT needed when reporting 'I like mangoes,' said Achieng?",
      mcq(["that", "said", "she", "I"], 3),
      "I",
      ["'I' changes to 'she' or 'he'; it does not stay the same."],
    ),
    q1(
      "e3c-speech-12",
      "standard",
      "Choose the correct reporting verb: '___ me that she was tired,' said Mama.",
      mcq(["said", "told", "asked", "talked"], 1),
      "told",
      ["'Told' is followed by a person: told me."],
    ),
    q1(
      "e3c-speech-13",
      "advanced",
      "What happened to the words 'my' and 'am' in this report? 'My dog is big,' said Kiptoo → Kiptoo said his dog was big.",
      mcq(
        ["They stayed the same", "They changed to fit the new speaker's view", "They were deleted", "They became questions"],
        1,
      ),
      "They changed to fit the new speaker's view",
      ["Reporting changes pronouns and verbs: my→his, is→was."],
    ),
    bq({
      key: "e3c-speech-14",
      difficulty: "standard",
      prompt: "Report this sentence: 'I will help you,' said Baraka.",
      answer: text([
        "Baraka said (that) he would help me",
        "Baraka said he would help me",
        "Baraka said that he would help me",
      ]),
      finalAnswer: "Baraka said (that) he would help me.",
      steps: [
        ["Keep the reporting verb 'said' and the speaker 'Baraka'.", "Baraka said...", "B1"],
        ["Change 'I' to 'he', 'will' to 'would' and 'you' to 'me'.", "Baraka said (that) he would help me.", "A1"],
      ],
      notes: ["Accept 'that' or no 'that' after said."],
    }),
    bq({
      key: "e3c-speech-15",
      difficulty: "advanced",
      prompt: "Change to direct speech: Wanjiru told her mother that she was hungry.",
      answer: text([
        "'I am hungry,' said Wanjiru to her mother",
        "Wanjiru said to her mother, 'I am hungry.'",
        "'I am hungry,' Wanjiru said to her mother.",
      ]),
      finalAnswer: "e.g. Wanjiru said to her mother, 'I am hungry.'",
      steps: [
        ["Find the reported words: she was hungry.", "The speaker is Wanjiru, so 'she' becomes 'I' and 'was' becomes 'am'.", "B1"],
        ["Put the exact words inside speech marks with a comma before them.", "'I am hungry,' Wanjiru said to her mother.", "A1"],
      ],
      notes: ["Accept any natural order of speaker, comma and speech marks."],
    }),
    q1(
      "e3c-speech-16",
      "foundation",
      "What should the full stop do inside speech marks?",
      mcq(
        ["Go outside the marks", "Go inside the marks at the end of the spoken words", "Be left out", "Go before the comma"],
        1,
      ),
      "Go inside the marks at the end of the spoken words",
      ["The punctuation for the spoken sentence sits inside the speech marks."],
    ),
    q1(
      "e3c-speech-17",
      "advanced",
      "Which sentence correctly reports: 'Do not run in class,' said the teacher.",
      mcq(
        [
          "The teacher said do not run in class.",
          "The teacher told them not to run in class.",
          "The teacher asked do not run.",
          "The teacher said not run in class.",
        ],
        1,
      ),
      "The teacher told them not to run in class.",
      ["Commands are reported with 'told (someone) not to ...'."],
    ),
    q1(
      "e3c-speech-18",
      "advanced",
      "Two friends report the same sentence differently. 'I love school,' said Amina. Which report is CORRECT?",
      mcq(
        [
          "Amina said she love school.",
          "Amina said she loved school.",
          "Amina said I love school.",
          "Amina said she loves school yesterday.",
        ],
        1,
      ),
      "Amina said she loved school.",
      ["Change 'I' to 'she' and 'love' to 'loved' for the past reporting verb 'said'."],
    ),
  ],
});

const formalInformalLetters = makeConcept({
  slug: "formal-informal-letters",
  title: "Formal and informal letters",
  summary:
    "Write letters to friends using informal language, and letters to officials using formal language and correct layout.",
  lesson: {
    objectives: [
      "Identify the parts of formal and informal letters",
      "Choose the right greeting and closing for each type",
      "Write a simple formal letter with a subject line",
    ],
    explanation: [
      "An informal letter goes to friends and family. It starts with 'Dear' + the person's first name, like 'Dear Muthoni,'. It can end with 'Your friend,' or 'Love,'. The language is warm and chatty.",
      "A formal letter goes to officials, the head teacher, a company or a stranger. It needs the sender's address at the top right, the date, the receiver's address, a subject line like 'Subject: Request for a new football', and 'Dear Sir' or 'Dear Madam'.",
      "Formal letters end with 'Yours faithfully,' (when you wrote 'Dear Sir/Madam') or 'Yours sincerely,' (when you know the person's name). The language is polite and clear — no slang, no emojis.",
      "Both letters share the same order: address, date, greeting, body, closing, signature. The difference is the tone and the extra parts a formal letter needs, like the subject line.",
    ],
    keyFacts: [
      { title: "Informal", statement: "For friends and family; 'Dear Muthoni,' and 'Your friend,'." },
      {
        title: "Formal",
        statement: "For officials; needs subject line and 'Dear Sir/Madam'.",
      },
      {
        title: "Yours faithfully",
        statement: "Closing used with 'Dear Sir' or 'Dear Madam'.",
      },
      {
        title: "Subject line",
        statement: "Tells the reader what the letter is about: 'Subject: ...'.",
      },
    ],
    workedExample: {
      problem: "Which closing matches 'Dear Sir' in a formal letter?",
      diagram: formalLetterExample,
      steps: [
        "Read the greeting: 'Dear Sir,'.",
        "Match it with the formal closing.",
      ],
      answer: "Yours faithfully,",
    },
    commonMistakes: [
      "Using 'Your friend,' to close a formal letter",
      "Forgetting the subject line in a formal letter",
      "Writing slang or chat language in a formal letter",
    ],
    realLifeLink:
      "You write informal letters to friends and formal letters to the head teacher, a clinic or a company when you need something.",
    diagrams: [formalLetterExample, letterTypesTable, img(LANG_IMG.meeting, "A formal school meeting")],
  },
  principles: [
    {
      kind: "definition",
      title: "Letter type",
      statement: "The receiver decides the letter type: friends get informal letters, officials get formal letters.",
    },
    {
      kind: "principle",
      title: "Matching pairs",
      statement: "'Dear Sir/Madam' pairs with 'Yours faithfully'; 'Dear Name' pairs with 'Yours sincerely' or 'Your friend'.",
    },
  ],
  questions: [
    q1(
      "e3c-letter-01",
      "foundation",
      "Who should you write an informal letter to?",
      mcq(["The president", "A friend or family member", "A company", "The head teacher"], 1),
      "A friend or family member",
      ["Informal letters are for people you know well."],
    ),
    q1(
      "e3c-letter-02",
      "foundation",
      "How does an informal letter usually start?",
      mcq(["Dear Sir,", "Dear Muthoni,", "To whom it may concern,", "Attention:"], 1),
      "Dear Muthoni,",
      ["Informal letters greet the person by their first name."],
    ),
    q1(
      "e3c-letter-03",
      "foundation",
      "Which closing is used in an informal letter?",
      mcq(["Yours faithfully,", "Your friend,", "Yours sincerely,", "Regards,"], 1),
      "Your friend,",
      ["'Your friend,' 'Your cousin,' or 'Love,' close informal letters."],
    ),
    q1(
      "e3c-letter-04",
      "foundation",
      "What extra part does a FORMAL letter have that an informal one does not?",
      mcq(["A signature", "A subject line", "A greeting", "A date"], 1),
      "A subject line",
      ["Formal letters include 'Subject: ...' to state the topic."],
    ),
    q1(
      "e3c-letter-05",
      "foundation",
      "Which greeting fits a formal letter to the head teacher?",
      mcq(["Dear Achieng,", "Hey teacher!", "Dear Sir,", "Hi there,"], 2),
      "Dear Sir,",
      ["When you do not know the name, use 'Dear Sir' or 'Dear Madam'."],
      formalLetterExample,
    ),
    q1(
      "e3c-letter-06",
      "standard",
      "Which closing correctly matches 'Dear Sir,'?",
      mcq(["Your friend,", "Yours faithfully,", "Love,", "Bye,"], 1),
      "Yours faithfully,",
      ["'Dear Sir/Madam' pairs with 'Yours faithfully'."],
      formalLetterExample,
    ),
    q1(
      "e3c-letter-07",
      "standard",
      "Where does the sender's address go in a formal letter?",
      mcq(["Bottom left", "Top right", "Middle of the letter", "After the signature"], 1),
      "Top right",
      ["The sender's address is written at the top right corner."],
      formalLetterExample,
    ),
    q1(
      "e3c-letter-08",
      "standard",
      "What is the subject of Baraka's letter?",
      mcq(
        ["Asking for holidays", "Request for a new football", "Reporting a broken window", "Inviting the head teacher"],
        1,
      ),
      "Request for a new football",
      ["The subject line says: 'Request for a new football'."],
      formalLetterExample,
    ),
    q1(
      "e3c-letter-09",
      "standard",
      "Which sentence belongs in a FORMAL letter?",
      mcq(
        ["Hey, gimme a ball ASAP lol", "Please give us a new football.", "The ball is busted, fix it quick.", "Send ball now or else"],
        1,
      ),
      "Please give us a new football.",
      ["Formal letters use polite, clear language with no slang."],
    ),
    q1(
      "e3c-letter-10",
      "standard",
      "You are writing to your cousin about the holidays. Which letter type is it?",
      mcq(["Formal", "Informal", "Business", "Complaint"], 1),
      "Informal",
      ["Family and friends get informal letters."],
    ),
    q1(
      "e3c-letter-11",
      "standard",
      "Order these parts of a letter: body, greeting, signature, date.",
      mcq(
        ["date → greeting → body → signature", "greeting → date → body → signature", "body → greeting → signature → date", "signature → body → greeting → date"],
        0,
      ),
      "date → greeting → body → signature",
      ["After the addresses comes the date, then greeting, body and closing/signature."],
    ),
    q1(
      "e3c-letter-12",
      "standard",
      "When do you use 'Yours sincerely,'?",
      mcq(
        ["With 'Dear Sir'", "When you know the person's name", "In informal letters", "Never"],
        1,
      ),
      "When you know the person's name",
      ["'Yours sincerely' pairs with 'Dear Mr/Mrs Name'; 'Yours faithfully' pairs with 'Dear Sir/Madam'."],
    ),
    bq({
      key: "e3c-letter-13",
      difficulty: "standard",
      prompt: "Write the greeting and closing for a formal letter to 'The Head Teacher' when you do not know her name.",
      answer: text([
        "Dear Sir / Yours faithfully",
        "Dear Madam / Yours faithfully",
        "Dear Sir, Yours faithfully",
      ]),
      finalAnswer: "Dear Sir (or Dear Madam), ... Yours faithfully,",
      steps: [
        ["Choose the greeting for an unknown official.", "Dear Sir or Dear Madam.", "B1"],
        ["Choose the matching closing.", "Yours faithfully.", "A1"],
      ],
      notes: ["Accept either Dear Sir or Dear Madam."],
    }),
    bq({
      key: "e3c-letter-14",
      difficulty: "advanced",
      prompt: "You want to ask the head teacher for extra library books. Write the SUBJECT line for your formal letter.",
      answer: text([
        "Subject: Request for extra library books",
        "Subject: More library books",
        "Subject: Request for library books",
      ]),
      finalAnswer: "Subject: Request for extra library books",
      steps: [
        ["Start with the word 'Subject:'.", "Every formal letter needs this line.", "B1"],
        ["State the request clearly and politely.", "e.g. 'Request for extra library books'.", "A1"],
      ],
      notes: ["Accept any clear subject naming the request."],
    }),
    q1(
      "e3c-letter-15",
      "foundation",
      "Which of these is the receiver's address used for?",
      mcq(
        ["To show where the reply should go", "To tell the reader who the letter is for", "To write the date", "To sign the letter"],
        1,
      ),
      "To tell the reader who the letter is for",
      ["The receiver's address sits on the left, above the greeting."],
      formalLetterExample,
    ),
    q1(
      "e3c-letter-16",
      "advanced",
      "Which pair is a CORRECT match?",
      mcq(
        [
          "Dear Muthoni, — Yours faithfully,",
          "Dear Sir, — Your friend,",
          "Dear Sir, — Yours sincerely,",
          "Dear Madam, — Yours faithfully,",
        ],
        3,
      ),
      "Dear Madam, — Yours faithfully,",
      ["'Dear Sir/Madam' pairs with 'Yours faithfully'."],
    ),
    q1(
      "e3c-letter-17",
      "advanced",
      "Why should a formal letter avoid phrases like 'gimme' and 'lol'?",
      mcq(
        ["They are too long", "Formal letters need polite, respectful language", "They use too many commas", "They are always questions"],
        1,
      ),
      "Formal letters need polite, respectful language",
      ["Slang and chat language belong in informal writing, not formal letters."],
    ),
    bq({
      key: "e3c-letter-18",
      difficulty: "advanced",
      prompt: "List the four main parts of a formal letter in order.",
      answer: text([
        "sender's address, date, receiver's address, subject, greeting, body, closing and signature",
        "address, date, dear sir, body, yours faithfully",
        "sender address, date, receiver address, subject, dear sir, body, yours faithfully, signature",
      ]),
      finalAnswer: "Sender's address → date → receiver's address → subject → greeting → body → closing → signature",
      steps: [
        ["Start with the top right address and the date.", "Sender's address, then date.", "B1"],
        ["Finish with greeting, body and the formal closing.", "Dear Sir, body, Yours faithfully, signature.", "A1"],
      ],
      notes: ["Accept answers listing the parts in the correct order."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Describing words and procedures                       */
/* ------------------------------------------------------------------ */

const adjectivesAdverbs = makeConcept({
  slug: "adjectives-and-adverbs",
  title: "Adjectives and adverbs",
  summary:
    "Describe nouns with adjectives, compare them with -er/-est, and describe actions with adverbs.",
  lesson: {
    objectives: [
      "Use adjectives to describe nouns",
      "Form comparatives and superlatives of adjectives",
      "Use adverbs like quickly, slowly and carefully",
    ],
    explanation: [
      "Adjectives describe nouns — they tell us what kind, how many or which one: a big dog, three mangoes, the red ball. In 'Simba is the fastest dog', 'fastest' is an adjective describing the dog.",
      "Comparative adjectives compare two things: bigger, faster, better. We usually add -er to short adjectives, or use 'more' for long ones: more beautiful. Superlative adjectives compare three or more: biggest, fastest, best — usually -est or 'most'.",
      "Irregular adjectives must be learned: good → better → best, bad → worse → worst. Some adjectives never take -er or -est: beautiful → more beautiful → most beautiful.",
      "Adverbs describe verbs — they tell us HOW an action happens: run quickly, speak softly, work carefully. Many adverbs end in -ly: quick → quickly, slow → slowly, careful → carefully. Some are special: well, fast, hard.",
    ],
    keyFacts: [
      { title: "Adjective", statement: "Describes a noun: big, red, fast, three." },
      {
        title: "Comparative",
        statement: "Compares two things: bigger, faster, more beautiful." },
      {
        title: "Superlative",
        statement: "Compares three or more: biggest, fastest, most beautiful." },
      {
        title: "Adverb",
        statement: "Describes a verb: run quickly, speak softly — often ends in -ly." },
    ],
    workedExample: {
      problem: "Write the superlative of 'fast'.",
      diagram: describingPassage,
      steps: [
        "'Fast' is a short adjective.",
        "Add -est for the superlative.",
      ],
      answer: "fastest",
    },
    commonMistakes: [
      "Saying 'more fast' instead of 'faster'",
      "Using 'goodest' instead of 'best'",
      "Confusing adjectives and adverbs: 'She sings beautiful' should be 'beautifully'",
    ],
    realLifeLink:
      "You use comparing and describing words when you talk about your pets, your games and your food: 'This mango is sweeter than that one.'",
    diagrams: [describingPassage, adjectiveTable, img(LANG_IMG.savanna, "Animals on the savanna")],
  },
  principles: [
    {
      kind: "definition",
      title: "Adjective vs adverb",
      statement: "Adjectives describe nouns; adverbs describe verbs (how something is done).",
    },
    {
      kind: "principle",
      title: "Comparison",
      statement: "Two things → comparative (-er/more); three or more → superlative (-est/most).",
    },
  ],
  questions: [
    q1(
      "e3c-desc-01",
      "foundation",
      "Which word is an adjective in 'The big dog barked loudly'?",
      mcq(["barked", "big", "loudly", "The"], 1),
      "big",
      ["'Big' describes the noun 'dog'."],
    ),
    q1(
      "e3c-desc-02",
      "foundation",
      "Which word describes HOW someone runs?",
      mcq(["fast", "quickly", "runner", "track"], 1),
      "quickly",
      ["'Quickly' is an adverb telling how the action happens."],
    ),
    q1(
      "e3c-desc-03",
      "foundation",
      "What is the comparative of 'big'?",
      mcq(["biggest", "bigger", "more big", "most big"], 1),
      "bigger",
      ["Short adjectives add -er for the comparative."],
    ),
    q1(
      "e3c-desc-04",
      "foundation",
      "What is the superlative of 'fast'?",
      mcq(["faster", "fastest", "more fast", "most fast"], 1),
      "fastest",
      ["Add -est for the superlative of a short adjective."],
      describingPassage,
    ),
    q1(
      "e3c-desc-05",
      "foundation",
      "Which adjective describes Simba's eyes in the passage?",
      mcq(["soft", "brown", "bright", "thin"], 2),
      "bright",
      ["The passage says his eyes are bright."],
      describingPassage,
    ),
    q1(
      "e3c-desc-06",
      "standard",
      "Which is the CORRECT comparative of 'good'?",
      mcq(["gooder", "more good", "better", "best"], 2),
      "better",
      ["'Good' is irregular: good → better → best."],
    ),
    q1(
      "e3c-desc-07",
      "standard",
      "Choose the sentence with the correct adverb.",
      mcq(
        ["She sings beautiful.", "She sings beautifully.", "She sings beauty.", "She sings beautifuller."],
        1,
      ),
      "She sings beautifully.",
      ["Adverbs often end in -ly: beautiful → beautifully."],
    ),
    q1(
      "e3c-desc-08",
      "standard",
      "Which word is the superlative?",
      mcq(["bigger", "biggest", "more big", "big"], 1),
      "biggest",
      ["The superlative (-est) compares three or more things."],
    ),
    q1(
      "e3c-desc-09",
      "standard",
      "'Mount Kenya is ___ than Mount Elgon.' Choose the correct comparative of 'high'.",
      mcq(["high", "higher", "highest", "more high"], 1),
      "higher",
      ["Comparing two things uses the comparative: higher."],
    ),
    q1(
      "e3c-desc-10",
      "standard",
      "Which sentence uses an adjective correctly?",
      mcq(
        ["The soup tastes sweetly.", "The soup tastes sweet.", "The soup is sweetly good.", "The soup sweet."],
        1,
      ),
      "The soup tastes sweet.",
      ["After 'tastes' we use an adjective describing the soup."],
    ),
    q1(
      "e3c-desc-11",
      "standard",
      "Complete the comparison: 'This mango is ___ than that one.' (sweet)",
      mcq(["sweet", "sweeter", "sweetest", "more sweet"], 1),
      "sweeter",
      ["Two things being compared → comparative 'sweeter'."],
    ),
    q1(
      "e3c-desc-12",
      "standard",
      "Which adverb tells HOW the baby slept?",
      mcq(["baby", "sleep", "soundly", "bed"], 2),
      "soundly",
      ["'Soundly' is an adverb describing the verb 'slept'."],
    ),
    bq({
      key: "e3c-desc-13",
      difficulty: "standard",
      prompt: "Write the comparative and superlative of the adjective 'small'.",
      answer: text(["smaller, smallest", "smaller and smallest"]),
      finalAnswer: "smaller, smallest",
      steps: [
        ["Add -er for two things.", "smaller", "B1"],
        ["Add -est for three or more.", "smallest", "A1"],
      ],
    }),
    bq({
      key: "e3c-desc-14",
      difficulty: "advanced",
      prompt: "Correct this sentence: 'She run more quick than her brother.'",
      answer: text([
        "She runs quicker than her brother",
        "She runs more quickly than her brother",
        "She ran quicker than her brother",
      ]),
      finalAnswer: "She runs quicker than her brother.",
      steps: [
        ["Fix the verb: third person singular needs -s.", "run → runs.", "B1"],
        ["Fix the comparison word.", "quick → quicker (or more quickly).", "A1"],
      ],
      notes: ["Accept 'more quickly' as the adverb form."],
    }),
    q1(
      "e3c-desc-15",
      "foundation",
      "An adjective tells us...",
      mcq(
        ["how an action happens", "what kind of noun it is", "when something happens", "where something is"],
        1,
      ),
      "what kind of noun it is",
      ["Adjectives describe nouns: colour, size, number, quality."],
    ),
    q1(
      "e3c-desc-16",
      "standard",
      "Which adjective is irregular like good → better → best?",
      mcq(["fast", "bad", "tall", "red"], 1),
      "bad",
      ["bad → worse → worst is irregular and must be learned."],
    ),
    bq({
      key: "e3c-desc-17",
      difficulty: "advanced",
      prompt: "Write a sentence comparing THREE dogs using a superlative adjective.",
      answer: text([
        "Simba is the fastest dog of the three",
        "Simba is the fastest of the three dogs",
        "Of the three dogs, Simba is the fastest",
      ]),
      finalAnswer: "e.g. Simba is the fastest dog of the three.",
      steps: [
        ["Choose the superlative form of an adjective.", "fast → fastest (or biggest, best).", "B1"],
        ["Write a complete sentence comparing three things.", "Include 'the' + superlative + noun.", "A1"],
      ],
      notes: ["Accept any correct superlative sentence about three items."],
    }),
    q1(
      "e3c-desc-18",
      "foundation",
      "Which word is an adverb?",
      mcq(["happy", "happily", "happiness", "happier"], 1),
      "happily",
      ["Adverbs often end in -ly: happy → happily."],
    ),
  ],
});

const proceduralWriting = makeConcept({
  slug: "procedural-writing",
  title: "Procedural writing",
  summary:
    "Write instructions for doing something: list materials, number the steps and use time words in order.",
  lesson: {
    objectives: [
      "Identify the parts of a procedure: title, materials, steps",
      "Order instructions using first, then, next and finally",
      "Use command verbs to write clear steps",
    ],
    explanation: [
      "A procedure tells someone how to do something — make tea, wash hands, plant a tree. It has a clear title that names the task: 'How to Make a Cup of Tea'.",
      "Before the steps, a procedure lists the materials — everything you need. Then come the numbered steps, each with one action.",
      "Time words keep the order clear: first, then, next, after that, finally. Each step starts with a command verb — boil, pour, stir, wash — telling the reader what to do.",
      "Good procedures are tested: if someone can follow your steps and succeed, your procedure is clear. Never skip a step, and keep steps short — one action per step.",
    ],
    keyFacts: [
      { title: "Title", statement: "Names the task: 'How to ...'." },
      {
        title: "Materials",
        statement: "A list of everything needed before you start.",
      },
      {
        title: "Steps",
        statement: "Numbered actions in order — one action each." },
      {
        title: "Time words",
        statement: "first, then, next, finally — keep the order clear." },
    ],
    workedExample: {
      problem: "What is the FIRST step in 'How to Make a Cup of Tea'?",
      diagram: teaProcedure,
      steps: [
        "Read the steps and find the one starting with 'First'.",
        "It is boiling water in a kettle.",
      ],
      answer: "First, boil some water in a kettle.",
    },
    commonMistakes: [
      "Putting steps out of order",
      "Writing two actions in one step",
      "Forgetting the materials list",
    ],
    realLifeLink:
      "You read procedures in recipe books, on medicine packets, in games rules and when your teacher gives instructions.",
    diagrams: [teaProcedure, procedureTable, img(LANG_IMG.familyStory, "A family following steps together")],
  },
  principles: [
    {
      kind: "definition",
      title: "Procedure",
      statement: "A procedure is a set of ordered steps that shows how to complete a task.",
    },
    {
      kind: "principle",
      title: "Clarity",
      statement: "One action per step, clear time words, and a materials list make a procedure usable.",
    },
  ],
  questions: [
    q1(
      "e3c-proc-01",
      "foundation",
      "What is a procedure?",
      mcq(
        ["A story about animals", "Instructions for doing something", "A list of names", "A poem"],
        1,
      ),
      "Instructions for doing something",
      ["A procedure tells the reader how to complete a task step by step."],
    ),
    q1(
      "e3c-proc-02",
      "foundation",
      "Which title fits a procedure about making tea?",
      mcq(["My Holiday", "How to Make a Cup of Tea", "Tea Leaves", "The Kettle Story"], 1),
      "How to Make a Cup of Tea",
      ["Procedure titles usually start with 'How to ...'."],
      teaProcedure,
    ),
    q1(
      "e3c-proc-03",
      "foundation",
      "What should you list before the steps of a procedure?",
      mcq(["The ending", "The materials", "A question", "A story"], 1),
      "The materials",
      ["Materials are everything you need, listed before the steps."],
    ),
    q1(
      "e3c-proc-04",
      "foundation",
      "Which word tells the reader the FIRST step is happening?",
      mcq(["finally", "first", "maybe", "after"], 1),
      "first",
      ["'First' marks the beginning of the steps."],
      teaProcedure,
    ),
    q1(
      "e3c-proc-05",
      "foundation",
      "What is the first step in making tea?",
      mcq(
        ["Pour hot water into the cup", "Boil water in a kettle", "Add sugar", "Stir well"],
        1,
      ),
      "Boil water in a kettle",
      ["The procedure starts: 'First, boil some water in a kettle.'"],
      teaProcedure,
    ),
    q1(
      "e3c-proc-06",
      "standard",
      "What goes in step 2 of making tea?",
      mcq(["Put a tea bag in the cup", "Boil the water", "Add milk", "Drink the tea"], 0),
      "Put a tea bag in the cup",
      ["'Next, put a tea bag in your cup.'"],
      teaProcedure,
    ),
    q1(
      "e3c-proc-07",
      "standard",
      "Which time word usually marks the LAST step?",
      mcq(["first", "then", "finally", "before"], 2),
      "finally",
      ["'Finally' signals the end of the steps."],
    ),
    q1(
      "e3c-proc-08",
      "standard",
      "Which sentence is a good procedure step?",
      mcq(
        ["Boil the water.", "You could maybe boil water if you want.", "Water is boiled by some people sometimes.", "Once upon a time water boiled."],
        0,
      ),
      "Boil the water.",
      ["Procedure steps are short commands: boil, pour, stir."],
      teaProcedure,
    ),
    q1(
      "e3c-proc-09",
      "standard",
      "Order these steps: add sugar; boil water; pour water; stir.",
      mcq(
        [
          "boil water → pour water → add sugar → stir",
          "stir → boil water → add sugar → pour water",
          "add sugar → boil water → stir → pour water",
          "pour water → stir → boil water → add sugar",
        ],
        0,
      ),
      "boil water → pour water → add sugar → stir",
      ["Water must boil first; sugar and stirring come after pouring."],
    ),
    q1(
      "e3c-proc-10",
      "standard",
      "Why does a procedure list materials first?",
      mcq(
        ["To make the page look nice", "So the reader gathers everything before starting", "To confuse the reader", "It is not needed"],
        1,
      ),
      "So the reader gathers everything before starting",
      ["Knowing materials first stops the reader searching halfway through."],
    ),
    q1(
      "e3c-proc-11",
      "standard",
      "Which step word is a COMMAND verb?",
      mcq(["quickly", "pour", "cup", "tea"], 1),
      "pour",
      ["Command verbs start each step: boil, pour, stir, wash."],
      teaProcedure,
    ),
    q1(
      "e3c-proc-12",
      "advanced",
      "What is wrong with this step: 'Then, put the tea bag in the cup and add two spoons of sugar and pour the hot water and stir it well'?",
      mcq(
        ["Nothing is wrong", "It has too many actions — it should be split into separate steps", "It uses the wrong verb", "It needs a question mark"],
        1,
      ),
      "It has too many actions — it should be split into separate steps",
      ["One action per step keeps a procedure clear."],
    ),
    bq({
      key: "e3c-proc-13",
      difficulty: "standard",
      prompt: "Write the materials list for making a cup of tea.",
      answer: text([
        "water, kettle, cup, tea bag, sugar, milk",
        "a kettle, a cup, a tea bag, sugar and milk",
        "water, cup, teabag, sugar, milk",
      ]),
      finalAnswer: "e.g. water, kettle, cup, tea bag, sugar, milk",
      steps: [
        ["Think of everything needed.", "water, kettle, cup, tea bag, sugar, milk.", "B1"],
        ["Write them as a list.", "Each item on its own or separated by commas.", "A1"],
      ],
      notes: ["Accept reasonable materials for tea."],
    }),
    bq({
      key: "e3c-proc-14",
      difficulty: "advanced",
      prompt: "A procedure for washing hands is missing its time words. Rewrite these steps in order with first, then, next and finally: wet hands; apply soap; rinse; dry hands.",
      answer: text([
        "first wet hands, then apply soap, next rinse, finally dry hands",
        "First, wet your hands. Then apply soap. Next, rinse them. Finally, dry them.",
      ]),
      finalAnswer: "First wet hands → then apply soap → next rinse → finally dry hands",
      steps: [
        ["Put the actions in the correct order.", "wet → soap → rinse → dry.", "B1"],
        ["Add the time words to guide the reader.", "first, then, next, finally.", "A1"],
      ],
    }),
    q1(
      "e3c-proc-15",
      "foundation",
      "How many actions should one step in a procedure contain?",
      mcq(["As many as possible", "One", "Five", "None"], 1),
      "One",
      ["One action per step keeps instructions clear."],
    ),
    q1(
      "e3c-proc-16",
      "standard",
      "Which word is NOT a time-order word?",
      mcq(["first", "then", "because", "finally"], 2),
      "because",
      ["'Because' gives a reason; it does not order steps."],
      teaProcedure,
    ),
    q1(
      "e3c-proc-17",
      "advanced",
      "Your friend follows your procedure but gets the wrong result. The MOST likely cause is...",
      mcq(
        ["The title was too short", "A step is missing, unclear or out of order", "The materials list had commas", "The steps used commands"],
        1,
      ),
      "A step is missing, unclear or out of order",
      ["A good procedure has every step, in order, with one clear action."],
    ),
    bq({
      key: "e3c-proc-18",
      difficulty: "standard",
      prompt: "Write the LAST step of 'How to Make a Cup of Tea' using a command verb.",
      answer: text([
        "stir well and enjoy your tea",
        "Stir well and enjoy your tea",
        "stir it well",
        "enjoy your tea",
      ]),
      finalAnswer: "e.g. Stir well and enjoy your tea.",
      steps: [
        ["Find the step after 'Add two spoons of sugar and some milk.'", "The last step is stirring and enjoying.", "B1"],
        ["Start with a command verb.", "'Stir well and enjoy your tea.'", "A1"],
      ],
      notes: ["Accept 'Stir well' or 'Enjoy your tea'."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

/** KICD Grade 3 English: THIRD expansion strand — Speech, Letters and Describing. */
export const english3ExpandC: StrandSeed = {
  slug: "speech-letters-describing",
  title: "Speech, Letters and Describing",
  subStrands: [
    {
      slug: "formal-and-informal",
      title: "Formal and informal language",
      description:
        "Report what people say using direct and reported speech, and write formal and informal letters correctly.",
      concepts: [directReportedSpeech, formalInformalLetters],
    },
    {
      slug: "describing-and-procedures",
      title: "Describing words and procedures",
      description:
        "Describe nouns with adjectives, compare them, use adverbs, and write clear step-by-step procedures.",
      concepts: [adjectivesAdverbs, proceduralWriting],
    },
  ],
};
