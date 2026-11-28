import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 8 English — second expansion strand.
 * New ground beyond expand_a: reading-comprehension skills
 * (skimming, scanning, main idea and note-taking) and literary
 * study of poetry and oral literature (proverbs, folktales,
 * oral poetry). Question keys are prefixed "e8b-" to stay
 * globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const timetableTable = table(
  ["Bus", "Route", "Leaves", "Arrives"],
  [
    ["Route 1", "Nairobi – Thika", "07:30", "09:15"],
    ["Route 2", "Nairobi – Nakuru", "08:00", "11:40"],
    ["Route 5", "Nairobi – Kisumu", "09:00", "13:30"],
    ["Route 7", "Nairobi – Mombasa", "10:30", "15:00"],
  ],
  "Morning bus timetable",
);

const schoolNewsletter = passage(
  "prose",
  [
    "GREEN HILLS SECONDARY SCHOOL — WEEKLY NEWSLETTER",
    "Sports Day: The annual Sports Day will be held on Friday 20th. All pupils are required to wear their games kits. Parents are invited to watch the races from 9 a.m.",
    "Library: The library has received two thousand new books. The reading club meets every Wednesday at break time.",
    "Lost and found: A blue jacket was handed in to the deputy head's office on Tuesday. Pupils should collect lost items from there.",
  ],
  { title: "School newsletter", source: "Original newsletter" },
);

const comprehensionSteps = flow(
  "How to read a text for a question",
  [
    ["Read the question", "Know exactly what you must find before you start reading.", "eye"],
    ["Skim the text", "Read quickly for the main idea: title, headings, first and last lines.", "layers"],
    ["Scan for details", "Search quickly for the specific fact, name, date or figure you need.", "search"],
    ["Check the answer", "Match the answer to the question and check the words around it.", "check"],
  ],
  { caption: "Skim for the gist first, then scan for the exact detail." },
);

const mainIdeaFlow = flow(
  "Finding the main idea",
  [
    ["Read the whole passage", "You cannot find the main idea from one line alone.", "eye"],
    ["Ask what it is about", "Name the topic in a few words.", "cog"],
    ["Find the sentence that covers everything", "The main idea sentence tells what all the other sentences support.", "check"],
    ["Check the details", "Every supporting detail must fit under the main idea.", "layers"],
  ],
  { caption: "Main idea = what the whole text is about; details support it." },
);

const noteTakingTable = table(
  ["Original sentence", "Good note"],
  [
    ["The pupils planted two hundred seedlings along the school boundary.", "Pupils planted 200 seedlings along boundary"],
    ["The head teacher thanked everyone for their hard work.", "Head teacher thanked everyone"],
    ["The school should water the seedlings every week until the rains begin.", "Water seedlings weekly until rains"],
  ],
  "Good notes are short, in your own words",
);

const rainPoem = passage(
  "poem",
  [
    "The rain comes down on the thirsty land,",
    "Soft as a whisper, light as a hand;",
    "It taps on the roof and drums on the tin,",
    "Waking the sleeping and kissing the skin.",
    "",
    "Down in the gutter it rushes and sings,",
    "While over the hills the old river swings;",
    "It fills up the dam and it cools down the day,",
    "And the green things grow and the flowers sway.",
  ],
  { title: "The Rain", source: "Original poem" },
);

const nightPoem = passage(
  "poem",
  [
    "The moon is a silver coin in the sky,",
    "And the stars are sparks that wink and fly;",
    "The crickets chirp their sleepy tune,",
    "And the owl hoots beneath the moon.",
    "",
    "Night creeps in with velvet paws,",
    "And hushes all the busy jaws;",
    "The world grows still, the day grows old,",
    "And dreams unfold like stories told.",
  ],
  { title: "Nightfall", source: "Original poem" },
);

const poetryElementsTable = table(
  ["Element", "What it is", "Example"],
  [
    ["Line", "One row of words in a poem", "The rain comes down"],
    ["Stanza", "A group of lines, like a paragraph in a poem", "Four lines that rhyme"],
    ["Rhyme", "Words that end with the same sound", "land and hand"],
    ["Refrain", "A line or phrase repeated in a poem or song", "A repeated chorus"],
    ["Onomatopoeia", "A word that sounds like its meaning", "buzz, drip, boom"],
    ["Speaker", "The voice or person the poem speaks through", "The poet or a character"],
  ],
  "Parts of a poem",
);

const rhymeSchemeFlow = flow(
  "Reading a rhyme scheme",
  [
    ["Label the rhyming words", "Write a letter next to each end word that rhymes.", "eye"],
    ["Check line by line", "A line that rhymes with line 1 gets the same letter.", "layers"],
    ["Write the letters in order", "The letters give the rhyme scheme, such as ABAB or AABB.", "check"],
  ],
  { caption: "Example: land(A) hand(A) tin(B) skin(B) gives AABB." },
);

const proverbTable = table(
  ["Proverb", "What it really means"],
  [
    ["Haraka haraka haina baraka.", "Rushing brings no blessing; do things properly."],
    ["Mgeni siku mbili; siku ya tatu mpe jembe.", "A guest should not stay too long; give help when needed."],
    ["Asiyefunzwa na mama hufunzwa na ulimwengu.", "If your mother does not teach you, the world will teach you the hard way."],
    ["Penye nia pana njia.", "Where there is a will there is a way."],
  ],
  "Kenyan proverbs and their meanings",
);

const oralLitFlow = flow(
  "Oral literature travels by word of mouth",
  [
    ["The teller", "A storyteller, elder or performer begins the tale or song.", "eye"],
    ["Performance", "The audience listens, sings, claps and answers back.", "zap"],
    ["Repetition and song", "Repeated lines and rhythm help everyone remember the words.", "people"],
    ["Passed on", "Children learn the story and retell it to the next generation.", "leaf"],
  ],
  { caption: "Oral literature lives in performance, not on paper." },
);

const folktalePassage = passage(
  "prose",
  [
    "Long ago, in a village near the foot of the mountain, there lived a clever hare. One dry season the wells ran low, and the animals argued about who should fetch water.",
    "The hare said, 'Let us take turns, one animal each day.' The lion laughed. 'A weak animal would waste the water.'",
    "On the hare's turn, he filled every pot in the village before sunset. The lion ate his supper in silence and said nothing more about turns.",
    "From that day the animals shared the well fairly, for they had learned that brains can be stronger than claws.",
  ],
  { title: "The Clever Hare", source: "Original folktale" },
);

/* ================================================================== */
/* Sub-strand 1: Reading comprehension skills                         */
/* ================================================================== */

