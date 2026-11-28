import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Business Studies — expansion B.
 * Covers: financial statements detail, business ratios, insurance
 * types and sources of finance in depth. */

const financialStatements = makeConcept({
  slug: "financial-statements-detail",
  title: "Financial statements in detail",
  summary:
    "Describe the income statement and balance sheet — their components, purposes and preparation.",
  lesson: {
    objectives: [
      "Explain the income statement structure",
      "Explain the balance sheet structure",
      "Distinguish profit from cash flow",
    ],
    explanation: [
      "The income statement (profit and loss account) shows whether a business made profit over a period. It starts with revenue (sales), deducts cost of goods sold to get gross profit, then deducts operating expenses (rent, wages, utilities, depreciation) to get operating profit, then other income/expenses to get profit before tax, and finally tax to get net profit. Gross profit margin = gross profit ÷ revenue × 100.",
      "The balance sheet shows the financial position at a point in time — what the business owns (assets) and owes (liabilities) plus owner's equity. Assets = liabilities + equity. Assets: current (cash, stock, debtors) and fixed (premises, machinery, vehicles). Liabilities: current (creditors, overdraft, tax) and long-term (loans, mortgages). Equity = capital + retained profit - drawings.",
      "Profit ≠ cash. A business can be profitable but short of cash (credit sales unpaid, stock unsold) or have cash but make losses. Cash flow statements track actual money in/out — essential for survival. Financial statements inform decisions: pricing, expansion, borrowing, investment. Stakeholders (owners, managers, banks, investors, tax authorities) rely on them.",
    ],
    keyFacts: [
      {
        title: "Income statement",
        statement: "Revenue minus costs = profit over a period.",
      },
      {
        title: "Balance sheet",
        statement: "Assets = liabilities + equity at a point in time.",
      },
      {
        title: "Profit vs cash",
        statement: "Profit is earned; cash is actual money available.",
      },
    ],
    workedExample: {
      problem:
        "Revenue KSh 500,000, cost of goods KSh 300,000, expenses KSh 150,000. Net profit?",
      steps: [
        "Gross profit = 500,000 - 300,000 = 200,000.",
        "Net profit = 200,000 - 150,000 = 50,000.",
      ],
      answer: "Net profit = KSh 50,000.",
    },
    commonMistakes: [
      "Confusing income statement and balance sheet — one is flow, one is stock",
      "Thinking profit means cash in hand — not necessarily",
    ],
    realLifeLink:
      "Banks require audited financial statements before lending — statements unlock credit.",
  },
  principles: [
    {
      kind: "formula",
      title: "Accounting equation",
      statement: "Assets = Liabilities + Owner's Equity.",
    },
    {
      kind: "definition",
      title: "Income statement",
      statement: "Statement showing revenue, costs and profit over a period.",
    },
  ],
  questions: [
    q1(
      "kcbus-f2-x1-01",
      "foundation",
      "The income statement shows:",
      mcq(
        [
          "Assets and liabilities",
          "Revenue, costs and profit over a period",
          "Cash in hand only",
          "Owner's equity only",
        ],
        1,
      ),
      "Revenue, costs and profit over a period",
      ["Income statement = trading performance.", "Match statement."],
    ),
    q1(
      "kcbus-f2-x1-02",
      "foundation",
      "The accounting equation is:",
      mcq(
        [
          "Profit = Revenue - Costs",
          "Assets = Liabilities + Equity",
          "Sales = Demand",
          "Cash = Income",
        ],
        1,
      ),
      "Assets = Liabilities + Equity",
      ["Balance sheet must balance.", "Match equation."],
    ),
    q1(
      "kcbus-f2-x1-03",
      "standard",
      "Revenue KSh 800,000; cost of goods KSh 500,000; expenses KSh 200,000. Net profit?",
      text(["KSh 100,000", "100000", "100,000"]),
      "KSh 100,000",
      ["GP = 300,000; NP = 300,000 - 200,000 = 100,000.", "Calculate."],
    ),
    q1(
      "kcbus-f2-x1-04",
      "standard",
      "Current assets include:",
      mcq(
        [
          "Buildings",
          "Cash, stock and debtors",
          "Long-term loans",
          "Share capital",
        ],
        1,
      ),
      "Cash, stock and debtors",
      ["Current assets convert to cash within a year.", "Match item."],
    ),
    q1(
      "kcbus-f2-x1-05",
      "standard",
      "A business can be profitable but lack cash because:",
      mcq(
        [
          "It is always a fraud",
          "Sales are on credit — money not yet received",
          "Profits are spent immediately",
          "It has too many assets",
        ],
        1,
      ),
      "Sales are on credit — money not yet received",
      ["Profit ≠ cash — credit sales delay cash receipt.", "Match reason."],
    ),
  ],
});

