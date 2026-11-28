import type { StrandSeed } from "../../types.ts";
import {
  bq,
  q1,
  mcq,
  num,
  text,
  table,
  flow,
  ring,
  makeConcept,
} from "../../_bulk.ts";

/* KICD Grade 10 Business Studies expansion strand.
 * Sub-strands: Business Enterprise and Records; Business and Marketing;
 * Business Operations and Finance. Covers entrepreneurship, business records
 * and accounting, marketing functions and the marketing mix, procurement and
 * storage, and financial institutions and sources of business finance. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const skillsTable = table(
  ["Entrepreneurial skill", "What it means", "Example"],
  [
    [
      "Opportunity identification",
      "Spotting a need or gap in the market",
      "Noticing students need affordable phone repairs",
    ],
    [
      "Risk-taking",
      "Willingness to invest time and money despite uncertainty",
      "Starting a business before knowing it will succeed",
    ],
    [
      "Innovation",
      "Creating new or improved goods, services or methods",
      "Designing a solar lamp that charges on a phone",
    ],
    [
      "Planning",
      "Organising resources before and during the business",
      "Preparing a budget and business plan",
    ],
    [
      "Perseverance",
      "Continuing despite setbacks and failures",
      "Trying again after a first business closes",
    ],
  ],
  "Key entrepreneurial skills",
);

const enterpriseTypesTable = table(
  ["Type of enterprise", "Main features", "Example in Kenya"],
  [
    [
      "Micro-enterprise",
      "Very small; few or no employees; little capital",
      "A mama mboga, a mitumba seller, a jua kali artisan",
    ],
    [
      "Small enterprise",
      "Modest capital; some employees; local market",
      "A neighbourhood pharmacy, a printing shop",
    ],
    [
      "Medium enterprise",
      "Larger capital; many employees; regional market",
      "A feed mill, a construction company",
    ],
    [
      "Large enterprise",
      "Huge capital; many employees; national or export market",
      "A bank, a large manufacturer, Safaricom",
    ],
    [
      "Social enterprise",
      "Earns profit while solving a social problem",
      "A company employing and training disabled youth",
    ],
  ],
  "Types of business enterprises",
);

const skillsFlow = flow(
  "How entrepreneurship creates value",
  [
    [
      "Identify an opportunity",
      "Notice an unmet need — people want something they cannot easily get.",
      "search",
    ],
    [
      "Mobilise resources",
      "Combine money, skills, land and labour to create the solution.",
      "people",
    ],
    [
      "Take the risk",
      "Invest resources before knowing whether customers will pay.",
      "warning",
    ],
    [
      "Create value and earn profit",
      "The new goods or services satisfy customers and reward the risk.",
      "check",
    ],
  ],
  {
    caption:
      "Entrepreneurship turns an identified opportunity into goods or services that earn profit.",
  },
);

const docsTable = table(
  ["Source document", "Issued by / used for", "Example"],
  [
    [
      "Invoice",
      "Seller to buyer; a bill for goods or services supplied",
      "A shop bills a school for 50 crates of soda",
    ],
    [
      "Receipt",
      "Given by the seller to acknowledge payment received",
      "A customer gets a receipt after paying cash",
    ],
    [
      "Debit note",
      "Buyer sends to seller to reduce the amount owed",
      "Goods arrived damaged, so the buyer sends a debit note",
    ],
    [
      "Credit note",
      "Seller sends to buyer to reduce the amount payable",
      "The seller grants a discount after an overcharge",
    ],
    [
      "Cash sale voucher",
      "Records goods sold and paid for immediately in cash",
      "A customer buys and pays in the same visit",
    ],
    [
      "Journal voucher",
      "Records adjustments not covered by other documents",
      "Correcting an error or recording depreciation",
    ],
  ],
  "Common source documents in business records",
);

const recordsFlow = flow(
  "From business transaction to financial statements",
  [
    [
      "Source documents",
      "Invoices, receipts, vouchers and cheques prove transactions happened.",
    ],
    [
      "Books of prime entry",
      "Day books, cash book and journal record transactions in date order.",
    ],
    ["Ledger", "Transactions are posted into individual accounts."],
    [
      "Trial balance",
      "Checks that debits equal credits and arithmetic is correct.",
    ],
    [
      "Financial statements",
      "Income statement shows profit or loss; balance sheet shows position.",
    ],
  ],
  {
    caption:
      "Proper records flow from source documents through ledgers to financial statements.",
  },
);

const functionsTable = table(
  ["Marketing function", "What the business does", "Example"],
  [
    [
      "Buying",
      "Obtains goods and raw materials from suppliers",
      "A shopkeeper buys stock from wholesalers",
    ],
    [
      "Selling",
      "Finds customers and persuades them to buy",
      "A sales representative demonstrates a new phone",
    ],
    [
      "Transporting",
      "Moves goods from producers to consumers",
      "A lorry delivers maize from the farm to the market",
    ],
    [
      "Warehousing",
      "Stores goods safely until they are needed",
      "A wholesaler keeps stock in a godown",
    ],
    [
      "Standardisation and grading",
      "Sorts goods into uniform quality and size",
      "Sorting eggs into grades A, B and C",
    ],
    [
      "Financing",
      "Provides credit so buyers can pay later",
      "A shop allows customers to pay at month end",
    ],
    [
      "Risk bearing",
      "Middlemen accept losses if goods are damaged or prices fall",
      "A wholesaler loses money when prices drop before selling",
    ],
    [
      "Market information",
      "Gathers facts about customer needs and prices",
      "A trader surveys what customers want each season",
    ],
  ],
  "Functions performed through marketing",
);

const channelsFlow = flow(
  "Marketing channels for goods",
  [
    [
      "Producer",
      "Makes or grows the goods — a farmer, a factory, a manufacturer.",
      "tractor",
    ],
    [
      "Wholesaler (optional)",
      "Buys in bulk, stores and sells to retailers or large buyers.",
      "box",
    ],
    [
      "Retailer",
      "Breaks bulk and sells small quantities to final consumers.",
      "house",
    ],
    [
      "Consumer",
      "The final user who buys for personal or family use.",
      "people",
    ],
  ],
  {
    caption:
      "A channel can be direct (producer to consumer) or indirect (through middlemen).",
  },
);

const mixTable = table(
  ["Element of the marketing mix", "What it covers", "Example"],
  [
    [
      "Product",
      "The goods or services offered and their features",
      "A phone with a long battery life and warranty",
    ],
    [
      "Price",
      "How much the customer pays and the pricing method",
      "Selling at KSh 5,000 using cost-plus pricing",
    ],
    [
      "Place",
      "Where and how the product is distributed",
      "Selling through shops in town and online",
    ],
    [
      "Promotion",
      "How the product is made known and sold",
      "Radio adverts, posters and free samples",
    ],
  ],
  "The four Ps of the marketing mix",
);

const plcRing = ring(
  "Stages of the product life cycle",
  [
    ["Introduction", "Product is launched; sales are low and costs are high."],
    ["Growth", "Sales rise quickly as more customers accept the product."],
    ["Maturity", "Sales peak and then level off; competition increases."],
    ["Decline", "Sales fall as customers switch to newer products."],
  ],
  {
    caption: "Every product passes through four stages from launch to decline.",
    centre: "Product life cycle",
  },
);

const pricingTable = table(
  ["Pricing method", "How it works", "When it is used"],
  [
    [
      "Cost-plus pricing",
      "Cost of goods plus a percentage profit added",
      "When costs are known and stable",
    ],
    [
      "Penetration pricing",
      "Low price at launch to win market share quickly",
      "Introducing a new product into a competitive market",
    ],
    [
      "Skimming pricing",
      "High price at launch for customers willing to pay",
      "New, unique or luxury products",
    ],
    [
      "Competitive pricing",
      "Price set by matching or slightly undercutting rivals",
      "Markets with many similar products",
    ],
  ],
  "Common pricing strategies",
);

const procFlow = flow(
  "Steps in the procurement process",
  [
    [
      "Identify the need",
      "Decide what goods, quantities and quality the business requires.",
    ],
    [
      "Find and compare suppliers",
      "Request quotes and choose suppliers offering the best value.",
    ],
    [
      "Place the order",
      "Send a purchase order stating items, quantities and delivery terms.",
    ],
    [
      "Receive and inspect goods",
      "Check delivery against the order and inspect quality.",
    ],
    [
      "Store and pay",
      "Goods enter stores for issue later; the supplier is paid.",
    ],
  ],
  {
    caption:
      "Procurement is the organised process of obtaining goods and services for a business.",
  },
);

const storageTable = table(
  ["Storage practice", "What it achieves", "Example"],
  [
    [
      "Good storage",
      "Keeps goods safe from damage, theft and pests",
      "Storing maize in a dry, raised godown",
    ],
    [
      "Stock control",
      "Ensures enough stock is held without overstocking",
      "Reordering sugar before it runs out",
    ],
    [
      "Quality control",
      "Rejects or sorts goods that do not meet standards",
      "Discarding rotten tomatoes before sale",
    ],
    [
      "Proper records",
      "Tracks what is stored, issued and remaining",
      "A stock card showing quantities in and out",
    ],
  ],
  "Why businesses store and control stock",
);

const institutionsTable = table(
  ["Financial institution", "What it does", "Example"],
  [
    [
      "Central Bank of Kenya",
      "Issues currency, controls money supply and supervises banks",
      "Regulates interest rates and prints banknotes",
    ],
    [
      "Commercial bank",
      "Accepts deposits and lends money to customers",
      "KCB, Equity Bank, Co-operative Bank",
    ],
    [
      "SACCO / cooperative",
      "Members pool savings and access affordable loans",
      "A teachers' SACCO offering development loans",
    ],
    [
      "Microfinance institution",
      "Provides small loans and savings services to low-income groups",
      "A group-lending MFI serving market traders",
    ],
    [
      "Insurance company",
      "Collects premiums and pays compensation for insured risks",
      "Covering a shop against fire and theft",
    ],
  ],
  "Main financial institutions in Kenya",
);

const financeFlow = flow(
  "Sources of business finance",
  [
    [
      "Owner's capital",
      "Money the owner invests personally to start or grow the business.",
    ],
    [
      "Retained profits",
      "Profit kept back from the business instead of being paid out.",
    ],
    ["Loans", "Borrowed money from banks, SACCOS, MFIs or family and friends."],
    ["Trade credit", "Suppliers allow the business to pay for stock later."],
    ["Other sources", "Grants, share issue, hire purchase and leasing."],
  ],
  {
    caption:
      "Businesses combine internal sources (capital, retained profit) and external sources (loans, credit).",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Business Enterprise, Records and Finance                    */
/* ------------------------------------------------------------------ */

