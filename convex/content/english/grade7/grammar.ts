import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  net,
  passage,
  s,
  sentenceSim,
  table,
  tenseSim,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 7 English, strand: Grammar in Use.
 * Sub-strands: nouns and pronouns; verbs and agreement; words that describe and join. */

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

const nounTypesTable = (missing: boolean) =>
  table(
    ["Type of noun", "What it names", "Examples"],
    [
      [
        "Common",
        "Any ordinary person, place or thing",
        "girl, river, market, bicycle",
      ],
      [
        "Proper",
        "The special name of one person, place or thing; it starts with a capital letter",
        "Wanjiru, Mombasa, Tana River",
      ],
      [
        "Collective",
        "A group of people, animals or things taken as one",
        "team, herd, flock, class",
      ],
      [
        "Abstract",
        "An idea, feeling or quality that you cannot see or touch",
        missing ? "?" : "honesty, hunger, friendship",
      ],
    ],
    "Four types of nouns",
  );

const nounDecision = (missing: boolean) =>
  net(
    "Which type of noun is it?",
    [
      ["start", "Look at the noun", 0.5, 0, "search"],
      [
        "d1",
        "Is it the special name of one person or place?",
        0.5,
        0.2,
        "search",
        "decision",
      ],
      ["proper", "Proper noun", 0.1, 0.2, "check", "result"],
      [
        "d2",
        "Does it name a group taken as one?",
        0.5,
        0.45,
        "people",
        "decision",
      ],
      [
        "collective",
        missing ? "?" : "Collective noun",
        0.1,
        0.45,
        "people",
        "result",
      ],
      ["d3", "Can you see or touch it?", 0.5, 0.7, "hand", "decision"],
      ["common", "Common noun", 0.1, 0.95, "box", "result"],
      ["abstract", "Abstract noun", 0.9, 0.95, "heart", "result"],
    ],
    [
      ["start", "d1"],
      ["d1", "proper", "Yes"],
      ["d1", "d2", "No"],
      ["d2", "collective", "Yes"],
      ["d2", "d3", "No"],
      ["d3", "common", "Yes"],
      ["d3", "abstract", "No"],
    ],
    missing
      ? []
      : [
          [
            "Look at the noun",
            "Read the noun and think about what it names.",
            "search",
          ],
          [
            "Special name?",
            "Names such as Wanjiru, Kisumu or Mount Kenya are proper nouns and begin with capital letters.",
            "check",
          ],
          [
            "A group?",
            "Words such as team, herd and class name many members as one group: collective nouns.",
            "people",
          ],
          [
            "Can you see or touch it?",
            "If yes, it is a common noun (table, mother, river). If no, it is an abstract noun (courage, hunger, peace).",
            "hand",
          ],
        ],
    { aspect: 0.8, caption: "A decision chart for sorting nouns." },
  );

const pronounTable = (missing: boolean) =>
  table(
    ["Subject", "Object", "Possessive adjective", "Possessive pronoun"],
    [
      ["I", "me", "my", missing ? "?" : "mine"],
      ["you", "you", "your", "yours"],
      ["he", "him", "his", "his"],
      ["she", "her", "her", "hers"],
      ["it", "it", "its", "-"],
      ["we", "us", "our", "ours"],
      ["they", "them", "their", "theirs"],
    ],
    "Personal and possessive pronouns",
  );

const verbFormsTable = (missing: boolean) =>
  table(
    ["Base form", "Simple past", "Past participle"],
    [
      ["walk (regular)", "walked", "walked"],
      ["play (regular)", "played", "played"],
      ["go (irregular)", "went", "gone"],
      ["eat (irregular)", "ate", "eaten"],
      ["write (irregular)", "wrote", "written"],
      ["break (irregular)", "broke", missing ? "?" : "broken"],
      ["buy (irregular)", "bought", "bought"],
    ],
    "Regular and irregular verbs",
  );

const agreementFlow = (missing: boolean) =>
  flow(
    "Checking subject-verb agreement",
    [
      [
        "Find the subject",
        "Ask who or what is doing the action. In 'The list of books is on the board', the subject is 'list', not 'books'.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Decide singular or plural",
            "One person or thing is singular. More than one is plural. Words like everybody, each and mathematics are singular.",
            "scale",
          ],
      [
        "Choose the matching verb",
        "A singular subject takes is, was, has or a verb with -s. A plural subject takes are, were, have or the base verb.",
        "check",
      ],
      [
        "Read it aloud",
        "Say the sentence to check that it sounds right.",
        "ear",
      ],
    ],
    { caption: "Follow these steps every time you are unsure." },
  );

