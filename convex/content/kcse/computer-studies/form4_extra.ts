import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Computer Studies — expansion.
 * Covers: programming depth, data structures, system design,
 * and emerging technologies. */

const programmingDepth = makeConcept({
  slug: "programming-depth",
  title: "Programming in depth",
  summary:
    "Study advanced programming — data structures, algorithms and problem-solving techniques.",
  lesson: {
    objectives: [
      "Describe common data structures",
      "Explain basic algorithms",
      "Apply problem-solving techniques in programming",
    ],
    explanation: [
      "Data structures organise data for efficient access: arrays (fixed-size, indexed — fast access, slow insert); linked lists (nodes with pointers — dynamic size, slower access); stacks (LIFO — last in, first out — function calls, undo); queues (FIFO — first in, first out — print queues, task scheduling); trees (hierarchical — file systems, databases); graphs (nodes + edges — networks, maps); hash tables (key-value pairs — fast lookup); sets (unique elements). Choosing right structure affects performance — 'premature optimisation is root of all evil' but right structure from start matters.",
      "Algorithms = step-by-step procedures: sorting (bubble, selection, insertion — simple but O(n²); quicksort, mergesort — efficient O(n log n)); searching (linear O(n), binary O(log n) — requires sorted data); recursion (function calls itself — factorial, Fibonacci — elegant but stack risk); iteration (loops); complexity analysis — Big O notation (O(1) constant, O(n) linear, O(n²) quadratic, O(log n) logarithmic). Example: finding item in sorted list of 1 million — linear search ~500,000 comparisons, binary ~20.",
      "Problem-solving techniques: decompose problem into smaller parts; identify input/output; choose data structures; pseudocode before coding; test with examples; debug systematically; refactor for clarity. Common patterns: counting, searching, sorting, two pointers, sliding window, recursion, dynamic programming (optimisation by storing sub-results). Best practices: meaningful variable names, comments for complex logic, modular functions, error handling, testing, version control. Programming languages — Python (readable, beginner-friendly), Java (enterprise, Android), C++ (performance, systems), JavaScript (web), C# (.NET), PHP (web).",
    ],
    keyFacts: [
      {
        title: "Data structures",
        statement: "Arrays, lists, stacks, queues, trees, graphs.",
      },
      {
        title: "Big O",
        statement: "Complexity — O(1), O(n), O(n²), O(log n).",
      },
      { title: "Algorithms", statement: "Sorting, searching, recursion, DP." },
    ],
    workedExample: {
      problem: "Why is binary search faster than linear?",
      steps: [
        "Linear checks each element — O(n).",
        "Binary halves search space — O(log n).",
      ],
      answer:
        "Binary search eliminates half the list each step — exponentially faster on sorted data.",
    },
    commonMistakes: [
      "Choosing wrong data structure — affects performance drastically",
      "Recursion without base case — infinite loop",
    ],
    realLifeLink:
      "Google's search uses complex algorithms — PageRank ranks web pages.",
  },
  principles: [
    {
      kind: "definition",
      title: "Algorithm",
      statement: "Step-by-step procedure for solving problem.",
    },
    {
      kind: "principle",
      title: "Big O notation",
      statement: "Measures algorithm efficiency.",
    },
  ],
  questions: [
    q1(
      "kccs-f4-x1-01",
      "foundation",
      "A stack follows which order?",
      mcq(
        [
          "FIFO — first in, first out",
          "LIFO — last in, first out",
          "Random access",
          "Priority order",
        ],
        1,
      ),
      "LIFO — last in, first out",
      ["Like stack of plates — top first.", "Match structure."],
    ),
    q1(
      "kccs-f4-x1-02",
      "foundation",
      "Binary search requires:",
      mcq(["Random data", "Sorted data", "Small data only", "Linked list"], 1),
      "Sorted data",
      ["Halves search space each step.", "Match requirement."],
    ),
    q1(
      "kccs-f4-x1-03",
      "standard",
      "Name two data structures.",
      text([
        "Array",
        "Linked list",
        "Stack",
        "Queue",
        "Tree",
        "Graph",
        "Hash table",
      ]),
      "Any two.",
      ["Different structures for different needs.", "List structures."],
    ),
    q1(
      "kccs-f4-x1-04",
      "standard",
      "O(log n) complexity means:",
      mcq(
        [
          "Linear time",
          "Logarithmic — halves problem each step",
          "Constant time",
          "Quadratic time",
        ],
        1,
      ),
      "Logarithmic — halves problem each step",
      ["Binary search achieves this.", "Match notation."],
    ),
    q1(
      "kccs-f4-x1-05",
      "standard",
      "Recursion is when:",
      mcq(
        [
          "Loop repeats",
          "Function calls itself",
          "Data repeats",
          "Program restarts",
        ],
        1,
      ),
      "Function calls itself",
      ["Needs base case to terminate.", "Match technique."],
    ),
  ],
});

