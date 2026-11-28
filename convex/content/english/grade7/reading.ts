import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 7 English, strand: Reading.
 * Sub-strands: reading comprehension; poems and fiction. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const waterPassage = passage(
  "prose",
  [
    "Every morning before sunrise, Naserian walks four kilometres to the river to fetch water for her family. The path is rocky and the [jerrycan] is heavy, but she never complains.",
    "Water is precious in her village in Kajiado. There are no taps, and the borehole broke last year. The river is the only source, and in the dry season it shrinks to a small stream.",
    "Last month, her school began a rain-water harvesting project. Pupils fixed gutters to the classroom roofs and placed large tanks to collect the rainwater. Now the school has clean water all year.",
    'Naserian has joined the water club. She teaches neighbours how to build small tanks at home. "When we save the rain," she says, "we save our time, our health and our future."',
  ],
  { title: "Saving the rain", source: "An original passage" },
);

const mainIdeaTable = (missing: boolean) =>
  table(
    ["Paragraph", "Main idea", "Supporting detail"],
    [
      [
        "1",
        "Naserian walks far for water",
        "The path is rocky and the jerrycan is heavy",
      ],
      [
        "2",
        "Water is scarce in the village",
        "The borehole broke and the river shrinks in the dry season",
      ],
      [
        "3",
        "The school started a water project",
        missing ? "?" : "Gutters and tanks collect the rainwater",
      ],
      [
        "4",
        "Naserian teaches others",
        "She shows neighbours how to build small tanks",
      ],
    ],
    "Main ideas and supporting details",
  );

const readingStrategyFlow = (missing: boolean) =>
  flow(
    "Finding the main idea of a passage",
    [
      [
        "Read the title and skim",
        "Look at the title and the first sentence of each paragraph to get a picture of the passage.",
        "eye",
      ],
      [
        "Read carefully",
        "Read the whole passage slowly and underline key words and names.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Find the main idea of each paragraph",
            "Ask: what is this paragraph mostly about? The topic sentence often tells you.",
            "bulb",
          ],
      [
        "Pick out the supporting details",
        "Look for facts, examples and reasons that explain the main idea.",
        "layers",
      ],
      [
        "Check your answer",
        "Reread the passage to make sure each answer is supported by the text.",
        "check",
      ],
    ],
    { caption: "Follow these steps in every comprehension passage." },
  );

const noteFormatTable = table(
  ["Full sentence", "Note"],
  [
    [
      "The school has built a library with two thousand books.",
      "School library: 2,000 books",
    ],
    [
      "Pupils must arrive before 7:30 a.m. every day.",
      "Arrive before 7:30 a.m.",
    ],
    [
      "Maize, beans and potatoes are grown in the region.",
      "Crops: maize, beans, potatoes",
    ],
    [
      "Wangari Maathai planted trees to protect the land.",
      "W. Maathai: tree planting",
    ],
  ],
  "From sentences to notes",
);

const summaryFlow = (missing: boolean) =>
  flow(
    "Writing a summary",
    [
      [
        "Read the passage twice",
        "Read once for the idea and again for details.",
        "eye",
      ],
      [
        "Underline the key points",
        "Pick out the facts that answer who, what, where, when and why.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Write short notes",
            "Write the points in your own short notes, leaving out examples and repeated ideas.",
            "hand",
          ],
      [
        "Join the notes in sentences",
        "Use linking words such as and, because and so that your summary reads smoothly.",
        "layers",
      ],
      [
        "Check the length",
        "Count your words and make sure you did not copy long phrases.",
        "ruler",
      ],
    ],
    { caption: "A summary uses fewer words than the original." },
  );

