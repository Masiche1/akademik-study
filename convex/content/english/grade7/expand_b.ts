import {
  bq,
  flow,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 7 English — expansion strand B.
 * New ground beyond expand_a (synonyms, word building, verb tenses,
 * reported speech) and the four existing strands: sentence structure
 * (clauses, conjunctions, question tags) and language in use
 * (figurative language, homophones and confusing words). Question keys
 * are prefixed "e7b-" so they stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const conjunctionTable = table(
  ["Conjunction", "Type", "What it does", "Example"],
  [
    ["and", "coordinating", "adds an idea", "I like tea and coffee."],
    ["but", "coordinating", "shows contrast", "I was tired but happy."],
    ["so", "coordinating", "shows a result", "It rained, so we stayed home."],
    ["because", "subordinating", "gives a reason", "We stayed home because it rained."],
    ["although", "subordinating", "shows a contrast", "Although it rained, we played."],
    ["when", "subordinating", "shows time", "Call me when you arrive."],
    ["if", "subordinating", "shows a condition", "If you study, you will pass."],
  ],
  "Coordinating and subordinating conjunctions",
);

const tagFlow = flow(
  "Building a question tag",
  [
    [
      "Look at the main verb",
      "Find the auxiliary or main verb: is, are, can, did, have and so on.",
      "search",
    ],
    [
      "Use the opposite",
      "A positive statement takes a negative tag; a negative statement takes a positive tag.",
      "layers",
    ],
    [
      "Match the auxiliary",
      "The tag uses the same auxiliary: 'She can swim' becomes 'can't she?'",
      "check",
    ],
    [
      "Add the pronoun",
      "End with the subject as a pronoun: 'The boys are late' becomes 'aren't they?'",
      "people",
    ],
  ],
  { caption: "A question tag is a short question added to the end of a statement." },
);

const deviceTable = table(
  ["Device", "What it does", "Example"],
  [
    ["Simile", "Compares using like or as", "She is as brave as a lion."],
    ["Metaphor", "Says one thing is another", "The classroom was a zoo."],
    ["Personification", "Gives human traits to things", "The wind whispered."],
    ["Alliteration", "Repeats starting sounds", "Peter Piper picked peppers."],
    ["Onomatopoeia", "Words that sound like the noise", "The gate went bang."],
    ["Rhyme", "Words ending with the same sound", "cat / hat, day / play"],
    ["Idiom", "Fixed expression with a special meaning", "It is raining cats and dogs."],
    ["Proverb", "A wise saying", "Practice makes perfect."],
  ],
  "Figures of speech, idioms and proverbs",
);

const homophoneTable = table(
  ["Pair", "First meaning", "Second meaning", "Example"],
  [
    ["there / their", "a place", "belonging to them", "Put it there; their house"],
    ["your / you're", "belonging to you", "you are", "Your bag; you're late"],
    ["its / it's", "belonging to it", "it is", "The dog lost its bone; it's cold"],
    ["to / too", "towards", "also or very", "Go to school; too much"],
    ["then / than", "at that time", "used in comparisons", "We ate then; taller than me"],
    ["weather / whether", "rain or sunshine", "if", "The weather is nice; whether or not"],
  ],
  "Commonly confused words",
);

/* ================================================================== */
/* Concept 1: Clauses, conjunctions and sentence types                 */
/* ================================================================== */

const clausesConjunctions = makeConcept({
  slug: "e7b-clauses-conjunctions",
  title: "Clauses, conjunctions and sentence types",
  summary:
    "Build simple, compound and complex sentences using coordinating and subordinating conjunctions.",
  lesson: {
    objectives: [
      "Tell the difference between a clause and a sentence",
      "Join ideas with coordinating conjunctions (and, but, or, so, yet)",
      "Join ideas with subordinating conjunctions (because, although, when, if)",
      "Punctuate compound and complex sentences correctly",
    ],
    explanation: [
      "A clause is a group of words with a subject and a verb. 'The rain stopped' is a clause; so is 'because it rained'. A simple sentence has one clause: 'The rain stopped.' A compound sentence has two equal clauses joined by a coordinating conjunction such as and, but, or, so or yet: 'The rain stopped, and we went outside.'",
      "A complex sentence has a main clause and a subordinate clause joined by a subordinating conjunction such as because, although, when, if or while. 'Because it rained, we stayed home.' The subordinate clause cannot stand alone; it depends on the main clause. 'Because it rained' by itself is not a complete sentence.",
      "Coordinating conjunctions join ideas of equal weight. 'I wanted to play, but it started raining.' Subordinating conjunctions show the relationship between ideas: because gives a reason, although shows contrast, when and while show time, and if shows a condition.",
      "Punctuation matters. Put a comma before a coordinating conjunction that joins two full clauses: 'I was tired, so I slept early.' When the subordinate clause comes first, put a comma after it: 'Although it was late, we finished the game.' Do not join two clauses with although and but together: 'Although it rained, but we played' is wrong.",
    ],
    keyFacts: [
      {
        title: "Clause",
        statement: "A group of words with a subject and a verb.",
      },
      {
        title: "Simple sentence",
        statement: "One clause: The bell rang.",
      },
      {
        title: "Compound sentence",
        statement: "Two equal clauses joined by and, but, or, so, yet or nor.",
      },
      {
        title: "Complex sentence",
        statement: "A main clause plus a subordinate clause joined by because, although, when, if and similar words.",
      },
      {
        title: "Comma rule",
        statement: "Comma before the coordinating conjunction; comma after a first-position subordinate clause.",
      },
    ],
    workedExample: {
      problem:
        "Join these sentences: 'It was raining. We went outside.' Use a conjunction that shows contrast.",
      diagram: conjunctionTable,
      steps: [
        "The two ideas contrast, so choose a conjunction of contrast: although or but.",
        "With although, one clause becomes subordinate: 'Although it was raining, we went outside.'",
      ],
      answer: "Although it was raining, we went outside.",
    },
    commonMistakes: [
      "Writing a subordinate clause as a complete sentence: 'Because it rained.'",
      "Using although together with but in the same sentence",
      "Joining two clauses with a comma alone (a comma splice): 'It rained, we stayed home.'",
    ],
    realLifeLink:
      "Instructions, news reports and stories all depend on clause joining. 'Power was cut, so the factory closed' tells readers the reason and the result in one clear sentence.",
    diagrams: [conjunctionTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Clause",
      statement: "A clause contains a subject and a verb and can be part of a sentence.",
    },
    {
      kind: "convention",
      title: "One conjunction type per join",
      statement:
        "Use either a coordinating or a subordinating conjunction — never although with but.",
    },
  ],
  questions: [
    q1(
      "e7b-clause-1",
      "foundation",
      "What is a clause?",
      mcq(
        [
          "A group of words with no verb",
          "A group of words with a subject and a verb",
          "Always a complete sentence",
          "A single describing word",
        ],
        1,
      ),
      "A group of words with a subject and a verb",
      ["A clause needs both a subject and a verb."],
    ),
    q1(
      "e7b-clause-2",
      "foundation",
      "Which of these is a simple sentence?",
      mcq(
        [
          "I like tea, and she likes coffee.",
          "Because it rained, we stayed home.",
          "The bell rang loudly.",
          "When the bell rang, everyone ran.",
        ],
        2,
      ),
      "The bell rang loudly.",
      ["A simple sentence has only one clause."],
    ),
    q1(
      "e7b-clause-3",
      "foundation",
      "Which word is a coordinating conjunction?",
      mcq(["because", "although", "but", "when"], 2),
      "but",
      ["But joins two equal ideas; because, although and when are subordinating."],
    ),
    q1(
      "e7b-clause-4",
      "foundation",
      "Which sentence is a compound sentence?",
      mcq(
        [
          "The rain stopped.",
          "Because the rain stopped, we went out.",
          "The rain stopped, and we went outside.",
          "When the rain stopped we cheered.",
        ],
        2,
      ),
      "The rain stopped, and we went outside.",
      ["A compound sentence joins two equal clauses with a coordinating conjunction."],
    ),
    q1(
      "e7b-clause-5",
      "foundation",
      "Choose the best conjunction: 'I wanted to play, ___ it started raining.'",
      mcq(["and", "but", "because", "so"], 1),
      "but",
      ["The two ideas contrast, so but is correct."],
    ),
    q1(
      "e7b-clause-6",
      "foundation",
      "What does 'although' show between two ideas?",
      mcq(["a reason", "a result", "a contrast", "a time"], 2),
      "a contrast",
      ["Although introduces a surprising contrast."],
    ),
    q1(
      "e7b-clause-7",
      "foundation",
      "Which of these is a subordinating conjunction?",
      mcq(["and", "or", "because", "but"], 2),
      "because",
      ["Because joins a dependent clause to a main clause."],
      conjunctionTable,
    ),
    q1(
      "e7b-clause-8",
      "foundation",
      "Give a coordinating conjunction.",
      text(["and", "but", "or", "so", "yet", "nor", "for"]),
      "and",
      ["Accept any of the FANBOYS conjunctions."],
    ),
    q1(
      "e7b-clause-9",
      "standard",
      "Choose the best conjunction: '___ it was late, we continued the game.'",
      mcq(["Because", "Although", "So", "And"], 1),
      "Although",
      ["Continuing despite lateness shows contrast: although."],
    ),
    q1(
      "e7b-clause-10",
      "standard",
      "Choose the best conjunction: 'I studied hard ___ I passed the exam.'",
      mcq(["although", "when", "so", "but"], 2),
      "so",
      ["Studying hard caused passing: so shows the result."],
    ),
    q1(
      "e7b-clause-11",
      "standard",
      "Which sentence is a complex sentence?",
      mcq(
        [
          "I like tea and coffee.",
          "Because it rained, we stayed home.",
          "The bell rang, and everyone ran.",
          "She sings and he dances.",
        ],
        1,
      ),
      "Because it rained, we stayed home.",
      ["A complex sentence has a subordinate clause introduced by because."],
    ),
    q1(
      "e7b-clause-12",
      "standard",
      "In the sentence 'We stayed home because it rained', which part is the subordinate clause?",
      mcq(
        ["We stayed home", "because it rained", "stayed home", "it rained outside"],
        1,
      ),
      "because it rained",
      ["The clause introduced by because depends on the main clause."],
    ),
    q1(
      "e7b-clause-13",
      "standard",
      "Which sentence correctly joins these ideas? 'The bell rang. The pupils rushed out.'",
      mcq(
        [
          "The bell rang, the pupils rushed out.",
          "The bell rang so the pupils rushed out.",
          "The bell rang, so the pupils rushed out.",
          "Because the bell rang the pupils rushed out, so they left.",
        ],
        2,
      ),
      "The bell rang, so the pupils rushed out.",
      ["A compound sentence needs a comma and a coordinating conjunction; 'so' shows the result."],
    ),
    q1(
      "e7b-clause-14",
      "standard",
      "Which sentence punctuates a compound sentence correctly?",
      mcq(
        [
          "I was tired so I slept early.",
          "I was tired, so I slept early.",
          "I was tired so, I slept early.",
          "I, was tired so I slept early.",
        ],
        1,
      ),
      "I was tired, so I slept early.",
      ["Use a comma before the coordinating conjunction joining two clauses."],
    ),
    q1(
      "e7b-clause-15",
      "standard",
      "Choose the best conjunction: 'We were exhausted, ___ we kept working.'",
      mcq(["although", "yet", "because", "if"], 1,
      ),
      "yet",
      ["Yet shows contrast within the sentence: tired but still working."],
    ),
    q1(
      "e7b-clause-16",
      "standard",
      "What does 'since' mean in: 'Since you asked politely, I will help you.'?",
      mcq(["from that time", "because", "before", "although"], 1),
      "because",
      ["Here since gives a reason, like because."],
    ),
    q1(
      "e7b-clause-17",
      "standard",
      "Read the sentence: 'When the rain stopped, we went outside.' Where should the comma go?",
      mcq(
        ["After 'when'", "After 'stopped'", "There is no comma needed", "Before 'we' only"],
        1,
      ),
      "After 'stopped'",
      ["A comma follows a subordinate clause that comes first."],
      passage(
        "prose",
        [
          "[When the rain stopped], we went outside. The air smelled fresh and the puddles shone in the sun.",
        ],
        { title: "A complex sentence" },
      ),
    ),
    q1(
      "e7b-clause-18",
      "standard",
      "Which word correctly completes: '___ you finish your homework, you may watch television.'",
      mcq(["Although", "If", "But", "So"], 1),
      "If",
      ["Finishing homework is the condition for watching TV: if."],
    ),
    bq({
      key: "e7b-clause-19",
      difficulty: "standard",
      prompt:
        "Join these two sentences into one compound sentence using a conjunction: 'The rain stopped. We went outside.'",
      answer: text([
        "The rain stopped, so we went outside.",
        "The rain stopped and we went outside.",
        "The rain stopped, and we went outside.",
        "The rain stopped, then we went outside.",
      ]),
      finalAnswer: "e.g. The rain stopped, so we went outside.",
      steps: [
        ["Identify the two clauses: 'The rain stopped' and 'we went outside'.", "Each clause has a subject and a verb.", "M1"],
        ["Join them with a coordinating conjunction such as so or and, with a comma before it.", "Compound sentences need a conjunction and correct punctuation.", "A1"],
      ],
      notes: ["Accept any sensible coordinating conjunction with correct punctuation."],
    }),
    q1(
      "e7b-clause-20",
      "advanced",
      "Which sentence is best written?",
      mcq(
        [
          "Although it was raining, but we played outside.",
          "Although it was raining we played outside, but we won.",
          "Although it was raining, we played outside.",
          "It was raining, although we played outside, but it stopped.",
        ],
        2,
      ),
      "Although it was raining, we played outside.",
      ["Although already shows contrast; adding but makes the sentence wrong."],
    ),
    q1(
      "e7b-clause-21",
      "advanced",
      "What is wrong with: 'Because it was raining.'?",
      mcq(
        [
          "Nothing — it is a complete sentence",
          "It has no conjunction",
          "It is a subordinate clause that cannot stand alone",
          "It needs a comma before 'because'",
        ],
        2,
      ),
      "It is a subordinate clause that cannot stand alone",
      ["Because-clauses depend on a main clause."],
    ),
    q1(
      "e7b-clause-22",
      "advanced",
      "Which sentence combines the ideas most clearly and correctly?",
      mcq(
        [
          "The match was cancelled, because it rained, so we went home.",
          "Because it rained, the match was cancelled, and we went home.",
          "It rained, the match was cancelled because, we went home.",
          "The match was cancelled because it rained.",
        ],
        3,
      ),
      "The match was cancelled because it rained.",
      ["One clear complex sentence is better than stacking conjunctions."],
    ),
    bq({
      key: "e7b-clause-23",
      difficulty: "advanced",
      prompt:
        "Rewrite as ONE complex sentence using 'because': 'It rained heavily. The match was cancelled.'",
      answer: text([
        "Because it rained heavily, the match was cancelled.",
        "The match was cancelled because it rained heavily.",
      ]),
      finalAnswer: "e.g. Because it rained heavily, the match was cancelled.",
      steps: [
        ["Decide which idea is the reason: the heavy rain caused the cancellation.", "Match the conjunction to the relationship.", "M1"],
        ["Put the reason in a because-clause and keep the result as the main clause, with correct punctuation.", "Complex sentence = main clause + subordinate clause.", "A1"],
      ],
      notes: ["Accept either order of the clauses."],
    }),
  ],
});

/* ================================================================== */
/* Concept 2: Question tags and question forms                        */
/* ================================================================== */

const questionTags = makeConcept({
  slug: "e7b-question-tags",
  title: "Question tags and question forms",
  summary:
    "Form question tags correctly and build wh-questions and yes/no questions with the right word order.",
  lesson: {
    objectives: [
      "Add a correct question tag to positive and negative statements",
      "Choose the right auxiliary for the tag",
      "Form wh-questions with what, where, when, why, how and who",
      "Use do, does and did correctly in questions",
    ],
    explanation: [
      "A question tag is a short question added to the end of a statement, often to check that the listener agrees: 'It is a nice day, isn't it?' A positive statement takes a negative tag, and a negative statement takes a positive tag. 'You are coming, aren't you?' but 'You are not coming, are you?'",
      "The tag uses the same auxiliary or main verb as the statement. 'She can swim' becomes 'can't she?' 'They have finished' becomes 'haven't they?' 'He plays football' becomes 'doesn't he?' — the statement uses a main verb, so the tag uses do/does/did. If there is no auxiliary, use do, does or did.",
      "Some tags are special. 'I am late' becomes 'aren't I?' 'Let's go' becomes 'shall we?' Commands like 'Open the door' take 'will you?' or 'won't you?'",
      "Wh-questions begin with a question word: what, where, when, why, how, who, which and whose. After the question word, use the auxiliary before the subject: 'Where do you live?' 'When did she arrive?' 'Why are they late?' For yes/no questions there is no question word: 'Do you like tea?' 'Has he finished?'",
    ],
    keyFacts: [
      {
        title: "Tag rule",
        statement: "Positive statement → negative tag; negative statement → positive tag.",
      },
      {
        title: "Auxiliary match",
        statement: "The tag repeats the auxiliary: can → can't, have → haven't.",
      },
      {
        title: "No auxiliary",
        statement: "Use do, does or did in the tag when the statement has only a main verb.",
      },
      {
        title: "Special tags",
        statement: "I am → aren't I; let's → shall we; commands → will you.",
      },
    ],
    workedExample: {
      problem: "Add a question tag: 'You like tea.'",
      diagram: tagFlow,
      steps: [
        "The statement is positive, so the tag must be negative.",
        "The main verb is 'like' with no auxiliary, so use do/does: you like → don't you?",
      ],
      answer: "You like tea, don't you?",
    },
    commonMistakes: [
      "Using the same polarity in the tag: 'You are coming, are you?' for a positive statement",
      "Leaving out do/does/did when the statement has only a main verb",
      "Putting the subject before the auxiliary in wh-questions: 'Where you do live?'",
    ],
    realLifeLink:
      "Question tags are everywhere in conversation: 'Nice weather today, isn't it?' 'You haven't seen my pen, have you?' They invite the listener to agree or check.",
    diagrams: [tagFlow],
  },
  principles: [
    {
      kind: "convention",
      title: "Opposite polarity",
      statement: "A question tag has the opposite polarity to its statement.",
    },
    {
      kind: "convention",
      title: "Question order",
      statement: "In questions the auxiliary comes before the subject.",
    },
  ],
  questions: [
    q1(
      "e7b-tag-1",
      "foundation",
      "What is a question tag?",
      mcq(
        [
          "A long question at the start",
          "A short question added to the end of a statement",
          "A question written in speech marks",
          "A question with no auxiliary",
        ],
        1,
      ),
      "A short question added to the end of a statement",
      ["Tags like 'isn't it?' check agreement."],
    ),
    q1(
      "e7b-tag-2",
      "foundation",
      "Complete: 'It's a nice day, ___?'",
      mcq(["is it", "isn't it", "was it", "doesn't it"], 1),
      "isn't it",
      ["Positive statement takes a negative tag with the same auxiliary."],
      tagFlow,
    ),
    q1(
      "e7b-tag-3",
      "foundation",
      "Complete: 'You are coming, ___?'",
      mcq(["are you", "aren't you", "do you", "isn't you"], 1),
      "aren't you",
      ["Positive statement 'you are' takes the negative tag 'aren't you'."],
    ),
    q1(
      "e7b-tag-4",
      "foundation",
      "A positive statement takes which kind of tag?",
      mcq(["a positive tag", "a negative tag", "no tag", "a wh-tag"], 1),
      "a negative tag",
      ["Tags have opposite polarity to the statement."],
    ),
    q1(
      "e7b-tag-5",
      "foundation",
      "Complete: 'She can swim, ___?'",
      mcq(["can she", "can't she", "doesn't she", "isn't she"], 1),
      "can't she",
      ["Match the auxiliary can and make it negative."],
    ),
    q1(
      "e7b-tag-6",
      "foundation",
      "Which question word asks about a place?",
      mcq(["when", "where", "why", "who"], 1),
      "where",
      ["Where asks about place."],
    ),
    q1(
      "e7b-tag-7",
      "foundation",
      "Complete the question: '___ do you live?'",
      mcq(["What", "Where", "Who", "How"], 1),
      "Where",
      ["Asking about a place needs where."],
    ),
    q1(
      "e7b-tag-8",
      "foundation",
      "Complete: '___ is your name?'",
      mcq(["Where", "When", "What", "Why"], 2),
      "What",
      ["What asks about a thing or name."],
    ),
    q1(
      "e7b-tag-9",
      "standard",
      "Complete: 'He didn't come, ___?'",
      mcq(["did he", "didn't he", "does he", "wasn't he"], 0),
      "did he",
      ["Negative statement takes a positive tag; match did."],
    ),
    q1(
      "e7b-tag-10",
      "standard",
      "Complete: 'They have finished, ___?'",
      mcq(["have they", "haven't they", "did they", "don't they"], 1),
      "haven't they",
      ["Positive statement with have takes the negative tag haven't."],
    ),
    q1(
      "e7b-tag-11",
      "standard",
      "Complete: 'Let's go, ___?'",
      mcq(["shall we", "won't we", "don't we", "isn't it"], 0),
      "shall we",
      ["Let's always takes the tag 'shall we?'."],
    ),
    q1(
      "e7b-tag-12",
      "standard",
      "Complete the command: 'Open the door, ___?'",
      mcq(["will you", "are you", "do you", "have you"], 0),
      "will you",
      ["Commands typically take 'will you?' or 'won't you?'."],
    ),
    q1(
      "e7b-tag-13",
      "standard",
      "Complete: 'I'm late, ___?'",
      mcq(["am I not", "aren't I", "amn't I", "isn't I"], 1),
      "aren't I",
      ["The special tag for 'I am' is 'aren't I?'."],
    ),
    q1(
      "e7b-tag-14",
      "standard",
      "Which question is formed correctly?",
      mcq(
        [
          "Where you do live?",
          "Where do you live?",
          "Where live you do?",
          "Do where you live?",
        ],
        1,
      ),
      "Where do you live?",
      ["Question word, then auxiliary, then subject, then main verb."],
    ),
    q1(
      "e7b-tag-15",
      "foundation",
      "Complete: '___ many pupils are there in your class?'",
      mcq(["What", "How", "Why", "Who"], 1),
      "How",
      ["How many asks about number."],
    ),
    q1(
      "e7b-tag-16",
      "standard",
      "Complete: 'He plays football well, ___?'",
      mcq(["plays he", "doesn't he", "isn't he", "not he"], 1),
      "doesn't he",
      ["No auxiliary in the statement, so the tag uses do/does/did: doesn't he."],
    ),
    q1(
      "e7b-tag-17",
      "standard",
      "What does a rising intonation at the end of a question tag usually show?",
      mcq(
        ["the speaker is sure",
        "the speaker is not sure and wants a reply",
        "the speaker is angry",
        "the sentence is not a question"],
        1,
      ),
      "the speaker is not sure and wants a reply",
      ["A rising voice on the tag invites an answer; a falling voice expects agreement."],
    ),
    bq({
      key: "e7b-tag-18",
      difficulty: "standard",
      prompt: "Write the correct question tag: 'You like tea.'",
      answer: text(["don't you", "do you not", "don't you?"]),
      finalAnswer: "You like tea, don't you?",
      steps: [
        ["The statement is positive, so the tag is negative.", "Tags take opposite polarity.", "M1"],
        ["'Like' is a main verb with no auxiliary, so use do/does → don't.", "Use the matching auxiliary in negative form.", "A1"],
        ["Add the subject pronoun 'you'.", "The tag ends with the subject pronoun.", "A1"],
      ],
    }),
    q1(
      "e7b-tag-19",
      "advanced",
      "Complete: 'Nobody came to the meeting, ___?'",
      mcq(["did they", "didn't they", "did he", "wasn't it"], 0),
      "did they",
      ["Nobody is negative in meaning, so the tag is positive: did they."],
    ),
    q1(
      "e7b-tag-20",
      "advanced",
      "Complete: 'You never call me, ___?'",
      mcq(["don't you", "do you", "didn't you", "won't you"], 1),
      "do you",
      ["'Never' makes the statement negative in meaning, so the tag is positive: do you."],
    ),
    q1(
      "e7b-tag-21",
      "advanced",
      "Choose the correct tag: 'This is your book, ___?'",
      mcq(["is it", "isn't it", "doesn't it", "wasn't this"], 1),
      "isn't it",
      ["Match 'is' and keep it negative for a positive statement."],
    ),
    bq({
      key: "e7b-tag-22",
      difficulty: "advanced",
      prompt:
        "Write the correct question tag for: 'There is no time to waste.'",
      answer: text(["is there", "isn't there"]),
      finalAnswer: "There is no time to waste, is there?",
      steps: [
        ["'No' makes the statement negative in meaning, so the tag is positive.", "Negative meaning takes a positive tag.", "M1"],
        ["Match the verb 'is' and keep the same subject 'there'.", "The tag uses the same verb and 'there'.", "A1"],
      ],
      notes: ["'Is there' is the only acceptable tag; 'isn't there' reverses the polarity wrongly."],
    }),
  ],
});

/* ================================================================== */
/* Concept 3: Figurative language                                      */
/* ================================================================== */

const figurativeLanguage = makeConcept({
  slug: "e7b-figurative",
  title: "Figurative language: figures of speech, idioms and proverbs",
  summary:
    "Recognise similes, metaphors, personification and other figures of speech, and understand idioms and proverbs.",
  lesson: {
    objectives: [
      "Identify similes, metaphors, personification and alliteration",
      "Recognise onomatopoeia and rhyme in poetry",
      "Understand common idioms and explain their meanings",
      "Understand proverbs and use them appropriately",
    ],
    explanation: [
      "A simile compares two things using like or as: 'as brave as a lion', 'slept like a log'. A metaphor says one thing IS another without like or as: 'The classroom was a zoo', 'He is a star player.' Both make writing vivid and help readers picture ideas.",
      "Personification gives human qualities to non-human things: 'The wind whispered through the trees', 'The sun smiled down on us.' Alliteration repeats the same starting sound in nearby words: 'Peter Piper picked peppers.' Onomatopoeia uses words that imitate sounds: 'bang', 'buzz', 'splash'. Rhyme is the repetition of ending sounds, common in poems: 'cat/hat', 'day/play'.",
      "An idiom is a fixed expression whose meaning is not the literal meaning of its words: 'It is raining cats and dogs' means it is raining very heavily; 'break a leg' means good luck. Proverbs are short wise sayings, often about life: 'Practice makes perfect', 'Actions speak louder than words', 'Unity is strength.'",
      "Writers use figures of speech to make descriptions interesting and poems musical. Readers use them to picture scenes and understand deeper meanings. When you meet an idiom or proverb you do not know, look for context clues, just as you would for any new word.",
    ],
    keyFacts: [
      {
        title: "Simile",
        statement: "Compares using like or as: as fast as lightning.",
      },
      {
        title: "Metaphor",
        statement: "Says one thing is another: time is money.",
      },
      {
        title: "Personification",
        statement: "Gives human traits to things: the moon watched us.",
      },
      {
        title: "Idiom",
        statement: "Fixed expression with a special meaning: piece of cake = very easy.",
      },
      {
        title: "Proverb",
        statement: "A short wise saying: many hands make light work.",
      },
    ],
    workedExample: {
      problem: "'The exam was a piece of cake.' What does this idiom mean?",
      diagram: deviceTable,
      steps: [
        "Identify the expression: 'a piece of cake' is an idiom.",
        "Its meaning is not literal; it means the exam was very easy.",
      ],
      answer: "The exam was very easy.",
    },
    commonMistakes: [
      "Taking an idiom literally: thinking 'raining cats and dogs' means animals are falling",
      "Calling every comparison a simile; a metaphor has no like or as",
      "Thinking proverbs are facts about the weather rather than wise sayings",
    ],
    realLifeLink:
      "Advertisements use idioms and exaggeration: 'Buy one, get one free — a real steal!' Proverbs appear in conversations and school mottos: 'Unity is strength' is the motto of many Kenyan schools.",
    diagrams: [deviceTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Figurative language",
      statement: "Language that uses comparisons and special expressions beyond literal meaning.",
    },
    {
      kind: "convention",
      title: "Simile vs metaphor",
      statement: "A simile uses like or as; a metaphor states the comparison directly.",
    },
  ],
  questions: [
    q1(
      "e7b-fig-1",
      "foundation",
      "What is a simile?",
      mcq(
        [
          "A word that sounds like a noise",
          "A comparison using like or as",
          "A repeated starting sound",
          "A wise saying",
        ],
        1,
      ),
      "A comparison using like or as",
      ["Similes compare with like or as."],
    ),
    q1(
      "e7b-fig-2",
      "foundation",
      "What is a metaphor?",
      mcq(
        [
          "A comparison saying one thing is another",
          "A comparison using like",
          "A repeated ending sound",
          "Giving human traits to things",
        ],
        0,
      ),
      "A comparison saying one thing is another",
      ["A metaphor states the comparison directly."],
    ),
    q1(
      "e7b-fig-3",
      "foundation",
      "What is personification?",
      mcq(
        [
          "Comparing with as",
          "Giving human qualities to non-human things",
          "Repeating starting sounds",
          "A proverb",
        ],
        1,
      ),
      "Giving human qualities to non-human things",
      ["'The wind whispered' is personification."],
    ),
    q1(
      "e7b-fig-4",
      "foundation",
      "Which is a simile?",
      mcq(
        [
          "The classroom was a zoo.",
          "She is as brave as a lion.",
          "The wind whispered.",
          "Peter Piper picked peppers.",
        ],
        1,
      ),
      "She is as brave as a lion.",
      ["'As ... as' marks a simile."],
      deviceTable,
    ),
    q1(
      "e7b-fig-5",
      "foundation",
      "Which is a metaphor?",
      mcq(
        [
          "He runs like the wind.",
          "The classroom was a zoo.",
          "Bang! went the door.",
          "Practice makes perfect.",
        ],
        1,
      ),
      "The classroom was a zoo.",
      ["A metaphor says the classroom WAS a zoo, with no like or as."],
    ),
    q1(
      "e7b-fig-6",
      "foundation",
      "What is alliteration?",
      mcq(
        [
          "Repeating the same starting sound in nearby words",
          "Repeating the same ending sound",
          "Words that imitate sounds",
          "A comparison using like",
        ],
        0,
      ),
      "Repeating the same starting sound in nearby words",
      ["'Peter Piper' repeats the p sound."],
    ),
    q1(
      "e7b-fig-7",
      "foundation",
      "What is onomatopoeia?",
      mcq(
        [
          "A wise saying",
          "Words that imitate the sounds they describe",
          "A repeated starting sound",
          "A comparison using as",
        ],
        1,
      ),
      "Words that imitate the sounds they describe",
      ["Bang, buzz and splash are onomatopoeic words."],
    ),
    q1(
      "e7b-fig-8",
      "foundation",
      "Which words rhyme?",
      mcq(["cat / dog", "cat / hat", "sun / moon", "run / fast"], 1),
      "cat / hat",
      ["Rhyme means the words end with the same sound."],
    ),
    q1(
      "e7b-fig-9",
      "standard",
      "'The sun smiled down on the players.' Which figure of speech is this?",
      mcq(["simile", "metaphor", "personification", "alliteration"], 2),
      "personification",
      ["The sun is given the human action of smiling."],
    ),
    q1(
      "e7b-fig-10",
      "standard",
      "Choose the best simile to complete: 'The boy was ___ when he heard the news.'",
      mcq(
        ["a stone",
        "as white as chalk",
        "the wind",
        "a piece of cake"],
        1,
      ),
      "as white as chalk",
      ["Pale with shock or fear is compared to chalk using as ... as."],
    ),
    q1(
      "e7b-fig-11",
      "standard",
      "'It is raining cats and dogs.' What does this idiom mean?",
      mcq(
        ["animals are falling from the sky",
        "it is raining very heavily",
        "the weather is warm",
        "someone is very angry"],
        1,
      ),
      "it is raining very heavily",
      ["Idioms have meanings beyond their literal words."],
      passage(
        "prose",
        [
          "As Wanjiru left for school, she looked up and saw black clouds. 'It is raining cats and dogs,' she said, running for cover.",
        ],
        { title: "An idiom in context" },
      ),
    ),
    q1(
      "e7b-fig-12",
      "standard",
      "Which sentence uses a metaphor?",
      mcq(
        [
          "Her voice was like music.",
          "Her voice was music to our ears.",
          "She sang as sweetly as a bird.",
          "The birds sang in the morning.",
        ],
        1,
      ),
      "Her voice was music to our ears.",
      ["'Was music' states the comparison directly — a metaphor."],
    ),
    q1(
      "e7b-fig-13",
      "standard",
      "What does the proverb 'Practice makes perfect' mean?",
      mcq(
        [
          "you must be perfect before you practise",
          "repeated practice leads to skill",
          "perfect people never practise",
          "practice is only for games"
        ],
        1,
      ),
      "repeated practice leads to skill",
      ["The proverb praises steady practice."],
    ),
    q1(
      "e7b-fig-14",
      "foundation",
      "'I've told you a million times!' is an example of:",
      mcq(["a simile", "hyperbole", "personification", "rhyme"], 1),
      "hyperbole",
      ["Hyperbole is deliberate exaggeration."],
    ),
    q1(
      "e7b-fig-15",
      "standard",
      "Choose the sentence with alliteration.",
      mcq(
        [
          "The cat sat on the mat.",
          "Slowly the snail slid.",
          "Big brown bears played.",
          "He ran fast today.",
        ],
        2,
      ),
      "Big brown bears played.",
      ["The repeated b sound is alliteration."],
    ),
    q1(
      "e7b-fig-16",
      "standard",
      "What does 'The exam was a piece of cake' mean?",
      mcq(
        [
          "the exam served cake",
          "the exam was very easy",
          "the exam was very long",
          "the exam was cancelled"
        ],
        1,
      ),
      "the exam was very easy",
      ["'A piece of cake' is an idiom meaning very easy."],
    ),
    bq({
      key: "e7b-fig-17",
      difficulty: "standard",
      prompt:
        "Write a simile to describe a very fast runner.",
      answer: text([
        "as fast as lightning",
        "as fast as the wind",
        "like the wind",
        "faster than the wind",
        "as quick as a cheetah",
        "like an arrow",
      ]),
      finalAnswer: "e.g. The runner was as fast as lightning.",
      steps: [
        ["A simile compares using like or as.", "Choose the comparison marker.", "M1"],
        ["Pick something known for speed, such as lightning, the wind or a cheetah.", "The comparison must suit 'fast'.", "A1"],
      ],
      notes: ["Accept any sensible simile about speed using like or as."],
    }),
    q1(
      "e7b-fig-18",
      "advanced",
      "Why does a writer use personification in 'The angry storm punished the coast'?",
      mcq(
        [
          "to give the storm human feelings and make it vivid",
          "to tell the weather forecast",
          "to make the sentence shorter",
          "to show the storm was kind"
        ],
        0,
      ),
      "to give the storm human feelings and make it vivid",
      ["Personification makes things seem alive and helps readers feel the scene."],
    ),
    q1(
      "e7b-fig-19",
      "advanced",
      "Which is the better metaphor for a crowded market?",
      mcq(
        [
          "The market was like a busy place with many people.",
          "The market was a beehive of activity.",
          "The market had many people in it.",
          "The market was very busy today.",
        ],
        1,
      ),
      "The market was a beehive of activity.",
      ["A metaphor creates a strong, compact image; the others are plain or a simile."],
    ),
    q1(
      "e7b-fig-20",
      "advanced",
      "What does the proverb 'Many hands make light work' mean?",
      mcq(
        [
          "many people make work easy to carry",
          "working together makes a task easier",
          "light work needs many hands",
          "only strong people should work"
        ],
        1,
      ),
      "working together makes a task easier",
      ["The proverb praises cooperation."],
    ),
    q1(
      "e7b-fig-21",
      "advanced",
      "Choose the best explanation of 'break a leg' said to a performer.",
      mcq(
        [
          "the performer will fall",
          "an expression wishing good luck",
          "the stage is dangerous",
          "the show is cancelled"
        ],
        1,
      ),
      "an expression wishing good luck",
      ["'Break a leg' is an idiom used to wish performers success."],
    ),
  ],
});

/* ================================================================== */
/* Concept 4: Homophones and commonly confused words                  */
/* ================================================================== */

const homophones = makeConcept({
  slug: "e7b-homophones",
  title: "Homophones and commonly confused words",
  summary:
    "Choose the correct word among homophones and commonly confused pairs such as their/there, your/you're and to/too.",
  lesson: {
    objectives: [
      "Distinguish homophones such as there/their, your/you're, its/it's",
      "Use to, too and two correctly",
      "Use then and than correctly",
      "Choose between weather/whether and other commonly confused words",
    ],
    explanation: [
      "Homophones are words that sound the same but have different meanings and spellings: there, their and they're; your and you're; its and it's; to, too and two; then and than; weather and whether. Because they sound alike, writers must choose carefully by meaning.",
      "'There' points to a place or introduces a sentence: 'Put the book there.' 'Their' shows possession by them: 'Their house is big.' 'They're' is short for 'they are': 'They're coming home.' 'Your' shows possession by you: 'Your bag is here.' 'You're' is short for 'you are': 'You're late.' 'Its' shows possession by a thing: 'The dog wagged its tail.' 'It's' is short for 'it is': 'It's raining.'",
      "'To' shows direction or the infinitive: 'Go to school', 'to run'. 'Too' means also or more than enough: 'I want one too', 'too much'. 'Two' is the number: 'two pupils'. 'Then' means at that time: 'We ate, then we played.' 'Than' is used in comparisons: 'taller than me'.",
      "'Weather' is rain or sunshine; 'whether' means if: 'I do not know whether it will rain.' 'Hear' means to listen with the ears; 'here' means this place. 'Where' asks about place; 'wear' means to have clothes on. 'Piece' is a part; 'peace' is calmness. Always read the whole sentence to check which meaning fits.",
    ],
    keyFacts: [
      {
        title: "there / their / they're",
        statement: "Place / belonging to them / they are.",
      },
      {
        title: "your / you're",
        statement: "Belonging to you / you are.",
      },
      {
        title: "its / it's",
        statement: "Belonging to it / it is.",
      },
      {
        title: "to / too / two",
        statement: "Direction or infinitive / also, very / the number 2.",
      },
      {
        title: "then / than",
        statement: "At that time / used in comparisons.",
      },
      {
        title: "weather / whether",
        statement: "Rain or sunshine / if.",
      },
    ],
    workedExample: {
      problem: "Choose the correct word: '___ going to love this gift.'",
      diagram: homophoneTable,
      steps: [
        "The sentence needs 'you are' in contracted form.",
        "You're = you are. 'Your' shows possession and does not fit.",
      ],
      answer: "You're",
    },
    commonMistakes: [
      "Writing 'their' when you mean 'there' or 'they're'",
      "Using 'its' where 'it's' (it is) is needed, and vice versa",
      "Confusing 'then' (time) with 'than' (comparison)",
      "Writing 'weather' for 'whether'",
    ],
    realLifeLink:
      "Spell-checkers and autocorrect often miss these errors because the words are real. Reading your writing aloud helps: 'they're' sounds like 'they are', and if that does not fit, choose 'their' or 'there'.",
    diagrams: [homophoneTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Check the meaning",
      statement: "Pick the homophone whose meaning fits the sentence, not just the sound.",
    },
    {
      kind: "convention",
      title: "Apostrophe test",
      statement:
        "you're, it's and they're contain apostrophes because they are contractions; your and its do not.",
    },
  ],
  questions: [
    q1(
      "e7b-hom-1",
      "foundation",
      "Complete: 'Put the bag over ___. (a place)'",
      mcq(["their", "there", "they're", "they are"], 1),
      "there",
      ["There points to a place."],
      homophoneTable,
    ),
    q1(
      "e7b-hom-2",
      "foundation",
      "Complete: '___ house is very big.' (belonging to them)",
      mcq(["There", "Their", "They're", "Theirs'"], 1),
      "Their",
      ["Their shows possession by them."],
    ),
    q1(
      "e7b-hom-3",
      "foundation",
      "Complete: '___ coming to the party tonight.' (they are)",
      mcq(["Their", "There", "They're", "Them"], 2),
      "They're",
      ["They're is short for they are."],
    ),
    q1(
      "e7b-hom-4",
      "foundation",
      "Complete: 'Is this ___ pen?' (belonging to you)",
      mcq(["you're", "your", "yours", "you"], 1),
      "your",
      ["Your shows possession; you're means you are."],
    ),
    q1(
      "e7b-hom-5",
      "foundation",
      "Complete: '___ late for class.' (you are)",
      mcq(["Your", "You're", "Yours", "Youre"], 1),
      "You're",
      ["You're is the contraction of you are."],
    ),
    q1(
      "e7b-hom-6",
      "foundation",
      "Complete: 'The cat licked ___ paw.' (belonging to it)",
      mcq(["it's", "its", "its'", "it is"], 1),
      "its",
      ["Its shows possession by a thing; it's means it is."],
    ),
    q1(
      "e7b-hom-7",
      "foundation",
      "Complete: '___ raining outside.' (it is)",
      mcq(["Its", "It's", "Its'", "It is'"], 1),
      "It's",
      ["It's is short for it is."],
    ),
    q1(
      "e7b-hom-8",
      "foundation",
      "Which sentence uses 'to' correctly?",
      mcq(
        ["I want two go home.",
        "I want to go home.",
        "I want too go home.",
        "I want 2 go home now today."],
        1,
      ),
      "I want to go home.",
      ["To introduces the infinitive 'to go'."],
    ),
    q1(
      "e7b-hom-9",
      "standard",
      "Complete: 'I like mangoes ___.' (also)",
      mcq(["to", "too", "two", "tow"], 1),
      "too",
      ["Too means also or very."],
    ),
    q1(
      "e7b-hom-10",
      "standard",
      "Complete: 'The bag is ___ heavy to carry.' (very)",
      mcq(["to", "too", "two", "tow"], 1),
      "too",
      ["Too before an adjective means very."],
    ),
    q1(
      "e7b-hom-11",
      "standard",
      "Complete: 'We ate dinner, ___ we played cards.' (at that time)",
      mcq(["than", "then", "that", "them"], 1),
      "then",
      ["Then refers to time; than is used in comparisons."],
    ),
    q1(
      "e7b-hom-12",
      "standard",
      "Complete: 'My brother is taller ___ me.' (comparison)",
      mcq(["then", "than", "that", "them"], 1),
      "than",
      ["Than follows comparative adjectives."],
    ),
    q1(
      "e7b-hom-13",
      "standard",
      "Complete: 'I do not know ___ it will rain.' (if)",
      mcq(["weather", "whether", "wether", "weather's"], 1),
      "whether",
      ["Whether means if; weather is rain or sunshine."],
    ),
    q1(
      "e7b-hom-14",
      "standard",
      "Which word means 'to listen with the ears'?",
      mcq(["here", "hear", "hair", "hare"], 1),
      "hear",
      ["Hear is a verb about listening."],
    ),
    q1(
      "e7b-hom-15",
      "standard",
      "Which sentence is correct?",
      mcq(
        ["Their going to the market.",
        "They're going to the market.",
        "There going to the market.",
        "They going to the market."],
        1,
      ),
      "They're going to the market.",
      ["They're = they are, which fits before 'going'."],
    ),
    q1(
      "e7b-hom-16",
      "foundation",
      "Which word is a number?",
      mcq(["to", "too", "two", "tow"], 2),
      "two",
      ["Two is the number 2."],
    ),
    q1(
      "e7b-hom-17",
      "standard",
      "Complete: '___ is my pen? I cannot find it.' (place)",
      mcq(["Were", "Wear", "Where", "Weather"], 2),
      "Where",
      ["Where asks about place."],
    ),
    bq({
      key: "e7b-hom-18",
      difficulty: "standard",
      prompt:
        "Choose the correct word and explain: 'The pupils left ___ bags in the classroom.'",
      answer: text(["their"]),
      finalAnswer: "The pupils left their bags in the classroom.",
      steps: [
        ["The word shows possession by the pupils.", "Possession uses their, not there or they're.", "M1"],
        ["Insert 'their' and check: 'their bags' = the bags belonging to them.", "Read the sentence with the chosen word.", "A1"],
      ],
    }),
    q1(
      "e7b-hom-19",
      "advanced",
      "Choose the correct sentence.",
      mcq(
        [
          "Its going to rain, so wear a coat.",
          "It's going to rain, so wear a coat.",
          "Its' going to rain, so where a coat.",
          "It's going to rain, so were a coat."],
        1,
      ),
      "It's going to rain, so wear a coat.",
      ["It's = it is; wear = to have clothes on."],
    ),
    q1(
      "e7b-hom-20",
      "advanced",
      "Which word correctly completes: 'The medicine may ___ how you feel.' (influence)?",
      mcq(["effect", "affect", "effects", "affects"], 1),
      "affect",
      ["Affect is usually a verb meaning to influence; effect is usually a noun."],
    ),
    q1(
      "e7b-hom-21",
      "advanced",
      "Correct the sentence: 'Their going to there house, its to big.'",
      mcq(
        [
          "They're going to their house, it's too big.",
          "Their going to there house, it's to big.",
          "They're going to there house, its too big.",
          "There going to they're house, it's too big."
        ],
        0,
      ),
      "They're going to their house, it's too big.",
      ["They're = they are; their = possession; it's = it is; too = very."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                              */
/* ------------------------------------------------------------------ */

export const english7ExpandB: StrandSeed = {
  slug: "sentences-and-language-use",
  title: "Sentences and Language in Use",
  subStrands: [
    {
      slug: "sentence-structure",
      title: "Sentence Structure",
      description:
        "Build simple, compound and complex sentences and form question tags and questions correctly.",
      concepts: [clausesConjunctions, questionTags],
    },
    {
      slug: "figurative-and-word-choice",
      title: "Figurative Language and Word Choice",
      description:
        "Recognise figures of speech, idioms and proverbs, and choose the correct homophone.",
      concepts: [figurativeLanguage, homophones],
    },
  ],
};
