import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Computer Studies — expansion B.
 * Covers: network topologies detail, OS functions, presentation
 * software and database queries (SQL basics). */

const topologies = makeConcept({
  slug: "network-topologies",
  title: "Network topologies",
  summary:
    "Describe star, bus, ring and mesh topologies — their structure, advantages and disadvantages.",
  lesson: {
    objectives: [
      "Identify common network topologies",
      "Describe advantages and disadvantages of each",
      "Choose suitable topology for a scenario",
    ],
    explanation: [
      "Network topology is the physical/logical arrangement of devices. Star topology — all devices connect to a central switch/hub; most common in schools and offices; easy to add devices and isolate faults, but if central device fails whole network fails. Bus topology — all devices on a single cable (backbone); cheap but cable break stops everything and only one transmission at a time. Ring topology — devices connected in a loop; data travels one direction (or both in dual ring); orderly but a break disrupts the ring.",
      "Mesh topology — every device connects to every other (full mesh) or key devices (partial mesh); very reliable — multiple paths, fault tolerant — but expensive and complex cabling; used in backbone networks and critical systems. Hybrid topology — combines two or more (e.g. star of rings); real-world networks are usually hybrid. Wireless extends topologies — Wi-Fi access points create star-like wireless cells.",
      "Choosing topology depends on: size (small = star/bus; large = mesh/hybrid), budget (bus cheapest; mesh most expensive), reliability needs (mesh most fault-tolerant), ease of management (star easiest), and expansion plans. Most schools/offices use star — switches are affordable and manageable. WANs use mesh/hybrid for backbone reliability.",
    ],
    keyFacts: [
      {
        title: "Star",
        statement: "Central switch connects all — most common.",
      },
      { title: "Bus", statement: "Single backbone cable — cheap but fragile." },
      {
        title: "Mesh",
        statement: "Multiple paths — most reliable, most expensive.",
      },
    ],
    workedExample: {
      problem: "Which topology suits a small school computer lab?",
      steps: [
        "Star — central switch, easy management.",
        "Affordable and fault-isolating.",
      ],
      answer:
        "Star topology — central switch connects all PCs; easy to manage and faults are isolated.",
    },
    commonMistakes: [
      "Thinking topology = only physical layout — includes logical arrangement",
      "Choosing bus for reliability — it's the most fragile",
    ],
    realLifeLink:
      "School labs and offices worldwide use star topology — switches are cheap and reliable.",
  },
  principles: [
    {
      kind: "definition",
      title: "Topology",
      statement: "Arrangement of devices in a network.",
    },
    {
      kind: "principle",
      title: "Trade-off",
      statement: "Reliability vs cost vs simplicity — choose per needs.",
    },
  ],
  questions: [
    q1(
      "kccs-f2-x1-01",
      "foundation",
      "Star topology has:",
      mcq(
        [
          "Devices in a loop",
          "All devices connected to a central switch",
          "A single cable",
          "Every device connected to every other",
        ],
        1,
      ),
      "All devices connected to a central switch",
      ["Star = hub-and-spoke via switch.", "Match topology."],
    ),
    q1(
      "kccs-f2-x1-02",
      "foundation",
      "In bus topology, devices connect to:",
      mcq(
        ["A switch", "A single backbone cable", "A ring", "Each other fully"],
        1,
      ),
      "A single backbone cable",
      ["Bus = shared cable.", "Match topology."],
    ),
    q1(
      "kccs-f2-x1-03",
      "standard",
      "State one advantage and one disadvantage of star topology.",
      text([
        "Advantage: easy to add devices/isolate faults",
        "Disadvantage: central switch failure stops network",
        "Advantage: cheap; Disadvantage: cable break stops all",
        "Advantage: reliable; Disadvantage: expensive",
      ]),
      "Any correct pair.",
      ["Star = manageable but single point of failure.", "List pair."],
    ),
    q1(
      "kccs-f2-x1-04",
      "standard",
      "Mesh topology is most suitable for:",
      mcq(
        [
          "Home networks",
          "Backbone/critical networks needing reliability",
          "Small offices",
          "Temporary setups",
        ],
        1,
      ),
      "Backbone/critical networks needing reliability",
      ["Mesh = multiple paths, fault tolerant.", "Match use."],
    ),
    q1(
      "kccs-f2-x1-05",
      "standard",
      "A hybrid network:",
      mcq(
        [
          "Uses only one topology",
          "Combines two or more topologies",
          "Has no cables",
          "Is wireless only",
        ],
        1,
      ),
      "Combines two or more topologies",
      ["Most real networks are hybrid.", "Match term."],
    ),
  ],
});

