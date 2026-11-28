import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Business Studies.
 * Strands: Financial Records in Business; Government and Global Influence in Business. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const bookkeepingTable = table(
  ["Account", "Debit (Dr)", "Credit (Cr)"],
  [
    ["Cash account", "Money received", "Money paid out"],
    ["Sales account", "Returns/allowances", "Sales made"],
    ["Purchases account", "Goods bought for resale", "Returns to suppliers"],
    ["Capital account", "Drawings by owner", "Capital introduced / profits"],
  ],
  "Double-entry bookkeeping rules",
);

const trialBalanceTable = table(
  ["Account", "Debit (KSh)", "Credit (KSh)"],
  [
    ["Cash", "15,000", ""],
    ["Sales", "", "80,000"],
    ["Purchases", "45,000", ""],
    ["Rent", "12,000", ""],
    ["Capital", "", "20,000"],
    ["Total", "72,000", "100,000"],
  ],
  "A trial balance (totals must agree)",
);

const taxTypesTable = table(
  ["Tax", "What it is charged on", "Example"],
  [
    [
      "Income tax (PAYE)",
      "Salaries and wages of employees",
      "Tax deducted from monthly pay",
    ],
    [
      "Value Added Tax (VAT)",
      "Value added at each stage of production",
      "16% VAT on goods and services",
    ],
    [
      "Customs duty",
      "Goods imported into Kenya",
      "Duty on imported electronics",
    ],
    [
      "Excise duty",
      "Specific goods like alcohol, tobacco, fuel",
      "Excise on petrol",
    ],
    ["Corporation tax", "Profits of companies", "30% tax on company profits"],
  ],
  "Types of taxes in Kenya",
);

const recordsFlow = flow(
  "From transaction to financial statements",
  [
    [
      "Record transactions",
      "Enter every sale, purchase and expense in books of prime entry.",
    ],
    ["Post to ledger", "Transfer entries to the general ledger accounts."],
    [
      "Extract trial balance",
      "List all accounts to check debits equal credits.",
    ],
    [
      "Prepare statements",
      "Use the trial balance to prepare income statement and balance sheet.",
    ],
  ],
  {
    caption:
      "Financial records turn raw transactions into useful financial information.",
  },
);

const govInfluenceTable = table(
  ["Influence", "How it affects business", "Example"],
  [
    [
      "Taxation",
      "Reduces profit and affects prices",
      "VAT increases cost of goods",
    ],
    [
      "Licensing and regulation",
      "Controls what businesses can do",
      "Business permit required to operate",
    ],
    [
      "Monetary policy",
      "Interest rates affect borrowing costs",
      "High rates make loans expensive",
    ],
    [
      "Trade policy",
      "Tariffs and quotas affect imports/exports",
      "Import duty on raw materials",
    ],
    [
      "Infrastructure",
      "Roads, power and ports support business",
      "Reliable electricity reduces downtime",
    ],
  ],
  "Government influence on business",
);

/* ------------------------------------------------------------------ */
/* Strand: Financial Records in Business                                */
/* ------------------------------------------------------------------ */

