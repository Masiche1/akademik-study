import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  LANG_IMG,
  flow,
  img,
  makeConcept,
  mcq,
  passage,
  s,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 6 English, strand: Listening and Speaking.
 * Sub-strands: pronunciation (syllables, stress, homophones); speaking (discussion, songs and proverbs). */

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
            s("Apply the rule to each option", reason, "M1"),
            s(options[correct], "This is the only option that fits.", "A1"),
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

const stressTable = (missing: boolean) =>
  table(
    ["Word", "Syllables", "Stressed syllable"],
    [
      ["teacher", "2 (teach-er)", "first: TEA-cher"],
      ["Kenya", "2 (Ken-ya)", "first: KEN-ya"],
      ["banana", "3 (ba-na-na)", missing ? "?" : "second: ba-NA-na"],
      ["tomorrow", "3 (to-mor-row)", "second: to-MOR-row"],
      ["education", "4 (ed-u-ca-tion)", "third: ed-u-CA-tion"],
    ],
    "Syllables and stress",
  );

const homophoneTable = (missing: boolean) =>
  table(
    ["Homophones", "Meanings"],
    [
      ["see / sea", "to look with the eyes / a large body of salt water"],
      ["meat / meet", "food from animals / to come together with someone"],
      [
        "hear / here",
        missing ? "?" : "to listen with the ears / in this place",
      ],
      [
        "write / right",
        "to put words on paper / correct, or the opposite of left",
      ],
      ["their / there", "belonging to them / in that place"],
    ],
    "Words that sound the same",
  );

const discussionFlow = (missing: boolean) =>
  flow(
    "Taking part in a group discussion",
    [
      [
        "Listen carefully",
        "Look at the speaker and listen to the whole idea before you think of your answer.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Wait for your turn",
            "Raise your hand or wait for the chairperson to invite you. Do not interrupt.",
            "timer",
          ],
      [
        "Give your opinion and a reason",
        "Say what you think and explain why: 'I think we should plant trees because they give shade.'",
        "bulb",
      ],
      [
        "Respond politely",
        "Disagree kindly: 'I see your point, but I think...' Then thank the group.",
        "people",
      ],
    ],
    { caption: "Follow these steps in every group discussion." },
  );

const discussionDialogue = passage(
  "dialogue",
  [
    "Chairperson Atieno: Our topic is: should our school start a vegetable garden?",
    "Otieno: I think we should, [because] fresh vegetables are healthy.",
    "Zawadi: I agree with Otieno. [Also], we can sell extra kale and buy books.",
    "Kimani: [I see your point, but] who will water the plants during the holidays?",
    "Atieno: Thank you, Kimani. Let us all think of a plan for that.",
  ],
  { title: "A class discussion" },
);

const proverbTable = (missing: boolean) =>
  table(
    ["Proverb", "Meaning"],
    [
      [
        "Unity is strength.",
        "People who work together are stronger than people who work alone.",
      ],
      [
        "Haste makes waste.",
        missing ? "?" : "Doing things too fast often leads to mistakes.",
      ],
      [
        "Little by little fills the bucket.",
        "Small efforts, repeated often, add up to something big.",
      ],
      [
        "Where there is a will, there is a way.",
        "If you really want something, you will find a way to do it.",
      ],
    ],
    "Proverbs and their meanings",
  );

const rainSong = passage(
  "poem",
  [
    "Rain, rain, come to our land,",
    "Fill the river, wet the sand.",
    "[Rain, rain, sing with me,]",
    "Make the maize grow tall for me.",
    "",
    "Drops on the roof go tap, tap, tap,",
    "Mama laughs and claps, clap, clap.",
    "[Rain, rain, sing with me,]",
    "Make the maize grow tall for me.",
  ],
  { title: "A rain song" },
);

/* ------------------------------------------------------------------ */
/* 1. Syllables and word stress                                       */
/* ------------------------------------------------------------------ */

