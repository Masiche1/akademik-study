import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Computer Studies — expansion                           */
/* Covers: number systems, HTML/CSS basics, spreadsheet functions,    */
/* database basics and emerging technologies.                          */
/* ------------------------------------------------------------------ */

const numberSystems = makeConcept({
  slug: "number-systems",
  title: "Number systems",
  summary:
    "Describe binary, octal, decimal and hexadecimal number systems and convert between them.",
  lesson: {
    objectives: [
      "Identify the base of each number system",
      "Convert between decimal and binary",
      "Explain why computers use binary",
    ],
    explanation: [
      "Number systems are ways of representing numbers using different bases. Decimal (base 10) uses digits 0-9 — what humans use daily. Binary (base 2) uses only 0 and 1 — the language of computers, since electronic switches have two states (on/off). Octal (base 8) uses 0-7; hexadecimal (base 16) uses 0-9 and A-F.",
      "Converting decimal to binary: repeatedly divide by 2 and record remainders. Example: 13 ÷ 2 = 6 r1, 6 ÷ 2 = 3 r0, 3 ÷ 2 = 1 r1, 1 ÷ 2 = 0 r1 → reading remainders bottom-up: 1101₂. Converting binary to decimal: multiply each digit by 2 raised to its position power. 1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = 13₁₀.",
      "Computers use binary because digital circuits are built from transistors that have two states — on (1) or off (0). All data — text, images, sound — is ultimately stored as binary digits (bits). Eight bits make a byte; hexadecimal is used as shorthand for binary (each hex digit = 4 bits). Understanding number systems is fundamental to programming and computing.",
    ],
    keyFacts: [
      {
        title: "Binary",
        statement: "Base 2 — digits 0 and 1; computers' language.",
      },
      {
        title: "Decimal",
        statement: "Base 10 — digits 0-9; human number system.",
      },
      {
        title: "Hexadecimal",
        statement: "Base 16 — digits 0-9, A-F; shorthand for binary.",
      },
    ],
    workedExample: {
      problem: "Convert decimal 10 to binary.",
      steps: [
        "10 ÷ 2 = 5 r0; 5 ÷ 2 = 2 r1; 2 ÷ 2 = 1 r0; 1 ÷ 2 = 0 r1.",
        "Read remainders bottom-up: 1010₂.",
      ],
      answer: "10₁₀ = 1010₂",
    },
    commonMistakes: [
      "Reading binary remainders top-down instead of bottom-up",
      "Forgetting hexadecimal uses letters A-F",
    ],
    realLifeLink:
      "IP addresses, colours (#FF0000) and memory sizes all use number systems — binary underlies everything.",
  },
  principles: [
    {
      kind: "definition",
      title: "Binary",
      statement: "Base-2 number system using only 0 and 1.",
    },
    {
      kind: "principle",
      title: "Bit and byte",
      statement: "A bit is one binary digit; 8 bits = 1 byte.",
    },
  ],
  questions: [
    q1(
      "kccs-f1-x1-01",
      "foundation",
      "Binary numbers use which digits?",
      mcq(["0-9", "0 and 1", "0-7", "0-9 and A-F"], 1),
      "0 and 1",
      ["Binary = base 2, digits 0 and 1.", "Match system."],
    ),
    q1(
      "kccs-f1-x1-02",
      "foundation",
      "Computers use binary because:",
      mcq(
        [
          "It is shorter",
          "Electronic circuits have two states — on/off",
          "It is faster to type",
          "It uses letters",
        ],
        1,
      ),
      "Electronic circuits have two states — on/off",
      ["Transistors switch between on (1) and off (0).", "Match reason."],
    ),
    q1(
      "kccs-f1-x1-03",
      "standard",
      "Convert decimal 5 to binary.",
      text(["101₂", "101"]),
      "101₂",
      [
        "5 ÷ 2 = 2 r1; 2 ÷ 2 = 1 r0; 1 ÷ 2 = 0 r1 → 101₂.",
        "Repeated division.",
      ],
    ),
    bq({
      key: "kccs-f1-x1-04",
      difficulty: "standard",
      prompt: "What is the difference between binary, octal and hexadecimal?",
      answer: text([
        "Binary base 2 (0-1), octal base 8 (0-7), hexadecimal base 16 (0-9, A-F)",
        "All use same digits",
        "Only binary exists",
      ]),
      finalAnswer:
        "Binary=base 2, octal=base 8, hexadecimal=base 16 — different digit sets and bases.",
      steps: [
        [
          "Binary uses 0-1; octal uses 0-7; hexadecimal uses 0-9 and A-F.",
          "Digit sets.",
          "B1",
        ],
        ["Bases: 2, 8 and 16 respectively.", "Bases.", "A1"],
      ],
    }),
    q1(
      "kccs-f1-x1-05",
      "standard",
      "One byte consists of:",
      mcq(["2 bits", "8 bits", "16 bits", "32 bits"], 1),
      "8 bits",
      ["8 bits = 1 byte.", "Match unit."],
    ),
  ],
});