const systemDesign = makeConcept({
  slug: "system-design-depth",
  title: "System design in depth",
  summary:
    "Study system design — architecture, databases, APIs and scalability.",
  lesson: {
    objectives: [
      "Describe system architecture patterns",
      "Explain database design",
      "Understand APIs and scalability",
    ],
    explanation: [
      "System architecture: client-server (clients request, servers respond); layered architecture (presentation, business logic, data layers); microservices (small independent services — vs monolith single application); event-driven (services communicate via events); peer-to-peer (no central server); cloud-based (AWS, Azure, GCP). Choosing architecture affects scalability, maintainability, cost.",
      "Database design: relational (tables with rows/columns — SQL — structured, ACID properties: atomicity, consistency, isolation, durability — e.g. MySQL, PostgreSQL); NoSQL (document, key-value, column-family, graph — flexible, scalable — MongoDB, Redis, Cassandra); normalisation (organise data to reduce redundancy — 1NF, 2NF, 3NF); relationships (one-to-one, one-to-many, many-to-many); indexing (speed up queries); transactions (ACID guarantees); data modelling (ER diagrams).",
      "APIs and scalability: API (Application Programming Interface) — how systems communicate — REST (HTTP methods — GET, POST, PUT, DELETE), GraphQL (query specific data), SOAP (enterprise, XML); authentication (API keys, OAuth, JWT tokens); scalability — horizontal (add more servers) vs vertical (bigger server); load balancing (distribute traffic); caching (Redis, CDN — faster responses); database scaling (sharding, replication — read replicas, master-slave); monitoring (logs, metrics, alerts). Good design: simple, maintainable, secure, scalable.",
    ],
    keyFacts: [
      {
        title: "Architecture",
        statement: "Client-server, layered, microservices, event-driven.",
      },
      {
        title: "Databases",
        statement: "Relational (SQL) vs NoSQL — normalisation.",
      },
      { title: "APIs", statement: "REST, GraphQL — system communication." },
    ],
    workedExample: {
      problem: "When choose NoSQL over SQL?",
      steps: [
        "SQL: structured data, transactions, relationships.",
        "NoSQL: flexible schema, massive scale, simple queries.",
      ],
      answer:
        "NoSQL for flexible schema and horizontal scale; SQL for complex transactions and relationships.",
    },
    commonMistakes: [
      "Choosing technology before understanding requirements",
      "Over-engineering — start simple, scale when needed",
    ],
    realLifeLink:
      "Netflix uses microservices — thousands of small services vs one monolith.",
  },
  principles: [
    {
      kind: "definition",
      title: "API",
      statement: "Interface allowing software systems to communicate.",
    },
    {
      kind: "principle",
      title: "Scalability",
      statement: "System handles growing load — horizontal/vertical.",
    },
  ],
  questions: [
    q1(
      "kccs-f4-x1-06",
      "foundation",
      "Microservices architecture means:",
      mcq(
        [
          "One big application",
          "Small independent services working together",
          "No servers",
          "Only databases",
        ],
        1,
      ),
      "Small independent services working together",
      ["vs monolith — more flexible, scalable.", "Match pattern."],
    ),
    q1(
      "kccs-f4-x1-07",
      "foundation",
      "ACID properties apply to:",
      mcq(
        [
          "NoSQL databases",
          "Relational database transactions",
          "HTML pages",
          "Networks",
        ],
        1,
      ),
      "Relational database transactions",
      ["Atomicity, Consistency, Isolation, Durability.", "Match concept."],
    ),
    q1(
      "kccs-f4-x1-08",
      "standard",
      "Name two API types.",
      text(["REST", "GraphQL", "SOAP", "gRPC", "WebSocket"]),
      "Any two.",
      ["Different API styles for different needs.", "List APIs."],
    ),
    q1(
      "kccs-f4-x1-09",
      "standard",
      "Horizontal scaling means:",
      mcq(
        ["Bigger server", "Adding more servers", "More RAM only", "Faster CPU"],
        1,
      ),
      "Adding more servers",
      ["Scale out vs scale up.", "Match term."],
    ),
    q1(
      "kccs-f4-x1-10",
      "standard",
      "Caching improves performance by:",
      mcq(
        [
          "Using more servers",
          "Storing frequently accessed data for faster retrieval",
          "More databases",
          "Slower connections",
        ],
        1,
      ),
      "Storing frequently accessed data for faster retrieval",
      ["Avoids repeated expensive operations.", "Match technique."],
    ),
  ],
});