const ratios = makeConcept({
  slug: "business-ratios",
  title: "Business ratios",
  summary:
    "Calculate and interpret key business ratios — gross profit margin, net profit margin, current ratio, acid test.",
  lesson: {
    objectives: [
      "Calculate profitability ratios",
      "Calculate liquidity ratios",
      "Interpret what ratios reveal",
    ],
    explanation: [
      "Profitability ratios measure earnings. Gross profit margin = (gross profit ÷ revenue) × 100 — shows mark-up over cost of goods; higher = better pricing power. Net profit margin = (net profit ÷ revenue) × 100 — shows overall efficiency; a 10% margin means KSh 10 profit per KSh 100 sales. Return on capital employed (ROCE) = profit ÷ capital × 100 — measures how well invested money earns returns.",
      "Liquidity ratios measure ability to pay short-term debts. Current ratio = current assets ÷ current liabilities — ideally above 1.5-2; below 1 signals cash-flow risk. Acid test (quick) ratio = (current assets - stock) ÷ current liabilities — stricter, above 1 ideally. These show whether the business can meet obligations as they fall due.",
      "Solvency/leverage ratios measure long-term stability: debt ratio = total liabilities ÷ total assets — lower is safer. Gearing = debt ÷ equity — high gearing = risky but amplifies returns. Efficiency ratios: stock turnover = cost of sales ÷ average stock — how fast stock sells; debtors turnover = credit sales ÷ average debtors — how fast customers pay. Ratios must be compared over time and with industry averages — interpretation requires context.",
    ],
    keyFacts: [
      { title: "Gross margin", statement: "(Gross profit ÷ revenue) × 100." },
      {
        title: "Current ratio",
        statement: "Current assets ÷ current liabilities — liquidity.",
      },
      { title: "ROCE", statement: "Profit ÷ capital employed × 100." },
    ],
    workedExample: {
      problem:
        "Revenue 100,000; gross profit 30,000; net profit 10,000. Margins?",
      steps: [
        "Gross margin = 30,000/100,000 × 100 = 30%.",
        "Net margin = 10,000/100,000 × 100 = 10%.",
      ],
      answer: "Gross profit margin = 30%; net profit margin = 10%.",
    },
    commonMistakes: [
      "Confusing margin with markup — margin is % of selling price",
      "Comparing ratios without context — industry and time matter",
    ],
    realLifeLink:
      "Investors analyse ratios before buying shares — ratios reveal business health.",
  },
  principles: [
    {
      kind: "formula",
      title: "Profit margin",
      statement: "(Profit ÷ revenue) × 100.",
    },
    {
      kind: "formula",
      title: "Current ratio",
      statement: "Current assets ÷ current liabilities.",
    },
  ],
  questions: [
    q1(
      "kcbus-f2-x1-06",
      "foundation",
      "Gross profit margin formula is:",
      mcq(
        [
          "Revenue ÷ gross profit",
          "(Gross profit ÷ revenue) × 100",
          "Net profit ÷ assets",
          "Costs ÷ revenue",
        ],
        1,
      ),
      "(Gross profit ÷ revenue) × 100",
      ["Margin = profit as % of sales.", "Match formula."],
    ),
    q1(
      "kcbus-f2-x1-07",
      "foundation",
      "The current ratio measures:",
      mcq(
        [
          "Profitability",
          "Short-term liquidity",
          "Long-term solvency",
          "Efficiency",
        ],
        1,
      ),
      "Short-term liquidity",
      ["Current ratio shows ability to pay short-term debts.", "Match ratio."],
    ),
    q1(
      "kcbus-f2-x1-08",
      "standard",
      "Revenue 200,000; gross profit 50,000. Gross margin?",
      text(["25%", "25 percent", "0.25"]),
      "25%",
      ["50,000 ÷ 200,000 × 100 = 25%.", "Calculate."],
    ),
    q1(
      "kcbus-f2-x1-09",
      "standard",
      "Current assets 150,000; current liabilities 100,000. Current ratio?",
      text(["1.5", "1.5:1", "150%"]),
      "1.5",
      ["150,000 ÷ 100,000 = 1.5.", "Calculate."],
    ),
    q1(
      "kcbus-f2-x1-10",
      "standard",
      "A current ratio below 1 means:",
      mcq(
        [
          "Business is very profitable",
          "Current liabilities exceed current assets — liquidity risk",
          "Business is overcapitalised",
          "Stock is too high",
        ],
        1,
      ),
      "Current liabilities exceed current assets — liquidity risk",
      ["Ratio <1 = may not pay short-term debts.", "Interpret."],
    ),
  ],
});

