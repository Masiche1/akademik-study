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

/* KICD Grade 4 English — expansion strand A.
 * Covers NEW topics not in grammar.ts, reading.ts, writing.ts or
 * listening_speaking.ts: conjunctions (and, but, or, so), adverbs and
 * comparing adjectives, possessive nouns, and the four types of
 * sentences. Question keys are prefixed "e4a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const conjPassage = passage(
  "prose",
  [
    "Otieno woke up early, [so] he had time to finish his homework.",
    "He wanted to play football, [but] first he had to wash the dishes.",
    "Mama asked, 'Do you want tea [or] juice with your breakfast?'",
    "Otieno chose tea, [and] he drank it while reading his storybook.",
  ],
  { title: "Otieno's Morning", caption: "Sentences joined with conjunctions" },
);

const advPassage = passage(
  "prose",
  [
    "Wanjiru runs [quickly] to school every morning.",
    "The tall boy jumped [higher] than the short boy.",
    "This mango is the [sweetest] of all the mangoes we tasted.",
    "Kamau is [taller] than his brother Otieno.",
  ],
  { title: "Comparing at School", caption: "Adverbs and comparing words" },
);

const sentenceTypesTable = table(
  ["Type", "What it does", "Example", "End mark"],
  [
    ["Statement", "Tells something", "The bell has rung.", "."],
    ["Question", "Asks something", "What time is it?", "?"],
    ["Command", "Tells someone to do something", "Open your books.", "."],
    ["Exclamation", "Shows strong feeling", "What a goal!", "!"],
  ],
  "The four types of sentences",
);

const possessiveTable = table(
  ["Noun", "Belongs to", "How we write it"],
  [
    ["Amina", "one person", "Amina's book"],
    ["the boys", "more than one, ends in s", "the boys' ball"],
    ["my mother", "one person", "my mother's shop"],
    ["the girls", "more than one, ends in s", "the girls' classroom"],
  ],
  "Showing who something belongs to",
);

const conjTable = table(
  ["Conjunction", "Meaning", "Example"],
  [
    ["and", "Joins two things that go together", "We ate rice and beans."],
    ["but", "Joins an opposite idea", "It rained, but we played."],
    ["or", "Gives a choice", "Tea or juice?"],
    ["so", "Shows a result", "I was late, so I ran."],
  ],
  "Common conjunctions",
);

const cmpTable = table(
  ["Adjective", "Comparing two", "Best of all"],
  [
    ["tall", "taller", "tallest"],
    ["big", "bigger", "biggest"],
    ["happy", "happier", "happiest"],
    ["beautiful", "more beautiful", "most beautiful"],
  ],
  "Comparing adjectives",
);

const advTable = table(
  ["Adjective", "Adverb", "Example"],
  [
    ["quick", "quickly", "She ran quickly."],
    ["slow", "slowly", "The snail moved slowly."],
    ["careful", "carefully", "He walked carefully."],
    ["happy", "happily", "The children sang happily."],
  ],
  "Adjectives and adverbs",
);

/* ------------------------------------------------------------------ */
/* 1. Conjunctions: and, but, or, so                                  */
/* ------------------------------------------------------------------ */

