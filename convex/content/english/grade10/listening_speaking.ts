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
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 10 English, strand: Listening and Speaking.
 * Sub-strands: pronunciation and listening; speaking skills. */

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
            s("Weigh each option against the rule", reason, "M1"),
            s(options[correct], "This is the only option that fits.", "A1"),
          ]
        : [s(options[correct], reason, "B1")],
  });

/** Short written answer: list every accepted variant. */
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
    ["Word", "As a noun", "As a verb"],
    [
      [
        "record",
        "REcord (a school record)",
        missing ? "?" : "reCORD (to record a song)",
      ],
      ["present", "PREsent (a gift)", "preSENT (to give)"],
      ["permit", "PERmit (a licence)", "perMIT (to allow)"],
      ["object", "OBject (a thing)", "obJECT (to protest)"],
    ],
    "Stress changes the word class",
  );

const intonationTable = table(
  ["Tone", "Used for", "Example"],
  [
    [
      "Falling",
      "Statements, commands and wh- questions",
      "Where do you live? (voice falls at the end)",
    ],
    [
      "Rising",
      "Yes/no questions, checking, doubt",
      "Are you coming? (voice rises at the end)",
    ],
    [
      "Rise then fall",
      "Items in a list",
      "We need maize (rise), beans (rise) and sugar (fall).",
    ],
    [
      "Fall-rise",
      "Polite reservation or doubt",
      "Well, maybe. (fall then a small rise)",
    ],
  ],
  "Intonation patterns in English",
);

const notesFlow = (missing: boolean) =>
  flow(
    "Taking notes while you listen",
    [
      [
        "Before: know the topic",
        "Read the title or ask what the talk is about, so that you know what to listen for.",
        "search",
      ],
      [
        "During: listen for signposts",
        "Words such as first, however, in conclusion and the main reason tell you a key point is coming.",
        "ear",
      ],
      missing
        ? ["?"]
        : [
            "During: write key words only",
            "Use short forms and abbreviations. Do not try to write every word.",
            "hand",
          ],
      [
        "After: review and complete",
        "Fill gaps, underline the main ideas and check that your notes make sense.",
        "check",
      ],
    ],
    { caption: "A three-stage routine for listening and note-taking." },
  );

const abbreviationTable = table(
  ["Abbreviation", "Meaning", "Use"],
  [
    ["e.g.", "for example", "Introduces an example"],
    ["i.e.", "that is", "Explains in other words"],
    ["=>", "leads to / results in", "Shows cause and effect"],
    ["approx.", "approximately", "Numbers and measurements"],
    ["govt", "government", "Shortened common words"],
  ],
  "Useful note-taking shortcuts",
);

const presentationFlow = (missing: boolean) =>
  flow(
    "Preparing a presentation",
    [
      [
        "Know your audience",
        "Ask who will listen, how much they know and what they care about.",
        "people",
      ],
      [
        "Plan the structure",
        "Write an opening, three or four main points and a closing.",
        "check",
      ],
      [
        "Prepare visual aids",
        "Make simple posters or slides with few words and clear pictures.",
        "eye",
      ],
      missing
        ? ["?"]
        : [
            "Practise aloud",
            "Rehearse with a timer. Adjust your pace, volume and pauses.",
            "ear",
          ],
      [
        "Deliver with confidence",
        "Stand tall, look at the audience and speak clearly.",
        "timer",
      ],
    ],
    { caption: "Good speakers prepare long before they stand up." },
  );

const deliveryTable = table(
  ["Skill", "What to do", "Why it matters"],
  [
    [
      "Pace",
      "Speak at a steady speed; slow down for key points",
      "The audience can follow you",
    ],
    [
      "Volume and pitch",
      "Be loud enough for the back row; vary your pitch",
      "Avoids a boring monotone",
    ],
    [
      "Pause",
      "Stay silent for a moment before or after a key point",
      "Gives time to think and adds weight",
    ],
    [
      "Eye contact",
      "Look at different parts of the audience",
      "Builds trust and shows confidence",
    ],
    [
      "Posture and gesture",
      "Stand upright; use natural hand movements",
      "Supports your message",
    ],
  ],
  "Delivery skills for public speaking",
);

