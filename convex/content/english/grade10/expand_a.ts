import {
  bq,
  flow,
  makeConcept,
  mcq,
  q1,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 10 English — expansion strand A.
 * Covers NEW topics not in the four existing strands (grammar: voices, verbals,
 * conditionals, reported speech, clauses, concord; reading: critical reading,
 * summary, poetry, novel; writing: minutes, reports, essays, speeches;
 * listening & speaking: stress, notes, presentations, negotiation):
 * word formation (prefixes, suffixes and word-class change), idioms and
 * proverbs, word choice and register, and collocations with phrasal verbs.
 * Question keys are prefixed "e10a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams (plain-text labels only)                            */
/* ------------------------------------------------------------------ */

const prefixTable = table(
  ["Prefix", "Meaning", "Example"],
  [
    ["re-", "again or back", "rewrite, rebuild"],
    ["un-", "not", "unhappy, unlock"],
    ["dis-", "not or opposite of", "disagree, disappear"],
    ["mis-", "wrongly", "misunderstand, mislead"],
    ["pre-", "before", "preview, prepare"],
    ["over-", "too much or above", "overcook, overestimate"],
    ["sub-", "under or below", "submarine, subtitle"],
    ["anti-", "against", "antisocial, antibiotic"],
  ],
  "Common prefixes and their meanings",
);

const suffixTable = table(
  ["Suffix", "Word class formed", "Example"],
  [
    ["-tion / -sion", "noun", "celebrate -> celebration"],
    ["-ment", "noun", "develop -> development"],
    ["-ness", "noun", "happy -> happiness"],
    ["-ful", "adjective", "care -> careful"],
    ["-less", "adjective", "home -> homeless"],
    ["-ous / -ive", "adjective", "danger -> dangerous, attract -> attractive"],
    ["-ise / -ize / -ify", "verb", "modern -> modernise, simple -> simplify"],
    ["-ly", "adverb", "quick -> quickly"],
  ],
  "Common suffixes and the word class they form",
);

const wordClassFlow = flow(
  "Changing a word's class",
  [
    [
      "Identify the base word",
      "Find the root word, for example 'success' in 'successful'.",
      "search",
    ],
    [
      "Choose the affix you need",
      "Use a suffix such as -ful for an adjective, -tion for a noun, or -ise for a verb.",
      "cog",
    ],
    [
      "Adjust the spelling",
      "Drop a final e, double a final consonant, or change y to i where the rule requires it.",
      "ruler",
    ],
    [
      "Check the new word",
      "Read the sentence again to confirm the new word fits the meaning and the grammar.",
      "check",
    ],
  ],
  { caption: "Four steps for building a new word." },
);

const registerTable = table(
  ["Informal", "Formal"],
  [
    ["buy", "purchase"],
    ["start", "commence"],
    ["help", "assist"],
    ["tell", "inform"],
    ["ask for", "request"],
    ["kids", "children"],
    ["big", "large / considerable"],
    ["cheap", "inexpensive / economical"],
  ],
  "Informal and formal word pairs",
);

const idiomTable = table(
  ["Idiom or expression", "Real meaning"],
  [
    ["piece of cake", "very easy"],
    ["break a leg", "good luck"],
    ["hit the sack", "go to bed"],
    ["under the weather", "slightly ill"],
    ["once in a blue moon", "very rarely"],
    ["spill the beans", "reveal a secret"],
    ["cost an arm and a leg", "very expensive"],
    ["burn the midnight oil", "work late into the night"],
  ],
  "Common English idioms and their meanings",
);

const phrasalTable = table(
  ["Phrasal verb", "Meaning"],
  [
    ["look after", "take care of"],
    ["give up", "stop trying"],
    ["put off", "postpone"],
    ["turn down", "reject or reduce"],
    ["come across", "find by chance"],
    ["run out of", "use the last of"],
    ["get on with", "have a good relationship with"],
    ["put up with", "tolerate"],
  ],
  "Common phrasal verbs and their meanings",
);

/* ------------------------------------------------------------------ */
/* 1. Word formation: prefixes, suffixes and word classes              */
/* ------------------------------------------------------------------ */

const wordFormation = makeConcept({
  slug: "e10a-word-formation",
  title: "Word formation: prefixes, suffixes and word classes",
  summary:
    "Build new words with prefixes and suffixes, change a word from one class to another, and spell derived words correctly.",
  lesson: {
    objectives: [
      "Use common prefixes to change the meaning of a word",
      "Use suffixes to change a word's class and meaning",
      "Form adjectives, nouns, verbs and adverbs from one base word",
      "Apply the spelling changes that derived words need",
    ],
    explanation: [
      "English grows its vocabulary by adding affixes to base words. A prefix is added to the front of a word and usually changes its meaning: re- means again (rewrite), un- means not (unhappy), dis- means not or the opposite (disagree), mis- means wrongly (misunderstand), pre- means before (preview) and sub- means under (submarine). Prefixes rarely change the word class.",
      "A suffix is added to the end of a word and often changes both meaning and word class. The suffix -tion or -sion forms nouns (decide, decision), -ment forms nouns (develop, development), -ness forms nouns from adjectives (happy, happiness), -ful and -less form adjectives (care, careful; home, homeless), -ise, -ize and -ify form verbs (modern, modernise; simple, simplify), and -ly forms adverbs (quick, quickly).",
      "One base word can produce a whole family: act gives action, active, actor and actively; nation gives national, nationality and nationalise. When you add a suffix, watch the spelling: drop a final e (move, moving), double a final consonant after a short stressed vowel (run, running) and change y to i before most suffixes (happy, happiness).",
      "In KCSE English, word formation questions ask you to choose or produce the correct form of a word for a gap in a sentence. The key habit is to look at the grammar around the gap first: if the sentence needs a noun, pick the -tion or -ment form; if it needs an adjective, pick the -ful, -less or -ous form.",
    ],
    keyFacts: [
      {
        title: "Prefix",
        statement:
          "A prefix is added to the front of a word to change its meaning, for example un-, dis-, re- and mis-.",
      },
      {
        title: "Suffix",
        statement:
          "A suffix is added to the end of a word to change its meaning and often its word class.",
      },
      {
        title: "Negative prefixes",
        statement:
          "Use un-, dis-, in-, im-, ir- and il- to make negatives: unhappy, disagree, incorrect, impossible, irregular, illegal.",
      },
      {
        title: "Spelling rules",
        statement:
          "Derived words often drop a final e, double a consonant or change y to i: move/moving, run/running, happy/happiness.",
      },
    ],
    workedExample: {
      problem:
        "Use the table. Change 'beauty' into an adjective and a verb.",
      diagram: suffixTable,
      steps: [
        "Identify the base word: beauty is a noun.",
        "For the adjective, change y to i and add -ful: beautiful.",
        "For the verb, change y to i and add -fy or -ify: beautify.",
        "Check both words in a sentence: 'Her face is beautiful' and 'They plan to beautify the town'.",
      ],
      answer: "beautiful (adjective) and beautify (verb)",
    },
    commonMistakes: [
      "Adding a suffix without changing the word class, for example using 'beauty' where an adjective is needed",
      "Forgetting spelling changes such as y to i in 'happiness'",
      "Confusing -ful and -less, for example writing 'careless' when 'careful' is needed",
      "Choosing a prefix that does not match the base word, for example 'unpossible' instead of 'impossible'",
    ],
    realLifeLink:
      "Everyday English is full of word families: happy, happiness, happily; nation, national, nationality; develop, development, developing. Reading widely exposes you to these patterns automatically.",
    diagrams: [prefixTable, suffixTable, wordClassFlow],
  },
  principles: [
    {
      kind: "definition",
      title: "Affixes",
      statement:
        "Prefixes are added to the front of a word and suffixes to the end to change meaning or word class.",
    },
    {
      kind: "principle",
      title: "Grammar first",
      statement:
        "In a gap-filling question, decide which word class the sentence needs before choosing the derived form.",
    },
  ],
  questions: [
    q1(
      "e10a-wf-01",
      "foundation",
      "What does the prefix 're-' in 'rewrite' mean?",
      mcq(
        ["before", "again", "against", "not"],
        1,
      ),
      "again",
      ["Re- means again or back, so rewrite means write again."],
    ),
    q1(
      "e10a-wf-02",
      "foundation",
      "Which prefix makes 'happy' negative?",
      mcq(
        ["dis-", "mis-", "un-", "re-"],
        2,
      ),
      "un-",
      ["Unhappy is formed with un-, which means not."],
    ),
    q1(
      "e10a-wf-03",
      "foundation",
      "Which of these words is a noun formed with the suffix -tion?",
      mcq(
        ["decide", "decision", "decisive", "decisively"],
        1,
      ),
      "decision",
      ["-tion forms nouns; decide is a verb and decisive is an adjective."],
    ),
    q1(
      "e10a-wf-04",
      "foundation",
      "The suffix -ful turns a word into which class?",
      mcq(
        ["a noun", "a verb", "an adjective", "an adverb"],
        2,
      ),
      "an adjective",
      ["Care gives careful; help gives helpful. Both are adjectives."],
    ),
    q1(
      "e10a-wf-05",
      "foundation",
      "Give the adjective formed from the noun 'success'.",
      text(["successful"]),
      "successful",
      ["Success takes -ful after changing to successful: success + ful, with the ending adjusted."],
    ),
    q1(
      "e10a-wf-06",
      "foundation",
      "What does 'mis-' mean in 'misunderstand'?",
      mcq(
        ["again", "before", "wrongly", "against"],
        2,
      ),
      "wrongly",
      ["Mis- means wrongly, so misunderstand means understand wrongly."],
    ),
    q1(
      "e10a-wf-07",
      "foundation",
      "Which suffix forms a verb?",
      mcq(
        ["-tion", "-ness", "-ise", "-ful"],
        2,
      ),
      "-ise",
      ["Modernise, organise and realise are verbs formed with -ise."],
    ),
    q1(
      "e10a-wf-08",
      "foundation",
      "Give the noun formed from the verb 'decide'.",
      text(["decision", "a decision"]),
      "decision",
      ["Decide changes to decision with the suffix -sion."],
    ),
    q1(
      "e10a-wf-09",
      "foundation",
      "Which word is the negative of 'appear'?",
      mcq(
        ["unappear", "disappear", "misappear", "reappear"],
        1,
      ),
      "disappear",
      ["Disappear is the standard negative; reappear means appear again."],
    ),
    q1(
      "e10a-wf-10",
      "foundation",
      "Which word is an adverb?",
      mcq(
        ["quick", "quickly", "quickness", "quicken"],
        1,
      ),
      "quickly",
      ["-ly forms adverbs from adjectives: quick gives quickly."],
    ),
    q1(
      "e10a-wf-11",
      "foundation",
      "What does the prefix 'pre-' mean in 'preview'?",
      mcq(
        ["after", "before", "against", "under"],
        1,
      ),
      "before",
      ["Pre- means before, so a preview is a view before the main event."],
    ),
    q1(
      "e10a-wf-12",
      "foundation",
      "Give the adjective formed from the noun 'danger'.",
      text(["dangerous"]),
      "dangerous",
      ["Danger takes -ous to form the adjective dangerous."],
    ),
    q1(
      "e10a-wf-13",
      "standard",
      "Choose the correct word: We need to make a ___ before Friday.",
      mcq(
        ["decide", "decision", "decisive", "decided"],
        1,
      ),
      "decision",
      ["The sentence needs a noun after 'a', so decision is correct."],
    ),
    q1(
      "e10a-wf-14",
      "standard",
      "Which prefix makes 'honest' negative?",
      mcq(
        ["un-", "dis-", "in-", "mis-"],
        1,
      ),
      "dis-",
      ["Dishonest uses dis-, which gives the opposite meaning."],
    ),
    q1(
      "e10a-wf-15",
      "standard",
      "What is the negative of 'possible'?",
      mcq(
        ["unpossible", "dispossible", "impossible", "mispossible"],
        2,
      ),
      "impossible",
      ["Possible takes im- before p; un- and dis- are not used with it."],
    ),
    q1(
      "e10a-wf-16",
      "standard",
      "Which word is spelled correctly?",
      mcq(
        ["happyness", "happiness", "hapiness", "happiess"],
        1,
      ),
      "happiness",
      ["Happy changes y to i and doubles the final p before -ness."],
    ),
    q1(
      "e10a-wf-17",
      "standard",
      "Give the verb formed from the noun 'beauty'.",
      text(["beautify", "beautifies", "to beautify"]),
      "beautify",
      ["Beauty changes y to i and adds -fy to form beautify."],
    ),
    q1(
      "e10a-wf-18",
      "standard",
      "Choose the correct word: The nurse showed great ___ with the children.",
      mcq(
        ["patient", "patience", "patiently", "patients"],
        1,
      ),
      "patience",
      ["The sentence needs a noun after 'great', so patience is correct."],
    ),
    q1(
      "e10a-wf-19",
      "standard",
      "Which spelling rule produces 'running' from 'run'?",
      mcq(
        ["drop the final e", "double the final consonant", "change y to i", "add -ing only"],
        1,
      ),
      "double the final consonant",
      ["Run has a short stressed vowel and one final consonant, so it doubles: running."],
    ),
    q1(
      "e10a-wf-20",
      "standard",
      "What does 'overcook' mean?",
      mcq(
        ["cook again", "cook before", "cook too much", "not cook"],
        2,
      ),
      "cook too much",
      ["Over- means too much or above, so overcook means cook too much."],
    ),
    q1(
      "e10a-wf-21",
      "standard",
      "Give one noun formed from the verb 'create'.",
      text(["creation", "creativity", "creator"]),
      "creation",
      ["Create gives creation with -tion, creativity with -ivity and creator with -or."],
    ),
    q1(
      "e10a-wf-22",
      "standard",
      "What does the prefix 'sub-' mean in 'subtitle'?",
      mcq(
        ["above", "against", "under or below", "before"],
        2,
      ),
      "under or below",
      ["Sub- means under or below; a subtitle appears below the main title."],
    ),
    q1(
      "e10a-wf-23",
      "standard",
      "Choose the correct adverb: She sings very ___.",
      mcq(
        ["beautiful", "beauty", "beautifully", "beautify"],
        2,
      ),
      "beautifully",
      ["The gap needs an adverb describing sings, so beautifully is correct."],
    ),
    bq({
      key: "e10a-wf-24",
      difficulty: "standard",
      prompt:
        "Form the adjective and the noun from the base word 'beauty'. Write one sentence using each.",
      answer: text([
        "beautiful and beauty is a noun",
        "beautiful, beauty",
      ]),
      finalAnswer:
        "Adjective: beautiful. Noun: beauty (for example, 'The flowers added beauty to the room').",
      steps: [
        ["Beauty is already a noun, so use it as the noun form.", "Identify the base word class.", "B1"],
        ["Adjective: change y to i and add -ful, giving beautiful.", "Apply the suffix -ful with the y-to-i spelling change.", "M1"],
        ["Correct pair: beautiful (adjective) and beauty (noun).", "Award 1 mark for each correct form.", "A1"],
      ],
      notes: ["Accept any correct sentence using the derived forms."],
    }),
    q1(
      "e10a-wf-25",
      "advanced",
      "Choose the correct word: The candidates' ___ of the truth shocked the nation.",
      mcq(
        ["honest", "honesty", "dishonesty", "dishonest"],
        2,
      ),
      "dishonesty",
      ["The sentence needs a noun meaning lack of honesty: honest -> dishonest -> dishonesty."],
    ),
    q1(
      "e10a-wf-26",
      "advanced",
      "Which of these words does NOT take the prefix un-?",
      mcq(
        ["happy", "lock", "possible", "kind"],
        2,
      ),
      "possible",
      ["Possible takes im- (impossible); the others take un-: unhappy, unlock, unkind."],
    ),
    q1(
      "e10a-wf-27",
      "advanced",
      "Choose the correctly formed noun: depend -> ___.",
      mcq(
        ["dependant", "dependence", "dependent", "dependful"],
        1,
      ),
      "dependence",
      ["Dependence is the noun formed with -ence; dependent is the adjective."],
    ),
    bq({
      key: "e10a-wf-28",
      difficulty: "advanced",
      prompt:
        "Show how the word family of 'modern' produces an adjective, a verb and a noun for a process.",
      answer: text(["modern, modernise, modernisation"]),
      finalAnswer:
        "Adjective: modern. Verb: modernise. Noun for the process: modernisation.",
      steps: [
        ["Modern is the base adjective.", "Identify the starting word class.", "B1"],
        ["Add -ise to form the verb modernise.", "Apply the verb-forming suffix.", "M1"],
        ["Add -ation to modernise to name the process: modernisation.", "Name the process with the noun suffix -ation.", "A1"],
      ],
      notes: ["Accept 'modernization' spelling variant."],
    }),
    q1(
      "e10a-wf-29",
      "advanced",
      "What does the prefix 'ir-' mean in 'irregular'?",
      mcq(
        ["not following a rule", "again", "before", "wrongly"],
        0,
      ),
      "not following a rule",
      ["Irregular means not regular, so it does not follow a pattern or rule."],
    ),
    q1(
      "e10a-wf-30",
      "advanced",
      "Give the noun formed from the verb 'elect'.",
      text(["election"]),
      "election",
      ["Elect takes -tion to form election; electing is the -ing form."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Idioms and proverbs                                              */
/* ------------------------------------------------------------------ */

const idiomsProverbs = makeConcept({
  slug: "e10a-idioms-proverbs",
  title: "Idioms and proverbs",
  summary:
    "Understand common English idioms and proverbs, use them correctly in context, and avoid mixing their literal and figurative meanings.",
  lesson: {
    objectives: [
      "Explain the real meaning of common English idioms",
      "Choose the idiom that fits a given situation",
      "Tell proverbs apart from idioms and use both appropriately",
      "Avoid confusing the literal words of an idiom with its meaning",
    ],
    explanation: [
      "An idiom is a fixed group of words whose meaning is not the sum of its parts. 'Piece of cake' does not describe food; it means very easy. 'Break a leg' does not injure anyone; it is a way of wishing someone good luck. Because idioms are fixed expressions, you cannot change their words: we say 'spill the beans', not 'spill the water'.",
      "Idioms are informal. They are perfect in conversation and stories, but a formal letter or a report usually needs plain words. 'The meeting was cancelled' is better than 'the meeting was called off' in a school notice. In KCSE questions, you may be asked what an idiom means, or which sentence uses it correctly.",
      "A proverb is a short traditional saying that teaches a lesson or gives advice: 'A stitch in time saves nine' means fixing a small problem early prevents a big one. 'Actions speak louder than words' means what people do matters more than what they say. Proverbs and idioms overlap, but a proverb always carries a piece of wisdom.",
      "To understand an idiom, do not translate it word by word. Read the whole sentence, think about the situation, and match it to the meaning you know. If you meet a new idiom, look at the context, guess the meaning, then check a dictionary. Good writers use idioms sparingly — one well-chosen idiom can add colour, but a sentence packed with them sounds amateurish.",
    ],
    keyFacts: [
      {
        title: "Idiom",
        statement:
          "A fixed expression whose meaning cannot be worked out from the individual words.",
      },
      {
        title: "Proverb",
        statement:
          "A short traditional saying that gives advice or teaches a lesson.",
      },
      {
        title: "Fixed words",
        statement:
          "The words of an idiom cannot be changed: 'spill the beans', never 'spill the water'.",
      },
      {
        title: "Register",
        statement:
          "Idioms are informal and suit speech and stories, not formal reports.",
      },
    ],
    workedExample: {
      problem:
        "What does 'Once in a blue moon' mean, and use it in a sentence about visiting a relative.",
      diagram: idiomTable,
      steps: [
        "Read the whole expression and the context: it is about frequency.",
        "Match it to the known meaning: very rarely.",
        "Write a sentence that shows rarity: 'My cousin lives abroad, so we meet once in a blue moon.'",
        "Check that the words of the idiom are unchanged.",
      ],
      answer: "Very rarely — for example, 'We visit our grandmother once in a blue moon.'",
    },
    commonMistakes: [
      "Taking the idiom literally, for example thinking 'piece of cake' is about food",
      "Changing the words of an idiom, for example 'spill the water'",
      "Using an informal idiom in a formal letter or report",
      "Confusing a proverb with an idiom when the question asks for a saying that gives advice",
    ],
    realLifeLink:
      "Idioms colour Kenyan English too: 'sasa twende', 'kazi mbaya', and English idioms like 'once in a blue moon' appear in newspapers, songs and everyday talk.",
    diagrams: [idiomTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Idiom",
      statement:
        "An idiom is a fixed phrase whose meaning is different from the literal meaning of its words.",
    },
    {
      kind: "principle",
      title: "Context decides meaning",
      statement:
        "Work out an idiom from the situation it describes, never word by word.",
    },
  ],
  questions: [
    q1(
      "e10a-idi-01",
      "foundation",
      "What does 'piece of cake' mean?",
      mcq(
        ["a dessert", "very easy", "a small reward", "something sweet"],
        1,
      ),
      "very easy",
      ["Piece of cake is an idiom meaning something very easy to do."],
    ),
    q1(
      "e10a-idi-02",
      "foundation",
      "Someone says 'Break a leg!' before your speech. What do they mean?",
      mcq(
        ["you will fall", "good luck", "do not go on stage", "run fast"],
        1,
      ),
      "good luck",
      ["Break a leg is a theatrical idiom wishing you good luck."],
    ),
    q1(
      "e10a-idi-03",
      "foundation",
      "What does 'hit the sack' mean?",
      mcq(
        ["hit something hard", "go to bed", "pack a bag", "play a sport"],
        1,
      ),
      "go to bed",
      ["Hit the sack is an idiom for going to bed or sleeping."],
    ),
    q1(
      "e10a-idi-04",
      "foundation",
      "If you are 'under the weather', you are ___.",
      mcq(
        ["enjoying the rain", "slightly ill", "standing outside", "predicting rain"],
        1,
      ),
      "slightly ill",
      ["Under the weather means feeling slightly ill."],
    ),
    q1(
      "e10a-idi-05",
      "foundation",
      "What does 'once in a blue moon' mean?",
      mcq(
        ["every night", "very rarely", "during the day", "at midnight"],
        1,
      ),
      "very rarely",
      ["Once in a blue moon means something happens very rarely."],
    ),
    q1(
      "e10a-idi-06",
      "foundation",
      "What does 'spill the beans' mean?",
      mcq(
        ["drop food", "reveal a secret", "cook badly", "lose money"],
        1,
      ),
      "reveal a secret",
      ["Spill the beans means to reveal a secret by mistake or on purpose."],
    ),
    q1(
      "e10a-idi-07",
      "foundation",
      "What does 'cost an arm and a leg' mean?",
      text([
        "very expensive",
        "cost a lot of money",
        "very costly",
      ]),
      "very expensive",
      ["Cost an arm and a leg is an idiom for being very expensive."],
    ),
    q1(
      "e10a-idi-08",
      "foundation",
      "What does 'burn the midnight oil' mean?",
      mcq(
        ["light a lamp", "work late into the night", "waste oil", "sleep early"],
        1,
      ),
      "work late into the night",
      ["Burn the midnight oil means working late, especially on studies."],
    ),
    q1(
      "e10a-idi-09",
      "foundation",
      "What does 'a blessing in disguise' mean?",
      mcq(
        ["a hidden gift", "something bad that turns out good", "a religious event", "a costume party"],
        1,
      ),
      "something bad that turns out good",
      ["A blessing in disguise is something that seems bad but brings a good result."],
    ),
    q1(
      "e10a-idi-10",
      "foundation",
      "If 'the ball is in your court', it is ___.",
      mcq(
        ["your turn to act", "a game of tennis", "a lost opportunity", "someone else's problem"],
        0,
      ),
      "your turn to act",
      ["The ball is in your court means it is now your turn to act or respond."],
    ),
    q1(
      "e10a-idi-11",
      "foundation",
      "What does 'cut corners' mean?",
      text([
        "do something cheaply or carelessly",
        "do something quickly without proper care",
        "save money by skipping steps",
      ]),
      "do something cheaply or carelessly",
      ["Cut corners means to do work cheaply or carelessly to save time or money."],
    ),
    q1(
      "e10a-idi-12",
      "foundation",
      "'A stitch in time saves nine' is an example of a ___.",
      mcq(
        ["simile", "proverb", "acronym", "riddle"],
        1,
      ),
      "proverb",
      ["It is a traditional saying that teaches a lesson, so it is a proverb."],
    ),
    q1(
      "e10a-idi-13",
      "standard",
      "Which sentence uses 'piece of cake' correctly?",
      mcq(
        [
          "The cake was a piece of the party.",
          "The mathematics test was a piece of cake for Achieng.",
          "She ate a piece of cake after lunch.",
          "The baker cut the cake into pieces.",
        ],
        1,
      ),
      "The mathematics test was a piece of cake for Achieng.",
      ["The idiom means very easy; only this sentence uses it figuratively."],
    ),
    q1(
      "e10a-idi-14",
      "standard",
      "What does 'the elephant in the room' refer to?",
      mcq(
        ["a zoo problem", "an obvious problem everyone avoids", "a large animal", "a noisy neighbour"],
        1,
      ),
      "an obvious problem everyone avoids",
      ["The elephant in the room is an obvious problem that everyone avoids discussing."],
    ),
    q1(
      "e10a-idi-15",
      "standard",
      "What does 'once bitten, twice shy' mean?",
      mcq(
        ["a dog bite", "a person who is careful after a bad experience", "an insect bite", "a shy person"],
        1,
      ),
      "a person who is careful after a bad experience",
      ["Once bitten, twice shy describes someone who avoids repeating a mistake."],
    ),
    q1(
      "e10a-idi-16",
      "standard",
      "What does 'don't count your chickens before they hatch' teach?",
      mcq(
        ["farm carefully", "do not assume success before it happens", "raise many chickens", "sell eggs early"],
        1,
      ),
      "do not assume success before it happens",
      ["The proverb warns against counting on results that have not happened yet."],
    ),
    q1(
      "e10a-idi-17",
      "standard",
      "Which of these is a proverb?",
      mcq(
        [
          "break a leg",
          "hit the sack",
          "actions speak louder than words",
          "once in a blue moon",
        ],
        2,
      ),
      "actions speak louder than words",
      ["Actions speak louder than words is a proverb teaching that deeds matter more than words."],
    ),
    q1(
      "e10a-idi-18",
      "standard",
      "What does 'a stitch in time saves nine' mean?",
      mcq(
        ["sewing is expensive", "fixing a small problem early prevents bigger trouble", "nine stitches are enough", "mend clothes quickly"],
        1,
      ),
      "fixing a small problem early prevents bigger trouble",
      ["The proverb means dealing with a problem early stops it growing."],
    ),
    q1(
      "e10a-idi-19",
      "standard",
      "What does 'cry over spilt milk' mean?",
      mcq(
        ["milk is wasted", "regret what cannot be changed", "children cry often", "clean up quickly"],
        1,
      ),
      "regret what cannot be changed",
      ["Cry over spilt milk means do not waste time regretting what is done."],
    ),
    q1(
      "e10a-idi-20",
      "standard",
      "After failing the test twice, Juma was careful with his revision. Which idiom fits best?",
      mcq(
        [
          "piece of cake",
          "once bitten, twice shy",
          "spill the beans",
          "cost an arm and a leg",
        ],
        1,
      ),
      "once bitten, twice shy",
      ["Once bitten, twice shy describes being cautious after a bad experience."],
    ),
    q1(
      "e10a-idi-21",
      "standard",
      "What does 'turn a blind eye' mean?",
      mcq(
        ["close one eye", "ignore something deliberately", "need glasses", "look carefully"],
        1,
      ),
      "ignore something deliberately",
      ["Turn a blind eye means to ignore something on purpose."],
    ),
    bq({
      key: "e10a-idi-22",
      difficulty: "standard",
      prompt:
        "Explain the meaning of 'the early bird catches the worm' and give one situation where it applies.",
      answer: text([
        "those who start early succeed",
        "early action brings success",
        "being early is rewarded",
      ]),
      finalAnswer:
        "It means people who act early have the best chance of success — for example, pupils who revise early pass the exam.",
      steps: [
        ["The proverb uses the literal picture of a bird catching a worm.", "Read the proverb literally first.", "B1"],
        ["Interpret the wisdom: early action gives an advantage.", "Extract the lesson the proverb teaches.", "M1"],
        ["Give a relevant situation, such as revising early for exams.", "Apply the proverb to a real situation.", "A1"],
      ],
      notes: ["Accept any sensible situation that shows early action paying off."],
    }),
    q1(
      "e10a-idi-23",
      "standard",
      "What does 'by hook or by crook' mean?",
      mcq(
        ["with tools", "by any means necessary", "through fishing", "using hooks"],
        1,
      ),
      "by any means necessary",
      ["By hook or by crook means by any means, however difficult or dishonest."],
    ),
    q1(
      "e10a-idi-24",
      "standard",
      "What does 'kick the bucket' mean?",
      mcq(
        ["kick a container", "die", "lose a game", "clean a floor"],
        1,
      ),
      "die",
      ["Kick the bucket is an informal idiom meaning to die."],
    ),
    q1(
      "e10a-idi-25",
      "advanced",
      "What does 'it is raining cats and dogs' mean?",
      mcq(
        ["animals are falling", "raining very heavily", "a pet disaster", "windy weather"],
        1,
      ),
      "raining very heavily",
      ["Raining cats and dogs is an idiom for very heavy rain."],
    ),
    q1(
      "e10a-idi-26",
      "advanced",
      "Which idiom is LEAST appropriate in a formal letter to the headteacher?",
      mcq(
        [
          "I am writing to inform you",
          "I would appreciate your response",
          "I will spill the beans about the issue",
          "I look forward to your reply",
        ],
        2,
      ),
      "I will spill the beans about the issue",
      ["Spill the beans is informal; the other phrases suit formal letters."],
    ),
    q1(
      "e10a-idi-27",
      "advanced",
      "What does 'bite the bullet' mean?",
      mcq(
        ["eat something hard", "face a difficulty bravely", "chew nervously", "hurt yourself"],
        1,
      ),
      "face a difficulty bravely",
      ["Bite the bullet means to face an unpleasant situation with courage."],
    ),
    q1(
      "e10a-idi-28",
      "advanced",
      "What does 'many hands make light work' teach?",
      mcq(
        ["hands can lift more", "cooperation makes a task easier", "children should help", "work is always easy"],
        1,
      ),
      "cooperation makes a task easier",
      ["The proverb means working together makes heavy work lighter."],
    ),
    q1(
      "e10a-idi-29",
      "advanced",
      "In 'Her anger burned through the room', the writer uses ___.",
      mcq(
        ["a proverb", "personification", "an acronym", "a list"],
        1,
      ),
      "personification",
      ["Anger cannot literally burn, so giving it a human action is personification."],
    ),
    q1(
      "e10a-idi-30",
      "advanced",
      "Which proverb means that good results need time?",
      text([
        "good things come to those who wait",
        "rome was not built in a day",
        "patience pays",
      ]),
      "good things come to those who wait",
      ["Good things come to those who wait, Rome was not built in a day, and patience pays all teach that results need time."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Word choice and register                                         */
/* ------------------------------------------------------------------ */

const wordChoice = makeConcept({
  slug: "e10a-word-choice",
  title: "Word choice and register",
  summary:
    "Choose precise words with the right connotation, match synonyms and antonyms to context, and switch between formal and informal register.",
  lesson: {
    objectives: [
      "Select precise, context-appropriate words instead of vague ones",
      "Distinguish synonyms that carry different connotations",
      "Choose words that suit formal or informal situations",
      "Rewrite informal language in formal register",
    ],
    explanation: [
      "Good writing depends on word choice. Vague words like thing, stuff and something tell the reader little. Precise words give detail: instead of 'the thing broke', write 'the engine failed' or 'the handle snapped'. The best word is the one that fits the meaning, the audience and the occasion.",
      "Synonyms are words with similar meanings, but they are rarely identical. Slim, thin, skinny and scrawny all describe a small body, yet skinny and scrawny carry a negative judgement while slim can be neutral or positive. Cheap suggests poor quality, inexpensive is neutral, and economical praises careful spending. Always ask whether the word feels positive, neutral or negative — this is its connotation.",
      "Register is the level of formality in language. Informal words suit conversation with friends: buy, start, help, kids, big. Formal words suit letters, reports and speeches to officials: purchase, commence, assist, children, considerable. In KCSE composition, a formal letter to a principal that says 'Can you give me a hand?' loses marks; 'Could you kindly assist me?' earns them.",
      "Loaded words carry strong feelings: 'so-called expert' suggests the person is not really an expert. Writers choose words to persuade. When you revise your own work, read each sentence and ask: is this word precise? Is its connotation right? Does its register match the situation?",
    ],
    keyFacts: [
      {
        title: "Connotation",
        statement:
          "The feeling or judgement a word carries beyond its dictionary meaning.",
      },
      {
        title: "Register",
        statement:
          "The level of formality: informal for friends, formal for official writing.",
      },
      {
        title: "Precision",
        statement:
          "Replace vague words such as thing and stuff with specific nouns.",
      },
      {
        title: "Formal pairs",
        statement:
          "Common formal equivalents: purchase, commence, assist, inform, request, children.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite this informal sentence in formal register: 'Can you give me a hand with this?'",
      diagram: registerTable,
      steps: [
        "Identify the informal phrases: 'give me a hand' means help, and 'this' is vague.",
        "Replace 'help' with its formal equivalent 'assist'.",
        "Add polite request language: 'Could you kindly assist me with this task?'",
        "Check that the sentence now suits a letter to an official.",
      ],
      answer: "Could you kindly assist me with this task?",
    },
    commonMistakes: [
      "Using a formal word in casual conversation, which sounds stiff",
      "Choosing a synonym without checking its connotation, for example calling a person skinny when slim was meant",
      "Leaving vague words like thing or stuff in formal writing",
      "Mixing registers inside one piece of formal writing",
    ],
    realLifeLink:
      "Job applications, scholarship essays and letters to the county government all demand formal English, while chats with friends reward natural informal speech.",
    diagrams: [registerTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Connotation",
      statement:
        "Connotation is the emotional colouring a word adds to its literal meaning.",
    },
    {
      kind: "principle",
      title: "Match register to audience",
      statement:
        "Choose informal words for friends and formal words for official or academic writing.",
    },
  ],
  questions: [
    q1(
      "e10a-wc-01",
      "foundation",
      "Which word is a synonym of 'happy'?",
      mcq(
        ["sad", "glad", "angry", "tired"],
        1,
      ),
      "glad",
      ["Glad means happy or pleased."],
    ),
    q1(
      "e10a-wc-02",
      "foundation",
      "What is the antonym of 'ancient'?",
      mcq(
        ["old", "modern", "historic", "antique"],
        1,
      ),
      "modern",
      ["Ancient means very old; its opposite is modern."],
    ),
    q1(
      "e10a-wc-03",
      "foundation",
      "Which word is a synonym of 'begin'?",
      mcq(
        ["finish", "start", "stop", "continue"],
        1,
      ),
      "start",
      ["Begin means start; the other options are opposites or unrelated."],
    ),
    q1(
      "e10a-wc-04",
      "foundation",
      "Which word is the formal equivalent of 'buy'?",
      mcq(
        ["get", "purchase", "grab", "score"],
        1,
      ),
      "purchase",
      ["Purchase is the formal word for buy."],
    ),
    q1(
      "e10a-wc-05",
      "foundation",
      "What is the antonym of 'generous'?",
      mcq(
        ["kind", "stingy", "friendly", "rich"],
        1,
      ),
      "stingy",
      ["Generous means giving freely; stingy means unwilling to give."],
    ),
    q1(
      "e10a-wc-06",
      "foundation",
      "Which word means 'very big'?",
      mcq(
        ["tiny", "enormous", "narrow", "shallow"],
        1,
      ),
      "enormous",
      ["Enormous means very big or huge."],
    ),
    q1(
      "e10a-wc-07",
      "foundation",
      "Which word is informal for 'children'?",
      mcq(
        ["offspring", "kids", "minors", "youngsters"],
        1,
      ),
      "kids",
      ["Kids is the informal word; offspring, minors and youngsters are formal."],
    ),
    q1(
      "e10a-wc-08",
      "foundation",
      "The denotation of 'home' is ___.",
      mcq(
        ["a feeling of comfort", "the place where one lives", "a house made of brick", "a warm family"],
        1,
      ),
      "the place where one lives",
      ["Denotation is the dictionary meaning: the place where one lives."],
    ),
    q1(
      "e10a-wc-09",
      "foundation",
      "Which word has a negative connotation when describing a person?",
      mcq(
        ["slim", "thin", "skinny", "slender"],
        2,
      ),
      "skinny",
      ["Skinny suggests an unhealthy thinness; slim and slender can be positive."],
    ),
    q1(
      "e10a-wc-10",
      "foundation",
      "What is the antonym of 'expand'?",
      mcq(
        ["grow", "contract", "stretch", "widen"],
        1,
      ),
      "contract",
      ["Expand means to become larger; contract means to become smaller."],
    ),
    q1(
      "e10a-wc-11",
      "foundation",
      "Give a formal word for 'help'.",
      text(["assist", "aid"]),
      "assist",
      ["Assist and aid are formal equivalents of help."],
    ),
    q1(
      "e10a-wc-12",
      "foundation",
      "Which word sounds most positive when describing a price?",
      mcq(
        ["cheap", "inexpensive", "costly", "pricey"],
        1,
      ),
      "inexpensive",
      ["Inexpensive is neutral and polite; cheap can suggest poor quality."],
    ),
    q1(
      "e10a-wc-13",
      "standard",
      "Choose the best word: The meal was very ___ for its price.",
      mcq(
        ["cheap", "inexpensive", "skinny", "tiny"],
        1,
      ),
      "inexpensive",
      ["Inexpensive praises good value without the negative feel of cheap."],
    ),
    q1(
      "e10a-wc-14",
      "standard",
      "Choose the formal word: The ceremony will ___ at nine o'clock.",
      mcq(
        ["start", "commence", "kick off", "begin"],
        1,
      ),
      "commence",
      ["Commence is the formal equivalent of start; begin is neutral."],
    ),
    q1(
      "e10a-wc-15",
      "standard",
      "Which word is most precise for this sentence: 'The police officer asked the ___ for his driving licence'?",
      mcq(
        ["person", "man", "motorist", "thing"],
        2,
      ),
      "motorist",
      ["Motorist precisely names a person who drives; person and man are vague."],
    ),
    q1(
      "e10a-wc-16",
      "standard",
      "The word 'odour' is most likely to appear in ___.",
      mcq(
        ["a chat with friends", "a science report", "a birthday card", "a football commentary"],
        1,
      ),
      "a science report",
      ["Odour is a neutral-to-formal word suited to reports and scientific writing."],
    ),
    q1(
      "e10a-wc-17",
      "standard",
      "Which sentence uses the most appropriate register for a letter to the headteacher?",
      mcq(
        [
          "Hey boss, I need to talk to you.",
          "I am writing to request an appointment at your convenience.",
          "Yo, can we chat sometime?",
          "Gimme a call when you're free.",
        ],
        1,
      ),
      "I am writing to request an appointment at your convenience.",
      ["A letter to the headteacher needs formal register: request, appointment, convenience."],
    ),
    q1(
      "e10a-wc-18",
      "standard",
      "What does 'frugal' mean?",
      mcq(
        ["wasteful", "careful with money", "rich", "generous"],
        1,
      ),
      "careful with money",
      ["Frugal means careful and economical with money."],
    ),
    q1(
      "e10a-wc-19",
      "standard",
      "What is the antonym of 'rapid'?",
      mcq(
        ["quick", "slow", "swift", "fast"],
        1,
      ),
      "slow",
      ["Rapid means fast; its antonym is slow."],
    ),
    q1(
      "e10a-wc-20",
      "standard",
      "Give a formal word for 'tell' meaning to give information.",
      text(["inform", "notify"]),
      "inform",
      ["Inform and notify are formal equivalents of tell."],
    ),
    q1(
      "e10a-wc-21",
      "standard",
      "Which word has the most positive connotation: 'The old teacher was ___'?",
      mcq(
        ["cunning", "wise", "sly", "crafty"],
        1,
      ),
      "wise",
      ["Wise is positive; cunning, sly and crafty suggest dishonesty."],
    ),
    bq({
      key: "e10a-wc-22",
      difficulty: "standard",
      prompt:
        "Rewrite this informal sentence in formal register: 'Can you give me a hand with this?'",
      answer: text([
        "could you kindly assist me with this task",
        "could you please assist me with this",
        "i would be grateful if you could assist me",
      ]),
      finalAnswer:
        "Could you kindly assist me with this task?",
      steps: [
        ["Spot the informal expression 'give me a hand'.", "Identify the casual phrase.", "B1"],
        ["Replace it with the formal equivalent 'assist'.", "Choose the formal verb.", "M1"],
        ["Add polite request language and a precise object.", "Complete the formal rewrite.", "A1"],
      ],
      notes: ["Accept any polite formal rewrite with 'assist'."],
    }),
    q1(
      "e10a-wc-23",
      "standard",
      "Which word best completes: 'The ___ from the drain was awful'?",
      mcq(
        ["perfume", "stench", "perfume smell", "aroma"],
        1,
      ),
      "stench",
      ["Stench is a strong unpleasant smell; the context says the smell was awful."],
    ),
    q1(
      "e10a-wc-24",
      "standard",
      "Choose the best word: 'The village remained ___ despite the drought'.",
      mcq(
        ["broken", "resilient", "weak", "empty"],
        1,
      ),
      "resilient",
      ["Resilient means able to recover and endure hardship, which fits the drought."],
    ),
    q1(
      "e10a-wc-25",
      "advanced",
      "Which pair shows synonyms with DIFFERENT connotations?",
      mcq(
        ["slim and thin", "slim and skinny", "large and big", "begin and start"],
        1,
      ),
      "slim and skinny",
      ["Slim can be positive while skinny is negative; the other pairs share similar connotation."],
    ),
    q1(
      "e10a-wc-26",
      "advanced",
      "Choose the most formal word: 'The plan was ___ by the committee'.",
      mcq(
        ["liked", "approved", "endorsed", "okayed"],
        2,
      ),
      "endorsed",
      ["Endorsed is formal; approved is standard and okayed is informal."],
    ),
    bq({
      key: "e10a-wc-27",
      difficulty: "advanced",
      prompt:
        "Give two formal alternatives for the informal words 'kids' and 'buy'.",
      answer: text([
        "children and purchase",
        "youngsters and purchase",
        "children and acquire",
      ]),
      finalAnswer: "kids -> children; buy -> purchase",
      steps: [
        ["Identify both informal words: kids and buy.", "Locate the informal vocabulary.", "B1"],
        ["Choose a formal match for kids: children or youngsters.", "Select a formal synonym for the first word.", "M1"],
        ["Choose a formal match for buy: purchase or acquire.", "Select a formal synonym for the second word.", "A1"],
      ],
      notes: ["Any sensible formal synonym is acceptable."],
    }),
    q1(
      "e10a-wc-28",
      "advanced",
      "Which word is loaded in this sentence: 'The so-called expert claimed to know everything'?",
      mcq(
        ["claimed", "everything", "so-called", "know"],
        2,
      ),
      "so-called",
      ["So-called suggests doubt about whether the person is really an expert."],
    ),
    q1(
      "e10a-wc-29",
      "advanced",
      "Which pair of words are ANTONYMS?",
      mcq(
        ["vivid and bright", "ancient and modern", "brave and courageous", "rapid and swift"],
        1,
      ),
      "ancient and modern",
      ["Ancient and modern are opposites; the other pairs are synonyms."],
    ),
    q1(
      "e10a-wc-30",
      "advanced",
      "Replace the vague word in 'The thing works well' with the most precise option.",
      text([
        "machine",
        "device",
        "engine",
        "tool",
      ]),
      "machine",
      ["Any specific noun works; machine, device, engine or tool is more precise than thing."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Collocations and phrasal verbs                                   */
/* ------------------------------------------------------------------ */

const collocations = makeConcept({
  slug: "e10a-collocations",
  title: "Collocations and phrasal verbs",
  summary:
    "Use natural word partnerships such as 'make a decision' and 'heavy rain', and master common phrasal verbs like 'put off' and 'look after'.",
  lesson: {
    objectives: [
      "Recognise and produce common English collocations",
      "Choose the correct verb for a fixed noun phrase",
      "Understand and use common phrasal verbs in context",
      "Avoid unnatural word pairings in writing",
    ],
    explanation: [
      "A collocation is a pair or group of words that naturally go together in English. We say 'make a decision', not 'do a decision'; 'heavy rain', not 'strong rain'; 'fast car', not 'quick car'; 'do homework', not 'make homework'. These partnerships are fixed by usage, and using the wrong partner sounds strange even if the grammar is correct.",
      "Learning collocations as whole chunks is the easiest method. Instead of memorising 'decision' alone, memorise 'make a decision'. Instead of 'mistake', learn 'make a mistake'. Common patterns to learn include verb + noun (take a photo, catch a bus, keep a promise), adjective + noun (strong coffee, fast car) and verb + preposition (depend on, listen to, succeed in).",
      "A phrasal verb is a verb plus one or two small words called particles: look after, give up, put off, turn down, come across. The particle often changes the meaning completely: 'look' means to see, but 'look after' means to take care of. Phrasal verbs are mostly informal and very common in spoken English.",
      "In KCSE questions, you may have to choose the correct verb for a noun (make or do), identify what a phrasal verb means, or spot unnatural collocations. When writing, read each phrase aloud: if it sounds unnatural, check whether English prefers a different partner.",
    ],
    keyFacts: [
      {
        title: "Collocation",
        statement:
          "Words that naturally belong together, such as 'make a decision' and 'heavy rain'.",
      },
      {
        title: "Make or do",
        statement:
          "Use make for creating or producing (make a decision, make progress) and do for tasks (do homework, do exercise).",
      },
      {
        title: "Phrasal verb",
        statement:
          "A verb plus a particle, such as 'put off' (postpone) or 'look after' (take care of).",
      },
      {
        title: "Particles",
        statement:
          "Particles are small words like up, off, out and on that change a verb's meaning.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct verb: The headteacher will ___ a speech at the prize-giving.",
      diagram: phrasalTable,
      steps: [
        "Identify the fixed phrase: a speech is delivered or given, not made or done.",
        "Check the collocation: deliver a speech is the natural partnership.",
        "Write the sentence: 'The headteacher will deliver a speech at the prize-giving.'",
      ],
      answer: "deliver",
    },
    commonMistakes: [
      "Using a grammatically possible but unnatural partner, such as 'do a decision'",
      "Translating collocations from Kiswahili or another language word for word",
      "Confusing phrasal verbs that share a verb, such as look after and look forward to",
      "Forgetting that some phrasal verbs are inseparable, as in 'run out of sugar'",
    ],
    realLifeLink:
      "Phrasal verbs run everyday conversation: 'put off the meeting', 'look after the baby', 'run out of sugar'. Native speakers use them constantly in shops, schools and homes.",
    diagrams: [phrasalTable],
  },
  principles: [
    {
      kind: "definition",
      title: "Collocation",
      statement:
        "A collocation is a natural, fixed combination of words that English speakers expect to hear together.",
    },
    {
      kind: "principle",
      title: "Learn chunks",
      statement:
        "Memorise phrases as whole units — 'make a decision', 'deliver a speech' — rather than isolated words.",
    },
  ],
  questions: [
    q1(
      "e10a-col-01",
      "foundation",
      "Complete the collocation: make a ___.",
      mcq(
        ["homework", "decision", "photo", "bus"],
        1,
      ),
      "decision",
      ["We make a decision; the other partners are wrong (do homework, take a photo, catch a bus)."],
    ),
    q1(
      "e10a-col-02",
      "foundation",
      "Complete the collocation: ___ rain.",
      mcq(
        ["strong", "heavy", "big", "powerful"],
        1,
      ),
      "heavy",
      ["Heavy rain is the fixed collocation; strong rain is unnatural."],
    ),
    q1(
      "e10a-col-03",
      "foundation",
      "Complete the collocation: ___ coffee.",
      mcq(
        ["fast", "quick", "strong", "heavy"],
        2,
      ),
      "strong",
      ["Strong coffee is the natural collocation; fast and quick describe movement."],
    ),
    q1(
      "e10a-col-04",
      "foundation",
      "Complete the collocation: do ___.",
      mcq(
        ["a photo", "a decision", "homework", "a bus"],
        2,
      ),
      "homework",
      ["We do homework; we make a decision, take a photo and catch a bus."],
    ),
    q1(
      "e10a-col-05",
      "foundation",
      "Complete the collocation: take a ___.",
      mcq(
        ["homework", "bus", "photo", "mistake"],
        2,
      ),
      "photo",
      ["Take a photo is the fixed collocation."],
    ),
    q1(
      "e10a-col-06",
      "foundation",
      "Complete the collocation: catch a ___.",
      mcq(
        ["decision", "photo", "bus", "promise"],
        2,
      ),
      "bus",
      ["Catch a bus means to board it in time; the others do not collocate with catch."],
    ),
    q1(
      "e10a-col-07",
      "foundation",
      "Complete the collocation: ___ car.",
      mcq(
        ["quick", "fast", "heavy", "strong"],
        1,
      ),
      "fast",
      ["Fast car is the natural collocation; quick describes actions, not vehicles."],
    ),
    q1(
      "e10a-col-08",
      "foundation",
      "Complete the collocation: keep a ___.",
      mcq(
        ["bus", "photo", "promise", "mistake"],
        2,
      ),
      "promise",
      ["Keep a promise is the fixed collocation; we make a mistake instead."],
    ),
    q1(
      "e10a-col-09",
      "foundation",
      "What does 'look after' mean?",
      mcq(
        ["watch carefully", "take care of", "search for", "clean"],
        1,
      ),
      "take care of",
      ["Look after means to take care of someone or something."],
    ),
    q1(
      "e10a-col-10",
      "foundation",
      "What does 'give up' mean?",
      mcq(
        ["offer something", "stop trying", "hand over", "surrender a prize"],
        1,
      ),
      "stop trying",
      ["Give up means to stop trying or quit an activity."],
    ),
    q1(
      "e10a-col-11",
      "foundation",
      "What does 'put off' mean?",
      mcq(
        ["remove clothing", "postpone", "switch off", "delay waking"],
        1,
      ),
      "postpone",
      ["Put off means to postpone an event to a later time."],
    ),
    q1(
      "e10a-col-12",
      "foundation",
      "What does 'turn down' mean?",
      mcq(
        ["reject or reduce", "turn left", "lower your voice only", "fold down"],
        0,
      ),
      "reject or reduce",
      ["Turn down means to reject an offer or reduce volume, heat or brightness."],
    ),
    q1(
      "e10a-col-13",
      "standard",
      "What does 'come across' mean?",
      mcq(
        ["meet by chance", "cross a road", "communicate", "find a shortcut"],
        0,
      ),
      "meet by chance",
      ["Come across means to find or meet something or someone by chance."],
    ),
    q1(
      "e10a-col-14",
      "standard",
      "What does 'run out of' mean?",
      mcq(
        ["run quickly", "use the last of a supply", "escape", "finish a race"],
        1,
      ),
      "use the last of a supply",
      ["Run out of means to have used all of something, for example sugar or time."],
    ),
    q1(
      "e10a-col-15",
      "standard",
      "What does 'get on with' mean?",
      mcq(
        ["climb onto", "have a good relationship with", "finish work", "argue with"],
        1,
      ),
      "have a good relationship with",
      ["Get on with means to have a friendly relationship with someone."],
    ),
    q1(
      "e10a-col-16",
      "standard",
      "What does 'look forward to' mean?",
      mcq(
        ["watch ahead", "anticipate with pleasure", "search ahead", "hope for the best"],
        1,
      ),
      "anticipate with pleasure",
      ["Look forward to means to wait happily for something expected."],
    ),
    q1(
      "e10a-col-17",
      "standard",
      "If a car 'breaks down', it ___.",
      mcq(
        ["stops working", "crashes", "is sold", "speeds up"],
        0,
      ),
      "stops working",
      ["Break down means to stop working, for machines, or to become upset, for people."],
    ),
    q1(
      "e10a-col-18",
      "standard",
      "A child who 'takes after' her mother ___.",
      mcq(
        ["follows her", "resembles her", "helps her", "argues with her"],
        1,
      ),
      "resembles her",
      ["Take after means to resemble a parent or relative in looks or character."],
    ),
    q1(
      "e10a-col-19",
      "standard",
      "Choose the correct verb: The headteacher will ___ a speech at the prize-giving.",
      mcq(
        ["make", "do", "deliver", "take"],
        2,
      ),
      "deliver",
      ["Deliver a speech is the natural collocation; make and do do not fit."],
    ),
    q1(
      "e10a-col-20",
      "standard",
      "Complete: '___ an effort' uses which verb?",
      mcq(
        ["do", "make", "take", "give"],
        1,
      ),
      "make",
      ["We make an effort; the phrase produces or creates effort."],
    ),
    bq({
      key: "e10a-col-21",
      difficulty: "standard",
      prompt:
        "Give two correct verb + noun collocations, one with 'decision' and one with 'mistake'.",
      answer: text([
        "make a decision, make a mistake",
        "reach a decision, make a mistake",
        "make a decision, commit a mistake",
      ]),
      finalAnswer: "make a decision; make a mistake",
      steps: [
        ["Recall the fixed partners for decision and mistake.", "Identify the natural collocations.", "B1"],
        ["Give one correct collocation for each noun.", "Produce the verb + noun pair for each.", "M1"],
        ["Check that both are natural English: make a decision, make a mistake.", "Verify the pairings sound correct.", "A1"],
      ],
      notes: ["Accept 'reach a decision' and 'commit a mistake' variants."],
    }),
    q1(
      "e10a-col-22",
      "standard",
      "What does 'carry out' mean?",
      mcq(
        ["transport", "perform or execute", "lift", "wear"],
        1,
      ),
      "perform or execute",
      ["Carry out means to perform or complete a plan, experiment or order."],
    ),
    q1(
      "e10a-col-23",
      "standard",
      "What does 'fill in' mean in 'fill in the form'?",
      mcq(
        ["erase", "complete by writing", "throw away", "fold"],
        1,
      ),
      "complete by writing",
      ["Fill in a form means to write the required information in it."],
    ),
    q1(
      "e10a-col-24",
      "standard",
      "What does 'pick up' mean in 'pick up the baby'?",
      mcq(
        ["lift", "drop", "feed", "carry away forever"],
        0,
      ),
      "lift",
      ["Pick up means to lift or collect something; it also means to collect a person or object."],
    ),
    q1(
      "e10a-col-25",
      "advanced",
      "What does 'put up with' mean?",
      mcq(
        ["build with", "tolerate", "argue with", "live near"],
        1,
      ),
      "tolerate",
      ["Put up with means to tolerate or endure something unpleasant."],
    ),
    q1(
      "e10a-col-26",
      "advanced",
      "In 'look up the word in a dictionary', 'look up' means ___.",
      mcq(
        ["watch upward", "search for information", "respect", "repair"],
        1,
      ),
      "search for information",
      ["Look up means to search for information; the particle changes the meaning of look."],
    ),
    q1(
      "e10a-col-27",
      "advanced",
      "What does 'call off' mean in 'the match was called off'?",
      mcq(
        ["start late", "cancel", "shout at", "end early"],
        1,
      ),
      "cancel",
      ["Call off means to cancel an event or arrangement."],
    ),
    q1(
      "e10a-col-28",
      "advanced",
      "Choose the correct phrasal verb: 'The match was ___ because of heavy rain'.",
      mcq(
        ["put off", "called off", "turned down", "run out of"],
        1,
      ),
      "called off",
      ["Called off means cancelled, which fits a match stopped by rain."],
    ),
    bq({
      key: "e10a-col-29",
      difficulty: "advanced",
      prompt:
        "Complete the sentence with the correct phrasal verb and explain its meaning: 'After many years, Wanjiru ___ her old school friend at the market.'",
      answer: text([
        "came across",
        "ran into",
        "bumped into",
      ]),
      finalAnswer:
        "came across (or ran into / bumped into) — meaning met by chance",
      steps: [
        ["The context shows an unplanned meeting after many years.", "Read the situation for clues.", "B1"],
        ["Choose a phrasal verb meaning 'meet by chance': came across, ran into or bumped into.", "Select the phrasal verb that fits the meaning.", "M1"],
        ["Write the completed sentence with the correct verb form.", "Insert the phrasal verb correctly.", "A1"],
      ],
      notes: ["Any of the three phrasal verbs is acceptable."],
    }),
    q1(
      "e10a-col-30",
      "advanced",
      "Which verb collocates with 'progress': make, do or achieve?",
      mcq(
        ["make", "do", "achieve", "take"],
        2,
      ),
      "achieve",
      ["We achieve progress; make progress is also common, but achieve is the strongest formal collocation."],
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const english10ExpandA: StrandSeed = {
  slug: "vocabulary",
  title: "Vocabulary and Word Use",
  subStrands: [
    {
      slug: "word-building",
      title: "Word building",
      description: "Prefixes, suffixes, word-class changes and figurative expressions.",
      concepts: [wordFormation, idiomsProverbs],
    },
    {
      slug: "choosing-words",
      title: "Choosing the right words",
      description:
        "Word choice, connotation, register, collocations and phrasal verbs.",
      concepts: [wordChoice, collocations],
    },
  ],
};
