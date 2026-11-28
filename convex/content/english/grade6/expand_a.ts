import {
  bq,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 6 English — expansion strand A.
 * Covers NEW topics not in the existing grade 6 strands
 * (listening/speaking, reading, grammar-in-use, writing):
 * vocabulary (synonyms and antonyms, prefixes and suffixes)
 * and sentence grammar (articles, prepositions, conjunctions,
 * comparatives, superlatives and the passive voice).
 * Question keys are prefixed "e6a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                        */
/* ------------------------------------------------------------------ */

const synonymTable = table(
  ["Word", "Synonym", "Antonym"],
  [
    ["happy", "glad", "sad"],
    ["big", "large", "small"],
    ["begin", "start", "end"],
    ["brave", "courageous", "cowardly"],
    ["fast", "quick", "slow"],
    ["generous", "kind", "selfish"],
  ],
  "Synonyms and antonyms",
);

const affixTable = table(
  ["Affix", "Kind", "Meaning", "Example"],
  [
    ["un-", "prefix", "not or opposite", "unhappy = not happy"],
    ["re-", "prefix", "again", "rewrite = write again"],
    ["dis-", "prefix", "not or opposite", "disagree = not agree"],
    ["mis-", "prefix", "wrongly", "misunderstand = understand wrongly"],
    ["-ful", "suffix", "full of", "careful = full of care"],
    ["-less", "suffix", "without", "hopeless = without hope"],
    ["-ness", "suffix", "state or quality", "happiness = state of being happy"],
    ["-ly", "suffix", "in that way", "quickly = in a quick way"],
  ],
  "Common prefixes and suffixes",
);

const elephantPassage = passage(
  "prose",
  [
    "The elephant was enormous.",
    "It filled the whole clearing with its huge grey body.",
    "The children watched from behind the bushes, amazed.",
  ],
  { title: "The Elephant", caption: "A short reading passage" },
);

const aridPassage = passage(
  "prose",
  [
    "The desert was arid, with hardly any rain all year.",
    "Only a few thorny shrubs and some camels could survive there.",
    "The travellers carried extra water for the long journey.",
  ],
  { title: "The Desert", caption: "A short reading passage" },
);

const homelessPassage = passage(
  "prose",
  [
    "The flood left many families homeless.",
    "They slept under trees until help arrived.",
    "Volunteers brought blankets, food and clean water.",
  ],
  { title: "After the Flood", caption: "A short reading passage" },
);

const melancholyPassage = passage(
  "prose",
  [
    "After the bad news, Achieng felt a deep melancholy.",
    "She could not eat her favourite food or play with her friends.",
    "Her mother sat with her and told her that sad feelings pass with time.",
  ],
  { title: "A Sad Feeling", caption: "A short reading passage" },
);

const grammarTable = table(
  ["Job", "Examples", "Where used"],
  [
    ["Article", "a, an, the", "Before nouns"],
    ["Preposition", "in, on, at, under, by, for", "Shows place, time or position"],
    ["Conjunction", "and, but, or, so, because", "Joins words or sentences"],
  ],
  "Three small joining words",
);

const comparativeTable = table(
  ["Adjective", "Comparative", "Superlative"],
  [
    ["tall", "taller", "tallest"],
    ["big", "bigger", "biggest"],
    ["good", "better", "best"],
    ["bad", "worse", "worst"],
    ["beautiful", "more beautiful", "most beautiful"],
    ["far", "farther", "farthest"],
  ],
  "Comparatives and superlatives",
);

const passiveSim = sentenceSim(
  ["The", "ball", "was", "kicked", "by", "John"],
  { interactive: false, hideResult: true, hint: "Passive voice" },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Vocabulary                                            */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Concept 1: Synonyms and antonyms                                     */
/* ------------------------------------------------------------------ */

const synonymsAntonyms = makeConcept({
  slug: "e6a-synonyms-antonyms",
  title: "Synonyms and antonyms",
  summary:
    "Match words that mean the same (synonyms) and words that mean the opposite (antonyms).",
  lesson: {
    objectives: [
      "Define synonym and antonym",
      "Choose the correct synonym or antonym in a sentence",
      "Use context clues to work out a word's meaning",
    ],
    explanation: [
      "A synonym is a word that means the same, or nearly the same, as another word. For example, 'happy' and 'glad' are synonyms, and so are 'begin' and 'start'. Synonyms let writers avoid repeating the same word and help readers understand new words.",
      "An antonym is a word that means the opposite of another word. 'Big' and 'small' are antonyms, and so are 'hot' and 'cold'. Antonyms help us compare things and make our writing clearer.",
      "The best synonym or antonym depends on the context. 'Fast' can be replaced by 'quick' or 'rapid', but not every word with a similar meaning fits every sentence. Always read the whole sentence before choosing.",
      "You can use context clues — the words around an unfamiliar word — to guess its meaning. If a sentence says 'The path was steep, so we climbed slowly', the word 'steep' probably means 'sloping sharply upwards'. A thesaurus is a book or app that lists synonyms and antonyms.",
    ],
    keyFacts: [
      { title: "Synonym", statement: "A word that means the same as another word." },
      { title: "Antonym", statement: "A word that means the opposite of another word." },
      { title: "Context", statement: "The words around a word that help show its meaning." },
      { title: "Thesaurus", statement: "A book or app that lists synonyms and antonyms." },
    ],
    workedExample: {
      problem: "In the sentence 'The house was enormous', which word is a synonym of 'enormous' and which is an antonym?",
      steps: [
        "'Enormous' means very big, so a synonym is 'huge' or 'large'.",
        "An antonym is a word meaning the opposite: 'tiny' or 'small'.",
      ],
      answer: "Synonym: huge. Antonym: tiny.",
      diagram: synonymTable,
    },
    commonMistakes: [
      "Thinking a synonym must mean exactly the same in every context",
      "Confusing an antonym (opposite) with a synonym (same meaning)",
      "Choosing a word that sounds similar but has a different meaning",
    ],
    realLifeLink:
      "When you write an essay, using synonyms like 'buy' for 'purchase' or 'big' for 'enormous' makes your writing richer and more interesting.",
    diagrams: [synonymTable],
  },
  principles: [
    { kind: "definition", title: "Synonym", statement: "A word that means the same or nearly the same as another word." },
    { kind: "definition", title: "Antonym", statement: "A word that means the opposite of another word." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6a-syn-01",
      "foundation",
      "A synonym is a word that:",
      mcq([
        "Means the opposite of another word",
        "Means the same as another word",
        "Sounds exactly like another word",
        "Is always spelled like another word",
      ], 1),
      "Means the same as another word",
      ["Synonyms have the same or nearly the same meaning."],
    ),
    q1(
      "e6a-syn-02",
      "foundation",
      "An antonym is a word that:",
      mcq([
        "Has the same meaning",
        "Has an opposite meaning",
        "Is an action word",
        "Names a place",
      ], 1),
      "Has an opposite meaning",
      ["Antonyms have opposite meanings."],
    ),
    q1(
      "e6a-syn-03",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["'Glad' means happy."],
    ),
    q1(
      "e6a-syn-04",
      "foundation",
      "Which word is an antonym of 'big'?",
      mcq(["large", "huge", "small", "giant"], 2),
      "small",
      ["'Small' is the opposite of 'big'."],
    ),
    q1(
      "e6a-syn-05",
      "foundation",
      "Which word is a synonym of 'begin'?",
      mcq(["finish", "end", "stop", "start"], 3),
      "start",
      ["'Start' means the same as 'begin'."],
    ),
    q1(
      "e6a-syn-06",
      "foundation",
      "Which word is an antonym of 'loud'?",
      mcq(["noisy", "quiet", "booming", "deafening"], 1),
      "quiet",
      ["'Quiet' is the opposite of 'loud'."],
    ),
    q1(
      "e6a-syn-07",
      "foundation",
      "Which word means the same as 'easy'?",
      mcq(["difficult", "tough", "simple", "hard"], 2),
      "simple",
      ["'Simple' means easy."],
    ),
    q1(
      "e6a-syn-08",
      "foundation",
      "Which word is an antonym of 'hot'?",
      mcq(["warm", "boiling", "cold", "scorching"], 2),
      "cold",
      ["'Cold' is the opposite of 'hot'."],
    ),
    q1(
      "e6a-syn-09",
      "foundation",
      "Write a synonym for 'angry'.",
      text(["mad", "furious", "cross", "annoyed", "upset"]),
      "e.g. mad",
      ["Any word meaning angry is correct."],
    ),
    q1(
      "e6a-syn-10",
      "foundation",
      "Which word means the same as 'small'?",
      mcq(["large", "tiny", "huge", "enormous"], 1),
      "tiny",
      ["'Tiny' means very small."],
    ),
    q1(
      "e6a-syn-11",
      "foundation",
      "Which word is an antonym of 'fast'?",
      mcq(["quick", "rapid", "swift", "slow"], 3),
      "slow",
      ["'Slow' is the opposite of 'fast'."],
    ),
    q1(
      "e6a-syn-12",
      "foundation",
      "Which pair of words are antonyms?",
      mcq(
        [
          "hot and warm",
          "day and night",
          "big and large",
          "happy and glad",
        ],
        1,
      ),
      "day and night",
      ["Day and night are opposites; the others are synonyms."],
    ),
    /* standard */
    q1(
      "e6a-syn-13",
      "standard",
      "Which word is a synonym of 'brave'?",
      mcq(["cowardly", "fearful", "courageous", "timid"], 2),
      "courageous",
      ["'Courageous' means brave."],
    ),
    q1(
      "e6a-syn-14",
      "standard",
      "Which word is an antonym of 'generous'?",
      mcq(["kind", "charitable", "giving", "selfish"], 3),
      "selfish",
      ["'Selfish' is the opposite of 'generous'."],
    ),
    q1(
      "e6a-syn-15",
      "standard",
      "In 'The library was silent', the word 'silent' means:",
      mcq(
        ["very noisy", "completely quiet", "crowded with books", "brightly lit"],
        1,
      ),
      "completely quiet",
      ["'Silent' means without any sound."],
    ),
    q1(
      "e6a-syn-16",
      "standard",
      "Write an antonym for 'ancient'.",
      text(["modern", "recent", "new", "contemporary"]),
      "e.g. modern",
      ["An antonym of ancient is modern or recent."],
    ),
    q1(
      "e6a-syn-17",
      "standard",
      "Which word is a synonym of 'purchase'?",
      mcq(["sell", "buy", "borrow", "steal"], 1),
      "buy",
      ["'Purchase' is a formal word for 'buy'."],
    ),
    q1(
      "e6a-syn-18",
      "standard",
      "Which word is a synonym of 'tiny'?",
      mcq(["enormous", "huge", "small", "giant"], 2),
      "small",
      ["'Small' means the same as 'tiny' here."],
    ),
    bq({
      key: "e6a-syn-19",
      difficulty: "standard",
      prompt:
        "Which pair lists a SYNONYM first and an ANTONYM second for the word 'rich'?",
      answer: mcq(
        ["wealthy, poor", "poor, wealthy", "money, cash", "rich, wealthy"],
        0,
      ),
      finalAnswer: "wealthy, poor",
      steps: [
        ["A synonym of rich is 'wealthy'.", "Same meaning.", "M1"],
        ["An antonym of rich is 'poor'.", "Opposite meaning, listed second.", "A1"],
      ],
    }),
    q1(
      "e6a-syn-20",
      "standard",
      "Which word is NOT a synonym of 'fast'?",
      mcq(["quick", "rapid", "slow", "swift"], 2),
      "slow",
      ["'Slow' is the antonym of fast; the others are synonyms."],
    ),
    q1(
      "e6a-syn-21",
      "standard",
      "Which word is an antonym of 'expand'?",
      mcq(["grow", "enlarge", "spread", "shrink"], 3),
      "shrink",
      ["'Shrink' means to become smaller — the opposite of expand."],
    ),
    q1(
      "e6a-syn-22",
      "standard",
      "In the passage, 'enormous' most nearly means:",
      mcq(["tiny", "huge", "friendly", "slow"], 1),
      "huge",
      ["The elephant filled the whole clearing, so enormous means huge."],
      elephantPassage,
    ),
    q1(
      "e6a-syn-23",
      "standard",
      "In the passage, 'arid' most nearly means:",
      mcq(["wet", "dry", "cold", "green"], 1),
      "dry",
      ["'Hardly any rain' shows the desert is dry."],
      aridPassage,
    ),
    q1(
      "e6a-syn-24",
      "standard",
      "Write a synonym for 'seldom'.",
      text(["rarely", "infrequently", "hardly ever", "not often"]),
      "e.g. rarely",
      ["'Seldom' means not often; 'rarely' is a synonym."],
    ),
    /* advanced */
    q1(
      "e6a-syn-25",
      "advanced",
      "What is the best antonym for 'transparent'?",
      mcq(["clear", "opaque", "glass-like", "see-through"], 1),
      "opaque",
      ["'Opaque' means not see-through — the opposite of transparent."],
    ),
    bq({
      key: "e6a-syn-26",
      difficulty: "advanced",
      prompt: "Write two antonyms for the word 'strong'.",
      answer: text([
        "weak feeble",
        "weak fragile",
        "weak frail",
        "feeble fragile",
        "feeble frail",
        "fragile frail",
      ]),
      finalAnswer: "e.g. weak and feeble",
      steps: [
        ["An antonym of strong is 'weak'.", "Opposite meaning.", "A1"],
        ["A second antonym is 'feeble' or 'fragile'.", "Another valid opposite.", "A1"],
      ],
      notes: ["Accept any two valid antonyms of strong."],
    }),
    bq({
      key: "e6a-syn-27",
      difficulty: "advanced",
      prompt:
        "In one sentence, explain the difference between a synonym and an antonym.",
      answer: text([
        "A synonym means the same as a word while an antonym means the opposite",
        "A synonym has the same meaning and an antonym has the opposite meaning",
        "Synonyms mean the same; antonyms mean opposite",
      ]),
      finalAnswer: "Synonyms mean the same; antonyms mean the opposite.",
      steps: [
        ["A synonym has the same meaning as another word.", "Definition of synonym.", "B1"],
        ["An antonym has the opposite meaning.", "Definition of antonym.", "A1"],
      ],
    }),
    q1(
      "e6a-syn-28",
      "advanced",
      "'The headteacher commended Wanjiru for her excellent work.' The word 'commended' most nearly means:",
      mcq(["scolded", "questioned", "praised", "ignored"], 2),
      "praised",
      ["The context of 'excellent work' shows commended means praised."],
    ),
    q1(
      "e6a-syn-29",
      "advanced",
      "Which sentence uses the word 'fragile' correctly?",
      mcq(
        [
          "The fragile elephant carried the tree.",
          "She wrapped the fragile glass carefully.",
          "He fragile ran to school.",
          "The fragile storm raged all night.",
        ],
        1,
      ),
      "She wrapped the fragile glass carefully.",
      ["'Fragile' describes something easily broken, like glass."],
    ),
    q1(
      "e6a-syn-30",
      "advanced",
      "In the passage, 'melancholy' most nearly means:",
      mcq(["very happy", "deep sadness", "sudden anger", "great fear"], 1),
      "deep sadness",
      ["She could not eat or play — she felt deep sadness."],
      melancholyPassage,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 2: Prefixes and suffixes                                     */
/* ------------------------------------------------------------------ */

const prefixesSuffixes = makeConcept({
  slug: "e6a-prefixes-suffixes",
  title: "Prefixes and suffixes",
  summary:
    "Change word meanings by adding prefixes to the beginning and suffixes to the end of words.",
  lesson: {
    objectives: [
      "Define prefix and suffix",
      "Recognise common prefixes: un-, re-, dis-, mis-, pre-, non-",
      "Recognise common suffixes: -ful, -less, -ness, -ly, -er, -est, -able",
    ],
    explanation: [
      "A prefix is a group of letters added to the BEGINNING of a word to change its meaning. For example, adding 'un-' to 'happy' makes 'unhappy' (not happy), and adding 're-' to 'write' makes 'rewrite' (write again).",
      "A suffix is a group of letters added to the END of a word. The suffix '-ful' means 'full of' (careful = full of care), '-less' means 'without' (hopeless = without hope), and '-ness' names a state or quality (happiness = the state of being happy).",
      "More prefixes: 'dis-' means not or opposite (disagree), 'mis-' means wrongly (misunderstand), 'pre-' means before (preview = a view before), and 'non-' also means not (non-smoking). More suffixes: '-ly' turns adjectives into adverbs (quickly), '-er/-or' names a person who does something (teacher), '-est' makes the superlative (tallest), and '-able/-ible' means 'able to be' (readable).",
      "Some words change spelling when suffixes are added — 'happy' becomes 'happiness', and 'run' becomes 'running'. Learning common prefixes and suffixes helps you understand many new words without using a dictionary.",
    ],
    keyFacts: [
      { title: "Prefix", statement: "Letters added to the beginning of a word to change its meaning." },
      { title: "Suffix", statement: "Letters added to the end of a word to change its meaning or word type." },
      { title: "un-, dis-, non-", statement: "Mean 'not' or 'opposite'." },
      { title: "re-", statement: "Means 'again'." },
      { title: "mis-", statement: "Means 'wrongly'." },
      { title: "-ful, -less, -ness, -ly", statement: "Common suffixes meaning full of, without, state of, and in that way." },
    ],
    workedExample: {
      problem: "What does 'unhappiness' mean, and which parts make up the word?",
      steps: [
        "The prefix 'un-' means 'not'.",
        "The root word is 'happy'.",
        "The suffix '-ness' names a state.",
        "So 'unhappiness' is the state of not being happy.",
      ],
      answer: "The state of not being happy.",
      diagram: affixTable,
    },
    commonMistakes: [
      "Confusing prefixes (beginning) with suffixes (end)",
      "Thinking '-less' means 'full of' — it means 'without'",
      "Forgetting that some words change spelling when a suffix is added",
    ],
    realLifeLink:
      "Prefixes and suffixes appear in signs and notices everywhere — 'non-smoking', 'reusable', 'careless' — and knowing them helps you read and write faster.",
    diagrams: [affixTable],
  },
  principles: [
    { kind: "definition", title: "Prefix", statement: "Letters added to the beginning of a word to change its meaning." },
    { kind: "definition", title: "Suffix", statement: "Letters added to the end of a word to change its meaning or word type." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6a-pre-01",
      "foundation",
      "A prefix is added to the:",
      mcq(["beginning of a word", "end of a word", "middle of a sentence", "start of a sentence"], 0),
      "beginning of a word",
      ["Prefixes go at the start of words."],
    ),
    q1(
      "e6a-pre-02",
      "foundation",
      "The prefix 'un-' means:",
      mcq(["very", "not or opposite", "again", "before"], 1),
      "not or opposite",
      ["'Unhappy' means not happy."],
    ),
    q1(
      "e6a-pre-03",
      "foundation",
      "'Unhappy' means:",
      mcq(["very happy", "not happy", "happily", "happiness"], 1),
      "not happy",
      ["'Un-' reverses the meaning of happy."],
    ),
    q1(
      "e6a-pre-04",
      "foundation",
      "The prefix 're-' means:",
      mcq(["not", "again", "before", "without"], 1),
      "again",
      ["'Rewrite' means write again."],
    ),
    q1(
      "e6a-pre-05",
      "foundation",
      "A suffix is added to the:",
      mcq(["beginning of a word", "end of a word", "middle of a word", "start of a sentence"], 1),
      "end of a word",
      ["Suffixes go at the end of words."],
    ),
    q1(
      "e6a-pre-06",
      "foundation",
      "The suffix '-ful' means:",
      mcq(["full of", "without", "not", "again"], 0),
      "full of",
      ["'Careful' means full of care."],
    ),
    q1(
      "e6a-pre-07",
      "foundation",
      "'Careful' is made from 'care' plus:",
      mcq(["-ful", "-less", "-ly", "-ness"], 0),
      "-ful",
      ["Care + ful = careful, meaning full of care."],
    ),
    q1(
      "e6a-pre-08",
      "foundation",
      "The suffix '-less' means:",
      mcq(["full of", "without", "not possible", "again"], 1),
      "without",
      ["'Hopeless' means without hope."],
    ),
    q1(
      "e6a-pre-09",
      "foundation",
      "Write the word that means 'not locked' by adding 'un-' to 'lock'.",
      text(["unlock"]),
      "unlock",
      ["Un + lock = unlock."],
    ),
    q1(
      "e6a-pre-10",
      "foundation",
      "'Hopeless' means:",
      mcq(["full of hope", "without hope", "very hopeful", "hoping again"], 1),
      "without hope",
      ["'Hopeless' means without hope."],
    ),
    q1(
      "e6a-pre-11",
      "foundation",
      "The suffix '-ly' usually turns an adjective into a:",
      mcq(["noun", "verb", "adverb", "prefix"], 2),
      "adverb",
      ["'Quickly' tells how something is done — it is an adverb."],
    ),
    q1(
      "e6a-pre-12",
      "foundation",
      "Write the word formed by adding '-ness' to 'happy'.",
      text(["happiness"]),
      "happiness",
      ["Happy + ness = happiness (note the spelling change)."],
    ),
    /* standard */
    q1(
      "e6a-pre-13",
      "standard",
      "The prefix 'dis-' in 'disagree' means:",
      mcq(["again", "not or opposite", "before", "wrongly"], 1),
      "not or opposite",
      ["'Disagree' means not agree."],
    ),
    q1(
      "e6a-pre-14",
      "standard",
      "'Misunderstand' means:",
      mcq(["understand again", "understand wrongly", "not understand", "understand before"], 1),
      "understand wrongly",
      ["'Mis-' means wrongly."],
    ),
    q1(
      "e6a-pre-15",
      "standard",
      "The suffix '-er' in 'teacher' shows a person who:",
      mcq(["is taught", "teaches", "will teach", "has taught"], 1),
      "teaches",
      ["A teacher is a person who teaches."],
    ),
    q1(
      "e6a-pre-16",
      "standard",
      "'Tallest' is formed by adding the suffix:",
      mcq(["-est", "-er", "-ing", "-ful"], 0),
      "-est",
      ["'-est' makes the superlative form."],
    ),
    q1(
      "e6a-pre-17",
      "standard",
      "The suffix '-able' in 'readable' means:",
      mcq(["full of reading", "able to be read", "reading again", "not reading"], 1),
      "able to be read",
      ["'-able' means able to be."],
    ),
    q1(
      "e6a-pre-18",
      "standard",
      "Write the word formed by adding '-ment' to 'govern'.",
      text(["government"]),
      "government",
      ["Govern + ment = government."],
    ),
    q1(
      "e6a-pre-19",
      "standard",
      "Which word is formed with the suffix '-ing'?",
      mcq(["running", "runner", "ran", "runs"], 0),
      "running",
      ["'Run' + 'ing' = running (note the double n)."],
    ),
    q1(
      "e6a-pre-20",
      "standard",
      "The prefix 'non-' in 'non-smoking' means:",
      mcq(["again", "before", "not", "wrongly"], 2),
      "not",
      ["'Non-' means not: non-smoking means not smoking."],
    ),
    q1(
      "e6a-pre-21",
      "standard",
      "In the passage, 'homeless' means:",
      mcq(["having a large house", "without a home", "moving house", "owning a home"], 1),
      "without a home",
      ["'Homeless' = home + less = without a home."],
      homelessPassage,
    ),
    q1(
      "e6a-pre-22",
      "standard",
      "Which word means 'full of joy'?",
      mcq(["joyless", "joyfully", "joyful", "enjoyment"], 2),
      "joyful",
      ["Joy + ful = joyful, full of joy."],
    ),
    q1(
      "e6a-pre-23",
      "standard",
      "Write a word meaning 'not careful' using the suffix '-less'.",
      text(["careless"]),
      "careless",
      ["Care + less = careless, without care."],
    ),
    bq({
      key: "e6a-pre-24",
      difficulty: "standard",
      prompt:
        "Which word is formed by adding the prefix 're-' (meaning 'again') to 'appear'?",
      answer: mcq(["disappear", "appearance", "reappear", "apparently"], 2),
      finalAnswer: "reappear",
      steps: [
        ["'Re-' means again.", "Recall the prefix meaning.", "M1"],
        ["Re + appear = reappear, to appear again.", "Add the prefix to the root.", "A1"],
      ],
    }),
    /* advanced */
    q1(
      "e6a-pre-25",
      "advanced",
      "The prefix 'ex-' in 'export' means:",
      mcq(["in", "out", "again", "before"], 1),
      "out",
      ["To export is to send goods out of a country."],
    ),
    q1(
      "e6a-pre-26",
      "advanced",
      "Which word has a prefix meaning 'small'?",
      mcq(["microphone", "megaphone", "telephone", "xylophone"], 0),
      "microphone",
      ["'Micro-' means small: a microphone is a small sound device."],
    ),
    bq({
      key: "e6a-pre-27",
      difficulty: "advanced",
      prompt:
        "Change 'agree' into a word meaning 'not agree', and 'understand' into a word meaning 'understand wrongly'.",
      answer: text(["disagree misunderstand", "disagree, misunderstand"]),
      finalAnswer: "disagree, misunderstand",
      steps: [
        ["'Not agree' uses the prefix 'dis-': disagree.", "Correct negative prefix.", "A1"],
        ["'Understand wrongly' uses 'mis-': misunderstand.", "Correct 'wrongly' prefix.", "A1"],
      ],
      notes: ["Accept the two answers in either order if clearly labelled."],
    }),
    q1(
      "e6a-pre-28",
      "advanced",
      "Which sentence uses a word with a negative prefix correctly?",
      mcq(
        [
          "She was unkind to the visitors.",
          "He was kindly to everyone.",
          "They are happily today.",
          "We are uncarefully about noise.",
        ],
        0,
      ),
      "She was unkind to the visitors.",
      ["'Unkind' correctly means not kind."],
    ),
    q1(
      "e6a-pre-29",
      "advanced",
      "What does the suffix '-ness' do in the word 'darkness'?",
      mcq(
        ["turns a verb into a noun",
         "turns an adjective into a noun",
         "shows past tense",
         "makes a question"],
        1,
      ),
      "turns an adjective into a noun",
      ["Dark (adjective) + ness = darkness (the state of being dark)."],
    ),
    q1(
      "e6a-pre-30",
      "advanced",
      "Choose the correct word: 'The ___ of the mango tree shaded the yard.'",
      mcq(["shadow", "shady", "shadowy", "shadiness"], 2),
      "shadowy",
      ["The blank needs an adjective describing the tree — 'shadowy'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Sentence grammar                                      */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Concept 3: Articles, prepositions and conjunctions                  */
/* ------------------------------------------------------------------ */

const articlesPrepsConjs = makeConcept({
  slug: "e6a-articles-prepositions-conjunctions",
  title: "Articles, prepositions and conjunctions",
  summary:
    "Use a, an and the; place prepositions of time and place; and join words and sentences with conjunctions.",
  lesson: {
    objectives: [
      "Choose between a, an and the",
      "Use common prepositions of place and time",
      "Join words and sentences with conjunctions",
    ],
    explanation: [
      "Articles are small words placed before nouns. 'A' and 'an' are indefinite articles — they name one of many things ('a book', 'an apple'; use 'an' before a vowel sound). 'The' is the definite article — it names one specific thing ('the book on my desk').",
      "Prepositions show relationships — usually of place, time or position. Place: in, on, under, behind, between. Time: at, on, in ('at 9 o'clock', 'on Monday', 'in January'). Other common prepositions include by, for, with, to, from and about.",
      "Conjunctions join words, phrases or sentences. 'And' adds ideas, 'but' shows contrast, 'or' gives a choice, 'so' shows a result, and 'because' gives a reason. 'Although' and 'when' join longer sentences: 'Although it rained, we played.'",
      "Choosing the right word needs care: 'good at maths', 'interested in science', 'married to a doctor', 'depends on the weather'. Learning these fixed patterns makes your English sound natural.",
    ],
    keyFacts: [
      { title: "a / an", statement: "Indefinite articles — one of many; 'an' before a vowel sound." },
      { title: "the", statement: "Definite article — one specific thing." },
      { title: "Prepositions", statement: "Words like in, on, at, under that show place, time or position." },
      { title: "Conjunctions", statement: "Words like and, but, or, so, because that join words or sentences." },
    ],
    workedExample: {
      problem: "Choose the correct words: '___ sun rises in ___ east. We travelled ___ bus.'",
      steps: [
        "'The sun' is one specific thing, so use 'The'.",
        "'The east' is a specific direction, so use 'The'.",
        "We say 'by bus' for transport without an article.",
      ],
      answer: "The sun rises in the east. We travelled by bus.",
      diagram: grammarTable,
    },
    commonMistakes: [
      "Using 'a' before a vowel sound ('a apple') instead of 'an'",
      "Saying 'in Monday' or 'at January' instead of 'on Monday' and 'in January'",
      "Forgetting that 'but' shows contrast while 'so' shows a result",
    ],
    realLifeLink:
      "Every day you read signs like 'Smoking is not allowed' and speak sentences like 'I am interested in football' — these small joining words carry most of the meaning.",
    diagrams: [grammarTable],
  },
  principles: [
    { kind: "convention", title: "Articles", statement: "Use 'a/an' for one of many and 'the' for one specific thing." },
    { kind: "convention", title: "Prepositions of time", statement: "Use 'at' for clock times, 'on' for days and dates, 'in' for months, years and places." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6a-art-01",
      "foundation",
      "We use 'a' before a word that begins with:",
      mcq(["a vowel sound", "a consonant sound", "a silent letter", "a capital letter"], 1),
      "a consonant sound",
      ["Use 'a' before consonant sounds, 'an' before vowel sounds."],
    ),
    q1(
      "e6a-art-02",
      "foundation",
      "Choose the correct article: 'She ate ___ apple.'",
      mcq(["a", "an", "the", "no article"], 1),
      "an",
      ["'Apple' begins with a vowel sound, so use 'an'."],
    ),
    q1(
      "e6a-art-03",
      "foundation",
      "Choose the correct article: 'He is ___ honest man.'",
      mcq(["a", "an", "the", "some"], 1),
      "an",
      ["'Honest' begins with a vowel sound (the h is silent), so use 'an'."],
    ),
    q1(
      "e6a-art-04",
      "foundation",
      "We use 'the' when:",
      mcq(
        ["naming any one of many things",
         "naming one specific thing",
         "starting a sentence",
         "using a plural noun"],
        1,
      ),
      "naming one specific thing",
      ["'The' is the definite article for one specific thing."],
    ),
    q1(
      "e6a-art-05",
      "foundation",
      "A preposition usually tells us about:",
      mcq(["time, place or position", "who did the action", "how many things", "what happened"], 0),
      "time, place or position",
      ["Prepositions show relationships of time, place or position."],
    ),
    q1(
      "e6a-art-06",
      "foundation",
      "Choose the correct preposition: 'The cat is ___ the box.'",
      mcq(["on", "of", "very", "run"], 0),
      "on",
      ["'On' shows position on top of something."],
    ),
    q1(
      "e6a-art-07",
      "foundation",
      "Choose the correct preposition: 'We meet ___ Monday.'",
      mcq(["in", "on", "at", "by"], 1),
      "on",
      ["Use 'on' with days of the week."],
    ),
    q1(
      "e6a-art-08",
      "foundation",
      "Choose the correct preposition: 'She lives ___ Nairobi.'",
      mcq(["at", "in", "on", "by"], 1),
      "in",
      ["Use 'in' with towns and cities."],
    ),
    q1(
      "e6a-art-09",
      "foundation",
      "A conjunction joins:",
      mcq(["two sentences or words", "a noun to a verb", "two vowels", "a prefix to a root"], 0),
      "two sentences or words",
      ["Conjunctions join words, phrases or sentences."],
    ),
    q1(
      "e6a-art-10",
      "foundation",
      "Choose the conjunction: 'I wanted to play, ___ it was raining.'",
      mcq(["so", "but", "and", "or"], 1),
      "but",
      ["'But' shows contrast between wanting to play and the rain."],
    ),
    q1(
      "e6a-art-11",
      "foundation",
      "Choose the conjunction: 'Would you like tea ___ juice?'",
      mcq(["and", "but", "because", "so"], 0),
      "and",
      ["'And' adds two choices together."],
    ),
    q1(
      "e6a-art-12",
      "foundation",
      "Fill in the article: 'I saw ___ elephant at the zoo.'",
      text(["an"]),
      "an",
      ["'Elephant' begins with a vowel sound, so use 'an'."],
    ),
    /* standard */
    q1(
      "e6a-art-13",
      "standard",
      "Choose the correct article: '___ sun rises in the east.'",
      mcq(["A", "An", "The", "Some"], 2),
      "The",
      ["There is only one sun — use the definite article."],
    ),
    q1(
      "e6a-art-14",
      "standard",
      "Choose the correct article: 'I bought ___ interesting book.'",
      mcq(["a", "an", "the", "two"], 1),
      "an",
      ["'Interesting' begins with a vowel sound, so use 'an'."],
    ),
    q1(
      "e6a-art-15",
      "standard",
      "Choose the preposition of place: 'The keys are ___ the drawer.'",
      mcq(["under", "during", "because", "very"], 0),
      "under",
      ["'Under' shows position beneath something."],
    ),
    q1(
      "e6a-art-16",
      "standard",
      "Choose the correct word: 'We travelled ___ bus.'",
      mcq(["by", "during", "although", "between"], 0),
      "by",
      ["We say 'by bus' for a means of transport."],
    ),
    q1(
      "e6a-art-17",
      "standard",
      "Choose the correct preposition: 'She is good ___ mathematics.'",
      mcq(["at", "in", "on", "for"], 0),
      "at",
      ["We say 'good at' a subject."],
    ),
    q1(
      "e6a-art-18",
      "standard",
      "Choose the correct preposition: 'The meeting starts ___ 9 o'clock.'",
      mcq(["in", "at", "on", "by"], 1),
      "at",
      ["Use 'at' with clock times."],
    ),
    q1(
      "e6a-art-19",
      "standard",
      "Choose the conjunction: '___ it was late, she finished her work.'",
      mcq(["Because", "Although", "So", "And"], 1),
      "Although",
      ["'Although' shows contrast: late, but she still finished."],
    ),
    q1(
      "e6a-art-20",
      "standard",
      "Choose the conjunction: 'I will call you ___ I arrive.'",
      mcq(["because", "although", "when", "but"], 2),
      "when",
      ["'When' tells the time of the call."],
    ),
    q1(
      "e6a-art-21",
      "standard",
      "In the passage, the word 'under' is a:",
      mcq(["noun", "verb", "preposition", "conjunction"], 2),
      "preposition",
      ["'Under' shows the position of the bag — it is a preposition."],
      passage("prose", [
        "Kamau placed his bag under the desk.",
        "He opened his books and began his homework.",
      ], { title: "Kamau's Homework" }),
    ),
    q1(
      "e6a-art-22",
      "standard",
      "Choose the conjunction: 'Neither tea ___ coffee is available.'",
      mcq(["nor", "and", "but", "so"], 0),
      "nor",
      ["'Neither ... nor' is the correct pair for a negative choice."],
    ),
    q1(
      "e6a-art-23",
      "standard",
      "Fill in the conjunction: 'We stayed home ___ it rained.'",
      text(["because", "since", "as"]),
      "e.g. because",
      ["'Because' gives the reason for staying home."],
    ),
    bq({
      key: "e6a-art-24",
      difficulty: "standard",
      prompt: "Choose the correct pair of articles: '___ university is near ___ river.'",
      answer: mcq(["A, the", "An, a", "The, an", "A, an"], 0),
      finalAnswer: "A, the",
      steps: [
        ["'University' starts with a consonant sound (yoo), so 'a'.", "Article before university.", "M1"],
        ["'The river' names one specific river, so 'the'.", "Definite article for a specific thing.", "A1"],
      ],
    }),
    /* advanced */
    q1(
      "e6a-art-25",
      "advanced",
      "Choose the correct preposition: 'She is married ___ a doctor.'",
      mcq(["to", "with", "for", "at"], 0),
      "to",
      ["We say 'married to'."],
    ),
    q1(
      "e6a-art-26",
      "advanced",
      "Choose the correct preposition: 'I am interested ___ science.'",
      mcq(["on", "in", "at", "for"], 1),
      "in",
      ["We say 'interested in'."],
    ),
    q1(
      "e6a-art-27",
      "advanced",
      "Choose the best conjunction: '___ you study hard, you will pass.'",
      mcq(["Unless", "Although", "Because", "When"], 0),
      "Unless",
      ["'Unless you study hard, you will not pass' — unless gives the condition."],
    ),
    q1(
      "e6a-art-28",
      "advanced",
      "Choose the correct sentence:",
      mcq(
        [
          "He depends in his parents for money.",
          "He depends on his parents for money.",
          "He depends at his parents for money.",
          "He depends of his parents for money.",
        ],
        1,
      ),
      "He depends on his parents for money.",
      ["We say 'depends on'."],
    ),
    bq({
      key: "e6a-art-29",
      difficulty: "advanced",
      prompt:
        "Rewrite the sentence using a conjunction of contrast: 'It was raining. We went to the market.'",
      answer: text([
        "Although it was raining, we went to the market",
        "It was raining, but we went to the market",
        "Even though it was raining, we went to the market",
      ]),
      finalAnswer: "Although it was raining, we went to the market.",
      steps: [
        ["The two ideas contrast, so use 'although' or 'but'.", "Identify the contrast.", "M1"],
        ["Join them correctly: 'Although it was raining, we went to the market.'", "Correct conjunction and punctuation.", "A1"],
      ],
      notes: ["Accept 'but' version as a correct contrast."],
    }),
    q1(
      "e6a-art-30",
      "advanced",
      "Which sentence uses articles correctly?",
      mcq(
        [
          "I saw a elephant at the zoo.",
          "I saw an elephant at a zoo.",
          "I saw an elephant at the zoo yesterday morning.",
          "I saw elephant at an zoo.",
        ],
        2,
      ),
      "I saw an elephant at the zoo yesterday morning.",
      ["'An elephant' (vowel sound) and 'the zoo' (specific place) are correct."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Concept 4: Comparatives, superlatives and passive voice             */
/* ------------------------------------------------------------------ */

const comparativesPassive = makeConcept({
  slug: "e6a-comparatives-superlatives-passive",
  title: "Comparatives, superlatives and the passive voice",
  summary:
    "Compare things with comparatives and superlatives, and change sentences into the passive voice.",
  lesson: {
    objectives: [
      "Form comparatives and superlatives of adjectives",
      "Use irregular forms: good-better-best, bad-worse-worst",
      "Change active sentences into the passive voice",
    ],
    explanation: [
      "A comparative compares two things: 'Wanjiru is taller than Achieng.' Short adjectives usually add '-er' (tall → taller, big → bigger) or 'more' for longer adjectives (beautiful → more beautiful). Irregular forms must be learned: good → better → best, bad → worse → worst, far → farther → farthest.",
      "A superlative compares one thing with all others in a group: 'Kilimanjaro is the highest mountain in Africa.' Short adjectives add '-est' (tallest, biggest) or 'most' for longer adjectives (most beautiful). Always use 'the' before a superlative: 'the best', 'the most interesting'.",
      "The passive voice changes the focus of a sentence from the DOER to the RECEIVER of the action. Active: 'John kicked the ball.' Passive: 'The ball was kicked by John.' The passive is formed with a form of 'be' (is, was, will be) plus the past participle of the verb (kicked, written, cooked).",
      "Use the passive when the doer is unknown or unimportant: 'My bicycle was stolen' (we do not know who stole it), or 'English is taught by Mr Otieno' (the focus is on English). To change active to passive, make the object the subject and use be + past participle, keeping 'by' + doer if needed.",
    ],
    keyFacts: [
      { title: "Comparative", statement: "Compares two things: taller than, more beautiful than." },
      { title: "Superlative", statement: "Compares one thing with all others: the tallest, the most beautiful." },
      { title: "Irregular adjectives", statement: "good → better → best; bad → worse → worst." },
      { title: "Passive voice", statement: "be + past participle, focusing on the receiver of the action." },
      { title: "By", statement: "In the passive, 'by' introduces the doer of the action." },
    ],
    workedExample: {
      problem: "Change 'The teacher praised Kamau' into the passive voice.",
      steps: [
        "The object 'Kamau' becomes the subject.",
        "Add the correct form of 'be' for the tense — 'was' for past.",
        "Use the past participle of 'praise' — 'praised'.",
        "Keep 'by the teacher' to name the doer.",
      ],
      answer: "Kamau was praised by the teacher.",
      diagram: comparativeTable,
    },
    commonMistakes: [
      "Saying 'gooder' or 'badder' instead of 'better' and 'worse'",
      "Forgetting 'the' before a superlative",
      "Using the base verb instead of the past participle in the passive ('was kick' instead of 'was kicked')",
    ],
    realLifeLink:
      "Sports reports use comparatives ('faster than last year') and superlatives ('the best team'), while news uses the passive ('The match was won by Kenya').",
    diagrams: [comparativeTable],
  },
  principles: [
    { kind: "convention", title: "Comparative form", statement: "Short adjectives add -er; long adjectives use 'more'; always followed by 'than'." },
    { kind: "convention", title: "Passive structure", statement: "Subject + be (is/was/will be) + past participle (+ by + doer)." },
  ],
  questions: [
    /* foundation */
    q1(
      "e6a-comp-01",
      "foundation",
      "The comparative of 'tall' is:",
      mcq(["tallest", "taller", "more tall", "tall"], 1),
      "taller",
      ["Short adjectives add '-er': tall → taller."],
    ),
    q1(
      "e6a-comp-02",
      "foundation",
      "The superlative of 'big' is:",
      mcq(["biger", "biggest", "most big", "more big"], 1),
      "biggest",
      ["Big → bigger → biggest (double the g)."],
    ),
    q1(
      "e6a-comp-03",
      "foundation",
      "The comparative of 'good' is:",
      mcq(["gooder", "better", "best", "more good"], 1),
      "better",
      ["'Good' is irregular: good → better → best."],
    ),
    q1(
      "e6a-comp-04",
      "foundation",
      "The superlative of 'bad' is:",
      mcq(["badder", "worser", "worse", "worst"], 3),
      "worst",
      ["'Bad' is irregular: bad → worse → worst."],
    ),
    q1(
      "e6a-comp-05",
      "foundation",
      "The comparative of 'beautiful' is:",
      mcq(["beautifuller", "beautifuler", "more beautiful", "most beautiful"], 2),
      "more beautiful",
      ["Long adjectives use 'more': more beautiful."],
    ),
    q1(
      "e6a-comp-06",
      "foundation",
      "Choose the correct word: 'She is ___ than her sister.' (tall)",
      mcq(["tallest", "taller", "more tall", "tall"], 1),
      "taller",
      ["Comparing two people needs the comparative 'taller than'."],
    ),
    q1(
      "e6a-comp-07",
      "foundation",
      "Choose the correct word: 'Mount Kenya is the ___ mountain in Kenya.' (high)",
      mcq(["higher", "highest", "more high", "high"], 1),
      "highest",
      ["Comparing with all mountains needs the superlative 'highest'."],
    ),
    q1(
      "e6a-comp-08",
      "foundation",
      "Which sentence is in the passive voice?",
      mcq(
        ["John kicked the ball.", "The ball was kicked by John.", "John is kicking the ball.", "The ball kicks John."],
        1,
      ),
      "The ball was kicked by John.",
      ["The passive uses be + past participle: was kicked."],
    ),
    q1(
      "e6a-comp-09",
      "foundation",
      "The passive of 'Mama cooks rice' is:",
      mcq(["Rice cooks Mama.", "Rice is cooked by Mama.", "Mama is cooked by rice.", "Rice was cook by Mama."], 1),
      "Rice is cooked by Mama.",
      ["Object becomes subject; is + cooked (past participle)."],
    ),
    q1(
      "e6a-comp-10",
      "foundation",
      "Choose the correct word: 'The letter ___ by Amina yesterday.' (write)",
      mcq(["is write", "was written", "wrote", "is writing"], 1),
      "was written",
      ["Past passive needs was + past participle 'written'."],
    ),
    q1(
      "e6a-comp-11",
      "foundation",
      "Write the comparative of 'small'.",
      text(["smaller"]),
      "smaller",
      ["Small → smaller (double the l)."],
    ),
    q1(
      "e6a-comp-12",
      "foundation",
      "Choose the correct word: 'This is the ___ film I have seen.' (good)",
      mcq(["gooder", "better", "best", "more good"], 2),
      "best",
      ["'The best' is the superlative of good."],
    ),
    /* standard */
    q1(
      "e6a-comp-13",
      "standard",
      "The comparative of 'far' is:",
      mcq(["farer", "farther", "farest", "more far"], 1),
      "farther",
      ["'Far' is irregular: far → farther → farthest."],
    ),
    q1(
      "e6a-comp-14",
      "standard",
      "Choose the correct word: 'She has ___ money than me.'",
      mcq(["mucher", "more", "most", "many"], 1),
      "more",
      ["'Much' uses 'more' for the comparative: more money than."],
    ),
    q1(
      "e6a-comp-15",
      "standard",
      "The superlative of 'beautiful' is:",
      mcq(["beautifulest", "more beautiful", "most beautiful", "beautifullest"], 2),
      "most beautiful",
      ["Long adjectives use 'most' for the superlative."],
    ),
    q1(
      "e6a-comp-16",
      "standard",
      "Choose the correct passive: 'English ___ by Mr Otieno.' (teach, present)",
      mcq(["is teach", "is taught", "teaches", "was teach"], 1),
      "is taught",
      ["Present passive: is + past participle 'taught'."],
    ),
    q1(
      "e6a-comp-17",
      "standard",
      "Choose the correct word: 'The cake was baked ___ Wanjiru.'",
      mcq(["at", "on", "by", "with"], 2),
      "by",
      ["In the passive, 'by' introduces the doer of the action."],
    ),
    q1(
      "e6a-comp-18",
      "standard",
      "Choose the correct comparative: 'My bag is ___ than yours.' (heavy)",
      mcq(["heavyer", "heavier", "more heavy", "heaviest"], 1),
      "heavier",
      ["Heavy → heavier (change y to i, add -er)."],
    ),
    q1(
      "e6a-comp-19",
      "standard",
      "The passive voice is used mainly when:",
      mcq(
        ["the doer is unknown or unimportant",
         "we want to name the doer first",
         "the sentence is a question",
         "the verb is in the past"],
        0,
      ),
      "the doer is unknown or unimportant",
      ["The passive focuses on the receiver, not the doer."],
    ),
    q1(
      "e6a-comp-20",
      "standard",
      "A passive sentence has the structure:",
      mcq(
        ["subject + verb + object",
         "subject + be + past participle",
         "be + subject + verb",
         "subject + past participle + be"],
        1,
      ),
      "subject + be + past participle",
      ["e.g. 'The ball was kicked' — was + kicked."],
    ),
    q1(
      "e6a-comp-21",
      "standard",
      "In 'The trophy was won by our school', who won the trophy?",
      mcq(["the trophy", "our school", "nobody", "the readers"], 1),
      "our school",
      ["'By our school' names the doer in the passive."],
    ),
    bq({
      key: "e6a-comp-22",
      difficulty: "standard",
      prompt: "Change 'The teacher praised Kamau' into the passive voice.",
      answer: text(["Kamau was praised by the teacher", "Kamau was praised by the teacher."]),
      finalAnswer: "Kamau was praised by the teacher.",
      steps: [
        ["Make the object 'Kamau' the subject.", "Receiver becomes subject.", "M1"],
        ["Was + praised (past participle) + by the teacher.", "be + past participle structure.", "A1"],
      ],
    }),
    q1(
      "e6a-comp-23",
      "standard",
      "Arrange the words to make a correct passive sentence.",
      text(["The ball was kicked by John", "The ball was kicked by John."]),
      "The ball was kicked by John.",
      ["be + past participle: was kicked."],
      passiveSim,
    ),
    /* advanced */
    q1(
      "e6a-comp-24",
      "advanced",
      "Which is the correct passive of 'Someone stole my bicycle' when the doer is unknown?",
      mcq(
        ["My bicycle was stolen.", "Someone was stolen by my bicycle.", "My bicycle stole someone.", "The bicycle is steal by someone."],
        0,
      ),
      "My bicycle was stolen.",
      ["The doer 'someone' can be dropped; was + stolen is the past passive."],
    ),
    q1(
      "e6a-comp-25",
      "advanced",
      "Which sentence is in the passive voice?",
      mcq(
        [
          "The pupils cleaned the classroom.",
          "The classroom was cleaned by the pupils.",
          "The pupils are cleaning the classroom.",
          "The classroom cleans the pupils.",
        ],
        1,
      ),
      "The classroom was cleaned by the pupils.",
      ["Object as subject + was + past participle."],
    ),
    q1(
      "e6a-comp-26",
      "advanced",
      "Choose the correct comparative: 'This exercise is ___ than the last one.' (difficult)",
      mcq(["difficulter", "more difficult", "most difficult", "difficultest"], 1),
      "more difficult",
      ["Long adjectives use 'more' + adjective + 'than'."],
    ),
    bq({
      key: "e6a-comp-27",
      difficulty: "advanced",
      prompt: "Write the passive of 'The pupils cleaned the classroom.'",
      answer: text(["The classroom was cleaned by the pupils", "The classroom was cleaned by the pupils."]),
      finalAnswer: "The classroom was cleaned by the pupils.",
      steps: [
        ["Object 'the classroom' becomes the subject.", "Find the receiver of the action.", "M1"],
        ["Was + cleaned + by the pupils.", "Past passive structure.", "A1"],
      ],
    }),
    q1(
      "e6a-comp-28",
      "advanced",
      "In 'The results will be announced tomorrow', the verb 'will be announced' is:",
      mcq(
        ["active past",
         "passive future",
         "active present",
         "a noun phrase"],
        1,
      ),
      "passive future",
      ["will be + past participle forms the future passive."],
    ),
    q1(
      "e6a-comp-29",
      "advanced",
      "Which sentence correctly uses a superlative?",
      mcq(
        [
          "Mount Kenya is more high than Mount Elgon.",
          "Mount Kenya is the most high mountain in Kenya.",
          "Mount Kenya is the highest mountain in Kenya.",
          "Mount Kenya is highest than all mountains.",
        ],
        2,
      ),
      "Mount Kenya is the highest mountain in Kenya.",
      ["Superlative needs 'the' + '-est' for a short adjective."],
    ),
    q1(
      "e6a-comp-30",
      "advanced",
      "Choose the correct passive of 'They will finish the bridge next year.'",
      mcq(
        ["The bridge will finished next year.",
         "The bridge will be finished next year.",
         "The bridge is will finished next year.",
         "The bridge was will finish next year."],
        1,
      ),
      "The bridge will be finished next year.",
      ["Future passive: will be + past participle 'finished'."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand: Vocabulary and Sentence Grammar                             */
/* ------------------------------------------------------------------ */

export const english6ExpandA: StrandSeed = {
  slug: "vocabulary-and-sentence-grammar",
  title: "Vocabulary and Sentence Grammar",
  subStrands: [
    {
      slug: "vocabulary",
      title: "Vocabulary",
      description:
        "Grow word power by matching synonyms and antonyms and by building words with prefixes and suffixes.",
      concepts: [synonymsAntonyms, prefixesSuffixes],
    },
    {
      slug: "sentence-grammar",
      title: "Sentence Grammar",
      description:
        "Use articles, prepositions and conjunctions correctly, and change sentences with comparatives, superlatives and the passive voice.",
      concepts: [articlesPrepsConjs, comparativesPassive],
    },
  ],
};
