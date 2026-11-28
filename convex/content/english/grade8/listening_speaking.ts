import type { StrandSeed } from "../../types.ts";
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
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 8 English, strand: Listening and Speaking.
 * Sub-strands: pronunciation and intonation; speaking for an audience. */

/* ================================================================== */
/* 1. Stress and intonation                                           */
/* ================================================================== */

const toneChart = (missing: boolean) =>
  net(
    "Choosing the tone of a sentence",
    [
      ["start", "Read the sentence", 0.5, 0, "search"],
      ["kind", "What kind of sentence is it?", 0.5, 0.38, "search", "decision"],
      ["fall1", "Falling tone", 0.12, 1, "check", "result"],
      ["rise", missing ? "?" : "Rising tone", 0.5, 1, "ear", "result"],
      ["fall2", "Falling tone", 0.88, 1, "check", "result"],
    ],
    [
      ["start", "kind"],
      ["kind", "fall1", "Statement or command"],
      ["kind", "rise", "Yes/no question"],
      ["kind", "fall2", "Wh- question"],
    ],
    missing
      ? []
      : [
          [
            "Read the sentence",
            "Decide what the sentence is doing: telling, ordering or asking.",
            "search",
          ],
          [
            "Statement or command",
            "The voice goes down at the end: 'The bus arrives at six.' 'Close the door.'",
            "check",
          ],
          [
            "Yes/no question",
            "A question that can be answered with yes or no ends with the voice going up: 'Is the market open today?'",
            "ear",
          ],
          [
            "Wh- question",
            "Questions that begin with who, what, where, when, why or how usually end with the voice going down: 'Where do you live?'",
            "check",
          ],
        ],
    {
      aspect: 0.8,
      caption:
        "A decision chart for choosing the tone at the end of a sentence.",
    },
  );

const toneTable = (missing: boolean) =>
  table(
    ["Sentence type", "Example", "Tone"],
    [
      ["Statement", "The bus arrives at six.", "Falling"],
      ["Yes/no question", "Did you finish your homework?", "Rising"],
      ["Wh- question", "Where do you live?", "Falling"],
      ["Command", "Close the door.", "Falling"],
      [
        "Items in a list (before the last)",
        "We sell maize, beans, rice and flour.",
        missing ? "?" : "Rising on maize, beans and rice",
      ],
    ],
    "Tone in different sentences",
  );

const stressDialogue = passage(
  "dialogue",
  [
    "Brian: Did you borrow my red pen?",
    "Atieno: No, I borrowed your [blue] pen, not your red one.",
    "Brian: Oh, I am sorry. Thank you for telling me.",
  ],
  {
    title: "A mix-up about a pen",
    source: "Atieno puts strong stress on the word blue.",
  },
);

