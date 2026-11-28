import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  tenseSim,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 7 English — expansion strand.
 * New ground beyond the four existing strands: word study (synonyms,
 * antonyms, prefixes, suffixes and context clues) and grammar in use
 * (verb tenses, direct and reported speech). Question keys are prefixed
 * "e7a-" so they stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const synonymTable = table(
  ["Word", "Synonym (similar meaning)", "Antonym (opposite meaning)"],
  [
    ["happy", "glad", "sad"],
    ["big", "large", "small"],
    ["fast", "quick", "slow"],
    ["begin", "start", "end"],
    ["brave", "courageous", "cowardly"],
  ],
  "Synonyms and antonyms",
);

const prefixTable = table(
  ["Prefix", "Meaning", "Word built", "New meaning"],
  [
    ["un-", "not", "happy → unhappy", "not happy"],
    ["re-", "again", "write → rewrite", "write again"],
    ["dis-", "not / opposite", "agree → disagree", "do not agree"],
    ["mis-", "wrongly", "understand → misunderstand", "understand wrongly"],
    ["pre-", "before", "pay → prepay", "pay before"],
  ],
  "Common prefixes",
);

const suffixTable = table(
  ["Suffix", "Adds what?", "Word built", "New meaning"],
  [
    ["-ful", "full of", "care → careful", "full of care"],
    ["-less", "without", "hope → hopeless", "without hope"],
    ["-ly", "how it is done", "quick → quickly", "in a quick way"],
    ["-ness", "a quality", "kind → kindness", "the quality of being kind"],
    ["-er", "a person who", "teach → teacher", "a person who teaches"],
  ],
  "Common suffixes",
);

const contextClueFlow = flow(
  "Guessing a word from its clues",
  [
    [
      "Read the whole sentence",
      "Do not stop at the new word. Read the words before and after it.",
      "eye",
    ],
    [
      "Look for clue words",
      "Words such as 'because', 'but', 'so' and punctuation can point to the meaning.",
      "search",
    ],
    [
      "Think of what fits",
      "Ask: what word would make sense here? It must fit both the meaning and the grammar.",
      "bulb",
    ],
    [
      "Check by rereading",
      "Put your guess into the sentence and read it again to be sure it sounds right.",
      "check",
    ],
  ],
  { caption: "You do not need a dictionary for every new word." },
);

const tenseTable = table(
  ["Tense", "Form", "When it is used", "Example"],
  [
    [
      "Simple present",
      "walk / walks",
      "Habits and facts",
      "We walk to school every day.",
    ],
    [
      "Present continuous",
      "am/is/are + -ing",
      "Happening now",
      "She is walking to school now.",
    ],
    [
      "Simple past",
      "walked / went",
      "Finished actions",
      "We walked to school yesterday.",
    ],
    [
      "Simple future",
      "will + base",
      "Plans and predictions",
      "We will walk to school tomorrow.",
    ],
    [
      "Present perfect",
      "have/has + participle",
      "Past with a present result",
      "We have walked five kilometres today.",
    ],
  ],
  "The main verb tenses",
);

const tenseTimeline = flow(
  "The time line of verb tenses",
  [
    [
      "Past",
      "Simple past and past continuous talk about finished time.",
      "timer",
    ],
    [
      "Now",
      "Simple present and present continuous talk about habits and what is happening now.",
      "zap",
    ],
    [
      "Future",
      "Simple future with will or going to talks about what has not happened yet.",
      "layers",
    ],
    [
      "Perfect tenses",
      "Have/has/had plus the participle link past actions to the present or another past point.",
      "check",
    ],
  ],
  { caption: "Choose the tense that matches the time of the action." },
);

const directSpeechTable = table(
  ["Direct speech", "Reported speech"],
  [
    ['"I am tired," said Wanjiru.', 'Wanjiru said (that) she was tired.'],
    ['"We will win," said the coach.', 'The coach said (that) they would win.'],
    ['"I have finished," said Otieno.', 'Otieno said (that) he had finished.'],
    [
      '"Do you like mangoes?" asked Achieng.',
      'Achieng asked if I liked mangoes.',
    ],
  ],
  "From direct speech to reported speech",
);

const reportedFlow = flow(
  "Changing direct speech to reported speech",
  [
    [
      "Remove the speech marks",
      "Reported speech is part of the sentence, so the quotation marks and commas go.",
      "cross",
    ],
    [
      "Move the reporting words",
      'Instead of said Wanjiru at the end, we write Wanjiru said before the reported words.',
      "layers",
    ],
    [
      "Backshift the tense",
      "Present becomes past (am → was), will becomes would, and have/has becomes had.",
      "timer",
    ],
    [
      "Change pronouns and time words",
      "I becomes he or she, we becomes they, and now becomes then, today becomes that day.",
      "people",
    ],
    [
      "Change questions to statements",
      "Direct questions become reported questions with if or whether, with statement word order.",
      "search",
    ],
  ],
  { caption: "Reported speech tells what someone said without using their exact words." },
);

/* ================================================================== */
/* Concept 1: Synonyms and antonyms                                    */
/* ================================================================== */