const webBasics = makeConcept({
  slug: "web-development-basics",
  title: "Web development basics",
  summary: "Describe HTML and CSS — structure and presentation of web pages.",
  lesson: {
    objectives: [
      "Explain the roles of HTML and CSS",
      "Identify basic HTML elements",
      "Describe how CSS styles web pages",
    ],
    explanation: [
      "HTML (HyperText Markup Language) structures web content — headings, paragraphs, images, links, lists, tables. It uses tags like <h1> for headings, <p> for paragraphs, <a> for links, <img> for images. HTML defines WHAT content is; browsers display it.",
      "CSS (Cascading Style Sheets) controls presentation — colours, fonts, layout, spacing, responsiveness. It styles HTML elements using selectors and properties: color, font-size, margin, padding, display. CSS defines HOW content looks. Separating HTML (structure) from CSS (style) is best practice — change design without touching content.",
      "A web page combines HTML structure, CSS styling and JavaScript behaviour. Example: HTML creates a heading 'Welcome'; CSS makes it blue, large and centred; JavaScript makes it interactive. Understanding these basics helps create simple websites — increasingly important for business and personal branding.",
    ],
    keyFacts: [
      {
        title: "HTML",
        statement: "Structures web content — headings, links, images.",
      },
      { title: "CSS", statement: "Styles web pages — colours, fonts, layout." },
      { title: "JavaScript", statement: "Adds interactivity to web pages." },
    ],
    workedExample: {
      problem: "What does <h1>Welcome</h1> do?",
      steps: [
        "<h1> is an HTML heading tag.",
        "It displays 'Welcome' as a top-level heading.",
      ],
      answer:
        "<h1>Welcome</h1> displays 'Welcome' as a level-1 heading in the browser.",
    },
    commonMistakes: [
      "Confusing HTML and CSS — HTML structures, CSS styles",
      "Thinking HTML is a programming language — it's a markup language",
    ],
    realLifeLink:
      "Every website — including this app's pages — is built with HTML, CSS and JavaScript.",
  },
  principles: [
    {
      kind: "definition",
      title: "HTML",
      statement: "Markup language for structuring web content.",
    },
    {
      kind: "definition",
      title: "CSS",
      statement: "Style sheet language for web page presentation.",
    },
  ],
  questions: [
    q1(
      "kccs-f1-x1-06",
      "foundation",
      "HTML is used to:",
      mcq(
        [
          "Style web pages",
          "Structure web content",
          "Connect to internet",
          "Store data",
        ],
        1,
      ),
      "Structure web content",
      ["HTML = structure (tags for headings, links, images).", "Match role."],
    ),
    q1(
      "kccs-f1-x1-07",
      "foundation",
      "CSS is used to:",
      mcq(
        [
          "Structure content",
          "Style web pages — colours, fonts, layout",
          "Store databases",
          "Send emails",
        ],
        1,
      ),
      "Style web pages — colours, fonts, layout",
      ["CSS = presentation.", "Match role."],
    ),
    q1(
      "kccs-f1-x1-08",
      "standard",
      "Name two basic HTML tags.",
      text([
        "<h1> heading",
        "<p> paragraph",
        "<a> link",
        "<img> image",
        "<ul>/<ol> lists",
        "<table> table",
      ]),
      "Any two.",
      ["Common tags structure page content.", "List tags."],
    ),
    bq({
      key: "kccs-f1-x1-09",
      difficulty: "standard",
      prompt: "What is the difference between HTML and CSS?",
      answer: text([
        "HTML structures content; CSS styles appearance",
        "Both do the same thing",
        "HTML styles; CSS structures",
        "CSS is a database",
      ]),
      finalAnswer:
        "HTML defines WHAT content is; CSS defines HOW it looks — separating structure from style.",
      steps: [
        ["HTML = structure (tags, elements).", "HTML role.", "B1"],
        ["CSS = style (colours, fonts, layout).", "CSS role.", "A1"],
      ],
    }),
    q1(
      "kccs-f1-x1-10",
      "standard",
      "JavaScript adds to web pages:",
      mcq(
        [
          "Colour only",
          "Interactivity and behaviour",
          "Structure only",
          "Storage only",
        ],
        1,
      ),
      "Interactivity and behaviour",
      ["JavaScript makes pages interactive.", "Match role."],
    ),
  ],
});

