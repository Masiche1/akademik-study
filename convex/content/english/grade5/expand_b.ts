import type { StrandSeed } from "../../types.ts";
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
  tenseSim,
  text,
} from "../../_bulk.ts";

/* KICD Grade 5 English, strand: Verbs and tense (expansion).
 * Sub-strands: time and action (simple present, present continuous);
 * helper verbs (can, may, must; should, could, would).
 * Question keys are prefixed "e5b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                       */
/* ------------------------------------------------------------------ */

const farmPassage = passage(
  "prose",
  [
    "Kamau lives on a small farm near Nakuru. Every morning he feeds the chickens and cows before he goes to school. On weekends, he and his sister water the vegetables in the garden. He must finish his chores before he can play.",
    "Right now, the sun is shining and the birds are singing. Kamau is helping his father repair the fence. He enjoys farm work because it keeps him strong and teaches him patience.",
  ],
  { title: "Life on the farm" },
);

const timeWordsTable = table(
  ["Tense", "Time words", "Example"],
  [
    ["Simple present", "always, every day, usually", "She walks to school."],
    ["Present continuous", "now, at the moment, today", "She is walking now."],
    ["Simple present", "never, often, sometimes", "He never misses breakfast."],
    ["Present continuous", "right now, this afternoon", "They are playing right now."],
  ],
  "Time words help us choose the tense",
);

const modalTable = table(
  ["Word", "Meaning", "Example"],
  [
    ["can", "ability or informal permission", "I can swim."],
    ["may", "polite permission or possibility", "May I go out?"],
    ["must", "strong obligation", "You must do homework."],
    ["should", "advice", "You should rest."],
    ["could", "past ability or polite request", "Could you help me?"],
    ["would", "polite request or willingness", "Would you like tea?"],
  ],
  "Helper verbs and what they do",
);

const ingSpellingTable = table(
  ["Base verb", "Present continuous", "Rule"],
  [
    ["play", "playing", "just add -ing"],
    ["run", "running", "double the final consonant"],
    ["write", "writing", "drop the silent e"],
    ["swim", "swimming", "double the final consonant"],
    ["make", "making", "drop the silent e"],
    ["sit", "sitting", "double the final consonant"],
  ],
  "How to spell -ing verbs",
);

/* ------------------------------------------------------------------ */
/* 1. The simple present tense                                         */
/* ------------------------------------------------------------------ */

