import type { StrandSeed } from "../../types.ts";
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
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 9 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs; phrases and sentences. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const quantifierTable = (missing: boolean) =>
  table(
    ["Quantifier", "Used with", "Example"],
    [
      [
        "many, a few, few, fewer",
        "Count nouns",
        "Many pupils came. Fewer buses passed.",
      ],
      [
        "much, a little, little, less",
        missing ? "?" : "Non-count nouns",
        "Much rain fell. Less sugar is needed.",
      ],
      [
        "some, any, a lot of, plenty of",
        "Both kinds",
        "Some rice and some beans.",
      ],
    ],
    "Quantifiers and the nouns they go with",
  );

const whoWhichWhoseTree = (missing: boolean) =>
  net(
    "Choosing who, whom, whose or which",
    [
      [
        "q1",
        "Does the pronoun stand for a person?",
        0.55,
        0,
        "people",
        "decision",
      ],
      ["q2", "Does it show ownership?", 0.25, 0.37, "search", "decision"],
      ["which", missing ? "?" : "which", 0.88, 0.37, "box", "result"],
      ["whose", "whose", 0.05, 0.73, "hand", "result"],
      [
        "q3",
        "Is it the subject of the verb?",
        0.45,
        0.73,
        "search",
        "decision",
      ],
      ["who", "who", 0.25, 1, "human", "result"],
      ["whom", "whom", 0.68, 1, "human", "result"],
    ],
    [
      ["q1", "q2", "Yes, a person"],
      ["q1", "which", "No, a thing"],
      ["q2", "whose", "Yes"],
      ["q2", "q3", "No"],
      ["q3", "who", "Yes"],
      ["q3", "whom", "No, the object"],
    ],
    missing
      ? []
      : [
          [
            "Person or thing?",
            "Use which (or that) for animals and things. For people, go on to the next question.",
            "people",
          ],
          [
            "Ownership?",
            "If the pronoun shows that something belongs to someone, use whose: the girl whose bag was lost.",
            "hand",
          ],
          [
            "Subject or object?",
            "Use who when the pronoun does the action: the man who sells fish. Use whom when it receives the action: the man whom I met.",
            "human",
          ],
        ],
    {
      aspect: 0.8,
      caption:
        "A decision chart for choosing the right relative or interrogative pronoun.",
    },
  );

const modalTable = (missing: boolean) =>
  table(
    ["Modal", "Meaning", "Example"],
    [
      [
        "can, could",
        "Ability or possibility",
        "Njeri can swim. She could swim at six.",
      ],
      [
        "may, might",
        "Permission or small chance",
        "May I come in? It might rain.",
      ],
      [
        "must, have to",
        "Strong duty or strong certainty",
        "You must wear a helmet.",
      ],
      [
        "should, ought to",
        missing ? "?" : "Advice",
        "You should drink more water.",
      ],
      [
        "will, would",
        "Future, willingness, polite requests",
        "Would you close the door?",
      ],
    ],
    "Common modal auxiliaries",
  );

const participleTable = table(
  ["Base", "Past", "Past participle"],
  [
    ["write", "wrote", "written"],
    ["eat", "ate", "eaten"],
    ["go", "went", "gone"],
    ["finish", "finished", "finished"],
    ["see", "saw", "seen"],
  ],
  "Verb forms used in the perfect aspect",
);

const timeWordsTable = table(
  ["Tense", "Common time words", "Example"],
  [
    [
      "Simple past",
      "yesterday, last year, in 2020",
      "We visited Lamu last year.",
    ],
    [
      "Present perfect",
      "already, just, yet, ever, since, for",
      "We have lived here since 2019.",
    ],
    [
      "Past perfect",
      "before, by the time, after",
      "The bus had left before we arrived.",
    ],
  ],
  "Time words give clues about the tense",
);

const phrasalTable = (missing: boolean) =>
  table(
    ["Phrasal verb", "Meaning", "Example"],
    [
      ["look after", "Take care of", "Wafula looks after his goats."],
      [
        "give up",
        missing ? "?" : "Stop trying",
        "Do not give up on your dreams.",
      ],
      ["call off", "Cancel", "The match was called off."],
      ["set off", "Begin a journey", "We set off at dawn."],
      ["run into", "Meet by chance", "I ran into my cousin at the stage."],
    ],
    "Common phrasal verbs",
  );

const sentenceTypeTable = (missing: boolean) =>
  table(
    ["Type", "What it has", "Example"],
    [
      ["Simple", "One independent clause", "The farmer harvested maize."],
      [
        "Compound",
        missing ? "?" : "Two independent clauses joined by and, but, or, so",
        "The farmer harvested maize, and his wife sold it.",
      ],
      [
        "Complex",
        "One independent clause and one dependent clause",
        "Because the rains came, the farmer harvested early.",
      ],
    ],
    "Three sentence types",
  );

/* ------------------------------------------------------------------ */
/* 1. Count and non-count nouns with quantifiers                      */
/* ------------------------------------------------------------------ */