const osFunctions = makeConcept({
  slug: "operating-system-functions",
  title: "Operating system functions",
  summary:
    "Describe the functions of an operating system — process management, memory, file system, user interface and device management.",
  lesson: {
    objectives: [
      "Define an operating system and its role",
      "Describe its main functions",
      "Compare GUI and CLI interfaces",
    ],
    explanation: [
      "An operating system (OS) is system software managing computer hardware and software resources — Windows, macOS, Linux, Android, iOS. Without OS, applications cannot run — it sits between hardware and user programs. Examples: Windows (most common desktop), Linux (servers, Android base), macOS (Apple), Android/iOS (mobile).",
      "Functions: process management (running programs — scheduling CPU time, multi-tasking), memory management (allocating RAM, virtual memory), file system management (organising files/folders, permissions, NTFS/ext4), device drivers (communicating with hardware — printers, keyboards), user interface (GUI — windows/icons/mouse; CLI — command line; mobile touch), security (passwords, user accounts, permissions), and networking (managing network connections).",
      "GUI (graphical user interface) uses icons, windows, menus — intuitive for most users. CLI (command line interface) uses typed commands — powerful for experts (Linux terminal, Windows cmd). Mobile OS optimised for touch. The OS also manages storage (files, folders), printing, updates, and provides system tools (Task Manager, disk cleanup). Understanding OS functions helps diagnose problems — slow performance = memory/process issues; file errors = file system issues.",
    ],
    keyFacts: [
      {
        title: "OS",
        statement: "System software managing hardware and software.",
      },
      {
        title: "Process management",
        statement: "Running programs and allocating CPU time.",
      },
      { title: "GUI vs CLI", statement: "Graphical icons vs typed commands." },
    ],
    workedExample: {
      problem: "Which OS component manages running programs?",
      steps: [
        "Process management schedules programs.",
        "OS allocates CPU and memory to each.",
      ],
      answer:
        "Process management — the OS schedules programs and allocates CPU/memory.",
    },
    commonMistakes: [
      "Confusing OS with applications — OS manages, apps do work",
      "Thinking all OS have GUI — Linux often uses CLI",
    ],
    realLifeLink:
      "Every computer and phone runs an OS — Android powers most Kenyan smartphones.",
  },
  principles: [
    {
      kind: "definition",
      title: "Operating system",
      statement: "System software managing hardware and software resources.",
    },
    {
      kind: "definition",
      title: "GUI",
      statement: "Graphical user interface — icons, windows, menus.",
    },
  ],
  questions: [
    q1(
      "kccs-f2-x1-06",
      "foundation",
      "An operating system is:",
      mcq(
        [
          "An application",
          "System software managing hardware and software",
          "A website",
          "A database",
        ],
        1,
      ),
      "System software managing hardware and software",
      ["OS = resource manager between hardware and apps.", "Match definition."],
    ),
    q1(
      "kccs-f2-x1-07",
      "foundation",
      "Process management involves:",
      mcq(
        [
          "Deleting files",
          "Scheduling running programs and allocating CPU",
          "Printing documents",
          "Browsing web",
        ],
        1,
      ),
      "Scheduling running programs and allocating CPU",
      ["OS manages which programs run and when.", "Match function."],
    ),
    q1(
      "kccs-f2-x1-08",
      "standard",
      "State two OS functions.",
      text([
        "Process management",
        "Memory management",
        "File system management",
        "Device drivers",
        "User interface",
        "Security",
        "Networking",
      ]),
      "Any two.",
      [
        "OS manages processes, memory, files, devices, security.",
        "List functions.",
      ],
    ),
    q1(
      "kccs-f2-x1-09",
      "standard",
      "GUI differs from CLI because GUI:",
      mcq(
        [
          "Uses typed commands",
          "Uses icons, windows and mouse",
          "Is faster always",
          "Is for experts only",
        ],
        1,
      ),
      "Uses icons, windows and mouse",
      ["GUI = visual; CLI = command line.", "Match interface."],
    ),
    q1(
      "kccs-f2-x1-10",
      "standard",
      "Device drivers are needed to:",
      mcq(
        [
          "Install games",
          "Let OS communicate with hardware",
          "Store files",
          "Browse internet",
        ],
        1,
      ),
      "Let OS communicate with hardware",
      ["Drivers translate OS commands to hardware.", "Match function."],
    ),
  ],
});

