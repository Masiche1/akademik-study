import {
  bq,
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

/* KICD Grade 2 English — expansion strand.
 * Covers NEW topics not in content.ts (reading short texts, sentences and
 * punctuation): letter blends and digraphs, syllables and long vowels,
 * describing words, instructions and directions, and poems and rhymes.
 * Question keys are prefixed "e2a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const digraphTable = table(
  ["Letters", "Sound", "Example word"],
  [
    ["sh", "shh", "ship"],
    ["ch", "chh", "chair"],
    ["th", "thh", "three"],
    ["ng", "ng", "ring"],
  ],
  "Digraphs — two letters that make one sound",
);

const blendTable = table(
  ["Blend", "Example words", "Sound"],
  [
    ["bl", "blue, black", "b + l together"],
    ["cl", "clap, clock", "c + l together"],
    ["pl", "play, plum", "p + l together"],
    ["tr", "tree, train", "t + r together"],
    ["st", "stop, star", "s + t together"],
    ["fr", "frog, fruit", "f + r together"],
  ],
  "Beginning blends — two consonants that keep their own sounds",
);

const silentETable = table(
  ["Short word", "Add silent e", "Long vowel"],
  [
    ["hop", "hope", "long o"],
    ["cap", "cape", "long a"],
    ["kit", "kite", "long i"],
    ["not", "note", "long o"],
    ["tub", "tube", "long u"],
  ],
  "The silent e rule — the e is quiet but makes the vowel say its name",
);

const compareTable = table(
  ["Word", "Comparing two", "Comparing three or more"],
  [
    ["big", "bigger", "biggest"],
    ["small", "smaller", "smallest"],
    ["tall", "taller", "tallest"],
    ["fast", "faster", "fastest"],
  ],
  "Comparing with -er and -est",
);

const handWashSteps = table(
  ["Step", "What you do"],
  [
    ["1", "Wet your hands with clean water"],
    ["2", "Apply soap and rub all over"],
    ["3", "Rub for twenty seconds"],
    ["4", "Rinse with clean water"],
    ["5", "Dry with a clean towel"],
  ],
  "How to wash your hands",
);

const rhymePoem = passage(
  "poem",
  [
    "The sun is up, the birds sing high,",
    "Mama calls us, 'Come and try!'",
    "We run to school with books in hand,",
    "Learning together in our land.",
  ],
  { title: "Our Morning", caption: "A short poem for Grade 2" },
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Phonics and Word Patterns                             */
/* ------------------------------------------------------------------ */

const letterBlendsDigraphs = makeConcept({
  slug: "letter-blends-digraphs",
  title: "Letter blends and digraphs",
  summary:
    "Learn the two-letter sounds sh, ch, th and ng, and blends like bl, cl, tr and st that start or end words.",
  lesson: {
    objectives: [
      "Say the sounds of sh, ch, th and ng",
      "Read words with beginning and ending blends",
      "Tell a blend apart from a digraph",
    ],
    explanation: [
      "Some pairs of letters make ONE new sound. These are called digraphs. 'sh' makes the sound in ship and shoe. 'ch' makes the sound in chair and church. 'th' makes the sound in three and thumb. 'ng' makes the sound in ring and sing.",
      "Some pairs of letters are blends. In a blend, each letter keeps its own sound, but you say them quickly together. 'bl' in blue, 'cl' in clap, 'pl' in play, 'tr' in tree and 'st' in stop are beginning blends. 'st', 'nd', 'mp' and 'nt' can end a word, like in 'best' and 'hand'.",
      "A digraph makes one sound: sh says /sh/. A blend keeps two sounds: st says /s/ then /t/. When you see 'sh' in a word, look for the /sh/ sound, not the letters s and h.",
      "The letter pair 'ck' at the end of a word usually makes the /k/ sound, as in 'duck' and 'sock'.",
    ],
    keyFacts: [
      {
        title: "Digraph",
        statement: "Two letters that make one sound: sh, ch, th, ng.",
      },
      {
        title: "Blend",
        statement: "Two consonants that keep their own sounds, said together: bl, cl, tr, st.",
      },
      {
        title: "ck",
        statement: "Often ends a word with the /k/ sound: duck, sock, black.",
      },
      {
        title: "Practice",
        statement: "Sound out each letter in a blend; say a digraph as one sound.",
      },
    ],
    workedExample: {
      problem: "Which letters make the first sound in 'ship'? Is it a blend or a digraph?",
      diagram: digraphTable,
      steps: [
        "Look at the first two letters of 'ship': s and h.",
        "Together they make one sound, /sh/ — it is a digraph.",
      ],
      answer: "sh — a digraph",
    },
    commonMistakes: [
      "Reading 'ship' as s-h-i-p with separate sounds instead of /sh/",
      "Calling a blend a digraph — blends keep two sounds",
      "Forgetting that 'ck' at the end of a word says /k/",
    ],
    realLifeLink:
      "You meet blends and digraphs in story books, signs like 'shop' and 'church', and names like Chao and Shiko.",
    diagrams: [digraphTable, blendTable, img(LANG_IMG.readingTree, "A child reading a book")],
  },
  principles: [
    {
      kind: "definition",
      title: "Digraph",
      statement: "A digraph is two letters that together make one sound, like sh, ch, th and ng.",
    },
    {
      kind: "definition",
      title: "Blend",
      statement: "A blend is two consonants that keep their own sounds but are said together, like bl, cl and st.",
    },
  ],
  questions: [
    q1(
      "e2a-blends-01",
      "foundation",
      "Which two letters make the /sh/ sound in 'ship'?",
      mcq(["s and i", "s and h", "h and i", "s and p"], 1),
      "s and h",
      ["'ship' starts with the digraph sh.", "sh makes the /sh/ sound."],
    ),
    q1(
      "e2a-blends-02",
      "foundation",
      "Which letters make the /ch/ sound in 'chair'?",
      mcq(["c and h", "c and a", "h and a", "c and i"], 0),
      "c and h",
      ["chair starts with the digraph ch.", "ch makes the /ch/ sound."],
    ),
    q1(
      "e2a-blends-03",
      "foundation",
      "Which word has the 'ng' digraph?",
      mcq(["sing", "sun", "snake", "net"], 0),
      "sing",
      ["sing ends with the letters n and g making /ng/.", "The ng sound is in ring and sing."],
    ),
    q1(
      "e2a-blends-04",
      "foundation",
      "Which letters make the /th/ sound in 'three'?",
      mcq(["t and h", "t and r", "h and r", "t and e"], 0),
      "t and h",
      ["three starts with the digraph th.", "th makes the /th/ sound."],
    ),
    q1(
      "e2a-blends-05",
      "foundation",
      "Which word begins with the blend 'bl'?",
      mcq(["book", "back", "ball", "block"], 3),
      "block",
      ["block starts with b and l said together — a blend.", "The other words do not start with bl."],
    ),
    q1(
      "e2a-blends-06",
      "foundation",
      "Which word begins with the blend 'tr'?",
      mcq(["tree", "tea", "toy", "tie"], 0),
      "tree",
      ["tree starts with t and r — the tr blend.", "tr keeps both sounds."],
    ),
    q1(
      "e2a-blends-07",
      "foundation",
      "Which word ends with the blend 'st'?",
      mcq(["best", "be", "bet", "bed"], 0),
      "best",
      ["best ends with s and t — the st blend.", "bet has only t at the end."],
    ),
    q1(
      "e2a-blends-08",
      "foundation",
      "What sound does 'ck' make at the end of 'duck'?",
      mcq(["/k/", "/s/", "/ch/", "/sh/"], 0),
      "/k/",
      ["ck at the end of a word usually says /k/.", "duck ends with the ck sound."],
    ),
    q1(
      "e2a-blends-09",
      "foundation",
      "Is 'sh' in 'ship' a blend or a digraph?",
      mcq(["a blend", "a digraph", "a vowel", "a silent letter"], 1),
      "a digraph",
      ["sh makes one sound — it is a digraph.", "Digraphs: sh, ch, th, ng."],
      digraphTable,
    ),
    q1(
      "e2a-blends-10",
      "foundation",
      "Is 'st' in 'stop' a blend or a digraph?",
      mcq(["a digraph", "a blend", "a vowel pair", "a silent e"], 1),
      "a blend",
      ["In st each letter keeps its own sound — it is a blend.", "stop begins with the st blend."],
      blendTable,
    ),
    q1(
      "e2a-blends-11",
      "foundation",
      "Which word has a 'cl' blend?",
      mcq(["cat", "clap", "cup", "cap"], 1),
      "clap",
      ["clap starts with c and l together.", "It is the only word beginning with cl."],
    ),
    q1(
      "e2a-blends-12",
      "standard",
      "Which word has a 'fr' blend?",
      mcq(["fan", "frog", "fun", "far"], 1),
      "frog",
      ["frog starts with f and r — the fr blend.", "fr keeps both sounds."],
    ),
    q1(
      "e2a-blends-13",
      "standard",
      "Which word has 'th' making the /th/ sound?",
      mcq(["this", "ten", "tin", "top"], 0),
      "this",
      ["this begins with the th digraph.", "th makes the /th/ sound."],
    ),
    q1(
      "e2a-blends-14",
      "standard",
      "Which word ends with 'nd'?",
      mcq(["hand", "hat", "hit", "hop"], 0),
      "hand",
      ["hand ends with n and d — the nd blend.", "The other words do not end with nd."],
    ),
    q1(
      "e2a-blends-15",
      "standard",
      "Which word begins with the 'pl' blend?",
      mcq(["pen", "pin", "play", "pan"], 2),
      "play",
      ["play starts with p and l — the pl blend.", "pl keeps both sounds."],
    ),
    q1(
      "e2a-blends-16",
      "advanced",
      "In which word do the letters 'ch' make ONE sound?",
      mcq(["school", "chair", "machine", "chemistry"], 1),
      "chair",
      ["chair uses ch as a digraph making /ch/.", "In school and machine, ch says /k/ or /sh/."],
    ),
    q1(
      "e2a-blends-17",
      "advanced",
      "Which pair is NOT a digraph?",
      mcq(["sh", "ch", "st", "ng"], 2),
      "st",
      ["st is a blend — each letter keeps its own sound.", "sh, ch and ng are digraphs."],
      digraphTable,
    ),
    q1(
      "e2a-blends-18",
      "standard",
      "Read this word aloud: 'stamp'. Which blend does it start with?",
      mcq(["st", "sp", "sm", "sl"], 0),
      "st",
      ["stamp starts with s and t said together.", "st is a beginning blend."],
    ),
    bq({
      key: "e2a-blends-19",
      difficulty: "standard",
      prompt: "Name the digraph in the word 'fish' and say its sound.",
      answer: mcq(
        ["sh — /sh/", "ch — /ch/", "sh — /s/", "th — /th/"],
        0,
      ),
      finalAnswer: "sh — /sh/",
      steps: [
        ["Find two letters that make one sound.", "Look at the end of 'fish': s and h.", "B1"],
        ["sh is a digraph making the /sh/ sound.", "sh is a two-letter digraph.", "A1"],
      ],
    }),
    bq({
      key: "e2a-blends-20",
      difficulty: "standard",
      prompt: "Write two words that begin with the blend 'gr'.",
      answer: text(["green", "grass", "grape", "grow", "great", "ground"]),
      finalAnswer: "e.g. green and grass",
      steps: [
        ["A blend keeps both consonant sounds together.", "gr = /g/ + /r/ said quickly.", "B1"],
        ["Any two correct words, e.g. green and grass.", "Award 1 mark per correct word.", "A1"],
      ],
      notes: ["Accept any reasonable words beginning with gr."],
    }),
    bq({
      key: "e2a-blends-21",
      difficulty: "advanced",
      prompt: "Explain the difference between a blend and a digraph, giving one example of each.",
      answer: text([
        "blend keeps two sounds, digraph makes one sound",
        "a blend has two sounds and a digraph has one sound",
      ]),
      finalAnswer:
        "A blend keeps both letter sounds (st = /s/ + /t/); a digraph makes one sound (sh = /sh/)",
      steps: [
        ["Define each term.", "Blend = two sounds kept; digraph = one new sound.", "B1"],
        ["Give a correct example for each.", "e.g. st for blend, sh for digraph.", "A1"],
      ],
      notes: ["Examples may vary; the explanation must be correct."],
    }),
    bq({
      key: "e2a-blends-22",
      difficulty: "standard",
      prompt:
        "Put these words in the correct groups: ship, stop, clap, ring. Which are digraph words and which are blend words?",
      answer: text([
        "ship ring digraphs, stop clap blends",
        "ship and ring digraphs stop and clap blends",
        "digraphs ship ring blends stop clap",
        "ship ring are digraphs stop clap are blends",
      ]),
      finalAnswer: "Digraphs: ship, ring. Blends: stop, clap.",
      steps: [
        ["Sort each word by its first sound pattern.", "ship = sh, ring = ng (digraphs); stop = st, clap = cl (blends).", "B1"],
        ["State both groups correctly.", "All four words classified.", "A1"],
      ],
    }),
    q1(
      "e2a-blends-23",
      "foundation",
      "Which word has the 'ng' sound at the end?",
      mcq(["ring", "ran", "red", "rug"], 0),
      "ring",
      ["ring ends with the ng digraph.", "The other words end with single consonants."],
    ),
    q1(
      "e2a-blends-24",
      "standard",
      "Which word ends with a consonant blend?",
      mcq(["milk", "sun", "top", "pig"], 0),
      "milk",
      ["milk ends with l and k together — a blend.", "sun, top and pig end with one consonant."],
    ),
    q1(
      "e2a-blends-25",
      "standard",
      "Which word begins with THREE consonant sounds?",
      mcq(["spring", "stop", "clap", "frog"], 0),
      "spring",
      ["spring starts with s, p and r — three consonants.", "The others start with two."],
    ),
  ],
});

const syllablesLongVowels = makeConcept({
  slug: "syllables-long-vowels",
  title: "Syllables and long vowels",
  summary:
    "Clap out the syllables in words and learn how a silent e makes a vowel say its name.",
  lesson: {
    objectives: [
      "Count the syllables in a word by clapping",
      "Spot words with one, two or three syllables",
      "Know that a silent e makes the vowel long",
    ],
    explanation: [
      "A syllable is one beat of sound in a word. Clap once for each syllable. 'Cat' has one syllable. 'Wa-ter' has two syllables. 'Ba-na-na' has three syllables. 'El-e-phant' has three syllables too — it is a long word with many beats.",
      "To find syllables, say the word slowly and clap each time your jaw drops. 'Teach-er' — two claps. 'Com-pu-ter' — three claps.",
      "A vowel can make a short sound or a long sound. In 'hop', the o says its short sound /o/. Add a silent e at the end — 'hope' — and the o says its name, its long sound /o/. The e is silent; you do not hear it, but it changes the vowel.",
      "This works for a, e, i, o and u: 'cap' becomes 'cape', 'kit' becomes 'kite', 'not' becomes 'note', 'tub' becomes 'tube', 'hop' becomes 'hope'.",
    ],
    keyFacts: [
      {
        title: "Syllable",
        statement: "One beat of sound in a word; clap to count them.",
      },
      {
        title: "One syllable",
        statement: "Words like cat, dog and run have one syllable.",
      },
      {
        title: "Silent e",
        statement: "A silent e at the end makes the vowel say its name (long sound).",
      },
      {
        title: "Examples",
        statement: "hop → hope, cap → cape, kit → kite, tub → tube.",
      },
    ],
    workedExample: {
      problem: "How many syllables does 'banana' have?",
      steps: [
        "Say it slowly: ba-na-na.",
        "Clap each beat — three claps.",
      ],
      answer: "3 syllables",
    },
    commonMistakes: [
      "Reading a silent e aloud — the e is never heard",
      "Forgetting to clap each beat when counting syllables",
      "Thinking every word with an e at the end has a silent e sound",
    ],
    realLifeLink:
      "You clap syllables in songs and rhymes, and you read silent-e words like 'home' and 'cake' every day.",
    diagrams: [silentETable, img(LANG_IMG.storyteller, "A storyteller sharing a tale")],
  },
  principles: [
    {
      kind: "definition",
      title: "Syllable",
      statement: "A syllable is one unit of sound in a word, counted by clapping.",
    },
    {
      kind: "convention",
      title: "Silent e",
      statement: "A silent e at the end of a short-vowel word makes the vowel long.",
    },
  ],
  questions: [
    q1(
      "e2a-syll-01",
      "foundation",
      "How many syllables does 'cat' have?",
      mcq(["1", "2", "3", "4"], 0),
      "1",
      ["cat is one beat of sound.", "One clap — one syllable."],
    ),
    q1(
      "e2a-syll-02",
      "foundation",
      "How many syllables does 'water' have?",
      mcq(["1", "2", "3", "4"], 1),
      "2",
      ["wa-ter — two beats.", "Two claps: wa, ter."],
    ),
    q1(
      "e2a-syll-03",
      "foundation",
      "How many syllables does 'banana' have?",
      mcq(["2", "3", "4", "5"], 1),
      "3",
      ["ba-na-na — three beats.", "Three claps."],
    ),
    q1(
      "e2a-syll-04",
      "foundation",
      "Which word has THREE syllables?",
      mcq(["teacher", "elephant", "water", "mango"], 1),
      "elephant",
      ["el-e-phant — three beats.", "teacher has two, water has two, mango has two."],
    ),
    q1(
      "e2a-syll-05",
      "foundation",
      "What does a silent e do in 'hope'?",
      mcq(
        ["makes a new sound", "makes the o say its name", "ends the word", "adds a syllable"],
        1,
      ),
      "makes the o say its name",
      ["The e is silent but makes the vowel long.", "hop has short o; hope has long o."],
      silentETable,
    ),
    q1(
      "e2a-syll-06",
      "foundation",
      "Which word has a silent e?",
      mcq(["hop", "hope", "hat", "hit"], 1),
      "hope",
      ["hope ends with a silent e.", "hop is the short-vowel word."],
    ),
    q1(
      "e2a-syll-07",
      "foundation",
      "Which word has a LONG vowel sound?",
      mcq(["kit", "kite", "cat", "cap"], 1),
      "kite",
      ["kite has a silent e — the i says its name.", "kit has a short i."],
    ),
    q1(
      "e2a-syll-08",
      "foundation",
      "How many syllables does 'teacher' have?",
      mcq(["1", "2", "3", "4"], 1),
      "2",
      ["teach-er — two beats.", "Two claps."],
    ),
    q1(
      "e2a-syll-09",
      "standard",
      "How many syllables does 'computer' have?",
      mcq(["2", "3", "4", "5"], 1),
      "3",
      ["com-pu-ter — three beats.", "Three claps."],
    ),
    q1(
      "e2a-syll-10",
      "standard",
      "Which word has ONE syllable?",
      mcq(["rabbit", "window", "mango", "rain"], 3),
      "rain",
      ["rain is one beat.", "rabbit, window and mango have two syllables each."],
    ),
    q1(
      "e2a-syll-11",
      "foundation",
      "Which word has a silent e that makes the vowel long?",
      mcq(["note", "not", "net", "nut"], 0),
      "note",
      ["note ends with silent e — long o.", "not has a short o."],
    ),
    q1(
      "e2a-syll-12",
      "standard",
      "What is the silent-e partner of 'tub'?",
      mcq(["tube", "tub", "tab", "tape"], 0),
      "tube",
      ["tub + e = tube, with a long u.", "The e is silent."],
      silentETable,
    ),
    q1(
      "e2a-syll-13",
      "standard",
      "Which pair shows short vowel → long vowel with silent e?",
      mcq(["hop → hope", "hop → hip", "cap → cup", "kit → cat"], 0),
      "hop → hope",
      ["hope adds a silent e and the o becomes long.", "The other pairs change the vowel."],
    ),
    q1(
      "e2a-syll-14",
      "standard",
      "How many syllables does 'elephant' have?",
      mcq(["2", "3", "4", "5"], 1),
      "3",
      ["el-e-phant — three beats.", "Say it slowly and clap."],
    ),
    q1(
      "e2a-syll-15",
      "advanced",
      "Which word has the MOST syllables?",
      mcq(["alligator", "banana", "water", "teacher"], 0),
      "alligator",
      ["al-li-ga-tor — four beats, more than the others.", "banana has three; water and teacher have two."],
    ),
    q1(
      "e2a-syll-16",
      "standard",
      "In 'making', how many syllables are there?",
      mcq(["1", "2", "3", "4"], 1),
      "2",
      ["mak-ing — two beats.", "Clap: mak, ing."],
    ),
    q1(
      "e2a-syll-17",
      "advanced",
      "Which word does NOT follow the silent-e rule?",
      mcq(["cake", "bike", "house", "like"], 2),
      "house",
      ["house has a different vowel pattern — ou.", "cake, bike and like all end with silent-e long vowels."],
    ),
    bq({
      key: "e2a-syll-18",
      difficulty: "standard",
      prompt: "Write the silent-e partner of 'cap' and say the vowel sound.",
      answer: mcq(
        ["cape — long a", "cap — short a", "cup — short u", "cop — short o"],
        0,
      ),
      finalAnswer: "cape — long a",
      steps: [
        ["Add a silent e to the short word.", "cap + e = cape.", "B1"],
        ["The a now says its name — long a.", "Silent e makes the vowel long.", "A1"],
      ],
    }),
    bq({
      key: "e2a-syll-19",
      difficulty: "standard",
      prompt: "Count the syllables in 'tomorrow' and 'yesterday'.",
      answer: text(["tomorrow 3, yesterday 3", "tomorrow three yesterday three"]),
      finalAnswer: "tomorrow — 3 syllables; yesterday — 3 syllables",
      steps: [
        ["Say each word slowly and clap.", "to-mor-row = 3; yes-ter-day = 3.", "B1"],
        ["State both counts correctly.", "Both words have three beats.", "A1"],
      ],
    }),
    bq({
      key: "e2a-syll-20",
      difficulty: "foundation",
      prompt: "Which word has two syllables: 'pencil', 'dog', or 'river'?",
      answer: mcq(["pencil", "dog", "river", "both pencil and river"], 3),
      finalAnswer: "both pencil and river",
      steps: [
        ["Clap each word.", "pen-cil = 2; dog = 1; ri-ver = 2.", "B1"],
        ["Both pencil and river have two syllables.", "Two correct answers.", "A1"],
      ],
      notes: ["Accept either 'pencil' or 'river' with reasoning; best answer is both."],
    }),
    bq({
      key: "e2a-syll-21",
      difficulty: "advanced",
      prompt: "Explain why the e in 'note' is called silent, and what it does.",
      answer: text(["silent e is not heard but makes the vowel long"]),
      finalAnswer:
        "The e is silent — you do not hear it — but it makes the o say its name (long o)",
      steps: [
        ["Say 'note' aloud and listen for the e.", "You hear n-o-t; the e is not pronounced.", "B1"],
        ["Explain its job: it makes the vowel long.", "not has short o; note has long o because of the e.", "A1"],
      ],
    }),
    q1(
      "e2a-syll-22",
      "foundation",
      "How many syllables does 'pencil' have?",
      mcq(["1", "2", "3", "4"], 1),
      "2",
      ["pen-cil — two beats.", "Two claps."],
    ),
    q1(
      "e2a-syll-23",
      "standard",
      "Which word has a silent e?",
      mcq(["name", "nap", "net", "nip"], 0),
      "name",
      ["name ends with a silent e — long a.", "nap, net and nip have short vowels."],
      silentETable,
    ),
    q1(
      "e2a-syll-24",
      "advanced",
      "Which sentence uses a long-vowel word correctly?",
      mcq(
        ["I see a kite.", "I see a kit.", "I see a kin.", "I see a kip."],
        0,
      ),
      "I see a kite.",
      ["kite has a silent e — long i.", "kit, kin and kip are not common long-vowel words."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Describing Words, Instructions and Poems              */
/* ------------------------------------------------------------------ */

const describingWords = makeConcept({
  slug: "describing-words",
  title: "Describing words",
  summary:
    "Use adjectives to describe nouns, find opposites and compare things with -er and -est.",
  lesson: {
    objectives: [
      "Identify describing words (adjectives)",
      "Match describing words to the nouns they tell about",
      "Give opposites and compare with -er and -est",
    ],
    explanation: [
      "A describing word tells us more about a noun — what kind, what colour, how big, how it feels. 'The big dog barked.' Here 'big' describes 'dog'. 'A red ball' — 'red' describes 'ball'. 'The cold water' — 'cold' describes 'water'.",
      "Some describing words are opposites — words with opposite meanings. big/small, hot/cold, fast/slow, happy/sad, day/night, up/down, tall/short, clean/dirty, loud/quiet. Knowing opposites helps you describe things precisely.",
      "We compare things with -er for two things and -est for three or more. 'The mouse is small. The cat is smaller. The elephant is the smallest.' For short words we just add -er or -est: big → bigger → biggest, tall → taller → tallest, fast → faster → fastest.",
      "Not every word is a describing word. 'Run', 'eat' and 'jump' are action words. 'And', 'the' and 'in' are joining or small words. Only words that tell about a noun are describing words.",
    ],
    keyFacts: [
      {
        title: "Describing word",
        statement: "Tells more about a noun: colour, size, how it feels or looks.",
      },
      {
        title: "Opposites",
        statement: "Words with opposite meanings: hot/cold, fast/slow, big/small.",
      },
      {
        title: "Comparing",
        statement: "Use -er for two things, -est for three or more.",
      },
      {
        title: "Examples",
        statement: "big → bigger → biggest; tall → taller → tallest.",
      },
    ],
    workedExample: {
      problem: "Complete: 'The elephant is ___ than the mouse.'",
      diagram: compareTable,
      steps: [
        "We compare two things, so we need -er.",
        "Elephants are big; add -er to big → bigger.",
      ],
      answer: "bigger",
    },
    commonMistakes: [
      "Using an action word like 'run' as a describing word",
      "Adding -er when comparing three or more things",
      "Forgetting that the describing word comes before the noun: 'big dog', not 'dog big'",
    ],
    realLifeLink:
      "You use describing words when you tell a story, describe your pet, or say which mango is the sweetest.",
    diagrams: [compareTable, img(LANG_IMG.market, "A busy Kenyan market with colourful items")],
  },
  principles: [
    {
      kind: "definition",
      title: "Describing word",
      statement: "A describing word (adjective) tells more about a noun — its colour, size, shape or how it feels.",
    },
    {
      kind: "convention",
      title: "Comparing",
      statement: "Compare two things with -er and three or more with -est.",
    },
  ],
  questions: [
    q1(
      "e2a-adj-01",
      "foundation",
      "Which word describes 'ball' in 'The red ball bounced'?",
      mcq(["ball", "red", "bounced", "the"], 1),
      "red",
      ["red tells us the colour of the ball.", "It describes the noun ball."],
    ),
    q1(
      "e2a-adj-02",
      "foundation",
      "Which word is a describing word?",
      mcq(["run", "happy", "and", "the"], 1),
      "happy",
      ["happy tells how someone feels — it describes.", "run is an action; and and the are small words."],
    ),
    q1(
      "e2a-adj-03",
      "foundation",
      "What is the opposite of 'big'?",
      mcq(["tall", "small", "fast", "hot"], 1),
      "small",
      ["big and small are opposites.", "They mean the opposite about size."],
    ),
    q1(
      "e2a-adj-04",
      "foundation",
      "What is the opposite of 'hot'?",
      mcq(["warm", "cold", "cool", "wet"], 1),
      "cold",
      ["hot and cold are opposites.", "warm and cool are near opposites, not exact."],
    ),
    q1(
      "e2a-adj-05",
      "foundation",
      "Which word describes the sun?",
      mcq(["cold", "hot", "sad", "slow"], 1),
      "hot",
      ["The sun is hot.", "hot is a describing word for the sun."],
    ),
    q1(
      "e2a-adj-06",
      "foundation",
      "Which word is the opposite of 'fast'?",
      mcq(["slow", "quick", "rapid", "speedy"], 0),
      "slow",
      ["fast and slow are opposites.", "quick, rapid and speedy mean fast."],
    ),
    q1(
      "e2a-adj-07",
      "standard",
      "Complete: 'The ___ dog barked loudly.'",
      mcq(["bark", "big", "and", "the"], 1),
      "big",
      ["We need a describing word before the noun dog.", "big describes dog."],
    ),
    q1(
      "e2a-adj-08",
      "foundation",
      "Which pair are opposites?",
      mcq(["day and night", "cat and dog", "red and blue", "run and jump"], 0),
      "day and night",
      ["day and night are opposite times.", "The other pairs are not opposites."],
    ),
    q1(
      "e2a-adj-09",
      "standard",
      "Which word compares TWO things correctly? 'The bus is ___ than the bicycle.'",
      mcq(["biggest", "bigger", "big", "more big"], 1),
      "bigger",
      ["Two things being compared use -er.", "bigger is the -er form of big."],
      compareTable,
    ),
    q1(
      "e2a-adj-10",
      "standard",
      "Which word compares THREE OR MORE things? 'Mount Kenya is the ___ mountain in Kenya.'",
      mcq(["tall", "taller", "tallest", "more tall"], 2),
      "tallest",
      ["Three or more use -est.", "tallest is the -est form of tall."],
      compareTable,
    ),
    q1(
      "e2a-adj-11",
      "foundation",
      "Give two describing words for 'elephant'.",
      mcq(
        ["big and grey", "runs and eats", "and the", "big and run"],
        0,
      ),
      "big and grey",
      ["Both tell about the elephant — size and colour.", "runs and eats are actions."],
    ),
    q1(
      "e2a-adj-12",
      "standard",
      "Which describing word fits 'rain'? 'The ___ rain soaked my clothes.'",
      mcq(["cold", "run", "and", "the"], 0),
      "cold",
      ["rain can be described as cold.", "cold describes rain."],
    ),
    q1(
      "e2a-adj-13",
      "advanced",
      "Which sentence uses a describing word correctly?",
      mcq(
        ["The dog big barked.", "The big dog barked.", "Big the dog barked.", "The dog barked big."],
        1,
      ),
      "The big dog barked.",
      ["The describing word comes before the noun.", "big describes dog."],
    ),
    q1(
      "e2a-adj-14",
      "standard",
      "Complete the set: small, smaller, ___.",
      mcq(["smallest", "more small", "small", "less small"], 0),
      "smallest",
      ["Three or more use -est.", "smallest is the -est form."],
      compareTable,
    ),
    q1(
      "e2a-adj-15",
      "advanced",
      "Which word is an opposite of 'loud'?",
      mcq(["noisy", "quiet", "sound", "music"], 1),
      "quiet",
      ["loud and quiet are opposites.", "noisy means loud."],
    ),
    bq({
      key: "e2a-adj-16",
      difficulty: "foundation",
      prompt: "Write the opposite of 'tall'.",
      answer: text(["short", "small"]),
      finalAnswer: "short",
      steps: [
        ["Think of the opposite meaning.", "tall means high; its opposite is short.", "B1"],
        ["Write the opposite word.", "short.", "A1"],
      ],
    }),
    bq({
      key: "e2a-adj-17",
      difficulty: "standard",
      prompt: "Compare the ant, the dog and the elephant by size. Use -er and -est.",
      answer: text(["dog bigger than ant, elephant biggest", "ant smallest dog bigger elephant biggest"]),
      finalAnswer: "The dog is bigger than the ant; the elephant is the biggest.",
      steps: [
        ["Put the animals in size order.", "ant (smallest) < dog < elephant (biggest).", "B1"],
        ["Use -er for two, -est for all three.", "dog bigger than ant; elephant biggest.", "A1"],
      ],
    }),
    bq({
      key: "e2a-adj-18",
      difficulty: "standard",
      prompt: "Give three describing words for 'rain'.",
      answer: text([
        "cold wet heavy",
        "cold wet dark",
        "heavy cold wet",
        "cold wet strong",
      ]),
      finalAnswer: "e.g. cold, wet, heavy",
      steps: [
        ["Think how rain looks, feels and sounds.", "cold, wet, heavy are describing words.", "B1"],
        ["Write any three correct words.", "Award marks for each correct describing word.", "A1"],
      ],
      notes: ["Accept any three sensible describing words for rain."],
    }),
    bq({
      key: "e2a-adj-19",
      difficulty: "advanced",
      prompt:
        "Circle the describing words in this sentence: 'The quick brown fox jumped over the lazy dog.'",
      answer: text(["quick brown lazy", "quick, brown, lazy", "quick brown and lazy"]),
      finalAnswer: "quick, brown, lazy",
      steps: [
        ["Find words that describe nouns.", "quick describes fox, brown describes fox, lazy describes dog.", "B1"],
        ["List all three.", "quick, brown, lazy.", "A1"],
      ],
    }),
    bq({
      key: "e2a-adj-20",
      difficulty: "standard",
      prompt: "Write the -er and -est forms of 'fast'.",
      answer: text(["faster fastest", "faster, fastest"]),
      finalAnswer: "faster, fastest",
      steps: [
        ["Add -er for comparing two.", "fast → faster.", "B1"],
        ["Add -est for comparing three or more.", "fast → fastest.", "A1"],
      ],
      notes: ["Accept either order of the two forms."],
    }),
    q1(
      "e2a-adj-21",
      "foundation",
      "What is the opposite of 'day'?",
      mcq(["night", "sun", "morning", "light"], 0),
      "night",
      ["day and night are opposites.", "They mean opposite times."],
    ),
    q1(
      "e2a-adj-22",
      "standard",
      "Which word describes how something FEELS?",
      mcq(["soft", "run", "and", "the"], 0),
      "soft",
      ["soft tells how something feels to touch.", "run is an action."],
    ),
    q1(
      "e2a-adj-23",
      "standard",
      "Which is the correct -est form of 'happy'?",
      mcq(["happiest", "happyest", "most happy", "happier"], 0),
      "happiest",
      ["happy ends in y, so y changes to i before -est.", "happier is the -er form for two."],
      compareTable,
    ),
  ],
});

const instructionsDirections = makeConcept({
  slug: "instructions-directions",
  title: "Instructions and directions",
  summary:
    "Give and follow instructions, use order words like first, next and last, and give simple directions.",
  lesson: {
    objectives: [
      "Give clear instructions using order words",
      "Follow a set of directions correctly",
      "Use left, right, straight and turn to give directions",
    ],
    explanation: [
      "An instruction tells someone what to do. Good instructions are clear and in order: 'First, wet your hands. Next, apply soap. Last, rinse and dry.' Words like first, next, then, after that and last help us know the order.",
      "When you give directions, use words like left, right, straight ahead, turn, stop and go. 'Walk straight to the gate. Turn left at the tree. The school is on your right.'",
      "Polite instructions often use 'please': 'Please close the door.' 'Please line up quietly.' In class, the teacher gives instructions like 'Sit down', 'Open your books' and 'Listen carefully'.",
      "To follow instructions well, read or listen to ALL the steps first, then do them in order. If you skip a step, things can go wrong — like forgetting soap when washing hands.",
    ],
    keyFacts: [
      {
        title: "Instruction",
        statement: "Tells someone what to do; should be clear and in order.",
      },
      {
        title: "Order words",
        statement: "first, next, then, after that, last.",
      },
      {
        title: "Direction words",
        statement: "left, right, straight ahead, turn, stop.",
      },
      {
        title: "Politeness",
        statement: "Add 'please' to be polite: 'Please sit down.'",
      },
    ],
    workedExample: {
      problem: "Put these steps in order for washing hands.",
      diagram: handWashSteps,
      steps: [
        "Wet hands first, then apply soap and rub.",
        "Rinse with clean water, then dry with a towel.",
      ],
      answer: "Wet → soap and rub → rinse → dry",
    },
    commonMistakes: [
      "Giving instructions out of order without saying first or next",
      "Mixing up left and right when giving directions",
      "Starting to do steps before listening to all of them",
    ],
    realLifeLink:
      "You follow instructions at school, at home (like helping cook), and when directions are given to the market or a friend's house.",
    diagrams: [handWashSteps, img(LANG_IMG.meeting, "People listening to instructions")],
  },
  principles: [
    {
      kind: "definition",
      title: "Instruction",
      statement: "An instruction tells someone what to do, usually step by step.",
    },
    {
      kind: "convention",
      title: "Order words",
      statement: "Use first, next, then and last to show the order of steps.",
    },
  ],
  questions: [
    q1(
      "e2a-dir-01",
      "foundation",
      "Which word tells us the FIRST step?",
      mcq(["last", "first", "then", "maybe"], 1),
      "first",
      ["first marks the beginning of steps.", "last marks the end."],
    ),
    q1(
      "e2a-dir-02",
      "foundation",
      "Which sentence is an instruction?",
      mcq(
        ["Where is my pen?", "Please sit down.", "What a day!", "I like mangoes."],
        1,
      ),
      "Please sit down.",
      ["It tells someone what to do.", "The others are a question, an exclamation and a telling sentence."],
    ),
    q1(
      "e2a-dir-03",
      "foundation",
      "Which word means the OPPOSITE of left?",
      mcq(["straight", "right", "back", "up"], 1),
      "right",
      ["left and right are opposites.", "straight is a different direction."],
    ),
    q1(
      "e2a-dir-04",
      "foundation",
      "A teacher says 'Open your books.' This is…",
      mcq(["a question", "an instruction", "a story", "a song"], 1),
      "an instruction",
      ["It tells the class what to do.", "Instructions tell someone what to do."],
    ),
    q1(
      "e2a-dir-05",
      "foundation",
      "Which comes FIRST when washing hands?",
      mcq(["Dry with a towel", "Wet your hands", "Apply soap", "Rinse"], 1),
      "Wet your hands",
      ["You wet hands before using soap.", "The steps go wet → soap → rinse → dry."],
      handWashSteps,
    ),
    q1(
      "e2a-dir-06",
      "foundation",
      "Which word comes AFTER 'first' in a list of steps?",
      mcq(["last", "next", "never", "maybe"], 1),
      "next",
      ["The usual order is first, next, then, last.", "next follows first."],
    ),
    q1(
      "e2a-dir-07",
      "standard",
      "Complete the directions: 'Walk straight to the gate. Turn ___ at the tree.'",
      mcq(["left", "backwards", "sleep", "eat"], 0),
      "left",
      ["left and right are direction words.", "The sentence asks for a direction."],
    ),
    q1(
      "e2a-dir-08",
      "standard",
      "Which is the LAST step in washing hands?",
      mcq(["Wet hands", "Apply soap", "Rinse", "Dry with a towel"], 3),
      "Dry with a towel",
      ["Drying is the final step.", "See the hand-washing steps."],
      handWashSteps,
    ),
    q1(
      "e2a-dir-09",
      "standard",
      "Which instruction is most polite?",
      mcq(
        ["Sit down!", "You must sit.", "Please sit down.", "Sitting now."],
        2,
      ),
      "Please sit down.",
      ["Adding 'please' makes an instruction polite.", "The others sound rude or unclear."],
    ),
    q1(
      "e2a-dir-10",
      "standard",
      "You want to tell someone the school is straight ahead. What do you say?",
      mcq(
        ["Turn left at the tree.", "The school is straight ahead.", "Go back home.", "Stop eating."],
        1,
      ),
      "The school is straight ahead.",
      ["straight ahead is a direction phrase.", "It tells exactly where to go."],
    ),
    q1(
      "e2a-dir-11",
      "foundation",
      "Put the steps in order. What happens AFTER applying soap?",
      mcq(["Wet hands", "Rinse", "Dry", "Sleep"], 1),
      "Rinse",
      ["After soap comes rinsing with water.", "Order: wet, soap, rinse, dry."],
      handWashSteps,
    ),
    q1(
      "e2a-dir-12",
      "standard",
      "Which set of words gives directions in the RIGHT order?",
      mcq(
        [
          "Turn left, walk straight, stop",
          "Eat, sleep, play",
          "Run, jump, swim",
          "Red, blue, green",
        ],
        0,
      ),
      "Turn left, walk straight, stop",
      ["All three are direction/action words in a sensible order.", "The other sets are not directions."],
    ),
    q1(
      "e2a-dir-13",
      "advanced",
      "Why should you listen to ALL the steps before starting an instruction?",
      mcq(
        ["So you can skip steps", "So you do the steps in the right order", "To save time", "It does not matter"],
        1,
      ),
      "So you do the steps in the right order",
      ["Knowing all steps first prevents mistakes and missed steps.", "Steps must happen in order."],
    ),
    q1(
      "e2a-dir-14",
      "advanced",
      "Which instruction is UNCLEAR and should be improved?",
      mcq(
        ["Please line up quietly by the door.", "Do the thing.", "Close your books now.", "Walk to the flag."],
        1,
      ),
      "Do the thing.",
      ["'the thing' is not clear — what thing?", "Good instructions name exactly what to do."],
    ),
    bq({
      key: "e2a-dir-15",
      difficulty: "foundation",
      prompt: "Write an instruction for a classmate using 'please'.",
      answer: text([
        "please sit down",
        "please open your book",
        "please line up",
        "please be quiet",
      ]),
      finalAnswer: "e.g. Please sit down.",
      steps: [
        ["An instruction tells someone what to do.", "Add please to be polite.", "B1"],
        ["Write a clear, polite instruction.", "Any sensible instruction with please.", "A1"],
      ],
      notes: ["Accept any clear instruction beginning with or containing 'please'."],
    }),
    bq({
      key: "e2a-dir-16",
      difficulty: "standard",
      prompt: "Give directions from the gate to the library using left and right.",
      answer: text([
        "turn left then right",
        "go straight turn right",
        "walk straight then turn left",
      ]),
      finalAnswer: "e.g. Walk straight to the tree, then turn left.",
      steps: [
        ["Use direction words: straight, left, right, turn.", "Give steps in a clear order.", "B1"],
        ["Write a complete set of directions.", "Must include at least one direction word and a clear path.", "A1"],
      ],
      notes: ["Accept any sensible directions using left/right/straight."],
    }),
    bq({
      key: "e2a-dir-17",
      difficulty: "standard",
      prompt: "Put these in order with the order words: dry hands, wet hands, apply soap, rinse hands.",
      answer: text([
        "first wet hands next apply soap then rinse hands last dry hands",
        "wet hands apply soap rinse hands dry hands",
      ]),
      finalAnswer:
        "First wet hands, next apply soap, then rinse hands, last dry hands.",
      steps: [
        ["Decide the correct order of the steps.", "wet → soap → rinse → dry.", "B1"],
        ["Add order words first, next, then, last.", "All four steps in order.", "A1"],
      ],
      notes: ["The order of steps must be correct; order words may vary slightly."],
    }),
    bq({
      key: "e2a-dir-18",
      difficulty: "advanced",
      prompt:
        "Write three instructions for making a cup of tea, using first, next and last.",
      answer: text([
        "boil water add tea leaves pour hot water add milk and sugar",
      ]),
      finalAnswer:
        "e.g. First boil water. Next add tea leaves and pour hot water. Last add milk and sugar.",
      steps: [
        ["List the steps for making tea in order.", "water → tea → pour → milk/sugar.", "B1"],
        ["Use order words and write three clear instructions.", "first, next, last with sensible steps.", "A1"],
      ],
      notes: ["Accept any sensible tea-making steps in a logical order."],
    }),
    q1(
      "e2a-dir-19",
      "standard",
      "Which word tells you something comes after another step?",
      mcq(["first", "then", "never", "no"], 1),
      "then",
      ["then shows one step follows another.", "first is the start; last is the end."],
    ),
    q1(
      "e2a-dir-20",
      "foundation",
      "In class, the teacher says 'Line up quietly.' What should you do?",
      mcq(["run and shout", "line up quietly", "sleep", "eat lunch"], 1),
      "line up quietly",
      ["Follow the instruction exactly.", "line up quietly is what was asked."],
    ),
    q1(
      "e2a-dir-21",
      "standard",
      "Which pair of words are opposites AND directions?",
      mcq(["big and small", "fast and slow", "day and night", "left and right"], 3),
      "left and right",
      ["The question asks for directions — left and right are direction opposites.", "The others are opposites but not directions."],
    ),
    q1(
      "e2a-dir-22",
      "foundation",
      "Which word means the same as 'after that'?",
      mcq(["then", "first", "last", "never"], 0),
      "then",
      ["then shows one step follows another.", "It is an order word."],
    ),
    q1(
      "e2a-dir-23",
      "foundation",
      "Which word is a direction word?",
      mcq(["left", "big", "sweet", "sleep"], 0),
      "left",
      ["left tells which way to go.", "The others describe or are actions."],
    ),
    bq({
      key: "e2a-dir-24",
      difficulty: "advanced",
      prompt:
        "You walk from the market, turn left at the shop, then go straight. The bank is on your left. Where is the bank?",
      answer: text(["on your left", "to the left", "on the left side", "left side"]),
      finalAnswer: "On your left",
      steps: [
        ["Follow the directions step by step.", "After turning left and going straight, your left side faces the bank.", "B1"],
        ["State where the bank is.", "On your left.", "A1"],
      ],
    }),
  ],
});

const poemsAndRhymes = makeConcept({
  slug: "poems-and-rhymes",
  title: "Poems and rhymes",
  summary:
    "Read short poems, find rhyming words and hear the rhythm and repetition in poetry.",
  lesson: {
    objectives: [
      "Tell the difference between a poem and a story",
      "Find words that rhyme",
      "Notice rhythm and repeated words in a poem",
    ],
    explanation: [
      "A poem is a piece of writing arranged in lines, often with rhythm and rhyme. A story is usually written in sentences and paragraphs. A poem is meant to be read aloud — it sounds nice when you say it.",
      "Rhyming words end with the same sound: cat/hat, sun/fun, tree/bee, day/say. Poets use rhymes to make poems musical and fun to remember.",
      "Many poems repeat words or sounds to create rhythm — like a beat in a song. Listen for the repeated sounds: 'The rain, the rain, it fell on the plain.' Rhythm is the steady beat of the poem.",
      "To enjoy a poem, read it slowly and listen to how it sounds. You can clap along to the rhythm. Some poems tell a story, some describe feelings, and some teach us something.",
    ],
    keyFacts: [
      {
        title: "Poem",
        statement: "Writing in lines with rhythm and often rhyme; meant to be read aloud.",
      },
      {
        title: "Rhyme",
        statement: "Words that end with the same sound: cat/hat, sun/fun.",
      },
      {
        title: "Rhythm",
        statement: "The steady beat of a poem, like music.",
      },
      {
        title: "Repetition",
        statement: "Repeating words or sounds makes a poem musical.",
      },
    ],
    workedExample: {
      problem: "Which two words in this poem rhyme? 'The sun is up, the birds sing high.'",
      diagram: rhymePoem,
      steps: [
        "Listen for words with the same ending sound.",
        "'high' rhymes with words like sky and fly.",
      ],
      answer: "high rhymes with sky (or fly)",
    },
    commonMistakes: [
      "Thinking a poem must rhyme — some poems do not rhyme",
      "Reading a poem like a story, too fast and flat",
      "Missing rhymes because the words are spelled differently (e.g. 'night' and 'light' rhyme but look different)",
    ],
    realLifeLink:
      "You hear poems and rhymes in songs, in story time, and in counting rhymes like 'One, two, buckle my shoe.'",
    diagrams: [rhymePoem, img(LANG_IMG.storyteller, "A storyteller performing a poem")],
  },
  principles: [
    {
      kind: "definition",
      title: "Rhyme",
      statement: "Rhyming words end with the same sound, like cat and hat.",
    },
    {
      kind: "definition",
      title: "Rhythm",
      statement: "The steady beat or pattern of sound in a poem.",
    },
  ],
  questions: [
    q1(
      "e2a-poem-01",
      "foundation",
      "Which two words rhyme?",
      mcq(["cat and hat", "cat and dog", "sun and moon", "tree and grass"], 0),
      "cat and hat",
      ["cat and hat end with the same sound /at/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-02",
      "foundation",
      "Which two words rhyme?",
      mcq(["sun and fun", "sun and moon", "day and night", "book and pen"], 0),
      "sun and fun",
      ["sun and fun end with /un/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-03",
      "foundation",
      "What is a poem?",
      mcq(
        ["a long story", "writing in lines with rhythm and often rhyme", "a list of names", "a math problem"],
        1,
      ),
      "writing in lines with rhythm and often rhyme",
      ["Poems use lines, rhythm and often rhyme.", "They are meant to be read aloud."],
      rhymePoem,
    ),
    q1(
      "e2a-poem-04",
      "foundation",
      "Which word rhymes with 'day'?",
      mcq(["night", "say", "dark", "moon"], 1),
      "say",
      ["day and say end with /ay/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-05",
      "standard",
      "Which pair do NOT rhyme?",
      mcq(["tree and bee", "cat and hat", "dog and log", "sun and day"], 3),
      "sun and day",
      ["sun ends /un/, day ends /ay/ — different sounds.", "The other pairs rhyme."],
    ),
    q1(
      "e2a-poem-06",
      "standard",
      "What is the rhythm of a poem like?",
      mcq(["a beat in music", "a silent gap", "a math answer", "a drawing"], 0),
      "a beat in music",
      ["Rhythm is the steady beat of a poem.", "It is like music."],
    ),
    q1(
      "e2a-poem-07",
      "foundation",
      "In the poem 'Our Morning', which words tell us WHEN the events happen?",
      mcq(
        ["morning, up, high", "the, and, in", "school, hand, land", "birds, books, learn"],
        0,
      ),
      "morning, up, high",
      ["These words tell about time and place in the poem.", "The title also says 'Morning'."],
      rhymePoem,
    ),
    q1(
      "e2a-poem-08",
      "standard",
      "What does repetition mean in a poem?",
      mcq(
        ["saying the same word or sound again", "writing very fast", "using big words", "drawing pictures"],
        0,
      ),
      "saying the same word or sound again",
      ["Repetition repeats words or sounds for rhythm.", "It makes the poem musical."],
    ),
    q1(
      "e2a-poem-09",
      "standard",
      "Which word rhymes with 'light'?",
      mcq(["night", "dark", "sun", "brightly"], 0),
      "night",
      ["light and night end with /ight/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-10",
      "advanced",
      "Why do poets use rhyming words?",
      mcq(
        ["to make the poem harder", "to make it musical and fun to remember", "to use fewer words", "to hide the meaning"],
        1,
      ),
      "to make it musical and fun to remember",
      ["Rhymes give poems rhythm and make them memorable.", "Poems are meant to be heard."],
    ),
    q1(
      "e2a-poem-11",
      "advanced",
      "Which is NOT a feature of a poem?",
      mcq(
        ["lines of writing", "rhythm", "rhyme (sometimes)", "long paragraphs of plain facts"],
        3,
      ),
      "long paragraphs of plain facts",
      ["Poems use lines, not long paragraphs.", "Plain fact paragraphs describe stories or reports."],
    ),
    q1(
      "e2a-poem-12",
      "advanced",
      "A poem says 'The rain fell, the river grew, the boats set sail, the morning flew.' Which words rhyme?",
      mcq(
        ["rain and river", "grew and flew", "fell and set", "sail and morning"],
        1,
      ),
      "grew and flew",
      ["grew and flew end with /oo/.", "They rhyme."],
    ),
    bq({
      key: "e2a-poem-13",
      difficulty: "foundation",
      prompt: "Write two words that rhyme with 'cat'.",
      answer: text(["hat", "bat", "mat", "sat", "rat"]),
      finalAnswer: "e.g. hat and bat",
      steps: [
        ["Think of words ending with the /at/ sound.", "cat rhymes with hat, bat, mat.", "B1"],
        ["Write any two rhyming words.", "Both must rhyme with cat.", "A1"],
      ],
      notes: ["Accept any two words rhyming with cat."],
    }),
    bq({
      key: "e2a-poem-14",
      difficulty: "standard",
      prompt: "Name two differences between a poem and a story.",
      answer: text([
        "poem has lines and rhyme story has paragraphs",
        "poem is read aloud with rhythm story is read silently",
      ]),
      finalAnswer:
        "A poem is in lines with rhythm/rhyme and read aloud; a story uses paragraphs and sentences.",
      steps: [
        ["Compare how each looks on the page.", "Poem = lines; story = paragraphs and sentences.", "B1"],
        ["Compare how each sounds.", "Poem has rhythm/rhyme; story is plainer.", "A1"],
      ],
      notes: ["Accept any two clear differences."],
    }),
    bq({
      key: "e2a-poem-15",
      difficulty: "standard",
      prompt: "Find the rhyming words in this line: 'I see the moon, so bright and soon.'",
      answer: text(["moon soon", "moon and soon"]),
      finalAnswer: "moon and soon",
      steps: [
        ["Listen for words ending with the same sound.", "moon and soon end with /oon/.", "B1"],
        ["Name the rhyming pair.", "moon, soon.", "A1"],
      ],
    }),
    bq({
      key: "e2a-poem-16",
      difficulty: "advanced",
      prompt: "Write a two-line poem about rain that uses a rhyme.",
      answer: text([
        "the rain falls down the town",
        "rain falls soft on the ground",
        "rain rain falls on the plain",
      ]),
      finalAnswer: "e.g. 'The rain falls on the plain, / And fills each field again.'",
      steps: [
        ["Choose two lines about rain that end with rhyming words.", "plain/again, down/town, rain/main.", "B1"],
        ["Write the two-line poem with a clear rhyme.", "Both lines must be about rain and rhyme.", "A1"],
      ],
      notes: ["Accept any two-line poem about rain with a correct rhyme."],
    }),
    q1(
      "e2a-poem-17",
      "foundation",
      "Which word rhymes with 'bee'?",
      mcq(["tree", "ant", "leaf", "dog"], 0),
      "tree",
      ["bee and tree end with /ee/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-18",
      "standard",
      "How should you read a poem aloud?",
      mcq(
        ["very fast and flat", "slowly, listening to the rhythm and rhyme", "in a whisper only", "without looking at the words"],
        1,
      ),
      "slowly, listening to the rhythm and rhyme",
      ["Poems sound best when read aloud with feeling.", "Listen for rhythm and rhyme."],
    ),
    q1(
      "e2a-poem-19",
      "foundation",
      "Which two words rhyme?",
      mcq(["play and day", "play and night", "sun and moon", "book and cup"], 0),
      "play and day",
      ["play and day end with /ay/.", "They rhyme."],
    ),
    q1(
      "e2a-poem-20",
      "foundation",
      "What do we call words that end with the same sound?",
      mcq(["rhyming words", "action words", "naming words", "joining words"], 0),
      "rhyming words",
      ["Words ending with the same sound rhyme.", "cat/hat is an example."],
    ),
    q1(
      "e2a-poem-21",
      "standard",
      "In the poem 'Our Morning', what do the birds do?",
      mcq(["sing high", "run to school", "learn together", "fall like rain"], 0),
      "sing high",
      ["The poem says 'the birds sing high'.", "Read the first line of the poem."],
      rhymePoem,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                        */
/* ------------------------------------------------------------------ */

/** KICD Grade 2 English expansion: phonics, describing words, instructions and poems. */
export const english2ExpandA: StrandSeed = {
  slug: "sounds-words-and-meaning",
  title: "Sounds, Words and Meaning",
  subStrands: [
    {
      slug: "phonics-and-word-patterns",
      title: "Phonics and Word Patterns",
      description:
        "Master letter blends and digraphs, count syllables and use the silent e rule for long vowels.",
      concepts: [letterBlendsDigraphs, syllablesLongVowels],
    },
    {
      slug: "describing-instructions-and-poems",
      title: "Describing, Instructions and Poems",
      description:
        "Use describing words, give and follow instructions and directions, and enjoy poems and rhymes.",
      concepts: [describingWords, instructionsDirections, poemsAndRhymes],
    },
  ],
};
