import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEngF2ExpandA } from "./form2_expand_a.ts";
import { kcseEngF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 English — old 8-4-4 syllabus.
 * Covers: advanced grammar (tenses, voice, reported speech, clauses),
 * comprehension and summary writing, composition skills, and an
 * introduction to literary techniques and oral literature. */

/* ------------------------------------------------------------------ */
/* Grammar: tenses and voice                                            */
/* ------------------------------------------------------------------ */

const tensesAndVoice = makeConcept({
  slug: "tenses-and-voice",
  title: "Tenses and voice",
  summary:
    "Use the past, present and future tenses correctly, including perfect forms, and change sentences between active and passive voice.",
  lesson: {
    objectives: [
      "Distinguish past, present and future tenses",
      "Use perfect tenses to show completed actions",
      "Change sentences from active to passive voice",
    ],
    explanation: [
      "The three main tenses place an action in time. Past tense describes completed actions ('She wrote a letter'), present tense describes habits and current facts ('She writes daily'), and future tense describes actions yet to happen ('She will write tomorrow').",
      "Perfect tenses use 'have/has/had' plus a past participle to show that an action is completed relative to a point in time: 'She has written' (present perfect), 'She had written' (past perfect).",
      "In active voice the subject performs the action ('The chef cooked the meal'). In passive voice the subject receives it ('The meal was cooked by the chef'). Passives are formed with a form of 'be' plus the past participle, and the doer may be omitted with 'by'.",
    ],
    keyFacts: [
      {
        title: "Time markers",
        statement:
          "Past: yesterday, ago, last week. Present: always, now, every day. Future: tomorrow, next year, soon.",
      },
      {
        title: "Perfect tenses",
        statement: "have/has + past participle for completed actions.",
      },
      {
        title: "Passive voice",
        statement: "Subject + be + past participle (+ by + doer).",
      },
      {
        title: "When to use passive",
        statement:
          "When the doer is unknown, unimportant, or when emphasising the receiver.",
      },
    ],
    workedExample: {
      problem:
        "Change to passive voice: 'The teacher praised the hardworking pupil.'",
      steps: [
        "Identify the object: 'the hardworking pupil' becomes the subject.",
        "Verb 'praised' → 'was praised' (past passive).",
      ],
      answer: "The hardworking pupil was praised by the teacher.",
    },
    commonMistakes: [
      "Mixing past and present time markers",
      "Forgetting the past participle in passive sentences",
      "Leaving the original subject performing the action",
    ],
    realLifeLink:
      "News reports and instructions often use passive voice ('The bridge was opened'), while stories use active voice for energy.",
  },
  principles: [
    {
      kind: "convention",
      title: "Passive formation",
      statement: "Passive = subject + correct form of 'be' + past participle.",
    },
    {
      kind: "principle",
      title: "Perfect aspect",
      statement:
        "Use have/has/had + past participle to show completion before a reference point.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-eng-tense-01",
      difficulty: "foundation",
      prompt: "Choose the correct tense: 'She ___ to school every day.'",
      answer: {
        type: "mcq",
        options: ["go", "goes", "going", "gone"],
        correctIndex: 1,
      },
      finalAnswer: "goes",
      steps: [
        s(
          "'Every day' signals a habit → present simple.",
          "Match tense to time marker.",
          "B1",
        ),
        s("'She' takes -s in present simple.", "Subject-verb agreement.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-tense-02",
      difficulty: "foundation",
      prompt:
        "Fill in the blank with the correct past tense of 'write': 'He ___ a letter yesterday.'",
      answer: {
        type: "text",
        accepted: ["wrote", "he wrote"],
      },
      finalAnswer: "wrote",
      steps: [
        s("'Yesterday' signals past tense.", "Identify the time frame.", "B1"),
        s("Past tense of 'write' = 'wrote'.", "Irregular past form.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-tense-03",
      difficulty: "standard",
      prompt:
        "Rewrite in the present perfect tense: 'She finished her homework.'",
      answer: {
        type: "text",
        accepted: [
          "She has finished her homework",
          "She has finished her homework.",
          "she has finished her homework",
        ],
      },
      finalAnswer: "She has finished her homework.",
      steps: [
        s(
          "Present perfect = has/have + past participle.",
          "Recall the perfect structure.",
          "M1",
        ),
        s("'finished' stays as past participle.", "Keep participle.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-tense-04",
      difficulty: "standard",
      prompt: "Change to passive voice: 'The pupils cleaned the classroom.'",
      answer: {
        type: "text",
        accepted: [
          "The classroom was cleaned by the pupils",
          "The classroom was cleaned by the pupils.",
          "The classroom was cleaned",
        ],
      },
      finalAnswer: "The classroom was cleaned by the pupils.",
      steps: [
        s("Make 'the classroom' the subject.", "Object becomes subject.", "M1"),
        s(
          "'cleaned' → 'was cleaned' (past passive).",
          "be + past participle.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-tense-05",
      difficulty: "advanced",
      prompt:
        "Explain the difference between 'She wrote the letter' and 'She has written the letter', and give one situation where each is correct.",
      answer: {
        type: "text",
        accepted: [
          "wrote is past tense for a finished action at a known past time; has written is present perfect for an action completed at an unspecified time or with present relevance",
          "past tense vs present perfect; finished at a specific past time vs completed with present connection",
        ],
      },
      finalAnswer:
        "'Wrote' = completed at a definite past time; 'has written' = completed at an unspecified time or relevant now.",
      steps: [
        s(
          "'Wrote' places the action at a definite past time (e.g. yesterday).",
          "Explain simple past.",
          "M1",
        ),
        s(
          "'Has written' links a completed action to the present or gives no specific time.",
          "Explain present perfect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grammar: reported speech and clauses                                 */
/* ------------------------------------------------------------------ */

const reportedSpeechAndClauses = makeConcept({
  slug: "reported-speech-and-clauses",
  title: "Reported speech and clauses",
  summary:
    "Convert direct speech to reported speech, and distinguish clauses, phrases and the four sentence types.",
  lesson: {
    objectives: [
      "Change direct speech into reported speech",
      "Identify clauses and phrases in sentences",
      "Classify sentences as simple, compound, complex or compound-complex",
    ],
    explanation: [
      "Reported (indirect) speech reports what someone said without quoting their exact words: 'He said, \"I am tired\"' becomes 'He said (that) he was tired.' Pronouns shift to match the reporter, and verbs usually move one tense back.",
      "A clause contains a subject and a verb; a phrase is a group of words without a subject-verb pair. 'Because it rained' is a clause; 'in the morning' is a phrase.",
      "Sentence types: simple (one clause), compound (two independent clauses joined by and/but/or), complex (one main clause plus one or more subordinate clauses), and compound-complex (combines both patterns).",
    ],
    keyFacts: [
      {
        title: "Reporting verbs",
        statement: "say → said; tell → told; ask → asked; exclaim → exclaimed.",
      },
      {
        title: "Tense shift",
        statement: "Present → past; will → would; can → could.",
      },
      {
        title: "Clause vs phrase",
        statement: "A clause has subject + verb; a phrase does not.",
      },
      {
        title: "Sentence types",
        statement:
          "Simple, compound, complex, compound-complex — count the clauses.",
      },
    ],
    workedExample: {
      problem: "Report: She said, 'I will visit you tomorrow.'",
      steps: [
        "Reporting verb 'said' introduces the report.",
        "'I' → 'she'; 'will visit' → 'would visit'; 'tomorrow' → 'the next day'.",
      ],
      answer: "She said (that) she would visit me the next day.",
    },
    commonMistakes: [
      "Keeping the original pronouns instead of shifting them",
      "Forgetting to shift the tense back",
      "Calling a phrase a clause",
    ],
    realLifeLink:
      "Journalists and officials use reported speech constantly: 'The minister said that prices would fall next year.'",
  },
  principles: [
    {
      kind: "convention",
      title: "Backshift",
      statement:
        "In reported speech, verbs move one tense back and pronouns shift to the reporter's perspective.",
    },
    {
      kind: "definition",
      title: "Clause",
      statement:
        "A group of words containing a subject and a verb that expresses a complete thought.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-eng-speech-01",
      difficulty: "foundation",
      prompt: "Change to reported speech: He said, 'I am happy.'",
      answer: {
        type: "text",
        accepted: [
          "He said (that) he was happy",
          "He said he was happy",
          "he said that he was happy",
        ],
      },
      finalAnswer: "He said (that) he was happy.",
      steps: [
        s("'said' is the reporting verb.", "Identify reporter.", "B1"),
        s(
          "'I' → 'he'; 'am' → 'was' (tense backshift).",
          "Shift pronoun and tense.",
          "M1",
        ),
        s("Drop 'that' or keep it — both correct.", "Optional 'that'.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-speech-02",
      difficulty: "foundation",
      prompt: "Which is a clause: 'in the morning' or 'when the bell rang'?",
      answer: {
        type: "text",
        accepted: ["when the bell rang", "'when the bell rang'"],
      },
      finalAnswer: "'When the bell rang' is a clause.",
      steps: [
        s(
          "'when the bell rang' has subject 'bell' and verb 'rang'.",
          "Clause = subject + verb.",
          "B1",
        ),
        s("'in the morning' has no verb.", "Phrase, not clause.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-speech-03",
      difficulty: "standard",
      prompt:
        "Classify this sentence: 'Although it rained heavily, we reached school on time.'",
      answer: {
        type: "mcq",
        options: ["simple", "compound", "complex", "compound-complex"],
        correctIndex: 2,
      },
      finalAnswer: "Complex sentence.",
      steps: [
        s(
          "'we reached school' = main clause; 'Although it rained heavily' = subordinate clause.",
          "Count the clauses.",
          "M1",
        ),
        s("One main + one subordinate = complex.", "Classify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-speech-04",
      difficulty: "standard",
      prompt: "Report the question: She asked, 'Where do you live?'",
      answer: {
        type: "text",
        accepted: [
          "She asked where I lived",
          "She asked (me) where I lived",
          "she asked where i lived",
        ],
      },
      finalAnswer: "She asked where I lived.",
      steps: [
        s(
          "Questions become statements in reported speech — no question mark.",
          "Change question to statement order.",
          "M1",
        ),
        s(
          "'you' → 'I'; 'do you live' → 'I lived' (past).",
          "Shift pronoun and verb.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-speech-05",
      difficulty: "advanced",
      prompt:
        "Identify the clause type in: 'The boy who won the prize smiled.'",
      answer: {
        type: "text",
        accepted: [
          "'who won the prize' is a relative/adjective clause",
          "relative clause",
          "adjective clause",
        ],
      },
      finalAnswer:
        "'Who won the prize' is a relative (adjective) clause describing 'the boy'.",
      steps: [
        s(
          "'who won the prize' has subject 'who' and verb 'won' — it is a clause.",
          "Confirm it is a clause.",
          "M1",
        ),
        s(
          "It describes 'the boy', so it is a relative/adjective clause.",
          "Name the clause type.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Comprehension and summary                                            */
/* ------------------------------------------------------------------ */

const comprehensionAndSummary = makeConcept({
  slug: "comprehension-and-summary",
  title: "Comprehension and summary writing",
  summary:
    "Answer comprehension questions accurately and write summaries that capture the main points without adding personal views.",
  lesson: {
    objectives: [
      "Answer comprehension questions using evidence from the passage",
      "Identify the main idea and supporting details",
      "Write a summary that condenses the passage faithfully",
    ],
    explanation: [
      "Comprehension questions test whether you understood the passage. Answers must come from the text — quote or paraphrase evidence, and answer the exact question asked. 'Explain' questions need reasons; 'State' questions need brief facts.",
      "A summary condenses a passage into fewer words while keeping every important point. Rules: use your own words, keep the original order, include only what the author says (no opinions), and meet the word limit.",
      "Useful strategies: read the passage twice, underline topic sentences, and check that each sentence of your summary carries weight.",
    ],
    keyFacts: [
      {
        title: "Evidence-based answers",
        statement: "Every answer must be supported by the passage.",
      },
      {
        title: "Summary rules",
        statement:
          "Own words, original order, no personal views, meet the limit.",
      },
      {
        title: "Topic sentences",
        statement: "Often carry the main idea of a paragraph.",
      },
      {
        title: "Question types",
        statement:
          "State = brief fact; explain = reasons; infer = read between lines.",
      },
    ],
    workedExample: {
      problem:
        "Passage: 'The school bought new computers. The computers helped pupils research faster.' Summarise in one sentence.",
      steps: [
        "Main point 1: school bought computers.",
        "Main point 2: they sped up research.",
      ],
      answer: "The school's new computers enabled pupils to research faster.",
    },
    commonMistakes: [
      "Answering from personal knowledge instead of the passage",
      "Adding opinions to a summary",
      "Exceeding the word limit or missing key points",
    ],
    realLifeLink:
      "News editors write summaries daily; lawyers summarise witness statements — condensing faithfully is a professional skill.",
  },
  principles: [
    {
      kind: "convention",
      title: "Summary fidelity",
      statement:
        "A summary must contain only the author's ideas, in the author's order, in fewer words.",
    },
    {
      kind: "principle",
      title: "Evidence rule",
      statement: "Comprehension answers must be traceable to the passage.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-eng-comp-01",
      difficulty: "foundation",
      prompt:
        "Read: 'Wanjiru grows vegetables behind her house. She sells them at the market every Saturday.' What does Wanjiru sell?",
      answer: {
        type: "text",
        accepted: ["vegetables", "she sells vegetables", "vegatables"],
      },
      finalAnswer: "She sells vegetables.",
      steps: [
        s(
          "Find the sentence about selling: 'She sells them at the market'.",
          "Locate the evidence.",
          "B1",
        ),
        s("'Them' refers to the vegetables.", "Resolve the reference.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-comp-02",
      difficulty: "foundation",
      prompt:
        "Why is it wrong to give your own opinion when writing a summary?",
      answer: {
        type: "text",
        accepted: [
          "a summary must only contain the author's ideas",
          "summaries must be faithful to the passage without personal views",
          "it adds ideas not in the passage",
        ],
      },
      finalAnswer: "A summary must faithfully report only the author's ideas.",
      steps: [
        s(
          "A summary condenses the passage — it does not comment on it.",
          "Recall the purpose of a summary.",
          "B1",
        ),
        s(
          "Opinions would distort the author's meaning.",
          "Explain the error.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-comp-03",
      difficulty: "standard",
      prompt:
        "A summary should be written in: (a) the writer's own words or (b) copied sentences?",
      answer: {
        type: "text",
        accepted: [
          "the writer's own words",
          "own words",
          "a",
          "in your own words",
        ],
      },
      finalAnswer: "In the writer's own words.",
      steps: [
        s(
          "Summaries paraphrase — copying is plagiarism and not condensed.",
          "Paraphrase, don't copy.",
          "M1",
        ),
        s("Correct choice = (a).", "Confirm answer.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-comp-04",
      difficulty: "standard",
      prompt:
        "Passage: 'The drought destroyed the harvest. Many families faced hunger.' Write a one-sentence summary.",
      answer: {
        type: "text",
        accepted: [
          "The drought destroyed the harvest, causing hunger in many families",
          "The drought led to crop failure and hunger",
          "drought destroyed harvest causing hunger",
        ],
      },
      finalAnswer:
        "The drought destroyed the harvest, leaving many families hungry.",
      steps: [
        s(
          "Point 1: drought destroyed the harvest.",
          "Extract point one.",
          "M1",
        ),
        s(
          "Point 2: families faced hunger — combine in one sentence.",
          "Merge both points.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-comp-05",
      difficulty: "advanced",
      prompt:
        "Explain the difference between a 'state' question and an 'explain' question in comprehension, giving an example of each.",
      answer: {
        type: "text",
        accepted: [
          "state asks for a brief fact from the passage; explain asks for reasons or how/why something happened",
          "state = short factual answer; explain = reasons with evidence",
        ],
      },
      finalAnswer:
        "'State' needs a short fact; 'explain' needs reasons backed by the passage.",
      steps: [
        s(
          "'State' questions demand a direct, brief answer lifted or paraphrased from the text.",
          "Define 'state'.",
          "M1",
        ),
        s(
          "'Explain' questions demand reasons — you must show how or why using passage evidence.",
          "Define 'explain'.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Writing skills                                                       */
/* ------------------------------------------------------------------ */

const writingSkills = makeConcept({
  slug: "writing-skills",
  title: "Writing skills",
  summary:
    "Structure formal letters, articles, speeches and stories correctly for their audiences and purposes.",
  lesson: {
    objectives: [
      "Write a formal letter with correct layout and register",
      "Organise an article or speech with introduction, body and conclusion",
      "Plan a story with a clear beginning, middle and end",
    ],
    explanation: [
      "A formal letter has a fixed layout: sender's address, date, receiver's address, subject line, salutation, body in formal register, and a formal closing. Language is polite, impersonal and free of slang.",
      "Articles and speeches share a structure: an attention-grabbing opening, organised body paragraphs with one idea each, and a strong conclusion or call to action.",
      "Story writing needs a plot (beginning, conflict, climax, resolution), believable characters, and descriptive detail. Planning prevents rambling.",
    ],
    keyFacts: [
      {
        title: "Formal letter parts",
        statement:
          "Addresses, date, subject, salutation, body, closing, signature.",
      },
      {
        title: "Register",
        statement:
          "Formal: Dear Sir/Madam, Yours faithfully. Informal: Dear John, Yours sincerely.",
      },
      {
        title: "Article/speech shape",
        statement: "Hook → organised points → conclusion or call to action.",
      },
      {
        title: "Story elements",
        statement: "Plot, characters, setting, conflict, resolution.",
      },
    ],
    workedExample: {
      problem: "List the parts of a formal letter in order.",
      steps: [
        "Addresses of sender and receiver, date, subject line.",
        "Salutation, body paragraphs, closing, signature.",
      ],
      answer:
        "Sender's address → date → receiver's address → subject → Dear Sir → body → Yours faithfully → signature.",
    },
    commonMistakes: [
      "Using informal language in formal letters",
      "Missing the subject line or wrong closing",
      "Writing stories without a plot or resolution",
    ],
    realLifeLink:
      "Job applications, complaints and official requests all demand formal letters — a skill used for life.",
  },
  principles: [
    {
      kind: "convention",
      title: "Formal register",
      statement:
        "Formal letters use polite, impersonal language and set closings.",
    },
    {
      kind: "principle",
      title: "Audience awareness",
      statement: "Match tone, structure and vocabulary to the intended reader.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-eng-write-01",
      difficulty: "foundation",
      prompt:
        "Which closing is correct for a formal letter to an unknown person?",
      answer: {
        type: "mcq",
        options: ["Yours sincerely", "Yours faithfully", "Bye", "Cheers"],
        correctIndex: 1,
      },
      finalAnswer: "Yours faithfully",
      steps: [
        s(
          "Unknown recipient → 'Dear Sir/Madam' pairs with 'Yours faithfully'.",
          "Match salutation and closing.",
          "B1",
        ),
        s(
          "'Yours sincerely' pairs with a named recipient.",
          "Contrast the pair.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-write-02",
      difficulty: "foundation",
      prompt:
        "Name the line in a formal letter that states the reason for writing, e.g. 'Request for Leave'.",
      answer: { type: "text", accepted: ["subject line", "the subject"] },
      finalAnswer: "The subject line.",
      steps: [
        s(
          "The subject line summarises the letter's purpose.",
          "Recall letter layout.",
          "B1",
        ),
        s(
          "It sits below the addresses and above the salutation.",
          "Placement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-write-03",
      difficulty: "standard",
      prompt:
        "Arrange in order: body, salutation, subject line, receiver's address.",
      answer: {
        type: "text",
        accepted: [
          "receiver's address, subject line, salutation, body",
          "receiver address, subject, salutation, body",
        ],
      },
      finalAnswer: "Receiver's address → subject line → salutation → body.",
      steps: [
        s(
          "Addresses come first, then the subject line.",
          "Header order.",
          "M1",
        ),
        s(
          "Salutation opens the letter; body paragraphs follow.",
          "Body order.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-write-04",
      difficulty: "standard",
      prompt: "What three parts should a good speech have?",
      answer: {
        type: "text",
        accepted: [
          "introduction, body, conclusion",
          "opening, main points, conclusion",
          "introduction body conclusion",
        ],
      },
      finalAnswer: "Introduction, body and conclusion.",
      steps: [
        s("Open with a hook to capture attention.", "Introduction.", "M1"),
        s(
          "Develop points in the body; end with a conclusion or call to action.",
          "Body and close.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-write-05",
      difficulty: "advanced",
      prompt:
        "Explain why a story needs a conflict and a resolution, using an example.",
      answer: {
        type: "text",
        accepted: [
          "conflict creates tension that drives the plot; resolution shows the outcome and satisfies the reader",
          "conflict makes the story interesting; resolution gives closure",
        ],
      },
      finalAnswer:
        "Conflict drives the plot forward; resolution gives closure and meaning.",
      steps: [
        s(
          "Without conflict a story has no tension — nothing changes.",
          "Role of conflict.",
          "M1",
        ),
        s(
          "The resolution shows how the conflict ends and completes the plot arc.",
          "Role of resolution.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Literature techniques                                                */
/* ------------------------------------------------------------------ */

const literatureTechniques = makeConcept({
  slug: "literature-techniques",
  title: "Literary techniques and oral literature",
  summary:
    "Identify figures of speech, poetic devices and the features of oral literature such as songs, proverbs and riddles.",
  lesson: {
    objectives: [
      "Identify simile, metaphor, personification and hyperbole",
      "Recognise rhyme, rhythm and repetition in poetry",
      "Describe features of oral literature",
    ],
    explanation: [
      "Figures of speech make language vivid. A simile compares using 'like' or 'as' ('brave as a lion'); a metaphor states one thing is another ('he is a lion'); personification gives human qualities to non-humans ('the wind whispered'); hyperbole exaggerates ('I told you a million times').",
      "Poetry uses sound devices — rhyme, rhythm, alliteration — and repetition to create music and emphasis.",
      "Oral literature is performed, not written: it includes songs, proverbs (methali), riddles (vitendawili), folktales (ngano) and praise poetry. It relies on rhythm, audience participation and memory rather than the page.",
    ],
    keyFacts: [
      {
        title: "Simile vs metaphor",
        statement: "Simile uses like/as; metaphor equates directly.",
      },
      {
        title: "Personification",
        statement: "Human traits given to animals, objects or ideas.",
      },
      {
        title: "Hyperbole",
        statement: "Deliberate exaggeration for effect.",
      },
      {
        title: "Oral literature",
        statement:
          "Songs, proverbs, riddles, folktales — performed, rhythmic, communal.",
      },
    ],
    workedExample: {
      problem:
        "Identify the figure of speech: 'The sun smiled down on the valley.'",
      steps: [
        "The sun cannot literally smile — human action given to it.",
        "That is personification.",
      ],
      answer: "Personification.",
    },
    commonMistakes: [
      "Confusing simile with metaphor",
      "Missing exaggeration in hyperbole",
      "Thinking oral literature is only written stories",
    ],
    realLifeLink:
      "Proverbs guide daily decisions in many communities, and song lyrics use the same figures of speech as poetry.",
  },
  principles: [
    {
      kind: "definition",
      title: "Figure of speech",
      statement:
        "A deliberate departure from literal language to create effect — simile, metaphor, personification, hyperbole.",
    },
    {
      kind: "principle",
      title: "Oral tradition",
      statement:
        "Oral literature is transmitted by performance and memory, relying on rhythm and repetition.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-eng-lit-01",
      difficulty: "foundation",
      prompt: "Identify the figure of speech: 'She is as busy as a bee.'",
      answer: {
        type: "text",
        accepted: ["simile", "a simile"],
      },
      finalAnswer: "Simile (comparison using 'as').",
      steps: [
        s(
          "'as...as' marks a comparison → simile.",
          "Spot the comparison marker.",
          "B1",
        ),
        s(
          "Metaphor would equate directly without 'as'.",
          "Contrast with metaphor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-lit-02",
      difficulty: "foundation",
      prompt:
        "Identify the figure of speech: 'The classroom was a zoo during break.'",
      answer: {
        type: "text",
        accepted: ["metaphor", "a metaphor"],
      },
      finalAnswer: "Metaphor (classroom equated with a zoo).",
      steps: [
        s(
          "'was a zoo' equates two things directly — no 'like' or 'as'.",
          "Direct equation → metaphor.",
          "B1",
        ),
        s("It implies chaos without stating it.", "Explain the effect.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-eng-lit-03",
      difficulty: "standard",
      prompt:
        "Name two features that distinguish oral literature from written literature.",
      answer: {
        type: "text",
        accepted: [
          "it is performed aloud, relies on rhythm/repetition and audience participation",
          "performed not written; uses rhythm, repetition, audience participation",
          "oral: performance, memory, audience; written: fixed text",
        ],
      },
      finalAnswer:
        "Oral literature is performed, relies on rhythm/repetition and audience participation.",
      steps: [
        s(
          "Oral works are performed aloud for an audience.",
          "Feature one.",
          "M1",
        ),
        s(
          "They depend on rhythm, repetition and memory rather than a fixed written text.",
          "Feature two.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-lit-04",
      difficulty: "standard",
      prompt:
        "Give an example of a proverb or riddle and explain its purpose in oral literature.",
      answer: {
        type: "text",
        accepted: [
          "a proverb is a short wise saying (e.g. 'Haraka haraka haina baraka'); it teaches lessons or warns",
          "proverb/riddle teaches wisdom or entertains; e.g. 'Penye nia hapohai mbali'",
        ],
      },
      finalAnswer:
        "E.g. 'Haraka haraka haina baraka' — a proverb teaching that haste makes waste.",
      steps: [
        s(
          "Proverbs express wisdom in few words; riddles test wit.",
          "Define the forms.",
          "M1",
        ),
        s(
          "They educate, advise and entertain the community.",
          "State the purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-eng-lit-05",
      difficulty: "advanced",
      prompt:
        "Explain how personification creates effect in: 'The old tree groaned in the storm.'",
      answer: {
        type: "text",
        accepted: [
          "personification gives the tree a human action (groaning), making the reader feel the tree's suffering and the storm's violence",
          "it humanises the tree so the reader empathises with its struggle",
        ],
      },
      finalAnswer:
        "Personification makes the tree seem to suffer, deepening the reader's sense of the storm's force.",
      steps: [
        s(
          "Trees cannot groan — the poet gives it a human action.",
          "Identify the device.",
          "M1",
        ),
        s(
          "This creates empathy and makes the storm feel more violent.",
          "Explain the effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 English seed, kept separate from CBE grades. */
export const kcseEnglishForm2: GradeSeed = {
  subject: "kcse-english",
  grade: 2,
  strands: [
    {
      slug: "grammar",
      title: "Grammar",
      subStrands: [
        {
          slug: "tenses-and-voice",
          title: "Tenses and voice",
          description:
            "Past, present and future tenses; perfect forms; active and passive voice.",
          concepts: [tensesAndVoice],
        },
        {
          slug: "reported-speech-and-sentences",
          title: "Reported speech and sentence structure",
          description:
            "Direct to reported speech; clauses, phrases and sentence types.",
          concepts: [reportedSpeechAndClauses],
        },
      ],
    },
    {
      slug: "comprehension",
      title: "Comprehension",
      subStrands: [
        {
          slug: "comprehension-and-summary",
          title: "Comprehension and summary",
          description:
            "Answering passage questions and writing faithful summaries.",
          concepts: [comprehensionAndSummary],
        },
      ],
    },
    {
      slug: "writing",
      title: "Writing",
      subStrands: [
        {
          slug: "writing-skills",
          title: "Writing skills",
          description: "Formal letters, articles, speeches and story writing.",
          concepts: [writingSkills],
        },
      ],
    },
    {
      slug: "literature",
      title: "Literature",
      subStrands: [
        {
          slug: "literary-techniques",
          title: "Literary techniques",
          description: "Figures of speech, poetic devices and oral literature.",
          concepts: [literatureTechniques],
        },
      ],
    },
    ...kcseEngF2ExpandA,
    ...kcseEngF2ExpandB,
  ],
};
