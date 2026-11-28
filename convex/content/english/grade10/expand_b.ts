import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 10 English — expansion strand B.
 * Covers NEW topics not in the four existing strands or expand_a.ts:
 * reading strategies, cohesion and paragraph structure, letters/emails/forms,
 * and evaluating information sources and media literacy.
 * Question keys are prefixed "e10b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const solarProject = passage(
  "prose",
  [
    "At Rusinga Secondary School, Form Three students started a solar garden behind the dining hall.",
    "The school had struggled for years with electricity cuts during evening prep, so the science club decided to test a small solar panel.",
    "The panel now powers two fans and a radio in the prep room. On sunny days, the lights stay on even when the national grid fails.",
    "The project was not perfect. The panel could not charge enough batteries for cloudy weeks, and the students still had to ration the fans.",
    "Nevertheless, the club proved that simple technology could improve school life. Next term, they plan to add a second panel and train other classes to maintain the system.",
  ],
  { title: "A Solar Garden for the Prep Room", source: "A school magazine report" },
);

const marketSchedule = passage(
  "notice",
  [
    "The Kileleshwa Farmers Market opens every Saturday at 7:30 a.m. and closes at 2:00 p.m.",
    "Vegetable sellers must register before 7:00 a.m. at the gate office. The registration fee is KSh 200 per trader.",
    "The market manager, Mr Otieno, announced that from next month every stall will receive a numbered card. Traders who lose their cards must pay KSh 50 for a replacement.",
    "Parking for customers is free on the eastern side only. Motorbikes may park near the main gate, but lorries are not allowed inside the market grounds.",
    "The market also runs a recycling point for plastic bottles and tin cans. Rewards are paid every Friday at the office.",
  ],
  { title: "Kileleshwa Farmers Market Rules", source: "A market notice" },
);

const strategyTable = table(
  ["Strategy", "Best used when", "What the reader does"],
  [
    ["Skimming", "You need the general idea or main points", "Read headings, first sentences and conclusions quickly"],
    ["Scanning", "You need one fact such as a date, price or name", "Move the eyes rapidly over the text until the detail appears"],
    ["Close reading", "You need to understand, analyse or answer inference questions", "Read carefully, reread difficult parts and think about meaning"],
    ["Previewing", "You begin a new text or chapter", "Look at the title, pictures, headings and questions first"],
  ],
  "Choosing a reading strategy",
);

const strategyFlow = flow(
  "Choose a reading strategy",
  [
    ["Identify your purpose", "Ask what you must find or understand.", "search"],
    ["Look for the smallest useful unit", "One fact suggests scanning; a general idea suggests skimming.", "bulb"],
    ["Match strategy to task", "Use close reading for analysis and previewing before detailed work.", "cog"],
    ["Check the answer against the text", "Return to the exact line before choosing the final answer.", "check"],
  ],
  { caption: "A quick decision routine for reading tasks." },
);

const textStructureTable = table(
  ["Text structure", "Signal words", "Purpose"],
  [
    ["Chronological", "first, then, later, finally", "Tell events in time order"],
    ["Cause and effect", "because, so, therefore, as a result", "Explain why something happened"],
    ["Problem and solution", "however, to solve this, one answer is", "Present a difficulty and its remedy"],
    ["Compare and contrast", "similarly, unlike, on the other hand", "Show similarities and differences"],
  ],
  "Common structures in expository texts",
);

const cohesionTable = table(
  ["Cohesion device", "Example", "Job"],
  [
    ["Topic sentence", "Solar energy can reduce school electricity bills.", "States the paragraph's main point"],
    ["Transition", "However, the panel had limits.", "Connects ideas across sentences"],
    ["Pronoun reference", "The panel is small; it powers two fans.", "Points back to the panel"],
    ["Signal phrase", "As a result, students saved money.", "Signals cause or effect"],
  ],
  "Devices that hold a paragraph together",
);

const letterFlow = flow(
  "Writing a formal letter",
  [
    ["Write your address and date", "Place them at the top right of the page.", "cog"],
    ["Add the recipient's address", "Write it on the left, below the date.", "people"],
    ["Give the subject", "State the purpose clearly in one line.", "search"],
    ["Choose a polite close", "Use Yours faithfully when the name is unknown and Yours sincerely when it is known.", "check"],
  ],
  { caption: "The main parts of a formal letter." },
);

const sourceTable = table(
  ["Check", "Question to ask", "Good sign"],
  [
    ["Authority", "Who wrote this and what are their credentials?", "A named expert, institution or official body"],
    ["Accuracy", "Are claims supported by evidence?", "Figures, quotations and references can be checked"],
    ["Purpose", "Why was the text written?", "The purpose is clear and does not hide an agenda"],
    ["Currency", "Is the information still current?", "Dates are recent enough for the topic"],
    ["Corroboration", "Do other reliable sources agree?", "Independent sources support the same claim"],
  ],
  "Checks for evaluating sources",
);

const sourceFlow = flow(
  "Evaluate an information source",
  [
    ["Read the whole source", "Notice the author, date, title and organisation.", "search"],
    ["Check authority and purpose", "Ask who benefits from the claim and why it was written.", "bulb"],
    ["Test the evidence", "Look for facts, examples and links to other sources.", "scale"],
    ["Corroborate before trusting", "Compare the claim with at least one independent reliable source.", "check"],
  ],
  { caption: "A careful routine for judging sources." },
);

const letterExample = passage(
  "letter",
  [
    "P.O. Box 45, Kisumu",
    "12 March 2025",
    "Mr Otieno, The Headteacher, Greenhill School",
    "Dear Mr Otieno,",
    "I am writing to complain about the broken streetlights along Oginga Odinga Street. For the past three weeks, several lamps have not been working after 9 p.m.",
    "The darkness has made it difficult for students returning from evening classes to walk safely. I request that the county repair the lights as soon as possible.",
    "I look forward to your response. Thank you for your attention to this matter.",
    "Yours sincerely,",
    "Amina Wanjiru",
  ],
  { title: "A formal complaint letter" },
);

const newsClaim = passage(
  "prose",
  [
    "A social media post claims that a new vaccine causes serious side effects and that the government is hiding the truth.",
    "The post gives no names, dates or hospital records. It also includes an emotional photograph and urges readers to share it immediately.",
    "A Ministry of Health bulletin, published the same week, lists the vaccine's common mild reactions and links to clinical trial results.",
    "An independent pharmacist told reporters that serious reactions are rare but should be reported to a health worker.",
    "Until independent evidence confirms the post's claim, readers should treat it as unverified rather than as fact.",
  ],
  { title: "Checking a Viral Health Claim", source: "A media literacy exercise" },
);

/* ------------------------------------------------------------------ */
/* 1. Reading strategies                                              */
/* ------------------------------------------------------------------ */

