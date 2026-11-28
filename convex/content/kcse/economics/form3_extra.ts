import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Economics — expansion B.
 * Covers: market structures detail, monetary policy, fiscal policy
 * and income distribution. */

const marketStructures = makeConcept({
  slug: "market-structures-detail",
  title: "Market structures in detail",
  summary:
    "Describe perfect competition, monopoly, oligopoly and monopolistic competition — features and examples.",
  lesson: {
    objectives: [
      "Compare the four market structures",
      "Describe features of monopoly and oligopoly",
      "Explain pricing and efficiency implications",
    ],
    explanation: [
      "Perfect competition — many small firms, identical products, free entry/exit, perfect information; firms are price takers; allocative and productive efficiency achieved (P=MC, minimum ATC). Rare in reality — agricultural markets approximate it. Monopolistic competition — many firms, differentiated products (branding), some price control; examples: restaurants, hair salons, clothing brands. Oligopoly — few large firms dominate (3-5), interdependent pricing, high entry barriers; examples: telecommunications (Safaricom/Airtel/Telkom), cement, petroleum, airlines. Monopoly — single seller, no close substitutes, high barriers (patents, licences, economies of scale, natural monopoly); examples: KPLC (electricity), Kenya Airports, port services, patents.",
      "Pricing and efficiency: perfect competition and monopolistic competition have many sellers — more competitive. Oligopoly and monopoly have market power — can set prices above marginal cost, restricting output and creating deadweight loss (allocative inefficiency). Natural monopoly — infrastructure where one firm is more efficient (railways, water, electricity grids) — government regulates or owns. Monopsony — single buyer (labour market where one employer dominates). Kenya examples: Safaricom ~40% market share (oligopoly), KPLC monopoly (regulated), sugar industry oligopoly.",
      "Government response: competition law (Competition Act 2010 — Competition Authority of Kenya prevents anti-competitive practices — cartels, abuse of dominance, merger control); price regulation (ENER — Energy and Petroleum Regulatory Authority for utilities); natural monopoly regulation (rate-of-return or price-cap regulation). Consumers benefit from competition — lower prices, choice, innovation; harmed by monopoly — higher prices, less choice, inefficiency. Market structure analysis helps understand why prices differ and where regulation is needed.",
    ],
    keyFacts: [
      {
        title: "Perfect competition",
        statement: "Many firms, identical products, price takers.",
      },
      {
        title: "Oligopoly",
        statement: "Few dominant firms — interdependent pricing.",
      },
      {
        title: "Monopoly",
        statement: "Single seller — high barriers, market power.",
      },
    ],
    workedExample: {
      problem: "Why is KPLC a natural monopoly?",
      steps: [
        "Electricity grid — one network most efficient.",
        "Duplicate infrastructure wasteful.",
      ],
      answer:
        "KPLC is natural monopoly — single grid more efficient than competing networks; government regulates prices.",
    },
    commonMistakes: [
      "Confusing monopoly and oligopoly — one vs few sellers",
      "Thinking all monopolies are bad — natural monopolies need regulation",
    ],
    realLifeLink:
      "Kenya's Competition Authority broke up sugar cartels — market structure matters.",
  },
  principles: [
    {
      kind: "definition",
      title: "Oligopoly",
      statement: "Market dominated by few large firms.",
    },
    {
      kind: "definition",
      title: "Natural monopoly",
      statement: "Single firm most efficient — e.g. utility grids.",
    },
  ],
  questions: [
    q1(
      "kceco-f3-x1-01",
      "foundation",
      "An oligopoly has:",
      mcq(["Many firms", "Few dominant firms", "One firm", "No firms"], 1),
      "Few dominant firms",
      ["Oligopoly = 3-5 dominant sellers.", "Match structure."],
    ),
    q1(
      "kceco-f3-x1-02",
      "foundation",
      "Safaricom, Airtel and Telkom in Kenya form an:",
      mcq(["Monopoly", "Oligopoly", "Perfect competition", "Monopsony"], 1),
      "Oligopoly",
      ["Few telecom firms dominate.", "Match market."],
    ),
    q1(
      "kceco-f3-x1-03",
      "standard",
      "State two features of perfect competition.",
      text([
        "Many small firms",
        "Identical products",
        "Free entry/exit",
        "Perfect information",
        "Price takers",
      ]),
      "Any two.",
      ["Perfect competition = idealised market.", "List features."],
    ),
    q1(
      "kceco-f3-x1-04",
      "standard",
      "A natural monopoly exists when:",
      mcq(
        [
          "Government bans competition",
          "One firm is most efficient due to infrastructure",
          "Products are identical",
          "Many firms compete",
        ],
        1,
      ),
      "One firm is most efficient due to infrastructure",
      ["Utilities — grids, pipelines — natural monopoly.", "Match concept."],
    ),
    q1(
      "kceco-f3-x1-05",
      "standard",
      "The Competition Authority of Kenya enforces:",
      mcq(
        [
          "Price controls",
          "Competition Act 2010 — anti-competitive practices",
          "Tax law",
          "Labour law",
        ],
        1,
      ),
      "Competition Act 2010 — anti-competitive practices",
      ["CAK prevents cartels and abuse of dominance.", "Match body."],
    ),
  ],
});

