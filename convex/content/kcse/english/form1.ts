import type { GradeSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";
import {
  kcseEnglishF1LiteratureExtras,
  kcseEnglishF1WritingExtras,
} from "./form1_extras.ts";
import { kcseEngF1ExpandA } from "./form1_expand_a.ts";
import { kcseEngF1ExpandB } from "./form1_expand_b.ts";

const wordClasses = makeConcept({
  slug: "parts-of-speech",
  title: "Parts of speech",
  summary:
    "Identify and use nouns, pronouns, verbs, adjectives, adverbs, prepositions and conjunctions correctly in sentences.",
  lesson: {
    objectives: [
      "Name the main parts of speech and their jobs in a sentence",
      "Distinguish between nouns, pronouns, verbs, adjectives and adverbs",
      "Choose the correct part of speech to complete a sentence",
    ],
    explanation: [
      "Every English sentence is built from word classes, each doing a different job. A noun names a person, place, thing or idea (teacher, Nairobi, honesty); a pronoun stands in for a noun (he, she, it, they); a verb shows action or state (run, is, seem).",
      "An adjective describes a noun (a tall building, red soil); an adverb describes a verb, adjective or another adverb, often ending in -ly (ran quickly, very tall). A preposition links a noun to another word and shows position or time (on the table, at noon). A conjunction joins words or clauses (and, but, because, although).",
      "A quick test: ask what job the word does. If it names something, it is a noun; if it replaces a noun, a pronoun; if it shows action or being, a verb; if it describes a noun, an adjective; if it describes how or when, an adverb.",
    ],
    keyFacts: [
      {
        title: "Noun and pronoun",
        statement:
          "A noun names; a pronoun replaces a noun so we do not repeat it.",
      },
      {
        title: "Adjective vs adverb",
        statement:
          "An adjective describes a noun; an adverb usually describes a verb and often ends in -ly.",
      },
      {
        title: "Conjunctions",
        statement:
          "Conjunctions join ideas: 'and' adds, 'but' contrasts, 'because' gives a reason, 'although' concedes.",
      },
    ],
    workedExample: {
      problem:
        "Identify the part of speech of each underlined word: 'The careful driver stopped suddenly at the junction.'",
      steps: [
        "'careful' describes the noun 'driver', so it is an adjective.",
        "'stopped' shows an action, so it is a verb.",
        "'suddenly' describes how the verb 'stopped' happened, so it is an adverb.",
      ],
      answer: "careful = adjective, stopped = verb, suddenly = adverb",
    },
    commonMistakes: [
      "Calling every describing word an adjective — words describing verbs are adverbs",
      "Confusing prepositions with conjunctions: prepositions take a noun after them, conjunctions join clauses",
      "Using a noun where a pronoun is needed, e.g. 'John and John went' instead of 'John and he went'",
    ],
    realLifeLink:
      "Understanding word classes helps in every subject: science reports use precise nouns and verbs, while good essays use varied adjectives and adverbs instead of repeating plain words.",
  },
  principles: [
    {
      kind: "definition",
      title: "Part of speech",
      statement:
        "A part of speech is a category of words defined by the job it does in a sentence.",
    },
    {
      kind: "property",
      title: "Adverb formation",
      statement:
        "Many adverbs are formed by adding -ly to an adjective, though common ones like 'fast' and 'well' are irregular.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-pos-1",
      "foundation",
      "In the sentence 'Wanjiru quickly finished her homework', what part of speech is 'quickly'?",
      mcq(["Adjective", "Adverb", "Verb", "Noun"], 1),
      "Adverb",
      [
        "'quickly' describes how the verb 'finished' was done, so it is an adverb.",
      ],
    ),
    q1(
      "kcse-f1-eng-pos-2",
      "foundation",
      "Which word in 'The tall boy carried a heavy box up the steep hill' is a preposition?",
      mcq(["tall", "carried", "up", "steep"], 2),
      "up",
      [
        "'up' links 'box' to 'hill' and shows position, so it is a preposition.",
      ],
    ),
    bq({
      key: "kcse-f1-eng-pos-3",
      difficulty: "standard",
      prompt:
        "Identify the part of speech of 'because' and 'although' in: 'She stayed home because it rained, although she had planned to go out.'",
      answer: text([
        "because = conjunction, although = conjunction",
        "both are conjunctions",
      ]),
      finalAnswer: "Both 'because' and 'although' are conjunctions.",
      steps: [
        [
          "'because' joins the clause giving a reason; 'although' joins a clause showing concession.",
          "Both words join clauses rather than taking a noun after them.",
          "M1",
        ],
        [
          "Therefore both are conjunctions.",
          "Conjunctions join words or clauses.",
          "A1",
        ],
      ],
      notes: ["Accept 'conjunction' for each word separately."],
    }),
  ],
});

const tensesAgreement = makeConcept({
  slug: "tenses-and-agreement",
  title: "Verb tenses and subject-verb agreement",
  summary:
    "Use the present, past and future tenses correctly and make verbs agree with their subjects.",
  lesson: {
    objectives: [
      "Form the simple present, past and future tenses",
      "Choose the correct tense for the time being described",
      "Make the verb agree with singular and plural subjects",
    ],
    explanation: [
      "The simple present describes habits and general truths (She walks to school every day); the simple past describes completed actions (She walked yesterday); the simple future describes actions that will happen, usually with 'will' or 'shall' (She will walk tomorrow). Time words like 'every day', 'yesterday' and 'tomorrow' are clues to the right tense.",
      "The present continuous (is walking) describes actions happening now, and the past continuous (was walking) describes actions in progress at a past time.",
      "Subject-verb agreement means the verb must match the subject in number: a singular subject takes a singular verb (The boy runs), a plural subject takes a plural verb (The boys run). Beware phrases between subject and verb — 'The box of mangoes is heavy' — the subject is 'box', not 'mangoes'.",
    ],
    keyFacts: [
      {
        title: "Time signals",
        statement:
          "'Every day/always' → present; 'yesterday/last week' → past; 'tomorrow/next year' → future.",
      },
      {
        title: "Agreement rule",
        statement:
          "Find the true subject, ignore words in between, then match singular or plural.",
      },
      {
        title: "Irregular past forms",
        statement:
          "Common irregular verbs: go–went, eat–ate, buy–bought, write–wrote, see–saw.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct verb: 'The players (is/are) training for the match tomorrow.'",
      steps: [
        "The true subject is 'players', which is plural.",
        "'Tomorrow' tells us the action is future, but in this sentence the auxiliary 'are' carries agreement while 'training' shows the ongoing plan.",
        "A plural subject needs 'are', so the sentence is 'The players are training for the match tomorrow.'",
      ],
      answer: "are",
    },
    commonMistakes: [
      "Being distracted by a nearer noun: 'The box of pens are on the table' should be 'is'",
      "Using the present tense for a finished past action",
      "Forgetting -s on third-person singular present verbs: 'she walk' should be 'she walks'",
    ],
    realLifeLink:
      "Correct tenses and agreement make reports, letters and exam answers clear — examiners lose marks for 'yesterday I go to market' or 'the results is good'.",
  },
  principles: [
    {
      kind: "convention",
      title: "Subject-verb agreement",
      statement:
        "A singular subject takes a singular verb form and a plural subject takes a plural verb form.",
    },
    {
      kind: "definition",
      title: "Simple future",
      statement:
        "The simple future is formed with 'will' or 'shall' plus the base verb and describes actions yet to happen.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-tense-1",
      "foundation",
      "Choose the correct verb: 'She ___ to school by bus every morning.'",
      mcq(["go", "goes", "going", "gone"], 1),
      "goes",
      [
        "'Every morning' signals the simple present, and 'she' is third-person singular so the verb takes -s: 'goes'.",
      ],
    ),
    q1(
      "kcse-f1-eng-tense-2",
      "standard",
      "Choose the correct verb: 'The results of the test ___ announced yesterday.'",
      mcq(["was", "were", "is", "are"], 1),
      "were",
      [
        "The true subject is 'results' (plural), and 'yesterday' signals the past tense, so the verb is 'were'.",
      ],
    ),
    q1(
      "kcse-f1-eng-tense-3",
      "standard",
      "Which sentence uses the past tense correctly?",
      mcq(
        [
          "We eat dinner at seven last night.",
          "We ate dinner at seven last night.",
          "We will eat dinner at seven last night.",
          "We are eat dinner at seven last night.",
        ],
        1,
      ),
      "We ate dinner at seven last night.",
      ["'Last night' signals past time, and the past of 'eat' is 'ate'."],
    ),
  ],
});

const punctuation = makeConcept({
  slug: "punctuation-and-capitalisation",
  title: "Punctuation and capitalisation",
  summary:
    "Use full stops, commas, question marks, exclamation marks, quotation marks and capital letters correctly.",
  lesson: {
    objectives: [
      "End sentences with the correct punctuation mark",
      "Use commas to separate items in a list and clauses",
      "Capitalise the first word of sentences and proper nouns",
    ],
    explanation: [
      "A full stop (.) ends a statement; a question mark (?) ends a direct question; an exclamation mark (!) shows strong feeling. A comma (,) separates items in a list ('pens, books and rulers'), sets off introductory words ('However, we agreed') and separates clauses in some sentences ('When it rained, we stayed in').",
      "Quotation marks ('...') show the exact words someone said: Mumbi said, 'I will come tomorrow.' The capital letter goes inside the quotation when the quoted words start a new sentence or are a complete sentence.",
      "Capital letters begin every sentence and are used for proper nouns — names of people (Barack Obama), places (Kenya, Mount Kenya), days and months (Monday, January) and the pronoun 'I'. Common nouns like 'school' or 'girl' stay lowercase unless they start a sentence.",
    ],
    keyFacts: [
      {
        title: "End marks",
        statement: "Statement → full stop; question → ?; strong feeling → !",
      },
      {
        title: "Comma in lists",
        statement:
          "Use commas to separate items in a list, with 'and' before the last item.",
      },
      {
        title: "Capital letters",
        statement:
          "Start of sentence, 'I', proper nouns, days, months and book titles.",
      },
    ],
    workedExample: {
      problem:
        "Punctuate: 'what did you buy at the market yesterday' asked mother",
      steps: [
        "The spoken words form a direct question, so they end with a question mark inside the quotation marks.",
        "The reporting clause follows: 'asked mother' — 'mother' here is a name-like term of address in reported speech context, kept lowercase unless it begins the sentence.",
        "Punctuated: 'What did you buy at the market yesterday?' asked mother.",
      ],
      answer: "'What did you buy at the market yesterday?' asked mother.",
    },
    commonMistakes: [
      "Missing the question mark inside the quotation marks for direct questions",
      "Capitalising common nouns like 'School' or 'City' when they are not names",
      "Using a comma splice: 'It rained, we stayed home' should be 'It rained, so we stayed home' or two sentences",
    ],
    realLifeLink:
      "Correct punctuation makes letters, messages and exam essays easy to read; sloppy punctuation can change meaning, e.g. 'Let's eat, Grandma' vs 'Let's eat Grandma'.",
  },
  principles: [
    {
      kind: "convention",
      title: "Direct speech punctuation",
      statement:
        "Direct speech is enclosed in quotation marks and the end mark goes inside the closing quotation mark.",
    },
    {
      kind: "convention",
      title: "Capitalisation",
      statement:
        "Capitalize the first word of a sentence, the pronoun 'I', and proper nouns including days, months and names.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-punct-1",
      "foundation",
      "Choose the correctly punctuated sentence.",
      mcq(
        [
          "where is my bag.",
          "Where is my bag?",
          "where is my bag?",
          "Where is my bag.",
        ],
        1,
      ),
      "Where is my bag?",
      [
        "A question needs a question mark, and the first word of the sentence is capitalised.",
      ],
    ),
    q1(
      "kcse-f1-eng-punct-2",
      "foundation",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          "She bought rice, beans, and cooking oil from the market.",
          "She bought rice beans, and cooking oil from the market.",
          "She bought, rice, beans and cooking oil from the market.",
          "She bought rice, beans and, cooking oil from the market.",
        ],
        0,
      ),
      "She bought rice, beans, and cooking oil from the market.",
      ["Commas separate the items in the list; 'and' joins the last two."],
    ),
    bq({
      key: "kcse-f1-eng-punct-3",
      difficulty: "standard",
      prompt:
        "Rewrite with correct punctuation and capitalisation: 'my brother said i will visit you on monday'",
      answer: text([
        "My brother said, 'I will visit you on Monday.'",
        "My brother said 'I will visit you on Monday.'",
      ]),
      finalAnswer: "My brother said, 'I will visit you on Monday.'",
      steps: [
        [
          "Capitalize 'My' at the start, 'I' as a pronoun, and 'Monday' as a day name.",
          "Sentence start, pronoun I and proper nouns take capitals.",
          "M1",
        ],
        [
          "Put the reported words in quotation marks with a comma after 'said' and a full stop inside the quotes.",
          "Direct speech needs quotation marks and an end mark inside.",
          "A1",
        ],
      ],
      notes: ["Accept the comma after 'said' as optional."],
    }),
  ],
});

