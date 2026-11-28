import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Business Studies — expansion.
 * Covers: business strategy, entrepreneurship detail,
 * small business management, and business ethics. */

const businessStrategy = makeConcept({
  slug: "business-strategy-depth",
  title: "Business strategy in depth",
  summary:
    "Describe strategic management — vision, mission, SWOT analysis and strategic choices.",
  lesson: {
    objectives: [
      "Explain vision, mission and objectives",
      "Conduct a SWOT analysis",
      "Describe strategic choices — growth, stability, retrenchment",
    ],
    explanation: [
      "Strategic management is long-term direction. Vision — where the business wants to be ('to be the leading supplier of...'); mission — purpose and reason for existence ('we provide quality products that meet customer needs'); objectives — specific measurable targets (increase sales 20%, enter new market, improve profit margin); values — principles guiding behaviour (integrity, customer focus, innovation).",
      "SWOT analysis: internal factors — Strengths (what business does well — brand, skills, location) and Weaknesses (what it lacks — limited capital, poor systems, weak management); external factors — Opportunities (market gaps, new technology, favourable trends) and Threats (competition, economic downturn, new regulations). Strategy matches strengths to opportunities, fixes weaknesses, counters threats. Other tools: PESTLE (Political, Economic, Social, Technological, Legal, Environmental), Porter's Five Forces (competition, new entrants, substitutes, buyers, suppliers power).",
      "Strategic choices: growth strategies — market penetration (sell more to existing customers), market development (new markets), product development (new products), diversification (new products/markets — related or unrelated); stability — maintain position in stable environment; retrenchment — reduce operations in decline (turnaround, divestiture, liquidation). Implementation requires: resource allocation, organisational structure, leadership, monitoring and evaluation. Strategy without execution fails — 'a good strategy poorly executed is worse than a mediocre strategy well executed'.",
    ],
    keyFacts: [
      {
        title: "Vision/mission",
        statement: "Where we're going / why we exist.",
      },
      {
        title: "SWOT",
        statement: "Strengths, Weaknesses, Opportunities, Threats.",
      },
      {
        title: "Growth",
        statement: "Penetration, development, diversification.",
      },
    ],
    workedExample: {
      problem:
        "A restaurant has good food (strength) but poor location (weakness). SWOT?",
      steps: [
        "Strength: quality food.",
        "Weakness: poor location — few customers.",
      ],
      answer:
        "Strength = food quality; weakness = location. Strategy: delivery/marketing to overcome location.",
    },
    commonMistakes: [
      "Confusing vision and mission — vision = future, mission = purpose",
      "SWOT without action — analysis must lead to strategy",
    ],
    realLifeLink:
      "Safaricom's strategy — dominate Kenya, expand to Ethiopia — vision drives decisions.",
  },
  principles: [
    {
      kind: "definition",
      title: "SWOT analysis",
      statement:
        "Internal strengths/weaknesses + external opportunities/threats.",
    },
    {
      kind: "principle",
      title: "Strategic choice",
      statement: "Growth, stability or retrenchment — matching environment.",
    },
  ],
  questions: [
    q1(
      "kcbus-f4-x1-01",
      "foundation",
      "Vision statement describes:",
      mcq(
        [
          "Current products",
          "Where the business wants to be in future",
          "Daily operations",
          "Employee salaries",
        ],
        1,
      ),
      "Where the business wants to be in future",
      ["Aspirational future state.", "Match term."],
    ),
    q1(
      "kcbus-f4-x1-02",
      "foundation",
      "SWOT 'O' stands for:",
      mcq(["Organisation", "Opportunities", "Objectives", "Operations"], 1),
      "Opportunities",
      ["External positive factors.", "Match letter."],
    ),
    q1(
      "kcbus-f4-x1-03",
      "standard",
      "Name two growth strategies.",
      text([
        "Market penetration",
        "Market development",
        "Product development",
        "Diversification",
        "Retrenchment",
        "Stability",
      ]),
      "Any two.",
      ["Four growth options exist.", "List strategies."],
    ),
    q1(
      "kcbus-f4-x1-04",
      "standard",
      "Market penetration means:",
      mcq(
        [
          "New products",
          "Selling more of existing products to existing customers",
          "New markets",
          "Diversification",
        ],
        1,
      ),
      "Selling more of existing products to existing customers",
      ["Grow within current market.", "Match strategy."],
    ),
    q1(
      "kcbus-f4-x1-05",
      "standard",
      "Porter's Five Forces analyse:",
      mcq(
        [
          "Employee skills",
          "Industry competition — rivals, entrants, substitutes, buyers, suppliers",
          "Financial statements",
          "Marketing mix",
        ],
        1,
      ),
      "Industry competition — rivals, entrants, substitutes, buyers, suppliers",
      ["Framework for industry attractiveness.", "Match framework."],
    ),
  ],
});

