import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Literature in English — expansion                      */
/* Covers: poetry forms, drama elements, prose genres and literary     */
/* devices in detail.                                                  */
/* ------------------------------------------------------------------ */

const poetryForms = makeConcept({
  slug: "poetry-forms-and-structure",
  title: "Poetry forms and structure",
  summary:
    "Describe the main forms of poetry — sonnet, haiku, ballad, ode, free verse — and poetic structure.",
  lesson: {
    objectives: [
      "Identify major poetic forms",
      "Describe structure of sonnets and other forms",
      "Analyse rhythm, rhyme and metre",
    ],
    explanation: [
      "Poetry takes many forms. Sonnet — 14 lines, traditionally iambic pentameter, with rhyme scheme (Shakespearean: ABAB CDCD EFEF GG; Petrarchan: ABBA ABBA CDECDE). Haiku — Japanese form, 3 lines of 5-7-5 syllables, nature imagery, moment of insight. Ballad — narrative poem meant to be sung, quatrains (ABCB or ABAB), often folk tales. Ode — formal lyric celebrating a subject (Keats' 'Ode to a Nightingale'). Elegy — mournful poem for the dead. Epic — long narrative poem of heroic deeds (Homer's Iliad, Paradise Lost).",
      "Free verse — poetry without regular metre or rhyme — popular in modern poetry; relies on imagery and rhythm of speech. Blank verse — unrhymed iambic pentameter — Shakespeare's dramatic medium. Lyric — short emotional poem expressing feeling. Dramatic monologue — speaker reveals character through speech (Browning's 'My Last Duchess').",
      "Structure elements: metre (rhythmic pattern of stressed/unstressed syllables — iambic pentameter = da-DUM × 5), rhyme (end rhyme, internal rhyme, slant rhyme), stanza (verse paragraph — couplet, tercet, quatrain, octave), refrain (repeated line/phrase), caesura (pause mid-line), enjambment (line running into next). Analysing these reveals how poets craft meaning.",
    ],
    keyFacts: [
      {
        title: "Sonnet",
        statement: "14 lines — Shakespearean (ABAB...) or Petrarchan.",
      },
      {
        title: "Haiku",
        statement: "3 lines, 5-7-5 syllables — nature and insight.",
      },
      {
        title: "Free verse",
        statement: "Poetry without regular metre or rhyme.",
      },
    ],
    workedExample: {
      problem: "What distinguishes a Shakespearean sonnet?",
      steps: [
        "14 lines, iambic pentameter.",
        "Rhyme scheme ABAB CDCD EFEF GG.",
      ],
      answer:
        "Shakespearean sonnet: 14 lines, iambic pentameter, three quatrains + couplet (ABAB CDCD EFEF GG).",
    },
    commonMistakes: [
      "Confusing sonnet and haiku — sonnet is 14 lines, haiku is 3",
      "Thinking all poetry rhymes — free verse doesn't",
    ],
    realLifeLink:
      "Kenyan poets like Ngũgĩ wa Thiong'o and Micere Mugo write in both traditional and free verse forms.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sonnet",
      statement: "14-line poem with strict rhyme and metre.",
    },
    {
      kind: "definition",
      title: "Free verse",
      statement: "Poetry without regular metre or rhyme scheme.",
    },
  ],
  questions: [
    q1(
      "kclit-f1-x1-01",
      "foundation",
      "A Shakespearean sonnet has:",
      mcq(["10 lines", "14 lines", "3 lines", "Unlimited lines"], 1),
      "14 lines",
      ["Sonnet = 14 lines fixed.", "Match form."],
    ),
    q1(
      "kclit-f1-x1-02",
      "foundation",
      "A haiku has how many lines?",
      mcq(["2", "3", "5", "14"], 1),
      "3",
      ["Haiku = 3 lines of 5-7-5 syllables.", "Match form."],
    ),
    q1(
      "kclit-f1-x1-03",
      "standard",
      "State the rhyme scheme of a Shakespearean sonnet.",
      text([
        "ABAB CDCD EFEF GG",
        "ABBA ABBA CDECDE",
        "AAAA AAAA AAAA",
        "No fixed scheme",
      ]),
      "ABAB CDCD EFEF GG",
      ["Three quatrains + final couplet.", "Match scheme."],
    ),
    bq({
      key: "kclit-f1-x1-04",
      difficulty: "standard",
      prompt: "What is free verse?",
      answer: text([
        "Poetry without regular metre or rhyme",
        "Poetry with strict rhyme scheme",
        "Spoken word only",
        "Song lyrics only",
      ]),
      finalAnswer:
        "Free verse = poetry without regular metre or rhyme — relies on imagery and natural rhythm.",
      steps: [
        ["Free verse lacks fixed metre/rhyme.", "Definition.", "B1"],
        ["Modern poets favour it for flexibility.", "Use.", "A1"],
      ],
    }),
    q1(
      "kclit-f1-x1-05",
      "standard",
      "An elegy is:",
      mcq(
        [
          "A love poem",
          "A mournful poem for the dead",
          "A comic poem",
          "A war poem",
        ],
        1,
      ),
      "A mournful poem for the dead",
      ["Elegy = lament for the dead.", "Match form."],
    ),
  ],
});

