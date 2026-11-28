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

/* KICD Grade 1 English (Lower Primary) — third expansion strand.
 * New ground beyond "Phonics and Letters" and expand_a/expand_b:
 * family and home words, animals and pets, food and drink,
 * writing our names, and feelings. Question keys are prefixed
 * "e1c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const familyTable = table(
  ["Family word", "Who they are"],
  [
    ["mother", "the woman who gave you birth"],
    ["father", "the man who is your dad"],
    ["sister", "a girl in your family"],
    ["brother", "a boy in your family"],
    ["grandmother", "your mother's or father's mother"],
  ],
  "Words for the people in our family",
);

const animalTable = table(
  ["Animal", "What it does or gives"],
  [
    ["cow", "gives us milk"],
    ["goat", "gives us meat and milk"],
    ["hen", "lays eggs"],
    ["sheep", "gives us wool"],
    ["dog", "a pet that barks and guards"],
  ],
  "Animals we know at home and on the farm",
);

const foodTable = table(
  ["Food word", "What it is"],
  [
    ["ugali", "a stiff food made from maize"],
    ["bread", "a soft food made from wheat"],
    ["milk", "a white drink from cows and goats"],
    ["eggs", "round food a hen lays"],
    ["maize", "a grain we grind into flour"],
  ],
  "Foods and drinks we eat every day",
);

const feelingTable = table(
  ["Feeling word", "When we feel it"],
  [
    ["happy", "when something good happens"],
    ["sad", "when something bad happens"],
    ["angry", "when we are cross"],
    ["tired", "when we want to sleep"],
    ["scared", "when we feel afraid"],
  ],
  "Words that tell how we feel",
);

const marketPassage = passage(
  "prose",
  ["Amina goes to the market.", "She buys maize and beans.", "She pays with coins."],
  { title: "At the Market", caption: "Read the short story." },
);

const namePoem = passage(
  "poem",
  [
    "My name is Amina.",
    "My name is mine.",
    "It starts with a big A.",
    "And it is just fine.",
  ],
  { title: "My Name", caption: "Say the poem with a friend." },
);

const classPassage = passage(
  "prose",
  ["Our class has four pupils.", "They are Amina, Otieno, Wanjiru and Kamau."],
  { title: "Our Class", caption: "Read the story." },
);

/* ================================================================== */
/* Concept 1: Family and home words                                    */
/* ================================================================== */

