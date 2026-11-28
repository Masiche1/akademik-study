import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  tenseSim,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 4 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs; describing words. */

type Difficulty = QuestionSeed["difficulty"];

/** Multiple-choice question: 1 mark, or 2 marks (method + answer) when advanced. */
const mc = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  options: string[],
  correct: number,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: mcq(options, correct),
    finalAnswer: options[correct],
    steps:
      difficulty === "advanced"
        ? [
            s("Apply the rule to each part of the sentence", reason, "M1"),
            s(
              options[correct],
              "This is the only option that fits the rule.",
              "A1",
            ),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted spelling or variant. */
const tx = (
  key: string,
  difficulty: Difficulty,
  prompt: string,
  accepted: string[],
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    ...(diagram ? { diagram } : {}),
    answer: text(accepted),
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
  });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const pluralTable = (missing: boolean) =>
  table(
    ["Rule", "Singular", "Plural"],
    [
      ["Add s to most nouns", "book", "books"],
      ["Add es after s, sh, ch, x", "bus", "buses"],
      ["Add es after s, sh, ch, x", "watch", "watches"],
      ["Consonant + y: change y to ies", "baby", "babies"],
      ["Vowel + y: just add s", "boy", "boys"],
      ["Irregular: the word changes", "child", "children"],
      ["Irregular: the word changes", "woman", missing ? "?" : "women"],
      ["Same word for both", "sheep", "sheep"],
    ],
    "Making plurals",
  );

const pronounTable = (missing: boolean) =>
  table(
    [
      "Subject pronoun (does the action)",
      "Object pronoun (receives the action)",
    ],
    [
      ["I", "me"],
      ["you", "you"],
      ["he", "him"],
      ["she", "her"],
      ["it", "it"],
      ["we", missing ? "?" : "us"],
      ["they", "them"],
    ],
    "Personal pronouns",
  );

const presentTable = table(
  ["Tense", "Used for", "Example"],
  [
    [
      "Simple present",
      "Things we do often, and facts",
      "Achieng walks to school every day.",
    ],
    [
      "Present continuous",
      "Things happening now",
      "Achieng is walking to school now.",
    ],
  ],
  "Two present tenses",
);

const pastTable = (missing: boolean) =>
  table(
    ["Rule", "Present", "Past"],
    [
      ["Add ed to most verbs", "walk", "walked"],
      ["Verb ends in e: add d", "bake", "baked"],
      ["Consonant + y: change y to ied", "carry", missing ? "?" : "carried"],
      ["Vowel + y: just add ed", "play", "played"],
      ["Short verb: double the last letter", "stop", "stopped"],
    ],
    "Making the simple past of regular verbs",
  );

const articleTable = table(
  ["Article", "When to use it", "Examples"],
  [
    [
      "a",
      "Before a consonant sound; one thing, not a special one",
      "a book, a goat, a university",
    ],
    [
      "an",
      "Before a vowel sound (a, e, i, o, u sounds)",
      "an egg, an orange, an hour",
    ],
    [
      "the",
      "When we mean a special thing that is known",
      "the sun, the teacher, the bus we took",
    ],
  ],
  "A, an and the",
);

const placeTable = (missing: boolean) =>
  table(
    ["Preposition", "Meaning", "Example"],
    [
      ["in", "inside something", "The pencil is in the bag."],
      ["on", "touching the top of something", "The cup is on the table."],
      ["under", "below something", "The cat sleeps under the bed."],
      ["behind", "at the back of something", "The ball is behind the door."],
      [
        "in front of",
        missing ? "?" : "at the front of something",
        "The teacher stands in front of the class.",
      ],
      [
        "between",
        "in the middle of two things",
        "Juma sits between Faith and Brian.",
      ],
      ["next to", "beside, very close", "The shop is next to the church."],
    ],
    "Prepositions of place",
  );

/* ------------------------------------------------------------------ */
/* 1. Singular and plural nouns                                       */
/* ------------------------------------------------------------------ */

