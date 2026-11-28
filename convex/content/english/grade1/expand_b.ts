import {
  bq,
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

/* KICD Grade 1 English (Lower Primary) — second expansion strand.
 * New ground beyond "Phonics and Letters" and expand_a: action words,
 * describing words, rhyming words, speaking and listening, and reading
 * short stories. Question keys are prefixed "e1b-" to stay unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const actionTable = table(
  ["Action word", "What it tells us"],
  [
    ["run", "we move fast on our feet"],
    ["jump", "we push up into the air"],
    ["eat", "we take in food"],
    ["read", "we look at words in a book"],
    ["sleep", "we rest with our eyes closed"],
  ],
  "Action words tell what we do",
);

const describeTable = table(
  ["Describing word", "What it tells us"],
  [
    ["big", "how large something is"],
    ["small", "how little something is"],
    ["red", "a colour"],
    ["hot", "how warm something is"],
    ["happy", "a feeling"],
  ],
  "Describing words tell more about things",
);

const rhymePoem = passage(
  "poem",
  [
    "I see a cat.",
    "The cat has a hat.",
    "It sits on a mat.",
    "I like that cat.",
  ],
  { title: "The Cat and the Hat", caption: "Say the rhyming words together." },
);

const rainPoem = passage(
  "poem",
  [
    "The rain comes down.",
    "It makes a sound.",
    "The plants grow tall.",
    "The farmers smile.",
  ],
  { title: "The Rain", caption: "Read each line slowly." },
);

const listenPassage = passage(
  "prose",
  [
    "Put your book on the desk.",
    "Open your book.",
    "Read page one.",
  ],
  { title: "Listen carefully", caption: "Follow each instruction." },
);

const helloDialogue = passage(
  "dialogue",
  [
    "Teacher: Good morning, class.",
    "Pupils: Good morning, teacher.",
    "Teacher: Open your books.",
  ],
  { title: "Morning in class", caption: "Read the dialogue aloud." },
);

const henStory = passage(
  "prose",
  [
    "Juma has a hen.",
    "The hen lays eggs.",
    "Juma sells the eggs at the market.",
    "With the money, Juma buys sugar.",
  ],
  { title: "Juma and the Hen", caption: "Read the story carefully." },
);

/* ================================================================== */
/* Concept 1: Action words                                            */
/* ================================================================== */

const actionWords = makeConcept({
  slug: "e1b-action-words",
  title: "Action words",
  summary:
    "Learn words that tell what we do, like run, jump, eat and read.",
  lesson: {
    objectives: [
      "Recognise words that tell what we do",
      "Use action words in simple sentences",
      "Match action words to what people and animals do",
    ],
    explanation: [
      "Action words, also called doing words or verbs, tell what someone or something does. 'Run', 'jump', 'eat' and 'read' are all action words.",
      "People do many actions: we run, we jump, we eat, we drink, we read and we write. Animals do actions too: a bird flies, a fish swims and a hen lays eggs.",
      "An action word tells us the doing part of a sentence. In 'The dog barks', the action word is 'barks'.",
    ],
    keyFacts: [
      { title: "Action word", statement: "An action word tells what we do, like 'run' or 'eat'." },
      { title: "People", statement: "We run, jump, read, write and play." },
      { title: "Animals", statement: "A bird flies, a fish swims and a hen lays eggs." },
      { title: "Doing part", statement: "The action word is the doing part of a sentence." },
    ],
    workedExample: {
      problem: "Which word is the action word in 'The baby cries.'?",
      diagram: actionTable,
      steps: [
        "Look for the word that tells what the baby does.",
        "'Cries' tells the doing, so 'cries' is the action word.",
      ],
      answer: "cries",
    },
    commonMistakes: [
      "Choosing a describing word like 'big' instead of an action word",
      "Forgetting that animals have action words too",
      "Mixing up 'run' and 'ran'",
    ],
    realLifeLink:
      "You use action words when you tell your mother what you did at school.",
    diagrams: [
      actionTable,
      img(LANG_IMG.readingTree, "Children playing and reading outdoors"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Action word",
      statement:
        "An action word (verb) tells what someone or something does.",
    },
    {
      kind: "principle",
      title: "Finding the action",
      statement:
        "Ask 'what is happening?' to find the action word in a sentence.",
    },
  ],
  questions: [
    q1(
      "e1b-act-01",
      "foundation",
      "Which word tells what we do with our feet?",
      mcq(["run", "red", "big", "slow"], 0),
      "run",
      ["We run on our feet.", "Choose the doing word."],
    ),
    q1(
      "e1b-act-02",
      "foundation",
      "What does a bird do?",
      mcq(["fly", "dig", "read", "write"], 0),
      "fly",
      ["Birds fly in the air.", "Choose the bird's action."],
    ),
    q1(
      "e1b-act-03",
      "foundation",
      "What do we do at night?",
      mcq(["sleep", "run", "jump", "sing"], 0),
      "sleep",
      ["We sleep at night.", "Choose the night action."],
    ),
    q1(
      "e1b-act-04",
      "foundation",
      "What do we do with a book?",
      mcq(["read", "eat", "drink", "sleep"], 0),
      "read",
      ["We read books.", "Choose the book action."],
    ),
    q1(
      "e1b-act-05",
      "foundation",
      "What do children do at playtime?",
      mcq(["play", "sleep", "read", "write"], 0),
      "play",
      ["Children play at playtime.", "Choose the play action."],
    ),
    q1(
      "e1b-act-06",
      "foundation",
      "Write a word that tells what we do with food.",
      text(["eat", "eating"]),
      "eat",
      ["We eat food.", "Write the doing word."],
    ),
    q1(
      "e1b-act-07",
      "foundation",
      "Which word tells an action?",
      mcq(["jump", "blue", "soft", "hot"], 0),
      "jump",
      ["'Jump' tells what we do; the others describe.", "Find the doing word."],
    ),
    q1(
      "e1b-act-08",
      "foundation",
      "What do we do with water?",
      mcq(["drink", "read", "write", "play"], 0),
      "drink",
      ["We drink water.", "Choose the water action."],
    ),
    q1(
      "e1b-act-09",
      "foundation",
      "What do fish do in water?",
      mcq(["swim", "fly", "read", "dig"], 0),
      "swim",
      ["Fish swim in water.", "Choose the fish action."],
    ),
    q1(
      "e1b-act-10",
      "foundation",
      "What do we do when we see a nice song?",
      mcq(["sing", "sleep", "eat", "sit"], 0),
      "sing",
      ["We sing songs.", "Choose the song action."],
    ),
    q1(
      "e1b-act-11",
      "standard",
      "Kamau ___ a book every day. Which word fits?",
      mcq(["reads", "red", "big", "slow"], 0),
      "reads",
      ["Kamau reads a book.", "Choose the action word."],
    ),
    q1(
      "e1b-act-12",
      "standard",
      "Which sentence is written correctly?",
      mcq(
        [
          "The dog barks.",
          "The dog bark.",
          "Dog the barks.",
          "The barks dog.",
        ],
        0,
      ),
      "The dog barks.",
      ["The correct order is 'The dog barks.'", "Check the word order."],
    ),
    q1(
      "e1b-act-13",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        [
          "She sings a song.",
          "She a sings song.",
          "Sings she song a.",
          "A song she sings.",
        ],
        0,
      ),
      "She sings a song.",
      ["The words go: She sings a song.", "Order the words."],
      sentenceSim(["She", "sings", "a", "song."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1b-act-14",
      "standard",
      "Which word does NOT belong with run, jump and eat?",
      mcq(["run", "jump", "eat", "blue"], 3),
      "blue",
      ["'Blue' is a colour, not an action.", "Find the odd one out."],
    ),
    q1(
      "e1b-act-15",
      "standard",
      "Which sentence uses an action word?",
      mcq(
        [
          "The baby cries.",
          "The baby is red.",
          "The baby is big.",
          "The baby is slow.",
        ],
        0,
      ),
      "The baby cries.",
      ["'Cries' is the action word.", "Find the sentence with doing."],
    ),
    q1(
      "e1b-act-16",
      "standard",
      "Write a sentence using the word 'run'.",
      text([
        "i run fast",
        "we run fast",
        "i run to school",
        "amina runs fast",
        "the boy runs fast",
        "i like to run",
      ]),
      "e.g. I run fast.",
      ["Write a complete sentence with 'run'.", "Any sensible sentence using 'run' works."],
    ),
    q1(
      "e1b-act-17",
      "standard",
      "What does the hen do?",
      mcq(["lays eggs", "reads books", "swims", "writes"], 0),
      "lays eggs",
      ["A hen lays eggs.", "Choose the hen's action."],
    ),
    q1(
      "e1b-act-18",
      "standard",
      "Which word does NOT belong with run, jump and swim?",
      mcq(["run", "jump", "swim", "happy"], 3),
      "happy",
      ["'Happy' is a feeling, not an action.", "Find the odd one out."],
    ),
    q1(
      "e1b-act-19",
      "standard",
      "The baby ___ loudly. Which word fits best?",
      mcq(["cries", "red", "big", "slow"], 0),
      "cries",
      ["The baby cries loudly.", "Choose the action word."],
    ),
    q1(
      "e1b-act-20",
      "standard",
      "Which word is an action word?",
      mcq(["write", "paper", "desk", "pen"], 0),
      "write",
      ["'Write' tells what we do.", "Choose the doing word."],
    ),
    bq({
      key: "e1b-act-21",
      difficulty: "advanced",
      prompt: "Write a sentence that uses an action word.",
      answer: text([
        "i like to run",
        "we play ball",
        "the bird can fly",
        "i read my book",
        "amina sings well",
        "the dog can run",
        "i jump high",
      ]),
      finalAnswer: "e.g. I like to run.",
      steps: [
        ["An action word tells what we do.", "Choose a doing word like run, play or read.", "B1"],
        ["Write a complete sentence with a capital letter and full stop.", "Any sensible sentence with an action word is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence using an action word."],
    }),
    q1(
      "e1b-act-22",
      "advanced",
      "Which sentence tells what someone does?",
      mcq(
        [
          "Otieno kicks the ball.",
          "Otieno is a ball.",
          "Otieno the ball.",
          "Ball Otieno kicks is.",
        ],
        0,
      ),
      "Otieno kicks the ball.",
      ["'Kicks' tells what Otieno does.", "Find the sentence with doing."],
    ),
    q1(
      "e1b-act-23",
      "advanced",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        ["We play ball.", "Play we ball.", "We ball play.", "Ball play we."],
        0,
      ),
      "We play ball.",
      ["The words go: We play ball.", "Order the words."],
      sentenceSim(["We", "play", "ball."], {
        interactive: false,
        hideResult: true,
      }),
    ),
  ],
});

/* ================================================================== */
/* Concept 2: Describing words                                        */
/* ================================================================== */

const describingWords = makeConcept({
  slug: "e1b-describing-words",
  title: "Describing words",
  summary:
    "Learn words that tell more about things, like big, red, hot and happy.",
  lesson: {
    objectives: [
      "Recognise describing words in sentences",
      "Match describing words to things they describe",
      "Use describing words to tell about size, colour, feeling and more",
    ],
    explanation: [
      "Describing words tell us more about a thing. 'Big', 'small', 'red', 'hot' and 'happy' are describing words.",
      "We can describe size (big, small), colour (red, blue), temperature (hot, cold), speed (fast, slow) and feelings (happy, sad).",
      "In the sentence 'The elephant is big', the word 'big' describes the elephant.",
    ],
    keyFacts: [
      { title: "Size", statement: "Big and small describe size." },
      { title: "Colour", statement: "Red, blue, green and yellow are colours." },
      { title: "Temperature", statement: "Hot and cold describe warmth." },
      { title: "Feelings", statement: "Happy and sad describe feelings." },
    ],
    workedExample: {
      problem: "Which word describes the elephant: 'The elephant is ___.'?",
      diagram: describeTable,
      steps: [
        "An elephant is very large.",
        "The describing word for large is 'big', so the sentence is 'The elephant is big.'",
      ],
      answer: "big",
    },
    commonMistakes: [
      "Choosing an action word like 'run' instead of a describing word",
      "Mixing up 'hot' and 'cold'",
      "Forgetting that 'red' is a colour word",
    ],
    realLifeLink:
      "You use describing words every time you tell someone about your food, your toys or the weather.",
    diagrams: [
      describeTable,
      img(LANG_IMG.savanna, "Animals of different sizes on the savanna"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Describing word",
      statement:
        "A describing word (adjective) tells more about a thing, like its size, colour or feeling.",
    },
    {
      kind: "principle",
      title: "Opposites",
      statement:
        "Many describing words have opposites: big and small, hot and cold, fast and slow.",
    },
  ],
  questions: [
    q1(
      "e1b-desc-01",
      "foundation",
      "Which word tells how big something is?",
      mcq(["big", "run", "read", "sit"], 0),
      "big",
      ["'Big' tells size.", "Choose the size word."],
    ),
    q1(
      "e1b-desc-02",
      "foundation",
      "The elephant is very ___. Which word fits best?",
      mcq(["big", "small", "fast", "red"], 0),
      "big",
      ["An elephant is very big.", "Choose the size word."],
    ),
    q1(
      "e1b-desc-03",
      "foundation",
      "A mouse is ___. Which word fits best?",
      mcq(["small", "big", "tall", "fast"], 0),
      "small",
      ["A mouse is small.", "Choose the size word."],
    ),
    q1(
      "e1b-desc-04",
      "foundation",
      "The sun is ___. Which word fits best?",
      mcq(["hot", "cold", "small", "slow"], 0),
      "hot",
      ["The sun is hot.", "Choose the warmth word."],
    ),
    q1(
      "e1b-desc-05",
      "foundation",
      "Ice is ___. Which word fits best?",
      mcq(["cold", "hot", "big", "fast"], 0),
      "cold",
      ["Ice is cold.", "Choose the warmth word."],
    ),
    q1(
      "e1b-desc-06",
      "foundation",
      "Write a word that names a colour.",
      text(["red", "blue", "green", "yellow", "black", "white"]),
      "e.g. red",
      ["Colours are describing words.", "Write any colour word."],
    ),
    q1(
      "e1b-desc-07",
      "foundation",
      "Which word tells how you feel?",
      mcq(["happy", "run", "jump", "eat"], 0),
      "happy",
      ["'Happy' tells a feeling.", "Choose the feeling word."],
    ),
    q1(
      "e1b-desc-08",
      "foundation",
      "Which word tells speed?",
      mcq(["fast", "pen", "book", "door"], 0),
      "fast",
      ["'Fast' tells speed.", "Choose the speed word."],
    ),
    q1(
      "e1b-desc-09",
      "foundation",
      "The giraffe is ___. Which word fits best?",
      mcq(["tall", "small", "red", "cold"], 0),
      "tall",
      ["A giraffe is tall.", "Choose the size word."],
    ),
    q1(
      "e1b-desc-10",
      "foundation",
      "Which word means the room is not dirty?",
      mcq(["clean", "big", "hot", "fast"], 0),
      "clean",
      ["'Clean' means not dirty.", "Choose the describing word."],
    ),
    q1(
      "e1b-desc-11",
      "standard",
      "The ant is ___. Which word fits best?",
      mcq(["small", "big", "tall", "fast"], 0),
      "small",
      ["An ant is very small.", "Choose the size word."],
    ),
    q1(
      "e1b-desc-12",
      "standard",
      "Which pair of words are opposites?",
      mcq(
        ["big and small", "cat and dog", "run and jump", "red and blue"],
        0,
      ),
      "big and small",
      ["Big and small mean opposite sizes.", "Find the opposites."],
    ),
    q1(
      "e1b-desc-13",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        [
          "The cat is fat.",
          "The fat is cat.",
          "Cat the is fat.",
          "Is cat the fat.",
        ],
        0,
      ),
      "The cat is fat.",
      ["The words go: The cat is fat.", "Order the words."],
      sentenceSim(["The", "cat", "is", "fat."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1b-desc-14",
      "standard",
      "My shirt is ___. Which word fits best?",
      mcq(["red", "run", "read", "jump"], 0),
      "red",
      ["'Red' describes the shirt's colour.", "Choose the colour word."],
    ),
    q1(
      "e1b-desc-15",
      "standard",
      "Which word does NOT belong with big, small and hot?",
      mcq(["big", "small", "hot", "run"], 3),
      "run",
      ["'Run' is an action word, not a describing word.", "Find the odd one out."],
    ),
    q1(
      "e1b-desc-16",
      "standard",
      "Write a describing word for something that moves very fast.",
      text(["fast", "quick", "quickly"]),
      "fast",
      ["'Fast' describes quick movement.", "Write the describing word."],
    ),
    q1(
      "e1b-desc-17",
      "standard",
      "The ice cream is ___. Which word fits best?",
      mcq(["cold", "hot", "big", "tall"], 0),
      "cold",
      ["Ice cream is cold.", "Choose the warmth word."],
    ),
    q1(
      "e1b-desc-18",
      "standard",
      "Which sentence uses a describing word?",
      mcq(
        [
          "The ball is red.",
          "I kick the ball.",
          "The ball is mine.",
          "We see the ball.",
        ],
        0,
      ),
      "The ball is red.",
      ["'Red' describes the ball.", "Find the describing sentence."],
    ),
    q1(
      "e1b-desc-19",
      "standard",
      "Which word is the opposite of 'tall'?",
      mcq(["short", "big", "fast", "hot"], 0),
      "short",
      ["Short is the opposite of tall.", "Choose the opposite."],
    ),
    q1(
      "e1b-desc-20",
      "advanced",
      "Which animal is bigger?",
      mcq(["an elephant", "a mouse", "an ant", "a hen"], 0),
      "an elephant",
      ["An elephant is much bigger than the others.", "Compare the sizes."],
    ),
    bq({
      key: "e1b-desc-21",
      difficulty: "advanced",
      prompt: "Write a sentence with a describing word.",
      answer: text([
        "the sun is hot",
        "my bag is red",
        "the dog is big",
        "i am happy",
        "the ice is cold",
        "the mouse is small",
        "the car is fast",
      ]),
      finalAnswer: "e.g. The sun is hot.",
      steps: [
        ["A describing word tells more about a thing.", "Choose a word like big, red or hot.", "B1"],
        ["Write a complete sentence with a capital letter and full stop.", "Any sensible sentence with a describing word is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence using a describing word."],
    }),
    q1(
      "e1b-desc-22",
      "advanced",
      "The turtle is ___. Which word fits best?",
      mcq(["slow", "fast", "big", "hot"], 0),
      "slow",
      ["A turtle moves slowly.", "Choose the speed word."],
    ),
    q1(
      "e1b-desc-23",
      "advanced",
      "Which word best describes a sunny day?",
      mcq(["hot", "cold", "wet", "dark"], 0),
      "hot",
      ["A sunny day is hot.", "Choose the best describing word."],
    ),
  ],
});

/* ================================================================== */
/* Concept 3: Rhyming words                                           */
/* ================================================================== */

const rhymingWords = makeConcept({
  slug: "e1b-rhyming-words",
  title: "Rhyming words",
  summary:
    "Learn to hear and find words that rhyme, like cat and hat.",
  lesson: {
    objectives: [
      "Hear when two words rhyme",
      "Find the word that rhymes with a given word",
      "Say and write simple rhymes",
    ],
    explanation: [
      "Two words rhyme when they end with the same sound, like 'cat' and 'hat', or 'sun' and 'fun'.",
      "Rhyming words sound the same at the end even if they start differently. 'Dog' and 'frog' rhyme.",
      "Rhymes make songs and poems fun to say. Saying rhymes helps us hear the sounds inside words.",
    ],
    keyFacts: [
      { title: "Rhyme", statement: "Two words rhyme when they end with the same sound." },
      { title: "Examples", statement: "Cat and hat rhyme; sun and fun rhyme." },
      { title: "Same end", statement: "Rhyming words have the same ending sound." },
      { title: "Fun", statement: "Rhymes make poems and songs fun." },
    ],
    workedExample: {
      problem: "Which word rhymes with 'cat'?",
      diagram: rhymePoem,
      steps: [
        "Look for a word that ends like 'cat': c-a-t.",
        "'Hat' ends with the same -at sound, so 'hat' rhymes with 'cat'.",
      ],
      answer: "hat",
    },
    commonMistakes: [
      "Picking a word that starts the same but ends differently",
      "Thinking words must look the same to rhyme",
      "Forgetting that 'run', 'fun' and 'sun' all rhyme",
    ],
    realLifeLink:
      "You hear rhymes in songs, poems and the names of games you play.",
    diagrams: [
      rhymePoem,
      img(LANG_IMG.storyteller, "A storyteller sharing rhymes with children"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Rhyme",
      statement:
        "Words rhyme when they end with the same sound, like 'cat' and 'hat'.",
    },
    {
      kind: "principle",
      title: "Hearing the end",
      statement:
        "Listen to the last sound of each word to check if they rhyme.",
    },
  ],
  questions: [
    q1(
      "e1b-rhy-01",
      "foundation",
      "Which word rhymes with 'cat'?",
      mcq(["bat", "dog", "sun", "pen"], 0),
      "bat",
      ["'Bat' ends with the same -at sound as 'cat'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-02",
      "foundation",
      "Which word rhymes with 'sun'?",
      mcq(["fun", "cat", "pig", "hen"], 0),
      "fun",
      ["'Fun' ends with the same -un sound as 'sun'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-03",
      "foundation",
      "Which word rhymes with 'dog'?",
      mcq(["frog", "cat", "big", "pen"], 0),
      "frog",
      ["'Frog' ends with the same -og sound as 'dog'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-04",
      "foundation",
      "Which word rhymes with 'pig'?",
      mcq(["big", "dog", "sun", "hen"], 0),
      "big",
      ["'Big' ends with the same -ig sound as 'pig'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-05",
      "foundation",
      "Which word rhymes with 'hen'?",
      mcq(["pen", "cat", "sun", "dog"], 0),
      "pen",
      ["'Pen' ends with the same -en sound as 'hen'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-06",
      "foundation",
      "Write a word that rhymes with 'hat'.",
      text(["bat", "cat", "mat", "rat"]),
      "e.g. bat",
      ["Words ending in -at rhyme with 'hat'.", "Write a rhyming word."],
    ),
    q1(
      "e1b-rhy-07",
      "foundation",
      "Which pair of words rhyme?",
      mcq(
        ["cat and hat", "cat and dog", "sun and pig", "hen and run"],
        0,
      ),
      "cat and hat",
      ["'Cat' and 'hat' end with the same sound.", "Check each pair."],
    ),
    q1(
      "e1b-rhy-08",
      "foundation",
      "Which word rhymes with 'top'?",
      mcq(["hop", "sun", "dog", "pig"], 0),
      "hop",
      ["'Hop' ends with the same -op sound as 'top'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-09",
      "foundation",
      "Which word rhymes with 'ten'?",
      mcq(["hen", "cat", "dog", "sun"], 0),
      "hen",
      ["'Hen' ends with the same -en sound as 'ten'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-10",
      "standard",
      "Which word does NOT rhyme with 'cat'?",
      mcq(["dog", "bat", "hat", "mat"], 0),
      "dog",
      ["'Dog' ends differently; the others end in -at.", "Find the odd one out."],
    ),
    q1(
      "e1b-rhy-11",
      "standard",
      "cat, hat and bat — what do these words do?",
      mcq(
        ["they rhyme", "they are food", "they are colours", "they are names"],
        0,
      ),
      "they rhyme",
      ["All three end with the -at sound.", "Choose what they do."],
    ),
    q1(
      "e1b-rhy-12",
      "standard",
      "Which word rhymes with 'run'?",
      mcq(["fun", "cat", "pig", "pen"], 0),
      "fun",
      ["'Fun' ends with the same -un sound as 'run'.", "Find the rhyming word."],
    ),
    bq({
      key: "e1b-rhy-13",
      difficulty: "standard",
      prompt: "Write two words that rhyme with each other.",
      answer: text([
        "cat and bat",
        "cat and hat",
        "cat and mat",
        "sun and fun",
        "dog and frog",
        "pig and big",
        "hen and pen",
        "top and hop",
        "run and fun",
      ]),
      finalAnswer: "e.g. cat and hat",
      steps: [
        ["Think of two words that end with the same sound.", "cat and hat end with -at.", "B1"],
        ["Write the two rhyming words clearly.", "Any correct rhyming pair is accepted.", "A1"],
      ],
      notes: ["Accept any correct pair of rhyming words."],
    }),
    q1(
      "e1b-rhy-14",
      "standard",
      "Which word belongs with mat, hat and rat?",
      mcq(["cat", "dog", "sun", "pig"], 0),
      "cat",
      ["'Cat' ends in -at like mat, hat and rat.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-15",
      "standard",
      "Which word rhymes with 'sit'?",
      mcq(["bit", "cat", "dog", "sun"], 0),
      "bit",
      ["'Bit' ends with the same -it sound as 'sit'.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-16",
      "standard",
      "Read the poem. Which word rhymes with 'cat'?",
      mcq(["hat", "dog", "sun", "pig"], 0),
      "hat",
      ["The poem says 'The cat has a hat.'", "Find the rhyming word in the poem."],
      rhymePoem,
    ),
    q1(
      "e1b-rhy-17",
      "standard",
      "Which word rhymes with 'milk'?",
      mcq(["silk", "cat", "dog", "sun"], 0),
      "silk",
      ["'Silk' ends with the same -ilk sound as 'milk'.", "Find the rhyming word."],
    ),
    bq({
      key: "e1b-rhy-18",
      difficulty: "advanced",
      prompt: "Write two words that rhyme, and say why they rhyme.",
      answer: text([
        "cat and hat they end the same",
        "sun and fun they rhyme",
        "dog and frog they rhyme",
        "pig and big they rhyme",
        "hen and pen they rhyme",
      ]),
      finalAnswer: "e.g. cat and hat — they end with the same sound",
      steps: [
        ["Pick two words that end with the same sound.", "cat and hat end with -at.", "B1"],
        ["Say that they rhyme because their endings sound the same.", "Rhyming means the same ending sound.", "A1"],
      ],
      notes: ["Accept any correct rhyming pair with a simple reason."],
    }),
    q1(
      "e1b-rhy-19",
      "advanced",
      "Which pair of words does NOT rhyme?",
      mcq(
        ["sun and run", "cat and hat", "dog and frog", "pig and hen"],
        3,
      ),
      "pig and hen",
      ["'Pig' ends in -ig and 'hen' ends in -en, so they do not rhyme.", "Check each pair."],
    ),
    q1(
      "e1b-rhy-20",
      "advanced",
      "Which set has ONLY rhyming words?",
      mcq(
        ["cat, hat, bat", "cat, dog, sun", "pig, hen, top", "run, sit, dog"],
        0,
      ),
      "cat, hat, bat",
      ["Cat, hat and bat all end with -at.", "Check each set."],
    ),
    q1(
      "e1b-rhy-21",
      "advanced",
      "Which word completes the rhyme: 'The frog sat on a ___.'?",
      mcq(["log", "cat", "sun", "pig"], 0),
      "log",
      ["'Log' rhymes with 'frog' and finishes the sentence.", "Find the rhyming word."],
    ),
    q1(
      "e1b-rhy-22",
      "advanced",
      "Write a short rhyme, like 'cat, hat'.",
      text([
        "cat hat",
        "sun fun",
        "dog frog",
        "pig big",
        "hen pen",
        "top hop",
        "run fun",
        "sit bit",
        "cat and hat",
        "sun and fun",
      ]),
      "e.g. cat, hat",
      ["Write two rhyming words.", "Any correct rhyming pair is accepted."],
    ),
  ],
});

/* ================================================================== */
/* Concept 4: Speaking and listening                                  */
/* ================================================================== */

const speakingListening = makeConcept({
  slug: "e1b-speaking-listening",
  title: "Speaking and listening",
  summary:
    "Listen carefully, follow instructions and use questions and answers well.",
  lesson: {
    objectives: [
      "Listen carefully to instructions and follow them",
      "Use a clear voice when speaking",
      "Ask and answer simple questions",
    ],
    explanation: [
      "Good listeners pay attention when someone speaks. When the teacher gives an instruction, we listen first and then do what is asked.",
      "When we speak, we use a clear voice. We do not shout. When we want to ask something, we raise our hand and wait for our turn.",
      "A question asks for an answer. Questions often start with words like 'what', 'where' and 'who'. A sentence that tells something is not a question.",
    ],
    keyFacts: [
      { title: "Listening", statement: "We listen first, then do what the instruction says." },
      { title: "Clear voice", statement: "We speak in a clear, quiet voice, not a shout." },
      { title: "Hand up", statement: "We raise our hand to ask a question." },
      { title: "Question words", statement: "Questions often start with what, where or who." },
    ],
    workedExample: {
      problem: "The teacher says 'Open your books.' What should you do?",
      diagram: listenPassage,
      steps: [
        "Listen to the instruction: 'Open your books.'",
        "Do what the instruction says: open your book.",
      ],
      answer: "Open your book.",
    },
    commonMistakes: [
      "Talking while the teacher is speaking",
      "Shouting answers instead of raising a hand",
      "Not listening to the whole instruction",
    ],
    realLifeLink:
      "You use listening and speaking every day at home, in the market and at school.",
    diagrams: [
      listenPassage,
      img(LANG_IMG.meeting, "People listening and speaking in a meeting"),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Listen first",
      statement:
        "Listen to the whole instruction before you start doing it.",
    },
    {
      kind: "convention",
      title: "Questions",
      statement:
        "A question asks for an answer and often starts with what, where or who.",
    },
  ],
  questions: [
    q1(
      "e1b-talk-01",
      "foundation",
      "When the teacher is talking, what should you do?",
      mcq(["listen", "sleep", "run", "eat"], 0),
      "listen",
      ["We listen when the teacher talks.", "Choose what you should do."],
    ),
    q1(
      "e1b-talk-02",
      "foundation",
      "Which voice should you use to answer in class?",
      mcq(
        ["a clear quiet voice", "a very loud shout", "a whisper to no one", "no voice"],
        0,
      ),
      "a clear quiet voice",
      ["We speak clearly and quietly in class.", "Choose the best voice."],
    ),
    q1(
      "e1b-talk-03",
      "foundation",
      "When someone asks you a question, you should ___.",
      mcq(["answer", "run away", "sleep", "shout"], 0),
      "answer",
      ["A question needs an answer.", "Choose what you should do."],
    ),
    q1(
      "e1b-talk-04",
      "foundation",
      "Write the word for 'not loud'.",
      text(["quiet", "quietly"]),
      "quiet",
      ["'Quiet' means not loud.", "Write the word."],
    ),
    q1(
      "e1b-talk-05",
      "foundation",
      "When the teacher says 'sit down', what do you do?",
      mcq(["sit down", "stand up", "run", "sleep"], 0),
      "sit down",
      ["You do what the instruction says.", "Choose the action."],
    ),
    q1(
      "e1b-talk-06",
      "foundation",
      "When the teacher says 'stand up', what do you do?",
      mcq(["stand up", "sit down", "lie down", "jump"], 0),
      "stand up",
      ["You do what the instruction says.", "Choose the action."],
    ),
    q1(
      "e1b-talk-07",
      "foundation",
      "When the bell rings at break time, what do you do?",
      mcq(
        ["go out to play", "sleep", "read silently", "eat lunch inside"],
        0,
      ),
      "go out to play",
      ["The bell tells us it is break time.", "Choose what you do."],
    ),
    q1(
      "e1b-talk-08",
      "foundation",
      "Read the instructions. Where should you put your book?",
      mcq(
        ["on the desk", "on the floor", "in the bag", "under the chair"],
        0,
      ),
      "on the desk",
      ["The first instruction says 'Put your book on the desk.'", "Find the place."],
      listenPassage,
    ),
    q1(
      "e1b-talk-09",
      "foundation",
      "What should you do when it is your friend's turn to speak?",
      mcq(["listen quietly", "talk over them", "run away", "sleep"], 0),
      "listen quietly",
      ["We listen when it is someone else's turn.", "Choose what you should do."],
    ),
    q1(
      "e1b-talk-10",
      "foundation",
      "Which is a polite way to get the teacher's attention?",
      mcq(
        ["raise your hand", "shout from your seat", "throw a book", "run to the door"],
        0,
      ),
      "raise your hand",
      ["Raising your hand is polite.", "Choose the polite way."],
    ),
    q1(
      "e1b-talk-11",
      "standard",
      "Read the dialogue. What did the teacher tell the pupils to do?",
      mcq(
        ["open their books", "close the door", "go home", "sing a song"],
        0,
      ),
      "open their books",
      ["The teacher says 'Open your books.'", "Find the instruction."],
      helloDialogue,
    ),
    q1(
      "e1b-talk-12",
      "standard",
      "Listen: 'Line up by the door.' What should you do?",
      mcq(
        ["line up by the door", "sit on the floor", "open a book", "drink water"],
        0,
      ),
      "line up by the door",
      ["You do what the instruction says.", "Choose the action."],
    ),
    q1(
      "e1b-talk-13",
      "standard",
      "Which of these is a question?",
      mcq(
        ["Where is my pen?", "My pen is red.", "I have a pen.", "The pen is mine."],
        0,
      ),
      "Where is my pen?",
      ["A question asks for an answer and ends with a question mark.", "Find the question."],
    ),
    q1(
      "e1b-talk-14",
      "standard",
      "___ is your name? Which word fits?",
      mcq(["What", "My", "The", "And"], 0),
      "What",
      ["'What is your name?' asks a question.", "Choose the question word."],
    ),
    q1(
      "e1b-talk-15",
      "standard",
      "Which sentence is a question?",
      mcq(
        ["Can I go out?", "I can go out.", "I go out now.", "Out I can go."],
        0,
      ),
      "Can I go out?",
      ["A question asks for permission or an answer.", "Find the question."],
    ),
    q1(
      "e1b-talk-16",
      "standard",
      "Write a question you can ask a friend.",
      text([
        "what is your name",
        "where do you live",
        "what is your favourite food",
        "how old are you",
        "do you like school",
        "what is your favourite subject",
      ]),
      "e.g. What is your name?",
      ["A question asks for an answer.", "Write any simple question."],
    ),
    q1(
      "e1b-talk-17",
      "standard",
      "Look at the picture. What is the boy doing?",
      mcq(["reading", "sleeping", "eating", "running"], 0),
      "reading",
      ["The boy is reading a book under the tree.", "Name what he is doing."],
      img(LANG_IMG.readingTree, "A boy reading under a tree"),
    ),
    q1(
      "e1b-talk-18",
      "standard",
      "What does 'raise your hand' mean?",
      mcq(
        ["put your hand up", "put your hand down", "wash your hands", "clap your hands"],
        0,
      ),
      "put your hand up",
      ["Raising your hand means putting it up.", "Choose the meaning."],
    ),
    q1(
      "e1b-talk-19",
      "standard",
      "When two people talk at the same time, what happens?",
      mcq(
        ["nobody hears clearly", "they hear better", "the teacher claps", "the bell rings"],
        0,
      ),
      "nobody hears clearly",
      ["Talking at once makes it hard to hear.", "Choose what happens."],
    ),
    bq({
      key: "e1b-talk-20",
      difficulty: "advanced",
      prompt: "Read: 'First, take out your pencil. Then write your name.' What do you do first?",
      answer: text(["take out my pencil", "take out a pencil", "take out your pencil", "take out the pencil"]),
      finalAnswer: "Take out my pencil.",
      steps: [
        ["Find the word 'First' in the instructions.", "'First' tells you the first action.", "B1"],
        ["Say what you do first: take out your pencil.", "The first step is taking out the pencil.", "A1"],
      ],
      notes: ["Accept 'take out my/a/the pencil'."],
    }),
    q1(
      "e1b-talk-21",
      "advanced",
      "Which instruction is clear?",
      mcq(
        ["Please close your books.", "Do the thing over there.", "Sort it out now.", "Handle it."],
        0,
      ),
      "Please close your books.",
      ["A clear instruction says exactly what to do.", "Choose the clear one."],
    ),
    q1(
      "e1b-talk-22",
      "advanced",
      "Amina says, 'I am very happy today.' How does Amina feel?",
      mcq(["happy", "sad", "angry", "tired"], 0),
      "happy",
      ["Amina says she is happy.", "Choose how she feels."],
    ),
    q1(
      "e1b-talk-23",
      "advanced",
      "Kamau wants to ask the teacher something. What should he do first?",
      mcq(
        ["raise his hand", "shout the answer", "run to the teacher", "write it on the board"],
        0,
      ),
      "raise his hand",
      ["Raising his hand lets the teacher know he wants to ask.", "Choose the first step."],
    ),
  ],
});

/* ================================================================== */
/* Concept 5: Reading stories                                          */
/* ================================================================== */

const readingStories = makeConcept({
  slug: "e1b-reading-stories",
  title: "Reading stories",
  summary:
    "Read short stories and answer questions about who, what, where and what happens.",
  lesson: {
    objectives: [
      "Read a short story carefully",
      "Answer who, what, where and when questions about a story",
      "Put the events of a story in order",
    ],
    explanation: [
      "A story tells about people or animals and what happens to them. 'Juma has a hen' is the start of a story.",
      "When we read a story, we look for who is in it (the characters), what they do, and where it happens.",
      "Stories have a beginning, a middle and an end. The first thing that happens is at the beginning, and the last thing is at the end.",
    ],
    keyFacts: [
      { title: "Characters", statement: "The characters are the people or animals in the story." },
      { title: "Events", statement: "Events are the things that happen in order." },
      { title: "Beginning and end", statement: "The story starts at the beginning and finishes at the end." },
      { title: "Questions", statement: "We answer questions about who, what, where and what happens." },
    ],
    workedExample: {
      problem: "In 'Juma has a hen', who has a hen?",
      diagram: henStory,
      steps: [
        "Read the first line: 'Juma has a hen.'",
        "Juma is the person who has the hen.",
      ],
      answer: "Juma",
    },
    commonMistakes: [
      "Answering from memory instead of reading the story",
      "Mixing up the order of events",
      "Forgetting to check the story for the answer",
    ],
    realLifeLink:
      "You read stories in books, on signs and in messages every day.",
    diagrams: [
      henStory,
      img(LANG_IMG.familyStory, "A family sharing a story together"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Story",
      statement:
        "A story tells about characters and the events that happen to them, in order.",
    },
    {
      kind: "principle",
      title: "Reading carefully",
      statement:
        "Read the whole story before answering questions about it.",
    },
  ],
  questions: [
    q1(
      "e1b-story-01",
      "foundation",
      "Read the story. Who is the story about?",
      mcq(["Juma", "Amina", "Otieno", "Wanjiru"], 0),
      "Juma",
      ["The story is about Juma and his hen.", "Find the main character."],
      henStory,
    ),
    q1(
      "e1b-story-02",
      "foundation",
      "What animal does Juma have?",
      mcq(["a hen", "a cow", "a dog", "a goat"], 0),
      "a hen",
      ["The story says 'Juma has a hen.'", "Find the animal."],
      henStory,
    ),
    q1(
      "e1b-story-03",
      "foundation",
      "What does the hen do?",
      mcq(["lays eggs", "sings", "swims", "reads"], 0),
      "lays eggs",
      ["The story says 'The hen lays eggs.'", "Find what the hen does."],
      henStory,
    ),
    q1(
      "e1b-story-04",
      "foundation",
      "Where does Juma sell the eggs?",
      mcq(["at the market", "at school", "at home", "at the river"], 0),
      "at the market",
      ["The story says he sells them 'at the market.'", "Find the place."],
      henStory,
    ),
    q1(
      "e1b-story-05",
      "foundation",
      "What does Juma buy with the money?",
      mcq(["sugar", "a pen", "a book", "a hat"], 0),
      "sugar",
      ["The story says he buys sugar.", "Find what he buys."],
      henStory,
    ),
    q1(
      "e1b-story-06",
      "foundation",
      "Write the name of the boy in the story.",
      text(["juma", "Juma"]),
      "Juma",
      ["The boy in the story is Juma.", "Write his name."],
      henStory,
    ),
    q1(
      "e1b-story-07",
      "foundation",
      "Read the poem. What is coming down?",
      mcq(["the rain", "the sun", "the wind", "the snow"], 0),
      "the rain",
      ["The poem says 'The rain comes down.'", "Find what comes down."],
      rainPoem,
    ),
    q1(
      "e1b-story-08",
      "foundation",
      "Read the poem. What do the plants do?",
      mcq(["grow", "sing", "sleep", "fly"], 0),
      "grow",
      ["The poem says 'The plants grow tall.'", "Find what the plants do."],
      rainPoem,
    ),
    q1(
      "e1b-story-09",
      "foundation",
      "How many lines does the rain poem have?",
      mcq(["four", "three", "five", "two"], 0),
      "four",
      ["Count the lines: The rain comes down / It makes a sound / The plants grow tall / The farmers smile.", "Count the lines."],
      rainPoem,
    ),
    q1(
      "e1b-story-10",
      "standard",
      "Read the story. What does Juma do first?",
      mcq(["has a hen", "sells eggs", "buys sugar", "goes home"], 0),
      "has a hen",
      ["The first line says 'Juma has a hen.'", "Find the first event."],
      henStory,
    ),
    q1(
      "e1b-story-11",
      "standard",
      "What happens after Juma sells the eggs?",
      mcq(["he buys sugar", "he sells the hen", "he sleeps", "he reads"], 0),
      "he buys sugar",
      ["After selling, 'Juma buys sugar.'", "Find the next event."],
      henStory,
    ),
    q1(
      "e1b-story-12",
      "standard",
      "Which sentence is true about the story?",
      mcq(
        ["Juma sells eggs", "Juma keeps all the eggs", "The hen reads books", "Juma sells sugar"],
        0,
      ),
      "Juma sells eggs",
      ["The story says Juma sells the eggs.", "Check each sentence."],
      henStory,
    ),
    q1(
      "e1b-story-13",
      "standard",
      "What is the story mostly about?",
      mcq(["Juma and his hen", "a market", "a rainy day", "a school"], 0),
      "Juma and his hen",
      ["The story is about Juma and his hen.", "Choose the main idea."],
      henStory,
    ),
    q1(
      "e1b-story-14",
      "standard",
      "Put the events in order. Which is correct?",
      mcq(
        [
          "Juma has a hen, then sells eggs.",
          "Juma sells eggs, then has a hen.",
          "Juma buys sugar, then has a hen.",
          "The hen sells Juma.",
        ],
        0,
      ),
      "Juma has a hen, then sells eggs.",
      ["Juma has the hen first, then sells its eggs.", "Check the order."],
      henStory,
    ),
    q1(
      "e1b-story-15",
      "standard",
      "Read the poem. What do the farmers do at the end?",
      mcq(["smile", "cry", "sleep", "run"], 0),
      "smile",
      ["The last line says 'The farmers smile.'", "Find the farmers' action."],
      rainPoem,
    ),
    q1(
      "e1b-story-16",
      "standard",
      "Which title fits the story best?",
      mcq(
        ["Juma and the Hen", "The Rain", "My School", "A Big Dog"],
        0,
      ),
      "Juma and the Hen",
      ["The story is about Juma and his hen.", "Choose the best title."],
      henStory,
    ),
    q1(
      "e1b-story-17",
      "standard",
      "Write one thing Juma does in the story.",
      text(["sells eggs", "has a hen", "buys sugar", "keeps a hen", "gets eggs"]),
      "e.g. sells eggs",
      ["Juma has a hen, sells eggs and buys sugar.", "Write one thing he does."],
      henStory,
    ),
    q1(
      "e1b-story-18",
      "standard",
      "Why does Juma sell the eggs?",
      mcq(["to get money", "to feed the hen", "to play", "to read"], 0),
      "to get money",
      ["He sells the eggs and uses the money to buy sugar.", "Think about why he sells."],
      henStory,
    ),
    q1(
      "e1b-story-19",
      "advanced",
      "Which is the best title for the rain poem?",
      mcq(["The Rain", "Juma and the Hen", "My Pet", "The Market"], 0),
      "The Rain",
      ["The poem is all about the rain.", "Choose the best title."],
      rainPoem,
    ),
    bq({
      key: "e1b-story-20",
      difficulty: "advanced",
      prompt: "In one sentence, tell what the story 'Juma and the Hen' is about.",
      answer: text([
        "juma has a hen and sells eggs",
        "it is about juma and his hen",
        "juma sells eggs to buy sugar",
        "juma keeps a hen that lays eggs",
        "juma and his hen",
      ]),
      finalAnswer: "e.g. Juma has a hen and sells its eggs.",
      steps: [
        ["Think about the main events: Juma has a hen, sells eggs and buys sugar.", "The story is about Juma and his hen.", "B1"],
        ["Write one short sentence about the story.", "Any short sentence naming the main idea is correct.", "A1"],
      ],
      notes: ["Accept any short sentence that captures the story's main idea."],
      diagram: henStory,
    }),
    q1(
      "e1b-story-21",
      "advanced",
      "Which sentence would come LAST in the story?",
      mcq(
        ["Juma buys sugar.", "Juma has a hen.", "The hen lays eggs.", "Juma sells the eggs."],
        0,
      ),
      "Juma buys sugar.",
      ["Buying sugar is the last event in the story.", "Find the final event."],
      henStory,
    ),
    q1(
      "e1b-story-22",
      "advanced",
      "The poem says 'The rain comes down.' What does 'comes down' mean?",
      mcq(["falls", "goes up", "stays still", "disappears"], 0),
      "falls",
      ["Rain falls from the sky.", "Choose the meaning."],
      rainPoem,
    ),
    q1(
      "e1b-story-23",
      "advanced",
      "Which is NOT in the story?",
      mcq(
        ["Juma buys a bicycle", "Juma sells eggs", "Juma has a hen", "Juma buys sugar"],
        0,
      ),
      "Juma buys a bicycle",
      ["The story never mentions a bicycle.", "Find what is not in the story."],
      henStory,
    ),
    q1(
      "e1b-story-24",
      "advanced",
      "Write the first thing that happens in the story.",
      text(["juma has a hen", "he has a hen", "juma gets a hen", "juma has a chicken"]),
      "Juma has a hen.",
      ["The first line is 'Juma has a hen.'", "Write the first event."],
      henStory,
    ),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

/** KICD Grade 1 English expansion B: words, speaking and reading stories. */
export const english1ExpandB: StrandSeed = {
  slug: "words-speaking-and-stories",
  title: "Words, Speaking and Stories",
  subStrands: [
    {
      slug: "word-play-and-rhymes",
      title: "Action Words, Describing Words and Rhymes",
      description:
        "Learn action words, describing words and words that rhyme.",
      concepts: [actionWords, describingWords, rhymingWords],
    },
    {
      slug: "listening-and-story-reading",
      title: "Listening and Reading Stories",
      description:
        "Listen and follow instructions, ask and answer questions, and read short stories.",
      concepts: [speakingListening, readingStories],
    },
  ],
};
