import {
  bq,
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

/* KICD Grade 1 English (Lower Primary) — expansion strand.
 * New ground beyond "Phonics and Letters": classroom words and polite
 * language, first sight words, reading simple sentences, and days of
 * the week. Question keys are prefixed "e1a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const classroomTable = table(
  ["Word", "What it names"],
  [
    ["book", "something we read"],
    ["pen", "something we write with"],
    ["chair", "something we sit on"],
    ["bag", "something we carry books in"],
    ["door", "the way into the class"],
  ],
  "Some words we use in the classroom",
);

const politeTable = table(
  ["Word", "When we say it"],
  [
    ["please", "when we ask for something nicely"],
    ["thank you", "when someone helps or gives us something"],
    ["sorry", "when we make a small mistake"],
    ["excuse me", "before we ask a question"],
  ],
  "Polite words and when we use them",
);

const sightTable = table(
  ["Sight word", "What it means"],
  [
    ["I", "me"],
    ["a", "one thing"],
    ["the", "this thing"],
    ["and", "joins two words"],
    ["is", "tells something is true"],
    ["my", "belongs to me"],
  ],
  "First sight words we see in books",
);

const daysTable = table(
  ["Day", "Short name"],
  [
    ["Monday", "Mon"],
    ["Tuesday", "Tue"],
    ["Wednesday", "Wed"],
    ["Thursday", "Thu"],
    ["Friday", "Fri"],
    ["Saturday", "Sat"],
    ["Sunday", "Sun"],
  ],
  "The seven days of the week",
);

const catPoem = passage(
  "poem",
  ["I see a cat.", "The cat is fat.", "It can run.", "I like it."],
  { title: "My Cat", caption: "Read each line slowly." },
);

const aminahProse = passage(
  "prose",
  ["Amina has a red bag.", "She takes it to school.", "She reads her book."],
  { title: "Amina's Bag", caption: "Read the short story." },
);

const weekPoem = passage(
  "poem",
  [
    "Monday, Tuesday, Wednesday,",
    "Thursday, Friday, Saturday, Sunday.",
    "Seven days make one week.",
  ],
  { title: "Days of the Week", caption: "Sing or say it with a friend." },
);

/* ================================================================== */
/* Concept 1: Classroom words                                         */
/* ================================================================== */

const classroomWords = makeConcept({
  slug: "e1a-classroom-words",
  title: "Classroom words",
  summary:
    "Learn and use the names of common things and people in the classroom.",
  lesson: {
    objectives: [
      "Name common things found in a classroom",
      "Use classroom words in simple sentences",
      "Match classroom words to pictures",
    ],
    explanation: [
      "A classroom has many things. We have a board, a door, a window, desks, chairs, books, pens and bags. Each thing has a name, and we call those names words.",
      "In the classroom we also have people. The teacher teaches us. We, the boys and girls who learn, are called pupils. Our friends are pupils too.",
      "Words help us talk about what we see. For example, 'I have a red pen' or 'The teacher writes on the board'.",
    ],
    keyFacts: [
      { title: "Classroom things", statement: "Book, pen, chair, bag and door are classroom words." },
      { title: "People", statement: "The teacher teaches; pupils learn." },
      { title: "Board", statement: "The teacher writes on the board." },
      { title: "Pupil", statement: "A pupil is a boy or girl who learns at school." },
    ],
    workedExample: {
      problem: "Which word names the thing we use to write with?",
      diagram: classroomTable,
      steps: [
        "Look at the table of classroom words.",
        "The word 'pen' names the thing we write with.",
      ],
      answer: "pen",
    },
    commonMistakes: [
      "Saying 'desk' when you mean the whole classroom",
      "Calling the teacher a pupil",
      "Mixing up 'chair' and 'desk'",
    ],
    realLifeLink:
      "You use classroom words every day when you ask for your pen, book or bag.",
    diagrams: [
      classroomTable,
      img(LANG_IMG.library, "A child reading a book in the library"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Classroom word",
      statement:
        "A classroom word is the name of a thing or person found in the classroom, like 'pen' or 'teacher'.",
    },
    {
      kind: "convention",
      title: "Teacher and pupil",
      statement:
        "The teacher teaches the pupils. Pupils are the learners.",
    },
  ],
  questions: [
    q1(
      "e1a-class-01",
      "foundation",
      "Which word names the place where children learn?",
      mcq(["school", "hospital", "market", "farm"], 0),
      "school",
      ["Children learn at school.", "Recall the word for the place of learning."],
    ),
    q1(
      "e1a-class-02",
      "foundation",
      "What do you use to write with?",
      mcq(["pen", "spoon", "ruler", "mat"], 0),
      "pen",
      ["A pen is used for writing.", "Choose the writing tool."],
    ),
    q1(
      "e1a-class-03",
      "foundation",
      "What do you sit on in class?",
      mcq(["chair", "bed", "roof", "gate"], 0),
      "chair",
      ["We sit on a chair.", "Recall the furniture we sit on."],
    ),
    q1(
      "e1a-class-04",
      "foundation",
      "What do you carry your books in?",
      mcq(["bag", "pot", "jug", "net"], 0),
      "bag",
      ["We carry books in a bag.", "Choose the thing for carrying books."],
    ),
    q1(
      "e1a-class-05",
      "foundation",
      "Write the word for something we read.",
      text(["book", "a book", "books"]),
      "book",
      ["We read a book.", "Write the classroom word for something to read."],
    ),
    q1(
      "e1a-class-06",
      "foundation",
      "Who teaches you at school?",
      mcq(["teacher", "doctor", "farmer", "driver"], 0),
      "teacher",
      ["The teacher teaches pupils.", "Name the person who teaches."],
    ),
    q1(
      "e1a-class-07",
      "foundation",
      "Which word names the paper we write on?",
      mcq(["paper", "cloth", "wood", "stone"], 0),
      "paper",
      ["We write on paper.", "Choose the writing surface word."],
    ),
    q1(
      "e1a-class-08",
      "foundation",
      "Which of these is a thing in a classroom?",
      mcq(["pen", "banana", "mango", "carrot"], 0),
      "pen",
      ["A pen is found in a classroom; fruits and vegetables are not.", "Pick the classroom thing."],
    ),
    q1(
      "e1a-class-09",
      "foundation",
      "Write the word for the thing you look out of in class.",
      text(["window", "a window"]),
      "window",
      ["We look out of the window.", "Write the classroom word for it."],
    ),
    q1(
      "e1a-class-10",
      "foundation",
      "What do we call a boy or girl who learns at school?",
      mcq(["pupil", "cook", "driver", "singer"], 0),
      "pupil",
      ["A pupil is a learner.", "Recall the word for a learner."],
      classroomTable,
    ),
    q1(
      "e1a-class-11",
      "foundation",
      "Look at the picture. Which word names the things on the shelves?",
      mcq(["books", "spoons", "shoes", "plates"], 0),
      "books",
      ["The shelves hold books.", "Name what you see in the picture."],
      img(LANG_IMG.library, "A library with shelves of books", "Books are kept on shelves."),
    ),
    q1(
      "e1a-class-12",
      "standard",
      "Which set has only things found in a classroom?",
      mcq(
        [
          "pen, book and ruler",
          "banana, mango and orange",
          "spoon, fork and plate",
          "shirt, shoe and sock",
        ],
        0,
      ),
      "pen, book and ruler",
      ["Pen, book and ruler are classroom things.", "Check each set for classroom items."],
    ),
    q1(
      "e1a-class-13",
      "standard",
      "Write the word for the flat board where the teacher writes.",
      text(["board", "the board", "blackboard"]),
      "board",
      ["The teacher writes on the board.", "Write the classroom word."],
    ),
    q1(
      "e1a-class-14",
      "standard",
      "Amina carries her books in her ___. Which word fits?",
      mcq(["bag", "pot", "jug", "net"], 0),
      "bag",
      ["Books are carried in a bag.", "Choose the carrying word."],
    ),
    bq({
      key: "e1a-class-15",
      difficulty: "standard",
      prompt: "Name two things you find in a classroom.",
      answer: text(["book", "pen", "pencil", "ruler", "chair", "desk", "bag", "door", "window", "board"]),
      finalAnswer: "e.g. book and pen",
      steps: [
        ["Think of things in your classroom.", "List classroom objects.", "B1"],
        ["Name two of them, like book and pen.", "Award 1 mark per correct classroom word, max 2.", "A1"],
      ],
      notes: ["Accept any two correct classroom words."],
    }),
    q1(
      "e1a-class-16",
      "standard",
      "Which word does NOT belong with classroom things?",
      mcq(["book", "pen", "banana", "ruler"], 2),
      "banana",
      ["A banana is food, not a classroom thing.", "Find the odd one out."],
    ),
    q1(
      "e1a-class-17",
      "standard",
      "The teacher writes on the ___. Which word fits?",
      mcq(["board", "floor", "roof", "gate"], 0),
      "board",
      ["Teachers write on the board.", "Choose where the teacher writes."],
    ),
    q1(
      "e1a-class-18",
      "standard",
      "Which sentence uses a classroom word correctly?",
      mcq(
        [
          "Kamau sits on his chair.",
          "Wanjiru reads her shoe.",
          "Otieno writes on his banana.",
          "Akinyi sleeps on her pencil.",
        ],
        0,
      ),
      "Kamau sits on his chair.",
      ["We sit on a chair; the other sentences use words wrongly.", "Check each sentence."],
    ),
    q1(
      "e1a-class-19",
      "standard",
      "Write the word for a long thin thing used to draw straight lines.",
      text(["ruler", "a ruler"]),
      "ruler",
      ["A ruler draws straight lines.", "Write the classroom word."],
    ),
    q1(
      "e1a-class-20",
      "standard",
      "Where does the teacher work every day?",
      mcq(["school", "hospital", "farm", "shop"], 0),
      "school",
      ["The teacher works at school.", "Recall where teachers work."],
    ),
    q1(
      "e1a-class-21",
      "advanced",
      "Which word is the odd one out?",
      mcq(["book", "pen", "car", "ruler"], 2),
      "car",
      ["A car is not a classroom thing; the others are.", "Find the word that does not belong."],
    ),
    bq({
      key: "e1a-class-22",
      difficulty: "advanced",
      prompt: "Write one classroom word that starts with the letter 'd'.",
      answer: text(["desk", "door", "a desk", "a door"]),
      finalAnswer: "desk or door",
      steps: [
        ["Think of classroom things that start with d.", "desk and door start with d.", "B1"],
        ["Write one of them correctly.", "desk or door is correct.", "A1"],
      ],
      notes: ["Accept desk or door."],
    }),
    q1(
      "e1a-class-23",
      "advanced",
      "Otieno opens his ___ to read a story. Which word fits best?",
      mcq(["book", "shoe", "cup", "hat"], 0),
      "book",
      ["We read stories in a book.", "Choose the thing we read."],
    ),
    q1(
      "e1a-class-24",
      "advanced",
      "Which word would you use to complete: 'The ___ helps us learn to read'?",
      mcq(["teacher", "carpet", "net", "sock"], 0),
      "teacher",
      ["The teacher helps us learn.", "Choose the person word."],
    ),
  ],
});

/* ================================================================== */
/* Concept 2: Polite words                                            */
/* ================================================================== */

const politeWords = makeConcept({
  slug: "e1a-polite-words",
  title: "Polite words",
  summary:
    "Learn when and how to say please, thank you, sorry and other polite words.",
  lesson: {
    objectives: [
      "Say please, thank you, sorry and excuse me at the right time",
      "Choose the polite way to ask for something",
      "Use polite words in short sentences",
    ],
    explanation: [
      "Polite words make people happy. When we ask for something nicely, we say 'please'. When someone gives us something or helps us, we say 'thank you'.",
      "If we make a small mistake, like bumping into someone, we say 'sorry'. Before we ask a question, we can say 'excuse me'.",
      "We greet people with 'hello' or 'good morning', and we say 'goodbye' or 'bye' when we leave.",
    ],
    keyFacts: [
      { title: "Please", statement: "Say 'please' when you ask for something nicely." },
      { title: "Thank you", statement: "Say 'thank you' when someone helps or gives you something." },
      { title: "Sorry", statement: "Say 'sorry' when you make a small mistake." },
      { title: "Excuse me", statement: "Say 'excuse me' before you ask a question." },
    ],
    workedExample: {
      problem: "Your friend gives you your book. What do you say?",
      diagram: politeTable,
      steps: [
        "Look at the table of polite words.",
        "We say 'thank you' when someone gives us something.",
      ],
      answer: "thank you",
    },
    commonMistakes: [
      "Saying 'give me' without 'please'",
      "Forgetting to say 'thank you' after help",
      "Saying nothing when you make a mistake",
    ],
    realLifeLink:
      "You use polite words at home, in the market and at school every day.",
    diagrams: [
      politeTable,
      img(LANG_IMG.market, "A friendly market scene in Kenya"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Polite asking",
      statement:
        "We say 'please' when we ask for something, and 'thank you' when we receive it.",
    },
    {
      kind: "principle",
      title: "Being polite",
      statement:
        "Polite words show respect and make people feel good.",
    },
  ],
  questions: [
    q1(
      "e1a-polite-01",
      "foundation",
      "What do you say when someone gives you a gift?",
      mcq(["thank you", "sorry", "hello", "goodbye"], 0),
      "thank you",
      ["We say thank you when we receive something.", "Choose the polite reply."],
    ),
    q1(
      "e1a-polite-02",
      "foundation",
      "What do you say when you want something nicely?",
      mcq(["please", "stop", "run", "shout"], 0),
      "please",
      ["Please makes a request polite.", "Choose the asking word."],
    ),
    q1(
      "e1a-polite-03",
      "foundation",
      "What do you say when you bump into someone by accident?",
      mcq(["sorry", "hello", "thank you", "goodbye"], 0),
      "sorry",
      ["Sorry is for small mistakes.", "Choose the apology word."],
    ),
    q1(
      "e1a-polite-04",
      "foundation",
      "What do you say in the morning to your teacher?",
      mcq(["good morning", "goodbye", "sorry", "please"], 0),
      "good morning",
      ["We greet people in the morning.", "Choose the greeting."],
    ),
    q1(
      "e1a-polite-05",
      "foundation",
      "Write the polite word that means 'I am sorry'.",
      text(["sorry", "i am sorry", "im sorry"]),
      "sorry",
      ["Sorry means I am sorry.", "Write the polite word."],
    ),
    q1(
      "e1a-polite-06",
      "foundation",
      "Write the word you say when you leave.",
      text(["goodbye", "bye", "good bye"]),
      "goodbye",
      ["We say goodbye when we leave.", "Write the leaving word."],
    ),
    q1(
      "e1a-polite-07",
      "foundation",
      "Which word means the same as 'hello'?",
      mcq(["hi", "bye", "no", "stop"], 0),
      "hi",
      ["Hi is another greeting like hello.", "Choose the matching greeting."],
    ),
    q1(
      "e1a-polite-08",
      "foundation",
      "What do you say before asking a question in class?",
      mcq(["excuse me", "hello", "goodbye", "please"], 0),
      "excuse me",
      ["Excuse me comes before a question.", "Choose the attention word."],
    ),
    q1(
      "e1a-polite-09",
      "foundation",
      "The seller gives you your change. What do you say?",
      mcq(["thank you", "sorry", "hello", "stop"], 0),
      "thank you",
      ["We thank people who give us things.", "Choose the polite reply."],
      img(LANG_IMG.market, "A market stall in Kenya", "Buyers thank sellers politely."),
    ),
    q1(
      "e1a-polite-10",
      "foundation",
      "What do you say when you make a mistake?",
      mcq(["sorry", "please", "thank you", "hello"], 0),
      "sorry",
      ["Sorry is said after a mistake.", "Choose the apology word."],
    ),
    q1(
      "e1a-polite-11",
      "standard",
      "Which is the polite way to ask for water?",
      mcq(
        [
          "Can I have some water, please?",
          "Water! Now!",
          "Give me water.",
          "I want water, hurry.",
        ],
        0,
      ),
      "Can I have some water, please?",
      ["The polite request uses 'please'.", "Choose the polite sentence."],
    ),
    q1(
      "e1a-polite-12",
      "standard",
      "Which word makes a request polite?",
      mcq(["please", "banana", "quickly", "loudly"], 0),
      "please",
      ["Please makes requests polite.", "Choose the polite word."],
    ),
    bq({
      key: "e1a-polite-13",
      difficulty: "standard",
      prompt: "Write two polite words.",
      answer: text(["please", "thank you", "sorry", "hello", "goodbye", "excuse me"]),
      finalAnswer: "e.g. please and thank you",
      steps: [
        ["Think of polite words.", "please, thank you, sorry and more.", "B1"],
        ["Write two of them, like please and thank you.", "Award 1 mark per polite word, max 2.", "A1"],
      ],
      notes: ["Accept any two polite words."],
    }),
    q1(
      "e1a-polite-14",
      "standard",
      "Which sentence is polite?",
      mcq(
        [
          "May I borrow your ruler, please?",
          "Give me your ruler!",
          "Your ruler is mine now.",
          "Ruler! Now!",
        ],
        0,
      ),
      "May I borrow your ruler, please?",
      ["Polite sentences use may I and please.", "Choose the polite sentence."],
    ),
    q1(
      "e1a-polite-15",
      "standard",
      "Write a polite word you say after someone helps you.",
      text(["thank you", "thanks", "thankyou"]),
      "thank you",
      ["We say thank you after help.", "Write the polite word."],
    ),
    q1(
      "e1a-polite-16",
      "standard",
      "Why do we say please and thank you?",
      mcq(
        ["to show we are polite", "to make people angry", "to go faster", "because we must shout"],
        0,
      ),
      "to show we are polite",
      ["Polite words show respect.", "Choose the reason."],
    ),
    q1(
      "e1a-polite-17",
      "standard",
      "Put the tiles in order. Which sentence is polite?",
      mcq(
        ["Thank you very much.", "You thank much very.", "Much thank you very.", "Very much thank you."],
        0,
      ),
      "Thank you very much.",
      ["The words go: Thank you very much.", "Order the polite sentence."],
      sentenceSim(["Thank", "you", "very", "much."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1a-polite-18",
      "standard",
      "What do you say when you receive a birthday gift?",
      mcq(["thank you", "sorry", "goodbye", "hello"], 0),
      "thank you",
      ["We thank people for gifts.", "Choose the polite reply."],
    ),
    q1(
      "e1a-polite-19",
      "standard",
      "Write the polite word you say when you need someone's attention.",
      text(["excuse me", "excuseme"]),
      "excuse me",
      ["Excuse me gets attention politely.", "Write the polite phrase."],
    ),
    q1(
      "e1a-polite-20",
      "standard",
      "Which pair are both polite words?",
      mcq(
        ["please, thank you", "banana, mango", "run, jump", "big, small"],
        0,
      ),
      "please, thank you",
      ["Please and thank you are polite words.", "Check each pair."],
    ),
    q1(
      "e1a-polite-21",
      "advanced",
      "Which request is the most polite?",
      mcq(
        [
          "Please may I have some water?",
          "Water now!",
          "I am taking your water.",
          "Water, water, water!",
        ],
        0,
      ),
      "Please may I have some water?",
      ["The most polite request uses please and may I.", "Compare the requests."],
    ),
    bq({
      key: "e1a-polite-22",
      difficulty: "advanced",
      prompt: "Write a polite sentence asking for a pen.",
      answer: text([
        "please may i have a pen",
        "can i have a pen please",
        "may i borrow a pen please",
        "may i have a pen please",
        "please give me a pen",
      ]),
      finalAnswer: "e.g. Please may I have a pen?",
      steps: [
        ["A polite request uses please or may I.", "Choose a polite opener.", "B1"],
        ["Write a complete sentence asking for a pen.", "Any polite request for a pen is correct.", "A1"],
      ],
      notes: ["Accept any polite request for a pen."],
    }),
    q1(
      "e1a-polite-23",
      "advanced",
      "Otieno says 'Sorry' after knocking over a cup. Why is this good?",
      mcq(
        ["it shows he is polite", "it makes the cup whole", "it is faster", "it is funny"],
        0,
      ),
      "it shows he is polite",
      ["Sorry shows respect after a mistake.", "Choose the reason it is good."],
    ),
    q1(
      "e1a-polite-24",
      "advanced",
      "Which word completes: '___ me, teacher. I have a question.'",
      mcq(["Excuse", "Thank", "Sorry", "Please"], 0),
      "Excuse",
      ["'Excuse me' comes before a question.", "Choose the polite opener."],
    ),
  ],
});

/* ================================================================== */
/* Concept 3: First sight words                                       */
/* ================================================================== */

const sightWords = makeConcept({
  slug: "e1a-sight-words",
  title: "First sight words",
  summary:
    "Learn to recognise sight words like I, a, the, and, is and my.",
  lesson: {
    objectives: [
      "Recognise common sight words in books",
      "Use sight words to make simple sentences",
      "Read sentences that use sight words",
    ],
    explanation: [
      "Some words we see so often that we learn them by sight. These are called sight words. The first ones are I, a, the, and, is, my and to.",
      "The word 'I' always has a capital letter because it means 'me'. The word 'a' names one thing, like 'a cat'. The word 'the' names a thing we know, like 'the sun'.",
      "Sight words help us read fast. In 'I see a cat', all the words are sight words or easy words.",
    ],
    keyFacts: [
      { title: "I", statement: "'I' means me and is always written with a capital letter." },
      { title: "a", statement: "'a' names one thing, like 'a dog'." },
      { title: "the", statement: "'the' names a thing we know, like 'the book'." },
      { title: "and", statement: "'and' joins two words or two sentences." },
    ],
    workedExample: {
      problem: "Which sight word completes: '___ see a cat.'?",
      diagram: sightTable,
      steps: [
        "Look at the sentence: the missing word means 'me'.",
        "The word 'I' means me, so the sentence is 'I see a cat.'",
      ],
      answer: "I",
    },
    commonMistakes: [
      "Writing 'i' without a capital letter",
      "Mixing up 'a' and 'the'",
      "Reading 'and' as 'end'",
    ],
    realLifeLink:
      "Sight words are in every book you read, so learning them makes reading easy.",
    diagrams: [
      sightTable,
      catPoem,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sight word",
      statement:
        "A sight word is a word we learn to recognise quickly without sounding it out.",
    },
    {
      kind: "convention",
      title: "Capital I",
      statement: "The word 'I' is always written with a capital letter.",
    },
  ],
  questions: [
    q1(
      "e1a-sight-01",
      "foundation",
      "Which small word means 'me'?",
      mcq(["I", "a", "the", "and"], 0),
      "I",
      ["I means me.", "Choose the word for me."],
    ),
    q1(
      "e1a-sight-02",
      "foundation",
      "Which word do we use before one thing, like '___ cat'?",
      mcq(["a", "the", "is", "to"], 0),
      "a",
      ["'a' names one thing.", "Choose the word for one thing."],
    ),
    q1(
      "e1a-sight-03",
      "foundation",
      "Which word joins two words, like 'cat ___ dog'?",
      mcq(["and", "the", "is", "I"], 0),
      "and",
      ["'and' joins words.", "Choose the joining word."],
    ),
    q1(
      "e1a-sight-04",
      "foundation",
      "Which word tells us something is true: 'The sun ___ hot.'?",
      mcq(["is", "and", "a", "my"], 0),
      "is",
      ["'is' tells that something is true.", "Choose the true word."],
    ),
    q1(
      "e1a-sight-05",
      "foundation",
      "Which word means 'belongs to me': '___ book'?",
      mcq(["my", "the", "and", "is"], 0),
      "my",
      ["'my' shows something belongs to me.", "Choose the belonging word."],
    ),
    q1(
      "e1a-sight-06",
      "foundation",
      "Which word do we use to say where we go: 'I go ___ school.'?",
      mcq(["to", "and", "the", "is"], 0),
      "to",
      ["'to' shows where we go.", "Choose the going word."],
    ),
    q1(
      "e1a-sight-07",
      "foundation",
      "Write the small word that means 'me'.",
      text(["I", "i"]),
      "I",
      ["I means me and has a capital letter.", "Write the sight word."],
    ),
    q1(
      "e1a-sight-08",
      "foundation",
      "Which of these is a sight word?",
      mcq(["the", "mango", "banana", "orange"], 0),
      "the",
      ["'the' is a sight word; the others are food words.", "Find the sight word."],
    ),
    q1(
      "e1a-sight-09",
      "foundation",
      "Which word completes: '___ am Wanjiru.'?",
      mcq(["I", "The", "And", "A"], 0),
      "I",
      ["'I am' tells who we are.", "Choose the word for me."],
    ),
    q1(
      "e1a-sight-10",
      "foundation",
      "Write the word that joins two names: 'Amina ___ Otieno'.",
      text(["and", "And"]),
      "and",
      ["'and' joins two names.", "Write the joining word."],
    ),
    q1(
      "e1a-sight-11",
      "foundation",
      "Which word completes: '___ name is Amina.'?",
      mcq(["My", "The", "And", "Is"], 0),
      "My",
      ["'My name' tells whose name it is.", "Choose the belonging word."],
    ),
    q1(
      "e1a-sight-12",
      "foundation",
      "Read the poem. Which word is in the first line?",
      mcq(["see", "and", "is", "my"], 0),
      "see",
      ["The first line is 'I see a cat.'", "Find the word in line one."],
      catPoem,
    ),
    q1(
      "e1a-sight-13",
      "standard",
      "Which sentence uses the word 'the' correctly?",
      mcq(
        ["The sun is hot.", "And sun is hot.", "I the sun.", "My is hot."],
        0,
      ),
      "The sun is hot.",
      ["'The sun' names something we know.", "Check the sentences."],
    ),
    q1(
      "e1a-sight-14",
      "standard",
      "Which word completes: 'The dog ___ big.'?",
      mcq(["is", "and", "a", "to"], 0),
      "is",
      ["'is' tells that something is true.", "Choose the true word."],
    ),
    q1(
      "e1a-sight-15",
      "standard",
      "Which word completes: 'I have a pen ___ a pencil.'?",
      mcq(["and", "is", "the", "my"], 0),
      "and",
      ["'and' joins two things.", "Choose the joining word."],
    ),
    q1(
      "e1a-sight-16",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        ["I see a cat.", "I see cat a.", "See I a cat.", "I a see cat."],
        0,
      ),
      "I see a cat.",
      ["The words go: I see a cat.", "Order the sentence."],
      sentenceSim(["I", "see", "a", "cat."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    bq({
      key: "e1a-sight-17",
      difficulty: "standard",
      prompt: "Write a sentence using the word 'and'.",
      answer: text([
        "i like cats and dogs",
        "i see a cat and a dog",
        "i have a pen and a book",
        "amina and otieno play",
        "i like bread and milk",
      ]),
      finalAnswer: "e.g. I like cats and dogs.",
      steps: [
        ["A sentence tells something complete.", "Think of something you like or do.", "B1"],
        ["Use 'and' to join two things in the sentence.", "Any sensible sentence with 'and' is correct.", "A1"],
      ],
      notes: ["Accept any short sentence that uses 'and' correctly."],
    }),
    q1(
      "e1a-sight-18",
      "standard",
      "Which group of words are all sight words?",
      mcq(
        ["I, a, the", "mango, banana, orange", "quickly, slowly, fast", "blue, red, green"],
        0,
      ),
      "I, a, the",
      ["I, a and the are sight words.", "Check each group."],
    ),
    q1(
      "e1a-sight-19",
      "standard",
      "Write the word that names one thing: 'I have ___ pen.'",
      text(["a", "A"]),
      "a",
      ["'a' names one thing.", "Write the sight word."],
    ),
    q1(
      "e1a-sight-20",
      "standard",
      "In 'I go to school', what does 'to' tell us?",
      mcq(
        ["where we go", "who we are", "what we like", "when we sleep"],
        0,
      ),
      "where we go",
      ["'to' shows the place we go.", "Think about 'go to'."],
    ),
    q1(
      "e1a-sight-21",
      "advanced",
      "Which sentence is written best?",
      mcq(
        ["I see a bird.", "I a bird see.", "See I a bird.", "Bird see a I."],
        0,
      ),
      "I see a bird.",
      ["The words must be in the right order.", "Check the word order."],
    ),
    bq({
      key: "e1a-sight-22",
      difficulty: "advanced",
      prompt: "Write a sentence with the words 'I', 'see' and 'a'.",
      answer: text([
        "i see a cat",
        "i see a dog",
        "i see a bird",
        "i see a hen",
        "i see a cow",
      ]),
      finalAnswer: "e.g. I see a cat.",
      steps: [
        ["Start the sentence with I.", "I is the word for me.", "B1"],
        ["Use see and a to make a correct sentence.", "e.g. I see a cat.", "A1"],
      ],
      notes: ["Accept any 'I see a ...' sentence."],
    }),
    q1(
      "e1a-sight-23",
      "advanced",
      "Which word completes: '___ is my bag.'?",
      mcq(["My", "The", "And", "A"], 0),
      "My",
      ["'My is my bag' shows it belongs to me.", "Choose the belonging word."],
    ),
    q1(
      "e1a-sight-24",
      "advanced",
      "Read the poem. How many lines does it have?",
      mcq(["four", "two", "three", "five"], 0),
      "four",
      ["Count the lines: I see a cat / The cat is fat / It can run / I like it.", "Count the poem lines."],
      catPoem,
    ),
  ],
});

/* ================================================================== */
/* Concept 4: Reading simple sentences                                 */
/* ================================================================== */

const simpleSentences = makeConcept({
  slug: "e1a-simple-sentences",
  title: "Reading simple sentences",
  summary:
    "Read simple sentences and learn about capital letters, full stops and word order.",
  lesson: {
    objectives: [
      "Read short sentences aloud",
      "Spot capital letters and full stops",
      "Put words in the right order to make a sentence",
    ],
    explanation: [
      "A sentence tells something complete, like 'The cat sat.' It starts with a capital letter and ends with a full stop.",
      "The word 'I' always has a capital letter. Names of people and places, like Amina and Kenya, also start with capital letters.",
      "Words in a sentence must be in the right order. 'I see a cat' is correct, but 'see a cat I' is not.",
    ],
    keyFacts: [
      { title: "Capital letter", statement: "Every sentence starts with a capital letter." },
      { title: "Full stop", statement: "Every sentence ends with a full stop (.)." },
      { title: "Capital I", statement: "The word 'I' always has a capital letter." },
      { title: "Word order", statement: "Words must be in the right order to make sense." },
    ],
    workedExample: {
      problem: "Is this written correctly: 'the dog ran.'?",
      diagram: passage(
        "prose",
        ["the dog ran."],
        { title: "Check the sentence", caption: "Capital letter and full stop" },
      ),
      steps: [
        "A sentence must start with a capital letter.",
        "'the' should be 'The', so it should read 'The dog ran.'",
      ],
      answer: "The dog ran.",
    },
    commonMistakes: [
      "Starting a sentence with a small letter",
      "Forgetting the full stop at the end",
      "Putting words in the wrong order",
    ],
    realLifeLink:
      "You read sentences on signs, books, messages and your school report.",
    diagrams: [
      passage(
        "prose",
        ["I see a hen.", "The hen is big.", "It can run fast."],
        { title: "A short story", caption: "Read each sentence slowly." },
      ),
      sentenceSim(["The", "dog", "is", "big."], {
        hint: "Put the words in order to make a sentence.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Sentence marks",
      statement:
        "A sentence starts with a capital letter and ends with a full stop.",
    },
    {
      kind: "principle",
      title: "Word order",
      statement:
        "Words must be in the correct order for a sentence to make sense.",
    },
  ],
  questions: [
    q1(
      "e1a-sent-01",
      "foundation",
      "What mark do we put at the end of a sentence?",
      mcq(["full stop", "comma", "colon", "dash"], 0),
      "full stop",
      ["Sentences end with a full stop.", "Choose the end mark."],
    ),
    q1(
      "e1a-sent-02",
      "foundation",
      "Which letter is always written as a capital?",
      mcq(["I", "a", "the", "and"], 0),
      "I",
      ["The word 'I' always has a capital letter.", "Choose the capital word."],
    ),
    q1(
      "e1a-sent-03",
      "foundation",
      "Which sentence has a capital letter at the start?",
      mcq(
        ["The cat sat.", "the cat sat.", "the Cat sat.", "the cat Sat."],
        0,
      ),
      "The cat sat.",
      ["The first word of a sentence starts with a capital.", "Check the start of each sentence."],
    ),
    q1(
      "e1a-sent-04",
      "foundation",
      "Which group of words is a sentence?",
      mcq(
        ["I run fast.", "running very fast", "the big red", "quickly to school"],
        0,
      ),
      "I run fast.",
      ["A sentence tells something complete.", "Find the complete group."],
    ),
    q1(
      "e1a-sent-05",
      "foundation",
      "How many words are in 'I see a bird.'?",
      mcq(["four", "three", "five", "two"], 0),
      "four",
      ["I / see / a / bird = four words.", "Count the words."],
    ),
    q1(
      "e1a-sent-06",
      "foundation",
      "Write the mark we put at the end of 'I like milk.'",
      text([".", "full stop", "fullstop"]),
      ".",
      ["A sentence ends with a full stop.", "Write the full stop."],
    ),
    q1(
      "e1a-sent-07",
      "foundation",
      "Which sentence ends correctly?",
      mcq(
        ["I like milk.", "I like milk", "I like, milk.", "I like milk!"],
        0,
      ),
      "I like milk.",
      ["A sentence ends with a full stop.", "Check the ending."],
    ),
    q1(
      "e1a-sent-08",
      "foundation",
      "Which word always starts with a capital letter?",
      mcq(["Monday", "cat", "run", "and"], 0),
      "Monday",
      ["Names of days start with capitals.", "Choose the capital word."],
    ),
    q1(
      "e1a-sent-09",
      "foundation",
      "Read the passage. What colour is Amina's bag?",
      mcq(["red", "blue", "green", "yellow"], 0),
      "red",
      ["The passage says 'Amina has a red bag.'", "Find the colour in the story."],
      aminahProse,
    ),
    q1(
      "e1a-sent-10",
      "foundation",
      "Read the passage. Where does Amina take her bag?",
      mcq(["school", "market", "river", "farm"], 0),
      "school",
      ["The passage says 'She takes it to school.'", "Find the place in the story."],
      aminahProse,
    ),
    q1(
      "e1a-sent-11",
      "foundation",
      "Which group of words tells something complete?",
      mcq(
        ["The dog barks.", "barks the dog loud", "the very loud", "running fast"],
        0,
      ),
      "The dog barks.",
      ["A complete sentence has subject and verb in order.", "Find the complete one."],
    ),
    q1(
      "e1a-sent-12",
      "standard",
      "Which sentence is written correctly?",
      mcq(
        [
          "My dog is big.",
          "my dog is big.",
          "My dog is big",
          "my Dog is Big.",
        ],
        0,
      ),
      "My dog is big.",
      ["It needs a capital start and a full stop.", "Check the marks."],
    ),
    q1(
      "e1a-sent-13",
      "standard",
      "Put the words in order. Which sentence is correct?",
      mcq(
        [
          "The sun is hot.",
          "The hot is sun.",
          "Sun hot the is.",
          "Is hot the sun.",
        ],
        0,
      ),
      "The sun is hot.",
      ["The correct order is 'The sun is hot.'", "Order the words."],
      sentenceSim(["The", "sun", "is", "hot."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    bq({
      key: "e1a-sent-14",
      difficulty: "standard",
      prompt: "Write one complete sentence about school.",
      answer: text([
        "i go to school",
        "i like my school",
        "my school is big",
        "i read at school",
        "i play at school",
        "the teacher is kind",
      ]),
      finalAnswer: "e.g. I go to school.",
      steps: [
        ["A sentence needs a capital letter and a full stop.", "Start with a capital, end with a dot.", "B1"],
        ["Write a complete sentence about school.", "Any sensible school sentence is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence about school."],
    }),
    q1(
      "e1a-sent-15",
      "standard",
      "Which sentence has both a capital letter and a full stop?",
      mcq(
        ["The rain fell.", "the rain fell", "the Rain Fell.", "the rain fell!"],
        0,
      ),
      "The rain fell.",
      ["It needs capital T and a full stop.", "Check both marks."],
    ),
    q1(
      "e1a-sent-16",
      "standard",
      "Read the passage. What do Baraka and the writer do?",
      mcq(
        ["play football", "eat rice", "read books", "swim"],
        0,
      ),
      "play football",
      ["The passage says 'We play football.'", "Find the action in the story."],
      passage(
        "prose",
        ["Baraka is my friend.", "We play football."],
        { title: "My Friend", caption: "Read the short story." },
      ),
    ),
    q1(
      "e1a-sent-17",
      "standard",
      "Which word should be a capital letter in 'i like milk'?",
      mcq(["i", "like", "milk", "the"], 0),
      "i",
      ["'I' always has a capital letter.", "Find the word for me."],
    ),
    q1(
      "e1a-sent-18",
      "standard",
      "Write a sentence about your teacher.",
      text([
        "my teacher is kind",
        "i like my teacher",
        "my teacher teaches well",
        "the teacher helps us",
        "my teacher is nice",
      ]),
      "e.g. My teacher is kind.",
      ["Write a complete sentence about the teacher.", "Any sensible sentence works."],
    ),
    q1(
      "e1a-sent-19",
      "standard",
      "Which sentence has the words in the right order?",
      mcq(
        [
          "I see a hen.",
          "See I hen a.",
          "A see I hen.",
          "I hen see a.",
        ],
        0,
      ),
      "I see a hen.",
      ["The correct order is 'I see a hen.'", "Check the word order."],
    ),
    q1(
      "e1a-sent-20",
      "standard",
      "Put the tiles in order. Which sentence do they make?",
      mcq(
        ["I like my school.", "Like I school my.", "My I like school.", "School like my I."],
        0,
      ),
      "I like my school.",
      ["The words go: I like my school.", "Order the tiles."],
      sentenceSim(["I", "like", "my", "school."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1a-sent-21",
      "advanced",
      "Which sentence tells a complete idea?",
      mcq(
        ["The baby cried.", "cried the baby loud", "the very loud", "baby cried the"],
        0,
      ),
      "The baby cried.",
      ["A complete sentence makes sense.", "Find the sensible one."],
    ),
    bq({
      key: "e1a-sent-22",
      difficulty: "advanced",
      prompt: "Write a sentence that starts with the word 'The'.",
      answer: text([
        "the sun is hot",
        "the cat is fat",
        "the dog can run",
        "the bird can fly",
        "the rain is wet",
      ]),
      finalAnswer: "e.g. The sun is hot.",
      steps: [
        ["Start the sentence with 'The'.", "The is the first word.", "B1"],
        ["Write a complete sentence with a full stop.", "Any 'The ...' sentence is correct.", "A1"],
      ],
      notes: ["Accept any complete sentence starting with 'The'."],
    }),
    q1(
      "e1a-sent-23",
      "advanced",
      "Read: 'Wanjiru sees a hen.' What does Wanjiru see?",
      mcq(["a hen", "a cow", "a dog", "a goat"], 0),
      "a hen",
      ["The sentence says she sees a hen.", "Find the animal in the sentence."],
    ),
    q1(
      "e1a-sent-24",
      "advanced",
      "Which is NOT a sentence?",
      mcq(
        ["under the big tree", "I like trees.", "The bird sings.", "We go home."],
        0,
      ),
      "under the big tree",
      ["'Under the big tree' is not a complete sentence.", "Find the incomplete group."],
    ),
  ],
});

/* ================================================================== */
/* Concept 5: Days of the week                                        */
/* ================================================================== */

const daysOfWeek = makeConcept({
  slug: "e1a-days-of-week",
  title: "Days of the week",
  summary:
    "Learn the seven days of the week and words like today, tomorrow and yesterday.",
  lesson: {
    objectives: [
      "Name the seven days of the week in order",
      "Use today, tomorrow and yesterday",
      "Tell which days are school days and weekend days",
    ],
    explanation: [
      "There are seven days in a week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. The week starts on Monday.",
      "Today is the day we are in now. Tomorrow is the day after today. Yesterday is the day before today.",
      "Children go to school from Monday to Friday. Saturday and Sunday are the weekend, when many people rest.",
    ],
    keyFacts: [
      { title: "Seven days", statement: "A week has seven days." },
      { title: "Order", statement: "The week starts on Monday and ends on Sunday." },
      { title: "Today", statement: "Today is the day we are in now." },
      { title: "Weekend", statement: "Saturday and Sunday are weekend days." },
    ],
    workedExample: {
      problem: "What day comes after Monday?",
      diagram: daysTable,
      steps: [
        "Look at the table of days.",
        "The day after Monday is Tuesday.",
      ],
      answer: "Tuesday",
    },
    commonMistakes: [
      "Starting the week on Sunday",
      "Mixing up yesterday and tomorrow",
      "Forgetting there are seven days",
    ],
    realLifeLink:
      "We use days of the week to plan school, market days and rest days.",
    diagrams: [
      daysTable,
      weekPoem,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Days order",
      statement:
        "The days go Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
    },
    {
      kind: "definition",
      title: "Week",
      statement: "A week has seven days.",
    },
  ],
  questions: [
    q1(
      "e1a-days-01",
      "foundation",
      "How many days are in a week?",
      mcq(["seven", "five", "six", "eight"], 0),
      "seven",
      ["A week has seven days.", "Count the days."],
    ),
    q1(
      "e1a-days-02",
      "foundation",
      "What is the first day of the week?",
      mcq(["Monday", "Sunday", "Saturday", "Friday"], 0),
      "Monday",
      ["The week starts on Monday.", "Choose the first day."],
    ),
    q1(
      "e1a-days-03",
      "foundation",
      "What day comes after Monday?",
      mcq(["Tuesday", "Wednesday", "Sunday", "Friday"], 0),
      "Tuesday",
      ["Tuesday follows Monday.", "Look at the days table."],
      daysTable,
    ),
    q1(
      "e1a-days-04",
      "foundation",
      "What day comes before Friday?",
      mcq(["Thursday", "Wednesday", "Saturday", "Monday"], 0),
      "Thursday",
      ["Thursday comes before Friday.", "Look at the days table."],
    ),
    q1(
      "e1a-days-05",
      "foundation",
      "What do we call the day after today?",
      mcq(["tomorrow", "yesterday", "Monday", "week"], 0),
      "tomorrow",
      ["Tomorrow is the day after today.", "Choose the time word."],
    ),
    q1(
      "e1a-days-06",
      "foundation",
      "What do we call the day before today?",
      mcq(["yesterday", "tomorrow", "Sunday", "month"], 0),
      "yesterday",
      ["Yesterday is the day before today.", "Choose the time word."],
    ),
    q1(
      "e1a-days-07",
      "foundation",
      "Which day comes between Wednesday and Friday?",
      mcq(["Thursday", "Tuesday", "Saturday", "Monday"], 0),
      "Thursday",
      ["Thursday sits between Wednesday and Friday.", "Check the days table."],
    ),
    q1(
      "e1a-days-08",
      "foundation",
      "On which days do many people rest?",
      mcq(
        ["Saturday and Sunday", "Monday and Tuesday", "Wednesday and Thursday", "Friday and Saturday"],
        0,
      ),
      "Saturday and Sunday",
      ["Saturday and Sunday are the weekend.", "Choose the rest days."],
    ),
    q1(
      "e1a-days-09",
      "foundation",
      "Write the day that comes after Sunday.",
      text(["Monday", "monday"]),
      "Monday",
      ["After Sunday the week starts again on Monday.", "Write the day."],
    ),
    q1(
      "e1a-days-10",
      "foundation",
      "What day comes after Saturday?",
      mcq(["Sunday", "Monday", "Friday", "Thursday"], 0),
      "Sunday",
      ["Sunday follows Saturday.", "Look at the days table."],
    ),
    q1(
      "e1a-days-11",
      "foundation",
      "Write the day that comes between Tuesday and Thursday.",
      text(["Wednesday", "wednesday"]),
      "Wednesday",
      ["Wednesday sits between Tuesday and Thursday.", "Write the day."],
    ),
    q1(
      "e1a-days-12",
      "foundation",
      "Which is a weekend day?",
      mcq(["Saturday", "Monday", "Tuesday", "Wednesday"], 0),
      "Saturday",
      ["Saturday is a weekend day.", "Choose the rest day."],
    ),
    q1(
      "e1a-days-13",
      "standard",
      "If today is Tuesday, what day was yesterday?",
      mcq(["Monday", "Wednesday", "Sunday", "Friday"], 0),
      "Monday",
      ["The day before Tuesday is Monday.", "Work out yesterday."],
    ),
    q1(
      "e1a-days-14",
      "standard",
      "If today is Thursday, what day is tomorrow?",
      mcq(["Friday", "Wednesday", "Monday", "Sunday"], 0),
      "Friday",
      ["The day after Thursday is Friday.", "Work out tomorrow."],
    ),
    bq({
      key: "e1a-days-15",
      difficulty: "standard",
      prompt: "Name two days of the week.",
      answer: text(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]),
      finalAnswer: "e.g. Monday and Friday",
      steps: [
        ["Think of days of the week.", "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.", "B1"],
        ["Name two different days.", "Award 1 mark per correct day, max 2.", "A1"],
      ],
      notes: ["Accept any two days of the week."],
    }),
    q1(
      "e1a-days-16",
      "standard",
      "Which days do children go to school?",
      mcq(
        ["Monday to Friday", "Saturday and Sunday", "only Sunday", "only Saturday"],
        0,
      ),
      "Monday to Friday",
      ["School days are Monday to Friday.", "Choose the school days."],
    ),
    q1(
      "e1a-days-17",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        ["Today is Monday.", "Is today Monday.", "Monday today is.", "Today Monday is."],
        0,
      ),
      "Today is Monday.",
      ["The words go: Today is Monday.", "Order the sentence."],
      sentenceSim(["Today", "is", "Monday."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1a-days-18",
      "standard",
      "Read the poem. How many days does it name?",
      mcq(["seven", "five", "six", "four"], 0),
      "seven",
      ["The poem names Monday to Sunday: seven days.", "Count the days in the poem."],
      weekPoem,
    ),
    q1(
      "e1a-days-19",
      "standard",
      "Which day comes two days after Monday?",
      mcq(["Wednesday", "Tuesday", "Thursday", "Friday"], 0),
      "Wednesday",
      ["Monday + 1 = Tuesday, + 1 = Wednesday.", "Count two days after Monday."],
    ),
    q1(
      "e1a-days-20",
      "standard",
      "Today is Sunday. Tomorrow the week starts again. What day is tomorrow?",
      mcq(["Monday", "Saturday", "Sunday", "Friday"], 0),
      "Monday",
      ["After Sunday comes Monday.", "Find the next day."],
    ),
    q1(
      "e1a-days-21",
      "advanced",
      "Put the days in order. Which is correct?",
      mcq(
        [
          "Monday, Tuesday, Wednesday",
          "Monday, Wednesday, Tuesday",
          "Tuesday, Monday, Wednesday",
          "Wednesday, Monday, Tuesday",
        ],
        0,
      ),
      "Monday, Tuesday, Wednesday",
      ["The days go Monday, Tuesday, Wednesday.", "Check the order."],
    ),
    bq({
      key: "e1a-days-22",
      difficulty: "advanced",
      prompt: "Write the days of the week in order, starting with Monday.",
      answer: text([
        "monday tuesday wednesday thursday friday saturday sunday",
        "monday, tuesday, wednesday, thursday, friday, saturday, sunday",
      ]),
      finalAnswer: "Monday Tuesday Wednesday Thursday Friday Saturday Sunday",
      steps: [
        ["Start with Monday.", "Monday is the first day.", "B1"],
        ["Continue in order to Sunday.", "Monday to Sunday in the right order.", "A1"],
      ],
      notes: ["Accept any clear ordering of all seven days."],
    }),
    q1(
      "e1a-days-23",
      "advanced",
      "If today is Friday, what day was yesterday?",
      mcq(["Thursday", "Saturday", "Wednesday", "Monday"], 0),
      "Thursday",
      ["The day before Friday is Thursday.", "Work out yesterday."],
    ),
    q1(
      "e1a-days-24",
      "advanced",
      "Amina was born on a Monday. Her birthday is one week later. What day is it?",
      mcq(["Monday", "Tuesday", "Sunday", "Friday"], 0),
      "Monday",
      ["One week later is the same day: Monday.", "Days repeat every week."],
    ),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

/** KICD Grade 1 English expansion: classroom language and first reading. */
export const english1ExpandA: StrandSeed = {
  slug: "classroom-language-and-reading",
  title: "Classroom Language and Early Reading",
  subStrands: [
    {
      slug: "classroom-and-polite-language",
      title: "Classroom Words and Polite Language",
      description:
        "Name classroom things and people, and use polite words like please and thank you.",
      concepts: [classroomWords, politeWords],
    },
    {
      slug: "first-reading-and-days",
      title: "First Reading and Days",
      description:
        "Read sight words and simple sentences, and learn the days of the week.",
      concepts: [sightWords, simpleSentences, daysOfWeek],
    },
  ],
};