const insuranceTypes = makeConcept({
  slug: "types-of-insurance",
  title: "Types of insurance",
  summary:
    "Describe life, general, national hospital and other insurance types available in Kenya.",
  lesson: {
    objectives: [
      "Differentiate life and general insurance",
      "Describe national schemes — NHIF/SHA",
      "Explain insurance principles",
    ],
    explanation: [
      "Insurance is a contract where the insurer promises compensation for specified loss in exchange for premiums. Life assurance covers human life — pays on death or maturity; types: term assurance (cover for fixed period), whole life (lifelong cover), endowment (savings + protection), education policies, retirement annuities. Life assurance is long-term, regulated by IRA (Insurance Regulatory Authority).",
      "General insurance covers non-life risks: motor (vehicle accidents — compulsory third-party in Kenya), fire and theft (property), marine (goods in transit by sea/air), agricultural (crop/livestock — e.g. Kenya Livestock Insurance Program), personal accident, liability, and health. Premiums vary by risk — young drivers pay more for motor; secure homes pay less for fire.",
      "Social insurance: National Hospital Insurance Fund (NHIF) — now Social Health Authority (SHA) under the Social Health Insurance Act 2023 — provides health cover for members; contributions by employees and employers. Other schemes: NSSF (National Social Security Fund — retirement savings), motor third-party insurance (mandatory). Insurance principles: utmost good faith (disclose all facts), insurable interest (must lose financially if event occurs), indemnity (restore to pre-loss position — no profit from claim), subrogation (insurer takes rights against third party), contribution (share loss among insurers), proximate cause (nearest cause determines cover).",
    ],
    keyFacts: [
      {
        title: "Life assurance",
        statement: "Covers human life — death or maturity benefit.",
      },
      {
        title: "General insurance",
        statement: "Non-life risks — motor, fire, marine, agricultural.",
      },
      { title: "SHA/NHIF", statement: "National health insurance scheme." },
    ],
    workedExample: {
      problem: "Why is motor third-party insurance compulsory in Kenya?",
      steps: [
        "Accidents injure third parties.",
        "Insurance compensates victims regardless of fault disputes.",
      ],
      answer:
        "Compulsory third-party cover ensures accident victims get compensation — protecting public from uninsured drivers.",
    },
    commonMistakes: [
      "Confusing life and general insurance — life covers humans, general covers property/risk",
      "Thinking insurance profits from claims — indemnity restores, no profit",
    ],
    realLifeLink:
      "SHA replaced NHIF in 2024 — every Kenyan now needs health insurance for hospital care.",
  },
  principles: [
    {
      kind: "definition",
      title: "Insurance",
      statement: "Contract transferring risk for premium payment.",
    },
    {
      kind: "principle",
      title: "Indemnity",
      statement:
        "Insurance restores pre-loss position — no profit from claims.",
    },
    {
      kind: "principle",
      title: "Utmost good faith",
      statement: "Both parties must disclose all material facts.",
    },
  ],
  questions: [
    q1(
      "kcbus-f2-x1-11",
      "foundation",
      "Life assurance covers:",
      mcq(["Cars", "Human life — death or maturity", "Buildings", "Crops"], 1),
      "Human life — death or maturity",
      ["Life assurance protects lives/savings.", "Match type."],
    ),
    q1(
      "kcbus-f2-x1-12",
      "foundation",
      "Motor third-party insurance is:",
      mcq(
        [
          "Optional",
          "Compulsory in Kenya",
          "For buildings only",
          "A life policy",
        ],
        1,
      ),
      "Compulsory in Kenya",
      ["Every vehicle must have third-party cover.", "Match rule."],
    ),
    q1(
      "kcbus-f2-x1-13",
      "standard",
      "State two types of general insurance.",
      text([
        "Motor insurance",
        "Fire and theft",
        "Marine insurance",
        "Agricultural insurance",
        "Personal accident",
        "Liability insurance",
      ]),
      "Any two.",
      ["General insurance covers non-life risks.", "List types."],
    ),
    q1(
      "kcbus-f2-x1-14",
      "standard",
      "The principle of indemnity means:",
      mcq(
        [
          "Insurance profits from claims",
          "Insurance restores pre-loss position",
          "Claims are unlimited",
          "Premiums are refunded",
        ],
        1,
      ),
      "Insurance restores pre-loss position",
      ["Indemnity = no gain from insurance.", "Match principle."],
    ),
    q1(
      "kcbus-f2-x1-15",
      "standard",
      "SHA is:",
      mcq(
        [
          "A bank",
          "Social Health Authority — national health insurance",
          "A school",
          "A microfinance",
        ],
        1,
      ),
      "Social Health Authority — national health insurance",
      ["SHA provides national health cover.", "Match body."],
    ),
  ],
});