const monetaryPolicy = makeConcept({
  slug: "monetary-policy-depth",
  title: "Monetary policy",
  summary:
    "Describe monetary policy — Central Bank tools, interest rates, money supply and inflation control.",
  lesson: {
    objectives: [
      "Explain the role of the Central Bank",
      "Describe monetary policy tools",
      "Explain how policy affects inflation and growth",
    ],
    explanation: [
      "The Central Bank of Kenya (CBK) conducts monetary policy — managing money supply and interest rates to achieve price stability (inflation target ~5±2.5%) and support economic growth. CBK is independent — insulates policy from political pressure. Primary tool: Central Bank Rate (CBR — benchmark interest rate) — raising CBR reduces borrowing and money supply (contractionary — fights inflation); lowering CBR stimulates borrowing and spending (expansionary — boosts growth/recovery).",
      "Other tools: Open Market Operations (OMO — buying/selling government securities — buying injects money, selling withdraws); Cash Reserve Ratio (CRR — % of deposits banks must keep with CBK — raising reduces lending capacity); Discount Rate (rate at which CBK lends to banks — lender of last resort); moral suasion (persuading banks); foreign exchange interventions (managing shilling stability). Repo rate — rate at which CBK lends to banks against securities.",
      "Transmission mechanism: policy rate changes → bank lending rates change → borrowing/spending changes → aggregate demand changes → output and prices change. Example: inflation high → CBK raises CBR → loans expensive → businesses borrow less → investment falls → demand falls → prices stabilise. Time lags — policy takes 12-24 months to fully affect economy — requires foresight. Challenges: balancing inflation vs growth (raising rates fights inflation but slows growth); exchange rate considerations (high rates attract foreign capital but appreciate currency hurting exports); financial stability (too tight can cause bank failures).",
    ],
    keyFacts: [
      {
        title: "CBK",
        statement: "Central Bank of Kenya — conducts monetary policy.",
      },
      {
        title: "CBR",
        statement: "Central Bank Rate — benchmark interest rate.",
      },
      {
        title: "OMO/CRR",
        statement: "Open market operations and cash reserve ratio.",
      },
    ],
    workedExample: {
      problem: "Inflation is 10%. What should CBK do?",
      steps: [
        "Raise CBR — contractionary policy.",
        "Borrowing falls, demand falls, inflation eases.",
      ],
      answer:
        "CBK raises CBR — reduces money supply and demand to control inflation.",
    },
    commonMistakes: [
      "Confusing monetary and fiscal policy — CBK vs Treasury",
      "Thinking policy works instantly — 12-24 month lags",
    ],
    realLifeLink:
      "CBK raised rates in 2023 to fight inflation — mortgage and loan rates followed.",
  },
  principles: [
    {
      kind: "definition",
      title: "Monetary policy",
      statement: "Central Bank management of money supply and interest rates.",
    },
    {
      kind: "principle",
      title: "Price stability",
      statement: "Primary goal — low, stable inflation (~5%).",
    },
  ],
  questions: [
    q1(
      "kceco-f3-x1-06",
      "foundation",
      "The Central Bank of Kenya's main goal is:",
      mcq(
        [
          "Maximise growth",
          "Price stability — low inflation",
          "Full employment only",
          "Currency devaluation",
        ],
        1,
      ),
      "Price stability — low inflation",
      ["CBK targets ~5% inflation.", "Match goal."],
    ),
    q1(
      "kceco-f3-x1-07",
      "foundation",
      "The CBR is:",
      mcq(
        [
          "A tax",
          "Central Bank Rate — benchmark interest rate",
          "A loan",
          "A deposit",
        ],
        1,
      ),
      "Central Bank Rate — benchmark interest rate",
      ["CBR = base rate for lending.", "Match term."],
    ),
    q1(
      "kceco-f3-x1-08",
      "standard",
      "State two monetary policy tools.",
      text([
        "Central Bank Rate",
        "Open Market Operations",
        "Cash Reserve Ratio",
        "Discount rate",
        "Moral suasion",
        "Foreign exchange intervention",
      ]),
      "Any two.",
      ["CBK uses rates, OMO, CRR, discount rate.", "List tools."],
    ),
    q1(
      "kceco-f3-x1-09",
      "standard",
      "If inflation is high, CBK should:",
      mcq(
        [
          "Lower CBR",
          "Raise CBR — contractionary policy",
          "Print money",
          "Ignore it",
        ],
        1,
      ),
      "Raise CBR — contractionary policy",
      ["Higher rates reduce borrowing and demand.", "Match action."],
    ),
    q1(
      "kceco-f3-x1-10",
      "standard",
      "Monetary policy differs from fiscal policy because monetary:",
      mcq(
        [
          "Is by Treasury",
          "Is by Central Bank — money supply and rates",
          "Is about taxes",
          "Is about spending",
        ],
        1,
      ),
      "Is by Central Bank — money supply and rates",
      ["Monetary = CBK; fiscal = Treasury.", "Match distinction."],
    ),
  ],
});

