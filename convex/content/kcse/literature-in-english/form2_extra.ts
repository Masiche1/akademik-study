import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Literature in English — expansion B.
 * Covers: poetry analysis techniques, prose techniques, oral
 * literature genres and comprehension skills. */

const poetryAnalysis = makeConcept({
  slug: "poetry-analysis-techniques",
  title: "Poetry analysis techniques",
  summary:
    "Describe techniques for analysing poems — paraphrasing, identifying themes, tone, imagery and answering essay questions.",
  lesson: {
    objectives: [
      "Paraphrase and summarise poems",
      "Identify theme, tone and imagery",
      "Structure analytical essay answers",
    ],
    explanation: [
      "Step 1 — Read and paraphrase: understand literal meaning first — what happens, who speaks, what's said. Step 2 — Identify poetic devices: imagery (sensory language), metaphor/simile, personification, symbolism, sound devices, structure (stanzas, rhyme, metre). Step 3 — Determine theme and tone: what is the poem about (love, death, nature, injustice)? What is the speaker's attitude (joyful, bitter, nostalgic, angry)? Tone is conveyed through word choice, imagery and rhythm.",
      "Essay structure: introduction (title, poet, brief context, thesis statement on theme/meaning) → body paragraphs (each analysing one aspect — imagery, devices, structure, theme — with quoted evidence) → conclusion (summary of meaning, significance). Use the PEE method: Point (claim about poem), Evidence (quote), Explanation (how evidence supports claim). Always quote briefly and analyse — don't just retell.",
      "Common pitfalls: plot summary instead of analysis (poetry is about meaning not story); ignoring structure (form affects meaning — sonnet vs free verse); missing tone (how the poem feels matters); quoting without analysis (every quote needs explanation). Kenyan poems often explore themes of heritage, identity, nature, colonial legacy — Ngũgĩ, Micere Mugo, Abdilatif Abdalla. Practice with past papers — time management is crucial (10-15 minutes per poem).",
    ],
    keyFacts: [
      {
        title: "PEE method",
        statement: "Point, Evidence, Explanation — essay structure.",
      },
      { title: "Theme", statement: "Central idea/message of the poem." },
      {
        title: "Tone",
        statement: "Speaker's attitude — conveyed through word choice.",
      },
    ],
    workedExample: {
      problem: "How do you analyse a poem for an essay?",
      steps: [
        "Paraphrase literal meaning.",
        "Identify devices, theme, tone.",
        "Write PEE paragraphs with quotes.",
      ],
      answer:
        "Paraphrase → identify devices/theme/tone → write analytical paragraphs with quoted evidence.",
    },
    commonMistakes: [
      "Plot summary instead of analysis",
      "Quoting without explaining",
      "Ignoring tone and structure",
    ],
    realLifeLink:
      "KCSE Literature Paper 2 tests poetry analysis — structured essays with evidence.",
  },
  principles: [
    {
      kind: "principle",
      title: "PEE method",
      statement: "Point-Evidence-Explanation structure for analysis.",
    },
    {
      kind: "definition",
      title: "Tone",
      statement: "Speaker's attitude conveyed through language.",
    },
  ],
  questions: [
    q1(
      "kclit-f2-x1-01",
      "foundation",
      "PEE stands for:",
      mcq(
        [
          "Point, Evidence, Explanation",
          "Poem, Essay, Examination",
          "Plot, Event, Ending",
          "Poetry, English, Essay",
        ],
        0,
      ),
      "Point, Evidence, Explanation",
      ["PEE structures analytical paragraphs.", "Match acronym."],
    ),
    q1(
      "kclit-f2-x1-02",
      "foundation",
      "Tone in poetry refers to:",
      mcq(
        [
          "Rhyme scheme",
          "Speaker's attitude/feeling",
          "Poem length",
          "Stanza count",
        ],
        1,
      ),
      "Speaker's attitude/feeling",
      ["Tone = emotional quality of voice.", "Match term."],
    ),
    q1(
      "kclit-f2-x1-03",
      "standard",
      "State the first step in analysing a poem.",
      text([
        "Paraphrase literal meaning",
        "Write the essay",
        "Count stanzas",
        "Identify rhyme scheme first",
      ]),
      "Paraphrase literal meaning",
      ["Understand what happens before analysing.", "Match step."],
    ),
    q1(
      "kclit-f2-x1-04",
      "standard",
      "A common mistake in poetry essays is:",
      mcq(
        [
          "Using too many quotes",
          "Plot summary instead of analysis",
          "Writing too little",
          "Ignoring the title",
        ],
        1,
      ),
      "Plot summary instead of analysis",
      ["Analysis explores meaning, not story.", "Match mistake."],
    ),
    q1(
      "kclit-f2-x1-05",
      "standard",
      "Theme is:",
      mcq(
        [
          "The rhyme scheme",
          "The central idea/message",
          "The poet's name",
          "The poem's length",
        ],
        1,
      ),
      "The central idea/message",
      ["Theme = what poem is about.", "Match term."],
    ),
  ],
});

