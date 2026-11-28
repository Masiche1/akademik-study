import { bq, flow, makeConcept, mcq, num, q1, ring, table, text } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 11 Business Studies — expansion strand B.
 * Covers topics not already in content.ts, environment.ts or marketing.ts:
 * financial statement analysis, budgeting and control, sources of finance,
 * company law and incorporation, insurance, and e-commerce/digital business.
 * Question keys are prefixed "bs11b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const incomeStatementTable = table(
  ["Income statement item", "What it shows", "Example"],
  [
    ["Revenue (turnover)", "Total money from sales", "KSh 500,000 sales"],
    ["Cost of sales", "Cost of goods sold", "KSh 300,000"],
    ["Gross profit", "Revenue minus cost of sales", "KSh 200,000"],
    ["Operating expenses", "Rent, wages, transport, etc.", "KSh 120,000"],
    ["Net profit / loss", "What remains for the owner", "KSh 80,000 profit"],
  ],
  "The income statement (profit and loss account)",
);

const balanceSheetTable = table(
  ["Balance sheet item", "What it means", "Example"],
  [
    ["Assets", "What the business owns", "Cash, stock, premises, vehicles"],
    ["Liabilities", "What the business owes", "Suppliers, bank loans, wages owed"],
    ["Capital / equity", "Owner's stake in the business", "Share capital plus retained profits"],
    ["Working capital", "Current assets minus current liabilities", "Stock plus cash minus short-term debts"],
  ],
  "The balance sheet",
  "Assets = Liabilities + Capital (owner's equity)",
);

const financeSourcesTable = table(
  ["Source of finance", "Type", "Example"],
  [
    ["Retained profit", "Internal, long-term", "Keeping last year's profits"],
    ["Owners' capital", "Internal, long-term", "Amina invests KSh 200,000"],
    ["Trade credit", "External, short-term", "Supplier allows 30 days to pay"],
    ["Bank overdraft", "External, short-term", "Temporary borrowing up to a limit"],
    ["Bank loan", "External, long-term", "KSh 2 million loan repayable over 5 years"],
    ["Shares / debentures", "External, long-term", "Selling shares or bonds to investors"],
    ["Hire purchase / leasing", "External, medium-term", "Buying a delivery van by instalments"],
  ],
  "Sources of finance",
);

const insuranceCycle = ring(
  "The insurance contract cycle",
  [
    ["Proposal", "The insured tells the insurer about the risk."],
    ["Premium paid", "The insured pays for the protection."],
    ["Policy issued", "The insurer promises to compensate covered losses."],
    ["Claim if loss occurs", "The insured reports the loss and is compensated."],
  ],
  {
    centre: "Insurance",
    caption:
      "Insurance spreads risk: many pay small premiums so one loss is shared.",
  },
);

