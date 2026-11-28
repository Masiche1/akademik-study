import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseBusF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Business Studies — old 8-4-4 syllabus.
 * Covers: enterprise and factors of production, business
 * units and forms of business organisation, sources of
 * business finance and simple records. */

/* ------------------------------------------------------------------ */
/* Enterprise and factors of production                                */
/* ------------------------------------------------------------------ */

const enterprise = makeConcept({
  slug: "enterprise-and-factors-of-production",
  title: "Enterprise and factors of production",
  summary:
    "Define business and entrepreneurship and identify the factors of production.",
  lesson: {
    objectives: [
      "Distinguish business, enterprise and entrepreneurship",
      "Identify the four factors of production",
      "Explain the role of each factor in production",
    ],
    explanation: [
      "Business is the activity of producing goods or services and selling them for profit. An enterprise is the organised unit that carries out that activity — a farm, a shop, a factory. Entrepreneurship is the initiative and willingness to organise resources, take risks and make decisions to create and run an enterprise.",
      "Production requires four factors of production: land (natural resources — soil, water, minerals, space), labour (human effort — physical and mental work), capital (man-made resources — machinery, buildings, money used for production), and enterprise or entrepreneurship (the organiser who combines the other three).",
      "Each factor earns a reward: land earns rent, labour earns wages or salaries, capital earns interest, and enterprise earns profit. A business that lacks any one factor cannot produce effectively. For example, a farmer needs land, labour (family or hired), capital (tools and seeds) and the entrepreneurial decision to plant and sell.",
    ],
    keyFacts: [
      {
        title: "Factors of production",
        statement:
          "Land, labour, capital and enterprise — the inputs needed for production.",
      },
      {
        title: "Rewards",
        statement:
          "Rent for land, wages for labour, interest for capital, profit for enterprise.",
      },
      {
        title: "Entrepreneurship",
        statement:
          "The initiative, organisation and risk-taking that combines other factors.",
      },
    ],
    workedExample: {
      problem:
        "A woman opens a boda boda business using her savings to buy a motorcycle. Identify the factors of production she uses.",
      steps: [
        "The motorcycle is capital — a man-made resource used in production.",
        "Her labour provides the service.",
        "Her savings and the decision to start the business are enterprise.",
      ],
      answer:
        "Capital (motorcycle), labour (her riding), enterprise (her decision and savings). Land is minimal.",
    },
    commonMistakes: [
      "Confusing capital with money — capital is productive resources, money is a medium of exchange",
      "Thinking land means only soil — it includes all natural resources",
      "Believing profit goes to capital — profit rewards enterprise",
    ],
    realLifeLink:
      "Kenya's jua kali sector is powered by entrepreneurs who combine small capital and labour to produce goods and services.",
  },
  principles: [
    {
      kind: "definition",
      title: "Factors of production",
      statement:
        "Land, labour, capital and enterprise — the inputs required for production.",
    },
    {
      kind: "convention",
      title: "Factor rewards",
      statement:
        "Rent for land, wages for labour, interest for capital, profit for enterprise.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bus-enterprise-1",
      difficulty: "foundation",
      prompt: "Which of the following is a factor of production?",
      answer: {
        type: "mcq",
        options: ["Profit", "Rent", "Labour", "Interest"],
        correctIndex: 2,
      },
      finalAnswer: "Labour",
      steps: [
        s(
          "Labour is a factor of production; profit, rent and interest are rewards to factors.",
          "Distinguish inputs from their rewards.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-enterprise-2",
      difficulty: "foundation",
      prompt: "The reward for capital is:",
      answer: {
        type: "mcq",
        options: ["Wages", "Rent", "Interest", "Profit"],
        correctIndex: 2,
      },
      finalAnswer: "Interest",
      steps: [
        s(
          "Capital earns interest; land earns rent, labour earns wages, enterprise earns profit.",
          "Match factor to its reward.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-enterprise-3",
      difficulty: "standard",
      prompt:
        "State the four factors of production and give an example of each.",
      answer: {
        type: "text",
        accepted: [
          "Land (soil, water, minerals), labour (human effort), capital (machines, buildings, money), enterprise (organiser/entrepreneur)",
        ],
      },
      finalAnswer:
        "Land (natural resources), labour (human effort), capital (man-made resources), enterprise (organiser).",
      steps: [
        s(
          "Land is natural resources; labour is human effort; capital is man-made productive resources; enterprise is the organiser.",
          "Name all four with examples.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-enterprise-4",
      difficulty: "standard",
      prompt:
        "Explain why enterprise is considered the most important factor of production.",
      answer: {
        type: "text",
        accepted: [
          "It organises the other factors",
          "It takes risks and makes decisions",
          "It earns profit as the reward",
          "Without it, land, labour and capital remain unused",
        ],
      },
      finalAnswer:
        "Enterprise organises and combines the other factors, takes risks and earns profit — without it production cannot happen.",
      steps: [
        s(
          "The entrepreneur combines land, labour and capital into a productive enterprise.",
          "Enterprise is the organising factor.",
          "A1",
        ),
        s(
          "The entrepreneur bears risk and earns profit for this role.",
          "Risk-bearing is rewarded with profit.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Forms of business organisation                                      */
/* ------------------------------------------------------------------ */

const businessUnits = makeConcept({
  slug: "forms-of-business-organisation",
  title: "Forms of business organisation",
  summary:
    "Distinguish sole proprietorship, partnership and limited company and their advantages.",
  lesson: {
    objectives: [
      "Identify the main forms of business organisation",
      "Compare the advantages and disadvantages of each form",
      "Choose a suitable form for a given situation",
    ],
    explanation: [
      "A sole proprietorship is owned and run by one person — a kiosk, a small farm, a solo trader. It is easy to start and the owner keeps all profit, but the owner bears all risk and has unlimited liability — personal assets can be taken to pay business debts.",
      "A partnership is owned by two or more people who share profits, losses and management. It allows more capital and skills but partners are jointly liable for each other's debts (unlimited liability). A limited company is owned by shareholders and managed by directors; liability is limited to the value of shares, and it can raise large capital, but it is costly to register and regulated.",
      "Choosing a form depends on scale, capital needs, risk tolerance and legal requirements. Small businesses start as sole proprietorships; growing businesses become partnerships or limited companies to access more capital and limit risk.",
    ],
    keyFacts: [
      {
        title: "Sole proprietorship",
        statement: "One owner; unlimited liability; easy to start and close.",
      },
      {
        title: "Partnership",
        statement: "Two or more owners sharing profits, losses and liability.",
      },
      {
        title: "Limited company",
        statement:
          "Shareholders; liability limited to share value; regulated but can raise large capital.",
      },
    ],
    workedExample: {
      problem:
        "Three friends want to start a shop with KSh 300 000. Which form of organisation suits them and why?",
      steps: [
        "Three owners sharing capital suggests a partnership or limited company.",
        "A partnership is simple but partners share unlimited liability.",
        "A limited company limits liability but costs more to register.",
      ],
      answer:
        "A partnership (or limited company if they want limited liability) — it allows shared capital and skills.",
    },
    commonMistakes: [
      "Thinking limited company means limited profits — it means limited liability",
      "Believing partners can avoid each other's debts — they share unlimited liability",
      "Confusing a business name with a registered company — registration is required for limited companies",
    ],
    realLifeLink:
      "Most Kenyan jua kali businesses start as sole proprietorships; successful ones register as limited companies to attract investors.",
  },
  principles: [
    {
      kind: "definition",
      title: "Liability",
      statement: "The legal responsibility to pay business debts.",
    },
    {
      kind: "property",
      title: "Unlimited liability",
      statement:
        "Owner's personal assets can be used to pay business debts (sole traders, partnerships).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bus-forms-1",
      difficulty: "foundation",
      prompt: "A business owned by one person is called a:",
      answer: {
        type: "mcq",
        options: [
          "Partnership",
          "Sole proprietorship",
          "Limited company",
          "Cooperative",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Sole proprietorship",
      steps: [
        s(
          "One owner = sole proprietorship; two or more = partnership; shareholders = limited company.",
          "Match ownership number to form.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-forms-2",
      difficulty: "foundation",
      prompt: "In a partnership, partners have:",
      answer: {
        type: "mcq",
        options: [
          "Limited liability",
          "Unlimited liability",
          "No liability",
          "Shared profits only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Unlimited liability",
      steps: [
        s(
          "Partners share unlimited liability — each can be held responsible for all partnership debts.",
          "Recall the liability of partnerships.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-forms-3",
      difficulty: "standard",
      prompt:
        "State two advantages of a limited company over a sole proprietorship.",
      answer: {
        type: "text",
        accepted: [
          "Limited liability — personal assets protected",
          "Can raise large capital from shareholders",
          "Easier to transfer ownership through shares",
          "Perpetual existence independent of owners",
        ],
      },
      finalAnswer:
        "Any two: limited liability; large capital raising; transferable shares; perpetual existence.",
      steps: [
        s(
          "Shareholders' liability is limited to their share value — personal assets are protected.",
          "Limited liability is the key advantage.",
          "A1",
        ),
        s(
          "Companies can raise capital by issuing shares to many investors.",
          "Share capital allows large-scale finance.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-forms-4",
      difficulty: "standard",
      prompt:
        "A trader wants to start a small vegetable stall but has no capital. Which form of organisation would you recommend and why?",
      answer: {
        type: "text",
        accepted: [
          "Sole proprietorship",
          "Easy and cheap to start",
          "Owner keeps all profit",
          "Little capital needed",
        ],
      },
      finalAnswer:
        "Sole proprietorship — it is cheap to start, requires little capital and the owner keeps all profit.",
      steps: [
        s(
          "Small scale and limited capital suit a sole proprietorship.",
          "Match scale to form of organisation.",
          "A1",
        ),
        s(
          "It is simple to start and the owner keeps all profit.",
          "Advantages for a small trader.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sources of business finance                                         */
/* ------------------------------------------------------------------ */

const finance = makeConcept({
  slug: "sources-of-business-finance",
  title: "Sources of business finance",
  summary:
    "Identify internal and external sources of business finance and their suitability.",
  lesson: {
    objectives: [
      "Distinguish internal and external sources of finance",
      "Describe the main sources and their characteristics",
      "Select appropriate sources for different needs",
    ],
    explanation: [
      "Internal sources are funds the business generates itself: owner's capital, retained profits (profit kept in the business), and sale of assets. These are cheapest and involve no outside obligations but are limited in amount.",
      "External sources come from outside the business: bank loans and overdrafts (repayable with interest), trade credit from suppliers (buy now, pay later), share capital (selling ownership), and government grants or loans. Each has costs — interest, collateral requirements or loss of control.",
      "The right source depends on amount needed, repayment ability, risk and stage of the business. Start-ups often use personal savings and trade credit; expanding businesses use bank loans; large companies issue shares. A business should avoid borrowing more than it can repay.",
    ],
    keyFacts: [
      {
        title: "Internal sources",
        statement:
          "Owner's capital, retained profits, sale of assets — cheapest but limited.",
      },
      {
        title: "External sources",
        statement:
          "Bank loans, trade credit, shares, grants — larger amounts but with costs.",
      },
      {
        title: "Trade credit",
        statement:
          "Buying goods on credit from suppliers — a common source for small businesses.",
      },
    ],
    workedExample: {
      problem:
        "A shop needs KSh 50 000 to buy stock for the busy season but has no savings. Suggest two suitable sources of finance.",
      steps: [
        "Bank loan — provides a lump sum repayable with interest.",
        "Trade credit — buy stock now, pay suppliers later.",
        "Both are external sources suitable for short-term needs.",
      ],
      answer:
        "Bank loan or overdraft for a lump sum; trade credit from suppliers for stock.",
    },
    commonMistakes: [
      "Thinking grants are free money — they often have conditions and reporting requirements",
      "Borrowing without checking repayment ability — over-indebtedness is a risk",
      "Confusing shares with loans — shares give ownership, not debt",
    ],
    realLifeLink:
      "Kenyan SACCOs and microfinance institutions provide loans to small businesses that banks consider too risky.",
  },
  principles: [
    {
      kind: "definition",
      title: "Internal finance",
      statement:
        "Funds generated within the business: capital, retained profits, asset sales.",
    },
    {
      kind: "definition",
      title: "External finance",
      statement: "Funds obtained from outside: loans, credit, shares, grants.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bus-finance-1",
      difficulty: "foundation",
      prompt:
        "Which of the following is an internal source of business finance?",
      answer: {
        type: "mcq",
        options: [
          "Bank loan",
          "Retained profit",
          "Share issue",
          "Government grant",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Retained profit",
      steps: [
        s(
          "Retained profit is generated inside the business; loans, shares and grants are external.",
          "Distinguish internal from external sources.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-finance-2",
      difficulty: "foundation",
      prompt: "Trade credit means:",
      answer: {
        type: "mcq",
        options: [
          "Borrowing money from a bank",
          "Buying goods from suppliers and paying later",
          "Selling shares to the public",
          "Keeping profits in the business",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Buying goods from suppliers and paying later",
      steps: [
        s(
          "Trade credit allows a business to buy now and pay suppliers later.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-finance-3",
      difficulty: "standard",
      prompt: "State two advantages and one disadvantage of bank loans.",
      answer: {
        type: "text",
        accepted: [
          "Large amounts available",
          "Fixed repayment schedule",
          "Does not dilute ownership",
          "Interest must be paid",
          "Requires collateral/security",
        ],
      },
      finalAnswer:
        "Advantages: large amounts, no loss of ownership. Disadvantage: interest and collateral required.",
      steps: [
        s(
          "Bank loans provide substantial capital without giving up ownership.",
          "Loans keep ownership with the borrower.",
          "A1",
        ),
        s(
          "The cost is interest plus collateral requirements.",
          "Loans are not free — they carry financial cost.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-finance-4",
      difficulty: "standard",
      prompt:
        "A growing company needs KSh 5 million to expand but does not want to lose control. Which source of finance would you recommend? Explain.",
      answer: {
        type: "text",
        accepted: [
          "Bank loan",
          "Does not dilute ownership",
          "Provides large capital",
          "Repayable with interest but keeps control",
        ],
      },
      finalAnswer:
        "Bank loan — it provides large capital without diluting ownership or control, though interest must be paid.",
      steps: [
        s(
          "A bank loan provides the capital needed without selling shares.",
          "The company keeps full ownership and control.",
          "A1",
        ),
        s(
          "The cost is interest and possible collateral, but control is retained.",
          "Loans preserve control unlike share issues.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Business records and accounts                                       */
/* ------------------------------------------------------------------ */

const records = makeConcept({
  slug: "business-records-and-accounts",
  title: "Business records and accounts",
  summary:
    "Explain why businesses keep records and identify the basic records used.",
  lesson: {
    objectives: [
      "Explain the importance of keeping business records",
      "Identify the main types of business records",
      "Describe what a trial balance shows",
    ],
    explanation: [
      "Businesses keep records to know whether they are making profit or loss, to plan and control the business, to meet tax obligations, and to provide information for decisions. Without records, the owner cannot tell which products are profitable or whether the business is growing.",
      "The main records include the day book (records transactions in detail), the cash book (records cash and bank transactions), the ledger (classifies transactions into accounts), and the trial balance (a check that debits equal credits). A petty cash book records small daily expenses.",
      "The trial balance lists all ledger account balances — debit balances on the left, credit balances on the right. If total debits equal total credits, the books are arithmetically correct (though errors can still exist). It is prepared periodically to check the accuracy of double-entry bookkeeping before preparing financial statements.",
    ],
    keyFacts: [
      {
        title: "Day book",
        statement:
          "Records transactions in chronological detail as they occur.",
      },
      {
        title: "Trial balance",
        statement:
          "A list of ledger balances used to check that debits equal credits.",
      },
      {
        title: "Ledger",
        statement: "Classifies transactions into individual accounts.",
      },
    ],
    workedExample: {
      problem:
        "A business owner's trial balance shows total debits of KSh 500 000 and total credits of KSh 495 000. What does this tell the owner?",
      steps: [
        "In a correct trial balance, debits must equal credits.",
        "Here debits exceed credits by KSh 5 000.",
        "There is an error of KSh 5 000 to be found.",
      ],
      answer:
        "The books do not balance — there is an error of KSh 5 000 to locate.",
    },
    commonMistakes: [
      "Thinking records are only for tax — they are essential for management decisions",
      "Believing a balanced trial balance guarantees no errors — some errors don't affect the totals",
      "Confusing day book and ledger — day book records chronologically, ledger by account",
    ],
    realLifeLink:
      "Even small shopkeepers in Kenya keep simple records (a cash book and stock list) to know if they are making profit.",
  },
  principles: [
    {
      kind: "definition",
      title: "Double-entry bookkeeping",
      statement:
        "Recording each transaction twice — once as a debit and once as a credit.",
    },
    {
      kind: "property",
      title: "Trial balance",
      statement: "A check that total debits equal total credits in the ledger.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-bus-records-1",
      difficulty: "foundation",
      prompt:
        "Which record lists all ledger account balances to check debits equal credits?",
      answer: {
        type: "mcq",
        options: ["Day book", "Cash book", "Trial balance", "Petty cash book"],
        correctIndex: 2,
      },
      finalAnswer: "Trial balance",
      steps: [
        s(
          "The trial balance lists all ledger balances and checks that debits equal credits.",
          "Match the record to its function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-records-2",
      difficulty: "foundation",
      prompt: "The day book is used to record:",
      answer: {
        type: "mcq",
        options: [
          "Transactions classified by account",
          "Transactions in chronological order",
          "Only cash transactions",
          "Only credit sales",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Transactions in chronological order",
      steps: [
        s(
          "The day book records transactions in the order they occur; the ledger classifies them by account.",
          "Distinguish day book from ledger.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-records-3",
      difficulty: "standard",
      prompt: "State two reasons why a business should keep records.",
      answer: {
        type: "text",
        accepted: [
          "To know if making profit or loss",
          "To meet tax obligations",
          "To plan and control the business",
          "To provide information for decisions",
        ],
      },
      finalAnswer:
        "Any two: know profit/loss; meet tax; plan and control; inform decisions.",
      steps: [
        s(
          "Records show whether the business is profitable and where money goes.",
          "Management needs information to decide.",
          "A1",
        ),
        s(
          "Records are required for tax and provide evidence for decisions.",
          "Legal and management uses.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-bus-records-4",
      difficulty: "standard",
      prompt: "Explain what it means when a trial balance does not balance.",
      answer: {
        type: "text",
        accepted: [
          "Total debits do not equal total credits",
          "There is an error in the books",
          "An amount was not recorded correctly",
          "The error must be found and corrected",
        ],
      },
      finalAnswer:
        "If debits do not equal credits, there is an error — an amount was omitted or wrongly entered.",
      steps: [
        s(
          "A trial balance should show equal total debits and credits.",
          "The principle of double-entry requires equality.",
          "A1",
        ),
        s(
          "If they differ, a transaction was wrongly recorded or omitted and must be corrected.",
          "The imbalance locates an error.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseBusinessF1: GradeSeed = {
  subject: "kcse-business-studies",
  grade: 1,
  strands: [
    {
      slug: "enterprise-and-production",
      title: "Enterprise and Production",
      subStrands: [
        {
          slug: "enterprise-and-factors-of-production",
          title: "Enterprise and factors of production",
          description:
            "Business, entrepreneurship and the factors of production.",
          concepts: [enterprise],
        },
      ],
    },
    {
      slug: "forms-of-organisation",
      title: "Forms of Organisation",
      subStrands: [
        {
          slug: "forms-of-business-organisation",
          title: "Forms of business organisation",
          description: "Sole proprietorship, partnership and limited company.",
          concepts: [businessUnits],
        },
      ],
    },
    {
      slug: "business-finance",
      title: "Business Finance",
      subStrands: [
        {
          slug: "sources-of-business-finance",
          title: "Sources of business finance",
          description: "Internal and external sources of finance for business.",
          concepts: [finance],
        },
      ],
    },
    {
      slug: "business-records",
      title: "Business Records",
      subStrands: [
        {
          slug: "business-records-and-accounts",
          title: "Business records and accounts",
          description: "Why records are kept and the basic books of account.",
          concepts: [records],
        },
      ],
    },
    ...kcseBusF1Extra,
  ],
};
