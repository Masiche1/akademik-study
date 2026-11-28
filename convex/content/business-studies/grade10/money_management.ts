import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Business Studies, Strand 1: Business and Money Management.
 * Sub-strands: Money; Budgeting in Business. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const moneyFunctionsTable = table(
  ["Function of money", "How it works", "Example"],
  [
    [
      "Medium of exchange",
      "Money is accepted in payment for goods and services",
      "You pay KSh 50 for a mandazi instead of bartering eggs",
    ],
    [
      "Store of value",
      "Money keeps its worth over time so value can be saved",
      "Saving KSh 2,000 in a bank for school fees",
    ],
    [
      "Unit of account",
      "Money provides a common measure for prices",
      "A phone costs KSh 8,000 and a bag KSh 1,500 — prices are compared in shillings",
    ],
    [
      "Standard of deferred payment",
      "Money allows debts to be repaid later",
      "Buying goods now and paying next month",
    ],
  ],
  "Functions of money",
);

const currencyTable = table(
  ["Kenyan currency", "Details"],
  [
    ["Coins", "KSh 1, 5, 10, 20, 40 (rare) and 50"],
    ["Notes", "KSh 50, 100, 200, 500 and 1,000"],
    ["Issuer", "The Central Bank of Kenya (CBK)"],
    [
      "Security features",
      "Watermarks, security threads, colour-shifting ink and serial numbers",
    ],
  ],
  "Kenyan currency and its security features",
);

const budgetFlow = flow(
  "Steps in preparing a business budget",
  [
    [
      "Estimate income",
      "List expected money coming in: sales, services, other income.",
    ],
    [
      "List all expenses",
      "Include fixed costs (rent) and variable costs (stock, transport).",
    ],
    [
      "Subtract expenses from income",
      "The difference is profit; a negative result is a loss.",
    ],
    [
      "Review and control",
      "Compare actual spending with the budget and adjust.",
    ],
  ],
  {
    caption:
      "A budget is a plan that shows whether a business will make a profit or a loss.",
  },
);

const budgetTable = table(
  ["Item", "KSh"],
  [
    ["Expected sales (income)", "50,000"],
    ["Stock purchases", "20,000"],
    ["Transport", "5,000"],
    ["Rent", "8,000"],
    ["Total expenses", "33,000"],
    ["Profit (income − expenses)", "17,000"],
  ],
  "A simple monthly budget for a shop",
);

const moneyTypesTable = table(
  ["Type", "Is it money?", "Why"],
  [
    [
      "Kenyan shilling notes and coins",
      "Yes",
      "Issued by the Central Bank and widely accepted",
    ],
    [
      "M-Pesa money in your phone",
      "Yes",
      "It is electronic money accepted for payments",
    ],
    [
      "A bank balance",
      "Yes (electronic)",
      "It represents money you can withdraw or spend",
    ],
    [
      "IOUs and cheques not honoured",
      "No",
      "They are promises, not money itself",
    ],
    [
      "Goods exchanged directly (barter)",
      "No",
      "No common measure of value is used",
    ],
  ],
  "What counts as money",
);

/* ------------------------------------------------------------------ */
/* Strand: Business and Money Management                                */
/* ------------------------------------------------------------------ */

