import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 9 English — SECOND expansion strand.
 * Covers NEW topics not already in the grade's strands and not in
 * expand_a.ts (skimming/scanning/inference, context clues and figurative
 * language, direct and reported speech, conditionals and the passive):
 * subject-verb agreement (concord), the remaining word classes
 * (adjectives, adverbs, prepositions, conjunctions, interjections),
 * expository and argumentative writing, and discussion and interview
 * techniques.
 * Question keys are prefixed "e9b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const clubMeeting = passage(
  "dialogue",
  [
    "Chair: 'Thank you all for coming. We will discuss the school garden project today.'",
    "Baraka: 'I think we should plant vegetables first, because they are ready to eat quickly.'",
    "Achieng: 'Adding to what Baraka said, I suggest we also plant trees for shade.'",
    "Chair: 'That is a good point. What does everyone think?'",
    "Wanjiru: 'I see your point, but we need water pipes before we plant anything.'",
    "Chair: 'Let us summarise: we agreed to ask the bursar for pipes, then plant vegetables and trees.'",
  ],
  { title: "A Club Meeting", source: "A class discussion transcript" },
);

const essayExtract = passage(
  "prose",
  [
    "The school garden is more than a place for planting; it is a classroom without walls.",
    "When pupils grow vegetables, they learn patience, because seeds do not grow overnight.",
    "They also learn responsibility, since a neglected garden soon fills with weeds.",
    "Furthermore, the garden teaches pupils where their food comes from.",
    "Therefore, every school should have a garden, even a small one.",
  ],
  {
    title: "Why Every School Should Have a Garden",
    source: "An expository essay extract",
  },
);

const concordTable = table(
  ["Subject type", "Verb agreement", "Example"],
  [
    ["Singular subject", "singular verb", "The boy walks to school."],
    ["Plural subject", "plural verb", "The boys walk to school."],
    ["Each / every", "singular verb", "Each pupil has a book."],
    ["Everyone / nobody", "singular verb", "Everyone is welcome."],
    [
      "Subjects joined by and",
      "plural verb",
      "The teacher and the head are here.",
    ],
    [
      "Subjects joined by or / nor",
      "verb agrees with the nearer subject",
      "Neither the teacher nor the pupils were late.",
    ],
    ["Collective noun as a unit", "singular verb", "The class was quiet."],
    ["A number of", "plural verb", "A number of pupils were absent."],
    ["The number of", "singular verb", "The number of pupils is rising."],
  ],
  "Subject-verb agreement rules",
);

const wordClassTable = table(
  ["Word class", "Job", "Example"],
  [
    ["Adjective", "Describes a noun or pronoun", "a tall building"],
    ["Adverb", "Describes a verb, adjective or other adverb", "ran quickly"],
    ["Preposition", "Shows position, time or direction", "under the table"],
    ["Conjunction", "Joins words, phrases or clauses", "bread and butter"],
    ["Interjection", "Expresses sudden feeling", "Wow! What a goal!"],
  ],
  "The main word classes at Grade 9",
);

const essayFlow = flow(
  "Building an expository essay",
  [
    [
      "Choose a topic you understand",
      "Pick a subject with enough material for three paragraphs.",
      "bulb",
    ],
    [
      "Write a thesis statement",
      "One clear sentence in the introduction that states your main idea.",
      "box",
    ],
    [
      "Plan the body paragraphs",
      "Give each paragraph one main point with a topic sentence.",
      "layers",
    ],
    [
      "Link the ideas",
      "Use linking words such as furthermore, however and therefore.",
      "cog",
    ],
    [
      "Conclude without new ideas",
      "Restate the main points and finish with a strong final sentence.",
      "check",
    ],
  ],
  {
    caption: "Every essay moves from planning to a finished, well-linked text.",
  },
);

const interviewTable = table(
  ["Question type", "What it does", "Example"],
  [
    [
      "Open question",
      "Invites explanation and opinions",
      "What do you think about the new canteen?",
    ],
    [
      "Closed question",
      "Gets a short fact or yes/no answer",
      "Do you like the new canteen?",
    ],
    [
      "Probing / follow-up",
      "Digs deeper into an answer",
      "Why do you say that?",
    ],
    [
      "Leading question",
      "Pushes the interviewee towards one answer — avoid it",
      "You agree the canteen food is terrible, don't you?",
    ],
  ],
  "Question types in an interview",
);

