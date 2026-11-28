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

/* KICD Grade 6 English, strand: Reading.
 * Sub-strands: reading comprehension; reading for pleasure. */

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
            s("Use clues in the text", reason, "M1"),
            s(
              options[correct],
              "This is the only option the text supports.",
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

const lateStory = passage(
  "prose",
  [
    "Achieng woke up when the sun was already high. She jumped out of bed, grabbed her bag and ran without eating breakfast. Her uniform was crumpled, and she held her shoes in her hand.",
    "At the gate, she saw that the field was empty. The sound of the school bell had long faded. Mr Otieno looked at his watch and then at her. Achieng lowered her eyes and said nothing.",
  ],
  { title: "A late morning" },
);

const inferenceTable = (missing: boolean) =>
  table(
    ["Clue in the text", "What we can infer"],
    [
      ["She grabbed her bag and ran", "She was in a hurry"],
      ["She did not eat breakfast", "She had no time"],
      [
        "The field was empty and the bell had faded",
        missing ? "?" : "She was late for school",
      ],
      ["She lowered her eyes", "She felt ashamed"],
    ],
    "Reading between the lines",
  );

const sleepyFarm = passage(
  "prose",
  [
    "Kamau keeps goats, chickens and a small vegetable garden. Every morning he milks the goat and feeds the chickens. He then waters the kale and spinach before going to school.",
    "In the evening, he collects the eggs and shuts the chickens in their house so that the fox cannot get them. He sells extra eggs and vegetables to his neighbours.",
  ],
  { title: "Kamau's small farm" },
);

const noteFlow = (missing: boolean) =>
  flow(
    "Making short notes and a summary",
    [
      [
        "Read the text carefully",
        "Read it once for the general idea and again for the details.",
        "eye",
      ],
      [
        "Underline key words",
        "Choose names, places, actions and important facts.",
        "search",
      ],
      missing
        ? ["?"]
        : [
            "Write short notes",
            "Use single words or short phrases, not full sentences. Leave out examples and decoration.",
            "bulb",
          ],
      [
        "Join the notes into a summary",
        "Use your own words and full sentences. A summary is much shorter than the original.",
        "check",
      ],
    ],
    { caption: "Follow these steps to take notes and summarise." },
  );

const characterTable = (missing: boolean) =>
  table(
    ["What the character says or does", "What it shows about the character"],
    [
      [
        "Wanjiru shares her lunch with a hungry boy",
        "She is kind and generous",
      ],
      [
        "Otieno studies every night, even when he is tired",
        missing ? "?" : "He is hardworking",
      ],
      ["Kimani blames others when he breaks a cup", "He is dishonest"],
      ["Zawadi stays calm when the lights go out", "She is brave"],
    ],
    "Learning about characters",
  );

const settingStory = passage(
  "prose",
  [
    "The sun had just climbed over Mount Kenya when Njeri reached the market in Nyeri. The air smelled of fresh coriander and roasted maize. Traders shouted the prices of tomatoes, and bicycles rang their bells between the stalls.",
    "Njeri smiled. It was Saturday morning, and the busy market was her favourite place in the whole world.",
  ],
  { title: "Saturday at the market" },
);

const settingTable = table(
  ["Part of the setting", "Example from the story"],
  [
    ["Place", "A market in Nyeri"],
    ["Time", "Saturday morning, just after sunrise"],
    ["Mood", "Busy, lively and happy"],
  ],
  "Setting: where, when and mood",
);

const poemRain = passage(
  "poem",
  [
    "The [big brown bull] [bellowed] by the barn,",
    "Beside the [bright blue] bucket.",
    "The sun was as [hot as a fire] on the farm,",
    "And the milk was as [white as snow].",
  ],
  { title: "Morning on the farm" },
);

const deviceTable = (missing: boolean) =>
  table(
    ["Device", "What it does", "Example"],
    [
      [
        "Alliteration",
        "Repeats the same first sound in nearby words",
        missing ? "?" : "Peter picked purple plums",
      ],
      ["Simile", "Compares two things using like or as", "as brave as a lion"],
      ["Simile", "Compares two things using like or as", "ran like the wind"],
    ],
    "Poetic devices",
  );

const thunderPoem = passage(
  "poem",
  [
    "The wind whispers through the wheat,",
    "Soft as a sleeping child.",
    "The river runs like a silver snake,",
    "Wide and cool and wild.",
  ],
  { title: "After the rain" },
);

/* ------------------------------------------------------------------ */
/* 1. Reading between the lines                                       */
/* ------------------------------------------------------------------ */

const inference = makeConcept({
  slug: "e6-inference",
  title: "Reading between the lines",
  summary:
    "Use clues in a text to work out what the writer does not say directly.",
  lesson: {
    objectives: [
      "Tell the difference between what a text says and what it suggests",
      "Use clues to make an inference",
      "Support an answer with evidence from the passage",
    ],
    explanation: [
      "Writers do not always tell us everything directly. Sometimes they give clues, and we must work out the meaning ourselves. This is called making an inference, or reading between the lines.",
      "Think of a detective. A detective finds clues and puts them together to find the answer. In the story of Achieng, we are not told that she is late. But she runs without breakfast, the field is empty and the bell has faded, so we can infer she was late.",
      "To make an inference, ask: What does the text say? What clues do I see? What do I already know? Then put these together. Your answer must make sense and be supported by the text. A guess with no clues is not an inference.",
      "When you answer a question, give your answer and then the evidence: 'Achieng was ashamed because she lowered her eyes and said nothing.' Using the word 'because' with a clue from the text makes your answer strong.",
    ],
    keyFacts: [
      {
        title: "Inference",
        statement:
          "A conclusion made from clues in the text and what you already know.",
      },
      {
        title: "Clues",
        statement:
          "Actions, words, feelings and descriptions that point to a hidden idea.",
      },
      {
        title: "Evidence",
        statement: "Always support an answer with a detail from the passage.",
      },
      {
        title: "Not a guess",
        statement:
          "An inference must be based on clues, not on imagination alone.",
      },
    ],
    workedExample: {
      problem:
        "Read the story. How do you think Achieng felt at the gate? Give a reason.",
      diagram: lateStory,
      steps: [
        "Look for clues: she lowered her eyes and said nothing.",
        "People who feel ashamed or guilty often look down and stay quiet.",
        "So we can infer how she felt and support it with the clue.",
      ],
      answer:
        "She felt ashamed, because she lowered her eyes and said nothing.",
    },
    commonMistakes: [
      "Giving an answer with no evidence from the text",
      "Writing something the text does not support",
      "Copying a whole sentence instead of choosing the clue that matters",
    ],
    realLifeLink:
      "We make inferences every day. If we see dark clouds and people carrying umbrellas, we infer that it will rain, even if nobody tells us.",
    diagrams: [lateStory, inferenceTable(false)],
  },
  principles: [
    {
      kind: "principle",
      title: "Evidence",
      statement: "A good inference is supported by clues in the text.",
    },
  ],
  questions: [
    mc(
      "eng6-inf-1",
      "foundation",
      "Read the story of Achieng. What can we infer about her morning?",
      [
        "She woke up early",
        "She was in a hurry",
        "She had a big breakfast",
        "She enjoyed the walk",
      ],
      1,
      "She grabbed her bag and ran, so she was in a hurry.",
      lateStory,
    ),
    mc(
      "eng6-inf-2",
      "foundation",
      "Which of these is an inference?",
      [
        "Achieng held her shoes in her hand.",
        "Mr Otieno looked at his watch.",
        "Achieng was ashamed.",
        "The bell had faded.",
      ],
      2,
      "The text does not say she was ashamed; we work it out from clues.",
    ),
    mc(
      "eng6-inf-3",
      "standard",
      "Use the table. What goes in the missing box?",
      [
        "She was late for school",
        "She was winning a race",
        "She was going to bed",
        "She was very happy",
      ],
      0,
      "An empty field and a faded bell show that lessons had begun.",
      inferenceTable(true),
    ),
    tx(
      "eng6-inf-4",
      "standard",
      "Look at the story. Which word tells us that Achieng was ashamed: 'lowered', 'bag' or 'gate'? Write one word.",
      ["lowered", "Lowered"],
      "lowered",
      "She lowered her eyes, which is a sign of shame.",
      lateStory,
    ),
    mc(
      "eng6-inf-5",
      "standard",
      "Read the passage. Why did Mama Zawadi carry an umbrella?",
      [
        "She wanted to sell it",
        "She expected rain",
        "She was going to the beach",
        "She was cold",
      ],
      1,
      "Dark clouds were gathering, so she expected rain.",
      passage(
        "prose",
        [
          "Dark clouds gathered over the hills. Mama Zawadi hurried to bring in the washing. She picked up her umbrella and told the children to stay close to the house.",
        ],
        { title: "Dark clouds" },
      ),
    ),
    mc(
      "eng6-inf-6",
      "advanced",
      "Which answer is best supported by the evidence in the story of Achieng?",
      [
        "Mr Otieno was happy because he looked at his watch.",
        "Achieng was probably late and felt ashamed, because the field was empty and she lowered her eyes.",
        "Achieng was a lazy girl who never works.",
        "The school had closed forever.",
      ],
      1,
      "Only this answer uses clues from the story and does not add facts that are not there.",
      lateStory,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Note-taking and short summaries                                 */
/* ------------------------------------------------------------------ */

const notes = makeConcept({
  slug: "e6-note-taking",
  title: "Note-taking and short summaries",
  summary:
    "Pick out the key points of a text, write short notes and join them into a summary.",
  lesson: {
    objectives: [
      "Identify the key points in a short text",
      "Write notes using single words and phrases",
      "Write a short summary in your own words",
    ],
    explanation: [
      "Notes are a short record of the most important points in a text. We take notes to remember what we have read or heard. Notes are not full sentences. They are key words and short phrases, such as 'milks goat' or 'sells eggs'.",
      "To take notes, first read the text carefully. Then underline the key words: names, places, actions and main facts. Leave out examples, repeated ideas and small details. Use abbreviations that you will understand later.",
      "A summary is a short account of the main points of a text in your own words. A good summary is clear, accurate and much shorter than the original. It does not include your opinion. Write it in full sentences, joined with words such as and, then, so and because.",
      "Look at the story of Kamau's farm. Notes: keeps goats, chickens, garden; mornings: milks goat, feeds chickens, waters kale; evening: collects eggs, shuts chickens in; sells extra to neighbours. Summary: Kamau looks after goats, chickens and a garden before and after school, and sells extra produce.",
    ],
    keyFacts: [
      {
        title: "Notes",
        statement: "Key words and short phrases, not full sentences.",
      },
      {
        title: "Summary",
        statement: "A short account of the main points in your own words.",
      },
      {
        title: "Leave out",
        statement: "Examples, repeated ideas and small details.",
      },
      { title: "Own words", statement: "Do not copy long parts of the text." },
    ],
    workedExample: {
      problem: "Write notes from the first paragraph of 'Kamau's small farm'.",
      diagram: sleepyFarm,
      steps: [
        "Underline the key words: goats, chickens, garden, milks, feeds, waters.",
        "Write them as short phrases.",
      ],
      answer:
        "Keeps goats, chickens, garden; mornings: milks goat, feeds chickens, waters kale and spinach.",
    },
    commonMistakes: [
      "Copying whole sentences into notes",
      "Adding your own opinion to a summary",
      "Making the summary as long as the original text",
    ],
    realLifeLink:
      "Pupils take notes in class, and a good summary of a news item or announcement helps you tell your family what happened.",
    diagrams: [noteFlow(false), sleepyFarm],
  },
  principles: [
    {
      kind: "principle",
      title: "Brevity",
      statement:
        "Notes and summaries keep only the main points, using as few words as possible.",
    },
  ],
  questions: [
    mc(
      "eng6-note-1",
      "foundation",
      "Which is the best set of notes for 'Kamau milks the goat every morning'?",
      [
        "Kamau is a good boy who works hard at home",
        "milks goat - mornings",
        "Every morning Kamau milks the goat",
        "the goat",
      ],
      1,
      "Notes use key words and short phrases.",
      sleepyFarm,
    ),
    mc(
      "eng6-note-2",
      "foundation",
      "A summary should be",
      [
        "longer than the text",
        "a copy of the text",
        "full of your opinions",
        "short and in your own words",
      ],
      3,
      "A summary is shorter and uses your own words.",
    ),
    mc(
      "eng6-note-3",
      "standard",
      "The flow chart is missing a step. What is it?",
      [
        "Write short notes",
        "Copy the whole text",
        "Add your opinion",
        "Stop reading",
      ],
      0,
      "After underlining the key words, you write short notes.",
      noteFlow(true),
    ),
    tx(
      "eng6-note-4",
      "standard",
      "How many different animals does Kamau keep? Write the number in the story of his farm.",
      ["2", "two"],
      "2",
      "He keeps goats and chickens.",
      sleepyFarm,
    ),
    mc(
      "eng6-note-5",
      "standard",
      "Read the story. Which is the best summary?",
      [
        "Kamau likes goats.",
        "Kamau looks after goats, chickens and a garden before and after school, and sells extra produce to his neighbours.",
        "The fox wants to eat the chickens in the evening.",
        "Kamau milks the goat, feeds the chickens, waters the kale and the spinach, collects the eggs, shuts the chickens in their house and sells the eggs.",
      ],
      1,
      "It covers the main points briefly. The last option is too long and the others miss main points.",
      sleepyFarm,
    ),
    mc(
      "eng6-note-6",
      "advanced",
      "Which detail should be left out of a short summary of Kamau's day?",
      [
        "He sells extra eggs and vegetables",
        "He looks after animals and a garden",
        "He is a pupil who goes to school",
        "The fox is red",
      ],
      3,
      "The colour of the fox is a small detail that does not matter to the main points.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Characters and setting                                          */
/* ------------------------------------------------------------------ */

const characters = makeConcept({
  slug: "e6-characters-setting",
  title: "Characters and setting in stories",
  summary:
    "Describe characters from what they say and do, and describe the place, time and mood of a story.",
  lesson: {
    objectives: [
      "Describe a character using words and actions",
      "Identify the setting of a story",
      "Explain how the setting creates a mood",
    ],
    explanation: [
      "Characters are the people or animals in a story. The main character is the one the story is mostly about. A writer shows us what a character is like through what the character says, does and thinks, and through what others say about him or her.",
      "If Wanjiru shares her lunch with a hungry boy, we learn that she is kind. If Kimani blames others when he breaks a cup, we learn that he is dishonest. We use words such as kind, brave, hardworking, lazy, greedy and honest to describe characters.",
      "The setting of a story is where and when it happens. It includes the place (a market in Nyeri), the time (Saturday morning) and often the mood or feeling. In the story of Njeri, the smells, sounds and busy traders make the market lively and happy.",
      "When you describe a character or setting, always give a reason from the story. Say 'Wanjiru is kind because she shares her lunch.' This shows that you have read carefully.",
    ],
    keyFacts: [
      { title: "Character", statement: "A person or animal in a story." },
      {
        title: "Traits",
        statement: "A character's qualities, such as kind, brave or lazy.",
      },
      {
        title: "Setting",
        statement: "The place, the time and the mood of a story.",
      },
      {
        title: "Evidence",
        statement: "Support what you say with what the character says or does.",
      },
    ],
    workedExample: {
      problem:
        "What kind of girl is Njeri, and what is the setting of the story?",
      diagram: settingStory,
      steps: [
        "Njeri smiled and says the market is her favourite place, so she is happy and enjoys busy places.",
        "The place is a market in Nyeri, the time is Saturday morning.",
      ],
      answer:
        "Njeri is a happy girl. The setting is a busy market in Nyeri on a Saturday morning.",
    },
    commonMistakes: [
      "Describing a character without giving any reason",
      "Mixing up the setting with the plot",
      "Using only one word such as 'good' for every character",
    ],
    realLifeLink:
      "When you tell a friend about a film or a book, you describe who was in it and where it happened.",
    diagrams: [characterTable(false), settingTable, settingStory],
  },
  principles: [
    {
      kind: "definition",
      title: "Setting",
      statement: "The setting is the place and time in which a story happens.",
    },
  ],
  questions: [
    mc(
      "eng6-chr-1",
      "foundation",
      "Wanjiru shares her lunch with a hungry boy. She is",
      ["greedy", "kind", "rude", "lazy"],
      1,
      "Sharing food with someone in need shows kindness.",
    ),
    mc(
      "eng6-chr-2",
      "foundation",
      "Read the story of Njeri. Where does it take place?",
      ["On a farm", "In a school", "At a market", "On a bus"],
      2,
      "Njeri reached the market in Nyeri.",
      settingStory,
    ),
    mc(
      "eng6-chr-3",
      "standard",
      "Use the table. What goes in the missing box for Otieno?",
      ["He is hardworking", "He is lazy", "He is rude", "He is dishonest"],
      0,
      "Studying every night even when tired shows hard work.",
      characterTable(true),
    ),
    tx(
      "eng6-chr-4",
      "standard",
      "In the story of Njeri, on which day of the week does it take place?",
      ["Saturday", "saturday"],
      "Saturday",
      "The story says it was Saturday morning.",
      settingStory,
    ),
    mc(
      "eng6-chr-5",
      "standard",
      "What is the mood of the market in the story?",
      [
        "Sad and quiet",
        "Lively and happy",
        "Dangerous and scary",
        "Cold and lonely",
      ],
      1,
      "Smells, noises and Njeri's smile show a lively, happy mood.",
      settingTable,
    ),
    mc(
      "eng6-chr-6",
      "advanced",
      "Zawadi stays calm when the lights go out and helps the little ones to find the door. Which statement is best?",
      [
        "Zawadi is brave and caring because she stays calm and helps others.",
        "Zawadi is afraid because it is dark.",
        "Zawadi is lazy because she does not run.",
        "The story is set in the daytime.",
      ],
      0,
      "Her actions show bravery and care, and the lights going out suggests it was dark.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Alliteration and similes                                        */
/* ------------------------------------------------------------------ */

const poems = makeConcept({
  slug: "e6-alliteration-simile",
  title: "Poems: alliteration and similes",
  summary:
    "Find and explain alliteration and similes that make poems musical and vivid.",
  lesson: {
    objectives: [
      "Identify alliteration in a poem",
      "Identify similes and explain what is compared",
      "Make your own simple alliteration and similes",
    ],
    explanation: [
      "Poets use special devices to make their poems enjoyable. One is alliteration, where nearby words begin with the same sound: 'Peter picked purple plums' or 'the big brown bull bellowed'. Alliteration makes a poem musical and easy to remember.",
      "A simile is a comparison of two different things using the words 'like' or 'as'. 'As brave as a lion' compares a brave person to a lion. 'The river runs like a silver snake' compares the river to a snake. Similes help us to see pictures in our minds.",
      "When you explain a simile, name the two things compared and the quality they share. In 'soft as a sleeping child', the wind is compared to a child, and what they share is softness and gentleness.",
      "Try to make your own. For alliteration, choose a sound and repeat it: 'Wanjiru washed the white walls.' For similes, think of a quality and a good comparison: 'as tall as a tree', 'as quick as lightning'. Avoid worn-out comparisons and try to use fresh ones.",
    ],
    keyFacts: [
      {
        title: "Alliteration",
        statement: "Repeating the same first sound in nearby words.",
      },
      { title: "Simile", statement: "A comparison using like or as." },
      {
        title: "Effect",
        statement: "Alliteration adds music; similes add pictures.",
      },
      {
        title: "Explaining",
        statement: "Name the two things compared and the quality they share.",
      },
    ],
    workedExample: {
      problem: "Explain the simile: 'The river runs like a silver snake.'",
      diagram: thunderPoem,
      steps: [
        "The river is compared to a snake using the word 'like'.",
        "Both are long, shiny and winding.",
      ],
      answer:
        "The river is compared to a silver snake to show that it is long, shiny and winding.",
    },
    commonMistakes: [
      "Calling every repeated word alliteration; it must be the same starting sound",
      "Forgetting that a simile needs 'like' or 'as'",
      "Naming a simile but not explaining what the comparison shows",
    ],
    realLifeLink:
      "Songs, adverts and everyday speech are full of alliteration and similes: 'as busy as a bee', 'safe and sound', 'fast like a cheetah'.",
    diagrams: [deviceTable(false), poemRain, thunderPoem],
  },
  principles: [
    {
      kind: "definition",
      title: "Alliteration",
      statement:
        "Alliteration is the repetition of the same first sound in words that are close together.",
    },
    {
      kind: "definition",
      title: "Simile",
      statement: "A simile compares two different things using like or as.",
    },
  ],
  questions: [
    mc(
      "eng6-sim-1",
      "foundation",
      "Which sentence has alliteration?",
      [
        "The cat sat on the mat.",
        "Sammy sold seven sweet sodas.",
        "The boy ran home.",
        "Mama is cooking.",
      ],
      1,
      "The words Sammy, sold, seven, sweet and sodas begin with the same sound.",
    ),
    mc(
      "eng6-sim-2",
      "foundation",
      "Which is a simile?",
      [
        "The boy is a lion.",
        "The boy is as brave as a lion.",
        "The boy is brave.",
        "The brave boy ran.",
      ],
      1,
      "It compares using the word 'as'.",
    ),
    mc(
      "eng6-sim-3",
      "standard",
      "Use the table. What goes in the missing box for alliteration?",
      [
        "Peter picked purple plums",
        "as brave as a lion",
        "ran like the wind",
        "the sun is hot",
      ],
      0,
      "Peter, picked, purple and plums all begin with the same sound.",
      deviceTable(true),
    ),
    tx(
      "eng6-sim-4",
      "standard",
      "Read 'After the rain'. In 'Soft as a sleeping child', what is the wind compared to? Write the answer in one or two words.",
      ["a sleeping child", "sleeping child", "a child", "child"],
      "a sleeping child",
      "The wind is compared to a sleeping child.",
      thunderPoem,
    ),
    mc(
      "eng6-sim-5",
      "standard",
      "Which highlighted phrase in the poem is an example of alliteration?",
      ["big brown bull", "hot as a fire", "white as snow", "by the barn"],
      0,
      "Big, brown and bull begin with the same sound.",
      poemRain,
    ),
    mc(
      "eng6-sim-6",
      "advanced",
      "In 'The river runs like a silver snake', what do the river and the snake share?",
      [
        "Both are long, shiny and winding",
        "Both are dangerous",
        "Both are loud",
        "Both are very small",
      ],
      0,
      "A river and a snake both stretch out, shine and curve.",
      img(
        LANG_IMG.savanna,
        "A river winding through a wide Kenyan landscape",
        "A winding river can look like a snake.",
      ),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const reading6: StrandSeed = {
  slug: "reading",
  title: "Reading",
  subStrands: [
    {
      slug: "reading-comprehension",
      title: "Reading comprehension",
      description:
        "Making inferences, taking notes and writing short summaries.",
      concepts: [inference, notes],
    },
    {
      slug: "reading-for-pleasure",
      title: "Reading for pleasure",
      description:
        "Characters and setting in stories; alliteration and similes in poems.",
      concepts: [characters, poems],
    },
  ],
};