const fiscalPolicy = makeConcept({
  slug: "fiscal-policy-depth",
  title: "Fiscal policy",
  summary:
    "Describe fiscal policy — government spending, taxation, budgets and their economic effects.",
  lesson: {
    objectives: [
      "Explain fiscal policy tools",
      "Describe budget types — balanced, deficit, surplus",
      "Evaluate fiscal policy effects",
    ],
    explanation: [
      "Fiscal policy is government use of taxation and spending to manage the economy — conducted by Treasury/National Treasury. Expansionary fiscal policy — increase government spending (G↑) or cut taxes (T↓) — boosts aggregate demand, creates jobs, stimulates growth; used in recession. Contractionary fiscal policy — cut spending or raise taxes — reduces demand, controls inflation, reduces deficit; used in boom/inflation.",
      "Budget types: balanced budget (G = T — rare), deficit budget (G > T — government borrows difference — most common), surplus budget (T > G — government saves/pays debt — rare). Kenya runs persistent deficits — ~6-8% of GDP — funded by domestic borrowing (government bonds) and external loans (World Bank, IMF, Eurobonds). National debt ~60%+ of GDP — sustainable if below 60% threshold but rising. Budget process: Treasury estimates revenue/expenditure → Parliament approves → quarterly supplementary budgets adjust.",
      "Effects and challenges: fiscal policy directly affects demand — government spending on infrastructure, health, education creates jobs (multiplier effect — KSh 1m spending → several million income); taxation affects incentives — high taxes reduce work/investment; deficits create debt burden — interest payments consume budget (~30% of revenue to debt service); crowding out — government borrowing raises interest rates, reducing private investment; timing — budgets annual, economic conditions change; political economy — spending for votes vs economic efficiency. Kenya's fiscal challenges: wage bill (~50% of budget — too high), debt sustainability, revenue shortfalls (corruption, informal economy hard to tax), and balancing development needs with fiscal discipline.",
    ],
    keyFacts: [
      {
        title: "Fiscal policy",
        statement: "Government taxation and spending management.",
      },
      {
        title: "Deficit budget",
        statement: "Spending exceeds revenue — government borrows.",
      },
      {
        title: "Crowding out",
        statement: "Government borrowing reduces private investment.",
      },
    ],
    workedExample: {
      problem: "Economy in recession — what fiscal policy?",
      steps: [
        "Increase government spending or cut taxes.",
        "Boosts demand, creates jobs.",
      ],
      answer:
        "Expansionary fiscal policy — more spending or tax cuts to stimulate demand.",
    },
    commonMistakes: [
      "Confusing budget deficit and national debt — flow vs stock",
      "Thinking deficits are always bad — countercyclical deficits can help",
    ],
    realLifeLink:
      "Kenya's Big Four Agenda (2017-2022) used fiscal policy — infrastructure spending to boost growth.",
  },
  principles: [
    {
      kind: "definition",
      title: "Fiscal policy",
      statement:
        "Government use of taxation and spending for economic management.",
    },
    {
      kind: "definition",
      title: "Budget deficit",
      statement: "Government spending exceeding revenue.",
    },
  ],
  questions: [
    q1(
      "kceco-f3-x1-11",
      "foundation",
      "Fiscal policy is conducted by:",
      mcq(
        [
          "Central Bank",
          "Treasury/National Treasury",
          "Parliament only",
          "County governments",
        ],
        1,
      ),
      "Treasury/National Treasury",
      ["Fiscal = government finance.", "Match body."],
    ),
    q1(
      "kceco-f3-x1-12",
      "foundation",
      "A budget deficit occurs when:",
      mcq(
        [
          "Revenue exceeds spending",
          "Spending exceeds revenue",
          "Budget balances",
          "No taxes collected",
        ],
        1,
      ),
      "Spending exceeds revenue",
      ["Deficit = G > T.", "Match term."],
    ),
    q1(
      "kceco-f3-x1-13",
      "standard",
      "State two expansionary fiscal policy measures.",
      text([
        "Increase government spending",
        "Cut taxes",
        "Reduce subsidies",
        "Raise interest rates",
        "Print money",
      ]),
      "More spending or lower taxes.",
      ["Expansionary = boost demand.", "List measures."],
    ),
    q1(
      "kceco-f3-x1-14",
      "standard",
      "Crowding out refers to:",
      mcq(
        [
          "Too many customers",
          "Government borrowing raising rates, reducing private investment",
          "Budget surplus",
          "Tax evasion",
        ],
        1,
      ),
      "Government borrowing raising rates, reducing private investment",
      ["Public borrowing can displace private investment.", "Match term."],
    ),
    q1(
      "kceco-f3-x1-15",
      "standard",
      "Kenya's wage bill consumes approximately what share of budget?",
      text(["20%", "30%", "50%", "70%"]),
      "50%",
      ["Salaries take ~half of budget.", "Estimate."],
    ),
  ],
});

