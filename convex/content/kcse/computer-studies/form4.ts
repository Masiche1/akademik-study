import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseCsF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Computer Studies — old 8-4-4 syllabus.
 * Covers: systems analysis and design, e-commerce, and
 * the impact of ICT on society. */

/* ------------------------------------------------------------------ */
/* Systems analysis and design                                         */
/* ------------------------------------------------------------------ */

const systemsAnalysis = makeConcept({
  slug: "systems-analysis",
  title: "Systems analysis and design",
  summary:
    "Describe the systems development life cycle, feasibility study and system design process.",
  lesson: {
    objectives: [
      "Explain the systems development life cycle",
      "Describe feasibility study and requirements analysis",
      "Outline system design and implementation",
    ],
    explanation: [
      "Systems analysis and design is the structured process of developing information systems. The Systems Development Life Cycle (SDLC) has stages: problem definition, feasibility study, requirements analysis, system design, implementation, testing, deployment and maintenance.",
      "Feasibility study assesses whether a system is worth building — technical feasibility (can it be built?), economic feasibility (is it affordable?), operational feasibility (will users accept it?) and schedule feasibility (can it be done on time?). Requirements analysis identifies what the system must do — user needs, data requirements and functional specifications.",
      "System design translates requirements into technical specifications — data structures, interfaces, architecture. Implementation involves programming/coding. Testing verifies the system works correctly — unit testing, integration testing, user acceptance testing. Deployment puts the system into production; maintenance ensures ongoing support and updates.",
    ],
    keyFacts: [
      {
        title: "SDLC stages",
        statement:
          "Problem definition → feasibility → requirements → design → implementation → testing → deployment → maintenance.",
      },
      {
        title: "Feasibility",
        statement:
          "Technical, economic, operational and schedule — is it worth building?",
      },
      {
        title: "Requirements analysis",
        statement:
          "Identifying what the system must do — user needs and specifications.",
      },
    ],
    workedExample: {
      problem:
        "A school wants a new student records system. What is the first stage of the SDLC?",
      steps: [
        "First stage: problem definition — what problem does the system solve?",
        "Current paper records are slow and error-prone.",
        "Define the problem clearly before proceeding.",
      ],
      answer:
        "Problem definition — clearly define what the system must achieve before any design work.",
    },
    commonMistakes: [
      "Skipping the feasibility study — building systems that aren't viable",
      "Designing before analysing requirements — building the wrong system",
      "Skipping testing — deploying buggy systems",
    ],
    realLifeLink:
      "Kenyan banks and government agencies use structured SDLC processes to build reliable information systems.",
  },
  principles: [
    {
      kind: "principle",
      title: "Structured development",
      statement:
        "Systems should be developed through defined stages — not ad hoc.",
    },
    {
      kind: "definition",
      title: "SDLC",
      statement:
        "Systems Development Life Cycle — the structured process of building information systems.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-comp-sad-1",
      difficulty: "foundation",
      prompt: "The first stage of the SDLC is:",
      answer: {
        type: "mcq",
        options: [
          "Implementation",
          "Testing",
          "Problem definition",
          "Maintenance",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Problem definition",
      steps: [
        s(
          "SDLC starts with problem definition — what problem does the system solve?",
          "Recall SDLC order.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-sad-2",
      difficulty: "foundation",
      prompt: "A feasibility study assesses:",
      answer: {
        type: "mcq",
        options: [
          "How to code the system",
          "Whether the system is worth building",
          "How to test the system",
          "How to train users",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Whether the system is worth building",
      steps: [
        s(
          "Feasibility checks technical, economic, operational and schedule viability.",
          "Match study to purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-sad-3",
      difficulty: "standard",
      prompt: "State the main stages of the SDLC in order.",
      answer: {
        type: "text",
        accepted: [
          "Problem definition, feasibility study, requirements analysis, system design, implementation, testing, deployment, maintenance",
        ],
      },
      finalAnswer:
        "Problem definition → feasibility → requirements → design → implementation → testing → deployment → maintenance.",
      steps: [
        s(
          "SDLC has 8 stages from problem definition to maintenance.",
          "Recall the stages.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-sad-4",
      difficulty: "standard",
      prompt:
        "Explain why requirements analysis is critical before system design.",
      answer: {
        type: "text",
        accepted: [
          "It identifies what the system must do",
          "Prevents building the wrong system",
          "Ensures user needs are met",
          "Saves time and cost of rework",
        ],
      },
      finalAnswer:
        "Requirements analysis ensures the system meets actual user needs — preventing costly rework and failure.",
      steps: [
        s(
          "Without clear requirements, designers may build the wrong system.",
          "Risk of skipping analysis.",
          "A1",
        ),
        s(
          "Requirements capture user needs and data specifications — the foundation for design.",
          "Purpose of analysis.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* E-commerce                                                          */
/* ------------------------------------------------------------------ */

const ecommerce = makeConcept({
  slug: "e-commerce",
  title: "E-commerce",
  summary:
    "Describe e-commerce models, payment systems and the technology enabling online business.",
  lesson: {
    objectives: [
      "Explain e-commerce and its models",
      "Describe online payment systems",
      "Identify benefits and challenges of e-commerce",
    ],
    explanation: [
      "E-commerce is buying and selling goods and services over the internet. Models include: B2C (business to consumer — Jumia, Amazon), B2B (business to business — wholesale), C2C (consumer to consumer — eBay, Jiji), and C2B (consumer to business — freelance platforms).",
      "Online payment systems enable transactions: mobile money (M-Pesa — dominant in Kenya), credit/debit cards, bank transfers, digital wallets (PayPal) and cryptocurrencies. Secure payment gateways encrypt transactions; SSL certificates secure websites. Payment confirmation triggers order fulfilment.",
      "Benefits of e-commerce: global reach (sell worldwide), 24/7 operation, lower costs (no physical store), wider customer base, easier comparison shopping. Challenges: security concerns (fraud, data theft), delivery/logistics, internet access limitations, trust issues and competition. In Kenya, e-commerce is growing rapidly — Jumia, Kilimall and social media selling are popular.",
    ],
    keyFacts: [
      {
        title: "E-commerce models",
        statement: "B2C, B2B, C2C, C2B — business/consumer combinations.",
      },
      {
        title: "M-Pesa",
        statement:
          "Kenya's dominant mobile money — revolutionised e-commerce payments.",
      },
      {
        title: "SSL",
        statement:
          "Encrypts data between browser and server — essential for secure transactions.",
      },
    ],
    workedExample: {
      problem:
        "A Kenyan farmer wants to sell maize directly to consumers without middlemen. Which e-commerce model applies?",
      steps: [
        "Business (farmer) selling to consumers = B2C model.",
        "Could use a website, social media or marketplace like Jumia.",
        "M-Pesa enables easy payment from customers.",
      ],
      answer:
        "B2C (business-to-consumer) — farmer sells directly to consumers via online platform with M-Pesa payment.",
    },
    commonMistakes: [
      "Thinking e-commerce is only for big companies — small businesses use it too",
      "Ignoring security — SSL and secure payments are essential",
      "Underestimating logistics — delivery is often the hardest part",
    ],
    realLifeLink:
      "M-Pesa processes over 15 billion transactions annually — it has become essential infrastructure for Kenyan e-commerce.",
  },
  principles: [
    {
      kind: "definition",
      title: "E-commerce",
      statement: "Buying and selling goods and services over the internet.",
    },
    {
      kind: "definition",
      title: "B2C",
      statement:
        "Business-to-consumer — selling directly to individual customers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-comp-ecom-1",
      difficulty: "foundation",
      prompt: "E-commerce is:",
      answer: {
        type: "mcq",
        options: [
          "Shopping in physical stores",
          "Buying and selling over the internet",
          "Online banking only",
          "A type of computer",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Buying and selling over the internet",
      steps: [
        s(
          "E-commerce = electronic commerce — transactions over the internet.",
          "Match term to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ecom-2",
      difficulty: "foundation",
      prompt: "B2C e-commerce means:",
      answer: {
        type: "mcq",
        options: [
          "Business to business",
          "Business to consumer",
          "Consumer to consumer",
          "Business to government",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Business to consumer",
      steps: [
        s(
          "B2C = business selling to individual consumers — e.g., Jumia.",
          "Decode the abbreviation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ecom-3",
      difficulty: "standard",
      prompt: "State two benefits of e-commerce for businesses.",
      answer: {
        type: "text",
        accepted: [
          "Global reach — sell worldwide",
          "24/7 operation",
          "Lower costs — no physical store needed",
          "Wider customer base",
        ],
      },
      finalAnswer:
        "Any two: global reach; 24/7 operation; lower costs; wider customer base.",
      steps: [
        s(
          "E-commerce reaches global customers and operates 24/7.",
          "Reach and availability benefits.",
          "A1",
        ),
        s(
          "Lower overhead costs and wider customer base improve profitability.",
          "Cost and market benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ecom-4",
      difficulty: "standard",
      prompt:
        "Explain why SSL certificates are important for e-commerce websites.",
      answer: {
        type: "text",
        accepted: [
          "Encrypt data between browser and server",
          "Protect customer payment information",
          "Build customer trust",
          "Prevent data interception",
        ],
      },
      finalAnswer:
        "SSL encrypts transactions — protecting customer data and building trust, essential for secure e-commerce.",
      steps: [
        s(
          "SSL encrypts data — preventing interception of payment details.",
          "Encryption function.",
          "A1",
        ),
        s(
          "Customers trust sites showing the padlock — SSL is essential for credibility.",
          "Trust and security.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* ICT and society                                                     */
/* ------------------------------------------------------------------ */

const ictSociety = makeConcept({
  slug: "ict-and-society",
  title: "ICT and society",
  summary:
    "Analyse the impact of ICT on society — communication, education, business and challenges.",
  lesson: {
    objectives: [
      "Explain how ICT has transformed communication",
      "Describe ICT's impact on education and business",
      "Identify challenges and digital divide issues",
    ],
    explanation: [
      "ICT has transformed communication — instant messaging, social media, video calls and email have made communication immediate and global. Social media connects people worldwide; mobile phones reach even remote areas. However, it has also brought challenges — misinformation, cyberbullying, privacy concerns and reduced face-to-face interaction.",
      "In education, ICT enables e-learning, digital resources, online courses and virtual classrooms — expanding access to education. In business, ICT has enabled e-commerce, digital marketing, remote work and global supply chains — increasing efficiency and reach. In Kenya, ICT has driven mobile money revolution, improved agriculture (market information) and enabled government e-services.",
      "The digital divide — unequal access to ICT — remains a major challenge. Urban areas have better access than rural; wealthy households have more devices than poor ones. Bridging this gap requires infrastructure investment, affordable devices and digital literacy programs. Other challenges include cybercrime, job displacement from automation and information overload.",
    ],
    keyFacts: [
      {
        title: "Digital divide",
        statement: "Unequal access to ICT — urban vs rural, rich vs poor.",
      },
      {
        title: "E-learning",
        statement:
          "Education delivered via digital technologies — expanding access.",
      },
      {
        title: "Mobile money",
        statement:
          "M-Pesa transformed Kenyan financial services — financial inclusion.",
      },
    ],
    workedExample: {
      problem: "How has ICT impacted education in Kenya? Give two examples.",
      steps: [
        "E-learning platforms provide access to courses online.",
        "Digital resources (e-books, videos) supplement textbooks.",
        "Virtual classrooms enable remote learning.",
      ],
      answer:
        "E-learning platforms, digital resources and virtual classrooms have expanded access to education.",
    },
    commonMistakes: [
      "Thinking ICT only brings benefits — it also has challenges",
      "Ignoring the digital divide — access is unequal",
      "Believing technology replaces human interaction entirely",
    ],
    realLifeLink:
      "Kenya's Konza Technopolis and Digital Literacy Programme aim to bridge the digital divide and position Kenya as a tech hub.",
  },
  principles: [
    {
      kind: "principle",
      title: "Digital inclusion",
      statement:
        "All citizens should have access to ICT for education, business and services.",
    },
    {
      kind: "principle",
      title: "Balanced technology use",
      statement:
        "ICT should enhance human interaction, not replace it entirely.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-comp-ict-1",
      difficulty: "foundation",
      prompt: "The digital divide refers to:",
      answer: {
        type: "mcq",
        options: [
          "Fast internet speeds",
          "Unequal access to ICT",
          "Computer viruses",
          "Online shopping",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Unequal access to ICT",
      steps: [
        s(
          "Digital divide = gap between those with and without ICT access.",
          "Match term to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ict-2",
      difficulty: "foundation",
      prompt: "E-learning is:",
      answer: {
        type: "mcq",
        options: [
          "Learning in a physical classroom only",
          "Education delivered via digital technologies",
          "A type of computer",
          "Online gaming",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Education delivered via digital technologies",
      steps: [
        s(
          "E-learning uses digital platforms — online courses, virtual classrooms.",
          "Match term to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ict-3",
      difficulty: "standard",
      prompt: "State two ways ICT has impacted education.",
      answer: {
        type: "text",
        accepted: [
          "E-learning platforms and online courses",
          "Digital resources (e-books, videos)",
          "Virtual classrooms for remote learning",
          "Expanded access to education",
        ],
      },
      finalAnswer:
        "Any two: e-learning platforms; digital resources; virtual classrooms; expanded access.",
      steps: [
        s(
          "E-learning platforms and digital resources expand access to learning.",
          "Access benefits.",
          "A1",
        ),
        s(
          "Virtual classrooms enable remote learning — reaching students everywhere.",
          "Delivery benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-comp-ict-4",
      difficulty: "standard",
      prompt: "Explain two challenges of the digital divide in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Rural areas have less internet access than urban",
          "Poor households cannot afford devices and data",
          "Digital literacy varies by region",
          "Creates inequality in education and opportunity",
        ],
      },
      finalAnswer:
        "Rural-urban access gap and affordability divide create inequality in education and opportunity.",
      steps: [
        s(
          "Rural areas have poor infrastructure — less internet access than cities.",
          "Geographic divide.",
          "A1",
        ),
        s(
          "Devices and data are expensive — poor households are excluded.",
          "Economic divide.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseCompF4: GradeSeed = {
  subject: "kcse-computer-studies",
  grade: 4,
  strands: [
    {
      slug: "systems-analysis",
      title: "Systems Analysis",
      subStrands: [
        {
          slug: "systems-analysis",
          title: "Systems analysis and design",
          description: "SDLC, feasibility study and system design process.",
          concepts: [systemsAnalysis],
        },
      ],
    },
    {
      slug: "e-commerce",
      title: "E-commerce",
      subStrands: [
        {
          slug: "e-commerce",
          title: "E-commerce",
          description:
            "Models, payment systems and online business technology.",
          concepts: [ecommerce],
        },
      ],
    },
    {
      slug: "ict-in-society",
      title: "ICT in Society",
      subStrands: [
        {
          slug: "ict-and-society",
          title: "ICT and society",
          description:
            "Impact of ICT on communication, education, business and challenges.",
          concepts: [ictSociety],
        },
      ],
    },
    ...kcseCsF4Extra,
  ],
};