const emergingTech = makeConcept({
  slug: "emerging-technologies",
  title: "Emerging technologies",
  summary:
    "Explore emerging technologies — AI, blockchain, IoT, robotics and their impact on society.",
  lesson: {
    objectives: [
      "Explain AI and machine learning basics",
      "Describe blockchain technology",
      "Discuss IoT and robotics applications",
    ],
    explanation: [
      "Artificial Intelligence: machines performing tasks requiring human intelligence — learning, reasoning, perception, decision-making. Machine learning: AI that learns from data — supervised (labelled examples), unsupervised (find patterns), reinforcement (trial and error rewards); deep learning (neural networks — image recognition, NLP). Applications: recommendation systems (Netflix, Spotify), voice assistants (Siri, Alexa), image recognition, fraud detection, medical diagnosis, autonomous vehicles, chatbots. Kenya relevance: M-Pesa fraud detection, agricultural advisory apps, health diagnostics.",
      "Blockchain: distributed ledger — immutable, transparent, decentralised record of transactions; blocks linked cryptographically; no central authority — consensus mechanisms (proof of work, proof of stake); applications — cryptocurrencies (Bitcoin, Ethereum), supply chain tracking, digital identity, smart contracts (self-executing agreements), voting systems, land records. Benefits: transparency, security, reduced intermediaries, traceability; challenges: energy consumption (PoW), scalability, regulation, complexity, volatility of crypto.",
      "IoT and robotics: Internet of Things — network of connected devices sharing data — smart homes (thermostats, lights), wearable health monitors, smart agriculture (soil sensors, drip irrigation automation), smart cities (traffic, waste management); benefits — efficiency, data-driven decisions, automation, remote monitoring; challenges — security vulnerabilities, privacy, interoperability. Robotics: programmable machines performing tasks — industrial robots (manufacturing), service robots (vacuum cleaners, delivery), medical robots (surgery assistance), agricultural robots (harvesting); AI integration making robots smarter; future — humanoid robots, swarm robotics.",
    ],
    keyFacts: [
      {
        title: "AI/ML",
        statement:
          "Machines learning from data — recommendations, recognition.",
      },
      {
        title: "Blockchain",
        statement: "Distributed immutable ledger — crypto, contracts.",
      },
      {
        title: "IoT",
        statement: "Connected devices sharing data — smart everything.",
      },
    ],
    workedExample: {
      problem: "How does machine learning differ from traditional programming?",
      steps: [
        "Traditional: explicit rules coded by programmer.",
        "ML: learns patterns from data — improves with experience.",
      ],
      answer:
        "ML learns from examples/data rather than following explicit instructions.",
    },
    commonMistakes: [
      "Thinking AI is conscious — it's pattern recognition at scale",
      "Blockchain is not just Bitcoin — broader applications",
    ],
    realLifeLink:
      "M-Pesa uses ML for fraud detection — Kenya's fintech leads in AI adoption.",
  },
  principles: [
    {
      kind: "definition",
      title: "Machine learning",
      statement: "AI learning patterns from data.",
    },
    {
      kind: "principle",
      title: "IoT",
      statement: "Network of connected devices exchanging data.",
    },
  ],
  questions: [
    q1(
      "kccs-f4-x1-11",
      "foundation",
      "Machine learning is:",
      mcq(
        [
          "Programming rules manually",
          "AI learning patterns from data",
          "Robot building",
          "Database design",
        ],
        1,
      ),
      "AI learning patterns from data",
      ["Learns from examples, not explicit instructions.", "Match definition."],
    ),
    q1(
      "kccs-f4-x1-12",
      "foundation",
      "Blockchain is:",
      mcq(
        [
          "A type of computer",
          "Distributed immutable ledger of transactions",
          "A programming language",
          "A database",
        ],
        1,
      ),
      "Distributed immutable ledger of transactions",
      ["Blocks linked cryptographically, decentralised.", "Match concept."],
    ),
    q1(
      "kccs-f4-x1-13",
      "standard",
      "Name two AI applications.",
      text([
        "Recommendation systems",
        "Voice assistants",
        "Image recognition",
        "Fraud detection",
        "Medical diagnosis",
        "Autonomous vehicles",
        "Chatbots",
      ]),
      "Any two.",
      ["AI transforms many industries.", "List applications."],
    ),
    q1(
      "kccs-f4-x1-14",
      "standard",
      "IoT stands for:",
      mcq(
        [
          "Internet of Things",
          "Input of Text",
          "Internal Operating Tool",
          "Integrated Office Technology",
        ],
        0,
      ),
      "Internet of Things",
      ["Network of connected devices.", "Match acronym."],
    ),
    q1(
      "kccs-f4-x1-15",
      "standard",
      "A smart contract on blockchain is:",
      mcq(
        [
          "A paper contract",
          "Self-executing agreement coded on blockchain",
          "A verbal promise",
          "A legal document only",
        ],
        1,
      ),
      "Self-executing agreement coded on blockchain",
      ["Automatically executes when conditions met.", "Match term."],
    ),
  ],
});

export const kcseCsF4Extra: StrandSeed[] = [
  {
    slug: "extra-computer-f4",
    title: "Extra Computer Studies F4",
    subStrands: [
      {
        slug: "programming",
        title: "Programming",
        description: "Data structures, algorithms, problem-solving.",
        concepts: [programmingDepth],
      },
      {
        slug: "system-design",
        title: "System design",
        description: "Architecture, databases, APIs, scalability.",
        concepts: [systemDesign],
      },
      {
        slug: "emerging-tech",
        title: "Emerging technologies",
        description: "AI, blockchain, IoT, robotics.",
        concepts: [emergingTech],
      },
    ],
  },
];