const incomeDistribution = makeConcept({
  slug: "income-distribution-depth",
  title: "Income distribution and poverty",
  summary:
    "Describe income distribution measurement — Lorenz curve, Gini coefficient — and poverty measures.",
  lesson: {
    objectives: [
      "Describe income distribution measurement",
      "Explain Lorenz curve and Gini coefficient",
      "Describe poverty measures — absolute and relative",
    ],
    explanation: [
      "Income distribution shows how national income is shared — measured by Lorenz curve and Gini coefficient. Lorenz curve plots cumulative % of population (x-axis) against cumulative % of income (y-axis). Line of equality (45°) = perfect equality. Curve below line = inequality — further below = more unequal. Gini coefficient quantifies inequality: 0 = perfect equality, 1 = perfect inequality (one person has all). Kenya's Gini ~0.4 — high inequality (among world's highest). Norway ~0.27, USA ~0.39, South Africa ~0.63.",
      "Causes of inequality: unequal asset ownership (land — historical land alienation), education disparities (quality education for rich, poor for poor), labour market (skilled vs unskilled wages), tax system (regressive vs progressive), corruption (elite capture), regional disparities (nairobi vs north), and global factors (trade terms favouring developed countries). Inequality affects growth — high inequality reduces social cohesion, limits human capital development, and can slow poverty reduction.",
      "Poverty measures: absolute poverty — below minimum income for basic needs (Kenya ~KSh 3,252/month rural, ~KSh 5,995 urban — 2021); relative poverty — below % of median income; multidimensional poverty — lacks health, education, living standards (HDI-related). ~36% of Kenyans below poverty line. Poverty reduction strategies: pro-poor growth (growth benefiting poor), human capital development (education, health), social protection (cash transfers — Inua Jamii, HSNP), financial inclusion (M-Pesa, microfinance), land reform, and anti-corruption. Millennium Development Goals → Sustainable Development Goals (SDG 1 — no poverty) guide efforts.",
    ],
    keyFacts: [
      {
        title: "Gini coefficient",
        statement: "0=equal, 1=unequal — Kenya ~0.4.",
      },
      {
        title: "Lorenz curve",
        statement: "Cumulative population vs income share.",
      },
      {
        title: "Absolute poverty",
        statement: "Below minimum income for basic needs.",
      },
    ],
    workedExample: {
      problem: "What does Gini = 0.4 mean for Kenya?",
      steps: [
        "High inequality — far from 0 (equal).",
        "Wealth concentrated in few hands.",
      ],
      answer:
        "Gini 0.4 = significant inequality — income concentrated in top earners.",
    },
    commonMistakes: [
      "Confusing poverty and inequality — related but distinct",
      "Thinking growth alone reduces poverty — distribution matters",
    ],
    realLifeLink:
      "Kenya's 'Hustler' narrative targets inequality — bottom-up economic agenda.",
  },
  principles: [
    {
      kind: "definition",
      title: "Gini coefficient",
      statement: "Measure of income inequality — 0 to 1.",
    },
    {
      kind: "definition",
      title: "Absolute poverty",
      statement: "Income below minimum for basic needs.",
    },
  ],
  questions: [
    q1(
      "kceco-f3-x1-16",
      "foundation",
      "The Gini coefficient ranges from:",
      mcq(["0 to 100", "0 to 1", "1 to 10", "0 to 10"], 1),
      "0 to 1",
      ["0=equal, 1=perfect inequality.", "Match scale."],
    ),
    q1(
      "kceco-f3-x1-17",
      "foundation",
      "Kenya's Gini coefficient is approximately:",
      mcq(["0.1", "0.25", "0.4", "0.7"], 2),
      "0.4",
      ["High inequality — among world's highest.", "Match figure."],
    ),
    q1(
      "kceco-f3-x1-18",
      "standard",
      "The Lorenz curve plots:",
      mcq(
        [
          "GDP vs growth",
          "Cumulative population vs cumulative income",
          "Tax vs spending",
          "Exports vs imports",
        ],
        1,
      ),
      "Cumulative population vs cumulative income",
      ["Lorenz shows income distribution.", "Match axes."],
    ),
    q1(
      "kceco-f3-x1-19",
      "standard",
      "Absolute poverty measures:",
      mcq(
        [
          "Relative to median",
          "Income below minimum for basic needs",
          "Inequality only",
          "Wealth concentration",
        ],
        1,
      ),
      "Income below minimum for basic needs",
      ["Absolute = fixed minimum threshold.", "Match measure."],
    ),
    q1(
      "kceco-f3-x1-20",
      "standard",
      "State two causes of income inequality in Kenya.",
      text([
        "Unequal land ownership",
        "Education disparities",
        "Labour market segmentation",
        "Corruption",
        "Regional disparities",
        "Tax system",
        "Historical land alienation",
      ]),
      "Any two.",
      ["Multiple factors create inequality.", "List causes."],
    ),
  ],
});

export const kcseEcoF3Extra: StrandSeed[] = [
  {
    slug: "extra-economics-f3",
    title: "Extra Economics F3",
    subStrands: [
      {
        slug: "market-structures-depth",
        title: "Market structures",
        description:
          "Competition, oligopoly, monopoly — features and regulation.",
        concepts: [marketStructures],
      },
      {
        slug: "monetary-policy-depth",
        title: "Monetary policy",
        description: "Central Bank tools, interest rates, inflation control.",
        concepts: [monetaryPolicy],
      },
      {
        slug: "fiscal-policy-depth",
        title: "Fiscal policy",
        description: "Government spending, taxation, budgets.",
        concepts: [fiscalPolicy],
      },
      {
        slug: "income-distribution-depth",
        title: "Income distribution",
        description: "Gini coefficient, Lorenz curve, poverty measures.",
        concepts: [incomeDistribution],
      },
    ],
  },
];
