import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseEcoF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Economics — old 8-4-4 syllabus.
 * Covers: international trade, balance of payments,
 * economic growth and development, and the role of
 * government in the economy. */

/* ------------------------------------------------------------------ */
/* International trade                                                 */
/* ------------------------------------------------------------------ */

const internationalTrade = makeConcept({
  slug: "international-trade",
  title: "International trade",
  summary:
    "Explain the basis and gains from trade, protectionism, and regional trade agreements.",
  lesson: {
    objectives: [
      "Explain the basis and gains from international trade",
      "Describe protectionism — tariffs, quotas, embargoes",
      "Explain regional trade agreements",
    ],
    explanation: [
      "International trade is exchange of goods/services between countries. Basis: absolute advantage (country produces a good more efficiently — lower cost) and comparative advantage (country produces a good at lower opportunity cost). Trade allows specialisation — countries produce what they're best at and trade for the rest.",
      "Gains from trade: consumers access more goods at lower prices; producers access larger markets; resources are allocated efficiently (produced where cost is lowest); economic growth through increased production and employment. Kenya exports tea, coffee, flowers and imports machinery, fuel and manufactured goods.",
      "Protectionism restricts trade: tariffs (tax on imports), quotas (limit on quantity), embargoes (total ban), subsidies (domestic support), and non-tariff barriers (standards, bureaucracy). Arguments: protect infant industries, save jobs, national security. Arguments against: higher prices, inefficiency, trade wars. Regional agreements (EAC, COMESA, AfCFTA) reduce barriers among member states.",
    ],
    keyFacts: [
      {
        title: "Comparative advantage",
        statement:
          "Country produces a good at lower opportunity cost than others.",
      },
      {
        title: "Tariff",
        statement: "Tax on imported goods — makes imports more expensive.",
      },
      {
        title: "EAC",
        statement:
          "East African Community — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan.",
      },
    ],
    workedExample: {
      problem:
        "Kenya produces tea efficiently but imports wheat. Why does trade benefit both countries?",
      steps: [
        "Kenya has comparative advantage in tea — produces it efficiently.",
        "Trading partner may have comparative advantage in wheat.",
        "Both specialise and trade — total output increases.",
      ],
      answer:
        "Specialisation in comparative advantages increases total production — both countries gain from trade.",
    },
    commonMistakes: [
      "Confusing absolute and comparative advantage — comparative is about opportunity cost",
      "Thinking protectionism is always bad — it has arguments for infant industries",
      "Ignoring trade agreements — they reduce barriers and expand markets",
    ],
    realLifeLink:
      "Kenya's tea exports to Europe and flower exports to Netherlands demonstrate comparative advantage in agriculture.",
  },
  principles: [
    {
      kind: "definition",
      title: "Comparative advantage",
      statement:
        "Ability to produce a good at lower opportunity cost than trading partners.",
    },
    {
      kind: "definition",
      title: "Tariff",
      statement: "Tax imposed on imported goods to protect domestic industry.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-econ-trade-1",
      difficulty: "foundation",
      prompt: "Comparative advantage means:",
      answer: {
        type: "mcq",
        options: [
          "Producing more than others",
          "Producing at lower opportunity cost",
          "Having more resources",
          "Lower production costs only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Producing at lower opportunity cost",
      steps: [
        s(
          "Comparative advantage = lower opportunity cost, not just lower absolute cost.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-trade-2",
      difficulty: "foundation",
      prompt: "A tariff is:",
      answer: {
        type: "mcq",
        options: [
          "A limit on imports",
          "A tax on imported goods",
          "A complete ban on trade",
          "A subsidy to exporters",
        ],
        correctIndex: 1,
      },
      finalAnswer: "A tax on imported goods",
      steps: [
        s(
          "Tariff = tax on imports; quota = quantity limit; embargo = total ban.",
          "Match term to definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-trade-3",
      difficulty: "standard",
      prompt: "State two gains from international trade.",
      answer: {
        type: "text",
        accepted: [
          "Access to more goods at lower prices",
          "Larger markets for producers",
          "Efficient resource allocation",
          "Economic growth and employment",
        ],
      },
      finalAnswer:
        "Any two: more goods at lower prices; larger markets; efficient allocation; growth/employment.",
      steps: [
        s(
          "Consumers access more goods at lower prices through trade.",
          "Consumer gains.",
          "A1",
        ),
        s(
          "Producers access larger markets; resources allocated efficiently.",
          "Producer and efficiency gains.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-trade-4",
      difficulty: "standard",
      prompt: "Explain one argument for and one against protectionism.",
      answer: {
        type: "text",
        accepted: [
          "For: protect infant industries",
          "For: save domestic jobs",
          "Against: raises prices for consumers",
          "Against: reduces efficiency",
        ],
      },
      finalAnswer:
        "For: protects infant industries/jobs. Against: raises consumer prices and reduces efficiency.",
      steps: [
        s(
          "Protectionism can protect developing industries and jobs.",
          "Protectionist argument.",
          "A1",
        ),
        s(
          "But it raises prices and protects inefficient producers.",
          "Free trade argument.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Balance of payments                                                 */
/* ------------------------------------------------------------------ */

const balancePayments = makeConcept({
  slug: "balance-of-payments",
  title: "Balance of payments",
  summary:
    "Explain the balance of payments, its components and causes of deficits and surpluses.",
  lesson: {
    objectives: [
      "Define the balance of payments",
      "Describe current and capital accounts",
      "Explain causes of BoP deficits and surpluses",
    ],
    explanation: [
      "The balance of payments (BoP) records all transactions between a country and the rest of the world. It must balance — total receipts equal total payments. The current account records trade in goods/services (visible trade) and income transfers (invisible trade). The capital/financial account records investment flows — foreign direct investment, loans, portfolio investment.",
      "A BoP deficit means the country spends more abroad than it earns — current account deficit. Causes: importing more than exporting, debt servicing, profit repatriation by foreign firms. A BoP surplus means earning more than spending — current account surplus. Causes: exporting more than importing, tourism receipts, remittances.",
      "Persistent deficits can lead to currency depreciation, foreign exchange shortages and reduced reserves. Kenya often runs deficits — importing fuel, machinery and manufactured goods while exporting agricultural products. Remittances from Kenyans abroad help finance the deficit — a major invisible export.",
    ],
    keyFacts: [
      {
        title: "BoP",
        statement:
          "Records all transactions between a country and the rest of the world.",
      },
      {
        title: "Current account",
        statement: "Trade in goods/services plus income transfers.",
      },
      {
        title: "Capital account",
        statement: "Investment flows — FDI, loans, portfolio investment.",
      },
    ],
    workedExample: {
      problem:
        "Kenya imports KSh 100 billion in goods but exports KSh 80 billion. What is the visible trade balance?",
      steps: [
        "Trade balance = exports - imports.",
        "80 - 100 = -KSh 20 billion.",
        "Deficit of KSh 20 billion in visible trade.",
      ],
      answer: "Trade deficit of KSh 20 billion.",
    },
    commonMistakes: [
      "Confusing BoP with government budget — different things",
      "Thinking BoP must always balance — it does, but components can show deficits",
      "Ignoring invisible trade — services and transfers matter",
    ],
    realLifeLink:
      "Kenyan remittances exceed KSh 400 billion annually — a vital invisible export supporting the BoP.",
  },
  principles: [
    {
      kind: "definition",
      title: "Balance of payments",
      statement:
        "Systematic record of all transactions between a country and the rest of the world.",
    },
    {
      kind: "definition",
      title: "Current account",
      statement: "Records trade in goods/services and income transfers.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-econ-bop-1",
      difficulty: "foundation",
      prompt: "The balance of payments records:",
      answer: {
        type: "mcq",
        options: [
          "Government budget only",
          "All transactions with the rest of the world",
          "Domestic trade only",
          "Bank transactions only",
        ],
        correctIndex: 1,
      },
      finalAnswer: "All transactions with the rest of the world",
      steps: [
        s(
          "BoP records international transactions — trade, investment, transfers.",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-bop-2",
      difficulty: "foundation",
      prompt: "A current account deficit means:",
      answer: {
        type: "mcq",
        options: [
          "Exporting more than importing",
          "Importing more than exporting",
          "Balanced trade",
          "No international transactions",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Importing more than exporting",
      steps: [
        s(
          "Current account deficit = spending more abroad than earning.",
          "Match deficit to meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-bop-3",
      difficulty: "standard",
      prompt: "State two components of the balance of payments.",
      answer: {
        type: "text",
        accepted: [
          "Current account (trade in goods/services)",
          "Capital/financial account (investment flows)",
          "Visible trade (goods)",
          "Invisible trade (services)",
        ],
      },
      finalAnswer:
        "Any two: current account; capital/financial account; visible trade; invisible trade.",
      steps: [
        s(
          "Current account records goods/services trade and income transfers.",
          "Current account.",
          "A1",
        ),
        s(
          "Capital/financial account records investment flows — FDI, loans.",
          "Capital account.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-bop-4",
      difficulty: "standard",
      prompt: "Explain two causes of Kenya's balance of payments deficit.",
      answer: {
        type: "text",
        accepted: [
          "Importing more manufactured goods and fuel than exporting",
          "Debt servicing and profit repatriation",
          "Dependence on imported machinery and technology",
          "Limited export base — mainly agricultural products",
        ],
      },
      finalAnswer:
        "Import dependence (fuel, machinery) and limited export base cause Kenya's BoP deficit.",
      steps: [
        s(
          "Kenya imports fuel, machinery and manufactured goods exceeding agricultural exports.",
          "Trade structure.",
          "A1",
        ),
        s(
          "Debt servicing and profit repatriation by foreign firms worsen the deficit.",
          "Financial outflows.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Economic growth and development                                     */
/* ------------------------------------------------------------------ */

const growthDevelopment = makeConcept({
  slug: "growth-and-development",
  title: "Economic growth and development",
  summary:
    "Distinguish economic growth from development and describe measures and challenges.",
  lesson: {
    objectives: [
      "Distinguish economic growth from development",
      "Describe measures of growth and development",
      "Explain factors affecting development",
    ],
    explanation: [
      "Economic growth is increase in real GDP over time — more goods and services produced. Economic development is broader — improvement in living standards, health, education, income distribution and overall well-being. Growth is necessary but not sufficient for development — growth without equity may not improve lives.",
      "Measures of growth: GDP (Gross Domestic Product), GDP per capita, GNP. Measures of development: HDI (Human Development Index — health, education, income), poverty levels, literacy rates, life expectancy, income distribution. Kenya's HDI has improved but poverty and inequality remain challenges.",
      "Factors affecting development: physical capital (infrastructure, machines), human capital (education, health), technology, natural resources, good governance, stable policies, foreign investment and trade. Challenges: poverty, unemployment, inequality, corruption, debt burden and external shocks (drought, commodity prices).",
    ],
    keyFacts: [
      {
        title: "Growth vs development",
        statement:
          "Growth = more output (GDP); development = better living standards.",
      },
      {
        title: "HDI",
        statement: "Human Development Index — health, education, income.",
      },
      {
        title: "Development factors",
        statement:
          "Capital, human resources, technology, governance, stability.",
      },
    ],
    workedExample: {
      problem:
        "Kenya's GDP grows 5% but poverty remains high. Explain using growth vs development.",
      steps: [
        "GDP growth = economic growth — more output.",
        "Development requires improved living standards for all.",
        "Growth without equity doesn't reduce poverty — development lags.",
      ],
      answer:
        "Growth increased output but didn't translate to development — benefits didn't reach the poor.",
    },
    commonMistakes: [
      "Confusing growth with development — GDP up doesn't mean lives improved",
      "Thinking development is only about money — it's multidimensional",
      "Ignoring distribution — growth can benefit only the wealthy",
    ],
    realLifeLink:
      "Kenya's Vision 2030 aims for 'a globally competitive and prosperous nation' — emphasising development, not just growth.",
  },
  principles: [
    {
      kind: "definition",
      title: "Economic growth",
      statement:
        "Increase in real GDP over time — more goods and services produced.",
    },
    {
      kind: "definition",
      title: "Economic development",
      statement:
        "Improvement in living standards — health, education, income, well-being.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-econ-dev-1",
      difficulty: "foundation",
      prompt: "Economic growth is measured by:",
      answer: {
        type: "mcq",
        options: ["HDI", "GDP", "Literacy rate", "Life expectancy"],
        correctIndex: 1,
      },
      finalAnswer: "GDP",
      steps: [
        s(
          "GDP measures economic growth; HDI measures development.",
          "Match measure to concept.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-dev-2",
      difficulty: "foundation",
      prompt: "Economic development differs from growth because it:",
      answer: {
        type: "mcq",
        options: [
          "Only measures GDP",
          "Includes health, education and well-being",
          "Only measures income",
          "Is faster than growth",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Includes health, education and well-being",
      steps: [
        s(
          "Development is multidimensional — beyond just GDP.",
          "Match development to scope.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-dev-3",
      difficulty: "standard",
      prompt: "State two measures of economic development.",
      answer: {
        type: "text",
        accepted: [
          "Human Development Index (HDI)",
          "Poverty levels",
          "Literacy rates",
          "Life expectancy",
        ],
      },
      finalAnswer:
        "Any two: HDI; poverty levels; literacy rates; life expectancy.",
      steps: [
        s("HDI combines health, education and income.", "HDI measure.", "A1"),
        s(
          "Poverty, literacy and life expectancy also indicate development.",
          "Other measures.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-dev-4",
      difficulty: "standard",
      prompt: "Explain why growth doesn't always lead to development.",
      answer: {
        type: "text",
        accepted: [
          "Growth benefits may not reach the poor",
          "Inequality can increase despite growth",
          "Development requires health, education improvements",
          "GDP growth doesn't measure well-being",
        ],
      },
      finalAnswer:
        "Growth increases output but benefits may not reach the poor — development requires equitable improvement in living standards.",
      steps: [
        s(
          "GDP growth can benefit only the wealthy — inequality worsens.",
          "Distribution problem.",
          "A1",
        ),
        s(
          "Development needs health, education and well-being improvements — not just output.",
          "Development requirements.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Government and the economy                                          */
/* ------------------------------------------------------------------ */

const governmentEconomy = makeConcept({
  slug: "government-and-economy",
  title: "Government and the economy",
  summary:
    "Describe the roles of government in the economy — fiscal policy, public goods and regulation.",
  lesson: {
    objectives: [
      "Explain government's economic roles",
      "Describe fiscal policy — taxation and spending",
      "Identify public goods and market failures",
    ],
    explanation: [
      "Government plays several economic roles: providing public goods (national defence, roads, education — non-excludable and non-rival), correcting market failures (pollution, monopoly power), redistributing income (progressive taxation, welfare), stabilising the economy (fiscal and monetary policy) and promoting growth (infrastructure, incentives).",
      "Fiscal policy uses taxation and government spending to influence the economy. Expansionary policy (increase spending, cut taxes) stimulates demand and growth; contractionary policy (reduce spending, raise taxes) controls inflation. Kenya's budget allocates to education, health, infrastructure — financed by taxes and borrowing.",
      "Market failures occur when markets don't allocate resources efficiently: public goods (markets underprovide), externalities (pollution — costs not borne by producer), monopoly power (excessive prices), and information asymmetry (one party knows more). Government intervenes through regulation, taxes/subsidies, public provision and competition policy.",
    ],
    keyFacts: [
      {
        title: "Public goods",
        statement:
          "Non-excludable and non-rival — government must provide (defence, roads).",
      },
      {
        title: "Fiscal policy",
        statement:
          "Government use of taxation and spending to influence the economy.",
      },
      {
        title: "Market failure",
        statement:
          "When markets don't allocate resources efficiently — externalities, public goods, monopoly.",
      },
    ],
    workedExample: {
      problem:
        "Why does government provide national defence rather than leaving it to the market?",
      steps: [
        "National defence is a public good — non-excludable and non-rival.",
        "Markets underprovide public goods — no profit incentive.",
        "Government must provide it for collective benefit.",
      ],
      answer:
        "National defence is a public good — markets won't provide it, so government must.",
    },
    commonMistakes: [
      "Thinking government should do everything — markets work well for most goods",
      "Confusing fiscal and monetary policy — fiscal = taxes/spending, monetary = money supply",
      "Ignoring market failures — they justify government intervention",
    ],
    realLifeLink:
      "Kenya's government provides free primary education and subsidises fertiliser — fiscal policy for equity and growth.",
  },
  principles: [
    {
      kind: "definition",
      title: "Public good",
      statement:
        "Good that is non-excludable and non-rival — underprovided by markets.",
    },
    {
      kind: "definition",
      title: "Fiscal policy",
      statement:
        "Government use of taxation and spending to influence economic activity.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-econ-gov-1",
      difficulty: "foundation",
      prompt: "A public good is:",
      answer: {
        type: "mcq",
        options: [
          "Any government service",
          "Non-excludable and non-rival good",
          "A free good",
          "A private good",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Non-excludable and non-rival good",
      steps: [
        s(
          "Public goods are non-excludable (can't exclude users) and non-rival (one use doesn't reduce availability).",
          "Match definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-gov-2",
      difficulty: "foundation",
      prompt: "Fiscal policy refers to:",
      answer: {
        type: "mcq",
        options: [
          "Central bank interest rates",
          "Government taxation and spending",
          "Foreign exchange rates",
          "Monetary supply",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Government taxation and spending",
      steps: [
        s(
          "Fiscal policy = taxation + government spending; monetary = money supply/interest.",
          "Distinguish fiscal from monetary.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-gov-3",
      difficulty: "standard",
      prompt: "State two examples of market failure.",
      answer: {
        type: "text",
        accepted: [
          "Public goods underprovided",
          "Negative externalities (pollution)",
          "Monopoly power",
          "Information asymmetry",
        ],
      },
      finalAnswer:
        "Any two: public goods; negative externalities; monopoly power; information asymmetry.",
      steps: [
        s(
          "Public goods are underprovided by markets — government must supply.",
          "Public good failure.",
          "A1",
        ),
        s(
          "Pollution (externalities) and monopoly power also cause market failure.",
          "Other failures.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-econ-gov-4",
      difficulty: "standard",
      prompt: "Explain how expansionary fiscal policy stimulates the economy.",
      answer: {
        type: "text",
        accepted: [
          "Increase government spending",
          "Cut taxes",
          "Increases aggregate demand",
          "Stimulates growth and employment",
        ],
      },
      finalAnswer:
        "Expansionary fiscal policy (more spending, lower taxes) increases aggregate demand — stimulating growth and employment.",
      steps: [
        s(
          "More government spending and lower taxes put more money in the economy.",
          "Policy tools.",
          "A1",
        ),
        s(
          "Increased spending raises aggregate demand — boosting output and jobs.",
          "Demand effect.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseEconF4: GradeSeed = {
  subject: "kcse-economics",
  grade: 4,
  strands: [
    {
      slug: "international-trade",
      title: "International Trade",
      subStrands: [
        {
          slug: "international-trade",
          title: "International trade",
          description:
            "Comparative advantage, gains from trade, protectionism and agreements.",
          concepts: [internationalTrade],
        },
        {
          slug: "balance-of-payments",
          title: "Balance of payments",
          description: "BoP components, deficits, surpluses and causes.",
          concepts: [balancePayments],
        },
      ],
    },
    {
      slug: "development",
      title: "Development",
      subStrands: [
        {
          slug: "growth-and-development",
          title: "Economic growth and development",
          description: "Growth vs development, measures and factors.",
          concepts: [growthDevelopment],
        },
      ],
    },
    {
      slug: "government-role",
      title: "Government Role",
      subStrands: [
        {
          slug: "government-and-economy",
          title: "Government and the economy",
          description:
            "Public goods, fiscal policy, market failures and regulation.",
          concepts: [governmentEconomy],
        },
      ],
    },
    ...kcseEcoF4Extra,
  ],
};
