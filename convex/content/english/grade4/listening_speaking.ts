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

/* KICD Grade 4 English, strand: Listening and Speaking.
 * Sub-strands: pronunciation and listening; speaking politely. */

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
            s("Think about each choice carefully", reason, "M1"),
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

const minimalPairs = (missing: boolean) =>
  table(
    ["Short sound", "Long sound"],
    [
      ["ship", "sheep"],
      ["bit", "beat"],
      ["sit", missing ? "?" : "seat"],
      ["full", "fool"],
      ["live", "leave"],
    ],
    "Minimal pairs: one sound changes the word",
  );

const instructionFlow = (missing: boolean) =>
  flow(
    "How to follow instructions",
    [
      [
        "Listen carefully",
        "Look at the speaker and keep quiet while the instructions are given.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Picture the steps",
            "Say the steps to yourself in the right order.",
            "eye",
          ],
      [
        "Ask if unsure",
        "Put up your hand and ask politely if you did not understand.",
        "hand",
      ],
      ["Do the task", "Follow the steps one by one.", "check"],
    ],
    { caption: "Four steps for good listening." },
  );

const politeTable = (missing: boolean) =>
  table(
    ["Situation", "Polite words"],
    [
      ["Asking for something", "Please may I have a pencil?"],
      ["Receiving a gift", "Thank you very much."],
      ["Bumping into someone", missing ? "?" : "Sorry, I did not see you."],
      ["Passing through a crowd", "Excuse me, may I pass?"],
    ],
    "Polite words for different situations",
  );

const greetingsTable = table(
  ["Time of day", "Greeting"],
  [
    ["Morning", "Good morning"],
    ["Afternoon", "Good afternoon"],
    ["Evening", "Good evening"],
    ["Meeting someone new", "Pleased to meet you"],
    ["Saying goodbye", "Goodbye, see you tomorrow"],
  ],
  "Greetings we use",
);

/* ------------------------------------------------------------------ */
/* 1. Vowel sounds and minimal pairs                                  */
/* ------------------------------------------------------------------ */

