import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 English — expansion B.
 * Literature set books (themes, characterization, style, context,
 * quotations), drama analysis, poetry context and forms, speech &
 * article writing, narrative & descriptive craft, editing &
 * proofreading, and extended comprehension. Keys: kceng3-b-*. ~140 q. */

/* ------------------------------------------------------------------ */
/* Concept 1: Literature — prose set books                             */
/* ------------------------------------------------------------------ */

const literatureProse = makeConcept({
  slug: "literature-prose-themes-characters",
  title: "Literature: prose themes, characters and context",
  summary:
    "Analyse prescribed prose set books through themes, characterization, narrative style, historical context and embedded quotations.",
  lesson: {
    objectives: [
      "Identify major themes and show how they develop through the text",
      "Analyse characterization — traits, motivation, change, relationships",
      "Relate historical and social context to the text's meaning",
    ],
    explanation: [
      "A theme is the central idea a novel explores — love and sacrifice, corruption and justice, tradition versus modernity, the struggle for identity. Strong answers do not just name the theme; they show WHERE and HOW it appears: a character's choice, a recurring symbol, a turning-point scene. Note how themes interconnect rather than treating them as separate boxes.",
      "Characterization is built through direct description, speech, action and other characters' reactions. The protagonist usually undergoes change (dynamic) while minor figures may stay fixed (static). Motivation explains WHY characters act — greed, loyalty, fear, ambition. Relationships (parent-child, ruler-subject, friend-rival) often carry the theme: a tyrant's fall may dramatize the theme of justice.",
      "Context means the time and place of writing and of the story. Historical context (colonialism, independence struggles, rural-urban migration) and social context (class, gender roles, customs) shape what authors could say and how readers understood it. Authors often use setting symbolically — a decaying village may mirror moral decline. Quotations must be short, accurately remembered and always analysed for technique or theme, never dropped in as decoration.",
    ],
    keyFacts: [
      {
        title: "Theme",
        statement:
          "Central idea explored through plot, character and symbol — support with evidence.",
      },
      {
        title: "Characterization",
        statement:
          "Traits revealed through description, dialogue, action and relationships.",
      },
      {
        title: "Dynamic vs static",
        statement:
          "Dynamic characters change; static characters remain essentially the same.",
      },
      {
        title: "Context",
        statement:
          "Historical/social background shapes both the story's events and its themes.",
      },
      {
        title: "Quotation rule",
        statement:
          "Quote briefly and always follow with analysis — technique or theme.",
      },
    ],
    workedExample: {
      problem:
        "A character steals to pay school fees, is caught, but the headteacher lets him go after hearing his story. Which theme does this scene develop?",
      steps: [
        "Identify what the scene dramatises: poverty vs education vs mercy.",
        "The headteacher's mercy points to the theme of compassion/humanity overcoming rules.",
      ],
      answer: "Compassion and the conflict between law and human need.",
    },
    commonMistakes: [
      "Retelling the plot instead of analysing theme and technique",
      "Quoting long passages without analysis",
      "Ignoring context — answering as if the novel were written today",
      "Treating characters as real people rather than constructions serving themes",
    ],
    realLifeLink:
      "Reading novels builds empathy and critical thinking — the same skills used to interpret news, law and history.",
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence-based analysis",
      statement:
        "Every literary claim must be supported by reference to character, event, quotation or technique in the text.",
    },
    {
      kind: "convention",
      title: "Point-evidence-analysis",
      statement:
        "Literature answers follow PEA: state a point, quote or refer to evidence, then analyse its significance.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-lit-01",
      "foundation",
      "A theme in a novel is:",
      mcq(
        [
          "the list of characters",
          "the central idea the text explores",
          "the setting description",
          "the plot summary",
        ],
        1,
      ),
      "the central idea the text explores",
      ["Theme = underlying idea, not events."],
    ),
    q1(
      "kceng3-b-lit-02",
      "foundation",
      "A dynamic character is one who:",
      mcq(
        [
          "never changes",
          "undergoes significant change during the story",
          "appears only once",
          "is always evil",
        ],
        1,
      ),
      "undergoes significant change during the story",
      ["Dynamic = changing; static = fixed."],
    ),
    q1(
      "kceng3-b-lit-03",
      "foundation",
      "'Context' in literature study refers to:",
      mcq(
        [
          "the dictionary meaning of words",
          "the historical and social background of the text",
          "the font used",
          "the number of pages",
        ],
        1,
      ),
      "the historical and social background of the text",
      ["Context includes when/where written and the society depicted."],
    ),
    q1(
      "kceng3-b-lit-04",
      "foundation",
      "The best way to support a point about a novel is to:",
      mcq(
        [
          "use long quotations",
          "refer to specific characters, events or quotations and analyse them",
          "say 'it is obvious'",
          "summarise the whole book",
        ],
        1,
      ),
      "refer to specific characters, events or quotations and analyse them",
      ["Evidence + analysis, not plot retelling."],
    ),
    q1(
      "kceng3-b-lit-05",
      "foundation",
      "In a novel about a corrupt chief who is finally exposed, a likely theme is:",
      mcq(
        [
          "the beauty of village life",
          "justice and the consequences of corruption",
          "farming techniques",
          "the weather",
        ],
        1,
      ),
      "justice and the consequences of corruption",
      ["The plot's conflict points to its theme."],
    ),
    q1(
      "kceng3-b-lit-06",
      "foundation",
      "Characterization is revealed through all EXCEPT:",
      mcq(
        [
          "what the character says",
          "what the character does",
          "the weather on the day",
          "how others react to the character",
        ],
        2,
      ),
      "the weather on the day",
      [
        "Weather is setting; characterization comes from speech, action, description and relationships.",
      ],
    ),
    q1(
      "kceng3-b-lit-07",
      "foundation",
      "A 'round' character is one who is:",
      mcq(
        [
          "only mentioned once",
          "multi-dimensional and complex",
          "always the hero",
          "flat and predictable",
        ],
        1,
      ),
      "multi-dimensional and complex",
      ["Round = complex; flat = one-dimensional."],
    ),
    q1(
      "kceng3-b-lit-08",
      "foundation",
      "The historical context of a novel set during colonial rule might include:",
      mcq(
        [
          "smartphones",
          "colonial administration and independence struggles",
          "the internet",
          "modern airlines",
        ],
        1,
      ),
      "colonial administration and independence struggles",
      ["Context must match the era the story depicts."],
    ),
    q1(
      "kceng3-b-lit-09",
      "standard",
      "A novel shows a young man torn between his traditional duties and modern education. The central theme is best stated as:",
      mcq(
        [
          "the importance of exams",
          "the conflict between tradition and modernity",
          "how to get rich",
          "village festivals",
        ],
        1,
      ),
      "the conflict between tradition and modernity",
      ["Name the underlying tension, not the surface details."],
    ),
    q1(
      "kceng3-b-lit-10",
      "standard",
      "In the novel, the antagonist's cruelty is shown mainly through his treatment of servants. This technique of revealing character through action toward others is called:",
      mcq(
        [
          "direct description",
          "characterization through action",
          "narrative summary",
          "stage direction",
        ],
        1,
      ),
      "characterization through action",
      ["What a character DOES reveals their nature."],
    ),
    q1(
      "kceng3-b-lit-11",
      "standard",
      "Why must quotations in literature essays be analysed, not just dropped in?",
      mcq(
        [
          "because teachers like long quotes",
          "because the examiner marks interpretation, not quotation display",
          "because quotes are always wrong",
          "because analysis is optional",
        ],
        1,
      ),
      "because the examiner marks interpretation, not quotation display",
      ["A quotation without analysis earns no marks."],
    ),
    q1(
      "kceng3-b-lit-12",
      "standard",
      "A setting described as 'dusty, cracked earth under a merciless sun' most likely creates a mood of:",
      mcq(["joy", "hardship and oppression", "mystery", "romance"], 1),
      "hardship and oppression",
      ["Sensory details of aridity and harshness build a mood of struggle."],
    ),
    q1(
      "kceng3-b-lit-13",
      "standard",
      "In a novel where the narrator is the main character telling his own story, the narrative voice is:",
      mcq(
        ["third person", "first person", "second person", "omniscient only"],
        1,
      ),
      "first person",
      ["'I' narration = first person — limited to one viewpoint."],
    ),
    q1(
      "kceng3-b-lit-14",
      "standard",
      "The relationship between a strict father and rebellious daughter in a novel often develops the theme of:",
      mcq(
        [
          "generational conflict",
          "the weather",
          "mathematics",
          "car maintenance",
        ],
        0,
      ),
      "generational conflict",
      [
        "Parent-child conflict is a classic vehicle for themes of change and identity.",
      ],
    ),
    q1(
      "kceng3-b-lit-15",
      "standard",
      "A character who helps the protagonist but dies halfway through the story serves mainly to:",
      mcq(
        [
          "fill pages",
          "create emotional impact and possibly symbolise a loss or sacrifice",
          "confuse the reader",
          "introduce comedy",
        ],
        1,
      ),
      "create emotional impact and possibly symbolise a loss or sacrifice",
      [
        "Minor characters often carry symbolic weight beyond their plot function.",
      ],
    ),
    q1(
      "kceng3-b-lit-16",
      "advanced",
      "An author sets the story in a village being cleared for a new highway. The setting most plausibly symbolises:",
      mcq(
        [
          "the coming of 'development' at a human cost",
          "the perfection of rural life",
          "a holiday resort",
          "nothing — settings never symbolise",
        ],
        0,
      ),
      "the coming of 'development' at a human cost",
      ["Symbolic settings mirror the novel's central tensions."],
    ),
    q1(
      "kceng3-b-lit-17",
      "advanced",
      "A protagonist who begins honest but turns corrupt after power corrupts him exemplifies the theme of:",
      mcq(
        [
          "the permanence of virtue",
          "how power can corrupt",
          "the value of poverty",
          "friendship",
        ],
        1,
      ),
      "how power can corrupt",
      ["Track the arc: initial virtue → fall → the theme of corruption."],
    ),
    q1(
      "kceng3-b-lit-18",
      "advanced",
      "When answering 'Discuss the theme of X in the novel', the strongest answer will:",
      mcq(
        [
          "define the theme and stop",
          "define the theme, trace its development through key scenes and characters, and reach a judgement",
          "list every character",
          "quote the whole chapter",
        ],
        1,
      ),
      "define the theme, trace its development through key scenes and characters, and reach a judgement",
      ["Structure: definition → development → evaluation."],
    ),
    q1(
      "kceng3-b-lit-19",
      "advanced",
      "A novel written during the independence era that criticises colonial land policies is best analysed by noting that:",
      mcq(
        [
          "the author had no political views",
          "literature often reflects and comments on the politics of its time",
          "politics never appears in fiction",
          "context is irrelevant to meaning",
        ],
        1,
      ),
      "literature often reflects and comments on the politics of its time",
      ["Context explains what the author could say and why."],
    ),
    q1(
      "kceng3-b-lit-20",
      "advanced",
      "Two characters with opposing views on tradition argue throughout a novel. This structural device primarily serves to:",
      mcq(
        [
          "pad the story",
          "explore the theme through conflict and dialogue",
          "show the author is confused",
          "provide comic relief only",
        ],
        1,
      ),
      "explore the theme through conflict and dialogue",
      [
        "Debate between characters is a standard vehicle for thematic exploration.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: Literature — drama                                       */
/* ------------------------------------------------------------------ */

const literatureDrama = makeConcept({
  slug: "literature-drama-analysis",
  title: "Literature: drama analysis",
  summary:
    "Analyse prescribed plays through dialogue, stage directions, dramatic devices and themes developed for performance.",
  lesson: {
    objectives: [
      "Explain how dialogue and stage directions create meaning",
      "Recognise dramatic devices: irony, soliloquy, aside, flashback",
      "Relate dramatic structure (acts, scenes, climax) to themes",
    ],
    explanation: [
      "Drama differs from prose because it is written to be performed. Dialogue carries character and conflict — what characters say AND how they say it (tone, pauses, interruptions) reveals feeling. Stage directions in brackets tell actors how to move, gesture and speak; they are part of the text and can carry meaning — a character 'turning away' may signal rejection without a word.",
      "Key dramatic devices: dramatic irony occurs when the audience knows something the characters do not — it creates tension and often tragedy. A soliloquy is a speech spoken alone, revealing inner thoughts ('To be or not to be'). An aside is a brief remark to the audience unheard by other characters. A flashback interrupts the present action with past events. Tragic flaw (hamartia) is the weakness that destroys the hero.",
      "Plays are structured in acts and scenes. Exposition introduces characters and conflict; rising action builds tension; the climax is the turning point; the denouement resolves. Themes in drama are often sharpened by performance elements — lighting, costume, music — and by the audience's awareness of what is hidden. When analysing a play, always consider both what is said and what is shown or implied.",
    ],
    keyFacts: [
      {
        title: "Dialogue",
        statement:
          "What characters say and HOW they say it reveals character and conflict.",
      },
      {
        title: "Stage directions",
        statement:
          "Instructions for performance — gesture, movement, tone — part of the meaning.",
      },
      {
        title: "Dramatic irony",
        statement:
          "Audience knows more than characters — creates tension or tragedy.",
      },
      {
        title: "Soliloquy vs aside",
        statement:
          "Soliloquy = alone, inner thoughts; aside = brief remark to audience.",
      },
      {
        title: "Structure",
        statement:
          "Acts/scenes: exposition → rising action → climax → denouement.",
      },
    ],
    workedExample: {
      problem:
        "In a play, a character smiles and says 'What a fine day' while the stage direction reads '(her hands shake)'. What does this reveal?",
      steps: [
        "Words and actions contradict — she is hiding distress.",
        "Stage direction exposes the true feeling the dialogue conceals.",
      ],
      answer: "She is pretending calm while actually nervous or frightened.",
    },
    commonMistakes: [
      "Analysing a play like a novel — ignoring that it is performed",
      "Ignoring stage directions and audience awareness",
      "Confusing soliloquy (alone) with aside (to audience)",
      "Missing dramatic irony because only tracking plot",
    ],
    realLifeLink:
      "Drama analysis teaches reading between words — useful for debates, negotiations and public speaking where tone matters as much as text.",
  },
  principles: [
    {
      kind: "definition",
      title: "Dramatic irony",
      statement:
        "A situation where the audience knows something the characters do not, creating tension or tragic effect.",
    },
    {
      kind: "principle",
      title: "Performance text",
      statement:
        "A play must be analysed as a script for performance — dialogue, stage directions and audience awareness all carry meaning.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-drama-01",
      "foundation",
      "Dramatic irony occurs when:",
      mcq(
        [
          "the audience knows nothing",
          "the audience knows something the characters do not",
          "a character lies to the audience",
          "the play has no plot",
        ],
        1,
      ),
      "the audience knows something the characters do not",
      [
        "Classic example: Othello trusting Iago while the audience sees the deception.",
      ],
    ),
    q1(
      "kceng3-b-drama-02",
      "foundation",
      "A soliloquy is:",
      mcq(
        [
          "a speech to another character",
          "a speech spoken alone, revealing inner thoughts",
          "a song in the play",
          "the stage directions",
        ],
        1,
      ),
      "a speech spoken alone, revealing inner thoughts",
      ["Soliloquy = alone ('To be or not to be')."],
    ),
    q1(
      "kceng3-b-drama-03",
      "foundation",
      "An aside is:",
      mcq(
        [
          "a long speech",
          "a brief remark to the audience unheard by other characters",
          "a stage direction",
          "the climax",
        ],
        1,
      ),
      "a brief remark to the audience unheard by other characters",
      ["Asides break the fourth wall briefly."],
    ),
    q1(
      "kceng3-b-drama-04",
      "foundation",
      "Stage directions in a play are:",
      mcq(
        [
          "spoken by actors",
          "instructions for actors on movement, gesture and tone",
          "the title page",
          "optional decorations",
        ],
        1,
      ),
      "instructions for actors on movement, gesture and tone",
      ["Stage directions are performance cues written by the playwright."],
    ),
    q1(
      "kceng3-b-drama-05",
      "foundation",
      "A play is divided into:",
      mcq(["chapters", "acts and scenes", "paragraphs", "volumes only"], 1),
      "acts and scenes",
      ["Major divisions = acts; smaller = scenes."],
    ),
    q1(
      "kceng3-b-drama-06",
      "foundation",
      "The climax of a play is:",
      mcq(
        [
          "the first scene",
          "the turning point of highest tension",
          "the ending always",
          "the stage design",
        ],
        1,
      ),
      "the turning point of highest tension",
      ["Climax = peak conflict; denouement follows."],
    ),
    q1(
      "kceng3-b-drama-07",
      "foundation",
      "In drama, character is revealed mainly through:",
      mcq(
        [
          "narrator description",
          "dialogue and action",
          "footnotes",
          "the cover",
        ],
        1,
      ),
      "dialogue and action",
      ["Plays show rather than tell — speech and behaviour."],
    ),
    q1(
      "kceng3-b-drama-08",
      "foundation",
      "The denouement is:",
      mcq(
        [
          "the opening",
          "the resolution after the climax",
          "the highest point",
          "a type of irony",
        ],
        1,
      ),
      "the resolution after the climax",
      ["Denouement = unraveling/resolution."],
    ),
    q1(
      "kceng3-b-drama-09",
      "standard",
      "Extract: '(Enter MACBETH, soliloquising) Is this a dagger which I see before me...' This speech shows Macbeth:",
      mcq(
        [
          "confident and calm",
          "haunted by guilt and ambition before murder",
          "happy",
          "bored",
        ],
        1,
      ),
      "haunted by guilt and ambition before murder",
      ["Soliloquy reveals inner conflict invisible to other characters."],
    ),
    q1(
      "kceng3-b-drama-10",
      "standard",
      "A character says 'What a beautiful day' while '(stage direction: she cries)'. This contrast is called:",
      mcq(["simile", "irony in speech vs action", "rhyme", "flashback"], 1),
      "irony in speech vs action",
      ["Words and actions contradict — revealing hidden feeling."],
    ),
    q1(
      "kceng3-b-drama-11",
      "standard",
      "A flashback in a play:",
      mcq(
        [
          "moves action forward",
          "interrupts present action with past events",
          "is always the climax",
          "is spoken by the narrator only",
        ],
        1,
      ),
      "interrupts present action with past events",
      ["Flashbacks reveal history that explains present conflict."],
    ),
    q1(
      "kceng3-b-drama-12",
      "standard",
      "The 'tragic flaw' (hamartia) of a hero is:",
      mcq(
        [
          "a physical wound",
          "a character weakness that leads to his downfall",
          "a stage prop",
          "the ending speech",
        ],
        1,
      ),
      "a character weakness that leads to his downfall",
      ["Hamartia = the fatal flaw causing tragedy."],
    ),
    q1(
      "kceng3-b-drama-13",
      "standard",
      "In a play, when a servant delivers a message that changes everything, the device is best described as:",
      mcq(
        [
          "a soliloquy",
          "a plot-turning revelation through dialogue",
          "an aside",
          "a stage direction",
        ],
        1,
      ),
      "a plot-turning revelation through dialogue",
      ["Information revealed through speech can trigger the climax."],
    ),
    q1(
      "kceng3-b-drama-14",
      "standard",
      "Why do playwrights use short, interrupted lines of dialogue?",
      mcq(
        [
          "to fill time",
          "to show conflict, tension or urgency",
          "because actors forget lines",
          "to make plays longer",
        ],
        1,
      ),
      "to show conflict, tension or urgency",
      ["Interrupted speech mirrors heated argument or panic."],
    ),
    q1(
      "kceng3-b-drama-15",
      "standard",
      "The audience's awareness that a character is deceiving others but the victim does not know is:",
      mcq(
        [
          "verbal irony only",
          "dramatic irony creating suspense",
          "a soliloquy",
          "a stage direction",
        ],
        1,
      ),
      "dramatic irony creating suspense",
      [
        "The gap between audience knowledge and character knowledge builds tension.",
      ],
    ),
    q1(
      "kceng3-b-drama-16",
      "advanced",
      "In a play, darkness falls on stage as two enemies finally meet. The lighting is:",
      mcq(
        [
          "irrelevant decoration",
          "a symbolic element reinforcing the confrontation's doom",
          "a mistake",
          "proof the play is a comedy",
        ],
        1,
      ),
      "a symbolic element reinforcing the confrontation's doom",
      ["Stagecraft — light, sound, costume — carries symbolic meaning."],
    ),
    q1(
      "kceng3-b-drama-17",
      "advanced",
      "A character's long pause before answering a question, marked '(pause)', suggests:",
      mcq(
        [
          "nothing",
          "hesitation — perhaps guilt, fear or calculation",
          "happiness",
          "the actor forgot lines",
        ],
        1,
      ),
      "hesitation — perhaps guilt, fear or calculation",
      ["Stage directions encode subtext the dialogue may hide."],
    ),
    q1(
      "kceng3-b-drama-18",
      "advanced",
      "Two characters in a play support opposing political views and argue across three acts. This structure primarily serves to:",
      mcq(
        [
          "delay the plot",
          "explore the play's central conflict through debate",
          "show off vocabulary",
          "provide comic relief",
        ],
        1,
      ),
      "explore the play's central conflict through debate",
      ["Sustained debate dramatises theme through conflict."],
    ),
    q1(
      "kceng3-b-drama-19",
      "advanced",
      "In tragedy, the hero's downfall is caused by:",
      mcq(
        [
          "pure accident with no character cause",
          "his own flaw combined with circumstances beyond his control",
          "the audience",
          "the stage crew",
        ],
        1,
      ),
      "his own flaw combined with circumstances beyond his control",
      [
        "Tragedy requires the hero's contribution to his fall — the flaw matters.",
      ],
    ),
    q1(
      "kceng3-b-drama-20",
      "advanced",
      "A play ends ambiguously — the audience cannot tell if the hero lives or dies. This ending most likely aims to:",
      mcq(
        [
          "confuse the audience for fun",
          "provoke thought and debate about fate or moral choice",
          "save money on actors",
          "copy a novel",
        ],
        1,
      ),
      "provoke thought and debate about fate or moral choice",
      ["Open endings invite interpretation — a deliberate dramatic choice."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 3: Poetry — context, themes and forms                       */
/* ------------------------------------------------------------------ */

const poetryContextForms = makeConcept({
  slug: "poetry-context-themes-forms",
  title: "Poetry: context, themes and forms",
  summary:
    "Relate prescribed poems to their historical and cultural context, identify recurring themes and distinguish traditional, free-verse and oral forms.",
  lesson: {
    objectives: [
      "Connect poems to historical, social and cultural contexts",
      "Identify themes such as identity, colonialism, nature, love and resistance",
      "Distinguish traditional forms, free verse and oral performance poetry",
    ],
    explanation: [
      "Context explains why a poem was written. A poem composed during colonial rule may criticise land alienation or mourn cultural loss; one written after independence may celebrate freedom while questioning whether it delivered its promises. Biographical context — the poet's own experiences of exile, urban life or rural roots — often surfaces in the poem's voice and imagery.",
      "Themes recur across the prescribed anthology: identity and belonging, the clash between tradition and modernity, love and separation, nature and the environment, political protest and social justice, and the dignity of ordinary people. When identifying a theme, look for what the poem keeps returning to — a repeated image, a recurring question, an unresolved tension.",
      "Forms matter. Traditional poems may use regular rhyme, metre and set stanzas; free verse abandons regular metre but still uses rhythm, image and line break for effect. African oral poetry — praise poetry (shairi la sifa), lament, work songs and children's rhymes — was composed for performance: it uses repetition, call-and-response, proverb and song. Many written poems borrow oral techniques such as refrain and direct address.",
    ],
    keyFacts: [
      {
        title: "Context",
        statement:
          "Historical, social and biographical background shapes a poem's subject and attitude.",
      },
      {
        title: "Recurring themes",
        statement:
          "Identity, tradition vs modernity, love/separation, nature, protest, ordinary dignity.",
      },
      {
        title: "Free verse",
        statement:
          "No regular metre or rhyme — effect comes from rhythm, image and line breaks.",
      },
      {
        title: "Oral poetry",
        statement:
          "Composed for performance: repetition, refrain, call-and-response, proverb, song.",
      },
    ],
    workedExample: {
      problem:
        "A poem describes 'the white man's flag over our hills' and ends 'we shall return'. What context does it suggest?",
      steps: [
        "Foreign flag = colonial presence.",
        "'We shall return' = resistance or hope of reclaiming land — anti-colonial context.",
      ],
      answer:
        "A poem of resistance written in a colonial context, expressing hope of reclaiming the land.",
    },
    commonMistakes: [
      "Ignoring context — analysing a protest poem as if it were love poetry",
      "Forcing rhyme/meter analysis onto free verse",
      "Missing oral features like refrain and repetition",
      "Stating a theme without linking it to specific lines",
    ],
    realLifeLink:
      "Understanding a poem's context deepens empathy — the same skill helps interpret speeches, songs and historical documents.",
  },
  principles: [
    {
      kind: "principle",
      title: "Context shapes meaning",
      statement:
        "A poem's historical, social and biographical background is part of its meaning and must inform interpretation.",
    },
    {
      kind: "definition",
      title: "Free verse",
      statement:
        "Poetry without regular metre or rhyme scheme, relying on rhythm, image and lineation for effect.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-poem-01",
      "foundation",
      "'Context' in poetry study refers to:",
      mcq(
        [
          "the poet's shoe size",
          "the historical, social and biographical background of the poem",
          "the number of stanzas",
          "the printing font",
        ],
        1,
      ),
      "the historical, social and biographical background of the poem",
      ["Context = when/why written and the world it responds to."],
    ),
    q1(
      "kceng3-b-poem-02",
      "foundation",
      "Free verse is poetry that:",
      mcq(
        [
          "always rhymes",
          "has no regular metre or rhyme scheme",
          "must have four lines",
          "is only spoken",
        ],
        1,
      ),
      "has no regular metre or rhyme scheme",
      ["Free verse still uses rhythm and image — just no fixed pattern."],
    ),
    q1(
      "kceng3-b-poem-03",
      "foundation",
      "Oral poetry differs from written poetry mainly because it is:",
      mcq(
        [
          "always longer",
          "composed for performance using repetition, song and audience response",
          "never about emotion",
          "written in prose",
        ],
        1,
      ),
      "composed for performance using repetition, song and audience response",
      ["Oral poetry lives in performance — call-and-response, refrain."],
    ),
    q1(
      "kceng3-b-poem-04",
      "foundation",
      "A 'refrain' in a poem is:",
      mcq(
        [
          "the title",
          "a repeated line or phrase, often at stanza ends",
          "a type of rhyme",
          "the poet's name",
        ],
        1,
      ),
      "a repeated line or phrase, often at stanza ends",
      ["Refrain = recurring line — a hallmark of oral-derived poetry."],
    ),
    q1(
      "kceng3-b-poem-05",
      "foundation",
      "A poem written during colonial rule that mourns lost land most likely has the theme of:",
      mcq(
        [
          "celebration of empire",
          "loss, dispossession and resistance",
          "modern technology",
          "city life",
        ],
        1,
      ),
      "loss, dispossession and resistance",
      [
        "Context (colonial era) + subject (lost land) → themes of dispossession.",
      ],
    ),
    q1(
      "kceng3-b-poem-06",
      "foundation",
      "'Call-and-response' is a feature of:",
      mcq(
        [
          "silent reading",
          "oral performance poetry",
          "footnotes",
          "prose novels",
        ],
        1,
      ),
      "oral performance poetry",
      ["Leader sings/calls, chorus answers — interactive performance."],
    ),
    q1(
      "kceng3-b-poem-07",
      "foundation",
      "A recurring theme across many African poems is:",
      mcq(
        [
          "only weather",
          "identity, tradition vs modernity, or social justice",
          "only love",
          "only mathematics",
        ],
        1,
      ),
      "identity, tradition vs modernity, or social justice",
      ["These are the dominant thematic concerns of the tradition."],
    ),
    q1(
      "kceng3-b-poem-08",
      "foundation",
      "The biographical context of a poem means:",
      mcq(
        [
          "the poet's height",
          "the poet's own life experiences that may shape the poem",
          "the binding of the book",
          "the year of printing only",
        ],
        1,
      ),
      "the poet's own life experiences that may shape the poem",
      ["Exile, rural roots, urban migration often surface in the voice."],
    ),
    q1(
      "kceng3-b-poem-09",
      "standard",
      "Extract: 'The hill where our grandfathers are buried / wears a concrete skin.' The implied theme is:",
      mcq(
        [
          "modern development erasing ancestral memory",
          "the beauty of cities",
          "farming success",
          "a new hospital",
        ],
        0,
      ),
      "modern development erasing ancestral memory",
      [
        "'Concrete skin' over ancestral graves = tradition displaced by modernity.",
      ],
    ),
    q1(
      "kceng3-b-poem-10",
      "standard",
      "A poem that repeats 'Rise, O children of the land!' at the end of each stanza is using a:",
      mcq(["metaphor", "refrain", "simile", "footnote"], 1),
      "refrain",
      ["The repeated line functions as a refrain — an oral technique."],
    ),
    q1(
      "kceng3-b-poem-11",
      "standard",
      "A praise poem (shairi la sifa) traditionally:",
      mcq(
        [
          "mourns the dead only",
          "celebrates and honours a person, community or achievement in performance",
          "is always written in English",
          "has no rhythm",
        ],
        1,
      ),
      "celebrates and honours a person, community or achievement in performance",
      ["Praise poetry honours — often performed at ceremonies."],
    ),
    q1(
      "kceng3-b-poem-12",
      "standard",
      "Extract: 'We asked for bread; they gave us stones / and called it development.' The tone is:",
      mcq(["admiring", "bitter and critical", "joyful", "neutral"], 1),
      "bitter and critical",
      [
        "The contrast between 'asked' and 'gave' plus 'called it' signals sarcasm and protest.",
      ],
    ),
    q1(
      "kceng3-b-poem-13",
      "standard",
      "A poem in free verse still achieves rhythm through:",
      mcq(
        [
          "regular rhyme only",
          "line breaks, repetition, cadence and image",
          "nothing — it is random",
          "page numbers",
        ],
        1,
      ),
      "line breaks, repetition, cadence and image",
      ["Free verse replaces metre with organic rhythm."],
    ),
    q1(
      "kceng3-b-poem-14",
      "standard",
      "A poem written by an exile about 'the smell of home' most likely explores:",
      mcq(
        [
          "only cooking",
          "nostalgia, loss and the ache of displacement",
          "foreign food",
          "weather reports",
        ],
        1,
      ),
      "nostalgia, loss and the ache of displacement",
      ["Sensory memory of home is a classic exile theme."],
    ),
    q1(
      "kceng3-b-poem-15",
      "standard",
      "The 'context' question in a literature exam typically asks you to:",
      mcq(
        [
          "define every word",
          "show how historical/social background shapes the poem's meaning",
          "count the lines",
          "translate the poem",
        ],
        1,
      ),
      "show how historical/social background shapes the poem's meaning",
      ["Context answers link background to theme and attitude."],
    ),
    q1(
      "kceng3-b-poem-16",
      "advanced",
      "Extract: 'Our drums spoke before our tongues / and the elders knew the weight of silence.' This suggests the poem values:",
      mcq(
        [
          "modern technology",
          "oral tradition and the wisdom of elders",
          "silence as emptiness",
          "foreign languages",
        ],
        1,
      ),
      "oral tradition and the wisdom of elders",
      ["'Drums spoke' + 'elders knew' → reverence for oral culture."],
    ),
    q1(
      "kceng3-b-poem-17",
      "advanced",
      "A poem ends: 'The flag changes; the soil remains.' The final line most likely means:",
      mcq(
        [
          "flags are more important than soil",
          "political power changes but the land and people endure",
          "soil is polluted",
          "the poem is about farming only",
        ],
        1,
      ),
      "political power changes but the land and people endure",
      ["'Flag' symbolises rulers; 'soil' symbolises the enduring people/land."],
    ),
    q1(
      "kceng3-b-poem-18",
      "advanced",
      "When a poem uses both English and a local language, it most often signals:",
      mcq(
        [
          "the poet is confused",
          "a negotiation between cultures — often exploring identity",
          "a printing error",
          "that translation is impossible",
        ],
        1,
      ),
      "a negotiation between cultures — often exploring identity",
      ["Code-switching in poetry typically dramatises cultural identity."],
    ),
    q1(
      "kceng3-b-poem-19",
      "advanced",
      "A work song with a steady beat and repeated action words was originally composed to:",
      mcq(
        [
          "be read silently",
          "coordinate labour and lighten communal work",
          "advertise goods",
          "record history in books",
        ],
        1,
      ),
      "coordinate labour and lighten communal work",
      ["Work songs synchronise effort — rhythm serves function."],
    ),
    q1(
      "kceng3-b-poem-20",
      "advanced",
      "The strongest context answer for a poem about independence celebrations will:",
      mcq(
        [
          "only list the year",
          "link the celebration to what independence promised vs what was delivered",
          "describe the flag only",
          "say nothing about context",
        ],
        1,
      ),
      "link the celebration to what independence promised vs what was delivered",
      ["Context answers connect background to the poem's deeper tension."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Speech and article writing                               */
/* ------------------------------------------------------------------ */

const speechArticleWriting = makeConcept({
  slug: "speech-article-writing",
  title: "Speech and article writing",
  summary:
    "Plan and deliver formal speeches and write newspaper articles — structure, register, devices and audience awareness.",
  lesson: {
    objectives: [
      "Structure a formal speech: greeting, introduction, body, conclusion",
      "Choose appropriate register, rhetorical devices and audience engagement",
      "Write a well-structured newspaper article with a headline and paragraphs",
    ],
    explanation: [
      "A formal speech has a clear architecture: open with the prescribed salutation ('Your Excellency', 'Honourable Guests', 'Friends'), greet the audience, state your purpose, develop two or three main points with examples, then conclude with a call to action or memorable closing line. Speeches are heard, not read — use short sentences, repetition, rhetorical questions and direct address ('we', 'our') to hold attention. Devices like alliteration, tricolon ('We came, we saw, we conquered') and a repeated refrain make lines memorable.",
      "Register matters. A speech to students differs from one to chiefs: adjust vocabulary, formality and examples. Always know your audience — a sports day speech can be humorous; a funeral eulogy must be solemn. Time yourself: delivery notes (pause, gesture, emphasis) can be marked in brackets.",
      "A newspaper article is written for a mass reader. It needs a catchy but accurate headline, a strong opening paragraph (the 'lead' answering who/what/when/where), short paragraphs each developing one point, and a quotation or expert comment where possible. Articles differ from speeches in tone — more factual, less direct address — but still need a clear angle and opinion where appropriate (e.g., a letter to the editor or feature).",
    ],
    keyFacts: [
      {
        title: "Speech structure",
        statement:
          "Salutation → greeting → purpose → body points → conclusion/call to action.",
      },
      {
        title: "Audience awareness",
        statement: "Adjust register, examples and tone to who is listening.",
      },
      {
        title: "Speech devices",
        statement:
          "Repetition, rhetorical questions, tricolon, direct address, alliteration.",
      },
      {
        title: "Article lead",
        statement:
          "Opening paragraph answering who, what, when and where — the hook.",
      },
      {
        title: "Headline rule",
        statement:
          "Short, accurate, attention-grabbing — never clickbait that misleads.",
      },
    ],
    workedExample: {
      problem:
        "You are asked to give a farewell speech to classmates. Which opening is most appropriate?",
      steps: [
        "Farewell to peers needs warmth and shared memory, not excessive formality.",
        "'Friends, teachers and parents — thank you for three unforgettable years' matches occasion and audience.",
      ],
      answer:
        "A warm salutation naming the audience and occasion, followed by gratitude.",
    },
    commonMistakes: [
      "Reading a speech like an essay — no pauses, no direct address",
      "Wrong register — slang to elders, stiff formality to peers",
      "Articles with no headline or a headline unrelated to content",
      "Burying the news — the lead must come first",
    ],
    realLifeLink:
      "Speeches and articles are how public information travels — from graduation addresses to news reports and social media posts.",
  },
  principles: [
    {
      kind: "convention",
      title: "Audience-first writing",
      statement:
        "Every speech and article must be shaped by who receives it — register, length and devices follow the audience.",
    },
    {
      kind: "principle",
      title: "Lead with the point",
      statement:
        "In articles the key information goes in the first paragraph; in speeches the purpose is stated early.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-speechart-01",
      "foundation",
      "The correct opening salutation for a formal speech to the headteacher is closest to:",
      mcq(
        [
          "'Hey everyone!'",
          "'Honourable Headteacher, teachers and students'",
          "'Yo, check this out'",
          "starting mid-sentence",
        ],
        1,
      ),
      "'Honourable Headteacher, teachers and students'",
      ["Formal settings need formal salutations naming the audience."],
    ),
    q1(
      "kceng3-b-speechart-02",
      "foundation",
      "A speech differs from an essay mainly because it is:",
      mcq(
        [
          "always longer",
          "delivered aloud to a live audience",
          "never structured",
          "written on paper only",
        ],
        1,
      ),
      "delivered aloud to a live audience",
      ["Speeches must work in the ear, not just on the page."],
    ),
    q1(
      "kceng3-b-speechart-03",
      "foundation",
      "The 'lead' paragraph of a newspaper article should:",
      mcq(
        [
          "tell the oldest background first",
          "answer who, what, when and where with the key news",
          "list every quotation",
          "be saved for the end",
        ],
        1,
      ),
      "answer who, what, when and where with the key news",
      ["Journalism puts the most important facts first."],
    ),
    q1(
      "kceng3-b-speechart-04",
      "foundation",
      "Direct address in a speech means:",
      mcq(
        [
          "speaking to oneself",
          "addressing the audience directly with 'you', 'we', 'our'",
          "reading from notes",
          "whispering",
        ],
        1,
      ),
      "addressing the audience directly with 'you', 'we', 'our'",
      ["'We' unites speaker and listeners."],
    ),
    q1(
      "kceng3-b-speechart-05",
      "foundation",
      "A headline for a news article must be:",
      mcq(
        [
          "as long as possible",
          "short, accurate and attention-grabbing",
          "in another language",
          "unrelated to the story",
        ],
        1,
      ),
      "short, accurate and attention-grabbing",
      ["Headlines summarise accurately — no misleading clickbait."],
    ),
    q1(
      "kceng3-b-speechart-06",
      "foundation",
      "The body of a speech should contain:",
      mcq(
        [
          "one very long paragraph",
          "two or three main points developed with examples",
          "only jokes",
          "the salutation again",
        ],
        1,
      ),
      "two or three main points developed with examples",
      ["Few clear points beat many rushed ones."],
    ),
    q1(
      "kceng3-b-speechart-07",
      "foundation",
      "The ending of a speech should normally include:",
      mcq(
        [
          "a sudden stop",
          "a conclusion or call to action",
          "a new topic",
          "an apology",
        ],
        1,
      ),
      "a conclusion or call to action",
      ["Close with purpose — summarise or urge action."],
    ),
    q1(
      "kceng3-b-speechart-08",
      "foundation",
      "Repetition in a speech is used to:",
      mcq(
        [
          "waste time",
          "emphasise key ideas and make them memorable",
          "confuse the audience",
          "fill silence",
        ],
        1,
      ),
      "emphasise key ideas and make them memorable",
      ["'We shall fight on the beaches' works by repetition."],
    ),
    q1(
      "kceng3-b-speechart-09",
      "standard",
      "You are addressing a mixed audience of students and parents about school discipline. The best register is:",
      mcq(
        [
          "pure slang",
          "respectful but accessible language with relevant examples for both groups",
          "heavy legal jargon",
          "whispers",
        ],
        1,
      ),
      "respectful but accessible language with relevant examples for both groups",
      ["Match vocabulary to the audience while staying respectful."],
    ),
    q1(
      "kceng3-b-speechart-10",
      "standard",
      "A rhetorical question in a speech:",
      mcq(
        [
          "expects no answer because it makes a point",
          "is a mistake",
          "must be answered aloud",
          "is only for essays",
        ],
        0,
      ),
      "expects no answer because it makes a point",
      ["'Are we ready to fail?' engages without needing an answer."],
    ),
    q1(
      "kceng3-b-speechart-11",
      "standard",
      "A 'tricolon' is a rhetorical device using:",
      mcq(
        [
          "three rhyming words",
          "three parallel phrases for rhythm and emphasis",
          "three speakers",
          "three topics at once",
        ],
        1,
      ),
      "three parallel phrases for rhythm and emphasis",
      ["'We came, we saw, we conquered' — the rule of three."],
    ),
    q1(
      "kceng3-b-speechart-12",
      "standard",
      "In a news article, paragraphs after the lead should:",
      mcq(
        [
          "repeat the headline",
          "each develop one aspect: background, quotes, detail, reaction",
          "be as long as possible",
          "contain only questions",
        ],
        1,
      ),
      "each develop one aspect: background, quotes, detail, reaction",
      ["One idea per paragraph keeps articles readable."],
    ),
    q1(
      "kceng3-b-speechart-13",
      "standard",
      "Quotations in a news article serve to:",
      mcq(
        [
          "fill space",
          "add credibility, colour and direct testimony",
          "avoid facts",
          "shorten the article",
        ],
        1,
      ),
      "add credibility, colour and direct testimony",
      ["Eyewitness and official quotes are journalistic evidence."],
    ),
    q1(
      "kceng3-b-speechart-14",
      "standard",
      "Delivery notes like '(pause)' or '(gesture to crowd)' in a speech script help the speaker to:",
      mcq(
        [
          "look professional on paper",
          "plan timing, emphasis and stage presence",
          "add words to the speech",
          "confuse the audience",
        ],
        1,
      ),
      "plan timing, emphasis and stage presence",
      ["Speeches are performances — mark the non-verbal delivery."],
    ),
    q1(
      "kceng3-b-speechart-15",
      "standard",
      "A letter to the editor differs from a news report because it:",
      mcq(
        [
          "is always fictional",
          "expresses the writer's opinion on a public issue",
          "has no title",
          "is read aloud",
        ],
        1,
      ),
      "expresses the writer's opinion on a public issue",
      ["Opinion pieces argue a viewpoint; reports present facts."],
    ),
    q1(
      "kceng3-b-speechart-16",
      "advanced",
      "A speaker opens: 'My people, the rains have failed us again.' This opening works because it:",
      mcq(
        [
          "is too informal",
          "uses direct address and a shared crisis to build rapport",
          "avoids the topic",
          "is a question",
        ],
        1,
      ),
      "uses direct address and a shared crisis to build rapport",
      ["'My people' + shared hardship creates immediate connection."],
    ),
    q1(
      "kceng3-b-speechart-17",
      "advanced",
      "The strongest conclusion to a speech on environmental conservation would:",
      mcq(
        [
          "introduce a new topic",
          "return to the opening theme and urge a specific action",
          "apologise for speaking",
          "read the notes aloud",
        ],
        1,
      ),
      "return to the opening theme and urge a specific action",
      ["Circular structure plus a call to action makes endings land."],
    ),
    q1(
      "kceng3-b-speechart-18",
      "advanced",
      "Which headline best fits an article reporting that a school won a national science fair?",
      mcq(
        [
          "'Local school does very well in competition'",
          "'Our school tops national science fair'",
          "'Science is interesting'",
          "'Young people and their future'",
        ],
        1,
      ),
      "'Our school tops national science fair'",
      ["Specific, active and accurate — names who and what."],
    ),
    q1(
      "kceng3-b-speechart-19",
      "advanced",
      "An article about a road accident should include all EXCEPT:",
      mcq(
        [
          "time and location of the accident",
          "the reporter's personal opinions about drivers",
          "casualty details if confirmed",
          "comments from witnesses or officials",
        ],
        1,
      ),
      "the reporter's personal opinions about drivers",
      ["News reports aim for objectivity; opinion belongs in editorials."],
    ),
    q1(
      "kceng3-b-speechart-20",
      "advanced",
      "In a speech, the phrase 'Let us rise as one' mainly functions as:",
      mcq(
        [
          "a stage direction",
          "a unifying call that ends on collective resolve",
          "a factual claim",
          "a quotation",
        ],
        1,
      ),
      "a unifying call that ends on collective resolve",
      ["Collective 'let us' phrasing rallies the audience."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 5: Narrative and descriptive writing craft                  */
/* ------------------------------------------------------------------ */

const narrativeDescriptiveCraft = makeConcept({
  slug: "narrative-descriptive-craft",
  title: "Narrative and descriptive writing craft",
  summary:
    "Build engaging narratives and vivid descriptions using plot structure, characterisation, sensory detail, imagery and tone.",
  lesson: {
    objectives: [
      "Structure a narrative with orientation, complication, climax and resolution",
      "Use description — sight, sound, smell, touch, taste — to create vivid scenes",
      "Choose tone, imagery and sentence variety for effect",
    ],
    explanation: [
      "A narrative is a story: it needs characters, a setting, a plot and usually a point. The classic structure runs orientation (who, where, when) → rising action/complication → climax (peak tension) → resolution. Keep the plot focused — one central problem the protagonist must face. Characterisation in narrative comes through action, dialogue and description; let characters reveal themselves rather than explaining everything. First person ('I') creates intimacy; third person allows wider perspective.",
      "Description answers 'what does it look/sound/feel/smell/taste like?' Sensory detail makes scenes real — the smell of rain on dust, the sound of a matatu's horn, the feel of a rough wooden desk. Imagery goes further: similes ('as brave as a lion'), metaphors ('the classroom was a zoo'), personification ('the wind whispered'). Vary sentence length — short sentences for tension ('He ran. Nobody followed.'), longer ones for description and calm.",
      "Tone is the writer's attitude toward the subject — nostalgic, bitter, joyful, ominous. Descriptive writing can stand alone (describe a market, a storm, a person) or serve a narrative. The strongest descriptions select details — not everything, but the telling details that create a mood. Show, don't tell: instead of 'she was angry', write 'she folded her arms and refused to look at him'.",
    ],
    keyFacts: [
      {
        title: "Narrative arc",
        statement: "Orientation → complication → climax → resolution.",
      },
      {
        title: "Five senses",
        statement:
          "Sight, sound, smell, touch, taste — anchor description in the body.",
      },
      {
        title: "Show, don't tell",
        statement: "Reveal emotion through action and detail, not labels.",
      },
      {
        title: "Sentence variety",
        statement:
          "Short for tension, long for description — rhythm shapes pace.",
      },
      {
        title: "Tone",
        statement: "The writer's attitude — choose one and sustain it.",
      },
    ],
    workedExample: {
      problem: "Rewrite 'The market was noisy' as vivid description.",
      steps: [
        "Add senses: sound of vendors calling, smell of ripe fruit and diesel.",
        "Add movement and colour: baskets heaped, porters weaving, light through awnings.",
      ],
      answer:
        "Vendors' cries rose over the hiss of diesel; fruit piled in rainbow heaps while porters wove between stalls heavy with crates.",
    },
    commonMistakes: [
      "Telling emotions instead of showing them through action",
      "Over-describing — listing every detail kills pace",
      "Flat tone that shifts without reason",
      "Plots with no clear problem or resolution",
    ],
    realLifeLink:
      "Narrative and descriptive skill powers everything from stories and speeches to effective marketing and journalism.",
  },
  principles: [
    {
      kind: "principle",
      title: "Show don't tell",
      statement:
        "Emotion and character are revealed through concrete action, dialogue and sensory detail, not abstract labels.",
    },
    {
      kind: "convention",
      title: "Narrative structure",
      statement:
        "Stories follow orientation, complication, climax and resolution — a controlled arc of tension.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-narr-01",
      "foundation",
      "The four essential elements of a narrative are:",
      mcq(
        [
          "title, font, length, price",
          "characters, setting, plot and theme",
          "grammar, spelling, punctuation, vocabulary",
          "beginning, middle, end, title",
        ],
        1,
      ),
      "characters, setting, plot and theme",
      ["Story needs who, where, what happens and why it matters."],
    ),
    q1(
      "kceng3-b-narr-02",
      "foundation",
      "'Show, don't tell' means:",
      mcq(
        [
          "avoid all description",
          "reveal emotion through action and detail rather than naming it",
          "only use dialogue",
          "hide the plot",
        ],
        1,
      ),
      "reveal emotion through action and detail rather than naming it",
      ["'Her hands shook' shows fear better than 'she was afraid'."],
    ),
    q1(
      "kceng3-b-narr-03",
      "foundation",
      "The 'orientation' in a narrative is:",
      mcq(
        [
          "the climax",
          "the opening that establishes who, where and when",
          "the resolution",
          "a flashback",
        ],
        1,
      ),
      "the opening that establishes who, where and when",
      ["Orientation grounds the reader before conflict begins."],
    ),
    q1(
      "kceng3-b-narr-04",
      "foundation",
      "The five senses used in description are:",
      mcq(
        [
          "colour, size, shape, weight, speed",
          "sight, sound, smell, touch, taste",
          "happy, sad, angry, calm, scared",
          "past, present, future, now, then",
        ],
        1,
      ),
      "sight, sound, smell, touch, taste",
      ["Sensory detail makes scenes physically real."],
    ),
    q1(
      "kceng3-b-narr-05",
      "foundation",
      "A simile compares two things using:",
      mcq(["'is' or 'was'", "'like' or 'as'", "rhyme", "a question"], 1),
      "'like' or 'as'",
      ["'Brave as a lion' — simile signals comparison."],
    ),
    q1(
      "kceng3-b-narr-06",
      "foundation",
      "The climax of a story is:",
      mcq(
        [
          "the first paragraph",
          "the point of highest tension or turning point",
          "always sad",
          "the author's note",
        ],
        1,
      ),
      "the point of highest tension or turning point",
      ["Climax = peak conflict where the outcome hangs."],
    ),
    q1(
      "kceng3-b-narr-07",
      "foundation",
      "Personification gives human qualities to:",
      mcq(
        [
          "only people",
          "non-human things — 'the wind whispered'",
          "numbers only",
          "titles",
        ],
        1,
      ),
      "non-human things — 'the wind whispered'",
      ["Personification animates the natural world."],
    ),
    q1(
      "kceng3-b-narr-08",
      "foundation",
      "Tone in writing refers to:",
      mcq(
        [
          "the font used",
          "the writer's attitude toward the subject",
          "the grammar",
          "the plot",
        ],
        1,
      ),
      "the writer's attitude toward the subject",
      ["Tone: nostalgic, bitter, joyful, ominous — sustained attitude."],
    ),
    q1(
      "kceng3-b-narr-09",
      "standard",
      "Which sentence best 'shows' that a character is nervous?",
      mcq(
        [
          "He was very nervous.",
          "His fingers drummed the table and he kept glancing at the door.",
          "Nervousness filled him.",
          "He felt scared inside.",
        ],
        1,
      ),
      "His fingers drummed the table and he kept glancing at the door.",
      ["Physical action reveals emotion without naming it."],
    ),
    q1(
      "kceng3-b-narr-10",
      "standard",
      "In a first-person narrative, the narrator:",
      mcq(
        [
          "knows everything about all characters",
          "is a character in the story telling 'I'",
          "is never involved",
          "uses 'they' only",
        ],
        1,
      ),
      "is a character in the story telling 'I'",
      ["First person = limited viewpoint inside the story."],
    ),
    q1(
      "kceng3-b-narr-11",
      "standard",
      "Short sentences like 'He ran. Nobody followed.' mainly create:",
      mcq(["confusion", "tension and pace", "length", "humour"], 1),
      "tension and pace",
      ["Sentence rhythm mimics urgency."],
    ),
    q1(
      "kceng3-b-narr-12",
      "standard",
      "A descriptive paragraph about a market is strongest when it focuses on:",
      mcq(
        [
          "every object in detail",
          "selected details that create one dominant mood",
          "the writer's homework",
          "abstract ideas only",
        ],
        1,
      ),
      "selected details that create one dominant mood",
      ["Selection + dominant impression beats exhaustive listing."],
    ),
    q1(
      "kceng3-b-narr-13",
      "standard",
      "Dialogue in a narrative should mainly:",
      mcq(
        [
          "repeat the narration",
          "reveal character and advance the plot",
          "be as long as possible",
          "avoid contractions",
        ],
        1,
      ),
      "reveal character and advance the plot",
      ["Every line of speech should do work."],
    ),
    q1(
      "kceng3-b-narr-14",
      "standard",
      "'The old man's eyes were milky pools of forgotten summers' is an example of:",
      mcq(["a list", "metaphor", "a question", "a stage direction"], 1),
      "metaphor",
      ["Eyes compared directly to pools — metaphor."],
    ),
    q1(
      "kceng3-b-narr-15",
      "standard",
      "The resolution of a narrative is where:",
      mcq(
        [
          "the problem begins",
          "the conflict is settled and loose ends tied",
          "the climax occurs",
          "the setting is described",
        ],
        1,
      ),
      "the conflict is settled and loose ends tied",
      ["Resolution answers 'what happened after?'"],
    ),
    q1(
      "kceng3-b-narr-16",
      "advanced",
      "A story about a drought-stricken village gains depth when the writer describes the land as 'a cracked mirror reflecting a sky that no longer answered'. This technique is:",
      mcq(
        [
          "plain statement",
          "extended imagery creating mood and meaning",
          "a list of facts",
          "dialogue",
        ],
        1,
      ),
      "extended imagery creating mood and meaning",
      ["Sustained metaphor deepens theme beyond literal description."],
    ),
    q1(
      "kceng3-b-narr-17",
      "advanced",
      "Which revision best improves 'The wedding was nice' as descriptive writing?",
      mcq(
        [
          "The wedding was very, very nice indeed.",
          "Bridesmaids' laughter threaded through the marigold arches while the bride's veil caught the afternoon light.",
          "Weddings are nice events.",
          "It was a nice wedding with nice people.",
        ],
        1,
      ),
      "Bridesmaids' laughter threaded through the marigold arches while the bride's veil caught the afternoon light.",
      ["Specific sensory detail replaces the empty adjective 'nice'."],
    ),
    q1(
      "kceng3-b-narr-18",
      "advanced",
      "A flashback in a narrative primarily serves to:",
      mcq(
        [
          "slow the story randomly",
          "reveal past events that explain present action or character",
          "repeat the ending",
          "introduce new characters only",
        ],
        1,
      ),
      "reveal past events that explain present action or character",
      ["Backstory motivates present choices."],
    ),
    q1(
      "kceng3-b-narr-19",
      "advanced",
      "In describing a corrupt official, the writer writes 'his smile arrived a half-second late, like a mask lowered over a face'. The dominant effect is:",
      mcq(
        [
          "warmth",
          "suggesting hidden duplicity beneath a pleasant surface",
          "humour",
          "confusion",
        ],
        1,
      ),
      "suggesting hidden duplicity beneath a pleasant surface",
      ["The delayed smile + mask metaphor imply insincerity."],
    ),
    q1(
      "kceng3-b-narr-20",
      "advanced",
      "The strongest narrative openings typically:",
      mcq(
        [
          "begin with weather reports",
          "hook the reader with action, voice, mystery or a striking image",
          "start with the ending explained",
          "list all characters' biographies",
        ],
        1,
      ),
      "hook the reader with action, voice, mystery or a striking image",
      ["Openings earn attention — in medias res or voice-driven starts work."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 6: Editing and proofreading                                 */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */

const editingProofreading = makeConcept({
  slug: "editing-proofreading",
  title: "Editing and proofreading",
  summary:
    "Revise and proofread written work — structure, clarity, grammar, punctuation, spelling and formatting.",
  lesson: {
    objectives: [
      "Distinguish editing (structure and style) from proofreading (surface errors)",
      "Identify and correct common grammar, punctuation and spelling errors",
      "Apply a systematic proofreading checklist",
    ],
    explanation: [
      "Editing and proofreading are different stages. Editing improves content and structure: are ideas clear and ordered? Do paragraphs flow? Is the register consistent? Does every sentence earn its place? Proofreading then hunts surface errors: spelling, punctuation, grammar, capitalisation, agreement, tense consistency and formatting. Do editing first — polishing errors in a badly structured piece wastes effort.",
      "Common error categories: subject-verb agreement ('the students is' → 'are'), tense shifts, run-on sentences and comma splices, apostrophe misuse ('its' vs 'it's', 'their/there/they're'), double negatives, wrong word choice (affect/effect, than/then), and sentence fragments. Punctuation errors include missing commas after introductory phrases, incorrect apostrophes in plurals, and question/exclamation confusion.",
      "Systematic proofreading beats casual rereading: read aloud (the ear catches what the eye skips), check one error type at a time, verify names/dates/figures against sources, and check formatting last — margins, headings, numbering, paragraphs. Build a personal checklist of your recurring mistakes. For exams, reserve dedicated proofreading time rather than tacking it on.",
    ],
    keyFacts: [
      {
        title: "Editing vs proofreading",
        statement:
          "Editing = structure and style; proofreading = surface errors.",
      },
      {
        title: "Agreement",
        statement: "Verbs must agree with subjects; pronouns with their nouns.",
      },
      {
        title: "Apostrophes",
        statement: "Show possession or contraction — never ordinary plurals.",
      },
      {
        title: "Read aloud",
        statement:
          "The ear catches run-ons and awkward phrasing the eye skips.",
      },
      {
        title: "Proofreading order",
        statement:
          "Content → structure → grammar → punctuation → spelling → format.",
      },
    ],
    workedExample: {
      problem:
        "Correct: 'The team are winning they're game, its been a great season'.",
      steps: [
        "'team are' → 'team is' (collective noun singular) or keep plural if members act individually.",
        "'they're game' → 'their game'; 'its' → 'it's' (it is).",
      ],
      answer: "'The team is winning their game; it's been a great season.'",
    },
    commonMistakes: [
      "Proofreading on screen only — print or change font to catch errors",
      "Fixing spelling but missing agreement or tense shifts",
      "Confusing its/it's, their/there/they're",
      "No time reserved for proofreading in exams",
    ],
    realLifeLink:
      "Error-free writing signals competence — emails, reports and applications are judged on polish.",
  },
  principles: [
    {
      kind: "convention",
      title: "Edit before proofread",
      statement:
        "Fix structure and content first, then hunt surface errors — never polish a broken draft.",
    },
    {
      kind: "principle",
      title: "One error at a time",
      statement:
        "Systematic proofreading checks a single error category per pass for maximum accuracy.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-edit-01",
      "foundation",
      "Editing differs from proofreading because editing focuses on:",
      mcq(
        [
          "spelling only",
          "structure, content and style",
          "capital letters",
          "page numbers",
        ],
        1,
      ),
      "structure, content and style",
      ["Editing reshapes; proofreading polishes."],
    ),
    q1(
      "kceng3-b-edit-02",
      "foundation",
      "Proofreading mainly catches:",
      mcq(
        [
          "bad arguments",
          "spelling, punctuation and grammar errors",
          "weak plots",
          "long sentences only",
        ],
        1,
      ),
      "spelling, punctuation and grammar errors",
      ["Surface-level mistakes are proofreading's job."],
    ),
    q1(
      "kceng3-b-edit-03",
      "foundation",
      "'Its raining today' should be corrected to:",
      mcq(
        [
          "Its' raining today",
          "It's raining today",
          "It is' raining today",
          "Its raining today's",
        ],
        1,
      ),
      "It's raining today",
      ["'It's' = it is; 'its' = belonging to it."],
    ),
    q1(
      "kceng3-b-edit-04",
      "foundation",
      "Which sentence has correct subject-verb agreement?",
      mcq(
        [
          "The list of items are on the desk.",
          "The list of items is on the desk.",
          "The items is on the desk.",
          "The list are on the desk.",
        ],
        1,
      ),
      "The list of items is on the desk.",
      ["Subject 'list' is singular — 'of items' doesn't change that."],
    ),
    q1(
      "kceng3-b-edit-05",
      "foundation",
      "Apostrophes are used for:",
      mcq(
        [
          "plural nouns",
          "possession and contractions",
          "emphasis",
          "questions only",
        ],
        1,
      ),
      "possession and contractions",
      ["'John's book' / 'don't' — never '1990's' for plural."],
    ),
    q1(
      "kceng3-b-edit-06",
      "foundation",
      "Reading your work aloud while proofreading helps because:",
      mcq(
        [
          "it is faster",
          "the ear catches awkward phrasing and run-on sentences the eye misses",
          "it impresses teachers",
          "it is required",
        ],
        1,
      ),
      "the ear catches awkward phrasing and run-on sentences the eye misses",
      ["Sound reveals what silent scanning skips."],
    ),
    q1(
      "kceng3-b-edit-07",
      "foundation",
      "'Their going to the market' should be:",
      mcq(
        [
          "Their' going to the market",
          "They're going to the market",
          "There going to the market",
          "Theirs going to the market",
        ],
        1,
      ),
      "They're going to the market",
      ["'They're' = they are; 'their' = possession; 'there' = place."],
    ),
    q1(
      "kceng3-b-edit-08",
      "foundation",
      "A run-on sentence is:",
      mcq(
        [
          "a sentence that runs fast",
          "two or more complete sentences joined without proper punctuation",
          "a very short sentence",
          "a question",
        ],
        1,
      ),
      "two or more complete sentences joined without proper punctuation",
      ["'I woke up I was late' — needs a period, semicolon or conjunction."],
    ),
    q1(
      "kceng3-b-edit-09",
      "standard",
      "Correct this sentence: 'Neither the teacher nor the students was ready.'",
      mcq(
        [
          "Neither the teacher nor the students were ready.",
          "Neither the teacher nor the students is ready.",
          "Neither teacher nor students was ready.",
          "Neither the teacher or the students was ready.",
        ],
        0,
      ),
      "Neither the teacher nor the students were ready.",
      [
        "With 'neither/nor', the verb agrees with the nearer subject ('students').",
      ],
    ),
    q1(
      "kceng3-b-edit-10",
      "standard",
      "'She don't like maths' contains which error?",
      mcq(
        [
          "spelling",
          "subject-verb agreement — should be 'doesn't'",
          "punctuation",
          "capitalisation",
        ],
        1,
      ),
      "subject-verb agreement — should be 'doesn't'",
      ["Third-person singular needs 'does' / '-s' verb forms."],
    ),
    q1(
      "kceng3-b-edit-11",
      "standard",
      "A comma splice is:",
      mcq(
        [
          "a missing comma after 'and'",
          "two independent clauses joined only by a comma",
          "too many commas",
          "a comma in the wrong paragraph",
        ],
        1,
      ),
      "two independent clauses joined only by a comma",
      ["'It rained, we stayed home' is a splice — use a period or 'so'."],
    ),
    q1(
      "kceng3-b-edit-12",
      "standard",
      "When proofreading, checking ONE error type at a time is recommended because:",
      mcq(
        [
          "it looks busy",
          "it prevents the eye from skipping over recurring mistakes",
          "teachers require it",
          "it is faster to type",
        ],
        1,
      ),
      "it prevents the eye from skipping over recurring mistakes",
      ["Focused passes beat unfocused rereading."],
    ),
    q1(
      "kceng3-b-edit-13",
      "standard",
      "'The childrens toys were scattered' should be:",
      mcq(
        [
          "The children's toys were scattered.",
          "The childrens' toys were scattered.",
          "The childrens toy's were scattered.",
          "The childrens toys' were scattered.",
        ],
        0,
      ),
      "The children's toys were scattered.",
      [
        "Plural 'children' already ends in -s; apostrophe shows possession only.",
      ],
    ),
    q1(
      "kceng3-b-edit-14",
      "standard",
      "Which is the correct order of revision stages?",
      mcq(
        [
          "spelling → structure → ideas",
          "content and structure first, then grammar, punctuation, spelling and format",
          "format → spelling → ideas",
          "random order",
        ],
        1,
      ),
      "content and structure first, then grammar, punctuation, spelling and format",
      ["Polish only after the piece works."],
    ),
    q1(
      "kceng3-b-edit-15",
      "standard",
      "'I should of gone' should be corrected to:",
      mcq(
        [
          "I should of went",
          "I should have gone",
          "I should had gone",
          "I should of go",
        ],
        1,
      ),
      "I should have gone",
      ["'Should've' sounds like 'should of' but is 'should have'."],
    ),
    q1(
      "kceng3-b-edit-16",
      "advanced",
      "'The data shows that the results was significant' contains TWO errors. They are:",
      mcq(
        [
          "spelling and punctuation",
          "'data' agreement ambiguity aside, 'results was' should be 'results were' — plus check 'shows' vs 'show'",
          "only a missing comma",
          "capitalisation only",
        ],
        1,
      ),
      "'data' agreement ambiguity aside, 'results was' should be 'results were' — plus check 'shows' vs 'show'",
      [
        "'Results' is plural → 'were'; 'data' is plural in formal usage → 'show'.",
      ],
    ),
    q1(
      "kceng3-b-edit-17",
      "advanced",
      "The sentence 'Walking to school, the rain soaked my uniform' is faulty because:",
      mcq(
        [
          "it is too short",
          "the dangling modifier makes it sound like the rain was walking",
          "it uses the past tense",
          "it has no subject",
        ],
        1,
      ),
      "the dangling modifier makes it sound like the rain was walking",
      ["Opening phrase must attach to the subject doing the action."],
    ),
    q1(
      "kceng3-b-edit-18",
      "advanced",
      "In exam conditions, the most effective proofreading strategy is to:",
      mcq(
        [
          "skip it entirely",
          "reserve a few minutes and check systematically: agreement, tense, punctuation, spelling",
          "only check the first paragraph",
          "ask someone else",
        ],
        1,
      ),
      "reserve a few minutes and check systematically: agreement, tense, punctuation, spelling",
      ["Planned proofreading time catches what rushed rereading misses."],
    ),
    q1(
      "kceng3-b-edit-19",
      "advanced",
      "'Between you and I' should be:",
      mcq(
        [
          "Between you and I' is correct",
          "Between you and me",
          "Between you and myself",
          "Between I and you",
        ],
        1,
      ),
      "Between you and me",
      ["Prepositions take object pronouns — 'me', not 'I'."],
    ),
    q1(
      "kceng3-b-edit-20",
      "advanced",
      "A writer keeps writing 'alot' instead of 'a lot'. This is an error of:",
      mcq(
        [
          "grammar",
          "spelling/word form — 'a lot' is always two words",
          "punctuation",
          "capitalisation",
        ],
        1,
      ),
      "spelling/word form — 'a lot' is always two words",
      ["Common misspelling caught only by dictionary-level checking."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 7: Extended comprehension and summary                       */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */

const extendedComprehension = makeConcept({
  slug: "extended-comprehension-summary",
  title: "Extended comprehension and summary",
  summary:
    "Answer multi-paragraph comprehension questions and write one-third-length summaries in your own words.",
  lesson: {
    objectives: [
      "Skim for gist and scan for specific detail in extended passages",
      "Infer meaning, tone and purpose beyond literal statements",
      "Write a précis-style summary at one-third the original length",
    ],
    explanation: [
      "Extended comprehension passages are longer and denser than short ones. Strategy: read the questions FIRST to know what to hunt for, then skim the passage for structure (topic sentences usually carry main ideas), then scan for keywords from the questions. Literal questions ask 'what does the text say'; inferential questions ask 'what does it mean' — answer these by combining evidence from several lines. Vocabulary-in-context questions expect you to deduce meaning from surrounding words, not reach for a dictionary.",
      "Question types to recognise: 'according to the passage' (literal — find and quote the idea), 'the writer suggests that' (inference), 'the tone is' (attitude — positive, critical, nostalgic), 'the word X in line Y means' (contextual definition), and 'why did the author mention Z' (purpose). Always ground answers in the text — avoid importing outside knowledge.",
      "A summary compresses a passage to about one-third its length in YOUR OWN words. Rules: no quotations (unless a term cannot be paraphrased), no personal comment or opinion, present tense for general truths, past tense for events, keep the original sequence, and preserve the author's key points — especially the conclusion. Delete examples, repetition and minor detail. Mark schemes reward coverage of main ideas, correct sequencing and concision — not elegance.",
    ],
    keyFacts: [
      {
        title: "Questions first",
        statement:
          "Read questions before the passage — they tell you what to hunt for.",
      },
      {
        title: "Literal vs inference",
        statement:
          "Literal = stated in text; inference = deduced from evidence.",
      },
      {
        title: "Summary length",
        statement:
          "Roughly one-third of the original word count, own words, no comment.",
      },
      {
        title: "Summary rules",
        statement: "No quotes, no opinion, preserve sequence and tense logic.",
      },
      {
        title: "Vocabulary in context",
        statement:
          "Deduce word meaning from surrounding clues, not the dictionary.",
      },
    ],
    workedExample: {
      problem:
        "Passage: 'The river, once the town's lifeblood, now carries filth. Fishermen who once filled baskets return empty-handed. The council promises action, but the stench rises with each rain.' Summarise in one sentence.",
      steps: [
        "Main idea: river polluted → fishing ruined; council slow to act.",
        "Compress: 'Pollution has destroyed the river's fishing industry while promised council action remains unfulfilled.'",
      ],
      answer:
        "Pollution has destroyed the river's fishing industry while promised council action remains unfulfilled.",
    },
    commonMistakes: [
      "Answering inference questions with literal quotations",
      "Summaries that copy phrases verbatim or add personal opinion",
      "Ignoring 'according to the passage' — importing outside knowledge",
      "Exceeding the one-third length or dropping key points",
    ],
    realLifeLink:
      "Comprehension and précis skills transfer to report writing, meeting minutes and any job requiring fast, accurate reading.",
  },
  principles: [
    {
      kind: "principle",
      title: "Text-grounded answers",
      statement:
        "Every comprehension answer must be supported by evidence inside the passage — never outside knowledge.",
    },
    {
      kind: "convention",
      title: "Summary discipline",
      statement:
        "A summary is one-third length, in your own words, in the original sequence, with no comment or quotation.",
    },
  ],
  questions: [
    q1(
      "kceng3-b-comp-01",
      "foundation",
      "Before reading an extended comprehension passage, you should:",
      mcq(
        [
          "read it twice quickly",
          "read the questions first to know what to look for",
          "summarise it immediately",
          "skip the title",
        ],
        1,
      ),
      "read the questions first to know what to look for",
      ["Questions act as a reading map."],
    ),
    q1(
      "kceng3-b-comp-02",
      "foundation",
      "A 'literal' comprehension question asks you to find:",
      mcq(
        [
          "hidden meanings",
          "information stated directly in the passage",
          "your own opinion",
          "the author's biography",
        ],
        1,
      ),
      "information stated directly in the passage",
      ["Literal = what the text says, not what it implies."],
    ),
    q1(
      "kceng3-b-comp-03",
      "foundation",
      "The ideal length of a summary is:",
      mcq(
        [
          "the same as the original",
          "about one-third of the original",
          "one sentence always",
          "ten pages",
        ],
        1,
      ),
      "about one-third of the original",
      ["One-third is the standard précis compression."],
    ),
    q1(
      "kceng3-b-comp-04",
      "foundation",
      "A summary must NOT contain:",
      mcq(
        [
          "main ideas",
          "personal opinions or quotations",
          "the original sequence",
          "key facts",
        ],
        1,
      ),
      "personal opinions or quotations",
      ["Summaries report; they do not argue or borrow."],
    ),
    q1(
      "kceng3-b-comp-05",
      "foundation",
      "Skimming a passage means:",
      mcq(
        [
          "reading every word slowly",
          "reading quickly for the general idea and structure",
          "translating it",
          "counting paragraphs",
        ],
        1,
      ),
      "reading quickly for the general idea and structure",
      ["Skim = gist; scan = hunting specific details."],
    ),
    q1(
      "kceng3-b-comp-06",
      "foundation",
      "Scanning differs from skimming because scanning:",
      mcq(
        [
          "reads everything",
          "hunts for specific keywords or details",
          "is slower",
          "ignores questions",
        ],
        1,
      ),
      "hunts for specific keywords or details",
      ["Scan = targeted search for names, dates, answers."],
    ),
    q1(
      "kceng3-b-comp-07",
      "foundation",
      "A vocabulary-in-context question expects you to:",
      mcq(
        [
          "use a dictionary",
          "deduce the word's meaning from surrounding clues",
          "guess randomly",
          "skip it",
        ],
        1,
      ),
      "deduce the word's meaning from surrounding clues",
      ["Context supplies the definition."],
    ),
    q1(
      "kceng3-b-comp-08",
      "foundation",
      "In a summary, examples and minor details should be:",
      mcq(
        [
          "included fully",
          "deleted — only main ideas survive",
          "put first",
          "quoted",
        ],
        1,
      ),
      "deleted — only main ideas survive",
      ["Compression removes illustration, keeps argument."],
    ),
    q1(
      "kceng3-b-comp-09",
      "standard",
      "Passage: 'The drought had cracked the earth into a mosaic of dust. Maize withered in the rows; the riverbed showed only white stones.' The mood is best described as:",
      mcq(["joyful", "bleak and desolate", "comic", "romantic"], 1),
      "bleak and desolate",
      ["Crisp details of drought and death build desolation."],
    ),
    q1(
      "kceng3-b-comp-10",
      "standard",
      "Passage: 'She called the plan brilliant, though her folded arms suggested otherwise.' The writer's tone toward the plan is:",
      mcq(
        [
          "fully approving",
          "skeptical — the praise is undercut by her body language",
          "furious",
          "indifferent",
        ],
        1,
      ),
      "skeptical — the praise is undercut by her body language",
      ["'Though... otherwise' signals doubt beneath the words."],
    ),
    q1(
      "kceng3-b-comp-11",
      "standard",
      "'According to the passage' questions require answers that are:",
      mcq(
        [
          "your personal view",
          "faithful to what the text explicitly states",
          "longer than the passage",
          "in quotation marks always",
        ],
        1,
      ),
      "faithful to what the text explicitly states",
      ["Literal questions test accurate retrieval."],
    ),
    q1(
      "kceng3-b-comp-12",
      "standard",
      "The phrase 'an inference question' means you must:",
      mcq(
        [
          "copy a sentence",
          "deduce an unstated meaning from clues in the text",
          "summarise the whole book",
          "translate the passage",
        ],
        1,
      ),
      "deduce an unstated meaning from clues in the text",
      ["Inference = reading between the lines with evidence."],
    ),
    q1(
      "kceng3-b-comp-13",
      "standard",
      "When summarising, tense should generally be:",
      mcq(
        [
          "always future",
          "past for events, present for general truths — matching the original logic",
          "always present only",
          "mixed randomly",
        ],
        1,
      ),
      "past for events, present for general truths — matching the original logic",
      ["Keep the author's time frame."],
    ),
    q1(
      "kceng3-b-comp-14",
      "standard",
      "Passage: 'The headteacher praised the team's discipline, yet the trophy remained in the cabinet, unpolished.' What does the last detail suggest?",
      mcq(
        [
          "the trophy is broken",
          "victory is celebrated verbally but neglected in practice",
          "the team lost",
          "the cabinet is locked",
        ],
        1,
      ),
      "victory is celebrated verbally but neglected in practice",
      ["Praise without care of the symbol implies hollow recognition."],
    ),
    q1(
      "kceng3-b-comp-15",
      "standard",
      "A good summary preserves:",
      mcq(
        [
          "the author's jokes",
          "the sequence of main ideas in compressed form",
          "every quotation",
          "the writer's opinion",
        ],
        1,
      ),
      "the sequence of main ideas in compressed form",
      ["Order + coverage is what markers reward."],
    ),
    q1(
      "kceng3-b-comp-16",
      "advanced",
      "Passage: 'Officials announced the dam project with fanfare. Downstream, farmers watched the survey markers appear on land their families had farmed for generations.' The implied tension is:",
      mcq(
        [
          "celebration vs loss — progress threatening livelihoods",
          "farmers vs each other",
          "technology vs nature only",
          "no tension exists",
        ],
        0,
      ),
      "celebration vs loss — progress threatening livelihoods",
      [
        "'Fanfare' vs 'generations' sets official optimism against personal cost.",
      ],
    ),
    q1(
      "kceng3-b-comp-17",
      "advanced",
      "Passage: 'The report conceded that enrolment had risen — a point officials repeated for months — while quietly noting that dropout rates had doubled.' The writer's attitude is:",
      mcq(
        [
          "fully supportive",
          "critical — exposing spin by juxtaposing headline gains with hidden losses",
          "confused",
          "celebratory",
        ],
        1,
      ),
      "critical — exposing spin by juxtaposing headline gains with hidden losses",
      ["The dash-qualification structure reveals scepticism."],
    ),
    q1(
      "kceng3-b-comp-18",
      "advanced",
      "To summarise a three-paragraph passage about a strike, you should prioritise:",
      mcq(
        [
          "the longest paragraph only",
          "the cause, the workers' demands, and the outcome — in order",
          "only the quotes",
          "your opinion on strikes",
        ],
        1,
      ),
      "the cause, the workers' demands, and the outcome — in order",
      ["Main ideas across all paragraphs, sequenced, compressed."],
    ),
    q1(
      "kceng3-b-comp-19",
      "advanced",
      "Passage: 'The new library opened to applause. Within a month, its computers stood unused; the shelves, however, emptied daily.' This suggests:",
      mcq(
        [
          "computers are broken",
          "the community valued books over the digital facilities — or the facilities failed to meet real needs",
          "nobody visited",
          "the library was a mistake entirely",
        ],
        1,
      ),
      "the community valued books over the digital facilities — or the facilities failed to meet real needs",
      [
        "'However' contrasts unused tech with emptied shelves — evidence of preference.",
      ],
    ),
    q1(
      "kceng3-b-comp-20",
      "advanced",
      "A passage argues: 'Phones connect us across distances yet isolate us in the same room.' The author's purpose is to:",
      mcq(
        [
          "advertise phones",
          "prompt reflection on technology's double-edged effect on human connection",
          "give technical instructions",
          "tell a love story",
        ],
        1,
      ),
      "prompt reflection on technology's double-edged effect on human connection",
      ["'Yet' sets up a balanced paradox — purpose is reflective commentary."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand definitions                                                  */
/* ------------------------------------------------------------------ */

export const kcseEngF3ExpandB: StrandSeed[] = [
  {
    slug: "literature-set-texts",
    title: "Literature Set Texts",
    subStrands: [
      {
        slug: "prose-and-drama-analysis",
        title: "Prose and drama analysis",
        description:
          "Analyse prescribed novels and plays through theme, characterization, dialogue, stagecraft and context.",
        concepts: [literatureProse, literatureDrama],
      },
      {
        slug: "poetry-context-and-forms",
        title: "Poetry context and forms",
        description:
          "Relate prescribed poems to historical and cultural context and distinguish traditional, free-verse and oral forms.",
        concepts: [poetryContextForms],
      },
    ],
  },
  {
    slug: "composition-and-comprehension",
    title: "Composition and Comprehension",
    subStrands: [
      {
        slug: "speech-and-article-writing",
        title: "Speech and article writing",
        description:
          "Structure formal speeches and newspaper articles with correct register, devices and audience awareness.",
        concepts: [speechArticleWriting],
      },
      {
        slug: "narrative-and-descriptive-craft",
        title: "Narrative and descriptive craft",
        description:
          "Build stories and descriptions using plot structure, sensory detail, imagery and controlled tone.",
        concepts: [narrativeDescriptiveCraft],
      },
      {
        slug: "editing-proofreading",
        title: "Editing and proofreading",
        description:
          "Revise for structure and correctness — grammar, punctuation, spelling and formatting.",
        concepts: [editingProofreading],
      },
      {
        slug: "extended-comprehension-summary",
        title: "Extended comprehension and summary",
        description:
          "Answer multi-paragraph questions and compress passages into one-third-length summaries.",
        concepts: [extendedComprehension],
      },
    ],
  },
];
