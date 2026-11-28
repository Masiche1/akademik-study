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

/* KICD Grade 6 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs; sentences. */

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
            s("Apply the rule to the sentence", reason, "M1"),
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

const collectiveTable = (missing: boolean) =>
  table(
    ["Group", "Collective noun", "Example sentence"],
    [
      ["cattle", "herd", "A herd of cattle crossed the road."],
      ["birds", "flock", "A flock of birds sat on the roof."],
      [
        "bees",
        missing ? "?" : "swarm",
        "A swarm of bees lives in the old tree.",
      ],
      ["pupils", "class", "The class is going on a trip."],
      ["singers", "choir", "The choir sang at the assembly."],
      ["players", "team", "Our team won the match."],
    ],
    "Collective nouns",
  );

const abstractTable = (missing: boolean) =>
  table(
    ["Adjective or verb", "Abstract noun"],
    [
      ["kind", "kindness"],
      ["honest", "honesty"],
      ["brave", missing ? "?" : "bravery"],
      ["hungry", "hunger"],
      ["friend", "friendship"],
      ["happy", "happiness"],
    ],
    "Making abstract nouns",
  );

const reflexiveTable = (missing: boolean) =>
  table(
    ["Person", "Reflexive pronoun", "Example"],
    [
      ["I", "myself", "I washed myself."],
      ["you (one person)", "yourself", "Please help yourself to some tea."],
      ["he", "himself", "Otieno cut himself."],
      ["she", "herself", "Achieng taught herself to swim."],
      ["it", "itself", "The cat cleaned itself."],
      ["we", "ourselves", missing ? "?" : "We enjoyed ourselves at the show."],
      ["you (many people)", "yourselves", "Behave yourselves, children."],
      ["they", "themselves", "They built the house themselves."],
    ],
    "Reflexive pronouns",
  );

const pastContinuousTable = table(
  ["Subject", "was or were", "Verb + ing", "Sentence"],
  [
    ["I", "was", "reading", "I was reading."],
    ["he, she, it", "was", "cooking", "Mama was cooking."],
    ["you, we, they", "were", "playing", "The boys were playing."],
  ],
  "The past continuous",
);

const perfectTable = (missing: boolean) =>
  table(
    ["Base verb", "Past participle", "Present perfect"],
    [
      ["eat", "eaten", "She has eaten her lunch."],
      ["finish", "finished", "We have finished our work."],
      ["see", "seen", "I have seen that film."],
      ["write", missing ? "?" : "written", "He has written a letter."],
      ["go", "gone", "They have gone home."],
      ["break", "broken", "The cup has broken."],
    ],
    "Past participles",
  );

const adverbTable = (missing: boolean) =>
  table(
    ["Kind of adverb", "Answers the question", "Examples"],
    [
      ["Manner", "How?", "slowly, carefully, loudly, well"],
      ["Time", "When?", missing ? "?" : "today, yesterday, soon, later, now"],
      ["Place", "Where?", "here, there, outside, nearby, upstairs"],
    ],
    "Three kinds of adverbs",
  );

const questionWordTable = table(
  ["Question word", "Asks about", "Example"],
  [
    ["Who", "a person", "Who is your teacher?"],
    ["What", "a thing", "What did you eat?"],
    ["Where", "a place", "Where do you live?"],
    ["When", "a time", "When does school close?"],
    ["Why", "a reason", "Why are you late?"],
    ["How", "the way", "How did you travel?"],
    ["Whose", "who owns it", "Whose bag is this?"],
  ],
  "Wh- question words",
);

const tagTable = (missing: boolean) =>
  table(
    ["Statement", "Question tag", "Rule"],
    [
      ["You are tired,", "aren't you?", "Positive statement, negative tag"],
      ["Wanjiru can swim,", "can't she?", "Positive statement, negative tag"],
      [
        "It isn't raining,",
        missing ? "?" : "is it?",
        "Negative statement, positive tag",
      ],
      ["The boys played well,", "didn't they?", "Past simple uses did"],
      ["Mwangi has left,", "hasn't he?", "Perfect tense uses has or have"],
    ],
    "Question tags",
  );

