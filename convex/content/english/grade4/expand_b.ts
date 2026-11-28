import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  tenseSim,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 English — expansion strand B.
 * Covers NEW topics not in grammar.ts, reading.ts, writing.ts,
 * listening_speaking.ts or expand_a.ts: irregular past tense verbs,
 * the future tense with will, telling facts from opinions, and
 * writing a simple paragraph. Question keys are prefixed "e4b-"
 * to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const irregularTable = table(
  ["Base verb", "Past tense", "Example"],
  [
    ["go", "went", "She went to the market."],
    ["eat", "ate", "We ate ugali and sukuma."],
    ["see", "saw", "I saw a big dog."],
    ["write", "wrote", "He wrote a letter."],
    ["run", "ran", "The boys ran to class."],
    ["come", "came", "My aunt came yesterday."],
    ["drink", "drank", "He drank cold water."],
    ["take", "took", "She took my book."],
  ],
  "Common irregular verbs and their past tense",
);

const futureTable = table(
  ["Sentence", "Verb form", "When it happens"],
  [
    ["I play football.", "base verb", "now or usually"],
    ["I am playing.", "verb + ing", "happening now"],
    ["I played.", "past tense", "already finished"],
    ["I will play.", "will + base verb", "in the future"],
  ],
  "Choosing the right verb form",
);

const factOpinionPassage = passage(
  "prose",
  [
    "Our school has [forty] pupils in Grade Four.",
    "[Our] school is the best school in the whole county.",
    "The head teacher's office is [next to] the library.",
    "Boys are [better] footballers than girls.",
  ],
  {
    title: "About Our School",
    caption: "Some sentences tell facts and some give opinions",
  },
);

const paragraphPassage = passage(
  "prose",
  [
    "On Saturday morning, Amina helped her mother in the kitchen.",
    "She washed the vegetables and stirred the soup carefully.",
    "By noon, the family sat down to eat together.",
    "Amina felt proud of the meal they had cooked.",
  ],
  { title: "Amina's Saturday", caption: "A short paragraph in four sentences" },
);

const paragraphFlow = flow(
  "Writing a simple paragraph",
  [
    ["Plan", "Think of a topic and three or four details.", "box"],
    ["Topic sentence", "Write one sentence that tells the main idea.", "bulb"],
    [
      "Detail sentences",
      "Add sentences that give examples or facts.",
      "layers",
    ],
    ["Check", "Check spelling, capital letters and full stops.", "check"],
  ],
  { caption: "The steps for writing a paragraph", cycle: false },
);

/* ------------------------------------------------------------------ */
/* 1. Irregular past tense verbs                                      */
/* ------------------------------------------------------------------ */

