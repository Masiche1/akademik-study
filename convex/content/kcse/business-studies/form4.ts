import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBusF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Business Studies — old 8-4-4 syllabus.
 * Covers: business growth and development, the role of
 * government in business, and international business. */

/* ------------------------------------------------------------------ */
/* Business growth and development                                     */
/* ------------------------------------------------------------------ */

const businessGrowth = makeConcept({
  slug: "business-growth-and-development",
  title: "Business growth and development",
  summary:
    "Describe internal and external growth strategies, economies of scale and business development stages.",
  lesson: {
    objectives: [
      "Distinguish internal and external growth",
      "Explain economies and diseconomies of scale",
      "Describe the stages of business development",
    ],
    explanation: [
      "Businesses grow through internal growth — expanding existing operations (more sales, more branches, new products) — or external growth — merging with or acquiring other businesses. Internal growth is slower but safer; external growth is faster but riskier and more expensive.",
      "Economies of scale occur when average costs fall as output increases — bulk buying discounts, specialised labour, efficient machinery use. Diseconomies occur when the business becomes too large — communication breakdown, bureaucracy, coordination problems. The optimal size balances both.",
      "Business development stages: start-up (small, owner-managed), growth (increased sales, more staff), maturity (stable, possibly diversified) and decline or renewal (market changes require adaptation). Successful businesses manage each stage — surviving start-up, scaling in growth, diversifying in maturity.",
    ],
    keyFacts: [
      {
        title: "Internal growth",
        statement: "Expanding existing operations — safer but slower.",
      },
      {
        title: "External growth",
        statement:
          "Mergers and acquisitions — faster but riskier and costlier.",
      },
      {
        title: "Economies of scale",
        statement: "Average costs fall as output increases.",
      },
    ],
    workedExample: {
      problem:
        "A successful small bakery wants to expand. Compare internal and external growth options.",
      steps: [
        "Internal: open more branches, hire more staff, add product lines.",
        "External: acquire a competing bakery or merge with a chain.",
        "Internal is safer; external is faster but costlier.",
      ],
      answer:
        "Internal growth (branches, products) is safer; external (acquisition) is faster but riskier.",
    },
    commonMistakes: [
      "Thinking growth is always good — uncontrolled growth causes diseconomies",
      "Confusing turnover with profit — growth in sales doesn't guarantee profit",
      "Believing mergers always succeed — culture clashes often cause failure",
    ],
    realLifeLink:
      "Safaricom grew from a mobile operator to a financial services giant (M-Pesa) — diversification as growth strategy.",
  },
  principles: [
    {
      kind: "definition",
      title: "Economies of scale",
      statement: "Decreasing average costs as output increases.",
    },
    {
      kind: "definition",
      title: "Diseconomies of scale",
      statement: "Increasing average costs when a business becomes too large.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bus-growth-1",
      difficulty: "foundation",
      prompt: "Acquiring another business is a form of:",
      answer: {
        type: "mcq",
        options: [
          "Internal growth",
          "External growth",
          "Organic growth",
          "Natural growth",
        ],
        correctIndex: 1,
      },
      finalAnswer: "External growth",
      steps: [
        s(
          "Acquisitions and mergers are external growth; expanding existing operations is internal.",
          "Match strategy to growth type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-growth-2",
      difficulty: "foundation",
      prompt: "Economies of scale occur when:",
      answer: {
        type: "mcq",
        options: [
          "Costs increase with output",
          "Average costs fall as output increases",
          "Businesses merge",
          "Workers are hired",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Average costs fall as output increases",
      steps: [
        s(
          "Economies of scale mean larger output lowers average costs — bulk buying, specialisation.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-growth-3",
      difficulty: "standard",
      prompt: "State two advantages of internal growth over external growth.",
      answer: {
        type: "text",
        accepted: [
          "Safer — no takeover risks",
          "Maintains control and culture",
          "Lower cost than acquisitions",
          "Builds on existing success gradually",
        ],
      },
      finalAnswer:
        "Any two: safer; maintains control; lower cost; gradual building on success.",
      steps: [
        s(
          "Internal growth avoids takeover risks and cultural clashes.",
          "Risk advantage.",
          "A1",
        ),
        s(
          "It maintains control and builds gradually on existing operations.",
          "Control and cost advantages.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-growth-4",
      difficulty: "standard",
      prompt:
        "Explain why diseconomies of scale occur in very large businesses.",
      answer: {
        type: "text",
        accepted: [
          "Communication breakdown in large organisations",
          "Bureaucracy slows decision-making",
          "Coordination problems across departments",
          "Worker motivation declines",
        ],
      },
      finalAnswer:
        "Very large businesses suffer communication breakdown, bureaucracy and coordination problems — raising average costs.",
      steps: [
        s(
          "Large size makes communication difficult — messages get distorted.",
          "Communication problem.",
          "A1",
        ),
        s(
          "Bureaucracy and coordination issues slow decisions and raise costs.",
          "Organisational problems.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Government and business                                             */
/* ------------------------------------------------------------------ */

const governmentBusiness = makeConcept({
  slug: "government-and-business",
  title: "Government and business",
  summary:
    "Describe the role of government in business — legislation, taxation, incentives and state enterprises.",
  lesson: {
    objectives: [
      "Describe government's role in regulating business",
      "Explain how taxation and incentives affect business",
      "Describe state enterprises and privatisation",
    ],
    explanation: [
      "Government regulates business through legislation — laws governing companies, employment, consumer protection, competition and the environment. Regulation protects consumers, ensures fair competition and maintains standards — but can also impose costs on businesses.",
      "Government uses taxation — income tax, VAT, customs duty — to raise revenue and influence behaviour (e.g., excise duties on tobacco). Tax incentives — reduced rates, holidays, subsidies — encourage investment in priority sectors. Government also provides infrastructure (roads, power, water) that businesses need.",
      "State enterprises are businesses owned by government — e.g., Kenya Power, KPC, Kenya Airways (partially). Privatisation — selling state enterprises to private investors — aims to improve efficiency. Liberalisation — removing government controls — opened sectors like telecommunications (enabling Safaricom's growth).",
    ],
    keyFacts: [
      {
        title: "Regulation",
        statement: "Government laws that govern how businesses operate.",
      },
      {
        title: "Tax incentives",
        statement:
          "Reduced taxes or holidays to encourage investment in priority areas.",
      },
      {
        title: "Privatisation",
        statement: "Selling state-owned enterprises to private investors.",
      },
    ],
    workedExample: {
      problem:
        "How did liberalisation of Kenya's telecommunications sector benefit business?",
      steps: [
        "Government removed the monopoly on telecom services.",
        "Private companies like Safaricom entered the market.",
        "Competition improved services and lowered prices.",
      ],
      answer:
        "Liberalisation allowed private telecom companies to compete — improving services and creating jobs.",
    },
    commonMistakes: [
      "Thinking government only taxes — it also regulates, incentivises and provides infrastructure",
      "Confusing privatisation with nationalisation — privatisation sells state assets to private owners",
      "Believing regulation only hurts business — it also protects businesses from unfair competition",
    ],
    realLifeLink:
      "Kenya's liberalisation of telecommunications in the 1990s created Safaricom — now one of Africa's most valuable companies.",
  },
  principles: [
    {
      kind: "definition",
      title: "Privatisation",
      statement: "The sale of state-owned enterprises to private investors.",
    },
    {
      kind: "definition",
      title: "Liberalisation",
      statement:
        "The removal of government controls to allow private sector participation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bus-gov-1",
      difficulty: "foundation",
      prompt: "Privatisation means:",
      answer: {
        type: "mcq",
        options: [
          "Government takes over businesses",
          "Selling state-owned enterprises to private investors",
          "Banning private business",
          "Increasing taxes",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Selling state-owned enterprises to private investors",
      steps: [
        s(
          "Privatisation transfers state assets to private ownership.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-gov-2",
      difficulty: "foundation",
      prompt: "Liberalisation in business refers to:",
      answer: {
        type: "mcq",
        options: [
          "More government control",
          "Removing government controls to allow private participation",
          "Nationalising industries",
          "Increasing regulation",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Removing government controls to allow private participation",
      steps: [
        s(
          "Liberalisation removes controls — opening sectors to private competition.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-gov-3",
      difficulty: "standard",
      prompt: "State two ways government regulates business.",
      answer: {
        type: "text",
        accepted: [
          "Legislation (companies, employment, consumer laws)",
          "Taxation and tax incentives",
          "Licensing and permits",
          "Competition regulation",
        ],
      },
      finalAnswer:
        "Any two: legislation; taxation/incentives; licensing; competition regulation.",
      steps: [
        s(
          "Government passes laws regulating companies, employment and consumers.",
          "Legal regulation.",
          "A1",
        ),
        s(
          "Taxation and incentives influence business behaviour; licensing controls entry.",
          "Economic regulation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-gov-4",
      difficulty: "standard",
      prompt: "Explain two benefits of privatisation.",
      answer: {
        type: "text",
        accepted: [
          "Improves efficiency through private management",
          "Reduces government debt and spending",
          "Introduces competition",
          "Raises revenue for government",
        ],
      },
      finalAnswer:
        "Any two: improves efficiency; reduces government burden; introduces competition; raises revenue.",
      steps: [
        s(
          "Private management is often more efficient than state management.",
          "Efficiency benefit.",
          "A1",
        ),
        s(
          "Privatisation reduces government debt and can raise revenue.",
          "Financial benefits.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* International business                                              */
/* ------------------------------------------------------------------ */

const internationalBusiness = makeConcept({
  slug: "international-business",
  title: "International business",
  summary:
    "Describe international trade, multinational companies, exchange rates and Kenya's role in global business.",
  lesson: {
    objectives: [
      "Explain international trade and its benefits",
      "Describe multinational companies and their operations",
      "Explain exchange rates and their effect on business",
    ],
    explanation: [
      "International trade is buying and selling goods and services across borders. Benefits include access to larger markets, economies of scale, access to resources not available domestically, and competitive pressures that improve efficiency. Kenya trades mainly with the EU, US, China, India and EAC partners.",
      "Multinational companies (MNCs) operate in multiple countries — e.g., Unilever, Nestlé, Toyota. They bring investment, jobs and technology but can also dominate local markets. Kenya hosts MNCs in manufacturing, services and agriculture (e.g., flower exporters supplying European supermarkets).",
      "Exchange rates determine the value of one currency in terms of another. A weak Kenyan shilling makes exports cheaper (more competitive) but imports more expensive. A strong shilling does the opposite. Exchange rate fluctuations affect business costs and profits — importers suffer when the shilling weakens; exporters benefit.",
    ],
    keyFacts: [
      {
        title: "International trade",
        statement:
          "Buying and selling goods and services across national borders.",
      },
      {
        title: "Multinational",
        statement:
          "A company operating in multiple countries — e.g., Unilever, Nestlé.",
      },
      {
        title: "Exchange rate",
        statement:
          "The value of one currency in terms of another — affects import/export costs.",
      },
    ],
    workedExample: {
      problem:
        "The Kenyan shilling weakens from KSh 100 to KSh 120 per US dollar. How does this affect a Kenyan tea exporter?",
      steps: [
        "A weaker shilling means dollar earnings buy more shillings.",
        "Tea priced in dollars becomes more valuable in shillings.",
        "The exporter earns more shillings for the same dollar revenue.",
      ],
      answer:
        "The weak shilling benefits the exporter — dollar revenues convert to more shillings.",
    },
    commonMistakes: [
      "Thinking international trade only benefits rich countries — Kenya benefits from exports",
      "Confusing exchange rate with interest rate — they are different",
      "Believing MNCs only exploit — they also bring investment and jobs",
    ],
    realLifeLink:
      "Kenya's flower industry is a global business — roses flown to Europe within 24 hours of cutting.",
  },
  principles: [
    {
      kind: "definition",
      title: "International trade",
      statement: "The exchange of goods and services between countries.",
    },
    {
      kind: "definition",
      title: "Exchange rate",
      statement: "The price of one currency in terms of another.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-bus-intl-1",
      difficulty: "foundation",
      prompt: "International trade refers to:",
      answer: {
        type: "mcq",
        options: [
          "Domestic trade only",
          "Buying and selling goods across national borders",
          "Barter only",
          "Local markets",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Buying and selling goods across national borders",
      steps: [
        s(
          "International trade crosses borders — imports and exports between countries.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-intl-2",
      difficulty: "foundation",
      prompt: "A multinational company is one that:",
      answer: {
        type: "mcq",
        options: [
          "Operates in one country",
          "Operates in multiple countries",
          "Is owned by one person",
          "Only trades locally",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Operates in multiple countries",
      steps: [
        s(
          "MNCs like Unilever and Nestlé operate across many countries.",
          "Match the term to its definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-intl-3",
      difficulty: "standard",
      prompt: "State two benefits of international trade to Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Access to larger markets for exports",
          "Access to goods not produced domestically",
          "Economies of scale",
          "Foreign exchange earnings",
        ],
      },
      finalAnswer:
        "Any two: larger markets; access to imports; economies of scale; foreign exchange.",
      steps: [
        s(
          "Kenya exports tea, flowers and vegetables to global markets.",
          "Export market access.",
          "A1",
        ),
        s(
          "Kenya imports machinery, vehicles and goods it cannot produce — gaining access to resources.",
          "Import benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-bus-intl-4",
      difficulty: "standard",
      prompt:
        "Explain how a weak Kenyan shilling affects importers and exporters.",
      answer: {
        type: "text",
        accepted: [
          "Imports become more expensive for importers",
          "Exports become cheaper and more competitive",
          "Exporters earn more shillings for foreign currency",
          "Importers pay more shillings for foreign goods",
        ],
      },
      finalAnswer:
        "Weak shilling: imports cost more (bad for importers), exports earn more (good for exporters).",
      steps: [
        s(
          "A weaker shilling means foreign currency buys more shillings — imports cost more.",
          "Effect on importers.",
          "A1",
        ),
        s(
          "Foreign buyers get more shillings per dollar — Kenyan exports become cheaper and competitive.",
          "Effect on exporters.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseBusinessF4: GradeSeed = {
  subject: "kcse-business-studies",
  grade: 4,
  strands: [
    {
      slug: "business-growth",
      title: "Business Growth",
      subStrands: [
        {
          slug: "business-growth-and-development",
          title: "Business growth and development",
          description:
            "Internal/external growth, economies of scale and development stages.",
          concepts: [businessGrowth],
        },
      ],
    },
    {
      slug: "government-and-business",
      title: "Government and Business",
      subStrands: [
        {
          slug: "government-and-business",
          title: "Government and business",
          description:
            "Regulation, taxation, incentives, privatisation and liberalisation.",
          concepts: [governmentBusiness],
        },
      ],
    },
    {
      slug: "international-business",
      title: "International Business",
      subStrands: [
        {
          slug: "international-business",
          title: "International business",
          description:
            "International trade, multinationals and exchange rates.",
          concepts: [internationalBusiness],
        },
      ],
    },
    ...kcseBusF4Extra,
  ],
};
