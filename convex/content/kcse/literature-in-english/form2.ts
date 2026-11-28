import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseLitF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Literature in English — old 8-4-4 syllabus.
 * Covers: narrative techniques, poetry analysis, drama analysis
 * and comprehension skills. */

/* ------------------------------------------------------------------ */
/* Narrative techniques                                                */
/* ------------------------------------------------------------------ */

const narrativeTechniques = makeConcept({
  slug: "narrative-techniques",
  title: "Narrative techniques",
  summary:
    "Describe narrative techniques — point of view, characterization, plot structure, flashback and stream of consciousness.",
  lesson: {
    objectives: [
      "Explain point of view — first and third person",
      "Describe characterization techniques",
      "Explain plot structures — linear, flashback, in media res",
    ],
    explanation: [
      "Point of view determines narrative perspective. First person ('I') — narrator is a character in the story, limited to their knowledge. Third person limited — narrator outside story but follows one character's perspective. Third person omniscient — narrator knows all characters' thoughts and events. Choice of POV shapes reader experience and reliability.",
      "Characterization reveals character through: direct description (telling — 'she was tall and proud'), indirect description (showing — actions, speech, thoughts revealing character), dialogue (speech patterns reveal personality), and authorial comment. Round characters are complex and develop; flat characters are one-dimensional and static. Protagonist drives plot; antagonist opposes.",
      "Plot structures: linear (chronological order), flashback (interrupting present with past events), in media res (starting mid-action then filling in background), and stream of consciousness (continuous flow of thoughts — interior monologue). Foreshadowing hints at future events; cliffhanger ends at point of suspense. These techniques create engagement and depth.",
    ],
    keyFacts: [
      {
        title: "First person",
        statement: "Narrator is a character — 'I' perspective.",
      },
      {
        title: "Third person omniscient",
        statement: "Narrator knows all thoughts and events — outside story.",
      },
      {
        title: "In media res",
        statement: "Starting story mid-action — background filled in later.",
      },
    ],
    workedExample: {
      problem:
        "A story starts 'The knife was already at his throat when he remembered everything.' What technique is this?",
      steps: [
        "Story starts mid-crisis — 'in media res'.",
        "Background is filled in through flashback/memory.",
      ],
      answer:
        "In media res — story begins mid-action, with background revealed later.",
    },
    commonMistakes: [
      "Confusing first and third person — who narrates?",
      "Thinking POV doesn't matter — it shapes meaning",
      "Missing flashbacks — they reveal backstory",
    ],
    realLifeLink:
      "Chinua Achebe's 'Things Fall Apart' uses third person omniscient — revealing Okonkwo's thoughts and cultural context.",
  },
  principles: [
    {
      kind: "definition",
      title: "Point of view",
      statement:
        "Narrative perspective — first person, third person limited or omniscient.",
    },
    {
      kind: "definition",
      title: "Characterization",
      statement:
        "Techniques revealing character — direct, indirect, dialogue, thought.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-lit-narr-1",
      difficulty: "foundation",
      prompt: "First person narration uses:",
      answer: {
        type: "mcq",
        options: ["'He' or 'she'", "'I' or 'we'", "'You'", "No pronouns"],
        correctIndex: 1,
      },
      finalAnswer: "'I' or 'we'",
      steps: [
        s(
          "First person = narrator is character — 'I' perspective.",
          "Match pronoun to POV.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-narr-2",
      difficulty: "foundation",
      prompt: "Third person omniscient narrator:",
      answer: {
        type: "mcq",
        options: [
          "Is a character in the story",
          "Knows all characters' thoughts",
          "Only knows one character",
          "Addresses the reader",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Knows all characters' thoughts",
      steps: [
        s(
          "Omniscient = all-knowing — narrator knows everyone's thoughts.",
          "Match POV to knowledge.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-narr-3",
      difficulty: "standard",
      prompt: "State two characterization techniques.",
      answer: {
        type: "text",
        accepted: [
          "Direct description (telling)",
          "Indirect description through action/speech",
          "Dialogue",
          "Thoughts and feelings",
          "Authorial comment",
        ],
      },
      finalAnswer:
        "Any two: direct description; indirect through action; dialogue; thoughts; authorial comment.",
      steps: [
        s(
          "Direct description tells character traits; indirect shows through action.",
          "Descriptive techniques.",
          "A1",
        ),
        s(
          "Dialogue and thoughts reveal character; authorial comment guides interpretation.",
          "Other techniques.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-narr-4",
      difficulty: "standard",
      prompt: "Explain the difference between linear and non-linear plot.",
      answer: {
        type: "text",
        accepted: [
          "Linear = chronological order",
          "Non-linear = flashbacks, in media res, parallel plots",
          "Linear follows time; non-linear manipulates time",
          "Non-linear creates suspense and complexity",
        ],
      },
      finalAnswer:
        "Linear plot follows chronological order; non-linear uses flashbacks, in media res or parallel timelines.",
      steps: [
        s(
          "Linear = events in chronological sequence.",
          "Linear definition.",
          "A1",
        ),
        s(
          "Non-linear manipulates time — flashback, in media res, parallel plots.",
          "Non-linear techniques.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Poetry analysis                                                     */
/* ------------------------------------------------------------------ */

const poetryAnalysis = makeConcept({
  slug: "poetry-analysis",
  title: "Poetry analysis",
  summary:
    "Analyse poems systematically — theme, tone, imagery, sound devices and structure.",
  lesson: {
    objectives: [
      "Analyse poem structure — stanza, line, rhyme scheme",
      "Identify imagery, symbolism and figurative language",
      "Determine theme and tone",
    ],
    explanation: [
      "Poetry analysis examines how a poem creates meaning. Structure: stanzas (verses — groups of lines), rhyme scheme (pattern of rhymes — ABAB, AABB), meter (rhythm pattern — iambic pentameter), and line breaks (emphasis and pacing). Form contributes to meaning — sonnets have 14 lines, haiku has 17 syllables.",
      "Imagery and symbolism: imagery appeals to senses — visual, auditory, tactile, olfactory. Symbolism uses concrete objects for abstract ideas — 'rose' = love, 'darkness' = evil, 'light' = hope. Figurative language: metaphor, simile, personification, hyperbole, alliteration, onomatopoeia. Sound devices: alliteration (repeated initial sounds), assonance (repeated vowel sounds), consonance (repeated consonant sounds), rhyme.",
      "Theme is the central message — what the poem is about beyond literal meaning. Tone is the poet's attitude toward subject — optimistic, pessimistic, ironic, nostalgic, angry. To analyse: read carefully, identify literal meaning, examine devices, determine theme and tone, consider context (historical, cultural, biographical).",
    ],
    keyFacts: [
      {
        title: "Rhyme scheme",
        statement: "Pattern of rhymes — ABAB, AABB, etc.",
      },
      {
        title: "Tone",
        statement: "Poet's attitude toward subject — optimistic, ironic, etc.",
      },
      {
        title: "Symbolism",
        statement: "Concrete objects representing abstract ideas.",
      },
    ],
    workedExample: {
      problem:
        "A poem describes 'a garden of withered flowers' — what might this symbolise?",
      steps: [
        "Withered flowers = decay, death, lost beauty.",
        "Garden could represent life or hope.",
        "Symbolism depends on context — but likely decline or despair.",
      ],
      answer:
        "Withered flowers likely symbolise decay, lost beauty or despair — depends on context.",
    },
    commonMistakes: [
      "Identifying devices without explaining effect — must connect to meaning",
      "Ignoring structure — form contributes to meaning",
      "Missing tone — attitude is crucial",
    ],
    realLifeLink:
      "Analysing 'The Road Not Taken' — Robert Frost — reveals theme of choices and individualism through imagery and tone.",
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement: "Central message or insight of a poem.",
    },
    {
      kind: "definition",
      title: "Tone",
      statement: "Poet's attitude toward the subject — emotional quality.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-lit-poetry-1",
      difficulty: "foundation",
      prompt: "Rhyme scheme refers to:",
      answer: {
        type: "mcq",
        options: [
          "The poem's topic",
          "Pattern of rhymes",
          "Line length",
          "Stanza count",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Pattern of rhymes",
      steps: [
        s(
          "Rhyme scheme = pattern of rhymes — ABAB, AABB, etc.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-poetry-2",
      difficulty: "foundation",
      prompt: "Tone in poetry is:",
      answer: {
        type: "mcq",
        options: [
          "The subject matter",
          "Poet's attitude toward subject",
          "The rhyme pattern",
          "The stanza form",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Poet's attitude toward subject",
      steps: [
        s(
          "Tone = emotional attitude — optimistic, ironic, angry, nostalgic.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-poetry-3",
      difficulty: "standard",
      prompt: "State two sound devices used in poetry.",
      answer: {
        type: "text",
        accepted: [
          "Alliteration",
          "Assonance",
          "Consonance",
          "Onomatopoeia",
          "Rhyme",
        ],
      },
      finalAnswer:
        "Any two: alliteration; assonance; consonance; onomatopoeia; rhyme.",
      steps: [
        s(
          "Alliteration = repeated initial sounds; assonance = repeated vowels.",
          "Sound repetition devices.",
          "A1",
        ),
        s(
          "Consonance = repeated consonants; onomatopoeia = sound words.",
          "Other sound devices.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-poetry-4",
      difficulty: "standard",
      prompt: "Explain how imagery contributes to a poem's meaning.",
      answer: {
        type: "text",
        accepted: [
          "Appeals to senses — creating vivid mental pictures",
          "Makes abstract ideas concrete",
          "Engages reader emotionally",
          "Reinforces theme and tone",
        ],
      },
      finalAnswer:
        "Imagery appeals to senses — making abstract ideas vivid and engaging reader emotionally.",
      steps: [
        s(
          "Imagery appeals to sight, sound, touch, smell, taste — vivid pictures.",
          "Sensory function.",
          "A1",
        ),
        s(
          "It makes abstract ideas concrete — reinforcing theme and emotion.",
          "Meaning function.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Drama analysis                                                      */
/* ------------------------------------------------------------------ */

const dramaAnalysis = makeConcept({
  slug: "drama-analysis",
  title: "Drama analysis",
  summary:
    "Analyse plays systematically — plot, character, dialogue, themes and dramatic techniques.",
  lesson: {
    objectives: [
      "Analyse dramatic structure — acts, scenes, plot",
      "Analyse character through dialogue and action",
      "Identify dramatic techniques — soliloquy, aside, stage directions",
    ],
    explanation: [
      "Drama analysis examines how plays create meaning through performance. Structure: acts (major divisions), scenes (subdivisions), plot (same elements as prose — exposition, rising action, climax, resolution). Unlike prose, drama unfolds through dialogue and action — no narrator.",
      "Character in drama: revealed through dialogue (speech patterns, vocabulary, tone), action (what characters do), stage directions (movement, expressions), and relationships (interactions). Protagonist drives action; antagonist opposes. Unlike prose, characters are 'shown' not 'told' — audience interprets.",
      "Dramatic techniques: soliloquy (character alone — inner thoughts), aside (character to audience — others don't hear), monologue (long speech to audience/others), dialogue (conversation), stage directions (instructions for actors). Themes emerge through action and dialogue — social commentary, moral lessons, human nature. Context matters — historical, cultural, political background shapes interpretation.",
    ],
    keyFacts: [
      {
        title: "Soliloquy vs aside",
        statement:
          "Soliloquy = alone (inner thoughts); aside = to audience (others don't hear).",
      },
      {
        title: "Character revelation",
        statement:
          "Through dialogue, action and stage directions — shown not told.",
      },
      {
        title: "Dramatic structure",
        statement:
          "Acts, scenes, plot — same structure as prose but performed.",
      },
    ],
    workedExample: {
      problem:
        "In a play, a character says 'To be or not to be' alone on stage. What technique is this?",
      steps: [
        "Character alone on stage — soliloquy.",
        "Reveals inner thoughts and conflict.",
      ],
      answer: "Soliloquy — character speaks alone revealing inner thoughts.",
    },
    commonMistakes: [
      "Reading plays like novels — must consider performance",
      "Confusing soliloquy and aside — different audience awareness",
      "Ignoring stage directions — they guide interpretation",
    ],
    realLifeLink:
      "Analysing 'The Merchant of Venice' — Shylock's character revealed through dialogue and the pound of flesh conflict.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soliloquy",
      statement: "Character speaks alone on stage — revealing inner thoughts.",
    },
    {
      kind: "definition",
      title: "Aside",
      statement: "Character speaks to audience — other characters don't hear.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-lit-drama-1",
      difficulty: "foundation",
      prompt: "An aside is when a character:",
      answer: {
        type: "mcq",
        options: [
          "Speaks alone",
          "Speaks to audience while others don't hear",
          "Sings a song",
          "Addresses another character",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Speaks to audience while others don't hear",
      steps: [
        s(
          "Aside = to audience — other characters don't hear.",
          "Match technique.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-drama-2",
      difficulty: "foundation",
      prompt: "Characters in drama are revealed through:",
      answer: {
        type: "mcq",
        options: [
          "Narrator description",
          "Dialogue and action",
          "Author's comments",
          "Stage props",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Dialogue and action",
      steps: [
        s(
          "Drama shows character through dialogue, action and stage directions.",
          "Match revelation method.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-drama-3",
      difficulty: "standard",
      prompt: "State two dramatic techniques and their purposes.",
      answer: {
        type: "text",
        accepted: [
          "Soliloquy — reveals inner thoughts",
          "Aside — addresses audience directly",
          "Stage directions — guide actors' performance",
          "Dialogue — develops plot and character",
          "Monologue — long speech revealing character",
        ],
      },
      finalAnswer:
        "Any two: soliloquy (inner thoughts); aside (audience); stage directions; dialogue; monologue.",
      steps: [
        s(
          "Soliloquy reveals inner thoughts; aside speaks to audience.",
          "Speech techniques.",
          "A1",
        ),
        s(
          "Stage directions guide performance; dialogue develops plot.",
          "Performance techniques.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-drama-4",
      difficulty: "standard",
      prompt: "Explain why context matters in drama analysis.",
      answer: {
        type: "text",
        accepted: [
          "Historical context shapes themes and meaning",
          "Cultural context affects interpretation",
          "Political context influences social commentary",
          "Without context, meaning may be misunderstood",
        ],
      },
      finalAnswer:
        "Context (historical, cultural, political) shapes themes and meaning — essential for accurate interpretation.",
      steps: [
        s(
          "Historical context reveals why playwright wrote what they did.",
          "Historical context.",
          "A1",
        ),
        s(
          "Cultural and political context shapes themes and audience reception.",
          "Cultural context.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Comprehension skills                                                */
/* ------------------------------------------------------------------ */

const comprehension = makeConcept({
  slug: "comprehension-skills",
  title: "Comprehension skills",
  summary:
    "Develop skills for analysing and interpreting literary texts — close reading, inference and evaluation.",
  lesson: {
    objectives: [
      "Apply close reading techniques",
      "Make inferences from textual evidence",
      "Evaluate literary works critically",
    ],
    explanation: [
      "Close reading involves careful, detailed examination of text — word choice, sentence structure, imagery, symbolism, tone. Ask: What does the author say? How do they say it? Why this way? Look for patterns, contrasts, repetitions, shifts in tone — these reveal meaning and technique.",
      "Inference means reading between lines — drawing conclusions not explicitly stated. Use textual evidence to support inferences. Questions like 'What does this suggest about character?' or 'What is implied about society?' require inference. Distinguish between what is stated (explicit) and what is suggested (implicit).",
      "Evaluation assesses quality and effectiveness — Is the work well-crafted? Does it achieve its purpose? Are characters convincing? Is the theme meaningful? Consider context, technique, originality, emotional impact and social relevance. Critical evaluation requires evidence — support judgments with textual examples.",
    ],
    keyFacts: [
      {
        title: "Close reading",
        statement:
          "Careful examination — word choice, structure, imagery, tone.",
      },
      {
        title: "Inference",
        statement: "Reading between lines — drawing conclusions from evidence.",
      },
      {
        title: "Evaluation",
        statement:
          "Assessing quality and effectiveness — supported by evidence.",
      },
    ],
    workedExample: {
      problem:
        "A character repeatedly mentions 'the old house' with sadness. What can you infer?",
      steps: [
        "Repeated mention with sadness suggests emotional significance.",
        "'Old house' likely represents past, loss or memory.",
        "Inference: house symbolises something important to character.",
      ],
      answer:
        "The house likely symbolises past, loss or memory — repeated mention with sadness suggests emotional significance.",
    },
    commonMistakes: [
      "Reading superficially — must examine closely",
      "Making unsupported inferences — need textual evidence",
      "Evaluating without evidence — judgments need support",
    ],
    realLifeLink:
      "Close reading skills apply beyond literature — analysing contracts, news, arguments in daily life.",
  },
  principles: [
    {
      kind: "principle",
      title: "Close reading",
      statement:
        "Examine text carefully — word choice, structure, imagery, tone.",
    },
    {
      kind: "principle",
      title: "Evidence-based analysis",
      statement: "Support inferences and evaluations with textual evidence.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-lit-comp-1",
      difficulty: "foundation",
      prompt: "Close reading means:",
      answer: {
        type: "mcq",
        options: [
          "Reading quickly",
          "Careful detailed examination of text",
          "Reading aloud",
          "Skimming for main ideas",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Careful detailed examination of text",
      steps: [
        s(
          "Close reading = careful examination — word choice, structure, imagery.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-comp-2",
      difficulty: "foundation",
      prompt: "Inference in literary analysis means:",
      answer: {
        type: "mcq",
        options: [
          "Stating what's written",
          "Reading between lines — drawing conclusions",
          "Summarising the plot",
          "Identifying literary devices",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Reading between lines — drawing conclusions",
      steps: [
        s(
          "Inference = implied meaning — conclusions from evidence.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-comp-3",
      difficulty: "standard",
      prompt: "State two elements to examine in close reading.",
      answer: {
        type: "text",
        accepted: [
          "Word choice",
          "Sentence structure",
          "Imagery",
          "Symbolism",
          "Tone",
          "Patterns and repetitions",
        ],
      },
      finalAnswer:
        "Any two: word choice; sentence structure; imagery; symbolism; tone; patterns.",
      steps: [
        s(
          "Word choice and sentence structure reveal style and emphasis.",
          "Language elements.",
          "A1",
        ),
        s(
          "Imagery, symbolism, tone and patterns reveal meaning.",
          "Effect elements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-lit-comp-4",
      difficulty: "standard",
      prompt: "Explain why evidence is essential in literary evaluation.",
      answer: {
        type: "text",
        accepted: [
          "Supports judgments with examples",
          "Prevents unsupported opinions",
          "Demonstrates close reading",
          "Makes evaluation credible",
        ],
      },
      finalAnswer:
        "Evidence supports judgments — preventing unsupported opinions and demonstrating close reading.",
      steps: [
        s(
          "Evaluation without evidence is just opinion — not analysis.",
          "Opinion vs analysis.",
          "A1",
        ),
        s(
          "Textual examples support judgments — demonstrating close reading.",
          "Evidence function.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseLitF2: GradeSeed = {
  subject: "kcse-literature-in-english",
  grade: 2,
  strands: [
    {
      slug: "analysis-techniques",
      title: "Analysis Techniques",
      subStrands: [
        {
          slug: "narrative-techniques",
          title: "Narrative techniques",
          description:
            "Point of view, characterization, plot structure and narrative devices.",
          concepts: [narrativeTechniques],
        },
        {
          slug: "poetry-analysis",
          title: "Poetry analysis",
          description: "Structure, imagery, sound devices, theme and tone.",
          concepts: [poetryAnalysis],
        },
        {
          slug: "drama-analysis",
          title: "Drama analysis",
          description:
            "Structure, character, dialogue and dramatic techniques.",
          concepts: [dramaAnalysis],
        },
        {
          slug: "comprehension-skills",
          title: "Comprehension skills",
          description: "Close reading, inference and critical evaluation.",
          concepts: [comprehension],
        },
      ],
    },
    ...kcseLitF2Extra,
  ],
};