const entrepreneurshipDetail = makeConcept({
  slug: "entrepreneurship-depth",
  title: "Entrepreneurship in depth",
  summary:
    "Describe entrepreneurial characteristics, opportunity identification and business plan development.",
  lesson: {
    objectives: [
      "List entrepreneurial characteristics",
      "Explain how to identify business opportunities",
      "Describe the components of a business plan",
    ],
    explanation: [
      "Entrepreneurial characteristics: risk-taking (willing to invest uncertain returns); innovation (new products, processes, markets); initiative (sees and acts on opportunities); persistence (keeps trying despite setbacks); vision (sees future possibilities); leadership (inspires and directs); adaptability (changes with circumstances); networking (builds relationships); financial literacy (manages money). Not everyone is an entrepreneur — characteristics can be learned.",
      "Identifying opportunities: observe market gaps (unmet needs — e.g. no good food delivery in area); analyse trends (technology, demographics, lifestyle changes); talk to customers (what do they need/want?); study competitors (what can be done better/cheaper/differently?); use SWOT on own skills/resources; consider problems as opportunities (inconvenience = business idea); validate — test before investing (small pilot, surveys, prototypes). Examples: mobile money (M-Pesa — solved transfer problem), boda-boda delivery services, agritech platforms.",
      "Business plan components: executive summary (overview); company description (what, where, why); market analysis (target market, competition, trends); organisation (ownership, management, structure); products/services (what you sell); marketing strategy (4Ps — product, price, place, promotion); operations (how you produce/deliver); financial projections (startup costs, revenue, expenses, profit — 3-5 years); funding request (if seeking investment); appendix. Business plan forces thinking — 'if you can't plan it, you can't manage it'; used for loans, investors, partners; not fixed — update regularly.",
    ],
    keyFacts: [
      {
        title: "Characteristics",
        statement: "Risk-taking, innovation, persistence, vision.",
      },
      {
        title: "Opportunity",
        statement: "Market gaps, trends, customer needs.",
      },
      {
        title: "Business plan",
        statement: "Summary, market, marketing, finance.",
      },
    ],
    workedExample: {
      problem: "How does an entrepreneur identify opportunities?",
      steps: [
        "Observe unmet needs and market gaps.",
        "Analyse trends and customer problems.",
      ],
      answer:
        "Opportunities come from observing needs, trends and problems — then validating ideas.",
    },
    commonMistakes: [
      "Thinking entrepreneurship = only new companies — intrapreneurship exists",
      "Business plan is not fixed — must adapt",
    ],
    realLifeLink:
      "M-Pesa started as Safaricom's innovation — entrepreneur Vinod Khosla backed it.",
  },
  principles: [
    {
      kind: "definition",
      title: "Entrepreneurship",
      statement: "Identifying opportunities and creating value.",
    },
    {
      kind: "principle",
      title: "Business plan",
      statement: "Documented strategy for starting/growing business.",
    },
  ],
  questions: [
    q1(
      "kcbus-f4-x1-06",
      "foundation",
      "Which is NOT an entrepreneurial characteristic?",
      mcq(["Risk-taking", "Innovation", "Persistence", "Avoiding all risk"], 3),
      "Avoiding all risk",
      ["Entrepreneurs embrace calculated risk.", "Match trait."],
    ),
    q1(
      "kcbus-f4-x1-07",
      "foundation",
      "A business plan includes:",
      mcq(
        [
          "Only profits",
          "Market analysis, marketing, operations, financial projections",
          "Only product description",
          "Only employee list",
        ],
        1,
      ),
      "Market analysis, marketing, operations, financial projections",
      ["Comprehensive document for planning/funding.", "Match contents."],
    ),
    q1(
      "kcbus-f4-x1-08",
      "standard",
      "Name two ways to identify business opportunities.",
      text([
        "Observe unmet needs/market gaps",
        "Analyse trends",
        "Talk to customers",
        "Study competitors",
        "Consider problems as opportunities",
        "Use SWOT analysis",
      ]),
      "Any two.",
      [
        "Opportunities found through research and observation.",
        "List methods.",
      ],
    ),
    q1(
      "kcbus-f4-x1-09",
      "standard",
      "The '4Ps' in marketing strategy are:",
      mcq(
        [
          "People, Profit, Plan, Place",
          "Product, Price, Place, Promotion",
          "Product, People, Process, Place",
          "Price, Plan, Place, Promotion",
        ],
        1,
      ),
      "Product, Price, Place, Promotion",
      ["Marketing mix elements.", "Match 4Ps."],
    ),
    q1(
      "kcbus-f4-x1-10",
      "standard",
      "M-Pesa is an example of:",
      mcq(
        [
          "Failed business",
          "Successful entrepreneurship — mobile money innovation",
          "Government project",
          "Foreign investment only",
        ],
        1,
      ),
      "Successful entrepreneurship — mobile money innovation",
      ["Solved money transfer problem.", "Match example."],
    ),
  ],
});

