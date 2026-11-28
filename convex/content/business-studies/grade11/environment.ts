import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Business Studies, additional strands:
 * Business and Its Environment; Business and Money Management. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const ownershipTable = table(
  ["Type", "Owner", "Liability", "Example"],
  [
    [
      "Sole proprietorship",
      "One person",
      "Unlimited (personal assets at risk)",
      "Mama mboga stall",
    ],
    ["Partnership", "2–20 partners", "Unlimited jointly", "Law firm, SACCO"],
    [
      "Private limited company",
      "Shareholders",
      "Limited to shares invested",
      "Safaricom (listed)",
    ],
    ["Public limited company", "General public", "Limited", "KCB Group"],
    ["Cooperative", "Members", "Limited to shares", "Coffee cooperative"],
    ["State corporation", "Government", "Government guarantee", "Kenya Power"],
  ],
  "Types of business ownership",
);

const priceTable = table(
  ["Method", "How price is set", "Example"],
  [
    ["Cost-plus", "Cost + profit margin", "Retail shops mark up goods"],
    [
      "Competition-based",
      "Matching competitors' prices",
      "Fuel stations in a town",
    ],
    [
      "Demand-based",
      "Higher price when demand is high",
      "Airfare in peak season",
    ],
    ["Penetration", "Low price to enter market", "New mobile money agent"],
    ["Skimming", "High price for new product", "New smartphone launch"],
  ],
  "Methods of price determination",
);

