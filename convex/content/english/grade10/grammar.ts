import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  flow,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 10 English, strand: Grammar in Use.
 * Sub-strands: verbs; clauses; sentence structure. */

type Difficulty = QuestionSeed["difficulty"];

/** Multiple-choice question: 1 mark, or 2 marks (method + answer) when advanced. */
const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps:
      difficulty === "advanced"
        ? [
            s("Apply the rule to each option", reason, "M1"),
            s(
              options[correct],
              "This is the only option that fits the rule.",
              "A1",
            ),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted spelling or variant. */
const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const voiceTable = (missing: boolean) =>
  table(
    ["Tense", "Active voice", "Passive voice"],
    [
      [
        "Simple present",
        "The farmers grow maize.",
        "Maize is grown by the farmers.",
      ],
      [
        "Simple past",
        "The committee approved the plan.",
        "The plan was approved by the committee.",
      ],
      [
        "Present perfect",
        "The school has built a library.",
        "A library has been built by the school.",
      ],
      [
        "Present continuous",
        "They are repairing the road.",
        "The road is being repaired.",
      ],
      [
        "Simple future",
        "The governor will open the bridge.",
        missing ? "?" : "The bridge will be opened by the governor.",
      ],
      [
        "With a modal",
        "You must submit the forms.",
        "The forms must be submitted.",
      ],
    ],
    "Active and passive voice",
  );

const voiceFlow = flow(
  "Changing active voice to passive voice",
  [
    [
      "Find the three parts",
      "Identify the subject, the verb and the object. In 'Wanjiku wrote the letter', Wanjiku is the subject and the letter is the object.",
      "search",
    ],
    [
      "Move the object to the front",
      "The object of the active sentence becomes the subject of the passive sentence: 'The letter ...'.",
      "hand",
    ],
    [
      "Use be plus the past participle",
      "Keep the same tense of 'be' as the original verb, then add the past participle: 'was written'.",
      "cog",
    ],
    [
      "Add the agent if it matters",
      "Put the doer after 'by' only when it is important: 'by Wanjiku'. Leave it out if it is unknown or obvious.",
      "people",
    ],
  ],
  { caption: "Follow these steps to change any active sentence." },
);

const verbalsTable = (missing: boolean) =>
  table(
    ["Form", "Example", "Job in the sentence"],
    [
      [
        "Gerund (verb + -ing)",
        "Swimming is good exercise.",
        "Works as a noun: subject, object or after a preposition",
      ],
      [
        "Infinitive (to + verb)",
        "She wants to become a doctor.",
        "Works as a noun, or shows purpose: 'He ran to catch the bus'",
      ],
      [
        "Present participle (verb + -ing)",
        "The girl reading under the tree is my cousin.",
        missing ? "?" : "Works as an adjective, or begins a participial phrase",
      ],
      [
        "Past participle (verb + -ed or irregular)",
        "The broken window was repaired.",
        "Works as an adjective, or forms perfect and passive verbs",
      ],
    ],
    "Gerunds, infinitives and participles",
  );

const verbPatternTable = (missing: boolean) =>
  table(
    ["Verb pattern", "Verbs", "Example"],
    [
      [
        "Verb + gerund",
        "enjoy, avoid, finish, mind, suggest, admit, practise",
        "Otieno enjoys reading novels.",
      ],
      [
        "Verb + infinitive",
        "want, decide, hope, promise, refuse, manage, learn",
        "Faith decided to join the debating club.",
      ],
      [
        "Stop + gerund",
        "stop",
        missing ? "?" : "He stopped smoking. (He gave up the habit.)",
      ],
      [
        "Stop + infinitive",
        "stop",
        "He stopped to buy bread. (He paused in order to buy bread.)",
      ],
    ],
    "Verbs and the forms that follow them",
  );

const conditionalTable = (missing: boolean) =>
  table(
    ["Type", "If-clause", "Main clause", "Meaning"],
    [
      [
        "Zero",
        "If + simple present",
        "simple present",
        "General truths: If you heat ice, it melts.",
      ],
      [
        "First",
        "If + simple present",
        "will + base verb",
        "Real, possible future: If it rains, we will stay home.",
      ],
      [
        "Second",
        "If + simple past",
        missing ? "?" : "would + base verb",
        "Unreal or unlikely now: If I had a car, I would drive to Nyeri.",
      ],
      [
        "Third",
        "If + past perfect",
        "would have + past participle",
        "Impossible past: If she had left early, she would have caught the bus.",
      ],
    ],
    "The four types of conditional sentence",
  );

const conditionalNet = net(
  "Which conditional is it?",
  [
    ["start", "Read the if-sentence", 0.5, 0, "search"],
    ["d1", "Is it a general truth or a rule?", 0.5, 0.2, "search", "decision"],
    ["zero", "Zero conditional", 0.1, 0.2, "check", "result"],
    [
      "d2",
      "Is it a real possibility in the future?",
      0.5,
      0.45,
      "timer",
      "decision",
    ],
    ["first", "First conditional", 0.1, 0.45, "check", "result"],
    ["d3", "Is it unreal or unlikely now?", 0.5, 0.7, "bulb", "decision"],
    ["second", "Second conditional", 0.1, 0.7, "check", "result"],
    ["third", "Third conditional", 0.9, 0.95, "check", "result"],
  ],
  [
    ["start", "d1"],
    ["d1", "zero", "Yes"],
    ["d1", "d2", "No"],
    ["d2", "first", "Yes"],
    ["d2", "d3", "No"],
    ["d3", "second", "Yes"],
    ["d3", "third", "No"],
  ],
  [
    [
      "Read the if-sentence",
      "Find the if-clause and notice the tense of its verb.",
      "search",
    ],
    [
      "General truth?",
      "Present tense in both clauses means a fact or rule: zero conditional.",
      "check",
    ],
    [
      "Real future?",
      "If + present with will in the main clause: first conditional.",
      "timer",
    ],
    [
      "Unreal now or impossible past?",
      "If + past with would is second conditional. If + past perfect with would have is third conditional.",
      "bulb",
    ],
  ],
  { aspect: 0.8, caption: "A decision chart for the four conditionals." },
);

const backshiftTable = (missing: boolean) =>
  table(
    ["Direct speech", "Reported speech"],
    [
      ["Simple present: 'I am tired.'", "Simple past: She said she was tired."],
      [
        "Present continuous: 'I am reading.'",
        "Past continuous: He said he was reading.",
      ],
      [
        "Present perfect: 'I have finished.'",
        "Past perfect: She said she had finished.",
      ],
      [
        "Simple past: 'I bought a book.'",
        "Past perfect: He said he had bought a book.",
      ],
      [
        "will: 'I will come.'",
        missing ? "?" : "would: She said she would come.",
      ],
      ["can: 'I can swim.'", "could: He said he could swim."],
      [
        "today / tomorrow / yesterday",
        "that day / the next day / the day before",
      ],
      ["here / this / now", "there / that / then"],
    ],
    "How tenses and time words change",
  );

const reportedFlow = flow(
  "Changing direct speech to reported speech",
  [
    [
      "Remove the quotation marks",
      "Join the words with 'that' for statements, 'if' or 'whether' for yes/no questions, or 'to' for commands.",
      "cross",
    ],
    [
      "Shift the tense back",
      "Present becomes past, past becomes past perfect, will becomes would, can becomes could.",
      "timer",
    ],
    [
      "Change the pronouns",
      "Make the pronouns fit the person reporting: 'my' may become 'her' or 'his'.",
      "people",
    ],
    [
      "Change time and place words",
      "Tomorrow becomes the next day; here becomes there; this becomes that.",
      "search",
    ],
  ],
  { caption: "Four changes to remember." },
);

const clauseTable = (missing: boolean) =>
  table(
    ["Clause", "Job", "Introduced by", "Example"],
    [
      [
        "Noun clause",
        "Does the work of a noun (subject, object, complement)",
        missing ? "?" : "that, what, whether, if, who, how",
        "I know that she is honest.",
      ],
      [
        "Adjective clause",
        "Describes a noun or pronoun",
        "who, whom, whose, which, that",
        "The girl who won the race is my cousin.",
      ],
      [
        "Adverbial clause",
        "Tells time, reason, place, condition, concession or purpose",
        "when, because, where, if, although, so that",
        "We stayed in because it was raining.",
      ],
    ],
    "Three kinds of subordinate clause",
  );

const clauseFlow = flow(
  "Identifying a subordinate clause",
  [
    [
      "Find the main clause",
      "The main clause can stand alone as a sentence.",
      "search",
    ],
    [
      "Find the part that cannot stand alone",
      "That group of words with its own subject and verb is the subordinate clause.",
      "scale",
    ],
    [
      "Ask what it does",
      "Does it name something (noun), describe a noun (adjective) or tell when, why or how (adverbial)?",
      "bulb",
    ],
    [
      "Name the clause",
      "Use the job to give the name: noun, adjective or adverbial clause.",
      "check",
    ],
  ],
  { caption: "A routine for naming clauses." },
);

const concordTable = (missing: boolean) =>
  table(
    ["Situation", "Rule", "Example"],
    [
      [
        "The number of / A number of",
        "The number takes a singular verb; a number takes a plural verb",
        "The number of candidates is rising. A number of pupils are absent.",
      ],
      [
        "Together with, as well as",
        "The verb agrees with the first subject",
        "The principal, together with the teachers, is attending.",
      ],
      [
        "Neither...nor, either...or",
        "The verb agrees with the nearer subject",
        "Neither the coach nor the players were ready.",
      ],
      [
        "Semicolon",
        missing ? "?" : "Joins two closely related independent clauses",
        "The rains came late; the harvest was poor.",
      ],
      [
        "Comma after an introductory clause",
        "Put a comma after a subordinate clause that opens the sentence",
        "Although it was late, the meeting continued.",
      ],
      [
        "Non-restrictive clause",
        "Put commas around extra information",
        "My brother, who lives in Kisumu, is a pilot.",
      ],
    ],
    "Concord and punctuation rules",
  );

/* ------------------------------------------------------------------ */
/* 1. Active and passive voice                                        */
/* ------------------------------------------------------------------ */

const activePassive = makeConcept({
  slug: "e10-active-passive",
  title: "Active and passive voice",
  summary:
    "Change sentences between active and passive voice in all common tenses and decide when the passive is the better choice.",
  lesson: {
    objectives: [
      "Form the passive voice with the correct tense of be and the past participle",
      "Change active sentences to passive sentences and back again",
      "Choose the passive voice when the doer is unknown, unimportant or best left out",
    ],
    explanation: [
      "In the active voice the subject does the action: 'The committee approved the plan.' In the passive voice the subject receives the action: 'The plan was approved by the committee.' The passive is formed with a form of the verb be followed by the past participle. The tense of be shows the tense of the sentence: is grown, was grown, has been grown, will be grown.",
      "Only verbs that take an object (transitive verbs) can be made passive. To change a sentence, move the object to the front as the new subject, put the verb in the matching passive form, and add the original subject after 'by' if it is worth mentioning. 'Wanjiku wrote the letter' becomes 'The letter was written by Wanjiku.' Verbs such as arrive, sleep and fall have no object, so they have no passive.",
      "We choose the passive for good reasons. We use it when the doer is unknown ('The headteacher's bicycle has been stolen'), when it is obvious ('The thief was arrested'), or when the action matters more than the person ('The results will be announced on Friday'). Formal reports, science experiments and news writing often use it. In KCSE composition, too much passive voice can make writing dull and distant, so use it with purpose.",
      "Be careful with continuous tenses and modals. 'They are repairing the road' becomes 'The road is being repaired.' 'You must submit the forms' becomes 'The forms must be submitted.' With two objects, either can become the subject: 'The teacher gave Achieng a prize' can become 'Achieng was given a prize' or 'A prize was given to Achieng.'",
    ],
    keyFacts: [
      {
        title: "Formula",
        statement: "Passive = a form of be + past participle.",
      },
      {
        title: "Object to subject",
        statement:
          "The object of the active sentence becomes the subject of the passive sentence.",
      },
      {
        title: "Agent",
        statement:
          "The doer is introduced by 'by' and can be left out when it is unknown or unimportant.",
      },
      {
        title: "Tense stays the same",
        statement:
          "The passive keeps the tense of the active verb: was written, has been written, will be written.",
      },
    ],
    workedExample: {
      problem:
        "Change to the passive voice: The county government has built a new market.",
      diagram: voiceFlow,
      steps: [
        "Subject: the county government. Verb: has built (present perfect). Object: a new market.",
        "Move the object to the front: 'A new market ...'.",
        "Present perfect passive is has been + past participle: 'has been built'.",
        "Add the agent: 'by the county government'.",
      ],
      answer: "A new market has been built by the county government.",
    },
    commonMistakes: [
      "Changing the tense when forming the passive, for example writing 'is built' for 'has built'",
      "Using the base verb or past tense instead of the past participle, for example 'was wrote'",
      "Trying to make verbs without objects passive, for example 'The accident was happened'",
    ],
    realLifeLink:
      "News reports, school notices and science write-ups use the passive all the time: 'The suspect was arrested', 'Candidates are reminded', 'The solution was heated'.",
    diagrams: [voiceTable(false), voiceFlow],
  },
  principles: [
    {
      kind: "convention",
      title: "Passive voice",
      statement:
        "The passive is formed with be plus the past participle, in the same tense as the active verb.",
    },
    {
      kind: "principle",
      title: "Transitive verbs",
      statement: "Only verbs that take an object can be made passive.",
    },
  ],
  questions: [
    mc(
      "eng10-voice-1",
      "foundation",
      "Which sentence is in the passive voice?",
      [
        "The boys kicked the ball.",
        "The window was broken by the ball.",
        "Achieng is singing a song.",
        "We will visit Mombasa.",
      ],
      1,
      "'Was broken' is was + past participle, and the subject receives the action.",
    ),
    mc(
      "eng10-voice-2",
      "foundation",
      "Choose the passive form of: Wanjiku wrote the letter.",
      [
        "The letter was written by Wanjiku.",
        "The letter is written by Wanjiku.",
        "The letter was wrote by Wanjiku.",
        "Wanjiku was written by the letter.",
      ],
      0,
      "The tense is simple past, so we use was + the past participle 'written'.",
    ),
    mc(
      "eng10-voice-3",
      "standard",
      "Use the table. What is the missing passive form of 'The governor will open the bridge'?",
      [
        "The bridge will be opened by the governor.",
        "The bridge is opened by the governor.",
        "The bridge will open by the governor.",
        "The bridge would opened by the governor.",
      ],
      0,
      "Future passive is will be + past participle.",
      voiceTable(true),
    ),
    mc(
      "eng10-voice-4",
      "standard",
      "Which highlighted verb phrases in the notice are in the passive voice?",
      [
        "has approved and will inform",
        "was prepared and will be informed",
        "has approved only",
        "was prepared and has approved",
      ],
      1,
      "'Was prepared' and 'will be informed' use be + past participle. 'Has approved' and 'will inform' are active.",
      passage(
        "notice",
        [
          "NOTICE TO PARENTS",
          "The school board [has approved] the new timetable. The timetable [was prepared] by Mr Otieno, the deputy principal.",
          "Parents [will be informed] by letter, and the headteacher [will inform] the class teachers on Monday.",
        ],
        { title: "New term timetable" },
      ),
    ),
    tx(
      "eng10-voice-5",
      "standard",
      "Change to the passive voice: They are repairing the road.",
      [
        "The road is being repaired.",
        "The road is being repaired by them.",
        "The road is being repaired",
      ],
      "The road is being repaired.",
      "Present continuous passive is is/are + being + past participle.",
    ),
    mc(
      "eng10-voice-6",
      "advanced",
      "Someone has stolen the headteacher's bicycle. Which is the best passive version?",
      [
        "The headteacher's bicycle is stolen by someone.",
        "The headteacher's bicycle has been stolen.",
        "The headteacher's bicycle was stolen by someone.",
        "The headteacher's bicycle has stolen.",
      ],
      1,
      "The tense is present perfect, so we need has been stolen, and 'by someone' adds nothing.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Gerunds, infinitives and participles                            */
/* ------------------------------------------------------------------ */

const verbals = makeConcept({
  slug: "e10-gerunds-infinitives",
  title: "Gerunds, infinitives and participles",
  summary:
    "Use verb forms that act as nouns and adjectives, and choose the correct form after common verbs.",
  lesson: {
    objectives: [
      "Tell gerunds, infinitives and participles apart",
      "Choose a gerund or an infinitive after common verbs",
      "Avoid dangling participles in your writing",
    ],
    explanation: [
      "Some verb forms do not act as verbs in a sentence. A gerund is the -ing form used as a noun: 'Swimming is good exercise' and 'Otieno enjoys reading novels.' An infinitive is to plus the base verb: 'Faith wants to become a doctor.' It can also show purpose: 'She ran to catch the bus.' Both can be the subject or the object of a sentence.",
      "A participle works as an adjective. The present participle ends in -ing: 'The girl reading under the tree is my cousin.' The past participle ends in -ed or is irregular: 'The broken window was repaired.' A participial phrase can open a sentence: 'Hearing the bell, the pupils rushed out.' It must refer clearly to the subject that follows it.",
      "Some verbs are followed by a gerund: enjoy, avoid, finish, mind, suggest, admit and practise ('She suggested going to the museum'). Others are followed by an infinitive: want, decide, hope, promise, refuse, manage and learn ('He refused to apologise'). A few verbs change meaning: 'He stopped smoking' means he gave up the habit, but 'He stopped to buy bread' means he paused in order to buy it.",
      "A dangling participle happens when the participial phrase does not match the subject. 'Walking to school, a snake crossed the path' says the snake was walking to school. Write 'Walking to school, Achieng saw a snake.' Always ask, 'Who or what is doing the -ing action?' and make that the subject of the main clause.",
    ],
    keyFacts: [
      {
        title: "Gerund",
        statement: "Verb + -ing used as a noun: Reading widens the mind.",
      },
      {
        title: "Infinitive",
        statement:
          "to + base verb, as a noun or to show purpose: I want to learn.",
      },
      {
        title: "Participle",
        statement: "Works as an adjective: a crying baby, a broken cup.",
      },
      {
        title: "Dangling participle",
        statement: "The phrase must match the subject that follows it.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct form: Wanjiru avoided ___ the question. (answer / to answer)",
      diagram: verbPatternTable(false),
      steps: [
        "'Avoid' belongs to the group of verbs followed by a gerund.",
        "The gerund of 'answer' is 'answering'.",
      ],
      answer: "Wanjiru avoided answering the question.",
    },
    commonMistakes: [
      "Using an infinitive after verbs that need a gerund, for example 'She enjoys to read'",
      "Using a gerund after verbs that need an infinitive, for example 'He decided going'",
      "Writing dangling participles, such as 'Running down the road, the bus was missed'",
    ],
    realLifeLink:
      "Application letters, speeches and essays use these forms constantly: 'I look forward to hearing from you' and 'Having completed Form Two, I wish to apply'.",
    diagrams: [
      verbalsTable(false),
      verbPatternTable(false),
      sentenceSim(
        ["Hearing", "the", "bell,", "the", "pupils", "rushed", "out."],
        {
          hint: "A participial phrase comes first, then the subject it describes.",
        },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Gerund",
      statement: "A gerund is the -ing form of a verb used as a noun.",
    },
    {
      kind: "principle",
      title: "Participial phrase",
      statement:
        "A participial phrase must refer clearly to the subject of the main clause.",
    },
  ],
  questions: [
    mc(
      "eng10-verbal-1",
      "foundation",
      "Choose the correct form: She enjoys ___ football.",
      ["to play", "playing", "play", "played"],
      1,
      "'Enjoy' is followed by a gerund.",
    ),
    mc(
      "eng10-verbal-2",
      "foundation",
      "Choose the correct form: He decided ___ the competition.",
      ["entering", "entered", "to enter", "enter"],
      2,
      "'Decide' is followed by an infinitive.",
    ),
    mc(
      "eng10-verbal-3",
      "standard",
      "Use the table. What is the missing meaning for the present participle?",
      [
        "Works as an adjective, or begins a participial phrase",
        "Works only as the main verb",
        "Always shows purpose",
        "Works as a conjunction",
      ],
      0,
      "A present participle describes a noun, as in 'the girl reading under the tree'.",
      verbalsTable(true),
    ),
    mc(
      "eng10-verbal-4",
      "standard",
      "Use the table. What is the missing explanation: 'He stopped smoking.'?",
      [
        "He gave up the habit.",
        "He paused in order to smoke.",
        "He started to smoke.",
        "He smoked more slowly.",
      ],
      0,
      "Stop + gerund means the action ended; stop + infinitive means he paused for a purpose.",
      verbPatternTable(true),
    ),
    tx(
      "eng10-verbal-5",
      "standard",
      "Write the correct form of the verb: Mwangi suggested ___ (go) to the museum.",
      ["going", "Going"],
      "going",
      "'Suggest' is followed by a gerund.",
    ),
    mc(
      "eng10-verbal-6",
      "advanced",
      "Which sentence has NO dangling participle?",
      [
        "Walking to school, a snake crossed the path.",
        "Walking to school, Achieng saw a snake.",
        "Walking to school, the rain began suddenly.",
        "Walking to school, the bell had already rung.",
      ],
      1,
      "Achieng is the one walking, so the phrase matches the subject.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Conditional sentences                                           */
/* ------------------------------------------------------------------ */

const conditionals = makeConcept({
  slug: "e10-conditionals",
  title: "Conditional sentences",
  summary:
    "Form and use the zero, first, second and third conditionals, and use unless correctly.",
  lesson: {
    objectives: [
      "Form the zero, first, second and third conditionals",
      "Match each type to its meaning: truth, real possibility, unreal present or impossible past",
      "Use unless and other conditional words correctly",
    ],
    explanation: [
      "A conditional sentence has an if-clause that states a condition and a main clause that states the result. The zero conditional states general truths: 'If you heat ice, it melts.' Both clauses use the simple present. The first conditional deals with real possibilities in the future: 'If it rains, we will stay home.' It uses if + simple present, then will + base verb.",
      "The second conditional talks about situations that are unreal or unlikely now: 'If I had a car, I would drive to Nyeri.' It uses if + simple past, then would + base verb. With the verb be, formal English prefers were for all persons: 'If I were you, I would apologise.' Notice that the past tense here does not talk about past time. It shows that the situation is imaginary.",
      "The third conditional looks back at the past and imagines something different from what really happened: 'If Otieno had studied harder, he would have passed.' It uses if + past perfect, then would have + past participle. It often expresses regret or criticism, so it is common in essays about missed opportunities.",
      "'Unless' means 'if not': 'Unless you revise, you will fail' means 'If you do not revise, you will fail.' Never use a negative verb after unless. We can also use provided that, as long as and supposing instead of if. When the if-clause comes first, put a comma after it. Use the decision chart to choose the right type.",
    ],
    keyFacts: [
      {
        title: "Zero",
        statement: "If + simple present, simple present: facts and rules.",
      },
      {
        title: "First",
        statement: "If + simple present, will + base verb: real future.",
      },
      {
        title: "Second",
        statement:
          "If + simple past, would + base verb: unreal or unlikely now.",
      },
      {
        title: "Third",
        statement:
          "If + past perfect, would have + past participle: impossible past.",
      },
    ],
    workedExample: {
      problem:
        "Complete the sentence: If the rains had come on time, farmers ___ (enjoy) a better harvest.",
      diagram: conditionalNet,
      steps: [
        "The if-clause is 'had come', the past perfect, so this is a third conditional about the past.",
        "The main clause needs would have + past participle.",
        "The past participle of 'enjoy' is 'enjoyed'.",
      ],
      answer:
        "If the rains had come on time, farmers would have enjoyed a better harvest.",
    },
    commonMistakes: [
      "Using will in the if-clause: 'If it will rain, we will stay'",
      "Mixing the patterns, for example 'If I would have known, I would have come'",
      "Using a negative after unless: 'Unless you do not revise'",
    ],
    realLifeLink:
      "Debates, career guidance and everyday advice use conditionals: 'If you work hard, you will succeed' and 'If I were the principal, I would build a bigger library'.",
    diagrams: [conditionalTable(false), conditionalNet],
  },
  principles: [
    {
      kind: "convention",
      title: "Conditional patterns",
      statement:
        "Each conditional type pairs a fixed if-clause tense with a fixed main-clause pattern.",
    },
    {
      kind: "definition",
      title: "Unless",
      statement: "Unless means if not and is followed by an affirmative verb.",
    },
  ],
  questions: [
    mc(
      "eng10-cond-1",
      "foundation",
      "Choose the correct verb: If you heat water to 100 degrees Celsius, it ___.",
      ["would boil", "boils", "will have boiled", "boiled"],
      1,
      "This is a general truth, so both clauses use the simple present.",
    ),
    mc(
      "eng10-cond-2",
      "foundation",
      "Choose the correct verb: If it rains tomorrow, we ___ the trip.",
      ["would cancel", "cancelled", "will cancel", "would have cancelled"],
      2,
      "A real future possibility uses will in the main clause.",
    ),
    mc(
      "eng10-cond-3",
      "standard",
      "Use the table. What is the main-clause pattern of the second conditional?",
      [
        "would + base verb",
        "will + base verb",
        "would have + past participle",
        "simple present",
      ],
      0,
      "The second conditional is if + simple past, would + base verb.",
      conditionalTable(true),
    ),
    mc(
      "eng10-cond-4",
      "standard",
      "Use the chart. Which type is: If I won the lottery, I would build a school.?",
      [
        "Zero conditional",
        "First conditional",
        "Second conditional",
        "Third conditional",
      ],
      2,
      "It is unlikely and imaginary now, with if + past and would + base verb.",
      conditionalNet,
    ),
    tx(
      "eng10-cond-5",
      "standard",
      "Write the correct verb form: If I ___ (be) you, I would apologise.",
      ["were", "Were", "was", "Was"],
      "were",
      "Formal second conditionals use were for all persons.",
    ),
    mc(
      "eng10-cond-6",
      "advanced",
      "Which sentence correctly expresses regret about a past event?",
      [
        "If Otieno studied harder, he would pass.",
        "If Otieno had studied harder, he would have passed.",
        "If Otieno would have studied harder, he had passed.",
        "If Otieno studies harder, he would have passed.",
      ],
      1,
      "The third conditional uses if + past perfect and would have + past participle.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Direct and reported speech                                      */
/* ------------------------------------------------------------------ */

const reported = makeConcept({
  slug: "e10-reported-speech",
  title: "Direct and reported speech",
  summary:
    "Turn statements, questions and commands from direct to reported speech with the correct tense, pronoun and time changes.",
  lesson: {
    objectives: [
      "Report statements, questions and commands",
      "Shift tenses back and change pronouns and time words",
      "Choose suitable reporting verbs such as told, asked, warned and promised",
    ],
    explanation: [
      "Direct speech repeats the exact words of a speaker inside quotation marks: Achieng said, \"I am tired.\" Reported speech, or indirect speech, tells what was said without quoting: Achieng said that she was tired. In reported speech we remove the quotation marks, usually do not use a comma before 'that', and make changes to tense, pronouns and time words.",
      "When the reporting verb is in the past, the tense moves one step back. Simple present becomes simple past, present continuous becomes past continuous, present perfect and simple past become past perfect, will becomes would and can becomes could. Time and place words change as well: today becomes that day, tomorrow becomes the next day, yesterday becomes the day before, here becomes there and this becomes that. If the statement is still true, the tense may stay as it is: 'He said that the Earth moves round the Sun.'",
      "Questions are reported with the word order of a statement and no question mark. Wh-questions keep their question word: \"Where do you live?\" becomes 'He asked me where I lived.' Yes/no questions use if or whether: \"Are you ready?\" becomes 'She asked whether I was ready.' Commands use an infinitive: \"Close the door,\" becomes 'The teacher told us to close the door.' A negative command uses not to: 'He told them not to run.'",
      "Good writers use a range of reporting verbs to show meaning: she warned, he promised, they admitted, I suggested, she complained. These verbs save words and show the speaker's attitude. Use them in reports, narratives and summaries to avoid the repeated word 'said'.",
    ],
    keyFacts: [
      {
        title: "Backshift",
        statement:
          "Present becomes past, past becomes past perfect, will becomes would, can becomes could.",
      },
      {
        title: "Questions",
        statement:
          "Use statement word order and no question mark: He asked where I lived.",
      },
      {
        title: "Commands",
        statement: "Use told or ordered + object + to + verb.",
      },
      {
        title: "Time words",
        statement:
          "Tomorrow becomes the next day; yesterday becomes the day before.",
      },
    ],
    workedExample: {
      problem: 'Report: Wanjiru said, "I bought these shoes yesterday."',
      diagram: reportedFlow,
      steps: [
        "Remove the quotation marks and join with 'that': Wanjiru said that ...",
        "Pronoun: 'I' becomes 'she'.",
        "Tense: simple past 'bought' becomes past perfect 'had bought'.",
        "Words: 'these' becomes 'those'; 'yesterday' becomes 'the day before'.",
      ],
      answer: "Wanjiru said that she had bought those shoes the day before.",
    },
    commonMistakes: [
      "Keeping the question order: 'He asked where did I live'",
      "Forgetting to change time words, for example leaving 'tomorrow' unchanged",
      "Keeping the question mark at the end of a reported question",
    ],
    realLifeLink:
      "Newspaper reports, police statements, summaries of meetings and KCSE letters all report what people said instead of quoting them.",
    diagrams: [backshiftTable(false), reportedFlow],
  },
  principles: [
    {
      kind: "convention",
      title: "Backshift",
      statement:
        "After a past reporting verb, the tense of the original words usually moves one step into the past.",
    },
    {
      kind: "convention",
      title: "Reported questions",
      statement:
        "Reported questions use statement word order and end with a full stop.",
    },
  ],
  questions: [
    mc(
      "eng10-rep-1",
      "foundation",
      'Report: "I am tired," said Achieng.',
      [
        "Achieng said that she is tired.",
        "Achieng said that she was tired.",
        "Achieng said that I was tired.",
        "Achieng said that she had been tired.",
      ],
      1,
      "The simple present 'am' becomes 'was', and 'I' becomes 'she'.",
    ),
    mc(
      "eng10-rep-2",
      "foundation",
      "In reported speech, 'tomorrow' usually becomes:",
      ["yesterday", "the next day", "today", "the day before"],
      1,
      "Tomorrow changes to the next day or the following day.",
    ),
    mc(
      "eng10-rep-3",
      "standard",
      "Use the table. What is the missing reported form of 'will'?",
      ["would", "will", "shall", "had"],
      0,
      "Will moves back to would in reported speech.",
      backshiftTable(true),
    ),
    mc(
      "eng10-rep-4",
      "standard",
      "Which is the correct report of the highlighted question in the dialogue?",
      [
        "Kamau asked Faith where did she live.",
        "Kamau asked Faith where she lived.",
        "Kamau asked Faith where does she live?",
        "Kamau asked Faith where she lives?",
      ],
      1,
      "A reported question uses statement order, the past tense and no question mark.",
      passage(
        "dialogue",
        [
          "Kamau: [Where do you live,] Faith?",
          "Faith: I live near Nyali, in Mombasa.",
          "Kamau: That is far from the school.",
        ],
        { title: "A new classmate" },
      ),
    ),
    tx(
      "eng10-rep-5",
      "standard",
      'Report the command: "Close the door," the teacher said to us.',
      [
        "The teacher told us to close the door.",
        "The teacher told us to close the door",
        "The teacher ordered us to close the door.",
        "The teacher asked us to close the door.",
      ],
      "The teacher told us to close the door.",
      "A command is reported with told + object + to + base verb.",
    ),
    mc(
      "eng10-rep-6",
      "advanced",
      'Wanjiru said, "I bought these shoes yesterday." Which is the correct report?',
      [
        "Wanjiru said that she bought these shoes yesterday.",
        "Wanjiru said that she had bought those shoes the day before.",
        "Wanjiru said that she has bought those shoes the day before.",
        "Wanjiru said that I had bought those shoes the day before.",
      ],
      1,
      "Pronoun I becomes she, bought becomes had bought, these becomes those and yesterday becomes the day before.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Noun, adjective and adverbial clauses                           */
/* ------------------------------------------------------------------ */

const clauses = makeConcept({
  slug: "e10-subordinate-clauses",
  title: "Noun, adjective and adverbial clauses",
  summary:
    "Identify and use the three kinds of subordinate clause to build rich, varied sentences.",
  lesson: {
    objectives: [
      "Tell a main clause from a subordinate clause",
      "Identify noun, adjective and adverbial clauses and their jobs",
      "Combine simple sentences into complex sentences",
    ],
    explanation: [
      "A clause is a group of words with its own subject and verb. A main clause can stand alone as a sentence. A subordinate clause depends on a main clause and cannot stand alone. A sentence with one main clause and at least one subordinate clause is a complex sentence: 'Because it was raining, we stayed indoors.'",
      "A noun clause does the work of a noun. It can be the subject, object or complement of a verb. It begins with that, what, whether, if, who or how: 'I know that she is honest' and 'What you said surprised me.' An easy test is to replace the clause with 'it' or 'something'. If the sentence still makes sense, the clause is a noun clause.",
      "An adjective clause (also called a relative clause) describes a noun or pronoun. It begins with who, whom, whose, which or that: 'The girl who won the race is my cousin.' It usually follows the noun it describes. Extra, non-essential information is placed between commas: 'Mombasa, which lies on the coast, is a busy port.'",
      "An adverbial clause does the work of an adverb. It tells us when, why, where, how, under what condition or with what contrast. Common words are when, while, because, since, where, if, unless, although, though and so that. 'Although he was ill, Kamau sat the exam' is a clause of concession. 'She saved money so that she could buy a laptop' is a clause of purpose. Use the routine below to name any clause.",
    ],
    keyFacts: [
      {
        title: "Noun clause",
        statement: "Acts as a noun: I know that she is honest.",
      },
      {
        title: "Adjective clause",
        statement: "Describes a noun: the girl who won the race.",
      },
      {
        title: "Adverbial clause",
        statement:
          "Tells time, reason, place, condition, concession or purpose.",
      },
      {
        title: "Complex sentence",
        statement: "One main clause plus one or more subordinate clauses.",
      },
    ],
    workedExample: {
      problem:
        "Name the underlined clause: The man whose bicycle was stolen reported the matter to the police.",
      diagram: clauseFlow,
      steps: [
        "The main clause is 'The man reported the matter to the police'.",
        "'Whose bicycle was stolen' has its own subject and verb but cannot stand alone.",
        "It describes the noun 'man', so it is an adjective (relative) clause.",
      ],
      answer: "Adjective clause (describes 'the man').",
    },
    commonMistakes: [
      "Treating a subordinate clause as a complete sentence: 'Because it was raining.'",
      "Using which for people instead of who",
      "Putting commas around essential information in an adjective clause",
    ],
    realLifeLink:
      "Strong essays, speeches and application letters rely on complex sentences: 'I am writing because I wish to apply for the post that you advertised'.",
    diagrams: [clauseTable(false), clauseFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Subordinate clause",
      statement:
        "A subordinate clause has a subject and a verb but depends on a main clause.",
    },
    {
      kind: "principle",
      title: "Clause by job",
      statement:
        "Clauses are named by the job they do: noun, adjective or adverbial.",
    },
  ],
  questions: [
    mc(
      "eng10-clause-1",
      "foundation",
      "What kind of clause is the underlined part? The boy who won the race is my cousin.",
      ["Noun clause", "Adverbial clause", "Adjective clause", "Main clause"],
      2,
      "It describes the noun 'boy'.",
    ),
    mc(
      "eng10-clause-2",
      "foundation",
      "What kind of clause is: Because it was raining, we stayed inside.?",
      [
        "Adverbial clause of reason",
        "Adjective clause",
        "Noun clause",
        "Adverbial clause of place",
      ],
      0,
      "It tells why we stayed inside.",
    ),
    mc(
      "eng10-clause-3",
      "standard",
      "Use the table. Which connecting words fill the missing box for noun clauses?",
      [
        "that, what, whether, if, who, how",
        "who, whom, whose, which",
        "when, because, where, unless",
        "although, so that, while",
      ],
      0,
      "Noun clauses begin with that, what, whether, if, who or how.",
      clauseTable(true),
    ),
    mc(
      "eng10-clause-4",
      "standard",
      "What is the job of the highlighted clause in the announcement?",
      [
        "An adjective clause describing 'match'",
        "A noun clause that is the object of 'announced'",
        "An adverbial clause of time",
        "A main clause",
      ],
      1,
      "The clause names what was announced, so it works as a noun.",
      passage(
        "notice",
        [
          "Announcement from the games teacher",
          "The chairperson announced [that the match had been postponed] because of the heavy rain.",
          "Teams will be told the new date on Friday.",
        ],
        { title: "Inter-school match" },
      ),
    ),
    tx(
      "eng10-clause-5",
      "standard",
      "Write the correct relative pronoun: The man ___ bicycle was stolen reported the matter to the police.",
      ["whose", "Whose"],
      "whose",
      "'Whose' shows possession: the man's bicycle.",
    ),
    mc(
      "eng10-clause-6",
      "advanced",
      "Which sentence contains a noun clause, an adjective clause and an adverbial clause?",
      [
        "The farmer planted maize and beans.",
        "Mama said that the maize which we planted would ripen when the rains came.",
        "When the bell rang, the pupils ran out.",
        "The girl who sang well won a prize.",
      ],
      1,
      "'That ... would ripen' is a noun clause, 'which we planted' is an adjective clause and 'when the rains came' is an adverbial clause.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Concord and punctuation                                         */
/* ------------------------------------------------------------------ */

const concord = makeConcept({
  slug: "e10-concord-punctuation",
  title: "Concord and punctuation in complex sentences",
  summary:
    "Make verbs agree with tricky subjects and punctuate complex sentences with commas, semicolons and colons.",
  lesson: {
    objectives: [
      "Apply concord rules to tricky subjects",
      "Use commas correctly with subordinate clauses",
      "Use semicolons and colons in longer sentences",
    ],
    explanation: [
      "Concord means agreement between a subject and its verb. At Grade 10 the tricky cases matter most. 'The number of' takes a singular verb: 'The number of candidates is rising.' 'A number of' takes a plural verb: 'A number of pupils are absent.' When a subject is followed by 'together with' or 'as well as', the verb agrees with the first subject: 'The principal, together with the teachers, is attending.'",
      "With either...or and neither...nor, the verb agrees with the nearer subject: 'Neither the coach nor the players were ready.' Words such as each, every, everybody and nobody are singular. In a complex sentence, find the subject of the main clause first and ignore the words in between: 'The boy who won the three medals is my cousin.'",
      "Commas make complex sentences easier to read. Put a comma after a subordinate clause that opens the sentence: 'Although it was late, the meeting continued.' Do not use a comma when the subordinate clause comes last: 'The meeting continued although it was late.' Put commas around extra, non-essential information: 'My brother, who lives in Kisumu, is a pilot.' Do not use commas around information that the reader needs to identify the noun: 'The boy who won the race is my cousin.'",
      "A semicolon joins two closely related independent clauses: 'The rains came late; the harvest was poor.' It also separates long items in a list. A colon introduces a list, an explanation or a quotation after a complete clause: 'Bring three things: a pen, a ruler and a calculator.' Never use a comma alone to join two independent clauses; that error is called a comma splice.",
    ],
    keyFacts: [
      {
        title: "The number / A number",
        statement: "The number of ... is; a number of ... are.",
      },
      {
        title: "Together with",
        statement:
          "The verb agrees with the first subject, not the added phrase.",
      },
      {
        title: "Introductory clause",
        statement:
          "Put a comma after a subordinate clause that opens the sentence.",
      },
      {
        title: "Semicolon",
        statement:
          "Joins two related independent clauses; a comma alone cannot.",
      },
    ],
    workedExample: {
      problem:
        "Correct the sentence: The principal, together with the teachers, are attending the workshop.",
      diagram: concordTable(false),
      steps: [
        "Find the subject: 'the principal'. The phrase 'together with the teachers' does not change the number.",
        "The subject is singular, so the verb must be 'is'.",
      ],
      answer:
        "The principal, together with the teachers, is attending the workshop.",
    },
    commonMistakes: [
      "Matching the verb to the nearest noun instead of the real subject",
      "Joining two sentences with only a comma (a comma splice)",
      "Putting commas around information that is essential to identify the noun",
    ],
    realLifeLink:
      "Correct concord and punctuation make letters, reports and exam answers clear, and KCSE markers deduct marks for these errors.",
    diagrams: [
      concordTable(false),
      passage(
        "prose",
        [
          "The rains came late; the harvest was poor.",
          "Although it was late, the meeting continued.",
          "My brother, who lives in Kisumu, is a pilot.",
        ],
        { title: "Three correct models" },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Concord",
      statement:
        "The verb agrees with the true subject of the clause, not with nearby nouns.",
    },
    {
      kind: "convention",
      title: "Punctuation",
      statement:
        "Commas set off introductory clauses and extra information; semicolons join related independent clauses.",
    },
  ],
  questions: [
    mc(
      "eng10-conc-1",
      "foundation",
      "Choose the correct verb: The number of candidates ___ increasing.",
      ["are", "is", "were", "have been"],
      1,
      "'The number of' takes a singular verb.",
    ),
    mc(
      "eng10-conc-2",
      "foundation",
      "Which sentence is punctuated correctly?",
      [
        "Although it was late the meeting continued.",
        "Although it was late, the meeting continued.",
        "Although, it was late the meeting continued.",
        "Although it was late; the meeting continued.",
      ],
      1,
      "A comma follows the introductory subordinate clause.",
    ),
    mc(
      "eng10-conc-3",
      "standard",
      "Use the table. What is the missing rule for the semicolon?",
      [
        "Joins two closely related independent clauses",
        "Introduces a list",
        "Shows a question",
        "Replaces every comma",
      ],
      0,
      "A semicolon joins independent clauses that are closely linked in meaning.",
      concordTable(true),
    ),
    mc(
      "eng10-conc-4",
      "standard",
      "Choose the correct verb: A number of students ___ absent today.",
      ["is", "are", "was", "has been"],
      1,
      "'A number of' takes a plural verb.",
    ),
    tx(
      "eng10-conc-5",
      "standard",
      "Write the correct verb: The principal, together with the teachers, ___ (be) attending the workshop.",
      ["is", "Is"],
      "is",
      "The verb agrees with the first subject, 'the principal'.",
    ),
    mc(
      "eng10-conc-6",
      "advanced",
      "Which sentence has correct concord AND correct punctuation?",
      [
        "My brother, who lives in Kisumu, is a pilot.",
        "My brother who lives in Kisumu, are a pilot.",
        "My brother, who lives in Kisumu are a pilot.",
        "My brother, who live in Kisumu, is a pilot.",
      ],
      0,
      "'Who lives' agrees with 'brother', and commas surround the extra information.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar10: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "verbs",
      title: "Verbs",
      description:
        "Active and passive voice; gerunds, infinitives and participles.",
      concepts: [activePassive, verbals],
    },
    {
      slug: "clauses",
      title: "Clauses",
      description: "Conditional sentences and direct and reported speech.",
      concepts: [conditionals, reported],
    },
    {
      slug: "sentence-structure",
      title: "Sentence structure",
      description:
        "Noun, adjective and adverbial clauses; concord and punctuation in complex sentences.",
      concepts: [clauses, concord],
    },
  ],
};
