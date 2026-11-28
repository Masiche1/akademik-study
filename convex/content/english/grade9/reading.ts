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

/* KICD Grade 9 English, strand: Reading.
 * Sub-strands: critical reading; poetry and drama. */

/* ------------------------------------------------------------------ */
/* 1. Fact, opinion and the writer's attitude                         */
/* ------------------------------------------------------------------ */

const phoneArticle = (hide: boolean) =>
  passage(
    "prose",
    [
      "In 2024, a survey of 500 pupils in Nakuru County found that 320 of them had used a smartphone for homework.",
      "Smartphones are clearly the best invention of the century, and every pupil should own one.",
      hide
        ? "Some teachers say that phones [distract] pupils during lessons. In my view, this fear is exaggerated."
        : "Some teachers say that phones distract pupils during lessons. In my view, this fear is exaggerated.",
      "A phone is a useful tool when it is used wisely: it can show a map, a dictionary or a science video in seconds.",
      "Sadly, a few careless pupils waste hours on silly games, and that is shameful.",
    ],
    { title: "Phones and Learning", source: "A magazine article" },
  );

const factOpinionTable = (missing: boolean) =>
  table(
    ["Statement", "Fact or opinion?", "Reason"],
    [
      [
        "320 of 500 pupils used a smartphone for homework",
        "Fact",
        "It can be checked in the survey",
      ],
      [
        "Smartphones are the best invention of the century",
        "Opinion",
        "'Best' is a personal judgment",
      ],
      [
        "A phone can show a map in seconds",
        missing ? "?" : "Fact",
        "It can be tested and proved",
      ],
      [
        "Wasting hours on games is shameful",
        "Opinion",
        "'Shameful' shows the writer's feeling",
      ],
    ],
    "Fact or opinion",
  );

const attitudeFlow = (missing: boolean) =>
  flow(
    "Finding the writer's attitude",
    [
      [
        "Read the whole text",
        "Read to understand the topic and the writer's main point.",
        "eye",
      ],
      [
        "Circle loaded words",
        "Notice words that show feeling, such as 'shameful', 'clearly' and 'silly'.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Decide the tone",
            "Ask whether the loaded words are positive, negative or neutral.",
            "ear",
          ],
      [
        "Name the attitude",
        "State the attitude in one word, such as supportive, critical or neutral, and give evidence.",
        "check",
      ],
    ],
    { caption: "The writer's choice of words reveals the attitude." },
  );

