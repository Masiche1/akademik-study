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
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 9 English, strand: Listening and Speaking.
 * Sub-strands: oral literature; speaking and listening skills. */

/* ------------------------------------------------------------------ */
/* 1. Riddles, tongue twisters and proverbs                           */
/* ------------------------------------------------------------------ */

const proverbTable = (missing: boolean) =>
  table(
    ["Proverb", "Meaning"],
    [
      [
        "Unity is strength",
        "People who work together achieve more than people who work alone",
      ],
      [
        "A stitch in time saves nine",
        missing
          ? "?"
          : "Mend a small problem early before it becomes a big one",
      ],
      [
        "Little by little fills the measure",
        "Small efforts added together bring great results",
      ],
      [
        "Many hands make light work",
        "A task is easy when many people share it",
      ],
    ],
    "Proverbs and their meanings",
  );

const oralFormsTable = table(
  ["Form", "What it does", "Example"],
  [
    [
      "Riddle",
      "Tests the listener's thinking",
      "I have a bed but never sleep. What am I?",
    ],
    [
      "Tongue twister",
      "Trains clear pronunciation and speed",
      "Six slim Samburu sisters sell sweet sugarcane.",
    ],
    ["Proverb", "Gives wise advice in few words", "Haste makes waste."],
  ],
  "Three forms of oral literature",
);

