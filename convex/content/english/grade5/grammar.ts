import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  tenseSim,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 5 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs; words and sentences. */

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
            s("Apply the rule to each part of the sentence", reason, "M1"),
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

const quantityTable = (missing: boolean) =>
  table(
    ["Kind of noun", "Words that go with it", "Examples"],
    [
      [
        "Countable (can be counted)",
        "a, an, one, two, many, few, how many",
        "a mango, three books, many pupils",
      ],
      [
        "Uncountable (cannot be counted)",
        missing ? "?" : "some, much, little, how much",
        "water, rice, milk, advice, sugar",
      ],
      [
        "Both kinds",
        "some, a lot of, any",
        "some tea, some cups, a lot of maize",
      ],
    ],
    "Countable and uncountable nouns",
  );

const countDecision = (missing: boolean) =>
  net(
    "Countable or uncountable?",
    [
      ["start", "Look at the noun", 0.5, 0.02, "search"],
      [
        "d1",
        "Can you say one, two, three before it?",
        0.5,
        0.3,
        "search",
        "decision",
      ],
      [
        "countable",
        missing ? "?" : "Countable: use many and few",
        0.12,
        0.8,
        "check",
        "result",
      ],
      [
        "uncountable",
        "Uncountable: use much and little",
        0.88,
        0.8,
        "droplet",
        "result",
      ],
    ],
    [
      ["start", "d1"],
      ["d1", "countable", "Yes"],
      ["d1", "uncountable", "No"],
    ],
    [
      [
        "Look at the noun",
        "Take the noun in the sentence, for example 'orange' or 'milk'.",
        "search",
      ],
      [
        "Try counting",
        "We can say one orange, two oranges. We cannot say one milk, two milks.",
        "hand",
      ],
      [
        "Choose the word",
        "Use many or few with countable nouns. Use much or little with uncountable nouns.",
        "check",
      ],
    ],
    { aspect: 0.8, caption: "A quick test for any noun." },
  );

const possessiveTable = (missing: boolean) =>
  table(
    ["Person", "Before a noun", "Stands alone"],
    [
      ["I", "my book", "mine"],
      ["you", "your book", missing ? "?" : "yours"],
      ["he", "his book", "his"],
      ["she", "her book", "hers"],
      ["we", "our book", "ours"],
      ["they", "their book", "theirs"],
    ],
    "Words that show who owns something",
  );

const irregularTable = (missing: boolean) =>
  table(
    ["Today (base form)", "Yesterday (simple past)"],
    [
      ["go", "went"],
      ["eat", "ate"],
      ["see", "saw"],
      ["buy", "bought"],
      ["come", "came"],
      ["give", missing ? "?" : "gave"],
      ["take", "took"],
      ["write", "wrote"],
    ],
    "Irregular verbs",
  );

const futureTable = (missing: boolean) =>
  table(
    ["Way to talk about the future", "When we use it", "Example"],
    [
      [
        "will + base verb",
        "A promise, a quick decision or a prediction",
        "I will help you carry the bag.",
      ],
      [
        "am, is, are + going to + base verb",
        missing
          ? "?"
          : "A plan we have already made, or something we can see coming",
        "We are going to visit Mombasa.",
      ],
      [
        "will not (won't)",
        "A refusal or a negative promise",
        "He will not be late.",
      ],
    ],
    "Talking about the future",
  );

const comparisonTable = (missing: boolean) =>
  table(
    [
      "Describing word",
      "Comparing two (-er or more)",
      "Comparing three or more (-est or most)",
    ],
    [
      ["tall", "taller", "tallest"],
      ["big", "bigger", "biggest"],
      ["happy", "happier", "happiest"],
      ["beautiful", "more beautiful", missing ? "?" : "most beautiful"],
      ["good", "better", "best"],
      ["bad", "worse", "worst"],
    ],
    "Making comparisons",
  );

const joinerTable = (missing: boolean) =>
  table(
    ["Joining word", "What it shows", "Example"],
    [
      ["and", "adds another idea", "Otieno sings and Wanjiru dances."],
      ["but", "shows a difference", "I was tired but I finished my homework."],
      ["because", "gives a reason", "We stayed inside because it was raining."],
      [
        "so",
        missing ? "?" : "gives a result",
        "The road was flooded, so we took another way.",
      ],
    ],
    "Joining words",
  );

