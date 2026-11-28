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

/* KICD Grade 2 English — SECOND expansion strand.
 * Covers NEW topics not in content.ts or expand_a.ts: naming and action
 * words, building sentences with word order and joining words, reading
 * letters and notices, understanding stories beyond the basics, and words
 * that mean the same or different. Question keys are prefixed "e2b-". */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const wordTypesTable = table(
  ["Type of word", "What it does", "Examples"],
  [
    ["naming word", "names a person, animal, place or thing", "girl, dog, Nairobi, ball"],
    ["action word", "tells what someone or something does", "run, eat, jump, read"],
    ["joining word", "joins words or sentences", "and, but, or"],
  ],
  "Kinds of words in a sentence",
);

const wordOrderTable = table(
  ["Jumbled", "Correct order", "Sentence"],
  [
    ["dog the ran", "The dog ran.", "naming word + action word"],
    ["mango eats Wanjiru", "Wanjiru eats a mango.", "who does what"],
    ["and school to go I", "I go to school.", "joining words help order"],
  ],
  "Putting words in the right order",
);

const letterFromGrandma = passage(
  "letter",
  [
    "Dear Wanjiru,",
    "I am writing to you from our village in Kakamega.",
    "Thank you for the nice birthday card you sent me.",
    "I will come and visit you during the school holidays.",
    "Please tell your mother I said hello.",
    "With love,",
    "Grandmother",
  ],
  { title: "A Letter from Grandmother", caption: "A short friendly letter" },
);

const libraryNotice = passage(
  "notice",
  [
    "NOTICE",
    "The school library will be closed on Friday for cleaning.",
    "All books must be returned by Thursday afternoon.",
    "The library will open again on Monday morning.",
    "From the Head Teacher",
  ],
  { title: "Library Notice", caption: "A notice from the school" },
);

const lostGoatStory = passage(
  "prose",
  [
    "Kamau keeps three goats behind his family's house.",
    "One morning, the biggest goat, Juma, was missing.",
    "Kamau asked his sister Achieng where Juma could be.",
    "They looked near the river and under the mango tree, but they did not find him.",
    "Just then, Juma came running home, tired and hungry, with a bell around his neck.",
    "Kamau was very happy to have his goat back.",
  ],
  { title: "Kamau and the Lost Goat", caption: "A short story for Grade 2" },
);

