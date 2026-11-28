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

/* KICD Grade 7 English, strand: Listening and Speaking.
 * Sub-strands: polite language and conversation; pronunciation and oral narratives. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const politeDialogue = passage(
  "dialogue",
  [
    "Achieng: Good morning, Mr Kamau. May I come in, please?",
    "Mr Kamau: Good morning, Achieng. Yes, come in.",
    "Achieng: I am sorry I am late, sir. The matatu had a puncture.",
    "Mr Kamau: Thank you for telling me. Please take your seat.",
    "Achieng: Excuse me, sir. Could you please repeat the question?",
    "Mr Kamau: Of course. Thank you for asking.",
  ],
  { title: "Arriving late for class" },
);

const politeTable = (missing: boolean) =>
  table(
    ["Situation", "Polite expression"],
    [
      ["Greeting a teacher in the morning", "Good morning, madam."],
      ["Asking for something", "May I borrow your ruler, please?"],
      ["Saying you are sorry", "I am sorry for being late."],
      ["Getting someone's attention", "Excuse me, could you help me?"],
      ["Receiving help", missing ? "?" : "Thank you very much."],
    ],
    "Using polite language",
  );

const requestTable = table(
  ["Rude", "Polite"],
  [
    ["Give me your pen.", "Could you lend me your pen, please?"],
    ["Move!", "Excuse me, may I pass?"],
    ["Shut up!", "Please keep quiet so that we can listen."],
    ["Open the window.", "Would you mind opening the window, please?"],
  ],
  "Making requests politely",
);

const phoneDialogue = passage(
  "dialogue",
  [
    "Wanjiku: Hello, this is Wanjiku speaking.",
    "Mutua: Hello, Wanjiku. This is Mutua from school. May I speak to your mother, please?",
    "Wanjiku: I am sorry, she has stepped out. May I take a message?",
    "Mutua: Yes, please. Tell her the parents' meeting is on Friday at 9 a.m.",
    "Wanjiku: Friday at 9 a.m. I will tell her. May I have your name again?",
    "Mutua: It is Mutua. Thank you for your help.",
    "Wanjiku: You are welcome. Goodbye.",
  ],
  { title: "A telephone call" },
);

const phoneFlow = (missing: boolean) =>
  flow(
    "Answering a telephone call politely",
    [
      [
        "Greet and identify yourself",
        'Say "Hello, this is Wanjiku speaking." so the caller knows who answered.',
        "human",
      ],
      [
        "Listen to the caller",
        "Let the caller say who they are and why they called. Do not interrupt.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Respond or take a message",
            "Say if the person is available. If not, offer to take a message and write it down.",
            "hand",
          ],
      [
        "Repeat the main details",
        "Read back the time, place or number to be sure you heard correctly.",
        "check",
      ],
      [
        "Thank the caller and end politely",
        'Say "Thank you for calling. Goodbye." and wait for the caller to finish.',
        "timer",
      ],
    ],
    {
      caption:
        "Good telephone manners keep the conversation clear and respectful.",
    },
  );

const turnTakingTable = table(
  ["Good listener", "Poor listener"],
  [
    [
      "Waits until the speaker has finished",
      "Interrupts in the middle of a sentence",
    ],
    ["Looks at the speaker", "Looks away or plays with a phone"],
    ['Nods or says "I see"', "Shows no interest"],
    ["Asks a question to understand more", "Changes the subject suddenly"],
  ],
  "Turn-taking in a conversation",
);

const soundsTable = (missing: boolean) =>
  table(
    ["Word pair", "Sound that is different", "Meaning"],
    [
      ["ship / sheep", "short i / long ee", "a boat / an animal"],
      ["bit / beat", "short i / long ee", "a small piece / to hit"],
      ["think / sink", "th / s", "use your mind / go down in water"],
      ["rice / lice", "r / l", "a food / small insects"],
      ["pat / bat", "p / b", missing ? "?" : "to tap / used in cricket"],
    ],
    "Sounds that change meaning",
  );

const stressTable = (missing: boolean) =>
  table(
    ["Word", "Syllables", "Stressed syllable"],
    [
      ["teacher", "tea-cher", "TEA"],
      ["Kenya", "Ken-ya", "KEN"],
      ["banana", "ba-na-na", missing ? "?" : "NA (the middle)"],
      ["computer", "com-pu-ter", "PU"],
      ["education", "ed-u-ca-tion", "CA"],
    ],
    "Word stress",
  );

const stressShiftTable = table(
  ["Word", "As a noun", "As a verb"],
  [
    ["present", "PRES-ent (a gift)", "pre-SENT (to give)"],
    ["record", "REC-ord (a written account)", "re-CORD (to put on tape)"],
    ["desert", "DES-ert (dry land)", "de-SERT (to leave)"],
  ],
  "Stress can change the word class",
);

const storyDialogue = passage(
  "prose",
  [
    "Paukwa! Pakawa!",
    "Long ago, in a village near Lake Victoria, there lived a hare called Sungura. He was clever but very proud. One dry season, the river shrank and all the animals agreed to dig a well together.",
    'Sungura refused to dig. "I am too clever to work," he said. At night he crept to the well and drank the water that the others had dug for.',
    "The elephant set a trap of sticky sap. Sungura's paws stuck fast and he could not run. In the morning the animals found him. He was ashamed and promised to dig with them.",
    "From that day, Sungura worked as hard as anyone. And the elders still say: he who does not work should not expect to share.",
  ],
  { title: "Sungura and the well", source: "An original tale" },
);

const narrativeFlow = (missing: boolean) =>
  flow(
    "Structure of an oral narrative",
    [
      [
        "Opening formula",
        'The storyteller opens with words such as "Paukwa! Pakawa!" to call the listeners.',
        "ear",
      ],
      [
        "Setting and characters",
        "Tell where and when the story happens and who is in it.",
        "house",
      ],
      [
        "Problem or conflict",
        "Something goes wrong. The hare refuses to dig, for example.",
        "warning",
      ],
      missing
        ? ["?"]
        : [
            "Climax",
            "The most exciting part, where the problem is at its peak, such as the trap catching the hare.",
            "lightning",
          ],
      [
        "Resolution and moral lesson",
        "The problem is solved and the listeners learn a lesson. The tale closes with a closing formula.",
        "check",
      ],
    ],
    { caption: "Most oral stories follow this order." },
  );

const narrativeFeaturesTable = table(
  ["Feature", "What the storyteller does"],
  [
    ["Voice", "Raises and lowers the voice to show feelings and characters"],
    ["Gestures", "Uses hands, face and body to act out the events"],
    [
      "Audience participation",
      "Asks listeners to repeat a chorus or answer questions",
    ],
    ["Repetition", "Repeats key phrases or songs so they are easy to remember"],
    ["Formulae", 'Uses fixed openings and endings such as "Paukwa! Pakawa!"'],
  ],
  "Features of oral narratives",
);

/* ------------------------------------------------------------------ */
/* 1. Polite language                                                 */
/* ------------------------------------------------------------------ */