const singularPlural = makeConcept({
  slug: "e4-singular-plural",
  title: "Nouns: singular and plural",
  summary:
    "Change nouns from one to many using the rules for plurals, including words that change completely.",
  lesson: {
    objectives: [
      "Say what a noun is and tell singular from plural",
      "Make plurals by adding s, es or ies",
      "Use common irregular plurals such as children and women",
    ],
    explanation: [
      "A noun is a word that names a person, a place, an animal or a thing. Mama, Kisumu, goat and book are all nouns. A singular noun means one: a book. A plural noun means more than one: books.",
      "Most nouns just add s to make the plural: pen, pens; cup, cups; goat, goats. If the noun ends in s, sh, ch or x, we add es: bus, buses; dish, dishes; watch, watches; box, boxes. This makes the word easy to say.",
      "If a noun ends in a consonant and then y, change the y to ies: baby, babies; story, stories; lady, ladies. If a vowel comes before the y, just add s: boy, boys; day, days; key, keys.",
      "Some plurals are irregular. They change in other ways: child, children; man, men; woman, women; tooth, teeth; foot, feet; mouse, mice. A few words stay the same: sheep and fish. You must learn these by heart.",
    ],
    keyFacts: [
      { title: "Add s", statement: "Most nouns add s: cup, cups." },
      {
        title: "Add es",
        statement: "Nouns ending in s, sh, ch or x add es: dish, dishes.",
      },
      { title: "Consonant and y", statement: "Change y to ies: baby, babies." },
      {
        title: "Irregular plurals",
        statement: "Child becomes children and woman becomes women.",
      },
    ],
    workedExample: {
      problem: "Write the plural of 'story'.",
      diagram: pluralTable(false),
      steps: [
        "'Story' ends in y and the letter before y is a consonant (r).",
        "Change the y to ies.",
      ],
      answer: "stories",
    },
    commonMistakes: [
      "Writing 'childs' or 'mans' instead of children and men",
      "Writing 'babys' instead of babies",
      "Adding s to words that need es, such as 'boxs' instead of boxes",
    ],
    realLifeLink:
      "At the market you ask for two loaves, five mangoes or ten eggs. Using the right plural makes your meaning clear.",
    diagrams: [
      pluralTable(false),
      sentenceSim(["The", "children", "drank", "fresh", "milk."], {
        hint: "Children is the plural of child.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Plural",
      statement:
        "A plural noun names more than one person, place, animal or thing.",
    },
    {
      kind: "convention",
      title: "Plural endings",
      statement:
        "Plurals are made by adding s, es or ies, or by changing the word.",
    },
  ],
  questions: [
    mc(
      "eng4-plural-1",
      "foundation",
      "What is the plural of 'book'?",
      ["book", "books", "bookes", "bookies"],
      1,
      "Most nouns just add s.",
    ),
    mc(
      "eng4-plural-2",
      "foundation",
      "What is the plural of 'child'?",
      ["childs", "childes", "children", "childrens"],
      2,
      "Child is irregular. The plural is children.",
    ),
    mc(
      "eng4-plural-3",
      "standard",
      "What is the plural of 'baby'?",
      ["babys", "babyes", "babiess", "babies"],
      3,
      "The word ends in a consonant and y, so change y to ies.",
    ),
    tx(
      "eng4-plural-4",
      "standard",
      "Use the table. Write the missing plural of 'woman'.",
      ["women", "Women"],
      "women",
      "Woman is irregular. The plural is women.",
      pluralTable(true),
    ),
    mc(
      "eng4-plural-5",
      "standard",
      "Look at the sentence tiles. Which noun is plural?",
      ["children", "milk", "The", "fresh"],
      0,
      "Children means more than one child.",
      sentenceSim(["The", "children", "drank", "fresh", "milk."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "eng4-plural-6",
      "advanced",
      "Which line shows the correct plurals of leaf, tooth and story?",
      [
        "leafs, tooths, storys",
        "leaves, teeth, stories",
        "leaves, tooths, stories",
        "leafs, teeth, storyes",
      ],
      1,
      "Leaf becomes leaves, tooth becomes teeth, and story becomes stories.",
      pluralTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Personal pronouns                                               */
/* ------------------------------------------------------------------ */

const pronouns = makeConcept({
  slug: "e4-personal-pronouns",
  title: "Personal pronouns",
  summary:
    "Use I, you, he, she, it, we, they and me, him, her, us, them in place of nouns.",
  lesson: {
    objectives: [
      "Say what a pronoun is",
      "Use I, you, he, she, it, we and they as subject pronouns",
      "Use me, him, her, us and them as object pronouns",
    ],
    explanation: [
      "A pronoun is a word we use in place of a noun. Instead of saying 'Wanjiru is tired. Wanjiru wants to sleep', we say 'Wanjiru is tired. She wants to sleep.' Pronouns stop us from repeating names again and again.",
      "The pronouns I, you, he, she, it, we and they come before the verb. They tell us who does the action: 'We play football.' 'They sing well.' Use he for a boy or man, she for a girl or woman, and it for an animal or thing.",
      "The pronouns me, you, him, her, it, us and them come after the verb. They tell us who receives the action: 'Mama called me.' 'The teacher thanked them.'",
      "Remember that I is always a capital letter. When you talk about yourself and a friend, say 'Brian and I went home' or 'Mama gave Brian and me some tea.'",
    ],
    keyFacts: [
      {
        title: "Subject pronouns",
        statement: "I, you, he, she, it, we and they do the action.",
      },
      {
        title: "Object pronouns",
        statement: "Me, you, him, her, it, us and them receive the action.",
      },
      {
        title: "He, she, it",
        statement:
          "Use he for a boy, she for a girl, it for a thing or an animal.",
      },
      {
        title: "Capital I",
        statement: "The word I is always written with a capital letter.",
      },
    ],
    workedExample: {
      problem:
        "Replace the names with a pronoun: Otieno and Faith are singing. ___ are singing.",
      diagram: pronounTable(false),
      steps: [
        "Otieno and Faith are two people, so the pronoun must be plural.",
        "They do the action, so we need a subject pronoun.",
      ],
      answer: "They",
    },
    commonMistakes: [
      "Writing 'i' instead of a capital I",
      "Saying 'Me and Brian went home' instead of 'Brian and I went home'",
      "Using he for a girl or she for a boy",
    ],
    realLifeLink:
      "When you tell your family about school, you say 'We played football and the teacher praised us.' Pronouns make your speech smooth.",
    diagrams: [
      pronounTable(false),
      sentenceSim(["Mama", "gave", "us", "hot", "porridge."], {
        hint: "Us comes after the verb gave.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Pronoun",
      statement: "A pronoun is a word used in place of a noun.",
    },
    {
      kind: "convention",
      title: "Subject and object",
      statement:
        "Subject pronouns come before the verb. Object pronouns come after it.",
    },
  ],
  questions: [
    mc(
      "eng4-pron-1",
      "foundation",
      "Choose the pronoun for 'Wanjiru': ___ is singing.",
      ["He", "It", "She", "They"],
      2,
      "Wanjiru is one girl, so we use she.",
    ),
    mc(
      "eng4-pron-2",
      "foundation",
      "Choose the correct word: The teacher called ___.",
      ["I", "me", "we", "they"],
      1,
      "The pronoun after the verb is an object pronoun: me.",
    ),
    tx(
      "eng4-pron-3",
      "standard",
      "Use the table. Write the missing object pronoun for 'we'.",
      ["us", "Us"],
      "us",
      "The object pronoun for we is us.",
      pronounTable(true),
    ),
    mc(
      "eng4-pron-4",
      "standard",
      "Read the talk. Which highlighted word is an object pronoun?",
      ["them", "We", "I", "They"],
      0,
      "Them receives the action of the verb 'help'.",
      passage(
        "dialogue",
        [
          "Atieno: [We] are going to the river.",
          "Juma: Can [I] come with you?",
          "Atieno: Yes. Mama says we must help [them] carry the water.",
          "Juma: [They] are very kind to us.",
        ],
        { title: "After school" },
      ),
    ),
    mc(
      "eng4-pron-5",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      [
        "Mama gave us hot porridge.",
        "Mama gave we hot porridge.",
        "Us gave Mama hot porridge.",
        "Mama hot gave us porridge.",
      ],
      0,
      "The subject Mama comes first, then the verb, then the object pronoun us.",
      sentenceSim(["Mama", "gave", "us", "hot", "porridge."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "eng4-pron-6",
      "advanced",
      "Choose the sentence that uses pronouns correctly.",
      [
        "Me and Brian saw she at the market.",
        "Brian and I saw her at the market.",
        "Brian and me saw she at the market.",
        "I and Brian saw her at the market, and they waved to we.",
      ],
      1,
      "Brian and I is the subject. Her is the object. Other options use the wrong forms.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Simple present and present continuous                           */
/* ------------------------------------------------------------------ */

const presentTenses = makeConcept({
  slug: "e4-present-tenses",
  title: "Simple present and present continuous",
  summary:
    "Talk about habits and facts with the simple present, and about actions happening now with the present continuous.",
  lesson: {
    objectives: [
      "Use the simple present for habits and facts",
      "Add s or es to the verb with he, she, it and single names",
      "Use am, is or are with an -ing verb for things happening now",
    ],
    explanation: [
      "A verb is a word that tells what someone does. The simple present tense tells about things that happen often or are always true: 'Achieng walks to school every day.' 'The sun rises in the east.' Words such as always, every day and often go with this tense.",
      "With I, you, we and they, the verb stays as it is: 'We walk to school.' With he, she, it or one name, we add s or es: 'Achieng walks.' 'He watches the match.' If the verb ends in consonant and y, change y to ies: 'She studies.'",
      "The present continuous tense tells about something happening now. It uses am, is or are with the -ing form of the verb: 'I am reading.' 'Achieng is walking.' 'The pupils are playing.' Words such as now and at the moment go with this tense.",
      "Use I with am, he, she, it and one name with is, and you, we, they and plural names with are. Use the tool below to change the person and see how the verb changes.",
    ],
    keyFacts: [
      {
        title: "Simple present",
        statement: "Used for habits and facts: She walks to school every day.",
      },
      {
        title: "Add s",
        statement: "With he, she, it and one name, add s or es to the verb.",
      },
      {
        title: "Present continuous",
        statement: "Used for actions happening now: She is walking.",
      },
      {
        title: "Am, is, are",
        statement: "I am, he or she is, we or they are.",
      },
    ],
    workedExample: {
      problem: "Complete the sentence: The pupils ___ in the field now.",
      diagram: presentTable,
      steps: [
        "The word 'now' tells us the action is happening at this moment.",
        "Use the present continuous: are plus the -ing verb.",
        "The subject 'pupils' is plural, so we use are.",
      ],
      answer: "are playing",
    },
    commonMistakes: [
      "Forgetting the s: 'Achieng walk to school every day'",
      "Leaving out am, is or are: 'She walking now'",
      "Using is with a plural subject: 'The pupils is playing'",
    ],
    realLifeLink:
      "You use the simple present to say 'I wake up at six every day' and the present continuous to say 'I am doing my homework now.'",
    diagrams: [
      presentTable,
      tenseSim(
        { base: "play", past: "played", participle: "played" },
        "Achieng",
        "simplePresent",
        { rest: "netball every Friday" },
      ),
      tenseSim(
        { base: "play", past: "played", participle: "played" },
        "Achieng",
        "presentContinuous",
        { rest: "netball now" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Simple present",
      statement:
        "The simple present shows habits and facts. With he, she, it add s or es.",
    },
    {
      kind: "convention",
      title: "Present continuous",
      statement:
        "The present continuous uses am, is or are with the -ing form.",
    },
  ],
  questions: [
    mc(
      "eng4-present-1",
      "foundation",
      "Choose the correct verb: Achieng ___ to school every day.",
      ["walk", "walking", "walks", "are walking"],
      2,
      "With one name in the simple present, add s.",
    ),
    mc(
      "eng4-present-2",
      "foundation",
      "Choose the correct words: The pupils ___ in the field now.",
      ["is playing", "play", "plays", "are playing"],
      3,
      "Now shows the present continuous, and pupils is plural.",
    ),
    mc(
      "eng4-present-3",
      "standard",
      "Look at the timeline. Choose the verb that completes the sentence: Kamau ___ a book every evening.",
      ["reads", "read", "is reading", "reading"],
      0,
      "Every evening is a habit, so we use the simple present with s.",
      tenseSim(
        { base: "read", past: "read", participle: "read" },
        "Kamau",
        "simplePresent",
        { rest: "a book every evening", interactive: false, hideResult: true },
      ),
    ),
    tx(
      "eng4-present-4",
      "standard",
      "Look at the timeline. Write the missing words: The girls ___ a letter now.",
      ["are writing", "Are writing"],
      "are writing",
      "The girls is plural, now shows the present continuous: are plus writing.",
      tenseSim(
        { base: "write", past: "wrote", participle: "written" },
        "The girls",
        "presentContinuous",
        {
          rest: "a letter now",
          plural: true,
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    mc(
      "eng4-present-5",
      "standard",
      "Which sentence is in the present continuous tense?",
      [
        "Mama cooks ugali every day.",
        "Mama is cooking ugali now.",
        "Mama cooked ugali yesterday.",
        "Mama will cook ugali tomorrow.",
      ],
      1,
      "Is plus cooking shows an action happening now.",
    ),
    mc(
      "eng4-present-6",
      "advanced",
      "Look at the timeline. Choose the words that fill both gaps: Right now I ___ for a test, but my sister usually ___ in the evening.",
      [
        "am studying ... studies",
        "study ... is studying",
        "am studying ... is studying",
        "studies ... study",
      ],
      0,
      "Right now needs am studying. Usually needs the simple present, and sister takes studies.",
      tenseSim(
        { base: "study", past: "studied", participle: "studied" },
        "I",
        "presentContinuous",
        { rest: "for a test", interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Simple past of regular verbs                                    */
/* ------------------------------------------------------------------ */

const regularPast = makeConcept({
  slug: "e4-regular-past",
  title: "Simple past of regular verbs",
  summary:
    "Tell about finished actions by adding ed, d or ied to regular verbs, and use did not for negatives.",
  lesson: {
    objectives: [
      "Use the simple past for actions that are finished",
      "Spell the past of regular verbs correctly",
      "Make a negative with did not and the base verb",
    ],
    explanation: [
      "The simple past tense tells about actions that finished in the past. Words such as yesterday, last week and long ago go with it. 'Otieno washed the cups yesterday.'",
      "Regular verbs make the past by adding ed: walk, walked; jump, jumped; cook, cooked. If the verb already ends in e, add only d: bake, baked; dance, danced. If the verb ends in consonant and y, change y to ied: carry, carried; study, studied. If a vowel comes before the y, just add ed: play, played.",
      "Short verbs with one vowel and one consonant at the end usually double the last letter before ed: stop, stopped; plan, planned; clap, clapped.",
      "To say what did not happen, use did not and the base verb, without ed: 'Mercy did not walk to school.' We do not say 'did not walked'. The word did already shows the past.",
    ],
    keyFacts: [
      {
        title: "Add ed",
        statement: "Most regular verbs add ed: cook, cooked.",
      },
      { title: "Ends in e", statement: "Add only d: bake, baked." },
      {
        title: "Consonant and y",
        statement: "Change y to ied: carry, carried.",
      },
      {
        title: "Did not",
        statement: "Use did not plus the base verb: did not walk.",
      },
    ],
    workedExample: {
      problem: "Write the past of 'carry'.",
      diagram: pastTable(false),
      steps: ["'Carry' ends in a consonant (r) and y.", "Change the y to ied."],
      answer: "carried",
    },
    commonMistakes: [
      "Writing 'carryed' instead of carried",
      "Writing 'stoped' instead of stopped",
      "Saying 'did not walked' instead of 'did not walk'",
    ],
    realLifeLink:
      "When you tell your friends what you did at the weekend, you use the simple past: 'I visited my grandmother and helped her cook.'",
    diagrams: [
      pastTable(false),
      tenseSim(
        { base: "cook", past: "cooked", participle: "cooked" },
        "Mama",
        "simplePast",
        { rest: "rice yesterday" },
      ),
      tenseSim(
        { base: "cook", past: "cooked", participle: "cooked" },
        "Mama",
        "simplePast",
        { rest: "rice yesterday", negative: true },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Regular past",
      statement: "Regular verbs form the simple past by adding ed, d or ied.",
    },
    {
      kind: "convention",
      title: "Did not",
      statement: "After did not, the main verb stays in its base form.",
    },
  ],
  questions: [
    mc(
      "eng4-past-1",
      "foundation",
      "What is the simple past of 'jump'?",
      ["jumping", "jumps", "jumpd", "jumped"],
      3,
      "Regular verbs add ed.",
    ),
    mc(
      "eng4-past-2",
      "foundation",
      "Choose the correct word: Yesterday we ___ football.",
      ["play", "played", "plays", "playing"],
      1,
      "Yesterday shows the past, so add ed.",
    ),
    tx(
      "eng4-past-3",
      "standard",
      "Use the table. Write the missing past of 'carry'.",
      ["carried", "Carried"],
      "carried",
      "Change the y to ied.",
      pastTable(true),
    ),
    mc(
      "eng4-past-4",
      "standard",
      "Look at the timeline. Choose the missing verb: Otieno ___ the cups yesterday.",
      ["washes", "washed", "washing", "wash"],
      1,
      "Yesterday shows the past tense. Wash adds ed.",
      tenseSim(
        { base: "wash", past: "washed", participle: "washed" },
        "Otieno",
        "simplePast",
        { rest: "the cups yesterday", interactive: false, hideResult: true },
      ),
    ),
    mc(
      "eng4-past-5",
      "standard",
      "Look at the timeline. Choose the words that complete the sentence: Mercy ___ to school on Monday because she was sick.",
      ["did not walked", "did not walk", "not walked", "does not walk"],
      1,
      "After did not, the verb stays in its base form: walk.",
      tenseSim(
        { base: "walk", past: "walked", participle: "walked" },
        "Mercy",
        "simplePast",
        {
          rest: "to school on Monday because she was sick",
          negative: true,
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    mc(
      "eng4-past-6",
      "advanced",
      "Which sentence has all the past verbs spelt correctly?",
      [
        "Baraka stoped, tryed and planed the game.",
        "Baraka stopped, tried and planned the game.",
        "Baraka stopped, tryed and planed the game.",
        "Baraka stoped, tried and planned the game.",
      ],
      1,
      "Stop and plan double the last letter. Try changes y to ied.",
      pastTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Adjectives and articles                                         */
/* ------------------------------------------------------------------ */

const adjectivesArticles = makeConcept({
  slug: "e4-adjectives-articles",
  title: "Adjectives and the articles a, an and the",
  summary: "Describe nouns with adjectives and choose a, an or the correctly.",
  lesson: {
    objectives: [
      "Find adjectives that describe nouns",
      "Use a before consonant sounds and an before vowel sounds",
      "Use the for a special thing",
    ],
    explanation: [
      "An adjective is a describing word. It tells us more about a noun: a tall girl, a red bus, three mangoes, a sweet orange. Adjectives tell us what kind, how many or which one. They usually come before the noun.",
      "An adjective can also come after the verb is or are: 'The market is busy.' 'The mangoes are ripe.' When you write, use adjectives to make your sentences more interesting: not just 'a house' but 'a big white house'.",
      "A, an and the are called articles. Use a before a word that begins with a consonant sound: a goat, a book, a university. Use an before a word that begins with a vowel sound: an egg, an orange, an hour. Listen to the sound, not the letter. Hour starts with the sound of o, so we say an hour.",
      "Use the when you mean a special thing that both the speaker and the listener know: 'The teacher is here.' 'The sun is hot.' Use a or an when you talk about any one thing: 'I saw a bird.' 'The bird was blue.'",
    ],
    keyFacts: [
      {
        title: "Adjective",
        statement: "A describing word that tells more about a noun: a big dog.",
      },
      { title: "A", statement: "Use a before a consonant sound: a goat." },
      { title: "An", statement: "Use an before a vowel sound: an egg." },
      {
        title: "The",
        statement: "Use the for a special thing we already know about.",
      },
    ],
    workedExample: {
      problem: "Choose a or an: ___ orange.",
      diagram: articleTable,
      steps: [
        "'Orange' begins with the vowel sound o.",
        "Before a vowel sound we use an.",
      ],
      answer: "an orange",
    },
    commonMistakes: [
      "Writing 'a egg' or 'a orange'",
      "Writing 'a hour' because hour begins with the letter h; it begins with a vowel sound",
      "Using the before every noun, even when we mean any one thing",
    ],
    realLifeLink:
      "When you describe a market, you can say 'a busy market with red tomatoes, green cabbages and an old woman selling sweet bananas.'",
    diagrams: [
      articleTable,
      img(
        LANG_IMG.market,
        "A busy Kenyan market with stalls of fruit and vegetables",
        "A busy market is full of things to describe.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Adjective",
      statement: "An adjective is a word that describes a noun.",
    },
    {
      kind: "convention",
      title: "A and an",
      statement: "Use a before a consonant sound and an before a vowel sound.",
    },
  ],
  questions: [
    mc(
      "eng4-adj-1",
      "foundation",
      "Which word is the adjective in: The tall girl sang.",
      ["girl", "sang", "tall", "The"],
      2,
      "Tall describes the noun girl.",
    ),
    mc(
      "eng4-adj-2",
      "foundation",
      "Choose a or an: ___ egg.",
      ["a", "an", "the", "some"],
      1,
      "Egg begins with a vowel sound, so we use an.",
    ),
    mc(
      "eng4-adj-3",
      "standard",
      "Look at the picture of the market. Which sentence uses an adjective to describe it?",
      [
        "The market is busy.",
        "People shop in the market.",
        "Traders sell fruit.",
        "We went to the market.",
      ],
      0,
      "Busy describes the noun market.",
      img(
        LANG_IMG.market,
        "A busy Kenyan market with stalls of fruit and vegetables",
      ),
    ),
    mc(
      "eng4-adj-4",
      "standard",
      "Read the story. Which highlighted words are adjectives?",
      [
        "red and sweet",
        "tomatoes and bananas",
        "Mama and market",
        "bought and carried",
      ],
      0,
      "Red and sweet describe the nouns tomatoes and bananas.",
      passage(
        "prose",
        [
          "Mama went to the market. She bought [red] tomatoes and [sweet] bananas. Then she carried them home in a big basket.",
        ],
        { title: "Mama at the market" },
      ),
    ),
    tx(
      "eng4-adj-5",
      "standard",
      "Write a or an: I ate ___ apple for lunch.",
      ["an", "An"],
      "an",
      "Apple begins with a vowel sound.",
    ),
    mc(
      "eng4-adj-6",
      "advanced",
      "Use the table. Which sentence has all the articles correct?",
      [
        "I saw a elephant and an hour passed.",
        "I saw an elephant and a hour passed.",
        "I saw an elephant and an hour passed.",
        "I saw a elephant and a hour passed.",
      ],
      2,
      "Elephant and hour both begin with vowel sounds, so both need an.",
      articleTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Prepositions of place                                           */
/* ------------------------------------------------------------------ */

const prepositions = makeConcept({
  slug: "e4-prepositions-place",
  title: "Prepositions of place",
  summary:
    "Say where things are using in, on, under, behind, in front of, between and next to.",
  lesson: {
    objectives: [
      "Say what a preposition of place does",
      "Use in, on, under, behind, in front of, between and next to",
      "Describe where things are in a classroom or a picture",
    ],
    explanation: [
      "A preposition of place tells us where something is. It shows how one thing is placed in relation to another. 'The book is on the table.' 'On' tells us where the book is.",
      "In means inside something: the pencil is in the bag. On means touching the top of something: the cup is on the table. Under means below something: the cat is under the bed. Behind means at the back of something: the ball is behind the door.",
      "In front of means at the front of something: the teacher stands in front of the class. Between is used for the middle of two things: Juma sits between Faith and Brian. Next to means beside, very close: the shop is next to the church.",
      "A good way to learn these words is to use real things around you. Put a pencil in your bag, on your desk, under your book. Then say a sentence about where it is.",
    ],
    keyFacts: [
      { title: "In", statement: "Inside something: in the bag." },
      {
        title: "On and under",
        statement:
          "On is the top; under is below: on the table, under the table.",
      },
      {
        title: "Behind and in front of",
        statement: "Behind is at the back; in front of is at the front.",
      },
      {
        title: "Between and next to",
        statement: "Between is in the middle of two; next to is beside.",
      },
    ],
    workedExample: {
      problem: "Complete: Juma sits ___ Faith and Brian.",
      diagram: placeTable(false),
      steps: [
        "Juma is in the middle of two people.",
        "The preposition for the middle of two is between.",
      ],
      answer: "between",
    },
    commonMistakes: [
      "Using on when you mean in: 'The pencil is on the bag' when it is inside",
      "Using between with only one thing",
      "Writing 'infront' as one word instead of in front of",
    ],
    realLifeLink:
      "You use these words to give directions at school: 'The library is next to the staffroom, behind the field.'",
    diagrams: [
      placeTable(false),
      img(
        LANG_IMG.readingTree,
        "Children reading under a tree",
        "The children are reading under a tree.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Preposition of place",
      statement: "A preposition of place tells where something is.",
    },
  ],
  questions: [
    mc(
      "eng4-prep-1",
      "foundation",
      "Choose the correct word: The cup is ___ the table.",
      ["in", "under", "on", "between"],
      2,
      "On means touching the top of something.",
    ),
    mc(
      "eng4-prep-2",
      "foundation",
      "Choose the correct word: The pencil is ___ the bag.",
      ["in", "on", "behind", "between"],
      0,
      "In means inside something.",
    ),
    mc(
      "eng4-prep-3",
      "standard",
      "Look at the picture. Where are the children reading?",
      ["in a tree", "under a tree", "behind a house", "between two cars"],
      1,
      "They sit below the branches, so they are under a tree.",
      img(LANG_IMG.readingTree, "Children reading under a tree"),
    ),
    tx(
      "eng4-prep-4",
      "standard",
      "Use the table. Write what 'in front of' means in the missing box: at the ___ of something.",
      ["front", "Front"],
      "front",
      "In front of means at the front of something.",
      placeTable(true),
    ),
    mc(
      "eng4-prep-5",
      "standard",
      "Read the notice. Where is the library?",
      [
        "behind the field",
        "in front of the field",
        "between two shops",
        "on the field",
      ],
      0,
      "The notice says the library is behind the field.",
      passage(
        "notice",
        [
          "School Library",
          "The library is next to the staffroom and behind the field.",
          "Please walk quietly.",
        ],
        { title: "Notice" },
      ),
    ),
    mc(
      "eng4-prep-6",
      "advanced",
      "Faith sits next to Juma. Brian sits on the other side of Juma. Which sentence is correct?",
      [
        "Juma sits between Faith and Brian.",
        "Faith sits between Juma and Brian.",
        "Brian sits between Faith and Juma.",
        "Juma sits behind Faith and Brian.",
      ],
      0,
      "Juma is in the middle of Faith and Brian, so we use between.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar4: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description: "Singular and plural nouns, and personal pronouns.",
      concepts: [singularPlural, pronouns],
    },
    {
      slug: "verbs",
      title: "Verbs",
      description:
        "The simple present, the present continuous and the simple past of regular verbs.",
      concepts: [presentTenses, regularPast],
    },
    {
      slug: "describing-words",
      title: "Describing words",
      description:
        "Adjectives, the articles a, an and the, and prepositions of place.",
      concepts: [adjectivesArticles, prepositions],
    },
  ],
};
