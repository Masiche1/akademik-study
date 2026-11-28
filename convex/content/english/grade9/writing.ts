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
  table,
  text,
  vq,
} from "../../languages/_helpers.ts";

/* KICD Grade 9 English, strand: Writing.
 * Sub-strands: functional writing; creative writing. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const applicationLetter = passage(
  "letter",
  [
    "P.O. Box 214\nNyeri\n12th March 2026",
    "The Principal\nMwangaza Girls High School\nP.O. Box 90\nNyeri",
    "Dear Madam,",
    "RE: APPLICATION FOR THE POSITION OF LIBRARY ASSISTANT",
    "I am writing in response to your advertisement in the Daily Nation of 8th March 2026 for the position of Library Assistant.",
    "I completed Form Four at Kamukunji Secondary School in 2024 and obtained a mean grade of B plus. I have also served as the school librarian for two years, where I arranged books, kept records and helped younger pupils to choose stories.",
    "I am honest, hard working and good with people. I would be grateful for an opportunity to serve your school.",
    "I have enclosed copies of my certificates, and my referees are listed in the attached form.",
    "Yours faithfully,",
    "Mercy Wangari",
  ],
  { title: "An application letter" },
);

const letterPartsFlow = (missing: boolean) =>
  flow(
    "Parts of a formal application letter, in order",
    [
      [
        "Writer's address and date",
        "Write your own address at the top right, then the date below it.",
        "house",
      ],
      [
        "Receiver's address",
        "Write the name and title of the person you are writing to, and the address, on the left.",
        "people",
      ],
      [
        "Salutation",
        "Greet the receiver: Dear Sir or Madam. Use Dear Mr Kamau if you know the name.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Subject line",
            "State the purpose in capital letters, for example APPLICATION FOR THE POSITION OF CLERK.",
            "search",
          ],
      [
        "Body",
        "Introduce yourself, give your qualifications and skills, and say why you want the job.",
        "layers",
      ],
      [
        "Closing",
        "Yours faithfully if you began with Dear Sir or Madam; Yours sincerely if you used the name. Then sign and print your name.",
        "check",
      ],
    ],
    { caption: "Each part of the letter has its own place on the page." },
  );

const emailTable = (missing: boolean) =>
  table(
    ["Part of an email", "What to write"],
    [
      ["To", "The receiver's email address"],
      ["Cc", missing ? "?" : "Other people who should see a copy"],
      [
        "Subject",
        "A short phrase that tells the reader what the email is about",
      ],
      ["Greeting", "Dear Mr Njoroge, or Hello Brenda,"],
      ["Body", "Short paragraphs that state your message clearly"],
      ["Closing", "Kind regards, or Best wishes, followed by your name"],
    ],
    "The parts of an email",
  );

const formalEmail = passage(
  "letter",
  [
    "To: principal@ngongroadhigh.sc.ke\nFrom: peter.kimani@mail.com\nSubject: Request for a replacement ID card",
    "Dear Madam,",
    "I am a Form Three student in class 3 East. I lost my school ID card on Friday, 6th March, on my way home from school.",
    "I kindly request a replacement card. I have attached a police report and a recent passport photograph.",
    "Thank you for your help.",
    "Yours faithfully,",
    "Peter Kimani",
  ],
  { title: "A formal email" },
);

const writingProcessFlow = (missing: boolean) =>
  flow(
    "The writing process",
    [
      [
        "Plan",
        "Choose your topic, think about your reader, and jot down ideas and an outline.",
        "bulb",
      ],
      [
        "Draft",
        "Write your ideas in sentences and paragraphs. Do not worry about mistakes yet.",
        "hand",
      ],
      missing
        ? ["?"]
        : [
            "Revise",
            "Read your draft again. Improve the ideas, the order of paragraphs and the choice of words.",
            "search",
          ],
      [
        "Edit",
        "Correct spelling, punctuation, capital letters and grammar.",
        "check",
      ],
      [
        "Publish",
        "Write or type a clean final copy and share it with your reader.",
        "globe",
      ],
    ],
    { caption: "Writers often go back to earlier steps while they work." },
  );

const storyStructure = (missing: boolean) =>
  net(
    "The shape of a story",
    [
      [
        "beginning",
        "Beginning: introduce characters and setting",
        0.1,
        0.5,
        "house",
        "process",
      ],
      [
        "problem",
        missing ? "?" : "Problem: something goes wrong",
        0.35,
        0.5,
        "warning",
        "process",
      ],
      [
        "climax",
        "Climax: the most exciting moment",
        0.6,
        0.5,
        "zap",
        "process",
      ],
      ["ending", "Ending: the problem is solved", 0.9, 0.5, "check", "result"],
    ],
    [
      ["beginning", "problem"],
      ["problem", "climax"],
      ["climax", "ending"],
    ],
    missing
      ? []
      : [
          [
            "Beginning",
            "Tell who the story is about, where it happens and when.",
            "house",
          ],
          [
            "Problem",
            "Something changes or goes wrong, and the main character has to act.",
            "warning",
          ],
          [
            "Climax",
            "The problem reaches its most exciting or tense point.",
            "zap",
          ],
          [
            "Ending",
            "The problem is solved and the reader learns what happened to the characters.",
            "check",
          ],
        ],
    { aspect: 0.4, caption: "Most stories follow this path." },
  );

const narrativeTable = table(
  ["Feature", "Weak writing", "Strong writing"],
  [
    [
      "Opening",
      "One day I went to the shop.",
      "The first rooster had not yet crowed when Awino slipped out of the house.",
    ],
    [
      "Description",
      "The market was big.",
      "The market buzzed with bargaining voices and the smell of roasted maize.",
    ],
    [
      "Feelings",
      "She was afraid.",
      "Her knees trembled and her heart pounded like a drum.",
    ],
    ["Dialogue", "He said yes.", "'I will come,' whispered Otieno."],
  ],
  "Making a story come alive",
);

/* ------------------------------------------------------------------ */
/* 1. Application letters and forms                                   */
/* ------------------------------------------------------------------ */

