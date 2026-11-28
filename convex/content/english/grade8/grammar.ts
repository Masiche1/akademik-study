import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import type { StrandSeed } from "../../types.ts";
import {
  LANG_IMG,
  flow,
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

/* KICD Grade 8 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs; adjectives, adverbs and sentences. */

type Level = "foundation" | "standard";

/** One-mark question. */
const qa = (
  key: string,
  difficulty: Level,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    answer,
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
    ...(diagram ? { diagram } : {}),
  });

/** Two-mark advanced question: one method mark and one answer mark. */
const qb = (
  key: string,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  method: [string, string],
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty: "advanced",
    prompt,
    answer,
    finalAnswer,
    steps: [s(method[0], method[1], "M1"), s(finalAnswer, reason, "A1")],
    ...(diagram ? { diagram } : {}),
  });

const RUN_NOW = { interactive: false, hideResult: true } as const;

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const collectiveTable = (missing: boolean) =>
  table(
    ["Group of", "Collective noun", "Example"],
    [
      ["Cattle", "herd", "a herd of cattle"],
      ["Sheep or birds", "flock", "a flock of sheep"],
      ["Bees", missing ? "?" : "swarm", "a swarm of bees"],
      ["Lions", "pride", "a pride of lions"],
      ["Fish", "school", "a school of fish"],
      ["Players", "team", "a team of players"],
    ],
    "Collective nouns",
  );

const compoundTable = table(
  ["Kind", "How it is written", "Examples"],
  [
    ["Closed", "One word", "classroom, headmaster, sunrise, football"],
    [
      "Hyphenated",
      "Joined with a hyphen",
      "mother-in-law, merry-go-round, brother-in-law",
    ],
    ["Open", "Two separate words", "post office, police station, ice cream"],
  ],
  "Compound nouns",
);

const savannaPassage = passage(
  "prose",
  [
    "At sunrise, a [herd] of elephants walked slowly to the river in Tsavo, while a [flock] of weaver birds chattered in an acacia tree. Nearby, a [swarm] of bees buzzed around a hive, and a [team] of rangers watched quietly from the Land Rover.",
  ],
  { title: "Morning in Tsavo", source: "Original passage" },
);

const pronounTable = (missing: boolean) =>
  table(
    ["", "Near the speaker", "Far from the speaker"],
    [
      ["Singular", "this", "that"],
      ["Plural", "these", missing ? "?" : "those"],
    ],
    "Demonstrative pronouns",
  );

const reflexiveTable = table(
  ["Subject", "Reflexive pronoun", "Example"],
  [
    ["I", "myself", "I taught myself to cycle."],
    ["you (one person)", "yourself", "Be careful or you will hurt yourself."],
    [
      "he / she / it",
      "himself / herself / itself",
      "Wanjiru made herself a cup of tea.",
    ],
    ["we", "ourselves", "We enjoyed ourselves at the show."],
    ["you (many people)", "yourselves", "Help yourselves to the mandazi."],
    ["they", "themselves", "The boys dressed themselves."],
  ],
  "Reflexive pronouns",
);

const auxiliaryTable = (missing: boolean) =>
  table(
    ["Auxiliary", "Forms", "Main jobs"],
    [
      [
        "be",
        "am, is, are, was, were, been",
        "Continuous tenses and the passive",
      ],
      [
        "do",
        "do, does, did",
        missing ? "?" : "Questions and negatives in the simple tenses",
      ],
      ["have", "have, has, had", "Perfect tenses"],
    ],
    "The primary auxiliary verbs",
  );

const irregularTable = (missing: boolean) =>
  table(
    ["Base verb", "Simple present (he/she)", "Simple past"],
    [
      ["study", "studies", "studied"],
      ["write", "writes", missing ? "?" : "wrote"],
      ["buy", "buys", "bought"],
      ["go", "goes", "went"],
      ["watch", "watches", "watched"],
    ],
    "Present and past forms",
  );

const comparisonTable = (missing: boolean) =>
  table(
    ["Adjective", "Comparative", "Superlative"],
    [
      ["tall", "taller", "tallest"],
      ["beautiful", "more beautiful", "most beautiful"],
      ["good", "better", "best"],
      ["bad", "worse", missing ? "?" : "worst"],
      ["far", "farther", "farthest"],
    ],
    "Degrees of comparison",
  );

const adjectiveOrderFlow = (missing: boolean) =>
  flow(
    "Order of adjectives before a noun",
    [
      ["Opinion", "What you think: lovely, delicious, ugly.", "heart"],
      ["Size", "How big or small: large, tiny, tall.", "ruler"],
      ["Age", "How old or new: old, young, new.", "timer"],
      missing
        ? ["?"]
        : ["Colour", "What colour it is: red, green, brown.", "flower"],
      ["Origin", "Where it comes from: Kenyan, Kikuyu, Swahili.", "globe"],
      ["Material", "What it is made of: wooden, cotton, plastic.", "box"],
    ],
    { caption: "Example: a lovely big old brown Kenyan wooden stool." },
  );

