import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Computer Studies — expansion B.
 * Covers: programming concepts depth, cybersecurity detail,
 * cloud computing and data analytics basics. */

const programmingConcepts = makeConcept({
  slug: "programming-concepts-depth",
  title: "Programming concepts in depth",
  summary:
    "Describe programming fundamentals — variables, data types, operators, control structures and algorithms.",
  lesson: {
    objectives: [
      "Describe variables, data types and operators",
      "Explain control structures — selection and iteration",
      "Describe algorithms and flowcharts",
    ],
    explanation: [
      "Variables are named storage locations holding data — must be declared with data type. Primitive types: integer (whole numbers), float/double (decimals), character (single letter), string (text), boolean (true/false). Operators: arithmetic (+, -, *, /, %), relational (==, !=, <, >, <=, >=), logical (AND, OR, NOT), assignment (=). Expressions combine variables, operators and functions.",
      "Control structures direct program flow. Selection (conditional): if-then-else executes code based on condition — 'if score >= 50 then print Pass else print Fail'. Iteration (loops): for-loop (known iterations — 'for i=1 to 10'), while-loop (condition-based — 'while balance > 0'), repeat-until (executes at least once). Nested structures combine — loops inside ifs, ifs inside loops. Functions/procedures package reusable code — 'calculate_total()' called whenever needed; parameters pass data in, return values send results out.",
      "Algorithms are step-by-step procedures for solving problems — must be unambiguous, finite, effective. Flowcharts visualise algorithms — standard symbols: oval (start/end), rectangle (process), diamond (decision), parallelogram (input/output), arrows (flow). Example algorithm: average of three numbers — input three numbers → add them → divide by 3 → output result. Pseudocode describes algorithm in plain language before coding. Good programming: modular (functions), readable (meaningful names, comments), efficient (minimal steps), tested (debug). Programming languages: Python (easy, popular), Java (object-oriented, Android), JavaScript (web), C++ (systems), Scratch (visual blocks for beginners).",
    ],
    keyFacts: [
      {
        title: "Variable",
        statement: "Named storage for data — declared with type.",
      },
      {
        title: "Control structures",
        statement: "If-else for decisions; loops for repetition.",
      },
      {
        title: "Algorithm",
        statement: "Step-by-step problem-solving procedure.",
      },
    ],
    workedExample: {
      problem: "Write pseudocode to find largest of two numbers.",
      steps: ["Input a, b.", "If a > b output a else output b."],
      answer: "Input a, b → IF a > b THEN print a ELSE print b.",
    },
    commonMistakes: [
      "Confusing = (assignment) and == (comparison)",
      "Infinite loops — condition never becomes false",
    ],
    realLifeLink:
      "M-Pesa, banking apps and school systems are built on these programming fundamentals.",
  },
  principles: [
    {
      kind: "definition",
      title: "Algorithm",
      statement: "Finite, unambiguous steps to solve a problem.",
    },
    {
      kind: "definition",
      title: "Variable",
      statement: "Named memory location storing data.",
    },
  ],
  questions: [
    q1(
      "kccs-f3-x1-01",
      "foundation",
      "A variable is:",
      mcq(
        [
          "A constant",
          "Named storage location for data",
          "A function",
          "An operator",
        ],
        1,
      ),
      "Named storage location for data",
      ["Variables hold changing values.", "Match definition."],
    ),
    q1(
      "kccs-f3-x1-02",
      "foundation",
      "The == operator is used for:",
      mcq(["Assignment", "Comparison", "Addition", "Concatenation"], 1),
      "Comparison",
      ["== compares; = assigns.", "Match operator."],
    ),
    q1(
      "kccs-f3-x1-03",
      "standard",
      "State two types of control structures.",
      text([
        "Selection (if-else)",
        "Iteration (loops)",
        "Functions",
        "Arrays",
        "Variables",
      ]),
      "Selection and iteration.",
      ["If-else decides; loops repeat.", "List types."],
    ),
    q1(
      "kccs-f3-x1-04",
      "standard",
      "A while loop differs from a for loop because:",
      mcq(
        [
          "Same thing",
          "While runs while condition true; for runs fixed iterations",
          "While is faster",
          "For can't count",
        ],
        1,
      ),
      "While runs while condition true; for runs fixed iterations",
      ["While = condition-based; for = counter-based.", "Match difference."],
    ),
    q1(
      "kccs-f3-x1-05",
      "standard",
      "Flowchart diamond symbol represents:",
      mcq(["Start/end", "Decision", "Process", "Input/output"], 1),
      "Decision",
      ["Diamond = yes/no decision point.", "Match symbol."],
    ),
  ],
});