const dramaElements = makeConcept({
  slug: "elements-of-drama",
  title: "Elements of drama",
  summary:
    "Describe the elements of drama — plot, character, conflict, dialogue, stage directions and dramatic techniques.",
  lesson: {
    objectives: [
      "Identify elements of drama",
      "Describe plot structure in drama",
      "Explain dramatic techniques and devices",
    ],
    explanation: [
      "Drama elements: plot (sequence of events — exposition, rising action, climax, falling action, denouement), character (protagonist, antagonist, supporting — revealed through dialogue and action), conflict (struggle — internal vs external: person vs person, society, nature, self), dialogue (speech revealing character and advancing plot), setting (time, place — often minimal in drama), stage directions (instructions for actors — movement, tone), and theme (underlying message).",
      "Dramatic techniques: soliloquy (character alone revealing inner thoughts — Hamlet's 'To be or not to be'), aside (brief remark to audience unheard by other characters), monologue (long speech by one character), dialogue (conversation between characters), dramatic irony (audience knows what characters don't — creates tension), flashback (scene from past), foreshadowing (hints at future events), climax (turning point of maximum tension), denouement (resolution).",
      "Structure: plays typically follow five-act structure or three-act structure. Exposition introduces characters and situation; rising action builds tension through complications; climax is the turning point; falling action shows consequences; denouement resolves conflict. Understanding these elements helps analyse plays — Shakespeare's tragedies, modern plays, and Kenyan drama.",
    ],
    keyFacts: [
      {
        title: "Soliloquy",
        statement: "Character alone revealing inner thoughts.",
      },
      {
        title: "Dramatic irony",
        statement: "Audience knows what characters don't.",
      },
      { title: "Climax", statement: "Turning point of maximum tension." },
    ],
    workedExample: {
      problem: "What is a soliloquy?",
      steps: [
        "Character speaks alone on stage.",
        "Reveals inner thoughts to audience.",
      ],
      answer:
        "Soliloquy = speech by a character alone, revealing private thoughts to the audience (e.g. Hamlet).",
    },
    commonMistakes: [
      "Confusing soliloquy and monologue — soliloquy is alone, monologue can have listeners",
      "Missing dramatic irony — audience knows more than characters",
    ],
    realLifeLink:
      "Kenyan plays and school productions use these same dramatic techniques — soliloquy, irony, climax.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soliloquy",
      statement: "Speech by a character alone revealing inner thoughts.",
    },
    {
      kind: "definition",
      title: "Dramatic irony",
      statement: "When audience knows what characters don't.",
    },
  ],
  questions: [
    q1(
      "kclit-f1-x1-06",
      "foundation",
      "A soliloquy is:",
      mcq(
        [
          "Two characters talking",
          "A character speaking alone revealing thoughts",
          "A song in a play",
          "Stage directions",
        ],
        1,
      ),
      "A character speaking alone revealing thoughts",
      ["Soliloquy = alone on stage, inner thoughts.", "Match term."],
    ),
    q1(
      "kclit-f1-x1-07",
      "foundation",
      "The climax of a play is:",
      mcq(
        [
          "The beginning",
          "The turning point of maximum tension",
          "The end",
          "A quiet scene",
        ],
        1,
      ),
      "The turning point of maximum tension",
      ["Climax = peak of conflict.", "Match element."],
    ),
    q1(
      "kclit-f1-x1-08",
      "standard",
      "State two types of conflict in drama.",
      text([
        "Person vs person",
        "Person vs society",
        "Person vs nature",
        "Person vs self",
        "Internal conflict",
        "External conflict",
      ]),
      "Any two.",
      ["Conflict drives drama — internal and external.", "List types."],
    ),
    bq({
      key: "kclit-f1-x1-09",
      difficulty: "standard",
      prompt: "Explain dramatic irony with an example.",
      answer: text([
        "Audience knows something characters don't",
        "Creates tension and humour",
        "Example: audience knows the villain is disguised",
      ]),
      finalAnswer:
        "Dramatic irony = audience knows what characters don't — creates tension.",
      steps: [
        [
          "Dramatic irony = audience advantage over characters.",
          "Define.",
          "B1",
        ],
        ["It creates tension or humour.", "Effect.", "A1"],
      ],
    }),
    q1(
      "kclit-f1-x1-10",
      "standard",
      "Stage directions tell actors:",
      mcq(
        [
          "What to say",
          "How to move, speak, and behave",
          "The plot",
          "The theme",
        ],
        1,
      ),
      "How to move, speak, and behave",
      ["Stage directions guide performance.", "Match element."],
    ),
  ],
});

