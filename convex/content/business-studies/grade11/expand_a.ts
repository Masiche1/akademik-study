import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 Business Studies — expansion strand.
 * Covers senior-level topics not in the seeded strands: interpreting financial
 * statements, cash flow and working capital management, production and
 * operations management, inventory and quality control, human resource
 * management, and international trade.
 * Question keys are prefixed "bs11a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const incomeFlow = flow(
  "How an income statement is built up",
  [
    [
      "Revenue (sales)",
      "Total income earned from selling goods and services.",
      "box",
    ],
    [
      "Less cost of sales",
      "Cost of goods sold during the period.",
      "box",
    ],
    [
      "Gross profit",
      "Revenue minus cost of sales.",
      "check",
    ],
    [
      "Less operating expenses",
      "Rent, salaries, transport, depreciation.",
      "box",
    ],
    [
      "Operating profit",
      "Gross profit minus operating expenses.",
      "check",
    ],
    [
      "Less tax",
      "Income tax or corporation tax paid.",
      "box",
    ],
    [
      "Net profit",
      "What remains for the owners or shareholders.",
      "check",
    ],
  ],
  {
    caption:
      "Each level of profit is smaller than the one before because costs are deducted step by step.",
  },
);

const statementsTable = table(
  ["Income statement", "Balance sheet"],
  [
    [
      "Covers a period (e.g. one year)",
      "Shows position at one date",
    ],
    [
      "Records income and expenses",
      "Lists assets, liabilities and capital",
    ],
    [
      "Calculates gross, operating and net profit",
      "Must satisfy: assets = liabilities + capital",
    ],
    [
      "Used to judge trading performance",
      "Used to judge financial position",
    ],
  ],
  "Income statement versus balance sheet",
);

const cashFlowTable = table(
  ["Activity", "What it includes", "Example"],
  [
    [
      "Operating",
      "Day-to-day trading cash flows",
      "Cash from customers, cash paid to suppliers",
    ],
    [
      "Investing",
      "Buying and selling long-term assets",
      "Purchase of machinery, sale of old vehicle",
    ],
    [
      "Financing",
      "Money from owners and lenders",
      "Bank loan received, dividends paid",
    ],
  ],
  "The three activities in a cash flow statement",
);

const cashCycleRing = ring(
  "The cash conversion cycle",
  [
    [
      "Buy raw materials",
      "Pay suppliers for inputs or stock.",
      "box",
    ],
    [
      "Produce and store",
      "Turn inputs into finished goods held as inventory.",
      "factory",
    ],
    [
      "Sell to customers",
      "Goods leave the warehouse as sales.",
      "box",
    ],
    [
      "Collect cash",
      "Customers pay, closing the loop back to suppliers.",
      "check",
    ],
  ],
  {
    centre: "Cash",
    caption:
      "Money is tied up between paying suppliers and collecting from customers.",
  },
);

const productionTable = table(
  ["Type", "Quantity", "Customisation", "Example"],
  [
    ["Job production", "One or a few", "Fully customised", "Tailored suit, building"],
    ["Batch production", "Medium runs", "Some variety", "Bread loaves, school uniforms"],
    ["Mass production", "Very large", "Identical items", "Bottled drinks, cars"],
    ["Continuous production", "Non-stop", "Identical, 24/7", "Oil refining, sugar"],
  ],
  "Methods of production",
);

const qualityRing = ring(
  "The PDCA quality cycle",
  [
    ["Plan", "Set quality standards and decide what to check."],
    ["Do", "Carry out production or the improvement."],
    ["Check", "Measure results against the standards."],
    ["Act", "Correct problems and improve the process."],
  ],
  {
    centre: "Quality",
    caption:
      "Quality management is a continuous cycle of planning, doing, checking and acting.",
  },
);

const hrFlow = flow(
  "The recruitment and selection process",
  [
    [
      "Identify the need",
      "Decide which post must be filled and what it requires.",
      "search",
    ],
    [
      "Advertise the job",
      "Tell the public or internal staff about the vacancy.",
      "people",
    ],
    [
      "Receive applications",
      "Collect CVs and application letters from candidates.",
      "box",
    ],
    [
      "Shortlist and interview",
      "Screen candidates and interview the best ones.",
      "people",
    ],
    [
      "Select and appoint",
      "Offer the job and sign the contract.",
      "check",
    ],
    [
      "Induct and train",
      "Introduce the new employee and build their skills.",
      "sprout",
    ],
  ],
  {
    caption:
      "A structured process helps the organisation hire the right person fairly.",
  },
);

const motivationTable = table(
  ["Level", "Needs (Maslow)", "Example at work"],
  [
    ["Physiological", "Food, water, shelter", "Fair wages for basic needs"],
    ["Safety", "Job security, safe conditions", "Safe workplace, pension"],
    ["Social", "Belonging, friendship", "Teamwork and friendly staff"],
    ["Esteem", "Respect, recognition", "Awards, praise, promotions"],
    ["Self-actualisation", "Growth, achievement", "Challenging work, training"],
  ],
  "Maslow's hierarchy of needs applied to employees",
);

const tradeTable = table(
  ["Term", "Meaning", "Kenya example"],
  [
    ["Import", "Goods bought from abroad", "Imported phones and fuel"],
    ["Export", "Goods sold abroad", "Tea, coffee, flowers, cuttings"],
    ["Trade surplus", "Exports exceed imports", "A period of positive balance"],
    ["Trade deficit", "Imports exceed exports", "Kenya usually imports more"],
    ["Tariff", "Tax on imported goods", "Duty on imported rice"],
    ["Quota", "Limit on quantity imported", "Limit on sugar imports"],
  ],
  "Key international trade terms",
);

/* ------------------------------------------------------------------ */
/* Sub-strand 1: Financial Management                                 */
/* ------------------------------------------------------------------ */