const dataStructures = makeConcept({
  slug: "data-structures",
  title: "Data structures",
  summary:
    "Describe data structures — arrays, lists, stacks, queues — and their uses.",
  lesson: {
    objectives: [
      "Define data structures",
      "Describe arrays, lists, stacks and queues",
      "Explain when to use each structure",
    ],
    explanation: [
      "Data structures organise data for efficient use. Arrays — fixed-size collections of same-type elements accessed by index — 'marks[0]=85, marks[1]=90'. Lists — dynamic collections (Python lists, Java ArrayList) — can grow/shrink, hold mixed types. Both store sequential data.",
      "Stack — Last-In-First-Out (LIFO) — like a pile of plates: push adds to top, pop removes from top. Uses: function call stack (return addresses), undo operations, expression evaluation (brackets). Queue — First-In-First-Out (FIFO) — like a ticket line: enqueue adds at rear, dequeue removes from front. Uses: print queues, task scheduling, message buffers. Trees — hierarchical (binary search trees for fast lookup), graphs — networks (social networks, maps).",
      "Choosing structure depends on operations needed: frequent access by index → array; dynamic size → list; last-in-first-out → stack; first-in-first-out → queue; fast search → tree/hash; relationships → graph. Real-world examples: undo in editors = stack; printer queue = queue; student records = array/list; file system = tree; social media connections = graph. Understanding structures is essential for efficient programming — wrong structure makes algorithms slow (O(n) vs O(log n)).",
    ],
    keyFacts: [
      { title: "Array", statement: "Fixed-size indexed collection." },
      { title: "Stack", statement: "LIFO — last in, first out." },
      { title: "Queue", statement: "FIFO — first in, first out." },
    ],
    workedExample: {
      problem: "Push 1,2,3 onto stack then pop twice. What's left?",
      steps: [
        "Push 1,2,3 → stack [1,2,3] (3 on top).",
        "Pop 3, pop 2 → 1 remains.",
      ],
      answer: "Stack contains [1] — 3 and 2 were popped.",
    },
    commonMistakes: [
      "Confusing stack and queue — LIFO vs FIFO",
      "Using array for dynamic data — lists better",
    ],
    realLifeLink:
      "Undo buttons, print queues, call stacks in every program use these structures.",
  },
  principles: [
    {
      kind: "definition",
      title: "Stack",
      statement: "LIFO structure — push/pop at top.",
    },
    {
      kind: "definition",
      title: "Queue",
      statement: "FIFO structure — enqueue/dequeue.",
    },
  ],
  questions: [
    q1(
      "kccs-f3-x1-06",
      "foundation",
      "A stack follows which principle?",
      mcq(["FIFO", "LIFO — last in, first out", "Random", "Alphabetical"], 1),
      "LIFO — last in, first out",
      ["Stack = pile — top element first.", "Match structure."],
    ),
    q1(
      "kccs-f3-x1-07",
      "foundation",
      "A queue follows which principle?",
      mcq(["LIFO", "FIFO — first in, first out", "Random", "Reverse order"], 1),
      "FIFO — first in, first out",
      ["Queue = line — front first.", "Match structure."],
    ),
    q1(
      "kccs-f3-x1-08",
      "standard",
      "State two uses of a stack.",
      text([
        "Function call stack",
        "Undo operations",
        "Expression evaluation",
        "Print queue",
        "Task scheduling",
      ]),
      "Function calls and undo.",
      ["Stacks handle nested/sequential operations.", "List uses."],
    ),
    q1(
      "kccs-f3-x1-09",
      "standard",
      "An array differs from a list because array:",
      mcq(
        [
          "Is always bigger",
          "Has fixed size; list can grow/shrink",
          "Stores only text",
          "Is slower always",
        ],
        1,
      ),
      "Has fixed size; list can grow/shrink",
      ["Arrays fixed; lists dynamic.", "Match difference."],
    ),
    q1(
      "kccs-f3-x1-10",
      "standard",
      "A print queue is an example of:",
      mcq(["Stack", "Queue — FIFO", "Array", "Tree"], 1),
      "Queue — FIFO",
      ["Print jobs processed in order received.", "Match structure."],
    ),
  ],
});

