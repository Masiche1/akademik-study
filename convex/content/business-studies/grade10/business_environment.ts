import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Business Studies, Strand 2: Business and Its Environment.
 * Sub-strands: Business Activities; Types of Business Ownership. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const needsWantsTable = table(
  ["Concept", "Meaning", "Example"],
  [
    [
      "Need",
      "Something essential for survival or wellbeing",
      "Food, water, shelter, clothing",
    ],
    [
      "Want",
      "Something desirable but not essential",
      "A smartphone, expensive clothes, a car",
    ],
    [
      "Scarcity",
      "Limited resources cannot satisfy all wants",
      "A family cannot afford every want at once",
    ],
    [
      "Choice",
      "Deciding between alternatives because of scarcity",
      "Buying sugar OR soap with KSh 200",
    ],
    [
      "Opportunity cost",
      "The next best alternative given up when choosing",
      "Choosing sugar means giving up the soap",
    ],
  ],
  "Basic economic concepts",
);

const ownershipTable = table(
  ["Type of ownership", "Owned by", "Examples"],
  [
    [
      "Sole proprietorship",
      "One person",
      "A mama mboga's vegetable stall, a tailor's shop",
    ],
    [
      "Partnership",
      "Two or more people sharing profits and losses",
      "A law firm, a clinic run by two doctors",
    ],
    [
      "Private limited company",
      "Shareholders; managed by directors",
      "Safaricom, KCB Group, large manufacturers",
    ],
    [
      "Cooperative society",
      "Members who pool resources and share benefits",
      "Saccos, dairy and marketing co-ops",
    ],
    ["Public corporation", "The government", "KPLC, Kenya Ports Authority"],
  ],
  "Types of business ownership in Kenya",
);

const sectorsTable = table(
  ["Sector", "What it does", "Examples"],
  [
    [
      "Primary",
      "Extracts or grows raw materials from nature",
      "Farming, fishing, mining, forestry",
    ],
    [
      "Secondary",
      "Processes raw materials into goods",
      "Manufacturing, construction, baking",
    ],
    ["Tertiary", "Provides services", "Transport, banking, teaching, retail"],
    [
      "Quaternary",
      "Knowledge-based services",
      "Research, ICT services, consultancy",
    ],
  ],
  "Classification of business activities",
);

const choiceFlow = flow(
  "Making an economic choice",
  [
    ["Want two things", "You want sugar and soap but have KSh 200."],
    ["Resources are scarce", "You cannot buy both, so you must choose."],
    [
      "Make the choice",
      "You decide to buy soap because cleaning is more urgent.",
    ],
    [
      "Pay the opportunity cost",
      "You give up the sugar — that is the cost of your choice.",
    ],
  ],
  {
    caption:
      "Every choice has an opportunity cost: the next best thing you give up.",
  },
);

