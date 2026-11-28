import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseLitF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Literature in English — old 8-4-4 syllabus.
 * Covers: study of prescribed novels, plays and poetry,
 * character analysis, themes and social commentary. */

/* ------------------------------------------------------------------ */
/* Novel study                                                         */
/* ------------------------------------------------------------------ */

const novelStudy = makeConcept({
  slug: "novel-study",
  title: "Novel study",
  summary:
    "Analyse novels systematically — plot, character, theme, setting and social context.",
  lesson: {
    objectives: [
      "Analyse novel structure and plot development",
      "Study character development and relationships",
      "Identify themes and social commentary",
    ],
    explanation: [
      "Novel analysis examines how the work creates meaning. Structure: chapters, plot arcs (exposition, rising action, climax, falling action, resolution), narrative voice (first/third person), and pacing. Novels develop characters over time — tracking change, growth, relationships and conflicts.",
      "Character study: protagonist (main character — often undergoes transformation), antagonist (opposes protagonist), supporting characters (reveal protagonist or provide contrast). Characterisation through dialogue, action, description and authorial comment. Relationships reveal character — friendships, family, romantic, antagonistic. Character development shows how people change through experience.",
      "Themes are central ideas — love, betrayal, colonialism, identity, justice, corruption, tradition vs modernity. Kenyan novels often explore colonialism's legacy, urban-rural divide, gender roles, corruption and cultural change. Setting matters — physical (Kenyan landscapes, urban slums), social (class, tribe, gender), temporal (historical period). Social commentary critiques society — novels as mirrors and critics.",
    ],
    keyFacts: [
      {
        title: "Protagonist",
        statement: "Main character — often undergoes transformation.",
      },
      {
        title: "Themes in Kenyan novels",
        statement: "Colonialism, identity, corruption, tradition vs modernity.",
      },
      {
        title: "Social commentary",
        statement: "Novels critique society — mirrors and critics of culture.",
      },
    ],
    workedExample: {
      problem: "In 'Things Fall Apart', how does Okonkwo's character develop?",
      steps: [
        "Starts as tragic hero — proud, ambitious, traditional.",
        "Colonialism disrupts his world — clan breaks down.",
        "His resistance leads to tragedy — suicide.",
      ],
      answer:
        "Okonkwo transforms from proud traditionalist to tragic figure — his resistance against colonialism leads to destruction.",
    },
    commonMistakes: [
      "Summarising plot without analysing — must interpret meaning",
      "Ignoring context — novels reflect historical/social reality",
      "Treating characters as fixed — they develop through experience",
    ],
    realLifeLink:
      "Ngugi wa Thiong'o's 'Weep Not, Child' explores colonialism's impact on Kenyan family — social commentary through novel.",
  },
  principles: [
    {
      kind: "definition",
      title: "Protagonist",
      statement: "Main character in a novel — often undergoes development.",
    },
    {
      kind: "principle",
      title: "Social commentary",
      statement:
        "Novels reflect and critique society — revealing cultural truths.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-lit-novel-1",
      difficulty: "foundation",
      prompt: "The protagonist in a novel is:",
      answer: {
        type: "mcq",
        options: [
          "The villain",
          "The main character",
          "The narrator",
          "A minor character",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The main character",
      steps: [
        s(
          "Protagonist = main character — drives plot and development.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-novel-2",
      difficulty: "foundation",
      prompt: "Themes in Kenyan novels often include:",
      answer: {
        type: "mcq",
        options: [
          "Only romance",
          "Colonialism and identity",
          "Only adventure",
          "Space exploration",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Colonialism and identity",
      steps: [
        s(
          "Kenyan novels explore colonialism, identity, corruption, tradition vs modernity.",
          "Match theme.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-novel-3",
      difficulty: "standard",
      prompt: "State two aspects of character development in novels.",
      answer: {
        type: "text",
        accepted: [
          "Characters change through experience",
          "Relationships reveal character",
          "Dialogue and action show personality",
          "Conflict drives development",
        ],
      },
      finalAnswer:
        "Any two: change through experience; relationships reveal character; dialogue/action; conflict drives development.",
      steps: [
        s(
          "Characters develop through experience — learning, growth, change.",
          "Development process.",
          "A1",
        ),
        s(
          "Relationships and conflicts reveal and shape character.",
          "Revelation methods.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-novel-4",
      difficulty: "standard",
      prompt: "Explain how setting contributes to a novel's meaning.",
      answer: {
        type: "text",
        accepted: [
          "Physical setting creates atmosphere",
          "Social setting reflects class, tribe, gender",
          "Temporal setting provides historical context",
          "Setting shapes character and plot",
        ],
      },
      finalAnswer:
        "Setting (physical, social, temporal) creates atmosphere, reflects context and shapes character and plot.",
      steps: [
        s(
          "Physical setting creates mood and atmosphere.",
          "Physical setting.",
          "A1",
        ),
        s(
          "Social and temporal settings provide context — shaping meaning.",
          "Social/temporal setting.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Play study                                                          */
/* ------------------------------------------------------------------ */

const playStudy = makeConcept({
  slug: "play-study",
  title: "Play study",
  summary:
    "Analyse plays systematically — dramatic structure, character, dialogue and themes.",
  lesson: {
    objectives: [
      "Analyse dramatic structure and plot",
      "Study character through dialogue and action",
      "Identify themes and social commentary in plays",
    ],
    explanation: [
      "Play analysis examines dramatic elements. Structure: prologue (opening speech setting context), acts and scenes, plot (exposition, rising action, climax, falling action, resolution), and dramatic techniques (soliloquy, aside, monologue, stage directions). Unlike novels, plays are meant to be performed — analysis considers staging, audience and dramatic effect.",
      "Character in plays: revealed through dialogue (speech patterns, vocabulary, tone reveal personality), action (what characters do), and relationships (interactions reveal dynamics). Protagonist drives action; antagonist opposes. Unlike prose, characters are 'shown' not 'told' — audience interprets from performance. Character development may be less detailed than novels but equally significant.",
      "Themes in plays: social commentary (critique of society), moral lessons, human nature, power struggles, love, betrayal, justice. Kenyan plays often address colonialism, corruption, gender inequality, family conflicts and cultural change. Dramatic techniques create effect — suspense, irony, comedy, tragedy. Context matters — historical, cultural, political background shapes interpretation.",
    ],
    keyFacts: [
      {
        title: "Prologue",
        statement: "Opening speech — sets context and introduces themes.",
      },
      {
        title: "Character revelation",
        statement:
          "Through dialogue, action and stage directions — shown not told.",
      },
      {
        title: "Dramatic effect",
        statement:
          "Suspense, irony, comedy, tragedy — creating audience response.",
      },
    ],
    workedExample: {
      problem:
        "How does Shakespeare's 'The Merchant of Venice' use Shylock's character?",
      steps: [
        "Shylock = antagonist — demanding pound of flesh.",
        "Dialogue reveals his grievances — antisemitism context.",
        "Complex character — victim and villain simultaneously.",
      ],
      answer:
        "Shylock is complex antagonist — his demand for pound of flesh reveals both his vindictiveness and society's prejudice against him.",
    },
    commonMistakes: [
      "Reading plays like novels — must consider performance",
      "Ignoring stage directions — they guide interpretation",
      "Missing dramatic techniques — soliloquy, aside, irony",
    ],
    realLifeLink:
      "Kenyan plays like 'I Will Marry When I Want' by Ngugi critique neocolonialism — social commentary through drama.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prologue",
      statement: "Opening speech in a play — sets context and themes.",
    },
    {
      kind: "principle",
      title: "Dramatic effect",
      statement:
        "Plays create emotional and intellectual response through performance techniques.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-lit-play-1",
      difficulty: "foundation",
      prompt: "A prologue in a play is:",
      answer: {
        type: "mcq",
        options: [
          "The ending",
          "Opening speech setting context",
          "A character",
          "A scene break",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Opening speech setting context",
      steps: [
        s(
          "Prologue = opening speech — introduces themes and context.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-play-2",
      difficulty: "foundation",
      prompt: "Characters in plays are revealed through:",
      answer: {
        type: "mcq",
        options: [
          "Narrator description",
          "Dialogue and action",
          "Author's comments",
          "Set design",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Dialogue and action",
      steps: [
        s(
          "Drama shows character through dialogue, action and stage directions.",
          "Match method.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-play-3",
      difficulty: "standard",
      prompt: "State two dramatic techniques and their effects.",
      answer: {
        type: "text",
        accepted: [
          "Soliloquy — reveals inner thoughts",
          "Aside — addresses audience directly",
          "Irony — contrast between expectation and reality",
          "Suspense — creates tension",
          "Stage directions — guide performance",
        ],
      },
      finalAnswer:
        "Any two: soliloquy (inner thoughts); aside (audience); irony; suspense; stage directions.",
      steps: [
        s(
          "Soliloquy reveals inner thoughts; aside addresses audience directly.",
          "Speech techniques.",
          "A1",
        ),
        s(
          "Irony creates contrast; suspense builds tension.",
          "Effect techniques.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-play-4",
      difficulty: "standard",
      prompt: "Explain how social commentary appears in plays.",
      answer: {
        type: "text",
        accepted: [
          "Critique of society through characters and plot",
          "Exposing social problems — corruption, injustice",
          "Challenging cultural norms",
          "Reflecting contemporary issues",
        ],
      },
      finalAnswer:
        "Plays critique society through characters and plot — exposing corruption, injustice and challenging norms.",
      steps: [
        s(
          "Characters and situations expose social problems — corruption, injustice.",
          "Critique method.",
          "A1",
        ),
        s(
          "Plays challenge cultural norms and reflect contemporary issues.",
          "Commentary function.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Poetry study                                                        */
/* ------------------------------------------------------------------ */

const poetryStudy = makeConcept({
  slug: "poetry-study",
  title: "Poetry study",
  summary:
    "Study prescribed poems — structure, imagery, themes and poetic techniques in depth.",
  lesson: {
    objectives: [
      "Analyse poem structure and form",
      "Study imagery, symbolism and figurative language",
      "Identify themes and contextual significance",
    ],
    explanation: [
      "Poetry study examines poems in depth. Structure: stanzas (verses), rhyme scheme (ABAB, AABB), meter (rhythm pattern), line breaks, and poetic forms (sonnet, ode, elegy, haiku). Form contributes to meaning — sonnets have 14 lines, odes celebrate, elegies mourn.",
      "Imagery and figurative language: imagery appeals to senses — visual, auditory, tactile, olfactory, gustatory. Symbolism uses objects for ideas — 'rose' = love, 'darkness' = evil, 'light' = hope. Metaphor, simile, personification, hyperbole, alliteration create vivid effects. Sound devices: alliteration, assonance, consonance, onomatopoeia.",
      "Themes: love, loss, nature, identity, social justice, politics, faith, mortality. Context matters — historical, cultural, biographical background shapes interpretation. African poetry often explores identity, colonialism, tradition vs modernity, and social issues. Understanding poetry requires attention to sound, structure, imagery and context — not just literal meaning.",
    ],
    keyFacts: [
      {
        title: "Poetic forms",
        statement: "Sonnet, ode, elegy, haiku — each with conventions.",
      },
      {
        title: "Symbolism",
        statement:
          "Objects representing abstract ideas — rose=love, darkness=evil.",
      },
      {
        title: "Themes in African poetry",
        statement: "Identity, colonialism, tradition, social justice.",
      },
    ],
    workedExample: {
      problem: "How does form contribute to meaning in a sonnet?",
      steps: [
        "Sonnet = 14 lines, specific rhyme scheme.",
        "Volta (turn) in final lines shifts meaning.",
        "Constrained form intensifies expression.",
      ],
      answer:
        "Sonnet's 14-line structure and volta create concentrated meaning — form intensifies the poem's message.",
    },
    commonMistakes: [
      "Ignoring form — structure contributes to meaning",
      "Missing symbolism — objects carry abstract meaning",
      "Ignoring context — historical/cultural background matters",
    ],
    realLifeLink:
      "David Rubadiri's 'An African Elegy' mourns lost African culture — theme of identity and colonialism through imagery.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sonnet",
      statement:
        "14-line poem with specific rhyme scheme — often with volta (turn).",
    },
    {
      kind: "definition",
      title: "Symbolism",
      statement: "Concrete objects representing abstract ideas in poetry.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-lit-poetry-1",
      difficulty: "foundation",
      prompt: "A sonnet has how many lines?",
      answer: {
        type: "mcq",
        options: ["10", "12", "14", "16"],
        correctIndex: 2,
      },
      finalAnswer: "14",
      steps: [
        s(
          "Sonnet = 14 lines — Shakespearean or Petrarchan form.",
          "Recall form.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-poetry-2",
      difficulty: "foundation",
      prompt: "Symbolism in poetry means:",
      answer: {
        type: "mcq",
        options: [
          "Literal meaning only",
          "Objects representing abstract ideas",
          "Rhyme patterns",
          "Line breaks",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Objects representing abstract ideas",
      steps: [
        s(
          "Symbolism = concrete objects representing abstract concepts.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-poetry-3",
      difficulty: "standard",
      prompt: "State two poetic forms and their purposes.",
      answer: {
        type: "text",
        accepted: [
          "Sonnet — 14 lines, love or philosophical themes",
          "Ode — celebrates or honours subject",
          "Elegy — mourns the dead",
          "Haiku — brief nature meditation",
        ],
      },
      finalAnswer:
        "Any two: sonnet (love/philosophy); ode (celebration); elegy (mourning); haiku (nature).",
      steps: [
        s(
          "Sonnet = 14 lines for love/philosophical themes.",
          "Sonnet purpose.",
          "A1",
        ),
        s(
          "Ode celebrates; elegy mourns; haiku meditations on nature.",
          "Other forms.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-poetry-4",
      difficulty: "standard",
      prompt: "Explain how context affects interpretation of African poetry.",
      answer: {
        type: "text",
        accepted: [
          "Colonial history shapes themes",
          "Cultural traditions influence imagery",
          "Social issues reflected in poems",
          "Without context, meaning may be missed",
        ],
      },
      finalAnswer:
        "Colonial history, cultural traditions and social issues shape African poetry — context essential for interpretation.",
      steps: [
        s(
          "Colonial history and cultural traditions shape themes and imagery.",
          "Historical context.",
          "A1",
        ),
        s(
          "Social issues — identity, injustice — reflected in poems.",
          "Social context.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Themes and social commentary                                        */
/* ------------------------------------------------------------------ */

const themesCommentary = makeConcept({
  slug: "themes-and-commentary",
  title: "Themes and social commentary",
  summary:
    "Identify major themes in literature and analyse how works comment on society.",
  lesson: {
    objectives: [
      "Identify major literary themes",
      "Analyse social commentary in literature",
      "Evaluate literature's role in society",
    ],
    explanation: [
      "Major literary themes: love and relationships, loss and grief, identity and belonging, power and corruption, justice and injustice, tradition vs modernity, colonialism and post-colonialism, gender roles, poverty and inequality, faith and spirituality. Themes recur across genres and cultures — universal human concerns.",
      "Social commentary: literature critiques society — exposing corruption, injustice, prejudice, hypocrisy. Novels, plays and poems challenge norms, raise awareness, and propose alternatives. African literature often critiques colonialism, neocolonialism, corruption, gender inequality and cultural erosion. Literature as mirror — reflecting society back to itself.",
      "Literature's role in society: preserves culture, educates, entertains, challenges, inspires change. Writers as social critics — giving voice to the voiceless, questioning power, imagining alternatives. Literature can subvert dominant narratives — reclaiming African stories from colonial perspectives. Great literature transcends entertainment — it shapes consciousness and society.",
    ],
    keyFacts: [
      {
        title: "Major themes",
        statement:
          "Love, loss, identity, power, justice, tradition, colonialism.",
      },
      {
        title: "Social commentary",
        statement:
          "Literature critiques society — corruption, injustice, prejudice.",
      },
      {
        title: "Literature's role",
        statement: "Preserves culture, educates, challenges, inspires change.",
      },
    ],
    workedExample: {
      problem: "How does 'I Will Marry When I Want' comment on society?",
      steps: [
        "Play critiques neocolonialism and cultural erosion.",
        "Characters represent different responses to change.",
        "Satire exposes social problems.",
      ],
      answer:
        "The play critiques neocolonialism and cultural erosion — using satire to expose social problems.",
    },
    commonMistakes: [
      "Identifying themes without evidence — must support with examples",
      "Ignoring social context — literature reflects society",
      "Thinking literature is only entertainment — it comments on society",
    ],
    realLifeLink:
      "Ngugi wa Thiong'o writes in Gikuyu to decolonise literature — reclaiming African voice and culture.",
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement: "Central idea or message of a literary work.",
    },
    {
      kind: "principle",
      title: "Social commentary",
      statement:
        "Literature reflects and critiques society — exposing problems and inspiring change.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-lit-theme-1",
      difficulty: "foundation",
      prompt: "A theme in literature is:",
      answer: {
        type: "mcq",
        options: [
          "The plot",
          "Central idea or message",
          "The setting",
          "The genre",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Central idea or message",
      steps: [
        s(
          "Theme = central idea — what the work is about beyond plot.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-theme-2",
      difficulty: "foundation",
      prompt: "Social commentary in literature means:",
      answer: {
        type: "mcq",
        options: [
          "Only entertainment",
          "Critiquing society through writing",
          "Reporting news",
          "Writing history",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Critiquing society through writing",
      steps: [
        s(
          "Social commentary = literature critiquing society — exposing problems.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-theme-3",
      difficulty: "standard",
      prompt: "State two major themes in African literature.",
      answer: {
        type: "text",
        accepted: [
          "Colonialism and its legacy",
          "Identity and belonging",
          "Corruption and injustice",
          "Tradition vs modernity",
          "Gender roles",
        ],
      },
      finalAnswer:
        "Any two: colonialism; identity; corruption; tradition vs modernity; gender roles.",
      steps: [
        s(
          "Colonialism and its legacy is a major African literary theme.",
          "Historical theme.",
          "A1",
        ),
        s(
          "Identity, corruption, tradition and gender are also major themes.",
          "Social themes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-lit-theme-4",
      difficulty: "standard",
      prompt: "Explain literature's role as social critic.",
      answer: {
        type: "text",
        accepted: [
          "Exposes social problems — corruption, injustice",
          "Challenges cultural norms",
          "Gives voice to the voiceless",
          "Questions power structures",
          "Proposes alternatives",
        ],
      },
      finalAnswer:
        "Literature critiques society — exposing problems, challenging norms, giving voice to voiceless and questioning power.",
      steps: [
        s(
          "Literature exposes corruption and injustice — making problems visible.",
          "Exposure function.",
          "A1",
        ),
        s(
          "It challenges norms and gives voice to marginalised groups.",
          "Challenge function.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseLitF3: GradeSeed = {
  subject: "kcse-literature-in-english",
  grade: 3,
  strands: [
    {
      slug: "genre-studies",
      title: "Genre Studies",
      subStrands: [
        {
          slug: "novel-study",
          title: "Novel study",
          description:
            "Plot, character, theme, setting and social context in novels.",
          concepts: [novelStudy],
        },
        {
          slug: "play-study",
          title: "Play study",
          description:
            "Dramatic structure, character, dialogue and themes in plays.",
          concepts: [playStudy],
        },
        {
          slug: "poetry-study",
          title: "Poetry study",
          description: "Structure, imagery, symbolism and themes in poems.",
          concepts: [poetryStudy],
        },
      ],
    },
    {
      slug: "themes-and-commentary",
      title: "Themes and Commentary",
      subStrands: [
        {
          slug: "themes-and-commentary",
          title: "Themes and social commentary",
          description:
            "Major themes, social critique and literature's role in society.",
          concepts: [themesCommentary],
        },
      ],
    },
    ...kcseLitF3Extra,
  ],
};
