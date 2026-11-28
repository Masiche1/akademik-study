import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 2 English — expansion strand C.
 * Covers NEW topics not in content.ts, expand_a.ts or expand_b.ts:
 * writing friendly letters, story sequencing and plot parts, prefixes and
 * suffixes, and contractions. Question keys are prefixed "e2c-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const letterPartsTable = table(
  ["Part", "What it is", "Example"],
  [
    ["Heading", "Your name, address and date", "Kamau, Nairobi, 3 May"],
    ["Greeting", "A friendly hello to the reader", "Dear Amina,"],
    ["Body", "The main message of the letter", "I am well at school..."],
    ["Closing", "A friendly goodbye", "Your friend"],
    ["Signature", "Your name at the very end", "Kamau"],
  ],
  "The five parts of a friendly letter",
);

const sampleLetter = passage(
  "letter",
  [
    "Kamau",
    "Nairobi",
    "3 May",
    "",
    "Dear Amina,",
    "",
    "How are you? I am well at school. Our class won the reading",
    "competition. I miss you very much. Please write back soon.",
    "",
    "Your friend,",
    "Kamau",
  ],
  { title: "A Letter to Amina", caption: "A friendly letter" },
);

const storyArc = flow(
  "Parts of a story",
  [
    ["Beginning", "Tells who is in the story and where it happens"],
    ["Middle", "The events and problem happen here"],
    ["End", "The problem is solved and the story finishes"],
  ],
  { caption: "Every story has a beginning, a middle and an end" },
);

const orderWordsTable = table(
  ["Order word", "What it tells us"],
  [
    ["first", "the very start"],
    ["next", "after that"],
    ["then", "after that"],
    ["finally / at last", "the end"],
  ],
  "Order words help us follow a story",
);

const affixTable = table(
  ["Part", "Where it goes", "Meaning", "Example"],
  [
    ["un-", "beginning", "not", "unhappy = not happy"],
    ["re-", "beginning", "again", "redo = do again"],
    ["-ing", "end", "happening now", "walking = walk + ing"],
    ["-ed", "end", "happened before", "jumped = jump + ed"],
    ["-s", "end", "more than one", "cats = cat + s"],
    ["-ful", "end", "full of", "helpful = full of help"],
  ],
  "Prefixes go at the start; suffixes go at the end",
);