const ecommerceFlow = flow(
  "How an online sale happens",
  [
    ["Browse and order", "Customer finds goods on a website or app."],
    ["Payment", "Customer pays by M-Pesa, card or bank transfer."],
    ["Fulfilment", "Business packs and delivers the goods."],
    ["Support and review", "Customer confirms receipt and may leave feedback."],
  ],
  {
    caption:
      "E-commerce replaces the physical shop with a website, app or social page.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Financial Analysis, Sources of Finance and Digital Business */
/* ------------------------------------------------------------------ */

export const businessStudies11ExpandB: StrandSeed = {
  slug: "financial-analysis-and-digital-business",
  title: "Financial Analysis, Sources of Finance and Digital Business",
  subStrands: [
    {
      slug: "financial-statements-and-budgeting",
      title: "Financial Statements and Budgeting",
      description:
        "Analyse income statements and balance sheets, and use budgets for planning and control.",
      concepts: [
        makeConcept({
          slug: "income-statement-balance-sheet-analysis",
          title: "Income statement, balance sheet and analysis",
          summary:
            "Read the income statement and balance sheet and use simple ratios to judge performance.",
          lesson: {
            objectives: [
              "Explain the main items of the income statement and balance sheet",
              "Use the accounting equation Assets = Liabilities + Capital",
              "Calculate simple profitability and liquidity ratios",
            ],
            explanation: [
              "The income statement (profit and loss account) shows whether a business made a profit or a loss over a period. It starts with revenue from sales, subtracts the cost of sales to get gross profit, then subtracts operating expenses such as rent, wages and transport to arrive at net profit or loss.",
              "The balance sheet shows the financial position of the business at a single point in time. It lists assets (what the business owns), liabilities (what it owes) and capital or equity (the owner's stake). The accounting equation is always true: Assets = Liabilities + Capital.",
              "Analysts use ratios to interpret statements. Gross profit margin = gross profit / revenue × 100 shows how much each shilling of sales retains after buying stock. Net profit margin = net profit / revenue × 100 shows overall efficiency. Current ratio = current assets / current liabilities shows whether the business can pay short-term debts; a ratio below 1 is risky.",
              "Working capital — current assets minus current liabilities — is the cash available for day-to-day operations. Positive working capital means the business can meet short-term obligations; negative working capital signals possible cash-flow problems even if the business is profitable.",
            ],
            keyFacts: [
              {
                title: "Gross profit",
                statement: "Revenue minus cost of sales.",
              },
              {
                title: "Net profit",
                statement: "Gross profit minus operating expenses.",
              },
              {
                title: "Accounting equation",
                statement: "Assets = Liabilities + Capital.",
              },
              {
                title: "Working capital",
                statement: "Current assets minus current liabilities.",
              },
            ],
            workedExample: {
              problem:
"A business has revenue of KSh 500,000, cost of sales of KSh 300,000 and expenses of KSh 120,000. Calculate gross profit, net profit and the net profit margin.",
              steps: [
                "Gross profit = 500,000 - 300,000 = KSh 200,000.",
                "Net profit = 200,000 - 120,000 = KSh 80,000.",
                "Net profit margin = 80,000 / 500,000 × 100 = 16%.",
              ],
              answer:
                "Gross profit KSh 200,000; net profit KSh 80,000; margin 16%",
            },
            commonMistakes: [
              "Confusing gross profit (before expenses) with net profit (after expenses)",
              "Thinking a profitable business always has cash — profit is not the same as cash flow",
              "Forgetting to multiply by 100 when calculating a percentage margin",
            ],
            realLifeLink:
              "Banks in Kenya ask for financial statements before giving loans — a business with a healthy profit margin and positive working capital is more likely to get credit.",
            diagrams: [incomeStatementTable, balanceSheetTable],
          },
          principles: [
            {
              kind: "formula",
              title: "Gross profit",
              statement: "Revenue - cost of sales.",
            },
            {
              kind: "formula",
              title: "Net profit margin",
              statement: "Net profit / revenue x 100.",
            },
            {
              kind: "law",
              title: "Accounting equation",
              statement: "Assets = Liabilities + Capital, always.",
            },
            {
              kind: "property",
              title: "Liquidity",
              statement:
                "Current ratio above 1 means short-term debts can be paid.",
            },
          ],
          questions: [
            q1(
              "bs11b-fin-01",
              "foundation",
              "Study the table. Which item completes the income statement correctly?",
              mcq(["Gross profit", "Net profit", "Revenue", "Capital"], 0),
              "Gross profit",
              ["Revenue minus cost of sales is gross profit.", "Recall the income statement structure."],
              incomeStatementTable,
            ),
            q1(
              "bs11b-fin-02",
              "foundation",
              "The balance sheet shows the business position:",
              mcq(
                [
                  "Over the whole year",
                  "At a single point in time",
                  "Only for tax purposes",
                  "Only for shareholders",
                ],
                1,
              ),
              "At a single point in time",
              ["The balance sheet is a snapshot, not a period report."],
            ),
            q1(
              "bs11b-fin-03",
              "foundation",
              "In the equation Assets = Liabilities + Capital, capital represents:",
              mcq(
                [
                  "Money borrowed from a bank",
                  "The owner's stake in the business",
                  "Total sales for the year",
                  "Money owed to suppliers",
                ],
                1,
              ),
              "The owner's stake in the business",
              ["Capital (equity) is what belongs to the owner."],
            ),
            q1(
              "bs11b-fin-04",
              "foundation",
              "Which of the following is a current liability?",
              mcq(
                [
                  "A 10-year bank loan",
                  "Money owed to a supplier due in 30 days",
                  "Shares issued to investors",
                  "Owner's capital",
                ],
                1,
              ),
              "Money owed to a supplier due in 30 days",
              ["Short-term debts are current liabilities."],
            ),
            q1(
              "bs11b-fin-05",
              "foundation",
              "Revenue is KSh 400,000 and cost of sales is KSh 250,000. Gross profit is:",
              num(150000, "KSh"),
              "KSh 150,000",
              ["400,000 - 250,000 = 150,000.", "Gross profit = revenue - cost of sales."],
            ),
            bq({
              key: "bs11b-fin-06",
              difficulty: "standard",
              prompt:
                "State the three main items found on a balance sheet.",
              answer: text([
                "assets, liabilities and capital/equity",
                "assets liabilities capital",
                "assets, liabilities, owner's equity",
              ]),
              finalAnswer: "Assets, liabilities and capital (owner's equity)",
              steps: [
                ["Name the first item", "Assets — what the business owns.", "M1"],
                ["Name the other two", "Liabilities and capital/equity.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-07",
              "standard",
              "Operating expenses include all EXCEPT:",
              mcq(
                [
                  "Rent",
                  "Wages of office staff",
                  "Transport costs",
                  "Cost of goods sold",
                ],
                3,
              ),
              "Cost of goods sold",
              ["Cost of sales is deducted before gross profit; it is not an operating expense."],
            ),
            q1(
              "bs11b-fin-08",
              "standard",
              "Working capital equals:",
              mcq(
                [
                  "Total assets minus total liabilities",
                  "Current assets minus current liabilities",
                  "Revenue minus expenses",
                  "Capital minus drawings",
                ],
                1,
              ),
              "Current assets minus current liabilities",
              ["Working capital measures day-to-day liquidity."],
            ),
            bq({
              key: "bs11b-fin-09",
              difficulty: "standard",
              prompt:
                "Explain the difference between gross profit and net profit.",
              answer: text([
                "gross profit is revenue minus cost of sales before expenses; net profit is after deducting all operating expenses",
                "gross profit before expenses; net profit after expenses",
              ]),
              finalAnswer:
                 "Gross profit = revenue - cost of sales; net profit = gross profit - operating expenses",
              steps: [
                ["Define gross profit", "Revenue minus cost of sales.", "M1"],
                ["Define net profit", "Gross profit minus operating expenses.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-10",
              "standard",
              "A business has current assets of KSh 500,000 and current liabilities of KSh 300,000. Its current ratio is:",
              num(1.67),
              "1.67",
              ["500,000 / 300,000 = 1.67.", "Current ratio = current assets / current liabilities."],
            ),
            q1(
              "bs11b-fin-11",
              "standard",
              "Net profit margin is calculated as:",
              mcq(
                [
                  "Gross profit / revenue",
                  "Net profit / revenue x 100",
                  "Revenue / net profit",
                  "Expenses / revenue x 100",
                ],
                1,
              ),
              "Net profit / revenue x 100",
              ["Margin shows profit as a percentage of sales."],
            ),
            bq({
              key: "bs11b-fin-12",
              difficulty: "standard",
              prompt:
                "A trader's current assets are KSh 200,000 and current liabilities are KSh 260,000. Calculate working capital and state what it means.",
              answer: text([
                "working capital = -60,000, a negative working capital meaning the business cannot easily pay short-term debts",
                "negative 60000; short-term liquidity problem",
              ]),
              finalAnswer:
                 "Working capital = KSh -60,000; negative, signalling liquidity problems",
              steps: [
                ["Calculate working capital", "200,000 - 260,000 = -60,000.", "M1"],
                ["Interpret the result", "Negative working capital means short-term debts exceed short-term assets.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-13",
              "standard",
              "Which statement about the income statement is correct?",
              mcq(
                [
                  "It shows position at one date",
                  "It shows profit or loss over a period",
                  "It lists only assets and liabilities",
                  "It replaces the trial balance",
                ],
                1,
              ),
              "It shows profit or loss over a period",
              ["Income statement covers a trading period, unlike the balance sheet."],
            ),
            q1(
              "bs11b-fin-14",
              "standard",
              "A business made a net profit but has negative working capital. The most likely problem is:",
              mcq(
                [
                  "It is definitely making a loss",
                  "It may struggle to pay short-term debts despite being profitable",
                  "It has too much capital",
                  "Its assets are worth more than its liabilities",
                ],
                1,
              ),
              "It may struggle to pay short-term debts despite being profitable",
              ["Profit and cash are different — liquidity can still be weak."],
            ),
            bq({
              key: "bs11b-fin-15",
              difficulty: "advanced",
              prompt:
                "Revenue KSh 800,000; cost of sales KSh 480,000; expenses KSh 200,000. Calculate gross profit, net profit and net profit margin.",
              answer: text([
                "gross profit 320000; net profit 120000; margin 15%",
                "KSh 320,000 gross; KSh 120,000 net; 15% margin",
              ]),
              finalAnswer:
                 "Gross profit KSh 320,000; net profit KSh 120,000; margin 15%",
              steps: [
                ["Gross profit", "800,000 - 480,000 = KSh 320,000.", "M1"],
                ["Net profit", "320,000 - 200,000 = KSh 120,000.", "M1"],
                ["Margin", "120,000 / 800,000 x 100 = 15%.", "A1"],
              ],
            }),
            bq({
              key: "bs11b-fin-16",
              difficulty: "advanced",
              prompt:
                "Explain two ways a bank or investor can use the balance sheet to judge whether to lend to a business.",
              answer: text([
                "check current ratio/working capital to see if short-term debts can be paid; compare assets with liabilities to see how much is owed versus owned and whether capital is growing",
                "liquidity and solvency checks on assets, liabilities and capital",
              ]),
              finalAnswer:
                 "Lenders check liquidity (can debts be paid?) and solvency (are assets greater than liabilities?)",
              steps: [
                ["Liquidity check", "Current ratio and working capital show short-term ability to pay.", "M1"],
                ["Solvency check", "Assets vs liabilities shows long-term safety of the loan.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-17",
              "advanced",
              "Two firms have the same revenue. Firm A has a higher gross profit margin but lower net profit margin than Firm B. This means:",
              mcq(
                [
                  "Firm A is definitely more profitable overall",
                  "Firm A controls cost of sales better but spends more on operating expenses than Firm B",
                  "Firm B has lower revenue",
                  "Firm A has more liabilities",
                ],
                1,
              ),
              "Firm A controls cost of sales better but spends more on operating expenses than Firm B",
              ["Margins at different stages reveal where costs differ."],
            ),
            bq({
              key: "bs11b-fin-18",
              difficulty: "advanced",
              prompt:
                "A business reports growing profits each year but the bank refuses a loan, citing cash-flow concerns. Explain this apparent contradiction.",
              answer: text([
                "profit is not cash; profits may be tied up in stock or unpaid debts (receivables), so the business may not have liquid cash to repay the loan",
                "profits are not cash; money may be tied up in stock or debtors",
              ]),
              finalAnswer:
                 "Profits are not the same as cash — money may be locked in stock or unpaid customer debts",
              steps: [
                ["Distinguish profit from cash", "Profit is earned, cash is liquid money available.", "M1"],
                ["Explain the gap", "Profits may sit in stock or receivables, leaving little cash.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-19",
              "foundation",
              "Which ratio best shows whether a business can pay its short-term debts?",
              mcq(
                [
                  "Net profit margin",
                  "Current ratio",
                  "Gross profit margin",
                  "Debt-to-equity only",
                ],
                1,
              ),
              "Current ratio",
              ["Current ratio compares short-term assets with short-term debts."],
            ),
            q1(
              "bs11b-fin-20",
              "foundation",
              "Owners' equity on the balance sheet equals:",
              mcq(
                [
                  "Assets + liabilities",
                  "Assets - liabilities",
                  "Revenue - expenses",
                  "Liabilities - assets",
                ],
                1,
              ),
              "Assets - liabilities",
              ["Rearranging the equation: Capital = Assets - Liabilities."],
            ),
            bq({
              key: "bs11b-fin-21",
              difficulty: "standard",
              prompt:
                "List two groups of items that appear under 'assets' on a balance sheet and give an example of each.",
              answer: text([
                "current assets like cash, stock and debtors; non-current assets like premises, vehicles and equipment",
                "current assets (cash, stock) and fixed assets (premises, vehicles)",
              ]),
              finalAnswer:
                 "Current assets (cash, stock, debtors) and non-current assets (premises, vehicles, equipment)",
              steps: [
                ["Name current assets", "Cash, stock, amounts owed by customers.", "M1"],
                ["Name non-current assets", "Premises, vehicles, machinery, equipment.", "A1"],
              ],
            }),
            q1(
              "bs11b-fin-22",
              "standard",
              "If gross profit falls while revenue stays the same, the most likely cause is:",
              mcq(
                [
                  "Higher selling prices",
                  "Rising cost of sales or lower margins on goods",
                  "More customers",
                  "Lower wages",
                ],
                1,
              ),
              "Rising cost of sales or lower margins on goods",
              ["Gross profit = revenue - cost of sales; a fall means cost of sales rose or prices fell."],
            ),
            q1(
              "bs11b-fin-23",
              "foundation",
              "The purpose of analysing financial statements is to:",
              mcq(
                [
                  "Avoid paying taxes",
                  "Judge performance, position and make better decisions",
                  "Increase the number of accounts",
                  "Replace bookkeeping",
                ],
                1,
              ),
              "Judge performance, position and make better decisions",
              ["Analysis turns figures into information for decisions."],
            ),
          ],
        }),
        makeConcept({
          slug: "budgets-and-budgetary-control",
          title: "Budgets and budgetary control",
          summary:
            "Explain the purpose and types of budgets, the budget process and how variances are controlled.",
          lesson: {
            objectives: [
              "Define a budget and explain its purpose",
              "Describe the main types of budgets",
              "Explain budgetary control and variance analysis",
            ],
            explanation: [
              "A budget is a financial plan showing expected income and spending over a future period — usually a year. Budgets help a business plan ahead, allocate resources, set targets and measure performance. Without a budget, a business reacts to events instead of controlling them.",
              "Main types include: operating budgets (day-to-day income and expenses like sales and overheads), capital budgets (long-term spending on assets like machinery), cash budgets (expected cash inflows and outflows), and the master budget which combines all the others into one plan.",
              "The budget process has stages: preparing the budget from departmental estimates, approving it (often by the board), implementing it through spending plans, monitoring actual results against the budget, and revising where necessary.",
              "Budgetary control means comparing actual results with budgeted figures and acting on the differences (variances). A favourable variance is better than budget (e.g. costs lower than planned); an adverse variance is worse (e.g. sales below target). Control turns the budget from a plan into a management tool.",
            ],
            keyFacts: [
              {
                title: "Budget",
                statement:
                  "A financial plan of expected income and expenditure for a period.",
              },
              {
                title: "Operating budget",
                statement: "Covers day-to-day income and expenses.",
              },
              {
                title: "Capital budget",
                statement: "Plans spending on long-term assets.",
              },
              {
                title: "Variance",
                statement:
                  "Difference between budgeted and actual figures; favourable or adverse.",
              },
            ],
            workedExample: {
              problem:
"A shop budgets sales of KSh 120,000 but actual sales are KSh 105,000. Calculate the variance and state whether it is favourable or adverse.",
              steps: [
                "Variance = actual - budget = 105,000 - 120,000 = -15,000.",
                "Sales below budget is an adverse variance of KSh 15,000.",
              ],
              answer: "Adverse variance of KSh 15,000",
            },
            commonMistakes: [
              "Thinking a budget is a fixed law — it should be reviewed and revised",
              "Confusing favourable and adverse variances — favourable is good for the business",
              "Preparing budgets only at year end — they must guide spending during the year",
            ],
            realLifeLink:
              "Kenyan SACCOs and chamas use budgets to plan contributions, loans and dividends, keeping members' money accountable.",
            diagrams: [financeSourcesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Budget",
              statement:
                "A financial plan of expected income and expenditure for a period.",
            },
            {
              kind: "definition",
              title: "Variance",
              statement:
                "The difference between budgeted and actual results.",
            },
            {
              kind: "principle",
              title: "Control cycle",
              statement:
                "Plan, implement, monitor, compare and correct.",
            },
          ],
          questions: [
            q1(
              "bs11b-bud-01",
              "foundation",
              "A budget is best described as:",
              mcq(
                [
                  "A record of past transactions",
                  "A financial plan for future income and spending",
                  "A type of tax",
                  "A balance sheet",
                ],
                1,
              ),
              "A financial plan for future income and spending",
              ["Budgets plan ahead; records report the past."],
            ),
            q1(
              "bs11b-bud-02",
              "foundation",
              "Which budget covers spending on long-term assets like machinery?",
              mcq(
                ["Operating budget", "Capital budget", "Cash budget", "Sales budget"],
                1,
              ),
              "Capital budget",
              ["Capital budgets plan investment in fixed assets."],
            ),
            q1(
              "bs11b-bud-03",
              "foundation",
              "The main purpose of budgeting is to:",
              mcq(
                [
                  "Record past sales",
                  "Plan and control future finances",
                  "Avoid keeping accounts",
                  "Calculate interest only",
                ],
                1,
              ),
              "Plan and control future finances",
              ["Budgets combine planning with control."],
            ),
            q1(
              "bs11b-bud-04",
              "foundation",
              "A cash budget shows:",
              mcq(
                [
                  "Only profits for the year",
                  "Expected cash inflows and outflows",
                  "All ledger accounts",
                  "Employee salaries only",
                ],
                1,
              ),
              "Expected cash inflows and outflows",
              ["Cash budgets track liquidity timing."],
            ),
            q1(
              "bs11b-bud-05",
              "foundation",
              "A variance is:",
              mcq(
                [
                  "A type of tax",
                  "The difference between budgeted and actual figures",
                  "A budget surplus",
                  "An accounting error",
                ],
                1,
              ),
              "The difference between budgeted and actual figures",
              ["Variance = actual - budget."],
            ),
            bq({
              key: "bs11b-bud-06",
              difficulty: "standard",
              prompt: "Name any three types of budgets.",
              answer: text([
                "operating, capital and cash budgets",
                "sales, production and cash budgets",
                "operating, capital, cash or master budgets",
              ]),
              finalAnswer: "Operating, capital and cash budgets (or master budget)",
              steps: [
                ["Name any three valid budgets", "Operating, capital, cash, sales, master.", "M1"],
                ["Award per correct type", "Any three from the list accepted.", "A1"],
              ],
            }),
            q1(
              "bs11b-bud-07",
              "standard",
              "Budgeted expenses were KSh 50,000 but actual expenses were KSh 58,000. The variance is:",
              num(8000, "KSh"),
              "KSh 8,000 adverse",
              ["58,000 - 50,000 = 8,000 over budget, which is adverse.", "Actual minus budget."],
            ),
            q1(
              "bs11b-bud-08",
              "standard",
              "An adverse variance occurs when:",
              mcq(
                [
                  "Actual income exceeds budget",
                  "Actual results are worse than budgeted",
                  "Costs are lower than planned",
                  "Sales equal the budget",
                ],
                1,
              ),
              "Actual results are worse than budgeted",
              ["Adverse = worse than planned (e.g. overspending or low sales)."],
            ),
            bq({
              key: "bs11b-bud-09",
              difficulty: "standard",
              prompt:
                "List the main stages of the budget process in order.",
              answer: text([
                "prepare budgets, approve them, implement, monitor actual results, revise where necessary",
                "prepare, approve, implement, monitor and revise",
              ]),
              finalAnswer:
                 "Prepare, approve, implement, monitor and revise",
              steps: [
                ["Give the stages in order", "Preparation through revision.", "M1"],
                ["All five stages present", "Prepare, approve, implement, monitor, revise.", "A1"],
              ],
            }),
            q1(
              "bs11b-bud-10",
              "standard",
              "The master budget is:",
              mcq(
                [
                  "A budget for one department only",
                  "The overall budget combining all departmental budgets",
                  "A cash-only record",
                  "A tax return",
                ],
                1,
              ),
              "The overall budget combining all departmental budgets",
              ["The master budget integrates all sub-budgets."],
            ),
            q1(
              "bs11b-bud-11",
              "standard",
              "Budgetary control is important because it:",
              mcq(
                [
                  "Guarantees profit",
                  "Reveals problems early so management can correct them",
                  "Removes the need for accounts",
                  "Only helps large companies",
                ],
                1,
              ),
              "Reveals problems early so management can correct them",
              ["Comparing actual to budget enables timely action."],
            ),
            q1(
              "bs11b-bud-12",
              "standard",
              "Sales were budgeted at KSh 200,000 and actual sales were KSh 230,000. The variance is:",
              num(30000, "KSh"),
              "KSh 30,000 favourable",
              ["230,000 - 200,000 = 30,000 above budget — favourable.", "Actual minus budget."],
            ),
            bq({
              key: "bs11b-bud-13",
              difficulty: "standard",
              prompt:
                "Explain why a business should not treat a budget as fixed once approved.",
              answer: text([
                "circumstances change; budgets should be reviewed and revised so they remain realistic plans for control",
                "conditions change so budgets need revision to stay realistic",
              ]),
              finalAnswer:
                 "Conditions change, so budgets should be reviewed and revised to remain realistic",
              steps: [
                ["Recognise change", "Market, costs and sales conditions vary.", "M1"],
                ["State the response", "Review and revise the budget.", "A1"],
              ],
            }),
            q1(
              "bs11b-bud-14",
              "standard",
              "Which is a favourable variance?",
              mcq(
                [
                  "Expenses 10% over budget",
                  "Sales 10% above budget",
                  "Income equal to budget",
                  "Costs rising faster than sales",
                ],
                1,
              ),
              "Sales 10% above budget",
              ["Favourable variance means better than budget."],
            ),
            bq({
              key: "bs11b-bud-15",
              difficulty: "advanced",
              prompt:
                "A business budgets monthly rent of KSh 30,000 but pays KSh 36,000 for three months. Calculate the total adverse variance and explain one action management might take.",
              answer: text([
                "variance per month = 6,000; total for three months = 18,000 adverse; action: negotiate rent, find cheaper premises or revise the budget",
                "18000 adverse; negotiate rent or revise budget",
              ]),
              finalAnswer:
                 "Adverse variance of KSh 18,000; management may renegotiate rent or revise the budget",
              steps: [
                ["Monthly variance", "36,000 - 30,000 = KSh 6,000 per month.", "M1"],
                ["Total variance", "6,000 x 3 = KSh 18,000 adverse.", "M1"],
                ["Suggest action", "Negotiate rent, relocate or revise budget.", "A1"],
              ],
            }),
            q1(
              "bs11b-bud-16",
              "advanced",
              "A department consistently records adverse variances on materials costs. The best first step for management is to:",
              mcq(
                [
                  "Ignore it until year end",
                  "Investigate the causes of the overspending",
                  "Increase the budget automatically",
                  "Stop all purchases",
                ],
                1,
              ),
              "Investigate the causes of the overspending",
              ["Control starts with finding why actuals differ from budget."],
            ),
            bq({
              key: "bs11b-bud-17",
              difficulty: "advanced",
              prompt:
                "Explain how budgets and financial statements work together in managing a business.",
              answer: text([
                "budgets set targets for future income and spending while financial statements report actual results; comparing the two through variance analysis shows whether targets were met and where to improve",
                "budgets plan targets; statements report actuals; variances link them",
              ]),
              finalAnswer:
                 "Budgets set targets; financial statements report actuals; variance analysis links and controls performance",
              steps: [
                ["Role of budgets", "Set planned targets for the future.", "M1"],
                ["Role of statements", "Report actual results achieved.", "M1"],
                ["Link", "Variance analysis compares the two for control.", "A1"],
              ],
            }),
            q1(
              "bs11b-bud-18",
              "foundation",
              "Who typically approves a business budget before it is implemented?",
              mcq(
                ["Any junior clerk", "Senior management or the board", "Customers", "Suppliers"],
                1,
              ),
              "Senior management or the board",
              ["Budgets need authority approval before use."],
            ),
            q1(
              "bs11b-bud-19",
              "foundation",
              "An operating budget mainly covers:",
              mcq(
                [
                  "Buying a new factory",
                  "Day-to-day income and expenses",
                  "Shareholder dividends only",
                  "Long-term loans",
                ],
                1,
              ),
              "Day-to-day income and expenses",
              ["Operating budgets cover routine trading."],
            ),
            q1(
              "bs11b-bud-20",
              "standard",
              "Budgeted income KSh 100,000; actual income KSh 85,000. The variance is:",
              num(15000, "KSh"),
              "KSh 15,000 adverse",
              ["100,000 - 85,000 = 15,000 below budget — adverse for income.", "Budget minus actual for income shortfall."],
            ),
            bq({
              key: "bs11b-bud-21",
              difficulty: "standard",
              prompt:
                "Give two benefits of budgeting to a small business.",
              answer: text([
                "helps plan and allocate resources; sets targets and reveals problems through variance analysis",
                "planning ahead and controlling spending",
              ]),
              finalAnswer:
                 "Planning resources ahead and controlling performance through targets and variances",
              steps: [
                ["Benefit 1", "Planning and resource allocation.", "B1"],
                ["Benefit 2", "Targets and control through variances.", "B1"],
              ],
            }),
            q1(
              "bs11b-bud-22",
              "standard",
              "A sales budget estimates:",
              mcq(
                [
                  "Total assets of the firm",
                  "Expected sales revenue for the period",
                  "All cash transactions",
                  "Staff numbers",
                ],
                1,
              ),
              "Expected sales revenue for the period",
              ["Sales budgets forecast revenue."],
            ),
            q1(
              "bs11b-bud-23",
              "advanced",
              "Why might a favourable cost variance still be a problem for a business?",
              mcq(
                [
                  "It means costs were lower than budget",
                  "Very low spending may mean quality was cut or necessary work was skipped",
                  "Favourable variances do not exist",
                  "It always increases profit",
                ],
                1,
              ),
              "Very low spending may mean quality was cut or necessary work was skipped",
              ["Control requires judgement — underspending can signal corner-cutting."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "sources-of-finance-and-company-law",
      title: "Sources of Finance and Company Law",
      description:
        "Compare internal and external sources of finance and understand company registration and limited liability.",
      concepts: [
        makeConcept({
          slug: "sources-of-finance-for-business",
          title: "Sources of finance for business",
          summary:
            "Distinguish internal and external, short-term and long-term sources of finance and when each is appropriate.",
          lesson: {
            objectives: [
              "Distinguish internal from external sources of finance",
              "Distinguish short-term from long-term finance",
              "Choose appropriate sources for different business needs",
            ],
            explanation: [
              "Internal sources come from within the business: retained profit (keeping earnings instead of distributing them), owners' capital (money put in by owners), and selling assets. They do not create debt but may be limited in amount.",
              "External sources come from outside: short-term options include trade credit (suppliers allowing delayed payment), bank overdrafts and bank loans; long-term options include mortgages, shares, debentures (bonds), hire purchase/leasing, venture capital and government grants.",
              "The right source depends on the need. A short-term cash gap suits an overdraft or trade credit; buying a delivery van suits hire purchase or a term loan; expanding a factory needs long-term finance like a mortgage or share issue.",
              "Every source has a cost: interest on loans, dividends on shares, or the opportunity cost of using retained profit. Businesses must weigh cost, repayment terms, collateral requirements and control — issuing shares dilutes ownership, while heavy borrowing creates fixed repayment burdens.",
            ],
            keyFacts: [
              {
                title: "Retained profit",
                statement: "Internal, long-term; earnings kept in the business.",
              },
              {
                title: "Trade credit",
                statement: "External, short-term; supplier allows delayed payment.",
              },
              {
                title: "Bank overdraft",
                statement: "External, short-term; flexible borrowing up to a limit.",
              },
              {
                title: "Debentures",
                statement: "Long-term loans to a company, often secured.",
              },
            ],
            workedExample: {
              problem:
"A trader needs KSh 500,000 for five years to buy a delivery van. Suggest a suitable source of finance.",
              steps: [
                "The need is long-term and asset-linked.",
                "Hire purchase or a bank term loan/mortgage fits; shares would be excessive for this amount.",
              ],
              answer:
                "Hire purchase or a bank loan — long-term finance matching the life of the asset",
            },
            commonMistakes: [
              "Confusing short-term and long-term finance — overdrafts are short-term, mortgages are long-term",
              "Thinking retained profit is free — it is the owners' own money that could be drawn",
              "Ignoring that issuing shares gives up part ownership",
            ],
            realLifeLink:
              "Kenyan SMEs often combine sources: M-PESA overdrafts for working capital, SACCO loans for expansion and supplier credit for stock.",
            diagrams: [financeSourcesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Internal finance",
              statement: "Funds generated inside the business.",
            },
            {
              kind: "definition",
              title: "External finance",
              statement: "Funds obtained from outside the business.",
            },
            {
              kind: "principle",
              title: "Matching",
              statement: "Match the source's term to the life of the asset or need.",
            },
          ],
          questions: [
            q1(
              "bs11b-src-01",
              "foundation",
              "Study the table. Which source is INTERNAL finance?",
              mcq(
                ["Bank overdraft", "Retained profit", "Trade credit", "Bank loan"],
                1,
              ),
              "Retained profit",
              ["Retained profit comes from inside the business."],
              financeSourcesTable,
            ),
            q1(
              "bs11b-src-02",
              "foundation",
              "Trade credit means:",
              mcq(
                [
                  "A bank loan",
                  "A supplier allows the buyer time to pay for goods",
                  "Buying shares",
                  "Government grant",
                ],
                1,
              ),
              "A supplier allows the buyer time to pay for goods",
              ["Trade credit is short-term supplier financing."],
            ),
            q1(
              "bs11b-src-03",
              "foundation",
              "Which is a short-term source of finance?",
              mcq(
                [
                  "Mortgage on premises",
                  "Bank overdraft",
                  "Share issue",
                  "Debenture",
                ],
                1,
              ),
              "Bank overdraft",
              ["Overdrafts cover temporary cash needs."],
            ),
            q1(
              "bs11b-src-04",
              "foundation",
              "Retained profit is best described as:",
              mcq(
                [
                  "Money borrowed from a bank",
                  "Profits kept in the business instead of paid out",
                  "A type of tax",
                  "Money owed to suppliers",
                ],
                1,
              ),
              "Profits kept in the business instead of paid out",
              ["Retained profit is internal long-term finance."],
            ),
            q1(
              "bs11b-src-05",
              "foundation",
              "A bank overdraft is useful when a business needs:",
              mcq(
                [
                  "KSh 50 million for a factory",
                  "Temporary cover for short-term cash gaps",
                  "Permanent capital",
                  "To issue shares",
                ],
                1,
              ),
              "Temporary cover for short-term cash gaps",
              ["Overdrafts are flexible but short-term."],
            ),
            bq({
              key: "bs11b-src-06",
              difficulty: "standard",
              prompt: "Name two internal and two external sources of finance.",
              answer: text([
                "internal: retained profit and owners' capital; external: bank loans and trade credit",
                "retained profit/owners capital; bank loan/shares/overdraft",
              ]),
              finalAnswer:
                 "Internal: retained profit, owners' capital; external: bank loan, shares, overdraft, trade credit",
              steps: [
                ["Name two internal sources", "Retained profit, owners' capital, asset sales.", "M1"],
                ["Name two external sources", "Bank loans, shares, overdraft, trade credit, debentures.", "A1"],
              ],
            }),
            q1(
              "bs11b-src-07",
              "standard",
              "Which source of finance involves selling part of the business to investors?",
              mcq(
                ["Bank overdraft", "Issuing shares", "Trade credit", "Hire purchase"],
                1,
              ),
              "Issuing shares",
              ["Shares give investors partial ownership."],
            ),
            q1(
              "bs11b-src-08",
              "standard",
              "A debenture is:",
              mcq(
                [
                  "A share certificate",
                  "A long-term loan to a company, usually secured",
                  "A supplier's invoice",
                  "A government tax",
                ],
                1,
              ),
              "A long-term loan to a company, usually secured",
              ["Debentures are debt instruments."],
            ),
            bq({
              key: "bs11b-src-09",
              difficulty: "standard",
              prompt:
                "A business wants to buy a KSh 3 million delivery truck that will last 7 years. Suggest a suitable source of finance and justify your choice.",
              answer: text([
                "hire purchase or a bank term loan/mortgage — long-term finance matching the truck's life; shares would be excessive",
                "hire purchase or bank loan because the asset is long-term",
              ]),
              finalAnswer:
                 "Hire purchase or a bank term loan — long-term finance matching the asset's life",
              steps: [
                ["Identify the need", "Long-term asset purchase.", "M1"],
                ["Match the source", "Hire purchase, term loan or mortgage.", "A1"],
              ],
            }),
            q1(
              "bs11b-src-10",
              "standard",
              "Hire purchase allows a business to:",
              mcq(
                [
                  "Borrow without ever paying",
                  "Buy an asset by paying instalments over time",
                  "Avoid all interest",
                  "Issue shares",
                ],
                1,
              ),
              "Buy an asset by paying instalments over time",
              ["Hire purchase spreads the cost of assets."],
            ),
            q1(
              "bs11b-src-11",
              "standard",
              "A major disadvantage of using retained profit for expansion is:",
              mcq(
                [
                  "It always costs interest",
                  "It may not provide enough funds for large projects",
                  "It requires a bank",
                  "It gives away ownership",
                ],
                1,
              ),
              "It may not provide enough funds for large projects",
              ["Internal finance is limited by accumulated earnings."],
            ),
            q1(
              "bs11b-src-12",
              "standard",
              "Venture capital is finance provided by:",
              mcq(
                [
                  "Government always",
                  "Investors seeking high-growth businesses, often with risk capital",
                  "Suppliers only",
                  "Customers",
                ],
                1,
              ),
              "Investors seeking high-growth businesses, often with risk capital",
              ["Venture capital funds startups and growing firms."],
            ),
            bq({
              key: "bs11b-src-13",
              difficulty: "standard",
              prompt:
                "Give two advantages and two disadvantages of raising finance by issuing shares.",
              answer: text([
                "advantages: no interest to pay, no repayment obligation; disadvantages: gives up part ownership and may require dividends",
                "no interest/repayment vs loss of ownership and dividends",
              ]),
              finalAnswer:
                 "Advantages: no interest or fixed repayment; disadvantages: diluted ownership and dividend expectations",
              steps: [
                ["State advantages", "No interest, no fixed repayment.", "M1"],
                ["State disadvantages", "Loss of ownership/control, dividends expected.", "A1"],
              ],
            }),
            q1(
              "bs11b-src-14",
              "standard",
              "Which factor should a business consider FIRST when choosing a source of finance?",
              mcq(
                [
                  "The colour of the bank",
                  "Whether the need is short-term or long-term",
                  "The name of the owner",
                  "How many employees it has",
                ],
                1,
              ),
              "Whether the need is short-term or long-term",
              ["Match the finance term to the need."],
            ),
            bq({
              key: "bs11b-src-15",
              difficulty: "advanced",
              prompt:
                "Compare raising finance through a bank loan and through retained profit for a growing business.",
              answer: text([
                "bank loan provides large sums quickly but requires interest and collateral; retained profit has no interest or repayment but is limited by earnings and reduces cash available",
                "loan = large but costly and secured; retained profit = free but limited",
              ]),
              finalAnswer:
                 "Bank loan: large and fast but costly with collateral; retained profit: no interest but limited by earnings",
              steps: [
                ["Loan characteristics", "Large sums, interest, collateral, fixed repayment.", "M1"],
                ["Retained profit characteristics", "No interest or debt, but limited and reduces cash.", "A1"],
              ],
            }),
            q1(
              "bs11b-src-16",
              "advanced",
              "Why do banks usually require collateral before giving a long-term loan?",
              mcq(
                [
                  "To make paperwork longer",
                  "To secure repayment — they can sell the collateral if the borrower defaults",
                  "To increase interest rates",
                  "Collateral is not required",
                ],
                1,
              ),
              "To secure repayment — they can sell the collateral if the borrower defaults",
              ["Collateral protects the lender against default."],
            ),
            bq({
              key: "bs11b-src-17",
              difficulty: "advanced",
              prompt:
                "A business takes a KSh 1 million bank loan at 15% per year to expand. Explain two financial risks it now faces.",
              answer: text([
                "interest payments of KSh 150,000 per year reduce profit; fixed repayments must be made even if sales fall, risking default",
                "interest cost and fixed repayment obligation",
              ]),
              finalAnswer:
                 "Interest cost of KSh 150,000 yearly and fixed repayments that must be met even if income falls",
              steps: [
                ["Interest burden", "15% of 1,000,000 = KSh 150,000 per year.", "M1"],
                ["Repayment risk", "Fixed repayments continue even if sales drop.", "A1"],
              ],
            }),
            q1(
              "bs11b-src-18",
              "foundation",
              "Owners putting money into their own business is called:",
              mcq(
                ["A loan", "Owners' capital", "Trade credit", "A grant"],
                1,
              ),
              "Owners' capital",
              ["Capital introduced by owners is internal finance."],
            ),
            q1(
              "bs11b-src-19",
              "foundation",
              "A government grant is:",
              mcq(
                [
                  "Money that must be repaid with interest",
                  "Free money from government, usually not repaid",
                  "A type of share",
                  "A supplier credit",
                ],
                1,
              ),
              "Free money from government, usually not repaid",
              ["Grants support specific projects without repayment."],
            ),
            q1(
              "bs11b-src-20",
              "standard",
              "Which pairing of need and source is BEST matched?",
              mcq(
                [
                  "Buying a factory — bank overdraft",
                  "Temporary stock purchase — trade credit or overdraft",
                  "Lifetime capital — weekly overdraft",
                  "Buying shares — hire purchase",
                ],
                1,
              ),
              "Temporary stock purchase — trade credit or overdraft",
              ["Short-term needs match short-term sources."],
            ),
            bq({
              key: "bs11b-src-21",
              difficulty: "standard",
              prompt:
                "State two reasons a business might prefer internal finance over borrowing.",
              answer: text([
                "no interest costs and no repayment obligations; owners keep full control without giving security",
                "no interest/repayment and retains control",
              ]),
              finalAnswer:
                 "No interest or repayment burden, and no need to give collateral or shares",
              steps: [
                ["Cost reason", "No interest or fixed repayment.", "B1"],
                ["Control/security reason", "No collateral needed, ownership unchanged.", "B1"],
              ],
            }),
            q1(
              "bs11b-src-22",
              "standard",
              "Leasing a vehicle means:",
              mcq(
                [
                  "Owning it outright immediately",
                  "Using it for a period while paying regular amounts, without buying it",
                  "Getting it free",
                  "Selling it back",
                ],
                1,
              ),
              "Using it for a period while paying regular amounts, without buying it",
              ["Leasing provides use of an asset for a fee."],
            ),
            q1(
              "bs11b-src-23",
              "advanced",
              "A profitable business still borrows heavily. The most likely strategic reason is:",
              mcq(
                [
                  "It has no choice ever",
                  "Borrowed funds may earn higher returns than the interest cost (gearing/leverage)",
                  "Banks force all businesses to borrow",
                  "Profit cannot be reinvested",
                ],
                1,
              ),
              "Borrowed funds may earn higher returns than the interest cost (gearing/leverage)",
              ["Using other people's money can boost returns if used well."],
            ),
          ],
        }),
        makeConcept({
          slug: "company-law-and-incorporation",
          title: "Company law and incorporation",
          summary:
            "Explain incorporation, the Companies Act, registration steps and the benefits of limited liability.",
          lesson: {
            objectives: [
              "Explain what incorporation means",
              "Outline the steps of registering a company in Kenya",
              "Describe the advantages of limited liability and separate legal identity",
            ],
            explanation: [
              "Incorporation is the process of registering a business as a company, giving it a separate legal identity from its owners. In Kenya, companies are registered under the Companies Act through the Business Registration Service (BRS).",
              "The key documents are the memorandum of association (states the company's name, objectives and share capital) and the articles of association (rules for running the company). After filing with BRS and paying the required fees, the Registrar issues a certificate of incorporation — the company's birth certificate.",
              "Once incorporated, the company can own property, sign contracts, sue and be sued in its own name. Shareholders' liability is limited to the value of their shares — their personal assets are protected if the company fails. This is the key advantage over sole proprietorships and partnerships.",
              "A company has shareholders (owners) and directors (managers). Public limited companies can offer shares to the public and are regulated by the Capital Markets Authority; private limited companies restrict share transfers. Companies must keep proper records, hold annual meetings and file returns with authorities such as KRA and the Registrar.",
            ],
            keyFacts: [
              {
                title: "Incorporation",
                statement: "Registering a business as a separate legal entity.",
              },
              {
                title: "Memorandum",
                statement: "States the company's name, objectives and share capital.",
              },
              {
                title: "Certificate of incorporation",
                statement: "Issued by the Registrar — proof the company exists legally.",
              },
              {
                title: "Limited liability",
                statement: "Shareholders lose only their shares, not personal assets.",
              },
            ],
            workedExample: {
              problem:
"Amina wants to protect her house from business debts while raising capital from many investors. What should she do?",
              steps: [
                "Register her business as a limited company.",
                "Shareholders get limited liability; she can issue shares to investors.",
              ],
              answer:
                "Incorporate as a limited company — limited liability protects personal assets and shares can be sold to raise capital",
            },
            commonMistakes: [
              "Thinking a registered business name equals incorporation — a business name is not a company",
              "Believing limited liability protects directors from all debts — the company still owes its debts",
              "Confusing shareholders (owners) with directors (managers)",
            ],
            realLifeLink:
              "Safaricom and Equity Bank are public limited companies listed on the NSE; their shareholders' personal assets are protected by limited liability.",
            diagrams: [financeSourcesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Incorporation",
              statement: "Registering a business as a separate legal entity.",
            },
            {
              kind: "definition",
              title: "Limited liability",
              statement: "Owners lose only their investment, not personal assets.",
            },
            {
              kind: "property",
              title: "Separate legal identity",
              statement: "A company can own property, contract and sue in its own name.",
            },
          ],
          questions: [
            q1(
              "bs11b-law-01",
              "foundation",
              "Incorporation means:",
              mcq(
                [
                  "Paying more tax",
                  "Registering a business as a separate legal entity",
                  "Closing the business",
                  "Hiring more staff",
                ],
                1,
              ),
              "Registering a business as a separate legal entity",
              ["Incorporation creates a distinct legal person."],
            ),
            q1(
              "bs11b-law-02",
              "foundation",
              "In Kenya, companies are registered through:",
              mcq(
                ["KRA only", "The Business Registration Service (BRS)", "The Central Bank", "County offices only"],
                1,
              ),
              "The Business Registration Service (BRS)",
              ["BRS handles company registration."],
            ),
            q1(
              "bs11b-law-03",
              "foundation",
              "The certificate of incorporation is:",
              mcq(
                [
                  "A tax receipt",
                  "Proof that the company is legally registered",
                  "A share certificate",
                  "A business permit",
                ],
                1,
              ),
              "Proof that the company is legally registered",
              ["Issued by the Registrar after registration."],
            ),
            q1(
              "bs11b-law-04",
              "foundation",
              "Limited liability means shareholders:",
              mcq(
                [
                  "Lose everything if the company fails",
                  "Can only lose the value of their shares",
                  "Must pay all company debts personally",
                  "Cannot sell their shares",
                ],
                1,
              ),
              "Can only lose the value of their shares",
              ["Personal assets are protected."],
            ),
            q1(
              "bs11b-law-05",
              "foundation",
              "The memorandum of association states:",
              mcq(
                [
                  "Daily sales records",
                  "The company's name, objectives and share capital",
                  "Employee salaries",
                  "Tax returns",
                ],
                1,
              ),
              "The company's name, objectives and share capital",
              ["Memorandum defines the company's constitution basics."],
            ),
            bq({
              key: "bs11b-law-06",
              difficulty: "standard",
              prompt: "List three advantages of incorporating a business.",
              answer: text([
                "limited liability for owners; separate legal identity to own property and contract; easier to raise capital by issuing shares",
                "limited liability, separate legal identity, easier capital raising",
              ]),
              finalAnswer:
                 "Limited liability, separate legal identity and easier access to capital",
              steps: [
                ["Give any three advantages", "Limited liability, legal identity, capital raising, continuity, credibility.", "M1"],
                ["All three valid", "Any three correct advantages accepted.", "A1"],
              ],
            }),
            q1(
              "bs11b-law-07",
              "standard",
              "A separate legal identity allows a company to:",
              mcq(
                [
                  "Avoid paying any tax",
                  "Own property, sign contracts and sue or be sued in its own name",
                  "Operate without directors",
                  "Ignore all regulations",
                ],
                1,
              ),
              "Own property, sign contracts and sue or be sued in its own name",
              ["The company is treated as a legal person."],
            ),
            q1(
              "bs11b-law-08",
              "standard",
              "In a company, shareholders are:",
              mcq(
                ["The managers", "The owners who hold shares", "The employees", "The auditors"],
                1,
              ),
              "The owners who hold shares",
              ["Shareholders own; directors manage."],
            ),
            bq({
              key: "bs11b-law-09",
              difficulty: "standard",
              prompt:
                "Outline the steps involved in registering a limited company in Kenya.",
              answer: text([
                "choose a company name and check availability; prepare the memorandum and articles of association; file documents with the BRS and pay fees; receive the certificate of incorporation",
                "name check, memorandum/articles, file with BRS, certificate issued",
              ]),
              finalAnswer:
                 "Choose name, prepare memorandum and articles, file with BRS and pay fees, receive certificate of incorporation",
              steps: [
                ["Early steps", "Name approval, memorandum and articles prepared.", "M1"],
                ["Filing and result", "File with BRS, pay fees, receive certificate.", "A1"],
              ],
            }),
            q1(
              "bs11b-law-10",
              "standard",
              "A private limited company differs from a public limited company because a private company:",
              mcq(
                [
                  "Cannot exist",
                  "Cannot offer shares to the general public",
                  "Has no shareholders",
                  "Pays no tax",
                ],
                1,
              ),
              "Cannot offer shares to the general public",
              ["Plc shares are offered publicly; ltd shares are restricted."],
            ),
            q1(
              "bs11b-law-11",
              "standard",
              "Directors of a company are responsible for:",
              mcq(
                [
                  "Owning the shares",
                  "Managing and controlling the company's affairs",
                  "Paying shareholders dividends personally",
                  "Registering the company",
                ],
                1,
              ),
              "Managing and controlling the company's affairs",
              ["Directors manage; shareholders own."],
            ),
            q1(
              "bs11b-law-12",
              "standard",
              "Which statement about limited liability is TRUE?",
              mcq(
                [
                  "It protects shareholders from all company debts",
                  "It limits losses to the value of shares invested",
                  "It applies to sole traders",
                  "It means the company owes nothing",
                ],
                1,
              ),
              "It limits losses to the value of shares invested",
              ["The company itself still owes its debts."],
            ),
            bq({
              key: "bs11b-law-13",
              difficulty: "standard",
              prompt:
                "Give two reasons why a growing business might choose to incorporate.",
              answer: text([
                "to gain limited liability protecting owners' personal assets; to raise capital easily by issuing shares to investors",
                "limited liability and easier capital raising",
              ]),
              finalAnswer:
                 "Limited liability for owners and easier access to capital through share issues",
              steps: [
                ["Reason 1", "Protect personal assets via limited liability.", "B1"],
                ["Reason 2", "Raise capital by selling shares.", "B1"],
              ],
            }),
            q1(
              "bs11b-law-14",
              "standard",
              "The articles of association contain:",
              mcq(
                [
                  "The company's tax returns",
                  "The internal rules for managing the company",
                  "Shareholder names only",
                  "Bank statements",
                ],
                1,
              ),
              "The internal rules for managing the company",
              ["Articles govern day-to-day company operations."],
            ),
            bq({
              key: "bs11b-law-15",
              difficulty: "advanced",
              prompt:
                "Explain why limited liability encourages investment in companies.",
              answer: text([
                "investors risk only their shares, not personal assets, so they are more willing to put money into companies for returns",
                "limited risk makes investing safer and more attractive",
              ]),
              finalAnswer:
                 "Limited liability caps investors' losses at their shares, making investment less risky and more attractive",
              steps: [
                ["Identify the protection", "Losses limited to shares invested.", "M1"],
                ["Link to investment", "Lower personal risk encourages more investment.", "A1"],
              ],
            }),
            q1(
              "bs11b-law-16",
              "advanced",
              "A company's debts exceed its assets and it cannot pay suppliers. Who is legally responsible for the debts — the company or its shareholders personally?",
              mcq(
                [
                  "Shareholders personally for all debts",
                  "The company itself; shareholders lose only their shares",
                  "The directors' families",
                  "No one is responsible",
                ],
                1,
              ),
              "The company itself; shareholders lose only their shares",
              ["Separate legal identity means the company owes the debts."],
            ),
            bq({
              key: "bs11b-law-17",
              difficulty: "advanced",
              prompt:
                "Describe two ongoing legal obligations of a registered company in Kenya.",
              answer: text([
                "keep proper accounting records and file annual returns; hold annual general meetings and comply with tax (KRA) and Registrar requirements",
                "file returns, keep records, hold AGMs, pay taxes",
              ]),
              finalAnswer:
                 "Keep records, file annual returns, hold meetings and meet KRA and Registrar requirements",
              steps: [
                ["Obligation 1", "Records, annual returns, meetings.", "M1"],
                ["Obligation 2", "Tax compliance with KRA and Registrar filings.", "A1"],
              ],
            }),
            q1(
              "bs11b-law-18",
              "foundation",
              "Winding up a company means:",
              mcq(
                [
                  "Expanding it",
                  "Formally closing it and settling its debts",
                  "Changing its name",
                  "Selling one share",
                ],
                1,
              ),
              "Formally closing it and settling its debts",
              ["Winding up is the legal process of ending a company."],
            ),
            q1(
              "bs11b-law-19",
              "foundation",
              "Shareholders' main right in a company is to:",
              mcq(
                [
                  "Run daily operations",
                  "Share in profits through dividends and vote on major decisions",
                  "Set salaries for all staff",
                  "Register the company",
                ],
                1,
              ),
              "Share in profits through dividends and vote on major decisions",
              ["Ownership rights include dividends and voting."],
            ),
            q1(
              "bs11b-law-20",
              "standard",
              "A trader registered only a business name (not a company). Compared to a limited company, the trader has:",
              mcq(
                [
                  "More protection",
                  "Unlimited personal liability for business debts",
                  "Limited liability",
                  "No tax obligations",
                ],
                1,
              ),
              "Unlimited personal liability for business debts",
              ["A business name does not create limited liability."],
            ),
            bq({
              key: "bs11b-law-21",
              difficulty: "standard",
              prompt:
                "Explain the difference between a shareholder and a director.",
              answer: text([
                "shareholders own the company by holding shares and share profits; directors are appointed managers who run the company's affairs",
                "shareholders own; directors manage",
              ]),
              finalAnswer:
                 "Shareholders own the company and share profits; directors manage its affairs",
              steps: [
                ["Shareholder role", "Owner — holds shares, shares profits.", "M1"],
                ["Director role", "Manager — runs daily affairs.", "A1"],
              ],
            }),
            q1(
              "bs11b-law-22",
              "standard",
              "The Registrar of Companies issues the certificate of incorporation after:",
              mcq(
                [
                  "The first profit is made",
                  "All required documents are filed and fees paid",
                  "The business opens its shop",
                  "Employees are hired",
                ],
                1,
              ),
              "All required documents are filed and fees paid",
              ["Registration must be completed first."],
            ),
            q1(
              "bs11b-law-23",
              "advanced",
              "Why must a company keep separate accounts from its owners' personal finances?",
              mcq(
                [
                  "It is optional",
                  "To preserve the separate legal identity and limited liability of the company",
                  "To pay more tax",
                  "To confuse shareholders",
                ],
                1,
              ),
              "To preserve the separate legal identity and limited liability of the company",
              ["Mixing funds can pierce the corporate veil."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "insurance-and-digital-business",
      title: "Insurance and Digital Business",
      description:
        "Understand insurance principles, types and regulation, and the growth of e-commerce and digital payments in Kenya.",
      concepts: [
        makeConcept({
          slug: "insurance-principles-and-types",
          title: "Insurance principles and types",
          summary:
            "Explain the principles of insurance, common types of cover and the role of the regulator in Kenya.",
          lesson: {
            objectives: [
              "Explain the principles of insurance",
              "Identify common types of insurance",
              "Describe the role of the Insurance Regulatory Authority",
            ],
            explanation: [
              "Insurance is a contract where the insurer agrees to compensate the insured against specified losses in exchange for a premium. The core idea is spreading risk: many people pay small premiums so that the few who suffer losses are compensated.",
              "Key principles include: utmost good faith (both parties must disclose all relevant facts honestly), insurable interest (you must stand to lose if the insured event happens), indemnity (compensation restores the loss, not profit), contribution and subrogation (the insurer may recover from third parties), and proximate cause (the loss must be caused by the insured event).",
              "Common types include life insurance (covering death or old age), fire and marine insurance (property and goods in transit), motor insurance (vehicles — third-party cover is compulsory in Kenya), health insurance (medical costs, e.g. NHIF/SHA), and agricultural insurance (crops and livestock against drought or disease).",
              "In Kenya, the Insurance Regulatory Authority (IRA) licenses insurers, approves premiums and protects policyholders. Premiums paid build a fund from which claims are settled; insurers invest premiums to earn returns. A policy document states the cover, exclusions, premium and claims process.",
            ],
            keyFacts: [
              {
                title: "Premium",
                statement: "The amount paid for insurance cover.",
              },
              {
                title: "Indemnity",
                statement: "Compensation restores the loss, not creates profit.",
              },
              {
                title: "Utmost good faith",
                statement: "Both parties must disclose all relevant facts.",
              },
              {
                title: "IRA",
                statement: "Insurance Regulatory Authority — licences insurers.",
              },
            ],
            workedExample: {
              problem:
"A trader insures her shop against fire for a KSh 5,000 premium. The shop burns down causing KSh 2 million damage. Explain what happens under indemnity.",
              steps: [
                "The insurer compensates the actual loss up to the policy limit.",
                "She receives KSh 2 million (or policy limit) — restoring her position, not a profit.",
              ],
              answer:
                "The insurer pays the actual loss (up to the policy limit) — indemnity means she is restored, not enriched",
            },
            commonMistakes: [
              "Thinking insurance is a way to make profit — it only restores losses",
              "Hiding facts from the insurer — breach of utmost good faith voids the policy",
              "Confusing premium (payment) with claim (compensation)",
            ],
            realLifeLink:
              "Kenyan drivers must have motor insurance; the July 2023 motor third-party insurance law made it compulsory and raised minimum cover.",
            diagrams: [insuranceCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Insurance",
              statement:
                "A contract transferring risk of loss to an insurer for a premium.",
            },
            {
              kind: "principle",
              title: "Indemnity",
              statement: "Compensation puts the insured back as if no loss occurred.",
            },
            {
              kind: "principle",
              title: "Utmost good faith",
              statement: "Full honest disclosure by both parties.",
            },
            {
              kind: "principle",
              title: "Insurable interest",
              statement: "The insured must have something to lose.",
            },
          ],
          questions: [
            q1(
              "bs11b-ins-01",
              "foundation",
              "Insurance is a contract where the insurer agrees to:",
              mcq(
                [
                  "Lend money to the insured",
                  "Compensate specified losses in exchange for a premium",
                  "Sell goods to the insured",
                  "Manage the insured's business",
                ],
                1,
              ),
              "Compensate specified losses in exchange for a premium",
              ["Premium buys protection."],
              insuranceCycle,
            ),
            q1(
              "bs11b-ins-02",
              "foundation",
              "A premium is:",
              mcq(
                ["The compensation paid", "The amount paid for insurance cover", "A type of tax", "The policy limit"],
                1,
              ),
              "The amount paid for insurance cover",
              ["Premium = payment; claim = compensation."],
            ),
            q1(
              "bs11b-ins-03",
              "foundation",
              "Which type of insurance covers death or old age?",
              mcq(
                ["Fire insurance", "Life insurance", "Marine insurance", "Motor insurance"],
                1,
              ),
              "Life insurance",
              ["Life cover protects dependants."],
            ),
            q1(
              "bs11b-ins-04",
              "foundation",
              "The principle of indemnity means insurance:",
              mcq(
                [
                  "Makes a profit for the insured",
                  "Restores the insured to their previous position after a loss",
                  "Pays double the loss",
                  "Covers all possible events",
                ],
                1,
              ),
              "Restores the insured to their previous position after a loss",
              ["Indemnity = no gain, no loss."],
            ),
            q1(
              "bs11b-ins-05",
              "foundation",
              "In Kenya, insurance companies are regulated by the:",
              mcq(
                ["Central Bank of Kenya", "Insurance Regulatory Authority (IRA)", "KRA", "NSE"],
                1,
              ),
              "Insurance Regulatory Authority (IRA)",
              ["IRA licences insurers and protects policyholders."],
            ),
            bq({
              key: "bs11b-ins-06",
              difficulty: "standard",
              prompt: "State the principle of utmost good faith and what it requires.",
              answer: text([
                "both the insurer and insured must disclose all relevant facts honestly when taking out the policy; hiding facts can void the policy",
                "full honest disclosure of all material facts",
              ]),
              finalAnswer:
                 "Both parties must disclose all relevant facts honestly; concealment can void the policy",
              steps: [
                ["Define the principle", "Honesty and full disclosure.", "M1"],
                ["State the requirement", "All material facts disclosed by both sides.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-07",
              "standard",
              "Insurable interest means the insured person must:",
              mcq(
                [
                  "Be rich",
                  "Have something to lose if the insured event happens",
                  "Work for the insurer",
                  "Pay no premium",
                ],
                1,
              ),
              "Have something to lose if the insured event happens",
              ["You cannot insure what you do not stand to lose."],
            ),
            q1(
              "bs11b-ins-08",
              "standard",
              "Which insurance is compulsory for vehicle owners in Kenya?",
              mcq(
                ["Life insurance", "Motor third-party insurance", "Marine insurance", "Fire insurance"],
                1,
              ),
              "Motor third-party insurance",
              ["Third-party motor cover is legally required."],
            ),
            bq({
              key: "bs11b-ins-09",
              difficulty: "standard",
              prompt: "Name three types of insurance and what each covers.",
              answer: text([
                "life (death/old age), fire (property damage), motor (vehicles), marine (goods in transit), health (medical), agricultural (crops/livestock)",
                "life, fire, motor, health or agricultural covers",
              ]),
              finalAnswer:
                 "Any three: life, fire, motor, marine, health, agricultural",
              steps: [
                ["Name three types", "Life, fire, motor, marine, health, agricultural.", "M1"],
                ["Match each to its cover", "Correct pairing of type and risk.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-10",
              "standard",
              "After paying claims, insurers invest premiums mainly to:",
              mcq(
                [
                  "Avoid paying future claims",
                  "Earn returns so they can meet future claims and stay solvent",
                  "Give money to shareholders only",
                  "Pay taxes",
                ],
                1,
              ),
              "Earn returns so they can meet future claims and stay solvent",
              ["Premiums must grow to cover claims."],
            ),
            q1(
              "bs11b-ins-11",
              "standard",
              "A policy document typically states all EXCEPT:",
              mcq(
                [
                  "The cover provided",
                  "The premium payable",
                  "The exact profit the insured will make",
                  "The exclusions",
                ],
                2,
              ),
              "The exact profit the insured will make",
              ["Insurance restores losses; it does not guarantee profit."],
            ),
            bq({
              key: "bs11b-ins-12",
              difficulty: "standard",
              prompt:
                "Explain how insurance spreads risk.",
              answer: text([
                "many people pay small premiums into a common fund; when a few suffer losses, the fund compensates them, so each person's risk is shared by all",
                "many pay small premiums; losses are shared from the pool",
              ]),
              finalAnswer:
                 "Many pay small premiums into a pool that compensates the few who suffer losses",
              steps: [
                ["Pooling mechanism", "Premiums collected from many policyholders.", "M1"],
                ["Risk sharing", "The pool pays claims for the few who lose.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-13",
              "standard",
              "Subrogation allows the insurer to:",
              mcq(
                [
                  "Raise the premium at will",
                  "Recover costs from a third party responsible for the loss",
                  "Cancel any policy",
                  "Refuse all claims",
                ],
                1,
              ),
              "Recover costs from a third party responsible for the loss",
              ["The insurer steps into the insured's shoes after paying."],
            ),
            bq({
              key: "bs11b-ins-14",
              difficulty: "standard",
              prompt:
                "A farmer pays an annual premium for crop insurance. Drought destroys half his harvest. Explain what he can claim and why.",
              answer: text([
                "he can claim compensation for the insured loss caused by drought, up to the policy limit, because the insured event occurred",
                "claim for drought damage up to policy limit",
              ]),
              finalAnswer:
                 "He claims for the drought loss up to the policy limit, as drought was the insured event",
              steps: [
                ["Check the insured event", "Drought is covered by the policy.", "M1"],
                ["State the claim", "Compensation for actual loss up to policy limit.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-15",
              "standard",
              "Which statement about premiums is correct?",
              mcq(
                [
                  "Premiums are refunded if no claim is made",
                  "Higher risk usually means a higher premium",
                  "Premiums are the same for everyone",
                  "Premiums are paid only after a loss",
                ],
                1,
              ),
              "Higher risk usually means a higher premium",
              ["Risk and premium are linked."],
            ),
            bq({
              key: "bs11b-ins-16",
              difficulty: "advanced",
              prompt:
                "Explain why an insurer may refuse to pay a claim even though a policyholder paid premiums for years.",
              answer: text([
                "the loss may not be covered by the policy terms (exclusion), the event may not have occurred, or the policyholder may have breached utmost good faith or policy conditions",
                "loss excluded, event not covered, or breach of policy conditions",
              ]),
              finalAnswer:
                 "The loss may be excluded, not covered by the policy, or the policyholder may have breached the contract terms",
              steps: [
                ["Check coverage", "Loss may fall outside policy terms or exclusions.", "M1"],
                ["Check conduct", "Breach of disclosure or conditions can void cover.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-17",
              "advanced",
              "Two firms insure identical buildings; one is near a fire station, the other in a remote area. Which likely pays the higher premium and why?",
              mcq(
                [
                  "Both pay the same",
                  "The remote-area building — higher risk of fire loss means higher premium",
                  "The one near the fire station — it uses more water",
                  "Premiums depend only on building size",
                ],
                1,
              ),
              "The remote-area building — higher risk of fire loss means higher premium",
              ["Premium reflects risk."],
            ),
            bq({
              key: "bs11b-ins-18",
              difficulty: "advanced",
              prompt:
                "Compare buying insurance with saving money to cover the same risk.",
              answer: text([
                "insurance gives immediate large compensation for a premium but only for insured events; saving builds your own fund slowly and may not cover a sudden large loss",
                "insurance = instant cover for a fee; savings = slow self-insurance",
              ]),
              finalAnswer:
                 "Insurance provides immediate protection for a premium; savings build funds slowly and may not cover sudden large losses",
              steps: [
                ["Insurance", "Premium buys immediate protection against insured risks.", "M1"],
                ["Savings", "Self-funding is slower and limited by what can be saved.", "A1"],
              ],
            }),
            q1(
              "bs11b-ins-19",
              "foundation",
              "Health insurance in Kenya includes schemes such as:",
              mcq(
                ["M-Pesa", "NHIF / Social Health Authority (SHA)", "NSE", "KPLC"],
                1,
              ),
              "NHIF / Social Health Authority (SHA)",
              ["NHIF and SHA provide health cover."],
            ),
            q1(
              "bs11b-ins-20",
              "foundation",
              "A claim is:",
              mcq(
                [
                  "The premium paid",
                  "A request for compensation after an insured loss",
                  "The policy document",
                  "An investment return",
                ],
                1,
              ),
              "A request for compensation after an insured loss",
              ["Claim follows a covered loss."],
            ),
            q1(
              "bs11b-ins-21",
              "standard",
              "Which principle requires the insured to actually have something to lose?",
              mcq(
                ["Indemnity", "Insurable interest", "Subrogation", "Contribution"],
                1,
              ),
              "Insurable interest",
              ["You cannot insure what you do not stand to lose."],
            ),
            bq({
              key: "bs11b-ins-22",
              difficulty: "standard",
              prompt:
                "Give two reasons why a business should take out insurance.",
              answer: text([
                "to protect against losses that could bankrupt the business (fire, theft, accident); to meet legal requirements such as motor third-party cover and to give customers confidence",
                "protection against losses and legal compliance",
              ]),
              finalAnswer:
                 "Protection against potentially ruinous losses and meeting legal obligations",
              steps: [
                ["Reason 1", "Financial protection against insured risks.", "B1"],
                ["Reason 2", "Legal compliance or stakeholder confidence.", "B1"],
              ],
            }),
            q1(
              "bs11b-ins-23",
              "advanced",
              "Why do insurers refuse to insure against certain events like war or intentional self-damage?",
              mcq(
                [
                  "They are not allowed to",
                  "Such events are uninsurable — losses must be accidental and fortuitous, not deliberate or catastrophic beyond pooling",
                  "Premiums would be too low",
                  "Policies always cover everything",
                ],
                1,
              ),
              "Such events are uninsurable — losses must be accidental and fortuitous, not deliberate or catastrophic beyond pooling",
              ["Insurance covers fortuitous losses, not deliberate acts."],
            ),
          ],
        }),
        makeConcept({
          slug: "e-commerce-and-digital-business",
          title: "E-commerce and digital business",
          summary:
            "Explain e-commerce models, digital payment systems and the benefits and risks of doing business online in Kenya.",
          lesson: {
            objectives: [
              "Define e-commerce and its main models",
              "Describe digital payment systems used in Kenya",
              "Evaluate benefits and risks of online business",
            ],
            explanation: [
              "E-commerce is buying and selling goods and services over the internet. The main models are B2C (business to consumer, e.g. Jumia or a firm's website), B2B (business to business, e.g. a wholesaler selling to retailers online), C2C (consumer to consumer, e.g. selling used goods on social media) and B2G (business to government, e.g. supplying tenders online).",
              "Digital payments have transformed Kenyan e-commerce: M-Pesa and mobile money allow instant payment without banks; bank apps, cards and paybills enable transfers; escrow services hold money until goods are delivered. Delivery is handled by couriers, boda services or own logistics.",
              "Benefits include reaching customers nationwide and beyond borders, lower costs (no physical shop needed), 24-hour trading, easy price comparison for customers, and data on customer behaviour. Small businesses can start with just a WhatsApp catalogue or Instagram page.",
              "Risks include fraud and online scams, cybercrime and data theft, unreliable internet and logistics in some areas, customer distrust of paying before delivery, and heavy competition. Successful digital businesses invest in secure payment gateways, clear return policies and customer support.",
            ],
            keyFacts: [
              {
                title: "B2C",
                statement: "Business sells directly to consumers online.",
              },
              {
                title: "M-Pesa",
                statement: "Mobile money enabling instant digital payments.",
              },
              {
                title: "C2C",
                statement: "Consumers sell to each other, e.g. via social media.",
              },
              {
                title: "Digital risk",
                statement: "Fraud, scams, data theft and delivery failures.",
              },
            ],
            workedExample: {
              problem:
"A farmer in Nakuru wants to sell vegetables to buyers in Nairobi without travelling daily. Suggest a digital approach.",
              steps: [
                "List produce and prices on WhatsApp or a simple website.",
                "Take M-Pesa payments and deliver via courier or bus.",
              ],
              answer:
                "Sell via WhatsApp/website with M-Pesa payment and courier delivery — reaching Nairobi buyers without daily travel",
            },
            commonMistakes: [
              "Thinking e-commerce needs a big website — social media and WhatsApp work",
              "Assuming online sales are risk-free — fraud and delivery problems exist",
              "Confusing B2C (business to consumer) with C2C (consumer to consumer)",
            ],
            realLifeLink:
              "Jumia and Kilimall made online shopping mainstream in Kenya, while M-Pesa turned phones into banks — together they power Kenyan e-commerce.",
            diagrams: [ecommerceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "E-commerce",
              statement: "Buying and selling goods and services over the internet.",
            },
            {
              kind: "property",
              title: "Reach",
              statement: "Online business can serve customers beyond local areas.",
            },
            {
              kind: "principle",
              title: "Trust",
              statement: "Secure payments and reliable delivery build online trust.",
            },
          ],
          questions: [
            q1(
              "bs11b-ecom-01",
              "foundation",
              "E-commerce is:",
              mcq(
                [
                  "Selling only in physical shops",
                  "Buying and selling goods and services over the internet",
                  "A type of tax",
                  "Printing receipts",
                ],
                1,
              ),
              "Buying and selling goods and services over the internet",
              ["E-commerce = online trade."],
              ecommerceFlow,
            ),
            q1(
              "bs11b-ecom-02",
              "foundation",
              "A business selling directly to consumers through its website is using which model?",
              mcq(["B2B", "B2C", "C2C", "B2G"], 1),
              "B2C",
              ["Business to consumer."],
            ),
            q1(
              "bs11b-ecom-03",
              "foundation",
              "Selling used phones to other individuals on social media is:",
              mcq(["B2C", "C2C", "B2B", "G2C"], 1),
              "C2C",
              ["Consumer to consumer."],
            ),
            q1(
              "bs11b-ecom-04",
              "foundation",
              "Which digital payment is most widely used in Kenya?",
              mcq(
                ["Bank cheques", "M-Pesa mobile money", "Cash only", "Postal orders"],
                1,
              ),
              "M-Pesa mobile money",
              ["M-Pesa enables instant mobile payments."],
            ),
            q1(
              "bs11b-ecom-05",
              "foundation",
              "A major benefit of e-commerce for a small business is:",
              mcq(
                [
                  "It removes all risks",
                  "Reaching customers beyond the local area at lower cost",
                  "No need for delivery",
                  "Guaranteed profits",
                ],
                1,
              ),
              "Reaching customers beyond the local area at lower cost",
              ["Online trade widens the market."],
            ),
            bq({
              key: "bs11b-ecom-06",
              difficulty: "standard",
              prompt: "Name the four main e-commerce models and give one example of each.",
              answer: text([
                "B2C (Jumia selling to consumers), B2B (wholesaler selling to retailers online), C2C (selling used goods on social media), B2G (supplying government tenders online)",
                "B2C, B2B, C2C, B2G with examples",
              ]),
              finalAnswer: "B2C, B2B, C2C and B2G — business-consumer, business-business, consumer-consumer, business-government",
              steps: [
                ["Name the models", "B2C, B2B, C2C, B2G.", "M1"],
                ["Give examples", "Any correct example for each.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-07",
              "standard",
              "Digital payments in Kenya include all EXCEPT:",
              mcq(
                ["M-Pesa", "Bank mobile apps and cards", "Paybill and till numbers", "Barter only"],
                3,
              ),
              "Barter only",
              ["Barter is exchange of goods, not digital payment."],
            ),
            q1(
              "bs11b-ecom-08",
              "standard",
              "A major risk of selling online is:",
              mcq(
                [
                  "Too many customers",
                  "Fraud, scams and disputes over delivery or payment",
                  "No competition",
                  "Free advertising",
                ],
                1,
              ),
              "Fraud, scams and disputes over delivery or payment",
              ["Online trade carries fraud and trust risks."],
            ),
            bq({
              key: "bs11b-ecom-09",
              difficulty: "standard",
              prompt:
                "Explain two ways a small Kenyan business can start selling online cheaply.",
              answer: text([
                "create a WhatsApp catalogue or social media page showing products and prices; accept M-Pesa payments and arrange delivery by courier or boda",
                "WhatsApp/social media catalogue plus M-Pesa payment and delivery",
              ]),
              finalAnswer:
                 "Use WhatsApp or social media as a catalogue and accept M-Pesa with arranged delivery",
              steps: [
                ["Channel", "WhatsApp catalogue, Instagram or simple website.", "M1"],
                ["Payment and delivery", "M-Pesa payments and courier/boda delivery.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-10",
              "standard",
              "E-commerce allows a business to trade:",
              mcq(
                [
                  "Only during office hours",
                  "24 hours a day, seven days a week",
                  "Only with cash",
                  "Only locally",
                ],
                1,
              ),
              "24 hours a day, seven days a week",
              ["Online stores never close."],
            ),
            q1(
              "bs11b-ecom-11",
              "standard",
              "Customer trust in e-commerce is mainly built through:",
              mcq(
                [
                  "Lower prices only",
                  "Secure payment options, clear policies and reliable delivery",
                  "Hiding contact details",
                  "Avoiding descriptions",
                ],
                1,
              ),
              "Secure payment options, clear policies and reliable delivery",
              ["Trust comes from security and reliability."],
            ),
            bq({
              key: "bs11b-ecom-12",
              difficulty: "standard",
              prompt:
                "Give two advantages and two disadvantages of e-commerce for a business.",
              answer: text([
                "advantages: wider market reach and lower operating costs; disadvantages: fraud risk and dependence on internet/logistics",
                "reach and low cost vs fraud and connectivity risks",
              ]),
              finalAnswer:
                 "Advantages: wider reach, lower costs; disadvantages: fraud risk, reliance on internet and delivery",
              steps: [
                ["Advantages", "Market reach, lower costs, 24-hour trading.", "M1"],
                ["Disadvantages", "Fraud, connectivity, delivery problems.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-13",
              "standard",
              "B2B e-commerce means:",
              mcq(
                [
                  "Selling to individual shoppers",
                  "One business selling to another business",
                  "Consumers trading among themselves",
                  "Selling to government only",
                ],
                1,
              ),
              "One business selling to another business",
              ["B2B = business to business."],
            ),
            q1(
              "bs11b-ecom-14",
              "standard",
              "Which Kenyan platform is a leading general online marketplace?",
              mcq(
                ["KPLC", "Jumia", "KRA", "NSE"],
                1,
              ),
              "Jumia",
              ["Jumia is a major Kenyan e-commerce marketplace."],
            ),
            bq({
              key: "bs11b-ecom-15",
              difficulty: "advanced",
              prompt:
                "A clothing shop wants to expand sales beyond its town. Evaluate whether going online is a good strategy.",
              answer: text([
                "yes if it can reach more customers at low cost via social media and M-Pesa; but it must handle delivery, fraud risk and competition, so it needs secure payments and reliable logistics",
                "good for reach and cost but needs delivery, security and trust",
              ]),
              finalAnswer:
                 "Going online widens reach cheaply but requires solving delivery, fraud and trust issues",
              steps: [
                ["Benefits", "Wider reach, lower costs, longer trading hours.", "M1"],
                ["Challenges", "Delivery, fraud, competition, need for trust.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-16",
              "advanced",
              "An online seller receives payment but never delivers the goods. This is an example of:",
              mcq(
                ["Legitimate trade", "E-commerce fraud / scam risk", "B2B trade", "A subsidy"],
                1,
              ),
              "E-commerce fraud / scam risk",
              ["Non-delivery after payment is a classic online scam."],
            ),
            bq({
              key: "bs11b-ecom-17",
              difficulty: "advanced",
              prompt:
                "Explain how M-Pesa changed e-commerce in Kenya.",
              answer: text([
                "it gave millions of Kenyans a simple way to pay digitally without bank accounts, making online purchases quick and accessible even in rural areas",
                "mobile money made digital payment easy and accessible nationwide",
              ]),
              finalAnswer:
                 "M-Pesa gave Kenyans simple digital payment, enabling online trade even without bank accounts",
              steps: [
                ["Payment access", "Mobile money works without bank accounts.", "M1"],
                ["Effect on e-commerce", "Quick, accessible payments nationwide boosted online trade.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-18",
              "foundation",
              "A website or app where goods are bought and sold is called:",
              mcq(
                ["A ledger", "An e-commerce platform", "A trial balance", "A budget"],
                1,
              ),
              "An e-commerce platform",
              ["Platforms host online buying and selling."],
            ),
            q1(
              "bs11b-ecom-19",
              "foundation",
              "Online businesses can gather useful data about:",
              mcq(
                [
                  "Nothing",
                  "Customer preferences, popular products and buying habits",
                  "Weather only",
                  "Only staff names",
                ],
                1,
              ),
              "Customer preferences, popular products and buying habits",
              ["Online transactions generate customer data."],
            ),
            q1(
              "bs11b-ecom-20",
              "standard",
              "Poor internet connectivity in some rural areas mainly affects e-commerce by:",
              mcq(
                [
                  "Improving sales",
                  "Limiting access for customers and businesses in those areas",
                  "Reducing prices",
                  "Increasing delivery speed",
                ],
                1,
              ),
              "Limiting access for customers and businesses in those areas",
              ["Connectivity is a key infrastructure need."],
            ),
            bq({
              key: "bs11b-ecom-21",
              difficulty: "standard",
              prompt:
                "State two ways a business can reduce the risk of fraud in online sales.",
              answer: text([
                "use secure payment gateways/escrow and verify customers; use clear return policies and confirm orders before delivery",
                "secure payments/escrow and verification plus clear policies",
              ]),
              finalAnswer:
                 "Use secure payment/escrow systems, verify customers and apply clear delivery and return policies",
              steps: [
                ["Payment security", "Escrow, verified gateways, order confirmation.", "M1"],
                ["Policy/verification", "Clear returns policy and customer checks.", "A1"],
              ],
            }),
            q1(
              "bs11b-ecom-22",
              "standard",
              "B2G e-commerce refers to:",
              mcq(
                [
                  "Business selling to consumers",
                  "Business supplying goods or services to government online",
                  "Consumer selling to consumer",
                  "Government taxing businesses",
                ],
                1,
              ),
              "Business supplying goods or services to government online",
              ["B2G = business to government."],
            ),
            q1(
              "bs11b-ecom-23",
              "advanced",
              "Why might a purely online business struggle in parts of Kenya despite low costs?",
              mcq(
                [
                  "Online businesses cannot exist in Kenya",
                  "Unreliable internet, delivery challenges and customer preference for inspecting goods before buying",
                  "Digital payments are not available",
                  "Too many customers",
                ],
                1,
              ),
              "Unreliable internet, delivery challenges and customer preference for inspecting goods before buying",
              ["Infrastructure and trust limit online trade."],
            ),
          ],
        }),
      ],
    },
  ],
};
