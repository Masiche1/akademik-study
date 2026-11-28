import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 4 English — old 8-4-4 syllabus.
 * Covers: advanced syntax and grammar, advanced comprehension,
 * advanced composition, and literature (set texts and genre
 * study). */

/* ------------------------------------------------------------------ */
/* Advanced syntax and grammar                                          */
/* ------------------------------------------------------------------ */

const advancedSyntax = makeConcept({
  slug: "advanced-syntax-and-grammar",
  title: "Advanced syntax and grammar",
  summary:
    "Analyse complex sentence structures — clauses, phrases, and the functions of subordinate clauses — and apply advanced grammatical rules.",
  lesson: {
    objectives: [
      "Identify and analyse clauses, phrases and sentence functions",
      "Distinguish restrictive and non-restrictive clauses",
      "Apply advanced grammar rules in context",
    ],
    explanation: [
      "A clause contains a subject and verb; a phrase does not. Independent clauses can stand alone; dependent (subordinate) clauses cannot — they function as adjectives (relative clauses), adverbs (adverbial clauses) or nouns (noun clauses).",
      "Restrictive clauses are essential to meaning — 'The book that I borrowed is good' (which book?). Non-restrictive clauses add extra information — 'The book, which I borrowed, is good' (we already know which book). Punctuation (commas) signals the difference.",
      "Advanced grammar includes: subjunctive mood ('I suggest that he be present'), inversion for emphasis ('Never have I seen such beauty'), cleft sentences ('It was John who called'), and parallel structure in lists and comparisons.",
    ],
    keyFacts: [
      {
        title: "Clause vs phrase",
        statement: "Clause has subject+verb; phrase does not.",
      },
      {
        title: "Restrictive clause",
        statement: "Essential to meaning — no commas.",
      },
      {
        title: "Non-restrictive clause",
        statement: "Extra information — set off by commas.",
      },
      {
        title: "Subjunctive",
        statement: "Mandative subjunctive: 'suggest that he be'.",
      },
      {
        title: "Cleft sentence",
        statement: "'It was X who/that...' — emphasises X.",
      },
    ],
    workedExample: {
      problem:
        "Identify the clause type: 'Although it was raining, we went out.'",
      steps: [
        "'Although it was raining' = dependent adverbial clause.",
        "'we went out' = independent clause.",
      ],
      answer: "Adverbial subordinate clause + independent clause.",
    },
    commonMistakes: [
      "Confusing restrictive (essential) with non-restrictive (extra)",
      "Using 'who' for objects or 'whom' for subjects",
      "Forgetting commas around non-restrictive clauses",
    ],
    realLifeLink:
      "Legal contracts and academic writing demand precise clause analysis to avoid ambiguity.",
  },
  principles: [
    {
      kind: "definition",
      title: "Clause",
      statement: "A group of words containing a subject and a verb.",
    },
    {
      kind: "principle",
      title: "Restrictive vs non-restrictive",
      statement:
        "Restrictive = essential (no commas); non-restrictive = extra (commas).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-eng-adv-01",
      difficulty: "foundation",
      prompt: "What is the difference between a clause and a phrase?",
      answer: {
        type: "text",
        accepted: [
          "a clause has a subject and verb; a phrase does not",
          "clause = subject + verb; phrase = no verb",
          "clause can stand as sentence; phrase cannot",
        ],
      },
      finalAnswer: "A clause contains a subject and verb; a phrase does not.",
      steps: [s("Clause needs subject + verb.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-adv-02",
      difficulty: "foundation",
      prompt: "What is a restrictive clause?",
      answer: {
        type: "text",
        accepted: [
          "a clause essential to the meaning of the sentence — no commas",
          "essential clause without commas",
          "restricts meaning — cannot be removed",
        ],
      },
      finalAnswer: "A clause essential to meaning — set off without commas.",
      steps: [s("It restricts which noun is meant.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-adv-03",
      difficulty: "standard",
      prompt:
        "Punctuate correctly: 'The book which I borrowed yesterday is excellent.'",
      answer: {
        type: "text",
        accepted: [
          "The book which I borrowed yesterday is excellent. (restrictive — no commas)",
          "The book that I borrowed yesterday is excellent.",
          "No commas needed — restrictive clause",
        ],
      },
      finalAnswer:
        "No commas — 'which I borrowed yesterday' is restrictive (essential).",
      steps: [
        s(
          "Without commas, the clause is essential — it identifies WHICH book.",
          "Restrictive clause.",
          "M1",
        ),
        s("No punctuation needed.", "Conclusion.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-adv-04",
      difficulty: "standard",
      prompt: "Rewrite using a cleft sentence: 'John broke the window.'",
      answer: {
        type: "text",
        accepted: [
          "It was John who broke the window.",
          "It was John that broke the window.",
          "It was the window that John broke.",
        ],
      },
      finalAnswer: "It was John who/that broke the window.",
      steps: [
        s("Cleft = 'It was X who/that...'.", "Structure.", "M1"),
        s("Emphasise the focused element.", "Apply.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-adv-05",
      difficulty: "advanced",
      prompt:
        "Identify the clause type in: 'What she said surprised everyone.'",
      answer: {
        type: "text",
        accepted: [
          "noun clause (acts as subject)",
          "'what she said' is a noun clause functioning as subject",
          "noun clause as subject",
        ],
      },
      finalAnswer:
        "'What she said' is a noun clause functioning as the subject.",
      steps: [
        s("The clause acts as the subject of 'surprised'.", "Function.", "M1"),
        s(
          "Noun clauses can be subjects, objects or complements.",
          "Type.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Advanced comprehension                                               */
/* ------------------------------------------------------------------ */

const advancedComprehension = makeConcept({
  slug: "advanced-comprehension",
  title: "Advanced comprehension",
  summary:
    "Analyse unseen passages for inference, tone, purpose and writer's techniques at KCSE level.",
  lesson: {
    objectives: [
      "Infer meaning beyond the literal text",
      "Identify tone, mood and purpose",
      "Analyse writer's techniques and language choices",
    ],
    explanation: [
      "KCSE comprehension requires reading between the lines — inference means deducing unstated meaning from context, word choice and structure. Ask: 'What does this suggest?' not just 'What does it say?'",
      "Tone is the writer's attitude (formal, sarcastic, nostalgic, critical); mood is the feeling evoked in the reader. Purpose asks WHY the text exists — to inform, persuade, entertain, or reflect.",
      "Analyse techniques: imagery (sensory language), symbolism (objects representing ideas), irony (saying opposite of meaning), juxtaposition (contrasting ideas), hyperbole (exaggeration), allusion (reference to known text/event). Each choice reveals the writer's intent.",
    ],
    keyFacts: [
      {
        title: "Inference",
        statement: "Deduce unstated meaning from context.",
      },
      {
        title: "Tone",
        statement: "Writer's attitude — formal, sarcastic, nostalgic.",
      },
      {
        title: "Mood",
        statement: "Feeling evoked in the reader.",
      },
      {
        title: "Purpose",
        statement: "Why the text exists — inform, persuade, entertain.",
      },
      {
        title: "Techniques",
        statement: "Imagery, symbolism, irony, juxtaposition, allusion.",
      },
    ],
    workedExample: {
      problem: "What does 'the desert of her loneliness' suggest?",
      steps: [
        "'Desert' = barren, empty, lifeless.",
        "Implies profound isolation and emptiness.",
      ],
      answer: "She feels utterly alone and isolated.",
    },
    commonMistakes: [
      "Quoting without interpretation — always explain the 'why'",
      "Confusing tone (writer's attitude) with mood (reader's feeling)",
      "Identifying a technique without explaining its effect",
    ],
    realLifeLink:
      "Media literacy requires detecting bias, tone and hidden messages in news and advertising.",
  },
  principles: [
    {
      kind: "principle",
      title: "Inference",
      statement:
        "Read between the lines — deduce meaning not explicitly stated.",
    },
    {
      kind: "definition",
      title: "Tone vs mood",
      statement:
        "Tone = writer's attitude; mood = reader's emotional response.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-eng-comp-01",
      difficulty: "foundation",
      prompt: "What is inference in comprehension?",
      answer: {
        type: "text",
        accepted: [
          "deducing meaning not explicitly stated",
          "reading between the lines",
          "concluding unstated information",
        ],
      },
      finalAnswer: "Deduction of meaning not explicitly stated in the text.",
      steps: [s("It goes beyond literal meaning.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-comp-02",
      difficulty: "foundation",
      prompt: "Distinguish between tone and mood.",
      answer: {
        type: "text",
        accepted: [
          "tone = writer's attitude; mood = feeling evoked in reader",
          "tone is author's voice; mood is reader's emotion",
          "attitude vs feeling",
        ],
      },
      finalAnswer:
        "Tone is the writer's attitude; mood is the reader's emotional response.",
      steps: [
        s("Tone: author's attitude.", "Tone.", "M1"),
        s("Mood: reader's feeling.", "Mood.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-comp-03",
      difficulty: "standard",
      prompt:
        "A passage says: 'The so-called expert stumbled through his explanation.' What does 'so-called' suggest?",
      answer: {
        type: "text",
        accepted: [
          "the writer doubts he is truly an expert — sceptical/ironic tone",
          "sarcasm — implies he may not be a real expert",
          "doubt about his expertise",
        ],
      },
      finalAnswer: "The writer doubts his expertise — ironic/sceptical tone.",
      steps: [
        s("'So-called' implies doubt.", "Word choice.", "M1"),
        s("Tone is sceptical/ironic.", "Interpretation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-comp-04",
      difficulty: "standard",
      prompt:
        "Identify the technique: 'Her eyes were diamonds sparkling in the dark.'",
      answer: {
        type: "text",
        accepted: [
          "simile (or metaphor) — comparing eyes to diamonds",
          "metaphor/simile — vivid imagery",
          "simile — 'like' comparison",
        ],
      },
      finalAnswer: "Simile/metaphor — comparing eyes to sparkling diamonds.",
      steps: [
        s("Direct comparison to diamonds.", "Identify.", "M1"),
        s("Creates vivid imagery.", "Effect.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-comp-05",
      difficulty: "advanced",
      prompt:
        "Explain how a writer might use juxtaposition to create contrast in a passage about wealth and poverty.",
      answer: {
        type: "text",
        accepted: [
          "placing descriptions of luxury and squalor side by side to highlight inequality",
          "contrasting images of opulence and deprivation",
          "juxtaposition emphasises social divide",
        ],
      },
      finalAnswer:
        "Juxtaposing images of wealth and poverty highlights the contrast and social inequality.",
      steps: [
        s(
          "Juxtaposition = placing contrasting elements together.",
          "Technique.",
          "M1",
        ),
        s("Effect: emphasises inequality.", "Purpose.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Advanced composition                                                 */
/* ------------------------------------------------------------------ */

const advancedComposition = makeConcept({
  slug: "advanced-composition",
  title: "Advanced composition",
  summary:
    "Write formal essays, discursive and argumentative compositions with coherent structure and sophisticated language.",
  lesson: {
    objectives: [
      "Structure formal essays and discursive compositions",
      "Write argumentative essays with thesis and evidence",
      "Apply register, cohesion and advanced vocabulary",
    ],
    explanation: [
      "A formal essay has three parts: introduction (hook + thesis statement), body paragraphs (topic sentence + evidence + analysis + link), conclusion (restate thesis + broader significance). Each paragraph develops ONE idea.",
      "Argumentative essays present a thesis, support it with evidence, acknowledge counterarguments, and refute them. Discursive essays explore a topic from multiple angles without necessarily taking a side. Both require logical flow and balanced treatment.",
      "Advanced composition uses: formal register (no contractions, no colloquialisms), cohesive devices (furthermore, consequently, nevertheless), precise vocabulary, varied sentence structures, and rhetorical devices (rhetorical questions, triads, parallelism).",
    ],
    keyFacts: [
      {
        title: "Essay structure",
        statement: "Introduction → body → conclusion.",
      },
      {
        title: "Thesis statement",
        statement: "Clear argument in introduction.",
      },
      {
        title: "Argumentative essay",
        statement: "Thesis + evidence + counterargument + refutation.",
      },
      {
        title: "Discursive essay",
        statement: "Explores multiple perspectives.",
      },
      {
        title: "Formal register",
        statement: "No contractions; precise vocabulary; cohesive devices.",
      },
    ],
    workedExample: {
      problem: "What are the three parts of a formal essay?",
      steps: [
        "Introduction: hook + thesis.",
        "Body: topic sentences + evidence.",
        "Conclusion: restate + significance.",
      ],
      answer: "Introduction, body paragraphs, conclusion.",
    },
    commonMistakes: [
      "Missing thesis statement — essay lacks direction",
      "Body paragraphs covering multiple ideas — unfocused",
      "Informal language in formal essays",
      "No acknowledgement of counterarguments in argumentative essays",
    ],
    realLifeLink:
      "University applications, scholarship essays and professional reports all require formal composition skills.",
  },
  principles: [
    {
      kind: "principle",
      title: "Essay structure",
      statement:
        "Introduction (hook+thesis) → body (evidence) → conclusion (restatement).",
    },
    {
      kind: "principle",
      title: "Argumentative writing",
      statement: "Thesis + evidence + counterargument + refutation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-eng-comp2-01",
      difficulty: "foundation",
      prompt: "What are the three main parts of a formal essay?",
      answer: {
        type: "text",
        accepted: [
          "introduction, body, conclusion",
          "intro, body, conclusion",
          "three parts: intro-body-conclusion",
        ],
      },
      finalAnswer: "Introduction, body, conclusion.",
      steps: [s("Standard essay structure.", "Parts.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-comp2-02",
      difficulty: "foundation",
      prompt: "What is a thesis statement?",
      answer: {
        type: "text",
        accepted: [
          "the main argument or claim of an essay, stated in the introduction",
          "central argument",
          "main point of the essay",
        ],
      },
      finalAnswer:
        "The main argument or claim of the essay, stated in the introduction.",
      steps: [s("It guides the whole essay.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-comp2-03",
      difficulty: "standard",
      prompt:
        "What is the difference between an argumentative and a discursive essay?",
      answer: {
        type: "text",
        accepted: [
          "argumentative takes a clear position and defends it; discursive explores multiple perspectives",
          "argumentative = one side; discursive = both sides",
          "argumentative argues a point; discursive discusses",
        ],
      },
      finalAnswer:
        "Argumentative takes and defends a position; discursive explores multiple perspectives.",
      steps: [
        s("Argumentative: clear stance.", "Define argumentative.", "M1"),
        s("Discursive: balanced exploration.", "Define discursive.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-comp2-04",
      difficulty: "standard",
      prompt:
        "Write a topic sentence for a body paragraph about the benefits of exercise.",
      answer: {
        type: "text",
        accepted: [
          "Regular exercise improves both physical and mental health.",
          "Exercise benefits health in multiple ways.",
          "Physical activity enhances wellbeing.",
        ],
      },
      finalAnswer: "Regular exercise improves both physical and mental health.",
      steps: [
        s(
          "Topic sentence states the paragraph's main idea.",
          "Function.",
          "M1",
        ),
        s("It should be specific and arguable.", "Quality.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-comp2-05",
      difficulty: "advanced",
      prompt:
        "Explain the importance of acknowledging counterarguments in an argumentative essay.",
      answer: {
        type: "text",
        accepted: [
          "it shows fairness, strengthens credibility, and allows you to refute opposing views",
          "acknowledging then refuting counterarguments makes the argument stronger",
          "it demonstrates balanced thinking and builds trust",
        ],
      },
      finalAnswer:
        "It shows fairness, strengthens credibility and allows refutation of opposing views.",
      steps: [
        s("Fairness builds credibility.", "Why.", "M1"),
        s("Refuting strengthens your position.", "Benefit.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Literature                                                           */
/* ------------------------------------------------------------------ */

const literature = makeConcept({
  slug: "literature",
  title: "Literature",
  summary:
    "Study KCSE set texts across prose, poetry and drama; analyse themes, characters, style and literary devices.",
  lesson: {
    objectives: [
      "Analyse themes and characters in set texts",
      "Identify literary devices and their effects",
      "Compare and contrast texts across genres",
    ],
    explanation: [
      "KCSE literature requires close reading of prescribed texts — typically one novel, one play, and poetry collections. Themes are central ideas (love, betrayal, colonialism, identity); characters embody these themes through their actions and development.",
      "Literary devices include: foreshadowing (hints at future events), flashback (interrupts chronology), symbolism (objects representing ideas), irony (saying opposite), imagery (sensory language), and dialogue (reveals character and advances plot). Each device serves the author's purpose.",
      "Analysis requires: context (historical, social, cultural), author's purpose, narrative voice, and the relationship between form and content. Always support points with textual evidence — quotes, specific references and detailed explanation.",
    ],
    keyFacts: [
      {
        title: "Theme",
        statement: "Central idea explored — love, betrayal, identity.",
      },
      {
        title: "Character",
        statement: "Embodies themes through actions and development.",
      },
      {
        title: "Foreshadowing",
        statement: "Hints at future events.",
      },
      {
        title: "Symbolism",
        statement: "Objects representing abstract ideas.",
      },
      {
        title: "Irony",
        statement: "Saying opposite of intended meaning.",
      },
    ],
    workedExample: {
      problem: "What is foreshadowing?",
      steps: [
        "Clues hint at future events.",
        "Creates suspense and prepares reader.",
      ],
      answer:
        "Foreshadowing is a hint or clue about future events in the narrative.",
    },
    commonMistakes: [
      "Plot summary instead of analysis — always interpret, don't just recount",
      "Identifying devices without explaining their effect",
      "Ignoring historical/cultural context",
    ],
    realLifeLink:
      "Literature teaches empathy — understanding different perspectives through characters and stories.",
  },
  principles: [
    {
      kind: "definition",
      title: "Theme",
      statement: "The central idea or message explored in a literary work.",
    },
    {
      kind: "convention",
      title: "Literary devices",
      statement:
        "Foreshadowing, symbolism, irony, imagery — each serves author's purpose.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-eng-lit-01",
      difficulty: "foundation",
      prompt: "What is a theme in literature?",
      answer: {
        type: "text",
        accepted: [
          "the central idea or message explored in a work",
          "main idea of a literary text",
          "underlying meaning",
        ],
      },
      finalAnswer: "The central idea or message explored in a work.",
      steps: [
        s(
          "Themes are abstract — explored through plot and characters.",
          "Definition.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-eng-lit-02",
      difficulty: "foundation",
      prompt: "What is foreshadowing?",
      answer: {
        type: "text",
        accepted: [
          "hints or clues about future events in the narrative",
          "anticipation of later events",
          "clues that predict what will happen",
        ],
      },
      finalAnswer: "Hints or clues about future events in the narrative.",
      steps: [s("It prepares the reader.", "Definition.", "B1")],
    }),
    vq({
      key: "kcse-f4-eng-lit-03",
      difficulty: "standard",
      prompt:
        "Explain the difference between symbolism and metaphor in literature.",
      answer: {
        type: "text",
        accepted: [
          "symbolism: object represents abstract idea (dove = peace); metaphor: direct comparison ('life is a journey')",
          "symbolism is extended representation; metaphor is direct comparison",
          "symbol represents; metaphor equates",
        ],
      },
      finalAnswer:
        "Symbolism uses objects to represent ideas; metaphor directly equates two things.",
      steps: [
        s("Symbolism: concrete → abstract.", "Define symbolism.", "M1"),
        s("Metaphor: A is B — direct equation.", "Define metaphor.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-lit-04",
      difficulty: "standard",
      prompt: "Why is context important when analysing a literary text?",
      answer: {
        type: "text",
        accepted: [
          "historical, social and cultural context shapes meaning and authorial intent",
          "understanding when/where written reveals deeper meaning",
          "context explains characters' motivations and themes",
        ],
      },
      finalAnswer:
        "Context (historical, social, cultural) shapes meaning and reveals authorial intent.",
      steps: [
        s("Texts reflect their time and place.", "Importance.", "M1"),
        s("Context unlocks deeper interpretation.", "Benefit.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f4-eng-lit-05",
      difficulty: "advanced",
      prompt: "Analyse how dialogue can reveal character in a literary text.",
      answer: {
        type: "text",
        accepted: [
          "dialogue reveals personality, motivation, relationships and advances plot — subtext shows true feelings",
          "speech patterns, word choice and what's unsaid reveal character",
          "dialogue exposes character through what is said and unsaid",
        ],
      },
      finalAnswer:
        "Dialogue reveals character through speech patterns, word choice, subtext and relationship dynamics.",
      steps: [
        s("Word choice and tone reveal personality.", "Surface.", "M1"),
        s("Subtext and what's unsaid reveal true feelings.", "Depth.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 4 English seed, kept separate from CBE grades. */
export const kcseEnglishForm4: GradeSeed = {
  subject: "kcse-english",
  grade: 4,
  strands: [
    {
      slug: "grammar",
      title: "Grammar",
      subStrands: [
        {
          slug: "advanced-syntax-and-grammar",
          title: "Advanced syntax and grammar",
          description:
            "Clauses, phrases, restrictive/non-restrictive and advanced structures.",
          concepts: [advancedSyntax],
        },
      ],
    },
    {
      slug: "reading-and-comprehension",
      title: "Reading and Comprehension",
      subStrands: [
        {
          slug: "advanced-comprehension",
          title: "Advanced comprehension",
          description:
            "Inference, tone, purpose and literary analysis of unseen texts.",
          concepts: [advancedComprehension],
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
          description: "Formal essays, argumentative and discursive writing.",
          concepts: [advancedComposition],
        },
      ],
    },
    {
      slug: "literature",
      title: "Literature",
      subStrands: [
        {
          slug: "literature",
          title: "Literature",
          description:
            "Set texts, themes, characters, literary devices and analysis.",
          concepts: [literature],
        },
      ],
    },
  ],
};
