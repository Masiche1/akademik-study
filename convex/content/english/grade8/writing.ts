import type { Answer } from "../../../schema/content.ts";
import type { Diagram } from "../../../schema/diagram.ts";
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

/* KICD Grade 8 English, strand: Writing.
 * Sub-strands: functional writing; creative writing. */

type Level = "foundation" | "standard";

/** One-mark question. */
const qa = (
  key: string,
  difficulty: Level,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty,
    prompt,
    answer,
    finalAnswer,
    steps: [s(finalAnswer, reason, "B1")],
    ...(diagram ? { diagram } : {}),
  });

/** Two-mark advanced question. */
const qb = (
  key: string,
  prompt: string,
  answer: Answer,
  finalAnswer: string,
  method: [string, string],
  reason: string,
  diagram?: Diagram,
) =>
  vq({
    key,
    difficulty: "advanced",
    prompt,
    answer,
    finalAnswer,
    steps: [s(method[0], method[1], "M1"), s(finalAnswer, reason, "A1")],
    ...(diagram ? { diagram } : {}),
  });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const invitationCard = passage(
  "notice",
  [
    "YOU ARE INVITED",
    "to the Graduation Party of Grace Wanjiru",
    "Date: Saturday, 12th December 2026",
    "Time: 2:00 p.m.",
    "Venue: Mwangaza Primary School Hall, Nyeri",
    "Dress code: Smart casual",
    "R.S.V.P. Mrs Njeri Kamau, 0712 000 000, by 5th December",
  ],
  { title: "Invitation card", source: "Original card" },
);

const replyAcceptance = passage(
  "letter",
  [
    "P.O. Box 45,\nNyeri.\n3rd December 2026",
    "Dear Mrs Kamau,",
    "Thank you for inviting me to Grace's graduation party on Saturday, 12th December. I am delighted to accept and will arrive at the school hall by 2:00 p.m.",
    "Please congratulate Grace on my behalf.",
    "Yours sincerely,",
    "Peter Otieno",
  ],
  { title: "Reply accepting an invitation" },
);

const invitationParts = (missing: boolean) =>
  table(
    ["Part of the card", "What it tells the guest", "Example"],
    [
      ["Heading", "That the writer is inviting you", "You are invited"],
      ["Event", "The occasion", "Graduation party"],
      [
        "Date and time",
        "When it will take place",
        "Saturday, 12th December, 2:00 p.m.",
      ],
      [
        "Venue",
        "Where it will take place",
        missing ? "?" : "Mwangaza Primary School Hall",
      ],
      [
        "R.S.V.P.",
        "Who to reply to, and by when",
        "Mrs Njeri Kamau, by 5th December",
      ],
    ],
    "Parts of an invitation card",
  );

const formalLetter = passage(
  "letter",
  [
    "Mwangaza Secondary School,\nP.O. Box 120,\nNyeri.\n14th March 2026",
    "The Manager,\nKirinyaga Dairy Cooperative,\nP.O. Box 88,\nKerugoya.",
    "Dear Sir or Madam,",
    "REQUEST FOR A VISIT TO YOUR DAIRY",
    "I am writing on behalf of the Agriculture Club to request permission to visit your dairy on Friday, 27th March 2026. Forty members of Grade 8 would like to learn how milk is processed.",
    "We shall arrive at 9:00 a.m. and leave at noon, accompanied by two teachers. We shall follow all your safety rules.",
    "I would be grateful if you could reply by 20th March. Thank you for your kind consideration.",
    "Yours faithfully,",
    "Mercy Chebet\nClub Chairperson",
  ],
  { title: "A formal letter of request" },
);

const formalLetterParts = (missing: boolean) =>
  flow(
    "Layout of a formal letter",
    [
      [
        "Sender's address and date",
        "Write your address and the date at the top right.",
        "house",
      ],
      [
        "Receiver's address",
        "Write the title and address of the person you are writing to, on the left.",
        "people",
      ],
      [
        "Salutation",
        "Greet the person: Dear Sir or Madam, or Dear Mr Mwangi.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Subject heading",
            "A short heading in capital letters that states the purpose of the letter.",
            "search",
          ],
      [
        "Body",
        "Paragraphs explaining the request, giving reasons and details.",
        "layers",
      ],
      [
        "Closing",
        "Yours faithfully (Dear Sir or Madam) or Yours sincerely (named person), then your name.",
        "check",
      ],
    ],
    { caption: "A formal letter has fixed parts in a fixed order." },
  );

