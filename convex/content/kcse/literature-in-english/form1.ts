import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseLitF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Literature in English — old 8-4-4 syllabus.
 * Covers: introduction to literature, genres (prose, poetry,
 * drama), literary devices and oral literature. */

/* ------------------------------------------------------------------ */
/* Introduction to literature                                          */
/* ------------------------------------------------------------------ */

const introLit = makeConcept({
  slug: "introduction-to-literature",
  title: "Introduction to literature",
  summary:
    "Define literature, describe its purposes and major genres — prose, poetry and drama.",
  lesson: {
    objectives: [
      "Define literature and describe its purposes",
      "Distinguish prose, poetry and drama",
      "Identify major literary genres",
    ],
    explanation: [
      "Literature is the art of written works — imaginative writing that reflects human experience. It includes novels, poems, plays, short stories, essays and other creative works. Literature serves multiple purposes: entertainment, education, cultural preservation, social commentary and personal reflection.",
      "Literature is classified into genres — categories based on form and content. Major genres: prose (novels, short stories — written in paragraphs), poetry (verse — rhythm, imagery, concentrated language), drama (plays — performed on stage), and non-fiction (essays, biographies, memoirs). Each genre has distinct conventions and techniques.",
      "Literature reflects society and culture — capturing values, conflicts, beliefs and human experience. It helps readers understand different perspectives, develop empathy and critical thinking. Great literature transcends time and place — universal themes of love, loss, power, justice and identity resonate across cultures.",
    ],
    keyFacts: [
      {
        title: "Literature",
        statement: "Imaginative written works reflecting human experience.",
      },
      {
        title: "Genres",
        statement:
          "Prose, poetry, drama, non-fiction — categories by form and content.",
      },
      {
        title: "Purposes",
        statement:
          "Entertainment, education, cultural preservation, social commentary.",
      },
    ],
    workedExample: {
      problem:
        "Classify each work by genre: 'Things Fall Apart' (novel), 'Ode to a Nightingale' (poem), 'The Merchant of Venice' (play), 'Long Walk to Freedom' (autobiography).",
      steps: [
        "Novel = prose; poem = poetry.",
        "Play = drama; autobiography = non-fiction prose.",
      ],
      answer:
        "Prose (novel), poetry (poem), drama (play), non-fiction (autobiography).",
    },
    commonMistakes: [
      "Confusing prose and poetry — prose is paragraphs, poetry is verse",
      "Thinking drama is only reading — it's meant to be performed",
      "Believing literature is only fiction — includes non-fiction too",
    ],
    realLifeLink:
      "Kenyan literature — Ngugi wa Thiong'o, Meja Mwangi — reflects African experience and challenges colonial narratives.",
  },
  principles: [
    {
      kind: "definition",
      title: "Literature",
      statement: "Imaginative written works reflecting human experience.",
    },
    {
      kind: "definition",
      title: "Genre",
      statement:
        "Category of literature based on form and content — prose, poetry, drama.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-lit-intro-1",
      difficulty: "foundation",
      prompt: "Literature is best defined as:",
      answer: {
        type: "mcq",
        options: [
          "Only novels",
          "Imaginative written works reflecting human experience",
          "Only poetry",
          "Textbooks only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Imaginative written works reflecting human experience",
      steps: [
        s(
          "Literature = imaginative writing — novels, poems, plays, essays.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-intro-2",
      difficulty: "foundation",
      prompt: "Which is an example of drama?",
      answer: {
        type: "mcq",
        options: ["Novel", "Poem", "Play", "Essay"],
        correctIndex: 2,
      },
      finalAnswer: "Play",
      steps: [
        s(
          "Drama = plays meant to be performed; prose = paragraphs; poetry = verse.",
          "Match genre.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-intro-3",
      difficulty: "standard",
      prompt: "State two purposes of literature.",
      answer: {
        type: "text",
        accepted: [
          "Entertainment",
          "Education",
          "Cultural preservation",
          "Social commentary",
          "Personal reflection",
        ],
      },
      finalAnswer:
        "Any two: entertainment; education; cultural preservation; social commentary; personal reflection.",
      steps: [
        s(
          "Literature entertains and educates — developing understanding.",
          "Entertainment and education.",
          "A1",
        ),
        s(
          "It preserves culture and provides social commentary — reflecting society.",
          "Cultural purposes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-intro-4",
      difficulty: "standard",
      prompt: "Explain how literature reflects society.",
      answer: {
        type: "text",
        accepted: [
          "Captures values, conflicts and beliefs",
          "Reflects social issues and challenges",
          "Preserves cultural heritage",
          "Provides social commentary",
        ],
      },
      finalAnswer:
        "Literature captures values, conflicts and beliefs — reflecting and commenting on society.",
      steps: [
        s(
          "Literature mirrors society's values, conflicts and beliefs.",
          "Reflection function.",
          "A1",
        ),
        s(
          "It preserves culture and comments on social issues — shaping and reflecting society.",
          "Cultural function.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Prose                                                               */
/* ------------------------------------------------------------------ */

const prose = makeConcept({
  slug: "prose",
  title: "Prose",
  summary:
    "Describe prose fiction — novels, short stories, elements of narrative and prose techniques.",
  lesson: {
    objectives: [
      "Define prose and its forms",
      "Describe elements of narrative fiction",
      "Explain prose techniques — plot, character, setting, theme",
    ],
    explanation: [
      "Prose is ordinary written language in paragraphs — novels and short stories are prose fiction. A novel is a long narrative work; a short story is a brief narrative focusing on a single incident or character. Prose allows detailed character development, complex plots and realistic settings.",
      "Elements of narrative: plot (sequence of events — exposition, rising action, climax, falling action, resolution), character (protagonist, antagonist, supporting characters — flat or round), setting (time, place, atmosphere), theme (central message), point of view (first person, third person limited/omniscient) and conflict (internal/external).",
      "Prose techniques: dialogue (conversation between characters), description (detailed portrayal of settings/characters), imagery (appeals to senses), symbolism (objects representing ideas), foreshadowing (hints of future events) and irony (contrast between expectation and reality). These techniques create depth and engagement.",
    ],
    keyFacts: [
      {
        title: "Prose",
        statement:
          "Ordinary written language in paragraphs — novels, short stories.",
      },
      {
        title: "Plot elements",
        statement:
          "Exposition, rising action, climax, falling action, resolution.",
      },
      {
        title: "Conflict",
        statement:
          "Internal (within character) or external (against others/circumstances).",
      },
    ],
    workedExample: {
      problem:
        "Identify the plot element: the detective discovers the killer's identity.",
      steps: [
        "Discovery of truth = climax — highest tension point.",
        "This is where conflict peaks and resolution begins.",
      ],
      answer:
        "Climax — the point of highest tension where the central conflict peaks.",
    },
    commonMistakes: [
      "Confusing plot and story — plot is structured events, story is sequence",
      "Thinking theme is the same as plot — theme is the message",
      "Believing point of view doesn't matter — it shapes reader experience",
    ],
    realLifeLink:
      "Kenyan novels like 'Weep Not, Child' by Ngugi explore colonialism through narrative prose.",
  },
  principles: [
    {
      kind: "definition",
      title: "Prose fiction",
      statement: "Narrative writing in paragraphs — novels, short stories.",
    },
    {
      kind: "definition",
      title: "Theme",
      statement: "Central message or insight of a literary work.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-lit-prose-1",
      difficulty: "foundation",
      prompt: "Prose is written in:",
      answer: {
        type: "mcq",
        options: ["Verse", "Paragraphs", "Lines", "Stanzas"],
        correctIndex: 1,
      },
      finalAnswer: "Paragraphs",
      steps: [
        s(
          "Prose = ordinary language in paragraphs; poetry = verse.",
          "Match form.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-prose-2",
      difficulty: "foundation",
      prompt: "The climax of a story is:",
      answer: {
        type: "mcq",
        options: [
          "The beginning",
          "The middle",
          "The highest tension point",
          "The ending",
        ],
        correctIndex: 2,
      },
      finalAnswer: "The highest tension point",
      steps: [
        s(
          "Climax = point of highest tension — turning point of plot.",
          "Match plot element.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-prose-3",
      difficulty: "standard",
      prompt: "State two elements of narrative fiction.",
      answer: {
        type: "text",
        accepted: [
          "Plot",
          "Character",
          "Setting",
          "Theme",
          "Point of view",
          "Conflict",
        ],
      },
      finalAnswer:
        "Any two: plot; character; setting; theme; point of view; conflict.",
      steps: [
        s(
          "Plot, character and setting are core narrative elements.",
          "Structural elements.",
          "A1",
        ),
        s(
          "Theme, point of view and conflict add depth and meaning.",
          "Thematic elements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-prose-4",
      difficulty: "standard",
      prompt: "Explain the difference between internal and external conflict.",
      answer: {
        type: "text",
        accepted: [
          "Internal = within character (feelings, choices)",
          "External = against outside forces (people, nature, society)",
          "Both drive plot and character development",
          "Internal often more psychologically complex",
        ],
      },
      finalAnswer:
        "Internal conflict is within a character; external is against outside forces — both drive plot.",
      steps: [
        s(
          "Internal conflict = psychological struggle within character.",
          "Internal definition.",
          "A1",
        ),
        s(
          "External conflict = struggle against people, nature or society.",
          "External definition.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Poetry                                                              */
/* ------------------------------------------------------------------ */

const poetry = makeConcept({
  slug: "poetry",
  title: "Poetry",
  summary:
    "Describe the elements and techniques of poetry — rhythm, rhyme, imagery, metaphor and figurative language.",
  lesson: {
    objectives: [
      "Define poetry and describe its features",
      "Explain rhythm, rhyme, meter and stanza structure",
      "Describe figurative language — metaphor, simile, personification",
    ],
    explanation: [
      "Poetry is imaginative writing in verse — concentrated language using rhythm, imagery and sound patterns. Unlike prose, poetry compresses meaning — every word carries weight. Features: stanzas (groups of lines), line breaks, rhythm (pattern of stressed/unstressed syllables), rhyme (repetition of sounds), and meter (measured rhythm pattern).",
      "Figurative language makes poetry vivid: metaphor (direct comparison — 'life is a journey'), simile (comparison with 'like/as' — 'brave as a lion'), personification (giving human traits to non-human — 'the wind whispered'), hyperbole (exaggeration — 'I've told you a million times'), alliteration (repeated initial sounds — 'silent, still night'), and onomatopoeia (sound words — 'buzz', 'crash').",
      "Imagery appeals to senses — visual, auditory, tactile, olfactory, gustatory — creating vivid mental pictures. Symbolism uses objects to represent ideas — dove = peace, rose = love. Theme is the poem's central message. Understanding poetry requires attention to sound, structure and imagery — not just literal meaning.",
    ],
    keyFacts: [
      {
        title: "Poetry features",
        statement:
          "Verse, stanzas, rhythm, rhyme, meter — concentrated language.",
      },
      {
        title: "Metaphor vs simile",
        statement:
          "Metaphor = direct comparison; simile = 'like/as' comparison.",
      },
      {
        title: "Imagery",
        statement: "Language appealing to senses — creating mental pictures.",
      },
    ],
    workedExample: {
      problem: "Identify the figurative device: 'The stars danced in the sky.'",
      steps: [
        "Stars don't literally dance — personification.",
        "Giving human action to non-human objects.",
      ],
      answer: "Personification — stars given human action (dancing).",
    },
    commonMistakes: [
      "Confusing metaphor and simile — metaphor is direct, simile uses 'like/as'",
      "Thinking poetry is only about rhyme — many poems don't rhyme",
      "Reading literally — figurative language requires interpretation",
    ],
    realLifeLink:
      "Kenyan poetry — 'The Ode to a Nightingale', oral praise poetry — uses rich imagery rooted in African tradition.",
  },
  principles: [
    {
      kind: "definition",
      title: "Poetry",
      statement:
        "Imaginative writing in verse using rhythm, imagery and concentrated language.",
    },
    {
      kind: "definition",
      title: "Imagery",
      statement: "Language appealing to the senses — creating mental pictures.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-lit-poetry-1",
      difficulty: "foundation",
      prompt: "Poetry differs from prose because it uses:",
      answer: {
        type: "mcq",
        options: [
          "Paragraphs",
          "Verse with rhythm and imagery",
          "Dialogue only",
          "Long sentences",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Verse with rhythm and imagery",
      steps: [
        s(
          "Poetry = verse — concentrated language, rhythm, imagery.",
          "Match form.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-poetry-2",
      difficulty: "foundation",
      prompt: "'Her smile was a sunrise' is an example of:",
      answer: {
        type: "mcq",
        options: ["Simile", "Metaphor", "Personification", "Hyperbole"],
        correctIndex: 1,
      },
      finalAnswer: "Metaphor",
      steps: [
        s(
          "Direct comparison without 'like/as' — metaphor.",
          "Match device.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-poetry-3",
      difficulty: "standard",
      prompt: "State two features of poetry.",
      answer: {
        type: "text",
        accepted: [
          "Verse (lines and stanzas)",
          "Rhythm",
          "Rhyme",
          "Imagery",
          "Figurative language",
          "Concentrated language",
        ],
      },
      finalAnswer:
        "Any two: verse; rhythm; rhyme; imagery; figurative language; concentrated language.",
      steps: [
        s(
          "Verse structure — lines, stanzas, line breaks.",
          "Form features.",
          "A1",
        ),
        s(
          "Rhythm, rhyme, imagery and figurative language create poetic effect.",
          "Language features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-poetry-4",
      difficulty: "standard",
      prompt: "Explain the difference between metaphor and simile.",
      answer: {
        type: "text",
        accepted: [
          "Metaphor = direct comparison ('life is a journey')",
          "Simile = comparison with 'like' or 'as'",
          "Both compare unlike things",
          "Metaphor is more direct; simile more explicit",
        ],
      },
      finalAnswer:
        "Metaphor directly states one thing is another; simile compares using 'like' or 'as'.",
      steps: [
        s(
          "Metaphor: 'Her smile was a sunrise' — direct equation.",
          "Metaphor example.",
          "A1",
        ),
        s(
          "Simile: 'Her smile was like a sunrise' — explicit comparison.",
          "Simile example.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Drama                                                               */
/* ------------------------------------------------------------------ */

const drama = makeConcept({
  slug: "drama",
  title: "Drama",
  summary:
    "Describe drama as a genre — plays, structure, characters and performance elements.",
  lesson: {
    objectives: [
      "Define drama and its characteristics",
      "Describe play structure — acts, scenes, dialogue",
      "Explain performance elements — stage directions, casting",
    ],
    explanation: [
      "Drama is literature meant to be performed — plays written in dialogue and stage directions. Unlike prose and poetry, drama is collaborative — written by playwright, performed by actors, experienced by audience. Major forms: tragedy (serious, ends in catastrophe — death), comedy (humorous, ends happily), tragicomedy (mix of both), and history plays.",
      "Play structure: divided into acts (major divisions) and scenes (subdivisions). Elements: dialogue (character speech), stage directions (instructions for actors — movement, tone), soliloquy (character speaks alone — revealing inner thoughts), aside (character speaks to audience — others don't hear), and plot structure similar to prose (exposition, rising action, climax, resolution).",
      "Characters in drama: protagonist (main character), antagonist (opposes protagonist), supporting characters. Unlike prose, drama reveals character through dialogue and action — not narrator description. Performance elements: casting, set design, costumes, lighting, sound, directing — all contribute to meaning. Drama is immediate and communal — audience shares experience in real time.",
    ],
    keyFacts: [
      {
        title: "Drama",
        statement: "Literature meant to be performed — plays.",
      },
      {
        title: "Tragedy vs comedy",
        statement: "Tragedy ends in catastrophe; comedy ends happily.",
      },
      {
        title: "Soliloquy",
        statement: "Character speaks alone — revealing inner thoughts.",
      },
    ],
    workedExample: {
      problem: "How does drama differ from prose in revealing character?",
      steps: [
        "Prose uses narrator description.",
        "Drama uses dialogue and action — shown, not told.",
        "Audience infers character from speech and behaviour.",
      ],
      answer:
        "Drama reveals character through dialogue and action — audience infers from performance, not narrator description.",
    },
    commonMistakes: [
      "Reading plays like novels — must consider performance",
      "Ignoring stage directions — they guide interpretation",
      "Confusing soliloquy and aside — soliloquy is alone, aside is to audience",
    ],
    realLifeLink:
      "Kenyan drama — 'The Trial of Dedan Kimathi', 'I Will Marry When I Want' — reflects social issues through performance.",
  },
  principles: [
    {
      kind: "definition",
      title: "Drama",
      statement:
        "Literature meant to be performed — plays written in dialogue and stage directions.",
    },
    {
      kind: "definition",
      title: "Soliloquy",
      statement: "Character speaks alone on stage — revealing inner thoughts.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-lit-drama-1",
      difficulty: "foundation",
      prompt: "Drama is literature that is:",
      answer: {
        type: "mcq",
        options: [
          "Read silently",
          "Performed on stage",
          "Written in verse",
          "Non-fiction",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Performed on stage",
      steps: [
        s(
          "Drama = plays meant to be performed — collaborative art.",
          "Match genre.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-drama-2",
      difficulty: "foundation",
      prompt: "A soliloquy is when a character:",
      answer: {
        type: "mcq",
        options: [
          "Speaks to another character",
          "Speaks alone revealing thoughts",
          "Addresses the audience",
          "Sings a song",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Speaks alone revealing thoughts",
      steps: [
        s(
          "Soliloquy = character alone on stage revealing inner thoughts.",
          "Match term.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-drama-3",
      difficulty: "standard",
      prompt: "State two differences between tragedy and comedy.",
      answer: {
        type: "text",
        accepted: [
          "Tragedy ends in catastrophe; comedy ends happily",
          "Tragedy is serious; comedy is humorous",
          "Tragedy involves suffering; comedy involves laughter",
          "Tragedy protagonist falls; comedy protagonist triumphs",
        ],
      },
      finalAnswer:
        "Tragedy is serious ending in catastrophe; comedy is humorous ending happily.",
      steps: [
        s(
          "Tragedy = serious, ends in catastrophe — protagonist's fall.",
          "Tragedy features.",
          "A1",
        ),
        s(
          "Comedy = humorous, ends happily — problems resolved.",
          "Comedy features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-drama-4",
      difficulty: "standard",
      prompt: "Explain how drama reveals character differently from prose.",
      answer: {
        type: "text",
        accepted: [
          "Through dialogue and action — shown not told",
          "Audience infers from performance",
          "No narrator description",
          "Character revealed through speech patterns and behaviour",
        ],
      },
      finalAnswer:
        "Drama reveals character through dialogue and action — audience infers from performance rather than narrator description.",
      steps: [
        s(
          "No narrator in drama — character revealed through what they say and do.",
          "Dramatic technique.",
          "A1",
        ),
        s(
          "Audience interprets character from performance — speech, movement, interaction.",
          "Audience role.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Oral literature                                                     */
/* ------------------------------------------------------------------ */

const oralLiterature = makeConcept({
  slug: "oral-literature",
  title: "Oral literature",
  summary:
    "Describe African oral literature — genres, features and cultural significance.",
  lesson: {
    objectives: [
      "Define oral literature and its characteristics",
      "Describe genres — folktales, proverbs, riddles, praise poetry",
      "Explain oral literature's cultural significance",
    ],
    explanation: [
      "Oral literature is literature transmitted orally — stories, songs, proverbs, riddles preserved through speech and memory, not writing. Predates written literature — existed before writing systems. Features: performance-based (voice, gesture, audience participation), communal (created and owned by community), formulaic (repeated patterns aid memory), and traditional (passed through generations).",
      "Genres: folktales (narrative stories — trickster tales, pourquoi tales), proverbs (wisdom sayings — 'unity is strength'), riddles (puzzles testing wit), praise poetry (songs honouring heroes/chiefs), songs (lullabies, work songs, ceremonial songs), and epics (long narrative poems — Sundiata, Mwindo). Each serves cultural functions — education, entertainment, social cohesion.",
      "Oral literature preserves cultural identity — transmitting values, history, beliefs and wisdom across generations. It educates children in cultural norms, provides entertainment, resolves disputes (proverbs in mediation), and honours heroes. Many written African literature draws on oral traditions — oral and written literature are complementary, not opposed.",
    ],
    keyFacts: [
      {
        title: "Oral literature",
        statement:
          "Literature transmitted orally — stories, songs, proverbs, riddles.",
      },
      {
        title: "Folktales",
        statement: "Narrative stories — trickster tales, pourquoi tales.",
      },
      {
        title: "Proverbs",
        statement: "Wisdom sayings — transmitting cultural knowledge.",
      },
    ],
    workedExample: {
      problem: "Why is oral literature important for cultural preservation?",
      steps: [
        "Transmits values, history and wisdom across generations.",
        "Educates children in cultural norms.",
        "Provides communal identity and cohesion.",
      ],
      answer:
        "Oral literature preserves cultural identity — transmitting values, history and wisdom through generations.",
    },
    commonMistakes: [
      "Thinking oral literature is inferior — it's sophisticated and ancient",
      "Confusing oral and written — complementary traditions",
      "Ignoring audience participation — oral literature is communal",
    ],
    realLifeLink:
      "Kenyan communities still use proverbs in daily life — 'unity is strength' guides community decisions.",
  },
  principles: [
    {
      kind: "definition",
      title: "Oral literature",
      statement:
        "Literature transmitted orally — stories, songs, proverbs, riddles.",
    },
    {
      kind: "principle",
      title: "Cultural preservation",
      statement:
        "Oral literature preserves values, history and identity across generations.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-lit-oral-1",
      difficulty: "foundation",
      prompt: "Oral literature is transmitted through:",
      answer: {
        type: "mcq",
        options: ["Writing", "Speech and memory", "Print", "Internet"],
        correctIndex: 1,
      },
      finalAnswer: "Speech and memory",
      steps: [
        s(
          "Oral literature = transmitted orally — speech and memory, not writing.",
          "Match transmission method.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-oral-2",
      difficulty: "foundation",
      prompt: "Which is an example of oral literature?",
      answer: {
        type: "mcq",
        options: ["Novel", "Proverb", "Textbook", "Essay"],
        correctIndex: 1,
      },
      finalAnswer: "Proverb",
      steps: [
        s(
          "Proverbs are oral literature — wisdom sayings transmitted orally.",
          "Identify oral genre.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-oral-3",
      difficulty: "standard",
      prompt: "State two genres of oral literature.",
      answer: {
        type: "text",
        accepted: [
          "Folktales",
          "Proverbs",
          "Riddles",
          "Praise poetry",
          "Songs",
          "Epics",
        ],
      },
      finalAnswer:
        "Any two: folktales; proverbs; riddles; praise poetry; songs; epics.",
      steps: [
        s(
          "Folktales and proverbs are major oral genres.",
          "Narrative and wisdom genres.",
          "A1",
        ),
        s(
          "Riddles, praise poetry, songs and epics also belong to oral tradition.",
          "Other genres.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-lit-oral-4",
      difficulty: "standard",
      prompt: "Explain two functions of oral literature in African societies.",
      answer: {
        type: "text",
        accepted: [
          "Preserve cultural values and history",
          "Educate children in cultural norms",
          "Provide entertainment",
          "Resolve disputes through proverbs",
          "Honour heroes and leaders",
        ],
      },
      finalAnswer:
        "Oral literature preserves culture, educates children, entertains and mediates disputes — maintaining social cohesion.",
      steps: [
        s(
          "Preserves values and history — transmitting culture across generations.",
          "Preservation function.",
          "A1",
        ),
        s(
          "Educates children, provides entertainment and mediates disputes.",
          "Social functions.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseLitF1: GradeSeed = {
  subject: "kcse-literature-in-english",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-literature",
      title: "Introduction to Literature",
      subStrands: [
        {
          slug: "introduction-to-literature",
          title: "Introduction to literature",
          description: "Definition, purposes and major genres.",
          concepts: [introLit],
        },
      ],
    },
    {
      slug: "genres",
      title: "Genres",
      subStrands: [
        {
          slug: "prose",
          title: "Prose",
          description:
            "Novels, short stories, narrative elements and techniques.",
          concepts: [prose],
        },
        {
          slug: "poetry",
          title: "Poetry",
          description: "Verse, rhythm, imagery and figurative language.",
          concepts: [poetry],
        },
        {
          slug: "drama",
          title: "Drama",
          description: "Plays, structure, characters and performance elements.",
          concepts: [drama],
        },
      ],
    },
    {
      slug: "oral-literature",
      title: "Oral Literature",
      subStrands: [
        {
          slug: "oral-literature",
          title: "Oral literature",
          description:
            "African oral genres, features and cultural significance.",
          concepts: [oralLiterature],
        },
      ],
    },
    ...kcseLitF1Extra,
  ],
};
