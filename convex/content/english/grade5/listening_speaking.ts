import type { StrandSeed, QuestionSeed } from "../../types.ts";
import type { Diagram } from "../../../schema/diagram.ts";
import {
  flow,
  makeConcept,
  mcq,
  passage,
  s,
  sentenceSim,
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 5 English, strand: Listening and Speaking.
 * Sub-strands: pronunciation; conversations. */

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

const blendTable = (missing: boolean) =>
  table(
    ["Blend or digraph", "Sound", "Example words"],
    [
      ["bl", "b + l said together", "blanket, black, blue"],
      ["br", "b + r said together", "bread, brown, bridge"],
      ["st", "s + t said together", "star, stone, stick"],
      [
        "str",
        "s + t + r said together",
        missing ? "?" : "street, string, strong",
      ],
      ["sh", "one new sound", "ship, shoe, shop"],
      ["ch", "one new sound", "chair, chin, church"],
    ],
    "Blends and digraphs",
  );

const rhymeTable = table(
  ["Word family", "Rhyming words"],
  [
    ["-at", "cat, hat, mat, flat"],
    ["-ake", "cake, lake, snake, make"],
    ["-ight", "light, night, bright, flight"],
    ["-ow", "slow, grow, show, know"],
  ],
  "Words that rhyme",
);

const phoneFlow = (missing: boolean) =>
  flow(
    "Making a telephone call",
    [
      [
        "Greet the person",
        "Say 'Hello' or 'Good morning'. Speak clearly and not too fast.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Say who you are and why you call",
            "For example: 'This is Wafula. I am calling about football practice.'",
            "human",
          ],
      [
        "Listen and take the message",
        "Wait for the other person to finish. Write down names, times and places.",
        "hand",
      ],
      [
        "Thank the person and say goodbye",
        "Say 'Thank you. Goodbye.' and end the call politely.",
        "check",
      ],
    ],
    { caption: "Follow these steps for every telephone call." },
  );

const phoneDialogue = passage(
  "dialogue",
  [
    "Wafula: Hello, this is Wafula speaking. May I speak to Mr Omondi, please?",
    "Mrs Omondi: I am sorry, he is not at home. May I take a message?",
    "Wafula: Yes, please. Tell him football practice is at four o'clock tomorrow.",
    "Mrs Omondi: I will tell him. Thank you for calling.",
    "Wafula: Thank you. Goodbye.",
  ],
  { title: "A telephone call" },
);

const directionTable = (missing: boolean) =>
  table(
    ["Word or phrase", "Meaning"],
    [
      ["straight on", "keep going in the same direction"],
      ["turn left / turn right", "change direction to the left or right"],
      ["opposite", "on the other side, facing it"],
      ["next to", missing ? "?" : "beside, close to"],
      ["behind", "at the back of"],
      ["junction", "a place where roads meet"],
    ],
    "Words for giving directions",
  );

/* ------------------------------------------------------------------ */
/* 1. Consonant sounds and blends                                     */
/* ------------------------------------------------------------------ */

const blends = makeConcept({
  slug: "e5-consonant-blends",
  title: "Consonant sounds and blends",
  summary:
    "Hear and say consonant blends such as bl, br, st and str, and digraphs such as sh and ch.",
  lesson: {
    objectives: [
      "Say consonant blends clearly at the start of words",
      "Tell digraphs such as sh and ch from blends",
      "Listen carefully to tell similar-sounding words apart",
    ],
    explanation: [
      "Letters such as b, l, s and t are consonants. Sometimes two or three consonants come together at the start of a word and we say them one after the other without a break. This is called a consonant blend. In the word 'blue' we hear both b and l. In 'street' we hear s, t and r.",
      "A digraph is different. Two letters work together to make one new sound. In 'ship' the letters s and h make the sound 'sh'. In 'chair' the letters c and h make the sound 'ch'. In 'thin' the letters t and h make the sound 'th'. We cannot hear the separate letters.",
      "Good listeners notice the first sound of a word. 'Ship' and 'chip' sound almost the same, but the first sound is different. 'Bread' and 'bed' are not the same either. When you speak, say each sound clearly so that your listener does not mix up the words.",
      "To practise, say each word slowly, then faster. Clap once for each sound. Try pairs of words such as 'black' and 'back', and 'street' and 'treat'. Practise with a friend and ask whether you sounded clear.",
    ],
    keyFacts: [
      {
        title: "Blend",
        statement:
          "Two or three consonants said together, and each sound can be heard: blue, street.",
      },
      {
        title: "Digraph",
        statement:
          "Two letters that make one sound: sh in ship, ch in chair, th in thin.",
      },
      {
        title: "Three-letter blends",
        statement:
          "str, spr and scr start words such as street, spring and scream.",
      },
      {
        title: "Listening tip",
        statement: "Listen for the first sound to tell similar words apart.",
      },
    ],
    workedExample: {
      problem:
        "How many consonant sounds can you hear at the start of the word 'string'?",
      diagram: blendTable(false),
      steps: [
        "Say the word slowly: s - t - r - ing.",
        "The first three sounds are all consonants: s, t and r.",
        "They are said together, so 'str' is a three-letter blend.",
      ],
      answer: "Three consonant sounds: str.",
    },
    commonMistakes: [
      "Leaving out one sound of a blend, for example saying 'treet' for 'street'",
      "Saying 'sh' and 'ch' as the same sound, so 'ship' sounds like 'chip'",
      "Saying a digraph as two separate sounds: 's - h' instead of 'sh'",
    ],
    realLifeLink:
      "When you ask a shopkeeper for 'bread' and not 'bed', or tell a friend to meet you at the 'street' and not the 'treat', clear blends help people understand you.",
    diagrams: [
      blendTable(false),
      sentenceSim(
        ["Brian", "bought", "a", "blue", "shirt", "at", "the", "shop."],
        { hint: "Say each word aloud as you place it." },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Consonant blend",
      statement:
        "A consonant blend is two or three consonants that are said together, with each sound heard.",
    },
    {
      kind: "definition",
      title: "Digraph",
      statement: "A digraph is two letters that make one sound.",
    },
  ],
  questions: [
    mc(
      "eng5-blend-1",
      "foundation",
      "Which word begins with the blend 'br'?",
      ["sleep", "brick", "tree", "drum"],
      1,
      "'Brick' starts with b and r said together.",
    ),
    mc(
      "eng5-blend-2",
      "foundation",
      "Which word begins with the 'sh' sound?",
      ["chair", "cup", "thin", "shoe"],
      3,
      "The letters s and h in 'shoe' make one sound.",
    ),
    mc(
      "eng5-blend-3",
      "standard",
      "How many consonant sounds start the word 'street'?",
      ["One", "Two", "Three", "Four"],
      2,
      "We hear s, t and r together, so 'str' is a three-letter blend.",
    ),
    mc(
      "eng5-blend-4",
      "standard",
      "Use the table. Which word belongs in the missing box for the blend 'str'?",
      ["sing", "ring", "thing", "string"],
      3,
      "'String' starts with s, t and r said together.",
      blendTable(true),
    ),
    mc(
      "eng5-blend-5",
      "standard",
      "Which highlighted word begins with a consonant blend?",
      ["bought", "blue", "shirt", "market"],
      1,
      "'Blue' begins with b and l said together. 'Shirt' begins with the digraph sh.",
      passage(
        "prose",
        ["Brian [bought] a [blue] [shirt] at the [market] on Saturday."],
        { title: "At the market" },
      ),
    ),
    mc(
      "eng5-blend-6",
      "advanced",
      "Which list has only words that begin with a three-letter blend?",
      [
        "stand, spoon, stone",
        "black, bread, brown",
        "street, spring, string",
        "ship, chin, thin",
      ],
      2,
      "Street (str), spring (spr) and string (str) all start with three consonants. The others start with two letters or digraphs.",
      blendTable(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Tongue twisters and rhymes                                      */
/* ------------------------------------------------------------------ */

const twisters = makeConcept({
  slug: "e5-tongue-twisters",
  title: "Tongue twisters and rhymes",
  summary:
    "Practise clear speech with tongue twisters and find words that rhyme.",
  lesson: {
    objectives: [
      "Say tongue twisters slowly and then faster without mistakes",
      "Find words that rhyme",
      "Enjoy rhymes and recite them with a good beat",
    ],
    explanation: [
      "A tongue twister is a short sentence that is hard to say quickly because many words begin with the same or similar sounds. 'Peter picked purple pawpaws' is a tongue twister. Saying them helps your mouth and tongue move clearly.",
      "To say a tongue twister well, start slowly. Say each word clearly. When you can say it correctly three times, say it a little faster. If you make a mistake, stop and start again. Speed is not the goal; clear sounds are.",
      "Words rhyme when their endings sound the same: cat and hat, lake and cake, night and light. The spelling may be different, for example 'blue' and 'shoe'. Rhymes make songs and poems pleasant to hear and easy to remember.",
      "Rhymes and tongue twisters are a fun way to practise listening, too. Listen to a friend say a rhyme and clap when you hear two words with the same ending sound.",
    ],
    keyFacts: [
      {
        title: "Tongue twister",
        statement:
          "A sentence full of similar sounds that is hard to say fast.",
      },
      {
        title: "Rhyme",
        statement:
          "Words rhyme when their endings sound the same: cat, hat, mat.",
      },
      {
        title: "Practice",
        statement: "Start slowly, speak clearly, then speed up.",
      },
      {
        title: "Spelling",
        statement:
          "Words can rhyme even when they are spelt differently: blue and shoe.",
      },
    ],
    workedExample: {
      problem: "Which word rhymes with 'log' in the rhyme below?",
      diagram: passage(
        "poem",
        [
          "Little frog on a log,",
          "Sat and sang in the fog.",
          "Under the tree by the sea,",
          "He sang to you and me.",
        ],
        { title: "Little frog" },
      ),
      steps: [
        "Say 'log' aloud and listen to its ending: -og.",
        "Look for another word with the same ending sound: 'fog'.",
      ],
      answer: "fog",
    },
    commonMistakes: [
      "Saying a tongue twister too fast and making the words unclear",
      "Thinking that rhyming words must be spelt the same way",
      "Rhyming only the first sound instead of the ending sound: 'cat' and 'cup' do not rhyme",
    ],
    realLifeLink:
      "Children across Kenya enjoy clapping games, songs and rhymes at break time. They are a happy way to practise clear speech.",
    diagrams: [
      rhymeTable,
      passage(
        "poem",
        [
          "Peter picked purple pawpaws,",
          "Purple pawpaws Peter picked.",
          "Can you say it three times fast",
          "Without a slip or a trick?",
        ],
        { title: "A tongue twister" },
      ),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Rhyme",
      statement: "Words rhyme when their endings sound the same.",
    },
    {
      kind: "principle",
      title: "Clear speech",
      statement: "Speak slowly and clearly first; speed comes with practice.",
    },
  ],
  questions: [
    mc(
      "eng5-twist-1",
      "foundation",
      "Which pair of words rhymes?",
      ["cake - cup", "cake - lake", "hat - hot", "lake - lap"],
      1,
      "Cake and lake both end in -ake.",
    ),
    mc(
      "eng5-twist-2",
      "foundation",
      "What is a tongue twister?",
      [
        "A long story",
        "A song with no words",
        "A sentence that is hard to say fast",
        "A kind of poem with no beat",
      ],
      2,
      "Tongue twisters use similar sounds, which makes them hard to say quickly.",
    ),
    mc(
      "eng5-twist-3",
      "standard",
      "Which word at the end of a line rhymes with 'log'?",
      ["sea", "fog", "me", "tree"],
      1,
      "'Fog' ends the second line and has the same -og ending as log.",
      passage(
        "poem",
        [
          "Little frog on a log,",
          "Sat and sang in the fog.",
          "Under the tree by the sea,",
          "He sang to you and me.",
        ],
        { title: "Little frog" },
      ),
    ),
    tx(
      "eng5-twist-4",
      "standard",
      "Write one word that rhymes with 'hat'.",
      [
        "cat",
        "bat",
        "mat",
        "rat",
        "sat",
        "fat",
        "flat",
        "that",
        "chat",
        "pat",
        "vat",
      ],
      "cat",
      "Any word ending in -at rhymes with hat.",
    ),
    mc(
      "eng5-twist-5",
      "standard",
      "What is the best way to practise a tongue twister?",
      [
        "Say it as fast as you can at once",
        "Whisper it",
        "Say it slowly and clearly, then faster",
        "Say only the first word",
      ],
      2,
      "Clear sounds come first; speed comes later.",
    ),
    mc(
      "eng5-twist-6",
      "advanced",
      "Which line is a tongue twister?",
      [
        "Mama cooked rice today.",
        "We went to Kisumu.",
        "Peter picked purple pawpaws.",
        "The sun is hot today.",
      ],
      2,
      "Peter picked purple pawpaws repeats the 'p' sound many times, so it is hard to say fast.",
      rhymeTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Telephone conversations                                         */
/* ------------------------------------------------------------------ */

const telephone = makeConcept({
  slug: "e5-telephone",
  title: "Telephone conversations",
  summary:
    "Make and answer a telephone call politely, and take a clear message.",
  lesson: {
    objectives: [
      "Start and end a telephone call politely",
      "Say who you are and why you are calling",
      "Take and pass on a short message",
    ],
    explanation: [
      "On the telephone we cannot see the other person, so our words and voice must be clear. Speak at a steady pace, not too loud and not too soft. Do not eat or play while you talk.",
      "A good call has four parts. First, greet the person: 'Hello' or 'Good afternoon'. Second, say who you are and why you are calling: 'This is Wafula speaking. May I speak to Mr Omondi, please?' Third, listen and take down the message. Fourth, thank the person and say goodbye.",
      "Use polite words such as please, thank you and sorry. If the person you want is not there, ask: 'May I leave a message?' If someone asks you to take a message, write down the name, the time and what must be done. Repeat the message so that you are sure it is right.",
      "If you get a wrong number, say politely, 'Sorry, I have the wrong number,' and end the call. Never be rude or laugh at the person.",
    ],
    keyFacts: [
      {
        title: "Begin",
        statement: "Greet the person and say who is speaking.",
      },
      {
        title: "Be polite",
        statement:
          "Use please and thank you, and wait for the other person to finish.",
      },
      {
        title: "Messages",
        statement: "Write down the name, time and place, then repeat them.",
      },
      { title: "End", statement: "Thank the person and say goodbye." },
    ],
    workedExample: {
      problem: "Wafula is calling Mr Omondi. What should Wafula say first?",
      diagram: phoneFlow(false),
      steps: [
        "Start with a greeting.",
        "Say who is speaking.",
        "Then ask politely for the person: 'May I speak to Mr Omondi, please?'",
      ],
      answer:
        "Hello, this is Wafula speaking. May I speak to Mr Omondi, please?",
    },
    commonMistakes: [
      "Starting with 'Who are you?' instead of a greeting",
      "Forgetting to say your own name",
      "Not writing down the message, so the details are lost",
    ],
    realLifeLink:
      "At home you may answer your parents' phone. A polite, clear answer and an accurate message are a real help to your family.",
    diagrams: [phoneFlow(false), phoneDialogue],
  },
  principles: [
    {
      kind: "convention",
      title: "Telephone manners",
      statement:
        "Greet, say who you are, listen, take the message and say thank you.",
    },
  ],
  questions: [
    mc(
      "eng5-phone-1",
      "foundation",
      "Which is the best way to start a call?",
      [
        "What do you want?",
        "Hello, this is Achieng speaking.",
        "Who is that?",
        "Wait.",
      ],
      1,
      "A greeting and your name are a polite start.",
    ),
    mc(
      "eng5-phone-2",
      "foundation",
      "How should you end a call?",
      [
        "Say nothing and hang up",
        "Shout goodbye",
        "Say thank you and goodbye",
        "Ask many more questions",
      ],
      2,
      "We end politely with thanks and goodbye.",
    ),
    mc(
      "eng5-phone-3",
      "standard",
      "Read the call. What time is football practice?",
      [
        "Three o'clock today",
        "Four o'clock tomorrow",
        "Four o'clock today",
        "Five o'clock tomorrow",
      ],
      1,
      "Wafula says practice is at four o'clock tomorrow.",
      phoneDialogue,
    ),
    mc(
      "eng5-phone-4",
      "standard",
      "The flow chart shows the steps of a call. What is the missing step?",
      [
        "Hang up at once",
        "Say who you are and why you call",
        "Ask for money",
        "Laugh and wait",
      ],
      1,
      "After greeting, the caller says who is speaking and why.",
      phoneFlow(true),
    ),
    tx(
      "eng5-phone-5",
      "standard",
      "Complete the polite request: May I speak to Mr Omondi, ___?",
      ["please", "Please"],
      "please",
      "'Please' makes the request polite.",
    ),
    mc(
      "eng5-phone-6",
      "advanced",
      "You call a number and a stranger answers. It is a wrong number. What is the best thing to say?",
      [
        "Why did you answer?",
        "Sorry, I have the wrong number. Goodbye.",
        "Say nothing and drop the phone",
        "Who gave you this phone?",
      ],
      1,
      "Be polite even when a call is a mistake: apologise and end the call.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Giving and following directions                                 */
/* ------------------------------------------------------------------ */

const directions = makeConcept({
  slug: "e5-directions",
  title: "Giving and following directions",
  summary:
    "Use words such as left, right, straight on and opposite to tell others the way and to follow directions.",
  lesson: {
    objectives: [
      "Use direction words such as left, right, straight on and opposite",
      "Give directions in the correct order",
      "Listen to directions and find the place",
    ],
    explanation: [
      "Directions tell a person how to get from one place to another. Good directions are clear, short and in the right order. We use words such as 'straight on', 'turn left', 'turn right', 'next to', 'opposite' and 'behind'.",
      "Start from a place the listener knows, such as the school gate. Give one step at a time: 'Walk straight along Moi Road. Turn left at the petrol station. The library is opposite the post office.' Use order words such as first, then, next and finally.",
      "When you listen to directions, give your full attention. Repeat the steps to check them: 'So I go straight, then turn left?' If you do not understand, ask politely, 'Could you say that again, please?'",
      "Use landmarks, which are easy-to-see places such as a church, a bank or a big tree. Landmarks help a stranger to know that they are on the right road.",
    ],
    keyFacts: [
      {
        title: "Direction words",
        statement:
          "Straight on, turn left, turn right, opposite, next to, behind, junction.",
      },
      {
        title: "Order",
        statement:
          "Give one step at a time using first, then, next and finally.",
      },
      {
        title: "Landmarks",
        statement:
          "Easy-to-see places such as a church or a bank make directions clear.",
      },
      {
        title: "Listening",
        statement: "Repeat the directions to check that you understood.",
      },
    ],
    workedExample: {
      problem:
        "Directions: Walk straight along Moi Road. Turn left at the petrol station. The library is opposite the post office. What do you do after you walk straight?",
      diagram: directionTable(false),
      steps: [
        "Find the order of the steps: straight, then turn left, then find the library.",
        "After walking straight along Moi Road, the next step is to turn left at the petrol station.",
      ],
      answer: "Turn left at the petrol station.",
    },
    commonMistakes: [
      "Mixing up left and right",
      "Giving the steps in the wrong order",
      "Leaving out landmarks, so the listener does not know where to turn",
    ],
    realLifeLink:
      "Visitors to your school, a lost child at a market or a driver looking for a shop all need clear directions to find their way.",
    diagrams: [
      directionTable(false),
      passage(
        "dialogue",
        [
          "Visitor: Excuse me, how do I get to the library, please?",
          "Achieng: Walk straight along Moi Road. Turn left at the petrol station.",
          "Visitor: Turn left at the petrol station. Then what?",
          "Achieng: The library is opposite the post office, next to the bank.",
          "Visitor: Thank you very much.",
        ],
        { title: "Asking the way" },
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Clear directions",
      statement:
        "Give directions one step at a time, in order, using landmarks.",
    },
  ],
  questions: [
    mc(
      "eng5-dir-1",
      "foundation",
      "Which direction is the opposite of left?",
      ["Back", "Right", "Behind", "Up"],
      1,
      "Right is the opposite direction to left.",
    ),
    mc(
      "eng5-dir-2",
      "foundation",
      "Which word means 'on the other side, facing it'?",
      ["Behind", "Next to", "Opposite", "Under"],
      2,
      "Opposite means across from something.",
    ),
    mc(
      "eng5-dir-3",
      "standard",
      "Read the conversation. Where is the library?",
      [
        "Behind the bank",
        "Opposite the post office, next to the bank",
        "Next to the petrol station",
        "Opposite the church",
      ],
      1,
      "Achieng says it is opposite the post office and next to the bank.",
      passage(
        "dialogue",
        [
          "Visitor: Excuse me, how do I get to the library, please?",
          "Achieng: Walk straight along Moi Road. Turn left at the petrol station.",
          "Visitor: Turn left at the petrol station. Then what?",
          "Achieng: The library is opposite the post office, next to the bank.",
        ],
        { title: "Asking the way" },
      ),
    ),
    mc(
      "eng5-dir-4",
      "standard",
      "Use the table. What does 'next to' mean?",
      ["Far away", "Beside, close to", "At the back of", "Across from"],
      1,
      "'Next to' means beside or close to something.",
      directionTable(true),
    ),
    mc(
      "eng5-dir-5",
      "standard",
      "Put the tiles in order. Which sentence do they make?",
      [
        "Left turn at the petrol station.",
        "Turn left at the petrol station.",
        "Turn the petrol left at station.",
        "At turn left the petrol station.",
      ],
      1,
      "The correct sentence starts with the verb 'Turn'.",
      sentenceSim(["Turn", "left", "at", "the", "petrol", "station."], {
        interactive: false,
        hideResult: true,
      }),
    ),
    mc(
      "eng5-dir-6",
      "advanced",
      "Listen: 'Walk straight for two blocks. Turn right. Take the second left. The clinic is on your right.' What do you do after turning right?",
      [
        "Walk straight for two blocks",
        "Take the second left",
        "Enter the clinic at once",
        "Turn right again",
      ],
      1,
      "The steps are in order: straight, turn right, then take the second left, and then the clinic is on your right.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const listeningSpeaking5: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "pronunciation",
      title: "Pronunciation",
      description: "Consonant sounds and blends, tongue twisters and rhymes.",
      concepts: [blends, twisters],
    },
    {
      slug: "conversations",
      title: "Conversations",
      description:
        "Telephone conversations, and giving and following directions.",
      concepts: [telephone, directions],
    },
  ],
};