const syllables = makeConcept({
  slug: "e6-syllables-stress",
  title: "Syllables and word stress",
  summary:
    "Break words into syllables and say the stressed syllable more strongly.",
  lesson: {
    objectives: [
      "Count the syllables in a word",
      "Find the stressed syllable in common words",
      "Pronounce words with the stress in the right place",
    ],
    explanation: [
      "A syllable is a beat in a word. Each syllable has one vowel sound. You can clap the beats: Kenya has two claps (Ken-ya), banana has three (ba-na-na) and education has four (ed-u-ca-tion). A word with one beat, such as school or goat, is a one-syllable word.",
      "In words of two or more syllables, one syllable is said more strongly, more loudly and a little longer. This is called word stress. In TEA-cher, the stress falls on the first syllable. In ba-NA-na, it falls on the second.",
      "Putting the stress in the wrong place can make a word hard to understand. If you say ba-na-NA, your listener may not know which word you mean. Listen to your teacher and to radio presenters, and copy how they say new words.",
      "A good way to learn stress is to say the word slowly, clap each syllable, and then make the stressed clap bigger. Use a dictionary: it shows the stressed syllable with a small mark before it.",
    ],
    keyFacts: [
      {
        title: "Syllable",
        statement: "A beat in a word that has one vowel sound: Ken-ya has two.",
      },
      {
        title: "Stress",
        statement: "One syllable is said more strongly: TEA-cher, to-MOR-row.",
      },
      { title: "Clapping", statement: "Clap each syllable to count them." },
      {
        title: "Meaning",
        statement: "Wrong stress can make a word hard to understand.",
      },
    ],
    workedExample: {
      problem:
        "How many syllables are there in 'tomorrow' and where is the stress?",
      diagram: stressTable(false),
      steps: [
        "Clap the word slowly: to - mor - row. That is three claps.",
        "Say it naturally. The middle beat is the strongest: to-MOR-row.",
      ],
      answer: "Three syllables, with the stress on the second syllable.",
    },
    commonMistakes: [
      "Counting letters instead of beats; the word 'school' has six letters but only one syllable",
      "Saying every syllable with the same strength",
      "Stressing the last syllable of words such as banana and tomorrow",
    ],
    realLifeLink:
      "News readers, teachers and singers all use clear stress so that people understand them easily, even on a noisy radio.",
    diagrams: [stressTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Syllable",
      statement:
        "A syllable is a unit of sound in a word that has one vowel sound.",
    },
    {
      kind: "convention",
      title: "Word stress",
      statement:
        "In words with more than one syllable, one syllable is said more strongly.",
    },
  ],
  questions: [
    mc(
      "eng6-syl-1",
      "foundation",
      "How many syllables are there in the word 'teacher'?",
      ["1", "3", "2", "4"],
      2,
      "Clap it: teach-er. There are two beats.",
    ),
    mc(
      "eng6-syl-2",
      "foundation",
      "How many syllables are there in 'elephant'?",
      ["2", "3", "4", "1"],
      1,
      "El-e-phant has three beats.",
    ),
    mc(
      "eng6-syl-3",
      "standard",
      "Use the table. Which syllable is stressed in 'banana'?",
      [
        "The first syllable",
        "The third syllable",
        "No syllable",
        "The second syllable",
      ],
      3,
      "We say ba-NA-na, with the stress on the middle beat.",
      stressTable(true),
    ),
    tx(
      "eng6-syl-4",
      "standard",
      "How many syllables are there in the word 'education'? Write the number.",
      ["4", "four"],
      "4",
      "Clap it: ed-u-ca-tion. There are four beats.",
    ),
    mc(
      "eng6-syl-5",
      "standard",
      "In which word does the stress fall on the first syllable?",
      ["tomorrow", "teacher", "banana", "important"],
      1,
      "We say TEA-cher. The other words are stressed later in the word.",
    ),
    mc(
      "eng6-syl-6",
      "advanced",
      "Which list contains only words with three syllables?",
      [
        "school, goat, book",
        "Kenya, teacher, market",
        "banana, elephant, tomorrow",
        "education, banana, market",
      ],
      2,
      "Ba-na-na, el-e-phant and to-mor-row each have three. Education has four, and market has two.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Homophones                                                      */
/* ------------------------------------------------------------------ */

const homophones = makeConcept({
  slug: "e6-homophones",
  title: "Homophones",
  summary:
    "Tell apart words that sound the same but have different spellings and meanings.",
  lesson: {
    objectives: [
      "Explain what a homophone is",
      "Match common homophones to their meanings",
      "Choose the right homophone for a sentence",
    ],
    explanation: [
      "Homophones are words that sound the same but have different spellings and different meanings. 'See' and 'sea' sound alike. So do 'meat' and 'meet', 'write' and 'right', and 'hear' and 'here'.",
      "When you listen, you cannot tell which homophone someone means. You must use the rest of the sentence to decide. In 'I can hear the drums', the word 'hear' fits because we hear with our ears. In 'Come here', the word means a place.",
      "Some homophones come in threes: to, too and two. 'I want to go' uses 'to'. 'Me too' means also. 'Two' is the number 2. Another tricky pair is their and there: 'their' shows ownership, and 'there' shows a place.",
      "To avoid mistakes, make a small list in your notebook with a short sentence for each word. Say the sentences aloud. Seeing and hearing the words together will help you remember the meanings.",
    ],
    keyFacts: [
      {
        title: "Homophone",
        statement:
          "Sounds the same as another word but has a different spelling and meaning.",
      },
      {
        title: "Examples",
        statement: "see and sea; meat and meet; write and right.",
      },
      {
        title: "Their and there",
        statement: "Their means belonging to them. There means in that place.",
      },
      {
        title: "Context",
        statement:
          "Use the other words in the sentence to choose the right homophone.",
      },
    ],
    workedExample: {
      problem:
        "Choose the correct word: We will (meat / meet) at the school gate.",
      diagram: homophoneTable(false),
      steps: [
        "The sentence is about people coming together.",
        "'Meet' means to come together with someone. 'Meat' is a food.",
      ],
      answer: "meet",
    },
    commonMistakes: [
      "Writing 'there' when you mean 'their', for example 'there books'",
      "Using 'to' where 'too' (also) is needed",
      "Choosing a spelling because of the sound only, without checking the meaning",
    ],
    realLifeLink:
      "A wrong homophone in a message or a notice can change its meaning, so careful readers check the spelling as well as the sound.",
    diagrams: [homophoneTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Homophone",
      statement:
        "Homophones are words with the same sound but different spellings and meanings.",
    },
  ],
  questions: [
    mc(
      "eng6-hom-1",
      "foundation",
      "Which word sounds the same as 'sea'?",
      ["say", "see", "set", "sew"],
      1,
      "'See' and 'sea' are homophones.",
    ),
    mc(
      "eng6-hom-2",
      "foundation",
      "Choose the correct word: I can ___ the mountain from here.",
      ["sea", "see", "seen", "seat"],
      1,
      "We look with our eyes, so we need 'see'.",
    ),
    mc(
      "eng6-hom-3",
      "standard",
      "Use the table. What goes in the missing box for 'hear'?",
      [
        "to listen with the ears / in this place",
        "in this place / to listen",
        "to put words on paper / correct",
        "a large body of water / to look",
      ],
      0,
      "'Hear' is the word for listening with the ears; 'here' means in this place.",
      homophoneTable(true),
    ),
    tx(
      "eng6-hom-4",
      "standard",
      "Write the correct word: Wanjiru will ___ a letter to her grandmother. (write / right)",
      ["write", "Write"],
      "write",
      "To put words on paper is 'write'.",
    ),
    mc(
      "eng6-hom-5",
      "standard",
      "Which word should replace the highlighted word?",
      ["there", "their", "they're", "the"],
      0,
      "The sentence talks about a place, so we need 'there'.",
      passage(
        "prose",
        [
          "[Their] is a big mango tree near our school. Children sit under it at break time.",
        ],
        { title: "Under the mango tree" },
      ),
    ),
    mc(
      "eng6-hom-6",
      "advanced",
      "Which sentence uses all the words correctly?",
      [
        "We did not no weather to go to the market.",
        "The whether was bad, so we did not know weather to go.",
        "We did not know whether to go because the weather was bad.",
        "The weather was bad, so we did not no whether to go.",
      ],
      2,
      "'Whether' means if, and 'weather' is about rain and sun. 'Know' means to be aware; 'no' is the opposite of yes.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Group discussion                                                */
/* ------------------------------------------------------------------ */

const discussion = makeConcept({
  slug: "e6-discussion",
  title: "Taking part in a group discussion",
  summary:
    "Listen, take turns, give opinions with reasons and disagree politely.",
  lesson: {
    objectives: [
      "Follow the rules of a group discussion",
      "Give an opinion and support it with a reason",
      "Agree and disagree politely",
    ],
    explanation: [
      "In a group discussion, people share ideas about a topic. Everyone should get a chance to speak. A chairperson often guides the group by introducing the topic, inviting speakers and thanking them at the end.",
      "Good speakers first listen carefully. They wait for their turn and do not interrupt. When they speak, they give an opinion and a reason: 'I think we should plant trees because they give shade.' The word 'because' helps to link the opinion and the reason.",
      "We can agree by saying 'I agree with Otieno' or 'That is a good idea'. We can disagree politely with phrases such as 'I see your point, but I think...' or 'I understand, however...'. We never insult a person for his or her idea.",
      "Speak clearly and loudly enough for everyone to hear. Look at your group, use polite words and keep to the topic. At the end, the group may agree on a plan, and one pupil can report it to the class.",
    ],
    keyFacts: [
      {
        title: "Take turns",
        statement: "Wait for your turn and never interrupt a speaker.",
      },
      {
        title: "Opinion and reason",
        statement: "Say what you think and why, using 'because'.",
      },
      {
        title: "Polite disagreement",
        statement: "I see your point, but I think...",
      },
      {
        title: "Chairperson",
        statement:
          "Introduces the topic, invites speakers and thanks the group.",
      },
    ],
    workedExample: {
      problem:
        "Kimani does not agree with a classmate. Which is the best thing to say?",
      diagram: discussionFlow(false),
      steps: [
        "He must stay polite and respect the other speaker.",
        "He should give his own reason for disagreeing.",
        "So he can say: 'I see your point, but I think we need a plan for the holidays.'",
      ],
      answer: "I see your point, but I think we need a plan for the holidays.",
    },
    commonMistakes: [
      "Interrupting when another person is speaking",
      "Giving an opinion without any reason",
      "Saying 'You are wrong' instead of disagreeing politely",
    ],
    realLifeLink:
      "Family meetings, class committees and village barazas all depend on people listening to each other and giving ideas politely.",
    diagrams: [
      discussionFlow(false),
      img(
        LANG_IMG.debate,
        "Pupils taking part in a discussion",
        "Everyone in a good discussion gets a chance to speak.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Respect",
      statement:
        "A good discussion needs listening, turn-taking and respect for other people's ideas.",
    },
  ],
  questions: [
    mc(
      "eng6-dis-1",
      "foundation",
      "Which is a polite way to disagree?",
      [
        "That is silly.",
        "I see your point, but I think differently.",
        "You are wrong.",
        "Be quiet.",
      ],
      1,
      "It respects the speaker and gives your view.",
    ),
    mc(
      "eng6-dis-2",
      "foundation",
      "When a friend is speaking in a discussion, you should",
      [
        "listen without interrupting",
        "talk at the same time",
        "look away and laugh",
        "leave the group",
      ],
      0,
      "Good listeners wait for their turn.",
    ),
    mc(
      "eng6-dis-3",
      "standard",
      "The flow chart is missing a step. What should it be?",
      [
        "Wait for your turn",
        "Shout your idea",
        "Stop listening",
        "Leave the room",
      ],
      0,
      "After listening, you wait to be invited before you speak.",
      discussionFlow(true),
    ),
    mc(
      "eng6-dis-4",
      "standard",
      "Read the dialogue. Which highlighted word or phrase introduces a reason?",
      ["because", "Also", "I see your point, but", "Thank you"],
      0,
      "'Because' links Otieno's opinion to the reason for it.",
      discussionDialogue,
    ),
    mc(
      "eng6-dis-5",
      "standard",
      "What is the job of a chairperson in a discussion?",
      [
        "To speak all the time",
        "To guide the group and invite speakers",
        "To disagree with everyone",
        "To write the topic only",
      ],
      1,
      "The chairperson leads the discussion and gives each person a chance.",
    ),
    mc(
      "eng6-dis-6",
      "advanced",
      "The topic is 'Should pupils carry water bottles to school?' Which contribution is best?",
      [
        "No. I do not like it.",
        "Yes, because drinking water keeps us healthy and it is cheaper than buying drinks.",
        "Everybody knows it is good.",
        "I agree with you and with everyone else.",
      ],
      1,
      "It gives an opinion and two reasons.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Songs, riddles and proverbs                                     */
/* ------------------------------------------------------------------ */

const songs = makeConcept({
  slug: "e6-songs-proverbs",
  title: "Songs, riddles and proverbs",
  summary:
    "Enjoy and explain songs, riddles and proverbs from our oral traditions.",
  lesson: {
    objectives: [
      "Recite a song and name its refrain",
      "Solve and make simple riddles",
      "Explain the meaning of common proverbs",
    ],
    explanation: [
      "Oral literature is passed on by speaking and singing, from grandparents to children. Songs, riddles and proverbs are part of it. They teach values, entertain us and keep our culture alive.",
      "A song often has a refrain, a line or lines that are repeated after each verse. In the rain song, the refrain is 'Rain, rain, sing with me'. Everyone can join in the refrain, so songs are good for group performance. We sing with rhythm, clapping or drumming.",
      "A riddle is a short puzzle in which something is described in a clever way. 'I run but have no legs. What am I?' The answer is a river. To make a riddle, think of an object and describe its parts or actions in an unusual way.",
      "A proverb is a short wise saying that gives advice. 'Unity is strength' tells us that people are stronger together. Proverbs do not always mean exactly what the words say, so we explain the lesson behind them. We can use proverbs in speeches and stories to make our points stronger.",
    ],
    keyFacts: [
      { title: "Refrain", statement: "A line or lines repeated in a song." },
      {
        title: "Riddle",
        statement: "A puzzle that describes something in a clever way.",
      },
      { title: "Proverb", statement: "A short wise saying that gives advice." },
      {
        title: "Oral literature",
        statement:
          "Stories, songs, riddles and proverbs passed on by word of mouth.",
      },
    ],
    workedExample: {
      problem: "Explain the proverb 'Haste makes waste'.",
      diagram: proverbTable(false),
      steps: [
        "'Haste' means doing something in too much of a hurry.",
        "'Waste' means that things are lost or spoiled.",
        "So the lesson is that rushing leads to mistakes.",
      ],
      answer: "Doing things too fast often leads to mistakes and loss.",
    },
    commonMistakes: [
      "Taking a proverb literally instead of explaining its lesson",
      "Changing the words of a proverb so that it loses its meaning",
      "Forgetting to sing or say the refrain after each verse",
    ],
    realLifeLink:
      "Elders use proverbs at ceremonies, and children enjoy riddles and songs at storytelling time in the evening.",
    diagrams: [
      proverbTable(false),
      rainSong,
      img(
        LANG_IMG.familyStory,
        "A grandmother telling a story to the family at night",
        "Stories, riddles and songs are often shared in the evening.",
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Proverb",
      statement: "A proverb is a short, wise saying that teaches a lesson.",
    },
  ],
  questions: [
    mc(
      "eng6-son-1",
      "foundation",
      "The proverb 'Unity is strength' means that",
      [
        "people are stronger when they work together",
        "one person is the strongest",
        "strong people do not need friends",
        "unity is a heavy thing",
      ],
      0,
      "It teaches the value of working together.",
    ),
    mc(
      "eng6-son-2",
      "foundation",
      "I have a face and two hands but no arms or legs. What am I?",
      ["a doll", "a clock", "a tree", "a river"],
      1,
      "A clock has a face and two hands that show the time.",
    ),
    mc(
      "eng6-son-3",
      "standard",
      "Use the table. What is the meaning of 'Haste makes waste'?",
      [
        "Doing things too fast often leads to mistakes.",
        "Waste is made slowly.",
        "We should never hurry.",
        "Hasty people are rich.",
      ],
      0,
      "The missing meaning is that being too fast causes errors and loss.",
      proverbTable(true),
    ),
    mc(
      "eng6-son-4",
      "standard",
      "What is the repeated highlighted line in the song called?",
      ["a riddle", "a proverb", "a refrain", "a title"],
      2,
      "A line repeated after each verse is a refrain.",
      rainSong,
    ),
    tx(
      "eng6-son-5",
      "standard",
      "Answer the riddle: I have teeth but I do not bite. What am I?",
      ["comb", "a comb", "Comb", "A comb"],
      "comb",
      "A comb has teeth but does not bite.",
    ),
    mc(
      "eng6-son-6",
      "advanced",
      "Kamau saves ten shillings every day. After some months he buys a football. Which proverb fits his story best?",
      [
        "Haste makes waste.",
        "Too many cooks spoil the broth.",
        "Little by little fills the bucket.",
        "A rolling stone gathers no moss.",
      ],
      2,
      "Small savings repeated every day add up to something big.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const listeningSpeaking6: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "pronunciation",
      title: "Pronunciation",
      description: "Syllables, word stress and homophones.",
      concepts: [syllables, homophones],
    },
    {
      slug: "speaking",
      title: "Speaking",
      description: "Group discussions, songs, riddles and proverbs.",
      concepts: [discussion, songs],
    },
  ],
};