const closingTable = table(
  ["Salutation", "Complimentary close"],
  [
    ["Dear Sir / Dear Madam / Dear Sir or Madam", "Yours faithfully"],
    ["Dear Mr Mwangi / Dear Mrs Akinyi", "Yours sincerely"],
    ["Dear Grace (friend)", "Yours, or Your friend"],
  ],
  "Matching salutations and closings",
);

const dialoguePassage = passage(
  "dialogue",
  [
    "Teacher: Good morning, class. Who can tell me why we plant trees?",
    "Kamau: Trees give us shade and fresh air.",
    "Teacher: Very good, Kamau. Anyone else?",
    "Wanjiru: They also stop soil from being washed away.",
  ],
  { title: "A classroom conversation" },
);

const dialogueRules = table(
  ["Rule", "Wrong", "Right"],
  [
    [
      "Put the spoken words in quotation marks",
      "Mum said we are late.",
      'Mum said, "We are late."',
    ],
    [
      "Begin the speech with a capital letter",
      'She said, "come here."',
      'She said, "Come here."',
    ],
    [
      "Start a new line for each new speaker",
      "One paragraph with two speakers",
      "A new paragraph each time the speaker changes",
    ],
    [
      "Put a comma before the opening quotation",
      'He said "Hello."',
      'He said, "Hello."',
    ],
  ],
  "Rules for writing dialogue",
);

const marketPassage = passage(
  "prose",
  [
    "Gikomba market wakes before the sun. The air is [thick] with the smell of roasted maize and ripe mangoes. Traders [shout] their prices over the [rumble] of handcarts, and the bright red tomatoes are piled like small mountains on gunny sacks.",
  ],
  { title: "Market morning", source: "Original passage" },
);

const sensesTable = (missing: boolean) =>
  table(
    ["Sense", "What to describe", "Example"],
    [
      [
        "Sight",
        "Colours, shapes, size",
        "bright red tomatoes piled like mountains",
      ],
      [
        "Sound",
        "Noises, voices",
        "traders shouting over the rumble of handcarts",
      ],
      ["Smell", "Pleasant or bad smells", "the smell of roasted maize"],
      [
        "Taste",
        "Flavours",
        missing ? "?" : "the sweet, sticky juice of a ripe mango",
      ],
      ["Touch", "Texture, temperature", "the rough gunny sacks"],
    ],
    "Using the five senses",
  );

const descriptionPlanFlow = flow(
  "Planning a descriptive composition",
  [
    [
      "Choose your subject",
      "Decide the place, person or event: for example, a busy market.",
      "search",
    ],
    [
      "Brainstorm details",
      "List what you see, hear, smell, taste and feel.",
      "eye",
    ],
    [
      "Organise the details",
      "Decide an order: near to far, or morning to evening.",
      "layers",
    ],
    [
      "Write with strong words",
      "Use adjectives, adverbs, similes and metaphors.",
      "bulb",
    ],
    [
      "Check your work",
      "Read it again and correct spelling, punctuation and grammar.",
      "check",
    ],
  ],
  { caption: "Plan first, so that the description has a clear order." },
);

/* ------------------------------------------------------------------ */
/* 1. Invitation cards and replies                                    */
/* ------------------------------------------------------------------ */