const conjunctions = makeConcept({
  slug: "e4a-conjunctions",
  title: "Conjunctions: and, but, or and so",
  summary: "Join two ideas into one smooth sentence with and, but, or and so.",
  lesson: {
    objectives: [
      "Say what a conjunction does",
      "Use and to join two ideas",
      "Use but for opposites, or for choices and so for results",
    ],
    explanation: [
      "A conjunction is a joining word. It connects two words or two ideas into one sentence. 'We ate rice and beans.' 'And' tells us that two things go together.",
      "'But' joins two ideas that do not match. One idea is opposite to the other: 'It was raining, but we went out to play.' 'Or' gives a choice: 'Would you like tea or juice?' 'So' shows a result: 'I was late, so I ran to school.'",
      "When you join two short sentences, keep them short and clear. 'I finished my homework. I watched television.' becomes 'I finished my homework, so I watched television.'",
      "Be careful with the meaning. 'And' adds an idea. 'But' shows a contrast. 'Or' offers a choice. 'So' shows what happened because of something.",
    ],
    keyFacts: [
      {
        title: "Conjunction",
        statement: "A joining word that connects two ideas.",
      },
      {
        title: "And",
        statement: "Joins two ideas that go together: rice and beans.",
      },
      {
        title: "But",
        statement: "Joins opposite ideas: tired, but happy.",
      },
      {
        title: "Or and so",
        statement: "Or gives a choice; so shows a result.",
      },
    ],
    workedExample: {
      problem: "Choose the best conjunction: I was hungry, ___ I ate my lunch.",
      diagram: conjTable,
      steps: [
        "Eating lunch is the result of being hungry.",
        "'So' shows a result.",
      ],
      answer: "so",
    },
    commonMistakes: [
      "Using and where the meaning needs but: 'It was cold and we went swimming'",
      "Using so for a choice: 'Tea so juice?'",
      "Joining two full sentences with no conjunction at all",
    ],
    realLifeLink:
      "When you tell a friend what happened, conjunctions help: 'I woke up late, so I missed the bus, but I still reached school on time.'",
    diagrams: [
      conjTable,
      sentenceSim(["I", "was", "hungry,", "so", "I", "ate", "lunch."]),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Conjunction",
      statement: "A conjunction joins words, phrases or sentences.",
    },
  ],
  questions: [
    q1(
      "e4a-conj-01",
      "foundation",
      "What is a conjunction?",
      mcq(
        [
          "A describing word",
          "A joining word",
          "A naming word",
          "An action word",
        ],
        1,
      ),
      "A joining word",
      ["A conjunction joins two words or ideas.", "Recall the definition."],
    ),
    q1(
      "e4a-conj-02",
      "foundation",
      "Choose the correct word: Achieng likes tea ___ ugali.",
      mcq(["but", "or", "and", "so"], 2),
      "and",
      ["Tea and ugali go together, so we use and."],
    ),
    q1(
      "e4a-conj-03",
      "foundation",
      "It was raining, ___ we went out to play.",
      mcq(["but", "and", "or", "so"], 0),
      "but",
      ["Playing in the rain is the opposite of what we expect, so but."],
    ),
    q1(
      "e4a-conj-04",
      "foundation",
      "Put the tiles in order to make a correct sentence.",
      mcq(
        [
          "I was hungry, so I ate lunch.",
          "I was hungry, or I ate lunch.",
          "I was hungry, but I did not eat.",
          "I was hungry, and I was not hungry.",
        ],
        0,
      ),
      "I was hungry, so I ate lunch.",
      ["Eating lunch is the result of being hungry: so."],
      sentenceSim(["I", "was", "hungry,", "so", "I", "ate", "lunch."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e4a-conj-05",
      "standard",
      "Would you like tea ___ juice with your breakfast?",
      mcq(["and", "but", "so", "or"], 3),
      "or",
      ["We are offering a choice between tea and juice: or."],
    ),
    q1(
      "e4a-conj-06",
      "standard",
      "Choose the correct word: The match was cancelled, ___ we stayed home.",
      mcq(["but", "so", "and", "or"], 1),
      "so",
      ["Staying home is the result of the match being cancelled: so."],
    ),
    bq({
      key: "e4a-conj-07",
      difficulty: "standard",
      prompt:
        "Join the two sentences with 'and': 'I like reading. I like writing.' Write the new sentence.",
      answer: text([
        "I like reading and writing",
        "I like reading and I like writing",
        "I like reading and writing.",
      ]),
      finalAnswer: "I like reading and writing.",
      steps: [
        [
          "The two ideas are the same kind and go together.",
          "'And' joins two matching ideas.",
          "B1",
        ],
        ["I like reading and writing.", "One sentence joined by and.", "A1"],
      ],
    }),
    q1(
      "e4a-conj-08",
      "standard",
      "Look at the passage. Which highlighted word joins two ideas?",
      mcq(["so", "Otieno", "early", "homework"], 0),
      "so",
      ["So is the joining word in the first sentence."],
      conjPassage,
    ),
    q1(
      "e4a-conj-09",
      "standard",
      "Which sentence uses a conjunction correctly?",
      mcq(
        [
          "I was tired, or I finished my work.",
          "I was tired, so I finished my work.",
          "I was tired, and I finished my work early.",
          "I was tired, but I was tired.",
        ],
        2,
      ),
      "I was tired, and I finished my work early.",
      [
        "And joins two true ideas that go together. The other options give the wrong meaning.",
      ],
    ),
    bq({
      key: "e4a-conj-10",
      difficulty: "standard",
      prompt:
        "Join the two sentences with 'but': 'It was hot. We wore our sweaters.' Write the new sentence.",
      answer: text([
        "It was hot but we wore our sweaters",
        "It was hot, but we wore our sweaters",
        "It was hot but we wore our sweaters.",
      ]),
      finalAnswer: "It was hot, but we wore our sweaters.",
      steps: [
        [
          "Wearing sweaters in hot weather is the opposite of what we expect.",
          "'But' joins opposite ideas.",
          "B1",
        ],
        [
          "It was hot, but we wore our sweaters.",
          "One sentence joined by but.",
          "A1",
        ],
      ],
    }),
    q1(
      "e4a-conj-11",
      "standard",
      "I looked in my bag ___ I could not find my pencil.",
      mcq(["so", "and", "but", "or"], 2),
      "but",
      ["Not finding the pencil is the opposite of looking for it: but."],
    ),
    q1(
      "e4a-conj-12",
      "standard",
      "Choose the word that best completes: The gate was locked, ___ we waited outside.",
      mcq(["so", "but", "or", "and"], 0),
      "so",
      ["Waiting outside is the result of the locked gate: so."],
    ),
    q1(
      "e4a-conj-13",
      "advanced",
      "Which sentence joins its ideas with TWO different conjunctions correctly?",
      mcq(
        [
          "I was tired, but I ran fast, so I won the race.",
          "I was tired, and I ran fast, and I won the race, but I slept early.",
          "I was tired or I ran fast, so I won the race.",
          "I was tired, so I ran fast, but I won the race, or I slept.",
        ],
        0,
      ),
      "I was tired, but I ran fast, so I won the race.",
      [
        "But shows the contrast between tired and running; so shows the result: winning.",
      ],
    ),
    bq({
      key: "e4a-conj-14",
      difficulty: "advanced",
      prompt:
        "Join these three sentences with 'and', 'but' and 'so': 'I woke up late. I missed the bus. I ran to school.'",
      answer: text([
        "I woke up late, so I missed the bus, but I ran to school",
        "I woke up late, so I missed the bus, but I ran to school.",
        "I woke up late so I missed the bus but I ran to school",
      ]),
      finalAnswer: "I woke up late, so I missed the bus, but I ran to school.",
      steps: [
        [
          "Missing the bus is the result of waking late: use so.",
          "Choose the right meaning for each join.",
          "M1",
        ],
        [
          "Running to school is the opposite of being late and missing the bus: use but.",
          "Choose the right meaning for each join.",
          "M1",
        ],
        [
          "I woke up late, so I missed the bus, but I ran to school.",
          "One smooth sentence with all three conjunctions.",
          "A1",
        ],
      ],
      notes: ["Accept any order that keeps the meanings correct."],
    }),
    q1(
      "e4a-conj-15",
      "advanced",
      "Look at the passage. In 'Mama asked if Otieno wanted tea or juice', what does 'or' tell us?",
      mcq(
        [
          "Mama gave Otieno both tea and juice",
          "Mama offered Otieno a choice",
          "Otieno had tea because he liked juice",
          "Mama did not want tea",
        ],
        1,
      ),
      "Mama offered Otieno a choice",
      ["Or presents a choice between tea and juice."],
      conjPassage,
    ),
    q1(
      "e4a-conj-16",
      "advanced",
      "She was very tired, ___ she kept working until it was done.",
      mcq(["and", "but", "or", "so"], 1),
      "but",
      ["Keeping working is the opposite of being too tired: but."],
    ),
    bq({
      key: "e4a-conj-17",
      difficulty: "advanced",
      prompt:
        "Write the conjunctions in this sentence: 'We wanted to go to the river, but the rain started, so we stayed home.'",
      answer: text(["but so", "but, so", "but and so"]),
      finalAnswer: "but and so",
      steps: [
        [
          "Find the words that join the ideas.",
          "Conjunctions join sentences or ideas.",
          "M1",
        ],
        ["but and so", "The two conjunctions are but and so.", "A1"],
      ],
    }),
    q1(
      "e4a-conj-18",
      "foundation",
      "Which word is a conjunction?",
      mcq(["quickly", "under", "slowly", "but"], 3),
      "but",
      [
        "But joins ideas. Quickly and slowly are adverbs and under is a preposition.",
      ],
    ),
    q1(
      "e4a-conj-19",
      "foundation",
      "We can play inside ___ outside.",
      mcq(["and", "or", "but", "so"], 1),
      "or",
      ["Inside and outside are two choices: or."],
    ),
    q1(
      "e4a-conj-20",
      "foundation",
      "The bell rang, ___ everyone ran to class.",
      mcq(["and", "but", "so", "or"], 2),
      "so",
      ["Running to class is the result of the bell ringing: so."],
    ),
    q1(
      "e4a-conj-21",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "Faith is kind, and she helps everyone.",
          "Faith is kind, or she helps everyone.",
          "Faith is kind, but she is kind.",
          "Faith is kind, so she is kind.",
        ],
        0,
      ),
      "Faith is kind, and she helps everyone.",
      ["And joins two true, matching ideas about Faith."],
    ),
    q1(
      "e4a-conj-22",
      "standard",
      "Do you want rice ___ chapati for lunch?",
      mcq(["but", "so", "or", "and"], 2),
      "or",
      ["Rice and chapati are two choices: or."],
    ),
    q1(
      "e4a-conj-23",
      "standard",
      "Look at the tiles. Which sentence uses 'but' correctly?",
      mcq(
        [
          "I like maths, but I like English.",
          "I like maths, but I do not like science.",
          "I like maths, but maths is fun.",
          "I like maths, but and English.",
        ],
        1,
      ),
      "I like maths, but I do not like science.",
      ["But shows an opposite idea: liking maths but not science."],
      sentenceSim([
        "I",
        "like",
        "maths,",
        "but",
        "I",
        "do",
        "not",
        "like",
        "science.",
      ]),
    ),
    q1(
      "e4a-conj-24",
      "standard",
      "It was my birthday, ___ my friends brought me a cake.",
      mcq(["and", "or", "but", "so"], 0),
      "and",
      ["The cake is a second true event, not a result or opposite: and."],
    ),
    q1(
      "e4a-conj-25",
      "advanced",
      "Read the passage. Why did Otieno choose tea and not juice?",
      mcq(
        [
          "Mama told him to choose tea",
          "The passage does not say why",
          "Juice was finished",
          "He does not like juice at all",
        ],
        1,
      ),
      "The passage does not say why",
      ["The passage says he chose tea but does not give a reason."],
      conjPassage,
    ),
    bq({
      key: "e4a-conj-26",
      difficulty: "standard",
      prompt:
        "Write one sentence that uses 'or' to give a choice about what to eat for lunch.",
      answer: text([
        "Should we eat rice or ugali for lunch",
        "Should we eat rice or ugali for lunch?",
        "We can eat rice or ugali",
      ]),
      finalAnswer: "e.g. Should we eat rice or ugali for lunch?",
      steps: [
        [
          "'Or' must join two things that are choices.",
          "A choice needs two different options.",
          "B1",
        ],
        [
          "A sentence like 'Should we eat rice or ugali for lunch?'",
          "One clear sentence with or.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible choice sentence with 'or'."],
    }),
    q1(
      "e4a-conj-27",
      "foundation",
      "The sun was hot, ___ we sat under a tree.",
      mcq(["so", "or", "but", "and"], 0),
      "so",
      ["Sitting under the tree is the result of the hot sun: so."],
    ),
    q1(
      "e4a-conj-28",
      "standard",
      "Which pair of sentences joined with 'but' shows a clear contrast?",
      mcq(
        [
          "She was tired, but she kept working.",
          "She was tired, but she was tired too.",
          "She was tired, but she slept well.",
          "She was tired, but she liked maths.",
        ],
        0,
      ),
      "She was tired, but she kept working.",
      [
        "Keeping working is opposite to being tired, so but shows the contrast.",
      ],
    ),
    q1(
      "e4a-conj-29",
      "advanced",
      "Choose the sentence where ALL the conjunctions are used correctly.",
      mcq(
        [
          "I was late, so I ran, and I caught the bus, or I missed it.",
          "I was late, but I ran, so I caught the bus, and I was happy.",
          "I was late or I ran, but I caught the bus, so I was late again.",
          "I was late, and I ran, or I caught the bus, but I was happy.",
        ],
        1,
      ),
      "I was late, but I ran, so I caught the bus, and I was happy.",
      [
        "Each conjunction shows the right meaning: contrast, result and addition.",
      ],
    ),
    q1(
      "e4a-conj-30",
      "foundation",
      "Mama bought a pen ___ a ruler for school.",
      mcq(["or", "so", "and", "but"], 2),
      "and",
      ["A pen and a ruler are bought together: and."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Adverbs and comparing adjectives                                */
/* ------------------------------------------------------------------ */

const adverbsComparison = makeConcept({
  slug: "e4a-adverbs-comparison",
  title: "Adverbs and comparing adjectives",
  summary:
    "Describe how an action is done with adverbs, and compare things with -er and -est or more and most.",
  lesson: {
    objectives: [
      "Find adverbs that tell how, when or where an action happens",
      "Change an adjective to an adverb with -ly",
      "Compare two things with -er and the best with -est",
    ],
    explanation: [
      "An adverb tells us more about a verb. It can tell how an action is done: she ran quickly. It can tell when: we played yesterday. It can tell where: come here. Adverbs often end in -ly: quickly, slowly, carefully, happily.",
      "To change an adjective into an adverb, many words just add -ly: quick becomes quickly, slow becomes slowly, careful becomes carefully. Be careful with good: 'She sings well', not 'well-ly'.",
      "To compare two things, add -er to short adjectives: tall, taller; big, bigger. The biggest or best of three or more takes -est: tall, taller, tallest. If the adjective ends in consonant and y, change y to i: happy, happier, happiest.",
      "Long adjectives do not take -er or -est. Use more and most: beautiful, more beautiful, most beautiful. Two syllables ending in -ful, -less or -ous usually take more and most too.",
    ],
    keyFacts: [
      {
        title: "Adverb",
        statement: "Tells how, when or where an action happens: ran quickly.",
      },
      {
        title: "-ly adverbs",
        statement: "Many adverbs end in -ly: quick to quickly.",
      },
      {
        title: "Comparing two",
        statement: "Short adjectives add -er: taller, bigger.",
      },
      {
        title: "Best of all",
        statement: "Add -est for the best, or more and most for long words.",
      },
    ],
    workedExample: {
      problem: "Write the comparing word for 'big': My bag is ___ than yours.",
      diagram: cmpTable,
      steps: [
        "We are comparing two bags.",
        "Short adjectives add -er. Big doubles the g: bigger.",
      ],
      answer: "bigger",
    },
    commonMistakes: [
      "Writing 'quickly' as the adjective: 'a quickly runner'",
      "Forgetting to double the last letter: 'biger' instead of bigger",
      "Writing 'most tallest' or using -est for only two things",
    ],
    realLifeLink:
      "At the market you compare prices: 'These mangoes are sweeter than those.' At sports day you say who ran faster or jumped higher.",
    diagrams: [
      cmpTable,
      advTable,
      sentenceSim(["She", "ran", "quickly", "to", "school."]),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Adverb ending",
      statement: "Most adverbs of manner end in -ly.",
    },
    {
      kind: "convention",
      title: "Comparison",
      statement: "Use -er for two things and -est for three or more.",
    },
  ],
  questions: [
    q1(
      "e4a-adv-01",
      "foundation",
      "What does an adverb tell us about a verb?",
      mcq(
        [
          "What the verb is",
          "How, when or where the action happens",
          "Who did the action",
          "Why the action happened",
        ],
        1,
      ),
      "How, when or where the action happens",
      ["An adverb describes the verb."],
    ),
    q1(
      "e4a-adv-02",
      "foundation",
      "Which word is an adverb in: She sang happily at the party.",
      mcq(["sang", "happily", "party", "She"], 1),
      "happily",
      ["Happily tells how she sang."],
    ),
    q1(
      "e4a-adv-03",
      "foundation",
      "Choose the adverb: The snail moved ___.",
      mcq(["slow", "slowly", "slowest", "slower"], 1),
      "slowly",
      ["The adverb that tells how is slowly."],
    ),
    q1(
      "e4a-adv-04",
      "foundation",
      "Put the tiles in order: Kamau ran quickly to school.",
      mcq(
        [
          "Kamau ran quickly to school.",
          "Kamau quickly ran to school.",
          "Quickly Kamau ran to school.",
          "Kamau to ran quickly school.",
        ],
        0,
      ),
      "Kamau ran quickly to school.",
      ["The normal order is subject, verb, then the adverb."],
      sentenceSim(["Kamau", "ran", "quickly", "to", "school."]),
    ),
    q1(
      "e4a-adv-05",
      "standard",
      "Which word tells WHEN the action happens?",
      mcq(["quickly", "yesterday", "here", "carefully"], 1),
      "yesterday",
      ["Yesterday tells when; the others tell how or where."],
    ),
    q1(
      "e4a-adv-06",
      "standard",
      "Look at the table. What is the adverb made from 'careful'?",
      mcq(["careful", "carefulness", "carefully", "carefuller"], 2),
      "carefully",
      ["Careful adds -ly to become the adverb carefully."],
      advTable,
    ),
    q1(
      "e4a-adv-07",
      "standard",
      "My brother is ___ than me.",
      mcq(["tall", "taller", "tallest", "more tall"], 1),
      "taller",
      ["Two people are compared, so short adjective plus -er."],
    ),
    q1(
      "e4a-adv-08",
      "standard",
      "Of the three runners, Faith was the ___.",
      mcq(["fast", "faster", "fastest", "more fast"], 2),
      "fastest",
      ["Three or more runners take the -est form."],
    ),
    q1(
      "e4a-adv-09",
      "standard",
      "This story is ___ than the one we read last week.",
      mcq(
        [
          "interesting",
          "more interesting",
          "most interesting",
          "interestinger",
        ],
        1,
      ),
      "more interesting",
      ["Long adjectives use more for comparing two."],
    ),
    q1(
      "e4a-adv-10",
      "standard",
      "Look at the passage. Which highlighted word is an adverb?",
      mcq(["quickly", "Wanjiru", "sweetest", "taller"], 0),
      "quickly",
      ["Quickly tells how Wanjiru runs."],
      advPassage,
    ),
    bq({
      key: "e4a-adv-11",
      difficulty: "standard",
      prompt:
        "Write the sentence with the correct comparing word: 'My new shoes are ___ (good) than my old ones.'",
      answer: text([
        "My new shoes are better than my old ones",
        "better than my old ones",
      ]),
      finalAnswer: "My new shoes are better than my old ones.",
      steps: [
        [
          "We are comparing two pairs of shoes.",
          "Two things take the comparing form.",
          "B1",
        ],
        [
          "Good changes completely to better.",
          "Good and bad have special comparing forms.",
          "M1",
        ],
        [
          "My new shoes are better than my old ones.",
          "Correct sentence with better.",
          "A1",
        ],
      ],
      notes: ["Good → better, bad → worse, far → farther/further."],
    }),
    q1(
      "e4a-adv-12",
      "standard",
      "The elephant is the ___ animal in the zoo.",
      mcq(["big", "bigger", "biggest", "more big"], 2),
      "biggest",
      ["The best of many animals takes -est; big doubles the g."],
    ),
    q1(
      "e4a-adv-13",
      "advanced",
      "Which sentence uses the correct comparing word?",
      mcq(
        [
          "This mango is the most sweetest of all.",
          "This mango is sweeter than that one, and it is the sweetest of all.",
          "This mango is more sweetest than that one.",
          "This mango is sweetier than that one.",
        ],
        1,
      ),
      "This mango is sweeter than that one, and it is the sweetest of all.",
      [
        "Two things take sweeter; the best of all takes sweetest. Never mix most with -est.",
      ],
    ),
    q1(
      "e4a-adv-14",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "She sang more beautifully than her sister.",
          "She sang beautifuller than her sister.",
          "She sang most beautifully than her sister.",
          "She sang more beautiful than her sister.",
        ],
        0,
      ),
      "She sang more beautifully than her sister.",
      [
        "Long adjectives use more plus the -ly adverb form when describing how.",
      ],
    ),
    q1(
      "e4a-adv-15",
      "advanced",
      "Happy, happier, ___.",
      mcq(["happiest", "happier", "more happy", "most happy"], 0),
      "happiest",
      ["Happy ends in consonant and y: change y to i and add -est."],
    ),
    bq({
      key: "e4a-adv-16",
      difficulty: "advanced",
      prompt:
        "Write the adverb for 'slow' and use it in a sentence about a snail.",
      answer: text([
        "slowly the snail moved",
        "The snail moved slowly",
        "slowly",
      ]),
      finalAnswer: "Slowly — e.g. The snail moved slowly.",
      steps: [
        [
          "Slow is an adjective; the adverb needs -ly.",
          "Most adjectives of manner add -ly.",
          "M1",
        ],
        ["Slowly.", "The adverb is slowly.", "A1"],
        [
          "A correct sentence such as 'The snail moved slowly.'",
          "Use the adverb to describe the action.",
          "A1",
        ],
      ],
    }),
    q1(
      "e4a-adv-17",
      "foundation",
      "Which word tells HOW the action happens?",
      mcq(["quickly", "now", "there", "yesterday"], 0),
      "quickly",
      ["Quickly tells how; the others tell when or where."],
    ),
    q1(
      "e4a-adv-18",
      "foundation",
      "The correct comparing word for 'small' is ___.",
      mcq(["small", "smaller", "smallest", "more small"], 1),
      "smaller",
      ["Short adjective plus -er for comparing two."],
    ),
    q1(
      "e4a-adv-19",
      "foundation",
      "We played football ___ afternoon.",
      mcq(["quickly", "yesterday", "carefully", "slowly"], 1),
      "yesterday",
      ["Yesterday tells when we played."],
    ),
    q1(
      "e4a-adv-20",
      "standard",
      "Look at the table. Which is the correct order for 'tall'?",
      mcq(
        [
          "tall, taller, tallest",
          "tall, tallier, talliest",
          "tall, more tall, most tall",
          "tall, tallest, taller",
        ],
        0,
      ),
      "tall, taller, tallest",
      ["Short adjectives: base, -er, -est."],
      cmpTable,
    ),
    q1(
      "e4a-adv-21",
      "standard",
      "The baby elephant is ___ than the mother elephant.",
      mcq(["small", "smaller", "smallest", "less small"], 1),
      "smaller",
      ["Comparing two elephants takes smaller."],
    ),
    q1(
      "e4a-adv-22",
      "standard",
      "Which sentence has the adverb in the right place?",
      mcq(
        [
          "She ran to quickly school.",
          "Quickly she to school ran.",
          "She ran quickly to school.",
          "She ran school quickly to.",
        ],
        2,
      ),
      "She ran quickly to school.",
      ["The adverb quickly comes right after the verb ran."],
    ),
    q1(
      "e4a-adv-23",
      "standard",
      "Of all the songs, hers was the ___.",
      mcq(["good", "better", "best", "goodest"], 2),
      "best",
      ["Good has special forms: good, better, best."],
    ),
    q1(
      "e4a-adv-24",
      "advanced",
      "Read the passage. Which highlighted word compares two things?",
      mcq(["higher", "quickly", "sweetest", "sweet"], 0),
      "higher",
      ["Higher compares the tall boy and the short boy."],
      advPassage,
    ),
    bq({
      key: "e4a-adv-25",
      difficulty: "advanced",
      prompt:
        "Write the correct comparing and best forms: 'Kisumu is ___ (hot) than Nakuru in January, and Mombasa is the ___ (hot) town of all.'",
      answer: text([
        "hotter hottest",
        "hotter, hottest",
        "Kisumu is hotter than Nakuru and Mombasa is the hottest town of all",
      ]),
      finalAnswer: "hotter and hottest",
      steps: [
        [
          "Two towns compared need the -er form.",
          "Comparing two takes -er; hot doubles the t: hotter.",
          "M1",
        ],
        [
          "The best of all takes -est: hottest.",
          "Best of three or more takes -est.",
          "M1",
        ],
        ["hotter and hottest", "Both forms correct.", "A1"],
      ],
    }),
    q1(
      "e4a-adv-26",
      "foundation",
      "Choose the adverb: The children played ___.",
      mcq(["happy", "happily", "happier", "happiest"], 1),
      "happily",
      ["The adverb form of happy is happily."],
    ),
    q1(
      "e4a-adv-27",
      "standard",
      "This exercise is ___ than the last one.",
      mcq(["difficult", "more difficult", "most difficult", "difficulter"], 1),
      "more difficult",
      ["Difficult is a long adjective, so use more."],
    ),
    q1(
      "e4a-adv-28",
      "standard",
      "Look at the table. What is the adverb of 'careful'?",
      mcq(["careful", "carefuller", "carefully", "carefullest"], 2),
      "carefully",
      ["Add -ly to make the adverb."],
      advTable,
    ),
    q1(
      "e4a-adv-29",
      "advanced",
      "Which sentence compares correctly?",
      mcq(
        [
          "My bag is more heavier than yours.",
          "My bag is heavyer than yours.",
          "My bag is heavier than yours.",
          "My bag is most heavy than yours.",
        ],
        2,
      ),
      "My bag is heavier than yours.",
      ["Heavy doubles the y→i: heavier. Never mix more with -er."],
    ),
    q1(
      "e4a-adv-30",
      "foundation",
      "The correct comparing word for 'easy' is ___.",
      mcq(["easy", "easier", "easyest", "more easy"], 1),
      "easier",
      ["Easy changes y to i and adds -er."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Possessive nouns                                                */
/* ------------------------------------------------------------------ */

const possessives = makeConcept({
  slug: "e4a-possessives",
  title: "Possessive nouns: showing who owns what",
  summary:
    "Use 's and s' to show that something belongs to someone or something.",
  lesson: {
    objectives: [
      "Say what a possessive noun does",
      "Write 's for one owner",
      "Write s' for a plural owner that already ends in s",
    ],
    explanation: [
      "A possessive noun shows that something belongs to a person or thing. We write an apostrophe and s after the owner's name: Amina's book means the book belongs to Amina. 'Mama's shop' means the shop belongs to Mama.",
      "The apostrophe and s go on the owner, not on the thing that is owned. Write 'the girl's bag', not 'the girl bag's'. The owner comes first.",
      "If the owner is more than one and the word already ends in s, add only an apostrophe: the boys' ball, the girls' classroom, the teachers' room. If the plural does not end in s, such as children or men, add 's: the children's playground, the men's team.",
      "Possessives are not the same as plurals. 'The boys' ball' means one ball for many boys. 'The boys' ball' has an apostrophe because the ball belongs to them.",
    ],
    keyFacts: [
      {
        title: "One owner",
        statement: "Add 's: Amina's book, Mama's shop.",
      },
      {
        title: "Plural owner ending in s",
        statement: "Add only an apostrophe: the boys' ball.",
      },
      {
        title: "Plural owner not ending in s",
        statement: "Add 's: the children's playground.",
      },
      {
        title: "Owner first",
        statement: "The owner comes before the thing owned.",
      },
    ],
    workedExample: {
      problem: "Show that the ball belongs to the boys: ___ ball.",
      diagram: possessiveTable,
      steps: [
        "The owner is 'the boys', which is plural and ends in s.",
        "Add only an apostrophe after the s: the boys'.",
      ],
      answer: "the boys' ball",
    },
    commonMistakes: [
      "Writing 'Aminas book' with no apostrophe",
      "Writing 'the boy's ball' when the ball belongs to many boys",
      "Putting the apostrophe on the thing owned: 'the book's Amina'",
    ],
    realLifeLink:
      "At home you say 'Dad's car', 'the dog's bowl' and 'my sister's room'. Possessives help everyone know who owns what.",
    diagrams: [
      possessiveTable,
      img(
        LANG_IMG.familyStory,
        "A family gathered around a story book",
        "The children are listening to their father's story.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Possessive",
      statement: "Use 's or s' on the owner to show belonging.",
    },
  ],
  questions: [
    q1(
      "e4a-poss-01",
      "foundation",
      "What does 'Amina's book' mean?",
      mcq(
        [
          "A book named Amina",
          "The book that belongs to Amina",
          "Amina is reading a book",
          "Amina bought many books",
        ],
        1,
      ),
      "The book that belongs to Amina",
      ["The apostrophe s shows the book belongs to Amina."],
    ),
    q1(
      "e4a-poss-02",
      "foundation",
      "Choose the correct possessive: ___ bag is red.",
      mcq(["Wanjiru", "Wanjiru's", "Wanjirus", "Wanjiru'"], 1),
      "Wanjiru's",
      ["One owner takes 's."],
    ),
    q1(
      "e4a-poss-03",
      "foundation",
      "The boys are playing with ___ ball.",
      mcq(["boy's", "boys'", "boys's", "boys"], 1),
      "boys'",
      ["The owner 'boys' is plural and ends in s, so add only an apostrophe."],
    ),
    q1(
      "e4a-poss-04",
      "foundation",
      "Put the tiles in order: the girl's red bag.",
      mcq(
        [
          "the girl's red bag",
          "the girl red's bag",
          "the red girl's bag",
          "girl's the red bag",
        ],
        0,
      ),
      "the girl's red bag",
      ["Owner first, then the describing word, then the thing."],
      sentenceSim(["the", "girl's", "red", "bag."]),
    ),
    q1(
      "e4a-poss-05",
      "standard",
      "Which is correct for something belonging to many children?",
      mcq(
        [
          "childs' playground",
          "children's playground",
          "childrens' playground",
          "children playground",
        ],
        1,
      ),
      "children's playground",
      ["Children is plural but does not end in s, so add 's."],
    ),
    q1(
      "e4a-poss-06",
      "standard",
      "Look at the table. What do we write for 'the girls' and their classroom?",
      mcq(
        [
          "the girl's classroom",
          "the girls' classroom",
          "the girls's classroom",
          "the girls classroom",
        ],
        1,
      ),
      "the girls' classroom",
      ["Girls ends in s, so only an apostrophe is needed."],
      possessiveTable,
    ),
    q1(
      "e4a-poss-07",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "The teacher's bag is heavy.",
          "The teachers bag is heavy.",
          "The teachers' bag is heavy.",
          "The bag's teacher is heavy.",
        ],
        0,
      ),
      "The teacher's bag is heavy.",
      ["One teacher owns the bag: teacher's."],
    ),
    q1(
      "e4a-poss-08",
      "standard",
      "Which phrase shows that the pen belongs to one teacher?",
      mcq(
        [
          "the teacher pen",
          "the teachers pen",
          "the teacher's pen",
          "the teachers' pen",
        ],
        2,
      ),
      "the teacher's pen",
      ["One teacher owns the pen: add 's."],
    ),
    q1(
      "e4a-poss-09",
      "standard",
      "Which word shows that the shop belongs to my mother?",
      mcq(
        ["mothers shop", "mother's shop", "mothers' shop", "mother shop's"],
        1,
      ),
      "mother's shop",
      ["One mother: add 's."],
    ),
    q1(
      "e4a-poss-10",
      "standard",
      "The men's team won the match. What does 'men's' show?",
      mcq(
        [
          "The team belongs to the men",
          "The men are playing badly",
          "There is one man on the team",
          "The match belongs to the men",
        ],
        0,
      ),
      "The team belongs to the men",
      ["The possessive shows ownership by the men."],
    ),
    bq({
      key: "e4a-poss-11",
      difficulty: "standard",
      prompt:
        "Write the possessive for 'the girls' and 'their books': one phrase meaning the books belong to the girls.",
      answer: text(["the girls' books", "girls' books", "the girls’ books"]),
      finalAnswer: "the girls' books",
      steps: [
        [
          "The owner is 'the girls', plural ending in s.",
          "Plural owners ending in s take only an apostrophe.",
          "B1",
        ],
        ["the girls' books", "Correct possessive phrase.", "A1"],
      ],
    }),
    q1(
      "e4a-poss-12",
      "standard",
      "Read the notice. Whose classroom is it?",
      mcq(
        [
          "The classroom of Grade 4",
          "Grade 4's classroom",
          "The classroom belongs to Grade 4",
          "Grade 4 classroom's",
        ],
        0,
      ),
      "The classroom of Grade 4",
      [
        "The notice says 'Grade 4 classroom', meaning the classroom of Grade 4.",
      ],
      passage(
        "notice",
        [
          "NOTICE",
          "All Grade 4 pupils report to the Grade 4 classroom at 8 a.m.",
          "Bring your English books.",
        ],
        { title: "Morning assembly" },
      ),
    ),
    q1(
      "e4a-poss-13",
      "advanced",
      "Which sentence uses the possessive correctly?",
      mcq(
        [
          "The childrens' toys were scattered everywhere.",
          "The children's toys were scattered everywhere.",
          "The childs' toys were scattered everywhere.",
          "The children's' toys were scattered everywhere.",
        ],
        1,
      ),
      "The children's toys were scattered everywhere.",
      ["Children does not end in s, so it takes 's: children's."],
    ),
    q1(
      "e4a-poss-14",
      "advanced",
      "Choose the correct pair: one dog and many dogs.",
      mcq(
        [
          "the dog's bowl / the dogs bowl",
          "the dog's bowl / the dogs' bowl",
          "the dogs' bowl / the dog's bowl",
          "the dog bowl's / the dogs' bowl",
        ],
        1,
      ),
      "the dog's bowl / the dogs' bowl",
      ["One dog takes 's; many dogs ending in s take only an apostrophe."],
    ),
    bq({
      key: "e4a-poss-15",
      difficulty: "advanced",
      prompt:
        "Write two phrases: (a) the bag that belongs to Faith, and (b) the bags that belong to the teachers.",
      answer: text([
        "Faith's bag the teachers' bags",
        "Faith's bag and the teachers' bags",
        "Faith’s bag, the teachers’ bags",
      ]),
      finalAnswer: "Faith's bag; the teachers' bags",
      steps: [
        ["Faith is one person, so add 's.", "Singular owner takes 's.", "M1"],
        [
          "Teachers is plural ending in s, so add only an apostrophe.",
          "Plural owner ending in s takes s'.",
          "M1",
        ],
        ["Faith's bag; the teachers' bags", "Both possessives correct.", "A1"],
      ],
    }),
    q1(
      "e4a-poss-16",
      "foundation",
      "In 'the baby's bottle', who owns the bottle?",
      mcq(["the baby", "the bottle", "everyone", "nobody"], 0),
      "the baby",
      ["The apostrophe s on baby shows the baby owns the bottle."],
    ),
    q1(
      "e4a-poss-17",
      "foundation",
      "Which word needs an apostrophe to show ownership?",
      mcq(
        ["the cats bowl", "the cat's bowl", "the cats bowl's", "cat bowl the"],
        1,
      ),
      "the cat's bowl",
      ["One cat owns the bowl: cat's."],
    ),
    q1(
      "e4a-poss-18",
      "foundation",
      "Choose the correct possessive for many boys and their room.",
      mcq(
        [
          "the boy's room",
          "the boys' room",
          "the boys's room",
          "the boy room's",
        ],
        1,
      ),
      "the boys' room",
      ["Boys is plural ending in s: boys'."],
    ),
    q1(
      "e4a-poss-19",
      "standard",
      "Look at the picture of the family. The story belongs to the father. Write it as a possessive.",
      mcq(
        [
          "the fathers story",
          "the father's story",
          "the father story's",
          "the fathers' story",
        ],
        1,
      ),
      "the father's story",
      ["One father owns the story: father's."],
      sentenceSim(["the", "father's", "story", "is", "fun."]),
    ),
    q1(
      "e4a-poss-20",
      "standard",
      "Which sentence is written correctly?",
      mcq(
        [
          "Juma's' bicycle is new.",
          "Jumas bicycle is new.",
          "Juma's bicycle is new.",
          "Juma bicycles is new.",
        ],
        2,
      ),
      "Juma's bicycle is new.",
      ["One owner Juma takes 's."],
    ),
    q1(
      "e4a-poss-21",
      "standard",
      "The pupils' desks were moved. What does the apostrophe after 'pupils' tell us?",
      mcq(
        [
          "One pupil owns all the desks",
          "Many pupils own the desks",
          "The desks own the pupils",
          "There is no ownership",
        ],
        1,
      ),
      "Many pupils own the desks",
      [
        "Pupils is plural ending in s, so s' shows the desks belong to many pupils.",
      ],
    ),
    q1(
      "e4a-poss-22",
      "standard",
      "In 'the teacher's pen', what does 'teacher's' show?",
      mcq(
        [
          "The pen belongs to one teacher",
          "Many teachers own the pen",
          "The teacher is writing a pen",
          "The pen is a teacher",
        ],
        0,
      ),
      "The pen belongs to one teacher",
      ["'s on a singular owner shows one person owns the thing."],
    ),
    q1(
      "e4a-poss-23",
      "advanced",
      "Choose the correct possessive for the plural 'women'.",
      mcq(["womens' club", "women's club", "women' club", "woman's club"], 1),
      "women's club",
      ["Women is plural but does not end in s, so add 's."],
    ),
    q1(
      "e4a-poss-24",
      "advanced",
      "Which pair shows BOTH possessives correctly?",
      mcq(
        [
          "the teacher's car / the teachers' cars",
          "the teachers car / the teacher's cars",
          "the teacher car's / the teachers cars'",
          "the teacher's car / the teachers car",
        ],
        0,
      ),
      "the teacher's car / the teachers' cars",
      ["One teacher takes 's; many teachers ending in s take s'."],
    ),
    bq({
      key: "e4a-poss-25",
      difficulty: "standard",
      prompt:
        "Rewrite using a possessive: 'The ball belongs to the girls.' Write the short phrase.",
      answer: text(["the girls' ball", "girls' ball", "the girls’ ball"]),
      finalAnswer: "the girls' ball",
      steps: [
        [
          "Find the owner: the girls.",
          "The owner is the thing that owns.",
          "B1",
        ],
        [
          "Girls is plural ending in s, so add only an apostrophe.",
          "Plural owner ending in s takes s'.",
          "M1",
        ],
        ["the girls' ball", "Correct possessive phrase.", "A1"],
      ],
    }),
    q1(
      "e4a-poss-26",
      "foundation",
      "In 'Otieno's bicycle', who owns the bicycle?",
      mcq(["Otieno", "the bicycle", "the school", "everyone"], 0),
      "Otieno",
      ["The apostrophe s on Otieno shows he owns the bicycle."],
    ),
    q1(
      "e4a-poss-27",
      "standard",
      "Which is the correct possessive for many girls and their classroom?",
      mcq(
        [
          "the girl's classroom",
          "the girls' classroom",
          "the girls's classroom",
          "the girl classroom's",
        ],
        1,
      ),
      "the girls' classroom",
      ["Many girls own the classroom: girls'."],
      possessiveTable,
    ),
    q1(
      "e4a-poss-28",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "The dogs' bowl is empty.",
          "The dog's bowl is empty.",
          "The dog bowl's is empty.",
          "The dogs bowl' is empty.",
        ],
        0,
      ),
      "The dogs' bowl is empty.",
      ["Many dogs own the bowl: dogs'."],
    ),
    q1(
      "e4a-poss-29",
      "advanced",
      "Read the passage. What does 'the children's playground' mean?",
      mcq(
        [
          "A playground for one child",
          "The playground that belongs to the children",
          "Children are playing in the playground",
          "A playground made of children",
        ],
        1,
      ),
      "The playground that belongs to the children",
      ["Children's shows the playground belongs to the children."],
      passage(
        "notice",
        [
          "PLAYGROUND RULES",
          "The children's playground is closed on Wednesdays for cleaning.",
          "Please use the field instead.",
        ],
        { title: "Notice board" },
      ),
    ),
    q1(
      "e4a-poss-30",
      "foundation",
      "Choose the correct possessive: ___ shoes are under the bed.",
      mcq(["my brother", "my brother's", "my brothers'", "my brothers"], 1),
      "my brother's",
      ["One brother owns the shoes: brother's."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Types of sentences: statements, questions, commands, exclamations */
/* ------------------------------------------------------------------ */

const sentenceTypes = makeConcept({
  slug: "e4a-sentence-types",
  title: "Types of sentences",
  summary:
    "Tell the difference between statements, questions, commands and exclamations, and end each correctly.",
  lesson: {
    objectives: [
      "Name the four types of sentences",
      "Recognise questions that begin with what, where, when, who, why and how",
      "End commands with a full stop and exclamations with an exclamation mark",
    ],
    explanation: [
      "A statement tells something and ends with a full stop: 'The bell has rung.' A question asks something and ends with a question mark: 'What time is it?'",
      "Questions often begin with question words: what, where, when, who, why, how, which. Some questions can be answered yes or no: 'Are you ready?' 'Can I go out?'",
      "A command tells someone to do something. It can begin with a verb: 'Open your books.' 'Sit down, please.' A command usually ends with a full stop. A polite command uses please.",
      "An exclamation shows strong feeling such as surprise, joy or anger: 'What a goal!' 'Hurray, we won!' 'Watch out!' It ends with an exclamation mark.",
    ],
    keyFacts: [
      {
        title: "Statement",
        statement: "Tells something and ends with a full stop.",
      },
      {
        title: "Question",
        statement: "Asks something and ends with a question mark.",
      },
      {
        title: "Command",
        statement: "Tells someone to do something; ends with a full stop.",
      },
      {
        title: "Exclamation",
        statement: "Shows strong feeling and ends with an exclamation mark.",
      },
    ],
    workedExample: {
      problem: "What type of sentence is 'What a wonderful day!'?",
      diagram: sentenceTypesTable,
      steps: [
        "It does not tell, ask or command.",
        "It shows strong feeling, so it is an exclamation.",
      ],
      answer: "An exclamation",
    },
    commonMistakes: [
      "Ending a question with a full stop: 'Where are you.'",
      "Ending a command with a question mark when it is not a question",
      "Writing 'What a day' with no exclamation mark when it shows feeling",
    ],
    realLifeLink:
      "Every day you use all four: you tell your mother 'I am home' (statement), ask 'Can I play?' (question), obey 'Wash your hands' (command) and shout 'Look out!' (exclamation).",
    diagrams: [
      sentenceTypesTable,
      passage(
        "dialogue",
        [
          "Teacher: 'Class, open your books. [command]'",
          "Pupil: 'Where is my pencil? [question]'",
          "Teacher: 'It is on your desk. [statement]'",
          "Pupil: 'Thank you, Madam! [exclamation]'",
        ],
        { title: "In Class" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Sentence types",
      statement: "Sentences can tell, ask, command or exclaim.",
    },
  ],
  questions: [
    q1(
      "e4a-sent-01",
      "foundation",
      "How many types of sentences are there?",
      mcq(["two", "three", "four", "five"], 2),
      "four",
      ["Statement, question, command and exclamation: four."],
    ),
    q1(
      "e4a-sent-02",
      "foundation",
      "'The sun is very hot.' What type of sentence is this?",
      mcq(["question", "command", "statement", "exclamation"], 2),
      "statement",
      ["It tells something and ends with a full stop."],
    ),
    q1(
      "e4a-sent-03",
      "foundation",
      "'What time is the bell ringing?' What type of sentence is this?",
      mcq(["statement", "question", "command", "exclamation"], 1),
      "question",
      ["It asks something and ends with a question mark."],
    ),
    q1(
      "e4a-sent-04",
      "foundation",
      "Put the tiles in order to make a question.",
      mcq(
        [
          "Where are you going?",
          "Where you are going?",
          "Are where you going?",
          "You are going where?",
        ],
        0,
      ),
      "Where are you going?",
      ["Question word first, then the verb and subject."],
      sentenceSim(["Where", "are", "you", "going?"]),
    ),
    q1(
      "e4a-sent-05",
      "standard",
      "Which sentence is a command?",
      mcq(
        [
          "Please close the door.",
          "Is the door closed?",
          "The door is closed.",
          "What a closed door!",
        ],
        0,
      ),
      "Please close the door.",
      ["It tells someone to do something."],
    ),
    q1(
      "e4a-sent-06",
      "standard",
      "'What a surprise!' shows which type of sentence?",
      mcq(["question", "statement", "command", "exclamation"], 3),
      "exclamation",
      ["It shows strong feeling and ends with an exclamation mark."],
    ),
    q1(
      "e4a-sent-07",
      "standard",
      "Look at the table. Which type of sentence ends with an exclamation mark?",
      mcq(["statement", "question", "exclamation", "command"], 2),
      "exclamation",
      ["Exclamations show strong feeling and end with !."],
      sentenceTypesTable,
    ),
    q1(
      "e4a-sent-08",
      "standard",
      "Which question word asks about a place?",
      mcq(["when", "who", "where", "why"], 2),
      "where",
      ["Where asks about place."],
    ),
    q1(
      "e4a-sent-09",
      "standard",
      "Which question word asks about a reason?",
      mcq(["what", "why", "who", "which"], 1),
      "why",
      ["Why asks for a reason."],
    ),
    q1(
      "e4a-sent-10",
      "standard",
      "Choose the correct ending: 'Can I borrow your pen' ___",
      mcq([".", "?", "!", ","], 1),
      "?",
      ["It is a question, so it ends with a question mark."],
    ),
    bq({
      key: "e4a-sent-11",
      difficulty: "standard",
      prompt:
        "Write the type of sentence: 'Sit down and listen carefully, class.'",
      answer: text(["command", "a command", "Command"]),
      finalAnswer: "A command",
      steps: [
        [
          "Does it tell, ask, order or exclaim?",
          "Identify the job of the sentence.",
          "B1",
        ],
        [
          "It tells the class to do something.",
          "Ordering someone to act is a command.",
          "M1",
        ],
        ["command", "Correct type.", "A1"],
      ],
    }),
    q1(
      "e4a-sent-12",
      "standard",
      "Which sentence is written correctly?",
      mcq(
        [
          "Where is my bag.",
          "Where is my bag?",
          "Where is my bag!",
          "Where my bag is?",
        ],
        1,
      ),
      "Where is my bag?",
      [
        "A question ends with a question mark and has verb before subject order.",
      ],
    ),
    q1(
      "e4a-sent-13",
      "advanced",
      "Look at the dialogue. Which line is a command?",
      mcq(
        [
          "Pupil: 'Where is my pencil?'",
          "Teacher: 'It is on your desk.'",
          "Teacher: 'Open your books, please.'",
          "Pupil: 'Thank you, Madam!'",
        ],
        2,
      ),
      "Teacher: 'Open your books, please.'",
      ["It tells the pupils to do something."],
      passage(
        "dialogue",
        [
          "Teacher: 'Class, quiet please.'",
          "Pupil: 'Where is my pencil?'",
          "Teacher: 'It is on your desk.'",
          "Teacher: 'Open your books, please.'",
        ],
        { title: "In Class" },
      ),
    ),
    q1(
      "e4a-sent-14",
      "advanced",
      "Which sentence changes a statement into a yes/no question correctly?",
      mcq(
        [
          "You are ready → You are ready?",
          "You are ready → Are you ready?",
          "You are ready → Ready you are?",
          "You are ready → You ready are?",
        ],
        1,
      ),
      "Are you ready?",
      ["For a yes/no question, put the verb 'are' before the subject."],
    ),
    bq({
      key: "e4a-sent-15",
      difficulty: "advanced",
      prompt:
        "Change this statement into a question: 'She is at the market.' Write the question.",
      answer: text([
        "Is she at the market",
        "Is she at the market?",
        "Is she at the market",
      ]),
      finalAnswer: "Is she at the market?",
      steps: [
        [
          "A yes/no question puts the verb before the subject.",
          "Is + she.",
          "M1",
        ],
        ["Is she at the market?", "Correct question with question mark.", "A1"],
      ],
    }),
    q1(
      "e4a-sent-16",
      "foundation",
      "A command usually begins with ___.",
      mcq(["a noun", "a verb", "an adjective", "an article"], 1),
      "a verb",
      ["Commands like 'Open', 'Sit', 'Read' begin with verbs."],
    ),
    q1(
      "e4a-sent-17",
      "foundation",
      "'Hurray, we won the match!' is an example of ___.",
      mcq(["a statement", "a question", "a command", "an exclamation"], 3),
      "an exclamation",
      ["It shows strong feeling."],
    ),
    q1(
      "e4a-sent-18",
      "foundation",
      "Which question word asks about a person?",
      mcq(["what", "where", "who", "when"], 2),
      "who",
      ["Who asks about a person."],
    ),
    q1(
      "e4a-sent-19",
      "standard",
      "'How many books do you have?' asks about ___.",
      mcq(["place", "time", "number", "person"], 2),
      "number",
      ["How many asks about quantity or number."],
    ),
    q1(
      "e4a-sent-20",
      "standard",
      "Which sentence needs an exclamation mark?",
      mcq(
        [
          "I like ice cream.",
          "What a cold ice cream!",
          "Do you like ice cream?",
          "Eat your ice cream.",
        ],
        1,
      ),
      "What a cold ice cream!",
      ["It shows strong feeling."],
    ),
    q1(
      "e4a-sent-21",
      "standard",
      "Choose the polite command.",
      mcq(
        [
          "Shut the door now!",
          "Please shut the door.",
          "Shut the door?",
          "The door shuts.",
        ],
        1,
      ),
      "Please shut the door.",
      ["Please makes a command polite; it still ends with a full stop."],
    ),
    q1(
      "e4a-sent-22",
      "standard",
      "'When does the film start?' is a question that asks about ___.",
      mcq(["place", "time", "person", "reason"], 1),
      "time",
      ["When asks about time."],
    ),
    q1(
      "e4a-sent-23",
      "advanced",
      "Which sentence is BOTH a command and polite?",
      mcq(
        [
          "Open the window.",
          "Please open the window.",
          "Is the window open?",
          "The window is open!",
        ],
        1,
      ),
      "Please open the window.",
      ["Please softens the command while it still orders an action."],
    ),
    q1(
      "e4a-sent-24",
      "advanced",
      "Choose the correct question for the answer 'Because it rained.'",
      mcq(
        [
          "Why did you stay home?",
          "Where did you stay?",
          "When did you stay home?",
          "Who stayed home?",
        ],
        0,
      ),
      "Why did you stay home?",
      ["Because gives a reason, so the question word is why."],
    ),
    bq({
      key: "e4a-sent-25",
      difficulty: "advanced",
      prompt:
        "Write one question about where someone went, using a question word.",
      answer: text([
        "Where did you go",
        "Where did you go?",
        "Where are you going",
        "Where are you going?",
      ]),
      finalAnswer: "e.g. Where did you go?",
      steps: [
        [
          "A question about place begins with where.",
          "Where asks about place.",
          "B1",
        ],
        [
          "A correct question such as 'Where did you go?'",
          "Question word + correct verb order + question mark.",
          "A1",
        ],
      ],
      notes: ["Accept any sensible where-question."],
    }),
    q1(
      "e4a-sent-26",
      "foundation",
      "A statement ends with ___.",
      mcq(["?", "!", ".", ","], 2),
      ".",
      ["Statements end with a full stop."],
    ),
    q1(
      "e4a-sent-27",
      "standard",
      "Look at the table. Which type of sentence tells someone to do something?",
      mcq(["question", "command", "exclamation", "statement"], 1),
      "command",
      ["Commands give orders or instructions."],
      sentenceTypesTable,
    ),
    q1(
      "e4a-sent-28",
      "standard",
      "Which question word asks about time?",
      mcq(["who", "where", "why", "when"], 3),
      "when",
      ["When asks about time."],
    ),
    q1(
      "e4a-sent-29",
      "advanced",
      "Which group contains ONE of each sentence type in the right order?",
      mcq(
        [
          "statement, question, command, exclamation",
          "question, statement, exclamation, command",
          "command, exclamation, statement, question",
          "exclamation, command, question, statement",
        ],
        0,
      ),
      "statement, question, command, exclamation",
      ["These are the four types in their usual order."],
      sentenceTypesTable,
    ),
    q1(
      "e4a-sent-30",
      "foundation",
      "'Watch out for the dog!' is an _____.",
      mcq(["statement", "question", "command", "exclamation"], 3),
      "exclamation",
      ["It warns with strong feeling and ends with !."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english4ExpandA: StrandSeed = {
  slug: "expanded-grammar",
  title: "Expanded Grammar",
  subStrands: [
    {
      slug: "joining-and-describing",
      title: "Joining and describing words",
      description:
        "Join ideas with conjunctions, describe actions with adverbs and compare things with adjectives.",
      concepts: [conjunctions, adverbsComparison],
    },
    {
      slug: "ownership-and-sentences",
      title: "Ownership and sentences",
      description:
        "Show who owns what with possessive nouns, and tell the four types of sentences apart.",
      concepts: [possessives, sentenceTypes],
    },
  ],
};
