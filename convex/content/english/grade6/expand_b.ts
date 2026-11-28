import {
  bq,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 6 English — expansion strand B.
 * Covers NEW topics not in the existing grade 6 strands
 * (listening/speaking, reading, grammar-in-use, writing)
 * or expansion strand A (synonyms/antonyms, affixes,
 * articles/prepositions/conjunctions, comparatives,
 * superlatives and the passive voice):
 * the simple past and future tenses, apostrophes
 * (contractions and possession), and formal versus
 * informal language.
 * Question keys are prefixed "e6b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const pastTable = table(
  ["Base form", "Past tense", "Kind"],
  [
    ["walk", "walked", "regular"],
    ["play", "played", "regular"],
    ["stop", "stopped", "regular"],
    ["study", "studied", "regular"],
    ["go", "went", "irregular"],
    ["eat", "ate", "irregular"],
    ["buy", "bought", "irregular"],
    ["see", "saw", "irregular"],
  ],
  "Regular and irregular past tense verbs",
);

const futureTable = table(
  ["Use", "Form", "Example"],
  [
    ["Plans and intentions", "be going to + verb", "We are going to visit Nakuru."],
    ["Spontaneous decisions", "will + verb", "I will help you carry that."],
    ["Predictions", "will + verb", "It will rain this evening."],
    ["Promises", "will + verb", "I will not be late again."],
  ],
  "The future with will and going to",
);

const apostropheTable = table(
  ["Job", "Example", "Correct?"],
  [
    ["Contraction: it is", "it's", "Yes"],
    ["Possession: belonging to it", "its", "Yes"],
    ["Possession: one girl", "the girl's book", "Yes"],
    ["Possession: many girls", "the girls' books", "Yes"],
  ],
  "Two jobs of the apostrophe",
);

const marketPassage = passage(
  "prose",
  [
    "Yesterday, Wanjiku went to the market with her mother.",
    "They bought tomatoes, onions and a small goat.",
    "On the way home it began to rain, so they ran all the way.",
  ],
  { title: "A Trip to the Market", caption: "A short reading passage" },
);

const plansPassage = passage(
  "prose",
  [
    "Baraka is going to visit his grandmother in Kisumu next month.",
    "He has already bought a gift for her.",
    "When he arrives, he will tell her all about school.",
  ],
  { title: "A Visit to Grandma", caption: "A short reading passage" },
);