const invitations = makeConcept({
  slug: "e8-invitation-cards-replies",
  title: "Invitation cards and replies",
  summary:
    "Write an invitation card with all the facts a guest needs, and reply to it by accepting or declining politely.",
  lesson: {
    objectives: [
      "Name the parts of an invitation card",
      "Write a clear invitation for a school or family event",
      "Write a polite reply that accepts or declines an invitation",
    ],
    explanation: [
      "An invitation is a written request asking someone to come to an event such as a wedding, a graduation party, a school open day or a birthday. A good invitation is short, clear and polite. The guest should be able to see at once what the event is, when and where it will be, and how to reply.",
      "An invitation card has these parts: a heading such as 'You are invited', the name of the host, the event, the date and time, the venue, any special instructions (for example the dress code), and the R.S.V.P. R.S.V.P. comes from French and means 'please reply'. It names the person to reply to and the final date for replying. Write the date and time carefully, and spell names correctly.",
      "A reply to an invitation is a short letter. If you accept, thank the host, say that you will come and repeat the date and time. If you decline, thank the host, give a short, polite reason and say that you are sorry you cannot come. Use a friendly but respectful tone. Begin with the address and date, then 'Dear ...', and close with 'Yours sincerely' and your name.",
      "Invitation language is polite and formal: 'You are cordially invited', 'We would be delighted to have you join us'. Use complete, simple sentences in a reply. Avoid slang or short forms such as 'u' and 'pls'. Read your card again to make sure that no important detail, such as the venue, has been left out.",
    ],
    keyFacts: [
      {
        title: "Parts of a card",
        statement:
          "Heading, host, event, date, time, venue, instructions and R.S.V.P.",
      },
      {
        title: "R.S.V.P.",
        statement: "Means 'please reply'. Give a name, contact and date.",
      },
      {
        title: "Accepting",
        statement: "Thank, accept and confirm the date and time.",
      },
      {
        title: "Declining",
        statement: "Thank, give a polite reason and express regret.",
      },
    ],
    workedExample: {
      problem: "Read the card. What must a guest do by 5th December?",
      diagram: invitationCard,
      steps: [
        "Find the R.S.V.P. line at the end of the card.",
        "It says 'Mrs Njeri Kamau, 0712 000 000, by 5th December'.",
        "So the guest must reply to Mrs Kamau by that date.",
      ],
      answer: "Reply to Mrs Njeri Kamau (say if you will come).",
    },
    commonMistakes: [
      "Leaving out the venue, the time or the R.S.V.P. details",
      "Writing a reply that does not say clearly whether you will come",
      "Using slang or text-message spellings in a formal invitation or reply",
    ],
    realLifeLink:
      "Families send invitation cards for weddings, harambee events and birthdays, and schools send them for open days and prize-giving.",
    diagrams: [invitationCard, invitationParts(false), replyAcceptance],
  },
  principles: [
    {
      kind: "convention",
      title: "Complete invitation",
      statement:
        "An invitation must state the event, date, time, venue and how to reply.",
    },
    {
      kind: "convention",
      title: "Polite reply",
      statement: "A reply thanks the host and clearly accepts or declines.",
    },
  ],
  questions: [
    qa(
      "eng8-inv-1",
      "foundation",
      "What does R.S.V.P. mean?",
      mcq(
        [
          "Please reply",
          "Please come early",
          "Please bring a gift",
          "Please dress smartly",
        ],
        0,
      ),
      "Please reply",
      "R.S.V.P. asks the guest to reply to the host.",
    ),
    qa(
      "eng8-inv-2",
      "foundation",
      "Read the card. Where will the party be held?",
      mcq(
        [
          "Nyeri Town Hall",
          "Mwangaza Primary School Hall",
          "Grace's home",
          "A church",
        ],
        1,
      ),
      "Mwangaza Primary School Hall",
      "The venue line gives the place.",
      invitationCard,
    ),
    qa(
      "eng8-inv-3",
      "standard",
      "Use the table. What is the missing venue?",
      mcq(
        [
          "Mwangaza Primary School Hall",
          "5th December",
          "Saturday",
          "Mrs Njeri Kamau",
        ],
        0,
      ),
      "Mwangaza Primary School Hall",
      "The venue tells where the event takes place.",
      invitationParts(true),
    ),
    qa(
      "eng8-inv-4",
      "standard",
      "Read Peter's reply. What does he do in the second paragraph?",
      mcq(
        [
          "He declines the invitation",
          "He accepts the invitation and confirms the time",
          "He asks to change the date",
          "He asks for a gift",
        ],
        1,
      ),
      "He accepts the invitation and confirms the time",
      "Peter says he is delighted to accept and will arrive at 2:00 p.m.",
      replyAcceptance,
    ),
    qa(
      "eng8-inv-5",
      "standard",
      "Which sentence is the best way to decline an invitation politely?",
      mcq(
        [
          "I will not come, I am busy.",
          "Thank you for inviting me, but I am sorry I cannot attend because I will be travelling that day.",
          "Pls excuse me.",
          "No way, that day is not good.",
        ],
        1,
      ),
      "Thank you for inviting me, but I am sorry I cannot attend because I will be travelling that day.",
      "It thanks the host, gives a reason and expresses regret.",
    ),
    qb(
      "eng8-inv-6",
      "A school invitation says: 'Open Day, Friday, Tana Primary School.' Which important details are missing?",
      mcq(
        [
          "The heading and the name",
          "The time and the R.S.V.P.",
          "The school and the day",
          "The event and the host",
        ],
        1,
      ),
      "The time and the R.S.V.P.",
      [
        "Compare the card with the list of parts",
        "The card has the event, day and venue.",
      ],
      "It does not say what time the day starts, or who to reply to and by when.",
      invitationParts(false),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. The formal letter of request                                    */
/* ------------------------------------------------------------------ */

const formalLetterConcept = makeConcept({
  slug: "e8-formal-letter-of-request",
  title: "The formal letter of request",
  summary:
    "Write a formal letter with the correct layout, tone and closing to ask an official for permission or help.",
  lesson: {
    objectives: [
      "Name and order the parts of a formal letter",
      "Match a salutation with the correct complimentary close",
      "Write the body of a request in a polite, formal tone",
    ],
    explanation: [
      "A formal letter is written to someone we do not know well, such as a head teacher, a manager or a county officer. We write one to ask for permission, a visit, a job, or help. The tone is polite and respectful. We do not use slang, short forms or friendly chat.",
      "A formal letter has fixed parts in a fixed order. At the top right is the sender's address and the date. On the left, below it, is the receiver's title and address. Then comes the salutation (Dear Sir or Madam), a subject heading in capital letters, the body in short paragraphs, the complimentary close, and finally the writer's name and position.",
      "The body of a request letter usually has three parts. The first paragraph says why you are writing and what you are asking for. The second gives the important details, such as the date, the time, the number of people and the reason. The last paragraph thanks the reader and says when you hope to receive a reply. Keep each paragraph short and to the point.",
      "The closing must match the salutation. If you do not know the name of the person, you write Dear Sir or Madam, and close with Yours faithfully. If you use the person's name, as in Dear Mr Mwangi, close with Yours sincerely. Notice that only the first word of the close has a capital letter, and the close is followed by a comma.",
    ],
    keyFacts: [
      {
        title: "Layout",
        statement:
          "Sender's address and date, receiver's address, salutation, heading, body, close, name.",
      },
      { title: "Dear Sir or Madam", statement: "Close with Yours faithfully." },
      { title: "Dear Mr Mwangi", statement: "Close with Yours sincerely." },
      {
        title: "Tone",
        statement: "Polite and formal. No slang or short forms.",
      },
    ],
    workedExample: {
      problem: "How should a letter that begins 'Dear Sir or Madam' end?",
      diagram: closingTable,
      steps: [
        "The writer does not use the receiver's name.",
        "When the name is unknown, the close is 'Yours faithfully'.",
      ],
      answer: "Yours faithfully,",
    },
    commonMistakes: [
      "Closing with 'Yours sincerely' after 'Dear Sir or Madam'",
      "Leaving out the subject heading or the date",
      "Writing in a casual tone, with short forms such as 'u' or 'pls'",
    ],
    realLifeLink:
      "Formal letters are used to ask the head teacher for a club trip, to request a bursary, or to write to the county office for help.",
    diagrams: [formalLetterParts(false), formalLetter, closingTable],
  },
  principles: [
    {
      kind: "convention",
      title: "Matching close",
      statement:
        "Dear Sir or Madam ends with Yours faithfully; Dear + a name ends with Yours sincerely.",
    },
    {
      kind: "convention",
      title: "Subject heading",
      statement:
        "A formal letter has a short capitalised heading stating its purpose.",
    },
  ],
  questions: [
    qa(
      "eng8-fl-1",
      "foundation",
      "A letter begins 'Dear Sir or Madam'. How should it end?",
      mcq(["Yours faithfully", "Yours sincerely", "Your friend", "Bye bye"], 0),
      "Yours faithfully",
      "When the receiver's name is not used, we close with Yours faithfully.",
      closingTable,
    ),
    qa(
      "eng8-fl-2",
      "foundation",
      "A letter begins 'Dear Mr Mwangi'. Which close is correct?",
      text(["Yours sincerely", "yours sincerely", "Yours sincerely,"]),
      "Yours sincerely",
      "When the receiver's name is used, we close with Yours sincerely.",
    ),
    qa(
      "eng8-fl-3",
      "standard",
      "Use the flow chart. What is the missing part of the formal letter?",
      mcq(
        [
          "Subject heading",
          "Postscript",
          "Signature of the receiver",
          "A drawing",
        ],
        0,
      ),
      "Subject heading",
      "The subject heading comes after the salutation and before the body.",
      formalLetterParts(true),
    ),
    qa(
      "eng8-fl-4",
      "standard",
      "Read the letter. What is Mercy Chebet requesting?",
      mcq(
        [
          "A job at the dairy",
          "A visit to the dairy by Grade 8 members",
          "Free milk for the club",
          "A new school bus",
        ],
        1,
      ),
      "A visit to the dairy by Grade 8 members",
      "The body says she asks permission to visit the dairy on 27th March.",
      formalLetter,
    ),
    qa(
      "eng8-fl-5",
      "standard",
      "Read the letter. By which date does Mercy want a reply?",
      mcq(["14th March", "20th March", "27th March", "3rd April"], 1),
      "20th March",
      "The last paragraph says 'reply by 20th March'.",
      formalLetter,
    ),
    qb(
      "eng8-fl-6",
      "Which opening sentence suits the body of a formal request?",
      mcq(
        [
          "Hi, I want to come to your place.",
          "I am writing to request permission for our club to visit your dairy on 27th March.",
          "Yo! Can we visit?",
          "You must let us visit your dairy.",
        ],
        1,
      ),
      "I am writing to request permission for our club to visit your dairy on 27th March.",
      [
        "Check each sentence for tone and purpose",
        "It states the purpose, and the others are casual or rude.",
      ],
      "It is polite, formal and gives the reason for writing.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Writing dialogue                                                */
/* ------------------------------------------------------------------ */

const dialogueConcept = makeConcept({
  slug: "e8-writing-dialogue",
  title: "Writing dialogue",
  summary:
    "Write a conversation between characters using speaker labels or quotation marks, new paragraphs and correct punctuation.",
  lesson: {
    objectives: [
      "Write a play-script style dialogue with speaker names",
      "Punctuate direct speech in a story with quotation marks and commas",
      "Use dialogue to show what a character is like",
    ],
    explanation: [
      "Dialogue is the exact words that characters say to each other. It makes a story lively and tells us about the characters. There are two ways to write it. In a play script or interview, we write the speaker's name, a colon, and then the words: Teacher: Good morning, class. In a story, we use direct speech with quotation marks.",
      'In direct speech, the words spoken are put inside quotation marks, and the first word begins with a capital letter. A comma separates the speaker tag from the quotation: Mama said, "Supper is ready." The end punctuation goes inside the closing quotation mark. If the tag comes after the speech, use a comma instead of a full stop inside the quotes: "Supper is ready," said Mama.',
      "Begin a new paragraph every time the speaker changes. This helps the reader to know who is talking. Use varied tags such as asked, replied, whispered and shouted rather than always using 'said'. You can also add action: \"Come here,\" said Kamau, waving his hand.",
      "Good dialogue sounds natural and fits the character. An excited child may use short sentences and exclamations; a teacher may speak in a calm, formal way. Keep dialogue short and purposeful, and make it move the story forward. Do not write words that nobody would really say.",
    ],
    keyFacts: [
      {
        title: "Script",
        statement: "Speaker: words. No quotation marks are used.",
      },
      {
        title: "Direct speech",
        statement:
          "Use quotation marks, a capital letter and a comma before the opening quote.",
      },
      {
        title: "New speaker",
        statement: "Start a new paragraph for every new speaker.",
      },
      {
        title: "Purpose",
        statement: "Dialogue shows character and moves the story forward.",
      },
    ],
    workedExample: {
      problem: "Punctuate the speech: mum said we are late",
      diagram: dialogueRules,
      steps: [
        "Put a comma after the speaker tag: Mum said,",
        'Put the spoken words in quotation marks and start with a capital letter: "We are late."',
        "Put the full stop inside the closing quotation mark.",
      ],
      answer: 'Mum said, "We are late."',
    },
    commonMistakes: [
      "Leaving out the quotation marks around the spoken words",
      "Putting two speakers in one paragraph",
      "Putting the full stop outside the closing quotation mark",
    ],
    realLifeLink:
      "Dialogue appears in stories, plays, radio dramas and interviews, and also helps you to write conversations for school drama.",
    diagrams: [
      dialoguePassage,
      dialogueRules,
      sentenceSim(["Mama", "said,", '"Supper', "is", 'ready."'], {
        hint: "Put the sentence of direct speech in order.",
      }),
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Direct speech",
      statement:
        "Spoken words go inside quotation marks, with a comma before the opening quote.",
    },
    {
      kind: "convention",
      title: "New paragraph",
      statement: "A new speaker starts a new paragraph or line.",
    },
  ],
  questions: [
    qa(
      "eng8-dia-1",
      "foundation",
      "Which sentence is punctuated correctly?",
      mcq(
        [
          'Mum said "We are late".',
          'Mum said, "We are late."',
          "Mum said we are late.",
          'Mum, said "we are late"',
        ],
        1,
      ),
      'Mum said, "We are late."',
      "A comma follows the speaker tag, the speech begins with a capital letter and the full stop is inside the quotation mark.",
    ),
    qa(
      "eng8-dia-2",
      "foundation",
      "In a play script, what comes after the speaker's name?",
      mcq(["A colon", "A full stop", "A question mark", "A hyphen"], 0),
      "A colon",
      "A script is written as Speaker: words.",
      dialoguePassage,
    ),
    qa(
      "eng8-dia-3",
      "standard",
      "Read the dialogue. Who says that trees stop soil from being washed away?",
      mcq(["Teacher", "Kamau", "Wanjiru", "Nobody"], 2),
      "Wanjiru",
      "The last line is spoken by Wanjiru.",
      dialoguePassage,
    ),
    qa(
      "eng8-dia-4",
      "standard",
      "Use the table. What should you do each time the speaker changes?",
      mcq(
        [
          "Start a new paragraph",
          "Use capital letters only",
          "Remove the quotation marks",
          "Start a new page",
        ],
        0,
      ),
      "Start a new paragraph",
      "A new paragraph for each speaker makes the dialogue clear.",
      dialogueRules,
    ),
    qa(
      "eng8-dia-5",
      "standard",
      "Which is the correctly ordered sentence of direct speech?",
      mcq(
        [
          'Said Mama, "Supper is ready."',
          'Mama said, "Supper is ready."',
          'Mama "Supper said, is ready."',
          '"Supper Mama said, is ready."',
        ],
        1,
      ),
      'Mama said, "Supper is ready."',
      "The speaker and the verb come first, and then the quoted words.",
      sentenceSim(["Mama", "said,", '"Supper', "is", 'ready."'], {
        interactive: false,
        hideResult: true,
      }),
    ),
    qb(
      "eng8-dia-6",
      "Which sentence shows the speaker's feeling as well as the words?",
      mcq(
        [
          '"I passed!" shouted Akinyi, jumping with joy.',
          '"I passed" said Akinyi.',
          "Akinyi said that she passed.",
          "Akinyi passed.",
        ],
        0,
      ),
      '"I passed!" shouted Akinyi, jumping with joy.',
      [
        "Look for a lively tag and an action",
        "Shouted and jumping with joy show how she feels.",
      ],
      "The tag and action show excitement, and the punctuation is correct.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Descriptive composition                                         */
/* ------------------------------------------------------------------ */

const descriptive = makeConcept({
  slug: "e8-descriptive-composition",
  title: "Descriptive composition",
  summary:
    "Paint a clear picture of a place, person or event using the five senses, strong words and a clear order.",
  lesson: {
    objectives: [
      "Plan a descriptive composition before writing",
      "Use the five senses and figurative language to describe",
      "Organise a description in clear paragraphs",
    ],
    explanation: [
      "A descriptive composition paints a picture in words so that the reader can see, hear, smell, taste and feel what you describe. You may describe a place such as a market, a person such as your grandmother, or an event such as a wedding. Unlike a story, a description is not about a series of events. It is about how something looks and feels.",
      "Begin by planning. Choose your subject, list the details that you notice with each of the five senses, and decide on an order. You can describe from near to far, from top to bottom, or from morning to evening. The flow chart shows a simple planning process. A plan keeps your writing from jumping about.",
      "Use strong, exact words. Instead of 'the market was big and noisy', write 'the market throbbed with the shouts of traders and the rumble of handcarts'. Use adjectives and adverbs, and figurative language such as similes ('as bright as a flame') and metaphors ('the tomatoes were red jewels'). Avoid using too many adjectives in a row; choose the best ones.",
      "Organise the composition into paragraphs. The introduction names the subject and sets the scene. Each body paragraph describes one aspect, such as sights in one paragraph and sounds in another. The conclusion gives a final impression or feeling. Write in the present or past tense, but do not change tenses without reason.",
    ],
    keyFacts: [
      {
        title: "Five senses",
        statement:
          "Sight, sound, smell, taste and touch make a description vivid.",
      },
      {
        title: "Plan",
        statement:
          "Choose a subject, collect details, order them, write, and check.",
      },
      {
        title: "Strong words",
        statement: "Exact adjectives, verbs, similes and metaphors.",
      },
      {
        title: "Structure",
        statement: "Introduction, body paragraphs by aspect, and conclusion.",
      },
    ],
    workedExample: {
      problem:
        "Which sense is used in 'the air is thick with the smell of roasted maize'?",
      diagram: sensesTable(false),
      steps: [
        "Find the word that names what the writer notices: smell.",
        "The sense used is the sense of smell.",
      ],
      answer: "Smell",
    },
    commonMistakes: [
      "Telling a story of events instead of describing what is seen, heard and felt",
      "Using only plain words such as 'nice', 'big' and 'good'",
      "Jumping from one thing to another without a clear order",
    ],
    realLifeLink:
      "Descriptive writing is used in tourism brochures, in travel stories and in the opening of many novels.",
    diagrams: [
      img(
        LANG_IMG.market,
        "A busy Kenyan market",
        "Look closely: what can you see, hear and smell?",
      ),
      descriptionPlanFlow,
      sensesTable(false),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Show with the senses",
      statement:
        "A description uses the five senses to help the reader picture the subject.",
    },
    {
      kind: "principle",
      title: "Order",
      statement: "Arrange details in a clear order and write in paragraphs.",
    },
  ],
  questions: [
    qa(
      "eng8-desc-1",
      "foundation",
      "A descriptive composition mainly tells the reader...",
      mcq(
        [
          "What happens next in a story",
          "How something looks, sounds, smells and feels",
          "How to do a task step by step",
          "A list of rules",
        ],
        1,
      ),
      "How something looks, sounds, smells and feels",
      "A description paints a picture using the senses.",
    ),
    qa(
      "eng8-desc-2",
      "foundation",
      "Read the passage. Which sense is used in 'the smell of roasted maize'?",
      mcq(["Sight", "Smell", "Touch", "Taste"], 1),
      "Smell",
      "The smell of roasted maize is noticed with the nose.",
      marketPassage,
    ),
    qa(
      "eng8-desc-3",
      "standard",
      "Use the table. Which example is missing for the sense of taste?",
      mcq(
        [
          "the sweet, sticky juice of a ripe mango",
          "the rumble of handcarts",
          "the rough gunny sacks",
          "bright red tomatoes",
        ],
        0,
      ),
      "the sweet, sticky juice of a ripe mango",
      "Juice and sweetness are noticed by the sense of taste.",
      sensesTable(true),
    ),
    qa(
      "eng8-desc-4",
      "standard",
      "In the passage, 'the tomatoes are piled like small mountains' is an example of...",
      mcq(["a simile", "a metaphor", "a proverb", "a riddle"], 0),
      "a simile",
      "It compares tomatoes with mountains using the word like.",
      marketPassage,
    ),
    qa(
      "eng8-desc-5",
      "standard",
      "Which step of the planning flow chart comes straight after 'Brainstorm details'?",
      mcq(
        [
          "Choose your subject",
          "Organise the details",
          "Check your work",
          "Write with strong words",
        ],
        1,
      ),
      "Organise the details",
      "After collecting details we decide the order in which to present them.",
      descriptionPlanFlow,
    ),
    qb(
      "eng8-desc-6",
      "Which sentence is the best description of a market?",
      mcq(
        [
          "The market was nice and big.",
          "There were many people at the market.",
          "The market buzzed with traders who shouted prices above the smell of frying fish.",
          "I went to the market and bought things.",
        ],
        2,
      ),
      "The market buzzed with traders who shouted prices above the smell of frying fish.",
      [
        "Look for exact words and the senses",
        "Buzzed, shouted and the smell of frying fish appeal to sound and smell.",
      ],
      "The other sentences use plain words such as nice, big and many.",
      img(LANG_IMG.market, "A busy Kenyan market"),
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing8: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "functional-writing",
      title: "Functional writing",
      description:
        "Invitation cards and replies, and the formal letter of request.",
      concepts: [invitations, formalLetterConcept],
    },
    {
      slug: "creative-writing",
      title: "Creative writing",
      description: "Writing dialogue and descriptive compositions.",
      concepts: [dialogueConcept, descriptive],
    },
  ],
};
