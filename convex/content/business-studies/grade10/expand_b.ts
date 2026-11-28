import {
  flow,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 10 Business Studies — expansion strand.
 * Covers topics not in money_management.ts or business_environment.ts:
 * accounting records and financial statements, cash flow, business law and
 * taxation, insurance and risk, human resource management, and e-commerce.
 * Question keys are prefixed "bs10b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const booksTable = table(
  ["Book of prime entry", "What is recorded in it", "Example entry"],
  [
    ["Sales journal", "Credit sales of goods", "Sold goods on credit to Baraka Stores"],
    ["Purchases journal", "Credit purchases of goods", "Bought stock on credit from a wholesaler"],
    ["Cash book", "All cash and bank transactions", "Received cash for sales; paid rent in cash"],
    ["Petty cash book", "Small day-to-day cash expenses", "Bought stamps and transport for the office"],
    ["Returns books", "Goods returned to or by the business", "Customer returned damaged goods"],
  ],
  "Books of prime entry and what they record",
);

const accountingCycle = ring(
  "The accounting cycle",
  [
    ["Record transactions", "Enter every sale, purchase and expense in the books."],
    ["Post to ledgers", "Transfer entries from books of prime entry to ledgers."],
    ["Prepare trial balance", "Check that debits equal credits."],
    ["Adjust and close", "Make adjustments, then prepare financial statements."],
    ["Audit and report", "Check the accounts and report to owners and authorities."],
  ],
  {
    centre: "Cycle",
    caption:
      "The accounting cycle turns raw records into reliable financial statements.",
  },
);

const statementsTable = table(
  ["Financial statement", "What it shows", "Main users"],
  [
    ["Income statement", "Whether the business made a profit or a loss over a period", "Owners, managers, banks, KRA"],
    ["Balance sheet", "What the business owns, owes and is worth at a point in time", "Owners, lenders, investors"],
    ["Cash flow statement", "Money coming in and going out over a period", "Managers, banks, owners"],
    ["Trial balance", "A check that total debits equal total credits", "Bookkeepers, auditors"],
  ],
  "Key financial statements and what they show",
);

const cashFlowFlow = flow(
  "Categories in a cash flow statement",
  [
    ["Operating activities", "Cash from trading: receipts from customers and payments to suppliers."],
    ["Investing activities", "Cash for long-term assets: buying or selling equipment and premises."],
    ["Financing activities", "Cash from owners and lenders: capital introduced and loans repaid."],
    ["Net cash flow", "Total cash in minus cash out for the period."],
  ],
  {
    caption:
      "The cash flow statement groups cash movements into operating, investing and financing.",
  },
);

const taxTable = table(
  ["Tax", "Who pays it", "Collected by"],
  [
    ["Income tax", "Individuals and companies on profits", "KRA"],
    ["Value Added Tax (VAT)", "Consumers, collected by businesses on taxable goods", "KRA via registered businesses"],
    ["PAYE", "Employees, deducted by employers from wages", "Employer remits to KRA"],
    ["Withholding tax", "Businesses on certain payments like interest and dividends", "KRA"],
    ["Excise duty", "Consumers, on specific goods like fuel and alcohol", "KRA"],
  ],
  "Main taxes in Kenya",
);

const insuranceTypes = table(
  ["Type of insurance", "What it covers", "Example"],
  [
    ["Motor insurance", "Vehicles against accidents and theft", "Comprehensive cover for a delivery van"],
    ["Fire and burglary", "Buildings, stock and equipment against fire and theft", "Shop premises and goods"],
    ["Marine insurance", "Goods in transit by sea, air or land", "Coffee exported through Mombasa port"],
    ["Personal accident", "Death or injury of a person", "Cover for a trader's life"],
    ["Health insurance (NHIF/SHA)", "Medical costs", "NHIF cover for hospital bills"],
  ],
  "Common types of insurance in Kenya",
);

const insuranceCycle = ring(
  "How insurance works",
  [
    ["Identify risks", "List what could go wrong: fire, accident, theft, illness."],
    ["Choose a policy", "Pick an insurer and pay the premium."],
    ["Share the risk", "The insurer pools premiums from many policyholders."],
    ["Claim on loss", "If a covered event happens, the insured claims compensation."],
    ["Insurer pays", "The insurer pays the claim, spreading losses across premiums."],
  ],
  {
    centre: "Insurance",
    caption:
      "Insurance transfers the financial burden of a risk from one person to many.",
  },
);

const hrFlow = flow(
  "Steps in hiring an employee",
  [
    ["Identify the need", "Decide which role is vacant and what skills are needed."],
    ["Advertise and recruit", "Advertise the job and collect applications."],
    ["Screen and select", "Shortlist candidates, interview them and check references."],
    ["Appoint and induct", "Offer the job, sign the contract and orient the new employee."],
    ["Train and develop", "Train the employee and support ongoing skills development."],
  ],
  { caption: "Good hiring brings in the right people and helps them perform." },
);

const motivationTable = table(
  ["Motivational factor", "Example in a business", "Type"],
  [
    ["Wages and salaries", "Fair pay plus bonuses for good work", "Financial"],
    ["Job security", "Permanent contracts instead of casual work", "Non-financial"],
    ["Recognition", "Awarding the best salesperson of the month", "Non-financial"],
    ["Working conditions", "Safe workplace and reasonable working hours", "Non-financial"],
    ["Training and promotion", "Courses and chances to move up", "Non-financial"],
  ],
  "Financial and non-financial ways to motivate workers",
);

const ecomFlow = flow(
  "How an online sale works",
  [
    ["Customer browses", "The customer finds goods on a website, social media or app."],
    ["Places an order", "The customer orders and pays by M-Pesa, card or bank transfer."],
    ["Business confirms", "The business confirms stock, packs the order and arranges delivery."],
    ["Delivery", "The goods reach the customer by courier, boda or pickup."],
    ["Follow-up", "Customer service handles returns, feedback and repeat orders."],
  ],
  { caption: "E-commerce lets a business sell to customers anywhere, anytime." },
);

const commsTable = table(
  ["Channel", "Best for", "Example"],
  [
    ["Face-to-face", "Negotiation, sensitive matters, building trust", "Meeting a supplier in person"],
    ["Telephone and video calls", "Quick questions and discussions", "Calling a customer about an order"],
    ["Email and letters", "Formal records, invoices, notices", "Sending a quotation or contract"],
    ["Notice boards and memos", "Instructions to all staff", "Announcing a policy change"],
    ["Social media and messaging", "Marketing and quick updates", "WhatsApp updates to customers"],
  ],
  "Business communication channels",
);