const skimmingScanning = makeConcept({
  slug: "e8b-skimming-scanning-previewing",
  title: "Skimming, scanning and previewing",
  summary:
    "Read quickly and purposefully: skim for the main idea, scan for specific details, and preview a text before reading it closely.",
  lesson: {
    objectives: [
      "Distinguish between skimming, scanning and careful reading",
      "Use skimming to find the main idea of a text",
      "Use scanning to locate specific facts, names, dates and figures",
      "Preview a text using its title, headings and layout before reading",
    ],
    explanation: [
      "Skimming means reading a text quickly to get its general meaning or main idea. You do not read every word. A good skimmer reads the title, the headings, the first line of each paragraph and often the last line. Skimming answers questions like 'What is this text about?'",
      "Scanning means searching a text quickly for one particular piece of information: a name, a date, a place, a price or a figure. You already know what you are looking for, so you let your eyes move over the page until you find it. Scanning answers questions like 'What time does the bus leave?' or 'How much is the ticket?'",
      "Careful reading is different: you read every word to understand the details and the writer's message. You skim first, scan for details when you need them, and read carefully when you must understand deeply.",
      "Previewing means looking at a text before you read it: read the title, the author, the headings, any pictures or tables, and think about what the text might be about. Previewing helps your brain prepare, so reading becomes faster and easier.",
    ],
    keyFacts: [
      {
        title: "Skimming",
        statement: "Quick reading to find the main idea or gist of a text.",
      },
      {
        title: "Scanning",
        statement: "Searching quickly for one specific detail such as a date, name or figure.",
      },
      {
        title: "Previewing",
        statement: "Checking the title, headings and layout before reading closely.",
      },
      {
        title: "Order of reading",
        statement: "Preview, skim for the gist, then scan for the exact detail you need.",
      },
    ],
    workedExample: {
      problem:
        "A pupil wants to know: 'On what day is Sports Day held?' Using the school newsletter, which reading skill finds the answer fastest?",
      diagram: schoolNewsletter,
      steps: [
        "The pupil needs one specific fact: a day of the week.",
        "The pupil does not need the whole meaning of the newsletter, so skimming is not enough.",
        "Scanning the newsletter for 'Sports Day' finds the answer: Friday 20th.",
      ],
      answer: "Scanning",
    },
    commonMistakes: [
      "Reading every word slowly when you only need the main idea",
      "Trying to scan before knowing exactly what detail you are looking for",
      "Skipping the title and headings, which give away the main idea",
    ],
    realLifeLink:
      "You skim a newspaper to see if a story interests you, scan a bus timetable for your bus, and preview a chapter before studying it for a test.",
    diagrams: [
      comprehensionSteps,
      schoolNewsletter,
      timetableTable,
      img(
        LANG_IMG.readingTree,
        "A pupil reading under a tree",
        "Reading purposefully saves time and improves understanding.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Skimming",
      statement: "Reading quickly to grasp the main idea or general meaning of a text.",
    },
    {
      kind: "definition",
      title: "Scanning",
      statement: "Searching a text quickly for a specific piece of information.",
    },
    {
      kind: "convention",
      title: "Preview before reading",
      statement: "Check the title, headings, pictures and layout before reading closely.",
    },
  ],
  questions: [
    q1(
      "e8b-skim-01",
      "foundation",
      "What does skimming a text mean?",
      mcq(
        [
          "Reading every word very slowly",
          "Reading quickly to get the main idea",
          "Memorising the whole passage",
          "Reading only the last paragraph",
        ],
        1,
      ),
      "Reading quickly to get the main idea",
      ["Skimming is quick reading for the gist.", "Recall the definition of skimming."],
    ),
    q1(
      "e8b-skim-02",
      "foundation",
      "What does scanning a text mean?",
      mcq(
        [
          "Reading the whole text carefully",
          "Searching quickly for a specific detail",
          "Summarising the text in your own words",
          "Reading the text aloud",
        ],
        1,
      ),
      "Searching quickly for a specific detail",
      ["Scanning is searching for one particular fact.", "Recall the definition of scanning."],
    ),
    q1(
      "e8b-skim-03",
      "foundation",
      "You want to know the general meaning of a chapter before your test. Which skill do you use?",
      mcq(["Scanning", "Careful reading", "Skimming", "Reciting"], 2),
      "Skimming",
      ["General meaning is the main idea, which skimming gives.", "Match the purpose to the skill."],
    ),
    q1(
      "e8b-skim-04",
      "foundation",
      "You need to find the price of a book in a shop catalogue. Which skill do you use?",
      mcq(["Skimming", "Scanning", "Proofreading", "Copying"], 1),
      "Scanning",
      ["A price is one specific detail, so you scan for it.", "Match the detail to the skill."],
    ),
    q1(
      "e8b-skim-05",
      "foundation",
      "Which part of a text should you read first when skimming?",
      mcq(
        ["The title and headings", "Every footnote", "The punctuation marks", "The page numbers"],
        0,
      ),
      "The title and headings",
      ["Titles and headings give the main idea quickly.", "Look for the parts that carry the topic."],
    ),
    q1(
      "e8b-skim-06",
      "foundation",
      "Complete the sentence: Skimming gives you the ___ of a text.",
      text(["main idea", "gist", "general meaning", "topic"]),
      "main idea",
      ["Skimming gives the main idea or gist.", "Fill in what skimming provides."],
    ),
    q1(
      "e8b-skim-07",
      "foundation",
      "True or false: Scanning means reading every word of the text slowly.",
      mcq(["True", "False"], 1),
      "False",
      ["Scanning is quick searching for one detail, not slow careful reading.", "Check the meaning of scanning."],
    ),
    q1(
      "e8b-skim-08",
      "foundation",
      "Look at the timetable. What time does the bus to Kisumu leave?",
      mcq(["07:30", "08:00", "09:00", "10:30"], 2),
      "09:00",
      ["Route 5 goes to Kisumu and leaves at 09:00.", "Find the Kisumu row and read the 'Leaves' column."],
      timetableTable,
    ),
    q1(
      "e8b-skim-09",
      "foundation",
      "What do you do first when previewing a text?",
      mcq(
        ["Read the title and headings", "Answer the questions", "Copy the whole text", "Close the book"],
        0,
      ),
      "Read the title and headings",
      ["Previewing starts with the title, headings and layout.", "Preview before you read closely."],
    ),
    q1(
      "e8b-skim-10",
      "standard",
      "What is the main difference between skimming and scanning?",
      mcq(
        [
          "Skimming finds one detail; scanning finds the main idea",
          "Skimming finds the main idea; scanning finds one specific detail",
          "Skimming is reading aloud; scanning is silent reading",
          "There is no difference",
        ],
        1,
      ),
      "Skimming finds the main idea; scanning finds one specific detail",
      ["Skim for gist, scan for detail.", "Contrast the two purposes."],
    ),
    q1(
      "e8b-skim-11",
      "standard",
      "Read the newsletter. On which day will Sports Day be held?",
      mcq(
        ["Monday 14th", "Wednesday", "Friday 20th", "Tuesday"],
        2,
      ),
      "Friday 20th",
      ["The Sports Day line says 'held on Friday 20th'.", "Scan for the Sports Day detail."],
      schoolNewsletter,
    ),
    q1(
      "e8b-skim-12",
      "standard",
      "Which question is best answered by skimming rather than scanning?",
      mcq(
        [
          "What is the text mainly about?",
          "What time does the train arrive?",
          "How much does the mango cost?",
          "On which page is the diagram?",
        ],
        0,
      ),
      "What is the text mainly about?",
      ["The main idea needs skimming; the others need one detail.", "Match each question to its skill."],
    ),
    q1(
      "e8b-skim-13",
      "standard",
      "Look at the timetable. What time does the Nairobi–Mombasa bus arrive?",
      mcq(["10:30", "13:30", "15:00", "11:40"], 2),
      "15:00",
      ["Route 7 goes to Mombasa and arrives at 15:00.", "Find the Mombasa row and read the 'Arrives' column."],
      timetableTable,
    ),
    q1(
      "e8b-skim-14",
      "standard",
      "Which of these is NOT a good skimming strategy?",
      mcq(
        [
          "Reading the title and headings",
          "Reading the first and last line of paragraphs",
          "Reading every word slowly and carefully",
          "Glancing at pictures and tables",
        ],
        2,
      ),
      "Reading every word slowly and carefully",
      ["Careful reading is not skimming.", "Skimming skips most of the words."],
      comprehensionSteps,
    ),
    q1(
      "e8b-skim-15",
      "standard",
      "Read the newsletter. What is the newsletter mainly about?",
      mcq(
        [
          "Only sports events at the school",
          "A list of school notices and news",
          "The history of the school",
          "How to join the library",
        ],
        1,
      ),
      "A list of school notices and news",
      ["The newsletter collects several school notices: Sports Day, library, lost and found.", "Skim all sections to find the common topic."],
      schoolNewsletter,
    ),
    q1(
      "e8b-skim-16",
      "advanced",
      "A student wants to check only whether an article mentions 'bees' or 'butterflies'. Which first step is best?",
      mcq(
        [
          "Read the whole article word by word",
          "Skim the title and headings for the topic",
          "Memorise the first paragraph",
          "Count the number of pages",
        ],
        1,
      ),
      "Skim the title and headings for the topic",
      ["The title and headings reveal the topic quickly.", "Skim first to find the gist."],
    ),
    q1(
      "e8b-skim-17",
      "standard",
      "Which text feature helps you scan a timetable fastest?",
      mcq(
        ["Long descriptive paragraphs", "Rows, columns and clear headings", "Rhyming verses", "Footnotes at the end"],
        1,
      ),
      "Rows, columns and clear headings",
      ["A table's rows and headings make details easy to find.", "Look for organised layout."],
      timetableTable,
    ),
    bq({
      key: "e8b-skim-18",
      difficulty: "standard",
      prompt:
        "A form asks two questions: (a) What is the passage about? (b) On which day is Sports Day? Which reading skills answer them in order?",
      answer: mcq(
        [
          "Scanning, then skimming",
          "Skimming, then scanning",
          "Careful reading, then scanning",
          "Scanning, then careful reading",
        ],
        1,
      ),
      finalAnswer: "Skimming for the main idea, then scanning for the day",
      steps: [
        ["Question (a) asks for the main idea.", "Identify what each question needs.", "M1"],
        ["Skim for the gist first, then scan for the specific day.", "Order the two skills correctly.", "A1"],
      ],
      diagram: schoolNewsletter,
    }),
    bq({
      key: "e8b-skim-19",
      difficulty: "standard",
      prompt:
        "Give TWO reasons why previewing a text before reading it closely is useful.",
      answer: text([
        "It prepares your brain for the topic",
        "It makes reading faster and easier",
        "It helps you predict what the text is about",
        "It shows the title, headings and layout",
      ]),
      finalAnswer: "e.g. It prepares the mind for the topic and makes reading faster",
      steps: [
        ["Previewing uses the title, headings, pictures and layout.", "Recall what previewing involves.", "M1"],
        ["Any two benefits: preparing the mind, predicting the topic, reading faster.", "Award 1 mark per valid reason, max 2.", "A1"],
      ],
    }),
    q1(
      "e8b-skim-20",
      "standard",
      "A pupil reads a long article to find one phone number. Which is the most efficient method?",
      mcq(
        [
          "Read every sentence aloud",
          "Scan the page quickly for digits and the word 'phone'",
          "Memorise the whole article",
          "Read only the pictures",
        ],
        1,
      ),
      "Scan the page quickly for digits and the word 'phone'",
      ["One specific detail needs scanning.", "Scan for the exact detail."],
    ),
    q1(
      "e8b-skim-21",
      "advanced",
      "Read the newsletter. Which question needs CAREFUL reading, not just skimming or scanning?",
      mcq(
        [
          "What day is Sports Day?",
          "How many books did the library receive?",
          "Why does the newsletter include a lost and found notice?",
          "Where should pupils collect lost items?",
        ],
        2,
      ),
      "Why does the newsletter include a lost and found notice?",
      ["The 'why' question asks for a reason and interpretation, which needs careful reading.", "Skim and scan find facts; careful reading finds reasons."],
      schoolNewsletter,
    ),
    bq({
      key: "e8b-skim-22",
      difficulty: "advanced",
      prompt:
        "Write the best order of steps for finding 'the arrival time of the Kisumu bus' in a timetable.",
      answer: text([
        "Look at the headings, find Kisumu row, read the Arrives column",
        "Preview the table, scan for Kisumu, read the arrival time",
        "Read headings, scan rows for Kisumu, check the Arrives column",
      ]),
      finalAnswer: "e.g. Preview the headings, scan for the Kisumu row, then read the Arrives column",
      steps: [
        ["Preview the table headings to know what each column means.", "Start with the layout.", "M1"],
        ["Scan the rows for Kisumu, then read the Arrives column value.", "Scan for the detail and check the right column.", "A1"],
      ],
      notes: ["Accept any order that previews, scans for Kisumu and reads the arrival column."],
      diagram: timetableTable,
    }),
  ],
});

const mainIdeaNotes = makeConcept({
  slug: "e8b-main-idea-notes",
  title: "Main idea, details and note-taking",
  summary:
    "Find the main idea of a passage, support it with details, and write clear notes in your own words.",
  lesson: {
    objectives: [
      "Identify the main idea of a paragraph or passage",
      "Distinguish supporting details from the main idea",
      "Recognise and remove irrelevant information",
      "Take short, clear notes in your own words",
    ],
    explanation: [
      "The main idea is what a whole passage is about — the single most important point. Every other sentence in the passage supports or explains it. The topic is the subject in a few words (for example, 'tree planting'), while the main idea is a full statement about that topic (for example, 'tree planting day was a success').",
      "Supporting details are the facts, examples and explanations that prove the main idea. If a sentence does not help explain the main idea, it is irrelevant and should be left out of your notes. In the tree-planting report, 'the pupils wore red T-shirts' may be a detail, but if it does not help the main point, it is not needed.",
      "Good note-taking means writing short points, not full sentences. Use your own words, keep only the important information, and use abbreviations where helpful: 'Pupils planted 200 seedlings' is a good note; copying the whole paragraph is not. Number your points or group them under headings so they stay organised.",
      "In examinations, questions may ask you to pick the main idea, spot the odd detail, or choose the best set of notes. Always test a sentence by asking: does this sentence support what the passage is mostly about?",
    ],
    keyFacts: [
      {
        title: "Main idea",
        statement: "The most important point that the whole passage supports.",
      },
      {
        title: "Supporting detail",
        statement: "A fact or example that proves or explains the main idea.",
      },
      {
        title: "Irrelevant detail",
        statement: "Information that does not help the main idea and can be left out.",
      },
      {
        title: "Good notes",
        statement: "Short points in your own words, keeping only key information.",
      },
    ],
    workedExample: {
      problem:
        "Paragraph: 'M daraja market was crowded on Saturday. Sellers displayed mangoes, sukuma and second-hand clothes. Buyers moved slowly between the stalls.' What is the main idea?",
      diagram: mainIdeaFlow,
      steps: [
        "The topic is 'Madaraja market on Saturday'.",
        "All the sentences describe a busy market scene.",
        "The main idea is that the market was crowded/busy on Saturday.",
      ],
      answer: "The market was crowded on Saturday",
    },
    commonMistakes: [
      "Confusing the topic (a few words) with the main idea (a full statement)",
      "Choosing a supporting detail as the main idea",
      "Writing notes as long sentences copied from the text",
      "Keeping irrelevant details in your notes",
    ],
    realLifeLink:
      "Taking notes in class and summarising a chapter in your own words are the same skill: find what matters and write it down briefly.",
    diagrams: [
      mainIdeaFlow,
      noteTakingTable,
      schoolNewsletter,
      img(
        LANG_IMG.library,
        "A pupil studying in a library",
        "Good note-taking helps you revise faster before exams.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Main idea",
      statement: "The central point that all other sentences in a passage support.",
    },
    {
      kind: "definition",
      title: "Supporting detail",
      statement: "Information that explains or proves the main idea.",
    },
    {
      kind: "convention",
      title: "Notes",
      statement: "Notes are short points in your own words, not copied sentences.",
    },
  ],
  questions: [
    q1(
      "e8b-note-01",
      "foundation",
      "What is the main idea of a passage?",
      mcq(
        [
          "A single interesting word",
          "The most important point the whole passage is about",
          "The first word of the passage",
          "A list of all the details",
        ],
        1,
      ),
      "The most important point the whole passage is about",
      ["The main idea is the central point.", "Recall the definition."],
    ),
    q1(
      "e8b-note-02",
      "foundation",
      "What is the difference between a topic and a main idea?",
      mcq(
        [
          "They mean exactly the same thing",
          "A topic is a few words naming the subject; a main idea is a full statement about it",
          "A topic is always longer than a main idea",
          "A main idea has no relation to the topic",
        ],
        1,
      ),
      "A topic is a few words naming the subject; a main idea is a full statement about it",
      ["Topic names the subject; main idea states the point.", "Contrast the two."],
    ),
    q1(
      "e8b-note-03",
      "foundation",
      "Good notes should be written ___.",
      text(["in your own words", "shortly", "briefly", "as key points"]),
      "in your own words",
      ["Notes are short points in your own words.", "Complete the rule for notes."],
    ),
    q1(
      "e8b-note-04",
      "foundation",
      "True or false: A supporting detail is the most important sentence in a passage.",
      mcq(["True", "False"], 1),
      "False",
      ["The main idea is the most important; details only support it.", "Check which is central."],
    ),
    q1(
      "e8b-note-05",
      "foundation",
      "Which of these is a good note for 'The library received two thousand new books'?",
      mcq(
        [
          "Library got 2000 new books",
          "The library, which is a place where books are kept, received a very large number of brand new books on Tuesday last week",
          "Books are nice",
          "Two thousand is a big number",
        ],
        0,
      ),
      "Library got 2000 new books",
      ["A good note is short, keeps the key fact and drops extra words.", "Pick the shortest accurate note."],
      schoolNewsletter,
    ),
    q1(
      "e8b-note-06",
      "foundation",
      "An irrelevant detail is one that ___.",
      text(["does not support the main idea", "is interesting", "is very long", "appears first"]),
      "does not support the main idea",
      ["Irrelevant details do not help explain the main point.", "Define 'irrelevant'."],
    ),
    q1(
      "e8b-note-07",
      "foundation",
      "The topic of a passage about planting trees is ___.",
      text(["tree planting", "planting trees", "trees"]),
      "tree planting",
      ["The topic names the subject in a few words.", "Name the subject briefly."],
    ),
    q1(
      "e8b-note-08",
      "foundation",
      "Which word best describes the main idea of 'M others queued early for the bus'?",
      mcq(["a detail", "the topic only", "the main idea", "a heading"], 2),
      "the main idea",
      ["The sentence states the central point of that mini-text.", "Identify the central statement."],
    ),
    q1(
      "e8b-note-09",
      "standard",
      "Read the newsletter. Which detail is NOT needed to support the main idea of the Sports Day notice?",
      mcq(
        [
          "All pupils must wear games kits",
          "Parents are invited from 9 a.m.",
          "The head teacher's favourite colour is green",
          "The Sports Day is on Friday 20th",
        ],
        2,
      ),
      "The head teacher's favourite colour is green",
      ["The favourite colour has nothing to do with Sports Day; it is irrelevant.", "Remove the detail that does not fit."],
      schoolNewsletter,
    ),
    q1(
      "e8b-note-10",
      "standard",
      "Which sentence is most likely to be the main idea of a paragraph?",
      mcq(
        [
          "For example, one pupil planted a mango seed.",
          "Tree planting helps the school and the environment.",
          "The pupils worked from eight in the morning.",
          "A rake is a garden tool.",
        ],
        1,
      ),
      "Tree planting helps the school and the environment.",
      ["The main idea sentence states the overall point; the others are examples or extra facts.", "Find the sentence that covers all the others."],
    ),
    q1(
      "e8b-note-11",
      "standard",
      "Which is the best heading for notes about a text describing how bees make honey?",
      mcq(
        ["How bees make honey", "Bees are insects", "Honey is sweet", "A day at the apiary with many interesting facts about insects"],
        0,
      ),
      "How bees make honey",
      ["A heading should be short and name the topic.", "Choose the brief, accurate heading."],
    ),
    q1(
      "e8b-note-12",
      "standard",
      "Which set of notes is best for the Sports Day notice?",
      mcq(
        [
          "Sports Day Friday 20th; wear games kits; parents welcome from 9 a.m.",
          "The school held many events last year and the pupils enjoyed them very much indeed",
          "Friday is a good day for sports and games",
          "Sports Day; kits; parents",
        ],
        0,
      ),
      "Sports Day Friday 20th; wear games kits; parents welcome from 9 a.m.",
      ["Good notes keep all key facts briefly in your own words.", "Pick the complete, short note set."],
      schoolNewsletter,
    ),
    q1(
      "e8b-note-13",
      "standard",
      "In a paragraph, most sentences explain or give evidence for ___.",
      text(["the main idea", "the title", "the author", "the punctuation"]),
      "the main idea",
      ["Supporting details back up the main idea.", "Complete the relationship."],
    ),
    q1(
      "e8b-note-14",
      "advanced",
      "Which is a supporting detail rather than a main idea?",
      mcq(
        [
          "Reading improves vocabulary",
          "Amina read two library books last term",
          "Reading is useful for students",
          "Students should read widely",
        ],
        1,
      ),
      "Amina read two library books last term",
      ["This is one specific example; the others state general points.", "Distinguish example from general statement."],
    ),
    q1(
      "e8b-note-15",
      "standard",
      "When taking notes from a passage, you should ___.",
      mcq(
        [
          "Copy every sentence word for word",
          "Write only the important points in your own words",
          "Write only the words you do not understand",
          "Draw pictures of everything",
        ],
        1,
      ),
      "Write only the important points in your own words",
      ["Notes are selective and in your own words.", "Recall the rule for note-taking."],
    ),
    bq({
      key: "e8b-note-16",
      difficulty: "standard",
      prompt:
        "A paragraph says: 'Exercise keeps the body strong. Running, swimming and cycling all make the heart work harder.' What is the main idea?",
      answer: mcq(
        [
          "Running is the best exercise",
          "Exercise keeps the body strong",
          "Swimming is fun",
          "The heart is a muscle",
        ],
        1,
      ),
      finalAnswer: "Exercise keeps the body strong",
      steps: [
        ["Ask what the whole paragraph is about.", "Identify the topic.", "M1"],
        ["The first sentence states the general point; the second gives examples.", "Separate main idea from supporting detail.", "A1"],
      ],
    }),
    q1(
      "e8b-note-17",
      "advanced",
      "Why should irrelevant details be left out of notes?",
      mcq(
        [
          "They make notes too short",
          "They do not support the main idea and waste time",
          "They are always wrong",
          "They are too difficult to spell",
        ],
        1,
      ),
      "They do not support the main idea and waste time",
      ["Notes should keep only what supports the main point.", "Explain the reason for selecting details."],
    ),
    bq({
      key: "e8b-note-18",
      difficulty: "standard",
      prompt:
        "Rewrite this sentence as a good note: 'The reading club meets every Wednesday at break time in the school library.'",
      answer: text([
        "Reading club meets Wednesdays at break time in library",
        "Reading club: Wednesdays, break time, library",
        "Reading club meets Wed break in library",
      ]),
      finalAnswer: "e.g. Reading club meets Wednesdays at break time in library",
      steps: [
        ["Keep only the key facts: what, when, where.", "Select the important information.", "M1"],
        ["Write it as a short point, dropping unneeded words.", "Compress into note form.", "A1"],
      ],
      notes: ["Accept any short note keeping the club, day, time and place."],
      diagram: noteTakingTable,
    }),
    q1(
      "e8b-note-19",
      "standard",
      "Read the newsletter. Which is the topic of the whole newsletter?",
      mcq(
        [
          "Sports Day only",
          "School news and notices",
          "The school library",
          "Lost property",
        ],
        1,
      ),
      "School news and notices",
      ["Several notices appear, so the overall topic is school news.", "Name what the whole text covers."],
      schoolNewsletter,
    ),
    q1(
      "e8b-note-20",
      "advanced",
      "A passage says: 'Many pupils walk to school. Some take the bus. A few ride bicycles.' What is the best main idea?",
      mcq(
        [
          "Bicycles are popular",
          "Pupils use different ways to get to school",
          "The bus is the best way",
          "Walking is dangerous",
        ],
        1,
      ),
      "Pupils use different ways to get to school",
      ["All sentences list different transport; the main idea must cover all of them.", "Find the statement that covers every detail."],
    ),
    bq({
      key: "e8b-note-21",
      difficulty: "advanced",
      prompt:
        "Which of these sentences from a report would you LEAVE OUT of your notes, and why?",
      answer: mcq(
        [
          "'The event raised KSh 5,000' — it is a key result",
          "'The head teacher wore a blue shirt' — it is an irrelevant detail",
          "'Fifty pupils attended' — it is an important figure",
          "'The rains delayed the games' — it explains a problem",
        ],
        1,
      ),
      finalAnswer: "The head teacher's shirt colour — it does not support the main idea",
      steps: [
        ["Test each sentence: does it support the main idea?", "Apply the main-idea test.", "M1"],
        ["The shirt colour is just description; the others are facts, figures or reasons.", "Identify the irrelevant detail.", "A1"],
      ],
    }),
  ],
});

const poetryElements = makeConcept({
  slug: "e8b-elements-of-poetry",
  title: "Elements of poetry",
  summary:
    "Recognise the building blocks of a poem: lines, stanzas, rhyme, rhythm, refrain, onomatopoeia and the speaker.",
  lesson: {
    objectives: [
      "Identify lines, stanzas and rhyme in a poem",
      "Read and label a rhyme scheme",
      "Recognise refrains and onomatopoeia",
      "Explain how repetition and sound create mood in a poem",
    ],
    explanation: [
      "A poem is different from a story: it is written in lines grouped into stanzas, and it often uses rhyme and rhythm to please the ear. A line is one row of words; a stanza is a group of lines, like a paragraph in a poem. 'The Rain' has two stanzas of four lines each.",
      "Rhyme means words that end with the same sound: land and hand, sky and fly, tune and moon. End rhyme happens at the ends of lines; internal rhyme happens inside a line. A rhyme scheme is the pattern of rhymes, written with letters: if lines 1 and 2 rhyme and lines 3 and 4 rhyme, the scheme is AABB.",
      "Rhythm is the beat or pattern of stressed and unstressed syllables that makes a poem musical when read aloud. A refrain is a line or phrase repeated in a poem or song, like a chorus; repetition makes poems memorable. Onomatopoeia is a word that sounds like what it means: drip, buzz, boom, hiss.",
      "The speaker is the voice or person the poem speaks through — not always the poet. Poets use these elements to create mood: soft rhymes and quiet words can feel calm, while sharp sounds and strong beats can feel exciting or angry.",
    ],
    keyFacts: [
      {
        title: "Stanza",
        statement: "A group of lines in a poem, like a paragraph.",
      },
      {
        title: "Rhyme scheme",
        statement: "The pattern of rhyming end words, written with letters such as AABB.",
      },
      {
        title: "Refrain",
        statement: "A line or phrase repeated in a poem or song.",
      },
      {
        title: "Onomatopoeia",
        statement: "A word whose sound imitates its meaning, like buzz or drip.",
      },
    ],
    workedExample: {
      problem:
        "In 'The Rain', the end words of the first stanza are land, hand, tin, skin. What is the rhyme scheme of the stanza?",
      diagram: rainPoem,
      steps: [
        "Label the rhyming pairs: land and hand rhyme (A); tin and skin rhyme (B).",
        "Write the letters in line order: A, A, B, B.",
        "The rhyme scheme is AABB.",
      ],
      answer: "AABB",
    },
    commonMistakes: [
      "Counting syllables instead of lines when asked about stanzas",
      "Writing the rhyme scheme in the wrong order",
      "Thinking the speaker is always the poet",
      "Missing a refrain because it is repeated rather than rhymed",
    ],
    realLifeLink:
      "Poems, song lyrics and even advertising jingles use rhyme, rhythm and refrains to stick in your memory.",
    diagrams: [
      rainPoem,
      nightPoem,
      poetryElementsTable,
      rhymeSchemeFlow,
      img(
        LANG_IMG.storyteller,
        "A storyteller performing for children",
        "Poetry is meant to be heard as well as read.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Stanza",
      statement: "A group of lines forming a unit in a poem.",
    },
    {
      kind: "definition",
      title: "Rhyme scheme",
      statement: "The ordered pattern of rhyming words at the ends of lines.",
    },
    {
      kind: "convention",
      title: "Refrain",
      statement: "A repeated line or phrase that returns like a chorus.",
    },
  ],
  questions: [
    q1(
      "e8b-poem-01",
      "foundation",
      "What is a stanza in a poem?",
      mcq(
        [
          "One single word",
          "A group of lines, like a paragraph in a poem",
          "The title of the poem",
          "A type of rhyme",
        ],
        1,
      ),
      "A group of lines, like a paragraph in a poem",
      ["A stanza groups lines together.", "Recall the definition."],
    ),
    q1(
      "e8b-poem-02",
      "foundation",
      "What is rhyme?",
      mcq(
        [
          "Words that mean the same",
          "Words that end with the same sound",
          "Words that start with the same letter",
          "Lines that repeat exactly",
        ],
        1,
      ),
      "Words that end with the same sound",
      ["Rhyme is about ending sounds, not spelling.", "Define rhyme."],
    ),
    q1(
      "e8b-poem-03",
      "foundation",
      "Which pair of words rhymes?",
      mcq(["cat and dog", "sky and fly", "run and walk", "big and small"], 1),
      "sky and fly",
      ["Sky and fly end with the same sound.", "Listen for the ending sound."],
    ),
    q1(
      "e8b-poem-04",
      "foundation",
      "A refrain is ___.",
      text(["a repeated line or phrase", "the first stanza", "a rhyming word", "the poem's title"]),
      "a repeated line or phrase",
      ["A refrain repeats like a chorus.", "Complete the definition."],
    ),
    q1(
      "e8b-poem-05",
      "foundation",
      "Which word is an example of onomatopoeia?",
      mcq(["beautiful", "buzz", "quickly", "under"], 1),
      "buzz",
      ["Buzz sounds like the noise it names.", "Find the word that imitates a sound."],
    ),
    q1(
      "e8b-poem-06",
      "foundation",
      "The speaker of a poem is ___.",
      text(["the voice the poem speaks through", "always the poet", "the reader", "the title"]),
      "the voice the poem speaks through",
      ["The speaker may be the poet or a character.", "Define 'speaker'."],
    ),
    q1(
      "e8b-poem-07",
      "foundation",
      "How many stanzas does 'The Rain' have?",
      mcq(["One", "Two", "Three", "Four"], 1),
      "Two",
      ["The poem has two groups of four lines separated by a blank line.", "Count the stanza groups."],
      rainPoem,
    ),
    q1(
      "e8b-poem-08",
      "foundation",
      "Which pair rhymes in 'The Rain': land, hand, tin, skin?",
      mcq(["land and tin", "hand and skin", "land and hand", "tin and land"], 2),
      "land and hand",
      ["Land and hand end with the same sound; they also start the rhyme scheme.", "Match the ending sounds."],
      rainPoem,
    ),
    q1(
      "e8b-poem-09",
      "foundation",
      "Poetry is usually written in ___.",
      text(["lines and stanzas", "long paragraphs", "numbered lists", "dialogue only"]),
      "lines and stanzas",
      ["Poems use lines grouped into stanzas.", "Recall the form of poetry."],
    ),
    q1(
      "e8b-poem-10",
      "standard",
      "What is the rhyme scheme of the first stanza of 'The Rain' (land, hand, tin, skin)?",
      mcq(["ABAB", "AABB", "ABBA", "AAAA"], 1),
      "AABB",
      ["Lines 1-2 rhyme (A) and lines 3-4 rhyme (B), giving AABB.", "Label each rhyming pair in order."],
      rainPoem,
    ),
    q1(
      "e8b-poem-11",
      "standard",
      "Which line of 'The Rain' contains onomatopoeia?",
      mcq(
        [
          "It taps on the roof and drums on the tin",
          "The rain comes down on the thirsty land",
          "Waking the sleeping and kissing the skin",
          "And the flowers sway",
        ],
        0,
      ),
      "It taps on the roof and drums on the tin",
      ["Taps and drums are words that imitate sounds.", "Find the sound-words."],
      rainPoem,
    ),
    q1(
      "e8b-poem-12",
      "standard",
      "What is the difference between rhyme and rhythm?",
      mcq(
        [
          "They mean the same thing",
          "Rhyme is matching end sounds; rhythm is the beat or pattern of the poem",
          "Rhyme is about speed; rhythm is about spelling",
          "Rhythm only happens in songs",
        ],
        1,
      ),
      "Rhyme is matching end sounds; rhythm is the beat or pattern of the poem",
      ["Rhyme matches sounds at line ends; rhythm is the poem's beat.", "Contrast the two elements."],
    ),
    q1(
      "e8b-poem-13",
      "standard",
      "In 'Nightfall', which words rhyme with 'sky'?",
      mcq(["paws", "fly", "tune", "old"], 1),
      "fly",
      ["Sky and fly end with the same sound.", "Check the rhyming pairs."],
      nightPoem,
    ),
    q1(
      "e8b-poem-14",
      "advanced",
      "Which best describes the mood created by 'The Rain' (soft rain, whisper, kisses the skin)?",
      mcq(["Angry", "Calm and gentle", "Exciting", "Sad"], 1),
      "Calm and gentle",
      ["Soft words and quiet images create a calm mood.", "Judge the feeling of the poem."],
      rainPoem,
    ),
    q1(
      "e8b-poem-15",
      "standard",
      "A line repeated in every stanza of a poem is called ___.",
      text(["a refrain", "a stanza", "a rhyme", "a title"]),
      "a refrain",
      ["A repeated line or phrase is a refrain.", "Name the repeated element."],
    ),
    q1(
      "e8b-poem-16",
      "advanced",
      "Why do poets repeat a refrain?",
      mcq(
        [
          "To make the poem longer only",
          "To make it memorable and give it a musical, chorus-like feel",
          "To confuse the reader",
          "To avoid using rhyme",
        ],
        1,
      ),
      "To make it memorable and give it a musical, chorus-like feel",
      ["Repetition helps readers remember and enjoy the poem.", "Explain the effect of a refrain."],
    ),
    q1(
      "e8b-poem-17",
      "advanced",
      "Which of these is an example of internal rhyme (rhyme inside a line)?",
      mcq(
        [
          "The rain falls on the land / Soft as a whisper, light as a hand",
          "I went to the store to buy some more",
          "Once upon a time in a land far away",
          "The cat sat on the mat and looked at a rat",
        ],
        3,
      ),
      "The cat sat on the mat and looked at a rat",
      ["Mat and rat rhyme inside the same line.", "Look for rhyming words within one line."],
    ),
    bq({
      key: "e8b-poem-18",
      difficulty: "standard",
      prompt:
        "Label the rhyme scheme of the first stanza of 'Nightfall' (sky, fly, tune, moon).",
      answer: mcq(["AABB", "ABAB", "ABBA", "AAAA"], 0),
      finalAnswer: "AABB",
      steps: [
        ["Sky and fly rhyme (A); tune and moon rhyme (B).", "Label the rhyming pairs.", "M1"],
        ["In line order the letters are A, A, B, B.", "Write the scheme.", "A1"],
      ],
      diagram: nightPoem,
    }),
    q1(
      "e8b-poem-19",
      "advanced",
      "Which line from 'Nightfall' best shows imagery (word pictures)?",
      mcq(
        [
          "The moon is a silver coin in the sky",
          "Nightfall is a poem",
          "There are four lines in this poem",
          "The poet wrote about the night",
        ],
        0,
      ),
      "The moon is a silver coin in the sky",
      ["It paints a picture of the moon in words.", "Find the line that creates a mental picture."],
      nightPoem,
    ),
    bq({
      key: "e8b-poem-20",
      difficulty: "standard",
      prompt:
        "Give TWO differences between a poem and a story or essay.",
      answer: mcq(
        [
          "Poems use paragraphs; essays use lines",
          "Poems are written in lines and stanzas and often use rhyme and rhythm; prose is written in paragraphs",
          "Poems have no words; essays have words",
          "There are no differences",
        ],
        1,
      ),
      finalAnswer: "e.g. A poem uses lines, stanzas, rhyme and rhythm; a story or essay uses paragraphs",
      steps: [
        ["Compare form: lines and stanzas versus paragraphs.", "Recall the structures.", "M1"],
        ["Compare sound devices: rhyme, rhythm and refrain versus ordinary sentences.", "State two differences.", "A1"],
      ],
      notes: ["Accept any two valid differences such as rhyme/rhythm or musical sound."],
    }),
    q1(
      "e8b-poem-21",
      "advanced",
      "Check the second stanza of 'The Rain' (end words: sings, swings, day, sway). What is its rhyme scheme?",
      mcq(["AABB", "ABAB", "ABBA", "AAAA"], 0),
      "AABB",
      ["Sings and swings rhyme (A); day and sway rhyme (B), giving AABB.", "Label the rhyming pairs in line order."],
      rainPoem,
    ),
    bq({
      key: "e8b-poem-22",
      difficulty: "advanced",
      prompt:
        "In 'Nightfall', the poet uses soft words like 'silver', 'moon', 'hushes' and 'velvet paws'. Which technique creates the calm night mood?",
      answer: mcq(
        [
          "Rhyme scheme",
          "Soft sounds and gentle imagery",
          "Onomatopoeia",
          "A refrain",
        ],
        1,
      ),
      finalAnswer: "Soft sounds and gentle imagery create the calm mood",
      steps: [
        ["Notice the quiet words: silver, hushes, still, velvet paws.", "Identify the sound and image choices.", "M1"],
        ["These soft sounds and calm pictures build a peaceful night mood.", "Link technique to mood.", "A1"],
      ],
      diagram: nightPoem,
    }),
  ],
});

const oralLiterature = makeConcept({
  slug: "e8b-oral-literature-proverbs",
  title: "Oral literature and proverbs",
  summary:
    "Explore stories, songs and wise sayings passed down by word of mouth, and learn to interpret Kenyan proverbs.",
  lesson: {
    objectives: [
      "Define oral literature and identify its main genres",
      "Explain the features that make oral literature memorable",
      "Recognise a proverb and explain its hidden meaning",
      "Match proverbs to the situations or morals they describe",
    ],
    explanation: [
      "Oral literature is literature that is spoken, sung or performed rather than written down. It includes folktales and fables (stories, often with animal characters and a moral), myths and legends (stories about heroes and the origins of things), riddles (puzzles), praise poems and work songs. In Kenya, oral literature was the library of the community long before books arrived.",
      "Oral literature has special features: repetition of lines and phrases, song and rhythm, dance and gestures, and audience participation — the listeners clap, answer back and even correct the teller. These features help people remember long stories and poems without writing them down.",
      "A proverb is a short wise saying that teaches a lesson through a hidden or figurative meaning. 'Haraka haraka haina baraka' literally means 'haste has no blessing', but it teaches that doing things too fast leads to mistakes. 'Penye nia pana njia' means 'where there is a will there is a way'.",
      "To understand a proverb, ask what situation it describes and what lesson it teaches. Proverbs often use animals, nature or everyday objects to stand for human behaviour. When you meet a proverb in an exam, first find the literal meaning, then the deeper lesson.",
    ],
    keyFacts: [
      {
        title: "Oral literature",
        statement: "Stories, songs, poems and sayings passed on by word of mouth.",
      },
      {
        title: "Folktale/fable",
        statement: "A traditional story, often with animals and a moral lesson.",
      },
      {
        title: "Proverb",
        statement: "A short wise saying with a hidden lesson.",
      },
      {
        title: "Audience participation",
        statement: "Listeners joining in with clapping, singing and answering back.",
      },
    ],
    workedExample: {
      problem:
        "An elder says 'Haraka haraka haina baraka' after a boy rushes through his homework and makes many mistakes. What does the proverb mean?",
      diagram: proverbTable,
      steps: [
        "Literal meaning: 'haste has no blessing'.",
        "Situation: the boy rushed and made mistakes.",
        "Lesson: rushing leads to errors; work carefully instead.",
      ],
      answer: "Rushing brings no good result; do things carefully",
    },
    commonMistakes: [
      "Taking a proverb literally instead of finding its hidden meaning",
      "Thinking oral literature must be written down",
      "Confusing a fable (with a moral) and a myth (about origins or gods)",
      "Forgetting that the audience takes part in oral performance",
    ],
    realLifeLink:
      "Grandparents still teach proverbs at home, and school competitions perform oral poetry and tell traditional stories.",
    diagrams: [
      oralLitFlow,
      proverbTable,
      folktalePassage,
      img(
        LANG_IMG.storyteller,
        "A traditional storyteller with listeners",
        "Oral literature keeps community history and wisdom alive.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Oral literature",
      statement: "Literature transmitted by speech and performance rather than writing.",
    },
    {
      kind: "definition",
      title: "Proverb",
      statement: "A short saying that teaches wisdom through a hidden meaning.",
    },
    {
      kind: "convention",
      title: "Performance features",
      statement: "Repetition, song, rhythm, dance and audience participation keep oral texts alive.",
    },
  ],
  questions: [
    q1(
      "e8b-oral-01",
      "foundation",
      "What is oral literature?",
      mcq(
        [
          "Literature written in books",
          "Stories, songs and sayings passed on by word of mouth",
          "Only modern poems",
          "Poetry about the mouth",
        ],
        1,
      ),
      "Stories, songs and sayings passed on by word of mouth",
      ["Oral literature lives in speech and performance.", "Recall the definition."],
    ),
    q1(
      "e8b-oral-02",
      "foundation",
      "What is a proverb?",
      mcq(
        [
          "A long novel",
          "A short wise saying with a hidden lesson",
          "A type of song",
          "A character in a story",
        ],
        1,
      ),
      "A short wise saying with a hidden lesson",
      ["Proverbs teach lessons through figurative meaning.", "Define a proverb."],
    ),
    q1(
      "e8b-oral-03",
      "foundation",
      "Which of these is an example of oral literature?",
      mcq(
        [
          "A printed textbook",
          "A traditional folktale told by a grandmother",
          "A computer program",
          "A newspaper report",
        ],
        1,
      ),
      "A traditional folktale told by a grandmother",
      ["Folktales passed by speech are oral literature.", "Find the spoken tradition."],
    ),
    q1(
      "e8b-oral-04",
      "foundation",
      "Which of these is a proverb?",
      mcq(
        [
          "The lion and the hare",
          "Haraka haraka haina baraka",
          "Twinkle, twinkle, little star",
          "Once upon a time",
        ],
        1,
      ),
      "Haraka haraka haina baraka",
      ["It is a short wise saying, not a story title or song lyric.", "Identify the proverb."],
      proverbTable,
    ),
    q1(
      "e8b-oral-05",
      "foundation",
      "Oral literature is passed from one generation to the next by ___.",
      text(["word of mouth", "speech", "telling", "performance"]),
      "word of mouth",
      ["Oral means spoken, so it travels by word of mouth.", "Complete the phrase."],
    ),
    q1(
      "e8b-oral-06",
      "foundation",
      "Which feature helps people remember oral stories?",
      mcq(
        ["Long complicated sentences",
         "Repetition, song and rhythm",
         "Footnotes and references",
         "Small print"],
        1,
      ),
      "Repetition, song and rhythm",
      ["These features make oral texts easy to remember.", "Recall the memory features."],
      oralLitFlow,
    ),
    q1(
      "e8b-oral-07",
      "foundation",
      "A folktale is ___.",
      text(["a traditional story", "a wise saying", "a type of poem", "a song"],
      ),
      "a traditional story",
      ["Folktales are traditional stories, often with a moral.", "Define 'folktale'."],
    ),
    q1(
      "e8b-oral-08",
      "foundation",
      "In oral performance, the audience often ___.",
      mcq(
        ["sits silently and leaves",
         "claps, sings and answers back",
         "writes everything down",
         "only watches silently"],
        1,
      ),
      "claps, sings and answers back",
      ["Audience participation is a key feature of oral literature.", "Recall how listeners join in."],
      oralLitFlow,
    ),
    q1(
      "e8b-oral-09",
      "standard",
      "What does 'Penye nia pana njia' mean?",
      mcq(
        [
          "The road is long",
          "Where there is a will there is a way",
          "Ways lead to nowhere",
          "Patience is everything",
        ],
        1,
      ),
      "Where there is a will there is a way",
      ["The proverb teaches that determination finds a solution.", "Match the proverb to its meaning."],
      proverbTable,
    ),
    q1(
      "e8b-oral-10",
      "standard",
      "Read the folktale. What is the moral of 'The Clever Hare'?",
      mcq(
        [
          "Lions are always strongest",
          "Brains and fair play can be stronger than force",
          "Hares should not fetch water",
          "Sharing is always bad",
        ],
        1,
      ),
      "Brains and fair play can be stronger than force",
      ["The hare's cleverness made the animals share fairly.", "Find the lesson of the story."],
      folktalePassage,
    ),
    q1(
      "e8b-oral-11",
      "standard",
      "Which of these is NOT a genre of oral literature?",
      mcq(
        ["Folktale", "Proverb", "Textbook chapter", "Praise poem"],
        2,
      ),
      "Textbook chapter",
      ["Textbooks are written literature, not oral.", "Exclude the written form."],
    ),
    q1(
      "e8b-oral-12",
      "advanced",
      "Why do proverbs often use animals or objects instead of people?",
      mcq(
        [
          "Because they are only about animals",
          "To hide the lesson and make it memorable",
          "Because people are boring",
          "To make them longer",
        ],
        1,
      ),
      "To hide the lesson and make it memorable",
      ["The figurative wording makes the wisdom stick.", "Explain the proverb's style."],
    ),
    q1(
      "e8b-oral-13",
      "standard",
      "Which proverb best teaches that we should help guests?",
      mcq(
        [
          "Haraka haraka haina baraka",
          "Mgeni siku mbili; siku ya tatu mpe jembe",
          "Penye nia pana njia",
          "Asiyefunzwa na mama hufunzwa na ulimwengu",
        ],
        1,
      ),
      "Mgeni siku mbili; siku ya tatu mpe jembe",
      ["It speaks of a guest and giving help.", "Match proverb to situation."],
      proverbTable,
    ),
    q1(
      "e8b-oral-14",
      "standard",
      "What is the literal meaning of 'Haraka haraka haina baraka'?",
      mcq(
        [
          "Running is healthy",
          "Haste has no blessing",
          "Blessings come quickly",
          "The hare is fast",
        ],
        1,
      ),
      "Haste has no blessing",
      ["The literal words say rushing brings no blessing.", "Separate literal from hidden meaning."],
      proverbTable,
    ),
    q1(
      "e8b-oral-15",
      "standard",
      "A story about how the leopard got its spots is best classed as ___.",
      mcq(["a proverb", "a myth or legend", "a timetable", "an essay"], 1),
      "a myth or legend",
      ["Stories explaining origins belong to myths and legends.", "Classify the oral genre."],
    ),
    q1(
      "e8b-oral-16",
      "advanced",
      "Why is repetition important in oral literature?",
      mcq(
        [
          "It makes stories boring",
          "It helps performers and listeners remember the words",
          "It replaces all the words",
          "It is only decoration",
        ],
        1,
      ),
      "It helps performers and listeners remember the words",
      ["Repeated lines act as memory hooks in oral texts.", "Explain the function of repetition."],
      oralLitFlow,
    ),
    bq({
      key: "e8b-oral-17",
      difficulty: "standard",
      prompt:
        "A performer sings a line, and the whole audience sings it back. What feature of oral literature is this?",
      answer: mcq(
        ["Footnoting", "Audience participation and refrain", "Silent reading", "A chapter summary"],
        1,
      ),
      finalAnswer: "Audience participation with a repeated refrain",
      steps: [
        ["Listeners joining in is audience participation.", "Identify the performance feature.", "M1"],
        ["The repeated sung line acts like a refrain.", "Name the repeated element.", "A1"],
      ],
      diagram: oralLitFlow,
    }),
    q1(
      "e8b-oral-18",
      "standard",
      "What lesson does 'Asiyefunzwa na mama hufunzwa na ulimwengu' teach?",
      mcq(
        [
          "Mothers are the only teachers",
          "If your mother does not teach you, life will teach you the hard way",
          "The world is a classroom",
          "Children should not listen to mothers",
        ],
        1,
      ),
      "If your mother does not teach you, life will teach you the hard way",
      ["The proverb warns that learning the hard way is painful.", "Interpret the proverb."],
      proverbTable,
    ),
    bq({
      key: "e8b-oral-19",
      difficulty: "standard",
      prompt:
        "Give TWO differences between a folktale and a fable.",
      answer: mcq(
        [
          "Both are identical",
          "A folktale is any traditional story; a fable is a short story, usually with animals, that teaches a moral",
          "Fables are always written; folktales never are",
          "Folktales have no characters",
        ],
        1,
      ),
      finalAnswer: "e.g. A folktale is any traditional oral story; a fable is short, often with animals, and ends with a moral",
      steps: [
        ["Define each: folktale = traditional story; fable = moral tale, often animal characters.", "Recall both genres.", "M1"],
        ["State two differences: scope and the moral/animal focus.", "Give two valid contrasts.", "A1"],
      ],
      notes: ["Accept answers noting fables are usually shorter and teach an explicit moral."],
    }),
    q1(
      "e8b-oral-20",
      "advanced",
      "A pupil says proverbs are 'old-fashioned' because they are not written. Which is the best reply?",
      mcq(
        [
          "You are right, they are useless",
          "Oral literature carries wisdom and history passed down by word of mouth, so it is still valuable",
          "Proverbs are only for old people",
          "Written books are the only real literature",
        ],
        1,
      ),
      "Oral literature carries wisdom and history passed down by word of mouth, so it is still valuable",
      ["Oral texts preserve community wisdom even without books.", "Evaluate the claim."],
    ),
    bq({
      key: "e8b-oral-21",
      difficulty: "advanced",
      prompt:
        "Match the proverb to the situation: (a) A student gives up on a difficult sum. (b) Someone finishes homework in five minutes and misses questions.",
      answer: mcq(
        [
          "(a) Penye nia pana njia; (b) Haraka haraka haina baraka",
          "(a) Haraka haraka haina baraka; (b) Penye nia pana njia",
          "Both should use Mgeni siku mbili",
          "Neither proverb fits",
        ],
        0,
      ),
      finalAnswer: "(a) Penye nia pana njia; (b) Haraka haraka haina baraka",
      steps: [
        ["Situation (a) needs determination: 'where there is a will there is a way'.", "Match each proverb's meaning.", "M1"],
        ["Situation (b) needs care over speed: 'haste has no blessing'.", "Match the second proverb.", "A1"],
      ],
      notes: ["Accept answers that correctly explain each match in words."],
      diagram: proverbTable,
    }),
  ],
});

/* ================================================================== */
/* Sub-strands and strand                                             */
/* ================================================================== */

const comprehensionSkills = {
  slug: "comprehension-skills",
  title: "Comprehension skills",
  description:
    "Read purposefully: skim for the main idea, scan for details, and take clear notes.",
  concepts: [skimmingScanning, mainIdeaNotes],
};

const poetryAndOral = {
  slug: "poetry-and-oral-literature",
  title: "Poetry and oral literature",
  description:
    "Study the elements of poetry and explore the proverbs, folktales and oral genres of Kenyan tradition.",
  concepts: [poetryElements, oralLiterature],
};

export const english8ExpandB: StrandSeed = {
  slug: "comprehension-poetry-and-oral-literature",
  title: "Comprehension, Poetry and Oral Literature",
  subStrands: [comprehensionSkills, poetryAndOral],
};
