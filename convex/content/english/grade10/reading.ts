import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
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

/* KICD Grade 10 English, strand: Reading.
 * Sub-strands: intensive reading; literary appreciation. */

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
            s(
              "Test each option against the evidence in the text",
              reason,
              "M1",
            ),
            s(
              options[correct],
              "This is the only option the text supports.",
              "A1",
            ),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted variant. */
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
/* Reading passages                                                   */
/* ------------------------------------------------------------------ */

const phonePassage = passage(
  "prose",
  [
    "It is time Kenyan secondary schools stopped treating the mobile phone as an enemy. Every year, principals announce harsher bans, and every year [students hide phones in their socks and mattresses]. Surely a rule that nobody obeys is a bad rule.",
    "Critics say phones distract learners. That is true only when they are used badly. A phone can hold a dictionary, a revision timetable and thousands of past papers. In a school with one library and forty students to each textbook, can we honestly call such a tool a distraction?",
    "Of course, there must be limits. Phones should be locked away during lessons and prep, and a teacher should supervise any use for research. But a total ban is lazy leadership. Responsible schools teach students to use technology wisely, because after Form Four no principal will be standing over them.",
  ],
  { title: "Let the phone into the classroom" },
);

const summaryPassage = passage(
  "prose",
  [
    "Mazingira Group in Taita Taveta began as five women with a shared problem: their maize yields were falling every year. Rather than blame the weather, they asked an agricultural officer to test their soil. The result was clear. Years of planting maize on the same plots had drained the soil of nitrogen.",
    "The women changed their methods in three ways. First, they began rotating maize with beans, which restore nitrogen. Second, they collected cow dung and kitchen waste in pits to make compost. Third, they dug shallow trenches along the slopes to stop heavy rain washing the topsoil away.",
    "The results surprised even the sceptics. Within two seasons, the average harvest rose from four bags to nine bags per acre. Neighbours who had laughed at the compost pits now asked to join. The group has since grown to sixty members, and it sells surplus beans to a school feeding programme.",
    "Success has brought new challenges. Some members lack money to buy enough seed, and dry spells still threaten the crops. Yet the women remain determined. They plan to dig a small water pan so that they can irrigate during the long dry season.",
  ],
  { title: "Women who healed the soil" },
);

const poem = passage(
  "poem",
  [
    "The Night Watchman",
    "",
    "Beneath the sleeping school he walks,",
    "A lantern swinging at his side;",
    "The frogs complain in the dripping dark,",
    "The wind moves like a restless tide.",
    "",
    "He knows each creak of every door,",
    "Each shadow of the old fig tree;",
    "While children dream of exam hall floors,",
    "He guards what they will never see.",
    "",
    "The dawn arrives with bell and shout,",
    "His lantern dies in morning light;",
    "No student greets him as he leaves,",
    "And he goes home to sleep the day.",
  ],
  { title: "A poem in three stanzas" },
);

const novelExcerpt = passage(
  "prose",
  [
    "Nyambura had not wanted to come back. The bus left her at the junction at dusk, and the dust of the long road clung to her school uniform like a reproach. Across the valley, her father's shamba lay quiet, the maize stalks bent and brown.",
    "Her mother met her at the gate. She did not embrace her; she only took the suitcase, weighed it in her hand as if measuring the term's fees, and said, 'You are thin.' It was the nearest she came to saying she had been missed.",
    "That night, over a plate of cold ugali, Nyambura rehearsed the words she would say: that the headmaster had sent her home for the unpaid fees, that she was ashamed, that she would work in the shamba until the harvest. Instead she said nothing. Her mother filled the silence by lighting the lamp, and its small light made the room look kinder than it was.",
  ],
  { title: "From a novel: The Long Road Home (an original extract)" },
);

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const toneTable = table(
  ["Tone", "Typical words and signals", "Example"],
  [
    [
      "Persuasive",
      "Surely, must, it is time, we should",
      "It is time schools stopped banning phones.",
    ],
    [
      "Ironic / sarcastic",
      "Says the opposite of what is meant",
      "What a wonderful idea to cancel the water supply!",
    ],
    [
      "Humorous",
      "Exaggeration, playful words",
      "The goat attended the meeting before the chair did.",
    ],
    [
      "Critical",
      "Disapproving adjectives and questions",
      "Such lazy leadership cannot be defended.",
    ],
    [
      "Objective",
      "Facts, numbers, neutral verbs",
      "The survey included 200 students.",
    ],
  ],
  "Recognising tone",
);