/* ------------------------------------------------------------------ */
/* 1. Countable and uncountable nouns                                 */
/* ------------------------------------------------------------------ */

const countable = makeConcept({
  slug: "e5-countable-uncountable",
  title: "Countable and uncountable nouns",
  summary:
    "Tell nouns you can count from nouns you cannot, and use many, much, few and little correctly.",
  lesson: {
    objectives: [
      "Tell countable nouns from uncountable nouns",
      "Use many and few with countable nouns",
      "Use much and little with uncountable nouns",
    ],
    explanation: [
      "Some nouns can be counted. We can say one mango, two mangoes and three mangoes. These are countable nouns. They have a singular and a plural form: book and books, child and children, pupil and pupils.",
      "Other nouns cannot be counted one by one. We do not say one water or two waters. Water, rice, milk, sugar, sand, flour and advice are uncountable nouns. They have no plural form. We measure them instead: a glass of water, a cup of rice, a bag of sugar.",
      "Use many and few with countable nouns: many pupils, few books. Use much and little with uncountable nouns: much water, little milk. To ask a question, say 'How many eggs?' for countable nouns and 'How much milk?' for uncountable ones. The words some and a lot of can go with both kinds.",
      "Mama Achieng went to the market. She bought five tomatoes, two onions and some rice. Tomatoes and onions are countable, so she counted them. Rice is uncountable, so she bought some. Use the chart to test any noun you meet.",
    ],
    keyFacts: [
      {
        title: "Countable nouns",
        statement: "Can be counted and have a plural: one egg, two eggs.",
      },
      {
        title: "Uncountable nouns",
        statement: "Cannot be counted and have no plural: water, rice, milk.",
      },
      {
        title: "Many and few",
        statement: "Use them with countable nouns: many cups, few chairs.",
      },
      {
        title: "Much and little",
        statement: "Use them with uncountable nouns: much sugar, little tea.",
      },
    ],
    workedExample: {
      problem: "Choose much or many: There is not ___ milk in the jug.",
      diagram: countDecision(false),
      steps: [
        "Ask: can we say one milk, two milks? No.",
        "So milk is uncountable.",
        "Uncountable nouns use much.",
      ],
      answer: "There is not much milk in the jug.",
    },
    commonMistakes: [
      "Adding s to uncountable nouns, for example 'rices' or 'advices'",
      "Saying 'many water' instead of 'much water'",
      "Saying 'much books' instead of 'many books'",
    ],
    realLifeLink:
      "At the shop or the kitchen you ask 'How many eggs?' and 'How much flour?' every day.",
    diagrams: [quantityTable(false), countDecision(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Countable noun",
      statement:
        "A countable noun names something we can count and it has a plural form.",
    },
    {
      kind: "convention",
      title: "Much and many",
      statement:
        "Use many with countable nouns and much with uncountable nouns.",
    },
  ],
  questions: [
    mc(
      "eng5-count-1",
      "foundation",
      "Which of these nouns is countable?",
      ["orange", "milk", "rice", "sugar"],
      0,
      "We can say one orange, two oranges.",
    ),
    mc(
      "eng5-count-2",
      "foundation",
      "Choose the correct word: How ___ water is in the bucket?",
      ["many", "few", "much", "two"],
      2,
      "Water is uncountable, so we use much.",
    ),
    mc(
      "eng5-count-3",
      "standard",
      "Which highlighted word in the story is uncountable?",
      ["tomatoes", "onions", "rice", "market"],
      2,
      "We cannot count rice one by one, so it is uncountable.",
      passage(
        "prose",
        [
          "Mama Achieng went to the market in Kisumu. She bought five tomatoes, two onions and some [rice].",
          "She did not buy much sugar because she had a little at home.",
        ],
        { title: "At the market" },
      ),
    ),
    mc(
      "eng5-count-4",
      "standard",
      "Use the table. Which words belong in the missing box?",
      [
        "some, much, little, how much",
        "a, an, one, two",
        "many, few, how many",
        "three, four, five",
      ],
      0,
      "Uncountable nouns go with some, much, little and how much.",
      quantityTable(true),
    ),
    mc(
      "eng5-count-5",
      "standard",
      "Choose the correct sentence.",
      [
        "There are few chairs in the hall.",
        "There are little chairs in the hall.",
        "There are much chairs in the hall.",
        "There is many chairs in the hall.",
      ],
      0,
      "Chairs are countable, so we use few with them.",
    ),
    mc(
      "eng5-count-6",
      "advanced",
      "Use the chart. Which sentence is correct?",
      [
        "Juma drank much juice and ate many mandazi.",
        "Juma drank many juice and ate much mandazi.",
        "Juma drank much juices and ate much mandazi.",
        "Juma drank many juice and ate many mandazi.",
      ],
      0,
      "Juice is uncountable (much) and mandazi can be counted (many).",
      countDecision(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Possessive pronouns and the apostrophe                          */
/* ------------------------------------------------------------------ */

const possessives = makeConcept({
  slug: "e5-possessives",
  title: "Possessive pronouns and the apostrophe",
  summary: "Show who owns something with my, mine, hers and the apostrophe s.",
  lesson: {
    objectives: [
      "Use my, your, his, her, our and their before a noun",
      "Use mine, yours, hers, ours and theirs on their own",
      "Show ownership with an apostrophe and s",
    ],
    explanation: [
      "We show who owns something with possessive words. Some go before a noun: my book, your bag, his cap, her shoes, our school, their teacher. Others stand alone and take the place of the noun: This book is mine. That bag is yours. The cap is his.",
      "The stand-alone words are mine, yours, his, hers, ours and theirs. Never write an apostrophe in them. We write ours and theirs, not our's or their's. Remember that its (belonging to it) is also written without an apostrophe.",
      "For a noun that owns something, add an apostrophe and s to one owner: Wanjiru's bag, the teacher's desk. If the owner is a plural noun ending in s, add only the apostrophe: the girls' dormitory, the boys' football. A plural noun that does not end in s takes an apostrophe and s: the children's playground.",
      "Do not confuse ownership with plurals. We write 'three dogs' for more than one dog, but 'the dog's tail' for the tail that belongs to the dog.",
    ],
    keyFacts: [
      { title: "Before a noun", statement: "my, your, his, her, our, their." },
      {
        title: "On their own",
        statement: "mine, yours, his, hers, ours, theirs (no apostrophe).",
      },
      {
        title: "One owner",
        statement: "Add apostrophe and s: Atieno's pencil.",
      },
      {
        title: "Plural owners ending in s",
        statement: "Add only an apostrophe: the pupils' books.",
      },
    ],
    workedExample: {
      problem: "Rewrite with an apostrophe: the bag that belongs to Kamau.",
      diagram: possessiveTable(false),
      steps: [
        "The owner is one person, Kamau.",
        "Add apostrophe and s to the owner's name.",
      ],
      answer: "Kamau's bag",
    },
    commonMistakes: [
      "Writing our's, their's or her's with an apostrophe",
      "Writing a plural with an apostrophe, for example 'three dog's'",
      "Writing it's for its when we mean belonging to it",
    ],
    realLifeLink:
      "You use these words when you label your exercise books and when you say, 'That pen is mine, but this one is yours.'",
    diagrams: [
      possessiveTable(false),
      sentenceSim(
        ["This", "bag", "is", "hers", "and", "that", "one", "is", "mine."],
        { hint: "The possessive pronoun stands alone after the verb is." },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "No apostrophe",
      statement:
        "Possessive pronouns such as ours and theirs never take an apostrophe.",
    },
    {
      kind: "convention",
      title: "Apostrophe of ownership",
      statement:
        "One owner takes apostrophe s; plural owners ending in s take an apostrophe only.",
    },
  ],
  questions: [
    mc(
      "eng5-poss-1",
      "foundation",
      "Choose the correct word: This pen belongs to me. It is ___.",
      ["my", "me", "mine", "I"],
      2,
      "A word that stands alone is mine.",
    ),
    mc(
      "eng5-poss-2",
      "foundation",
      "Which phrase shows ownership correctly?",
      ["Wanjiru's shoes", "Wanjirus shoes", "Wanjiru shoe's", "Wanjirus' shoe"],
      0,
      "One owner takes apostrophe s.",
    ),
    mc(
      "eng5-poss-3",
      "standard",
      "Use the table. Which word goes in the missing box?",
      ["yours", "your's", "you", "yourself"],
      0,
      "The word that stands alone for you is yours, with no apostrophe.",
      possessiveTable(true),
    ),
    tx(
      "eng5-poss-4",
      "standard",
      "Write the phrase with an apostrophe: the football that belongs to the boys (plural).",
      ["the boys' football", "The boys' football", "boys' football"],
      "the boys' football",
      "The owners are plural and end in s, so add only an apostrophe.",
    ),
    mc(
      "eng5-poss-5",
      "standard",
      "Which highlighted word in the dialogue is a possessive pronoun?",
      ["Your", "that", "brother", "mine"],
      3,
      "Mine stands alone and shows ownership. Your comes before a noun.",
      passage(
        "dialogue",
        [
          "Ali: Is this your water bottle, Neema?",
          "Neema: No, that one is not [mine]. Mine is blue.",
          "Ali: Then it must be Otieno's.",
        ],
        { title: "After games" },
      ),
    ),
    mc(
      "eng5-poss-6",
      "advanced",
      "Which sentence is written correctly?",
      [
        "The children's books are ours, not theirs.",
        "The childrens books are our's, not their's.",
        "The children's books are our's, not theirs.",
        "The childrens' books are ours, not their's.",
      ],
      0,
      "Children is a plural without s, so it takes apostrophe s; ours and theirs never take an apostrophe.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Simple past of irregular verbs                                  */
/* ------------------------------------------------------------------ */

const irregular = makeConcept({
  slug: "e5-irregular-past",
  title: "Simple past of irregular verbs",
  summary:
    "Use went, ate, saw, bought and other irregular verbs to talk about things that finished in the past.",
  lesson: {
    objectives: [
      "Say the simple past of common irregular verbs",
      "Use the simple past for finished actions",
      "Use did not with the base form to make negatives",
    ],
    explanation: [
      "The simple past tells about something that happened and finished, such as yesterday, last week or in 2024. Regular verbs add -ed: walk becomes walked. Irregular verbs change in other ways and do not take -ed.",
      "Learn these common irregular verbs: go - went, eat - ate, see - saw, buy - bought, come - came, give - gave, take - took, write - wrote, run - ran, drink - drank. We say 'I went to Nakuru', not 'I goed to Nakuru'.",
      "To make a negative sentence, use did not (didn't) and the base form of the verb: 'Baraka did not go to school.' Do not write 'did not went'. To ask a question, use did and the base form: 'Did you see the match?'",
      "Try the timeline below. Change the verb or the subject and watch the verb change. Notice that the form is the same for I, you, he, she, we and they in the simple past.",
    ],
    keyFacts: [
      {
        title: "Simple past",
        statement:
          "Shows a finished action: Mama bought three mangoes yesterday.",
      },
      {
        title: "Irregular verbs",
        statement: "Do not add -ed: go - went, see - saw, eat - ate.",
      },
      {
        title: "Negative",
        statement: "Use did not and the base form: did not eat.",
      },
      {
        title: "Question",
        statement: "Use did and the base form: Did you see it?",
      },
    ],
    workedExample: {
      problem: "Write the simple past: Yesterday, Juma (buy) a new football.",
      diagram: irregularTable(false),
      steps: [
        "The action is finished (yesterday), so use the simple past.",
        "Buy is irregular. Its simple past is bought.",
      ],
      answer: "Yesterday, Juma bought a new football.",
    },
    commonMistakes: [
      "Adding -ed to irregular verbs, for example 'goed' or 'eated'",
      "Using the past form after did, for example 'did not went'",
      "Mixing up came and come, or saw and seen",
    ],
    realLifeLink:
      "When you tell a friend what you did at the weekend or write in your news book, you use the simple past.",
    diagrams: [
      irregularTable(false),
      tenseSim(
        { base: "buy", past: "bought", participle: "bought" },
        "Mama",
        "simplePast",
        { rest: "three mangoes" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Irregular verbs",
      statement:
        "Irregular verbs have their own simple past forms that must be learnt.",
    },
    {
      kind: "principle",
      title: "Did + base form",
      statement: "After did and did not, the main verb stays in the base form.",
    },
  ],
  questions: [
    mc(
      "eng5-past-1",
      "foundation",
      "What is the simple past of go?",
      ["goed", "gone", "went", "going"],
      2,
      "Go is irregular. Its simple past is went.",
    ),
    mc(
      "eng5-past-2",
      "foundation",
      "Choose the correct sentence.",
      [
        "We ate ugali yesterday.",
        "We eated ugali yesterday.",
        "We eaten ugali yesterday.",
        "We eat ugali yesterday.",
      ],
      0,
      "The simple past of eat is ate.",
    ),
    tx(
      "eng5-past-3",
      "standard",
      "The timeline shows a finished action. Write the missing verb: Mama ___ three mangoes yesterday.",
      ["bought", "Bought"],
      "bought",
      "Buy is irregular. Its simple past is bought.",
      tenseSim(
        { base: "buy", past: "bought", participle: "bought" },
        "Mama",
        "simplePast",
        {
          rest: "three mangoes yesterday",
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    tx(
      "eng5-past-4",
      "standard",
      "Use the table. Write the missing simple past of give.",
      ["gave", "Gave"],
      "gave",
      "The simple past of give is gave.",
      irregularTable(true),
    ),
    mc(
      "eng5-past-5",
      "standard",
      "Which highlighted verb in the story is NOT written correctly?",
      ["goed", "saw", "came", "took"],
      0,
      "Go is irregular. The correct past form is went, not goed.",
      passage(
        "prose",
        [
          "Last Saturday, Baraka [goed] to the river with his cousins. They [saw] a big crocodile on the bank.",
          "His uncle [came] quickly and [took] them home.",
        ],
        { title: "Saturday at the river" },
      ),
    ),
    mc(
      "eng5-past-6",
      "advanced",
      "Which sentence is correct?",
      [
        "Did Atieno see the doctor, and did she take the medicine?",
        "Did Atieno saw the doctor, and did she took the medicine?",
        "Did Atieno see the doctor, and did she took the medicine?",
        "Atieno did not saw the doctor.",
      ],
      0,
      "After did, the verb stays in the base form: see and take.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. The future with will and going to                               */
/* ------------------------------------------------------------------ */

const future = makeConcept({
  slug: "e5-future",
  title: "The future with will and going to",
  summary: "Talk about what will happen using will and going to.",
  lesson: {
    objectives: [
      "Use will plus the base verb to talk about the future",
      "Use am, is or are going to for plans",
      "Make negative future sentences with will not",
    ],
    explanation: [
      "We talk about the future with will and the base form of the verb. 'I will visit my grandmother tomorrow.' 'It will rain tonight.' The form of will does not change for any subject: I will, you will, she will, they will.",
      "We also use am, is or are going to plus the base verb. This is common for plans we have already made, or for something we can see is about to happen: 'We are going to visit Mombasa in December.' 'Look at those dark clouds! It is going to rain.'",
      "Use will for promises and quick decisions: 'I will carry that bag for you.' To make a negative, add not: 'He will not come' or 'He won't come'. With going to, add not after am, is or are: 'She is not going to travel.'",
      "Time words help us to know the sentence is about the future: tomorrow, next week, next month, soon, tonight, in 2030.",
    ],
    keyFacts: [
      { title: "Will", statement: "will + base verb: I will help." },
      {
        title: "Going to",
        statement:
          "am, is or are + going to + base verb: We are going to play.",
      },
      { title: "Negative", statement: "will not (won't), or is not going to." },
      {
        title: "Time words",
        statement: "tomorrow, next week and soon point to the future.",
      },
    ],
    workedExample: {
      problem:
        "Write about the future with will: Otieno (visit) his aunt next week.",
      diagram: futureTable(false),
      steps: [
        "Next week is in the future.",
        "Use will and the base form of the verb: will visit.",
      ],
      answer: "Otieno will visit his aunt next week.",
    },
    commonMistakes: [
      "Adding s to the verb after will: 'She will goes'",
      "Forgetting am, is or are before going to: 'We going to play'",
      "Using will with the past form: 'He will went'",
    ],
    realLifeLink:
      "You use the future when you make plans with friends: 'We are going to play football after school, and I will bring the ball.'",
    diagrams: [
      futureTable(false),
      tenseSim(
        { base: "visit", past: "visited", participle: "visited" },
        "Otieno",
        "simpleFuture",
        { rest: "his aunt next week" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Will",
      statement:
        "Will is followed by the base form of the verb for every subject.",
    },
    {
      kind: "convention",
      title: "Going to",
      statement: "Going to is used with am, is or are to show plans.",
    },
  ],
  questions: [
    mc(
      "eng5-fut-1",
      "foundation",
      "Choose the correct sentence.",
      [
        "I will go to school tomorrow.",
        "I will went to school tomorrow.",
        "I will goes to school tomorrow.",
        "I will going to school tomorrow.",
      ],
      0,
      "After will, use the base form go.",
    ),
    mc(
      "eng5-fut-2",
      "foundation",
      "Choose the correct word: We ___ going to visit Nakuru in April.",
      ["is", "will", "was", "are"],
      3,
      "We takes are before going to.",
    ),
    tx(
      "eng5-fut-3",
      "standard",
      "The timeline shows the future. Write the verb phrase that is missing: Otieno ___ his aunt next week.",
      ["will visit", "Will visit"],
      "will visit",
      "The simple future is will plus the base form visit.",
      tenseSim(
        { base: "visit", past: "visited", participle: "visited" },
        "Otieno",
        "simpleFuture",
        { rest: "his aunt next week", interactive: false, hideResult: true },
      ),
    ),
    mc(
      "eng5-fut-4",
      "standard",
      "Use the table. What goes in the missing box for going to?",
      [
        "A plan we have already made",
        "A finished action",
        "A habit",
        "A question",
      ],
      0,
      "We use going to for plans and things we can see coming.",
      futureTable(true),
    ),
    mc(
      "eng5-fut-5",
      "standard",
      "Which highlighted words in the dialogue show a plan?",
      ["are going to play", "will bring", "Let us", "after school"],
      0,
      "Are going to play shows a plan that has already been made.",
      passage(
        "dialogue",
        [
          "Mwajuma: What will you do after school?",
          "Ali: We [are going to play] football on the field.",
          "Mwajuma: I [will bring] the ball from the store.",
        ],
        { title: "Plans for the afternoon" },
      ),
    ),
    mc(
      "eng5-fut-6",
      "advanced",
      "Which sentence is correct?",
      [
        "Look at the clouds! It is going to rain, so we will not play outside.",
        "Look at the clouds! It going to rain, so we will not played outside.",
        "Look at the clouds! It is going to rains, so we will not play outside.",
        "Look at the clouds! It is go to rain, so we will not plays outside.",
      ],
      0,
      "Is going to plus the base verb rain, and will not plus the base verb play, are both correct.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Comparatives and superlatives                                   */
/* ------------------------------------------------------------------ */

const comparatives = makeConcept({
  slug: "e5-comparatives",
  title: "Comparing with -er, -est, more and most",
  summary:
    "Compare people and things using taller, tallest, more beautiful and most beautiful.",
  lesson: {
    objectives: [
      "Add -er and -est to short describing words",
      "Use more and most with long describing words",
      "Use the irregular forms better, best, worse and worst",
    ],
    explanation: [
      "We compare two things with a comparative form. Mary is taller than Neema. For short words we add -er and use the word than. To compare three or more things, we use the superlative form with -est and the word the: Mary is the tallest girl in the class.",
      "Some short words change a little. If the word ends in a consonant after one vowel, double the last letter: big, bigger, biggest. If it ends in y, change y to i: happy, happier, happiest. If it ends in e, add only r or st: nice, nicer, nicest.",
      "Long describing words with two or more syllables do not take -er and -est. We use more and most: beautiful, more beautiful, most beautiful. We say 'more careful', not 'carefuller'.",
      "Some words are irregular: good, better, best and bad, worse, worst. We say 'This mango is better than that one', not 'gooder'. Never use more and -er together: not 'more taller'.",
    ],
    keyFacts: [
      {
        title: "Two things",
        statement: "Use -er or more with than: taller than.",
      },
      {
        title: "Three or more",
        statement: "Use the -est or the most: the tallest.",
      },
      {
        title: "Long words",
        statement: "Use more and most: more careful, most careful.",
      },
      {
        title: "Irregular",
        statement: "good, better, best; bad, worse, worst.",
      },
    ],
    workedExample: {
      problem: "Complete: Kamau is ___ than Juma. (tall)",
      diagram: comparisonTable(false),
      steps: [
        "We compare two boys, so use the comparative.",
        "Tall is a short word, so add -er.",
      ],
      answer: "Kamau is taller than Juma.",
    },
    commonMistakes: [
      "Using more and -er together: 'more taller'",
      "Saying 'gooder' or 'badder' instead of better and worse",
      "Forgetting to change y to i: 'happyer'",
    ],
    realLifeLink:
      "In sports, shopping and school, we compare all the time: 'This is the fastest runner' and 'That book is more interesting than mine.'",
    diagrams: [
      comparisonTable(false),
      img(
        LANG_IMG.savanna,
        "A wide Kenyan savanna with tall and short animals",
        "Which animal is the tallest?",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Comparative",
      statement:
        "To compare two things, add -er or use more, followed by than.",
    },
    {
      kind: "convention",
      title: "Superlative",
      statement:
        "To compare three or more things, add -est or use most, with the.",
    },
  ],
  questions: [
    mc(
      "eng5-comp-1",
      "foundation",
      "Choose the correct word: Neema is ___ than Atieno.",
      ["taller", "tallest", "more tall", "tall"],
      0,
      "We compare two girls, so we use taller.",
    ),
    mc(
      "eng5-comp-2",
      "foundation",
      "What is the comparative of good?",
      ["gooder", "best", "more good", "better"],
      3,
      "Good is irregular: good, better, best.",
    ),
    tx(
      "eng5-comp-3",
      "standard",
      "Write the superlative of big (the ___ boy).",
      ["biggest", "Biggest"],
      "biggest",
      "Double the g and add -est: biggest.",
    ),
    mc(
      "eng5-comp-4",
      "standard",
      "Use the table. What goes in the missing box?",
      ["most beautiful", "beautifulest", "more beautiful", "most beautifuller"],
      0,
      "Beautiful is a long word, so the superlative is most beautiful.",
      comparisonTable(true),
    ),
    mc(
      "eng5-comp-5",
      "standard",
      "Look at the picture. Which sentence is correct for comparing the animals?",
      [
        "The giraffe is taller than the zebra.",
        "The giraffe is more taller than the zebra.",
        "The giraffe is tallest than the zebra.",
        "The giraffe is tall than the zebra.",
      ],
      0,
      "Two animals are compared, so tall becomes taller and is followed by than.",
      img(
        LANG_IMG.savanna,
        "A wide Kenyan savanna with tall and short animals",
      ),
    ),
    mc(
      "eng5-comp-6",
      "advanced",
      "Which sentence is correct?",
      [
        "This is the most interesting book, and it is better than the last one.",
        "This is the interestingest book, and it is gooder than the last one.",
        "This is the most interesting book, and it is more better than the last one.",
        "This is the more interesting book, and it is best than the last one.",
      ],
      0,
      "Interesting is a long word so we use most; good becomes better.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Joining sentences                                               */
/* ------------------------------------------------------------------ */

const joining = makeConcept({
  slug: "e5-and-but-because",
  title: "Joining sentences with and, but, because and so",
  summary:
    "Join short sentences into longer ones using and, but, because and so.",
  lesson: {
    objectives: [
      "Join two ideas with and, but, because and so",
      "Choose the joining word that fits the meaning",
      "Use a comma before but and so",
    ],
    explanation: [
      "Joining words help us to make longer, smoother sentences. Instead of 'It was raining. We stayed inside', we can write 'We stayed inside because it was raining.' This is clearer and easier to read.",
      "And adds another idea of the same kind: 'Otieno sings and Wanjiru dances.' But shows a difference: 'I was tired, but I finished my homework.' Because gives a reason: 'She was late because the matatu broke down.' So gives a result: 'The road was flooded, so we took another way.'",
      "Because and so work in opposite ways. Because comes before the reason. So comes before the result. 'He was hungry, so he ate.' 'He ate because he was hungry.' Do not use both in the same sentence.",
      "Put a comma before but and so when they join two full sentences. A sentence should not begin with because unless it has a main part too: 'Because it was raining, we stayed inside.'",
    ],
    keyFacts: [
      {
        title: "And",
        statement: "Adds another idea: I like mangoes and bananas.",
      },
      {
        title: "But",
        statement: "Shows a difference: She is small, but she is strong.",
      },
      {
        title: "Because",
        statement: "Gives the reason: We clapped because he won.",
      },
      { title: "So", statement: "Gives the result: He won, so we clapped." },
    ],
    workedExample: {
      problem:
        "Join with the best word: The river was full. We could not cross.",
      diagram: joinerTable(false),
      steps: [
        "The second sentence is the result of the first.",
        "A joining word for a result is so.",
      ],
      answer: "The river was full, so we could not cross.",
    },
    commonMistakes: [
      "Using because and so together: 'Because it rained, so we stayed'",
      "Using and when the ideas are opposites",
      "Writing 'Because it was late.' as a full sentence on its own",
    ],
    realLifeLink:
      "When you explain why you were late or tell what happened on the way to school, you join your ideas with these words.",
    diagrams: [
      joinerTable(false),
      sentenceSim(
        ["We", "stayed", "inside", "because", "it", "was", "raining."],
        { hint: "The reason comes after because." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Conjunction",
      statement: "A joining word, or conjunction, links words or sentences.",
    },
    {
      kind: "convention",
      title: "Because and so",
      statement: "Because introduces a reason; so introduces a result.",
    },
  ],
  questions: [
    mc(
      "eng5-join-1",
      "foundation",
      "Choose the correct word: I like tea ___ coffee.",
      ["and", "but", "because", "so"],
      0,
      "The two ideas are added together, so use and.",
    ),
    mc(
      "eng5-join-2",
      "foundation",
      "Choose the correct word: He was ill, ___ he did not go to school.",
      ["because", "and", "so", "but"],
      2,
      "Not going to school is the result of being ill, so use so.",
    ),
    mc(
      "eng5-join-3",
      "standard",
      "Use the table. What does 'so' show?",
      [
        "gives a result",
        "gives a reason",
        "adds an idea",
        "shows a difference",
      ],
      0,
      "So shows what happened as a result.",
      joinerTable(true),
    ),
    mc(
      "eng5-join-4",
      "standard",
      "Which highlighted word in the story gives a reason?",
      ["and", "but", "because", "so"],
      2,
      "Because tells us why Neema was late.",
      passage(
        "prose",
        [
          "Neema was late for school [because] the matatu broke down. She ran fast [but] the gate was already closed.",
          "The teacher listened [and] let her in.",
        ],
        { title: "A late morning" },
      ),
    ),
    mc(
      "eng5-join-5",
      "standard",
      "Choose the best joining word: Wanjiru is small, ___ she is very strong.",
      ["but", "because", "so", "and"],
      0,
      "The ideas are in contrast, so use but.",
    ),
    mc(
      "eng5-join-6",
      "advanced",
      "Which sentence is joined correctly?",
      [
        "The road was flooded, so we took another way, but we arrived late.",
        "Because the road was flooded, so we took another way.",
        "The road was flooded because so we took another way.",
        "The road was flooded, but we took another way because so.",
      ],
      0,
      "The first sentence uses so for the result and but for the contrast, and never uses because and so together.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar5: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description:
        "Countable and uncountable nouns; possessive pronouns and the apostrophe.",
      concepts: [countable, possessives],
    },
    {
      slug: "verbs",
      title: "Verbs",
      description:
        "The simple past of irregular verbs; the future with will and going to.",
      concepts: [irregular, future],
    },
    {
      slug: "words-and-sentences",
      title: "Words and sentences",
      description:
        "Comparing with -er, -est, more and most; joining sentences.",
      concepts: [comparatives, joining],
    },
  ],
};