const synonymsAntonyms = makeConcept({
  slug: "e7a-synonyms-antonyms",
  title: "Synonyms and antonyms",
  summary:
    "Use synonyms to replace words with similar meanings and antonyms to show opposites.",
  lesson: {
    objectives: [
      "Identify synonyms and antonyms of common words",
      "Choose a synonym that fits the meaning of a sentence",
      "Use antonyms correctly to show contrast",
    ],
    explanation: [
      "A synonym is a word that has the same or nearly the same meaning as another word. 'Happy' and 'glad' are synonyms; so are 'big' and 'large', and 'begin' and 'start'. Writers use synonyms to avoid repeating the same word again and again.",
      "An antonym is a word that means the opposite of another word. The antonym of 'happy' is 'sad', of 'big' is 'small', and of 'begin' is 'end'. Antonyms help us compare and show contrast: 'The river was narrow here, but wide further down.'",
      "Synonyms are not always perfect matches. 'Begin' and 'commence' are synonyms, but 'commence' is a formal word used in notices, while 'start' is an everyday word. Choose the word that suits the situation and the reader.",
      "Some words have no true opposite, such as 'book' or 'tree'. Other words have more than one antonym: 'light' can mean not heavy (antonym: heavy) or bright (antonym: dark). Always read the whole sentence to decide which meaning the writer intends.",
    ],
    keyFacts: [
      {
        title: "Synonym",
        statement: "A word with the same or nearly the same meaning as another word.",
      },
      {
        title: "Antonym",
        statement: "A word that means the opposite of another word.",
      },
      {
        title: "Near matches",
        statement: "Some synonyms are close but not exact; choose the word that fits.",
      },
      {
        title: "Register",
        statement: "Formal synonyms like 'purchase' suit notices; 'buy' suits everyday speech.",
      },
    ],
    workedExample: {
      problem:
        'In the sentence "The pupils were happy because the holiday began", give a synonym for "happy" and an antonym for "began".',
      diagram: synonymTable,
      steps: [
        "Look for a word with the same meaning as happy. 'Glad' fits: the pupils were glad.",
        "Look for the opposite of began. 'Began' means started, and its opposite is 'ended'.",
      ],
      answer: "Synonym: glad. Antonym: ended.",
    },
    commonMistakes: [
      "Choosing a word that sounds similar but has a different meaning",
      "Giving an antonym that only works for one meaning of a word with several meanings",
      "Using a very formal synonym in a friendly sentence where it sounds strange",
    ],
    realLifeLink:
      "News headlines, instructions on medicine packets and adverts all use synonyms to say the same thing in fewer words: 'buy' becomes 'purchase', 'big sale' becomes 'mega offer'.",
    diagrams: [synonymTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Synonym",
      statement:
        "A synonym is a word with the same or nearly the same meaning as another word.",
    },
    {
      kind: "definition",
      title: "Antonym",
      statement: "An antonym is a word that means the opposite of another word.",
    },
  ],
  questions: [
    q1(
      "e7a-syn-1",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["Glad means happy or pleased, so it is a synonym."],
    ),
    q1(
      "e7a-syn-2",
      "foundation",
      "Which word is an antonym of 'big'?",
      mcq(["large", "huge", "small", "wide"], 2),
      "small",
      ["Small means the opposite of big."],
    ),
    q1(
      "e7a-syn-3",
      "foundation",
      "What is a synonym?",
      mcq(
        [
          "A word that means the opposite",
          "A word that sounds the same",
          "A word with the same or nearly the same meaning",
          "A word that rhymes",
        ],
        2,
      ),
      "A word with the same or nearly the same meaning",
      ["Synonyms share meaning, not sound or spelling."],
    ),
    q1(
      "e7a-syn-4",
      "foundation",
      "What is an antonym?",
      mcq(
        [
          "A word with the same meaning",
          "A word that means the opposite",
          "A shortened form of a word",
          "A word added to the front of another word",
        ],
        1,
      ),
      "A word that means the opposite",
      ["Antonyms are opposites."],
    ),
    q1(
      "e7a-syn-5",
      "standard",
      "Use the table. Which pair is NOT a synonym pair?",
      mcq(
        ["fast / quick", "begin / start", "happy / sad", "brave / courageous"],
        2,
      ),
      "happy / sad",
      ["Happy and sad are antonyms, not synonyms."],
      synonymTable,
    ),
    q1(
      "e7a-syn-6",
      "standard",
      "Choose the best synonym of 'rapid' in: The train made a ___ journey to Mombasa.",
      mcq(["slow", "quick", "sleepy", "polite"], 1),
      "quick",
      ["Rapid means fast, so quick fits the sentence."],
    ),
    q1(
      "e7a-syn-7",
      "standard",
      "Choose the best antonym of 'ancient' in: The museum holds ___ and modern objects.",
      mcq(["old", "new", "broken", "wooden"], 1),
      "new",
      ["The contrast with modern needs an antonym; new is the opposite of ancient here."],
    ),
    q1(
      "e7a-syn-8",
      "standard",
      "Which sentence uses a synonym of 'purchase' correctly?",
      mcq(
        [
          "We purchase lunch every day at noon.",
          "I will purchase a new book from the bookshop.",
          "She purchased very loudly in class.",
          "They purchase to the market by bus.",
        ],
        1,
      ),
      "I will purchase a new book from the bookshop.",
      ["Purchase means buy; only this sentence uses it with the right meaning and grammar."],
    ),
    q1(
      "e7a-syn-9",
      "standard",
      "The word 'commence' is a formal synonym of which everyday word?",
      mcq(["finish", "begin", "buy", "hide"], 1),
      "begin",
      ["Commence means begin or start."],
    ),
    q1(
      "e7a-syn-10",
      "foundation",
      "Give a synonym of 'begin'.",
      text(["start", "commence", "initiate"]),
      "start",
      ["Start and commence are synonyms of begin."],
    ),
    q1(
      "e7a-syn-11",
      "foundation",
      "Give an antonym of 'brave'.",
      text(["cowardly", "afraid", "timid", "fearful"]),
      "cowardly",
      ["Cowardly means not brave."],
    ),
    q1(
      "e7a-syn-12",
      "standard",
      "Read the sentence. 'The arid land could not grow crops.' Which word means the opposite of 'arid'?",
      mcq(["dry", "fertile", "sandy", "flat"], 1),
      "fertile",
      ["The green fields show the opposite of arid: fertile or well-watered."],
      passage(
        "prose",
        [
          "The [arid] land around the village could not grow crops. Last year the rains failed for three months. The people walked far to the river to fetch water for their goats.",
          "This year, after the long rains, the same fields turned green and the farmers planted maize with hope.",
        ],
        { title: "The dry land", caption: "Read the passage, then answer." },
      ),
    ),
    bq({
      key: "e7a-syn-13",
      difficulty: "standard",
      prompt:
        "Write one synonym and one antonym for the word 'generous'.",
      answer: text([
        "kind, mean",
        "kind, stingy",
        "liberal, mean",
        "giving, stingy",
        "charitable, selfish",
        "kind, selfish",
      ]),
      finalAnswer: "Synonym: kind. Antonym: mean (or stingy).",
      steps: [
        ["Generous means willing to give.", "Identify the meaning of the word.", "M1"],
        ["Synonym: kind, giving, liberal or charitable. Antonym: mean, stingy or selfish.", "One mark for a correct synonym and one for a correct antonym.", "A1"],
      ],
      notes: ["Accept any reasonable synonym and antonym, written as 'synonym, antonym'."],
    }),
    q1(
      "e7a-syn-14",
      "advanced",
      "The word 'light' has two meanings. Which pair shows an antonym for each meaning?",
      mcq(
        [
          "heavy for 'not heavy'; dark for 'bright'",
          "dark for 'not heavy'; heavy for 'bright'",
          "heavy for both meanings",
          "dark for both meanings",
        ],
        0,
      ),
      "heavy for 'not heavy'; dark for 'bright'",
      ["Light meaning weight has antonym heavy; light meaning brightness has antonym dark."],
    ),
    q1(
      "e7a-syn-15",
      "advanced",
      "Why is 'purchase' usually not the best word in this sentence? 'Can I purchase your pen for a minute?'",
      mcq(
        [
          "It is spelled wrongly",
          "It is a formal word that sounds strange in everyday speech",
          "It has no meaning",
          "It is an antonym of buy",
        ],
        1,
      ),
      "It is a formal word that sounds strange in everyday speech",
      ["Purchase is a formal synonym of buy; borrow or use fits better here."],
    ),
    q1(
      "e7a-syn-16",
      "foundation",
      "Which word is an antonym of 'ancient'?",
      mcq(["old", "modern", "historic", "antique"], 1),
      "modern",
      ["Modern means new or current, the opposite of ancient."],
    ),
    q1(
      "e7a-syn-17",
      "foundation",
      "Choose the synonym of 'tiny' that best completes: The ___ ant carried a leaf.",
      mcq(["small", "large", "heavy", "quick"], 0),
      "small",
      ["Tiny means very small."],
    ),
    q1(
      "e7a-syn-18",
      "standard",
      "Which pair are synonyms of each other?",
      mcq(
        ["silent / quiet", "ancient / modern", "expand / shrink", "borrow / lend"],
        0,
      ),
      "silent / quiet",
      ["Silent and quiet both mean making little noise."],
    ),
    q1(
      "e7a-syn-19",
      "foundation",
      "Give an antonym of 'loud'.",
      text(["quiet", "soft", "silent"]),
      "quiet",
      ["Quiet is the opposite of loud."],
    ),
    q1(
      "e7a-syn-20",
      "standard",
      "In the notice 'All pupils must commence assembly at 8 a.m.', which everyday word could replace 'commence' without changing the meaning?",
      mcq(["finish", "start", "attend", "leave"], 1),
      "start",
      ["Commence means start or begin."],
    ),
    bq({
      key: "e7a-syn-21",
      difficulty: "standard",
      prompt:
        "Rewrite the sentence using a synonym of 'said': 'The head teacher said the assembly was important.'",
      answer: text([
        "The head teacher stated that the assembly was important.",
        "The head teacher announced that the assembly was important.",
        "The head teacher declared that the assembly was important.",
      ]),
      finalAnswer: "e.g. The head teacher stated that the assembly was important.",
      steps: [
        ["Choose a synonym of 'said', such as stated or announced.", "Identify a suitable synonym.", "M1"],
        ["Rewrite the sentence keeping the same meaning.", "Replace only the word 'said'.", "A1"],
      ],
      notes: ["Accept any reasonable synonym of 'said'."],
    }),
    q1(
      "e7a-syn-22",
      "advanced",
      "Which sentence uses 'light' as an antonym pair correctly?",
      mcq(
        [
          "The light bag was heavy to carry.",
          "The dark room was bright at noon.",
          "Turn off the light so the room is dark.",
          "She wore a heavy coat on the cold, light morning.",
        ],
        2,
      ),
      "Turn off the light so the room is dark.",
      ["Here light means lamp brightness and dark is its antonym."],
    ),
    q1(
      "e7a-syn-23",
      "standard",
      "Give a synonym of 'frightened'.",
      text(["afraid", "scared", "terrified", "fearful"]),
      "afraid",
      ["Afraid, scared and terrified are synonyms of frightened."],
    ),
    q1(
      "e7a-syn-24",
      "foundation",
      "Which word is an antonym of 'fast'?",
      mcq(["slow", "quick", "rapid", "speedy"], 0),
      "slow",
      ["Slow is the opposite of fast."],
    ),
    q1(
      "e7a-syn-25",
      "standard",
      "The tiles are jumbled. Which is the correct synonym sentence?",
      mcq(
        [
          "The pupils were glad when the rain stopped.",
          "Glad the pupils were when stopped the rain.",
          "When the rain stopped the glad pupils were.",
          "The rain stopped glad when the pupils were.",
        ],
        0,
      ),
      "The pupils were glad when the rain stopped.",
      ["Only this is a correct sentence using glad as a synonym of happy."],
      sentenceSim(
        [
          "The",
          "pupils",
          "were",
          "glad",
          "when",
          "the",
          "rain",
          "stopped.",
        ],
        { interactive: false, hideResult: true },
      ),
    ),
    q1(
      "e7a-syn-26",
      "advanced",
      "Choose the sentence where the synonym is used in the correct register.",
      mcq(
        [
          "'We will commence our journey at dawn,' said the tour guide.",
          "'Wassup, gonna commence breakfast?' asked the baby brother.",
          "'Commence me that pen, will you?' said the pupil.",
          "'The commence was delicious,' said the chef about the soup.",
        ],
        0,
      ),
      "'We will commence our journey at dawn,' said the tour guide.",
      ["Commence is formal; it fits formal speech, not casual requests."],
    ),
    q1(
      "e7a-syn-27",
      "standard",
      "Give an antonym of 'ancient' that fits: The ___ building was only ten years old.",
      text(["modern", "new"]),
      "modern",
      ["Modern or new contrasts with ancient."],
    ),
    q1(
      "e7a-syn-28",
      "foundation",
      "Which word is a synonym of 'end'?",
      mcq(["finish", "start", "begin", "open"], 0),
      "finish",
      ["Finish and end mean the same."],
    ),
    q1(
      "e7a-syn-29",
      "advanced",
      "A pupil writes 'The food was tiny and delicious.' Which is the best synonym of 'tiny' here?",
      mcq(["huge", "small", "warm", "fresh"], 1),
      "small",
      ["Tiny describes size, so small fits."],
    ),
    q1(
      "e7a-syn-30",
      "standard",
      "Which of these is a synonym of 'assist'?",
      mcq(["help", "hinder", "hide", "hate"], 0),
      "help",
      ["Assist is a formal synonym of help."],
    ),
  ],
});