const smallBusiness = makeConcept({
  slug: "small-business-management",
  title: "Small business management",
  summary:
    "Describe challenges and management of small businesses — resources, people and growth.",
  lesson: {
    objectives: [
      "Identify small business challenges",
      "Describe effective small business management",
      "Explain how small businesses grow",
    ],
    explanation: [
      "Small businesses face unique challenges: limited capital — hard to get loans (no collateral, no credit history); cash flow problems — irregular income, late payments from customers; marketing difficulties — small budget, limited reach; competition from large firms — economies of scale; regulatory burden — licences, taxes, compliance; owner dependency — 'the business is the owner'; record keeping — informal, mixed personal/business money; staff management — few employees, multitasking.",
      "Effective management practices: separate business and personal finances; keep proper records — sales, expenses, stock; know your numbers — profit, cash flow, margins; focus on customers — repeat business, referrals, quality; manage cash flow — invoice promptly, control credit, stock only what's needed; use technology — mobile money, simple accounting apps, social media marketing; build networks — suppliers, customers, other businesses; plan for growth — systems, delegation, professional help (accountant, lawyer).",
      "Growth paths: organic growth — reinvest profits, expand gradually; hiring — first employees need training, supervision; new products/services — related diversification; new locations — branches, online; franchising — replicate successful model; partnerships — share resources; acquisition — buy smaller businesses; going public — sell shares (for larger small businesses). Challenges in growth: maintaining quality, managing larger teams, systems and processes, funding expansion, staying customer-focused. 'Growing pains' — many small businesses fail at growth stage — planning and management crucial.",
    ],
    keyFacts: [
      {
        title: "Challenges",
        statement: "Capital, cash flow, competition, regulation.",
      },
      {
        title: "Management",
        statement: "Records, customers, cash flow, technology.",
      },
      { title: "Growth", statement: "Reinvest, hire, diversify, expand." },
    ],
    workedExample: {
      problem: "Why do small businesses struggle with cash flow?",
      steps: [
        "Irregular income — sales vary monthly.",
        "Late customer payments — credit extended.",
      ],
      answer:
        "Variable income and credit sales create cash flow gaps — need reserves and prompt collection.",
    },
    commonMistakes: [
      "Mixing personal and business money — leads to chaos",
      "Growth without systems — quality drops",
    ],
    realLifeLink:
      "Most Kenyan businesses are small (dukas, bodabodas) — they drive employment.",
  },
  principles: [
    {
      kind: "principle",
      title: "Separation",
      statement: "Business and personal finances must be separate.",
    },
    {
      kind: "principle",
      title: "Cash flow",
      statement: "Liquidity matters more than profit on paper.",
    },
  ],
  questions: [
    q1(
      "kcbus-f4-x1-11",
      "foundation",
      "A key small business challenge is:",
      mcq(
        [
          "Too many customers",
          "Limited capital and cash flow problems",
          "Too much competition",
          "Too few regulations",
        ],
        1,
      ),
      "Limited capital and cash flow problems",
      [
        "Small businesses lack resources and have irregular income.",
        "Match challenge.",
      ],
    ),
    q1(
      "kcbus-f4-x1-12",
      "foundation",
      "Effective small business management includes:",
      mcq(
        [
          "Mixing personal money",
          "Separating finances, keeping records, focusing on customers",
          "No records needed",
          "Ignoring competitors",
        ],
        1,
      ),
      "Separating finances, keeping records, focusing on customers",
      ["Discipline in finance and records.", "Match practice."],
    ),
    q1(
      "kcbus-f4-x1-13",
      "standard",
      "Name two ways small businesses can grow.",
      text([
        "Reinvest profits",
        "Hire employees",
        "Expand to new locations",
        "Add products/services",
        "Franchising",
        "Partnerships",
        "Acquisitions",
      ]),
      "Any two.",
      ["Multiple growth paths exist.", "List paths."],
    ),
    q1(
      "kcbus-f4-x1-14",
      "standard",
      "Cash flow differs from profit because:",
      mcq(
        [
          "They are the same",
          "Cash flow tracks actual money in/out — profit can exist without cash",
          "Cash flow is always higher",
          "Profit is always higher",
        ],
        1,
      ),
      "Cash flow tracks actual money in/out — profit can exist without cash",
      ["Timing of payments matters.", "Match concept."],
    ),
    q1(
      "kcbus-f4-x1-15",
      "standard",
      "'Growing pains' refers to:",
      mcq(
        [
          "Physical illness",
          "Challenges businesses face during expansion",
          "Customer complaints",
          "Financial losses",
        ],
        1,
      ),
      "Challenges businesses face during expansion",
      ["Growth strains systems, staff, quality.", "Match term."],
    ),
  ],
});