const presentations = makeConcept({
  slug: "presentation-software",
  title: "Presentation software",
  summary:
    "Describe presentation software — slides, layouts, animations, and effective presentation design.",
  lesson: {
    objectives: [
      "Explain features of presentation software",
      "Describe slide layouts and design principles",
      "Explain animations and transitions",
    ],
    explanation: [
      "Presentation software (PowerPoint, Google Slides, LibreOffice Impress) creates slide shows for communicating ideas — lectures, business pitches, reports. Features: slides (individual screens), layouts (title, content, two-content, picture, blank), themes/designs (colour schemes, fonts), master slides (reusable templates), speaker notes (presenter reminders), animations (effects within slides — entrance, emphasis, exit), transitions (effects between slides — fade, push, wipe), and multimedia (images, audio, video).",
      "Effective design: keep slides simple — few words, large fonts (min 24pt), high contrast (dark text on light or vice versa), one idea per slide, consistent design (same fonts/colours), relevant images (not clipart clutter), and logical flow (introduction → body → conclusion). Avoid text walls — use bullet points sparingly or diagrams. The 6x6 rule: max 6 bullets, 6 words each — forces conciseness.",
      "Animations add emphasis — use sparingly (entrance for bullet points appearing one by one); transitions between slides for polish (fade is professional). Avoid excessive animation — distracts audience. Practice delivery — slides support the speaker, not replace them. Export options: PDF (universal), PPTX (PowerPoint), video (for sharing), HTML (web). Good presentations combine strong content with clean design and confident delivery.",
    ],
    keyFacts: [
      {
        title: "Slides/layouts",
        statement: "Individual screens with design templates.",
      },
      {
        title: "Animations",
        statement: "Effects within slides; transitions between.",
      },
      { title: "6x6 rule", statement: "Max 6 bullets of 6 words per slide." },
    ],
    workedExample: {
      problem: "How many bullet points should a slide have?",
      steps: ["6x6 rule — max 6 bullets.", "Each bullet max 6 words."],
      answer: "Max 6 bullets of ~6 words — forces conciseness and readability.",
    },
    commonMistakes: [
      "Text-heavy slides — audience reads instead of listening",
      "Over-animating — distracts from content",
    ],
    realLifeLink:
      "Kenyan students and professionals use PowerPoint for assignments, church presentations and business pitches.",
  },
  principles: [
    {
      kind: "principle",
      title: "Simplicity",
      statement: "Few words, large fonts, one idea per slide.",
    },
    {
      kind: "principle",
      title: "6x6 rule",
      statement: "Max 6 bullets of 6 words per slide.",
    },
  ],
  questions: [
    q1(
      "kccs-f2-x1-11",
      "foundation",
      "Presentation software is used to:",
      mcq(
        [
          "Edit videos",
          "Create slide shows for communicating ideas",
          "Manage databases",
          "Browse internet",
        ],
        1,
      ),
      "Create slide shows for communicating ideas",
      ["PowerPoint/Slides create presentations.", "Match use."],
    ),
    q1(
      "kccs-f2-x1-12",
      "foundation",
      "A 'layout' in presentation software refers to:",
      mcq(
        [
          "Font style",
          "Pre-designed slide arrangement",
          "Slide colour only",
          "Animation type",
        ],
        1,
      ),
      "Pre-designed slide arrangement",
      ["Layouts = templates for slide content.", "Match term."],
    ),
    q1(
      "kccs-f2-x1-13",
      "standard",
      "State two good presentation design practices.",
      text([
        "Few words per slide",
        "Large readable fonts",
        "High contrast",
        "Consistent design",
        "Relevant images",
        "One idea per slide",
        "Logical flow",
      ]),
      "Any two.",
      ["Simple, consistent, readable design works best.", "List practices."],
    ),
    q1(
      "kccs-f2-x1-14",
      "standard",
      "The 6x6 rule suggests:",
      mcq(
        [
          "6 slides of 6 minutes",
          "Max 6 bullets of 6 words per slide",
          "6 fonts per slide",
          "6 colours only",
        ],
        1,
      ),
      "Max 6 bullets of 6 words per slide",
      ["6x6 forces conciseness.", "Match rule."],
    ),
    q1(
      "kccs-f2-x1-15",
      "standard",
      "Transitions differ from animations because:",
      mcq(
        [
          "Transitions are within slides; animations are between",
          "Transitions are between slides; animations are within",
          "They are the same",
          "Transitions are for video only",
        ],
        1,
      ),
      "Transitions are between slides; animations are within",
      [
        "Transitions = slide changes; animations = slide effects.",
        "Match terms.",
      ],
    ),
  ],
});