const factOpinion = makeConcept({
  slug: "e9-fact-opinion-attitude",
  title: "Fact, opinion and the writer's attitude",
  summary:
    "Tell facts from opinions in a text and work out the writer's attitude and purpose from the words chosen.",
  lesson: {
    objectives: [
      "Distinguish between fact and opinion in a passage",
      "Identify words that show the writer's feelings",
      "State the writer's attitude and support it with evidence",
    ],
    explanation: [
      "A fact is a statement that can be checked and proved true. 'Nairobi is the capital city of Kenya' is a fact, because we can look it up. Facts often include numbers, dates, names and places, and they may come from surveys, records or science. An opinion is what someone thinks or feels. It cannot be proved either true or false, because different people may disagree. 'Nairobi is the most beautiful city' is an opinion.",
      "Writers often signal opinions with certain words. Judgment words like 'best', 'worst', 'beautiful', 'boring' and 'silly' show personal views. Phrases like 'in my view', 'I believe', 'it seems' and 'clearly' also signal opinions. Words like 'should' and 'ought to' show what the writer thinks is right. A single sentence can mix a fact and an opinion, so we have to separate them: 'The 2024 survey, which was well done, proves phones are good.' The survey is fact, 'well done' is opinion.",
      "The writer's attitude is how the writer feels about the topic. It may be positive (admiring, supportive, hopeful), negative (critical, angry, disapproving) or neutral (objective, balanced). We find the attitude by looking at the writer's choice of words, called diction, and the tone. In 'Phones and Learning', the writer uses 'clearly the best' and 'exaggerated' for supporters and 'silly' and 'shameful' for misusers, so the writer is strongly in favour of phones.",
      "The writer's purpose is why the text was written: to inform, to persuade, to entertain or to advise. A text that is full of facts and neutral words informs. A text with strong opinion words, rhetorical questions and instructions persuades. Good readers always give evidence, quoting a word or phrase to support their answer.",
    ],
    keyFacts: [
      {
        title: "Fact",
        statement: "A statement that can be checked and proved true.",
      },
      {
        title: "Opinion",
        statement: "A personal belief or feeling that cannot be proved.",
      },
      {
        title: "Attitude",
        statement:
          "How the writer feels about the topic, shown in word choice and tone.",
      },
      {
        title: "Evidence",
        statement: "A quoted word or phrase that supports your answer.",
      },
    ],
    workedExample: {
      problem:
        "Is this sentence a fact or an opinion: 'Smartphones are clearly the best invention of the century'?",
      diagram: factOpinionTable(false),
      steps: [
        "Ask: can it be checked and proved? 'Best' depends on the person's view.",
        "Notice the signal words 'clearly' and 'best'.",
      ],
      answer: "An opinion, because 'best' is a personal judgment.",
    },
    commonMistakes: [
      "Thinking that a statement is a fact because it sounds confident",
      "Forgetting that one sentence can contain both a fact and an opinion",
      "Giving the attitude without quoting evidence from the text",
    ],
    realLifeLink:
      "Advertisements, social media posts and newspaper columns often mix facts with opinions, so we must read critically.",
    diagrams: [
      phoneArticle(false),
      factOpinionTable(false),
      attitudeFlow(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Fact and opinion",
      statement:
        "A fact can be proved; an opinion is a personal view that cannot be proved.",
    },
  ],
  questions: [
    vq({
      key: "eng9-fact-1",
      difficulty: "foundation",
      prompt: "Which of these is a fact?",
      answer: mcq(
        [
          "Kenya has 47 counties.",
          "Ugali is the tastiest food.",
          "Mombasa is the nicest town.",
          "Football is better than netball.",
        ],
        0,
      ),
      finalAnswer: "Kenya has 47 counties.",
      steps: [
        s(
          "The number of counties can be checked",
          "The other statements are personal judgments.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-fact-2",
      difficulty: "foundation",
      prompt: "Which word signals an opinion?",
      answer: mcq(["Beautiful", "Thursday", "Fifty", "Kisumu"], 0),
      finalAnswer: "Beautiful",
      steps: [
        s(
          "'Beautiful' is a judgment word",
          "Different people may disagree about what is beautiful.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-fact-3",
      difficulty: "standard",
      prompt: "Read the article. Which sentence is a fact?",
      diagram: phoneArticle(false),
      answer: mcq(
        [
          "Smartphones are clearly the best invention of the century.",
          "In 2024, a survey of 500 pupils in Nakuru County found that 320 of them had used a smartphone for homework.",
          "This fear is exaggerated.",
          "Wasting hours on games is shameful.",
        ],
        1,
      ),
      finalAnswer:
        "In 2024, a survey of 500 pupils in Nakuru County found that 320 of them had used a smartphone for homework.",
      steps: [
        s(
          "It gives a date, a place and numbers from a survey",
          "These details can be checked.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-fact-4",
      difficulty: "standard",
      prompt:
        "Complete the table. Is 'A phone can show a map in seconds' a fact or an opinion?",
      diagram: factOpinionTable(true),
      answer: text(["fact", "a fact", "it is a fact"]),
      finalAnswer: "Fact",
      steps: [
        s(
          "It can be tested and proved",
          "We can try it on a phone and see.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-fact-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to find a writer's attitude. What is the missing step?",
      diagram: attitudeFlow(true),
      answer: mcq(
        [
          "Decide the tone",
          "Stop reading",
          "Count the lines",
          "Copy the title",
        ],
        0,
      ),
      finalAnswer: "Decide the tone",
      steps: [
        s(
          "After finding loaded words, judge whether they are positive or negative",
          "This leads to naming the attitude.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-fact-6",
      difficulty: "advanced",
      prompt:
        "Read the article. What is the writer's attitude to smartphones, and which phrase is the best evidence?",
      diagram: phoneArticle(true),
      answer: mcq(
        [
          "Supportive; 'clearly the best invention of the century'",
          "Hostile; 'a survey of 500 pupils'",
          "Neutral; 'shows a map in seconds'",
          "Bored; 'Phones and Learning'",
        ],
        0,
      ),
      finalAnswer: "Supportive; 'clearly the best invention of the century'",
      steps: [
        s(
          "The writer praises phones and calls the teachers' fear exaggerated",
          "So the attitude is supportive.",
          "M1",
        ),
        s(
          "Choose the strongest quotation",
          "'Clearly the best invention of the century' shows high praise.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Interpreting visuals: charts, tables and posters                */
/* ------------------------------------------------------------------ */

const rainfallTable = (missing: boolean) =>
  table(
    ["Month", "Rainfall in Kitale (mm)", "Rainfall in Garissa (mm)"],
    [
      ["March", "95", "30"],
      ["April", "130", "70"],
      ["May", "120", missing ? "?" : "40"],
      ["June", "80", "5"],
    ],
    "Monthly rainfall, March to June",
  );

const healthPoster = (hide: boolean) =>
  passage(
    "notice",
    [
      "FREE MEDICAL CAMP",
      "Mwalimu Primary School Grounds, Taveta",
      "Saturday, 14th June, 8:00 a.m. to 3:00 p.m.",
      "Free check-ups, eye tests and immunisation for children under five.",
      hide
        ? "Bring your clinic [card]. Everyone is welcome."
        : "Bring your clinic card. Everyone is welcome.",
      "For more information call 0700 000 000.",
    ],
    { title: "Poster", source: "Ministry of Health, Taita Taveta County" },
  );

const visualsTable = table(
  ["Visual", "What to look at first", "What it shows"],
  [
    ["Table", "Title, headings and units", "Exact figures in rows and columns"],
    ["Bar chart", "Title, axes and heights of bars", "Comparison of amounts"],
    [
      "Poster",
      "Heading, date, place and contact",
      "A message or event for the public",
    ],
    ["Map", "Key, scale and compass", "Places and distances"],
  ],
  "Kinds of visuals",
);

const readVisualFlow = (missing: boolean) =>
  flow(
    "Reading a table or chart",
    [
      ["Read the title", "The title tells what the data is about.", "eye"],
      [
        "Check the headings and units",
        "Look at column headings and units such as millimetres (mm) or KSh.",
        "ruler",
      ],
      missing
        ? ["?"]
        : [
            "Locate the figures you need",
            "Match the right row and column to find the answer.",
            "search",
          ],
      [
        "Compare and conclude",
        "Say which is highest, lowest or how much they differ, and explain what this means.",
        "scale",
      ],
    ],
    { caption: "Always read the title and headings before the numbers." },
  );

const visuals = makeConcept({
  slug: "e9-interpreting-visuals",
  title: "Interpreting visuals: charts, tables and posters",
  summary:
    "Read tables, charts and posters carefully to find information, compare values and draw conclusions.",
  lesson: {
    objectives: [
      "Locate information in a table or poster",
      "Compare figures in a data table and explain trends",
      "Say what a poster is trying to communicate and to whom",
    ],
    explanation: [
      "Visuals are pictures, tables, charts, graphs, maps and posters that present information. They help writers say a lot in a small space. To read a visual well, first read the title and the headings. These tell you what the information is about and what the units are, such as millimetres of rainfall or kilometres.",
      "A data table arranges figures in rows and columns. To find a value, follow the row across and the column down until they meet. In the rainfall table, the rainfall in Kitale in April is found where the row 'April' meets the column 'Kitale', which is 130 mm. To compare, we look for the highest and the lowest values. Kitale gets more rain than Garissa in every month shown, and April is the wettest month in both places.",
      "To describe a trend, we say whether the values rise, fall or stay the same over time. In Garissa, the rainfall rose from 30 mm in March to 70 mm in April, then fell to 5 mm in June. We can also calculate differences: in June, Kitale had 80 − 5 = 75 mm more rain than Garissa. A good conclusion links numbers to meaning, such as 'Garissa is drier than Kitale'.",
      "A poster is a visual notice that carries a message to the public. It usually has a bold heading, important details (what, where, when, who), a short message and contact information. It may use large letters, colour or pictures to attract attention. To interpret a poster, ask: What is its purpose? Who is the audience? What must the reader do? On the medical camp poster, the purpose is to invite people to free health services, and parents with small children are a key audience.",
    ],
    keyFacts: [
      {
        title: "First step",
        statement:
          "Read the title, headings and units before looking at the numbers.",
      },
      {
        title: "Table reading",
        statement: "Match the row and the column to find a value.",
      },
      {
        title: "Trend",
        statement: "The way values rise, fall or stay the same over time.",
      },
      {
        title: "Poster",
        statement:
          "A public notice with a heading, key details and a clear message.",
      },
    ],
    workedExample: {
      problem:
        "Use the rainfall table. How much more rain did Kitale receive than Garissa in April?",
      diagram: rainfallTable(false),
      steps: [
        "Find April: Kitale 130 mm and Garissa 70 mm.",
        "Subtract: 130 − 70 = 60.",
      ],
      answer: "60 mm more.",
    },
    commonMistakes: [
      "Reading the wrong row or column in a table",
      "Ignoring the units in the headings",
      "Stating a figure without explaining what it shows",
    ],
    realLifeLink:
      "Weather reports, school timetables, bus fare charts and health posters all depend on reading visuals correctly.",
    diagrams: [
      rainfallTable(false),
      healthPoster(false),
      visualsTable,
      img(
        LANG_IMG.market,
        "A busy Kenyan market with many stalls",
        "Notices and price lists are common visuals in a market.",
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Reading visuals",
      statement:
        "Read the title, headings and units first, then locate and compare the figures.",
    },
  ],
  questions: [
    vq({
      key: "eng9-vis-1",
      difficulty: "foundation",
      prompt: "What should you read first when you see a table?",
      answer: mcq(
        [
          "The title and headings",
          "The last row only",
          "The biggest number",
          "Nothing, just guess",
        ],
        0,
      ),
      finalAnswer: "The title and headings",
      steps: [
        s(
          "They show what the data means and the units",
          "Without them the numbers are meaningless.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-vis-2",
      difficulty: "foundation",
      prompt: "Read the poster. On which day is the medical camp?",
      diagram: healthPoster(false),
      answer: mcq(["Saturday", "Monday", "Wednesday", "Sunday"], 0),
      finalAnswer: "Saturday",
      steps: [
        s(
          "The date line says Saturday, 14th June",
          "The day is stated in the third line.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-vis-3",
      difficulty: "standard",
      prompt:
        "Use the table. How much rain fell in Kitale in May? Write the number of millimetres.",
      diagram: rainfallTable(false),
      answer: text(["120", "120mm", "120 mm"]),
      finalAnswer: "120 mm",
      steps: [
        s("Row 'May' meets column 'Kitale'", "The cell shows 120.", "B1"),
      ],
    }),
    vq({
      key: "eng9-vis-4",
      difficulty: "standard",
      prompt:
        "Use the table, where Garissa's May value is hidden. Which statement about Garissa is true?",
      diagram: rainfallTable(true),
      answer: mcq(
        [
          "It is wettest in June",
          "It receives less rain than Kitale in every month shown",
          "It receives more rain than Kitale in April",
          "It had no rain in March",
        ],
        1,
      ),
      finalAnswer: "It receives less rain than Kitale in every month shown",
      steps: [
        s(
          "Compare each month: 30 < 95, 70 < 130 and 5 < 80",
          "Garissa is lower in March, April and June, and its May figure (40 mm) is also below Kitale's 120 mm.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-vis-5",
      difficulty: "standard",
      prompt: "Read the poster. Who is the free immunisation meant for?",
      diagram: healthPoster(true),
      answer: mcq(
        [
          "Children under five",
          "Teachers only",
          "Adults over sixty",
          "Pupils in Grade 9",
        ],
        0,
      ),
      finalAnswer: "Children under five",
      steps: [
        s(
          "The fourth line gives the target group",
          "It says 'immunisation for children under five'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-vis-6",
      difficulty: "advanced",
      prompt:
        "Use the table. In which month was the difference between the Kitale and Garissa rainfall the greatest, and what was it?",
      diagram: rainfallTable(false),
      answer: mcq(
        ["March, 65 mm", "April, 60 mm", "May, 80 mm", "June, 75 mm"],
        2,
      ),
      finalAnswer: "May, 80 mm",
      steps: [
        s(
          "Find each difference",
          "March 95 − 30 = 65, April 130 − 70 = 60, May 120 − 40 = 80, June 80 − 5 = 75.",
          "M1",
        ),
        s(
          "Choose the greatest",
          "The greatest difference is 80 mm in May.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Poetry: persona, tone and point of view                         */
/* ------------------------------------------------------------------ */

const grandmotherPoem = (hide: boolean) =>
  passage(
    "poem",
    [
      "My hands are old maps, the rivers all blue,",
      "Each line is a journey I walked for you.",
      "I rose before cockcrow to carry the load,",
      "and now I sit still by the dusty road.",
      "",
      "Do not pity me, child, with that pitiful stare;",
      "I planted the maize that you eat everywhere.",
      hide
        ? "The fields have grown [quiet], my back has grown bent,"
        : "The fields have grown quiet, my back has grown bent,",
      "but nothing I gave you was ever spent.",
    ],
    { title: "Old Hands", source: "An original poem" },
  );

const poemFeaturesTable = (missing: boolean) =>
  table(
    ["Feature", "Meaning", "In 'Old Hands'"],
    [
      ["Persona", "The voice that speaks in the poem", "An elderly woman"],
      [
        "Tone",
        "The mood or attitude of the voice",
        missing ? "?" : "Proud and dignified",
      ],
      [
        "Point of view",
        "The position from which the poem speaks (first or third person)",
        "First person ('my hands')",
      ],
      ["Theme", "The central message", "Dignity and sacrifice of the old"],
    ],
    "Understanding a poem",
  );

const poemDecision = (missing: boolean) =>
  net(
    "Finding the point of view of a poem",
    [
      ["start", "Read the poem", 0.5, 0, "eye"],
      ["ask", "Does the voice use I, me, my?", 0.5, 0.35, "search", "decision"],
      [
        "first",
        missing ? "?" : "First person (persona is speaking)",
        0.2,
        1,
        "human",
        "result",
      ],
      [
        "third",
        "Third person (an outside voice describes)",
        0.8,
        1,
        "people",
        "result",
      ],
    ],
    [
      ["start", "ask"],
      ["ask", "first", "Yes"],
      ["ask", "third", "No: he, she, they"],
    ],
    [
      [
        "Read the poem",
        "Read the poem carefully and listen to the voice.",
        "eye",
      ],
      [
        "Look at the pronouns",
        "Words like I, me, my and we show a first-person speaker (the persona).",
        "search",
      ],
      [
        "Name the point of view",
        "First person if the persona speaks about themselves; third person if someone else is described.",
        "check",
      ],
    ],
    { aspect: 0.8, caption: "Pronouns give away the point of view." },
  );

const poetryPersona = makeConcept({
  slug: "e9-poetry-persona-tone",
  title: "Poetry: persona, tone and point of view",
  summary:
    "Identify who is speaking in a poem, how they feel and from what point of view, using evidence from the lines.",
  lesson: {
    objectives: [
      "Identify the persona in a poem",
      "Describe the tone and mood using words from the poem",
      "Decide the point of view of a poem",
    ],
    explanation: [
      "A poem is spoken by a voice called the persona or the speaker. The persona is not always the poet. In 'Old Hands', the persona is an elderly woman who speaks to a child. To find the persona, ask who is speaking, who is being spoken to, and what situation they are in. Clues come from the pronouns, the images and the situation described.",
      "Tone is the attitude or feeling of the persona toward the subject. It can be proud, sad, angry, joyful, humorous, bitter or hopeful. Tone is shown by diction (word choice), images and sentence types. In 'Old Hands', the lines 'Do not pity me' and 'I planted the maize that you eat everywhere' show a proud and dignified tone. Mood is the feeling that the poem creates in the reader, which may be different from the tone.",
      "Point of view is the position from which the poem is told. In first-person point of view, the persona uses I, me, my and we. In third person, an outside voice talks about he, she or they. Poems may also address 'you', in the second person. The point of view affects how close the reader feels to the speaker. First person makes the feelings personal and direct.",
      "To interpret a poem, we link the persona, tone and point of view with the poem's theme, the central message. We support every answer with a quotation. For example: the theme of 'Old Hands' is the dignity and sacrifice of the old, shown by 'nothing I gave you was ever spent'. We also notice poetic devices such as metaphor ('My hands are old maps') and rhyme (blue/you, load/road), and explain what they add.",
    ],
    keyFacts: [
      {
        title: "Persona",
        statement: "The voice that speaks in the poem; not always the poet.",
      },
      {
        title: "Tone",
        statement: "The speaker's attitude, shown by word choice.",
      },
      {
        title: "Point of view",
        statement:
          "First person uses I, me, my; third person uses he, she, they.",
      },
      {
        title: "Evidence",
        statement: "Support each answer with a quotation from the poem.",
      },
    ],
    workedExample: {
      problem: "What is the tone of 'Old Hands'? Give evidence.",
      diagram: grandmotherPoem(false),
      steps: [
        "Read the lines where the persona speaks about herself: 'Do not pity me' and 'I planted the maize'.",
        "She refuses pity and states her achievement with pride.",
      ],
      answer: "Proud and dignified, shown by 'Do not pity me, child'.",
    },
    commonMistakes: [
      "Assuming the persona is always the poet",
      "Mixing up tone (the speaker's attitude) with mood (the reader's feeling)",
      "Naming a tone without quoting any evidence",
    ],
    realLifeLink:
      "Songs and spoken-word performances all have a speaker with a tone and a point of view.",
    diagrams: [
      grandmotherPoem(false),
      poemFeaturesTable(false),
      poemDecision(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Persona",
      statement: "The persona is the voice that speaks in a poem.",
    },
    {
      kind: "convention",
      title: "Point of view",
      statement:
        "I, me and my show first person; he, she and they show third person.",
    },
  ],
  questions: [
    vq({
      key: "eng9-persona-1",
      difficulty: "foundation",
      prompt: "Who is the persona in the poem 'Old Hands'?",
      diagram: grandmotherPoem(false),
      answer: mcq(
        ["An elderly woman", "A young child", "A farmer's cow", "A teacher"],
        0,
      ),
      finalAnswer: "An elderly woman",
      steps: [
        s(
          "The voice speaks of old hands and a bent back",
          "She speaks to a child, so she is an elderly woman.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-persona-2",
      difficulty: "foundation",
      prompt: "What is 'tone' in a poem?",
      answer: mcq(
        [
          "The number of lines",
          "The speaker's attitude or feeling",
          "The poem's title",
          "The rhyme at the end of lines",
        ],
        1,
      ),
      finalAnswer: "The speaker's attitude or feeling",
      steps: [
        s(
          "Tone is attitude",
          "It is shown by the speaker's word choice.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-persona-3",
      difficulty: "standard",
      prompt: "Complete the table. What is the tone of 'Old Hands'?",
      diagram: poemFeaturesTable(true),
      answer: mcq(
        ["Proud and dignified", "Fearful", "Playful", "Angry and bitter"],
        0,
      ),
      finalAnswer: "Proud and dignified",
      steps: [
        s(
          "She refuses pity and points to her work",
          "'Do not pity me' shows dignity and pride.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-persona-4",
      difficulty: "standard",
      prompt: "Which point of view is used in 'Old Hands'?",
      diagram: poemDecision(false),
      answer: mcq(
        ["First person", "Second person only", "Third person", "None"],
        0,
      ),
      finalAnswer: "First person",
      steps: [
        s(
          "The persona says 'my hands', 'I rose' and 'I planted'",
          "These pronouns show a first-person speaker.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-persona-5",
      difficulty: "standard",
      prompt:
        "'My hands are old maps, the rivers all blue.' What device is this?",
      diagram: grandmotherPoem(true),
      answer: mcq(["Metaphor", "Simile", "Onomatopoeia", "Alliteration"], 0),
      finalAnswer: "Metaphor",
      steps: [
        s(
          "Hands are said to be maps without using 'like' or 'as'",
          "A direct comparison is a metaphor; the blue lines are the veins.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-persona-6",
      difficulty: "advanced",
      prompt: "Which statement best gives the theme of 'Old Hands'?",
      diagram: grandmotherPoem(false),
      answer: mcq(
        [
          "Old people should stop working",
          "Children do not like maize",
          "The old deserve respect for the sacrifices they made for others",
          "Roads are dusty in the dry season",
        ],
        2,
      ),
      finalAnswer:
        "The old deserve respect for the sacrifices they made for others",
      steps: [
        s(
          "The persona lists her hard work: she rose early, carried loads and planted maize",
          "These are sacrifices she made for the child.",
          "M1",
        ),
        s(
          "She asks not to be pitied but valued",
          "So the theme is respect for the old.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Reading a play                                                  */
/* ------------------------------------------------------------------ */

const playExtract = (hide: boolean) =>
  passage(
    "dialogue",
    [
      "SETTING: A village market, late afternoon. Stalls are being packed up.",
      "Wanjiku: (counting coins, worried) KSh 340. It was KSh 500 this morning.",
      "Otieno: (laughing, leaning on his stall) Aren't you going to say hello, Wanjiku?",
      hide
        ? "Wanjiku: (sharply, without looking up) Someone [stole] from my till, Otieno. I do not feel like greeting anybody."
        : "Wanjiku: (sharply, without looking up) Someone stole from my till, Otieno. I do not feel like greeting anybody.",
      "Otieno: (suddenly serious, putting down his tomatoes) Stole? Who would do that in a market where everyone is family?",
      "Wanjiku: (looking at him slowly) That is what I am asking myself.",
      "(A long silence. Otieno shifts his feet and looks away.)",
    ],
    {
      title: "The Missing Coins, Act 1, Scene 2",
      source: "An original play extract",
    },
  );

const dramaTable = (missing: boolean) =>
  table(
    ["Term", "Meaning", "Example from the extract"],
    [
      ["Character", "A person in the play", "Wanjiku, the trader"],
      [
        "Stage direction",
        "An instruction for how to act or what the scene looks like",
        missing ? "?" : "(counting coins, worried)",
      ],
      [
        "Dialogue",
        "The words spoken by characters",
        "'Someone stole from my till.'",
      ],
      [
        "Setting",
        "Time and place of the action",
        "A village market, late afternoon",
      ],
      ["Theme", "The central message", "Trust and suspicion"],
    ],
    "Terms in drama",
  );

const plotFlow = (missing: boolean) =>
  flow(
    "The plot of a play",
    [
      ["Exposition", "The characters and setting are introduced.", "house"],
      [
        "Rising action",
        "Problems and conflicts grow, such as the missing coins.",
        "warning",
      ],
      missing
        ? ["?"]
        : [
            "Climax",
            "The turning point and the moment of greatest tension.",
            "zap",
          ],
      ["Falling action", "The results of the climax unfold.", "timer"],
      [
        "Resolution",
        "The conflict ends and the message becomes clear.",
        "check",
      ],
    ],
    { caption: "Most plays follow this shape." },
  );

const playReading = makeConcept({
  slug: "e9-reading-a-play",
  title: "Reading a play: characters, stage directions and themes",
  summary:
    "Read a play extract and explain what the stage directions, dialogue and actions tell us about characters and themes.",
  lesson: {
    objectives: [
      "Use stage directions to understand characters and action",
      "Describe characters from what they say and do",
      "Identify the conflict and theme in a play extract",
    ],
    explanation: [
      "A play, or drama, is written to be acted on a stage. It is mostly made of dialogue, the words that characters speak. Each speaker's name appears before the words. A play is divided into acts and scenes. The setting, which is the place and time, is usually given at the start of a scene. Plays use few narrative explanations, so readers must learn about the characters from their words and actions.",
      "Stage directions are the instructions written in brackets or italics. They tell the actors how to speak, what to do, where to move and how the stage looks. In our extract, '(counting coins, worried)' shows Wanjiku's mood and '(Otieno shifts his feet and looks away)' hints that he may be hiding something. Stage directions often reveal feelings that the dialogue does not say aloud.",
      "We understand a character from five clues: what they say, what they do, how they say it, what others say about them, and how they react in conflict. Wanjiku is careful with money, direct and suspicious. Otieno first laughs but turns serious and avoids her eyes, which makes the reader suspect him. The conflict is the struggle between characters or ideas; here it is Wanjiku's suspicion against Otieno's evasive manner.",
      "A theme is the central message of the play. It is not just the topic. The topic is theft, but the theme might be that suspicion can damage trust among neighbours, or that honesty matters. To state the theme, we look at the conflict, how it ends and what the characters learn. We always support our points with a quotation or a stage direction.",
    ],
    keyFacts: [
      { title: "Dialogue", statement: "The words spoken by the characters." },
      {
        title: "Stage directions",
        statement:
          "Instructions in brackets telling how to act, move or speak.",
      },
      {
        title: "Conflict",
        statement:
          "The struggle between characters or ideas that drives the plot.",
      },
      {
        title: "Theme",
        statement: "The central message, such as trust or honesty.",
      },
    ],
    workedExample: {
      problem:
        "What does the stage direction '(A long silence. Otieno shifts his feet and looks away.)' suggest about Otieno?",
      diagram: playExtract(false),
      steps: [
        "Notice his actions: shifting his feet and looking away.",
        "People often behave this way when they feel guilty or uncomfortable.",
      ],
      answer: "It suggests that Otieno feels uneasy or guilty.",
    },
    commonMistakes: [
      "Reading stage directions aloud as if they were the characters' words",
      "Confusing the topic of a play with its theme",
      "Judging a character only by what they say and not by what they do",
    ],
    realLifeLink:
      "School drama festivals use scripts with the same features: dialogue, stage directions, conflict and theme.",
    diagrams: [playExtract(false), dramaTable(false), plotFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Stage directions",
      statement:
        "Stage directions are written in brackets and are not spoken aloud.",
    },
    {
      kind: "definition",
      title: "Theme",
      statement: "The theme is the central message of a literary work.",
    },
  ],
  questions: [
    vq({
      key: "eng9-play-1",
      difficulty: "foundation",
      prompt: "What are stage directions?",
      answer: mcq(
        [
          "The words that characters speak",
          "Instructions for how to act and move, usually in brackets",
          "The name of the playwright",
          "The audience's applause",
        ],
        1,
      ),
      finalAnswer: "Instructions for how to act and move, usually in brackets",
      steps: [
        s(
          "They guide the actors",
          "They are written in brackets and are not spoken.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-play-2",
      difficulty: "foundation",
      prompt: "Read the extract. Where is the scene set?",
      diagram: playExtract(false),
      answer: mcq(
        [
          "A village market",
          "A school classroom",
          "A hospital",
          "A railway station",
        ],
        0,
      ),
      finalAnswer: "A village market",
      steps: [
        s(
          "The setting line names the place",
          "It says 'A village market, late afternoon'.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-play-3",
      difficulty: "standard",
      prompt:
        "Complete the table. Which of these is a stage direction from the extract?",
      diagram: dramaTable(true),
      answer: mcq(
        ["(counting coins, worried)", "Wanjiku:", "KSh 340", "Act 1"],
        0,
      ),
      finalAnswer: "(counting coins, worried)",
      steps: [
        s(
          "Stage directions are in brackets and describe actions",
          "'Counting coins, worried' tells the actor how to behave.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-play-4",
      difficulty: "standard",
      prompt:
        "Read the extract. How does Wanjiku feel at the start of the scene?",
      diagram: playExtract(false),
      answer: mcq(["Worried and upset", "Excited", "Sleepy", "Proud"], 0),
      finalAnswer: "Worried and upset",
      steps: [
        s(
          "The stage direction says 'worried' and she says 'I do not feel like greeting anybody'",
          "She has lost KSh 160.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-play-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows the plot of a play. What is the missing stage?",
      diagram: plotFlow(true),
      answer: mcq(
        ["Climax", "Title", "Epilogue of the audience", "Applause"],
        0,
      ),
      finalAnswer: "Climax",
      steps: [
        s(
          "It follows the rising action",
          "The climax is the turning point of greatest tension.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-play-6",
      difficulty: "advanced",
      prompt:
        "Read the extract. What does the stage direction '(Otieno shifts his feet and looks away.)' make the audience think, and which theme does the extract suggest?",
      diagram: playExtract(true),
      answer: mcq(
        [
          "Otieno is bored; the theme is wealth",
          "Otieno may be guilty; the theme is trust and suspicion among neighbours",
          "Otieno is proud; the theme is friendship",
          "Otieno is cold; the theme is weather",
        ],
        1,
      ),
      finalAnswer:
        "Otieno may be guilty; the theme is trust and suspicion among neighbours",
      steps: [
        s(
          "Shifting feet and looking away show discomfort",
          "Together with his change from laughter to seriousness, this suggests guilt.",
          "M1",
        ),
        s(
          "The conflict is about suspected theft in a community that calls itself family",
          "So the theme is trust and suspicion.",
          "A1",
        ),
      ],
    }),
  ],
});

export const reading9: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "critical-reading",
      title: "Critical reading",
      description:
        "Separating fact from opinion, finding the writer's attitude and reading visuals such as tables and posters.",
      concepts: [factOpinion, visuals],
    },
    {
      slug: "poetry-and-drama",
      title: "Poetry and drama",
      description:
        "Persona, tone and point of view in poems, and characters, stage directions and themes in plays.",
      concepts: [poetryPersona, playReading],
    },
  ],
};