const adverbTable = (missing: boolean) =>
  table(
    ["Kind of adverb", "Question it answers", "Example"],
    [
      ["Manner", "How?", "slowly, carefully, loudly"],
      ["Time", "When?", "yesterday, soon, today"],
      ["Place", "Where?", missing ? "?" : "outside, here, nearby"],
      ["Frequency", "How often?", "always, never, often"],
      ["Degree", "How much?", "very, quite, too"],
    ],
    "Kinds of adverbs",
  );

const conjunctionTable = table(
  ["Conjunction", "Job", "Example"],
  [
    ["and", "Adds an idea", "Mama cooked, and Baba washed the dishes."],
    ["but / yet", "Shows contrast", "I was tired, but I finished my homework."],
    ["or", "Shows a choice", "We can walk, or we can take a matatu."],
    ["so", "Shows a result", "It rained, so we stayed indoors."],
    ["for", "Gives a reason", "She smiled, for she had won."],
    ["nor", "Joins two negatives", "He did not call, nor did he write."],
  ],
  "Joining words for compound sentences",
);

/* ------------------------------------------------------------------ */
/* 1. Compound and collective nouns                                   */
/* ------------------------------------------------------------------ */

const compoundCollective = makeConcept({
  slug: "e8-compound-collective-nouns",
  title: "Compound and collective nouns",
  summary:
    "Recognise nouns made of two words, and use the right collective noun for a group of people, animals or things.",
  lesson: {
    objectives: [
      "Identify and write closed, hyphenated and open compound nouns",
      "Use collective nouns for groups of animals, people and things",
      "Use collective nouns correctly in sentences",
    ],
    explanation: [
      "A compound noun is a noun made from two or more words that work together as one name. Examples are classroom (class + room), headmaster (head + master) and sunrise (sun + rise). The new word often has a meaning that is a little different from its parts. A football is not just any ball on a foot, but a particular game ball.",
      "Compound nouns are written in three ways. Closed compounds are one word, such as football and sunrise. Hyphenated compounds use a hyphen, such as mother-in-law and merry-go-round. Open compounds are two separate words, such as post office and police station. When you are not sure how to write one, check a dictionary, because the rules are not always regular.",
      "A collective noun is a name for a group of people, animals or things taken together. We speak of a herd of cattle, a flock of sheep, a swarm of bees, a pride of lions and a school of fish. People have collective nouns too: a team of players, a choir of singers, a class of pupils and a crowd of spectators.",
      "A collective noun is usually followed by 'of' and the name of the members. When the group acts as one unit, we use a singular verb: The team is ready. When we are thinking of the members acting separately, British English also allows a plural verb: The team are arguing about their kits. Choose the collective noun that fits the group exactly. A swarm of cattle is wrong because swarms belong to insects.",
    ],
    keyFacts: [
      {
        title: "Compound noun",
        statement:
          "Two or more words joined to name one thing: closed, hyphenated or open.",
      },
      {
        title: "Collective noun",
        statement: "The name of a group: a herd of cattle, a team of players.",
      },
      {
        title: "Fixed partners",
        statement:
          "Each group of animals has its own collective noun: pride (lions), swarm (bees), school (fish).",
      },
      {
        title: "Agreement",
        statement:
          "A group acting as one takes a singular verb: The choir sings well.",
      },
    ],
    workedExample: {
      problem:
        "Underline the compound noun and the collective noun: 'The headmaster thanked the team of volunteers.'",
      diagram: compoundTable,
      steps: [
        "Look for a noun made of two words: head + master gives headmaster, a closed compound noun.",
        "Look for a noun naming a group: team of volunteers. 'Team' is the collective noun.",
      ],
      answer: "Compound noun: headmaster. Collective noun: team.",
    },
    commonMistakes: [
      "Writing a hyphenated or open compound as one word, or the other way round",
      "Using the wrong group word, such as a flock of lions instead of a pride of lions",
      "Forgetting that a group acting as one unit takes a singular verb",
    ],
    realLifeLink:
      "News reports, school notices and nature programmes use these nouns daily: a herd of elephants in Amboseli, the school choir, a bus stop.",
    diagrams: [
      compoundTable,
      collectiveTable(false),
      img(
        LANG_IMG.savanna,
        "Wild animals on the Kenyan savanna",
        "Animals in a group have special collective nouns.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Compound noun",
      statement:
        "A compound noun is made of two or more words that together name one person, place or thing.",
    },
    {
      kind: "definition",
      title: "Collective noun",
      statement:
        "A collective noun names a group of people, animals or things as one unit.",
    },
  ],
  questions: [
    qa(
      "eng8-noun-1",
      "foundation",
      "Which of these is a compound noun?",
      mcq(["football", "quickly", "beautiful", "running"], 0),
      "football",
      "Foot + ball join to name one thing, so it is a compound noun.",
    ),
    qa(
      "eng8-noun-2",
      "foundation",
      "Complete with a collective noun: a ___ of lions.",
      text(["pride", "a pride"]),
      "pride",
      "A group of lions is called a pride.",
    ),
    qa(
      "eng8-noun-3",
      "standard",
      "Use the table. What is the collective noun for bees?",
      mcq(["herd", "flock", "swarm", "school"], 2),
      "swarm",
      "A group of bees is a swarm.",
      collectiveTable(true),
    ),
    qa(
      "eng8-noun-4",
      "standard",
      "Which of these is an open compound noun, written as two separate words?",
      mcq(["classroom", "headmaster", "sunrise", "post office"], 3),
      "post office",
      "Post office is one thing named by two separate words.",
      compoundTable,
    ),
    qa(
      "eng8-noun-5",
      "standard",
      "Read the passage. What is the collective noun used for the rangers?",
      mcq(["herd", "flock", "swarm", "team"], 3),
      "team",
      "The passage says 'a team of rangers'.",
      savannaPassage,
    ),
    qb(
      "eng8-noun-6",
      "Which sentence contains both a compound noun and a collective noun?",
      mcq(
        [
          "The teacher praised the pupils quickly.",
          "The flock of birds flew fast.",
          "The headmaster praised the team of pupils.",
          "She sang a beautiful song.",
        ],
        2,
      ),
      "The headmaster praised the team of pupils.",
      [
        "Check each sentence for a two-part noun",
        "Headmaster is a compound noun.",
      ],
      "Team of pupils is also a collective noun. The other sentences have only one or none of these.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Reflexive, demonstrative and indefinite pronouns                */
/* ------------------------------------------------------------------ */

const pronounsConcept = makeConcept({
  slug: "e8-reflexive-demonstrative-indefinite-pronouns",
  title: "Reflexive, demonstrative and indefinite pronouns",
  summary:
    "Choose the correct pronoun when the doer is also the receiver, when pointing at things, and when the person or thing is not named.",
  lesson: {
    objectives: [
      "Use reflexive pronouns such as herself and ourselves correctly",
      "Use this, that, these and those to point at near and far things",
      "Identify and use indefinite pronouns such as someone and everybody",
    ],
    explanation: [
      "A reflexive pronoun ends in -self or -selves and refers back to the subject of the sentence. Wanjiru cut herself means that Wanjiru is both the doer and the receiver of the action. The forms are myself, yourself, himself, herself, itself, ourselves, yourselves and themselves. Forms such as hisself and theirselves do not exist in standard English.",
      "Reflexive pronouns can also add emphasis: The principal herself opened the new library. Here, herself stresses that the principal did it personally. If you remove an emphatic reflexive pronoun, the sentence still makes sense. Remember that a reflexive pronoun needs a subject to refer to. We do not say 'Kamau and myself went home'; we say 'Kamau and I went home'.",
      "Demonstrative pronouns point at things. This and these refer to things that are near the speaker; that and those refer to things that are far away. This and that are singular, and these and those are plural. This is my pen. Those are your books on the far shelf. Demonstratives can stand alone as pronouns, or come before a noun as determiners.",
      "Indefinite pronouns refer to people or things without naming them exactly. Examples are someone, anyone, everybody, nobody, something, nothing, all, some, few, many, each and none. Words ending in -one and -body take singular verbs: Everybody is here. Nobody was late.",
    ],
    keyFacts: [
      {
        title: "Reflexive",
        statement:
          "Ends in -self or -selves and points back to the subject: She taught herself.",
      },
      {
        title: "Demonstrative",
        statement: "this and these (near), that and those (far).",
      },
      {
        title: "Indefinite",
        statement:
          "Does not name the person or thing: someone, nobody, everything.",
      },
      {
        title: "No such words",
        statement: "Hisself, theirselves and ourself are wrong.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct pronoun: 'The boys enjoyed ___ at the football match.'",
      diagram: reflexiveTable,
      steps: [
        "The subject is 'the boys', which means 'they'.",
        "The boys are also the ones enjoying, so we need a reflexive pronoun.",
        "The reflexive form for 'they' is themselves.",
      ],
      answer: "themselves",
    },
    commonMistakes: [
      "Writing hisself, theirselves or ourself",
      "Using myself instead of I or me: 'Kamau and myself' should be 'Kamau and I'",
      "Using this or that for plural things instead of these or those",
    ],
    realLifeLink:
      "You use these pronouns when you say 'Help yourselves to the food', 'Those shoes are mine' and 'Nobody is at home'.",
    diagrams: [
      reflexiveTable,
      pronounTable(false),
      sentenceSim(["The", "pupils", "taught", "themselves", "to", "swim."], {
        hint: "Put the words in order to make a sentence.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Reflexive agreement",
      statement:
        "A reflexive pronoun must match its subject in person and number.",
    },
    {
      kind: "convention",
      title: "Near and far",
      statement:
        "Use this or these for near things and that or those for far things.",
    },
  ],
  questions: [
    qa(
      "eng8-pron-1",
      "foundation",
      "Choose the correct pronoun: Wanjiru cut ___ while peeling a mango.",
      mcq(["her", "hers", "herself", "hisself"], 2),
      "herself",
      "Wanjiru is both the doer and the receiver, so we use the reflexive pronoun herself.",
    ),
    qa(
      "eng8-pron-2",
      "foundation",
      "Choose the correct word: ___ books on the far shelf are mine.",
      mcq(["These", "Those", "This", "That"], 1),
      "Those",
      "Books are plural and far away, so we use those.",
    ),
    qa(
      "eng8-pron-3",
      "standard",
      "Use the table. Which demonstrative pronoun is used for plural things that are far away?",
      mcq(["this", "that", "these", "those"], 3),
      "those",
      "Far plural things take those.",
      pronounTable(true),
    ),
    qa(
      "eng8-pron-4",
      "standard",
      "In the sentence 'Someone has left a bag in the classroom', which word is an indefinite pronoun?",
      mcq(["Someone", "left", "bag", "classroom"], 0),
      "Someone",
      "Someone refers to a person who is not named.",
      passage(
        "notice",
        [
          "Someone has left a bag in the classroom.",
          "The owner should see the class teacher.",
        ],
        { title: "Notice" },
      ),
    ),
    qa(
      "eng8-pron-5",
      "standard",
      "Which is the correctly ordered sentence?",
      mcq(
        [
          "The pupils themselves taught to swim.",
          "The pupils taught themselves to swim.",
          "Themselves the pupils to taught swim.",
          "The taught pupils to themselves swim.",
        ],
        1,
      ),
      "The pupils taught themselves to swim.",
      "Subject, verb, reflexive pronoun and then the rest of the sentence.",
      sentenceSim(["The", "pupils", "taught", "themselves", "to", "swim."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    qb(
      "eng8-pron-6",
      "Which sentence uses a reflexive pronoun correctly?",
      mcq(
        [
          "The girls enjoyed theirselves at the fair.",
          "Kamau hurt hisself during football.",
          "Achieng prepared the meal herself.",
          "We blamed ourself for the mistake.",
        ],
        2,
      ),
      "Achieng prepared the meal herself.",
      [
        "Check each pronoun is a real word",
        "Theirselves, hisself and ourself are not standard English.",
      ],
      "Herself is the correct reflexive form for Achieng.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Primary auxiliary verbs: be, do, have                           */
/* ------------------------------------------------------------------ */

const READ = {
  base: "read",
  past: "read",
  participle: "read",
  ing: "reading",
} as const;
const LIKE = { base: "like", past: "liked", participle: "liked" } as const;
const EAT = { base: "eat", past: "ate", participle: "eaten" } as const;
const PLAY = { base: "play", past: "played", participle: "played" } as const;

const auxiliaries = makeConcept({
  slug: "e8-auxiliary-be-do-have",
  title: "Primary auxiliary verbs: be, do, have",
  summary:
    "See how be, do and have help the main verb to make continuous tenses, questions, negatives and perfect tenses.",
  lesson: {
    objectives: [
      "Identify be, do and have as helping verbs",
      "Use the correct form of each auxiliary with its subject",
      "Form continuous tenses, negatives, questions and perfect tenses",
    ],
    explanation: [
      "An auxiliary verb is a helping verb. It comes before the main verb and helps to show tense, make a question or make a negative. The three primary auxiliary verbs are be, do and have. They can also be main verbs on their own: 'She has a goat' uses has as a main verb, but 'She has sold the goat' uses has as an auxiliary.",
      "Be (am, is, are, was, were, been) helps to make continuous tenses with an -ing verb: Wanjiru is reading a book. It also helps to make the passive: The window was broken. Use am with I, is with he, she, it and singular nouns, and are with you, we, they and plural nouns. Use was and were for the past.",
      "Do (do, does, did) helps to make questions and negatives in the simple tenses. Use does with he, she, it and singular nouns. After do, does or did, the main verb goes back to its base form: Does she like mangoes? The pupils do not like noise. Kimani did not attend. The tool below shows how the auxiliary changes the verb phrase.",
      "Have (have, has, had) helps to make the perfect tenses with the past participle: Otieno has eaten his lunch. They had finished before the bell rang. Use has with he, she, it and singular nouns, and have with I, you, we and they. The correct auxiliary must agree with the subject, or the sentence will be wrong.",
    ],
    keyFacts: [
      {
        title: "Be",
        statement: "am, is, are, was, were + -ing makes continuous tenses.",
      },
      {
        title: "Do",
        statement: "do, does, did + base verb makes questions and negatives.",
      },
      {
        title: "Have",
        statement: "have, has, had + past participle makes perfect tenses.",
      },
      {
        title: "Agreement",
        statement:
          "The auxiliary agrees with the subject: she has, they have, I am, we are.",
      },
    ],
    workedExample: {
      problem: "Choose the correct auxiliary: 'Otieno ___ eaten his lunch.'",
      diagram: tenseSim(EAT, "Otieno", "presentPerfect", { rest: "his lunch" }),
      steps: [
        "The main verb is 'eaten', the past participle. A past participle needs have, has or had.",
        "The subject is Otieno, which is third person singular, so use has.",
      ],
      answer: "has",
    },
    commonMistakes: [
      "Using the past form after did: 'Did she went?' should be 'Did she go?'",
      "Using have with a singular subject: 'He have finished' should be 'He has finished'",
      "Leaving out the be verb before an -ing verb: 'She reading' should be 'She is reading'",
    ],
    realLifeLink:
      "Every question you ask and every sentence like 'I am waiting for the bus' or 'We have finished' uses an auxiliary verb.",
    diagrams: [
      tenseSim(READ, "Wanjiru", "presentContinuous", { rest: "a book" }),
      tenseSim(LIKE, "pupils", "simplePresent", {
        rest: "noise",
        plural: true,
        negative: true,
      }),
      auxiliaryTable(false),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Auxiliary agreement",
      statement:
        "The auxiliary agrees with its subject: is/has/does for third person singular, are/have/do for plural subjects.",
    },
    {
      kind: "convention",
      title: "Verb after do",
      statement: "After do, does or did, the main verb is in its base form.",
    },
  ],
  questions: [
    qa(
      "eng8-aux-1",
      "foundation",
      "Wanjiru ___ reading a book. Choose the auxiliary verb.",
      mcq(["are", "is", "have", "does"], 1),
      "is",
      "Reading is an -ing verb, so it needs a form of be. Wanjiru is singular, so we use is.",
      tenseSim(READ, "Wanjiru", "presentContinuous", {
        rest: "a book",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-aux-2",
      "foundation",
      "The pupils ___ not like noise. Choose the auxiliary verb.",
      mcq(["does", "is", "do", "has"], 2),
      "do",
      "Negatives in the simple present use do or does. Pupils is plural, so we use do.",
      tenseSim(LIKE, "pupils", "simplePresent", {
        rest: "noise",
        plural: true,
        negative: true,
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-aux-3",
      "standard",
      "Otieno ___ eaten his lunch. Which auxiliary completes the sentence?",
      mcq(["have", "is", "has", "does"], 2),
      "has",
      "Eaten is a past participle and the subject is singular, so we use has.",
      tenseSim(EAT, "Otieno", "presentPerfect", {
        rest: "his lunch",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-aux-4",
      "standard",
      "They ___ playing football when it started to rain. Choose the correct auxiliary.",
      mcq(["was", "were", "had", "did"], 1),
      "were",
      "The past continuous uses was or were with an -ing verb. They takes were.",
      tenseSim(PLAY, "They", "pastContinuous", {
        rest: "football",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-aux-5",
      "standard",
      "Use the table. Which auxiliary is used to make questions and negatives in the simple tenses?",
      mcq(["be", "do", "have", "shall"], 1),
      "do",
      "Do, does and did form questions and negatives in the simple tenses.",
      auxiliaryTable(true),
    ),
    qb(
      "eng8-aux-6",
      "Which sentence has a mistake in its auxiliary verb?",
      mcq(
        [
          "Does she like mangoes?",
          "They has finished the work.",
          "We are waiting for the bus.",
          "Kimani did not attend the meeting.",
        ],
        1,
      ),
      "They has finished the work.",
      [
        "Check each auxiliary against its subject",
        "They is plural, so it needs have, not has.",
      ],
      "The other three sentences use does, are and did correctly.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Simple present and simple past                                  */
/* ------------------------------------------------------------------ */

const GO = { base: "go", past: "went", participle: "gone" } as const;
const BUY = { base: "buy", past: "bought", participle: "bought" } as const;
const HEAR = { base: "hear", past: "heard", participle: "heard" } as const;
const WATCH = {
  base: "watch",
  past: "watched",
  participle: "watched",
} as const;

const simpleTenses = makeConcept({
  slug: "e8-simple-present-simple-past",
  title: "Simple present and simple past",
  summary:
    "Use the simple present for habits and facts, and the simple past for finished actions, with regular and irregular verbs.",
  lesson: {
    objectives: [
      "Use the simple present for habits, routines and facts",
      "Form the simple past of regular and irregular verbs",
      "Make negatives in the simple present and simple past",
    ],
    explanation: [
      "The simple present tense describes habits, routines and facts. We say 'Achieng goes to school every day' and 'The sun rises in the east'. With I, you, we, they and plural nouns, we use the base verb: They walk to school. With he, she, it and singular nouns, we add -s or -es: she walks, he watches, it carries (the y changes to ies after a consonant).",
      "The simple past tense describes actions that finished in the past. Regular verbs add -ed: walk becomes walked, and play becomes played. If the verb ends in e, add only -d: like becomes liked. If it ends in a consonant plus y, change y to i: study becomes studied. Time words such as yesterday, last week and in 2020 often go with this tense.",
      "Irregular verbs do not follow the -ed rule, so you must learn them: go becomes went, buy becomes bought, write becomes wrote, run becomes ran, bring becomes brought. Use the simulation to see how the verb phrase changes with the subject and the tense.",
      "To make a negative, use do not or does not in the simple present, and did not in the simple past, followed by the base verb: She does not watch television. He did not hear the bell. Notice that after did not, the verb goes back to its base form. We never say 'did not heard'.",
    ],
    keyFacts: [
      {
        title: "Simple present",
        statement:
          "Base verb, with -s or -es for he, she and it: she goes, he watches.",
      },
      {
        title: "Regular past",
        statement: "Add -ed or -d: walked, liked, studied.",
      },
      {
        title: "Irregular past",
        statement: "Learn them: go, went; buy, bought; write, wrote.",
      },
      {
        title: "Negatives",
        statement: "do not / does not / did not + base verb.",
      },
    ],
    workedExample: {
      problem:
        "Complete the sentence: 'Njeri ___ (watch) the news every evening.'",
      diagram: tenseSim(WATCH, "Njeri", "simplePresent", {
        rest: "the news every evening",
      }),
      steps: [
        "Every evening shows a habit, so use the simple present.",
        "Njeri is third person singular, so the verb takes -s or -es.",
        "Watch ends in -ch, so add -es.",
      ],
      answer: "watches",
    },
    commonMistakes: [
      "Forgetting -s or -es for he, she, it: 'She walk' should be 'She walks'",
      "Adding -ed to irregular verbs: 'buyed' or 'goed' should be 'bought' and 'went'",
      "Using the past form after did: 'did not went' should be 'did not go'",
    ],
    realLifeLink:
      "You use these tenses when you describe your daily routine and when you tell what happened yesterday.",
    diagrams: [
      tenseSim(GO, "Achieng", "simplePresent", { rest: "to school every day" }),
      tenseSim(BUY, "Mama", "simplePast", {
        rest: "vegetables at the market yesterday",
      }),
      irregularTable(false),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Third person -s",
      statement:
        "In the simple present, he, she, it and singular nouns take a verb ending in -s or -es.",
    },
    {
      kind: "convention",
      title: "Negative with did",
      statement: "After did not the main verb is in its base form.",
    },
  ],
  questions: [
    qa(
      "eng8-tense-1",
      "foundation",
      "Achieng ___ to school every day. Choose the correct verb form.",
      mcq(["go", "goes", "going", "gone"], 1),
      "goes",
      "Every day shows a habit and Achieng is singular, so we use goes.",
      tenseSim(GO, "Achieng", "simplePresent", {
        rest: "to school every day",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-tense-2",
      "foundation",
      "Mama ___ vegetables at the market yesterday. Choose the correct verb form.",
      mcq(["buyed", "bought", "buys", "buy"], 1),
      "bought",
      "Yesterday shows the past, and the past of buy is bought.",
      tenseSim(BUY, "Mama", "simplePast", {
        rest: "vegetables at the market yesterday",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-tense-3",
      "standard",
      "Omondi did not ___ the bell. Which form of 'hear' completes the sentence?",
      mcq(["heard", "hear", "hearing", "hears"], 1),
      "hear",
      "After did not, the verb is in its base form.",
      tenseSim(HEAR, "Omondi", "simplePast", {
        rest: "the bell",
        negative: true,
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-tense-4",
      "standard",
      "Njeri ___ the news every evening. Choose the correct form of 'watch'.",
      mcq(["watch", "watching", "watches", "watchs"], 2),
      "watches",
      "Njeri is singular and watch ends in -ch, so the form is watches.",
      tenseSim(WATCH, "Njeri", "simplePresent", {
        rest: "the news every evening",
        ...RUN_NOW,
      }),
    ),
    qa(
      "eng8-tense-5",
      "standard",
      "Use the table. What is the simple past of 'write'?",
      mcq(["writed", "written", "wrote", "writes"], 2),
      "wrote",
      "Write is an irregular verb, and its simple past is wrote.",
      irregularTable(true),
    ),
    qb(
      "eng8-tense-6",
      "Which sentence is written correctly?",
      mcq(
        [
          "Every morning, Baraka wake up early, but yesterday he wakes up late.",
          "Every morning, Baraka wakes up early, but yesterday he woke up late.",
          "Every morning, Baraka woke up early, but yesterday he wake up late.",
          "Every morning, Baraka waking up early, but yesterday he waked up late.",
        ],
        1,
      ),
      "Every morning, Baraka wakes up early, but yesterday he woke up late.",
      [
        "Every morning is a habit, so use the simple present with -s",
        "Yesterday is finished time, so use the simple past.",
      ],
      "Wakes is the third person present form, and woke is the irregular past of wake.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Comparison and order of adjectives                              */
/* ------------------------------------------------------------------ */

const adjectivesConcept = makeConcept({
  slug: "e8-adjective-comparison-order",
  title: "Comparison and order of adjectives",
  summary:
    "Compare people and things with -er, -est, more and most, and put several adjectives before a noun in the right order.",
  lesson: {
    objectives: [
      "Form the comparative and superlative of regular and irregular adjectives",
      "Use than and the correctly when comparing",
      "Arrange two or more adjectives before a noun in the correct order",
    ],
    explanation: [
      "Adjectives can show three degrees of comparison. The positive degree describes one thing (tall), the comparative compares two things (taller than), and the superlative compares three or more things (the tallest). Mount Kenya is higher than Mount Elgon. It is the highest mountain in Kenya.",
      "Short adjectives add -er and -est: tall, taller, tallest. If the word ends in e, add -r and -st: wise, wiser, wisest. If it ends in a consonant plus y, change y to i: happy, happier, happiest. Long adjectives of three or more syllables use more and most: beautiful, more beautiful, most beautiful. Never use both: 'more taller' is wrong.",
      "Some adjectives are irregular. Good becomes better and best. Bad becomes worse and worst. Far becomes farther (or further) and farthest. Little becomes less and least, and many or much become more and most. Learn these as special forms.",
      "When we use more than one adjective before a noun, they follow a natural order: opinion, size, age, colour, origin, material, then the noun. So we say 'a lovely big old brown Kenyan wooden stool' and not 'a wooden Kenyan lovely stool'. In practice, you will rarely use more than three adjectives together.",
    ],
    keyFacts: [
      {
        title: "Comparative",
        statement:
          "Compares two: taller than, more beautiful than, better than.",
      },
      {
        title: "Superlative",
        statement:
          "Compares three or more: the tallest, the most beautiful, the best.",
      },
      {
        title: "Irregular",
        statement:
          "good, better, best; bad, worse, worst; far, farther, farthest.",
      },
      {
        title: "Order",
        statement:
          "Opinion, size, age, colour, origin, material, then the noun.",
      },
    ],
    workedExample: {
      problem:
        "Arrange the adjectives: 'a (wooden) (small) (brown) table'. Write the phrase.",
      diagram: adjectiveOrderFlow(false),
      steps: [
        "Size comes first: small.",
        "Then colour: brown.",
        "Material comes last, nearest the noun: wooden.",
      ],
      answer: "a small brown wooden table",
    },
    commonMistakes: [
      "Using a double comparison such as 'more taller' or 'most youngest'",
      "Using the superlative to compare only two things: 'the taller of the two' is better as 'the taller one'",
      "Putting material or origin before opinion or size",
    ],
    realLifeLink:
      "You use comparison when you shop ('this bag is cheaper than that one') and order when you describe objects ('a lovely old Kikuyu basket').",
    diagrams: [comparisonTable(false), adjectiveOrderFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Comparison",
      statement: "Use -er/-est or more/most, never both together.",
    },
    {
      kind: "convention",
      title: "Adjective order",
      statement: "Opinion, size, age, colour, origin, material, noun.",
    },
  ],
  questions: [
    qa(
      "eng8-adj-1",
      "foundation",
      "Mount Kenya is ___ than Mount Elgon. Choose the correct form.",
      mcq(["high", "higher", "highest", "more high"], 1),
      "higher",
      "Two mountains are compared, so we use the comparative higher.",
    ),
    qa(
      "eng8-adj-2",
      "foundation",
      "Write the superlative form of 'good'.",
      text(["best", "the best"]),
      "best",
      "Good is irregular: good, better, best.",
    ),
    qa(
      "eng8-adj-3",
      "standard",
      "Use the table. What is the superlative of 'bad'?",
      mcq(["badder", "worse", "most bad", "worst"], 3),
      "worst",
      "Bad is irregular: bad, worse, worst.",
      comparisonTable(true),
    ),
    qa(
      "eng8-adj-4",
      "standard",
      "Which phrase has its adjectives in the correct order?",
      mcq(
        [
          "a red small plastic bucket",
          "a small red plastic bucket",
          "a plastic red small bucket",
          "a small plastic red bucket",
        ],
        1,
      ),
      "a small red plastic bucket",
      "Size comes before colour, and material comes last: small, red, plastic.",
      adjectiveOrderFlow(false),
    ),
    qa(
      "eng8-adj-5",
      "standard",
      "Use the flow chart. Which kind of adjective comes between age and origin?",
      mcq(["Opinion", "Size", "Material", "Colour"], 3),
      "Colour",
      "The order is opinion, size, age, colour, origin, material.",
      adjectiveOrderFlow(true),
    ),
    qb(
      "eng8-adj-6",
      "Which sentence is correct?",
      mcq(
        [
          "Kamau is more taller than Otieno.",
          "Of the three sisters, Wambui is the most youngest.",
          "She bought a wooden Kenyan lovely stool.",
          "This is the most beautiful old Kenyan basket I have seen.",
        ],
        3,
      ),
      "This is the most beautiful old Kenyan basket I have seen.",
      [
        "Rule out double comparisons and wrong order",
        "More taller and most youngest are double comparisons, and the stool phrase is in the wrong order.",
      ],
      "Beautiful (opinion), old (age) and Kenyan (origin) are in the correct order.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Adverbs and compound sentences                                  */
/* ------------------------------------------------------------------ */

const adverbsConcept = makeConcept({
  slug: "e8-adverbs-compound-sentences",
  title: "Adverbs and compound sentences",
  summary:
    "Use adverbs of manner, time, place, frequency and degree, and join two simple sentences with a coordinating conjunction.",
  lesson: {
    objectives: [
      "Identify adverbs of manner, time, place, frequency and degree",
      "Use adverbs to add detail to verbs, adjectives and other adverbs",
      "Join two simple sentences into a compound sentence with and, but, or, so",
    ],
    explanation: [
      "An adverb tells us more about a verb, an adjective or another adverb. Adverbs answer questions such as how, when, where, how often and how much. In 'Wanjiku sang beautifully', beautifully tells us how she sang. In 'The soup is very hot', very tells us how hot. Many adverbs of manner are made by adding -ly to an adjective: quick, quickly; careful, carefully.",
      "There are several kinds of adverbs. Adverbs of manner say how (slowly, loudly). Adverbs of time say when (yesterday, soon). Adverbs of place say where (here, outside, nearby). Adverbs of frequency say how often (always, never, often). Adverbs of degree say how much (very, quite, too). Some words, such as fast and well, are adverbs without -ly.",
      "A simple sentence has one subject and one verb phrase. A compound sentence joins two simple sentences of equal importance with a coordinating conjunction: for, and, nor, but, or, yet, so. Put a comma before the conjunction when each part could stand alone as a sentence: Mama cooked ugali, and Baba washed the dishes.",
      "Choose the conjunction that matches the meaning. Use and to add, but or yet to contrast, or to show a choice, so to show a result and for to give a reason. 'I wanted to play, but it was raining' joins two ideas with a contrast. Do not confuse these with because or although, which make complex sentences.",
    ],
    keyFacts: [
      {
        title: "Adverb",
        statement: "Tells how, when, where, how often or how much.",
      },
      {
        title: "-ly",
        statement:
          "Many adverbs of manner end in -ly, but fast, hard and well do not.",
      },
      {
        title: "Compound sentence",
        statement:
          "Two simple sentences joined by for, and, nor, but, or, yet, so.",
      },
      {
        title: "Comma",
        statement:
          "Put a comma before the conjunction joining two full sentences.",
      },
    ],
    workedExample: {
      problem:
        "Join the sentences: 'It was raining. We stayed indoors.' to show a result.",
      diagram: conjunctionTable,
      steps: [
        "The second event happened because of the first, so it is a result.",
        "The conjunction for a result is 'so'.",
        "Put a comma before it: It was raining, so we stayed indoors.",
      ],
      answer: "It was raining, so we stayed indoors.",
    },
    commonMistakes: [
      "Using an adjective instead of an adverb: 'She sang beautiful' should be 'She sang beautifully'",
      "Joining two sentences with only a comma and no conjunction",
      "Choosing the wrong conjunction, such as 'and' where a contrast needs 'but'",
    ],
    realLifeLink:
      "Adverbs make your speech and writing vivid, and compound sentences make your compositions flow smoothly.",
    diagrams: [
      adverbTable(false),
      conjunctionTable,
      sentenceSim(
        ["Mother", "cooked", "ugali,", "and", "Father", "bought", "milk."],
        { hint: "Make a compound sentence." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Adverb",
      statement:
        "An adverb gives more information about a verb, an adjective or another adverb.",
    },
    {
      kind: "definition",
      title: "Compound sentence",
      statement:
        "A compound sentence has two or more main clauses joined by a coordinating conjunction.",
    },
  ],
  questions: [
    qa(
      "eng8-adv-1",
      "foundation",
      "In the sentence 'Wanjiku sang beautifully', which word is the adverb?",
      mcq(["Wanjiku", "sang", "beautifully", "the"], 2),
      "beautifully",
      "Beautifully tells us how Wanjiku sang.",
    ),
    qa(
      "eng8-adv-2",
      "foundation",
      "Choose the best conjunction: I wanted to play, ___ it was raining.",
      mcq(["and", "but", "so", "or"], 1),
      "but",
      "The two ideas contrast, so we use but.",
    ),
    qa(
      "eng8-adv-3",
      "standard",
      "Use the table. Which is an adverb of place?",
      mcq(["quickly", "tomorrow", "outside", "never"], 2),
      "outside",
      "Outside tells where.",
      adverbTable(true),
    ),
    qa(
      "eng8-adv-4",
      "standard",
      "Which is the correctly ordered sentence?",
      mcq(
        [
          "Mother cooked ugali, and Father bought milk.",
          "Mother ugali cooked, and bought Father milk.",
          "And Mother cooked ugali, Father bought milk.",
          "Mother cooked, ugali and Father milk bought.",
        ],
        0,
      ),
      "Mother cooked ugali, and Father bought milk.",
      "Two simple sentences joined by a comma and the conjunction and.",
      sentenceSim(
        ["Mother", "cooked", "ugali,", "and", "Father", "bought", "milk."],
        { interactive: false, hideResult: true },
      ),
    ),
    qa(
      "eng8-adv-5",
      "standard",
      "Which of these is a compound sentence?",
      mcq(
        [
          "Because it rained, we stayed home.",
          "We stayed home because it rained.",
          "It rained, so we stayed home.",
          "Staying home during the rain.",
        ],
        2,
      ),
      "It rained, so we stayed home.",
      "It joins two main clauses with the coordinating conjunction so. The first two sentences use because, which makes them complex.",
      conjunctionTable,
    ),
    qb(
      "eng8-adv-6",
      "Read the passage. Which adverbs of manner does it contain?",
      mcq(
        [
          "early and home",
          "quickly and carefully",
          "river and mother",
          "then and waiting",
        ],
        1,
      ),
      "quickly and carefully",
      [
        "Look for words that say how an action was done",
        "Quickly tells how she walked and carefully tells how she filled the jerrycan.",
      ],
      "Early tells when and home tells where, so they are not adverbs of manner.",
      passage(
        "prose",
        [
          "Atieno woke up early. She walked [quickly] to the river, and she filled her jerrycan [carefully]. Then she hurried home, for her mother was waiting.",
        ],
        { title: "Fetching water" },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar8: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description:
        "Compound and collective nouns, and reflexive, demonstrative and indefinite pronouns.",
      concepts: [compoundCollective, pronounsConcept],
    },
    {
      slug: "verbs",
      title: "Verbs",
      description:
        "The primary auxiliary verbs be, do and have, and the simple present and simple past tenses.",
      concepts: [auxiliaries, simpleTenses],
    },
    {
      slug: "adjectives-adverbs-and-sentences",
      title: "Adjectives, adverbs and sentences",
      description:
        "Comparison and order of adjectives, adverbs, and compound sentences.",
      concepts: [adjectivesConcept, adverbsConcept],
    },
  ],
};