export const businessStudies10ExpandA: StrandSeed = {
  slug: "business-enterprise-records-and-finance",
  title: "Business Enterprise, Records and Finance",
  subStrands: [
    {
      slug: "business-enterprise-and-records",
      title: "Business Enterprise and Records",
      description:
        "Understand entrepreneurship and types of enterprise, and the role of business records and accounts.",
      concepts: [
        makeConcept({
          slug: "entrepreneurship-and-enterprise",
          title: "Entrepreneurship and enterprise",
          summary:
            "Define entrepreneurship, describe entrepreneurial skills and characteristics, and discuss types and roles of enterprises.",
          lesson: {
            objectives: [
              "Define entrepreneurship and an entrepreneur",
              "Describe entrepreneurial skills and characteristics",
              "Classify types of enterprises and explain the role of entrepreneurship",
            ],
            explanation: [
              "Entrepreneurship is the process of identifying an opportunity and using resources — money, skills, land and labour — to create goods or services that satisfy customers and earn profit. An entrepreneur is the person who takes the risk of starting and running the business. In Kenya, entrepreneurship drives the jua kali sector, SMEs and many formal companies.",
              "Entrepreneurs need skills and personal characteristics. Key skills include opportunity identification (spotting unmet needs), risk-taking, innovation, planning, financial literacy and communication. Characteristics include self-confidence, creativity, perseverance, vision, willingness to learn and hard work. Skills can be learned and developed — entrepreneurs are made as well as born.",
              "Enterprises are classified by size and purpose. Micro-enterprises are very small — a mama mboga or jua kali artisan. Small enterprises have modest capital and some employees — a neighbourhood pharmacy. Medium enterprises employ more people and serve regional markets — a feed mill. Large enterprises have huge capital and national or export reach — banks and manufacturers. A social enterprise earns profit while solving a social problem, such as employing disabled youth.",
              "Entrepreneurship matters to the economy: it creates jobs, contributes to GDP, introduces innovations and reduces poverty. Challenges include lack of capital, skills, markets and competition. Supporting entrepreneurship through training, finance and favourable policy helps Kenya's economy grow.",
            ],
            keyFacts: [
              {
                title: "Entrepreneurship",
                statement:
                  "Identifying opportunities and creating goods or services for profit.",
              },
              {
                title: "Entrepreneurial skills",
                statement:
                  "Opportunity identification, risk-taking, innovation, planning, perseverance.",
              },
              {
                title: "Enterprise types",
                statement:
                  "Micro, small, medium and large enterprises; also social enterprises.",
              },
              {
                title: "Role of entrepreneurship",
                statement:
                  "Creates jobs, drives innovation, contributes to GDP and reduces poverty.",
              },
            ],
            workedExample: {
              problem:
                "Amina notices that many students need affordable phone repairs but repair shops are far away. She opens a phone repair kiosk near campus. Identify two entrepreneurial skills she used.",
              steps: [
                "She identified an unmet need — a gap in the market.",
                "She took the risk of investing money and time in the kiosk.",
              ],
              answer:
                "Opportunity identification and risk-taking (also innovation and planning)",
            },
            commonMistakes: [
              "Confusing an entrepreneur with a manager — an entrepreneur takes the risk of ownership",
              "Thinking all businesses are enterprises of the same size — micro and large enterprises differ greatly",
              "Believing entrepreneurs never fail — perseverance after failure is itself a key skill",
            ],
            realLifeLink:
              "Kenya's jua kali sector employs millions of artisans — metalworkers, carpenters and mechanics who are micro-entrepreneurs creating jobs without formal employment.",
            diagrams: [skillsTable, enterpriseTypesTable, skillsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Entrepreneurship",
              statement:
                "Identifying opportunities and using resources to create goods or services for profit.",
            },
            {
              kind: "definition",
              title: "Entrepreneurial skill",
              statement:
                "An ability that helps a person spot opportunities and run a business, such as risk-taking or innovation.",
            },
            {
              kind: "property",
              title: "Characteristics",
              statement:
                "Successful entrepreneurs show perseverance, self-confidence, creativity and vision.",
            },
          ],
          questions: [
            q1(
              "bs10a-ent-01",
              "foundation",
              "Who is an entrepreneur?",
              mcq(
                [
                  "A person who only manages an existing company",
                  "A person who identifies an opportunity and takes risk to start a business",
                  "A person who lends money to businesses",
                  "A person employed to sell goods",
                ],
                1,
              ),
              "A person who identifies an opportunity and takes risk to start a business",
              [
                "An entrepreneur takes ownership risk and creates the business.",
                "Recall the definition of an entrepreneur.",
              ],
            ),
            q1(
              "bs10a-ent-02",
              "foundation",
              "Which of the following is an entrepreneurial skill?",
              mcq(
                [
                  "Following orders without question",
                  "Identifying opportunities and taking calculated risks",
                  "Avoiding any form of risk",
                  "Waiting for others to make all decisions",
                ],
                1,
              ),
              "Identifying opportunities and taking calculated risks",
              [
                "Opportunity identification and risk-taking are core skills.",
                "Pick the option describing proactive business skills.",
              ],
            ),
            q1(
              "bs10a-ent-03",
              "foundation",
              "An enterprise is best defined as:",
              mcq(
                [
                  "A government department",
                  "An organisation that produces goods or services to earn profit",
                  "A type of bank account",
                  "A school or hospital",
                ],
                1,
              ),
              "An organisation that produces goods or services to earn profit",
              [
                "An enterprise is a business organisation.",
                "Recall the definition of enterprise.",
              ],
            ),
            q1(
              "bs10a-ent-04",
              "foundation",
              "State two entrepreneurial skills.",
              text([
                "initiative and risk-taking",
                "opportunity identification",
                "innovation",
                "planning",
                "perseverance",
                "financial literacy",
                "communication",
              ]),
              "Any two: initiative, risk-taking, opportunity identification, innovation, planning, perseverance",
              [
                "Name any two skills that help a person run a business.",
                "Award a mark for each correct skill.",
              ],
            ),
            q1(
              "bs10a-ent-05",
              "foundation",
              "A mama mboga selling vegetables from a small stall is classified as a:",
              mcq(
                [
                  "Micro-enterprise",
                  "Large corporation",
                  "Public enterprise",
                  "Multinational company",
                ],
                0,
              ),
              "Micro-enterprise",
              [
                "Very small businesses with little capital are micro-enterprises.",
                "Match the size of the business.",
              ],
            ),
            q1(
              "bs10a-ent-06",
              "standard",
              "Explain why risk-taking is necessary for entrepreneurship.",
              text([
                "because the entrepreneur invests money, time and effort before knowing whether customers will buy; without accepting risk no business can be started",
                "entrepreneurs face uncertainty, so they must be willing to risk losing their investment",
              ]),
              "Entrepreneurs invest before knowing the outcome, so they must accept the risk of loss",
              [
                "Explain that investment happens before results are known.",
                "Link risk to uncertainty and possible loss.",
              ],
            ),
            q1(
              "bs10a-ent-07",
              "standard",
              "A social enterprise differs from a normal business mainly because it:",
              mcq(
                [
                  "Does not need customers",
                  "Aims to solve a social problem while still earning profit",
                  "Is owned by the government",
                  "Never makes any profit",
                ],
                1,
              ),
              "Aims to solve a social problem while still earning profit",
              [
                "A social enterprise combines profit with social benefit.",
                "Pick the option describing the social aim.",
              ],
            ),
            bq({
              key: "bs10a-ent-08",
              difficulty: "standard",
              prompt:
                "State two roles of entrepreneurship in the Kenyan economy.",
              answer: text([
                "creates employment and contributes to GDP; introduces innovation and reduces poverty",
                "creates jobs and drives economic growth",
              ]),
              finalAnswer:
                "Any two: creates employment, contributes to GDP, introduces innovation, reduces poverty",
              steps: [
                [
                  "Identify the first role correctly",
                  "Employment, GDP, innovation or poverty reduction.",
                  "B1",
                ],
                [
                  "Identify a second distinct role",
                  "A different valid role.",
                  "B1",
                ],
              ],
              notes: ["Accept any two valid economic roles."],
            }),
            q1(
              "bs10a-ent-09",
              "foundation",
              "Which characteristic best describes an entrepreneur who keeps trying after a business failure?",
              mcq(
                [
                  "Giving up immediately",
                  "Perseverance and learning from mistakes",
                  "Avoiding all new ideas",
                  "Blaming other people",
                ],
                1,
              ),
              "Perseverance and learning from mistakes",
              [
                "Continuing despite setbacks is perseverance.",
                "Match the behaviour to the characteristic.",
              ],
            ),
            q1(
              "bs10a-ent-10",
              "foundation",
              "Innovation in entrepreneurship means:",
              mcq(
                [
                  "Copying exactly what rivals do",
                  "Creating new or improved goods, services or methods",
                  "Selling goods at the lowest possible price",
                  "Keeping all business records",
                ],
                1,
              ),
              "Creating new or improved goods, services or methods",
              [
                "Innovation is about new or better ways of doing things.",
                "Recall the meaning of innovation.",
              ],
            ),
            q1(
              "bs10a-ent-11",
              "foundation",
              "Define entrepreneurship in one sentence.",
              text([
                "the process of identifying an opportunity and using resources to create goods or services for profit",
                "identifying a business opportunity and taking risk to create goods or services that earn profit",
              ]),
              "Identifying an opportunity and using resources to create goods or services for profit",
              [
                "Include both identifying an opportunity and creating for profit.",
                "Give a complete one-sentence definition.",
              ],
            ),
            bq({
              key: "bs10a-ent-12",
              difficulty: "standard",
              prompt:
                "Amina notices many students need affordable phone repairs and starts a business. Identify two entrepreneurial skills she showed.",
              answer: text([
                "opportunity identification and risk-taking",
                "identifying an unmet need and investing money and time despite uncertainty",
                "innovation and planning",
              ]),
              finalAnswer:
                "Opportunity identification and risk-taking (accept innovation or planning if justified)",
              steps: [
                [
                  "Name the skill of spotting the unmet student need",
                  "Opportunity identification.",
                  "B1",
                ],
                [
                  "Name a second skill shown by starting the business",
                  "Risk-taking, innovation or planning.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-ent-13",
              "foundation",
              "Which of the following is NOT a characteristic of a successful entrepreneur?",
              mcq(
                [
                  "Self-confidence",
                  "Willingness to learn",
                  "Fear of taking any risk",
                  "Creativity",
                ],
                2,
              ),
              "Fear of taking any risk",
              [
                "Entrepreneurs accept calculated risks; fear of all risk is a weakness.",
                "Pick the option that contradicts entrepreneurship.",
              ],
            ),
            q1(
              "bs10a-ent-14",
              "standard",
              "Explain two ways entrepreneurship reduces unemployment in Kenya.",
              text([
                "entrepreneurs create jobs by starting businesses that employ others; they also train and absorb workers who might otherwise be unemployed",
                "new enterprises hire employees, giving people work and income",
              ]),
              "Entrepreneurs create jobs and employ workers through new enterprises",
              [
                "Give two valid mechanisms linking enterprise to employment.",
                "Link each point to job creation.",
              ],
            ),
            q1(
              "bs10a-ent-15",
              "foundation",
              "The main aim of a business enterprise is to:",
              mcq(
                [
                  "Provide free services to everyone",
                  "Earn profit by satisfying customer needs",
                  "Employ as many people as possible",
                  "Compete with the government",
                ],
                1,
              ),
              "Earn profit by satisfying customer needs",
              [
                "Enterprises produce goods or services for profit.",
                "Recall the main aim of enterprise.",
              ],
            ),
            q1(
              "bs10a-ent-16",
              "standard",
              "Before starting a business, an entrepreneur should first:",
              mcq(
                [
                  "Borrow as much money as possible",
                  "Identify an opportunity and prepare a plan",
                  "Quit a job immediately",
                  "Buy the biggest shop available",
                ],
                1,
              ),
              "Identify an opportunity and prepare a plan",
              [
                "Planning and opportunity identification come before committing resources.",
                "Choose the prudent first step.",
              ],
            ),
            bq({
              key: "bs10a-ent-17",
              difficulty: "advanced",
              prompt:
                "Discuss whether entrepreneurs are born or made. Use examples to support your answer.",
              answer: text([
                "entrepreneurs can be made: skills like opportunity identification, planning and risk-taking can be learned through training and experience; however, natural traits like confidence and drive help, so both nature and nurture matter",
                "both: some traits are natural but entrepreneurial skills can be developed through education and experience",
              ]),
              finalAnswer:
                "Entrepreneurs are both born and made — skills can be learned but natural drive and confidence also help",
              steps: [
                [
                  "Present the 'made' argument with skills that can be learned",
                  "Training and experience develop skills.",
                  "M1",
                ],
                [
                  "Present the 'born' argument or reach a balanced conclusion",
                  "Natural traits also play a role.",
                  "A1",
                ],
              ],
              notes: ["Award marks for a reasoned, balanced discussion."],
            }),
            q1(
              "bs10a-ent-18",
              "advanced",
              "Baraka spots rising demand for affordable solar lamps in rural areas and designs lamps that charge on phones. The entrepreneurial skill he mainly shows is:",
              mcq(
                [
                  "Risk avoidance",
                  "Opportunity identification and innovation",
                  "Following market trends blindly",
                  "Keeping business records",
                ],
                1,
              ),
              "Opportunity identification and innovation",
              [
                "He spotted a gap (opportunity) and created a new solution (innovation).",
                "Identify both skills in the scenario.",
              ],
            ),
            q1(
              "bs10a-ent-19",
              "foundation",
              "Name two sources of entrepreneurial ideas.",
              text([
                "unmet needs and customer problems",
                "hobbies and personal interests",
                "market trends and new technology",
                "observing how others do business",
              ]),
              "Any two: unmet needs, customer problems, hobbies, market trends, observing others",
              [
                "Ideas come from needs, problems, interests and trends.",
                "Award a mark for each valid source.",
              ],
            ),
            q1(
              "bs10a-ent-20",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              text(["Risk-taking", "risk-taking", "Risk taking"]),
              "Risk-taking",
              [
                "Investing money before knowing the outcome is risk-taking.",
                "Match the action to the skill.",
              ],
              table(
                ["Situation", "Entrepreneurial skill shown"],
                [
                  [
                    "Noticing a gap in the market",
                    "Opportunity identification",
                  ],
                  ["Investing savings in a new shop", "?"],
                  ["Designing a better product", "Innovation"],
                ],
              ),
            ),
            bq({
              key: "bs10a-ent-21",
              difficulty: "advanced",
              prompt:
                "Discuss two ways the government can support young entrepreneurs in Kenya.",
              answer: text([
                "provide affordable finance such as youth funds and loans; offer entrepreneurship training and business skills programmes; create markets through government procurement; simplify business registration",
                "access to finance and skills training",
              ]),
              finalAnswer:
                "Any two: affordable finance, skills training, access to markets, simplified registration",
              steps: [
                [
                  "Give one valid support measure",
                  "Finance, training, markets or registration.",
                  "M1",
                ],
                [
                  "Give a second distinct measure and explain its benefit",
                  "Link measure to entrepreneur benefit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-ent-22",
              "standard",
              "Under the common Kenyan classification, a medium-sized enterprise generally employs:",
              mcq(
                [
                  "1 to 9 employees",
                  "10 to 49 employees",
                  "50 to 99 employees",
                  "More than 100 employees",
                ],
                2,
              ),
              "50 to 99 employees",
              [
                "Medium enterprises employ roughly 50–99 people.",
                "Recall the size classification.",
              ],
            ),
            q1(
              "bs10a-ent-23",
              "foundation",
              "Which of these is an example of a private enterprise?",
              mcq(
                [
                  "KPLC",
                  "A family-owned retail shop",
                  "The Ministry of Education",
                  "A county government",
                ],
                1,
              ),
              "A family-owned retail shop",
              [
                "Private enterprises are owned by individuals or companies, not government.",
                "Pick the privately owned option.",
              ],
            ),
            bq({
              key: "bs10a-ent-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'Anyone can become a successful entrepreneur if they develop the right skills.'",
              answer: text([
                "the statement is partly true: entrepreneurial skills can be learned through training and experience, but success also depends on capital, opportunity, market conditions and personal drive; skills raise the chances but do not guarantee success",
              ]),
              finalAnswer:
                "Partly true — skills can be developed but success also depends on capital, opportunity and conditions",
              steps: [
                [
                  "Agree that skills can be learned",
                  "Training develops entrepreneurial ability.",
                  "M1",
                ],
                [
                  "Note other factors affecting success for a balanced evaluation",
                  "Capital, opportunity, market, drive.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "business-records-and-accounting",
          title: "Business records and accounting",
          summary:
            "Explain the importance of business records, identify source documents and books of account, and use the accounting equation and financial statements.",
          lesson: {
            objectives: [
              "Explain why businesses must keep proper records",
              "Identify source documents, books of prime entry, ledgers and trial balance",
              "Use the accounting equation and interpret financial statements",
            ],
            explanation: [
              "Business records are all the documents and books that show what a business has done — what it bought, sold, earned and spent. Keeping proper records is a legal requirement in Kenya; the Kenya Revenue Authority (KRA) requires accounts for tax purposes. Records also help owners make decisions, prove transactions to customers and banks, and satisfy auditors.",
              "Every transaction starts with a source document: an invoice (bill for goods supplied), a receipt (proof of payment), a debit note (buyer asking for a reduction), a credit note (seller granting a reduction), or a voucher for adjustments. These feed into books of prime entry — sales and purchases day books, the cash book, petty cash book and journal — which in turn post into the ledger, a collection of all accounts. The trial balance checks that total debits equal total credits and that arithmetic is correct.",
              "The accounting equation is Assets = Capital + Liabilities: what a business owns equals the owner's stake plus what it owes. Financial statements summarise records: the income statement (trading and profit and loss account) shows profit or loss for a period — sales minus costs and expenses; the balance sheet shows the financial position at a point in time — assets, liabilities and capital.",
              "Good records are the foundation of sound management. A business that cannot show its income and expenses cannot budget, cannot get a bank loan easily, and cannot pay correct taxes. Recording is not just paperwork — it is how a business knows whether it is winning or losing.",
            ],
            keyFacts: [
              {
                title: "Source document",
                statement:
                  "A document proving a transaction — invoice, receipt, debit note, credit note, voucher.",
              },
              {
                title: "Ledger",
                statement:
                  "The collection of all accounts where transactions are posted.",
              },
              {
                title: "Accounting equation",
                statement: "Assets = Capital + Liabilities.",
              },
              {
                title: "Income statement",
                statement:
                  "Shows profit or loss for a period: sales minus costs and expenses.",
              },
            ],
            workedExample: {
              problem:
                "A business has assets of KSh 800,000 and liabilities of KSh 300,000. Calculate the owner's capital using the accounting equation.",
              steps: [
                "Assets = Capital + Liabilities.",
                "Capital = Assets − Liabilities = 800,000 − 300,000.",
              ],
              answer: "KSh 500,000",
            },
            commonMistakes: [
              "Confusing a debit note (sent by buyer) with a credit note (sent by seller)",
              "Thinking the trial balance proves all errors are absent — it only checks arithmetic",
              "Mixing up the income statement (a period) with the balance sheet (a point in time)",
            ],
            realLifeLink:
              "In Kenya, businesses file tax returns with KRA using accounts drawn from these records — no proper books means tax problems and possible penalties.",
            diagrams: [docsTable, recordsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Business record",
              statement: "A document or entry showing a business transaction.",
            },
            {
              kind: "definition",
              title: "Source document",
              statement:
                "The original document that proves a transaction occurred.",
            },
            {
              kind: "formula",
              title: "Accounting equation",
              statement: "Assets = Capital + Liabilities.",
            },
          ],
          questions: [
            q1(
              "bs10a-rec-01",
              "foundation",
              "Why must a business keep proper records?",
              mcq(
                [
                  "Only to impress customers",
                  "For legal and tax requirements and to make decisions",
                  "Because the law forbids selling goods",
                  "To avoid paying any tax",
                ],
                1,
              ),
              "For legal and tax requirements and to make decisions",
              [
                "Records are legally required (e.g. KRA) and support decisions.",
                "Pick the option covering legal and management needs.",
              ],
            ),
            q1(
              "bs10a-rec-02",
              "foundation",
              "A customer receives this document when goods are sold on credit:",
              mcq(["Receipt", "Invoice", "Debit note", "Journal voucher"], 1),
              "Invoice",
              [
                "An invoice is the seller's bill for credit sales.",
                "Match the document to the situation.",
              ],
            ),
            q1(
              "bs10a-rec-03",
              "foundation",
              "A debit note is sent by the:",
              mcq(
                [
                  "Seller to increase the amount owed",
                  "Buyer to reduce the amount owed",
                  "Bank to the customer",
                  "Government to a business",
                ],
                1,
              ),
              "Buyer to reduce the amount owed",
              [
                "The buyer issues a debit note to claim a reduction.",
                "Recall who issues a debit note.",
              ],
            ),
            q1(
              "bs10a-rec-04",
              "foundation",
              "Name two books of prime entry.",
              text([
                "sales day book and purchases day book",
                "cash book and petty cash book",
                "sales day book and journal",
                "purchases day book and cash book",
              ]),
              "Any two: sales day book, purchases day book, cash book, petty cash book, journal",
              [
                "Name any two books where transactions are first recorded.",
                "Award a mark for each correct book.",
              ],
            ),
            q1(
              "bs10a-rec-05",
              "standard",
              "A ledger is best described as:",
              mcq(
                [
                  "A single book of prime entry",
                  "The collection of all accounts where transactions are posted",
                  "A document given to customers",
                  "A type of financial statement",
                ],
                1,
              ),
              "The collection of all accounts where transactions are posted",
              [
                "The ledger holds every account of the business.",
                "Recall the definition of a ledger.",
              ],
            ),
            q1(
              "bs10a-rec-06",
              "standard",
              "State the accounting equation.",
              text([
                "Assets = Capital + Liabilities",
                "assets equal capital plus liabilities",
              ]),
              "Assets = Capital + Liabilities",
              [
                "What the business owns equals owner's stake plus debts.",
                "Write the equation correctly.",
              ],
            ),
            q1(
              "bs10a-rec-07",
              "standard",
              "The main purpose of a trial balance is to:",
              mcq(
                [
                  "Calculate the profit of the business",
                  "Check that total debits equal total credits and arithmetic is correct",
                  "Record new transactions",
                  "Prepare the balance sheet",
                ],
                1,
              ),
              "Check that total debits equal total credits and arithmetic is correct",
              [
                "A trial balance is an arithmetical check on the ledger.",
                "Pick the option describing its purpose.",
              ],
            ),
            bq({
              key: "bs10a-rec-08",
              difficulty: "standard",
              prompt: "Distinguish between a debit note and a credit note.",
              answer: text([
                "a debit note is sent by the buyer to the seller to reduce the amount owed (e.g. for damaged goods); a credit note is sent by the seller to the buyer to reduce the amount payable (e.g. for a discount or return)",
                "debit note from buyer, credit note from seller, both reducing the amount owed",
              ]),
              finalAnswer:
                "Debit note: issued by buyer to reduce amount owed; credit note: issued by seller to reduce amount payable",
              steps: [
                [
                  "State who issues a debit note and its purpose",
                  "Buyer; reduces amount owed.",
                  "B1",
                ],
                [
                  "State who issues a credit note and its purpose",
                  "Seller; reduces amount payable.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-rec-09",
              "foundation",
              "The cash book is used to record:",
              mcq(
                [
                  "Only credit sales",
                  "All cash and bank transactions",
                  "Only purchases on credit",
                  "Employee salaries only",
                ],
                1,
              ),
              "All cash and bank transactions",
              [
                "The cash book records money in and out.",
                "Recall the function of the cash book.",
              ],
            ),
            q1(
              "bs10a-rec-10",
              "foundation",
              "Why does KRA require businesses to keep accounts?",
              text([
                "so that the correct amount of tax can be calculated and paid",
                "for tax assessment and legal compliance",
              ]),
              "So correct tax can be calculated and paid (legal compliance)",
              [
                "KRA uses accounts to assess tax.",
                "Link records to tax purposes.",
              ],
            ),
            q1(
              "bs10a-rec-11",
              "foundation",
              "Which financial statement shows the financial position of a business at a point in time?",
              mcq(
                [
                  "Income statement",
                  "Balance sheet",
                  "Sales day book",
                  "Trial balance",
                ],
                1,
              ),
              "Balance sheet",
              [
                "The balance sheet shows assets, liabilities and capital at a date.",
                "Pick the statement of financial position.",
              ],
            ),
            bq({
              key: "bs10a-rec-12",
              difficulty: "standard",
              prompt:
                "A business has sales of KSh 200,000, cost of goods sold of KSh 120,000 and expenses of KSh 30,000. Calculate the profit.",
              answer: num(50000, "KSh"),
              finalAnswer: "KSh 50,000",
              steps: [
                [
                  "Gross profit = 200,000 − 120,000 = KSh 80,000",
                  "Subtract cost of sales from sales.",
                  "M1",
                ],
                [
                  "Net profit = 80,000 − 30,000 = KSh 50,000",
                  "Subtract expenses from gross profit.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-rec-13",
              "foundation",
              "A receipt is a document that:",
              mcq(
                [
                  "Bills a customer for goods supplied",
                  "Acknowledges that payment has been received",
                  "Reduces the amount a customer owes",
                  "Records an adjustment to accounts",
                ],
                1,
              ),
              "Acknowledges that payment has been received",
              [
                "A receipt proves money was paid.",
                "Recall the purpose of a receipt.",
              ],
            ),
            q1(
              "bs10a-rec-14",
              "standard",
              "Explain two uses of business records to a small business owner.",
              text([
                "to know whether the business is making profit or loss; to prepare tax returns and prove transactions to banks or customers",
                "decision making, tax compliance and proving transactions",
              ]),
              "Records show profit or loss, support tax returns and prove transactions",
              [
                "Give two valid uses linked to management or compliance.",
                "Link each use to a benefit.",
              ],
            ),
            bq({
              key: "bs10a-rec-15",
              difficulty: "advanced",
              prompt:
                "A trader's trial balance shows total debits of KSh 45,000 and total credits of KSh 43,500. Explain one likely cause and what should be done.",
              answer: text([
                "a transaction was probably omitted or posted wrongly, or an arithmetic error was made; the books should be checked, the error found and corrected, then the trial balance redrawn until debits equal credits",
                "find the error (omission or wrong posting), correct it and redraft the trial balance",
              ]),
              finalAnswer:
                "An error such as an omitted transaction or wrong posting; find and correct it, then redraft the trial balance",
              steps: [
                [
                  "Identify a likely cause of the imbalance",
                  "Omission, wrong posting or arithmetic error.",
                  "M1",
                ],
                [
                  "State the corrective action",
                  "Find error, correct, redraft trial balance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-rec-16",
              "foundation",
              "The sales day book is used to record:",
              mcq(
                [
                  "All cash payments",
                  "Credit sales made by the business",
                  "Goods purchased for cash",
                  "Employee records",
                ],
                1,
              ),
              "Credit sales made by the business",
              [
                "Credit sales are first recorded in the sales day book.",
                "Match the book to the transaction type.",
              ],
            ),
            q1(
              "bs10a-rec-17",
              "standard",
              "The petty cash book is used for recording:",
              mcq(
                [
                  "Large bank deposits",
                  "Small day-to-day expenses such as transport and airtime",
                  "Yearly accounts",
                  "Goods sold on credit",
                ],
                1,
              ),
              "Small day-to-day expenses such as transport and airtime",
              [
                "Petty cash covers minor daily expenses.",
                "Recall the purpose of petty cash.",
              ],
            ),
            q1(
              "bs10a-rec-18",
              "advanced",
              "Explain how proper records help a business obtain a bank loan.",
              text([
                "banks and lenders review accounts to judge whether the business is profitable and able to repay; proper records prove income, expenses and honesty, making approval more likely",
                "records show the bank the business can repay the loan",
              ]),
              "Records prove the business is profitable and able to repay, helping loan approval",
              [
                "Lenders assess repayment ability from accounts.",
                "Link records to creditworthiness.",
              ],
            ),
            q1(
              "bs10a-rec-19",
              "advanced",
              "Why might a business owner be tempted to keep poor records, and what is the risk?",
              text([
                "to hide income and avoid tax, but this is illegal and can lead to penalties, audits and loss of credibility with banks and customers",
                "to evade tax or save time, risking legal penalties and loss of trust",
              ]),
              "To hide income or save effort, risking tax penalties and loss of credibility",
              [
                "Identify the temptation and its consequences.",
                "Cover both motive and risk.",
              ],
            ),
            q1(
              "bs10a-rec-20",
              "foundation",
              "Which of the following is a source document?",
              mcq(
                [
                  "A school report card",
                  "An invoice",
                  "A newspaper",
                  "A personal letter",
                ],
                1,
              ),
              "An invoice",
              [
                "Source documents prove business transactions.",
                "Pick the business document.",
              ],
            ),
            bq({
              key: "bs10a-rec-21",
              difficulty: "standard",
              prompt:
                "A business has assets of KSh 500,000 and liabilities of KSh 200,000. Calculate the owner's capital.",
              answer: num(300000, "KSh"),
              finalAnswer: "KSh 300,000",
              steps: [
                [
                  "Capital = Assets − Liabilities",
                  "Rearrange the accounting equation.",
                  "M1",
                ],
                [
                  "Capital = 500,000 − 200,000 = KSh 300,000",
                  "Subtract liabilities from assets.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-rec-22",
              "standard",
              "The income statement shows:",
              mcq(
                [
                  "What the business owns at a point in time",
                  "Sales, costs and expenses to find profit or loss for a period",
                  "Only the cash in the till",
                  "The list of all customers",
                ],
                1,
              ),
              "Sales, costs and expenses to find profit or loss for a period",
              [
                "The income statement measures performance over a period.",
                "Recall the content of an income statement.",
              ],
            ),
            bq({
              key: "bs10a-rec-23",
              difficulty: "advanced",
              prompt:
                "Explain two reasons why a growing business should prepare financial statements regularly.",
              answer: text([
                "to show owners, banks and investors whether the business is profitable and financially healthy; to guide decisions such as expansion, borrowing and pricing; and to meet legal and tax requirements",
                "to assess performance, guide decisions and meet legal requirements",
              ]),
              finalAnswer:
                "To assess performance, guide management decisions and meet legal and tax requirements",
              steps: [
                [
                  "Give one valid reason",
                  "Performance assessment, decision making or compliance.",
                  "M1",
                ],
                [
                  "Give a second distinct reason and explain it",
                  "A different valid reason with explanation.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-rec-24",
              "foundation",
              "A credit note is issued by the:",
              mcq(["Buyer", "Seller", "Bank", "Customer collecting a debt"], 1),
              "Seller",
              [
                "The seller issues a credit note to reduce the amount payable.",
                "Recall who issues a credit note.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "business-and-marketing",
      title: "Business and Marketing",
      description:
        "Understand marketing functions, channels and the marketing mix of product, price, place and promotion.",
      concepts: [
        makeConcept({
          slug: "marketing-and-its-functions",
          title: "Marketing and its functions",
          summary:
            "Define marketing, explain its role and describe functions such as buying, selling, transporting, storing, standardising, financing, risk bearing and market information.",
          lesson: {
            objectives: [
              "Define marketing and explain its role",
              "Describe the functions of marketing",
              "Explain marketing channels and the role of middlemen",
            ],
            explanation: [
              "Marketing is the process of identifying customer needs and satisfying them profitably. It connects producers with consumers. Its role is to create demand, inform producers about what customers want, and make goods available where and when customers need them. Without marketing, goods produced by farmers and manufacturers would not reach buyers.",
              "Marketing performs several functions. Buying obtains goods and raw materials from suppliers. Selling finds customers and persuades them to buy. Transporting moves goods from producers to consumers. Warehousing stores goods until needed. Standardisation and grading sort goods into uniform quality and size — sorting eggs into grades is a classic example. Financing provides credit so buyers can pay later. Risk bearing means middlemen accept losses if goods are damaged or prices fall. Market information gathers facts about customer needs, prices and trends.",
              "Goods reach consumers through marketing channels. In a direct channel, the producer sells straight to the consumer — a farmer selling vegetables at the farm gate. In an indirect channel, middlemen such as wholesalers and retailers stand between producer and consumer. A wholesaler buys in bulk, stores and sells to retailers or large buyers. A retailer breaks bulk and sells small quantities to final consumers. Agents and brokers may also connect buyers and sellers for a commission.",
              "Middlemen earn their place by performing useful functions: they gather goods from many small producers, store them, transport them, provide credit and take risks. However, each middleman adds cost — the consumer pays more. Businesses choose channels by comparing cost, reach and control.",
            ],
            keyFacts: [
              {
                title: "Marketing",
                statement:
                  "Identifying customer needs and satisfying them profitably.",
              },
              {
                title: "Marketing functions",
                statement:
                  "Buying, selling, transporting, warehousing, standardising, financing, risk bearing, market information.",
              },
              {
                title: "Marketing channel",
                statement:
                  "The route goods take from producer to consumer — direct or through middlemen.",
              },
              {
                title: "Middlemen",
                statement:
                  "Wholesalers, retailers, agents and brokers who connect producers and consumers.",
              },
            ],
            workedExample: {
              problem:
                "A cooperative of avocado farmers wants to sell fruit to city consumers. Suggest one direct and one indirect channel.",
              steps: [
                "Direct: sell at the farm gate or through a farmers' market.",
                "Indirect: sell through wholesalers and retailers in town.",
              ],
              answer:
                "Direct: farm-gate sales; indirect: wholesale then retail in the city",
            },
            commonMistakes: [
              "Confusing selling (one function) with marketing (the whole process)",
              "Thinking middlemen are unnecessary — they perform storage, transport, credit and risk functions",
              "Believing marketing only happens after production — it starts with identifying customer needs",
            ],
            realLifeLink:
              "M-Pesa and online platforms have shortened marketing channels in Kenya — a farmer can now sell directly to consumers countrywide through mobile money and social media.",
            diagrams: [functionsTable, channelsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing",
              statement:
                "The process of identifying customer needs and satisfying them profitably.",
            },
            {
              kind: "definition",
              title: "Marketing channel",
              statement:
                "The route a product takes from producer to final consumer.",
            },
            {
              kind: "property",
              title: "Middlemen",
              statement:
                "Wholesalers and retailers add convenience but also add cost to the price.",
            },
          ],
          questions: [
            q1(
              "bs10a-mkt-01",
              "foundation",
              "Marketing is best defined as:",
              mcq(
                [
                  "Only advertising products on television",
                  "Identifying customer needs and satisfying them profitably",
                  "The process of manufacturing goods",
                  "Keeping accounts of sales",
                ],
                1,
              ),
              "Identifying customer needs and satisfying them profitably",
              [
                "Marketing covers identifying needs through to satisfying them.",
                "Recall the full definition.",
              ],
            ),
            q1(
              "bs10a-mkt-02",
              "foundation",
              "Which of the following is a function of marketing?",
              mcq(
                [
                  "Manufacturing raw materials",
                  "Standardisation and grading of goods",
                  "Paying workers' salaries",
                  "Registering a business",
                ],
                1,
              ),
              "Standardisation and grading of goods",
              [
                "Sorting goods into uniform quality is a marketing function.",
                "Pick the marketing function.",
              ],
            ),
            q1(
              "bs10a-mkt-03",
              "foundation",
              "The main role of marketing is to:",
              mcq(
                [
                  "Increase the cost of goods",
                  "Connect producers with consumers and satisfy needs",
                  "Replace the need for production",
                  "Eliminate all competition",
                ],
                1,
              ),
              "Connect producers with consumers and satisfy needs",
              [
                "Marketing links producers and consumers.",
                "Recall the role of marketing.",
              ],
            ),
            q1(
              "bs10a-mkt-04",
              "foundation",
              "A farmer sorting eggs into grades A, B and C is performing which marketing function?",
              mcq(
                [
                  "Buying",
                  "Standardisation and grading",
                  "Financing",
                  "Risk bearing",
                ],
                1,
              ),
              "Standardisation and grading",
              [
                "Grading sorts goods by quality and size.",
                "Match the activity to the function.",
              ],
            ),
            q1(
              "bs10a-mkt-05",
              "standard",
              "A wholesaler allows a retailer to pay for stock three months later. This is an example of the marketing function of:",
              mcq(
                ["Buying", "Financing", "Transporting", "Market information"],
                1,
              ),
              "Financing",
              [
                "Providing credit is the financing function.",
                "Match the credit arrangement to the function.",
              ],
            ),
            q1(
              "bs10a-mkt-06",
              "standard",
              "Explain why middlemen like wholesalers are useful in marketing.",
              text([
                "they gather goods from many small producers, store and transport them, provide credit to retailers and take on risks, saving producers from dealing with every consumer",
                "they perform storage, transport, financing and risk functions between producers and consumers",
              ]),
              "Middlemen gather, store, transport, finance and share risk between producers and consumers",
              [
                "List the useful functions middlemen perform.",
                "Give at least two valid functions.",
              ],
            ),
            bq({
              key: "bs10a-mkt-07",
              difficulty: "standard",
              prompt:
                "State three functions performed through marketing besides selling.",
              answer: text([
                "buying, transporting, warehousing, standardisation and grading, financing, risk bearing, market information",
              ]),
              finalAnswer:
                "Any three: buying, transporting, warehousing, standardisation and grading, financing, risk bearing, market information",
              steps: [
                [
                  "State the first correct function",
                  "Any function other than selling.",
                  "B1",
                ],
                [
                  "State two more distinct functions",
                  "Any two other valid functions.",
                  "B1",
                ],
                [
                  "State a third distinct function",
                  "A different valid function.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-mkt-08",
              "foundation",
              "A retailer is best described as a middleman who:",
              mcq(
                [
                  "Grows raw materials",
                  "Breaks bulk and sells small quantities to final consumers",
                  "Prints money",
                  "Manufactures finished goods",
                ],
                1,
              ),
              "Breaks bulk and sells small quantities to final consumers",
              [
                "Retailers sell in small quantities to consumers.",
                "Recall the role of a retailer.",
              ],
            ),
            q1(
              "bs10a-mkt-09",
              "foundation",
              "A direct marketing channel means goods move:",
              mcq(
                [
                  "Through many wholesalers and retailers",
                  "Straight from producer to consumer",
                  "Only through agents",
                  "Through the government",
                ],
                1,
              ),
              "Straight from producer to consumer",
              [
                "Direct channels skip middlemen.",
                "Recall the meaning of a direct channel.",
              ],
            ),
            q1(
              "bs10a-mkt-10",
              "advanced",
              "Explain one disadvantage of using many middlemen in a marketing channel.",
              text([
                "each middleman adds a margin or cost, so the consumer pays a higher price; goods may also take longer to reach the consumer",
                "middlemen increase the final price because each takes a profit",
              ]),
              "Each middleman adds cost, raising the price paid by consumers",
              [
                "Link middlemen to added cost or delay.",
                "Give a clear disadvantage.",
              ],
            ),
            q1(
              "bs10a-mkt-11",
              "foundation",
              "Which of the following is a marketing function?",
              mcq(
                [
                  "Risk bearing",
                  "Paying rent for a shop",
                  "Writing a business plan",
                  "Hiring a cashier",
                ],
                0,
              ),
              "Risk bearing",
              [
                "Risk bearing is a recognised marketing function.",
                "Pick the marketing function.",
              ],
            ),
            q1(
              "bs10a-mkt-12",
              "standard",
              "A trader surveys customers to find out what products they want next season. This is performing the function of:",
              mcq(
                [
                  "Buying",
                  "Market information",
                  "Warehousing",
                  "Standardisation",
                ],
                1,
              ),
              "Market information",
              [
                "Gathering facts about customer needs is market information.",
                "Match the activity to the function.",
              ],
            ),
            bq({
              key: "bs10a-mkt-13",
              difficulty: "advanced",
              prompt:
                "A cooperative of small-scale farmers wants to reach city consumers. Evaluate whether to sell directly or through wholesalers and retailers.",
              answer: text([
                "direct sales give farmers higher prices and closer contact with consumers but are costly and limited in reach; using wholesalers and retailers gives wide reach and reduced selling effort but lowers farmers' prices due to middlemen margins; the best choice depends on volume, distance and transport costs",
                "direct: higher price but limited reach; indirect: wider reach but lower price — choose based on volume and costs",
              ]),
              finalAnswer:
                "Weigh higher direct prices and limited reach against wider indirect reach at lower prices, considering costs",
              steps: [
                [
                  "Give advantages and disadvantages of direct selling",
                  "Higher price, limited reach vs contact.",
                  "M1",
                ],
                [
                  "Give advantages and disadvantages of indirect channels",
                  "Wide reach vs lower prices from margins.",
                  "M1",
                ],
                [
                  "Reach a justified conclusion",
                  "Choose based on volume, distance and cost.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-mkt-14",
              "foundation",
              "Which of the following best describes a wholesaler?",
              mcq(
                [
                  "Sells small quantities to final consumers",
                  "Buys in bulk from producers and sells to retailers or large buyers",
                  "Grows crops for sale",
                  "Lends money to businesses",
                ],
                1,
              ),
              "Buys in bulk from producers and sells to retailers or large buyers",
              [
                "Wholesalers trade in bulk between producers and retailers.",
                "Recall the role of a wholesaler.",
              ],
            ),
            q1(
              "bs10a-mkt-15",
              "foundation",
              "Marketing begins with:",
              mcq(
                [
                  "Delivering goods to shops",
                  "Identifying what customers need",
                  "Printing adverts",
                  "Setting up a factory",
                ],
                1,
              ),
              "Identifying what customers need",
              [
                "Marketing starts with understanding customer needs.",
                "Recall the starting point of marketing.",
              ],
            ),
            q1(
              "bs10a-mkt-16",
              "standard",
              "Explain the function of risk bearing in marketing.",
              text([
                "middlemen accept the risk that goods may be damaged, stolen or fall in price before they are sold; they bear this risk in exchange for profit",
                "middlemen take the chance of losses from damage or price falls when holding and selling goods",
              ]),
              "Middlemen bear the risk of losses from damage, theft or falling prices",
              [
                "Explain what risk is borne and by whom.",
                "Give a clear definition with example context.",
              ],
            ),
            q1(
              "bs10a-mkt-17",
              "advanced",
              "A maize farmer sells directly to consumers at the farm gate. Discuss one advantage and one disadvantage of this direct channel.",
              text([
                "advantage: the farmer keeps the full price without middlemen margins; disadvantage: limited reach and the farmer must handle selling, transport and market risks personally",
                "higher price kept by farmer vs limited reach and extra work",
              ]),
              "Keeps full price but faces limited reach and extra selling effort",
              ["Give one correct advantage.", "Give one correct disadvantage."],
            ),
            q1(
              "bs10a-mkt-18",
              "foundation",
              "Which of the following is a middleman?",
              mcq(["A farmer", "A retailer", "A miner", "A teacher"], 1),
              "A retailer",
              [
                "Retailers are middlemen between wholesalers and consumers.",
                "Pick the middleman.",
              ],
            ),
            bq({
              key: "bs10a-mkt-19",
              difficulty: "standard",
              prompt:
                "Explain two ways in which marketing benefits a small business.",
              answer: text([
                "marketing creates demand and helps the business find customers; it provides information about what customers want so the business stocks the right goods; it also moves goods to where customers are",
                "creates demand, informs about customer needs and makes goods available",
              ]),
              finalAnswer:
                "Marketing creates demand, provides customer information and makes goods available to buyers",
              steps: [
                [
                  "Give one valid benefit",
                  "Demand creation, information or availability.",
                  "B1",
                ],
                [
                  "Give a second distinct benefit and explain it",
                  "A different benefit with explanation.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-mkt-20",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              text(["Warehousing", "warehousing"]),
              "Warehousing",
              [
                "Storing goods until needed is warehousing.",
                "Match the activity to the function.",
              ],
              table(
                ["Activity", "Marketing function"],
                [
                  ["Buying stock from suppliers", "Buying"],
                  ["Keeping goods in a godown until needed", "?"],
                  ["Surveying customer preferences", "Market information"],
                ],
              ),
            ),
            q1(
              "bs10a-mkt-21",
              "standard",
              "An agent or broker in marketing mainly:",
              mcq(
                [
                  "Takes ownership of all goods",
                  "Connects buyers and sellers for a commission",
                  "Manufactures products",
                  "Sets government prices",
                ],
                1,
              ),
              "Connects buyers and sellers for a commission",
              [
                "Agents and brokers arrange deals without necessarily owning goods.",
                "Recall the role of agents and brokers.",
              ],
            ),
            q1(
              "bs10a-mkt-22",
              "advanced",
              "Why is transporting considered a marketing function?",
              text([
                "because moving goods from where they are produced to where customers are is necessary to make products available for sale",
                "transport makes goods available to consumers in different places",
              ]),
              "Transport moves goods to where customers can buy them",
              [
                "Link transport to product availability.",
                "Explain the connection to marketing.",
              ],
            ),
            bq({
              key: "bs10a-mkt-23",
              difficulty: "advanced",
              prompt:
                "A fruit exporter loses KSh 200,000 when tomatoes rot in storage and prices fall before sale. Explain which marketing functions failed and why.",
              answer: text([
                "warehousing failed because goods were not stored properly and rotted; risk bearing failed because the exporter (or middleman) bore the loss from falling prices; better storage, quicker sale or price insurance could have reduced the loss",
                "storage failure caused rot and risk bearing caused price losses; improve storage and sale timing",
              ]),
              finalAnswer:
                "Warehousing failed (rotting) and risk-bearing losses materialised; improve storage and timing of sales",
              steps: [
                [
                  "Identify warehousing failure for the rotting",
                  "Goods not stored properly.",
                  "M1",
                ],
                [
                  "Identify risk-bearing aspect and suggest improvement",
                  "Price fall loss; better storage/sale timing/insurance.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-mkt-24",
              "foundation",
              "Which of the following is NOT a marketing function?",
              mcq(
                [
                  "Financing",
                  "Market information",
                  "Payroll preparation",
                  "Risk bearing",
                ],
                2,
              ),
              "Payroll preparation",
              [
                "Payroll is an accounts function, not marketing.",
                "Pick the option that is not marketing.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "the-marketing-mix",
          title: "The marketing mix",
          summary:
            "Describe the four Ps — product, price, place and promotion — plus pricing strategies, promotion methods and the product life cycle.",
          lesson: {
            objectives: [
              "Explain the four elements of the marketing mix",
              "Describe pricing strategies and promotion methods",
              "Outline the stages of the product life cycle",
            ],
            explanation: [
              "The marketing mix is the set of controllable decisions a business uses to satisfy customers: Product, Price, Place and Promotion — the four Ps. Product covers the goods or services offered and their features, quality and packaging. Price is how much the customer pays and the method used to set it. Place is where and how the product is distributed and sold. Promotion is how the product is made known and sold through advertising, personal selling and sales promotion.",
              "Pricing strategies include cost-plus pricing (cost plus a percentage profit), penetration pricing (low launch price to win market share quickly), skimming pricing (high launch price for customers willing to pay for a new product) and competitive pricing (matching or undercutting rivals). The choice depends on costs, competition and customer willingness to pay.",
              "Promotion methods include advertising (radio, TV, posters, social media), personal selling (face-to-face demonstration and persuasion), sales promotion (discounts, offers, free samples) and public relations (building a good public image). Effective promotion informs, persuades and reminds customers.",
              "Every product passes through stages of the product life cycle: introduction (launch, low sales, high costs), growth (rising sales), maturity (peak then stable sales, more competition) and decline (falling sales as customers switch). Businesses use the stage to decide pricing, promotion and whether to improve or replace the product.",
            ],
            keyFacts: [
              {
                title: "Marketing mix",
                statement: "Product, Price, Place and Promotion — the four Ps.",
              },
              {
                title: "Pricing strategies",
                statement:
                  "Cost-plus, penetration, skimming and competitive pricing.",
              },
              {
                title: "Promotion methods",
                statement:
                  "Advertising, personal selling, sales promotion and public relations.",
              },
              {
                title: "Product life cycle",
                statement: "Introduction, growth, maturity and decline.",
              },
            ],
            workedExample: {
              problem:
                "A company launches a new energy drink at KSh 200, much higher than rivals' KSh 100, aiming at fitness enthusiasts. Identify the pricing strategy and one promotion method it might use.",
              steps: [
                "High launch price for a premium product: skimming pricing.",
                "Promotion could include advertising to fitness audiences and free samples.",
              ],
              answer:
                "Skimming pricing; advertising or sales promotion such as free samples",
            },
            commonMistakes: [
              "Confusing price (what the customer pays) with promotion (how it is made known)",
              "Thinking the marketing mix is only about advertising — it covers all four Ps",
              "Believing all products last forever — they pass through the life cycle to decline",
            ],
            realLifeLink:
              "Kenyan companies like Safaricom constantly refresh the product (new bundles and services), adjust price and promote through radio, TV and social media — a live example of managing all four Ps.",
            diagrams: [mixTable, plcRing, pricingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing mix",
              statement:
                "The four controllable elements — product, price, place, promotion — used to satisfy customers.",
            },
            {
              kind: "definition",
              title: "Product life cycle",
              statement:
                "The stages a product passes through: introduction, growth, maturity and decline.",
            },
            {
              kind: "property",
              title: "Pricing strategy",
              statement:
                "The method chosen to set price, such as cost-plus, penetration or skimming.",
            },
          ],
          questions: [
            q1(
              "bs10a-mix-01",
              "foundation",
              "The four elements of the marketing mix are:",
              mcq(
                [
                  "Profit, people, processes, physical evidence",
                  "Product, price, place and promotion",
                  "Produce, price, place, promote",
                  "Planning, pricing, producing, promoting",
                ],
                1,
              ),
              "Product, price, place and promotion",
              [
                "The four Ps: product, price, place, promotion.",
                "Recall the marketing mix.",
              ],
            ),
            q1(
              "bs10a-mix-02",
              "foundation",
              "The 'product' element of the marketing mix refers to:",
              mcq(
                [
                  "The amount charged to customers",
                  "The goods or services offered and their features",
                  "The shops where goods are sold",
                  "The adverts used to promote goods",
                ],
                1,
              ),
              "The goods or services offered and their features",
              [
                "Product covers what is offered and its features.",
                "Match the element to its meaning.",
              ],
            ),
            q1(
              "bs10a-mix-03",
              "foundation",
              "Which of the following is a method of promotion?",
              mcq(
                [
                  "Cost-plus pricing",
                  "Advertising on radio and social media",
                  "Bulk buying",
                  "Warehousing",
                ],
                1,
              ),
              "Advertising on radio and social media",
              [
                "Advertising is a promotion method.",
                "Pick the promotion method.",
              ],
            ),
            q1(
              "bs10a-mix-04",
              "foundation",
              "A company sets a very low price at launch to quickly win many customers. This is:",
              mcq(
                [
                  "Skimming pricing",
                  "Penetration pricing",
                  "Cost-plus pricing",
                  "Competitive pricing",
                ],
                1,
              ),
              "Penetration pricing",
              [
                "Low launch price to gain market share is penetration pricing.",
                "Match the strategy to its description.",
              ],
            ),
            q1(
              "bs10a-mix-05",
              "standard",
              "A new smartphone launches at a very high price aimed at wealthy early adopters. The pricing strategy is:",
              mcq(
                [
                  "Penetration pricing",
                  "Skimming pricing",
                  "Cost-plus pricing",
                  "Predatory pricing",
                ],
                1,
              ),
              "Skimming pricing",
              [
                "High launch price for unique products is skimming.",
                "Match the strategy to its description.",
              ],
            ),
            q1(
              "bs10a-mix-06",
              "standard",
              "Explain cost-plus pricing with an example.",
              text([
                "the price is set by adding a percentage profit to the cost of the product; e.g. a product costing KSh 800 is sold at KSh 1,000 after adding 25 per cent",
                "price = cost plus a profit margin added on top",
              ]),
              "Price is cost plus a percentage profit margin, e.g. KSh 800 cost sold at KSh 1,000",
              [
                "Describe the method: cost plus margin.",
                "Give a correct example.",
              ],
            ),
            q1(
              "bs10a-mix-07",
              "standard",
              "Personal selling as a promotion method involves:",
              mcq(
                [
                  "Printing posters in newspapers",
                  "Face-to-face demonstration and persuasion of customers",
                  "Offering discounts for a short period",
                  "Sponsoring a sports team",
                ],
                1,
              ),
              "Face-to-face demonstration and persuasion of customers",
              [
                "Personal selling is direct, face-to-face selling.",
                "Recall the meaning of personal selling.",
              ],
            ),
            q1(
              "bs10a-mix-08",
              "standard",
              "During which stage of the product life cycle are sales usually rising fastest?",
              mcq(["Introduction", "Growth", "Maturity", "Decline"], 1),
              "Growth",
              [
                "Sales rise quickly during the growth stage.",
                "Recall the life cycle stages.",
              ],
            ),
            bq({
              key: "bs10a-mix-09",
              difficulty: "standard",
              prompt:
                "Name the four stages of the product life cycle in order.",
              answer: text(["introduction, growth, maturity, decline"]),
              finalAnswer: "Introduction, growth, maturity, decline",
              steps: [
                [
                  "State the first two stages in order",
                  "Introduction, growth.",
                  "B1",
                ],
                [
                  "State the last two stages in order",
                  "Maturity, decline.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-mix-10",
              "foundation",
              "The 'place' element of the marketing mix refers to:",
              mcq(
                [
                  "The quality of the product",
                  "Where and how the product is distributed and sold",
                  "The price charged to customers",
                  "The adverts used",
                ],
                1,
              ),
              "Where and how the product is distributed and sold",
              [
                "Place covers distribution channels and availability.",
                "Match the element to its meaning.",
              ],
            ),
            q1(
              "bs10a-mix-11",
              "standard",
              "A shop offers 'buy one get one free' for one weekend. This is an example of:",
              mcq(
                [
                  "Advertising",
                  "Sales promotion",
                  "Public relations",
                  "Personal selling",
                ],
                1,
              ),
              "Sales promotion",
              [
                "Short-term offers and discounts are sales promotion.",
                "Classify the promotion method.",
              ],
            ),
            q1(
              "bs10a-mix-12",
              "standard",
              "Explain why a business might use competitive pricing.",
              text([
                "when the market has many similar products, matching or slightly undercutting rivals' prices helps the business stay competitive and attract customers",
                "to match or beat rival prices in a crowded market",
              ]),
              "To match or undercut rivals in a market with similar products",
              [
                "Link competitive pricing to rivalry.",
                "Give the reason clearly.",
              ],
            ),
            bq({
              key: "bs10a-mix-13",
              difficulty: "advanced",
              prompt:
                "A new juice brand wants to enter a market dominated by an established brand. Suggest a pricing strategy and a promotion method, and justify each.",
              answer: text([
                "penetration pricing — a low launch price wins customers quickly from the dominant brand; advertising and free samples — these make the new brand known and let customers try it",
                "penetration pricing with advertising or free samples to gain awareness and trial",
              ]),
              finalAnswer:
                "Penetration pricing plus advertising or sales promotion such as free samples",
              steps: [
                [
                  "Choose and justify a suitable pricing strategy",
                  "Penetration pricing suits gaining share against an established brand.",
                  "M1",
                ],
                [
                  "Choose and justify a promotion method",
                  "Advertising or sales promotion to build awareness and trial.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-mix-14",
              "standard",
              "Which stage of the product life cycle is characterised by peak sales followed by strong competition?",
              mcq(["Introduction", "Growth", "Maturity", "Decline"], 2),
              "Maturity",
              [
                "Sales peak and level off in maturity, with more rivals.",
                "Recall the maturity stage features.",
              ],
            ),
            q1(
              "bs10a-mix-15",
              "foundation",
              "Selling a product through shops in town and an online store is mainly a decision about:",
              mcq(["Price", "Place", "Promotion", "Product design"], 1),
              "Place",
              [
                "Where goods are sold is the place element.",
                "Match the decision to the P.",
              ],
            ),
            q1(
              "bs10a-mix-16",
              "standard",
              "Explain the difference between advertising and sales promotion.",
              text([
                "advertising informs and persuades through media like radio, TV, posters and social media over a longer period; sales promotion uses short-term incentives like discounts, offers and free samples to stimulate immediate buying",
                "advertising is media-based persuasion; sales promotion is short-term incentives",
              ]),
              "Advertising uses media to inform and persuade; sales promotion uses short-term incentives to boost sales",
              [
                "Contrast duration and method of each.",
                "Give a clear distinction.",
              ],
            ),
            q1(
              "bs10a-mix-17",
              "advanced",
              "A phone model's sales have fallen steadily for two years as newer models arrive. Identify the life cycle stage and suggest two marketing actions.",
              text([
                "decline stage; actions: reduce price or offer discounts to clear stock, improve features or repackage, shift promotion to remaining loyal customers, or plan to withdraw the product",
                "decline; cut prices, refresh the product or withdraw it",
              ]),
              "Decline stage; reduce price, refresh features or plan withdrawal",
              [
                "Identify the decline stage from falling sales.",
                "Suggest two sensible actions.",
              ],
            ),
            q1(
              "bs10a-mix-18",
              "foundation",
              "A product is launched and sales are low while costs are high. This describes the:",
              mcq(
                [
                  "Maturity stage",
                  "Introduction stage",
                  "Growth stage",
                  "Decline stage",
                ],
                1,
              ),
              "Introduction stage",
              [
                "Low sales and high launch costs mark introduction.",
                "Match features to the stage.",
              ],
            ),
            bq({
              key: "bs10a-mix-19",
              difficulty: "standard",
              prompt:
                "A trader wants to promote a new cooking oil. Give one example each of advertising, personal selling and sales promotion she could use.",
              answer: text([
                "advertising: radio or social media adverts; personal selling: demonstrating oil to shoppers in the shop; sales promotion: a discount or 'buy two get one free' offer",
                "any valid example of each of the three methods",
              ]),
              finalAnswer:
                "Any valid example for each: advertising (media), personal selling (face-to-face), sales promotion (discount or offer)",
              steps: [
                [
                  "Give a valid advertising example",
                  "Media-based promotion.",
                  "B1",
                ],
                [
                  "Give a valid personal selling example",
                  "Face-to-face demonstration.",
                  "B1",
                ],
                [
                  "Give a valid sales promotion example",
                  "Discount, offer or free sample.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-mix-20",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              text(["Price", "price"]),
              "Price",
              [
                "The amount charged is the price element.",
                "Match the decision to the element.",
              ],
              table(
                ["Decision", "Marketing mix element"],
                [
                  ["Improving the phone's battery life", "Product"],
                  ["Charging KSh 15,000 for the phone", "?"],
                  ["Selling through shops and online", "Place"],
                ],
              ),
            ),
            q1(
              "bs10a-mix-21",
              "standard",
              "Public relations as a promotion method aims to:",
              mcq(
                [
                  "Give short-term discounts",
                  "Build a good public image and goodwill for the business",
                  "Demonstrate products face to face",
                  "Set the lowest possible price",
                ],
                1,
              ),
              "Build a good public image and goodwill for the business",
              [
                "Public relations manages the business's public image.",
                "Recall the aim of public relations.",
              ],
            ),
            q1(
              "bs10a-mix-22",
              "advanced",
              "Why might a business change its marketing mix as a product moves from growth to maturity?",
              text([
                "because competition increases in maturity, so the business may lower prices, increase promotion or improve the product to keep customers",
                "more competition in maturity forces price, promotion or product adjustments",
              ]),
              "Rising competition in maturity requires adjusting price, promotion or product",
              [
                "Link the life cycle stage to marketing decisions.",
                "Explain the need for adjustment.",
              ],
            ),
            q1(
              "bs10a-mix-23",
              "advanced",
              "A small bakery uses cost-plus pricing but loses customers to a cheaper rival. Suggest two changes to its marketing mix and justify them.",
              text([
                "adjust price — use competitive pricing to match the rival or emphasise quality to justify the price; improve product or promotion — offer better quality, new flavours or advertise why the bakery is worth more",
                "match price competitively and improve product features or promotion",
              ]),
              "Adjust price (competitive) and improve product or promotion to justify value",
              [
                "Suggest a pricing response with justification.",
                "Suggest a product or promotion response.",
              ],
            ),
            bq({
              key: "bs10a-mix-24",
              difficulty: "standard",
              prompt:
                "Explain two ways in which the 'product' element of the marketing mix affects a business's success.",
              answer: text([
                "a good product with the right features, quality and packaging attracts and retains customers; an improved or innovative product can give the business a competitive advantage and support higher prices",
                "quality and features attract customers and give competitive advantage",
              ]),
              finalAnswer:
                "Product quality, features and innovation attract customers and create competitive advantage",
              steps: [
                [
                  "Explain one way product affects success",
                  "Attracts/retains customers.",
                  "B1",
                ],
                [
                  "Explain a second way",
                  "Competitive advantage or higher prices.",
                  "B1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "operations-and-finance",
      title: "Operations and Finance",
      description:
        "Understand procurement and storage of goods, and financial institutions and sources of business finance.",
      concepts: [
        makeConcept({
          slug: "procurement-and-storage",
          title: "Procurement and storage",
          summary:
            "Explain the procurement process, sources of supply and purchasing policies, and the importance of storage, stock control and quality control.",
          lesson: {
            objectives: [
              "Define procurement and outline its steps",
              "Identify sources of supply and purchasing policies",
              "Explain the importance of storage, stock control and quality control",
            ],
            explanation: [
              "Procurement is the organised process of obtaining goods, services and raw materials that a business needs. It begins with identifying the need — what goods, what quantity and what quality. The business then finds and compares suppliers, places a purchase order, receives and inspects the goods, stores them and finally pays the supplier.",
              "Sources of supply include local producers and farmers, wholesalers, imports and own production. Purchasing policies guide buying decisions: bulk buying to get discounts and lower unit costs; just-in-time buying to avoid holding too much stock; and tendering, where suppliers submit competing quotes and the best is chosen. Comparing at least three quotes helps ensure value for money.",
              "Storage is the safe keeping of goods until they are needed. Good storage protects goods from damage, theft and pests — maize stored in a dry, raised godown lasts longer. Stock control ensures the business holds enough stock to meet demand without overstocking, which ties up cash. Proper records — stock cards — track quantities in, out and remaining.",
              "Quality control means inspecting goods on arrival and during storage, rejecting or sorting those below standard. Buying cheap but poor-quality goods can cost more through losses and lost customers. Wise procurement — right goods, right quantity, right quality, right price, right time — reduces costs and improves profit.",
            ],
            keyFacts: [
              {
                title: "Procurement",
                statement:
                  "The organised process of obtaining goods and services a business needs.",
              },
              {
                title: "Sources of supply",
                statement:
                  "Local producers, wholesalers, imports and own production.",
              },
              {
                title: "Purchasing policies",
                statement: "Bulk buying, just-in-time buying and tendering.",
              },
              {
                title: "Stock control",
                statement:
                  "Keeping enough stock for demand without overstocking or shortages.",
              },
            ],
            workedExample: {
              problem:
                "A shop needs 100 bags of maize flour. It receives quotes of KSh 950, KSh 1,000 and KSh 980 per bag from three suppliers, all of equal quality. Which supplier should it choose and why?",
              steps: [
                "Compare the three quotes: 950 is the lowest.",
                "All quality is equal, so the lowest price gives the best value.",
              ],
              answer:
                "The supplier quoting KSh 950 per bag — lowest price with equal quality",
            },
            commonMistakes: [
              "Buying the cheapest goods without checking quality — poor quality causes losses",
              "Overstocking — too much stock ties up cash and may spoil",
              "Forgetting to compare suppliers — buying from the first source without quotes",
            ],
            realLifeLink:
              "Supermarkets and large retailers in Kenya use electronic procurement systems and strict quality checks — a sophisticated version of the same procurement steps small traders follow manually.",
            diagrams: [procFlow, storageTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Procurement",
              statement:
                "The organised process of obtaining goods and services needed by a business.",
            },
            {
              kind: "definition",
              title: "Stock control",
              statement:
                "Maintaining adequate stock levels to meet demand without waste.",
            },
            {
              kind: "principle",
              title: "Value for money",
              statement:
                "Buy the right goods at the best price without sacrificing needed quality.",
            },
          ],
          questions: [
            q1(
              "bs10a-pro-01",
              "foundation",
              "Procurement is best defined as:",
              mcq(
                [
                  "The process of selling goods to customers",
                  "The organised process of obtaining goods and services a business needs",
                  "The storage of finished products",
                  "The hiring of new employees",
                ],
                1,
              ),
              "The organised process of obtaining goods and services a business needs",
              [
                "Procurement covers obtaining supplies for the business.",
                "Recall the definition.",
              ],
            ),
            q1(
              "bs10a-pro-02",
              "foundation",
              "Which of the following is a source of supply for a business?",
              mcq(
                [
                  "The customer's home",
                  "A local farmer or wholesaler",
                  "A competitor's shop",
                  "The business's bank",
                ],
                1,
              ),
              "A local farmer or wholesaler",
              [
                "Suppliers include producers, wholesalers and importers.",
                "Pick a valid source of supply.",
              ],
            ),
            q1(
              "bs10a-pro-03",
              "foundation",
              "The first step in the procurement process is to:",
              mcq(
                [
                  "Pay the supplier",
                  "Identify the need — what goods, quantity and quality",
                  "Store the goods",
                  "Advertise the products",
                ],
                1,
              ),
              "Identify the need — what goods, quantity and quality",
              [
                "Procurement starts by defining what is needed.",
                "Recall the first step.",
              ],
            ),
            q1(
              "bs10a-pro-04",
              "foundation",
              "A purchase order is:",
              mcq(
                [
                  "A receipt for money paid",
                  "A document sent to a supplier stating items, quantities and delivery terms",
                  "A record of goods sold",
                  "A type of bank cheque",
                ],
                1,
              ),
              "A document sent to a supplier stating items, quantities and delivery terms",
              [
                "A purchase order formally requests goods from a supplier.",
                "Recall what a purchase order is.",
              ],
            ),
            q1(
              "bs10a-pro-05",
              "standard",
              "Bulk buying as a purchasing policy helps a business by:",
              mcq(
                [
                  "Reducing the number of customers",
                  "Getting discounts and lower unit costs, though it ties up more cash",
                  "Eliminating the need for storage",
                  "Increasing transport costs",
                ],
                1,
              ),
              "Getting discounts and lower unit costs, though it ties up more cash",
              [
                "Bulk buying lowers unit cost but needs storage and cash.",
                "Pick the correct description.",
              ],
            ),
            q1(
              "bs10a-pro-06",
              "standard",
              "Just-in-time buying means:",
              mcq(
                [
                  "Buying goods only when they are needed, keeping little stock",
                  "Buying the largest quantity possible",
                  "Buying goods years in advance",
                  "Never comparing supplier prices",
                ],
                0,
              ),
              "Buying goods only when they are needed, keeping little stock",
              [
                "Just-in-time minimises stock holding.",
                "Recall the meaning of just-in-time.",
              ],
            ),
            q1(
              "bs10a-pro-07",
              "standard",
              "Tendering in procurement involves:",
              mcq(
                [
                  "Hiring the cheapest worker",
                  "Suppliers submitting competing quotes and the best being chosen",
                  "Selling goods at auction",
                  "Borrowing money from banks",
                ],
                1,
              ),
              "Suppliers submitting competing quotes and the best being chosen",
              [
                "Tendering compares competing supplier offers.",
                "Recall the tendering process.",
              ],
            ),
            bq({
              key: "bs10a-pro-08",
              difficulty: "standard",
              prompt: "List the steps of the procurement process in order.",
              answer: text([
                "identify the need, find and compare suppliers, place the order, receive and inspect goods, store and pay",
              ]),
              finalAnswer:
                "Identify need → compare suppliers → place order → receive and inspect → store and pay",
              steps: [
                [
                  "State the first three steps in order",
                  "Need, compare suppliers, order.",
                  "B1",
                ],
                [
                  "State the last two steps in order",
                  "Receive/inspect, store and pay.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-pro-09",
              "foundation",
              "Good storage of goods helps a business by:",
              mcq(
                [
                  "Increasing spoilage",
                  "Protecting goods from damage, theft and pests",
                  "Raising the selling price always",
                  "Eliminating the need for records",
                ],
                1,
              ),
              "Protecting goods from damage, theft and pests",
              [
                "Proper storage preserves goods.",
                "Recall the purpose of storage.",
              ],
            ),
            q1(
              "bs10a-pro-10",
              "standard",
              "Stock control is important because it:",
              mcq(
                [
                  "Guarantees higher profits always",
                  "Ensures enough stock for demand without overstocking or shortages",
                  "Removes the need for purchasing",
                  "Allows the business to avoid paying suppliers",
                ],
                1,
              ),
              "Ensures enough stock for demand without overstocking or shortages",
              [
                "Stock control balances availability against cash tied up.",
                "Pick the correct description.",
              ],
            ),
            q1(
              "bs10a-pro-11",
              "advanced",
              "A shopkeeper buys cheap flour that is often adulterated, causing customer complaints. The problem is mainly a failure of:",
              mcq(
                [
                  "Storage",
                  "Quality control in procurement",
                  "Promotion",
                  "Pricing strategy",
                ],
                1,
              ),
              "Quality control in procurement",
              [
                "Buying poor-quality goods shows weak quality control.",
                "Match the problem to its cause.",
              ],
            ),
            q1(
              "bs10a-pro-12",
              "foundation",
              "Quality control in procurement means:",
              mcq(
                [
                  "Buying the cheapest goods available",
                  "Inspecting goods on arrival and rejecting those below standard",
                  "Storing all goods together",
                  "Selling goods quickly",
                ],
                1,
              ),
              "Inspecting goods on arrival and rejecting those below standard",
              [
                "Quality control checks goods meet standards.",
                "Recall the meaning of quality control.",
              ],
            ),
            bq({
              key: "bs10a-pro-13",
              difficulty: "standard",
              prompt:
                "Explain two benefits of comparing quotes from at least three suppliers before buying.",
              answer: text([
                "it helps the business get the best price and quality for money; it reveals different terms such as delivery time and payment conditions; it reduces the risk of overpaying or choosing a poor supplier",
                "ensures value for money and better terms",
              ]),
              finalAnswer:
                "Comparing quotes secures better prices, quality and terms, reducing the risk of overpaying",
              steps: [
                [
                  "Give one benefit of comparing quotes",
                  "Better price or terms.",
                  "B1",
                ],
                [
                  "Give a second benefit or risk avoided",
                  "Better quality or avoiding overpayment.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-pro-14",
              "standard",
              "A business keeps a stock card showing quantities bought, sold and remaining. This supports:",
              mcq(
                [
                  "Quality control",
                  "Stock control and record keeping",
                  "Pricing",
                  "Promotion",
                ],
                1,
              ),
              "Stock control and record keeping",
              [
                "Stock cards track stock movements for control.",
                "Match the record to its purpose.",
              ],
            ),
            bq({
              key: "bs10a-pro-15",
              difficulty: "advanced",
              prompt:
                "A restaurant buys vegetables in large weekly quantities but often has to throw some away. Suggest two improvements in its procurement and storage.",
              answer: text([
                "reduce order quantities or buy just-in-time to avoid overstocking; improve storage conditions (refrigeration, dry storage) to reduce spoilage; inspect deliveries promptly and record stock accurately",
                "smaller/frequent orders and better storage to cut waste",
              ]),
              finalAnswer:
                "Buy smaller or more frequent quantities (just-in-time) and improve storage to reduce spoilage",
              steps: [
                [
                  "Suggest a procurement improvement",
                  "Smaller/frequent orders or just-in-time.",
                  "M1",
                ],
                [
                  "Suggest a storage improvement",
                  "Better conditions or inspection.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-pro-16",
              "standard",
              "Overstocking is a problem because it:",
              mcq(
                [
                  "Always increases sales",
                  "Ties up cash and risks goods spoiling or becoming obsolete",
                  "Guarantees lower prices from suppliers",
                  "Eliminates the need for storage",
                ],
                1,
              ),
              "Ties up cash and risks goods spoiling or becoming obsolete",
              [
                "Too much stock wastes money and may perish.",
                "Pick the correct description.",
              ],
            ),
            q1(
              "bs10a-pro-17",
              "foundation",
              "After goods are received and inspected, the next procurement step is usually to:",
              mcq(
                [
                  "Place another order",
                  "Store the goods and pay the supplier",
                  "Advertise the goods",
                  "Fire the supplier",
                ],
                1,
              ),
              "Store the goods and pay the supplier",
              [
                "Goods are stored for issue and the supplier is paid.",
                "Recall the final steps.",
              ],
            ),
            bq({
              key: "bs10a-pro-18",
              difficulty: "advanced",
              prompt:
                "A wholesaler offers a 10 per cent discount for buying 500 bags at once, but the shop only needs 200 bags this month. Discuss whether the shop should accept the offer.",
              answer: text([
                "the discount saves money per bag but 300 extra bags tie up cash and need storage; if the shop can sell or use them soon without spoilage, buying in bulk saves money; otherwise ordering the needed quantity is better — the decision depends on cash flow, storage space and demand",
                "depends on cash available, storage and whether extra stock can be sold before spoiling",
              ]),
              finalAnswer:
                "Weigh the 10% saving against cash tied up and storage needs; buy bulk only if the extra stock can be used or sold",
              steps: [
                [
                  "Identify the benefit of the bulk offer",
                  "10% discount lowers cost.",
                  "M1",
                ],
                [
                  "Identify the drawback and reach a judgement",
                  "Cash tied up, storage, possible waste; decide on demand and cash flow.",
                  "A1",
                ],
              ],
              notes: [
                "Accept either decision if justified by cash flow and demand.",
              ],
            }),
            q1(
              "bs10a-pro-19",
              "standard",
              "Which of the following is NOT a source of supply?",
              mcq(
                [
                  "Local farmers",
                  "Importers",
                  "The business's own production",
                  "The tax authority (KRA)",
                ],
                3,
              ),
              "The tax authority (KRA)",
              [
                "KRA collects taxes; it does not supply goods.",
                "Pick the non-supplier.",
              ],
            ),
            q1(
              "bs10a-pro-20",
              "advanced",
              "Explain why inspecting goods on arrival is important in procurement.",
              text([
                "it ensures the delivered goods match the order in quantity, quality and condition; defects or shortages can be reported to the supplier immediately for replacement, credit or refund, preventing losses",
                "inspection confirms goods match the order and allows claims for defects or shortages",
              ]),
              "Inspection verifies quantity and quality and enables claims for defects or shortages",
              [
                "Link inspection to verification and claims.",
                "Give a clear explanation.",
              ],
            ),
            q1(
              "bs10a-pro-21",
              "advanced",
              "A school canteen buys fresh vegetables from a supplier who sometimes delivers poor quality. Suggest three measures to improve procurement.",
              text([
                "inspect all deliveries and reject substandard goods; compare quotes from other suppliers to find reliable ones; include quality standards in the purchase order; keep records of complaints to build evidence for changing supplier",
                "inspect goods, compare suppliers, set quality terms and keep complaint records",
              ]),
              "Inspect deliveries, compare suppliers, set quality terms and keep complaint records",
              [
                "Suggest three practical measures.",
                "Each must relate to procurement or quality.",
              ],
            ),
            q1(
              "bs10a-pro-22",
              "standard",
              "A stock card is used to record:",
              mcq(
                [
                  "Employee attendance",
                  "Quantities of goods bought, issued and remaining",
                  "Customer complaints only",
                  "Supplier bank details",
                ],
                1,
              ),
              "Quantities of goods bought, issued and remaining",
              [
                "Stock cards track stock movements.",
                "Recall the purpose of a stock card.",
              ],
            ),
            bq({
              key: "bs10a-pro-23",
              difficulty: "standard",
              prompt:
                "Explain two reasons why a business should keep proper storage conditions for its stock.",
              answer: text([
                "to protect goods from damage, pests and spoilage so they remain saleable; to keep goods safe from theft and make them easy to find and issue; to preserve quality so customers get good products",
                "prevents spoilage/damage and theft, preserving saleable quality",
              ]),
              finalAnswer:
                "Good storage prevents damage, pests, theft and spoilage, preserving goods for sale",
              steps: [
                [
                  "Give one reason for proper storage",
                  "Protection from damage/pests/spoilage or theft.",
                  "B1",
                ],
                [
                  "Give a second distinct reason",
                  "A different valid reason.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-pro-24",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              text([
                "Comparing competing supplier quotes to get the best value",
                "comparing competing supplier quotes",
                "getting the best value from competing suppliers",
              ]),
              "Comparing competing supplier quotes to get the best value",
              [
                "Tendering invites competing quotes and chooses the best.",
                "Match the practice to its purpose.",
              ],
              table(
                ["Practice", "Purpose"],
                [
                  ["Bulk buying", "Lower unit cost through discounts"],
                  ["Tendering", "?"],
                  ["Quality control", "Ensuring goods meet standards"],
                ],
              ),
            ),
          ],
        }),
        makeConcept({
          slug: "financial-institutions-and-business-finance",
          title: "Financial institutions and business finance",
          summary:
            "Describe financial institutions such as the Central Bank, commercial banks, SACCOS and MFIs, and sources of business finance.",
          lesson: {
            objectives: [
              "Identify financial institutions and their roles",
              "Describe the functions of commercial banks",
              "Explain internal and external sources of business finance",
            ],
            explanation: [
              "Financial institutions are organisations that provide financial services — holding money, lending, transferring funds and managing risk. The Central Bank of Kenya (CBK) is the country's central bank: it issues currency, controls the money supply, supervises commercial banks and manages monetary policy such as interest rates. Commercial banks such as KCB, Equity and Co-operative Bank accept deposits from the public and lend money to businesses and individuals, transfer funds, provide safe custody of valuables and offer payment services.",
              "Other institutions serve specific groups. SACCOS and cooperatives let members pool savings and access affordable loans — many teachers and civil servants use SACCOS. Microfinance institutions (MFIs) provide small loans and savings services to low-income groups and small traders. Insurance companies collect premiums and pay compensation when insured risks — fire, theft, accidents — occur.",
              "Businesses need finance to start, buy assets, buy stock and expand. Internal sources come from the business itself: the owner's capital and retained profits (profit kept back rather than paid out). External sources include loans from banks, SACCOS, MFIs or family and friends; trade credit, where suppliers allow payment later; and other sources such as grants, share issue, hire purchase and leasing.",
              "Choosing finance involves trade-offs. Loans must be repaid with interest but do not dilute ownership; using retained profit avoids interest but limits growth; trade credit is convenient but may cost more. Businesses weigh cost, repayment terms, risk and control when selecting a source of finance.",
            ],
            keyFacts: [
              {
                title: "Central Bank of Kenya",
                statement:
                  "Issues currency, controls money supply and supervises banks.",
              },
              {
                title: "Commercial bank functions",
                statement:
                  "Accepts deposits, lends money, transfers funds and provides safe custody.",
              },
              {
                title: "Internal finance",
                statement:
                  "Owner's capital and retained profits — money from within the business.",
              },
              {
                title: "External finance",
                statement:
                  "Loans, trade credit, grants, shares, hire purchase and leasing.",
              },
            ],
            workedExample: {
              problem:
                "A bakery needs KSh 500,000 to buy an oven. It has KSh 200,000 in retained profits and borrows KSh 300,000 from a SACCO. Classify each source of finance.",
              steps: [
                "Retained profits come from within the business: internal source.",
                "The SACCO loan is borrowed from outside: external source.",
              ],
              answer: "Retained profits = internal; SACCO loan = external",
            },
            commonMistakes: [
              "Confusing the Central Bank (issues currency, regulates) with commercial banks (take deposits, lend)",
              "Thinking loans are free money — they must be repaid with interest",
              "Forgetting retained profit is a real source of finance, not just cash in the till",
            ],
            realLifeLink:
              "M-Pesa and mobile lending have transformed access to finance in Kenya — small traders now borrow and repay through their phones, complementing traditional banks and SACCOS.",
            diagrams: [institutionsTable, financeFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Financial institution",
              statement:
                "An organisation providing financial services such as deposits, loans and transfers.",
            },
            {
              kind: "definition",
              title: "Internal finance",
              statement:
                "Finance from within the business — owner's capital and retained profits.",
            },
            {
              kind: "definition",
              title: "External finance",
              statement:
                "Finance from outside — loans, credit, grants, shares and leasing.",
            },
          ],
          questions: [
            q1(
              "bs10a-fin-01",
              "foundation",
              "A financial institution is best described as:",
              mcq(
                [
                  "A shop that sells goods",
                  "An organisation that provides financial services like deposits and loans",
                  "A type of insurance policy",
                  "A government ministry",
                ],
                1,
              ),
              "An organisation that provides financial services like deposits and loans",
              [
                "Financial institutions handle money services.",
                "Recall the definition.",
              ],
            ),
            q1(
              "bs10a-fin-02",
              "foundation",
              "The Central Bank of Kenya is responsible for:",
              mcq(
                [
                  "Selling goods to customers",
                  "Issuing currency, controlling money supply and supervising banks",
                  "Providing loans to small traders only",
                  "Insuring businesses against fire",
                ],
                1,
              ),
              "Issuing currency, controlling money supply and supervising banks",
              [
                "The CBK is the central monetary authority.",
                "Recall the CBK's roles.",
              ],
            ),
            q1(
              "bs10a-fin-03",
              "foundation",
              "Which of the following is a function of a commercial bank?",
              mcq(
                [
                  "Growing crops",
                  "Accepting deposits and lending money",
                  "Printing examination papers",
                  "Transporting goods",
                ],
                1,
              ),
              "Accepting deposits and lending money",
              ["Banks take deposits and make loans.", "Pick a bank function."],
            ),
            q1(
              "bs10a-fin-04",
              "foundation",
              "Owner's capital is an example of:",
              mcq(
                [
                  "External finance",
                  "Internal finance",
                  "Trade credit",
                  "A grant",
                ],
                1,
              ),
              "Internal finance",
              [
                "Owner's capital comes from within the business.",
                "Classify the source of finance.",
              ],
            ),
            q1(
              "bs10a-fin-05",
              "standard",
              "Retained profit as a source of finance means:",
              mcq(
                [
                  "Profit paid out to the owner each month",
                  "Profit kept back in the business for expansion instead of being withdrawn",
                  "Money borrowed from a bank",
                  "Goods supplied on credit",
                ],
                1,
              ),
              "Profit kept back in the business for expansion instead of being withdrawn",
              [
                "Retained profit is reinvested rather than withdrawn.",
                "Recall the meaning of retained profit.",
              ],
            ),
            q1(
              "bs10a-fin-06",
              "standard",
              "Trade credit as a source of finance means:",
              mcq(
                [
                  "A bank loan for trading",
                  "Suppliers allowing the business to pay for stock later",
                  "Selling goods on hire purchase",
                  "Credit from a SACCO only",
                ],
                1,
              ),
              "Suppliers allowing the business to pay for stock later",
              [
                "Trade credit lets businesses pay suppliers later.",
                "Recall the meaning of trade credit.",
              ],
            ),
            q1(
              "bs10a-fin-07",
              "standard",
              "A SACCO mainly serves:",
              mcq(
                [
                  "Only large multinational companies",
                  "Members who pool savings and access affordable loans",
                  "Only government departments",
                  "Foreign investors only",
                ],
                1,
              ),
              "Members who pool savings and access affordable loans",
              [
                "SACCOS are member-owned savings and credit cooperatives.",
                "Recall the role of a SACCO.",
              ],
            ),
            bq({
              key: "bs10a-fin-08",
              difficulty: "standard",
              prompt: "State three functions of a commercial bank.",
              answer: text([
                "accepting deposits, lending money, transferring funds, providing safe custody of valuables, offering payment services",
              ]),
              finalAnswer:
                "Any three: accepting deposits, lending, transferring funds, safe custody, payment services",
              steps: [
                ["State the first function", "Any valid bank function.", "B1"],
                [
                  "State two more distinct functions",
                  "Any two other valid functions.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-fin-09",
              "foundation",
              "Microfinance institutions mainly serve:",
              mcq(
                [
                  "Only the Central Bank",
                  "Low-income groups and small traders with small loans and savings services",
                  "Only foreign companies",
                  "Only government employees",
                ],
                1,
              ),
              "Low-income groups and small traders with small loans and savings services",
              [
                "MFIs target small-scale clients.",
                "Recall the MFI client group.",
              ],
            ),
            q1(
              "bs10a-fin-10",
              "advanced",
              "A business borrows KSh 1,000,000 from a bank at 15 per cent interest. The main disadvantage of this source of finance is that:",
              mcq(
                [
                  "It must be repaid with interest, increasing costs",
                  "It cannot be used for any business purpose",
                  "It gives the bank ownership of the business",
                  "It is free of all conditions",
                ],
                0,
              ),
              "It must be repaid with interest, increasing costs",
              [
                "Loans add interest cost and repayment obligations.",
                "Pick the correct disadvantage.",
              ],
            ),
            q1(
              "bs10a-fin-11",
              "standard",
              "An insurance company provides which service to a business?",
              mcq(
                [
                  "Daily cash deposits",
                  "Protection against insured risks such as fire or theft through premiums and compensation",
                  "Selling stock to shareholders",
                  "Printing currency",
                ],
                1,
              ),
              "Protection against insured risks such as fire or theft through premiums and compensation",
              [
                "Insurance covers risks for premiums.",
                "Recall the role of insurance.",
              ],
            ),
            q1(
              "bs10a-fin-12",
              "foundation",
              "Which of the following is an internal source of business finance?",
              mcq(
                [
                  "A bank loan",
                  "Retained profits",
                  "Trade credit",
                  "A SACCO loan",
                ],
                1,
              ),
              "Retained profits",
              [
                "Retained profit comes from within the business.",
                "Classify the source.",
              ],
            ),
            q1(
              "bs10a-fin-13",
              "foundation",
              "A business decides to keep part of this year's profit in the business instead of paying it all to the owner. This is called:",
              mcq(
                [
                  "Depreciation",
                  "Retaining profit",
                  "Trade credit",
                  "Tendering",
                ],
                1,
              ),
              "Retaining profit",
              [
                "Keeping profit in the business is retaining profit.",
                "Recall the term.",
              ],
            ),
            bq({
              key: "bs10a-fin-14",
              difficulty: "standard",
              prompt:
                "Distinguish between internal and external sources of business finance, giving one example of each.",
              answer: text([
                "internal sources come from within the business — owner's capital or retained profits; external sources come from outside — bank or SACCO loans, trade credit, grants or share issue",
                "internal: capital or retained profit; external: loans or credit",
              ]),
              finalAnswer:
                "Internal: owner's capital or retained profit; external: loans, trade credit or grants",
              steps: [
                [
                  "Define internal sources with an example",
                  "From within; capital or retained profit.",
                  "B1",
                ],
                [
                  "Define external sources with an example",
                  "From outside; loans or credit.",
                  "B1",
                ],
              ],
            }),
            q1(
              "bs10a-fin-15",
              "advanced",
              "A growing business needs KSh 2,000,000 to expand but the owner wants to keep full control and avoid interest costs. Evaluate retained profit versus a bank loan for this need.",
              text([
                "retained profit avoids interest and keeps control but may not provide KSh 2,000,000 quickly and uses up reserves needed for emergencies; a bank loan provides the full amount quickly but adds interest cost and repayment obligations; a combination may be best — use available profit and borrow the rest",
              ]),
              "Retained profit is cheaper but may be insufficient; a loan is faster but costs interest — a combination may suit",
              [
                "Evaluate retained profit and the bank loan for the need",
                "Profit avoids interest but may be insufficient; the loan is fast but costly.",
              ],
            ),
            q1(
              "bs10a-fin-16",
              "standard",
              "The Central Bank of Kenya does NOT:",
              mcq(
                [
                  "Issue currency",
                  "Supervise commercial banks",
                  "Sell goods to the public",
                  "Control the money supply",
                ],
                2,
              ),
              "Sell goods to the public",
              [
                "The CBK deals in money and regulation, not retail goods.",
                "Pick the non-function.",
              ],
            ),
            q1(
              "bs10a-fin-17",
              "standard",
              "Hire purchase and leasing are sources of finance because they:",
              mcq(
                [
                  "Give money free of charge",
                  "Allow a business to acquire and use assets by paying in instalments or regular fees",
                  "Are forms of trade credit only",
                  "Require no agreement at all",
                ],
                1,
              ),
              "Allow a business to acquire and use assets by paying in instalments or regular fees",
              [
                "Hire purchase and leasing spread asset costs over time.",
                "Recall what they provide.",
              ],
            ),
            q1(
              "bs10a-fin-18",
              "advanced",
              "A small trader borrows from five different mobile lenders and struggles to repay all. Discuss two risks of relying on multiple small loans.",
              text([
                "multiple loans create heavy combined interest and repayments that exceed income; missed repayments damage creditworthiness and may lead to asset seizure or blacklisting; it shows poor financial planning and can trap the business in debt",
                "high combined repayments and damaged credit record",
              ]),
              "Heavy combined repayments and damaged creditworthiness from over-borrowing",
              [
                "Identify the repayment burden and credit risk",
                "Multiple loans create heavy repayments and damage creditworthiness.",
              ],
            ),
            bq({
              key: "bs10a-fin-19",
              difficulty: "advanced",
              prompt:
                "Explain the role of the Central Bank of Kenya in the financial system.",
              answer: text([
                "the CBK issues currency, controls the money supply and interest rates through monetary policy, supervises commercial banks to keep them stable, manages foreign exchange reserves and acts as the government's banker",
                "issues currency, controls money supply, supervises banks and manages monetary policy",
              ]),
              finalAnswer:
                "The CBK issues currency, controls money supply and rates, supervises banks and manages monetary policy",
              steps: [
                [
                  "State two CBK functions",
                  "Currency issue, money supply, supervision, monetary policy.",
                  "M1",
                ],
                [
                  "State a third function or explain its importance",
                  "Another valid role with explanation.",
                  "A1",
                ],
              ],
            }),
            q1(
              "bs10a-fin-20",
              "standard",
              "Which of the following is an external source of finance?",
              mcq(
                [
                  "Owner's savings invested",
                  "A loan from a commercial bank",
                  "Undistributed profit",
                  "Personal cash from the till",
                ],
                1,
              ),
              "A loan from a commercial bank",
              [
                "Bank loans come from outside the business.",
                "Classify the source.",
              ],
            ),
            q1(
              "bs10a-fin-21",
              "standard",
              "A business sells equipment to a customer who pays in monthly instalments over two years. This arrangement is:",
              mcq(
                ["Hire purchase", "Trade credit", "A grant", "Retained profit"],
                0,
              ),
              "Hire purchase",
              [
                "Paying for an asset in instalments is hire purchase.",
                "Identify the arrangement.",
              ],
            ),
            q1(
              "bs10a-fin-22",
              "foundation",
              "Banks keep money safe for customers through the service of:",
              mcq(
                [
                  "Insuring crops",
                  "Safe custody and deposit accounts",
                  "Printing banknotes",
                  "Growing businesses",
                ],
                1,
              ),
              "Safe custody and deposit accounts",
              [
                "Banks offer safe custody and deposit services.",
                "Recall the custody function.",
              ],
            ),
            q1(
              "bs10a-fin-23",
              "advanced",
              "Study the table. Which of the following completes the cell marked ?",
              text(["Internal", "internal"]),
              "Internal",
              [
                "Retained profit is generated within the business.",
                "Classify the source.",
              ],
              table(
                ["Source of finance", "Type"],
                [
                  ["Owner's capital", "Internal"],
                  ["Bank loan", "External"],
                  ["Retained profit", "?"],
                ],
              ),
            ),
            bq({
              key: "bs10a-fin-24",
              difficulty: "standard",
              prompt:
                "Explain two advantages of using retained profits as a source of business finance.",
              answer: text([
                "it does not require repayment or interest, reducing costs and risk; it does not dilute ownership or create debt; it demonstrates the business is profitable",
                "no interest or repayment needed and ownership stays with the owner",
              ]),
              finalAnswer:
                "No interest or repayment is needed and ownership control is retained",
              steps: [
                [
                  "Give one advantage",
                  "No interest/repayment or no dilution of ownership.",
                  "B1",
                ],
                [
                  "Give a second distinct advantage",
                  "A different valid advantage.",
                  "B1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