export const businessAndItsEnvironment: StrandSeed = {
  slug: "business-and-its-environment",
  title: "Business and Its Environment",
  subStrands: [
    {
      slug: "ownership-pricing-entrepreneurship-procurement",
      title: "Ownership, Pricing, Entrepreneurship and Procurement",
      description:
        "Compare forms of business ownership, explain pricing methods, and describe entrepreneurship and procurement.",
      concepts: [
        makeConcept({
          slug: "types-of-business-ownership",
          title: "Types of business ownership",
          summary:
            "Compare sole proprietorship, partnership, limited companies, cooperatives and state corporations.",
          lesson: {
            objectives: [
              "Identify the main forms of business ownership",
              "Compare their advantages and disadvantages",
              "Explain limited liability",
            ],
            explanation: [
              "A sole proprietorship is owned by one person who bears all profits and all losses — personal assets can be seized to pay business debts. It is simple to start but risky.",
              "A partnership has 2–20 owners sharing profits, losses and management. It combines skills and capital but partners share unlimited liability for each other's actions.",
              "A limited company separates the business from its owners — shareholders' liability is limited to their shares. Private limited companies sell shares privately; public limited companies offer shares to the general public and are regulated by the Capital Markets Authority.",
              "Cooperatives are member-owned businesses operating on democratic principles — common in Kenyan agriculture (coffee, dairy). State corporations are government-owned, like Kenya Power and Kenya Airways.",
            ],
            keyFacts: [
              {
                title: "Sole proprietorship",
                statement: "One owner; unlimited personal liability.",
              },
              {
                title: "Partnership",
                statement: "2–20 partners; shared unlimited liability.",
              },
              {
                title: "Limited company",
                statement: "Liability limited to shares invested.",
              },
              {
                title: "Cooperative",
                statement:
                  "Member-owned; democratic control; common in agriculture.",
              },
            ],
            workedExample: {
              problem:
                "A trader wants to protect her personal house from business debts. Which form of ownership should she choose and why?",
              steps: [
                "Limited company gives limited liability.",
                "Her personal assets are protected; only shares are at risk.",
              ],
              answer:
                "A limited company — because shareholders' liability is limited to their shares invested, protecting personal assets",
            },
            commonMistakes: [
              "Thinking all businesses have limited liability — sole traders and partnerships do not",
              "Confusing private and public limited companies — public sells shares to the general public",
              "Believing cooperatives are owned by government — they are member-owned",
            ],
            realLifeLink:
              "Kenya's jua kali sector is mostly sole proprietorships; large firms like Safaricom are public limited companies.",
            diagrams: [ownershipTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Limited liability",
              statement: "Owners' losses are limited to their investment.",
            },
            {
              kind: "definition",
              title: "Sole proprietorship",
              statement: "Business owned and run by one person.",
            },
            {
              kind: "definition",
              title: "Cooperative",
              statement:
                "Member-owned enterprise run on democratic principles.",
            },
          ],
          questions: [
            vq({
              key: "bus11-env-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which form of ownership gives limited liability?",
              diagram: ownershipTable,
              answer: mcq(
                [
                  "Sole proprietorship",
                  "Partnership",
                  "Limited company",
                  "All of them",
                ],
                2,
              ),
              finalAnswer: "Limited company",
              steps: [
                s("Check liability column", "Limited = limited company.", "B1"),
              ],
            }),
            vq({
              key: "bus11-env-2",
              difficulty: "foundation",
              prompt:
                "A business owned by two or more partners sharing profits and losses is called:",
              answer: mcq(
                ["Sole proprietorship", "Partnership", "Franchise", "Monopoly"],
                1,
              ),
              finalAnswer: "Partnership",
              steps: [s("Recall definition", "Shared ownership.", "B1")],
            }),
            vq({
              key: "bus11-env-3",
              difficulty: "standard",
              prompt: "Explain what limited liability means for a shareholder.",
              answer: text(
                "the shareholder can only lose the money invested in shares; personal assets are protected if the company fails",
                "loss limited to shares invested",
              ),
              finalAnswer:
                "Liability is limited to the value of shares — personal assets are protected",
              steps: [
                s("Define", "Limited to investment.", "M1"),
                s("Consequence", "Personal assets safe.", "A1"),
              ],
            }),
            vq({
              key: "bus11-env-4",
              difficulty: "standard",
              prompt:
                "Give two advantages of a cooperative over a sole proprietorship.",
              answer: text(
                "shared capital and risk; democratic member control; better bargaining power through collective action",
                "shared capital/risk and democratic control",
              ),
              finalAnswer:
                "Shared capital and risk, plus democratic member control",
              steps: [
                s("Advantage 1", "Shared capital.", "B1"),
                s("Advantage 2", "Democratic control.", "B1"),
              ],
            }),
            vq({
              key: "bus11-env-5",
              difficulty: "advanced",
              prompt:
                "Compare the liability of a sole proprietor and a public limited company shareholder when the business fails.",
              answer: text(
                "sole proprietor has unlimited liability — personal assets can be taken to pay debts; plc shareholder has limited liability — only shares are lost",
                "sole trader unlimited; plc shareholder limited",
              ),
              finalAnswer:
                "Sole proprietor: unlimited personal liability; plc shareholder: limited to shares",
              steps: [
                s("Sole trader", "Unlimited liability.", "M1"),
                s("PLC shareholder", "Limited liability.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "price-determination-entrepreneurship-procurement",
          title: "Price determination, entrepreneurship and procurement",
          summary:
            "Explain pricing methods, the role of entrepreneurs and the procurement process.",
          lesson: {
            objectives: [
              "Describe methods of price determination",
              "Explain the role of entrepreneurship in business",
              "Outline the procurement process",
            ],
            explanation: [
              "Price determination depends on costs, competition and demand. Cost-plus pricing adds a profit margin to cost; competition-based pricing matches rivals; demand-based pricing charges more when demand is high; penetration pricing sets low prices to gain market share; skimming sets high prices for new products.",
              "Entrepreneurship is the process of identifying opportunities, organising resources and taking risks to create and run a business. Entrepreneurs drive innovation and job creation — vital for Kenya's economy where jua kali and startups employ millions.",
              "Procurement is the process of acquiring goods and services for a business: identifying needs, sourcing suppliers, comparing quotes, ordering and receiving goods. Good procurement controls costs and ensures quality and timely delivery.",
              "In Kenya, procurement matters in both large firms and government — public procurement is regulated to ensure transparency, fairness and value for money.",
            ],
            keyFacts: [
              {
                title: "Cost-plus pricing",
                statement: "Price = cost + profit margin.",
              },
              {
                title: "Penetration pricing",
                statement: "Low price to enter and gain market share.",
              },
              {
                title: "Entrepreneurship",
                statement:
                  "Identifying opportunities and taking risks to create business.",
              },
              {
                title: "Procurement",
                statement: "Process of acquiring goods and services.",
              },
            ],
            workedExample: {
              problem:
                "A new company wants to enter a crowded market quickly. Which pricing strategy fits and why?",
              steps: [
                "Penetration pricing — low prices attract customers fast.",
                "Once market share is gained, prices can rise.",
              ],
              answer:
                "Penetration pricing — low initial prices attract customers and build market share quickly",
            },
            commonMistakes: [
              "Confusing penetration (low price to enter) with skimming (high price for new product)",
              "Thinking price is set only by cost — competition and demand also matter",
              "Believing procurement is just buying — it includes sourcing, comparing and receiving",
            ],
            realLifeLink:
              "Kenyan startups like M-Pesa used penetration pricing to gain millions of users quickly.",
            diagrams: [priceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Entrepreneurship",
              statement:
                "Identifying opportunities and taking risks to create value.",
            },
            {
              kind: "definition",
              title: "Procurement",
              statement: "The process of acquiring goods and services.",
            },
            {
              kind: "principle",
              title: "Pricing factors",
              statement: "Cost, competition and demand all influence price.",
            },
          ],
          questions: [
            vq({
              key: "bus11-env-6",
              difficulty: "foundation",
              prompt:
                "Study the table. Which pricing method sets a low price to enter a market?",
              diagram: priceTable,
              answer: mcq(
                ["Cost-plus", "Skimming", "Penetration", "Demand-based"],
                2,
              ),
              finalAnswer: "Penetration",
              steps: [s("Match description", "Low price to enter.", "B1")],
            }),
            vq({
              key: "bus11-env-7",
              difficulty: "foundation",
              prompt: "Entrepreneurship involves:",
              answer: mcq(
                [
                  "Only investing money",
                  "Identifying opportunities and taking risks",
                  "Working for government",
                  "Avoiding all risks",
                ],
                1,
              ),
              finalAnswer: "Identifying opportunities and taking risks",
              steps: [s("Recall definition", "Opportunities + risk.", "B1")],
            }),
            vq({
              key: "bus11-env-8",
              difficulty: "standard",
              prompt:
                "Explain the difference between penetration pricing and skimming.",
              answer: text(
                "penetration sets a low price to gain market share quickly; skimming sets a high price for a new product to maximise early profits",
                "penetration = low to enter; skimming = high for new product",
              ),
              finalAnswer:
                "Penetration: low price to enter market; skimming: high price for new product",
              steps: [
                s("Penetration", "Low price strategy.", "M1"),
                s("Skimming", "High price strategy.", "A1"),
              ],
            }),
            vq({
              key: "bus11-env-9",
              difficulty: "standard",
              prompt: "List three stages of the procurement process.",
              answer: text(
                "identifying needs; sourcing suppliers and comparing quotes; ordering, receiving and checking goods",
                "identify needs, source suppliers, order and receive",
              ),
              finalAnswer:
                "Identify needs, source suppliers/compare quotes, order and receive goods",
              steps: [
                s("Stage 1", "Identify needs.", "B1"),
                s("Stage 2", "Source/order/receive.", "B1"),
              ],
            }),
            vq({
              key: "bus11-env-10",
              difficulty: "advanced",
              prompt:
                "A business sets prices matching its competitors exactly. Name the pricing method and explain one advantage and one disadvantage.",
              answer: text(
                "competition-based pricing; advantage: avoids price wars and stays competitive; disadvantage: may not cover costs if competitors price too low",
                "competition-based; safe but may not cover costs",
              ),
              finalAnswer:
                "Competition-based pricing — competitive but may not cover costs if rivals price low",
              steps: [
                s("Name method", "Competition-based.", "M1"),
                s("Advantage/disadvantage", "Competitive vs cost risk.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

export const businessAndMoneyManagement: StrandSeed = {
  slug: "business-and-money-management",
  title: "Business and Money Management",
  subStrands: [
    {
      slug: "savings-investments-and-financial-markets",
      title: "Savings, Investments and Financial Markets",
      description:
        "Explain savings, investment options and the role of financial markets in Kenya.",
      concepts: [
        makeConcept({
          slug: "savings-and-investment-basics",
          title: "Savings and investment basics",
          summary:
            "Distinguish saving from investing and identify common investment options in Kenya.",
          lesson: {
            objectives: [
              "Distinguish saving from investing",
              "List common investment options in Kenya",
              "Explain risk and return",
            ],
            explanation: [
              "Saving means setting aside money for short-term goals with low risk — typically in bank accounts or SACCOs. Investing means using money to buy assets expected to grow in value or earn income over the long term.",
              "Common investments in Kenya include: shares on the Nairobi Securities Exchange (NSE), government bonds (M-Akiba), SACCO shares, real estate, agriculture (tea, coffee, dairy), and unit trusts managed by fund managers.",
              "Risk and return are linked: higher potential returns usually come with higher risk. Government bonds are low risk with modest returns; shares can give higher returns but prices fluctuate; real estate is relatively stable but needs large capital.",
              "Diversification — spreading money across different investments — reduces risk. A balanced portfolio might include savings, bonds, shares and a business.",
            ],
            keyFacts: [
              {
                title: "Saving",
                statement: "Short-term, low-risk money set aside.",
              },
              {
                title: "Investing",
                statement: "Buying assets expected to grow or earn income.",
              },
              {
                title: "Risk-return",
                statement: "Higher potential return = higher risk.",
              },
              {
                title: "Diversification",
                statement: "Spreading investments to reduce risk.",
              },
            ],
            workedExample: {
              problem:
                "A teacher has KSh 500,000 and wants to invest. Compare buying NSE shares versus M-Akiba bonds in terms of risk and return.",
              steps: [
                "Shares: higher potential return, higher risk.",
                "Bonds: lower return, lower risk, government-backed.",
                "Diversify: split between both.",
              ],
              answer:
                "Shares offer higher returns but more risk; M-Akiba bonds are safer with modest returns; a diversified mix balances both",
            },
            commonMistakes: [
              "Confusing saving with investing — saving preserves, investing grows",
              "Putting all money in one high-risk investment",
              "Ignoring fees and taxes when calculating returns",
            ],
            realLifeLink:
              "M-Akiba bonds let ordinary Kenyans invest as little as KSh 3,000 in government securities — financial inclusion in action.",
            diagrams: [priceTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Saving vs investing",
              statement:
                "Saving preserves money short-term; investing grows it long-term.",
            },
            {
              kind: "principle",
              title: "Risk and return",
              statement: "Higher potential returns come with higher risk.",
            },
            {
              kind: "principle",
              title: "Diversification",
              statement: "Spread investments across assets to reduce risk.",
            },
          ],
          questions: [
            vq({
              key: "bus11-env-11",
              difficulty: "foundation",
              prompt: "Saving differs from investing because saving is:",
              answer: mcq(
                [
                  "For long-term growth",
                  "For short-term goals with low risk",
                  "Always risky",
                  "Only for businesses",
                ],
                1,
              ),
              finalAnswer: "For short-term goals with low risk",
              steps: [s("Recall distinction", "Short-term, low risk.", "B1")],
            }),
            vq({
              key: "bus11-env-12",
              difficulty: "foundation",
              prompt: "Which is a low-risk investment in Kenya?",
              answer: mcq(
                [
                  "NSE shares",
                  "M-Akiba government bonds",
                  "Cryptocurrency",
                  "Speculative forex",
                ],
                1,
              ),
              finalAnswer: "M-Akiba government bonds",
              steps: [s("Identify low risk", "Government-backed.", "B1")],
            }),
            vq({
              key: "bus11-env-13",
              difficulty: "standard",
              prompt:
                "Explain the relationship between risk and return in investment.",
              answer: text(
                "higher potential returns usually come with higher risk; investors demand compensation for taking more risk",
                "higher return requires higher risk",
              ),
              finalAnswer:
                "Higher potential returns require accepting higher risk",
              steps: [
                s("State relationship", "Return vs risk.", "M1"),
                s("Explain why", "Compensation for risk.", "A1"),
              ],
            }),
            vq({
              key: "bus11-env-14",
              difficulty: "standard",
              prompt: "What is diversification and why is it important?",
              answer: text(
                "spreading money across different investments; it reduces risk because losses in one asset may be offset by gains in another",
                "spread investments to reduce risk",
              ),
              finalAnswer:
                "Spreading investments across assets to reduce overall risk",
              steps: [
                s("Define", "Multiple assets.", "M1"),
                s("Explain benefit", "Risk reduction.", "A1"),
              ],
            }),
            vq({
              key: "bus11-env-15",
              difficulty: "advanced",
              prompt:
                "A student wants to invest KSh 100,000. Suggest a diversified portfolio and justify each choice.",
              answer: text(
                "e.g. KSh 40,000 in M-Akiba (safe), KSh 30,000 in NSE shares (growth), KSh 20,000 in SACCO (community), KSh 10,000 in a business idea — balances safety, growth and income",
                "mix of bonds, shares, SACCO and business for balance",
              ),
              finalAnswer:
                "A mix of low-risk bonds, growth shares and income-generating assets",
              steps: [
                s("Allocate safely", "Bonds for safety.", "M1"),
                s("Add growth/income", "Shares, SACCO, business.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "financial-markets-in-kenya",
          title: "Financial markets in Kenya",
          summary:
            "Describe the Nairobi Securities Exchange, stock market operations and financial regulation.",
          lesson: {
            objectives: [
              "Explain the role of the NSE",
              "Describe how shares are bought and sold",
              "Explain the role of financial regulators",
            ],
            explanation: [
              "The Nairobi Securities Exchange (NSE) is Kenya's stock market where shares of listed companies are bought and sold. Listed companies include Safaricom, Kenya Airways, Equity Bank, KCB and East African Breweries.",
              "Investors buy shares through licensed stockbrokers or the NSE's online platform (iHub). Share prices fluctuate based on company performance, economic conditions and investor confidence. Dividends are paid to shareholders from company profits.",
              "The Capital Markets Authority (CMA) regulates the NSE, licensing brokers, approving listings and protecting investors. The Central Bank of Kenya (CBK) regulates banks and monetary policy. The Deposits Protection Corporation protects depositors.",
              "Financial markets channel savings into productive investment — when you buy shares, your money helps companies expand, creating jobs and economic growth.",
            ],
            keyFacts: [
              {
                title: "NSE",
                statement:
                  "Kenya's stock market for buying and selling shares.",
              },
              {
                title: "Listed companies",
                statement: "Safaricom, KCB, Equity, Kenya Airways, EABL.",
              },
              {
                title: "CMA",
                statement: "Regulates the NSE and protects investors.",
              },
              {
                title: "CBK",
                statement: "Regulates banks and monetary policy.",
              },
            ],
            workedExample: {
              problem: "Why does the CMA regulate the NSE?",
              steps: [
                "To protect investors from fraud.",
                "To ensure fair and transparent trading.",
                "To maintain market confidence.",
              ],
              answer:
                "The CMA regulates the NSE to protect investors, ensure fair trading and maintain confidence in Kenya's capital markets",
            },
            commonMistakes: [
              "Thinking shares can be bought directly from the company — you need a broker or platform",
              "Believing share prices only go up — they fluctuate with market conditions",
              "Confusing the NSE (shares) with banks (deposits)",
            ],
            realLifeLink:
              "Kenyan investors track Safaricom shares on the NSE; CMA regulations protect them from fraud.",
            diagrams: [ownershipTable],
          },
          principles: [
            {
              kind: "definition",
              title: "NSE",
              statement: "Kenya's stock exchange for trading company shares.",
            },
            {
              kind: "definition",
              title: "CMA",
              statement: "Capital Markets Authority — regulates the NSE.",
            },
            {
              kind: "principle",
              title: "Market function",
              statement: "Channels savings into productive investment.",
            },
          ],
          questions: [
            vq({
              key: "bus11-env-16",
              difficulty: "foundation",
              prompt: "The Nairobi Securities Exchange (NSE) is:",
              answer: mcq(
                [
                  "A bank",
                  "Kenya's stock market",
                  "A government ministry",
                  "An insurance company",
                ],
                1,
              ),
              finalAnswer: "Kenya's stock market",
              steps: [s("Recall definition", "Stock exchange.", "B1")],
            }),
            vq({
              key: "bus11-env-17",
              difficulty: "foundation",
              prompt: "Which institution regulates the NSE?",
              answer: mcq(
                [
                  "Central Bank of Kenya",
                  "Capital Markets Authority",
                  "Kenya Revenue Authority",
                  "Nairobi City Council",
                ],
                1,
              ),
              finalAnswer: "Capital Markets Authority (CMA)",
              steps: [s("Recall regulator", "CMA.", "B1")],
            }),
            vq({
              key: "bus11-env-18",
              difficulty: "standard",
              prompt: "Explain how buying shares on the NSE helps the economy.",
              answer: text(
                "your money goes to companies which use it to expand, create jobs and grow the economy",
                "money channels to companies for expansion",
              ),
              finalAnswer:
                "Share purchases provide companies with capital for expansion and job creation",
              steps: [
                s("Mechanism", "Capital for companies.", "M1"),
                s("Economic effect", "Jobs and growth.", "A1"),
              ],
            }),
            vq({
              key: "bus11-env-19",
              difficulty: "standard",
              prompt: "Name two listed companies on the NSE.",
              answer: text(
                "Safaricom and Kenya Airways (also KCB, Equity, EABL)",
                "Safaricom, KCB, Equity",
              ),
              finalAnswer: "Safaricom and Kenya Airways (or KCB, Equity, EABL)",
              steps: [
                s("Name one", "Safaricom.", "B1"),
                s("Name another", "KCB/EABL.", "B1"),
              ],
            }),
            vq({
              key: "bus11-env-20",
              difficulty: "advanced",
              prompt:
                "Explain why the CMA requires companies to disclose financial information to shareholders.",
              answer: text(
                "transparency lets investors make informed decisions; disclosure prevents fraud and maintains market confidence",
                "transparency and investor protection",
              ),
              finalAnswer:
                "Transparency protects investors and maintains confidence in the market",
              steps: [
                s("Purpose", "Inform investors.", "M1"),
                s("Benefit", "Prevent fraud/confidence.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