const discussionFlow = flow(
  "Steps of a good discussion",
  [
    [
      "Prepare your points",
      "Jot down ideas and facts before the discussion starts.",
      "bulb",
    ],
    [
      "Take your turn politely",
      "Wait for the chair to invite you; never interrupt.",
      "hand",
    ],
    [
      "Build on others",
      "Add to a point with 'Adding to what Amina said...'",
      "layers",
    ],
    [
      "Disagree politely",
      "Use 'I see your point, but...' instead of 'You are wrong.'",
      "heart",
    ],
    [
      "Summarise and agree",
      "End by restating what the group decided.",
      "check",
    ],
  ],
  { caption: "Good discussions end with shared understanding, not argument." },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Grammar usage                                         */
/* ------------------------------------------------------------------ */

const subjectVerbAgreement = makeConcept({
  slug: "e9b-subject-verb-agreement",
  title: "Subject-verb agreement (concord)",
  summary:
    "Make the verb agree with its subject in number and person, even when words or phrases come between them.",
  lesson: {
    objectives: [
      "Make singular subjects take singular verbs and plural subjects take plural verbs",
      "Handle special subjects: each/every, everyone/nobody, collective nouns and 'a/the number of'",
      "Agree verbs correctly when subjects are joined by and, or or nor",
      "Spot and correct concord errors in sentences",
    ],
    explanation: [
      "Subject-verb agreement, or concord, means the verb must match its subject in number and person. A singular subject takes a singular verb: 'The boy walks', 'She has a pen', 'It was late.' A plural subject takes a plural verb: 'The boys walk', 'They have pens', 'They were late.' In the present simple, singular verbs end in -s (walks, has, goes) while plural verbs do not (walk, have, go).",
      "Words between the subject and the verb do not change the agreement. In 'The tall trees in our school garden drop their leaves in June', the subject is 'trees', so the verb is 'drop', not 'drops'. Phrases like 'with', 'together with', 'as well as' and 'along with' do not make the subject plural: 'The headteacher, as well as the teachers, was present.'",
      "Some subjects have fixed agreement. 'Each', 'every', 'either', 'neither', 'everyone', 'everybody', 'someone', 'nobody' and 'nothing' take a singular verb. Collective nouns such as class, team, family, committee and flock take a singular verb when the group acts as one unit ('The class was quiet') and a plural verb when members act separately ('The class were arguing among themselves' is informal; formal writing prefers 'The members of the class were arguing'). 'A number of pupils' means 'many pupils' and takes a plural verb, but 'the number of pupils' is singular: 'The number of pupils is rising.'",
      "When subjects are joined by 'and', the verb is usually plural: 'The teacher and the head are present.' When joined by 'or' or 'nor', the verb agrees with the nearer subject: 'Neither the teacher nor the pupils were late' but 'Neither the pupils nor the teacher was late.' With 'there is/are', the verb agrees with what follows: 'There are many books' but 'There is one book.'",
    ],
    keyFacts: [
      {
        title: "Basic rule",
        statement:
          "Singular subject → singular verb; plural subject → plural verb.",
      },
      {
        title: "Intervening phrases",
        statement:
          "Words between subject and verb (with, as well as, in the garden) never change the verb.",
      },
      {
        title: "Singular-looking plurals",
        statement:
          "Each, every, everyone, nobody, neither and nothing all take singular verbs.",
      },
      {
        title: "A number of vs the number of",
        statement:
          "'A number of' takes a plural verb; 'the number of' takes a singular verb.",
      },
      {
        title: "Joined subjects",
        statement:
          "and → plural verb; or/nor → verb agrees with the nearer subject.",
      },
    ],
    workedExample: {
      problem: "Choose the correct verb: 'Each of the boys ___ (have) a pen.'",
      steps: [
        "Find the real subject: 'each', not 'boys'.",
        "'Each' is always singular.",
        "So the singular verb 'has' is correct.",
      ],
      answer: "Each of the boys has a pen.",
    },
    commonMistakes: [
      "Agreeing the verb with a noun inside an intervening phrase instead of the true subject",
      "Using a plural verb after 'each', 'every', 'everyone' or 'neither'",
      "Confusing 'a number of' (plural) with 'the number of' (singular)",
      "Making the verb agree with the first of two subjects joined by or/nor instead of the nearer one",
    ],
    realLifeLink:
      "Concord errors are the most common grammar mistake in Kenyan school essays and KCSE English papers; agreement is checked in every sentence you write.",
    diagrams: [
      concordTable,
      img(LANG_IMG.library, "Pupils checking their grammar books"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Subject first",
      statement:
        "Always find the true subject before choosing the verb; ignore phrases that come between.",
    },
    {
      kind: "principle",
      title: "Fixed singulars",
      statement:
        "Each, every, everyone, nobody, neither and nothing always take singular verbs.",
    },
  ],
  questions: [
    q1(
      "e9b-conc-01",
      "foundation",
      "What does subject-verb agreement (concord) mean?",
      mcq(
        [
          "The verb must match the subject in number and person",
          "The verb must be long",
          "The subject must come first always",
          "Verbs must rhyme with subjects",
        ],
        0,
      ),
      "The verb must match the subject in number and person",
      ["Concord means the verb agrees with its subject."],
    ),
    q1(
      "e9b-conc-02",
      "foundation",
      "Choose the correct verb: 'She ___ to school every day.'",
      mcq(["walk", "walks", "walking", "walked"], 1),
      "walks",
      [
        "Singular subject 'she' takes the singular verb 'walks' in the present simple.",
      ],
    ),
    q1(
      "e9b-conc-03",
      "foundation",
      "Choose the correct verb: 'The boys ___ playing football.'",
      mcq(["is", "are", "was being", "be"], 1),
      "are",
      ["Plural subject 'the boys' takes 'are'."],
    ),
    q1(
      "e9b-conc-04",
      "foundation",
      "Choose the correct verb: 'Each pupil ___ a library book.'",
      mcq(["have", "has", "are having", "having"], 1),
      "has",
      ["'Each' is always singular, so it takes 'has'."],
    ),
    q1(
      "e9b-conc-05",
      "foundation",
      "Choose the correct verb: 'Everyone ___ welcome to the meeting.'",
      mcq(["are", "were", "is", "be"], 2),
      "is",
      ["'Everyone' is singular and takes 'is'."],
    ),
    q1(
      "e9b-conc-06",
      "foundation",
      "Choose the correct verb: 'The tall trees in our school garden ___ their leaves in June.'",
      mcq(["drops", "drop", "dropping", "has dropped"], 1),
      "drop",
      [
        "The subject is 'trees' (plural); 'in our school garden' does not change it.",
      ],
    ),
    q1(
      "e9b-conc-07",
      "foundation",
      "Choose the correct verb: 'Neither of the answers ___ correct.'",
      mcq(["are", "is", "were", "be"], 1),
      "is",
      ["'Neither' is singular and takes 'is'."],
    ),
    q1(
      "e9b-conc-08",
      "foundation",
      "Choose the correct verb: 'There ___ many books on the shelf.'",
      mcq(["is", "was", "are", "has"], 2),
      "are",
      [
        "After 'there', the verb agrees with what follows: 'many books' is plural.",
      ],
    ),
    q1(
      "e9b-conc-09",
      "foundation",
      "Choose the correct verb: 'A number of pupils ___ absent yesterday.'",
      mcq(["was", "were", "is being", "has"], 1),
      "were",
      ["'A number of' means many and takes a plural verb."],
    ),
    q1(
      "e9b-conc-10",
      "standard",
      "Choose the correct verb: 'The class, with its thirty pupils, ___ very noisy.'",
      mcq(["were", "was", "are being", "have been"], 1),
      "was",
      [
        "The subject is 'the class' (singular); 'with its thirty pupils' does not make it plural.",
      ],
    ),
    q1(
      "e9b-conc-11",
      "standard",
      "Choose the correct verb: 'Either the teacher or the pupils ___ wrong.'",
      mcq(["was", "were", "is", "has been"], 1),
      "were",
      ["With 'or', the verb agrees with the nearer subject: 'the pupils'."],
    ),
    q1(
      "e9b-conc-12",
      "standard",
      "Choose the correct verb: 'The committee ___ decided on the new rules.'",
      mcq(["have", "has", "are", "were"], 1),
      "has",
      ["A collective noun acting as one unit takes a singular verb."],
    ),
    q1(
      "e9b-conc-13",
      "standard",
      "Choose the correct verb: 'The news from the village ___ surprising.'",
      mcq(["are", "were", "is", "have been"], 2),
      "is",
      ["'News' looks plural but is singular."],
    ),
    q1(
      "e9b-conc-14",
      "standard",
      "Choose the correct verb: 'One of my friends ___ in Mombasa.'",
      mcq(["live", "lives", "are living", "have lived"], 1),
      "lives",
      ["The subject is 'one' (singular); 'of my friends' is just a phrase."],
    ),
    q1(
      "e9b-conc-15",
      "standard",
      "Choose the correct verb: 'Many of the boys ___ football after school.'",
      mcq(["plays", "play", "is playing", "plays being"], 1),
      "play",
      ["'Many of the boys' is plural, so 'play'."],
    ),
    q1(
      "e9b-conc-16",
      "standard",
      "Choose the correct verb: 'Mathematics ___ my best subject.'",
      mcq(["are", "were", "is", "have been"], 2),
      "is",
      ["School subjects like mathematics are singular."],
    ),
    q1(
      "e9b-conc-17",
      "standard",
      "Choose the correct verb: 'Both the teacher and the headteacher ___ present at the meeting.'",
      mcq(["was", "were", "is", "has been"], 1),
      "were",
      ["Subjects joined by 'and' take a plural verb."],
    ),
    q1(
      "e9b-conc-18",
      "standard",
      "Choose the correct verb: 'The cattle ___ grazing in the field.'",
      mcq(["is", "was", "are", "has been"], 2),
      "are",
      ["'Cattle' is a plural noun and takes 'are'."],
    ),
    bq({
      key: "e9b-conc-19",
      difficulty: "standard",
      prompt: "Correct the sentence: 'Each of the boys have a new pen.'",
      answer: text(["each of the boys has a new pen"]),
      finalAnswer: "Each of the boys has a new pen.",
      steps: [
        [
          "Find the true subject: 'each'.",
          "Ignore the phrase 'of the boys'.",
          "B1",
        ],
        [
          "'Each' is singular, so the verb must be 'has', not 'have'.",
          "Apply the singular-verb rule.",
          "M1",
        ],
        ["Write the corrected sentence.", "Produce the final answer.", "A1"],
      ],
      notes: ["The answer must use 'has'."],
    }),
    q1(
      "e9b-conc-20",
      "advanced",
      "Choose the correct verb: 'The number of pupils in the class ___ rising every year.'",
      mcq(["are", "is", "were", "have been"], 1),
      "is",
      ["'The number of' is a singular subject meaning the figure itself."],
    ),
    bq({
      key: "e9b-conc-21",
      difficulty: "advanced",
      prompt:
        "Complete and explain: 'Neither the teacher nor the pupils ___ (be) informed about the change.'",
      answer: text(["were informed", "was informed"]),
      finalAnswer:
        "Neither the teacher nor the pupils were informed about the change. (The verb agrees with the nearer subject, 'the pupils'.)",
      steps: [
        [
          "With 'neither...nor', the verb agrees with the nearer subject.",
          "Recall the joined-subject rule.",
          "M1",
        ],
        [
          "The nearer subject is 'the pupils' (plural), so use 'were'.",
          "Apply proximity agreement.",
          "M1",
        ],
        [
          "Write the complete sentence and the reason.",
          "Produce the final answer.",
          "A1",
        ],
      ],
      notes: [
        "If the order were reversed — 'Neither the pupils nor the teacher' — the answer would be 'was informed'.",
      ],
    }),
    q1(
      "e9b-conc-22",
      "advanced",
      "Which sentence is correct?",
      mcq(
        [
          "Everybody in the three classes are invited.",
          "Everybody in the three classes is invited.",
          "Everybody in the three classes were invited.",
          "Everybody in the three classes be invited.",
        ],
        1,
      ),
      "Everybody in the three classes is invited.",
      [
        "'Everybody' is singular even though 'classes' is plural; the phrase between does not count.",
      ],
    ),
  ],
});

const wordClasses = makeConcept({
  slug: "e9b-word-classes",
  title:
    "Word classes: adjectives, adverbs, prepositions, conjunctions and interjections",
  summary:
    "Identify and use adjectives, adverbs, prepositions, conjunctions and interjections correctly in sentences.",
  lesson: {
    objectives: [
      "Identify adjectives and adverbs and use them correctly",
      "Use prepositions of place, time and direction",
      "Distinguish coordinating from subordinating conjunctions",
      "Recognise and punctuate interjections",
    ],
    explanation: [
      "An adjective describes a noun or pronoun: 'a tall boy', 'the soup is hot'. It usually comes before the noun or after a linking verb. Adjectives have three forms: positive (beautiful), comparative (more beautiful / prettier) and superlative (the most beautiful / the prettiest). When several adjectives describe one noun, opinion comes before size, age, colour and material: 'a beautiful old wooden table'.",
      "An adverb describes a verb, an adjective or another adverb. Many adverbs end in -ly: quickly, slowly, carefully. But not all -ly words are adverbs and not all adverbs end in -ly (fast, well, often). 'She sings beautifully' (adverb describes the verb); 'a very beautiful song' (adverb describes the adjective); 'She sang very beautifully' (adverb describes an adverb). Adverbs of manner often come after the verb or at the end of the sentence.",
      "A preposition shows the relationship between a noun and another word: position (on, under, beside, between), time (at, on, in, before, after) and direction (to, into, towards, from). Use 'at' for clock times and 'on' for days and dates, 'in' for months, years and parts of the day: at 7 o'clock, on Monday, in March, in the morning — but 'at night'.",
      "Conjunctions join words or clauses. Coordinating conjunctions (FANBOYS: for, and, nor, but, or, yet, so) join equal parts. Subordinating conjunctions (because, although, when, while, since, if, unless) join a main clause to a dependent clause. An interjection expresses sudden feeling and usually stands alone with an exclamation mark: 'Wow!', 'Ouch!', 'Alas!'.",
    ],
    keyFacts: [
      {
        title: "Adjective",
        statement:
          "Describes a noun or pronoun; has positive, comparative and superlative forms.",
      },
      {
        title: "Adverb",
        statement:
          "Describes a verb, adjective or adverb; often ends in -ly but not always.",
      },
      {
        title: "Preposition",
        statement:
          "Shows position, time or direction: at 5 pm, on Monday, in March, under the desk.",
      },
      {
        title: "Conjunction",
        statement:
          "Joins words or clauses: coordinating (and, but, so) or subordinating (because, although, when).",
      },
      {
        title: "Interjection",
        statement:
          "Expresses sudden emotion and is followed by an exclamation mark.",
      },
    ],
    workedExample: {
      problem:
        "Identify the word class of 'quickly' in: 'The runner moved quickly across the finish line.'",
      steps: [
        "Ask what 'quickly' describes — it describes how the runner 'moved'.",
        "A word describing a verb is an adverb.",
        "So 'quickly' is an adverb of manner.",
      ],
      answer: "Quickly is an adverb describing the verb 'moved'.",
    },
    commonMistakes: [
      "Using an adjective where an adverb is needed: 'She sings beautiful' should be 'beautifully'",
      "Using 'in' for days or 'on' for months: 'on March' is wrong; it is 'in March'",
      "Thinking every -ly word is an adverb — 'friendly' and 'lonely' are adjectives",
      "Forgetting the exclamation mark after an interjection",
    ],
    realLifeLink:
      "Word classes shape every sentence you write; choosing the right adverb or preposition is what makes English clear and natural in speech and writing.",
    diagrams: [
      wordClassTable,
      img(LANG_IMG.meeting, "A group discussion in class"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Adjective vs adverb",
      statement:
        "Adjectives describe nouns; adverbs describe verbs, adjectives or other adverbs.",
    },
    {
      kind: "principle",
      title: "Preposition choice",
      statement:
        "Use at for clock times, on for days and dates, in for longer periods like months and years.",
    },
  ],
  questions: [
    q1(
      "e9b-word-01",
      "foundation",
      "What does an adjective describe?",
      mcq(["a verb", "a noun or pronoun", "a preposition", "a sentence"], 1),
      "a noun or pronoun",
      ["Adjectives describe nouns and pronouns: 'a tall boy'."],
    ),
    q1(
      "e9b-word-02",
      "foundation",
      "What does an adverb describe?",
      mcq(
        [
          "only nouns",
          "a verb, an adjective or another adverb",
          "only pronouns",
          "prepositions",
        ],
        1,
      ),
      "a verb, an adjective or another adverb",
      [
        "Adverbs describe verbs ('ran quickly'), adjectives ('very tall') and other adverbs ('very quickly').",
      ],
    ),
    q1(
      "e9b-word-03",
      "foundation",
      "Many adverbs end in which suffix?",
      mcq(["-ing", "-ed", "-ly", "-er"], 2),
      "-ly",
      ["quickly, slowly, carefully — most manner adverbs end in -ly."],
    ),
    q1(
      "e9b-word-04",
      "foundation",
      "What does a preposition show?",
      mcq(
        [
          "the tense of a verb",
          "the relationship between a noun and another word",
          "a strong feeling",
          "the plural of a noun",
        ],
        1,
      ),
      "the relationship between a noun and another word",
      [
        "Prepositions show position, time or direction: 'under the desk', 'at noon'.",
      ],
    ),
    q1(
      "e9b-word-05",
      "foundation",
      "Which is a coordinating conjunction?",
      mcq(["because", "although", "and", "when"], 2),
      "and",
      [
        "FANBOYS (for, and, nor, but, or, yet, so) are coordinating conjunctions.",
      ],
    ),
    q1(
      "e9b-word-06",
      "foundation",
      "Which is a subordinating conjunction?",
      mcq(["because", "and", "but", "so"], 0),
      "because",
      ["'Because' joins a main clause to a dependent clause."],
    ),
    q1(
      "e9b-word-07",
      "foundation",
      "What does an interjection express?",
      mcq(["a fact", "a sudden feeling", "a command", "a question"], 1),
      "a sudden feeling",
      ["'Wow!', 'Ouch!', 'Alas!' express sudden emotion."],
    ),
    q1(
      "e9b-word-08",
      "foundation",
      "In 'The tall boy ran quickly', which word is the adverb?",
      mcq(["tall", "boy", "ran", "quickly"], 3),
      "quickly",
      ["'Quickly' describes how the boy ran — a verb — so it is an adverb."],
    ),
    q1(
      "e9b-word-09",
      "foundation",
      "In 'She is a beautiful singer', what is 'beautiful'?",
      mcq(["an adverb", "an adjective", "a preposition", "a conjunction"], 1),
      "an adjective",
      ["'Beautiful' describes the noun 'singer', so it is an adjective."],
    ),
    q1(
      "e9b-word-10",
      "standard",
      "Choose the sentence with the adjectives in the correct order.",
      mcq(
        [
          "She bought a wooden old beautiful table.",
          "She bought a beautiful old wooden table.",
          "She bought an old beautiful wooden table.",
          "She bought a table beautiful old wooden.",
        ],
        1,
      ),
      "She bought a beautiful old wooden table.",
      ["Opinion (beautiful) comes before age (old) and material (wooden)."],
    ),
    q1(
      "e9b-word-11",
      "standard",
      "What is the superlative form of 'beautiful'?",
      mcq(
        [
          "more beautiful",
          "beautifuler",
          "the most beautiful",
          "most beautifulest",
        ],
        2,
      ),
      "the most beautiful",
      ["Long adjectives form the superlative with 'the most'."],
    ),
    q1(
      "e9b-word-12",
      "standard",
      "Choose the correct preposition: 'The book is ___ the table.' (resting on its surface)",
      mcq(["in", "on", "at", "by"], 1),
      "on",
      ["We use 'on' for a surface: on the table."],
    ),
    q1(
      "e9b-word-13",
      "standard",
      "Choose the correct preposition: 'We met ___ Monday.'",
      mcq(["in", "at", "on", "by"], 2),
      "on",
      ["Days and dates take 'on': on Monday, on 12th March."],
    ),
    q1(
      "e9b-word-14",
      "standard",
      "Choose the correct preposition: 'School starts ___ 8 o'clock.'",
      mcq(["on", "in", "at", "by"], 2),
      "at",
      ["Clock times take 'at': at 8 o'clock."],
    ),
    q1(
      "e9b-word-15",
      "advanced",
      "Which sentence joins two independent clauses correctly?",
      mcq(
        [
          "It was raining, we stayed indoors.",
          "It was raining, but we stayed indoors.",
          "It was raining but, we stayed indoors.",
          "It was raining, because we stayed indoors.",
        ],
        1,
      ),
      "It was raining, but we stayed indoors.",
      [
        "A comma plus a coordinating conjunction correctly joins two independent clauses.",
      ],
    ),
    q1(
      "e9b-word-16",
      "standard",
      "In 'She spoke very softly to the baby', how many adverbs are there?",
      mcq(["one", "two", "three", "none"], 1),
      "two",
      ["'Very' describes the adverb 'softly'; both are adverbs."],
    ),
    q1(
      "e9b-word-17",
      "standard",
      "Which word is a preposition in 'The cat hid under the bed'?",
      mcq(["cat", "hid", "under", "bed"], 2),
      "under",
      ["'Under' shows the position of the cat relative to the bed."],
    ),
    q1(
      "e9b-word-18",
      "standard",
      "Which sentence punctuates the interjection correctly?",
      mcq(
        [
          "Wow what a beautiful goal.",
          "Wow, what a beautiful goal!",
          "Wow what a beautiful goal!",
          "Wow, what a beautiful goal.",
        ],
        1,
      ),
      "Wow, what a beautiful goal!",
      [
        "An interjection is followed by a comma and the exclamation ends with '!'.",
      ],
    ),
    bq({
      key: "e9b-word-19",
      difficulty: "standard",
      prompt: "Rewrite correctly: 'She sings beautiful at the concert.'",
      answer: text(["she sings beautifully at the concert"]),
      finalAnswer: "She sings beautifully at the concert.",
      steps: [
        [
          "'Beautiful' describes the verb 'sings', so an adverb is needed.",
          "Check what the word describes.",
          "M1",
        ],
        [
          "Form the adverb by adding -ly: beautifully.",
          "Apply the adjective-to-adverb rule.",
          "M1",
        ],
        ["Write the corrected sentence.", "Produce the final answer.", "A1"],
      ],
      notes: [
        "Accept 'She sings very beautifully' as still correct if 'beautiful' is fixed.",
      ],
    }),
    q1(
      "e9b-word-20",
      "advanced",
      "Which sentence uses the preposition of time correctly?",
      mcq(
        [
          "We travelled in Monday.",
          "We travelled at night on Friday.",
          "We travelled on the morning.",
          "We travelled at March.",
        ],
        1,
      ),
      "We travelled at night on Friday.",
      ["'At night' and 'on Friday' are the correct time prepositions."],
    ),
    q1(
      "e9b-word-21",
      "advanced",
      "Which word in 'Although it rained, the match continued' is the subordinating conjunction?",
      mcq(["it", "rained", "Although", "continued"], 2),
      "Although",
      ["'Although' introduces a dependent clause, making it subordinating."],
    ),
    bq({
      key: "e9b-word-22",
      difficulty: "advanced",
      prompt:
        "Identify the word class of each underlined-type word in: 'The energetic boy quickly climbed the steep hill.'",
      answer: text(["energetic adjective quickly adverb steep adjective"]),
      finalAnswer: "energetic = adjective; quickly = adverb; steep = adjective",
      steps: [
        [
          "'Energetic' describes the noun 'boy' → adjective.",
          "Match each word to what it describes.",
          "B1",
        ],
        [
          "'Quickly' describes the verb 'climbed' → adverb.",
          "Match each word to what it describes.",
          "B1",
        ],
        [
          "'Steep' describes the noun 'hill' → adjective.",
          "Match each word to what it describes.",
          "A1",
        ],
      ],
      notes: ["Award a mark for each correctly classified word, max 3."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Extended communication                                */
/* ------------------------------------------------------------------ */

const expositoryArgumentative = makeConcept({
  slug: "e9b-expository-argumentative",
  title: "Expository and argumentative writing",
  summary:
    "Plan and write well-structured expository and argumentative essays with a thesis, topic sentences, linking words and a conclusion.",
  lesson: {
    objectives: [
      "Distinguish expository from argumentative writing",
      "Structure an essay with an introduction, body and conclusion",
      "Write a clear thesis statement and topic sentences",
      "Use linking words and a formal register",
    ],
    explanation: [
      "An expository essay explains or informs the reader about a topic. It presents facts, gives reasons and describes processes: 'How to plant maize', 'The importance of trees', 'Causes of water shortage'. It does not try to change the reader's mind. An argumentative essay tries to persuade the reader to accept a position: 'School uniforms should be abolished', 'Boarding schools are better than day schools'. It presents arguments for and against, then takes a clear side.",
      "Every essay has three parts. The introduction opens with a hook, gives background and ends with the thesis statement — one sentence that states the main idea or argument. The body has one paragraph per main point; each paragraph starts with a topic sentence and is developed with facts, examples and explanations. The conclusion restates the main points in new words and ends with a strong final sentence. Never introduce new ideas in the conclusion.",
      "Linking words hold an essay together. For adding ideas use 'furthermore', 'moreover', 'in addition'. For contrast use 'however', 'on the other hand', 'although'. For results use 'therefore', 'thus', 'as a result'. For sequence use 'firstly', 'then', 'finally'. In an argumentative essay, linkers like 'some people argue that' and 'on the other hand' show you have considered both sides.",
      "Use a formal register in essays: complete sentences, no slang, no chat abbreviations, and avoid contractions where possible. In KCSE English, essays are marked on content, organisation, expression and mechanics, so check your handwriting, spelling and punctuation. Stay within the required word count — usually about three paragraphs for each of the three questions.",
    ],
    keyFacts: [
      {
        title: "Expository essay",
        statement:
          "Explains or informs about a topic using facts; does not argue a position.",
      },
      {
        title: "Argumentative essay",
        statement:
          "Persuades the reader to accept a position; considers points for and against.",
      },
      {
        title: "Thesis statement",
        statement:
          "One clear sentence in the introduction stating the essay's main idea.",
      },
      {
        title: "Topic sentence",
        statement:
          "The first sentence of each body paragraph stating its main point.",
      },
      {
        title: "Linking words",
        statement:
          "Furthermore (add), however (contrast), therefore (result), firstly (sequence).",
      },
    ],
    workedExample: {
      problem:
        "Write a thesis statement for an argumentative essay on 'Should students wear school uniforms?'",
      steps: [
        "Decide your position: uniforms should be worn.",
        "State it as one clear sentence with a reason.",
        "Example: 'All students should wear school uniforms because they promote equality and discipline.'",
      ],
      answer:
        "All students should wear school uniforms because they promote equality and discipline.",
    },
    commonMistakes: [
      "Writing an expository essay when the question asks you to argue a position",
      "Starting the essay with 'I think' instead of a formal thesis statement",
      "Introducing new ideas in the conclusion",
      "Using one paragraph for several unrelated points — keep one idea per paragraph",
      "Exceeding the word count or leaving too little time to check spelling",
    ],
    realLifeLink:
      "Essays and reports are written for school exams, applications, letters to the editor and speeches; the same structure works for all of them.",
    diagrams: [
      essayExtract,
      essayFlow,
      img(LANG_IMG.storyteller, "A pupil planning an essay"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "One idea per paragraph",
      statement:
        "Each body paragraph develops a single main point introduced by its topic sentence.",
    },
    {
      kind: "principle",
      title: "Link, do not list",
      statement:
        "Use linking words to show how ideas relate: addition, contrast, result, sequence.",
    },
  ],
  questions: [
    q1(
      "e9b-essay-01",
      "foundation",
      "What does an expository essay do?",
      mcq(
        [
          "Persuades the reader to agree",
          "Explains or informs about a topic",
          "Tells a fictional story",
          "Lists random facts",
        ],
        1,
      ),
      "Explains or informs about a topic",
      ["Expository writing explains; it presents facts without arguing."],
    ),
    q1(
      "e9b-essay-02",
      "foundation",
      "What does an argumentative essay do?",
      mcq(
        [
          "Only tells a story",
          "Tries to persuade the reader to accept a position",
          "Defines every word",
          "Gives directions",
        ],
        1,
      ),
      "Tries to persuade the reader to accept a position",
      ["Argumentative writing takes a clear side and supports it."],
    ),
    q1(
      "e9b-essay-03",
      "foundation",
      "What are the three main parts of an essay?",
      mcq(
        [
          "title, list, index",
          "introduction, body, conclusion",
          "question, answer, mark",
          "start, middle, end only",
        ],
        1,
      ),
      "introduction, body, conclusion",
      ["Every essay is organised into these three parts."],
      essayExtract,
    ),
    q1(
      "e9b-essay-04",
      "foundation",
      "What is a thesis statement?",
      mcq(
        [
          "the last sentence of the essay",
          "one sentence in the introduction stating the main idea",
          "a list of facts",
          "the title of the essay",
        ],
        1,
      ),
      "one sentence in the introduction stating the main idea",
      [
        "The thesis tells the reader exactly what the essay will argue or explain.",
      ],
    ),
    q1(
      "e9b-essay-05",
      "foundation",
      "What is a topic sentence?",
      mcq(
        [
          "the first sentence of each body paragraph stating its main point",
          "the essay title",
          "a linking word",
          "the concluding sentence only",
        ],
        0,
      ),
      "the first sentence of each body paragraph stating its main point",
      ["Each body paragraph begins with a topic sentence."],
    ),
    q1(
      "e9b-essay-06",
      "foundation",
      "Which linking word ADDS an idea?",
      mcq(["however", "furthermore", "although", "but"], 1),
      "furthermore",
      ["'Furthermore' and 'moreover' add ideas; 'however' contrasts."],
      essayExtract,
    ),
    q1(
      "e9b-essay-07",
      "foundation",
      "Which linking word shows CONTRAST?",
      mcq(["therefore", "however", "firstly", "in addition"], 1),
      "however",
      ["'However' introduces an opposite or contrasting idea."],
    ),
    q1(
      "e9b-essay-08",
      "foundation",
      "Which linking word shows a RESULT?",
      mcq(["because", "therefore", "although", "meanwhile"], 1),
      "therefore",
      ["'Therefore' (and 'thus', 'as a result') shows a result."],
    ),
    q1(
      "e9b-essay-09",
      "foundation",
      "What does 'formal register' mean in essay writing?",
      mcq(
        [
          "using slang and abbreviations",
          "using complete sentences and avoiding informal language",
          "writing very short sentences",
          "using many exclamation marks",
        ],
        1,
      ),
      "using complete sentences and avoiding informal language",
      ["Formal register is serious, standard English without slang."],
    ),
    q1(
      "e9b-essay-10",
      "standard",
      "Which is an EXPOSITORY essay topic?",
      mcq(
        [
          "Boarding schools should be banned",
          "How to prepare a good cup of chai",
          "My favourite footballer",
          "Why I love holidays",
        ],
        1,
      ),
      "How to prepare a good cup of chai",
      ["It asks the writer to explain a process — no argument needed."],
    ),
    q1(
      "e9b-essay-11",
      "standard",
      "Which is an ARGUMENTATIVE essay topic?",
      mcq(
        [
          "The history of the bicycle",
          "How rain is formed",
          "Mobile phones should be banned in schools",
          "Parts of a flower",
        ],
        2,
      ),
      "Mobile phones should be banned in schools",
      ["It takes a position ('should be banned') that must be argued."],
    ),
    q1(
      "e9b-essay-12",
      "advanced",
      "In an argumentative essay, what should the writer do before giving their own view?",
      mcq(
        [
          "ignore the other side",
          "present arguments for and against the issue",
          "repeat the question",
          "write only one paragraph",
        ],
        1,
      ),
      "present arguments for and against the issue",
      ["Considering both sides makes the argument stronger and fairer."],
    ),
    q1(
      "e9b-essay-13",
      "standard",
      "What should the conclusion of an essay do?",
      mcq(
        [
          "introduce a brand new idea",
          "restate the main points in new words without new ideas",
          "repeat the introduction word for word",
          "list every detail again",
        ],
        1,
      ),
      "restate the main points in new words without new ideas",
      ["The conclusion sums up; it never adds new material."],
      essayExtract,
    ),
    bq({
      key: "e9b-essay-14",
      difficulty: "standard",
      prompt:
        "Write a topic sentence for a body paragraph about the effects of plastic pollution in Kenyan rivers.",
      answer: text([
        "plastic pollution harms rivers and the people who use them",
      ]),
      finalAnswer:
        "e.g. 'Plastic pollution in Kenyan rivers kills fish and spreads disease to nearby communities.'",
      steps: [
        [
          "Decide the paragraph's single main point: harm caused by plastic in rivers.",
          "Choose one clear idea.",
          "M1",
        ],
        [
          "Write one sentence that states that point specifically.",
          "Make it a complete topic sentence.",
          "M1",
        ],
        [
          "Check that it could start a paragraph developed with examples.",
          "Test paragraph unity.",
          "A1",
        ],
      ],
      notes: [
        "Accept any clear, specific topic sentence about plastic pollution's effects.",
      ],
    }),
    q1(
      "e9b-essay-15",
      "standard",
      "Why should an essay avoid starting with 'I think' in a formal paper?",
      mcq(
        [
          "It is too long",
          "It is informal; a thesis statement states the idea formally and confidently",
          "It is grammatically wrong always",
          "It uses too many words",
        ],
        1,
      ),
      "It is informal; a thesis statement states the idea formally and confidently",
      ["Formal essays state positions directly without 'I think'."],
    ),
    q1(
      "e9b-essay-16",
      "standard",
      "Which sentence BEST links two ideas showing contrast?",
      mcq(
        [
          "Furthermore, the plan failed.",
          "However, the plan failed.",
          "Therefore, the plan failed.",
          "Firstly, the plan failed.",
        ],
        1,
      ),
      "However, the plan failed.",
      ["'However' signals contrast with the previous idea."],
    ),
    q1(
      "e9b-essay-17",
      "standard",
      "What does 'one idea per paragraph' mean?",
      mcq(
        [
          "every paragraph must have only one sentence",
          "each paragraph develops a single main point",
          "ideas must be repeated",
          "paragraphs must all be the same length",
        ],
        1,
      ),
      "each paragraph develops a single main point",
      ["Paragraph unity keeps essays clear and easy to follow."],
    ),
    q1(
      "e9b-essay-18",
      "standard",
      "Why is it important to stay within the word count in an exam essay?",
      mcq(
        [
          "longer essays always score more",
          "marks are lost for not following instructions; time is also needed for checking",
          "the examiner cannot read long essays",
          "short essays are never marked",
        ],
        1,
      ),
      "marks are lost for not following instructions; time is also needed for checking",
      ["Examiners penalise ignoring instructions and running out of time."],
    ),
    q1(
      "e9b-essay-19",
      "advanced",
      "Which sentence is OFF-TOPIC in an essay titled 'The Benefits of School Gardens'?",
      mcq(
        [
          "School gardens provide fresh vegetables for the kitchen.",
          "Gardens teach pupils responsibility and patience.",
          "My favourite football team won the league last year.",
          "Gardens also make the school compound more attractive.",
        ],
        2,
      ),
      "My favourite football team won the league last year.",
      ["It has nothing to do with school gardens."],
      essayExtract,
    ),
    bq({
      key: "e9b-essay-20",
      difficulty: "advanced",
      prompt:
        "Outline an argumentative essay on 'Should homework be abolished?' Give a thesis statement and two body points.",
      answer: text(["thesis statement plus two supporting points"]),
      finalAnswer:
        "e.g. Thesis: 'Homework should be reduced because it causes stress and takes away family time.' Body 1: homework causes stress and sleep loss; Body 2: it reduces time for family, chores and play. (Any clear position with two supporting points is acceptable.)",
      steps: [
        [
          "State a clear position as the thesis statement.",
          "Choose one side of the argument.",
          "M1",
        ],
        [
          "Give two distinct supporting points for the body.",
          "Plan one point per paragraph.",
          "M1",
        ],
        [
          "Ensure the outline could end with a conclusion restating the thesis.",
          "Check essay structure.",
          "A1",
        ],
      ],
      notes: [
        "Accept outlines arguing either for or against abolition if logically supported.",
      ],
    }),
    q1(
      "e9b-essay-21",
      "advanced",
      "A student writes: 'Homework is bad. Homework is bad. Homework is very bad.' What is the main weakness?",
      mcq(
        [
          "the spelling",
          "repetition without development — ideas are not explained or supported",
          "the punctuation",
          "the handwriting",
        ],
        1,
      ),
      "repetition without development — ideas are not explained or supported",
      ["Good essays develop each point with reasons and examples."],
    ),
    bq({
      key: "e9b-essay-22",
      difficulty: "advanced",
      prompt:
        "Rewrite this informal sentence in formal register: 'Kids these days are kinda lazy and don't do nothing.'",
      answer: text([
        "young people today are somewhat lazy and do nothing",
        "children today are somewhat lazy and do nothing",
      ]),
      finalAnswer:
        "e.g. 'Young people today are somewhat lazy and often do nothing.' (Any formal version removing slang and double negatives is acceptable.)",
      steps: [
        [
          "Replace slang/informal words: 'kids' → young people/children, 'kinda' → somewhat, 'don't do nothing' → do nothing.",
          "Identify informal features.",
          "M1",
        ],
        [
          "Remove the double negative and keep the meaning clear.",
          "Check grammar and meaning.",
          "M1",
        ],
        [
          "Write a complete formal sentence.",
          "Produce the final answer.",
          "A1",
        ],
      ],
      notes: [
        "Accept any grammatical formal rewrite preserving the intended meaning.",
      ],
    }),
  ],
});

const discussionInterview = makeConcept({
  slug: "e9b-discussion-interview",
  title: "Discussion and interview techniques",
  summary:
    "Take part in discussions and interviews by preparing points, asking open and closed questions, listening actively and responding politely.",
  lesson: {
    objectives: [
      "Participate in a discussion with turn-taking and active listening",
      "Distinguish open, closed, probing and leading questions",
      "Prepare and conduct a short interview",
      "Disagree politely and summarise group decisions",
    ],
    explanation: [
      "A good discussion needs preparation, turn-taking and listening. Before the discussion, jot down your points and any facts you want to use. During the discussion, wait for the chair to invite you, never interrupt, and respond to what others have said. Phrases like 'Adding to what Amina said...' build on a point, while 'I see your point, but...' disagrees politely without attacking the person.",
      "There are four main question types in interviews and discussions. Open questions invite explanation and opinions: 'What do you think about the new canteen?' Closed questions get short facts or yes/no answers: 'Do you like the new canteen?' Probing or follow-up questions dig deeper: 'Why do you say that?' Leading questions push the interviewee towards one answer — 'You agree the food is terrible, don't you?' — and should be avoided because they produce biased answers.",
      "An interviewer should prepare questions beforehand, starting with easy closed questions to put the interviewee at ease, then moving to open questions for depth. Listen carefully to the answers, ask follow-ups when something is unclear, and take brief notes of key points rather than trying to write everything down. Good body language — eye contact, nodding, leaning forward — shows you are interested and encourages the speaker.",
      "The chairperson or leader keeps the discussion fair: they invite speakers, keep to the agenda, stop anyone dominating, and summarise decisions at the end. In group interviews or discussions, respect different opinions, avoid personal attacks, and end by restating what the group agreed. These skills are used in class debates, interviews for jobs or media, and community meetings.",
    ],
    keyFacts: [
      {
        title: "Open question",
        statement:
          "Invites explanation and opinions; often starts with what, how, why.",
      },
      {
        title: "Closed question",
        statement: "Gets a short fact or yes/no answer; useful for facts.",
      },
      {
        title: "Probing question",
        statement: "A follow-up that digs deeper into an answer.",
      },
      {
        title: "Leading question",
        statement: "Pushes the interviewee towards a desired answer; avoid it.",
      },
      {
        title: "Active listening",
        statement:
          "Fully concentrating on the speaker, with eye contact and notes.",
      },
    ],
    workedExample: {
      problem: "Classify: 'Why do you support the school garden project?'",
      steps: [
        "The question starts with 'why' and invites reasons and opinions.",
        "It cannot be answered with a simple yes or no.",
        "Therefore it is an open question.",
      ],
      answer: "It is an open question.",
    },
    commonMistakes: [
      "Interrupting others instead of waiting for your turn",
      "Asking only closed questions and getting no depth",
      "Using leading questions that suggest the answer you want",
      "Trying to write every word during an interview instead of key points",
      "Attacking people instead of disagreeing with their ideas politely",
    ],
    realLifeLink:
      "Discussion and interview skills are used in class debates, job interviews, speaking to the media and resolving disagreements in your community.",
    diagrams: [
      clubMeeting,
      interviewTable,
      discussionFlow,
      img(LANG_IMG.debate, "Pupils in a class discussion"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Listen before you speak",
      statement:
        "In discussions and interviews, understanding the other person comes before making your point.",
    },
    {
      kind: "principle",
      title: "Neutral questions",
      statement:
        "Good interviewers ask open and probing questions, never leading ones.",
    },
  ],
  questions: [
    q1(
      "e9b-disc-01",
      "foundation",
      "What is the first thing you should do before a class discussion?",
      mcq(
        [
          "shout your opinion first",
          "prepare your points and jot down ideas",
          "leave the room",
          "sleep",
        ],
        1,
      ),
      "prepare your points and jot down ideas",
      ["Preparation gives you clear points to contribute."],
    ),
    q1(
      "e9b-disc-02",
      "foundation",
      "What does 'active listening' mean?",
      mcq(
        [
          "listening while doing something else",
          "fully concentrating on the speaker and responding to what they say",
          "speaking louder",
          "writing everything down",
        ],
        1,
      ),
      "fully concentrating on the speaker and responding to what they say",
      ["Active listeners show interest and build on what is said."],
    ),
    q1(
      "e9b-disc-03",
      "foundation",
      "What is the role of the chairperson in a discussion?",
      mcq(
        [
          "to argue the strongest point",
          "to keep order, invite speakers and summarise decisions",
          "to leave first",
          "to take notes only",
        ],
        1,
      ),
      "to keep order, invite speakers and summarise decisions",
      ["The chair keeps the discussion fair and on track."],
    ),
    q1(
      "e9b-disc-04",
      "foundation",
      "An open question invites the interviewee to…",
      mcq(
        [
          "say yes or no",
          "explain and give opinions",
          "give one word",
          "repeat the question",
        ],
        1,
      ),
      "explain and give opinions",
      ["Open questions usually start with what, how or why."],
      interviewTable,
    ),
    q1(
      "e9b-disc-05",
      "foundation",
      "A closed question is best used to get…",
      mcq(
        [
          "long stories",
          "a short fact or yes/no answer",
          "emotions only",
          "silence",
        ],
        1,
      ),
      "a short fact or yes/no answer",
      ["Closed questions give quick factual answers."],
      interviewTable,
    ),
    q1(
      "e9b-disc-06",
      "foundation",
      "What is the purpose of a follow-up (probing) question?",
      mcq(
        [
          "to end the interview",
          "to dig deeper into an answer",
          "to change the subject",
          "to show off",
        ],
        1,
      ),
      "to dig deeper into an answer",
      ["'Why do you say that?' is a probing question."],
      interviewTable,
    ),
    q1(
      "e9b-disc-07",
      "foundation",
      "Why should an interviewer prepare questions before the interview?",
      mcq(
        [
          "to read them word for word without listening",
          "to cover all needed points and use time well",
          "to impress the interviewee only",
          "preparation is not needed",
        ],
        1,
      ),
      "to cover all needed points and use time well",
      ["Prepared questions keep the interview focused."],
    ),
    q1(
      "e9b-disc-08",
      "foundation",
      "Good body language in an interview includes…",
      mcq(
        [
          "looking at your phone",
          "eye contact, nodding and leaning forward slightly",
          "turning away",
          "crossing your arms angrily",
        ],
        1,
      ),
      "eye contact, nodding and leaning forward slightly",
      ["Open body language encourages the speaker."],
    ),
    q1(
      "e9b-disc-09",
      "foundation",
      "Which phrase politely DISAGREES in a discussion?",
      mcq(
        [
          "You are completely wrong.",
          "I see your point, but I think...",
          "That is stupid.",
          "Be quiet.",
        ],
        1,
      ),
      "I see your point, but I think...",
      ["It acknowledges the other view before disagreeing."],
      clubMeeting,
    ),
    q1(
      "e9b-disc-10",
      "standard",
      "Which is an OPEN question?",
      mcq(
        [
          "Do you like the new canteen?",
          "What do you think about the new canteen?",
          "Is the canteen open?",
          "Did you eat lunch?",
        ],
        1,
      ),
      "What do you think about the new canteen?",
      ["'What do you think' invites opinions and explanation."],
      interviewTable,
    ),
    q1(
      "e9b-disc-11",
      "standard",
      "Which is a CLOSED question?",
      mcq(
        [
          "Why did you choose that school?",
          "How do you feel about exams?",
          "Do you agree with the decision?",
          "What should we do next?",
        ],
        2,
      ),
      "Do you agree with the decision?",
      ["It can be answered with yes or no."],
      interviewTable,
    ),
    q1(
      "e9b-disc-12",
      "standard",
      "In a formal debate, the OPOSER argues…",
      mcq(
        [
          "for the motion",
          "against the motion",
          "only questions",
          "the history of the motion",
        ],
        1,
      ),
      "against the motion",
      ["The proposer argues for; the opposer argues against."],
    ),
    q1(
      "e9b-disc-13",
      "standard",
      "In a formal debate, the PROPOSER argues…",
      mcq(
        [
          "against the motion",
          "for the motion",
          "neither side",
          "only facts with no view",
        ],
        1,
      ),
      "for the motion",
      ["The proposer supports the motion being debated."],
    ),
    q1(
      "e9b-disc-14",
      "standard",
      "Why should a discussion end with a summary?",
      mcq(
        [
          "to waste time",
          "to confirm what the group decided and check understanding",
          "to start a new topic",
          "summaries are never needed",
        ],
        1,
      ),
      "to confirm what the group decided and check understanding",
      ["The chair's summary makes sure everyone shares the same conclusion."],
      clubMeeting,
    ),
    bq({
      key: "e9b-disc-15",
      difficulty: "standard",
      prompt:
        "Write one open question and one closed question you could ask a school canteen manager.",
      answer: text(["one open question and one closed question"]),
      finalAnswer:
        "e.g. Open: 'What changes would you like to make to the canteen menu?' Closed: 'Do you serve breakfast?' (Any sensible open/closed pair is acceptable.)",
      steps: [
        [
          "Write an open question starting with what/how/why.",
          "Apply the open-question rule.",
          "M1",
        ],
        [
          "Write a closed question answerable by yes/no or one fact.",
          "Apply the closed-question rule.",
          "M1",
        ],
        [
          "Check both are relevant to a canteen manager.",
          "Confirm relevance.",
          "A1",
        ],
      ],
      notes: ["Accept any clear open/closed pair about the canteen or school."],
    }),
    q1(
      "e9b-disc-16",
      "advanced",
      "What does 'Adding to what Baraka said...' do in a discussion?",
      mcq(
        [
          "interrupts Baraka",
          "builds on a classmate's point politely",
          "ends the discussion",
          "changes the subject",
        ],
        1,
      ),
      "builds on a classmate's point politely",
      ["It links your contribution to what was already said."],
      clubMeeting,
    ),
    q1(
      "e9b-disc-17",
      "standard",
      "What should you do if you want to speak but someone else is talking?",
      mcq(
        [
          "interrupt loudly",
          "wait for the chair to invite you or for a pause",
          "leave the discussion",
          "whisper to a friend",
        ],
        1,
      ),
      "wait for the chair to invite you or for a pause",
      ["Turn-taking keeps discussions orderly."],
      discussionFlow,
    ),
    q1(
      "e9b-disc-18",
      "standard",
      "During an interview, what should you write in your notes?",
      mcq(
        [
          "every single word",
          "key points and important facts only",
          "nothing at all",
          "only your own opinions",
        ],
        1,
      ),
      "key points and important facts only",
      ["Brief notes let you listen properly while recording essentials."],
    ),
    q1(
      "e9b-disc-19",
      "advanced",
      "Why should an interviewer start with easy closed questions?",
      mcq(
        [
          "closed questions are always better",
          "they put the interviewee at ease before deeper open questions",
          "open questions are rude",
          "it saves paper",
        ],
        1,
      ),
      "they put the interviewee at ease before deeper open questions",
      ["Easy questions build confidence and rapport."],
      interviewTable,
    ),
    bq({
      key: "e9b-disc-20",
      difficulty: "advanced",
      prompt:
        "Identify the flaw in this interview question and rewrite it fairly: 'You agree that the new rules are unfair, don't you?'",
      answer: text(["leading question, then a neutral rewrite"]),
      finalAnswer:
        "The question is leading — it pushes the interviewee to agree. Fair version: 'What do you think about the new rules?'",
      steps: [
        [
          "Spot the problem: the question suggests the expected answer ('don't you?').",
          "Recognise a leading question.",
          "M1",
        ],
        ["Rewrite as a neutral open question.", "Remove the bias.", "M1"],
        ["Write the corrected question.", "Produce the final answer.", "A1"],
      ],
      notes: [
        "Accept any neutral rewrite, e.g. 'How do you feel about the new rules?'",
      ],
    }),
    q1(
      "e9b-disc-21",
      "advanced",
      "In a discussion, Wanjiru says: 'That idea will never work.' What is the most polite and productive way to respond?",
      mcq(
        [
          "You are wrong.",
          "I understand your concern, but have you considered...",
          "Nobody asked you.",
          "That is a silly idea.",
        ],
        1,
      ),
      "I understand your concern, but have you considered...",
      [
        "Acknowledging the view before questioning it keeps discussion constructive.",
      ],
      clubMeeting,
    ),
    bq({
      key: "e9b-disc-22",
      difficulty: "advanced",
      prompt:
        "An interviewee gives only one-word answers to every question. Suggest TWO techniques the interviewer could use to get fuller answers.",
      answer: text(["open questions and probing follow-ups"]),
      finalAnswer:
        "e.g. Ask open questions ('What do you think about...?') and use probing follow-ups ('Why do you say that? / Can you give an example?').",
      steps: [
        [
          "Recognise the problem: closed questions give short answers.",
          "Diagnose the interview issue.",
          "B1",
        ],
        [
          "Suggest using open questions that invite explanation.",
          "Apply question-type knowledge.",
          "M1",
        ],
        [
          "Suggest probing follow-ups to deepen short answers.",
          "Apply question-type knowledge.",
          "A1",
        ],
      ],
      notes: [
        "Accept any two valid techniques: open questions, probing, examples, silence/pause.",
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand export                                                       */
/* ------------------------------------------------------------------ */

export const english9ExpandB: StrandSeed = {
  slug: "grammar-usage-and-extended-communication",
  title: "Grammar Usage and Extended Communication",
  subStrands: [
    {
      slug: "grammar-usage",
      title: "Grammar usage",
      description:
        "Subject-verb agreement (concord) and the word classes: adjectives, adverbs, prepositions, conjunctions and interjections.",
      concepts: [subjectVerbAgreement, wordClasses],
    },
    {
      slug: "extended-communication",
      title: "Extended communication",
      description:
        "Expository and argumentative essay writing, and discussion and interview techniques.",
      concepts: [expositoryArgumentative, discussionInterview],
    },
  ],
};
