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

/* KICD Grade 10 English, strand: Writing.
 * Sub-strands: functional writing; creative writing. */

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
            s("Check each option against the writing convention", reason, "M1"),
            s(
              options[correct],
              "This is the only option that follows the convention.",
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

const minutesSample = passage(
  "prose",
  [
    "MUKURWEINI SECONDARY SCHOOL SCIENCE CLUB",
    "MINUTES OF THE MEETING HELD ON 12TH MARCH 2026 IN THE BIOLOGY LABORATORY AT 4.00 PM",
    "PRESENT: Faith Wambui (Chairperson), Brian Otieno (Secretary), Achieng Atieno, Kamau Mwangi, Mr Kiprop (Patron)",
    "ABSENT WITH APOLOGIES: Mercy Njeri",
    "AGENDA: 1. Opening prayer. 2. Minutes of the previous meeting. 3. Matters arising. 4. Science fair preparations. 5. Any other business. 6. Adjournment.",
    "MIN 1/03/26: CALL TO ORDER. The chairperson called the meeting to order at 4.05 pm and Achieng led the opening prayer.",
    "MIN 2/03/26: MINUTES OF THE PREVIOUS MEETING. The minutes were read and confirmed as a true record. Proposed by Kamau Mwangi and seconded by Achieng Atieno.",
    "MIN 3/03/26: SCIENCE FAIR PREPARATIONS. Members agreed that each class would present one project. Brian was asked to prepare a schedule by Friday.",
    "MIN 4/03/26: ADJOURNMENT. There being no other business, the chairperson adjourned the meeting at 5.10 pm. The next meeting will be on 26th March 2026.",
    "Signed: Faith Wambui (Chairperson) ............ Date: ............",
    "Signed: Brian Otieno (Secretary) ............ Date: ............",
  ],
  { title: "Sample minutes" },
);

const minutesFlow = flow(
  "Order of a meeting and its minutes",
  [
    [
      "Heading and attendance",
      "Write the name of the organisation, the date, time and venue. List those present, those absent with apologies and those in attendance.",
      "people",
    ],
    [
      "Agenda",
      "List the items to be discussed in the order they will be taken.",
      "search",
    ],
    [
      "Minutes of each item",
      "Number each minute. Record what was discussed and decided, in the past tense and reported speech, without the exact words.",
      "check",
    ],
    [
      "Adjournment",
      "State the time the meeting closed and, if known, the date of the next meeting.",
      "timer",
    ],
    [
      "Signatures",
      "The chairperson and secretary sign and date the minutes after they are confirmed at the next meeting.",
      "shield",
    ],
  ],
  { caption: "The layout of formal minutes." },
);

const minutesTable = (missing: boolean) =>
  table(
    ["Part of the minutes", "What to write", "Example"],
    [
      [
        "Heading",
        "Organisation, type of meeting, date, time, venue",
        "Minutes of the Science Club meeting held on 12th March 2026",
      ],
      [
        "Attendance",
        "Present, absent with apologies, in attendance",
        "PRESENT: Faith Wambui (Chairperson)",
      ],
      [
        "Agenda",
        "Numbered list of items",
        "1. Opening prayer 2. Minutes of the previous meeting",
      ],
      [
        "Minute",
        "Number, heading, summary of discussion and decision, in the past tense",
        "MIN 3/03/26: Members agreed that each class would present one project.",
      ],
      [
        "Resolution or action",
        "Who will do what by when",
        missing ? "?" : "Brian was asked to prepare a schedule by Friday.",
      ],
      [
        "Closing",
        "Adjournment time, next meeting, signatures",
        "The meeting ended at 5.10 pm.",
      ],
    ],
    "Parts of minutes",
  );

const reportFlow = flow(
  "Writing a formal report",
  [
    [
      "Title",
      "Say what the report is about, who it is for and who wrote it.",
      "search",
    ],
    [
      "Terms of reference",
      "State the task and who gave it: 'To investigate the causes of late coming'.",
      "bulb",
    ],
    [
      "Procedure",
      "Explain how you collected information: interviews, observation, questionnaires.",
      "microscope",
    ],
    [
      "Findings",
      "Present the facts in numbered or headed paragraphs, in the past tense.",
      "check",
    ],
    [
      "Conclusion and recommendations",
      "State what the findings mean and what should be done.",
      "scale",
    ],
    [
      "Signature and date",
      "Sign with your name and position, then add the date.",
      "shield",
    ],
  ],
  { caption: "The sections of a KCSE report." },
);

const reportTable = (missing: boolean) =>
  table(
    ["Document", "Purpose", "Key features"],
    [
      [
        "Report",
        "Gives findings about a situation and advises action",
        "Title, terms of reference, procedure, findings, conclusion, recommendations",
      ],
      [
        "Curriculum vitae (CV)",
        "Lists a person's details, education, skills and experience",
        "Personal details, education, work experience, skills, referees",
      ],
      [
        "Letter of application",
        "Asks for a job or place and points to the CV",
        missing
          ? "?"
          : "Writer's address, date, receiver's address, salutation, subject line, body, closing",
      ],
    ],
    "Three formal documents",
  );

const cvSample = passage(
  "prose",
  [
    "CURRICULUM VITAE",
    "PERSONAL DETAILS: Name: Achieng Atieno. Address: P.O. Box 120, Kisumu. Telephone: 0700 000 000. Email: achieng@example.com.",
    "OBJECTIVE: To work as a library assistant and serve readers with commitment.",
    "EDUCATION: 2022 to 2026, Kisumu Girls Secondary School, KCSE. 2014 to 2021, Dunga Primary School, KCPE.",
    "EXPERIENCE: 2025, School librarian (volunteer), Kisumu Girls Secondary School.",
    "SKILLS: Computer literacy, communication, record keeping.",
    "REFEREES: 1. Mrs Njeri Kamau, Principal, Kisumu Girls Secondary School, P.O. Box 55, Kisumu. 2. Mr Otieno Ouma, Librarian, Kisumu County Library, P.O. Box 77, Kisumu.",
  ],
  { title: "A short CV" },
);

const argumentFlow = flow(
  "Planning an argumentative essay",
  [
    [
      "Understand the motion",
      "Decide whether you will agree, disagree or do both: 'Boarding schools are better than day schools'.",
      "search",
    ],
    [
      "Plan your points",
      "List three or four strong arguments with a fact, example or reason for each.",
      "bulb",
    ],
    [
      "Write the introduction",
      "Define key terms, give background and state your stand clearly.",
      "flower",
    ],
    [
      "Develop the body",
      "One point per paragraph: topic sentence, explanation, example, link to the motion.",
      "layers",
    ],
    [
      "Answer the other side",
      "Mention the opposing view and show why it is weaker.",
      "scale",
    ],
    [
      "Conclude",
      "Restate your stand in fresh words and end with a strong thought.",
      "check",
    ],
  ],
  { caption: "Plan before you write." },
);

const argumentTable = (missing: boolean) =>
  table(
    ["Part", "Job", "Useful words"],
    [
      [
        "Introduction",
        "Defines the topic and states your stand",
        "In today's society, it is widely argued that",
      ],
      [
        "Body paragraph",
        "Makes one point with evidence",
        "Firstly, Moreover, In addition, For example",
      ],
      [
        "Counter-argument",
        "Mentions the other view, then answers it",
        "Admittedly, However, Nevertheless",
      ],
      [
        "Conclusion",
        missing ? "?" : "Restates your stand and leaves a final thought",
        "In conclusion, Therefore, All things considered",
      ],
    ],
    "Parts of an argumentative essay",
  );

const speechFlow = flow(
  "Planning a speech",
  [
    [
      "Know the audience and occasion",
      "Who is listening, and why? A speech to parents differs from one to classmates.",
      "people",
    ],
    [
      "Greet the audience",
      "Address them in order of rank: 'The Chief Guest, the Principal, teachers, parents and fellow students'.",
      "hand",
    ],
    [
      "Open with a hook",
      "Use a question, a story or a striking fact to win attention.",
      "bulb",
    ],
    [
      "Develop two or three points",
      "Give reasons and examples, using short sentences for easy listening.",
      "layers",
    ],
    [
      "Close and thank",
      "End with a call to action or a memorable line, then thank the audience.",
      "check",
    ],
  ],
  { caption: "A speech is written to be heard." },
);

const speechTable = (missing: boolean) =>
  table(
    ["Feature", "Why it works", "Example"],
    [
      [
        "Rhetorical question",
        "Makes the listener think",
        "Who will protect our forests if we do not?",
      ],
      [
        "Repetition",
        "Makes the message memorable",
        "We must plant, we must protect, we must preserve.",
      ],
      ["Rule of three", "Gives rhythm", "Honesty, hard work and hope."],
      [
        "Direct address",
        "Builds a bond with the audience",
        missing ? "?" : "My fellow students, the future is in our hands.",
      ],
      ["Call to action", "Tells people what to do", "Let us begin today."],
    ],
    "Techniques that make a speech powerful",
  );

const speechSample = passage(
  "prose",
  [
    "The Chief Guest, the Principal, teachers, parents and fellow students: good morning.",
    "Who will protect our forests if we do not? [Not] the rain, and not the wind. The task is ours.",
    "Today I wish to speak about three things: why trees matter, what we are losing, and what we can do.",
    "We must plant, we must protect, and we must preserve. Let us begin today. Thank you.",
  ],
  { title: "Opening of a speech on tree planting" },
);

/* ------------------------------------------------------------------ */
/* 1. Minutes of a meeting                                            */
/* ------------------------------------------------------------------ */

const minutes = makeConcept({
  slug: "e10-minutes",
  title: "Minutes of a meeting",
  summary:
    "Write clear, correctly laid out minutes that record decisions in the past tense.",
  lesson: {
    objectives: [
      "Identify the parts of formal minutes",
      "Write minutes in the past tense and reported speech",
      "Record resolutions and the people responsible for them",
    ],
    explanation: [
      "Minutes are the official written record of what was discussed and decided at a meeting. They help absent members to know what happened and they are evidence of decisions. Minutes are written by the secretary and become official after the members confirm them at the next meeting. Their language is formal, short and clear.",
      "A meeting follows a set order. The heading names the organisation, the type of meeting, the date, the time and the venue. The attendance list shows who is present, who is absent with apologies and who is in attendance. The agenda lists the items to be discussed. Then each item is numbered as a minute, for example MIN 1/03/26. Finally comes the adjournment and the signatures of the chairperson and secretary.",
      "The language of minutes is distinctive. Use the past tense: 'The chairperson called the meeting to order.' Use reported speech instead of the speaker's exact words: 'Members agreed that each class would present one project.' Avoid personal opinions and slang. Record who proposed and who seconded a motion, and the person responsible for each action, with a date: 'Brian was asked to prepare a schedule by Friday.'",
      "Common wording includes 'It was resolved that', 'Members noted that', 'There being no other business', and 'The meeting was adjourned at 5.10 pm'. In the KCSE examination, you may be given notes or a conversation and asked to write the minutes, so practise the layout until it is automatic.",
    ],
    keyFacts: [
      {
        title: "Tense",
        statement:
          "Minutes are written in the past tense and in reported speech.",
      },
      {
        title: "Order",
        statement:
          "Heading, attendance, agenda, numbered minutes, adjournment, signatures.",
      },
      {
        title: "Apologies",
        statement:
          "Members who send word they cannot attend are listed as absent with apologies.",
      },
      {
        title: "Resolutions",
        statement: "Record the decision, who is to act and by when.",
      },
    ],
    workedExample: {
      problem:
        "Rewrite as a minute: Chairperson: 'I want everyone to bring five seedlings next Friday.'",
      diagram: minutesFlow,
      steps: [
        "Change the exact words to reported speech.",
        "Use the past tense and the third person.",
        "State the action and the deadline.",
      ],
      answer:
        "MIN 5: TREE PLANTING. The chairperson asked members to bring five seedlings each the following Friday.",
    },
    commonMistakes: [
      "Writing the exact words of speakers in the present tense",
      "Forgetting to list apologies, the time of adjournment or the signatures",
      "Including personal opinions or unimportant chatter",
    ],
    realLifeLink:
      "School clubs, parents' meetings, church committees and county offices all depend on minutes to remember what was agreed.",
    diagrams: [
      minutesTable(false),
      img(
        LANG_IMG.meeting,
        "Senior students sitting at a table in a formal meeting while one takes minutes",
        "The secretary records decisions, not every word spoken.",
      ),
      minutesFlow,
    ],
  },
  principles: [
    {
      kind: "convention",
      title: "Minutes",
      statement:
        "Minutes are written in the past tense, in reported speech, and record decisions and actions.",
    },
    {
      kind: "principle",
      title: "Formal register",
      statement: "Minutes use formal, impersonal language.",
    },
  ],
  questions: [
    mc(
      "eng10-min-1",
      "foundation",
      "Who usually writes the minutes of a meeting?",
      ["The chairperson", "The secretary", "The treasurer", "The patron"],
      1,
      "The secretary records the meeting and writes the minutes.",
    ),
    mc(
      "eng10-min-2",
      "foundation",
      "In which tense are minutes written?",
      ["Present tense", "Future tense", "Past tense", "Any tense"],
      2,
      "Minutes record what happened, so they use the past tense.",
    ),
    mc(
      "eng10-min-3",
      "standard",
      "Use the table. What is the missing example for a resolution or action?",
      [
        "Brian was asked to prepare a schedule by Friday.",
        "I think the meeting was boring.",
        "Everyone shouted at the secretary.",
        "The chairperson will be happy.",
      ],
      0,
      "A resolution names the action, the person responsible and the deadline.",
      minutesTable(true),
    ),
    mc(
      "eng10-min-4",
      "standard",
      "Read the sample minutes. Which item is listed as absent with apologies?",
      ["Mercy Njeri", "Brian Otieno", "Mr Kiprop", "Kamau Mwangi"],
      0,
      "The sample names Mercy Njeri under 'Absent with apologies'.",
      minutesSample,
    ),
    tx(
      "eng10-min-5",
      "standard",
      "Complete the closing phrase used in minutes: 'There being no other ___, the chairperson adjourned the meeting.'",
      ["business", "Business"],
      "business",
      "The standard phrase is 'There being no other business'.",
    ),
    mc(
      "eng10-min-6",
      "advanced",
      "Which is the best way to record this discussion in minutes? Kamau said, 'I propose that we hold the fair in June.'",
      [
        "Kamau said, 'I propose that we hold the fair in June.'",
        "Kamau proposes that we hold the fair in June.",
        "Kamau proposed that the fair be held in June.",
        "Kamau really wants the fair in June.",
      ],
      2,
      "Minutes use reported speech in the past tense and a formal style.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 2. Reports and CVs                                                 */
/* ------------------------------------------------------------------ */

const reportsCv = makeConcept({
  slug: "e10-report-cv",
  title: "Reports and CVs",
  summary:
    "Organise a formal report and write a curriculum vitae with the correct layout and tone.",
  lesson: {
    objectives: [
      "Write a formal report with the correct sections",
      "Write a CV with clear headings",
      "Choose a formal, factual tone suited to the reader",
    ],
    explanation: [
      "A report is a formal document that presents the findings of an investigation and advises action. It is written in an impersonal, factual style. A KCSE report usually has a title, terms of reference (the task and who gave it), the procedure (how you collected information), the findings, the conclusion and the recommendations, followed by the writer's signature, name, position and date.",
      "Findings are given in the past tense and organised under clear headings or numbered paragraphs. A report on late coming might include headings such as 'Transport', 'Home duties' and 'Punishments'. Conclusions summarise what the findings show. Recommendations are written as action statements: 'The school should provide a bus.' Use evidence, not opinions, and keep sentences short and precise.",
      "A curriculum vitae, or CV, is a summary of a person's details, education, skills and experience. It is attached to a letter of application. A CV has a title, personal details, an objective, education from the most recent, work experience, skills and referees. Only include true information and keep it to one or two pages. Use a plain, tidy layout with headings so the reader can find facts quickly.",
      "Both documents are formal. Do not use slang, contractions or emotional language. Check your spelling, because mistakes make a poor impression. In the exam, follow the format exactly, because marks are awarded for layout as well as content.",
    ],
    keyFacts: [
      {
        title: "Report sections",
        statement:
          "Title, terms of reference, procedure, findings, conclusion, recommendations, signature.",
      },
      {
        title: "Findings",
        statement: "Written in the past tense and in an impersonal style.",
      },
      {
        title: "CV order",
        statement:
          "Personal details, objective, education, experience, skills, referees.",
      },
      {
        title: "Referees",
        statement:
          "Give two people who know your character and work, with their addresses.",
      },
    ],
    workedExample: {
      problem:
        "Write a recommendation for a report on late coming at a school with no school bus.",
      diagram: reportFlow,
      steps: [
        "Recommendations are action statements that follow from the findings.",
        "Use the word 'should' and name who must act.",
      ],
      answer:
        "The school management should buy a school bus and arrange a fixed pick-up schedule for distant students.",
    },
    commonMistakes: [
      "Writing a report as a story instead of using headings and numbered findings",
      "Including opinions or emotions without evidence",
      "Adding false information or forgetting referees in a CV",
    ],
    realLifeLink:
      "Class prefects, club officials and employees write reports. Every job and college application asks for a CV.",
    diagrams: [reportTable(false), reportFlow, cvSample],
  },
  principles: [
    {
      kind: "convention",
      title: "Report format",
      statement:
        "A report has a title, terms of reference, procedure, findings, conclusion and recommendations.",
    },
    {
      kind: "principle",
      title: "Factual tone",
      statement:
        "Formal documents use accurate, impersonal language with evidence.",
    },
  ],
  questions: [
    mc(
      "eng10-rep-cv-1",
      "foundation",
      "Which section of a report states the task and who gave it?",
      ["Findings", "Terms of reference", "Recommendations", "Procedure"],
      1,
      "The terms of reference state the task being investigated and who assigned it.",
    ),
    mc(
      "eng10-rep-cv-2",
      "foundation",
      "In a CV, whom do you list at the end?",
      [
        "Your friends",
        "Your referees",
        "Your family only",
        "Your teachers' pupils",
      ],
      1,
      "Referees are people who can confirm your character and abilities.",
    ),
    mc(
      "eng10-rep-cv-3",
      "standard",
      "Use the table. What is the missing key feature of a letter of application?",
      [
        "Writer's address, date, receiver's address, salutation, subject line, body, closing",
        "Findings and recommendations",
        "Agenda and minutes",
        "Rhyme and rhythm",
      ],
      0,
      "A formal letter has the standard letter layout.",
      reportTable(true),
    ),
    mc(
      "eng10-rep-cv-4",
      "standard",
      "Read the CV. What is the applicant's stated objective?",
      [
        "To work as a library assistant",
        "To become a head teacher",
        "To join a football club",
        "To study medicine",
      ],
      0,
      "The objective line says she wants to work as a library assistant.",
      cvSample,
    ),
    tx(
      "eng10-rep-cv-5",
      "standard",
      "Which section of a report ends with action statements that start with 'should'? Write the name of the section.",
      ["recommendations", "Recommendations", "the recommendations"],
      "recommendations",
      "Recommendations tell the reader what action to take.",
    ),
    mc(
      "eng10-rep-cv-6",
      "advanced",
      "Which sentence is best suited for the findings of a formal report?",
      [
        "I think many students are lazy about waking up.",
        "Thirty of the fifty students interviewed said that long distances caused them to arrive late.",
        "Late coming is terrible and must stop!",
        "You will agree that students are always late.",
      ],
      1,
      "Findings are factual, evidence-based and in the past tense.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 3. Argumentative essays                                            */
/* ------------------------------------------------------------------ */

const argumentative = makeConcept({
  slug: "e10-argumentative",
  title: "Argumentative essays",
  summary:
    "Plan and write a convincing essay that takes a clear stand, supports it with evidence and answers the opposing view.",
  lesson: {
    objectives: [
      "Plan an argumentative essay from a motion",
      "Write paragraphs with a topic sentence, evidence and a link back",
      "Use linking words and answer counter-arguments",
    ],
    explanation: [
      "An argumentative essay tries to convince the reader that your view on an issue is right. A typical task is a motion, such as 'Boarding schools are better than day schools'. You must take a clear stand, give reasons and support them with facts or examples. A strong essay is logical and balanced, not just emotional.",
      "Begin with a short plan. Decide your stand and list three or four strong arguments. The introduction defines key terms, gives brief background and states your stand. Each body paragraph deals with one point. Use the pattern: topic sentence, explanation, example, and a sentence that links back to the motion. Keep paragraphs of similar length.",
      "A good argument also deals with the other side. Mention one opposing view fairly and then show why it is weaker: 'Admittedly, day schools are cheaper. However, boarding students gain more study time.' This shows maturity and strengthens your case. The conclusion restates your stand in fresh words and ends with a strong thought. Never introduce new arguments there.",
      "Use linking words: firstly, moreover, in addition, for example, however, nevertheless and in conclusion. Use formal English and avoid slang. Support points with Kenyan examples, such as school fees, matatu transport or farming, because concrete evidence is more convincing than general claims.",
    ],
    keyFacts: [
      {
        title: "Stand",
        statement:
          "State clearly whether you agree or disagree in the introduction.",
      },
      {
        title: "Paragraph pattern",
        statement: "Topic sentence, explanation, example, link to the motion.",
      },
      {
        title: "Counter-argument",
        statement:
          "Admit the other view, then answer it with a stronger point.",
      },
      {
        title: "Conclusion",
        statement: "Restate your stand; do not add new points.",
      },
    ],
    workedExample: {
      problem:
        "Write a topic sentence for this motion: School uniforms should be abolished. (You disagree.)",
      diagram: argumentFlow,
      steps: [
        "A topic sentence states one main point of your argument.",
        "Choose a strong reason: equality.",
        "Phrase it as a claim that supports your stand.",
      ],
      answer:
        "Firstly, school uniforms promote equality because every student looks the same regardless of family income.",
    },
    commonMistakes: [
      "Writing a story or description instead of arguing a point",
      "Giving opinions without any example or evidence",
      "Adding a new argument in the conclusion",
    ],
    realLifeLink:
      "Debates, letters to the editor and class discussions on issues such as technology or school rules all depend on well-structured arguments.",
    diagrams: [
      argumentTable(false),
      argumentFlow,
      img(
        LANG_IMG.debate,
        "Students in a debate listening to a speaker",
        "Debaters give reasons and answer the other side.",
      ),
    ],
  },
  principles: [
    {
      kind: "principle",
      title: "Argument",
      statement: "A strong argument gives a clear stand, reasons and evidence.",
    },
    {
      kind: "convention",
      title: "Structure",
      statement:
        "An argumentative essay has an introduction, body paragraphs, a counter-argument and a conclusion.",
    },
  ],
  questions: [
    mc(
      "eng10-arg-1",
      "foundation",
      "What should the introduction of an argumentative essay do?",
      [
        "Tell a long story",
        "State your stand and introduce the topic",
        "Give a new argument",
        "List all your evidence",
      ],
      1,
      "The introduction defines the topic and states your stand.",
    ),
    mc(
      "eng10-arg-2",
      "foundation",
      "Which of these is a linking word that adds a point?",
      ["However", "Moreover", "Nevertheless", "Although"],
      1,
      "'Moreover' adds another point; the others show contrast.",
    ),
    mc(
      "eng10-arg-3",
      "standard",
      "Use the table. What is the job of the conclusion?",
      [
        "Restates your stand and leaves a final thought",
        "Introduces a new argument",
        "Lists the agenda",
        "Gives the writer's address",
      ],
      0,
      "A conclusion restates the stand and ends strongly.",
      argumentTable(true),
    ),
    mc(
      "eng10-arg-4",
      "standard",
      "What is the purpose of the highlighted sentence in the paragraph?",
      [
        "It answers the opposing view",
        "It tells a story",
        "It introduces the writer",
        "It closes the essay",
      ],
      0,
      "The writer admits the other side, then shows why it is weaker.",
      passage(
        "prose",
        [
          "Some people argue that day schools are better because they cost less. [Admittedly, day schools are cheaper; however, boarding students gain extra study time and escape long daily journeys.]",
          "In many parts of Kenya, a student may walk ten kilometres to school, and tiredness lowers performance.",
        ],
        { title: "Part of a body paragraph" },
      ),
    ),
    tx(
      "eng10-arg-5",
      "standard",
      "Write one linking word that shows contrast and begins with H.",
      ["however", "However"],
      "however",
      "'However' shows contrast.",
    ),
    mc(
      "eng10-arg-6",
      "advanced",
      "Which is the best conclusion for the motion 'Boarding schools are better than day schools'?",
      [
        "Another point is that boarding schools have bigger fields.",
        "In conclusion, boarding schools offer more study time, discipline and support, and therefore remain the better choice.",
        "I do not know which school is better.",
        "Day schools are cheap, which is why many parents choose them.",
      ],
      1,
      "A conclusion restates the stand and does not add new points.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* 4. Writing a speech                                                */
/* ------------------------------------------------------------------ */

const speech = makeConcept({
  slug: "e10-speech-writing",
  title: "Writing a speech",
  summary:
    "Write a speech that suits its audience, opens with a hook and uses techniques that sound good when spoken.",
  lesson: {
    objectives: [
      "Address an audience correctly at the start of a speech",
      "Use rhetorical devices to persuade listeners",
      "Organise a speech with an opening, main points and a close",
    ],
    explanation: [
      "A speech is written to be heard, not read. The listener cannot go back, so the message must be clear the first time. Start by thinking about the audience and the occasion. A speech at a graduation to parents and guests uses a different tone from a speech to fellow students at a club meeting. Write the speech in a natural, spoken style, using shorter sentences than in an essay.",
      "Begin by greeting the audience in order of importance: 'The Chief Guest, the Principal, teachers, parents and fellow students.' Then win attention with a hook: a question, a short story or a striking fact. State your topic in one sentence. In the body, develop two or three main points, each with a reason or example. Close with a call to action or a memorable line, and thank the audience.",
      "Speakers use special techniques to hold attention. A rhetorical question makes listeners think: 'Who will protect our forests if we do not?' Repetition makes the message memorable: 'We must plant, we must protect, we must preserve.' The rule of three gives rhythm: 'honesty, hard work and hope.' Direct address builds a bond: 'My fellow students, the future is in our hands.' Do not overuse them; two or three well placed devices are enough.",
      "Pay attention to format in the examination. Give the speech a title if required, address the audience at the start, and end with 'Thank you.' Do not write stage directions unless asked. Practise reading your speech aloud to test its rhythm and length, because a speech that is easy to say is easy to follow.",
    ],
    keyFacts: [
      {
        title: "Greeting",
        statement:
          "Address the audience in order of rank, then say good morning or good afternoon.",
      },
      {
        title: "Hook",
        statement: "Open with a question, story or striking fact.",
      },
      {
        title: "Techniques",
        statement:
          "Rhetorical questions, repetition, the rule of three and direct address.",
      },
      {
        title: "Close",
        statement: "End with a call to action and thank the audience.",
      },
    ],
    workedExample: {
      problem:
        "Write the opening line of a speech to the school assembly about water conservation.",
      diagram: speechFlow,
      steps: [
        "Greet the audience in order of rank.",
        "Add a hook: a question that makes people think.",
      ],
      answer:
        "The Principal, teachers and fellow students, good morning. How many of us thought about water the last time we washed our hands?",
    },
    commonMistakes: [
      "Forgetting to greet the audience or to thank them at the end",
      "Writing long, complicated sentences that are hard to listen to",
      "Using too many devices so the speech sounds artificial",
    ],
    realLifeLink:
      "Class leaders, club officials, graduates and guests of honour give speeches at assemblies, weddings, funerals and graduations.",
    diagrams: [speechTable(false), speechSample, speechFlow],
  },
  principles: [
    {
      kind: "principle",
      title: "Audience",
      statement: "A speech must suit its audience and occasion.",
    },
    {
      kind: "convention",
      title: "Speech format",
      statement:
        "A speech begins with a greeting, develops its points and ends with thanks.",
    },
  ],
  questions: [
    mc(
      "eng10-speech-1",
      "foundation",
      "What should a speech begin with?",
      [
        "The conclusion",
        "A greeting to the audience",
        "A list of references",
        "A signature",
      ],
      1,
      "A speech starts by addressing the audience.",
    ),
    mc(
      "eng10-speech-2",
      "foundation",
      "Which device is shown in: Who will protect our forests if we do not?",
      ["Rhetorical question", "Simile", "Repetition", "Rhyme"],
      0,
      "A question asked for effect, not for an answer, is a rhetorical question.",
    ),
    mc(
      "eng10-speech-3",
      "standard",
      "Use the table. What is the missing example of direct address?",
      [
        "My fellow students, the future is in our hands.",
        "Trees grow in forests.",
        "The rains came late.",
        "It was a sunny day.",
      ],
      0,
      "Direct address speaks straight to the audience.",
      speechTable(true),
    ),
    mc(
      "eng10-speech-4",
      "standard",
      "Read the opening of the speech. Which technique is used in 'We must plant, we must protect, and we must preserve'?",
      [
        "Repetition and the rule of three",
        "A simile",
        "A greeting",
        "A rhetorical question only",
      ],
      0,
      "The phrase 'we must' is repeated, and three actions are listed.",
      speechSample,
    ),
    tx(
      "eng10-speech-5",
      "standard",
      "Complete the greeting in order of rank: The Chief Guest, the Principal, teachers, parents and fellow ___.",
      ["students", "Students"],
      "students",
      "A school speech usually ends the greeting with fellow students.",
    ),
    mc(
      "eng10-speech-6",
      "advanced",
      "Which opening is best for a speech to the school assembly about reading?",
      [
        "Today I want to say something.",
        "Good morning. How many books have you finished this term?",
        "Reading is good, reading is good, reading is good.",
        "Hello hello hello everybody!",
      ],
      1,
      "It greets the audience and uses a rhetorical question as a hook.",
    ),
  ],
});

/* ------------------------------------------------------------------ */
/* Strand                                                             */
/* ------------------------------------------------------------------ */

export const writing10: StrandSeed = {
  slug: "writing",
  title: "Writing",
  subStrands: [
    {
      slug: "functional-writing",
      title: "Functional writing",
      description: "Minutes of a meeting; reports and CVs.",
      concepts: [minutes, reportsCv],
    },
    {
      slug: "creative-writing",
      title: "Creative writing",
      description: "Argumentative essays and speech writing.",
      concepts: [argumentative, speech],
    },
  ],
};
