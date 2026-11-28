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
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 3 English — expansion strand.
 * Covers NEW topics not in content.ts (nouns/verbs/adjectives, simple
 * composition): reading comprehension strategies, story elements,
 * vocabulary in context, letter writing, punctuation and dialogue,
 * and recounts and reports.
 * Question keys are prefixed "e3a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const marketStory = passage(
  "prose",
  [
    "Wanjiru lives in a small village near Kisumu.",
    "Every Saturday, she walks to the market with her grandmother.",
    "They sell fresh vegetables and sweet potatoes.",
    "One Saturday, heavy rain began to fall just as they were packing.",
    "Wanjiru quickly covered the vegetables with a big plastic sheet.",
    "Her grandmother smiled and said, 'You are a clever girl.'",
    "The rain stopped before sunset, and they sold everything.",
    "Wanjiru was happy because she had helped save their work.",
  ],
  { title: "Wanjiru and the Rain", caption: "A Grade 3 reading passage" },
);

const puppyStory = passage(
  "prose",
  [
    "Kiptoo found a small puppy behind the school fence.",
    "The puppy was thin and its fur was muddy.",
    "Kiptoo gave it some water and a piece of ugali.",
    "The puppy licked his hand and wagged its tail.",
    "Kiptoo asked his teacher if he could keep the puppy.",
    "The teacher said yes, and Kiptoo named it Ranger.",
    "Now Ranger sleeps under Kiptoo's bed every night.",
  ],
  { title: "The Lost Puppy", caption: "A story about Kiptoo and Ranger" },
);

const vocabPassage = passage(
  "prose",
  [
    "The [delighted] pupils cheered when the head teacher announced a sports day.",
    "Kamau was [enormous] at running, so he won the race easily.",
    "The [ancient] baobab tree near the field gave everyone shade.",
    "After the races, everyone was [exhausted] but very happy.",
    "They carried the trophy [proudly] back to class.",
  ],
  { title: "Sports Day", caption: "A passage with new words" },
);

const friendlyLetter = passage(
  "letter",
  [
    "Muthoni Kamau",
    "P.O. Box 12,",
    "Nakuru.",
    "",
    "Dear Muthoni,",
    "Thank you for your lovely card.",
    "We are all well here in Nairobi.",
    "My brother Kiprono is now in Grade 3 too.",
    "Please come and visit us during the holidays.",
    "",
    "Your cousin,",
    "Achieng",
  ],
  { title: "A Friendly Letter", caption: "Parts of a friendly letter" },
);

const dialoguePassage = passage(
  "dialogue",
  [
    "Teacher: 'Class, open your books to page ten.'",
    "Juma: 'Excuse me, Madam, I left my book at home.'",
    "Teacher: 'That is fine, Juma. You can share with Otieno.'",
    "Otieno: 'Come and sit here, Juma.'",
    "Juma: 'Thank you very much.'",
  ],
  { title: "In Class", caption: "A short dialogue" },
);

const storyElementsTable = table(
  ["Story part", "What it tells us"],
  [
    ["Characters", "The people or animals in the story"],
    ["Setting", "Where and when the story happens"],
    ["Problem", "The trouble in the story"],
    ["Solution", "How the problem is solved"],
  ],
  "Parts of a story",
);

const letterPartsTable = table(
  ["Part", "Example"],
  [
    ["Sender's address", "P.O. Box 12, Nakuru"],
    ["Date", "12 March"],
    ["Greeting", "Dear Muthoni,"],
    ["Body", "The message of the letter"],
    ["Closing and signature", "Your cousin, Achieng"],
  ],
  "Parts of a friendly letter",
);

