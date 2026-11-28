import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Business Studies — expansion                           */
/* Covers: marketing, transport and communication, business           */
/* environment and entrepreneurship.                                  */
/* ------------------------------------------------------------------ */

const marketing = makeConcept({
  slug: "marketing-in-business",
  title: "Marketing in business",
  summary:
    "Explain the meaning of marketing, the marketing mix and the role of marketing in business success.",
  lesson: {
    objectives: [
      "Define marketing and distinguish it from selling",
      "Describe the four Ps of the marketing mix",
      "State the functions of marketing",
    ],
    explanation: [
      "Marketing is the process of identifying customer needs and satisfying them profitably — it includes research, product development, pricing, promotion and distribution. Selling is only one part — marketing starts before production by finding out what customers want.",
      "The marketing mix (4 Ps): Product — the goods or services offered, their quality and features; Price — the amount charged, considering costs, competition and customer ability to pay; Place — distribution channels getting products to customers (shops, agents, online); Promotion — advertising, personal selling, sales promotion and public relations to inform and persuade customers.",
      "Marketing functions include: market research (finding customer needs), buying (sourcing goods), selling (persuading customers to buy), transport and storage (moving and keeping goods), grading and standardisation (ensuring quality), packaging and branding, financing (credit to customers), risk-bearing and market information. Successful marketing makes products available where and when customers want them, at prices they can afford.",
    ],
    keyFacts: [
      {
        title: "Marketing",
        statement: "Identifying and satisfying customer needs profitably.",
      },
      { title: "4 Ps", statement: "Product, Price, Place, Promotion." },
      {
        title: "Selling vs marketing",
        statement:
          "Selling is part of marketing — marketing starts with research.",
      },
    ],
    workedExample: {
      problem: "A company wants to sell more bread. How can marketing help?",
      steps: [
        "Research what customers want — price, size, freshness.",
        "Adjust product, price, place and promotion accordingly.",
      ],
      answer:
        "Marketing research identifies customer needs; the firm then adjusts the 4 Ps to satisfy them and sell more.",
    },
    commonMistakes: [
      "Confusing marketing with selling — marketing is broader",
      "Thinking promotion is the only marketing tool — all 4 Ps matter",
    ],
    realLifeLink:
      "Kenyan companies use SMS, social media and radio to promote products — modern marketing reaches customers directly.",
  },
  principles: [
    {
      kind: "definition",
      title: "Marketing",
      statement:
        "The process of identifying and satisfying customer needs profitably.",
    },
    {
      kind: "principle",
      title: "Marketing mix",
      statement:
        "The four controllable elements — Product, Price, Place, Promotion.",
    },
  ],
  questions: [
    q1(
      "kcbus-f1-x1-01",
      "foundation",
      "Marketing is:",
      mcq(
        [
          "Only selling products",
          "Identifying and satisfying customer needs profitably",
          "Producing goods",
          "Keeping accounts",
        ],
        1,
      ),
      "Identifying and satisfying customer needs profitably",
      [
        "Marketing starts with research, not just selling.",
        "Match definition.",
      ],
    ),
    q1(
      "kcbus-f1-x1-02",
      "foundation",
      "The four Ps of marketing are:",
      mcq(
        [
          "People, Plant, Power, Profit",
          "Product, Price, Place, Promotion",
          "Produce, Price, Place, Plan",
          "Product, Profit, Place, People",
        ],
        1,
      ),
      "Product, Price, Place, Promotion",
      ["The marketing mix = 4 Ps.", "Match elements."],
    ),
    q1(
      "kcbus-f1-x1-03",
      "standard",
      "State two functions of marketing.",
      text([
        "Market research",
        "Buying",
        "Selling",
        "Transport and storage",
        "Packaging and branding",
        "Financing",
      ]),
      "Any two: market research; buying; selling; transport/storage; packaging; financing.",
      [
        "Marketing covers research through to delivery and after-sales.",
        "List functions.",
      ],
    ),
    bq({
      key: "kcbus-f1-x1-04",
      difficulty: "standard",
      prompt: "Explain 'Place' in the marketing mix.",
      answer: text([
        "Distribution channels getting products to customers",
        "The price charged",
        "Advertising methods",
        "Product design",
      ]),
      finalAnswer:
        "Place refers to distribution channels — how products reach customers (shops, agents, online).",
      steps: [
        [
          "Place = getting goods to where customers want them.",
          "Define Place.",
          "B1",
        ],
        [
          "Channels include shops, agents, supermarkets, online.",
          "Examples.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbus-f1-x1-05",
      "standard",
      "Promotion in marketing includes:",
      mcq(
        [
          "Only radio adverts",
          "Advertising, personal selling, sales promotion and public relations",
          "Only shop displays",
          "Only packaging",
        ],
        1,
      ),
      "Advertising, personal selling, sales promotion and public relations",
      [
        "Promotion = all communication to persuade customers.",
        "Match element.",
      ],
    ),
  ],
});

const transport = makeConcept({
  slug: "transport-and-communication",
  title: "Transport and communication in business",
  summary:
    "Explain the role of transport and communication in the smooth running of a business.",
  lesson: {
    objectives: [
      "Explain the importance of transport to business",
      "Describe modes of transport used in business",
      "Explain the role of communication in business",
    ],
    explanation: [
      "Transport moves goods, people and information — essential for business. Without it, raw materials cannot reach factories, finished goods cannot reach markets, and workers cannot reach workplaces. Transport affects business costs (fuel, fares), speed of delivery and market reach. Businesses choose modes based on cost, speed, distance and type of goods.",
      "Modes of transport: road (most common in Kenya — lorries, pickups, buses; flexible door-to-door but traffic and poor roads increase costs); rail (Kenya Railways — cheap for heavy/bulk goods over long distances but limited network); air (fast for urgent/high-value goods — expensive); water (coastal shipping — cheap for heavy goods but slow); pipeline (oil and gas). Many businesses combine modes.",
      "Communication connects a business with customers, suppliers, employees and government — orders, payments, complaints, advertisements. Channels include: face-to-face, telephone, letters, email, SMS, WhatsApp, social media and websites. Good communication builds customer trust, coordinates staff and enables quick decisions. Poor communication causes lost sales and mistakes.",
    ],
    keyFacts: [
      {
        title: "Transport",
        statement:
          "Moves goods, people and information — affects cost and speed.",
      },
      {
        title: "Road transport",
        statement: "Most common in Kenya — flexible but costly on bad roads.",
      },
      {
        title: "Communication",
        statement: "Connects business with customers, suppliers and staff.",
      },
    ],
    workedExample: {
      problem: "Why does a Nairobi supermarket need good transport links?",
      steps: [
        "Goods must reach the store from suppliers and farms.",
        "Customers must reach the store easily.",
      ],
      answer:
        "Transport brings stock to the supermarket and customers to it — delays cause stockouts and lost sales.",
    },
    commonMistakes: [
      "Thinking transport only moves goods — also moves people and information",
      "Ignoring communication — it is as vital as transport",
    ],
    realLifeLink:
      "Mombasa port handles most of Kenya's imports — transport links determine business costs nationwide.",
  },
  principles: [
    {
      kind: "principle",
      title: "Transport choice",
      statement:
        "Choose transport mode by cost, speed, distance and type of goods.",
    },
    {
      kind: "principle",
      title: "Communication",
      statement:
        "Good communication builds trust and coordinates business activity.",
    },
  ],
  questions: [
    q1(
      "kcbus-f1-x1-06",
      "foundation",
      "Transport is important to business because it:",
      mcq(
        [
          "Only moves people",
          "Moves goods, people and information",
          "Only moves money",
          "Only advertises products",
        ],
        1,
      ),
      "Moves goods, people and information",
      ["Transport is essential for supply chains.", "Match role."],
    ),
    q1(
      "kcbus-f1-x1-07",
      "foundation",
      "The most common mode of transport for Kenyan businesses is:",
      mcq(["Air", "Road", "Rail", "Water"], 1),
      "Road",
      ["Road transport dominates Kenyan business.", "Match mode."],
    ),
    q1(
      "kcbus-f1-x1-08",
      "standard",
      "State two factors influencing choice of transport.",
      text([
        "Cost",
        "Speed",
        "Distance",
        "Type of goods",
        "Reliability",
        "Road conditions",
      ]),
      "Any two: cost; speed; distance; type of goods.",
      ["Businesses weigh cost, speed and cargo type.", "List factors."],
    ),
    bq({
      key: "kcbus-f1-x1-09",
      difficulty: "standard",
      prompt: "Explain two roles of communication in business.",
      answer: text([
        "Connects with customers — orders, complaints",
        "Coordinates employees",
        "Reaches suppliers",
        "Enables quick decisions",
        "Builds customer trust",
      ]),
      finalAnswer:
        "Any two: customer contact, staff coordination, supplier links, quick decisions, trust building.",
      steps: [
        [
          "Communication links business to customers, suppliers and staff.",
          "Internal/external links.",
          "B1",
        ],
        [
          "It enables orders, complaints handling and quick decisions.",
          "Functions.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbus-f1-x1-10",
      "standard",
      "Rail transport is best suited for:",
      mcq(
        [
          "Small urgent parcels",
          "Heavy/bulk goods over long distances",
          "Perishable flowers",
          "Door-to-door delivery",
        ],
        1,
      ),
      "Heavy/bulk goods over long distances",
      ["Rail is cheap for bulk cargo over distance.", "Match mode."],
    ),
  ],
});

const environment = makeConcept({
  slug: "business-environment",
  title: "The business environment",
  summary:
    "Describe the internal and external factors that affect business operations.",
  lesson: {
    objectives: [
      "Define the business environment",
      "Describe internal (micro) factors",
      "Describe external (macro) factors",
    ],
    explanation: [
      "The business environment is everything surrounding a business that affects its operations. Internal factors (micro environment) are within the firm's control — owners, employees, management, company policies. External factors are outside the firm's control — other businesses, customers, government, economy, technology and society.",
      "Micro environment includes: owners/shareholders (provide capital, expect returns), employees (labour, skills, motivation), suppliers (raw materials, credit terms), customers (demand, loyalty), competitors (rivalry for market share) and the local community (labour, customers, reputation). The firm can influence these through good management.",
      "Macro environment includes: economic factors (inflation, interest rates, exchange rates, recession — affect costs and demand), social factors (population, education, customs — affect demand and labour), technological factors (internet, mobile money, automation — create opportunities and threats), political/legal factors (laws, taxes, stability — affect operations), and environmental factors (pollution rules, climate). Businesses must adapt to these — e.g. M-Pesa transformed payments.",
    ],
    keyFacts: [
      {
        title: "Micro environment",
        statement: "Internal factors the firm can influence.",
      },
      {
        title: "Macro environment",
        statement:
          "External factors — economic, social, technological, political, environmental.",
      },
      {
        title: "Adaptation",
        statement: "Businesses must adapt to external changes.",
      },
    ],
    workedExample: {
      problem: "How does inflation affect a business?",
      steps: [
        "Costs of inputs rise — raw materials, wages.",
        "Customers' purchasing power falls — demand may drop.",
      ],
      answer:
        "Inflation raises business costs and may reduce customer demand — firms must adjust prices and costs.",
    },
    commonMistakes: [
      "Thinking the business environment is only external — it includes internal factors",
      "Believing firms can ignore macro factors — they must adapt",
    ],
    realLifeLink:
      "Mobile money (M-Pesa) changed Kenyan business — a technological factor firms must embrace.",
  },
  principles: [
    {
      kind: "definition",
      title: "Business environment",
      statement:
        "All internal and external factors affecting business operations.",
    },
    {
      kind: "principle",
      title: "Macro factors",
      statement:
        "Economic, social, technological, political and environmental forces.",
    },
  ],
  questions: [
    q1(
      "kcbus-f1-x1-11",
      "foundation",
      "The business environment includes:",
      mcq(
        [
          "Only the office",
          "All factors affecting business operations",
          "Only competitors",
          "Only customers",
        ],
        1,
      ),
      "All factors affecting business operations",
      ["Environment = everything affecting the business.", "Match definition."],
    ),
    q1(
      "kcbus-f1-x1-12",
      "foundation",
      "Which is an internal (micro) factor?",
      mcq(["Inflation", "Employees", "Government policies", "Technology"], 1),
      "Employees",
      ["Employees are inside the firm — micro environment.", "Match factor."],
    ),
    q1(
      "kcbus-f1-x1-13",
      "standard",
      "State two macro-environment factors.",
      text([
        "Economic factors",
        "Social factors",
        "Technological factors",
        "Political/legal factors",
        "Environmental factors",
        "Inflation",
        "Technology",
      ]),
      "Any two: economic; social; technological; political/legal; environmental.",
      ["Macro factors are external forces on business.", "List factors."],
    ),
    bq({
      key: "kcbus-f1-x1-14",
      difficulty: "standard",
      prompt:
        "How does the micro environment differ from the macro environment?",
      answer: text([
        "Micro is internal — within firm control; macro is external — beyond control",
        "Micro factors are economic; macro are social",
        "There is no difference",
      ]),
      finalAnswer:
        "Micro = internal factors the firm can influence; macro = external forces it must adapt to.",
      steps: [
        [
          "Micro includes owners, employees, suppliers, customers, competitors.",
          "Internal factors.",
          "B1",
        ],
        [
          "Macro includes economy, society, technology, politics, environment.",
          "External factors.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbus-f1-x1-15",
      "standard",
      "A rise in interest rates is an example of a:",
      mcq(
        [
          "Micro factor",
          "Macro economic factor",
          "Social factor",
          "Internal factor",
        ],
        1,
      ),
      "Macro economic factor",
      ["Interest rates are external economic forces.", "Match category."],
    ),
  ],
});

const entrepreneurship = makeConcept({
  slug: "entrepreneurship",
  title: "Entrepreneurship",
  summary:
    "Describe the meaning of entrepreneurship, the qualities of an entrepreneur and its importance.",
  lesson: {
    objectives: [
      "Define entrepreneurship and entrepreneur",
      "State qualities of a successful entrepreneur",
      "Explain the importance of entrepreneurship",
    ],
    explanation: [
      "Entrepreneurship is the process of identifying a business opportunity and organising resources to exploit it — an entrepreneur is a person who takes risks to start and run a business. Entrepreneurs spot gaps in the market, innovate, and bear uncertainty in return for profit.",
      "Qualities of successful entrepreneurs: risk-taking (willingness to invest uncertainly), innovation (new ideas, products, methods), initiative (acting without being told), hard work and perseverance, decision-making (quick, informed choices), leadership (guiding others), financial management (budgeting, record keeping) and networking (building relationships). Many Kenyan entrepreneurs built businesses from small starts — Jumia sellers, boda boda operators, mitumba traders.",
      "Importance: entrepreneurship creates jobs (crucial in Kenya with youth unemployment), drives innovation and economic growth, produces goods and services for society, reduces poverty through income generation, and encourages competition and efficiency. Government supports entrepreneurs through funds (Youth Fund, Women Enterprise Fund), training and business incubation.",
    ],
    keyFacts: [
      {
        title: "Entrepreneur",
        statement: "Person who takes risks to start and run a business.",
      },
      {
        title: "Qualities",
        statement:
          "Risk-taking, innovation, initiative, hard work, leadership.",
      },
      {
        title: "Importance",
        statement: "Creates jobs, drives growth, reduces poverty.",
      },
    ],
    workedExample: {
      problem: "Why is entrepreneurship important in Kenya?",
      steps: [
        "It creates jobs for the many unemployed youth.",
        "It drives innovation and economic growth.",
      ],
      answer:
        "Entrepreneurship creates employment, innovation and growth — vital given Kenya's youth unemployment.",
    },
    commonMistakes: [
      "Thinking entrepreneurs never fail — risk means possible failure",
      "Believing big capital is always needed — many start small",
    ],
    realLifeLink:
      "Kenya's Youth Fund and Women Enterprise Fund support young entrepreneurs — entrepreneurship is a national priority.",
  },
  principles: [
    {
      kind: "definition",
      title: "Entrepreneurship",
      statement:
        "Identifying opportunities and organising resources to exploit them.",
    },
    {
      kind: "principle",
      title: "Risk and reward",
      statement: "Entrepreneurs bear risk in return for potential profit.",
    },
  ],
  questions: [
    q1(
      "kcbus-f1-x1-16",
      "foundation",
      "An entrepreneur is:",
      mcq(
        [
          "A bank manager",
          "A person who takes risks to start and run a business",
          "A government official",
          "A factory worker",
        ],
        1,
      ),
      "A person who takes risks to start and run a business",
      [
        "Entrepreneurs organise resources for business opportunities.",
        "Match definition.",
      ],
    ),
    q1(
      "kcbus-f1-x1-17",
      "foundation",
      "Which is a quality of a successful entrepreneur?",
      mcq(
        [
          "Avoiding all risk",
          "Risk-taking and innovation",
          "Waiting for others to act",
          "Refusing to learn",
        ],
        1,
      ),
      "Risk-taking and innovation",
      ["Entrepreneurs must take risks and innovate.", "Match quality."],
    ),
    q1(
      "kcbus-f1-x1-18",
      "standard",
      "State two qualities of a successful entrepreneur.",
      text([
        "Risk-taking",
        "Innovation",
        "Initiative",
        "Hard work",
        "Leadership",
        "Decision-making",
        "Perseverance",
      ]),
      "Any two: risk-taking; innovation; initiative; hard work; leadership.",
      ["Successful entrepreneurs share common qualities.", "List qualities."],
    ),
    bq({
      key: "kcbus-f1-x1-19",
      difficulty: "standard",
      prompt: "State two ways government supports entrepreneurship in Kenya.",
      answer: text([
        "Youth Fund",
        "Women Enterprise Fund",
        "Business training",
        "Incubation centres",
        "Tax incentives",
        "Access to credit",
      ]),
      finalAnswer:
        "Any two: Youth Fund; Women Enterprise Fund; training; incubation; credit access.",
      steps: [
        [
          "Funds like the Youth Fund provide capital to young entrepreneurs.",
          "Funding support.",
          "B1",
        ],
        [
          "Training and incubation build skills and networks.",
          "Capacity support.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcbus-f1-x1-20",
      "standard",
      "Entrepreneurship is important because it:",
      mcq(
        [
          "Only makes rich people richer",
          "Creates jobs and drives economic growth",
          "Only benefits large companies",
          "Reduces competition",
        ],
        1,
      ),
      "Creates jobs and drives economic growth",
      ["Entrepreneurship generates employment and growth.", "Match benefit."],
    ),
  ],
});

export const kcseBusF1Extra: StrandSeed[] = [
  {
    slug: "extra-business",
    title: "Extra Business Studies",
    subStrands: [
      {
        slug: "marketing",
        title: "Marketing",
        description: "Marketing concept, the 4 Ps and marketing functions.",
        concepts: [marketing],
      },
      {
        slug: "transport-communication",
        title: "Transport and communication",
        description: "Role of transport and communication in business.",
        concepts: [transport],
      },
      {
        slug: "business-environment",
        title: "Business environment",
        description: "Internal and external factors affecting business.",
        concepts: [environment],
      },
      {
        slug: "entrepreneurship",
        title: "Entrepreneurship",
        description: "Meaning, qualities and importance of entrepreneurship.",
        concepts: [entrepreneurship],
      },
    ],
  },
];