const proseTechniques = makeConcept({
  slug: "prose-techniques-analysis",
  title: "Prose techniques analysis",
  summary:
    "Describe techniques for analysing prose — narrative voice, characterisation, setting, plot and theme.",
  lesson: {
    objectives: [
      "Identify narrative voice and point of view",
      "Analyse characterisation techniques",
      "Evaluate setting and plot structure",
    ],
    explanation: [
      "Narrative voice: first person ('I' — intimate, subjective, limited knowledge), third person limited (follows one character's thoughts), third person omniscient (knows all characters' thoughts — god-like), second person ('you' — rare, immersive). Voice affects reliability — first-person narrators may be unreliable (Naipaul, Achebe's 'Things Fall Apart' uses third omniscient).",
      "Characterisation: direct (author tells — 'he was brave') vs indirect (shows through actions, speech, thoughts — 'he charged into the fire'). Techniques: dialogue revealing personality, physical description, internal monologue, relationships with others, contrast (flat vs round characters — flat = one trait, round = complex), static vs dynamic (static = unchanged, dynamic = grows). Protagonist (main character) vs antagonist (opposes). Character development drives plot.",
      "Setting: time (period — colonial, modern), place (physical environment), social context (class, culture). Setting often mirrors themes — stormy weather for conflict, enclosed spaces for claustrophobia. Plot structure: exposition (introduction), rising action (complications), climax (turning point), falling action, denouement (resolution). Subplots add depth. Theme: central message — often about human nature, society, identity. Analyzing these elements reveals how prose works — form and content intertwined.",
    ],
    keyFacts: [
      {
        title: "Point of view",
        statement: "First/third person — affects narrative reliability.",
      },
      {
        title: "Character types",
        statement: "Flat vs round; static vs dynamic.",
      },
      {
        title: "Plot structure",
        statement: "Exposition, rising action, climax, resolution.",
      },
    ],
    workedExample: {
      problem: "How does first-person narration affect a story?",
      steps: [
        "Intimate access to narrator's thoughts.",
        "Limited to what narrator knows/sees.",
      ],
      answer:
        "First person gives intimacy but limits perspective — narrator may be unreliable.",
    },
    commonMistakes: [
      "Confusing flat and static — flat = simple; static = unchanged",
      "Ignoring setting's symbolic role",
    ],
    realLifeLink:
      "Kenyan novels like 'Things Fall Apart' use third-person omniscient to explore pre-colonial Igbo society.",
  },
  principles: [
    {
      kind: "definition",
      title: "Flat character",
      statement: "Character with one dominant trait — often stereotyped.",
    },
    {
      kind: "definition",
      title: "Dynamic character",
      statement: "Character who changes/grows through the story.",
    },
  ],
  questions: [
    q1(
      "kclit-f2-x1-06",
      "foundation",
      "First-person narration uses:",
      mcq(["He/she", "I/me", "You", "They"], 1),
      "I/me",
      ["First person = narrator is 'I'.", "Match voice."],
    ),
    q1(
      "kclit-f2-x1-07",
      "foundation",
      "A 'flat' character is one who:",
      mcq(
        ["Changes greatly", "Has one dominant trait", "Is the hero", "Is evil"],
        1,
      ),
      "Has one dominant trait",
      ["Flat = simple, predictable.", "Match term."],
    ),
    q1(
      "kclit-f2-x1-08",
      "standard",
      "State two techniques of indirect characterisation.",
      text([
        "Dialogue revealing personality",
        "Actions showing traits",
        "Physical description",
        "Internal thoughts",
        "Relationships with others",
        "Contrasts with other characters",
      ]),
      "Any two.",
      [
        "Character revealed through speech, action, appearance.",
        "List techniques.",
      ],
    ),
    q1(
      "kclit-f2-x1-09",
      "standard",
      "The climax of a story is:",
      mcq(
        [
          "The beginning",
          "The turning point of maximum tension",
          "The end",
          "A quiet moment",
        ],
        1,
      ),
      "The turning point of maximum tension",
      ["Climax = peak conflict.", "Match element."],
    ),
    q1(
      "kclit-f2-x1-10",
      "standard",
      "Setting contributes to theme by:",
      mcq(
        [
          "Only providing background",
          "Mirroring or symbolising deeper meanings",
          "Being unimportant",
          "Only showing weather",
        ],
        1,
      ),
      "Mirroring or symbolising deeper meanings",
      ["Setting often reinforces theme symbolically.", "Match role."],
    ),
  ],
});