const vowelSounds = makeConcept({
  slug: "e4-vowel-sounds",
  title: "Vowel sounds and minimal pairs (ship and sheep)",
  summary:
    "Hear and say short and long vowel sounds so that words such as ship and sheep sound different.",
  lesson: {
    objectives: [
      "Tell short vowel sounds from long vowel sounds",
      "Pronounce pairs such as ship and sheep clearly",
      "Pick out the right word when you hear it in a sentence",
    ],
    explanation: [
      "Words are made of sounds. The vowel letters are a, e, i, o and u. A vowel sound can be short or long. The word 'ship' has a short sound, like a quick tap. The word 'sheep' has a long sound that you stretch.",
      "Two words that sound almost the same but have only one different sound are called a minimal pair. Ship and sheep are a minimal pair. So are bit and beat, sit and seat, and full and fool. If you say the wrong vowel, you say a different word.",
      "This matters when we speak. If Achieng says, 'I saw a ship on the road,' people will laugh, because she meant a sheep. Saying words clearly helps others understand you.",
      "To practise, say the two words slowly. Watch your mouth in a mirror. For the short sound, your lips are relaxed. For the long sound, your lips are stretched wide, as in a smile. Listen to a friend say the words and tell which one you heard.",
    ],
    keyFacts: [
      { title: "Vowels", statement: "The vowel letters are a, e, i, o and u." },
      {
        title: "Short and long",
        statement: "ship has a short sound. sheep has a long sound.",
      },
      {
        title: "Minimal pair",
        statement:
          "Two words that differ by only one sound, such as bit and beat.",
      },
      {
        title: "Practise",
        statement: "Say words slowly and stretch the long sounds.",
      },
    ],
    workedExample: {
      problem:
        "Which word do you hear in this sentence: 'The farmer has a sheep'? Is it ship or sheep?",
      diagram: minimalPairs(false),
      steps: [
        "A farmer keeps animals, so the word must be an animal.",
        "The word has a long ee sound, like in the table.",
        "The long sound word in the pair is 'sheep'.",
      ],
      answer: "sheep",
    },
    commonMistakes: [
      "Saying short and long vowel sounds in the same way, so ship sounds like sheep",
      "Rushing and not stretching the long sound",
      "Thinking that words which look alike always sound alike",
    ],
    realLifeLink:
      "When you read aloud in class or talk on the phone to your grandmother, clear vowel sounds help people hear the right word.",
    diagrams: [
      minimalPairs(false),
      sentenceSim(["The", "sheep", "ate", "grass", "near", "the", "river."], {
        hint: "Say the sentence aloud and stretch the long sound in 'sheep'.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Minimal pair",
      statement: "A minimal pair is two words that differ by only one sound.",
    },
    {
      kind: "principle",
      title: "Vowel length",
      statement: "Changing a short vowel to a long vowel can change the word.",
    },
  ],
  questions: [
    mc(
      "eng4-vowel-1",
      "foundation",
      "Which word has a long vowel sound like 'sheep'?",
      ["sit", "seat", "set", "sat"],
      1,
      "Seat has the long ee sound, just like sheep.",
    ),
    mc(
      "eng4-vowel-2",
      "foundation",
      "Which two words are a minimal pair?",
      ["ship and boat", "cat and dog", "ship and sheep", "sun and moon"],
      2,
      "Ship and sheep sound the same except for the vowel.",
    ),
    mc(
      "eng4-vowel-3",
      "standard",
      "Use the table. What is the missing long sound word for 'sit'?",
      ["set", "sat", "sight", "seat"],
      3,
      "The long sound partner of sit is seat.",
      minimalPairs(true),
    ),
    mc(
      "eng4-vowel-4",
      "standard",
      "Why did Baraka laugh?",
      [
        "He heard 'ship' when Achieng said 'sheep'",
        "He did not like animals",
        "He had lost his book",
        "He was late for class",
      ],
      0,
      "Achieng's short vowel made the word sound like ship.",
      passage(
        "dialogue",
        [
          "Achieng: I saw a [sheep] on the road this morning.",
          "Baraka: A ship on the road? Where is the sea?",
          "Achieng: No, a sheep! It has wool and it says baa.",
          "Baraka: Oh, now I understand. Say it with a long sound.",
        ],
        { title: "A funny mix-up" },
      ),
    ),
    tx(
      "eng4-vowel-5",
      "standard",
      "Change the long vowel in 'sheep' to a short vowel. Write the new word.",
      ["ship", "Ship"],
      "ship",
      "Sheep with a short vowel sound becomes ship.",
    ),
    mc(
      "eng4-vowel-6",
      "advanced",
      "Which sentence uses the right word for a farm animal?",
      [
        "The ship was eating grass in the field.",
        "The sheep was eating grass in the field.",
        "The seat was eating grass in the field.",
        "The sit was eating grass in the field.",
      ],
      1,
      "Only a sheep can eat grass. Ship is a boat.",
      minimalPairs(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Listening for details and following instructions                */
/* ------------------------------------------------------------------ */

const instructions = makeConcept({
  slug: "e4-listening-instructions",
  title: "Listening for details and following instructions",
  summary:
    "Listen carefully, remember the order of steps and carry out spoken instructions.",
  lesson: {
    objectives: [
      "Listen for important details such as names, numbers and order",
      "Follow spoken instructions in the right order",
      "Ask politely when you do not understand",
    ],
    explanation: [
      "Good listening is more than hearing. When you listen, you pay attention with your ears, your eyes and your mind. You look at the speaker and keep quiet until the speaker has finished.",
      "When a teacher gives instructions, listen for key details. Listen for numbers, names and places. Listen for order words such as first, then, next, after that and last. These words tell you which step comes when.",
      "Picture the steps in your mind or say them quietly to yourself. For example: 'Take my book, write the date, draw a line, write my name.' If you forget a step, put up your hand and ask politely, 'Please, could you say that again?'",
      "Finally, do the task step by step. Check your work at the end. Good listeners make fewer mistakes, finish their work on time and are kind to others.",
    ],
    keyFacts: [
      {
        title: "Look and listen",
        statement: "Look at the speaker and keep quiet while listening.",
      },
      {
        title: "Order words",
        statement:
          "First, then, next, after that and last show the order of steps.",
      },
      {
        title: "Ask politely",
        statement:
          "If you do not understand, say: Please, could you repeat that?",
      },
      { title: "Check", statement: "Check your work at the end of the task." },
    ],
    workedExample: {
      problem:
        "The teacher says: 'First take out your book. Then write the date. Last, write your name.' What do you do second?",
      diagram: instructionFlow(false),
      steps: [
        "The word 'first' tells step one: take out your book.",
        "The word 'then' tells step two: write the date.",
      ],
      answer: "Write the date.",
    },
    commonMistakes: [
      "Talking or playing while the teacher gives instructions",
      "Missing the order words and doing the steps in the wrong order",
      "Being too shy to ask when you did not understand",
    ],
    realLifeLink:
      "At home, you listen to instructions when your mother tells you how to cook ugali or when you are sent to the shop with a list.",
    diagrams: [
      instructionFlow(false),
      img(
        LANG_IMG.readingTree,
        "Children sitting and listening under a tree",
        "Good listeners look at the speaker.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Active listening",
      statement:
        "A good listener looks at the speaker, stays quiet and thinks about the message.",
    },
    {
      kind: "convention",
      title: "Order words",
      statement:
        "First, then, next and last show the order in which to do things.",
    },
  ],
  questions: [
    mc(
      "eng4-listen-1",
      "foundation",
      "What should you do when the teacher is giving instructions?",
      [
        "Talk to a friend",
        "Draw in your book",
        "Listen carefully",
        "Walk around",
      ],
      2,
      "A good listener pays attention and keeps quiet.",
    ),
    mc(
      "eng4-listen-2",
      "foundation",
      "Which word shows the order of steps?",
      ["blue", "then", "tall", "happy"],
      1,
      "'Then' tells us what comes next.",
    ),
    mc(
      "eng4-listen-3",
      "standard",
      "What do you do after you write the date?",
      ["Write your name", "Close the book", "Draw a line under it", "Go home"],
      2,
      "After writing the date, you draw a line under it.",
      passage(
        "prose",
        [
          "Mr Otieno gave these instructions. [First], take your exercise book. [Then], write the date at the top. [Next], draw a line under it. [Last], write your name.",
        ],
        { title: "Teacher's instructions" },
      ),
    ),
    tx(
      "eng4-listen-4",
      "standard",
      "Read the instructions again. What is the last thing you must do? Write your answer.",
      ["write your name", "write name", "your name", "Write your name"],
      "write your name",
      "The word 'last' shows the final step.",
      passage(
        "prose",
        [
          "[First], take your exercise book. [Then], write the date at the top. [Next], draw a line under it. [Last], write your name.",
        ],
        { title: "Teacher's instructions" },
      ),
    ),
    mc(
      "eng4-listen-5",
      "standard",
      "The chart shows how to follow instructions. What is the missing step?",
      [
        "Run to the door",
        "Close your eyes and sleep",
        "Picture the steps",
        "Ask for sweets",
      ],
      2,
      "After listening, you picture the steps in the right order.",
      instructionFlow(true),
    ),
    mc(
      "eng4-listen-6",
      "advanced",
      "Which choice shows exactly what the teacher asked?",
      [
        "Take two books from the red shelf and keep them.",
        "Take any books from any shelf and bring them after lunch.",
        "Take two books from any shelf except the red one and bring them before break.",
        "Take one book from the red shelf and bring it before break.",
      ],
      2,
      "The teacher said two books, not the red shelf, and before break.",
      passage(
        "dialogue",
        [
          "Mrs Wafula: Please go to the library. Take [two] story books.",
          "Mrs Wafula: Do [not] take books from the red shelf. Those are for Class 8.",
          "Mrs Wafula: Bring them to me [before] break.",
        ],
        { title: "At the library" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Greetings, introductions and polite words                       */
/* ------------------------------------------------------------------ */

const greetings = makeConcept({
  slug: "e4-greetings",
  title: "Greetings, introductions and polite words",
  summary:
    "Greet people, introduce yourself and use polite words such as please, thank you and sorry.",
  lesson: {
    objectives: [
      "Use the right greeting for the time of day",
      "Introduce yourself and a friend",
      "Use please, thank you, sorry and excuse me",
    ],
    explanation: [
      "A greeting is how we say hello. We say 'Good morning' before noon, 'Good afternoon' after noon and 'Good evening' when the day is ending. In Kenya, we greet elders with respect, look at them politely and sometimes bow the head.",
      "To introduce yourself, say your name and a little about you. For example: 'Hello, my name is Wambui. I am nine years old. I am in Class 4 at Mwangaza Primary School.' To introduce a friend, say: 'This is my friend, Otieno.' The other person can answer, 'Pleased to meet you.'",
      "Polite words show respect and kindness. Say 'please' when you ask for something. Say 'thank you' when you receive something. Say 'sorry' when you make a mistake or hurt someone. Say 'excuse me' when you want to pass or get attention.",
      "Speak in a clear, friendly voice. Look at the person and smile. Wait for your turn to speak. Polite speakers are liked by everyone at school and at home.",
    ],
    keyFacts: [
      {
        title: "Greetings",
        statement:
          "Good morning, good afternoon and good evening depend on the time of day.",
      },
      {
        title: "Introductions",
        statement: "Say your name first. Then say something about yourself.",
      },
      {
        title: "Polite words",
        statement: "Please, thank you, sorry and excuse me.",
      },
      {
        title: "Respect",
        statement: "Look at the person and speak clearly and kindly.",
      },
    ],
    workedExample: {
      problem: "You bump into a classmate in the corridor. What do you say?",
      diagram: politeTable(false),
      steps: [
        "You made a small mistake, so you must apologise.",
        "Look at the table for bumping into someone.",
      ],
      answer: "Sorry, I did not see you.",
    },
    commonMistakes: [
      "Forgetting to say please when asking for something",
      "Not looking at the person while greeting",
      "Using 'good morning' in the afternoon",
    ],
    realLifeLink:
      "You use greetings and polite words every day at home, in the matatu, at the shop and when visiting your grandparents.",
    diagrams: [greetingsTable, politeTable(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Greeting",
      statement:
        "Choose a greeting that matches the time of day and the person.",
    },
    {
      kind: "principle",
      title: "Politeness",
      statement: "Polite words show respect and kindness.",
    },
  ],
  questions: [
    mc(
      "eng4-greet-1",
      "foundation",
      "What do you say when you meet your teacher at 8 o'clock in the morning?",
      ["Good evening", "Good night", "Good afternoon", "Good morning"],
      3,
      "Eight o'clock in the morning needs 'Good morning'.",
    ),
    mc(
      "eng4-greet-2",
      "foundation",
      "Which polite word do you use when you ask for a pencil?",
      ["please", "sorry", "goodbye", "hello"],
      0,
      "We say please when we ask for something.",
    ),
    mc(
      "eng4-greet-3",
      "standard",
      "Use the table. What polite words are missing for 'Bumping into someone'?",
      [
        "Thank you very much.",
        "Sorry, I did not see you.",
        "Please may I have it?",
        "Goodbye.",
      ],
      1,
      "When we bump into someone we apologise.",
      politeTable(true),
    ),
    mc(
      "eng4-greet-4",
      "standard",
      "Which polite word does Kamau use to thank Wambui?",
      ["please", "excuse me", "thank you", "sorry"],
      2,
      "Kamau says thank you after receiving the ruler.",
      passage(
        "dialogue",
        [
          "Kamau: Good morning, Wambui. [Please], may I borrow your ruler?",
          "Wambui: Good morning, Kamau. Yes, here it is.",
          "Kamau: [Thank you] very much. I will return it soon.",
          "Wambui: You are welcome.",
        ],
        { title: "In class" },
      ),
    ),
    tx(
      "eng4-greet-5",
      "standard",
      "You step on your friend's foot by mistake. Write one polite word you say.",
      ["sorry", "Sorry", "I am sorry", "i am sorry", "excuse me"],
      "sorry",
      "We apologise when we hurt someone.",
    ),
    mc(
      "eng4-greet-6",
      "advanced",
      "The tiles show a sentence. Which is the best way to introduce yourself to a new teacher?",
      [
        "Me Wambui, Class 4.",
        "Hello, my name is Wambui. I am in Class 4.",
        "Wambui. Class 4. Hello.",
        "Hello teacher I Wambui Class 4.",
      ],
      1,
      "A polite introduction has a greeting, your name and a full sentence.",
      sentenceSim(["Hello,", "my", "name", "is", "Wambui."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Retelling stories and riddles                                   */
/* ------------------------------------------------------------------ */

const oralStories = makeConcept({
  slug: "e4-oral-stories",
  title: "Retelling stories and riddles",
  summary:
    "Retell a short story in the right order and solve and tell simple riddles.",
  lesson: {
    objectives: [
      "Retell a story using beginning, middle and end",
      "Use order words such as first, then and finally",
      "Say and guess simple riddles",
    ],
    explanation: [
      "Long ago, families told stories at night. Grandmothers and grandfathers gathered the children around the fire and told stories about animals, brave people and clever tricks. This is called oral storytelling, because the stories are spoken and not written.",
      "When you retell a story, tell it in the same order. Say what happened at the beginning, in the middle and at the end. Use order words such as first, then, after that and finally. Say who the characters are, where the story happens and what they do.",
      "A riddle is a short puzzle in words. The listener must guess the answer. For example: 'I have two hands but I cannot clap. I tell you when it is time for school. What am I?' The answer is a clock. Riddles use pictures in the mind to describe an everyday thing in a clever way.",
      "Speak loudly and clearly, and look at your listeners. Use your face and hands to make the story lively. Pause before you give the answer to a riddle so that your listeners can think.",
    ],
    keyFacts: [
      {
        title: "Oral story",
        statement: "A story that is told aloud, not written.",
      },
      {
        title: "Retelling",
        statement: "Tell the beginning, middle and end in order.",
      },
      {
        title: "Order words",
        statement: "First, then, after that and finally.",
      },
      {
        title: "Riddle",
        statement: "A short word puzzle with an answer to guess.",
      },
    ],
    workedExample: {
      problem:
        "Riddle: 'I have a hard shell and I carry my house on my back. I move very slowly. What am I?'",
      diagram: img(
        LANG_IMG.storyteller,
        "A storyteller telling a story to children",
        "Stories and riddles are told aloud.",
      ),
      steps: [
        "Think of an animal that carries a house on its back.",
        "It has a hard shell and moves slowly.",
      ],
      answer: "A tortoise.",
    },
    commonMistakes: [
      "Telling the end of the story before the beginning",
      "Speaking too softly so that listeners cannot hear",
      "Giving the answer to a riddle before the listeners have thought about it",
    ],
    realLifeLink:
      "At home you may hear stories from your grandmother, and at school you can retell them to your friends or your class.",
    diagrams: [
      img(
        LANG_IMG.familyStory,
        "A grandmother telling a story to her family at night",
        "Many families share stories in the evening.",
      ),
      img(LANG_IMG.storyteller, "A storyteller telling a story to children"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Story order",
      statement:
        "A story has a beginning, a middle and an end, and we retell it in that order.",
    },
    {
      kind: "definition",
      title: "Riddle",
      statement:
        "A riddle is a short puzzle in words that has an answer to guess.",
    },
  ],
  questions: [
    mc(
      "eng4-story-1",
      "foundation",
      "What is a riddle?",
      [
        "A kind of food",
        "A short word puzzle to guess",
        "A school bag",
        "A long road",
      ],
      1,
      "A riddle is a puzzle in words.",
    ),
    mc(
      "eng4-story-2",
      "foundation",
      "When we retell a story, we tell the events in ...",
      [
        "any order",
        "the order they happened",
        "backwards",
        "a loud voice only",
      ],
      1,
      "We keep the same order as the story.",
    ),
    mc(
      "eng4-story-3",
      "standard",
      "What happened at the end of the story?",
      [
        "The hare ate all the mangoes",
        "The monkey shared the mangoes with the hare",
        "The hare fell in the river",
        "The monkey went home hungry",
      ],
      1,
      "At the end the monkey shared the mangoes.",
      passage(
        "prose",
        [
          "A hare saw a ripe mango tree but could not climb it. A monkey sat at the top and ate all day.",
          "The hare said, 'Please drop a mango for me.' The monkey laughed and did not answer.",
          "Then the hare began to sing a sweet song. The monkey liked it so much that he came down. He shared the mangoes and the two became friends.",
        ],
        { title: "The hare and the monkey" },
      ),
    ),
    tx(
      "eng4-story-4",
      "standard",
      "Riddle: I have two hands but I cannot clap. I tell you when it is time for school. What am I?",
      ["clock", "a clock", "Clock", "A clock", "the clock", "wall clock"],
      "a clock",
      "A clock has two hands and tells the time.",
    ),
    mc(
      "eng4-story-5",
      "standard",
      "Look at the picture. What is the grandmother doing?",
      [
        "Cooking ugali",
        "Telling a story to the family",
        "Sweeping the yard",
        "Sleeping",
      ],
      1,
      "The grandmother is telling a story to her family in the evening.",
      img(
        LANG_IMG.familyStory,
        "A grandmother telling a story to her family at night",
      ),
    ),
    mc(
      "eng4-story-6",
      "advanced",
      "Which retelling of the story of the hare and the monkey is in the correct order?",
      [
        "The monkey shared. Then the hare sang. First the hare saw a mango tree.",
        "First the hare saw a mango tree. Then he sang and the monkey came down. Finally they shared the mangoes.",
        "Finally the hare saw a mango tree. Then they shared. First he sang.",
        "Then they shared. First he sang. The hare saw a tree finally.",
      ],
      1,
      "The correct order is beginning, middle, end, with first, then and finally.",
      passage(
        "prose",
        [
          "A hare saw a ripe mango tree. A monkey at the top would not share. The hare sang a sweet song, the monkey came down, and they shared the mangoes.",
        ],
        { title: "The hare and the monkey, in short" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const listeningSpeaking4: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "pronunciation-and-listening",
      title: "Pronunciation and listening",
      description:
        "Vowel sounds and minimal pairs, and listening for details and instructions.",
      concepts: [vowelSounds, instructions],
    },
    {
      slug: "speaking-politely",
      title: "Speaking politely",
      description:
        "Greetings, introductions and polite words, and retelling stories and riddles.",
      concepts: [greetings, oralStories],
    },
  ],
};