/* ------------------------------------------------------------------ */
/* 1. Collective and abstract nouns                                   */
/* ------------------------------------------------------------------ */

const collectiveAbstract = makeConcept({
  slug: "e6-collective-abstract",
  title: "Collective and abstract nouns",
  summary:
    "Name groups with collective nouns and name ideas and feelings with abstract nouns.",
  lesson: {
    objectives: [
      "Choose the correct collective noun for a group",
      "Identify abstract nouns for feelings and qualities",
      "Make abstract nouns from adjectives and verbs",
    ],
    explanation: [
      "A collective noun is the name of a group. We think of the group as one thing. We say a herd of cattle, a flock of birds, a swarm of bees, a choir of singers and a team of players. A class of pupils is also a collective noun.",
      "A collective noun is usually singular. We say, 'The team is ready' and 'The class is quiet.' The group acts as one.",
      "An abstract noun names a feeling, an idea or a quality. You cannot see it, touch it or taste it. Words like love, hunger, honesty, bravery and friendship are abstract nouns.",
      "We can make many abstract nouns from other words. Kind becomes kindness. Brave becomes bravery. Hungry becomes hunger. Happy becomes happiness. Look at the tables to learn more.",
    ],
    keyFacts: [
      {
        title: "Collective noun",
        statement: "Names a group as one: a herd of cattle, a flock of birds.",
      },
      {
        title: "Singular verb",
        statement:
          "A collective noun usually takes a singular verb: The team is ready.",
      },
      {
        title: "Abstract noun",
        statement:
          "Names a feeling or quality you cannot touch: kindness, hunger.",
      },
      {
        title: "Making abstract nouns",
        statement:
          "Add -ness, -ty or -ship, or change the word: kind to kindness, friend to friendship.",
      },
    ],
    workedExample: {
      problem:
        "Pick the collective noun and the abstract noun: The team showed great bravery.",
      diagram: collectiveTable(false),
      steps: [
        "Ask: which word names a group? The word is 'team', so it is a collective noun.",
        "Ask: which word names a quality we cannot touch? The word is 'bravery', so it is an abstract noun.",
      ],
      answer: "team is a collective noun; bravery is an abstract noun.",
    },
    commonMistakes: [
      "Using the wrong group word, for example 'a herd of birds' instead of 'a flock of birds'",
      "Thinking that a person or thing you can see is abstract",
      "Writing 'The team are ready' when the group acts as one",
    ],
    realLifeLink:
      "At school we say that the choir sang, the class went on a trip and the team won. We also talk about honesty, hunger and friendship every day.",
    diagrams: [collectiveTable(false), abstractTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Collective noun",
      statement:
        "A collective noun is the name of a group of people, animals or things.",
    },
    {
      kind: "definition",
      title: "Abstract noun",
      statement:
        "An abstract noun names an idea, feeling or quality that cannot be touched.",
    },
  ],
  questions: [
    mc(
      "eng6-coll-1",
      "foundation",
      "Choose the correct word: a ___ of cattle.",
      ["flock", "herd", "swarm", "choir"],
      1,
      "We say a herd of cattle.",
    ),
    mc(
      "eng6-coll-2",
      "foundation",
      "Which of these is an abstract noun?",
      ["table", "kindness", "Nairobi", "teacher"],
      1,
      "You cannot touch kindness. It is a quality.",
    ),
    mc(
      "eng6-coll-3",
      "standard",
      "Use the table. Which collective noun goes in the missing box for bees?",
      ["herd", "swarm", "team", "class"],
      1,
      "Bees fly together in a swarm.",
      collectiveTable(true),
    ),
    tx(
      "eng6-coll-4",
      "standard",
      "Use the table. Write the abstract noun made from the word 'brave'.",
      ["bravery", "Bravery"],
      "bravery",
      "Brave becomes bravery.",
      abstractTable(true),
    ),
    mc(
      "eng6-coll-5",
      "standard",
      "Read the passage. Which highlighted word is an abstract noun?",
      ["flock", "hunger", "market", "children"],
      1,
      "Hunger is a feeling you cannot touch. A flock names a group, and a market and children can be seen.",
      passage(
        "prose",
        [
          "A [flock] of hungry geese walked into the school compound. Their [hunger] made them bold.",
          "The [children] gave them maize from the [market] bag.",
        ],
        { title: "Geese at school" },
      ),
    ),
    mc(
      "eng6-coll-6",
      "advanced",
      "Which sentence uses both a collective noun and an abstract noun correctly?",
      [
        "The choir sang with joy at the assembly.",
        "The joy sang with a choir at the assembly.",
        "The singers sang with a choir at school.",
        "A herd of birds showed great honesty.",
      ],
      0,
      "Choir is a collective noun and joy is an abstract noun. The last option uses the wrong group word.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Reflexive pronouns                                              */
/* ------------------------------------------------------------------ */

const reflexive = makeConcept({
  slug: "e6-reflexive",
  title: "Reflexive pronouns",
  summary:
    "Use myself, yourself, himself and other reflexive pronouns when the doer and the receiver are the same.",
  lesson: {
    objectives: [
      "Name the reflexive pronouns",
      "Use a reflexive pronoun when the subject and the object are the same person",
      "Tell when a reflexive pronoun is not needed",
    ],
    explanation: [
      "A reflexive pronoun ends in -self or -selves. The reflexive pronouns are myself, yourself, himself, herself, itself, ourselves, yourselves and themselves.",
      "We use a reflexive pronoun when the person who does the action is also the person who receives it. 'Otieno cut himself' means Otieno did the cutting and Otieno was cut.",
      "A reflexive pronoun can also add emphasis. 'The headteacher herself opened the new library.' This means the headteacher did it, and not someone else.",
      "Use the correct form. Say 'himself' and 'themselves'. Do not say 'hisself' or 'theirselves'. When the subject and object are different people, use an ordinary pronoun: 'Achieng helped her.'",
    ],
    keyFacts: [
      {
        title: "Singular forms",
        statement: "myself, yourself, himself, herself, itself",
      },
      { title: "Plural forms", statement: "ourselves, yourselves, themselves" },
      {
        title: "Same person",
        statement:
          "Use a reflexive pronoun when the doer and the receiver are the same.",
      },
      {
        title: "Wrong forms",
        statement: "hisself and theirselves are not correct English.",
      },
    ],
    workedExample: {
      problem: "Complete: Achieng taught ___ to swim in the river.",
      diagram: reflexiveTable(false),
      steps: [
        "The doer is Achieng. The person taught is also Achieng.",
        "Achieng is one girl, so we use 'herself'.",
      ],
      answer: "herself",
    },
    commonMistakes: [
      "Writing 'hisself' or 'theirselves'",
      "Using 'myself' instead of 'me' when the subject is another person: 'Mama gave the book to myself'",
      "Using a singular form for many people: 'yourself' instead of 'yourselves'",
    ],
    realLifeLink:
      "We say, 'Help yourself to some ugali,' and 'Please behave yourselves.' Reflexive pronouns are common in polite speech.",
    diagrams: [
      reflexiveTable(false),
      sentenceSim(["Otieno", "cut", "himself", "with", "a", "knife."], {
        hint: "The pronoun comes after the verb.",
      }),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Reflexive pronoun",
      statement:
        "A reflexive pronoun ends in -self or -selves and refers back to the subject.",
    },
  ],
  questions: [
    mc(
      "eng6-refl-1",
      "foundation",
      "Choose the correct word: I hurt ___ when I fell.",
      ["me", "myself", "mine", "my"],
      1,
      "The doer and the receiver are the same, so we use myself.",
    ),
    mc(
      "eng6-refl-2",
      "foundation",
      "Which is a correct reflexive pronoun?",
      ["hisself", "themselves", "theirselves", "ourself"],
      1,
      "Themselves is correct. The others are wrong forms.",
    ),
    mc(
      "eng6-refl-3",
      "standard",
      "Use the table. Which sentence belongs in the missing box for 'we'?",
      [
        "We enjoyed ourselves at the show.",
        "We enjoyed ourself at the show.",
        "We enjoyed yourselves at the show.",
        "We enjoyed themselves at the show.",
      ],
      0,
      "The reflexive pronoun for we is ourselves.",
      reflexiveTable(true),
    ),
    tx(
      "eng6-refl-4",
      "standard",
      "Write the missing word: The children built the shelter by ___.",
      ["themselves", "Themselves"],
      "themselves",
      "The subject is plural (they), so the reflexive is themselves.",
    ),
    mc(
      "eng6-refl-5",
      "standard",
      "Read the dialogue. Which highlighted word is a reflexive pronoun?",
      ["yourself", "you", "some", "tea"],
      0,
      "Yourself ends in -self and refers back to the person spoken to.",
      passage(
        "dialogue",
        [
          "Mama Njeri: Please help [yourself] to some [tea], Baraka.",
          "Baraka: Thank you. Can [you] pass the sugar?",
          "Mama Njeri: Of course. Take [some].",
        ],
        { title: "At Mama Njeri's house" },
      ),
    ),
    mc(
      "eng6-refl-6",
      "advanced",
      "Which sentence is correct?",
      [
        "Wanjiru and Faith blamed themselves for the mistake.",
        "Wanjiru and Faith blamed theirselves for the mistake.",
        "Wanjiru and Faith blamed herself for the mistake.",
        "Wanjiru and Faith blamed itself for the mistake.",
      ],
      0,
      "Two girls are the subject, so the plural reflexive pronoun themselves is correct.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Past continuous                                                 */
/* ------------------------------------------------------------------ */

const pastContinuous = makeConcept({
  slug: "e6-past-continuous",
  title: "The past continuous",
  summary:
    "Use was or were with a verb ending in -ing to describe actions that were going on in the past.",
  lesson: {
    objectives: [
      "Form the past continuous with was or were and the -ing form",
      "Use when and while with the past continuous",
      "Choose between the simple past and the past continuous",
    ],
    explanation: [
      "The past continuous tells us about an action that was going on at a time in the past. We make it with was or were and a verb ending in -ing. 'Mama was cooking.' 'The boys were playing.'",
      "Use was with I, he, she, it and single names. Use were with you, we, they and plural subjects. For a negative, add not: 'I was not sleeping.' For a question, put was or were first: 'Were you reading?'",
      "We often use the past continuous with the simple past. The long action uses the past continuous. The short action that interrupted it uses the simple past. 'Wanjiru was reading when the lights went out.'",
      "The word while joins two actions that went on at the same time: 'While Dad was driving, we were singing.' Use the timeline to see how the verb changes.",
    ],
    keyFacts: [
      { title: "Formation", statement: "was or were + verb with -ing." },
      { title: "Was", statement: "I, he, she, it and single names take was." },
      {
        title: "Were",
        statement: "You, we, they and plural subjects take were.",
      },
      {
        title: "Interrupted action",
        statement: "Long action: past continuous. Short action: simple past.",
      },
    ],
    workedExample: {
      problem:
        "Write the past continuous: Achieng (play) in the compound when it began to rain.",
      diagram: tenseSim(
        { base: "play", past: "played", participle: "played" },
        "Achieng",
        "pastContinuous",
        { rest: "in the compound", interactive: false },
      ),
      steps: [
        "Achieng is one girl, so we use 'was'.",
        "Add -ing to the verb: playing.",
      ],
      answer: "Achieng was playing in the compound when it began to rain.",
    },
    commonMistakes: [
      "Using was with a plural subject: 'The boys was playing'",
      "Leaving out -ing: 'She was cook'",
      "Using the past continuous for a short finished action: 'He was opening the door' when it simply happened once",
    ],
    realLifeLink:
      "When you tell a story about yesterday, you say what was happening: 'It was raining and we were walking home.'",
    diagrams: [
      pastContinuousTable,
      tenseSim(
        { base: "walk", past: "walked", participle: "walked" },
        "They",
        "pastContinuous",
        { rest: "to school" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Past continuous",
      statement:
        "The past continuous is made with was or were and the -ing form of the verb.",
    },
  ],
  questions: [
    mc(
      "eng6-pcont-1",
      "foundation",
      "Choose the correct form: The children ___ singing.",
      ["was", "were", "is", "are"],
      1,
      "The children is plural, so we use were.",
    ),
    mc(
      "eng6-pcont-2",
      "foundation",
      "Which sentence is in the past continuous?",
      [
        "I was washing my uniform.",
        "I washed my uniform.",
        "I will wash my uniform.",
        "I wash my uniform.",
      ],
      0,
      "Was and washing make the past continuous.",
    ),
    mc(
      "eng6-pcont-3",
      "standard",
      "The timeline shows a past continuous sentence. Which phrase completes it? They ___ to school when the rain began.",
      ["was walking", "were walking", "are walking", "walked"],
      1,
      "They takes were, and the verb ends in -ing.",
      tenseSim(
        { base: "walk", past: "walked", participle: "walked" },
        "They",
        "pastContinuous",
        {
          rest: "to school when the rain began",
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    tx(
      "eng6-pcont-4",
      "standard",
      "Write the missing words: I ___ my homework when the lights went out.",
      ["was doing", "Was doing"],
      "was doing",
      "I takes was, and do becomes doing.",
    ),
    mc(
      "eng6-pcont-5",
      "standard",
      "Read the story. Which highlighted phrase is in the past continuous?",
      ["was cooking", "arrived", "smelled", "ate"],
      0,
      "Was cooking uses was and a verb ending in -ing.",
      passage(
        "prose",
        [
          "Mama [was cooking] githeri when Uncle Kamau [arrived]. The kitchen [smelled] wonderful. Soon we all [ate] together.",
        ],
        { title: "A visitor" },
      ),
    ),
    mc(
      "eng6-pcont-6",
      "advanced",
      "Which sentence uses the past continuous and the simple past correctly?",
      [
        "While Dad was driving, we were singing.",
        "While Dad drove, we was singing.",
        "While Dad were driving, we sang singing.",
        "While Dad was drive, we were sing.",
      ],
      0,
      "Both actions went on at the same time, so each uses was or were with -ing, and Dad is singular.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Present perfect                                                 */
/* ------------------------------------------------------------------ */

const presentPerfect = makeConcept({
  slug: "e6-present-perfect",
  title: "The present perfect",
  summary:
    "Use has or have with the past participle to link something that happened to the present.",
  lesson: {
    objectives: [
      "Form the present perfect with has or have and the past participle",
      "Use for, since, already, yet and just",
      "Tell the present perfect from the simple past",
    ],
    explanation: [
      "The present perfect uses has or have and the past participle. 'Amina has eaten her lunch.' 'We have finished our work.' It tells us about something that has happened, and the result matters now.",
      "Use has with he, she, it and single names. Use have with I, you, we, they and plural subjects. The past participle of a regular verb ends in -ed. Many verbs are irregular: eat, eaten; see, seen; write, written; go, gone; break, broken.",
      "We often use just, already, yet, for and since with this tense. 'I have just arrived.' 'She has already left.' 'Have you finished yet?' 'We have lived here for five years.' 'He has been ill since Monday.'",
      "Do not use the present perfect with a finished time like yesterday. Say, 'I saw him yesterday,' and not 'I have seen him yesterday.' Try the timeline to change the subject and verb.",
    ],
    keyFacts: [
      { title: "Formation", statement: "has or have + past participle." },
      {
        title: "Has or have",
        statement:
          "Has goes with he, she, it. Have goes with I, you, we, they.",
      },
      {
        title: "For and since",
        statement:
          "for = how long (for two years); since = from when (since 2020).",
      },
      {
        title: "Finished time",
        statement:
          "Words such as yesterday and last week need the simple past.",
      },
    ],
    workedExample: {
      problem: "Complete: Wanjiru ___ (write) a letter to her aunt.",
      diagram: perfectTable(false),
      steps: [
        "Wanjiru is one girl, so we use 'has'.",
        "The past participle of write is written.",
      ],
      answer: "Wanjiru has written a letter to her aunt.",
    },
    commonMistakes: [
      "Using the simple past after has or have: 'has wrote' instead of 'has written'",
      "Using have with a single name: 'Brian have gone'",
      "Using the present perfect with yesterday or last week",
    ],
    realLifeLink:
      "We say, 'I have finished my homework,' and 'The bus has arrived.' The tense tells us the result that matters now.",
    diagrams: [
      perfectTable(false),
      tenseSim(
        { base: "eat", past: "ate", participle: "eaten" },
        "Amina",
        "presentPerfect",
        { rest: "her lunch" },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Present perfect",
      statement:
        "The present perfect is made with has or have and the past participle.",
    },
  ],
  questions: [
    mc(
      "eng6-perf-1",
      "foundation",
      "Choose the correct word: Brian ___ gone home.",
      ["have", "has", "is", "was"],
      1,
      "Brian is one person, so we use has.",
    ),
    mc(
      "eng6-perf-2",
      "foundation",
      "What is the past participle of 'see'?",
      ["saw", "seen", "seed", "seeing"],
      1,
      "See, saw, seen.",
    ),
    tx(
      "eng6-perf-3",
      "standard",
      "Use the table. Write the missing past participle of 'write'.",
      ["written", "Written"],
      "written",
      "Write, wrote, written.",
      perfectTable(true),
    ),
    mc(
      "eng6-perf-4",
      "standard",
      "The timeline shows a present perfect sentence. Which phrase completes it? The boys ___ to the river.",
      ["has gone", "have gone", "have went", "had go"],
      1,
      "The boys is plural, so we use have, and the past participle of go is gone.",
      tenseSim(
        { base: "go", past: "went", participle: "gone" },
        "The boys",
        "presentPerfect",
        {
          rest: "to the river",
          plural: true,
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    mc(
      "eng6-perf-5",
      "standard",
      "Choose the correct word: We have lived in Kisumu ___ 2019.",
      ["for", "since", "ago", "during"],
      1,
      "Since is used with a starting point in time.",
    ),
    mc(
      "eng6-perf-6",
      "advanced",
      "Which sentence is correct?",
      [
        "I have seen him yesterday.",
        "I saw him yesterday.",
        "I have saw him yesterday.",
        "I has seen him yesterday.",
      ],
      1,
      "Yesterday is a finished time, so the simple past is needed.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Adverbs                                                         */
/* ------------------------------------------------------------------ */

const adverbs = makeConcept({
  slug: "e6-adverbs",
  title: "Adverbs of manner, time and place",
  summary: "Use adverbs to tell how, when and where an action happens.",
  lesson: {
    objectives: [
      "Identify adverbs of manner, time and place",
      "Form adverbs of manner by adding -ly",
      "Place adverbs correctly in a sentence",
    ],
    explanation: [
      "An adverb tells us more about a verb. It answers the questions how, when or where. 'Kamau ran quickly.' 'He arrived yesterday.' 'The children played outside.'",
      "Adverbs of manner tell us how an action is done: slowly, carefully, loudly, well. We make many by adding -ly to an adjective: slow, slowly; careful, carefully. Happy changes to happily. Good has the special adverb well.",
      "Adverbs of time tell us when: today, yesterday, soon, later, now, always. Adverbs of place tell us where: here, there, outside, nearby, upstairs.",
      "Adverbs of time and place usually come at the end of a sentence: 'We met outside.' Adverbs of manner often come after the verb or the object: 'She sang beautifully.' Try the word tiles to build a sentence.",
    ],
    keyFacts: [
      { title: "Manner", statement: "Answers how: slowly, carefully, well." },
      { title: "Time", statement: "Answers when: today, soon, yesterday." },
      { title: "Place", statement: "Answers where: here, outside, nearby." },
      {
        title: "Good and well",
        statement: "Good describes a noun. Well describes a verb.",
      },
    ],
    workedExample: {
      problem:
        "Name the kind of adverb in: The goats ate quietly behind the house.",
      diagram: adverbTable(false),
      steps: [
        "'Quietly' tells us how the goats ate, so it is an adverb of manner.",
        "'Behind the house' tells us where, but the one-word adverb is quietly.",
      ],
      answer: "quietly is an adverb of manner.",
    },
    commonMistakes: [
      "Using an adjective instead of an adverb: 'She sings beautiful'",
      "Writing 'good' for the adverb: 'He plays good'; say 'He plays well'",
      "Putting the adverb between the verb and its object: 'She ate quickly her food'",
    ],
    realLifeLink:
      "When you describe your day, you say when and where things happened and how: 'I woke up early, walked briskly and arrived here on time.'",
    diagrams: [
      adverbTable(false),
      img(
        LANG_IMG.market,
        "A busy Kenyan market",
        "The traders called loudly in the busy market.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Adverb",
      statement: "An adverb tells how, when or where an action happens.",
    },
  ],
  questions: [
    mc(
      "eng6-adv-1",
      "foundation",
      "Choose the adverb of manner: The girl walked slowly.",
      ["girl", "walked", "slowly", "The"],
      2,
      "Slowly tells how the girl walked.",
    ),
    tx(
      "eng6-adv-2",
      "foundation",
      "Write the adverb made from the adjective 'careful'.",
      ["carefully", "Carefully"],
      "carefully",
      "Add -ly to careful.",
    ),
    mc(
      "eng6-adv-3",
      "standard",
      "Use the table. Which word is an adverb of time?",
      ["yesterday", "outside", "loudly", "nearby"],
      0,
      "Yesterday tells when something happened.",
      adverbTable(false),
    ),
    mc(
      "eng6-adv-4",
      "standard",
      "Choose the adverb of place: We waited outside the gate.",
      ["waited", "outside", "gate", "We"],
      1,
      "Outside tells where we waited.",
    ),
    mc(
      "eng6-adv-5",
      "standard",
      "Read the passage. What kind of adverb is the highlighted word?",
      ["manner", "time", "place", "none"],
      0,
      "Loudly tells how the traders called.",
      passage(
        "prose",
        [
          "At the market the traders called [loudly]. Mama Wanjiku arranged her tomatoes and smiled.",
        ],
        { title: "At the market" },
      ),
    ),
    mc(
      "eng6-adv-6",
      "advanced",
      "The tiles show a sentence with an adverb of manner, one of time and one of place. Which is the correct order?",
      [
        "The boys played football happily outside today.",
        "The boys happily played outside football today.",
        "Today the boys outside played football happily.",
        "The boys football played happily outside today.",
      ],
      0,
      "The verb and object come first, then manner, place and time.",
      sentenceSim(
        ["The", "boys", "played", "football", "happily", "outside", "today."],
        { interactive: false, hideResult: true },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Wh- questions and question tags                                 */
/* ------------------------------------------------------------------ */

const questionsTags = makeConcept({
  slug: "e6-questions-tags",
  title: "Wh- questions and question tags",
  summary:
    "Ask questions with who, what, where, when, why and how, and add question tags to check information.",
  lesson: {
    objectives: [
      "Choose the correct question word for the answer you need",
      "Form questions with do, does and did",
      "Add a correct question tag to a statement",
    ],
    explanation: [
      "A wh- question begins with a question word: who, what, where, when, why, how or whose. Each one asks about something different. Who asks about a person. Where asks about a place. When asks about a time. Why asks about a reason.",
      "In many questions the helping verb comes before the subject. 'Where do you live?' 'What did Achieng eat?' After do, does and did, we use the base form of the verb: 'Where did you go?' and not 'Where did you went?'",
      "A question tag is a short question at the end of a statement. We use it to check something or to start a conversation. 'You are tired, aren't you?' The tag repeats the helping verb.",
      "The rule is simple. A positive statement has a negative tag. A negative statement has a positive tag. 'It isn't raining, is it?' When there is no helping verb, use do, does or did: 'The boys played well, didn't they?'",
    ],
    keyFacts: [
      {
        title: "Question words",
        statement: "who, what, where, when, why, how, whose",
      },
      {
        title: "Do, does, did",
        statement: "After these, the main verb stays in the base form.",
      },
      {
        title: "Tag rule",
        statement:
          "Positive statement, negative tag. Negative statement, positive tag.",
      },
      {
        title: "End mark",
        statement: "Every question ends with a question mark.",
      },
    ],
    workedExample: {
      problem: "Add a question tag: Wanjiru can swim, ___?",
      diagram: tagTable(false),
      steps: [
        "The statement is positive, so the tag must be negative.",
        "The helping verb is can, so the tag is can't. The subject is Wanjiru, so we use she.",
      ],
      answer: "Wanjiru can swim, can't she?",
    },
    commonMistakes: [
      "Using the past form after did: 'What did you ate?'",
      "Using a positive tag after a positive statement: 'You are tired, are you?'",
      "Forgetting the question mark",
    ],
    realLifeLink:
      "Teachers, doctors and friends use questions all the time: 'Where does it hurt?' 'You are coming to the party, aren't you?'",
    diagrams: [questionWordTable, tagTable(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Question tags",
      statement:
        "A positive statement takes a negative tag, and a negative statement takes a positive tag.",
    },
  ],
  questions: [
    mc(
      "eng6-qtag-1",
      "foundation",
      "Which question word asks about a place?",
      ["Who", "Where", "Why", "When"],
      1,
      "Where asks about a place.",
    ),
    mc(
      "eng6-qtag-2",
      "foundation",
      "Choose the correct question: ___ is your teacher?",
      ["Where", "Who", "When", "Whose"],
      1,
      "A teacher is a person, so we ask who.",
    ),
    mc(
      "eng6-qtag-3",
      "standard",
      "Use the table. Which question tag goes in the missing box for 'It isn't raining'?",
      ["isn't it?", "is it?", "doesn't it?", "was it?"],
      1,
      "A negative statement takes a positive tag.",
      tagTable(true),
    ),
    tx(
      "eng6-qtag-4",
      "standard",
      "Write the tag: You are tired, ___?",
      ["aren't you", "aren't you?", "Aren't you"],
      "aren't you?",
      "A positive statement takes a negative tag with the same helping verb.",
    ),
    mc(
      "eng6-qtag-5",
      "standard",
      "Read the dialogue. Which highlighted question word asks about a reason?",
      ["Why", "Where", "When", "Who"],
      0,
      "Why asks for a reason.",
      passage(
        "dialogue",
        [
          "Teacher: [Why] are you late, Kiprop?",
          "Kiprop: The matatu broke down, madam.",
          "Teacher: [Where] did it break down?",
          "Kiprop: Near the bridge. [Who] helped? The driver and some farmers.",
        ],
        { title: "Late to class" },
      ),
    ),
    mc(
      "eng6-qtag-6",
      "advanced",
      "The tiles make a wh- question. Which is the correct order?",
      [
        "Where did you go yesterday?",
        "Where you did go yesterday?",
        "Where did you went yesterday?",
        "Did where you go yesterday?",
      ],
      0,
      "The helping verb did comes before the subject, and the main verb stays in the base form.",
      sentenceSim(["Where", "did", "you", "go", "yesterday?"], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar6: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description: "Collective and abstract nouns, and reflexive pronouns.",
      concepts: [collectiveAbstract, reflexive],
    },
    {
      slug: "verbs",
      title: "Verbs",
      description: "The past continuous and the present perfect.",
      concepts: [pastContinuous, presentPerfect],
    },
    {
      slug: "sentences",
      title: "Sentences",
      description: "Adverbs, wh- questions and question tags.",
      concepts: [adverbs, questionsTags],
    },
  ],
};