const irregularPast = makeConcept({
  slug: "e4b-irregular-past",
  title: "Irregular past tense verbs",
  summary:
    "Many common verbs do not add -ed for the past; they change completely, like go to went and eat to ate.",
  lesson: {
    objectives: [
      "Tell what a regular verb and an irregular verb are",
      "Give the past tense of common irregular verbs",
      "Use irregular past tense verbs in sentences",
    ],
    explanation: [
      "A verb tells us what someone does. We already know regular past tense verbs add -ed: play becomes played, cook becomes cooked. But many common verbs do not follow this rule. They change in a special way, and we call them irregular verbs.",
      "Some irregular verbs change completely: go becomes went, eat becomes ate, see becomes saw, write becomes wrote. Some change only a little: run becomes ran, come becomes came, drink becomes drank. A few stay almost the same: put stays put, cut stays cut.",
      "The best way to learn irregular verbs is to read them and use them. Do not try to add -ed to them: 'goed' and 'eated' are wrong. The past tense of go is went and the past tense of eat is ate.",
      "When you write or speak about something that already happened, check whether the verb is regular or irregular. Yesterday I went to school. Last week we ate sukuma and rice. She saw a beautiful bird.",
    ],
    keyFacts: [
      {
        title: "Regular verb",
        statement: "Past tense made by adding -ed: play, played.",
      },
      {
        title: "Irregular verb",
        statement: "Past tense that changes without -ed: go, went.",
      },
      {
        title: "Never add -ed",
        statement: "Irregular verbs are not 'goed' or 'eated'.",
      },
      {
        title: "Learn by use",
        statement: "Read and practise irregular verbs until you know them.",
      },
    ],
    workedExample: {
      problem:
        "Change the verb to the past tense: 'Yesterday we ___ (eat) ugali and beans.'",
      diagram: irregularTable,
      steps: [
        "The sentence tells us the action already happened: yesterday.",
        "Eat is an irregular verb, so it does not become eated.",
        "The past tense of eat is ate.",
      ],
      answer: "ate",
    },
    commonMistakes: [
      "Adding -ed to irregular verbs: 'goed', 'eated', 'sawed' for seeing",
      "Using the base form for the past: 'Yesterday she go to school'",
      "Mixing up irregular verbs: using ran for go or ate for see",
    ],
    realLifeLink:
      "When you tell a friend about yesterday, you need irregular past tense: 'I ate my lunch, ran to the field and saw my best friend.'",
    diagrams: [
      irregularTable,
      tenseSim(
        { base: "go", past: "went", participle: "gone" },
        "I",
        "simplePast",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Irregular verb",
      statement: "A verb whose past tense does not follow the -ed rule.",
    },
    {
      kind: "convention",
      title: "No -ed on irregular verbs",
      statement: "Write went, ate and saw — never goed, eated or seed.",
    },
  ],
  questions: [
    q1(
      "e4b-irr-01",
      "foundation",
      "What is the past tense of 'go'?",
      mcq(["goed", "went", "gone", "going"], 1),
      "went",
      ["Go is irregular; its past tense is went."],
    ),
    q1(
      "e4b-irr-02",
      "foundation",
      "Yesterday we ___ ugali and beans for lunch.",
      mcq(["eat", "eats", "ate", "eated"], 2),
      "ate",
      ["Yesterday shows the past; the past of eat is ate."],
    ),
    q1(
      "e4b-irr-03",
      "foundation",
      "Which word is the past tense of 'see'?",
      mcq(["seed", "saw", "seen", "seeing"], 1),
      "saw",
      ["See changes to saw in the simple past tense."],
    ),
    q1(
      "e4b-irr-04",
      "foundation",
      "The boys ___ to the field after class.",
      mcq(["run", "runned", "ran", "running"], 2),
      "ran",
      ["Run is irregular; its past tense is ran."],
    ),
    q1(
      "e4b-irr-05",
      "foundation",
      "Which sentence uses the correct past tense?",
      mcq(
        [
          "She goed to the shop.",
          "She went to the shop.",
          "She going to the shop.",
          "She goes to the shop yesterday.",
        ],
        1,
      ),
      "She went to the shop.",
      ["Went is the correct past tense of go."],
    ),
    q1(
      "e4b-irr-06",
      "foundation",
      "She ___ a beautiful letter to her grandmother last week.",
      mcq(["write", "writes", "wrote", "writed"], 2),
      "wrote",
      ["Last week shows the past; write becomes wrote."],
    ),
    bq({
      key: "e4b-irr-07",
      difficulty: "standard",
      prompt:
        "Give the past tense of two irregular verbs: 'eat' and 'run'. Write both words.",
      answer: text(["ate ran", "ran ate", "ate, ran", "ate and ran"]),
      finalAnswer: "ate and ran",
      steps: [
        [
          "Eat and run are irregular verbs.",
          "Irregular verbs do not take -ed.",
          "B1",
        ],
        [
          "Eat becomes ate; run becomes ran.",
          "One correct past tense per verb.",
          "A1",
        ],
      ],
    }),
    q1(
      "e4b-irr-08",
      "standard",
      "My aunt ___ to visit us on Sunday.",
      mcq(["come", "came", "comed", "coming"], 1),
      "came",
      ["Sunday already happened; the past of come is came."],
    ),
    q1(
      "e4b-irr-09",
      "standard",
      "He ___ cold water after the long walk.",
      mcq(["drink", "drank", "drunk", "drinks"], 1),
      "drank",
      ["The walk already happened; the simple past of drink is drank."],
    ),
    q1(
      "e4b-irr-10",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "I eated my lunch early.",
          "I ate my lunch early.",
          "I eating my lunch early.",
          "I eats my lunch early.",
        ],
        1,
      ),
      "I ate my lunch early.",
      ["Ate is the correct past tense of eat."],
    ),
    q1(
      "e4b-irr-11",
      "standard",
      "Look at the passage. Which verb is in the past tense?",
      mcq(["went", "goes", "going", "go"], 0),
      "went",
      ["Went is an irregular past tense verb."],
      passage(
        "prose",
        ["Yesterday Amina went to the market with her mother."],
        {
          title: "Yesterday",
        },
      ),
    ),
    bq({
      key: "e4b-irr-12",
      difficulty: "standard",
      prompt:
        "Rewrite this sentence in the past tense: 'I take my lunch to school every day.'",
      answer: text([
        "I took my lunch to school yesterday",
        "I took my lunch to school every day",
        "I took my lunch to school",
      ]),
      finalAnswer: "I took my lunch to school.",
      steps: [
        [
          "Take is an irregular verb; its past tense is took.",
          "Change only the verb to the past.",
          "M1",
        ],
        [
          "I took my lunch to school.",
          "Correct past tense in a full sentence.",
          "A1",
        ],
      ],
      notes: ["Accept any time word that makes the past clear."],
    }),
    q1(
      "e4b-irr-13",
      "standard",
      "Which pair is correct?",
      mcq(
        [
          "drink - drunked and write - writed",
          "go - went and see - saw",
          "eat - eated and run - runned",
          "come - comed and take - taked",
        ],
        1,
      ),
      "go - went and see - saw",
      ["Went and saw are correct irregular past tense forms."],
    ),
    q1(
      "e4b-irr-14",
      "advanced",
      "Choose the sentence where ALL the verbs are in the correct past tense.",
      mcq(
        [
          "She goed to the shop and buyed bread.",
          "She went to the shop and bought bread.",
          "She going to the shop and buy bread.",
          "She go to the shop and bought bread.",
        ],
        1,
      ),
      "She went to the shop and bought bread.",
      ["Went is the past of go; bought is the past of buy."],
    ),
    q1(
      "e4b-irr-15",
      "foundation",
      "The baby ___ asleep before the bell rang.",
      mcq(["fall", "fell", "felled", "fallen"], 1),
      "fell",
      ["The past tense of fall is fell."],
    ),
    q1(
      "e4b-irr-16",
      "foundation",
      "We ___ our homework before watching television.",
      mcq(["do", "did", "done", "does"], 1),
      "did",
      ["Do is irregular; its past tense is did."],
    ),
    bq({
      key: "e4b-irr-17",
      difficulty: "advanced",
      prompt:
        "Fill in the past tense verbs: 'Last night I ___ (see) a film and my brother ___ (sleep) early.'",
      answer: text([
        "saw slept",
        "saw, slept",
        "saw and slept",
        "saw slept early",
      ]),
      finalAnswer: "saw and slept",
      steps: [
        [
          "See and sleep are irregular verbs.",
          "Irregular verbs do not add -ed.",
          "B1",
        ],
        [
          "Saw and slept are the correct past forms.",
          "Each verb needs its own past form.",
          "M1",
        ],
        [
          "I saw a film and my brother slept early.",
          "Both past verbs in one correct sentence.",
          "A1",
        ],
      ],
    }),
    q1(
      "e4b-irr-18",
      "foundation",
      "Which verb is REGULAR? Its past tense adds -ed.",
      mcq(["go", "eat", "play", "see"], 2),
      "play",
      ["Play becomes played. Go, eat and see are irregular."],
    ),
    q1(
      "e4b-irr-19",
      "foundation",
      "She ___ her old uniform and wore a new one.",
      mcq(["took", "tooked", "take", "taking"], 0),
      "took",
      ["Took is the irregular past tense of take."],
    ),
    q1(
      "e4b-irr-20",
      "standard",
      "Which sentence is correct?",
      mcq(
        [
          "He comed home late.",
          "He come home late yesterday.",
          "He came home late yesterday.",
          "He coming home late yesterday.",
        ],
        2,
      ),
      "He came home late yesterday.",
      ["Came is the correct irregular past tense of come."],
    ),
    q1(
      "e4b-irr-21",
      "foundation",
      "The past tense of 'swim' is _____.",
      mcq(["swimmed", "swammed", "swam", "swum"], 2),
      "swam",
      ["Swim is irregular; its simple past is swam."],
    ),
    q1(
      "e4b-irr-22",
      "advanced",
      "Choose the correct sentence with two irregular past tense verbs.",
      mcq(
        [
          "We run to school and ate our lunch.",
          "We ran to school and ate our lunch.",
          "We ran to school and eated our lunch.",
          "We runned to school and ate our lunch.",
        ],
        1,
      ),
      "We ran to school and ate our lunch.",
      ["Ran and ate are both correct irregular past forms."],
    ),
    q1(
      "e4b-irr-23",
      "standard",
      "Look at the diagram. What tense is shown for the verb 'go'?",
      mcq(
        [
          "simple present",
          "present continuous",
          "simple past",
          "simple future",
        ],
        2,
      ),
      "simple past",
      ["The diagram shows I went, which is the past tense of go."],
      tenseSim(
        { base: "go", past: "went", participle: "gone" },
        "I",
        "simplePast",
        { interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. The future tense with will                                       */
/* ------------------------------------------------------------------ */

const futureTense = makeConcept({
  slug: "e4b-future-tense",
  title: "The future tense with will",
  summary:
    "Talk about what will happen later with will: 'I will visit my grandmother.' Use won't for negative and will ...? for questions.",
  lesson: {
    objectives: [
      "Use will with a base verb to talk about the future",
      "Make negative future sentences with will not / won't",
      "Ask future questions with will",
    ],
    explanation: [
      "English has many tenses. The simple present tells what happens now: I play football. The past tells what already happened: I played. The future tells what will happen later: I will play.",
      "To make the future, use will before the base verb. The verb does not change: I will go, she will eat, they will write. We say will go, never 'will went' or 'will goes'.",
      "For a negative future sentence, use will not or the short form won't: I will not go, or I won't go. For a question, put will first: Will you come to my party?",
      "Signal words help us know a sentence is about the future: tomorrow, next week, next year, soon, later. 'I will visit my aunt next month.' Remember, after will we always use the base verb.",
    ],
    keyFacts: [
      {
        title: "Future marker",
        statement: "Use will before the base verb: will + go.",
      },
      {
        title: "No change to the verb",
        statement: "I will go, she will eat — never will went.",
      },
      {
        title: "Negative",
        statement: "Will not or won't: I won't be late.",
      },
      {
        title: "Questions",
        statement: "Put will first: Will you help me?",
      },
      {
        title: "Signal words",
        statement: "Tomorrow, next week, next year and soon.",
      },
    ],
    workedExample: {
      problem:
        "Complete the sentence: 'Next Saturday we ___ (visit) our grandparents.'",
      diagram: futureTable,
      steps: [
        "Next Saturday is in the future, so we need the future tense.",
        "Use will before the base verb visit.",
        "The answer is will visit.",
      ],
      answer: "will visit",
    },
    commonMistakes: [
      "Using a past or -ing form after will: 'will went', 'will going'",
      "Forgetting won't for negatives: 'I will not not come'",
      "Writing questions without will first: 'You will come?'",
    ],
    realLifeLink:
      "When you plan something, you use the future tense: 'I will do my homework tonight, and we will visit grandma on Sunday.'",
    diagrams: [
      futureTable,
      tenseSim(
        { base: "visit", past: "visited", participle: "visited" },
        "we",
        "simpleFuture",
        { plural: true },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Will + base verb",
      statement: "The verb after will never changes: will go, will eat.",
    },
    {
      kind: "definition",
      title: "Future tense",
      statement: "The tense that tells what will happen later.",
    },
  ],
  questions: [
    q1(
      "e4b-fut-01",
      "foundation",
      "Choose the correct sentence about the future.",
      mcq(
        [
          "I will visit my aunt tomorrow.",
          "I will visited my aunt tomorrow.",
          "I will visiting my aunt tomorrow.",
          "I will visits my aunt tomorrow.",
        ],
        0,
      ),
      "I will visit my aunt tomorrow.",
      ["After will we use the base verb visit."],
    ),
    q1(
      "e4b-fut-02",
      "foundation",
      "Tomorrow we ___ to the new school.",
      mcq(["will go", "will went", "will going", "will goes"], 0),
      "will go",
      ["Will is followed by the base verb go."],
    ),
    q1(
      "e4b-fut-03",
      "foundation",
      "Which word tells us a sentence is about the future?",
      mcq(["yesterday", "tomorrow", "last week", "now"], 1),
      "tomorrow",
      ["Tomorrow means the day after today: the future."],
    ),
    q1(
      "e4b-fut-04",
      "foundation",
      "I ___ my homework after school.",
      mcq(["will do", "will did", "will doing", "will does"], 0),
      "will do",
      ["Will + base verb: will do."],
    ),
    q1(
      "e4b-fut-05",
      "foundation",
      "Choose the negative future sentence.",
      mcq(
        [
          "I won't be late.",
          "I will not late.",
          "I won't was late.",
          "I not will late.",
        ],
        0,
      ),
      "I won't be late.",
      ["Won't + base verb makes a negative future sentence."],
    ),
    bq({
      key: "e4b-fut-06",
      difficulty: "standard",
      prompt: "Write the negative form: 'She will come to the meeting.'",
      answer: text([
        "She will not come to the meeting",
        "She won't come to the meeting",
        "She will not come to the meeting.",
        "She won't come to the meeting.",
      ]),
      finalAnswer: "She won't come to the meeting.",
      steps: [
        [
          "A negative future uses will not or won't.",
          "Choose will not / won't before the base verb.",
          "M1",
        ],
        [
          "She won't come to the meeting.",
          "Correct negative with the base verb come.",
          "A1",
        ],
      ],
      notes: ["Accept will not or won't."],
    }),
    q1(
      "e4b-fut-07",
      "standard",
      "___ you help me carry this box?",
      mcq(["Will", "Do", "Did", "Are"], 0),
      "Will",
      ["Future questions put will first."],
    ),
    q1(
      "e4b-fut-08",
      "standard",
      "Next year my brother ___ in Standard Five.",
      mcq(["will be", "will was", "will being", "will been"], 0),
      "will be",
      ["Will is followed by the base verb be."],
    ),
    q1(
      "e4b-fut-09",
      "standard",
      "We ___ a picnic at the lake on Saturday.",
      mcq(["will have", "will had", "will having", "will has"], 0),
      "will have",
      ["Will + base verb have."],
    ),
    q1(
      "e4b-fut-10",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "They will plays football tomorrow.",
          "They will played football tomorrow.",
          "They will play football tomorrow.",
          "They will playing football tomorrow.",
        ],
        2,
      ),
      "They will play football tomorrow.",
      ["After will, use the base verb play."],
    ),
    q1(
      "e4b-fut-11",
      "standard",
      "Look at the table. Which verb form shows the future?",
      mcq(["I am playing.", "I played.", "I will play.", "I play."], 2),
      "I will play.",
      ["Will + base verb is the future form."],
      futureTable,
    ),
    q1(
      "e4b-fut-12",
      "advanced",
      "Choose the sentence that correctly asks a future question.",
      mcq(
        [
          "You will come to my party?",
          "Will you come to my party?",
          "Do you will come to my party?",
          "Will coming to my party?",
        ],
        1,
      ),
      "Will you come to my party?",
      [
        "Future questions start with will, then the subject, then the base verb.",
      ],
    ),
    bq({
      key: "e4b-fut-13",
      difficulty: "advanced",
      prompt:
        "Write two sentences about next week: one positive future sentence and one negative future sentence using 'study'.",
      answer: text([
        "I will study hard next week",
        "I won't study hard next week",
        "We will study next week",
        "We will not study next week",
      ]),
      finalAnswer:
        "e.g. I will study hard next week. I won't watch too much television.",
      steps: [
        [
          "A future sentence needs will + base verb.",
          "Choose a time word like next week.",
          "B1",
        ],
        [
          "One sentence with will and one with won't.",
          "The negative uses won't + base verb.",
          "M1",
        ],
        [
          "Two correct future sentences about next week.",
          "Both sentences are about the future and correct.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible future sentences with will and won't."],
    }),
    q1(
      "e4b-fut-14",
      "foundation",
      "The rain ___ soon, so take an umbrella.",
      mcq(["will stop", "will stopped", "will stopping", "will stops"], 0),
      "will stop",
      ["Soon is a future signal; will + base verb stop."],
    ),
    q1(
      "e4b-fut-15",
      "foundation",
      "Which is the short form of 'will not'?",
      mcq(["wont", "won't", "willn't", "notwill"], 1),
      "won't",
      ["Will not shortens to won't."],
    ),
    q1(
      "e4b-fut-16",
      "foundation",
      "I ___ late for school tomorrow.",
      mcq(["won't be", "won't was", "won't being", "not will"], 0),
      "won't be",
      ["Won't + base verb be makes the negative future."],
    ),
    q1(
      "e4b-fut-17",
      "standard",
      "___ your father drive you to school on Monday?",
      mcq(["Will", "Is", "Does", "Did"], 0),
      "Will",
      ["Monday is in the future; the question starts with will."],
    ),
    q1(
      "e4b-fut-18",
      "advanced",
      "Which pair of sentences is correct?",
      mcq(
        [
          "I will went home early. She will not came.",
          "I will go home early. She will not come.",
          "I will goes home early. She won't coming.",
          "I will going home early. She won't came.",
        ],
        1,
      ),
      "I will go home early. She will not come.",
      ["Will is always followed by the base verb."],
    ),
    q1(
      "e4b-fut-19",
      "foundation",
      "Next month, our class ___ a trip to the museum.",
      mcq(["will have", "had", "has", "having"], 0),
      "will have",
      ["Next month is the future: will have."],
    ),
    q1(
      "e4b-fut-20",
      "standard",
      "Look at the diagram. Which tense does the arrow point to for 'eat'?",
      mcq(
        [
          "simple present",
          "present continuous",
          "simple past",
          "simple future",
        ],
        3,
      ),
      "simple future",
      ["Will eat is the future form of the verb."],
      tenseSim(
        { base: "eat", past: "ate", participle: "eaten" },
        "we",
        "simpleFuture",
        { plural: true, interactive: false, hideResult: true },
      ),
    ),
    q1(
      "e4b-fut-21",
      "advanced",
      "Choose the sentence where the future tense is used correctly with 'will not'.",
      mcq(
        [
          "I will not goes to the market.",
          "I won't went to the market yesterday.",
          "I won't go to the market tomorrow.",
          "I will not going to the market.",
        ],
        2,
      ),
      "I won't go to the market tomorrow.",
      ["Won't + base verb go, with a future time word."],
    ),
    bq({
      key: "e4b-fut-22",
      difficulty: "advanced",
      prompt:
        "Change this sentence to the future: 'I do my chores every Saturday.'",
      answer: text([
        "I will do my chores next Saturday",
        "I will do my chores on Saturday",
        "I will do my chores tomorrow",
      ]),
      finalAnswer: "I will do my chores next Saturday.",
      steps: [
        [
          "The future needs will + the base verb do.",
          "Keep the verb as do, not did or does.",
          "M1",
        ],
        [
          "I will do my chores next Saturday.",
          "One correct future sentence.",
          "A1",
        ],
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Fact or opinion                                                 */
/* ------------------------------------------------------------------ */

const factOpinion = makeConcept({
  slug: "e4b-fact-opinion",
  title: "Fact or opinion",
  summary:
    "A fact can be proven true; an opinion tells what someone thinks or feels and cannot be proven.",
  lesson: {
    objectives: [
      "Tell the difference between a fact and an opinion",
      "Find facts and opinions in a passage",
      "Give a reason why a sentence is a fact or an opinion",
    ],
    explanation: [
      "A fact is something that can be proven true. 'Nairobi is the capital of Kenya.' We can check a map and see that it is true. 'There are forty pupils in our class.' We can count them.",
      "An opinion tells what someone thinks or feels. 'Nairobi is the best city in Kenya.' Not everyone agrees, so we cannot prove it. 'I think mathematics is the hardest subject.' This tells us what the speaker thinks.",
      "Opinion words help us spot opinions: best, worst, beautiful, ugly, boring, interesting, I think, in my view. Facts use numbers, dates, places and names: 'Mount Kenya is 5,199 metres high.' 'The market opens at 8 o'clock.'",
      "When you read, ask yourself: can this be checked or proven? If yes, it is a fact. If it only tells what someone believes or prefers, it is an opinion. Both are useful, but a good writer knows the difference.",
    ],
    keyFacts: [
      {
        title: "Fact",
        statement: "Can be proven true with evidence or checking.",
      },
      {
        title: "Opinion",
        statement: "Tells what someone thinks or feels; cannot be proven.",
      },
      {
        title: "Opinion words",
        statement: "Best, worst, beautiful, boring, I think.",
      },
      {
        title: "Fact words",
        statement: "Numbers, dates, names and places that can be checked.",
      },
    ],
    workedExample: {
      problem:
        "Is this sentence a fact or an opinion? 'I think our school canteen serves the best food.'",
      diagram: factOpinionPassage,
      steps: [
        "The sentence says 'I think', which shows it is what someone believes.",
        "No one can prove the canteen is the best for everyone.",
        "Therefore it is an opinion.",
      ],
      answer: "opinion",
    },
    commonMistakes: [
      "Calling every true-sounding sentence a fact; opinions can sound true",
      "Thinking a fact must be interesting; boring sentences can still be facts",
      "Ignoring 'I think' and 'I believe', which always signal opinion",
    ],
    realLifeLink:
      "When you read the news or an advertisement, some sentences are facts and some are opinions. Knowing the difference helps you decide what to believe.",
    diagrams: [
      factOpinionPassage,
      table(
        ["Sentence", "Fact or opinion?", "Why"],
        [
          [
            "Nairobi is the capital of Kenya.",
            "Fact",
            "Can be checked on a map.",
          ],
          [
            "Kenya is the most beautiful country.",
            "Opinion",
            "Not everyone agrees.",
          ],
          ["The bell rings at 8 o'clock.", "Fact", "The time can be checked."],
          [
            "School uniforms are boring.",
            "Opinion",
            "Tells what someone feels.",
          ],
        ],
        "Fact or opinion?",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Fact",
      statement: "A statement that can be proven true.",
    },
    {
      kind: "definition",
      title: "Opinion",
      statement: "A statement that tells what someone thinks or feels.",
    },
  ],
  questions: [
    q1(
      "e4b-fo-01",
      "foundation",
      "What is a fact?",
      mcq(
        [
          "Something everyone must believe",
          "Something that can be proven true",
          "Something that sounds nice",
          "Something that changes every day",
        ],
        1,
      ),
      "Something that can be proven true",
      ["A fact can be checked and shown to be true."],
    ),
    q1(
      "e4b-fo-02",
      "foundation",
      "Which sentence is a FACT?",
      mcq(
        [
          "I think maths is boring.",
          "Football is the best game.",
          "Nairobi is the capital of Kenya.",
          "Our school is the ugliest.",
        ],
        2,
      ),
      "Nairobi is the capital of Kenya.",
      ["This can be checked on a map, so it is a fact."],
    ),
    q1(
      "e4b-fo-03",
      "foundation",
      "Which sentence is an OPINION?",
      mcq(
        [
          "The sun rises in the east.",
          "There are seven days in a week.",
          "Mangoes are the sweetest fruit.",
          "Kisumu is a town in Kenya.",
        ],
        2,
      ),
      "Mangoes are the sweetest fruit.",
      ["Not everyone agrees mangoes are sweetest: it is an opinion."],
    ),
    q1(
      "e4b-fo-04",
      "foundation",
      "'I think our teacher is very kind.' This sentence is a/an _____.",
      mcq(["fact", "opinion", "command", "question"], 1),
      "opinion",
      ["'I think' tells us it is what someone believes."],
    ),
    bq({
      key: "e4b-fo-05",
      difficulty: "standard",
      prompt:
        "Write one fact about your school and one opinion about your school.",
      answer: text([
        "Our school has a big field",
        "Our school is the best school",
        "There are many trees at our school",
        "I think our school is the nicest",
      ]),
      finalAnswer:
        "e.g. Fact: Our school has a library. Opinion: I think our school is the best.",
      steps: [
        [
          "A fact can be checked, like numbers or places.",
          "Choose a fact you can prove.",
          "B1",
        ],
        [
          "An opinion tells what you think or feel.",
          "Use words like best, nicest or I think.",
          "M1",
        ],
        [
          "One fact and one opinion about school.",
          "Both sentences must be about school.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible fact and opinion pair."],
    }),
    q1(
      "e4b-fo-06",
      "standard",
      "Look at the passage. 'Our school is the best school in the whole county' is _____.",
      mcq(["a fact", "an opinion", "a question", "a command"], 1),
      "an opinion",
      ["Not everyone can agree it is the best: it is an opinion."],
      factOpinionPassage,
    ),
    q1(
      "e4b-fo-07",
      "standard",
      "Look at the passage. 'The head teacher's office is next to the library' is _____.",
      mcq(["a fact", "an opinion", "a lie", "a wish"], 0),
      "a fact",
      ["A place can be checked, so it is a fact."],
      factOpinionPassage,
    ),
    q1(
      "e4b-fo-08",
      "standard",
      "Which word is a strong signal of an OPINION?",
      mcq(["yesterday", "I think", "42", "Nairobi"], 1),
      "I think",
      ["'I think' shows the sentence tells what someone believes."],
    ),
    q1(
      "e4b-fo-09",
      "standard",
      "Which sentence is a fact?",
      mcq(
        [
          "Cats are the cutest animals.",
          "Dogs are better than cats.",
          "A week has seven days.",
          "Summer is the best season.",
        ],
        2,
      ),
      "A week has seven days.",
      ["This can be proven true; the others are opinions."],
    ),
    q1(
      "e4b-fo-10",
      "standard",
      "'In my view, reading is more fun than watching television.' This is _____.",
      mcq(["a fact", "a command", "an opinion", "a notice"], 2),
      "an opinion",
      ["'In my view' shows it is what someone thinks."],
    ),
    q1(
      "e4b-fo-11",
      "advanced",
      "Read the passage. Which TWO highlighted sentences are opinions?",
      mcq(
        [
          "forty pupils and next to the library",
          "the best school and better footballers",
          "the best school and forty pupils",
          "next to the library and better footballers",
        ],
        1,
      ),
      "the best school and better footballers",
      ["'Best' and 'better' show opinions; numbers and places are facts."],
      factOpinionPassage,
    ),
    bq({
      key: "e4b-fo-12",
      difficulty: "advanced",
      prompt:
        "For each sentence, write 'fact' or 'opinion': (1) Mount Kenya is the highest mountain in Kenya. (2) It is the most beautiful mountain.",
      answer: text(["fact opinion", "fact, opinion", "1 fact 2 opinion"]),
      finalAnswer: "1. fact   2. opinion",
      steps: [
        [
          "Check if the sentence can be proven true.",
          "The highest mountain can be checked with facts.",
          "B1",
        ],
        [
          "Most beautiful cannot be proven; it is what someone thinks.",
          "Use opinion words to decide.",
          "M1",
        ],
        ["fact and opinion", "First is a fact, second is an opinion.", "A1"],
      ],
    }),
    q1(
      "e4b-fo-13",
      "standard",
      "Which sentence is an opinion?",
      mcq(
        [
          "Water boils at 100 degrees.",
          "The shop closes at 6 pm.",
          "Chapel on Friday is boring.",
          "There are twelve months in a year.",
        ],
        2,
      ),
      "Chapel on Friday is boring.",
      ["Boring tells what someone feels; it cannot be proven."],
    ),
    q1(
      "e4b-fo-14",
      "foundation",
      "A fact can be _____.",
      mcq(
        [
          "proven true",
          "changed by feelings",
          "different for everyone",
          "kept secret",
        ],
        0,
      ),
      "proven true",
      ["Facts can be checked with evidence."],
    ),
    q1(
      "e4b-fo-15",
      "standard",
      "'My father says that our village is the quietest place to live.' This sentence tells _____.",
      mcq(["a fact only", "an opinion", "a question", "an order"], 1),
      "an opinion",
      ["'Quietest' is what someone thinks; not everyone agrees."],
    ),
    q1(
      "e4b-fo-16",
      "advanced",
      "Which pair has ONE fact and ONE opinion?",
      mcq(
        [
          "The sun is hot. I like sunny days.",
          "I think dogs are nice. Cats are nice too.",
          "The sun is hot. The sun is the best star.",
          "I like tea. Tea is a drink.",
        ],
        0,
      ),
      "The sun is hot. I like sunny days.",
      [
        "'The sun is hot' can be checked (a fact); 'I like sunny days' is an opinion.",
      ],
    ),
    q1(
      "e4b-fo-17",
      "foundation",
      "'Our class won the inter-house competition on Friday.' This is a _____ because it happened and can be checked.",
      mcq(["fact", "opinion", "wish", "rumour"], 0),
      "fact",
      ["An event with a date can be checked, so it is a fact."],
    ),
    bq({
      key: "e4b-fo-18",
      difficulty: "standard",
      prompt:
        "Read: 'Our school canteen serves good food. It opens at 7 am every day.' Write which sentence is the fact and which is the opinion.",
      answer: text([
        "It opens at 7 am is the fact and serves good food is the opinion",
        "Opens at 7 am fact, good food opinion",
        "fact: opens at 7 am; opinion: good food",
      ]),
      finalAnswer: "Fact: It opens at 7 am. Opinion: It serves good food.",
      steps: [
        [
          "A time can be checked on a clock, so it is a fact.",
          "Look for checkable details.",
          "B1",
        ],
        [
          "Good food is what someone thinks, so it is an opinion.",
          "Look for feeling words.",
          "M1",
        ],
        [
          "Fact = opens at 7 am; opinion = good food.",
          "Match each sentence to its type.",
          "A1",
        ],
      ],
    }),
    q1(
      "e4b-fo-19",
      "foundation",
      "Which is an opinion word?",
      mcq(["seven", "Mombasa", "ugly", "Tuesday"], 2),
      "ugly",
      [
        "Ugly describes what someone thinks; numbers, places and days are facts.",
      ],
    ),
    q1(
      "e4b-fo-20",
      "standard",
      "'I believe that reading storybooks is the best way to learn English.' This is _____.",
      mcq(["a fact", "an opinion", "a command", "a notice"], 1),
      "an opinion",
      ["'I believe' and 'best' show it is what someone thinks."],
    ),
    q1(
      "e4b-fo-21",
      "advanced",
      "Look at the passage. Why is 'Boys are better footballers than girls' an opinion?",
      mcq(
        [
          "Because boys never play football",
          "Because not everyone agrees it is true",
          "Because it has no capital letter",
          "Because it is a question",
        ],
        1,
      ),
      "Because not everyone agrees it is true",
      ["Opinions cannot be proven for everyone."],
      factOpinionPassage,
    ),
    q1(
      "e4b-fo-22",
      "foundation",
      "Which sentence can be proven true?",
      mcq(
        [
          "Chocolate is the yummiest food.",
          "My house is the biggest on our street.",
          "There are 24 hours in a day.",
          "English is the easiest subject.",
        ],
        2,
      ),
      "There are 24 hours in a day.",
      ["This is a fact everyone can check."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Writing a simple paragraph                                       */
/* ------------------------------------------------------------------ */

const paragraphWriting = makeConcept({
  slug: "e4b-paragraph-writing",
  title: "Writing a simple paragraph",
  summary:
    "A paragraph has one topic sentence that tells the main idea and detail sentences that support it.",
  lesson: {
    objectives: [
      "Say what a paragraph is and what it contains",
      "Write a topic sentence for a paragraph",
      "Add detail sentences and check your paragraph",
    ],
    explanation: [
      "A paragraph is a group of sentences about one topic. The first sentence is the topic sentence; it tells the reader what the whole paragraph is about. The sentences after it are detail sentences; they give examples, facts or reasons.",
      "Look at a paragraph about a market day. Topic sentence: 'On market day our village is very busy.' Detail sentences: 'Traders sell vegetables, fruits and cloth.' 'People greet each other and bargain for the best prices.' 'By afternoon, everyone goes home tired but happy.' Every sentence supports the topic sentence.",
      "Before you write, plan three or four key ideas. Then write your topic sentence, add your details, and read your work to check spelling and punctuation. A good paragraph is short, clear and stays on one topic.",
      "Do not put too many ideas in one paragraph. If you start talking about the market and then about the school trip, you need two paragraphs. One paragraph, one topic.",
    ],
    keyFacts: [
      {
        title: "Paragraph",
        statement: "A group of sentences about one topic.",
      },
      {
        title: "Topic sentence",
        statement: "The first sentence; tells the main idea.",
      },
      {
        title: "Detail sentences",
        statement: "Give examples, facts or reasons that support the topic.",
      },
      {
        title: "Check",
        statement: "Read again for spelling, capitals and full stops.",
      },
    ],
    workedExample: {
      problem:
        "Which sentence is the best topic sentence for a paragraph about Amina's Saturday?",
      diagram: paragraphPassage,
      steps: [
        "The paragraph tells about Amina helping in the kitchen on Saturday.",
        "A topic sentence must tell the main idea of the whole paragraph.",
        "'Amina helped her mother cook on Saturday' covers every sentence.",
      ],
      answer: "Amina helped her mother cook on Saturday.",
    },
    commonMistakes: [
      "Starting a paragraph without a topic sentence",
      "Writing detail sentences that do not match the topic",
      "Putting two different topics in one paragraph",
      "Skipping the checking step for spelling and punctuation",
    ],
    realLifeLink:
      "When you write a story, a report or an essay, each paragraph does one job: it tells one part clearly so the reader can follow.",
    diagrams: [paragraphFlow, paragraphPassage],
  },
  principles: [
    {
      kind: "definition",
      title: "Topic sentence",
      statement: "The first sentence of a paragraph that states its main idea.",
    },
    {
      kind: "convention",
      title: "One paragraph, one topic",
      statement: "Every detail sentence must support the topic sentence.",
    },
  ],
  questions: [
    q1(
      "e4b-par-01",
      "foundation",
      "What is a paragraph?",
      mcq(
        [
          "One very long sentence",
          "A group of sentences about one topic",
          "A list of words",
          "A picture in a book",
        ],
        1,
      ),
      "A group of sentences about one topic",
      ["A paragraph groups sentences on a single topic."],
    ),
    q1(
      "e4b-par-02",
      "foundation",
      "What is the first sentence of a paragraph called?",
      mcq(
        [
          "the last sentence",
          "the topic sentence",
          "the detail sentence",
          "the question",
        ],
        1,
      ),
      "the topic sentence",
      ["The topic sentence tells the main idea."],
    ),
    q1(
      "e4b-par-03",
      "foundation",
      "What do detail sentences do?",
      mcq(
        [
          "Start a new topic",
          "Give examples or facts about the topic",
          "End the story",
          "Ask questions",
        ],
        1,
      ),
      "Give examples or facts about the topic",
      ["Details support the topic sentence."],
    ),
    q1(
      "e4b-par-04",
      "foundation",
      "Look at the paragraph. Which sentence is the topic sentence?",
      mcq(
        [
          "On Saturday morning, Amina helped her mother in the kitchen.",
          "She washed the vegetables and stirred the soup carefully.",
          "By noon, the family sat down to eat together.",
          "Amina felt proud of the meal they had cooked.",
        ],
        0,
      ),
      "On Saturday morning, Amina helped her mother in the kitchen.",
      ["The first sentence tells what the paragraph is about."],
      paragraphPassage,
    ),
    q1(
      "e4b-par-05",
      "foundation",
      "Which is the best topic sentence for a paragraph about playing football?",
      mcq(
        [
          "The ball is round.",
          "I like ice cream.",
          "Our team practised hard for the match.",
          "Goals are scored at the end.",
        ],
        2,
      ),
      "Our team practised hard for the match.",
      ["It tells the main idea; the others are about other topics."],
    ),
    bq({
      key: "e4b-par-06",
      difficulty: "standard",
      prompt:
        "Write a topic sentence for a paragraph about 'our school garden'.",
      answer: text([
        "Our school garden is beautiful",
        "We have a school garden",
        "Our school garden has many vegetables",
        "The school garden feeds our school",
      ]),
      finalAnswer: "e.g. Our school garden grows vegetables for the school.",
      steps: [
        [
          "A topic sentence tells the main idea of the whole paragraph.",
          "It must be about the school garden only.",
          "B1",
        ],
        [
          "One clear sentence about the garden.",
          "It should be general enough for details to follow.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible topic sentence about the garden."],
    }),
    q1(
      "e4b-par-07",
      "standard",
      "Which sentence is a DETAIL sentence for a topic about 'the market'?",
      mcq(
        [
          "People sell vegetables and cloth at the market.",
          "I am going to school.",
          "The sun is very hot today.",
          "My dog is brown and small.",
        ],
        0,
      ),
      "People sell vegetables and cloth at the market.",
      ["It gives a fact that supports the market topic."],
    ),
    q1(
      "e4b-par-08",
      "standard",
      "Put the paragraph steps in order.",
      mcq(
        [
          "Plan, topic sentence, details, check.",
          "Check, details, topic sentence, plan.",
          "Details, plan, check, topic sentence.",
          "Topic sentence, check, plan, details.",
        ],
        0,
      ),
      "Plan, topic sentence, details, check.",
      ["Plan first, then write, then check at the end."],
      paragraphFlow,
    ),
    q1(
      "e4b-par-09",
      "standard",
      "Which group of sentences makes a good paragraph?",
      mcq(
        [
          "My dog is brown. Bananas are yellow. I like maths.",
          "Our river is wide. Fishermen catch fish there. Children swim on Saturdays.",
          "The bell rang. I have a red pen. Rain is wet.",
          "Cats meow. The moon is round. School starts early.",
        ],
        1,
      ),
      "Our river is wide. Fishermen catch fish there. Children swim on Saturdays.",
      ["All the sentences are about one topic: the river."],
    ),
    q1(
      "e4b-par-10",
      "standard",
      "What should you do AFTER writing your detail sentences?",
      mcq(
        [
          "Start a new topic immediately",
          "Check spelling and punctuation",
          "Throw the work away",
          "Add more topics",
        ],
        1,
      ),
      "Check spelling and punctuation",
      ["The checking step fixes mistakes at the end."],
      paragraphFlow,
    ),
    bq({
      key: "e4b-par-11",
      difficulty: "standard",
      prompt:
        "Write two detail sentences that could follow this topic sentence: 'Our class planted trees behind the school.'",
      answer: text([
        "We watered the trees every day",
        "The trees are now tall and green",
        "Our class planted trees behind the school",
        "We planted mango trees behind the school",
      ]),
      finalAnswer:
        "e.g. We watered the trees every day. The trees are now tall and green.",
      steps: [
        [
          "Detail sentences must support the topic about planting trees.",
          "They should give facts or examples about the trees.",
          "B1",
        ],
        [
          "Two sentences about the planted trees.",
          "Each detail must stay on the same topic.",
          "A1",
        ],
      ],
      notes: ["Accept any two sensible details about the trees."],
    }),
    q1(
      "e4b-par-12",
      "standard",
      "Which sentence does NOT belong in a paragraph about 'my best friend'?",
      mcq(
        [
          "She helps me with my homework.",
          "We play football together every evening.",
          "I ate rice and beans for lunch.",
          "She shares her books with me.",
        ],
        2,
      ),
      "I ate rice and beans for lunch.",
      ["Lunch is a different topic from the friend paragraph."],
    ),
    q1(
      "e4b-par-13",
      "advanced",
      "A student wrote: 'Our school has a big field. Bananas are a fruit.' What is the problem?",
      mcq(
        [
          "The sentences are too short",
          "The second sentence does not support the first topic",
          "There is no full stop",
          "The paragraph is perfect",
        ],
        1,
      ),
      "The second sentence does not support the first topic",
      ["Every detail sentence must stay on the same topic."],
    ),
    bq({
      key: "e4b-par-14",
      difficulty: "advanced",
      prompt:
        "Write a complete short paragraph (4 sentences) about 'my favourite day of the week'. Include a topic sentence and three detail sentences.",
      answer: text([
        "Saturday is my favourite day",
        "I play football on Saturday",
        "My family visits my grandmother",
        "I go to bed early on Saturday night",
      ]),
      finalAnswer:
        "e.g. Saturday is my favourite day. I play football with my friends. My family visits my grandmother. I go to bed early.",
      steps: [
        [
          "Start with a topic sentence about the favourite day.",
          "It must name the day and that it is favourite.",
          "M1",
        ],
        [
          "Add three detail sentences about that day.",
          "Details must support the topic sentence.",
          "M1",
        ],
        [
          "One complete paragraph with correct punctuation.",
          "Check capitals and full stops.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible paragraph about a favourite day."],
    }),
    q1(
      "e4b-par-15",
      "standard",
      "Why do we plan before writing a paragraph?",
      mcq(
        [
          "To make the paragraph longer",
          "To choose our ideas and keep the topic clear",
          "To avoid writing",
          "To use more difficult words",
        ],
        1,
      ),
      "To choose our ideas and keep the topic clear",
      ["Planning gives you key ideas before you write."],
      paragraphFlow,
    ),
    q1(
      "e4b-par-16",
      "foundation",
      "Which sentence could be a topic sentence?",
      mcq(
        [
          "The cat sat on the mat.",
          "I like blue pens.",
          "There are many birds in our school.",
          "Yesterday it rained.",
        ],
        2,
      ),
      "There are many birds in our school.",
      ["It is general enough for details about birds to follow."],
    ),
    q1(
      "e4b-par-17",
      "advanced",
      "Look at the paragraph. What do the last three sentences do?",
      mcq(
        [
          "They ask questions",
          "They give details that support the topic sentence",
          "They start a new topic",
          "They repeat the title",
        ],
        1,
      ),
      "They give details that support the topic sentence",
      ["Detail sentences explain and support the main idea."],
      paragraphPassage,
    ),
    q1(
      "e4b-par-18",
      "advanced",
      "Choose the BEST topic sentence for this group of details: 'It has white and brown fur. It gives us milk. It likes grass.'",
      mcq(
        [
          "Our village has many animals.",
          "Cows are useful farm animals.",
          "I saw a cow at the market.",
          "Grass is green.",
        ],
        1,
      ),
      "Cows are useful farm animals.",
      ["All three details are about cows; this sentence covers them all."],
    ),
    bq({
      key: "e4b-par-19",
      difficulty: "standard",
      prompt:
        "Write a topic sentence and ONE detail sentence for a paragraph about 'the rainy season'.",
      answer: text([
        "The rainy season is important for farmers",
        "The rains fill our rivers and dams",
        "The rainy season brings heavy rains",
        "We plant crops when the rains come",
      ]),
      finalAnswer:
        "e.g. The rainy season helps our farms grow. The rains fill our rivers and dams.",
      steps: [
        [
          "The topic sentence names the topic: the rainy season.",
          "It should state the main idea.",
          "B1",
        ],
        [
          "The detail sentence gives a fact about the rains.",
          "It must support the topic sentence.",
          "M1",
        ],
        [
          "Both sentences written clearly.",
          "Check capitals and punctuation.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible topic and detail sentences."],
    }),
    q1(
      "e4b-par-20",
      "foundation",
      "How many topics should ONE paragraph have?",
      mcq(["one", "two", "many", "none"], 0),
      "one",
      ["One paragraph, one topic."],
    ),
    q1(
      "e4b-par-21",
      "standard",
      "Which sentence is a detail that fits 'Our school library is quiet'?",
      mcq(
        [
          "Pupils read books and do their homework there.",
          "The football match was exciting.",
          "I ate too much ugali.",
          "The sun sets in the west.",
        ],
        0,
      ),
      "Pupils read books and do their homework there.",
      ["It describes what happens in the quiet library."],
    ),
    q1(
      "e4b-par-22",
      "advanced",
      "A paragraph has five sentences but they talk about two different topics. What should the writer do?",
      mcq(
        [
          "Add more sentences",
          "Make it into two paragraphs",
          "Delete the topic sentence",
          "Add pictures",
        ],
        1,
      ),
      "Make it into two paragraphs",
      ["Each paragraph should have only one topic."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english4ExpandB: StrandSeed = {
  slug: "expanded-skills",
  title: "Expanded Grammar and Writing Skills",
  subStrands: [
    {
      slug: "verbs-and-tenses",
      title: "Verbs and tenses",
      description:
        "Use irregular past tense verbs and talk about the future with will.",
      concepts: [irregularPast, futureTense],
    },
    {
      slug: "reading-and-paragraphs",
      title: "Reading and paragraph writing",
      description:
        "Tell facts from opinions, and build a paragraph around one topic sentence.",
      concepts: [factOpinion, paragraphWriting],
    },
  ],
};