const agreementTable = table(
  ["Kind of subject", "Verb form", "Example"],
  [
    ["One person or thing", "singular", "The farmer sells maize."],
    [
      "Two or more joined by 'and'",
      "plural",
      "Wanjiru and Otieno are friends.",
    ],
    ["Everybody, each, someone, nobody", "singular", "Everybody is welcome."],
    ["Mathematics, news, physics", "singular", "The news is good."],
    [
      "Either/or, neither/nor",
      "agrees with the nearer subject",
      "Neither the teacher nor the pupils were late.",
    ],
  ],
  "Subject-verb agreement rules",
);

const adverbTable = (missing: boolean) =>
  table(
    ["Adjective", "Adverb", "Example"],
    [
      ["quick", "quickly", "Kamau is quick. He runs quickly."],
      ["careful", "carefully", "Be careful. Carry the tray carefully."],
      [
        "good",
        missing ? "?" : "well",
        "Mary is a good singer. She sings well.",
      ],
      ["hard", "hard", "It is hard work. He works hard."],
      ["fast", "fast", "A fast bus. It travels fast."],
    ],
    "Adjectives and adverbs",
  );

const wordClassTable = table(
  ["Word class", "Its job", "Examples"],
  [
    [
      "Preposition",
      "Shows position, time or direction",
      "in, on, under, at, during, towards",
    ],
    [
      "Conjunction",
      "Joins words, phrases or sentences",
      "and, but, because, although, so",
    ],
    [
      "Determiner",
      "Comes before a noun to say which or how many",
      "a, the, this, some, many, my",
    ],
  ],
  "Little words that do big jobs",
);

const conjunctionTable = (missing: boolean) =>
  table(
    ["Conjunction", "Shows", "Example"],
    [
      ["and", "addition", "Mama bought maize and beans."],
      ["but", "contrast", "I was tired but I kept reading."],
      ["because", "reason", "We stayed in because it was raining."],
      ["or", missing ? "?" : "a choice", "Will you walk or take a matatu?"],
      ["so", "result", "The road was flooded, so we turned back."],
      [
        "although",
        "contrast",
        "Although it was late, she finished her homework.",
      ],
    ],
    "Common conjunctions",
  );

/* ------------------------------------------------------------------ */
/* 1. Types of nouns                                                  */
/* ------------------------------------------------------------------ */

