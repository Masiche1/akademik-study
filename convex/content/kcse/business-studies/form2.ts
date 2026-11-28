import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBusF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Business Studies — old 8-4-4 syllabus.
 * Covers: business organisations detail, sources of finance,
 * accounting (double entry, trial balance, financial
 * statements), production and marketing. */

/* ------------------------------------------------------------------ */
/* Business organisations                                              */
/* ------------------------------------------------------------------ */

const organisations = makeConcept({
  slug: "business-organisations-in-detail",
  title: "Business organisations in detail",
  summary:
    "Compare sole proprietorship, partnership, private/public limited company, cooperative and franchise.",
  lesson: {
    objectives: [
      "Describe each form of business organisation in detail",
      "Compare their advantages and disadvantages",
      "Identify the most suitable form for different situations",
    ],
    explanation: [
      "A sole proprietorship has one owner who controls everything — simple and keeps all profit but has unlimited liability and limited capital. A partnership has 2–20 partners sharing profits, losses and management — more capital and skills but partners share unlimited liability.",
      "A private limited company (Ltd) has shareholders whose liability is limited to shares; shares are not offered publicly — suited to medium businesses. A public limited company (PLC) sells shares to the public on the stock exchange — can raise huge capital but is heavily regulated. A cooperative is owned and controlled by members who pool resources for mutual benefit — common in farming and savings.",
      "A franchise is a business model where the franchisor licenses its brand, products and systems to a franchisee for a fee — e.g., fast-food chains. It provides a proven business system but the franchisee pays royalties and follows strict rules.",
    ],
    keyFacts: [
      {
        title: "Private vs public company",
        statement:
          "Private shares are not publicly traded; public shares are sold on the stock exchange.",
      },
      {
        title: "Cooperative",
        statement:
          "Member-owned enterprise pooling resources for mutual benefit.",
      },
      {
        title: "Franchise",
        statement:
          "Licensed use of a proven business brand and system for a fee.",
      },
    ],
    workedExample: {
      problem:
        "A group of coffee farmers wants to market their produce jointly. Which form of organisation suits them and why?",
      steps: [
        "Joint marketing for mutual benefit = cooperative.",
        "Members pool produce and share profits.",
        "Cooperatives are common in Kenyan agriculture.",
      ],
      answer:
        "A cooperative — farmers pool resources and share profits for mutual benefit.",
    },
    commonMistakes: [
      "Confusing private and public limited companies — private shares are not traded publicly",
      "Thinking cooperatives are charities — they are profit-making member businesses",
      "Believing franchises are independent — franchisees must follow the franchisor's system",
    ],
    realLifeLink:
      "Kenya's coffee and tea farmers are organised in cooperatives — e.g., the Kenya Coffee Platform — to market their produce collectively.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cooperative",
      statement:
        "A member-owned enterprise pooling resources for mutual benefit.",
    },
    {
      kind: "definition",
      title: "Franchise",
      statement:
        "A licensed business arrangement using a proven brand and system for fees.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bus-org-1",
      difficulty: "foundation",
      prompt: "Shares of a public limited company are:",
      answer: {
        type: "mcq",
        options: [
          "Not traded publicly",
          "Sold on the stock exchange",
          "Only for employees",
          "Not transferable",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Sold on the stock exchange",
      steps: [
        s(
          "Public limited companies offer shares to the public on the stock exchange; private companies do not.",
          "Distinguish public from private.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-org-2",
      difficulty: "foundation",
      prompt: "A cooperative is owned by:",
      answer: {
        type: "mcq",
        options: [
          "Shareholders",
          "Its members",
          "The government",
          "A single owner",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Its members",
      steps: [
        s(
          "Cooperatives are owned and controlled by their members who pool resources.",
          "Match ownership to the form.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-org-3",
      difficulty: "standard",
      prompt:
        "State two advantages of a franchise over starting an independent business.",
      answer: {
        type: "text",
        accepted: [
          "Proven business system and brand",
          "Training and support from franchisor",
          "Established customer base",
          "Lower risk than starting from scratch",
        ],
      },
      finalAnswer:
        "Any two: proven system; training/support; established customers; lower risk.",
      steps: [
        s(
          "Franchises provide a tested business model with proven products and systems.",
          "The franchisor's experience reduces risk.",
          "A1",
        ),
        s(
          "Franchisees get training, support and an established brand.",
          "Support systems are a key advantage.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-org-4",
      difficulty: "standard",
      prompt:
        "Compare the liability of a sole proprietorship and a limited company.",
      answer: {
        type: "text",
        accepted: [
          "Sole trader has unlimited liability",
          "Company shareholders have limited liability",
          "Sole trader's personal assets can be seized",
          "Shareholders only lose their share value",
        ],
      },
      finalAnswer:
        "Sole traders have unlimited liability (personal assets at risk); company shareholders have limited liability (only shares at risk).",
      steps: [
        s(
          "A sole proprietor is personally responsible for all business debts.",
          "Unlimited liability exposes personal assets.",
          "A1",
        ),
        s(
          "Company shareholders risk only their investment in shares.",
          "Limited liability protects personal assets.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sources of finance                                                  */
/* ------------------------------------------------------------------ */

const sourcesOfFinance = makeConcept({
  slug: "sources-of-finance-in-detail",
  title: "Sources of finance in detail",
  summary:
    "Describe internal and external sources of finance, their costs and suitability.",
  lesson: {
    objectives: [
      "Describe internal and external sources of finance",
      "Compare the cost and control implications of each source",
      "Select appropriate sources for different business needs",
    ],
    explanation: [
      "Internal sources: owner's capital (personal savings invested), retained profits (profit kept in business), and sale of assets (selling unused equipment). These are cheapest — no interest or outside control — but limited in amount.",
      "External sources: bank loans and overdrafts (repayable with interest, may need collateral); trade credit (buy now, pay later — free if within terms); hire purchase (pay in instalments for assets); shares (sell ownership for capital — no repayment but dilutes control); debentures (long-term loans with fixed interest); government grants and loans (may be subsidised but conditional).",
      "Choosing the right source: short-term needs (stock, wages) suit trade credit and overdrafts; medium-term (equipment) suits hire purchase and loans; long-term (expansion, buildings) suit shares and debentures. The business must match the source's repayment period to the asset's life — never borrow long-term for short-term needs.",
    ],
    keyFacts: [
      {
        title: "Retained profit",
        statement:
          "Profit kept in the business instead of withdrawn — cheapest internal source.",
      },
      {
        title: "Trade credit",
        statement:
          "Buying on credit from suppliers — often interest-free if paid on time.",
      },
      {
        title: "Hire purchase",
        statement:
          "Buying assets in instalments — common for machinery and vehicles.",
      },
    ],
    workedExample: {
      problem:
        "A shop needs a delivery van costing KSh 800 000 but cannot afford it outright. Which source of finance is most suitable?",
      steps: [
        "A van is a long-term asset — needs long-term finance.",
        "Hire purchase allows paying in instalments over time.",
        "Alternatively a bank loan could finance the purchase.",
      ],
      answer:
        "Hire purchase or a bank loan — both suit financing a long-term asset in instalments.",
    },
    commonMistakes: [
      "Borrowing long-term for short-term needs — mismatched repayment creates problems",
      "Taking shares when a loan would do — unnecessary loss of control",
      "Ignoring the cost — 'free' credit has opportunity costs",
    ],
    realLifeLink:
      "Kenyan businesses commonly use SACCO loans and trade credit — formal and informal finance both matter.",
  },
  principles: [
    {
      kind: "definition",
      title: "Retained profit",
      statement:
        "Profit kept in the business rather than distributed to owners.",
    },
    {
      kind: "definition",
      title: "Hire purchase",
      statement:
        "A method of buying assets in instalments with ownership passing on completion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bus-fin-1",
      difficulty: "foundation",
      prompt: "Which is the cheapest source of business finance?",
      answer: {
        type: "mcq",
        options: [
          "Bank loan",
          "Retained profit",
          "Share issue",
          "Hire purchase",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Retained profit",
      steps: [
        s(
          "Retained profit involves no interest or outside obligations — the cheapest source.",
          "Internal sources are cheapest.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-fin-2",
      difficulty: "foundation",
      prompt: "Trade credit means:",
      answer: {
        type: "mcq",
        options: [
          "Borrowing from a bank",
          "Buying goods and paying the supplier later",
          "Selling shares",
          "Keeping profits",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Buying goods and paying the supplier later",
      steps: [
        s(
          "Trade credit lets a business buy now and pay the supplier later — often interest-free.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-fin-3",
      difficulty: "standard",
      prompt: "State two disadvantages of issuing shares to raise capital.",
      answer: {
        type: "text",
        accepted: [
          "Dilutes ownership and control",
          "Profits must be shared with new shareholders",
          "Shares may need to be registered",
          "Dividends expected by shareholders",
        ],
      },
      finalAnswer:
        "Any two: dilutes control; shares profits; registration costs; dividend expectations.",
      steps: [
        s(
          "New shareholders gain part ownership — the original owners' control is diluted.",
          "Shares transfer ownership.",
          "A1",
        ),
        s(
          "Profits must now be shared and shareholders expect dividends.",
          "More owners means profit sharing.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-fin-4",
      difficulty: "standard",
      prompt:
        "A business needs money for three months to buy seasonal stock. Which source is most appropriate and why?",
      answer: {
        type: "text",
        accepted: [
          "Overdraft or bank loan (short-term)",
          "Trade credit from suppliers",
          "Short-term because stock sells quickly",
          "Matches repayment to the short-term need",
        ],
      },
      finalAnswer:
        "Short-term finance — overdraft, short-term loan or trade credit — matching the three-month need.",
      steps: [
        s(
          "Stock for one season is a short-term need — repay within months.",
          "Match finance term to need.",
          "A1",
        ),
        s(
          "Overdrafts, short-term loans and trade credit suit short-term needs.",
          "Short-term sources are cheaper for short-term uses.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Accounting                                                          */
/* ------------------------------------------------------------------ */

const accounting = makeConcept({
  slug: "accounting-principles",
  title: "Accounting principles",
  summary:
    "Apply double-entry bookkeeping, prepare a trial balance and understand basic financial statements.",
  lesson: {
    objectives: [
      "Explain the rules of double-entry bookkeeping",
      "Prepare a trial balance from ledger accounts",
      "Describe the purpose of financial statements",
    ],
    explanation: [
      "Double-entry bookkeeping records every transaction twice — once as a debit and once as a credit. The rules: debit what comes in (assets increase, expenses increase), credit what goes out (liabilities increase, income increases, assets decrease). Every transaction affects at least two accounts.",
      "The trial balance lists all ledger account balances — debit balances on the left, credit balances on the right. If total debits equal total credits, the books are arithmetically correct. It is prepared before financial statements to check for errors.",
      "Financial statements summarise the business's performance: the income statement (profit or loss — income minus expenses) and the balance sheet (assets, liabilities and capital at a point in time). The income statement shows whether the business is profitable; the balance sheet shows what it owns and owes.",
    ],
    keyFacts: [
      {
        title: "Double entry",
        statement:
          "Every transaction is recorded twice — debit and credit must be equal.",
      },
      {
        title: "Trial balance",
        statement:
          "A check that total debits equal total credits in the ledger.",
      },
      {
        title: "Income statement",
        statement: "Shows profit or loss — income minus expenses for a period.",
      },
    ],
    workedExample: {
      problem:
        "A business buys stock for KSh 10 000 cash. Show the double-entry.",
      steps: [
        "Stock is an asset — it increases: debit stock account KSh 10 000.",
        "Cash is an asset — it decreases: credit cash account KSh 10 000.",
        "One account debited, one credited — the entries balance.",
      ],
      answer: "Debit Stock KSh 10 000; Credit Cash KSh 10 000.",
    },
    commonMistakes: [
      "Thinking debits are always bad — debit just means left side",
      "Believing a balanced trial balance means no errors — some errors don't affect totals",
      "Confusing income statement with balance sheet — one shows profit, the other position",
    ],
    realLifeLink:
      "Every Kenyan company must prepare financial statements for the Registrar of Companies and for tax purposes.",
  },
  principles: [
    {
      kind: "principle",
      title: "Double-entry",
      statement: "Every transaction is recorded with equal debits and credits.",
    },
    {
      kind: "convention",
      title: "Trial balance",
      statement:
        "A list of account balances used to verify bookkeeping accuracy.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bus-acc-1",
      difficulty: "foundation",
      prompt: "In double-entry bookkeeping, every transaction must:",
      answer: {
        type: "mcq",
        options: [
          "Be recorded once",
          "Have equal debits and credits",
          "Only affect one account",
          "Be recorded monthly",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Have equal debits and credits",
      steps: [
        s(
          "Double-entry requires every transaction to have equal debit and credit entries.",
          "The system balances automatically.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-acc-2",
      difficulty: "foundation",
      prompt: "When a business buys stock for cash, the entries are:",
      answer: {
        type: "mcq",
        options: [
          "Debit cash, credit stock",
          "Debit stock, credit cash",
          "Debit stock, credit sales",
          "Debit purchases, credit stock",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Debit stock, credit cash",
      steps: [
        s(
          "Stock increases (debit) and cash decreases (credit).",
          "Assets increase with debit, decrease with credit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-acc-3",
      difficulty: "standard",
      prompt: "State the purpose of a trial balance.",
      answer: {
        type: "text",
        accepted: [
          "Check that debits equal credits",
          "Verify bookkeeping accuracy",
          "Prepare for financial statements",
          "List all account balances",
        ],
      },
      finalAnswer:
        "The trial balance checks that total debits equal total credits and verifies bookkeeping before preparing statements.",
      steps: [
        s(
          "The trial balance lists all ledger balances — debits left, credits right.",
          "It is a verification step.",
          "A1",
        ),
        s(
          "If totals don't match, there is an error to find.",
          "Imbalance indicates bookkeeping errors.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-acc-4",
      difficulty: "standard",
      prompt:
        "Explain the difference between the income statement and the balance sheet.",
      answer: {
        type: "text",
        accepted: [
          "Income statement shows profit/loss for a period",
          "Balance sheet shows assets, liabilities and capital at a point in time",
          "Income statement is a flow; balance sheet is a snapshot",
          "Income statement covers a period; balance sheet is at a date",
        ],
      },
      finalAnswer:
        "Income statement shows profit/loss over a period; balance sheet shows financial position at a point in time.",
      steps: [
        s(
          "The income statement shows whether the business made profit — income minus expenses.",
          "It covers a period of time.",
          "A1",
        ),
        s(
          "The balance sheet shows what the business owns and owes at a specific date.",
          "It is a snapshot of position.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Production and marketing                                            */
/* ------------------------------------------------------------------ */

const productionMarketing = makeConcept({
  slug: "production-and-marketing",
  title: "Production and marketing",
  summary:
    "Describe the production process and the role of marketing in business.",
  lesson: {
    objectives: [
      "Describe the stages of production",
      "Explain the role of marketing in business",
      "Identify the marketing mix elements",
    ],
    explanation: [
      "Production is the process of creating goods or services. Stages include: identifying customer needs, planning production, obtaining inputs (raw materials, labour, capital), the actual production process (manufacturing or service delivery), quality control, and distribution to customers. Efficiency in production means producing the right quantity at the right cost.",
      "Marketing is the process of identifying customer needs and satisfying them profitably. It includes market research (understanding customers), product development, pricing, promotion (advertising, sales promotion, personal selling, public relations) and place (distribution channels). Marketing creates demand and ensures the right product reaches the right customer at the right price and place.",
      "The marketing mix is the combination of four elements: product (what is sold), price (how much), place (where and how distributed), and promotion (how customers are informed). A successful business balances all four — a good product at the wrong price or in the wrong place will fail.",
    ],
    keyFacts: [
      {
        title: "Production stages",
        statement:
          "Needs identification → planning → inputs → production → quality control → distribution.",
      },
      {
        title: "Marketing mix",
        statement:
          "Product, price, place and promotion — the four Ps of marketing.",
      },
      {
        title: "Market research",
        statement:
          "Understanding customer needs, preferences and buying behaviour.",
      },
    ],
    workedExample: {
      problem:
        "A bakery produces good bread but sells little. Using the marketing mix, suggest two improvements.",
      steps: [
        "Product is fine — the problem is elsewhere in the mix.",
        "Promotion: advertise to reach more customers.",
        "Place: ensure bread is available where customers shop.",
      ],
      answer:
        "Improve promotion (advertise) and place (ensure availability where customers buy).",
    },
    commonMistakes: [
      "Thinking production and marketing are separate — they must be coordinated",
      "Believing a good product sells itself — marketing is still needed",
      "Confusing selling with marketing — marketing starts with understanding needs",
    ],
    realLifeLink:
      "Kenyan companies like EABL and KCB use sophisticated marketing — market research, branding and distribution — to reach millions of customers.",
  },
  principles: [
    {
      kind: "definition",
      title: "Marketing",
      statement: "Identifying customer needs and satisfying them profitably.",
    },
    {
      kind: "convention",
      title: "Marketing mix",
      statement: "The four Ps: product, price, place and promotion.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-bus-mark-1",
      difficulty: "foundation",
      prompt: "The four elements of the marketing mix are:",
      answer: {
        type: "mcq",
        options: [
          "Product, price, place, people",
          "Product, price, place, promotion",
          "Price, profit, production, promotion",
          "Product, profit, place, promotion",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Product, price, place, promotion",
      steps: [
        s(
          "The marketing mix consists of the four Ps: product, price, place and promotion.",
          "Recall the four Ps.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-mark-2",
      difficulty: "foundation",
      prompt: "Market research helps a business to:",
      answer: {
        type: "mcq",
        options: [
          "Reduce production costs",
          "Understand customer needs and preferences",
          "Hire more staff",
          "Increase taxes",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Understand customer needs and preferences",
      steps: [
        s(
          "Market research identifies what customers want, need and are willing to pay.",
          "Marketing starts with understanding the customer.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-mark-3",
      difficulty: "standard",
      prompt: "State two ways a business can promote its products.",
      answer: {
        type: "text",
        accepted: [
          "Advertising",
          "Personal selling",
          "Sales promotion (discounts, offers)",
          "Public relations",
        ],
      },
      finalAnswer:
        "Any two: advertising, personal selling, sales promotion, public relations.",
      steps: [
        s(
          "Promotion informs customers about products — through advertising, selling, offers and PR.",
          "Promotion makes customers aware.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-bus-mark-4",
      difficulty: "standard",
      prompt:
        "Explain why 'place' (distribution) is important in the marketing mix.",
      answer: {
        type: "text",
        accepted: [
          "Product must be where customers can buy it",
          "Distribution affects cost and availability",
          "Wrong place means customers can't access product",
          "Place determines reach and convenience",
        ],
      },
      finalAnswer:
        "Place ensures the product is available where and when customers want to buy — affecting convenience and cost.",
      steps: [
        s(
          "Customers can only buy if the product is available where they shop.",
          "Availability drives sales.",
          "A1",
        ),
        s(
          "Distribution channels affect cost, speed and convenience for customers.",
          "Place is part of the customer experience.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseBusinessF2: GradeSeed = {
  subject: "kcse-business-studies",
  grade: 2,
  strands: [
    {
      slug: "business-organisations",
      title: "Business Organisations",
      subStrands: [
        {
          slug: "business-organisations-in-detail",
          title: "Business organisations in detail",
          description:
            "Sole trader, partnership, company, cooperative and franchise.",
          concepts: [organisations],
        },
      ],
    },
    {
      slug: "business-finance",
      title: "Business Finance",
      subStrands: [
        {
          slug: "sources-of-finance-in-detail",
          title: "Sources of finance in detail",
          description:
            "Internal and external finance sources, costs and suitability.",
          concepts: [sourcesOfFinance],
        },
      ],
    },
    {
      slug: "accounting",
      title: "Accounting",
      subStrands: [
        {
          slug: "accounting-principles",
          title: "Accounting principles",
          description: "Double entry, trial balance and financial statements.",
          concepts: [accounting],
        },
      ],
    },
    {
      slug: "operations",
      title: "Operations",
      subStrands: [
        {
          slug: "production-and-marketing",
          title: "Production and marketing",
          description: "Production stages, marketing and the marketing mix.",
          concepts: [productionMarketing],
        },
      ],
    },
    ...kcseBusF2Extra,
  ],
};