const oralGenres = makeConcept({
  slug: "oral-literature-genres",
  title: "Oral literature genres",
  summary:
    "Describe African oral literature genres — folktales, myths, legends, proverbs, riddles, praise poetry.",
  lesson: {
    objectives: [
      "Identify oral literature genres",
      "Describe characteristics of each",
      "Explain cultural functions",
    ],
    explanation: [
      "Folktales: fictional narratives for entertainment and moral instruction — often with animals as characters (Tortoise stories, Hare and Hyena); trickster tales teach wisdom; cumulative tales ('The House That Jack Built'); pourquoi tales explain natural phenomena ('Why the hyena limps'). Characteristics: oral performance, formulaic language, repetition, call-and-response, communal audience participation.",
      "Myths: sacred stories explaining creation, gods, origins — how the world began, why things are as they are (Kiswahili 'asili' stories, Luo/Jie legends). Legends: heroic tales possibly based on real people — deeds exaggerated (Lwanda, Simbi, regional heroes); moral exemplars. Proverbs: condensed wisdom — 'Haraka haraka haina baraka' (haste has no blessing), 'Mgeni siku mbili; siku ya tatu mpewa jembe' (guest welcome only two days); teach social norms, practical wisdom, philosophy. Riddles: wordplay puzzles — 'Nina mti mdogo...' testing wit.",
      "Praise poetry: celebrates individuals — warriors, chiefs, heroes, beautiful women; also 'sung' for community occasions. Characteristics: elaborate metaphors, praise names, historical references. Oral literature functions: preserves history and culture (living library), educates (moral instruction), entertains (performance art), maintains social cohesion (communal experience), and provides identity — who we are through our stories. Kenyan oral traditions include Kamba, Kikuyu, Luo, Maasai, coastal Swahili genres — rich diversity threatened by modernisation but preserved in recordings and literature.",
    ],
    keyFacts: [
      {
        title: "Folktales",
        statement: "Fictional tales teaching morals — trickster, pourquoi.",
      },
      {
        title: "Proverbs",
        statement: "Condensed wisdom — social norms and philosophy.",
      },
      {
        title: "Praise poetry",
        statement: "Celebrates heroes and individuals.",
      },
    ],
    workedExample: {
      problem: "What is a pourquoi tale?",
      steps: [
        "Pourquoi = 'why' in French.",
        "Tales explaining natural phenomena origins.",
      ],
      answer:
        "Pourquoi tale = story explaining why something is as it is — e.g. why hyena limps.",
    },
    commonMistakes: [
      "Confusing myth and legend — myth is sacred/origin; legend is heroic/exaggerated",
      "Thinking oral literature is 'primitive' — it's sophisticated",
    ],
    realLifeLink:
      "Kenyan folktales (Tortoise, Hare) are still told to children — oral tradition alive.",
  },
  principles: [
    {
      kind: "definition",
      title: "Folktale",
      statement: "Fictional oral narrative teaching morals.",
    },
    {
      kind: "definition",
      title: "Proverb",
      statement: "Concise wisdom expressing social norms or philosophy.",
    },
  ],
  questions: [
    q1(
      "kclit-f2-x1-11",
      "foundation",
      "A pourquoi tale explains:",
      mcq(
        [
          "Magic",
          "Why natural phenomena are as they are",
          "Heroic deeds",
          "Animal tricks only",
        ],
        1,
      ),
      "Why natural phenomena are as they are",
      ["Pourquoi = 'why' — origin explanations.", "Match genre."],
    ),
    q1(
      "kclit-f2-x1-12",
      "foundation",
      "Proverbs serve to:",
      mcq(
        [
          "Entertain only",
          "Condense wisdom and teach social norms",
          "Record history only",
          "Describe battles",
        ],
        1,
      ),
      "Condense wisdom and teach social norms",
      ["Proverbs = oral philosophy.", "Match function."],
    ),
    q1(
      "kclit-f2-x1-13",
      "standard",
      "State two characteristics of oral literature.",
      text([
        "Oral performance",
        "Formulaic language",
        "Call-and-response",
        "Audience participation",
        "Repetition",
        "Improvisation",
        "Memorisation",
      ]),
      "Any two.",
      ["Oral genres rely on performance conventions.", "List characteristics."],
    ),
    q1(
      "kclit-f2-x1-14",
      "standard",
      "Praise poetry celebrates:",
      mcq(
        [
          "Only animals",
          "Individuals — warriors, heroes, beautiful people",
          "Only nature",
          "Only kings",
        ],
        1,
      ),
      "Individuals — warriors, heroes, beautiful people",
      ["Praise poetry honours people.", "Match genre."],
    ),
    q1(
      "kclit-f2-x1-15",
      "standard",
      "Oral literature preserves:",
      mcq(
        [
          "Only entertainment",
          "History, culture and identity",
          "Only language",
          "Only religion",
        ],
        1,
      ),
      "History, culture and identity",
      ["Living library of community knowledge.", "Match function."],
    ),
  ],
});