const cybersecurity = makeConcept({
  slug: "cybersecurity-in-depth",
  title: "Cybersecurity in depth",
  summary:
    "Describe cybersecurity threats — malware, phishing, hacking — and protection measures.",
  lesson: {
    objectives: [
      "Identify cybersecurity threats",
      "Describe protection measures",
      "Explain security best practices",
    ],
    explanation: [
      "Cyber threats: malware — viruses (self-replicating), worms (spread without host), trojans (disguised as legit software — 'Trojan horse'), spyware (secretly monitors), ransomware (encrypts files demanding payment — e.g. WannaCry); phishing — fake emails/messages tricking users into revealing passwords/financial details; hacking — unauthorised access (brute force, SQL injection, social engineering); DDoS — overwhelming servers with traffic.",
      "Protection measures: strong passwords (12+ characters, mixed case/numbers/symbols, unique per site — password managers help), two-factor authentication (2FA — password + code/SMS/biometric), antivirus/anti-malware software (updated regularly), firewalls (filter network traffic), software updates (patch vulnerabilities — 'update or be vulnerable'), backups (regular, offline — ransomware protection), secure networks (WPA3 Wi-Fi, VPN for public Wi-Fi), and awareness (don't click suspicious links, verify senders).",
      "Kenyan context: mobile money fraud (SIM swap, phishing for M-Pesa PINs), online shopping scams (fake websites, non-delivery), social media hacking (account takeovers), business email compromise (BEC — fake CEO emails requesting payments), and government systems attacks. Data protection: Kenya Data Protection Act 2019 — regulates personal data collection/use; organisations must protect data, report breaches. Best practices: least privilege access, encryption, security audits, employee training, incident response plans. Cybersecurity is everyone's responsibility — 'human firewall' as important as technical defences.",
    ],
    keyFacts: [
      { title: "Malware", statement: "Viruses, worms, trojans, ransomware." },
      {
        title: "Phishing",
        statement: "Fake messages tricking users for credentials.",
      },
      {
        title: "2FA",
        statement: "Two-factor authentication — password + second factor.",
      },
    ],
    workedExample: {
      problem: "What is the best defence against phishing?",
      steps: [
        "Verify sender identity.",
        "Don't click suspicious links — type URL manually.",
        "Use 2FA even if password stolen.",
      ],
      answer:
        "Verify senders, avoid suspicious links, enable 2FA — multiple layers protect accounts.",
    },
    commonMistakes: [
      "Reusing passwords — one breach compromises all",
      "Thinking antivirus alone suffices — user awareness critical",
    ],
    realLifeLink:
      "Kenyan M-Pesa users face SIM swap fraud — telecom and user vigilance both needed.",
  },
  principles: [
    {
      kind: "definition",
      title: "Malware",
      statement: "Malicious software harming systems/data.",
    },
    {
      kind: "definition",
      title: "Phishing",
      statement: "Fraudulent messages tricking users for credentials.",
    },
  ],
  questions: [
    q1(
      "kccs-f3-x1-11",
      "foundation",
      "Ransomware is:",
      mcq(
        [
          "Advertising software",
          "Malware encrypting files demanding payment",
          "A firewall",
          "A backup tool",
        ],
        1,
      ),
      "Malware encrypting files demanding payment",
      ["Ransomware holds data hostage.", "Match malware."],
    ),
    q1(
      "kccs-f3-x1-12",
      "foundation",
      "Phishing attacks primarily target:",
      mcq(
        [
          "Servers",
          "Users' credentials and financial details",
          "Hardware",
          "Networks only",
        ],
        1,
      ),
      "Users' credentials and financial details",
      ["Phishing tricks people, not machines.", "Match target."],
    ),
    q1(
      "kccs-f3-x1-13",
      "standard",
      "State two cybersecurity best practices.",
      text([
        "Strong unique passwords",
        "Two-factor authentication",
        "Regular software updates",
        "Backups",
        "Antivirus software",
        "Avoid suspicious links",
        "Secure Wi-Fi",
      ]),
      "Any two.",
      ["Layered defences protect systems.", "List practices."],
    ),
    q1(
      "kccs-f3-x1-14",
      "standard",
      "Two-factor authentication adds:",
      mcq(
        [
          "More passwords",
          "Second verification step — code, SMS, biometric",
          "More usernames",
          "More security questions",
        ],
        1,
      ),
      "Second verification step — code, SMS, biometric",
      ["2FA = password + something else.", "Match mechanism."],
    ),
    q1(
      "kccs-f3-x1-15",
      "standard",
      "Kenya Data Protection Act was passed in:",
      mcq(["2010", "2015", "2019", "2023"], 2),
      "2019",
      ["Act 2019 regulates personal data.", "Match year."],
    ),
  ],
});

