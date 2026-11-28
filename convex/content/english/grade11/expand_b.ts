import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 English — expansion strand B.
 * Covers topics not in content.ts, comprehension.ts, writing.ts or expand_a:
 * Advanced Grammar (voices and conditionals; reported speech and clause
 * types), Listening and Speaking (debate and discussion; note-taking and
 * presentations), and Literary Analysis (poetry; drama).
 * Question keys are prefixed "eng11b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams (plain-text labels only)                            */
/* ------------------------------------------------------------------ */

const voiceTable = table(
  ["Voice", "Structure", "Example"],
  [
    ["Active", "Subject does the action", "Wanjiru baked the cake."],
    ["Passive", "Subject receives the action", "The cake was baked by Wanjiru."],
    [
      "Passive formula",
      "Object + was/were/has been + past participle (+ by agent)",
      "The results were announced by the principal.",
    ],
    [
      "When to use passive",
      "Agent unknown, unimportant or deliberately hidden",
      "My phone was stolen.",
    ],
  ],
  "Active and passive voice",
);

const conditionalTable = table(
  ["Type", "If-clause", "Result clause", "Used for"],
  [
    ["Zero", "If + present simple", "present simple", "General truths"],
    ["First", "If + present simple", "will + base verb", "Real future"],
    ["Second", "If + past simple", "would + base verb", "Unreal present/future"],
    [
      "Third",
      "If + past perfect",
      "would have + past participle",
      "Unreal past",
    ],
  ],
  "The four conditional sentences",
);

const debateFlow = flow(
  "Stages of a formal debate",
  [
    [
      "Receive the motion",
      "Read the motion carefully and decide whether you support or oppose it.",
    ],
    [
      "Prepare arguments",
      "List claims, evidence and examples for each speaker on your side.",
    ],
    [
      "Opening speeches",
      "Proposition and opposition state their cases clearly to the chair.",
    ],
    [
      "Points of information",
      "Speakers offer short questions that the speaker may accept or decline.",
    ],
    [
      "Rebuttal and conclusion",
      "Each side attacks the other's weak points and summarises its case.",
    ],
    [
      "Judging",
      "The adjudicator weighs argument, evidence and delivery.",
      "scale",
    ],
  ],
  { caption: "How a formal debate is organised." },
);

const presentationFlow = flow(
  "Structuring a presentation",
  [
    [
      "Introduction",
      "Greet the audience, state your topic and give a roadmap of the talk.",
    ],
    [
      "Body",
      "Develop two to four main points, each supported by an example or visual aid.",
    ],
    [
      "Signposting",
      "Use words like first, next and finally so the audience can follow you.",
    ],
    [
      "Conclusion",
      "Summarise the key points and end with a clear message or call to action.",
    ],
    [
      "Questions",
      "Invite questions and answer them politely and directly.",
    ],
  ],
  { caption: "The five parts of a clear presentation." },
);

const poetryTable = table(
  ["Feature", "What it is", "Example"],
  [
    ["Stanza", "A paragraph of a poem", "Four lines grouped together"],
    ["Rhyme scheme", "Pattern of end rhymes, e.g. ABAB", "cat/hat and dog/fog"],
    ["Refrain", "A line or phrase repeated at intervals", "A repeated chorus line"],
    ["Imagery", "Word pictures that appeal to the senses", "The smell of rain on dust"],
    ["Tone", "The poet's attitude to the subject", "Admiring, bitter or hopeful"],
    ["Mood", "The feeling created in the reader", "Gloomy or joyful"],
    ["Allusion", "A reference to another work or event", "Naming a famous Kenyan leader"],
    ["Free verse", "Poetry without regular rhyme or metre", "Blank verse lines"],
  ],
  "Key features of poetry",
);