const nounTypes = makeConcept({
  slug: "e7-types-of-nouns",
  title: "Types of nouns: common, proper, collective, abstract",
  summary:
    "Sort nouns into common, proper, collective and abstract nouns and use capital letters correctly.",
  lesson: {
    objectives: [
      "Identify common, proper, collective and abstract nouns in sentences",
      "Use capital letters for proper nouns",
      "Choose the correct collective noun for a group",
    ],
    explanation: [
      "A noun is a word that names a person, place, animal, thing or idea. Common nouns name ordinary things, such as girl, river, market and bicycle. We do not begin them with a capital letter unless they start a sentence.",
      "Proper nouns name one special person, place or thing, and they always begin with a capital letter: Wanjiru, Mombasa, Lake Naivasha, Monday and Kenya Airways. If you can say 'the one and only', it is probably a proper noun.",
      "Collective nouns name a group as a single unit: a team of players, a herd of cattle, a flock of birds, a swarm of bees, a class of pupils. In Kenya we also speak of a choir of singers and a committee of elders. Collective nouns usually take a singular verb: 'The team is ready.'",
      "Abstract nouns name ideas, feelings and qualities that we cannot see, touch, hear or smell: honesty, courage, hunger, friendship and peace. Many are made from other words, for example 'kind' becomes 'kindness' and 'free' becomes 'freedom'.",
    ],
    keyFacts: [
      {
        title: "Proper nouns",
        statement:
          "Always start with a capital letter: Nairobi, Atieno, December.",
      },
      {
        title: "Collective nouns",
        statement:
          "Name a group as one: a herd of elephants, a team of runners.",
      },
      {
        title: "Abstract nouns",
        statement:
          "Name ideas and feelings that you cannot touch: bravery, joy, hunger.",
      },
      {
        title: "Test",
        statement:
          "A noun can be a common noun and still be a collective noun, for example 'class'.",
      },
    ],
    workedExample: {
      problem:
        "Name the type of each noun in the sentence: The team showed great courage at Kasarani.",
      diagram: nounDecision(false),
      steps: [
        "'team' names a group taken as one, so it is a collective noun.",
        "'courage' is a quality you cannot touch, so it is an abstract noun.",
        "'Kasarani' is the special name of one place, so it is a proper noun.",
      ],
      answer: "team - collective; courage - abstract; Kasarani - proper.",
    },
    commonMistakes: [
      "Writing proper nouns without a capital letter, for example 'nairobi' or 'monday'",
      "Thinking that every long word is abstract; 'bicycle' is long but you can touch it, so it is common",
      "Using a plural verb after a collective noun, for example 'The team are ready' in formal writing",
    ],
    realLifeLink:
      "Every school notice, news report and letter uses all four kinds of nouns: the names of people and places, groups such as committees, and ideas such as discipline and teamwork.",
    diagrams: [nounTypesTable(false), nounDecision(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Noun",
      statement: "A noun names a person, place, animal, thing or idea.",
    },
    {
      kind: "convention",
      title: "Capital letters",
      statement: "Proper nouns always begin with a capital letter.",
    },
  ],
  questions: [
    mc(
      "eng7-noun-1",
      "foundation",
      "Which of these is a proper noun?",
      ["Nairobi", "city", "river", "town"],
      0,
      "Nairobi is the special name of one place, so it takes a capital letter.",
    ),
    mc(
      "eng7-noun-2",
      "foundation",
      "Choose the correct collective noun: a ___ of bees.",
      ["swarm", "herd", "choir", "team"],
      0,
      "Bees fly together in a swarm.",
    ),
    mc(
      "eng7-noun-3",
      "standard",
      "What type of noun is the highlighted word 'herd'?",
      ["Collective noun", "Proper noun", "Abstract noun", "Pronoun"],
      0,
      "A herd is a group of animals taken as one.",
      passage(
        "prose",
        [
          "Our class visited Nakuru National Park on Friday. A [herd] of buffaloes drank from the lake while a flock of flamingos turned the shore pink.",
          "Our guide, Mr Kiprop, answered every question with patience. We returned home tired but full of joy.",
        ],
        { title: "A school trip" },
      ),
    ),
    mc(
      "eng7-noun-4",
      "standard",
      "Use the table. Which word belongs in the missing box for abstract nouns?",
      ["honesty", "table", "Nairobi", "team"],
      0,
      "Honesty is a quality that you cannot see or touch.",
      nounTypesTable(true),
    ),
    mc(
      "eng7-noun-5",
      "standard",
      "Which sentence uses capital letters correctly?",
      [
        "Our teacher, Mrs Achieng, lives in Eldoret.",
        "Our Teacher, mrs Achieng, lives in eldoret.",
        "our teacher, Mrs Achieng, lives in Eldoret.",
        "Our teacher, Mrs achieng, lives in Eldoret",
      ],
      0,
      "Names of people and places start with capitals; 'teacher' is a common noun and stays small.",
    ),
    mc(
      "eng7-noun-6",
      "advanced",
      "Use the chart. Which sentence contains a proper noun, a collective noun and an abstract noun?",
      [
        "The team showed great courage at Kasarani.",
        "The boy ate some rice in the kitchen.",
        "A flock of birds flew over the hill.",
        "Faith carried the books to school.",
      ],
      0,
      "Team is collective, courage is abstract and Kasarani is proper.",
      nounDecision(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Personal and possessive pronouns                                */
/* ------------------------------------------------------------------ */

const pronouns = makeConcept({
  slug: "e7-personal-possessive-pronouns",
  title: "Personal and possessive pronouns",
  summary:
    "Use subject, object and possessive pronouns so that your sentences are clear and not repetitive.",
  lesson: {
    objectives: [
      "Use subject and object pronouns correctly",
      "Tell possessive adjectives (my) from possessive pronouns (mine)",
      "Avoid repeating nouns by using pronouns",
    ],
    explanation: [
      "A pronoun takes the place of a noun. Instead of saying 'Wanjiru said that Wanjiru was tired', we say 'Wanjiru said that she was tired'. Pronouns make speech and writing smoother.",
      "Personal pronouns change their form according to their job. Subject pronouns (I, you, he, she, it, we, they) do the action: 'We walked to school.' Object pronouns (me, you, him, her, it, us, them) receive the action: 'The teacher praised us.'",
      "Possessive words show ownership. Possessive adjectives (my, your, his, her, its, our, their) come before a noun: 'This is my book.' Possessive pronouns (mine, yours, his, hers, ours, theirs) stand alone and replace the noun: 'This book is mine.' Notice that possessive pronouns never have an apostrophe: 'ours' and 'theirs', not 'our's'.",
      "A common problem is after 'and' or 'between'. Remove the other person to test yourself: say 'The teacher gave a prize to me', so we say 'The teacher gave a prize to Achieng and me.' After a preposition such as between, to, for or with, we use object pronouns: 'between you and me'.",
    ],
    keyFacts: [
      {
        title: "Subject pronouns",
        statement: "I, you, he, she, it, we, they do the action.",
      },
      {
        title: "Object pronouns",
        statement: "Me, you, him, her, it, us, them receive the action.",
      },
      {
        title: "Possessive adjective",
        statement: "my, your, his, her, its, our, their come before a noun.",
      },
      {
        title: "Possessive pronoun",
        statement: "mine, yours, his, hers, ours, theirs stand alone.",
      },
    ],
    workedExample: {
      problem: "Complete: This pen belongs to me. It is ___.",
      diagram: pronounTable(false),
      steps: [
        "The pen belongs to 'I'. The word stands alone with no noun after it.",
        "Look in the last column of the table for the first person.",
      ],
      answer: "mine",
    },
    commonMistakes: [
      "Writing 'her's', 'our's' or 'their's' with an apostrophe; possessive pronouns do not take one",
      "Saying 'between you and I'; after 'between' we use 'me'",
      "Mixing up 'its' (belonging to it) and 'it's' (it is)",
    ],
    realLifeLink:
      "When you tell a friend about your day or write a message, you use pronouns in almost every sentence: 'I met him at the stage and we walked home together.'",
    diagrams: [
      pronounTable(false),
      sentenceSim(["Juma", "lent", "me", "his", "bicycle."], {
        hint: "A pronoun comes after the verb 'lent' and before the noun it owns.",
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
      title: "No apostrophe",
      statement:
        "Possessive pronouns (ours, theirs, hers, yours) are written without an apostrophe.",
    },
  ],
  questions: [
    mc(
      "eng7-pron-1",
      "foundation",
      "Choose the pronoun to replace 'Wanjiru' in: Wanjiru is singing.",
      ["She", "Her", "Hers", "Them"],
      0,
      "Wanjiru is one girl doing the action, so we use the subject pronoun 'she'.",
    ),
    mc(
      "eng7-pron-2",
      "foundation",
      "Which of these is a possessive pronoun?",
      ["mine", "my", "me", "I"],
      0,
      "'Mine' stands alone and shows ownership.",
    ),
    mc(
      "eng7-pron-3",
      "standard",
      "Use the table. Which word goes in the missing box for the possessive pronoun of 'I'?",
      ["mine", "my", "me", "myself"],
      0,
      "The possessive pronoun that matches 'I' is 'mine'.",
      pronounTable(true),
    ),
    mc(
      "eng7-pron-4",
      "standard",
      "Which highlighted words in the dialogue are possessive pronouns?",
      ["yours, his and ours", "yours, him and ours", "his and him", "him only"],
      0,
      "Yours, his and ours stand alone to show ownership; 'him' is an object pronoun.",
      passage(
        "dialogue",
        [
          "Brian: Is this blue pen [yours], Faith?",
          "Faith: No, it is not mine. I think it is [his]. Kamau was using it.",
          "Brian: Then I will return it to [him] after lunch.",
          "Faith: Good. These books are [ours], so let us carry them to class.",
        ],
        { title: "In the classroom" },
      ),
    ),
    mc(
      "eng7-pron-5",
      "standard",
      "The tiles are jumbled. Which is the correct order for the sentence?",
      [
        "Our teacher gave them her old dictionary.",
        "Our teacher gave her them old dictionary.",
        "Teacher our gave them her old dictionary.",
        "Our teacher them gave her old dictionary.",
      ],
      0,
      "The subject comes first, then the verb, the object pronoun 'them' and the noun phrase 'her old dictionary'.",
      sentenceSim(
        ["Our", "teacher", "gave", "them", "her", "old", "dictionary."],
        { interactive: false, hideResult: true },
      ),
    ),
    mc(
      "eng7-pron-6",
      "advanced",
      "Choose the correct word: Between you and ___, the match was very boring.",
      ["me", "I", "myself", "mine"],
      0,
      "After the preposition 'between' we use an object pronoun, so 'me' is correct.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Regular and irregular verbs                                     */
/* ------------------------------------------------------------------ */

const verbs = makeConcept({
  slug: "e7-regular-irregular-verbs",
  title: "Regular and irregular verbs in simple tenses",
  summary:
    "Form the simple present, simple past and simple future of regular and irregular verbs.",
  lesson: {
    objectives: [
      "Tell regular verbs from irregular verbs",
      "Use the simple present, simple past and simple future correctly",
      "Use the past participle with has, have and had",
    ],
    explanation: [
      "A verb tells us what someone does or what happens. Verbs change their form to show time. The simple present talks about habits and facts: 'Mama cooks githeri every Sunday.' With he, she, it or a single name, the verb adds -s or -es. The simple past talks about finished actions: 'Mama cooked githeri yesterday.' The simple future uses will: 'Mama will cook githeri tomorrow.'",
      "Regular verbs make their simple past and past participle by adding -ed: walk, walked, walked; play, played, played. Irregular verbs do not follow this pattern and must be learnt: go, went, gone; eat, ate, eaten; write, wrote, written; buy, bought, bought.",
      "The past participle is the third form of the verb. We use it after has, have or had. 'Achieng has eaten her lunch' (present perfect) links the past to now. 'They had eaten before we arrived' (past perfect) shows an action completed before another one in the past.",
      "To make a question or a negative in the simple present and simple past, we use do, does or did and keep the base form of the main verb: 'Kamau did not go to Nyeri.' not 'Kamau did not went.' Use the interactive timeline below to change the subject, tense and verb to see how the form changes.",
    ],
    keyFacts: [
      {
        title: "Regular verbs",
        statement:
          "Add -ed for the past and past participle: walk, walked, walked.",
      },
      {
        title: "Irregular verbs",
        statement: "Change in other ways: go, went, gone.",
      },
      {
        title: "Third person -s",
        statement:
          "He, she, it and single names take -s or -es in the simple present: she walks, he watches.",
      },
      {
        title: "Did not + base form",
        statement: "After did or did not, use the base form: did not go.",
      },
    ],
    workedExample: {
      problem: "Give the simple past and past participle of 'write'.",
      diagram: verbFormsTable(false),
      steps: [
        "'Write' does not end in -ed in the past, so it is irregular.",
        "Look it up in the list of verb forms: write, wrote, written.",
      ],
      answer: "Simple past: wrote. Past participle: written.",
    },
    commonMistakes: [
      "Adding -ed to irregular verbs, for example 'goed' or 'eated'",
      "Using the past form after did, for example 'did not went'",
      "Using the simple past instead of the past participle after has/have/had, for example 'has wrote'",
    ],
    realLifeLink:
      "Stories, diary entries and news reports all depend on the right verb forms: 'The farmer harvested his maize and sold it at the market.'",
    diagrams: [
      verbFormsTable(false),
      tenseSim(
        { base: "walk", past: "walked", participle: "walked" },
        "Achieng",
        "simplePast",
        { rest: "to school" },
      ),
      tenseSim(
        { base: "go", past: "went", participle: "gone" },
        "The boys",
        "presentPerfect",
        { rest: "to the river", plural: true },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Regular verbs",
      statement:
        "Regular verbs form the simple past and past participle by adding -ed.",
    },
    {
      kind: "convention",
      title: "Irregular verbs",
      statement:
        "Irregular verbs have their own past and past participle forms that must be learnt.",
    },
  ],
  questions: [
    mc(
      "eng7-verb-1",
      "foundation",
      "What is the simple past of the regular verb 'walk'?",
      ["walked", "walken", "walks", "walking"],
      0,
      "A regular verb adds -ed in the simple past.",
    ),
    mc(
      "eng7-verb-2",
      "foundation",
      "Which of these verbs is irregular?",
      ["swim", "play", "jump", "wash"],
      0,
      "Swim becomes swam and swum; the others add -ed.",
    ),
    mc(
      "eng7-verb-3",
      "standard",
      "The timeline shows a sentence about Achieng and her lunch in the present perfect tense. Which verb form completes it? Achieng ___ her lunch.",
      ["has taken", "took", "takes", "is taking"],
      0,
      "The present perfect uses has with the past participle 'taken'.",
      tenseSim(
        { base: "take", past: "took", participle: "taken" },
        "Achieng",
        "presentPerfect",
        { rest: "her lunch", interactive: false, hideResult: true },
      ),
    ),
    tx(
      "eng7-verb-4",
      "standard",
      "The timeline shows a finished action in the simple past. Write the missing verb: Kamau ___ a long letter yesterday.",
      ["wrote", "Wrote"],
      "wrote",
      "Write is irregular: the simple past is 'wrote'.",
      tenseSim(
        { base: "write", past: "wrote", participle: "written" },
        "Kamau",
        "simplePast",
        {
          rest: "a long letter yesterday",
          interactive: false,
          hideResult: true,
        },
      ),
    ),
    tx(
      "eng7-verb-5",
      "standard",
      "Use the table. Write the missing past participle of 'break'.",
      ["broken", "Broken"],
      "broken",
      "The three forms of break are break, broke, broken.",
      verbFormsTable(true),
    ),
    mc(
      "eng7-verb-6",
      "advanced",
      "The timeline shows an action that was finished before another one in the past. Which phrase completes the sentence? They ___ all the githeri before we arrived.",
      ["had eaten", "had ate", "have eaten", "were eating"],
      0,
      "The past perfect uses had with the past participle 'eaten'.",
      tenseSim(
        { base: "eat", past: "ate", participle: "eaten" },
        "They",
        "pastPerfect",
        {
          rest: "all the githeri before we arrived",
          interactive: false,
          hideResult: true,
        },
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Subject-verb agreement                                          */
/* ------------------------------------------------------------------ */

const agreement = makeConcept({
  slug: "e7-subject-verb-agreement",
  title: "Subject-verb agreement",
  summary:
    "Make the verb agree with its subject in number, including tricky subjects like everybody and mathematics.",
  lesson: {
    objectives: [
      "Match singular subjects with singular verbs and plural subjects with plural verbs",
      "Handle tricky subjects such as collective nouns, everybody and either/or",
      "Use a checking routine to find and correct errors",
    ],
    explanation: [
      "The subject is the person or thing that does the action. The verb must agree with it in number. A singular subject needs a singular verb: 'The girl sings.' A plural subject needs a plural verb: 'The girls sing.' Many pupils make mistakes when words come between the subject and the verb. In 'The list of books is on the board', the subject is 'list', so the verb is 'is'.",
      "Two subjects joined by 'and' take a plural verb: 'Wanjiru and Otieno are friends.' Words such as everybody, everyone, each, someone and nobody are singular: 'Everybody is welcome.' Subject names that end in -s but name one thing, such as mathematics, news and physics, also take singular verbs.",
      "A collective noun takes a singular verb when the group acts as one: 'The team is ready.' With either...or and neither...nor, the verb agrees with the subject nearer to it: 'Either Mwangi or his brothers are going to fetch water.'",
      "Use the flow chart to check any sentence you are unsure of. First find the subject, then decide whether it is singular or plural, choose the matching verb, and read the sentence aloud.",
    ],
    keyFacts: [
      {
        title: "Singular subject",
        statement: "Needs is, was, has or a verb ending in -s.",
      },
      {
        title: "Plural subject",
        statement: "Needs are, were, have or the base verb.",
      },
      {
        title: "Everybody, each, nobody",
        statement: "These are singular: Each of the winners has a certificate.",
      },
      {
        title: "Either/or",
        statement: "The verb agrees with the nearer subject.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct verb: The list of books (is / are) on the notice board.",
      diagram: agreementFlow(false),
      steps: [
        "Find the subject: it is 'list', not 'books'.",
        "'List' is singular.",
        "A singular subject takes 'is'.",
      ],
      answer: "The list of books is on the notice board.",
    },
    commonMistakes: [
      "Matching the verb to the nearest noun instead of the real subject",
      "Using a plural verb after everybody, each or nobody",
      "Using 'are' with mathematics or news",
    ],
    realLifeLink:
      "School notices, announcements and news reports must use correct agreement: 'Everyone is invited. The results are on the board.'",
    diagrams: [agreementFlow(false), agreementTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Agreement",
      statement:
        "A verb must agree with its subject in number: singular with singular, plural with plural.",
    },
  ],
  questions: [
    mc(
      "eng7-agr-1",
      "foundation",
      "Choose the correct verb: The girls ___ in the choir.",
      ["sing", "sings", "singing", "has sung"],
      0,
      "'The girls' is plural, so we use the base verb 'sing'.",
    ),
    mc(
      "eng7-agr-2",
      "foundation",
      "Choose the correct verb: Everybody ___ welcome at the school fair.",
      ["is", "are", "were", "be"],
      0,
      "Everybody is singular, so it takes 'is'.",
    ),
    mc(
      "eng7-agr-3",
      "standard",
      "The flow chart shows how to check agreement. What is the missing step?",
      [
        "Decide whether the subject is singular or plural",
        "Count the words in the sentence",
        "Add an s to every word",
        "Change the subject to a pronoun",
      ],
      0,
      "You must decide the number of the subject before choosing the verb.",
      agreementFlow(true),
    ),
    mc(
      "eng7-agr-4",
      "standard",
      "Read the notice. Which statement is correct?",
      [
        "'are' should be 'is' because the subject is 'list'",
        "'has' should be 'have' because 'winners' is plural",
        "Both verbs are already correct",
        "'are' is correct because 'pupils' is plural",
      ],
      0,
      "The subject of the first sentence is 'list', which is singular. 'Each' in the second sentence is singular, so 'has' is correct.",
      passage(
        "notice",
        [
          "Class 7 Notice Board",
          "The list of pupils who won prizes [are] on the board outside the staffroom.",
          "Each of the winners [has] to collect a certificate from Mrs Njeri.",
        ],
        { title: "Prize-giving" },
      ),
    ),
    mc(
      "eng7-agr-5",
      "standard",
      "Choose the correct verb: Mathematics ___ my favourite subject.",
      ["is", "are", "were", "have"],
      0,
      "Mathematics is one subject, so it is singular.",
    ),
    mc(
      "eng7-agr-6",
      "advanced",
      "Use the table. Choose the correct verb: Either Mwangi or his brothers ___ going to fetch the water.",
      ["are", "is", "was", "has"],
      0,
      "With either...or, the verb agrees with the nearer subject, 'brothers', which is plural.",
      agreementTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 5. Adjectives and adverbs                                          */
/* ------------------------------------------------------------------ */

const adjAdv = makeConcept({
  slug: "e7-adjectives-adverbs",
  title: "Adjectives and adverbs",
  summary:
    "Use adjectives to describe nouns and adverbs to describe verbs, and avoid mixing up good and well.",
  lesson: {
    objectives: [
      "Identify adjectives and adverbs in a sentence",
      "Form adverbs of manner from adjectives",
      "Use good and well, and fast and hard, correctly",
    ],
    explanation: [
      "An adjective describes a noun or pronoun. It tells us what kind, how many or which one: a tall girl, three baskets, the red bus. Adjectives usually come before the noun or after the verb 'to be': 'The market is busy.'",
      "An adverb describes a verb, an adjective or another adverb. Adverbs of manner tell us how an action is done: 'Mama Wanjiku arranged the tomatoes carefully.' Many are formed by adding -ly to an adjective: quick, quickly; slow, slowly; careful, carefully. If the adjective ends in -y, change y to i first: happy, happily.",
      "Some words are tricky. 'Good' is an adjective: 'Mary is a good singer.' Its adverb is 'well': 'She sings well.' 'Fast' and 'hard' are both an adjective and an adverb: 'a fast bus' and 'It travels fast'; 'hard work' and 'He works hard'. The word 'hardly' means almost not, so it is not the adverb of 'hard'.",
      "Good descriptive writing uses both. Think of a market in Kisumu: busy stalls (adjective) and traders calling loudly (adverb). Choose vivid words, but do not pile up too many in one sentence.",
    ],
    keyFacts: [
      { title: "Adjective", statement: "Describes a noun: a heavy bag." },
      {
        title: "Adverb of manner",
        statement: "Tells how an action is done: she walked slowly.",
      },
      {
        title: "Good and well",
        statement: "Good is an adjective; well is the adverb.",
      },
      {
        title: "-ly rule",
        statement: "Add -ly to most adjectives; happy changes to happily.",
      },
    ],
    workedExample: {
      problem: "Choose the correct word: Brian plays football very ___.",
      diagram: adverbTable(false),
      steps: [
        "The word describes the verb 'plays', so we need an adverb.",
        "The adverb of 'good' is 'well'.",
      ],
      answer: "well",
    },
    commonMistakes: [
      "Using good instead of well: 'She sings good'",
      "Using an adjective instead of an adverb: 'He walked slow'",
      "Thinking hardly means 'in a hard way'",
    ],
    realLifeLink:
      "Descriptions of a market, a match or a journey come alive when you choose strong adjectives and adverbs.",
    diagrams: [
      adverbTable(false),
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
      statement: "An adjective describes a noun or pronoun.",
    },
    {
      kind: "definition",
      title: "Adverb",
      statement: "An adverb describes a verb, an adjective or another adverb.",
    },
  ],
  questions: [
    mc(
      "eng7-adj-1",
      "foundation",
      "Choose the adjective in: The tall girl sang loudly.",
      ["tall", "girl", "sang", "loudly"],
      0,
      "'Tall' describes the noun 'girl'.",
    ),
    tx(
      "eng7-adj-2",
      "foundation",
      "Write the adverb made from the adjective 'quick'.",
      ["quickly", "Quickly"],
      "quickly",
      "Add -ly to the adjective.",
    ),
    mc(
      "eng7-adj-3",
      "standard",
      "Look at the picture of the market. Which sentence uses an adjective to describe it?",
      [
        "The market is busy.",
        "People shop busily.",
        "The traders called loudly.",
        "The customers walked slowly.",
      ],
      0,
      "'Busy' describes the noun 'market'. The other options use adverbs.",
      img(
        LANG_IMG.market,
        "A busy Kenyan market with stalls of fruit and vegetables",
      ),
    ),
    mc(
      "eng7-adj-4",
      "standard",
      "What do the highlighted words tell us?",
      [
        "How the actions were done",
        "Who did the actions",
        "Where the actions happened",
        "Which things were sold",
      ],
      0,
      "Carefully, loudly and quickly are adverbs of manner. They describe the verbs.",
      passage(
        "prose",
        [
          "Mama Wanjiku [carefully] arranged the tomatoes on her stall. Then she called [loudly], “Fresh tomatoes! Come and buy!” The customers gathered [quickly] around her.",
        ],
        { title: "At the market" },
      ),
    ),
    mc(
      "eng7-adj-5",
      "standard",
      "Choose the correct word: The choir sang ___ at the concert.",
      ["beautifully", "beautiful", "beauty", "beautify"],
      0,
      "The word describes the verb 'sang', so we need an adverb.",
    ),
    mc(
      "eng7-adj-6",
      "advanced",
      "Use the table. Complete the sentence: Brian is a ___ goalkeeper and he plays ___.",
      ["good ... well", "well ... good", "good ... good", "well ... well"],
      0,
      "'Good' describes the noun goalkeeper; 'well' describes the verb plays.",
      adverbTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 6. Prepositions, conjunctions and determiners                      */
/* ------------------------------------------------------------------ */

const joiners = makeConcept({
  slug: "e7-prepositions-conjunctions-determiners",
  title: "Prepositions, conjunctions and determiners",
  summary:
    "Use the small words that show position, join ideas and introduce nouns.",
  lesson: {
    objectives: [
      "Use prepositions of place, time and direction",
      "Join sentences with the right conjunction",
      "Choose determiners such as some, many, much, few and each",
    ],
    explanation: [
      "A preposition shows how a noun or pronoun is related to another word, often in position, time or direction: 'The book is on the table.' 'We will meet at 4 o'clock.' 'The matatu travelled towards Nakuru.' Prepositions of place include in, on, under, behind and between. Prepositions of time include at, on, in, during, until and since.",
      "A conjunction joins words, phrases or sentences. 'And' adds, 'but' shows contrast, 'because' gives a reason, 'or' gives a choice and 'so' shows a result. Subordinating conjunctions such as although, when, if and unless start a part that depends on the main sentence: 'Although it was raining, the match went on.'",
      "A determiner comes before a noun and tells us which one or how much. Articles are a, an and the. Demonstratives are this, that, these and those. Possessives are my, your and their. Quantifiers include some, any, many, much, few, little and each. Use 'many' and 'few' with things you can count (many books, few pupils), and 'much' and 'little' with things you cannot count (much water, little time).",
      "Together these small words hold sentences together. A notice such as 'All pupils must leave their bags in the classroom until the bell rings' uses a determiner (all, their), a preposition (in, until) and a clause joiner (until) to give a clear instruction.",
    ],
    keyFacts: [
      {
        title: "Preposition",
        statement:
          "Shows position, time or direction: in, on, under, at, towards.",
      },
      {
        title: "Conjunction",
        statement: "Joins ideas: and, but, because, or, so, although.",
      },
      {
        title: "Determiner",
        statement: "Comes before a noun: a, the, this, some, many, my.",
      },
      {
        title: "Much and many",
        statement:
          "Many is for things you can count; much is for things you cannot.",
      },
    ],
    workedExample: {
      problem: "Choose the best word: I need ___ advice about my project.",
      diagram: wordClassTable,
      steps: [
        "'Advice' is an uncountable noun, so we cannot use 'many' or 'a few'.",
        "'Some' can be used with uncountable nouns.",
      ],
      answer: "some",
    },
    commonMistakes: [
      "Using 'many' with uncountable nouns: 'many water'",
      "Starting a sentence with 'because' and leaving out the main clause",
      "Choosing the wrong preposition: 'married with' instead of 'married to'",
    ],
    realLifeLink:
      "Instructions, notices and messages all depend on these small words: 'Please keep the gate closed because the goats may enter the garden.'",
    diagrams: [wordClassTable, conjunctionTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Conjunction",
      statement:
        "A conjunction is a word that joins words, phrases or sentences.",
    },
    {
      kind: "definition",
      title: "Determiner",
      statement:
        "A determiner is a word placed before a noun to show which one or how many.",
    },
  ],
  questions: [
    mc(
      "eng7-prep-1",
      "foundation",
      "Choose the correct preposition: The book is ___ the table.",
      ["on", "at", "of", "for"],
      0,
      "'On' shows that the book rests on top of the table.",
    ),
    mc(
      "eng7-prep-2",
      "foundation",
      "Choose the best conjunction: Wanjiru was tired ___ she kept working.",
      ["but", "because", "or", "so"],
      0,
      "'But' shows contrast between being tired and working.",
    ),
    mc(
      "eng7-prep-3",
      "standard",
      "Use the table. What goes in the missing box for the conjunction 'or'?",
      ["a choice", "addition", "reason", "result"],
      0,
      "'Or' offers a choice between two things.",
      conjunctionTable(true),
    ),
    mc(
      "eng7-prep-4",
      "standard",
      "Which highlighted word in the notice is a preposition?",
      ["in", "All", "their", "pupils"],
      0,
      "'In' shows where the bags must be left. 'All' and 'their' are determiners.",
      passage(
        "notice",
        [
          "NOTICE TO ALL PUPILS",
          "[All] pupils must leave [their] bags [in] the classroom before going to the field.",
          "Thank you.",
        ],
        { title: "Games afternoon" },
      ),
    ),
    mc(
      "eng7-prep-5",
      "standard",
      "Choose the correct determiner: There is very ___ water left in the tank.",
      ["little", "few", "many", "these"],
      0,
      "'Water' cannot be counted, so we use 'little'.",
    ),
    mc(
      "eng7-prep-6",
      "advanced",
      "Use the table of conjunctions. Choose the best word to start the sentence: ___ it was raining heavily, the match went on.",
      ["Although", "Because", "So", "Or"],
      0,
      "The two ideas contrast: rain would normally stop a match. 'Although' shows contrast.",
      conjunctionTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const grammar7: StrandSeed = {
  slug: "grammar-in-use",
  title: "Grammar in Use",
  subStrands: [
    {
      slug: "nouns-and-pronouns",
      title: "Nouns and pronouns",
      description: "Types of nouns, and personal and possessive pronouns.",
      concepts: [nounTypes, pronouns],
    },
    {
      slug: "verbs-and-agreement",
      title: "Verbs and agreement",
      description:
        "Regular and irregular verbs in simple tenses, and subject-verb agreement.",
      concepts: [verbs, agreement],
    },
    {
      slug: "words-that-describe-and-join",
      title: "Words that describe and join",
      description:
        "Adjectives and adverbs; prepositions, conjunctions and determiners.",
      concepts: [adjAdv, joiners],
    },
  ],
};