const cloudComputing = makeConcept({
  slug: "cloud-computing-depth",
  title: "Cloud computing in depth",
  summary:
    "Describe cloud computing models — IaaS, PaaS, SaaS — deployment types, and benefits/risks.",
  lesson: {
    objectives: [
      "Explain cloud service models",
      "Describe deployment types",
      "Evaluate benefits and risks",
    ],
    explanation: [
      "Cloud computing delivers computing services over the internet — pay-as-you-go instead of owning infrastructure. Service models: IaaS (Infrastructure as a Service — rent servers, storage, networking — AWS EC2, Azure VMs — you manage OS/apps); PaaS (Platform as a Service — rent platform for developing/deploying apps — Google App Engine, Heroku — provider manages infrastructure); SaaS (Software as a Service — use software over internet — Gmail, Google Docs, Salesforce — fully managed).",
      "Deployment types: public cloud (shared infrastructure — AWS, Azure, Google Cloud — cheap, scalable, but shared resources); private cloud (dedicated to one organisation — more control, expensive); hybrid cloud (combines public and private — sensitive data private, burst capacity public); community cloud (shared by organisations with common needs — e.g. government agencies). Edge computing extends cloud — processing near data source (IoT devices) to reduce latency.",
      "Benefits: cost savings (no capital expenditure — OpEx instead), scalability (instant resource adjustment — handle traffic spikes), accessibility (access anywhere with internet), automatic updates, disaster recovery (data backed up across regions), collaboration (real-time document editing). Risks: security concerns (data in third-party hands — breaches, compliance), vendor lock-in (dependence on one provider — migration costs), downtime/internet dependence (connectivity required), cost unpredictability (usage-based billing can spike), and privacy issues (data location laws). Kenyan context: Safaricom Cloud, government e-services (eCitizen), startups using AWS — cloud enabling digital transformation despite connectivity challenges.",
    ],
    keyFacts: [
      {
        title: "IaaS/PaaS/SaaS",
        statement: "Infrastructure/Platform/Software as a Service.",
      },
      { title: "Public/private/hybrid", statement: "Cloud deployment models." },
      {
        title: "Benefits",
        statement: "Cost savings, scalability, accessibility.",
      },
    ],
    workedExample: {
      problem: "What's the difference between IaaS and SaaS?",
      steps: [
        "IaaS = rent infrastructure (servers).",
        "SaaS = use ready software (Gmail).",
      ],
      answer:
        "IaaS rents raw infrastructure; SaaS provides complete software — different levels of management.",
    },
    commonMistakes: [
      "Thinking cloud = internet only — it's service delivery model",
      "Ignoring security risks — shared responsibility model",
    ],
    realLifeLink:
      "Kenyan businesses use Google Workspace and AWS — cloud enables remote work and e-commerce.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cloud computing",
      statement: "Computing services delivered over internet.",
    },
    {
      kind: "definition",
      title: "SaaS",
      statement: "Software accessed over internet — fully managed.",
    },
  ],
  questions: [
    q1(
      "kccs-f3-x1-16",
      "foundation",
      "SaaS stands for:",
      mcq(
        [
          "Software as a Service",
          "Storage as a Service",
          "Security as a Service",
          "System as a Service",
        ],
        0,
      ),
      "Software as a Service",
      ["Gmail, Google Docs are SaaS.", "Match acronym."],
    ),
    q1(
      "kccs-f3-x1-17",
      "foundation",
      "IaaS provides:",
      mcq(
        [
          "Ready software",
          "Rentable servers/storage/networking",
          "Only databases",
          "Only applications",
        ],
        1,
      ),
      "Rentable servers/storage/networking",
      ["IaaS = infrastructure rental.", "Match model."],
    ),
    q1(
      "kccs-f3-x1-18",
      "standard",
      "State two benefits of cloud computing.",
      text([
        "Cost savings — no capital expenditure",
        "Scalability",
        "Accessibility anywhere",
        "Automatic updates",
        "Disaster recovery",
        "Collaboration",
      ]),
      "Any two.",
      ["Cloud reduces costs and increases flexibility.", "List benefits."],
    ),
    q1(
      "kccs-f3-x1-19",
      "standard",
      "A hybrid cloud combines:",
      mcq(
        [
          "Two SaaS apps",
          "Public and private cloud resources",
          "Two vendors only",
          "IaaS and PaaS only",
        ],
        1,
      ),
      "Public and private cloud resources",
      ["Hybrid = mix of deployment models.", "Match type."],
    ),
    q1(
      "kccs-f3-x1-20",
      "standard",
      "A risk of cloud computing is:",
      mcq(
        [
          "No internet needed",
          "Vendor lock-in and data security concerns",
          "Always free",
          "No downtime ever",
        ],
        1,
      ),
      "Vendor lock-in and data security concerns",
      ["Dependence on provider creates risks.", "Match risk."],
    ),
  ],
});