const riddlesAndProverbs = makeConcept({
  slug: "e9-riddles-tongue-twisters-proverbs",
  title: "Riddles, tongue twisters and proverbs",
  summary:
    "Understand, perform and explain riddles, tongue twisters and proverbs, which are short forms of oral literature.",
  lesson: {
    objectives: [
      "Solve riddles and explain how they hide their answers",
      "Use tongue twisters to improve clear pronunciation",
      "Interpret the meaning of proverbs and use them in the right situation",
    ],
    explanation: [
      "Oral literature is literature that is spoken and passed from person to person, not written down first. In Kenyan communities, grandparents, parents and elders teach children through stories, songs, riddles, tongue twisters and proverbs. Riddles, tongue twisters and proverbs are short forms, so they are easy to remember and perform.",
      "A riddle is a short puzzle that describes something in a clever, hidden way. The listener must guess the answer. For example: 'I have a mouth but never eat, a bed but never sleep, and I run but never walk. What am I?' The answer is a river, because a river has a mouth, a bed and runs. Riddles often use personification and comparison, and they train us to think carefully and link ideas.",
      "A tongue twister is a phrase that is hard to say quickly because it repeats similar sounds. 'Six slim Samburu sisters sell sweet sugarcane' repeats the sounds /s/ and /sl/. We use tongue twisters to practise pronunciation, breath control and fluency. The right way to perform one is to say it slowly and clearly first, and then increase the speed without losing accuracy.",
      "A proverb is a short, wise saying that gives advice or states a truth about life. Proverbs usually have a literal meaning and a deeper, figurative meaning. 'Unity is strength' does not talk about muscles; it means that people who work together achieve more. We choose a proverb to suit a situation, such as using 'A stitch in time saves nine' for a pupil who should mend a torn bag today before it tears completely.",
    ],
    keyFacts: [
      {
        title: "Riddle",
        statement:
          "A short puzzle with a hidden answer that the listener must guess.",
      },
      {
        title: "Tongue twister",
        statement:
          "A phrase with repeated similar sounds used to practise clear and fluent speech.",
      },
      {
        title: "Proverb",
        statement:
          "A short saying that carries wise advice; its deeper meaning is often figurative.",
      },
      {
        title: "Performance",
        statement:
          "Speak clearly, use a suitable pace and involve the audience.",
      },
    ],
    workedExample: {
      problem:
        "Explain the meaning of the proverb 'Little by little fills the measure' and give a situation for using it.",
      diagram: proverbTable(false),
      steps: [
        "Read the words: a measure is a container, and it fills a little at a time.",
        "Find the deeper meaning: small efforts add up to great results.",
        "Choose a situation: a pupil who saves KSh 20 each week to buy a school bag.",
      ],
      answer:
        "Small efforts added together bring great results, for example saving a little money every week.",
    },
    commonMistakes: [
      "Taking a proverb literally instead of finding its deeper meaning",
      "Rushing a tongue twister so fast that the words become unclear",
      "Giving the riddle's answer without explaining the clues that lead to it",
    ],
    realLifeLink:
      "Elders use proverbs in meetings, and children enjoy riddles and tongue twisters during storytelling in the evening.",
    diagrams: [
      img(
        LANG_IMG.storyteller,
        "A grandmother telling a story to children under a tree",
        "Oral literature is shared by speaking and listening.",
      ),
      oralFormsTable,
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Oral literature",
      statement: "Literature that is spoken and passed on by word of mouth.",
    },
    {
      kind: "principle",
      title: "Proverbs",
      statement:
        "A proverb should be read for its deeper meaning, not its literal words.",
    },
  ],
  questions: [
    vq({
      key: "eng9-oral-1",
      difficulty: "foundation",
      prompt: "Look at the picture. What kind of literature is being shared?",
      diagram: img(
        LANG_IMG.storyteller,
        "A grandmother telling a story to children under a tree",
      ),
      answer: mcq(
        [
          "Oral literature",
          "A printed novel",
          "A newspaper article",
          "A text message",
        ],
        0,
      ),
      finalAnswer: "Oral literature",
      steps: [
        s(
          "The story is told by speaking",
          "Literature that is spoken and shared by word of mouth is oral literature.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-oral-2",
      difficulty: "foundation",
      prompt:
        "Solve the riddle: 'I have a mouth but never eat, a bed but never sleep, and I run but never walk. What am I?'",
      answer: text(["river", "a river", "the river", "a stream", "stream"]),
      finalAnswer: "A river",
      steps: [
        s(
          "A river has a mouth, a bed and it runs",
          "Each clue describes a part of a river using words that also belong to people.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-oral-3",
      difficulty: "standard",
      prompt: "Study the table. What is the main purpose of a tongue twister?",
      diagram: oralFormsTable,
      answer: mcq(
        [
          "To give advice to the elders",
          "To train clear pronunciation and speed",
          "To hide a puzzle for the listener",
          "To tell a long story",
        ],
        1,
      ),
      finalAnswer: "To train clear pronunciation and speed",
      steps: [
        s(
          "Tongue twisters repeat similar sounds",
          "This makes them hard to say quickly, so they train clear pronunciation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-oral-4",
      difficulty: "standard",
      prompt:
        "The table gives proverbs and their meanings. Choose the meaning that completes the missing cell.",
      diagram: proverbTable(true),
      answer: mcq(
        [
          "Mend a small problem early before it becomes a big one",
          "Sewing is a good job for tailors",
          "Nine people can sew faster than one",
          "Always carry a needle and thread",
        ],
        0,
      ),
      finalAnswer: "Mend a small problem early before it becomes a big one",
      steps: [
        s(
          "A stitch mends a small tear at once",
          "The deeper meaning is to act early so that the trouble does not grow.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-oral-5",
      difficulty: "standard",
      prompt:
        "The tiles show a proverb. Which sentence shows the words in the correct order?",
      diagram: sentenceSim(["A", "stitch", "in", "time", "saves", "nine."], {
        interactive: false,
        hideResult: true,
      }),
      answer: mcq(
        [
          "Time in stitch a saves nine.",
          "A stitch in time saves nine.",
          "A time in stitch nine saves.",
          "Saves nine a stitch in time.",
        ],
        1,
      ),
      finalAnswer: "A stitch in time saves nine.",
      steps: [
        s(
          "Subject, then phrase, then verb and object",
          "'A stitch' is the subject, 'in time' tells when, and 'saves nine' completes the sentence.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-oral-6",
      difficulty: "advanced",
      prompt: "Read the dialogue. Which proverb best fits Achieng's situation?",
      diagram: passage(
        "dialogue",
        [
          "Mother: Achieng, the roof has been leaking since the short rains began.",
          "Achieng: I will fix it when the big rains come, Mama.",
          "Mother: By then the whole ceiling may fall down.",
          "Achieng: It is only a small hole.",
        ],
        { title: "At home" },
      ),
      answer: mcq(
        [
          "Unity is strength",
          "A stitch in time saves nine",
          "Many hands make light work",
          "Little by little fills the measure",
        ],
        1,
      ),
      finalAnswer: "A stitch in time saves nine",
      steps: [
        s(
          "Achieng delays repairing a small hole",
          "The mother warns that the damage will grow.",
          "M1",
        ),
        s(
          "The proverb about acting early fits",
          "'A stitch in time saves nine' advises fixing small problems at once.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Oral poetry: performing and interpreting                        */
/* ------------------------------------------------------------------ */

const rainSong = (hide: boolean) =>
  passage(
    "poem",
    [
      "Come, rain, come, rain, to the thirsty land!",
      "The cattle are calling, the river is sand.",
      "Come, rain, come, rain, to the thirsty land!",
      "",
      "The farmer is waiting with seed in his hand.",
      "The children are singing, a hopeful band.",
      "Come, rain, come, rain, to the thirsty land!",
      "",
      hide
        ? "Then clouds roll in like a [drum] on the sky,"
        : "Then clouds roll in like a drum on the sky,",
      "and the first fat drops make the dry earth sigh.",
      "Come, rain, come, rain, to the thirsty land!",
    ],
    { title: "The Rain Song", source: "An oral poem for a leader and chorus" },
  );

const performanceTable = (missing: boolean) =>
  table(
    ["Technique", "Effect on the audience"],
    [
      [
        "Changing the volume",
        "Shows which words are important and keeps the audience alert",
      ],
      ["Using a steady rhythm", "Makes the poem musical and easy to follow"],
      [
        "Using gestures and facial expression",
        missing ? "?" : "Shows the feelings and actions in the poem",
      ],
      ["Call and response", "Involves the audience as the chorus"],
    ],
    "Performing an oral poem",
  );

const performFlow = (missing: boolean) =>
  flow(
    "Preparing to perform an oral poem",
    [
      [
        "Read for meaning",
        "Read the poem several times and find out what it is about and how the speaker feels.",
        "eye",
      ],
      [
        "Mark pauses and stress",
        "Underline the words to stress and mark where to pause or breathe.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Practise voice and gestures",
            "Rehearse with the right volume, pace, gestures and facial expressions, perhaps in front of a friend.",
            "hand",
          ],
      [
        "Perform",
        "Stand tall, make eye contact and invite the chorus to join in.",
        "people",
      ],
    ],
    { caption: "Good performances come from careful preparation." },
  );

const oralPoetry = makeConcept({
  slug: "e9-oral-poetry",
  title: "Oral poetry: performing and interpreting",
  summary:
    "Perform an oral poem with voice, rhythm and gestures, and explain its theme and features.",
  lesson: {
    objectives: [
      "Describe the features of an oral poem",
      "Perform an oral poem using voice, gestures and audience involvement",
      "Interpret the theme and message of an oral poem",
    ],
    explanation: [
      "Oral poetry is poetry that is composed and performed aloud. It includes lullabies, work songs, praise poems, dirges and songs for rain or harvest. Each community has its own oral poems, often performed at ceremonies. They were made to be heard, so their power is in the performance as well as in the words.",
      "Oral poems have clear features. Repetition makes them easy to remember and lets the audience join in. Rhythm and rhyme give a musical beat. Many use call and response, where a leader sings a line and the chorus answers. Poets also use figurative language, such as similes, to paint pictures in the mind. For example, in 'The Rain Song', the clouds roll in 'like a drum on the sky'.",
      "To perform an oral poem, the performer uses the voice in many ways: volume, pace, pitch and pauses. The performer also uses gestures, facial expression and movement to act out the meaning, and keeps eye contact with the audience. A sad poem is spoken softly and slowly, but a celebration poem is spoken loudly and quickly. Interaction with the audience, such as inviting them to repeat the refrain, makes the performance lively.",
      "To interpret an oral poem, we ask: Who is speaking? What is the poem about? What feeling does it carry? What lesson or message does it give? In 'The Rain Song', the repeated call for rain shows how much the community needs water. The theme is hope in a time of drought, and the message is that people must stay hopeful together.",
    ],
    keyFacts: [
      {
        title: "Oral poem",
        statement:
          "A poem composed and performed aloud, often with a leader and chorus.",
      },
      {
        title: "Refrain",
        statement: "A line repeated at intervals so the audience can join in.",
      },
      {
        title: "Performance",
        statement: "Use voice, gestures, facial expression and eye contact.",
      },
      { title: "Theme", statement: "The main idea or message of the poem." },
    ],
    workedExample: {
      problem:
        "In 'The Rain Song', what is the purpose of repeating 'Come, rain, come, rain, to the thirsty land!'?",
      diagram: rainSong(false),
      steps: [
        "Find the repeated line: it opens, middle and closes the poem.",
        "Think about its effect: it is a refrain that the chorus can sing.",
        "Think about the meaning: it stresses the great need for rain.",
      ],
      answer:
        "It is a refrain that involves the audience and stresses how much the people need rain.",
    },
    commonMistakes: [
      "Reading an oral poem in a flat voice without any gesture or expression",
      "Saying the theme is only 'rain' instead of stating the message, such as hope in difficult times",
      "Forgetting that the audience is part of the performance",
    ],
    realLifeLink:
      "Songs at weddings, school music festivals and drama festivals all use the features of oral poetry.",
    diagrams: [rainSong(false), performanceTable(false), performFlow(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Oral poetry",
      statement:
        "Poetry composed to be performed aloud, using repetition, rhythm and audience involvement.",
    },
  ],
  questions: [
    vq({
      key: "eng9-poem-1",
      difficulty: "foundation",
      prompt: "What is an oral poem?",
      answer: mcq(
        [
          "A poem that is only read silently",
          "A poem composed and performed aloud",
          "A poem that cannot rhyme",
          "A poem written only in books",
        ],
        1,
      ),
      finalAnswer: "A poem composed and performed aloud",
      steps: [
        s(
          "'Oral' means spoken",
          "Oral poems are made to be heard and performed.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-poem-2",
      difficulty: "foundation",
      prompt: "In call and response, who answers the leader?",
      answer: mcq(
        [
          "The chorus or audience",
          "The teacher only",
          "Nobody",
          "The poet's mother",
        ],
        0,
      ),
      finalAnswer: "The chorus or audience",
      steps: [
        s(
          "The leader calls and the group responds",
          "This involves everyone in the performance.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-poem-3",
      difficulty: "standard",
      prompt:
        "Read the poem. What is the effect of repeating 'Come, rain, come, rain, to the thirsty land!'?",
      diagram: rainSong(false),
      answer: mcq(
        [
          "It confuses the listener",
          "It stresses the need for rain and lets the chorus join in",
          "It shows the farmer is lazy",
          "It changes the poem into a story",
        ],
        1,
      ),
      finalAnswer: "It stresses the need for rain and lets the chorus join in",
      steps: [
        s(
          "The line is a refrain",
          "A refrain emphasises the main wish and invites the audience to repeat it.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-poem-4",
      difficulty: "standard",
      prompt:
        "Complete the table. What effect do gestures and facial expressions have?",
      diagram: performanceTable(true),
      answer: mcq(
        [
          "They show the feelings and actions in the poem",
          "They make the poem shorter",
          "They hide the meaning from the audience",
          "They replace the words",
        ],
        0,
      ),
      finalAnswer: "They show the feelings and actions in the poem",
      steps: [
        s(
          "Gestures act out the meaning",
          "Facial expression and movement help the audience to see what the words describe.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-poem-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to prepare a performance. What is the missing step?",
      diagram: performFlow(true),
      answer: mcq(
        [
          "Practise voice and gestures",
          "Forget the poem",
          "Leave the audience",
          "Change the poem's title",
        ],
        0,
      ),
      finalAnswer: "Practise voice and gestures",
      steps: [
        s(
          "Rehearsal comes before the performance",
          "The performer must practise voice, pace and gestures before standing before the audience.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-poem-6",
      difficulty: "advanced",
      prompt: "Read the poem. Which statement best gives its theme?",
      diagram: rainSong(true),
      answer: mcq(
        [
          "Farmers should not plant seeds",
          "Hope and togetherness in a time of drought",
          "Cattle are more important than people",
          "Children should not sing",
        ],
        1,
      ),
      finalAnswer: "Hope and togetherness in a time of drought",
      steps: [
        s(
          "The land, river and cattle are dry and the people call for rain",
          "The setting is a time of drought.",
          "M1",
        ),
        s(
          "Everyone waits and sings together",
          "So the message is hope and community spirit.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Persuasive speeches                                             */
/* ------------------------------------------------------------------ */

const treeSpeech = (hide: boolean) =>
  passage(
    "prose",
    [
      "Honourable teachers and fellow pupils, good morning.",
      "Today I stand before you to ask for one thing: let us plant a tree for every pupil in this school.",
      "Our compound is bare. On hot afternoons, the Grade 7 class sits in the sun to study because there is no shade.",
      "Can we call ourselves responsible children while we watch the soil wash away every time it rains?",
      hide
        ? "Every tree [cleans the air]. Every tree gives shade. Every tree protects the soil."
        : "Every tree cleans the air. Every tree gives shade. Every tree protects the soil.",
      "According to the Ministry of Environment, one mature tree can absorb about 20 kilograms of carbon dioxide every year.",
      "Some people say trees take too long to grow. But the shade we plant today will cool the pupils of tomorrow.",
      "So I urge you: on Saturday, bring a seedling and a spade. Let us make our school green. Thank you.",
    ],
    { title: "A speech to the school assembly" },
  );

const techniqueTable = (missing: boolean) =>
  table(
    ["Technique", "Example", "Effect"],
    [
      [
        "Rhetorical question",
        "Can we call ourselves responsible children?",
        "Makes the audience think without needing an answer",
      ],
      [
        "Repetition",
        "Every tree cleans... Every tree gives... Every tree protects...",
        missing ? "?" : "Stresses the main point and builds rhythm",
      ],
      [
        "Facts and figures",
        "One tree absorbs about 20 kilograms of carbon dioxide a year",
        "Gives proof and builds trust",
      ],
      [
        "Call to action",
        "Bring a seedling and a spade",
        "Tells the audience what to do",
      ],
    ],
    "Techniques in the tree speech",
  );

const speechFlow = (missing: boolean) =>
  flow(
    "Structure of a persuasive speech",
    [
      [
        "Greet the audience",
        "Address the audience politely, for example 'Honourable guests and fellow pupils'.",
        "people",
      ],
      [
        "State your position",
        "Say clearly what you are asking for or what you believe.",
        "check",
      ],
      missing
        ? ["?"]
        : [
            "Give reasons and evidence",
            "Support your position with facts, examples and figures.",
            "search",
          ],
      [
        "Answer the other side",
        "Mention what opponents say and explain why they are wrong.",
        "shield",
      ],
      [
        "Call to action",
        "End by telling the audience what you want them to do.",
        "hand",
      ],
    ],
    { caption: "A good speech has a clear beginning, middle and end." },
  );

const persuasiveSpeeches = makeConcept({
  slug: "e9-persuasive-speeches",
  title: "Persuasive speeches",
  summary:
    "Plan and deliver a persuasive speech using evidence, rhetorical devices, a clear structure and a confident voice.",
  lesson: {
    objectives: [
      "Describe the structure of a persuasive speech",
      "Identify persuasive techniques such as repetition, rhetorical questions and facts",
      "Deliver a speech with a clear voice, eye contact and a call to action",
    ],
    explanation: [
      "A persuasive speech is a talk that tries to convince the audience to believe something or to do something. Pupils give persuasive speeches during debates, school assemblies, election campaigns for school prefects and drama and music festivals. The speaker must know the audience and choose words that will move them.",
      "A good speech has a clear structure. It begins with a polite greeting to the audience. It then states the speaker's position. Next come the reasons, supported by evidence such as facts, figures and examples. A strong speaker also answers the other side by explaining why opposing ideas are weak. The speech ends with a memorable conclusion and a call to action that tells the audience exactly what to do.",
      "Speakers use persuasive techniques. A rhetorical question is a question asked for effect, not for an answer, such as 'Can we ignore our own thirsty land?' Repetition stresses a key idea. Emotive language, such as 'precious', 'shameful' or 'heartbreaking', stirs feelings. Facts and statistics build trust. The rule of three, such as 'clean, green and safe', makes a point easy to remember.",
      "Delivery matters as much as words. A speaker should stand straight, make eye contact, speak loudly and clearly, and vary tone and pace. Pauses give the audience time to think. Gestures should be natural. A speaker should avoid reading with the head down, and should avoid shouting or speaking too fast. Confidence comes from practising the speech aloud several times.",
    ],
    keyFacts: [
      {
        title: "Purpose",
        statement: "To persuade the audience to believe or do something.",
      },
      {
        title: "Structure",
        statement:
          "Greeting, position, reasons with evidence, answer to the other side and call to action.",
      },
      {
        title: "Techniques",
        statement:
          "Rhetorical questions, repetition, emotive language, facts and figures, rule of three.",
      },
      {
        title: "Delivery",
        statement:
          "Eye contact, clear voice, varied tone and natural gestures.",
      },
    ],
    workedExample: {
      problem:
        "Name the technique in 'Every tree cleans the air. Every tree gives shade. Every tree protects the soil.'",
      diagram: treeSpeech(false),
      steps: [
        "Look at how the sentences begin: all three start with 'Every tree'.",
        "A phrase repeated at the start of sentences is repetition.",
        "Its effect is to stress the importance of trees and build rhythm.",
      ],
      answer: "Repetition, used to stress the value of trees.",
    },
    commonMistakes: [
      "Forgetting the call to action at the end of the speech",
      "Using only opinions without any facts or examples",
      "Reading the speech from the paper without looking at the audience",
    ],
    realLifeLink:
      "Class prefect campaigns, school debates and community meetings all depend on persuasive speaking.",
    diagrams: [
      img(
        LANG_IMG.debate,
        "A pupil giving a speech to an audience",
        "A confident speaker looks at the audience.",
      ),
      speechFlow(false),
      techniqueTable(false),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Persuasion",
      statement:
        "A persuasive speech combines clear reasons, evidence and emotion with a call to action.",
    },
  ],
  questions: [
    vq({
      key: "eng9-speech-1",
      difficulty: "foundation",
      prompt: "What is the main purpose of a persuasive speech?",
      answer: mcq(
        [
          "To convince the audience",
          "To confuse the audience",
          "To tell a riddle",
          "To spell words correctly",
        ],
        0,
      ),
      finalAnswer: "To convince the audience",
      steps: [
        s(
          "Persuade means to convince",
          "The speaker wants the audience to believe or act.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-speech-2",
      difficulty: "foundation",
      prompt:
        "Look at the picture. Which delivery skill is the speaker showing?",
      diagram: img(LANG_IMG.debate, "A pupil giving a speech to an audience"),
      answer: mcq(
        [
          "Facing the audience and speaking clearly",
          "Hiding behind the paper",
          "Turning her back",
          "Whispering",
        ],
        0,
      ),
      finalAnswer: "Facing the audience and speaking clearly",
      steps: [
        s(
          "A confident speaker faces the audience",
          "Eye contact and a clear voice help to persuade.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-speech-3",
      difficulty: "standard",
      prompt: "Read the speech. Which sentence is a rhetorical question?",
      diagram: treeSpeech(false),
      answer: mcq(
        [
          "Our compound is bare.",
          "Can we call ourselves responsible children while we watch the soil wash away every time it rains?",
          "Bring a seedling and a spade.",
          "Thank you.",
        ],
        1,
      ),
      finalAnswer:
        "Can we call ourselves responsible children while we watch the soil wash away every time it rains?",
      steps: [
        s(
          "It is a question that needs no spoken answer",
          "It is asked to make the audience think.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-speech-4",
      difficulty: "standard",
      prompt: "Complete the table. What is the effect of repetition?",
      diagram: techniqueTable(true),
      answer: mcq(
        [
          "It stresses the main point and builds rhythm",
          "It shows the speaker forgot",
          "It makes the speech shorter",
          "It gives proof with figures",
        ],
        0,
      ),
      finalAnswer: "It stresses the main point and builds rhythm",
      steps: [
        s(
          "Repeating words highlights an idea",
          "It also gives the speech a memorable beat.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-speech-5",
      difficulty: "standard",
      prompt:
        "The flow chart shows the structure of a speech. What is the missing step?",
      diagram: speechFlow(true),
      answer: mcq(
        [
          "Give reasons and evidence",
          "Say goodbye and sit down",
          "Read the dictionary",
          "Ask the audience to leave",
        ],
        0,
      ),
      finalAnswer: "Give reasons and evidence",
      steps: [
        s(
          "The position is supported before the opposing view is answered",
          "Reasons with evidence convince the audience.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-speech-6",
      difficulty: "advanced",
      prompt:
        "Read the speech. Which sentence would make the strongest ending call to action for the speech?",
      diagram: treeSpeech(true),
      answer: mcq(
        [
          "Trees are nice, I suppose.",
          "Maybe some of us could think about it one day.",
          "Tomorrow morning at 8:00, come to the school gate with a seedling and let us plant our future together.",
          "That is all I know about trees.",
        ],
        2,
      ),
      finalAnswer:
        "Tomorrow morning at 8:00, come to the school gate with a seedling and let us plant our future together.",
      steps: [
        s(
          "A call to action tells the audience exactly what to do",
          "It gives a time, a place and a task.",
          "M1",
        ),
        s(
          "It also uses a positive, emotive phrase",
          "'Plant our future together' unites the audience.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Listening to news and media reports                             */
/* ------------------------------------------------------------------ */

const floodReport = (hide: boolean) =>
  passage(
    "prose",
    [
      "MWEA, Kirinyaga County. Heavy rain that began on Monday night has cut off Kiambatha village after the Thiba river burst its banks.",
      "By 6:00 a.m. on Tuesday, water was knee-deep in 45 homes, according to the village chief, Mr Peter Njeru.",
      "No deaths were reported, but about 200 residents spent the night at Kiambatha Primary School.",
      "The County Disaster Office sent two boats and 30 bags of maize flour by noon. Officials said the river rose because of heavy rain in the upper areas near Mount Kenya.",
      hide
        ? "Residents are asked to avoid crossing the river until the water [level] goes down."
        : "Residents are asked to avoid crossing the river until the water level goes down.",
    ],
    {
      title: "Flood Water Cuts Off Mwea Village",
      source: "Radio news report, read aloud",
    },
  );

const fiveWsTable = (missing: boolean) =>
  table(
    ["Question", "Answer from the report"],
    [
      ["Who?", "About 200 residents of Kiambatha village"],
      ["What?", "The river burst its banks and flooded homes"],
      ["When?", "Monday night to Tuesday morning"],
      ["Where?", "Kiambatha village, Mwea, Kirinyaga County"],
      [
        "Why?",
        missing ? "?" : "Heavy rain in the upper areas near Mount Kenya",
      ],
    ],
    "Key facts from the flood report",
  );

const listenFlow = (missing: boolean) =>
  flow(
    "Listening to a news report",
    [
      [
        "Listen for the gist",
        "Listen to the whole report first to get the general idea.",
        "ear",
      ],
      [
        "Note key facts",
        "Write short notes on who, what, when, where and why.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Check for bias",
            "Ask if the reporter uses facts or personal feelings.",
            "eye",
          ],
      [
        "Summarise",
        "Use your notes to retell the report briefly in your own words.",
        "check",
      ],
    ],
    { caption: "Active listening turns hearing into understanding." },
  );

const newsReports = makeConcept({
  slug: "e9-news-media-reports",
  title: "Listening to news and media reports",
  summary:
    "Listen to radio, television and online news for the key facts, check for bias and report what you heard.",
  lesson: {
    objectives: [
      "Identify the key facts in a news report using who, what, when, where and why",
      "Distinguish a factual report from one that shows bias",
      "Make brief notes and summarise a report that was heard",
    ],
    explanation: [
      "News reports on the radio, television and the internet tell us what is happening in our county, country and the world. Good listeners do not only hear the words; they listen actively. This means they focus, note key points, think about what is said and ask whether it can be trusted.",
      "A news report gives the main facts in the first sentences. These answer the questions who, what, when, where and why (and sometimes how). The headline is a short title that sums up the story. In the flood report, the headline 'Flood Water Cuts Off Mwea Village' tells us the event and the place at once. After the facts come details, quotations from witnesses or officials, and the actions being taken.",
      "A news report should be objective. This means it gives facts and does not push the reporter's own opinion. Bias is when a report favours one side through loaded or emotional words, such as 'the careless officials' or 'the useless council'. A good listener notices words that show feeling instead of fact, and checks whether the report names its sources, such as 'according to the village chief'.",
      "There are different media. Radio depends only on sound, so the reporter uses clear and simple sentences. Television adds pictures. Online news can be updated quickly, but not every website is reliable, so we should check the source. When we listen for a purpose, such as to prepare for a class talk, we make short notes and use them to summarise the report in our own words.",
    ],
    keyFacts: [
      {
        title: "Five Ws",
        statement:
          "Who, what, when, where and why are the key questions a news report answers.",
      },
      {
        title: "Headline",
        statement: "A short title that sums up the news story.",
      },
      {
        title: "Objective report",
        statement:
          "A report that gives facts and names its sources without personal opinion.",
      },
      {
        title: "Bias",
        statement: "Favouring one side through loaded or emotional words.",
      },
    ],
    workedExample: {
      problem: "Use the flood report. Why did the river burst its banks?",
      diagram: floodReport(false),
      steps: [
        "Look for the reason: the report says officials gave a cause.",
        "Find it: 'the river rose because of heavy rain in the upper areas near Mount Kenya'.",
      ],
      answer: "Because of heavy rain in the upper areas near Mount Kenya.",
    },
    commonMistakes: [
      "Treating every sentence in a report as a fact without checking the source",
      "Writing long notes while listening instead of key words",
      "Mixing up when the event happened with when it was reported",
    ],
    realLifeLink:
      "Radio and television news help families learn about weather warnings, school announcements and health alerts.",
    diagrams: [floodReport(false), fiveWsTable(false), listenFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "News reports",
      statement:
        "A news report answers who, what, when, where and why, and should be objective.",
    },
  ],
  questions: [
    vq({
      key: "eng9-news-1",
      difficulty: "foundation",
      prompt:
        "Which question word asks about the place where an event happened?",
      answer: mcq(["Where", "Who", "When", "Why"], 0),
      finalAnswer: "Where",
      steps: [
        s(
          "'Where' asks about place",
          "The other words ask about people, time and reason.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-news-2",
      difficulty: "foundation",
      prompt: "What is a headline?",
      answer: mcq(
        [
          "A long paragraph at the end of a report",
          "A short title that sums up the news story",
          "The name of the reporter",
          "A weather forecast",
        ],
        1,
      ),
      finalAnswer: "A short title that sums up the news story",
      steps: [
        s(
          "A headline is a short title",
          "It tells the reader the main point at a glance.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-news-3",
      difficulty: "standard",
      prompt:
        "Read the report. How many homes had knee-deep water by 6:00 a.m. on Tuesday?",
      diagram: floodReport(false),
      answer: mcq(["20", "45", "200", "30"], 1),
      finalAnswer: "45",
      steps: [
        s(
          "Find the detail in the second sentence",
          "The report says water was knee-deep in 45 homes.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-news-4",
      difficulty: "standard",
      prompt: "Complete the table. What answers 'Why?' in the report?",
      diagram: fiveWsTable(true),
      answer: mcq(
        [
          "Heavy rain in the upper areas near Mount Kenya",
          "A school was closed",
          "The chief was late",
          "Maize flour was delivered",
        ],
        0,
      ),
      finalAnswer: "Heavy rain in the upper areas near Mount Kenya",
      steps: [
        s(
          "The cause is stated in the fourth sentence",
          "Officials said the river rose because of heavy rain upstream.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-news-5",
      difficulty: "standard",
      prompt:
        "A different reporter says: 'The careless county officials did nothing useful for the poor villagers.' Which statement is true?",
      answer: mcq(
        [
          "It is objective because it names the officials",
          "It is biased because it uses loaded words such as 'careless' and 'nothing useful'",
          "It is a headline",
          "It answers the question 'when'",
        ],
        1,
      ),
      finalAnswer:
        "It is biased because it uses loaded words such as 'careless' and 'nothing useful'",
      steps: [
        s(
          "The words show the reporter's feelings",
          "They judge the officials instead of giving facts, which is bias.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-news-6",
      difficulty: "advanced",
      prompt:
        "Read the report. Which sentence is the best one-sentence summary?",
      diagram: floodReport(true),
      answer: mcq(
        [
          "A river in Kirinyaga broke its banks after heavy rain, flooding 45 homes and sending about 200 people to a school, with help sent by the county.",
          "Mr Njeru is the village chief of Kiambatha.",
          "Maize flour was delivered to a school.",
          "Residents should stay at home and not cross rivers anywhere in Kenya.",
        ],
        0,
      ),
      finalAnswer:
        "A river in Kirinyaga broke its banks after heavy rain, flooding 45 homes and sending about 200 people to a school, with help sent by the county.",
      steps: [
        s(
          "A summary covers the main facts of the whole report",
          "It needs the event, the cause, the effect and the response.",
          "M1",
        ),
        s(
          "Only the first option includes all of these",
          "The others give single details or add false information.",
          "A1",
        ),
      ],
    }),
  ],
});

export const listeningSpeaking9: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "oral-literature",
      title: "Oral literature",
      description:
        "Riddles, tongue twisters and proverbs, and the performance and interpretation of oral poetry.",
      concepts: [riddlesAndProverbs, oralPoetry],
    },
    {
      slug: "speaking-and-listening-skills",
      title: "Speaking and listening skills",
      description:
        "Delivering persuasive speeches and listening critically to news and media reports.",
      concepts: [persuasiveSpeeches, newsReports],
    },
  ],
};