export const moneyManagement: StrandSeed = {
  slug: "business-and-money-management",
  title: "Business and Money Management",
  subStrands: [
    {
      slug: "money",
      title: "Money",
      description:
        "Understand the functions of money, Kenyan currency, security features and modern forms of money.",
      concepts: [
        makeConcept({
          slug: "functions-of-money-and-kenyan-currency",
          title: "Functions of money and Kenyan currency",
          summary:
            "Explain the four functions of money, identify Kenyan coins and notes, and recognise security features and electronic money.",
          lesson: {
            objectives: [
              "Define money and state its four functions",
              "Name Kenyan coins and notes and the issuer of currency",
              "Describe security features of Kenyan currency and forms of electronic money",
            ],
            explanation: [
              "Money is anything generally accepted as payment for goods, services and debts. It solves the problems of barter — the direct exchange of goods — by providing a common measure of value that everyone accepts.",
              "Money performs four functions. As a medium of exchange it is accepted in payment — you pay shillings for bread rather than swapping goods. As a store of value it keeps its worth so people can save for the future. As a unit of account it gives prices a common measure — everything is priced in shillings. As a standard of deferred payment it lets people buy now and pay later.",
              "In Kenya, the Central Bank of Kenya issues the currency. Coins are KSh 1, 5, 10, 20, 40 and 50; notes are KSh 50, 100, 200, 500 and 1,000. Genuine notes carry security features: a watermark portrait, a security thread, colour-shifting ink and serial numbers. Checking these features helps detect counterfeits.",
              "Money is no longer only coins and notes. M-Pesa, bank balances and cards are electronic or digital money — they represent value held in accounts and are accepted for payments. They perform the same functions as cash but move value electronically, which is why mobile money has transformed business in Kenya.",
            ],
            keyFacts: [
              {
                title: "Medium of exchange",
                statement:
                  "Money is accepted in payment for goods and services.",
              },
              {
                title: "Store of value",
                statement: "Money keeps its worth so value can be saved.",
              },
              {
                title: "Unit of account",
                statement: "Money provides a common measure for prices.",
              },
              {
                title: "Issuer",
                statement: "The Central Bank of Kenya issues Kenyan currency.",
              },
            ],
            workedExample: {
              problem:
                "A trader exchanges her goats for school fees. Identify two problems with this barter arrangement and explain how money solves them.",
              steps: [
                "Barter requires finding someone who wants goats AND has school fees to offer — a 'double coincidence of wants'.",
                "Goats cannot be divided easily to pay exact fees.",
                "Money solves both: it is universally accepted and divisible into exact amounts.",
              ],
              answer:
                "Barter needs mutual wants and cannot be divided exactly; money is universally accepted and divisible",
            },
            commonMistakes: [
              "Thinking only coins and notes are money — electronic money like M-Pesa performs the same functions",
              "Confusing a store of value (saving) with a medium of exchange (paying)",
              "Accepting cash without checking security features — counterfeit notes exist",
            ],
            realLifeLink:
              "M-Pesa processes billions of shillings daily in Kenya, letting small businesses receive payment by phone without handling cash.",
            diagrams: [moneyFunctionsTable, currencyTable, moneyTypesTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Money",
              statement:
                "Anything generally accepted as payment for goods, services and debts.",
            },
            {
              kind: "property",
              title: "Four functions",
              statement:
                "Medium of exchange, store of value, unit of account and standard of deferred payment.",
            },
            {
              kind: "definition",
              title: "Electronic money",
              statement:
                "Digital value in accounts or phones, such as M-Pesa balances and bank money.",
            },
          ],
          questions: [
            vq({
              key: "bs10-money-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Function of money", "Example"],
                [
                  ["Medium of exchange", "Paying KSh 50 for a mandazi"],
                  ["Store of value", "Saving KSh 2,000 for school fees"],
                  ["Unit of account", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Buying goods now and paying next month",
                  "Pricing a phone at KSh 8,000 so goods can be compared",
                  "Accepting payment in goats",
                  "Keeping money in a safe",
                ],
                1,
              ),
              finalAnswer:
                "Pricing a phone at KSh 8,000 so goods can be compared",
              steps: [
                s(
                  "Unit of account gives prices a common measure",
                  "Recall the function.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-money-2",
              difficulty: "foundation",
              prompt: "Which of the following is electronic money?",
              answer: mcq(
                [
                  "A KSh 100 note",
                  "An M-Pesa balance",
                  "A gold coin",
                  "A cowrie shell",
                ],
                1,
              ),
              finalAnswer: "An M-Pesa balance",
              steps: [
                s(
                  "M-Pesa is digital money held in a phone account",
                  "Identify electronic money.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-money-3",
              difficulty: "standard",
              prompt:
                "Name the institution that issues Kenyan currency and list two security features found on genuine notes.",
              answer: text(
                "Central Bank of Kenya; watermark, security thread, colour-shifting ink or serial numbers",
                "central bank of kenya and any two security features",
              ),
              finalAnswer:
                "Central Bank of Kenya; watermark, security thread, colour-shifting ink, serial numbers (any two)",
              steps: [
                s("Name the issuer", "Central Bank of Kenya.", "B1"),
                s(
                  "List two security features",
                  "Watermark/thread/ink/serial.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-money-4",
              difficulty: "standard",
              prompt:
                "Explain how money acts as a 'store of value'. Give an example.",
              answer: text(
                "money keeps its worth over time so people can save and spend it later; e.g. saving KSh 5,000 in a bank for next term's fees",
                "money retains value so it can be saved for future use",
              ),
              finalAnswer:
                "Money keeps its worth over time, allowing people to save and spend later — e.g. bank savings for school fees",
              steps: [
                s("Explain value retention", "Money keeps its worth.", "M1"),
                s("Give a correct example", "Saving for future use.", "A1"),
              ],
            }),
            vq({
              key: "bs10-money-5",
              difficulty: "advanced",
              prompt:
                "A small shopkeeper refuses M-Pesa and accepts only cash. Discuss two advantages of accepting electronic money for her business.",
              answer: text(
                "electronic money is safer (no cash to steal or lose), convenient for customers who may not carry cash, creates a record of sales for accounting, and can attract more customers",
                "safety, convenience, sales records and wider customer reach",
              ),
              finalAnswer:
                "Accepting electronic money is safer, more convenient, creates sales records and can attract more customers",
              steps: [
                s(
                  "Give at least two valid advantages",
                  "Safety, convenience, records, reach.",
                  "M1",
                ),
                s(
                  "Link advantages to business benefit",
                  "Explain the gain.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs10-money-6",
              difficulty: "advanced",
              prompt:
                "Wanjiru paid KSh 200 for goods but the note turned out to be counterfeit. Explain two checks she could have made before accepting it.",
              answer: text(
                "check the watermark and portrait, feel the security thread and colour-shifting ink, verify the serial number, or use a UV lamp / note checker",
                "watermark, security thread, colour-shifting ink, serial number or UV check",
              ),
              finalAnswer:
                "Check the watermark, security thread, colour-shifting ink, serial number or use a UV lamp",
              steps: [
                s("List two valid security checks", "Any two features.", "M1"),
                s(
                  "Explain each detects counterfeits",
                  "Link check to detection.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "budgeting-in-business",
      title: "Budgeting in Business",
      description:
        "Prepare and use budgets to plan income, control spending and measure profit.",
      concepts: [
        makeConcept({
          slug: "preparing-and-using-a-budget",
          title: "Preparing and using a budget",
          summary:
            "Explain why businesses budget, prepare a simple budget and use it to control spending and measure profit.",
          lesson: {
            objectives: [
              "Define a budget and state its importance",
              "Prepare a simple income and expenditure budget",
              "Calculate profit or loss and explain budget control",
            ],
            explanation: [
              "A budget is a financial plan that estimates income and expenses for a period, usually a month or year. It answers three questions: how much will come in, how much will go out, and will the business make a profit or a loss?",
              "Businesses budget for several reasons. It forces planning instead of spending blindly. It reveals whether a business idea is viable before money is committed. It sets spending limits so cash is not wasted. And it provides a yardstick — comparing actual results with the budget shows where the business is doing well or going wrong.",
              "Preparing a budget has clear steps. First estimate income: expected sales, services and other money coming in. Then list all expenses, separating fixed costs like rent (same every month) from variable costs like stock purchases and transport (change with sales). Subtract total expenses from income: the result is profit if positive, loss if negative.",
              "Using a budget means controlling spending and reviewing regularly. If actual expenses exceed the budget, the business must find out why and cut back or increase income. If income exceeds expectations, the surplus can be saved or reinvested. Budgets are living plans — they are reviewed and adjusted as conditions change.",
            ],
            keyFacts: [
              {
                title: "Budget",
                statement:
                  "A financial plan estimating income and expenses for a period.",
              },
              {
                title: "Profit",
                statement:
                  "Income minus total expenses, when income is greater.",
              },
              {
                title: "Loss",
                statement: "The result when expenses exceed income.",
              },
              {
                title: "Fixed vs variable",
                statement:
                  "Fixed costs stay the same (rent); variable costs change with activity (stock).",
              },
            ],
            workedExample: {
              problem:
                "A trader expects sales of KSh 80,000, stock costs KSh 35,000, transport KSh 10,000 and rent KSh 12,000. Calculate the expected profit.",
              steps: [
                "Total expenses = 35,000 + 10,000 + 12,000 = KSh 57,000.",
                "Profit = income − expenses = 80,000 − 57,000 = KSh 23,000.",
              ],
              answer: "KSh 23,000 profit",
            },
            commonMistakes: [
              "Forgetting to include all expenses — small costs like transport add up",
              "Confusing income with profit — profit is what remains after expenses",
              "Making a budget once and never reviewing it as conditions change",
            ],
            realLifeLink:
              "Kenyan SMEs that budget are more likely to survive: studies show small businesses that track income and expenses regularly are far less likely to fail in their first year.",
            diagrams: [budgetFlow, budgetTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Budget",
              statement:
                "A financial plan estimating income and expenses for a period.",
            },
            {
              kind: "formula",
              title: "Profit",
              statement: "Profit = income − total expenses.",
            },
            {
              kind: "principle",
              title: "Budget control",
              statement: "Compare actual spending with the budget and adjust.",
            },
          ],
          questions: [
            vq({
              key: "bs10-budget-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Item", "KSh"],
                [
                  ["Sales (income)", "80,000"],
                  ["Total expenses", "57,000"],
                  ["Result", "?"],
                ],
              ),
              answer: mcq(
                [
                  "KSh 23,000 loss",
                  "KSh 23,000 profit",
                  "KSh 137,000 profit",
                  "KSh 57,000 loss",
                ],
                1,
              ),
              finalAnswer: "KSh 23,000 profit",
              steps: [
                s(
                  "Profit = 80,000 − 57,000 = 23,000",
                  "Calculate income minus expenses.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-budget-2",
              difficulty: "foundation",
              prompt: "A budget is best described as:",
              answer: mcq(
                [
                  "A record of past sales only",
                  "A financial plan estimating income and expenses for a period",
                  "A type of bank account",
                  "A list of employees",
                ],
                1,
              ),
              finalAnswer:
                "A financial plan estimating income and expenses for a period",
              steps: [
                s(
                  "A budget is a plan, not a record",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-budget-3",
              difficulty: "standard",
              prompt:
                "A shop's monthly income is KSh 120,000 and expenses are stock KSh 50,000, rent KSh 15,000 and wages KSh 30,000. Calculate the profit.",
              answer: num(25000, "KSh"),
              finalAnswer: "KSh 25,000",
              steps: [
                s(
                  "Total expenses = 50,000 + 15,000 + 30,000 = 95,000",
                  "Sum all expenses.",
                  "M1",
                ),
                s(
                  "Profit = 120,000 − 95,000 = 25,000",
                  "Subtract expenses from income.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs10-budget-4",
              difficulty: "standard",
              prompt:
                "Explain why a business should prepare a budget before starting operations.",
              answer: text(
                "a budget reveals whether the business will make a profit or loss, forces planning, sets spending limits and provides a yardstick for control",
                "to plan, test viability, control spending and measure performance",
              ),
              finalAnswer:
                "A budget tests viability, forces planning, sets spending limits and provides a yardstick for control",
              steps: [
                s(
                  "Give at least two valid reasons",
                  "Viability, planning, control.",
                  "M1",
                ),
                s(
                  "Explain how it helps the business",
                  "Link to profit/loss and control.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs10-budget-5",
              difficulty: "advanced",
              prompt:
                "A trader budgets KSh 40,000 for stock but spends KSh 55,000. Actual sales meet expectations. Explain the effect on profit and two actions the trader should take.",
              answer: text(
                "profit falls by the KSh 15,000 overspend; actions: find out why stock cost more (price rise or over-buying), tighten future stock budgets, negotiate better prices or reduce stock variety",
                "profit drops by 15,000; investigate the overspend and tighten future budgets",
              ),
              finalAnswer:
                "Profit falls by KSh 15,000; investigate the overspend and tighten future stock budgets or renegotiate prices",
              steps: [
                s(
                  "Calculate the profit impact correctly",
                  "15,000 less profit.",
                  "M1",
                ),
                s(
                  "Give two sensible control actions",
                  "Investigate, renegotiate, tighten budget.",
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