const sqlBasics = makeConcept({
  slug: "sql-query-basics",
  title: "SQL query basics",
  summary:
    "Describe SQL — SELECT, WHERE, ORDER BY — for retrieving and filtering database data.",
  lesson: {
    objectives: [
      "Write basic SELECT statements",
      "Use WHERE to filter data",
      "Use ORDER BY and aggregate functions",
    ],
    explanation: [
      "SQL (Structured Query Language) manages relational databases — querying, inserting, updating, deleting data. SELECT retrieves data: SELECT column1, column2 FROM table. SELECT * selects all columns. WHERE filters rows: SELECT * FROM students WHERE grade = 4. Conditions: = (equal), <> (not equal), >, <, >=, <=, AND, OR, NOT, LIKE (pattern matching — '%' wildcard), IN (list of values), BETWEEN (range).",
      "ORDER BY sorts results: ORDER BY name ASC (ascending) or DESC (descending). Aggregate functions: COUNT(*) counts rows; SUM(column) adds values; AVG(column) averages; MAX/MIN find extremes. GROUP BY groups rows for aggregation: SELECT class, AVG(score) FROM students GROUP BY class — average score per class. HAVING filters groups: ... HAVING AVG(score) > 50.",
      "INSERT adds rows: INSERT INTO table (cols) VALUES (...). UPDATE modifies: UPDATE table SET col = value WHERE condition. DELETE removes: DELETE FROM table WHERE condition. Joins combine tables: INNER JOIN links matching rows — SELECT s.name, c.name FROM students s INNER JOIN classes c ON s.class_id = c.id. SQL is case-insensitive for keywords. Practice: start with SELECT, master WHERE, then ORDER BY, aggregates, joins.",
    ],
    keyFacts: [
      {
        title: "SELECT",
        statement: "Retrieves data — SELECT cols FROM table.",
      },
      { title: "WHERE", statement: "Filters rows by condition." },
      { title: "Aggregates", statement: "COUNT, SUM, AVG, MAX, MIN." },
    ],
    workedExample: {
      problem: "Write SQL to get names of Form 4 students.",
      steps: ["SELECT name FROM students WHERE form = 'Form 4' (or grade=4)."],
      answer: "SELECT name FROM students WHERE grade = 4;",
    },
    commonMistakes: [
      "Missing WHERE in UPDATE/DELETE — affects all rows!",
      "Confusing ORDER BY direction — ASC vs DESC",
    ],
    realLifeLink:
      "Every app using databases queries them with SQL — M-Pesa, banking, school systems.",
  },
  principles: [
    {
      kind: "definition",
      title: "SQL",
      statement: "Language for managing relational databases.",
    },
    {
      kind: "principle",
      title: "WHERE clause",
      statement: "Filters rows — always use with UPDATE/DELETE.",
    },
  ],
  questions: [
    q1(
      "kccs-f2-x1-16",
      "foundation",
      "SQL stands for:",
      mcq(
        [
          "Simple Query Language",
          "Structured Query Language",
          "Standard Query Logic",
          "System Query Language",
        ],
        1,
      ),
      "Structured Query Language",
      ["SQL manages relational databases.", "Match acronym."],
    ),
    q1(
      "kccs-f2-x1-17",
      "foundation",
      "SELECT * FROM students retrieves:",
      mcq(
        ["Only names", "All columns of all rows", "One row", "Table structure"],
        1,
      ),
      "All columns of all rows",
      ["* = all columns; no WHERE = all rows.", "Match query."],
    ),
    q1(
      "kccs-f2-x1-18",
      "standard",
      "Write SQL to find students scoring above 80.",
      text([
        "SELECT * FROM students WHERE score > 80",
        "SELECT name FROM students WHERE score > 80",
        "SELECT * FROM students WHERE marks > 80",
      ]),
      "Any correct SELECT with WHERE score > 80.",
      ["WHERE filters rows by condition.", "Write query."],
    ),
    q1(
      "kccs-f2-x1-19",
      "standard",
      "ORDER BY name DESC sorts:",
      mcq(["A to Z", "Z to A", "By score", "Randomly"], 1),
      "Z to A",
      ["DESC = descending.", "Match sort."],
    ),
    q1(
      "kccs-f2-x1-20",
      "standard",
      "Which aggregate counts rows?",
      mcq(["SUM", "COUNT", "AVG", "MAX"], 1),
      "COUNT",
      ["COUNT(*) counts rows.", "Match function."],
    ),
  ],
});

export const kcseCsF2Extra: StrandSeed[] = [
  {
    slug: "extra-computer-f2",
    title: "Extra Computer F2",
    subStrands: [
      {
        slug: "topologies",
        title: "Network topologies",
        description: "Star, bus, ring, mesh — structure, pros and cons.",
        concepts: [topologies],
      },
      {
        slug: "os-functions",
        title: "Operating system",
        description: "OS functions — processes, memory, files, devices.",
        concepts: [osFunctions],
      },
      {
        slug: "presentations",
        title: "Presentation software",
        description: "Slides, layouts, animations, design principles.",
        concepts: [presentations],
      },
      {
        slug: "sql",
        title: "SQL basics",
        description: "SELECT, WHERE, ORDER BY, aggregates.",
        concepts: [sqlBasics],
      },
    ],
  },
];
