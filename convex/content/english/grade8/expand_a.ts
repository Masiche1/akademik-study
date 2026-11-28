import {
  bq,
  flow,
  img,
  LANG_IMG,
  makeConcept,
  mcq,
  passage,
  q1,
  sentenceSim,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 8 English — expansion strand.
 * New ground beyond the four seeded strands: vocabulary building
 * (synonyms, antonyms, word families, prefixes and suffixes) and
 * extended writing (narrative and argumentative essays, reports and
 * articles). Question keys are prefixed "e8a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const synonymAntonymTable = table(
  ["Word", "Synonym", "Antonym"],
  [
    ["happy", "glad", "sad"],
    ["big", "large", "small"],
    ["fast", "quick", "slow"],
    ["brave", "courageous", "cowardly"],
    ["begin", "start", "end"],
    ["strong", "powerful", "weak"],
  ],
  "Synonyms and antonyms",
);

const wordFamilyTable = table(
  ["Root word", "Family members"],
  [
    ["act", "action, actor, active"],
    ["teach", "teacher, teaching, teaches"],
    ["write", "writer, writing, written"],
    ["kind", "kindness, kindly, unkind"],
    ["play", "player, playful, replay"],
  ],
  "Word families share one root",
);

const kittenPassage = passage(
  "prose",
  [
    "The [tiny] kitten slept in a box under the bed. Its mother, a large grey cat, watched it [carefully] from the doorway.",
    "When the sun rose, the kitten stretched and [bounded] across the floor, chasing a spider that scurried under the cupboard.",
  ],
  { title: "The Kitten", source: "Original passage" },
);

const travellerPassage = passage(
  "prose",
  [
    "The [weary] traveller could barely walk after the long journey. His feet were dusty and his shoulders bent beneath the heavy load.",
    "He had walked eight kilometres since sunrise, and now the [dusk] was settling over the hills.",
  ],
  { title: "The Long Journey", source: "Original passage" },
);

const prefixTable = table(
  ["Prefix", "Meaning", "Example"],
  [
    ["un-", "not", "unhappy, unable, unfair"],
    ["re-", "again or back", "rewrite, rebuild, return"],
    ["dis-", "not or opposite", "disagree, dishonest, dislike"],
    ["mis-", "wrongly", "misunderstand, misbehave, mistake"],
    ["pre-", "before", "preview, prevent, prefix"],
  ],
  "Common prefixes",
);

const suffixTable = table(
  ["Suffix", "What it does", "Example"],
  [
    ["-ful", "full of", "helpful, careful, hopeful"],
    ["-less", "without", "careless, homeless, helpless"],
    ["-ly", "makes an adverb", "slowly, carefully, quickly"],
    ["-er", "a person or thing that does", "teacher, runner, farmer"],
    ["-ness", "a state or quality", "kindness, happiness, darkness"],
    ["-ment", "an action or result", "movement, payment, development"],
  ],
  "Common suffixes",
);

const spellingChangeTable = table(
  ["Root word", "New word", "What changed"],
  [
    ["happy", "happiness", "y changes to i"],
    ["run", "runner", "n is doubled"],
    ["write", "writer", "e is dropped"],
    ["big", "bigger", "g is doubled"],
    ["hope", "hopeless", "e is dropped"],
  ],
  "Spelling changes when suffixes are added",
);

const wordBuildingFlow = flow(
  "How a new word is built",
  [
    ["Root word", "The base word carries the main meaning.", "leaf"],
    ["Add a prefix or suffix", "Choose a beginning or ending that changes the meaning.", "cog"],
    ["Check the spelling", "Watch for doubled letters and dropped e or y-to-i changes.", "eye"],
    ["New word", "The finished word has a new meaning.", "check"],
  ],
  { caption: "Example: happy + ness = happiness." },
);

const essayFlow = flow(
  "The shape of an essay",
  [
    ["Introduction", "Introduce the topic and state the main idea.", "eye"],
    ["Body paragraphs", "Give reasons, examples and details.", "layers"],
    ["Counter-argument", "Consider the other side in an argument essay.", "scale"],
    ["Conclusion", "Restate the main idea and end strongly.", "check"],
  ],
  { caption: "Every essay has a beginning, a middle and an end." },
);

const narrativeArc = flow(
  "The arc of a narrative essay",
  [
    ["Orientation", "Introduce the characters and the setting.", "eye"],
    ["Complication", "A problem or conflict begins.", "warning"],
    ["Climax", "The most tense and exciting moment.", "zap"],
    ["Resolution", "The problem is solved and the story ends.", "check"],
  ],
  { caption: "A good story moves from a quiet start to a climax and a calm ending." },
);

const climaxPassage = passage(
  "prose",
  [
    "Wanjiru woke early and packed her bag for the school trip. The bus roared through the morning traffic, and the pupils chattered excitedly.",
    "At the gate, the guide explained the rules. Then, suddenly, the bus broke down halfway up the hill. Everyone gasped.",
    "Wanjiru remembered the map in her bag. She led the class along a footpath, and by noon they had reached the waterfall.",
  ],
  { title: "The School Trip", source: "Original story" },
);

const reportFlow = flow(
  "Parts of a report",
  [
    ["Title", "A clear heading that names the topic.", "box"],
    ["Introduction", "Say what the report is about and why.", "eye"],
    ["Body", "Give the facts, findings and details.", "layers"],
    ["Conclusion", "Sum up what was found.", "check"],
    ["Recommendations", "Say what should be done next.", "cog"],
  ],
  { caption: "A report presents facts in order, from purpose to findings." },
);

const articlePartsTable = table(
  ["Part of an article", "Job"],
  [
    ["Headline", "Grabs attention and names the topic"],
    ["Byline", "Names the writer and sometimes the date"],
    ["Lead", "The first paragraph that sums up the story"],
    ["Body", "The paragraphs that give details and quotes"],
    ["Conclusion", "The final paragraph that wraps up"],
  ],
  "Parts of a newspaper or magazine article",
);

const schoolReport = passage(
  "prose",
  [
    "REPORT ON THE TREE-PLANTING DAY AT KILELE PRIMARY SCHOOL",
    "Introduction: On Saturday 14th June, the school held a tree-planting day. Forty pupils, six teachers and twenty parents took part.",
    "Body: The pupils planted two hundred seedlings along the boundary. They also cleared the rubbish around the borehole. The head teacher thanked everyone for their hard work.",
    "Conclusion: The day was a success. The school now has two hundred more trees.",
    "Recommendations: The school should water the seedlings every week until the rains begin.",
  ],
  { title: "Sample report", source: "Original report" },
);

/* ================================================================== */
/* Sub-strand 1: Vocabulary building                                  */
/* ================================================================== */