const contractionTable = table(
  ["Two words", "Contraction", "Sound"],
  [
    ["I am", "I'm", "I + am"],
    ["it is", "it's", "it + is"],
    ["we are", "we're", "we + are"],
    ["cannot", "can't", "cannot loses the o"],
    ["do not", "don't", "do + not"],
    ["will not", "won't", "will + not (irregular)"],
    ["let us", "let's", "let + us"],
  ],
  "A contraction joins two words into one with an apostrophe",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Writing and Story Building                            */
/* ------------------------------------------------------------------ */

const friendlyLetterFormat = makeConcept({
  slug: "friendly-letter-format",
  title: "Writing friendly letters",
  summary:
    "Learn the five parts of a friendly letter: heading, greeting, body, closing and signature.",
  lesson: {
    objectives: [
      "Name the five parts of a friendly letter",
      "Write a greeting and a closing for a friend",
      "Put the parts of a letter in the correct order",
    ],
    explanation: [
      "A letter to a friend or family member is called a friendly letter. It has five parts. The heading has your name, address and date. The greeting is a friendly hello, like 'Dear Amina,'.",
      "The body is the main message — what you want to say. The closing is a friendly goodbye, like 'Your friend' or 'Love'. The signature is your name, written at the very end.",
      "The order is always: heading, greeting, body, closing, signature. A comma comes after the greeting name: 'Dear Amina,'. Letters to teachers or officials are formal letters and look a little different.",
    ],
    keyFacts: [
      {
        title: "Friendly letter",
        statement: "A letter written to a friend or family member.",
      },
      {
        title: "Five parts",
        statement: "Heading, greeting, body, closing and signature.",
      },
      {
        title: "Body",
        statement: "The body holds the main message of the letter.",
      },
      {
        title: "Order",
        statement: "Heading, greeting, body, closing, then signature.",
      },
    ],
    workedExample: {
      problem: "Where does 'Your friend' go in a letter?",
      diagram: letterPartsTable,
      steps: [
        "'Your friend' is a friendly goodbye.",
        "A goodbye is the closing part.",
      ],
      answer: "It is the closing, just before the signature.",
    },
    commonMistakes: [
      "Writing the signature before the closing",
      "Forgetting the comma after 'Dear ...'",
      "Putting the date in the middle of the letter",
      "Writing a friendly letter to an official",
    ],
    realLifeLink:
      "You write friendly letters to cousins, pen pals and family, and read them when they reply.",
    diagrams: [letterPartsTable, sampleLetter, img(LANG_IMG.library, "A child writing a letter")],
  },
  principles: [
    {
      kind: "definition",
      title: "Friendly letter",
      statement: "A letter written to a friend or family member, with five parts in a fixed order.",
    },
    {
      kind: "convention",
      title: "Part order",
      statement: "Heading, greeting, body, closing and signature.",
    },
  ],
  questions: [
    q1(
      "e2c-letter-01",
      "foundation",
      "In 'Dear Amina,' what part of the letter is this?",
      mcq(["the body", "the greeting", "the closing", "the signature"], 1),
      "the greeting",
      ["'Dear Amina,' is a friendly hello.", "A hello at the start is the greeting."],
      sampleLetter,
    ),
    q1(
      "e2c-letter-02",
      "foundation",
      "What part of a letter is 'Your friend'?",
      mcq(["the greeting", "the body", "the closing", "the heading"], 2),
      "the closing",
      ["'Your friend' is a friendly goodbye.", "A goodbye is the closing."],
      letterPartsTable,
    ),
    q1(
      "e2c-letter-03",
      "foundation",
      "Where is the main message of a letter written?",
      mcq(["the heading", "the greeting", "the body", "the signature"], 2),
      "the body",
      ["The body holds what you want to say.", "The main message is the body."],
    ),
    q1(
      "e2c-letter-04",
      "foundation",
      "Where does the date go in a letter?",
      mcq(["in the body", "in the heading", "after the closing", "under the signature"], 1),
      "in the heading",
      ["The heading has your name, address and date.", "The date is part of the heading."],
      letterPartsTable,
    ),
    q1(
      "e2c-letter-05",
      "foundation",
      "Your name at the very end of a letter is called the ___.",
      mcq(["greeting", "closing", "signature", "heading"], 2),
      "signature",
      ["Your name at the end is the signature.", "It comes after the closing."],
    ),
    q1(
      "e2c-letter-06",
      "foundation",
      "Which word starts a friendly greeting?",
      mcq(["Bye", "Dear", "End", "Stop"], 1),
      "Dear",
      ["Greetings to friends start with 'Dear'.", "'Dear Amina,' is a greeting."],
    ),
    q1(
      "e2c-letter-07",
      "foundation",
      "A friendly letter is usually written to a ___.",
      mcq(["teacher", "government office", "friend or family member", "shopkeeper"], 2),
      "friend or family member",
      ["Friendly letters go to people we know well.", "Teachers and offices get formal letters."],
    ),
    q1(
      "e2c-letter-08",
      "foundation",
      "Which order of letter parts is correct?",
      mcq(
        ["greeting, heading, body, closing", "heading, greeting, body, closing, signature", "body, greeting, heading, signature", "closing, body, greeting, heading"],
        1,
      ),
      "heading, greeting, body, closing, signature",
      ["The five parts always follow this order.", "Heading first, signature last."],
      letterPartsTable,
    ),
    q1(
      "e2c-letter-09",
      "standard",
      "Does 'Dear Amina,' need a comma after the name?",
      mcq(["no", "yes", "only at the end", "only for teachers"], 1),
      "yes",
      ["A comma comes after the greeting name.", "'Dear Amina,' has a comma."],
      sampleLetter,
    ),
    q1(
      "e2c-letter-10",
      "standard",
      "Which is a friendly closing?",
      mcq(["Yours sincerely", "Your friend", "To whom it may concern", "Dear Sir"], 1),
      "Your friend",
      ["Friendly letters end with closings like 'Your friend' or 'Love'.", "'Yours sincerely' is formal."],
    ),
    q1(
      "e2c-letter-11",
      "standard",
      "What comes right after the greeting in a letter?",
      mcq(["the closing", "the body", "the signature", "the heading"], 1),
      "the body",
      ["After 'Dear Amina,' the message begins.", "The body follows the greeting."],
    ),
    q1(
      "e2c-letter-12",
      "standard",
      "Which part tells the reader who wrote the letter?",
      mcq(["the heading", "the signature", "the greeting", "the body"], 1),
      "the signature",
      ["The signature is your name at the end.", "The reader learns the writer from the signature."],
    ),
    q1(
      "e2c-letter-13",
      "standard",
      "A letter has a greeting, a body and a closing, but no name at the end. What is missing?",
      mcq(["the heading", "the date", "the signature", "a picture"], 2),
      "the signature",
      ["The signature is the writer's name at the very end.", "Without it we do not know who wrote it."],
    ),
    bq({
      key: "e2c-letter-14",
      difficulty: "standard",
      prompt: "Write two friendly closings you can use at the end of a letter to a friend.",
      answer: text(["your friend", "love", "yours truly", "your friend always", "best wishes", "warmly"]),
      finalAnswer: "e.g. Your friend / Love",
      steps: [
        ["A closing is a friendly goodbye.", "It comes after the body, before the signature.", "B1"],
        ["Any two correct friendly closings.", "Award 1 mark per correct closing, max 2.", "A1"],
      ],
      notes: ["Accept 'Your friend', 'Love', 'Yours truly', 'Warmly' and similar."],
    }),
    q1(
      "e2c-letter-15",
      "standard",
      "Which of these is NOT part of a friendly letter?",
      mcq(["Dear Amina,", "Your friend", "Once upon a time,", "Kamau"], 2),
      "Once upon a time,",
      ["The five parts are heading, greeting, body, closing and signature.", "'Once upon a time' opens a story, not a letter."],
    ),
    q1(
      "e2c-letter-16",
      "advanced",
      "Which greeting is best for a letter to your grandmother?",
      mcq(["Dear Grandma,", "To whom it may concern,", "Dear Sir or Madam,", "Hello there,"], 0),
      "Dear Grandma,",
      ["Family letters use warm greetings.", "'To whom it may concern' is for formal letters."],
    ),
    q1(
      "e2c-letter-17",
      "advanced",
      "You want to write to the headteacher asking for a transfer letter. Should you write a friendly or formal letter?",
      mcq(["friendly", "formal", "poem", "story"], 1),
      "formal",
      ["Letters to officials need polite formal language.", "Friendly letters are for friends and family."],
    ),
    bq({
      key: "e2c-letter-18",
      difficulty: "advanced",
      prompt:
        "Look at this letter and name its five parts in order: heading 'Baraka, Nairobi', then 'Dear Wanjiru,', then 'I am well at school...', then 'Your friend,', then 'Baraka'.",
      answer: text([
        "heading greeting body closing signature",
        "heading, greeting, body, closing, signature",
        "the order is heading greeting body closing signature",
      ]),
      finalAnswer: "Heading, greeting, body, closing, signature",
      steps: [
        ["Identify each part by what it does.", "'Baraka, Nairobi' = heading; 'Dear Wanjiru,' = greeting; message = body; 'Your friend,' = closing; 'Baraka' = signature.", "B1"],
        ["State the parts in the correct order.", "Heading first, signature last.", "A1"],
      ],
      notes: ["Accept any clear listing of the five parts in order."],
    }),
  ],
});

const storySequencePlot = makeConcept({
  slug: "story-sequence-plot",
  title: "Story sequence and plot",
  summary:
    "Every story has a beginning, a middle and an end; order words like first, next, then and finally help us follow it.",
  lesson: {
    objectives: [
      "Name the three parts of a story",
      "Use order words to sequence events",
      "Identify the beginning, middle and end of a story",
    ],
    explanation: [
      "A story has three parts. The beginning tells who is in the story and where it happens. Words like 'Once upon a time' or 'One morning' signal the beginning.",
      "The middle is where the events happen — this is where the problem or challenge appears. The end is where the problem is solved and the characters are safe or happy.",
      "Order words like 'first', 'next', 'then' and 'finally' help us follow events in the right order. If you can retell the story in order, you understand it well.",
    ],
    keyFacts: [
      {
        title: "Three parts",
        statement: "Every story has a beginning, a middle and an end.",
      },
      {
        title: "Beginning",
        statement: "Introduces the characters and the setting.",
      },
      {
        title: "End",
        statement: "Solves the problem and finishes the story.",
      },
      {
        title: "Order words",
        statement: "First, next, then, finally and at last.",
      },
    ],
    workedExample: {
      problem: "'First, Wanjiru woke up. Next, she ate breakfast. Then, she went to school.' Which part of a story is this?",
      diagram: orderWordsTable,
      steps: [
        "The words first, next and then put events in order.",
        "These events could be the middle of a story.",
      ],
      answer: "The middle — it shows what happens.",
    },
    commonMistakes: [
      "Mixing up the middle and the end",
      "Thinking a story can end before the problem is solved",
      "Ignoring order words and guessing the sequence",
    ],
    realLifeLink:
      "You use story order when you tell a friend what happened today, and when you follow instructions like recipes.",
    diagrams: [storyArc, orderWordsTable, img(LANG_IMG.storyteller, "A storyteller sharing a tale")],
  },
  principles: [
    {
      kind: "definition",
      title: "Story parts",
      statement: "A story has a beginning (characters and setting), a middle (events and problem) and an end (solution).",
    },
    {
      kind: "convention",
      title: "Order words",
      statement: "First, next, then, finally and at last show the sequence of events.",
    },
  ],
  questions: [
    q1(
      "e2c-story-01",
      "foundation",
      "What is the first part of every story called?",
      mcq(["the middle", "the end", "the beginning", "the title"], 2),
      "the beginning",
      ["Stories start with a beginning.", "It introduces the characters."],
      storyArc,
    ),
    q1(
      "e2c-story-02",
      "foundation",
      "What is the last part of a story called?",
      mcq(["the beginning", "the end", "the middle", "the cover"], 1),
      "the end",
      ["The end finishes the story.", "It is where the problem is solved."],
    ),
    q1(
      "e2c-story-03",
      "foundation",
      "Where do most of the events of a story happen?",
      mcq(["the beginning", "the end", "the middle", "the cover"], 2),
      "the middle",
      ["The middle holds the events and the problem.", "The beginning and end are shorter."],
      storyArc,
    ),
    q1(
      "e2c-story-04",
      "foundation",
      "Which word means 'after that' in a story?",
      mcq(["first", "next", "finally", "once"], 1),
      "next",
      ["'next' tells us what happens after the first event.", "It is an order word."],
      orderWordsTable,
    ),
    q1(
      "e2c-story-05",
      "foundation",
      "Which order word tells us the story is finished?",
      mcq(["first", "next", "then", "finally"], 3),
      "finally",
      ["'finally' and 'at last' signal the end.", "They come after all other events."],
    ),
    q1(
      "e2c-story-06",
      "foundation",
      "The word 'first' in a story tells us something is the ___.",
      mcq(["end", "start", "middle", "title"], 1),
      "start",
      ["'first' means it happens at the beginning.", "It is the earliest event."],
    ),
    q1(
      "e2c-story-07",
      "foundation",
      "'Once upon a time' usually signals the ___ of a story.",
      mcq(["middle", "end", "beginning", "title"], 2),
      "beginning",
      ["'Once upon a time' opens a story.", "It introduces the characters and place."],
    ),
    q1(
      "e2c-story-08",
      "foundation",
      "'They lived happily ever after' signals the ___ of a story.",
      mcq(["beginning", "middle", "end", "problem"], 2),
      "end",
      ["'happily ever after' tells us the story is over.", "It comes at the end."],
    ),
    q1(
      "e2c-story-09",
      "standard",
      "Put these events in order: (1) Kamau finds his goat, (2) Kamau loses his goat, (3) Kamau looks everywhere. What comes FIRST?",
      mcq(["finds his goat", "loses his goat", "looks everywhere", "gives the goat a name"], 1),
      "loses his goat",
      ["The story starts when the problem happens.", "He can only look for the goat after losing it."],
      sentenceSim(["First", "Kamau", "lost", "his", "goat"]),
    ),
    q1(
      "e2c-story-10",
      "standard",
      "Using the same story — Kamau loses his goat, looks everywhere, finds his goat — what comes LAST?",
      mcq(["loses his goat", "looks everywhere", "finds his goat", "feeds the goat"], 2),
      "finds his goat",
      ["The end solves the problem.", "He finds the goat at the end."],
    ),
    q1(
      "e2c-story-11",
      "standard",
      "Which sentence belongs in the MIDDLE of a story about a lost goat?",
      mcq(
        ["Kamau had a goat called Bobo.", "Bobo ran into the forest and disappeared.", "Kamau found Bobo safe under a tree.", "The story ends."],
        1,
      ),
      "Bobo ran into the forest and disappeared.",
      ["The middle is where the problem happens.", "Losing the goat is the problem of the story."],
    ),
    q1(
      "e2c-story-12",
      "standard",
      "Complete: 'First we woke up. ___ we ate breakfast. ___ we went to school.'",
      mcq(["next, then", "finally, first", "then, next", "at last, finally"], 0),
      "next, then",
      ["The order is: wake up, then breakfast, then school.", "'next' and 'then' show the sequence."],
      orderWordsTable,
    ),
    q1(
      "e2c-story-13",
      "standard",
      "Which event belongs at the BEGINNING of a story?",
      mcq(
        ["The hero saved the village.", "Everyone cheered happily.", "Asha and her brother lived in a small village.", "The problem was finally solved."],
        2,
      ),
      "Asha and her brother lived in a small village.",
      ["The beginning introduces the characters.", "Who is in the story comes first."],
      storyArc,
    ),
    q1(
      "e2c-story-14",
      "standard",
      "Which event belongs at the END of a story?",
      mcq(
        ["The storm began to blow.", "The boat started its journey.", "The sailors packed their bags.", "The sailors reached the island safely."],
        3,
      ),
      "The sailors reached the island safely.",
      ["The end solves the problem.", "Reaching safety is the happy finish."],
    ),
    bq({
      key: "e2c-story-15",
      difficulty: "standard",
      prompt:
        "Put these events in order for the story 'The Lost Shoe': (a) Juma's shoe falls in the river, (b) Juma takes off his shoes to swim, (c) Juma finds a new shoe at the market.",
      answer: text([
        "b a c",
        "b, a, c",
        "takes off shoes shoe falls in river finds new shoe",
        "b then a then c",
      ]),
      finalAnswer: "b, a, c — takes off shoes, shoe falls in river, finds new shoe",
      steps: [
        ["Find what happens first.", "He takes off his shoes to swim — event b.", "B1"],
        ["Then find the problem and the solution.", "Shoe falls in river (a), then he finds a new shoe (c).", "A1"],
      ],
      notes: ["Accept 'b, a, c' or the events written out in order."],
    }),
    q1(
      "e2c-story-16",
      "advanced",
      "Why does a story need a beginning?",
      mcq(
        ["to sell more books", "to introduce the characters and setting", "to make the book longer", "to tell the ending first"],
        1,
      ),
      "to introduce the characters and setting",
      ["The beginning tells who is in the story and where.", "Without it the reader cannot follow."],
    ),
    q1(
      "e2c-story-17",
      "advanced",
      "A story ends with 'The lion and the mouse became best friends.' What part of the story is this?",
      mcq(["the beginning", "the middle", "the end", "the problem"], 2),
      "the end",
      ["The problem is solved and the characters are happy.", "That is the resolution at the end."],
      storyArc,
    ),
    bq({
      key: "e2c-story-18",
      difficulty: "advanced",
      prompt: "Explain the three parts of a story and give one thing that happens in each part.",
      answer: text([
        "beginning characters middle problem end solution",
        "beginning introduces middle events end solves",
        "beginning setting middle events end happy ending",
      ]),
      finalAnswer:
        "Beginning: introduces characters and setting. Middle: events and the problem. End: the problem is solved.",
      steps: [
        ["Name the three parts.", "Beginning, middle and end.", "B1"],
        ["Describe what happens in each.", "Beginning = characters/setting; middle = events/problem; end = solution.", "A1"],
      ],
      notes: ["Any correct description of the three parts scores full marks."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Words at Work                                         */
/* ------------------------------------------------------------------ */

const prefixesSuffixes = makeConcept({
  slug: "prefixes-suffixes",
  title: "Prefixes and suffixes",
  summary:
    "Prefixes like un- and re- go at the start of a word; suffixes like -ing, -ed, -s and -ful go at the end.",
  lesson: {
    objectives: [
      "Tell a prefix from a suffix",
      "Use un- and re- to change word meaning",
      "Use -ing, -ed, -s and -ful at the end of words",
    ],
    explanation: [
      "A prefix is a group of letters added to the START of a word. 'un-' means not: happy becomes unhappy. 're-' means again: do becomes redo, write becomes rewrite.",
      "A suffix is a group of letters added to the END of a word. '-ing' shows an action happening now: walk becomes walking. '-ed' shows something happened before: jump becomes jumped. '-s' makes more than one: cat becomes cats.",
      "'-ful' means full of: help becomes helpful. When you see a new word, look at its start and end to work out its meaning.",
    ],
    keyFacts: [
      {
        title: "Prefix",
        statement: "Letters at the start of a word that change its meaning: un-, re-, dis-.",
      },
      {
        title: "Suffix",
        statement: "Letters at the end of a word: -ing, -ed, -s, -ful.",
      },
      {
        title: "un-",
        statement: "Means not: unhappy = not happy, unlock = open the lock.",
      },
      {
        title: "re-",
        statement: "Means again: redo = do again, rewrite = write again.",
      },
    ],
    workedExample: {
      problem: "What does 'unhappy' mean?",
      diagram: affixTable,
      steps: [
        "un- is a prefix meaning 'not'.",
        "happy means feeling good, so unhappy means not happy.",
      ],
      answer: "not happy",
    },
    commonMistakes: [
      "Mixing up prefix and suffix positions",
      "Forgetting that un- means not",
      "Thinking -ed always adds a syllable",
      "Adding -s to words that already end in s",
    ],
    realLifeLink:
      "You meet prefixes and suffixes in new words every day: unlock, replay, running, played, helpful.",
    diagrams: [affixTable, img(LANG_IMG.readingTree, "A child reading a book")],
  },
  principles: [
    {
      kind: "definition",
      title: "Prefix",
      statement: "A prefix is added to the start of a word to change its meaning.",
    },
    {
      kind: "definition",
      title: "Suffix",
      statement: "A suffix is added to the end of a word to change its meaning or form.",
    },
  ],
  questions: [
    q1(
      "e2c-affix-01",
      "foundation",
      "The prefix 'un-' means ___.",
      mcq(["again", "not", "before", "after"], 1),
      "not",
      ["un- changes a word to its opposite.", "unhappy = not happy."],
      affixTable,
    ),
    q1(
      "e2c-affix-02",
      "foundation",
      "The prefix 're-' means ___.",
      mcq(["not", "before", "again", "big"], 2),
      "again",
      ["re- means do something again.", "redo = do again."],
    ),
    q1(
      "e2c-affix-03",
      "foundation",
      "What does 'unhappy' mean?",
      mcq(["very happy", "not happy", "happy again", "happily"], 1),
      "not happy",
      ["un- means not.", "unhappy = not happy."],
    ),
    q1(
      "e2c-affix-04",
      "foundation",
      "What does 'redo' mean?",
      mcq(["not do", "do again", "do before", "overdo"], 1),
      "do again",
      ["re- means again.", "redo = do again."],
    ),
    q1(
      "e2c-affix-05",
      "foundation",
      "Which word means 'not kind'?",
      mcq(["rekind", "unkind", "kinding", "diskind"], 1),
      "unkind",
      ["un- means not, added to kind.", "unkind = not kind."],
    ),
    q1(
      "e2c-affix-06",
      "foundation",
      "The suffix '-ing' shows an action is ___.",
      mcq(["finished", "happening now", "in the past", "possible"], 1),
      "happening now",
      ["-ing shows the action is happening now.", "walking = walk + ing."],
    ),
    q1(
      "e2c-affix-07",
      "foundation",
      "In 'The boy is walking', what does '-ing' tell us?",
      mcq(["he walked before", "he is walking now", "he will walk", "he cannot walk"], 1),
      "he is walking now",
      ["-ing shows the action happening now.", "is walking = happening now."],
    ),
    q1(
      "e2c-affix-08",
      "foundation",
      "What is the past form of 'jump' using a suffix?",
      mcq(["jumping", "jumper", "jumped", "jumps"], 2),
      "jumped",
      ["-ed shows something happened before.", "jump + ed = jumped."],
    ),
    q1(
      "e2c-affix-09",
      "standard",
      "What does 'cats' mean?",
      mcq(["one cat", "a small cat", "more than one cat", "a cat that jumps"], 2),
      "more than one cat",
      ["-s makes the word plural.", "cats = more than one cat."],
    ),
    q1(
      "e2c-affix-10",
      "standard",
      "'helpful' means ___.",
      mcq(["full of help", "not helpful", "help again", "helping now"], 0),
      "full of help",
      ["-ful means full of.", "helpful = full of help."],
      affixTable,
    ),
    q1(
      "e2c-affix-11",
      "standard",
      "Which word means 'open the lock'?",
      mcq(["relock", "unlock", "locked", "locking"], 1),
      "unlock",
      ["un- means not — to undo the lock.", "unlock = open the lock."],
    ),
    q1(
      "e2c-affix-12",
      "standard",
      "Which word has a PREFIX?",
      mcq(["walking", "rewrite", "jumped", "cats"], 1),
      "rewrite",
      ["re- is added to the start.", "rewrite = write + re-."],
    ),
    q1(
      "e2c-affix-13",
      "standard",
      "Which word has a SUFFIX?",
      mcq(["undo", "preview", "running", "replay"], 2),
      "running",
      ["-ing is added to the end.", "running = run + ing."],
    ),
    q1(
      "e2c-affix-14",
      "standard",
      "'The dog is barking.' What does '-ing' tell us about the barking?",
      mcq(["it happened yesterday", "it is happening now", "it will happen", "it never happens"], 1),
      "it is happening now",
      ["-ing shows the action happening now.", "is barking = happening now."],
    ),
    q1(
      "e2c-affix-15",
      "standard",
      "What does '-ed' usually show?",
      mcq(["an action happening now", "more than one", "an action that already happened", "not doing"], 2),
      "an action that already happened",
      ["-ed shows the past.", "played = played before."],
    ),
    q1(
      "e2c-affix-16",
      "advanced",
      "'dis-' means not, like in 'disagree'. What does 'disagree' mean?",
      mcq(["agree again", "not agree", "agree before", "agree fully"], 1),
      "not agree",
      ["dis- is a prefix meaning not.", "disagree = not agree."],
      affixTable,
    ),
    bq({
      key: "e2c-affix-17",
      difficulty: "advanced",
      prompt: "Write two words that begin with 'un-' and say what each one means.",
      answer: text([
        "unhappy not happy unlock open lock",
        "unclean not clean untie undo tie",
        "unfair not fair unpack open pack",
        "unhappy sad unlock open",
      ]),
      finalAnswer: "e.g. unhappy = not happy; unlock = open the lock",
      steps: [
        ["un- is a prefix meaning 'not' or 'undo'.", "It goes at the start of a word.", "B1"],
        ["Give two correct words with meanings.", "Award 1 mark per correct word with meaning, max 2.", "A1"],
      ],
      notes: ["Accept any reasonable un- words: unclean, unfair, untie, unlock, unhappy."],
    }),
    bq({
      key: "e2c-affix-18",
      difficulty: "advanced",
      prompt: "Explain the difference between a prefix and a suffix, giving one example of each.",
      answer: text([
        "prefix start suffix end",
        "a prefix is at the start and a suffix is at the end",
        "prefix beginning of word suffix end of word",
      ]),
      finalAnswer:
        "A prefix goes at the start of a word (un- in unhappy); a suffix goes at the end (-ing in walking).",
      steps: [
        ["Define each term.", "Prefix = start of word; suffix = end of word.", "B1"],
        ["Give one correct example for each.", "e.g. un- for prefix, -ing for suffix.", "A1"],
      ],
      notes: ["Examples may vary; the positions must be correct."],
    }),
  ],
});

const contractions = makeConcept({
  slug: "contractions",
  title: "Contractions",
  summary:
    "Contractions join two words into one with an apostrophe: I'm, it's, can't, don't and won't.",
  lesson: {
    objectives: [
      "Read common contractions like I'm, it's and can't",
      "Write the two words a contraction stands for",
      "Use contractions correctly in sentences",
    ],
    explanation: [
      "A contraction is two short words joined into one. The apostrophe (') shows where letters were left out. 'I am' becomes 'I'm' — the apostrophe replaces 'a'. 'It is' becomes 'it's'. 'We are' becomes 'we're'.",
      "'cannot' becomes 'can't' — the 'o' is dropped. 'do not' becomes 'don't'. 'will not' becomes 'won't' — this one is irregular and you must memorise it. 'let us' becomes 'let's'.",
      "Contractions make writing and speaking quicker and friendlier. In careful writing, some teachers prefer the full forms, but contractions are fine in friendly stories and letters.",
    ],
    keyFacts: [
      {
        title: "Contraction",
        statement: "Two words joined into one with an apostrophe.",
      },
      {
        title: "Apostrophe",
        statement: "The ' mark shows letters were left out.",
      },
      {
        title: "Common contractions",
        statement: "I'm, it's, we're, can't, don't, won't, let's.",
      },
      {
        title: "Irregular",
        statement: "will not → won't is irregular; cannot → can't drops the o.",
      },
    ],
    workedExample: {
      problem: "What two words does 'can't' stand for?",
      diagram: contractionTable,
      steps: [
        "can't is a contraction.",
        "It stands for cannot — the o is dropped.",
      ],
      answer: "cannot",
    },
    commonMistakes: [
      "Writing 'cant' without the apostrophe",
      "Confusing 'it's' (it is) with 'its' (belonging to it)",
      "Writing 'wont' for will not — the contraction is 'won't'",
      "Forgetting the apostrophe in I'm and don't",
    ],
    realLifeLink:
      "You hear and read contractions in stories, songs, chats and friendly letters every day.",
    diagrams: [contractionTable, img(LANG_IMG.debate, "Children talking together")],
  },
  principles: [
    {
      kind: "definition",
      title: "Contraction",
      statement: "A contraction is two words joined into one with an apostrophe marking the missing letters.",
    },
    {
      kind: "convention",
      title: "Apostrophe",
      statement: "The apostrophe shows which letters were left out of the contraction.",
    },
  ],
  questions: [
    q1(
      "e2c-con-01",
      "foundation",
      "What two words does 'I'm' stand for?",
      mcq(["I am", "I will", "I have", "I do"], 0),
      "I am",
      ["I'm = I + am.", "The apostrophe replaces the a."],
      contractionTable,
    ),
    q1(
      "e2c-con-02",
      "foundation",
      "What two words does 'it's' stand for?",
      mcq(["it has", "it is", "its is", "it was"], 1),
      "it is",
      ["it's = it + is.", "The apostrophe replaces the i."],
    ),
    q1(
      "e2c-con-03",
      "foundation",
      "What does 'can't' stand for?",
      mcq(["can not", "cannot", "could not", "do not"], 1),
      "cannot",
      ["can't is the contraction of cannot.", "The o is dropped and the apostrophe marks it."],
    ),
    q1(
      "e2c-con-04",
      "foundation",
      "What does 'don't' stand for?",
      mcq(["do not", "does not", "did not", "cannot"], 0),
      "do not",
      ["don't = do + not.", "The apostrophe replaces the o."],
    ),
    q1(
      "e2c-con-05",
      "foundation",
      "What does 'won't' stand for?",
      mcq(["will not", "would not", "want not", "was not"], 0),
      "will not",
      ["won't = will + not.", "It is irregular — you must remember it."],
    ),
    q1(
      "e2c-con-06",
      "foundation",
      "What does 'let's' stand for?",
      mcq(["let us", "let is", "lets is", "let has"], 0),
      "let us",
      ["let's = let + us.", "The apostrophe replaces the u."],
    ),
    q1(
      "e2c-con-07",
      "foundation",
      "Which is the contraction of 'cannot'?",
      mcq(["cant", "can't", "cannot", "ca'nt"], 1),
      "can't",
      ["cannot becomes can't.", "The apostrophe replaces the missing o."],
    ),
    q1(
      "e2c-con-08",
      "foundation",
      "Which is the contraction of 'I am'?",
      mcq(["Im", "Iam", "I'm", "I'am"], 2),
      "I'm",
      ["I am becomes I'm.", "The apostrophe replaces the a."],
    ),
    q1(
      "e2c-con-09",
      "standard",
      "What does the apostrophe in a contraction show?",
      mcq(["a question", "missing letters", "a plural", "a full stop"], 1),
      "missing letters",
      ["The ' marks where letters were left out.", "I'm drops the a of am."],
    ),
    q1(
      "e2c-con-10",
      "foundation",
      "'It is raining.' Which is the contraction?",
      mcq(["its raining", "it's raining", "it' raining", "its' raining"], 1),
      "it's raining",
      ["it is becomes it's.", "The apostrophe replaces the i of is."],
    ),
    q1(
      "e2c-con-11",
      "standard",
      "What does 'we're' stand for?",
      mcq(["we will", "we are", "we were", "we have"], 1),
      "we are",
      ["we're = we + are.", "The apostrophe replaces the a."],
    ),
    q1(
      "e2c-con-12",
      "standard",
      "Choose the correct contraction: 'She ___ like rice.' (does not)",
      mcq(["dont", "doesn't", "do'nt", "does'nt"], 1),
      "doesn't",
      ["does not becomes doesn't.", "The apostrophe replaces the o."],
    ),
    q1(
      "e2c-con-13",
      "standard",
      "Which sentence uses a contraction correctly?",
      mcq(
        ["I am happy.", "Im happy.", "I'm happy.", "I'am happy."],
        2,
      ),
      "I'm happy.",
      ["I am becomes I'm with an apostrophe.", "The other options are missing it or wrong."],
    ),
    q1(
      "e2c-con-14",
      "standard",
      "Write the two full words for 'can't'.",
      mcq(["can not", "cannot", "could not", "will not"], 1),
      "cannot",
      ["can't stands for cannot.", "cannot is one word."],
    ),
    q1(
      "e2c-con-15",
      "standard",
      "'They are playing.' Which is the contraction?",
      mcq(["they're playing", "their playing", "thay're playing", "they playing"], 0),
      "they're playing",
      ["they are becomes they're.", "The apostrophe replaces the a."],
    ),
    q1(
      "e2c-con-16",
      "advanced",
      "Why is 'won't' special among contractions?",
      mcq(
        ["it has no apostrophe", "it comes from will not but changes the spelling", "it is the longest contraction", "it is not a contraction"],
        1,
      ),
      "it comes from will not but changes the spelling",
      ["will not becomes won't — an irregular form.", "You must memorise it."],
    ),
    bq({
      key: "e2c-con-17",
      difficulty: "advanced",
      prompt: "Write the contractions for 'I will' and 'you are'.",
      answer: mcq(["I'll and you're", "I will and you are", "I'will and you'are", "Ill and youre"], 0),
      finalAnswer: "I'll and you're",
      steps: [
        ["I will joins to I'll.", "The apostrophe replaces wi.", "B1"],
        ["you are joins to you're.", "The apostrophe replaces a.", "A1"],
      ],
      notes: ["Accept 'I will' written out too, but contractions are expected."],
    }),
    bq({
      key: "e2c-con-18",
      difficulty: "advanced",
      prompt: "Write two sentences, each using a different contraction (for example I'm, can't, don't, won't, let's).",
      answer: text([
        "im going dont worry",
        "i am not coming we are happy",
        "lets play cant run",
        "i will go she is nice",
      ]),
      finalAnswer: "e.g. I'm going to school. / We can't play now.",
      steps: [
        ["Write two complete sentences.", "Each must contain a correct contraction with an apostrophe.", "B1"],
        ["Use two different contractions correctly.", "Award 1 mark for two correct contractions in sentences.", "A1"],
      ],
      notes: ["Accept any correct contractions: I'm, it's, can't, don't, won't, let's, we're, they're, I'll."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const english2ExpandC: StrandSeed = {
  slug: "writing-stories-and-word-parts",
  title: "Writing, Stories and Word Parts",
  subStrands: [
    {
      slug: "writing-and-story-building",
      title: "Writing and Story Building",
      description:
        "Friendly letter format and the three parts of a story.",
      concepts: [friendlyLetterFormat, storySequencePlot],
    },
    {
      slug: "words-at-work",
      title: "Words at Work",
      description:
        "Prefixes and suffixes that build new words, and contractions that join words.",
      concepts: [prefixesSuffixes, contractions],
    },
  ],
};