const marketPassage = passage(
  "prose",
  [
    "Gikomba market opens early. By six o'clock the traders have already spread their goods on the ground: shirts, shoes, vegetables and secondhand books. The air smells of roasted maize.",
    'Mama Wafula sells tomatoes and onions. She arranges them in neat heaps of five. "Fresh tomatoes! Five for fifty shillings!" she calls, and customers gather around her stall.',
    "By noon she has sold nearly everything. She counts her money, thanks her last customer, and packs her basket. Tomorrow she will wake before dawn and do it again.",
  ],
  { title: "A morning at the market" },
);

const harambeePoem = passage(
  "poem",
  [
    "Pull together, pull together,",
    "Hands in hands, in any weather;",
    "One can lift a little stone,",
    "Many lift a hill alone.",
    "",
    "Pull together, pull together,",
    "Like the birds that flock and feather;",
    "Little streams become a sea,",
    "Harambee, you and me.",
  ],
  { title: "Harambee", source: "An original poem" },
);

const rainPoem = passage(
  "poem",
  [
    "Drip, drip, drip, the rain is here,",
    "Drip, drip, drip, the sky is clear,",
    "Drip, drip, drip on the tin roof's face,",
    "Drip, drip, drip, a happy place.",
  ],
  { title: "Rain on the roof", source: "An original poem" },
);

const poemFeaturesTable = (missing: boolean) =>
  table(
    ["Feature", "Meaning", "Example"],
    [
      ["Rhyme", "Words with the same ending sound", "weather / together"],
      [
        "Rhythm",
        "The beat made by stressed and unstressed syllables",
        "Pull to-GETH-er, pull to-GETH-er",
      ],
      [
        "Repetition",
        "Repeating a word, line or sound for effect",
        missing ? "?" : "Drip, drip, drip",
      ],
      [
        "Stanza",
        "A group of lines in a poem",
        "The four lines before the blank space",
      ],
      [
        "Alliteration",
        "Words starting with the same sound",
        "flock and feather",
      ],
    ],
    "Features of a poem",
  );

const storyPassage = passage(
  "prose",
  [
    "The rain had been falling since morning when Kamau reached the river. The bridge, which usually stood high above the water, was now almost covered by the brown, rushing flood.",
    'His little sister Wambui held tightly to his hand. "We cannot cross," she whispered. Kamau looked at the water and felt afraid, but he knew their mother was waiting at home with a sick baby.',
    "He thought for a moment. Then he led Wambui upstream to the old fig tree, where the villagers had tied a rope for exactly such days. Slowly, hand over hand, they crossed together.",
    'At home, their mother hugged them both. "You were brave and sensible," she said. Kamau smiled. He had learnt that being brave does not mean having no fear; it means thinking clearly even when you are afraid.',
  ],
  { title: "The flooded river", source: "An original story" },
);

const characterTable = (missing: boolean) =>
  table(
    ["Character", "What they do or say", "What this shows about them"],
    [
      [
        "Kamau",
        "Thinks carefully and leads his sister across the rope",
        missing ? "?" : "He is brave and sensible",
      ],
      [
        "Wambui",
        'Whispers "We cannot cross"',
        "She is frightened but trusting",
      ],
      [
        "Mother",
        "Waits at home with a sick baby and praises the children",
        "She is loving and caring",
      ],
    ],
    "Characters in the story",
  );

const plotNet = (missing: boolean) =>
  net(
    'Plot of "The flooded river"',
    [
      [
        "open",
        "Beginning: Kamau and Wambui reach the flooded river",
        0.1,
        0,
        "droplets",
      ],
      [
        "problem",
        "Problem: the bridge is covered by water",
        0.3,
        0.25,
        "warning",
      ],
      [
        "climax",
        missing ? "?" : "Climax: they cross by the rope",
        0.5,
        0.5,
        "lightning",
      ],
      ["falling", "Falling action: they reach home safely", 0.7, 0.75, "house"],
      ["end", "Ending: Kamau learns about true bravery", 0.9, 1, "heart"],
    ],
    [
      ["open", "problem"],
      ["problem", "climax"],
      ["climax", "falling"],
      ["falling", "end"],
    ],
    [
      [
        "Beginning",
        "The story introduces Kamau, Wambui and the setting beside the river.",
        "droplets",
      ],
      [
        "Problem",
        "The flood covers the bridge, so the children cannot cross.",
        "warning",
      ],
      [
        "Climax",
        "The most exciting moment, when they cross hand over hand on the rope.",
        "lightning",
      ],
      [
        "Falling action",
        "The danger is over and the children get home.",
        "house",
      ],
      ["Ending", "The story closes with a lesson about bravery.", "heart"],
    ],
    { caption: "The plot is the order of events in a story.", aspect: 0.7 },
  );