export const financialRecords: StrandSeed = {
  slug: "financial-records-in-business",
  title: "Financial Records in Business",
  subStrands: [
    {
      slug: "bookkeeping-and-accounting",
      title: "Bookkeeping and Accounting",
      description:
        "Record business transactions using double-entry bookkeeping and prepare basic financial statements.",
      concepts: [
        makeConcept({
          slug: "double-entry-bookkeeping-and-trial-balance",
          title: "Double-entry bookkeeping and trial balance",
          summary:
            "Explain the rules of double-entry, record transactions in accounts and extract a trial balance.",
          lesson: {
            objectives: [
              "Explain the principle of double-entry bookkeeping",
              "Record transactions in ledger accounts",
              "Extract and interpret a trial balance",
            ],
            explanation: [
              "Every business transaction affects at least two accounts. Double-entry bookkeeping records each transaction twice: once as a debit and once as a credit. The rule is simple: debit what comes in, credit what goes out; debit the receiver, credit the giver.",
              "Accounts are grouped into real accounts (assets, liabilities, capital — they continue from year to year) and nominal accounts (income and expenses — they close at year end). Cash, sales, purchases, rent and capital are common ledger accounts.",
              "A trial balance is a list of all ledger accounts with their debit and credit balances. If the total debits equal total credits, the books are arithmetically correct — though errors can still exist. The trial balance is the starting point for preparing the income statement and balance sheet.",
              "Accurate records are essential for tax compliance, obtaining loans, attracting investors and making decisions. Businesses that keep poor records cannot know whether they are making a profit or loss.",
            ],
            keyFacts: [
              {
                title: "Double-entry",
                statement:
                  "Every transaction is recorded twice: debit and credit.",
              },
              {
                title: "Debit rule",
                statement: "Debit what comes in, debit the receiver.",
              },
              {
                title: "Credit rule",
                statement: "Credit what goes out, credit the giver.",
              },
              {
                title: "Trial balance",
                statement:
                  "A list of accounts where total debits must equal total credits.",
              },
            ],
            workedExample: {
              problem:
                "A trader buys stock worth KSh 30,000 paying cash. Record the double entry.",
              steps: [
                "Stock (purchases) comes in — debit purchases account KSh 30,000.",
                "Cash goes out — credit cash account KSh 30,000.",
                "The transaction is now balanced: one debit, one credit.",
              ],
              answer: "Dr Purchases 30,000; Cr Cash 30,000",
            },
            commonMistakes: [
              "Recording only one side of a transaction",
              "Debiting an expense account instead of crediting it",
              "Thinking a balanced trial balance proves there are no errors",
            ],
            realLifeLink:
              "Kenyan businesses must keep records for KRA tax compliance; even small traders need basic books to claim expenses and avoid penalties.",
            diagrams: [bookkeepingTable, trialBalanceTable, recordsFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Double-entry",
              statement:
                "Every transaction affects at least two accounts and is recorded as a debit and a credit.",
            },
            {
              kind: "convention",
              title: "Debit/credit rules",
              statement:
                "Debit what comes in and the receiver; credit what goes out and the giver.",
            },
            {
              kind: "definition",
              title: "Trial balance",
              statement:
                "A list of ledger accounts used to check that total debits equal total credits.",
            },
          ],
          questions: [
            vq({
              key: "bs11-fin-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Account", "Debit (Dr)", "Credit (Cr)"],
                [
                  ["Cash", "Money received", "Money paid out"],
                  ["Sales", "Returns/allowances", "Sales made"],
                  ["Rent", "?", "Rent paid"],
                ],
              ),
              answer: mcq(
                [
                  "Rent received",
                  "Rent expense",
                  "Capital introduced",
                  "Goods sold",
                ],
                1,
              ),
              finalAnswer: "Rent expense",
              steps: [
                s(
                  "Rent is an expense; expenses are debited",
                  "Recall the debit rule for expenses.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs11-fin-2",
              difficulty: "foundation",
              prompt:
                "In double-entry bookkeeping, the purpose of recording every transaction twice is to:",
              answer: mcq(
                [
                  "Make the books look fuller",
                  "Ensure accuracy and provide a check through the trial balance",
                  "Double the recorded profit",
                  "Avoid paying taxes",
                ],
                1,
              ),
              finalAnswer:
                "Ensure accuracy and provide a check through the trial balance",
              steps: [
                s(
                  "Double-entry provides a built-in check",
                  "Recall the purpose.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs11-fin-3",
              difficulty: "standard",
              prompt:
                "A business sells goods worth KSh 50,000 for cash. Give the double entry.",
              answer: text(
                "Dr Cash 50,000; Cr Sales 50,000",
                "cash debit sales credit",
              ),
              finalAnswer: "Dr Cash 50,000; Cr Sales 50,000",
              steps: [
                s(
                  "Cash comes in — debit cash account",
                  "Apply the debit rule.",
                  "M1",
                ),
                s(
                  "Sales are made — credit sales account",
                  "Apply the credit rule.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs11-fin-4",
              difficulty: "standard",
              prompt: "What is a trial balance and what does it check?",
              answer: text(
                "a list of all ledger accounts with their debit and credit balances; it checks that total debits equal total credits",
                "list of accounts where debits must equal credits",
              ),
              finalAnswer:
                "A list of ledger accounts that checks total debits equal total credits",
              steps: [
                s(
                  "Define the trial balance",
                  "List of accounts and balances.",
                  "B1",
                ),
                s("State what it checks", "Debits = credits.", "B1"),
              ],
            }),
            vq({
              key: "bs11-fin-5",
              difficulty: "advanced",
              prompt:
                "A trial balance shows total debits of KSh 120,000 and total credits of KSh 118,000. Explain what this means and two possible causes.",
              answer: text(
                "the books do not balance, so there is an error; possible causes include a transaction recorded on only one side, an incorrect amount entered, or an addition mistake",
                "books do not balance; error in recording or calculation",
              ),
              finalAnswer:
                "The books do not balance; there is an error such as a one-sided entry, wrong amount or addition mistake",
              steps: [
                s(
                  "Identify that debits must equal credits",
                  "State the rule.",
                  "M1",
                ),
                s(
                  "Give two possible causes",
                  "One-sided entry, wrong amount, addition error.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Government and Global Influence in Business                  */
/* ------------------------------------------------------------------ */

export const governmentGlobalInfluence: StrandSeed = {
  slug: "government-and-global-influence-in-business",
  title: "Government and Global Influence in Business",
  subStrands: [
    {
      slug: "taxation-and-government-influence",
      title: "Taxation and Government Influence",
      description:
        "Understand types of taxes, how government policies affect business and the role of trade in a global economy.",
      concepts: [
        makeConcept({
          slug: "taxes-and-government-influence-on-business",
          title: "Taxes and government influence on business",
          summary:
            "Identify types of taxes in Kenya, explain how government policies affect business costs and decisions.",
          lesson: {
            objectives: [
              "Name the main types of taxes in Kenya",
              "Explain how taxation affects business profit and prices",
              "Describe how government policies influence business decisions",
            ],
            explanation: [
              "Government influences business through taxation, regulation, licensing, monetary policy and trade policy. Taxes are the most direct influence: businesses pay income tax, VAT, customs duty and other levies, which reduce profit or increase prices.",
              "Income tax (PAYE) is deducted from employees' salaries and paid to KRA by the employer. Value Added Tax (VAT) is charged on goods and services at each stage of production — currently 16% in Kenya. Customs duty is paid on imported goods at the border. Excise duty applies to specific products like alcohol, tobacco and fuel. Companies also pay corporation tax on profits.",
              "Taxes affect businesses in two ways: they reduce the profit a business keeps, and they may be passed on to consumers through higher prices. A trader who pays VAT must either absorb the cost or charge customers more. High taxes can discourage investment; tax incentives can encourage it.",
              "Beyond taxes, government policies shape the business environment. Licensing and permits control who can operate and where. Interest rates set by the Central Bank affect the cost of borrowing. Trade agreements affect import and export costs. Infrastructure — roads, electricity, ports — determines how easily goods move. Businesses must understand these influences to plan and stay compliant.",
            ],
            keyFacts: [
              {
                title: "PAYE",
                statement:
                  "Income tax deducted from employees' salaries and paid to KRA.",
              },
              {
                title: "VAT",
                statement:
                  "Value Added Tax charged on goods and services, currently 16% in Kenya.",
              },
              {
                title: "Customs duty",
                statement: "Tax on goods imported into Kenya.",
              },
              {
                title: "Corporation tax",
                statement: "Tax on the profits of companies.",
              },
            ],
            workedExample: {
              problem:
                "A company imports machinery worth KSh 1,000,000. Customs duty is 25%. Calculate the duty payable and explain its effect on the business.",
              steps: [
                "Duty = 25% of 1,000,000 = KSh 250,000.",
                "Total cost of machinery = 1,000,000 + 250,000 = KSh 1,250,000.",
                "The extra cost reduces profit or must be passed on in prices.",
              ],
              answer: "KSh 250,000 duty; total cost KSh 1,250,000",
            },
            commonMistakes: [
              "Thinking all taxes are the same — different taxes apply to different activities",
              "Believing taxes only reduce profit — they can also raise prices for consumers",
              "Ignoring compliance — failure to pay taxes leads to penalties and legal action",
            ],
            realLifeLink:
              "KRA's iTax system and eTIMS require businesses to keep digital records and remit taxes electronically, making compliance essential for operations.",
            diagrams: [taxTypesTable, govInfluenceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Tax",
              statement:
                "A compulsory payment to government to fund public services.",
            },
            {
              kind: "property",
              title: "Tax incidence",
              statement:
                "Taxes may be borne by businesses or passed on to consumers through prices.",
            },
            {
              kind: "principle",
              title: "Government influence",
              statement:
                "Policies on taxation, licensing, money and trade shape the business environment.",
            },
          ],
          questions: [
            vq({
              key: "bs11-gov-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Tax", "What it is charged on"],
                [
                  ["PAYE", "Salaries and wages"],
                  ["VAT", "Goods and services"],
                  ["Customs duty", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Employee salaries",
                  "Imported goods",
                  "Company profits",
                  "Sales within Kenya",
                ],
                1,
              ),
              finalAnswer: "Imported goods",
              steps: [
                s(
                  "Customs duty is charged on imports",
                  "Recall the tax type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs11-gov-2",
              difficulty: "foundation",
              prompt: "VAT in Kenya is currently charged at:",
              answer: mcq(["10%", "16%", "25%", "5%"], 1),
              finalAnswer: "16%",
              steps: [s("VAT rate is 16%", "Recall the current rate.", "B1")],
            }),
            vq({
              key: "bs11-gov-3",
              difficulty: "standard",
              prompt:
                "Explain how a business can pass on the cost of VAT to consumers.",
              answer: text(
                "the business adds VAT to the selling price, so customers pay the tax as part of the price; the business collects it and remits to KRA",
                "add VAT to the selling price and remit collected tax to KRA",
              ),
              finalAnswer:
                "The business includes VAT in the selling price, collects it from customers and remits it to KRA",
              steps: [
                s(
                  "Explain price inclusion",
                  "VAT added to selling price.",
                  "M1",
                ),
                s("Explain remittance", "Collected tax paid to KRA.", "A1"),
              ],
            }),
            vq({
              key: "bs11-gov-4",
              difficulty: "standard",
              prompt:
                "Name two ways government policy can affect a small business besides taxation.",
              answer: text(
                "licensing and permits, interest rates on borrowing, trade policy on imports/exports, infrastructure such as roads and electricity",
                "licensing, interest rates, trade policy or infrastructure",
              ),
              finalAnswer:
                "Licensing/permits, interest rates, trade policy or infrastructure",
              steps: [
                s("Name two valid influences", "Any two from the list.", "B1"),
                s(
                  "Briefly explain one effect",
                  "How it affects the business.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs11-gov-5",
              difficulty: "advanced",
              prompt:
                "A Kenyan exporter of coffee faces a 20% tariff in the EU and a weaker shilling. Explain how these two factors affect the business and what it might do.",
              answer: text(
                "the tariff raises the price of Kenyan coffee in the EU, reducing demand; the weaker shilling makes exports cheaper in foreign currency, partly offsetting the tariff; the exporter might diversify markets, improve quality or lobby for trade agreements",
                "tariff reduces demand; weak shilling lowers export prices; respond by diversifying or improving quality",
              ),
              finalAnswer:
                "Tariff reduces EU demand while weak shilling lowers export prices; exporter may diversify markets or improve quality",
              steps: [
                s(
                  "Explain the tariff effect",
                  "Higher price, lower demand.",
                  "M1",
                ),
                s(
                  "Explain the exchange rate effect",
                  "Cheaper exports in foreign currency.",
                  "M1",
                ),
                s(
                  "Suggest a response",
                  "Diversify, improve quality, trade agreements.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