const dramaTable = table(
  ["Term", "Meaning", "Example"],
  [
    ["Act", "A major division of a play", "Act One sets the scene"],
    ["Scene", "A subdivision within an act", "Scene 2 happens at night"],
    ["Stage direction", "Instruction for actors and directors", "Enter Kamau, limping"],
    ["Dialogue", "The spoken words of characters", "Quoted speech"],
    ["Soliloquy", "A character speaking thoughts aloud alone", "To be or not to be"],
    ["Aside", "A remark heard by the audience only", "A whispered comment"],
    ["Conflict", "The struggle that drives the plot", "Man against society"],
    ["Dramatic irony", "Audience knows what characters do not", "Hidden identity revealed later"],
  ],
  "Key terms in drama",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Advanced Grammar                                       */
/* ------------------------------------------------------------------ */

const voicesAndConditionals = makeConcept({
  slug: "e11b-voices-conditionals",
  title: "Active and passive voice, and conditional sentences",
  summary:
    "Transform sentences between active and passive voice and choose the correct conditional structure for real and unreal situations.",
  lesson: {
    objectives: [
      "Identify active and passive voice and transform sentences between them",
      "Choose when the passive voice is appropriate",
      "Form zero, first, second and third conditional sentences correctly",
      "Use unless and if not correctly in conditional sentences",
    ],
    explanation: [
      "In active voice the subject does the action: 'Wanjiru baked the cake.' In passive voice the subject receives the action: 'The cake was baked by Wanjiru.' To form the passive, move the object to the front, use the correct form of 'be' plus the past participle of the main verb, and add 'by' plus the agent if it is needed. For example, 'The students cleaned the field' becomes 'The field was cleaned by the students.'",
      "Use the passive when the agent is unknown ('My phone was stolen'), unimportant, or when the receiver matters more than the doer ('The new hospital was opened last year'). In exams, you may be asked to rewrite a sentence in the passive, correct a wrongly formed passive such as 'was wrote' to 'was written', or choose which sentence is passive.",
      "Conditional sentences have two clauses: an if-clause and a main clause. The zero conditional (if + present, present) states general truths: 'If you heat water to 100 degrees, it boils.' The first conditional (if + present, will + verb) describes real future possibilities: 'If it rains, we will stay home.'",
      "The second conditional (if + past, would + verb) describes unreal present or future situations: 'If I were rich, I would travel the world.' The third conditional (if + past perfect, would have + past participle) describes unreal past situations: 'If he had studied, he would have passed.' 'Unless' means 'if not': 'Unless you hurry, you will miss the bus' equals 'If you do not hurry, you will miss the bus.'",
    ],
    keyFacts: [
      {
        title: "Passive formula",
        statement:
          "Object + was/were/is/are + past participle (+ by + agent).",
      },
      {
        title: "Zero conditional",
        statement: "If + present simple, present simple — general truths.",
      },
      {
        title: "Second conditional",
        statement: "If + past simple, would + base verb — unreal present.",
      },
      {
        title: "Third conditional",
        statement:
          "If + past perfect, would have + past participle — unreal past.",
      },
      {
        title: "Unless",
        statement: "Unless = if not.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite in the passive: 'The government has built three new clinics.' Then choose the correct verb: 'If the government builds more clinics, health care ___ (improve).'",
      steps: [
        "Move the object to the front: 'Three new clinics'.",
        "Use 'has been' plus the past participle: 'Three new clinics have been built by the government.'",
        "For the conditional, a real future possibility needs the first conditional: 'will improve'.",
      ],
      answer:
        "Three new clinics have been built by the government. Health care will improve.",
    },
    commonMistakes: [
      "Writing 'was wrote' instead of 'was written' — the passive needs the past participle",
      "Using 'will' in the if-clause of a first conditional: 'If it will rain' is wrong; use 'If it rains'",
      "Mixing conditional types, e.g. 'If I would have known' instead of 'If I had known'",
      "Forgetting that 'were' is used for all persons in the second conditional: 'If I were you'",
    ],
    realLifeLink:
      "News reports and official announcements in Kenya use the passive constantly — 'The tender was awarded to...' — so recognising it helps you read and write formal English.",
    diagrams: [voiceTable, conditionalTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Passive voice",
      statement:
        "Passive = object + correct form of be + past participle, with optional 'by' agent.",
    },
    {
      kind: "principle",
      title: "Conditional types",
      statement:
        "Match the tense pair to the time and reality of the situation: zero, first, second or third.",
    },
  ],
  questions: [
    q1(
      "eng11b-vc-01",
      "foundation",
      "Which of these sentences is in the passive voice?",
      mcq(
        [
          "The teacher praised Kamau.",
          "The letter was written by Amina.",
          "Wanjiru baked the cake.",
          "Otieno kicked the ball.",
        ],
        1,
      ),
      "The letter was written by Amina.",
      ["The passive has the object as subject and uses was/were + past participle."],
    ),
    q1(
      "eng11b-vc-02",
      "foundation",
      "Choose the passive of: 'The teacher praised Kamau.'",
      mcq(
        [
          "Kamau was praised by the teacher.",
          "Kamau is praised by the teacher.",
          "Kamau praised the teacher.",
          "The teacher was praised by Kamau.",
        ],
        0,
      ),
      "Kamau was praised by the teacher.",
      ["Object 'Kamau' becomes subject; 'praised' is already the past participle."],
    ),
    q1(
      "eng11b-vc-03",
      "foundation",
      "Complete: 'If it rains tomorrow, we ___ the match.'",
      mcq(["will cancel", "would cancel", "would have cancelled", "had cancelled"], 0),
      "will cancel",
      ["A real future possibility uses the first conditional: if + present, will + verb."],
    ),
    q1(
      "eng11b-vc-04",
      "foundation",
      "The zero conditional is used to express:",
      mcq(
        ["unreal past events", "general truths and habits", "polite requests", "future possibilities"],
        1,
      ),
      "general truths and habits",
      ["Zero conditional: if + present, present — for things always true."],
    ),
    q1(
      "eng11b-vc-05",
      "foundation",
      "Complete: 'If I ___ a bird, I would fly to Mombasa.'",
      mcq(["were", "was", "am", "be"], 0),
      "were",
      ["Second conditional uses past simple; 'were' is used for all persons."],
    ),
    q1(
      "eng11b-vc-06",
      "foundation",
      "Complete: 'The new house ___ being built by the contractor.'",
      mcq(["is", "are", "were", "be"], 0),
      "is",
      ["House is singular, so the passive uses 'is being built'."],
    ),
    q1(
      "eng11b-vc-07",
      "foundation",
      "Choose the correct passive of: 'Someone broke the window.'",
      mcq(
        ["The window was broken.", "The window broke.", "The window is broke.", "The window has break."],
        0,
      ),
      "The window was broken.",
      ["Unknown agent: use 'was' + past participle 'broken'."],
    ),
    q1(
      "eng11b-vc-08",
      "foundation",
      "The second conditional describes situations that are:",
      mcq(
        ["real and likely in the future", "unreal or imaginary in the present or future", "true in the past", "commands or requests"],
        1,
      ),
      "unreal or imaginary in the present or future",
      ["Second conditional: if + past, would + verb — unreal present/future."],
    ),
    q1(
      "eng11b-vc-09",
      "foundation",
      "Complete: 'If she studies hard, she ___ pass the examination.'",
      mcq(["will", "would", "would have", "had"], 0),
      "will",
      ["First conditional for a real future result: will + base verb."],
    ),
    q1(
      "eng11b-vc-10",
      "foundation",
      "Complete: 'The examination results ___ announced yesterday.'",
      mcq(["were", "are", "will be", "is"], 0),
      "were",
      ["Passive in past tense with plural subject: were + past participle."],
    ),
    q1(
      "eng11b-vc-11",
      "standard",
      "Rewrite in the passive voice: 'The students cleaned the playing field.'",
      text([
        "The playing field was cleaned by the students.",
        "The field was cleaned by the students.",
      ]),
      "The playing field was cleaned by the students.",
      ["Object becomes subject; add 'was' + past participle and 'by the students'."],
    ),
    q1(
      "eng11b-vc-12",
      "standard",
      "Rewrite in the active voice: 'The story was told by my grandmother.'",
      text(["My grandmother told the story.", "My grandmother told the story to us."]),
      "My grandmother told the story.",
      ["Make the agent 'my grandmother' the subject and use the active past verb 'told'."],
    ),
    q1(
      "eng11b-vc-13",
      "standard",
      "Complete the third conditional: 'If I had known about the traffic, I ___ left earlier.'",
      mcq(["would have", "will have", "would", "had"], 0),
      "would have",
      ["Unreal past: if + past perfect, would have + past participle."],
    ),
    q1(
      "eng11b-vc-14",
      "standard",
      "Complete: 'Unless you hurry, you ___ miss the bus.'",
      mcq(["will", "would", "would have", "had"], 0),
      "will",
      ["Unless = if not; a real future consequence takes 'will'."],
    ),
    q1(
      "eng11b-vc-15",
      "standard",
      "Which of the following is a second conditional sentence?",
      mcq(
        [
          "If it rains, we will stay home.",
          "If I were rich, I would buy a car.",
          "If she had studied, she would have passed.",
          "If you heat ice, it melts.",
        ],
        1,
      ),
      "If I were rich, I would buy a car.",
      ["Second conditional = if + past simple, would + base verb."],
    ),
    q1(
      "eng11b-vc-16",
      "standard",
      "Correct the error in this passive sentence: 'The letter was wrote by him.'",
      text(["The letter was written by him.", "was written"]),
      "The letter was written by him.",
      ["The passive needs the past participle 'written', not 'wrote'."],
    ),
    q1(
      "eng11b-vc-17",
      "standard",
      "Complete the zero conditional: 'If you heat water to 100 degrees, it ___.",
      mcq(["boils", "will boil", "would boil", "boiled"], 0),
      "boils",
      ["General truth: if + present, present simple."],
    ),
    q1(
      "eng11b-vc-18",
      "standard",
      "The third conditional is used to talk about:",
      mcq(
        ["general truths", "real future plans", "unreal situations in the past", "present habits"],
        2,
      ),
      "unreal situations in the past",
      ["Third conditional: if + past perfect, would have + past participle."],
    ),
    q1(
      "eng11b-vc-19",
      "standard",
      "Complete: 'If you ___ me earlier, I could have helped you.'",
      mcq(["had told", "tell", "will tell", "would tell"], 0),
      "had told",
      ["Unreal past needs past perfect in the if-clause: had told."],
    ),
    q1(
      "eng11b-vc-20",
      "standard",
      "Rewrite in the passive voice: 'They will announce the results on Friday.'",
      text([
        "The results will be announced on Friday.",
        "The results will be announced on Friday by them.",
      ]),
      "The results will be announced on Friday.",
      ["Object becomes subject; future passive = will be + past participle."],
    ),
    q1(
      "eng11b-vc-21",
      "advanced",
      "Choose the correct passive: 'The letter ___ by the secretary this morning.'",
      mcq(
        ["was typed", "typed", "has typed", "is typing"],
        0,
      ),
      "was typed",
      ["Past passive: was + past participle 'typed'."],
    ),
    q1(
      "eng11b-vc-22",
      "advanced",
      "Complete the mixed conditional: 'If I ___ harder during Form 3, I would be in university now.'",
      mcq(["had worked", "worked", "work", "will work"], 0),
      "had worked",
      ["Past cause with present result uses if + past perfect in the if-clause."],
    ),
    bq({
      key: "eng11b-vc-23",
      difficulty: "advanced",
      prompt:
        "Rewrite 'The government has built three new clinics' in the passive voice, and complete the conditional: 'If the government builds more clinics, health care ___ (improve).'",
      answer: text([
        "Three new clinics have been built by the government; will improve",
        "have been built; will improve",
      ]),
      finalAnswer:
        "Three new clinics have been built by the government. Health care will improve.",
      steps: [
        ["Move the object 'three new clinics' to the front of the sentence.", "Passive voice puts the receiver first.", "M1"],
        ["Use 'have been' plus the past participle: 'Three new clinics have been built by the government.'", "Present perfect passive formula.", "A1"],
        ["The conditional describes a real future result, so use 'will improve'.", "First conditional: if + present, will + verb.", "A1"],
      ],
      notes: ["Accept dropping 'by the government' if the agent is unimportant."],
    }),
    q1(
      "eng11b-vc-24",
      "advanced",
      "Complete: 'If I had known you were ill, I ___ visited you.'",
      mcq(["would have", "would", "will", "had"], 0),
      "would have",
      ["Unreal past in both clauses: would have + past participle."],
    ),
  ],
});

const reportedSpeechAndClauses = makeConcept({
  slug: "e11b-reported-speech-clauses",
  title: "Reported speech and types of clauses",
  summary:
    "Convert direct speech into reported speech with correct tense, pronoun and time changes, and identify simple, compound, complex and compound-complex sentences.",
  lesson: {
    objectives: [
      "Report statements, questions and commands correctly",
      "Apply backshift of tense and changes of pronouns and time words",
      "Distinguish say from tell and choose the correct reporting verb",
      "Identify simple, compound, complex and compound-complex sentences",
      "Recognise noun, adjective and adverb clauses",
    ],
    explanation: [
      "Reported speech tells what someone said without quoting their exact words. When the reporting verb is in the past, the tense usually shifts back: 'I am tired' becomes 'she was tired', 'I will come' becomes 'he would come', 'I have finished' becomes 'she had finished'. Pronouns and time words change too: 'today' becomes 'that day', 'tomorrow' becomes 'the next day', 'yesterday' becomes 'the day before'.",
      "Use 'say' without a personal object ('She said she was late') and 'tell' with one ('She told me she was late'). Reported questions use statement word order: 'Where do you live?' becomes 'He asked where I lived.' Commands become infinitives: 'Sit down' becomes 'The teacher told us to sit down.'",
      "A simple sentence has one independent clause. A compound sentence joins two independent clauses with a coordinating conjunction (and, but, or) or a semicolon. A complex sentence has one independent clause and at least one dependent clause beginning with a subordinating conjunction (because, although, when, if, since, while) or a relative pronoun (who, which, that).",
      "A compound-complex sentence combines both: at least two independent clauses and at least one dependent clause — for example, 'Although it rained, we went out, and we enjoyed ourselves.' Non-defining relative clauses, which add extra information, must be set off with commas: 'My brother, who lives in Nairobi, is a doctor.'",
    ],
    keyFacts: [
      {
        title: "Backshift",
        statement:
          "Past reporting verb pushes the tense one step back: am/is -> was, will -> would, have -> had.",
      },
      {
        title: "Say vs tell",
        statement: "Tell needs a person object (tell me); say does not.",
      },
      {
        title: "Sentence types",
        statement:
          "Simple = one clause; compound = two independent; complex = independent + dependent; compound-complex = both.",
      },
      {
        title: "Non-defining clause",
        statement: "Extra information set off by commas.",
      },
    ],
    workedExample: {
      problem:
        "Change to reported speech: She said, 'I will visit you tomorrow.' Then classify: 'Because it was raining, we stayed home.'",
      steps: [
        "Reporting verb 'said' is past, so 'will' shifts to 'would' and 'tomorrow' to 'the next day'.",
        "Result: 'She said she would visit me the next day.'",
        "The second sentence has one independent clause and one dependent clause ('Because it was raining'), so it is complex.",
      ],
      answer:
        "She said she would visit me the next day. The sentence is complex.",
    },
    commonMistakes: [
      "Keeping question word order in reported questions: 'He asked where did I live' is wrong",
      "Using 'say' with a personal object: 'She said me' should be 'She told me'",
      "Forgetting to change 'tomorrow' to 'the next day' or 'today' to 'that day'",
      "Omitting commas around a non-defining relative clause",
    ],
    realLifeLink:
      "Reported speech appears in news writing, essays and examinations — KCSE frequently tests indirect speech and sentence classification.",
    diagrams: [dramaTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Reported speech",
      statement:
        "Shift tense back, change pronouns and time words, and use statement word order for questions.",
    },
    {
      kind: "definition",
      title: "Clause types",
      statement:
        "Independent clauses can stand alone; dependent clauses cannot and begin with subordinators or relative pronouns.",
    },
  ],
  questions: [
    q1(
      "eng11b-rs-01",
      "foundation",
      "Change to reported speech: She said, 'I am tired.'",
      text([
        "She said she was tired.",
        "She said (that) she was tired.",
      ]),
      "She said she was tired.",
      ["Past reporting verb shifts 'am' to 'was'."],
    ),
    q1(
      "eng11b-rs-02",
      "foundation",
      "Which reporting verb is used for questions?",
      mcq(["say", "tell", "ask", "speak"], 2),
      "ask",
      ["Questions are reported with 'ask': He asked where I lived."],
    ),
    q1(
      "eng11b-rs-03",
      "foundation",
      "Change to reported speech: He said, 'I will come.'",
      text([
        "He said he would come.",
        "He said (that) he would come.",
      ]),
      "He said he would come.",
      ["'Will' shifts to 'would' after a past reporting verb."],
    ),
    q1(
      "eng11b-rs-04",
      "foundation",
      "In reported speech, 'yesterday' usually becomes:",
      mcq(
        ["the day before", "yesterday", "tomorrow", "that day"],
        0,
      ),
      "the day before",
      ["Time expressions shift back when the reporting verb is past."],
    ),
    q1(
      "eng11b-rs-05",
      "foundation",
      "Complete: 'She told ___ the news.'",
      mcq(["me", "to me", "that me", "for me"], 0),
      "me",
      ["'Tell' takes a direct personal object: tell me, tell him."],
    ),
    q1(
      "eng11b-rs-06",
      "foundation",
      "Which is the correct reported form of: 'I am happy,' she said.",
      mcq(
        [
          "She said she is happy.",
          "She said she was happy.",
          "She said I am happy.",
          "She says she was happy.",
        ],
        1,
      ),
      "She said she was happy.",
      ["Past reporting verb backshifts 'am' to 'was' and 'I' to 'she'."],
    ),
    q1(
      "eng11b-rs-07",
      "foundation",
      "A simple sentence contains:",
      mcq(
        ["two or more independent clauses", "one independent clause only", "one dependent clause", "a question and an answer"],
        1,
      ),
      "one independent clause only",
      ["A simple sentence has a single clause that can stand alone."],
    ),
    q1(
      "eng11b-rs-08",
      "foundation",
      "Which of these is a compound sentence?",
      mcq(
        [
          "Because it rained, we stayed home.",
          "We stayed home, and we played cards.",
          "The boy who won smiled.",
          "She sings.",
        ],
        1,
      ),
      "We stayed home, and we played cards.",
      ["Two independent clauses joined by 'and' make a compound sentence."],
    ),
    q1(
      "eng11b-rs-09",
      "foundation",
      "A complex sentence consists of:",
      mcq(
        [
          "two independent clauses",
          "one independent clause and at least one dependent clause",
          "only one clause",
          "two dependent clauses",
        ],
        1,
      ),
      "one independent clause and at least one dependent clause",
      ["Complex = main clause + subordinate clause."],
    ),
    q1(
      "eng11b-rs-10",
      "foundation",
      "Which word can begin a dependent clause?",
      mcq(["because", "and", "but", "so"], 0),
      "because",
      ["Because is a subordinating conjunction that introduces a dependent clause."],
    ),
    q1(
      "eng11b-rs-11",
      "standard",
      "Change to reported speech: They said, 'We are playing football.'",
      text([
        "They said they were playing football.",
        "They said (that) they were playing football.",
      ]),
      "They said they were playing football.",
      ["'Are playing' backshifts to 'were playing'; 'we' becomes 'they'."],
    ),
    q1(
      "eng11b-rs-12",
      "standard",
      "Report this question: 'Where do you live?' he asked.",
      text([
        "He asked where I lived.",
        "He asked (me) where I lived.",
      ]),
      "He asked where I lived.",
      ["Reported questions use statement word order and backshift 'do you live' to 'I lived'."],
    ),
    q1(
      "eng11b-rs-13",
      "standard",
      "Change to reported speech: 'I will see you tomorrow,' she said.",
      text([
        "She said she would see me the next day.",
        "She said (that) she would see me the next day.",
      ]),
      "She said she would see me the next day.",
      ["'Will' becomes 'would', 'you' becomes 'me' (from speaker's view), 'tomorrow' becomes 'the next day'."],
    ),
    q1(
      "eng11b-rs-14",
      "standard",
      "A compound-complex sentence must contain:",
      mcq(
        [
          "only two clauses",
          "at least two independent clauses and at least one dependent clause",
          "one clause only",
          "two dependent clauses only",
        ],
        1,
      ),
      "at least two independent clauses and at least one dependent clause",
      ["Compound-complex combines the features of compound and complex sentences."],
    ),
    q1(
      "eng11b-rs-15",
      "standard",
      "Choose the correctly punctuated sentence:",
      mcq(
        [
          "My brother who lives in Nairobi is a doctor.",
          "My brother, who lives in Nairobi, is a doctor.",
          "My brother who lives in Nairobi, is a doctor.",
          "My brother, who lives in Nairobi is a doctor.",
        ],
        1,
      ),
      "My brother, who lives in Nairobi, is a doctor.",
      ["Non-defining relative clauses are set off by commas on both sides."],
    ),
    q1(
      "eng11b-rs-16",
      "standard",
      "Choose the correct verb: 'She ___ me that she was late.'",
      mcq(["said", "told", "spoke", "talked"], 1),
      "told",
      ["'Tell' takes a personal object; 'say' does not."],
    ),
    q1(
      "eng11b-rs-17",
      "standard",
      "In 'I know that she is honest', the clause 'that she is honest' functions as:",
      mcq(
        ["an adjective clause", "a noun clause", "an adverb clause", "an independent clause"],
        1,
      ),
      "a noun clause",
      ["It acts as the object of 'know', so it is a noun clause."],
    ),
    q1(
      "eng11b-rs-18",
      "standard",
      "Classify: 'Because it was raining, we stayed home.'",
      mcq(["simple", "compound", "complex", "compound-complex"], 2),
      "complex",
      ["One independent clause ('we stayed home') plus one dependent clause ('Because it was raining')."],
    ),
    q1(
      "eng11b-rs-19",
      "standard",
      "Change to reported speech: 'We will leave at six,' they said.",
      text([
        "They said they would leave at six.",
        "They said (that) they would leave at six.",
      ]),
      "They said they would leave at six.",
      ["'Will' becomes 'would'; 'we' becomes 'they'."],
    ),
    q1(
      "eng11b-rs-20",
      "standard",
      "In 'The book which I bought yesterday is missing', the relative clause 'which I bought yesterday':",
      mcq(
        [
          "adds extra information set off by commas",
          "identifies which book is meant",
          "is an independent clause",
          "must begin with 'because'",
        ],
        1,
      ),
      "identifies which book is meant",
      ["A defining relative clause specifies which noun it refers to; no commas are used."],
    ),
    q1(
      "eng11b-rs-21",
      "advanced",
      "Report this command: 'Sit down,' the teacher said.",
      text([
        "The teacher told us to sit down.",
        "The teacher ordered us to sit down.",
      ]),
      "The teacher told us to sit down.",
      ["Commands are reported with tell/order + object + to-infinitive."],
    ),
    q1(
      "eng11b-rs-22",
      "advanced",
      "Change to reported speech: He said, 'I have finished my homework.'",
      text([
        "He said he had finished his homework.",
        "He said (that) he had finished his homework.",
      ]),
      "He said he had finished his homework.",
      ["Present perfect 'have finished' backshifts to past perfect 'had finished'."],
    ),
    bq({
      key: "eng11b-rs-23",
      difficulty: "advanced",
      prompt:
        "Report the following in indirect speech: 'I met Wanjiru yesterday,' Otieno said. Then classify this sentence: 'Although she was tired, she finished the essay, and she submitted it on time.'",
      answer: text([
        "Otieno said he had met Wanjiru the day before; compound-complex",
        "he had met Wanjiru the day before; compound-complex sentence",
      ]),
      finalAnswer:
        "Otieno said he had met Wanjiru the day before. The sentence is compound-complex.",
      steps: [
        ["Past reporting verb 'said' backshifts 'met' to 'had met' and 'yesterday' to 'the day before'.", "Apply backshift rules for tense and time words.", "M1"],
        ["Result: 'Otieno said he had met Wanjiru the day before.'", "Award 1 mark for correct reported speech.", "A1"],
        ["The sentence has two independent clauses ('she finished the essay', 'she submitted it on time') plus one dependent clause ('Although she was tired'), so it is compound-complex.", "Count independent and dependent clauses.", "A1"],
      ],
      notes: ["Accept 'the previous day' for 'the day before'."],
    }),
    q1(
      "eng11b-rs-24",
      "advanced",
      "Choose the correct sentence:",
      mcq(
        [
          "He asked me where did I live.",
          "He asked me where I lived.",
          "He asked me where do I live.",
          "He asked me where I do live.",
        ],
        1,
      ),
      "He asked me where I lived.",
      ["Reported questions keep statement word order and backshift the tense."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Listening and Speaking                                 */
/* ------------------------------------------------------------------ */

const debateAndDiscussion = makeConcept({
  slug: "e11b-debate-discussion",
  title: "Debate and discussion",
  summary:
    "Understand motion types, speaker roles and debate etiquette, and build strong arguments with claims, evidence and rebuttals.",
  lesson: {
    objectives: [
      "Distinguish policy, fact and value motions",
      "Explain the roles of proposer, opposer and adjudicator",
      "Use points of information and rebuttal correctly",
      "Build an argument with claim, evidence and reasoning",
    ],
    explanation: [
      "A debate is a formal argument on a motion — a statement proposed for discussion. The proposition (government) side supports the motion while the opposition side opposes it. A policy motion ('This House would...') proposes action; a fact motion ('This House believes...') debates whether something is true; a value motion ('This House regrets/condemns...') debates whether something is right or wrong.",
      "Each side has speakers with defined roles: the first speaker presents the case, later speakers develop it and rebut the opposition, and the last speaker summarises. A point of information is a short question offered to a speaker, who may accept or decline it — offered politely, usually after the first minute. Rebuttal means attacking the opponent's argument directly.",
      "A strong argument has three parts: a claim (what you believe), evidence (facts, examples, statistics) and reasoning (the warrant linking evidence to claim). A weak argument asserts without evidence. During a discussion or debate, etiquette matters: listen without interrupting, address the chair, keep points relevant and summarise before rebutting.",
    ],
    keyFacts: [
      {
        title: "Motion types",
        statement:
          "Policy = 'This House would'; fact = 'This House believes'; value = 'This House regrets/condemns'.",
      },
      {
        title: "Argument structure",
        statement: "Claim + evidence + reasoning.",
      },
      {
        title: "Point of information",
        statement:
          "A short question to the speaker, offered politely and accepted or declined at the speaker's choice.",
      },
      {
        title: "Rebuttal",
        statement: "A direct response attacking the opponent's argument.",
      },
    ],
    workedExample: {
      problem:
        "Analyse this argument: 'Social media harms Kenyan youth because a 2023 study found that heavy users scored lower in exams, showing it distracts from study.'",
      steps: [
        "Claim: social media harms youth.",
        "Evidence: the 2023 study finding.",
        "Reasoning: distraction from study explains lower scores.",
      ],
      answer:
        "A complete argument — it links the claim to evidence through reasoning.",
    },
    commonMistakes: [
      "Confusing fact and value motions — 'believes' is fact, 'regrets/condemns' is value",
      "Making assertions without evidence or reasoning",
      "Interrupting speakers or ignoring the chair",
      "Rebutting without first summarising the opponent's actual point",
    ],
    realLifeLink:
      "Debate clubs and inter-school competitions in Kenya train students in public speaking — a core life skill tested in English examinations.",
    diagrams: [debateFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Motion",
      statement: "A statement proposed for formal debate.",
    },
    {
      kind: "principle",
      title: "Claim-evidence-reasoning",
      statement: "Every argument needs all three to be persuasive.",
    },
    {
      kind: "convention",
      title: "Debate etiquette",
      statement:
        "Listen, address the chair, offer points politely and rebut fairly.",
    },
  ],
  questions: [
    q1(
      "eng11b-db-01",
      "foundation",
      "A motion in a debate is:",
      mcq(
        ["a question asked by the audience", "a statement proposed for debate", "a judge's score sheet", "the title of the debate room"],
        1,
      ),
      "a statement proposed for debate",
      ["The motion is the resolution the teams argue for and against."],
    ),
    q1(
      "eng11b-db-02",
      "foundation",
      "The proposition (government) side argues:",
      mcq(
        ["against the motion", "for the motion", "as neutral judges", "only questions"],
        1,
      ),
      "for the motion",
      ["Proposition supports the motion; opposition opposes it."],
    ),
    q1(
      "eng11b-db-03",
      "foundation",
      "The opposer (opposition) argues:",
      mcq(
        ["for the motion", "against the motion", "on both sides equally", "only facts"],
        1,
      ),
      "against the motion",
      ["The opposition benches argue that the motion should be rejected."],
    ),
    q1(
      "eng11b-db-04",
      "foundation",
      "A motion beginning 'This House believes...' is a ___ motion.",
      mcq(["policy", "fact", "value", "hypothetical"], 1),
      "fact",
      ["'Believes' motions debate whether something is true — fact motions."],
    ),
    q1(
      "eng11b-db-05",
      "foundation",
      "A point of information is:",
      mcq(
        ["a formal speech at the start", "a short question offered to the speaker during the debate", "a written note to the judge", "a motion for adjournment"],
        1,
      ),
      "a short question offered to the speaker during the debate",
      ["Points of information interrupt briefly and may be accepted or declined."],
    ),
    q1(
      "eng11b-db-06",
      "foundation",
      "Rebuttal means:",
      mcq(
        ["agreeing fully with the opponent", "attacking or answering the opponent's argument", "reading from notes", "asking for more time"],
        1,
      ),
      "attacking or answering the opponent's argument",
      ["Rebuttal is the direct response to the opposing case."],
    ),
    q1(
      "eng11b-db-07",
      "foundation",
      "A motion beginning 'This House would...' is a ___ motion.",
      mcq(["value", "policy", "fact", "personal"], 1),
      "policy",
      ["'Would' motions propose a course of action — policy motions."],
    ),
    q1(
      "eng11b-db-08",
      "foundation",
      "Good debate etiquette requires speakers to:",
      mcq(
        ["interrupt often to show confidence", "listen, address the chair and avoid personal attacks", "speak only from memory without notes", "talk about unrelated topics"],
        1,
      ),
      "listen, address the chair and avoid personal attacks",
      ["Debates reward orderly, relevant and respectful argument."],
    ),
    q1(
      "eng11b-db-09",
      "foundation",
      "In a school debate, the two main teams are called:",
      mcq(
        ["attackers and defenders", "proposition and opposition", "judges and speakers", "proposers and seconds only"],
        1,
      ),
      "proposition and opposition",
      ["Proposition (government) supports the motion; opposition rejects it."],
    ),
    q1(
      "eng11b-db-10",
      "foundation",
      "An opening speech in a debate should mainly:",
      mcq(
        ["tell jokes to relax the audience", "state the case and announce the arguments clearly", "attack the judges", "read the entire textbook"],
        1,
      ),
      "state the case and announce the arguments clearly",
      ["The first speaker sets out the team's case and roadmap."],
    ),
    q1(
      "eng11b-db-11",
      "standard",
      "Classify this motion: 'This House regrets the war in Iraq.'",
      mcq(["policy", "fact", "value", "personal"], 2),
      "value",
      ["'Regrets' and 'condemns' motions judge right and wrong — value motions."],
    ),
    q1(
      "eng11b-db-12",
      "standard",
      "Which is the strongest argument structure?",
      mcq(
        ["Opinion only, repeated loudly", "Claim + evidence + reasoning", "A long story with no point", "One-word answers"],
        1,
      ),
      "Claim + evidence + reasoning",
      ["Persuasive arguments link a claim to evidence through reasoning."],
    ),
    q1(
      "eng11b-db-13",
      "standard",
      "In 'Mobile money is bad because my friend lost money once', the argument is weak mainly because:",
      mcq(
        ["it uses too much evidence", "it relies on one personal example without broader evidence", "it is too long", "it is spoken too loudly"],
        1,
      ),
      "it relies on one personal example without broader evidence",
      ["One anecdote cannot support a general claim about mobile money."],
    ),
    q1(
      "eng11b-db-14",
      "standard",
      "A motion beginning 'This House condemns corruption...' requires debaters to argue that corruption is:",
      mcq(
        ["a useful tool", "morally wrong", "a government policy", "impossible to stop"],
        1,
      ),
      "morally wrong",
      ["'Condemns' is a value motion about right and wrong."],
    ),
    q1(
      "eng11b-db-15",
      "standard",
      "Explain the correct procedure for offering a point of information.",
      text([
        "rise, address 'point of information', speak briefly and politely, and let the speaker accept or decline",
        "offer it politely after the first minute; the speaker may accept or decline",
      ]),
      "Offer it politely; the speaker may accept or decline",
      ["Points of information are short, courteous questions to the speaker."],
    ),
    q1(
      "eng11b-db-16",
      "standard",
      "The correct order of a team's speeches in a debate is approximately:",
      mcq(
        [
          "rebuttal, introduction, conclusion",
          "introduction, arguments, rebuttal, conclusion",
          "conclusion, arguments, introduction",
          "questions only, then voting",
        ],
        1,
      ),
      "introduction, arguments, rebuttal, conclusion",
      ["Speeches open the case, develop it, answer opponents and close."],
    ),
    q1(
      "eng11b-db-17",
      "standard",
      "Why should a debater summarise the opponent's argument before rebutting it?",
      text([
        "to show you understood the point and to attack the real argument, not a distorted version",
        "it proves you listened and keeps the rebuttal accurate",
      ]),
      "It proves you understood and keeps the rebuttal accurate",
      ["Summarising the opponent's case makes rebuttal fair and targeted."],
    ),
    q1(
      "eng11b-db-18",
      "standard",
      "A speaker says: 'Corruption is everywhere in Kenya, so it cannot be stopped.' What is wrong with this reasoning?",
      mcq(
        ["It uses too much evidence", "It is an overgeneralisation — one bad example does not prove a universal claim", "It is too polite", "It asks a question"],
        1,
      ),
      "It is an overgeneralisation",
      ["'Everywhere' cannot be proved; the claim needs evidence and limits."],
    ),
    q1(
      "eng11b-db-19",
      "standard",
      "Which of these is an example of evidence in an argument?",
      mcq(
        ["I think it is wrong", "A 2022 survey found 60% of students lacked textbooks", "Everyone agrees with me", "It just feels bad"],
        1,
      ),
      "A 2022 survey found 60% of students lacked textbooks",
      ["Evidence is verifiable data, examples or facts."],
    ),
    q1(
      "eng11b-db-20",
      "standard",
      "In a discussion (not a formal debate), the main difference from a debate is that:",
      mcq(
        ["there are no motions", "discussion is less formal, with no fixed sides or adjudicator", "only one person may speak", "no topic is needed"],
        1,
      ),
      "discussion is less formal, with no fixed sides or adjudicator",
      ["Discussions are informal exchanges; debates have motions, sides and judges."],
    ),
    q1(
      "eng11b-db-21",
      "advanced",
      "For the motion 'This House believes social media does more harm than good to Kenyan youth', state the position a proposition speaker must take.",
      text([
        "argue that social media causes more harm than good to Kenyan youth",
        "support the motion: social media harms youth more than it helps",
      ]),
      "Argue that social media harms Kenyan youth more than it helps",
      ["Proposition supports the motion as stated — harm outweighs benefit."],
    ),
    q1(
      "eng11b-db-22",
      "advanced",
      "A debater says 'Facts do not need rebuttal — only opinions do.' Evaluate this claim.",
      text([
        "false; facts can be challenged by questioning accuracy, relevance or interpretation, so they need rebuttal too",
        "the claim is wrong; evidence can be disputed",
      ]),
      "The claim is wrong — facts and evidence can also be challenged",
      ["Rebuttal attacks evidence, reasoning and relevance, not just opinions."],
    ),
    bq({
      key: "eng11b-db-23",
      difficulty: "advanced",
      prompt:
        "Plan a three-part structure for a speech supporting the motion 'This House would ban plastic bags in Kenya.' Give one point for each part.",
      answer: text([
        "introduction: state position; body: harm of plastics with evidence; conclusion: call for alternatives",
        "intro, arguments with evidence, conclusion",
      ]),
      finalAnswer:
        "Introduction stating the case, body arguments with evidence (e.g. pollution, wildlife harm), conclusion with alternatives.",
      steps: [
        ["Introduction: announce support for the ban and preview arguments.", "State the case clearly.", "B1"],
        ["Body: give at least two arguments with evidence, e.g. plastic pollution and harm to animals.", "Arguments need claims plus evidence.", "M1"],
        ["Conclusion: summarise and propose alternatives such as paper or cloth bags.", "Close the case with a solution.", "A1"],
      ],
      notes: ["Accept any coherent three-part plan with evidence in the body."],
    }),
    q1(
      "eng11b-db-24",
      "advanced",
      "Which is the strongest rebuttal to 'School uniforms are expensive'?",
      mcq(
        [
          "Uniforms are a bad idea.",
          "While cost is real, the same study shows uniforms reduce bullying and save daily clothing costs, so the benefits outweigh the expense.",
          "I disagree completely.",
          "Uniforms have existed for years.",
        ],
        1,
      ),
      "While cost is real, the same study shows uniforms reduce bullying and save daily clothing costs, so the benefits outweigh the expense.",
      ["Strong rebuttal concedes a point, counters with evidence and reasoning."],
    ),
  ],
});

const noteTakingAndPresentations = makeConcept({
  slug: "e11b-note-taking-presentations",
  title: "Note-taking and presentations",
  summary:
    "Take effective notes using abbreviations, symbols and mind maps, and deliver clear structured presentations with visual aids and confident delivery.",
  lesson: {
    objectives: [
      "Take concise notes using abbreviations, symbols and diagrams",
      "Distinguish main ideas from supporting details when note-taking",
      "Structure a presentation into introduction, body, conclusion and questions",
      "Use visual aids, signposting and body language effectively",
    ],
    explanation: [
      "Note-taking means recording key information quickly and concisely. You cannot write every word, so listen for signal words — 'the main point is', 'therefore', 'however' — and write main ideas, not every detail. Abbreviations (info, govt, approx), symbols (arrows for causes, plus/minus, = for 'means') and numbers speed you up. A mind map puts the central idea in the middle with branches for sub-points; linear notes go top to bottom like the lecture.",
      "Review notes soon after the lecture while memory is fresh, and fill gaps. In examinations, notes from texts or lectures must be in your own words unless told to quote.",
      "A presentation has five parts: introduction (greet, state topic, roadmap), body (two to four main points with examples or visuals), signposting ('first', 'next', 'finally'), conclusion (summarise and call to action) and questions. Visual aids should support — few words, large fonts, readable charts — never walls of text you read aloud.",
      "Delivery matters as much as content: stand upright, make eye contact, speak clearly and at a moderate pace, use natural gestures and avoid fillers like 'um'. Handle nervousness by practising aloud, breathing deeply and remembering the audience wants you to succeed.",
    ],
    keyFacts: [
      {
        title: "Note-taking goal",
        statement: "Capture main ideas concisely, not every word.",
      },
      {
        title: "Signal words",
        statement:
          "'Therefore', 'however', 'for example', 'the main point is' mark key information.",
      },
      {
        title: "Presentation structure",
        statement: "Introduction, body, signposting, conclusion, questions.",
      },
      {
        title: "Visual aids",
        statement: "Support the talk; never read them word for word.",
      },
    ],
    workedExample: {
      problem:
        "Convert this lecture point into note form: 'Mobile money has transformed financial services in Kenya because it allows people without bank accounts to send money, pay bills and save.'",
      steps: [
        "Main idea: mobile money transformed finance in Kenya.",
        "Reason: no bank account needed.",
        "Uses: send money, pay bills, save.",
      ],
      answer:
        "Mobile money -> financial inclusion in Kenya: send money, pay bills, save — no bank account needed",
    },
    commonMistakes: [
      "Writing full sentences instead of keywords and symbols",
      "Missing main ideas while copying examples",
      "Reading slides word for word instead of explaining them",
      "No conclusion or no invitation for questions at the end",
    ],
    realLifeLink:
      "Form Four students deliver group presentations and candidates face interview panels — clear note-taking and confident speaking are examined life skills.",
    diagrams: [presentationFlow],
  },
  principles: [
    {
      kind: "principle",
      title: "Concise notes",
      statement: "Keywords, symbols and structure beat full sentences.",
    },
    {
      kind: "convention",
      title: "Presentation structure",
      statement:
        "Intro, body, conclusion, questions — with signposting throughout.",
    },
    {
      kind: "principle",
      title: "Delivery",
      statement: "Eye contact, clear voice, natural gestures and no reading from slides.",
    },
  ],
  questions: [
    q1(
      "eng11b-nt-01",
      "foundation",
      "The main purpose of note-taking is to:",
      mcq(
        ["write down every word", "record key points concisely for later use", "decorate your notebook", "avoid listening"],
        1,
      ),
      "record key points concisely for later use",
      ["Good notes capture main ideas efficiently."],
    ),
    q1(
      "eng11b-nt-02",
      "foundation",
      "Using abbreviations and symbols in notes helps you to:",
      mcq(
        ["write faster and save space", "sound more formal", "avoid exams", "confuse the teacher"],
        0,
      ),
      "write faster and save space",
      ["Abbreviations speed up note-taking during lectures."],
    ),
    q1(
      "eng11b-nt-03",
      "foundation",
      "In a mind map, the central idea is placed:",
      mcq(
        ["at the top in a list", "in the middle with branches for sub-points", "at the bottom", "in a separate book"],
        1,
      ),
      "in the middle with branches for sub-points",
      ["Mind maps radiate from a central topic."],
    ),
    q1(
      "eng11b-nt-04",
      "foundation",
      "Linear note-taking means writing notes:",
      mcq(
        ["in a circle", "from top to bottom in order", "only in pictures", "backwards"],
        1,
      ),
      "from top to bottom in order",
      ["Linear notes follow the speaker's sequence down the page."],
    ),
    q1(
      "eng11b-nt-05",
      "foundation",
      "The three main parts of a presentation are:",
      mcq(
        ["start, middle, end", "introduction, body, conclusion", "greeting, jokes, goodbye", "title, author, date"],
        1,
      ),
      "introduction, body, conclusion",
      ["Presentations also include questions after the conclusion."],
    ),
    q1(
      "eng11b-nt-06",
      "foundation",
      "Making eye contact with the audience during a presentation helps you to:",
      mcq(
        ["look nervous", "engage the audience and show confidence", "read your notes faster", "avoid questions"],
        1,
      ),
      "engage the audience and show confidence",
      ["Eye contact connects speaker and listeners."],
    ),
    q1(
      "eng11b-nt-07",
      "foundation",
      "A good visual aid should:",
      mcq(
        ["contain walls of small text", "support the talk with few words and large readable elements", "replace the speaker entirely", "be shown for one second"],
        1,
      ),
      "support the talk with few words and large readable elements",
      ["Visuals reinforce; they do not carry the whole message."],
    ),
    q1(
      "eng11b-nt-08",
      "foundation",
      "'Good morning, ladies and gentlemen, thank you for coming' is part of the:",
      mcq(["conclusion", "introduction", "body", "questions"], 1),
      "introduction",
      ["Greetings and topic announcement open the presentation."],
    ),
    q1(
      "eng11b-nt-09",
      "foundation",
      "Good body language during a presentation includes:",
      mcq(
        ["facing the wall", "standing upright, gesturing naturally and moving with purpose", "keeping hands in pockets", "reading every slide aloud"],
        1,
      ),
      "standing upright, gesturing naturally and moving with purpose",
      ["Open posture and natural movement project confidence."],
    ),
    q1(
      "eng11b-nt-10",
      "foundation",
      "During the question session, a presenter should:",
      mcq(
        ["interrupt the questioner", "listen fully, then answer politely and directly", "refuse all questions", "change the topic"],
        1,
      ),
      "listen fully, then answer politely and directly",
      ["Good presenters hear the whole question before responding."],
    ),
    q1(
      "eng11b-nt-11",
      "standard",
      "Describe the three sections of the Cornell note-taking method.",
      text([
        "notes column for lecture content, cue column for questions/keywords, and summary section at the bottom",
        "main notes, cues and summary",
      ]),
      "Notes column, cue column and summary",
      ["Cornell splits the page into record, cue and summary zones."],
    ),
    q1(
      "eng11b-nt-12",
      "standard",
      "Why should notes usually be in your own words rather than copied word for word?",
      text([
        "paraphrasing proves understanding, saves time and avoids plagiarism in later writing",
        "it shows comprehension and is faster",
      ]),
      "Paraphrasing proves understanding and saves time",
      ["Own-word notes demonstrate comprehension and are concise."],
    ),
    q1(
      "eng11b-nt-13",
      "standard",
      "Signal words like 'however' and 'therefore' in a lecture mainly signal:",
      mcq(
        ["the end of the lecture", "relationships such as contrast and cause that mark important points", "jokes", "names to spell"],
        1,
      ),
      "relationships such as contrast and cause that mark important points",
      ["Signal words flag key logical connections."],
    ),
    q1(
      "eng11b-nt-14",
      "standard",
      "When designing slides, the best practice is to:",
      text([
        "use few words, large fonts and simple images; explain them orally",
        "put lots of text and read it to the audience",
      ]),
      "Few words, large fonts and simple images",
      ["Slides support the speaker; they are not the speech itself."],
    ),
    q1(
      "eng11b-nt-15",
      "standard",
      "Signposting in a presentation means:",
      mcq(
        ["pointing at the audience", "using words like first, next and finally to guide listeners", "reading the title aloud", "showing street signs"],
        1,
      ),
      "using words like first, next and finally to guide listeners",
      ["Signposts tell the audience where you are in the talk."],
    ),
    q1(
      "eng11b-nt-16",
      "standard",
      "Which is the best way to manage nervousness before presenting?",
      text([
        "practise aloud, breathe deeply and remember the audience wants you to succeed",
        "read every word quickly and avoid eye contact",
      ]),
      "Practise aloud, breathe deeply and stay positive",
      ["Preparation and relaxation reduce presentation anxiety."],
    ),
    q1(
      "eng11b-nt-17",
      "standard",
      "In notes, an arrow (->) is commonly used to show:",
      mcq(
        ["the end of notes", "a cause or leads-to relationship", "a question mark", "a page number"],
        1,
      ),
      "a cause or leads-to relationship",
      ["Arrows compress cause-and-effect links in notes."],
    ),
    q1(
      "eng11b-nt-18",
      "standard",
      "A strong conclusion to a presentation should:",
      mcq(
        ["introduce new arguments", "summarise key points and end with a clear message or call to action", "apologise for speaking", "ask no questions"],
        1,
      ),
      "summarise key points and end with a clear message or call to action",
      ["Conclusions reinforce, not introduce."],
    ),
    q1(
      "eng11b-nt-19",
      "standard",
      "Why should a presenter avoid reading slides word for word?",
      text([
        "it bores the audience, wastes their time and shows lack of preparation; explain and expand instead",
        "the audience can read faster than you speak",
      ]),
      "It bores the audience and shows poor preparation",
      ["Slides are prompts; the speaker adds explanation."],
    ),
    q1(
      "eng11b-nt-20",
      "standard",
      "When taking notes from a lecture, you should prioritise:",
      mcq(
        ["every example and joke", "main ideas and key relationships over minor details", "only dates", "the teacher's clothing"],
        1,
      ),
      "main ideas and key relationships over minor details",
      ["Prioritising main ideas keeps notes useful."],
    ),
    q1(
      "eng11b-nt-21",
      "advanced",
      "A student presents for 20 minutes but covers only one point per slide, reads everything aloud and finishes with 'That's all.' Suggest two improvements.",
      text([
        "reduce text on slides and speak from notes; end with a summary, key message and questions",
        "fewer words on slides and a proper conclusion with questions",
      ]),
      "Simplify slides and end with a summary plus questions",
      ["Slides should support speech; conclusions must summarise and invite questions."],
    ),
    q1(
      "eng11b-nt-22",
      "advanced",
      "During a fast lecture, how can you tell a main idea from a supporting detail?",
      text([
        "main ideas are introduced by signal phrases and repeated or summarised; details give examples that support them",
        "signal words and repetition mark main ideas",
      ]),
      "Signal phrases and repetition mark main ideas",
      ["Watch for 'the main point', 'therefore', 'in conclusion' and restatement."],
    ),
    bq({
      key: "eng11b-nt-23",
      difficulty: "advanced",
      prompt:
        "Outline a presentation on 'The Effects of Drug Abuse on Kenyan Youth' in four parts, stating what goes in each part.",
      answer: text([
        "introduction (topic and roadmap), body (health, social and economic effects with examples), conclusion (summary and call to action), questions",
        "intro, effects with evidence, conclusion, Q&A",
      ]),
      finalAnswer:
        "Introduction, body covering health/social/economic effects, conclusion with call to action, then questions.",
      steps: [
        ["Introduction: greet, define drug abuse and preview the effects you will cover.", "Set context and roadmap.", "B1"],
        ["Body: cover two or more effect categories — health, family, education, economy — each with an example or statistic.", "Body points need evidence.", "M1"],
        ["Conclusion and questions: summarise, urge prevention, invite questions.", "Close properly and engage audience.", "A1"],
      ],
      notes: ["Accept any coherent four-part outline with evidence in the body."],
    }),
    q1(
      "eng11b-nt-24",
      "advanced",
      "Which is the best use of a chart in a presentation?",
      mcq(
        [
          "to replace all speaking",
          "to display a trend or comparison visually while you explain what it means",
          "to show every data point collected",
          "to fill time at the end"],
        1,
      ),
      "to display a trend or comparison visually while you explain what it means",
      ["Charts simplify data; the speaker interprets them."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 3: Literary Analysis                                      */
/* ------------------------------------------------------------------ */

const poetryAnalysis = makeConcept({
  slug: "e11b-poetry-analysis",
  title: "Analysing poetry",
  summary:
    "Analyse poems through structure, rhyme, imagery, tone, mood, metre and allusion, linking each feature to its effect.",
  lesson: {
    objectives: [
      "Identify stanzas, rhyme schemes, refrains and free verse",
      "Analyse imagery, tone, mood, metre and allusion",
      "Explain how a poem's structure and language create meaning",
      "Write evaluative comments on a poem",
    ],
    explanation: [
      "Poetry is condensed language organised into lines and stanzas — the poem's equivalent of paragraphs. The rhyme scheme is the pattern of end rhymes written as letters (ABAB means lines 1 and 3 rhyme, 2 and 4 rhyme). A refrain is a line or phrase repeated for emphasis. Free verse has no regular rhyme or metre, relying instead on rhythm and imagery.",
      "Imagery creates word pictures through the senses — 'the smell of rain on dry dust' appeals to smell. Tone is the poet's attitude (admiring, bitter, hopeful); mood is the feeling the poem creates in the reader. Metre is the rhythmic pattern of stressed and unstressed syllables, while alliteration repeats initial consonant sounds for music.",
      "An allusion is an indirect reference to another poem, story, history or Bible text — it adds depth for readers who catch it. When analysing, always link feature to effect: do not just say 'the poet uses imagery'; explain what the image suggests and how it shapes tone or theme.",
    ],
    keyFacts: [
      {
        title: "Stanza",
        statement: "A grouped set of lines, like a paragraph in a poem.",
      },
      {
        title: "Rhyme scheme",
        statement: "The pattern of end rhymes, written as letters such as ABAB.",
      },
      {
        title: "Tone vs mood",
        statement:
          "Tone is the poet's attitude; mood is the feeling created in the reader.",
      },
      {
        title: "Allusion",
        statement:
          "An indirect reference to another text, event or figure that adds depth.",
      },
    ],
    workedExample: {
      problem:
        "Analyse: 'The old man sat beneath the mango tree, / his hands folded like maps of a life long travelled.'",
      steps: [
        "Metaphor: hands compared to maps — suggests experience and journeys.",
        "Imagery of the mango tree creates a peaceful, nostalgic scene.",
        "Tone is warm and respectful towards age.",
      ],
      answer:
        "The metaphor and imagery create a warm, nostalgic tone honouring a life of experience.",
    },
    commonMistakes: [
      "Naming devices without explaining their effect on meaning or tone",
      "Confusing tone (poet's attitude) with mood (reader's feeling)",
      "Ignoring structure — line breaks and stanzas carry meaning",
      "Paraphrasing the poem instead of analysing it",
    ],
    realLifeLink:
      "KCSE English Paper 1 tests poetry analysis every year — candidates must comment on imagery, tone, structure and theme.",
    diagrams: [poetryTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Poetry features",
      statement:
        "Stanza, rhyme scheme, refrain, imagery, tone, mood, metre and allusion are the tools of poetic analysis.",
    },
    {
      kind: "principle",
      title: "Feature to effect",
      statement:
        "Always explain how a poetic feature creates meaning, mood or tone.",
    },
  ],
  questions: [
    q1(
      "eng11b-py-01",
      "foundation",
      "A stanza in a poem is:",
      mcq(
        ["a type of rhyme", "a grouped set of lines like a paragraph", "the title", "a foot of metre"],
        1,
      ),
      "a grouped set of lines like a paragraph",
      ["Stanzas organise a poem's lines into units."],
    ),
    q1(
      "eng11b-py-02",
      "foundation",
      "A rhyme scheme labelled ABAB means:",
      mcq(
        ["all lines rhyme", "lines 1 and 3 rhyme, and lines 2 and 4 rhyme", "the poem has no rhyme", "A comes before B alphabetically"],
        1,
      ),
      "lines 1 and 3 rhyme, and lines 2 and 4 rhyme",
      ["Each letter marks a rhyme sound; matching letters rhyme."],
    ),
    q1(
      "eng11b-py-03",
      "foundation",
      "A refrain is:",
      mcq(
        ["a sudden loud sound", "a line or phrase repeated at intervals", "the first line only", "a type of poem"],
        1,
      ),
      "a line or phrase repeated at intervals",
      ["Refrains repeat for emphasis, like a chorus."],
    ),
    q1(
      "eng11b-py-04",
      "foundation",
      "Imagery in poetry is:",
      mcq(
        ["a picture in a frame", "word pictures that appeal to the senses", "a type of poem", "the poet's name"],
        1,
      ),
      "word pictures that appeal to the senses",
      ["Imagery engages sight, sound, smell, taste or touch."],
    ),
    q1(
      "eng11b-py-05",
      "foundation",
      "The tone of a poem is:",
      mcq(
        ["the feeling it creates in the reader", "the poet's attitude towards the subject", "its rhyme scheme", "its length"],
        1,
      ),
      "the poet's attitude towards the subject",
      ["Tone reflects the poet's stance — admiring, bitter, hopeful."],
    ),
    q1(
      "eng11b-py-06",
      "foundation",
      "The mood of a poem is:",
      mcq(
        ["the poet's job", "the atmosphere or feeling created in the reader", "the number of stanzas", "a type of metre"],
        1,
      ),
      "the atmosphere or feeling created in the reader",
      ["Mood is what the reader feels — gloomy, joyful, tense."],
    ),
    q1(
      "eng11b-py-07",
      "foundation",
      "Metre in poetry refers to:",
      mcq(
        ["the poem's theme", "the rhythmic pattern of stressed and unstressed syllables", "the poet's biography", "a figure of speech"],
        1,
      ),
      "the rhythmic pattern of stressed and unstressed syllables",
      ["Metre gives poetry its beat, like a drum pattern."],
    ),
    q1(
      "eng11b-py-08",
      "foundation",
      "Free verse is poetry that:",
      mcq(
        ["always rhymes", "has no regular rhyme or metre", "is written in stanzas of four", "must be sung"],
        1,
      ),
      "has no regular rhyme or metre",
      ["Free verse relies on rhythm and imagery instead of formal patterns."],
    ),
    q1(
      "eng11b-py-09",
      "foundation",
      "When analysing a poem, saying 'the poet uses a metaphor' is incomplete because you must also:",
      mcq(
        ["count the syllables", "explain the effect it creates", "translate it to Kiswahili", "name the poet"],
        1,
      ),
      "explain the effect it creates",
      ["Analysis requires linking device to effect and meaning."],
    ),
    q1(
      "eng11b-py-10",
      "foundation",
      "The traditional haiku form consists of how many syllables?",
      mcq(["5-7-5", "10-10-10", "7-7-7", "3-3-3"], 0),
      "5-7-5",
      ["Haiku has three lines of five, seven and five syllables."],
    ),
    q1(
      "eng11b-py-11",
      "standard",
      "Study the line: 'The wind sang through the casuarina trees.' Which poetic feature is used and what does it suggest?",
      text([
        "personification; the wind is given a human action, suggesting life and movement in nature",
        "personification of the wind, making nature seem alive",
      ]),
      "Personification — the wind seems alive",
      ["'Sang' gives the wind a human action, animating the scene."],
    ),
    q1(
      "eng11b-py-12",
      "standard",
      "In 'And the rain fell soft on the tin roof', the poet mainly uses:",
      mcq(
        ["alliteration", "imagery of sound and touch", "a list", "hyperbole"],
        1,
      ),
      "imagery of sound and touch",
      ["'Fell soft on the tin roof' evokes sound and texture."],
    ),
    q1(
      "eng11b-py-13",
      "standard",
      "A poem praises a grandmother's sacrifices and ends 'May her gentle hands rest easy.' The tone is most likely:",
      mcq(
        ["bitter", "admiring and affectionate", "angry", "sarcastic"],
        1,
      ),
      "admiring and affectionate",
      ["Praise and 'gentle hands' show warm admiration."],
    ),
    q1(
      "eng11b-py-14",
      "standard",
      "A poem describes 'shadows lengthening, doors barred, and a cold wind' at night. The mood is:",
      mcq(
        ["joyful", "gloomy or ominous", "comic", "nostalgic"],
        1,
      ),
      "gloomy or ominous",
      ["Dark, cold imagery creates a gloomy, uneasy mood."],
    ),
    q1(
      "eng11b-py-15",
      "standard",
      "Explain the meaning of the metaphor 'Life is a journey' in a poem.",
      text([
        "it suggests life has stages, directions and destinations, like a road travelled over time",
        "life compared to a journey — stages and experiences",
      ]),
      "Life is compared to a journey with stages and destinations",
      ["The metaphor frames life as movement through experiences."],
    ),
    q1(
      "eng11b-py-16",
      "standard",
      "A poet writes short, abrupt lines that end suddenly. This structure mainly creates:",
      mcq(
        ["a calm mood", "tension or urgency", "more rhyme", "a longer poem"],
        1,
      ),
      "tension or urgency",
      ["Short clipped lines quicken pace and heighten emotion."],
    ),
    q1(
      "eng11b-py-17",
      "standard",
      "An allusion in poetry is:",
      mcq(
        ["a type of rhyme", "an indirect reference to another text, event or figure", "the poem's title", "a spelling error"],
        1,
      ),
      "an indirect reference to another text, event or figure",
      ["Allusions borrow meaning from shared knowledge."],
    ),
    q1(
      "eng11b-py-18",
      "standard",
      "In 'The old bicycle groaned up the hill', 'groaned' is:",
      mcq(
        ["a simile", "personification and onomatopoeia", "a metaphor only", "alliteration"],
        1,
      ),
      "personification and onomatopoeia",
      ["'Groaned' gives the bicycle a human sound and action."],
    ),
    q1(
      "eng11b-py-19",
      "standard",
      "A poem's first stanza describes dawn hope; the last describes dusk despair. This shift mainly suggests:",
      mcq(
        ["the poet changed the subject", "a decline or loss of hope through the poem", "the poem has no theme", "the weather improved"],
        1,
      ),
      "a decline or loss of hope through the poem",
      ["Contrasting imagery across stanzas traces an emotional arc."],
    ),
    q1(
      "eng11b-py-20",
      "standard",
      "Write one line of poetry that uses imagery of smell.",
      text([
        "the smell of rain on dry dust", "mango blossoms sweetened the air", "the smell of roasting maize drifted past"],
      ),
      "Any line appealing to the sense of smell",
      ["Smell imagery names scents or odours directly or through memory."],
    ),
    q1(
      "eng11b-py-21",
      "advanced",
      "A poem is divided into three stanzas: celebration, doubt, resolution. Explain how this structure supports its theme.",
      text([
        "the three-part structure mirrors an emotional journey — joy, questioning, then acceptance — making the theme of growth clear",
        "structure mirrors the emotional journey of the theme",
      ]),
      "The structure mirrors the poem's emotional journey",
      ["Stanza arrangement often enacts the poem's theme."],
    ),
    q1(
      "eng11b-py-22",
      "advanced",
      "A critic claims a poem about drought is 'hopeful throughout.' If the imagery is 'cracked earth, dead cattle, empty granaries', evaluate the claim.",
      text([
        "the claim is weak — the imagery is bleak and hopeless; 'hopeful' is unsupported unless later stanzas contradict it",
        "unsupported; the imagery suggests despair, not hope",
      ]),
      "The claim is unsupported — the imagery suggests despair",
      ["Tone must be judged from consistent evidence across the poem."],
    ),
    bq({
      key: "eng11b-py-23",
      difficulty: "advanced",
      prompt:
        "Analyse this stanza: 'The market buzzed like a hive of voices, / mangoes glowing gold in the sun.' Identify two poetic features and explain one effect.",
      answer: text([
        "simile (like a hive) and imagery/metaphor (mangoes glowing gold); effect: creates a vivid, lively market scene",
        "simile and imagery; vivid lively scene",
      ]),
      finalAnswer:
        "Simile ('like a hive of voices') and imagery ('mangoes glowing gold') create a vivid, lively market scene.",
      steps: [
        ["'Like a hive of voices' is a simile comparing noise to a busy hive.", "Identify the comparison device.", "M1"],
        ["'Mangoes glowing gold' is imagery appealing to sight.", "Identify the sensory image.", "B1"],
        ["Both create a vivid, energetic market atmosphere — link the feature to effect.", "Explain the effect on the reader.", "A1"],
      ],
      notes: ["Accept personification or metaphor for 'glowing' as valid."],
    }),
    q1(
      "eng11b-py-24",
      "advanced",
      "Which question is evaluative rather than literal or inferential?",
      mcq(
        [
          "How many stanzas does the poem have?",
          "What does the word 'weary' mean here?",
          "Is the poet's portrayal of city life convincing and why?",
          "Who is the speaker in the poem?",
        ],
        2,
      ),
      "Is the poet's portrayal of city life convincing and why?",
      ["Evaluative questions judge quality and require justification."],
    ),
  ],
});

const dramaAnalysis = makeConcept({
  slug: "e11b-drama-analysis",
  title: "Analysing drama",
  summary:
    "Analyse plays through acts, scenes, stage directions, dialogue, conflict, characterisation and dramatic techniques such as soliloquy, aside and irony.",
  lesson: {
    objectives: [
      "Identify the structural units of a play: act, scene, stage direction, dialogue",
      "Explain how conflict drives the plot",
      "Analyse characterisation through dialogue and action",
      "Recognise soliloquy, aside, monologue and dramatic irony",
      "Link a play's setting and techniques to its themes",
    ],
    explanation: [
      "Drama is literature written to be performed. A play is divided into acts (major divisions) and scenes (subdivisions within an act). Stage directions — instructions like 'Enter Kamau, limping' or 'Exit, left' — tell actors how to move and speak; dialogue is the spoken words of the characters. The playwright is the author of the play.",
      "Conflict is the struggle that drives the plot — man against man, man against society, man against self, or man against nature. Character is revealed through dialogue, actions and reactions; a tragic flaw (hamartia) is the character weakness that brings about the hero's downfall in tragedy.",
      "A soliloquy is a character speaking thoughts aloud while alone; an aside is a remark heard by the audience but not by all characters; a monologue is a long speech to other characters or the audience. Dramatic irony occurs when the audience knows something the characters do not — it creates tension and humour.",
    ],
    keyFacts: [
      {
        title: "Act and scene",
        statement: "Act = major division; scene = subdivision within an act.",
      },
      {
        title: "Stage direction",
        statement: "Instructions for actors on movement, tone and action.",
      },
      {
        title: "Conflict types",
        statement: "Man vs man, society, self, nature, fate.",
      },
      {
        title: "Dramatic irony",
        statement: "The audience knows what the characters do not.",
      },
    ],
    workedExample: {
      problem:
        "Analyse: Stage direction 'Wanjiru turns away, wiping her eyes.' followed by 'I am fine,' she says.",
      steps: [
        "The stage direction shows Wanjiru is upset (wiping eyes).",
        "Her words 'I am fine' contradict her actions.",
        "This gap reveals she is hiding sorrow — characterisation through action vs words.",
      ],
      answer:
        "The contradiction shows Wanjiru hides her sadness, revealing her character.",
    },
    commonMistakes: [
      "Reading stage directions as dialogue — they are instructions, not speech",
      "Ignoring dramatic irony — the audience's extra knowledge is central to meaning",
      "Confusing soliloquy (alone) with monologue (addressing others/audience)",
      "Summarising the plot instead of analysing how the playwright creates effects",
    ],
    realLifeLink:
      "Kenyan plays and school drama festivals — from traditional storytelling to contemporary theatre — use these same conventions.",
    diagrams: [dramaTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Drama terms",
      statement:
        "Act, scene, stage direction, dialogue, soliloquy, aside, monologue and dramatic irony are the tools of play analysis.",
    },
    {
      kind: "principle",
      title: "Conflict drives plot",
      statement: "Identify the central struggle to understand a play's movement.",
    },
  ],
  questions: [
    q1(
      "eng11b-dr-01",
      "foundation",
      "Drama is best defined as:",
      mcq(
        ["a poem read aloud", "literature written to be performed on stage", "a type of essay", "a biography"],
        1,
      ),
      "literature written to be performed on stage",
      ["Drama exists for performance."],
    ),
    q1(
      "eng11b-dr-02",
      "foundation",
      "An act in a play is:",
      mcq(
        ["a single line", "a major division of the play", "a stage prop", "the audience's applause"],
        1,
      ),
      "a major division of the play",
      ["Acts are the play's largest structural units."],
    ),
    q1(
      "eng11b-dr-03",
      "foundation",
      "A scene is:",
      mcq(
        ["a subdivision within an act", "the whole play", "a type of costume", "the play's title"],
        0,
      ),
      "a subdivision within an act",
      ["Scenes break acts into smaller units, often by time or place."],
    ),
    q1(
      "eng11b-dr-04",
      "foundation",
      "Stage directions are:",
      mcq(
        ["the plot summary", "instructions for actors on movement, tone and action", "the audience's lines", "a type of rhyme"],
        1,
      ),
      "instructions for actors on movement, tone and action",
      ["They appear in brackets or italics and guide performance."],
    ),
    q1(
      "eng11b-dr-05",
      "foundation",
      "Dialogue in a play refers to:",
      mcq(
        ["the author's biography", "the spoken words of the characters", "the lighting plan", "the programme notes"],
        1,
      ),
      "the spoken words of the characters",
      ["Dialogue is what characters say to each other."],
    ),
    q1(
      "eng11b-dr-06",
      "foundation",
      "A soliloquy is when a character:",
      mcq(
        ["sings a song", "speaks thoughts aloud while alone on stage", "talks to the audience only", "whispers to another actor"],
        1,
      ),
      "speaks thoughts aloud while alone on stage",
      ["Soliloquies reveal inner thoughts directly to the audience."],
    ),
    q1(
      "eng11b-dr-07",
      "foundation",
      "An aside is a remark:",
      mcq(
        ["heard by everyone equally", "heard by the audience but not by all characters", "written in the programme", "said in a loud shout"],
        1,
      ),
      "heard by the audience but not by all characters",
      ["Asides create dramatic irony by giving the audience extra information."],
    ),
    q1(
      "eng11b-dr-08",
      "foundation",
      "A tragedy typically ends with:",
      mcq(
        ["a wedding", "sorrow, downfall or death", "a joke", "a happy party"],
        1,
      ),
      "sorrow, downfall or death",
      ["Tragedy ends in catastrophe; comedy ends happily."],
    ),
    q1(
      "eng11b-dr-09",
      "foundation",
      "The protagonist in a play is:",
      mcq(
        ["the villain", "the main character", "the playwright", "the stagehand"],
        1,
      ),
      "the main character",
      ["The protagonist drives the central action."],
    ),
    q1(
      "eng11b-dr-10",
      "foundation",
      "The playwright is:",
      mcq(
        ["the lead actor", "the author of the play", "the director always", "the ticket seller"],
        1,
      ),
      "the author of the play",
      ["The playwright writes the dialogue, characters and stage directions."],
    ),
    q1(
      "eng11b-dr-11",
      "standard",
      "What is the function of a stage direction such as 'Enter Wanjiru, limping' in a play?",
      text([
        "it tells actors how to move and reveals character state (injury or weakness) to the audience",
        "it gives performance instructions and hints at character condition",
      ]),
      "It guides performance and hints at the character's condition",
      ["Stage directions shape how the play is performed and understood."],
    ),
    q1(
      "eng11b-dr-12",
      "standard",
      "Which is an example of 'man against society' conflict in a play?",
      mcq(
        ["a hero fighting a storm", "a youth resisting corrupt village elders", "a man arguing with his mirror", "two brothers fighting over land"],
        1,
      ),
      "a youth resisting corrupt village elders",
      ["Conflict with social institutions or community = man vs society."],
    ),
    q1(
      "eng11b-dr-13",
      "standard",
      "A character says 'I never loved you,' while clutching the letter she wrote. How is character revealed here?",
      text([
        "through the contradiction between words and action — the letter suggests hidden love she denies",
        "words contradict actions, revealing her true feelings",
      ]),
      "Words contradict actions, revealing hidden feelings",
      ["Playwrights reveal character through gaps between speech and behaviour."],
    ),
    q1(
      "eng11b-dr-14",
      "standard",
      "A play explores how corruption destroys a community. The theme is best stated as:",
      mcq(
        ["the weather in the village", "the destructive effects of corruption on society", "how to build a school", "a love story"],
        1,
      ),
      "the destructive effects of corruption on society",
      ["Theme is the central idea explored through the play's events."],
    ),
    q1(
      "eng11b-dr-15",
      "standard",
      "In a play script, which of these is dialogue?",
      mcq(
        ["(Lights dim.)", "'We must leave now,' she said.", "Act One, Scene Two", "The End"],
        1,
      ),
      "'We must leave now,' she said.",
      ["Dialogue is spoken text; the others are stage directions, headings or endings."],
    ),
    q1(
      "eng11b-dr-16",
      "standard",
      "A tragic flaw (hamartia) is:",
      mcq(
        ["a stage prop that breaks", "the character weakness that causes the hero's downfall", "the author's mistake", "a type of costume"],
        1,
      ),
      "the character weakness that causes the hero's downfall",
      ["Hamartia drives tragedy — e.g. excessive pride or ambition."],
    ),
    q1(
      "eng11b-dr-17",
      "standard",
      "Dramatic irony occurs when:",
      mcq(
        ["the audience is confused", "the audience knows something the characters do not", "the actors forget lines", "the play has no ending"],
        1,
      ),
      "the audience knows something the characters do not",
      ["This gap creates tension or humour as events unfold."],
    ),
    q1(
      "eng11b-dr-18",
      "standard",
      "A playwright creates suspense mainly by:",
      mcq(
        ["telling the audience everything at once", "withholding information and using cliff-hangers between scenes", "removing all conflict", "making speeches very long"],
        1,
      ),
      "withholding information and using cliff-hangers",
      ["Suspense depends on what is hidden from characters or delayed for the audience."],
    ),
    q1(
      "eng11b-dr-19",
      "standard",
      "How does a monologue differ from a soliloquy?",
      text([
        "a monologue is a long speech to other characters or the audience; a soliloquy is spoken alone revealing private thoughts",
        "monologue addresses others; soliloquy is alone",
      ]),
      "Monologue addresses others; soliloquy is alone",
      ["Both are single-speaker speeches but differ in audience."],
    ),
    q1(
      "eng11b-dr-20",
      "standard",
      "Rapid-fire short exchanges between two characters in a play mainly create:",
      mcq(
        ["a slow, sleepy mood", "pace, tension or comedy", "more stage directions", "a longer act"],
        1,
      ),
      "pace, tension or comedy",
      ["Quick dialogue speeds the scene and heightens emotion."],
    ),
    q1(
      "eng11b-dr-21",
      "advanced",
      "A play is set entirely in a crumbling, darkened office. Explain how the setting might reflect the play's theme.",
      text([
        "the decaying office mirrors institutional decay or moral decline — setting externalises the theme",
        "setting mirrors theme: decay reflects decline",
      ]),
      "The setting mirrors the theme of decay or decline",
      ["Writers use setting symbolically to reinforce themes."],
    ),
    q1(
      "eng11b-dr-22",
      "advanced",
      "In a performance, an actor delivers a character's angry lines in a calm whisper. Evaluate this interpretive choice.",
      text([
        "it can be effective — suppressed anger may reveal inner conflict; it is valid if it serves the character and production's vision",
        "valid if it reveals character depth; depends on interpretation",
      ]),
      "It can be valid if it reveals character depth",
      ["Interpretation is judged by how well it serves character and theme."],
    ),
    bq({
      key: "eng11b-dr-23",
      difficulty: "advanced",
      prompt:
        "Analyse this extract: Stage direction: 'Otieno grips the letter.' Otieno: 'I never asked for this.' (Aside) 'But I hoped.' Identify the technique and explain its effect.",
      answer: text([
        "aside and stage direction; the audience learns Otieno secretly hoped, creating dramatic irony and sympathy",
        "aside reveals hidden hope; dramatic irony",
      ]),
      finalAnswer:
        "The aside reveals Otieno's hidden hope, creating dramatic irony and sympathy.",
      steps: [
        ["'(Aside) But I hoped' is an aside — heard by the audience only.", "Identify the dramatic technique.", "M1"],
        ["The stage direction 'grips the letter' adds emotional tension.", "Note the stage direction's contribution.", "B1"],
        ["The audience now knows more than other characters — dramatic irony creates sympathy.", "Explain the effect on the audience.", "A1"],
      ],
      notes: ["Accept dramatic irony or character revelation as the effect."],
    }),
    q1(
      "eng11b-dr-24",
      "advanced",
      "Which is the best evaluative question about a play?",
      mcq(
        [
          "How many acts does it have?",
          "Who wrote the play?",
          "How effectively does the playwright use conflict to develop the protagonist's downfall?",
          "What time is the performance?",
        ],
        2,
      ),
      "How effectively does the playwright use conflict to develop the protagonist's downfall?",
      ["Evaluative questions judge craft and require justification."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                               */
/* ------------------------------------------------------------------ */

export const english11ExpandB: StrandSeed = {
  slug: "advanced-english-skills",
  title: "Advanced English Skills",
  subStrands: [
    {
      slug: "advanced-grammar",
      title: "Advanced Grammar",
      description:
        "Master voices, conditionals, reported speech and sentence and clause types.",
      concepts: [voicesAndConditionals, reportedSpeechAndClauses],
    },
    {
      slug: "listening-and-speaking",
      title: "Listening and Speaking",
      description:
        "Develop debating, discussion, note-taking and presentation skills.",
      concepts: [debateAndDiscussion, noteTakingAndPresentations],
    },
    {
      slug: "literary-analysis",
      title: "Literary Analysis",
      description:
        "Analyse poetry and drama through structure, technique and theme.",
      concepts: [poetryAnalysis, dramaAnalysis],
    },
  ],
};