const dataAnalytics = makeConcept({
  slug: "data-analytics-basics",
  title: "Data analytics basics",
  summary:
    "Describe data analytics — data collection, processing, visualisation and business intelligence.",
  lesson: {
    objectives: [
      "Describe the data analytics process",
      "Explain data visualisation",
      "Describe business intelligence uses",
    ],
    explanation: [
      "Data analytics extracts insights from data to support decisions. Process: data collection (surveys, sensors, transactions, social media), data cleaning/preparation (remove errors, handle missing values, format consistently — 'data wrangling' — often 80% of work), analysis (statistics, patterns, trends — descriptive: what happened; diagnostic: why; predictive: what will happen; prescriptive: what should be done), and visualisation (charts, dashboards — making insights understandable).",
      "Data visualisation tools: charts — bar (comparisons), line (trends over time), pie (proportions — use sparingly), scatter (relationships), histogram (distributions); dashboards (real-time displays — Tableau, Power BI, Google Data Studio); infographics (static visual summaries). Effective visuals: clear labels, appropriate chart type, highlight key insights, avoid clutter, tell a story. Visualisation makes complex data accessible — executives see trends instantly.",
      "Business intelligence (BI) uses analytics for strategic decisions — sales forecasting, customer segmentation, inventory optimisation, fraud detection, market analysis. Kenya applications: Safaricom analysing call patterns, banks detecting fraud, agriculture companies predicting crop yields, retailers optimising stock, government planning services. Big data — massive datasets beyond traditional tools (social media, IoT sensors, transactions) — requires special processing (Hadoop, Spark). Data analytics transforms raw data into competitive advantage — 'data is the new oil'.",
    ],
    keyFacts: [
      {
        title: "Analytics process",
        statement: "Collect → clean → analyse → visualise.",
      },
      {
        title: "Visualisation",
        statement: "Charts and dashboards making data understandable.",
      },
      { title: "BI", statement: "Analytics driving business decisions." },
    ],
    workedExample: {
      problem: "Why is data cleaning important?",
      steps: [
        "Raw data has errors/missing values.",
        "Clean data = accurate analysis.",
      ],
      answer:
        "Cleaning removes errors and inconsistencies — garbage in, garbage out.",
    },
    commonMistakes: [
      "Analysing without cleaning — inaccurate results",
      "Choosing wrong chart type — misleads audience",
    ],
    realLifeLink:
      "Kenyan companies use analytics for M-Pesa fraud detection and crop yield prediction.",
  },
  principles: [
    {
      kind: "definition",
      title: "Data analytics",
      statement: "Extracting insights from data for decisions.",
    },
    {
      kind: "definition",
      title: "Business intelligence",
      statement: "Analytics supporting strategic business decisions.",
    },
  ],
  questions: [
    q1(
      "kccs-f3-x1-21",
      "foundation",
      "Data analytics aims to:",
      mcq(
        [
          "Store data only",
          "Extract insights for decisions",
          "Delete data",
          "Print reports only",
        ],
        1,
      ),
      "Extract insights for decisions",
      ["Analytics turns data into knowledge.", "Match purpose."],
    ),
    q1(
      "kccs-f3-x1-22",
      "foundation",
      "A line chart is best for showing:",
      mcq(
        ["Proportions", "Trends over time", "Comparisons", "Relationships"],
        1,
      ),
      "Trends over time",
      ["Lines show change over time.", "Match chart."],
    ),
    q1(
      "kccs-f3-x1-23",
      "standard",
      "State two steps in the data analytics process.",
      text([
        "Data collection",
        "Data cleaning/preparation",
        "Analysis",
        "Visualisation",
        "Reporting",
        "Interpretation",
      ]),
      "Any two.",
      ["Collect → clean → analyse → visualise.", "List steps."],
    ),
    q1(
      "kccs-f3-x1-24",
      "standard",
      "Business intelligence uses analytics for:",
      mcq(
        [
          "Only record keeping",
          "Strategic decisions — forecasting, segmentation, optimisation",
          "Only payroll",
          "Only accounting",
        ],
        1,
      ),
      "Strategic decisions — forecasting, segmentation, optimisation",
      ["BI supports management decisions.", "Match use."],
    ),
    q1(
      "kccs-f3-x1-25",
      "standard",
      "'Garbage in, garbage out' means:",
      mcq(
        [
          "Data is always good",
          "Poor quality data produces poor analysis",
          "More data is better",
          "Analytics is useless",
        ],
        1,
      ),
      "Poor quality data produces poor analysis",
      ["Input quality determines output quality.", "Match principle."],
    ),
  ],
});

export const kcseCsF3Extra: StrandSeed[] = [
  {
    slug: "extra-computer-f3",
    title: "Extra Computer F3",
    subStrands: [
      {
        slug: "programming-depth",
        title: "Programming depth",
        description: "Variables, control structures, algorithms, flowcharts.",
        concepts: [programmingConcepts],
      },
      {
        slug: "data-structures",
        title: "Data structures",
        description: "Arrays, lists, stacks, queues, trees, graphs.",
        concepts: [dataStructures],
      },
      {
        slug: "cybersecurity",
        title: "Cybersecurity",
        description: "Threats, malware, phishing, protection measures.",
        concepts: [cybersecurity],
      },
      {
        slug: "cloud-analytics",
        title: "Cloud and analytics",
        description: "Cloud models, deployment, data analytics process.",
        concepts: [cloudComputing, dataAnalytics],
      },
    ],
  },
];