const biasTable = (missing: boolean) =>
  table(
    ["Feature", "Fact", "Opinion"],
    [
      [
        "Can it be checked?",
        "Yes, with evidence",
        "No, it depends on feelings",
      ],
      [
        "Typical words",
        "In 2020, 40 per cent, the report states",
        missing ? "?" : "surely, clearly, obviously, the worst",
      ],
      [
        "Example",
        "The school has two laboratories.",
        "The laboratories are the best in the county.",
      ],
    ],
    "Fact and opinion",
  );

const readingFlow = (missing: boolean) =>
  flow(
    "Reading critically",
    [
      [
        "Skim for the topic and purpose",
        "Read the title and first lines. Ask why the writer wrote this.",
        "search",
      ],
      [
        "Read closely",
        "Notice the writer's choice of words, examples and sentence length.",
        "eye",
      ],
      missing
        ? ["?"]
        : [
            "Separate fact from opinion",
            "Ask which statements can be checked and which are the writer's view.",
            "scale",
          ],
      [
        "Judge the whole text",
        "Decide the tone, any bias and how well the argument works.",
        "check",
      ],
    ],
    { caption: "Four stages of critical reading." },
  );

const summaryFlow = (missing: boolean) =>
  flow(
    "Writing a KCSE-style summary",
    [
      [
        "Read the question first",
        "Note exactly what to summarise, the number of words and the format required.",
        "search",
      ],
      [
        "Underline the relevant points",
        "Mark only the ideas that answer the question. Ignore examples, repetition and description.",
        "hand",
      ],
      [
        "List the points in your own words",
        "Replace phrases from the passage with simpler words of your own.",
        "cog",
      ],
      missing
        ? ["?"]
        : [
            "Join the points into sentences",
            "Write in full sentences, in the correct tense and within the word limit.",
            "ruler",
          ],
      [
        "Count and check",
        "Count your words and check grammar and spelling.",
        "check",
      ],
    ],
    { caption: "A reliable plan for summary questions." },
  );

const summaryRulesTable = table(
  ["Do", "Do not"],
  [
    ["Write in your own words", "Copy long phrases from the passage"],
    [
      "Use full, connected sentences",
      "Use note form or bullet points unless told to",
    ],
    [
      "Include only points that answer the question",
      "Add your own opinion or extra examples",
    ],
    ["Stay inside the word limit", "Write far above the limit"],
    [
      "Use the same tense and person as the question",
      "Change from past to present half-way",
    ],
  ],
  "Summary writing rules",
);

const poemFeatures = table(
  ["Feature", "What it means", "Example"],
  [
    [
      "Imagery",
      "Words that create a picture or sensation",
      "A lantern swinging at his side",
    ],
    ["Simile", "A comparison using like or as", "like a reproach"],
    [
      "Metaphor",
      "A direct comparison without like or as",
      "The night is a heavy blanket.",
    ],
    [
      "Personification",
      "Giving human qualities to non-human things",
      "The frogs complain",
    ],
    [
      "Rhyme scheme",
      "The pattern of end sounds, shown with letters",
      "side / tide: ABAB",
    ],
    [
      "Tone",
      "The poet's attitude to the subject",
      "Sympathetic, quiet, respectful",
    ],
  ],
  "Tools for analysing a poem",
);

