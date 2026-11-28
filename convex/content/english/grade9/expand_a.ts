import { bq, flow, img, LANG_IMG, makeConcept, mcq, passage, q1, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 9 English — FIRST expansion strand.
 * Covers NEW topics not in the existing strands (reading: fact/opinion/attitude,
 * visuals, poetry, drama; grammar: count nouns, pronouns, modals, perfect tenses,
 * phrasal verbs, sentence types; writing: applications, emails, process,
 * narrative; listening & speaking: oral literature, speeches, media reports):
 * skimming/scanning/inference, context clues and figurative language,
 * direct and reported speech, and conditionals with the passive voice.
 * Question keys are prefixed "e9a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const riverCleanup = passage(
  "prose",
  [
    "Last Saturday, over two hundred pupils from Kileleshwa Academy joined a cleanup exercise along the Nairobi River.",
    "The river has been badly polluted for years, and last month's floods carried plastic waste into people's homes.",
    "By noon, the pupils had collected forty bags of rubbish, most of it plastic bottles and old tyres.",
    "The headteacher, Mrs Wanjiru, said the exercise showed that young people can change their environment when they work together.",
    "Next term, the school plans to plant trees along the riverbank and teach younger pupils about keeping the environment clean.",
  ],
  { title: "The Nairobi River Cleanup", source: "A school magazine report" },
);

const longDrySeason = passage(
  "prose",
  [
    "The drought was severe, and the once-green fields turned parched and brown.",
    "Mzee Kilonzo said the sun beat down on the village like a hammer on an anvil.",
    "The river, which had once murmured happily over stones, now lay silent and empty.",
    "Hunger stalked the village like a shadow; even the goats grew thin.",
    "Yet the elders remained hopeful: 'After every long night,' said the chief, 'the dawn always comes.'",
  ],
  { title: "The Long Dry Season", caption: "An extract from a story" },
);

const bookReport = passage(
  "prose",
  [
    "Juma's Story",
    "Juma found the old bicycle abandoned behind the market.",
    "Its chain was rusty and one tyre was flat, but Juma saw it as a treasure.",
    "He spent three weeks repairing it with parts he bought from a scrapyard.",
    "When he finally rode it to school, everyone clapped.",
  ],
  { title: "Juma's Story", caption: "A short narrative" },
);

const teacherDialogue = passage(
  "dialogue",
  [
    "Teacher: 'Did you finish your assignment, Amina?'",
    "Amina: 'Yes, teacher. I finished it last night.'",
    "Teacher: 'Will you help us prepare the hall?'",
    "Amina: 'I will, teacher. I can start after break.'",
    "Teacher: 'Do not forget your books tomorrow.'",
    "Amina: 'Thank you, teacher. I will bring them.'",
  ],
  { title: "A Conversation in Class", caption: "Reported speech practice" },
);

const boreholes = passage(
  "prose",
  [
    "Every dry season, the county government drills boreholes in drought-hit areas.",
    "If it does not rain this month, thousands of families will face severe water shortages.",
    "Last year, two boreholes were drilled near Kitui town, and they now supply water to three schools.",
    "When the rains finally came, the fields were watered and the harvest was saved.",
    "Had the boreholes not been dug earlier, the situation would have been much worse.",
  ],
  { title: "Water for Drought Areas", source: "A county report" },
);

const readingStrategyFlow = flow(
  "Choosing a reading strategy",
  [
    ["What do you need?", "Ask yourself the purpose of your reading.", "eye"],
    ["Skim for the main idea", "Read headings, first sentences and last lines quickly.", "search"],
    ["Scan for detail", "Move your eyes fast to find names, dates and figures.", "ear"],
    ["Read closely when needed", "Slow down for important ideas and infer meaning.", "check"],
  ],
  { caption: "Skim and scan are tools; choose the right one for the task." },
);

const devicesTable = table(
  ["Device", "What it does", "Example"],
  [
    ["Simile", "Compares using like or as", "as brave as a lion"],
    ["Metaphor", "Says one thing is another", "The classroom was a zoo"],
    ["Personification", "Gives human traits to things", "The wind whispered"],
    ["Hyperbole", "Deliberate exaggeration", "I have told you a million times"],
    ["Onomatopoeia", "Words that sound like the noise", "buzz, crash, splash"],
    ["Alliteration", "Repeated initial sounds", "Peter Piper picked"],
  ],
  "Common figurative devices",
);

const reportedTable = table(
  ["Direct speech", "Reported speech"],
  [
    ["'I am tired,' she said.", "She said (that) she was tired."],
    ["'I will come,' he said.", "He said (that) he would come."],
    ["'Did you finish?' he asked.", "He asked if/whether she had finished."],
    ["'Open the door,' she said.", "She told/ordered me to open the door."],
  ],
  "Reporting statements, questions and commands",
);