const readingStrategies = makeConcept({
  slug: "e10b-reading-strategies",
  title: "Reading strategies for Grade 10",
  summary:
    "Use skimming, scanning, previewing and close reading to match your strategy to the task and answer questions accurately.",
  lesson: {
    objectives: [
      "Distinguish skimming, scanning, previewing and close reading",
      "Choose the best strategy for a reading task",
      "Use context clues and inference to understand difficult words and ideas",
      "Return to the text as evidence before selecting an answer",
    ],
    explanation: [
      "Reading is not one activity; it is a set of strategies chosen for a purpose. Skimming means reading quickly to get the main idea, often using headings, first sentences and conclusions. Scanning means searching rapidly for one specific detail, such as a date, price or name. Previewing means looking at the title, pictures, headings and questions before reading in detail. Close reading means studying the text carefully for meaning, evidence and inference.",
      "The wrong strategy wastes time. If a question asks only for a train departure time, scanning is faster than reading every paragraph. If a literature question asks why a character acted as she did, skimming is not enough; you need close reading and evidence from the text. Before an examination, read the questions first, identify what each question demands, and choose the strategy that fits.",
      "Inference is what the text suggests without stating it directly. For example, if a text says the solar panel kept the lights on during a power cut, you can infer that it reduced dependence on the national grid. Context clues help you work out an unfamiliar word: look at the words around it, the punctuation, examples and the sentence's meaning. A dictionary is useful, but the passage often gives enough evidence to understand the word in context.",
      "Strong readers do not rely on memory alone. They mark key words, reread difficult sentences and check that every answer is supported by the text. In an inference question, the best answer must be reasonable and grounded in clues; it should not go beyond what the passage can support.",
    ],
    keyFacts: [
      {
        title: "Skimming",
        statement:
          "Skimming is quick reading to identify the main idea or general structure.",
      },
      {
        title: "Scanning",
        statement:
          "Scanning is rapid searching for a specific detail such as a date, name or number.",
      },
      {
        title: "Inference",
        statement:
          "Inference means drawing a reasonable conclusion from clues in the text.",
      },
      {
        title: "Context clue",
        statement:
          "Context clues are surrounding words or examples that help explain an unfamiliar word.",
      },
    ],
    workedExample: {
      problem:
        "Use the market notice. A trader wants to know when sellers must register and how much the fee is.",
      diagram: marketSchedule,
      steps: [
        "The task asks for two details, not the general idea.",
        "Use scanning to search for 'register' and 'fee'.",
        "The text says sellers must register before 7:00 a.m. and the fee is KSh 200.",
      ],
      answer: "Register before 7:00 a.m.; fee is KSh 200.",
    },
    commonMistakes: [
      "Reading every word when the question needs only one fact",
      "Choosing an inference that sounds clever but is not supported by the text",
      "Ignoring headings and pictures that reveal the text's structure",
      "Answering from general knowledge instead of the passage",
    ],
    realLifeLink:
      "The same skills help in exams, job adverts, bus timetables, WhatsApp messages and research. Knowing whether to skim, scan or read closely saves time and reduces mistakes.",
    diagrams: [strategyTable, strategyFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Reading strategy",
      statement:
        "A reading strategy is a method chosen to match the reader's purpose, such as skimming for gist or scanning for a detail.",
    },
    {
      kind: "principle",
      title: "Evidence first",
      statement:
        "For comprehension questions, choose the answer that the text directly states or strongly supports.",
    },
  ],
  questions: [
    q1(
      "e10b-rs-01",
      "foundation",
      "What is the main purpose of skimming a text?",
      mcq(
        ["To find one exact detail", "To understand every word slowly", "To get the general idea quickly", "To memorise the whole passage"],
        2,
      ),
      "To get the general idea quickly",
      ["Skimming uses headings, first sentences and conclusions to grasp the main idea fast."],
    ),
    q1(
      "e10b-rs-02",
      "foundation",
      "What does scanning help a reader do?",
      mcq(
        ["Locate a specific piece of information", "Analyse the writer's tone", "Rewrite the passage", "Predict the ending"],
        0,
      ),
      "Locate a specific piece of information",
      ["Scanning is a rapid search for a detail such as a date, name or price."],
    ),
    q1(
      "e10b-rs-03",
      "foundation",
      "An inference is ___.",
      mcq(
        ["a direct quotation", "a conclusion supported by clues", "the title of the text", "a dictionary definition"],
        1,
      ),
      "a conclusion supported by clues",
      ["Inference means reading between the lines using evidence in the text."],
    ),
    q1(
      "e10b-rs-04",
      "foundation",
      "What is a context clue?",
      mcq(
        ["A word in a different paragraph", "Information around a word that helps explain it", "A punctuation mark", "The author's name"],
        1,
      ),
      "Information around a word that helps explain it",
      ["Surrounding words, examples and sentence meaning provide context clues."],
    ),
    q1(
      "e10b-rs-05",
      "foundation",
      "Before reading a chapter carefully, the best first step is to ___.",
      mcq(
        ["answer every question from memory", "preview the title, headings and questions", "translate the text", "skip the introduction"],
        1,
      ),
      "preview the title, headings and questions",
      ["Previewing prepares the mind and shows what to look for."],
    ),
    q1(
      "e10b-rs-06",
      "foundation",
      "Which task is best done by scanning?",
      mcq(
        ["Explaining the writer's purpose", "Finding the bus departure time", "Comparing two characters", "Summarising the whole story"],
        1,
      ),
      "Finding the bus departure time",
      ["A departure time is a specific detail, so scanning is appropriate."],
    ),
    q1(
      "e10b-rs-07",
      "foundation",
      "What is the main idea of a paragraph?",
      mcq(
        ["The first word", "The most important point the paragraph supports", "Every example", "The author's opinion only"],
        1,
      ),
      "The most important point the paragraph supports",
      ["The main idea unifies the details; examples and explanations support it."],
    ),
    q1(
      "e10b-rs-08",
      "foundation",
      "A reader wants the meaning of 'parched' in 'the parched soil'. Which clue helps most?",
      mcq(
        ["The word is near the end", "The sentence says there had been no rain for months", "The title is long", "The paragraph has many commas"],
        1,
      ),
      "The sentence says there had been no rain for months",
      ["The no-rain clue suggests dry, cracked ground, so parched means very dry."],
    ),
    q1(
      "e10b-rs-09",
      "standard",
      "Use the solar project passage. What is the main idea?",
      mcq(
        ["Students bought a large generator for the school", "A small solar project improved but did not perfect prep-room power", "The national grid stopped working forever", "The science club stopped all practical work"],
        1,
      ),
      "A small solar project improved but did not perfect prep-room power",
      ["The passage describes benefits and limitations of the solar panel."],
      solarProject,
    ),
    q1(
      "e10b-rs-10",
      "standard",
      "Use the market notice. When must vegetable sellers register?",
      mcq(
        ["Before 2:00 p.m.", "Before 7:00 a.m.", "On Friday", "After 7:30 a.m."],
        1,
      ),
      "Before 7:00 a.m.",
      ["Scanning for 'register' gives the answer: before 7:00 a.m."],
      marketSchedule,
    ),
    q1(
      "e10b-rs-11",
      "standard",
      "Use the solar passage. Why did the students install the solar panel?",
      mcq(
        ["To sell electricity to the county", "To reduce the effect of electricity cuts during prep", "To win a national prize", "To replace all school lights"],
        1,
      ),
      "To reduce the effect of electricity cuts during prep",
      ["The text says the school struggled with electricity cuts during evening prep."],
      solarProject,
    ),
    q1(
      "e10b-rs-12",
      "standard",
      "In the sentence 'The parched soil cracked under the sun', what does 'parched' most likely mean?",
      mcq(
        ["very dry", "very fertile", "freshly watered", "covered with grass"],
        0,
      ),
      "very dry",
      ["Cracking under the sun suggests dryness, so parched means very dry."],
    ),
    q1(
      "e10b-rs-13",
      "standard",
      "Which strategy is best for finding a reference number in a long report?",
      mcq(
        ["Skimming", "Scanning", "Close reading", "Summarising"],
        1,
      ),
      "Scanning",
      ["A reference number is one specific detail, so the reader should scan."],
    ),
    q1(
      "e10b-rs-14",
      "standard",
      "Why is it useful to read the questions before reading a passage?",
      mcq(
        ["It makes the passage shorter", "It shows what information and strategies the answers require", "It removes the need to read", "It proves the writer is correct"],
        1,
      ),
      "It shows what information and strategies the answers require",
      ["Questions act as a guide, helping the reader know whether to scan, skim or read closely."],
    ),
    q1(
      "e10b-rs-15",
      "standard",
      "Which sentence best describes close reading?",
      mcq(
        ["Reading only the headings", "Studying the text carefully for meaning and evidence", "Finding one number quickly", "Guessing the main idea"],
        1,
      ),
      "Studying the text carefully for meaning and evidence",
      ["Close reading is deliberate and detailed, especially for analysis and inference."],
    ),
    q1(
      "e10b-rs-16",
      "standard",
      "Use the market notice. What can customers conclude about lorries?",
      mcq(
        ["They may park beside the main gate", "They are welcome inside the market", "They are not allowed inside the market grounds", "They must pay KSh 200"],
        2,
      ),
      "They are not allowed inside the market grounds",
      ["The notice states directly that lorries are not allowed inside the market grounds."],
      marketSchedule,
    ),
    q1(
      "e10b-rs-17",
      "advanced",
      "Use the solar passage. Which inference is best supported?",
      mcq(
        ["The students plan to sell the solar panel", "The project made school power more reliable, though limits remained", "The school has enough batteries for all weather", "The panel can power the whole school"],
        1,
      ),
      "The project made school power more reliable, though limits remained",
      ["The panel kept lights on during cuts but could not store enough power for cloudy weeks."],
      solarProject,
    ),
    q1(
      "e10b-rs-18",
      "advanced",
      "Use the market notice. A trader reads only the first sentence. What has the trader most likely done?",
      mcq(
        ["Scanned for the recycling point", "Skimmed for the general opening information", "Completed close reading", "Evaluated the author's bias"],
        1,
      ),
      "Skimmed for the general opening information",
      ["The first sentence gives opening times, a general fact suited to skimming."],
      marketSchedule,
    ),
    bq({
      key: "e10b-rs-19",
      difficulty: "advanced",
      prompt:
        "Name the best reading strategy for each task: (a) find the market's closing time, (b) understand why the writer supports solar power, (c) learn the overall topic of a chapter.",
      answer: text([
        "scanning, close reading, skimming",
        "scanning; close reading; skimming",
        "(a) scanning; (b) close reading; (c) skimming",
        "(a) scanning (b) close reading (c) skimming",
      ]),
      finalAnswer: "(a) scanning; (b) close reading; (c) skimming",
      steps: [
        ["A closing time is one specific detail, so scan for it.", "Match the task to the strategy.", "B1"],
        ["Understanding a reason needs careful interpretation, so use close reading.", "Identify that analysis requires evidence and inference.", "M1"],
        ["An overall topic is a general idea, so skim the chapter.", "Give the correct strategy for each task.", "A1"],
      ],
      notes: ["Accept 'previewing' only if the task asks what the chapter will cover before reading."],
    }),
    bq({
      key: "e10b-rs-20",
      difficulty: "advanced",
      prompt:
        "Use the solar project passage. Explain, with two clues, why the writer's attitude toward the project is cautiously positive.",
      diagram: solarProject,
      answer: text([
        "cautiously positive because it helped but had limits",
        "positive but limited because it improved power with some problems",
        "the writer is cautiously positive because the project helped power prep but still had limits",
      ]),
      finalAnswer:
        "The writer is cautiously positive because the project helped power prep but still had limits.",
      steps: [
        ["Look for positive clues: the panel powered fans and a radio during grid failures.", "Find evidence that the project helped.", "B1"],
        ["Look for limiting clues: batteries were insufficient and fans had to be rationed.", "Find evidence that prevents full approval.", "M1"],
        ["Combine both sides to name a cautiously positive attitude.", "Infer the writer's balanced judgement.", "A1"],
      ],
      notes: ["Award marks for using clues from the passage, not for opinion alone."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Cohesion and paragraph structure                                 */
/* ------------------------------------------------------------------ */

const cohesionFlow = flow(
  "Build a coherent paragraph",
  [
    ["Start with a topic sentence", "State the paragraph's main point clearly.", "bulb"],
    ["Add supporting sentences", "Give reasons, examples or evidence that develop the point.", "people"],
    ["Use cohesion devices", "Connect ideas with transitions, references and signal phrases.", "cog"],
    ["End with a clear close", "Summarise the point or lead naturally to the next paragraph.", "check"],
  ],
  { caption: "A simple paragraph-building routine." },
);

const paragraphExample = passage(
  "prose",
  [
    "Solar energy can make schools more reliable during power cuts. At Rusinga Secondary, a small panel now keeps fans and a radio working in the prep room. However, the system has limits because it cannot store enough power for cloudy weeks. As a result, the students still ration the fans and plan to add a second panel. In this way, the project improves school life without pretending to solve every problem.",
  ],
  { title: "A coherent paragraph", caption: "Notice the topic sentence, transitions and references." },
);

const scrambledParagraph = passage(
  "prose",
  [
    "Sentence A: This made the market safer for shoppers after dark.",
    "Sentence B: The county installed new streetlights along Oginga Odinga Street.",
    "Sentence C: Residents had complained for weeks about the darkness.",
    "Sentence D: However, some bulbs still need repair.",
  ],
  { title: "Four sentences to arrange", caption: "Use time order and contrast to decide the sequence." },
);

const cohesionWriting = makeConcept({
  slug: "e10b-cohesion-structure",
  title: "Cohesion and paragraph structure",
  summary:
    "Build clear paragraphs with topic sentences, transitions, pronoun references and recognisable text structures.",
  lesson: {
    objectives: [
      "Identify topic sentences and supporting details",
      "Use transitions and signal words to connect ideas",
      "Track pronoun references to their nouns",
      "Recognise chronological, cause-effect, problem-solution and comparison structures",
    ],
    explanation: [
      "A coherent paragraph has one main idea and a clear order. The topic sentence usually states that idea, often near the beginning, though it may come later in descriptive or narrative writing. Supporting sentences give reasons, examples, evidence or explanation. Details that do not develop the topic sentence make the paragraph feel random.",
      "Cohesion is the glue between sentences. Transitions such as however, therefore, first, for example and as a result show how ideas relate. Pronouns such as it, they and this must point clearly to an earlier noun; if the reference is unclear, the reader may become confused. Signal phrases such as because and so that tell the reader whether a sentence gives a reason, result or purpose.",
      "Expository texts often follow recognisable structures. Chronological order uses first, then, later and finally. Cause and effect explains why something happened using because, so and therefore. Problem and solution presents a difficulty and then a remedy. Compare and contrast uses similarly, unlike and on the other hand. Identifying the structure helps you predict information and answer questions quickly.",
      "When revising, read each paragraph aloud in your mind. Ask whether every sentence supports the topic, whether each pronoun has a clear referent and whether transitions match the relationship between ideas. A paragraph that passes these checks is easier for a reader to follow and for a marker to reward.",
    ],
    keyFacts: [
      {
        title: "Topic sentence",
        statement:
          "The topic sentence states the paragraph's main idea and guides the supporting details.",
      },
      {
        title: "Transition",
        statement:
          "Transitions connect ideas by showing time, contrast, cause, result, example or addition.",
      },
      {
        title: "Reference",
        statement:
          "Pronouns and words such as this should point clearly to a noun or idea already mentioned.",
      },
      {
        title: "Text structure",
        statement:
          "Common structures include chronological order, cause and effect, problem and solution, and compare and contrast.",
      },
    ],
    workedExample: {
      problem:
        "Use the paragraph example. What is the topic sentence and which transition shows contrast?",
      diagram: paragraphExample,
      steps: [
        "The first sentence states the main point: solar energy can make schools more reliable.",
        "However introduces the limitation of the system.",
        "As a result introduces the students' response to that limitation.",
      ],
      answer: "Topic sentence: 'Solar energy can make schools more reliable during power cuts.' Contrast transition: however.",
    },
    commonMistakes: [
      "Putting unrelated details in one paragraph",
      "Using a transition that does not match the relationship, such as therefore for contrast",
      "Using this or it without a clear noun to refer to",
      "Forgetting to state the main idea before adding examples",
    ],
    realLifeLink:
      "Clear paragraphs matter in essays, reports, applications, emails and even WhatsApp messages. Good cohesion helps the reader follow your argument without guessing.",
    diagrams: [cohesionTable, cohesionFlow, textStructureTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Cohesion",
      statement:
        "Cohesion is the use of transitions, references and signal words to connect ideas within and between sentences.",
    },
    {
      kind: "principle",
      title: "One paragraph, one idea",
      statement:
        "Every supporting sentence should develop the topic sentence; unrelated details weaken coherence.",
    },
  ],
  questions: [
    q1(
      "e10b-coh-01",
      "foundation",
      "What is the main job of a topic sentence?",
      mcq(
        ["To list every detail", "To state the paragraph's main idea", "To end the paragraph", "To introduce the author"],
        1,
      ),
      "To state the paragraph's main idea",
      ["The topic sentence tells the reader what the paragraph will explain or argue."],
    ),
    q1(
      "e10b-coh-02",
      "foundation",
      "The transition 'however' usually signals ___.",
      mcq(
        ["addition", "contrast", "time order", "a question"],
        1,
      ),
      "contrast",
      ["However introduces an idea that differs from or limits the previous one."],
    ),
    q1(
      "e10b-coh-03",
      "foundation",
      "Which word best completes the cause: 'The match was cancelled ___ heavy rain'?",
      mcq(
        ["because of", "before", "similarly", "meanwhile"],
        0,
      ),
      "because of",
      ["Because of introduces a reason for the cancellation."],
    ),
    q1(
      "e10b-coh-04",
      "foundation",
      "What does a pronoun reference do?",
      mcq(
        ["Names a new person", "Points back to a noun already mentioned", "Ends a sentence", "Introduces a topic"],
        1,
      ),
      "Points back to a noun already mentioned",
      ["Pronouns such as it and they refer to earlier nouns."],
    ),
    q1(
      "e10b-coh-05",
      "foundation",
      "Paragraph unity means ___.",
      mcq(
        ["every sentence is very short", "all sentences support one main idea", "the paragraph has no punctuation", "the topic sentence is last"],
        1,
      ),
      "all sentences support one main idea",
      ["Unity keeps the paragraph focused on one controlling idea."],
    ),
    q1(
      "e10b-coh-06",
      "foundation",
      "Which set of words best signals chronological order?",
      mcq(
        ["because, so, therefore", "first, then, finally", "unlike, similarly, however", "for example, namely"],
        1,
      ),
      "first, then, finally",
      ["These words mark steps in time."],
    ),
    q1(
      "e10b-coh-07",
      "foundation",
      "A text that presents a difficulty and then a remedy has a ___ structure.",
      mcq(
        ["compare and contrast", "problem and solution", "chronological", "definition"],
        1,
      ),
      "problem and solution",
      ["The structure first identifies a problem and then explains how to solve it."],
    ),
    q1(
      "e10b-coh-08",
      "foundation",
      "Which sentence is the best topic sentence?",
      mcq(
        ["The school has many trees.", "Many things happen at school.", "Trees need water and sunlight to grow well.", "I saw a tree yesterday."],
        2,
      ),
      "Trees need water and sunlight to grow well.",
      ["It states a clear main idea that supporting sentences can explain."],
    ),
    q1(
      "e10b-coh-09",
      "standard",
      "Choose the best transition: 'The rain continued for days. ___, the river overflowed.'",
      mcq(
        ["However", "As a result", "For example", "On the other hand"],
        1,
      ),
      "As a result",
      ["The overflowing is a consequence of continued rain."],
    ),
    q1(
      "e10b-coh-10",
      "standard",
      "In 'The students installed the panel. It powers two fans', what does 'it' refer to?",
      mcq(
        ["the students", "the fans", "the panel", "the school"],
        2,
      ),
      "the panel",
      ["The pronoun it points back to the solar panel, the singular noun that can power fans."],
    ),
    q1(
      "e10b-coh-11",
      "standard",
      "Which sentence should be the topic sentence for a paragraph about compost?",
      mcq(
        ["Compost is made from kitchen waste.", "My kitchen has a green bucket.", "Worms are small animals.", "The market opens early."],
        0,
      ),
      "Compost is made from kitchen waste.",
      ["It names the subject and gives the central idea about compost."],
    ),
    q1(
      "e10b-coh-12",
      "standard",
      "Use the scrambled sentences. Choose the best order.",
      mcq(
        ["C, B, A, D", "B, C, A, D", "A, B, C, D", "D, C, B, A"],
        0,
      ),
      "C, B, A, D",
      ["The complaint comes first, the installation responds to it, the result follows, and the contrast comes last."],
      scrambledParagraph,
    ),
    q1(
      "e10b-coh-13",
      "standard",
      "A text explains how planting trees reduces flooding, then shows how one village did it. Its structure is mostly ___.",
      mcq(
        ["problem and solution", "cause and effect", "definition and example", "compare and contrast"],
        1,
      ),
      "cause and effect",
      ["It links tree planting to reduced flooding and then gives a practical example."],
    ),
    q1(
      "e10b-coh-14",
      "standard",
      "Which sentence best repairs the weak reference in 'The panel is small. This helps the school'?",
      mcq(
        ["This small panel helps the school.", "The small panel helps the school by providing reliable power.", "This helps the school in many ways.", "The panel and this are useful."],
        1,
      ),
      "The small panel helps the school by providing reliable power.",
      ["It removes the vague 'this' and explains how the panel helps."],
    ),
    q1(
      "e10b-coh-15",
      "standard",
      "Which transition best completes a comparison: 'Mwiki is fertile; ___, Kitui is dry'?",
      mcq(
        ["therefore", "for example", "on the other hand", "first"],
        2,
      ),
      "on the other hand",
      ["The sentence contrasts the two places, so a contrast transition is needed."],
    ),
    q1(
      "e10b-coh-16",
      "standard",
      "In the paragraph example, which phrase signals the result of the panel's limitation?",
      mcq(
        ["However, the system has limits", "As a result, the students still ration the fans", "Solar energy can make schools", "In this way, the project improves"],
        1,
      ),
      "As a result, the students still ration the fans",
      ["As a result marks the consequence of the limitation."],
      paragraphExample,
    ),
    q1(
      "e10b-coh-17",
      "advanced",
      "A paragraph begins 'Mobile phones can distract learners' and then lists examples of games and social media. Which sentence best continues it?",
      mcq(
        ["Phones are also useful for learning when rules are clear.", "Therefore phones should be banned forever.", "Many learners like football.", "The school gate opens at 7 a.m."],
        0,
      ),
      "Phones are also useful for learning when rules are clear.",
      ["It develops the same balanced idea about phones and learning without changing the topic."],
    ),
    q1(
      "e10b-coh-18",
      "advanced",
      "Use the scrambled sentences. Why should Sentence C come before Sentence B?",
      mcq(
        ["It gives a reason before the action", "It introduces a contrast", "It gives a definition", "It asks a question"],
        0,
      ),
      "It gives a reason before the action",
      ["Residents complained first; the county responded by installing lights."],
      scrambledParagraph,
    ),
    bq({
      key: "e10b-coh-19",
      difficulty: "advanced",
      prompt:
        "Identify two cohesion devices in the paragraph example and state the job of each.",
      diagram: paragraphExample,
      answer: text([
        "however shows contrast; as a result shows consequence",
        "however = contrast; as a result = consequence",
        "However shows contrast; as a result shows the consequence of the limitation.",
        "pronoun it points to the panel; however shows contrast",
      ]),
      finalAnswer:
        "However shows contrast; as a result shows the consequence of the limitation.",
      steps: [
        ["Find a transition that links ideas: however introduces a limitation.", "Identify a cohesion device and its job.", "B1"],
        ["Find a signal phrase: as a result links the limitation to the students' response.", "Identify a second device and its job.", "M1"],
        ["Name both devices and explain what relationship each shows.", "Give a complete answer.", "A1"],
      ],
      notes: ["Accept pronoun reference or signal phrase if explained clearly."],
    }),
    bq({
      key: "e10b-coh-20",
      difficulty: "advanced",
      prompt:
        "A student writes: 'Compost helps farms. It is useful. Farmers use it.' Rewrite the ideas in one clear sentence with a reason and a transition.",
      answer: text([
        "Compost helps farms because it improves soil; therefore farmers use it for healthier crops.",
        "Compost improves soil, so farmers use it to grow healthier crops.",
      ]),
      finalAnswer:
        "Compost helps farms because it improves soil; therefore farmers use it for healthier crops.",
      steps: [
        ["State the main idea clearly: compost helps farms.", "State the main idea.", "B1"],
        ["Add support by explaining the benefit to soil or crops.", "Develop the topic with a reason or example.", "M1"],
        ["Join the ideas with a suitable transition such as therefore or so.", "Create a coherent connected sentence.", "A1"],
      ],
      notes: ["Accept any clear, grammatical version with one main idea and one transition."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Letters, emails and forms                                        */
/* ------------------------------------------------------------------ */

const letterPartsTable = table(
  ["Part", "Where it goes", "Example"],
  [
    ["Sender's address", "Top right", "P.O. Box 12, Kisumu"],
    ["Date", "Below sender's address", "12 March 2025"],
    ["Recipient's address", "Left side", "Mr Otieno, The Headteacher, Greenhill School"],
    ["Subject", "Before salutation", "Complaint about streetlights"],
    ["Salutation", "After subject", "Dear Mr Otieno,"],
    ["Close and signature", "End of letter", "Yours sincerely, Amina Wanjiru"],
  ],
  "Parts of a formal letter",
);

const emailTable = table(
  ["Email part", "Purpose", "Example"],
  [
    ["To", "Shows the receiver", "mr.otieno@school.ac.ke"],
    ["Subject", "Summarises the message", "Request for fee statement"],
    ["Greeting", "Opens politely", "Dear Mr Otieno,"],
    ["Body", "Gives the details", "I request a statement for term two."],
    ["Sign-off", "Closes politely", "Yours sincerely, Wanjiru"],
  ],
  "Parts of a formal email",
);

const writingCorrespondence = makeConcept({
  slug: "e10b-letters-forms",
  title: "Letters, emails and forms",
  summary:
    "Write formal and informal letters, complete emails correctly and fill forms accurately using clear instructions.",
  lesson: {
    objectives: [
      "Distinguish formal and informal letters and choose the correct register",
      "Arrange the parts of a formal letter and an email",
      "Select appropriate greetings, subjects and closings",
      "Complete forms accurately by following instructions and giving required details",
    ],
    explanation: [
      "An informal letter is written to friends or relatives and may use Dear Amina, How are you?, lots of love and contractions. A formal letter is written to officials, employers, schools or businesses. It uses a clear address, date, recipient's address, subject, polite salutation and a formal close such as Yours faithfully or Yours sincerely.",
      "The sender's address and date usually appear at the top right, while the recipient's address appears on the left. The subject line states the purpose in a few words. Yours faithfully is used when the recipient's name is unknown; Yours sincerely is used when the name is known. Avoid slang, abbreviations such as ASAP and emotional language in formal writing.",
      "An email has To, Subject, greeting, body and sign-off fields. The subject should be specific, such as Request for a school leaving certificate, not Hello or Urgent matter. Keep the body short and polite. In a formal email, begin with Dear Sir/Madam or Dear Mr Otieno and end with the matching close, Yours faithfully or Yours sincerely, followed by your name.",
      "A form asks for exact information in exact places. Read every instruction before writing: some forms require block letters, dates in a specific format or signatures in ink. Do not leave required fields blank; if information does not apply, write N/A only when allowed. Check spelling, especially names, addresses and identification numbers, because one wrong letter can delay the process.",
    ],
    keyFacts: [
      {
        title: "Formal letter",
        statement:
          "A formal letter has sender's address, date, recipient's address, subject, salutation, body, close and signature.",
      },
      {
        title: "Yours faithfully",
        statement:
          "Use Yours faithfully when the recipient is addressed as Dear Sir, Dear Madam or Dear Mr/Ms followed by a title only.",
      },
      {
        title: "Yours sincerely",
        statement:
          "Use Yours sincerely when you know and name the recipient, for example Dear Mr Otieno.",
      },
      {
        title: "Form rules",
        statement:
          "Follow the form's instructions exactly and never leave a required field blank unless told to write N/A.",
      },
    ],
    workedExample: {
      problem:
        "A student must report a broken classroom window to the headteacher. Which format is best?",
      diagram: letterPartsTable,
      steps: [
        "The recipient is an official, so use a formal letter or formal email.",
        "Include sender's address, date, recipient's address and subject.",
        "State the problem clearly, request action and close with Yours faithfully or Yours sincerely.",
      ],
      answer: "A formal letter or formal email with a clear subject and polite close.",
    },
    commonMistakes: [
      "Using slang or contractions in a formal letter",
      "Omitting the subject line in a formal email",
      "Choosing Yours faithfully when the recipient's name is known",
      "Leaving required form fields blank or ignoring the format instructions",
    ],
    realLifeLink:
      "Letters, emails and forms connect students to schools, employers, banks, hospitals and government offices. Clear correspondence saves time and prevents applications from being rejected.",
    diagrams: [letterPartsTable, letterFlow, emailTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Register",
      statement:
        "Match the language and layout to the audience: informal for friends, formal for officials and organisations.",
    },
    {
      kind: "principle",
      title: "Instructions first",
      statement:
        "When completing a form, read every instruction before writing any answer.",
    },
  ],
  questions: [
    q1(
      "e10b-le-01",
      "foundation",
      "Which greeting is appropriate for an informal letter to a friend?",
      mcq(
        ["Dear Sir,", "Dear Amina,", "To whom it may concern,", "Yours faithfully,"],
        1,
      ),
      "Dear Amina,",
      ["Informal letters use the recipient's name and a friendly greeting."],
    ),
    q1(
      "e10b-le-02",
      "foundation",
      "Which salutation is best for a formal letter to an official whose name is unknown?",
      mcq(
        ["Dear Boss,", "Dear Sir or Madam,", "Hey there,", "My dear friend,"],
        1,
      ),
      "Dear Sir or Madam,",
      ["Formal letters to unknown recipients use Dear Sir or Madam."],
    ),
    q1(
      "e10b-le-03",
      "foundation",
      "What is the purpose of an email subject line?",
      mcq(
        ["To decorate the message", "To summarise the message clearly", "To show the sender's age", "To replace the body"],
        1,
      ),
      "To summarise the message clearly",
      ["A good subject tells the receiver what the email is about."],
    ),
    q1(
      "e10b-le-04",
      "foundation",
      "Where does the sender's address usually appear in a formal letter?",
      mcq(
        ["At the bottom after the signature", "At the top right", "In the subject line", "After the salutation"],
        1,
      ),
      "At the top right",
      ["The sender's address and date are placed at the top right."],
    ),
    q1(
      "e10b-le-05",
      "foundation",
      "A form says 'Write answers in block letters'. What should the applicant do?",
      mcq(
        ["Use joined handwriting", "Write clearly in separate capital letters", "Leave answers blank", "Use pencil only"],
        1,
      ),
      "Write clearly in separate capital letters",
      ["Block letters means printing clearly in capitals without joining."],
    ),
    q1(
      "e10b-le-06",
      "foundation",
      "When is 'Yours sincerely' normally used?",
      mcq(
        ["When the recipient's name is known", "When writing to a friend", "Only on forms", "When the letter is informal"],
        0,
      ),
      "When the recipient's name is known",
      ["Yours sincerely follows a named recipient such as Dear Mr Otieno."],
    ),
    q1(
      "e10b-le-07",
      "foundation",
      "Which is a suitable formal email sign-off?",
      mcq(
        ["Cheers,", "See you,", "Yours faithfully, Wanjiru", "Bye bye,"],
        2,
      ),
      "Yours faithfully, Wanjiru",
      ["Formal emails use polite sign-offs and the sender's name."],
    ),
    q1(
      "e10b-le-08",
      "foundation",
      "What should a formal email subject NOT be?",
      mcq(
        ["Request for a transcript", "School fees payment plan", "Meeting the principal on Friday", "Please read"],
        3,
      ),
      "Please read",
      ["Please read is vague and does not tell the receiver the purpose."],
    ),
    q1(
      "e10b-le-09",
      "standard",
      "Which situation requires a formal letter?",
      mcq(
        ["Thanking a birthday friend", "Applying for a job", "Inviting a cousin to dinner", "Asking a friend for notes"],
        1,
      ),
      "Applying for a job",
      ["Job applications require polite, structured formal writing."],
    ),
    q1(
      "e10b-le-10",
      "standard",
      "Choose the correct order for a formal letter.",
      mcq(
        ["Body, address, subject, salutation", "Sender's address and date, recipient's address, subject, salutation, body, close", "Salutation, sender's address, body, date", "Subject, body, sender's address, close"],
        1,
      ),
      "Sender's address and date, recipient's address, subject, salutation, body, close",
      ["The standard order starts with addresses and ends with a formal close."],
    ),
    q1(
      "e10b-le-11",
      "standard",
      "Which part is missing immediately before the salutation in this formal letter?",
      mcq(
        ["The body", "The subject line", "The greeting", "The signature"],
        1,
      ),
      "The subject line",
      ["A formal letter needs a subject before the salutation to state its purpose."],
      letterExample,
    ),
    q1(
      "e10b-le-12",
      "standard",
      "A letter begins 'Dear Sir,' and ends 'Yours faithfully, Amina'. Is the closing appropriate?",
      mcq(
        ["Yes, because the recipient's name is unknown", "No, it should be Love always", "No, it should be Bye", "Yes, because all letters use it"],
        0,
      ),
      "Yes, because the recipient's name is unknown",
      ["Dear Sir calls for Yours faithfully when no name is given."],
    ),
    q1(
      "e10b-le-13",
      "standard",
      "A form requires the date in the format DD/MM/YYYY. Which entry is correct for 3 September 2025?",
      mcq(
        ["09/03/2025", "03/09/2025", "2025/09/03", "3-9-2025"],
        1,
      ),
      "03/09/2025",
      ["DD/MM/YYYY means day first, month second, four-digit year."],
    ),
    q1(
      "e10b-le-14",
      "standard",
      "What is the main difference between formal and informal letters?",
      mcq(
        ["Formal letters are always longer", "Formal letters use polite structure for official audiences; informal letters are relaxed", "Informal letters never have dates", "Formal letters cannot ask questions"],
        1,
      ),
      "Formal letters use polite structure for official audiences; informal letters are relaxed",
      ["The audience and purpose determine the register and layout."],
    ),
    q1(
      "e10b-le-15",
      "standard",
      "Which opening is best for a complaint letter to a water company?",
      mcq(
        ["You people have failed us again.", "I am writing to report that our area has had no water for five days.", "Water is boring.", "Fix it now or else."],
        1,
      ),
      "I am writing to report that our area has had no water for five days.",
      ["It states the purpose clearly and politely with relevant facts."],
    ),
    q1(
      "e10b-le-16",
      "standard",
      "In a formal email, what should the body mainly contain?",
      mcq(
        ["Long personal stories", "The reason for writing, necessary details and a polite request", "Only greetings", "Secret information"],
        1,
      ),
      "The reason for writing, necessary details and a polite request",
      ["A clear body makes the message easy to answer."],
    ),
    q1(
      "e10b-le-17",
      "advanced",
      "Which subject line is most effective for an email to the principal?",
      mcq(
        ["School", "Important!!!", "Request to repair the Form 2 laboratory sink", "Read this"],
        2,
      ),
      "Request to repair the Form 2 laboratory sink",
      ["It is specific, polite and tells the receiver the purpose."],
    ),
    q1(
      "e10b-le-18",
      "advanced",
      "A form has a field marked 'Optional: National ID or Birth Certificate number'. A student has neither. What should they write if the form says write N/A when not applicable?",
      mcq(
        ["Leave it completely blank", "N/A", "Zero", "Unknown person"],
        1,
      ),
      "N/A",
      ["The instruction permits N/A for non-applicable optional fields."],
    ),
    bq({
      key: "e10b-le-19",
      difficulty: "advanced",
      prompt:
        "Rewrite this informal sentence as a formal request for a letter to the bursar: 'Hey, send me my fees statement fast.'",
      answer: text([
        "I request that you send me my fees statement as soon as possible.",
        "I would be grateful if you could send me my fees statement.",
        "Please send me my fees statement as soon as possible.",
      ]),
      finalAnswer: "I request that you send me my fees statement as soon as possible.",
      steps: [
        ["Replace the informal greeting and slang with a polite request.", "Change the register to formal.", "B1"],
        ["Use request language and avoid demanding words like fast or hey.", "Make the sentence courteous and clear.", "M1"],
        ["Write a complete grammatical formal sentence.", "Produce the final request.", "A1"],
      ],
      notes: ["Accept 'I would be grateful if you could send me my fees statement.'"],
    }),
    bq({
      key: "e10b-le-20",
      difficulty: "advanced",
      prompt:
        "Identify two mistakes in this email opening and closing: 'Hey Boss, I need my certificate now. Bye, Amina.' Then give a corrected formal version.",
      answer: text([
        "use Dear Sir or Madam and Yours faithfully",
        "Dear Sir or Madam; Yours faithfully",
        "Dear Sir or Madam, Yours faithfully",
        "Corrected opening: Dear Sir or Madam. Corrected closing: Yours faithfully, Amina Wanjiru.",
      ]),
      finalAnswer:
        "Corrected opening: Dear Sir or Madam. Corrected closing: Yours faithfully, Amina Wanjiru.",
      steps: [
        ["The greeting Hey Boss is informal for an official email.", "Identify the register error.", "B1"],
        ["The closing Bye is informal; use Yours faithfully when the name is unknown.", "Identify the closing error.", "M1"],
        ["Write Dear Sir or Madam and Yours faithfully, Amina Wanjiru.", "Give the corrected formal parts.", "A1"],
      ],
      notes: ["Accept Dear Mr Otieno / Yours sincerely if a named recipient is introduced."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Evaluating information sources                                  */
/* ------------------------------------------------------------------ */

const sourceChecklist = table(
  ["Red flag", "Why it matters", "What to do"],
  [
    ["No author or organisation", "The writer cannot be checked", "Look for another source"],
    ["Emotional pressure", "It may be trying to manipulate readers", "Slow down and verify facts"],
    ["No date", "The information may be old", "Check when it was published"],
    ["Only one source agrees", "The claim may be unconfirmed", "Find independent confirmation"],
  ],
  "Warning signs in information sources",
);

const sourceEvaluation = makeConcept({
  slug: "e10b-source-evaluation",
  title: "Evaluating information sources",
  summary:
    "Judge the credibility of texts and online sources by checking authority, accuracy, purpose, currency and corroboration.",
  lesson: {
    objectives: [
      "Distinguish primary and secondary sources",
      "Apply authority, accuracy, purpose, currency and corroboration checks",
      "Identify bias, unsupported claims and emotional manipulation",
      "Choose reliable evidence and cite sources responsibly",
    ],
    explanation: [
      "A primary source gives information directly from the event or original record, such as an interview, experiment, eyewitness account or official document. A secondary source reports or interprets information produced elsewhere, such as a textbook, news article or encyclopedia. Both can be useful, but readers must ask how the source was produced and why.",
      "These source checks help students evaluate information. Authority asks who wrote the text and what qualifies them. Accuracy asks whether claims are supported by evidence. Purpose asks why the text was written: to inform, persuade, sell or entertain. Currency asks whether the information is recent enough. Corroboration asks whether independent reliable sources support the same claim.",
      "Bias is not always dishonest, but it can hide when a writer selects only one side. A sponsored review, a political poster or an anonymous social media post may have a purpose beyond informing. Emotional language, missing dates, vague claims and pressure to share quickly are warning signs. Strong readers slow down, identify the claim and look for evidence.",
      "Fact-checking means testing a claim before accepting it. Search for the original report, compare several reliable sources and distinguish what is known from what is only claimed. When writing, cite the source so readers can verify it. In Kenyan contexts, official ministry bulletins, reputable newspapers, university publications and established research bodies are usually stronger than anonymous posts.",
    ],
    keyFacts: [
      {
        title: "Primary source",
        statement:
          "A primary source provides original evidence directly, such as an interview, experiment or official record.",
      },
      {
        title: "Secondary source",
        statement:
          "A secondary source reports or interprets information from other sources, such as a textbook or news report.",
      },
      {
        title: "Corroboration",
        statement:
          "Corroboration means checking whether independent reliable sources support the same claim.",
      },
      {
        title: "Red flags",
        statement:
          "Missing authors, no dates, emotional pressure and unsupported claims are warning signs.",
      },
    ],
    workedExample: {
      problem:
        "A viral post says a new medicine cures every illness. How should a student evaluate it?",
      diagram: sourceTable,
      steps: [
        "Check authority: the post gives no named doctor, hospital or research body.",
        "Check accuracy: the absolute claim 'every illness' has no evidence.",
        "Check corroboration: look for Ministry of Health or clinical trial information.",
      ],
      answer: "Treat the post as unreliable until independent evidence confirms it.",
    },
    commonMistakes: [
      "Trusting a source only because it has a professional-looking website",
      "Accepting a claim because it is repeated many times",
      "Ignoring the author's purpose or possible commercial interest",
      "Using old information for a topic that changes quickly",
    ],
    realLifeLink:
      "Students meet unreliable claims in social media, advertising, gossip and exam revision notes. Source evaluation protects decisions about health, money, politics and schoolwork.",
    diagrams: [sourceTable, sourceFlow, sourceChecklist, newsClaim],
  },
  principles: [
    {
      kind: "definition",
      title: "Credibility",
      statement:
        "Credibility is the trustworthiness of a source, shown through authority, accuracy, transparent purpose and supporting evidence.",
    },
    {
      kind: "principle",
      title: "Corroborate important claims",
      statement:
        "A surprising or important claim should be checked against independent reliable sources before it is accepted or cited.",
    },
  ],
  questions: [
    q1(
      "e10b-src-01",
      "foundation",
      "Which is a primary source?",
      mcq(
        ["A textbook summary", "An eyewitness interview", "A dictionary entry", "A review article"],
        1,
      ),
      "An eyewitness interview",
      ["An eyewitness gives original evidence directly from the event."],
    ),
    q1(
      "e10b-src-02",
      "foundation",
      "Which is a secondary source?",
      mcq(
        ["A scientist's original experiment", "A newspaper report about the experiment", "A photograph taken at the scene", "A signed official form"],
        1,
      ),
      "A newspaper report about the experiment",
      ["The newspaper reports information produced by the experiment."],
    ),
    q1(
      "e10b-src-03",
      "foundation",
      "Why should readers check the author of a source?",
      mcq(
        ["To know their age", "To judge authority and possible bias", "To count the words", "To find the price"],
        1,
      ),
      "To judge authority and possible bias",
      ["The author's identity helps readers assess whether they are qualified and why they wrote."],
    ),
    q1(
      "e10b-src-04",
      "foundation",
      "Bias means ___.",
      mcq(
        ["always telling lies", "a tendency to favour one side", "using correct grammar", "writing in English"],
        1,
      ),
      "a tendency to favour one side",
      ["Bias is a slant that may affect selection and interpretation of information."],
    ),
    q1(
      "e10b-src-05",
      "foundation",
      "What does corroboration mean?",
      mcq(
        ["Repeating the same sentence", "Checking whether independent sources support a claim", "Copying a source exactly", "Ignoring evidence"],
        1,
      ),
      "Checking whether independent sources support a claim",
      ["Independent agreement makes a claim more trustworthy."],
    ),
    q1(
      "e10b-src-06",
      "foundation",
      "Which is a good sign of a reliable source?",
      mcq(
        ["It has no author", "It gives evidence and identifies its organisation", "It shouts the claim", "It has no date"],
        1,
      ),
      "It gives evidence and identifies its organisation",
      ["Named authors, evidence and clear organisations support credibility."],
    ),
    q1(
      "e10b-src-07",
      "foundation",
      "What should a reader do when a source gives no publication date?",
      mcq(
        ["Assume it is current", "Treat currency as uncertain and look for another date", "Ignore all its facts", "Use only the pictures"],
        1,
      ),
      "Treat currency as uncertain and look for another date",
      ["Without a date, the reader cannot tell whether the information is current."],
    ),
    q1(
      "e10b-src-08",
      "foundation",
      "Which statement is a claim rather than a verified fact?",
      mcq(
        ["The school opened in 1998", "This medicine cures every disease", "The meeting starts at 10 a.m.", "The form requires a signature"],
        1,
      ),
      "This medicine cures every disease",
      ["The absolute medical claim needs strong evidence before it can be accepted."],
    ),
    q1(
      "e10b-src-09",
      "standard",
      "A website sells a product and says it is the best on earth. Which source check is most important first?",
      mcq(
        ["Currency", "Purpose", "Corroboration", "Authority"],
        1,
      ),
      "Purpose",
      ["A seller has a commercial purpose, so the reader should question the claim's independence."],
    ),
    q1(
      "e10b-src-10",
      "standard",
      "Which source is likely strongest for current vaccination guidance?",
      mcq(
        ["An anonymous comment", "A Ministry of Health bulletin", "A celebrity's opinion", "An old forum post"],
        1,
      ),
      "A Ministry of Health bulletin",
      ["A ministry is authoritative, current and accountable for health guidance."],
    ),
    q1(
      "e10b-src-11",
      "standard",
      "Two articles disagree about exam results. What should a researcher do?",
      mcq(
        ["Choose the longer article", "Compare both with official results and other reliable sources", "Use both as equal facts", "Pick the one with the nicest pictures"],
        1,
      ),
      "Compare both with official results and other reliable sources",
      ["Corroboration and checking the original record resolve conflicting claims."],
    ),
    q1(
      "e10b-src-12",
      "standard",
      "Why is date important when evaluating a source about mobile phone prices?",
      mcq(
        ["Prices never change", "Prices change, so old information may be misleading", "Dates are only for books", "The author may be lazy"],
        1,
      ),
      "Prices change, so old information may be misleading",
      ["Currency matters most for topics that change quickly."],
    ),
    q1(
      "e10b-src-13",
      "standard",
      "A post says 'Doctors do not want you to know this!' What red flag is present?",
      mcq(
        ["Clear evidence", "Emotional manipulation and unsupported secrecy", "A named expert", "A publication date"],
        1,
      ),
      "Emotional manipulation and unsupported secrecy",
      ["The wording pressures readers instead of presenting checkable evidence."],
    ),
    q1(
      "e10b-src-14",
      "standard",
      "Why should students cite sources in research work?",
      mcq(
        ["To make the work longer", "So readers can verify the information and give credit", "To hide the source", "Because teachers dislike books"],
        1,
      ),
      "So readers can verify the information and give credit",
      ["Citation supports honesty and allows checking."],
    ),
    q1(
      "e10b-src-15",
      "standard",
      "Which is the best first step in fact-checking a surprising claim?",
      mcq(
        ["Share it immediately", "Find the original report or reliable confirmation", "Change the wording", "Ask only friends"],
        1,
      ),
      "Find the original report or reliable confirmation",
      ["Tracing the claim to its source helps test whether it is true."],
    ),
    q1(
      "e10b-src-16",
      "standard",
      "Which evidence is strongest for a claim about rainfall?",
      mcq(
        ["A farmer's guess", "Records from the meteorological department", "A social media comment", "A poem about rain"],
        1,
      ),
      "Records from the meteorological department",
      ["Official records are systematic, authoritative and checkable."],
    ),
    q1(
      "e10b-src-17",
      "advanced",
      "Use the news claim passage. Why should readers treat the social media post cautiously?",
      mcq(
        ["It is written in English", "It lacks names, evidence and independent confirmation", "It has a photograph", "It was shared quickly"],
        1,
      ),
      "It lacks names, evidence and independent confirmation",
      ["The post gives no verifiable details and the ministry bulletin provides different documented information."],
      newsClaim,
    ),
    q1(
      "e10b-src-18",
      "advanced",
      "Which statement best applies the source-evaluation checks?",
      mcq(
        ["A famous website is always accurate", "Authority, accuracy, purpose, currency and corroboration should all be checked", "Only the title matters", "One agreeing source is enough for every claim"],
        1,
      ),
      "Authority, accuracy, purpose, currency and corroboration should all be checked",
      ["The source checks form a complete evaluation routine."],
    ),
    bq({
      key: "e10b-src-19",
      difficulty: "advanced",
      prompt:
        "A student finds two websites about a new scholarship. Site A names the organisation, gives the deadline, links to the application form and was updated this month. Site B is anonymous, emotional and says 'apply now or lose your chance'. Compare the sources and recommend one for the student's report.",
      answer: text([
        "use site A because it is more credible",
        "Site A because it is transparent, current and checkable",
        "Site A; Site B is anonymous and emotional",
        "Use Site A because it is transparent, current and gives checkable details; Site B shows red flags.",
      ]),
      finalAnswer:
        "Use Site A because it is transparent, current and gives checkable details; Site B shows red flags.",
      steps: [
        ["Site A shows authority, currency and a clear purpose.", "Apply authority, purpose and currency checks.", "B1"],
        ["Site B is anonymous, emotional and pressures the reader.", "Identify red flags in Site B.", "M1"],
        ["Recommend Site A and explain that it is easier to verify.", "Make a justified source choice.", "A1"],
      ],
      notes: ["Accept rejection of Site B if justified by missing authority and emotional pressure."],
    }),
    bq({
      key: "e10b-src-20",
      difficulty: "advanced",
      prompt:
        "A classmate says, 'This post has been shared 10,000 times, so it must be true.' Explain why popularity is not proof and describe two better checks.",
      answer: text([
        "popularity is not proof; check authority and corroboration",
        "sharing is not proof; check authority and corroboration",
        "popularity does not prove truth; verify authority and independent sources",
        "Popularity is not proof; check the author's authority and corroborate the claim with reliable sources.",
      ]),
      finalAnswer:
        "Popularity is not proof; check the author's authority and corroborate the claim with reliable sources.",
      steps: [
        ["Sharing shows attention, not accuracy.", "Separate popularity from credibility.", "B1"],
        ["Check who wrote it and whether evidence is provided.", "Apply authority and accuracy checks.", "M1"],
        ["Compare the claim with independent reliable sources.", "Apply corroboration before accepting it.", "A1"],
      ],
      notes: ["Accept 'purpose' or 'currency' as one of the two checks if clearly explained."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english10ExpandB: StrandSeed = {
  slug: "academic-literacy",
  title: "Academic Literacy",
  subStrands: [
    {
      slug: "comprehension-skills",
      title: "Comprehension skills",
      description:
        "Reading strategies, inference and the cohesion of paragraphs and texts.",
      concepts: [readingStrategies, cohesionWriting],
    },
    {
      slug: "communication-and-research",
      title: "Communication and research",
      description:
        "Letters, emails and forms; evaluating sources and media claims.",
      concepts: [writingCorrespondence, sourceEvaluation],
    },
  ],
};
