import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 8 English, strand: Reading.
 * Sub-strands: intensive reading; literature. */

/* ================================================================== */
/* 1. Inference and word meaning from context                         */
/* ================================================================== */

const droughtPassage = passage(
  "prose",
  [
    "For three months no rain had fallen on the village of Kyuso. The river that once [gushed] past Mama Mutheu's shamba had shrunk to a thin line of mud. Each morning she woke before the cockerel and walked eight kilometres with her jerrican to the borehole.",
    "Today she returned late, her feet dusty and her shoulders bent. Her son Kioko ran to meet her. 'Mama, you have been gone so long!' he cried. She said nothing. She poured a little water into a cup, gave it to him first, and sat down heavily under the mango tree.",
    "Kioko noticed that she did not touch the water herself. He also noticed that the maize in the shamba had turned the colour of straw, and that the neighbour's cows were [gaunt], their ribs showing like the bars of a gate.",
  ],
  { title: "A Dry Season in Kyuso" },
);

const contextClues = (missing: boolean) =>
  table(
    ["Type of clue", "How it helps", "Example"],
    [
      [
        "Definition",
        "The sentence explains the word",
        "A drought, which is a long time without rain, hurt the village.",
      ],
      [
        "Synonym",
        "A similar word is nearby",
        "The cows were gaunt, or very thin.",
      ],
      [
        "Antonym",
        "An opposite word shows the meaning",
        "Unlike his cheerful brother, Otieno was gloomy.",
      ],
      [
        "Example",
        "Examples show what the word means",
        "She sells perishable goods such as milk and tomatoes.",
      ],
      [
        "General meaning",
        "The rest of the passage hints at the meaning",
        missing
          ? "?"
          : "Her feet were dusty and her shoulders bent, so she was exhausted.",
      ],
    ],
    "Clues that explain a new word",
  );

const inferenceFlow = (missing: boolean) =>
  flow(
    "How to make an inference",
    [
      [
        "Read carefully",
        "Read the whole passage and note what the writer actually says.",
        "eye",
      ],
      [
        "Find clues",
        "Underline details such as actions, words, feelings and descriptions.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Link with what you know",
            "Think about what these clues mean in real life.",
            "bulb",
          ],
      [
        "Make the inference",
        "Decide what is probably true, though the writer has not said it.",
        "check",
      ],
      [
        "Check",
        "Make sure the passage supports your inference. Do not guess without proof.",
        "shield",
      ],
    ],
    { caption: "An inference is a sensible conclusion based on clues." },
  );

