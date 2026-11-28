import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEcoF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Economics — old 8-4-4 syllabus.
 * Covers: market structures, money and banking,
 * and taxation. */

/* ------------------------------------------------------------------ */
/* Market structures                                                   */
/* ------------------------------------------------------------------ */

const marketStructures = makeConcept({
  slug: "market-structures",
  title: "Market structures",
  summary:
    "Describe the features and implications of perfect competition, monopoly, oligopoly and monopolistic competition.",
  lesson: {
    objectives: [
      "Define market structure and its characteristics",
      "Compare perfect competition and monopoly",
      "Describe oligopoly and monopolistic competition",
    ],
    explanation: [
      "Market structure describes how firms are organised in an industry — the number of firms, product type, barriers to entry and pricing power. The main structures are perfect competition, monopoly, oligopoly and monopolistic competition.",
      "Perfect competition: many firms, identical products, free entry/exit, perfect information — firms are price takers. Monopoly: one firm dominates, unique product, high barriers to entry — firm is price maker. Oligopoly: few large firms dominate (e.g., telecoms, oil), interdependent pricing, high barriers. Monopolistic competition: many firms, differentiated products, some barriers — firms have some pricing power.",
      "Implications: perfect competition is efficient but rare; monopoly can exploit consumers but may achieve economies of scale; oligopoly features price rigidity and non-price competition (advertising); monopolistic competition offers variety but with some inefficiency. Government regulates monopolies to protect consumers.",
    ],
    keyFacts: [
      {
        title: "Perfect competition",
        statement: "Many firms, identical products, free entry — price takers.",
      },
      {
        title: "Monopoly",
        statement: "One firm, unique product, high barriers — price maker.",
      },
      {
        title: "Oligopoly",
        statement: "Few large firms dominate — interdependent pricing.",
      },
    ],
    workedExample: {
      problem:
        "Kenya's mobile phone market has Safaricom, Airtel and Telkom. What market structure is this?",
      steps: [
        "Few large firms dominate — oligopoly.",
        "Firms are interdependent — one firm's pricing affects others.",
        "High barriers to entry — licences required.",
      ],
      answer:
        "Oligopoly — few dominant firms with interdependent pricing and high entry barriers.",
    },
    commonMistakes: [
      "Confusing monopoly with oligopoly — monopoly is one firm, oligopoly is few",
      "Thinking all markets are perfectly competitive — most aren't",
      "Ignoring barriers to entry — they determine market structure",
    ],
    realLifeLink:
      "Kenya's sugar industry was a monopoly (Kenya Sugar) — now liberalised, showing government action against monopolies.",
  },
  principles: [
    {
      kind: "definition",
      title: "Market structure",
      statement:
        "How firms are organised — number of firms, product type, barriers, pricing power.",
    },
    {
      kind: "definition",
      title: "Oligopoly",
      statement:
        "Market dominated by few large firms — interdependent pricing, high barriers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-econ-ms-1",
      difficulty: "foundation",
      prompt: "In perfect competition, firms are:",
      answer: {
        type: "mcq",
        options: ["Price makers", "Price takers", "Monopolists", "Cartels"],
        correctIndex: 1,
      },
      finalAnswer: "Price takers",
      steps: [
        s(
          "Perfect competition has many firms — each is too small to influence price.",
          "Match structure to pricing power.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-ms-2",
      difficulty: "foundation",
      prompt: "A monopoly is characterised by:",
      answer: {
        type: "mcq",
        options: [
          "Many small firms",
          "One dominant firm with high barriers",
          "Identical products",
          "Free entry and exit",
        ],
        correctIndex: 1,
      },
      finalAnswer: "One dominant firm with high barriers",
      steps: [
        s(
          "Monopoly = single firm, unique product, high barriers to entry.",
          "Match structure to features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-ms-3",
      difficulty: "standard",
      prompt: "State two features of oligopoly.",
      answer: {
        type: "text",
        accepted: [
          "Few large firms dominate",
          "Interdependent pricing",
          "High barriers to entry",
          "Non-price competition (advertising)",
        ],
      },
      finalAnswer:
        "Any two: few dominant firms; interdependent pricing; high barriers; non-price competition.",
      steps: [
        s(
          "Oligopoly has few firms whose decisions affect each other.",
          "Firm interdependence.",
          "A1",
        ),
        s(
          "High barriers and non-price competition (advertising) are typical.",
          "Other features.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-ms-4",
      difficulty: "standard",
      prompt: "Explain why government regulates monopolies.",
      answer: {
        type: "text",
        accepted: [
          "Monopolies can charge excessive prices",
          "They may reduce output and quality",
          "They can exploit consumers",
          "Regulation protects consumer welfare",
        ],
      },
      finalAnswer:
        "Monopolies can charge excessive prices and reduce output — regulation protects consumers.",
      steps: [
        s(
          "Monopoly power allows charging above competitive prices.",
          "Pricing power problem.",
          "A1",
        ),
        s(
          "Regulation (price controls, competition policy) protects consumer welfare.",
          "Regulatory purpose.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Money and banking                                                   */
/* ------------------------------------------------------------------ */

const moneyBanking = makeConcept({
  slug: "money-and-banking",
  title: "Money and banking",
  summary:
    "Describe the functions of money, types of money, and the role of banks in the economy.",
  lesson: {
    objectives: [
      "Explain the functions and types of money",
      "Describe the role of commercial banks",
      "Explain the central bank's functions",
    ],
    explanation: [
      "Money serves three functions: medium of exchange (facilitates trade — everyone accepts it), unit of account (measures value — prices in KSh), and store of value (can be saved for future use). Without money, barter would require double coincidence of wants.",
      "Types of money: commodity money (gold, cattle — has intrinsic value), representative money (paper backed by gold), fiat money (paper not backed by commodities — value by government decree — Kenyan shilling), and electronic money (M-Pesa, bank transfers — digital representation).",
      "Commercial banks accept deposits (savings, current accounts) and lend money — creating credit. They earn profit from interest margin (lend at higher rate than deposit rate). The central bank (Central Bank of Kenya) regulates commercial banks, issues currency, controls money supply and acts as government's banker and lender of last resort.",
    ],
    keyFacts: [
      {
        title: "Functions of money",
        statement: "Medium of exchange, unit of account, store of value.",
      },
      {
        title: "Fiat money",
        statement:
          "Money not backed by commodities — value by government decree.",
      },
      {
        title: "Central bank",
        statement:
          "Issues currency, controls money supply, regulates banks — CBK.",
      },
    ],
    workedExample: {
      problem: "Why can't an economy function well on barter alone?",
      steps: [
        "Barter requires double coincidence of wants — both parties must want what the other has.",
        "Money solves this — it's universally accepted.",
        "Money also measures value and stores wealth.",
      ],
      answer:
        "Barter requires double coincidence of wants; money is universally accepted and solves this problem.",
    },
    commonMistakes: [
      "Confusing money with wealth — money is a medium, wealth is assets",
      "Thinking all money is backed by gold — fiat money isn't",
      "Believing banks just store money — they create credit through lending",
    ],
    realLifeLink:
      "M-Pesa is electronic money — it functions as a store of value and medium of exchange without physical cash.",
  },
  principles: [
    {
      kind: "definition",
      title: "Money",
      statement:
        "Anything generally accepted as a medium of exchange, unit of account and store of value.",
    },
    {
      kind: "definition",
      title: "Central bank",
      statement:
        "Bank that issues currency, controls money supply and regulates commercial banks.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-econ-money-1",
      difficulty: "foundation",
      prompt: "Which is NOT a function of money?",
      answer: {
        type: "mcq",
        options: [
          "Medium of exchange",
          "Unit of account",
          "Store of value",
          "Measure of temperature",
        ],
        correctIndex: 3,
      },
      finalAnswer: "Measure of temperature",
      steps: [
        s(
          "Money's functions: exchange, account, store — not temperature.",
          "Identify the non-function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-money-2",
      difficulty: "foundation",
      prompt: "Fiat money is:",
      answer: {
        type: "mcq",
        options: [
          "Backed by gold",
          "Not backed by commodities — value by decree",
          "A type of cheque",
          "Electronic money only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Not backed by commodities — value by decree",
      steps: [
        s(
          "Fiat money (Kenyan shilling) has value by government decree, not commodity backing.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-money-3",
      difficulty: "standard",
      prompt: "State two functions of the Central Bank of Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Issue currency",
          "Control money supply",
          "Regulate commercial banks",
          "Act as lender of last resort",
        ],
      },
      finalAnswer:
        "Any two: issue currency; control money supply; regulate banks; lender of last resort.",
      steps: [
        s(
          "CBK issues Kenyan currency and controls money supply.",
          "Monetary functions.",
          "A1",
        ),
        s(
          "It regulates commercial banks and acts as lender of last resort.",
          "Regulatory functions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-money-4",
      difficulty: "standard",
      prompt: "Explain how commercial banks create credit.",
      answer: {
        type: "text",
        accepted: [
          "Accept deposits and lend to borrowers",
          "Lend more than they hold in reserves",
          "Credit creation expands money supply",
          "Interest margin generates profit",
        ],
      },
      finalAnswer:
        "Banks accept deposits and lend to borrowers — creating credit that expands the money supply.",
      steps: [
        s(
          "Banks collect deposits and lend to those needing credit.",
          "Deposit and lending functions.",
          "A1",
        ),
        s(
          "Lending creates new money in the economy — expanding credit and money supply.",
          "Credit creation effect.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Taxation                                                            */
/* ------------------------------------------------------------------ */

const taxation = makeConcept({
  slug: "taxation",
  title: "Taxation",
  summary: "Explain the principles, types and purposes of taxation in Kenya.",
  lesson: {
    objectives: [
      "Define taxation and explain its purposes",
      "Describe types of taxes in Kenya",
      "Explain principles of a good tax system",
    ],
    explanation: [
      "Taxation is compulsory payment to government — not for specific services received. Purposes: raise revenue for public services (health, education, infrastructure), redistribute income (progressive taxes), control consumption (sin taxes on alcohol/tobacco), protect local industries (tariffs) and regulate economic activity.",
      "Types of taxes in Kenya: direct taxes (paid directly by taxpayer — income tax PAYE, corporation tax); indirect taxes (paid by consumer through producer — VAT, excise duty, customs duty); and specific taxes (fixed amount per unit — excise on fuel) vs ad valorem (percentage of value — VAT 16%).",
      "Principles of a good tax system (Adam Smith): equity (fairness — ability to pay), certainty (taxpayers know what, when, how much), convenience (paid at convenient time/manner), and economy (low collection cost). Kenya Revenue Authority (KRA) administers tax collection — PAYE from salaries, VAT on goods, customs on imports.",
    ],
    keyFacts: [
      {
        title: "Direct vs indirect",
        statement:
          "Direct = paid by taxpayer (income tax); indirect = paid via producer (VAT).",
      },
      {
        title: "VAT",
        statement: "Value Added Tax — 16% in Kenya, ad valorem indirect tax.",
      },
      {
        title: "KRA",
        statement: "Kenya Revenue Authority — collects taxes.",
      },
    ],
    workedExample: {
      problem:
        "A company earns KSh 10 million profit. It pays corporation tax of 30%. How much tax and net profit?",
      steps: [
        "Tax = 30% × 10,000,000 = KSh 3,000,000.",
        "Net profit = 10,000,000 - 3,000,000 = KSh 7,000,000.",
      ],
      answer: "Tax = KSh 3,000,000; net profit = KSh 7,000,000.",
    },
    commonMistakes: [
      "Confusing direct and indirect taxes — who actually pays differs",
      "Thinking all taxes are the same — types have different purposes",
      "Ignoring tax principles — equity, certainty, convenience, economy",
    ],
    realLifeLink:
      "KRA uses iTax — Kenya's digital tax system — to collect PAYE, VAT and customs duties efficiently.",
  },
  principles: [
    {
      kind: "definition",
      title: "Taxation",
      statement:
        "Compulsory payment to government to finance public services and achieve economic objectives.",
    },
    {
      kind: "principle",
      title: "Equity",
      statement:
        "Taxes should be fair — those with greater ability to pay contribute more.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-econ-tax-1",
      difficulty: "foundation",
      prompt: "Which is a direct tax?",
      answer: {
        type: "mcq",
        options: ["VAT", "Customs duty", "Income tax (PAYE)", "Excise duty"],
        correctIndex: 2,
      },
      finalAnswer: "Income tax (PAYE)",
      steps: [
        s(
          "PAYE is paid directly by the taxpayer; VAT/customs are indirect.",
          "Classify the tax.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-tax-2",
      difficulty: "foundation",
      prompt: "VAT in Kenya is currently:",
      answer: {
        type: "mcq",
        options: ["10%", "12%", "16%", "20%"],
        correctIndex: 2,
      },
      finalAnswer: "16%",
      steps: [
        s(
          "Kenya's VAT rate is 16% — an ad valorem indirect tax.",
          "Recall the rate.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-tax-3",
      difficulty: "standard",
      prompt: "State two purposes of taxation.",
      answer: {
        type: "text",
        accepted: [
          "Raise revenue for public services",
          "Redistribute income",
          "Control consumption (sin taxes)",
          "Protect local industries",
        ],
      },
      finalAnswer:
        "Any two: revenue for public services; income redistribution; consumption control; industry protection.",
      steps: [
        s(
          "Taxes fund health, education, infrastructure — revenue purpose.",
          "Revenue function.",
          "A1",
        ),
        s(
          "Progressive taxes redistribute income; sin taxes control consumption.",
          "Redistributive and regulatory purposes.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-econ-tax-4",
      difficulty: "standard",
      prompt: "Explain the difference between specific and ad valorem taxes.",
      answer: {
        type: "text",
        accepted: [
          "Specific = fixed amount per unit",
          "Ad valorem = percentage of value",
          "Specific: excise on fuel per litre; ad valorem: VAT 16%",
          "Specific doesn't change with price; ad valorem does",
        ],
      },
      finalAnswer:
        "Specific taxes are fixed per unit (excise); ad valorem are percentage of value (VAT).",
      steps: [
        s(
          "Specific tax = fixed amount regardless of price — e.g., fuel excise per litre.",
          "Specific tax definition.",
          "A1",
        ),
        s(
          "Ad valorem = percentage of value — e.g., VAT at 16% of price.",
          "Ad valorem definition.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseEconF3: GradeSeed = {
  subject: "kcse-economics",
  grade: 3,
  strands: [
    {
      slug: "market-structures",
      title: "Market Structures",
      subStrands: [
        {
          slug: "market-structures",
          title: "Market structures",
          description:
            "Perfect competition, monopoly, oligopoly and monopolistic competition.",
          concepts: [marketStructures],
        },
      ],
    },
    {
      slug: "money-and-banking",
      title: "Money and Banking",
      subStrands: [
        {
          slug: "money-and-banking",
          title: "Money and banking",
          description:
            "Functions and types of money; commercial and central banks.",
          concepts: [moneyBanking],
        },
      ],
    },
    {
      slug: "public-finance",
      title: "Public Finance",
      subStrands: [
        {
          slug: "taxation",
          title: "Taxation",
          description: "Types, purposes and principles of taxation in Kenya.",
          concepts: [taxation],
        },
      ],
    },
    ...kcseEcoF3Extra,
  ],
};
