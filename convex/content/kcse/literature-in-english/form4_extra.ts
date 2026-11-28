import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Literature in English — expansion.
 * Covers: advanced literary analysis, Kenyan literature,
 * poetry analysis techniques, and exam preparation. */

const kenyanLiterature = makeConcept({
  slug: "kenyan-literature-study",
  title: "Kenyan literature in depth",
  summary:
    "Study major Kenyan writers and works — Ngugi, p'Bitek, Mugo, Imbuga and their themes.",
  lesson: {
    objectives: [
      "Identify major Kenyan literary works",
      "Analyse themes in Kenyan literature",
      "Evaluate Kenyan literature's contribution",
    ],
    explanation: [
      "Major Kenyan writers: Ngugi wa Thiong'o ('Weep Not, Child', 'The River Between', 'A Grain of Wheat', 'Petals of Blood', 'Wizard of the Crow' — colonialism, independence, neo-colonialism, language politics — wrote in Gikuyu then English); Okot p'Bitek ('Song of Lawino', 'Song of Ocol' — cultural conflict, African identity vs Westernisation); Micere Mugo ('The Trial of Dedan Kimathi' — Mau Mau heroism, 'Three Suitcases' — cultural theft); Francis Imbuga ('The Successor', 'The Trading Ground', 'Betrayal in the City' — political corruption, social decay); John Ruganda ('The Successor' — dictatorship); Kithaka wa Mberia (short stories — Kenyan life); Ngugi wa Mirii, Chris Wanjala, Henry Indangasi (poetry).",
      "Common themes: colonialism and its legacy — land alienation, cultural destruction, exploitation ('A Grain of Wheat', 'Weep Not, Child'); cultural conflict — tradition vs modernity/Westernisation ('Song of Lawino', 'The River Between'); independence disillusionment — neo-colonialism, corruption, betrayal ('Petals of Blood', 'Wizard of the Crow'); identity — African self-definition, language, heritage; social injustice — poverty, gender inequality, political repression ('The Black Hermit', 'Betrayal in the City'); resistance and heroism — Mau Mau, anti-colonial struggle ('The Trial of Dedan Kimathi'); family and community — social fabric, generational conflict.",
      "Literary techniques in Kenyan works: code-switching — mixing English with African languages/proverbs; oral tradition integration — songs, proverbs, storytelling; symbolism — landscapes (ridges, rivers), animals, objects; satire and irony — political criticism disguised; realism — depicting actual Kenyan life; drama conventions — direct audience address, participatory theatre (Ngugi's Kamiriithu project — 'Ngaahika Ndeenda'). Contribution: decolonising literature — centring African experience; preserving culture — documenting traditions threatened by colonialism; social critique — exposing injustice; nation-building — imagining Kenyan identity; education — texts used in schools to understand history and society.",
    ],
    keyFacts: [
      {
        title: "Ngugi",
        statement: "Most famous — colonialism, culture, language.",
      },
      { title: "p'Bitek", statement: "Song of Lawino — cultural conflict." },
      {
        title: "Themes",
        statement: "Colonialism, identity, corruption, resistance.",
      },
    ],
    workedExample: {
      problem: "What is Ngugi wa Thiong'o's 'language question'?",
      steps: [
        "Argued African literature should be in African languages.",
        "Wrote 'Decolonising the Mind' — language carries culture.",
      ],
      answer:
        "Ngugi believes African languages preserve culture — literature should decolonise language.",
    },
    commonMistakes: [
      "Confusing Kenyan writers with Nigerian ones — different contexts",
      "Ignoring language politics — Ngugi's Gikuyu vs English debate",
    ],
    realLifeLink:
      "Ngugi's Kamiriithu theatre was shut down by Moi government — art as threat.",
  },
  principles: [
    {
      kind: "definition",
      title: "Decolonising literature",
      statement: "Centred African experience vs colonial narratives.",
    },
    {
      kind: "principle",
      title: "Language politics",
      statement: "Choice of language carries cultural meaning.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f4-x1-01",
      "foundation",
      "'Weep Not, Child' was written by:",
      mcq(
        ["Okot p'Bitek", "Ngugi wa Thiong'o", "Micere Mugo", "Francis Imbuga"],
        1,
      ),
      "Ngugi wa Thiong'o",
      ["First English novel by East African.", "Match author."],
    ),
    q1(
      "kc-lit-f4-x1-02",
      "foundation",
      "'Song of Lawino' is written in the form of:",
      mcq(["A novel", "Two songs — Lawino vs Ocol", "A play", "An essay"], 1),
      "Two songs — Lawino vs Ocol",
      ["Oral tradition style.", "Match form."],
    ),
    q1(
      "kc-lit-f4-x1-03",
      "standard",
      "Name two common themes in Kenyan literature.",
      text([
        "Colonialism and its legacy",
        "Cultural conflict",
        "Independence disillusionment",
        "Social injustice",
        "Identity and heritage",
        "Resistance and heroism",
      ]),
      "Any two.",
      ["Recurring concerns across works.", "List themes."],
    ),
    q1(
      "kc-lit-f4-x1-04",
      "standard",
      "Ngugi's 'language question' argues:",
      mcq(
        [
          "Only English should be used",
          "African languages preserve culture — literature should use them",
          "No language matters",
          "Swahili is best",
        ],
        1,
      ),
      "African languages preserve culture — literature should use them",
      ["Decolonising the Mind argument.", "Match argument."],
    ),
    q1(
      "kc-lit-f4-x1-05",
      "standard",
      "The Kamiriithu project was:",
      mcq(
        [
          "A farm",
          "Community theatre producing politically critical plays",
          "A school",
          "A newspaper",
        ],
        1,
      ),
      "Community theatre producing politically critical plays",
      [
        "Ngugi's participatory theatre — shut down by government.",
        "Match project.",
      ],
    ),
  ],
});

