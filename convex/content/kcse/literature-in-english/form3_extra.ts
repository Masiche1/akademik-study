import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Literature in English — expansion.
 * Covers: prose set texts, drama set texts, poetry forms and
 * literary criticism approaches. */

const proseSetTexts = makeConcept({
  slug: "prose-set-texts",
  title: "Prose set texts",
  summary:
    "Analyse prescribed prose texts — themes, characters, style and context for KCSE.",
  lesson: {
    objectives: [
      "Analyse major prose set texts",
      "Identify themes and characterisation",
      "Evaluate the author's style and context",
    ],
    explanation: [
      "KCSE prose set texts vary by school but common ones include: 'The River Between' by Ngugi wa Thiong'o (tradition vs Christianity — Waiyaki torn between two worlds; prophecy of the woman and the stranger; themes of cultural conflict, education, colonialism); 'A Grain of Wheat' by Ngugi (Mugo's guilt, Kihika's martyrdom, colonial Kenya, land alienation); 'The Green Grass Running Water' / 'Coming to Birth' by Marjorie Oludhe Macgoye; 'The Orphan Boy' — autobiographical narratives; 'The Black Hermit' is drama. Novels in English syllabus study requires knowing plot, characters, themes, setting, style and historical context.",
      "Key analytical approaches: theme — central ideas (e.g. 'The River Between': the prophecy, cultural conflict, education as liberation/colonisation); character — traits and development (Waiyaki idealistic → disillusioned; Mugo guilt-ridden → redeemed); setting — physical and social (ridged landscape symbolising divided communities); style — narration, imagery, symbolism, irony (Ngugi's use of Kikuyu proverbs, nature imagery); context — colonial Kenya, independence struggle, Mau Mau.",
      "Essay strategies: know the text well — plot, characters, quotes; structure essays — introduction (title, author, context), body (theme paragraphs with evidence), conclusion; use quotations to support points — short, relevant extracts; compare texts when required — similarities/differences in theme, style, context; avoid plot summary — analyse, don't narrate; write clearly — formal academic English, paragraphs, coherent argument.",
    ],
    keyFacts: [
      {
        title: "The River Between",
        statement: "Ngugi — tradition vs Christianity, Waiyaki.",
      },
      {
        title: "A Grain of Wheat",
        statement: "Ngugi — colonial Kenya, guilt, land.",
      },
      {
        title: "Analysis",
        statement: "Theme, character, setting, style, context.",
      },
    ],
    workedExample: {
      problem: "What is the central conflict in 'The River Between'?",
      steps: [
        "Two ridges — Makuyu (Christian) and Kameno (traditional).",
        "Waiyaki caught between cultures — prophecy fails.",
      ],
      answer:
        "Cultural conflict — traditional Kikuyu vs Christian colonial values.",
    },
    commonMistakes: [
      "Plot summary instead of analysis",
      "Ignoring historical context of colonial Kenya",
    ],
    realLifeLink:
      "Ngugi's works reflect Kenya's colonial experience — studied for historical insight.",
  },
  principles: [
    {
      kind: "definition",
      title: "Set text",
      statement: "Prescribed work for examination.",
    },
    {
      kind: "principle",
      title: "Theme",
      statement: "Central idea explored through plot and characters.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f3-x1-01",
      "foundation",
      "'The River Between' was written by:",
      mcq(
        [
          "Chinua Achebe",
          "Ngugi wa Thiong'o",
          "Wole Soyinka",
          "Ngugi wa Mirii",
        ],
        1,
      ),
      "Ngugi wa Thiong'o",
      ["Kenya's most famous novelist.", "Match author."],
    ),
    q1(
      "kc-lit-f3-x1-02",
      "foundation",
      "The two ridges in 'The River Between' represent:",
      mcq(
        [
          "Rich and poor",
          "Christian and traditional communities",
          "Urban and rural",
          "East and West",
        ],
        1,
      ),
      "Christian and traditional communities",
      ["Makuyu (Christian) vs Kameno (traditional).", "Match symbol."],
    ),
    q1(
      "kc-lit-f3-x1-03",
      "standard",
      "Waiyaki in 'The River Between' is:",
      mcq(
        [
          "A chief",
          "A young man torn between two cultures",
          "A missionary",
          "A farmer",
        ],
        1,
      ),
      "A young man torn between two cultures",
      ["Idealistic student seeking unity.", "Match character."],
    ),
    q1(
      "kc-lit-f3-x1-04",
      "standard",
      "Name two themes in 'A Grain of Wheat'.",
      text([
        "Colonialism and land alienation",
        "Guilt and redemption",
        "Mau Mau and independence struggle",
        "Corruption",
        "Love and betrayal",
        "Tradition vs modernity",
      ]),
      "Any two.",
      ["Ngugi's novel explores colonial trauma.", "List themes."],
    ),
    q1(
      "kc-lit-f3-x1-05",
      "standard",
      "In literary analysis, 'setting' refers to:",
      mcq(
        [
          "Only the plot",
          "Physical and social environment of the story",
          "The ending",
          "The author's life",
        ],
        1,
      ),
      "Physical and social environment of the story",
      ["Setting includes time, place, social context.", "Match term."],
    ),
  ],
});