const ownershipFlow = flow(
  "Choosing a form of business ownership",
  [
    [
      "How much capital needed?",
      "Large capital needs favour companies or co-ops.",
    ],
    [
      "How many owners?",
      "One owner: sole proprietorship; several: partnership or company.",
    ],
    [
      "How much control wanted?",
      "Sole trader controls everything; companies have shareholders and directors.",
    ],
    [
      "Liability",
      "Companies limit owners' liability; sole traders are fully responsible.",
    ],
  ],
  {
    caption:
      "The right form depends on capital, number of owners, control and liability.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Business and Its Environment                                 */
/* ------------------------------------------------------------------ */

export const businessEnvironment: StrandSeed = {
  slug: "business-and-its-environment",
  title: "Business and Its Environment",
  subStrands: [
    {
      slug: "business-activities",
      title: "Business Activities",
      description:
        "Understand needs, wants, scarcity, choice and opportunity cost, and classify business activities into sectors.",
      concepts: [
        makeConcept({
          slug: "needs-wants-scarcity-choice-and-opportunity-cost",
          title: "Needs, wants, scarcity, choice and opportunity cost",
          summary:
            "Distinguish needs from wants, explain scarcity and choice, and define opportunity cost with examples.",
          lesson: {
            objectives: [
              "Distinguish needs from wants",
              "Explain scarcity, choice and opportunity cost",
              "Classify business activities into sectors",
            ],
            explanation: [
              "Economics studies how people use limited resources to satisfy unlimited wants. The starting point is distinguishing needs from wants. Needs are essential for survival and wellbeing — food, water, shelter, clothing. Wants are desirable but not essential — a smartphone, a car, expensive clothes. Everyone has wants; not everyone can satisfy them all.",
              "Scarcity means resources — money, time, land, labour — are limited while wants are unlimited. Because of scarcity, people must choose. Choice is the decision between alternatives. Every choice has an opportunity cost: the next best alternative you give up. If you spend KSh 500 on sugar, the opportunity cost is what else that KSh 500 could have bought — maybe soap or school materials.",
              "Business activities can be classified into sectors. The primary sector extracts or grows raw materials from nature — farming, fishing, mining. The secondary sector processes raw materials into goods — manufacturing, baking, construction. The tertiary sector provides services — transport, banking, teaching, retail. Some classifications add a quaternary sector for knowledge-based services like research and ICT consultancy.",
              "These concepts explain why prices exist and why businesses must economise. A farmer chooses which crop to plant; a trader chooses which goods to stock; a family chooses how to spend limited income. Opportunity cost thinking helps every decision-maker — including businesses — use resources wisely.",
            ],
            keyFacts: [
              {
                title: "Need",
                statement:
                  "Essential for survival or wellbeing — food, water, shelter.",
              },
              {
                title: "Want",
                statement: "Desirable but not essential — a smartphone, a car.",
              },
              {
                title: "Scarcity",
                statement: "Limited resources cannot satisfy all wants.",
              },
              {
                title: "Opportunity cost",
                statement: "The next best alternative given up when choosing.",
              },
            ],
            workedExample: {
              problem:
                "A student has KSh 300 and wants both a storybook (KSh 250) and a pen (KSh 100). She buys the book. What is the opportunity cost of her choice?",
              steps: [
                "She cannot buy both because resources (KSh 300) are scarce.",
                "She chose the book.",
                "The next best alternative given up is the pen.",
              ],
              answer: "The pen — the next best alternative she gave up",
            },
            commonMistakes: [
              "Confusing needs and wants — a smartphone is a want, not a need",
              "Thinking opportunity cost is money spent — it is the alternative foregone",
              "Believing scarcity means poverty — scarcity exists even in wealthy societies because wants are unlimited",
            ],
            realLifeLink:
              "A Kenyan farmer choosing maize over beans for the season faces exactly this: limited land means choosing one crop, and the opportunity cost is the beans she cannot plant.",
            diagrams: [needsWantsTable, sectorsTable, choiceFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Need",
              statement: "Essential for survival or wellbeing.",
            },
            {
              kind: "definition",
              title: "Want",
              statement: "Desirable but not essential.",
            },
            {
              kind: "definition",
              title: "Opportunity cost",
              statement:
                "The next best alternative given up when making a choice.",
            },
            {
              kind: "property",
              title: "Sectors",
              statement:
                "Primary extracts raw materials, secondary processes them, tertiary provides services.",
            },
          ],
          questions: [
            vq({
              key: "bs10-act-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Concept", "Example"],
                [
                  ["Need", "Food and shelter"],
                  ["Want", "A smartphone"],
                  ["Opportunity cost", "?"],
                ],
              ),
              answer: mcq(
                [
                  "The money spent on a purchase",
                  "The next best alternative given up when choosing",
                  "The total price of goods",
                  "A type of tax",
                ],
                1,
              ),
              finalAnswer: "The next best alternative given up when choosing",
              steps: [
                s(
                  "Opportunity cost is the alternative foregone",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-act-2",
              difficulty: "foundation",
              prompt: "Which of the following is a need rather than a want?",
              answer: mcq(
                ["A car", "Clean water", "A smartphone", "Expensive clothes"],
                1,
              ),
              finalAnswer: "Clean water",
              steps: [
                s(
                  "Clean water is essential for survival",
                  "Distinguish need from want.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-act-3",
              difficulty: "standard",
              prompt:
                "A trader has KSh 10,000 and can either stock sugar or stock cooking oil, not both. Explain the concept of opportunity cost in this situation.",
              answer: text(
                "by choosing to stock sugar, the trader gives up the chance to stock cooking oil — that foregone alternative is the opportunity cost of the choice",
                "the opportunity cost is the cooking oil she cannot stock",
              ),
              finalAnswer:
                "The opportunity cost is the cooking oil she gives up the chance to stock",
              steps: [
                s("Identify the chosen alternative", "Sugar is chosen.", "M1"),
                s(
                  "Name the foregone alternative as opportunity cost",
                  "Cooking oil.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs10-act-4",
              difficulty: "standard",
              prompt:
                "Classify each activity into the correct sector: (a) growing tea, (b) baking bread, (c) teaching in a school.",
              answer: text(
                "(a) primary, (b) secondary, (c) tertiary",
                "primary, secondary, tertiary",
              ),
              finalAnswer: "(a) primary, (b) secondary, (c) tertiary",
              steps: [
                s(
                  "Tea growing extracts from nature: primary",
                  "Classify growing.",
                  "B1",
                ),
                s(
                  "Baking processes raw materials: secondary",
                  "Classify processing.",
                  "B1",
                ),
                s(
                  "Teaching provides a service: tertiary",
                  "Classify service.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-act-5",
              difficulty: "advanced",
              prompt:
                "Explain why scarcity forces every business to make choices, using an example from a Kenyan small business.",
              answer: text(
                "resources like money, time and space are limited while wants are unlimited, so businesses must choose; e.g. a shopkeeper with limited capital chooses between stocking sugar or oil, and the opportunity cost is the product not stocked",
                "limited resources force choices; e.g. choosing one product line means giving up another",
              ),
              finalAnswer:
                "Scarcity of resources forces choices; e.g. a shopkeeper chooses one product line, giving up the other as opportunity cost",
              steps: [
                s(
                  "Explain scarcity of business resources",
                  "Money, time, space are limited.",
                  "M1",
                ),
                s(
                  "Give a correct Kenyan example",
                  "Product choice example.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "types-of-business-ownership",
      title: "Types of Business Ownership",
      description:
        "Compare sole proprietorships, partnerships, companies and cooperatives and their advantages and disadvantages.",
      concepts: [
        makeConcept({
          slug: "forms-of-business-ownership",
          title: "Forms of business ownership",
          summary:
            "Describe sole proprietorships, partnerships, private limited companies and cooperatives, and compare their advantages and disadvantages.",
          lesson: {
            objectives: [
              "Define sole proprietorship, partnership, company and cooperative",
              "Give examples of each form in Kenya",
              "Compare advantages and disadvantages to choose a suitable form",
            ],
            explanation: [
              "Businesses differ in who owns them. A sole proprietorship is owned and run by one person — most small businesses in Kenya, like a mama mboga's stall or a tailor, are sole proprietorships. The owner keeps all profit but is personally responsible for all debts.",
              "A partnership is owned by two or more people who share profits, losses and responsibilities. Partnerships suit professions like law or medicine where partners bring different skills. They are easy to form but partners can disagree, and each is usually responsible for the others' actions in the business.",
              "A private limited company is owned by shareholders who buy shares, while directors manage it. Companies can raise large capital by selling shares and owners' liability is limited to their shares — their personal property is protected. Safaricom and KCB are examples. The cost is more legal formalities and company tax.",
              "A cooperative society is owned by members who pool resources and share benefits equally — saccos, dairy co-ops and marketing co-ops are common in Kenya. Members have democratic control (one member, one vote) and limited liability. The challenge is managing many members and possible conflicts.",
              "Choosing a form depends on capital needs, number of owners, desired control and liability. A small start-up usually begins as a sole proprietorship; growth may lead to partnership or incorporation. There is no single 'best' form — the right one fits the business's size, owners and goals.",
            ],
            keyFacts: [
              {
                title: "Sole proprietorship",
                statement:
                  "Owned and run by one person who keeps all profit and bears all liability.",
              },
              {
                title: "Partnership",
                statement:
                  "Two or more owners sharing profits, losses and responsibilities.",
              },
              {
                title: "Company",
                statement:
                  "Owned by shareholders, managed by directors; limited liability.",
              },
              {
                title: "Cooperative",
                statement:
                  "Member-owned; members pool resources and share benefits democratically.",
              },
            ],
            workedExample: {
              problem:
                "Three farmers want to jointly buy a tractor but worry about personal losses if the venture fails. Which form of ownership suits them best? Explain.",
              steps: [
                "Multiple owners who want shared investment: partnership or cooperative.",
                "They want to limit personal losses: cooperative or company gives limited liability.",
                "A cooperative fits farmers pooling resources for shared benefit.",
              ],
              answer:
                "A cooperative society — members pool resources, share benefits and have limited liability",
            },
            commonMistakes: [
              "Thinking sole proprietors' personal property is protected — they are fully liable for business debts",
              "Confusing partnership liability with company limited liability",
              "Believing bigger is always better — small businesses often suit sole proprietorship best",
            ],
            realLifeLink:
              "Kenya's SACCOs serve millions of members, pooling savings for loans — a cooperative that began with groups of teachers and civil servants in the 1960s.",
            diagrams: [ownershipTable, ownershipFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Sole proprietorship",
              statement: "A business owned and run by one person.",
            },
            {
              kind: "definition",
              title: "Partnership",
              statement:
                "A business owned by two or more people sharing profits and losses.",
            },
            {
              kind: "definition",
              title: "Company",
              statement:
                "A business owned by shareholders and managed by directors, with limited liability.",
            },
            {
              kind: "definition",
              title: "Cooperative",
              statement:
                "A member-owned business where members pool resources and share benefits.",
            },
          ],
          questions: [
            vq({
              key: "bs10-own-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Form of ownership", "Owned by"],
                [
                  ["Sole proprietorship", "One person"],
                  ["Partnership", "Two or more people"],
                  ["Private limited company", "?"],
                ],
              ),
              answer: mcq(
                [
                  "The government",
                  "Shareholders, managed by directors",
                  "A single family only",
                  "Employees",
                ],
                1,
              ),
              finalAnswer: "Shareholders, managed by directors",
              steps: [
                s(
                  "Companies are owned by shareholders and managed by directors",
                  "Recall the structure.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-own-2",
              difficulty: "foundation",
              prompt:
                "A mama mboga selling vegetables alone is an example of a:",
              answer: mcq(
                [
                  "Partnership",
                  "Sole proprietorship",
                  "Cooperative",
                  "Public corporation",
                ],
                1,
              ),
              finalAnswer: "Sole proprietorship",
              steps: [
                s(
                  "One owner means sole proprietorship",
                  "Match the example.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bs10-own-3",
              difficulty: "standard",
              prompt:
                "Give one advantage and one disadvantage of a sole proprietorship.",
              answer: text(
                "advantage: owner keeps all profit and makes all decisions; disadvantage: owner is personally responsible for all debts",
                "all profit and control vs full personal liability",
              ),
              finalAnswer:
                "Advantage: owner keeps all profit and control; disadvantage: full personal liability for debts",
              steps: [
                s("Give a correct advantage", "Profit/control.", "B1"),
                s("Give a correct disadvantage", "Full liability.", "B1"),
              ],
            }),
            vq({
              key: "bs10-own-4",
              difficulty: "standard",
              prompt:
                "Explain why a company offers 'limited liability' to its owners.",
              answer: text(
                "shareholders' liability is limited to the value of their shares; personal property cannot be taken to pay company debts",
                "owners risk only their shares, not personal property",
              ),
              finalAnswer:
                "Shareholders risk only their shares; personal property is protected from company debts",
              steps: [
                s(
                  "Define limited liability correctly",
                  "Liability capped at shares.",
                  "M1",
                ),
                s(
                  "Contrast with sole trader liability",
                  "Personal property protected.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bs10-own-5",
              difficulty: "advanced",
              prompt:
                "Four friends want to start a poultry business. They have different skills but little capital, and want shared profits and limited personal risk. Recommend a form of ownership and justify your choice.",
              answer: text(
                "a partnership or cooperative: partners pool skills and capital, share profits and responsibilities, and can limit liability; a cooperative also fits if they want member democracy",
                "partnership or cooperative for shared skills, capital and limited risk",
              ),
              finalAnswer:
                "A partnership or cooperative — combines shared skills and capital with shared profits and limited liability",
              steps: [
                s(
                  "Match multiple owners to partnership/cooperative",
                  "Choose the right form.",
                  "M1",
                ),
                s(
                  "Justify against the stated needs",
                  "Shared skills, capital, liability.",
                  "A1",
                ),
              ],
              notes: ["Accept partnership or cooperative if justified."],
            }),
          ],
        }),
      ],
    },
  ],
};