const comprehension = makeConcept({
  slug: "reading-comprehension",
  title: "Reading comprehension skills",
  summary:
    "Find the main idea, supporting details, inferences and vocabulary meaning in a passage.",
  lesson: {
    objectives: [
      "Identify the main idea of a passage",
      "Locate supporting details and evidence",
      "Make simple inferences and deduce word meanings from context",
    ],
    explanation: [
      "The main idea is what the whole passage is mostly about — often stated in the first or last sentence, or implied when the passage describes one clear topic. Supporting details are the facts, examples and explanations that prove or explain the main idea.",
      "An inference is a conclusion drawn from clues in the text plus common sense, e.g. 'Her shoes were muddy and her hair was wet' lets you infer it had rained — the text never says 'it rained'. Vocabulary in context means guessing an unfamiliar word's meaning from the words around it: in 'the arid land produced nothing', 'arid' must mean dry because nothing grows there.",
      "Exam strategy: read the questions first, then read the passage looking for the exact sentences that answer them. Eliminate options that are too broad, too narrow, or not stated in the passage.",
    ],
    keyFacts: [
      {
        title: "Main idea vs detail",
        statement:
          "The main idea covers the whole passage; details support it.",
      },
      {
        title: "Inference",
        statement:
          "An inference combines what the text says with what you already know — it is never stated word for word.",
      },
      {
        title: "Context clues",
        statement:
          "Surrounding words, examples and contrasts reveal an unfamiliar word's meaning.",
      },
    ],
    workedExample: {
      problem:
        "Read: 'Juma woke up late. He ran all the way to school, arriving just as the bell rang.' What can you infer?",
      steps: [
        "'Woke up late' plus 'ran all the way' plus 'arriving just as the bell rang' are the clues.",
        "Combining them: Juma nearly missed the start of school because he overslept.",
        "The passage never says this directly, so it is an inference, not a stated fact.",
      ],
      answer: "Juma nearly missed the start of school.",
    },
    commonMistakes: [
      "Choosing an answer that is true in real life but not supported by the passage",
      "Picking a detail as the main idea when it is only one part of the passage",
      "Ignoring context clues and guessing word meanings randomly",
    ],
    realLifeLink:
      "Comprehension is tested in every subject's exam — from English passages to science reports — and the same skills help you follow instructions and news articles accurately.",
  },
  principles: [
    {
      kind: "definition",
      title: "Inference",
      statement:
        "An inference is a reasoned conclusion drawn from evidence in a text together with prior knowledge.",
    },
    {
      kind: "principle",
      title: "Evidence-based answers",
      statement:
        "Every comprehension answer must be supported by words in the passage, not by outside assumptions.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-comp-1",
      "foundation",
      "What is the main idea of a passage about how bees make honey and why it matters to farmers?",
      mcq(
        [
          "Bees are insects found in gardens",
          "How bees produce honey and its value to farming",
          "One day a bee collected nectar",
          "Farmers should keep many beehives",
        ],
        1,
      ),
      "How bees produce honey and its value to farming",
      [
        "The main idea covers the whole passage — both how honey is made and why it matters.",
      ],
    ),
    q1(
      "kcse-f1-eng-comp-2",
      "standard",
      "In the sentence 'Despite the heavy rain, the match continued', what does 'despite' tell you?",
      mcq(
        [
          "The rain caused the match to stop",
          "The match continued even though it rained heavily",
          "The match was played before the rain",
          "The players enjoyed the rain",
        ],
        1,
      ),
      "The match continued even though it rained heavily",
      [
        "'Despite' introduces a contrast: rain happened, but the match went on.",
      ],
    ),
    bq({
      key: "kcse-f1-eng-comp-3",
      difficulty: "advanced",
      prompt:
        "Read: 'Neema studied every evening, but she still failed the test. Her teacher suggested she ask questions in class instead of only reading notes.' What can you infer about Neema's study method?",
      answer: text([
        "She studied alone from notes without asking questions",
        "She relied on notes and private study rather than class interaction",
      ]),
      finalAnswer:
        "Neema studied from notes alone and did not ask questions in class.",
      steps: [
        [
          "Clues: she 'studied every evening' and the teacher suggested she 'ask questions in class instead of only reading notes'.",
          "The word 'instead' shows a contrast between her old method and the suggested new one.",
          "M1",
        ],
        [
          "So she relied on reading notes privately and rarely asked questions in class.",
          "The inference combines the study pattern with the teacher's suggestion.",
          "A1",
        ],
      ],
      notes: [
        "Accept answers mentioning notes, private study or lack of class questions.",
      ],
    }),
    q1(
      "kcse-f1-eng-comp-4",
      "standard",
      "A word meaning can often be deduced from context. In 'The drought made the land parched and cracked', 'parched' most nearly means:",
      mcq(["frozen", "very dry", "flooded", "green"], 1),
      "very dry",
      [
        "Context clues: 'drought' and 'cracked' both point to dryness, so 'parched' means very dry.",
      ],
    ),
  ],
});