const poemNet = (missing: boolean) =>
  net(
    "Analysing a poem",
    [
      ["start", "Read the poem aloud twice", 0.5, 0.0, "ear"],
      [
        "subject",
        "What is the subject and theme?",
        0.5,
        0.3,
        "search",
        "process",
      ],
      [
        "form",
        "How is it built? (stanzas, rhyme, rhythm)",
        0.15,
        0.65,
        "layers",
        "process",
      ],
      ["lang", "What language devices are used?", 0.5, 0.65, "eye", "process"],
      [
        "tone",
        missing ? "?" : "What is the tone and mood?",
        0.85,
        0.65,
        "heart",
        "process",
      ],
      [
        "judge",
        "Link all findings to the message",
        0.5,
        1.0,
        "check",
        "result",
      ],
    ],
    [
      ["start", "subject"],
      ["subject", "form"],
      ["subject", "lang"],
      ["subject", "tone"],
      ["form", "judge"],
      ["lang", "judge"],
      ["tone", "judge"],
    ],
    missing
      ? []
      : [
          [
            "Read aloud",
            "Listen to the sound of the poem and notice the pauses.",
            "ear",
          ],
          [
            "Find the subject",
            "Say what the poem is about and what idea runs through it.",
            "search",
          ],
          [
            "Examine form and language",
            "Look at stanzas, rhyme and devices such as simile and personification.",
            "eye",
          ],
          [
            "Decide the tone",
            "Choose a word for the poet's attitude, with evidence.",
            "heart",
          ],
        ],
    {
      aspect: 0.85,
      caption: "Move from the surface of the poem to its message.",
    },
  );

const novelTable = table(
  ["Element", "Question to ask", "Example from the extract"],
  [
    [
      "Theme",
      "What big idea does the story explore?",
      "Shame, poverty and unspoken love in a family",
    ],
    [
      "Character",
      "What do actions and speech reveal?",
      "Her mother shows love by taking the suitcase, not by hugging",
    ],
    [
      "Setting",
      "Where and when, and what mood does it create?",
      "Dusk, dusty road, brown maize: sadness",
    ],
    [
      "Style",
      "How does the writer use language?",
      "Simile ('like a reproach'), understatement, short plain sentences",
    ],
    [
      "Point of view",
      "Who tells the story?",
      "Third person, close to Nyambura's feelings",
    ],
  ],
  "Studying a novel",
);

/* ------------------------------------------------------------------ */
/* 1. Critical reading                                                */
/* ------------------------------------------------------------------ */