export const businessStudies11ExpandA: StrandSeed = {
  slug: "business-management-and-operations",
  title: "Business Management and Operations",
  subStrands: [
    {
      slug: "financial-management",
      title: "Financial Management",
      description:
        "Interpret financial statements, manage cash flow and control working capital.",
      concepts: [
        makeConcept({
          slug: "interpreting-financial-statements",
          title: "Interpreting financial statements",
          summary:
            "Read an income statement and balance sheet, calculate profit and margin ratios, and judge business performance.",
          lesson: {
            objectives: [
              "Describe the structure of an income statement",
              "Describe the structure of a balance sheet",
              "Calculate gross and net profit margins",
              "Use ratios to assess performance",
            ],
            explanation: [
              "The income statement covers a period of time, usually one year. It starts with revenue (sales), deducts the cost of sales to give gross profit, then deducts operating expenses such as rent, salaries and depreciation to give operating profit, and finally deducts tax to give net profit.",
              "The balance sheet shows the financial position at one specific date. It lists assets (what the business owns), liabilities (what it owes) and capital (the owner's stake). It must always satisfy the accounting equation: assets = liabilities + capital.",
              "Ratios turn figures into useful information. Gross profit margin = gross profit divided by sales, times 100. Net profit margin = net profit divided by sales, times 100. The current ratio = current assets divided by current liabilities, and measures short-term liquidity.",
              "Managers, owners, lenders and investors all use these statements. A rising profit margin suggests improving efficiency; a falling current ratio may signal cash-flow problems even when the business is profitable.",
            ],
            keyFacts: [
              {
                title: "Income statement",
                statement:
                  "Covers a period; shows revenue, costs and profit levels.",
              },
              {
                title: "Balance sheet",
                statement:
                  "Shows position at a date; assets = liabilities + capital.",
              },
              {
                title: "Gross profit margin",
                statement: "Gross profit / sales x 100.",
              },
              {
                title: "Net profit margin",
                statement: "Net profit / sales x 100.",
              },
            ],
            workedExample: {
              problem:
                "A business has sales of KSh 500,000 and cost of sales of KSh 300,000. Calculate gross profit and the gross profit margin.",
              steps: [
                "Gross profit = 500,000 - 300,000 = KSh 200,000.",
                "Gross profit margin = 200,000 / 500,000 x 100 = 40%.",
              ],
              answer: "Gross profit KSh 200,000; margin 40%",
            },
            commonMistakes: [
              "Confusing gross profit (before expenses) with net profit (after all costs)",
              "Thinking the balance sheet covers a period — it shows one date only",
              "Forgetting to multiply the margin by 100",
            ],
            realLifeLink:
              "Banks in Kenya ask to see income statements and balance sheets before approving business loans, because they reveal whether the firm can repay.",
            diagrams: [incomeFlow, statementsTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Gross profit",
              statement: "Revenue minus cost of sales.",
            },
            {
              kind: "definition",
              title: "Net profit",
              statement: "Profit remaining after all expenses and tax.",
            },
            {
              kind: "formula",
              title: "Profit margin",
              statement: "Profit / sales x 100 gives the margin as a percentage.",
            },
            {
              kind: "law",
              title: "Accounting equation",
              statement: "Assets = liabilities + capital.",
            },
          ],
          questions: [
            q1(
              "bs11a-fs-01",
              "foundation",
              "Which financial statement shows whether a business made a profit or loss during the year?",
              mcq(
                [
                  "Balance sheet",
                  "Income statement",
                  "Cash book",
                  "Day book",
                ],
                1,
              ),
              "Income statement",
              ["The income statement covers a period and calculates profit."],
            ),
            q1(
              "bs11a-fs-02",
              "foundation",
              "Gross profit is calculated as:",
              mcq(
                [
                  "Sales plus cost of sales",
                  "Sales minus cost of sales",
                  "Sales minus all expenses",
                  "Cost of sales minus expenses",
                ],
                1,
              ),
              "Sales minus cost of sales",
              ["Gross profit = revenue - cost of sales."],
            ),
            q1(
              "bs11a-fs-03",
              "foundation",
              "A business has sales of KSh 800,000 and cost of sales of KSh 500,000. Calculate the gross profit.",
              num(300000, "KSh"),
              "KSh 300,000",
              ["Gross profit = 800,000 - 500,000 = KSh 300,000."],
            ),
            q1(
              "bs11a-fs-04",
              "foundation",
              "Which of the following appears on the balance sheet, not the income statement?",
              mcq(
                ["Sales", "Rent expense", "Gross profit", "Fixed assets"],
                3,
              ),
              "Fixed assets",
              ["Fixed assets are resources owned, shown on the balance sheet."],
            ),
            q1(
              "bs11a-fs-05",
              "foundation",
              "The balance sheet shows the financial position of a business:",
              mcq(
                [
                  "Over one year",
                  "At one specific date",
                  "For each month",
                  "Only when profitable",
                ],
                1,
              ),
              "At one specific date",
              ["A balance sheet is a snapshot at a point in time."],
            ),
            q1(
              "bs11a-fs-06",
              "foundation",
              "Define gross profit.",
              text([
                "sales minus cost of sales",
                "revenue minus cost of goods sold",
                "income before operating expenses",
              ]),
              "Sales minus cost of sales",
              ["Gross profit is revenue minus cost of sales."],
            ),
            q1(
              "bs11a-fs-07",
              "foundation",
              "The first profit figure calculated in an income statement is:",
              mcq(
                ["Net profit", "Operating profit", "Gross profit", "Profit before tax"],
                2,
              ),
              "Gross profit",
              ["Revenue minus cost of sales gives gross profit first."],
            ),
            q1(
              "bs11a-fs-08",
              "foundation",
              "Which of the following is a current asset?",
              mcq(
                ["Fixed assets", "Inventory", "Capital", "Long-term loan"],
                1,
              ),
              "Inventory",
              ["Inventory is a current asset expected to be used or sold soon."],
            ),
            q1(
              "bs11a-fs-09",
              "foundation",
              "State the accounting equation.",
              text([
                "assets = liabilities + capital",
                "assets = liabilities + owner's equity",
                "capital = assets + liabilities",
              ]),
              "Assets = liabilities + capital",
              ["The balance sheet must always satisfy this equation."],
            ),
            q1(
              "bs11a-fs-10",
              "standard",
              "A business has gross profit of KSh 240,000 and sales of KSh 600,000. Calculate the gross profit margin.",
              num(40, "%"),
              "40%",
              ["Margin = 240,000 / 600,000 x 100 = 40%."],
            ),
            q1(
              "bs11a-fs-11",
              "standard",
              "The gross profit margin formula is:",
              mcq(
                [
                  "Net profit / sales x 100",
                  "Gross profit / sales x 100",
                  "Sales / gross profit x 100",
                  "Gross profit / cost of sales x 100",
                ],
                1,
              ),
              "Gross profit / sales x 100",
              ["Margin compares profit to sales as a percentage."],
            ),
            q1(
              "bs11a-fs-12",
              "standard",
              "Explain the main difference between an income statement and a balance sheet.",
              text([
                "income statement covers a period and shows profit; balance sheet shows position at one date",
                "income statement lists assets; balance sheet lists profit",
              ]),
              "Income statement covers a period and shows profit; balance sheet shows position at one date",
              ["One covers time, the other a point in time."],
            ),
            bq({
              key: "bs11a-fs-13",
              difficulty: "standard",
              prompt:
                "A business has sales of KSh 1,200,000, cost of sales of KSh 700,000 and operating expenses of KSh 300,000. Calculate gross profit and net profit (ignore tax).",
              answer: num(200000, "KSh"),
              finalAnswer:
                "Gross profit KSh 500,000; net profit KSh 200,000",
              steps: [
                [
                  "Gross profit = 1,200,000 - 700,000 = KSh 500,000.",
                  "Revenue minus cost of sales.",
                  "M1",
                ],
                [
                  "Net profit = 500,000 - 300,000 = KSh 200,000.",
                  "Deduct operating expenses from gross profit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-fs-14",
              "standard",
              "Depreciation on a delivery vehicle is treated in the income statement as:",
              mcq(
                [
                  "An addition to revenue",
                  "An operating expense",
                  "A current asset",
                  "Part of capital",
                ],
                1,
              ),
              "An operating expense",
              ["Depreciation is the gradual wearing-out cost of a fixed asset."],
            ),
            q1(
              "bs11a-fs-15",
              "standard",
              "Holding sales and cost of sales constant, which action would increase net profit?",
              mcq(
                [
                  "Higher rent",
                  "Higher salaries",
                  "Lower operating expenses",
                  "More depreciation",
                ],
                2,
              ),
              "Lower operating expenses",
              ["Net profit falls when expenses rise; cutting them helps."],
            ),
            q1(
              "bs11a-fs-16",
              "standard",
              "Name two groups of people who use a firm's financial statements.",
              text([
                "owners/managers and lenders or investors",
                "managers, owners, banks and investors",
                "employees and customers",
              ]),
              "Owners/managers and lenders or investors",
              ["Statements serve internal decision-makers and external financiers."],
            ),
            q1(
              "bs11a-fs-17",
              "standard",
              "Net profit is KSh 150,000 and sales are KSh 500,000. Calculate the net profit margin.",
              num(30, "%"),
              "30%",
              ["Margin = 150,000 / 500,000 x 100 = 30%."],
            ),
            q1(
              "bs11a-fs-18",
              "standard",
              "Profit earned during the year is reported in:",
              mcq(
                ["Balance sheet", "Income statement", "Journal only", "Ledger card"],
                1,
              ),
              "Income statement",
              ["Profit is a flow over time, so it appears in the income statement."],
            ),
            q1(
              "bs11a-fs-19",
              "standard",
              "Explain why a business can show a profit on its income statement yet still face cash problems.",
              text([
                "sales on credit mean profit is recorded before cash is received; slow debtors can leave the firm short of cash",
                "profit is not the same as cash because of credit sales and timing differences",
              ]),
              "Credit sales record profit before cash arrives, so slow collection causes cash problems",
              ["Accrual accounting separates profit from cash timing."],
            ),
            q1(
              "bs11a-fs-20",
              "advanced",
              "The current ratio is calculated as:",
              mcq(
                [
                  "Total assets / total liabilities",
                  "Current assets / current liabilities",
                  "Sales / current assets",
                  "Net profit / sales",
                ],
                1,
              ),
              "Current assets / current liabilities",
              ["The current ratio measures short-term liquidity."],
            ),
            q1(
              "bs11a-fs-21",
              "advanced",
              "Firm A has a gross profit margin of 40% but a net profit margin of only 5%. The most likely explanation is:",
              mcq(
                [
                  "Very low sales",
                  "Very high operating expenses",
                  "No cost of sales",
                  "Very high tax only",
                ],
                1,
              ),
              "Very high operating expenses",
              ["A wide gap between margins means expenses eat most of the gross profit."],
            ),
            bq({
              key: "bs11a-fs-22",
              difficulty: "advanced",
              prompt:
                "A business has sales of KSh 1,000,000, cost of sales of KSh 600,000 and expenses of KSh 320,000. Calculate the gross and net profit margins and comment on performance.",
              answer: text([
                "gross margin 40%, net margin 8%; margins are healthy at gross level but expenses consume most profit",
              ]),
              finalAnswer:
                "Gross margin 40%, net margin 8% — strong trading but high expenses reduce final profit",
              steps: [
                [
                  "Gross profit = 400,000; margin = 400,000/1,000,000 x 100 = 40%.",
                  "Compute gross margin.",
                  "M1",
                ],
                [
                  "Net profit = 400,000 - 320,000 = 80,000; margin = 8%.",
                  "Compute net margin.",
                  "M1",
                ],
                [
                  "Comment: good gross margin but expenses take most of it; reduce costs to improve net margin.",
                  "Interpret the two figures.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-fs-23",
              "advanced",
              "Give one limitation of using profit figures alone to judge a business.",
              text([
                "figures use historical cost and may ignore inflation or current asset values",
                "profit figures are estimates and do not show cash position or future performance",
              ]),
              "Profit figures may ignore inflation and do not show cash position",
              ["Historical figures need context to be fully meaningful."],
            ),
            q1(
              "bs11a-fs-24",
              "advanced",
              "Which action would most improve a firm's current (liquidity) ratio?",
              mcq(
                [
                  "Buy more fixed assets",
                  "Increase current assets or reduce current liabilities",
                  "Take a long-term loan",
                  "Increase credit sales",
                ],
                1,
              ),
              "Increase current assets or reduce current liabilities",
              ["The current ratio improves when short-term assets rise or short-term debts fall."],
            ),
          ],
        }),
        makeConcept({
          slug: "cash-flow-and-working-capital",
          title: "Cash flow and working capital management",
          summary:
            "Prepare and interpret cash flow information, and manage working capital to keep the business liquid.",
          lesson: {
            objectives: [
              "Explain the three activities in a cash flow statement",
              "Calculate working capital and the current ratio",
              "Describe ways to improve cash flow",
            ],
            explanation: [
              "A cash flow statement records actual cash receipts and payments over a period. It groups flows into three activities: operating activities (trading — cash from customers and payments to suppliers), investing activities (buying or selling long-term assets like machinery), and financing activities (loans, owner capital, dividends).",
              "A business can be profitable yet run short of cash, because profit is earned on credit sales while cash arrives later. Cash flow forecasting predicts future receipts and payments so the firm can plan for shortages before they happen.",
              "Working capital is the money tied up in day-to-day operations: current assets (cash, inventory, money owed by customers) minus current liabilities (money owed to suppliers and short-term debts). Positive working capital means the firm can meet short-term obligations; negative working capital signals danger.",
              "Managers improve cash flow by collecting debts faster (credit control), holding optimal stock (inventory control), negotiating longer credit from suppliers, controlling expenses and using overdrafts or short-term loans for temporary gaps.",
            ],
            keyFacts: [
              {
                title: "Operating activities",
                statement: "Cash flows from day-to-day trading.",
              },
              {
                title: "Investing activities",
                statement: "Cash flows from buying or selling long-term assets.",
              },
              {
                title: "Financing activities",
                statement: "Cash flows from owners, lenders and dividends.",
              },
              {
                title: "Working capital",
                statement: "Current assets minus current liabilities.",
              },
            ],
            workedExample: {
              problem:
                "A firm has current assets of KSh 600,000 and current liabilities of KSh 450,000. Calculate working capital and the current ratio.",
              steps: [
                "Working capital = 600,000 - 450,000 = KSh 150,000.",
                "Current ratio = 600,000 / 450,000 = 1.33.",
              ],
              answer:
                "Working capital KSh 150,000; current ratio 1.33",
            },
            commonMistakes: [
              "Thinking profit equals cash — credit sales delay cash",
              "Confusing investing (assets) with financing (loans) activities",
              "Holding too much stock — cash sits idle in inventory",
            ],
            realLifeLink:
              "Many Kenyan SMEs collapse not from losses but from cash-flow gaps: they sell on credit, wait months for payment, and cannot pay rent or salaries meanwhile.",
            diagrams: [cashFlowTable, cashCycleRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Cash flow",
              statement:
                "The movement of actual cash into and out of a business.",
            },
            {
              kind: "definition",
              title: "Working capital",
              statement: "Current assets minus current liabilities.",
            },
            {
              kind: "principle",
              title: "Liquidity",
              statement:
                "A firm needs enough liquid resources to meet short-term debts.",
            },
          ],
          questions: [
            q1(
              "bs11a-wc-01",
              "foundation",
              "A cash flow statement shows:",
              mcq(
                [
                  "Profit over five years",
                  "Cash receipts and payments over a period",
                  "Assets at one date",
                  "Total debts only",
                ],
                1,
              ),
              "Cash receipts and payments over a period",
              ["It tracks actual cash movement."],
            ),
            q1(
              "bs11a-wc-02",
              "foundation",
              "Buying a new delivery van is classified as a cash flow from:",
              mcq(
                ["Operating activities", "Investing activities", "Financing activities", "Trading activities"],
                1,
              ),
              "Investing activities",
              ["Buying a long-term asset is an investing flow."],
            ),
            q1(
              "bs11a-wc-03",
              "foundation",
              "Receiving a bank loan appears in the cash flow statement under:",
              mcq(
                ["Operating activities", "Investing activities", "Financing activities", "Production activities"],
                2,
              ),
              "Financing activities",
              ["Money from lenders is financing."],
            ),
            q1(
              "bs11a-wc-04",
              "foundation",
              "Paying suppliers for stock purchased is a cash flow from:",
              mcq(
                ["Operating activities", "Investing activities", "Financing activities", "Capital activities"],
                0,
              ),
              "Operating activities",
              ["Supplier payments are part of day-to-day trading."],
            ),
            q1(
              "bs11a-wc-05",
              "foundation",
              "Define working capital.",
              text([
                "current assets minus current liabilities",
                "cash plus inventory minus debts",
                "the capital invested in the business",
              ]),
              "Current assets minus current liabilities",
              ["Working capital funds day-to-day operations."],
            ),
            q1(
              "bs11a-wc-06",
              "foundation",
              "Positive working capital means:",
              mcq(
                [
                  "The business is making a loss",
                  "Current assets exceed current liabilities",
                  "Debts exceed assets",
                  "The owner has withdrawn capital",
                ],
                1,
              ),
              "Current assets exceed current liabilities",
              ["It means the firm can meet short-term obligations."],
            ),
            q1(
              "bs11a-wc-07",
              "foundation",
              "A firm has current assets of KSh 500,000 and current liabilities of KSh 300,000. Calculate its working capital.",
              num(200000, "KSh"),
              "KSh 200,000",
              ["Working capital = 500,000 - 300,000 = KSh 200,000."],
            ),
            q1(
              "bs11a-wc-08",
              "foundation",
              "The main purpose of a cash flow forecast is to:",
              mcq(
                [
                  "Calculate tax payable",
                  "Plan future cash needs and avoid shortages",
                  "Price products",
                  "Hire new staff",
                ],
                1,
              ),
              "Plan future cash needs and avoid shortages",
              ["Forecasting lets managers act before cash runs out."],
            ),
            q1(
              "bs11a-wc-09",
              "foundation",
              "Name two situations that can cause negative cash flow even in a profitable business.",
              text([
                "slow collection from credit customers and large stock purchases",
                "credit sales not yet paid for and overstocking inventory",
                "buying machinery and paying dividends",
              ]),
              "Slow collection of credit sales and holding too much stock",
              ["Profit is earned before cash arrives."],
            ),
            q1(
              "bs11a-wc-10",
              "standard",
              "Paying dividends to shareholders is classified as a cash flow from:",
              mcq(
                ["Operating activities", "Investing activities", "Financing activities", "Trading activities"],
                2,
              ),
              "Financing activities",
              ["Dividends are distributions to owners — financing."],
            ),
            q1(
              "bs11a-wc-11",
              "standard",
              "Current assets are KSh 800,000 and current liabilities are KSh 450,000. Calculate working capital.",
              num(350000, "KSh"),
              "KSh 350,000",
              ["Working capital = 800,000 - 450,000 = KSh 350,000."],
            ),
            q1(
              "bs11a-wc-12",
              "standard",
              "Explain why a profitable business may still need an overdraft.",
              text([
                "sales on credit delay cash receipts while bills must be paid now, creating a temporary gap filled by the overdraft",
                "profit is not cash; timing differences require short-term borrowing",
              ]),
              "Credit sales delay cash while payments are due now, creating a temporary gap",
              ["Overdrafts bridge short-term cash timing gaps."],
            ),
            q1(
              "bs11a-wc-13",
              "standard",
              "A retailer holds far more stock than it sells each month. What is the main cash-flow consequence?",
              mcq(
                [
                  "Cash is tied up in inventory that could be used elsewhere",
                  "Sales will automatically rise",
                  "Debts will disappear",
                  "Tax will increase",
                ],
                0,
              ),
              "Cash is tied up in inventory that could be used elsewhere",
              ["Excess stock immobilises working capital."],
            ),
            q1(
              "bs11a-wc-14",
              "standard",
              "List three ways a business can improve its cash flow.",
              text([
                "collect debts faster, control inventory levels, negotiate longer supplier credit",
                "speed up collection, reduce stock, extend payment terms with suppliers",
                "offer early-payment discounts, tighten credit control, cut unnecessary expenses",
              ]),
              "Collect debts faster, control stock levels and negotiate longer supplier credit",
              ["Any three reasonable liquidity measures."],
            ),
            bq({
              key: "bs11a-wc-15",
              difficulty: "standard",
              prompt:
                "Classify each transaction as operating, investing or financing cash flow: (a) cash received from a customer, (b) purchase of a machine, (c) repayment of a bank loan.",
              answer: text([
                "operating; investing; financing",
                "(a) operating (b) investing (c) financing",
              ]),
              finalAnswer:
                "(a) Operating, (b) Investing, (c) Financing",
              steps: [
                [
                  "Customer receipt = trading cash flow; machine = long-term asset; loan repayment = lender flow.",
                  "Match each to its activity.",
                  "B1",
                ],
                [
                  "Operating; Investing; Financing.",
                  "Give all three classifications.",
                  "A1",
                ],
              ],
              notes: ["Award one mark per correct classification."],
            }),
            q1(
              "bs11a-wc-16",
              "standard",
              "If the average number of days customers take to pay (debtor days) rises, it means:",
              mcq(
                [
                  "Customers are paying faster",
                  "Customers are paying more slowly, tying up cash",
                  "Sales have stopped",
                  "Prices have fallen",
                ],
                1,
              ),
              "Customers are paying more slowly, tying up cash",
              ["Longer debtor days weaken liquidity."],
            ),
            q1(
              "bs11a-wc-17",
              "standard",
              "Safety stock is held mainly to:",
              mcq(
                [
                  "Increase selling price",
                  "Avoid stock-outs when demand rises unexpectedly",
                  "Reduce supplier prices",
                  "Replace fixed assets",
                ],
                1,
              ),
              "Avoid stock-outs when demand rises unexpectedly",
              ["A buffer stock protects against demand and supply uncertainty."],
            ),
            q1(
              "bs11a-wc-18",
              "standard",
              "Current assets are KSh 600,000 and current liabilities are KSh 400,000. Calculate the current ratio.",
              num(1.5),
              "1.5",
              ["Current ratio = 600,000 / 400,000 = 1.5."],
            ),
            q1(
              "bs11a-wc-19",
              "standard",
              "A bank overdraft is most suitable for financing:",
              mcq(
                [
                  "Buying a factory",
                  "Short-term cash gaps in day-to-day trading",
                  "Paying shareholders",
                  "Long-term expansion",
                ],
                1,
              ),
              "Short-term cash gaps in day-to-day trading",
              ["Overdrafts are flexible short-term borrowing."],
            ),
            q1(
              "bs11a-wc-20",
              "standard",
              "Explain what a cash budget does for a business.",
              text([
                "estimates expected cash receipts and payments to show when cash may run short",
                "forecasts cash inflows and outflows so shortages can be planned for",
              ]),
              "It forecasts cash receipts and payments to reveal future shortages",
              ["A budget turns expected flows into a plan."],
            ),
            q1(
              "bs11a-wc-21",
              "advanced",
              "A firm reports rising profits but its bank balance keeps falling. The most likely cause is:",
              mcq(
                [
                  "Sales are falling",
                  "Profits are earned on credit while cash collections lag behind payments",
                  "Expenses are zero",
                  "The accountant is wrong",
                ],
                1,
              ),
              "Profits are earned on credit while cash collections lag behind payments",
              ["Timing differences between profit and cash explain the gap."],
            ),
            bq({
              key: "bs11a-wc-22",
              difficulty: "advanced",
              prompt:
                "A business has current assets of KSh 450,000 and current liabilities of KSh 600,000. Calculate working capital, state what it means, and suggest one remedy.",
              answer: text([
                "working capital is negative KSh 150,000; the firm cannot meet short-term debts; remedy: collect debtors faster or reduce stock",
              ]),
              finalAnswer:
                "Working capital = -KSh 150,000 (negative); improve by faster debt collection or lower stock levels",
              steps: [
                [
                  "Working capital = 450,000 - 600,000 = -KSh 150,000.",
                  "Current assets minus current liabilities.",
                  "M1",
                ],
                [
                  "Negative working capital means short-term obligations exceed short-term resources; collect debts faster or cut stock.",
                  "Interpret and remedy.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-wc-23",
              "advanced",
              "Explain the trade-off a retailer faces when deciding how much stock to hold.",
              text([
                "more stock reduces stock-outs and may raise sales but ties up cash and storage costs; less stock frees cash but risks lost sales",
                "holding stock balances availability against the cost of tied-up cash and storage",
              ]),
              "More stock avoids lost sales but ties up cash; less stock frees cash but risks stock-outs",
              ["Inventory decisions balance availability against liquidity."],
            ),
            q1(
              "bs11a-wc-24",
              "advanced",
              "Which action would most quickly improve a firm's cash position?",
              mcq(
                [
                  "Buy a bigger warehouse",
                  "Offer customers a discount for paying before the due date",
                  "Hire more staff",
                  "Increase credit periods",
                ],
                1,
              ),
              "Offer customers a discount for paying before the due date",
              ["Early-payment discounts speed up cash collection directly."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "operations-management",
      title: "Operations Management",
      description:
        "Manage the transformation of inputs into outputs, choose production methods, and control inventory and quality.",
      concepts: [
        makeConcept({
          slug: "production-and-operations-process",
          title: "Production and operations process",
          summary:
            "Explain operations management, the factors of production, types of production methods and the production process.",
          lesson: {
            objectives: [
              "Define operations management",
              "Identify the factors of production transformed",
              "Compare job, batch, mass and continuous production",
              "Describe stages of the production process",
            ],
            explanation: [
              "Operations management is the part of management that plans, organises, directs and controls the transformation of inputs (land, labour, capital and enterprise) into outputs — goods or services — that customers want.",
              "Every business is an operation. A factory transforms raw materials into products; a hospital transforms labour and equipment into health services; a restaurant transforms ingredients into meals. Product operations make tangible goods; service operations deliver intangible services.",
              "The method of production depends on volume and variety. Job production makes one or a few customised items (a tailored suit). Batch production makes medium runs of similar items (a bakery's daily loaves). Mass production makes large quantities of identical items on assembly lines (bottled drinks). Continuous production runs non-stop (oil refining, sugar milling).",
              "The production process follows stages: identifying customer needs, designing the product, planning production, organising resources, producing, inspecting quality, storing and distributing. Efficient operations keep costs low, quality high and delivery on time — key competitive advantages for Kenyan firms.",
            ],
            keyFacts: [
              {
                title: "Operations management",
                statement:
                  "Managing the transformation of inputs into outputs.",
              },
              {
                title: "Job production",
                statement: "One-off, fully customised items.",
              },
              {
                title: "Batch production",
                statement: "Medium runs of similar items.",
              },
              {
                title: "Mass production",
                statement: "Large volumes of identical items.",
              },
            ],
            workedExample: {
              problem:
                "A furniture maker builds one custom table per customer order, while a bottle plant fills thousands of identical bottles daily. Name each production method.",
              steps: [
                "Custom tables, one at a time = job production.",
                "Thousands of identical bottles = mass (continuous) production.",
              ],
              answer: "Job production and mass/continuous production",
            },
            commonMistakes: [
              "Thinking operations management applies only to factories — services are operations too",
              "Confusing batch (medium runs) with job (one-off) production",
              "Believing mass production always means higher quality — it means identical items",
            ],
            realLifeLink:
              "Kenya's tea factories use continuous production to process leaves around the clock during the season, while tailors along Biashara Street use job production for custom outfits.",
            diagrams: [productionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Operations management",
              statement:
                "Planning, organising, directing and controlling the transformation of inputs into outputs.",
            },
            {
              kind: "definition",
              title: "Factors of production",
              statement: "Land, labour, capital and enterprise.",
            },
            {
              kind: "principle",
              title: "Volume versus variety",
              statement:
                "High volume with low variety suits mass production; low volume with high variety suits job production.",
            },
          ],
          questions: [
            q1(
              "bs11a-op-01",
              "foundation",
              "Operations management is concerned with:",
              mcq(
                [
                  "Only selling products",
                  "Transforming inputs into outputs customers want",
                  "Only hiring staff",
                  "Setting tax rates",
                ],
                1,
              ),
              "Transforming inputs into outputs customers want",
              ["It manages the production or service process."],
            ),
            q1(
              "bs11a-op-02",
              "foundation",
              "A tailor sewing one custom suit per customer is using:",
              mcq(
                ["Mass production", "Batch production", "Job production", "Continuous production"],
                2,
              ),
              "Job production",
              ["One-off customised items = job production."],
            ),
            q1(
              "bs11a-op-03",
              "foundation",
              "An assembly line producing thousands of identical bottles uses:",
              mcq(
                ["Job production", "Batch production", "Mass production", "Craft production"],
                2,
              ),
              "Mass production",
              ["Large volumes of identical items = mass production."],
            ),
            q1(
              "bs11a-op-04",
              "foundation",
              "A bakery baking 200 loaves of the same bread each morning is using:",
              mcq(
                ["Job production", "Batch production", "Continuous production", "Service production"],
                1,
              ),
              "Batch production",
              ["Medium runs of similar items = batch production."],
            ),
            q1(
              "bs11a-op-05",
              "foundation",
              "Define operations management.",
              text([
                "managing the transformation of inputs into goods or services",
                "planning and controlling the production of outputs from inputs",
                "the process of turning resources into products customers want",
              ]),
              "Managing the transformation of inputs into goods or services",
              ["Operations convert factors of production into outputs."],
            ),
            q1(
              "bs11a-op-06",
              "foundation",
              "Which set lists the factors of production transformed by operations management?",
              mcq(
                [
                  "Money, machines, markets, managers",
                  "Land, labour, capital, enterprise",
                  "Raw materials, finished goods, waste, profit",
                  "Sales, stock, staff, suppliers",
                ],
                1,
              ),
              "Land, labour, capital, enterprise",
              ["These are the classic factors of production."],
            ),
            q1(
              "bs11a-op-07",
              "foundation",
              "A hospital is an example of a:",
              mcq(
                ["Product operation", "Service operation", "Manufacturing operation", "Agricultural operation"],
                1,
              ),
              "Service operation",
              ["Hospitals deliver intangible services, not physical goods."],
            ),
            q1(
              "bs11a-op-08",
              "foundation",
              "A furniture factory making wooden chairs is an example of a:",
              mcq(
                ["Service operation", "Product operation", "Trading operation", "Financial operation"],
                1,
              ),
              "Product operation",
              ["It produces tangible goods."],
            ),
            q1(
              "bs11a-op-09",
              "foundation",
              "Name the three main methods of production taught in business studies.",
              text([
                "job, batch and mass production",
                "job production, batch production, mass production",
                "craft, factory and service production",
              ]),
              "Job, batch and mass production",
              ["Volume and variety determine the method."],
            ),
            q1(
              "bs11a-op-10",
              "standard",
              "A company needs 50 school uniforms of the same design for a school. The most suitable production method is:",
              mcq(
                ["Job production", "Batch production", "Continuous production", "No production"],
                1,
              ),
              "Batch production",
              ["A medium run of identical items suits batch production."],
            ),
            q1(
              "bs11a-op-11",
              "standard",
              "A car manufacturer producing 500 identical cars daily on a moving line uses:",
              mcq(
                ["Job production", "Batch production", "Mass production", "Service production"],
                2,
              ),
              "Mass production",
              ["Very high volume of identical items = mass production."],
            ),
            q1(
              "bs11a-op-12",
              "standard",
              "Explain the difference between job production and batch production.",
              text([
                "job production makes one-off customised items; batch production makes medium runs of similar items",
                "job = single custom item; batch = a group of similar items made together",
              ]),
              "Job makes one-off customised items; batch makes medium runs of similar items",
              ["Quantity and variety differ."],
            ),
            q1(
              "bs11a-op-13",
              "standard",
              "Mass production can lower unit costs mainly because of:",
              mcq(
                [
                  "Higher prices charged",
                  "Division of labour and economies of scale",
                  "More defects produced",
                  "Slower machines",
                ],
                1,
              ),
              "Division of labour and economies of scale",
              ["Specialisation and large volumes spread fixed costs."],
            ),
            q1(
              "bs11a-op-14",
              "standard",
              "Explain why quality control is needed during production.",
              text([
                "to ensure products meet required standards, reduce defects and protect the firm's reputation",
                "checking quality prevents faulty goods reaching customers and reduces waste",
              ]),
              "It ensures products meet standards, reduces defects and protects reputation",
              ["Quality control protects customers and the brand."],
            ),
            bq({
              key: "bs11a-op-15",
              difficulty: "standard",
              prompt:
                "A company receives three orders: (a) one handmade wedding cake, (b) 300 identical T-shirts for a school, (c) a continuous flow of refined sugar. Match each to job, batch or mass/continuous production.",
              answer: text([
                "a = job; b = batch; c = continuous/mass",
                "job, batch, continuous respectively",
              ]),
              finalAnswer: "(a) Job, (b) Batch, (c) Continuous/mass",
              steps: [
                [
                  "Wedding cake = one-off custom; T-shirts = medium run; sugar = non-stop flow.",
                  "Match volume and variety to method.",
                  "B1",
                ],
                [
                  "Job; batch; continuous (or mass).",
                  "Give all three matches.",
                  "A1",
                ],
              ],
              notes: ["Award marks for correct matching."],
            }),
            q1(
              "bs11a-op-16",
              "standard",
              "Standardisation in mass production means:",
              mcq(
                [
                  "Every product is different",
                  "Parts and processes are made identical so they fit together easily",
                  "Prices change daily",
                  "Workers choose tasks freely",
                ],
                1,
              ),
              "Parts and processes are made identical so they fit together easily",
              ["Interchangeable parts enable assembly lines."],
            ),
            q1(
              "bs11a-op-17",
              "standard",
              "Planning is important in operations because it:",
              mcq(
                [
                  "Eliminates all risk",
                  "Decides what to produce, how much and when before production starts",
                  "Replaces workers",
                  "Sets government policy",
                ],
                1,
              ),
              "Decides what to produce, how much and when before production starts",
              ["Planning coordinates resources and schedules work."],
            ),
            q1(
              "bs11a-op-18",
              "standard",
              "A bottleneck in production is:",
              mcq(
                [
                  "The fastest stage of production",
                  "The slowest stage that limits overall output",
                  "The cheapest machine",
                  "The sales department",
                ],
                1,
              ),
              "The slowest stage that limits overall output",
              ["Output cannot exceed the capacity of the bottleneck."],
            ),
            q1(
              "bs11a-op-19",
              "standard",
              "How does operations management differ from marketing?",
              text([
                "operations manages transforming inputs into outputs; marketing focuses on customer needs and selling",
                "operations is about production efficiency; marketing is about demand and promotion",
              ]),
              "Operations manages production of outputs; marketing manages customer needs and selling",
              ["One makes the product, the other sells it."],
            ),
            q1(
              "bs11a-op-20",
              "advanced",
              "A firm switches from job production to mass production. Which outcome is most likely?",
              mcq(
                [
                  "Unit cost rises and variety increases",
                  "Unit cost falls but products become less customised",
                  "Quality always improves",
                  "Output becomes impossible",
                ],
                1,
              ),
              "Unit cost falls but products become less customised",
              ["Economies of scale trade flexibility for lower cost."],
            ),
            q1(
              "bs11a-op-21",
              "advanced",
              "Discuss when batch production is the best choice for a business.",
              text([
                "when demand is moderate and products have some variety but repeat orders exist, e.g. uniforms or baked goods",
                "batch suits moderate volumes of similar items where full customisation is not needed",
              ]),
              "Batch suits moderate volumes of similar products with some variety",
              ["Balance between flexibility and efficiency."],
            ),
            bq({
              key: "bs11a-op-22",
              difficulty: "advanced",
              prompt:
                "A school wants 500 identical exercise books printed, a carpenter receives one order for a custom bookshelf, and a dairy processes milk into packets all day. Recommend a production method for each and justify your choices.",
              answer: text([
                "books = mass production (high volume identical); bookshelf = job production (one-off custom); dairy = continuous production (non-stop flow)",
              ]),
              finalAnswer:
                "Books: mass; bookshelf: job; dairy: continuous — matching method to volume and variety",
              steps: [
                [
                  "Books: high volume, identical = mass. Bookshelf: single custom item = job.",
                  "Match first two.",
                  "M1",
                ],
                [
                  "Dairy: non-stop processing = continuous production.",
                  "Match third.",
                  "M1",
                ],
                [
                  "Justification: volume and variety determine the method.",
                  "Explain the principle.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-op-23",
              "advanced",
              "Explain how technology such as computer-aided design and manufacturing (CAD/CAM) improves operations.",
              text([
                "it speeds design and production, improves accuracy and consistency, and reduces waste and labour costs",
                "CAD/CAM increases precision, reduces errors and lowers unit costs",
              ]),
              "CAD/CAM improves precision, speed and consistency while cutting costs",
              ["Automation enhances efficiency and quality."],
            ),
            q1(
              "bs11a-op-24",
              "advanced",
              "Which of the following is the output of a product operation?",
              mcq(
                ["Medical advice", "A wooden table", "Banking services", "Hairdressing"],
                1,
              ),
              "A wooden table",
              ["Product operations produce tangible goods."],
            ),
          ],
        }),
        makeConcept({
          slug: "inventory-and-quality-control",
          title: "Inventory and quality control",
          summary:
            "Control stock levels and valuation methods, and apply quality control techniques in production.",
          lesson: {
            objectives: [
              "Explain why businesses hold inventory",
              "Describe stock control methods and valuation",
              "Explain quality control and its importance",
            ],
            explanation: [
              "Inventory is stock held for production or sale. Businesses hold stock to avoid stock-outs, benefit from bulk-buying discounts, smooth production when supplies fluctuate and meet sudden demand. But excess stock ties up cash, needs storage space and may spoil or become obsolete.",
              "Stock control balances availability against cost. The reorder level is the stock quantity at which new orders must be placed; safety stock is the buffer kept for unexpected demand. Stocktaking physically counts stock to verify records and detect losses.",
              "Stock valuation methods include FIFO (first in, first out), LIFO (last in, first out) and average cost. In times of rising prices, FIFO reports older cheaper costs as cost of sales, giving higher reported profit; LIFO reports recent higher costs, lowering reported profit.",
              "Quality control ensures products meet required standards through inspection, sampling, testing and corrective action. Total Quality Management (TQM) makes quality everyone's responsibility through continuous improvement using the PDCA cycle: Plan, Do, Check, Act. Good quality reduces waste, builds customer trust and protects the brand.",
            ],
            keyFacts: [
              {
                title: "Inventory",
                statement: "Stock held for production or resale.",
              },
              {
                title: "Reorder level",
                statement: "Stock level that triggers a new purchase order.",
              },
              {
                title: "FIFO",
                statement: "First in, first out — oldest stock issued first.",
              },
              {
                title: "TQM",
                statement: "Total Quality Management — everyone owns quality.",
              },
            ],
            workedExample: {
              problem:
                "A shop buys 10 units at KSh 100 each, then 10 more at KSh 120 each, and sells 15 units. Calculate cost of sales using FIFO.",
              steps: [
                "FIFO issues oldest stock first: 10 units at KSh 100.",
                "Remaining 5 units at KSh 120 = KSh 600.",
                "Cost of sales = 1,000 + 600 = KSh 1,600.",
              ],
              answer: "KSh 1,600",
            },
            commonMistakes: [
              "Confusing FIFO (oldest out) with LIFO (newest out)",
              "Thinking more stock is always safer — excess stock wastes cash",
              "Believing quality control is only inspection at the end",
            ],
            realLifeLink:
              "Supermarkets use barcodes and stocktaking software to track inventory in real time, while Kenyan tea factories run lab tests on every batch before packing.",
            diagrams: [qualityRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Inventory",
              statement: "Stock of materials or goods held for production or sale.",
            },
            {
              kind: "principle",
              title: "Stock balance",
              statement:
                "Hold enough stock to meet demand without tying up excessive cash.",
            },
            {
              kind: "definition",
              title: "Quality control",
              statement:
                "Checking that products meet required standards.",
            },
          ],
          questions: [
            q1(
              "bs11a-inv-01",
              "foundation",
              "Inventory refers to:",
              mcq(
                [
                  "Money in the bank",
                  "Stock held for production or sale",
                  "Machinery and buildings",
                  "Staff salaries",
                ],
                1,
              ),
              "Stock held for production or sale",
              ["Inventory is the firm's stock."],
            ),
            q1(
              "bs11a-inv-02",
              "foundation",
              "FIFO stands for:",
              mcq(
                ["Fast in, fast out", "First in, first out", "Final input, final output", "Free issue, free order"],
                1,
              ),
              "First in, first out",
              ["Oldest stock is issued first."],
            ),
            q1(
              "bs11a-inv-03",
              "foundation",
              "LIFO stands for:",
              mcq(
                ["Last in, last out", "Last in, first out", "Low input, high output", "Long inventory, fast order"],
                1,
              ),
              "Last in, first out",
              ["Newest stock is issued first."],
            ),
            q1(
              "bs11a-inv-04",
              "foundation",
              "Stocktaking is:",
              mcq(
                [
                  "Ordering new stock",
                  "Physically counting stock to verify records",
                  "Selling old stock",
                  "Valuing fixed assets",
                ],
                1,
              ),
              "Physically counting stock to verify records",
              ["It checks that recorded stock matches reality."],
            ),
            q1(
              "bs11a-inv-05",
              "foundation",
              "The reorder level is:",
              mcq(
                [
                  "The maximum stock allowed",
                  "The stock quantity at which a new order must be placed",
                  "The price at which stock is sold",
                  "The total value of all stock",
                ],
                1,
              ),
              "The stock quantity at which a new order must be placed",
              ["Ordering at the reorder level prevents stock-outs."],
            ),
            q1(
              "bs11a-inv-06",
              "foundation",
              "A main reason businesses hold inventory is to:",
              mcq(
                [
                  "Avoid stock-outs and smooth production",
                  "Increase the selling price",
                  "Reduce the number of workers",
                  "Avoid paying tax",
                ],
                0,
              ),
              "Avoid stock-outs and smooth production",
              ["Stock buffers against uncertain supply and demand."],
            ),
            q1(
              "bs11a-inv-07",
              "foundation",
              "Safety stock is:",
              mcq(
                [
                  "Stock kept for emergencies only",
                  "Extra stock held as a buffer against unexpected demand",
                  "Stock that is damaged",
                  "Stock sold at a discount",
                ],
                1,
              ),
              "Extra stock held as a buffer against unexpected demand",
              ["It protects against supply or demand surprises."],
            ),
            q1(
              "bs11a-inv-08",
              "foundation",
              "Name two disadvantages of holding too much inventory.",
              text([
                "cash is tied up and storage costs rise; stock may spoil or become obsolete",
                "it immobilises working capital and risks waste and storage costs",
                "high storage costs and possible obsolescence or spoilage",
              ]),
              "Cash is tied up, storage costs rise and stock may spoil or become obsolete",
              ["Any two reasonable disadvantages."],
            ),
            q1(
              "bs11a-inv-09",
              "foundation",
              "Quality control means:",
              mcq(
                [
                  "Selling at low prices",
                  "Ensuring products meet required standards",
                  "Hiring more workers",
                  "Buying cheaper materials",
                ],
                1,
              ),
              "Ensuring products meet required standards",
              ["It checks and corrects quality during production."],
            ),
            q1(
              "bs11a-inv-10",
              "standard",
              "When prices are rising, FIFO valuation usually reports:",
              mcq(
                [
                  "Lower profit than LIFO",
                  "Higher profit than LIFO because older cheaper stock is issued first",
                  "The same profit as LIFO always",
                  "No cost of sales",
                ],
                1,
              ),
              "Higher profit than LIFO because older cheaper stock is issued first",
              ["FIFO uses older, cheaper costs for goods sold."],
            ),
            q1(
              "bs11a-inv-11",
              "standard",
              "A firm buys 10 units at KSh 100 each and 10 units at KSh 120 each, then sells 15 units. Using FIFO, calculate cost of sales.",
              num(1600, "KSh"),
              "KSh 1,600",
              ["10 x 100 = 1,000 plus 5 x 120 = 600; total KSh 1,600."],
            ),
            q1(
              "bs11a-inv-12",
              "standard",
              "Explain how LIFO affects reported profit during inflation.",
              text([
                "LIFO issues newest (most expensive) stock first, so cost of sales is higher and reported profit is lower",
                "LIFO uses recent higher prices as cost of sales, reducing reported profit",
              ]),
              "LIFO uses recent higher prices as cost of sales, reducing reported profit",
              ["Valuation method changes reported profit."],
            ),
            q1(
              "bs11a-inv-13",
              "standard",
              "100% inspection differs from sampling in that:",
              mcq(
                [
                  "Sampling checks every unit",
                  "100% inspection checks every unit while sampling checks only a representative portion",
                  "They are identical methods",
                  "Sampling is only for finished goods",
                ],
                1,
              ),
              "100% inspection checks every unit while sampling checks only a representative portion",
              ["Sampling is faster and cheaper but less thorough."],
            ),
            q1(
              "bs11a-inv-14",
              "standard",
              "Explain what Total Quality Management (TQM) means.",
              text([
                "an approach where every employee is responsible for quality and the firm continuously improves",
                "quality is everyone's responsibility through continuous improvement",
              ]),
              "Quality is everyone's responsibility through continuous improvement",
              ["TQM embeds quality in the whole organisation."],
            ),
            bq({
              key: "bs11a-inv-15",
              difficulty: "standard",
              prompt:
                "A firm buys 100 units at KSh 10 each and another 100 units at KSh 14 each. Using average cost, calculate the average cost per unit and the cost of sales for 150 units sold.",
              answer: num(1800, "KSh"),
              finalAnswer:
                "Average cost KSh 12 per unit; cost of sales KSh 1,800",
              steps: [
                [
                  "Total cost = (100 x 10) + (100 x 14) = KSh 2,400; average = 2,400 / 200 = KSh 12.",
                  "Compute average cost per unit.",
                  "M1",
                ],
                [
                  "Cost of sales = 150 x 12 = KSh 1,800.",
                  "Multiply average cost by units sold.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-inv-16",
              "standard",
              "The defect rate is calculated as:",
              mcq(
                [
                  "Total units / defective units",
                  "Defective units / total units x 100",
                  "Total units x defective units",
                  "Defective units / sales x 100",
                ],
                1,
              ),
              "Defective units / total units x 100",
              ["It expresses defects as a percentage."],
            ),
            q1(
              "bs11a-inv-17",
              "standard",
              "Name two examples of the cost of poor quality.",
              text([
                "wasted materials and returned goods; loss of customer trust and rework costs",
                "rework, returns, refunds and damaged reputation",
                "waste, scrap, customer complaints and lost sales",
              ]),
              "Wasted materials, returns, rework costs and lost customer trust",
              ["Any two reasonable costs of poor quality."],
            ),
            q1(
              "bs11a-inv-18",
              "standard",
              "Out of 200 units produced, 10 are defective. Calculate the defect rate.",
              num(5, "%"),
              "5%",
              ["Defect rate = 10 / 200 x 100 = 5%."],
            ),
            q1(
              "bs11a-inv-19",
              "standard",
              "Stocktaking helps a business to:",
              mcq(
                [
                  "Increase selling prices",
                  "Detect losses, errors and obsolescence in recorded stock",
                  "Avoid all purchases",
                  "Replace suppliers",
                ],
                1,
              ),
              "Detect losses, errors and obsolescence in recorded stock",
              ["Physical counts reconcile records with reality."],
            ),
            q1(
              "bs11a-inv-20",
              "advanced",
              "A retailer suffers frequent stock-outs of fast-moving goods but also has slow-moving items piling up. The best inventory policy is to:",
              mcq(
                [
                  "Order everything in huge quantities",
                  "Use different reorder levels for different items based on demand",
                  "Stop all stock control",
                  "Only stock slow-moving items",
                ],
                1,
              ),
              "Use different reorder levels for different items based on demand",
              ["ABC analysis style thinking matches stock policy to demand."],
            ),
            q1(
              "bs11a-inv-21",
              "advanced",
              "Explain the trade-off between ordering costs and holding costs in inventory management.",
              text([
                "ordering frequently raises ordering costs but lowers holding costs; ordering rarely does the opposite — the best order size balances both",
                "small frequent orders cost more to place but need less storage; large rare orders save ordering costs but tie up cash",
              ]),
              "Ordering frequency trades ordering costs against holding costs",
              ["Economic order quantity balances the two."],
            ),
            bq({
              key: "bs11a-inv-22",
              difficulty: "advanced",
              prompt:
                "A distributor wants to reduce cash tied up in stock without risking stock-outs. Suggest three practical steps and explain how each helps.",
              answer: text([
                "set accurate reorder levels from demand data; run stocktakes to remove dead stock; negotiate shorter lead times with suppliers",
              ]),
              finalAnswer:
                "Accurate reorder levels, remove dead stock and shorter supplier lead times reduce tied-up cash safely",
              steps: [
                [
                  "Any two: reorder levels, dead-stock clearance, shorter lead times, ABC analysis.",
                  "Suggest practical steps.",
                  "M1",
                ],
                [
                  "Each step must explain how it frees cash without stock-out risk.",
                  "Link step to benefit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-inv-23",
              "advanced",
              "How does effective quality control benefit a business in the long run?",
              text([
                "it builds customer trust and brand reputation, reduces returns and rework, and lowers long-term costs",
                "consistent quality earns customer loyalty and reduces waste and complaints",
              ]),
              "It builds trust, reduces waste and returns, and protects the brand",
              ["Quality is an investment, not just a cost."],
            ),
            q1(
              "bs11a-inv-24",
              "advanced",
              "PDCA in quality management stands for:",
              mcq(
                ["Produce, Deliver, Control, Analyse",
                 "Plan, Do, Check, Act",
                 "Price, Demand, Cost, Analyse",
                 "Produce, Distribute, Count, Adjust"],
                1,
              ),
              "Plan, Do, Check, Act",
              ["A continuous improvement cycle."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "people-and-international-trade",
      title: "People and International Trade",
      description:
        "Manage human resources through staffing, training, remuneration and motivation, and understand international trade.",
      concepts: [
        makeConcept({
          slug: "human-resource-management",
          title: "Human resource management",
          summary:
            "Describe HRM functions: staffing, training, remuneration, performance appraisal and motivation.",
          lesson: {
            objectives: [
              "Define human resource management and its functions",
              "Describe the recruitment and selection process",
              "Explain training, remuneration and motivation",
            ],
            explanation: [
              "Human resource management (HRM) is the management of an organisation's people to achieve its goals. Its functions include staffing (recruitment and selection), training and development, remuneration, performance appraisal, industrial relations and ensuring a safe, motivating work environment.",
              "Recruitment attracts applicants for a vacancy — through advertising, agencies, referrals or internal notices. Selection chooses the best candidate through shortlisting, interviews, tests and reference checks. Induction then introduces the new employee to the organisation's culture, rules and systems.",
              "Training develops employees' skills — through induction, on-the-job training (learning while working) or off-the-job training (courses and workshops). Remuneration is the pay and benefits employees receive: salaries for monthly-paid staff, wages for hourly or daily workers, plus fringe benefits like medical cover and pension.",
              "Motivation drives employees to work willingly and well. Maslow's hierarchy says people seek physiological needs first, then safety, social belonging, esteem and finally self-actualisation. Herzberg identified motivators (achievement, recognition, growth) versus hygiene factors (pay, conditions). Performance appraisal assesses work against standards to guide pay, promotion and development.",
            ],
            keyFacts: [
              {
                title: "HRM",
                statement:
                  "Managing people to achieve organisational goals.",
              },
              {
                title: "Recruitment vs selection",
                statement: "Recruitment attracts; selection chooses.",
              },
              {
                title: "Remuneration",
                statement: "Pay and benefits: salary, wages, fringe benefits.",
              },
              {
                title: "Motivation",
                statement: "The drive that makes people work willingly.",
              },
            ],
            workedExample: {
              problem:
                "A bank wants to fill a teller position. Outline the steps from identifying the need to training the new hire.",
              steps: [
                "Identify the vacancy, advertise and receive applications.",
                "Shortlist, interview and select the best candidate.",
                "Induct and train the new teller.",
              ],
              answer:
                "Identify need, advertise, apply, shortlist, interview, select, induct and train",
            },
            commonMistakes: [
              "Confusing recruitment (attracting) with selection (choosing)",
              "Thinking pay alone motivates — Herzberg shows growth and recognition matter",
              "Believing training is only for new staff — all employees need development",
            ],
            realLifeLink:
              "Kenyan companies like Safaricom run graduate programmes and continuous training to keep staff skilled in a fast-changing telecoms industry.",
            diagrams: [hrFlow, motivationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "HRM",
              statement: "Managing an organisation's people to achieve its goals.",
            },
            {
              kind: "definition",
              title: "Remuneration",
              statement: "All pay and benefits received by employees.",
            },
            {
              kind: "principle",
              title: "Motivation",
              statement:
                "Employees perform better when their needs and growth are addressed.",
            },
          ],
          questions: [
            q1(
              "bs11a-hr-01",
              "foundation",
              "Human resource management is:",
              mcq(
                [
                  "Managing money and machines only",
                  "Managing people to achieve organisational goals",
                  "Selling products to customers",
                  "Keeping financial records",
                ],
                1,
              ),
              "Managing people to achieve organisational goals",
              ["HRM covers staffing, training, pay and motivation."],
            ),
            q1(
              "bs11a-hr-02",
              "foundation",
              "Recruitment differs from selection because recruitment:",
              mcq(
                [
                  "Chooses the best candidate",
                  "Attracts a pool of applicants for a vacancy",
                  "Trains new employees",
                  "Sets salaries",
                ],
                1,
              ),
              "Attracts a pool of applicants for a vacancy",
              ["Recruitment widens the field; selection narrows it."],
            ),
            q1(
              "bs11a-hr-03",
              "foundation",
              "Induction training is given to new employees to:",
              mcq(
                [
                  "Prepare them for promotion",
                  "Introduce them to the organisation, its rules and systems",
                  "Replace experienced staff",
                  "Reduce their pay",
                ],
                1,
              ),
              "Introduce them to the organisation, its rules and systems",
              ["Induction is the first stage of training."],
            ),
            q1(
              "bs11a-hr-04",
              "foundation",
              "A monthly fixed payment to an employee is called a:",
              mcq(
                ["Wage", "Salary", "Bonus", "Commission"],
                1,
              ),
              "Salary",
              ["Salaries are fixed monthly pay; wages are hourly or daily."],
            ),
            q1(
              "bs11a-hr-05",
              "foundation",
              "Define human resource management.",
              text([
                "the management of an organisation's people to achieve its goals",
                "managing staff through staffing, training, pay and motivation",
                "the function that recruits, trains and motivates employees",
              ]),
              "Managing an organisation's people to achieve its goals",
              ["HRM covers all people-management functions."],
            ),
            q1(
              "bs11a-hr-06",
              "foundation",
              "Performance appraisal is:",
              mcq(
                [
                  "Hiring new staff",
                  "Assessing an employee's work against set standards",
                  "Paying salaries",
                  "Advertising vacancies",
                ],
                1,
              ),
              "Assessing an employee's work against set standards",
              ["Appraisal guides pay, promotion and training."],
            ),
            q1(
              "bs11a-hr-07",
              "foundation",
              "On-the-job training means:",
              mcq(
                [
                  "Attending a college course",
                  "Learning skills while performing the actual work",
                  "Reading manuals only",
                  "Watching videos at home",
                ],
                1,
              ),
              "Learning skills while performing the actual work",
              ["Employees learn by doing under supervision."],
            ),
            q1(
              "bs11a-hr-08",
              "foundation",
              "Name two methods of attracting job applicants (recruitment).",
              text([
                "advertising the vacancy and using recruitment agencies or employee referrals",
                "advertising and job fairs or referrals",
                "newspaper adverts, online job sites and agencies",
              ]),
              "Advertising and recruitment agencies or referrals",
              ["Any two reasonable recruitment channels."],
            ),
            q1(
              "bs11a-hr-09",
              "foundation",
              "Motivation in the workplace refers to:",
              mcq(
                [
                  "Forcing employees to work",
                  "The drive that makes people work willingly and well",
                  "Paying the highest salary",
                  "Working long hours",
                ],
                1,
              ),
              "The drive that makes people work willingly and well",
              ["Motivated employees are productive."],
            ),
            q1(
              "bs11a-hr-10",
              "standard",
              "According to Herzberg, which of the following is a motivator rather than a hygiene factor?",
              mcq(
                ["Salary", "Safe working conditions", "Recognition and achievement", "Company policies"],
                2,
              ),
              "Recognition and achievement",
              ["Motivators relate to growth and achievement."],
            ),
            q1(
              "bs11a-hr-11",
              "standard",
              "In Maslow's hierarchy, the correct order from first to last is:",
              mcq(
                [
                  "Safety, physiological, social, esteem, self-actualisation",
                  "Physiological, safety, social, esteem, self-actualisation",
                  "Social, safety, esteem, physiological, self-actualisation",
                  "Self-actualisation, esteem, social, safety, physiological",
                ],
                1,
              ),
              "Physiological, safety, social, esteem, self-actualisation",
              ["Basic needs are met before higher needs."],
            ),
            q1(
              "bs11a-hr-12",
              "standard",
              "Explain the difference between internal and external recruitment.",
              text([
                "internal fills vacancies from existing staff; external attracts candidates from outside the organisation",
                "internal promotes from within; external advertises to the public",
              ]),
              "Internal recruits from existing staff; external attracts outsiders",
              ["Internal is cheaper; external brings new ideas."],
            ),
            q1(
              "bs11a-hr-13",
              "standard",
              "One advantage of external recruitment is that it:",
              mcq(
                [
                  "Always costs less",
                  "Brings in new skills, ideas and wider experience",
                  "Needs no interviews",
                  "Cannot fail",
                ],
                1,
              ),
              "Brings in new skills, ideas and wider experience",
              ["Outside candidates add fresh perspectives."],
            ),
            q1(
              "bs11a-hr-14",
              "standard",
              "Explain two reasons why businesses train their employees.",
              text([
                "to improve skills and productivity and to motivate staff through growth opportunities",
                "training raises efficiency and prepares employees for promotion and new challenges",
                "it builds competence and increases employee motivation and retention",
              ]),
              "Training improves skills/productivity and motivates staff through growth",
              ["Any two valid reasons."],
            ),
            bq({
              key: "bs11a-hr-15",
              difficulty: "standard",
              prompt:
                "Describe the steps of a typical recruitment and selection process for a vacant post.",
              answer: text([
                "identify need, advertise, receive applications, shortlist, interview, select and appoint, then induct",
              ]),
              finalAnswer:
                "Identify need → advertise → applications → shortlist → interview → select → induct/train",
              steps: [
                [
                  "First three steps: identify need, advertise, receive/shortlist applications.",
                  "Attracting and screening candidates.",
                  "M1",
                ],
                [
                  "Final steps: interview, select, appoint and induct/train.",
                  "Choosing and integrating the hire.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-hr-16",
              "standard",
              "Which of the following is a fringe benefit?",
              mcq(
                ["Basic salary", "Medical cover", "Overtime pay", "Sales commission"],
                1,
              ),
              "Medical cover",
              ["Fringe benefits are non-cash extras like medical cover or pension."],
            ),
            q1(
              "bs11a-hr-17",
              "standard",
              "Explain why remuneration must be fair and competitive.",
              text([
                "unfair or low pay demotivates staff, raises turnover and makes it hard to attract skilled workers",
                "fair pay motivates employees and retains talent; uncompetitive pay causes high turnover",
              ]),
              "Fair pay motivates staff and retains skilled workers; unfair pay causes turnover",
              ["Remuneration affects motivation and retention."],
            ),
            q1(
              "bs11a-hr-18",
              "standard",
              "Performance appraisal results are commonly used for:",
              mcq(
                [
                  "Only firing staff",
                  "Pay reviews, promotions and training decisions",
                  "Setting product prices",
                  "Choosing suppliers",
                ],
                1,
              ),
              "Pay reviews, promotions and training decisions",
              ["Appraisal links performance to rewards and development."],
            ),
            q1(
              "bs11a-hr-19",
              "standard",
              "A trade union's main role is to:",
              mcq(
                [
                  "Set product prices",
                  "Represent workers and negotiate with employers",
                  "Hire new managers",
                  "Buy raw materials",
                ],
                1,
              ),
              "Represent workers and negotiate with employers",
              ["Unions protect workers' interests collectively."],
            ),
            q1(
              "bs11a-hr-20",
              "advanced",
              "High staff turnover is most likely caused by:",
              mcq(
                [
                  "Good training programmes",
                  "Poor pay, lack of growth opportunities and bad management",
                  "Fair remuneration",
                  "Strong motivation",
                ],
                1,
              ),
              "Poor pay, lack of growth opportunities and bad management",
              ["Turnover reflects dissatisfaction with the job."],
            ),
            q1(
              "bs11a-hr-21",
              "advanced",
              "Discuss the advantages and disadvantages of promoting from within (internal recruitment).",
              text([
                "advantages: cheaper, faster, motivates staff, knows the firm; disadvantages: limited new ideas and possible resentment among unsuccessful candidates",
                "internal promotion motivates and is cheap but may bring few new skills and create jealousy",
              ]),
              "Internal recruitment is cheap and motivating but may limit fresh ideas",
              ["Weigh both sides."],
            ),
            bq({
              key: "bs11a-hr-22",
              difficulty: "advanced",
              prompt:
                "A team's output has fallen and staff seem demotivated. Using Maslow's hierarchy, suggest two ways the manager could motivate them and explain the needs addressed.",
              answer: text([
                "e.g. ensure fair pay and safe conditions (physiological/safety needs); give recognition and involve them in decisions (esteem needs)",
              ]),
              finalAnswer:
                "Address lower needs first (pay, security) then higher needs (recognition, involvement)",
              steps: [
                [
                  "Identify unmet needs: pay/security or recognition/growth.",
                  "Apply Maslow's levels.",
                  "M1",
                ],
                [
                  "Give two matching motivational actions linked to the needs.",
                  "Match action to need.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-hr-23",
              "advanced",
              "Explain one advantage and one disadvantage of performance-related pay.",
              text([
                "advantage: rewards effort and boosts productivity; disadvantage: may encourage quantity over quality or unhealthy competition",
                "it motivates performance but can cause stress or neglect of teamwork",
              ]),
              "Motivates performance but may encourage quantity over quality or competition",
              ["Weigh incentive effects."],
            ),
            q1(
              "bs11a-hr-24",
              "advanced",
              "Which theory emphasises that employees are motivated by achievement, recognition and growth opportunities?",
              mcq(
                ["Scientific management", "Herzberg's two-factor theory", "Bureaucratic theory", "Classical theory"],
                1,
              ),
              "Herzberg's two-factor theory",
              ["Herzberg separates hygiene factors from true motivators."],
            ),
          ],
        }),
        makeConcept({
          slug: "international-trade",
          title: "International trade",
          summary:
            "Explain imports, exports, balance of trade, exchange rates, trade restrictions and trade agreements.",
          lesson: {
            objectives: [
              "Distinguish imports from exports",
              "Calculate and interpret the balance of trade",
              "Explain exchange rates and currency movements",
              "Describe trade restrictions and agreements",
            ],
            explanation: [
              "International trade is the exchange of goods and services between countries. Imports are goods bought from abroad; exports are goods sold abroad. Kenya exports tea, coffee, flowers, vegetables and services like tourism, and imports fuel, machinery, vehicles, phones and many manufactured goods.",
              "The balance of trade = exports minus imports. If exports exceed imports there is a trade surplus; if imports exceed exports there is a trade deficit. Kenya has historically run a deficit because it imports more than it exports. Exports earn foreign exchange needed to pay for imports.",
              "The exchange rate is the price of one currency in terms of another, e.g. how many US dollars one Kenyan shilling buys. If the shilling depreciates (weakens), exports become cheaper abroad and imports become more expensive. Appreciation has the opposite effect.",
              "Countries restrict trade using tariffs (taxes on imports), quotas (limits on quantities), embargoes (bans) and exchange controls. They also join trade agreements like the East African Community (EAC), COMESA and the African Continental Free Trade Area (AfCFTA) which reduce barriers and expand markets. Trade brings benefits — markets, foreign exchange, jobs — but also risks: dependence on imports, exchange-rate losses and competition from cheaper foreign goods.",
            ],
            keyFacts: [
              {
                title: "Import",
                statement: "Goods bought from another country.",
              },
              {
                title: "Export",
                statement: "Goods sold to another country.",
              },
              {
                title: "Balance of trade",
                statement: "Exports minus imports; surplus if positive, deficit if negative.",
              },
              {
                title: "Exchange rate",
                statement: "Price of one currency in terms of another.",
              },
            ],
            workedExample: {
              problem:
                "Kenya's exports are KSh 500 million and imports are KSh 650 million. Calculate the balance of trade and state its meaning.",
              steps: [
                "Balance of trade = 500 - 650 = -KSh 150 million.",
                "Negative means imports exceed exports: a trade deficit.",
              ],
              answer: "-KSh 150 million; a trade deficit",
            },
            commonMistakes: [
              "Confusing imports (brought in) with exports (sent out)",
              "Thinking a deficit is always bad — it can fund investment",
              "Believing free trade has no costs — local industries may suffer",
            ],
            realLifeLink:
              "Kenyan tea and flower exports earn billions in foreign exchange yearly, funding imports of fuel and machinery — the balance of trade matters to the whole economy.",
            diagrams: [tradeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Import",
              statement: "Goods and services bought from abroad.",
            },
            {
              kind: "definition",
              title: "Export",
              statement: "Goods and services sold abroad.",
            },
            {
              kind: "formula",
              title: "Balance of trade",
              statement: "Exports - imports.",
            },
            {
              kind: "principle",
              title: "Exchange rate effect",
              statement:
                "A weaker currency makes exports cheaper and imports dearer.",
            },
          ],
          questions: [
            q1(
              "bs11a-it-01",
              "foundation",
              "Goods bought from another country are called:",
              mcq(
                ["Exports", "Imports", "Tariffs", "Quotas"],
                1,
              ),
              "Imports",
              ["Imports flow into the country."],
            ),
            q1(
              "bs11a-it-02",
              "foundation",
              "Goods sold to another country are called:",
              mcq(
                ["Imports", "Exports", "Embargoes", "Levies"],
                1,
              ),
              "Exports",
              ["Exports flow out of the country."],
            ),
            q1(
              "bs11a-it-03",
              "foundation",
              "The balance of trade is calculated as:",
              mcq(
                [
                  "Imports minus exports",
                  "Exports minus imports",
                  "Exports plus imports",
                  "Total trade divided by GDP",
                ],
                1,
              ),
              "Exports minus imports",
              ["Positive = surplus; negative = deficit."],
            ),
            q1(
              "bs11a-it-04",
              "foundation",
              "A trade surplus occurs when:",
              mcq(
                [
                  "Imports exceed exports",
                  "Exports exceed imports",
                  "Exports equal imports",
                  "No trade occurs",
                ],
                1,
              ),
              "Exports exceed imports",
              ["Surplus means the country sells more than it buys."],
            ),
            q1(
              "bs11a-it-05",
              "foundation",
              "Define import and export.",
              text([
                "import = goods bought from abroad; export = goods sold abroad",
                "imports come in, exports go out",
                "import is buying foreign goods; export is selling goods to foreigners",
              ]),
              "Import is goods bought from abroad; export is goods sold abroad",
              ["Direction of trade determines the term."],
            ),
            q1(
              "bs11a-it-06",
              "foundation",
              "A quota is:",
              mcq(
                [
                  "A tax on imports",
                  "A limit on the quantity of goods that may be imported",
                  "A free trade agreement",
                  "An exchange rate",
                ],
                1,
              ),
              "A limit on the quantity of goods that may be imported",
              ["Quotas cap import volumes."],
            ),
            q1(
              "bs11a-it-07",
              "foundation",
              "Kenya, Uganda and Tanzania are all members of:",
              mcq(
                ["COMESA only", "The East African Community (EAC)", "The European Union", "NAFTA"],
                1,
              ),
              "The East African Community (EAC)",
              ["The EAC is a regional trade bloc."],
            ),
            q1(
              "bs11a-it-08",
              "foundation",
              "Name two benefits of exports to a country.",
              text([
                "they earn foreign exchange and create jobs and income",
                "foreign exchange earnings and employment opportunities",
                "earn foreign currency and expand markets for producers",
              ]),
              "They earn foreign exchange and create jobs and income",
              ["Any two valid benefits."],
            ),
            q1(
              "bs11a-it-09",
              "foundation",
              "An exchange rate is:",
              mcq(
                [
                  "The price of goods in a shop",
                  "The price of one currency in terms of another",
                  "A government tax",
                  "The value of a company's shares",
                ],
                1,
              ),
              "The price of one currency in terms of another",
              ["It determines how much foreign currency a shilling buys."],
            ),
            q1(
              "bs11a-it-10",
              "standard",
              "Exports are KSh 500 million and imports are KSh 650 million. Calculate the balance of trade.",
              num(-150, "million KSh"),
              "-KSh 150 million",
              ["Balance of trade = 500 - 650 = -150 million; a deficit."],
            ),
            q1(
              "bs11a-it-11",
              "standard",
              "If the Kenyan shilling depreciates, Kenyan exports generally become:",
              mcq(
                [
                  "More expensive abroad",
                  "Cheaper abroad, boosting demand",
                  "Impossible to sell",
                  "Taxed twice",
                ],
                1,
              ),
              "Cheaper abroad, boosting demand",
              ["A weaker currency makes exports more competitive."],
            ),
            q1(
              "bs11a-it-12",
              "standard",
              "Explain how exports help a country pay for imports.",
              text([
                "exports earn foreign exchange which is used to buy goods and services from other countries",
                "selling abroad brings in foreign currency needed to pay for imports",
              ]),
              "Exports earn foreign exchange used to pay for imports",
              ["Foreign exchange links exports to import payments."],
            ),
            q1(
              "bs11a-it-13",
              "standard",
              "The African Continental Free Trade Area (AfCFTA) aims to:",
              mcq(
                [
                  "Ban all imports",
                  "Create a single market for goods and services across Africa",
                  "Fix world prices",
                  "Replace the UN",
                ],
                1,
              ),
              "Create a single market for goods and services across Africa",
              ["AfCFTA reduces barriers between African countries."],
            ),
            q1(
              "bs11a-it-14",
              "standard",
              "Name two challenges a Kenyan exporter faces in international trade.",
              text([
                "high transport costs and exchange-rate fluctuations; strict standards and competition from cheaper imports",
                "transport costs, currency risk and meeting foreign standards",
                "long distances, exchange rates and quality requirements",
              ]),
              "High transport costs, exchange-rate risk and foreign standards",
              ["Any two valid challenges."],
            ),
            bq({
              key: "bs11a-it-15",
              difficulty: "standard",
              prompt:
                "A country has exports of KSh 800 million and imports of KSh 700 million. Calculate the balance of trade and state whether it is a surplus or deficit.",
              answer: num(100, "million KSh"),
              finalAnswer: "+KSh 100 million; a trade surplus",
              steps: [
                [
                  "Balance of trade = 800 - 700 = KSh 100 million.",
                  "Exports minus imports.",
                  "M1",
                ],
                [
                  "Positive balance means exports exceed imports — a surplus.",
                  "Interpret the sign.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-it-16",
              "standard",
              "COMESA stands for:",
              mcq(
                [
                  "Common Market for Eastern and Southern Africa",
                  "Community of East African States and Markets",
                  "Common Economic Monetary Area",
                  "Conference of Equatorial Markets in Africa",
                ],
                0,
              ),
              "Common Market for Eastern and Southern Africa",
              ["Kenya is a COMESA member."],
            ),
            q1(
              "bs11a-it-17",
              "standard",
              "Give two reasons why governments restrict imports.",
              text([
                "to protect local industries from foreign competition and to raise revenue through tariffs",
                "protect domestic producers and collect duty revenue",
                "shield local jobs and industries and earn customs revenue",
              ]),
              "To protect local industries and to raise revenue",
              ["Any two valid reasons."],
            ),
            q1(
              "bs11a-it-18",
              "standard",
              "A free trade agreement between member countries typically:",
              mcq(
                [
                  "Increases tariffs",
                  "Reduces or removes tariffs and trade barriers",
                  "Bans all exports",
                  "Fixes exchange rates",
                ],
                1,
              ),
              "Reduces or removes tariffs and trade barriers",
              ["FTA members trade more freely with each other."],
            ),
            q1(
              "bs11a-it-19",
              "standard",
              "If the shilling strengthens (appreciates), Kenyan tea exports become:",
              mcq(
                [
                  "Cheaper for foreign buyers",
                  "More expensive for foreign buyers, which may reduce demand",
                  "Unaffected in price",
                  "Free of tax",
                ],
                1,
              ),
              "More expensive for foreign buyers, which may reduce demand",
              ["A stronger currency makes exports dearer abroad."],
            ),
            q1(
              "bs11a-it-20",
              "advanced",
              "A country that depends heavily on imported fuel and machinery is vulnerable because:",
              mcq(
                [
                  "Imports are always free",
                  "Rising world prices or supply disruptions raise its costs sharply",
                  "It earns too much foreign exchange",
                  "Its currency cannot change",
                ],
                1,
              ),
              "Rising world prices or supply disruptions raise its costs sharply",
              ["Import dependence creates exposure to external shocks."],
            ),
            q1(
              "bs11a-it-21",
              "advanced",
              "Discuss two benefits and one risk of trade liberalisation for Kenya.",
              text([
                "benefits: bigger markets for exports and access to cheaper imports; risk: local industries may struggle against cheaper foreign goods",
                "wider markets and cheaper inputs help, but local producers may be undercut",
              ]),
              "Bigger export markets and cheaper imports, but local industries may be undercut",
              ["Weigh benefits against risks."],
            ),
            bq({
              key: "bs11a-it-22",
              difficulty: "advanced",
              prompt:
                "A Kenyan tea exporter sells to Europe in dollars. The shilling has depreciated recently. Explain the effect on the exporter and one risk they still face.",
              answer: text([
                "depreciation makes Kenyan tea cheaper in dollar terms, boosting demand; risk: import costs for inputs rise and further currency swings can erase gains",
              ]),
              finalAnswer:
                "Cheaper exports boost demand, but rising input costs and further exchange swings remain risks",
              steps: [
                [
                  "Weaker shilling = cheaper exports abroad = higher demand.",
                  "Apply exchange-rate effect.",
                  "M1",
                ],
                [
                  "Risk: imported inputs cost more or currency may move again.",
                  "Identify a residual risk.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs11a-it-23",
              "advanced",
              "How does membership of a regional bloc like the EAC benefit Kenyan businesses?",
              text([
                "it reduces tariffs and barriers with member states, giving Kenyan goods access to larger markets",
                "members trade freely with reduced barriers, expanding market opportunities",
              ]),
              "It opens larger regional markets by reducing trade barriers",
              ["Blocs expand market access."],
            ),
            q1(
              "bs11a-it-24",
              "advanced",
              "Dumping in international trade refers to:",
              mcq(
                [
                  "Selling goods abroad at below cost to capture market share",
                  "Selling only in the home market",
                  "Refusing to export",
                  "Paying high tariffs",
                ],
                0,
              ),
              "Selling goods abroad at below cost to capture market share",
              ["Dumping is unfair competition via below-cost pricing."],
            ),
          ],
        }),
      ],
    },
  ],
};