const sentenceWriting = makeConcept({
  slug: "sentence-and-paragraph-writing",
  title: "Sentence and paragraph construction",
  summary:
    "Build grammatically correct sentences and organise them into coherent paragraphs.",
  lesson: {
    objectives: [
      "Write complete sentences with a subject and predicate",
      "Join ideas correctly with conjunctions and punctuation",
      "Organise sentences into a paragraph with a topic sentence",
    ],
    explanation: [
      "A complete sentence needs a subject (who or what) and a predicate (what is said about it): 'The farmer (subject) harvested the maize (predicate).' A sentence fragment like 'Running through the field' is incomplete and should be avoided in formal writing.",
      "Vary sentence length for interest, but keep each sentence focused on one main idea. Use conjunctions to combine short sentences: 'The rain stopped. We went out.' becomes 'The rain stopped, so we went out.' Use a semicolon or full stop — not a comma alone — between two complete sentences.",
      "A paragraph develops one main idea. It usually begins with a topic sentence stating that idea, followed by supporting sentences with examples and details, and ends with a concluding sentence or a link to the next paragraph.",
    ],
    keyFacts: [
      {
        title: "Complete sentence",
        statement: "Subject + predicate; it must express a complete thought.",
      },
      {
        title: "Topic sentence",
        statement:
          "The first sentence of a paragraph states its main idea; the rest support it.",
      },
      {
        title: "Joining sentences",
        statement:
          "Use conjunctions (and, but, so, because) or correct punctuation — never just a comma between two full sentences.",
      },
    ],
    workedExample: {
      problem:
        "Combine into one correct sentence: 'The bus was late. We missed the film.'",
      steps: [
        "Two complete sentences joined by a comma alone would be a comma splice.",
        "Add a conjunction that shows cause: 'so' fits — the lateness caused the missed film.",
        "Result: 'The bus was late, so we missed the film.'",
      ],
      answer: "The bus was late, so we missed the film.",
    },
    commonMistakes: [
      "Comma splices: 'It was hot, we swam' — needs 'so' or a full stop",
      "Sentence fragments presented as complete sentences",
      "Paragraphs with no topic sentence or with several unrelated ideas mixed together",
    ],
    realLifeLink:
      "Clear sentences and paragraphs are the backbone of every exam essay, formal letter and report — examiners award marks for organisation and expression as well as ideas.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sentence",
      statement:
        "A sentence is a group of words expressing a complete thought, containing a subject and a predicate.",
    },
    {
      kind: "principle",
      title: "Paragraph unity",
      statement:
        "Every sentence in a paragraph should support the single main idea stated in the topic sentence.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-write-1",
      "foundation",
      "Which of these is a complete sentence?",
      mcq(
        [
          "Running quickly down the road.",
          "The dog barked loudly at the stranger.",
          "Because it was raining.",
          "Under the big mango tree.",
        ],
        1,
      ),
      "The dog barked loudly at the stranger.",
      [
        "It has a subject ('the dog') and a complete predicate ('barked loudly at the stranger').",
      ],
    ),
    q1(
      "kcse-f1-eng-write-2",
      "standard",
      "Which is the correct way to join: 'She was tired. She finished her work.'",
      mcq(
        [
          "She was tired, she finished her work.",
          "She was tired but she finished her work.",
          "She was tired, but, she finished her work.",
          "She was tired. But she finished her work.",
        ],
        1,
      ),
      "She was tired but she finished her work.",
      [
        "'But' shows contrast; a comma before it is optional and there is no comma splice.",
      ],
    ),
    bq({
      key: "kcse-f1-eng-write-3",
      difficulty: "standard",
      prompt:
        "Write a topic sentence for a paragraph about the importance of reading books.",
      answer: text([
        "Reading books is important because it improves vocabulary, knowledge and imagination.",
        "Books are valuable because they teach us new things and develop our thinking.",
      ]),
      finalAnswer:
        "A topic sentence naming the main idea (importance of reading) with a reason or two.",
      steps: [
        [
          "A topic sentence must state the paragraph's single main idea in one clear sentence.",
          "Identify the focus: why reading books matters.",
          "M1",
        ],
        [
          "It should be general enough to introduce supporting details that follow.",
          "Check it can be developed with examples in the paragraph.",
          "A1",
        ],
      ],
      notes: [
        "Accept any clear sentence stating that reading is important/beneficial.",
      ],
    }),
  ],
});