const ecomNet = net(
  "E-commerce in a Kenyan small business",
  [
    ["cust", "Customers", 0.1, 0.5, "people", "result"],
    ["web", "Online shop or social media", 0.4, 0.25, "globe", "process"],
    ["pay", "Payment: M-Pesa or card", 0.4, 0.75, "battery", "process"],
    ["biz", "Business", 0.7, 0.5, "factory", "process"],
    ["log", "Delivery by courier", 0.9, 0.75, "car", "process"],
  ],
  [
    ["cust", "web", "browse and order"],
    ["web", "biz", "order sent"],
    ["biz", "pay", "invoice sent"],
    ["pay", "biz", "payment confirmed"],
    ["biz", "log", "goods dispatched"],
    ["log", "cust", "goods delivered"],
  ],
  [
    ["Customers find goods online.", "Websites and social media act as the shop front."],
    ["Orders go straight to the business.", "The business checks stock before confirming."],
    ["Payment is made electronically.", "M-Pesa and cards are the most common methods."],
    ["Goods are delivered to the customer.", "Couriers, boda riders or pickup points are used."],
  ],
  {
    caption:
      "E-commerce connects a business to customers through the internet and mobile money.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Accounting, Law and Modern Business Operations             */
/* ------------------------------------------------------------------ */

export const businessStudies10ExpandB: StrandSeed = {
  slug: "accounting-law-and-modern-operations",
  title: "Accounting, Law and Modern Operations",
  subStrands: [
    {
      slug: "accounting-and-financial-records",
      title: "Accounting and Financial Records",
      description:
        "Record business transactions in books of prime entry and ledgers, and prepare and interpret financial statements and cash flow.",
      concepts: [
        makeConcept({
          slug: "bookkeeping-and-accounting-records",
          title: "Bookkeeping and accounting records",
          summary:
            "Explain bookkeeping, books of prime entry, ledgers, double entry and the trial balance.",
          lesson: {
            objectives: [
              "Define bookkeeping and accounting",
              "Name the books of prime entry and what each records",
              "Explain double entry and the purpose of a trial balance",
            ],
            explanation: [
              "Bookkeeping is the day-to-day recording of a business's financial transactions; accounting is the wider process of summarising, analysing and reporting those records. Every transaction — a sale, a purchase, an expense — must be recorded accurately and promptly.",
              "Transactions are first recorded in books of prime entry. The sales journal records credit sales; the purchases journal records credit purchases; the cash book records all cash and bank transactions; the petty cash book records small day-to-day expenses like transport and stamps. Special journals exist for returns.",
              "Double entry bookkeeping records every transaction twice — once as a debit and once as a credit — so that the two sides of the accounts always balance. Entries from the books of prime entry are then posted to ledgers, where each account (like the cash account or sales account) collects all related transactions.",
              "At the end of a period, a trial balance is prepared to check that total debits equal total credits. If they do not balance, an error must be found and corrected before financial statements are prepared. A trial balance does not prove the accounts are correct — errors of omission or commission can still exist — but it catches most mistakes.",
            ],
            keyFacts: [
              {
                title: "Bookkeeping",
                statement:
                  "The day-to-day recording of financial transactions.",
              },
              {
                title: "Books of prime entry",
                statement:
                  "Journals and cash books where transactions are first recorded.",
              },
              {
                title: "Double entry",
                statement: "Every transaction is recorded as a debit and a credit.",
              },
              {
                title: "Trial balance",
                statement:
                  "A check that total debits equal total credits.",
              },
            ],
            workedExample: {
              problem:
                "A trader sells goods for KSh 5,000 cash. Explain how this transaction is recorded under double entry bookkeeping.",
              steps: [
                "First it is entered in the cash book (a book of prime entry).",
                "Then it is posted to the ledger: debit the cash account (asset increases), credit the sales account (income increases).",
              ],
              answer:
                "Cash account debited KSh 5,000; sales account credited KSh 5,000",
            },
            commonMistakes: [
              "Thinking bookkeeping and accounting are the same — bookkeeping is recording, accounting includes analysis and reporting",
              "Believing a trial balance proves accounts are error-free — some errors do not affect the balance",
              "Recording transactions late or not at all — records must be complete and up to date",
            ],
            realLifeLink:
              "Even small Kenyan businesses now use simple accounting apps or hire a bookkeeper, because clean records are needed for bank loans, KRA compliance and measuring profit.",
            diagrams: [booksTable, accountingCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Bookkeeping",
              statement:
                "Recording a business's financial transactions day by day.",
            },
            {
              kind: "definition",
              title: "Double entry",
              statement:
                "Recording every transaction as both a debit and a credit.",
            },
            {
              kind: "principle",
              title: "Trial balance",
              statement:
                "Total debits must equal total credits before statements are prepared.",
            },
          ],
          questions: [
            q1(
              "bs10b-books-01",
              "foundation",
              "Bookkeeping is best defined as:",
              mcq(
                [
                  "Recording a business's financial transactions",
                  "Preparing the annual budget",
                  "Paying workers their wages",
                  "Advertising the business",
                ],
                0,
              ),
              "Recording a business's financial transactions",
              ["Bookkeeping is the recording of transactions.", "Recall the definition."],
            ),
            q1(
              "bs10b-books-02",
              "foundation",
              "Which book of prime entry records all cash and bank transactions?",
              mcq(
                ["Sales journal", "Purchases journal", "Cash book", "Petty cash book"],
                2,
              ),
              "Cash book",
              ["The cash book handles all cash and bank transactions.", "Recall books of prime entry."],
            ),
            q1(
              "bs10b-books-03",
              "foundation",
              "The petty cash book is used for:",
              mcq(
                [
                  "Small day-to-day expenses like transport and stamps",
                  "Large bank transfers only",
                  "Sales on credit",
                  "Payroll records",
                ],
                0,
              ),
              "Small day-to-day expenses like transport and stamps",
              ["Petty cash covers small expenses.", "Recall the petty cash book."],
            ),
            q1(
              "bs10b-books-04",
              "foundation",
              "Under double entry bookkeeping, every transaction is recorded:",
              mcq(
                [
                  "Once only",
                  "Twice — as a debit and a credit",
                  "Only when the customer pays",
                  "Only at year end",
                ],
                1,
              ),
              "Twice — as a debit and a credit",
              ["Double entry means debit and credit.", "Recall the principle."],
            ),
            q1(
              "bs10b-books-05",
              "foundation",
              "A trial balance is prepared to check that:",
              mcq(
                [
                  "The business made a profit",
                  "Total debits equal total credits",
                  "Customers paid their debts",
                  "Stock levels are correct",
                ],
                1,
              ),
              "Total debits equal total credits",
              ["A trial balance checks debit-credit equality.", "Recall the purpose."],
            ),
            q1(
              "bs10b-books-06",
              "foundation",
              "Credit sales of goods are first recorded in the:",
              mcq(
                ["Cash book", "Sales journal", "Petty cash book", "Ledger only"],
                1,
              ),
              "Sales journal",
              ["Credit sales go to the sales journal first.", "Recall books of prime entry."],
            ),
            q1(
              "bs10b-books-07",
              "foundation",
              "Transactions recorded in books of prime entry are then:",
              mcq(
                [
                  "Deleted",
                  "Posted to the ledgers",
                  "Sent to customers",
                  "Burnt at year end",
                ],
                1,
              ),
              "Posted to the ledgers",
              ["Entries are posted from journals to ledgers.", "Recall the flow."],
            ),
            q1(
              "bs10b-books-08",
              "foundation",
              "Which of the following is a book of prime entry?",
              mcq(
                ["The balance sheet", "The purchases journal", "The income statement", "The cash flow statement"],
                1,
              ),
              "The purchases journal",
              ["Journals and cash books are books of prime entry.", "Recall the concept."],
            ),
            q1(
              "bs10b-books-09",
              "foundation",
              "A ledger is best described as:",
              mcq(
                [
                  "A book that collects all transactions for each account",
                  "A record of staff salaries only",
                  "A list of customers",
                  "A bank statement",
                ],
                0,
              ),
              "A book that collects all transactions for each account",
              ["Ledgers group transactions by account.", "Recall the ledger."],
            ),
            q1(
              "bs10b-books-10",
              "foundation",
              "Which of these is an asset account?",
              mcq(["Sales", "Cash", "Rent expense", "Capital"], 1),
              "Cash",
              ["Cash is what the business owns — an asset.", "Recall account types."],
            ),
            q1(
              "bs10b-books-11",
              "standard",
              "A business bought stock for KSh 12,000 on credit. Give the double entry for this transaction.",
              text(
                ["Debit purchases account KSh 12,000, credit purchases journal/accounts payable KSh 12,000", "purchases debited 12,000; creditor/supplier credited 12,000"],
              ),
              "Purchases debited KSh 12,000; supplier/creditors credited KSh 12,000",
              [
                "Debit the asset/expense received, credit the source.",
                "Apply double entry to a credit purchase.",
              ],
            ),
            q1(
              "bs10b-books-12",
              "standard",
              "Explain why records must be kept up to date, not just at year end.",
              text(
                ["up-to-date records allow daily control of cash and debtors, early detection of errors, and reliable information for decisions and audits", "records support control, decisions and tax compliance throughout the year"],
              ),
              "Up-to-date records allow daily control, early detection of errors and reliable decision-making",
              ["Give reasons beyond 'it is required'.", "Explain the benefit of timely records."],
            ),
            q1(
              "bs10b-books-13",
              "standard",
              "A trial balance does not agree — debits exceed credits by KSh 450. What should the bookkeeper do?",
              text(
                ["look for an error of omission, commission or original entry, correct it, and re-total the trial balance", "find and correct the error until debits equal credits"],
              ),
              "Find and correct the error (omission, commission or wrong amount) until debits equal credits",
              ["An unbalanced trial balance signals an error.", "State the corrective action."],
            ),
            q1(
              "bs10b-books-14",
              "standard",
              "State two differences between the cash book and the petty cash book.",
              text(
                ["cash book records all cash and bank transactions; petty cash book records only small day-to-day expenses", "cash book is for main cash/bank; petty cash is for small expenses"],
              ),
              "Cash book records all cash and bank transactions; petty cash book records small day-to-day expenses",
              ["Give one difference on scope and one on size of transactions.", "Compare the two books."],
            ),
            q1(
              "bs10b-books-15",
              "standard",
              "Why are credit purchases recorded in the purchases journal rather than the cash book?",
              text(
                ["credit purchases involve no cash payment now; they are owed to the supplier and must be tracked separately from cash transactions", "they are paid later, not in cash, so they go in the purchases journal"],
              ),
              "Credit purchases involve no immediate cash payment, so they are recorded in the purchases journal",
              ["Separate cash from credit transactions.", "Explain the reason for separate journals."],
            ),
            q1(
              "bs10b-books-16",
              "standard",
              "A customer returned goods worth KSh 2,000. Which book records this and why?",
              text(
                ["sales returns journal — goods returned by customers reduce sales and must be recorded separately", "returns journal, to record goods coming back from customers"],
              ),
              "The sales returns journal — to record goods returned by customers",
              ["Returns are recorded in returns books.", "Identify the correct journal."],
            ),
            q1(
              "bs10b-books-17",
              "standard",
              "Explain the meaning of 'posting' in bookkeeping.",
              text(
                ["transferring entries from the books of prime entry to the individual accounts in the ledger", "copying journal entries into the ledgers"],
              ),
              "Posting is transferring entries from books of prime entry to ledger accounts",
              ["Define posting precisely.", "Recall the posting step."],
            ),
            q1(
              "bs10b-books-18",
              "standard",
              "Kamau paid KSh 8,000 wages in cash. State which book records this first and which ledger account is debited.",
              text(
                ["cash book; wages expense account", "cash book, debit wages account"],
              ),
              "Cash book; wages expense account debited",
              ["Cash payments go to the cash book first.", "Identify the debited account."],
            ),
            q1(
              "bs10b-books-19",
              "standard",
              "An error is discovered after the trial balance has been prepared. Explain the correct procedure.",
              text(
                ["correct the error in the appropriate account or journal, update the ledger, and prepare a corrected trial balance", "rectify the entry and re-check that debits equal credits"],
              ),
              "Correct the error, update the ledger and prepare a corrected trial balance",
              ["Errors are fixed at source then re-checked.", "State the procedure."],
            ),
            q1(
              "bs10b-books-20",
              "standard",
              "Name two advantages of keeping proper accounting records for a small business.",
              text(
                ["shows whether the business is profitable; helps secure loans and meet KRA requirements; helps detect errors and fraud", "any two of: profit measurement, loan applications, tax compliance, error detection, business planning"],
              ),
              "Any two: measuring profit, securing loans, KRA compliance, detecting errors, planning",
              ["Give two distinct advantages.", "Relate records to business needs."],
            ),
            q1(
              "bs10b-books-21",
              "advanced",
              "A trader's trial balance shows total debits of KSh 98,000 and total credits of KSh 100,000. Identify two possible causes and explain how each would be found.",
              text(
                ["a credit entry may have been omitted or a debit under-recorded by KSh 2,000; check each journal total against the ledger and re-add columns", "omission or wrong amount; verify journal-to-ledger posting and re-total"],
              ),
              "Possible omitted credit or under-recorded debit of KSh 2,000; check journals against ledgers and re-total",
              ["The difference is KSh 2,000.", "Give causes and a detection method."],
            ),
            q1(
              "bs10b-books-22",
              "advanced",
              "Explain why a business that sells mostly on credit needs a debtors' (receivables) ledger in addition to the general ledger.",
              text(
                ["it records how much each credit customer owes and payments received, enabling the business to chase debts and know total money owed to it", "it tracks each debtor's balance so debts can be followed up"],
              ),
              "A debtors' ledger tracks each credit customer's balance so debts can be monitored and collected",
              ["Credit sales create debts to track.", "Explain the subsidiary ledger's role."],
            ),
            q1(
              "bs10b-books-23",
              "advanced",
              "Otieno sold goods worth KSh 15,000, of which KSh 5,000 was on credit. Describe the entries in the books of prime entry for this sale.",
              text(
                ["KSh 10,000 cash sale recorded in the cash book; KSh 5,000 credit sale recorded in the sales journal", "split into cash book (10,000) and sales journal (5,000)"],
              ),
              "KSh 10,000 in the cash book and KSh 5,000 in the sales journal",
              ["Split cash and credit portions.", "Record each in the correct book."],
            ),
            q1(
              "bs10b-books-24",
              "advanced",
              "Discuss why some errors can pass through an agreed trial balance, giving two examples.",
              text(
                ["errors of omission (transaction never recorded), commission (wrong account but correct amount), or compensating errors can leave debits equal to credits while the accounts are still wrong", "omission, commission or compensating errors do not unbalance the trial balance"],
              ),
              "Errors of omission, commission or compensating errors can leave the trial balance agreeing while accounts are wrong",
              ["Give two valid error types.", "Explain why balance still agrees."],
            ),
          ],
        }),
        makeConcept({
          slug: "financial-statements-and-cash-flow",
          title: "Financial statements and cash flow",
          summary:
            "Prepare and interpret the income statement, balance sheet, cash flow statement and trial balance.",
          lesson: {
            objectives: [
              "Distinguish the main financial statements",
              "Interpret profit, assets, liabilities and cash flow",
              "Explain why a profitable business can still run out of cash",
            ],
            explanation: [
              "The income statement (profit and loss account) shows whether a business made a profit or a loss over a period. It lists income — mainly sales — then deducts expenses to arrive at profit or loss. Profit means income exceeded expenses; a loss means expenses exceeded income.",
              "The balance sheet shows the financial position at a point in time: what the business owns (assets), what it owes (liabilities), and the owner's stake (capital). It follows the accounting equation: assets = liabilities + capital. A strong balance sheet has enough assets to cover debts.",
              "The cash flow statement tracks actual money coming in and going out over a period — from operating activities (trading), investing (buying equipment) and financing (loans, owner's capital). It differs from the income statement because it records when cash actually moves, not when sales or expenses are recognised.",
              "A business can be profitable on paper yet run out of cash — for example, if most sales are on credit, the profit is owed by customers but bills must still be paid now. Managing cash flow — collecting debts quickly, controlling stock and timing payments — is as important as making a profit.",
            ],
            keyFacts: [
              {
                title: "Income statement",
                statement:
                  "Shows profit or loss over a period: income minus expenses.",
              },
              {
                title: "Balance sheet",
                statement:
                  "Shows assets, liabilities and capital at a point in time.",
              },
              {
                title: "Cash flow",
                statement:
                  "Tracks actual cash receipts and payments over a period.",
              },
              {
                title: "Accounting equation",
                statement: "Assets = liabilities + capital.",
              },
            ],
            workedExample: {
              problem:
                "A shop has sales of KSh 200,000 and expenses of KSh 150,000, but KSh 120,000 of sales were on credit and unpaid. Is the business profitable, and does it have enough cash?",
              steps: [
                "Profit = 200,000 − 150,000 = KSh 50,000 profit.",
                "But only KSh 80,000 of sales was cash received; unpaid credit sales mean cash may be short for paying expenses.",
              ],
              answer:
                "KSh 50,000 profit on paper, but cash may be insufficient because KSh 120,000 is still owed by credit customers",
            },
            commonMistakes: [
              "Confusing profit with cash — profit includes credit sales not yet collected",
              "Thinking the balance sheet covers a period — it is a snapshot at one date",
              "Ignoring cash flow because the income statement shows a profit",
            ],
            realLifeLink:
              "Many Kenyan SMEs collapse not because they are unprofitable but because customers pay late — poor cash flow management is a leading cause of small business failure.",
            diagrams: [statementsTable, cashFlowFlow],
          },
          principles: [
            {
              kind: "formula",
              title: "Profit",
              statement: "Profit = income − expenses (a loss if negative).",
            },
            {
              kind: "formula",
              title: "Accounting equation",
              statement: "Assets = liabilities + capital.",
            },
            {
              kind: "principle",
              title: "Cash flow management",
              statement:
                "Collect debts quickly and time payments so cash is always available.",
            },
          ],
          questions: [
            q1(
              "bs10b-fin-01",
              "foundation",
              "The income statement shows:",
              mcq(
                [
                  "What the business owns and owes at one date",
                  "Whether the business made a profit or loss over a period",
                  "Only the cash in the till",
                  "The list of employees",
                ],
                1,
              ),
              "Whether the business made a profit or loss over a period",
              ["Income statement covers a period and shows profit/loss.", "Recall the statement."],
            ),
            q1(
              "bs10b-fin-02",
              "foundation",
              "The balance sheet shows the position:",
              mcq(
                [
                  "Over a whole year",
                  "At a point in time",
                  "Only for cash transactions",
                  "Of competitors",
                ],
                1,
              ),
              "At a point in time",
              ["A balance sheet is a snapshot at one date.", "Recall the concept."],
            ),
            q1(
              "bs10b-fin-03",
              "foundation",
              "Profit is calculated as:",
              mcq(
                [
                  "Income plus expenses",
                  "Income minus expenses",
                  "Assets minus capital",
                  "Sales minus stock only",
                ],
                1,
              ),
              "Income minus expenses",
              ["Profit = income − expenses.", "Recall the formula."],
            ),
            q1(
              "bs10b-fin-04",
              "foundation",
              "Which statement tracks actual money coming in and going out?",
              mcq(
                ["Income statement", "Balance sheet", "Cash flow statement", "Trial balance"],
                2,
              ),
              "Cash flow statement",
              ["Cash flow tracks real cash movements.", "Recall the statement."],
            ),
            q1(
              "bs10b-fin-05",
              "foundation",
              "In the accounting equation, assets equal:",
              mcq(
                [
                  "Liabilities plus capital",
                  "Income minus expenses",
                  "Debits minus credits",
                  "Sales plus stock",
                ],
                0,
              ),
              "Liabilities plus capital",
              ["Assets = liabilities + capital.", "Recall the equation."],
            ),
            q1(
              "bs10b-fin-06",
              "foundation",
              "Liabilities on a balance sheet are:",
              mcq(
                ["What the business owns", "What the business owes", "The owner's savings", "Total sales"],
                1,
              ),
              "What the business owes",
              ["Liabilities are debts owed.", "Recall balance sheet items."],
            ),
            q1(
              "bs10b-fin-07",
              "foundation",
              "A business with income of KSh 90,000 and expenses of KSh 70,000 has made:",
              mcq(["A loss of KSh 20,000", "A profit of KSh 20,000", "A profit of KSh 160,000", "Break-even"], 1),
              "A profit of KSh 20,000",
              ["90,000 − 70,000 = 20,000 profit.", "Calculate profit."],
            ),
            q1(
              "bs10b-fin-08",
              "foundation",
              "Which of these is an asset?",
              mcq(["A bank loan", "Shop premises", "Wages owed", "Owner's drawings"], 1),
              "Shop premises",
              ["Premises are owned — an asset.", "Recall asset vs liability."],
            ),
            q1(
              "bs10b-fin-09",
              "foundation",
              "The main purpose of financial statements is to:",
              mcq(
                [
                  "Replace bookkeeping",
                  "Show the financial performance and position of a business",
                  "Pay employees",
                  "Set prices",
                ],
                1,
              ),
              "Show the financial performance and position of a business",
              ["Statements report performance and position.", "Recall their purpose."],
            ),
            q1(
              "bs10b-fin-10",
              "foundation",
              "When expenses exceed income, the business has made:",
              mcq(["A profit", "A loss", "A surplus", "Capital"], 1),
              "A loss",
              ["Expenses > income means a loss.", "Recall profit vs loss."],
            ),
            q1(
              "bs10b-fin-11",
              "standard",
              "A business has cash sales of KSh 60,000 and credit sales of KSh 40,000, with expenses of KSh 75,000. Calculate profit and explain the cash position.",
              num(25000, "KSh"),
              "Profit KSh 25,000; but only KSh 60,000 cash received, so cash may be tight",
              ["Income = 60,000 + 40,000 = 100,000; profit = 25,000.", "Compute profit and note credit sales."],
            ),
            q1(
              "bs10b-fin-12",
              "standard",
              "Explain why a profitable business can still fail for lack of cash.",
              text(
                ["profit includes credit sales not yet collected; expenses must be paid in cash now, so a business can owe more cash than it holds", "credit sales earn profit but no immediate cash, while bills are due immediately"],
              ),
              "Profit includes uncollected credit sales while expenses need cash now, so cash can run out",
              ["Distinguish profit from cash.", "Explain the cash gap."],
            ),
            q1(
              "bs10b-fin-13",
              "standard",
              "List the three main activities shown in a cash flow statement.",
              text(
                ["operating activities, investing activities and financing activities", "operating, investing, financing"],
              ),
              "Operating, investing and financing activities",
              ["Name all three categories.", "Recall cash flow categories."],
            ),
            q1(
              "bs10b-fin-14",
              "standard",
              "A trader's balance sheet shows assets of KSh 500,000, liabilities of KSh 200,000. What is the capital?",
              num(300000, "KSh"),
              "KSh 300,000",
              ["Capital = assets − liabilities = 500,000 − 200,000.", "Apply the accounting equation."],
            ),
            q1(
              "bs10b-fin-15",
              "standard",
              "State two users of financial statements and why each needs them.",
              text(
                ["owners/managers use them to judge performance; banks/KRA use them to assess creditworthiness and tax; investors use them to decide where to invest", "any two: owners for decisions, banks for loans, KRA for tax, investors for investment"],
              ),
              "Any two: owners (decisions), banks (loans), KRA (tax), investors (investment)",
              ["Name user and their use.", "Match statements to users."],
            ),
            q1(
              "bs10b-fin-16",
              "standard",
              "Distinguish between the income statement and the cash flow statement.",
              text(
                ["income statement records income and expenses when earned or incurred; cash flow records only when cash is actually received or paid", "income statement is accrual-based; cash flow is cash-based"],
              ),
              "Income statement is accrual-based; cash flow records actual cash movements",
              ["Contrast recognition timing.", "Explain the difference."],
            ),
            q1(
              "bs10b-fin-17",
              "standard",
              "Buying a delivery van for KSh 800,000 appears in which cash flow category and why?",
              text(
                ["investing activities — buying a long-term asset is an investment in the business", "investing, because it is a capital purchase"],
              ),
              "Investing activities — buying a long-term asset",
              ["Classify the transaction.", "Identify the cash flow category."],
            ),
            q1(
              "bs10b-fin-18",
              "standard",
              "A business owes suppliers KSh 45,000 and customers owe it KSh 70,000. Explain the effect on cash flow if customers pay on time.",
              text(
                ["collecting the KSh 70,000 brings in cash that can settle the KSh 45,000 owed to suppliers and leave surplus; late collection would strain cash", "receipts improve cash available to pay suppliers"],
              ),
              "Customer payments bring in KSh 70,000 cash to settle the KSh 45,000 owed to suppliers",
              ["Relate receipts to payments.", "Explain the cash effect."],
            ),
            q1(
              "bs10b-fin-19",
              "standard",
              "Give two ways a business can improve its cash flow.",
              text(
                ["collect credit sales faster; control stock purchases; negotiate longer payment terms with suppliers; reduce unnecessary expenses", "any two: faster collection, stock control, supplier terms, expense cuts"],
              ),
              "Any two: faster debt collection, stock control, longer supplier terms, cutting expenses",
              ["Give two valid actions.", "Link action to cash flow."],
            ),
            q1(
              "bs10b-fin-20",
              "standard",
              "The trial balance is not a financial statement, yet it is essential. Explain its role.",
              text(
                ["it checks that debits equal credits before preparing statements, helping to detect errors early so statements are reliable", "it is a check for errors before statements are drawn up"],
              ),
              "The trial balance checks debit-credit equality to detect errors before preparing statements",
              ["Explain its checking role.", "State why it matters."],
            ),
            q1(
              "bs10b-fin-21",
              "advanced",
              "Aminah's shop shows a profit of KSh 80,000 but she has only KSh 10,000 in the bank and must pay KSh 60,000 in wages tomorrow. Analyse her situation and recommend three actions.",
              text(
                ["profit is not cash: most sales are likely unpaid credit; she must collect debts urgently, delay non-essential spending, arrange an overdraft or supplier credit, and offer cash discounts for prompt payment", "collect debts fast, arrange financing, cut spending, offer early-payment discounts"],
              ),
              "She is profitable but illiquid; collect credit debts, arrange an overdraft and cut spending",
              ["Identify the profit-cash gap.", "Give three practical actions."],
            ),
            q1(
              "bs10b-fin-22",
              "advanced",
              "Explain how a balance sheet helps a bank decide whether to lend to a business.",
              text(
                ["it shows assets, liabilities and capital at a date, revealing what the business owns, what it owes and whether it could repay a loan; weak liquidity or high liabilities signal risk", "it reveals the business's assets versus debts and ability to repay"],
              ),
              "The balance sheet shows assets versus liabilities and capital, helping the bank judge repayment ability and risk",
              ["Relate statements to lending.", "Explain the bank's use."],
            ),
            q1(
              "bs10b-fin-23",
              "advanced",
              "A company buys a machine on credit for KSh 300,000. State the immediate effect on the balance sheet and explain why cash flow is unaffected.",
              text(
                ["assets rise by KSh 300,000 (machine) and liabilities rise by KSh 300,000 (creditor); no cash moved, so cash flow is unchanged until payment", "assets and liabilities both increase; no cash changed hands yet"],
              ),
              "Assets and liabilities both rise by KSh 300,000; cash flow is unaffected because no cash moved",
              ["Apply the accounting equation.", "Distinguish balance sheet from cash flow."],
            ),
            q1(
              "bs10b-fin-24",
              "advanced",
              "Critically assess the statement: 'If a business shows a profit, it does not need to manage cash.'",
              text(
                ["false — profit includes unpaid credit sales and non-cash items like depreciation; a business can be profitable yet unable to pay bills if cash is tied up in debtors or stock", "the statement is wrong because profit is not the same as cash"],
              ),
              "The statement is wrong — profit includes credit sales and non-cash items; cash must still be managed",
              ["Challenge the claim.", "Give the profit-cash distinction."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "business-law-taxation-and-insurance",
      title: "Business Law, Taxation and Insurance",
      description:
        "Understand basic business law, Kenyan taxes and the role of insurance in managing business risks.",
      concepts: [
        makeConcept({
          slug: "business-law-and-taxation",
          title: "Business law and taxation basics",
          summary:
            "Explain contracts, business registration and the main taxes businesses and individuals pay in Kenya.",
          lesson: {
            objectives: [
              "Define a contract and state the essentials of a valid contract",
              "Explain business registration and basic legal requirements",
              "Describe the main taxes in Kenya and who pays them",
            ],
            explanation: [
              "Business law governs how businesses are formed, operated and dissolved. A contract is a legally binding agreement between two or more parties. For a contract to be valid it needs an offer and acceptance, consideration (something of value exchanged), capacity of the parties, free consent and a lawful object.",
              "In Kenya, businesses must be registered — as a business name, partnership or company — through the Business Registration Service (BRS, formerly eCitizen). Registration gives the business a legal identity, allows it to open bank accounts and is required for tax compliance. Operating an unregistered business is illegal.",
              "Taxation is how government raises revenue. The Kenya Revenue Authority (KRA) collects taxes. Individuals and companies pay income tax on profits. Value Added Tax (VAT) is charged on taxable goods and services and collected by registered businesses. PAYE (Pay As You Earn) is deducted from employees' wages by employers. Other taxes include withholding tax and excise duty.",
              "Every business with taxable supplies must register for VAT if its turnover exceeds the threshold set by KRA, issue tax invoices and remit VAT collected. Failure to comply attracts penalties. Understanding taxes is essential — they are a real cost of doing business and non-compliance can close a business.",
            ],
            keyFacts: [
              {
                title: "Contract",
                statement:
                  "A legally binding agreement needing offer, acceptance, consideration and consent.",
              },
              {
                title: "Registration",
                statement:
                  "Kenyan businesses register through the Business Registration Service.",
              },
              {
                title: "KRA",
                statement: "The Kenya Revenue Authority collects taxes.",
              },
              {
                title: "PAYE",
                statement: "Tax deducted from employees' wages by the employer.",
              },
            ],
            workedExample: {
              problem:
                "A shop owner agrees to supply goods to a school but never registers the business or issues tax invoices. Identify two legal problems.",
              steps: [
                "Operating unregistered is illegal — businesses must register with BRS.",
                "If turnover exceeds the VAT threshold, failing to register for VAT and issue tax invoices breaches KRA rules.",
              ],
              answer:
                "Operating unregistered is illegal, and failing to register for VAT/issue tax invoices breaches tax law",
            },
            commonMistakes: [
              "Thinking small businesses do not need registration — all businesses must register",
              "Confusing VAT (charged on sales) with income tax (on profits)",
              "Believing PAYE is paid by the employee alone — the employer deducts and remits it",
            ],
            realLifeLink:
              "KRA's eTIMS and iTax systems now require businesses to issue electronic tax invoices — non-compliant businesses risk having their PINs and bank accounts restricted.",
            diagrams: [taxTable, accountingCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Contract",
              statement:
                "A legally binding agreement between parties.",
            },
            {
              kind: "definition",
              title: "VAT",
              statement:
                "Value Added Tax charged on taxable goods and services.",
            },
            {
              kind: "principle",
              title: "Compliance",
              statement:
                "Register the business, file returns and remit taxes on time.",
            },
          ],
          questions: [
            q1(
              "bs10b-law-01",
              "foundation",
              "A contract is:",
              mcq(
                [
                  "Any written agreement",
                  "A legally binding agreement between parties",
                  "A type of business ownership",
                  "A tax return",
                ],
                1,
              ),
              "A legally binding agreement between parties",
              ["Contracts are legally binding.", "Recall the definition."],
            ),
            q1(
              "bs10b-law-02",
              "foundation",
              "Which body collects taxes in Kenya?",
              mcq(["Central Bank of Kenya", "Kenya Revenue Authority", "Business Registration Service", "NSSF"], 1),
              "Kenya Revenue Authority",
              ["KRA collects taxes.", "Recall the tax authority."],
            ),
            q1(
              "bs10b-law-03",
              "foundation",
              "VAT stands for:",
              mcq(
                ["Value Added Tax", "Variable Annual Tariff", "Verified Asset Tax", "Vendor Agreement Tax"],
                0,
              ),
              "Value Added Tax",
              ["VAT = Value Added Tax.", "Recall the abbreviation."],
            ),
            q1(
              "bs10b-law-04",
              "foundation",
              "PAYE is:",
              mcq(
                [
                  "A bonus paid to workers",
                  "Tax deducted from employees' wages by the employer",
                  "A type of insurance",
                  "A business registration fee",
                ],
                1,
              ),
              "Tax deducted from employees' wages by the employer",
              ["PAYE is deducted at source.", "Recall PAYE."],
            ),
            q1(
              "bs10b-law-05",
              "foundation",
              "Kenyan businesses are registered through:",
              mcq(
                ["KRA only", "The Business Registration Service", "The police", "The county assembly"],
                1,
              ),
              "The Business Registration Service",
              ["BRS handles business registration.", "Recall the registrar."],
            ),
            q1(
              "bs10b-law-06",
              "foundation",
              "Income tax is paid on:",
              mcq(
                ["Total sales", "Profits", "Stock value", "Number of employees"],
                1,
              ),
              "Profits",
              ["Income tax is levied on profits.", "Recall the tax base."],
            ),
            q1(
              "bs10b-law-07",
              "foundation",
              "Which of these is an essential of a valid contract?",
              mcq(
                ["The contract must be written", "Free consent of the parties", "The contract must be witnessed", "It must be notarised"],
                1,
              ),
              "Free consent of the parties",
              ["Consent must be freely given.", "Recall contract essentials."],
            ),
            q1(
              "bs10b-law-08",
              "foundation",
              "A tax invoice must be issued by a business that:",
              mcq(
                ["Sells only to foreigners", "Is registered for VAT", "Has more than 100 employees", "Is a company only"],
                1,
              ),
              "Is registered for VAT",
              ["VAT-registered businesses issue tax invoices.", "Recall VAT rules."],
            ),
            q1(
              "bs10b-law-09",
              "foundation",
              "Operating an unregistered business in Kenya is:",
              mcq(["Encouraged", "Illegal", "Tax-free", "Optional for small firms"], 1),
              "Illegal",
              ["Registration is mandatory.", "Recall legality of registration."],
            ),
            q1(
              "bs10b-law-10",
              "foundation",
              "Which tax is deducted from an employee's salary before payment?",
              mcq(["VAT", "PAYE", "Excise duty", "Import duty"], 1),
              "PAYE",
              ["PAYE is deducted from wages.", "Recall payroll tax."],
            ),
            q1(
              "bs10b-law-11",
              "standard",
              "Explain the difference between VAT and income tax.",
              text(
                ["VAT is charged on the value of taxable goods and services sold and collected by registered businesses; income tax is charged on profits earned by individuals and companies", "VAT is on sales value, income tax is on profit"],
              ),
              "VAT is charged on sales value; income tax is charged on profits",
              ["Contrast the tax bases.", "Explain each tax clearly."],
            ),
            q1(
              "bs10b-law-12",
              "standard",
              "State three essentials of a valid contract.",
              text(
                ["offer and acceptance, consideration, capacity of parties, free consent and lawful object — any three", "offer/acceptance, consideration, consent, capacity, lawful purpose"],
              ),
              "Any three: offer and acceptance, consideration, capacity, free consent, lawful object",
              ["List three essentials.", "Recall contract law."],
            ),
            q1(
              "bs10b-law-13",
              "standard",
              "Why must a business register with the Business Registration Service?",
              text(
                ["registration gives the business a legal identity, allows it to open bank accounts and contract legally, and is required for tax compliance", "to operate legally, open accounts and comply with tax law"],
              ),
              "Registration gives legal identity, enables banking and contracts, and is needed for tax compliance",
              ["Give benefits of registration.", "Explain why it matters."],
            ),
            q1(
              "bs10b-law-14",
              "standard",
              "A VAT-registered trader sells goods for KSh 100,000 plus VAT at 16%. Calculate the VAT amount and total invoice.",
              num(116000, "KSh"),
              "VAT KSh 16,000; total invoice KSh 116,000",
              ["VAT = 16% of 100,000 = 16,000; total = 116,000.", "Apply the VAT rate."],
            ),
            q1(
              "bs10b-law-15",
              "standard",
              "Explain the role of KRA in relation to a business.",
              text(
                ["KRA registers taxpayers, collects income tax, VAT, PAYE and other taxes, issues PINs, and enforces compliance through audits and penalties", "KRA collects taxes and enforces compliance"],
              ),
              "KRA registers taxpayers, issues PINs, collects taxes and enforces compliance",
              ["Describe KRA's functions.", "Relate KRA to business."],
            ),
            q1(
              "bs10b-law-16",
              "standard",
              "A customer signs an order form but later claims no agreement existed. Explain what determines whether a binding contract exists.",
              text(
                ["a contract exists if there was a clear offer, acceptance, consideration, capacity and free consent for a lawful purpose; the signed order form is evidence of agreement", "check the essentials: offer, acceptance, consideration, consent, lawful object"],
              ),
              "A binding contract exists if offer, acceptance, consideration, capacity, consent and lawful object are present",
              ["Apply contract essentials.", "Use the scenario."],
            ),
            q1(
              "bs10b-law-17",
              "standard",
              "What is a tax invoice and why is it important?",
              text(
                ["a document issued by a VAT-registered business showing goods sold, VAT charged and seller/buyer details; it is proof of transaction for the buyer and required for the seller's VAT returns", "proof of sale showing VAT; needed for VAT compliance and buyer records"],
              ),
              "A tax invoice records the sale and VAT for VAT compliance and buyer records",
              ["Define and state its uses.", "Recall VAT documentation."],
            ),
            q1(
              "bs10b-law-18",
              "standard",
              "Explain two consequences of failing to remit PAYE to KRA.",
              text(
                ["the employer faces penalties and interest from KRA, and may be audited; repeated default can lead to legal action and disruption of business", "penalties, interest and possible legal action by KRA"],
              ),
              "Penalties, interest and possible legal action or audit by KRA",
              ["Give two consequences.", "Explain non-compliance effects."],
            ),
            q1(
              "bs10b-law-19",
              "standard",
              "Distinguish between a business name registration and a company registration.",
              text(
                ["a business name is owned by one or more people trading under a name (like a sole trader or partnership); a company is a separate legal entity owned by shareholders with limited liability", "business name = trading name for individuals; company = separate legal entity with shareholders"],
              ),
              "A business name is a trading name for owners; a company is a separate legal entity owned by shareholders",
              ["Contrast ownership and legal status.", "Explain both forms."],
            ),
            q1(
              "bs10b-law-20",
              "standard",
              "Why is record-keeping important for tax purposes?",
              text(
                ["accurate records of income, expenses and VAT collected are needed to complete tax returns correctly, claim deductions and withstand KRA audits", "records support correct returns, deductions and audit defence"],
              ),
              "Records enable correct tax returns, legitimate deductions and defence in KRA audits",
              ["Link records to tax compliance.", "Explain the connection."],
            ),
            q1(
              "bs10b-law-21",
              "advanced",
              "Baraka Ltd sold goods worth KSh 200,000 to a customer on credit but has not yet received payment. Explain the tax implications for VAT.",
              text(
                ["VAT is due on the supply when the invoice is issued or payment is received, whichever is earlier — the business must account for KSh 32,000 VAT (16% of 200,000) even though cash has not been received", "VAT of KSh 32,000 is due on invoicing regardless of cash receipt"],
              ),
              "VAT of KSh 32,000 is due on the supply/invoice even though payment is on credit",
              ["Apply VAT timing rules.", "Compute the VAT."],
            ),
            q1(
              "bs10b-law-22",
              "advanced",
              "Discuss why business law matters to a small trader who thinks 'the law is only for big companies'.",
              text(
                ["law applies to all businesses regardless of size — contracts can be enforced, unregistered trading is illegal, taxes must be paid, and consumer protection law protects customers; breaking the law can attract fines and closure", "all businesses are bound by law; non-compliance brings penalties and closure"],
              ),
              "Law applies to all businesses — contracts, registration, taxes and consumer protection; breaches bring penalties",
              ["Challenge the assumption.", "Give legal realities for small firms."],
            ),
            q1(
              "bs10b-law-23",
              "advanced",
              "A partnership and a limited company both employ ten workers. Compare their tax and legal differences relevant to the owners.",
              text(
                ["a partnership's profits are taxed as the partners' personal income and partners have unlimited liability; a company pays corporation tax on profits, files company returns, and shareholders have limited liability", "partnership = partners taxed personally with unlimited liability; company = corporation tax with limited liability"],
              ),
              "Partnership profits taxed as partners' income with unlimited liability; company pays corporation tax with limited liability",
              ["Compare tax treatment.", "Compare liability."],
            ),
            q1(
              "bs10b-law-24",
              "advanced",
              "Evaluate the view that paying taxes is a burden businesses should avoid wherever possible.",
              text(
                ["taxes fund public services (roads, security, schools) that businesses rely on; evasion is illegal and attracts penalties; however, businesses can manage taxes legally through proper planning, deductions and compliance", "taxes fund services businesses need; evasion is illegal but legal planning can reduce the burden"],
              ),
              "Taxes fund services businesses need; evasion is illegal but lawful planning reduces the burden",
              ["Weigh the argument.", "Give a balanced judgement."],
            ),
          ],
        }),
        makeConcept({
          slug: "insurance-and-risk-management",
          title: "Insurance and risk management",
          summary:
            "Explain risk, insurance principles, common types of insurance and how businesses use insurance to protect themselves.",
          lesson: {
            objectives: [
              "Define risk and explain how insurance transfers it",
              "Name common types of insurance in Kenya",
              "Explain premiums, claims and the role of the IRA",
            ],
            explanation: [
              "Risk is the possibility of loss or harm. Businesses face many risks — fire, theft, accidents, illness, death of a key person. Unmanaged risks can destroy a business; insurance is one way to manage them.",
              "Insurance is a contract where, in exchange for a premium, an insurer agrees to compensate the insured for specified losses. Many people pay small premiums into a pool; when one suffers a covered loss, the insurer pays from the pool. Insurance transfers the financial burden of risk from the individual to the insurer.",
              "Common types of insurance in Kenya include motor insurance (vehicles), fire and burglary (property and stock), marine insurance (goods in transit), personal accident, health insurance through NHIF/SHA, and business interruption cover. Some are compulsory — for example, motor third-party insurance is required by law for vehicles on Kenyan roads.",
              "The premium is the regular payment for cover; the insured pays it whether or not a loss occurs. When a covered event happens, the insured makes a claim and the insurer assesses and pays compensation. The Insurance Regulatory Authority (IRA) supervises insurers in Kenya to protect policyholders. Businesses should insure valuable assets and key people — the premium is small compared to the potential loss.",
            ],
            keyFacts: [
              {
                title: "Risk",
                statement: "The possibility of loss or harm.",
              },
              {
                title: "Premium",
                statement: "The regular payment made for insurance cover.",
              },
              {
                title: "Claim",
                statement: "A request for compensation after a covered loss.",
              },
              {
                title: "IRA",
                statement: "The Insurance Regulatory Authority supervises insurers in Kenya.",
              },
            ],
            workedExample: {
              problem:
                "A shop owner pays KSh 12,000 a year for fire insurance. Her shop burns down and she claims KSh 2 million. Explain how insurance helped her.",
              steps: [
                "She transferred the risk of fire to the insurer by paying premiums.",
                "After the loss she made a claim; the insurer paid compensation from the premiums of all policyholders.",
              ],
              answer:
                "Insurance replaced her KSh 2 million loss with compensation paid from pooled premiums",
            },
            commonMistakes: [
              "Thinking insurance prevents losses — it compensates for them",
              "Believing premiums are refundable — they are the cost of cover",
              "Assuming all risks are insurable — some losses cannot be insured",
            ],
            realLifeLink:
              "NHIF (now being replaced by the Social Health Authority) covers millions of Kenyans' hospital bills — a national example of pooling health risk.",
            diagrams: [insuranceTypes, insuranceCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Insurance",
              statement:
                "A contract where premiums buy compensation for specified losses.",
            },
            {
              kind: "definition",
              title: "Premium",
              statement: "The regular payment for insurance cover.",
            },
            {
              kind: "principle",
              title: "Risk transfer",
              statement:
                "Insurance moves the financial burden of risk to the insurer.",
            },
          ],
          questions: [
            q1(
              "bs10b-ins-01",
              "foundation",
              "Risk is best defined as:",
              mcq(
                [
                  "A certain loss",
                  "The possibility of loss or harm",
                  "A type of tax",
                  "A business expense",
                ],
                1,
              ),
              "The possibility of loss or harm",
              ["Risk is the possibility of loss.", "Recall the definition."],
            ),
            q1(
              "bs10b-ins-02",
              "foundation",
              "The premium is:",
              mcq(
                [
                  "The compensation paid after a loss",
                  "The regular payment made for insurance cover",
                  "A fine for breaking the law",
                  "The profit of the insurer",
                ],
                1,
              ),
              "The regular payment made for insurance cover",
              ["Premiums buy the cover.", "Recall the term."],
            ),
            q1(
              "bs10b-ins-03",
              "foundation",
              "A claim is:",
              mcq(
                [
                  "The premium paid yearly",
                  "A request for compensation after a covered loss",
                  "A type of policy",
                  "A business registration",
                ],
                1,
              ),
              "A request for compensation after a covered loss",
              ["Claims follow covered losses.", "Recall the term."],
            ),
            q1(
              "bs10b-ins-04",
              "foundation",
              "Which type of insurance covers goods transported by ship?",
              mcq(
                ["Motor insurance", "Marine insurance", "Fire insurance", "Health insurance"],
                1,
              ),
              "Marine insurance",
              ["Marine covers goods in transit by sea.", "Match type to risk."],
            ),
            q1(
              "bs10b-ins-05",
              "foundation",
              "Motor third-party insurance is compulsory in Kenya because it:",
              mcq(
                [
                  "Covers the vehicle owner's own damage only",
                  "Protects other road users from accidents caused by the vehicle",
                  "Is free for all drivers",
                  "Replaces income tax",
                ],
                1,
              ),
              "Protects other road users from accidents caused by the vehicle",
              ["Third-party covers harm to others.", "Recall compulsory cover."],
            ),
            q1(
              "bs10b-ins-06",
              "foundation",
              "NHIF/SHA is a form of:",
              mcq(["Fire insurance", "Health insurance", "Motor insurance", "Marine insurance"], 1),
              "Health insurance",
              ["NHIF/SHA covers medical costs.", "Recall health cover."],
            ),
            q1(
              "bs10b-ins-07",
              "foundation",
              "The body that supervises insurance companies in Kenya is:",
              mcq(
                ["KRA", "Central Bank of Kenya", "Insurance Regulatory Authority", "Business Registration Service"],
                2,
              ),
              "Insurance Regulatory Authority",
              ["IRA regulates insurers.", "Recall the regulator."],
            ),
            q1(
              "bs10b-ins-08",
              "foundation",
              "Insurance works mainly by:",
              mcq(
                [
                  "Preventing all losses",
                  "Pooling premiums to compensate covered losses",
                  "Investing premiums in property",
                  "Fining risky businesses",
                ],
                1,
              ),
              "Pooling premiums to compensate covered losses",
              ["Premiums are pooled across policyholders.", "Recall the mechanism."],
            ),
            q1(
              "bs10b-ins-09",
              "foundation",
              "Fire and burglary insurance typically covers:",
              mcq(
                [
                  "Only the owner's life",
                  "Buildings, stock and equipment against fire and theft",
                  "Vehicle accidents only",
                  "Goods on ships",
                ],
                1,
              ),
              "Buildings, stock and equipment against fire and theft",
              ["It covers property risks.", "Recall the cover."],
            ),
            q1(
              "bs10b-ins-10",
              "foundation",
              "When a covered loss occurs, the insured should:",
              mcq(
                ["Hide the loss", "Make a claim to the insurer", "Sell the business", "Stop paying premiums only"],
                1,
              ),
              "Make a claim to the insurer",
              ["Claims are how compensation is obtained.", "Recall the claim process."],
            ),
            q1(
              "bs10b-ins-11",
              "standard",
              "Explain how insurance transfers risk from an individual to many people.",
              text(
                ["each policyholder pays a small premium into a pool; when one suffers a covered loss the insurer pays from the pool, so no single person bears the whole loss", "premiums are pooled and losses shared across all policyholders"],
              ),
              "Premiums are pooled and covered losses are shared across all policyholders",
              ["Explain pooling and sharing.", "Describe risk transfer."],
            ),
            q1(
              "bs10b-ins-12",
              "standard",
              "State two risks a shop owner should insure against and the type of cover for each.",
              text(
                ["fire — fire insurance; theft/burglary — burglary insurance; stock in transit — marine insurance; owner/worker injury — personal accident; any two", "fire and burglary, or fire and personal accident, etc."],
              ),
              "Any two: fire (fire insurance), theft (burglary insurance), transit (marine), injury (personal accident)",
              ["Name risk and matching cover.", "Apply insurance types."],
            ),
            q1(
              "bs10b-ins-13",
              "standard",
              "Why should a business insure its most valuable assets even though premiums cost money?",
              text(
                ["a single uninsured loss (fire, accident, theft) can wipe out the business; premiums are small compared with the potential loss, so insurance protects survival", "the premium is small relative to the possible loss; insurance protects the business from ruin"],
              ),
              "Premiums are small compared to potential losses; insurance prevents one event from destroying the business",
              ["Weigh cost vs protection.", "Explain the value of insurance."],
            ),
            q1(
              "bs10b-ins-14",
              "standard",
              "Describe the process a policyholder follows after a fire damages insured stock.",
              text(
                ["report the loss to the insurer promptly, complete a claim form with evidence (police report, photos, inventory), the insurer assesses and pays the agreed compensation", "notify insurer, submit claim with evidence, insurer assesses and pays"],
              ),
              "Report the loss, submit a claim with evidence, and the insurer assesses and pays compensation",
              ["List the claim steps.", "Recall the claims process."],
            ),
            q1(
              "bs10b-ins-15",
              "standard",
              "Distinguish between comprehensive motor insurance and third-party motor insurance.",
              text(
                ["comprehensive covers the owner's vehicle for accident, theft and fire plus third-party liability; third-party covers only harm caused to others and is the legal minimum", "comprehensive covers own vehicle too; third-party covers others only"],
              ),
              "Comprehensive covers own vehicle and others; third-party covers only harm to others",
              ["Contrast the two covers.", "Recall motor insurance types."],
            ),
            q1(
              "bs10b-ins-16",
              "standard",
              "Explain two ways insurance benefits a growing business.",
              text(
                ["it protects assets and income from unexpected losses, gives lenders and partners confidence, and allows the business to plan and invest without fearing total loss", "any two: asset protection, lender confidence, business continuity, risk sharing"],
              ),
              "Any two: protecting assets/income, lender confidence, business continuity, enabling investment",
              ["Give two benefits.", "Relate insurance to growth."],
            ),
            q1(
              "bs10b-ins-17",
              "standard",
              "Why is marine insurance important for Kenyan exporters?",
              text(
                ["goods in transit face risks like damage, loss or delay at sea or in transit; marine insurance compensates exporters so they are not ruined by shipment losses", "it covers goods in transit against damage, loss and delay"],
              ),
              "Marine insurance covers goods in transit against damage, loss and delay for exporters",
              ["Identify the transit risk.", "Explain the cover's role."],
            ),
            q1(
              "bs10b-ins-18",
              "standard",
              "A policy states losses from 'wear and tear' are excluded. Explain what this means for the insured.",
              text(
                ["the policy does not cover gradual deterioration from normal use; only sudden insured events like fire or accident are covered, so the insured must maintain assets themselves", "normal wear and tear is not covered; only sudden insured events are"],
              ),
              "Wear and tear is excluded — only sudden insured events are covered; the insured maintains assets",
              ["Interpret the exclusion.", "Explain policy limits."],
            ),
            q1(
              "bs10b-ins-19",
              "standard",
              "How does the IRA protect insurance policyholders in Kenya?",
              text(
                ["it licenses and supervises insurers, ensures they remain solvent, handles complaints and enforces rules so policyholders' claims are honoured", "IRA regulates insurers, checks solvency and handles complaints"],
              ),
              "IRA supervises insurers, ensures solvency and handles policyholder complaints",
              ["State IRA's role.", "Relate to consumer protection."],
            ),
            q1(
              "bs10b-ins-20",
              "standard",
              "Give two examples of risks that cannot easily be insured and explain why.",
              text(
                ["business losses from poor management or bad decisions; risks that are certain or too frequent; losses that cannot be measured — insurers avoid covering these", "poor management losses or certain/frequent losses are hard to insure"],
              ),
              "Losses from poor management or certain/frequent losses are hard or impossible to insure",
              ["Give two uninsurable risks.", "Explain why insurers avoid them."],
            ),
            q1(
              "bs10b-ins-21",
              "advanced",
              "A farmer pays KSh 5,000 yearly for crop insurance. In a drought year his maize crop worth KSh 200,000 fails. Analyse whether insurance helped and what factors determine the payout.",
              text(
                ["if drought is a covered peril and he followed policy conditions (sowed on time, used approved seed), the insurer pays per the policy terms; the premium is small versus the KSh 200,000 loss, so insurance protected him", "payout depends on cover terms and compliance; the premium is small vs the loss"],
              ),
              "Insurance helped if drought was covered and conditions met; the KSh 5,000 premium protected against a KSh 200,000 loss",
              ["Assess the outcome.", "Identify payout conditions."],
            ),
            q1(
              "bs10b-ins-22",
              "advanced",
              "Compare insurance with other ways of managing risk, such as avoidance, reduction and retention.",
              text(
                ["avoidance means not doing the risky activity; reduction means taking precautions; retention means bearing small losses yourself; insurance transfers large risks to an insurer for a premium", "avoidance, reduction, retention self-insure small risks; insurance transfers large risks"],
              ),
              "Avoidance, reduction and retention handle risks internally; insurance transfers large risks for a premium",
              ["List the methods.", "Compare insurance to alternatives."],
            ),
            q1(
              "bs10b-ins-23",
              "advanced",
              "A company refuses to insure its warehouse, arguing premiums are wasted if no fire occurs. Critically evaluate this view.",
              text(
                ["the view ignores risk: premiums are the cost of protection, not a guaranteed return; without insurance one fire could destroy the entire business, so the premium is cheap compared with the possible loss", "premiums are the cost of protection; one uninsured fire could destroy the business"],
              ),
              "The view is wrong — premiums buy protection; one uninsured fire could destroy the business",
              ["Evaluate the argument.", "Explain the economics of insurance."],
            ),
            q1(
              "bs10b-ins-24",
              "advanced",
              "Wanjiru runs a salon and wants to protect herself and her premises. Recommend a suitable insurance package and justify each item.",
              text(
                ["fire/burglary insurance for premises and equipment; personal accident or health cover for herself; motor insurance if she uses a car for home visits; the package covers property, health and liability risks at low cost relative to losses", "fire/burglary for property, personal accident/health for herself, motor if needed"],
              ),
              "Fire/burglary cover for premises, personal accident/health cover for herself, motor cover if needed",
              ["Match risks to covers.", "Justify the package."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "human-resources-and-modern-business",
      title: "Human Resources and Modern Business",
      description:
        "Understand staffing, recruitment, training, motivation and the use of e-commerce and modern communication in business.",
      concepts: [
        makeConcept({
          slug: "human-resource-management",
          title: "Human resource management",
          summary:
            "Explain recruitment, selection, training, motivation and the importance of people to a business.",
          lesson: {
            objectives: [
              "Define human resource management",
              "Describe the steps of recruitment and selection",
              "Explain training and ways to motivate workers",
            ],
            explanation: [
              "Human resource management (HRM) is the process of getting, developing and keeping the right people to help a business achieve its goals. People are a business's most important asset — machines and stock can be replaced, but skilled and motivated workers drive success.",
              "Recruitment is attracting candidates for a job; selection is choosing the best one. The process includes identifying the need, advertising the job, screening applications, interviewing and checking references, then appointing and inducting the new employee. A written contract should be signed and the employee trained on the job.",
              "Training improves workers' skills so they can perform better. It can be on the job (learning by doing) or off the job (courses, workshops). Development goes further, preparing employees for future roles. Well-trained staff make fewer mistakes, give better service and are more productive.",
              "Motivation is what drives workers to work well. Financial motivators include wages, salaries, bonuses and allowances. Non-financial motivators include job security, recognition, good working conditions, training and promotion chances. The best businesses combine both — a well-paid but disrespected worker may still leave.",
            ],
            keyFacts: [
              {
                title: "HRM",
                statement:
                  "Getting, developing and keeping the right people for the business.",
              },
              {
                title: "Recruitment vs selection",
                statement:
                  "Recruitment attracts candidates; selection chooses among them.",
              },
              {
                title: "Training",
                statement:
                  "Improving workers' skills through on-the-job or off-the-job methods.",
              },
              {
                title: "Motivation",
                statement:
                  "Financial and non-financial factors that drive performance.",
              },
            ],
            workedExample: {
              problem:
                "A restaurant wants to hire a chef. Outline the steps from identifying the need to getting the chef started.",
              steps: [
                "Identify the need and job description.",
                "Advertise, screen applications, interview and check references (selection).",
                "Appoint, sign contract, induct and train the chef.",
              ],
              answer:
                "Need → advertise → screen/interview → appoint → induct and train",
            },
            commonMistakes: [
              "Hiring without a job description or clear criteria — leads to wrong hires",
              "Thinking money alone motivates — recognition and conditions matter too",
              "Skipping training — new staff learn by trial and error otherwise",
            ],
            realLifeLink:
              "Kenya's tea and flower industries depend on trained, motivated pickers and packers — poor motivation directly lowers harvest quality and yields.",
            diagrams: [hrFlow, motivationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "HRM",
              statement:
                "Managing people: hiring, developing and retaining staff.",
            },
            {
              kind: "principle",
              title: "Right person",
              statement:
                "Match the employee's skills to the job requirements.",
            },
            {
              kind: "principle",
              title: "Motivation mix",
              statement:
                "Combine financial and non-financial motivators.",
            },
          ],
          questions: [
            q1(
              "bs10b-hr-01",
              "foundation",
              "Human resource management is:",
              mcq(
                [
                  "Managing money and stock",
                  "Getting, developing and keeping the right people",
                  "Advertising products",
                  "Paying taxes",
                ],
                1,
              ),
              "Getting, developing and keeping the right people",
              ["HRM manages people.", "Recall the definition."],
            ),
            q1(
              "bs10b-hr-02",
              "foundation",
              "Recruitment is best described as:",
              mcq(
                [
                  "Choosing the best candidate",
                  "Attracting candidates for a job",
                  "Firing poor workers",
                  "Paying salaries",
                ],
                1,
              ),
              "Attracting candidates for a job",
              ["Recruitment attracts; selection chooses.", "Recall the term."],
            ),
            q1(
              "bs10b-hr-03",
              "foundation",
              "Selection is:",
              mcq(
                [
                  "Advertising the vacancy",
                  "Choosing the best candidate from applicants",
                  "Writing the job description",
                  "Training new staff",
                ],
                1,
              ),
              "Choosing the best candidate from applicants",
              ["Selection picks the candidate.", "Recall the term."],
            ),
            q1(
              "bs10b-hr-04",
              "foundation",
              "Training employees is important because it:",
              mcq(
                [
                  "Replaces experienced workers",
                  "Improves skills, reduces mistakes and raises productivity",
                  "Increases the wage bill only",
                  "Is required only for managers",
                ],
                1,
              ),
              "Improves skills, reduces mistakes and raises productivity",
              ["Training improves performance.", "Recall its purpose."],
            ),
            q1(
              "bs10b-hr-05",
              "foundation",
              "Which of the following is a financial motivator?",
              mcq(
                ["Job security", "Recognition", "Bonus", "Good working conditions"],
                2,
              ),
              "Bonus",
              ["Money-based factors are financial motivators.", "Classify motivators."],
            ),
            q1(
              "bs10b-hr-06",
              "foundation",
              "On-the-job training means:",
              mcq(
                [
                  "Attending a college course",
                  "Learning by doing the actual job",
                  "Reading a manual only",
                  "Watching videos at home",
                ],
                1,
              ),
              "Learning by doing the actual job",
              ["On-the-job = learning while working.", "Recall training types."],
            ),
            q1(
              "bs10b-hr-07",
              "foundation",
              "People are often called a business's most important asset because:",
              mcq(
                [
                  "They are the cheapest resource",
                  "Skilled, motivated workers drive success and cannot be easily replaced",
                  "Machines need no workers",
                  "They are paid last",
                ],
                1,
              ),
              "Skilled, motivated workers drive success and cannot be easily replaced",
              ["People create value.", "Recall the asset idea."],
            ),
            q1(
              "bs10b-hr-08",
              "foundation",
              "Checking references during hiring helps to:",
              mcq(
                [
                  "Increase the salary",
                  "Verify a candidate's claimed qualifications and character",
                  "Avoid advertising",
                  "Skip interviews",
                ],
                1,
              ),
              "Verify a candidate's claimed qualifications and character",
              ["References verify claims.", "Recall the purpose."],
            ),
            q1(
              "bs10b-hr-09",
              "foundation",
              "A job description states:",
              mcq(
                [
                  "The salary only",
                  "The duties, skills and qualities required for the job",
                  "The names of applicants",
                  "The company's profits",
                ],
                1,
              ),
              "The duties, skills and qualities required for the job",
              ["Job descriptions define the role.", "Recall its content."],
            ),
            q1(
              "bs10b-hr-10",
              "foundation",
              "Which is a non-financial motivator?",
              mcq(
                ["Wages", "Commission", "Overtime pay", "Recognition of good work"],
                3,
              ),
              "Recognition of good work",
              ["Recognition is non-financial.", "Classify motivators."],
            ),
            q1(
              "bs10b-hr-11",
              "standard",
              "Describe the steps involved in hiring a new employee.",
              text(
                ["identify the need and prepare a job description; advertise and recruit; screen applications, interview and check references; appoint, sign contract, induct and train", "need → advertise → screen/interview → appoint → induct and train"],
              ),
              "Identify need → advertise → screen/interview/check references → appoint → induct and train",
              ["List the process in order.", "Recall the hiring steps."],
            ),
            q1(
              "bs10b-hr-12",
              "standard",
              "Explain why a business should train its employees.",
              text(
                ["training improves skills and service quality, reduces errors and accidents, raises productivity, and helps the business retain good staff", "better skills, fewer errors, higher productivity and staff retention"],
              ),
              "Training improves skills and quality, reduces errors, raises productivity and retains staff",
              ["Give reasons for training.", "Explain the benefits."],
            ),
            q1(
              "bs10b-hr-13",
              "standard",
              "State three financial and three non-financial ways to motivate workers.",
              text(
                ["financial: wages, bonuses, allowances; non-financial: job security, recognition, training and promotion, good conditions — any three of each", "any three financial and any three non-financial motivators"],
              ),
              "Financial: wages/bonuses/allowances; non-financial: security/recognition/training/promotion/conditions",
              ["Give three of each type.", "Recall motivators."],
            ),
            q1(
              "bs10b-hr-14",
              "standard",
              "Why is a written contract of employment important for both employer and employee?",
              text(
                ["it records agreed terms — duties, pay, hours — protecting both parties if disputes arise and giving the employee legal rights", "it records agreed terms and protects both parties in disputes"],
              ),
              "A contract records agreed terms and protects both parties if disputes arise",
              ["Explain the contract's role.", "Weigh benefits for both sides."],
            ),
            q1(
              "bs10b-hr-15",
              "standard",
              "A shop loses its best salesperson to a competitor. Explain two mistakes the owner may have made.",
              text(
                ["poor motivation (low pay, no recognition or growth chances) and no retention strategy such as training, promotion or benefits drove the employee to leave", "weak motivation and no retention measures caused the resignation"],
              ),
              "Likely poor motivation and lack of retention measures (training, promotion, recognition)",
              ["Identify causes of staff loss.", "Relate to motivation."],
            ),
            q1(
              "bs10b-hr-16",
              "standard",
              "Distinguish between training and development.",
              text(
                ["training teaches the skills needed for the current job; development prepares employees for future roles and broader growth", "training is for the present job; development is for future growth"],
              ),
              "Training teaches current job skills; development prepares for future roles",
              ["Contrast present vs future focus.", "Recall the distinction."],
            ),
            q1(
              "bs10b-hr-17",
              "standard",
              "Explain why interviewing is only one part of effective selection.",
              text(
                ["interviews can be biased or rehearsed; selection should also use application screening, tests, references and probation to choose the best candidate", "interviews alone are unreliable; combine screening, tests and references"],
              ),
              "Interviews alone are unreliable; combine screening, tests, references and probation",
              ["Critique interview-only selection.", "Suggest a fuller process."],
            ),
            q1(
              "bs10b-hr-18",
              "standard",
              "Give two advantages of hiring from within the company versus recruiting externally.",
              text(
                ["internal staff already know the business and culture, need less induction, and it motivates employees by showing promotion chances; disadvantages include limited fresh ideas", "knows the business, cheaper/faster, motivates staff — though fresh ideas may be limited"],
              ),
              "Internal hires know the business, need less induction and motivate staff, but may bring fewer fresh ideas",
              ["Give advantages and a caveat.", "Compare internal vs external hiring."],
            ),
            q1(
              "bs10b-hr-19",
              "standard",
              "A factory wants to improve worker output. Suggest three non-financial motivators it could introduce.",
              text(
                ["recognition awards for best workers, safe and clean working conditions, training and promotion opportunities, staff involvement in decisions — any three", "recognition, better conditions, training/promotion, involvement — any three"],
              ),
              "Any three: recognition, better conditions, training/promotion, involvement in decisions",
              ["Suggest three non-financial motivators.", "Apply the concept."],
            ),
            q1(
              "bs10b-hr-20",
              "standard",
              "Explain the role of induction for a newly hired employee.",
              text(
                ["induction introduces the new employee to the workplace — rules, colleagues, job duties and culture — so they settle quickly and perform well from the start", "it orients the employee to the workplace, rules and job so they settle quickly"],
              ),
              "Induction orients the new employee to the workplace, rules and duties for a quick start",
              ["Define induction.", "Explain its purpose."],
            ),
            q1(
              "bs10b-hr-21",
              "advanced",
              "A small business cannot afford high salaries. Recommend a motivation strategy combining financial and non-financial factors and justify it.",
              text(
                ["offer modest but fair pay with performance bonuses; add non-financial motivators like recognition, flexible hours, training and promotion chances — this keeps costs low while sustaining motivation and reducing staff turnover", "combine fair pay and bonuses with recognition, flexibility, training and promotion"],
              ),
              "Fair pay plus bonuses, combined with recognition, flexibility, training and promotion, sustains motivation at low cost",
              ["Design a mixed strategy.", "Justify for a small budget."],
            ),
            q1(
              "bs10b-hr-22",
              "advanced",
              "Critically assess the view that 'employees are a cost to be minimised'.",
              text(
                ["employees are also an asset: good staff raise productivity, service quality and revenue; minimising staff costs can backfire through errors, high turnover and lost customers; the goal is the right number of motivated staff, not the fewest", "staff are an asset too; cutting them excessively hurts productivity and service"],
              ),
              "The view is one-sided — staff are an asset; cutting them excessively hurts productivity and service",
              ["Challenge the claim.", "Balance cost vs value."],
            ),
            q1(
              "bs10b-hr-23",
              "advanced",
              "A company promotes a top salesperson to manager but he fails because he lacks management skills. Explain what the company got wrong and what it should have done.",
              text(
                ["it promoted on sales skill alone without assessing management ability; it should have identified the role's requirements, assessed the candidate against them, and provided management training before or during the transition", "wrong promotion criteria; needed skills assessment and management training"],
              ),
              "It promoted on the wrong criteria — needed skills assessment for the role and management training",
              ["Diagnose the error.", "Suggest correct practice."],
            ),
            q1(
              "bs10b-hr-24",
              "advanced",
              "Design a simple recruitment plan for hiring two sales assistants for a busy shop, including how to choose between candidates.",
              text(
                ["write a job description; advertise locally and online; screen CVs for experience and reliability; interview shortlisted candidates on communication and customer handling; check two references; appoint on probation with training; choose the candidate who best matches the job's needs", "job description → advertise → screen → interview → references → probation → select best fit"],
              ),
              "Job description → advertise → screen CVs → interview → check references → probation and training → choose best fit",
              ["Give a complete plan.", "Include selection criteria."],
            ),
          ],
        }),
        makeConcept({
          slug: "e-commerce-and-business-communication",
          title: "E-commerce and business communication",
          summary:
            "Explain e-commerce, online payment methods, business communication channels and the role of ICT in modern business.",
          lesson: {
            objectives: [
              "Define e-commerce and describe how online sales work",
              "Identify e-commerce payment methods in Kenya",
              "Compare business communication channels and the benefits of ICT",
            ],
            explanation: [
              "E-commerce is buying and selling goods and services over the internet. A business can sell through its own website, social media pages (Instagram, Facebook, WhatsApp), online marketplaces or apps. Customers browse, order and pay online; the business delivers the goods. E-commerce lets even small businesses reach customers nationwide and beyond.",
              "Online payments in Kenya use mobile money (M-Pesa is dominant), bank transfers, debit and credit cards, and payment gateways linked to websites. Safe online payment requires secure websites, verified accounts and customer education about fraud — never share M-Pesa PINs.",
              "Communication is the exchange of information. Businesses use channels suited to the message: face-to-face for sensitive matters and building trust; telephone and video calls for quick discussions; email and letters for formal records like invoices and contracts; notice boards and memos for staff announcements; and social media or messaging apps for marketing and quick updates.",
              "ICT (information and communication technology) transforms business: computers, internet and phones speed up record-keeping, communication, marketing and payments. E-commerce removes geographical limits; digital records ease accounting; mobile money improves cash flow. However, businesses must guard against cybercrime, ensure reliable internet and train staff to use the technology.",
            ],
            keyFacts: [
              {
                title: "E-commerce",
                statement: "Buying and selling goods and services over the internet.",
              },
              {
                title: "M-Pesa",
                statement:
                  "Kenya's dominant mobile money payment method.",
              },
              {
                title: "Communication channels",
                statement:
                  "Face-to-face, phone, email, notice boards and social media.",
              },
              {
                title: "ICT benefits",
                statement:
                  "Speed, reach, records, payments — with cybercrime risks.",
              },
            ],
            workedExample: {
              problem:
                "A basket-weaving group in Thika wants to sell products nationwide. Recommend two e-commerce options and a payment method.",
              steps: [
                "Sell through social media pages and an online marketplace or own website.",
                "Accept payment by M-Pesa paybill/till and bank transfer.",
              ],
              answer:
                "Social media/marketplace storefronts with M-Pesa or bank transfer payments",
            },
            commonMistakes: [
              "Sharing M-Pesa PINs or paying before verifying a seller — fraud risk",
              "Choosing one channel for everything — match channel to message",
              "Ignoring internet costs and cybercrime when going online",
            ],
            realLifeLink:
              "Jumia and Kilimall proved Kenyan e-commerce can work at scale, while thousands of small traders now sell via Instagram and WhatsApp with M-Pesa paybills.",
            diagrams: [ecomFlow, commsTable, ecomNet],
          },
          principles: [
            {
              kind: "definition",
              title: "E-commerce",
              statement:
                "Buying and selling goods and services electronically.",
            },
            {
              kind: "principle",
              title: "Channel fit",
              statement:
                "Choose the communication channel that suits the message.",
            },
            {
              kind: "principle",
              title: "Digital security",
              statement:
                "Protect online payments and data against fraud.",
            },
          ],
          questions: [
            q1(
              "bs10b-ecom-01",
              "foundation",
              "E-commerce is:",
              mcq(
                [
                  "Selling only in physical shops",
                  "Buying and selling goods and services over the internet",
                  "A type of bank",
                  "Cash-only trading",
                ],
                1,
              ),
              "Buying and selling goods and services over the internet",
              ["E-commerce is online trade.", "Recall the definition."],
            ),
            q1(
              "bs10b-ecom-02",
              "foundation",
              "The most common mobile money payment method in Kenya is:",
              mcq(["PayPal", "M-Pesa", "Bitcoin only", "Cheque"], 1),
              "M-Pesa",
              ["M-Pesa dominates mobile payments.", "Recall the method."],
            ),
            q1(
              "bs10b-ecom-03",
              "foundation",
              "Which of these is an advantage of e-commerce for a small business?",
              mcq(
                [
                  "It requires no internet access",
                  "It reaches customers beyond the local area",
                  "It eliminates all business costs",
                  "It removes the need for products",
                ],
                1,
              ),
              "It reaches customers beyond the local area",
              ["E-commerce widens the market.", "Recall a benefit."],
            ),
            q1(
              "bs10b-ecom-04",
              "foundation",
              "A formal invoice or contract is best sent by:",
              mcq(
                ["Shouting across the office", "Email or letter", "A casual text only", "Word of mouth"],
                1,
              ),
              "Email or letter",
              ["Formal documents go by email/letter.", "Match channel to purpose."],
            ),
            q1(
              "bs10b-ecom-05",
              "foundation",
              "Social media can help a business by:",
              mcq(
                [
                  "Replacing all staff",
                  "Marketing products and communicating with customers",
                  "Eliminating taxes",
                  "Printing receipts",
                ],
                1,
              ),
              "Marketing products and communicating with customers",
              ["Social media markets and communicates.", "Recall its use."],
            ),
            q1(
              "bs10b-ecom-06",
              "foundation",
              "ICT stands for:",
              mcq(
                [
                  "International Commerce Trade",
                  "Information and Communication Technology",
                  "Internet Cash Transfer",
                  "Industrial Costing Tool",
                ],
                1,
              ),
              "Information and Communication Technology",
              ["ICT = Information and Communication Technology.", "Recall the term."],
            ),
            q1(
              "bs10b-ecom-07",
              "foundation",
              "The safest way to pay an unknown online seller is to:",
              mcq(
                ["Send your M-Pesa PIN", "Verify the seller and use secure payment channels", "Pay cash to a stranger", "Share your bank password"],
                1,
              ),
              "Verify the seller and use secure payment channels",
              ["Never share PINs; verify sellers.", "Recall safe payment."],
            ),
            q1(
              "bs10b-ecom-08",
              "foundation",
              "A notice board in an office is mainly used for:",
              mcq(
                [
                  "Private negotiations",
                  "Announcing information to all staff",
                  "Online sales",
                  "Paying salaries",
                ],
                1,
              ),
              "Announcing information to all staff",
              ["Notice boards broadcast to staff.", "Recall the channel."],
            ),
            q1(
              "bs10b-ecom-09",
              "foundation",
              "Which payment method is specific to mobile phones in Kenya?",
              mcq(["Bank cheque", "M-Pesa", "Postal order", "Barter"], 1),
              "M-Pesa",
              ["M-Pesa is mobile money.", "Recall the method."],
            ),
            q1(
              "bs10b-ecom-10",
              "foundation",
              "Face-to-face communication is best for:",
              mcq(
                [
                  "Mass advertising",
                  "Negotiation and building trust",
                  "Sending invoices",
                  "Storing records",
                ],
                1,
              ),
              "Negotiation and building trust",
              ["Face-to-face suits sensitive matters.", "Match channel to purpose."],
            ),
            q1(
              "bs10b-ecom-11",
              "standard",
              "Explain how a small business can start selling online.",
              text(
                ["create a social media page or simple website showcasing products with prices; accept orders by phone, WhatsApp or the site; receive payment by M-Pesa paybill/till or bank transfer; arrange delivery by courier, boda or customer pickup", "set up a page/website, take orders, accept M-Pesa/bank payment, arrange delivery"],
              ),
              "Set up a social media page or website, take orders, accept M-Pesa or bank payment, arrange delivery",
              ["Outline the steps.", "Describe starting e-commerce."],
            ),
            q1(
              "bs10b-ecom-12",
              "standard",
              "State three benefits of using ICT in a business.",
              text(
                ["faster communication and record-keeping; wider market reach through e-commerce; easier payments via mobile money; better storage and retrieval of information — any three", "speed, reach, payments, records — any three"],
              ),
              "Any three: faster communication, wider reach, easier payments, better records",
              ["List three benefits.", "Recall ICT advantages."],
            ),
            q1(
              "bs10b-ecom-13",
              "standard",
              "Compare email and face-to-face communication for handling a customer complaint.",
              text(
                ["face-to-face builds trust and resolves sensitive issues quickly but is limited to present customers; email creates a written record and reaches distant customers but lacks personal touch", "face-to-face builds trust; email gives records and reach"],
              ),
              "Face-to-face builds trust for sensitive issues; email gives records and reaches distant customers",
              ["Contrast the channels.", "Apply to the scenario."],
            ),
            q1(
              "bs10b-ecom-14",
              "standard",
              "Explain two risks of e-commerce and how a business can reduce them.",
              text(
                ["fraud/fake orders — verify buyers, use secure payment and confirm orders; cybercrime/data theft — use strong passwords, secure websites, update software; delivery disputes — clear policies and tracking", "fraud and cybercrime; reduce via verification, security and clear policies"],
              ),
              "Fraud and cybercrime; reduce through verification, secure payments, strong passwords and clear policies",
              ["Name two risks and mitigations.", "Apply risk thinking."],
            ),
            q1(
              "bs10b-ecom-15",
              "standard",
              "Why is a written communication channel important for business transactions?",
              text(
                ["written records (email, letters, invoices) provide evidence of agreements, terms and amounts, helping resolve disputes and supporting accounting and tax records", "written records provide evidence for disputes, accounting and compliance"],
              ),
              "Written records provide evidence for disputes, accounting and tax compliance",
              ["Explain the value of records.", "Relate to transactions."],
            ),
            q1(
              "bs10b-ecom-16",
              "standard",
              "A trader uses WhatsApp to take orders but customers often send wrong details. Suggest two improvements.",
              text(
                ["use order forms or templates requiring name, phone, items and quantities; confirm orders in writing before dispatch; keep a customer database", "standard order forms, written confirmation and a customer database"],
              ),
              "Use order forms, confirm in writing before dispatch, and keep a customer database",
              ["Suggest practical fixes.", "Address the problem."],
            ),
            q1(
              "bs10b-ecom-17",
              "standard",
              "Explain how mobile money has changed business in Kenya.",
              text(
                ["M-Pesa and similar services allow instant payments anywhere, reduce cash handling risks, speed up cash flow, reach unbanked customers and support e-commerce — transforming how small businesses trade", "instant payments, safer than cash, faster cash flow, enables e-commerce"],
              ),
              "Mobile money enables instant safe payments, faster cash flow and e-commerce for businesses",
              ["Describe the change.", "Give examples of impact."],
            ),
            q1(
              "bs10b-ecom-18",
              "standard",
              "Match each message to a suitable channel: (a) announcing a policy change to all staff, (b) negotiating a contract with a supplier, (c) sending an invoice.",
              text(
                ["(a) notice board/memo, (b) face-to-face or video meeting, (c) email or letter", "notice board, face-to-face/meeting, email/letter"],
              ),
              "(a) notice board/memo, (b) face-to-face meeting, (c) email or letter",
              ["Match channel to purpose.", "Apply channel fit."],
            ),
            q1(
              "bs10b-ecom-19",
              "standard",
              "What is a payment gateway and why does an online shop need one?",
              text(
                ["a service that securely processes online payments (cards, bank transfers) between customer and business; it lets the shop accept electronic payments safely and automatically", "a secure payment processor enabling online card/bank payments"],
              ),
              "A payment gateway securely processes online payments for the shop",
              ["Define the gateway.", "Explain its need."],
            ),
            q1(
              "bs10b-ecom-20",
              "standard",
              "Give two challenges a business faces when adopting e-commerce.",
              text(
                ["need reliable internet and devices; risk of fraud and cybercrime; delivery/logistics costs; competition from established online sellers; customer trust in online shopping — any two", "internet costs, fraud risk, logistics, competition, trust — any two"],
              ),
              "Any two: internet costs, fraud/cybercrime risk, logistics, online competition, customer trust",
              ["Name two challenges.", "Recall e-commerce barriers."],
            ),
            q1(
              "bs10b-ecom-21",
              "advanced",
              "A rural tailor wants to sell nationally. Design an e-commerce and communication plan for her business.",
              text(
                ["create an Instagram/WhatsApp catalogue and simple website; accept M-Pesa paybill and bank transfer; use WhatsApp for orders and customer service; partner with couriers for delivery outside town; use email for formal quotes and social media for marketing", "social media catalogue, M-Pesa payments, WhatsApp orders, courier delivery, email for formal matters"],
              ),
              "Social media catalogue, M-Pesa payments, WhatsApp orders, courier delivery and email for formal matters",
              ["Give a complete plan.", "Use Kenyan context."],
            ),
            q1(
              "bs10b-ecom-22",
              "advanced",
              "Critically assess whether e-commerce will replace physical shops in Kenya.",
              text(
                ["unlikely to fully replace them: many customers still prefer to see, touch and bargain in person, internet access is uneven, and delivery costs are high; e-commerce will grow and complement shops rather than eliminate them, especially for convenience goods", "e-commerce will complement rather than replace shops due to access, preference and delivery limits"],
              ),
              "E-commerce will complement rather than replace physical shops due to access limits and customer preference",
              ["Weigh both sides.", "Reach a judgement."],
            ),
            q1(
              "bs10b-ecom-23",
              "advanced",
              "A company stores all customer records only on one computer. Analyse the risks and recommend improvements.",
              text(
                ["single point of failure — breakdown, theft or cyberattack loses all data; improve by backing up regularly (cloud or second device), using passwords, restricting access and keeping paper copies of critical records", "single point of failure; back up, use passwords, restrict access, keep paper copies"],
              ),
              "One computer risks total data loss; back up regularly, use passwords, restrict access and keep paper copies",
              ["Identify the risk.", "Recommend safeguards."],
            ),
            q1(
              "bs10b-ecom-24",
              "advanced",
              "Evaluate the statement: 'A business that sells online does not need good communication skills.'",
              text(
                ["false — online selling still requires clear written communication (accurate product descriptions, prompt replies, polite customer service), and poor communication causes disputes, bad reviews and lost customers regardless of channel", "communication is still essential online — descriptions, replies and service prevent disputes"],
              ),
              "The statement is false — online selling still needs clear written communication and good service",
              ["Challenge the claim.", "Explain why communication matters online."],
            ),
          ],
        }),
      ],
    },
  ],
};