const synonymsTable = table(
  ["Word", "Same meaning", "Different meaning"],
  [
    ["happy", "glad", "sad"],
    ["big", "large", "small"],
    ["begin", "start", "end"],
    ["fast", "quick", "slow"],
  ],
  "Words that mean the same and words that mean the opposite",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Building Sentences                                    */
/* ------------------------------------------------------------------ */

const namingAndActionWords = makeConcept({
  slug: "naming-action-words",
  title: "Naming words and action words",
  summary:
    "Find naming words that name people, animals, places and things, and action words that tell what they do.",
  lesson: {
    objectives: [
      "Identify naming words (nouns) for people, animals, places and things",
      "Identify action words (verbs) that tell what happens",
      "Match naming words with their action words in sentences",
    ],
    explanation: [
      "A naming word names a person, animal, place or thing. 'girl', 'dog', 'Nairobi' and 'ball' are naming words. You can put 'a' or 'the' before most naming words: a girl, the dog.",
      "An action word tells what someone or something does. 'run', 'eat', 'jump' and 'read' are action words. Every sentence needs at least one action word, or it does not tell us what is happening.",
      "A naming word answers 'who?' or 'what?'. An action word answers 'what does it do?'. In 'The boy runs', 'boy' is the naming word and 'runs' is the action word.",
      "Some words can be tricky. 'school' names a place, but 'school' can also describe learning. When you are unsure, ask: does this word name something, or does it tell what something does?",
    ],
    keyFacts: [
      {
        title: "Naming word",
        statement: "Names a person, animal, place or thing: girl, dog, Nairobi, ball.",
      },
      {
        title: "Action word",
        statement: "Tells what someone or something does: run, eat, jump, read.",
      },
      {
        title: "Naming categories",
        statement: "People, animals, places and things are all naming words.",
      },
      {
        title: "Complete sentence",
        statement: "A sentence needs a naming word and an action word to make sense.",
      },
    ],
    workedExample: {
      problem: "In the sentence 'The cat sleeps', which word is the naming word and which is the action word?",
      diagram: wordTypesTable,
      steps: [
        "Ask 'who or what?' — cat names an animal, so it is the naming word.",
        "Ask 'what does it do?' — sleeps tells the action.",
      ],
      answer: "cat = naming word; sleeps = action word",
    },
    commonMistakes: [
      "Calling a describing word like 'big' an action word",
      "Forgetting that names of places like Nairobi are naming words too",
      "Thinking a sentence can work with only naming words: 'The dog the ball' makes no sense",
    ],
    realLifeLink:
      "Every time you talk about your family, your pets or your school, you use naming and action words.",
    diagrams: [wordTypesTable, img(LANG_IMG.familyStory, "A family telling stories together")],
  },
  principles: [
    {
      kind: "definition",
      title: "Naming word",
      statement: "A naming word (noun) names a person, animal, place or thing.",
    },
    {
      kind: "definition",
      title: "Action word",
      statement: "An action word (verb) tells what someone or something does.",
    },
  ],
  questions: [
    q1(
      "e2b-words-01",
      "foundation",
      "Which word is a naming word?",
      mcq(["run", "girl", "jump", "and"], 1),
      "girl",
      ["girl names a person.", "run and jump are action words; and is a joining word."],
    ),
    q1(
      "e2b-words-02",
      "foundation",
      "Which word is an action word?",
      mcq(["dog", "eat", "ball", "school"], 1),
      "eat",
      ["eat tells what someone does.", "The others name animals, things and places."],
    ),
    q1(
      "e2b-words-03",
      "foundation",
      "In 'The bird sings', which word is the naming word?",
      mcq(["the", "bird", "sings", "is"], 1),
      "bird",
      ["bird names an animal.", "sings is the action word."],
    ),
    q1(
      "e2b-words-04",
      "foundation",
      "In 'The boy runs', which word is the action word?",
      mcq(["the", "boy", "runs", "a"], 2),
      "runs",
      ["runs tells what the boy does.", "boy is the naming word."],
    ),
    q1(
      "e2b-words-05",
      "foundation",
      "Which of these names a PLACE?",
      mcq(["Mombasa", "cat", "run", "happy"], 0),
      "Mombasa",
      ["Mombasa is the name of a town — a place.", "It starts with a capital letter as a name."],
    ),
    q1(
      "e2b-words-06",
      "foundation",
      "Which word names a THING?",
      mcq(["jump", "book", "and", "fast"], 1),
      "book",
      ["book names a thing you can hold.", "jump is an action word."],
    ),
    q1(
      "e2b-words-07",
      "foundation",
      "Which word names an ANIMAL?",
      mcq(["house", "lion", "read", "but"], 1),
      "lion",
      ["lion names an animal.", "house names a place or thing."],
    ),
    q1(
      "e2b-words-08",
      "foundation",
      "Which word tells what someone does?",
      mcq(["Nairobi", "swim", "pen", "the"], 1),
      "swim",
      ["swim is an action word.", "Nairobi names a place; pen names a thing."],
    ),
    q1(
      "e2b-words-09",
      "standard",
      "Which group has ONLY naming words?",
      mcq(
        ["dog, cat, ball", "run, jump, eat", "the, and, but", "big, red, fast"],
        0,
      ),
      "dog, cat, ball",
      ["All three name animals or things.", "The others are actions, joining words or describing words."],
      wordTypesTable,
    ),
    q1(
      "e2b-words-10",
      "standard",
      "Which group has ONLY action words?",
      mcq(
        ["girl, boy, teacher", "walk, talk, sing", "house, tree, river", "red, blue, green"],
        1,
      ),
      "walk, talk, sing",
      ["All three tell what someone does.", "The others name people or describe."],
      wordTypesTable,
    ),
    q1(
      "e2b-words-11",
      "foundation",
      "In 'Mum cooks rice', which word names a PERSON?",
      mcq(["cooks", "rice", "Mum", "the"], 2),
      "Mum",
      ["Mum names a person.", "cooks is the action; rice names a thing."],
    ),
    q1(
      "e2b-words-12",
      "standard",
      "Which sentence has BOTH a naming word and an action word?",
      mcq(
        ["The big red ball", "The dog runs fast", "And but or", "Happy sad big"],
        1,
      ),
      "The dog runs fast",
      ["dog names an animal and runs tells the action.", "The other groups are not sentences."],
    ),
    q1(
      "e2b-words-13",
      "standard",
      "In 'The farmer plants maize', what does 'plants' tell us?",
      mcq(
        ["the name of the farmer", "the place where maize grows", "what the farmer does", "the colour of maize"],
        2,
      ),
      "what the farmer does",
      ["plants is an action word — it tells what the farmer does.", "farmer is the naming word."],
    ),
    q1(
      "e2b-words-14",
      "advanced",
      "Which word could be BOTH a naming word and part of an action in different sentences?",
      mcq(
        ["run — always an action", "water — a thing or 'to water plants'", "and — always joining", "the — always small"],
        1,
      ),
      "water — a thing or 'to water plants'",
      ["water names a thing (drink water) and can be an action (water the plants).", "Some words have more than one job."],
    ),
    q1(
      "e2b-words-15",
      "advanced",
      "Which sentence is missing an ACTION word?",
      mcq(
        ["The girl sings.", "The boy eats.", "The dog the ball.", "The teacher reads."],
        2,
      ),
      "The dog the ball.",
      ["It names dog and ball but nothing tells what happens.", "A sentence needs an action word."],
    ),
    bq({
      key: "e2b-words-16",
      difficulty: "foundation",
      prompt: "Write two naming words for animals and two action words.",
      answer: text([
        "cat dog run jump",
        "lion cow eat swim",
        "any two naming and any two action words",
      ]),
      finalAnswer: "e.g. naming: cat, dog — action: run, jump",
      steps: [
        ["Naming words name animals, people, places or things.", "Pick two animal names.", "B1"],
        ["Action words tell what someone does.", "Pick two action words.", "A1"],
      ],
      notes: ["Accept any four correct words of the right type."],
    }),
    bq({
      key: "e2b-words-17",
      difficulty: "standard",
      prompt: "In the sentence 'The teacher writes on the board', name the naming words and the action word.",
      answer: text(["naming teacher board action writes", "teacher and board naming writes action"]),
      finalAnswer: "Naming words: teacher, board. Action word: writes.",
      steps: [
        ["Find words that name people or things.", "teacher names a person; board names a thing.", "B1"],
        ["Find the word that tells what is done.", "writes is the action word.", "A1"],
      ],
      notes: ["Accept any order as long as the words are grouped correctly."],
    }),
    bq({
      key: "e2b-words-18",
      difficulty: "standard",
      prompt: "Write a sentence using the naming word 'school' and the action word 'go'.",
      answer: text([
        "i go to school",
        "we go to school",
        "the children go to school",
        "she goes to school",
      ]),
      finalAnswer: "e.g. I go to school.",
      steps: [
        ["A sentence needs a who/what and an action.", "Use 'school' as the naming word and 'go' as the action.", "B1"],
        ["Write a complete sentence with both words.", "Any sensible sentence containing both.", "A1"],
      ],
      notes: ["Accept any correct sentence using both words."],
    }),
    bq({
      key: "e2b-words-19",
      difficulty: "advanced",
      prompt:
        "Sort these words into naming words and action words: market, cook, river, sing, pencil, swim.",
      answer: text(["naming market river pencil action cook sing swim"]),
      finalAnswer: "Naming: market, river, pencil. Action: cook, sing, swim.",
      steps: [
        ["Ask 'who or what?' for each word.", "market, river and pencil name things or places.", "B1"],
        ["Ask 'what does it do?' for the rest.", "cook, sing and swim are actions.", "A1"],
      ],
      notes: ["Accept the words grouped correctly in any order."],
    }),
    q1(
      "e2b-words-20",
      "foundation",
      "Which word names a PERSON?",
      mcq(["doctor", "hospital", "inject", "red"], 0),
      "doctor",
      ["doctor names a person who helps sick people.", "hospital names a place."],
    ),
    q1(
      "e2b-words-21",
      "standard",
      "Which sentence uses an action word correctly?",
      mcq(
        ["The pen is blue.", "The fish swims.", "The book the table.", "Amina and Wanjiru."],
        1,
      ),
      "The fish swims.",
      ["swims tells what the fish does.", "The others lack an action word or are not sentences."],
    ),
    q1(
      "e2b-words-22",
      "foundation",
      "Which word is a naming word for a PLACE?",
      mcq(["run", "Kisumu", "eat", "and"], 1),
      "Kisumu",
      ["Kisumu names a town — a place.", "Names of places start with capital letters."],
    ),
    q1(
      "e2b-words-23",
      "standard",
      "Which pair is a naming word and its matching action word?",
      mcq(
        ["dog — bark", "run — fast", "the — and", "red — blue"],
        0,
      ),
      "dog — bark",
      ["A dog barks — the naming word and action go together.", "The other pairs do not match."],
    ),
    bq({
      key: "e2b-words-24",
      difficulty: "advanced",
      prompt: "Explain the difference between a naming word and an action word, with one example of each.",
      answer: text(["naming names a person animal place or thing action tells what it does"]),
      finalAnswer:
        "A naming word names a person, animal, place or thing (dog); an action word tells what someone or something does (bark).",
      steps: [
        ["Define each kind of word.", "naming = names; action = tells what is done.", "B1"],
        ["Give one correct example for each.", "e.g. dog and bark.", "A1"],
      ],
      notes: ["Examples may vary; definitions must be correct."],
    }),
  ],
});

const sentenceBuilding = makeConcept({
  slug: "building-sentences",
  title: "Building sentences",
  summary:
    "Put words in the right order, join ideas with and, but and or, and tell telling sentences from questions.",
  lesson: {
    objectives: [
      "Put jumbled words in the correct order to make a sentence",
      "Join two short sentences with and, but or or",
      "Tell a telling sentence from a question",
    ],
    explanation: [
      "English sentences have an order: who or what comes first, then what happens. 'The dog ran.' not 'Ran dog the.' A good test is to read it aloud — if it sounds right, the order is probably right.",
      "Joining words like 'and', 'but' and 'or' join two ideas. 'I have a pen and a pencil.' 'I wanted to play but it rained.' 'Do you want tea or milk?'",
      "A telling sentence says something and ends with a full stop: 'The sun is hot.' A question asks something and ends with a question mark: 'Is the sun hot?' A question often starts with words like what, where, who, when, why, how, is or do.",
      "A complete sentence must make complete sense. 'The dog the ball' is not a sentence because it has no action. Add the missing word: 'The dog chased the ball.'",
    ],
    keyFacts: [
      {
        title: "Word order",
        statement: "Who/what first, then what happens: 'The dog ran.'",
      },
      {
        title: "Joining words",
        statement: "and joins similar ideas; but joins opposite ideas; or gives a choice.",
      },
      {
        title: "Telling vs question",
        statement: "Telling sentences end with a full stop; questions end with a question mark.",
      },
      {
        title: "Complete sentence",
        statement: "Must make complete sense with a naming word and an action word.",
      },
    ],
    workedExample: {
      problem: "Put these words in order: 'eats / Wanjiru / mango / a'",
      diagram: wordOrderTable,
      steps: [
        "Ask 'who does what?' — Wanjiru is the person, eats is the action.",
        "Put the naming word first: 'Wanjiru eats a mango.'",
      ],
      answer: "Wanjiru eats a mango.",
    },
    commonMistakes: [
      "Putting the action word before the person: 'Ran the boy' instead of 'The boy ran'",
      "Using 'and' to join things that do not belong together",
      "Ending a question with a full stop",
    ],
    realLifeLink:
      "You build sentences every time you speak, write messages and answer questions in class.",
    diagrams: [
      wordOrderTable,
      sentenceSim(["The", "dog", "ran", "fast."], {
        hint: "Who or what first, then what happens.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Word order",
      statement: "In English, the naming word usually comes before the action word.",
    },
    {
      kind: "convention",
      title: "Joining words",
      statement: "Use and for similar ideas, but for opposite ideas and or for a choice.",
    },
  ],
  questions: [
    q1(
      "e2b-sent-01",
      "foundation",
      "Put the words in order. Which is correct?",
      mcq(
        ["The dog ran.", "Ran dog the.", "Dog the ran.", "Ran the dog."],
        0,
      ),
      "The dog ran.",
      ["The naming word comes first, then the action.", "It sounds right when read aloud."],
      wordOrderTable,
    ),
    q1(
      "e2b-sent-02",
      "foundation",
      "Which joining word adds a similar idea? 'I have a pen ___ a pencil.'",
      mcq(["but", "and", "or", "the"], 1),
      "and",
      ["and joins two similar things.", "A pen and a pencil are similar."],
    ),
    q1(
      "e2b-sent-03",
      "foundation",
      "Which word shows a CHOICE? 'Do you want tea ___ milk?'",
      mcq(["and", "but", "or", "the"], 2),
      "or",
      ["or offers a choice between tea and milk.", "and would mean both together."],
    ),
    q1(
      "e2b-sent-04",
      "foundation",
      "Which sentence is a QUESTION?",
      mcq(
        ["Where is my bag?", "My bag is here.", "I like my bag.", "The bag is red."],
        0,
      ),
      "Where is my bag?",
      ["It asks something and ends with a question mark.", "The others tell us something."],
    ),
    q1(
      "e2b-sent-05",
      "foundation",
      "Which joining word shows OPPOSITE ideas? 'I wanted to play ___ it rained.'",
      mcq(["and", "but", "or", "the"], 1),
      "but",
      ["but joins ideas that do not go together.", "Wanting to play and rain are opposites here."],
    ),
    q1(
      "e2b-sent-06",
      "foundation",
      "Put the words in order. Which is correct?",
      mcq(
        ["To school I go.", "I go to school.", "Go I school to.", "School go I to."],
        1,
      ),
      "I go to school.",
      ["The person comes first: I go to school.", "Read it aloud to check."],
      wordOrderTable,
    ),
    q1(
      "e2b-sent-07",
      "standard",
      "Which sentence is INCOMPLETE — it is not a real sentence?",
      mcq(
        ["The sun shines.", "Birds fly.", "The boy the ball.", "Mum cooks."],
        2,
      ),
      "The boy the ball.",
      ["It has two naming words but no action word.", "It does not make complete sense."],
    ),
    q1(
      "e2b-sent-08",
      "standard",
      "Which word could fix this sentence? 'The girl ___ to school.'",
      mcq(["and", "walks", "the", "but"], 1),
      "walks",
      ["We need an action word.", "walks tells what the girl does."],
    ),
    q1(
      "e2b-sent-09",
      "standard",
      "Which question word asks about a PLACE?",
      mcq(["who", "what", "where", "when"], 2),
      "where",
      ["where asks about a place.", "who asks about a person; what about a thing; when about time."],
    ),
    q1(
      "e2b-sent-10",
      "standard",
      "Which question word asks about a PERSON?",
      mcq(["who", "where", "why", "how"], 0),
      "who",
      ["who asks about a person.", "'Who is that?' asks about a person."],
    ),
    q1(
      "e2b-sent-11",
      "foundation",
      "Join these ideas: 'The sky is blue.' + 'The grass is green.'",
      mcq(
        ["The sky is blue but the grass is green.", "The sky is blue and the grass is green.", "The sky is blue or the grass is green.", "Blue sky green grass."],
        1,
      ),
      "The sky is blue and the grass is green.",
      ["and joins two similar describing sentences.", "but would suggest they do not match, which they do."],
    ),
    q1(
      "e2b-sent-12",
      "standard",
      "Which sentence uses 'but' correctly?",
      mcq(
        ["I like mangoes and bananas.", "I like mangoes but I do not like bananas.", "I like mangoes or bananas.", "Mangoes but bananas."],
        1,
      ),
      "I like mangoes but I do not like bananas.",
      ["but joins opposite ideas — liking one and not the other.", "and and or would not show the difference."],
    ),
    q1(
      "e2b-sent-13",
      "advanced",
      "Which is the correct order? 'is / the / Where / my / pen / ?'",
      mcq(
        ["Where is my pen?", "Is where my pen?", "My pen where is?", "Where my pen is?"],
        0,
      ),
      "Where is my pen?",
      ["Question word first, then the naming words in order.", "Ends with a question mark."],
      sentenceSim(["Where", "is", "my", "pen?"], { hint: "Question word first." }),
    ),
    q1(
      "e2b-sent-14",
      "standard",
      "Which group of words makes a complete sentence?",
      mcq(
        ["Running fast the boy", "The boy runs fast", "Fast the boy running", "Boy runs the fast"],
        1,
      ),
      "The boy runs fast",
      ["Naming word first, then action, then describing word.", "It makes complete sense."],
    ),
    q1(
      "e2b-sent-15",
      "advanced",
      "Which sentence uses 'or' to give a choice correctly?",
      mcq(
        ["I have a dog or a cat.", "I have a dog and a cat.", "The dog or runs.", "Or the dog cat."],
        0,
      ),
      "I have a dog or a cat.",
      ["or shows you have one of the two, not both.", "and would mean you have both."],
    ),
    bq({
      key: "e2b-sent-16",
      difficulty: "foundation",
      prompt: "Put these words in order to make a sentence: 'chases / the / cat / mouse / a'",
      answer: mcq(
        ["The cat chases a mouse.", "Chases the cat a mouse.", "A mouse the cat chases.", "The mouse chases a cat."],
        0,
      ),
      finalAnswer: "The cat chases a mouse.",
      steps: [
        ["Find the naming words and the action word.", "cat and mouse are naming; chases is the action.", "B1"],
        ["Put who first, then what happens.", "The cat chases a mouse.", "A1"],
      ],
    }),
    bq({
      key: "e2b-sent-17",
      difficulty: "standard",
      prompt: "Join these two sentences with 'and': 'The sun is hot.' 'The day is long.'",
      answer: text(["the sun is hot and the day is long", "the sun is hot and the day is long."]),
      finalAnswer: "The sun is hot and the day is long.",
      steps: [
        ["Two similar ideas can join with 'and'.", "Both describe the sunny day.", "B1"],
        ["Write one sentence with 'and' joining them.", "Keep the capital letter and full stop.", "A1"],
      ],
      notes: ["Accept the joined sentence with or without the final full stop."],
    }),
    bq({
      key: "e2b-sent-18",
      difficulty: "standard",
      prompt: "Write one telling sentence and one question about school.",
      answer: text([
        "i like my school where is my school",
        "we learn at school what is your school",
      ]),
      finalAnswer: "e.g. Telling: I like my school. Question: Where is my school?",
      steps: [
        ["A telling sentence says something and ends with a full stop.", "e.g. I like my school.", "B1"],
        ["A question asks something and ends with a question mark.", "e.g. Where is my school?", "A1"],
      ],
      notes: ["Accept any sensible telling sentence and question about school."],
    }),
    bq({
      key: "e2b-sent-19",
      difficulty: "advanced",
      prompt:
        "These words are jumbled: 'but / wanted / I / play / rained / it / to'. Write them as a correct sentence using 'but'.",
      answer: text(["i wanted to play but it rained", "i wanted to play, but it rained."]),
      finalAnswer: "I wanted to play but it rained.",
      steps: [
        ["Find the two ideas that do not match.", "wanting to play and rain are opposite ideas.", "B1"],
        ["Order each idea correctly and join with 'but'.", "I wanted to play but it rained.", "A1"],
      ],
      notes: ["Accept sensible orderings that keep the two ideas clear."],
    }),
    q1(
      "e2b-sent-20",
      "foundation",
      "Which word comes FIRST in most English sentences?",
      mcq(["the action word", "the naming word", "and", "but"], 1),
      "the naming word",
      ["Who or what usually comes first.", "Then we say what happens."],
    ),
    q1(
      "e2b-sent-21",
      "standard",
      "Which question word asks about TIME?",
      mcq(["who", "where", "when", "what"], 2),
      "when",
      ["when asks about time: 'When do we eat?'", "The other words ask about person, place and thing."],
    ),
    q1(
      "e2b-sent-22",
      "foundation",
      "Which is a complete sentence?",
      mcq(
        ["The big dog.", "Running in the field.", "The children play.", "And the red one."],
        2,
      ),
      "The children play.",
      ["It has a naming word and an action word.", "The others are missing parts."],
    ),
    q1(
      "e2b-sent-23",
      "advanced",
      "Which sentence uses 'and' INCORRECTLY?",
      mcq(
        ["I have a pen and a pencil.", "The cat and the dog sleep.", "I am happy and my brother is sad.", "The dog and the cat are the same animal."],
        3,
      ),
      "The dog and the cat are the same animal.",
      ["and joins them as if they are one thing, which is wrong — a dog and a cat are different animals.", "and should join similar or related ideas correctly."],
    ),
    bq({
      key: "e2b-sent-24",
      difficulty: "advanced",
      prompt: "Rewrite this jumbled sentence correctly: 'the / eats / fish / river / in / the'",
      answer: mcq(
        ["The fish eats in the river.", "The fish in the river eats.", "Eats the fish in the river.", "In the river the fish eats."],
        0,
      ),
      finalAnswer: "The fish eats in the river.",
      steps: [
        ["Find the naming word and action word.", "fish is naming; eats is the action.", "B1"],
        ["Add the place phrase in a natural order.", "The fish eats in the river.", "A1"],
      ],
      notes: ["Accept any clear ordering that reads naturally."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 2: Reading for Understanding                             */
/* ------------------------------------------------------------------ */

const lettersAndNotices = makeConcept({
  slug: "letters-and-notices",
  title: "Reading letters and notices",
  summary:
    "Read friendly letters and school notices; find who wrote them, why, and what they ask you to do.",
  lesson: {
    objectives: [
      "Tell a letter apart from a notice",
      "Find who wrote a letter or notice and why",
      "Answer questions about what the text asks you to do",
    ],
    explanation: [
      "A letter is a message from one person to another. It usually starts with a greeting like 'Dear Wanjiru' and ends with a name or 'Your friend'. A notice is an announcement for many people — it tells everyone about something important, like a closed library or a sports day.",
      "To find who wrote a letter, look at the end — the writer signs their name. 'With love, Grandmother' means Grandmother wrote it. For a notice, look for words like 'From the Head Teacher'.",
      "To find why a letter or notice was written, ask: what is the main message? A letter might thank you, invite you or give news. A notice tells you an event, a rule or something that will happen.",
      "Notices and letters often ask you to DO something: return books by Thursday, come to the meeting, write back soon. Look for words like 'please', 'must' and 'will'.",
    ],
    keyFacts: [
      {
        title: "Letter",
        statement: "A personal message from one person to another; starts with a greeting, ends with a name.",
      },
      {
        title: "Notice",
        statement: "An announcement for many people about something important.",
      },
      {
        title: "Who wrote it",
        statement: "Check the greeting and the signature at the end.",
      },
      {
        title: "Action asked",
        statement: "Look for words like please, must and will — they tell you what to do.",
      },
    ],
    workedExample: {
      problem: "Who wrote the letter 'Dear Wanjiru'?",
      diagram: letterFromGrandma,
      steps: [
        "Read to the end of the letter — the writer signs their name.",
        "It ends with 'With love, Grandmother' — so Grandmother wrote it.",
      ],
      answer: "Grandmother",
    },
    commonMistakes: [
      "Thinking the person the letter is addressed TO wrote it — they received it",
      "Reading a notice like a story instead of an announcement",
      "Missing the action the text asks for (return books, attend meeting)",
    ],
    realLifeLink:
      "You read letters from family and notices on school notice boards, at the market and in your community.",
    diagrams: [
      letterFromGrandma,
      libraryNotice,
      img(LANG_IMG.library, "A school library where books are kept"),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Letter",
      statement: "A letter is a personal message written from one person to another.",
    },
    {
      kind: "definition",
      title: "Notice",
      statement: "A notice is a short announcement for many people about something important.",
    },
  ],
  questions: [
    q1(
      "e2b-letter-01",
      "foundation",
      "What kind of text is 'Dear Wanjiru, I am writing to you from our village'?",
      mcq(["a notice", "a letter", "a poem", "a list"], 1),
      "a letter",
      ["It starts with 'Dear' and is a personal message.", "Letters have a greeting and a signature."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-02",
      "foundation",
      "Who wrote the letter to Wanjiru?",
      mcq(["Wanjiru", "Grandmother", "the Head Teacher", "Achieng"], 1),
      "Grandmother",
      ["The letter ends 'With love, Grandmother'.", "The signature tells us the writer."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-03",
      "foundation",
      "Where is Grandmother writing from?",
      mcq(["Nairobi", "the village in Kakamega", "the library", "school"], 1),
      "the village in Kakamega",
      ["The letter says 'from our village in Kakamega'.", "Look for where the writer is."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-04",
      "standard",
      "What does Grandmother thank Wanjiru for?",
      mcq(
        ["a birthday card", "a new pen", "a visit", "a mango"],
        0,
      ),
      "a birthday card",
      ["The letter says 'Thank you for the nice birthday card'.", "Find the thanking sentence."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-05",
      "standard",
      "What will Grandmother do during the holidays?",
      mcq(
        ["write a letter", "visit Wanjiru", "go to the library", "send a gift"],
        1,
      ),
      "visit Wanjiru",
      ["The letter says 'I will come and visit you'.", "Look for what will happen."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-06",
      "standard",
      "What is the notice about?",
      mcq(
        ["a birthday party", "the library being closed for cleaning", "a football match", "a new teacher"],
        1,
      ),
      "the library being closed for cleaning",
      ["The notice says the library will be closed on Friday for cleaning.", "The main message is the closure."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-07",
      "foundation",
      "When will the library be closed?",
      mcq(["Monday", "Friday", "Thursday", "Saturday"], 1),
      "Friday",
      ["The notice says 'closed on Friday for cleaning'.", "Thursday is the book-return day."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-08",
      "standard",
      "By when must all books be returned?",
      mcq(
        ["Friday morning", "Thursday afternoon", "Monday", "next week"],
        1,
      ),
      "Thursday afternoon",
      ["The notice says books must be returned by Thursday afternoon.", "It is one day before closing."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-09",
      "foundation",
      "When will the library open again?",
      mcq(["Friday", "Saturday", "Monday morning", "Sunday"], 2),
      "Monday morning",
      ["The notice says 'open again on Monday morning'.", "Read the last information line."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-10",
      "standard",
      "Who is the notice from?",
      mcq(["the pupils", "the Head Teacher", "Grandmother", "the librarian only"], 1),
      "the Head Teacher",
      ["The notice ends 'From the Head Teacher'.", "The signature shows who announced it."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-11",
      "foundation",
      "What do letters and notices have in common?",
      mcq(
        ["both are stories", "both give a message or information", "both rhyme", "both are lists of names"],
        1,
      ),
      "both give a message or information",
      ["Letters send personal messages; notices give information to many.", "Both are meant to be read."],
    ),
    q1(
      "e2b-letter-12",
      "advanced",
      "Why did Grandmother write to Wanjiru?",
      mcq(
        ["to sell her mangoes", "to say hello and share family news", "to ask for school fees", "to invite her to a party"],
        1,
      ),
      "to say hello and share family news",
      ["She thanks Wanjiru, shares where she is and says she will visit.", "It is a friendly family letter."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-13",
      "standard",
      "What should pupils do before Thursday afternoon?",
      mcq(
        ["clean the library", "return their books", "write letters", "visit Grandmother"],
        1,
      ),
      "return their books",
      ["The notice says all books must be returned by Thursday afternoon.", "It is the action asked for."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-14",
      "advanced",
      "Which is the BEST title for the letter?",
      mcq(
        ["A Trip to the Market", "Grandmother Writes to Wanjiru", "The School Library", "A Lost Goat"],
        1,
      ),
      "Grandmother Writes to Wanjiru",
      ["The letter is from Grandmother to Wanjiru.", "A title should name who and what the text is about."],
      letterFromGrandma,
    ),
    bq({
      key: "e2b-letter-15",
      difficulty: "foundation",
      prompt: "Who is the letter 'Dear Wanjiru' addressed TO, and who wrote it?",
      answer: text(["to wanjiru written by grandmother", "wanjiru grandmother"]),
      finalAnswer: "Addressed to Wanjiru; written by Grandmother.",
      steps: [
        ["The greeting 'Dear Wanjiru' shows who receives it.", "Wanjiru is the reader.", "B1"],
        ["The signature shows who wrote it.", "Grandmother wrote it.", "A1"],
      ],
      notes: ["Accept 'to Wanjiru, from Grandmother' or just both names."],
    }),
    bq({
      key: "e2b-letter-16",
      difficulty: "standard",
      prompt: "List two things the notice tells pupils to do or know.",
      answer: text([
        "return books by thursday library closed friday",
        "books returned thursday library opens monday",
        "library closed friday books back thursday",
      ]),
      finalAnswer: "e.g. Return books by Thursday; library is closed Friday and opens Monday.",
      steps: [
        ["Read the notice for instructions and dates.", "books back Thursday; closed Friday; open Monday.", "B1"],
        ["State two correct facts.", "Any two from the notice.", "A1"],
      ],
      notes: ["Accept any two correct facts from the notice."],
    }),
    bq({
      key: "e2b-letter-17",
      difficulty: "standard",
      prompt: "Write one sentence a pupil might write back to Grandmother.",
      answer: text([
        "dear grandmother i am happy",
        "dear grandmother thank you for your letter",
        "hello grandmother i miss you",
      ]),
      finalAnswer: "e.g. Dear Grandmother, I am happy you will visit.",
      steps: [
        ["A reply letter starts with a greeting.", "Dear Grandmother ...", "B1"],
        ["Answer her letter politely.", "Thank her or share your news.", "A1"],
      ],
      notes: ["Accept any polite, sensible reply."],
    }),
    bq({
      key: "e2b-letter-18",
      difficulty: "advanced",
      prompt:
        "Why is a notice different from a letter? Give one difference.",
      answer: text(["notice is for many people letter is for one person", "a notice is an announcement a letter is personal"]),
      finalAnswer: "A notice is an announcement for many people; a letter is a personal message for one person.",
      steps: [
        ["Think about who each is for.", "Notice = many people; letter = one person.", "B1"],
        ["State one clear difference.", "Any correct difference accepted.", "A1"],
      ],
      notes: ["Accept any correct difference (audience, purpose, format)."],
    }),
    q1(
      "e2b-letter-19",
      "foundation",
      "What is the first thing you usually see in a letter?",
      mcq(["the end mark", "a greeting like 'Dear ...'", "a list", "a notice board"], 1),
      "a greeting like 'Dear ...'",
      ["Letters start with a greeting naming the receiver.", "'Dear Wanjiru' is the greeting."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-20",
      "standard",
      "What is the notice asking pupils to do BEFORE the library closes?",
      mcq(
        ["clean the library themselves", "return all their books", "write to the Head Teacher", "bring new books"],
        1,
      ),
      "return all their books",
      ["'All books must be returned by Thursday afternoon.'", "That is the action required."],
      libraryNotice,
    ),
    q1(
      "e2b-letter-21",
      "advanced",
      "Grandmother says 'Please tell your mother I said hello.' What does this show?",
      mcq(
        ["she is angry with Wanjiru's mother", "she wants Wanjiru to pass on her greetings", "she wants to speak to the mother", "she forgot her name"],
        1,
      ),
      "she wants Wanjiru to pass on her greetings",
      ["'Tell your mother I said hello' is passing on greetings.", "Letters often ask you to pass messages."],
      letterFromGrandma,
    ),
    q1(
      "e2b-letter-22",
      "standard",
      "Which text would you read on a school notice board?",
      mcq(
        ["a personal letter from Grandma", "a notice about sports day", "a story book", "a birthday card"],
        1,
      ),
      "a notice about sports day",
      ["Notice boards show announcements for everyone.", "Letters and cards are personal."],
    ),
    bq({
      key: "e2b-letter-23",
      difficulty: "standard",
      prompt: "In the letter, find the word that shows Grandmother will come to visit. Quote it.",
      answer: text(["i will come and visit you", "come and visit", "i will visit you"]),
      finalAnswer: "'I will come and visit you'",
      steps: [
        ["Scan the letter for words about visiting.", "Look for 'visit' or 'come'.", "B1"],
        ["Quote the exact words.", "I will come and visit you.", "A1"],
      ],
    }),
    q1(
      "e2b-letter-24",
      "foundation",
      "A notice is usually written to tell…",
      mcq(
        ["one person's secret", "many people important information", "a long story", "a poem"],
        1,
      ),
      "many people important information",
      ["Notices announce things to everyone.", "They are short and clear."],
    ),
  ],
});

const understandingStories = makeConcept({
  slug: "understanding-stories",
  title: "Understanding stories",
  summary:
    "Answer who, what, where, why and how questions about a story, and notice how characters feel.",
  lesson: {
    objectives: [
      "Answer why and how questions, not just who and what",
      "Notice how a character feels in a story",
      "Decide if a story event happened first, next or last",
    ],
    explanation: [
      "Once you can answer 'who' and 'what', try 'why' and 'how'. 'Why' asks for a reason: 'Why was Juma missing?' 'How' asks for the way something happened: 'How did Juma come home?' Look for clue words in the story.",
      "Characters have feelings too. Words like 'happy', 'sad', 'afraid' and 'proud' tell us how someone feels. In our story, Kamau was 'very happy' when his goat came back. Finding feelings helps you understand the story better.",
      "Some events in a story happen because of other events — we call this cause and effect. Kamau looked for Juma because the goat was missing. Juma came home because he found his way back. Ask 'what made this happen?' to find the cause.",
      "To check your understanding, retell the story in your own words: beginning, middle and end. If you can retell it, you really understood it.",
    ],
    keyFacts: [
      {
        title: "Why questions",
        statement: "Ask for a reason: why did something happen?",
      },
      {
        title: "How questions",
        statement: "Ask for the way something happened.",
      },
      {
        title: "Feelings",
        statement: "Words like happy, sad, afraid and proud show how characters feel.",
      },
      {
        title: "Cause and effect",
        statement: "One event can make another happen — find the reason.",
      },
    ],
    workedExample: {
      problem: "Why did Kamau look for Juma?",
      diagram: lostGoatStory,
      steps: [
        "Find the sentence about the goat going missing.",
        "The story says the biggest goat was missing — that is the reason Kamau searched.",
      ],
      answer: "Because Juma the goat was missing",
    },
    commonMistakes: [
      "Answering a 'why' question with a 'what' answer",
      "Guessing feelings instead of finding the feeling word in the story",
      "Mixing up the order of events when retelling",
    ],
    realLifeLink:
      "You use these skills when you read story books, watch films and listen to elders tell stories.",
    diagrams: [lostGoatStory, img(LANG_IMG.readingTree, "Children reading a story together")],
  },
  principles: [
    {
      kind: "principle",
      title: "Answer from the text",
      statement: "Find the answer in the story itself — do not guess from outside knowledge.",
    },
    {
      kind: "definition",
      title: "Cause and effect",
      statement: "A cause makes something happen; the result is the effect.",
    },
  ],
  questions: [
    q1(
      "e2b-story-01",
      "foundation",
      "Who keeps goats behind the family's house?",
      mcq(["Achieng", "Kamau", "Juma", "the teacher"], 1),
      "Kamau",
      ["The story says 'Kamau keeps three goats'.", "Find the who in the first line."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-02",
      "foundation",
      "What was the name of the missing goat?",
      mcq(["Kamau", "Bobo", "Juma", "Achieng"], 2),
      "Juma",
      ["The story names the goat Juma.", "'The biggest goat, Juma, was missing.'"],
      lostGoatStory,
    ),
    q1(
      "e2b-story-03",
      "standard",
      "Who helped Kamau look for the goat?",
      mcq(["his mother", "his sister Achieng", "the teacher", "a stranger"], 1),
      "his sister Achieng",
      ["The story says Kamau asked his sister Achieng.", "They looked together."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-04",
      "standard",
      "Where did they look for Juma?",
      mcq(
        ["near the river and under the mango tree", "in the classroom", "at the market", "in the library"],
        0,
      ),
      "near the river and under the mango tree",
      ["The story names both places they searched.", "Read the looking-for sentence carefully."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-05",
      "advanced",
      "Why was Juma missing from home?",
      mcq(
        ["someone stole him", "he wandered off and could not find his way back", "he was sick", "he was sold"],
        1,
      ),
      "he wandered off and could not find his way back",
      ["The story does not say anyone took him — he simply was not there and came back tired.", "Infer from 'tired and hungry, with a bell around his neck'."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-06",
      "standard",
      "How did Juma come back home?",
      mcq(
        ["Kamau carried him", "he ran home by himself with a bell", "Achieng led him", "a stranger found him"],
        1,
      ),
      "he ran home by himself with a bell",
      ["The story says he came running home with a bell around his neck.", "'How' asks for the way it happened."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-07",
      "foundation",
      "How did Kamau feel when Juma came back?",
      mcq(["very happy", "very sad", "angry", "scared"], 0),
      "very happy",
      ["The story says 'Kamau was very happy to have his goat back'.", "Find the feeling word."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-08",
      "standard",
      "What made Kamau and Achieng look for the goat?",
      mcq(
        ["the goat was noisy", "the goat was missing", "it was feeding time", "the rain started"],
        1,
      ),
      "the goat was missing",
      ["The goat went missing first — that caused them to search.", "This is cause and effect."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-09",
      "foundation",
      "How many goats does Kamau keep?",
      mcq(["one", "two", "three", "four"], 2),
      "three",
      ["The story says 'Kamau keeps three goats'.", "Read the first sentence."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-10",
      "advanced",
      "What does the bell around Juma's neck suggest?",
      mcq(
        ["Juma was lost because he had no bell", "Kamau put a bell on him so he would not get lost again", "the bell belonged to Achieng", "Juma stole the bell"],
        1,
      ),
      "Kamau put a bell on him so he would not get lost again",
      ["A bell on an animal helps people hear where it is.", "It is a sensible detail in the story."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-11",
      "standard",
      "Which happened FIRST in the story?",
      mcq(
        ["Juma came running home", "Kamau asked Achieng for help", "Kamau keeps three goats", "they looked under the mango tree"],
        2,
      ),
      "Kamau keeps three goats",
      ["That is the first sentence — the beginning of the story.", "Order: keeps goats → goat missing → search → goat returns."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-12",
      "advanced",
      "Why did the writer tell us Juma was 'tired and hungry'?",
      mcq(
        ["to show Juma was weak and sick", "to show he had been away looking for food and could not find his way home", "to make the story sad", "it does not matter"],
        1,
      ),
      "to show he had been away looking for food and could not find his way home",
      ["Tired and hungry explains he had been wandering.", "Details give clues about what happened."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-13",
      "standard",
      "What is the BEST way to check you understood the story?",
      mcq(
        ["read it very fast", "retell it in your own words", "count the sentences", "look at the pictures only"],
        1,
      ),
      "retell it in your own words",
      ["Retelling shows you know the beginning, middle and end.", "If you can retell it, you understood it."],
    ),
    q1(
      "e2b-story-14",
      "foundation",
      "Which word in the story tells us how Kamau felt at the end?",
      mcq(["missing", "happy", "hungry", "tired"], 1),
      "happy",
      ["'Kamau was very happy to have his goat back.'", "happy is the feeling word."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-15",
      "advanced",
      "What is the cause and what is the effect? 'The goat was missing, so they searched.'",
      mcq(
        ["cause: searched; effect: missing", "cause: goat missing; effect: they searched", "cause: Achieng; effect: Juma", "no cause and effect"],
        1,
      ),
      "cause: goat missing; effect: they searched",
      ["The missing goat (cause) made them search (effect).", "The cause happens first."],
      lostGoatStory,
    ),
    bq({
      key: "e2b-story-16",
      difficulty: "foundation",
      prompt: "Who are the two people in the story?",
      answer: text(["kamau and achieng", "kamau achieng"]),
      finalAnswer: "Kamau and Achieng",
      steps: [
        ["Look for names of people in the story.", "Kamau and his sister Achieng.", "B1"],
        ["Write both names.", "Kamau and Achieng.", "A1"],
      ],
      notes: ["Juma is a goat, not a person."],
    }),
    bq({
      key: "e2b-story-17",
      difficulty: "standard",
      prompt: "Answer in one sentence: Why did Kamau feel happy at the end of the story?",
      answer: text([
        "because his goat juma came back",
        "his goat came back so he was happy",
        "because juma returned home",
      ]),
      finalAnswer: "Because his goat Juma came back home.",
      steps: [
        ["Find what happened just before Kamau felt happy.", "Juma came running home.", "B1"],
        ["Give the reason in one sentence.", "His goat came back.", "A1"],
      ],
    }),
    bq({
      key: "e2b-story-18",
      difficulty: "standard",
      prompt: "Put the story events in order: goat comes home, goat goes missing, Kamau keeps goats, they search.",
      answer: text([
        "kamau keeps goats goat missing they search goat home",
        "keeps goats missing search comes home",
      ]),
      finalAnswer: "Kamau keeps goats → goat goes missing → they search → goat comes home.",
      steps: [
        ["Find the beginning, middle and end.", "begins with keeping goats; ends with goat home.", "B1"],
        ["Order all four events.", "keeps goats, missing, search, home.", "A1"],
      ],
    }),
    bq({
      key: "e2b-story-19",
      difficulty: "advanced",
      prompt: "Explain what the bell around Juma's neck does for Kamau's family.",
      answer: text(["the bell helps them hear where the goat is", "bell rings so they can find juma"]),
      finalAnswer:
        "The bell rings as the goat moves, so the family can hear where Juma is and not lose him again.",
      steps: [
        ["Think about what a bell does on an animal.", "It makes a sound as the animal moves.", "B1"],
        ["Explain how that helps the family.", "They can hear and find the goat.", "A1"],
      ],
      notes: ["Accept any answer linking the bell to finding/hearing the goat."],
    }),
    q1(
      "e2b-story-20",
      "foundation",
      "What kind of animal is Juma?",
      mcq(["a dog", "a goat", "a cow", "a sheep"], 1),
      "a goat",
      ["The story says Kamau keeps goats; Juma is the biggest goat.", "Find the animal word."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-21",
      "standard",
      "Why did they NOT find Juma under the mango tree?",
      mcq(
        ["the tree was too tall", "he was not there — he was still wandering", "it was raining", "the story does not say"],
        1,
      ),
      "he was not there — he was still wandering",
      ["They looked there but did not find him; he came home later on his own.", "He was still away when they searched."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-22",
      "advanced",
      "Which is the BEST summary of the whole story?",
      mcq(
        [
          "Kamau bought a new goat.",
          "Kamau's goat went missing, they searched, and it came home safely.",
          "Achieng lost her bell.",
          "The family moved to Kakamega.",
        ],
        1,
      ),
      "Kamau's goat went missing, they searched, and it came home safely.",
      ["It covers the beginning (missing), middle (search) and end (came home).", "A summary includes all the main events."],
      lostGoatStory,
    ),
    q1(
      "e2b-story-23",
      "standard",
      "Which feeling word describes how Kamau felt BEFORE Juma came back?",
      mcq(["happy", "worried", "proud", "sleepy"], 1),
      "worried",
      ["A missing goat would make Kamau worried — he searched for him.","The story does not say 'worried' but it is the sensible feeling."],
      lostGoatStory,
    ),
    bq({
      key: "e2b-story-24",
      difficulty: "advanced",
      prompt: "Write what you think happened to Juma while he was missing, using clues from the story.",
      answer: text([
        "he wandered looking for food and got lost",
        "he ate grass and could not find his way home",
        "he wandered away and got tired",
      ]),
      finalAnswer:
        "Juma probably wandered off to find food, got lost or tired, and could not find his way back until he came home.",
      steps: [
        ["Use the clues: 'tired and hungry', 'came running home'.", "He had been away and hungry — he wandered for food.", "B1"],
        ["Write a sensible guess based on the clues.", "Any reasonable explanation using the clues.", "A1"],
      ],
      notes: ["Accept any sensible guess that uses the story clues."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sub-strand 3: Words That Mean the Same or Different                */
/* ------------------------------------------------------------------ */

const sameAndDifferentWords = makeConcept({
  slug: "same-and-different-words",
  title: "Words that mean the same or different",
  summary:
    "Find synonyms — words with the same meaning — and opposites, and choose the right word for the meaning.",
  lesson: {
    objectives: [
      "Find synonyms — words that mean the same",
      "Find opposites — words that mean the opposite",
      "Choose the best word to fit a meaning in a sentence",
    ],
    explanation: [
      "Synonyms are different words with the SAME meaning. 'happy' and 'glad' mean the same. 'big' and 'large' mean the same. 'begin' and 'start' mean the same. 'fast' and 'quick' mean the same. Using synonyms makes your writing more interesting.",
      "Opposites are words with DIFFERENT, opposite meanings. 'happy' and 'sad', 'big' and 'small', 'begin' and 'end', 'fast' and 'slow'. Opposites help you compare and describe precisely.",
      "Sometimes a sentence needs just the right word. 'The ground was ___ after the rain.' Should it be 'wet' or 'dry'? The rain made it wet. Choosing the right word makes your meaning clear.",
      "Do not confuse synonyms with opposites. If two words can swap places in a sentence and the meaning stays the same, they are synonyms. If the meaning flips, they are opposites.",
    ],
    keyFacts: [
      {
        title: "Synonym",
        statement: "A word that means the same as another: happy/glad, big/large.",
      },
      {
        title: "Opposite",
        statement: "A word that means the opposite: happy/sad, big/small.",
      },
      {
        title: "Examples",
        statement: "begin/start, end/finish, fast/quick, sad/unhappy.",
      },
      {
        title: "Word choice",
        statement: "Pick the word that fits the meaning in the sentence.",
      },
    ],
    workedExample: {
      problem: "Which word means the same as 'begin'?",
      diagram: synonymsTable,
      steps: [
        "Look for a word with the same meaning.",
        "'start' means the same as 'begin'.",
      ],
      answer: "start",
    },
    commonMistakes: [
      "Choosing an opposite when asked for a synonym",
      "Thinking words that look similar must mean the same (e.g. 'bat' the animal and 'bat' the stick)",
      "Using a synonym that does not quite fit the sentence",
    ],
    realLifeLink:
      "Synonyms help you avoid repeating the same word, and opposites help you describe exactly how things are different.",
    diagrams: [synonymsTable, img(LANG_IMG.market, "A market full of different and similar goods")],
  },
  principles: [
    {
      kind: "definition",
      title: "Synonym",
      statement: "A synonym is a word that means the same as another word.",
    },
    {
      kind: "definition",
      title: "Opposite",
      statement: "An opposite is a word that means the opposite of another word.",
    },
  ],
  questions: [
    q1(
      "e2b-mean-01",
      "foundation",
      "Which word means the same as 'happy'?",
      mcq(["sad", "glad", "angry", "tired"], 1),
      "glad",
      ["happy and glad mean the same.", "sad is an opposite; angry and tired are different."],
    ),
    q1(
      "e2b-mean-02",
      "foundation",
      "Which word means the same as 'big'?",
      mcq(["small", "tiny", "large", "thin"], 2),
      "large",
      ["big and large mean the same.", "small and tiny are opposites."],
    ),
    q1(
      "e2b-mean-03",
      "foundation",
      "Which word means the same as 'begin'?",
      mcq(["end", "start", "stop", "finish"], 1),
      "start",
      ["begin and start mean the same.", "end, stop and finish are opposites."],
    ),
    q1(
      "e2b-mean-04",
      "foundation",
      "Which word means the same as 'fast'?",
      mcq(["slow", "quick", "lazy", "late"], 1),
      "quick",
      ["fast and quick mean the same.", "slow is the opposite."],
    ),
    q1(
      "e2b-mean-05",
      "foundation",
      "Which word is an OPPOSITE of 'happy'?",
      mcq(["glad", "joyful", "sad", "pleased"], 2),
      "sad",
      ["happy and sad are opposites.", "glad, joyful and pleased mean happy."],
    ),
    q1(
      "e2b-mean-06",
      "foundation",
      "Which word is an OPPOSITE of 'begin'?",
      mcq(["start", "commence", "end", "open"], 2),
      "end",
      ["begin and end are opposites.", "start, commence and open mean begin."],
    ),
    q1(
      "e2b-mean-07",
      "standard",
      "Which pair are SYNONYMS?",
      mcq(
        ["hot and cold", "big and large", "day and night", "up and down"],
        1,
      ),
      "big and large",
      ["big and large mean the same.", "The others are opposites."],
      synonymsTable,
    ),
    q1(
      "e2b-mean-08",
      "standard",
      "Which pair are OPPOSITES?",
      mcq(
        ["happy and glad", "fast and quick", "big and large", "begin and end"],
        3,
      ),
      "begin and end",
      ["begin and end mean opposite things.", "The other pairs are synonyms."],
      synonymsTable,
    ),
    q1(
      "e2b-mean-09",
      "standard",
      "Choose the right word: 'The ground was ___ after the rain.'",
      mcq(["wet", "dry", "hot", "loud"], 0),
      "wet",
      ["Rain makes the ground wet.", "dry would be the opposite after rain."],
    ),
    q1(
      "e2b-mean-10",
      "standard",
      "Choose the right word: 'Please ___ the door.' (close it)",
      mcq(["open", "shut", "read", "eat"], 1),
      "shut",
      ["shut means close — it fits the meaning.", "open is the opposite."],
    ),
    q1(
      "e2b-mean-11",
      "foundation",
      "Which word means the same as 'sad'?",
      mcq(["happy", "unhappy", "angry", "tired"], 1),
      "unhappy",
      ["sad and unhappy mean the same.", "happy is the opposite."],
    ),
    q1(
      "e2b-mean-12",
      "standard",
      "Which word means the same as 'end'?",
      mcq(["finish", "begin", "start", "open"], 0),
      "finish",
      ["end and finish mean the same.", "begin and start mean the opposite."],
    ),
    q1(
      "e2b-mean-13",
      "advanced",
      "Which sentence uses a SYNONYM correctly? 'Wanjiru was ___ when she got the gift.'",
      mcq(
        ["glad", "sad", "angry", "sleepy"],
        0,
      ),
      "glad",
      ["glad means happy — getting a gift makes her happy.", "sad, angry and sleepy do not fit."],
    ),
    q1(
      "e2b-mean-14",
      "advanced",
      "Which pair do NOT mean the same?",
      mcq(
        ["big and large", "fast and quick", "begin and start", "happy and sad"],
        3,
      ),
      "happy and sad",
      ["happy and sad are opposites, not synonyms.", "The other pairs mean the same."],
      synonymsTable,
    ),
    q1(
      "e2b-mean-15",
      "standard",
      "Which word is the OPPOSITE of 'fast'?",
      mcq(["quick", "rapid", "slow", "speedy"], 2),
      "slow",
      ["fast and slow are opposites.", "quick, rapid and speedy mean fast."],
    ),
    bq({
      key: "e2b-mean-16",
      difficulty: "foundation",
      prompt: "Write a word that means the same as 'large'.",
      answer: text(["big", "great", "huge"]),
      finalAnswer: "big (or great, huge)",
      steps: [
        ["Think of another word with the same meaning.", "large = big = great = huge.", "B1"],
        ["Write one correct synonym.", "Any of big, great, huge.", "A1"],
      ],
      notes: ["Accept any correct synonym."],
    }),
    bq({
      key: "e2b-mean-17",
      difficulty: "standard",
      prompt: "Write the opposite of 'begin' and a sentence using it.",
      answer: text(["end the film will end", "end it will end soon"]),
      finalAnswer: "Opposite: end. e.g. 'The film will end soon.'",
      steps: [
        ["Find the word with the opposite meaning.", "begin → end.", "B1"],
        ["Use it in a sensible sentence.", "e.g. The film will end soon.", "A1"],
      ],
      notes: ["Accept any sentence correctly using 'end'."],
    }),
    bq({
      key: "e2b-mean-18",
      difficulty: "standard",
      prompt: "Give two synonyms for 'happy'.",
      answer: text(["glad joyful", "glad pleased", "joyful glad", "cheerful glad", "pleased happy synonym glad"]),
      finalAnswer: "e.g. glad and joyful",
      steps: [
        ["Think of words meaning the same as happy.", "glad, joyful, pleased, cheerful.", "B1"],
        ["Write any two correct synonyms.", "Both must mean happy.", "A1"],
      ],
      notes: ["Accept any two words meaning happy."],
    }),
    bq({
      key: "e2b-mean-19",
      difficulty: "advanced",
      prompt:
        "Explain the difference between a synonym and an opposite, with one example of each.",
      answer: text(["synonym same meaning opposite different meaning", "same means same opposite means opposite"]),
      finalAnswer:
        "A synonym means the same (happy/glad); an opposite means the opposite (happy/sad).",
      steps: [
        ["Define each term.", "synonym = same meaning; opposite = opposite meaning.", "B1"],
        ["Give one correct example for each.", "e.g. happy/glad and happy/sad.", "A1"],
      ],
      notes: ["Examples may vary; definitions must be correct."],
    }),
    q1(
      "e2b-mean-20",
      "foundation",
      "Which word means the same as 'small'?",
      mcq(["big", "tiny", "huge", "large"], 1),
      "tiny",
      ["small and tiny mean the same.", "big, huge and large are opposites."],
    ),
    q1(
      "e2b-mean-21",
      "standard",
      "Choose the best word: 'The runner was very ___ — he finished first.'",
      mcq(["slow", "fast", "late", "tired"], 1),
      "fast",
      ["Finishing first means he ran fast.", "slow, late and tired do not fit."],
    ),
    q1(
      "e2b-mean-22",
      "advanced",
      "Which word is a synonym for 'begin' AND fits this sentence? 'The bell will ___ ringing at eight.'",
      mcq(["end", "start", "stop", "finish"], 1),
      "start",
      ["start means begin and fits 'will start ringing'.", "end, stop and finish do not fit."],
    ),
    q1(
      "e2b-mean-23",
      "foundation",
      "Which pair are synonyms?",
      mcq(
        ["hot and cold", "up and down", "begin and start", "day and night"],
        2,
      ),
      "begin and start",
      ["begin and start mean the same.", "The others are opposites."],
      synonymsTable,
    ),
    bq({
      key: "e2b-mean-24",
      difficulty: "advanced",
      prompt: "Why is it useful to know synonyms when you write?",
      answer: text([
        "so you do not repeat the same word",
        "to make writing more interesting",
        "synonyms give more word choices",
      ]),
      finalAnswer:
        "Synonyms give you more word choices so your writing is more interesting and you do not repeat the same word.",
      steps: [
        ["Think about what happens if you only use one word.", "Writing becomes boring and repetitive.", "B1"],
        ["Explain how synonyms help.", "They give choices and make writing interesting.", "A1"],
      ],
      notes: ["Accept any answer about variety and better word choice."],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand seed                                                        */
/* ------------------------------------------------------------------ */

/** KICD Grade 2 English expansion B: sentences, comprehension and word meanings. */
export const english2ExpandB: StrandSeed = {
  slug: "sentences-reading-and-word-meaning",
  title: "Sentences, Reading and Word Meaning",
  subStrands: [
    {
      slug: "building-sentences",
      title: "Building Sentences",
      description:
        "Use naming and action words, put words in order, join ideas and tell telling sentences from questions.",
      concepts: [namingAndActionWords, sentenceBuilding],
    },
    {
      slug: "reading-for-understanding",
      title: "Reading for Understanding",
      description:
        "Read letters, notices and stories; answer who, what, why and how questions and notice feelings.",
      concepts: [lettersAndNotices, understandingStories],
    },
    {
      slug: "same-and-different-words",
      title: "Words That Mean the Same or Different",
      description:
        "Find synonyms and opposites and choose the right word for the meaning.",
      concepts: [sameAndDifferentWords],
    },
  ],
};