const informalLetter = makeConcept({
  slug: "informal-letter-writing",
  title: "Informal letter writing",
  summary:
    "Write a well-structured informal letter with correct layout, greeting, body paragraphs and closing.",
  lesson: {
    objectives: [
      "Lay out an informal letter correctly",
      "Choose appropriate greetings and closings for friends and family",
      "Organise the body into paragraphs that answer all the questions",
    ],
    explanation: [
      "An informal letter is written to friends and relatives. The layout is: your address and the date at the top right; the recipient's address on the left below yours; a greeting like 'Dear Mary,' or 'My dear brother,'; the body in paragraphs; a closing such as 'Your friend,' or 'Your loving daughter,' followed by your name.",
      "The body should answer every question asked in the prompt — examiners award marks for addressing all the points. Open with a friendly paragraph (how you are, news), then the main points in order, and end with a warm closing paragraph.",
      "Keep the tone friendly and personal ('How are you? I am fine here'), use contractions naturally, and match the level of formality to the person you are writing to. A letter to your headteacher needs more formality than one to your cousin.",
    ],
    keyFacts: [
      {
        title: "Layout order",
        statement:
          "Writer's address + date → recipient's address → greeting → body → closing → name.",
      },
      {
        title: "Greeting and closing",
        statement:
          "Informal: 'Dear + first name' and 'Your friend/Your loving son' — not 'Dear Sir' or 'Yours faithfully'.",
      },
      {
        title: "Answer all points",
        statement:
          "In exams, check the prompt's questions and make sure each one is answered in the body.",
      },
    ],
    workedExample: {
      problem:
        "Write the opening lines of an informal letter to your friend Achieng inviting her for the holidays.",
      steps: [
        "Start with the addresses and date: your address top right, hers on the left.",
        "Greet her: 'Dear Achieng,'",
        "Open warmly and state the purpose: 'How are you? I am writing to invite you to my home for the December holidays.'",
      ],
      answer:
        "Dear Achieng, How are you? I am fine and hoping you are too. I am writing to invite you to spend the holidays with my family.",
    },
    commonMistakes: [
      "Using formal features ('Dear Sir', 'Yours faithfully') in an informal letter",
      "Forgetting the date or one of the addresses",
      "Leaving out points from the prompt — each unanswered question loses marks",
    ],
    realLifeLink:
      "Letter writing is a compulsory composition skill in KCSE English Paper 1; the same layout works for real invitations, thank-you notes and letters home from school.",
  },
  principles: [
    {
      kind: "convention",
      title: "Informal letter layout",
      statement:
        "Addresses top, greeting, indented or blocked body paragraphs, closing phrase and signature.",
    },
    {
      kind: "principle",
      title: "Purpose and audience",
      statement:
        "The content and tone of a letter must match who it is for and why it is being written.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-letter-1",
      "foundation",
      "Which is the correct order of parts in an informal letter?",
      mcq(
        [
          "Greeting, address, body, date, closing",
          "Address and date, recipient's address, greeting, body, closing and name",
          "Body, greeting, address, closing, date",
          "Closing, address, body, greeting, date",
        ],
        1,
      ),
      "Address and date, recipient's address, greeting, body, closing and name",
      ["This is the standard informal letter layout."],
    ),
    q1(
      "kcse-f1-eng-letter-2",
      "foundation",
      "Which greeting is appropriate for an informal letter to a friend?",
      mcq(
        ["Dear Sir", "Dear Mr Kamau", "Dear Achieng", "To whom it may concern"],
        2,
      ),
      "Dear Achieng",
      ["Informal letters to friends use 'Dear' plus the first name."],
    ),
    bq({
      key: "kcse-f1-eng-letter-3",
      difficulty: "standard",
      prompt:
        "Your friend Otieno has invited you to his birthday. Write the closing two lines of your reply letter accepting the invitation.",
      answer: text([
        "I am looking forward to seeing you. Your friend, [Name]",
        "Thank you for the invitation. I will be there. Your friend, [Name]",
      ]),
      finalAnswer:
        "A warm closing sentence accepting the invitation, then 'Your friend,' and your name.",
      steps: [
        [
          "The closing should be friendly and confirm attendance, matching the informal tone.",
          "Reference the invitation and express pleasure or confirmation.",
          "M1",
        ],
        [
          "Use an informal sign-off like 'Your friend,' followed by the writer's name.",
          "Match the closing to an informal letter to a friend.",
          "A1",
        ],
      ],
      notes: ["Accept 'Your loving friend' or similar warm closings."],
    }),
  ],
});