const conditionalTable = table(
  ["Type", "If-clause", "Main clause", "Use"],
  [
    ["Zero", "If + present", "present", "General truths"],
    ["First", "If + present", "will + verb", "Real future possibilities"],
    ["Second", "If + past", "would + verb", "Imaginary or unlikely"],
    ["Third", "If + past perfect", "would have + participle", "Regrets about the past"],
  ],
  "The four conditional types",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Comprehension skills                                  */
/* ------------------------------------------------------------------ */

const skimmingInference = makeConcept({
  slug: "e9a-skimming-scanning-inference",
  title: "Skimming, scanning and inference",
  summary:
    "Use skimming and scanning to find information fast, and draw inferences the author has implied.",
  lesson: {
    objectives: [
      "Tell the difference between skimming and scanning",
      "Choose the right reading strategy for a task",
      "Make and support inferences from a passage",
      "Write a brief summary of a text",
    ],
    explanation: [
      "Skimming means reading a text quickly to get its main idea. You look at the title, headings, first and last sentences, and any bold words. You do not read every word. Skimming answers questions like 'What is this text about?' and 'What is the writer's main point?'",
      "Scanning means searching a text quickly for a specific piece of information, such as a name, a date, a price or a place. Your eyes move fast over the page until the detail appears. You use scanning for questions like 'When is the deadline?' or 'How much is the fee?' When you scan, you may read only the words around the answer.",
      "Inference means working out what the author means without saying it directly. A text may state 'The pupils collected forty bags of rubbish'; from this we can infer that the river was very dirty and that people had been careless with their waste. Good inference is always supported by evidence: quote the words in the text that led you to your conclusion.",
      "A summary gives the main ideas of a text in your own words, usually one third of the original length or less. First find the main idea of each paragraph, then join them in order, leaving out examples and repeated details. Never add your own opinions to a summary.",
    ],
    keyFacts: [
      {
        title: "Skimming",
        statement: "Fast reading for the main idea, topic and purpose.",
      },
      {
        title: "Scanning",
        statement: "Fast searching for a specific detail such as a name, date or figure.",
      },
      {
        title: "Inference",
        statement: "A conclusion worked out from evidence in the text, not stated directly.",
      },
      {
        title: "Summary",
        statement: "The main ideas of a text in your own words, shorter than the original.",
      },
    ],
    workedExample: {
      problem: "Passage: 'The pupils collected forty bags of rubbish.' Infer what this tells us about the river before the cleanup.",
      steps: [
        "Find the evidence: 'forty bags of rubbish, mostly plastic bottles and tyres'.",
        "Work out what it implies: so much waste means the river was badly polluted.",
        "State the inference and the evidence together.",
      ],
      answer: "We can infer that the river was badly polluted because so much rubbish was collected.",
    },
    commonMistakes: [
      "Reading every word when the task only needs skimming or scanning",
      "Giving an inference with no evidence from the text",
      "Adding personal opinions or new information to a summary",
      "Confusing an inference with an opinion or guess",
    ],
    realLifeLink:
      "Skimming helps you preview a textbook chapter before a lesson; scanning helps you find a date in a timetable or the price on a receipt; inferring helps you understand what people really mean.",
    diagrams: [riverCleanup, readingStrategyFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Skimming",
      statement: "Skimming is reading quickly for the main idea, topic and purpose of a text.",
    },
    {
      kind: "principle",
      title: "Evidence for inferences",
      statement: "Every inference must be supported by a word or phrase quoted from the text.",
    },
  ],
  questions: [
    q1(
      "e9a-skimm-01",
      "foundation",
      "What is skimming?",
      mcq(
        ["Reading every word slowly", "Reading quickly for the main idea", "Memorising the whole text", "Reading only the title"],
        1,
      ),
      "Reading quickly for the main idea",
      ["Skimming gives the main idea fast; you do not read every word."],
    ),
    q1(
      "e9a-skimm-02",
      "foundation",
      "What is scanning?",
      mcq(
        ["Reading for the main idea", "Searching quickly for a specific detail", "Summarising a text", "Reading a poem aloud"],
        1,
      ),
      "Searching quickly for a specific detail",
      ["Scanning finds one detail, such as a date, name or figure."],
    ),
    q1(
      "e9a-skimm-03",
      "foundation",
      "You want to know what a whole chapter is about. Which strategy should you use?",
      mcq(["Scanning", "Skimming", "Copying", "Rereading every line"], 1),
      "Skimming",
      ["The main idea of a whole text is found by skimming."],
    ),
    q1(
      "e9a-skimm-04",
      "foundation",
      "You need the deadline date in a notice. Which strategy should you use?",
      mcq(["Skimming", "Summarising", "Scanning", "Predicting"], 2),
      "Scanning",
      ["A single detail like a date is found by scanning."],
    ),
    q1(
      "e9a-skimm-05",
      "foundation",
      "What does an inference tell you?",
      mcq(
        ["Only facts stated in the text", "What the author means without saying it directly", "The author's name", "How many pages the text has"],
        1,
      ),
      "What the author means without saying it directly",
      ["An inference reads between the lines using evidence."],
    ),
    q1(
      "e9a-skimm-06",
      "foundation",
      "When skimming, which parts do you usually read first?",
      mcq(
        ["Every single word", "The title, headings and first sentences", "Only the last page", "The footnotes only"],
        1,
      ),
      "The title, headings and first sentences",
      ["Titles and opening sentences carry the main idea."],
    ),
    q1(
      "e9a-skimm-07",
      "foundation",
      "True or false: Skimming means reading every word carefully.",
      mcq(["True", "False"], 1),
      "False",
      ["Skimming is fast reading for the main idea, not careful word-by-word reading."],
    ),
    q1(
      "e9a-skimm-08",
      "foundation",
      "What is a summary?",
      mcq(
        ["A copy of the whole text", "The main ideas of a text in your own words", "A list of every detail", "A question about the text"],
        1,
      ),
      "The main ideas of a text in your own words",
      ["A summary is shorter than the original and keeps only main ideas."],
    ),
    q1(
      "e9a-skimm-09",
      "foundation",
      "How many pupils joined the cleanup in the passage?",
      mcq(["Forty", "Two hundred", "Two", "Three"], 1),
      "Two hundred",
      ["The first line says 'over two hundred pupils'."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-10",
      "foundation",
      "What kind of rubbish was mostly collected?",
      mcq(
        ["Food waste", "Plastic bottles and old tyres", "Paper only", "Glass only"],
        1,
      ),
      "Plastic bottles and old tyres",
      ["The passage says 'most of it plastic bottles and old tyres'."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-11",
      "foundation",
      "What is the main topic of 'The Nairobi River Cleanup'?",
      mcq(
        ["Flood damage in homes", "Pupils cleaning a polluted river", "Planting trees in a garden", "Sports at Kileleshwa Academy"],
        1,
      ),
      "Pupils cleaning a polluted river",
      ["The whole passage is about the cleanup exercise."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-12",
      "foundation",
      "What should you do FIRST when you skim a passage?",
      mcq(
        ["Read every word", "Read the title, headings and opening lines", "Answer all the questions", "Count the paragraphs"],
        1,
      ),
      "Read the title, headings and opening lines",
      ["Start with the parts that carry the main idea."],
    ),
    q1(
      "e9a-skimm-13",
      "standard",
      "From the cleanup passage, what can we INFER about the river before the exercise?",
      mcq(
        ["It was clean and safe", "It was badly polluted with plastic waste", "It was used for fishing only", "It had just been built"],
        1,
      ),
      "It was badly polluted with plastic waste",
      ["Forty bags of plastic bottles and tyres imply heavy pollution."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-14",
      "standard",
      "Why were the pupils' actions important, according to the headteacher?",
      mcq(
        ["They won a prize", "They showed young people can change their environment", "They collected the most rubbish in Kenya", "They stopped the floods"],
        1,
      ),
      "They showed young people can change their environment",
      ["Mrs Wanjiru says the exercise showed young people can change their environment."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-15",
      "standard",
      "Which statement is supported by the passage but NOT stated directly?",
      mcq(
        ["The school plans to plant trees", "People had been careless with plastic waste", "The exercise happened last Saturday", "The headteacher is named Wanjiru"],
        1,
      ),
      "People had been careless with plastic waste",
      ["'Badly polluted for years' implies careless waste disposal."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-16",
      "advanced",
      "A pupil says: 'The river was polluted because the school was dirty.' Is this a fair inference?",
      mcq(
        ["Yes, the passage proves it", "No, the passage never mentions the school being dirty", "Yes, the school is always dirty", "No, because rivers cannot be polluted"],
        1,
      ),
      "No, the passage never mentions the school being dirty",
      ["An inference must come from evidence in the text."],
      riverCleanup,
    ),
    q1(
      "e9a-skimm-17",
      "standard",
      "What is the best title for 'The Long Dry Season' passage?",
      mcq(
        ["A Happy Village", "A Severe Drought and Hope", "The Chief's Speech", "Goats and Fields"],
        1,
      ),
      "A Severe Drought and Hope",
      ["The passage describes drought hardship ending with hope."],
      longDrySeason,
    ),
    q1(
      "e9a-skimm-18",
      "standard",
      "In 'The Long Dry Season', what does 'Hunger stalked the village like a shadow' suggest?",
      mcq(
        ["Hunger was a wild animal", "Hunger followed people everywhere and threatened them", "The village had no shadows", "People were afraid of the dark"],
        1,
      ),
      "Hunger followed people everywhere and threatened them",
      ["The personification of hunger as stalking shows constant threat."],
      longDrySeason,
    ),
    q1(
      "e9a-skimm-19",
      "standard",
      "What does the chief's words 'After every long night, the dawn always comes' imply?",
      mcq(
        ["The night lasts forever", "Hardship will end and better times will come", "It is always night in the village", "The sun is a candle"],
        1,
      ),
      "Hardship will end and better times will come",
      ["The dawn after night is a metaphor for hope after suffering."],
      longDrySeason,
    ),
    q1(
      "e9a-skimm-20",
      "standard",
      "Which detail shows the drought was severe?",
      mcq(
        ["The river murmured happily", "Fields turned parched and brown", "The chief spoke bravely", "Goats grew fat"],
        1,
      ),
      "Fields turned parched and brown",
      ["Parched, cracked fields are evidence of severe drought."],
      longDrySeason,
    ),
    bq({
      key: "e9a-skimm-21",
      difficulty: "standard",
      prompt: "Explain the difference between skimming and scanning in two sentences.",
      answer: text(["skimming finds the main idea, scanning finds specific detail"]),
      finalAnswer: "Skimming reads quickly for the main idea; scanning searches quickly for a specific detail.",
      steps: [
        ["Skimming = fast reading for the main idea of a whole text.", "Recall the definition of skimming.", "B1"],
        ["Scanning = fast searching for one specific detail.", "Recall the definition of scanning.", "A1"],
      ],
      notes: ["Accept any clear contrast between main idea and specific detail."],
    }),
    bq({
      key: "e9a-skimm-22",
      difficulty: "standard",
      prompt: "State TWO ways in which 'The Nairobi River Cleanup' shows that the school cares about the environment.",
      answer: text(["cleanup exercise", "planting trees", "teaching younger pupils"]),
      finalAnswer: "e.g. The pupils joined a river cleanup and the school plans to plant trees and teach pupils about the environment.",
      steps: [
        ["Find evidence of caring: cleanup, trees, teaching.", "Locate relevant details in the passage.", "B1"],
        ["Give any two correct points with support.", "Award 1 mark per correct supported point, max 2.", "A1"],
      ],
      notes: ["Accept any two: joining the cleanup, planning to plant trees, teaching younger pupils."],
    }),
    q1(
      "e9a-skimm-23",
      "standard",
      "Why is it important to support an inference with evidence?",
      mcq(
        ["To make the answer longer", "To prove the inference comes from the text, not a guess", "To confuse the reader", "To avoid reading the passage"],
        1,
      ),
      "To prove the inference comes from the text, not a guess",
      ["Evidence shows the conclusion was worked out from the text."],
    ),
    q1(
      "e9a-skimm-24",
      "standard",
      "In Juma's Story, why did Juma see the broken bicycle as a treasure?",
      mcq(
        ["It was brand new", "He had a chance to repair it and make it useful", "It was made of gold", "His father had given it to him"],
        1,
      ),
      "He had a chance to repair it and make it useful",
      ["Juma spent three weeks repairing it, so he valued the chance."],
      bookReport,
    ),
    q1(
      "e9a-skimm-25",
      "standard",
      "What is the best summary length for a 300-word passage in an exam?",
      mcq(
        ["Exactly 300 words", "About 100 words or less", "One sentence per paragraph copied exactly", "As long as possible"],
        1,
      ),
      "About 100 words or less",
      ["A summary keeps main ideas and is much shorter than the original."],
    ),
    q1(
      "e9a-skimm-26",
      "advanced",
      "Which of these should NOT be included in a summary?",
      mcq(
        ["Main ideas", "Key events", "Your personal opinion", "Important details"],
        2,
      ),
      "Your personal opinion",
      ["A summary reports the text; it does not add opinions."],
    ),
    bq({
      key: "e9a-skimm-27",
      difficulty: "advanced",
      prompt: "Summarise 'The Nairobi River Cleanup' in not more than 30 words.",
      answer: text(["pupils cleaned river collected rubbish school plans trees"]),
      finalAnswer: "Over 200 Kileleshwa Academy pupils collected 40 bags of rubbish from the polluted Nairobi River; the school now plans to plant trees and teach pupils to protect the environment.",
      steps: [
        ["Find main points: pupils, cleanup, amount of rubbish, future plans.", "Skim for the main ideas only.", "M1"],
        ["Write one short sentence using your own words, under 30 words.", "Leave out examples and opinions; keep order.", "A1"],
      ],
      notes: ["Accept any faithful summary under 30 words covering the cleanup and the plans."],
    }),
    q1(
      "e9a-skimm-28",
      "advanced",
      "A passage says: 'The queue stretched around the block; some people had waited since dawn.' What can be inferred?",
      mcq(
        ["The place was very popular or in high demand", "The people were waiting for a bus that never came", "It was night time", "The block was under construction"],
        0,
      ),
      "The place was very popular or in high demand",
      ["A long queue since dawn implies great demand for the service."],
    ),
    bq({
      key: "e9a-skimm-29",
      difficulty: "advanced",
      prompt: "Explain how you would find the following in a passage: (a) the main idea, (b) the fee amount, (c) what the writer really thinks.",
      answer: text(["skim scan infer"]),
      finalAnswer: "Skim for the main idea, scan for the fee amount, and infer the writer's real opinion from the words chosen.",
      steps: [
        ["Main idea → skim headings and topic sentences.", "Match each task to the right strategy.", "B1"],
        ["Fee amount → scan for numbers and figures.", "Match each task to the right strategy.", "B1"],
        ["Writer's real opinion → infer from loaded words and tone.", "Match each task to the right strategy.", "A1"],
      ],
    }),
    q1(
      "e9a-skimm-30",
      "advanced",
      "Why might a writer use a short, direct sentence like 'The river was dead.' instead of a longer description?",
      mcq(
        ["To save ink", "To create strong impact and show how serious the problem was", "Because writers are lazy", "To make the text longer"],
        1,
      ),
      "To create strong impact and show how serious the problem was",
      ["Short sentences can carry strong feeling and emphasis."],
    ),
  ],
});

const contextCluesLiterary = makeConcept({
  slug: "e9a-context-clues-literary",
  title: "Context clues and figurative language",
  summary:
    "Work out unknown words from context clues and recognise similes, metaphors, personification and other literary devices.",
  lesson: {
    objectives: [
      "Use context clues to guess the meaning of unfamiliar words",
      "Identify similes, metaphors, personification, hyperbole and onomatopoeia",
      "Explain the effect of figurative language in a passage",
      "Choose the best word to complete a sentence",
    ],
    explanation: [
      "Context clues are hints in the words around an unfamiliar word. There are several types. A definition clue explains the word: 'The arid land, that is, land with no rain, could grow nothing.' An example clue gives instances: 'Crops like maize and beans failed.' A contrast clue signals the opposite: 'Unlike the wet season, the dry season brought drought.' An inference clue makes you work it out from the situation.",
      "Figurative language makes writing vivid and interesting. A simile compares two things using 'like' or 'as': 'brave as a lion'. A metaphor says one thing IS another: 'The classroom was a zoo.' Personification gives human qualities to things: 'The wind whispered.' Hyperbole is deliberate exaggeration: 'I have told you a million times.' Onomatopoeia is a word that imitates a sound: 'buzz', 'crash', 'splash'. Alliteration repeats initial sounds: 'Peter Piper picked a peck'.",
      "In 'The Long Dry Season', the writer says the sun beat down 'like a hammer on an anvil', a simile showing the sun's fierce heat. 'The river... now lay silent and empty' personifies the river as if it could be silent. 'Hunger stalked the village like a shadow' personifies hunger as a hunter. The chief's 'dawn always comes' uses dawn as a metaphor for hope.",
      "When you meet a difficult word, do not panic. Read the whole sentence, then the sentences before and after. Look for definition, example, contrast or inference clues. Check that your guessed meaning makes sense in the sentence.",
    ],
    keyFacts: [
      {
        title: "Context clue",
        statement: "A hint in the surrounding words that helps you guess a word's meaning.",
      },
      {
        title: "Simile",
        statement: "A comparison using 'like' or 'as'.",
      },
      {
        title: "Metaphor",
        statement: "A comparison that says one thing is another, without 'like' or 'as'.",
      },
      {
        title: "Personification",
        statement: "Giving human actions or feelings to non-human things.",
      },
      {
        title: "Hyperbole",
        statement: "Deliberate exaggeration for effect.",
      },
    ],
    workedExample: {
      problem: "Find the meaning of 'parched' in: 'The drought was severe, and the once-green fields turned parched and brown.'",
      steps: [
        "Read the clue 'drought' and 'brown' — the fields had no water.",
        "Guess a meaning that fits: very dry.",
        "Check: 'parched and brown' makes sense for dry, cracked earth.",
      ],
      answer: "Parched means extremely dry.",
    },
    commonMistakes: [
      "Ignoring the sentences around an unfamiliar word",
      "Confusing a simile (uses like/as) with a metaphor (no like/as)",
      "Taking hyperbole literally — it is deliberate exaggeration",
      "Forgetting that personification gives human qualities to things",
    ],
    realLifeLink:
      "Context clues help you read new words in textbooks, novels and even instructions; figurative language is everywhere — songs, adverts, proverbs and speeches.",
    diagrams: [longDrySeason, devicesTable, img(LANG_IMG.readingTree, "A quiet reading corner")],
  },
  principles: [
    {
      kind: "definition",
      title: "Context clue",
      statement: "Context clues are hints in surrounding words used to work out an unfamiliar word's meaning.",
    },
    {
      kind: "principle",
      title: "Types of clues",
      statement: "Definition, example, contrast and inference clues all help you guess meaning.",
    },
  ],
  questions: [
    q1(
      "e9a-clue-01",
      "foundation",
      "What are context clues?",
      mcq(
        ["Answers given at the back of a book", "Hints in surrounding words that help you guess a word's meaning", "Marks on a test paper", "Rules of grammar"],
        1,
      ),
      "Hints in surrounding words that help you guess a word's meaning",
      ["Context means the words around a word."],
    ),
    q1(
      "e9a-clue-02",
      "foundation",
      "A simile compares two things using which words?",
      mcq(["and, but", "like or as", "is, are", "the, a"], 1),
      "like or as",
      ["Similes use 'like' or 'as' to compare."],
    ),
    q1(
      "e9a-clue-03",
      "foundation",
      "Which of these is a simile?",
      mcq(
        ["The sun is a ball of fire", "She runs like the wind", "The wind whispered", "I told you a million times"],
        1,
      ),
      "She runs like the wind",
      ["It uses 'like' to compare running to wind."],
    ),
    q1(
      "e9a-clue-04",
      "foundation",
      "A metaphor is different from a simile because it…",
      mcq(
        ["uses 'like' or 'as'", "says one thing IS another, without like or as", "is always funny", "uses numbers"],
        1,
      ),
      "says one thing IS another, without like or as",
      ["'The classroom was a zoo' is a metaphor; it never uses like/as."],
    ),
    q1(
      "e9a-clue-05",
      "foundation",
      "What does personification do?",
      mcq(
        ["Gives human qualities to non-human things", "Compares using like", "Exaggerates wildly", "Repeats sounds"],
        0,
      ),
      "Gives human qualities to non-human things",
      ["'The wind whispered' gives the wind a human action."],
    ),
    q1(
      "e9a-clue-06",
      "foundation",
      "'I have told you a million times!' is an example of…",
      mcq(["simile", "metaphor", "hyperbole", "onomatopoeia"], 2),
      "hyperbole",
      ["Deliberate exaggeration is hyperbole."],
    ),
    q1(
      "e9a-clue-07",
      "foundation",
      "Which word imitates a sound?",
      mcq(["beautiful", "crash", "quickly", "under"], 1),
      "crash",
      ["Onomatopoeia words sound like the noise they name."],
    ),
    q1(
      "e9a-clue-08",
      "foundation",
      "In 'The river murmured happily', the river is…",
      mcq(
        ["compared to a bird", "personified as if it could murmur and feel happy", "described as very loud", "given a human name only"],
        1,
      ),
      "personified as if it could murmur and feel happy",
      ["Murmuring and happiness are human traits given to the river."],
      longDrySeason,
    ),
    q1(
      "e9a-clue-09",
      "foundation",
      "'The sun beat down like a hammer on an anvil' is a…",
      mcq(["metaphor", "simile", "proverb", "report"], 1),
      "simile",
      ["It compares the sun to a hammer using 'like'."],
      longDrySeason,
    ),
    q1(
      "e9a-clue-10",
      "foundation",
      "What clue type explains a word directly?",
      mcq(
        ["definition clue", "example clue", "contrast clue", "sound clue"],
        0,
      ),
      "definition clue",
      ["A definition clue states the meaning, e.g. 'parched, that is, very dry'."],
    ),
    q1(
      "e9a-clue-11",
      "foundation",
      "In 'Unlike the wet season, the dry season brought drought', the clue for 'unlike' is a…",
      mcq(["definition", "contrast", "example", "inference"], 1),
      "contrast",
      ["'Unlike' signals an opposite is coming."],
    ),
    q1(
      "e9a-clue-12",
      "foundation",
      "Alliteration means…",
      mcq(
        ["repeating the same final sound", "repeating the same initial sound", "using many metaphors", "asking a question"],
        1,
      ),
      "repeating the same initial sound",
      ["'Peter Piper picked' repeats the /p/ sound."],
    ),
    q1(
      "e9a-clue-13",
      "standard",
      "Use the context: 'The arid land, which received almost no rain, could grow nothing.' What does 'arid' mean?",
      mcq(["very wet", "very dry", "very fertile", "very cold"], 1),
      "very dry",
      ["The definition clue 'almost no rain' explains arid."],
    ),
    q1(
      "e9a-clue-14",
      "standard",
      "In 'The market was cacophonous — a noisy mixture of shouts, horns and songs', what does 'cacophonous' mean?",
      mcq(
        ["very quiet", "full of harsh, mixed noise", "very beautiful", "expensive"],
        1,
      ),
      "full of harsh, mixed noise",
      ["The definition clue 'noisy mixture' explains it."],
    ),
    q1(
      "e9a-clue-15",
      "standard",
      "'Mzee Kilonzo said the sun beat down on the village.' The word 'beat down' suggests the sun was…",
      mcq(
        ["gentle and weak", "very strong and harsh", "invisible", "rising slowly"],
        1,
      ),
      "very strong and harsh",
      ["The hammer simile shows the sun was fierce."],
      longDrySeason,
    ),
    q1(
      "e9a-clue-16",
      "standard",
      "Which is a METAPHOR in 'The Long Dry Season'?",
      mcq(
        ["like a hammer on an anvil", "the dawn always comes", "even the goats grew thin", "the river lay silent"],
        1,
      ),
      "the dawn always comes",
      ["Dawn stands for hope after hardship — no 'like' or 'as' is used."],
      longDrySeason,
    ),
    q1(
      "e9a-clue-17",
      "standard",
      "What effect does 'Hunger stalked the village like a shadow' create?",
      mcq(
        ["It makes hunger funny", "It makes hunger seem like a dangerous hunter following everyone", "It describes a real animal", "It explains farming"],
        1,
      ),
      "It makes hunger seem like a dangerous hunter following everyone",
      ["Personifying hunger as stalking creates fear and menace."],
      longDrySeason,
    ),
    q1(
      "e9a-clue-18",
      "standard",
      "A word is followed by an EXAMPLE clue. Which sentence shows one?",
      mcq(
        [
          "The frugal trader, who saved every coin, bought nothing new.",
          "Instruments such as drums and flutes filled the air.",
          "Unlike his brother, Juma was lazy.",
          "She ran and ran.",
        ],
        1,
      ),
      "Instruments such as drums and flutes filled the air.",
      ["Drums and flutes are examples helping guess 'instruments'."],
    ),
    q1(
      "e9a-clue-19",
      "standard",
      "Why do writers use figurative language?",
      mcq(
        ["To use fewer words always", "To make descriptions vivid and create strong images", "To confuse readers", "To sound more formal only"],
        1,
      ),
      "To make descriptions vivid and create strong images",
      ["Figurative language paints pictures in the reader's mind."],
    ),
    bq({
      key: "e9a-clue-20",
      difficulty: "standard",
      prompt: "Explain the difference between a simile and a metaphor, giving one example of each.",
      answer: text(["simile uses like or as, metaphor says one thing is another"]),
      finalAnswer: "A simile compares using 'like' or 'as' (e.g. 'brave as a lion'); a metaphor says one thing is another (e.g. 'The classroom was a zoo').",
      steps: [
        ["Simile: comparison with 'like' or 'as'.", "Recall the definition.", "B1"],
        ["Metaphor: says one thing IS another, no like/as.", "Recall the definition and contrast.", "A1"],
      ],
      notes: ["Accept any correct pair of examples."],
    }),
    bq({
      key: "e9a-clue-21",
      difficulty: "standard",
      prompt: "Identify the figurative device in each: (a) 'The wind whispered through the trees.' (b) 'He is as tall as a giraffe.' (c) 'I have waited a thousand years.'",
      answer: text(["personification simile hyperbole"]),
      finalAnswer: "(a) personification (b) simile (c) hyperbole",
      steps: [
        ["(a) 'whispered' is a human action given to wind → personification.", "Match the device to the clue.", "B1"],
        ["(b) 'as tall as' uses 'as' → simile.", "Match the device to the clue.", "B1"],
        ["(c) 'a thousand years' is deliberate exaggeration → hyperbole.", "Match the device to the clue.", "A1"],
      ],
    }),
    q1(
      "e9a-clue-22",
      "standard",
      "'The classroom was a zoo' is an example of a metaphor because it…",
      mcq(
        ["uses the word 'like'", "says the classroom IS a zoo to show it was noisy and wild", "is a proverb", "describes animals"],
        1,
      ),
      "says the classroom IS a zoo to show it was noisy and wild",
      ["The metaphor equates the classroom with a zoo without using like/as."],
    ),
    q1(
      "e9a-clue-23",
      "standard",
      "What does onomatopoeia add to a story?",
      mcq(
        ["Rhyme", "Sounds that make the reader hear the action", "Facts and figures", "Speech marks"],
        1,
      ),
      "Sounds that make the reader hear the action",
      ["Words like 'buzz' and 'splash' imitate real sounds."],
    ),
    q1(
      "e9a-clue-24",
      "standard",
      "In 'The parched earth cracked like an old pot', 'parched' most nearly means…",
      mcq(["frozen", "very dry", "covered in water", "soft and muddy"], 1),
      "very dry",
      ["Cracked earth after drought shows parched = extremely dry."],
    ),
    q1(
      "e9a-clue-25",
      "advanced",
      "Which sentence contains a CONTRAST clue for the word 'frugal'?",
      mcq(
        [
          "The frugal woman, who never wasted a coin, saved all year.",
          "Unlike her wasteful brother, the frugal sister saved everything.",
          "The frugal dog barked loudly.",
          "Frugal is a kind of food.",
        ],
        1,
      ),
      "Unlike her wasteful brother, the frugal sister saved everything.",
      ["'Unlike her wasteful brother' signals the opposite meaning."],
    ),
    bq({
      key: "e9a-clue-26",
      difficulty: "advanced",
      prompt: "Explain what the chief means by 'After every long night, the dawn always comes' and name the literary device used.",
      answer: text(["dawn means hope after hardship metaphor"]),
      finalAnswer: "The chief means that after every period of suffering, better times will come; 'dawn' is a metaphor for hope.",
      steps: [
        ["Literal image: night ends when dawn comes.", "Read the literal meaning first.", "B1"],
        ["Link to context: night = drought/hardship, dawn = relief/hope.", "Use context to interpret the image.", "M1"],
        ["Name the device: dawn standing for hope is a metaphor.", "Identify the figurative device.", "A1"],
      ],
    }),
    q1(
      "e9a-clue-27",
      "advanced",
      "Why is 'Hunger stalked the village' more effective than 'There was hunger in the village'?",
      mcq(
        ["It is shorter", "It personifies hunger as a hunter, making the threat feel real and frightening", "It uses bigger words only", "It gives a definition"],
        1,
      ),
      "It personifies hunger as a hunter, making the threat feel real and frightening",
      ["Figurative language creates stronger images and emotion."],
      longDrySeason,
    ),
    bq({
      key: "e9a-clue-28",
      difficulty: "advanced",
      prompt: "A sentence reads: 'The new market was a beehive on Saturday.' Explain the metaphor and what it tells the reader.",
      answer: text(["market compared to beehive busy crowded"]),
      finalAnswer: "The market is compared to a beehive, telling the reader it was extremely busy and crowded with people moving about.",
      steps: [
        ["A beehive is full of bees busily moving and buzzing.", "Think about what a beehive suggests.", "B1"],
        ["The metaphor tells us the market was crowded and active like bees.", "Link the image to the market's meaning.", "M1"],
        ["State both the comparison and its effect on the reader.", "Explain the device and its purpose.", "A1"],
      ],
    }),
    q1(
      "e9a-clue-29",
      "advanced",
      "Which is NOT a type of context clue?",
      mcq(
        ["definition clue", "example clue", "contrast clue", "rhyme clue"],
        3,
      ),
      "rhyme clue",
      ["Clues are definition, example, contrast and inference — not rhyme."],
    ),
    q1(
      "e9a-clue-30",
      "advanced",
      "'The old man was a library of stories.' This metaphor suggests he…",
      mcq(
        ["worked in a library", "knew an enormous number of stories", "was very quiet", "loved books only"],
        1,
      ),
      "knew an enormous number of stories",
      ["A library holds countless books; so he holds countless stories."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Language structure                                    */
/* ------------------------------------------------------------------ */

const reportedSpeech = makeConcept({
  slug: "e9a-direct-reported-speech",
  title: "Direct and reported speech",
  summary:
    "Change direct speech into reported speech, shifting tenses and handling questions and commands correctly.",
  lesson: {
    objectives: [
      "Report statements with correct tense changes (backshift)",
      "Report yes/no questions using if or whether",
      "Report wh- questions without question marks",
      "Report commands and requests with told/asked/ordered",
    ],
    explanation: [
      "Reported speech tells what someone said without their exact words. When the reporting verb is in the past (said, asked, told), we usually move the tense one step back: 'I am tired' becomes 'she was tired'; 'I will come' becomes 'he would come'; 'I have finished' becomes 'she had finished'; 'I can help' becomes 'he could help'. This is called backshift.",
      "Pronouns and time words change too: 'I' becomes 'she/he', 'my' becomes 'her/his', 'today' becomes 'that day', 'tomorrow' becomes 'the next day', 'here' becomes 'there'. If the situation is still true or the words were very recent, the tense may stay the same, but in exams the backshift is expected.",
      "For questions, use asked. Yes/no questions take 'if' or 'whether': 'Did you finish?' becomes 'He asked if she had finished.' Wh- questions keep the question word but use statement word order: 'Where do you live?' becomes 'She asked where he lived.' No question mark is used.",
      "Commands and requests use told, ordered, asked or requested plus an infinitive: 'Open the door' becomes 'She told me to open the door.' Negative commands add 'not': 'Do not be late' becomes 'He told us not to be late.'",
    ],
    keyFacts: [
      {
        title: "Backshift",
        statement: "am→was, will→would, have→had, can→could when reporting in the past.",
      },
      {
        title: "Pronoun shift",
        statement: "I→she/he, my→her/his, we→they, today→that day.",
      },
      {
        title: "Reported questions",
        statement: "asked + if/whether for yes/no questions; asked + wh-word + statement order for wh- questions.",
      },
      {
        title: "Commands",
        statement: "told/ordered/asked + person + to + verb; add 'not' for negatives.",
      },
    ],
    workedExample: {
      problem: "Report: 'I will finish the work tomorrow,' said Otieno.",
      steps: [
        "Reporting verb 'said' is past, so backshift: will → would.",
        "Change 'I' to 'he' and 'tomorrow' to 'the next day'.",
        "Add 'that' optionally: Otieno said (that) he would finish the work the next day.",
      ],
      answer: "Otieno said (that) he would finish the work the next day.",
    },
    commonMistakes: [
      "Keeping 'will' instead of changing to 'would' after 'said'",
      "Using question word order or a question mark in reported questions",
      "Forgetting to change 'I' and 'my' to 'she/he' and 'her/his'",
      "Saying 'told' without the person: 'She told to open the door' is wrong",
    ],
    realLifeLink:
      "You report speech whenever you tell your parents what a friend said, write a message for someone absent, or retell what the teacher instructed.",
    diagrams: [teacherDialogue, reportedTable, img(LANG_IMG.debate, "A class discussion")],
  },
  principles: [
    {
      kind: "principle",
      title: "Backshift",
      statement: "After a past reporting verb, shift the verb one tense back and change pronouns and time words.",
    },
    {
      kind: "principle",
      title: "Question reporting",
      statement: "Yes/no questions need 'if' or 'whether'; wh- questions keep the question word but use statement order.",
    },
  ],
  questions: [
    q1(
      "e9a-rep-01",
      "foundation",
      "When we report speech, what usually happens to 'will'?",
      mcq(["stays will", "changes to would", "changes to shall", "is deleted"], 1),
      "changes to would",
      ["Backshift: will → would after a past reporting verb."],
    ),
    q1(
      "e9a-rep-02",
      "foundation",
      "In reported speech, 'I' usually changes to…",
      mcq(["me", "she or he", "they", "we"], 1),
      "she or he",
      ["First person pronouns shift to match the original speaker."],
    ),
    q1(
      "e9a-rep-03",
      "foundation",
      "Which sentence is correct reported speech for 'I am happy,' said Wanjiru?",
      mcq(
        ["Wanjiru said she is happy.", "Wanjiru said she was happy.", "Wanjiru said I was happy.", "Wanjiru said she were happy."],
        1,
      ),
      "Wanjiru said she was happy.",
      ["Backshift am→was and change I→she."],
    ),
    q1(
      "e9a-rep-04",
      "foundation",
      "What reporting verb do we use for questions?",
      mcq(["said", "asked", "told", "spoke"], 1),
      "asked",
      ["Questions are reported with 'asked'."],
    ),
    q1(
      "e9a-rep-05",
      "foundation",
      "A yes/no question like 'Did you finish?' is reported using…",
      mcq(["where", "if or whether", "that", "to"], 1),
      "if or whether",
      ["Yes/no questions need if/whether after asked."],
    ),
    q1(
      "e9a-rep-06",
      "foundation",
      "What punctuation mark ends a reported question?",
      mcq(["question mark", "full stop", "exclamation mark", "comma"], 1),
      "full stop",
      ["Reported questions are statements, so they end with a full stop."],
    ),
    q1(
      "e9a-rep-07",
      "foundation",
      "'Open the door,' she said to me. Reported: She told me…",
      mcq(
        ["open the door", "to open the door", "opening the door", "that open the door"],
        1,
      ),
      "to open the door",
      ["Commands use told/asked + person + to + verb."],
    ),
    q1(
      "e9a-rep-08",
      "foundation",
      "What does 'tomorrow' usually become in reported speech?",
      mcq(["today", "the next day", "yesterday", "now"], 1),
      "the next day",
      ["Time words shift: tomorrow → the next day."],
    ),
    q1(
      "e9a-rep-09",
      "foundation",
      "Which word shows reported speech?",
      mcq(["quickly", "said", "under", "happy"], 1),
      "said",
      ["said, asked and told introduce reported speech."],
    ),
    q1(
      "e9a-rep-10",
      "foundation",
      "'I can help you,' he said. Reported: He said he ___ help me.",
      mcq(["can", "could", "will", "shall"], 1),
      "could",
      ["Backshift: can → could."],
    ),
    q1(
      "e9a-rep-11",
      "foundation",
      "Which sentence is reported speech?",
      mcq(
        ["She said, 'I am late.'", "She said she was late.", "'I am late,' she said.", "She says 'I am late.'"],
        1,
      ),
      "She said she was late.",
      ["Reported speech has no speech marks and backshifted verbs."],
    ),
    q1(
      "e9a-rep-12",
      "foundation",
      "In the dialogue, what did Amina say about her assignment?",
      mcq(
        ["She had not started it", "She had finished it the night before", "She would finish it tomorrow", "She lost it"],
        1,
      ),
      "She had finished it the night before",
      ["Amina said: 'Yes, teacher. I finished it last night.'"],
      teacherDialogue,
    ),
    q1(
      "e9a-rep-13",
      "standard",
      "Report: 'I have finished my work,' said Kamau.",
      mcq(
        [
          "Kamau said he has finished his work.",
          "Kamau said he had finished his work.",
          "Kamau said I had finished my work.",
          "Kamau said he finished his work yesterday only.",
        ],
        1,
      ),
      "Kamau said he had finished his work.",
      ["Backshift have finished → had finished; I→he, my→his."],
    ),
    q1(
      "e9a-rep-14",
      "standard",
      "Report the question: 'Where do you live?' asked the teacher.",
      mcq(
        [
          "The teacher asked where do you live?",
          "The teacher asked where I lived.",
          "The teacher asked where did I live?",
          "The teacher asked where I live?",
        ],
        1,
      ),
      "The teacher asked where I lived.",
      ["Wh- questions keep the wh-word but use statement order and backshift."],
    ),
    q1(
      "e9a-rep-15",
      "standard",
      "Report: 'Did you enjoy the match?' she asked me.",
      mcq(
        [
          "She asked did I enjoy the match.",
          "She asked if I had enjoyed the match.",
          "She asked whether I enjoy the match?",
          "She asked me did I enjoy the match?",
        ],
        1,
      ),
      "She asked if I had enjoyed the match.",
      ["Yes/no question → asked + if + backshifted verb."],
    ),
    q1(
      "e9a-rep-16",
      "standard",
      "Report the command: 'Do not be late,' the coach said to us.",
      mcq(
        [
          "The coach said us not to be late.",
          "The coach told us not to be late.",
          "The coach asked us do not be late.",
          "The coach told not to be late.",
        ],
        1,
      ),
      "The coach told us not to be late.",
      ["Negative command: told + person + not to + verb."],
    ),
    q1(
      "e9a-rep-17",
      "standard",
      "What happens to 'today' in reported speech?",
      mcq(["stays today", "becomes that day", "becomes tomorrow", "is deleted"], 1),
      "becomes that day",
      ["Time expressions shift just like verbs."],
    ),
    q1(
      "e9a-rep-18",
      "standard",
      "Which reported question is correct?",
      mcq(
        [
          "He asked what time is it.",
          "He asked what time it was.",
          "He asked what time was it?",
          "He asked what time it is?",
        ],
        1,
      ),
      "He asked what time it was.",
      ["Statement order 'it was', no question mark, backshift is→was."],
    ),
    q1(
      "e9a-rep-19",
      "standard",
      "'Please close the window,' she said to me. Best report: She asked me…",
      mcq(
        ["closing the window", "to close the window", "close the window", "that I close the window"],
        1,
      ),
      "to close the window",
      ["Requests use asked/told + person + to + verb."],
    ),
    q1(
      "e9a-rep-20",
      "standard",
      "Why does 'said' in 'She said she was late' require 'was' and not 'is'?",
      mcq(
        ["Because 'is' is wrong English", "Because the reporting verb is in the past, so the tense shifts back", "Because 'was' sounds nicer", "Because questions use 'was'"],
        1,
      ),
      "Because the reporting verb is in the past, so the tense shifts back",
      ["Backshift moves the verb one tense back after 'said'."],
    ),
    bq({
      key: "e9a-rep-21",
      difficulty: "standard",
      prompt: "Report this question: 'Are you coming to the meeting?' he asked me.",
      answer: text(["he asked if I was coming to the meeting"]),
      finalAnswer: "He asked if/whether I was coming to the meeting.",
      steps: [
        ["Yes/no question → use asked + if/whether.", "Identify the question type.", "B1"],
        ["Backshift: are coming → was coming; change you → I.", "Apply backshift and pronoun change.", "M1"],
        ["Write the full reported sentence with a full stop.", "Produce the final sentence.", "A1"],
      ],
      notes: ["Accept 'whether' in place of 'if'."],
    }),
    bq({
      key: "e9a-rep-22",
      difficulty: "standard",
      prompt: "Change to reported speech: 'We will visit the museum tomorrow,' said the pupils.",
      answer: text(["the pupils said they would visit the museum the next day"]),
      finalAnswer: "The pupils said (that) they would visit the museum the next day.",
      steps: [
        ["Backshift will → would.", "Apply tense backshift.", "B1"],
        ["we → they; tomorrow → the next day.", "Change pronouns and time words.", "B1"],
        ["Combine into one correct sentence.", "Produce the final sentence.", "A1"],
      ],
    }),
    q1(
      "e9a-rep-23",
      "standard",
      "In 'She told me to open the door', what was the original command most likely?",
      mcq(["'You open the door now.'", "'Open the door.'", "'Did you open the door?'", "'The door is open.'"], 1),
      "'Open the door.'",
      ["told + to + verb reports an imperative command."],
    ),
    q1(
      "e9a-rep-24",
      "standard",
      "Which sentence correctly reports 'I am reading a book,' said Achieng?",
      mcq(
        [
          "Achieng said she is reading a book.",
          "Achieng said she was reading a book.",
          "Achieng said I was reading a book.",
          "Achieng said she read a book.",
        ],
        1,
      ),
      "Achieng said she was reading a book.",
      ["Backshift am reading → was reading; I → she."],
    ),
    bq({
      key: "e9a-rep-25",
      difficulty: "advanced",
      prompt: "Report the whole exchange in two sentences: Teacher: 'Why were you absent?' Amina: 'I was sick.'",
      answer: text(["teacher asked why I had been absent I said I had been sick"]),
      finalAnswer: "The teacher asked why I had been absent, and I said (that) I had been sick.",
      steps: [
        ["Report the wh- question: asked + why + statement order + backshift were → had been.", "Apply question reporting rules.", "M1"],
        ["Report the answer: said + backshift was → had been.", "Apply statement reporting rules.", "M1"],
        ["Join both reports clearly in two sentences.", "Produce the final answer.", "A1"],
      ],
      notes: ["Accept 'had been' or 'was' in the second clause if justified."],
    }),
    q1(
      "e9a-rep-26",
      "advanced",
      "When is it acceptable NOT to backshift the tense in reported speech?",
      mcq(
        ["Never", "When the reported situation is still true or the words are reported immediately", "Only in questions", "Only with commands"],
        1,
      ),
      "When the reported situation is still true or the words are reported immediately",
      ["Backshift can be relaxed for general truths and very recent speech."],
    ),
    bq({
      key: "e9a-rep-27",
      difficulty: "advanced",
      prompt: "Report this request correctly: 'Could you lend me your notes?' she asked me.",
      answer: text(["she asked me to lend her my notes"]),
      finalAnswer: "She asked me to lend her my notes.",
      steps: [
        ["A polite request with 'could you' can be reported as asked + to + verb.", "Recognise the request form.", "M1"],
        ["Change pronouns: you → me (to the speaker), her notes, my notes.", "Adjust pronouns to the reporter's view.", "M1"],
        ["Write: She asked me to lend her my notes.", "Produce the final sentence.", "A1"],
      ],
      notes: ["Accept 'requested' instead of 'asked' in formal contexts."],
    }),
    q1(
      "e9a-rep-28",
      "advanced",
      "Which reported sentence is grammatically correct?",
      mcq(
        [
          "He asked me where was the station.",
          "He asked me where the station was.",
          "He asked me where is the station?",
          "He asked where was the station?",
        ],
        1,
      ),
      "He asked me where the station was.",
      ["Wh- question: statement order, backshift, no question mark."],
    ),
    q1(
      "e9a-rep-29",
      "advanced",
      "'Don't forget your books tomorrow,' said the teacher. Reported: The teacher told us…",
      mcq(
        [
          "not forget our books the next day.",
          "to not forget our books tomorrow.",
          "do not forget your books the next day.",
          "not to forget our books the next day.",
        ],
        3,
      ),
      "not to forget our books the next day.",
      ["Negative command: told + not to + verb; you → our (us); tomorrow → the next day."],
    ),
    bq({
      key: "e9a-rep-30",
      difficulty: "advanced",
      prompt: "Write the direct speech for: She told me that she would arrive the following day.",
      answer: text(["I will arrive tomorrow"]),
      finalAnswer: "e.g. 'I will arrive tomorrow,' she said.",
      steps: [
        ["Reverse the backshift: would → will; the following day → tomorrow.", "Undo the tense and time shifts.", "M1"],
        ["Add speech marks and a reporting verb: she said.", "Restore direct speech form.", "M1"],
        ["Write a correct punctuated sentence.", "Produce the final sentence.", "A1"],
      ],
      notes: ["Accept 'I shall arrive tomorrow' or 'I'll arrive tomorrow'."],
    }),
  ],
});

const conditionalsPassive = makeConcept({
  slug: "e9a-conditionals-passive",
  title: "Conditional sentences and the passive voice",
  summary:
    "Form zero, first, second and third conditional sentences and rewrite sentences in the passive voice.",
  lesson: {
    objectives: [
      "Build zero, first, second and third conditional sentences",
      "Choose the correct conditional for real, unlikely and past situations",
      "Change active sentences into the passive voice",
      "Use 'if' and 'unless' correctly",
    ],
    explanation: [
      "A conditional sentence has two parts: the if-clause (the condition) and the main clause (the result). The zero conditional uses present tense in both parts for general truths: 'If you heat ice, it melts.' The first conditional uses present in the if-clause and will + verb in the main clause for real future possibilities: 'If it rains, the match will be cancelled.'",
      "The second conditional uses past tense in the if-clause and would + verb in the main clause for imaginary or unlikely situations: 'If I had a million shillings, I would buy a car.' The third conditional uses past perfect in the if-clause and would have + past participle in the main clause for regrets or impossible past situations: 'If I had studied harder, I would have passed.'",
      "'Unless' means 'if not': 'Unless it rains, we will play' means 'If it does not rain, we will play.' In second and third conditionals, 'were' is often used for all persons in formal English: 'If I were you, I would apologise.'",
      "The passive voice changes the focus from the doer to the receiver of the action. Active: 'The county drilled two boreholes.' Passive: 'Two boreholes were drilled by the county.' Form it with a form of 'be' plus the past participle: is/are made, was/were drilled, has been built, will be planted. Use the passive when the doer is unknown, unimportant or obvious, or when the receiver matters more.",
    ],
    keyFacts: [
      {
        title: "Zero conditional",
        statement: "If + present, present — general truths and habits.",
      },
      {
        title: "First conditional",
        statement: "If + present, will + verb — real future possibilities.",
      },
      {
        title: "Second conditional",
        statement: "If + past, would + verb — imaginary or unlikely situations.",
      },
      {
        title: "Third conditional",
        statement: "If + past perfect, would have + participle — regrets about the past.",
      },
      {
        title: "Passive voice",
        statement: "be + past participle; focus on the receiver, not the doer.",
      },
    ],
    workedExample: {
      problem: "Change to passive: 'The county government drills boreholes every dry season.'",
      steps: [
        "Find the object: boreholes becomes the subject.",
        "Match 'be' to the tense: drills → are drilled (present).",
        "Add the agent only if needed: by the county government.",
      ],
      answer: "Boreholes are drilled by the county government every dry season.",
    },
    commonMistakes: [
      "Using 'will' in the if-clause of a first conditional ('If it will rain' is wrong)",
      "Mixing conditional types: 'If I will have money, I would buy it' is wrong",
      "Forgetting the past participle in the passive: 'was drill' is wrong",
      "Using 'unless' wrongly — it already means 'if not'",
    ],
    realLifeLink:
      "Conditionals appear in advice, promises and warnings ('If you study, you will pass'); the passive appears in news reports ('Two boreholes were drilled').",
    diagrams: [boreholes, conditionalTable, reportedTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Conditional pattern",
      statement: "Each conditional type pairs a fixed tense in the if-clause with a fixed tense in the main clause.",
    },
    {
      kind: "principle",
      title: "Passive formation",
      statement: "Passive = subject + be (correct tense) + past participle (+ by + doer).",
    },
  ],
  questions: [
    q1(
      "e9a-cond-01",
      "foundation",
      "A conditional sentence has which two parts?",
      mcq(["subject and verb", "if-clause and main clause", "question and answer", "noun and adjective"], 1),
      "if-clause and main clause",
      ["The if-clause gives the condition; the main clause gives the result."],
    ),
    q1(
      "e9a-cond-02",
      "foundation",
      "Which conditional expresses a general truth?",
      mcq(["first", "second", "zero", "third"], 2),
      "zero",
      ["Zero conditional: If + present, present — e.g. 'If you heat ice, it melts.'"],
    ),
    q1(
      "e9a-cond-03",
      "foundation",
      "'If it rains, the match will be cancelled.' This is a…",
      mcq(["zero conditional", "first conditional", "second conditional", "third conditional"], 1),
      "first conditional",
      ["Present in if-clause + will in main clause = first conditional."],
    ),
    q1(
      "e9a-cond-04",
      "foundation",
      "'If I had a car, I would drive to school.' This is a…",
      mcq(["first", "second", "zero", "third"], 1),
      "second conditional",
      ["Past in if-clause + would in main clause = second conditional."],
    ),
    q1(
      "e9a-cond-05",
      "foundation",
      "'If I had studied, I would have passed.' This is a…",
      mcq(["first", "second", "zero", "third"], 3),
      "third conditional",
      ["Past perfect + would have + participle = third conditional."],
    ),
    q1(
      "e9a-cond-06",
      "foundation",
      "What does 'unless' mean?",
      mcq(["because", "if not", "although", "since"], 1),
      "if not",
      ["Unless = if not: 'Unless it rains' = 'If it does not rain'."],
    ),
    q1(
      "e9a-cond-07",
      "foundation",
      "The passive voice is formed with…",
      mcq(
        ["have + past participle", "be + past participle", "will + verb", "did + verb"],
        1,
      ),
      "be + past participle",
      ["Passive = a form of 'be' plus the past participle."],
    ),
    q1(
      "e9a-cond-08",
      "foundation",
      "Change to passive: 'The pupils cleaned the field.'",
      mcq(
        ["The field cleaned the pupils.", "The field was cleaned by the pupils.", "The field is cleaned by the pupils.", "The pupils were cleaned."],
        1,
      ),
      "The field was cleaned by the pupils.",
      ["be (was) + past participle (cleaned); object becomes subject."],
    ),
    q1(
      "e9a-cond-09",
      "foundation",
      "Which sentence is in the passive voice?",
      mcq(
        ["The farmer grows maize.", "Maize is grown by the farmer.", "The farmer is growing maize.", "The farmer grew maize."],
        1,
      ),
      "Maize is grown by the farmer.",
      ["is + grown is be + past participle = passive."],
    ),
    q1(
      "e9a-cond-10",
      "foundation",
      "In 'If you study hard, you will pass', the if-clause uses…",
      mcq(["will study", "present tense", "past tense", "past perfect"], 1),
      "present tense",
      ["First conditional if-clauses use present tense, never 'will'."],
    ),
    q1(
      "e9a-cond-11",
      "foundation",
      "'If it does not rain this month, families will face shortages.' What kind of situation is this?",
      mcq(
        ["imaginary", "a real possible future", "a past regret", "a general truth"],
        1,
      ),
      "a real possible future",
      ["Present + will shows a real future possibility."],
      boreholes,
    ),
    q1(
      "e9a-cond-12",
      "foundation",
      "'Two boreholes were drilled near Kitui town.' The verb 'were drilled' shows…",
      mcq(["active voice", "passive voice", "future tense only", "a question"], 1),
      "passive voice",
      ["were + drilled is be + past participle = passive."],
      boreholes,
    ),
    q1(
      "e9a-cond-13",
      "standard",
      "Choose the correct conditional: 'If she ___ harder, she would have passed.'",
      mcq(
        ["studies", "studied", "had studied", "will study"],
        2,
      ),
      "had studied",
      ["Third conditional needs past perfect in the if-clause."],
    ),
    q1(
      "e9a-cond-14",
      "standard",
      "Choose the correct conditional: 'If it ___ tomorrow, we will stay home.'",
      mcq(
        ["rained", "will rain", "rains", "would rain"],
        2,
      ),
      "rains",
      ["First conditional if-clause uses present tense."],
    ),
    q1(
      "e9a-cond-15",
      "standard",
      "Which sentence is a correct second conditional?",
      mcq(
        [
          "If I am rich, I will buy a car.",
          "If I were rich, I would buy a car.",
          "If I will be rich, I would buy a car.",
          "If I had been rich, I would buy a car.",
        ],
        1,
      ),
      "If I were rich, I would buy a car.",
      ["Second conditional: past (were) + would + verb."],
    ),
    q1(
      "e9a-cond-16",
      "standard",
      "'Unless you hurry, you will miss the bus.' This means…",
      mcq(
        ["If you hurry, you will miss the bus.", "If you do not hurry, you will miss the bus.", "You will never miss the bus.", "Hurry is unimportant."],
        1,
      ),
      "If you do not hurry, you will miss the bus.",
      ["Unless = if not."],
    ),
    q1(
      "e9a-cond-17",
      "standard",
      "Change to passive: 'The workers built the school last year.'",
      mcq(
        [
          "The school built the workers.",
          "The school was built by the workers last year.",
          "The school is built by the workers.",
          "The school has built by workers.",
        ],
        1,
      ),
      "The school was built by the workers last year.",
      ["Past simple passive: was/were + past participle."],
    ),
    q1(
      "e9a-cond-18",
      "standard",
      "Which passive is correct for 'Someone has stolen my bicycle'?",
      mcq(
        [
          "My bicycle has stolen.",
          "My bicycle has been stolen.",
          "My bicycle was stolen by someone yesterday.",
          "My bicycle is stealing.",
        ],
        1,
      ),
      "My bicycle has been stolen.",
      ["Present perfect passive: has/have been + past participle."],
    ),
    q1(
      "e9a-cond-19",
      "advanced",
      "Why do writers use the passive voice in news reports?",
      mcq(
        ["To hide the doer or focus on what happened", "To make sentences longer", "To use more verbs", "To ask questions"],
        0,
      ),
      "To hide the doer or focus on what happened",
      ["The passive is useful when the receiver or event matters more than the doer."],
    ),
    q1(
      "e9a-cond-20",
      "standard",
      "Complete: 'If I ___ you, I would apologise.' (formal English)",
      mcq(["am", "was", "were", "be"], 2),
      "were",
      ["Formal second conditional uses 'were' for all persons."],
    ),
    bq({
      key: "e9a-cond-21",
      difficulty: "standard",
      prompt: "Complete the conditional: 'If the rains had come earlier, the harvest ___ (be) saved.'",
      answer: text(["would have been saved", "would've been saved"]),
      finalAnswer: "If the rains had come earlier, the harvest would have been saved.",
      steps: [
        ["'Had come' signals third conditional → would have + participle.", "Match the conditional type.", "M1"],
        ["The harvest is the receiver, so use passive participle 'been saved'.", "Apply passive form inside the conditional.", "M1"],
        ["Write the complete sentence.", "Produce the final answer.", "A1"],
      ],
    }),
    bq({
      key: "e9a-cond-22",
      difficulty: "standard",
      prompt: "Rewrite in the passive voice: 'The county government will drill three boreholes next year.'",
      answer: text(["three boreholes will be drilled by the county government next year"]),
      finalAnswer: "Three boreholes will be drilled by the county government next year.",
      steps: [
        ["Make 'three boreholes' the subject.", "Move the object to subject position.", "B1"],
        ["will drill → will be drilled (future passive).", "Apply be + past participle in the right tense.", "M1"],
        ["Add 'by the county government' if the doer is needed.", "Include the agent where useful.", "A1"],
      ],
    }),
    q1(
      "e9a-cond-23",
      "standard",
      "Which sentence uses the zero conditional correctly?",
      mcq(
        [
          "If water boils, it will evaporate.",
          "If you heat water to 100 degrees, it boils.",
          "If I had water, I would boil it.",
          "If water boiled, it would be steam.",
        ],
        1,
      ),
      "If you heat water to 100 degrees, it boils.",
      ["General truth → present in both clauses."],
    ),
    q1(
      "e9a-cond-24",
      "standard",
      "'Had the boreholes not been dug earlier, the situation would have been much worse.' This sentence is an example of…",
      mcq(
        ["first conditional", "inverted third conditional", "second conditional", "zero conditional"],
        1,
      ),
      "inverted third conditional",
      ["Past perfect in if-idea + would have = third conditional, written without 'if'."],
      boreholes,
    ),
    q1(
      "e9a-cond-25",
      "standard",
      "Change to passive: 'They are building a new library.'",
      mcq(
        [
          "A new library is building by them.",
          "A new library is being built by them.",
          "A new library was built by them.",
          "A new library has built by them.",
        ],
        1,
      ),
      "A new library is being built by them.",
      ["Present continuous passive: is/are being + past participle."],
    ),
    bq({
      key: "e9a-cond-26",
      difficulty: "advanced",
      prompt: "Rewrite as a third conditional: 'I did not save money, so I could not buy the bicycle.'",
      answer: text(["if I had saved money I would have been able to buy the bicycle"]),
      finalAnswer: "If I had saved money, I would have been able to buy the bicycle.",
      steps: [
        ["Turn the cause into an if-clause with past perfect: had saved.", "Apply third conditional if-clause.", "M1"],
        ["Turn the result into would have + participle: would have been able to buy.", "Apply third conditional main clause.", "M1"],
        ["Write the complete conditional sentence.", "Produce the final answer.", "A1"],
      ],
    }),
    q1(
      "e9a-cond-27",
      "advanced",
      "Which sentence is INCORRECT?",
      mcq(
        [
          "If it rains, we will cancel the match.",
          "If I were you, I would study harder.",
          "If she had left earlier, she would have caught the bus.",
          "If it will rain, we will cancel the match.",
        ],
        3,
      ),
      "If it will rain, we will cancel the match.",
      ["First conditional if-clauses never take 'will'."],
    ),
    bq({
      key: "e9a-cond-28",
      difficulty: "advanced",
      prompt: "Rewrite in the passive: 'The rain destroyed the harvest.' Then explain why the passive might be chosen here.",
      answer: text(["the harvest was destroyed by the rain passive focuses on harvest"]),
      finalAnswer: "The harvest was destroyed by the rain. The passive is chosen because the harvest — what was lost — matters more than the rain.",
      steps: [
        ["harvest becomes subject; was destroyed = passive.", "Form the passive correctly.", "M1"],
        ["Explain the focus: the receiver (harvest) is the important information.", "Justify the choice of voice.", "M1"],
        ["Present both the sentence and the reason.", "Produce the final answer.", "A1"],
      ],
    }),
    q1(
      "e9a-cond-29",
      "advanced",
      "'If I had known about the exam, I would have prepared.' What does this sentence express?",
      mcq(
        [
          "A general truth",
          "A real future plan",
          "A regret about something that did not happen in the past",
          "A polite request",
        ],
        2,
      ),
      "A regret about something that did not happen in the past",
      ["Third conditional expresses impossible past situations and regrets."],
    ),
    bq({
      key: "e9a-cond-30",
      difficulty: "advanced",
      prompt: "Combine the ideas using a second conditional: I / not / have / a car / I / cycle / to school.",
      answer: text(["if I had a car I would drive to school"]),
      finalAnswer: "If I had a car, I would drive to school. (Accept: cycle to school.)",
      steps: [
        ["Second conditional for an imaginary situation: if + past, would + verb.", "Choose the right conditional type.", "M1"],
        ["Use 'had' for possession in the if-clause and 'would' + verb in the main clause.", "Apply the correct verb forms.", "M1"],
        ["Write a complete, correctly punctuated sentence.", "Produce the final answer.", "A1"],
      ],
      notes: ["Any sensible use of the given words in a second conditional is acceptable."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const english9ExpandA: StrandSeed = {
  slug: "comprehension-and-language-structure",
  title: "Comprehension and Language Structure",
  subStrands: [
    {
      slug: "comprehension-skills",
      title: "Comprehension skills",
      description:
        "Skimming, scanning, inference, context clues and figurative language for deeper reading.",
      concepts: [skimmingInference, contextCluesLiterary],
    },
    {
      slug: "language-structure",
      title: "Language structure",
      description:
        "Direct and reported speech, conditional sentences and the passive voice.",
      concepts: [reportedSpeech, conditionalsPassive],
    },
  ],
};