const businessEthics = makeConcept({
  slug: "business-ethics-depth",
  title: "Business ethics in depth",
  summary:
    "Study business ethics — ethical dilemmas, corporate social responsibility and ethical decision-making.",
  lesson: {
    objectives: [
      "Explain business ethics and ethical dilemmas",
      "Describe corporate social responsibility",
      "Apply ethical decision-making frameworks",
    ],
    explanation: [
      "Business ethics = moral principles guiding business behaviour. Ethical dilemmas: conflicts between profit and ethics — e.g. selling unsafe products (higher profit vs customer harm), price gouging during shortages, bribery to get contracts, environmental damage vs cost savings, layoffs vs community impact, child labour in supply chains. Ethical issues vary by culture — what's acceptable differs (gifts vs bribery boundaries).",
      "Corporate Social Responsibility (CSR): business responsibility beyond profit — to environment (reduce pollution, sustainable sourcing), society (community projects, education, health), employees (fair wages, safe conditions, diversity), customers (honest advertising, quality products), shareholders (transparent reporting). Benefits: reputation, customer loyalty, employee motivation, risk reduction, long-term sustainability. Examples: Safaricom's M-Pesa empowerment, Brookside dairy farmer support, Equity Bank's financial inclusion, EABL's responsible drinking campaigns.",
      "Ethical decision-making: identify the issue — what is the dilemma?; gather facts; consider stakeholders — who is affected? (customers, employees, shareholders, community, environment); identify options; evaluate using principles — honesty, fairness, respect, responsibility, sustainability; decide and act; review consequences. Frameworks: utilitarian (greatest good for most), deontological (duty/rules), virtue ethics (character), rights-based (respect rights). Unethical behaviour consequences: legal penalties, fines, reputation damage, loss of customers/investors, employee demoralisation, long-term decline.",
    ],
    keyFacts: [
      {
        title: "Ethics",
        statement: "Moral principles guiding business behaviour.",
      },
      {
        title: "CSR",
        statement: "Responsibility beyond profit — society, environment.",
      },
      { title: "Dilemma", statement: "Conflict between profit and ethics." },
    ],
    workedExample: {
      problem:
        "A supplier offers bribes for a contract. What should a business do?",
      steps: [
        "Identify: bribery dilemma.",
        "Reject — violates honesty/fairness principles.",
      ],
      answer:
        "Refuse bribery — unethical, risks legal penalties and reputation damage.",
    },
    commonMistakes: [
      "Thinking CSR is charity — it's strategic responsibility",
      "Unethical shortcuts eventually cost more than they save",
    ],
    realLifeLink:
      "Kenya's companies increasingly report sustainability — ESG (Environment, Social, Governance).",
  },
  principles: [
    {
      kind: "definition",
      title: "CSR",
      statement: "Corporate responsibility to society and environment.",
    },
    {
      kind: "principle",
      title: "Ethical decision-making",
      statement: "Systematic evaluation using moral principles.",
    },
  ],
  questions: [
    q1(
      "kcbus-f4-x1-16",
      "foundation",
      "An ethical dilemma occurs when:",
      mcq(
        [
          "No options exist",
          "Profit and ethics conflict",
          "Only one choice",
          "Everything is clear",
        ],
        1,
      ),
      "Profit and ethics conflict",
      ["Difficult choices between right and profitable.", "Match situation."],
    ),
    q1(
      "kcbus-f4-x1-17",
      "foundation",
      "CSR stands for:",
      mcq(
        [
          "Customer Service Rating",
          "Corporate Social Responsibility",
          "Cost Saving Ratio",
          "Customer Satisfaction Review",
        ],
        1,
      ),
      "Corporate Social Responsibility",
      ["Business responsibility beyond profit.", "Match acronym."],
    ),
    q1(
      "kcbus-f4-x1-18",
      "standard",
      "Name two CSR areas.",
      text([
        "Environment — pollution reduction",
        "Society — community projects",
        "Employees — fair wages",
        "Customers — honest advertising",
        "Shareholders — transparent reporting",
      ]),
      "Any two.",
      ["CSR covers multiple stakeholders.", "List areas."],
    ),
    q1(
      "kcbus-f4-x1-19",
      "standard",
      "Utilitarian ethics judges actions by:",
      mcq(
        [
          "Following rules",
          "Greatest good for the greatest number",
          "Personal character",
          "Legal compliance only",
        ],
        1,
      ),
      "Greatest good for the greatest number",
      ["Consequences matter most.", "Match framework."],
    ),
    q1(
      "kcbus-f4-x1-20",
      "standard",
      "Selling unsafe products for higher profit is:",
      mcq(
        [
          "Good business",
          "Unethical — violates customer rights",
          "Legal always",
          "Smart strategy",
        ],
        1,
      ),
      "Unethical — violates customer rights",
      ["Profit over ethics = wrong.", "Match judgement."],
    ),
  ],
});

export const kcseBusF4Extra: StrandSeed[] = [
  {
    slug: "extra-business-f4",
    title: "Extra Business Studies F4",
    subStrands: [
      {
        slug: "strategy",
        title: "Business strategy",
        description: "Vision, mission, SWOT, strategic choices.",
        concepts: [businessStrategy],
      },
      {
        slug: "entrepreneurship",
        title: "Entrepreneurship",
        description: "Characteristics, opportunities, business plans.",
        concepts: [entrepreneurshipDetail],
      },
      {
        slug: "small-business",
        title: "Small business",
        description: "Challenges, management, growth.",
        concepts: [smallBusiness],
      },
      {
        slug: "ethics",
        title: "Business ethics",
        description: "Dilemmas, CSR, decision-making.",
        concepts: [businessEthics],
      },
    ],
  },
];