const literaryGenres = makeConcept({
  slug: "introduction-to-literature",
  title: "Introduction to literary genres",
  summary:
    "Distinguish prose, poetry and drama and recognise their basic features.",
  lesson: {
    objectives: [
      "Define prose, poetry and drama as literary genres",
      "Recognise basic features of each genre in a text",
      "Explain what literature is and why it is studied",
    ],
    explanation: [
      "Literature is imaginative writing that reflects human experience — stories, poems and plays created to entertain, teach or move readers. The three main genres are prose, poetry and drama.",
      "Prose is ordinary written language in sentences and paragraphs — novels, short stories, essays and letters. It is identified by paragraph structure and narrative or argument. Poetry uses rhythm, sound patterns and often line breaks and stanzas; it may rhyme but does not have to. Features include imagery, repetition and compressed, emotional language. Drama is written to be performed: it has characters, dialogue, stage directions and acts or scenes.",
      "When identifying genre, ask: is it written in paragraphs of sentences (prose), arranged in lines and stanzas with rhythm (poetry), or written as speeches and actions for actors (drama)?",
    ],
    keyFacts: [
      {
        title: "Prose",
        statement:
          "Ordinary sentences in paragraphs — novels, stories, essays.",
      },
      {
        title: "Poetry",
        statement: "Lines and stanzas, rhythm and imagery; rhyme optional.",
      },
      {
        title: "Drama",
        statement:
          "Written for performance: dialogue, characters, stage directions.",
      },
    ],
    workedExample: {
      problem:
        "A text has 'ACT ONE, SCENE TWO', character names before speeches, and instructions like 'EXIT, pursued by a bear'. What genre is it?",
      steps: [
        "Acts, scenes, character labels and stage directions are features of plays.",
        "The text is written for actors to perform, not just to read.",
        "Therefore it is drama.",
      ],
      answer: "Drama",
    },
    commonMistakes: [
      "Assuming all poetry rhymes — rhythm and imagery matter more",
      "Calling any story 'poetry' because it is emotional",
      "Ignoring stage directions when identifying a play",
    ],
    realLifeLink:
      "The KCSE literature paper tests novels, poems and plays — recognising the genre quickly helps you apply the right reading strategies for each.",
  },
  principles: [
    {
      kind: "definition",
      title: "Literature",
      statement:
        "Literature is imaginative or creative writing — prose, poetry and drama — that interprets human experience.",
    },
    {
      kind: "definition",
      title: "Drama",
      statement:
        "Drama is literature written in the form of a play, meant to be acted rather than only read.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-eng-lit-1",
      "foundation",
      "A short story written in paragraphs with dialogue between characters is an example of:",
      mcq(["Poetry", "Prose", "Drama", "An essay"], 1),
      "Prose",
      [
        "Ordinary sentences in paragraphs make it prose; it is not written for performance.",
      ],
    ),
    q1(
      "kcse-f1-eng-lit-2",
      "foundation",
      "Which feature most clearly marks a text as poetry?",
      mcq(
        [
          "It has chapters",
          "It is arranged in lines and stanzas with rhythm",
          "It has a list of characters",
          "It is written entirely in prose paragraphs",
        ],
        1,
      ),
      "It is arranged in lines and stanzas with rhythm",
      ["Line breaks, stanzas and rhythm are hallmarks of poetry."],
    ),
    bq({
      key: "kcse-f1-eng-lit-3",
      difficulty: "standard",
      prompt:
        "A text begins: 'SCENE I. A street in Nairobi. Enter JUMA and AKINYI.' It contains speeches and the instruction '(She exits.)'. Identify the genre and give two reasons.",
      answer: text([
        "Drama — it has stage directions and is written for performance",
        "It is a play because of scenes, character names and stage directions",
      ]),
      finalAnswer:
        "Drama, because it has scenes, character labels, dialogue and stage directions written for performance.",
      steps: [
        [
          "Look for performance features: 'SCENE I', character names introducing speeches, and '(She exits.)' stage directions.",
          "Scenes and stage directions exist only in plays.",
          "M1",
        ],
        [
          "Conclude it is drama because the text is written for actors to perform.",
          "Drama is literature meant to be acted.",
          "A1",
        ],
      ],
      notes: ["Accept 'play' as the genre name."],
    }),
  ],
});

