import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCsF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Computer Studies — old 8-4-4 syllabus.
 * Covers: databases, presentation software, programming
 * fundamentals and computer security. */

/* ------------------------------------------------------------------ */
/* Databases                                                           */
/* ------------------------------------------------------------------ */

const databases = makeConcept({
  slug: "databases",
  title: "Databases",
  summary:
    "Describe database concepts — tables, fields, records, queries and database management systems.",
  lesson: {
    objectives: [
      "Explain database concepts and terminology",
      "Describe database operations — queries, sorting, filtering",
      "Compare database management systems",
    ],
    explanation: [
      "A database is an organised collection of related data. A database management system (DBMS) is software that manages databases — examples include Microsoft Access, MySQL, Oracle, PostgreSQL. Databases are used for records — students, customers, inventory, employees.",
      "Database structure: a table has rows (records — individual entries) and columns (fields — categories of data). A field is a single piece of information (e.g., 'Name'); a record is a complete set of fields (e.g., one student's data). A primary key uniquely identifies each record; a foreign key links tables.",
      "Database operations include: queries (retrieving specific data — e.g., all students scoring above 80%), sorting (ordering records alphabetically or numerically), filtering (showing only matching records), and updating (adding, editing, deleting records). Relational databases link multiple tables through keys — e.g., Students table linked to Courses table.",
    ],
    keyFacts: [
      {
        title: "DBMS",
        statement:
          "Software managing databases — Access, MySQL, Oracle, PostgreSQL.",
      },
      {
        title: "Record vs field",
        statement: "Record = complete entry; field = single piece of data.",
      },
      {
        title: "Primary key",
        statement: "Unique identifier for each record in a table.",
      },
    ],
    workedExample: {
      problem:
        "A school database has a Students table with fields: Admission No, Name, Class, Gender. What is a record and what is a field?",
      steps: [
        "Each row is a record — one complete student entry.",
        "Each column is a field — 'Name', 'Class', etc.",
        "Admission No is the primary key — unique per student.",
      ],
      answer:
        "Record = one student's complete data; field = each category (Name, Class, Gender).",
    },
    commonMistakes: [
      "Confusing records and fields — records are rows, fields are columns",
      "Thinking databases are just spreadsheets — they handle relationships and queries better",
      "Believing primary keys can repeat — they must be unique",
    ],
    realLifeLink:
      "Kenyan banks and SACCOs run on databases — every account, transaction and customer record is stored and queried.",
  },
  principles: [
    {
      kind: "definition",
      title: "Database",
      statement: "An organised collection of related data managed by a DBMS.",
    },
    {
      kind: "definition",
      title: "Primary key",
      statement: "A unique identifier for each record in a database table.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-comp-db-1",
      difficulty: "foundation",
      prompt: "In a database table, a record is:",
      answer: {
        type: "mcq",
        options: ["A column", "A row", "A field", "A query"],
        correctIndex: 1,
      },
      finalAnswer: "A row",
      steps: [
        s(
          "Records are rows — complete entries; fields are columns.",
          "Match term to structure.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-db-2",
      difficulty: "foundation",
      prompt: "A primary key is:",
      answer: {
        type: "mcq",
        options: [
          "Any field",
          "A unique identifier for each record",
          "A type of query",
          "A database table",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A unique identifier for each record",
      steps: [
        s(
          "The primary key uniquely identifies each record — e.g., Admission No.",
          "Match key to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-db-3",
      difficulty: "standard",
      prompt: "State two uses of database queries.",
      answer: {
        type: "text",
        accepted: [
          "Retrieve specific data meeting criteria",
          "Sort records",
          "Filter records",
          "Generate reports",
        ],
      },
      finalAnswer:
        "Any two: retrieve specific data; sort records; filter records; generate reports.",
      steps: [
        s(
          "Queries retrieve data meeting specific criteria — e.g., all students above 80%.",
          "Retrieval function.",
          "A1",
        ),
        s(
          "Queries also sort and filter records for analysis.",
          "Analysis functions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-db-4",
      difficulty: "standard",
      prompt:
        "Explain why databases are better than spreadsheets for large datasets.",
      answer: {
        type: "text",
        accepted: [
          "Handle relationships between tables",
          "Support complex queries and filters",
          "Manage large volumes efficiently",
          "Enforce data integrity and security",
        ],
      },
      finalAnswer:
        "Databases handle relationships, complex queries and large data volumes with better integrity and security than spreadsheets.",
      steps: [
        s(
          "Databases link multiple tables — e.g., students to courses — via keys.",
          "Relational advantage.",
          "A1",
        ),
        s(
          "They handle large data volumes and complex queries efficiently.",
          "Scalability and query power.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Presentation software                                               */
/* ------------------------------------------------------------------ */

const presentations = makeConcept({
  slug: "presentation-software",
  title: "Presentation software",
  summary:
    "Describe presentation software features — slides, layouts, animations and multimedia.",
  lesson: {
    objectives: [
      "Describe presentation software features",
      "Create effective presentation slides",
      "Use multimedia elements appropriately",
    ],
    explanation: [
      "Presentation software creates slide shows for communicating ideas — Microsoft PowerPoint, LibreOffice Impress, Google Slides. Features include slide layouts (title, content, two-column), text formatting, images and charts, transitions between slides, animations within slides, and slide shows.",
      "Effective presentations follow design principles: one main idea per slide, minimal text (use bullet points), consistent design (fonts, colours, backgrounds), high-quality images, and clear structure (introduction, body, conclusion). Too much text overwhelms audiences; visuals communicate better.",
      "Multimedia elements include images, charts, audio and video. Used appropriately they enhance understanding — a chart shows data better than numbers; a video demonstrates a process. Overuse distracts — animations should support content, not decorate it.",
    ],
    keyFacts: [
      {
        title: "Presentation software",
        statement: "Creates slide shows — PowerPoint, Impress, Google Slides.",
      },
      {
        title: "One idea per slide",
        statement: "Keep slides focused — minimal text, clear visuals.",
      },
      {
        title: "Transitions/animations",
        statement: "Effects between and within slides — use sparingly.",
      },
    ],
    workedExample: {
      problem:
        "A student wants to present a research project. What are three design principles for effective slides?",
      steps: [
        "One main idea per slide — don't overcrowd.",
        "Use bullet points, not paragraphs.",
        "Consistent fonts, colours and layouts.",
      ],
      answer:
        "One idea per slide, minimal text with bullet points, consistent design.",
    },
    commonMistakes: [
      "Too much text on slides — audiences can't read and listen simultaneously",
      "Too many colours/fonts — inconsistent design looks unprofessional",
      "Overusing animations — they distract from content",
    ],
    realLifeLink:
      "Kenyan businesses use presentations for proposals, reports and training — visual communication is essential.",
  },
  principles: [
    {
      kind: "principle",
      title: "One idea per slide",
      statement: "Each slide should convey one main point — keep text minimal.",
    },
    {
      kind: "principle",
      title: "Visual communication",
      statement:
        "Use images, charts and consistent design to communicate effectively.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-comp-pres-1",
      difficulty: "foundation",
      prompt: "Which software is used for creating presentations?",
      answer: {
        type: "mcq",
        options: ["Word", "Excel", "PowerPoint", "Access"],
        correctIndex: 2,
      },
      finalAnswer: "PowerPoint",
      steps: [
        s(
          "PowerPoint and similar software create slide presentations; Word does documents.",
          "Match software to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-pres-2",
      difficulty: "foundation",
      prompt: "The best practice for text on presentation slides is:",
      answer: {
        type: "mcq",
        options: [
          "Long paragraphs",
          "Minimal text with bullet points",
          "Small fonts",
          "Many colours",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Minimal text with bullet points",
      steps: [
        s(
          "Slides should have minimal text — audiences can't read paragraphs while listening.",
          "Match practice to effectiveness.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-pres-3",
      difficulty: "standard",
      prompt: "State two principles of effective presentation design.",
      answer: {
        type: "text",
        accepted: [
          "One main idea per slide",
          "Consistent fonts and colours",
          "High-quality images",
          "Clear structure (intro, body, conclusion)",
        ],
      },
      finalAnswer:
        "Any two: one idea per slide; consistent design; quality images; clear structure.",
      steps: [
        s(
          "Each slide should convey one idea — not overcrowd with information.",
          "Focus principle.",
          "A1",
        ),
        s(
          "Consistent fonts, colours and layouts create professional appearance.",
          "Consistency principle.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-pres-4",
      difficulty: "standard",
      prompt:
        "Explain why animations should be used sparingly in presentations.",
      answer: {
        type: "text",
        accepted: [
          "They can distract from content",
          "Overuse looks unprofessional",
          "They slow down the presentation",
          "Animations should support, not dominate",
        ],
      },
      finalAnswer:
        "Animations distract audiences and look unprofessional when overused — they should support content, not dominate.",
      steps: [
        s(
          "Excessive animations distract audiences from the message.",
          "Distraction problem.",
          "A1",
        ),
        s(
          "They should emphasise key points, not decorate every element.",
          "Purposeful use.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Programming fundamentals                                            */
/* ------------------------------------------------------------------ */

const programming = makeConcept({
  slug: "programming-fundamentals",
  title: "Programming fundamentals",
  summary:
    "Introduce programming concepts — algorithms, flowcharts, variables, data types and basic structures.",
  lesson: {
    objectives: [
      "Define programming and algorithms",
      "Describe flowcharts and pseudocode",
      "Explain variables, data types and basic structures",
    ],
    explanation: [
      "Programming is writing instructions for a computer to follow. An algorithm is a step-by-step procedure for solving a problem — the logic behind a program. Programs are written in programming languages (Python, Java, C++) and translated to machine code the computer executes.",
      "Flowcharts visually represent algorithms using symbols: oval (start/end), rectangle (process), diamond (decision), parallelogram (input/output), arrows (flow). Pseudocode is a text version of an algorithm using plain language — closer to code but readable by humans.",
      "Variables are named storage locations holding data that can change. Data types include: integer (whole numbers), float (decimal numbers), string (text), boolean (true/false). Control structures include: sequence (step-by-step), selection (if-then-else — decisions), and iteration (loops — repetition).",
    ],
    keyFacts: [
      {
        title: "Algorithm",
        statement: "Step-by-step procedure for solving a problem.",
      },
      {
        title: "Flowchart symbols",
        statement:
          "Oval=start/end, rectangle=process, diamond=decision, parallelogram=I/O.",
      },
      {
        title: "Data types",
        statement:
          "Integer, float, string, boolean — what kind of data a variable holds.",
      },
    ],
    workedExample: {
      problem:
        "Write pseudocode to check if a number is positive, negative or zero.",
      steps: [
        "Input a number.",
        "If number > 0, output 'positive'; else if number < 0, output 'negative'; else output 'zero'.",
        "This uses selection (if-then-else) structure.",
      ],
      answer:
        "INPUT number; IF number>0 THEN OUTPUT 'positive' ELSE IF number<0 THEN OUTPUT 'negative' ELSE OUTPUT 'zero'.",
    },
    commonMistakes: [
      "Confusing algorithm with program — algorithm is the logic, program is the code",
      "Forgetting flowchart symbols — each has a specific meaning",
      "Using wrong data type — text can't be used in arithmetic",
    ],
    realLifeLink:
      "Every app on your phone — M-Pesa, WhatsApp, games — is a program built from algorithms.",
  },
  principles: [
    {
      kind: "definition",
      title: "Algorithm",
      statement: "A step-by-step procedure for solving a problem.",
    },
    {
      kind: "definition",
      title: "Variable",
      statement:
        "A named storage location holding data that can change during program execution.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-comp-prog-1",
      difficulty: "foundation",
      prompt: "An algorithm is:",
      answer: {
        type: "mcq",
        options: [
          "A computer language",
          "A step-by-step procedure for solving a problem",
          "A type of computer",
          "A programming error",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A step-by-step procedure for solving a problem",
      steps: [
        s(
          "An algorithm is the logic/procedure; a program is its implementation in code.",
          "Match term to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-prog-2",
      difficulty: "foundation",
      prompt: "In a flowchart, a diamond shape represents:",
      answer: {
        type: "mcq",
        options: ["Start/end", "Process", "Decision", "Input/output"],
        correctIndex: 2,
      },
      finalAnswer: "Decision",
      steps: [
        s(
          "Diamond = decision point (if-then); rectangle = process; oval = start/end.",
          "Match symbol to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-prog-3",
      difficulty: "standard",
      prompt: "State three data types and give an example of each.",
      answer: {
        type: "text",
        accepted: [
          "Integer (whole numbers — 42)",
          "Float (decimals — 3.14)",
          "String (text — 'hello')",
          "Boolean (true/false)",
        ],
      },
      finalAnswer:
        "Integer (42), float (3.14), string ('hello'), boolean (true/false).",
      steps: [
        s(
          "Integers hold whole numbers; floats hold decimals.",
          "Numeric types.",
          "A1",
        ),
        s(
          "Strings hold text; booleans hold true/false values.",
          "Text and logical types.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-prog-4",
      difficulty: "standard",
      prompt:
        "Explain the difference between sequence, selection and iteration.",
      answer: {
        type: "text",
        accepted: [
          "Sequence = step-by-step in order",
          "Selection = if-then-else decisions",
          "Iteration = loops/repetition",
          "All are control structures in programming",
        ],
      },
      finalAnswer:
        "Sequence executes steps in order; selection makes decisions (if-then); iteration repeats (loops).",
      steps: [
        s(
          "Sequence is straightforward step-by-step execution.",
          "Sequential structure.",
          "A1",
        ),
        s(
          "Selection chooses paths based on conditions; iteration repeats until a condition is met.",
          "Decision and repetition structures.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Computer security                                                   */
/* ------------------------------------------------------------------ */

const security = makeConcept({
  slug: "computer-security",
  title: "Computer security",
  summary:
    "Describe security threats, protection methods and data backup strategies.",
  lesson: {
    objectives: [
      "Identify common security threats",
      "Describe protection methods — passwords, antivirus, firewalls",
      "Explain data backup strategies",
    ],
    explanation: [
      "Security threats include: viruses (self-replicating programs damaging systems), worms (spreading without host files), Trojans (disguised as legitimate software), spyware (secretly monitors activity), ransomware (encrypts files demanding payment), phishing (fake emails stealing credentials), and hacking (unauthorised access).",
      "Protection methods: strong passwords (long, complex, unique), antivirus software (detects and removes malware), firewalls (block unauthorised access), updates (patch security vulnerabilities), backups (copies of important data), and user awareness (recognising phishing and suspicious links).",
      "Data backup means copying important files to a separate location — external hard drive, cloud storage, or another computer. Backups protect against hardware failure, viruses, ransomware and accidental deletion. The 3-2-1 rule: 3 copies, 2 different media, 1 offsite. Regular backups are essential — data loss is common and often irreversible.",
    ],
    keyFacts: [
      {
        title: "Virus vs worm vs Trojan",
        statement:
          "Virus needs host file; worm self-spreads; Trojan disguises as legitimate software.",
      },
      {
        title: "Firewall",
        statement: "Blocks unauthorised access to a network or computer.",
      },
      {
        title: "3-2-1 backup rule",
        statement: "3 copies, 2 different media, 1 offsite location.",
      },
    ],
    workedExample: {
      problem:
        "A business's files are encrypted by ransomware. What should they have done to prevent permanent loss?",
      steps: [
        "Regular backups would allow restoring files without paying ransom.",
        "Antivirus and updates might have prevented infection.",
        "The 3-2-1 backup rule ensures recoverable copies.",
      ],
      answer:
        "Regular backups (3-2-1 rule) would allow recovery without paying the ransom.",
    },
    commonMistakes: [
      "Using weak passwords — 'password123' is easily guessed",
      "Thinking antivirus alone is enough — updates and awareness also matter",
      "Not backing up data — ransomware and hardware failure cause permanent loss",
    ],
    realLifeLink:
      "Kenyan businesses increasingly face ransomware attacks — mobile money fraud and business email compromise are growing threats.",
  },
  principles: [
    {
      kind: "definition",
      title: "Malware",
      statement:
        "Malicious software — viruses, worms, Trojans, ransomware, spyware.",
    },
    {
      kind: "principle",
      title: "Defense in depth",
      statement:
        "Multiple security layers — passwords, antivirus, firewall, updates, backups.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-comp-sec-1",
      difficulty: "foundation",
      prompt: "Ransomware is malware that:",
      answer: {
        type: "mcq",
        options: [
          "Steals passwords only",
          "Encrypts files demanding payment",
          "Spreads via email only",
          "Damages hardware",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Encrypts files demanding payment",
      steps: [
        s(
          "Ransomware encrypts files and demands payment for the decryption key.",
          "Match malware to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-sec-2",
      difficulty: "foundation",
      prompt: "A firewall is used to:",
      answer: {
        type: "mcq",
        options: [
          "Speed up internet",
          "Block unauthorised access",
          "Create backups",
          "Encrypt files",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Block unauthorised access",
      steps: [
        s(
          "Firewalls monitor and block unauthorised network access.",
          "Match tool to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-sec-3",
      difficulty: "standard",
      prompt: "State two methods of protecting computer data.",
      answer: {
        type: "text",
        accepted: [
          "Regular backups",
          "Strong passwords",
          "Antivirus software",
          "Firewalls and updates",
        ],
      },
      finalAnswer:
        "Any two: backups; strong passwords; antivirus; firewalls/updates.",
      steps: [
        s(
          "Backups protect against data loss; strong passwords prevent unauthorised access.",
          "Data protection methods.",
          "A1",
        ),
        s(
          "Antivirus and firewalls block malware and unauthorised access.",
          "Threat prevention.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-comp-sec-4",
      difficulty: "standard",
      prompt: "Explain the 3-2-1 backup rule.",
      answer: {
        type: "text",
        accepted: [
          "3 copies of data",
          "2 different storage media",
          "1 offsite backup location",
          "Ensures data survives any single failure",
        ],
      },
      finalAnswer:
        "3 copies, 2 different media, 1 offsite — ensures data survives hardware failure, theft or disaster.",
      steps: [
        s(
          "Keep 3 copies of important data — original plus two backups.",
          "Redundancy.",
          "A1",
        ),
        s(
          "Use 2 different media (e.g., hard drive + cloud) and keep 1 offsite.",
          "Media diversity and offsite protection.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCompF3: GradeSeed = {
  subject: "kcse-computer-studies",
  grade: 3,
  strands: [
    {
      slug: "databases",
      title: "Databases",
      subStrands: [
        {
          slug: "databases",
          title: "Databases",
          description: "Tables, fields, records, queries and DBMS.",
          concepts: [databases],
        },
      ],
    },
    {
      slug: "applications",
      title: "Applications",
      subStrands: [
        {
          slug: "presentation-software",
          title: "Presentation software",
          description: "Slides, layouts, animations and multimedia.",
          concepts: [presentations],
        },
      ],
    },
    {
      slug: "programming",
      title: "Programming",
      subStrands: [
        {
          slug: "programming-fundamentals",
          title: "Programming fundamentals",
          description:
            "Algorithms, flowcharts, variables, data types and structures.",
          concepts: [programming],
        },
      ],
    },
    {
      slug: "security",
      title: "Security",
      subStrands: [
        {
          slug: "computer-security",
          title: "Computer security",
          description: "Threats, protection methods and data backup.",
          concepts: [security],
        },
      ],
    },
    ...kcseCsF3Extra,
  ],
};