const critical = makeConcept({
  slug: "e10-critical-reading",
  title: "Critical reading: purpose, tone and bias",
  summary:
    "Identify a writer's purpose, tone and bias, and separate fact from opinion.",
  lesson: {
    objectives: [
      "Identify the writer's purpose, audience and tone",
      "Distinguish fact from opinion and recognise bias",
      "Support answers with evidence from the passage",
    ],
    explanation: [
      "Critical reading means asking questions about a text instead of simply absorbing it. Who wrote it, for whom and why? A writer may aim to inform, to persuade, to entertain or to warn. The purpose controls the choice of words, the examples and the order of ideas. A newspaper editorial usually argues a case, while a news report should present facts.",
      "Tone is the writer's attitude towards the subject, revealed through word choice and sentence style. A tone may be formal, humorous, ironic, sympathetic or angry. In the passage about phones, words such as 'surely' and 'it is time' and the rhetorical question 'can we honestly call such a tool a distraction?' create a confident, persuasive tone. Irony is when a writer says the opposite of what is meant, to criticise.",
      "A fact can be proved or checked, such as 'The school has two laboratories.' An opinion is a belief that depends on judgement, such as 'The laboratories are the best in the county.' Opinions are often signalled by words such as surely, clearly, obviously and the worst. A writer may mix the two to make opinions sound like facts.",
      "Bias is a one-sided view that ignores or unfairly treats other opinions. Signs of bias include loaded words ('lazy leadership'), selective facts, and the absence of the other side. Biased writing is not always wrong, and persuasive writing is allowed to take sides, but a critical reader notices it. In KCSE comprehension, always support your answer with evidence: quote or refer to the exact words.",
    ],
    keyFacts: [
      {
        title: "Purpose",
        statement:
          "Writers inform, persuade, entertain or warn; purpose shapes the text.",
      },
      {
        title: "Tone",
        statement:
          "The writer's attitude, shown through word choice and style.",
      },
      {
        title: "Fact and opinion",
        statement: "A fact can be checked; an opinion depends on judgement.",
      },
      {
        title: "Bias",
        statement:
          "A one-sided view; look for loaded words and missing viewpoints.",
      },
    ],
    workedExample: {
      problem:
        "What is the writer's purpose in the passage 'Let the phone into the classroom'?",
      diagram: phonePassage,
      steps: [
        "Look at the title and the opening: 'It is time schools stopped...' is a call to change.",
        "Notice the argument, the rhetorical question and the proposal for limits.",
        "These features are used to convince readers, not just inform them.",
      ],
      answer:
        "To persuade readers that schools should allow supervised use of phones instead of banning them.",
    },
    commonMistakes: [
      "Naming the topic when asked for the purpose; the purpose is the reason for writing",
      "Treating a strong opinion as a fact because it is stated confidently",
      "Giving an answer without evidence from the text",
    ],
    realLifeLink:
      "Advertisements, editorials, social media posts and political speeches all try to influence you. Critical reading helps you decide what to believe.",
    diagrams: [readingFlow(false), toneTable, biasTable(false)],
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence",
      statement:
        "Every judgement about a text must be supported by words from that text.",
    },
    {
      kind: "definition",
      title: "Bias",
      statement: "Bias is a one-sided view that is unfair to other opinions.",
    },
  ],
  questions: [
    mc(
      "eng10-crit-1",
      "foundation",
      "Which of these is a fact?",
      [
        "The school has two laboratories.",
        "The laboratories are the best in the county.",
        "Science is the most exciting subject.",
        "Everyone enjoys practicals.",
      ],
      0,
      "A fact can be checked; the number of laboratories can be counted.",
      biasTable(false),
    ),
    mc(
      "eng10-crit-2",
      "foundation",
      "A writer who says the opposite of what is meant in order to criticise is using which tone?",
      ["Ironic", "Sympathetic", "Objective", "Formal"],
      0,
      "Irony says the opposite of the real meaning, usually to criticise.",
    ),
    mc(
      "eng10-crit-3",
      "standard",
      "Read the passage. What is the writer's main purpose?",
      [
        "To entertain readers with a funny story",
        "To persuade readers that phones should be allowed under supervision",
        "To report on a survey of students",
        "To warn readers about the dangers of technology",
      ],
      1,
      "The writer argues that bans fail and proposes supervised use.",
      phonePassage,
    ),
    mc(
      "eng10-crit-4",
      "standard",
      "Read the passage. Which phrase shows the writer's bias against bans?",
      [
        "a total ban is lazy leadership",
        "Phones should be locked away during lessons",
        "past papers",
        "no principal will be standing over them",
      ],
      0,
      "'Lazy leadership' is a loaded phrase that attacks those who support bans.",
      phonePassage,
    ),
    tx(
      "eng10-crit-5",
      "standard",
      "The table lists words that signal opinion. Write one of the missing example words.",
      ["surely", "clearly", "obviously", "the worst"],
      "surely",
      "Words such as surely, clearly and obviously signal an opinion rather than a checkable fact.",
      biasTable(true),
    ),
    mc(
      "eng10-crit-6",
      "advanced",
      "Which statement about the passage is the most accurate?",
      [
        "It is neutral and gives equal space to both sides",
        "It is persuasive, admits some limits but is biased against a total ban",
        "It is humorous and mocks every principal",
        "It is a factual report with statistics",
      ],
      1,
      "The writer concedes limits ('there must be limits') but uses loaded words against bans, so the text is persuasive and one-sided.",
      phonePassage,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Summary writing                                                 */
/* ------------------------------------------------------------------ */

const summary = makeConcept({
  slug: "e10-summary",
  title: "Summary writing in KCSE style",
  summary:
    "Select the key points, rewrite them in your own words and write a summary within the word limit.",
  lesson: {
    objectives: [
      "Select only the points that answer the summary question",
      "Rewrite ideas in your own words and connect them in full sentences",
      "Keep to the required word limit",
    ],
    explanation: [
      "A summary gives the main points of a passage in fewer words. In KCSE-style tasks you are told what to summarise, for example 'In not more than 60 words, summarise the changes the women made to their farming.' Read the question first. It tells you which parts of the passage matter and which do not.",
      "Next, read the passage and underline only the points that answer the question. Skip examples, repeated ideas, descriptions and direct speech. In the passage about the women's group, the three changes are rotating maize with beans, making compost and digging trenches. The harvest figures and the group's future plans do not answer this question.",
      "Then rewrite the points in your own words. Replace long phrases with shorter ones: 'collected cow dung and kitchen waste in pits' becomes 'made compost'. Do not copy whole sentences. Join the points into smooth, full sentences, using linking words such as and, which and by. Stay in the tense required, keep to the number of words, and check spelling and grammar.",
      "Finally, count your words and show the count if asked. Examiners award marks for content points and for clear, correct expression. A common method is to list the points first on rough paper, then write the final version. Always check that nothing important is missing and that you have not added your own opinion.",
    ],
    keyFacts: [
      {
        title: "Question first",
        statement: "The question tells you what to include and the word limit.",
      },
      {
        title: "Own words",
        statement: "Rewrite points; do not lift sentences from the passage.",
      },
      {
        title: "Full sentences",
        statement: "Use connected sentences, not notes, unless told otherwise.",
      },
      {
        title: "Word limit",
        statement: "Count your words; going far over loses marks.",
      },
    ],
    workedExample: {
      problem:
        "In not more than 35 words, summarise the changes the women made to their farming.",
      diagram: summaryPassage,
      steps: [
        "Underline the three changes: rotate maize with beans; make compost; dig trenches against soil erosion.",
        "Rewrite each in your own words: crop rotation, compost, trenches.",
        "Join them: 'The women rotated maize with beans, made compost from dung and waste, and dug trenches to stop rain washing away the topsoil.'",
      ],
      answer:
        "The women rotated maize with beans, made compost from dung and waste, and dug trenches to stop rain washing away the topsoil. (24 words)",
    },
    commonMistakes: [
      "Copying whole sentences from the passage instead of using your own words",
      "Including examples, figures and descriptions that do not answer the question",
      "Writing far more than the word limit or writing a list of notes",
    ],
    realLifeLink:
      "Summaries are used when you revise, report a meeting, write a news brief or tell a friend what a long book is about.",
    diagrams: [summaryFlow(false), summaryRulesTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Relevance",
      statement: "Include only the points that answer the question.",
    },
    {
      kind: "convention",
      title: "Own words",
      statement:
        "A summary uses your own words, in full sentences, within the word limit.",
    },
  ],
  questions: [
    mc(
      "eng10-sum-1",
      "foundation",
      "What should you do first in a summary task?",
      [
        "Copy the passage",
        "Read the question carefully",
        "Count the words in the passage",
        "Write the conclusion",
      ],
      1,
      "The question tells you what to look for and the word limit.",
    ),
    mc(
      "eng10-sum-2",
      "foundation",
      "Which should NOT be included in a summary?",
      [
        "The main points",
        "Repeated examples",
        "Your ideas in your own words",
        "Connected sentences",
      ],
      1,
      "Examples and repetition do not add key points, so leave them out.",
    ),
    mc(
      "eng10-sum-3",
      "standard",
      "The chart shows how to write a summary. What is the missing step?",
      [
        "Join the points into full sentences",
        "Add your own opinion",
        "Copy the longest paragraph",
        "Memorise the passage",
      ],
      0,
      "After listing the points in your own words, you join them into connected sentences.",
      summaryFlow(true),
    ),
    mc(
      "eng10-sum-4",
      "standard",
      "Read the passage. How many changes did the women make to their farming?",
      ["Two", "Three", "Four", "Five"],
      1,
      "They rotated crops, made compost and dug trenches.",
      summaryPassage,
    ),
    tx(
      "eng10-sum-5",
      "standard",
      "Read the passage. Write the number of bags per acre the average harvest rose to.",
      ["nine", "9", "nine bags", "9 bags"],
      "nine bags",
      "The passage says the average harvest rose from four bags to nine bags per acre.",
      summaryPassage,
    ),
    mc(
      "eng10-sum-6",
      "advanced",
      "The question is: 'In not more than 30 words, summarise how the women solved the problem of falling yields.' Which is the best answer?",
      [
        "The women were five at first and now they are sixty members who sell beans to a school feeding programme.",
        "Mazingira Group in Taita Taveta began as five women with a shared problem: their maize yields were falling every year.",
        "They rotated maize with beans, made compost and dug trenches, so the harvest rose from four to nine bags per acre.",
        "They plan to dig a water pan so that they can irrigate during the long dry season.",
      ],
      2,
      "Option three gives the solutions in the writer's own words and the result, within the limit. The others are about growth, copying or future plans.",
      summaryRulesTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Poetry analysis                                                 */
/* ------------------------------------------------------------------ */

const poetry = makeConcept({
  slug: "e10-poetry-analysis",
  title: "Analysing poetry: imagery, structure and tone",
  summary:
    "Analyse a poem's theme, imagery, form and tone and support points with quotations.",
  lesson: {
    objectives: [
      "Identify the subject, theme and tone of a poem",
      "Recognise imagery, simile, metaphor and personification and explain their effect",
      "Describe a poem's structure, rhyme and rhythm",
    ],
    explanation: [
      "A poem packs meaning into few words, so every choice matters. Start by reading the poem aloud twice. Say what it is about (the subject) and what idea it explores (the theme). In 'The Night Watchman', the subject is a man who guards a school at night, and the themes are unnoticed service and loneliness.",
      "Imagery is language that creates pictures or sensations. 'A lantern swinging at his side' makes us see the light and the movement. Poets use figures of speech: a simile compares using 'like' or 'as', a metaphor says that one thing is another, and personification gives human qualities to things: 'The frogs complain'. When you analyse a device, always explain its effect: the complaining frogs make the night feel noisy and alive, and they make the watchman's world seem busy, though no person is awake.",
      "Structure is how the poem is built. Look at stanzas (groups of lines), line length, rhyme scheme and rhythm. A rhyme scheme is shown with letters: lines one and three ending in 'walks' and 'dark' would not rhyme, while 'side' and 'tide' do. A change in structure can signal a change of mood. In the poem, the last stanza breaks the ABAB pattern, which reflects the watchman's sudden loneliness when the day arrives.",
      "Tone is the poet's attitude, and mood is the feeling created in the reader. The tone of this poem is quiet, respectful and sympathetic. Good answers follow a pattern: make a point, quote the line, and explain its effect. Avoid retelling the poem line by line.",
    ],
    keyFacts: [
      {
        title: "Imagery",
        statement:
          "Words that make the reader see, hear, feel, smell or taste.",
      },
      {
        title: "Figures of speech",
        statement:
          "Simile (like/as), metaphor (is), personification (human qualities).",
      },
      {
        title: "Structure",
        statement:
          "Stanzas, rhyme scheme, line length and rhythm shape meaning.",
      },
      {
        title: "Point, quote, effect",
        statement: "Make a point, quote evidence and explain the effect.",
      },
    ],
    workedExample: {
      problem:
        "Explain the effect of the phrase 'The frogs complain in the dripping dark'.",
      diagram: poem,
      steps: [
        "Name the device: personification, because frogs cannot complain like people.",
        "Quote it: 'The frogs complain'.",
        "Explain the effect: it fills the night with noise and gives the scene life, but it also stresses that only animals keep the watchman company.",
      ],
      answer:
        "Personification: the frogs 'complain', making the night noisy and alive and emphasising the watchman's loneliness.",
    },
    commonMistakes: [
      "Naming a device without explaining its effect",
      "Retelling the poem instead of analysing it",
      "Writing the tone as 'good' or 'sad' without evidence from the lines",
    ],
    realLifeLink:
      "Poetry in songs, spoken-word performances and ceremonies uses the same devices to move people. Analysing poems also trains you to read any text carefully.",
    diagrams: [poem, poemFeatures, poemNet(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Imagery",
      statement: "Imagery is descriptive language that appeals to the senses.",
    },
    {
      kind: "principle",
      title: "Analysis",
      statement:
        "A poetry answer needs a point, a quotation and an explanation of the effect.",
    },
  ],
  questions: [
    mc(
      "eng10-poem-1",
      "foundation",
      "In 'The frogs complain', which device is used?",
      ["Personification", "Simile", "Rhyme", "Repetition"],
      0,
      "Frogs are given a human action, complaining, so this is personification.",
      poem,
    ),
    mc(
      "eng10-poem-2",
      "foundation",
      "A comparison that uses 'like' or 'as' is called a ___.",
      ["metaphor", "simile", "stanza", "tone"],
      1,
      "A simile compares using like or as.",
      poemFeatures,
    ),
    mc(
      "eng10-poem-3",
      "standard",
      "Read the poem. What is its main theme?",
      [
        "The joy of exams",
        "The unnoticed service of a hard-working guard",
        "The beauty of the fig tree",
        "A fight between frogs",
      ],
      1,
      "The poem shows a man who guards the school while others sleep and are unaware of him.",
      poem,
    ),
    mc(
      "eng10-poem-4",
      "standard",
      "Read the poem. What is the tone of the poem?",
      [
        "Angry and bitter",
        "Sympathetic and respectful",
        "Humorous and mocking",
        "Excited and joyful",
      ],
      1,
      "The poet quietly admires the watchman and regrets that no one thanks him.",
      poem,
    ),
    tx(
      "eng10-poem-5",
      "standard",
      "Write the term for a group of lines in a poem, such as the three groups in 'The Night Watchman'.",
      ["stanza", "a stanza", "stanzas", "verse", "a verse"],
      "stanza",
      "A stanza is a group of lines in a poem.",
      poem,
    ),
    mc(
      "eng10-poem-6",
      "advanced",
      "Which answer is the best analysis of the line 'No student greets him as he leaves'?",
      [
        "The line says that the students are rude.",
        "It shows that nobody thanks the watchman; the plain, flat words stress his loneliness and make the reader sympathise.",
        "The line rhymes with the previous line.",
        "It tells us that the bell has rung.",
      ],
      1,
      "A strong answer explains the meaning and the effect of the words on the reader's feelings.",
      poemNet(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Novel                                                           */
/* ------------------------------------------------------------------ */

const novel = makeConcept({
  slug: "e10-novel",
  title: "Reading a novel: themes, style and character",
  summary:
    "Study theme, character, setting and style in a novel, using evidence from the text.",
  lesson: {
    objectives: [
      "Identify themes and explain how the writer develops them",
      "Describe characters from what they say, do and think",
      "Comment on setting, point of view and style with examples",
    ],
    explanation: [
      "A novel is a long story told in prose. To study it well, look at five elements: theme, character, setting, point of view and style. The theme is the big idea the writer explores, such as poverty, loyalty, corruption, education or the clash between tradition and change. A novel usually has more than one theme, and the plot, characters and setting all help develop them.",
      "We learn about characters in several ways: what they say, what they do, what others say about them, and, in some novels, their thoughts. In the extract from 'The Long Road Home', Nyambura's mother does not hug her daughter but takes the suitcase and says, 'You are thin.' Her actions and few words reveal a reserved, practical woman whose love is shown through care, not speech.",
      "Setting is the time and place of the story and it often creates mood. The dusty road, the dusk and the brown maize in the extract suggest hardship and sadness. Point of view is who tells the story. Here a third-person narrator stays close to Nyambura's feelings, so we understand her shame even though she says nothing.",
      "Style is how the writer uses language. The simile 'dust clung to her uniform like a reproach' links the physical dust with guilt. Short, plain sentences and understatement create a quiet, painful mood. When you write about a novel, give a point, support it with a short quotation or event, and explain how it develops a theme. Avoid retelling the plot.",
    ],
    keyFacts: [
      {
        title: "Theme",
        statement:
          "The central idea the novel explores, such as shame, poverty or love.",
      },
      {
        title: "Character",
        statement: "Revealed by speech, actions, thoughts and what others say.",
      },
      {
        title: "Setting and mood",
        statement: "Time, place and atmosphere that support the themes.",
      },
      {
        title: "Style",
        statement:
          "The writer's use of language, such as simile, irony and sentence length.",
      },
    ],
    workedExample: {
      problem:
        "What does the mother's action of taking the suitcase reveal about her?",
      diagram: novelExcerpt,
      steps: [
        "Notice that she does not embrace Nyambura.",
        "She takes the suitcase and weighs it as if measuring the fees: a practical gesture.",
        "Her remark 'You are thin' shows concern without open emotion.",
      ],
      answer:
        "She is reserved and practical; she shows love through care and concern rather than words or hugs.",
    },
    commonMistakes: [
      "Retelling the whole plot instead of answering the question",
      "Describing a character with one word, such as 'kind', and no evidence",
      "Confusing the theme (an idea) with the topic (for example 'school fees')",
    ],
    realLifeLink:
      "Novels help you understand people and problems in your own society, from the effects of poverty to the pressures of growing up. Writing about them builds your argument and essay skills.",
    diagrams: [
      novelTable,
      img(
        LANG_IMG.library,
        "A school library with shelves of books",
        "Reading a novel is a conversation with the writer.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence",
      statement:
        "Every point about a novel needs a short quotation or a specific event.",
    },
    {
      kind: "definition",
      title: "Theme",
      statement:
        "A theme is a central idea that runs through a work of literature.",
    },
  ],
  questions: [
    mc(
      "eng10-novel-1",
      "foundation",
      "What is a theme in a novel?",
      [
        "The title of a chapter",
        "A central idea the writer explores",
        "The name of the main character",
        "The last sentence",
      ],
      1,
      "A theme is a central idea such as poverty, love or shame.",
    ),
    mc(
      "eng10-novel-2",
      "foundation",
      "Which is NOT a way in which we learn about a character?",
      [
        "What the character says",
        "What the character does",
        "The number of pages in the novel",
        "What others say about the character",
      ],
      2,
      "The number of pages tells us nothing about a character.",
    ),
    mc(
      "eng10-novel-3",
      "standard",
      "Read the extract. What mood do the dusk, the dusty road and the brown maize create?",
      [
        "Joy and celebration",
        "Hardship and sadness",
        "Danger and excitement",
        "Humour and surprise",
      ],
      1,
      "Dust, dusk and withered maize suggest poverty and a sad mood.",
      novelExcerpt,
    ),
    mc(
      "eng10-novel-4",
      "standard",
      "Read the extract. Which theme is most clearly suggested?",
      [
        "Shame and unspoken love in a family under financial pressure",
        "Victory in a sports contest",
        "The danger of travel by bus",
        "Friendship between neighbours",
      ],
      0,
      "Nyambura's shame, the silence and the mother's quiet gestures show unspoken love under financial strain.",
      novelExcerpt,
    ),
    tx(
      "eng10-novel-5",
      "standard",
      "Read the extract. Name the figure of speech in 'the dust of the long road clung to her school uniform like a reproach'.",
      ["simile", "a simile"],
      "simile",
      "The comparison uses the word 'like', so it is a simile.",
      novelExcerpt,
    ),
    mc(
      "eng10-novel-6",
      "advanced",
      "Which statement is the best comment on the mother's character, using evidence from the extract?",
      [
        "She is cruel because she does not hug her daughter.",
        "She is practical and reserved: she takes the suitcase and says 'You are thin', and she lights the lamp instead of speaking.",
        "She is happy because Nyambura has come home with fees.",
        "She is angry and shouts at Nyambura.",
      ],
      1,
      "The best comment uses her actions and words as evidence of reserved, caring behaviour.",
      novelTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const reading10: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "intensive-reading",
      title: "Intensive reading",
      description:
        "Critical reading of purpose, tone and bias; summary writing in KCSE style.",
      concepts: [critical, summary],
    },
    {
      slug: "literary-appreciation",
      title: "Literary appreciation",
      description:
        "Analysing poetry; studying themes, style and character in a novel.",
      concepts: [poetry, novel],
    },
  ],
};