const proseGenres = makeConcept({
  slug: "prose-genres",
  title: "Prose genres",
  summary:
    "Describe the main prose genres — novel, short story, essay, biography, autobiography, travel writing.",
  lesson: {
    objectives: [
      "Identify major prose genres",
      "Differentiate novel and short story",
      "Describe non-fiction prose forms",
    ],
    explanation: [
      "Prose genres divide into fiction and non-fiction. Fiction: novel (long prose narrative — developed characters, complex plot, multiple themes — e.g. 'Things Fall Apart', 'Half of a Yellow Sun'), short story (brief narrative — single incident, limited characters — e.g. 'The Lottery', Kenyan stories by Ngũgĩ), novella (between — longer than story, shorter than novel), fable (moral tale with animals — 'The Tortoise and the Birds'), myth (sacred traditional stories explaining origins), legend (heroic tales — possibly based on fact), fairy tale (magic and happy endings).",
      "Non-fiction prose: essay (short piece on a subject — formal/informal), biography (life story of another person — researched), autobiography (own life story), travel writing (accounts of journeys — places, people, experiences), memoir (personal recollections), journalism (news reporting), speech (formal address), letter (personal/formal correspondence). Each genre has conventions — biography uses research and third person; autobiography first person; essay argues or explores a topic.",
      "Understanding genres helps readers approach texts appropriately — novels need attention to plot/character/theme; essays to argument; biographies to factual accuracy. Genre conventions also guide writers — choosing form shapes what can be said. Kenyan literature includes novels (Ngũgĩ, Mwangi), short stories (East African anthologies), essays and autobiographies.",
    ],
    keyFacts: [
      {
        title: "Novel",
        statement: "Long prose fiction — developed plot and characters.",
      },
      {
        title: "Short story",
        statement: "Brief narrative — single incident, few characters.",
      },
      {
        title: "Autobiography",
        statement: "Non-fiction — author's own life story.",
      },
    ],
    workedExample: {
      problem: "How does a novel differ from a short story?",
      steps: [
        "Novel = long, complex plot, many characters.",
        "Short story = brief, single incident, few characters.",
      ],
      answer:
        "Novels are long with developed plots/characters; short stories are brief with single incidents.",
    },
    commonMistakes: [
      "Confusing biography and autobiography — biography is about another person",
      "Thinking all prose is fiction — essays, biographies are non-fiction",
    ],
    realLifeLink:
      "Kenyan writers produce novels, short stories, memoirs — 'Born a Crime' by Trevor Noah is a celebrated autobiography.",
  },
  principles: [
    {
      kind: "definition",
      title: "Novel",
      statement:
        "Long work of prose fiction with developed plot and characters.",
    },
    {
      kind: "definition",
      title: "Autobiography",
      statement: "Non-fiction account of the author's own life.",
    },
  ],
  questions: [
    q1(
      "kclit-f1-x1-11",
      "foundation",
      "A novel is:",
      mcq(
        [
          "A short poem",
          "A long work of prose fiction",
          "A biography",
          "A play",
        ],
        1,
      ),
      "A long work of prose fiction",
      ["Novel = extended prose narrative.", "Match genre."],
    ),
    q1(
      "kclit-f1-x1-12",
      "foundation",
      "An autobiography is:",
      mcq(
        [
          "About another person",
          "The author's own life story",
          "A fictional account",
          "A travel guide",
        ],
        1,
      ),
      "The author's own life story",
      ["Autobiography = self-written life story.", "Match genre."],
    ),
    q1(
      "kclit-f1-x1-13",
      "standard",
      "State two differences between a novel and short story.",
      text([
        "Novel is longer",
        "Novel has complex plot/multiple characters",
        "Short story has single incident/few characters",
        "Novel develops themes over time",
        "Short story is brief",
      ]),
      "Any two.",
      [
        "Length, plot complexity, character development differ.",
        "List differences.",
      ],
    ),
    bq({
      key: "kclit-f1-x1-14",
      difficulty: "standard",
      prompt: "Differentiate biography and autobiography.",
      answer: text([
        "Biography = life of another person; Autobiography = own life",
        "Both are fiction",
        "Both are third person",
        "Biography is shorter",
      ]),
      finalAnswer:
        "Biography recounts another's life (researched); autobiography recounts the author's own life (first person).",
      steps: [
        ["Biography = written about someone else.", "Biography.", "B1"],
        [
          "Autobiography = written by the subject about themselves.",
          "Autobiography.",
          "A1",
        ],
      ],
    }),
    q1(
      "kclit-f1-x1-15",
      "standard",
      "A fable typically features:",
      mcq(
        [
          "Real people",
          "Animals with moral lessons",
          "Historical events",
          "Scientific facts",
        ],
        1,
      ),
      "Animals with moral lessons",
      [
        "Fables use animals to teach morals — e.g. tortoise stories.",
        "Match genre.",
      ],
    ),
  ],
});

