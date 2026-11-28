import type { StrandSeed } from "../../types.ts";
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

/* KICD Grade 5 English, strand: Vocabulary (expansion).
 * Sub-strands: word meanings (synonyms, antonyms, homophones);
 * word building (prefixes, suffixes). Question keys are prefixed
 * "e5a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared passages and diagrams                                       */
/* ------------------------------------------------------------------ */

const marketPassage = passage(
  "prose",
  [
    "On Sunday morning Wanjiru went to the market with her mother. The market was crowded and noisy. Her mother bought tomatoes, onions and a small fish.",
    "After shopping, they sat under a tree and shared a cold drink. Wanjiru felt happy because she had helped her mother carry the heavy basket home.",
  ],
  { title: "A day at the market" },
);

const pairTable = table(
  ["Word", "Synonym", "Antonym"],
  [
    ["happy", "glad", "sad"],
    ["big", "large", "small"],
    ["begin", "start", "end"],
    ["fast", "quick", "slow"],
  ],
  "Words that mean the same and opposite",
);

const homophoneTable = table(
  ["Word", "Meaning", "Example"],
  [
    ["their", "belonging to them", "their books"],
    ["there", "a place", "over there"],
    ["they're", "they are", "they're late"],
    [
      "to / too / two",
      "direction / also / number",
      "to school / too big / two pens",
    ],
    ["our / hour", "belonging to us / sixty minutes", "our home / one hour"],
    ["hear / here", "listen / this place", "hear a song / come here"],
    ["see / sea", "look / ocean", "see a bird / the sea"],
    [
      "weather / whether",
      "sky conditions / if",
      "hot weather / whether it rains",
    ],
    [
      "write / right",
      "to write / correct",
      "write a letter / the right answer",
    ],
    ["wear / where", "to have on / place", "wear a hat / where is it?"],
    ["no / know", "not / to understand", "no sugar / I know"],
    ["son / sun", "a boy / the star", "her son / the sun"],
    ["blue / blew", "colour / past of blow", "a blue sky / wind blew"],
  ],
  "Homophones and how to tell them apart",
);

const prefixTable = table(
  ["Prefix", "Meaning", "New word"],
  [
    ["un-", "not", "unhappy"],
    ["re-", "again", "rewrite"],
    ["dis-", "not or opposite", "dislike"],
    ["mis-", "wrongly", "misspell"],
    ["non-", "not", "nonstop"],
    ["pre-", "before", "preview"],
    ["im-/in-", "not", "impossible"],
  ],
  "Common prefixes",
);

const suffixTable = table(
  ["Suffix", "Meaning", "New word"],
  [
    ["-ful", "full of", "careful"],
    ["-less", "without", "hopeless"],
    ["-ly", "in a way", "slowly"],
    ["-ness", "state of being", "kindness"],
    ["-ment", "act or result", "agreement"],
    ["-able", "able to be", "washable"],
    ["-er", "one who does", "teacher"],
  ],
  "Common suffixes",
);

/* ------------------------------------------------------------------ */
/* 1. Synonyms and antonyms                                           */
/* ------------------------------------------------------------------ */