const responseChart = (missing: boolean) =>
  net(
    "Responding to a proposal in a negotiation",
    [
      ["start", "Listen to the proposal", 0.5, 0.0, "ear"],
      ["d1", "Do you agree completely?", 0.5, 0.25, "scale", "decision"],
      ["accept", "Accept and thank the speaker", 0.1, 0.25, "check", "result"],
      ["d2", "Can you agree in part?", 0.5, 0.55, "scale", "decision"],
      [
        "compromise",
        missing ? "?" : "Suggest a compromise",
        0.1,
        0.55,
        "people",
        "result",
      ],
      [
        "refuse",
        "Disagree politely and give a reason",
        0.5,
        0.9,
        "shield",
        "result",
      ],
    ],
    [
      ["start", "d1"],
      ["d1", "accept", "Yes"],
      ["d1", "d2", "No"],
      ["d2", "compromise", "Yes"],
      ["d2", "refuse", "No"],
    ],
    missing
      ? []
      : [
          [
            "Listen first",
            "Let the other person finish and show that you have understood.",
            "ear",
          ],
          [
            "Agree if you can",
            "If you agree, say so clearly and thank them.",
            "check",
          ],
          [
            "Look for middle ground",
            "If you agree in part, say what you accept and offer a change.",
            "people",
          ],
          [
            "Refuse with respect",
            "Give a reason and avoid attacking the person.",
            "shield",
          ],
        ],
    { aspect: 0.8, caption: "A decision chart for polite negotiation." },
  );

const phraseTable = table(
  ["Purpose", "Useful phrases"],
  [
    [
      "Interrupt politely",
      "Excuse me, may I add something? / Sorry to interrupt, but...",
    ],
    [
      "Show you listened",
      "I see your point. / If I understand you correctly...",
    ],
    [
      "Disagree politely",
      "I understand, however... / I am not sure I agree because...",
    ],
    ["Offer a compromise", "What if we...? / Could we meet halfway by...?"],
    ["Close an agreement", "Let us agree on... / So we are all happy with..."],
  ],
  "Phrases for formal discussion",
);

/* ------------------------------------------------------------------ */
/* 1. Stress, intonation and meaning                                  */
/* ------------------------------------------------------------------ */