const familyHomeWords = makeConcept({
  slug: "e1c-family-home-words",
  title: "Family and home words",
  summary:
    "Learn words for the people in our family and the place we live.",
  lesson: {
    objectives: [
      "Name members of a family: mother, father, sister, brother",
      "Use the word home for the place where our family lives",
      "Use family words in simple sentences",
    ],
    explanation: [
      "A family is made up of people who live together and love each other. Your mother, father, sister, brother, grandmother and grandfather are family.",
      "The place where your family lives is called your home. It may be a house or a flat.",
      "We also have other family words: uncle is your mother's or father's brother, and aunt is your mother's or father's sister.",
    ],
    keyFacts: [
      { title: "Family", statement: "A family is people who live together and love each other." },
      { title: "Mother and father", statement: "Your mother gave you birth; your father is your dad." },
      { title: "Sister and brother", statement: "A sister is a girl in the family; a brother is a boy." },
      { title: "Home", statement: "Home is the place where your family lives." },
    ],
    workedExample: {
      problem: "Who is your mother's daughter?",
      diagram: familyTable,
      steps: [
        "Look at the table of family words.",
        "A daughter is a girl; your mother's daughter is your sister.",
      ],
      answer: "sister",
    },
    commonMistakes: [
      "Mixing up 'uncle' and 'aunt'",
      "Calling the house a family",
      "Forgetting that grandmother and grandfather are family too",
    ],
    realLifeLink:
      "You use family words every day when you talk about your mother, father and home.",
    diagrams: [
      familyTable,
      img(LANG_IMG.familyStory, "A family gathered together at home"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Family",
      statement:
        "A family is the people who live together and love each other, like mother, father, sister and brother.",
    },
    {
      kind: "definition",
      title: "Home",
      statement:
        "Home is the place where your family lives.",
    },
  ],
  questions: [
    q1(
      "e1c-fam-01",
      "foundation",
      "What do we call the woman who gave you birth?",
      mcq(["mother", "father", "sister", "aunt"], 0),
      "mother",
      ["Your mother gave you birth.", "Choose the family word."],
    ),
    q1(
      "e1c-fam-02",
      "foundation",
      "What do we call your father's son?",
      mcq(["brother", "sister", "mother", "father"], 0),
      "brother",
      ["A boy in the family is a brother.", "Choose the family word."],
    ),
    q1(
      "e1c-fam-03",
      "foundation",
      "What is the place where your family lives called?",
      mcq(["home", "market", "school", "shop"], 0),
      "home",
      ["The place where your family lives is home.", "Choose the place word."],
    ),
    q1(
      "e1c-fam-05",
      "foundation",
      "Write the word for your dad.",
      text(["father", "dad", "daddy"]),
      "father",
      ["Your dad is your father.", "Write the family word."],
    ),
    q1(
      "e1c-fam-06",
      "foundation",
      "What do we call your mother's mother?",
      mcq(["grandmother", "grandfather", "aunt", "uncle"], 0),
      "grandmother",
      ["Your mother's mother is your grandmother.", "Choose the family word."],
    ),
    q1(
      "e1c-fam-08",
      "foundation",
      "Write the word for the place where you live with your family.",
      text(["home", "my home", "house"]),
      "home",
      ["The place where your family lives is home.", "Write the place word."],
    ),
    q1(
      "e1c-fam-09",
      "foundation",
      "What do we call a girl in your family?",
      mcq(["sister", "brother", "father", "uncle"], 0),
      "sister",
      ["A girl in the family is a sister.", "Choose the family word."],
    ),
    q1(
      "e1c-fam-10",
      "standard",
      "Your mother's sister is your ___. Which word fits?",
      mcq(["aunt", "uncle", "grandmother", "sister"], 0),
      "aunt",
      ["Your mother's sister is your aunt.", "Choose the family word."],
    ),
    q1(
      "e1c-fam-12",
      "standard",
      "Kamau lives with his parents, sisters and brothers. They are his ___.",
      mcq(["family", "food", "farm", "friends"], 0),
      "family",
      ["Parents, sisters and brothers are family.", "Choose the group word."],
    ),
    bq({
      key: "e1c-fam-13",
      difficulty: "standard",
      prompt: "Name two members of a family.",
      answer: text([
        "mother",
        "father",
        "sister",
        "brother",
        "grandmother",
        "grandfather",
        "aunt",
        "uncle",
      ]),
      finalAnswer: "e.g. mother and father",
      steps: [
        ["Think of the people in your family.", "mother, father, sister, brother and more.", "B1"],
        ["Name two different family members.", "Award 1 mark per correct family word, max 2.", "A1"],
      ],
      notes: ["Accept any two family members."],
    }),
    q1(
      "e1c-fam-14",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        ["My family is big.", "My is family big.", "Family my is big.", "Big is my family."],
        0,
      ),
      "My family is big.",
      ["The words go: My family is big.", "Order the sentence."],
      sentenceSim(["My", "family", "is", "big."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1c-fam-15",
      "advanced",
      "Who is NOT a member of your family?",
      mcq(
        ["the market seller", "your brother", "your aunt", "your grandmother"],
        0,
      ),
      "the market seller",
      ["The market seller is not family; the others are.", "Find who does not belong."],
      img(LANG_IMG.market, "People buying and selling at a market", "The market seller is not family."),
    ),
    q1(
      "e1c-fam-17",
      "advanced",
      "Which sentence uses a family word correctly?",
      mcq(
        [
          "My mother is kind.",
          "I eat my chair.",
          "The pen is my father.",
          "My home runs fast.",
        ],
        0,
      ),
      "My mother is kind.",
      ["'My mother is kind' uses the family word correctly.", "Check each sentence."],
    ),
    bq({
      key: "e1c-fam-18",
      difficulty: "advanced",
      prompt: "Write a sentence about your family.",
      answer: text([
        "my family is big",
        "i love my family",
        "my family lives at home",
        "i have a big family",
        "my mother is kind",
        "my father works hard",
      ]),
      finalAnswer: "e.g. My family is big.",
      steps: [
        ["A sentence needs a capital letter and a full stop.", "Start with a capital, end with a dot.", "B1"],
        ["Write a complete sentence about your family.", "Any sensible sentence using a family word is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence about family."],
    }),
  ],
});

/* ================================================================== */
/* Concept 2: Animals and pets                                         */
/* ================================================================== */

const animalsPets = makeConcept({
  slug: "e1c-animals-pets",
  title: "Animals and pets",
  summary:
    "Learn names of animals, the sounds they make, and which animals are pets.",
  lesson: {
    objectives: [
      "Name common animals and pets",
      "Say the sounds animals make",
      "Match animals to what they give us",
    ],
    explanation: [
      "Animals are living things that are not plants. We know many animals: cow, goat, sheep, hen, dog, cat, donkey and rabbit.",
      "Each animal makes a sound: a dog barks, a cat meows, a cow moos and a sheep baas. A hen lays eggs, and a cow gives us milk.",
      "A pet is an animal we keep at home and love, like a dog or a cat. Farm animals like cows and goats live on the shamba.",
    ],
    keyFacts: [
      { title: "Pet", statement: "A pet is an animal we keep and love at home." },
      { title: "Sounds", statement: "A dog barks, a cat meows, a cow moos and a sheep baas." },
      { title: "Eggs", statement: "A hen lays eggs that we eat." },
      { title: "Milk", statement: "A cow gives us milk to drink." },
    ],
    workedExample: {
      problem: "Which animal gives us milk?",
      diagram: animalTable,
      steps: [
        "Look at the table of animals.",
        "The cow gives us milk.",
      ],
      answer: "cow",
    },
    commonMistakes: [
      "Mixing up the sounds animals make",
      "Thinking all animals are pets",
      "Forgetting that a hen lays eggs",
    ],
    realLifeLink:
      "You see animals at home, on the farm and in stories and songs.",
    diagrams: [
      animalTable,
      img(LANG_IMG.savanna, "Farm and wild animals on the savanna"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Pet",
      statement:
        "A pet is an animal we keep at home and care for, like a dog or cat.",
    },
    {
      kind: "principle",
      title: "Animal sounds",
      statement:
        "Each animal has its own sound: bark, meow, moo and baa.",
    },
  ],
  questions: [
    q1(
      "e1c-ani-01",
      "foundation",
      "What does a dog say?",
      mcq(["bark", "meow", "moo", "baa"], 0),
      "bark",
      ["A dog barks.", "Choose the dog's sound."],
    ),
    q1(
      "e1c-ani-02",
      "foundation",
      "Which animal gives us milk?",
      mcq(["cow", "hen", "sheep", "rabbit"], 0),
      "cow",
      ["A cow gives us milk.", "Choose the milk animal."],
      animalTable,
    ),
    q1(
      "e1c-ani-03",
      "foundation",
      "Which animal lays eggs?",
      mcq(["hen", "cow", "goat", "dog"], 0),
      "hen",
      ["A hen lays eggs.", "Choose the egg-laying animal."],
    ),
    q1(
      "e1c-ani-04",
      "foundation",
      "What does a cat say?",
      mcq(["meow", "bark", "moo", "oink"], 0),
      "meow",
      ["A cat meows.", "Choose the cat's sound."],
    ),
    q1(
      "e1c-ani-06",
      "foundation",
      "What does a cow say?",
      mcq(["moo", "baa", "meow", "bark"], 0),
      "moo",
      ["A cow moos.", "Choose the cow's sound."],
    ),
    q1(
      "e1c-ani-07",
      "foundation",
      "Which animal gives us wool?",
      mcq(["sheep", "hen", "cow", "goat"], 0),
      "sheep",
      ["A sheep gives us wool.", "Choose the wool animal."],
    ),
    q1(
      "e1c-ani-09",
      "standard",
      "Which set has only animals?",
      mcq(
        [
          "cow, goat, sheep",
          "pen, book, ruler",
          "mango, banana, rice",
          "run, jump, eat",
        ],
        0,
      ),
      "cow, goat, sheep",
      ["Cow, goat and sheep are animals.", "Check each set."],
    ),
    q1(
      "e1c-ani-11",
      "standard",
      "Where does a fish live?",
      mcq(["in water", "in a tree", "on a roof", "in a box"], 0),
      "in water",
      ["A fish lives in water.", "Choose where the fish lives."],
    ),
    q1(
      "e1c-ani-12",
      "standard",
      "A baby dog is called a ___.",
      mcq(["puppy", "kitten", "calf", "lamb"], 0),
      "puppy",
      ["A baby dog is a puppy.", "Choose the baby name."],
    ),
    bq({
      key: "e1c-ani-14",
      difficulty: "standard",
      prompt: "Name two farm animals.",
      answer: text(["cow", "goat", "sheep", "hen", "donkey", "rabbit", "chicken"]),
      finalAnswer: "e.g. cow and goat",
      steps: [
        ["Think of animals that live on the farm.", "cow, goat, sheep, hen and more.", "B1"],
        ["Name two different farm animals.", "Award 1 mark per correct animal, max 2.", "A1"],
      ],
      notes: ["Accept any two farm animals."],
    }),
    q1(
      "e1c-ani-15",
      "standard",
      "Juma keeps a dog at home. The dog is Juma's ___.",
      mcq(["pet", "food", "toy", "car"], 0),
      "pet",
      ["An animal we keep and love at home is a pet.", "Choose the animal word."],
    ),
    q1(
      "e1c-ani-16",
      "advanced",
      "Which animal is a pet?",
      mcq(["rabbit", "cow", "goat", "sheep"], 0),
      "rabbit",
      ["A rabbit is kept as a pet; cows, goats and sheep are farm animals.", "Choose the pet."],
    ),
    q1(
      "e1c-ani-17",
      "advanced",
      "The hen ___ eggs every day. Which word fits?",
      mcq(["lays", "reads", "drinks", "writes"], 0),
      "lays",
      ["A hen lays eggs.", "Choose the action word."],
    ),
    bq({
      key: "e1c-ani-19",
      difficulty: "advanced",
      prompt: "Write one sentence about an animal.",
      answer: text([
        "the dog can run",
        "the hen lays eggs",
        "the cow gives milk",
        "i like my cat",
        "the bird can fly",
        "the sheep gives wool",
      ]),
      finalAnswer: "e.g. The dog can run.",
      steps: [
        ["Choose an animal and what it does.", "e.g. the hen lays eggs.", "B1"],
        ["Write a complete sentence with a capital letter and full stop.", "Any sensible sentence about an animal is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence about an animal."],
    }),
  ],
});

/* ================================================================== */
/* Concept 3: Food and drink                                           */
/* ================================================================== */

const foodDrink = makeConcept({
  slug: "e1c-food-drink",
  title: "Food and drink",
  summary:
    "Learn words for the foods and drinks we eat, and when we eat them.",
  lesson: {
    objectives: [
      "Name common foods and drinks",
      "Match foods to where they come from",
      "Use words like breakfast, lunch and dinner",
    ],
    explanation: [
      "We eat food and drink liquids every day. Common foods are ugali, rice, bread, maize, beans and eggs. Common drinks are water and milk.",
      "Different foods come from different places: eggs come from hens, milk comes from cows and goats, and bread is made from wheat.",
      "We eat breakfast in the morning, lunch around midday, and dinner in the evening. We drink water to stay healthy.",
    ],
    keyFacts: [
      { title: "Drinks", statement: "Water and milk are drinks we have every day." },
      { title: "Eggs", statement: "Eggs come from hens." },
      { title: "Meals", statement: "We eat breakfast, lunch and dinner." },
      { title: "Healthy", statement: "We should eat vegetables and fruits and drink water." },
    ],
    workedExample: {
      problem: "What drink do cows give us?",
      diagram: foodTable,
      steps: [
        "Look at the table of food words.",
        "Milk is the white drink that comes from cows and goats.",
      ],
      answer: "milk",
    },
    commonMistakes: [
      "Mixing up food and drinks",
      "Forgetting that eggs come from hens",
      "Thinking sweets are healthy food",
    ],
    realLifeLink:
      "You choose food and drinks every day at home and in the market.",
    diagrams: [
      foodTable,
      marketPassage,
      img(LANG_IMG.market, "Food stalls at a Kenyan market"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Food and drink",
      statement:
        "Food is what we eat; drink is what we drink, like water and milk.",
    },
    {
      kind: "principle",
      title: "Meals",
      statement:
        "We eat breakfast in the morning, lunch at midday and dinner in the evening.",
    },
  ],
  questions: [
    q1(
      "e1c-food-01",
      "foundation",
      "What do we drink when we are thirsty?",
      mcq(["water", "maize", "bread", "eggs"], 0),
      "water",
      ["We drink water when we are thirsty.", "Choose the drink."],
    ),
    q1(
      "e1c-food-02",
      "foundation",
      "Which food do hens give us?",
      mcq(["eggs", "milk", "ugali", "bread"], 0),
      "eggs",
      ["Hens lay eggs for us to eat.", "Choose the hen's food."],
    ),
    q1(
      "e1c-food-03",
      "foundation",
      "Which of these is a fruit?",
      mcq(["mango", "maize", "bread", "ugali"], 0),
      "mango",
      ["A mango is a fruit; the others are grains or cooked foods.", "Find the fruit."],
    ),
    q1(
      "e1c-food-05",
      "foundation",
      "Write the word for the white drink that comes from cows.",
      text(["milk", "a milk"]),
      "milk",
      ["Cows give us milk.", "Write the drink word."],
    ),
    q1(
      "e1c-food-06",
      "foundation",
      "Ugali is made from ___.",
      mcq(["maize", "wheat", "rice", "sugar"], 0),
      "maize",
      ["Ugali is made from maize.", "Choose the grain."],
      foodTable,
    ),
    q1(
      "e1c-food-08",
      "foundation",
      "Which of these is a drink?",
      mcq(["water", "mat", "pen", "shoe"], 0),
      "water",
      ["Water is what we drink.", "Choose the drink."],
    ),
    q1(
      "e1c-food-09",
      "standard",
      "The baby drinks ___ every morning. Which word fits?",
      mcq(["milk", "ugali", "maize", "beans"], 0),
      "milk",
      ["Babies drink milk.", "Choose the drink."],
    ),
    q1(
      "e1c-food-11",
      "standard",
      "We should eat ___ to stay healthy. Which fits best?",
      mcq(["vegetables and fruits", "sweets only", "nothing", "only ugali"], 0),
      "vegetables and fruits",
      ["Vegetables and fruits keep us healthy.", "Choose the healthy food."],
    ),
    bq({
      key: "e1c-food-12",
      difficulty: "standard",
      prompt: "Name two foods you like to eat.",
      answer: text(["rice", "bread", "ugali", "maize", "beans", "eggs", "banana", "mango", "porridge"]),
      finalAnswer: "e.g. rice and bread",
      steps: [
        ["Think of foods you eat.", "rice, bread, ugali, beans and more.", "B1"],
        ["Name two different foods.", "Award 1 mark per correct food word, max 2.", "A1"],
      ],
      notes: ["Accept any two foods."],
    }),
    q1(
      "e1c-food-13",
      "standard",
      "Read the story. What does Amina buy at the market?",
      mcq(["maize and beans", "bread and milk", "eggs and sugar", "fruit only"], 0),
      "maize and beans",
      ["The story says 'She buys maize and beans.'", "Find what she buys."],
      marketPassage,
    ),
    q1(
      "e1c-food-14",
      "advanced",
      "Which food is NOT a fruit?",
      mcq(["maize", "mango", "banana", "orange"], 0),
      "maize",
      ["Maize is a grain, not a fruit.", "Find the odd one out."],
    ),
    q1(
      "e1c-food-15",
      "advanced",
      "Why do we drink water every day?",
      mcq(["to stay healthy", "to sleep better", "to grow tall fast", "to make bread"], 0),
      "to stay healthy",
      ["Water keeps our bodies healthy.", "Choose the reason."],
    ),
    bq({
      key: "e1c-food-16",
      difficulty: "advanced",
      prompt: "Write a sentence about your favourite food.",
      answer: text([
        "i like ugali",
        "i like rice",
        "my favourite food is maize",
        "i like eating bread",
        "i love eating beans",
        "i like mangoes",
      ]),
      finalAnswer: "e.g. I like ugali.",
      steps: [
        ["Think of a food you like.", "Choose one food word.", "B1"],
        ["Write a complete sentence with a capital letter and full stop.", "Any sensible sentence about food is correct.", "A1"],
      ],
      notes: ["Accept any short, correct sentence about food."],
    }),
  ],
});

/* ================================================================== */
/* Concept 4: Writing our names                                        */
/* ================================================================== */

const nameWriting = makeConcept({
  slug: "e1c-writing-names",
  title: "Writing our names",
  summary:
    "Learn about names, capital letters and how to write our own name.",
  lesson: {
    objectives: [
      "Write your own name correctly",
      "Use a capital letter at the start of a name",
      "Tell the letters in a name",
    ],
    explanation: [
      "Every person has a name. The name we are born with is called our first name, like Amina or Otieno. Many people also have a family name.",
      "A name always starts with a capital letter. 'Amina' is written correctly; 'amina' is not, because names need a big letter first.",
      "To write your name, say each letter slowly: A-m-i-n-a. Count the letters: Amina has five letters.",
    ],
    keyFacts: [
      { title: "First name", statement: "Your first name is the name you are born with." },
      { title: "Capital letter", statement: "A name always starts with a capital letter." },
      { title: "Family name", statement: "A family name is shared with your family." },
      { title: "Letters", statement: "We write a name by putting its letters in order." },
    ],
    workedExample: {
      problem: "How is the name 'Juma' written correctly?",
      diagram: namePoem,
      steps: [
        "A name starts with a capital letter.",
        "Juma starts with a capital J, so it is written 'Juma'.",
      ],
      answer: "Juma",
    },
    commonMistakes: [
      "Writing a name with a small first letter",
      "Mixing up the letters in a name",
      "Forgetting the family name",
    ],
    realLifeLink:
      "You write your name on your books, your work and your reports at school.",
    diagrams: [
      namePoem,
      img(LANG_IMG.library, "A pupil writing her name in a book"),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Capital for names",
      statement:
        "Names of people always start with a capital letter.",
    },
    {
      kind: "principle",
      title: "Letters in order",
      statement:
        "A name is written by putting its letters in the right order.",
    },
  ],
  questions: [
    q1(
      "e1c-name-01",
      "foundation",
      "What do we call the name we are born with?",
      mcq(["first name", "family name", "big name", "last name"], 0),
      "first name",
      ["Your first name is the name you are born with.", "Choose the name type."],
    ),
    q1(
      "e1c-name-02",
      "foundation",
      "Which letter must start every name?",
      mcq(["a capital letter", "a small letter", "a number", "a dot"], 0),
      "a capital letter",
      ["Names start with a capital letter.", "Choose the starting mark."],
    ),
    q1(
      "e1c-name-03",
      "foundation",
      "How many letters are in the name 'Juma'?",
      mcq(["four", "three", "five", "six"], 0),
      "four",
      ["J-u-m-a is four letters.", "Count the letters."],
    ),
    q1(
      "e1c-name-04",
      "foundation",
      "Which of these is a name?",
      mcq(["Wanjiru", "cat", "pen", "fast"], 0),
      "Wanjiru",
      ["Wanjiru is a person's name.", "Choose the name."],
    ),
    q1(
      "e1c-name-06",
      "foundation",
      "Write a name that starts with the letter 'M'.",
      text(["mina", "moses", "mary", "mwangi", "mark", "musa", "miriam"]),
      "e.g. Mary",
      ["Pick a name that starts with M.", "Write any name starting with M."],
      img(LANG_IMG.library, "Children learning to write their names"),
    ),
    q1(
      "e1c-name-07",
      "foundation",
      "Which name is written correctly?",
      mcq(["Kamau", "kamau", "kamAU", "kamaU"], 0),
      "Kamau",
      ["A name starts with a capital letter: 'Kamau'.", "Check the first letter."],
    ),
    q1(
      "e1c-name-10",
      "standard",
      "How many letters are in the name 'Wanjiru'?",
      mcq(["seven", "six", "eight", "five"], 0),
      "seven",
      ["W-a-n-j-i-r-u is seven letters.", "Count the letters."],
    ),
    bq({
      key: "e1c-name-12",
      difficulty: "standard",
      prompt: "Write two names of people.",
      answer: text(["amina", "otieno", "wanjiru", "juma", "kamau", "baraka", "wambui", "kofi"]),
      finalAnswer: "e.g. Amina and Otieno",
      steps: [
        ["Think of names of people you know.", "amina, otieno, wanjiru and more.", "B1"],
        ["Write two names starting with capital letters.", "Award 1 mark per correct name, max 2.", "A1"],
      ],
      notes: ["Accept any two real names with capital letters."],
    }),
    q1(
      "e1c-name-13",
      "standard",
      "Why do names start with a capital letter?",
      mcq(
        ["because names are special", "to make them short", "because of the full stop", "to hide them"],
        0,
      ),
      "because names are special",
      ["Capital letters show names are special.", "Choose the reason."],
    ),
    q1(
      "e1c-name-14",
      "standard",
      "Read the story. How many pupils are in the class?",
      mcq(["four", "three", "five", "two"], 0),
      "four",
      ["The story says 'Our class has four pupils.'", "Find the number in the story."],
      classPassage,
    ),
    q1(
      "e1c-name-15",
      "advanced",
      "Which is the correct spelling of the name?",
      mcq(["Otieno", "Oteino", "Otyeno", "Oteno"], 0),
      "Otieno",
      ["O-t-i-e-n-o spells Otieno.", "Check the letter order."],
    ),
    q1(
      "e1c-name-16",
      "advanced",
      "In the name 'Amina', which is the first letter?",
      mcq(["A", "M", "I", "N"], 0),
      "A",
      ["The first letter of Amina is A.", "Find the first letter."],
    ),
    q1(
      "e1c-name-17",
      "advanced",
      "Write a name that starts with the letter 'W'.",
      text(["wanjiru", "wangari", "wambui", "wanjiku", "wilson"]),
      "e.g. Wanjiru",
      ["Pick a name that starts with W.", "Write any name starting with W."],
    ),
  ],
});

/* ================================================================== */
/* Concept 5: Feelings and emotions                                    */
/* ================================================================== */

const feelingsEmotions = makeConcept({
  slug: "e1c-feelings-emotions",
  title: "Feelings and emotions",
  summary:
    "Learn words for feelings like happy, sad, angry, tired and scared.",
  lesson: {
    objectives: [
      "Name common feelings and emotions",
      "Match feelings to things that cause them",
      "Use feeling words in simple sentences",
    ],
    explanation: [
      "Feelings are how we feel inside. When something good happens we feel happy. When something bad happens we feel sad.",
      "We also feel angry when we are cross, tired when we want to sleep, scared when we feel afraid, and surprised when something unexpected happens.",
      "We can talk about our feelings so that others understand us and can help. A feeling word tells us about a person's heart.",
    ],
    keyFacts: [
      { title: "Happy", statement: "We feel happy when something good happens." },
      { title: "Sad", statement: "We feel sad when something bad happens." },
      { title: "Angry", statement: "We feel angry when we are cross." },
      { title: "Tired", statement: "We feel tired when we want to sleep." },
    ],
    workedExample: {
      problem: "How do you feel when you get a birthday gift?",
      diagram: feelingTable,
      steps: [
        "A gift is something good.",
        "When something good happens we feel happy.",
      ],
      answer: "happy",
    },
    commonMistakes: [
      "Mixing up 'sad' and 'angry'",
      "Forgetting that 'tired' is a feeling",
      "Using 'scared' when we mean 'surprised'",
    ],
    realLifeLink:
      "You feel happy, sad, angry and tired every day at home and at school.",
    diagrams: [
      feelingTable,
      img(LANG_IMG.familyStory, "A family sharing feelings together"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Feeling",
      statement:
        "A feeling is how we feel inside, like happy, sad, angry or tired.",
    },
    {
      kind: "principle",
      title: "Causes",
      statement:
        "Things that happen cause feelings: a gift makes us happy; losing a toy makes us sad.",
    },
  ],
  questions: [
    q1(
      "e1c-feel-01",
      "foundation",
      "How do you feel when you get a birthday gift?",
      mcq(["happy", "sad", "angry", "tired"], 0),
      "happy",
      ["A gift is something good, so we feel happy.", "Choose the feeling."],
    ),
    q1(
      "e1c-feel-02",
      "foundation",
      "How do you feel when you lose your toy?",
      mcq(["sad", "happy", "proud", "surprised"], 0),
      "sad",
      ["Losing a toy is bad, so we feel sad.", "Choose the feeling."],
    ),
    q1(
      "e1c-feel-04",
      "foundation",
      "Write the word for feeling very cross.",
      text(["angry", "mad"]),
      "angry",
      ["When we are cross we feel angry.", "Write the feeling word."],
    ),
    q1(
      "e1c-feel-05",
      "foundation",
      "How do you feel after playing all day?",
      mcq(["tired", "surprised", "angry", "scared"], 0),
      "tired",
      ["After playing all day we want to sleep, so we are tired.", "Choose the feeling."],
    ),
    q1(
      "e1c-feel-07",
      "standard",
      "Kamau lost his pencil and is cross. How does he feel?",
      mcq(["angry", "happy", "tired", "surprised"], 0),
      "angry",
      ["Being cross means feeling angry.", "Choose the feeling."],
    ),
    q1(
      "e1c-feel-08",
      "standard",
      "Which word is the opposite of 'happy'?",
      mcq(["sad", "tired", "scared", "surprised"], 0),
      "sad",
      ["Sad is the opposite of happy.", "Choose the opposite."],
    ),
    q1(
      "e1c-feel-10",
      "standard",
      "Wanjiru won the race and feels very good. She feels ___.",
      mcq(["proud", "sad", "scared", "angry"], 0),
      "proud",
      ["Winning makes us feel proud.", "Choose the feeling."],
    ),
    q1(
      "e1c-feel-11",
      "standard",
      "What does the word 'scared' mean?",
      mcq(["afraid", "very happy", "very fast", "very tired"], 0),
      "afraid",
      ["Scared means afraid.", "Choose the meaning."],
    ),
    bq({
      key: "e1c-feel-12",
      difficulty: "standard",
      prompt: "Name two feelings.",
      answer: text(["happy", "sad", "angry", "tired", "scared", "surprised", "proud"]),
      finalAnswer: "e.g. happy and sad",
      steps: [
        ["Think of feelings you know.", "happy, sad, angry, tired and more.", "B1"],
        ["Name two different feelings.", "Award 1 mark per correct feeling word, max 2.", "A1"],
      ],
      notes: ["Accept any two feelings."],
    }),
    q1(
      "e1c-feel-13",
      "standard",
      "Put the tiles in order. Which sentence is correct?",
      mcq(
        ["I am happy.", "Am I happy.", "Happy I am.", "I happy am."],
        0,
      ),
      "I am happy.",
      ["The words go: I am happy.", "Order the sentence."],
      sentenceSim(["I", "am", "happy."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    q1(
      "e1c-feel-14",
      "advanced",
      "Your friend fell and is crying. What should you do?",
      mcq(
        ["help her and ask if she is okay", "laugh at her", "walk away", "tell her to stop"],
        0,
      ),
      "help her and ask if she is okay",
      ["We help friends who are sad or hurt.", "Choose the kind thing."],
    ),
    q1(
      "e1c-feel-16",
      "advanced",
      "Why is it good to talk about our feelings?",
      mcq(
        ["others can understand and help us", "it makes us shout", "it is a game only", "it hides our feelings"],
        0,
      ),
      "others can understand and help us",
      ["Talking about feelings helps others understand us.", "Choose the reason."],
    ),
    bq({
      key: "e1c-feel-17",
      difficulty: "advanced",
      prompt: "Write a sentence about how you feel.",
      answer: text([
        "i am happy",
        "i feel sad today",
        "i am tired",
        "i feel proud",
        "i am scared",
        "i feel angry",
        "i am surprised",
      ]),
      finalAnswer: "e.g. I am happy.",
      steps: [
        ["Pick a feeling word like happy or sad.", "Choose one feeling.", "B1"],
        ["Write a complete sentence with a capital letter and full stop.", "Any correct 'I am/feel ...' sentence works.", "A1"],
      ],
      notes: ["Accept any short, correct sentence about a feeling."],
    }),
  ],
});

/* ================================================================== */
/* Strand                                                              */
/* ================================================================== */

/** KICD Grade 1 English expansion C: everyday words, names and feelings. */
export const english1ExpandC: StrandSeed = {
  slug: "everyday-words-and-feelings",
  title: "Everyday Words, Names and Feelings",
  subStrands: [
    {
      slug: "family-animals-and-food",
      title: "Family, Animals and Food Words",
      description:
        "Learn words for family members, animals and pets, and the foods and drinks we eat.",
      concepts: [familyHomeWords, animalsPets, foodDrink],
    },
    {
      slug: "names-and-feelings",
      title: "Writing Names and Feelings",
      description:
        "Write your own name correctly and use words for feelings like happy, sad and tired.",
      concepts: [nameWriting, feelingsEmotions],
    },
  ],
};