const literaryDevices = makeConcept({
  slug: "literary-devices-deep",
  title: "Literary devices in detail",
  summary:
    "Describe literary devices — metaphor, simile, personification, alliteration, onomatopoeia, hyperbole, irony — with examples.",
  lesson: {
    objectives: [
      "Identify figurative language devices",
      "Distinguish between similar devices",
      "Analyse effect of devices on meaning",
    ],
    explanation: [
      "Figurative language creates effects beyond literal meaning. Metaphor — direct comparison: 'Her voice is music' (voice IS music). Simile — comparison using 'like' or 'as': 'as brave as a lion'. Personification — giving human qualities to non-human: 'the wind whispered', 'the sun smiled'. These three core devices enrich description and meaning.",
      "Sound devices: alliteration — repeated initial sounds ('Peter Piper picked'); consonance — repeated consonant sounds within words; assonance — repeated vowel sounds ('how now brown cow'); onomatopoeia — words mimicking sounds ('buzz', 'bang', 'hiss'); rhyme — repeated ending sounds; rhythm — pattern of stressed/unstressed syllables. Sound devices create music, mood and emphasis.",
      "Other devices: hyperbole — deliberate exaggeration ('I've told you a million times'); understatement — saying less than meant ('a bit cold' in a blizzard); irony — saying opposite of meant (verbal), situation contradicting expectation (situational), audience knowledge exceeding characters (dramatic); symbolism — object representing abstract idea (dove = peace); imagery — language appealing to senses; juxtaposition — placing contrasts together; repetition — repeating words/phrases for emphasis.",
    ],
    keyFacts: [
      {
        title: "Metaphor vs simile",
        statement: "Metaphor = direct ('is'); simile = 'like/as'.",
      },
      {
        title: "Personification",
        statement: "Human qualities given to non-human things.",
      },
      {
        title: "Onomatopoeia",
        statement: "Words mimicking sounds — 'buzz', 'bang'.",
      },
    ],
    workedExample: {
      problem: "Identify the device: 'The thunder grumbled angrily.'",
      steps: [
        "Thunder can't grumble — human quality given.",
        "This is personification.",
      ],
      answer: "Personification — human action/feeling attributed to thunder.",
    },
    commonMistakes: [
      "Confusing metaphor and simile — metaphor has no 'like/as'",
      "Missing sound devices — listen for repeated sounds",
    ],
    realLifeLink:
      "Kenyan songs and poems use these devices — analysing them deepens appreciation of Kiswahili and English literature.",
  },
  principles: [
    {
      kind: "definition",
      title: "Metaphor",
      statement: "Direct comparison — 'X is Y' without 'like/as'.",
    },
    {
      kind: "definition",
      title: "Personification",
      statement: "Giving human qualities to non-human things.",
    },
    {
      kind: "definition",
      title: "Onomatopoeia",
      statement: "Words that imitate sounds.",
    },
  ],
  questions: [
    q1(
      "kclit-f1-x1-16",
      "foundation",
      "'Her voice is music' is a:",
      mcq(["Simile", "Metaphor", "Personification", "Hyperbole"], 1),
      "Metaphor",
      ["Direct comparison without 'like/as'.", "Match device."],
    ),
    q1(
      "kclit-f1-x1-17",
      "foundation",
      "'As brave as a lion' is a:",
      mcq(["Metaphor", "Simile", "Personification", "Alliteration"], 1),
      "Simile",
      ["Comparison using 'as'.", "Match device."],
    ),
    q1(
      "kclit-f1-x1-18",
      "standard",
      "Name two sound devices.",
      text([
        "Alliteration",
        "Onomatopoeia",
        "Assonance",
        "Consonance",
        "Rhyme",
        "Rhythm",
      ]),
      "Any two.",
      ["Sound devices create musical effects.", "List devices."],
    ),
    bq({
      key: "kclit-f1-x1-19",
      difficulty: "standard",
      prompt: "Distinguish metaphor from personification with examples.",
      answer: text([
        "Metaphor: direct comparison ('life is a journey'); Personification: human traits to non-human ('the trees danced')",
        "Both are the same",
        "Metaphor uses 'like'; personification uses 'as'",
      ]),
      finalAnswer:
        "Metaphor = direct comparison ('X is Y'); personification = human qualities to non-human ('wind whispered').",
      steps: [
        ["Metaphor = X is Y comparison.", "Metaphor.", "B1"],
        [
          "Personification = human traits to objects/nature.",
          "Personification.",
          "A1",
        ],
      ],
    }),
    q1(
      "kclit-f1-x1-20",
      "standard",
      "Onomatopoeia means:",
      mcq(
        [
          "Repeated sounds",
          "Words mimicking sounds",
          "Hidden meaning",
          "Exaggeration",
        ],
        1,
      ),
      "Words mimicking sounds",
      ["Onomatopoeia = sound words like 'buzz', 'hiss'.", "Match device."],
    ),
  ],
});

export const kcseLitF1Extra: StrandSeed[] = [
  {
    slug: "extra-literature",
    title: "Extra Literature",
    subStrands: [
      {
        slug: "poetry-forms",
        title: "Poetry forms",
        description:
          "Sonnet, haiku, ballad, ode, free verse and poetic structure.",
        concepts: [poetryForms],
      },
      {
        slug: "drama-elements",
        title: "Elements of drama",
        description:
          "Plot, character, conflict, dialogue and dramatic techniques.",
        concepts: [dramaElements],
      },
      {
        slug: "prose-genres",
        title: "Prose genres",
        description:
          "Novel, short story, essay, biography, autobiography, travel writing.",
        concepts: [proseGenres],
      },
      {
        slug: "literary-devices",
        title: "Literary devices",
        description: "Metaphor, simile, personification, sound devices, irony.",
        concepts: [literaryDevices],
      },
    ],
  },
];