const spreadsheets = makeConcept({
  slug: "spreadsheet-functions",
  title: "Spreadsheet functions",
  summary:
    "Describe common spreadsheet functions — SUM, AVERAGE, IF, VLOOKUP — and their uses.",
  lesson: {
    objectives: [
      "Identify common spreadsheet functions",
      "Apply SUM and AVERAGE functions",
      "Use IF and VLOOKUP for decisions and lookups",
    ],
    explanation: [
      "Spreadsheets automate calculations — functions perform operations on cell ranges. SUM adds values: =SUM(A1:A10) totals a range. AVERAGE calculates mean: =AVERAGE(B2:B20). COUNT counts cells with numbers; MAX/MIN find largest/smallest values. These basic functions handle most school and business calculations.",
      "Logical function IF makes decisions: =IF(A1>50,\"Pass\",\"Fail\") returns 'Pass' if condition true, else 'Fail'. Nested IFs handle multiple conditions. VLOOKUP searches a table vertically: =VLOOKUP(value, range, column, FALSE) finds matching value in first column and returns data from another column — used for price lists, grade lookups, employee data.",
      "Other useful functions: CONCATENATE/& joins text; TODAY() returns current date; COUNTIF counts cells meeting criteria; SUMIF sums cells meeting criteria. Mastering these functions turns spreadsheets into powerful business tools — budgets, grade books, inventory, payroll.",
    ],
    keyFacts: [
      {
        title: "SUM/AVERAGE",
        statement: "Add values / calculate mean in a range.",
      },
      {
        title: "IF",
        statement:
          "Logical function returning different values based on condition.",
      },
      {
        title: "VLOOKUP",
        statement: "Searches table and returns matching value.",
      },
    ],
    workedExample: {
      problem: "Write a formula to total sales in cells B2:B50.",
      steps: ["Use SUM with the range B2:B50.", "Formula: =SUM(B2:B50)."],
      answer: "=SUM(B2:B50)",
    },
    commonMistakes: [
      "Forgetting = sign before function",
      "VLOOKUP range not sorted or missing FALSE for exact match",
    ],
    realLifeLink:
      "Businesses use spreadsheets for budgets and payroll — functions automate repetitive calculations.",
  },
  principles: [
    {
      kind: "definition",
      title: "Spreadsheet function",
      statement: "A predefined formula performing calculations on cell data.",
    },
    {
      kind: "principle",
      title: "VLOOKUP",
      statement: "Vertical lookup returning data from matching row.",
    },
  ],
  questions: [
    q1(
      "kccs-f1-x1-11",
      "foundation",
      "The function to add a range is:",
      mcq(["=AVERAGE()", "=SUM()", "=COUNT()", "=MAX()"], 1),
      "=SUM()",
      ["SUM adds values in a range.", "Match function."],
    ),
    q1(
      "kccs-f1-x1-12",
      "foundation",
      "=AVERAGE(B2:B20) calculates:",
      mcq(
        [
          "Total",
          "Mean of values in B2:B20",
          "Largest value",
          "Count of cells",
        ],
        1,
      ),
      "Mean of values in B2:B20",
      ["AVERAGE returns the mean.", "Match function."],
    ),
    q1(
      "kccs-f1-x1-13",
      "standard",
      'What does =IF(A1>50,"Pass","Fail") do?',
      text([
        "Returns 'Pass' if A1>50, else 'Fail'",
        "Adds A1 and 50",
        "Counts cells over 50",
        "Nothing — invalid formula",
      ]),
      "Returns 'Pass' if A1>50, else 'Fail'",
      [
        "IF tests condition and returns different results.",
        "Explain function.",
      ],
    ),
    bq({
      key: "kccs-f1-x1-14",
      difficulty: "standard",
      prompt: "Explain VLOOKUP with an example use.",
      answer: text([
        "Searches first column of table and returns value from another column",
        "Used for price lists, grade lookups, employee data",
        "Vertical lookup function",
      ]),
      finalAnswer:
        "VLOOKUP searches a table's first column and returns matching data from another column — e.g. finding a product's price.",
      steps: [
        [
          "VLOOKUP(value, range, col, FALSE) finds match in first column.",
          "How it works.",
          "B1",
        ],
        [
          "Used for price lists, grades, employee records.",
          "Applications.",
          "A1",
        ],
      ],
    }),
    q1(
      "kccs-f1-x1-15",
      "standard",
      "COUNTIF is used to:",
      mcq(
        [
          "Add numbers",
          "Count cells meeting a condition",
          "Average values",
          "Sort data",
        ],
        1,
      ),
      "Count cells meeting a condition",
      ["COUNTIF counts cells matching criteria.", "Match function."],
    ),
  ],
});

