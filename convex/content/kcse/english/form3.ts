import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEngF3ExpandA } from "./form3_expand_a.ts";
import { kcseEngF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 English — old 8-4-4 syllabus.
 * Covers: advanced grammar (conditionals, subjunctive, phrasal verbs),
 * literature set texts, advanced comprehension and composition. */

/* ------------------------------------------------------------------ */
/* Grammar: conditionals and subjunctive                                */
/* ------------------------------------------------------------------ */

const conditionals = makeConcept({
  slug: "conditionals-and-subjunctive",
  title: "Conditionals and subjunctive mood",
  summary:
    "Use the three conditional types correctly and recognise the subjunctive mood in formal and literary English.",
  lesson: {
    objectives: [
      "Distinguish the three types of conditional sentences",
      "Form second and third conditionals correctly",
      "Recognise and use the subjunctive mood",
    ],
    explanation: [
      "Conditionals express hypothetical situations. First conditional (real future): 'If it rains, we will stay home' — if + present simple, will + base verb. Second conditional (unreal present/future): 'If I were you, I would apologise' — if + past simple, would + base verb. Third conditional (unreal past): 'If I had studied, I would have passed' — if + past perfect, would have + past participle.",
      "The subjunctive mood expresses wishes, demands or hypotheticals. It uses the base form of the verb regardless of subject: 'I suggest that he go now' (not 'goes'), 'It is essential that she be present' (not 'is'). Common triggers: suggest, recommend, demand, insist, essential, important.",
      "Mixed conditionals combine time frames: 'If I had studied (past), I would be a doctor now (present)' — past perfect in the if-clause with would + base in the main clause.",
    ],
    keyFacts: [
      {
        title: "First conditional",
        statement: "If + present, will + verb — real future possibility.",
      },
      {
        title: "Second conditional",
        statement: "If + past, would + verb — unreal present/future.",
      },
      {
        title: "Third conditional",
        statement: "If + past perfect, would have + participle — unreal past.",
      },
      {
        title: "Subjunctive",
        statement: "Base verb after suggest/demand/essential — no -s ending.",
      },
      {
        title: "Mixed conditional",
        statement: "Past condition → present result.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite: 'I didn't study, so I failed.' as a third conditional.",
      steps: [
        "Past unreal: if + past perfect (had studied).",
        "Result: would have + past participle (passed).",
      ],
      answer: "If I had studied, I would have passed.",
    },
    commonMistakes: [
      "Using 'will' in the if-clause of first conditional",
      "Using 'would' in both clauses of second conditional",
      "Adding -s to subjunctive verbs ('suggests that he goes')",
    ],
    realLifeLink:
      "Legal and formal English uses the subjunctive constantly: 'The court orders that the defendant appear.'",
  },
  principles: [
    {
      kind: "convention",
      title: "Conditional structure",
      statement:
        "Each conditional type pairs a specific if-clause tense with a specific main-clause form.",
    },
    {
      kind: "convention",
      title: "Subjunctive mood",
      statement:
        "Use the base verb (no -s, no -ed) after verbs of demand/suggestion and expressions of necessity.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-eng-cond-01",
      difficulty: "foundation",
      prompt: "Complete: 'If it rains tomorrow, we ___ at home.' (stay)",
      answer: {
        type: "text",
        accepted: ["will stay", "shall stay", "we will stay"],
      },
      finalAnswer: "will stay (first conditional).",
      steps: [
        s(
          "If + present → will + base verb.",
          "First conditional pattern.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-cond-02",
      difficulty: "foundation",
      prompt: "Complete: 'If I ___ rich, I would travel the world.' (be)",
      answer: {
        type: "text",
        accepted: ["were", "was"],
      },
      finalAnswer: "were (second conditional — 'were' for all persons).",
      steps: [
        s(
          "Unreal present → if + past simple; 'were' is preferred for all subjects.",
          "Second conditional.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-cond-03",
      difficulty: "standard",
      prompt:
        "Rewrite as a third conditional: 'She didn't revise, so she failed the exam.'",
      answer: {
        type: "text",
        accepted: [
          "If she had revised, she would have passed the exam",
          "if she had revised she would have passed",
          "If she had revised, she would have passed.",
        ],
      },
      finalAnswer: "If she had revised, she would have passed the exam.",
      steps: [
        s(
          "Unreal past: if + past perfect (had revised).",
          "Past perfect in if-clause.",
          "M1",
        ),
        s(
          "Result: would have + past participle (passed).",
          "Conditional perfect in main clause.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-cond-04",
      difficulty: "standard",
      prompt:
        "Rewrite using the subjunctive: 'The teacher suggested that he studies harder.'",
      answer: {
        type: "text",
        accepted: [
          "The teacher suggested that he study harder",
          "the teacher suggested that he study harder",
          "suggested that he study",
        ],
      },
      finalAnswer: "The teacher suggested that he study harder.",
      steps: [
        s(
          "After 'suggested that', use the base form 'study' (no -s).",
          "Subjunctive rule.",
          "M1",
        ),
        s("'studies' → 'study'.", "Remove -s.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-eng-cond-05",
      difficulty: "advanced",
      prompt:
        "Identify the conditional type: 'If I had known about the meeting, I would have attended.'",
      answer: {
        type: "mcq",
        options: [
          "First conditional",
          "Second conditional",
          "Third conditional",
          "Zero conditional",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Third conditional.",
      steps: [
        s(
          "If + past perfect (had known), would have + participle (attended) → unreal past.",
          "Identify the pattern.",
          "M1",
        ),
        s("This is the third conditional.", "Name it.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Phrasal verbs and idioms                                             */
/* ------------------------------------------------------------------ */

const phrasalVerbs = makeConcept({
  slug: "phrasal-verbs-and-idioms",
  title: "Phrasal verbs and idioms",
  summary:
    "Use common phrasal verbs correctly and recognise idiomatic expressions in context.",
  lesson: {
    objectives: [
      "Define phrasal verbs and give examples",
      "Distinguish separable and inseparable phrasal verbs",
      "Recognise and interpret common idioms",
    ],
    explanation: [
      "Phrasal verbs combine a verb with a particle (preposition or adverb) to create a new meaning: 'look after' = care for, 'turn down' = refuse, 'put off' = postpone. The meaning often cannot be guessed from the individual words.",
      "Separable phrasal verbs allow the object between verb and particle: 'turn the light off' or 'turn off the light' are both correct. Inseparable ones keep verb and particle together: 'look after the baby' (not 'look the baby after').",
      "Idioms are fixed expressions whose meaning differs from the literal words: 'break a leg' = good luck, 'hit the books' = study hard, 'under the weather' = slightly ill. Context usually reveals their meaning.",
    ],
    keyFacts: [
      {
        title: "Phrasal verb",
        statement: "Verb + particle with a new meaning.",
      },
      {
        title: "Separable",
        statement: "Object can go between verb and particle.",
      },
      {
        title: "Inseparable",
        statement: "Verb and particle stay together.",
      },
      {
        title: "Common phrasal verbs",
        statement: "look after, turn down, put off, give up, find out.",
      },
      {
        title: "Idioms",
        statement: "Fixed expressions with figurative meaning.",
      },
    ],
    workedExample: {
      problem: "Use 'put off' correctly: 'She ___ her meeting until Friday.'",
      steps: [
        "'Put off' = postpone.",
        "Object 'her meeting' can go between: 'put her meeting off' or 'put off her meeting'.",
      ],
      answer: "She put off her meeting until Friday.",
    },
    commonMistakes: [
      "Separating inseparable phrasal verbs",
      "Guessing meaning from individual words",
      "Using wrong particle — 'look up' (search) vs 'look after' (care for)",
    ],
    realLifeLink:
      "Phrasal verbs are everywhere in spoken English — 'I'm running late', 'Can you pick up the kids?'",
  },
  principles: [
    {
      kind: "definition",
      title: "Phrasal verb",
      statement:
        "A verb combined with a particle that creates a meaning different from the separate words.",
    },
    {
      kind: "property",
      title: "Separable vs inseparable",
      statement:
        "Separable phrasal verbs allow the object between verb and particle; inseparable do not.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-eng-phrasal-01",
      difficulty: "foundation",
      prompt: "What does the phrasal verb 'look after' mean?",
      answer: {
        type: "text",
        accepted: ["to care for", "take care of", "to look after = care for"],
      },
      finalAnswer: "To care for / take care of.",
      steps: [
        s(
          "'Look after' means to care for someone or something.",
          "Meaning.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-phrasal-02",
      difficulty: "foundation",
      prompt: "What does 'turn down' mean?",
      answer: {
        type: "text",
        accepted: ["to refuse", "reject", "to refuse/reject"],
      },
      finalAnswer: "To refuse or reject.",
      steps: [s("'Turn down' an offer = refuse it.", "Meaning.", "B1")],
    }),
    vq({
      key: "kcse-f3-eng-phrasal-03",
      difficulty: "standard",
      prompt:
        "Is 'put off' separable or inseparable? Give an example with the object 'the meeting'.",
      answer: {
        type: "text",
        accepted: [
          "separable — 'put the meeting off' or 'put off the meeting'",
          "separable; put the meeting off / put off the meeting",
          "separable — both positions correct",
        ],
      },
      finalAnswer:
        "Separable — 'put the meeting off' or 'put off the meeting' are both correct.",
      steps: [
        s(
          "'Put off' is separable — object can go between verb and particle.",
          "Identify separability.",
          "M1",
        ),
        s(
          "Both 'put the meeting off' and 'put off the meeting' are correct.",
          "Show examples.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-phrasal-04",
      difficulty: "standard",
      prompt: "What does the idiom 'under the weather' mean?",
      answer: {
        type: "text",
        accepted: ["slightly ill", "feeling unwell", "a bit sick"],
      },
      finalAnswer: "Slightly ill / feeling unwell.",
      steps: [
        s(
          "It's an idiom — literal meaning is irrelevant.",
          "Idiom recognition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-phrasal-05",
      difficulty: "advanced",
      prompt:
        "Explain why 'I look the baby after' is incorrect but 'I put the book down' is correct.",
      answer: {
        type: "text",
        accepted: [
          "'look after' is inseparable — object can't go between; 'put down' is separable — object can go between",
          "look after is inseparable, put down is separable",
          "inseparable phrasal verbs don't allow object between verb and particle",
        ],
      },
      finalAnswer:
        "'Look after' is inseparable (object can't split it); 'put down' is separable (object can go between).",
      steps: [
        s(
          "'Look after' keeps verb and particle together — inseparable.",
          "First phrasal verb.",
          "M1",
        ),
        s(
          "'Put down' allows the object between — separable.",
          "Second phrasal verb.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Literature: set texts                                                */
/* ------------------------------------------------------------------ */

const literatureSetTexts = makeConcept({
  slug: "literature-set-texts",
  title: "Literature set texts",
  summary:
    "Analyse prescribed texts in prose, poetry and drama — identify themes, characters, settings and literary techniques.",
  lesson: {
    objectives: [
      "Identify themes and characters in prescribed texts",
      "Analyse how setting and plot develop meaning",
      "Recognise literary techniques used by authors",
    ],
    explanation: [
      "KCSE literature papers study prescribed texts — typically a prose novel, a poetry anthology and a play. Analysis requires identifying themes (recurring ideas like love, corruption, tradition vs modernity), characters (protagonist, antagonist, supporting roles) and their development.",
      "Setting establishes time and place and often mirrors the characters' emotional state or social conditions. Plot follows exposition, rising action, climax, falling action and resolution — understanding structure helps interpret meaning.",
      "Literary techniques include imagery, symbolism, irony, foreshadowing, flashback, and narrative voice (first/third person). Recognising these devices reveals how authors create meaning and effect.",
    ],
    keyFacts: [
      {
        title: "Theme",
        statement: "Central idea explored by the text.",
      },
      {
        title: "Character types",
        statement: "Protagonist, antagonist, round vs flat, static vs dynamic.",
      },
      {
        title: "Plot structure",
        statement:
          "Exposition → rising action → climax → falling action → resolution.",
      },
      {
        title: "Literary techniques",
        statement: "Imagery, symbolism, irony, foreshadowing, flashback.",
      },
      {
        title: "Setting",
        statement: "Time and place; often reflects mood or themes.",
      },
    ],
    workedExample: {
      problem: "What is the difference between a round and a flat character?",
      steps: [
        "Round characters are complex, multi-dimensional, change or develop.",
        "Flat characters are one-dimensional, predictable, serve a single purpose.",
      ],
      answer:
        "Round = complex/multi-dimensional; flat = one-dimensional/simple.",
    },
    commonMistakes: [
      "Confusing theme (central idea) with plot (sequence of events)",
      "Summarising instead of analysing — papers require interpretation",
      "Ignoring the historical/cultural context of the text",
    ],
    realLifeLink:
      "Literature study develops critical thinking — the same skills apply to analysing media, speeches and legal arguments.",
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement:
        "The central idea or message a text explores — not just what happens but what it means.",
    },
    {
      kind: "convention",
      title: "Character analysis",
      statement:
        "Examine characters' traits, motivations, development and relationships to the theme.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-eng-lit-01",
      difficulty: "foundation",
      prompt: "Define 'theme' in literature.",
      answer: {
        type: "text",
        accepted: [
          "the central idea or message of a text",
          "the underlying idea explored",
          "main idea the author presents",
        ],
      },
      finalAnswer: "The central idea or message of the text.",
      steps: [
        s(
          "Theme is what the text is about at a deeper level.",
          "Definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-lit-02",
      difficulty: "foundation",
      prompt: "What is the difference between the protagonist and antagonist?",
      answer: {
        type: "text",
        accepted: [
          "protagonist = main character; antagonist = opposes the protagonist",
          "protagonist main hero, antagonist villain/opposer",
          "main character vs opponent",
        ],
      },
      finalAnswer:
        "Protagonist is the main character; antagonist opposes them.",
      steps: [
        s("Protagonist drives the story.", "Define protagonist.", "M1"),
        s("Antagonist creates conflict.", "Define antagonist.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-eng-lit-03",
      difficulty: "standard",
      prompt: "Name the five stages of plot structure in order.",
      answer: {
        type: "text",
        accepted: [
          "exposition, rising action, climax, falling action, resolution",
          "exposition rising action climax falling action resolution",
          "introduction, conflict, climax, resolution",
        ],
      },
      finalAnswer:
        "Exposition → rising action → climax → falling action → resolution.",
      steps: [
        s("Story begins with exposition.", "First stage.", "M1"),
        s(
          "Climax is the turning point; resolution concludes.",
          "Middle and end.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-lit-04",
      difficulty: "standard",
      prompt: "What is 'foreshadowing' in a story?",
      answer: {
        type: "text",
        accepted: [
          "hints or clues about future events",
          "clues that suggest what will happen later",
          "preparing the reader for future events",
        ],
      },
      finalAnswer: "Hints or clues about events that will happen later.",
      steps: [s("It creates anticipation.", "Function.", "B1")],
    }),
    vq({
      key: "kcse-f3-eng-lit-05",
      difficulty: "advanced",
      prompt:
        "Explain how setting can contribute to the theme of a literary text.",
      answer: {
        type: "text",
        accepted: [
          "setting reflects or reinforces the theme — e.g. a corrupt city setting supports themes of decay or moral decline",
          "the physical/social environment mirrors or develops the central idea",
          "setting often symbolises or echoes the theme",
        ],
      },
      finalAnswer:
        "Setting often mirrors or reinforces the theme — the environment reflects the characters' world and central ideas.",
      steps: [
        s(
          "Setting is not just backdrop — it can symbolise or echo themes.",
          "Setting's role.",
          "M1",
        ),
        s(
          "A deteriorating city might symbolise moral decay; a harsh climate might reflect struggle.",
          "Example connection.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Advanced composition                                                 */
/* ------------------------------------------------------------------ */

const advancedWriting = makeConcept({
  slug: "advanced-composition",
  title: "Advanced composition",
  summary:
    "Write effective stories, articles, speeches and responses to literature questions with clear structure and purpose.",
  lesson: {
    objectives: [
      "Structure a story with plot, character and setting",
      "Write a formal article or speech for a specific audience",
      "Answer literature questions with evidence and analysis",
    ],
    explanation: [
      "Story writing requires planning: choose a genre (adventure, romance, mystery), develop characters with motivations, set the scene vividly, and build a plot with conflict and resolution. Show don't tell — use dialogue and description rather than stating emotions.",
      "Articles and speeches need a clear purpose and audience awareness. An article has a headline, introduction, body paragraphs with supporting points, and conclusion. A speech needs an attention-grabbing opening, rhetorical devices (questions, repetition), and a strong call to action.",
      "Literature questions require structured answers: state your point, support with evidence (quotations or references to the text), and analyse how the technique or theme works. Avoid plot summary unless asked — papers test interpretation, not recall.",
    ],
    keyFacts: [
      {
        title: "Story elements",
        statement: "Plot, characters, setting, conflict, resolution.",
      },
      {
        title: "Article structure",
        statement: "Headline → introduction → body → conclusion.",
      },
      {
        title: "Speech devices",
        statement: "Rhetorical questions, repetition, direct address.",
      },
      {
        title: "Literature answers",
        statement: "Point → evidence → analysis — not summary.",
      },
      {
        title: "Show don't tell",
        statement: "Use description and dialogue instead of stating emotions.",
      },
    ],
    workedExample: {
      problem: "What is the difference between a story and an article?",
      steps: [
        "Story: fictional narrative with characters and plot.",
        "Article: factual/informative piece for a publication.",
      ],
      answer:
        "Story = fictional narrative; article = informative/expository writing.",
    },
    commonMistakes: [
      "Writing plot summary instead of analysis in literature answers",
      "Using informal language in formal articles",
      "Forgetting audience — a speech to students differs from one to elders",
    ],
    realLifeLink:
      "Effective writing is a life skill — jobs, proposals and public speaking all require clear structure and audience awareness.",
  },
  principles: [
    {
      kind: "principle",
      title: "Audience awareness",
      statement: "Match tone, vocabulary and structure to the intended reader.",
    },
    {
      kind: "convention",
      title: "PEEL structure",
      statement:
        "Point, Evidence, Explanation, Link — for analytical paragraphs.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-eng-write-01",
      difficulty: "foundation",
      prompt: "Name the five elements of a good story.",
      answer: {
        type: "text",
        accepted: [
          "plot, characters, setting, conflict, resolution",
          "plot characters setting conflict resolution",
          "character plot setting conflict resolution",
        ],
      },
      finalAnswer: "Plot, characters, setting, conflict, resolution.",
      steps: [s("All five are essential.", "Recall elements.", "B1")],
    }),
    vq({
      key: "kcse-f3-eng-write-02",
      difficulty: "foundation",
      prompt: "What is the purpose of a headline in an article?",
      answer: {
        type: "text",
        accepted: [
          "to attract attention and summarise the topic",
          "grabs reader's attention and hints at content",
          "draws readers in and previews the subject",
        ],
      },
      finalAnswer: "To attract attention and preview the topic.",
      steps: [s("Headlines hook readers.", "Purpose.", "B1")],
    }),
    vq({
      key: "kcse-f3-eng-write-03",
      difficulty: "standard",
      prompt:
        "Explain the difference between 'showing' and 'telling' in story writing.",
      answer: {
        type: "text",
        accepted: [
          "showing uses description/dialogue to imply emotions; telling states them directly",
          "show = demonstrate through action/dialogue; tell = state directly",
          "showing is indirect, telling is direct",
        ],
      },
      finalAnswer:
        "Showing implies through description and dialogue; telling states emotions directly.",
      steps: [
        s(
          "'She was angry' = telling; 'She clenched her fists and paced' = showing.",
          "Contrast examples.",
          "M1",
        ),
        s("Showing is more vivid and engaging.", "Effect.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-eng-write-04",
      difficulty: "standard",
      prompt: "What three parts should a literature analysis paragraph have?",
      answer: {
        type: "text",
        accepted: [
          "point, evidence, analysis",
          "statement, quotation, explanation",
          "point evidence analysis",
        ],
      },
      finalAnswer: "Point, evidence, analysis (PEA/PEEL).",
      steps: [
        s("State your point first.", "Point.", "M1"),
        s(
          "Support with evidence from text; then analyse its significance.",
          "Evidence and analysis.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-eng-write-05",
      difficulty: "advanced",
      prompt:
        "Explain why audience awareness matters when writing a speech, giving an example.",
      answer: {
        type: "text",
        accepted: [
          "the same topic needs different language for different audiences — e.g. technical terms for experts vs simple language for children",
          "audience determines tone, vocabulary and examples — a speech to elders differs from one to students",
          "match register and examples to listeners for effectiveness",
        ],
      },
      finalAnswer:
        "Audience determines tone, vocabulary and examples — the same speech must be adapted to connect with listeners.",
      steps: [
        s(
          "Different audiences need different language levels and examples.",
          "Why it matters.",
          "M1",
        ),
        s(
          "A speech to children uses simple words and stories; to professionals uses technical terms.",
          "Example.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 3 English seed, kept separate from CBE grades. */
export const kcseEnglishForm3: GradeSeed = {
  subject: "kcse-english",
  grade: 3,
  strands: [
    {
      slug: "grammar",
      title: "Grammar",
      subStrands: [
        {
          slug: "conditionals-and-subjunctive",
          title: "Conditionals and subjunctive",
          description:
            "Three conditional types, mixed conditionals and the subjunctive mood.",
          concepts: [conditionals],
        },
        {
          slug: "phrasal-verbs-and-idioms",
          title: "Phrasal verbs and idioms",
          description:
            "Common phrasal verbs, separability and idiomatic expressions.",
          concepts: [phrasalVerbs],
        },
      ],
    },
    {
      slug: "literature",
      title: "Literature",
      subStrands: [
        {
          slug: "literature-set-texts",
          title: "Literature set texts",
          description:
            "Themes, characters, plot structure and literary techniques in prescribed texts.",
          concepts: [literatureSetTexts],
        },
      ],
    },
    {
      slug: "writing",
      title: "Writing",
      subStrands: [
        {
          slug: "advanced-composition",
          title: "Advanced composition",
          description:
            "Stories, articles, speeches and analytical literature responses.",
          concepts: [advancedWriting],
        },
      ],
    },
    ...kcseEngF3ExpandA,
    ...kcseEngF3ExpandB,
  ],
};