/* ------------------------------------------------------------------ */
/* 1. Main ideas and supporting details                               */
/* ------------------------------------------------------------------ */

const mainIdeas = makeConcept({
  slug: "e7-main-ideas",
  title: "Main ideas and supporting details",
  summary:
    "Find what each paragraph is mostly about and the facts and examples that support it.",
  lesson: {
    objectives: [
      "Identify the main idea of a paragraph",
      "Pick out supporting details",
      "Use the title and topic sentences to understand a passage",
    ],
    explanation: [
      "Every good passage is about something. The main idea is the most important point that the writer wants you to understand. Each paragraph has its own main idea, and the paragraphs together build the main idea of the whole passage. The title often gives a clue.",
      'A topic sentence states the main idea of a paragraph. It is often the first sentence, but may sometimes be the last. In the passage about Naserian, the sentence "Water is precious in her village in Kajiado" begins paragraph two and tells us what the paragraph is mostly about.',
      "Supporting details are the facts, reasons and examples that explain or prove the main idea. In paragraph two, the details are that there are no taps, the borehole broke and the river shrinks in the dry season. Details answer questions such as who, what, where, when, why and how.",
      "To answer comprehension questions, read the passage carefully, then read each question and look for the answer in the text. Do not guess. Use your own words where the question asks you to, and always check that your answer is supported by the passage.",
    ],
    keyFacts: [
      {
        title: "Main idea",
        statement: "The most important point of a paragraph or passage.",
      },
      {
        title: "Topic sentence",
        statement:
          "A sentence that states the main idea, often the first sentence of a paragraph.",
      },
      {
        title: "Supporting details",
        statement: "Facts, reasons and examples that explain the main idea.",
      },
    ],
    workedExample: {
      problem: 'What is the main idea of paragraph 3 of "Saving the rain"?',
      diagram: waterPassage,
      steps: [
        "Read the paragraph: the school began a rain-water harvesting project.",
        "The details are gutters, tanks and clean water all year.",
        "A sentence that covers all the details is the main idea.",
      ],
      answer: "The school started a project to collect rainwater.",
    },
    commonMistakes: [
      "Choosing a small detail as the main idea",
      "Answering from your own knowledge and not from the passage",
      "Copying a whole paragraph when the question asks for a short answer",
    ],
    realLifeLink:
      "News articles, textbooks and examination passages all depend on main ideas. Finding them quickly saves time when you revise.",
    diagrams: [waterPassage, mainIdeaTable(false), readingStrategyFlow(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Main idea",
      statement:
        "The main idea is the most important point a paragraph makes; details support it.",
    },
  ],
  questions: [
    vq({
      key: "eng7-main-1",
      difficulty: "foundation",
      prompt: "What does Naserian carry from the river?",
      diagram: waterPassage,
      answer: mcq(["Firewood", "Water", "Maize", "Books"], 1),
      finalAnswer: "Water",
      steps: [
        s(
          "Find the answer in paragraph 1",
          "She walks to the river to fetch water.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-main-2",
      difficulty: "foundation",
      prompt: "In which county is Naserian's village?",
      diagram: waterPassage,
      answer: text(["Kajiado", "kajiado county", "Kajiado County"]),
      finalAnswer: "Kajiado",
      steps: [
        s(
          "Read paragraph 2",
          "The passage says her village is in Kajiado.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-main-3",
      difficulty: "standard",
      prompt: "What is the main idea of paragraph 2?",
      diagram: waterPassage,
      answer: mcq(
        [
          "Water is scarce in the village",
          "The school is closed",
          "The river is full all year",
          "Naserian likes walking",
        ],
        0,
      ),
      finalAnswer: "Water is scarce in the village",
      steps: [
        s(
          "Use the topic sentence",
          "The details about the broken borehole and shrinking river support this idea.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-main-4",
      difficulty: "standard",
      prompt: "Use the table. What goes in the missing box for paragraph 3?",
      diagram: mainIdeaTable(true),
      answer: mcq(
        [
          "Gutters and tanks collect the rainwater",
          "The borehole broke",
          "The path is rocky",
          "The river shrinks",
        ],
        0,
      ),
      finalAnswer: "Gutters and tanks collect the rainwater",
      steps: [
        s(
          "Find a detail from paragraph 3",
          "Pupils fixed gutters and placed tanks.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-main-5",
      difficulty: "standard",
      prompt:
        "According to the passage, why does the school now have water all year?",
      diagram: waterPassage,
      answer: mcq(
        [
          "It collects rain water in tanks",
          "It built a new borehole",
          "It buys water from town",
          "It is near a lake",
        ],
        0,
      ),
      finalAnswer: "It collects rain water in tanks",
      steps: [
        s(
          "Read paragraph 3",
          "Rain is collected from the roofs into large tanks.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-main-6",
      difficulty: "advanced",
      prompt: "Which title best suits the whole passage?",
      diagram: waterPassage,
      answer: mcq(
        [
          "Saving the rain to solve a water problem",
          "A long walk to school",
          "The history of Kajiado",
          "How to build a borehole",
        ],
        0,
      ),
      finalAnswer: "Saving the rain to solve a water problem",
      steps: [
        s(
          "Combine the paragraph main ideas",
          "The passage goes from the water problem to the project and its spread.",
          "M1",
        ),
        s(
          "Pick the title that covers all of it",
          "Only this title covers both the problem and the solution.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Note-making and summary                                         */
/* ------------------------------------------------------------------ */

const notesSummary = makeConcept({
  slug: "e7-note-making-summary",
  title: "Note-making and summary",
  summary:
    "Turn a passage into short notes and then into a clear summary in your own words.",
  lesson: {
    objectives: [
      "Make short notes from a passage",
      "Leave out unimportant details and examples",
      "Write a summary in your own words",
    ],
    explanation: [
      'Notes are short records of the important points in a text. We use them to remember what we have read or heard. In notes we leave out small words such as the, a and is, and we use short phrases, numbers and headings. "The school has built a library with two thousand books" can become "School library: 2,000 books".',
      "To make good notes, read the passage carefully and ask who, what, where, when and why. Write a heading, then list the points under it using bullets or numbers. Do not copy whole sentences. Use abbreviations that you will understand later, such as km for kilometres.",
      "A summary is a short account of the main points of a passage, written in full sentences and in your own words. It is shorter than the passage. A good summary leaves out examples, descriptions and repeated ideas and keeps only the essential facts.",
      "To write a summary, read the passage twice, underline the key points, write them as notes, then join the notes into connected sentences using linking words such as and, because and so. Finally, check the length and make sure your summary is accurate and does not copy long phrases from the passage.",
    ],
    keyFacts: [
      {
        title: "Notes",
        statement: "Short phrases with key facts; small words are left out.",
      },
      {
        title: "Summary",
        statement: "A short account in full sentences and your own words.",
      },
      {
        title: "Leave out",
        statement: "Examples, descriptions and repeated ideas.",
      },
    ],
    workedExample: {
      problem:
        'Make a note from: "Mama Wafula sells tomatoes and onions at Gikomba market, where she arranges them in heaps of five."',
      diagram: noteFormatTable,
      steps: [
        "Find the key facts: who (Mama Wafula), what (tomatoes, onions), where (Gikomba).",
        "Leave out the small words and extra detail.",
        "Write a short phrase with a heading.",
      ],
      answer: "Mama Wafula: sells tomatoes, onions, Gikomba market",
    },
    commonMistakes: [
      "Copying whole sentences into notes",
      "Including every example in a summary",
      "Adding your own opinions that are not in the passage",
    ],
    realLifeLink:
      "Taking notes in class, writing minutes at a club meeting and summarising a news story for a friend all use these skills.",
    diagrams: [noteFormatTable, summaryFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Summary",
      statement:
        "A summary keeps only the main points, uses your own words and is much shorter than the original.",
    },
  ],
  questions: [
    vq({
      key: "eng7-note-1",
      difficulty: "foundation",
      prompt: "Which of these is a short note?",
      answer: mcq(
        [
          "Crops: maize, beans",
          "The farmers in the region grow maize and also beans in their fields",
          "I like farms",
          "Maize is a very tasty food that many people eat in Kenya",
        ],
        0,
      ),
      finalAnswer: "Crops: maize, beans",
      steps: [
        s(
          "Notes are short phrases",
          "The first option has a heading and key words only.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-note-2",
      difficulty: "foundation",
      prompt:
        "Should a summary be longer or shorter than the original passage?",
      answer: text([
        "shorter",
        "Shorter",
        "it should be shorter",
        "shorter than the passage",
      ]),
      finalAnswer: "Shorter",
      steps: [
        s("A summary reduces the text", "It keeps only the main points.", "B1"),
      ],
    }),
    vq({
      key: "eng7-note-3",
      difficulty: "standard",
      prompt: "Read the passage. Which note best fits paragraph 1?",
      diagram: marketPassage,
      answer: mcq(
        [
          "Gikomba market: opens early, goods on ground, smell of roast maize",
          "Mama Wafula: tomatoes",
          "Tomorrow: wake before dawn",
          "Noon: sold everything",
        ],
        0,
      ),
      finalAnswer:
        "Gikomba market: opens early, goods on ground, smell of roast maize",
      steps: [
        s(
          "Match the note to paragraph 1",
          "Only this note covers the opening of the market.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-note-4",
      difficulty: "standard",
      prompt:
        "In the flow chart for writing a summary, what is the missing step?",
      diagram: summaryFlow(true),
      answer: mcq(
        [
          "Write short notes",
          "Copy the whole passage",
          "Add new ideas",
          "Write the title only",
        ],
        0,
      ),
      finalAnswer: "Write short notes",
      steps: [
        s(
          "After underlining key points we write notes",
          "Notes come before the summary sentences.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-note-5",
      difficulty: "standard",
      prompt: "Which summary of the market passage is best?",
      diagram: marketPassage,
      answer: mcq(
        [
          "Mama Wafula sells vegetables at Gikomba market, sells almost everything by noon and returns the next day.",
          "Gikomba is a nice market with many things and I would like to go there.",
          "Mama Wafula sells shirts and shoes at a shop in Nairobi.",
          "The market is closed at six o'clock.",
        ],
        0,
      ),
      finalAnswer:
        "Mama Wafula sells vegetables at Gikomba market, sells almost everything by noon and returns the next day.",
      steps: [
        s(
          "Check accuracy and length",
          "It keeps the main facts, uses new wording and adds no opinions.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-note-6",
      difficulty: "advanced",
      prompt:
        'A pupil writes this summary: "By six o\'clock the traders have already spread their goods on the ground: shirts, shoes, vegetables and secondhand books." What is wrong with it?',
      diagram: marketPassage,
      answer: mcq(
        [
          "It copies the passage and lists examples instead of using the pupil's own words",
          "It is too short",
          "It has no full stop",
          "It is about a different passage",
        ],
        0,
      ),
      finalAnswer:
        "It copies the passage and lists examples instead of using the pupil's own words",
      steps: [
        s(
          "Compare it with paragraph 1",
          "The sentence is copied word for word.",
          "M1",
        ),
        s(
          "Summaries need own words",
          "They should also leave out lists of examples.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Features of a poem                                              */
/* ------------------------------------------------------------------ */

const poemFeatures = makeConcept({
  slug: "e7-poem-features",
  title: "Features of a poem: rhyme, rhythm and repetition",
  summary:
    "Recognise stanzas, rhyme, rhythm and repetition and say what they do for a poem.",
  lesson: {
    objectives: [
      "Identify stanzas, rhyme and rhythm",
      "Identify repetition and alliteration",
      "Explain the effect of these features",
    ],
    explanation: [
      'A poem is a piece of writing in which words are chosen and arranged carefully to show feelings and ideas. Poems are made of lines, and lines are grouped into stanzas. In the poem "Harambee", there are two stanzas of four lines, separated by a blank space.',
      "Rhyme is the repeating of the same ending sound in different words. Together and weather rhyme, and so do alone and stone. Poets often put rhyming words at the ends of lines. We label rhyme patterns with letters, so lines that rhyme in pairs are AABB. Rhyme makes a poem pleasant to listen to and easy to remember.",
      "Rhythm is the beat of a poem, created by stressed and unstressed syllables. When you read a poem aloud, you can clap the beat. A quick rhythm can sound happy, and a slow rhythm can sound sad or peaceful.",
      'Repetition is the repeating of a word, a phrase or a line. In "Rain on the roof", the words "drip, drip, drip" copy the sound of rain. Alliteration is repeating the first sound in nearby words, as in "flock and feather". Poets use these features to stress ideas and create music.',
    ],
    keyFacts: [
      { title: "Stanza", statement: "A group of lines in a poem." },
      {
        title: "Rhyme",
        statement:
          "Words with the same ending sound, usually at the end of lines.",
      },
      {
        title: "Rhythm",
        statement: "The beat of stressed and unstressed syllables.",
      },
      {
        title: "Repetition",
        statement: "Repeating a word, phrase or line for effect.",
      },
    ],
    workedExample: {
      problem: 'Which words rhyme in the first stanza of "Harambee"?',
      diagram: harambeePoem,
      steps: [
        "List the last word of each line: together, weather, stone, alone.",
        "together and weather end with the same sound.",
        "stone and alone also end with the same sound.",
      ],
      answer: "together / weather and stone / alone",
    },
    commonMistakes: [
      "Choosing words that look alike but sound different as rhymes",
      "Mixing up a stanza (a group of lines) with a line",
      "Saying that rhythm and rhyme are the same thing",
    ],
    realLifeLink:
      "Songs, school anthems, chants at sports days and church hymns all use rhyme, rhythm and repetition.",
    diagrams: [harambeePoem, poemFeaturesTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Rhyme",
      statement:
        "Rhyme is the repetition of the same ending sound in two or more words.",
    },
  ],
  questions: [
    vq({
      key: "eng7-poem-1",
      difficulty: "foundation",
      prompt: 'How many stanzas does the poem "Harambee" have?',
      diagram: harambeePoem,
      answer: mcq(["One", "Two", "Three", "Four"], 1),
      finalAnswer: "Two",
      steps: [
        s(
          "Count the groups of lines",
          "There is a blank space between two groups.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-poem-2",
      difficulty: "foundation",
      prompt: 'Which word rhymes with "stone" in "Harambee"?',
      diagram: harambeePoem,
      answer: text(["alone", "Alone"]),
      finalAnswer: "alone",
      steps: [
        s(
          "Look at the end of line 4",
          "Alone ends with the same sound as stone.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-poem-3",
      difficulty: "standard",
      prompt:
        'Read "Rain on the roof". Which feature is shown by "Drip, drip, drip"?',
      diagram: rainPoem,
      answer: mcq(["Repetition", "Simile", "A stanza break", "A title"], 0),
      finalAnswer: "Repetition",
      steps: [
        s(
          "The same words are repeated",
          "They also copy the sound of rain.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-poem-4",
      difficulty: "standard",
      prompt: "Use the table. Which example completes the box for repetition?",
      diagram: poemFeaturesTable(true),
      answer: mcq(
        [
          "Drip, drip, drip",
          "weather / together",
          "flock and feather",
          "A group of lines",
        ],
        0,
      ),
      finalAnswer: "Drip, drip, drip",
      steps: [
        s(
          "Repetition repeats words",
          "Drip, drip, drip repeats the same word three times.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-poem-5",
      difficulty: "standard",
      prompt:
        'What is the rhyme pattern of the first four lines of "Harambee"?',
      diagram: harambeePoem,
      answer: mcq(["AABB", "ABAB", "ABBA", "ABCD"], 0),
      finalAnswer: "AABB",
      steps: [
        s(
          "Lines 1 and 2 rhyme; lines 3 and 4 rhyme",
          "together / weather and stone / alone make AABB.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-poem-6",
      difficulty: "advanced",
      prompt:
        'What message does "Harambee" give when it says "One can lift a little stone, many lift a hill alone"?',
      diagram: harambeePoem,
      answer: mcq(
        [
          "People can do great things when they work together",
          "Stones are heavy",
          "Hills are easy to climb alone",
          "Nobody should help others",
        ],
        0,
      ),
      finalAnswer: "People can do great things when they work together",
      steps: [
        s(
          "Read the lines about lifting",
          "One person can lift a small stone, but many people can lift a hill.",
          "M1",
        ),
        s(
          "Link them to the title",
          "Harambee means pulling together, so the message is about teamwork.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Reading fiction                                                 */
/* ------------------------------------------------------------------ */

const fiction = makeConcept({
  slug: "e7-reading-fiction",
  title: "Reading fiction: characters, setting and plot",
  summary:
    "Describe the characters, setting and plot of a short story and say what lesson it teaches.",
  lesson: {
    objectives: [
      "Describe characters from what they say and do",
      "Identify the setting of a story",
      "Outline the plot and state the theme",
    ],
    explanation: [
      "Fiction is a story that comes from the writer's imagination. Even when the story is made up, it can teach us about real life. Short stories have characters, a setting, a plot and a theme.",
      'Characters are the people or animals in a story. We learn about them from what they say, what they do, how they look and what others say about them. In "The flooded river", Kamau thinks before he acts and protects his sister, so we know he is brave and sensible. Main characters take the central role, while minor characters support them.',
      'The setting is where and when a story takes place. It includes the place, the time and the weather. The setting of "The flooded river" is a village river in the rainy season. The setting can create a mood, for example danger in a flood.',
      "The plot is the order of events: the beginning, the problem, the climax (the most exciting moment), the falling action and the ending. The theme or lesson is the message of the story. In our story, the lesson is that bravery means thinking clearly even when we are afraid.",
    ],
    keyFacts: [
      {
        title: "Character",
        statement:
          "A person or animal in a story; we learn about them from what they say and do.",
      },
      { title: "Setting", statement: "The place and time of the story." },
      {
        title: "Plot",
        statement:
          "The order of events in a story, including a problem and a climax.",
      },
      { title: "Theme", statement: "The message or lesson of the story." },
    ],
    workedExample: {
      problem: 'What is the setting of "The flooded river"?',
      diagram: storyPassage,
      steps: [
        "Find where the story happens: at a river and then at home in a village.",
        "Find when: during heavy rain.",
      ],
      answer: "A village river in the rainy season, with the home nearby.",
    },
    commonMistakes: [
      "Mixing up the setting (where and when) with the plot (what happens)",
      "Describing a character with one word and no proof from the story",
      "Retelling the whole story when asked for the theme",
    ],
    realLifeLink:
      "Stories in your reading books, in newspapers for children and in films all use characters, setting and plot to keep us interested.",
    diagrams: [
      storyPassage,
      plotNet(false),
      img(
        LANG_IMG.library,
        "Pupils reading in a school library",
        "Reading stories widens your imagination.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Plot",
      statement:
        "The plot is the series of events in a story, from the beginning through the climax to the ending.",
    },
  ],
  questions: [
    vq({
      key: "eng7-fic-1",
      difficulty: "foundation",
      prompt: "Who is Wambui in the story?",
      diagram: storyPassage,
      answer: mcq(
        ["Kamau's sister", "Kamau's mother", "A teacher", "A neighbour"],
        0,
      ),
      finalAnswer: "Kamau's sister",
      steps: [
        s("Read paragraph 2", "The story says his little sister Wambui.", "B1"),
      ],
    }),
    vq({
      key: "eng7-fic-2",
      difficulty: "foundation",
      prompt: "What problem did the children meet at the river?",
      diagram: storyPassage,
      answer: mcq(
        [
          "The bridge was covered by flood water",
          "They lost their shoes",
          "They had no food",
          "The river was dry",
        ],
        0,
      ),
      finalAnswer: "The bridge was covered by flood water",
      steps: [
        s(
          "Read paragraph 1",
          "The rushing flood almost covered the bridge.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-fic-3",
      difficulty: "standard",
      prompt: "Use the table. What goes in the missing box for Kamau?",
      diagram: characterTable(true),
      answer: mcq(
        [
          "He is brave and sensible",
          "He is lazy",
          "He is selfish",
          "He is rude",
        ],
        0,
      ),
      finalAnswer: "He is brave and sensible",
      steps: [
        s(
          "Look at his actions",
          "He thinks carefully and leads his sister across safely.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-fic-4",
      difficulty: "standard",
      prompt: "In the plot chart, what is the missing climax?",
      diagram: plotNet(true),
      answer: mcq(
        [
          "Climax: they cross by the rope",
          "Climax: Kamau goes to sleep",
          "Climax: the mother is sick",
          "Climax: the bridge is built",
        ],
        0,
      ),
      finalAnswer: "Climax: they cross by the rope",
      steps: [
        s(
          "The climax is the most exciting moment",
          "Crossing the flood on the rope is the peak of the story.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-fic-5",
      difficulty: "standard",
      prompt: "Choose the sentence that describes the setting of the story.",
      diagram: storyPassage,
      answer: mcq(
        [
          "A village river during heavy rain",
          "A town school in the dry season",
          "A forest at night",
          "A market at noon",
        ],
        0,
      ),
      finalAnswer: "A village river during heavy rain",
      steps: [
        s(
          "Setting is place and time",
          "The story takes place beside a flooded river in the rains.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-fic-6",
      difficulty: "advanced",
      prompt: 'Which statement best gives the theme of "The flooded river"?',
      diagram: storyPassage,
      answer: mcq(
        [
          "Being brave means thinking clearly even when we are afraid",
          "Rivers are always dangerous",
          "Mothers should not wait at home",
          "Children should never go out in the rain",
        ],
        0,
      ),
      finalAnswer: "Being brave means thinking clearly even when we are afraid",
      steps: [
        s(
          "Look at the final paragraph",
          "Kamau learns what bravery really means.",
          "M1",
        ),
        s(
          "The theme is the lesson of the whole story",
          "It matches what Kamau does at the river.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const reading7: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "reading-comprehension",
      title: "Reading comprehension",
      description:
        "Finding main ideas and supporting details, making notes and writing summaries.",
      concepts: [mainIdeas, notesSummary],
    },
    {
      slug: "poems-and-fiction",
      title: "Poems and fiction",
      description:
        "Features of a poem such as rhyme, rhythm and repetition, and characters, setting and plot in fiction.",
      concepts: [poemFeatures, fiction],
    },
  ],
};