const dramaSetTexts = makeConcept({
  slug: "drama-set-texts",
  title: "Drama set texts",
  summary:
    "Analyse prescribed plays — plot, characters, themes, dramatic techniques and performance.",
  lesson: {
    objectives: [
      "Analyse major drama set texts",
      "Identify dramatic techniques",
      "Evaluate themes and characterisation",
    ],
    explanation: [
      "KCSE drama set texts include: 'The Black Hermit' by Ngugi wa Thiong'o (prophecy of the saviour — a child born of a virgin will destroy evil; the Black Hermit = colonialism/evil; themes of prophecy, corruption, betrayal); 'The Successor' by John Ruganda (power struggle — President Museveni-like dictator vs opposition; themes of dictatorship, corruption, betrayal); 'Three Suitcases' by Micere Mugo (theft of Kenyan cultural artefacts — repatriation, cultural identity); 'The Trading Ground' by Francis Imbuga (Kenyan society's moral decay — 'there are no villains in this play, only victims' — corruption, unemployment, drug abuse).",
      "Dramatic techniques: plot structure (exposition, rising action, climax, falling action, denouement); character types (protagonist, antagonist, foil, stock characters); dialogue (subtext — what characters mean vs say; dramatic irony — audience knows more than characters); stage directions; soliloquy and aside; chorus; flashback; symbolism in set and props; dramatic unity (Aristotle — single action, time, place). Plays must be 'performed' — consider staging, audience response, actor interpretation.",
      "Essay strategies: know the play's plot thoroughly; analyse themes through character actions and dialogue; discuss dramatic techniques — how the playwright creates effects; compare plays if required; use quotations — dialogue lines, stage directions; relate to context — colonial/post-colonial Kenya, political satire, social criticism; write about performance — how the play would be staged, audience reaction.",
    ],
    keyFacts: [
      {
        title: "The Black Hermit",
        statement: "Ngugi — prophecy, colonialism, corruption.",
      },
      {
        title: "The Successor",
        statement: "Ruganda — dictatorship, power struggle.",
      },
      {
        title: "Three Suitcases",
        statement: "Mugo — cultural artefacts, identity.",
      },
    ],
    workedExample: {
      problem: "What is dramatic irony?",
      steps: [
        "Audience knows something characters don't.",
        "Creates tension and humour.",
      ],
      answer:
        "When audience has information characters lack — creates suspense.",
    },
    commonMistakes: [
      "Treating plays like novels — ignore stage and performance",
      "Ignoring dramatic techniques — subtext, irony, symbolism",
    ],
    realLifeLink:
      "Kenyan plays often satirise politics — 'The Successor' reflects real African dictatorships.",
  },
  principles: [
    {
      kind: "definition",
      title: "Dramatic irony",
      statement: "Audience knows more than characters.",
    },
    {
      kind: "principle",
      title: "Subtext",
      statement: "Hidden meaning beneath dialogue.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f3-x1-06",
      "foundation",
      "'The Black Hermit' was written by:",
      mcq(
        ["John Ruganda", "Ngugi wa Thiong'o", "Micere Mugo", "Francis Imbuga"],
        1,
      ),
      "Ngugi wa Thiong'o",
      ["Play about prophecy and colonialism.", "Match author."],
    ),
    q1(
      "kc-lit-f3-x1-07",
      "foundation",
      "'The Successor' by John Ruganda is about:",
      mcq(
        [
          "Cultural theft",
          "Dictatorship and power struggle",
          "Family conflict",
          "Love triangle",
        ],
        1,
      ),
      "Dictatorship and power struggle",
      ["Political satire on African leaders.", "Match theme."],
    ),
    q1(
      "kc-lit-f3-x1-08",
      "standard",
      "Dramatic irony occurs when:",
      mcq(
        [
          "Characters know secrets",
          "Audience knows more than characters",
          "Everyone knows everything",
          "No one knows anything",
        ],
        1,
      ),
      "Audience knows more than characters",
      ["Creates tension — audience awaits discovery.", "Match term."],
    ),
    q1(
      "kc-lit-f3-x1-09",
      "standard",
      "Name two dramatic techniques used in plays.",
      text([
        "Soliloquy — character speaks alone",
        "Aside — brief remark to audience",
        "Stage directions",
        "Flashback",
        "Chorus",
        "Subtext",
        "Dramatic irony",
      ]),
      "Any two.",
      ["Plays use many techniques for effect.", "List techniques."],
    ),
    q1(
      "kc-lit-f3-x1-10",
      "standard",
      "'Three Suitcases' by Micere Mugo deals with:",
      mcq(
        [
          "Theft of Kenyan cultural artefacts",
          "Business deals",
          "Political elections",
          "Family secrets",
        ],
        1,
      ),
      "Theft of Kenyan cultural artefacts",
      ["Theme of cultural identity and repatriation.", "Match theme."],
    ),
  ],
});