/** KCSE Form 1 English seed, kept separate from CBE English grades. */
export const kcseEnglishForm1: GradeSeed = {
  subject: "kcse-english",
  grade: 1,
  strands: [
    {
      slug: "grammar-and-usage",
      title: "Grammar and Usage",
      subStrands: [
        {
          slug: "word-classes",
          title: "Word classes",
          description: "Parts of speech and their functions.",
          concepts: [wordClasses],
        },
        {
          slug: "tenses-agreement",
          title: "Tenses and agreement",
          description: "Verb tenses and subject-verb agreement.",
          concepts: [tensesAgreement, punctuation],
        },
      ],
    },
    {
      slug: "reading",
      title: "Reading and Comprehension",
      subStrands: [
        {
          slug: "comprehension-skills",
          title: "Comprehension skills",
          description: "Main idea, inference and vocabulary in context.",
          concepts: [comprehension],
        },
      ],
    },
    {
      slug: "writing",
      title: "Writing and Composition",
      subStrands: [
        {
          slug: "sentence-paragraph",
          title: "Sentence and paragraph",
          description: "Sentence construction and paragraph organisation.",
          concepts: [sentenceWriting],
        },
        {
          slug: "letter-writing",
          title: "Letter writing",
          description: "Informal letter layout and content.",
          concepts: [informalLetter],
        },
        ...kcseEnglishF1WritingExtras,
      ],
    },
    {
      slug: "literature",
      title: "Literature",
      subStrands: [
        {
          slug: "literary-genres",
          title: "Literary genres",
          description: "Prose, poetry and drama.",
          concepts: [literaryGenres],
        },
        ...kcseEnglishF1LiteratureExtras,
      ],
    },
    ...kcseEngF1ExpandA,
    ...kcseEngF1ExpandB,
  ],
};