const synonymsAntonyms = makeConcept({
  slug: "e8a-synonyms-antonyms-word-family",
  title: "Synonyms, antonyms and word families",
  summary:
    "Use synonyms and antonyms to choose precise words, and recognise words that share the same root.",
  lesson: {
    objectives: [
      "Identify synonyms and antonyms of common words",
      "Choose the best synonym for a word in context",
      "Recognise members of a word family that share one root",
    ],
    explanation: [
      "A synonym is a word that means the same or nearly the same as another word. Happy has the synonyms glad, joyful and cheerful. An antonym is a word that means the opposite. The antonym of happy is sad, and the antonym of big is small. Synonyms let a writer avoid repeating the same word, while antonyms help us describe contrast.",
      "A synonym must fit the context, not just the dictionary. In 'The tiny kitten slept', the best synonym for tiny is very small. In 'The weary traveller could barely walk', weary means very tired, so exhausted is a good synonym but energetic is not. Always read the sentence around the word before you choose.",
      "A word family is a group of words built on one root. The root act gives us action, actor and active. The root teach gives us teacher and teaching. The root kind gives us kindness, kindly and unkind. Words in a family share meaning, even when their spellings change a little. Words that only look alike, such as write and winter, are not in the same family.",
      "In examinations you may be asked to choose a synonym or antonym, to pick the word family member, or to rewrite a sentence with a better word. Check the part of speech too: a synonym for a noun must be a noun, and a synonym for an adjective must be an adjective.",
    ],
    keyFacts: [
      {
        title: "Synonym",
        statement: "A word with the same or similar meaning: happy and glad.",
      },
      {
        title: "Antonym",
        statement: "A word with the opposite meaning: big and small.",
      },
      {
        title: "Context",
        statement: "Choose the synonym that fits the sentence, not just the dictionary.",
      },
      {
        title: "Word family",
        statement: "Words built on one root: act, action, actor, active.",
      },
    ],
    workedExample: {
      problem:
        "Choose the best word: 'The ___ elephant crossed the river.' (options: tiny, enormous, weak, slow)",
      diagram: synonymAntonymTable,
      steps: [
        "The sentence describes a large animal crossing a river.",
        "We need a word that means very big, like the synonym of big in the table.",
        "Large and enormous both fit, but enormous is the strongest and best choice here.",
      ],
      answer: "enormous",
    },
    commonMistakes: [
      "Choosing a synonym that is right in the dictionary but wrong in the sentence",
      "Mixing up synonyms and antonyms",
      "Thinking words that look alike, like write and winter, are in the same family",
    ],
    realLifeLink:
      "Good synonyms make your stories and essays more interesting, and knowing antonyms helps you describe differences clearly, like big and small or brave and cowardly.",
    diagrams: [
      synonymAntonymTable,
      wordFamilyTable,
      kittenPassage,
      img(
        LANG_IMG.readingTree,
        "A child reading under a tree",
        "Reading widely is the best way to grow your vocabulary.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Synonym",
      statement:
        "A synonym is a word that means the same or nearly the same as another word.",
    },
    {
      kind: "definition",
      title: "Antonym",
      statement:
        "An antonym is a word that means the opposite of another word.",
    },
    {
      kind: "convention",
      title: "Word family",
      statement:
        "Words in a word family are built on the same root and share its meaning.",
    },
  ],
  questions: [
    q1(
      "e8a-syn-01",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["Happy means feeling pleased, so glad is the synonym.", "Match the meaning of the word."],
    ),
    q1(
      "e8a-syn-02",
      "foundation",
      "Which word is an antonym of 'big'?",
      mcq(["large", "huge", "small", "tall"], 2),
      "small",
      ["Small means the opposite of big.", "Find the word with the opposite meaning."],
    ),
    q1(
      "e8a-syn-03",
      "foundation",
      "Complete with a synonym: begin means ___.",
      text(["start", "commence"]),
      "start",
      ["Start means the same as begin.", "Give a word with the same meaning."],
    ),
    q1(
      "e8a-syn-04",
      "foundation",
      "Which word is an antonym of 'hot'?",
      mcq(["warm", "cold", "boiling", "sunny"], 1),
      "cold",
      ["Cold is the opposite of hot.", "Antonyms are opposites."],
    ),
    q1(
      "e8a-syn-05",
      "foundation",
      "Which of these words belongs to the word family of 'act'?",
      mcq(["action", "apple", "anchor", "arrow"], 0),
      "action",
      ["Action is built on the root act.", "Look for a word sharing the root."],
    ),
    q1(
      "e8a-syn-06",
      "foundation",
      "Read the passage. Choose a synonym for 'scurried' as used in the story.",
      mcq(["walked slowly", "ran quickly", "sat still", "slept"], 1),
      "ran quickly",
      ["Scurried means moved quickly, so ran quickly fits.", "Choose the word with the same meaning."],
      kittenPassage,
    ),
    q1(
      "e8a-syn-07",
      "foundation",
      "Choose the synonym of 'fast'.",
      mcq(["slow", "quick", "late", "heavy"], 1),
      "quick",
      ["Quick means the same as fast.", "Synonyms share a meaning."],
    ),
    q1(
      "e8a-syn-08",
      "foundation",
      "Give an antonym for 'strong'.",
      text(["weak", "feeble", "frail"]),
      "weak",
      ["Weak is the opposite of strong.", "Antonyms have opposite meanings."],
    ),
    q1(
      "e8a-syn-09",
      "foundation",
      "Which word is a synonym of 'purchase'?",
      mcq(["sell", "buy", "borrow", "lend"], 1),
      "buy",
      ["Purchase means to buy something.", "Match the formal word with its everyday synonym."],
    ),
    q1(
      "e8a-syn-10",
      "foundation",
      "Which pair shows antonyms?",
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
      ["Day and night are opposites; the other pairs are synonyms.", "Check each pair."],
    ),
    q1(
      "e8a-syn-11",
      "foundation",
      "An antonym for 'end' is ___.",
      text(["begin", "start", "commence"]),
      "begin",
      ["End means finish, so its opposite is begin.", "Antonyms are opposites."],
    ),
    q1(
      "e8a-syn-12",
      "foundation",
      "Which word is NOT in the word family of 'write'?",
      mcq(["writer", "writing", "written", "winter"], 3),
      "winter",
      ["Winter only looks like write; it has a different root.", "Check which word shares the root."],
      wordFamilyTable,
    ),
    q1(
      "e8a-syn-13",
      "standard",
      "Read the passage. Choose the best synonym for 'tiny'.",
      mcq(["enormous", "very small", "loud", "furry"], 1),
      "very small",
      ["Tiny means very small.", "Match meaning to context."],
      kittenPassage,
    ),
    q1(
      "e8a-syn-14",
      "standard",
      "Choose the antonym of 'ancient'.",
      mcq(["old", "modern", "historic", "aged"], 1),
      "modern",
      ["Ancient means very old, so modern is the opposite.", "Find the opposite meaning."],
    ),
    q1(
      "e8a-syn-15",
      "standard",
      "Which pair of words are synonyms?",
      mcq(
        [
          "begin and end",
          "start and begin",
          "hot and cold",
          "teacher and pupil",
        ],
        1,
      ),
      "start and begin",
      ["Start and begin mean the same thing.", "Synonyms have similar meanings."],
    ),
    q1(
      "e8a-syn-16",
      "standard",
      "In the sentence 'She was frightened by the noise', a synonym for 'frightened' is ___.",
      text(["scared", "afraid", "terrified"]),
      "scared",
      ["Scared and afraid mean the same as frightened.", "Give a word with the same meaning."],
    ),
    q1(
      "e8a-syn-17",
      "standard",
      "Which word belongs to the word family of 'teach'?",
      mcq(["teacher", "preacher", "captain", "carpenter"], 0),
      "teacher",
      ["Teacher is built on the root teach.", "Look for the shared root."],
      wordFamilyTable,
    ),
    q1(
      "e8a-syn-18",
      "standard",
      "Read the passage. Choose a synonym for 'weary' as used in the story.",
      mcq(["energetic", "tired", "hungry", "cheerful"], 1),
      "tired",
      ["Weary means very tired, so tired fits the context.", "Match the meaning to the sentence."],
      travellerPassage,
    ),
    q1(
      "e8a-syn-19",
      "standard",
      "A synonym for 'generous' is ___.",
      text(["kind", "giving", "liberal"]),
      "kind",
      ["Generous means willing to give, so kind or giving fits.", "Choose a word with the same meaning."],
    ),
    q1(
      "e8a-syn-20",
      "standard",
      "Which word is an antonym of 'cheap'?",
      mcq(["inexpensive", "free", "expensive", "low-cost"], 2),
      "expensive",
      ["Cheap means costing little, so expensive is the opposite.", "Antonyms are opposites."],
    ),
    q1(
      "e8a-syn-21",
      "standard",
      "Which word is a synonym of 'smart'?",
      mcq(["clever", "stupid", "lazy", "tall"], 0),
      "clever",
      ["Smart and clever both mean intelligent.", "Match the meaning."],
    ),
    q1(
      "e8a-syn-22",
      "standard",
      "Read the passage. Choose a synonym for 'dusk' as used in the story.",
      mcq(["noon", "midnight", "sunset", "dawn"], 2),
      "sunset",
      ["Dusk is the time when the sun sets in the evening.", "Dusk and sunset name the same time of day."],
      travellerPassage,
    ),
    q1(
      "e8a-syn-23",
      "standard",
      "Choose the word that best replaces 'big' in 'a big house' without changing the meaning.",
      mcq(["large", "small", "narrow", "old"], 0),
      "large",
      ["Large is a synonym of big.", "Keep the same meaning."],
    ),
    q1(
      "e8a-syn-24",
      "standard",
      "Which word is a synonym of 'sad'?",
      mcq(["glad", "unhappy", "angry", "proud"], 1),
      "unhappy",
      ["Unhappy means the same as sad.", "Synonyms share a meaning."],
    ),
    bq({
      key: "e8a-syn-25",
      difficulty: "standard",
      prompt:
        "Which pair gives a synonym AND an antonym of the word 'brave'?",
      answer: mcq(
        [
          "cowardly and fearless",
          "fearless and cowardly",
          "timid and brave",
          "brave and shy",
        ],
        1,
      ),
      finalAnswer: "fearless and cowardly",
      steps: [
        ["A synonym means the same; an antonym means the opposite.", "Recall the definitions.", "M1"],
        ["Fearless means the same as brave; cowardly means the opposite.", "Match synonym and antonym to brave.", "A1"],
      ],
      notes: ["Accept any correct pair, e.g. courageous and timid."],
    }),
    bq({
      key: "e8a-syn-26",
      difficulty: "standard",
      prompt:
        "Which set contains three words from the word family of 'kind'?",
      answer: mcq(
        [
          "kindness, kindly, unkind",
          "kind, kitchen, kangaroo",
          "king, kind, kiss",
          "child, children, childhood",
        ],
        0,
      ),
      finalAnswer: "kindness, kindly, unkind",
      steps: [
        ["A word family shares one root: kind.", "Identify the root word.", "M1"],
        ["Kindness, kindly and unkind are all built on kind.", "Check which set shares the root.", "A1"],
      ],
    }),
    q1(
      "e8a-syn-27",
      "advanced",
      "Which statement correctly explains synonyms and antonyms?",
      mcq(
        [
          "Synonyms mean the same and antonyms mean the opposite",
          "Synonyms mean the opposite and antonyms mean the same",
          "Synonyms and antonyms always rhyme",
          "Synonyms are always longer words",
        ],
        0,
      ),
      "Synonyms mean the same and antonyms mean the opposite",
      ["Synonym = same meaning; antonym = opposite meaning.", "Recall both definitions together."],
    ),
    bq({
      key: "e8a-syn-28",
      difficulty: "advanced",
      prompt:
        "Rewrite the sentence using a synonym for 'happy': 'The happy children sang.'",
      answer: text([
        "The joyful children sang.",
        "The glad children sang.",
        "The cheerful children sang.",
        "The delighted children sang.",
      ]),
      finalAnswer: "e.g. The joyful children sang.",
      steps: [
        ["Find a synonym of happy that fits the sentence.", "Choose joyful, glad, cheerful or delighted.", "M1"],
        ["Replace happy with the synonym, keeping the rest of the sentence.", "Swap one word only.", "A1"],
      ],
      notes: ["Any sensible synonym of happy is accepted."],
    }),
    q1(
      "e8a-syn-29",
      "advanced",
      "Read the passage. The word 'bounded' means leapt or jumped. Which sentence uses a synonym correctly?",
      mcq(
        [
          "The kitten leapt across the floor.",
          "The kitten slept under the bed.",
          "The kitten drank milk slowly.",
          "The kitten hid behind the door.",
        ],
        0,
      ),
      "The kitten leapt across the floor.",
      ["Bounded means leapt, so the sentence with leapt uses the synonym.", "Match the meaning in context."],
      kittenPassage,
    ),
    q1(
      "e8a-syn-30",
      "advanced",
      "The teacher said firmly that we must be quiet. Choose the best synonym for 'said' here.",
      mcq(["whispered", "stated", "sang", "asked"], 1),
      "stated",
      ["Said firmly means stated; whispered and sang change the meaning.", "Pick the synonym that keeps the meaning."],
    ),
  ],
});

const prefixesSuffixes = makeConcept({
  slug: "e8a-prefixes-suffixes-word-formation",
  title: "Prefixes, suffixes and word formation",
  summary:
    "Build and decode new words by adding prefixes before the root and suffixes after it, including spelling changes.",
  lesson: {
    objectives: [
      "Use common prefixes such as un-, re-, dis-, mis- and pre-",
      "Use common suffixes such as -ful, -less, -ly, -er, -ness and -ment",
      "Apply spelling changes when suffixes are added",
    ],
    explanation: [
      "A prefix is a group of letters added to the beginning of a root word. It changes the meaning. Un- means not, so unhappy means not happy. Re- means again or back, so rewrite means write again. Dis- shows not or the opposite, so disagree means not agree. Mis- means wrongly, so misunderstand means understand wrongly. Pre- means before, so preview means view before.",
      "A suffix is a group of letters added to the end of a root word. It can change the meaning or the word class. The suffix -ful means full of, so helpful means full of help. -Less means without, so careless means without care. -Ly makes an adverb, so slowly is an adverb. -Er names a person who does something, so a teacher is a person who teaches. -Ness names a state or quality, so kindness is the quality of being kind. -Ment names an action or result, so movement is the act of moving.",
      "When you add a suffix, the spelling sometimes changes. For happy we drop the y, change it to i and add -ness: happiness. For run we double the n before -er: runner. For write we drop the silent e before -er: writer. For big we double the g: bigger. For hope we drop the e: hopeless. Learning these patterns helps you spell new words correctly.",
      "To decode an unfamiliar word, first split it into prefix, root and suffix. Read the root meaning, then apply the prefix and suffix. For example, in 'unhappiness', un- means not, happy is the root, and -ness makes it a noun, so the word means the state of not being happy. In examinations, you may be asked for the meaning of a prefix or suffix, the correct spelling of a derived word, or the root of a long word.",
    ],
    keyFacts: [
      {
        title: "Prefix",
        statement: "Letters added at the beginning that change meaning: un-, re-, dis-, mis-, pre-.",
      },
      {
        title: "Suffix",
        statement: "Letters added at the end that change meaning or word class: -ful, -less, -ly, -er, -ness, -ment.",
      },
      {
        title: "Spelling rules",
        statement: "happy becomes happiness, run becomes runner, write becomes writer.",
      },
      {
        title: "Decoding",
        statement: "Split the word into prefix + root + suffix, then read each part.",
      },
    ],
    workedExample: {
      problem:
        "What is the correct spelling: happyness or happiness?",
      diagram: spellingChangeTable,
      steps: [
        "The root word is happy.",
        "Happy ends in a consonant plus y, so the y changes to i before -ness.",
        "The correct spelling is happiness.",
      ],
      answer: "happiness",
    },
    commonMistakes: [
      "Writing happyness instead of happiness",
      "Forgetting to double the final consonant: runer instead of runner",
      "Keeping the silent e: writeer instead of writer",
    ],
    realLifeLink:
      "You meet these words every day: homework, playground, teacher, kindness. Knowing prefixes and suffixes helps you learn hundreds of new words quickly.",
    diagrams: [
      prefixTable,
      suffixTable,
      spellingChangeTable,
      wordBuildingFlow,
      sentenceSim(["The", "runner", "ran", "very", "quickly."], {
        hint: "Put the words in order to make a sentence.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Prefix",
      statement:
        "A prefix is added to the beginning of a root word and changes its meaning.",
    },
    {
      kind: "definition",
      title: "Suffix",
      statement:
        "A suffix is added to the end of a root word and changes its meaning or word class.",
    },
    {
      kind: "convention",
      title: "Spelling changes",
      statement:
        "Adding a suffix can change spelling: y to i, doubled consonants, and dropped silent e.",
    },
  ],
  questions: [
    q1(
      "e8a-aff-01",
      "foundation",
      "What does the prefix 'un-' mean in the word 'unhappy'?",
      mcq(["very", "not", "again", "before"], 1),
      "not",
      ["Un- means not, so unhappy means not happy.", "Read the prefix meaning."],
      prefixTable,
    ),
    q1(
      "e8a-aff-02",
      "foundation",
      "What does the prefix 're-' mean in 'rewrite'?",
      mcq(["not", "before", "again or back", "wrongly"], 2),
      "again or back",
      ["Re- means again, so rewrite means write again.", "Match the prefix to its meaning."],
      prefixTable,
    ),
    q1(
      "e8a-aff-03",
      "foundation",
      "What does the suffix '-ful' mean in 'helpful'?",
      mcq(["without", "full of", "in the manner of", "the state of"], 1),
      "full of",
      ["-Ful means full of, so helpful means full of help.", "Read the suffix meaning."],
      suffixTable,
    ),
    q1(
      "e8a-aff-04",
      "foundation",
      "What does 'careless' mean?",
      text(["without care", "not careful", "full of care"]),
      "without care",
      ["-Less means without, so careless means without care.", "Split the word into root and suffix."],
    ),
    q1(
      "e8a-aff-05",
      "foundation",
      "What does the prefix 'dis-' show in 'disagree'?",
      mcq(["again", "not or opposite", "before", "wrongly"], 1),
      "not or opposite",
      ["Dis- shows the opposite, so disagree means not agree.", "Match the prefix to its meaning."],
      prefixTable,
    ),
    q1(
      "e8a-aff-06",
      "foundation",
      "What job does the suffix '-ly' do in 'slowly'?",
      mcq(
        ["It makes a noun", "It makes an adverb", "It makes an adjective", "It makes a verb"],
        1,
      ),
      "It makes an adverb",
      ["-Ly turns an adjective into an adverb.", "Slowly tells how something is done."],
      suffixTable,
    ),
    q1(
      "e8a-aff-07",
      "foundation",
      "Which word has the prefix 'pre-', meaning before?",
      mcq(["preview", "rewrite", "unfair", "careless"], 0),
      "preview",
      ["Pre- means before, so preview means view before.", "Check the beginning of each word."],
      prefixTable,
    ),
    q1(
      "e8a-aff-08",
      "foundation",
      "What does the suffix '-ness' mean in 'kindness'?",
      text(["a state or quality", "full of", "without", "a person who"]),
      "a state or quality",
      ["-Ness names a state or quality, so kindness is the quality of being kind.", "Read the suffix meaning."],
      suffixTable,
    ),
    q1(
      "e8a-aff-09",
      "foundation",
      "What does the prefix 'mis-' mean in 'misunderstand'?",
      mcq(["not", "again", "wrongly", "before"], 2),
      "wrongly",
      ["Mis- means wrongly, so misunderstand means understand wrongly.", "Match the prefix to its meaning."],
      prefixTable,
    ),
    q1(
      "e8a-aff-10",
      "foundation",
      "What does the suffix '-er' name in 'teacher'?",
      mcq(
        ["A place", "A person who does something", "A state", "A time"],
        1,
      ),
      "A person who does something",
      ["-Er names a person, so a teacher is a person who teaches.", "Read the suffix meaning."],
      suffixTable,
    ),
    q1(
      "e8a-aff-11",
      "foundation",
      "What does 'impossible' mean?",
      mcq(["possible again", "not possible", "very possible", "before possible"], 1),
      "not possible",
      ["Im- is a form of un-, meaning not, so impossible means not possible.", "The prefix changes the meaning."],
    ),
    q1(
      "e8a-aff-12",
      "foundation",
      "What does 'hopeful' mean?",
      text(["full of hope", "without hope", "hoping again"]),
      "full of hope",
      ["-Ful means full of, so hopeful means full of hope.", "Split root and suffix."],
      suffixTable,
    ),
    q1(
      "e8a-aff-13",
      "standard",
      "Choose the correct derived word: 'She is a fast ___ .' (run)",
      mcq(["runer", "runner", "running", "ran"], 1),
      "runner",
      ["Run doubles the n and adds -er: runner.", "Apply the spelling rule for doubled consonants."],
      spellingChangeTable,
    ),
    q1(
      "e8a-aff-14",
      "standard",
      "Choose the correct spelling of the word built from happy + ness.",
      mcq(["happyness", "happiness", "happines", "hapiness"], 1),
      "happiness",
      ["The y changes to i before -ness.", "Check the spelling-change table."],
      spellingChangeTable,
    ),
    q1(
      "e8a-aff-15",
      "standard",
      "Choose the correct derived word from write + er.",
      mcq(["writeer", "writer", "writor", "writting"], 1),
      "writer",
      ["The silent e is dropped before -er.", "Apply the e-dropping rule."],
      spellingChangeTable,
    ),
    q1(
      "e8a-aff-16",
      "standard",
      "Which word correctly adds 'un-' to 'able'?",
      mcq(["unable", "unablee", "unabel", "unability"], 0),
      "unable",
      ["Un- simply joins the root able with no spelling change.", "Add the prefix directly."],
      prefixTable,
    ),
    q1(
      "e8a-aff-17",
      "standard",
      "Which word correctly adds 're-' to 'build'?",
      mcq(["rebuild", "rebuilded", "rebuilds", "rebuidl"], 0),
      "rebuild",
      ["Re- joins the root build to make a new word.", "Prefix + root forms the word."],
      prefixTable,
    ),
    q1(
      "e8a-aff-18",
      "standard",
      "Which spelling is correct?",
      mcq(["happyness", "happiness", "happines", "happyiness"], 1),
      "happiness",
      ["Happy changes y to i before -ness.", "Recall the spelling rule."],
      spellingChangeTable,
    ),
    q1(
      "e8a-aff-19",
      "standard",
      "Choose the correct word: careful + ly = ___.",
      mcq(["carefuly", "carefully", "carefull", "carefulness"], 1),
      "carefully",
      ["Careful + ly keeps the l and adds -ly: carefully.", "Build the adverb correctly."],
      suffixTable,
    ),
    q1(
      "e8a-aff-20",
      "standard",
      "Which suffix turns an adjective into an adverb?",
      mcq(["-ful", "-ness", "-ly", "-ment"], 2),
      "-ly",
      ["-Ly makes an adverb, as in slowly.", "Check the suffix table."],
      suffixTable,
    ),
    q1(
      "e8a-aff-21",
      "standard",
      "Choose the correct word: 'The ___ news made everyone sad.' (hope)",
      mcq(["hopeful", "hopeless", "hoping", "hoped"], 1),
      "hopeless",
      ["The news that made everyone sad is full of no hope: hopeless.", "Match the meaning to the context."],
    ),
    q1(
      "e8a-aff-22",
      "standard",
      "Which word correctly adds 'dis-' to 'honest'?",
      mcq(["dishonest", "dishonestly", "unhonest", "mishonest"], 0),
      "dishonest",
      ["Dis- joins honest to make dishonest.", "Use the right prefix for not."],
      prefixTable,
    ),
    q1(
      "e8a-aff-23",
      "standard",
      "Choose the correct spelling for big + er.",
      mcq(["biger", "bigger", "biggest", "bigly"], 1),
      "bigger",
      ["Big doubles the g before -er: bigger.", "Apply the doubled-consonant rule."],
      spellingChangeTable,
    ),
    q1(
      "e8a-aff-24",
      "standard",
      "Which word contains the suffix '-ment'?",
      mcq(["movement", "moving", "moved", "move"], 0),
      "movement",
      ["-Ment names an action or result, as in movement.", "Find the word ending in -ment."],
      suffixTable,
    ),
    bq({
      key: "e8a-aff-25",
      difficulty: "standard",
      prompt:
        "Build the word that means 'not careful'. Split it into prefix and root.",
      answer: text(["careless"]),
      finalAnswer: "careless = care + less",
      steps: [
        ["The meaning 'not' or 'without' is shown by the suffix -less.", "Choose the suffix that means without.", "M1"],
        ["Care + less = careless, meaning without care.", "Join the root and suffix.", "A1"],
      ],
      notes: ["Accept 'careless' only; show the split in the final answer."],
    }),
    bq({
      key: "e8a-aff-26",
      difficulty: "advanced",
      prompt:
        "Choose the three correctly spelt derived words: happiness, runner, writer.",
      answer: mcq(
        [
          "happyness, runer, writeer",
          "happiness, runner, writer",
          "happiness, runer, writer",
          "happyness, runner, writeer",
        ],
        1,
      ),
      finalAnswer: "happiness, runner, writer",
      steps: [
        ["Apply the three spelling rules: y to i, doubled consonant, dropped e.", "Recall each rule.", "M1"],
        ["happiness (y to i), runner (doubled n), writer (dropped e).", "Check each word against its rule.", "A1"],
      ],
      diagram: spellingChangeTable,
    }),
    q1(
      "e8a-aff-27",
      "advanced",
      "Choose the correct word: 'He was ___ in the examination.' (honest)",
      mcq(["dishonest", "dishonestly", "unhonest", "dishonesty"], 0),
      "dishonest",
      ["Dis- + honest gives the adjective dishonest.", "Match prefix and word class."],
      prefixTable,
    ),
    bq({
      key: "e8a-aff-28",
      difficulty: "advanced",
      prompt:
        "Explain how the prefixes 'un-' and 're-' change the meaning of a word, with one example each.",
      answer: mcq(
        [
          "un- means again and re- means not",
          "un- means not and re- means again or back",
          "un- and re- both mean not",
          "un- means before and re- means wrongly",
        ],
        1,
      ),
      finalAnswer: "un- means not (unhappy); re- means again (rewrite)",
      steps: [
        ["State the meaning of each prefix.", "un- = not; re- = again or back.", "M1"],
        ["Give an example for each: unhappy, rewrite.", "Link each prefix to a real word.", "A1"],
      ],
      diagram: prefixTable,
    }),
    q1(
      "e8a-aff-29",
      "advanced",
      "What is the root word in 'unbelievable'?",
      mcq(["un", "believe", "able", "unbelievable"], 1),
      "believe",
      ["Split the word: un- + believe + able, so the root is believe.", "Remove prefix and suffix to find the root."],
    ),
    bq({
      key: "e8a-aff-30",
      difficulty: "advanced",
      prompt:
        "Create two words using the suffix '-ful' from the roots 'wonder' and 'play'.",
      answer: mcq(
        [
          "wonderful and playful",
          "wondrous and played",
          "wondering and player",
          "wonder and play",
        ],
        0,
      ),
      finalAnswer: "wonderful and playful",
      steps: [
        ["The suffix -ful means full of and joins the root directly.", "Choose the correct suffix.", "M1"],
        ["wonder + ful = wonderful; play + ful = playful.", "Join each root to -ful.", "A1"],
      ],
      notes: ["Accept wonderful, playful, beautiful, careful, helpful or thankful."],
      diagram: suffixTable,
    }),
  ],
});

const vocabularyBuilding = {
  slug: "vocabulary-building",
  title: "Vocabulary building",
  description:
    "Choose precise words using synonyms and antonyms, and build new words with prefixes and suffixes.",
  concepts: [synonymsAntonyms, prefixesSuffixes],
};

/* ================================================================== */
/* Sub-strand 2: Extended writing                                     */
/* ================================================================== */

const essays = makeConcept({
  slug: "e8a-narrative-argumentative-essays",
  title: "Narrative and argumentative essays",
  summary:
    "Plan and write narrative essays that tell a story well, and argumentative essays that present reasons and evidence.",
  lesson: {
    objectives: [
      "Structure a narrative essay with orientation, complication, climax and resolution",
      "Structure an argumentative essay with introduction, reasons, evidence and conclusion",
      "Choose a strong topic sentence, hook and conclusion",
    ],
    explanation: [
      "Every essay has three main parts: an introduction that introduces the topic, a body made of paragraphs that give reasons, examples and details, and a conclusion that restates the main idea and ends strongly. In an examination you may be asked to write about 200 to 250 words in about 40 minutes, so plan quickly: five minutes to plan, thirty to write and five to check.",
      "A narrative essay tells a story. It usually has an orientation that introduces the characters and setting, a complication where a problem begins, a climax which is the most tense moment, and a resolution where the problem is solved. Use the senses to make the reader see and feel the story: not 'the market was busy' but 'the market roared with voices, the smell of ripe mangoes filled the air'.",
      "An argumentative essay tries to persuade the reader to agree with a point of view. It opens with an introduction and a thesis statement, which is the main argument in one sentence, for example 'Every school should have a tree nursery.' Each body paragraph gives one reason, supported by evidence such as facts, examples or expert views. A strong essay also considers the other side, then explains why your view is still better.",
      "Whether narrative or argumentative, a good essay stays on the topic, uses paragraphs, links ideas with words like however, therefore and for example, and finishes with a conclusion that does not simply repeat the introduction word for word.",
    ],
    keyFacts: [
      {
        title: "Essay parts",
        statement: "Introduction, body paragraphs, conclusion.",
      },
      {
        title: "Narrative arc",
        statement: "Orientation, complication, climax, resolution.",
      },
      {
        title: "Thesis statement",
        statement: "The main argument of an essay in one sentence.",
      },
      {
        title: "Evidence",
        statement: "Facts, examples and details that support each reason.",
      },
    ],
    workedExample: {
      problem:
        "Which part of a narrative is the climax? 'Suddenly the bus broke down halfway up the hill.'",
      diagram: climaxPassage,
      steps: [
        "The climax is the most tense and exciting moment.",
        "The sentence about the bus breaking down is the turning point of the story.",
        "It comes after the orientation and before the resolution.",
      ],
      answer: "The bus breaking down is the climax.",
    },
    commonMistakes: [
      "Writing an essay with no plan, so ideas jump around",
      "Giving reasons without evidence in an argument",
      "Ending with a conclusion that just repeats the introduction",
    ],
    realLifeLink:
      "Essays are how you argue for a cause, tell a story, and show teachers and employers that you can organise your thoughts clearly.",
    diagrams: [
      essayFlow,
      narrativeArc,
      climaxPassage,
      img(LANG_IMG.debate, "Students preparing a debate speech", "An essay argues a point of view clearly."),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Essay structure",
      statement:
        "An essay has an introduction, body paragraphs and a conclusion.",
    },
    {
      kind: "convention",
      title: "Thesis",
      statement:
        "An argumentative essay states its main position in a clear thesis statement.",
    },
  ],
  questions: [
    q1(
      "e8a-ess-01",
      "foundation",
      "Which is the correct order of the parts of an essay?",
      mcq(
        [
          "Conclusion, body, introduction",
          "Introduction, body, conclusion",
          "Body, introduction, conclusion",
          "Introduction, conclusion, body",
        ],
        1,
      ),
      "Introduction, body, conclusion",
      ["Every essay begins with an introduction and ends with a conclusion.", "Recall the essay shape."],
      essayFlow,
    ),
    q1(
      "e8a-ess-02",
      "foundation",
      "What does a narrative essay mainly do?",
      mcq(
        ["It tells a story", "It lists facts only", "It gives instructions", "It describes a person only"],
        0,
      ),
      "It tells a story",
      ["Narrative means story, so a narrative essay tells a story.", "Match the word to its meaning."],
    ),
    q1(
      "e8a-ess-03",
      "foundation",
      "In a story, the climax is ___.",
      mcq(
        ["the quiet beginning", "the most tense and exciting moment", "the final lesson", "the list of characters"],
        1,
      ),
      "the most tense and exciting moment",
      ["The climax is the turning point where tension peaks.", "Recall the narrative arc."],
      narrativeArc,
    ),
    q1(
      "e8a-ess-04",
      "foundation",
      "What is an argumentative essay trying to do?",
      mcq(
        ["Tell a funny story", "Persuade the reader to agree with a point of view", "Describe a place", "Give directions"],
        1,
      ),
      "Persuade the reader to agree with a point of view",
      ["Argumentative means it argues a position.", "It tries to convince the reader."],
    ),
    q1(
      "e8a-ess-05",
      "foundation",
      "What should a good conclusion do?",
      mcq(
        [
          "Introduce a brand new topic",
          "Restate the main idea and end strongly",
          "List every word you used",
          "Repeat the introduction word for word",
        ],
        1,
      ),
      "Restate the main idea and end strongly",
      ["The conclusion wraps up the essay and restates the main point.", "Recall the purpose of a conclusion."],
      essayFlow,
    ),
    q1(
      "e8a-ess-06",
      "foundation",
      "What is the job of a topic sentence?",
      mcq(
        ["To end the paragraph", "To introduce the main idea of the paragraph", "To give the title of the essay", "To list the characters"],
        1,
      ),
      "To introduce the main idea of the paragraph",
      ["A topic sentence tells the reader what the paragraph is about.", "It usually comes first in the paragraph."],
    ),
    q1(
      "e8a-ess-07",
      "foundation",
      "In a narrative essay, the orientation ___.",
      mcq(
        [
          "solves the problem",
          "introduces the characters and setting",
          "gives the final moral",
          "lists the sources",
        ],
        1,
      ),
      "introduces the characters and setting",
      ["Orientation sets the scene: who, where and when.", "It comes at the start of the story."],
      narrativeArc,
    ),
    q1(
      "e8a-ess-08",
      "foundation",
      "Complete: An essay is a piece of writing with an introduction, a body and a ___.",
      text(["conclusion", "ending", "final paragraph"]),
      "conclusion",
      ["The three parts are introduction, body and conclusion.", "Name the last part."],
      essayFlow,
    ),
    q1(
      "e8a-ess-09",
      "foundation",
      "In a story, the resolution is ___.",
      mcq(
        ["the most exciting moment", "how the problem is solved and the story ends", "the first sentence", "the title page"],
        1,
      ),
      "how the problem is solved and the story ends",
      ["Resolution means the ending where things are settled.", "It comes after the climax."],
      narrativeArc,
    ),
    q1(
      "e8a-ess-10",
      "foundation",
      "Which sentence is suitable for an argumentative essay?",
      mcq(
        [
          "Once upon a time there was a king.",
          "Every school should have a tree nursery because trees clean the air.",
          "Turn left at the market and stop.",
          "The capital of Kenya is Nairobi.",
        ],
        1,
      ),
      "Every school should have a tree nursery because trees clean the air.",
      ["An argument states a position and gives a reason.", "Look for 'should' plus a reason."],
    ),
    q1(
      "e8a-ess-11",
      "foundation",
      "In an argument, evidence is ___.",
      mcq(
        [
          "the title of the essay",
          "facts, examples or details that support a reason",
          "the writer's name",
          "the spelling check",
        ],
        1,
      ),
      "facts, examples or details that support a reason",
      ["Evidence proves or supports each reason you give.", "It makes the argument stronger."],
    ),
    q1(
      "e8a-ess-12",
      "foundation",
      "What is a 'hook' in an essay introduction?",
      mcq(
        [
          "A fishing tool",
          "A first sentence that grabs the reader's attention",
          "The last paragraph",
          "A list of spelling mistakes",
        ],
        1,
      ),
      "A first sentence that grabs the reader's attention",
      ["A hook makes the reader want to continue reading.", "It can be a question, a fact or a striking image."],
    ),
    q1(
      "e8a-ess-13",
      "standard",
      "Which is the best opening sentence for a narrative about a lost dog?",
      mcq(
        [
          "Dogs are animals. They have four legs.",
          "Bark! The sound woke Amina at midnight, and she knew something was wrong.",
          "This essay will discuss dogs in Kenya.",
          "I woke up and had breakfast.",
        ],
        1,
      ),
      "Bark! The sound woke Amina at midnight, and she knew something was wrong.",
      ["A strong opening uses action and creates interest.", "It also introduces the problem early."],
    ),
    q1(
      "e8a-ess-14",
      "standard",
      "Use the flow diagram. Which stage comes right after 'Complication'?",
      mcq(["Orientation", "Climax", "Resolution", "Introduction"], 1),
      "Climax",
      ["The order is orientation, complication, climax, resolution.", "Climax follows the complication."],
      narrativeArc,
    ),
    q1(
      "e8a-ess-15",
      "standard",
      "Read the paragraph. Which sentence is the topic sentence?",
      mcq(
        [
          "The pupils planted two hundred trees.",
          "Tree planting is an important activity in our school.",
          "The rain fell all afternoon.",
          "Everyone went home early.",
        ],
        1,
      ),
      "Tree planting is an important activity in our school.",
      ["The topic sentence states the main idea of the paragraph.", "It usually comes first."],
    ),
    q1(
      "e8a-ess-16",
      "standard",
      "Which linking word best shows contrast in an essay?",
      mcq(["and", "however", "also", "for example"], 1),
      "however",
      ["However signals a contrast between ideas.", "Match the connector to its job."],
    ),
    q1(
      "e8a-ess-17",
      "standard",
      "In an argumentative essay, a counter-argument is ___.",
      mcq(
        [
          "the main argument",
          "the opposing view that you consider and answer",
          "the introduction",
          "a spelling mistake",
        ],
        1,
      ),
      "the opposing view that you consider and answer",
      ["Considering the other side makes your argument stronger.", "You then explain why your view still wins."],
    ),
    bq({
      key: "e8a-ess-18",
      difficulty: "standard",
      prompt:
        "List the three main parts of an essay in the correct order.",
      answer: mcq(
        [
          "Introduction, conclusion, body",
          "Body, introduction, conclusion",
          "Introduction, body, conclusion",
          "Conclusion, introduction, body",
        ],
        2,
      ),
      finalAnswer: "Introduction, body, conclusion",
      steps: [
        ["An essay opens, develops and closes.", "Recall the essay shape.", "M1"],
        ["Introduction first, then body paragraphs, then conclusion.", "Order the three parts.", "A1"],
      ],
      diagram: essayFlow,
    }),
    q1(
      "e8a-ess-19",
      "standard",
      "Which sentence belongs in the body of an argument, not the conclusion?",
      mcq(
        [
          "In conclusion, we should plant more trees.",
          "For example, the school garden produced fifty kilogrammes of vegetables last term.",
          "Therefore, tree planting is beneficial.",
          "To sum up, everyone agrees.",
        ],
        1,
      ),
      "For example, the school garden produced fifty kilogrammes of vegetables last term.",
      ["The body gives reasons and evidence; the conclusion wraps up.", "The example sentence is evidence."],
    ),
    q1(
      "e8a-ess-20",
      "standard",
      "Read the story. Which sentence is the climax?",
      mcq(
        [
          "Wanjiru packed her bag for the school trip.",
          "The bus broke down halfway up the hill.",
          "By noon they had reached the waterfall.",
          "The guide explained the rules at the gate.",
        ],
        1,
      ),
      "The bus broke down halfway up the hill.",
      ["The climax is the most tense moment: the bus breaking down.", "It is the turning point of the story."],
      climaxPassage,
    ),
    q1(
      "e8a-ess-21",
      "standard",
      "What is a thesis statement?",
      mcq(
        [
          "The last sentence of the essay",
          "The main argument of the essay in one sentence",
          "A list of difficult words",
          "The title of the book",
        ],
        1,
      ),
      "The main argument of the essay in one sentence",
      ["The thesis tells the reader exactly what you will argue.", "It usually appears in the introduction."],
    ),
    q1(
      "e8a-ess-22",
      "standard",
      "Which is the strongest reason to support 'More trees should be planted in our town'?",
      mcq(
        [
          "Trees are nice to look at.",
          "Trees clean the air and provide shade, which reduces heat in the town.",
          "Some people like trees.",
          "Trees were planted last year.",
        ],
        1,
      ),
      "Trees clean the air and provide shade, which reduces heat in the town.",
      ["A strong reason explains a real benefit with evidence.", "The other options are weak or unsupported."],
    ),
    q1(
      "e8a-ess-23",
      "standard",
      "Give one good reason for the argument 'More trees should be planted'.",
      text([
        "trees clean the air",
        "trees provide shade",
        "trees prevent soil erosion",
        "trees reduce flooding",
        "trees are a source of timber and fruit",
      ]),
      "e.g. trees clean the air",
      ["A reason explains why the argument is true.", "Choose a benefit of trees."],
    ),
    q1(
      "e8a-ess-24",
      "standard",
      "Which sentence is written in a formal tone suitable for an essay?",
      mcq(
        [
          "The trip was super awesome, man!",
          "The educational visit provided valuable learning experiences for all participants.",
          "We had a blast and it was lit.",
          "Stuff happened and we went home.",
        ],
        1,
      ),
      "The educational visit provided valuable learning experiences for all participants.",
      ["Formal tone uses precise, respectful language.", "Avoid slang and exclamations in essays."],
    ),
    bq({
      key: "e8a-ess-25",
      difficulty: "advanced",
      prompt:
        "Write a one-sentence hook for an essay about the importance of clean water.",
      answer: text([
        "Without clean water, no life can survive.",
        "Every drop of clean water is a gift we must protect.",
        "Imagine a day when no clean water flows from your tap.",
        "Clean water is the most precious resource on earth.",
      ]),
      finalAnswer: "e.g. Without clean water, no life can survive.",
      steps: [
        ["A hook must grab attention in one sentence.", "Think of a striking fact, question or image.", "M1"],
        ["Write one complete sentence about clean water.", "Keep it short and powerful.", "A1"],
      ],
      notes: ["Accept any strong, relevant opening sentence."],
    }),
    q1(
      "e8a-ess-26",
      "advanced",
      "What is the main difference between a narrative and an argumentative essay?",
      mcq(
        [
          "Narrative tells a story; argumentative persuades with reasons",
          "Narrative lists facts; argumentative tells jokes",
          "They are exactly the same",
          "Narrative is always longer",
        ],
        0,
      ),
      "Narrative tells a story; argumentative persuades with reasons",
      ["Narrative = story; argumentative = argument with reasons and evidence.", "Compare their purposes."],
    ),
    bq({
      key: "e8a-ess-27",
      difficulty: "advanced",
      prompt:
        "An essay plan for 'School uniforms should be compulsory' has an introduction and three body paragraphs but no conclusion. What is missing and why does it matter?",
      answer: mcq(
        [
          "Nothing is missing",
          "A conclusion is missing, so the essay ends abruptly without restating the position",
          "A title is missing",
          "The introduction is missing",
        ],
        1,
      ),
      finalAnswer: "The conclusion is missing, so the essay has no strong ending",
      steps: [
        ["Check the plan against introduction, body and conclusion.", "Identify which part is absent.", "M1"],
        ["Without a conclusion the argument ends weakly and the reader is left unsure.", "Explain why the missing part matters.", "A1"],
      ],
      diagram: essayFlow,
    }),
    bq({
      key: "e8a-ess-28",
      difficulty: "advanced",
      prompt:
        "Write a concluding sentence for this paragraph: 'Planting trees along our river banks prevents soil from being washed away during heavy rains.'",
      answer: text([
        "Therefore, planting trees along river banks is essential to protect our soil.",
        "In conclusion, trees are vital for preventing soil erosion.",
        "Thus, we must plant more trees to save our river banks.",
        "For these reasons, tree planting protects the soil from erosion.",
      ]),
      finalAnswer: "e.g. Therefore, planting trees along river banks is essential to protect our soil.",
      steps: [
        ["A conclusion restates the paragraph's main idea in a stronger way.", "Identify the main point about soil protection.", "M1"],
        ["Write one sentence that sums up why planting trees matters.", "Use a closing signal like therefore or thus.", "A1"],
      ],
      notes: ["Accept any sentence that restates the main idea clearly."],
    }),
    q1(
      "e8a-ess-29",
      "advanced",
      "Which argument contains a hasty generalisation (a conclusion based on too little evidence)?",
      mcq(
        [
          "One student failed the test, so all students are lazy",
          "Many students failed because the test was very difficult",
          "The school should improve its study facilities",
          "Evidence shows that trees clean the air",
        ],
        0,
      ),
      "One student failed the test, so all students are lazy",
      ["It jumps from one example to a claim about everyone.", "That is a hasty generalisation."],
    ),
    bq({
      key: "e8a-ess-30",
      difficulty: "advanced",
      prompt:
        "Plan an argumentative essay on 'Every school should have a tree nursery'. Give your thesis statement and two body-paragraph reasons.",
      answer: mcq(
        [
          "Thesis: trees are pretty. Reasons: they are green and tall.",
          "Thesis: every school should have a tree nursery. Reasons: trees clean the air and teach pupils responsibility.",
          "Thesis: I like trees. Reasons: they are nice.",
          "Thesis: nurseries are expensive. Reasons: they cost money.",
        ],
        1,
      ),
      finalAnswer: "Thesis: every school should have a tree nursery; reasons such as cleaning the air and teaching responsibility",
      steps: [
        ["Write a clear thesis stating your position.", "One sentence that says what you argue.", "M1"],
        ["Give two distinct reasons, each of which could be a body paragraph.", "Reasons must support the thesis.", "A1"],
      ],
      notes: ["Accept any two sensible reasons, e.g. shade, erosion control, learning."],
      diagram: essayFlow,
    }),
  ],
});

const reportsArticles = makeConcept({
  slug: "e8a-reports-and-articles",
  title: "Reports and articles",
  summary:
    "Write clear, formal reports and recognise the parts of a newspaper or magazine article.",
  lesson: {
    objectives: [
      "Identify the parts of a report: title, introduction, body, conclusion and recommendations",
      "Write report sentences in a formal tone",
      "Recognise the parts of an article: headline, byline, lead, body and conclusion",
    ],
    explanation: [
      "A report presents information about an event, activity or investigation in a clear, formal way. Unlike a letter, it is not addressed to one person; it is read by teachers, parents, officials or the public. A report is usually written in the third person and in the past tense, because it records what has happened.",
      "A report has five parts in order. The title names the topic, for example 'Report on the Tree-Planting Day'. The introduction says what the report is about, who took part and when. The body gives the facts, findings and details in paragraphs. The conclusion sums up what was found. The recommendations say what should be done next, for example 'The school should water the seedlings every week.'",
      "An article is what you read in a newspaper or magazine. It begins with a headline that grabs attention, then a byline naming the writer and sometimes the date. The lead is the first paragraph that sums up the story. The body paragraphs give details, quotes and background. The article ends with a conclusion that wraps up the story.",
      "The difference between a report and an article matters. A report is formal, factual and organised into sections, while an article is written to interest and inform readers, often with a more lively style. In examinations, you may be asked to write a report of about 150 to 200 words on a given topic, or to answer questions on a report passage.",
    ],
    keyFacts: [
      {
        title: "Report parts",
        statement: "Title, introduction, body, conclusion, recommendations.",
      },
      {
        title: "Report tone",
        statement: "Formal, factual, third person, past tense.",
      },
      {
        title: "Article parts",
        statement: "Headline, byline, lead, body, conclusion.",
      },
      {
        title: "Recommendations",
        statement: "The final section suggesting what should be done next.",
      },
    ],
    workedExample: {
      problem:
        "Which part of the report says what should be done next? 'The school should water the seedlings every week until the rains begin.'",
      diagram: schoolReport,
      steps: [
        "Look for the section that suggests action.",
        "The sentence recommends weekly watering.",
        "This is the recommendations part of the report.",
      ],
      answer: "The recommendations.",
    },
    commonMistakes: [
      "Writing a report in the first person: 'I saw...' instead of 'The pupils saw...'",
      "Using informal language like 'awesome' or 'guys' in a report",
      "Forgetting the recommendations, which many reports require",
    ],
    realLifeLink:
      "Reports record school trips, club activities and investigations. Articles inform you about news and events in the newspaper.",
    diagrams: [
      reportFlow,
      articlePartsTable,
      schoolReport,
      img(LANG_IMG.market, "A busy market in Kenya", "Articles and reports inform the public about events."),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Report structure",
      statement:
        "A report has a title, introduction, body, conclusion and recommendations in that order.",
    },
    {
      kind: "convention",
      title: "Formal register",
      statement:
        "Reports use formal language, third person and past tense.",
    },
  ],
  questions: [
    q1(
      "e8a-rep-01",
      "foundation",
      "What is a report mainly about?",
      mcq(
        ["Personal feelings", "Facts and information about an event or activity", "A made-up story", "A letter to a friend"],
        1,
      ),
      "Facts and information about an event or activity",
      ["A report records what happened, using facts.", "It is not fiction or a personal letter."],
    ),
    q1(
      "e8a-rep-02",
      "foundation",
      "A report is usually written in which person?",
      mcq(["First person (I, we)", "Second person (you)", "Third person (he, she, they, it)", "No person at all"], 2),
      "Third person (he, she, they, it)",
      ["Reports use third person to stay formal and objective.", "Avoid 'I' and 'you' in reports."],
    ),
    q1(
      "e8a-rep-03",
      "foundation",
      "Which is usually the first part of a report?",
      mcq(["The conclusion", "The title or heading", "The recommendations", "The byline"], 1),
      "The title or heading",
      ["The title names the topic and comes first.", "Check the report structure."],
      reportFlow,
    ),
    q1(
      "e8a-rep-04",
      "foundation",
      "What is the job of the recommendations in a report?",
      mcq(
        ["To tell a story", "To suggest what should be done next", "To list the characters", "To give the title"],
        1,
      ),
      "To suggest what should be done next",
      ["Recommendations propose actions based on the findings.", "They come at the end of a report."],
      reportFlow,
    ),
    q1(
      "e8a-rep-05",
      "foundation",
      "What is the job of a headline in an article?",
      mcq(
        ["To list sources", "To grab attention and name the topic", "To end the story", "To name the editor"],
        1,
      ),
      "To grab attention and name the topic",
      ["A headline makes readers want to read the article.", "It sits at the very top."],
      articlePartsTable,
    ),
    q1(
      "e8a-rep-06",
      "foundation",
      "What is a byline?",
      mcq(
        ["The first paragraph", "The name of the writer of the article", "The title of the newspaper", "The photograph"],
        1,
      ),
      "The name of the writer of the article",
      ["The byline credits the writer, sometimes with the date.", "It appears under the headline."],
      articlePartsTable,
    ),
    q1(
      "e8a-rep-07",
      "foundation",
      "Complete: In an article, the part that names the writer is called the ___.",
      text(["byline", "headline"]),
      "byline",
      ["The byline names the writer of the article.", "It sits under the headline."],
      articlePartsTable,
    ),
    q1(
      "e8a-rep-08",
      "foundation",
      "Which is the correct order of the parts of a report?",
      mcq(
        [
          "Body, title, introduction, conclusion",
          "Title, introduction, body, conclusion, recommendations",
          "Recommendations, title, body, conclusion",
          "Introduction, title, recommendations, body",
        ],
        1,
      ),
      "Title, introduction, body, conclusion, recommendations",
      ["A report moves from title to introduction to body to conclusion to recommendations.", "Recall the report structure."],
      reportFlow,
    ),
    q1(
      "e8a-rep-09",
      "foundation",
      "Which sentence uses a formal tone suitable for a report?",
      mcq(
        [
          "The kids had a blast at the trip.",
          "The educational visit provided valuable experiences for all participants.",
          "It was lit and we were hyped.",
          "Stuff happened and everyone was happy.",
        ],
        1,
      ),
      "The educational visit provided valuable experiences for all participants.",
      ["Formal reports use precise, respectful language.", "Avoid slang like kids, blast and lit."],
    ),
    q1(
      "e8a-rep-10",
      "foundation",
      "What does the introduction of a report do?",
      mcq(
        [
          "Gives the final recommendations",
          "Says what the report is about, who took part and when",
          "Lists every spelling mistake",
          "Tells a fictional story",
        ],
        1,
      ),
      "Says what the report is about, who took part and when",
      ["The introduction gives purpose and context.", "It comes after the title."],
      reportFlow,
    ),
    q1(
      "e8a-rep-11",
      "foundation",
      "What does the body of a report contain?",
      mcq(
        [
          "Only the title",
          "The facts, findings and details",
          "Only the recommendations",
          "The writer's hobbies",
        ],
        1,
      ),
      "The facts, findings and details",
      ["The body presents the evidence in paragraphs.", "It is the longest part of the report."],
      reportFlow,
    ),
    q1(
      "e8a-rep-12",
      "foundation",
      "A report usually ends with a conclusion and ___.",
      text(["recommendations", "a headline", "a byline", "a greeting"]),
      "recommendations",
      ["Many reports finish with recommendations for action.", "They suggest what should happen next."],
      reportFlow,
    ),
    q1(
      "e8a-rep-13",
      "standard",
      "Match the part of the report to its job: 'The pupils planted two hundred seedlings.'",
      mcq(["Title", "Introduction", "Body", "Recommendations"], 2),
      "Body",
      ["This sentence gives a finding, so it belongs in the body.", "The body holds facts and details."],
      schoolReport,
    ),
    q1(
      "e8a-rep-14",
      "standard",
      "Choose the best title for a report about a school clean-up exercise.",
      mcq(
        [
          "My Happy Day",
          "Report on the School Clean-Up Exercise",
          "Once Upon a Time",
          "A Letter to My Friend",
        ],
        1,
      ),
      "Report on the School Clean-Up Exercise",
      ["A report title names the topic clearly and formally.", "It often begins with 'Report on'."],
    ),
    q1(
      "e8a-rep-15",
      "standard",
      "Rewrite informally for a report: 'The kids had lots of fun.'",
      mcq(
        [
          "The pupils thoroughly enjoyed the activities.",
          "The guys were totally hyped.",
          "Everyone had a blast, man.",
          "It was lit, trust me.",
        ],
        0,
      ),
      "The pupils thoroughly enjoyed the activities.",
      ["Formal reports avoid slang and use precise words.", "Pupils and enjoyed replace kids and fun."],
    ),
    q1(
      "e8a-rep-16",
      "standard",
      "Which sentence states a fact rather than an opinion in a report?",
      mcq(
        [
          "The trip was the best ever!",
          "Forty pupils took part in the tree-planting day.",
          "I think tree planting is boring.",
          "Everyone should agree with me.",
        ],
        1,
      ),
      "Forty pupils took part in the tree-planting day.",
      ["A fact can be checked; an opinion cannot.", "The number of participants is a fact."],
      schoolReport,
    ),
    q1(
      "e8a-rep-17",
      "standard",
      "In an article, the 'lead' is ___.",
      mcq(
        ["the last paragraph", "the first paragraph that sums up the story", "the writer's name", "the photograph caption"],
        1,
      ),
      "the first paragraph that sums up the story",
      ["The lead gives readers the main news quickly.", "It comes right after the headline and byline."],
      articlePartsTable,
    ),
    bq({
      key: "e8a-rep-18",
      difficulty: "standard",
      prompt:
        "A report plan lists: Title, Body, Introduction, Conclusion. Which two parts are in the wrong order?",
      answer: mcq(
        [
          "Title and Body",
          "Introduction and Body",
          "Body and Introduction",
          "Conclusion and Title",
        ],
        2,
      ),
      finalAnswer: "Introduction must come before Body",
      steps: [
        ["Recall the correct order: title, introduction, body, conclusion.", "Compare with the plan.", "M1"],
        ["In the plan, Body comes before Introduction, which is wrong.", "Name the misplaced parts.", "A1"],
      ],
      diagram: reportFlow,
    }),
    q1(
      "e8a-rep-19",
      "standard",
      "Which sentence is suitable for the conclusion of a report on a sports day?",
      mcq(
        [
          "We should now discuss what to eat for lunch.",
          "The sports day was a success, with all events completed and many new records set.",
          "Next, the head teacher will tell a story.",
          "The following is a list of games played.",
        ],
        1,
      ),
      "The sports day was a success, with all events completed and many new records set.",
      ["A report conclusion sums up the findings.", "It states the overall result."],
    ),
    q1(
      "e8a-rep-20",
      "standard",
      "Read the report. How many trees did the pupils plant?",
      mcq(["two hundred", "forty", "twenty", "two"], 0),
      "two hundred",
      ["The body says the pupils planted two hundred seedlings.", "Find the number in the body."],
      schoolReport,
    ),
    q1(
      "e8a-rep-21",
      "standard",
      "What is the main difference between a report and a personal letter?",
      mcq(
        [
          "A report is addressed to one person; a letter is public",
          "A report presents facts to a wider audience; a letter is personal",
          "There is no difference",
          "A letter uses third person only",
        ],
        1,
      ),
      "A report presents facts to a wider audience; a letter is personal",
      ["Reports are formal and factual; letters are personal and addressed.", "Compare their purposes."],
    ),
    q1(
      "e8a-rep-22",
      "standard",
      "Write a suitable title for a report about a class trip to the museum.",
      text([
        "Report on the Class Trip to the Museum",
        "A Report on the Museum Visit",
        "Class Trip to the Museum Report",
      ]),
      "e.g. Report on the Class Trip to the Museum",
      ["A report title names the event clearly and formally.", "Include the words report or visit."],
    ),
    q1(
      "e8a-rep-23",
      "standard",
      "Which tense is most common in a report recording past events?",
      mcq(
        ["Future tense", "Past tense", "Present continuous only", "No tense"],
        1,
      ),
      "Past tense",
      ["Reports record what has happened, so they use past tense.", "Example: 'The pupils planted trees.'"],
    ),
    bq({
      key: "e8a-rep-24",
      difficulty: "standard",
      prompt:
        "The report found that the seedlings were not watered during the holidays. Write one recommendation.",
      answer: text([
        "The school should water the seedlings every week during the holidays.",
        "A rota should be made so pupils water the seedlings regularly.",
        "The school should assign a pupil to water the trees each week.",
        "The head teacher should ensure the seedlings are watered weekly.",
      ]),
      finalAnswer: "e.g. The school should water the seedlings every week during the holidays.",
      steps: [
        ["A recommendation suggests an action to fix the problem.", "Think about what should be done about watering.", "M1"],
        ["Write one clear sentence starting with 'The school should...' or similar.", "Keep it formal and specific.", "A1"],
      ],
      notes: ["Accept any sensible, formal recommendation about watering."],
    }),
    q1(
      "e8a-rep-25",
      "advanced",
      "Which of these is NOT a part of a formal report?",
      mcq(
        ["Title", "Introduction", "Recommendations", "Dear Sir or Madam greeting"],
        3,
      ),
      "Dear Sir or Madam greeting",
      ["A greeting belongs to a letter, not a report.", "Reports have no salutation."],
    ),
    bq({
      key: "e8a-rep-26",
      difficulty: "advanced",
      prompt:
        "Turn the informal note into a formal report sentence: 'The kids loved the trip and it was super fun.'",
      answer: mcq(
        [
          "The pupils thoroughly enjoyed the educational visit.",
          "The guys had a blast, it was lit.",
          "The trip was awesome, trust me.",
          "Everyone was hyped for days.",
        ],
        0,
      ),
      finalAnswer: "The pupils thoroughly enjoyed the educational visit.",
      steps: [
        ["Remove slang: kids, loved, super fun.", "Identify the informal words.", "M1"],
        ["Use formal words: pupils, enjoyed, educational visit.", "Rewrite in a formal tone.", "A1"],
      ],
    }),
    q1(
      "e8a-rep-27",
      "advanced",
      "Which is the best opening for a newspaper article about a new library?",
      mcq(
        [
          "A library is a place with books. Books are nice.",
          "A new library opened its doors in Kisumu on Monday, offering over ten thousand books to students and residents.",
          "I went to the library yesterday and it was good.",
          "Libraries have shelves and chairs.",
        ],
        1,
      ),
      "A new library opened its doors in Kisumu on Monday, offering over ten thousand books to students and residents.",
      ["A good lead gives the key facts quickly: what, where, when.", "It sums up the story in the first paragraph."],
      articlePartsTable,
    ),
    bq({
      key: "e8a-rep-28",
      difficulty: "advanced",
      prompt:
        "Give TWO differences between a report and a newspaper article.",
      answer: mcq(
        [
          "Reports use slang; articles are formal",
          "Reports present organised facts in sections; articles inform readers with a headline and lively style",
          "Reports have headlines; articles do not",
          "There are no differences",
        ],
        1,
      ),
      finalAnswer: "e.g. A report is organised into titled sections of facts; an article uses a headline, byline and lead to interest readers",
      steps: [
        ["Compare structure: sections versus headline-byline-lead.", "Recall both formats.", "M1"],
        ["Compare purpose and style: factual record versus engaging news story.", "State two clear differences.", "A1"],
      ],
      diagram: articlePartsTable,
    }),
    q1(
      "e8a-rep-29",
      "advanced",
      "Read the report. Which sentence belongs in the recommendations?",
      mcq(
        [
          "The pupils planted two hundred seedlings.",
          "The day was attended by forty pupils and six teachers.",
          "The school should water the seedlings every week until the rains begin.",
          "The head teacher thanked everyone for their hard work.",
        ],
        2,
      ),
      "The school should water the seedlings every week until the rains begin.",
      ["Recommendations suggest future action; this sentence recommends watering.", "It is the last section of the report."],
      schoolReport,
    ),
    bq({
      key: "e8a-rep-30",
      difficulty: "advanced",
      prompt:
        "Write a suitable title for a report on a first-aid training session held at your school.",
      answer: text([
        "Report on the First-Aid Training Session",
        "A Report on First-Aid Training at School",
        "First-Aid Training Day Report",
      ]),
      finalAnswer: "e.g. Report on the First-Aid Training Session",
      steps: [
        ["Write a clear, formal title naming the event.", "Use 'Report on' or similar.", "M1"],
        ["Name the event and setting: first-aid training at school.", "Keep it short and formal.", "A1"],
      ],
      notes: ["Accept any sensible formal title for the report."],
      diagram: reportFlow,
    }),
  ],
});

const extendedWriting = {
  slug: "extended-writing",
  title: "Extended writing",
  description:
    "Plan and write narrative and argumentative essays, formal reports and recognise article structure.",
  concepts: [essays, reportsArticles],
};

/* ================================================================== */
/* Strand                                                             */
/* ================================================================== */

export const english8ExpandA: StrandSeed = {
  slug: "vocabulary-and-extended-writing",
  title: "Vocabulary and Extended Writing",
  subStrands: [vocabularyBuilding, extendedWriting],
};
