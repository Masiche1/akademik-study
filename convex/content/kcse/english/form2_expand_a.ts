import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 English — expansion A.
 * Covers advanced grammar topics NOT in form2.ts: conditionals and wishes,
 * modals in depth, advanced passive voice, non-defining clauses and
 * inversion, phrasal verbs and idioms, word formation, and editing.
 * ~140 questions. Keys: kceng2-a-*. */

/* ------------------------------------------------------------------ */
/* Concept 1: Conditionals and wishes                                   */
/* ------------------------------------------------------------------ */

const conditionalsAndWishes = makeConcept({
  slug: "conditionals-and-wishes",
  title: "Conditionals and wishes",
  summary:
    "Form and use zero, first, second, third and mixed conditionals, plus wishes and 'if only' expressions.",
  lesson: {
    objectives: [
      "Distinguish the four main conditional types and their uses",
      "Use 'unless', 'as long as', 'provided that' and 'supposing' correctly",
      "Express unreal wishes with 'wish', 'if only' and inversion",
    ],
    explanation: [
      "A conditional sentence has two clauses: the if-clause (condition) and the main clause (result). Zero conditional (If + present, present) states general truths: 'If you heat ice, it melts.' First conditional (If + present, will + verb) predicts real future possibilities: 'If it rains, we will stay home.'",
      "Second conditional (If + past, would + verb) imagines unreal present or future situations: 'If I had money, I would buy a bicycle.' Third conditional (If + past perfect, would have + participle) regrets unreal past situations: 'If I had studied, I would have passed.' Mixed conditionals combine time frames, e.g. past condition with present result: 'If I had taken the job (past), I would be rich now (present).'",
      "'Unless' means 'if not': 'Unless you hurry, you will miss the bus.' 'As long as', 'provided that' and 'supposing' introduce conditions too. For wishes use 'wish' or 'if only' with a backshifted verb: 'I wish I were taller' (present unreal), 'I wish I had told him' (past regret). Formal inversion drops 'if': 'Should you need help, call me' = If you should need help; 'Had I known, I would have come' = If I had known.",
    ],
    keyFacts: [
      {
        title: "Conditional patterns",
        statement:
          "Zero: if + present, present. First: if + present, will. Second: if + past, would. Third: if + past perfect, would have + participle.",
      },
      {
        title: "Unless",
        statement:
          "'Unless' = 'if not' — the result is negative when the condition fails.",
      },
      {
        title: "Wishes",
        statement:
          "wish/if only + past for present unreal; + past perfect for past regret; 'were' for all persons.",
      },
      {
        title: "Inversion",
        statement:
          "Should + subject + verb = if...should; Had + subject + participle = if...had; Were + subject = if...were.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite using inversion: 'If I had known about the delay, I would have left earlier.'",
      steps: [
        "Remove 'if' and move the auxiliary 'had' before the subject 'I'.",
        "The result clause 'would have left earlier' stays unchanged.",
      ],
      answer: "Had I known about the delay, I would have left earlier.",
    },
    commonMistakes: [
      "Using 'will' in the if-clause: 'If it will rain' should be 'If it rains'",
      "Using 'was' after 'wish' for all persons — use 'were': 'I wish I were'",
      "Mixing tenses wrongly in third conditional: 'would have went' should be 'would have gone'",
      "Forgetting that 'unless' already means 'if not' — do not add 'not'",
    ],
    realLifeLink:
      "Conditionals appear everywhere: insurance policies ('provided that'), weather forecasts ('if it rains'), and everyday negotiation ('unless you agree, we stop').",
  },
  principles: [
    {
      kind: "convention",
      title: "Conditional pairing",
      statement:
        "Match the if-clause tense to the main-clause tense: present→will, past→would, past perfect→would have.",
    },
    {
      kind: "definition",
      title: "Conditional sentence",
      statement:
        "A sentence expressing a condition and its result — real, unreal or general.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-cond-01",
      "foundation",
      "In 'If you heat water to 100 degrees, it boils', the conditional type is:",
      mcq(["first", "zero", "second", "third"], 1),
      "zero",
      ["Present + present states a general truth — zero conditional."],
    ),
    q1(
      "kceng2-a-cond-02",
      "foundation",
      "Complete: 'If it rains tomorrow, we ___ stay at home.'",
      mcq(["will", "would", "would have", "had"], 0),
      "will",
      [
        "First conditional: if + present, will + verb for a real future possibility.",
      ],
    ),
    q1(
      "kceng2-a-cond-03",
      "foundation",
      "Complete: 'If I ___ a bird, I would fly to the coast.'",
      mcq(["am", "was", "were", "have been"], 2),
      "were",
      [
        "Second conditional uses the past form — 'were' for all persons in formal English.",
      ],
    ),
    q1(
      "kceng2-a-cond-04",
      "foundation",
      "'Unless you pay the fee, you cannot sit the exam.' 'Unless' means:",
      mcq(["until", "if not", "although", "because"], 1),
      "if not",
      [
        "'Unless' introduces the only condition under which the result fails — 'if not'.",
      ],
    ),
    q1(
      "kceng2-a-cond-05",
      "foundation",
      "Which sentence is a third conditional?",
      mcq(
        [
          "If I study hard, I will pass.",
          "If I had studied hard, I would have passed.",
          "If I studied hard, I would pass.",
          "If I study, I pass.",
        ],
        1,
      ),
      "If I had studied hard, I would have passed.",
      [
        "Third conditional: if + past perfect, would have + participle — unreal past.",
      ],
    ),
    q1(
      "kceng2-a-cond-06",
      "foundation",
      "'I wish I ___ taller.' Choose the correct verb form.",
      mcq(["am", "was", "were", "will be"], 2),
      "were",
      [
        "Wishes about the present use the past form; 'were' is used for all persons.",
      ],
    ),
    q1(
      "kceng2-a-cond-07",
      "standard",
      "'If I had saved money last year, I ___ a motorcycle now.'",
      mcq(["would buy", "will buy", "would have bought", "buy"], 0),
      "would buy",
      [
        "Mixed conditional: past condition (had saved) with present result (would buy now).",
      ],
    ),
    q1(
      "kceng2-a-cond-08",
      "standard",
      "'___ you need any assistance, please contact the office.' This is formal inversion for:",
      mcq(
        [
          "if you need",
          "if you should need",
          "when you need",
          "because you need",
        ],
        1,
      ),
      "if you should need",
      [
        "'Should + subject + verb' inverts 'if + subject + should' — 'Should you need' = 'If you should need'.",
      ],
    ),
    q1(
      "kceng2-a-cond-09",
      "standard",
      "'___ I known about the meeting, I would have attended it.' Choose the correct opening.",
      mcq(["If I would have", "Had", "Should", "Were"], 1),
      "Had",
      ["'Had I known' is the inverted form of 'If I had known'."],
    ),
    q1(
      "kceng2-a-cond-10",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "If she will come, we will start.",
          "If she comes, we will start.",
          "If she come, we will start.",
          "If she came, we will start.",
        ],
        1,
      ),
      "If she comes, we will start.",
      [
        "The if-clause takes present tense even for future meaning; 'will' stays in the main clause.",
      ],
    ),
    q1(
      "kceng2-a-cond-11",
      "standard",
      "'I wish I ___ spoken to her before she left.' (past regret)",
      mcq(["speak", "spoke", "had", "have"], 2),
      "had",
      [
        "Regrets about the past use 'wish + past perfect': 'I wish I had spoken'.",
      ],
    ),
    q1(
      "kceng2-a-cond-12",
      "standard",
      "'You may leave early ___ you finish your work.' Choose the best linking word.",
      mcq(["unless", "as long as", "although", "whereas"], 1),
      "as long as",
      [
        "'As long as' means 'on condition that' — permission depends on finishing work.",
      ],
    ),
    q1(
      "kceng2-a-cond-13",
      "standard",
      "Rewrite without 'if': 'If you should need my help, call me.'",
      mcq(
        [
          "Should you need my help, call me.",
          "Had you need my help, call me.",
          "Were you need my help, call me.",
          "Do you need my help, call me.",
        ],
        0,
      ),
      "Should you need my help, call me.",
      ["'Should' moves before the subject and 'if' is dropped."],
    ),
    q1(
      "kceng2-a-cond-14",
      "advanced",
      "'If only I ___ harder, I would have won the scholarship.'",
      mcq(["work", "worked", "had worked", "would work"], 2),
      "had worked",
      [
        "'If only' about a past regret needs past perfect: 'if only I had worked'.",
      ],
    ),
    bq({
      key: "kceng2-a-cond-15",
      difficulty: "standard",
      prompt:
        "Identify the conditional type and explain its meaning: 'If the bus had left on time, we would not have missed the train.'",
      answer: text([
        "third conditional — a past unreal condition and its past unreal result",
        "third conditional; regret about a past event that did not happen",
      ]),
      finalAnswer:
        "Third conditional: an unreal past situation — the bus did leave late, so they missed the train.",
      steps: [
        [
          "'If + past perfect' (had left) pairs with 'would have + participle' (would have missed).",
          "The pattern signals a third conditional.",
          "M1",
        ],
        [
          "It describes an unreal past — the condition did not happen, so the result is imagined.",
          "Explain the function: regret about the past.",
          "A1",
        ],
      ],
    }),
    q1(
      "kceng2-a-cond-16",
      "foundation",
      "Which conditional is used for general truths and scientific facts?",
      mcq(["first", "second", "zero", "third"], 2),
      "zero",
      ["Zero conditional states facts that are always true."],
    ),
    q1(
      "kceng2-a-cond-17",
      "standard",
      "'___ it not rain, we would go for a picnic.' Choose the correct inverted opening.",
      mcq(["Were", "Should", "Had", "If"], 0),
      "Were",
      [
        "'Were it not rain' inverts 'If it were not to rain' — 'were' + subject + not.",
      ],
    ),
    q1(
      "kceng2-a-cond-18",
      "standard",
      "'Provided that you pay on time, the loan ___ approved.'",
      mcq(["is", "will be", "would be", "was"], 1),
      "will be",
      [
        "'Provided that' introduces a real condition → first conditional with 'will be'.",
      ],
    ),
    q1(
      "kceng2-a-cond-19",
      "advanced",
      "What is the difference between 'If I were you, I would apologise' and 'If I am you, I will apologise'?",
      mcq(
        [
          "no difference",
          "the first imagines an unreal situation and gives advice with 'would'; the second is grammatically impossible/unnatural",
          "the second is more polite",
          "the first is past tense",
        ],
        1,
      ),
      "the first imagines an unreal situation and gives advice with 'would'; the second is grammatically impossible/unnatural",
      ["'If I were you' is the fixed second-conditional advice pattern."],
    ),
    bq({
      key: "kceng2-a-cond-20",
      difficulty: "advanced",
      prompt:
        "Rewrite as a mixed conditional expressing a present result of a past condition: 'I did not save money (past), so I cannot buy a bicycle (present).'",
      answer: text([
        "If I had saved money, I could buy a bicycle now.",
        "If I had saved money, I would be able to buy a bicycle now.",
      ]),
      finalAnswer: "If I had saved money, I could buy a bicycle now.",
      steps: [
        [
          "Past condition keeps 'if + past perfect': 'If I had saved money'.",
          "The condition happened in the past.",
          "M1",
        ],
        [
          "Present result uses 'would/could + base verb' + 'now': 'I could buy a bicycle now'.",
          "The result is in the present, so 'would have' is wrong.",
          "A1",
        ],
      ],
      notes: ["Accept 'would be able to buy' for 'could buy'."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: Modals in depth                                           */
/* ------------------------------------------------------------------ */

const modalsInDepth = makeConcept({
  slug: "modals-in-depth",
  title: "Modals in depth",
  summary:
    "Use modal verbs and semi-modals for deduction, obligation, permission and criticism, including modal perfect forms.",
  lesson: {
    objectives: [
      "Distinguish degrees of deduction: must, might, can't",
      "Use semi-modals: have to, ought to, used to, needn't",
      "Form modal perfects (could have, should have, must have) for past meaning",
    ],
    explanation: [
      "Modals express the speaker's judgement. For deduction about the present: 'must' shows strong certainty ('He must be tired — he worked all night'), 'might' or 'may' show possibility ('It might rain'), and 'can't' shows strong impossibility ('He can't be at home — his car is gone').",
      "Semi-modals behave like modals but have their own forms: 'have to' (external obligation, changes with tense: had to), 'ought to' (advice/moral duty), 'used to' (past habit), 'needn't' (absence of necessity), 'dare' and 'be able to'. Unlike true modals they take 'to' and inflect: 'She had to leave', 'They are able to swim'.",
      "Modal perfects (modal + have + past participle) talk about the past: 'should have studied' = regret/criticism for not studying; 'could have won' = past possibility not realised; 'must have left' = confident deduction about the past; 'needn't have worried' = unnecessary past action.",
    ],
    keyFacts: [
      {
        title: "Deduction scale",
        statement:
          "must = certain; might/may = possible; can't = impossible (present deduction).",
      },
      {
        title: "Semi-modals",
        statement:
          "have to, ought to, used to, needn't, be able to — they inflect and take 'to'.",
      },
      {
        title: "Modal perfect",
        statement:
          "modal + have + past participle: should have (regret), could have (missed chance), must have (past deduction).",
      },
      {
        title: "Report speech modals",
        statement:
          "can→could, will→would, may→might, must→had to in reported speech.",
      },
    ],
    workedExample: {
      problem:
        "Choose the best modal: 'The lights are on in his house. He ___ be at home.'",
      steps: [
        "Lights on suggests strong evidence he is home.",
        "Strong certainty is expressed with 'must'.",
      ],
      answer: "must",
    },
    commonMistakes: [
      "Using 'must' for negative deduction — say 'can't' or 'mustn't' (prohibition)",
      "Adding 'to' after a true modal: 'must to go' is wrong",
      "Confusing 'mustn't' (prohibition) with 'don't have to' (no necessity)",
      "Using 'should of' — correct is 'should have'",
    ],
    realLifeLink:
      "Deduction modals power detective work, news speculation ('The minister must have resigned') and everyday guesses about neighbours and weather.",
  },
  principles: [
    {
      kind: "convention",
      title: "Modal + base verb",
      statement:
        "True modals are followed by the bare infinitive with no 'to' and never change form.",
    },
    {
      kind: "principle",
      title: "Modal perfect",
      statement:
        "modal + have + past participle expresses judgement about a past event.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-mod-01",
      "foundation",
      "'You look pale. You ___ see a doctor.' Choose the best modal.",
      mcq(["might", "should", "could", "would"], 1),
      "should",
      ["Advice or recommendation calls for 'should'."],
    ),
    q1(
      "kceng2-a-mod-02",
      "foundation",
      "Which modal shows strong certainty about the present? 'She ___ be the new headteacher — she has the badge.'",
      mcq(["might", "may", "must", "could"], 2),
      "must",
      ["Strong evidence supports 'must' for confident deduction."],
    ),
    q1(
      "kceng2-a-mod-03",
      "foundation",
      "'His room is dark and quiet. He ___ be sleeping.' Choose the best modal.",
      mcq(["can't", "mustn't", "must", "shouldn't"], 2),
      "must",
      [
        "Dark, quiet room is strong evidence he is asleep → 'must' for confident deduction.",
      ],
    ),
    q1(
      "kceng2-a-mod-04",
      "foundation",
      "Which is correct: 'must to go' or 'must go'?",
      mcq(["must to go", "must go", "must going", "must went"], 1),
      "must go",
      ["A true modal is followed by the bare infinitive — no 'to'."],
    ),
    q1(
      "kceng2-a-mod-05",
      "foundation",
      "'___ you swim when you were five?' Choose the correct modal.",
      mcq(["Can", "Could", "Might", "Must"], 1),
      "Could",
      ["'Could' is the past form of 'can' for past ability."],
    ),
    q1(
      "kceng2-a-mod-06",
      "standard",
      "'It's impossible that he is at home — his car is in the garage.' Choose the modal.",
      mcq(["must", "can't", "might", "should"], 1),
      "can't",
      ["Evidence makes home impossible → 'can't' for negative deduction."],
    ),
    q1(
      "kceng2-a-mod-07",
      "standard",
      "Which sentence expresses that an action was unnecessary in the past?",
      mcq(
        [
          "You needn't have waited for me.",
          "You mustn't have waited for me.",
          "You couldn't have waited for me.",
          "You shouldn't wait for me.",
        ],
        0,
      ),
      "You needn't have waited for me.",
      [
        "'Needn't have + participle' = the action happened but was unnecessary.",
      ],
    ),
    q1(
      "kceng2-a-mod-08",
      "standard",
      "'You ___ smoke in the hospital — it is forbidden.'",
      mcq(["mustn't", "needn't", "couldn't", "wouldn't"], 0),
      "mustn't",
      ["'Mustn't' expresses prohibition — smoking is forbidden."],
    ),
    q1(
      "kceng2-a-mod-09",
      "standard",
      "The past tense of 'have to' is:",
      mcq(["must", "had to", "have had to", "should"], 1),
      "had to",
      ["'Have to' inflects like a normal verb: have to / had to."],
    ),
    q1(
      "kceng2-a-mod-10",
      "standard",
      "'She ___ to visit her grandmother every Sunday when she was young.'",
      mcq(["use", "used", "is used", "will use"], 1),
      "used",
      ["'Used to' describes a past habit that no longer happens."],
    ),
    q1(
      "kceng2-a-mod-11",
      "standard",
      "'You ___ have told me earlier — now it is too late.' (criticism for a past action)",
      mcq(["must", "should", "ought", "can"], 1),
      "should",
      [
        "'Should have + participle' criticises a past action that was expected but not done.",
      ],
    ),
    q1(
      "kceng2-a-mod-12",
      "advanced",
      "'The ground is wet. It ___ have rained last night.' Choose the modal showing deduction about the past.",
      mcq(["might", "must", "could", "would"], 1),
      "must",
      [
        "Wet ground is strong evidence → 'must have + participle' = confident past deduction.",
      ],
    ),
    q1(
      "kceng2-a-mod-13",
      "advanced",
      "In reported speech, 'I must finish today' becomes:",
      mcq(
        [
          "he said he must finish today",
          "he said he had to finish that day",
          "he said he has to finish today",
          "he said he would must finish today",
        ],
        1,
      ),
      "he said he had to finish that day",
      ["'Must' → 'had to' in reported speech; 'today' → 'that day'."],
    ),
    q1(
      "kceng2-a-mod-14",
      "advanced",
      "'You ___ worry — everything will be fine.' (absence of necessity)",
      mcq(["must not", "need not", "cannot", "should not"], 1),
      "need not",
      ["'Need not' = it is not necessary; 'must not' = prohibition."],
    ),
    bq({
      key: "kceng2-a-mod-15",
      difficulty: "standard",
      prompt:
        "Rewrite using a modal perfect: 'It was wrong of you not to tell me about the change of plan.'",
      answer: text([
        "You should have told me about the change of plan.",
        "You ought to have told me about the change of plan.",
      ]),
      finalAnswer: "You should have told me about the change of plan.",
      steps: [
        [
          "The criticism targets a past action that was expected but not done.",
          "Use 'should have + past participle'.",
          "M1",
        ],
        [
          "Convert 'not to tell' into the positive verb 'told' with the participle of 'tell'.",
          "Modal perfect = modal + have + past participle.",
          "A1",
        ],
      ],
      notes: ["Accept 'ought to have told' as equivalent."],
    }),
    q1(
      "kceng2-a-mod-16",
      "foundation",
      "'___ I carry that for you?' (polite offer)",
      mcq(["Must", "Can", "Would to", "Should to"], 1),
      "Can",
      [
        "'Can I...?' makes a polite offer; the other options are ungrammatical.",
      ],
    ),
    q1(
      "kceng2-a-mod-17",
      "standard",
      "'Despite his injury, he ___ still finish the race.'",
      mcq(["can", "could", "must", "should"], 1),
      "could",
      ["'Could have' expresses a past ability that was successfully used."],
    ),
    q1(
      "kceng2-a-mod-18",
      "standard",
      "Which is NOT a true modal verb?",
      mcq(["can", "must", "have to", "should"], 2),
      "have to",
      ["'Have to' is a semi-modal — it inflects and takes 'to'."],
    ),
    q1(
      "kceng2-a-mod-19",
      "advanced",
      "'She must be studying now' vs 'She must have studied' — the second expresses:",
      mcq(
        [
          "present continuous",
          "a confident deduction about a completed past action",
          "future intention",
          "past habit",
        ],
        1,
      ),
      "a confident deduction about a completed past action",
      [
        "'Must have + participle' = deduction that something definitely happened in the past.",
      ],
    ),
    bq({
      key: "kceng2-a-mod-20",
      difficulty: "advanced",
      prompt:
        "Rewrite: 'It is possible that John took your book' using a modal of possibility.",
      answer: text([
        "John might have taken your book.",
        "John may have taken your book.",
        "John could have taken your book.",
      ]),
      finalAnswer: "John might/may/could have taken your book.",
      steps: [
        [
          "'It is possible' about a past event → modal of possibility + have + participle.",
          "Use might, may or could.",
          "M1",
        ],
        [
          "The verb 'took' becomes the past participle 'taken'.",
          "Irregular participle: take → took → taken.",
          "A1",
        ],
      ],
      notes: ["Accept 'might have', 'may have' or 'could have'."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 3: Advanced passive voice                                    */
/* ------------------------------------------------------------------ */

const advancedPassive = makeConcept({
  slug: "advanced-passive-voice",
  title: "Advanced passive voice",
  summary:
    "Form passives with modals, perfect tenses, reporting verbs, infinitives and 'get', and know when each is preferred.",
  lesson: {
    objectives: [
      "Form passives across all tenses including modals and perfects",
      "Use passive with reporting verbs, infinitives and 'get'",
      "Choose active or passive according to emphasis and agent importance",
    ],
    explanation: [
      "The passive is built from a form of 'be' (or 'get') plus the past participle, keeping the same tense as the active: present 'is written', past 'was written', future 'will be written', present perfect 'has been written', past perfect 'had been written'. With modals: 'must be finished', 'should have been done'.",
      "Reporting verbs allow two passives: 'People say he is rich' → 'It is said that he is rich' or 'He is said to be rich' (infinitive passive). 'Get' passives ('She got promoted') suggest the subject's own involvement or a less formal tone. In passive infinitives the 'to' stays: 'He wants to be invited', 'The letter must be posted today.'",
      "Choose passive when the doer is unknown, unimportant or obvious, or when the receiver matters more: 'My car was stolen last night' (unknown thief). Choose active when the doer is important: 'The police arrested the suspect'. Avoid changing the meaning or the tense when converting.",
    ],
    keyFacts: [
      {
        title: "Passive formula",
        statement:
          "object → subject + be (tense) + past participle (+ by + agent).",
      },
      {
        title: "Modal passives",
        statement:
          "modal + be + participle: 'must be done'; modal perfect: 'should have been done'.",
      },
      {
        title: "Reporting passives",
        statement:
          "It is said/reported/believed that...; He is said/reported to...",
      },
      {
        title: "Get passive",
        statement:
          "'Get + participle' is informal and often implies the subject's role.",
      },
    ],
    workedExample: {
      problem:
        "Change to passive: 'The committee will announce the results tomorrow.'",
      steps: [
        "Object 'the results' becomes the subject.",
        "'will announce' → 'will be announced' (future passive).",
      ],
      answer: "The results will be announced (by the committee) tomorrow.",
    },
    commonMistakes: [
      "Keeping the wrong tense: 'was written' for 'will write'",
      "Forgetting the past participle: 'was write' should be 'was written'",
      "Adding 'by' + agent when the agent is unknown or irrelevant",
      "Using passive when the doer is essential to the meaning",
    ],
    realLifeLink:
      "News, scientific writing and official notices prefer the passive: 'The results will be published next week' — the focus is the event, not the researcher.",
  },
  principles: [
    {
      kind: "convention",
      title: "Passive structure",
      statement:
        "Passive = new subject (old object) + be + past participle, preserving the original tense.",
    },
    {
      kind: "principle",
      title: "Agent relevance",
      statement:
        "Include 'by + agent' only when the doer is known and important to the meaning.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-pass-01",
      "foundation",
      "Change to passive: 'The teacher explains the lesson.'",
      mcq(
        [
          "The lesson is explained by the teacher.",
          "The lesson was explained by the teacher.",
          "The lesson explains the teacher.",
          "The lesson is explain by the teacher.",
        ],
        0,
      ),
      "The lesson is explained by the teacher.",
      ["Present simple active → present simple passive 'is explained'."],
    ),
    q1(
      "kceng2-a-pass-02",
      "foundation",
      "Change to passive: 'They have completed the project.'",
      mcq(
        [
          "The project has been completed.",
          "The project was completed.",
          "The project is completed.",
          "The project has completed.",
        ],
        0,
      ),
      "The project has been completed.",
      ["Present perfect passive = has/have been + past participle."],
    ),
    q1(
      "kceng2-a-pass-03",
      "foundation",
      "Change to passive: 'The chef is cooking dinner.'",
      mcq(
        [
          "Dinner is cooked by the chef.",
          "Dinner was cooked by the chef.",
          "Dinner is being cooked by the chef.",
          "Dinner has been cooked by the chef.",
        ],
        2,
      ),
      "Dinner is being cooked by the chef.",
      ["Present continuous passive = is/are being + participle."],
    ),
    q1(
      "kceng2-a-pass-04",
      "foundation",
      "In passive voice, the subject:",
      mcq(
        [
          "performs the action",
          "receives the action",
          "disappears",
          "becomes plural",
        ],
        1,
      ),
      "receives the action",
      ["Passive voice makes the receiver of the action the subject."],
    ),
    q1(
      "kceng2-a-pass-05",
      "standard",
      "Change to passive with a modal: 'You must finish the report today.'",
      mcq(
        [
          "The report must finished today.",
          "The report must be finished today.",
          "The report must have finished today.",
          "The report should be finished today.",
        ],
        1,
      ),
      "The report must be finished today.",
      ["Modal passive = modal + be + past participle."],
    ),
    q1(
      "kceng2-a-pass-06",
      "standard",
      "Change to passive: 'People say that the minister has resigned.'",
      mcq(
        [
          "The minister is said that he has resigned.",
          "It is said that the minister has resigned.",
          "The minister says that he has resigned.",
          "It said the minister has resigned.",
        ],
        1,
      ),
      "It is said that the minister has resigned.",
      ["Impersonal passive with reporting verbs: 'It is said that...'"],
    ),
    q1(
      "kceng2-a-pass-07",
      "standard",
      "Change to passive using an infinitive: 'People believe he is innocent.'",
      mcq(
        [
          "He is believed that he is innocent.",
          "He is believed to be innocent.",
          "He believes to be innocent.",
          "It is believed he to be innocent.",
        ],
        1,
      ),
      "He is believed to be innocent.",
      ["Subject + is + past participle + to-infinitive: 'is believed to be'."],
    ),
    q1(
      "kceng2-a-pass-08",
      "standard",
      "'The new bridge ___ last year.' Choose the correct passive verb.",
      mcq(["was built", "is built", "has built", "builds"], 0),
      "was built",
      ["'Last year' → past passive 'was built'."],
    ),
    q1(
      "kceng2-a-pass-09",
      "standard",
      "Change to passive: 'The students must hand in their essays by Friday.'",
      mcq(
        [
          "Essays must hand in by students.",
          "The essays must be handed in by Friday.",
          "The essays must handed in by Friday.",
          "Essays must be hand in by Friday.",
        ],
        1,
      ),
      "The essays must be handed in by Friday.",
      [
        "Modal passive: must be + participle 'handed in' (phrasal verb participle).",
      ],
    ),
    q1(
      "kceng2-a-pass-10",
      "standard",
      "Which sentence uses the 'get' passive correctly?",
      mcq(
        [
          "She got promoted last month.",
          "She got promote last month.",
          "She got promoting last month.",
          "She got to promoted last month.",
        ],
        0,
      ),
      "She got promoted last month.",
      ["'Get + past participle' = informal passive: 'got promoted'."],
    ),
    q1(
      "kceng2-a-pass-11",
      "advanced",
      "Change to passive: 'Someone has stolen my bicycle.' (agent unknown)",
      mcq(
        [
          "My bicycle was stolen.",
          "My bicycle has stolen.",
          "My bicycle is stolen by someone.",
          "Someone was stolen my bicycle.",
        ],
        0,
      ),
      "My bicycle was stolen.",
      [
        "Agent 'someone' is unimportant — omit 'by' and use present perfect passive 'has been stolen'.",
      ],
    ),
    q1(
      "kceng2-a-pass-12",
      "advanced",
      "'The letter should have been posted yesterday' is a passive of:",
      mcq(
        [
          "They posted the letter yesterday.",
          "They should have posted the letter yesterday.",
          "They will post the letter yesterday.",
          "They are posting the letter yesterday.",
        ],
        1,
      ),
      "They should have posted the letter yesterday.",
      [
        "Modal perfect passive 'should have been posted' reverses to 'should have posted'.",
      ],
    ),
    q1(
      "kceng2-a-pass-13",
      "advanced",
      "Why is the passive preferred in: 'The results will be announced on Friday'?",
      mcq(
        [
          "because the announcer is unknown",
          "because the focus is on the results, not who announces them",
          "because it is shorter",
          "because passive is always better",
        ],
        1,
      ),
      "because the focus is on the results, not who announces them",
      [
        "Passive shifts emphasis to the receiver — the results matter, the announcer does not.",
      ],
    ),
    bq({
      key: "kceng2-a-pass-14",
      difficulty: "standard",
      prompt:
        "Rewrite in the passive: 'The headteacher gave the prizes to the winners.'",
      answer: text([
        "The prizes were given to the winners by the headteacher.",
        "The winners were given the prizes by the headteacher.",
        "The prizes were given to the winners.",
      ]),
      finalAnswer: "The prizes were given to the winners by the headteacher.",
      steps: [
        [
          "Choose 'the prizes' as the new subject (direct object).",
          "Either object can become subject; direct object is safer.",
          "M1",
        ],
        [
          "'gave' → 'were given' (past passive); keep 'to the winners' and optionally 'by the headteacher'.",
          "be + past participle; agent optional.",
          "A1",
        ],
      ],
      notes: ["Accept the version with 'the winners' as subject."],
    }),
    q1(
      "kceng2-a-pass-15",
      "foundation",
      "The passive of 'They will build a hospital' is:",
      mcq(
        [
          "A hospital will be built.",
          "A hospital will built.",
          "A hospital is built.",
          "A hospital was built.",
        ],
        0,
      ),
      "A hospital will be built.",
      ["Future passive = will be + past participle."],
    ),
    q1(
      "kceng2-a-pass-16",
      "standard",
      "Which is correct? 'The song ___ by the choir last Sunday.'",
      mcq(["sang", "was sung", "is sung", "has sang"], 1),
      "was sung",
      ["Past passive of 'sing' is 'was sung' (irregular participle)."],
    ),
    q1(
      "kceng2-a-pass-17",
      "standard",
      "'It is believed that the disease is curable' can also be written as:",
      mcq(
        [
          "The disease is believed that it is curable.",
          "The disease is believed to be curable.",
          "The disease believes to be curable.",
          "It believed the disease is curable.",
        ],
        1,
      ),
      "The disease is believed to be curable.",
      ["Subject + is believed + to-infinitive passive."],
    ),
    q1(
      "kceng2-a-pass-18",
      "advanced",
      "'He got his car repaired' is different from 'His car got repaired' because:",
      mcq(
        [
          "they mean the same",
          "the first means he arranged for someone else to repair it; the second means the car was repaired",
          "the second is ungrammatical",
          "the first is formal",
        ],
        1,
      ),
      "the first means he arranged for someone else to repair it; the second means the car was repaired",
      [
        "'Get + object + participle' = causative — someone else did the action for him.",
      ],
    ),
    q1(
      "kceng2-a-pass-19",
      "foundation",
      "The passive of 'She writes letters' is:",
      mcq(
        [
          "Letters are wrote by her.",
          "Letters are written by her.",
          "Letters is written by her.",
          "Letters written by her.",
        ],
        1,
      ),
      "Letters are written by her.",
      ["Present simple passive: plural subject 'letters' → 'are written'."],
    ),
    bq({
      key: "kceng2-a-pass-20",
      difficulty: "advanced",
      prompt:
        "Rewrite in the active voice: 'The old bridge was built by Italian engineers in 1952.'",
      answer: text([
        "Italian engineers built the old bridge in 1952.",
        "Italian engineers built the bridge in 1952.",
      ]),
      finalAnswer: "Italian engineers built the old bridge in 1952.",
      steps: [
        [
          "'By Italian engineers' becomes the active subject.",
          "The agent moves to subject position.",
          "M1",
        ],
        [
          "'was built' → 'built' (past tense); 'the old bridge' becomes the object.",
          "Remove 'be', use the active past tense.",
          "A1",
        ],
      ],
      notes: ["Accept dropping 'old' or keeping it — both fine."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Non-defining clauses and inversion                        */
/* ------------------------------------------------------------------ */

const clausesAndInversion = makeConcept({
  slug: "clauses-and-inversion",
  title: "Non-defining clauses and inversion",
  summary:
    "Use non-defining relative clauses and participle clauses, and form inverted sentences for emphasis and formality.",
  lesson: {
    objectives: [
      "Distinguish defining from non-defining relative clauses",
      "Punctuate non-defining clauses with commas correctly",
      "Form inverted sentences and reduced relative clauses",
    ],
    explanation: [
      "A defining (restrictive) clause identifies WHICH noun: 'The student who cheated was punished' — without it, we do not know which student. It takes no commas. A non-defining (non-restrictive) clause adds extra information about a noun already identified: 'Nairobi, which is the capital, is crowded' — the commas (or dashes/parentheses) are essential; remove the clause and the sentence still makes sense.",
      "Relative pronouns: who/whom for people, which for things, whose for possession, where for places, when for times. In non-defining clauses 'that' is not used and the pronoun cannot be omitted: 'My brother, who lives abroad, called' — not 'My brother, lives abroad'.",
      "Inversion puts the auxiliary or verb before the subject: negative adverbials ('Never have I seen...', 'Not only did she win...'), place expressions ('Here comes the bus', 'Into the room walked the stranger') and conditionals ('Had I known'). Reduced relatives drop the relative pronoun + 'be': 'The girl standing there is my sister' = 'The girl who is standing there'.",
    ],
    keyFacts: [
      {
        title: "Defining vs non-defining",
        statement:
          "Defining = essential, no commas; non-defining = extra info, commas required.",
      },
      {
        title: "Non-defining rules",
        statement:
          "No 'that'; pronoun cannot be omitted; always set off with commas.",
      },
      {
        title: "Inversion triggers",
        statement:
          "Negative adverbials (never, not only, hardly, no sooner), place adverbials, formal conditionals.",
      },
      {
        title: "Reduced relatives",
        statement:
          "who/which + is/are + -ing → just -ing; who/which + was/were + -ed → just -ed.",
      },
    ],
    workedExample: {
      problem:
        "Punctuate: 'My uncle who lives in Mombasa is a teacher.' (The uncle is identified — there is only one relevant uncle, and the clause adds information.)",
      steps: [
        "Decide whether the clause is essential. Here it adds extra information.",
        "Set off the non-defining clause with commas.",
      ],
      answer: "My uncle, who lives in Mombasa, is a teacher.",
    },
    commonMistakes: [
      "Using 'that' in a non-defining clause — use who/which",
      "Omitting the relative pronoun in a non-defining clause",
      "Missing the commas around a non-defining clause",
      "Inverting without the correct auxiliary: 'Never I have seen' is wrong",
    ],
    realLifeLink:
      "Non-defining clauses appear constantly in news ('The president, who visited Kenya last week, ...') and formal writing; inversion signals polished, literary English.",
  },
  principles: [
    {
      kind: "convention",
      title: "Comma rule",
      statement:
        "Non-defining clauses are always enclosed in commas, dashes or brackets.",
    },
    {
      kind: "definition",
      title: "Defining clause",
      statement:
        "A clause essential to identifying the noun it describes — no commas, 'that' allowed.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-cls-01",
      "foundation",
      "Which sentence has a non-defining relative clause?",
      mcq(
        [
          "The man who stole the goat was caught.",
          "My father, who is a doctor, works at the county hospital.",
          "The book that I bought is missing.",
          "Students who cheat fail exams.",
        ],
        1,
      ),
      "My father, who is a doctor, works at the county hospital.",
      ["It is set off by commas and adds extra, non-essential information."],
    ),
    q1(
      "kceng2-a-cls-02",
      "foundation",
      "A defining relative clause:",
      mcq(
        [
          "is set off by commas",
          "is essential to identifying the noun",
          "uses only 'which'",
          "cannot use 'who'",
        ],
        1,
      ),
      "is essential to identifying the noun",
      ["Defining clauses tell us WHICH noun — they cannot be removed."],
    ),
    q1(
      "kceng2-a-cls-03",
      "foundation",
      "Choose the correct pronoun: 'Kilimanjaro, ___ is in Tanzania, is the highest mountain in Africa.'",
      mcq(["who", "which", "whose", "where"], 1),
      "which",
      ["'Which' refers to things (a mountain); 'who' is for people."],
    ),
    q1(
      "kceng2-a-cls-04",
      "foundation",
      "'___ is the relative pronoun for possession?",
      mcq(["who", "which", "whose", "whom"], 2),
      "whose",
      ["'Whose' shows possession: 'the girl whose bag was stolen'."],
    ),
    q1(
      "kceng2-a-cls-05",
      "standard",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          "My sister, who lives in Nakuru, is visiting us.",
          "My sister who lives in Nakuru, is visiting us.",
          "My sister, who lives in Nakuru is visiting us.",
          "My sister who, lives in Nakuru, is visiting us.",
        ],
        0,
      ),
      "My sister, who lives in Nakuru, is visiting us.",
      ["A non-defining clause needs a comma before AND after it."],
    ),
    q1(
      "kceng2-a-cls-06",
      "standard",
      "Why is 'that' not used in: 'My teacher, ___ teaches English, is strict'?",
      mcq(
        [
          "that is too informal",
          "non-defining clauses do not take 'that'",
          "that is only for questions",
          "it should be 'which' because of commas",
        ],
        1,
      ),
      "non-defining clauses do not take 'that'",
      ["Rule: non-defining clauses use who/which/whose, never 'that'."],
    ),
    q1(
      "kceng2-a-cls-07",
      "standard",
      "Reduce the relative clause: 'The letter which was written yesterday is lost.'",
      mcq(
        [
          "The letter written yesterday is lost.",
          "The letter writing yesterday is lost.",
          "The letter which written yesterday is lost.",
          "The letter to written yesterday is lost.",
        ],
        0,
      ),
      "The letter written yesterday is lost.",
      ["'which was written' reduces to the participle 'written'."],
    ),
    q1(
      "kceng2-a-cls-08",
      "standard",
      "'Never ___ I seen such a beautiful sunset.' Choose the correct inversion.",
      mcq(["have", "I have", "did", "I did"], 0),
      "have",
      [
        "Negative adverbial 'never' triggers inversion: auxiliary 'have' before subject 'I'.",
      ],
    ),
    q1(
      "kceng2-a-cls-09",
      "standard",
      "'Not only ___ she win the race, but she also broke the record.'",
      mcq(["did", "she did", "had", "was"], 0),
      "did",
      ["'Not only' at the start forces inversion: 'did she win'."],
    ),
    q1(
      "kceng2-a-cls-10",
      "standard",
      "Which sentence uses a reduced relative clause correctly?",
      mcq(
        [
          "The man standing there is my uncle.",
          "The man stand there is my uncle.",
          "The man who standing there is my uncle.",
          "The man to standing there is my uncle.",
        ],
        0,
      ),
      "The man standing there is my uncle.",
      ["'Who is standing' reduces to 'standing'."],
    ),
    q1(
      "kceng2-a-cls-11",
      "advanced",
      "'The girl ___ bag was stolen reported the matter to the teacher.' Choose the correct pronoun.",
      mcq(["who", "whom", "whose", "which"], 2),
      "whose",
      ["Possession of 'bag' requires 'whose' — the bag belongs to the girl."],
    ),
    q1(
      "kceng2-a-cls-12",
      "advanced",
      "'No sooner had she arrived ___ the phone rang.' Choose the correct linker.",
      mcq(["than", "when", "then", "that"], 0),
      "than",
      ["'No sooner... than' is the fixed pair; inversion follows 'no sooner'."],
    ),
    q1(
      "kceng2-a-cls-13",
      "advanced",
      "Which is the correctly inverted version of 'If I were the president, I would change the law'?",
      mcq(
        [
          "Were I the president, I would change the law.",
          "Was I the president, I would change the law.",
          "I were the president, I would change the law.",
          "Were I the president, I will change the law.",
        ],
        0,
      ),
      "Were I the president, I would change the law.",
      [
        "'Were + subject' inverts 'if + subject + were'; keep 'would' in the result.",
      ],
    ),
    bq({
      key: "kceng2-a-cls-14",
      difficulty: "advanced",
      prompt:
        "Rewrite using inversion: 'I had never seen such courage before that day.'",
      answer: text([
        "Never had I seen such courage before that day.",
        "Never before that day had I seen such courage.",
      ]),
      finalAnswer: "Never had I seen such courage before that day.",
      steps: [
        [
          "Move the negative adverbial 'never' to the front.",
          "Negative adverbials trigger inversion.",
          "M1",
        ],
        [
          "Invert subject and auxiliary: 'had I seen' (not 'I had seen').",
          "Auxiliary 'had' comes before subject 'I'.",
          "A1",
        ],
      ],
      notes: ["Accept moving 'before that day' for variety."],
    }),
    q1(
      "kceng2-a-cls-15",
      "foundation",
      "In 'The house where I was born is small', 'where' is:",
      mcq(
        [
          "a relative adverb referring to a place",
          "a conjunction",
          "a preposition",
          "an adverb of time",
        ],
        0,
      ),
      "a relative adverb referring to a place",
      [
        "'Where' introduces a relative clause about a place — equivalent to 'in which'.",
      ],
    ),
    q1(
      "kceng2-a-cls-16",
      "standard",
      "Which sentence needs commas?",
      mcq(
        [
          "The pupils who passed were rewarded.",
          "Nairobi, the capital of Kenya, hosts many events.",
          "The book that I lent you is missing.",
          "Students who work hard succeed.",
        ],
        1,
      ),
      "Nairobi, the capital of Kenya, hosts many events.",
      [
        "'The capital of Kenya' adds non-essential information → commas needed.",
      ],
    ),
    q1(
      "kceng2-a-cls-17",
      "standard",
      "'The children ___ in the field are playing football.' (reduce 'who are')",
      mcq(["playing", "are playing", "played", "to play"], 0),
      "playing",
      ["'Who are playing' reduces to the present participle 'playing'."],
    ),
    q1(
      "kceng2-a-cls-18",
      "advanced",
      "'Scarcely ___ the bell rung when the students rushed out.'",
      mcq(["had", "have", "did", "was"], 0),
      "had",
      [
        "'Scarcely/hardly' + inversion requires past perfect 'had rung' — 'scarcely had the bell rung'.",
      ],
    ),
    q1(
      "kceng2-a-cls-19",
      "standard",
      "Which relative pronoun CANNOT be omitted?",
      mcq(
        [
          "The book (that) I bought",
          "My sister, who lives abroad",
          "The man (whom) I saw",
          "The film (which) we watched",
        ],
        1,
      ),
      "My sister, who lives abroad",
      [
        "In non-defining clauses the pronoun is obligatory — it cannot be dropped.",
      ],
    ),
    bq({
      key: "kceng2-a-cls-20",
      difficulty: "advanced",
      prompt:
        "Combine using a non-defining relative clause: 'Barack Obama was born in Hawaii. He was the 44th US president.'",
      answer: text([
        "Barack Obama, who was the 44th US president, was born in Hawaii.",
        "Barack Obama, who was the 44th US president, was born in Hawaii",
      ]),
      finalAnswer:
        "Barack Obama, who was the 44th US president, was born in Hawaii.",
      steps: [
        [
          "The second sentence adds extra information about an identified person.",
          "Use a non-defining clause with 'who' and commas.",
          "M1",
        ],
        [
          "Insert the clause after 'Barack Obama' and keep the main clause intact.",
          "Commas before and after the clause.",
          "A1",
        ],
      ],
      notes: [
        "Accept alternative orderings that keep the clause non-defining.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 5: Phrasal verbs and idioms                                  */
/* ------------------------------------------------------------------ */

const phrasalVerbsAndIdioms = makeConcept({
  slug: "phrasal-verbs-and-idioms",
  title: "Phrasal verbs and idioms",
  summary:
    "Understand and use common phrasal verbs (separable and inseparable) and interpret idiomatic expressions.",
  lesson: {
    objectives: [
      "Define phrasal verbs and distinguish them from literal verb + preposition",
      "Use separable and inseparable phrasal verbs correctly",
      "Interpret common English idioms in context",
    ],
    explanation: [
      "A phrasal verb combines a verb with a particle (adverb or preposition) to create a meaning different from the parts: 'look up' can mean search or improve, 'give up' means quit, 'turn down' means refuse or reduce volume. When the meaning is idiomatic, it cannot be guessed from the words alone.",
      "Separable phrasal verbs allow the object between verb and particle: 'turn off the light' = 'turn the light off' — but pronouns MUST go in the middle: 'turn it off', never 'turn off it'. Inseparable phrasal verbs keep the parts together: 'look after the baby' — the object cannot interrupt. Some change meaning when separated.",
      "Idioms are fixed expressions whose meaning is figurative: 'piece of cake' = very easy, 'hit the sack' = go to bed, 'under the weather' = ill, 'break a leg' = good luck. In comprehension, do not take idioms literally — use context to decode them.",
    ],
    keyFacts: [
      {
        title: "Phrasal verb types",
        statement:
          "Separable: object can split the parts (turn it off). Inseparable: parts stay together (look after her).",
      },
      {
        title: "Pronoun rule",
        statement:
          "Pronoun objects always go between verb and particle: 'pick it up', never 'pick up it'.",
      },
      {
        title: "Common phrasal verbs",
        statement:
          "give up = quit; look after = care for; put off = postpone; run out of = exhaust.",
      },
      {
        title: "Idioms",
        statement:
          "Fixed figurative expressions: piece of cake, under the weather, break a leg, hit the sack.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct sentence: 'Please turn off it' or 'Please turn it off'.",
      steps: [
        "'Turn off' is separable — the object can go between verb and particle.",
        "Pronouns must sit in the middle: 'turn it off'.",
      ],
      answer: "Please turn it off.",
    },
    commonMistakes: [
      "Writing 'pick up it' — pronouns must go between verb and particle",
      "Separating inseparable verbs: 'look the baby after' is wrong",
      "Taking idioms literally in comprehension",
      "Confusing literal 'look up' (raise eyes) with 'look up' (search a reference)",
    ],
    realLifeLink:
      "Phrasal verbs dominate spoken English and informal writing; idioms fill proverbs, lyrics and everyday speech.",
  },
  principles: [
    {
      kind: "convention",
      title: "Separable phrasal verbs",
      statement:
        "With separable verbs the object (especially a pronoun) sits between verb and particle.",
    },
    {
      kind: "definition",
      title: "Phrasal verb",
      statement:
        "A verb + particle combination with an idiomatic meaning, e.g. give up, look after.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-phv-01",
      "foundation",
      "'Give up' means:",
      mcq(["give a gift", "quit/stop trying", "give away", "hand over"], 1),
      "quit/stop trying",
      ["'Give up' is a phrasal verb meaning to quit or stop trying."],
    ),
    q1(
      "kceng2-a-phv-02",
      "foundation",
      "'She looks after her younger brother' means she:",
      mcq(
        ["looks at him", "cares for him", "watches him play", "visits him"],
        1,
      ),
      "cares for him",
      ["'Look after' = take care of."],
    ),
    q1(
      "kceng2-a-phv-03",
      "foundation",
      "'The meeting was put off until Friday' means it was:",
      mcq(["cancelled", "postponed", "moved earlier", "shortened"], 1),
      "postponed",
      ["'Put off' = postpone."],
    ),
    q1(
      "kceng2-a-phv-04",
      "foundation",
      "'Piece of cake' means:",
      mcq(["a dessert", "very easy", "a celebration", "a reward"], 1),
      "very easy",
      ["Idiom: something very easy to do."],
    ),
    q1(
      "kceng2-a-phv-05",
      "foundation",
      "'Under the weather' means:",
      mcq(["outside", "feeling ill", "raining", "unhappy"], 1),
      "feeling ill",
      ["Idiom for being slightly ill or unwell."],
    ),
    q1(
      "kceng2-a-phv-06",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "Please turn off it.",
          "Please turn it off.",
          "Please it turn off.",
          "Please turn off the it.",
        ],
        1,
      ),
      "Please turn it off.",
      [
        "Pronoun objects go between the verb and particle in separable phrasal verbs.",
      ],
    ),
    q1(
      "kceng2-a-phv-07",
      "standard",
      "Which phrasal verb is inseparable?",
      mcq(["turn off", "look after", "pick up", "put off"], 1),
      "look after",
      ["'Look after' cannot be split: 'look the baby after' is wrong."],
    ),
    q1(
      "kceng2-a-phv-08",
      "standard",
      "'We ran out of milk' means:",
      mcq(
        [
          "we spilled milk",
          "the milk finished",
          "we bought milk",
          "we ran with milk",
        ],
        1,
      ),
      "the milk finished",
      ["'Run out of' = have none left."],
    ),
    q1(
      "kceng2-a-phv-09",
      "standard",
      "'Break a leg!' said before a performance means:",
      mcq(["good luck", "fall down", "stop acting", "practice more"], 0),
      "good luck",
      ["Idiom: wishing someone good luck (especially performers)."],
    ),
    q1(
      "kceng2-a-phv-10",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "She looks her baby after.",
          "She looks after her baby.",
          "She after looks her baby.",
          "She looks her baby after it.",
        ],
        1,
      ),
      "She looks after her baby.",
      ["'Look after' is inseparable — the object stays after the whole verb."],
    ),
    q1(
      "kceng2-a-phv-11",
      "advanced",
      "'I look up to my teacher' vs 'I look up the word' — the phrasal verb 'look up' has:",
      mcq(
        [
          "one meaning",
          "two different meanings depending on context",
          "no meaning",
          "the same meaning reversed",
        ],
        1,
      ),
      "two different meanings depending on context",
      [
        "'Look up to' = admire; 'look up' (a word) = search a reference — context decides.",
      ],
    ),
    q1(
      "kceng2-a-phv-12",
      "advanced",
      "'The thieves got away with the money' means they:",
      mcq(
        [
          "returned the money",
          "escaped with the money",
          "lost the money",
          "stole the money twice",
        ],
        1,
      ),
      "escaped with the money",
      ["'Get away with' = escape without being punished or losing the goods."],
    ),
    q1(
      "kceng2-a-phv-13",
      "advanced",
      "In 'The project fell through', 'fell through' means:",
      mcq(
        ["succeeded", "collapsed", "failed to happen", "was cancelled by law"],
        2,
      ),
      "failed to happen",
      ["'Fall through' = a plan fails to materialise."],
    ),
    q1(
      "kceng2-a-phv-14",
      "advanced",
      "Choose the correct sentence using the pronoun 'them':",
      mcq(
        [
          "Take off them.",
          "Take them off.",
          "Them take off.",
          "Take them off it.",
        ],
        1,
      ),
      "Take them off.",
      ["Pronoun objects must sit between verb and particle: 'take them off'."],
    ),
    bq({
      key: "kceng2-a-phv-15",
      difficulty: "standard",
      prompt:
        "Explain the difference between 'look after the children' and 'look the children after' — which is correct and why?",
      answer: text([
        "look after the children is correct — 'look after' is inseparable",
        "the verb and particle cannot be split; 'look the children after' is wrong",
      ]),
      finalAnswer:
        "'Look after the children' is correct because 'look after' is an inseparable phrasal verb.",
      steps: [
        [
          "Identify 'look after' as a phrasal verb meaning 'care for'.",
          "Phrasal verbs have fixed word order rules.",
          "M1",
        ],
        [
          "Inseparable phrasal verbs keep verb + particle together; the object follows.",
          "'Look after' cannot be split by the object.",
          "A1",
        ],
      ],
      notes: [
        "Contrast with separable verbs like 'turn off' which allow 'turn it off'.",
      ],
    }),
    q1(
      "kceng2-a-phv-16",
      "foundation",
      "'Hit the sack' means:",
      mcq(["hit something", "go to bed", "play a game", "wake up"], 1),
      "go to bed",
      ["Idiom for going to bed/sleep."],
    ),
    q1(
      "kceng2-a-phv-17",
      "standard",
      "'I can't put up with this noise' means:",
      mcq(
        [
          "I can't hear it",
          "I can't tolerate it",
          "I can't find it",
          "I can't stop it",
        ],
        1,
      ),
      "I can't tolerate it",
      ["'Put up with' = tolerate/endure."],
    ),
    q1(
      "kceng2-a-phv-18",
      "standard",
      "Choose the correct sentence.",
      mcq(
        [
          "Pick up it for me.",
          "Pick it up for me.",
          "Pick for me it up.",
          "It pick up for me.",
        ],
        1,
      ),
      "Pick it up for me.",
      ["Pronoun 'it' must go between 'pick' and 'up'."],
    ),
    q1(
      "kceng2-a-phv-19",
      "advanced",
      "'The company called off the match' vs 'The company called the match off' — both are correct because:",
      mcq(
        [
          "'call off' is inseparable",
          "'call off' is separable, so the noun object 'match' can go either side",
          "both are wrong",
          "the first is passive",
        ],
        1,
      ),
      "'call off' is separable, so the noun object 'match' can go either side",
      [
        "Separable verbs allow the object before or after the particle (with nouns).",
      ],
    ),
    bq({
      key: "kceng2-a-phv-20",
      difficulty: "standard",
      prompt:
        "In a comprehension passage you read: 'After three failed attempts, Kamau decided to throw in the towel and look for a different career.' What does 'throw in the towel' mean here?",
      answer: text(["give up / quit trying", "stop trying and accept defeat"]),
      finalAnswer: "'Throw in the towel' means to give up or admit defeat.",
      steps: [
        [
          "Recognise 'throw in the towel' as an idiom, not a literal action.",
          "Idioms carry figurative meaning.",
          "M1",
        ],
        [
          "Context — 'failed attempts' and 'different career' — confirms he gave up.",
          "Use context to confirm the idiomatic meaning.",
          "A1",
        ],
      ],
      notes: [
        "Origin: boxing referees threw in a towel to stop a losing fight.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 6: Word formation                                            */
/* ------------------------------------------------------------------ */

const wordFormation = makeConcept({
  slug: "word-formation",
  title: "Word formation: prefixes, suffixes and roots",
  summary:
    "Build and decode words using prefixes, suffixes, roots and understand how affixes change meaning and word class.",
  lesson: {
    objectives: [
      "Identify common prefixes and suffixes and their meanings",
      "Use word families built from one root",
      "Choose the correct affixed form to fit a sentence",
    ],
    explanation: [
      "Prefixes attach to the front of a word to change its meaning: negative prefixes un-, in-/im-/il-/ir-, dis- (unhappy, impossible, illegal, irregular, disagree); reversive re- (rewrite, return); degree a-/an- (amoral vs immoral — a = without, in = not); time pre-/post- (preview, postwar); number uni-/bi-/tri- (unicycle, bicycle, triangle).",
      "Suffixes attach to the end and often change the word class: noun suffixes -tion/-sion (act→action, decide→decision), -ness (happy→happiness), -er/-or (teach→teacher, act→actor); adjective suffixes -ful/-less (care→careful/careless), -ous (danger→dangerous), -ive (act→active), -able/-ible (read→readable); verb suffixes -en (wide→widen, short→shorten); adverb suffix -ly (quick→quickly).",
      "Roots carry the core meaning: -spect- (look: inspect, respect, prospect), -port- (carry: transport, import, export), -dict- (say: predict, contradict, verdict), -scrib-/script- (write: describe, manuscript, subscribe). Knowing the root lets you decode unfamiliar words and spell them correctly.",
    ],
    keyFacts: [
      {
        title: "Negative prefixes",
        statement:
          "un-, in-, im-, il-, ir-, dis- make opposites: unhappy, impossible, illegal, irregular, disagree.",
      },
      {
        title: "Class-changing suffixes",
        statement:
          "-tion (verb→noun), -ful/-less/-ous (noun→adjective), -ly (adjective→adverb), -en (adj→verb).",
      },
      {
        title: "Key roots",
        statement:
          "-spect- look; -port- carry; -dict- say; -scrib- write; -ject- throw.",
      },
      {
        title: "Spelling rule",
        statement:
          "Keep the root stable: happy → happiness (y→i), decide → decision (drop e).",
      },
    ],
    workedExample: {
      problem: "What part of speech is 'dangerous' and what is its root word?",
      steps: [
        "'Dangerous' ends in -ous, an adjective suffix.",
        "Root word is 'danger' (noun) → adjective 'dangerous'.",
      ],
      answer: "Adjective; root 'danger'.",
    },
    commonMistakes: [
      "Doubling letters wrongly: 'begining' should be 'beginning'",
      "Dropping the 'e' before a consonant suffix: 'careful' not 'carful'",
      "Confusing im-/in-: 'impossible' (before p), 'illegal' (before l), 'irregular' (before r)",
      "Assuming similar prefixes have the same meaning: re- can mean 'again' or 'back'",
    ],
    realLifeLink:
      "Medical and scientific terms are built from Greek/Latin roots — knowing -itis (inflammation), -ology (study of) unlocks whole vocabularies.",
  },
  principles: [
    {
      kind: "convention",
      title: "Affix position",
      statement:
        "Prefixes precede the root; suffixes follow it. Both change meaning or word class.",
    },
    {
      kind: "definition",
      title: "Word family",
      statement:
        "Words sharing a root: act, action, actor, active, activate — same core meaning.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-wf-01",
      "foundation",
      "The prefix 'un-' in 'unhappy' means:",
      mcq(["very", "not", "again", "before"], 1),
      "not",
      ["'Un-' is a negative prefix: unhappy = not happy."],
    ),
    q1(
      "kceng2-a-wf-02",
      "foundation",
      "What part of speech is 'happiness'?",
      mcq(["adjective", "verb", "noun", "adverb"], 2),
      "noun",
      ["'-ness' turns adjectives into nouns: happy → happiness."],
    ),
    q1(
      "kceng2-a-wf-03",
      "foundation",
      "The suffix '-ly' in 'quickly' makes:",
      mcq(["an adjective", "an adverb", "a noun", "a verb"], 1),
      "an adverb",
      ["'-ly' converts adjectives to adverbs: quick → quickly."],
    ),
    q1(
      "kceng2-a-wf-04",
      "foundation",
      "Which word is formed with the prefix 're-' meaning 'again'?",
      mcq(["rewrite", "return", "repeat", "all of these"], 3),
      "all of these",
      ["'Re-' means again/back: rewrite, return, repeat all fit."],
    ),
    q1(
      "kceng2-a-wf-05",
      "foundation",
      "The root '-port-' in 'transport' means:",
      mcq(["carry", "write", "look", "say"], 0),
      "carry",
      ["'-port-' = carry: transport, import, export."],
    ),
    q1(
      "kceng2-a-wf-06",
      "standard",
      "Choose the correct word: 'She gave a very ___ performance.'",
      mcq(["impress", "impressive", "impression", "impressively"], 1),
      "impressive",
      ["Before the noun 'performance' we need an adjective: 'impressive'."],
    ),
    q1(
      "kceng2-a-wf-07",
      "standard",
      "The noun form of 'decide' is:",
      mcq(["decidable", "decision", "decisive", "decidedly"], 1),
      "decision",
      ["'-sion' forms the noun: decide → decision."],
    ),
    q1(
      "kceng2-a-wf-08",
      "standard",
      "'Danger' → 'dangerous': which suffix changed the word class?",
      mcq(["-tion", "-ous", "-ness", "-en"], 1),
      "-ous",
      ["'-ous' makes adjectives: danger (n) → dangerous (adj)."],
    ),
    q1(
      "kceng2-a-wf-09",
      "standard",
      "Which word belongs to the '-dict-' (say) word family?",
      mcq(["predict", "depict", "addict", "verdict"], 3),
      "verdict",
      [
        "'Verdict' contains -dict- (say); 'depict' is -spect- (look), 'addict' is different.",
      ],
    ),
    q1(
      "kceng2-a-wf-10",
      "standard",
      "'Wide' → 'widen': the suffix '-en' changes an adjective into a:",
      mcq(["noun", "adverb", "verb", "prefix"], 2),
      "verb",
      [
        "'-en' converts some adjectives into verbs: wide → widen, short → shorten.",
      ],
    ),
    q1(
      "kceng2-a-wf-11",
      "advanced",
      "'The prefix in- becomes im-, il- or ir- depending on:",
      mcq(
        [
          "the meaning",
          "the first letter of the root",
          "the tense",
          "the speaker's accent",
        ],
        1,
      ),
      "the first letter of the root",
      [
        "Assimilation: im- before p/b/m, il- before l, ir- before r — impossible, illegal, irregular.",
      ],
    ),
    q1(
      "kceng2-a-wf-12",
      "advanced",
      "'Biography' and 'biography' — the prefix 'bi-' means:",
      mcq(["one", "two", "life", "write"], 1),
      "two",
      ["'Bi-' = two: bicycle, biography (life story), bilingual."],
    ),
    q1(
      "kceng2-a-wf-13",
      "advanced",
      "Which is the correct noun form of 'maintain'?",
      mcq(["maintainance", "maintenance", "maintenence", "maintaining"], 1),
      "maintenance",
      ["'-ance' forms the noun: maintain → maintenance (note the spelling)."],
    ),
    q1(
      "kceng2-a-wf-14",
      "advanced",
      "'Inspect', 'respect' and 'prospect' share the root meaning:",
      mcq(["carry", "look", "write", "throw"], 1),
      "look",
      [
        "'-spect-' = look: inspect (look into), respect (look again at), prospect (look forward).",
      ],
    ),
    bq({
      key: "kceng2-a-wf-15",
      difficulty: "standard",
      prompt:
        "Build a word family from the root 'act' giving one noun, one adjective and one verb (beyond 'act' itself).",
      answer: text([
        "noun: action/actor/activity; adjective: active; verb: activate",
        "action actor active activate",
      ]),
      finalAnswer:
        "Noun: action (or actor); adjective: active; verb: activate — all share the root 'act'.",
      steps: [
        [
          "List words sharing the root 'act'.",
          "Word family members share the core meaning.",
          "M1",
        ],
        [
          "Assign suffixes correctly: -tion/-or for nouns, -ive/-ive for adjectives, -ive/-en for verbs.",
          "Check each word's class matches the requirement.",
          "A1",
        ],
      ],
      notes: [
        "Accept any correct family: act, action, actor, active, activate, activity.",
      ],
    }),
    q1(
      "kceng2-a-wf-16",
      "foundation",
      "The adjective form of 'success' is:",
      mcq(["success", "successful", "successfully", "succeed"], 1),
      "successful",
      ["'-ful' makes adjectives: success → successful."],
    ),
    q1(
      "kceng2-a-wf-17",
      "standard",
      "'Careless' and 'careful' differ only by:",
      mcq(
        [
          "the root",
          "the suffix -less vs -ful (opposite meanings)",
          "the prefix",
          "nothing — they are synonyms",
        ],
        1,
      ),
      "the suffix -less vs -ful (opposite meanings)",
      [
        "'-less' = without, '-ful' = full of — careless = without care, careful = full of care.",
      ],
    ),
    q1(
      "kceng2-a-wf-18",
      "standard",
      "The correct spelling is:",
      mcq(["begining", "beginning", "beginnig", "begening"], 1),
      "beginning",
      [
        "Short vowel + single consonant doubles before -ing: begin → beginning.",
      ],
    ),
    q1(
      "kceng2-a-wf-19",
      "advanced",
      "'Ambivalent' and 'ambiguous' both start with 'ambi-' meaning:",
      mcq(["one", "two/both", "against", "around"], 1),
      "two/both",
      [
        "'Ambi-' = both/two: ambiguous (two meanings), ambivalent (two feelings).",
      ],
    ),
    bq({
      key: "kceng2-a-wf-20",
      difficulty: "advanced",
      prompt:
        "Decode the word 'unpredictable' by identifying its prefix, root and suffix.",
      answer: text([
        "prefix un- (not) + root predict + suffix -able (capable of)",
        "un- + predict + -able = not able to be predicted",
      ]),
      finalAnswer:
        "un- (not) + predict (say beforehand) + -able (able to be) = 'not able to be predicted'.",
      steps: [
        [
          "Split the word: un- | predict | -able.",
          "Prefix at the start, root in the middle, suffix at the end.",
          "M1",
        ],
        [
          "un- negates, -dict- = say, -able makes it an adjective.",
          "Combine the meanings: not + able to be said beforehand = unpredictable.",
          "A1",
        ],
      ],
      notes: ["Accept 'predict' identified as verb root with -able suffix."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 7: Punctuation and editing                                   */
/* ------------------------------------------------------------------ */

const punctuationAndEditing = makeConcept({
  slug: "punctuation-and-editing",
  title: "Advanced punctuation and editing",
  summary:
    "Use semicolons, colons, dashes and brackets correctly, and edit sentences to remove errors and improve clarity.",
  lesson: {
    objectives: [
      "Choose between commas, semicolons, colons and dashes",
      "Use brackets and dashes for interruptions and extra information",
      "Edit sentences for errors in punctuation, agreement and clarity",
    ],
    explanation: [
      "The semicolon (;) joins two closely related independent clauses without a conjunction: 'The rain stopped; the match resumed.' It also separates items in a complex list containing commas. The colon (:) introduces a list, an explanation or a quotation: 'She bought three things: rice, sugar and oil.' The dash (—) marks a sudden break or emphasis: 'The answer — after hours of thought — was simple.'",
      "Brackets ( ) enclose extra, non-essential information that interrupts the sentence: 'The minister (who visited last week) announced new fees.' Unlike commas, brackets can contain full sentences. Question marks and exclamation marks end questions and exclamations; apostrophes show possession or contraction — never plural (write 'the 1990s', not 'the 1990's').",
      "Editing means reviewing a draft for errors: check subject-verb agreement, tense consistency, punctuation inside and outside quotation marks, spelling and repeated words. Read aloud to catch awkward phrasing and missing words. Always keep the writer's intended meaning — edit for correctness, not to rewrite.",
    ],
    keyFacts: [
      {
        title: "Semicolon",
        statement:
          "Joins two related independent clauses or separates complex list items.",
      },
      {
        title: "Colon",
        statement: "Introduces a list, explanation or formal quotation.",
      },
      {
        title: "Dash vs brackets",
        statement:
          "Dashes mark abrupt breaks/emphasis; brackets enclose removable extra information.",
      },
      {
        title: "Apostrophe",
        statement:
          "Shows possession (the girl's bag) or contraction (don't) — never plurals.",
      },
    ],
    workedExample: {
      problem: "Punctuate: 'She was late however she still finished first.'",
      steps: [
        "'However' joins two independent clauses as a conjunctive adverb.",
        "Use a semicolon before 'however' and a comma after it.",
      ],
      answer: "She was late; however, she still finished first.",
    },
    commonMistakes: [
      "Comma splices: joining two sentences with only a comma",
      "Using apostrophes for plurals: 'apple's' for 'apples'",
      "Overusing dashes instead of commas for non-essential information",
      "Missing the comma after 'however', 'therefore', 'moreover' mid-sentence",
    ],
    realLifeLink:
      "Editing is the final stage of every professional document — reporters, editors and examiners all check punctuation and correctness before publishing.",
  },
  principles: [
    {
      kind: "convention",
      title: "Semicolon rule",
      statement:
        "A semicolon joins two independent clauses that are closely related and could stand alone.",
    },
    {
      kind: "convention",
      title: "Apostrophe rule",
      statement:
        "Apostrophes mark possession and contraction only — never simple plurals.",
    },
  ],
  questions: [
    q1(
      "kceng2-a-edt-01",
      "foundation",
      "Which punctuation joins two closely related complete sentences?",
      mcq(["comma", "semicolon", "apostrophe", "hyphen"], 1),
      "semicolon",
      ["A semicolon joins independent clauses: 'It rained; we stayed home.'"],
    ),
    q1(
      "kceng2-a-edt-02",
      "foundation",
      "A colon is used to:",
      mcq(
        [
          "end a question",
          "introduce a list or explanation",
          "show possession",
          "join two clauses",
        ],
        1,
      ),
      "introduce a list or explanation",
      ["Colons introduce lists, explanations or quotations."],
    ),
    q1(
      "kceng2-a-edt-03",
      "foundation",
      "Which is correct? 'the 1990s' or 'the 1990's'?",
      mcq(["the 1990's", "the 1990s", "the 1990s'", "the 1990es"], 1),
      "the 1990s",
      ["Decades are plurals, not possessives — no apostrophe."],
    ),
    q1(
      "kceng2-a-edt-04",
      "foundation",
      "Apostrophes show:",
      mcq(
        ["plural nouns", "possession and contraction", "questions", "emphasis"],
        1,
      ),
      "possession and contraction",
      ["Apostrophes mark possession ('girl's') and contractions ('don't')."],
    ),
    q1(
      "kceng2-a-edt-05",
      "standard",
      "Choose the correctly punctuated sentence.",
      mcq(
        [
          "She was late, however she finished first.",
          "She was late; however, she finished first.",
          "She was late however; she finished first.",
          "She was late: however, she finished first.",
        ],
        1,
      ),
      "She was late; however, she finished first.",
      [
        "Two independent clauses need a semicolon before 'however' and a comma after.",
      ],
    ),
    q1(
      "kceng2-a-edt-06",
      "standard",
      "Which sentence uses brackets correctly?",
      mcq(
        [
          "The results (which surprised everyone) were published.",
          "The results which surprised everyone (were published).",
          "The results (which surprised everyone were published).",
          "The results which (surprised everyone) were published.",
        ],
        0,
      ),
      "The results (which surprised everyone) were published.",
      ["Brackets come in pairs around the extra information."],
    ),
    q1(
      "kceng2-a-edt-07",
      "standard",
      "'She bought three things rice, sugar and oil.' Choose the best punctuation.",
      mcq(
        [
          "She bought three things, rice, sugar and oil.",
          "She bought three things: rice, sugar and oil.",
          "She bought three things; rice, sugar and oil.",
          "She bought three things — rice, sugar and oil — today.",
        ],
        1,
      ),
      "She bought three things: rice, sugar and oil.",
      ["A colon introduces the list after 'three things'."],
    ),
    q1(
      "kceng2-a-edt-08",
      "standard",
      "Which sentence has a comma splice?",
      mcq(
        [
          "It rained, so we stayed home.",
          "It rained, we stayed home.",
          "It rained; we stayed home.",
          "It rained. We stayed home.",
        ],
        1,
      ),
      "It rained, we stayed home.",
      ["Two independent clauses joined by only a comma = comma splice."],
    ),
    q1(
      "kceng2-a-edt-09",
      "standard",
      "The dash (—) is used to show:",
      mcq(
        ["a list", "a sudden break or emphasis", "possession", "a question"],
        1,
      ),
      "a sudden break or emphasis",
      ["Dashes mark abrupt interruptions or strong emphasis."],
    ),
    q1(
      "kceng2-a-edt-10",
      "advanced",
      "When editing, you should NOT:",
      mcq(
        [
          "check subject-verb agreement",
          "change the writer's meaning or style",
          "fix spelling errors",
          "check punctuation",
        ],
        1,
      ),
      "change the writer's meaning or style",
      ["Editing corrects errors; it does not rewrite or change intent."],
    ),
    q1(
      "kceng2-a-edt-11",
      "advanced",
      "'The books, which were on the table, are missing.' — the commas indicate the clause is:",
      mcq(["defining", "non-defining", "a question", "a list"], 1),
      "non-defining",
      ["Commas mark extra, removable information — a non-defining clause."],
    ),
    q1(
      "kceng2-a-edt-12",
      "advanced",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          "I need three things; a pen, a ruler and an eraser.",
          "I need three things: a pen, a ruler and an eraser.",
          "I need three things, a pen; a ruler and an eraser.",
          "I need: three things a pen, a ruler and an eraser.",
        ],
        1,
      ),
      "I need three things: a pen, a ruler and an eraser.",
      ["Colon introduces the list; commas separate items."],
    ),
    q1(
      "kceng2-a-edt-13",
      "advanced",
      "'Its' vs 'it's' — which is correct? '___ raining outside.'",
      mcq(["Its", "It's", "Its'", "It is'"], 1),
      "It's",
      ["'It's' = 'it is'; 'its' shows possession."],
    ),
    bq({
      key: "kceng2-a-edt-14",
      difficulty: "standard",
      prompt:
        "Correct the sentence: 'The childrens toys was scattered everwhere in the room.'",
      answer: text([
        "The children's toys were scattered everywhere in the room.",
        "The children's toys were scattered everywhere in the room",
      ]),
      finalAnswer: "The children's toys were scattered everywhere in the room.",
      steps: [
        [
          "'Childrens' → 'children's' (plural possessive needs apostrophe after s).",
          "Plural nouns ending in -s take apostrophe only.",
          "M1",
        ],
        [
          "'was' → 'were' (plural subject 'toys'); 'everwhere' → 'everywhere'.",
          "Subject-verb agreement and spelling.",
          "A1",
        ],
      ],
    }),
    q1(
      "kceng2-a-edt-15",
      "foundation",
      "Which mark ends a direct question?",
      mcq(["full stop", "comma", "question mark", "colon"], 2),
      "question mark",
      ["Questions end with '?'."],
    ),
    q1(
      "kceng2-a-edt-16",
      "standard",
      "'However' used mid-sentence as a conjunctive adverb needs:",
      mcq(
        [
          "no punctuation",
          "a comma before and after",
          "a semicolon only",
          "a colon",
        ],
        1,
      ),
      "a comma before and after",
      ["'However' as an interrupter takes commas on both sides."],
    ),
    q1(
      "kceng2-a-edt-17",
      "standard",
      "The hyphen is used in:",
      mcq(
        [
          "possessives",
          "compound words like 'well-known'",
          "questions",
          "lists",
        ],
        1,
      ),
      "compound words like 'well-known'",
      ["Hyphens join compound adjectives and break words at line ends."],
    ),
    q1(
      "kceng2-a-edt-18",
      "advanced",
      "Which is the best way to fix: 'The teacher said 'be quiet' to the class.'?",
      mcq(
        [
          "The teacher said be quiet to the class.",
          'The teacher said, "Be quiet," to the class.',
          "The teacher said be-quiet to the class.",
          'The teacher said "Be quiet to the class."',
        ],
        1,
      ),
      'The teacher said, "Be quiet," to the class.',
      ["Direct speech uses double quotation marks with the comma inside."],
    ),
    q1(
      "kceng2-a-edt-19",
      "standard",
      "A semicolon can also be used to separate:",
      mcq(
        [
          "a verb from its object",
          "items in a list that already contain commas",
          "a subject from a verb",
          "an adjective from a noun",
        ],
        1,
      ),
      "items in a list that already contain commas",
      [
        "Semicolons clarify complex lists: 'I visited Nairobi, Kenya; Mombasa, Kenya; and Kisumu, Kenya.'",
      ],
    ),
    bq({
      key: "kceng2-a-edt-20",
      difficulty: "advanced",
      prompt:
        "Punctuate this sentence correctly: 'the report was finished however it contained many errors so the teacher returned it'",
      answer: text([
        "The report was finished; however, it contained many errors, so the teacher returned it.",
        "The report was finished. However, it contained many errors, so the teacher returned it.",
      ]),
      finalAnswer:
        "The report was finished; however, it contained many errors, so the teacher returned it.",
      steps: [
        [
          "Capitalize 'The' and end with a full stop.",
          "Sentence boundaries and capitalization.",
          "M1",
        ],
        [
          "Use semicolon + comma around 'however'; comma before 'so' joining the clauses.",
          "Conjunctive adverb punctuation and clause joining.",
          "A1",
        ],
      ],
      notes: ["A full stop before 'However' is also acceptable."],
    }),
  ],
});

export const kcseEngF2ExpandA: StrandSeed[] = [
  {
    slug: "advanced-grammar-expanded",
    title: "Advanced Grammar (Expanded)",
    subStrands: [
      {
        slug: "conditionals",
        title: "Conditionals and wishes",
        description:
          "Zero, first, second, third and mixed conditionals; unless, wishes and inversion.",
        concepts: [conditionalsAndWishes],
      },
      {
        slug: "modals",
        title: "Modals in depth",
        description:
          "Deduction, semi-modals, modal perfects and reported speech modals.",
        concepts: [modalsInDepth],
      },
      {
        slug: "passive-voice",
        title: "Advanced passive voice",
        description:
          "Passives with modals, perfects, reporting verbs, infinitives and 'get'.",
        concepts: [advancedPassive],
      },
      {
        slug: "clauses-and-inversion",
        title: "Clauses and inversion",
        description:
          "Non-defining relative clauses, participle clauses and inverted sentences.",
        concepts: [clausesAndInversion],
      },
    ],
  },
  {
    slug: "vocabulary-and-editing",
    title: "Vocabulary and Editing",
    subStrands: [
      {
        slug: "phrasal-verbs-and-idioms",
        title: "Phrasal verbs and idioms",
        description:
          "Separable and inseparable phrasal verbs; common English idioms.",
        concepts: [phrasalVerbsAndIdioms],
      },
      {
        slug: "word-formation",
        title: "Word formation",
        description:
          "Prefixes, suffixes, roots and word families for vocabulary building.",
        concepts: [wordFormation],
      },
      {
        slug: "punctuation-and-editing",
        title: "Punctuation and editing",
        description:
          "Semicolons, colons, dashes, brackets and editing sentences for errors.",
        concepts: [punctuationAndEditing],
      },
    ],
  },
];