const poetryAnalysis = makeConcept({
  slug: "poetry-analysis-techniques",
  title: "Poetry analysis techniques",
  summary:
    "Apply advanced poetry analysis — structure, sound, imagery and interpretation.",
  lesson: {
    objectives: [
      "Analyse poem structure and form",
      "Identify sound devices and imagery",
      "Interpret poems holistically",
    ],
    explanation: [
      "Structure analysis: stanza patterns (quatrains, tercets, couplets); line lengths (regular vs irregular — free verse); rhyme schemes (ABAB, ABBA, AABB, blank verse — unrhymed iambic pentameter); volta (turning point — sonnet's shift); refrain (repeated lines — emphasis, rhythm); enjambment (lines run over — creates flow, tension); caesura (mid-line pause — dramatic effect); stanza function (each stanza develops idea — like paragraphs).",
      "Sound analysis: alliteration (repeated consonants — 'darkness descended'); assonance (repeated vowels — 'fire and desire'); consonance (repeated consonants mid-word — 'pitter-patter'); onomatopoeia (sound imitation — 'buzz', 'crash'); rhythm (pattern of stressed/unstressed — iambic, trochaic, anapestic); metre (regular rhythm — iambic pentameter); euphony (pleasant sounds) vs cacophony (harsh sounds — used for effect); sound symbolism (sounds suggest meaning — 'slither' sounds snake-like).",
      "Imagery and interpretation: visual imagery (what poet sees); auditory (sounds); tactile (textures); olfactory (smells); gustatory (tastes); kinesthetic (movement); organic imagery (life processes — growth, decay); interpretation approaches: literal (what happens), symbolic (what images represent), contextual (historical period), biographical (poet's life), reader-response (personal reaction); thesis — main argument/insight; tone (speaker's attitude — ironic, solemn, joyful); mood (feeling created — melancholy, hopeful).",
    ],
    keyFacts: [
      { title: "Structure", statement: "Stanzas, rhyme, volta, refrain." },
      { title: "Sound", statement: "Alliteration, assonance, rhythm, metre." },
      {
        title: "Imagery",
        statement: "Visual, auditory, tactile, olfactory, gustatory.",
      },
    ],
    workedExample: {
      problem: "How does volta work in a sonnet?",
      steps: [
        "Octave presents problem/question.",
        "Sestet offers resolution/answer — the turn.",
      ],
      answer:
        "Volta = turning point shifting poem's direction — typically between octave and sestet.",
    },
    commonMistakes: [
      "Identifying devices without explaining effect — always link to meaning",
      "Ignoring structure — form creates meaning",
    ],
    realLifeLink:
      "Shakespeare's sonnets use volta masterfully — 'But' or 'Yet' signals turn.",
  },
  principles: [
    {
      kind: "definition",
      title: "Volta",
      statement: "Turning point in poem's argument.",
    },
    {
      kind: "principle",
      title: "Imagery",
      statement: "Sensory language creating mental pictures.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f4-x1-06",
      "foundation",
      "A volta in poetry is:",
      mcq(
        [
          "A type of rhyme",
          "A turning point in the poem",
          "A stanza break",
          "A sound device",
        ],
        1,
      ),
      "A turning point in the poem",
      ["Direction shift — often 'But' or 'Yet'.", "Match term."],
    ),
    q1(
      "kc-lit-f4-x1-07",
      "foundation",
      "Enjambment refers to:",
      mcq(
        [
          "Rhyme scheme",
          "Line running over to next line",
          "Stanza structure",
          "Metre",
        ],
        1,
      ),
      "Line running over to next line",
      ["Creates flow, momentum, tension.", "Match term."],
    ),
    q1(
      "kc-lit-f4-x1-08",
      "standard",
      "Name two sound devices in poetry.",
      text([
        "Alliteration",
        "Assonance",
        "Consonance",
        "Onomatopoeia",
        "Rhyme",
        "Rhythm",
        "Meter",
      ]),
      "Any two.",
      ["Sound patterns create musicality.", "List devices."],
    ),
    q1(
      "kc-lit-f4-x1-09",
      "standard",
      "Organic imagery refers to:",
      mcq(
        [
          "Plants only",
          "Images of life processes — growth, decay, natural cycles",
          "Artistic images",
          "Artificial images",
        ],
        1,
      ),
      "Images of life processes — growth, decay, natural cycles",
      ["Vital processes as metaphor.", "Match type."],
    ),
    q1(
      "kc-lit-f4-x1-10",
      "standard",
      "A refrain is:",
      mcq(
        [
          "A type of stanza",
          "A repeated line or phrase",
          "A rhyme scheme",
          "A pause",
        ],
        1,
      ),
      "A repeated line or phrase",
      ["Emphasis and rhythm — like chorus.", "Match term."],
    ),
  ],
});

