import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, passage, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 English — expansion A.
 * Deeper grammar revision (articles & quantifiers, clauses &
 * sentence transformation), summary & précis writing, comprehension
 * strategies, poetry analysis, directed writing and formal/informal
 * letters & reports. Keys: kceng3-a-*. ~140 questions. */

/* ------------------------------------------------------------------ */
/* Concept 1: Articles, determiners and quantifiers                    */
/* ------------------------------------------------------------------ */

const articlesQuantifiers = makeConcept({
  slug: "articles-determiners-and-quantifiers",
  title: "Articles, determiners and quantifiers",
  summary:
    "Choose the correct article, determiner and quantifier for countable and uncountable nouns in formal and informal English.",
  lesson: {
    objectives: [
      "Choose a, an, the or no article correctly",
      "Distinguish countable from uncountable noun quantifiers (much/many, little/few)",
      "Use quantifiers and determiners with correct subject-verb agreement",
    ],
    explanation: [
      "Articles signal whether a noun is specific or general. 'A/an' introduces a singular countable noun for the first time ('a book'); 'an' precedes vowel sounds, so it is 'an hour' and 'an umbrella' but 'a university' and 'a one-way street'. 'The' marks a noun the reader already knows, something unique ('the sun', 'the president') or one already mentioned. Plural and uncountable nouns used generally take no article: 'Students work hard', 'Water is essential'.",
      "Quantifiers measure amount. 'Much', 'little' and 'a little' go with uncountable nouns ('much water', 'a little sugar'); 'many', 'few' and 'a few' go with countable plurals ('many books', 'a few friends'). 'Few' and 'little' carry a negative sense (almost none); 'a few' and 'a little' are positive (some, but not many). 'Some' appears in affirmative statements and 'any' in questions and negatives, though 'some' is used in polite offers and requests ('Would you like some tea?').",
      "Determiners like 'each', 'every', 'either', 'neither', 'both' and 'all' control meaning and agreement. 'Each' and 'every' take singular verbs, but only 'each' can stand before 'of' ('each of the students'). Phrases such as 'a number of' take a plural verb while 'the number of' takes a singular verb: 'A number of students were absent' but 'The number of students has risen'.",
    ],
    keyFacts: [
      {
        title: "Article choice",
        statement:
          "a/an = first mention, singular countable; the = specific/unique; no article = general plural or uncountable.",
      },
      {
        title: "Quantifier pairs",
        statement:
          "much/little/a little → uncountable; many/few/a few → countable plural. Few/little = negative; a few/a little = positive.",
      },
      {
        title: "Tricky agreement",
        statement:
          "each/every + singular verb; 'a number of' + plural verb; 'the number of' + singular verb.",
      },
      {
        title: "Vowel sounds",
        statement:
          "'An' before vowel sounds: an hour, an MBA — but 'a' before consonant sounds: a university, a European.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct words: '___ number of students in Form Four ___ increased this year.'",
      steps: [
        "'The number of' is treated as a singular subject.",
        "Use the singular verb 'has increased' (or 'has' form).",
      ],
      answer: "The ... has",
    },
    commonMistakes: [
      "Using 'an' before consonant sounds: 'an university' should be 'a university'",
      "Using 'much' with countable nouns: 'much students' should be 'many students'",
      "Confusing 'few' and 'a few' — 'few' means almost none",
      "Writing 'every of the students' — use 'each of' instead",
    ],
    realLifeLink:
      "Quantifiers appear in reports, news articles and everyday requests — 'Could you give me a little more time?' — and choosing them correctly keeps writing precise.",
  },
  principles: [
    {
      kind: "convention",
      title: "Article rules",
      statement:
        "Use a/an for first mention of singular countable nouns, the for specific or unique nouns, and no article for general plurals and uncountables.",
    },
    {
      kind: "convention",
      title: "Quantifier-noun agreement",
      statement:
        "Much/little pair with uncountable nouns; many/few with countable plurals; the choice of few vs a few changes the meaning.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-art-01",
      "foundation",
      "Complete: '___ sun rises in the east.'",
      mcq(["A", "An", "The", "No article"], 2),
      "The",
      ["'Sun' is unique, so it takes the definite article 'the'."],
    ),
    q1(
      "kceng3-a-art-02",
      "foundation",
      "Complete: 'She bought ___ orange and ate it.'",
      mcq(["a", "an", "the", "two"], 1),
      "an",
      ["'Orange' is singular countable beginning with a vowel sound — 'an'."],
    ),
    q1(
      "kceng3-a-art-03",
      "foundation",
      "Choose the correct sentence.",
      mcq(
        [
          "The water is essential for life.",
          "A water is essential for life.",
          "Water is essential for life.",
          "An water is essential for life.",
        ],
        2,
      ),
      "Water is essential for life.",
      ["Uncountable nouns used generally take no article."],
    ),
    q1(
      "kceng3-a-art-04",
      "foundation",
      "Complete: 'How ___ sugar do we need for the tea?'",
      mcq(["many", "much", "few", "several"], 1),
      "much",
      ["'Sugar' is uncountable, so use 'much'."],
    ),
    q1(
      "kceng3-a-art-05",
      "foundation",
      "Complete: '___ students passed the examination.'",
      mcq(["Much", "Many", "Little", "Less"], 1),
      "Many",
      ["'Students' is countable plural — 'many'."],
    ),
    q1(
      "kceng3-a-art-06",
      "foundation",
      "Complete: 'I have ___ good friends in Nakuru.'",
      mcq(["few", "a few", "little", "a little"], 1),
      "a few",
      [
        "'A few' gives a positive sense of 'some'; 'few' would mean almost none.",
      ],
    ),
    q1(
      "kceng3-a-art-07",
      "foundation",
      "Complete the question: 'Is there ___ milk left in the fridge?'",
      mcq(["some", "any", "much", "a"], 1),
      "any",
      ["'Any' is used in questions with uncountable nouns."],
    ),
    q1(
      "kceng3-a-art-08",
      "standard",
      "Complete: 'We have ___ time before the bus leaves; we must hurry.'",
      mcq(["a little", "little", "few", "a few"], 1),
      "little",
      ["'Little' (without 'a') means almost none — the context shows urgency."],
    ),
    q1(
      "kceng3-a-art-09",
      "standard",
      "Complete: 'Could you give me ___ more salt, please?'",
      mcq(["little", "a little", "few", "fewer"], 1),
      "a little",
      ["'A little more' is a polite positive request — 'salt' is uncountable."],
    ),
    q1(
      "kceng3-a-art-10",
      "standard",
      "Complete: '___ of the students was absent today.'",
      mcq(["Every", "Each", "All", "Both"], 1),
      "Each",
      ["'Each of' takes a singular verb; 'every' cannot be used with 'of'."],
    ),
    q1(
      "kceng3-a-art-11",
      "standard",
      "Complete: 'There were ___ people at the meeting; the hall was nearly empty.'",
      mcq(["a few", "few", "the few", "many"], 1),
      "few",
      ["'Few' means almost none, matching 'nearly empty'."],
    ),
    q1(
      "kceng3-a-art-12",
      "standard",
      "Complete: '___ rich should help ___ poor.' (Choose the best option.)",
      mcq(
        [
          "A rich / a poor",
          "Rich / poor",
          "The rich / the poor",
          "Some rich / any poor",
        ],
        2,
      ),
      "The rich / the poor",
      [
        "Adjectives used as nouns for groups take 'the': the rich, the poor, the elderly.",
      ],
    ),
    q1(
      "kceng3-a-art-13",
      "standard",
      "Complete: 'He gave me ___ useful advice.'",
      mcq(["a", "an", "some", "many"], 2),
      "some",
      ["'Advice' is uncountable — 'some' fits; 'a/an/many' cannot precede it."],
    ),
    q1(
      "kceng3-a-art-14",
      "standard",
      "Complete: '___ children enjoy playing football.'",
      mcq(["Every", "Each", "Most", "Neither"], 2),
      "Most",
      ["'Most children' means the majority; 'every/each' need singular nouns."],
    ),
    q1(
      "kceng3-a-art-15",
      "standard",
      "Complete: 'I need ___ information about the course.'",
      mcq(["a", "an", "some", "many"], 2),
      "some",
      [
        "'Information' is uncountable — 'some' is correct; 'a/an/many' are wrong.",
      ],
    ),
    q1(
      "kceng3-a-art-16",
      "advanced",
      "Complete: '___ number of students in the school ___ increased this year.'",
      mcq(["A ... have", "The ... has", "A ... has", "The ... have"], 1),
      "The ... has",
      ["'The number of' is singular → 'has'; 'a number of' would take 'have'."],
    ),
    q1(
      "kceng3-a-art-17",
      "advanced",
      "Complete: 'He is ___ university student.'",
      mcq(["an", "a", "the", "no article"], 1),
      "a",
      ["'University' starts with a consonant SOUND (/juː/), so use 'a'."],
    ),
    q1(
      "kceng3-a-art-18",
      "advanced",
      "Complete: '___ progress has been made this year.'",
      mcq(["Many", "Much", "Few", "Several"], 1),
      "Much",
      ["'Progress' is uncountable — 'much progress'."],
    ),
    q1(
      "kceng3-a-art-19",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "Hardly any students attended the lecture.",
          "Hardly some students attended the lecture.",
          "Hardly much students attended the lecture.",
          "Hardly many student attended the lecture.",
        ],
        0,
      ),
      "Hardly any students attended the lecture.",
      ["'Hardly' is negative, so it takes 'any' + plural countable noun."],
    ),
    q1(
      "kceng3-a-art-20",
      "advanced",
      "Complete: '___ of the two brothers lives in Mombasa.'",
      mcq(["Both", "Either", "Neither", "All"], 2),
      "Neither",
      [
        "'Neither of the two' is singular and means 'not one'; 'either' would need 'either ... or'.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: Clauses and sentence transformation                       */
/* ------------------------------------------------------------------ */

const clausesTransformation = makeConcept({
  slug: "clauses-and-sentence-transformation",
  title: "Clauses and sentence transformation",
  summary:
    "Identify and use noun, adjective and adverb clauses; combine and transform sentences between simple, compound and complex forms.",
  lesson: {
    objectives: [
      "Identify clause types: noun, adjective (relative) and adverb clauses",
      "Choose correct relative pronouns and conjunctions",
      "Transform sentences between simple, compound and complex structures",
    ],
    explanation: [
      "A clause contains a subject and a verb. An independent (main) clause can stand alone; a dependent clause cannot. Noun clauses act as subjects or objects ('I know that he is honest'); adjective clauses describe nouns and are introduced by relative pronouns (who, which, whose, where, when); adverb clauses modify verbs and begin with subordinators like because, although, if, when, since.",
      "Relative pronouns must match their antecedent: 'who/whom' for people, 'which/that' for things, 'whose' for possession, 'where' for places and 'when' for times. Defining clauses are essential and take no commas; non-defining clauses add extra information and MUST be set off by commas: 'My brother, who lives in Kisumu, is a doctor.'",
      "Sentence transformation means changing structure without changing meaning. Simple → compound: join two clauses with and/but/so. Simple → complex: turn a phrase into a clause ('On seeing the dog' → 'When he saw the dog'). Compound → complex: replace a coordinating conjunction with a subordinator ('He was tired, so he slept' → 'Because he was tired, he slept'). Changing voice or degree also counts as transformation.",
    ],
    keyFacts: [
      {
        title: "Clause types",
        statement:
          "Noun clause = subject/object; adjective clause = describes a noun; adverb clause = modifies a verb.",
      },
      {
        title: "Relative pronouns",
        statement:
          "who/whom (people), which/that (things), whose (possession), where (place), when (time), why (reason).",
      },
      {
        title: "Comma rule",
        statement:
          "Non-defining (extra information) clauses need commas; defining clauses do not.",
      },
      {
        title: "Transformation",
        statement:
          "Simple = one clause; compound = two main clauses + conjunction; complex = main + dependent clause.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite as one sentence beginning with 'Although': 'She was very tired. She finished her homework.'",
      steps: [
        "'Although' introduces a concession — put the first idea in the subordinate clause.",
        "Result: 'Although she was very tired, she finished her homework.'",
      ],
      answer: "Although she was very tired, she finished her homework.",
    },
    commonMistakes: [
      "Omitting commas around non-defining relative clauses",
      "Using 'which' for people — use 'who'",
      "Changing the meaning when transforming: 'because' and 'so' are not interchangeable freely",
      "Writing 'the man which came' — use 'who' or 'that' for people",
    ],
    realLifeLink:
      "Complex sentences make formal writing precise — reports, essays and letters all rely on clauses to pack meaning into clear structures.",
  },
  principles: [
    {
      kind: "definition",
      title: "Clause",
      statement:
        "A clause is a group of words containing a subject and a verb; dependent clauses cannot stand alone.",
    },
    {
      kind: "convention",
      title: "Sentence transformation",
      statement:
        "Transformations must preserve meaning — only the grammatical structure changes.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-cls-01",
      "foundation",
      "What is a clause?",
      mcq(
        [
          "A group of words with a subject and a verb",
          "Any group of words expressing an idea",
          "A sentence without a verb",
          "A phrase beginning with a preposition",
        ],
        0,
      ),
      "A group of words with a subject and a verb",
      ["Every clause must contain both a subject and a verb."],
    ),
    q1(
      "kceng3-a-cls-02",
      "foundation",
      "In 'Because it was raining, we stayed home', the clause 'because it was raining' is a(n):",
      mcq(
        ["noun clause", "adjective clause", "adverb clause", "main clause"],
        2,
      ),
      "adverb clause",
      [
        "It modifies the verb 'stayed' and begins with the subordinator 'because'.",
      ],
    ),
    q1(
      "kceng3-a-cls-03",
      "foundation",
      "Complete: 'The girl ___ won the prize is my sister.'",
      mcq(["which", "who", "whose", "whom"], 1),
      "who",
      ["'Who' refers to a person as subject of the relative clause."],
    ),
    q1(
      "kceng3-a-cls-04",
      "foundation",
      "Complete: 'This is the book ___ I told you about.'",
      mcq(["who", "whose", "which", "whom"], 2),
      "which",
      ["'Book' is a thing — use 'which' (or 'that')."],
    ),
    q1(
      "kceng3-a-cls-05",
      "foundation",
      "Complete: 'The woman ___ car was stolen reported it to the police.'",
      mcq(["who", "which", "whose", "whom"], 2),
      "whose",
      ["'Whose' shows possession — the car belongs to the woman."],
    ),
    q1(
      "kceng3-a-cls-06",
      "foundation",
      "Combine using 'and': 'John sang. Mary danced.'",
      mcq(
        [
          "John sang and Mary danced.",
          "John sang but Mary danced.",
          "Although John sang, Mary danced.",
          "John sang, Mary danced.",
        ],
        0,
      ),
      "John sang and Mary danced.",
      ["Two main clauses joined by 'and' form a compound sentence."],
    ),
    q1(
      "kceng3-a-cls-07",
      "foundation",
      "In 'I know that he is honest', 'that he is honest' functions as a:",
      mcq(
        ["adverb clause", "adjective clause", "noun clause", "relative clause"],
        2,
      ),
      "noun clause",
      ["It acts as the object of 'know' — a noun clause."],
    ),
    q1(
      "kceng3-a-cls-08",
      "foundation",
      "Which word introduces a reason clause?",
      mcq(["although", "because", "unless", "while"], 1),
      "because",
      ["'Because' introduces a clause giving a reason."],
    ),
    q1(
      "kceng3-a-cls-09",
      "standard",
      "Which sentence punctuates the non-defining clause correctly?",
      mcq(
        [
          "My brother who lives in Kisumu is a doctor.",
          "My brother, who lives in Kisumu, is a doctor.",
          "My brother, who lives in Kisumu is a doctor.",
          "My brother who lives in Kisumu, is a doctor.",
        ],
        1,
      ),
      "My brother, who lives in Kisumu, is a doctor.",
      ["Non-defining clauses giving extra information need a pair of commas."],
    ),
    q1(
      "kceng3-a-cls-10",
      "standard",
      "Complete: 'The teacher to ___ I spoke was very kind.'",
      mcq(["who", "whom", "whose", "which"], 1),
      "whom",
      [
        "After a preposition ('to'), the object form 'whom' is used for a person.",
      ],
    ),
    q1(
      "kceng3-a-cls-11",
      "standard",
      "Complete: 'This is the school ___ my father studied.'",
      mcq(["which", "where", "when", "whose"], 1),
      "where",
      ["'Where' refers to a place — the school is where he studied."],
    ),
    q1(
      "kceng3-a-cls-12",
      "standard",
      "Complete: 'I remember the day ___ we first met.'",
      mcq(["which", "where", "when", "whose"], 2),
      "when",
      ["'When' refers to a time — 'the day' is a time expression."],
    ),
    q1(
      "kceng3-a-cls-13",
      "standard",
      "Combine into one complex sentence: 'She was tired. She finished her homework.' (Use 'although')",
      mcq(
        [
          "She was tired and she finished her homework.",
          "Although she was tired, she finished her homework.",
          "She was tired but she finished her homework.",
          "Being tired, she finished her homework.",
        ],
        1,
      ),
      "Although she was tired, she finished her homework.",
      ["'Although' makes the first clause dependent — a complex sentence."],
    ),
    q1(
      "kceng3-a-cls-14",
      "standard",
      "A complex sentence contains:",
      mcq(
        [
          "two main clauses joined by a conjunction",
          "one main clause and at least one dependent clause",
          "only one clause with no verb",
          "three or more main clauses",
        ],
        1,
      ),
      "one main clause and at least one dependent clause",
      ["Complex = independent + dependent clause."],
    ),
    q1(
      "kceng3-a-cls-15",
      "standard",
      "Rewrite as a complex sentence: 'He was late. He missed the bus.' (Use 'because')",
      mcq(
        [
          "He was late because he missed the bus.",
          "Because he was late, he missed the bus.",
          "He was late, so he missed the bus.",
          "Being late, he missed the bus.",
        ],
        1,
      ),
      "Because he was late, he missed the bus.",
      ["'Because' attaches the reason clause to the main clause."],
    ),
    q1(
      "kceng3-a-cls-16",
      "standard",
      "Complete the noun clause: 'I wonder ___ he will come.'",
      mcq(["that", "if", "what", "which"], 1),
      "if",
      ["In indirect questions 'if/whether' introduces the noun clause."],
    ),
    q1(
      "kceng3-a-cls-17",
      "advanced",
      "Transform into one sentence beginning with 'Having finished': 'He finished his work. He went home.'",
      mcq(
        [
          "Finished his work, he went home.",
          "Having finished his work, he went home.",
          "He finished his work having gone home.",
          "Having finished, went home he.",
        ],
        1,
      ),
      "Having finished his work, he went home.",
      [
        "'Having + participle' reduces the first clause — the subject 'he' must be the doer of both actions.",
      ],
    ),
    q1(
      "kceng3-a-cls-18",
      "advanced",
      "Choose the correct relative pronoun: 'The man ___ you met yesterday is my uncle.'",
      mcq(["who", "whom", "whose", "which"], 1),
      "whom",
      ["'Whom' is the object of 'met' — you met the man."],
    ),
    q1(
      "kceng3-a-cls-19",
      "advanced",
      "Rewrite 'If you study hard, you will pass' as a sentence beginning with 'Provided that':",
      mcq(
        [
          "Provided that you study hard, you will pass.",
          "Provided that you studied hard, you would pass.",
          "Provided you studying hard, you will pass.",
          "Provided that you will study hard, you pass.",
        ],
        0,
      ),
      "Provided that you study hard, you will pass.",
      ["'Provided that' replaces 'if' and keeps the same tenses."],
    ),
    q1(
      "kceng3-a-cls-20",
      "advanced",
      "Identify the sentence type: 'Although it rained heavily, the match continued.'",
      mcq(
        [
          "simple sentence",
          "compound sentence",
          "complex sentence",
          "compound-complex sentence",
        ],
        2,
      ),
      "complex sentence",
      [
        "One main clause ('the match continued') + one dependent clause ('although it rained heavily').",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 3: Summary and précis writing                               */
/* ------------------------------------------------------------------ */

const summaryPrecise = makeConcept({
  slug: "summary-and-precision-writing",
  title: "Summary and précis writing",
  summary:
    "Write accurate one-third-length summaries in your own words, preserving the original meaning and sequence.",
  lesson: {
    objectives: [
      "Apply the rules of summary writing: main points only, own words, correct length",
      "Identify which details to omit and which to keep",
      "Recognise common summary errors: examples, opinions, quotations, wrong tense",
    ],
    explanation: [
      "A summary condenses a passage to about one-third of its original length, keeping only the main points in the order they appear. The writer must use their own words wherever possible, change the tense to the present (unless the topic requires otherwise), and avoid first-person comments, examples, illustrations and direct quotations.",
      "To find the main points, read the passage once for the general idea, then identify the topic sentence of each paragraph — usually the first or last sentence. Supporting sentences that give examples, statistics, explanations or opinions are usually omitted. If the passage has a clear sequence (a process, an argument, a narrative), the summary must keep that sequence.",
      "A précis is a denser, more formal version of a summary: it preserves the original's line of thought almost sentence-for-sentence and may be slightly longer, but it still uses your own words and adds no personal comment. In KCSE comprehension, the summary question usually specifies the number of words and asks for points 'in your own words' — obey both.",
    ],
    keyFacts: [
      {
        title: "Length",
        statement:
          "A summary is about one-third the length of the original passage.",
      },
      {
        title: "Own words",
        statement:
          "Rephrase rather than copy; direct quotation and examples are not allowed unless asked.",
      },
      {
        title: "Tense",
        statement:
          "Summaries are written in the present tense even when the passage is in the past.",
      },
      {
        title: "Sequence",
        statement: "Keep the order of ideas — do not rearrange the argument.",
      },
    ],
    workedExample: {
      problem:
        "Passage: 'Corruption wastes public money. For example, in 2019 a hospital paid KSh 2 million for drugs worth KSh 200,000. Officials pocketed the difference.' Write the main point only.",
      steps: [
        "Topic sentence: corruption wastes public money.",
        "The drug-price example is supporting detail — omit it.",
      ],
      answer: "Corruption wastes public money.",
    },
    commonMistakes: [
      "Copying whole sentences from the passage instead of paraphrasing",
      "Including examples, statistics or personal opinions",
      "Keeping the past tense when the rules require the present",
      "Exceeding the word limit or writing too short to cover all main points",
    ],
    realLifeLink:
      "Summarising is the core skill of report writing, minutes of meetings and précis exams — condensing without losing meaning is a workplace essential.",
  },
  principles: [
    {
      kind: "convention",
      title: "Summary rules",
      statement:
        "One-third length, own words, present tense, main points only, original sequence — no examples or opinions.",
    },
    {
      kind: "principle",
      title: "Fidelity",
      statement:
        "A summary must preserve the author's meaning exactly; compression must never distort.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-sum-01",
      "foundation",
      "A summary should be roughly what fraction of the original passage?",
      mcq(["one-half", "one-third", "one-quarter", "the same length"], 1),
      "one-third",
      ["Standard rule: condense to about one-third of the original length."],
    ),
    q1(
      "kceng3-a-sum-02",
      "foundation",
      "A summary must be written in:",
      mcq(
        [
          "the first person",
          "the past tense",
          "your own words",
          "direct quotations",
        ],
        2,
      ),
      "your own words",
      ["Summaries must paraphrase — copying sentences is not allowed."],
    ),
    q1(
      "kceng3-a-sum-03",
      "foundation",
      "Which of these should be OMITTED from a summary?",
      mcq(
        [
          "the main idea",
          "a supporting example",
          "the sequence of events",
          "the conclusion",
        ],
        1,
      ),
      "a supporting example",
      ["Examples and illustrations are supporting detail, not main points."],
    ),
    q1(
      "kceng3-a-sum-04",
      "foundation",
      "The tense normally used in a summary is:",
      mcq(["past", "future", "present", "any tense"], 2),
      "present",
      [
        "Summaries are written in the present tense unless the topic demands otherwise.",
      ],
    ),
    q1(
      "kceng3-a-sum-05",
      "foundation",
      "Which is NOT allowed in a summary?",
      mcq(
        [
          "main points",
          "your own words",
          "personal opinions",
          "the original sequence",
        ],
        2,
      ),
      "personal opinions",
      [
        "A summary reports the passage's ideas — it adds no comment of your own.",
      ],
    ),
    q1(
      "kceng3-a-sum-06",
      "foundation",
      "What is the topic sentence of a paragraph?",
      mcq(
        [
          "the last sentence always",
          "the sentence stating the main idea of the paragraph",
          "any example given",
          "the shortest sentence",
        ],
        1,
      ),
      "the sentence stating the main idea of the paragraph",
      [
        "It is usually the first or last sentence and carries the paragraph's main point.",
      ],
    ),
    q1(
      "kceng3-a-sum-07",
      "foundation",
      "Passage: 'The Mau Mau uprising (1952–1960) was a key event in Kenya's history. It forced the colonial government to introduce reforms.' The main point is:",
      mcq(
        [
          "the dates of the uprising",
          "the uprising was a key event that forced reforms",
          "Kenya has a long history",
          "the colonial government was strong",
        ],
        1,
      ),
      "the uprising was a key event that forced reforms",
      [
        "The dates are detail; the main point links the uprising to the reforms.",
      ],
    ),
    q1(
      "kceng3-a-sum-08",
      "standard",
      "Passage: 'Exercise improves health. It strengthens the heart, builds muscle and reduces stress. Doctors recommend at least thirty minutes daily.' Choose the correct summary.",
      mcq(
        [
          "Exercise strengthens the heart and builds muscle for thirty minutes daily.",
          "Exercise improves health in several ways, so doctors recommend it daily.",
          "Doctors recommend thirty minutes of exercise every day for the heart.",
          "Exercise reduces stress and is recommended by all doctors.",
        ],
        1,
      ),
      "Exercise improves health in several ways, so doctors recommend it daily.",
      [
        "Only option 2 keeps the main idea (health benefits + recommendation) without copying detail.",
      ],
    ),
    q1(
      "kceng3-a-sum-09",
      "standard",
      "Which sentence in a summary is an ERROR? 'The writer says poetry is difficult. I think he is wrong. Poets use complex language.'",
      mcq(
        [
          "The writer says poetry is difficult.",
          "I think he is wrong.",
          "Poets use complex language.",
          "Poetry is described as difficult.",
        ],
        1,
      ),
      "I think he is wrong.",
      ["Personal opinion has no place in a summary."],
    ),
    q1(
      "kceng3-a-sum-10",
      "standard",
      "Passage (past tense): 'The company introduced a new policy last year. It reduced working hours.' The correct summary tense is:",
      mcq(
        [
          "The company introduced... and it reduced...",
          "The company has introduced... and it has reduced...",
          "The company introduces... and it reduces...",
          "The company will introduce... and it will reduce...",
        ],
        2,
      ),
      "The company introduces... and it reduces...",
      ["Summaries shift to the present tense: 'introduces' and 'reduces'."],
    ),
    q1(
      "kceng3-a-sum-11",
      "standard",
      "Which of these is a DIRECT QUOTATION wrongly kept in a summary? 'The report states that revenue grew by 20%.'",
      mcq(
        ["revenue grew by 20%", "the report states", "states that", "grew by"],
        0,
      ),
      "revenue grew by 20%",
      ["Quoted wording must be paraphrased in a summary."],
    ),
    q1(
      "kceng3-a-sum-12",
      "standard",
      "A précis differs from a summary mainly because a précis:",
      mcq(
        [
          "is always shorter",
          "follows the original's line of thought more closely",
          "allows personal opinions",
          "uses the first person",
        ],
        1,
      ),
      "follows the original's line of thought more closely",
      [
        "A précis compresses faithfully and nearly clause-by-clause; a summary is freer.",
      ],
    ),
    q1(
      "kceng3-a-sum-13",
      "standard",
      "In summarising a procedure (how to do something), what must be preserved?",
      mcq(
        [
          "the writer's opinions",
          "the order of the steps",
          "all examples given",
          "the statistics mentioned",
        ],
        1,
      ),
      "the order of the steps",
      ["Sequence matters in procedural passages — steps cannot be rearranged."],
    ),
    q1(
      "kceng3-a-sum-14",
      "advanced",
      "Passage: 'Although mobile phones have transformed communication, they have also created new problems such as distraction and addiction.' The best summary keeps the contrast by:",
      mcq(
        [
          "dropping the second clause as a detail",
          "retaining both the benefit and the drawback",
          "listing only the problems",
          "turning it into a question",
        ],
        1,
      ),
      "retaining both the benefit and the drawback",
      ["'Although' signals a contrast — both sides are main points."],
    ),
    q1(
      "kceng3-a-sum-15",
      "advanced",
      "Which sentence would you DELETE when summarising? 'Kenya's tea industry employs thousands. For instance, at the Kericho estates workers pick over two billion kilograms of leaves yearly.'",
      mcq(
        [
          "Kenya's tea industry employs thousands.",
          "For instance, at the Kericho estates workers pick over two billion kilograms of leaves yearly.",
          "Both sentences",
          "Neither sentence",
        ],
        1,
      ),
      "For instance, at the Kericho estates workers pick over two billion kilograms of leaves yearly.",
      ["'For instance' marks an example — supporting detail."],
    ),
    bq({
      key: "kceng3-a-sum-16",
      difficulty: "advanced",
      prompt:
        "Passage: 'Reading improves vocabulary and concentration. A 2018 study found that students who read for twenty minutes daily scored 15% higher in comprehension tests. Schools should therefore schedule daily reading time.'\n\nIn not more than 25 words, summarise the passage.",
      answer: text([
        "Reading improves vocabulary and concentration, so schools should schedule daily reading time.",
        "Reading improves vocabulary and concentration and should be scheduled daily in schools.",
        "Daily reading improves vocabulary and concentration, so schools should timetable it.",
      ]),
      finalAnswer:
        "Reading improves vocabulary and concentration, so schools should schedule daily reading time.",
      steps: [
        [
          "Main points: benefits of reading + the recommendation that schools timetable it.",
          "The 15% statistic is supporting evidence — omit it.",
          "M1",
        ],
        [
          "Write in your own words, present tense, under 25 words.",
          "Summary rules: own words, present tense, ~1/3 length.",
          "A1",
        ],
      ],
      notes: [
        "Accept any accurate summary under 25 words that keeps both main points.",
      ],
    }),
    q1(
      "kceng3-a-sum-17",
      "standard",
      "The best place to look for a paragraph's main idea is usually:",
      mcq(
        [
          "the middle sentence",
          "the first or last sentence",
          "the longest sentence",
          "any quoted sentence",
        ],
        1,
      ),
      "the first or last sentence",
      ["Topic sentences commonly open or close a paragraph."],
    ),
    q1(
      "kceng3-a-sum-18",
      "foundation",
      "Why must a summary keep the original sequence of ideas?",
      mcq(
        [
          "to make it longer",
          "because rearranging could change the meaning or logic",
          "because teachers require it randomly",
          "to include more detail",
        ],
        1,
      ),
      "because rearranging could change the meaning or logic",
      ["Order preserves the author's argument and cause-effect links."],
    ),
    q1(
      "kceng3-a-sum-19",
      "advanced",
      "A student wrote: 'The passage says doctors are useless.' The original: 'Some doctors failed to diagnose the rare disease.' The summary error is:",
      mcq(
        [
          "correct use of the past tense",
          "exaggeration that distorts the author's claim",
          "too few words",
          "use of 'doctors' instead of 'physicians'",
        ],
        1,
      ),
      "exaggeration that distorts the author's claim",
      [
        "Summaries must be faithful — 'some doctors failed' is not 'doctors are useless'.",
      ],
    ),
    q1(
      "kceng3-a-sum-20",
      "advanced",
      "Which is the correct order for writing a summary?",
      mcq(
        [
          "write, then read",
          "read for detail, then copy sentences",
          "read for the main idea, identify topic sentences, then paraphrase the main points",
          "summarise first, read later",
        ],
        2,
      ),
      "read for the main idea, identify topic sentences, then paraphrase the main points",
      ["Read → locate topic sentences → paraphrase main points in order."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Comprehension strategies                                 */
/* ------------------------------------------------------------------ */

const comprehensionStrategies = makeConcept({
  slug: "comprehension-strategies",
  title: "Comprehension strategies",
  summary:
    "Apply skimming, scanning, inference, deduction and contextual vocabulary skills to understand and answer questions on unseen passages.",
  lesson: {
    objectives: [
      "Distinguish skimming from scanning and use each appropriately",
      "Infer meaning and draw conclusions supported by the text",
      "Identify reference words, author's purpose, tone and attitude",
    ],
    explanation: [
      "Skimming means reading quickly for the general idea — useful before answering 'What is the passage about?' Scanning means searching for specific information — names, dates, figures — like finding a word in a dictionary. Most comprehension questions need both: skim first for orientation, then scan or re-read for detail.",
      "Inference means reading between the lines: what does the text suggest without stating it? 'He tightened his grip on the pen' suggests nervousness or anger. Deduction means drawing a logical conclusion from given facts. Answers to 'What can we infer/deduce?' must be supported by the passage — never by outside knowledge or guesswork.",
      "Vocabulary-in-context questions ask you to deduce a word's meaning from surrounding clues. Reference questions ask what 'it', 'they' or 'this' refers to — trace the noun it replaces. Purpose questions ask WHY the writer included something; tone and attitude questions ask HOW the writer feels (sarcastic, admiring, worried, neutral). Always support answers with evidence from the text.",
    ],
    keyFacts: [
      {
        title: "Skim vs scan",
        statement:
          "Skim = general idea quickly; scan = hunt for specific facts.",
      },
      {
        title: "Inference",
        statement:
          "A conclusion the text implies but does not state directly — must be text-supported.",
      },
      {
        title: "Reference words",
        statement:
          "it/they/this/these usually point back to the nearest sensible noun.",
      },
      {
        title: "Evidence rule",
        statement:
          "Every answer must be defensible from the passage — no outside knowledge.",
      },
    ],
    workedExample: {
      problem:
        "Passage: 'Amina stared at the letter, her hands trembling. She read it twice before folding it carefully.' What does 'it' in 'read it twice' refer to?",
      steps: [
        "Find the nearest sensible noun before 'it'.",
        "'It' = the letter.",
      ],
      answer: "the letter",
    },
    commonMistakes: [
      "Answering inference questions with outside knowledge instead of the text",
      "Choosing the grammatically nearest noun for a reference word when meaning points elsewhere",
      "Ignoring 'EXCEPT' or 'NOT' in question instructions",
      "Confusing the writer's view with a character's view",
    ],
    realLifeLink:
      "The same skills — skim news, scan timetables, infer meaning from context — are used daily in study, work and media.",
  },
  principles: [
    {
      kind: "principle",
      title: "Textual evidence",
      statement:
        "Comprehension answers must be grounded in the passage; inference stays within what the text supports.",
    },
    {
      kind: "definition",
      title: "Inference",
      statement:
        "An inference is an unstated conclusion drawn logically from stated evidence in the text.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-comp-01",
      "foundation",
      "Skimming a passage means:",
      mcq(
        [
          "reading every word carefully",
          "reading quickly to get the general idea",
          "searching for one specific fact",
          "translating the passage",
        ],
        1,
      ),
      "reading quickly to get the general idea",
      ["Skimming gives orientation before detailed reading."],
    ),
    q1(
      "kceng3-a-comp-02",
      "foundation",
      "Scanning a passage means:",
      mcq(
        [
          "reading quickly for the general idea",
          "searching rapidly for specific information",
          "summarising the whole text",
          "correcting the grammar",
        ],
        1,
      ),
      "searching rapidly for specific information",
      ["Scanning targets names, dates and figures — like using an index."],
    ),
    q1(
      "kceng3-a-comp-03",
      "foundation",
      "Passage: 'The drought lasted three years. Crops failed and cattle died.' What is the writer's likely purpose?",
      mcq(
        [
          "to amuse the reader",
          "to inform about the effects of drought",
          "to advertise livestock",
          "to argue for more rain",
        ],
        1,
      ),
      "to inform about the effects of drought",
      ["The factual tone indicates an informative purpose."],
    ),
    q1(
      "kceng3-a-comp-04",
      "foundation",
      "Passage: 'She slammed the door and shouted at the children.' 'Slammed' suggests she felt:",
      mcq(["calm", "angry", "tired", "happy"], 1),
      "angry",
      ["Slamming and shouting are actions associated with anger."],
    ),
    q1(
      "kceng3-a-comp-05",
      "foundation",
      "Passage: 'The old man hobbled down the street, leaning heavily on his stick.' 'Hobbled' means:",
      mcq(["ran quickly", "walked with difficulty", "sat down", "danced"], 1),
      "walked with difficulty",
      ["Context clues: old man + leaning on stick → walking with difficulty."],
    ),
    q1(
      "kceng3-a-comp-06",
      "foundation",
      "In 'The cat chased the mouse because it was hungry', 'it' most likely refers to:",
      mcq(["the mouse", "the cat", "the garden", "the food"], 1),
      "the cat",
      [
        "The cat does the chasing — hunger motivates the predator, not the prey.",
      ],
    ),
    q1(
      "kceng3-a-comp-07",
      "foundation",
      "An inference is:",
      mcq(
        [
          "information copied word for word",
          "a conclusion suggested by the text but not stated directly",
          "the title of the passage",
          "a direct quotation",
        ],
        1,
      ),
      "a conclusion suggested by the text but not stated directly",
      ["Inference = implied meaning, supported by clues in the text."],
    ),
    q1(
      "kceng3-a-comp-08",
      "foundation",
      "The best first step when answering comprehension questions is to:",
      mcq(
        [
          "answer from memory",
          "skim the passage for its general idea",
          "start with the last question",
          "guess the answers",
        ],
        1,
      ),
      "skim the passage for its general idea",
      ["Orientation first, then targeted reading for details."],
    ),
    q1(
      "kceng3-a-comp-09",
      "standard",
      "Passage: 'Despite his wealth, Juma lived simply, wearing the same worn shirt for years.' We can infer that Juma:",
      mcq(
        [
          "was too poor to buy clothes",
          "valued simplicity over display",
          "had no interest in fashion at all times",
          "was saving money for a house",
        ],
        1,
      ),
      "valued simplicity over display",
      [
        "'Despite his wealth' + 'worn shirt' → deliberate simplicity, not poverty.",
      ],
    ),
    q1(
      "kceng3-a-comp-10",
      "standard",
      "Passage: 'The minister called the report 'a wake-up call' for the nation.' The writer's attitude toward the report is:",
      mcq(["dismissive", "urgent and concerned", "amused", "indifferent"], 1),
      "urgent and concerned",
      ["'Wake-up call' signals urgency and alarm."],
    ),
    q1(
      "kceng3-a-comp-11",
      "standard",
      "Passage: 'The proposal was described as 'bold but impractical'.' The writer's tone is best described as:",
      mcq(["admiring", "balanced but doubtful", "furious", "neutral"], 1),
      "balanced but doubtful",
      [
        "'Bold' is positive; 'impractical' is negative — a mixed, sceptical tone.",
      ],
    ),
    q1(
      "kceng3-a-comp-12",
      "standard",
      "Passage: 'By 2030, the government aims to plant 15 billion trees.' The word 'aims' shows the plan is:",
      mcq(
        [
          "completed",
          "guaranteed",
          "intended but not yet certain",
          "abandoned",
        ],
        2,
      ),
      "intended but not yet certain",
      ["'Aims to' = intends; the target is future, not achieved."],
    ),
    q1(
      "kceng3-a-comp-13",
      "standard",
      "Passage: 'Far from being a burden, the new road has brought shops, jobs and faster travel to the village.' The writer's purpose is to:",
      mcq(
        [
          "criticise the road",
          "show the road's benefits despite expectations",
          "describe village life",
          "advertise cars",
        ],
        1,
      ),
      "show the road's benefits despite expectations",
      [
        "'Far from being a burden' signals the writer is correcting a negative assumption.",
      ],
    ),
    q1(
      "kceng3-a-comp-14",
      "standard",
      "Passage: 'The sergeant barked orders; the recruits moved as one.' The dominant image is:",
      mcq(["peaceful", "military discipline", "confusion", "celebration"], 1),
      "military discipline",
      ["Orders, barking and moving 'as one' evoke regimentation."],
    ),
    q1(
      "kceng3-a-comp-15",
      "standard",
      "When a question asks 'According to the passage', the answer must:",
      mcq(
        [
          "reflect your opinion",
          "come directly from the text",
          "be the longest option",
          "use new vocabulary",
        ],
        1,
      ),
      "come directly from the text",
      ["'According to' signals a locatable, stated fact."],
    ),
    q1(
      "kceng3-a-comp-16",
      "advanced",
      "Passage: 'The crowd cheered, but Mwangi kept his eyes on the ground, turning his worn cap in his fingers.' What does Mwangi's behaviour suggest?",
      mcq(
        [
          "he is celebrating with the crowd",
          "he is nervous or uncomfortable despite the celebration",
          "he cannot see the ceremony",
          "he is angry at the crowd",
        ],
        1,
      ),
      "he is nervous or uncomfortable despite the celebration",
      ["Contrast ('but') + self-soothing gesture (turning the cap) → unease."],
    ),
    q1(
      "kceng3-a-comp-17",
      "advanced",
      "Passage: 'The report claims the scheme 'benefited thousands', yet admits that only 200 households were surveyed.' The writer implies:",
      mcq(
        [
          "the claim is fully proven",
          "the evidence is too limited to support 'thousands'",
          "200 households is a large sample",
          "the scheme failed completely",
        ],
        1,
      ),
      "the evidence is too limited to support 'thousands'",
      [
        "The contrast between 'thousands' and a tiny sample undermines the claim.",
      ],
    ),
    q1(
      "kceng3-a-comp-18",
      "advanced",
      "Passage: 'True enough, the rains came late — but they came.' What does 'True enough' signal?",
      mcq(
        [
          "the writer disagrees completely",
          "the writer concedes a point before countering it",
          "the statement is false",
          "the writer is uncertain",
        ],
        1,
      ),
      "the writer concedes a point before countering it",
      [
        "Concessive phrase: admits the lateness, then counters with 'but they came'.",
      ],
    ),
    q1(
      "kceng3-a-comp-19",
      "advanced",
      "Passage: 'The so-called experts predicted collapse; the market, characteristically, did the opposite.' The phrase 'so-called' suggests the writer views the experts as:",
      mcq(
        [
          "genuine authorities",
          "not truly deserving the title",
          "highly qualified",
          "newly appointed",
        ],
        1,
      ),
      "not truly deserving the title",
      [
        "'So-called' is sceptical — it distances the writer from the label 'experts'.",
      ],
    ),
    q1(
      "kceng3-a-comp-20",
      "advanced",
      "Passage: 'If the pattern holds, the county will exceed its coffee target for a third year.' The writer is:",
      mcq(
        [
          "certain of failure",
          "predicting cautiously based on evidence",
          "refusing to estimate",
          "reporting a past event",
        ],
        1,
      ),
      "predicting cautiously based on evidence",
      [
        "'If the pattern holds' = conditional prediction grounded in current data.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 5: Poetry analysis                                          */
/* ------------------------------------------------------------------ */

const poetryAnalysis = makeConcept({
  slug: "poetry-analysis-devices",
  title: "Poetry analysis: imagery, tone and sound",
  summary:
    "Analyse prescribed poems for imagery, tone, mood and sound devices and explain their effects on meaning.",
  lesson: {
    objectives: [
      "Identify imagery and explain its contribution to mood",
      "Recognise alliteration, assonance, onomatopoeia and rhyme",
      "Determine tone, mood and the effect of stanza structure",
    ],
    explanation: [
      "Imagery is language that appeals to the senses — sight ('the golden maize field'), sound ('the babble of the brook'), smell ('the scent of rain on dust'), touch ('the cold clay'), taste. Imagery creates vivid pictures and establishes mood, the emotional atmosphere a poem builds in the reader.",
      "Sound devices give poetry its music. Alliteration repeats initial consonants ('silent, solemn songs'); assonance repeats vowel sounds ('the rain in Spain'); rhyme (end or internal) creates pattern; onomatopoeia imitates sounds ('buzz', 'crash', 'whisper'). Rhyme scheme — the pattern of end rhymes such as ABAB — and stanza form (couplet, tercet, quatrain, free verse) shape the poem's rhythm and meaning.",
      "Tone is the poet's attitude toward the subject — bitter, nostalgic, hopeful, angry — revealed through word choice and imagery. Figures of speech deepen meaning: metaphor ('time is a thief'), simile ('brave as a lion'), personification ('the trees whispered'), hyperbole ('I have a million things to do'), apostrophe (addressing the absent or abstract, 'O Death'). Enjambment — running a sentence over a line break — can create suspense or urgency.",
    ],
    keyFacts: [
      {
        title: "Imagery",
        statement: "Sensory language that creates pictures and builds mood.",
      },
      {
        title: "Sound devices",
        statement:
          "Alliteration (initial consonants), assonance (vowels), rhyme, onomatopoeia.",
      },
      {
        title: "Tone vs mood",
        statement:
          "Tone = poet's attitude; mood = feeling created in the reader.",
      },
      {
        title: "Figures of speech",
        statement: "Metaphor, simile, personification, hyperbole, apostrophe.",
      },
      {
        title: "Structure",
        statement:
          "Stanzas, line breaks (enjambment), rhyme scheme and refrain.",
      },
    ],
    workedExample: {
      problem:
        "In 'The wind whispered through the dry grass', identify the device and its effect.",
      steps: [
        "'Whispered' gives human action to the wind — personification.",
        "Effect: makes the scene quiet and secretive, reinforcing a desolate mood.",
      ],
      answer: "Personification — creates a hushed, desolate mood.",
    },
    commonMistakes: [
      "Naming a device without explaining its effect",
      "Confusing tone (speaker's attitude) with mood (reader's feeling)",
      "Missing sound devices because students focus only on meaning",
      "Ignoring stanza breaks and line-end effects",
    ],
    realLifeLink:
      "Poetry analysis trains close reading — the same skill used to analyse speeches, song lyrics and persuasive writing.",
  },
  principles: [
    {
      kind: "definition",
      title: "Imagery",
      statement:
        "Language appealing to the senses that creates vivid pictures and emotional atmosphere.",
    },
    {
      kind: "principle",
      title: "Device + effect",
      statement:
        "Analysis must pair every identified device with its effect on meaning or mood — never name alone.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-poem-01",
      "foundation",
      "In 'The moon is a silver coin', the poet uses:",
      mcq(["simile", "metaphor", "alliteration", "onomatopoeia"], 1),
      "metaphor",
      ["Direct comparison without 'like' or 'as' — the moon IS the coin."],
    ),
    q1(
      "kceng3-a-poem-02",
      "foundation",
      "In 'Brave as a lion', the poet uses:",
      mcq(["metaphor", "simile", "personification", "hyperbole"], 1),
      "simile",
      ["'As' marks the comparison — a simile."],
    ),
    q1(
      "kceng3-a-poem-03",
      "foundation",
      "'Silent, solemn songs' is an example of:",
      mcq(["rhyme", "alliteration", "assonance", "onomatopoeia"], 1),
      "alliteration",
      ["Repeated initial consonant 's' sounds."],
    ),
    q1(
      "kceng3-a-poem-04",
      "foundation",
      "Words like 'buzz', 'hiss' and 'crash' that imitate sounds are called:",
      mcq(["metaphors", "onomatopoeia", "assonance", "enjambment"], 1),
      "onomatopoeia",
      ["Onomatopoeia imitates natural sounds."],
    ),
    q1(
      "kceng3-a-poem-05",
      "foundation",
      "'The trees whispered secrets to the night' uses:",
      mcq(["simile", "personification", "hyperbole", "apostrophe"], 1),
      "personification",
      ["Trees are given a human action — whispering."],
    ),
    q1(
      "kceng3-a-poem-06",
      "foundation",
      "Imagery appeals mainly to the reader's:",
      mcq(["memory", "senses", "logic", "pocket"], 1),
      "senses",
      ["Imagery creates sensory pictures — sight, sound, smell, touch, taste."],
    ),
    q1(
      "kceng3-a-poem-07",
      "foundation",
      "The difference between tone and mood is:",
      mcq(
        [
          "tone is for novels, mood for poems",
          "tone = poet's attitude; mood = reader's feeling",
          "they mean exactly the same",
          "tone is about volume; mood is about speed",
        ],
        1,
      ),
      "tone = poet's attitude; mood = reader's feeling",
      ["Tone belongs to the speaker; mood belongs to the atmosphere."],
    ),
    q1(
      "kceng3-a-poem-08",
      "foundation",
      "Extract: 'The rain drums on the zinc roof, / a thousand impatient fingers.' The dominant sense image is:",
      mcq(["taste", "sound and touch", "smell", "sight only"], 1),
      "sound and touch",
      ["'Drums' and 'fingers' evoke sound and touch."],
    ),
    q1(
      "kceng3-a-poem-09",
      "standard",
      "Extract: 'I have measured out my life with coffee spoons.' (Eliot) The tone is best described as:",
      mcq(["joyful", "banal and weary", "furious", "romantic"], 1),
      "banal and weary",
      ["Measuring life in spoons suggests a life of trivial routine."],
    ),
    q1(
      "kceng3-a-poem-10",
      "standard",
      "Extract: 'Shall I compare thee to a summer's day? / Thou art more lovely and more temperate.' The dominant figure of speech is:",
      mcq(["metaphor", "personification", "hyperbole", "onomatopoeia"], 0),
      "metaphor",
      ["'Summer's day' is compared implicitly to the beloved's loveliness."],
    ),
    q1(
      "kceng3-a-poem-11",
      "standard",
      "'The storm howled through the night' uses:",
      mcq(["simile", "metaphor", "personification", "alliteration"], 2),
      "personification",
      ["The storm is given the human action of howling."],
    ),
    q1(
      "kceng3-a-poem-12",
      "standard",
      "Assonance is the repetition of:",
      mcq(
        [
          "initial consonant sounds",
          "vowel sounds",
          "end rhymes only",
          "whole words",
        ],
        1,
      ),
      "vowel sounds",
      ["Alliteration = consonants; assonance = vowels."],
    ),
    q1(
      "kceng3-a-poem-13",
      "standard",
      "Extract: 'I have a million things to tell you.' The poet uses:",
      mcq(["simile", "hyperbole", "metaphor", "alliteration"], 1),
      "hyperbole",
      ["'A million' is deliberate exaggeration."],
    ),
    q1(
      "kceng3-a-poem-14",
      "standard",
      "Extract: 'O Death, where is thy sting?' The poet is using:",
      mcq(["metaphor", "apostrophe", "simile", "assonance"], 1),
      "apostrophe",
      ["Addressing the absent or abstract 'Death' directly = apostrophe."],
    ),
    q1(
      "kceng3-a-poem-15",
      "standard",
      "A couplet is a stanza of:",
      mcq(["three lines", "four lines", "two lines", "six lines"], 2),
      "two lines",
      ["Couplet = 2 lines; tercet = 3; quatrain = 4."],
    ),
    q1(
      "kceng3-a-poem-16",
      "advanced",
      "Extract: 'The land groans under the weight of drought / and the people bend like saplings.' The dominant mood is:",
      mcq(["joyful", "oppressive and weary", "playful", "triumphant"], 1),
      "oppressive and weary",
      ["'Groans', 'drought' and 'bend' create a burdened, exhausted mood."],
    ),
    q1(
      "kceng3-a-poem-17",
      "advanced",
      "Extract: 'Rain, rain, go away, / come again some other day.' The repetition of 'rain' is a:",
      mcq(["simile", "refrain/epizeuxis", "metaphor", "hyperbole"], 1),
      "refrain/epizeuxis",
      [
        "Immediate word repetition within a line (epizeuxis); the repeated line functions as a refrain.",
      ],
    ),
    q1(
      "kceng3-a-poem-18",
      "advanced",
      "In 'I come to bury Caesar, not to praise him', the speaker's tone is:",
      mcq(
        [
          "openly admiring",
          "ironic — saying one thing while meaning another",
          "furious",
          "indifferent",
        ],
        1,
      ),
      "ironic — saying one thing while meaning another",
      ["Claiming 'not to praise' while praising is irony."],
    ),
    q1(
      "kceng3-a-poem-19",
      "advanced",
      "Enjambment is:",
      mcq(
        [
          "a rhyme at line ends",
          "running a sentence over a line break without punctuation",
          "a two-line stanza",
          "repeating the first line",
        ],
        1,
      ),
      "running a sentence over a line break without punctuation",
      ["Enjambment controls pace — it can create suspense or fluidity."],
    ),
    q1(
      "kceng3-a-poem-20",
      "advanced",
      "Extract: 'The harvest moon hung like a lantern / over the sleeping shamba.' The simile's effect is to:",
      mcq(
        [
          "show the moon is literally a lantern",
          "make the scene peaceful and gently lit",
          "create fear of darkness",
          "emphasise the cold",
        ],
        1,
      ),
      "make the scene peaceful and gently lit",
      ["A lantern gives warm, soft light — matching a quiet night scene."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 6: Directed writing                                         */
/* ------------------------------------------------------------------ */

const directedWriting = makeConcept({
  slug: "directed-writing-skills",
  title: "Directed writing skills",
  summary:
    "Follow precise instructions to transform notes, data or questions into well-organised continuous prose in the required format.",
  lesson: {
    objectives: [
      "Identify the required format and register from the question",
      "Convert notes or bullet points into fluent continuous prose",
      "Observe word limits, tense and sequencing instructions exactly",
    ],
    explanation: [
      "Directed writing questions give you raw material — notes, a letter, a chart, a dialogue, questions — and strict instructions: 'write a letter', 'begin with...', 'do not exceed 250 words', 'use the first person'. The examiner rewards exact obedience: correct format, register, tense and length.",
      "When converting notes to prose, expand each point into a full sentence, add linking words (however, therefore, for example), keep the given sequence unless told to reorder, and never invent facts. Notes in telegram style ('arrive 6pm / bring gift / depart Sunday') become 'We will arrive at 6 p.m., bring a gift, and depart on Sunday.'",
      "Format matters: a letter needs address, date, salutation and subscription; a report needs a title and numbered/paragraph sections; a speech needs an address to the audience and a call to action; a notice needs a heading and formal brevity. Always check the rubric twice before writing — missing one instruction can cost several marks.",
    ],
    keyFacts: [
      {
        title: "Read the rubric",
        statement:
          "Format, register, tense, word limit and opening/closing instructions are all mandatory.",
      },
      {
        title: "Notes → prose",
        statement:
          "Expand points into full sentences with connectives; keep order and facts unchanged.",
      },
      {
        title: "No invention",
        statement: "Never add facts, names or events not given in the notes.",
      },
      {
        title: "Check before finishing",
        statement:
          "Re-read the question after writing to confirm every instruction was met.",
      },
    ],
    workedExample: {
      problem:
        "Notes: 'school trip / Mombasa / leave Friday 6am / return Sunday / cost KSh 3,500'. Write one sentence.",
      steps: [
        "Expand each note into a clause and link them.",
        "Result: 'Our class will leave for Mombasa at 6 a.m. on Friday and return on Sunday; the trip costs KSh 3,500.'",
      ],
      answer:
        "Our class will leave for Mombasa at 6 a.m. on Friday and return on Sunday; the trip costs KSh 3,500.",
    },
    commonMistakes: [
      "Ignoring the word limit or specified opening/closing",
      "Adding information not present in the notes",
      "Using the wrong register — informal slang in a formal letter",
      "Forgetting to convert notes into full sentences",
    ],
    realLifeLink:
      "Directed writing mirrors real tasks: minutes from rough notes, reports from bullet points, emails from prompts — precision with instructions is a career skill.",
  },
  principles: [
    {
      kind: "convention",
      title: "Instruction fidelity",
      statement:
        "Every explicit instruction — format, register, tense, length — must be visibly obeyed in the answer.",
    },
    {
      kind: "principle",
      title: "Fidelity to source",
      statement:
        "Directed writing expands given material only; it never invents facts.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-dir-01",
      "foundation",
      "In directed writing, the MOST important first step is to:",
      mcq(
        [
          "start writing immediately",
          "read the question and all instructions carefully",
          "count the words first",
          "choose a title",
        ],
        1,
      ),
      "read the question and all instructions carefully",
      ["The rubric defines format, register and length — read it fully first."],
    ),
    q1(
      "kceng3-a-dir-02",
      "foundation",
      "Notes: 'meeting / Monday 10am / library / all prefects'. The correct prose is:",
      mcq(
        [
          "Meeting Monday library prefects.",
          "A meeting of all prefects will be held in the library at 10 a.m. on Monday.",
          "Prefects meet when they want.",
          "The library meeting is at ten.",
        ],
        1,
      ),
      "A meeting of all prefects will be held in the library at 10 a.m. on Monday.",
      ["Expand every note into a full, grammatical sentence."],
    ),
    q1(
      "kceng3-a-dir-03",
      "foundation",
      "'Do not exceed 250 words' means your answer should be:",
      mcq(
        [
          "exactly 250 words",
          "250 words or fewer",
          "at least 250 words",
          "about 500 words",
        ],
        1,
      ),
      "250 words or fewer",
      ["'Do not exceed' sets a maximum, not a target."],
    ),
    q1(
      "kceng3-a-dir-04",
      "foundation",
      "When writing a formal letter from notes, the register should be:",
      mcq(
        ["slangy and casual", "formal and polite", "telegraphic", "poetic"],
        1,
      ),
      "formal and polite",
      ["Formal letters use courteous, standard English without slang."],
    ),
    q1(
      "kceng3-a-dir-05",
      "foundation",
      "Notes: 'arrive / 6pm / bring / gift'. Expanded correctly:",
      mcq(
        [
          "Arrive 6pm bring gift.",
          "We will arrive at 6 p.m. and bring a gift.",
          "We arrived at six bringing gifts.",
          "Bring gift at six pm arrival.",
        ],
        1,
      ),
      "We will arrive at 6 p.m. and bring a gift.",
      ["Full sentences with correct tense and expanded noun phrases."],
    ),
    q1(
      "kceng3-a-dir-06",
      "foundation",
      "If directed writing says 'begin your letter with Dear Sir', you must:",
      mcq(
        [
          "write any salutation you like",
          "use exactly that salutation",
          "skip the salutation",
          "begin with the body",
        ],
        1,
      ),
      "use exactly that salutation",
      ["Opening and closing instructions are explicit rubric requirements."],
    ),
    q1(
      "kceng3-a-dir-07",
      "foundation",
      "Directed writing material given as bullet points should be turned into:",
      mcq(
        [
          "more bullet points",
          "continuous prose with full sentences",
          "a list",
          "a dialogue",
        ],
        1,
      ),
      "continuous prose with full sentences",
      ["The task is to transform notes into fluent prose."],
    ),
    q1(
      "kceng3-a-dir-08",
      "standard",
      "Notes: 'trip / Mombasa / Friday 6am / return Sunday / KSh 3,500'. The BEST single sentence is:",
      mcq(
        [
          "We go Mombasa Friday back Sunday 3500.",
          "Our class will leave for Mombasa at 6 a.m. on Friday and return on Sunday; the trip costs KSh 3,500.",
          "Mombasa trip is expensive and long.",
          "Friday we travel, Sunday we return, money needed.",
        ],
        1,
      ),
      "Our class will leave for Mombasa at 6 a.m. on Friday and return on Sunday; the trip costs KSh 3,500.",
      ["All four facts included accurately, fluent, correct format (KSh)."],
    ),
    q1(
      "kceng3-a-dir-09",
      "standard",
      "A directed writing question asks for a 'report'. The correct structure is:",
      mcq(
        [
          "salutation, body, subscription",
          "title, introduction, body, conclusion/recommendations",
          "headline only",
          "dialogue format",
        ],
        1,
      ),
      "title, introduction, body, conclusion/recommendations",
      ["Reports are factual documents with headed sections."],
    ),
    q1(
      "kceng3-a-dir-10",
      "standard",
      "Notes give: 'water project / borehole / 200 households / finished March'. A student adds 'and brought clean water to everyone'. The error is:",
      mcq(
        [
          "correct expansion",
          "inventing a result not stated in the notes",
          "wrong tense",
          "too many words",
        ],
        1,
      ),
      "inventing a result not stated in the notes",
      ["'Everyone' is an invented claim — fidelity to source is required."],
    ),
    q1(
      "kceng3-a-dir-11",
      "standard",
      "When notes must be kept 'in the order given', you should:",
      mcq(
        [
          "reorder for better style",
          "follow the given sequence exactly",
          "start from the last point",
          "merge the first and last",
        ],
        1,
      ),
      "follow the given sequence exactly",
      ["Explicit sequencing instructions override stylistic preference."],
    ),
    q1(
      "kceng3-a-dir-12",
      "standard",
      "A notice in directed writing should be:",
      mcq(
        [
          "long and detailed",
          "formal, brief and headed",
          "written in first person",
          "full of examples",
        ],
        1,
      ),
      "formal, brief and headed",
      ["Notices announce facts concisely under a heading."],
    ),
    q1(
      "kceng3-a-dir-13",
      "standard",
      "Notes: 'debate / topic: social media / for/against / 4 speakers'. Before writing, you should:",
      mcq(
        [
          "ignore the format instruction",
          "plan four balanced viewpoints in speech form",
          "write an essay instead",
          "use bullet points",
        ],
        1,
      ),
      "plan four balanced viewpoints in speech form",
      ["Match the genre (debate speeches) and cover both sides."],
    ),
    q1(
      "kceng3-a-dir-14",
      "standard",
      "'Write in the first person' means you must:",
      mcq(
        [
          "use 'I/we' and avoid third person",
          "use 'he/she' only",
          "never use pronouns",
          "write in past tense only",
        ],
        0,
      ),
      "use 'I/we' and avoid third person",
      ["Person instruction is a hard rubric requirement."],
    ),
    q1(
      "kceng3-a-dir-15",
      "advanced",
      "Notes: 'exam results / mean grade B / 12 distinctions / improve next year'. The best transformation adds connective tissue WITHOUT inventing facts:",
      mcq(
        [
          "The school did badly so more students will pass.",
          "The school's mean grade was B, with 12 distinctions; the target is to improve next year.",
          "Results were great because teachers worked hard.",
          "Many students failed the exams this year.",
        ],
        1,
      ),
      "The school's mean grade was B, with 12 distinctions; the target is to improve next year.",
      ["Only this option stays strictly within the given facts."],
    ),
    q1(
      "kceng3-a-dir-16",
      "advanced",
      "A question says 'You may use the following notes' and gives a dialogue. The best approach is to:",
      mcq(
        [
          "rewrite the dialogue as a story",
          "transform it into the required format while keeping facts",
          "copy it word for word",
          "add a new character",
        ],
        1,
      ),
      "transform it into the required format while keeping facts",
      ["Directed writing always requires reformatting, not copying."],
    ),
    q1(
      "kceng3-a-dir-17",
      "advanced",
      "After finishing directed writing, the best final check is to:",
      mcq(
        [
          "submit immediately",
          "re-read the question and tick off each instruction",
          "add more detail",
          "change the tense",
        ],
        1,
      ),
      "re-read the question and tick off each instruction",
      ["Rubric compliance is scored — verify each requirement."],
    ),
    q1(
      "kceng3-a-dir-18",
      "advanced",
      "Notes: 'clean-up day / Saturday / whole school / prizes for best class'. Writing a letter to parents, the tone must be:",
      mcq(
        [
          "angry",
          "warm, formal and informative",
          "telegraphic",
          "humorous only",
        ],
        1,
      ),
      "warm, formal and informative",
      ["A letter to parents needs courtesy plus clear event details."],
    ),
    q1(
      "kceng3-a-dir-19",
      "advanced",
      "Which violates directed-writing rules? 'Notes: visit / hospital / donate blood / free'. Student writes: 'I will visit the hospital and maybe also the zoo.'",
      mcq(
        [
          "using 'will'",
          "adding 'the zoo', which is not in the notes",
          "mentioning the hospital",
          "saying 'maybe'",
        ],
        1,
      ),
      "adding 'the zoo', which is not in the notes",
      ["Inventing content not in the source material is a serious error."],
    ),
    q1(
      "kceng3-a-dir-20",
      "advanced",
      "The word limit says 'not more than 200 words' and your draft is 260. The correct action is to:",
      mcq(
        [
          "submit anyway — more is better",
          "cut 60+ words by removing examples and redundancy",
          "start a new answer",
          "ignore the limit",
        ],
        1,
      ),
      "cut 60+ words by removing examples and redundancy",
      ["Exceeding the limit loses marks; trim detail, keep main points."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 7: Formal and informal letters and reports                  */
/* ------------------------------------------------------------------ */

const lettersAndReports = makeConcept({
  slug: "letters-and-reports",
  title: "Formal and informal letters and reports",
  summary:
    "Write and recognise the structure, format and register of personal, formal and business letters and of factual reports.",
  lesson: {
    objectives: [
      "Distinguish formal from informal letters and their formats",
      "Structure a report with title, introduction, body and recommendations",
      "Choose appropriate tone, address forms and closing conventions",
    ],
    explanation: [
      "Informal (personal) letters go to friends and family: they use the writer's own address, a casual salutation ('Dear Wanjiru,' or 'Hi!'), contractions, everyday language and warm closings ('Your friend, ...' or 'Best wishes'). Formal letters go to officials, companies or strangers: they need the writer's full address, date, the recipient's address, a formal salutation ('Dear Sir/Madam' or 'Dear Mr Otieno'), courteous body paragraphs and formal closings ('Yours faithfully' when the name is unknown, 'Yours sincerely' when it is known).",
      "Business letters add reference numbers, subject lines and clear requests or complaints. A complaint letter states the problem, gives evidence (dates, receipts), states the expected remedy and sets a deadline politely. A job application letter highlights qualifications and experience relevant to the post and ends with a request for interview or consideration.",
      "A report is a factual document, often for an organisation. Its structure is: a title, an introduction stating purpose and background, numbered or headed body sections presenting findings, and a conclusion with recommendations. Reports use the third person, past tense for events, present tense for facts and conclusions, and no personal opinions unless invited ('In my opinion').",
    ],
    keyFacts: [
      {
        title: "Formal letter parts",
        statement:
          "Writer's address, date, recipient's address, salutation, body, formal subscription.",
      },
      {
        title: "Closings",
        statement:
          "Yours faithfully = recipient unnamed (Dear Sir/Madam); Yours sincerely = recipient named.",
      },
      {
        title: "Report structure",
        statement:
          "Title → introduction → body sections → conclusion → recommendations.",
      },
      {
        title: "Register",
        statement:
          "Formal letters and reports use third person, no contractions, no slang.",
      },
    ],
    workedExample: {
      problem:
        "A letter begins 'Dear Sir' and ends 'Yours sincerely, Kamau'. What is wrong?",
      steps: [
        "'Dear Sir' means the recipient is unnamed.",
        "With an unnamed recipient the closing must be 'Yours faithfully', not 'Yours sincerely'.",
      ],
      answer: "Change 'Yours sincerely' to 'Yours faithfully'.",
    },
    commonMistakes: [
      "Using 'Yours sincerely' with 'Dear Sir/Madam' — must be 'Yours faithfully'",
      "Leaving out the writer's address or date in formal letters",
      "Using contractions and slang in formal correspondence",
      "Writing opinions in a factual report without being asked",
      "Putting the subscription before the signature",
    ],
    realLifeLink:
      "Letters of complaint, job applications and official reports are everyday adult writing — employers and officials judge credibility by format and register.",
  },
  principles: [
    {
      kind: "convention",
      title: "Letter format",
      statement:
        "Formal letters follow a fixed order: addresses, date, salutation, body, subscription; informal letters relax the rules but keep clarity.",
    },
    {
      kind: "convention",
      title: "Report structure",
      statement:
        "A report presents facts under a title with introduction, body and recommendations — objective, third person.",
    },
  ],
  questions: [
    q1(
      "kceng3-a-letter-01",
      "foundation",
      "Which is the correct closing for a letter beginning 'Dear Sir/Madam'?",
      mcq(["Yours sincerely", "Yours faithfully", "Your friend", "Cheers"], 1),
      "Yours faithfully",
      ["Unnamed recipient → 'Yours faithfully'."],
    ),
    q1(
      "kceng3-a-letter-02",
      "foundation",
      "Which is the correct closing for a letter beginning 'Dear Mr Otieno'?",
      mcq(["Yours faithfully", "Yours sincerely", "Your friend", "Best"], 1),
      "Yours sincerely",
      ["Named recipient → 'Yours sincerely'."],
    ),
    q1(
      "kceng3-a-letter-03",
      "foundation",
      "The FIRST item in a formal letter (top right or left) is usually:",
      mcq(
        [
          "the salutation",
          "the writer's address and date",
          "the subject line only",
          "the signature",
        ],
        1,
      ),
      "the writer's address and date",
      ["Sender's address and date come before the recipient's address."],
    ),
    q1(
      "kceng3-a-letter-04",
      "foundation",
      "An informal letter to a friend typically begins:",
      mcq(
        [
          "Dear Sir",
          "To whom it may concern",
          "Dear Achieng / Hi Achieng",
          "Attention: Manager",
        ],
        2,
      ),
      "Dear Achieng / Hi Achieng",
      ["Informal letters use the recipient's first name casually."],
    ),
    q1(
      "kceng3-a-letter-05",
      "foundation",
      "Which of these belongs in a formal letter but NOT necessarily in an informal one?",
      mcq(
        [
          "a friendly greeting",
          "the writer's full address and date",
          "a personal anecdote",
          "the word 'Cheers'",
        ],
        1,
      ),
      "the writer's full address and date",
      ["Formal letters require sender address, date and recipient address."],
    ),
    q1(
      "kceng3-a-letter-06",
      "foundation",
      "The correct order of parts in a report is:",
      mcq(
        [
          "conclusion, body, title, introduction",
          "title, introduction, body, conclusion/recommendations",
          "body, title, recommendations, introduction",
          "introduction, title, body, signature",
        ],
        1,
      ),
      "title, introduction, body, conclusion/recommendations",
      [
        "Reports open with a title, then purpose, findings and recommendations.",
      ],
    ),
    q1(
      "kceng3-a-letter-07",
      "foundation",
      "A complaint letter should include:",
      mcq(
        [
          "only emotions, no facts",
          "the problem, evidence and the expected remedy",
          "a long personal history",
          "nothing but a salutation",
        ],
        1,
      ),
      "the problem, evidence and the expected remedy",
      ["Effective complaints state facts, evidence and what you want fixed."],
    ),
    q1(
      "kceng3-a-letter-08",
      "foundation",
      "Reports are usually written in:",
      mcq(["first person", "second person", "third person", "no person"], 2),
      "third person",
      ["Factual reports use 'the committee found', not 'I found'."],
    ),
    q1(
      "kceng3-a-letter-09",
      "standard",
      "'We regret to inform you that your application was unsuccessful.' This sentence is appropriate in:",
      mcq(
        ["a text to a friend", "a formal letter", "a casual note", "a poem"],
        1,
      ),
      "a formal letter",
      ["'Regret to inform' is formal, courteous register."],
    ),
    q1(
      "kceng3-a-letter-10",
      "standard",
      "In a job application letter, the best content is:",
      mcq(
        [
          "your whole life story",
          "qualifications and experience relevant to the post",
          "complaints about previous jobs",
          "the salary you demand first",
        ],
        1,
      ),
      "qualifications and experience relevant to the post",
      [
        "Applications highlight relevant credentials and end with a request for consideration.",
      ],
    ),
    q1(
      "kceng3-a-letter-11",
      "standard",
      "Which sentence is WRONG in a formal letter?",
      mcq(
        [
          "I am writing to apply for the advertised post.",
          "I am writing to complain about the faulty product.",
          "Hey there! Guess what happened?",
          "I look forward to your response.",
        ],
        2,
      ),
      "Hey there! Guess what happened?",
      ["Casual slang breaks formal register."],
    ),
    q1(
      "kceng3-a-letter-12",
      "standard",
      "The 'subject line' in a business letter:",
      mcq(
        [
          "replaces the salutation",
          "states the topic briefly so the reader knows the purpose",
          "is optional in all letters",
          "comes after the signature",
        ],
        1,
      ),
      "states the topic briefly so the reader knows the purpose",
      ["Subject lines aid filing and quick identification."],
    ),
    q1(
      "kceng3-a-letter-13",
      "standard",
      "In a report, findings should be presented as:",
      mcq(
        [
          "personal opinions",
          "factual observations with evidence",
          "rumours",
          "poetry",
        ],
        1,
      ),
      "factual observations with evidence",
      [
        "Reports are objective; opinions belong in recommendations or are clearly labelled.",
      ],
    ),
    q1(
      "kceng3-a-letter-14",
      "standard",
      "'The meeting was held on Tuesday. Attendance was poor.' In a report, the tense is:",
      mcq(["present", "past", "future", "perfect only"], 1),
      "past",
      ["Events are reported in the past tense; conclusions may use present."],
    ),
    q1(
      "kceng3-a-letter-15",
      "advanced",
      "A letter to a newspaper editor about a local issue is best described as:",
      mcq(
        [
          "an informal letter",
          "a formal letter to the editor",
          "a report",
          "a personal note",
        ],
        1,
      ),
      "a formal letter to the editor",
      [
        "Published correspondence is formal even when passionate — facts and courtesy matter.",
      ],
    ),
    q1(
      "kceng3-a-letter-16",
      "advanced",
      "In a report's recommendations section, the writer should:",
      mcq(
        [
          "repeat the introduction",
          "suggest practical actions based on the findings",
          "add personal gossip",
          "omit all findings",
        ],
        1,
      ),
      "suggest practical actions based on the findings",
      ["Recommendations must flow logically from the body of the report."],
    ),
    q1(
      "kceng3-a-letter-17",
      "advanced",
      "Which opening is BEST for a letter of complaint about bad service?",
      mcq(
        [
          "I hate your company and want money.",
          "I am writing to complain about the poor service I received on 12 March; my order never arrived.",
          "To whom it may concern, I have issues.",
          "Dear Sir, this is unacceptable, fix it.",
        ],
        1,
      ),
      "I am writing to complain about the poor service I received on 12 March; my order never arrived.",
      [
        "It states purpose, gives a specific date and evidence — the formula for effective complaints.",
      ],
    ),
    q1(
      "kceng3-a-letter-18",
      "advanced",
      "The difference between 'Yours faithfully' and 'Yours sincerely' is:",
      mcq(
        [
          "faithfully is more polite",
          "sincerely is used when the recipient is named; faithfully when unnamed",
          "they are interchangeable",
          "faithfully is for informal letters",
        ],
        1,
      ),
      "sincerely is used when the recipient is named; faithfully when unnamed",
      [
        "The closing matches whether you addressed a specific person or 'Dear Sir/Madam'.",
      ],
    ),
    q1(
      "kceng3-a-letter-19",
      "advanced",
      "A report titled 'Clean-Up Exercise: Westlands Primary' lacks an introduction. The introduction should:",
      mcq(
        [
          "list all recommendations",
          "state the purpose, date and scope of the exercise",
          "tell jokes",
          "give the writer's salary",
        ],
        1,
      ),
      "state the purpose, date and scope of the exercise",
      [
        "Introductions orient the reader: why, when and what the report covers.",
      ],
    ),
    q1(
      "kceng3-a-letter-20",
      "advanced",
      "In an informal letter, 'PS' is used to:",
      mcq(
        [
          "begin the letter",
          "add a final thought after the signature",
          "sign the letter",
          "address the envelope",
        ],
        1,
      ),
      "add a final thought after the signature",
      ["Postscript = 'written after' — a last-minute addition."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand assembly                                                     */
/* ------------------------------------------------------------------ */

export const kcseEngF3ExpandA: StrandSeed[] = [
  {
    slug: "grammar-revision",
    title: "Grammar Revision",
    subStrands: [
      {
        slug: "articles-determiners-quantifiers",
        title: "Articles, determiners and quantifiers",
        description:
          "Correct use of a/an/the, countable-uncountable quantifiers and agreeing determiners.",
        concepts: [articlesQuantifiers],
      },
      {
        slug: "clauses-sentence-transformation",
        title: "Clauses and sentence transformation",
        description:
          "Clause types, relative pronouns and transforming sentences between simple, compound and complex.",
        concepts: [clausesTransformation],
      },
    ],
  },
  {
    slug: "comprehension-literature",
    title: "Comprehension and Literature",
    subStrands: [
      {
        slug: "summary-and-precision",
        title: "Summary and précis writing",
        description:
          "One-third-length summaries in your own words with correct tense, sequence and no added comment.",
        concepts: [summaryPrecise],
      },
      {
        slug: "comprehension-strategies",
        title: "Comprehension strategies",
        description:
          "Skim, scan, infer, deduce and answer on tone, purpose and reference words.",
        concepts: [comprehensionStrategies],
      },
      {
        slug: "poetry-analysis",
        title: "Poetry analysis",
        description:
          "Imagery, tone, mood and sound devices in prescribed poems.",
        concepts: [poetryAnalysis],
      },
    ],
  },
  {
    slug: "composition",
    title: "Composition",
    subStrands: [
      {
        slug: "directed-writing",
        title: "Directed writing",
        description:
          "Turning notes and prompts into correct formats while obeying every instruction.",
        concepts: [directedWriting],
      },
      {
        slug: "letters-and-reports",
        title: "Letters and reports",
        description:
          "Formal and informal correspondence and the structure of factual reports.",
        concepts: [lettersAndReports],
      },
    ],
  },
];