const databases = makeConcept({
  slug: "database-basics",
  title: "Database basics",
  summary:
    "Describe databases — tables, records, fields — and their advantages over manual records.",
  lesson: {
    objectives: [
      "Define a database and its components",
      "Compare databases with manual records",
      "Explain the role of a DBMS",
    ],
    explanation: [
      "A database is an organised collection of related data — stored electronically for easy access and management. Components: tables (grids of data), fields/columns (categories like Name, Date, Score), records/rows (individual entries), and primary keys (unique identifiers for each record). A database management system (DBMS) like MySQL, MS Access or SQLite manages the data — creating, updating, querying and securing it.",
      "Databases replace manual records (files, exercise books) — advantages: faster searching (find a record in seconds), data consistency (single source of truth), reduced redundancy (no duplicate entries), security (passwords, permissions), multiple-user access, backups and reporting. Queries (SQL) extract exactly the data needed — 'SELECT * FROM students WHERE grade=4'.",
      "Applications: schools (student records, results), hospitals (patient records), banks (accounts, transactions), businesses (inventory, sales, HR). Understanding database basics is essential for modern data-driven work — and for studying computer science further.",
    ],
    keyFacts: [
      { title: "Database", statement: "Organised collection of related data." },
      {
        title: "Field/Record",
        statement: "Column = category; row = one entry.",
      },
      {
        title: "DBMS",
        statement: "Software managing database data — MySQL, Access, SQLite.",
      },
    ],
    workedExample: {
      problem: "In a students table, what is a 'record'?",
      steps: ["A record is one row.", "It contains all data for one student."],
      answer:
        "A record is a single row containing all data for one student (e.g. name, grade, scores).",
    },
    commonMistakes: [
      "Confusing fields and records — fields are columns, records are rows",
      "Thinking databases are just spreadsheets — DBMS manages relationships and multiple users",
    ],
    realLifeLink:
      "M-Pesa and banks run on massive databases — every transaction is a record.",
  },
  principles: [
    {
      kind: "definition",
      title: "Database",
      statement:
        "An organised collection of related data managed electronically.",
    },
    {
      kind: "definition",
      title: "DBMS",
      statement:
        "Software that manages database creation, access and security.",
    },
  ],
  questions: [
    q1(
      "kccs-f1-x1-16",
      "foundation",
      "A database is:",
      mcq(
        [
          "A type of computer",
          "An organised collection of related data",
          "A programming language",
          "A website",
        ],
        1,
      ),
      "An organised collection of related data",
      ["Databases store structured data electronically.", "Match definition."],
    ),
    q1(
      "kccs-f1-x1-17",
      "foundation",
      "In a database table, a 'field' is:",
      mcq(["A row", "A column/category of data", "A table", "A record"], 1),
      "A column/category of data",
      ["Fields = columns (Name, Date, Score).", "Match term."],
    ),
    q1(
      "kccs-f1-x1-18",
      "standard",
      "State two advantages of databases over manual records.",
      text([
        "Faster searching",
        "Data consistency",
        "Reduced duplication",
        "Security and backups",
        "Multiple users",
        "Easy reporting",
      ]),
      "Any two.",
      ["Databases offer speed, consistency and security.", "List advantages."],
    ),
    bq({
      key: "kccs-f1-x1-19",
      difficulty: "standard",
      prompt: "What is a DBMS? Give an example.",
      answer: text([
        "Database management system — software managing data",
        "MySQL, MS Access, SQLite are examples",
        "It creates, updates, queries and secures databases",
      ]),
      finalAnswer:
        "A DBMS is software managing database data — e.g. MySQL, MS Access, SQLite.",
      steps: [
        ["DBMS = Database Management System.", "Definition.", "B1"],
        ["Examples: MySQL, Access, SQLite.", "Examples.", "A1"],
      ],
    }),
    q1(
      "kccs-f1-x1-20",
      "standard",
      "A 'record' in a database is:",
      mcq(
        [
          "A column",
          "A single row of data for one entry",
          "The whole table",
          "A field name",
        ],
        1,
      ),
      "A single row of data for one entry",
      ["Records = rows; each is one item (e.g. one student).", "Match term."],
    ),
  ],
});