const poetryForms = makeConcept({
  slug: "poetry-forms-analysis",
  title: "Poetry forms and analysis",
  summary:
    "Analyse poetry forms — sonnet, ode, elegy, ballad — and poetic devices in depth.",
  lesson: {
    objectives: [
      "Identify major poetry forms",
      "Analyse poetic devices in depth",
      "Interpret poems in their historical context",
    ],
    explanation: [
      "Poetry forms: sonnet — 14 lines, iambic pentameter, octave/sestet or three quatrains + couplet (Shakespearean) — themes of love, time, mortality (Shakespeare's sonnets); ode — formal lyric praising a subject — person, thing, event (Keats' 'Ode on a Grecian Urn'); elegy — mournful poem for the dead — pastoral or personal (Gray's 'Elegy Written in a Country Churchyard'); ballad — narrative song — quatrains, alternating rhyme, folk tales, supernatural (Coleridge's 'Rime of the Ancient Mariner'); lyric — personal emotion, musical quality; epic — long narrative of heroic deeds (Milton's 'Paradise Lost').",
      "Poetic devices in depth: metaphor — implicit comparison ('time is a thief'); simile — explicit ('like a thief'); personification — human qualities to non-human ('the wind whispered'); imagery — sensory language creating pictures; symbolism — objects representing ideas (rose = love, cross = faith); alliteration — repeated initial consonants ('Peter Piper'); assonance — repeated vowel sounds; onomatopoeia — sound words ('bang', 'whisper'); enjambment — running lines over; caesura — pause mid-line; rhyme scheme — pattern of rhymes (ABAB, ABBA); rhythm and metre — iambic pentameter, free verse.",
      "African poetry: oral tradition — praise poems (Sebil Jon), elegies, wedding songs; written poetry — Okot p'Bitek ('Song of Lawino', 'Song of Ocol' — cultural conflict), Mazrui ('English in Africa' — language and identity), Kithaka wa Mberia, Ngugi's poetry; themes — colonialism, identity, cultural conflict, social injustice, African heritage; techniques — repetition, imagery, symbolism, rhetorical questions; performance — African poetry often meant for recitation, call-and-response.",
    ],
    keyFacts: [
      { title: "Sonnet", statement: "14 lines — love, time, mortality." },
      { title: "Ode", statement: "Formal praise — person, thing, event." },
      {
        title: "African poetry",
        statement: "Okot p'Bitek — cultural conflict.",
      },
    ],
    workedExample: {
      problem: "What is the difference between simile and metaphor?",
      steps: [
        "Simile uses 'like' or 'as' — explicit.",
        "Metaphor implies — 'time is a thief'.",
      ],
      answer:
        "Simile compares directly; metaphor implies comparison without 'like/as'.",
    },
    commonMistakes: [
      "Confusing sonnet and ode — different forms, purposes",
      "Ignoring sound devices — rhythm, rhyme, alliteration",
    ],
    realLifeLink:
      "Shakespeare's sonnets remain popular — studied for language and emotion.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sonnet",
      statement: "14-line poem — fixed rhyme scheme.",
    },
    {
      kind: "principle",
      title: "Imagery",
      statement: "Sensory language creating mental pictures.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f3-x1-11",
      "foundation",
      "A sonnet has how many lines?",
      mcq(["10", "12", "14", "16"], 2),
      "14",
      ["Fixed form — octave + sestet or 3 quatrains + couplet.", "Match form."],
    ),
    q1(
      "kc-lit-f3-x1-12",
      "foundation",
      "An ode is:",
      mcq(
        [
          "A love poem",
          "A formal poem praising a subject",
          "A narrative poem",
          "A mournful poem",
        ],
        1,
      ),
      "A formal poem praising a subject",
      ["Odes praise people, things, events.", "Match form."],
    ),
    q1(
      "kc-lit-f3-x1-13",
      "standard",
      "Name two African poets studied in Kenyan schools.",
      text([
        "Okot p'Bitek",
        "Mazrui",
        "Kithaka wa Mberia",
        "Shakespeare",
        "Keats",
        "Wordsworth",
      ]),
      "Any two.",
      ["African poets explore identity and colonialism.", "List poets."],
    ),
    q1(
      "kc-lit-f3-x1-14",
      "standard",
      "Personification is:",
      mcq(
        [
          "Comparing two things",
          "Giving human qualities to non-human things",
          "Repeating sounds",
          "Rhyming words",
        ],
        1,
      ),
      "Giving human qualities to non-human things",
      ["'The wind whispered' — human action.", "Match device."],
    ),
    q1(
      "kc-lit-f3-x1-15",
      "standard",
      "'Song of Lawino' by Okot p'Bitek is about:",
      mcq(
        [
          "Love and marriage",
          "Cultural conflict — African vs Western values",
          "Political corruption",
          "Religious worship",
        ],
        1,
      ),
      "Cultural conflict — African vs Western values",
      [
        "Lawino defends African traditions vs Ocol's Western ways.",
        "Match theme.",
      ],
    ),
  ],
});