const intonationConcept = makeConcept({
  slug: "e8-stress-and-intonation",
  title: "Stress and intonation in statements and questions",
  summary:
    "Use word stress and a rising or falling tone to show meaning in statements, questions, commands and lists.",
  lesson: {
    objectives: [
      "Use a falling or rising tone correctly in statements, commands and questions",
      "Use sentence stress to show which word is most important",
      "Use a rising tone for items in a list and a falling tone for the last item",
    ],
    explanation: [
      "Intonation is the way the voice goes up and down when we speak. It is like the music of a sentence. The same words can mean different things when the tone changes. 'You are coming.' with a falling tone is a statement. 'You are coming?' with a rising tone is a question showing surprise.",
      "In most statements and commands, the voice falls at the end. When Wanjiru says, 'The bus arrives at six,' her voice goes down on the last word. Questions that can be answered with yes or no, such as 'Is the market open today?', usually end with a rising tone. Questions that start with who, what, where, when, why or how usually end with a falling tone.",
      "Stress means saying one word more strongly, more loudly or more slowly than the others. In English we stress the words that carry the most meaning, such as nouns, main verbs and adjectives. Small words such as 'the', 'of' and 'to' are normally said quickly. When we want to correct someone or make a point, we stress a different word. 'I borrowed your BLUE pen' tells the listener that the colour is the important part.",
      "When we read a list aloud, the voice goes up after each item that is not the last, to show that more is coming. On the last item, the voice falls to show the list is finished: 'We sell maize, beans, rice and flour.' Question tags such as 'isn't it?' also follow this rule. A falling tag asks the listener to agree, while a rising tag is a real question.",
    ],
    keyFacts: [
      {
        title: "Falling tone",
        statement: "Used at the end of statements, commands and wh- questions.",
      },
      {
        title: "Rising tone",
        statement:
          "Used at the end of yes/no questions and for items in a list before the last.",
      },
      {
        title: "Stress",
        statement:
          "The word said most strongly is the word the speaker wants you to notice.",
      },
    ],
    workedExample: {
      problem:
        "Which tone should you use at the end of 'Are you coming to the assembly today?'",
      diagram: toneChart(false),
      steps: [
        "Decide the kind of sentence: it is a question.",
        "Check the answer it needs: yes or no.",
        "A yes/no question ends with a rising tone.",
      ],
      answer: "A rising tone.",
    },
    commonMistakes: [
      "Using a falling tone at the end of every question, including yes/no questions",
      "Stressing every word equally, so the speech sounds flat like a robot",
      "Going up on the last item of a list, so the listener thinks you have not finished",
    ],
    realLifeLink:
      "A good news reader, a teacher reading a story and a pupil giving a speech all use tone and stress to keep listeners interested and to make the meaning clear.",
    diagrams: [
      toneChart(false),
      toneTable(false),
      sentenceSim(["Where", "do", "you", "live,", "Achieng?"], {
        hint: "Put the words in order. This wh- question ends with a falling tone.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Tone at the end",
      statement:
        "Statements, commands and wh- questions fall at the end. Yes/no questions rise at the end.",
    },
    {
      kind: "convention",
      title: "Sentence stress",
      statement:
        "Stress the important content words and say the small grammar words quickly.",
    },
  ],
  questions: [
    vq({
      key: "eng8-intonation-1",
      difficulty: "foundation",
      prompt:
        "Which tone do we normally use at the end of a statement such as 'The bus arrives at six.'?",
      answer: mcq(
        [
          "Falling tone",
          "Rising tone",
          "A tone that goes up and down twice",
          "No tone at all",
        ],
        0,
      ),
      finalAnswer: "Falling tone",
      steps: [
        s(
          "Statements end with the voice going down",
          "A falling tone shows that the speaker has finished the idea.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-intonation-2",
      difficulty: "foundation",
      prompt:
        "Which tone is normally used at the end of the question 'Is the market open today?'",
      answer: mcq(
        ["Falling tone", "Rising tone", "A flat tone", "A whisper"],
        1,
      ),
      finalAnswer: "Rising tone",
      steps: [
        s(
          "It is a yes/no question",
          "Yes/no questions end with the voice going up.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-intonation-3",
      difficulty: "standard",
      prompt:
        "Look at the table. What is the missing tone in the last row for the items in a list before the last item?",
      diagram: toneTable(true),
      answer: mcq(
        [
          "Falling on every item",
          "Rising on maize, beans and rice",
          "Flat on every item",
          "Rising on flour only",
        ],
        1,
      ),
      finalAnswer: "Rising on maize, beans and rice",
      steps: [
        s(
          "The voice rises on items that are not last",
          "This shows that the list is not yet finished.",
          "B1",
        ),
        s(
          "The last item, flour, falls",
          "A falling tone shows the end of the list.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-intonation-4",
      difficulty: "standard",
      prompt:
        "In the dialogue, Atieno puts strong stress on the word 'blue'. Why does she do this?",
      diagram: stressDialogue,
      answer: mcq(
        [
          "She wants to correct Brian by showing the colour is the important information",
          "She is angry with Brian",
          "The word blue is a long word",
          "She does not know the colour of the pen",
        ],
        0,
      ),
      finalAnswer:
        "She wants to correct Brian by showing the colour is the important information",
      steps: [
        s(
          "Brian said red pen",
          "Atieno says the pen was a different colour.",
          "M1",
        ),
        s(
          "Stress is placed on the word that corrects the error",
          "Stressing 'blue' makes the listener notice the correction.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng8-intonation-5",
      difficulty: "standard",
      prompt:
        "The tiles show a question to be read with a rising tone. Which is the correctly ordered sentence?",
      diagram: sentenceSim(
        ["Are", "you", "coming", "to", "the", "assembly", "today?"],
        { interactive: false, hideResult: true },
      ),
      answer: mcq(
        [
          "Are you coming to the assembly today?",
          "You are coming today the to assembly?",
          "Coming are you to the assembly today?",
          "Today the assembly to coming are you?",
        ],
        0,
      ),
      finalAnswer: "Are you coming to the assembly today?",
      steps: [
        s(
          "A yes/no question begins with the helping verb 'Are'",
          "Then comes the subject 'you' and the main verb 'coming'.",
          "B1",
        ),
        s("The place and time come last", "'to the assembly today?'", "B1"),
      ],
    }),
    vq({
      key: "eng8-intonation-6",
      difficulty: "advanced",
      prompt:
        "Mr Otieno has seen Faith finish her homework. He says, 'You finished the homework, didn't you?' and expects her to agree. Which tone should he use on 'didn't you'?",
      diagram: toneChart(true),
      answer: mcq(
        [
          "Falling, because he expects agreement and is not really asking",
          "Rising, because all question tags rise",
          "Rising, because he is sure of the answer",
          "No tone, because a tag is not part of the sentence",
        ],
        0,
      ),
      finalAnswer:
        "Falling, because he expects agreement and is not really asking",
      steps: [
        s(
          "A question tag can be a real question or a request for agreement",
          "A rising tag shows real doubt.",
          "M1",
        ),
        s(
          "Mr Otieno already knows the answer",
          "So a falling tag is used to ask for agreement.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 2. Silent letters and commonly confused sounds                     */
/* ================================================================== */

const silentLettersTable = (missing: boolean) =>
  table(
    ["Word", "Silent letter", "How it sounds"],
    [
      ["knee", "k", "nee"],
      ["write", "w", "rite"],
      ["lamb", "b", "lam"],
      ["listen", "t", "lisen"],
      ["honest", "h", "onest"],
      ["island", missing ? "?" : "s", "ailand"],
    ],
    "Words with silent letters",
  );

const thSoundsTable = table(
  ["Voiceless th (as in think)", "Voiced th (as in this)"],
  [
    ["think", "this"],
    ["thunder", "mother"],
    ["bath", "brother"],
    ["thank", "weather"],
  ],
  "Two sounds of th",
);

const confusedSoundsTable = table(
  ["Often confused", "Word pair", "How to tell them apart"],
  [
    [
      "/l/ and /r/",
      "light - right",
      "For /l/ the tongue touches the roof behind the teeth. For /r/ the tongue curls back and does not touch.",
    ],
    [
      "/i:/ and /ɪ/",
      "sheep - ship",
      "The long sound in sheep is held longer than the short sound in ship.",
    ],
    [
      "/s/ and /z/",
      "price - prize",
      "The /z/ sound makes the throat vibrate, the /s/ sound does not.",
    ],
    [
      "/ʃ/ and /tʃ/",
      "ship - chip",
      "/ʃ/ is a long smooth sound, /tʃ/ begins with a small stop.",
    ],
  ],
  "Sounds that learners confuse",
);

const lightRightDialogue = passage(
  "dialogue",
  [
    "Teacher: Please turn right at the school gate and walk to the library.",
    "Pupil: Turn on the light at the gate?",
    "Teacher: No, no. Not the light. Turn right. Go that way.",
    "Pupil: Oh, now I understand!",
  ],
  { title: "A mix-up at the gate" },
);

const silentSentence = passage(
  "prose",
  ["The honest knight wrote a note about the lamb."],
  { title: "One sentence" },
);

const silentLettersConcept = makeConcept({
  slug: "e8-silent-letters-and-confused-sounds",
  title: "Silent letters and commonly confused sounds",
  summary:
    "Know which letters are not pronounced in common words and tell apart sounds that are often mixed up.",
  lesson: {
    objectives: [
      "Identify silent letters in common English words",
      "Pronounce the two sounds of th correctly",
      "Tell apart pairs of sounds that are often confused, such as /l/ and /r/",
    ],
    explanation: [
      "English spelling does not always match pronunciation. Many words contain a silent letter, which is written but not pronounced. In 'knee' and 'knife' the letter k is silent. In 'write' and 'wrong' the w is silent. In 'lamb' and 'comb' the b is silent, in 'listen' and 'castle' the t is silent, in 'honest' and 'hour' the h is silent, and in 'island' the s is silent.",
      "Some English sounds are hard because they do not exist in many Kenyan mother tongues. The letters th have two sounds. In 'think', 'thunder' and 'bath' the sound is voiceless, so the throat does not vibrate. In 'this', 'mother' and 'weather' the sound is voiced, and you can feel the throat vibrate if you touch it. For both sounds the tip of the tongue lightly touches the upper teeth.",
      "Learners also confuse the sounds /l/ and /r/, the short and long vowels in 'ship' and 'sheep', and the sounds /s/ and /z/. Such mix-ups can change the meaning completely. If a pupil hears 'light' instead of 'right', the instruction is lost. Listening carefully and saying the word pairs slowly helps the ear and the mouth to learn the difference.",
      "To improve your pronunciation, listen to good speakers on the radio, read poems aloud, and practise minimal pairs, which are two words that differ in only one sound. Keep a list of words with silent letters and say each one aloud. Check unfamiliar words in a dictionary, because dictionaries show how a word should sound.",
    ],
    keyFacts: [
      {
        title: "Silent letters",
        statement:
          "Examples: k in knee, w in write, b in lamb, t in listen, h in honest, s in island.",
      },
      {
        title: "Two sounds of th",
        statement: "Voiceless in think and bath. Voiced in this and mother.",
      },
      {
        title: "Minimal pairs",
        statement:
          "Words such as light and right differ in one sound but have different meanings.",
      },
    ],
    workedExample: {
      problem: "Which letter is silent in the word 'island'?",
      diagram: silentLettersTable(false),
      steps: [
        "Say the word slowly: 'ailand'.",
        "There is no /s/ sound in the middle.",
        "The letter s is written but not pronounced.",
      ],
      answer: "The letter s.",
    },
    commonMistakes: [
      "Pronouncing the k in 'knife' or the b in 'comb'",
      "Saying 'tink' or 'dis' instead of 'think' and 'this'",
      "Mixing up 'light' and 'right', which changes the meaning of the sentence",
    ],
    realLifeLink:
      "News readers, teachers and public speakers pronounce silent-letter words correctly, and clear pronunciation helps the audience understand them.",
    diagrams: [silentLettersTable(false), thSoundsTable, confusedSoundsTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Silent letters",
      statement:
        "Some letters are written but not pronounced, such as k in knee and b in lamb.",
    },
  ],
  questions: [
    vq({
      key: "eng8-silent-1",
      difficulty: "foundation",
      prompt: "Which letter is silent in the word 'knife'?",
      answer: text(["k", "the letter k", "letter k", "the k", "k is silent"]),
      finalAnswer: "k",
      steps: [
        s(
          "The word is pronounced 'nife'",
          "The first letter k is not pronounced.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-silent-2",
      difficulty: "foundation",
      prompt: "In which word is the letter b silent?",
      answer: mcq(["comb", "rabbit", "table", "bottle"], 0),
      finalAnswer: "comb",
      steps: [
        s(
          "Comb is pronounced 'kome'",
          "The final b is silent. In the other words the b is pronounced.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-silent-3",
      difficulty: "standard",
      prompt:
        "The table shows words with silent letters. Which letter is silent in 'island'?",
      diagram: silentLettersTable(true),
      answer: mcq(["i", "s", "l", "d"], 1),
      finalAnswer: "s",
      steps: [
        s(
          "Island is pronounced 'ailand'",
          "There is no /s/ sound, so the s is silent.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-silent-4",
      difficulty: "standard",
      prompt: "In the dialogue, why did the pupil misunderstand the teacher?",
      diagram: lightRightDialogue,
      answer: mcq(
        [
          "The pupil confused the sounds /r/ and /l/ in 'right' and 'light'",
          "The teacher spoke too softly",
          "The pupil did not know the school",
          "The teacher used a silent letter",
        ],
        0,
      ),
      finalAnswer:
        "The pupil confused the sounds /r/ and /l/ in 'right' and 'light'",
      steps: [
        s(
          "The teacher said right but the pupil heard light",
          "The words differ only in the first sound.",
          "M1",
        ),
        s(
          "This is a /r/ and /l/ confusion",
          "The meaning of the instruction changed.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng8-silent-5",
      difficulty: "standard",
      prompt:
        "Look at the table of th words. Which of these words has the same th sound as 'this'?",
      diagram: thSoundsTable,
      answer: mcq(["thunder", "mother", "bath", "thank"], 1),
      finalAnswer: "mother",
      steps: [
        s(
          "'This' has the voiced th sound",
          "In the table, mother is in the same column as this.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-silent-6",
      difficulty: "advanced",
      prompt:
        "The sentence below has several words with silent letters. How many words in the sentence contain a silent letter?",
      diagram: silentSentence,
      answer: mcq(["Two", "Three", "Four", "Five"], 2),
      finalAnswer: "Four",
      steps: [
        s(
          "honest has a silent h and knight has a silent k (and gh)",
          "Both are silent-letter words.",
          "M1",
        ),
        s(
          "wrote has a silent w and lamb has a silent b",
          "That makes four words altogether.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 3. Debate and persuasive speaking                                  */
/* ================================================================== */

const speechFlow = (missing: boolean) =>
  flow(
    "How to build a debate speech",
    [
      [
        "Greet the house",
        "Address the chairperson, the timekeeper, the opponents and the audience politely.",
        "people",
      ],
      [
        "State your side",
        "Say clearly whether you support or oppose the motion.",
        "check",
      ],
      missing
        ? ["?"]
        : [
            "Give your main arguments",
            "Present two or three strong points, each with a reason or an example.",
            "bulb",
          ],
      [
        "Rebut the other side",
        "Show with evidence why the opponents' arguments are weak.",
        "shield",
      ],
      [
        "Conclude and appeal",
        "Sum up your case, repeat your stand and thank the house.",
        "heart",
      ],
    ],
    { caption: "A debate speech follows these five steps." },
  );

const techniquesTable = table(
  ["Technique", "What it does", "Example"],
  [
    [
      "Rhetorical question",
      "Makes the audience think without needing an answer",
      "Who will protect our rivers if not us?",
    ],
    [
      "Repetition",
      "Makes the key point easy to remember",
      "We must act. We must act now.",
    ],
    [
      "Rule of three",
      "Three points sound complete and strong",
      "Trees give shade, food and rain.",
    ],
    [
      "Facts and examples",
      "Proves that the point is true",
      "A school in Embu earned KSh 20,000 from seedlings.",
    ],
    [
      "Appeal to feelings",
      "Makes the audience care",
      "Think of the children who walk far for water.",
    ],
  ],
  "Techniques of persuasion",
);

const treeSpeech = passage(
  "prose",
  [
    "Honourable chairperson, respected timekeeper, fellow debaters and members of the house, good morning.",
    "I stand to support the motion that every school should have a tree nursery.",
    "My first point is about the environment. One tree can give shade to forty pupils and a home to many birds. Who will bring back our forests if not us? Who will protect our rivers if not us?",
    "My second point is about learning. At Mwangaza Primary School, pupils grew five hundred seedlings in one term and learnt counting, measuring and science by working in the nursery.",
    "My third point is about money. Seedlings sold to neighbouring farmers can pay for books and repairs.",
    "The opposition says a nursery needs too much water. [With respect], honourable members, a few jerricans of used washing water each day is enough for a small nursery.",
    "In conclusion, a school with a nursery grows trees, minds and money. I beg to support. Thank you.",
  ],
  {
    title: "Motion: Every school should have a tree nursery",
    source: "A speech by the first proposer",
  },
);

const debateConcept = makeConcept({
  slug: "e8-debate-and-persuasive-speaking",
  title: "Debate and persuasive speaking",
  summary:
    "Prepare and deliver a debate speech with a clear stand, strong arguments, rebuttal and persuasive language.",
  lesson: {
    objectives: [
      "Describe the roles of people in a debate",
      "Structure a debate speech with a stand, arguments, rebuttal and conclusion",
      "Use persuasive techniques such as rhetorical questions, repetition and the rule of three",
    ],
    explanation: [
      "A debate is a formal discussion in which two sides argue for and against a motion. The motion is the statement being debated, for example 'Every school should have a tree nursery.' The proposers support the motion and the opposers speak against it. The chairperson leads the debate and keeps order, the timekeeper makes sure each speaker keeps to the time, and the audience listens and may be allowed to ask questions or give points of information.",
      "A good speech has a clear structure. The speaker begins by greeting the chairperson, the timekeeper, the other debaters and the house. Then the speaker states which side he or she supports. Next come two or three main arguments, and each argument must have a reason or an example to prove it. After that, the speaker rebuts, or answers, the points made by the other side. The speech ends with a short conclusion and a polite closing such as 'I beg to support. Thank you.'",
      "Persuasive speakers use special techniques. A rhetorical question is asked to make people think and not to get an answer. Repetition makes the key message easy to remember. The rule of three groups ideas in threes, such as 'trees, minds and money'. Facts, figures and examples give proof, and a careful appeal to the feelings of the audience can make them care about the problem.",
      "Delivery matters as much as content. Stand straight, look at the audience and speak clearly and slowly. Use a strong voice, pause after important points, and use your hands naturally. Always be respectful. Attack the argument, never the person. Use polite phrases such as 'With respect, honourable members' and 'My opponent has a point, but...'.",
    ],
    keyFacts: [
      {
        title: "Motion",
        statement: "The statement that the two teams debate.",
      },
      {
        title: "Rebuttal",
        statement:
          "Answering the other side's arguments using reasons and evidence.",
      },
      {
        title: "Roles",
        statement:
          "Chairperson leads, timekeeper watches the time, proposers support and opposers disagree with the motion.",
      },
      { title: "Respect", statement: "Challenge ideas and not people." },
    ],
    workedExample: {
      problem:
        "Which technique is used in: 'Trees give shade, food and rain.'?",
      diagram: techniquesTable,
      steps: [
        "Count the ideas: shade, food and rain.",
        "There are three ideas grouped together.",
        "This is the rule of three.",
      ],
      answer: "The rule of three.",
    },
    commonMistakes: [
      "Giving opinions without any reason, example or evidence",
      "Insulting the opposing speaker instead of answering the argument",
      "Forgetting to greet the chairperson and the house at the start",
    ],
    realLifeLink:
      "School debates, class elections, church and community meetings, and even talking a friend into joining a club all use persuasive speaking.",
    diagrams: [
      speechFlow(false),
      techniquesTable,
      img(
        LANG_IMG.debate,
        "A pupil giving a speech to an audience",
        "A pupil makes a point during a school debate.",
      ),
      sentenceSim(
        [
          "Honourable",
          "chairperson,",
          "fellow",
          "debaters,",
          "good",
          "morning.",
        ],
        { hint: "Put the words in order to make a polite opening." },
      ),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Structure of a speech",
      statement:
        "Greet, state your side, give arguments with proof, rebut, then conclude.",
    },
    {
      kind: "principle",
      title: "Persuasion",
      statement:
        "Persuade with reasons, evidence and clear language, and respect the other side.",
    },
  ],
  questions: [
    vq({
      key: "eng8-debate-1",
      difficulty: "foundation",
      prompt: "Who leads a debate and keeps order?",
      answer: mcq(
        ["The chairperson", "The timekeeper", "The proposer", "The audience"],
        0,
      ),
      finalAnswer: "The chairperson",
      steps: [
        s(
          "The chairperson leads the debate",
          "He or she introduces speakers and keeps order.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-debate-2",
      difficulty: "foundation",
      prompt: "What is a 'motion' in a debate?",
      answer: mcq(
        [
          "The statement that is being debated",
          "The prize for the winners",
          "The last speech",
          "The time allowed for each speaker",
        ],
        0,
      ),
      finalAnswer: "The statement that is being debated",
      steps: [
        s(
          "A motion is the topic put as a statement",
          "Proposers support it and opposers argue against it.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-debate-3",
      difficulty: "standard",
      prompt:
        "The flow chart shows how to build a debate speech. What should go in the missing third step?",
      diagram: speechFlow(true),
      answer: mcq(
        [
          "Give your main arguments",
          "Thank the house and sit down",
          "Greet the house again",
          "Read the rules of the school",
        ],
        0,
      ),
      finalAnswer: "Give your main arguments",
      steps: [
        s(
          "After stating your side, you must prove it",
          "Arguments with reasons and examples come before the rebuttal.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-debate-4",
      difficulty: "standard",
      prompt:
        "In the speech, the speaker asks, 'Who will bring back our forests if not us? Who will protect our rivers if not us?' Which technique is this?",
      diagram: treeSpeech,
      answer: mcq(
        [
          "Repeated rhetorical questions that make the audience think",
          "A proverb",
          "A simile",
          "A greeting to the chairperson",
        ],
        0,
      ),
      finalAnswer: "Repeated rhetorical questions that make the audience think",
      steps: [
        s(
          "The questions do not need an answer",
          "They are rhetorical questions.",
          "B1",
        ),
        s(
          "The same pattern is repeated",
          "Repetition makes the point strong.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-debate-5",
      difficulty: "standard",
      prompt: "Which sentence in the speech is the rebuttal?",
      diagram: treeSpeech,
      answer: mcq(
        [
          "'With respect, honourable members, a few jerricans of used washing water each day is enough for a small nursery.'",
          "'I stand to support the motion that every school should have a tree nursery.'",
          "'Seedlings sold to neighbouring farmers can pay for books and repairs.'",
          "'I beg to support. Thank you.'",
        ],
        0,
      ),
      finalAnswer:
        "'With respect, honourable members, a few jerricans of used washing water each day is enough for a small nursery.'",
      steps: [
        s(
          "A rebuttal answers the opposition's point",
          "The opposition said a nursery needs too much water.",
          "M1",
        ),
        s(
          "The speaker replies with a solution",
          "A few jerricans of used water is enough.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng8-debate-6",
      difficulty: "advanced",
      prompt:
        "A proposer says that school nurseries earn money. Which is the strongest rebuttal from an opposer?",
      diagram: techniquesTable,
      answer: mcq(
        [
          "The proposer is silly and knows nothing.",
          "Seedlings sell well only in the planting season, so the income is small and uncertain, and the same land could grow food for the pupils.",
          "I disagree.",
          "Everybody knows that nurseries are bad.",
        ],
        1,
      ),
      finalAnswer:
        "Seedlings sell well only in the planting season, so the income is small and uncertain, and the same land could grow food for the pupils.",
      steps: [
        s(
          "A good rebuttal answers the argument and not the person",
          "Insults and bare disagreement have no reasons.",
          "M1",
        ),
        s(
          "It gives a reason and an alternative",
          "The reason shows the weakness, and the land use gives another point.",
          "A1",
        ),
        s(
          "It stays polite",
          "Respect makes the audience trust the speaker.",
          "B1",
        ),
      ],
    }),
  ],
});

/* ================================================================== */
/* 4. Interviews                                                      */
/* ================================================================== */

const interviewFlow = (missing: boolean) =>
  flow(
    "Stages of an interview",
    [
      [
        "Prepare",
        "Learn about the person and write open questions in a notebook.",
        "search",
      ],
      [
        "Greet and introduce",
        "Greet politely, say your name, and explain why you want the interview.",
        "people",
      ],
      [
        "Ask and listen",
        "Ask one question at a time and listen carefully to the answer.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "Probe",
            "Ask follow-up questions to get more detail from what the person has said.",
            "bulb",
          ],
      [
        "Thank and close",
        "Thank the person and say how the interview will be used.",
        "check",
      ],
    ],
    { caption: "A good interview has five stages." },
  );

const questionTypesTable = (missing: boolean) =>
  table(
    ["Closed question", "Open question"],
    [
      ["Is your shop open daily?", "How do you run your shop each day?"],
      ["Did you enjoy the trip?", "What did you enjoy most about the trip?"],
      ["Are you a teacher?", "What work do you do?"],
      ["Do you like farming?", missing ? "?" : "Why did you choose farming?"],
    ],
    "Closed and open questions",
  );

const beeDialogue = passage(
  "dialogue",
  [
    "Cheptoo: Good afternoon, Mr Kiprono. Thank you for agreeing to speak to me. My name is Cheptoo from Class 8 at Sengani Primary School.",
    "Mr Kiprono: You are welcome, Cheptoo.",
    "Cheptoo: Please tell me how you became a bee-keeper.",
    "Mr Kiprono: It began when my father gave me three hives in Baringo.",
    "Cheptoo: Why did he give you hives and not goats?",
    "Mr Kiprono: He said bees teach patience, and honey sells all year.",
    "Cheptoo: You said bees teach patience. Can you give me an example?",
    "Mr Kiprono: Yes. You must wait for months before the first harvest, and you must never rush the bees.",
    "Cheptoo: Thank you very much, Mr Kiprono. It was a pleasure to speak to you.",
  ],
  { title: "An interview with a bee-keeper" },
);

const interviewConcept = makeConcept({
  slug: "e8-interviews-asking-and-answering",
  title: "Interviews: asking and answering",
  summary:
    "Prepare for an interview, ask open and follow-up questions politely, and answer clearly.",
  lesson: {
    objectives: [
      "Prepare open questions and begin an interview politely",
      "Ask follow-up questions and avoid leading questions",
      "Answer interview questions clearly, honestly and politely",
    ],
    explanation: [
      "An interview is a planned conversation in which the interviewer asks questions and the interviewee answers. Interviews are used to get information for a school project, to choose a person for a job or a school place, or to prepare a news story. Preparation is the first step. The interviewer learns about the person and writes questions in a notebook.",
      "There are two main kinds of questions. A closed question can be answered with yes, no or one word, such as 'Do you like farming?' An open question starts with words like what, why, how or 'tell me about', and invites a longer answer, such as 'Why did you choose farming?' Open questions give more information and keep the conversation going. Avoid leading questions, such as 'Farming is hard work, isn't it?', because they push the person towards a particular answer.",
      "An interview begins with a polite greeting and an introduction. The interviewer says his or her name and the purpose of the interview. During the interview the interviewer listens carefully, takes short notes, and asks follow-up or probing questions based on the answer: 'You said bees teach patience. Can you give an example?' At the end, the interviewer thanks the person.",
      "The interviewee also has a role. He or she should listen to the question, answer it honestly and directly, speak clearly, and give examples where possible. If a question is not clear, the interviewee politely asks for it to be repeated. Both people use polite language, good eye contact and a friendly tone.",
    ],
    keyFacts: [
      {
        title: "Open question",
        statement:
          "Begins with what, why, how, or 'tell me about', and invites a long answer.",
      },
      {
        title: "Closed question",
        statement: "Can be answered with yes, no or one word.",
      },
      {
        title: "Probing question",
        statement: "A follow-up that asks for more detail.",
      },
      {
        title: "Leading question",
        statement:
          "A question that suggests the answer, and should be avoided.",
      },
    ],
    workedExample: {
      problem:
        "Change the closed question 'Do you like farming?' into an open question.",
      diagram: questionTypesTable(false),
      steps: [
        "The closed question gets a yes or no.",
        "Begin with a question word such as why, what or how.",
        "Write: 'Why did you choose farming?'",
      ],
      answer: "Why did you choose farming?",
    },
    commonMistakes: [
      "Asking only yes or no questions, so the interview ends quickly",
      "Asking leading questions that tell the person what to say",
      "Forgetting to thank the interviewee at the end",
    ],
    realLifeLink:
      "Radio presenters interview farmers and sportspeople, school heads interview new pupils, and employers interview people applying for jobs.",
    diagrams: [interviewFlow(false), questionTypesTable(false), beeDialogue],
  },
  principles: [
    {
      kind: "principle",
      title: "Open questions",
      statement:
        "Open questions begin with what, why or how and give longer, richer answers than closed questions.",
    },
  ],
  questions: [
    vq({
      key: "eng8-interview-1",
      difficulty: "foundation",
      prompt: "Which of these is an open question?",
      answer: mcq(
        [
          "How did you start your business?",
          "Is your shop open?",
          "Do you sell maize?",
          "Are you the owner?",
        ],
        0,
      ),
      finalAnswer: "How did you start your business?",
      steps: [
        s(
          "It begins with 'How' and needs a full answer",
          "The other questions can be answered with yes or no.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-interview-2",
      difficulty: "foundation",
      prompt: "How should an interviewer begin an interview?",
      answer: mcq(
        [
          "Greet the person politely and explain who you are and why you are there",
          "Start asking difficult questions at once",
          "Ask the person to speak first about anything",
          "Say thank you and leave",
        ],
        0,
      ),
      finalAnswer:
        "Greet the person politely and explain who you are and why you are there",
      steps: [
        s(
          "A polite greeting and introduction come first",
          "This puts the interviewee at ease.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-interview-3",
      difficulty: "standard",
      prompt:
        "In the interview, which question is a probing (follow-up) question?",
      diagram: beeDialogue,
      answer: mcq(
        [
          "'You said bees teach patience. Can you give me an example?'",
          "'Please tell me how you became a bee-keeper.'",
          "'Why did he give you hives and not goats?'",
          "'Thank you very much, Mr Kiprono.'",
        ],
        0,
      ),
      finalAnswer:
        "'You said bees teach patience. Can you give me an example?'",
      steps: [
        s(
          "A probing question builds on the previous answer",
          "It refers to what Mr Kiprono has just said.",
          "B1",
        ),
        s(
          "It asks for more detail",
          "The word 'example' asks for detail.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-interview-4",
      difficulty: "standard",
      prompt:
        "The flow chart shows the stages of an interview. What belongs in the missing fourth stage?",
      diagram: interviewFlow(true),
      answer: mcq(
        [
          "Probe with follow-up questions",
          "Leave the room",
          "Prepare the questions",
          "Greet the interviewee",
        ],
        0,
      ),
      finalAnswer: "Probe with follow-up questions",
      steps: [
        s(
          "After asking and listening, the interviewer asks for more detail",
          "This stage is called probing.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-interview-5",
      difficulty: "standard",
      prompt:
        "Look at the table. Which open question matches the closed question 'Do you like farming?'",
      diagram: questionTypesTable(true),
      answer: mcq(
        [
          "Why did you choose farming?",
          "Do you farm every day?",
          "Is farming good?",
          "Don't you like farming?",
        ],
        0,
      ),
      finalAnswer: "Why did you choose farming?",
      steps: [
        s(
          "An open question starts with a question word",
          "'Why' asks for reasons and needs a full answer.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng8-interview-6",
      difficulty: "advanced",
      prompt:
        "An interviewer asks a head teacher, 'Your school has the best results in the county, doesn't it?' What is wrong with this question?",
      answer: mcq(
        [
          "It is a leading question that suggests the answer the speaker wants",
          "It is an open question that is too long",
          "It does not have a question mark",
          "It is rude because it contains the word school",
        ],
        0,
      ),
      finalAnswer:
        "It is a leading question that suggests the answer the speaker wants",
      steps: [
        s(
          "The question already states an opinion and asks for agreement",
          "The tag 'doesn't it?' pushes the person to say yes.",
          "M1",
        ),
        s(
          "A better question is open and neutral",
          "For example: 'How would you describe your school's results?'",
          "A1",
        ),
      ],
    }),
  ],
});

export const listeningSpeaking8: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "pronunciation-and-intonation",
      title: "Pronunciation and intonation",
      description:
        "Use stress and intonation to make meaning clear, and pronounce silent letters and confusing sounds correctly.",
      concepts: [intonationConcept, silentLettersConcept],
    },
    {
      slug: "speaking-for-an-audience",
      title: "Speaking for an audience",
      description:
        "Take part in debates and interviews using persuasive, polite and clear language.",
      concepts: [debateConcept, interviewConcept],
    },
  ],
};