const emailPassage = passage(
  "prose",
  [
    "Dear Amina,",
    "I am writing to inform you that the school trip has been postponed to Friday.",
    "Please bring your permission slip and packed lunch.",
    "Yours faithfully,",
    "The Headteacher",
  ],
  { title: "A School Notice", caption: "A short reading passage" },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Tenses and verb forms                                 */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Concept 1: The simple past tense                                     */
/* ------------------------------------------------------------------ */

const simplePast = makeConcept({
  slug: "e6b-simple-past",
  title: "The simple past tense",
  summary:
    "Form regular and irregular past tense verbs and use signal words like yesterday and ago.",
  lesson: {
    objectives: [
      "Identify past tense verbs in sentences",
      "Form the past tense of regular verbs by adding -ed",
      "Use common irregular past tense verbs correctly",
    ],
    explanation: [
      "The simple past tense tells us that an action happened and finished in the past. For most verbs we add '-ed' to the base form: walk → walked, play → played, jump → jumped.",
      "Some verbs change spelling before adding '-ed': verbs ending in a consonant plus 'y' change the 'y' to 'i' (study → studied), and short verbs ending in a single consonant double that consonant (stop → stopped, plan → planned). Verbs ending in 'e' only add 'd' (live → lived).",
      "Many common verbs are irregular — they do not follow the -ed rule and must be learned: go → went, eat → ate, buy → bought, see → saw, write → wrote, come → came, take → took, run → ran, teach → taught, think → thought, sleep → slept, meet → met.",
      "The simple past often appears with time words such as yesterday, last night, last week, last year and 'ago' (two days ago). In questions and negatives we use 'did' or 'did not' plus the base form: 'Did you eat?' and 'She did not come.'",
    ],
    keyFacts: [
      { title: "Regular verbs", statement: "Add -ed: walk → walked." },
      { title: "Spelling changes", statement: "study → studied; stop → stopped; live → lived." },
      { title: "Irregular verbs", statement: "go → went; eat → ate; buy → bought." },
      { title: "Signal words", statement: "yesterday, last night, last week, ago." },
      { title: "Questions and negatives", statement: "Use did / did not + base form." },
    ],
    workedExample: {
      problem: "Change the verbs in this sentence to the simple past: 'Yesterday Kamau walks to school and buys bread.'",
      steps: [
        "walk → walked (regular, add -ed).",
        "buy → bought (irregular).",
        "Signal word 'yesterday' confirms the past tense.",
      ],
      answer: "Yesterday Kamau walked to school and bought bread.",
      diagram: pastTable,
    },
    commonMistakes: [
      "Adding -ed to irregular verbs, e.g. 'goed' instead of 'went'",
      "Forgetting the spelling changes in studied, stopped and planned",
      "Using 'did' with a past form: 'Did you went?' should be 'Did you go?'",
    ],
    realLifeLink:
      "We use the simple past every day when telling friends what we did — 'I scored a goal yesterday' or 'We ate ugali for supper last night'.",
    diagrams: [pastTable],
  },
  principles: [
    { kind: "convention", title: "Regular past", statement: "Add -ed to the base verb: walk → walked." },
    { kind: "convention", title: "Irregular past", statement: "Learn common irregular forms: go → went, eat → ate." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6b-past-01",
      "foundation",
      "The past tense of 'walk' is:",
      mcq(["walked", "walks", "walking", "walken"], 0),
      "walked",
      ["Regular verbs add -ed in the past."],
    ),
    q1(
      "e6b-past-02",
      "foundation",
      "Which word is a past tense verb?",
      mcq(["go", "went", "going", "goes"], 1),
      "went",
      ["'Went' is the past tense of 'go'."],
    ),
    q1(
      "e6b-past-03",
      "foundation",
      "The past tense of 'eat' is:",
      mcq(["eated", "eaten", "ate", "eats"], 2),
      "ate",
      ["'Eat' is irregular: eat → ate."],
    ),
    q1(
      "e6b-past-04",
      "foundation",
      "The past tense of 'buy' is:",
      mcq(["buyed", "bought", "brought", "buys"], 1),
      "bought",
      ["'Buy' is irregular: buy → bought."],
    ),
    q1(
      "e6b-past-05",
      "foundation",
      "Which word signals the simple past tense?",
      mcq(["tomorrow", "every day", "yesterday", "now"], 2),
      "yesterday",
      ["'Yesterday' points to a finished past time."],
    ),
    q1(
      "e6b-past-06",
      "foundation",
      "'She ___ to school yesterday.' The correct word is:",
      mcq(["go", "goes", "went", "going"], 2),
      "went",
      ["'Yesterday' needs the past tense: went."],
    ),
    q1(
      "e6b-past-07",
      "foundation",
      "The past tense of 'play' is:",
      mcq(["played", "plaied", "plays", "playing"], 0),
      "played",
      ["Regular verb: add -ed → played."],
    ),
    q1(
      "e6b-past-08",
      "foundation",
      "The past tense of 'see' is:",
      mcq(["seed", "saw", "seen", "seeing"], 1),
      "saw",
      ["'See' is irregular: see → saw."],
    ),
    /* standard */
    q1(
      "e6b-past-10",
      "standard",
      "Which sentence uses the past tense correctly?",
      mcq(
        [
          "She goed to the shop.",
          "She went to the shop.",
          "She go to the shop yesterday.",
          "She going to the shop.",
        ],
        1,
      ),
      "She went to the shop.",
      ["'Go' is irregular: went. 'Goed' does not exist."],
    ),
    q1(
      "e6b-past-11",
      "standard",
      "The past tense of 'study' is:",
      mcq(["studied", "studyed", "studyes", "studing"], 0),
      "studied",
      ["Verbs ending in consonant + y change y to i and add -ed."],
    ),
    q1(
      "e6b-past-12",
      "standard",
      "The past tense of 'stop' is:",
      mcq(["stoped", "stopped", "stops", "stopping"], 1),
      "stopped",
      ["Short verbs ending in one consonant double it: stop → stopped."],
    ),
    q1(
      "e6b-past-13",
      "standard",
      "Which sentence has NO past tense verb?",
      mcq(
        [
          "Otieno wrote a letter.",
          "Achieng is reading a book.",
          "They sang at the concert.",
          "We ate ugali yesterday.",
        ],
        1,
      ),
      "Achieng is reading a book.",
      ["'Is reading' is the present continuous, not the simple past."],
    ),
    q1(
      "e6b-past-14",
      "standard",
      "Choose the correct question: '___ you eat breakfast this morning?'",
      mcq(["Do", "Does", "Did", "Done"], 2),
      "Did",
      ["'This morning' (finished) and questions use did + base form."],
    ),
    q1(
      "e6b-past-15",
      "standard",
      "'I did not ___ my homework last night.' The correct word is:",
      mcq(["did", "done", "do", "does"], 2),
      "do",
      ["After did not we use the base form: do."],
    ),
    q1(
      "e6b-past-17",
      "standard",
      "In the passage, 'went' is the past tense of:",
      mcq(["see", "go", "buy", "eat"], 1),
      "go",
      ["'Went' is the past tense of 'go'."],
      marketPassage,
    ),
    q1(
      "e6b-past-18",
      "standard",
      "Which word in the passage is a past tense verb?",
      mcq(["began", "rain", "home", "with"], 0),
      "began",
      ["'Began' is the past tense of 'begin'."],
      marketPassage,
    ),
    bq({
      key: "e6b-past-19",
      difficulty: "standard",
      prompt: "Rewrite this sentence in the simple past: 'Kamau walks to school and buys bread every day.'",
      answer: text([
        "Kamau walked to school and bought bread yesterday",
        "Kamau walked to school and bought bread",
        "Kamau walked to school and bought bread last week",
      ]),
      finalAnswer: "Kamau walked to school and bought bread (yesterday).",
      steps: [
        ["walk → walked; buy → bought.", "Regular verb takes -ed; buy is irregular.", "M1"],
        ["A past time word such as 'yesterday' completes the sentence.", "The simple past needs a finished past time.", "A1"],
      ],
      notes: ["Accept any correct past forms with a suitable past time word."],
    }),
    q1(
      "e6b-past-20",
      "standard",
      "Which sentence is correct?",
      mcq(
        [
          "Did you went to the market?",
          "Did you go to the market?",
          "Did you goes to the market?",
          "Did you going to the market?",
        ],
        1,
      ),
      "Did you go to the market?",
      ["After 'did' we use the base form: go."],
    ),
    /* advanced */
    bq({
      key: "e6b-past-21",
      difficulty: "advanced",
      prompt:
        "Write the simple past tense of these three verbs: write, run, think.",
      answer: text(["wrote ran thought", "wrote, ran, thought"]),
      finalAnswer: "wrote, ran, thought",
      steps: [
        ["write → wrote (irregular).", "Learned irregular form.", "A1"],
        ["run → ran (irregular).", "Learned irregular form.", "A1"],
        ["think → thought (irregular).", "Learned irregular form.", "A1"],
      ],
      notes: ["Accept 'wrote ran thought' or 'wrote, ran, thought'."],
    }),
    q1(
      "e6b-past-22",
      "advanced",
      "'She ___ (not / finish) her work yesterday.' The correct sentence is:",
      mcq(
        [
          "She not finished her work yesterday.",
          "She did not finished her work yesterday.",
          "She did not finish her work yesterday.",
          "She does not finish her work yesterday.",
        ],
        2,
      ),
      "She did not finish her work yesterday.",
      ["Negatives use did not + base form."],
    ),
    q1(
      "e6b-past-23",
      "advanced",
      "Which pair of verbs are BOTH irregular?",
      mcq(
        [
          "walk, play",
          "eat, buy",
          "stop, study",
          "live, jump",
        ],
        1,
      ),
      "eat, buy",
      ["eat → ate and buy → bought are irregular; the others are regular."],
    ),
    q1(
      "e6b-past-24",
      "advanced",
      "In one sentence, explain when we use the simple past tense.",
      mcq(
        [
          "For actions happening right now",
          "For actions that started in the past and continue",
          "For actions that finished at a definite time in the past",
          "For actions that will happen soon",
        ],
        2,
      ),
      "For actions that finished at a definite time in the past",
      ["The simple past describes completed past actions."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: The future tense (will and going to)                     */
/* ------------------------------------------------------------------ */

const futureTense = makeConcept({
  slug: "e6b-future",
  title: "The future tense: will and going to",
  summary:
    "Use 'will' for spontaneous decisions, promises and predictions, and 'be going to' for plans and intentions.",
  lesson: {
    objectives: [
      "Form the future tense with will and be going to",
      "Choose will for spontaneous decisions, promises and predictions",
      "Choose be going to for plans and intentions",
    ],
    explanation: [
      "English has two common ways to talk about the future. 'Will' + base verb makes the simple future: 'I will visit my aunt tomorrow.' We use will for decisions made at the moment of speaking ('The phone is ringing — I will answer it'), for promises ('I will help you') and for predictions ('It will rain tonight').",
      "'Be going to' + base verb talks about plans and intentions decided before speaking: 'We are going to plant maize this season.' The verb 'be' must agree with the subject: I am going to, she is going to, they are going to.",
      "The negative of will is 'will not' or 'won't': 'I won't forget.' The negative of going to is 'am not / is not / are not going to': 'He is not going to come.'",
      "Future time words include tomorrow, next week, next month, next year, soon and 'in the evening'. Look at the meaning: if the plan was made earlier, use 'going to'; if the decision is made now, use 'will'.",
    ],
    keyFacts: [
      { title: "Will", statement: "Spontaneous decisions, promises, predictions: I will help." },
      { title: "Going to", statement: "Plans and intentions: We are going to visit." },
      { title: "Negative of will", statement: "will not / won't." },
      { title: "Negative of going to", statement: "am/is/are not going to." },
      { title: "Future time words", statement: "tomorrow, next week, next month, soon." },
    ],
    workedExample: {
      problem: "Choose the correct future form: 'Look at those dark clouds! It ___ rain.'",
      steps: [
        "The dark clouds are evidence for a prediction.",
        "Predictions use will + base verb.",
      ],
      answer: "It will rain.",
      diagram: futureTable,
    },
    commonMistakes: [
      "Forgetting 'be' in going to: 'I going to go' should be 'I am going to go'",
      "Using will for a plan made earlier instead of going to",
      "Writing 'wont' without the apostrophe",
    ],
    realLifeLink:
      "When you make weekend plans you say 'I am going to visit my grandmother', but when someone drops something you say 'I will pick it up' — the difference is planned versus spontaneous.",
    diagrams: [futureTable],
  },
  principles: [
    { kind: "convention", title: "Will", statement: "Use will + base verb for spontaneous decisions, promises and predictions." },
    { kind: "convention", title: "Going to", statement: "Use be + going to + base verb for plans and intentions." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6b-fut-01",
      "foundation",
      "The future of 'go' with will is:",
      mcq(["will go", "will goes", "will going", "will gone"], 0),
      "will go",
      ["Will is followed by the base verb."],
    ),
    q1(
      "e6b-fut-02",
      "foundation",
      "'I ___ help you with your homework.' The correct word is:",
      mcq(["will", "going to", "am going", "was"], 0),
      "will",
      ["A promise or spontaneous offer uses will."],
    ),
    q1(
      "e6b-fut-03",
      "foundation",
      "Which word signals the future tense?",
      mcq(["yesterday", "tomorrow", "last week", "ago"], 1),
      "tomorrow",
      ["'Tomorrow' points to future time."],
    ),
    q1(
      "e6b-fut-04",
      "foundation",
      "'We are going to ___ the match on Saturday.' The correct word is:",
      mcq(["watch", "watching", "watched", "watches"], 0),
      "watch",
      ["Going to is followed by the base verb."],
    ),
    q1(
      "e6b-fut-05",
      "foundation",
      "The negative of 'will' is:",
      mcq(["will not / won't", "will no", "not will", "wills not"], 0),
      "will not / won't",
      ["'Won't' is the short form of 'will not'."],
    ),
    q1(
      "e6b-fut-06",
      "foundation",
      "'She ___ going to visit her aunt.' The correct word is:",
      mcq(["am", "is", "are", "be"], 1),
      "is",
      ["'She' takes 'is going to'."],
    ),
    q1(
      "e6b-fut-07",
      "foundation",
      "Which sentence talks about a future plan?",
      mcq(
        [
          "I will call you in a minute.",
          "We are going to plant maize this season.",
          "It rained yesterday.",
          "She is cooking now.",
        ],
        1,
      ),
      "We are going to plant maize this season.",
      ["'Going to' expresses a plan made earlier."],
    ),
    q1(
      "e6b-fut-08",
      "foundation",
      "The correct contraction for 'will not' is:",
      mcq(["wont", "won't", "willn't", "wont'"], 1),
      "won't",
      ["The apostrophe replaces the 'o' in not."],
    ),
    /* standard */
    q1(
      "e6b-fut-10",
      "standard",
      "'The phone is ringing — I ___ answer it.' The best word is:",
      mcq(["am going to", "will", "was going", "going to"], 1),
      "will",
      ["A spontaneous decision at the moment of speaking uses will."],
    ),
    q1(
      "e6b-fut-11",
      "standard",
      "'We have decided to visit Kisumu — we ___ go there next month.' The correct phrase is:",
      mcq(
        ["will", "going to", "are going to", "was going to"],
        2,
      ),
      "are going to",
      ["A plan decided earlier uses be going to; 'we' takes 'are'."],
    ),
    q1(
      "e6b-fut-12",
      "standard",
      "'Look at the sky — it ___ rain this afternoon.' The best word is:",
      mcq(["will", "is going to rain always", "was", "did"], 0),
      "will",
      ["A prediction uses will + base verb."],
    ),
    q1(
      "e6b-fut-13",
      "standard",
      "Which sentence uses 'going to' correctly?",
      mcq(
        [
          "I going to buy a new bag.",
          "I am going to buy a new bag.",
          "I is going to buy a new bag.",
          "I going buy a new bag.",
        ],
        1,
      ),
      "I am going to buy a new bag.",
      ["Going to needs be + going to + base verb."],
    ),
    q1(
      "e6b-fut-14",
      "standard",
      "'They ___ not come to the party.' The correct word is:",
      mcq(["will", "is", "are", "was"], 0),
      "will",
      ["Negative future with will: will not."],
    ),
    q1(
      "e6b-fut-15",
      "standard",
      "In the passage, 'is going to visit' tells us that:",
      mcq(
        [
          "The visit already happened",
          "The visit is happening right now",
          "The visit is a planned future event",
          "The visit never happens",
        ],
        2,
      ),
      "The visit is a planned future event",
      ["'Going to' shows a plan made before speaking."],
      plansPassage,
    ),
    q1(
      "e6b-fut-16",
      "standard",
      "Which sentence is a PROMISE?",
      mcq(
        [
          "I am going to buy a new phone.",
          "We are going to visit Mombasa.",
          "I will always tell you the truth.",
          "It will probably rain tomorrow.",
        ],
        2,
      ),
      "I will always tell you the truth.",
      ["Promises use will."],
    ),
    q1(
      "e6b-fut-17",
      "standard",
      "'___ you going to the game on Friday?' The correct word is:",
      mcq(["Are", "Is", "Am", "Will"], 0),
      "Are",
      ["'You' takes 'are going to' in a question."],
    ),
    bq({
      key: "e6b-fut-18",
      difficulty: "standard",
      prompt:
        "Choose the best future form for each gap and write the full sentence: 'We have planned a trip — we ___ (visit) the museum next week.'",
      answer: text([
        "We are going to visit the museum next week",
        "We will visit the museum next week",
      ]),
      finalAnswer: "We are going to visit the museum next week.",
      steps: [
        ["A planned event uses be going to.", "Plans and intentions use going to.", "M1"],
        ["'We' takes 'are going to visit'.", "Correct be form + base verb.", "A1"],
      ],
      notes: ["Accept 'will visit' only if the plan was made at the moment of speaking; prefer 'are going to visit'."],
    }),
    /* advanced */
    bq({
      key: "e6b-fut-20",
      difficulty: "advanced",
      prompt:
        "Explain the difference between 'will' and 'be going to' and give one example of each.",
      answer: text([
        "Will is for spontaneous decisions promises or predictions while going to is for plans",
        "Will is used for decisions made now and going to for plans made earlier",
        "Will shows a decision or prediction at the moment of speaking and going to shows a plan or intention",
      ]),
      finalAnswer: "Will: spontaneous decisions/promises/predictions. Going to: plans and intentions.",
      steps: [
        ["Will is used for spontaneous decisions, promises and predictions.", "Identify will's uses.", "M1"],
        ["Be going to is used for plans and intentions decided earlier.", "Identify going to's use.", "A1"],
      ],
    }),
    q1(
      "e6b-fut-21",
      "advanced",
      "'Look at those black clouds — it ___ rain this evening.' The most suitable word is:",
      mcq(["is", "will", "was", "did"], 1),
      "will",
      ["Evidence-based prediction uses will."],
    ),
    q1(
      "e6b-fut-22",
      "advanced",
      "'Achieng has already bought her ticket — she ___ (travel) to Kakamega on Friday.' The best answer is:",
      mcq(
        ["will travel", "is going to travel", "travels", "travelled"],
        1,
      ),
      "is going to travel",
      ["The ticket is already bought — a definite plan uses going to."],
    ),
    q1(
      "e6b-fut-23",
      "advanced",
      "Which sentence uses 'will' for a SPONTANEOUS decision?",
      mcq(
        [
          "We are going to visit the museum next month.",
          "I have planned to study medicine.",
          "The phone is ringing — I will answer it.",
          "They are going to plant maize this season.",
        ],
        2,
      ),
      "The phone is ringing — I will answer it.",
      ["The decision is made at the moment of speaking."],
    ),
    q1(
      "e6b-fut-24",
      "advanced",
      "'___ you help me carry these books, please?' The correct word is:",
      mcq(["Will", "Are", "Did", "Do"], 0),
      "Will",
      ["A polite request for help can use 'Will you...?'"],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Everyday language                                     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Concept 3: Apostrophes                                              */
/* ------------------------------------------------------------------ */

const apostrophes = makeConcept({
  slug: "e6b-apostrophes",
  title: "Apostrophes: contractions and possession",
  summary:
    "Use the apostrophe to make contractions (it's, don't) and to show possession (the girl's book, the girls' books).",
  lesson: {
    objectives: [
      "Use apostrophes correctly in common contractions",
      "Use the apostrophe to show singular and plural possession",
      "Distinguish it's (it is) from its (belonging to it)",
    ],
    explanation: [
      "An apostrophe has two main jobs. First, it makes contractions by replacing missing letters: 'do not' becomes 'don't', 'cannot' becomes 'can't', 'I am' becomes 'I'm', 'you are' becomes 'you're', 'it is' becomes 'it's', 'will not' becomes 'won't' (the apostrophe replaces the 'o' too).",
      "Second, the apostrophe shows possession — that something belongs to someone. For one owner, add 's: 'the girl's book', 'Kamau's bicycle', 'the baby's bottle'. For more than one owner, add the apostrophe after the plural s: 'the girls' books', 'the boys' football'. Irregular plurals like 'children' still take 's: 'the children's playground'.",
      "Apostrophes are NEVER used to make ordinary plurals: 'banana's' for many bananas is wrong — write 'bananas'. And be careful with 'its' and 'it's': 'its' (no apostrophe) shows belonging to a thing — 'The dog wagged its tail' — while 'it's' always means 'it is'.",
      "To check whether an apostrophe-s is needed, ask 'who does it belong to?' If the answer is one person or thing, use 's. If the owner is already plural, put the apostrophe after the s.",
    ],
    keyFacts: [
      { title: "Contraction", statement: "Apostrophe replaces missing letters: don't, can't, it's, I'm." },
      { title: "Singular possession", statement: "One owner: the girl's book, Kamau's bicycle." },
      { title: "Plural possession", statement: "Plural owner: the girls' books, the boys' football." },
      { title: "its vs it's", statement: "its = belonging to it; it's = it is." },
      { title: "No apostrophe for plurals", statement: "bananas, not banana's." },
    ],
    workedExample: {
      problem: "Which is correct: 'The dog wagged it's tail' or 'The dog wagged its tail'?",
      steps: [
        "The tail belongs to the dog — we need possession.",
        "'Its' without an apostrophe shows belonging to a thing.",
        "'It's' would mean 'it is', which makes no sense here.",
      ],
      answer: "The dog wagged its tail.",
      diagram: apostropheTable,
    },
    commonMistakes: [
      "Using apostrophes to make plurals: 'I bought orange's'",
      "Writing 'its' when meaning 'it is', and 'it's' for possession",
      "Putting 's on already-plural owners: 'the girls's books' should be 'the girls' books'",
    ],
    realLifeLink:
      "You see apostrophes on shop signs, in text messages ('don't forget') and on homework ('John's essay') — learning them makes your writing look polished.",
    diagrams: [apostropheTable],
  },
  principles: [
    { kind: "convention", title: "Contraction", statement: "Use an apostrophe where letters are missing: don't, can't, it's." },
    { kind: "convention", title: "Possession", statement: "One owner takes 's; a plural owner takes the apostrophe after s." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6b-apo-01",
      "foundation",
      "A contraction is made by:",
      mcq(
        [
          "Adding an apostrophe and removing letters",
          "Adding an s to a word",
          "Adding a comma",
          "Adding an exclamation mark",
        ],
        0,
      ),
      "Adding an apostrophe and removing letters",
      ["Contractions replace missing letters with an apostrophe."],
    ),
    q1(
      "e6b-apo-02",
      "foundation",
      "The contraction for 'do not' is:",
      mcq(["dont", "don't", "do'nt", "donot"], 1),
      "don't",
      ["'Do not' loses the 'o' and takes an apostrophe."],
    ),
    q1(
      "e6b-apo-03",
      "foundation",
      "'I ___ going to the market.' The correct contraction of 'am' is:",
      mcq(["I'am", "I'm", "Im", "Iam"], 1),
      "I'm",
      ["'I am' contracts to 'I'm'."],
    ),
    q1(
      "e6b-apo-04",
      "foundation",
      "The contraction for 'cannot' is:",
      mcq(["can'ot", "cant", "can't", "cannot'"], 2),
      "can't",
      ["'Cannot' contracts to 'can't' (no apostrophe for the dropped 'no')."],
    ),
    q1(
      "e6b-apo-05",
      "foundation",
      "Which sentence shows correct possession for ONE girl?",
      mcq(
        [
          "the girls book",
          "the girl's book",
          "the girls' book",
          "the girl book",
        ],
        1,
      ),
      "the girl's book",
      ["One owner takes 's."],
    ),
    q1(
      "e6b-apo-06",
      "foundation",
      "'It is raining' can be written as:",
      mcq(["its raining", "it's raining", "it' raining", "its' raining"], 1),
      "it's raining",
      ["'It's' is the contraction of 'it is'."],
    ),
    q1(
      "e6b-apo-07",
      "foundation",
      "The correct plural of 'banana' is:",
      mcq(["banana's", "bananas", "banana's'", "bananna"], 1),
      "bananas",
      ["Ordinary plurals never take an apostrophe."],
    ),
    q1(
      "e6b-apo-08",
      "foundation",
      "The contraction for 'they are' is:",
      mcq(["they're", "their", "there", "theyre"], 0),
      "they're",
      ["'They are' contracts to 'they're'."],
    ),
    /* standard */
    q1(
      "e6b-apo-10",
      "standard",
      "Which sentence uses the apostrophe correctly?",
      mcq(
        [
          "Its raining outside.",
          "It's tail is wagging.",
          "The cat licked it's paw.",
          "It's a beautiful day.",
        ],
        3,
      ),
      "It's a beautiful day.",
      ["'It's' = 'it is' works here; the others misuse it's/its."],
    ),
    q1(
      "e6b-apo-11",
      "standard",
      "For MANY girls sharing books, the correct form is:",
      mcq(
        ["the girl's books",
          "the girls' books",
          "the girls's books",
          "the girl books"],
        1,
      ),
      "the girls' books",
      ["Plural owner: apostrophe goes after the s."],
    ),
    q1(
      "e6b-apo-12",
      "standard",
      "Which word correctly shows that the tail belongs to the cat?",
      mcq(["its", "it's", "its'", "it is"], 0),
      "its",
      ["'Its' without apostrophe shows possession of a thing."],
    ),
    q1(
      "e6b-apo-13",
      "standard",
      "The contraction for 'you are' is:",
      mcq(["your", "you're", "yore", "youre"], 1),
      "you're",
      ["'You are' contracts to 'you're'."],
    ),
    q1(
      "e6b-apo-14",
      "standard",
      "'The children's playground' is correct because:",
      mcq(
        [
          "children is singular",
          "children is an irregular plural, so it takes 's",
          "children needs no apostrophe",
          "it should be childrens' playground",
        ],
        1,
      ),
      "children is an irregular plural, so it takes 's",
      ["Irregular plurals like children still take 's for possession."],
    ),
    q1(
      "e6b-apo-15",
      "standard",
      "Which sentence has an apostrophe ERROR?",
      mcq(
        [
          "I don't like spinach.",
          "Kamau's bicycle is new.",
          "The teachers' room is upstairs.",
          "She bought three orange's.",
        ],
        3,
      ),
      "She bought three orange's.",
      ["Ordinary plurals like oranges never take an apostrophe."],
    ),
    q1(
      "e6b-apo-17",
      "standard",
      "'___ going to rain soon.' Which word correctly completes the sentence?",
      mcq(["Its", "It's", "Its'", "It is'"], 1),
      "It's",
      ["The sentence needs 'it is' → it's."],
    ),
    bq({
      key: "e6b-apo-18",
      difficulty: "standard",
      prompt:
        "Rewrite 'do not' and 'she will' as contractions.",
      answer: text(["don't she'll", "don't she will", "dont she'll"]),
      finalAnswer: "don't and she'll",
      steps: [
        ["do not → don't (apostrophe replaces the 'o').", "Remove the missing letter and add an apostrophe.", "A1"],
        ["she will → she'll (apostrophe replaces 'wi').", "Same contraction rule.", "A1"],
      ],
      notes: ["Accept 'don't she'll' or 'don't and she'll'."],
    }),
    q1(
      "e6b-apo-19",
      "standard",
      "'The boys ___ football is under the tree.' The correct word is:",
      mcq(["boys", "boy's", "boys'", "boy"], 2),
      "boys'",
      ["More than one boy owns the football — apostrophe after s."],
    ),
    /* advanced */
    bq({
      key: "e6b-apo-20",
      difficulty: "advanced",
      prompt:
        "Explain the difference between 'its' and 'it's' and use each in a sentence.",
      answer: text([
        "Its shows possession while it's means it is",
        "Its belongs to a thing and it's is short for it is",
        "Use its for belonging and it's for it is",
      ]),
      finalAnswer: "its = belonging to it; it's = it is.",
      steps: [
        ["'Its' (no apostrophe) shows that something belongs to a thing.", "State the meaning of its.", "M1"],
        ["'It's' is the contraction of 'it is'.", "State the meaning of it's.", "A1"],
      ],
    }),
    q1(
      "e6b-apo-21",
      "advanced",
      "Which sentence uses the apostrophe correctly?",
      mcq(
        [
          "The dogs are barking.",
          "The dog's are barking.",
          "The dogs' are barking.",
          "The dog are barking.",
        ],
        0,
      ),
      "The dogs are barking.",
      ["'Dogs' is a plain plural subject — no apostrophe is needed at all."],
    ),
    q1(
      "e6b-apo-22",
      "advanced",
      "'The two sisters share one room' can be written as:",
      mcq(
        [
          "The sister's room",
          "The sisters' room",
          "The sisters room",
          "The sister room's",
        ],
        1,
      ),
      "The sisters' room",
      ["Two owners (plural) → apostrophe after s."],
    ),
    q1(
      "e6b-apo-23",
      "advanced",
      "Why is 'the childrens' park' wrong?",
      mcq(
        [
          "Children cannot own things",
          "Children is already plural, so only 's is added: children's",
          "It should be child park",
          "Apostrophes cannot follow s",
        ],
        1,
      ),
      "Children is already plural, so only 's is added: children's",
      ["Irregular plurals take 's, not just an apostrophe."],
    ),
    q1(
      "e6b-apo-24",
      "advanced",
      "In one sentence, state the TWO main jobs of the apostrophe.",
      mcq(
        [
          "To make plurals and to end sentences",
          "To make contractions and to show possession",
          "To show time and to join clauses",
          "To emphasise words and to ask questions",
        ],
        1,
      ),
      "To make contractions and to show possession",
      ["The apostrophe only contracts words or shows belonging."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Formal and informal language                             */
/* ------------------------------------------------------------------ */

const formalInformal = makeConcept({
  slug: "e6b-formal-informal",
  title: "Formal and informal language",
  summary:
    "Choose the right level of language for the situation: formal English for official writing, informal English with friends.",
  lesson: {
    objectives: [
      "Distinguish formal from informal English",
      "Choose appropriate greetings, vocabulary and sentence forms for the audience",
      "Write a simple formal letter or email",
    ],
    explanation: [
      "We change the way we speak and write depending on who we are talking to. Informal English is used with friends and family: 'Hi', 'Hey', 'gonna', 'wanna', contractions like 'don't', slang like 'cool' and 'stuff', and short sentences. 'Hey Wanjiru! Wanna come to my place later?' is informal.",
      "Formal English is used for official letters, school reports, job applications and talking to strangers or important people: 'Dear Sir/Madam', 'I would like to request', 'purchase' instead of 'buy', 'children' instead of 'kids', 'many' instead of 'lots of', and full forms like 'do not' instead of 'don't'.",
      "A formal letter usually has: the sender's address, the date, the receiver's address, a salutation like 'Dear Sir' or 'Dear Headteacher', clear paragraphs stating the purpose, and a closing like 'Yours faithfully' or 'Yours sincerely'.",
      "The same meaning can be written formally or informally: 'I want a new bag' (informal) becomes 'I would like to purchase a new bag' (formal); 'Can I have some water?' becomes 'May I have some water, please?' When in doubt, use the more polite, formal version with people you do not know well.",
    ],
    keyFacts: [
      { title: "Informal", statement: "Used with friends: Hi, gonna, kids, lots of, contractions." },
      { title: "Formal", statement: "Used officially: Dear Sir, request, purchase, children, full forms." },
      { title: "Formal letter parts", statement: "Addresses, date, salutation, purpose, closing." },
      { title: "Polite requests", statement: "May I... / I would like to... instead of Give me..." },
    ],
    workedExample: {
      problem: "Rewrite informally: 'I would like to request permission to leave early.'",
      steps: [
        "Remove the formal 'I would like to request'.",
        "Use a shorter, friendlier form.",
      ],
      answer: "Can I go home early, please?",
    },
    commonMistakes: [
      "Using slang or contractions in formal letters to the headteacher",
      "Being too formal and cold when writing to a close friend",
      "Forgetting the salutation and closing in a formal letter",
    ],
    realLifeLink:
      "You write 'lol' or 'u' in a WhatsApp to a friend, but in a letter to the county education office you write full words and polite phrases — same language, different level.",
  },
  principles: [
    { kind: "convention", title: "Match the audience", statement: "Informal with friends; formal with officials and strangers." },
    { kind: "convention", title: "Formal letter", statement: "Addresses, date, salutation, purpose, polite closing." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6b-form-01",
      "foundation",
      "Informal English is used when talking to:",
      mcq(
        ["officials", "friends and family", "the president", "a stranger you just met"],
        1,
      ),
      "friends and family",
      ["Informal language suits people we know well."],
    ),
    q1(
      "e6b-form-02",
      "foundation",
      "Which greeting is FORMAL?",
      mcq(["Hey!", "Hi there!", "Dear Sir,", "Yo!"], 2),
      "Dear Sir,",
      ["Formal letters use 'Dear Sir' or 'Dear Madam'."],
    ),
    q1(
      "e6b-form-03",
      "foundation",
      "Which word is an INFORMAL word for 'children'?",
      mcq(["offspring", "kids", "youth", "minors"], 1),
      "kids",
      ["'Kids' is informal; 'children' is the neutral/formal word."],
    ),
    q1(
      "e6b-form-04",
      "foundation",
      "'I wanna go' is an example of:",
      mcq(["formal English", "informal English", "passive voice", "a question tag"], 1),
      "informal English",
      ["'Wanna' (want to) is informal spoken style."],
    ),
    q1(
      "e6b-form-05",
      "foundation",
      "The formal word for 'buy' is:",
      mcq(["get", "purchase", "grab", "snatch"], 1),
      "purchase",
      ["'Purchase' is the formal equivalent of 'buy'."],
    ),
    q1(
      "e6b-form-06",
      "foundation",
      "A formal letter to the headteacher should begin with:",
      mcq(
        ["Hey Headteacher!",
          "Dear Headteacher,",
          "Hi school!",
          "Yo boss!"],
        1,
      ),
      "Dear Headteacher,",
      ["Formal letters use 'Dear' + name/title + comma."],
    ),
    q1(
      "e6b-form-07",
      "foundation",
      "Which closing is used in a formal letter?",
      mcq(["Love,", "Yours faithfully,", "Bye!", "Catch you!"], 1),
      "Yours faithfully,",
      ["Formal closings include 'Yours faithfully' and 'Yours sincerely'."],
    ),
    q1(
      "e6b-form-08",
      "foundation",
      "'Lots of' is the informal version of:",
      mcq(["few", "many", "none", "all"], 1),
      "many",
      ["'Many' is the formal equivalent of 'lots of'."],
    ),
    /* standard */
    q1(
      "e6b-form-10",
      "standard",
      "Which sentence is most FORMAL?",
      mcq(
        [
          "Gimme the form quick!",
          "Send me the form now.",
          "I would like to request a copy of the form.",
          "I need that paper thing.",
        ],
        2,
      ),
      "I would like to request a copy of the form.",
      ["'I would like to request' is formal phrasing."],
    ),
    q1(
      "e6b-form-11",
      "standard",
      "'Assist' is a formal word for:",
      mcq(["argue", "help", "attack", "avoid"], 1),
      "help",
      ["'Assist' means help in formal contexts."],
    ),
    q1(
      "e6b-form-12",
      "standard",
      "Which sentence should be used in a formal email to the county office?",
      mcq(
        [
          "Hi, I need some info about exams.",
          "Yo! Send exam dates asap.",
          "I am writing to request information about the examination dates.",
          "Hey, exams when?",
        ],
        2,
      ),
      "I am writing to request information about the examination dates.",
      ["Formal emails state purpose politely with full words."],
      emailPassage,
    ),
    q1(
      "e6b-form-13",
      "standard",
      "'May I' is more polite and formal than:",
      mcq(["Must I", "Can I", "Will I", "Shall I"], 1),
      "Can I",
      ["'May I' is the most polite/formal request opener."],
    ),
    q1(
      "e6b-form-14",
      "standard",
      "In the notice, 'inform you' means:",
      mcq(["ask you", "tell you", "remind you", "warn you"], 1),
      "tell you",
      ["'Inform' means to tell or give information."],
      emailPassage,
    ),
    q1(
      "e6b-form-15",
      "standard",
      "Which word is the formal version of 'get'?",
      mcq(["grab", "obtain", "snatch", "fetch"], 1),
      "obtain",
      ["'Obtain' is formal; 'get' is neutral/informal."],
    ),
    q1(
      "e6b-form-16",
      "standard",
      "A text message to your best friend should use:",
      mcq(["formal language", "informal language", "no language", "Latin"], 1),
      "informal language",
      ["Close friends expect relaxed, informal language."],
    ),
    bq({
      key: "e6b-form-18",
      difficulty: "standard",
      prompt:
        "Rewrite this informal sentence formally: 'Can I get a day off on Friday?'",
      answer: text([
        "May I request a day off on Friday",
        "I would like to request permission to be absent on Friday",
        "I am writing to request a day off on Friday",
      ]),
      finalAnswer: "e.g. May I request a day off on Friday?",
      steps: [
        ["Replace 'Can I get' with 'May I request' or 'I would like to request'.", "Formal requests use polite verbs.", "M1"],
        ["Keep the meaning: absence on Friday.", "Preserve the original meaning.", "A1"],
      ],
      notes: ["Accept any polite, formal rephrasing."],
    }),
    q1(
      "e6b-form-19",
      "standard",
      "Which is an example of a formal closing?",
      mcq(
        ["Cheers,", "Yours sincerely,", "Later!", "Hugs,"],
        1,
      ),
      "Yours sincerely,",
      ["'Yours sincerely' is a standard formal closing."],
    ),
    /* advanced */
    bq({
      key: "e6b-form-20",
      difficulty: "advanced",
      prompt:
        "Write the first two parts (salutation and opening sentence) of a formal letter to the headteacher requesting three days off.",
      answer: text([
        "Dear Headteacher I am writing to request permission to be absent for three days",
        "Dear Headteacher, I would like to request three days of leave",
        "Dear Sir I am writing to apply for three days leave",
      ]),
      finalAnswer: "Dear Headteacher, I am writing to request three days of leave...",
      steps: [
        ["Use 'Dear Headteacher,' or 'Dear Sir,' as the salutation.", "Formal letters need a polite greeting.", "M1"],
        ["State the purpose politely: request three days of leave.", "The opening states why you are writing.", "A1"],
      ],
      notes: ["Accept any polite formal opening stating the request."],
    }),
    q1(
      "e6b-form-21",
      "advanced",
      "Which pair shows the SAME meaning at different levels of formality?",
      mcq(
        [
          "buy / steal",
          "kids / children",
          "hot / cold",
          "run / walk",
        ],
        1,
      ),
      "kids / children",
      ["'Kids' is informal; 'children' is formal — same meaning."],
    ),
    q1(
      "e6b-form-22",
      "advanced",
      "Why should contractions be avoided in a formal letter?",
      mcq(
        [
          "They are too long",
          "They make the letter informal and less professional",
          "They change the meaning",
          "They are always wrong",
        ],
        1,
      ),
      "They make the letter informal and less professional",
      ["Formal writing prefers full forms like 'do not'."],
    ),
    q1(
      "e6b-form-23",
      "advanced",
      "'Postponed' in the notice means:",
      mcq(["cancelled", "delayed to a later time", "moved earlier", "made compulsory"], 1),
      "delayed to a later time",
      ["'Postponed to Friday' means moved to a later date."],
      emailPassage,
    ),
    q1(
      "e6b-form-24",
      "advanced",
      "In one sentence, explain how you would change 'gonna' for a formal letter.",
      mcq(
        [
          "Write 'gonna' twice",
          "Use 'am going to' or 'will' instead",
          "Remove the sentence",
          "Write it in capital letters",
        ],
        1,
      ),
      "Use 'am going to' or 'will' instead",
      ["Formal writing replaces 'gonna' with 'am going to' or 'will'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const english6ExpandB: StrandSeed = {
  slug: "language-use",
  title: "Language Use",
  subStrands: [
    {
      slug: "tenses-verb-forms",
      title: "Tenses and Verb Forms",
      description: "The simple past tense and the future with will and going to.",
      concepts: [simplePast, futureTense],
    },
    {
      slug: "everyday-language",
      title: "Everyday Language",
      description: "Apostrophes, contractions, possession and levels of formality.",
      concepts: [apostrophes, formalInformal],
    },
  ],
};
