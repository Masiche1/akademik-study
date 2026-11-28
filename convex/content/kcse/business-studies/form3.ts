import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBusF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Business Studies — old 8-4-4 syllabus.
 * Covers: business law, insurance, transport and
 * communication in business. */

/* ------------------------------------------------------------------ */
/* Business law                                                        */
/* ------------------------------------------------------------------ */

const businessLaw = makeConcept({
  slug: "business-law",
  title: "Business law",
  summary:
    "Describe the law of contract, agency and business legislation relevant to commerce.",
  lesson: {
    objectives: [
      "Define contract and its essential elements",
      "Explain agency and the duties of agents",
      "Describe business legislation and its purpose",
    ],
    explanation: [
      "A contract is a legally binding agreement between two or more parties. Essential elements: offer and acceptance (agreement), consideration (something of value exchanged), intention to create legal relations, and capacity (parties must be legally able to contract). A contract may be written, oral or implied — written contracts provide better evidence.",
      "Agency is where one person (the agent) acts on behalf of another (the principal). Agents have duties: obey instructions, act with care and skill, not delegate without permission, account for money received, and not put themselves in conflict of interest. The principal is bound by the agent's actions within the authority given.",
      "Business legislation regulates commerce to protect parties: the Sale of Goods Act (implied conditions — goods must be of merchantable quality), the Companies Act (registration and regulation of companies), the Employment Act (worker rights), the Competition Act (preventing monopolies) and consumer protection laws. Legislation creates a fair business environment.",
    ],
    keyFacts: [
      {
        title: "Contract elements",
        statement:
          "Offer, acceptance, consideration, intention and capacity — all required.",
      },
      {
        title: "Agent's duties",
        statement:
          "Obey instructions, act with care, not delegate, account for money.",
      },
      {
        title: "Sale of Goods Act",
        statement:
          "Implied conditions that goods must be of merchantable quality.",
      },
    ],
    workedExample: {
      problem:
        "A shop owner sends an employee to buy stock but the employee buys personal items with shop money. What legal principle is breached?",
      steps: [
        "The employee is an agent acting for the principal (shop owner).",
        "Buying personal items exceeds the agent's authority.",
        "The agent breached the duty to obey instructions.",
      ],
      answer:
        "The agent breached the duty to act within authority and obey the principal's instructions.",
    },
    commonMistakes: [
      "Thinking all contracts must be written — oral contracts can be valid",
      "Confusing an agent with an employee — an agent acts for another, an employee works under contract",
      "Believing legislation only protects consumers — it also protects businesses",
    ],
    realLifeLink:
      "Kenyan businesses register under the Companies Act — without registration a company has no legal personality.",
  },
  principles: [
    {
      kind: "definition",
      title: "Contract",
      statement:
        "A legally binding agreement with offer, acceptance, consideration and capacity.",
    },
    {
      kind: "definition",
      title: "Agency",
      statement:
        "One person (agent) acting on behalf of another (principal) within authority.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bus-law-1",
      difficulty: "foundation",
      prompt: "Which is NOT an essential element of a contract?",
      answer: {
        type: "mcq",
        options: [
          "Offer and acceptance",
          "Consideration",
          "Written form",
          "Intention to create legal relations",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Written form",
      steps: [
        s(
          "Contracts can be oral, written or implied — written form is not essential.",
          "Identify the non-essential element.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-law-2",
      difficulty: "foundation",
      prompt: "An agent's primary duty is to:",
      answer: {
        type: "mcq",
        options: [
          "Maximise own profit",
          "Act on behalf of the principal within authority",
          "Keep all profits",
          "Ignore instructions",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Act on behalf of the principal within authority",
      steps: [
        s(
          "An agent must act for the principal within the authority given — obeying instructions.",
          "Match duty to role.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-law-3",
      difficulty: "standard",
      prompt: "State two essential elements of a valid contract.",
      answer: {
        type: "text",
        accepted: [
          "Offer and acceptance",
          "Consideration (something of value)",
          "Intention to create legal relations",
          "Capacity of parties",
        ],
      },
      finalAnswer:
        "Any two: offer/acceptance; consideration; intention; capacity.",
      steps: [
        s(
          "A contract requires agreement (offer and acceptance) and consideration — value exchanged.",
          "Core elements of contract.",
          "A1",
        ),
        s(
          "Parties must intend legal relations and have capacity to contract.",
          "Additional requirements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-law-4",
      difficulty: "standard",
      prompt: "Explain why business legislation is necessary.",
      answer: {
        type: "text",
        accepted: [
          "Protects consumers from defective goods",
          "Ensures fair competition",
          "Regulates companies and employment",
          "Creates a predictable business environment",
        ],
      },
      finalAnswer:
        "Legislation protects consumers, ensures fair competition, regulates business and creates a predictable environment.",
      steps: [
        s(
          "Laws like the Sale of Goods Act protect consumers from defective products.",
          "Consumer protection.",
          "A1",
        ),
        s(
          "The Competition Act prevents monopolies; the Companies Act regulates companies.",
          "Market and corporate regulation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Insurance                                                           */
/* ------------------------------------------------------------------ */

const insurance = makeConcept({
  slug: "insurance",
  title: "Insurance",
  summary:
    "Describe the principles, types and benefits of insurance in business.",
  lesson: {
    objectives: [
      "Explain the principle and purpose of insurance",
      "Identify the main types of insurance",
      "Describe the benefits of insurance to business",
    ],
    explanation: [
      "Insurance is a contract where an insurer agrees to compensate the insured against loss in exchange for a premium. The principle of indemnity means the insured cannot profit from a claim — compensation restores them to their pre-loss position. Other principles include utmost good faith (disclose all material facts), insurable interest (must have a financial stake), and subrogation (insurer can recover from third parties).",
      "Main types: life insurance (covers death — pays a lump sum to beneficiaries), general insurance (covers property — fire, theft, motor, marine, crop), and health insurance (medical costs). Businesses insure buildings, stock, vehicles, employees and crops.",
      "Insurance benefits include: protection against financial loss (a fire doesn't bankrupt the business), peace of mind, meeting legal requirements (motor insurance is compulsory), and enabling bank loans (banks require insurance). It spreads risk across many policyholders.",
    ],
    keyFacts: [
      {
        title: "Principle of indemnity",
        statement:
          "The insured cannot profit from a claim — compensation restores pre-loss position.",
      },
      {
        title: "Premium",
        statement: "The payment made to the insurer for coverage.",
      },
      {
        title: "Types",
        statement: "Life, general (property) and health insurance.",
      },
    ],
    workedExample: {
      problem:
        "A shop owner pays KSh 5 000 monthly for fire insurance. Her stock worth KSh 200 000 burns down. What happens?",
      steps: [
        "Insurance covers the loss up to the policy limit.",
        "She claims the loss — insurer compensates her.",
        "Without insurance she would lose everything.",
      ],
      answer:
        "The insurer compensates her for the stock loss (up to policy terms) — insurance prevented financial ruin.",
    },
    commonMistakes: [
      "Thinking insurance is a gamble — it is risk spreading, not gambling",
      "Believing claims always pay — they depend on policy terms and disclosure",
      "Confusing life and general insurance — life covers death, general covers property",
    ],
    realLifeLink:
      "NHIF (now SHA) provides health insurance for Kenyans — mandatory for formal sector workers.",
  },
  principles: [
    {
      kind: "definition",
      title: "Insurance",
      statement:
        "A contract where an insurer compensates the insured against loss for a premium.",
    },
    {
      kind: "principle",
      title: "Indemnity",
      statement:
        "Compensation restores the insured to their pre-loss position — no profit from claims.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bus-ins-1",
      difficulty: "foundation",
      prompt: "The principle of indemnity means:",
      answer: {
        type: "mcq",
        options: [
          "Insurance is a gamble",
          "The insured cannot profit from a claim",
          "Premiums are always refunded",
          "All losses are covered equally",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The insured cannot profit from a claim",
      steps: [
        s(
          "Indemnity means compensation restores the pre-loss position — no profit from insurance.",
          "Match principle to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-ins-2",
      difficulty: "foundation",
      prompt: "Which type of insurance covers death?",
      answer: {
        type: "mcq",
        options: [
          "General insurance",
          "Life insurance",
          "Health insurance",
          "Motor insurance",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Life insurance",
      steps: [
        s(
          "Life insurance pays a lump sum to beneficiaries on the policyholder's death.",
          "Match type to coverage.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-ins-3",
      difficulty: "standard",
      prompt: "State two benefits of insurance to a business.",
      answer: {
        type: "text",
        accepted: [
          "Protection against financial loss",
          "Peace of mind",
          "Meets legal requirements",
          "Enables bank loans",
        ],
      },
      finalAnswer:
        "Any two: loss protection; peace of mind; legal compliance; loan facilitation.",
      steps: [
        s(
          "Insurance protects against losses that could bankrupt the business — fire, theft, accident.",
          "Risk protection.",
          "A1",
        ),
        s(
          "It provides peace of mind and meets legal requirements like motor insurance.",
          "Security and compliance.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-ins-4",
      difficulty: "standard",
      prompt: "Explain why utmost good faith is important in insurance.",
      answer: {
        type: "text",
        accepted: [
          "Policyholder must disclose all material facts",
          "Hidden information voids the policy",
          "Ensures fair premiums based on true risk",
          "Prevents fraud",
        ],
      },
      finalAnswer:
        "Utmost good faith requires full disclosure — hiding material facts voids the policy and prevents fraud.",
      steps: [
        s(
          "The policyholder must disclose all material facts truthfully.",
          "Disclosure requirement.",
          "A1",
        ),
        s(
          "Non-disclosure voids the contract — claims can be refused.",
          "Consequence of breach.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Transport and communication in business                             */
/* ------------------------------------------------------------------ */

const businessTransport = makeConcept({
  slug: "transport-and-communication-in-business",
  title: "Transport and communication in business",
  summary:
    "Describe the role of transport and communication in business operations.",
  lesson: {
    objectives: [
      "Explain the role of transport in business",
      "Describe communication systems used by businesses",
      "Explain how transport and communication affect business efficiency",
    ],
    explanation: [
      "Transport moves goods, raw materials and people — essential for procurement (bringing inputs), distribution (sending products to customers) and employee mobility. Road transport dominates in Kenya; railways handle bulk goods; air transport serves perishables and passengers; water transport serves Lake Victoria and coastal trade.",
      "Communication systems connect businesses internally and externally: telephone and mobile phones, email and internet, postal services, and face-to-face meetings. Effective communication ensures orders are received, stock is managed, customers are served and decisions are made.",
      "Transport and communication affect efficiency: good transport reduces costs and delivery times; poor transport increases costs and delays. Communication technology — especially mobile phones and internet — has transformed Kenyan business, enabling mobile money, e-commerce and instant communication.",
    ],
    keyFacts: [
      {
        title: "Transport role",
        statement:
          "Moves goods, materials and people — essential for procurement and distribution.",
      },
      {
        title: "Communication",
        statement:
          "Telephone, mobile, email, internet — connects businesses internally and externally.",
      },
      {
        title: "M-Pesa",
        statement:
          "Mobile money — transformed payments and business transactions in Kenya.",
      },
    ],
    workedExample: {
      problem: "How has mobile communication transformed Kenyan business?",
      steps: [
        "M-Pesa enables instant payments without banks.",
        "Mobile phones connect businesses to suppliers and customers.",
        "E-commerce and mobile banking have grown rapidly.",
      ],
      answer:
        "Mobile communication enabled M-Pesa, e-commerce and instant business transactions — transforming Kenyan commerce.",
    },
    commonMistakes: [
      "Thinking transport only moves goods — it also moves people",
      "Believing communication is only verbal — written and digital communication matter",
      "Confusing transport and communication — one moves things, the other transmits information",
    ],
    realLifeLink:
      "Kenyan businesses use WhatsApp groups for supplier orders and M-Pesa for payments — mobile technology is essential infrastructure.",
  },
  principles: [
    {
      kind: "definition",
      title: "Transport",
      statement:
        "The movement of goods, materials and people for business purposes.",
    },
    {
      kind: "definition",
      title: "Communication",
      statement:
        "The transmission of information within and between businesses.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-bus-trans-1",
      difficulty: "foundation",
      prompt: "The main mode of transport for goods in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Railway", "Road", "Air", "Water"],
        correctIndex: 1,
      },
      finalAnswer: "Road",
      steps: [
        s(
          "Roads carry most goods and people in Kenya — the dominant transport mode.",
          "Match mode to dominance.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-trans-2",
      difficulty: "foundation",
      prompt: "M-Pesa is an example of:",
      answer: {
        type: "mcq",
        options: [
          "Transport",
          "Mobile money/communication",
          "Insurance",
          "Banking only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Mobile money/communication",
      steps: [
        s(
          "M-Pesa is mobile money — a communication-based financial service.",
          "Classify the service.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-trans-3",
      difficulty: "standard",
      prompt: "State two ways transport affects business costs.",
      answer: {
        type: "text",
        accepted: [
          "Poor transport increases delivery costs",
          "Good transport reduces costs and time",
          "Transport affects input prices",
          "Distance to market determines profitability",
        ],
      },
      finalAnswer:
        "Any two: transport costs affect prices; good transport reduces costs; distance affects profitability.",
      steps: [
        s(
          "Transport costs are part of the price of goods — poor transport raises costs.",
          "Cost impact.",
          "A1",
        ),
        s(
          "Good transport reduces costs and delivery times — improving competitiveness.",
          "Efficiency impact.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-bus-trans-4",
      difficulty: "standard",
      prompt:
        "Explain how communication technology has changed business in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Mobile money (M-Pesa) enables instant payments",
          "Mobile phones connect businesses instantly",
          "E-commerce and online sales have grown",
          "Information flows faster — better decisions",
        ],
      },
      finalAnswer:
        "Mobile money, instant communication and e-commerce have transformed Kenyan business operations.",
      steps: [
        s(
          "M-Pesa eliminated the need for banks for many transactions.",
          "Financial transformation.",
          "A1",
        ),
        s(
          "Instant communication and e-commerce connect businesses to markets faster.",
          "Information and commerce transformation.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseBusinessF3: GradeSeed = {
  subject: "kcse-business-studies",
  grade: 3,
  strands: [
    {
      slug: "business-law",
      title: "Business Law",
      subStrands: [
        {
          slug: "business-law",
          title: "Business law",
          description: "Contracts, agency and business legislation.",
          concepts: [businessLaw],
        },
      ],
    },
    {
      slug: "insurance",
      title: "Insurance",
      subStrands: [
        {
          slug: "insurance",
          title: "Insurance",
          description: "Principles, types and benefits of insurance.",
          concepts: [insurance],
        },
      ],
    },
    {
      slug: "operations",
      title: "Operations",
      subStrands: [
        {
          slug: "transport-and-communication-in-business",
          title: "Transport and communication in business",
          description:
            "Role of transport and communication in business efficiency.",
          concepts: [businessTransport],
        },
      ],
    },
    ...kcseBusF3Extra,
  ],
};