const emerging = makeConcept({
  slug: "emerging-technologies",
  title: "Emerging technologies",
  summary:
    "Describe emerging technologies — AI, IoT, cloud computing — and their impact on society.",
  lesson: {
    objectives: [
      "Define AI, IoT and cloud computing",
      "Describe their applications",
      "Discuss their impact on society",
    ],
    explanation: [
      "Artificial Intelligence (AI) enables machines to perform tasks requiring human intelligence — learning, reasoning, language, vision. Applications: voice assistants (Siri, Alexa), recommendation systems (Netflix, Jumia), chatbots, medical diagnosis, self-driving cars, fraud detection. Machine learning lets AI improve from data.",
      "Internet of Things (IoT) connects everyday devices to the internet — smart homes (lights, thermostats), wearables (fitness trackers), smart meters, connected cars, agricultural sensors. IoT enables remote monitoring and automation — e.g. checking farm soil moisture from a phone.",
      "Cloud computing delivers computing services over the internet — storage (Google Drive, Dropbox), software (SaaS like Google Docs), platforms (PaaS) and infrastructure (IaaS). Benefits: access anywhere, lower costs, automatic updates, scalability. Impacts: job changes (automation), privacy concerns, digital divide, new opportunities. These technologies are transforming Kenyan life — M-Pesa, e-commerce, online learning.",
    ],
    keyFacts: [
      {
        title: "AI",
        statement:
          "Machines performing intelligent tasks — learning, reasoning, vision.",
      },
      {
        title: "IoT",
        statement: "Everyday devices connected to the internet.",
      },
      {
        title: "Cloud computing",
        statement: "Computing services delivered over the internet.",
      },
    ],
    workedExample: {
      problem: "How does IoT help farming?",
      steps: [
        "Sensors monitor soil moisture and weather.",
        "Data sent to farmer's phone — irrigation decisions improve.",
      ],
      answer:
        "IoT sensors monitor fields remotely — farmers get real-time data for better irrigation and yields.",
    },
    commonMistakes: [
      "Thinking AI is conscious — it's pattern recognition and computation",
      "Believing cloud means no internet needed — it requires connectivity",
    ],
    realLifeLink:
      "Kenyan farmers use IoT sensors and mobile apps for weather and market prices — technology transforming agriculture.",
  },
  principles: [
    {
      kind: "definition",
      title: "AI",
      statement:
        "Machines performing tasks that require human-like intelligence.",
    },
    {
      kind: "definition",
      title: "IoT",
      statement: "Network of everyday devices connected to the internet.",
    },
    {
      kind: "definition",
      title: "Cloud computing",
      statement: "Delivery of computing services over the internet.",
    },
  ],
  questions: [
    q1(
      "kccs-f1-x1-21",
      "foundation",
      "AI stands for:",
      mcq(
        [
          "Automatic Internet",
          "Artificial Intelligence",
          "Advanced Information",
          "Automated Input",
        ],
        1,
      ),
      "Artificial Intelligence",
      ["AI = machines performing intelligent tasks.", "Match acronym."],
    ),
    q1(
      "kccs-f1-x1-22",
      "foundation",
      "IoT refers to:",
      mcq(
        [
          "Internet of Teachers",
          "Internet of Things — connected devices",
          "Input of Text",
          "Internal Office Tool",
        ],
        1,
      ),
      "Internet of Things — connected devices",
      ["IoT connects everyday devices online.", "Match acronym."],
    ),
    q1(
      "kccs-f1-x1-23",
      "standard",
      "State two applications of AI.",
      text([
        "Voice assistants",
        "Recommendation systems",
        "Medical diagnosis",
        "Fraud detection",
        "Chatbots",
        "Self-driving cars",
        "Image recognition",
      ]),
      "Any two.",
      ["AI is used across many fields.", "List applications."],
    ),
    bq({
      key: "kccs-f1-x1-24",
      difficulty: "standard",
      prompt: "What is cloud computing and one benefit?",
      answer: text([
        "Computing services delivered over internet",
        "Benefits: access anywhere, lower cost, automatic updates",
        "Google Drive, Dropbox are examples",
      ]),
      finalAnswer:
        "Cloud computing delivers services (storage, software) over the internet — enabling access anywhere at lower cost.",
      steps: [
        [
          "Cloud = services over internet, not local storage.",
          "Definition.",
          "B1",
        ],
        ["Benefits include anywhere access and lower costs.", "Benefit.", "A1"],
      ],
    }),
    q1(
      "kccs-f1-x1-25",
      "standard",
      "An example of IoT in Kenya is:",
      mcq(
        [
          "A desktop computer",
          "Smartphones with sensors connected to internet",
          "A library book",
          "A paper map",
        ],
        1,
      ),
      "Smartphones with sensors connected to internet",
      ["Smartphones with GPS, cameras etc. are IoT devices.", "Match example."],
    ),
  ],
});

export const kcseCsF1Extra: StrandSeed[] = [
  {
    slug: "extra-computer",
    title: "Extra Computer Studies",
    subStrands: [
      {
        slug: "number-systems",
        title: "Number systems",
        description:
          "Binary, octal, decimal and hexadecimal systems and conversion.",
        concepts: [numberSystems],
      },
      {
        slug: "web-development",
        title: "Web development basics",
        description:
          "HTML structure, CSS styling and JavaScript interactivity.",
        concepts: [webBasics],
      },
      {
        slug: "spreadsheet-functions",
        title: "Spreadsheet functions",
        description: "SUM, AVERAGE, IF, VLOOKUP and other functions.",
        concepts: [spreadsheets],
      },
      {
        slug: "database-basics",
        title: "Database basics",
        description: "Tables, records, fields and DBMS.",
        concepts: [databases],
      },
      {
        slug: "emerging-tech",
        title: "Emerging technologies",
        description: "AI, IoT and cloud computing.",
        concepts: [emerging],
      },
    ],
  },
];