const intonation = makeConcept({
  slug: "e10-intonation-meaning",
  title: "Stress, intonation and meaning",
  summary:
    "Use word stress, sentence stress and intonation to change meaning and show attitude.",
  lesson: {
    objectives: [
      "Place stress correctly in words that change class, such as record (noun) and record (verb)",
      "Use sentence stress to change the meaning of a statement",
      "Use rising and falling intonation to show questions, lists and attitude",
    ],
    explanation: [
      "English words of more than one syllable have one syllable that is said louder, longer and higher than the rest. This is word stress. In many two-syllable words the stress moves when the word changes class. Nouns and adjectives are often stressed on the first syllable (PREsent, a gift) and verbs on the second (preSENT, to give). Saying the wrong syllable can confuse a listener, even when every sound is correct.",
      "Sentence stress works in the same way. We stress the words that carry the most important meaning, usually nouns, main verbs, adjectives and adverbs, and we say small words like of, the and to quickly. When you stress a particular word you can change the meaning of the whole sentence. 'I did not take Wafula's pen' (somebody else did) is different from 'I did not TAKE Wafula's pen' (I only borrowed it) and 'I did not take Wafula's PEN' (I took something else).",
      "Intonation is the rise and fall of the voice across a sentence. A falling tone is normal for statements, commands and wh- questions. A rising tone is normal for yes/no questions and for items in a list that are not the last one. A fall-rise often shows doubt or a polite reservation. The same words can express different attitudes: 'Really?' with a rising tone shows surprise, but with a flat falling tone it can sound bored or rude.",
      "Tag questions show how intonation carries meaning. 'You will attend the debate, won't you?' with a falling tone on the tag means the speaker expects agreement. With a rising tone, the speaker really does not know. Good speakers and listeners notice these signals, because they often reveal attitude more than the words do.",
    ],
    keyFacts: [
      {
        title: "Word stress",
        statement:
          "Nouns are often stressed on the first syllable and verbs on the second: PREsent, preSENT.",
      },
      {
        title: "Sentence stress",
        statement:
          "The stressed word carries the speaker's main point and can change the meaning.",
      },
      {
        title: "Falling tone",
        statement: "Used for statements, commands and wh- questions.",
      },
      {
        title: "Rising tone",
        statement:
          "Used for yes/no questions, uncertainty and non-final items in a list.",
      },
    ],
    workedExample: {
      problem: "Which syllable is stressed in the verb 'permit' (to allow)?",
      diagram: stressTable(false),
      steps: [
        "Decide whether 'permit' is used as a noun or a verb. Here it is a verb.",
        "Look at the pattern in the table: verbs of this kind are stressed on the second syllable.",
        "So the verb is said perMIT, with the loud syllable at the end.",
      ],
      answer: "The second syllable: perMIT.",
    },
    commonMistakes: [
      "Stressing every word equally, which makes speech sound flat and robotic",
      "Using a rising tone on every sentence, so statements sound like questions",
      "Stressing the first syllable of a verb such as 'reCORD', which changes it to a noun sound",
    ],
    realLifeLink:
      "In debates, news reading and interviews, your tone shows whether you are certain, doubtful or sarcastic. Examiners in oral skills also listen for correct stress and intonation.",
    diagrams: [stressTable(false), intonationTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Noun-verb stress",
      statement:
        "In many two-syllable words, nouns take stress on the first syllable and verbs on the second.",
    },
    {
      kind: "principle",
      title: "Stress and meaning",
      statement:
        "The word you stress in a sentence signals what you want the listener to notice.",
    },
  ],
  questions: [
    mc(
      "eng10-inton-1",
      "foundation",
      "In the noun 'present' (a gift), which syllable is stressed?",
      ["The first syllable", "The second syllable", "Both equally", "Neither"],
      0,
      "Nouns of this type are stressed on the first syllable: PREsent.",
    ),
    mc(
      "eng10-inton-2",
      "foundation",
      "Which sentence normally ends with a falling tone?",
      [
        "Are you coming to the match?",
        "We bought maize, beans...",
        "I live in Kisii.",
        "Could you say that again?",
      ],
      2,
      "A plain statement ends with a falling tone. The others are yes/no questions or an unfinished list.",
    ),
    mc(
      "eng10-inton-3",
      "standard",
      "Use the table. Where is the stress in the verb 'record' (to record a song)?",
      [
        "On the first syllable: REcord",
        "On the second syllable: reCORD",
        "On both syllables equally",
        "There is no stress",
      ],
      1,
      "The verb form is stressed on the second syllable: reCORD.",
      stressTable(true),
    ),
    mc(
      "eng10-inton-4",
      "standard",
      "Read the dialogue. Which word in Mercy's reply carries the main sentence stress?",
      ["took", "blue", "Otieno", "bag"],
      1,
      "Mercy corrects the colour, so the word that carries the new information, 'blue', takes the main stress.",
      passage(
        "dialogue",
        [
          "Wekesa: Did Otieno take the red bag?",
          "Mercy: No, Otieno took the [BLUE] bag.",
        ],
        { title: "Correcting information" },
      ),
    ),
    tx(
      "eng10-inton-5",
      "standard",
      "The verb 'permit' (to allow) is stressed on which syllable? Write the syllable position.",
      [
        "second",
        "the second",
        "second syllable",
        "the second syllable",
        "2nd",
        "last",
        "mit",
        "MIT",
      ],
      "second syllable",
      "Verbs of this type are stressed on the second syllable: perMIT.",
      stressTable(false),
    ),
    mc(
      "eng10-inton-6",
      "advanced",
      "The head girl says: 'You will attend the debate, won't you?' with a falling tone on 'won't you'. What does the tone show?",
      [
        "She is completely unsure and wants information",
        "She is angry and is refusing the request",
        "She is asking a polite yes/no question about the time",
        "She expects the listener to agree and is almost certain",
      ],
      3,
      "A falling tone on a tag question shows that the speaker expects agreement. A rising tone would show real doubt.",
      intonationTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Listening comprehension and note-taking                         */
/* ------------------------------------------------------------------ */

const talk = passage(
  "prose",
  [
    "Good morning, everyone. Today I will talk about sand dams in Kitui County.",
    "First, what is a sand dam? It is a concrete wall built across a seasonal river. When the rains come, the river carries sand and water. The sand settles behind the wall, and the water fills the spaces between the grains.",
    "Second, why is this useful? Water stored in sand does not evaporate quickly, and it stays clean because the sand filters it. A farmer can dig a scoop hole and draw water even in the dry months.",
    "Third, the cost. A community can build one dam in about four months, using local labour, stones and cement.",
    "Finally, I urge you to start a similar project in your own village. Thank you.",
  ],
  { title: "A talk read aloud: Sand dams in Kitui" },
);

const listening = makeConcept({
  slug: "e10-listening-notes",
  title: "Listening comprehension and note-taking",
  summary:
    "Listen for main ideas, details and attitude, and make clear notes with keywords and abbreviations.",
  lesson: {
    objectives: [
      "Identify the main idea, supporting details and purpose of a spoken text",
      "Use keywords, abbreviations and signpost words to take notes",
      "Make inferences about a speaker's attitude from what is said",
    ],
    explanation: [
      "Listening is an active skill. You must follow the speaker's ideas while you decide which ones matter. Before the talk begins, find out the topic and the purpose, such as to inform, to persuade or to entertain. During the talk, listen for the main idea first, then for supporting details such as numbers, names, reasons and examples.",
      "Speakers give signals called signposts. Words like first, second, however, for example and in conclusion tell you that a new point, a contrast, an example or a summary is coming. Learning to hear these words helps you organise your notes, because each signpost usually begins a new line.",
      "Good notes are short. Write keywords, not whole sentences, and use abbreviations and symbols: e.g. for example, i.e. that is, an arrow for cause and effect, approx. for approximately. Leave space so that you can add details later. Never stop writing to think about spelling, because the speaker will move on.",
      "After listening, review your notes at once. Fill gaps, underline the main points and check that you could explain the talk to a friend. In KCSE-style tasks you may then answer questions on details, meaning and the speaker's attitude. Listen to the way things are said, for example a firm, urgent or humorous tone, because it can reveal the speaker's feelings.",
    ],
    keyFacts: [
      {
        title: "Main idea first",
        statement:
          "Decide what the whole talk is about before you note small details.",
      },
      {
        title: "Signposts",
        statement:
          "Words such as first, however and finally show the structure of a talk.",
      },
      {
        title: "Keywords",
        statement:
          "Write only the words that carry meaning and use abbreviations.",
      },
      {
        title: "Review",
        statement: "Complete and check your notes immediately after listening.",
      },
    ],
    workedExample: {
      problem: "From the talk on sand dams, make a note for the second point.",
      diagram: talk,
      steps: [
        "Find the signpost: 'Second, why is this useful?' starts the point.",
        "Pick keywords: water in sand, little evaporation, clean (filtered), scoop hole in dry months.",
        "Write the note in short form.",
      ],
      answer:
        "2. Usefulness: water in sand - less evaporation, filtered clean, scoop hole in dry months.",
    },
    commonMistakes: [
      "Trying to write every word and missing the next point",
      "Writing notes in long sentences with no abbreviations",
      "Ignoring signpost words, so the notes have no clear order",
    ],
    realLifeLink:
      "You listen and take notes in class, at assemblies, at barazas and during radio news. Those who can record the key points quickly learn faster and revise better.",
    diagrams: [notesFlow(false), abbreviationTable],
  },
  principles: [
    {
      kind: "principle",
      title: "Active listening",
      statement:
        "A good listener predicts, selects and records the important information.",
    },
    {
      kind: "convention",
      title: "Note-taking",
      statement:
        "Notes use keywords, abbreviations and clear headings instead of full sentences.",
    },
  ],
  questions: [
    mc(
      "eng10-listen-1",
      "foundation",
      "When taking notes during a talk, what should you write?",
      [
        "Every word the speaker says",
        "Keywords and main points",
        "Only the speaker's name",
        "Only the last sentence",
      ],
      1,
      "Notes should contain keywords and main points, not every word.",
    ),
    mc(
      "eng10-listen-2",
      "foundation",
      "In note-taking, what does the abbreviation 'e.g.' stand for?",
      ["for example", "that is", "and so on", "approximately"],
      0,
      "'e.g.' means for example.",
    ),
    mc(
      "eng10-listen-3",
      "standard",
      "The chart shows a note-taking routine. What is the missing step?",
      [
        "Write key words only",
        "Copy the speaker's sentences exactly",
        "Stop listening and think",
        "Draw pictures for the whole talk",
      ],
      0,
      "During the talk you write key words only, so that you can keep listening.",
      notesFlow(true),
    ),
    mc(
      "eng10-listen-4",
      "standard",
      "What is the main idea of the talk?",
      [
        "The history of Kitui County",
        "How sand dams store clean water and why communities should build them",
        "How to cook food during dry months",
        "Why concrete is better than stone",
      ],
      1,
      "The speaker explains what sand dams are, why they help and what they cost, then urges listeners to build them.",
      talk,
    ),
    tx(
      "eng10-listen-5",
      "standard",
      "According to the talk, where is the water stored in a sand dam? Answer in one or two words.",
      [
        "in the sand",
        "in sand",
        "sand",
        "the sand",
        "inside the sand",
        "in the sand behind the wall",
      ],
      "in the sand",
      "The sand settles behind the wall and the water fills the spaces between the grains.",
      talk,
    ),
    mc(
      "eng10-listen-6",
      "advanced",
      "Which set of notes best records the speaker's third point?",
      [
        "3. Cost: 1 dam approx. 4 months; local labour, stones, cement",
        "3. A community can build one dam and so everyone in Kitui is rich",
        "3. Sand filters water => clean; scoop holes",
        "3. Finally - start a project; thank you",
      ],
      0,
      "The third point is about cost: about four months and local labour, stones and cement. The other notes record different points.",
      talk,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Public speaking and presentations                               */
/* ------------------------------------------------------------------ */

const presentations = makeConcept({
  slug: "e10-presentations",
  title: "Public speaking and presentations",
  summary:
    "Plan, structure and deliver a clear presentation with confident voice and body language.",
  lesson: {
    objectives: [
      "Plan a presentation for a particular audience and purpose",
      "Structure a talk with an opening, a body and a closing",
      "Use voice, pauses, eye contact and visual aids effectively",
    ],
    explanation: [
      "A good presentation begins long before you speak. First ask who your audience is and what they need: classmates, parents or a panel of judges. Then decide your purpose, whether to inform, persuade or entertain. A talk on school fees to parents will be formal and serious; a talk on a school trip to classmates can be lighter.",
      "Structure keeps your audience with you. The opening must catch attention, for example with a surprising fact, a question or a short story, and then state the topic. The body has three or four main points, each with a reason or example, joined with signposts such as firstly, in addition and however. The closing summarises the main message and ends with a clear call to action or a memorable sentence.",
      "Delivery matters as much as content. Speak slowly enough to be understood, and loud enough for the back row. Vary your pitch to avoid a monotone. Use deliberate pauses before and after key points. Make eye contact with different parts of the room, stand upright and use natural gestures. Do not read from your paper; use brief notes instead.",
      "Visual aids such as charts and posters should support, not replace, the speaker. Use few words, large letters and clear pictures. Always practise aloud, ideally with a timer and a friend who gives feedback. Nervousness is normal; deep breathing and thorough preparation are the best remedies.",
    ],
    keyFacts: [
      {
        title: "Structure",
        statement:
          "Opening that grabs attention, body with main points, closing with a clear message.",
      },
      { title: "Voice", statement: "Control pace, volume, pitch and pause." },
      {
        title: "Body language",
        statement:
          "Eye contact, upright posture and natural gestures build trust.",
      },
      {
        title: "Visual aids",
        statement: "Keep them simple and use them to support the speech.",
      },
    ],
    workedExample: {
      problem: "Plan an opening for a talk to Form 2 students on clean water.",
      diagram: presentationFlow(false),
      steps: [
        "Audience: students who may have walked far to fetch water, so the topic is close to them.",
        "Hook: ask them to raise a hand if they have walked more than five kilometres for water.",
        "State the topic: clean water for every home.",
      ],
      answer:
        "Open with an audience-involving question, then state the topic: clean water for every home.",
    },
    commonMistakes: [
      "Reading the whole speech from paper without looking up",
      "Speaking too fast when nervous, so the audience cannot follow",
      "Putting long paragraphs of text on a poster and then reading it word for word",
    ],
    realLifeLink:
      "Class presentations, debates, school assembly speeches, interviews and later business meetings all need these skills.",
    diagrams: [
      presentationFlow(false),
      deliveryTable,
      img(
        LANG_IMG.debate,
        "Students taking part in a school debate in front of an audience",
        "A debate hall: the audience, the speaker and the timekeeper.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Audience first",
      statement:
        "Choose content, language and tone to suit the audience and purpose.",
    },
    {
      kind: "convention",
      title: "Three-part structure",
      statement: "A talk has an opening, a body and a closing.",
    },
  ],
  questions: [
    mc(
      "eng10-pres-1",
      "foundation",
      "What is the main job of the opening of a speech?",
      [
        "To catch the audience's attention and introduce the topic",
        "To thank the teacher for the break",
        "To list every fact you know",
        "To apologise for being nervous",
      ],
      0,
      "The opening must hook the audience and introduce the topic.",
    ),
    mc(
      "eng10-pres-2",
      "foundation",
      "Why should a speaker make eye contact with the audience?",
      [
        "To read the notes faster",
        "To build trust and show confidence",
        "To avoid speaking loudly",
        "To hide a mistake",
      ],
      1,
      "Eye contact makes listeners feel included and shows confidence.",
    ),
    mc(
      "eng10-pres-3",
      "standard",
      "The chart shows how to prepare. What is the missing step?",
      [
        "Practise aloud",
        "Memorise every word silently",
        "Wait for the audience to arrive",
        "Delete the plan",
      ],
      0,
      "Speakers rehearse aloud with a timer before they deliver the talk.",
      presentationFlow(true),
    ),
    mc(
      "eng10-pres-4",
      "standard",
      "Which technique does the speaker use in this opening?",
      [
        "Reading a poem",
        "Involving the audience with a direct request",
        "Telling a joke about the teacher",
        "Giving a long definition",
      ],
      1,
      "The speaker asks the listeners to raise their hands, which involves them straight away.",
      passage(
        "prose",
        [
          "Put up your hand if you have ever walked more than five kilometres to fetch water. Look around this hall. Plenty of hands in the air, aren't there?",
          "That is why my topic today is clean water for every Kenyan home.",
        ],
        { title: "Opening of a speech" },
      ),
    ),
    tx(
      "eng10-pres-5",
      "standard",
      "Write the word for the deliberate moment of silence a speaker uses before or after an important point.",
      ["pause", "a pause", "pausing", "dramatic pause", "a dramatic pause"],
      "pause",
      "A planned pause gives listeners time to think and adds weight to the point.",
      deliveryTable,
    ),
    mc(
      "eng10-pres-6",
      "advanced",
      "A speaker faces the board and reads slides word for word in a quiet voice. Which advice would improve the presentation most?",
      [
        "Add more words to every slide",
        "Speak faster so that the talk ends sooner",
        "Face the audience, use brief notes, speak with a varied voice and keep slides to a few words",
        "Stand still and avoid looking at anyone",
      ],
      2,
      "The speaker needs eye contact, a clear varied voice and simpler slides that support the talk rather than replace it.",
      deliveryTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Negotiation and conversational etiquette                        */
/* ------------------------------------------------------------------ */

const negotiationDialogue = passage(
  "dialogue",
  [
    "Mercy (chair): We have 12,000 shillings for the trip. Otieno wants Nakuru and Halima prefers Mombasa.",
    "Otieno: I understand that Mombasa is exciting, but the bus fare alone would use most of the money.",
    "Halima: I see your point. [What if] we go to Naivasha instead? It is cheaper than Mombasa and has more to see than Nakuru.",
    "Otieno: That sounds fair. Could we also ask each student to add 200 shillings?",
    "Mercy: Let us agree on Naivasha and the extra contribution. Halima will present the plan to the principal.",
  ],
  { title: "A class committee negotiates" },
);

const negotiation = makeConcept({
  slug: "e10-negotiation",
  title: "Negotiation and conversational etiquette",
  summary:
    "Take turns, listen actively, disagree politely and reach a compromise in formal discussion.",
  lesson: {
    objectives: [
      "Use polite language to interrupt, agree, disagree and make a compromise",
      "Show active listening and take turns in discussion",
      "Adapt register to formal and informal situations",
    ],
    explanation: [
      "Negotiation is a conversation in which people with different wants try to reach an agreement. It happens in school committees, families, businesses and between countries. Successful negotiators do not try to win every point. They try to find a result that all sides can accept, which is called a compromise.",
      "Etiquette is the set of polite rules for conversation. Wait for your turn and do not talk over others. If you must interrupt, use a polite phrase such as 'Excuse me, may I add something?' Show active listening by facing the speaker, nodding, and repeating the main idea in your own words: 'If I understand you correctly, you want to cut the cost.' This shows respect and prevents misunderstandings.",
      "When you disagree, attack the idea, not the person. Start by recognising the other view, then state your reason: 'I understand your concern, however the cost would be too high.' Offer alternatives with phrases such as 'What if we...?' or 'Could we meet halfway by...?'. Soft words like perhaps, might and could make suggestions less harsh than commands.",
      "Register is the level of formality. With elders, teachers or a panel we use formal language: full sentences, titles and no slang. With close friends we may be informal. In a school meeting, the chair directs the discussion, speakers address the chair, and everyone follows the rules of order. Your tone, volume and body language should also match the situation.",
    ],
    keyFacts: [
      {
        title: "Compromise",
        statement:
          "Each side gives up something so that all can accept the result.",
      },
      {
        title: "Active listening",
        statement: "Face the speaker, nod and paraphrase what you heard.",
      },
      {
        title: "Polite disagreement",
        statement: "Acknowledge the other view, then give your reason.",
      },
      {
        title: "Register",
        statement: "Match your language to the audience and the occasion.",
      },
    ],
    workedExample: {
      problem:
        "A classmate proposes a 3,000-shilling contribution per student, which you think is too high. Respond politely.",
      diagram: responseChart(false),
      steps: [
        "Do you agree completely? No.",
        "Can you agree in part? Yes, you agree that more money is needed.",
        "Suggest a compromise and give a reason.",
      ],
      answer:
        "I see your point that we need more money. However, 3,000 shillings is high for many families. What if we ask for 1,500 and hold a small fundraiser?",
    },
    commonMistakes: [
      "Interrupting without a polite phrase",
      "Saying 'You are wrong' instead of explaining your reason",
      "Using slang and very casual language in a formal meeting",
    ],
    realLifeLink:
      "Student councils, group projects, family decisions and job interviews are all negotiations. Calm, respectful speakers are listened to and usually get better results.",
    diagrams: [
      responseChart(false),
      phraseTable,
      img(
        LANG_IMG.meeting,
        "Senior school students in a formal meeting taking minutes",
        "A formal meeting follows rules of order.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Mutual respect",
      statement:
        "Good negotiation keeps the discussion on ideas and respects every speaker's turn.",
    },
    {
      kind: "definition",
      title: "Compromise",
      statement:
        "A compromise is an agreement in which each side gives up something.",
    },
  ],
  questions: [
    mc(
      "eng10-neg-1",
      "foundation",
      "Which is the most polite way to join a discussion?",
      [
        "Be quiet, I am talking now.",
        "Excuse me, may I add something?",
        "You are wrong.",
        "Stop talking.",
      ],
      1,
      "A polite request to speak respects the person who is talking.",
    ),
    mc(
      "eng10-neg-2",
      "foundation",
      "Which action shows active listening?",
      [
        "Looking at your phone",
        "Finishing the speaker's sentences",
        "Nodding and repeating the main idea in your own words",
        "Whispering to a friend",
      ],
      2,
      "Paraphrasing and nodding show that you are paying attention.",
    ),
    mc(
      "eng10-neg-3",
      "standard",
      "The chart shows how to respond to a proposal. What is the missing result when you can agree in part?",
      [
        "Suggest a compromise",
        "Leave the meeting",
        "Ignore the proposal",
        "Repeat your first demand",
      ],
      0,
      "When you agree in part, the best response is to suggest a compromise.",
      responseChart(true),
    ),
    mc(
      "eng10-neg-4",
      "standard",
      "Which highlighted phrase in the dialogue is used to suggest a compromise?",
      ["What if", "I see your point", "That sounds fair", "Let us agree"],
      0,
      "Halima says 'What if we go to Naivasha instead?' to offer a middle option.",
      negotiationDialogue,
    ),
    tx(
      "eng10-neg-5",
      "standard",
      "Write the word for an agreement in which each side gives up something.",
      ["compromise", "a compromise"],
      "compromise",
      "A compromise is an agreement in which each side makes concessions.",
      negotiationDialogue,
    ),
    mc(
      "eng10-neg-6",
      "advanced",
      "A club member proposes that every student pays 5,000 shillings for a party. Which reply is best?",
      [
        "That is the silliest idea I have ever heard.",
        "I understand you want a good party; however, 5,000 shillings is too much for many families. What if we ask for 1,000 and organise a fundraiser?",
        "No. We will not discuss it.",
        "Whatever. Do what you want.",
      ],
      1,
      "The best reply recognises the idea, gives a reason and offers a compromise, all in respectful language.",
      phraseTable,
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const listeningSpeaking10: StrandSeed = {
  slug: "listening-and-speaking",
  title: "Listening and Speaking",
  subStrands: [
    {
      slug: "pronunciation-and-listening",
      title: "Pronunciation and listening",
      description:
        "Stress, intonation and meaning; listening comprehension and note-taking.",
      concepts: [intonation, listening],
    },
    {
      slug: "speaking-skills",
      title: "Speaking skills",
      description:
        "Public speaking and presentations; negotiation and conversational etiquette.",
      concepts: [presentations, negotiation],
    },
  ],
};