const simplePresent = makeConcept({
  slug: "simple-present",
  title: "The simple present tense",
  summary:
    "Use the simple present for things that happen regularly, facts and habits, and add -s for he, she and it.",
  lesson: {
    objectives: [
      "Use the simple present for regular actions and facts",
      "Add -s or -es for he, she and it",
      "Make negative and question sentences with do and does",
    ],
    explanation: [
      "The simple present tense talks about things that happen regularly, habits, routines and general facts. We say 'She walks to school every day', 'The sun rises in the east' and 'They play football on Saturdays'.",
      "When the subject is he, she or it, the verb usually takes -s: 'He plays', 'She reads', 'It rains'. Verbs ending in -s, -sh, -ch, -x or -o take -es: 'washes', 'teaches', 'goes', 'fixes'. Plural subjects and I, you, we, they take the plain verb: 'They play'.",
      "For negative sentences we use do not (don't) or does not (doesn't) before the base verb: 'I don't like beans', 'She doesn't like beans'. For questions we use do or does before the subject: 'Do you like beans?', 'Does she like beans?'.",
      "Time words such as always, usually, often, sometimes, never and every day signal the simple present. If you hear 'every morning' or 'on Saturdays', the simple present is usually the right tense.",
    ],
    keyFacts: [
      {
        title: "Simple present",
        statement:
          "Used for habits, routines, facts and things that are always true.",
      },
      {
        title: "He, she, it",
        statement:
          "Add -s to the verb: he plays, she reads. Add -es after s, sh, ch, x, o: goes, washes, teaches.",
      },
      {
        title: "Negative",
        statement: "Use don't or doesn't before the base verb: I don't know, she doesn't know.",
      },
      {
        title: "Question",
        statement: "Use do or does before the subject: Do you know? Does he know?",
      },
      {
        title: "Time words",
        statement:
          "always, usually, often, sometimes, never, every day, on Mondays.",
      },
    ],
    workedExample: {
      problem: "Complete the sentence: 'My brother ___ (play) football every Saturday.'",
      diagram: timeWordsTable,
      steps: [
        "The phrase 'every Saturday' tells us this is a regular habit, so we use the simple present.",
        "The subject 'my brother' is he, so the verb takes -s: plays.",
      ],
      answer: "plays",
    },
    commonMistakes: [
      "Forgetting the -s with he, she and it: 'She play' instead of 'She plays'",
      "Using does with a verb that already has -s: 'Does she plays?'",
      "Using the simple present for something happening right now",
    ],
    realLifeLink:
      "We use the simple present when we talk about school routines, family habits and facts we know are true, like 'Water boils at 100 degrees' or 'Our school starts at eight'.",
    diagrams: [
      farmPassage,
      timeWordsTable,
      tenseSim(
        { base: "play", past: "played", participle: "played" },
        "She",
        "simplePresent",
        { rest: "football every Saturday" },
      ),
      img(LANG_IMG.readingTree, "A child reading a storybook under a tree"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Simple present",
      statement:
        "The tense used for regular habits, routines and general facts.",
    },
    {
      kind: "convention",
      title: "Third person -s",
      statement:
        "With he, she and it, add -s (or -es) to the verb: he runs, she goes.",
    },
  ],
  questions: [
    q1(
      "e5b-simplepresent-01",
      "foundation",
      "What is the simple present tense used for?",
      mcq(
        [
          "Things happening right now",
          "Things that happened yesterday",
          "Habits, routines and general facts",
          "Things that will happen tomorrow",
        ],
        2,
      ),
      "Habits, routines and general facts",
      ["The simple present is for regular actions and facts."],
    ),
    q1(
      "e5b-simplepresent-02",
      "foundation",
      "Which sentence is in the simple present tense?",
      mcq(
        [
          "She is reading a book.",
          "She read a book yesterday.",
          "She reads a book every evening.",
          "She will read a book tomorrow.",
        ],
        2,
      ),
      "She reads a book every evening.",
      ["'Reads' with 'every evening' shows a regular habit."],
    ),
    q1(
      "e5b-simplepresent-03",
      "foundation",
      "Choose the correct verb: 'He ___ to school every day.'",
      mcq(["walk", "walks", "walking", "walked"], 1),
      "walks",
      ["With 'he' we add -s: walks."],
    ),
    q1(
      "e5b-simplepresent-04",
      "foundation",
      "Choose the correct verb: 'They ___ football on Sundays.'",
      mcq(["plays", "playing", "play", "played"], 2),
      "play",
      ["'They' is plural, so the verb stays 'play'."],
    ),
    q1(
      "e5b-simplepresent-05",
      "foundation",
      "Which word completes the sentence? 'She ___ her homework every evening.'",
      mcq(["do", "does", "doing", "did"], 1),
      "does",
      ["'She' needs 'does' before the base verb 'do'."],
    ),
    q1(
      "e5b-simplepresent-06",
      "foundation",
      "Which sentence is correct?",
      mcq(
        [
          "He don't like beans.",
          "He doesn't likes beans.",
          "He doesn't like beans.",
          "He not like beans.",
        ],
        2,
      ),
      "He doesn't like beans.",
      ["With he/she/it use doesn't and the base verb 'like'."],
    ),
    q1(
      "e5b-simplepresent-07",
      "foundation",
      "Which time words usually go with the simple present?",
      mcq(
        ["now, at the moment", "always, every day, usually", "yesterday, last week", "tomorrow, next year"],
        1,
      ),
      "always, every day, usually",
      ["These words show regular habits."],
    ),
    q1(
      "e5b-simplepresent-08",
      "foundation",
      "Choose the correct verb: 'The sun ___ in the east.'",
      mcq(["rise", "rises", "rising", "rose"], 1),
      "rises",
      ["'The sun' is like 'it', so the verb takes -s."],
    ),
    q1(
      "e5b-simplepresent-09",
      "standard",
      "Choose the correct verb: 'My sister ___ dishes after supper.'",
      mcq(["wash", "washes", "washing", "washed"], 1),
      "washes",
      ["'My sister' is she; verbs ending in -sh take -es: washes."],
    ),
    q1(
      "e5b-simplepresent-10",
      "standard",
      "Choose the correct verb: 'We ___ to church on Sundays.'",
      mcq(["goes", "go", "going", "went"], 1),
      "go",
      ["'We' takes the base verb 'go'."],
    ),
    q1(
      "e5b-simplepresent-11",
      "standard",
      "Which question is correct?",
      mcq(
        [
          "Does she plays netball?",
          "Do she play netball?",
          "Does she play netball?",
          "She does play netball?",
        ],
        2,
      ),
      "Does she play netball?",
      ["With 'she' use 'does' and the base verb 'play'."],
    ),
    q1(
      "e5b-simplepresent-12",
      "standard",
      "Choose the correct word: 'I ___ not like rainy weather.'",
      mcq(["do", "does", "am", "is"], 0),
      "do",
      ["With 'I' the negative is 'do not' (don't)."],
    ),
    q1(
      "e5b-simplepresent-13",
      "standard",
      "Which sentence uses the simple present correctly?",
      mcq(
        [
          "She is cooking dinner now.",
          "She cooks dinner every evening.",
          "She cooked dinner yesterday.",
          "She will cook dinner tomorrow.",
        ],
        1,
      ),
      "She cooks dinner every evening.",
      ["'Every evening' shows a habit, so the simple present fits."],
    ),
    q1(
      "e5b-simplepresent-14",
      "standard",
      "Read the passage. Kamau ___ the chickens every morning.",
      mcq(["feed", "feeds", "feeding", "fed"], 1),
      "feeds",
      ["The passage says he does it every morning; 'Kamau' is he, so 'feeds'."],
      farmPassage,
    ),
    q1(
      "e5b-simplepresent-15",
      "standard",
      "Which pair of sentences are BOTH in the simple present?",
      mcq(
        [
          "He runs fast. They run fast.",
          "He is running. They ran.",
          "He will run. They run.",
          "He ran. They are running.",
        ],
        0,
      ),
      "He runs fast. They run fast.",
      ["Both are regular actions; 'he' takes runs, 'they' takes run."],
    ),
    q1(
      "e5b-simplepresent-16",
      "standard",
      "Choose the correct verb: 'The teacher ___ us English.'",
      mcq(["teach", "teaches", "teaching", "taught"], 1),
      "teaches",
      ["'The teacher' is she/he; -ch verbs take -es: teaches."],
    ),
    q1(
      "e5b-simplepresent-17",
      "advanced",
      "Which sentence correctly uses 'does'?",
      mcq(
        [
          "Does they like mangoes?",
          "Does he likes mangoes?",
          "Do he like mangoes?",
          "Does he like mangoes?",
        ],
        3,
      ),
      "Does he like mangoes?",
      ["'He' takes 'does' and the base verb 'like'."],
    ),
    q1(
      "e5b-simplepresent-18",
      "advanced",
      "Put the words in order to make a sentence.",
      text(["she always does her homework"]),
      "she always does her homework",
      ["Subject + always + verb: 'She always does her homework.'"],
      sentenceSim(["She", "always", "does", "her", "homework."]),
    ),
    bq({
      key: "e5b-simplepresent-19",
      difficulty: "advanced",
      prompt:
        "Change this sentence into a question: 'She plays netball every Friday.'",
      answer: text([
        "does she play netball every friday",
        "does she play netball every friday?",
      ]),
      finalAnswer: "Does she play netball every Friday?",
      steps: [
        [
          "The sentence is a habit, so it is in the simple present.",
          "Identify the tense.",
          "B1",
        ],
        [
          "With 'she' the question starts with 'Does', and the verb returns to the base form 'play'.",
          "Use does + subject + base verb.",
          "M1",
        ],
        ["Does she play netball every Friday?", "Give the question form.", "A1"],
      ],
      notes: ["Accept 'Does she play netball every Friday?' with or without the question mark."],
    }),
    q1(
      "e5b-simplepresent-20",
      "advanced",
      "Which sentence is INCORRECT?",
      mcq(
        [
          "He watches television at night.",
          "She doesn't like spiders.",
          "They plays in the field.",
          "We go to the market on Saturdays.",
        ],
        2,
      ),
      "They plays in the field.",
      ["'They' is plural, so the verb should be 'play', not 'plays'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. The present continuous tense                                     */
/* ------------------------------------------------------------------ */

const presentContinuous = makeConcept({
  slug: "present-continuous",
  title: "The present continuous tense",
  summary:
    "Use am, is or are plus a verb ending in -ing for actions happening now or around this time.",
  lesson: {
    objectives: [
      "Use am/is/are + verb-ing for actions happening now",
      "Spell -ing verbs correctly",
      "Make negative and question sentences in the present continuous",
    ],
    explanation: [
      "The present continuous tense describes actions that are happening right now or around the present time. We say 'She is reading', 'They are playing' and 'I am writing'. It often goes with time words like now, at the moment, today and right now.",
      "We form it with the correct form of 'be' plus the verb with -ing: I am, he/she/it is, we/you/they are. 'He is running', 'We are eating', 'They are singing'.",
      "Spelling the -ing form needs care. Usually we just add -ing: play → playing, read → reading. If a short verb ends in one vowel and one consonant, we double the last letter: run → running, sit → sitting, swim → swimming. If the verb ends in silent e, we drop the e: write → writing, make → making.",
      "For negatives, put not after 'be': 'She is not reading' or 'She isn't reading'. For questions, move 'be' before the subject: 'Is she reading?', 'Are they playing?'.",
    ],
    keyFacts: [
      {
        title: "Present continuous",
        statement: "am/is/are + verb-ing, for actions happening now.",
      },
      {
        title: "Be forms",
        statement: "I am, he/she/it is, we/you/they are.",
      },
      {
        title: "Spelling",
        statement: "play → playing; run → running (double); write → writing (drop e).",
      },
      {
        title: "Negative",
        statement: "Add not or n't after be: She isn't reading.",
      },
      {
        title: "Question",
        statement: "Move be before the subject: Are they playing?",
      },
      {
        title: "Time words",
        statement: "now, right now, at the moment, today, this afternoon.",
      },
    ],
    workedExample: {
      problem:
        "Write the present continuous of 'swim' in this sentence: 'The boys ___ in the river now.'",
      diagram: ingSpellingTable,
      steps: [
        "'Now' tells us the action is happening at this moment, so we use the present continuous.",
        "'The boys' takes 'are', and 'swim' is a short verb ending in one vowel and one consonant, so we double the m: swimming.",
      ],
      answer: "are swimming",
    },
    commonMistakes: [
      "Forgetting 'be': 'She reading' instead of 'She is reading'",
      "Using the simple present for something happening right now",
      "Writing 'runing' instead of 'running' or 'writting' instead of 'writing'",
    ],
    realLifeLink:
      "We use the present continuous when we describe what people are doing at this moment — at home, at school or on the phone: 'Dad is cooking', 'The baby is sleeping', 'I am waiting for the bus'.",
    diagrams: [
      farmPassage,
      timeWordsTable,
      ingSpellingTable,
      tenseSim(
        { base: "swim", past: "swam", participle: "swum", ing: "swimming" },
        "The boys",
        "presentContinuous",
        { rest: "in the river now", plural: true },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Present continuous",
      statement:
        "A tense for actions happening now: am/is/are + verb-ing.",
    },
    {
      kind: "convention",
      title: "-ing spelling",
      statement:
        "Double the final consonant after a short vowel (run→running); drop silent e (write→writing).",
    },
  ],
  questions: [
    q1(
      "e5b-presentcont-01",
      "foundation",
      "What is the present continuous tense used for?",
      mcq(
        [
          "Actions happening right now",
          "Actions that finished yesterday",
          "Habits every day",
          "Plans for next year",
        ],
        0,
      ),
      "Actions happening right now",
      ["The present continuous describes actions in progress now."],
    ),
    q1(
      "e5b-presentcont-02",
      "foundation",
      "Which words make the present continuous?",
      mcq(
        ["will + verb", "do + verb", "am/is/are + verb-ing", "has + verb"],
        2,
      ),
      "am/is/are + verb-ing",
      ["We need a form of 'be' plus the -ing verb."],
    ),
    q1(
      "e5b-presentcont-03",
      "foundation",
      "Choose the correct sentence.",
      mcq(
        ["She is reading a book.",
          "She reading a book.",
          "She are reading a book.",
          "She am reading a book."],
        0,
      ),
      "She is reading a book.",
      ["'She' takes 'is' and the verb takes -ing."],
    ),
    q1(
      "e5b-presentcont-04",
      "foundation",
      "Choose the correct verb form: 'They ___ football now.'",
      mcq(["plays", "playing", "are playing", "play"], 2),
      "are playing",
      ["'They' needs 'are' + playing."],
    ),
    q1(
      "e5b-presentcont-05",
      "foundation",
      "Which word is the -ing form of 'run'?",
      mcq(["runing", "running", "runnning", "raning"], 1),
      "running",
      ["Double the n because 'run' ends in one vowel and one consonant."],
    ),
    q1(
      "e5b-presentcont-06",
      "foundation",
      "Which word is the -ing form of 'write'?",
      mcq(["writeing", "writting", "writing", "wroteing"], 2),
      "writing",
      ["Drop the silent e before adding -ing."],
    ),
    q1(
      "e5b-presentcont-07",
      "foundation",
      "Which time words usually go with the present continuous?",
      mcq(
        ["every day, always", "now, at the moment, right now", "yesterday, ago", "next week, soon"],
        1,
      ),
      "now, at the moment, right now",
      ["These words show an action in progress."],
    ),
    q1(
      "e5b-presentcont-08",
      "foundation",
      "Choose the correct sentence.",
      mcq(
        [
          "I am writing a letter.",
          "I writing a letter.",
          "I is writing a letter.",
          "I are writing a letter.",
        ],
        0,
      ),
      "I am writing a letter.",
      ["'I' takes 'am' and 'write' drops e: writing."],
    ),
    q1(
      "e5b-presentcont-09",
      "standard",
      "Choose the correct verb form: 'Look! The baby ___.'",
      mcq(["sleeps", "is sleeping", "sleep", "slept"], 1),
      "is sleeping",
      ["'Look!' signals an action happening now."],
    ),
    q1(
      "e5b-presentcont-10",
      "standard",
      "Which sentence is INCORRECT?",
      mcq(
        [
          "She is making tea.",
          "They are sitting outside.",
          "He runing to school.",
          "We are watching a film.",
        ],
        2,
      ),
      "He runing to school.",
      ["It should be 'He is running' — 'runing' is spelled wrong."],
    ),
    q1(
      "e5b-presentcont-11",
      "standard",
      "Choose the correct question.",
      mcq(
        [
          "Is she reading now?",
          "Does she reading now?",
          "She is reading now?",
          "Are she reading now?",
        ],
        0,
      ),
      "Is she reading now?",
      ["Move 'is' before 'she': Is she reading?"],
    ),
    q1(
      "e5b-presentcont-12",
      "standard",
      "Choose the correct negative: 'He ___ TV at the moment.'",
      mcq(["isn't watching", "doesn't watching", "not watching", "isn't watch"], 0),
      "isn't watching",
      ["Negative of 'is watching' is 'isn't watching'."],
    ),
    q1(
      "e5b-presentcont-13",
      "standard",
      "Read the passage. 'Right now, the birds ___ singing.' Which words fit the gap?",
      mcq(["is", "are", "am", "be"], 1),
      "are",
      ["'The birds' is plural, so we use 'are'."],
      farmPassage,
    ),
    q1(
      "e5b-presentcont-14",
      "standard",
      "Which pair shows the CORRECT -ing forms?",
      mcq(
        ["write → writeing, run → runing",
          "write → writing, run → running",
          "make → makeing, swim → swiming",
          "sit → siting, play → plaing"],
        1,
      ),
      "write → writing, run → running",
      ["Drop silent e and double the final consonant after a short vowel."],
    ),
    q1(
      "e5b-presentcont-15",
      "standard",
      "Which sentence shows an action happening now?",
      mcq(
        [
          "She walks to school every day.",
          "She walked to school yesterday.",
          "She is walking to school now.",
          "She will walk to school tomorrow.",
        ],
        2,
      ),
      "She is walking to school now.",
      ["'Now' plus 'is walking' shows an action in progress."],
    ),
    q1(
      "e5b-presentcont-16",
      "standard",
      "Choose the correct verb form: 'We ___ dinner at the moment.'",
      mcq(["eat", "eating", "are eating", "eats"], 2),
      "are eating",
      ["'We' takes 'are' + eating."],
    ),
    q1(
      "e5b-presentcont-17",
      "advanced",
      "Which word is the -ing form of 'swim'?",
      mcq(["swiming", "swimming", "swimmin", "swammed"], 1),
      "swimming",
      ["Double the m: swim → swimming."],
    ),
    q1(
      "e5b-presentcont-18",
      "advanced",
      "Put the words in order to make a sentence.",
      text(["the children are playing in the field"]),
      "the children are playing in the field",
      ["Subject + are + verb-ing: 'The children are playing in the field.'"],
      sentenceSim(["The", "children", "are", "playing", "in", "the", "field."]),
    ),
    bq({
      key: "e5b-presentcont-19",
      difficulty: "advanced",
      prompt:
        "Write the present continuous of 'make' in this sentence: 'Mother ___ tea for us.'",
      answer: text(["is making", "mother is making tea"]),
      finalAnswer: "Mother is making tea for us.",
      steps: [
        [
          "'Make' ends in silent e, so the -ing form drops the e: making.",
          "Spell the -ing form correctly.",
          "M1",
        ],
        [
          "The subject 'Mother' is she, so the 'be' form is 'is'.",
          "Choose the correct be form.",
          "M1",
        ],
        ["Mother is making tea for us.", "Write the complete sentence.", "A1"],
      ],
      notes: ["Accept 'is making' alone or the full sentence."],
    }),
    q1(
      "e5b-presentcont-20",
      "advanced",
      "Which sentence correctly contrasts two tenses?",
      mcq(
        [
          "She reads every day and she is reading now.",
          "She is reading every day and she reads now.",
          "She reads now and she is reading every day.",
          "She reading every day and she reads now.",
        ],
        0,
      ),
      "She reads every day and she is reading now.",
      ["Simple present for the habit; present continuous for 'now'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. can, may and must                                                */
/* ------------------------------------------------------------------ */

const canMayMust = makeConcept({
  slug: "can-may-must",
  title: "can, may and must",
  summary:
    "can shows ability or informal permission, may shows polite permission, and must shows strong obligation.",
  lesson: {
    objectives: [
      "Use can for ability and informal permission",
      "Use may for polite permission",
      "Use must for strong obligation",
    ],
    explanation: [
      "'Can' is a helper verb. It shows ability — 'I can swim', 'She can speak three languages' — and informal permission — 'Can I go out?'. The negative is 'can't' or 'cannot': 'I can't swim'.",
      "'May' also shows permission but in a more polite or formal way: 'May I come in?', 'May I borrow your pen?'. 'May' can also show possibility: 'It may rain tomorrow'. We do not normally use 'may' for ability in everyday speech.",
      "'Must' shows a strong obligation or necessity — something we have to do: 'You must do your homework', 'We must arrive on time'. Its negative 'mustn't' means it is forbidden: 'You mustn't run in the corridor'.",
      "A useful test: if the sentence means 'is able to', use can. If it asks politely for permission, use may. If it means 'have to', use must. Remember that after can, may and must the verb stays in its base form: 'can go', 'may leave', 'must finish'.",
    ],
    keyFacts: [
      {
        title: "can",
        statement: "Ability or informal permission: I can swim. Can I go?",
      },
      {
        title: "may",
        statement: "Polite permission or possibility: May I sit down?",
      },
      {
        title: "must",
        statement: "Strong obligation: You must wear a seatbelt.",
      },
      {
        title: "can't / cannot",
        statement: "The negative of can: I can't swim.",
      },
      {
        title: "mustn't",
        statement: "Forbidden: You mustn't touch the fire.",
      },
      {
        title: "Base verb",
        statement: "After can, may and must use the base verb: can go, must finish.",
      },
    ],
    workedExample: {
      problem:
        "Choose the best helper verb: '___ I borrow your ruler, please?'",
      diagram: modalTable,
      steps: [
        "The sentence asks for permission politely, which calls for 'may' rather than 'can'.",
        "The full sentence is 'May I borrow your ruler, please?'",
      ],
      answer: "May",
    },
    commonMistakes: [
      "Using 'can' when the situation needs polite 'may': 'Can I come in?' is informal",
      "Adding -s to the main verb after a helper: 'She can swims' should be 'She can swim'",
      "Confusing mustn't (forbidden) with don't have to (not necessary)",
    ],
    realLifeLink:
      "We use 'can' when we talk about what we are able to do, 'may' when we ask teachers or elders politely for permission, and 'must' for school rules and safety, like 'You must wear your uniform'.",
    diagrams: [modalTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Helper verb",
      statement:
        "A verb like can, may or must that comes before the main verb and gives it a special meaning.",
    },
    {
      kind: "convention",
      title: "Base verb after helpers",
      statement:
        "After can, may and must the main verb has no -s: she can swim, he must go.",
    },
  ],
  questions: [
    q1(
      "e5b-canmaymust-01",
      "foundation",
      "What does 'can' show?",
      mcq(
        ["strong obligation", "ability or informal permission", "past time", "future plans"],
        1,
      ),
      "ability or informal permission",
      ["'Can' shows what someone is able to do or informal permission."],
    ),
    q1(
      "e5b-canmaymust-02",
      "foundation",
      "What does 'must' show?",
      mcq(
        ["ability", "polite permission", "strong obligation", "possibility"],
        2,
      ),
      "strong obligation",
      ["'Must' means you have to do something."],
    ),
    q1(
      "e5b-canmaymust-03",
      "foundation",
      "Which sentence shows ability?",
      mcq(
        ["I can swim.", "May I swim?", "You must swim.", "I could swim yesterday."],
        0,
      ),
      "I can swim.",
      ["'Can' shows ability."],
    ),
    q1(
      "e5b-canmaymust-04",
      "foundation",
      "Which sentence shows obligation?",
      mcq(
        ["You can rest now.", "You must finish your work.", "May I finish now?", "I can finish it."],
        1,
      ),
      "You must finish your work.",
      ["'Must' shows something that has to be done."],
    ),
    q1(
      "e5b-canmaymust-05",
      "foundation",
      "Choose the correct word: 'I ___ swim very well.'",
      mcq(["can", "may", "must", "coulds"], 0),
      "can",
      ["Swimming well is an ability, so we use 'can'."],
    ),
    q1(
      "e5b-canmaymust-06",
      "foundation",
      "What is the negative of 'can'?",
      mcq(["mustn't", "can't", "won't", "didn't"], 1),
      "can't",
      ["'Can't' or 'cannot' means not able to."],
    ),
    q1(
      "e5b-canmaymust-07",
      "foundation",
      "Choose the correct word: '___ I go to the toilet, please?'",
      mcq(["Can", "May", "Must", "Woulds"], 1),
      "May",
      ["Asking permission politely uses 'may'."],
    ),
    q1(
      "e5b-canmaymust-08",
      "foundation",
      "Which word comes after 'must' in 'You must ___ your seatbelt'?",
      mcq(["wearing", "wore", "wear", "wears"], 2),
      "wear",
      ["After must use the base verb 'wear'."],
    ),
    q1(
      "e5b-canmaymust-09",
      "standard",
      "Which sentence uses 'must' correctly?",
      mcq(
        [
          "You must to do homework.",
          "You must doing homework.",
          "You must do homework.",
          "You must did homework.",
        ],
        2,
      ),
      "You must do homework.",
      ["After must comes the base verb 'do'."],
    ),
    q1(
      "e5b-canmaymust-10",
      "standard",
      "What does 'mustn't' mean?",
      mcq(
        ["not necessary", "not able to", "forbidden", "polite refusal"],
        2,
      ),
      "forbidden",
      ["'Mustn't' means it is not allowed."],
    ),
    q1(
      "e5b-canmaymust-11",
      "standard",
      "Choose the correct word: 'She ___ speak three languages.'",
      mcq(["can", "may", "must", "shoulds"], 0),
      "can",
      ["Speaking languages is an ability."],
    ),
    q1(
      "e5b-canmaymust-12",
      "standard",
      "Which is the MOST polite way to ask for permission?",
      mcq(
        ["Can I open the window?", "May I open the window?", "Must I open the window?", "I can open the window?"],
        1,
      ),
      "May I open the window?",
      ["'May' is the polite, formal choice for permission."],
    ),
    q1(
      "e5b-canmaymust-13",
      "standard",
      "Which sentence shows possibility?",
      mcq(
        ["It may rain tomorrow.", "It must rain tomorrow.", "It can rain tomorrow — I am sure.", "It can't rain tomorrow."],
        0,
      ),
      "It may rain tomorrow.",
      ["'May' can show something is possible but not certain."],
    ),
    q1(
      "e5b-canmaymust-14",
      "standard",
      "Choose the correct sentence.",
      mcq(
        ["He cans swim.", "He can swims.", "He can swim.", "He can swimming."],
        2,
      ),
      "He can swim.",
      ["After 'can' use the base verb 'swim'."],
    ),
    q1(
      "e5b-canmaymust-15",
      "standard",
      "Which sentence correctly uses 'can't'?",
      mcq(
        [
          "I can't to swim.",
          "I can't swims.",
          "I can't swim.",
          "I can't swimming.",
        ],
        2,
      ),
      "I can't swim.",
      ["After can't use the base verb."],
    ),
    q1(
      "e5b-canmaymust-16",
      "standard",
      "Read the passage. 'He must finish his chores before he can play.' What does 'must' tell us?",
      mcq(
        ["finishing chores is optional", "finishing chores is necessary", "he is able to finish chores", "playing is forbidden forever"],
        1,
      ),
      "finishing chores is necessary",
      ["'Must' shows a strong obligation — the chores have to be finished first."],
      farmPassage,
    ),
    q1(
      "e5b-canmaymust-17",
      "advanced",
      "Which pair matches helper to meaning correctly?",
      mcq(
        ["can = obligation, must = ability", "may = ability, can = obligation", "can = ability, must = obligation", "must = permission, may = ability"],
        2,
      ),
      "can = ability, must = obligation",
      ["Can shows ability; must shows obligation."],
    ),
    q1(
      "e5b-canmaymust-18",
      "advanced",
      "Put the words in order to make a sentence.",
      text(["you must wash your hands"]),
      "you must wash your hands",
      ["Subject + must + base verb: 'You must wash your hands.'"],
      sentenceSim(["You", "must", "wash", "your", "hands."]),
    ),
    bq({
      key: "e5b-canmaymust-19",
      difficulty: "advanced",
      prompt:
        "Write a sentence using 'must' to give an instruction about homework.",
      answer: text([
        "you must do your homework",
        "we must do our homework",
        "you must finish your homework",
        "students must do homework",
        "i must do my homework",
      ]),
      finalAnswer: "e.g. You must do your homework.",
      steps: [
        [
          "'Must' expresses obligation — something that has to be done.",
          "Choose the right helper.",
          "B1",
        ],
        [
          "After 'must' use the base verb: must do, must finish.",
          "Use the base form of the main verb.",
          "M1",
        ],
        [
          "Any correct sentence with must + base verb about homework.",
          "Award for a grammatical sentence.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible sentence using 'must' with a base verb."],
    }),
    q1(
      "e5b-canmaymust-20",
      "advanced",
      "Which sentence shows the CORRECT difference between 'can' and 'may'?",
      mcq(
        [
          "'Can I sit down?' is more polite than 'May I sit down?'",
          "'May I sit down?' is more polite than 'Can I sit down?'",
          "'Can' and 'may' mean exactly the same thing",
          "'May' shows ability and 'can' shows obligation",
        ],
        1,
      ),
      "'May I sit down?' is more polite than 'Can I sit down?'",
      ["'May' is the more formal, polite choice for permission."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. should, could and would                                          */
/* ------------------------------------------------------------------ */

const shouldCouldWould = makeConcept({
  slug: "should-could-would",
  title: "should, could and would",
  summary:
    "should gives advice, could shows past ability or polite requests, and would makes polite requests and offers.",
  lesson: {
    objectives: [
      "Use should and shouldn't for advice",
      "Use could for past ability and polite requests",
      "Use would for polite requests, offers and willingness",
    ],
    explanation: [
      "'Should' gives advice or tells what is the right thing to do: 'You should drink more water', 'We should leave early'. Its negative 'shouldn't' warns against something: 'You shouldn't stay up late'.",
      "'Could' is the past tense of 'can', so it shows past ability: 'When I was five, I could not swim'. It is also a polite way to ask: 'Could you help me, please?'",
      "'Would' is the past tense of 'will'. It makes requests and offers polite: 'Would you like some tea?', 'Would you open the door, please?'. It also shows willingness: 'I would help you if I could'.",
      "After should, could and would the main verb stays in the base form: 'should go', 'could come', 'would help'. Compare the politeness: 'Give me the book' is direct, 'Could you give me the book?' is polite, and 'Would you mind giving me the book?' is very polite.",
    ],
    keyFacts: [
      {
        title: "should",
        statement: "Advice: You should rest. Negative: shouldn't.",
      },
      {
        title: "could",
        statement: "Past ability or polite request: I could swim then. Could you help?",
      },
      {
        title: "would",
        statement: "Polite request, offer or willingness: Would you like tea?",
      },
      {
        title: "Base verb",
        statement: "After should, could and would use the base verb: should go.",
      },
      {
        title: "Politeness order",
        statement: "Direct < could/would you < would you mind.",
      },
    ],
    workedExample: {
      problem:
        "Choose the best helper: '___ you please pass me the salt?' (polite)",
      diagram: modalTable,
      steps: [
        "The sentence asks politely for something, so 'could' or 'would' fits.",
        "'Could you please pass me the salt?' is correct and polite.",
      ],
      answer: "Could",
    },
    commonMistakes: [
      "Using 'should' for permission instead of 'may' or 'can'",
      "Adding -s to the main verb: 'she should goes' should be 'she should go'",
      "Confusing 'would' (polite request) with 'will' (future)",
    ],
    realLifeLink:
      "We say 'You should see a doctor' when giving advice, 'Could you repeat that?' when we did not hear clearly, and 'Would you like some tea?' when we offer a visitor a drink.",
    diagrams: [modalTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Modal helper verbs",
      statement:
        "Helper verbs like should, could and would that add meaning such as advice, ability or politeness.",
    },
    {
      kind: "convention",
      title: "Base verb after helpers",
      statement:
        "After should, could and would use the base verb: should go, could come, would help.",
    },
  ],
  questions: [
    q1(
      "e5b-shouldcouldwould-01",
      "foundation",
      "What does 'should' show?",
      mcq(
        ["strong obligation", "advice", "past ability", "future time"],
        1,
      ),
      "advice",
      ["'Should' tells someone what is the right thing to do."],
    ),
    q1(
      "e5b-shouldcouldwould-02",
      "foundation",
      "What is 'could' the past tense of?",
      mcq(["will", "can", "must", "should"], 1),
      "can",
      ["'Could' is the past tense of 'can'."],
    ),
    q1(
      "e5b-shouldcouldwould-03",
      "foundation",
      "Which sentence gives advice?",
      mcq(
        ["You should eat more fruit.", "You must eat fruit now.", "You can eat fruit.", "You would eat fruit."],
        0,
      ),
      "You should eat more fruit.",
      ["'Should' is used for advice."],
    ),
    q1(
      "e5b-shouldcouldwould-04",
      "foundation",
      "Choose the correct word: '___ I have some water, please?' (polite)",
      mcq(["Should", "Would", "Must", "Will"], 1),
      "Would",
      ["'Would' makes a polite request or offer."],
    ),
    q1(
      "e5b-shouldcouldwould-05",
      "foundation",
      "What does 'shouldn't' mean?",
      mcq(
        ["it is forbidden forever", "it is not advised", "it is impossible", "it is polite"],
        1,
      ),
      "it is not advised",
      ["'Shouldn't' advises against something."],
    ),
    q1(
      "e5b-shouldcouldwould-06",
      "foundation",
      "Choose the correct sentence.",
      mcq(
        ["She should goes home.", "She should go home.", "She should going home.", "She should went home."],
        1,
      ),
      "She should go home.",
      ["After 'should' use the base verb 'go'."],
    ),
    q1(
      "e5b-shouldcouldwould-07",
      "foundation",
      "Which sentence shows past ability?",
      mcq(
        ["I could swim when I was ten.", "I can swim now.", "I will swim tomorrow.", "I should swim daily."],
        0,
      ),
      "I could swim when I was ten.",
      ["'Could' is past 'can' — an ability in the past."],
    ),
    q1(
      "e5b-shouldcouldwould-08",
      "foundation",
      "Which sentence makes a polite offer?",
      mcq(
        ["I give you tea.", "You must take tea.", "Would you like some tea?", "I can give tea."],
        2,
      ),
      "Would you like some tea?",
      ["'Would you like' is the polite way to offer."],
    ),
    q1(
      "e5b-shouldcouldwould-09",
      "standard",
      "Choose the best word for advice: 'You ___ see a doctor about that cough.'",
      mcq(["must", "should", "could of", "woulds"], 1),
      "should",
      ["Seeing a doctor is good advice — 'should'."],
    ),
    q1(
      "e5b-shouldcouldwould-10",
      "standard",
      "Which is the MOST polite request?",
      mcq(
        ["Give me the book.", "Could you give me the book?", "You will give me the book.", "I can take the book."],
        1,
      ),
      "Could you give me the book?",
      ["'Could you' softens a request politely."],
    ),
    q1(
      "e5b-shouldcouldwould-11",
      "standard",
      "Choose the correct word: '___ you help me carry this bag?'",
      mcq(["Would", "Should", "Must", "Am"], 0),
      "Would",
      ["'Would you help me' is a polite request."],
    ),
    q1(
      "e5b-shouldcouldwould-12",
      "standard",
      "Which sentence correctly uses 'could'?",
      mcq(
        ["She could sings well.", "She could sing well.", "She could singing well.", "She could sang well."],
        1,
      ),
      "She could sing well.",
      ["After 'could' use the base verb 'sing'."],
    ),
    q1(
      "e5b-shouldcouldwould-13",
      "standard",
      "Which sentence shows willingness?",
      mcq(
        ["I would help you if I had time.", "I must help you.", "I can help you yesterday.", "I should helped you."],
        0,
      ),
      "I would help you if I had time.",
      ["'Would' shows willingness in a conditional sentence."],
    ),
    q1(
      "e5b-shouldcouldwould-14",
      "standard",
      "Which sentence advises AGAINST something?",
      mcq(
        ["You should study hard.", "You shouldn't play near the road.", "You could play outside.", "You must play inside."],
        1,
      ),
      "You shouldn't play near the road.",
      ["'Shouldn't' warns against an action."],
    ),
    q1(
      "e5b-shouldcouldwould-15",
      "standard",
      "Read the passage. 'You should see a doctor.' What does 'should' tell the reader?",
      mcq(
        ["it is impossible", "it is the best advice", "it is forbidden", "it already happened"],
        1,
      ),
      "it is the best advice",
      ["'Should' gives advice — seeing a doctor is recommended."],
      farmPassage,
    ),
    q1(
      "e5b-shouldcouldwould-16",
      "standard",
      "Which word completes the sentence? '___ you repeat that, please? I did not hear.'",
      mcq(["Should", "Would", "Must", "Can of"], 1),
      "Would",
      ["'Would you repeat that' is a polite request."],
    ),
    q1(
      "e5b-shouldcouldwould-17",
      "advanced",
      "Which pair is matched correctly?",
      mcq(
        ["should = ability, could = advice", "could = past ability, would = polite request", "would = obligation, should = past ability", "could = obligation, would = advice"],
        1,
      ),
      "could = past ability, would = polite request",
      ["Could is past can; would makes polite requests."],
    ),
    q1(
      "e5b-shouldcouldwould-18",
      "advanced",
      "Put the words in order to make a sentence.",
      text(["you should drink more water"]),
      "you should drink more water",
      ["Subject + should + base verb: 'You should drink more water.'"],
      sentenceSim(["You", "should", "drink", "more", "water."]),
    ),
    bq({
      key: "e5b-shouldcouldwould-19",
      difficulty: "advanced",
      prompt:
        "Write a polite request asking a friend to help you with homework.",
      answer: text([
        "could you help me with my homework",
        "would you help me with my homework",
        "could you please help me with homework",
        "would you please help me with my homework",
      ]),
      finalAnswer: "e.g. Could you help me with my homework?",
      steps: [
        [
          "A polite request uses 'could' or 'would' + subject + base verb.",
          "Choose a polite helper.",
          "B1",
        ],
        [
          "The main verb must be in the base form: help, not helps.",
          "Check the verb form.",
          "M1",
        ],
        [
          "Any correct polite request about homework.",
          "Award for a grammatical polite request.",
          "A1",
        ],
      ],
      notes: ["Accept 'could you' or 'would you' with or without 'please'."],
    }),
    q1(
      "e5b-shouldcouldwould-20",
      "advanced",
      "Which sentence correctly uses 'would'?",
      mcq(
        [
          "I would went home.",
          "I would to go home.",
          "I would go home if it rained.",
          "I would going home.",
        ],
        2,
      ),
      "I would go home if it rained.",
      ["After 'would' use the base verb 'go'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */

export const english5ExpandB: StrandSeed = {
  slug: "verbs-and-tense",
  title: "Verbs and Tense",
  subStrands: [
    {
      slug: "time-and-action",
      title: "Time and action",
      description:
        "The simple present for habits and facts; the present continuous for actions happening now.",
      concepts: [simplePresent, presentContinuous],
    },
    {
      slug: "helper-verbs",
      title: "Helper verbs",
      description:
        "Modal helpers: can, may, must for ability, permission and obligation; should, could and would for advice, past ability and polite requests.",
      concepts: [canMayMust, shouldCouldWould],
    },
  ],
};