const inferenceConcept = makeConcept({
  slug: "e8-inference-and-context",
  title: "Inference and word meaning from context",
  summary:
    "Work out what a writer means but does not say, and find the meaning of new words from the words around them.",
  lesson: {
    objectives: [
      "Make inferences from clues in a passage",
      "Use context clues to work out the meaning of unfamiliar words",
      "Support answers with evidence from the text",
    ],
    explanation: [
      "Writers do not always tell us everything directly. Sometimes they give clues, and the reader has to work out the rest. This is called making an inference. If a passage says that a girl 'sat down heavily, her feet dusty and her shoulders bent', the writer has not said that she is tired, but the clues show it clearly. An inference is a sensible conclusion that is based on evidence in the text and on what we already know.",
      "To make a good inference, first read the passage carefully. Then find the clues: what people do, what they say, how they look, and what is happening around them. Join the clues with your own experience, then decide what is probably true. Finally, check that the passage supports your conclusion. An inference is not a wild guess. You must be able to point to the words in the text that led you to it.",
      "We also meet new words when we read. We do not have to run to the dictionary every time, because the context, which means the words and sentences around the new word, often explains it. Writers may define the word, give a similar word or an opposite word, give examples, or simply describe the situation so the meaning becomes clear. In the sentence 'The cows were gaunt, their ribs showing like the bars of a gate', the picture of ribs shows that gaunt means very thin.",
      "When you answer an inference question in an examination, say what you think and then give the proof from the passage, using words like 'This shows that...' or 'This suggests that...'. For word-meaning questions, give a word or short phrase that could replace the word in the sentence without changing the meaning.",
    ],
    keyFacts: [
      {
        title: "Inference",
        statement:
          "A conclusion based on clues, though the writer has not said it directly.",
      },
      {
        title: "Context",
        statement:
          "The words and sentences around a word that help to explain it.",
      },
      {
        title: "Evidence",
        statement:
          "Always support an inference with words or details from the passage.",
      },
    ],
    workedExample: {
      problem:
        "In the passage, Mama Mutheu does not drink the water but gives it to Kioko first. What can you infer about her?",
      diagram: droughtPassage,
      steps: [
        "Find the clue: she gives the first water to her son and does not touch it herself.",
        "Link it with life: a parent gives food to a child first when there is little to share.",
        "Make the inference and check the passage: water is scarce and she puts her son's needs first.",
      ],
      answer:
        "She is a caring mother who puts her son first because water is scarce.",
    },
    commonMistakes: [
      "Giving an answer that is not supported by anything in the passage",
      "Copying the whole sentence instead of giving the meaning of the word",
      "Choosing a word meaning that does not fit when put back into the sentence",
    ],
    realLifeLink:
      "People infer all the time: dark clouds suggest rain, a silent friend with a long face may be sad, and a news story's tone shows how the writer feels.",
    diagrams: [inferenceFlow(false), contextClues(false), droughtPassage],
  },
  principles: [
    {
      kind: "principle",
      title: "Inference",
      statement:
        "An inference must be supported by clues in the text and not be a wild guess.",
    },
    {
      kind: "principle",
      title: "Context clues",
      statement: "The words around an unfamiliar word often show its meaning.",
    },
  ],
  questions: [
    vq({
      key: "eng8-inference-1",
      difficulty: "foundation",
      prompt: "What is an inference?",
      answer: mcq(
        [
          "A sensible conclusion based on clues in the text",
          "A word that has the same meaning as another",
          "The title of a passage",
          "A sentence copied from the text",
        ],
        0,
      ),
      finalAnswer: "A sensible conclusion based on clues in the text",
      steps: [
        s(
          "An inference goes beyond what is directly said",
          "It is based on evidence in the passage.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-inference-2",
      difficulty: "foundation",
      prompt: "Read the passage. What does the word 'gaunt' mean?",
      diagram: droughtPassage,
      answer: mcq(["Very thin", "Very fat", "Very noisy", "Very clean"], 0),
      finalAnswer: "Very thin",
      steps: [
        s(
          "The ribs are showing",
          "The clue 'ribs showing like the bars of a gate' means the cows are very thin.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-inference-3",
      difficulty: "standard",
      prompt:
        "From the passage, what can you infer about the weather in Kyuso?",
      diagram: droughtPassage,
      answer: mcq(
        [
          "It has been very dry for a long time",
          "It rains every day",
          "It is very cold",
          "There is a flood",
        ],
        0,
      ),
      finalAnswer: "It has been very dry for a long time",
      steps: [
        s(
          "No rain for three months and a river reduced to mud",
          "These details show a drought.",
          "B1",
        ),
        s(
          "The maize is straw-coloured",
          "Dry maize supports the same inference.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-inference-4",
      difficulty: "standard",
      prompt:
        "Read the passage again. Why do you think Mama Mutheu 'said nothing' when Kioko spoke to her?",
      diagram: droughtPassage,
      answer: mcq(
        [
          "She was too tired after the long walk",
          "She was angry with the neighbours",
          "She did not love her son",
          "She had lost the jerrican",
        ],
        0,
      ),
      finalAnswer: "She was too tired after the long walk",
      steps: [
        s(
          "She walked eight kilometres and returned late",
          "Her dusty feet and bent shoulders show weariness.",
          "M1",
        ),
        s(
          "She sat down heavily",
          "This action supports the idea that she is exhausted.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng8-inference-5",
      difficulty: "standard",
      prompt:
        "Look at the table of clues. Which general-meaning clue completes the last row?",
      diagram: contextClues(true),
      answer: mcq(
        [
          "Her feet were dusty and her shoulders bent, so she was exhausted.",
          "A drought is a long time without rain.",
          "The cows were gaunt, or very thin.",
          "She sells perishable goods such as milk.",
        ],
        0,
      ),
      finalAnswer:
        "Her feet were dusty and her shoulders bent, so she was exhausted.",
      steps: [
        s(
          "General-meaning clues come from the whole situation",
          "The description of her body shows how she felt.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-inference-6",
      difficulty: "advanced",
      prompt:
        "In the sentence 'The river that once gushed past Mama Mutheu's shamba had shrunk to a thin line of mud', what does 'gushed' mean, and what clue helps you?",
      diagram: droughtPassage,
      answer: mcq(
        [
          "Flowed strongly and fast; the clue is the contrast with 'shrunk to a thin line of mud'",
          "Dried up; the clue is 'once'",
          "Walked slowly; the clue is 'past'",
          "Was polluted; the clue is 'mud'",
        ],
        0,
      ),
      finalAnswer:
        "Flowed strongly and fast; the clue is the contrast with 'shrunk to a thin line of mud'",
      steps: [
        s(
          "The river is described as it was 'once' and as it is now",
          "The writer sets the past against the present.",
          "M1",
        ),
        s(
          "Now it is a thin line of mud, so before it was the opposite",
          "So 'gushed' means flowed strongly and fast.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 2. Summary writing                                                 */
/* ================================================================== */

const summaryFlow = (missing: boolean) =>
  flow(
    "Steps in writing a summary",
    [
      [
        "Read the passage",
        "Read it through twice to understand the main idea.",
        "eye",
      ],
      [
        "Underline main points",
        "Mark the important facts. Leave out examples, repeated ideas and descriptions.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "List the points",
            "Write the main points in note form, in order.",
            "box",
          ],
      [
        "Write in your own words",
        "Join the points into sentences. Use simple, clear words and the correct tense.",
        "hand",
      ],
      [
        "Check",
        "Count the words, check the grammar and make sure no important point is missing.",
        "check",
      ],
    ],
    { caption: "Follow these steps for a summary of a passage." },
  );

const recyclePassage = passage(
  "prose",
  [
    "In Kisumu, a group of young people has found a clever way to clean up their town. Every Saturday morning, members of the Lakeside Green Club walk along the shores of Lake Victoria collecting plastic bottles, bags and old sandals. By noon the club has usually filled more than forty sacks.",
    "The waste is not thrown away. The bottles are washed and sold to a recycling company in town, which pays the club KSh 15 for every kilogram. The bags are cut into strips and woven by the girls into strong mats, and the old sandals are used by the boys to make flower pots.",
    "The money earned has been used to buy school books for six children in the neighbourhood. Fishermen say the beach is now cleaner and the fish are returning. The club members hope that other towns on the lake will follow their example.",
  ],
  { title: "Lakeside Green Club", source: "About 125 words" },
);

const summaryTable = (missing: boolean) =>
  table(
    ["Keep in the summary", "Leave out of the summary"],
    [
      ["Main facts and ideas", "Examples and repeated ideas"],
      ["Names of key people or groups", "Direct speech and quotations"],
      [
        "Results and conclusions",
        missing ? "?" : "Extra descriptions and decoration",
      ],
    ],
    "What belongs in a summary",
  );

const summaryConcept = makeConcept({
  slug: "e8-summary-writing",
  title: "Summary writing from a passage",
  summary:
    "Pick out the main points of a passage and write a short, clear summary in your own words.",
  lesson: {
    objectives: [
      "Identify main points and leave out details in a passage",
      "Write a summary in your own words within a word limit",
      "Use the steps of summary writing in order",
    ],
    explanation: [
      "A summary is a short account of the main points of a passage. It is shorter than the original but keeps the important ideas. A good summary is written in the writer's own words, is in continuous sentences, and does not include the summariser's opinions. Summaries are useful when you take notes, report what you have read to a friend, or answer a summary question in an examination.",
      "To write a summary, first read the passage carefully, twice if needed. Then identify the main points. Main points answer questions such as who, what, where, when and why. Details such as examples, descriptions, repeated ideas and direct speech can be left out. List the main points in note form, then join them into sentences in the same order as the passage.",
      "Next, write the summary in your own words. Do not copy long sections of the passage. Use simple and clear language, and keep the tense used in the passage unless the question tells you otherwise. Use linking words like 'and', 'so' and 'because' to join the points smoothly. Count the words. If the question asks for 40 words, write about 40 words and not 80.",
      "Finally, read your summary again. Check that it makes sense on its own, that every main point is in it, and that spelling, punctuation and grammar are correct. A good test is to ask a friend who has not read the passage whether your summary tells them the story.",
    ],
    keyFacts: [
      {
        title: "Summary",
        statement:
          "A short account of the main points of a passage in your own words.",
      },
      {
        title: "Leave out",
        statement:
          "Examples, repeated ideas, long descriptions and direct speech.",
      },
      {
        title: "Word limit",
        statement: "Always stay within the number of words requested.",
      },
    ],
    workedExample: {
      problem:
        "Write the first main point in the passage about the Lakeside Green Club in one short sentence.",
      diagram: recyclePassage,
      steps: [
        "Look at paragraph 1: who, what, where?",
        "Who: young people in the Lakeside Green Club. What: they collect waste. Where: along Lake Victoria in Kisumu.",
        "Join them in one sentence in your own words.",
      ],
      answer:
        "Young people in Kisumu collect waste along Lake Victoria every Saturday.",
    },
    commonMistakes: [
      "Copying sentences straight from the passage",
      "Including examples and small details that are not main points",
      "Writing far more or far fewer words than the question asks for",
    ],
    realLifeLink:
      "A news headline, a short text message about a meeting and a chat about a film you saw are all summaries.",
    diagrams: [summaryFlow(false), summaryTable(false), recyclePassage],
  },
  principles: [
    {
      kind: "principle",
      title: "Summary",
      statement:
        "A summary keeps the main points, is in your own words, and is shorter than the passage.",
    },
  ],
  questions: [
    vq({
      key: "eng8-summary-1",
      difficulty: "foundation",
      prompt: "A summary should be written...",
      answer: mcq(
        [
          "in your own words and shorter than the passage",
          "by copying the whole passage",
          "with all the examples included",
          "longer than the passage",
        ],
        0,
      ),
      finalAnswer: "in your own words and shorter than the passage",
      steps: [
        s(
          "A summary is a short account of the main points",
          "It uses your own words and leaves out unimportant details.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-summary-2",
      difficulty: "foundation",
      prompt: "Which of these should be left out of a summary?",
      answer: mcq(
        [
          "Examples and repeated ideas",
          "The main facts",
          "Key names",
          "The results",
        ],
        0,
      ),
      finalAnswer: "Examples and repeated ideas",
      steps: [
        s(
          "Examples and repeated ideas are not main points",
          "They add detail but not new key information.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-summary-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows the steps of writing a summary. What goes in the missing step?",
      diagram: summaryFlow(true),
      answer: mcq(
        [
          "List the points in note form",
          "Copy the passage",
          "Add your opinion",
          "Count the sentences in the passage",
        ],
        0,
      ),
      finalAnswer: "List the points in note form",
      steps: [
        s(
          "After underlining the main points, you list them",
          "The list becomes the plan for the sentences.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-summary-4",
      difficulty: "standard",
      prompt:
        "Read the passage. Which sentence is the best summary of its main idea?",
      diagram: recyclePassage,
      answer: mcq(
        [
          "Young people in Kisumu clean the lakeshore and turn the waste into money that helps children go to school.",
          "Lake Victoria is the largest lake in Africa.",
          "Girls make mats and boys make flower pots.",
          "Fishermen are happy because they eat fish.",
        ],
        0,
      ),
      finalAnswer:
        "Young people in Kisumu clean the lakeshore and turn the waste into money that helps children go to school.",
      steps: [
        s(
          "The main idea covers what they do and why it matters",
          "The other options are small details or things not in the passage.",
          "B1",
        ),
        s(
          "It is in one sentence in new words",
          "A summary should not copy.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-summary-5",
      difficulty: "standard",
      prompt:
        "According to the passage, what is done with the money the club earns?",
      diagram: recyclePassage,
      answer: mcq(
        [
          "It buys school books for six children",
          "It pays the fishermen",
          "It buys new boats",
          "It is shared among club members",
        ],
        0,
      ),
      finalAnswer: "It buys school books for six children",
      steps: [
        s(
          "The last paragraph gives the use of the money",
          "It says the money bought books for six children.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-summary-6",
      difficulty: "advanced",
      prompt:
        "A pupil's summary says: 'Every Saturday morning, members of the Lakeside Green Club walk along the shores of Lake Victoria collecting plastic bottles, bags and old sandals.' What is wrong with this as a summary?",
      diagram: recyclePassage,
      answer: mcq(
        [
          "It is copied word for word from the passage and has too much detail",
          "It is too short and does not mention Saturday",
          "It gives the pupil's opinion",
          "It is written in the future tense",
        ],
        0,
      ),
      finalAnswer:
        "It is copied word for word from the passage and has too much detail",
      steps: [
        s(
          "The sentence is lifted directly from paragraph 1",
          "A summary must be in the pupil's own words.",
          "M1",
        ),
        s(
          "It includes details such as the list of items and the time of the day",
          "A summary keeps only the main point.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 3. Figurative language                                             */
/* ================================================================== */

const figuresTable = (missing: boolean) =>
  table(
    ["Figure of speech", "What it does", "Example"],
    [
      [
        "Simile",
        "Compares two things using 'like' or 'as'",
        "Her smile was as bright as the morning sun.",
      ],
      [
        "Metaphor",
        "Says one thing is another, without 'like' or 'as'",
        "The classroom was a beehive.",
      ],
      [
        "Personification",
        "Gives human actions or feelings to non-living things",
        missing ? "?" : "The wind whispered through the maize.",
      ],
    ],
    "Three figures of speech",
  );

const rainPoem = passage(
  "poem",
  [
    "The rain came dancing down the hill,",
    "A [thief] in silver shoes;",
    "The thunder grumbled, loud and shrill,",
    "And the river sang the news.",
    "",
    "The maize leaves clapped, as green as grass,",
    "The earth was a thirsty cup;",
    "The clouds, like sheep, began to pass",
    "And the sun woke slowly up.",
  ],
  { title: "After the Drought", source: "An original poem" },
);

const figurativeConcept = makeConcept({
  slug: "e8-figurative-language",
  title: "Figurative language: simile, metaphor, personification",
  summary:
    "Recognise and explain similes, metaphors and personification in poems and stories.",
  lesson: {
    objectives: [
      "Define and identify a simile, a metaphor and personification",
      "Explain the effect of figurative language in a text",
      "Create original examples of each figure of speech",
    ],
    explanation: [
      "Figurative language uses words in a special way to create a picture in the reader's mind. It does not mean exactly what the words say. When someone says 'My brother is a lion on the football pitch', they do not mean that he has a mane and four legs. They mean that he is brave and strong. Writers and poets use figurative language to make their writing lively and memorable.",
      "A simile compares two things that are different by using the words 'like' or 'as'. 'Her smile was as bright as the morning sun' compares a smile to the sun. 'The clouds, like sheep, began to pass' compares clouds to sheep. A metaphor also compares two things, but it says that one thing is the other, without 'like' or 'as': 'The classroom was a beehive' tells us the room was busy and noisy.",
      "Personification gives the actions or feelings of a person to an animal, an object or an idea. In 'The wind whispered through the maize' the wind cannot really whisper, but the word makes us hear a soft, gentle sound. In the poem 'After the Drought', the rain is dancing and the river is singing, so both are personified.",
      "When you answer a question about figurative language, do three things: name the figure of speech, quote the words, and explain the effect. For example: 'The earth was a thirsty cup is a metaphor. It compares the dry ground to a cup that is waiting to be filled with water, which shows how badly the land needed rain.'",
    ],
    keyFacts: [
      { title: "Simile", statement: "A comparison using 'like' or 'as'." },
      {
        title: "Metaphor",
        statement: "A comparison that says one thing is another.",
      },
      {
        title: "Personification",
        statement: "Giving human qualities to non-human things.",
      },
    ],
    workedExample: {
      problem:
        "Name the figure of speech in 'The river sang the news' and explain its effect.",
      diagram: figuresTable(false),
      steps: [
        "A river cannot sing, because singing is a human action.",
        "So human action is given to a non-living thing: personification.",
        "Effect: it makes the river sound happy and lively.",
      ],
      answer: "Personification. It makes the river seem to celebrate the rain.",
    },
    commonMistakes: [
      "Calling every comparison a simile, even when 'like' or 'as' is missing",
      "Naming the figure of speech but not explaining its effect",
      "Thinking that a simile or metaphor must be understood literally",
    ],
    realLifeLink:
      "We use figurative language daily when we say 'as busy as a bee', 'the exam was a mountain' or 'my phone died'. Songs, advertisements and proverbs are full of it.",
    diagrams: [
      figuresTable(false),
      rainPoem,
      img(
        LANG_IMG.savanna,
        "A savanna landscape in Kenya",
        "Writers often use figurative language to describe landscapes like this.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Simile",
      statement: "A simile compares two different things using 'like' or 'as'.",
    },
    {
      kind: "definition",
      title: "Metaphor",
      statement:
        "A metaphor says that one thing is another to show a likeness.",
    },
    {
      kind: "definition",
      title: "Personification",
      statement:
        "Personification gives human actions or feelings to non-human things.",
    },
  ],
  questions: [
    vq({
      key: "eng8-figurative-1",
      difficulty: "foundation",
      prompt:
        "'Her smile was as bright as the morning sun.' What figure of speech is this?",
      answer: mcq(["Simile", "Metaphor", "Personification", "Proverb"], 0),
      finalAnswer: "Simile",
      steps: [
        s(
          "It compares two things using 'as ... as'",
          "A comparison with 'like' or 'as' is a simile.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-figurative-2",
      difficulty: "foundation",
      prompt: "'The classroom was a beehive.' What figure of speech is this?",
      answer: mcq(["Metaphor", "Simile", "Personification", "Alliteration"], 0),
      finalAnswer: "Metaphor",
      steps: [
        s(
          "It says the classroom IS a beehive",
          "There is no 'like' or 'as', so it is a metaphor.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-figurative-3",
      difficulty: "standard",
      prompt:
        "Look at the table. Which sentence completes the personification row?",
      diagram: figuresTable(true),
      answer: mcq(
        [
          "The wind whispered through the maize.",
          "The wind was strong.",
          "The wind blew like a drum.",
          "The maize grew tall.",
        ],
        0,
      ),
      finalAnswer: "The wind whispered through the maize.",
      steps: [
        s(
          "Personification gives a human action to a non-living thing",
          "Only people whisper, so the wind is personified.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-figurative-4",
      difficulty: "standard",
      prompt:
        "In the poem, 'The clouds, like sheep, began to pass.' What figure of speech is this, and what does it suggest?",
      diagram: rainPoem,
      answer: mcq(
        [
          "A simile; the clouds are soft, white and move together slowly",
          "A metaphor; the clouds are real sheep",
          "Personification; the clouds can think",
          "A simile; the clouds are angry",
        ],
        0,
      ),
      finalAnswer:
        "A simile; the clouds are soft, white and move together slowly",
      steps: [
        s("The word 'like' shows a comparison", "So it is a simile.", "M1"),
        s(
          "Sheep are soft, white and move in a group",
          "This suggests the clouds are gentle and drifting.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng8-figurative-5",
      difficulty: "standard",
      prompt:
        "In the poem, 'The earth was a thirsty cup.' What does this metaphor show?",
      diagram: rainPoem,
      answer: mcq(
        [
          "The dry ground badly needed water",
          "The earth was made of cups",
          "The earth was full of water",
          "People were drinking tea",
        ],
        0,
      ),
      finalAnswer: "The dry ground badly needed water",
      steps: [
        s(
          "The earth is compared to a cup waiting to be filled",
          "Thirsty shows a great need for water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-figurative-6",
      difficulty: "advanced",
      prompt:
        "Which of the following lines from the poem contains personification AND a metaphor in the same line?",
      diagram: rainPoem,
      answer: mcq(
        [
          "'The rain came dancing down the hill, / A thief in silver shoes;'",
          "'The maize leaves clapped, as green as grass,'",
          "'The clouds, like sheep, began to pass'",
          "'And the sun woke slowly up.'",
        ],
        0,
      ),
      finalAnswer:
        "'The rain came dancing down the hill, / A thief in silver shoes;'",
      steps: [
        s(
          "The rain is 'dancing', a human action",
          "This is personification.",
          "M1",
        ),
        s(
          "The rain is called 'a thief in silver shoes'",
          "This says the rain IS a thief, so it is a metaphor.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 4. Short stories                                                   */
/* ================================================================== */

const plotFlow = (missing: boolean) =>
  flow(
    "The plot of a story",
    [
      [
        "Exposition",
        "The characters, setting and situation are introduced.",
        "house",
      ],
      [
        "Rising action",
        "A problem begins and events build tension.",
        "warning",
      ],
      missing
        ? ["?"]
        : [
            "Climax",
            "The most exciting moment, when the problem is faced.",
            "zap",
          ],
      ["Falling action", "The results of the climax are shown.", "layers"],
      ["Resolution", "The problem is solved and the story ends.", "check"],
    ],
    { caption: "Most short stories follow this order." },
  );

const shortStory = passage(
  "prose",
  [
    "Baraka lived near the Tana River, where the best fishermen in the village sold their catch at dawn. He had no boat of his own, so each morning he mended nets for Mzee Hamisi. In return, he was given a few small fish to take home.",
    "One evening, Baraka found a fine silver watch in the sand. He turned it over. Engraved on the back were the words 'To Mzee Hamisi, with thanks'. Baraka remembered his own empty stomach and the fine school uniform he could buy if he sold the watch. For a long time he sat on the sand, [torn] between what he wanted and what he knew was right.",
    "At last he stood up and ran along the beach to the old man's hut. 'Mzee, I found this,' he said, breathless. Mzee Hamisi's eyes filled with tears. 'It was a gift from my late wife,' he whispered. 'I thought I had lost it for ever.'",
    "The next morning, Mzee Hamisi called Baraka to the shore. A new wooden boat bobbed on the water. 'An honest boy deserves a boat,' he smiled. 'Let us fish together.' From that day, Baraka never mended another man's net for fish scraps.",
  ],
  { title: "The Silver Watch", source: "An original short story" },
);

const storyTable = (missing: boolean) =>
  table(
    ["Element", "Meaning", "In The Silver Watch"],
    [
      ["Character", "A person in the story", "Baraka and Mzee Hamisi"],
      [
        "Setting",
        "Where and when the story happens",
        "A village near the Tana River",
      ],
      ["Theme", "The main idea of the story", missing ? "?" : "Honesty"],
      ["Moral lesson", "The lesson the reader learns", "Honesty is rewarded"],
    ],
    "Elements of the story",
  );

const storyConcept = makeConcept({
  slug: "e8-short-stories-plot-theme-moral",
  title: "Short stories: plot, theme and moral lesson",
  summary:
    "Follow the plot of a short story, name its theme and explain the moral lesson.",
  lesson: {
    objectives: [
      "Describe the stages of a plot",
      "Identify the theme and the moral lesson of a story",
      "Explain what a character's actions show about his or her personality",
    ],
    explanation: [
      "A short story is a brief piece of fiction with a few characters, one main setting and a single main problem. The plot is the series of events in the story. Most plots follow a pattern. The exposition introduces the characters and the setting. In the rising action, a problem begins and tension grows. The climax is the most exciting moment, when the main character must face the problem. In the falling action we see the results, and the resolution brings the story to an end.",
      "The setting is the time and place of the story. The characters are the people or animals in it, and we learn about them from what they say, what they do and what others say about them. In 'The Silver Watch', Baraka's long wait on the sand and his run to the old man's hut show that he is honest and has a strong conscience, even though he is poor and hungry.",
      "The theme is the central idea in the story, such as honesty, courage, friendship, greed or hard work. A theme is usually one or two words. The moral lesson is the message or advice that we learn from the story, and it is written as a sentence: 'Honesty is rewarded' or 'Doing the right thing is better than doing what is easy.'",
      "To find the theme, ask what the story is mostly about and what happens to the main character at the end. Is he rewarded or punished? The ending usually shows the lesson. When you answer a question about the moral, support it with an event from the story.",
    ],
    keyFacts: [
      {
        title: "Plot",
        statement:
          "Exposition, rising action, climax, falling action, resolution.",
      },
      {
        title: "Theme",
        statement: "The central idea, in one or two words, such as honesty.",
      },
      {
        title: "Moral lesson",
        statement: "The lesson learnt, written as a full sentence.",
      },
    ],
    workedExample: {
      problem: "What is the climax of 'The Silver Watch'?",
      diagram: plotFlow(false),
      steps: [
        "The climax is the moment when the main character faces the problem.",
        "Baraka must choose between keeping the watch and returning it.",
        "He decides to return it and runs to the old man's hut.",
      ],
      answer: "Baraka decides to return the watch to Mzee Hamisi.",
    },
    commonMistakes: [
      "Confusing the theme (honesty) with the moral lesson (honesty is rewarded)",
      "Retelling the whole story when asked for the climax",
      "Giving a moral lesson that the events of the story do not support",
    ],
    realLifeLink:
      "Folk tales told by grandparents, stories in the newspaper, and films all have a plot, a theme and a lesson for the audience.",
    diagrams: [
      plotFlow(false),
      storyTable(false),
      img(
        LANG_IMG.storyteller,
        "A grandmother telling a story under a tree",
        "Stories teach important lessons.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement:
        "The theme is the central idea of a story. The moral lesson is the message we learn from it.",
    },
  ],
  questions: [
    vq({
      key: "eng8-story-1",
      difficulty: "foundation",
      prompt: "What is the 'setting' of a story?",
      answer: mcq(
        [
          "The time and place where it happens",
          "The lesson it teaches",
          "The people in it",
          "The title of the story",
        ],
        0,
      ),
      finalAnswer: "The time and place where it happens",
      steps: [
        s(
          "The setting is where and when",
          "It is not the characters or the lesson.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-story-2",
      difficulty: "foundation",
      prompt: "What is the main theme of 'The Silver Watch'?",
      diagram: shortStory,
      answer: mcq(["Honesty", "Greed", "Laziness", "Revenge"], 0),
      finalAnswer: "Honesty",
      steps: [
        s(
          "Baraka returns the watch although he is poor",
          "The story is mostly about being honest.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-story-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows the stages of a plot. What is the missing stage?",
      diagram: plotFlow(true),
      answer: mcq(["Climax", "Title", "Moral", "Setting"], 0),
      finalAnswer: "Climax",
      steps: [
        s(
          "The stage after rising action is the climax",
          "It is the most exciting point of the story.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-story-4",
      difficulty: "standard",
      prompt:
        "Which words in the story show that Baraka was in a difficult position when he found the watch?",
      diagram: shortStory,
      answer: mcq(
        [
          "'torn between what he wanted and what he knew was right'",
          "'bobbed on the water'",
          "'A new wooden boat'",
          "'with thanks'",
        ],
        0,
      ),
      finalAnswer: "'torn between what he wanted and what he knew was right'",
      steps: [
        s(
          "The phrase describes an inner struggle",
          "'Torn' means he felt pulled in two directions.",
          "B1",
        ),
        s(
          "It shows he wanted the money but knew the right thing",
          "This sets up the climax.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-story-5",
      difficulty: "standard",
      prompt: "Look at the table. What is the theme of the story?",
      diagram: storyTable(true),
      answer: text(["honesty", "honesty.", "being honest"]),
      finalAnswer: "Honesty",
      steps: [
        s(
          "The theme is the central idea in one word",
          "The events of the story are about honesty.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-story-6",
      difficulty: "advanced",
      prompt:
        "Which is the best statement of the moral lesson of 'The Silver Watch', and which event supports it?",
      diagram: shortStory,
      answer: mcq(
        [
          "Honesty is rewarded; Mzee Hamisi gives Baraka a boat after the watch is returned",
          "Poor people should steal; Baraka sells the watch",
          "Hard work is useless; Baraka mends nets for years",
          "Old men are always generous; Mzee Hamisi has a hut",
        ],
        0,
      ),
      finalAnswer:
        "Honesty is rewarded; Mzee Hamisi gives Baraka a boat after the watch is returned",
      steps: [
        s(
          "The moral lesson is a full sentence based on the ending",
          "Baraka is rewarded for returning the watch.",
          "M1",
        ),
        s(
          "The event that supports it is the gift of the boat",
          "The other options are not supported by the events.",
          "A1",
        ),
      ],
    }),
  ],
});

export const reading8: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "intensive-reading",
      title: "Intensive reading",
      description:
        "Read passages closely to make inferences, work out word meanings and write summaries.",
      concepts: [inferenceConcept, summaryConcept],
    },
    {
      slug: "literature",
      title: "Literature",
      description:
        "Understand figurative language in poems and the plot, theme and moral lesson of short stories.",
      concepts: [figurativeConcept, storyConcept],
    },
  ],
};
