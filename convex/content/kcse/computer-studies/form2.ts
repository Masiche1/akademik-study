import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCsF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Computer Studies — old 8-4-4 syllabus.
 * Covers: computer networks, operating systems, word
 * processing, spreadsheets, and the internet. */

/* ------------------------------------------------------------------ */
/* Computer networks                                                   */
/* ------------------------------------------------------------------ */

const networks = makeConcept({
  slug: "computer-networks",
  title: "Computer networks",
  summary:
    "Describe types of networks, network components and the benefits of networking.",
  lesson: {
    objectives: [
      "Distinguish LAN, WAN and MAN",
      "Describe network components and topologies",
      "Explain the benefits of computer networking",
    ],
    explanation: [
      "A network connects computers to share resources — files, printers, internet. LAN (Local Area Network) covers a small area — a school or office. MAN (Metropolitan Area Network) covers a city. WAN (Wide Area Network) covers large distances — the internet is the largest WAN.",
      "Network components include: client computers (user workstations), servers (provide services — files, email, web), network cards (NICs — connect computers), cables or wireless access points (connect physically), switches and routers (direct traffic), and modems (connect to internet).",
      "Network topologies describe physical layout: star (all connect to central switch — most common), bus (single cable), ring (circular), mesh (all connected — most reliable). Networking benefits include resource sharing (one printer for all), file sharing, communication (email, chat), centralised management and cost savings.",
    ],
    keyFacts: [
      {
        title: "LAN",
        statement: "Local Area Network — small area like a school or office.",
      },
      {
        title: "WAN",
        statement:
          "Wide Area Network — large distances; the internet is the largest.",
      },
      {
        title: "Star topology",
        statement:
          "All computers connect to a central switch — the most common layout.",
      },
    ],
    workedExample: {
      problem:
        "A school wants to connect all computers to share files and one printer. What network type and topology would you recommend?",
      steps: [
        "A school is a small area — LAN is appropriate.",
        "Star topology is most common and reliable for LANs.",
        "A server would manage shared files and the printer.",
      ],
      answer:
        "LAN with star topology — server for files/printer, clients for students.",
    },
    commonMistakes: [
      "Confusing LAN and WAN — LAN is local, WAN is wide",
      "Thinking networks only share internet — they share files, printers and resources",
      "Believing star topology is fragile — it is actually the most reliable common layout",
    ],
    realLifeLink:
      "Kenyan schools increasingly use LANs to share learning resources and connect to the internet.",
  },
  principles: [
    {
      kind: "definition",
      title: "Network",
      statement: "A system connecting computers to share resources.",
    },
    {
      kind: "definition",
      title: "Topology",
      statement: "The physical layout of a network — star, bus, ring, mesh.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-comp-net-1",
      difficulty: "foundation",
      prompt: "A network covering a small area like a school is a:",
      answer: {
        type: "mcq",
        options: ["WAN", "MAN", "LAN", "PAN"],
        correctIndex: 2,
      },
      finalAnswer: "LAN",
      steps: [
        s(
          "LAN = Local Area Network — covers a small area like a school or office.",
          "Match network type to scale.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-net-2",
      difficulty: "foundation",
      prompt: "In a star topology, all computers connect to:",
      answer: {
        type: "mcq",
        options: [
          "Each other",
          "A central switch",
          "A single cable",
          "In a ring",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A central switch",
      steps: [
        s(
          "Star topology has all computers connected to a central switch or hub.",
          "Match topology to layout.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-net-3",
      difficulty: "standard",
      prompt: "State two benefits of computer networking.",
      answer: {
        type: "text",
        accepted: [
          "Resource sharing (files, printers)",
          "Communication (email, chat)",
          "Centralised management",
          "Cost savings",
        ],
      },
      finalAnswer:
        "Any two: resource sharing; communication; centralised management; cost savings.",
      steps: [
        s(
          "Networks allow sharing files, printers and other resources.",
          "Resource benefit.",
          "A1",
        ),
        s(
          "They enable communication and reduce costs through shared resources.",
          "Communication and economic benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-net-4",
      difficulty: "standard",
      prompt: "Explain the difference between a client and a server.",
      answer: {
        type: "text",
        accepted: [
          "Client requests services; server provides them",
          "Client is user workstation; server manages resources",
          "Clients are individual computers; server is central",
          "Server stores shared files; clients access them",
        ],
      },
      finalAnswer:
        "Clients request services; servers provide them — servers manage shared resources like files and printers.",
      steps: [
        s(
          "Clients are user workstations that request services.",
          "Client role.",
          "A1",
        ),
        s(
          "Servers provide services — files, email, web access — to clients.",
          "Server role.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Operating systems                                                   */
/* ------------------------------------------------------------------ */

const operatingSystems = makeConcept({
  slug: "operating-systems",
  title: "Operating systems",
  summary:
    "Describe the functions of operating systems and common types used on computers.",
  lesson: {
    objectives: [
      "Explain the functions of an operating system",
      "Compare common operating systems",
      "Describe file management in an OS",
    ],
    explanation: [
      "The operating system (OS) manages hardware and provides an interface for users and applications. Functions include: memory management (allocating RAM to programs), process management (running applications), file management (organising files in folders), device management (controlling hardware), user interface (GUI or command line), and security (passwords, permissions).",
      "Common OS types: Windows (Microsoft — most common on PCs, user-friendly GUI), Linux (open source — free, secure, used on servers and Android), macOS (Apple — for Macs, user-friendly), Android (Google — mobile OS), iOS (Apple — iPhones). Each has different strengths: Windows for compatibility, Linux for security and cost, macOS for design.",
      "File management in an OS uses folders/directories to organise files hierarchically. Operations include creating, renaming, moving, copying, deleting files and folders. File extensions (.docx, .xlsx, .jpg) indicate file type. The OS provides tools like Windows Explorer or Finder for file management.",
    ],
    keyFacts: [
      {
        title: "OS functions",
        statement:
          "Memory, process, file and device management plus user interface.",
      },
      {
        title: "Windows",
        statement:
          "Most common PC OS — user-friendly GUI, broad compatibility.",
      },
      {
        title: "Linux",
        statement:
          "Open source OS — free, secure, used on servers and Android.",
      },
    ],
    workedExample: {
      problem:
        "A school wants to set up computers for students with limited budget. Which OS would you recommend and why?",
      steps: [
        "Budget is limited — free software is preferred.",
        "Linux is free, secure and reliable.",
        "It supports educational software and is virus-resistant.",
      ],
      answer:
        "Linux — free, secure and reliable, ideal for budget-constrained schools.",
    },
    commonMistakes: [
      "Thinking the OS is just the desktop — it manages all hardware and software",
      "Confusing OS with application software — OS manages, apps do tasks",
      "Believing all OS are the same — they differ in cost, security and features",
    ],
    realLifeLink:
      "Android — based on Linux — runs on over 3 billion phones worldwide, making it the most used OS.",
  },
  principles: [
    {
      kind: "definition",
      title: "Operating system",
      statement:
        "System software managing hardware and providing user interface.",
    },
    {
      kind: "definition",
      title: "File management",
      statement: "Organising files in folders hierarchically within the OS.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-comp-os-1",
      difficulty: "foundation",
      prompt: "The main function of an operating system is to:",
      answer: {
        type: "mcq",
        options: [
          "Create documents",
          "Manage hardware and provide user interface",
          "Connect to internet",
          "Print documents",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Manage hardware and provide user interface",
      steps: [
        s(
          "The OS manages memory, processes, files and devices — providing the platform for everything.",
          "Match function to role.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-os-2",
      difficulty: "foundation",
      prompt: "Which operating system is open source and free?",
      answer: {
        type: "mcq",
        options: ["Windows", "macOS", "Linux", "iOS"],
        correctIndex: 2,
      },
      finalAnswer: "Linux",
      steps: [
        s(
          "Linux is open source and free; Windows and macOS are proprietary; iOS is for iPhones.",
          "Match OS to its licensing.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-os-3",
      difficulty: "standard",
      prompt: "State two functions of an operating system.",
      answer: {
        type: "text",
        accepted: [
          "Memory management",
          "Process management",
          "File management",
          "Device management",
          "User interface",
        ],
      },
      finalAnswer:
        "Any two: memory management; process management; file management; device management; user interface.",
      steps: [
        s(
          "The OS allocates memory and manages running processes.",
          "Resource management.",
          "A1",
        ),
        s(
          "It manages files and devices and provides the user interface.",
          "File, device and interface functions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-os-4",
      difficulty: "standard",
      prompt: "Explain why file extensions are useful.",
      answer: {
        type: "text",
        accepted: [
          "They indicate file type (.docx = document, .jpg = image)",
          "They help the OS choose the right program to open files",
          "They prevent opening wrong file types",
          "They organise files by type",
        ],
      },
      finalAnswer:
        "File extensions indicate file type — helping the OS choose the right program and preventing errors.",
      steps: [
        s(
          "Extensions like .docx or .jpg tell the OS what kind of file it is.",
          "Type identification.",
          "A1",
        ),
        s(
          "The OS uses extensions to select the correct application to open files.",
          "Application association.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Word processing                                                     */
/* ------------------------------------------------------------------ */

const wordProcessing = makeConcept({
  slug: "word-processing",
  title: "Word processing",
  summary:
    "Describe the features and uses of word processing software for creating documents.",
  lesson: {
    objectives: [
      "Describe word processing features",
      "Use formatting tools effectively",
      "Create and edit professional documents",
    ],
    explanation: [
      "Word processing software creates and edits text documents. Features include: text entry and editing (insert, delete, cut, copy, paste), formatting (fonts, sizes, bold, italic, underline, alignment, spacing), page layout (margins, headers, footers, page numbers), tables and columns, mail merge (personalised letters), and spell check/grammar.",
      "Formatting tools make documents professional: choose readable fonts (Times New Roman, Arial), use headings and styles for structure, align text consistently, use line spacing and paragraph spacing, and add headers/footers for identification. Consistent formatting creates a polished look.",
      "Common uses include: letters (formal and informal), reports, essays, resumes/CVs, meeting minutes, notices and publications. Word processing is essential for business documents, school assignments and official correspondence.",
    ],
    keyFacts: [
      {
        title: "Word processor",
        statement:
          "Software for creating and editing text documents — Microsoft Word, LibreOffice Writer.",
      },
      {
        title: "Mail merge",
        statement:
          "Creating personalised letters from a template and data source.",
      },
      {
        title: "Formatting",
        statement:
          "Fonts, styles, alignment, spacing — making documents professional.",
      },
    ],
    workedExample: {
      problem:
        "A secretary needs to send personalised letters to 100 customers. Which word processing feature is most useful?",
      steps: [
        "Mail merge creates personalised letters from a template.",
        "Customer names and addresses come from a data source.",
        "Each letter is personalised automatically.",
      ],
      answer:
        "Mail merge — it personalises letters automatically from a template and data source.",
    },
    commonMistakes: [
      "Using too many fonts — consistency is more professional",
      "Ignoring spell check — errors reduce credibility",
      "Not saving work — losing work is frustrating and costly",
    ],
    realLifeLink:
      "Kenyan businesses use word processing for letters, reports and official documents — essential office software.",
  },
  principles: [
    {
      kind: "definition",
      title: "Word processor",
      statement:
        "Software for creating, editing and formatting text documents.",
    },
    {
      kind: "definition",
      title: "Mail merge",
      statement:
        "Creating personalised documents from a template and data source.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-comp-wp-1",
      difficulty: "foundation",
      prompt: "Which software is used for creating documents?",
      answer: {
        type: "mcq",
        options: ["Excel", "Word", "PowerPoint", "Access"],
        correctIndex: 1,
      },
      finalAnswer: "Word",
      steps: [
        s(
          "Word processors like Microsoft Word create and edit documents; Excel does spreadsheets.",
          "Match software to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-wp-2",
      difficulty: "foundation",
      prompt: "Mail merge is used to:",
      answer: {
        type: "mcq",
        options: [
          "Send emails only",
          "Create personalised documents from a template",
          "Print documents",
          "Save files",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Create personalised documents from a template",
      steps: [
        s(
          "Mail merge combines a template with data to create personalised letters or labels.",
          "Match feature to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-wp-3",
      difficulty: "standard",
      prompt: "State two formatting features that make documents professional.",
      answer: {
        type: "text",
        accepted: [
          "Consistent fonts and styles",
          "Proper alignment and spacing",
          "Headers and footers",
          "Page numbers",
        ],
      },
      finalAnswer:
        "Any two: consistent fonts/styles; alignment/spacing; headers/footers; page numbers.",
      steps: [
        s(
          "Consistent fonts and styles create a uniform professional appearance.",
          "Consistency benefit.",
          "A1",
        ),
        s(
          "Proper alignment, spacing, headers and page numbers add polish.",
          "Layout features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-wp-4",
      difficulty: "standard",
      prompt: "Explain why spell check is important in word processing.",
      answer: {
        type: "text",
        accepted: [
          "Identifies spelling errors automatically",
          "Improves document quality and credibility",
          "Saves time checking manually",
          "Professional documents should be error-free",
        ],
      },
      finalAnswer:
        "Spell check identifies errors automatically — improving quality and saving time.",
      steps: [
        s(
          "Spell check flags misspellings instantly — faster than manual checking.",
          "Efficiency benefit.",
          "A1",
        ),
        s(
          "Error-free documents look professional and credible.",
          "Quality benefit.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Spreadsheets                                                        */
/* ------------------------------------------------------------------ */

const spreadsheets = makeConcept({
  slug: "spreadsheets",
  title: "Spreadsheets",
  summary:
    "Describe spreadsheet features — cells, formulas, functions and charts — and their uses.",
  lesson: {
    objectives: [
      "Describe spreadsheet structure and terminology",
      "Use formulas and functions for calculations",
      "Create charts to represent data",
    ],
    explanation: [
      "A spreadsheet is a grid of cells organised in rows and columns — identified by column letter and row number (e.g., B5). Each cell can contain data (numbers, text) or formulas. Spreadsheets are used for calculations, data analysis, budgets, records and reports.",
      "Formulas perform calculations using cell references — e.g., =A1+B1 adds cells A1 and B1. Functions are built-in formulas: SUM (adds a range), AVERAGE (mean), MAX (largest), MIN (smallest), COUNT (counts numbers). Formulas update automatically when data changes — a key advantage.",
      "Charts visualise data: column charts (compare categories), line charts (show trends over time), pie charts (show proportions), bar charts. Charts make data easier to understand — essential for reports and presentations. Conditional formatting highlights cells meeting criteria (e.g., red for negative values).",
    ],
    keyFacts: [
      {
        title: "Cell",
        statement: "The intersection of a row and column — e.g., B5.",
      },
      {
        title: "Formula",
        statement:
          "A calculation using cell references — e.g., =A1+B1 or =SUM(A1:A10).",
      },
      {
        title: "Functions",
        statement: "Built-in formulas — SUM, AVERAGE, MAX, MIN, COUNT.",
      },
    ],
    workedExample: {
      problem:
        "A shopkeeper wants to total daily sales for a week. Which function should they use?",
      steps: [
        "Sales are in cells B2 to B8.",
        "SUM adds all values in the range.",
        "Formula =SUM(B2:B8) gives the total.",
      ],
      answer: "Use =SUM(B2:B8) — the SUM function adds all sales figures.",
    },
    commonMistakes: [
      "Typing numbers instead of formulas — formulas update automatically",
      "Forgetting cell references — formulas must reference cells, not values",
      "Using wrong chart type — line for trends, column for comparisons, pie for proportions",
    ],
    realLifeLink:
      "Kenyan businesses use spreadsheets for budgets, payroll, inventory and financial reports — essential accounting tools.",
  },
  principles: [
    {
      kind: "definition",
      title: "Spreadsheet",
      statement:
        "Software organising data in rows and columns for calculation and analysis.",
    },
    {
      kind: "formula",
      title: "SUM",
      statement: "=SUM(range) adds all values in a range of cells.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-comp-ss-1",
      difficulty: "foundation",
      prompt: "In a spreadsheet, a cell is identified by:",
      answer: {
        type: "mcq",
        options: [
          "Row number only",
          "Column letter only",
          "Column letter and row number",
          "Random name",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Column letter and row number",
      steps: [
        s(
          "Cells are identified by column letter + row number — e.g., B5.",
          "Match identification to format.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-ss-2",
      difficulty: "foundation",
      prompt: "The SUM function is used to:",
      answer: {
        type: "mcq",
        options: [
          "Find the average",
          "Add a range of values",
          "Count cells",
          "Find the largest",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Add a range of values",
      steps: [
        s(
          "SUM adds all values in a range — e.g., =SUM(A1:A10).",
          "Match function to purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-ss-3",
      difficulty: "standard",
      prompt: "State two advantages of using formulas in spreadsheets.",
      answer: {
        type: "text",
        accepted: [
          "Formulas update automatically when data changes",
          "They eliminate manual calculation errors",
          "They save time on repeated calculations",
          "They ensure accuracy",
        ],
      },
      finalAnswer:
        "Any two: auto-update; eliminate errors; save time; ensure accuracy.",
      steps: [
        s(
          "Formulas recalculate automatically when cell values change.",
          "Automatic update advantage.",
          "A1",
        ),
        s(
          "They eliminate manual errors and save time.",
          "Accuracy and efficiency.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-ss-4",
      difficulty: "standard",
      prompt: "Which chart type is best for showing trends over time?",
      answer: {
        type: "mcq",
        options: ["Pie chart", "Line chart", "Column chart", "Bar chart"],
        correctIndex: 1,
      },
      finalAnswer: "Line chart",
      steps: [
        s(
          "Line charts show trends over time; pie shows proportions; column/bar compare categories.",
          "Match chart type to purpose.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* The internet                                                        */
/* ------------------------------------------------------------------ */

const internet = makeConcept({
  slug: "the-internet",
  title: "The internet",
  summary:
    "Describe the internet, the World Wide Web, web browsers and internet services.",
  lesson: {
    objectives: [
      "Distinguish the internet from the World Wide Web",
      "Describe how the internet works",
      "Identify internet services and browsers",
    ],
    explanation: [
      "The internet is a global network of interconnected computers using TCP/IP protocols. The World Wide Web (WWW) is a service on the internet — a system of interlinked hypertext documents accessed via browsers. The internet also provides email, file transfer (FTP), video streaming and online services.",
      "The internet works through: ISPs (Internet Service Providers — Safaricom, Airtel) providing connectivity; modems/routers connecting devices; IP addresses identifying devices; DNS (Domain Name System) translating domain names (google.com) to IP addresses; and protocols (HTTP, HTTPS) transmitting data.",
      "Web browsers (Chrome, Firefox, Edge, Safari) access websites. Internet services include: email (Gmail), search engines (Google), social media (Facebook, Twitter), e-commerce (buying/selling online), online banking, video streaming (YouTube), cloud storage (Google Drive) and video calls.",
    ],
    keyFacts: [
      {
        title: "Internet vs WWW",
        statement:
          "Internet is the network; WWW is a service (websites) on it.",
      },
      {
        title: "ISP",
        statement:
          "Internet Service Provider — Safaricom, Airtel provide connectivity.",
      },
      {
        title: "Browser",
        statement:
          "Software accessing websites — Chrome, Firefox, Edge, Safari.",
      },
    ],
    workedExample: {
      problem:
        "What is the difference between typing 'google.com' and the computer finding the website?",
      steps: [
        "google.com is a domain name — human-readable.",
        "DNS translates it to an IP address.",
        "The browser connects to the server at that IP address.",
      ],
      answer:
        "DNS translates the domain name to an IP address — the browser then connects to the server.",
    },
    commonMistakes: [
      "Confusing internet and WWW — internet is the network, WWW is websites",
      "Thinking browsers are the internet — they are software accessing it",
      "Believing all websites are safe — some contain malware and scams",
    ],
    realLifeLink:
      "Kenya's internet penetration has grown rapidly — over 40% of Kenyans now access the internet, mostly via mobile phones.",
  },
  principles: [
    {
      kind: "definition",
      title: "Internet",
      statement: "Global network of interconnected computers using TCP/IP.",
    },
    {
      kind: "definition",
      title: "World Wide Web",
      statement:
        "A service on the internet — interlinked hypertext documents accessed via browsers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-comp-web-1",
      difficulty: "foundation",
      prompt: "The World Wide Web is:",
      answer: {
        type: "mcq",
        options: [
          "The same as the internet",
          "A service on the internet — websites",
          "A type of computer",
          "A web browser",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A service on the internet — websites",
      steps: [
        s(
          "WWW is a service (websites) on the internet — not the same as the internet itself.",
          "Distinguish internet from WWW.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-web-2",
      difficulty: "foundation",
      prompt: "A web browser is used to:",
      answer: {
        type: "mcq",
        options: [
          "Connect to internet",
          "Access and display websites",
          "Send emails",
          "Store files",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Access and display websites",
      steps: [
        s(
          "Browsers like Chrome and Firefox display web pages.",
          "Match tool to function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-web-3",
      difficulty: "standard",
      prompt: "State two functions of an ISP.",
      answer: {
        type: "text",
        accepted: [
          "Provide internet connectivity",
          "Assign IP addresses",
          "Route internet traffic",
          "Provide email and hosting services",
        ],
      },
      finalAnswer:
        "Any two: provide connectivity; assign IP addresses; route traffic; provide services.",
      steps: [
        s(
          "ISPs like Safaricom connect users to the internet.",
          "Connectivity function.",
          "A1",
        ),
        s(
          "They assign IP addresses and route traffic to destinations.",
          "Technical functions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-comp-web-4",
      difficulty: "standard",
      prompt: "Explain what DNS does.",
      answer: {
        type: "text",
        accepted: [
          "Translates domain names to IP addresses",
          "google.com → 142.250.x.x",
          "Makes websites easier to find",
          "Acts as internet phonebook",
        ],
      },
      finalAnswer:
        "DNS translates human-readable domain names (google.com) into IP addresses computers understand.",
      steps: [
        s(
          "Users type domain names; computers need IP addresses.",
          "The problem DNS solves.",
          "A1",
        ),
        s(
          "DNS translates names to IP addresses — like a phonebook for the internet.",
          "DNS function.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCompF2: GradeSeed = {
  subject: "kcse-computer-studies",
  grade: 2,
  strands: [
    {
      slug: "computer-networks",
      title: "Computer Networks",
      subStrands: [
        {
          slug: "computer-networks",
          title: "Computer networks",
          description: "Network types, topologies, components and benefits.",
          concepts: [networks],
        },
      ],
    },
    {
      slug: "software-applications",
      title: "Software Applications",
      subStrands: [
        {
          slug: "operating-systems",
          title: "Operating systems",
          description: "OS functions, types and file management.",
          concepts: [operatingSystems],
        },
        {
          slug: "word-processing",
          title: "Word processing",
          description:
            "Creating and formatting documents with word processors.",
          concepts: [wordProcessing],
        },
        {
          slug: "spreadsheets",
          title: "Spreadsheets",
          description: "Cells, formulas, functions and charts in spreadsheets.",
          concepts: [spreadsheets],
        },
      ],
    },
    {
      slug: "the-internet",
      title: "The Internet",
      subStrands: [
        {
          slug: "the-internet",
          title: "The internet",
          description: "Internet vs WWW, browsers, ISPs and internet services.",
          concepts: [internet],
        },
      ],
    },
    ...kcseCsF2Extra,
  ],
};