const politeLanguage = makeConcept({
  slug: "e7-polite-language",
  title: "Polite language: greetings, requests and apologies",
  summary:
    "Use courteous words to greet people, make requests, say sorry and show thanks in different situations.",
  lesson: {
    objectives: [
      "Use suitable greetings for different times and people",
      "Make requests politely using please, may I and could you",
      "Apologise and thank people sincerely",
    ],
    explanation: [
      "Polite language shows respect. In Kenya we greet elders, teachers and visitors before we speak about anything else. We say good morning, good afternoon or good evening, and add a title such as Mr, Mrs, madam or sir. A warm greeting makes the listener feel welcome and ready to help.",
      'When we ask for something, we do not give orders. We use words such as please, may I, could you and would you mind. For example, instead of saying "Give me water," Atieno says, "Could you give me some water, please?" The second sentence is longer, but it is kind and shows respect.',
      'We apologise when we make a mistake or cause trouble. A good apology says sorry, gives a short reason if needed, and promises to do better. "I am sorry I am late, madam. The bus broke down. I will leave home earlier tomorrow." The words I am sorry, I apologise and please forgive me are all polite.',
      "We also say thank you when someone helps us, and we reply with you are welcome. Our tone of voice and our face matter too. A smile and a calm voice make polite words sound sincere. Even a polite sentence sounds rude if it is shouted.",
    ],
    keyFacts: [
      {
        title: "Greeting",
        statement:
          "Greet first, use a title, and match the greeting to the time of day.",
      },
      {
        title: "Requests",
        statement: "Begin with please, may I, could you or would you mind.",
      },
      {
        title: "Apology",
        statement: "Say sorry, give a short reason and promise to do better.",
      },
      {
        title: "Thanks",
        statement: "Say thank you and answer with you are welcome.",
      },
    ],
    workedExample: {
      problem:
        'Kiprono bumps into a classmate in the corridor. Which response is most polite: "Watch out!" or "Sorry, I did not see you. Are you hurt?"',
      diagram: requestTable,
      steps: [
        "Decide what the situation needs. Kiprono has made a small mistake, so he should apologise.",
        '"Watch out!" blames the other person and sounds rude.',
        '"Sorry, I did not see you. Are you hurt?" says sorry, gives a reason and shows care.',
      ],
      answer: "Sorry, I did not see you. Are you hurt?",
    },
    commonMistakes: [
      'Giving commands without please, such as "Give me your book"',
      "Forgetting to greet before asking for help",
      "Saying sorry in a rude or joking tone so that it does not sound sincere",
    ],
    realLifeLink:
      "At a shop in the market, at the bus stop, or in the staffroom, the learner who greets, asks politely and says thank you is always remembered kindly.",
    diagrams: [politeDialogue, requestTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Polite requests",
      statement:
        "Use please, may I, could you or would you mind when asking for something.",
    },
  ],
  questions: [
    vq({
      key: "eng7-polite-1",
      difficulty: "foundation",
      prompt: "Which greeting is correct at 8:00 in the morning?",
      answer: mcq(
        [
          "Good night, teacher.",
          "Good morning, teacher.",
          "Good evening, teacher.",
          "Goodbye, teacher.",
        ],
        1,
      ),
      finalAnswer: "Good morning, teacher.",
      steps: [
        s(
          "Match the greeting to the time",
          "8:00 in the morning calls for good morning.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-polite-2",
      difficulty: "foundation",
      prompt:
        'Which word makes a request polite? "Could you open the door, ____?"',
      answer: text(["please", "Please", "please?"]),
      finalAnswer: "please",
      steps: [s("Add the polite word", "Please softens the request.", "B1")],
    }),
    vq({
      key: "eng7-polite-3",
      difficulty: "standard",
      prompt:
        'Read the dialogue. Why does Achieng say "I am sorry I am late, sir"?',
      diagram: politeDialogue,
      answer: mcq(
        [
          "To apologise for arriving late",
          "To ask for a seat",
          "To thank the teacher",
          "To greet the class",
        ],
        0,
      ),
      finalAnswer: "To apologise for arriving late",
      steps: [
        s(
          "Find the reason in the dialogue",
          "She says sorry and gives the reason: the matatu had a puncture.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-polite-4",
      difficulty: "standard",
      prompt:
        'Use the table. What goes in the missing box for "Receiving help"?',
      diagram: politeTable(true),
      answer: mcq(
        [
          "Move out of the way.",
          "Thank you very much.",
          "I do not need it.",
          "Give me more.",
        ],
        1,
      ),
      finalAnswer: "Thank you very much.",
      steps: [
        s(
          "When someone helps us we thank them",
          "Thank you very much is the polite reply.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-polite-5",
      difficulty: "standard",
      prompt: "Choose the correctly ordered polite request.",
      diagram: sentenceSim(
        ["May", "I", "borrow", "your", "dictionary,", "please?"],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "May I borrow your dictionary, please?",
          "I may borrow your dictionary, please?",
          "Please dictionary your May I borrow?",
          "Borrow may I your please dictionary?",
        ],
        0,
      ),
      finalAnswer: "May I borrow your dictionary, please?",
      steps: [
        s(
          "Start with May I and end with please",
          "The question word order is May, I, borrow, your dictionary.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-polite-6",
      difficulty: "advanced",
      prompt:
        "Your friend Njeri breaks the school's football. Which apology is best?",
      answer: mcq(
        [
          "It was old anyway.",
          "It is not my fault.",
          "I am sorry I broke the ball. I will ask my parents to help buy a new one.",
          "Do not tell the teacher.",
        ],
        2,
      ),
      finalAnswer:
        "I am sorry I broke the ball. I will ask my parents to help buy a new one.",
      steps: [
        s("A good apology says sorry", "It accepts the mistake.", "M1"),
        s(
          "It also promises to put things right",
          "Offering to replace the ball shows responsibility.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Conversation skills                                             */
/* ------------------------------------------------------------------ */

const conversationSkills = makeConcept({
  slug: "e7-conversation-skills",
  title: "Conversation skills: turn-taking and telephone etiquette",
  summary:
    "Take turns to speak, listen actively and handle a telephone call politely.",
  lesson: {
    objectives: [
      "Take turns and avoid interrupting in a conversation",
      "Show that you are listening",
      "Answer and end a telephone call correctly",
    ],
    explanation: [
      'A conversation is like a game of passing a ball. One person speaks while the other listens, and then they swap. This is called turn-taking. If two people speak at the same time, neither is understood. A good speaker waits for a pause and then says, "May I add something?"',
      'Active listening means giving the speaker your full attention. You look at the person, nod, and say words such as "I see" or "Really?" You do not interrupt. When the speaker finishes, you can ask a question or give your own idea. Good listeners understand more and make friends easily.',
      "A telephone call has no pictures, so voice and words matter even more. We begin by greeting and saying who is speaking. We listen to the caller, answer clearly and slowly, and take a message if the person is not available. We repeat important details such as a time or number, thank the caller and say goodbye.",
      "Some telephone habits are rude. Shouting, eating while talking, answering a phone in the middle of a lesson and ending a call without saying goodbye are all examples. Remember that in school, phones should be switched off during lessons.",
    ],
    keyFacts: [
      {
        title: "Turn-taking",
        statement: "Speak one at a time. Wait for the speaker to finish.",
      },
      {
        title: "Active listening",
        statement: "Look, nod, do not interrupt and ask questions.",
      },
      {
        title: "Telephone",
        statement:
          "Greet, say who you are, listen, take a message, repeat details and say goodbye.",
      },
    ],
    workedExample: {
      problem:
        "Put these telephone steps in the best order: say goodbye, greet the caller, take the message, listen to the caller.",
      diagram: phoneFlow(false),
      steps: [
        "First greet the caller and say who is speaking.",
        "Next listen to why the caller has phoned.",
        "Then take the message and repeat the details.",
        "Last thank the caller and say goodbye.",
      ],
      answer: "Greet, listen, take the message, say goodbye.",
    },
    commonMistakes: [
      "Interrupting before the speaker has finished",
      "Answering the phone without saying who is speaking",
      "Forgetting to write down and repeat a message",
    ],
    realLifeLink:
      "When a teacher, a relative or a shopkeeper calls your home phone, a polite answer and a clear message make a good impression and save time.",
    diagrams: [phoneFlow(false), turnTakingTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Turn-taking",
      statement:
        "In a conversation one person speaks at a time and others listen without interrupting.",
    },
  ],
  questions: [
    vq({
      key: "eng7-conv-1",
      difficulty: "foundation",
      prompt: "What should you do while another person is speaking?",
      answer: mcq(
        [
          "Interrupt with your own story",
          "Listen and wait for your turn",
          "Walk away",
          "Talk to someone else",
        ],
        1,
      ),
      finalAnswer: "Listen and wait for your turn",
      steps: [
        s(
          "Good conversation needs turn-taking",
          "Listening shows respect.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-conv-2",
      difficulty: "foundation",
      prompt:
        "When you answer a telephone call at home, what should you say first?",
      answer: mcq(
        [
          "Who are you?",
          "Hello, this is Wanjiku speaking.",
          "Why are you calling me?",
          "Nothing, wait for the caller",
        ],
        1,
      ),
      finalAnswer: "Hello, this is Wanjiku speaking.",
      steps: [
        s(
          "Greet and identify yourself",
          "This helps the caller know they have the right person.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-conv-3",
      difficulty: "standard",
      prompt:
        "Read the telephone dialogue. What message must Wanjiku give her mother?",
      diagram: phoneDialogue,
      answer: mcq(
        [
          "The parents' meeting is on Friday at 9 a.m.",
          "The school is closed on Friday",
          "Mutua is coming home",
          "Wanjiku is late for school",
        ],
        0,
      ),
      finalAnswer: "The parents' meeting is on Friday at 9 a.m.",
      steps: [
        s(
          "Find the message",
          "Mutua says the parents' meeting is on Friday at 9 a.m.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-conv-4",
      difficulty: "standard",
      prompt: "In the flow chart, what is the missing step?",
      diagram: phoneFlow(true),
      answer: mcq(
        [
          "Respond or take a message",
          "Hang up at once",
          "Shout at the caller",
          "Switch to another call",
        ],
        0,
      ),
      finalAnswer: "Respond or take a message",
      steps: [
        s(
          "After listening we must respond",
          "If the person is away we take a message.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-conv-5",
      difficulty: "standard",
      prompt: "Which learner shows good turn-taking?",
      diagram: turnTakingTable,
      answer: mcq(
        [
          'Baraka waits for Rita to finish, then says, "May I add something?"',
          "Baraka speaks over Rita to win the argument",
          "Baraka looks away while Rita speaks",
          "Baraka changes the subject suddenly",
        ],
        0,
      ),
      finalAnswer:
        'Baraka waits for Rita to finish, then says, "May I add something?"',
      steps: [
        s(
          "Use the good listener column",
          "Waiting and asking politely are good turn-taking.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-conv-6",
      difficulty: "advanced",
      prompt:
        'Mutua phones Wanjiku\'s home and she says, "She is not here. Bye." and hangs up. Which two telephone manners did Wanjiku forget?',
      diagram: phoneDialogue,
      answer: mcq(
        [
          "Offering to take a message and thanking the caller",
          "Greeting the caller and shouting",
          "Speaking slowly and clearly",
          "Writing a letter",
        ],
        0,
      ),
      finalAnswer: "Offering to take a message and thanking the caller",
      steps: [
        s(
          "Compare with the model call",
          "In the dialogue she offers to take a message.",
          "M1",
        ),
        s(
          "The model call also ends politely",
          "She says you are welcome and goodbye. The rude call has neither.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Sounds and stress                                               */
/* ------------------------------------------------------------------ */

const soundsAndStress = makeConcept({
  slug: "e7-sounds-and-stress",
  title: "Vowel and consonant sounds, word stress",
  summary:
    "Pronounce similar English sounds clearly and put the stress on the correct syllable of a word.",
  lesson: {
    objectives: [
      "Tell apart short and long vowel sounds",
      "Pronounce difficult consonant pairs such as th, r and l",
      "Place stress on the correct syllable",
    ],
    explanation: [
      "English has about twenty vowel sounds, although it uses only five vowel letters. The sounds can be short or long. The short i in ship is quick, but the long ee in sheep is held longer. If we pronounce them the same, the listener may think of a boat instead of an animal. Practising minimal pairs, which are words with only one sound different, helps us hear and say the difference.",
      "Some consonant sounds are tricky for speakers of Kenyan languages. The th in think is made by placing the tongue between the teeth. Many people say sink or fink by mistake. The sounds r and l are also confused, as in rice and lice. Listen closely, place your tongue correctly and repeat each word slowly.",
      "A syllable is a part of a word with one vowel sound. Teacher has two syllables (tea-cher) and banana has three (ba-na-na). In every word of two or more syllables, one syllable is said louder, longer and higher. This is called word stress. We say TEA-cher, not tea-CHER, and ba-NA-na, not BA-na-na.",
      "In a few words, stress changes the meaning or word class. PRES-ent with stress on the first syllable is a noun, a gift. pre-SENT with stress on the second is a verb, to give. Check a dictionary: it shows the stress with a mark before the stressed syllable.",
    ],
    keyFacts: [
      {
        title: "Minimal pairs",
        statement:
          "Words with one different sound, such as ship and sheep, can have very different meanings.",
      },
      {
        title: "Syllable",
        statement: "A part of a word with one vowel sound.",
      },
      {
        title: "Word stress",
        statement:
          "One syllable in a long word is said louder, longer and higher.",
      },
    ],
    workedExample: {
      problem: 'Where is the stress in the word "computer"?',
      diagram: stressTable(false),
      steps: [
        "Split the word into syllables: com-pu-ter.",
        "Say it aloud and listen for the loudest part: com-PU-ter.",
        "The second syllable is the stressed one.",
      ],
      answer: "com-PU-ter, the stress is on the second syllable.",
    },
    commonMistakes: [
      "Saying ship and sheep in the same way",
      "Replacing th with s or f, saying sink for think",
      "Stressing every syllable equally, which makes speech sound flat",
    ],
    realLifeLink:
      "News readers, speech givers and debaters stress words correctly so that every listener understands them easily.",
    diagrams: [soundsTable(false), stressTable(false)],
  },
  principles: [
    {
      kind: "definition",
      title: "Word stress",
      statement:
        "Word stress is the extra force placed on one syllable of a word of two or more syllables.",
    },
  ],
  questions: [
    vq({
      key: "eng7-sound-1",
      difficulty: "foundation",
      prompt: 'How many syllables does the word "banana" have?',
      answer: mcq(["Two", "Three", "Four", "One"], 1),
      finalAnswer: "Three",
      steps: [s("Clap the word: ba-na-na", "There are three parts.", "B1")],
    }),
    vq({
      key: "eng7-sound-2",
      difficulty: "foundation",
      prompt: "Which word has the long ee sound?",
      answer: mcq(["ship", "sheep", "bit", "sit"], 1),
      finalAnswer: "sheep",
      steps: [
        s("Listen for the long vowel", "Sheep has a long ee sound.", "B1"),
      ],
    }),
    vq({
      key: "eng7-sound-3",
      difficulty: "standard",
      prompt:
        "Use the table. Which pair of words differs only in the th and s sounds?",
      diagram: soundsTable(false),
      answer: mcq(
        ["think / sink", "rice / lice", "pat / bat", "bit / beat"],
        0,
      ),
      finalAnswer: "think / sink",
      steps: [
        s("Find the th / s row", "Think begins with th and sink with s.", "B1"),
      ],
    }),
    vq({
      key: "eng7-sound-4",
      difficulty: "standard",
      prompt: 'Use the table. Where is the stress in "banana"?',
      diagram: stressTable(true),
      answer: mcq(
        [
          "The first syllable",
          "The middle syllable",
          "The last syllable",
          "No syllable",
        ],
        1,
      ),
      finalAnswer: "The middle syllable (ba-NA-na)",
      steps: [
        s(
          "Say it aloud",
          "We say ba-NA-na, with the loudest part in the middle.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-sound-5",
      difficulty: "standard",
      prompt:
        "Use the table on stress shift. In which word is the verb stressed on the second syllable?",
      diagram: stressShiftTable,
      answer: mcq(
        [
          "pre-SENT (to give)",
          "PRES-ent (a gift)",
          "DES-ert (dry land)",
          "REC-ord (a written account)",
        ],
        0,
      ),
      finalAnswer: "pre-SENT (to give)",
      steps: [
        s(
          "Read the verb column",
          "The verb forms are stressed on the second syllable.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-sound-6",
      difficulty: "advanced",
      prompt:
        'Mwende says, "I will fink about it" instead of "I will think about it." Which sound is she pronouncing wrongly, and how should she say it?',
      answer: mcq(
        [
          "She says f for th; she should put her tongue between her teeth",
          "She says i for ee; she should stretch the vowel",
          "She says r for l; she should curl her tongue",
          "She says p for b; she should close her lips",
        ],
        0,
      ),
      finalAnswer:
        "She says f for th; she should put her tongue between her teeth",
      steps: [
        s(
          "Compare fink and think",
          "The first sound should be th, not f.",
          "M1",
        ),
        s(
          "th is made with the tongue between the teeth",
          "f uses the lip and teeth, so it is a different sound.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Oral narratives                                                 */
/* ------------------------------------------------------------------ */

const oralNarratives = makeConcept({
  slug: "e7-oral-narratives",
  title: "Oral narratives: features and retelling",
  summary:
    "Identify the features of oral stories and retell a story in order with your voice and actions.",
  lesson: {
    objectives: [
      "Name the features of an oral narrative",
      "Describe the order of events in a story",
      "Retell a story using voice and gestures",
    ],
    explanation: [
      "An oral narrative is a story that is told aloud and passed from one generation to another. In many Kenyan communities, grandmothers and grandfathers told stories in the evening, around the fire or under a tree. The stories carried the community's values and history, and also entertained children.",
      'Oral narratives have special features. They often begin with a fixed opening such as "Paukwa! Pakawa!" and end with a closing formula. The storyteller uses voice, gestures and facial expressions. The audience may join in a song or chorus. Animals often talk and act like people, for example Sungura the hare, who is clever but tricky. Many stories end with a moral lesson.',
      "Most oral stories follow an order. They begin with an opening and introduce the setting and characters. Then a problem appears, the action rises to a climax, and the problem is solved. At the end, the storyteller states the lesson. Knowing this order helps you remember a story and retell it well.",
      "To retell a story, first remember the main events in order. Use your own words, speak clearly and look at your audience. Change your voice for each character, pause before an exciting moment, and use your hands and face. End with the moral lesson, and ask your listeners what they learnt.",
    ],
    keyFacts: [
      {
        title: "Oral narrative",
        statement:
          "A story told aloud and passed from one generation to the next.",
      },
      {
        title: "Formulae",
        statement: "Fixed opening and closing words such as Paukwa! Pakawa!",
      },
      {
        title: "Order",
        statement:
          "Opening, setting and characters, problem, climax, resolution and moral.",
      },
    ],
    workedExample: {
      problem: 'In "Sungura and the well", which part is the climax?',
      diagram: storyDialogue,
      steps: [
        "Find the problem: Sungura refuses to dig but drinks the water at night.",
        "The most exciting moment is when the sticky trap catches Sungura and he cannot run.",
        "That is the climax, because the problem reaches its peak.",
      ],
      answer: "Sungura's paws stick in the trap.",
    },
    commonMistakes: [
      "Telling the events out of order",
      "Reading a story in a flat voice with no gestures",
      "Forgetting to state the moral lesson at the end",
    ],
    realLifeLink:
      "When you tell a younger sibling a bedtime story or perform a story at a school drama festival, you use the same features as the storytellers of long ago.",
    diagrams: [
      img(
        LANG_IMG.storyteller,
        "A grandmother telling a story to children under a tree",
        "Storytelling brings the community together.",
      ),
      narrativeFlow(false),
    ],
  },
  principles: [
    {
      kind: "definition",
      title: "Oral narrative",
      statement:
        "An oral narrative is a story that is told aloud, using voice and actions, to teach and entertain.",
    },
  ],
  questions: [
    vq({
      key: "eng7-oral-1",
      difficulty: "foundation",
      prompt: "Which of these is an opening formula for a story?",
      answer: mcq(["Paukwa! Pakawa!", "Dear Sir", "The end", "Good bye"], 0),
      finalAnswer: "Paukwa! Pakawa!",
      steps: [
        s(
          "Opening formulae call the listeners to the story",
          "Paukwa! Pakawa! is a common one.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-oral-2",
      difficulty: "foundation",
      prompt: "What do we call the lesson that a story teaches at the end?",
      answer: text([
        "moral",
        "the moral",
        "moral lesson",
        "a moral",
        "the moral lesson",
      ]),
      finalAnswer: "moral lesson",
      steps: [
        s(
          "Name the lesson",
          "A moral lesson shows how people should behave.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-oral-3",
      difficulty: "standard",
      prompt: "Read the story. Why did the animals set a trap?",
      diagram: storyDialogue,
      answer: mcq(
        [
          "To catch the one who was stealing the water",
          "To catch fish",
          "To dig a well",
          "To punish the elephant",
        ],
        0,
      ),
      finalAnswer: "To catch the one who was stealing the water",
      steps: [
        s(
          "Find the cause in the story",
          "Someone drank the water at night without digging, so they set a trap.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-oral-4",
      difficulty: "standard",
      prompt:
        "In the flow chart, what is the missing part of the story structure?",
      diagram: narrativeFlow(true),
      answer: mcq(["Climax", "Title page", "Address", "Greeting"], 0),
      finalAnswer: "Climax",
      steps: [
        s(
          "After the problem comes the most exciting part",
          "That is the climax.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-oral-5",
      difficulty: "standard",
      prompt:
        "Which feature is a storyteller using when asking the listeners to repeat a chorus?",
      diagram: narrativeFeaturesTable,
      answer: mcq(
        ["Audience participation", "Punctuation", "Paragraphing", "Spelling"],
        0,
      ),
      finalAnswer: "Audience participation",
      steps: [
        s(
          "Check the table",
          "Asking listeners to join in is audience participation.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng7-oral-6",
      difficulty: "advanced",
      prompt: 'Which moral lesson best fits "Sungura and the well"?',
      diagram: storyDialogue,
      answer: mcq(
        [
          "Those who do not work should not expect to share",
          "Always trust a clever animal",
          "Wells are dangerous",
          "Elephants are the strongest",
        ],
        0,
      ),
      finalAnswer: "Those who do not work should not expect to share",
      steps: [
        s(
          "Link the lesson to the main events",
          "Sungura took water without helping dig.",
          "M1",
        ),
        s(
          "The last paragraph states the moral",
          "The elders say that he who does not work should not expect to share.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const listeningSpeaking7: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "polite-language-and-conversation",
      title: "Polite language and conversation",
      description:
        "Greetings, requests and apologies, and conversation skills such as turn-taking and telephone manners.",
      concepts: [politeLanguage, conversationSkills],
    },
    {
      slug: "pronunciation-and-oral-narratives",
      title: "Pronunciation and oral narratives",
      description:
        "Clear pronunciation of vowel and consonant sounds, word stress, and the features and retelling of oral narratives.",
      concepts: [soundsAndStress, oralNarratives],
    },
  ],
};