const comprehension = makeConcept({
  slug: "comprehension-skills-practice",
  title: "Comprehension skills",
  summary:
    "Describe techniques for comprehension — skimming, scanning, inference, summary writing and vocabulary in context.",
  lesson: {
    objectives: [
      "Apply skimming and scanning techniques",
      "Answer literal, inferential and evaluative questions",
      "Write effective summaries",
    ],
    explanation: [
      "Skimming — reading quickly for main ideas (headings, first sentences, conclusions). Scanning — searching for specific information (names, dates, figures — move eyes rapidly). Both precede detailed reading — locate relevant sections before deep reading. Literal questions — answers directly in text ('what year?', 'who said?'); locate and quote. Inferential questions — require reading between lines ('why did X?', 'what does Y suggest?') — use context clues.",
      "Vocabulary in context: use surrounding sentences to deduce meaning — 'the arid land yielded nothing' → arid = dry. Prefixes/suffixes help (un-, -less, -ful). Don't panic at unfamiliar words — context usually suffices; only look up if meaning blocks understanding. Tone questions — identify author's attitude through word choice.",
      "Summary writing: identify main ideas only (omit examples, details, repetitions); use own words (don't copy); maintain original order; be concise (usually 1/3 length); one paragraph unless instructed otherwise. Comprehension strategies: read questions first (know what to look for), annotate text (underline key points), manage time (don't get stuck on one question), and check answers against text. Practice with newspapers, magazines, past papers — variety of texts improves skills.",
    ],
    keyFacts: [
      { title: "Skimming", statement: "Quick read for main ideas." },
      { title: "Scanning", statement: "Search for specific information." },
      {
        title: "Inference",
        statement: "Reading between lines — implied meaning.",
      },
    ],
    workedExample: {
      problem: "How do you answer an inferential question?",
      steps: [
        "Answer not directly stated.",
        "Use context clues and evidence from text.",
      ],
      answer:
        "Inferential questions need deduction — find evidence in text and infer meaning.",
    },
    commonMistakes: [
      "Answering from own knowledge instead of text",
      "Including examples in summaries — main ideas only",
    ],
    realLifeLink:
      "Comprehension skills apply beyond exams — reading news, contracts, instructions effectively.",
  },
  principles: [
    {
      kind: "definition",
      title: "Skimming",
      statement: "Rapid reading for general understanding.",
    },
    {
      kind: "definition",
      title: "Scanning",
      statement: "Searching text for specific information.",
    },
  ],
  questions: [
    q1(
      "kclit-f2-x1-16",
      "foundation",
      "Skimming is:",
      mcq(
        [
          "Reading every word",
          "Quick reading for main ideas",
          "Reading backwards",
          "Memorising text",
        ],
        1,
      ),
      "Quick reading for main ideas",
      ["Skim for gist; scan for details.", "Match technique."],
    ),
    q1(
      "kclit-f2-x1-17",
      "foundation",
      "Scanning is used to:",
      mcq(
        [
          "Understand everything",
          "Find specific information quickly",
          "Summarise text",
          "Analyse tone",
        ],
        1,
      ),
      "Find specific information quickly",
      ["Scan for names, dates, figures.", "Match technique."],
    ),
    q1(
      "kclit-f2-x1-18",
      "standard",
      "An inferential question requires:",
      mcq(
        [
          "Direct quote from text",
          "Deduction from evidence — reading between lines",
          "Personal opinion only",
          "Guessing",
        ],
        1,
      ),
      "Deduction from evidence — reading between lines",
      ["Inference = implied meaning.", "Match type."],
    ),
    q1(
      "kclit-f2-x1-19",
      "standard",
      "A good summary should:",
      mcq(
        [
          "Include all details",
          "Contain main ideas only in own words",
          "Copy the text",
          "Be longer than original",
        ],
        1,
      ),
      "Contain main ideas only in own words",
      ["Summary = condensed main ideas.", "Match rule."],
    ),
    q1(
      "kclit-f2-x1-20",
      "standard",
      "Context clues help with:",
      mcq(
        [
          "Grammar only",
          "Unknown vocabulary meaning",
          "Essay structure",
          "Poem analysis",
        ],
        1,
      ),
      "Unknown vocabulary meaning",
      ["Surrounding text reveals word meaning.", "Match use."],
    ),
  ],
});

export const kcseLitF2Extra: StrandSeed[] = [
  {
    slug: "extra-literature-f2",
    title: "Extra Literature F2",
    subStrands: [
      {
        slug: "poetry-analysis",
        title: "Poetry analysis",
        description: "Techniques for analysing poems — PEE, theme, tone.",
        concepts: [poetryAnalysis],
      },
      {
        slug: "prose-techniques",
        title: "Prose techniques",
        description: "Narrative voice, characterisation, setting, plot.",
        concepts: [proseTechniques],
      },
      {
        slug: "oral-genres",
        title: "Oral literature genres",
        description: "Folktales, myths, legends, proverbs, praise poetry.",
        concepts: [oralGenres],
      },
      {
        slug: "comprehension",
        title: "Comprehension skills",
        description: "Skimming, scanning, inference, summary writing.",
        concepts: [comprehension],
      },
    ],
  },
];