const punctuationTable = table(
  ["Mark", "Name", "Use it"],
  [
    [",", "comma", "in a list, after a greeting or opening"],
    ['" "', "speech marks", "around the exact words someone says"],
    ["'", "apostrophe", "in contractions like don't and in possession like Kiptoo's"],
    [".", "full stop", "ends a telling sentence"],
  ],
  "Punctuation marks",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Reading Skills                                        */
/* ------------------------------------------------------------------ */

const comprehensionStrategies = makeConcept({
  slug: "comprehension-strategies",
  title: "Comprehension strategies",
  summary:
    "Find the main idea, pick out details, put events in order and answer why questions from a passage.",
  lesson: {
    objectives: [
      "Find the main idea of a short passage",
      "Pick out important details that support the main idea",
      "Put events in order and answer who, what, where and why questions",
    ],
    explanation: [
      "The main idea is what the whole passage is mostly about. It is like the big answer. The details are the small facts that support it — names, places, actions and reasons.",
      "To find the main idea, ask: what is this passage mostly about? Read the first and last sentences carefully; they often tell you the main idea. Then check that the details fit.",
      "Detail questions ask for one fact from the text. The answer is always IN the passage, not in your head. If you cannot find the answer, read the passage again slowly.",
      "Why questions ask for a reason. Look for words like 'because' or clues in the story. Also put events in order: what happened first, next and last?",
    ],
    keyFacts: [
      {
        title: "Main idea",
        statement: "What the whole passage is mostly about.",
      },
      {
        title: "Details",
        statement: "Small facts in the text that support the main idea.",
      },
      {
        title: "Answer in the text",
        statement: "Comprehension answers are found in the passage.",
      },
      {
        title: "Why questions",
        statement: "Look for reasons — words like 'because' give clues.",
      },
    ],
    workedExample: {
      problem: "What is the main idea of 'Wanjiru and the Rain'?",
      diagram: marketStory,
      steps: [
        "The passage is about Wanjiru helping at the market when it rains.",
        "Every sentence fits this one big idea.",
      ],
      answer: "Wanjiru helps her grandmother at the market and saves their vegetables from the rain.",
    },
    commonMistakes: [
      "Answering from memory instead of finding the answer in the text",
      "Picking a small detail as the main idea",
      "Skipping the passage and guessing the answer",
    ],
    realLifeLink:
      "You use comprehension skills when you read story books, instructions, notices and messages.",
    diagrams: [marketStory, img(LANG_IMG.library, "A child reading a book in the library")],
  },
  principles: [
    {
      kind: "definition",
      title: "Main idea",
      statement: "The main idea is what a whole passage is mostly about.",
    },
    {
      kind: "principle",
      title: "Evidence in the text",
      statement: "Every comprehension answer must come from words in the passage.",
    },
  ],
  questions: [
    q1(
      "e3a-comp-01",
      "foundation",
      "What is the main idea of a passage?",
      mcq(
        ["One small detail", "What the whole passage is mostly about", "The title only", "The last word"],
        1,
      ),
      "What the whole passage is mostly about",
      ["The main idea is the big answer for the whole text.", "Details support it; they are not the main idea."],
    ),
    q1(
      "e3a-comp-02",
      "foundation",
      "Where do you find the answer to a comprehension question?",
      mcq(["In your own head", "In the passage", "In the title only", "In the pictures"], 1),
      "In the passage",
      ["Comprehension answers are found in the text.", "Read again if you cannot find it."],
    ),
    q1(
      "e3a-comp-03",
      "foundation",
      "Who lives in a small village near Kisumu?",
      mcq(["Kiptoo", "Wanjiru", "Achieng", "Otieno"], 1),
      "Wanjiru",
      ["The first sentence says Wanjiru lives near Kisumu."],
      marketStory,
    ),
    q1(
      "e3a-comp-04",
      "foundation",
      "What do Wanjiru and her grandmother sell at the market?",
      mcq(["Books and pens", "Fresh vegetables and sweet potatoes", "Milk and bread", "Clothes and shoes"], 1),
      "Fresh vegetables and sweet potatoes",
      ["The passage says they sell fresh vegetables and sweet potatoes."],
      marketStory,
    ),
    q1(
      "e3a-comp-05",
      "foundation",
      "What happened just as Wanjiru and her grandmother were packing?",
      mcq(["The sun came out", "Heavy rain began to fall", "A customer arrived", "The market closed"], 1),
      "Heavy rain began to fall",
      ["One Saturday, heavy rain began to fall."],
      marketStory,
    ),
    q1(
      "e3a-comp-06",
      "foundation",
      "What did Wanjiru use to cover the vegetables?",
      mcq(["A jembe", "A big plastic sheet", "A banana leaf", "Her dress"], 1),
      "A big plastic sheet",
      ["She covered the vegetables with a big plastic sheet."],
      marketStory,
    ),
    q1(
      "e3a-comp-07",
      "standard",
      "Why was Wanjiru happy at the end of the story?",
      mcq(
        ["Because it rained all day", "Because she had helped save their work", "Because she won a prize", "Because school closed"],
        1,
      ),
      "Because she had helped save their work",
      ["She was happy because she had helped save their work."],
      marketStory,
    ),
    q1(
      "e3a-comp-08",
      "standard",
      "What is the best main idea of 'Wanjiru and the Rain'?",
      mcq(
        [
          "Wanjiru likes rain",
          "Wanjiru helps at the market and saves the vegetables from rain",
          "Grandmother sells sweet potatoes",
          "The market is in Kisumu",
        ],
        1,
      ),
      "Wanjiru helps at the market and saves the vegetables from rain",
      ["All the details fit this big idea.", "The other choices are only details."],
      marketStory,
    ),
    q1(
      "e3a-comp-09",
      "foundation",
      "Put the events in order. What happened FIRST?",
      mcq(
        [
          "Heavy rain began to fall",
          "Wanjiru covered the vegetables",
          "They walked to the market",
          "They sold everything",
        ],
        2,
      ),
      "They walked to the market",
      ["The story begins with Wanjiru walking to the market with her grandmother."],
      marketStory,
    ),
    q1(
      "e3a-comp-10",
      "standard",
      "Which sentence is a DETAIL, not the main idea?",
      mcq(
        [
          "Wanjiru helps at the market",
          "Wanjiru's grandmother smiled at her",
          "Wanjiru saves the vegetables",
          "The rain stopped before sunset",
        ],
        1,
      ),
      "Wanjiru's grandmother smiled at her",
      ["The smile is one small detail in the story.", "The main idea covers the whole passage."],
      marketStory,
    ),
    q1(
      "e3a-comp-11",
      "standard",
      "Which word shows the REASON Wanjiru was happy?",
      mcq(["because", "and", "but", "so"], 0),
      "because",
      ["The passage says she was happy 'because she had helped save their work'."],
      marketStory,
    ),
    q1(
      "e3a-comp-12",
      "advanced",
      "Which title best fits the passage 'Wanjiru and the Rain'?",
      mcq(
        [
          "A Day at School",
          "Saving the Harvest",
          "Kisumu Market Prices",
          "A Trip to the River",
        ],
        1,
      ),
      "Saving the Harvest",
      ["The passage is about saving the vegetables from rain.", "A good title matches the main idea."],
      marketStory,
    ),
    bq({
      key: "e3a-comp-13",
      difficulty: "standard",
      prompt: "Give ONE detail from the passage that supports the main idea.",
      answer: text([
        "Wanjiru covered the vegetables with a plastic sheet",
        "she covered the vegetables with a big plastic sheet",
        "they sold everything before sunset",
        "the rain stopped before sunset",
      ]),
      finalAnswer: "e.g. Wanjiru covered the vegetables with a plastic sheet",
      steps: [
        ["Find a small fact in the passage.", "e.g. the plastic sheet covering the vegetables.", "B1"],
        ["Check it supports the main idea.", "It shows Wanjiru saving their work from rain.", "A1"],
      ],
      notes: ["Accept any true detail from the passage."],
    }),
    bq({
      key: "e3a-comp-14",
      difficulty: "advanced",
      prompt: "Write the main idea of 'Wanjiru and the Rain' in one sentence.",
      answer: text([
        "Wanjiru helps her grandmother at the market and saves the vegetables from the rain",
        "a girl helps at the market when it rains",
      ]),
      finalAnswer: "Wanjiru helps at the market and saves their vegetables from the rain.",
      steps: [
        ["Ask what the whole passage is mostly about.", "Wanjiru helping at the market in the rain.", "B1"],
        ["Write one sentence covering all the details.", "Include Wanjiru, the market and saving the vegetables.", "A1"],
      ],
    }),
    bq({
      key: "e3a-comp-15",
      difficulty: "standard",
      prompt: "Number these events from the passage in the correct order: rain begins; they walk to the market; they sell everything; Wanjiru covers the vegetables.",
      answer: text([
        "walk to market, rain begins, cover vegetables, sell everything",
        "1 walk 2 rain 3 cover 4 sell",
      ]),
      finalAnswer: "walk to market → rain begins → cover vegetables → sell everything",
      steps: [
        ["Find the beginning of the story.", "They walk to the market first.", "B1"],
        ["Order the rest.", "Rain, covering, then selling.", "A1"],
      ],
    }),
    q1(
      "e3a-comp-16",
      "foundation",
      "What is a detail?",
      mcq(
        ["The whole story", "A small fact in the text", "The title", "A guess"],
        1,
      ),
      "A small fact in the text",
      ["Details are the small facts that support the main idea."],
    ),
    q1(
      "e3a-comp-17",
      "foundation",
      "Where does Wanjiru's story take place?",
      mcq(["In Nairobi", "Near Kisumu", "In Mombasa", "In Nakuru"], 1),
      "Near Kisumu",
      ["The passage says she lives in a small village near Kisumu."],
      marketStory,
    ),
    q1(
      "e3a-comp-18",
      "standard",
      "What did the grandmother say to Wanjiru?",
      mcq(
        ["'You are a clever girl.'", "'Go home now.'", "'The rain is heavy.'", "'Sell fast.'"],
        0,
      ),
      "'You are a clever girl.'",
      ["Her grandmother smiled and said, 'You are a clever girl.'"],
      marketStory,
    ),
    q1(
      "e3a-comp-19",
      "advanced",
      "If a question asks 'WHY did Wanjiru cover the vegetables?', which part of the passage gives the answer?",
      mcq(
        [
          "Because heavy rain began to fall",
          "Because she likes plastic",
          "Because her grandmother asked her to sell them",
          "Because the market was closing",
        ],
        0,
      ),
      "Because heavy rain began to fall",
      ["She covered them because heavy rain began to fall.", "The reason is in the text."],
      marketStory,
    ),
    q1(
      "e3a-comp-20",
      "foundation",
      "What is the BEST way to answer comprehension questions?",
      mcq(
        ["Guess quickly", "Read the passage again and find the answer", "Answer from memory", "Copy the title"],
        1,
      ),
      "Read the passage again and find the answer",
      ["The answer is always in the passage; read carefully to find it."],
    ),
  ],
});

const storyElements = makeConcept({
  slug: "story-elements",
  title: "Story elements",
  summary:
    "Identify the characters, setting, problem and solution in a story, and choose a good title.",
  lesson: {
    objectives: [
      "Name the characters and the setting of a story",
      "Find the problem and how it is solved",
      "Choose a title that matches the story",
    ],
    explanation: [
      "Every story has characters — the people or animals the story is about. In 'The Lost Puppy', the characters are Kiptoo and the puppy.",
      "The setting is where and when the story happens. Is it at school, at the market, in a village, at night or in the day? In 'The Lost Puppy', the setting is behind the school fence.",
      "The problem is the trouble or difficulty in the story. The solution is how the problem is solved. A puppy is lost and thin — that is the problem. Kiptoo feeds it and asks to keep it — that is the solution.",
      "A good title tells what the story is mostly about. 'The Lost Puppy' is a good title because the story is about finding and keeping a lost puppy.",
    ],
    keyFacts: [
      { title: "Characters", statement: "The people or animals in the story." },
      { title: "Setting", statement: "Where and when the story happens." },
      { title: "Problem", statement: "The trouble or difficulty in the story." },
      { title: "Solution", statement: "How the problem is solved at the end." },
    ],
    workedExample: {
      problem: "What is the problem in 'The Lost Puppy'?",
      diagram: storyElementsTable,
      steps: [
        "Read the story and find the trouble.",
        "A puppy is lost behind the school fence, thin and muddy.",
      ],
      answer: "A small, thin, muddy puppy is found lost behind the school fence.",
    },
    commonMistakes: [
      "Calling the setting the characters",
      "Mixing up the problem and the solution",
      "Choosing a title about only one small detail",
    ],
    realLifeLink:
      "When you retell a story to a friend, you mention the characters, where it happened and what went wrong and how it ended.",
    diagrams: [puppyStory, storyElementsTable, img(LANG_IMG.storyteller, "A storyteller sharing a tale")],
  },
  principles: [
    {
      kind: "definition",
      title: "Characters and setting",
      statement: "Characters are who is in the story; the setting is where and when it happens.",
    },
    {
      kind: "principle",
      title: "Problem and solution",
      statement: "Most stories have a problem that gets solved by the end.",
    },
  ],
  questions: [
    q1(
      "e3a-story-01",
      "foundation",
      "Who are the characters in a story?",
      mcq(["The places", "The people or animals in the story", "The title", "The ending"], 1),
      "The people or animals in the story",
      ["Characters are the people or animals the story is about."],
    ),
    q1(
      "e3a-story-02",
      "foundation",
      "What is the setting of a story?",
      mcq(["The characters", "Where and when the story happens", "The problem", "The moral"], 1),
      "Where and when the story happens",
      ["The setting tells the place and time of the story."],
    ),
    q1(
      "e3a-story-03",
      "foundation",
      "Who found the puppy in 'The Lost Puppy'?",
      mcq(["The teacher", "Kiptoo", "Ranger", "The head teacher"], 1),
      "Kiptoo",
      ["Kiptoo found a small puppy behind the school fence."],
      puppyStory,
    ),
    q1(
      "e3a-story-04",
      "foundation",
      "Where did Kiptoo find the puppy?",
      mcq(["In the market", "Behind the school fence", "At the river", "In his bedroom"], 1),
      "Behind the school fence",
      ["The first sentence says behind the school fence."],
      puppyStory,
    ),
    q1(
      "e3a-story-05",
      "foundation",
      "What did Kiptoo name the puppy?",
      mcq(["Bobo", "Ranger", "Kamau", "Lucky"], 1),
      "Ranger",
      ["The teacher said yes, and Kiptoo named it Ranger."],
      puppyStory,
    ),
    q1(
      "e3a-story-06",
      "foundation",
      "What was the puppy like when Kiptoo found it?",
      mcq(["Big and strong", "Thin and muddy", "Fat and clean", "Old and sick"], 1),
      "Thin and muddy",
      ["The puppy was thin and its fur was muddy."],
      puppyStory,
    ),
    q1(
      "e3a-story-07",
      "foundation",
      "What is the problem in 'The Lost Puppy'?",
      mcq(
        ["Kiptoo lost his pen", "A small lost puppy needs help", "The school fence broke", "The puppy barked loudly"],
        1,
      ),
      "A small lost puppy needs help",
      ["The problem is the thin, muddy puppy found lost."],
      puppyStory,
    ),
    q1(
      "e3a-story-08",
      "standard",
      "How did Kiptoo SOLVE the problem?",
      mcq(
        [
          "He took the puppy to the market",
          "He fed it, asked the teacher, and kept it",
          "He chased it away",
          "He called the police",
        ],
        1,
      ),
      "He fed it, asked the teacher, and kept it",
      ["He gave it water and food, asked the teacher, and named it Ranger."],
      puppyStory,
    ),
    q1(
      "e3a-story-09",
      "foundation",
      "What is the setting of 'The Lost Puppy'?",
      mcq(
        ["At the market on Saturday", "Behind the school fence", "In a village near Kisumu", "At the river"],
        1,
      ),
      "Behind the school fence",
      ["The puppy was found behind the school fence."],
      puppyStory,
    ),
    q1(
      "e3a-story-10",
      "standard",
      "Which is the BEST title for 'The Lost Puppy'?",
      mcq(
        ["Kiptoo's Teacher", "The School Fence", "The Lost Puppy", "Ugali and Water"],
        2,
      ),
      "The Lost Puppy",
      ["The title names the main thing the story is about."],
      puppyStory,
    ),
    q1(
      "e3a-story-11",
      "foundation",
      "The problem in a story is…",
      mcq(["the ending", "the trouble or difficulty", "the setting", "the title"], 1),
      "the trouble or difficulty",
      ["The problem is the trouble that happens in the story."],
      storyElementsTable,
    ),
    q1(
      "e3a-story-12",
      "foundation",
      "What did Kiptoo give the puppy to eat?",
      mcq(["Rice", "A piece of ugali", "Bread", "Fruit"], 1),
      "A piece of ugali",
      ["He gave it water and a piece of ugali."],
      puppyStory,
    ),
    q1(
      "e3a-story-13",
      "standard",
      "Where does Ranger sleep now?",
      mcq(["In the market", "Under Kiptoo's bed", "At school", "By the fence"], 1),
      "Under Kiptoo's bed",
      ["The last line says Ranger sleeps under Kiptoo's bed."],
      puppyStory,
    ),
    q1(
      "e3a-story-14",
      "advanced",
      "If a story starts 'Mama was baking mandazi when the power went off', what is the setting?",
      mcq(
        ["Mama's kitchen, during the day", "At school", "The market at night", "The farm"],
        0,
      ),
      "Mama's kitchen, during the day",
      ["The setting is where (kitchen) and when (daytime) it happens."],
    ),
    bq({
      key: "e3a-story-15",
      difficulty: "standard",
      prompt: "Name TWO characters in 'The Lost Puppy'.",
      answer: text(["Kiptoo and the puppy", "Kiptoo and Ranger", "Kiptoo and teacher"]),
      finalAnswer: "Kiptoo and the puppy (Ranger)",
      steps: [
        ["Find who is in the story.", "Kiptoo and the puppy.", "B1"],
        ["Name both correctly.", "Kiptoo and the puppy/Ranger.", "A1"],
      ],
      notes: ["The teacher also appears; accept any two correct characters."],
    }),
    bq({
      key: "e3a-story-16",
      difficulty: "standard",
      prompt: "Write the problem and the solution in 'The Lost Puppy'.",
      answer: text([
        "problem lost thin puppy solution Kiptoo feeds it and keeps it",
        "a puppy is lost Kiptoo helps it",
      ]),
      finalAnswer: "Problem: a lost, thin puppy. Solution: Kiptoo feeds it and keeps it.",
      steps: [
        ["Find the trouble in the story.", "A thin, muddy puppy is found lost.", "B1"],
        ["Find how it is solved.", "Kiptoo feeds it and asks to keep it.", "A1"],
      ],
    }),
    bq({
      key: "e3a-story-17",
      difficulty: "advanced",
      prompt: "Give a good title for this story idea: a girl finds a hen that lays gold eggs every morning.",
      answer: text([
        "The Hen with Gold Eggs",
        "The Golden Hen",
        "A Hen That Lays Gold",
        "The Magic Hen",
      ]),
      finalAnswer: "e.g. The Hen with Gold Eggs",
      steps: [
        ["Decide what the story is mostly about.", "A hen that lays gold eggs.", "B1"],
        ["Write a short title that matches.", "e.g. The Hen with Gold Eggs.", "A1"],
      ],
      notes: ["Accept any clear title that matches the story idea."],
    }),
    q1(
      "e3a-story-18",
      "foundation",
      "The setting tells…",
      mcq(["who is in the story", "where and when it happens", "what the problem is", "how it ends"], 1),
      "where and when it happens",
      ["Setting = place and time."],
    ),
    q1(
      "e3a-story-19",
      "standard",
      "What did the puppy do that showed it was happy?",
      mcq(
        ["It barked loudly", "It licked his hand and wagged its tail", "It ran away", "It slept all day"],
        1,
      ),
      "It licked his hand and wagged its tail",
      ["Licking and wagging show the puppy was happy."],
      puppyStory,
    ),
    q1(
      "e3a-story-20",
      "advanced",
      "Which part of a story comes LAST?",
      mcq(["The setting", "The characters", "The solution or ending", "The title"], 2),
      "The solution or ending",
      ["The ending solves the problem and finishes the story."],
      storyElementsTable,
    ),
  ],
});

const vocabularyInContext = makeConcept({
  slug: "vocabulary-in-context",
  title: "Vocabulary in context",
  summary:
    "Use context clues and synonyms to work out new words, and tell homophones apart.",
  lesson: {
    objectives: [
      "Use the words around a new word to guess its meaning",
      "Match synonyms — words with similar meanings",
      "Tell homophones — words that sound the same but mean different things — apart",
    ],
    explanation: [
      "A context clue is a hint in the sentence or passage that helps you guess a new word. If a sentence says 'The puppy was enormous, bigger than the goat', you can guess enormous means very big.",
      "A synonym is a word that means almost the same as another word. 'Happy' and 'glad' are synonyms. 'Big' and 'large' are synonyms. 'Begin' and 'start' are synonyms. Synonyms help you understand and describe things.",
      "A homophone is a word that sounds the same as another word but has a different meaning and spelling. 'There' (place), 'their' (belonging to them) and 'they're' (they are) sound the same. 'To', 'too' and 'two' also sound the same.",
      "To find a synonym, think of another word you could swap in without changing the meaning much. 'The cat is small' → 'The cat is tiny' works, so tiny is a synonym of small.",
    ],
    keyFacts: [
      {
        title: "Context clue",
        statement: "A hint in the text that helps you guess a word's meaning.",
      },
      {
        title: "Synonym",
        statement: "A word with almost the same meaning: big/large, happy/glad.",
      },
      {
        title: "Antonym",
        statement: "A word with the opposite meaning: big/small, hot/cold.",
      },
      {
        title: "Homophone",
        statement: "Words that sound the same but differ in meaning: there/their/they're.",
      },
    ],
    workedExample: {
      problem: "Use the context to find the meaning of 'ancient' in: 'The ancient baobab tree gave everyone shade.'",
      diagram: vocabPassage,
      steps: [
        "Look at the words around 'ancient'.",
        "A baobab is a very old, big tree — so ancient means very old.",
      ],
      answer: "very old",
    },
    commonMistakes: [
      "Guessing a word's meaning without reading the sentence around it",
      "Mixing up synonyms and antonyms",
      "Using the wrong homophone: 'their' for 'there'",
    ],
    realLifeLink:
      "You meet new words in story books and learn their meanings from the sentences around them.",
    diagrams: [vocabPassage, img(LANG_IMG.readingTree, "Children reading under a tree")],
  },
  principles: [
    {
      kind: "definition",
      title: "Context clue",
      statement: "The words around a new word help you work out what it means.",
    },
    {
      kind: "definition",
      title: "Synonym and homophone",
      statement: "A synonym means the same; a homophone sounds the same but means something different.",
    },
  ],
  questions: [
    q1(
      "e3a-vocab-01",
      "foundation",
      "What is a synonym?",
      mcq(
        ["A word that sounds the same", "A word with almost the same meaning", "A word with the opposite meaning", "A long word"],
        1,
      ),
      "A word with almost the same meaning",
      ["Synonyms mean almost the same: big/large, happy/glad."],
    ),
    q1(
      "e3a-vocab-02",
      "foundation",
      "What is a context clue?",
      mcq(
        ["A hint in the sentence that helps you guess a word", "A spelling rule", "A type of punctuation", "A story title"],
        0,
      ),
      "A hint in the sentence that helps you guess a word",
      ["The words around a new word give clues to its meaning."],
    ),
    q1(
      "e3a-vocab-03",
      "foundation",
      "Which word is a synonym of 'big'?",
      mcq(["small", "large", "tiny", "slow"], 1),
      "large",
      ["big and large mean almost the same."],
    ),
    q1(
      "e3a-vocab-04",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["happy and glad mean almost the same."],
    ),
    q1(
      "e3a-vocab-05",
      "foundation",
      "Which pair are homophones?",
      mcq(
        ["big and large", "there and their", "run and walk", "hot and cold"],
        1,
      ),
      "there and their",
      ["there and their sound the same but mean different things."],
    ),
    q1(
      "e3a-vocab-06",
      "standard",
      "In 'Kamau was enormous at running', what does 'enormous' mean?",
      mcq(["very big", "very fast", "very slow", "very small"], 0),
      "very big",
      ["The context — winning the race easily — suggests enormous means very big."],
      vocabPassage,
    ),
    q1(
      "e3a-vocab-07",
      "standard",
      "In 'The ancient baobab tree', what does 'ancient' mean?",
      mcq(["very new", "very tall", "very old", "very small"], 2),
      "very old",
      ["Baobab trees are known to live for hundreds of years, so ancient means very old."],
      vocabPassage,
    ),
    q1(
      "e3a-vocab-08",
      "standard",
      "In 'everyone was exhausted', what does 'exhausted' mean?",
      mcq(["very happy", "very tired", "very hungry", "very angry"], 1),
      "very tired",
      ["After the races, everyone was very tired but happy."],
      vocabPassage,
    ),
    q1(
      "e3a-vocab-09",
      "foundation",
      "Which word means the OPPOSITE of 'happy'?",
      mcq(["glad", "sad", "joyful", "delighted"], 1),
      "sad",
      ["sad is the opposite of happy."],
    ),
    q1(
      "e3a-vocab-10",
      "standard",
      "Which word is a synonym of 'begin'?",
      mcq(["end", "start", "stop", "finish"], 1),
      "start",
      ["begin and start mean almost the same."],
    ),
    q1(
      "e3a-vocab-11",
      "foundation",
      "Which sentence uses a homophone correctly?",
      mcq(
        ["Their going to school.", "There going to school.", "They're going to school.", "Theyre going to school."],
        2,
      ),
      "They're going to school.",
      ["They're = they are."],
    ),
    q1(
      "e3a-vocab-12",
      "standard",
      "'I have two pens and ___ want one.' Which word fits?",
      mcq(["to", "too", "two", "tow"], 1),
      "too",
      ["too means 'also' here — 'I want one too'."],
    ),
    q1(
      "e3a-vocab-13",
      "standard",
      "In 'The delighted pupils cheered', what does 'delighted' mean?",
      mcq(["very sad", "very pleased", "very tired", "very noisy"], 1),
      "very pleased",
      ["The pupils cheered, so they were very pleased."],
      vocabPassage,
    ),
    q1(
      "e3a-vocab-14",
      "advanced",
      "Which pair are NOT homophones?",
      mcq(["there/their", "to/too", "big/large", "two/too"], 2),
      "big/large",
      ["big and large are synonyms, not homophones — they do not sound the same."],
    ),
    bq({
      key: "e3a-vocab-15",
      difficulty: "standard",
      prompt: "Write a synonym for 'small'.",
      answer: text(["tiny", "little", "mini", "petite"]),
      finalAnswer: "e.g. tiny",
      steps: [
        ["Think of a word meaning almost the same.", "tiny or little work.", "B1"],
        ["Write one correct synonym.", "e.g. tiny.", "A1"],
      ],
      notes: ["Accept any reasonable synonym."],
    }),
    bq({
      key: "e3a-vocab-16",
      difficulty: "standard",
      prompt: "Use a context clue to explain what 'proudly' means in: 'They carried the trophy proudly back to class.'",
      answer: text([
        "in a proud way feeling pleased",
        "with pride feeling happy",
      ]),
      finalAnswer: "in a proud way — feeling pleased and happy",
      steps: [
        ["Read the words around 'proudly'.", "They won the trophy and carried it back.", "B1"],
        ["Guess the meaning.", "proudly = in a proud, pleased way.", "A1"],
      ],
    }),
    bq({
      key: "e3a-vocab-17",
      difficulty: "advanced",
      prompt: "Write a sentence using the homophone 'there' correctly.",
      answer: text([
        "there is a tree over there",
        "put it there please",
        "there are many pupils",
      ]),
      finalAnswer: "e.g. There is a tree over there.",
      steps: [
        ["Remember 'there' shows a place.", "It answers 'where?'.", "B1"],
        ["Write a correct sentence.", "Any sentence using there for a place.", "A1"],
      ],
      notes: ["Do not accept sentences using 'their' or 'they're' for a place meaning."],
    }),
    q1(
      "e3a-vocab-18",
      "foundation",
      "Which word is an ANTONYM of 'hot'?",
      mcq(["warm", "cold", "boiling", "scorching"], 1),
      "cold",
      ["cold is the opposite of hot."],
    ),
    q1(
      "e3a-vocab-19",
      "standard",
      "What does 'to' mean in 'We walked to school'?",
      mcq(["also", "in addition", "towards a place", "the number 2"], 2),
      "towards a place",
      ["to shows movement towards a place here."],
    ),
    q1(
      "e3a-vocab-20",
      "advanced",
      "In 'The children were exhausted after the long journey', which word is the BEST synonym for 'exhausted'?",
      mcq(["excited", "very tired", "very hungry", "very sleepy only"], 1),
      "very tired",
      ["Exhausted means very, very tired."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Writing and Speaking                                   */
/* ------------------------------------------------------------------ */

const letterWriting = makeConcept({
  slug: "letter-writing",
  title: "Letter writing",
  summary:
    "Write a friendly letter with the sender's address, date, greeting, body and closing.",
  lesson: {
    objectives: [
      "Name the parts of a friendly letter in order",
      "Write a short friendly letter to a friend or relative",
      "Use polite words like please and thank you",
    ],
    explanation: [
      "A friendly letter is a letter we write to people we know — friends, cousins, grandparents. It has parts in a set order: the sender's address at the top right, the date, the greeting, the body, and the closing with the signature.",
      "The greeting starts with 'Dear' and the person's name: 'Dear Muthoni,'. The body is the message — what you want to say. Keep it simple: how you are, news, and a kind question or wish.",
      "The closing comes after the body. Use 'Your friend', 'Your cousin' or 'Love' followed by your name. For example: 'Your cousin, Achieng'.",
      "Be polite in letters. Say 'please', 'thank you' and 'I hope you are well'. A friendly letter should sound warm, just like talking to the person.",
    ],
    keyFacts: [
      { title: "Sender's address", statement: "Your address, written at the top right." },
      { title: "Greeting", statement: "Starts with 'Dear' + name: 'Dear Muthoni,'" },
      { title: "Body", statement: "The message of the letter — what you want to say." },
      { title: "Closing", statement: "'Your friend/cousin' + your name at the end." },
    ],
    workedExample: {
      problem: "Put these letter parts in order: body, greeting, sender's address, closing.",
      diagram: letterPartsTable,
      steps: [
        "The address comes first at the top.",
        "Then the greeting, then the body, then the closing.",
      ],
      answer: "sender's address → greeting → body → closing",
    },
    commonMistakes: [
      "Forgetting the greeting 'Dear ...'",
      "Putting the closing before the body",
      "Writing the letter without a signature",
    ],
    realLifeLink:
      "You write friendly letters to grandparents and friends, and you receive cards and letters at home.",
    diagrams: [friendlyLetter, letterPartsTable, img(LANG_IMG.familyStory, "A family sharing stories together")],
  },
  principles: [
    {
      kind: "convention",
      title: "Letter order",
      statement:
        "A friendly letter goes: sender's address, date, greeting, body, closing, signature.",
    },
    {
      kind: "convention",
      title: "Greeting and closing",
      statement: "Start with 'Dear + name,' and end with a kind closing and your name.",
    },
  ],
  questions: [
    q1(
      "e3a-letter-01",
      "foundation",
      "Who do we write friendly letters to?",
      mcq(["The president", "People we know — friends and family", "Strangers only", "Nobody"], 1),
      "People we know — friends and family",
      ["Friendly letters go to people we know."],
    ),
    q1(
      "e3a-letter-02",
      "foundation",
      "How does a friendly letter greeting start?",
      mcq(["Hello there!", "Dear + name", "To whom it may concern", "Hi!"], 1),
      "Dear + name",
      ["The greeting starts with 'Dear' and the person's name."],
      letterPartsTable,
    ),
    q1(
      "e3a-letter-03",
      "foundation",
      "What comes FIRST in a friendly letter?",
      mcq(["The body", "The closing", "The sender's address", "The greeting"], 2),
      "The sender's address",
      ["The sender's address is written at the top right first."],
      letterPartsTable,
    ),
    q1(
      "e3a-letter-04",
      "foundation",
      "What is the BODY of a letter?",
      mcq(["The address", "The message you want to say", "The signature", "The date"], 1),
      "The message you want to say",
      ["The body holds the message of the letter."],
    ),
    q1(
      "e3a-letter-05",
      "foundation",
      "In the letter shown, who is the letter TO?",
      mcq(["Achieng", "Muthoni", "Kiprono", "The head teacher"], 1),
      "Muthoni",
      ["The address and greeting name Muthoni Kamau."],
      friendlyLetter,
    ),
    q1(
      "e3a-letter-06",
      "foundation",
      "Who wrote the letter shown?",
      mcq(["Muthoni", "Achieng", "Kiprono", "Mama"], 1),
      "Achieng",
      ["The closing says 'Your cousin, Achieng'."],
      friendlyLetter,
    ),
    q1(
      "e3a-letter-07",
      "foundation",
      "What does the writer ask Muthoni to do?",
      mcq(
        ["Send money", "Come and visit during the holidays", "Write a book", "Send a card"],
        1,
      ),
      "Come and visit during the holidays",
      ["The letter says 'Please come and visit us during the holidays.'"],
      friendlyLetter,
    ),
    q1(
      "e3a-letter-08",
      "standard",
      "Which is the correct ORDER of letter parts?",
      mcq(
        [
          "body → greeting → address → closing",
          "address → greeting → body → closing",
          "closing → body → greeting → address",
          "greeting → address → closing → body",
        ],
        1,
      ),
      "address → greeting → body → closing",
      ["Address first, then greeting, body, and closing last."],
      letterPartsTable,
    ),
    q1(
      "e3a-letter-09",
      "standard",
      "Which greeting is written correctly?",
      mcq(["dear muthoni", "Dear Muthoni,", "Dear, Muthoni", "DEAR MUTHONI"], 1),
      "Dear Muthoni,",
      ["'Dear' has a capital D, the name has a capital, and a comma ends it."],
    ),
    q1(
      "e3a-letter-10",
      "standard",
      "What should come after the body of the letter?",
      mcq(["The address", "The closing and signature", "The greeting", "The date"], 1),
      "The closing and signature",
      ["After the body comes 'Your friend/cousin' and the name."],
      letterPartsTable,
    ),
    q1(
      "e3a-letter-11",
      "foundation",
      "A polite word you can use in a letter is…",
      mcq(["rude", "please", "shut", "go"], 1),
      "please",
      ["'Please' makes requests polite."],
    ),
    q1(
      "e3a-letter-12",
      "standard",
      "Which closing is correct for a letter to a cousin?",
      mcq(["Your cousin,", "Bye,", "See you,", "From,"], 0),
      "Your cousin,",
      ["The closing shows who you are to the reader, then your name."],
    ),
    q1(
      "e3a-letter-13",
      "advanced",
      "Why does a friendly letter include the sender's address?",
      mcq(
        ["So the reader knows who sent it and where they live", "To fill space", "To show off", "It is not needed"],
        0,
      ),
      "So the reader knows who sent it and where they live",
      ["The address tells the reader who wrote the letter and where they are."],
    ),
    bq({
      key: "e3a-letter-14",
      difficulty: "foundation",
      prompt: "Write the greeting for a letter to your friend Baraka.",
      answer: text(["Dear Baraka,", "Dear Baraka", "dear baraka"]),
      finalAnswer: "Dear Baraka,",
      steps: [
        ["Start with 'Dear' and the name.", "Dear + Baraka.", "B1"],
        ["Add a capital and a comma.", "Dear Baraka,.", "A1"],
      ],
    }),
    bq({
      key: "e3a-letter-15",
      difficulty: "standard",
      prompt: "List the parts of a friendly letter in order.",
      answer: text([
        "address date greeting body closing signature",
        "sender's address date greeting body closing and signature",
      ]),
      finalAnswer: "sender's address → date → greeting → body → closing → signature",
      steps: [
        ["Recall the letter layout.", "Address at top, then date.", "B1"],
        ["List the rest in order.", "Greeting, body, closing, signature.", "A1"],
      ],
    }),
    bq({
      key: "e3a-letter-16",
      difficulty: "standard",
      prompt: "Write ONE sentence you could put in the body of a letter to your grandmother.",
      answer: text([
        "I hope you are well",
        "I am fine thank you",
        "please come and visit us",
        "we miss you very much",
      ]),
      finalAnswer: "e.g. I hope you are well.",
      steps: [
        ["Think of something kind to say.", "News, a question or a wish.", "B1"],
        ["Write one correct sentence.", "Any sensible friendly sentence.", "A1"],
      ],
      notes: ["Accept any appropriate friendly sentence."],
      diagram: sentenceSim(["I", "hope", "you", "are", "well."], {
        hint: "A polite sentence for the start of a letter body.",
        interactive: false,
        hideResult: true,
      }),
    }),
    bq({
      key: "e3a-letter-17",
      difficulty: "advanced",
      prompt: "Write the closing and signature for a letter from Wanjiru to her friend Achieng.",
      answer: text([
        "your friend Wanjiru",
        "your friend, Wanjiru",
        "love Wanjiru",
        "your cousin Wanjiru",
      ]),
      finalAnswer: "Your friend, Wanjiru",
      steps: [
        ["Choose a closing that fits the relationship.", "'Your friend' works for a friend.", "B1"],
        ["Add the sender's name.", "Wanjiru.", "A1"],
      ],
      notes: ["Accept 'Your friend', 'Love' or 'Your cousin' style closings with the name."],
    }),
    q1(
      "e3a-letter-18",
      "foundation",
      "In the letter, what is the DATE's job?",
      mcq(["To greet", "To show when the letter was written", "To sign", "To title"], 1),
      "To show when the letter was written",
      ["The date tells when the letter was written."],
      letterPartsTable,
    ),
    q1(
      "e3a-letter-19",
      "foundation",
      "Which part of the letter tells the reader the message?",
      mcq(["the address", "the greeting", "the body", "the date"], 2),
      "the body",
      ["The body is the message of the letter."],
      friendlyLetter,
    ),
    q1(
      "e3a-letter-20",
      "advanced",
      "Why do we write the sender's address at the top of a friendly letter?",
      mcq(
        [
          "So the reader knows who sent the letter and where they live",
          "To make the letter longer",
          "Because the teacher said so",
          "It is not really needed",
        ],
        0,
      ),
      "So the reader knows who sent the letter and where they live",
      ["The address tells the reader who wrote the letter and where they are."],
      letterPartsTable,
    ),
  ],
});

const punctuationDialogue = makeConcept({
  slug: "punctuation-and-dialogue",
  title: "Punctuation and dialogue",
  summary:
    "Use commas in lists and after greetings, speech marks for talking, and apostrophes in contractions and possession.",
  lesson: {
    objectives: [
      "Use commas to separate items in a list",
      "Use speech marks around the exact words someone says",
      "Use an apostrophe in contractions like don't and in possession like Kiptoo's",
    ],
    explanation: [
      "A comma (,) separates items in a list: 'I bought mangoes, bananas and oranges.' It also comes after a greeting in a letter: 'Dear Muthoni,'. In 'Hello, class', the comma comes after the greeting word.",
      "When someone speaks in a story, we use speech marks (also called quotation marks) around their exact words: Teacher said, 'Open your books.' The speech marks show these are the speaker's real words.",
      "An apostrophe (') does two jobs. In contractions it replaces missing letters: 'do not' becomes 'don't', 'it is' becomes 'it's', 'I will' becomes 'I'll'. In possession it shows something belongs to someone: 'Kiptoo's puppy' means the puppy belongs to Kiptoo.",
      "Punctuation makes writing clear. Without marks, 'Let's eat Grandma' sounds scary — with a comma: 'Let's eat, Grandma.' Marks change meaning!",
    ],
    keyFacts: [
      { title: "Comma", statement: "Separates list items and follows greetings: 'mangoes, bananas, oranges'." },
      { title: "Speech marks", statement: "' ' or \" \" go around the exact words someone says." },
      { title: "Apostrophe", statement: "In don't, it's, I'll (contractions) and Kiptoo's (possession)." },
      { title: "Dialogue", statement: "Talking between characters in a story or play." },
    ],
    workedExample: {
      problem: "Punctuate: teacher said open your books",
      diagram: punctuationTable,
      steps: [
        "These are the teacher's exact words, so use speech marks.",
        "Start with a capital and end the sentence properly.",
      ],
      answer: "Teacher said, 'Open your books.'",
    },
    commonMistakes: [
      "Forgetting commas between items in a list",
      "Leaving out speech marks around spoken words",
      "Using 'its' instead of 'it's' or 'their' for 'they're'",
    ],
    realLifeLink:
      "You read speech marks in story books and see commas in shopping lists, letters and messages.",
    diagrams: [punctuationTable, dialoguePassage, img(LANG_IMG.debate, "Pupils practising speaking and debating")],
  },
  principles: [
    {
      kind: "convention",
      title: "Commas in lists",
      statement: "Use a comma between items in a list: 'pens, books and rulers'.",
    },
    {
      kind: "convention",
      title: "Speech marks",
      statement: "Put speech marks around the exact words a person says.",
    },
  ],
  questions: [
    q1(
      "e3a-punct-01",
      "foundation",
      "Which sentence uses commas correctly in a list?",
      mcq(
        [
          "I bought mangoes bananas and oranges.",
          "I bought mangoes, bananas and oranges.",
          "I bought, mangoes bananas, and oranges.",
          "I bought mangoes bananas, and oranges.",
        ],
        1,
      ),
      "I bought mangoes, bananas and oranges.",
      ["A comma separates each item in the list."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-02",
      "foundation",
      "Which marks go around the exact words someone says?",
      mcq(["full stops", "speech marks", "commas only", "apostrophes only"], 1),
      "speech marks",
      ["Speech marks (quotation marks) show spoken words."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-03",
      "foundation",
      "Which contraction is written correctly?",
      mcq(["dont", "do'nt", "don't", "donot"], 2),
      "don't",
      ["The apostrophe replaces the missing 'o' in 'do not'."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-04",
      "foundation",
      "What does the apostrophe in 'Kiptoo's dog' show?",
      mcq(["a missing letter", "the dog belongs to Kiptoo", "a question", "a pause"], 1),
      "the dog belongs to Kiptoo",
      ["The apostrophe shows possession — the dog is Kiptoo's."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-05",
      "foundation",
      "Which sentence has speech marks used correctly?",
      mcq(
        [
          "Teacher said 'Open your books'",
          "Teacher said, \"Open your books.\"",
          "Teacher 'said open' your books.",
          "Teacher said open your books.",
        ],
        1,
      ),
      "Teacher said, \"Open your books.\"",
      ["Speech marks go around the exact words, after 'said,'."],
      dialoguePassage,
    ),
    q1(
      "e3a-punct-06",
      "standard",
      "Punctuate this list: 'My bag has a pen a ruler and an eraser.'",
      mcq(
        [
          "My bag has a pen, a ruler and an eraser.",
          "My bag has, a pen a ruler, and an eraser.",
          "My bag has a pen a ruler, and an eraser.",
          "My, bag has a pen a ruler and an eraser.",
        ],
        0,
      ),
      "My bag has a pen, a ruler and an eraser.",
      ["Commas separate the list items."],
    ),
    q1(
      "e3a-punct-07",
      "standard",
      "Which sentence uses 'its' or 'it's' correctly?",
      mcq(
        ["The dog wagged it's tail.", "Its raining today.", "The dog wagged its tail.", "Its a nice day."],
        2,
      ),
      "The dog wagged its tail.",
      ["'its' (no apostrophe) shows belonging; 'it's' means 'it is'."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-08",
      "foundation",
      "In the dialogue, who says 'Excuse me, Madam, I left my book at home.'?",
      mcq(["The teacher", "Juma", "Otieno", "The head teacher"], 1),
      "Juma",
      ["The speaker's name comes before the speech marks."],
      dialoguePassage,
    ),
    q1(
      "e3a-punct-09",
      "standard",
      "Where does the comma go in 'Hello class open your books'?",
      mcq(
        ["Hello, class, open your books.",
         "Hello class, open your books.",
         "Hello class open, your books.",
         "Hello class open your books."],
        0,
      ),
      "Hello, class, open your books.",
      ["A comma follows the greeting 'Hello' and sets off 'class'."],
    ),
    q1(
      "e3a-punct-10",
      "foundation",
      "What does 'I'll' mean?",
      mcq(["I will", "I all", "I well", "island"], 0),
      "I will",
      ["I'll is the contraction of 'I will'."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-11",
      "standard",
      "Which sentence shows possession correctly?",
      mcq(
        ["The girls bag is red.", "The girl's bag is red.", "The girls' bag is red for one girl.", "The girl bag is red."],
        1,
      ),
      "The girl's bag is red.",
      ["One girl owns the bag — use girl's with apostrophe."],
      punctuationTable,
    ),
    q1(
      "e3a-punct-12",
      "advanced",
      "Which sentence needs a comma to avoid confusion?",
      mcq(
        ["Let's eat grandma.", "Let's eat, grandma.", "Grandma let's eat.", "Eat grandma let's."],
        1,
      ),
      "Let's eat, grandma.",
      ["The comma shows we are speaking TO grandma, not eating her."],
    ),
    bq({
      key: "e3a-punct-13",
      difficulty: "standard",
      prompt: "Add commas to this list: 'For the party we need cups plates and spoons.'",
      answer: mcq(
        [
          "For the party we need cups, plates and spoons.",
          "For the party, we need cups plates, and spoons.",
          "For, the party we need cups, plates and spoons.",
          "For the party we need, cups plates and spoons.",
        ],
        0,
      ),
      finalAnswer: "For the party we need cups, plates and spoons.",
      steps: [
        ["Find the list items.", "cups, plates, spoons.", "B1"],
        ["Put a comma between each item.", "cups, plates and spoons.", "A1"],
      ],
    }),
    bq({
      key: "e3a-punct-14",
      difficulty: "standard",
      prompt: "Rewrite with speech marks: 'Mama said wash your hands before eating.'",
      answer: mcq(
        [
          "Mama said, 'Wash your hands before eating.'",
          "Mama said wash 'your hands' before eating.",
          "'Mama said' wash your hands before eating.",
          "Mama said, wash your hands before eating.",
        ],
        0,
      ),
      finalAnswer: "Mama said, 'Wash your hands before eating.'",
      steps: [
        ["Find the exact spoken words.", "Wash your hands before eating.", "B1"],
        ["Put speech marks around them after 'said,'.", "Mama said, 'Wash your hands before eating.'", "A1"],
      ],
    }),
    bq({
      key: "e3a-punct-15",
      difficulty: "advanced",
      prompt: "Write the full form of the contraction 'we've'.",
      answer: text(["we have", "we've = we have"]),
      finalAnswer: "we have",
      steps: [
        ["Find the missing letters.", "The apostrophe replaces 'ha'.", "B1"],
        ["Write the full form.", "we have.", "A1"],
      ],
    }),
    q1(
      "e3a-punct-16",
      "foundation",
      "Which word needs an apostrophe for possession?",
      mcq(["the dog", "Kiptoo's", "school", "market"], 1),
      "Kiptoo's",
      ["Kiptoo's shows the puppy belongs to Kiptoo."],
    ),
    q1(
      "e3a-punct-17",
      "standard",
      "What is WRONG in this sentence? 'I cant swim.'",
      mcq(
        ["Nothing is wrong", "cant should be can't — the apostrophe is missing", "swim should be swims", "I should be lowercase"],
        1,
      ),
      "cant should be can't — the apostrophe is missing",
      ["can't is a contraction of 'cannot/can not' and needs an apostrophe."],
    ),
    q1(
      "e3a-punct-18",
      "foundation",
      "In the dialogue, what does Juma say to the teacher?",
      mcq(
        ["'Open your books.'", "'Excuse me, Madam, I left my book at home.'", "'Thank you very much.'", "'Sit here, Juma.'"],
        1,
      ),
      "'Excuse me, Madam, I left my book at home.'",
      ["Juma's line explains he left his book at home."],
      dialoguePassage,
    ),
    q1(
      "e3a-punct-19",
      "advanced",
      "Which pair are homophones that are often confused in writing?",
      mcq(
        ["there and their", "big and large", "run and jog", "sun and moon"],
        0,
      ),
      "there and their",
      ["there and their sound the same but mean different things."],
    ),
    q1(
      "e3a-punct-20",
      "foundation",
      "A comma in a list comes…",
      mcq(
        ["only at the end", "between the items", "after every word", "never"],
        1,
      ),
      "between the items",
      ["Commas separate each item in a list."],
      punctuationTable,
    ),
  ],
});

const recountsReports = makeConcept({
  slug: "recounts-and-reports",
  title: "Recounts and reports",
  summary:
    "Write a personal recount of something that happened, and give simple information about a person, animal or thing.",
  lesson: {
    objectives: [
      "Write a recount of an event using time order words",
      "Use past time words like yesterday, last week and then",
      "Give simple information about a person, animal or place",
    ],
    explanation: [
      "A recount tells about something that already happened — a trip, a birthday, a match, a visit to grandma's. It uses time order: first, then, after that, finally. It also uses past time words: yesterday, last week, on Saturday, this morning.",
      "A recount usually has a beginning (when and where), the middle (what happened, step by step), and an end (how it finished or how you felt). Write in order so the reader can follow.",
      "A report gives information about a person, animal, place or thing. It is not a story — it lists facts: what it looks like, where it lives, what it eats. For example: 'The elephant is the biggest land animal. It lives in the wild. It eats grass and leaves.'",
      "When giving a talk or writing a report, speak or write clearly, one fact at a time. Start with the most important fact first.",
    ],
    keyFacts: [
      { title: "Recount", statement: "Tells about something that already happened, in time order." },
      { title: "Time words", statement: "first, then, finally, yesterday, last week, on Saturday." },
      { title: "Report", statement: "Gives facts about a person, animal, place or thing — not a story." },
      { title: "Order", statement: "Begin with when and where, then what happened, then how it ended." },
    ],
    workedExample: {
      problem: "Order these recount sentences: 'Finally, we ate cake.', 'First, we blew the candles.', 'Then, we sang Happy Birthday.'",
      diagram: tenseSim(
        { base: "blow", past: "blew", participle: "blown", ing: "blowing" },
        "we",
        "simplePast",
        {
          rest: "the candles",
          plural: true,
          caption: "Recounts often use past tense verbs",
        },
      ),
      steps: [
        "'First' marks the beginning.",
        "Then 'then', and 'finally' ends it.",
      ],
      answer: "First, we blew the candles. Then, we sang Happy Birthday. Finally, we ate cake.",
    },
    commonMistakes: [
      "Writing events out of order",
      "Forgetting time words like first and then",
      "Writing a story when asked for a report of facts",
    ],
    realLifeLink:
      "You recount your day to your parents, tell friends about a match, and give reports about animals in class.",
    diagrams: [
      tenseSim(
        { base: "go", past: "went", participle: "gone", ing: "going" },
        "Wanjiru",
        "simplePast",
        { rest: "to the market", interactive: false, hideResult: true },
      ),
      img(LANG_IMG.meeting, "People listening to a report or talk"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Time order",
      statement: "A recount uses time order words: first, then, after that, finally.",
    },
    {
      kind: "definition",
      title: "Report",
      statement: "A report gives facts about something; a recount tells what happened to you.",
    },
  ],
  questions: [
    q1(
      "e3a-recount-01",
      "foundation",
      "What is a recount?",
      mcq(
        ["A made-up story", "A telling of something that already happened", "A list of words", "A poem"],
        1,
      ),
      "A telling of something that already happened",
      ["A recount tells about a real event in order."],
    ),
    q1(
      "e3a-recount-02",
      "foundation",
      "Which word helps put events in order in a recount?",
      mcq(["because", "then", "very", "under"], 1),
      "then",
      ["'then' shows the next event after the first."],
    ),
    q1(
      "e3a-recount-03",
      "foundation",
      "Which is a past time word?",
      mcq(["tomorrow", "yesterday", "now", "soon"], 1),
      "yesterday",
      ["yesterday is a past time word."],
    ),
    q1(
      "e3a-recount-04",
      "foundation",
      "What does a report give us?",
      mcq(
        ["a made-up adventure", "facts about a person, animal or thing", "a song", "a letter"],
        1,
      ),
      "facts about a person, animal or thing",
      ["A report gives facts, not a story."],
    ),
    q1(
      "e3a-recount-05",
      "foundation",
      "Which is the BEST beginning for a recount of a birthday party?",
      mcq(
        [
          "Yesterday was my birthday.",
          "I like cake.",
          "Birthday is fun.",
          "Cake is sweet.",
        ],
        0,
      ),
      "Yesterday was my birthday.",
      ["A recount starts with when and what happened."],
    ),
    q1(
      "e3a-recount-06",
      "standard",
      "Put in order: 'After that, we played games.', 'First, we cut the cake.', 'Finally, we went home.'",
      mcq(
        [
          "First, we cut the cake. After that, we played games. Finally, we went home.",
          "Finally, we went home. First, we cut the cake. After that, we played games.",
          "After that, we played games. First, we cut the cake. Finally, we went home.",
          "First, we cut the cake. Finally, we played games. After that, we went home.",
        ],
        0,
      ),
      "First, we cut the cake. After that, we played games. Finally, we went home.",
      ["first → after that → finally is the correct order."],
    ),
    q1(
      "e3a-recount-07",
      "standard",
      "Which sentence belongs in a report about elephants?",
      mcq(
        [
          "Once I saw an elephant at the zoo and I was scared.",
          "The elephant is the biggest land animal.",
          "I fed the elephant a mango.",
          "My friend saw an elephant run.",
        ],
        1,
      ),
      "The elephant is the biggest land animal.",
      ["A report gives facts like size; the others are a story."],
    ),
    q1(
      "e3a-recount-08",
      "standard",
      "Which time phrase fits: '___ last week, we visited our grandmother.'",
      mcq(["Tomorrow", "On Saturday", "Next year", "Soon"], 1),
      "On Saturday",
      ["'On Saturday' names a past day — a recount needs past time words."],
    ),
    q1(
      "e3a-recount-09",
      "standard",
      "What should a recount have at the END?",
      mcq(
        ["a question for the reader", "how the event finished or how you felt", "a shopping list", "the title only"],
        1,
      ),
      "how the event finished or how you felt",
      ["The end tells how it finished or how you felt."],
    ),
    q1(
      "e3a-recount-10",
      "foundation",
      "Which is a FACT for a report about cows?",
      mcq(
        [
          "Cows give us milk.",
          "I saw a cow once.",
          "Cows are my favourite.",
          "The cow ran fast.",
        ],
        0,
      ),
      "Cows give us milk.",
      ["'Cows give us milk' is a fact about cows."],
    ),
    q1(
      "e3a-recount-11",
      "foundation",
      "In a recount, 'after that' means…",
      mcq(["before", "next in time", "never", "at the end always"], 1),
      "next in time",
      ["'after that' shows the event that follows."],
    ),
    q1(
      "e3a-recount-12",
      "advanced",
      "Which is the BEST title for a recount about visiting grandma and eating mukimo?",
      mcq(
        ["My Visit to Grandma", "Mukimo Recipe", "Cows Give Milk", "A Story About Nothing"],
        0,
      ),
      "My Visit to Grandma",
      ["The title matches what the recount is about."],
    ),
    bq({
      key: "e3a-recount-13",
      difficulty: "foundation",
      prompt: "Write ONE past time word you can use in a recount.",
      answer: text(["yesterday", "last week", "last Saturday", "this morning", "last month", "on Monday"]),
      finalAnswer: "e.g. yesterday",
      steps: [
        ["Think of a word that tells when something already happened.", "yesterday, last week, on Saturday.", "B1"],
        ["Write one correct word.", "Any past time word.", "A1"],
      ],
      notes: ["Accept any reasonable past time phrase."],
    }),
    bq({
      key: "e3a-recount-14",
      difficulty: "standard",
      prompt: "Write the MISSING linking word: 'First, we sang. ___, we ate lunch.'",
      answer: text(["then", "Then", "after that", "After that", "next"]),
      finalAnswer: "Then",
      steps: [
        ["Decide what comes after 'first'.", "The next event uses 'then' or 'after that'.", "B1"],
        ["Write the linking word.", "Then / After that.", "A1"],
      ],
    }),
    bq({
      key: "e3a-recount-15",
      difficulty: "standard",
      prompt: "Give TWO facts for a report about the sun.",
      answer: text([
        "the sun gives us light and heat",
        "the sun rises in the east",
        "the sun is a star",
      ]),
      finalAnswer: "e.g. The sun gives us light and heat; it rises in the east.",
      steps: [
        ["Think what is true about the sun.", "It gives light and heat; it is a star.", "B1"],
        ["Write two facts.", "Any two true facts about the sun.", "A1"],
      ],
      notes: ["Accept any two correct facts."],
    }),
    bq({
      key: "e3a-recount-16",
      difficulty: "advanced",
      prompt: "Explain the difference between a recount and a report.",
      answer: text([
        "recount tells what happened to me report gives facts",
        "a recount is about an event I experienced a report gives information",
      ]),
      finalAnswer: "A recount tells what happened to you (in order); a report gives facts about something.",
      steps: [
        ["Define a recount.", "Tells about a real event that happened to you, in time order.", "B1"],
        ["Define a report.", "Gives facts about a person, animal, place or thing.", "A1"],
      ],
    }),
    q1(
      "e3a-recount-17",
      "foundation",
      "Which sentence belongs in a recount?",
      mcq(
        [
          "Last Sunday, I went to the beach with my family.",
          "The beach has sand and water.",
          "Beaches are nice places.",
          "I like swimming.",
        ],
        0,
      ),
      "Last Sunday, I went to the beach with my family.",
      ["It tells about something that happened — a recount."],
    ),
    q1(
      "e3a-recount-18",
      "standard",
      "Which past tense verb fits? 'Yesterday, we ___ to the market.'",
      mcq(["go", "went", "going", "goes"], 1),
      "went",
      ["'went' is the past tense of 'go' — the event already happened."],
    ),
    q1(
      "e3a-recount-19",
      "foundation",
      "What is the FIRST thing a recount should tell?",
      mcq(
        ["how you felt at the end", "when and where it happened", "what you ate", "the ending"],
        1,
      ),
      "when and where it happened",
      ["A recount begins with when and where."],
    ),
    q1(
      "e3a-recount-20",
      "advanced",
      "Which is NOT a good fact for a report about rain?",
      mcq(
        [
          "Rain falls from clouds.",
          "Rain waters our crops.",
          "Rain made me sad yesterday.",
          "Rain is water falling from the sky.",
        ],
        2,
      ),
      "Rain made me sad yesterday.",
      ["'Rain made me sad' is a feeling/story, not a fact about rain."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                          */
/* ------------------------------------------------------------------ */

/** KICD Grade 3 English: expansion strand — Reading, Writing and Speaking. */
export const english3ExpandA: StrandSeed = {
  slug: "reading-writing-speaking",
  title: "Reading, Writing and Speaking",
  subStrands: [
    {
      slug: "reading-skills",
      title: "Reading Skills",
      description:
        "Find the main idea and details, identify story elements, and use context clues and synonyms.",
      concepts: [
        comprehensionStrategies,
        storyElements,
        vocabularyInContext,
      ],
    },
    {
      slug: "writing-and-speaking",
      title: "Writing and Speaking",
      description:
        "Write friendly letters, use commas, speech marks and apostrophes, and write recounts and reports.",
      concepts: [letterWriting, punctuationDialogue, recountsReports],
    },
  ],
};