const applicationLetters = makeConcept({
  slug: "e9-application-letters-forms",
  title: "Application letters and forms",
  summary:
    "An application letter asks for a job, a place or an opportunity. Learn its format, tone and the parts of a form.",
  lesson: {
    objectives: [
      "Set out an application letter in the correct format",
      "Use a polite, formal tone and match the closing to the greeting",
      "Fill in a form clearly and accurately",
    ],
    explanation: [
      "An application letter is a formal letter that asks for something: a job, a scholarship, a place in a school or a chance to join a club. Its writer must convince the reader that he or she is suitable. For this reason it should be neat, polite, honest and well organised.",
      "The layout has a fixed order. The writer's address and the date come at the top right. The receiver's title and address follow on the left. Then come the greeting (Dear Sir or Madam), a subject line in capital letters, the body, the closing and the signature. The body usually has three parts: why you are writing and where you saw the advertisement, your qualifications and experience, and a polite ending that mentions your documents and thanks the reader.",
      "Use formal language. Do not use short forms such as 'I'm' or 'don't', and avoid slang. Match the closing to the greeting: use 'Yours faithfully' with 'Dear Sir or Madam', and 'Yours sincerely' with a named person such as 'Dear Mr Kamau'. Always sign your name and print it below.",
      "Forms collect information in a fixed way. Read all instructions first. Write in block letters where asked, use black or blue ink, fill every section and write N/A if something does not apply. Dates are usually written in the order day, month, year. Check your form before you hand it in.",
    ],
    keyFacts: [
      {
        title: "Tone",
        statement: "Formal, polite and honest with no slang or short forms.",
      },
      {
        title: "Closing",
        statement:
          "Dear Sir or Madam goes with Yours faithfully. Dear Mr Kamau goes with Yours sincerely.",
      },
      {
        title: "Subject line",
        statement:
          "Write it in capital letters and state exactly what you are applying for.",
      },
    ],
    workedExample: {
      problem:
        "A letter begins 'Dear Madam,'. Which closing should the writer use?",
      diagram: letterPartsFlow(false),
      steps: [
        "The writer does not know the receiver's name, because Madam is used.",
        "When the name is not used in the greeting, close with Yours faithfully.",
      ],
      answer: "Yours faithfully",
    },
    commonMistakes: [
      "Using 'Yours sincerely' after 'Dear Sir or Madam'",
      "Forgetting the subject line or writing it in small letters",
      "Using informal language such as 'I'm dying to get the job'",
    ],
    realLifeLink:
      "When you apply for a holiday job, a bursary or a place in senior school, a clear and polite application letter helps you stand out.",
    diagrams: [applicationLetter, letterPartsFlow(false)],
  },
  principles: [
    {
      kind: "convention",
      title: "Formal letter closing",
      statement:
        "Dear Sir or Madam ends with Yours faithfully. Dear plus a name ends with Yours sincerely.",
    },
  ],
  questions: [
    vq({
      key: "eng9-apply-1",
      difficulty: "foundation",
      prompt: "A letter begins 'Dear Sir,'. Which closing is correct?",
      answer: mcq(
        ["Yours faithfully", "Yours sincerely", "Your friend", "Lots of love"],
        0,
      ),
      finalAnswer: "Yours faithfully",
      steps: [
        s(
          "Yours faithfully",
          "The name of the receiver is not used in the greeting.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-apply-2",
      difficulty: "foundation",
      prompt:
        "In an application letter, how should the subject line be written?",
      answer: mcq(
        [
          "In capital letters",
          "In small letters",
          "In brackets",
          "It should be left out",
        ],
        0,
      ),
      finalAnswer: "In capital letters",
      steps: [
        s(
          "In capital letters",
          "A subject line is written in capitals so that the purpose of the letter is clear.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-apply-3",
      difficulty: "standard",
      prompt: "Read the letter. Which position is Mercy Wangari applying for?",
      diagram: applicationLetter,
      answer: mcq(
        ["Library Assistant", "Teacher", "Principal", "Secretary"],
        0,
      ),
      finalAnswer: "Library Assistant",
      steps: [
        s(
          "Find the subject line",
          "RE: APPLICATION FOR THE POSITION OF LIBRARY ASSISTANT.",
          "M1",
        ),
        s("Library Assistant", "The first paragraph confirms it.", "A1"),
      ],
    }),
    vq({
      key: "eng9-apply-4",
      difficulty: "standard",
      prompt:
        "Use the flow chart. Which part of the letter comes just after the receiver's address?",
      diagram: letterPartsFlow(false),
      answer: mcq(
        ["The salutation (greeting)", "The body", "The signature", "The date"],
        0,
      ),
      finalAnswer: "The salutation (greeting)",
      steps: [
        s(
          "Follow the order of the chart",
          "Writer's address, receiver's address, then the salutation.",
          "M1",
        ),
        s("Salutation", "The greeting comes next.", "A1"),
      ],
    }),
    vq({
      key: "eng9-apply-5",
      difficulty: "standard",
      prompt:
        "Study the chart with one missing step. What should the missing step be?",
      diagram: letterPartsFlow(true),
      answer: mcq(["Subject line", "Postscript", "Closing", "Recipe"], 0),
      finalAnswer: "Subject line",
      steps: [
        s(
          "The step comes after the salutation and before the body",
          "It states the purpose of the letter.",
          "M1",
        ),
        s("Subject line", "It is written in capitals.", "A1"),
      ],
    }),
    vq({
      key: "eng9-apply-6",
      difficulty: "advanced",
      prompt:
        "Which sentence is most suitable for the body of an application letter?",
      answer: mcq(
        [
          "I would be grateful for an opportunity to serve your school.",
          "I'm sure I'm the best, so just give me the job.",
          "Hey, I saw your ad, and I need work.",
          "I don't have any experience but I'm cool.",
        ],
        0,
      ),
      finalAnswer:
        "I would be grateful for an opportunity to serve your school.",
      steps: [
        s(
          "A formal application needs a polite tone",
          "Slang, short forms and demands are not suitable.",
          "M1",
        ),
        s(
          "Choose the polite sentence",
          "It is respectful and avoids short forms.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Writing emails                                                  */
/* ------------------------------------------------------------------ */

const writingEmails = makeConcept({
  slug: "e9-writing-emails",
  title: "Writing emails",
  summary:
    "An email has a fixed layout and a tone that suits its reader. Learn to write clear formal and informal emails.",
  lesson: {
    objectives: [
      "Name the parts of an email",
      "Write a clear subject line and a well-organised message",
      "Choose a formal or informal tone to suit the reader",
    ],
    explanation: [
      "An email is a message sent through the internet. Like a letter, it has parts in a set order: the To box with the receiver's address, an optional Cc box for people who should receive a copy, the Subject, a greeting, the body and a closing with your name. Email addresses must be typed exactly, because one wrong letter sends the message to the wrong person.",
      "The subject line is the first thing the reader sees. It should be short and specific, such as 'Request for a replacement ID card' or 'Meeting on Friday at 10 am'. A subject such as 'Hello' or 'Important' does not tell the reader anything.",
      "Choose the tone to match your reader. A formal email to a principal or an employer uses full sentences, polite words such as 'kindly' and 'thank you', and a closing like 'Yours faithfully' or 'Kind regards'. An informal email to a friend can be relaxed: 'Hi Brenda' and 'See you soon'. Even in informal emails, avoid texting short forms such as 'u' for 'you'.",
      "Keep emails short and organised. Put the main point in the first paragraph, give details next, and say what you want the reader to do. If you attach a file, say so in the message: 'I have attached my report.' Before you press Send, check the address, the subject, the spelling and the attachment.",
    ],
    keyFacts: [
      {
        title: "Subject",
        statement:
          "A short, specific phrase that tells the reader what the email is about.",
      },
      {
        title: "Cc",
        statement: "Cc sends a copy to other people who need to know.",
      },
      {
        title: "Tone",
        statement:
          "Formal for principals and employers; relaxed but correct for friends.",
      },
    ],
    workedExample: {
      problem:
        "Which subject line is best for an email asking the principal for a replacement ID card?",
      diagram: emailTable(false),
      steps: [
        "A subject must be short and tell the reader the purpose.",
        "'Request for a replacement ID card' says exactly what is wanted.",
      ],
      answer: "Request for a replacement ID card",
    },
    commonMistakes: [
      "Leaving the subject line blank or writing only 'Hello'",
      "Writing a formal email in text-message style",
      "Forgetting to mention or attach the file that you promise",
    ],
    realLifeLink:
      "Schools, colleges and employers in Kenya increasingly use email for applications, notices and results, so a good email shows you are ready.",
    diagrams: [emailTable(false), formalEmail],
  },
  principles: [
    {
      kind: "convention",
      title: "Email tone",
      statement:
        "Match the language of an email to the reader: formal for officials, relaxed but correct for friends.",
    },
  ],
  questions: [
    vq({
      key: "eng9-email-1",
      difficulty: "foundation",
      prompt: "Which box in an email is for the main topic in a few words?",
      answer: mcq(["Subject", "To", "Cc", "Attachment"], 0),
      finalAnswer: "Subject",
      steps: [
        s(
          "Subject",
          "The subject line tells the reader what the message is about.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-email-2",
      difficulty: "foundation",
      prompt:
        "Which closing is most suitable for an email to your school principal?",
      answer: mcq(["Yours faithfully", "See ya", "Bye bye", "Cheers mate"], 0),
      finalAnswer: "Yours faithfully",
      steps: [
        s("Yours faithfully", "A principal is addressed formally.", "B1"),
      ],
    }),
    vq({
      key: "eng9-email-3",
      difficulty: "standard",
      prompt: "Use the table. What is the Cc box used for?",
      diagram: emailTable(true),
      answer: mcq(
        [
          "Sending a copy to other people who should see it",
          "Writing the subject",
          "Attaching a photo",
          "Typing the closing",
        ],
        0,
      ),
      finalAnswer: "Sending a copy to other people who should see it",
      steps: [
        s("Sending a copy to other people", "Cc means carbon copy.", "B1"),
      ],
    }),
    vq({
      key: "eng9-email-4",
      difficulty: "standard",
      prompt: "Read the email. What does Peter Kimani want from the principal?",
      diagram: formalEmail,
      answer: mcq(
        [
          "A replacement ID card",
          "Permission to go home",
          "A copy of his results",
          "A transfer to another school",
        ],
        0,
      ),
      finalAnswer: "A replacement ID card",
      steps: [
        s("Read the subject line", "Request for a replacement ID card.", "M1"),
        s(
          "Confirm in the body",
          "He says he kindly requests a replacement card.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-email-5",
      difficulty: "standard",
      prompt:
        "Which subject line is best for an email inviting classmates to a revision meeting on Friday at 10 am?",
      answer: mcq(
        [
          "Revision meeting on Friday at 10 am",
          "Hello",
          "Please read",
          "Important!!!",
        ],
        0,
      ),
      finalAnswer: "Revision meeting on Friday at 10 am",
      steps: [
        s("A subject should be specific", "It should say what and when.", "M1"),
        s(
          "Revision meeting on Friday at 10 am",
          "The other subjects tell the reader nothing.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-email-6",
      difficulty: "advanced",
      prompt:
        "Which sentence is the best opening for an informal email to your cousin?",
      answer: mcq(
        [
          "Hi Brenda, I hope you and the family are well.",
          "To whom it may concern, I write to inform you.",
          "Yo Brenda, wassup u there?",
          "Dear Sir or Madam, I wish to apply.",
        ],
        0,
      ),
      finalAnswer: "Hi Brenda, I hope you and the family are well.",
      steps: [
        s("A cousin is a close reader", "A friendly tone is suitable.", "M1"),
        s(
          "Correct and friendly",
          "The first option is relaxed but avoids slang and texting short forms.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. The writing process                                             */
/* ------------------------------------------------------------------ */

const writingProcess = makeConcept({
  slug: "e9-the-writing-process",
  title: "The writing process",
  summary:
    "Good writers plan, draft, revise, edit and publish. Learn what happens at each stage.",
  lesson: {
    objectives: [
      "Name the five stages of the writing process in order",
      "Tell the difference between revising and editing",
      "Use the process to improve your own composition",
    ],
    explanation: [
      "Writing a good composition is not done in one go. Writers follow a process with five stages: plan, draft, revise, edit and publish. Following the stages helps you to organise your ideas and avoid careless mistakes, especially in an examination.",
      "At the planning stage you decide the topic, your reader and your purpose. You list ideas, then arrange them into an outline of introduction, body and conclusion. In a draft you write your ideas in full sentences and paragraphs. Do not stop to correct everything. Your aim is to get the ideas down.",
      "Revising and editing are different. When you revise, you look at the big picture: are the ideas clear, is the order logical, is something missing or unnecessary, can a stronger word be chosen? When you edit, you look at the small details: spelling, punctuation, capital letters, tenses and subject-verb agreement. Revise first and edit afterwards, because it is a waste of time to correct the spelling of a sentence you will delete.",
      "Publishing means making a clean final copy and sharing it. It can be a neat handwritten composition, a typed essay, a poster or a post on the school blog. In an examination you may have little time, so plan for about five minutes, write, and leave a few minutes to read through and correct your work.",
    ],
    keyFacts: [
      { title: "Order", statement: "Plan, draft, revise, edit, publish." },
      { title: "Revise", statement: "Improve ideas, order and word choice." },
      {
        title: "Edit",
        statement: "Correct spelling, punctuation and grammar.",
      },
    ],
    workedExample: {
      problem:
        "Mutua finds spelling mistakes in his draft and corrects them. At which stage is he working?",
      diagram: writingProcessFlow(false),
      steps: [
        "Correcting spelling, punctuation and grammar is about small details.",
        "Small details are dealt with at the editing stage.",
      ],
      answer: "Editing",
    },
    commonMistakes: [
      "Skipping the planning stage and running out of ideas halfway",
      "Mixing up revising (ideas and order) with editing (spelling and grammar)",
      "Handing in a first draft without reading it again",
    ],
    realLifeLink:
      "A speech for the school assembly, a blog post or a report for the Environment Club will all be better if you plan, draft, revise and edit them.",
    diagrams: [
      writingProcessFlow(false),
      img(
        LANG_IMG.library,
        "Pupils reading and writing in the library",
        "Planning and reading again are habits of good writers.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Stages of writing",
      statement:
        "The writing process has five stages: plan, draft, revise, edit and publish.",
    },
  ],
  questions: [
    vq({
      key: "eng9-process-1",
      difficulty: "foundation",
      prompt: "Which is the first stage of the writing process?",
      answer: mcq(["Plan", "Edit", "Publish", "Revise"], 0),
      finalAnswer: "Plan",
      steps: [
        s(
          "Plan",
          "Writers think of ideas and make an outline before writing.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-process-2",
      difficulty: "foundation",
      prompt:
        "Name the stage when a writer checks spelling and punctuation. (one word)",
      answer: text(["edit", "editing", "Edit", "Editing"]),
      finalAnswer: "Edit",
      steps: [
        s(
          "Edit",
          "Editing deals with spelling, punctuation and grammar.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-process-3",
      difficulty: "standard",
      prompt:
        "Study the flow chart. What is the missing stage between Draft and Edit?",
      diagram: writingProcessFlow(true),
      answer: mcq(["Revise", "Plan", "Publish", "Memorise"], 0),
      finalAnswer: "Revise",
      steps: [
        s(
          "Order: plan, draft, then ?, edit, publish",
          "The missing stage comes after the first draft.",
          "M1",
        ),
        s("Revise", "Revising improves ideas and order before editing.", "A1"),
      ],
    }),
    vq({
      key: "eng9-process-4",
      difficulty: "standard",
      prompt: "Which activity belongs to the revising stage?",
      diagram: writingProcessFlow(false),
      answer: mcq(
        [
          "Moving a paragraph so that the ideas follow a better order",
          "Correcting 'recieve' to 'receive'",
          "Adding a missing full stop",
          "Writing the final clean copy",
        ],
        0,
      ),
      finalAnswer: "Moving a paragraph so that the ideas follow a better order",
      steps: [
        s(
          "Revising is about ideas and order",
          "Moving a paragraph changes the structure.",
          "M1",
        ),
        s(
          "The others are editing or publishing",
          "Spelling and full stops are edited; the clean copy is published.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-process-5",
      difficulty: "standard",
      prompt:
        "Read the draft. Which stage should Naliaka do next so that the writing is improved: it has a good idea but the paragraphs are in the wrong order?",
      diagram: passage(
        "prose",
        [
          "My best day was the school trip to Hell's Gate. [We came back home tired.] We climbed the cliffs and watched zebras and giraffes. The bus left at six in the morning.",
        ],
        { title: "Naliaka's draft" },
      ),
      answer: mcq(["Revise", "Publish", "Edit", "Plan"], 0),
      finalAnswer: "Revise",
      steps: [
        s(
          "The ideas are in the wrong order",
          "The ending sentence appears at the start.",
          "M1",
        ),
        s("Revise", "Putting ideas in order is part of revising.", "A1"),
      ],
    }),
    vq({
      key: "eng9-process-6",
      difficulty: "advanced",
      prompt: "Why should a writer revise before editing?",
      answer: mcq(
        [
          "Sentences may be changed or removed while revising, so correcting their spelling first would waste time",
          "Editing is not necessary",
          "Spelling is more important than ideas",
          "Revising means writing a clean copy",
        ],
        0,
      ),
      finalAnswer:
        "Sentences may be changed or removed while revising, so correcting their spelling first would waste time",
      steps: [
        s(
          "Revising can change or delete sentences",
          "Large changes come first.",
          "M1",
        ),
        s(
          "Edit afterwards",
          "Then the final wording can be checked for small errors.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Narrative and creative composition                              */
/* ------------------------------------------------------------------ */

const narrativeComposition = makeConcept({
  slug: "e9-narrative-creative-composition",
  title: "Narrative and creative composition",
  summary:
    "A narrative composition tells a story with a beginning, problem, climax and ending. Use description, feelings and dialogue to make it come alive.",
  lesson: {
    objectives: [
      "Plan a story with a beginning, a problem, a climax and an ending",
      "Use description, feelings and dialogue to show rather than tell",
      "Write a gripping opening sentence and a satisfying ending",
    ],
    explanation: [
      "A narrative composition tells a story. Most stories follow a shape: a beginning that introduces characters and setting, a problem that disturbs the peace, a climax where the problem is at its most exciting, and an ending where it is solved. Planning these four parts before you write keeps your story focused.",
      "A strong story begins with action, a question, a sound or a vivid picture, not with 'One day...'. For example, 'The first rooster had not yet crowed when Awino slipped out of the house' makes the reader want to know why. Introduce your characters by what they do and say, and set the scene with details of sight, sound, smell and touch. Use the market picture to imagine the noises and smells.",
      "Show, do not just tell. Instead of 'She was afraid', write 'Her knees trembled and her heart pounded like a drum.' Instead of 'The market was big', write 'The market buzzed with bargaining voices and the smell of roasted maize.' Figures of speech such as similes and personification help, but use them sparingly.",
      "Dialogue makes characters real. Place each speaker's words in quotation marks and start a new line when the speaker changes: 'I will come,' whispered Otieno. Keep to one tense, normally the past tense, and one point of view. End the story with a resolution or a lesson, and link your ending to your title or your opening. Always revise and edit your story before handing it in.",
    ],
    keyFacts: [
      {
        title: "Story shape",
        statement: "Beginning, problem, climax, ending.",
      },
      {
        title: "Show, do not tell",
        statement: "Describe actions and feelings instead of naming them.",
      },
      {
        title: "Dialogue",
        statement:
          "Use quotation marks and start a new line for each new speaker.",
      },
    ],
    workedExample: {
      problem: "Rewrite 'She was afraid' so that it shows the feeling.",
      diagram: narrativeTable,
      steps: [
        "Think about what fear does to the body: trembling, a fast heartbeat.",
        "Write it as an action or picture.",
      ],
      answer: "Her knees trembled and her heart pounded like a drum.",
    },
    commonMistakes: [
      "Starting with 'One day' and listing events without a problem",
      "Switching between past and present tense",
      "Ending suddenly with 'and then I woke up'",
    ],
    realLifeLink:
      "A good story can win the school drama festival or creative writing competition, and the same skills help you to write speeches and reports.",
    diagrams: [
      storyStructure(false),
      narrativeTable,
      img(
        LANG_IMG.storyteller,
        "A grandmother telling a story under a tree",
        "Storytellers use voice, pictures and surprise to hold their listeners.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Story structure",
      statement:
        "A narrative moves from beginning to problem, climax and ending.",
    },
  ],
  questions: [
    vq({
      key: "eng9-narrative-1",
      difficulty: "foundation",
      prompt:
        "In which part of a story do we first meet the characters and the setting?",
      answer: mcq(
        ["The beginning", "The climax", "The ending", "The title"],
        0,
      ),
      finalAnswer: "The beginning",
      steps: [
        s("The beginning", "The opening introduces who, where and when.", "B1"),
      ],
    }),
    vq({
      key: "eng9-narrative-2",
      difficulty: "foundation",
      prompt:
        "Which sentence shows the feeling of fear instead of just naming it?",
      answer: mcq(
        [
          "Her knees trembled and her heart pounded.",
          "She was afraid.",
          "She felt fear.",
          "Fear is bad.",
        ],
        0,
      ),
      finalAnswer: "Her knees trembled and her heart pounded.",
      steps: [
        s(
          "Her knees trembled and her heart pounded",
          "It describes what the body does, which shows the feeling.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "eng9-narrative-3",
      difficulty: "standard",
      prompt:
        "Study the story chart with a missing box. What belongs in the missing box between Beginning and Climax?",
      diagram: storyStructure(true),
      answer: mcq(
        [
          "Problem: something goes wrong",
          "Title",
          "Moral of the story",
          "Signature",
        ],
        0,
      ),
      finalAnswer: "Problem: something goes wrong",
      steps: [
        s(
          "Story order: beginning, problem, climax, ending",
          "The problem leads to the climax.",
          "M1",
        ),
        s("Problem", "It is the event that starts the action.", "A1"),
      ],
    }),
    vq({
      key: "eng9-narrative-4",
      difficulty: "standard",
      prompt: "Use the table. Which is the stronger description of a market?",
      diagram: narrativeTable,
      answer: mcq(
        [
          "The market buzzed with bargaining voices and the smell of roasted maize.",
          "The market was big.",
          "There was a market.",
          "The market was nice.",
        ],
        0,
      ),
      finalAnswer:
        "The market buzzed with bargaining voices and the smell of roasted maize.",
      steps: [
        s(
          "Strong writing uses the senses",
          "Sound and smell make the scene real.",
          "M1",
        ),
        s(
          "The others are vague",
          "Words such as big and nice tell little.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "eng9-narrative-5",
      difficulty: "standard",
      prompt:
        "Read the passage. Which part of the story is the highlighted sentence?",
      diagram: passage(
        "prose",
        [
          "The river had never been so loud. Achieng clutched the rope bridge as the planks shook beneath her. [Suddenly, the rope snapped, and she plunged towards the foaming water.]",
          "Her brother Juma dived in without a second thought and pulled her to the bank. They sat laughing and shaking, glad to be alive.",
        ],
        { title: "The rope bridge" },
      ),
      answer: mcq(
        ["The climax", "The beginning", "The title", "The ending"],
        0,
      ),
      finalAnswer: "The climax",
      steps: [
        s(
          "It is the most exciting moment",
          "The rope snaps and she falls.",
          "M1",
        ),
        s("The climax", "The ending follows when Juma rescues her.", "A1"),
      ],
    }),
    vq({
      key: "eng9-narrative-6",
      difficulty: "advanced",
      prompt: "Which line of dialogue is written and punctuated correctly?",
      answer: mcq(
        [
          "'I will come,' whispered Otieno.",
          "I will come, whispered Otieno.",
          "'I will come' whispered, Otieno",
          "I will come whispered Otieno.",
        ],
        0,
      ),
      finalAnswer: "'I will come,' whispered Otieno.",
      steps: [
        s(
          "Spoken words go in quotation marks",
          "Only the first option has them.",
          "M1",
        ),
        s(
          "A comma goes before the closing quotation mark",
          "The sentence ends with a full stop after the speaker tag.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing9: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "functional-writing",
      title: "Functional writing",
      description:
        "Application letters and forms, and writing formal and informal emails.",
      concepts: [applicationLetters, writingEmails],
    },
    {
      slug: "creative-writing",
      title: "Creative writing",
      description:
        "The writing process, and narrative and creative composition.",
      concepts: [writingProcess, narrativeComposition],
    },
  ],
};