const examPreparation = makeConcept({
  slug: "kcse-exam-preparation",
  title: "KCSE exam preparation",
  summary:
    "Prepare for KCSE Literature exam — question types, time management and essay strategies.",
  lesson: {
    objectives: [
      "Understand KCSE Literature paper structure",
      "Apply time management strategies",
      "Master essay writing techniques",
    ],
    explanation: [
      "Paper structure: Paper 1 — compulsory (prose, poetry, drama — set texts plus unseen); typically three sections — prose, poetry, drama/drama and oral literature; each section has questions on prescribed texts and unseen passages; answer all questions in each section (usually 2-3 questions per section); time ~2h45m or 3h. Paper 2 — optional (Literature in English is optional paper 2 in some schools — essay-based on set texts).",
      "Question types: comprehension — read passage, answer literal and inferential questions; summary — condense passage to specified words; essay — thematic, character, style analysis; poetry — analyse specified poem(s) — devices, themes, meaning; drama — analyse play — themes, characters, techniques; unseen — analyse unfamiliar text using same skills; comparative — compare two texts when required.",
      "Time management: read questions first — know what's asked; allocate time per section (~1 hour per section); answer compulsory first if time short; plan essays — 5-minute outline saves time; write introductions and conclusions — bookend essays; leave time to review — check spelling, grammar, completeness; don't panic — unseen texts test skills not memorisation; practice past papers — familiarity with format and timing; read widely — background knowledge helps all questions.",
    ],
    keyFacts: [
      {
        title: "Paper 1",
        statement: "Prose, poetry, drama — set texts + unseen.",
      },
      {
        title: "Question types",
        statement: "Comprehension, summary, essay, analysis.",
      },
      {
        title: "Strategy",
        statement: "Time per section, plan essays, review.",
      },
    ],
    workedExample: {
      problem: "How should you approach an unseen poem?",
      steps: [
        "Read poem twice — first for meaning, second for devices.",
        "Identify theme, speaker, tone, key images.",
      ],
      answer:
        "Unseen poems test analysis skills — apply same techniques as set poems.",
    },
    commonMistakes: [
      "Running out of time — practice timing with past papers",
      "Plot summary instead of analysis — always interpret",
    ],
    realLifeLink:
      "KCSE Literature is highly competitive — strong analysis separates top candidates.",
  },
  principles: [
    {
      kind: "principle",
      title: "Time management",
      statement: "Allocate time per section — practice with past papers.",
    },
    {
      kind: "principle",
      title: "Essay structure",
      statement: "Introduction, body, conclusion — plan first.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f4-x1-11",
      "foundation",
      "KCSE Literature Paper 1 covers:",
      mcq(
        [
          "Only essays",
          "Prose, poetry, drama — set texts and unseen",
          "Only grammar",
          "Only comprehension",
        ],
        1,
      ),
      "Prose, poetry, drama — set texts and unseen",
      ["Three sections plus unseen passages.", "Match paper."],
    ),
    q1(
      "kc-lit-f4-x1-12",
      "foundation",
      "Common KCSE Literature question types include:",
      mcq(
        [
          "Only essays",
          "Comprehension, summary, essay, analysis",
          "Only MCQs",
          "Only translations",
        ],
        1,
      ),
      "Comprehension, summary, essay, analysis",
      ["Varied question formats.", "Match types."],
    ),
    q1(
      "kc-lit-f4-x1-13",
      "standard",
      "For unseen texts, you should:",
      mcq(
        [
          "Panic",
          "Apply same analytical skills as set texts",
          "Skip them",
          "Guess answers",
        ],
        1,
      ),
      "Apply same analytical skills as set texts",
      ["Tests skills not memorisation.", "Match approach."],
    ),
    q1(
      "kc-lit-f4-x1-14",
      "standard",
      "Effective essay writing requires:",
      mcq(
        [
          "No planning",
          "Introduction, structured body, conclusion",
          "Only quotes",
          "Long paragraphs",
        ],
        1,
      ),
      "Introduction, structured body, conclusion",
      ["Clear structure aids marks.", "Match technique."],
    ),
    q1(
      "kc-lit-f4-x1-15",
      "standard",
      "Time management in exams means:",
      mcq(
        [
          "Rushing",
          "Allocating time per section and reviewing",
          "Answering only easy questions",
          "Ignoring time",
        ],
        1,
      ),
      "Allocating time per section and reviewing",
      ["Prevents running out of time.", "Match strategy."],
    ),
  ],
});

export const kcseLitF4Extra: StrandSeed[] = [
  {
    slug: "extra-literature-f4",
    title: "Extra Literature F4",
    subStrands: [
      {
        slug: "kenyan-literature",
        title: "Kenyan literature",
        description: "Major writers, themes, techniques.",
        concepts: [kenyanLiterature],
      },
      {
        slug: "poetry-analysis",
        title: "Poetry analysis",
        description: "Structure, sound, imagery, interpretation.",
        concepts: [poetryAnalysis],
      },
      {
        slug: "exam-preparation",
        title: "Exam preparation",
        description: "Paper structure, question types, strategies.",
        concepts: [examPreparation],
      },
    ],
  },
];