/* ================================================================== */
/* Concept 2: Prefixes, suffixes and context clues                    */
/* ================================================================== */

const wordBuilding = makeConcept({
  slug: "e7a-word-building",
  title: "Prefixes, suffixes and context clues",
  summary:
    "Build new words with prefixes and suffixes and guess meaning from the clues in a sentence.",
  lesson: {
    objectives: [
      "Use common prefixes such as un-, re-, dis-, mis- and pre-",
      "Use common suffixes such as -ful, -less, -ly, -ness and -er",
      "Use context clues to work out the meaning of an unfamiliar word",
    ],
    explanation: [
      "A prefix is a group of letters added to the front of a word to change its meaning. 'Un-' means not: happy becomes unhappy, kind becomes unkind. 'Re-' means again: write becomes rewrite, read becomes reread. 'Dis-' means not or the opposite: agree becomes disagree, appear becomes disappear. 'Mis-' means wrongly: understand becomes misunderstand. 'Pre-' means before: pay becomes prepay, view becomes preview.",
      "A suffix is a group of letters added to the end of a word. '-ful' means full of: care becomes careful, help becomes helpful. '-less' means without: hope becomes hopeless, home becomes homeless. '-ly' often turns an adjective into an adverb: quick becomes quickly, careful becomes carefully. '-ness' names a quality: kind becomes kindness, dark becomes darkness. '-er' names a person or thing that does something: teach becomes teacher, play becomes player.",
      "Sometimes a word has both a prefix and a suffix, as in un + kind + ness = unkindness, or re + read + able = rereadable. Knowing the parts helps you understand a long word.",
      "When you meet a word you do not know, use context clues: the words around it. Read the whole sentence and look for hints. A definition clue explains the word directly: 'The arid, or dry, land...' A contrast clue uses but or however: 'The path was steep but short.' An example clue gives examples after such as. Rereading the sentence with your guess confirms it.",
    ],
    keyFacts: [
      {
        title: "Prefix",
        statement: "Letters added to the front of a word to change its meaning.",
      },
      {
        title: "Suffix",
        statement: "Letters added to the end of a word, often changing its word class.",
      },
      {
        title: "un-, re-, dis-, mis-, pre-",
        statement: "Mean not, again, not/opposite, wrongly and before.",
      },
      {
        title: "Context clues",
        statement: "The words around an unfamiliar word can reveal its meaning.",
      },
    ],
    workedExample: {
      problem:
        "What does 'unbelievable' mean? Break it into parts.",
      diagram: prefixTable,
      steps: [
        "Find the root word: believe means to accept as true.",
        "'Un-' means not and '-able' means able to be.",
        "So unbelievable means not able to be believed.",
      ],
      answer: "Not able to be believed; astonishing.",
    },
    commonMistakes: [
      "Adding a prefix without changing the spelling rules, as in 'unhappy' written 'unhapy'",
      "Thinking every word beginning with 're-' means again; 'report' and 'rest' are not re-words",
      "Guessing a meaning from one word instead of reading the whole sentence",
    ],
    realLifeLink:
      "Science words are often built from prefixes: 'predict' (pre- + dict), 'microscope', 'thermometer'. Readers of instructions and labels use word parts every day.",
    diagrams: [prefixTable, suffixTable, contextClueFlow],
  },
  principles: [
    {
      kind: "convention",
      title: "Prefix position",
      statement: "A prefix comes at the front of a word; a suffix comes at the end.",
    },
    {
      kind: "convention",
      title: "Spelling after prefixes",
      statement:
        "Keep the root spelling: un + happy = unhappy; re + write = rewrite.",
    },
  ],
  questions: [
    q1(
      "e7a-wb-1",
      "foundation",
      "What does the prefix 'un-' mean?",
      mcq(["again", "not", "before", "wrongly"], 1),
      "not",
      ["Un- means not: unhappy = not happy."],
    ),
    q1(
      "e7a-wb-2",
      "foundation",
      "What does the prefix 're-' mean?",
      mcq(["not", "before", "again", "without"], 2),
      "again",
      ["Re- means again: rewrite = write again."],
    ),
    q1(
      "e7a-wb-3",
      "foundation",
      "Which word means 'without hope'?",
      mcq(["hopeful", "hopeless", "hoping", "hoped"], 1),
      "hopeless",
      ["-less means without, so hopeless means without hope."],
    ),
    q1(
      "e7a-wb-4",
      "foundation",
      "What does the suffix '-ful' add to 'care'?",
      mcq(
        [
          "careful, meaning full of care",
          "careless, meaning without care",
          "cares, meaning more than one care",
          "cared, meaning in the past",
        ],
        0,
      ),
      "careful, meaning full of care",
      ["-ful means full of."],
    ),
    q1(
      "e7a-wb-5",
      "standard",
      "Use the prefix table. Which word means 'pay before'?",
      mcq(["repay", "prepay", "unpay", "mispay"], 1),
      "prepay",
      ["Pre- means before, so prepay means pay before."],
      prefixTable,
    ),
    q1(
      "e7a-wb-6",
      "foundation",
      "Which word means 'understand wrongly'?",
      mcq(["understandable", "misunderstand", "disunderstand", "preunderstand"], 1),
      "misunderstand",
      ["Mis- means wrongly."],
    ),
    q1(
      "e7a-wb-7",
      "foundation",
      "Choose the correct meaning of 'disagree'.",
      mcq(
        ["to agree again", "to not agree", "to pay early", "to be full of agreement"],
        1,
      ),
      "to not agree",
      ["Dis- means not or the opposite."],
    ),
    q1(
      "e7a-wb-8",
      "standard",
      "The tiles are jumbled. Which is the correct sentence?",
      mcq(
        [
          "Please rewrite your essay neatly.",
          "Rewrite please your essay neatly.",
          "Your essay neatly rewrite please.",
          "Neatly rewrite please essay your.",
        ],
        0,
      ),
      "Please rewrite your essay neatly.",
      ["Rewrite = write again; the sentence must be in correct order."],
      sentenceSim(
        ["Please", "rewrite", "your", "essay", "neatly."],
        { interactive: false, hideResult: true },
      ),
    ),
    q1(
      "e7a-wb-9",
      "foundation",
      "What does '-ness' turn 'kind' into?",
      mcq(["kindly", "kindness", "unkind", "kinder"], 1),
      "kindness",
      ["-ness names a quality: kindness."],
    ),
    q1(
      "e7a-wb-10",
      "foundation",
      "What is the root word in 'unhappiness'?",
      mcq(["happy", "happiness", "unhappy", "hap"], 1),
      "happiness",
      ["Unhappy + ness: the root word is happiness."],
    ),
    q1(
      "e7a-wb-11",
      "standard",
      "In the sentence 'The arid, or dry, land could not grow crops', the phrase 'or dry' is a context clue. What does 'arid' mean?",
      mcq(["wet", "dry", "fertile", "cold"], 1),
      "dry",
      ["The clue 'or dry' defines arid directly."],
      passage(
        "prose",
        [
          "The arid, or dry, land around the village could not grow crops. The farmers planted only when the rains came.",
        ],
        { title: "A definition clue" },
      ),
    ),
    q1(
      "e7a-wb-12",
      "advanced",
      "'The path was steep but short.' The word 'but' signals a contrast. What does 'steep' most likely mean?",
      mcq(["level", "sloping sharply", "wide", "sandy"], 1),
      "sloping sharply",
      ["The contrast with 'short' shows steep describes the slope."],
    ),
    bq({
      key: "e7a-wb-13",
      difficulty: "standard",
      prompt:
        "Build a new word by adding 'un-' and '-able' to 'read', then give its meaning.",
      answer: text(["unreadable"]),
      finalAnswer: "unreadable — not able to be read.",
      steps: [
        ["Root word: read.", "Identify the base word.", "M1"],
        ["Add the prefix and suffix: un + read + able = unreadable.", "Build the word correctly.", "A1"],
        ["Meaning: not able to be read.", "Explain the meaning using the parts.", "A1"],
      ],
    }),
    q1(
      "e7a-wb-14",
      "advanced",
      "Which word is NOT built with the prefix 're-' meaning again?",
      mcq(["rewrite", "reread", "report", "rebuild"], 2),
      "report",
      ["Report is not re- + port; it does not mean port again."],
    ),
    q1(
      "e7a-wb-15",
      "standard",
      "Use the suffix table. Which word names 'a person who plays'?",
      mcq(["playful", "player", "played", "playing"], 1),
      "player",
      ["-er names a person who does something."],
      suffixTable,
    ),
    q1(
      "e7a-wb-16",
      "advanced",
      "Choose the sentence where the context clue is used correctly to guess 'nocturnal'.",
      mcq(
        [
          "The nocturnal bat hunts insects after sunset.",
          "The nocturnal sun rises in the morning.",
          "Nocturnal means playing football, the coach said.",
          "We ate nocturnal rice for lunch.",
        ],
        0,
      ),
      "The nocturnal bat hunts insects after sunset.",
      ["Nocturnal relates to night; only the bat sentence fits."],
    ),
    q1(
      "e7a-wb-17",
      "foundation",
      "What does 'pre-' mean in 'preview'?",
      mcq(["after", "before", "not", "again"], 1),
      "before",
      ["Pre- means before: a preview is seen before."],
    ),
    q1(
      "e7a-wb-18",
      "foundation",
      "Which word is the opposite of 'appear'?",
      mcq(["disappear", "reappear", "appearance", "appealing"], 0),
      "disappear",
      ["Dis- gives the opposite: disappear."],
    ),
    q1(
      "e7a-wb-19",
      "standard",
      "'The teacher asked us to recite the poem.' What does 'recite' most likely mean?",
      mcq(
        ["to write the poem", "to say the poem aloud from memory", "to sing loudly", "to draw the poem"],
        1,
      ),
      "to say the poem aloud from memory",
      ["Recite means to repeat aloud, often from memory."],
    ),
    q1(
      "e7a-wb-20",
      "foundation",
      "Give the word that means 'without care'.",
      text(["careless", "uncareful", "carefree"]),
      "careless",
      ["Careless = without care (-less)."],
    ),
    q1(
      "e7a-wb-21",
      "advanced",
      "A word has the parts 'mis' + 'take' + 'ing'. What does 'mistaking' mean?",
      mcq(
        ["taking again", "taking wrongly or by mistake", "not taking", "taking before"],
        1,
      ),
      "taking wrongly or by mistake",
      ["Mis- means wrongly; mistaking means taking wrongly."],
    ),
    q1(
      "e7a-wb-22",
      "standard",
      "Which sentence uses 'reuse' correctly?",
      mcq(
        [
          "We reuse old exercise books for rough work.",
          "The reuse was very tall and strong.",
          "She reuse to school every day.",
          "A reuse is a type of fish.",
        ],
        0,
      ),
      "We reuse old exercise books for rough work.",
      ["Reuse means use again."],
    ),
    bq({
      key: "e7a-wb-23",
      difficulty: "advanced",
      prompt:
        "The word 'unpredictable' appears in a report. Break it into its parts and explain its meaning.",
      answer: text(["not able to be predicted", "cannot be predicted"]),
      finalAnswer: "un + predict + able = not able to be predicted.",
      steps: [
        ["Identify the root: predict means to say what will happen.", "Find the base word.", "M1"],
        ["Add the parts: un- means not and -able means able to be.", "Explain each affix.", "M1"],
        ["Meaning: not able to be predicted.", "Combine the parts into a meaning.", "A1"],
      ],
    }),
    q1(
      "e7a-wb-24",
      "standard",
      "Use the flow chart. Which is the BEST first step when you meet an unfamiliar word?",
      mcq(
        [
          "Guess any meaning and move on",
          "Read the whole sentence and the words around it",
          "Skip the sentence completely",
          "Ask the teacher before reading anything",
        ],
        1,
      ),
      "Read the whole sentence and the words around it",
      ["Context clues come from the surrounding words."],
      contextClueFlow,
    ),
    q1(
      "e7a-wb-25",
      "foundation",
      "What does '-ly' usually turn an adjective into?",
      mcq(["a noun", "a verb", "an adverb", "a prefix"], 2),
      "an adverb",
      ["quick → quickly: -ly makes an adverb."],
    ),
    q1(
      "e7a-wb-26",
      "foundation",
      "Which word is built with the prefix 'mis-'?",
      mcq(["misunderstand", "understandable", "disappear", "preview"], 0),
      "misunderstand",
      ["Mis- means wrongly."],
    ),
    q1(
      "e7a-wb-27",
      "advanced",
      "Read the sentence: 'Although the desert is arid, the oases are fertile.' Which word is a synonym of 'fertile'?",
      mcq(["dry", "productive", "sandy", "hot"], 1),
      "productive",
      ["The contrast with arid and the green crops show fertile means productive."],
      passage(
        "prose",
        [
          "Although the desert is arid, the oases are [fertile]. Green crops grow there all year.",
        ],
        { title: "A contrast clue" },
      ),
    ),
    q1(
      "e7a-wb-28",
      "foundation",
      "Give a word that means 'full of joy'.",
      text(["joyful", "joyous", "delighted"]),
      "joyful",
      ["Joyful = full of joy (-ful)."],
    ),
    q1(
      "e7a-wb-29",
      "foundation",
      "Which word is the correct spelling?",
      mcq(["unhappy", "unhapy", "unhappi", "unhappey"], 0),
      "unhappy",
      ["Keep the root spelling: un + happy = unhappy."],
    ),
    q1(
      "e7a-wb-30",
      "advanced",
      "A sentence reads: 'The pupils were asked to reread the chapter.' What does 'reread' tell you about the action?",
      mcq(
        [
          "They read for the first time",
          "They read again",
          "They did not read",
          "They will read tomorrow",
        ],
        1,
      ),
      "They read again",
      ["Re- means again."],
    ),
  ],
});