const countNonCount = makeConcept({
  slug: "e9-count-noncount-quantifiers",
  title: "Count and non-count nouns with quantifiers",
  summary:
    "Count nouns can be numbered; non-count nouns cannot. Quantifiers such as many, much, few and little must match the noun.",
  lesson: {
    objectives: [
      "Tell count nouns from non-count nouns",
      "Choose many, much, few, little, fewer and less correctly",
      "Use a few and a little to show a positive meaning",
    ],
    explanation: [
      "A count noun names something we can count one by one: a mango, two chairs, ten pupils. Count nouns have a singular and a plural form. A non-count noun names something we measure or see as a whole, such as water, rice, sugar, advice, furniture and electricity. We do not say two waters or three advices.",
      "A quantifier is a word that tells us how much or how many. With count nouns we use many, a few, few and fewer: many pupils, a few oranges, fewer buses. With non-count nouns we use much, a little, little and less: much rain, a little honey, less sugar. Words such as some, any, a lot of and plenty of work with both kinds.",
      "There is a difference in meaning between few and a few, and between little and a little. A few and a little are positive: they mean there is some, and it is enough. Few and little are negative: they mean almost none. Mama Kioko says, 'I have a little flour, so I can bake chapati' (enough). She also says, 'I have little flour, so I cannot bake' (not enough).",
      "Many and much are mostly used in questions and negative sentences: How much milk is left? There are not many eggs. In positive sentences we usually prefer a lot of: There are a lot of eggs. Remember that some nouns can be both: 'a paper' (a newspaper) is a count noun, but 'paper' for writing is non-count.",
    ],
    keyFacts: [
      {
        title: "Count nouns",
        statement: "Use many, a few, few and fewer: many books, fewer cars.",
      },
      {
        title: "Non-count nouns",
        statement:
          "Use much, a little, little and less: much water, less noise.",
      },
      {
        title: "Positive and negative",
        statement:
          "A few and a little mean some. Few and little mean hardly any.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct word: 'There is too (many / much) traffic on Mombasa Road.'",
      diagram: quantifierTable(false),
      steps: [
        "Find the noun: traffic.",
        "Traffic cannot be counted (we do not say two traffics), so it is non-count.",
        "Non-count nouns take much, not many.",
      ],
      answer: "much",
    },
    commonMistakes: [
      "Saying 'less pupils' instead of 'fewer pupils'",
      "Making non-count nouns plural: 'advices', 'furnitures', 'informations'",
      "Mixing up few (almost none) and a few (some)",
    ],
    realLifeLink:
      "When you ask a shopkeeper, 'How many tomatoes are left and how much sugar do you have?', you are using both kinds of quantifier correctly.",
    diagrams: [
      quantifierTable(false),
      img(
        LANG_IMG.market,
        "A busy Kenyan market with fruit, vegetables and grain",
        "Mangoes and tomatoes are counted. Maize flour and rice are measured.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Matching quantifiers",
      statement:
        "Use many, few and fewer with count nouns, and much, little and less with non-count nouns.",
    },
    {
      kind: "definition",
      title: "Non-count noun",
      statement:
        "A noun that names something that is not counted one by one and has no plural form.",
    },
  ],
  questions: [
    vq({
      key: "eng9-count-1",
      difficulty: "foundation",
      prompt: "Which of these is a non-count noun?",
      answer: mcq(["Rice", "Banana", "Pupil", "Table"], 0),
      finalAnswer: "Rice",
      steps: [
        s(
          "Rice",
          "We cannot say two rices. The others can be counted: two bananas, two pupils, two tables.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-count-2",
      difficulty: "foundation",
      prompt: "Choose the correct word: 'We do not have ___ sugar left.'",
      answer: mcq(["much", "many", "few", "a few"], 0),
      finalAnswer: "much",
      steps: [
        s(
          "much",
          "Sugar is a non-count noun, and much is used in negative sentences with non-count nouns.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-count-3",
      difficulty: "standard",
      prompt:
        "Use the table. Which nouns do the quantifiers 'much, a little, little, less' go with?",
      diagram: quantifierTable(true),
      answer: mcq(
        [
          "Non-count nouns",
          "Count nouns",
          "Proper nouns only",
          "Plural nouns only",
        ],
        0,
      ),
      finalAnswer: "Non-count nouns",
      steps: [
        s(
          "Non-count nouns",
          "Much, a little, little and less measure amounts, so they go with non-count nouns.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-count-4",
      difficulty: "standard",
      prompt:
        "Choose the correct word: 'Wambui scored ___ marks than her brother.'",
      answer: mcq(["fewer", "less", "little", "much"], 0),
      finalAnswer: "fewer",
      steps: [
        s("Marks can be counted", "Marks is a plural count noun.", "M1"),
        s(
          "fewer",
          "Fewer is the comparative of few and is used with count nouns.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-count-5",
      difficulty: "standard",
      prompt:
        "Read the passage. Which highlighted quantifier is followed by a count noun?",
      diagram: passage(
        "prose",
        [
          "Mr Otieno went to the market and bought [a few] oranges and [a little] honey. He wanted to make a sweet drink for his children.",
        ],
        { title: "At the market" },
      ),
      answer: mcq(["a few", "a little", "Both of them", "Neither of them"], 0),
      finalAnswer: "a few",
      steps: [
        s(
          "Oranges can be counted",
          "A few goes with the count noun oranges.",
          "M1",
        ),
        s(
          "Honey cannot be counted",
          "A little goes with the non-count noun honey, so the answer is a few.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-count-6",
      difficulty: "advanced",
      prompt: "Which sentence is correct?",
      answer: mcq(
        [
          "Fewer pupils came to school because there was too much rain.",
          "Less pupils came to school because there was too many rain.",
          "Fewer pupils came to school because there was too many rain.",
          "Less pupils came to school because there was too much rain.",
        ],
        0,
      ),
      finalAnswer:
        "Fewer pupils came to school because there was too much rain.",
      steps: [
        s("Pupils is a count noun", "So we need fewer, not less.", "M1"),
        s("Rain is non-count", "So we need much, not many.", "M1"),
        s(
          "Combine both choices",
          "Only the first sentence has fewer and much.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Relative and interrogative pronouns                             */
/* ------------------------------------------------------------------ */

const relativeInterrogative = makeConcept({
  slug: "e9-relative-interrogative-pronouns",
  title: "Relative and interrogative pronouns",
  summary:
    "Who, whom, whose and which join ideas or ask questions. Learn which one fits a sentence.",
  lesson: {
    objectives: [
      "Use who, whom, whose, which and that as relative pronouns",
      "Use who, whom, whose, which and what to ask questions",
      "Use a decision chart to choose the correct pronoun",
    ],
    explanation: [
      "A relative pronoun joins a describing clause to a noun. In 'The woman who sells vegetables is my aunt', the word who stands for the woman and links the clause 'sells vegetables' to her. The main relative pronouns are who, whom, whose, which and that.",
      "Use who for a person doing the action (the subject): 'The boy who won the race is Kiprono.' Use whom for a person receiving the action (the object): 'The teacher whom we met was kind.' Use whose to show ownership: 'The girl whose bag was lost reported to the office.' Use which for animals and things, and that for people or things in sentences that do not need commas.",
      "Interrogative pronouns ask questions: Who cleaned the compound? Whom did you invite? Whose book is this? Which key opens the gate? What is your name? Which is used when there is a limited choice, while what is used when the choice is open.",
      "When a relative clause gives extra information, we put commas around it: 'The mango tree, which stands near the gate, gives us shade.' When the clause is necessary to know who or what we mean, no commas are used: 'The girl who sits near me is called Achieng.' The decision chart helps you pick the right word step by step.",
    ],
    keyFacts: [
      {
        title: "Who and whom",
        statement:
          "Who is the subject (who sings). Whom is the object (whom we met).",
      },
      {
        title: "Whose",
        statement: "Whose shows that something belongs to someone.",
      },
      {
        title: "Which",
        statement:
          "Which is for animals and things, and for a choice among a few.",
      },
    ],
    workedExample: {
      problem: "Complete: 'The boy ___ bicycle was stolen is crying.'",
      diagram: whoWhichWhoseTree(false),
      steps: [
        "Does the pronoun stand for a person? Yes (the boy).",
        "Does it show ownership? Yes, the bicycle belongs to the boy.",
        "The chart leads to whose.",
      ],
      answer: "whose",
    },
    commonMistakes: [
      "Using which for people: 'the girl which won'",
      "Using who instead of whose to show ownership",
      "Forgetting commas around extra information in a relative clause",
    ],
    realLifeLink:
      "In an interview you may hear 'Whom did you work for?' or 'Which subject do you enjoy most?' Using the right pronoun makes you sound clear and confident.",
    diagrams: [whoWhichWhoseTree(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Who, whom, whose, which",
      statement:
        "Who is a person subject, whom is a person object, whose shows ownership, and which is for things and animals.",
    },
  ],
  questions: [
    vq({
      key: "eng9-relpro-1",
      difficulty: "foundation",
      prompt:
        "Choose the correct word: 'The woman ___ sells vegetables is my aunt.'",
      answer: mcq(["who", "which", "whose", "whom"], 0),
      finalAnswer: "who",
      steps: [
        s(
          "who",
          "The woman is a person and she does the action of selling, so who is the subject pronoun.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-relpro-2",
      difficulty: "foundation",
      prompt:
        "Complete the question: '___ book is this? It belongs to Achieng.'",
      answer: mcq(["Whose", "Who", "Which", "Whom"], 0),
      finalAnswer: "Whose",
      steps: [
        s(
          "Whose",
          "The book belongs to Achieng, so we ask about ownership with whose.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-relpro-3",
      difficulty: "standard",
      prompt:
        "Use the decision chart. Complete: 'The girl ___ bag was stolen reported to the teacher.'",
      diagram: whoWhichWhoseTree(false),
      answer: mcq(["whose", "who", "whom", "which"], 0),
      finalAnswer: "whose",
      steps: [
        s(
          "A person, and the bag belongs to her",
          "The chart goes from person to ownership.",
          "M1",
        ),
        s("whose", "Ownership leads to whose.", "A1"),
      ],
    }),
    vq({
      key: "eng9-relpro-4",
      difficulty: "standard",
      prompt:
        "Choose the correct word: 'She is the teacher to ___ I gave the letter.'",
      answer: mcq(["whom", "who", "whose", "which"], 0),
      finalAnswer: "whom",
      steps: [
        s(
          "The teacher receives the letter",
          "She is the object, and the pronoun follows the preposition to.",
          "M1",
        ),
        s("whom", "After a preposition we use whom.", "A1"),
      ],
    }),
    vq({
      key: "eng9-relpro-5",
      difficulty: "standard",
      prompt:
        "Read the dialogue. Which highlighted word is a relative pronoun joining a describing clause to a noun?",
      diagram: passage(
        "dialogue",
        [
          "Mama Atieno: [Who] cleaned the compound?",
          "Kamau: It was my sister, [who] always wakes up early.",
          "Mama Atieno: [Which] broom did she use?",
        ],
        { title: "Morning chores" },
      ),
      answer: mcq(
        [
          "The who in Kamau's reply",
          "The Who in Mama Atieno's first line",
          "The Which in her second line",
          "None of them",
        ],
        0,
      ),
      finalAnswer: "The who in Kamau's reply",
      steps: [
        s(
          "Kamau's who joins 'always wakes up early' to sister",
          "It is a relative pronoun.",
          "M1",
        ),
        s(
          "The other two words start questions",
          "Who and Which in Mama Atieno's lines are interrogative pronouns.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-relpro-6",
      difficulty: "advanced",
      prompt: "Which sentence uses the pronouns and commas correctly?",
      answer: mcq(
        [
          "The mango tree, which stands near the gate, gives us shade.",
          "The mango tree, who stands near the gate, gives us shade.",
          "The girl which won the race is my cousin.",
          "The man whom lives next door is a doctor.",
        ],
        0,
      ),
      finalAnswer:
        "The mango tree, which stands near the gate, gives us shade.",
      steps: [
        s("A tree is a thing", "So which is correct, not who.", "M1"),
        s(
          "The clause gives extra information",
          "It is placed between commas.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Modal auxiliaries                                               */
/* ------------------------------------------------------------------ */

const modals = makeConcept({
  slug: "e9-modal-auxiliaries",
  title: "Modal auxiliaries",
  summary:
    "Modal verbs such as can, may, must and should show ability, permission, duty, advice and possibility.",
  lesson: {
    objectives: [
      "Name the main modal auxiliaries and their meanings",
      "Use modals for ability, permission, obligation, advice and possibility",
      "Choose between must, should and might in sentences",
    ],
    explanation: [
      "A modal auxiliary is a helping verb that adds meaning to the main verb. The main modals are can, could, may, might, must, shall, should, will, would and ought to. A modal is followed by the base form of the verb with no -s, -ed or -ing: she can swim, not she can swims.",
      "Can and could show ability: Njeri can swim, and she could swim when she was six. May and could are used to ask permission politely: May I borrow your ruler? Might and may show a small chance: It might rain this afternoon. The less sure we are, the weaker the modal we choose.",
      "Must shows strong duty or strong certainty: Pupils must wear uniform. The lights are off, so they must have left. Should and ought to give advice: You should drink more water. Have to is like must but comes from outside rules: We have to be at school by 7.30 am. Must not shows prohibition, while need not shows something is not necessary.",
      "Will and would talk about the future and make polite requests: Would you close the door, please? To make a modal negative, add not after it: cannot, may not, must not, should not. We do not use do or does with modals in questions: we say Can you help? not Do you can help?",
    ],
    keyFacts: [
      {
        title: "Form",
        statement: "Modal + base verb: she must go, they should wait.",
      },
      {
        title: "Strength",
        statement: "Must is strong, should is advice, might is a small chance.",
      },
      {
        title: "Questions",
        statement: "Put the modal first: May I come in? Should we leave now?",
      },
    ],
    workedExample: {
      problem:
        "Which modal completes the sentence? 'You ___ wear a seat belt. It is the law.'",
      diagram: modalTable(false),
      steps: [
        "The sentence talks about a law, so the duty is strong.",
        "Strong duty is shown by must.",
      ],
      answer: "must",
    },
    commonMistakes: [
      "Adding -s or to after a modal: 'she cans swim', 'he must to go'",
      "Using do in questions: 'Do you can help me?'",
      "Using must when advice is meant: 'You must try the new book' instead of should",
    ],
    realLifeLink:
      "School notices, road signs and library rules are full of modals: 'Visitors must report to the office' and 'You may borrow two books.'",
    diagrams: [
      modalTable(false),
      img(
        LANG_IMG.library,
        "Pupils reading in a school library",
        "Library rules use modals: you must be quiet, you may borrow two books.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Modal verb form",
      statement:
        "A modal auxiliary is followed by the base form of the main verb.",
    },
  ],
  questions: [
    vq({
      key: "eng9-modal-1",
      difficulty: "foundation",
      prompt:
        "Choose the best modal: 'You ___ wear a seat belt. It is the law.'",
      answer: mcq(["must", "might", "could", "may"], 0),
      finalAnswer: "must",
      steps: [
        s("must", "A law is a strong duty, which is shown by must.", "B1"),
      ],
    }),
    vq({
      key: "eng9-modal-2",
      difficulty: "foundation",
      prompt:
        "In the question 'May I borrow your pen?' what does the modal 'may' express?",
      answer: mcq(
        ["Asking for permission", "Ability", "A strong duty", "A prohibition"],
        0,
      ),
      finalAnswer: "Asking for permission",
      steps: [
        s(
          "Asking for permission",
          "May is used to ask politely whether something is allowed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-modal-3",
      difficulty: "standard",
      prompt:
        "Use the table. What do the modals 'should' and 'ought to' express?",
      diagram: modalTable(true),
      answer: mcq(["Advice", "Ability", "A prohibition", "A small chance"], 0),
      finalAnswer: "Advice",
      steps: [
        s(
          "Advice",
          "Should and ought to tell someone what is a good idea.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-modal-4",
      difficulty: "standard",
      prompt:
        "Choose the correct modal: 'Wanjiku ___ swim when she was five years old.'",
      answer: mcq(["could", "can", "must", "should"], 0),
      finalAnswer: "could",
      steps: [
        s(
          "The time is in the past",
          "The sentence says when she was five.",
          "M1",
        ),
        s("could", "Could is the past form of can for ability.", "A1"),
      ],
    }),
    vq({
      key: "eng9-modal-5",
      difficulty: "standard",
      prompt:
        "Read the notice. Which highlighted modal gives advice rather than a rule?",
      diagram: passage(
        "notice",
        [
          "SCHOOL LIBRARY NOTICE",
          "Pupils [must] return books within two weeks.",
          "You [should] handle the books carefully.",
          "Pupils [may] borrow two books at a time.",
          "Food [must not] be eaten inside the library.",
        ],
        { title: "Library notice" },
      ),
      answer: mcq(["should", "must", "may", "must not"], 0),
      finalAnswer: "should",
      steps: [
        s(
          "Should suggests what is good to do",
          "It does not set a rule that is punished if broken.",
          "M1",
        ),
        s(
          "The others are rules or permission",
          "Must and must not are rules and may gives permission.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-modal-6",
      difficulty: "advanced",
      prompt:
        "Which sentence shows that the speaker is only slightly sure about the weather?",
      answer: mcq(
        [
          "It might rain tonight.",
          "It must rain tonight.",
          "It will rain tonight.",
          "It has to rain tonight.",
        ],
        0,
      ),
      finalAnswer: "It might rain tonight.",
      steps: [
        s(
          "Compare the strength of each modal",
          "Must, will and has to show strong certainty.",
          "M1",
        ),
        s("Might", "Might shows only a small chance.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Present perfect and past perfect aspect                         */
/* ------------------------------------------------------------------ */

const perfectAspect = makeConcept({
  slug: "e9-present-past-perfect",
  title: "Present perfect and past perfect aspect",
  summary:
    "Use have/has + past participle for the present perfect, and had + past participle for the past perfect.",
  lesson: {
    objectives: [
      "Form the present perfect with have or has and the past participle",
      "Form the past perfect with had and the past participle",
      "Choose between simple past, present perfect and past perfect using time words",
    ],
    explanation: [
      "The present perfect links the past to now. We form it with have or has and the past participle: 'Kamau has gone to Kisumu.' It is used for something that happened at an unstated time in the past, for something that began in the past and continues, and for a recent action with a result now: 'I have finished my homework, so I can play.' Time words such as already, just, yet, ever, since and for go with it.",
      "The past perfect is formed with had and the past participle: 'The bus had left before we arrived.' It shows the earlier of two past actions. The bus left first, then we arrived. Time words such as before, after and by the time often appear with it. If only one action is in the past, use the simple past instead.",
      "The past participle of regular verbs ends in -ed (finished, walked). Irregular verbs must be learned: write, written; eat, eaten; go, gone; see, seen. Do not confuse the simple past and the past participle: we say 'I have seen him', not 'I have saw him'.",
      "Do not use the present perfect with a finished time such as yesterday, last year or in 2020. Say 'She visited Lamu last year', not 'She has visited Lamu last year.' Use the tense tool below to change the subject and tense and watch how the verb phrase changes on the timeline.",
    ],
    keyFacts: [
      {
        title: "Present perfect",
        statement: "has or have + past participle: She has written a letter.",
      },
      {
        title: "Past perfect",
        statement: "had + past participle: The bus had left before we arrived.",
      },
      {
        title: "Finished time",
        statement: "With yesterday or last year, use the simple past.",
      },
    ],
    workedExample: {
      problem:
        "Complete: 'By the time we reached the stage, the matatu ___ (leave).'",
      diagram: timeWordsTable,
      steps: [
        "Two past actions are mentioned: the matatu leaving and us reaching the stage.",
        "The matatu left first, so we need the past perfect.",
        "Past perfect = had + past participle of leave (left).",
      ],
      answer: "had left",
    },
    commonMistakes: [
      "Using has with plural subjects or have with singular: 'The boys has gone'",
      "Using the present perfect with a finished time: 'We have met yesterday'",
      "Using the past form instead of the participle: 'I have wrote'",
    ],
    realLifeLink:
      "News reports say, 'The government has announced new exam dates.' Storytellers say, 'By the time the lion woke up, the hare had escaped.'",
    diagrams: [
      tenseSim(
        { base: "write", past: "wrote", participle: "written" },
        "Achieng",
        "presentPerfect",
        {
          rest: "a letter to the principal",
          caption:
            "Change the subject and tense to see the present perfect form.",
        },
      ),
      tenseSim(
        { base: "leave", past: "left", participle: "left" },
        "the matatu",
        "pastPerfect",
        {
          rest: "before we reached the stage",
          caption: "The past perfect shows the earlier past action.",
        },
      ),
      participleTable,
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Present perfect",
      statement: "have or has + past participle",
    },
    {
      kind: "formula",
      title: "Past perfect",
      statement: "had + past participle",
    },
  ],
  questions: [
    vq({
      key: "eng9-perfect-1",
      difficulty: "foundation",
      prompt:
        "Choose the correct verb phrase: 'I ___ my homework, so now I can play.'",
      answer: mcq(
        ["have finished", "had finished", "finish", "was finishing"],
        0,
      ),
      finalAnswer: "have finished",
      steps: [
        s(
          "have finished",
          "The action is complete and has a result now, so the present perfect is used.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-perfect-2",
      difficulty: "foundation",
      prompt:
        "The timeline shows the present perfect of 'go' for Kamau. Which verb phrase completes 'Kamau ___ to Kisumu'?",
      diagram: tenseSim(
        { base: "go", past: "went", participle: "gone" },
        "Kamau",
        "presentPerfect",
        { rest: "to Kisumu", interactive: false, hideResult: true },
      ),
      answer: mcq(["has gone", "have gone", "had gone", "went"], 0),
      finalAnswer: "has gone",
      steps: [
        s(
          "has gone",
          "Kamau is singular, so we use has plus the participle gone.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-perfect-3",
      difficulty: "standard",
      prompt:
        "The timeline shows the past perfect of 'leave'. Which verb phrase completes 'The bus ___ before we reached the stage'?",
      diagram: tenseSim(
        { base: "leave", past: "left", participle: "left" },
        "the bus",
        "pastPerfect",
        {
          rest: "before we reached the stage",
          interactive: false,
          hideResult: true,
        },
      ),
      answer: mcq(["had left", "has left", "was leaving", "leaved"], 0),
      finalAnswer: "had left",
      steps: [
        s(
          "The bus left before another past action",
          "So the past perfect is needed.",
          "M1",
        ),
        s("had left", "Past perfect is had plus the participle left.", "A1"),
      ],
    }),
    vq({
      key: "eng9-perfect-4",
      difficulty: "standard",
      prompt: "Which sentence uses the past perfect correctly?",
      answer: mcq(
        [
          "By the time Mum arrived, we had cleaned the house.",
          "By the time Mum arrived, we have cleaned the house.",
          "By the time Mum arrived, we has cleaned the house.",
          "By the time Mum arrived, we had clean the house.",
        ],
        0,
      ),
      finalAnswer: "By the time Mum arrived, we had cleaned the house.",
      steps: [
        s(
          "The cleaning happened before Mum arrived",
          "So had plus the participle is needed.",
          "M1",
        ),
        s("had cleaned", "Only the first sentence has had cleaned.", "A1"),
      ],
    }),
    vq({
      key: "eng9-perfect-5",
      difficulty: "standard",
      prompt:
        "Read the passage. Which highlighted phrase shows an action finished before another past action?",
      diagram: passage(
        "prose",
        [
          "Wanjala [had saved] KSh 2,000 before the price of the bicycle went up. Today he [has bought] it and is riding to school.",
        ],
        { title: "A new bicycle" },
      ),
      answer: mcq(["had saved", "has bought", "went up", "is riding"], 0),
      finalAnswer: "had saved",
      steps: [
        s(
          "Saving came before the price rise",
          "The earlier past action is in the past perfect.",
          "M1",
        ),
        s("had saved", "Has bought is present perfect, linked to now.", "A1"),
      ],
    }),
    vq({
      key: "eng9-perfect-6",
      difficulty: "advanced",
      prompt: "Use the table of time words. Which sentence is correct?",
      diagram: timeWordsTable,
      answer: mcq(
        [
          "She visited Lamu last year.",
          "She has visited Lamu last year.",
          "She have visited Lamu last year.",
          "She has visit Lamu last year.",
        ],
        0,
      ),
      finalAnswer: "She visited Lamu last year.",
      steps: [
        s(
          "Last year is a finished time",
          "The present perfect cannot be used with it.",
          "M1",
        ),
        s(
          "Use the simple past: visited",
          "The table links last year to the simple past.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Phrasal verbs                                                   */
/* ------------------------------------------------------------------ */

const phrasalVerbs = makeConcept({
  slug: "e9-phrasal-verbs",
  title: "Phrasal verbs",
  summary:
    "A phrasal verb is a verb plus a small word such as up, off or into. Together they have a special meaning.",
  lesson: {
    objectives: [
      "Say what a phrasal verb is",
      "Work out the meaning of common phrasal verbs from context",
      "Place the object correctly in separable phrasal verbs",
    ],
    explanation: [
      "A phrasal verb is made of a verb and an adverb or preposition, such as look after, give up, call off and set off. The meaning of the whole phrase is often different from the meaning of the words alone. 'Look' is about seeing, but 'look after' means take care of.",
      "Many phrasal verbs are used every day. Wafula looks after his goats (takes care of them). The match was called off (cancelled) because of rain. We set off (began our journey) at dawn. I ran into (met by chance) my cousin at the stage. Do not give up (stop trying) on your dreams.",
      "Some phrasal verbs take an object. If the verb is separable, a noun object can go in the middle or at the end: 'Switch the lights off' or 'Switch off the lights.' But a pronoun must go in the middle: 'Switch them off', never 'Switch off them.' Inseparable phrasal verbs such as look after and run into keep the two parts together: 'look after them', 'run into her'.",
      "Phrasal verbs are common in speech and informal writing. In formal writing you can often replace them with a single formal verb: 'call off' becomes 'cancel', 'set off' becomes 'depart', 'put up with' becomes 'tolerate'. Your dictionary lists phrasal verbs under the main verb.",
    ],
    keyFacts: [
      {
        title: "Meaning",
        statement:
          "The meaning of a phrasal verb is often new: give up means stop trying.",
      },
      {
        title: "Pronoun rule",
        statement:
          "With separable verbs, a pronoun goes between the two parts: switch them off.",
      },
      {
        title: "Formal writing",
        statement:
          "Replace many phrasal verbs with a single verb: call off = cancel.",
      },
    ],
    workedExample: {
      problem:
        "What does 'called off' mean in: 'The match was called off because of heavy rain'?",
      diagram: phrasalTable(false),
      steps: [
        "Look at the sentence: heavy rain stopped the match from happening.",
        "Check the table: call off means cancel.",
      ],
      answer: "Cancelled",
    },
    commonMistakes: [
      "Translating the words one by one instead of learning the whole meaning",
      "Putting a pronoun after the particle: 'switch off it'",
      "Using the wrong particle: 'look at' and 'look after' have different meanings",
    ],
    realLifeLink:
      "Instructions such as 'Switch off your phone', 'Fill in the form' and 'Hand in your books' all use phrasal verbs.",
    diagrams: [phrasalTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Phrasal verb",
      statement:
        "A verb combined with an adverb or preposition that has a meaning of its own.",
    },
  ],
  questions: [
    vq({
      key: "eng9-phrasal-1",
      difficulty: "foundation",
      prompt: "What does the phrasal verb 'look after' mean?",
      answer: mcq(["Take care of", "Look behind", "Search for", "Stare at"], 0),
      finalAnswer: "Take care of",
      steps: [
        s(
          "Take care of",
          "Look after means to care for someone or something.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-phrasal-2",
      difficulty: "foundation",
      prompt:
        "Choose the correct phrasal verb: 'The match was ___ because of heavy rain.'",
      answer: mcq(["called off", "called in", "called on", "called up"], 0),
      finalAnswer: "called off",
      steps: [s("called off", "Called off means cancelled.", "B1")],
    }),
    vq({
      key: "eng9-phrasal-3",
      difficulty: "standard",
      prompt: "Use the table. What does the phrasal verb 'give up' mean?",
      diagram: phrasalTable(true),
      answer: mcq(
        ["Stop trying", "Hand over a gift", "Wake up", "Begin a journey"],
        0,
      ),
      finalAnswer: "Stop trying",
      steps: [
        s(
          "Stop trying",
          "Do not give up on your dreams means do not stop trying.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-phrasal-4",
      difficulty: "standard",
      prompt:
        "Choose the correct word: 'She ran ___ her old classmate at the stage.' (met by chance)",
      answer: mcq(["into", "under", "between", "beside"], 0),
      finalAnswer: "into",
      steps: [
        s(
          "Meeting by chance",
          "The meaning needed is meet unexpectedly.",
          "M1",
        ),
        s("run into", "Only run into has that meaning.", "A1"),
      ],
    }),
    vq({
      key: "eng9-phrasal-5",
      difficulty: "standard",
      prompt:
        "Read the passage. Which highlighted phrasal verb means 'scolded'?",
      diagram: passage(
        "prose",
        [
          "Ochieng [woke up] early, [put on] his uniform and [set off] for school. On the way he ran into his teacher, who [told him off] for being late.",
        ],
        { title: "A late start" },
      ),
      answer: mcq(["told him off", "woke up", "put on", "set off"], 0),
      finalAnswer: "told him off",
      steps: [
        s("The teacher reacted to lateness", "Scolding is the reaction.", "M1"),
        s("told him off", "Tell off means to scold.", "A1"),
      ],
    }),
    vq({
      key: "eng9-phrasal-6",
      difficulty: "advanced",
      prompt:
        "The lights are on and you want to turn them off. Which sentence is correct?",
      answer: mcq(
        [
          "Please switch them off.",
          "Please switch off them.",
          "Please off switch them.",
          "Please switch them of.",
        ],
        0,
      ),
      finalAnswer: "Please switch them off.",
      steps: [
        s("Switch off is separable", "A pronoun must go in the middle.", "M1"),
        s(
          "switch them off",
          "Switch them off is the only correct order.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Simple, compound and complex sentences                          */
/* ------------------------------------------------------------------ */

const sentenceTypes = makeConcept({
  slug: "e9-simple-compound-complex",
  title: "Simple, compound and complex sentences",
  summary:
    "Sentences are built from clauses. Learn to tell and make simple, compound and complex sentences.",
  lesson: {
    objectives: [
      "Define a clause as a group of words with a subject and a verb",
      "Identify simple, compound and complex sentences",
      "Join sentences with coordinating and subordinating conjunctions",
    ],
    explanation: [
      "A clause is a group of words with a subject and a verb. An independent clause makes complete sense alone: 'The farmer harvested maize.' A dependent clause cannot stand alone: 'because the rains came'. A sentence is made from one or more clauses.",
      "A simple sentence has one independent clause: 'The farmer harvested maize.' It can still be long, for example 'The tired farmer harvested maize in the evening.' A compound sentence joins two independent clauses with a coordinating conjunction such as and, but, or and so, usually with a comma: 'The farmer harvested maize, and his wife sold it.'",
      "A complex sentence has one independent clause and at least one dependent clause. The dependent clause begins with a subordinating conjunction such as because, although, when, if, since, while or after: 'Because the rains came, the farmer harvested early.' When the dependent clause comes first, put a comma after it.",
      "Varying sentence types makes writing interesting. Use simple sentences for strong, clear points; compound sentences to link equal ideas; and complex sentences to show reasons, time, conditions and contrast. Use the tool to put the words of a complex sentence in order.",
    ],
    keyFacts: [
      { title: "Simple", statement: "One independent clause." },
      {
        title: "Compound",
        statement: "Two independent clauses joined by and, but, or, so.",
      },
      {
        title: "Complex",
        statement:
          "An independent clause plus a dependent clause that begins with because, although, if, when and similar words.",
      },
    ],
    workedExample: {
      problem:
        "What type of sentence is: 'I wanted to go, but it was raining'?",
      diagram: sentenceTypeTable(false),
      steps: [
        "Find the clauses: 'I wanted to go' and 'it was raining'.",
        "Both can stand alone, and they are joined by the coordinating conjunction but.",
      ],
      answer: "A compound sentence",
    },
    commonMistakes: [
      "Joining two independent clauses with only a comma (a run-on sentence)",
      "Writing a dependent clause alone as a sentence: 'Because it rained.'",
      "Using two conjunctions that clash: 'Although it rained, but we played'",
    ],
    realLifeLink:
      "In your KCSE and KJSEA compositions, mixing simple, compound and complex sentences shows examiners that you can write with variety and control.",
    diagrams: [
      sentenceTypeTable(false),
      sentenceSim(
        ["Although", "it", "was", "raining,", "we", "played", "football."],
        { hint: "A complex sentence: the dependent clause comes first." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Clause",
      statement: "A clause is a group of words with a subject and a verb.",
    },
  ],
  questions: [
    vq({
      key: "eng9-sentence-1",
      difficulty: "foundation",
      prompt: "Which of these is a simple sentence?",
      answer: mcq(
        [
          "The farmer harvested maize.",
          "The farmer harvested maize, and his wife sold it.",
          "Because the rains came, the farmer harvested early.",
          "The farmer harvested maize, but it was small.",
        ],
        0,
      ),
      finalAnswer: "The farmer harvested maize.",
      steps: [
        s(
          "One clause only",
          "The first sentence has one subject and one verb.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-sentence-2",
      difficulty: "foundation",
      prompt:
        "What type of sentence is this: 'I wanted to go, but it was raining'?",
      answer: mcq(["Compound", "Simple", "Complex", "Incomplete"], 0),
      finalAnswer: "Compound",
      steps: [
        s(
          "Two independent clauses joined by but",
          "That makes it a compound sentence.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-sentence-3",
      difficulty: "standard",
      prompt:
        "The words below are jumbled in the tool. Which is the correctly ordered sentence?",
      diagram: sentenceSim(
        ["Although", "it", "was", "raining,", "we", "played", "football."],
        { interactive: false },
      ),
      answer: mcq(
        [
          "Although it was raining, we played football.",
          "We although it was raining, played football.",
          "Played football although, it was raining we.",
          "It was raining although, football we played.",
        ],
        0,
      ),
      finalAnswer: "Although it was raining, we played football.",
      steps: [
        s(
          "Start with the dependent clause",
          "Although it was raining, comes first.",
          "M1",
        ),
        s("Add the independent clause", "we played football.", "A1"),
      ],
    }),
    vq({
      key: "eng9-sentence-4",
      difficulty: "standard",
      prompt:
        "Which word introduces the dependent clause in: 'We stayed home because the river had flooded'?",
      answer: mcq(["because", "We", "home", "had"], 0),
      finalAnswer: "because",
      steps: [
        s(
          "The dependent clause is 'because the river had flooded'",
          "It gives the reason and cannot stand alone.",
          "M1",
        ),
        s("because", "Because is the subordinating conjunction.", "A1"),
      ],
    }),
    vq({
      key: "eng9-sentence-5",
      difficulty: "standard",
      prompt:
        "Read the passage. Which highlighted word is a coordinating conjunction joining two independent clauses?",
      diagram: passage(
        "prose",
        [
          "Akinyi wanted to join the drama club, [but] she had no time. She promised to attend rehearsals [if] her chores were finished. [Although] she was shy, she wanted to act.",
        ],
        { title: "The drama club" },
      ),
      answer: mcq(["but", "if", "Although", "None of them"], 0),
      finalAnswer: "but",
      steps: [
        s(
          "But joins two full clauses",
          "Akinyi wanted to join the drama club and she had no time both stand alone.",
          "M1",
        ),
        s(
          "If and Although begin dependent clauses",
          "They are subordinating conjunctions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-sentence-6",
      difficulty: "advanced",
      prompt:
        "Which sentence combines 'The road was muddy.' and 'The bus was late.' into a complex sentence?",
      answer: mcq(
        [
          "The bus was late because the road was muddy.",
          "The road was muddy, so the bus was late.",
          "The road was muddy, and the bus was late.",
          "The road was muddy; the bus was late.",
        ],
        0,
      ),
      finalAnswer: "The bus was late because the road was muddy.",
      steps: [
        s(
          "A complex sentence needs a subordinating conjunction",
          "The only one is because.",
          "M1",
        ),
        s(
          "The others use so, and or a semicolon",
          "These join equal clauses and make compound sentences.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar9: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description:
        "Count and non-count nouns with quantifiers, and relative and interrogative pronouns.",
      concepts: [countNonCount, relativeInterrogative],
    },
    {
      slug: "verbs",
      title: "Verbs",
      description:
        "Modal auxiliaries and the present perfect and past perfect aspect.",
      concepts: [modals, perfectAspect],
    },
    {
      slug: "phrases-and-sentences",
      title: "Phrases and sentences",
      description: "Phrasal verbs, and simple, compound and complex sentences.",
      concepts: [phrasalVerbs, sentenceTypes],
    },
  ],
};