const sourcesFinance = makeConcept({
  slug: "sources-of-finance-detail",
  title: "Sources of finance in detail",
  summary:
    "Describe internal and external sources of business finance — retained profit, loans, shares, trade credit, venture capital.",
  lesson: {
    objectives: [
      "Differentiate internal and external finance",
      "Describe loan and share finance",
      "Explain factors influencing source choice",
    ],
    explanation: [
      "Internal sources (owner's own funds): capital/owner's investment, retained profit (reinvesting earnings), depreciation funds (setting aside for asset replacement). Advantages: no interest, no dilution of ownership, quick for small amounts. Disadvantages: limited amount, ties up personal wealth, opportunity cost of not using money elsewhere.",
      "External sources: debt finance — bank loans, overdrafts, mortgages, hire purchase, trade credit (buy now pay later from suppliers — '40 days credit'), debentures (company loans), SACCOs/microfinance (small loans for SMEs); equity finance — shares (selling ownership — public limited companies), venture capital (for high-growth startups), retained earnings. Debt must be repaid with interest; equity shares ownership but no repayment obligation.",
      "Choosing a source depends on: amount needed (small = retained profit/trade credit; large = shares/loans), duration (short-term = overdraft/trade credit; long-term = mortgage/shares), cost (interest vs dividend expectations), control (loans keep control; shares dilute it), security available (banks need collateral), and business stage (startups = personal savings/venture capital; established = loans/shares). Matching finance to purpose — don't fund permanent assets with short-term loans.",
    ],
    keyFacts: [
      {
        title: "Internal",
        statement: "Owner's funds — capital, retained profit.",
      },
      { title: "Debt", statement: "Loans — repayable with interest." },
      {
        title: "Equity",
        statement: "Shares — ownership, no repayment obligation.",
      },
    ],
    workedExample: {
      problem: "Why might a company issue shares instead of borrowing?",
      steps: [
        "Shares don't require repayment or interest.",
        "But ownership is diluted.",
      ],
      answer:
        "Share issue avoids debt burden and interest but dilutes ownership/control — suitable for growth capital.",
    },
    commonMistakes: [
      "Confusing debt and equity — debt repays, equity owns",
      "Funding long-term assets with short-term loans — maturity mismatch",
    ],
    realLifeLink:
      "Kenyan startups use venture capital and angel investors; SMEs rely on SACCOs and bank loans.",
  },
  principles: [
    {
      kind: "definition",
      title: "Debt finance",
      statement: "Borrowed funds repayable with interest.",
    },
    {
      kind: "definition",
      title: "Equity finance",
      statement: "Funds from owners/shareholders — no repayment obligation.",
    },
  ],
  questions: [
    q1(
      "kcbus-f2-x1-16",
      "foundation",
      "Retained profit is an example of:",
      mcq(
        [
          "External finance",
          "Internal finance",
          "Debt finance",
          "Equity finance",
        ],
        1,
      ),
      "Internal finance",
      ["Retained profit = reinvesting earnings — internal.", "Match source."],
    ),
    q1(
      "kcbus-f2-x1-17",
      "foundation",
      "Trade credit means:",
      mcq(
        [
          "Paying cash upfront",
          "Buying goods and paying supplier later",
          "Bank loans",
          "Selling shares",
        ],
        1,
      ),
      "Buying goods and paying supplier later",
      ["Suppliers extend credit — e.g. 30 days.", "Match term."],
    ),
    q1(
      "kcbus-f2-x1-18",
      "standard",
      "State two differences between debt and equity finance.",
      text([
        "Debt must be repaid with interest; equity shares ownership",
        "Debt keeps control; equity dilutes control",
        "Debt has fixed repayment; equity has no repayment obligation",
        "Debt is cheaper; equity is expensive",
      ]),
      "Any two.",
      ["Debt vs equity differ in repayment and control.", "List differences."],
    ),
    q1(
      "kcbus-f2-x1-19",
      "standard",
      "Venture capital is most suitable for:",
      mcq(
        [
          "Established companies only",
          "High-growth startups",
          "Government projects",
          "Buying shares of public companies",
        ],
        1,
      ),
      "High-growth startups",
      ["VC invests in risky, high-potential startups.", "Match source."],
    ),
    q1(
      "kcbus-f2-x1-20",
      "standard",
      "A factor NOT influencing choice of finance is:",
      mcq(["Amount needed", "Duration", "Cost", "The colour of the office"], 3),
      "The colour of the office",
      [
        "Choice depends on amount, duration, cost, control, security.",
        "Match factor.",
      ],
    ),
  ],
});

export const kcseBusF2Extra: StrandSeed[] = [
  {
    slug: "extra-business-f2",
    title: "Extra Business F2",
    subStrands: [
      {
        slug: "financial-statements",
        title: "Financial statements",
        description: "Income statement, balance sheet, profit vs cash flow.",
        concepts: [financialStatements],
      },
      {
        slug: "business-ratios",
        title: "Business ratios",
        description: "Profitability, liquidity and solvency ratios.",
        concepts: [ratios],
      },
      {
        slug: "insurance",
        title: "Types of insurance",
        description: "Life, general, national health insurance and principles.",
        concepts: [insuranceTypes],
      },
      {
        slug: "finance-sources",
        title: "Sources of finance",
        description: "Internal and external sources — debt vs equity.",
        concepts: [sourcesFinance],
      },
    ],
  },
];