/* ================================================================== */
/* Concept 3: Verb tenses                                              */
/* ================================================================== */

const verbTenses = makeConcept({
  slug: "e7a-verb-tenses",
  title: "Verb tenses: past, present and future",
  summary:
    "Choose the correct tense of a verb to show when an action happens.",
  lesson: {
    objectives: [
      "Use the simple present, past and future correctly",
      "Use the present continuous and present perfect correctly",
      "Choose the tense that matches time words such as yesterday, now and tomorrow",
    ],
    explanation: [
      "The tense of a verb tells us when the action happens. The simple present is used for habits and facts: 'We walk to school every day.' Add -s for he, she and it: 'She walks to school.' The simple past talks about finished actions: 'We walked to school yesterday.' Regular verbs add -ed (walked, played); irregular verbs change completely (went, ate, wrote).",
      "The simple future uses will plus the base verb, or going to: 'We will visit our grandmother next week.' Going to often shows a plan made earlier, while will can show a quick decision: 'Look at those clouds. It is going to rain.'",
      "The present continuous uses am/is/are plus the -ing form and describes actions happening now or around now: 'Listen! The birds are singing.' The present perfect uses have or has plus the past participle and links a past action to the present: 'I have finished my homework, so I can play.' It often appears with already, yet, just and ever.",
      "Time words are clues. Yesterday, last week and ago point to the past. Now, at the moment and Look! point to the continuous. Tomorrow, next week and soon point to the future. Already, yet and just point to the present perfect. Choosing the right tense makes your meaning clear.",
    ],
    keyFacts: [
      {
        title: "Simple present",
        statement: "Habits and facts: She walks to school.",
      },
      {
        title: "Simple past",
        statement: "Finished actions: She walked yesterday.",
      },
      {
        title: "Simple future",
        statement: "Plans and predictions: She will walk tomorrow.",
      },
      {
        title: "Present continuous",
        statement: "Happening now: She is walking now.",
      },
      {
        title: "Present perfect",
        statement: "Past linked to now: She has walked five kilometres today.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct tense: 'Look! The pupils ___ (play) football in the field.'",
      diagram: tenseTimeline,
      steps: [
        "The word 'Look!' shows the action is happening now.",
        "Use the present continuous: is/are + -ing.",
        "The subject 'pupils' is plural, so we use 'are playing'.",
      ],
      answer: "are playing",
    },
    commonMistakes: [
      "Forgetting the -s in the simple present for he, she and it: 'She walk'",
      "Using the past participle without have/has: 'I finished my homework already' instead of 'I have finished'",
      "Using 'will' with a time expression that needs the present continuous: 'I will go to the market now'",
    ],
    realLifeLink:
      "Every diary entry, news report and conversation uses tenses to place events in time. 'I have seen that film' tells a friend the film is still in your memory; 'I saw that film' places it in finished past time.",
    diagrams: [tenseTable, tenseTimeline],
  },
  principles: [
    {
      kind: "definition",
      title: "Tense",
      statement: "The tense of a verb shows the time of the action.",
    },
    {
      kind: "convention",
      title: "Time words",
      statement:
        "Words like yesterday, now and tomorrow are clues to the tense you need.",
    },
  ],
  questions: [
    q1(
      "e7a-tense-1",
      "foundation",
      "Choose the correct verb: She ___ to school every day.",
      mcq(["walk", "walks", "walking", "walked"], 1),
      "walks",
      ["Simple present for a habit; add -s for 'she'."],
    ),
    q1(
      "e7a-tense-2",
      "foundation",
      "Choose the correct verb: We ___ football yesterday.",
      mcq(["play", "plays", "played", "playing"], 2),
      "played",
      ["Yesterday shows a finished past action; played is the past of play."],
    ),
    q1(
      "e7a-tense-3",
      "foundation",
      "Choose the correct verb: They ___ visit us tomorrow.",
      mcq(["will", "would", "did", "are"], 0),
      "will",
      ["Tomorrow needs the simple future: will + base verb."],
    ),
    q1(
      "e7a-tense-4",
      "standard",
      "Choose the correct verb: Listen! The baby ___ (cry).",
      mcq(["cries", "cried", "is crying", "has cried"], 2),
      "is crying",
      ["'Listen!' shows the action is happening now: present continuous."],
    ),
    q1(
      "e7a-tense-5",
      "standard",
      "Choose the correct verb: I ___ my homework already, so I can play.",
      mcq(["finish", "finished", "have finished", "will finish"], 2),
      "have finished",
      ["'Already' with a present result calls for the present perfect: have + participle."],
    ),
    q1(
      "e7a-tense-6",
      "standard",
      "Use the tense table. Which tense is used for habits and facts?",
      mcq(
        ["Simple past", "Present continuous", "Simple present", "Present perfect"],
        2,
      ),
      "Simple present",
      ["The simple present describes habits and facts."],
      tenseTable,
    ),
    q1(
      "e7a-tense-7",
      "foundation",
      "What is the past tense of 'go'?",
      mcq(["goed", "gone", "went", "going"], 2),
      "went",
      ["Go is irregular: go → went → gone."],
    ),
    q1(
      "e7a-tense-8",
      "standard",
      "Choose the correct verb: Look at those clouds. It ___ (rain).",
      mcq(["rains", "rained", "is raining", "is going to rain"], 3),
      "is going to rain",
      ["A prediction based on evidence now uses going to."],
    ),
    q1(
      "e7a-tense-9",
      "standard",
      "Choose the correct verb: She ___ her bag to school every morning.",
      mcq(["carry", "carries", "carried", "carrying"], 1),
      "carries",
      ["Simple present habit; 'she' takes -es after y → ies: carries."],
    ),
    q1(
      "e7a-tense-10",
      "foundation",
      "Which time word goes with the simple past?",
      mcq(["tomorrow", "yesterday", "now", "soon"], 1),
      "yesterday",
      ["Yesterday points to finished past time."],
    ),
    q1(
      "e7a-tense-11",
      "standard",
      "Choose the correct verb: We ___ to the market last Saturday.",
      mcq(["go", "goes", "going", "went"], 3),
      "went",
      ["Last Saturday shows finished past time; went is the past of go."],
    ),
    q1(
      "e7a-tense-12",
      "foundation",
      "Choose the correct verb: They ___ television at the moment.",
      mcq(["watch", "watched", "are watching", "have watched"], 2),
      "are watching",
      ["'At the moment' shows an action happening now."],
    ),
    bq({
      key: "e7a-tense-13",
      difficulty: "standard",
      prompt:
        "Write the correct tense of 'write' in: 'By the time we arrived, Wanjiru ___ her letter.'",
      answer: text(["had written"]),
      finalAnswer: "had written",
      steps: [
        ["'By the time we arrived' shows one past action before another.", "Two past events need the past perfect for the earlier one.", "M1"],
        ["Past perfect of write is had + written.", "Use the past participle of the irregular verb.", "A1"],
      ],
    }),
    q1(
      "e7a-tense-14",
      "advanced",
      "Choose the correct verb: 'I ___ in this village since 2019.'",
      mcq(
        ["live", "lived", "have lived", "will live"],
        2,
      ),
      "have lived",
      ["'Since 2019' links a past start to now: present perfect."],
    ),
    q1(
      "e7a-tense-15",
      "standard",
      "Use the simulation. Which tense does it show?",
      mcq(
        [
          "Simple past: She ate her lunch.",
          "Present perfect: She has eaten her lunch.",
          "Present continuous: She is eating her lunch.",
          "Simple future: She will eat her lunch.",
        ],
        1,
      ),
      "Present perfect: She has eaten her lunch.",
      ["Present perfect = have/has + past participle."],
      tenseSim(
        { base: "eat", past: "ate", participle: "eaten", ing: "eating" },
        "She",
        "presentPerfect",
        { rest: "her lunch", interactive: false, hideResult: true },
      ),
    ),
    q1(
      "e7a-tense-16",
      "foundation",
      "What is the past participle of 'break'?",
      mcq(["breaked", "broke", "broken", "breaking"], 2),
      "broken",
      ["Break is irregular: break → broke → broken."],
    ),
    q1(
      "e7a-tense-17",
      "standard",
      "Choose the correct verb: '___ you ever been to Nakuru?'",
      mcq(
        ["Do", "Did", "Have", "Will"],
        2,
      ),
      "Have",
      ["'Ever' with experience needs the present perfect: Have you ever been..."],
    ),
    q1(
      "e7a-tense-18",
      "advanced",
      "Choose the sentence with the correct tense for a plan made before now.",
      mcq(
        [
          "We are going to visit our cousins next holiday.",
          "We visited our cousins next holiday.",
          "We visit our cousins next holiday.",
          "We have visit our cousins next holiday.",
        ],
        0,
      ),
      "We are going to visit our cousins next holiday.",
      ["A plan for the future uses going to + base verb."],
    ),
    q1(
      "e7a-tense-19",
      "foundation",
      "Choose the correct verb: 'Water ___ at 100 degrees Celsius.'",
      mcq(["boil", "boils", "boiled", "boiling"], 1),
      "boils",
      ["A scientific fact uses the simple present; 'water' is singular."],
    ),
    q1(
      "e7a-tense-20",
      "foundation",
      "Which sentence is in the simple future?",
      mcq(
        [
          "She will come to the party.",
          "She comes to the party.",
          "She came to the party.",
          "She is coming to the party now.",
        ],
        0,
      ),
      "She will come to the party.",
      ["Will + base verb is the simple future."],
    ),
    q1(
      "e7a-tense-21",
      "advanced",
      "Choose the correct verb: 'When I arrived, the meeting ___ already ___.'",
      mcq(
        [
          "has / started",
          "had / started",
          "was / start",
          "is / starting",
        ],
        1,
      ),
      "had / started",
      ["The meeting started before I arrived: past perfect = had + participle."],
    ),
    q1(
      "e7a-tense-22",
      "standard",
      "Give the correct past tense of 'write'.",
      text(["wrote"]),
      "wrote",
      ["Write is irregular: write → wrote → written."],
    ),
    q1(
      "e7a-tense-23",
      "foundation",
      "Choose the correct verb: 'They ___ to school by matatu every day.'",
      mcq(["go", "goes", "going", "gone"], 0),
      "go",
      ["Habit in simple present; 'they' takes the base verb."],
    ),
    q1(
      "e7a-tense-24",
      "standard",
      "Which time expression fits: 'I have lived here ___ 2015.'",
      mcq(["yesterday", "last year", "since", "ago"], 2),
      "since",
      ["Present perfect with a starting point uses since + year."],
    ),
    q1(
      "e7a-tense-25",
      "advanced",
      "Choose the correct verb: 'By next Friday, we ___ all the books.'",
      mcq(
        [
          "read",
          "will read",
          "will have read",
          "are reading",
        ],
        2,
      ),
      "will have read",
      ["'By next Friday' shows completion before a future point: future perfect."],
    ),
    q1(
      "e7a-tense-26",
      "foundation",
      "Choose the correct verb: 'She ___ her teeth twice every day.'",
      mcq(["brush", "brushes", "brushing", "brushed"], 1),
      "brushes",
      ["Habit; 'she' takes -es in the simple present."],
    ),
    q1(
      "e7a-tense-27",
      "foundation",
      "What does the present continuous describe?",
      mcq(
        [
          "Finished past actions",
          "Actions happening now",
          "Future plans only",
          "Old habits",
        ],
        1,
      ),
      "Actions happening now",
      ["am/is/are + -ing describes what is happening now."],
    ),
    q1(
      "e7a-tense-28",
      "standard",
      "The tiles are jumbled. Which is the correct sentence?",
      mcq(
        [
          "We have visited the museum last week.",
          "We visited the museum last week.",
          "We visit the museum last week.",
          "We are visit the museum last week.",
        ],
        1,
      ),
      "We visited the museum last week.",
      ["'Last week' needs the simple past; do not mix it with the present perfect."],
    ),
    q1(
      "e7a-tense-29",
      "advanced",
      "Choose the correct verb: 'I ___ my keys, so I cannot open the door.'",
      mcq(
        [
          "lose",
          "lost",
          "have lost",
          "am losing",
        ],
        2,
      ),
      "have lost",
      ["A past action with a present result uses the present perfect."],
    ),
    q1(
      "e7a-tense-30",
      "standard",
      "Which word is the past participle of 'eat'?",
      mcq(["eated", "ate", "eaten", "eating"], 2),
      "eaten",
      ["Eat is irregular: eat → ate → eaten."],
    ),
  ],
});

/* ================================================================== */
/* Concept 4: Direct and reported speech                               */
/* ================================================================== */

const directReported = makeConcept({
  slug: "e7a-direct-reported-speech",
  title: "Direct and reported speech",
  summary:
    "Punctuate direct speech correctly and change it into reported speech.",
  lesson: {
    objectives: [
      "Punctuate direct speech with speech marks and commas",
      "Report what someone said using said and (that)",
      "Change questions and commands into reported speech",
    ],
    explanation: [
      "Direct speech gives the exact words a person said, inside speech marks: 'I am tired,' said Wanjiru. The words inside the marks keep their own tense and pronouns. A comma usually comes before the closing speech mark, and the reporting words follow: 'Come here,' said Mama. When the reporting words come first, use a comma after them: Mama said, 'Come here.'",
      "Reported speech tells what someone said without using their exact words. 'I am tired,' said Wanjiru becomes Wanjiru said (that) she was tired. Notice the changes: the reporting words move to the front, speech marks are removed, 'I' becomes 'she', and the tense moves one step back: am becomes was, will becomes would, have/has becomes had.",
      "Questions become reported questions with if or whether, and the word order becomes a statement: 'Do you like mangoes?' asked Achieng becomes Achieng asked if I liked mangoes. Commands and requests use told or asked with to: 'Open the window,' said Mr Kamau becomes Mr Kamau told us to open the window.",
      "Time words also change: now becomes then, today becomes that day, tomorrow becomes the next day, and here becomes there. Practise by first finding the reporting verb (said, asked, told), then changing the pronouns, then the tense, and finally checking the punctuation.",
    ],
    keyFacts: [
      {
        title: "Direct speech",
        statement: "The exact words, inside speech marks, keeping the original tense.",
      },
      {
        title: "Reported speech",
        statement: "What was said, without speech marks; tense moves back.",
      },
      {
        title: "Backshift",
        statement: "am → was, will → would, have/has → had.",
      },
      {
        title: "Questions",
        statement: "Reported questions use if or whether with statement word order.",
      },
    ],
    workedExample: {
      problem:
        'Change to reported speech: "I will win," said the captain.',
      diagram: reportedFlow,
      steps: [
        "Move the reporting words to the front: The captain said...",
        "Change the pronoun I to he, because the captain is male.",
        "Backshift will to would: he would win.",
      ],
      answer: "The captain said (that) he would win.",
    },
    commonMistakes: [
      "Keeping speech marks in reported speech",
      "Forgetting to change the tense: 'He said he is tired' should be 'He said he was tired'",
      "Using question word order in reported questions: 'She asked did I like it' instead of 'She asked if I liked it'",
    ],
    realLifeLink:
      "When you tell your mother what the teacher said, you are reporting speech: 'The teacher said we have homework.' Journalists report what officials say every day in the news.",
    diagrams: [directSpeechTable, reportedFlow],
  },
  principles: [
    {
      kind: "convention",
      title: "Direct speech",
      statement:
        "Direct speech uses speech marks around the exact words spoken.",
    },
    {
      kind: "convention",
      title: "Backshift",
      statement:
        "In reported speech the tense moves one step back: present to past, will to would.",
    },
  ],
  questions: [
    q1(
      "e7a-sp-1",
      "foundation",
      "Which sentence punctuates direct speech correctly?",
      mcq(
        [
          "“I am late” said Otieno.",
          "“I am late”. said Otieno",
          "“I am late,” said Otieno",
          "I am late, “said Otieno.”",
        ],
        2,
      ),
      "“I am late,” said Otieno",
      ["Speech marks around the words, comma before the closing mark, reporting words after."],
    ),
    q1(
      "e7a-sp-2",
      "foundation",
      "Which sentence is correctly punctuated?",
      mcq(
        [
          "Mama said, “Wash your hands.”",
          "Mama said “wash your hands”.",
          "“Mama said, wash your hands.”",
          "Mama said, wash your hands.",
        ],
        0,
      ),
      "Mama said, “Wash your hands.”",
      ["Comma after the reporting words; speech marks around the exact words."],
    ),
    q1(
      "e7a-sp-3",
      "foundation",
      "In reported speech, what does 'will' usually change to?",
      mcq(["would", "shall", "can", "may"], 0),
      "would",
      ["Will backshifts to would in reported speech."],
    ),
    q1(
      "e7a-sp-4",
      "standard",
      "Change to reported speech: 'I am tired,' said Wanjiru.",
      mcq(
        [
          "Wanjiru said she was tired.",
          "Wanjiru said she is tired.",
          "Wanjiru said I was tired.",
          "Wanjiru say she was tired.",
        ],
        0,
      ),
      "Wanjiru said she was tired.",
      ["Reporting words first, I becomes she, am becomes was."],
      directSpeechTable,
    ),
    q1(
      "e7a-sp-5",
      "standard",
      "Change to reported speech: 'We will win,' said the coach.",
      mcq(
        [
          "The coach said they will win.",
          "The coach said they would win.",
          "The coach said we would win.",
          "The coach say they would win.",
        ],
        1,
      ),
      "The coach said they would win.",
      ["We becomes they (the team); will becomes would."],
    ),
    q1(
      "e7a-sp-6",
      "standard",
      "Change to reported speech: 'I have finished,' said Otieno.",
      mcq(
        [
          "Otieno said he has finished.",
          "Otieno said he had finished.",
          "Otieno said he finished have.",
          "Otieno said I had finished.",
        ],
        1,
      ),
      "Otieno said he had finished.",
      ["Have becomes had; I becomes he."],
    ),
    q1(
      "e7a-sp-7",
      "standard",
      "Change to reported speech: 'Do you like mangoes?' asked Achieng.",
      mcq(
        [
          "Achieng asked did I like mangoes.",
          "Achieng asked if I liked mangoes.",
          "Achieng asked do I like mangoes.",
          "Achieng asked that I liked mangoes.",
        ],
        1,
      ),
      "Achieng asked if I liked mangoes.",
      ["Reported questions use if/whether with statement word order and backshift."],
    ),
    q1(
      "e7a-sp-8",
      "standard",
      "Use the table. Which change is correct for 'now' in reported speech?",
      mcq(["now", "today", "then", "here"], 2),
      "then",
      ["Now becomes then in reported speech."],
      directSpeechTable,
    ),
    q1(
      "e7a-sp-9",
      "foundation",
      "What are the marks around the exact words someone says called?",
      mcq(["brackets", "speech marks", "full stops", "commas"], 1),
      "speech marks",
      ["Speech marks (inverted commas) wrap the exact words."],
    ),
    q1(
      "e7a-sp-10",
      "standard",
      "Change to reported speech: 'Open the window,' said Mr Kamau.",
      mcq(
        [
          "Mr Kamau said open the window.",
          "Mr Kamau told us to open the window.",
          "Mr Kamau asked if we open the window.",
          "Mr Kamau said we open the window.",
        ],
        1,
      ),
      "Mr Kamau told us to open the window.",
      ["Commands are reported with told/asked + object + to + base verb."],
    ),
    q1(
      "e7a-sp-11",
      "advanced",
      "Change to reported speech: 'I will come tomorrow,' said Neema.",
      mcq(
        [
          "Neema said she will come tomorrow.",
          "Neema said she would come the next day.",
          "Neema said she would come tomorrow.",
          "Neema said I would come the next day.",
        ],
        1,
      ),
      "Neema said she would come the next day.",
      ["Will → would, I → she, tomorrow → the next day."],
    ),
    q1(
      "e7a-sp-12",
      "advanced",
      "Which reported question is correct?",
      mcq(
        [
          "He asked where was the market.",
          "He asked where the market was.",
          "He asked where is the market.",
          "He asked where the market is.",
        ],
        1,
      ),
      "He asked where the market was.",
      ["Reported questions use statement word order and backshift."],
    ),
    bq({
      key: "e7a-sp-13",
      difficulty: "standard",
      prompt:
        "Punctuate this direct speech correctly: where is my pen asked otieno",
      answer: text(["“Where is my pen?” asked Otieno.", "\"Where is my pen?\" asked Otieno."]),
      finalAnswer: "“Where is my pen?” asked Otieno.",
      steps: [
        ["Capitalise the first word and the name.", "Direct speech begins with a capital.", "M1"],
        ["Put speech marks around the words and a question mark inside.", "The spoken words are a question.", "A1"],
        ["Put a comma after the closing speech mark before 'asked Otieno'.", "Punctuation joins speech to reporting words.", "A1"],
      ],
    }),
    q1(
      "e7a-sp-14",
      "advanced",
      "Change to reported speech: 'I saw the match yesterday,' said Baraka.",
      mcq(
        [
          "Baraka said he saw the match yesterday.",
          "Baraka said he had seen the match the day before.",
          "Baraka said he sees the match yesterday.",
          "Baraka said I had seen the match the day before.",
        ],
        1,
      ),
      "Baraka said he had seen the match the day before.",
      ["Simple past saw often becomes past perfect had seen; yesterday becomes the day before."],
    ),
    q1(
      "e7a-sp-15",
      "standard",
      "Which sentence correctly reports a command?",
      mcq(
        [
          "The teacher said us to sit down.",
          "The teacher told us to sit down.",
          "The teacher asked us sit down.",
          "The teacher said that sit down.",
        ],
        1,
      ),
      "The teacher told us to sit down.",
      ["Commands use told + object + to + base verb."],
    ),
    q1(
      "e7a-sp-16",
      "foundation",
      "In the sentence '“Stop!” shouted the guard.', what are the words inside the marks?",
      mcq(["reported speech", "direct speech", "a question", "a command in reported form"], 1),
      "direct speech",
      ["The exact words inside speech marks are direct speech."],
    ),
    q1(
      "e7a-sp-17",
      "standard",
      "Change to reported speech: 'I am reading a book,' said Faith.",
      mcq(
        [
          "Faith said she is reading a book.",
          "Faith said she was reading a book.",
          "Faith said she reads a book.",
          "Faith said I was reading a book.",
        ],
        1,
      ),
      "Faith said she was reading a book.",
      ["Am/is becomes was/was in reported speech."],
    ),
    q1(
      "e7a-sp-18",
      "advanced",
      "Which reported question is fully correct?",
      mcq(
        [
          "She asked me where did I live.",
          "She asked me where I lived.",
          "She asked me where do I live.",
          "She asked me where I live yesterday.",
        ],
        1,
      ),
      "She asked me where I lived.",
      ["Reported questions: if/wh-word + subject + statement verb; tense backshifts."],
    ),
    q1(
      "e7a-sp-19",
      "standard",
      "Change to reported speech: 'I will help you,' promised Kamau.",
      mcq(
        [
          "Kamau promised he will help me.",
          "Kamau promised he would help me.",
          "Kamau promised he helps me.",
          "Kamau promised I would help him.",
        ],
        1,
      ),
      "Kamau promised he would help me.",
      ["Will → would; you becomes me/him depending on the listener — 'me' is correct here."],
    ),
    q1(
      "e7a-sp-20",
      "foundation",
      "Which word introduces a reported question when there is no question word?",
      mcq(["that", "if", "said", "will"], 1),
      "if",
      ["Yes/no questions are reported with if or whether."],
    ),
    q1(
      "e7a-sp-21",
      "standard",
      "Change to reported speech: 'The train leaves at six,' said the guard.",
      mcq(
        [
          "The guard said the train leaves at six.",
          "The guard said the train left at six.",
          "The guard said the train will leave at six.",
          "The guard said the train is leave at six.",
        ],
        1,
      ),
      "The guard said the train left at six.",
      ["In reported speech the tense usually backshifts: leaves → left."],
    ),
    q1(
      "e7a-sp-22",
      "advanced",
      "Choose the correct reported version of: 'Don't be late,' warned the teacher.",
      mcq(
        [
          "The teacher warned us don't be late.",
          "The teacher warned us not to be late.",
          "The teacher warned us to don't be late.",
          "The teacher warned that we are not late.",
        ],
        1,
      ),
      "The teacher warned us not to be late.",
      ["Negative commands are reported with not to + base verb."],
    ),
    q1(
      "e7a-sp-23",
      "foundation",
      "What happens to 'today' in reported speech?",
      mcq(["tomorrow", "that day", "yesterday", "now"], 1),
      "that day",
      ["Today becomes that day."],
    ),
    q1(
      "e7a-sp-24",
      "foundation",
      "Which sentence is direct speech?",
      mcq(
        [
          "She said she was happy.",
          "“I am happy,” she said.",
          "She told me she was happy.",
          "She asked if I was happy.",
        ],
        1,
      ),
      "“I am happy,” she said.",
      ["Direct speech uses speech marks around the exact words."],
    ),
    q1(
      "e7a-sp-25",
      "standard",
      "Change to reported speech: 'Where do you live?' asked the stranger.",
      mcq(
        [
          "The stranger asked where did I live.",
          "The stranger asked where I lived.",
          "The stranger asked where do you live.",
          "The stranger asked where you lived.",
        ],
        1,
      ),
      "The stranger asked where I lived.",
      ["Report the question with statement order; you becomes I/me in the report."],
    ),
    q1(
      "e7a-sp-26",
      "advanced",
      "Read the dialogue. Which is the correct report of Mutua's words?",
      mcq(
        [
          "Mutua said the meeting is on Friday at 9 a.m.",
          "Mutua said the meeting was on Friday at 9 a.m.",
          "Mutua said the meeting will be on Friday at 9 a.m.",
          "Mutua asked that the meeting is on Friday at 9 a.m.",
        ],
        1,
      ),
      "Mutua said the meeting was on Friday at 9 a.m.",
      ["Reported speech backshifts is → was; the time stays the same."],
      passage(
        "dialogue",
        [
          "Wanjiku: Hello, this is Wanjiku speaking.",
          "Mutua: May I speak to your mother, please?",
          "Wanjiku: She has stepped out. May I take a message?",
          "Mutua: Please tell her the meeting is on Friday at 9 a.m.",
        ],
        { title: "A telephone call" },
      ),
    ),
    q1(
      "e7a-sp-27",
      "standard",
      "Which sentence needs a comma before the closing speech mark?",
      mcq(
        [
          "“I am happy” she said.",
          "“I am happy,” she said.",
          "She said “I am happy.”",
          "“I am happy.” she said.",
        ],
        1,
      ),
      "“I am happy,” she said.",
      ["A comma comes before the closing speech mark when the reporting words follow."],
    ),
    q1(
      "e7a-sp-28",
      "advanced",
      "Change to reported speech: 'I have never seen snow,' said the tourist.",
      mcq(
        [
          "The tourist said he has never seen snow.",
          "The tourist said he had never seen snow.",
          "The tourist said he never saw snow have.",
          "The tourist said I had never seen snow.",
        ],
        1,
      ),
      "The tourist said he had never seen snow.",
      ["Have + participle becomes had + participle; I becomes he."],
    ),
    q1(
      "e7a-sp-29",
      "foundation",
      "Which reporting verb fits: '___ me your name,' said the teacher.",
      mcq(["Tell", "Say", "Speak", "Talk"], 0),
      "Tell",
      ["Tell takes a person: tell me. Say does not."],
    ),
    q1(
      "e7a-sp-30",
      "foundation",
      "What is removed when direct speech becomes reported speech?",
      mcq(
        [
          "The reporting verb",
          "The speech marks",
          "The tense of the verb",
          "The subject",
        ],
        1,
      ),
      "The speech marks",
      ["Reported speech has no speech marks and often backshifts the tense."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const english7ExpandA: StrandSeed = {
  slug: "vocabulary-and-grammar",
  title: "Vocabulary and Grammar in Use",
  subStrands: [
    {
      slug: "word-study",
      title: "Word Study",
      description:
        "Build vocabulary with synonyms, antonyms, prefixes, suffixes and context clues.",
      concepts: [synonymsAntonyms, wordBuilding],
    },
    {
      slug: "verbs-and-speech",
      title: "Verbs and Speech",
      description:
        "Use verb tenses accurately and change direct speech into reported speech.",
      concepts: [verbTenses, directReported],
    },
  ],
};