const synonymsAntonyms = makeConcept({
  slug: "synonyms-antonyms",
  title: "Synonyms and antonyms",
  summary:
    "Find words that mean the same, synonyms, and words that mean the opposite, antonyms.",
  lesson: {
    objectives: [
      "Tell the difference between a synonym and an antonym",
      "Choose a good synonym or antonym for a word",
      "Use synonyms to make writing more interesting",
    ],
    explanation: [
      "A synonym is a word that means almost the same as another word. 'Happy' and 'glad' are synonyms, and so are 'big' and 'large'. Synonyms let us say the same thing in different words so our writing does not repeat the same word again and again.",
      "An antonym is a word that means the opposite of another word. 'Big' and 'small' are antonyms, and so are 'hot' and 'cold', 'begin' and 'end'. Antonyms help us describe differences and contrasts.",
      "To find a synonym, ask: 'What other word could I use here without changing the meaning much?' To find an antonym, ask: 'What word means the opposite?' For example, a synonym of 'fast' is 'quick', and an antonym of 'fast' is 'slow'.",
      "Synonyms and antonyms are not always perfect. 'Old' and 'new' are antonyms, but 'old' can also mean 'former'. Always check that the word fits the sentence. A good reader and writer knows many words and chooses the best one.",
    ],
    keyFacts: [
      {
        title: "Synonym",
        statement: "A word that means almost the same: big/large, happy/glad.",
      },
      {
        title: "Antonym",
        statement: "A word that means the opposite: big/small, hot/cold.",
      },
      {
        title: "Test",
        statement:
          "Swap the word in. If the meaning stays, it is a synonym; if it flips, it is an antonym.",
      },
      {
        title: "Use",
        statement: "Synonyms make writing varied; antonyms show contrast.",
      },
    ],
    workedExample: {
      problem: "Give a synonym and an antonym for 'brave'.",
      diagram: pairTable,
      steps: [
        "A synonym of 'brave' is a word that means almost the same: 'courageous' or 'bold'.",
        "An antonym of 'brave' is the opposite: 'cowardly' or 'afraid'.",
      ],
      answer: "Synonym: courageous. Antonym: cowardly.",
    },
    commonMistakes: [
      "Choosing a word that sounds similar but means something different",
      "Mixing up synonyms and antonyms",
      "Forgetting that some words have more than one meaning",
    ],
    realLifeLink:
      "When you write a story and do not want to repeat 'happy' five times, synonyms like 'glad' and 'joyful' help. Antonyms like 'sad' help you show how a character's feelings change.",
    diagrams: [
      marketPassage,
      pairTable,
      img(LANG_IMG.readingTree, "A child reading a storybook under a tree"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Synonym",
      statement: "A word that means almost the same as another word.",
    },
    {
      kind: "definition",
      title: "Antonym",
      statement: "A word that means the opposite of another word.",
    },
  ],
  questions: [
    q1(
      "e5a-syn-01",
      "foundation",
      "What is a synonym?",
      mcq(
        [
          "A word that sounds the same",
          "A word with almost the same meaning",
          "A word with the opposite meaning",
          "A very long word",
        ],
        1,
      ),
      "A word with almost the same meaning",
      ["Synonyms mean almost the same: big/large, happy/glad."],
    ),
    q1(
      "e5a-syn-02",
      "foundation",
      "What is an antonym?",
      mcq(
        [
          "A word that means the same",
          "A word that rhymes",
          "A word that means the opposite",
          "A word that is spelled differently",
        ],
        2,
      ),
      "A word that means the opposite",
      ["Antonyms are opposites: hot/cold, up/down."],
    ),
    q1(
      "e5a-syn-03",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["Glad means almost the same as happy."],
    ),
    q1(
      "e5a-syn-04",
      "foundation",
      "Which word is an antonym of 'big'?",
      mcq(["large", "huge", "small", "wide"], 2),
      "small",
      ["Small is the opposite of big."],
    ),
    q1(
      "e5a-syn-05",
      "foundation",
      "Which word is a synonym of 'begin'?",
      mcq(["end", "finish", "start", "stop"], 2),
      "start",
      ["Start and begin mean almost the same."],
    ),
    q1(
      "e5a-syn-06",
      "foundation",
      "Which word is an antonym of 'hot'?",
      mcq(["warm", "cold", "boiling", "sunny"], 1),
      "cold",
      ["Cold is the opposite of hot."],
    ),
    q1(
      "e5a-syn-07",
      "foundation",
      "Which pair of words are SYNONYMS?",
      mcq(["fast / slow", "happy / glad", "big / tiny", "open / shut"], 1),
      "happy / glad",
      ["Happy and glad mean almost the same."],
    ),
    q1(
      "e5a-syn-08",
      "foundation",
      "Which pair of words are ANTONYMS?",
      mcq(["quick / fast", "sad / unhappy", "up / down", "speak / talk"], 2),
      "up / down",
      ["Up and down are opposites."],
    ),
    q1(
      "e5a-syn-09",
      "foundation",
      "Which word is a synonym of 'fast'?",
      mcq(["quick", "slow", "late", "heavy"], 0),
      "quick",
      ["Quick means almost the same as fast."],
    ),
    q1(
      "e5a-syn-10",
      "foundation",
      "Which word is an antonym of 'open'?",
      mcq(["shut", "wide", "free", "ready"], 0),
      "shut",
      ["Shut is the opposite of open."],
    ),
    q1(
      "e5a-syn-11",
      "foundation",
      "Which word is a synonym of 'sad'?",
      mcq(["unhappy", "cheerful", "proud", "calm"], 0),
      "unhappy",
      ["Unhappy means almost the same as sad."],
    ),
    q1(
      "e5a-syn-12",
      "foundation",
      "Which word is an antonym of 'dark'?",
      mcq(["dim", "gloomy", "light", "shadowy"], 2),
      "light",
      ["Light is the opposite of dark."],
    ),
    q1(
      "e5a-syn-13",
      "standard",
      "Which word is a synonym of 'angry'?",
      mcq(["calm", "mad", "gentle", "patient"], 1),
      "mad",
      ["Mad means almost the same as angry in this sense."],
    ),
    q1(
      "e5a-syn-14",
      "standard",
      "Which word is an antonym of 'easy'?",
      mcq(["simple", "difficult", "light", "soft"], 1),
      "difficult",
      ["Difficult is the opposite of easy."],
    ),
    q1(
      "e5a-syn-15",
      "standard",
      "Which word is a synonym of 'buy'?",
      mcq(["sell", "purchase", "borrow", "steal"], 1),
      "purchase",
      ["Purchase is a more formal word meaning the same as buy."],
    ),
    q1(
      "e5a-syn-16",
      "standard",
      "Which word is an antonym of 'strong'?",
      mcq(["powerful", "weak", "firm", "sturdy"], 1),
      "weak",
      ["Weak is the opposite of strong."],
    ),
    q1(
      "e5a-syn-17",
      "standard",
      "Which word is a synonym of 'talk'?",
      mcq(["speak", "listen", "shout", "whisper"], 0),
      "speak",
      ["Speak and talk mean almost the same."],
    ),
    q1(
      "e5a-syn-18",
      "standard",
      "Which word is an antonym of 'loud'?",
      mcq(["noisy", "quiet", "deafening", "booming"], 1),
      "quiet",
      ["Quiet is the opposite of loud."],
    ),
    q1(
      "e5a-syn-19",
      "standard",
      "In 'The girl was joyful', which word is a SYNONYM of 'joyful'?",
      mcq(["sad", "happy", "tired", "cross"], 1),
      "happy",
      ["Joyful and happy mean almost the same."],
    ),
    q1(
      "e5a-syn-20",
      "standard",
      "Which word is a synonym of 'end'?",
      mcq(["begin", "finish", "start", "continue"], 1),
      "finish",
      ["Finish and end mean almost the same."],
    ),
    q1(
      "e5a-syn-21",
      "standard",
      "Read the passage. Which word is a SYNONYM of 'happy'?",
      mcq(["crowded", "glad", "noisy", "heavy"], 1),
      "glad",
      ["The passage says 'Wanjiru felt happy'; glad means almost the same."],
      marketPassage,
    ),
    q1(
      "e5a-syn-22",
      "standard",
      "Which pair shows a word and its ANTONYM used correctly?",
      mcq(["hot / cold", "big / large", "fast / quick", "sad / unhappy"], 0),
      "hot / cold",
      ["Hot and cold are opposites; the others are synonyms."],
    ),
    q1(
      "e5a-syn-23",
      "standard",
      "Which word is NOT a synonym of 'happy'?",
      mcq(["glad", "joyful", "miserable", "pleased"], 2),
      "miserable",
      ["Miserable means very unhappy — it is closer to an antonym of happy."],
    ),
    q1(
      "e5a-syn-24",
      "standard",
      "Which word is a synonym of 'clever'?",
      mcq(["dull", "smart", "lazy", "silly"], 1),
      "smart",
      ["Smart and clever mean almost the same."],
    ),
    bq({
      key: "e5a-syn-25",
      difficulty: "advanced",
      prompt: "Give one synonym and one antonym for the word 'brave'.",
      answer: text([
        "courageous, cowardly",
        "courageous, afraid",
        "bold, cowardly",
        "bold, afraid",
        "fearless, cowardly",
        "fearless, afraid",
        "courageous timid",
        "bold timid",
        "fearless timid",
      ]),
      finalAnswer:
        "Synonym: courageous (or bold/fearless); Antonym: cowardly (or afraid/timid)",
      steps: [
        [
          "Synonyms mean almost the same as brave: courageous, bold, fearless.",
          "Identify a word meaning almost the same.",
          "B1",
        ],
        [
          "Antonyms mean the opposite: cowardly, afraid, timid.",
          "Identify a word meaning the opposite.",
          "A1",
        ],
      ],
      notes: ["Accept any reasonable synonym and antonym for brave."],
    }),
    q1(
      "e5a-syn-26",
      "advanced",
      "Which is the BEST synonym for 'enormous' in this sentence: 'The enormous elephant stood near the road'?",
      mcq(["tiny", "huge", "quick", "lazy"], 1),
      "huge",
      ["Enormous means very big; huge is the closest synonym."],
    ),
    q1(
      "e5a-syn-27",
      "advanced",
      "Which word is an antonym of 'generous'?",
      mcq(["kind", "giving", "stingy", "charitable"], 2),
      "stingy",
      ["Stingy means unwilling to give — the opposite of generous."],
    ),
    q1(
      "e5a-syn-28",
      "advanced",
      "Which statement correctly explains how a synonym is different from an antonym?",
      mcq(
        [
          "A synonym means the same and an antonym also means the same",
          "A synonym means almost the same, while an antonym means the opposite",
          "A synonym is always longer than an antonym",
          "A synonym and an antonym can be used in any sentence",
        ],
        1,
      ),
      "A synonym means almost the same, while an antonym means the opposite",
      ["Synonyms match in meaning; antonyms oppose."],
    ),
    q1(
      "e5a-syn-29",
      "advanced",
      "Which pair of words are ANTONYMS?",
      mcq(
        ["rapid / swift", "begin / end", "scarce / rare", "vacant / empty"],
        1,
      ),
      "begin / end",
      ["Begin and end are opposites; the other pairs are synonyms."],
    ),
    q1(
      "e5a-syn-30",
      "advanced",
      "Which word is a synonym of 'commence' (a formal word for begin)?",
      mcq(["finish", "start", "delay", "cancel"], 1),
      "start",
      ["Commence is a formal word meaning begin; start is its common synonym."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Homophones                                                      */
/* ------------------------------------------------------------------ */

const homophones = makeConcept({
  slug: "homophones",
  title: "Homophones",
  summary:
    "Tell apart words that sound the same but have different meanings and spellings, like their/there/they're.",
  lesson: {
    objectives: [
      "Define a homophone",
      "Choose the correct homophone in a sentence",
      "Use spelling and meaning clues to pick the right word",
    ],
    explanation: [
      "A homophone is a word that sounds the same as another word but has a different meaning and a different spelling. 'Their', 'there' and 'they're' all sound the same when we say them, but each has its own job.",
      "Homophones are tricky because our ears cannot help us — we must use meaning and spelling. 'Their' shows belonging ('their books'). 'There' points to a place ('over there'). 'They're' is short for 'they are' ('they're late').",
      "More common homophones: 'to' (direction), 'too' (also or more than enough) and 'two' (the number). 'Our' belongs to us; 'hour' is sixty minutes. 'Hear' means listen with the ears; 'here' means this place. 'See' means look with the eyes; 'sea' is the ocean. 'Weather' is the state of the sky; 'whether' means if.",
      "A good trick is to test the sentence. If you can say 'they are' in the gap, use 'they're'. If the word means a place, use 'there'. If it shows ownership, use 'their'. Always read the sentence back to check it makes sense.",
    ],
    keyFacts: [
      {
        title: "Homophone",
        statement:
          "Words that sound the same but differ in meaning and spelling.",
      },
      {
        title: "their / there / they're",
        statement: "belonging / place / they are.",
      },
      {
        title: "to / too / two",
        statement: "direction / also / the number 2.",
      },
      { title: "our / hour", statement: "belonging to us / sixty minutes." },
      { title: "hear / here", statement: "listen / this place." },
      { title: "see / sea", statement: "look / ocean." },
      { title: "weather / whether", statement: "sky conditions / if." },
      { title: "write / right", statement: "to write / correct." },
      { title: "wear / where", statement: "to have on / place." },
      { title: "no / know", statement: "not / to understand." },
      { title: "son / sun", statement: "a boy / the star." },
      { title: "blue / blew", statement: "colour / past of blow." },
    ],
    workedExample: {
      problem:
        "Choose the correct word: 'The children left ___ bags under the tree.'",
      diagram: homophoneTable,
      steps: [
        "The bags belong to the children, so we need the word that shows belonging.",
        "'Their' shows belonging to them, so the sentence is 'The children left their bags under the tree.'",
      ],
      answer: "their",
    },
    commonMistakes: [
      "Using 'there' when the sentence needs 'their' or 'they're'",
      "Writing 'to' when the sentence means 'also' (too) or the number (two)",
      "Spelling homophones wrong because they sound alike",
    ],
    realLifeLink:
      "Homophones appear in signs, messages and exams. Mixing up 'their' and 'there' is one of the most common spelling mistakes in English.",
    diagrams: [homophoneTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Homophone",
      statement:
        "A homophone sounds the same as another word but has a different meaning and spelling.",
    },
  ],
  questions: [
    q1(
      "e5a-hom-01",
      "foundation",
      "What is a homophone?",
      mcq(
        [
          "A word that means the opposite",
          "A word that sounds the same as another but means something different",
          "A very long word",
          "A word with two syllables",
        ],
        1,
      ),
      "A word that sounds the same as another but means something different",
      ["Homophones sound alike but differ in meaning and spelling."],
    ),
    q1(
      "e5a-hom-02",
      "foundation",
      "Which set are all homophones?",
      mcq(
        ["cat / dog", "their / there / they're", "run / walk", "red / blue"],
        1,
      ),
      "their / there / they're",
      ["All three sound the same but mean different things."],
    ),
    q1(
      "e5a-hom-03",
      "foundation",
      "Choose the correct word: 'The boys forgot ___ homework.'",
      mcq(["there", "their", "they're", "theirs"], 1),
      "their",
      ["The homework belongs to the boys — use 'their'."],
    ),
    q1(
      "e5a-hom-04",
      "foundation",
      "Choose the correct word: 'Put the book over ___.'",
      mcq(["their", "there", "they're", "theirs"], 1),
      "there",
      ["A place is meant, so use 'there'."],
    ),
    q1(
      "e5a-hom-05",
      "foundation",
      "Choose the correct word: '___ going to the farm on Saturday.'",
      mcq(["Their", "There", "They're", "Theirs"], 2),
      "They're",
      ["The sentence means 'they are going' — use 'they're'."],
    ),
    q1(
      "e5a-hom-06",
      "foundation",
      "Choose the correct word: 'I have ___ pencils in my bag.'",
      mcq(["to", "too", "two", "tow"], 2),
      "two",
      ["A number is needed — 'two' means 2."],
    ),
    q1(
      "e5a-hom-07",
      "foundation",
      "Choose the correct word: 'The soup is ___ hot to drink.'",
      mcq(["to", "too", "two", "tow"], 1),
      "too",
      ["'Too' means more than enough — the soup is more than hot enough."],
    ),
    q1(
      "e5a-hom-08",
      "foundation",
      "Choose the correct word: 'We walk ___ school every day.'",
      mcq(["to", "too", "two", "tow"], 0),
      "to",
      ["'To' shows direction — we walk to school."],
    ),
    q1(
      "e5a-hom-09",
      "foundation",
      "Choose the correct word: '___ house is near the river.'",
      mcq(["Are", "Hour", "Our", "Hour's"], 2),
      "Our",
      ["The house belongs to us — use 'our'."],
    ),
    q1(
      "e5a-hom-10",
      "foundation",
      "Choose the correct word: 'The film lasted one ___.'",
      mcq(["our", "hour", "are", "hear"], 1),
      "hour",
      ["An hour is sixty minutes — use 'hour'."],
    ),
    q1(
      "e5a-hom-11",
      "foundation",
      "Choose the correct word: 'I can ___ the birds singing.'",
      mcq(["here", "hear", "hare", "hair"], 1),
      "hear",
      ["Hearing is done with the ears — use 'hear'."],
    ),
    q1(
      "e5a-hom-12",
      "foundation",
      "Choose the correct word: 'Come and sit ___, please.'",
      mcq(["hear", "here", "hair", "hare"], 1),
      "here",
      ["This place is meant — use 'here'."],
    ),
    q1(
      "e5a-hom-13",
      "standard",
      "Choose the correct word: 'We went to ___ beach last weekend.'",
      mcq(["see", "sea", "sew", "saw"], 1),
      "sea",
      ["The beach is by the sea — the ocean."],
    ),
    q1(
      "e5a-hom-14",
      "standard",
      "Choose the correct word: '___ weather is sunny today.'",
      mcq(["Weather", "Whether", "Wether", "Weathar"], 0),
      "Weather",
      ["The state of the sky is 'weather'."],
    ),
    q1(
      "e5a-hom-15",
      "standard",
      "Choose the correct word: 'I do not know ___ it will rain.'",
      mcq(["weather", "whether", "wether", "weathers"], 1),
      "whether",
      ["'Whether' means if — 'whether it will rain'."],
    ),
    q1(
      "e5a-hom-16",
      "standard",
      "Choose the correct word: 'Please ___ your name at the top.'",
      mcq(["right", "write", "rite", "wright"], 1),
      "write",
      ["Putting words on paper is 'write'."],
    ),
    q1(
      "e5a-hom-17",
      "standard",
      "Choose the correct word: 'That is the ___ answer.'",
      mcq(["write", "right", "rite", "wright"], 1),
      "right",
      ["'Right' means correct."],
    ),
    q1(
      "e5a-hom-18",
      "standard",
      "Choose the correct word: '___ do you live?'",
      mcq(["Were", "Where", "Wear", "Ware"], 1),
      "Where",
      ["The question asks about a place — 'where'."],
    ),
    q1(
      "e5a-hom-19",
      "standard",
      "Choose the correct word: 'She will ___ a red dress to the party.'",
      mcq(["where", "wear", "were", "we're"], 1),
      "wear",
      ["Having clothes on is 'wear'."],
    ),
    q1(
      "e5a-hom-20",
      "standard",
      "Choose the correct word: 'I have ___ idea what you mean.'",
      mcq(["no", "know", "knew", "now"], 0),
      "no",
      ["'No' means not — 'no idea'."],
    ),
    q1(
      "e5a-hom-21",
      "standard",
      "Choose the correct word: 'Do you ___ the answer to question five?'",
      mcq(["no", "know", "now", "knew"], 1),
      "know",
      ["Understanding something is 'know'."],
    ),
    q1(
      "e5a-hom-22",
      "standard",
      "Choose the correct word: 'Her ___ is called Brian.'",
      mcq(["sun", "son", "soon", "some"], 1),
      "son",
      ["A boy child is a 'son'."],
    ),
    q1(
      "e5a-hom-23",
      "standard",
      "Choose the correct word: 'The wind ___ strongly last night.'",
      mcq(["blue", "blew", "blow", "blown"], 1),
      "blew",
      ["Past tense of 'blow' is 'blew'."],
    ),
    q1(
      "e5a-hom-24",
      "standard",
      "Which sentence uses 'their' correctly?",
      mcq(
        [
          "Their going to school.",
          "Put the bag over their.",
          "The girls forgot their books.",
          "Theirs went to the shop.",
        ],
        2,
      ),
      "The girls forgot their books.",
      ["'Their' shows the books belong to the girls."],
    ),
    bq({
      key: "e5a-hom-25",
      difficulty: "advanced",
      prompt:
        "Complete the sentence with the correct words: '___ going to visit ___ grandmother on Sunday.' Use they are / their / there.",
      answer: text(["they're", "their"]),
      finalAnswer: "They're going to visit their grandmother on Sunday.",
      steps: [
        [
          "'They're' means 'they are', so it can begin the sentence.",
          "Test: they are going — correct.",
          "B1",
        ],
        [
          "'Their' shows the grandmother belongs to them.",
          "Check meaning and spelling for each gap.",
          "A1",
        ],
      ],
      notes: ["Accept 'They're going to visit their grandmother on Sunday.'"],
    }),
    q1(
      "e5a-hom-26",
      "advanced",
      "Which sentence is written CORRECTLY?",
      mcq(
        [
          "Their happy because the weather is good.",
          "They're happy because the weather is good.",
          "There happy because the weather is good.",
          "Theirs happy because the weather is good.",
        ],
        1,
      ),
      "They're happy because the weather is good.",
      ["'They're' = 'they are'; 'weather' is the state of the sky."],
    ),
    q1(
      "e5a-hom-27",
      "advanced",
      "Choose the correct pair of words: '___ are my keys? I left them over ___ near the door.'",
      mcq(
        ["Where / there", "Were / their", "Where / their", "Wear / there"],
        0,
      ),
      "Where / there",
      [
        "The first gap asks about a place ('where'); the second points to a place ('there').",
      ],
    ),
    q1(
      "e5a-hom-28",
      "advanced",
      "Which pair are homophones?",
      mcq(["happy / glad", "there / their", "big / small", "run / ran"], 1),
      "there / their",
      ["There and their sound the same but differ in meaning."],
    ),
    q1(
      "e5a-hom-29",
      "advanced",
      "Choose the correct word: '___ too tired to walk, so we took a bus.'",
      mcq(["Were", "We're", "Where", "Wear"], 1),
      "We're",
      ["'We're' = 'we are' — 'we are too tired'."],
    ),
    q1(
      "e5a-hom-30",
      "advanced",
      "Choose the correct word: 'The teacher asked ___ to hand in ___ books.'",
      mcq(["us / our", "we / are", "our / us", "are / hour"], 0),
      "us / our",
      [
        "'Us' is the object form after 'asked'; 'our' shows the books belong to us.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Prefixes                                                        */
/* ------------------------------------------------------------------ */

const prefixes = makeConcept({
  slug: "prefixes",
  title: "Prefixes",
  summary:
    "Add un-, re-, dis-, mis- and other prefixes to the start of words to change their meaning.",
  lesson: {
    objectives: [
      "Say what a prefix is",
      "Know the meanings of common prefixes",
      "Use prefixes to build and understand new words",
    ],
    explanation: [
      "A prefix is a group of letters added to the BEGINNING of a word to change its meaning. The word 'happy' becomes 'unhappy' when we add 'un-'. The new word still contains 'happy', but its meaning has changed.",
      "Common prefixes and their meanings: 'un-' means not (unhappy, unable); 're-' means again (rewrite, reread); 'dis-' means not or the opposite (dislike, disagree); 'mis-' means wrongly or badly (misspell, misunderstand); 'non-' means not (nonstop, nonsense); 'pre-' means before (preview, prefix itself); 'im-' and 'in-' also mean not (impossible, incorrect).",
      "Prefixes help us understand words we have never seen before. If you know 'agree' and you see 'disagree', you can guess it means not agree. If you know 'spell' and see 'misspell', you know it means to spell wrongly.",
      "When you add a prefix, the base word usually stays the same: 'kind' + 'un-' = 'unkind', 'do' + 're-' = 'redo'. Watch out for spelling changes in a few words, like 'appear' becoming 'disappear'.",
    ],
    keyFacts: [
      {
        title: "Prefix",
        statement:
          "Letters added to the beginning of a word to change its meaning.",
      },
      { title: "un-", statement: "Means not: unhappy, unable, unfair." },
      { title: "re-", statement: "Means again: rewrite, reread, rebuild." },
      {
        title: "dis-",
        statement: "Means not or opposite: dislike, disagree, disappear.",
      },
      {
        title: "mis-",
        statement:
          "Means wrongly or badly: misspell, misunderstand, misbehave.",
      },
      {
        title: "non- / pre- / im-",
        statement: "not / before / not: nonstop, preview, impossible.",
      },
    ],
    workedExample: {
      problem: "What does 'rewrite' mean?",
      diagram: prefixTable,
      steps: [
        "Break the word: 're-' + 'write'.",
        "'Re-' means again, and 'write' means to write, so 'rewrite' means to write again.",
      ],
      answer: "to write again",
    },
    commonMistakes: [
      "Thinking a prefix goes at the end of a word (that is a suffix)",
      "Using 'un-' with words that already start with 'un-' or use a different prefix",
      "Changing the base word when adding a prefix",
    ],
    realLifeLink:
      "Prefixes appear in instructions and signs: 're-enter', 'non-smoking', 'preview'. Understanding them helps you read new words quickly.",
    diagrams: [
      prefixTable,
      img(LANG_IMG.library, "A child reading books in a library"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Prefix",
      statement:
        "A prefix is added to the beginning of a word and changes its meaning.",
    },
  ],
  questions: [
    q1(
      "e5a-pre-01",
      "foundation",
      "What is a prefix?",
      mcq(
        [
          "Letters added to the end of a word",
          "Letters added to the beginning of a word to change its meaning",
          "A type of punctuation",
          "A long sentence",
        ],
        1,
      ),
      "Letters added to the beginning of a word to change its meaning",
      ["A prefix sits at the start: un + happy = unhappy."],
    ),
    q1(
      "e5a-pre-02",
      "foundation",
      "What does the prefix 'un-' mean?",
      mcq(["again", "before", "not", "wrongly"], 2),
      "not",
      ["un- means not: unhappy = not happy."],
    ),
    q1(
      "e5a-pre-03",
      "foundation",
      "What does the prefix 're-' mean?",
      mcq(["not", "again", "before", "without"], 1),
      "again",
      ["re- means again: rewrite = write again."],
    ),
    q1(
      "e5a-pre-04",
      "foundation",
      "What does 'unhappy' mean?",
      mcq(["very happy", "not happy", "happy again", "happily"], 1),
      "not happy",
      ["un- means not, so unhappy = not happy."],
    ),
    q1(
      "e5a-pre-05",
      "foundation",
      "What does 'rewrite' mean?",
      mcq(["write wrongly", "write before", "write again", "not write"], 2),
      "write again",
      ["re- means again."],
    ),
    q1(
      "e5a-pre-06",
      "foundation",
      "What does 'dislike' mean?",
      mcq(["like again", "not like", "like wrongly", "very like"], 1),
      "not like",
      ["dis- means not or opposite."],
    ),
    q1(
      "e5a-pre-07",
      "foundation",
      "What does 'misspell' mean?",
      mcq(["spell again", "spell before", "not spell", "spell wrongly"], 3),
      "spell wrongly",
      ["mis- means wrongly or badly."],
    ),
    q1(
      "e5a-pre-08",
      "foundation",
      "Which word has the prefix 'un-'?",
      mcq(["redo", "kindness", "unfair", "preview"], 2),
      "unfair",
      ["unfair = un- + fair = not fair."],
    ),
    q1(
      "e5a-pre-09",
      "foundation",
      "Which word has the prefix 're-'?",
      mcq(["unhappy", "disagree", "reread", "misspell"], 2),
      "reread",
      ["reread = re- + read = read again."],
    ),
    q1(
      "e5a-pre-10",
      "foundation",
      "Which word has the prefix 'dis-'?",
      mcq(["unable", "disagree", "rebuild", "nonstop"], 1),
      "disagree",
      ["disagree = dis- + agree = not agree."],
    ),
    q1(
      "e5a-pre-11",
      "foundation",
      "Which word has the prefix 'mis-'?",
      mcq(["misunderstand", "preview", "impossible", "unkind"], 0),
      "misunderstand",
      ["misunderstand = mis- + understand = understand wrongly."],
    ),
    q1(
      "e5a-pre-12",
      "foundation",
      "What does 'nonstop' mean?",
      mcq(["stop again", "not stopping", "stop wrongly", "before stop"], 1),
      "not stopping",
      ["non- means not; nonstop = without stopping."],
    ),
    q1(
      "e5a-pre-13",
      "standard",
      "What does the prefix 'pre-' mean?",
      mcq(["after", "before", "again", "not"], 1),
      "before",
      ["pre- means before: preview = see before."],
    ),
    q1(
      "e5a-pre-14",
      "standard",
      "What does 'preview' mean?",
      mcq(["view again", "view wrongly", "view before", "not view"], 2),
      "view before",
      ["pre- means before — a preview is seen before the main event."],
    ),
    q1(
      "e5a-pre-15",
      "standard",
      "What does 'impossible' mean?",
      mcq(
        ["possible again", "not possible", "possible before", "very possible"],
        1,
      ),
      "not possible",
      ["im- means not: impossible = not possible."],
    ),
    q1(
      "e5a-pre-16",
      "standard",
      "Which word means 'to spell wrongly'?",
      mcq(["respect", "misspell", "unspell", "prespell"], 1),
      "misspell",
      ["mis- means wrongly: misspell = spell wrongly."],
    ),
    q1(
      "e5a-pre-17",
      "standard",
      "Which word means 'to read again'?",
      mcq(["unread", "misread", "reread", "preread"], 2),
      "reread",
      ["re- means again: reread = read again."],
    ),
    q1(
      "e5a-pre-18",
      "standard",
      "Which word means 'not correct'?",
      mcq(["incorrect", "recorrect", "miscorrect", "uncorrect"], 0),
      "incorrect",
      ["in- means not: incorrect = not correct."],
    ),
    q1(
      "e5a-pre-19",
      "standard",
      "Break 'disappear' into prefix + base word.",
      mcq(["dis + appear", "di + sappear", "disap + pear", "d + isappear"], 0),
      "dis + appear",
      ["dis- means not/opposite; disappear = not appear."],
    ),
    q1(
      "e5a-pre-20",
      "standard",
      "What does 'rebuild' mean?",
      mcq(["build wrongly", "build before", "build again", "not build"], 2),
      "build again",
      ["re- means again: rebuild = build again."],
    ),
    q1(
      "e5a-pre-21",
      "standard",
      "Which word means 'not kind'?",
      mcq(["unkind", "rekind", "diskind", "miskind"], 0),
      "unkind",
      ["un- means not: unkind = not kind."],
    ),
    q1(
      "e5a-pre-22",
      "standard",
      "What does 'misunderstand' mean?",
      mcq(
        [
          "understand again",
          "understand before",
          "understand wrongly",
          "not understand",
        ],
        2,
      ),
      "understand wrongly",
      ["mis- means wrongly or badly."],
    ),
    q1(
      "e5a-pre-23",
      "standard",
      "Which of these words does NOT have a prefix?",
      mcq(["rewrite", "dislike", "careful", "reread"], 2),
      "careful",
      ["careful has no prefix; the others start with re-/dis-."],
    ),
    q1(
      "e5a-pre-24",
      "standard",
      "What does 'unfair' mean?",
      mcq(["fair again", "fair before", "not fair", "fair wrongly"], 2),
      "not fair",
      ["un- means not: unfair = not fair."],
    ),
    bq({
      key: "e5a-pre-25",
      difficulty: "advanced",
      prompt:
        "Add the correct prefix to make 'possible' mean 'not possible': '___possible'.",
      answer: text(["im"]),
      finalAnswer: "im- → impossible",
      steps: [
        [
          "'Possible' means able to happen; to make it negative we add a prefix meaning 'not'.",
          "Identify what the prefix must do.",
          "B1",
        ],
        [
          "'im-' (a form of in-) means not: impossible = not possible.",
          "Choose the correct prefix.",
          "A1",
        ],
      ],
      notes: ["Accept 'impossible' written in full too."],
    }),
    q1(
      "e5a-pre-26",
      "advanced",
      "What does 'disagree' mean in 'I disagree with you'?",
      mcq(
        [
          "agree again",
          "agree before",
          "not agree / have a different opinion",
          "agree wrongly",
        ],
        2,
      ),
      "not agree / have a different opinion",
      ["dis- makes 'agree' negative — to disagree is to not agree."],
    ),
    q1(
      "e5a-pre-27",
      "advanced",
      "Which word is formed with the prefix meaning 'wrongly'?",
      mcq(["rewrite", "misjudge", "preview", "unhappy"], 1),
      "misjudge",
      ["mis- means wrongly: misjudge = judge wrongly."],
    ),
    q1(
      "e5a-pre-28",
      "advanced",
      "If 'appear' means to come into sight, what does 'disappear' mean?",
      mcq(
        [
          "appear again",
          "appear before",
          "not appear / go out of sight",
          "appear wrongly",
        ],
        2,
      ),
      "not appear / go out of sight",
      ["dis- reverses the meaning: disappear = to stop appearing."],
    ),
    q1(
      "e5a-pre-29",
      "advanced",
      "Which sentence uses a word with a prefix correctly?",
      mcq(
        [
          "I will reread my book tonight.",
          "I will misread my book tonight — that is wrong.",
          "Please diswrite your name.",
          "The unpossible happened.",
        ],
        0,
      ),
      "I will reread my book tonight.",
      ["reread = read again, which makes sense. The others misuse prefixes."],
    ),
    q1(
      "e5a-pre-30",
      "advanced",
      "Which pair of prefixes both mean 'not'?",
      mcq(["un- / in-", "re- / dis-", "pre- / pro-", "mis- / re-"], 0),
      "un- / in-",
      [
        "un- and in- (with its forms im-/ir-) both mean not: unhappy, impossible.",
      ],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Suffixes                                                        */
/* ------------------------------------------------------------------ */

const suffixes = makeConcept({
  slug: "suffixes",
  title: "Suffixes",
  summary:
    "Add -ful, -less, -ly, -ness and other suffixes to the end of words to change their meaning or word type.",
  lesson: {
    objectives: [
      "Say what a suffix is",
      "Know the meanings of common suffixes",
      "Use suffixes to build nouns, adjectives and adverbs",
    ],
    explanation: [
      "A suffix is a group of letters added to the END of a word. It can change the meaning or the type of word. 'Hope' is a noun; 'hopeful' (full of hope) and 'hopeless' (without hope) are adjectives made with suffixes.",
      "Common suffixes: '-ful' means full of (careful, helpful, beautiful); '-less' means without (hopeless, careless, homeless); '-ly' often turns an adjective into an adverb (slow → slowly, quick → quickly); '-ness' makes a noun showing a state (kind → kindness, dark → darkness); '-ment' makes a noun showing an act or result (agree → agreement, move → movement); '-able' means able to be (wash → washable, read → readable); '-er' can mean one who does something (teach → teacher, farm → farmer).",
      "Suffixes help us build many words from one base. From 'kind' we can make 'kindness' (a noun), and from 'slow' we can make 'slowly' (an adverb). This is called word building.",
      "A suffix changes the END of the word, unlike a prefix which changes the beginning. Read 'careful': 'care' + '-ful' = full of care. Read 'careless': 'care' + '-less' = without care.",
    ],
    keyFacts: [
      {
        title: "Suffix",
        statement:
          "Letters added to the end of a word; changes meaning or word type.",
      },
      {
        title: "-ful / -less",
        statement: "full of / without: hopeful, hopeless, careful, careless.",
      },
      {
        title: "-ly",
        statement: "Makes an adverb: slow → slowly, quick → quickly.",
      },
      {
        title: "-ness",
        statement: "Makes a noun: kind → kindness, dark → darkness.",
      },
      {
        title: "-ment / -able",
        statement: "act/result noun / able to be: agreement, washable.",
      },
      {
        title: "-er",
        statement: "One who does: teach → teacher, farm → farmer.",
      },
    ],
    workedExample: {
      problem: "What does 'hopeless' mean?",
      diagram: suffixTable,
      steps: [
        "Break the word: 'hope' + '-less'.",
        "'-less' means without, so 'hopeless' means without hope.",
      ],
      answer: "without hope",
    },
    commonMistakes: [
      "Confusing a suffix with a prefix",
      "Dropping or doubling letters wrongly (slowly keeps the 'w', quickly drops the 'e')",
      "Thinking '-ly' always means 'like' — it usually makes an adverb",
    ],
    realLifeLink:
      "Suffixes build the words we use every day: 'helpful' in a thank-you note, 'kindness' in a story, 'slowly' in instructions.",
    diagrams: [suffixTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Suffix",
      statement:
        "A suffix is added to the end of a word and changes its meaning or type.",
    },
  ],
  questions: [
    q1(
      "e5a-suf-01",
      "foundation",
      "What is a suffix?",
      mcq(
        [
          "Letters added to the beginning of a word",
          "Letters added to the end of a word",
          "A punctuation mark",
          "A type of sentence",
        ],
        1,
      ),
      "Letters added to the end of a word",
      ["A suffix sits at the end: hope + less = hopeless."],
    ),
    q1(
      "e5a-suf-02",
      "foundation",
      "What does the suffix '-ful' mean?",
      mcq(["without", "full of", "again", "wrongly"], 1),
      "full of",
      ["-ful means full of: helpful = full of help."],
    ),
    q1(
      "e5a-suf-03",
      "foundation",
      "What does the suffix '-less' mean?",
      mcq(["full of", "without", "again", "before"], 1),
      "without",
      ["-less means without: hopeless = without hope."],
    ),
    q1(
      "e5a-suf-04",
      "foundation",
      "What does 'careful' mean?",
      mcq(["without care", "full of care", "care again", "care wrongly"], 1),
      "full of care",
      ["care + -ful = full of care — careful."],
    ),
    q1(
      "e5a-suf-05",
      "foundation",
      "What does 'hopeless' mean?",
      mcq(["full of hope", "without hope", "hope again", "hope wrongly"], 1),
      "without hope",
      ["hope + -less = without hope."],
    ),
    q1(
      "e5a-suf-06",
      "foundation",
      "What does 'slowly' mean as a word type?",
      mcq(["an adjective", "a noun", "an adverb", "a verb"], 2),
      "an adverb",
      ["-ly usually makes an adverb: slowly tells how."],
    ),
    q1(
      "e5a-suf-07",
      "foundation",
      "What does 'kindness' mean?",
      mcq(["the state of being kind", "not kind", "kind again", "kindly"], 0),
      "the state of being kind",
      ["kind + -ness = the state of being kind."],
    ),
    q1(
      "e5a-suf-08",
      "foundation",
      "Which word has the suffix '-ful'?",
      mcq(["hopeless", "careful", "slowly", "kindness"], 1),
      "careful",
      ["careful ends with -ful = full of care."],
    ),
    q1(
      "e5a-suf-09",
      "foundation",
      "Which word has the suffix '-less'?",
      mcq(["helpful", "careless", "quickly", "darkness"], 1),
      "careless",
      ["careless ends with -less = without care."],
    ),
    q1(
      "e5a-suf-10",
      "foundation",
      "Which word has the suffix '-ly'?",
      mcq(["happy", "happily", "happiness", "unhappy"], 1),
      "happily",
      ["happily ends with -ly and is an adverb."],
    ),
    q1(
      "e5a-suf-11",
      "foundation",
      "Which word has the suffix '-ness'?",
      mcq(["sad", "sadness", "sadly", "unsad"], 1),
      "sadness",
      ["sadness ends with -ness and is a noun."],
    ),
    q1(
      "e5a-suf-12",
      "foundation",
      "What does 'darkness' mean?",
      mcq(
        ["dark again", "without dark", "the state of being dark", "darkly"],
        2,
      ),
      "the state of being dark",
      ["dark + -ness = the state of being dark."],
    ),
    q1(
      "e5a-suf-13",
      "standard",
      "What does '-ment' usually make?",
      mcq(
        [
          "an adverb",
          "an adjective",
          "a noun showing an act or result",
          "a prefix",
        ],
        2,
      ),
      "a noun showing an act or result",
      ["-ment makes nouns like agreement and movement."],
    ),
    q1(
      "e5a-suf-14",
      "standard",
      "What does 'agreement' mean?",
      mcq(
        ["to agree again", "the act of agreeing", "not agree", "agree wrongly"],
        1,
      ),
      "the act of agreeing",
      ["agree + -ment = the act or result of agreeing."],
    ),
    q1(
      "e5a-suf-15",
      "standard",
      "What does '-able' mean?",
      mcq(["without", "full of", "able to be", "again"], 2),
      "able to be",
      ["-able means able to be: washable = able to be washed."],
    ),
    q1(
      "e5a-suf-16",
      "standard",
      "What does 'washable' mean?",
      mcq(
        ["not washable", "able to be washed", "wash again", "wash wrongly"],
        1,
      ),
      "able to be washed",
      ["wash + -able = able to be washed."],
    ),
    q1(
      "e5a-suf-17",
      "standard",
      "What does 'teacher' mean as a word with '-er'?",
      mcq(["one who teaches", "to teach", "teaching again", "not teach"], 0),
      "one who teaches",
      ["teach + -er = one who teaches."],
    ),
    q1(
      "e5a-suf-18",
      "standard",
      "Which word means 'without hope'?",
      mcq(["hopeful", "hopeless", "hoping", "hoped"], 1),
      "hopeless",
      ["hope + -less = without hope."],
    ),
    q1(
      "e5a-suf-19",
      "standard",
      "Which word means 'full of help'?",
      mcq(["helpless", "helpful", "helping", "helped"], 1),
      "helpful",
      ["help + -ful = full of help."],
    ),
    q1(
      "e5a-suf-20",
      "standard",
      "Which word is an ADVERB made with '-ly'?",
      mcq(["quick", "quickness", "quickly", "quicken"], 2),
      "quickly",
      ["quickly ends in -ly and describes how something is done."],
    ),
    q1(
      "e5a-suf-21",
      "standard",
      "Which word is a NOUN made with '-ness'?",
      mcq(["kindly", "kindness", "unkind", "kinder"], 1),
      "kindness",
      ["kindness ends in -ness and names a state."],
    ),
    q1(
      "e5a-suf-22",
      "standard",
      "Break 'careless' into base word + suffix.",
      mcq(["car + eless", "care + less", "cares + less", "carel + ess"], 1),
      "care + less",
      ["care is the base; -less means without."],
    ),
    q1(
      "e5a-suf-23",
      "standard",
      "What does 'movement' mean?",
      mcq(
        ["to move again", "the act of moving", "not move", "move wrongly"],
        1,
      ),
      "the act of moving",
      ["move + -ment = the act or result of moving."],
    ),
    q1(
      "e5a-suf-24",
      "standard",
      "Which sentence uses a '-ful' word correctly?",
      mcq(
        [
          "The box was hopeful.",
          "She gave a helpful answer.",
          "The water was careless.",
          "He ran quickless.",
        ],
        1,
      ),
      "She gave a helpful answer.",
      ["helpful = full of help; the others misuse suffixes."],
    ),
    bq({
      key: "e5a-suf-25",
      difficulty: "advanced",
      prompt:
        "Add the correct suffix to make an adjective meaning 'full of beauty': 'beauty' → '______'.",
      answer: text(["beautiful"]),
      finalAnswer: "beautiful",
      steps: [
        [
          "'Beauty' is a noun; to say 'full of beauty' we need an adjective.",
          "Identify the word type needed.",
          "B1",
        ],
        [
          "The suffix '-ful' means full of: beauty → beautiful.",
          "Add the correct suffix.",
          "A1",
        ],
      ],
      notes: ["Accept 'beautiful' only; 'beautyful' is a common misspelling."],
    }),
    q1(
      "e5a-suf-26",
      "advanced",
      "Which word changes 'quick' (adjective) into an adverb?",
      mcq(["quick", "quickness", "quickly", "quicker"], 2),
      "quickly",
      ["-ly turns the adjective 'quick' into the adverb 'quickly'."],
    ),
    q1(
      "e5a-suf-27",
      "advanced",
      "What does 'readable' mean?",
      mcq(["read again", "read wrongly", "able to be read", "not read"], 2),
      "able to be read",
      ["read + -able = able to be read."],
    ),
    q1(
      "e5a-suf-28",
      "advanced",
      "Which pair shows a word and its correct '-less' form?",
      mcq(
        [
          "hope / hopeful",
          "hope / hopeless",
          "care / careful",
          "home / homelessly",
        ],
        1,
      ),
      "hope / hopeless",
      ["hopeless = without hope; the others pair wrong suffixes."],
    ),
    q1(
      "e5a-suf-29",
      "advanced",
      "Which word is formed correctly with a suffix?",
      mcq(["happinesss", "happiness", "happyness", "happi"], 1),
      "happiness",
      ["happy → happiness: change the 'y' to 'i' and add -ness."],
    ),
    q1(
      "e5a-suf-30",
      "advanced",
      "In 'The farmer grows maize', what does '-er' show in 'farmer'?",
      mcq(["a place", "one who does the action", "a time", "a quantity"], 1),
      "one who does the action",
      ["farm + -er = one who farms — a farmer."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english5ExpandA: StrandSeed = {
  slug: "vocabulary",
  title: "Vocabulary",
  subStrands: [
    {
      slug: "word-meanings",
      title: "Word meanings",
      description:
        "Synonyms and antonyms, and homophones — words that sound the same.",
      concepts: [synonymsAntonyms, homophones],
    },
    {
      slug: "word-building",
      title: "Word building",
      description:
        "Prefixes and suffixes that change the meaning or type of a word.",
      concepts: [prefixes, suffixes],
    },
  ],
};