const literaryCriticism = makeConcept({
  slug: "literary-criticism-methods",
  title: "Literary criticism methods",
  summary:
    "Apply literary criticism approaches — formalist, historical, feminist, post-colonial — to texts.",
  lesson: {
    objectives: [
      "Explain major critical approaches",
      "Apply criticism to literary texts",
      "Evaluate different interpretations",
    ],
    explanation: [
      "Literary criticism examines how and why texts work. Formalist criticism (New Criticism) — focuses on text itself — language, structure, imagery, irony; rejects external context (author's life, history); 'close reading' — analyse every word; terms: ambiguity, tension, paradox, organic unity. Historical criticism — context matters — author's life, historical period, social conditions; e.g. reading 'A Grain of Wheat' needs colonial Kenya background; biographical criticism — author's experiences shape work.",
      "Feminist criticism — examines gender roles, patriarchy, women's representation; asks: how are women portrayed? Is the text sexist? e.g. analysing female characters in novels; challenges traditional readings. Post-colonial criticism — examines colonialism's effects — representation of coloniser/colonised, hybridity, resistance, 'writing back'; applies to African literature — Ngugi's works show colonial trauma; 'mimicry' — colonised adopting coloniser's culture. Marxist criticism — class struggle, economic relations; psychoanalytic criticism — Freudian unconscious, dreams, symbols; structuralist criticism — underlying structures of meaning.",
      "Applying criticism in essays: choose approach relevant to question; use critical terminology correctly; balance — don't force theory, let text speak; compare approaches — e.g. a poem can be read formally and historically; evaluate — is the criticism convincing? does it illuminate or distort?; write critically — don't just summarise, argue your interpretation; cite evidence — quotes, specific examples; acknowledge complexity — texts have multiple meanings.",
    ],
    keyFacts: [
      {
        title: "Formalist",
        statement: "Text itself — language, structure, close reading.",
      },
      {
        title: "Historical",
        statement: "Context — author's life, period, society.",
      },
      {
        title: "Post-colonial",
        statement: "Colonialism's effects — representation, resistance.",
      },
    ],
    workedExample: {
      problem: "How does post-colonial criticism read African literature?",
      steps: [
        "Examines colonialism's effects on culture.",
        "Looks for resistance, hybridity, identity issues.",
      ],
      answer:
        "Post-colonial criticism reads texts through lens of colonial experience — representation and resistance.",
    },
    commonMistakes: [
      "Applying theory mechanically — criticism should illuminate",
      "Ignoring the text — theory without evidence fails",
    ],
    realLifeLink:
      "Post-colonial criticism explains why African writers decolonise language and culture.",
  },
  principles: [
    {
      kind: "definition",
      title: "Close reading",
      statement: "Detailed analysis of text's language and structure.",
    },
    {
      kind: "principle",
      title: "Post-colonial criticism",
      statement: "Reading through lens of colonial experience.",
    },
  ],
  questions: [
    q1(
      "kc-lit-f3-x1-16",
      "foundation",
      "Formalist criticism focuses on:",
      mcq(
        [
          "Author's life",
          "The text itself — language, structure, imagery",
          "Historical context",
          "Political views",
        ],
        1,
      ),
      "The text itself — language, structure, imagery",
      ["Close reading — text in isolation.", "Match approach."],
    ),
    q1(
      "kc-lit-f3-x1-17",
      "foundation",
      "Post-colonial criticism examines:",
      mcq(
        [
          "Gender roles",
          "Effects of colonialism — representation, resistance",
          "Class struggle",
          "Dreams and unconscious",
        ],
        1,
      ),
      "Effects of colonialism — representation, resistance",
      ["Colonial experience shapes meaning.", "Match approach."],
    ),
    q1(
      "kc-lit-f3-x1-18",
      "standard",
      "Name two questions feminist criticism asks.",
      text([
        "How are women portrayed?",
        "Is the text sexist?",
        "What do women represent?",
        "Are female characters stereotypes?",
        "Does the text challenge patriarchy?",
        "How does gender shape meaning?",
      ]),
      "Any two.",
      ["Feminist criticism examines gender representation.", "List questions."],
    ),
    q1(
      "kc-lit-f3-x1-19",
      "standard",
      "Historical criticism argues that:",
      mcq(
        [
          "Texts exist in vacuum",
          "Context — author's life, period, society — shapes meaning",
          "Only language matters",
          "Theory is everything",
        ],
        1,
      ),
      "Context — author's life, period, society — shapes meaning",
      ["External context illuminates text.", "Match approach."],
    ),
    q1(
      "kc-lit-f3-x1-20",
      "standard",
      "'Close reading' means:",
      mcq(
        [
          "Reading quickly",
          "Detailed analysis of language, imagery, structure",
          "Reading aloud",
          "Skimming for plot",
        ],
        1,
      ),
      "Detailed analysis of language, imagery, structure",
      ["Word-by-word analysis of text.", "Match term."],
    ),
  ],
});

export const kcseLitF3Extra: StrandSeed[] = [
  {
    slug: "extra-literature-f3",
    title: "Extra Literature F3",
    subStrands: [
      {
        slug: "prose-set-texts",
        title: "Prose set texts",
        description: "Novels and short stories — themes, characters, style.",
        concepts: [proseSetTexts],
      },
      {
        slug: "drama-set-texts",
        title: "Drama set texts",
        description: "Plays — plot, techniques, themes, performance.",
        concepts: [dramaSetTexts],
      },
      {
        slug: "poetry-forms",
        title: "Poetry forms",
        description: "Sonnet, ode, elegy, ballad, African poetry.",
        concepts: [poetryForms],
      },
      {
        slug: "criticism",
        title: "Literary criticism",
        description:
          "Formalist, historical, feminist, post-colonial approaches.",
        concepts: [literaryCriticism],
      },
    ],
  },
];
