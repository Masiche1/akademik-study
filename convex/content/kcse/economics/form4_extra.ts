import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Economics — expansion.
 * Covers: economic growth detail, development challenges,
 * poverty and inequality, and economic policy. */

const growthDetail = makeConcept({
  slug: "economic-growth-measurement",
  title: "Economic growth and development measurement",
  summary:
    "Measure and analyse economic growth — GDP, GNP, HDI and their limitations.",
  lesson: {
    objectives: [
      "Calculate and interpret GDP and GNP",
      "Describe the Human Development Index",
      "Evaluate limitations of growth measures",
    ],
    explanation: [
      "GDP (Gross Domestic Product): total market value of all final goods and services produced within a country in a year; measures output — 'final' excludes intermediate goods (flour in bread counted once); three approaches — expenditure (C+I+G+(X-M)), income, output; real GDP adjusts for inflation — compare real GDP over time for true growth; per capita GDP = GDP/population — average income indicator.",
      "GNP (Gross National Product): output by nationals regardless of location — includes income earned abroad by citizens, excludes income earned domestically by foreigners; GDP + net income from abroad = GNP; for Kenya, difference small but relevant — diaspora remittances significant. GNI (Gross National Income) — similar, now preferred by World Bank. GDP vs GNP: multinational companies complicate — e.g. Kenyan working in Uganda counts in GNP not GDP.",
      "HDI (Human Development Index): composite measure — health (life expectancy), education (mean years schooling + expected years), income (GNI per capita); scale 0-1 — very high (>0.8), high (0.7-0.8), medium (0.55-0.7), low (<0.55); Kenya's HDI ~0.6 — medium. Other measures: MPI (Multidimensional Poverty Index — health, education, living standards), Gini coefficient (inequality — 0 perfect equality, 1 perfect inequality; Kenya ~0.4 — high), poverty lines (USD 1.90/day extreme, national lines vary), LEI (Living Standards). Limitations: GDP ignores informal economy (~30% Kenya's GDP), household production, environmental costs, inequality distribution, wellbeing, leisure; HDI ignores inequality (IHDI adjusts); growth ≠ development — need structural transformation.",
    ],
    keyFacts: [
      { title: "GDP", statement: "Output within borders — C+I+G+(X-M)." },
      {
        title: "GNP",
        statement: "Output by nationals — GDP + net income abroad.",
      },
      { title: "HDI", statement: "Health + education + income — 0 to 1." },
    ],
    workedExample: {
      problem: "If GDP = KSh 100, C=60, I=20, G=15, what is net exports?",
      steps: ["GDP = C+I+G+(X-M).", "100 = 60+20+15+(X-M) → X-M = 5."],
      answer: "Net exports = KSh 5 billion — expenditure approach.",
    },
    commonMistakes: [
      "Confusing GDP and GNP — location vs nationality",
      "Nominal vs real GDP — inflation must be adjusted",
    ],
    realLifeLink:
      "Kenya's GDP per capita ~KSh 200,000 — but informal sector means actual incomes vary widely.",
  },
  principles: [
    {
      kind: "definition",
      title: "GDP",
      statement: "Total output within a country's borders.",
    },
    {
      kind: "principle",
      title: "HDI",
      statement: "Composite measure of human development.",
    },
  ],
  questions: [
    q1(
      "kceco-f4-x1-01",
      "foundation",
      "GDP measures:",
      mcq(
        [
          "National income",
          "Output of final goods/services within borders",
          "Population",
          "Exports only",
        ],
        1,
      ),
      "Output of final goods/services within borders",
      ["Expenditure = C+I+G+(X-M).", "Match measure."],
    ),
    q1(
      "kceco-f4-x1-02",
      "foundation",
      "HDI measures:",
      mcq(
        [
          "Only income",
          "Health, education and income",
          "Only education",
          "Only health",
        ],
        1,
      ),
      "Health, education and income",
      ["Composite development measure 0-1.", "Match index."],
    ),
    q1(
      "kceco-f4-x1-03",
      "standard",
      "GDP expenditure approach formula is:",
      mcq(["C-I-G+X", "C+I+G+(X-M)", "C+I+G-(X-M)", "I+G+T+X"], 1),
      "C+I+G+(X-M)",
      [
        "Consumption + Investment + Government + Net exports.",
        "Match formula.",
      ],
    ),
    q1(
      "kceco-f4-x1-04",
      "standard",
      "GDP vs GNP difference:",
      mcq(
        [
          "No difference",
          "GDP = within borders; GNP = by nationals anywhere",
          "GDP includes foreigners",
          "GNP excludes citizens",
        ],
        1,
      ),
      "GDP = within borders; GNP = by nationals anywhere",
      ["Location vs nationality.", "Match distinction."],
    ),
    q1(
      "kceco-f4-x1-05",
      "standard",
      "Name two limitations of GDP as development measure.",
      text([
        "Ignores informal economy",
        "Ignores inequality",
        "Ignores environmental costs",
        "Ignores household production",
        "Ignores wellbeing",
        "Ignores leisure",
      ]),
      "Any two.",
      ["GDP measures output not wellbeing.", "List limitations."],
    ),
  ],
});

const developmentChallenges = makeConcept({
  slug: "development-challenges-depth",
  title: "Development challenges in Kenya",
  summary:
    "Analyse Kenya's development challenges — poverty, inequality, unemployment, infrastructure and governance.",
  lesson: {
    objectives: [
      "Describe major development challenges",
      "Analyse causes of poverty and inequality",
      "Evaluate development policies",
    ],
    explanation: [
      "Poverty: ~36% Kenyans below national poverty line; causes — low productivity agriculture (~70% employment but low returns), unemployment/underemployment (~40% youth unemployment), inequality (Gini ~0.4), limited access to credit/inputs/markets, poor infrastructure in rural areas, climate shocks (drought/floods), population growth outpacing jobs, corruption, poor education quality. Types: absolute (below minimum needs), relative (below society's average), transient (temporary shocks), chronic (long-term).",
      "Inequality: income (rich get richer — top 10% earn ~50% income), wealth (land ownership — few own large tracts, most own small parcels), opportunity (education quality varies — private vs public, urban vs rural), regional (Nairobi vs north), gender (women earn less, fewer opportunities — despite doing much farm work); causes — colonial legacy (land alienation), education gaps, discriminatory practices, corruption, weak social safety nets; consequences — social tension, crime, low aggregate demand, political instability.",
      "Unemployment and infrastructure: unemployment — formal sector can't absorb workers (agriculture informal, manufacturing small, services growing); types — frictional (between jobs), structural (skills mismatch — graduates can't find work), cyclical (economic downturns), seasonal (agriculture); solutions — vocational training, entrepreneurship, labour-intensive growth, industrialisation. Infrastructure: roads (rural access poor — transport costs high), electricity (~75% connected but unreliable), water (~65% access), ICT (mobile penetration high — internet gap remains), ports/airports (Mombasa congestion); impact — high costs, reduced competitiveness, limited market access.",
    ],
    keyFacts: [
      { title: "Poverty", statement: "~36% below national poverty line." },
      {
        title: "Inequality",
        statement: "Gini ~0.4 — income, wealth, opportunity gaps.",
      },
      { title: "Unemployment", statement: "~40% youth — structural mismatch." },
    ],
    workedExample: {
      problem: "Why is youth unemployment high in Kenya?",
      steps: [
        "Formal sector too small.",
        "Education doesn't match job market skills.",
      ],
      answer:
        "Structural unemployment — graduates lack skills employers need; economy can't create enough jobs.",
    },
    commonMistakes: [
      "Thinking poverty is just lack of money — it's multi-dimensional",
      "Confusing unemployment types — structural vs frictional",
    ],
    realLifeLink:
      "Kenya's 'hustle economy' — informal sector employs ~80% — but with low incomes.",
  },
  principles: [
    {
      kind: "definition",
      title: "Absolute poverty",
      statement: "Below minimum subsistence needs.",
    },
    {
      kind: "principle",
      title: "Structural unemployment",
      statement: "Skills mismatch — jobs exist but workers lack skills.",
    },
  ],
  questions: [
    q1(
      "kceco-f4-x1-06",
      "foundation",
      "Absolute poverty means:",
      mcq(
        [
          "Below average income",
          "Below minimum subsistence needs",
          "Below national average",
          "Cannot afford luxury",
        ],
        1,
      ),
      "Below minimum subsistence needs",
      ["Cannot meet basic food, shelter, clothing.", "Match type."],
    ),
    q1(
      "kceco-f4-x1-07",
      "foundation",
      "Structural unemployment is caused by:",
      mcq(
        [
          "Economic downturn",
          "Skills mismatch — workers lack needed skills",
          "Seasonal work",
          "Voluntary exit",
        ],
        1,
      ),
      "Skills mismatch — workers lack needed skills",
      ["Economy changes but workers don't.", "Match type."],
    ),
    q1(
      "kceco-f4-x1-08",
      "standard",
      "Name two causes of inequality in Kenya.",
      text([
        "Colonial land alienation legacy",
        "Education quality gaps",
        "Gender discrimination",
        "Corruption",
        "Regional disparities",
        "Weak safety nets",
      ]),
      "Any two.",
      ["Historical and structural factors.", "List causes."],
    ),
    q1(
      "kceco-f4-x1-09",
      "standard",
      "The Gini coefficient measures:",
      mcq(
        ["Poverty rate", "Income inequality", "Employment rate", "GDP growth"],
        1,
      ),
      "Income inequality",
      ["0 = perfect equality, 1 = perfect inequality.", "Match measure."],
    ),
    q1(
      "kceco-f4-x1-10",
      "standard",
      "Kenya's youth unemployment is mainly:",
      mcq(
        ["Frictional", "Structural — skills mismatch", "Seasonal", "Voluntary"],
        1,
      ),
      "Structural — skills mismatch",
      ["Jobs exist but graduates lack skills.", "Match type."],
    ),
  ],
});

const economicPolicy = makeConcept({
  slug: "economic-policy-depth",
  title: "Economic policy in depth",
  summary:
    "Study economic policy — monetary, fiscal, trade and industrial policy in Kenya.",
  lesson: {
    objectives: [
      "Explain monetary and fiscal policy tools",
      "Describe trade and industrial policy",
      "Evaluate policy effectiveness",
    ],
    explanation: [
      "Monetary policy (Central Bank): tools — interest rates (raise to control inflation/reduce borrowing; lower to stimulate growth), open market operations (buy/sell government securities), reserve requirements (fraction banks must keep — affects lending), moral suasion (persuade banks); objectives — price stability (inflation ~5% target), economic growth, employment, exchange rate stability; challenges — transmission lags (6-18 months), informal sector beyond reach, global factors (oil prices, Fed rates).",
      "Fiscal policy (Treasury): tools — taxation (income tax, VAT, customs — progressive vs regressive), government spending (infrastructure, social services, subsidies); objectives — redistribute income, provide public goods, stabilise economy (counter-cyclical — spend more in recession, less in boom); Kenya specifics — tax revenue ~20% GDP (low for development needs), budget deficit ~5-6% GDP, debt ~60% GDP (risk threshold), infrastructure spending; challenges — corruption leaks, debt servicing crowds out development spending, tax evasion, informal sector hard to tax.",
      "Trade and industrial policy: trade — tariffs (protect local industry vs raise prices), quotas, trade agreements (AfCFTA, EAC, COMESA, AGOA), export promotion (EPAs, incentives), import substitution vs export-led; Kenya strategy — export-led (horticulture, tea, coffee), AfCFTA opportunities; industrial policy — special economic zones (SEZs — Athi River, Dongo Kundu), incentives (tax holidays, subsidised inputs), value addition (agro-processing, manufacturing); Vision 2030 — manufacturing target 15% GDP (currently ~10%); challenges — high costs (electricity, transport), corruption, skills gaps, competition from imports; 'industrialisation through agriculture' — process agriculture products before export.",
    ],
    keyFacts: [
      {
        title: "Monetary",
        statement: "CBK tools — rates, OMO, reserves, moral suasion.",
      },
      {
        title: "Fiscal",
        statement: "Treasury — taxes, spending, deficit management.",
      },
      {
        title: "Trade/Industrial",
        statement: "Tariffs, SEZs, value addition.",
      },
    ],
    workedExample: {
      problem: "How does Central Bank control inflation?",
      steps: [
        "Raise interest rates — reduces borrowing/spending.",
        "Open market operations — sell securities reducing money supply.",
      ],
      answer:
        "Tight monetary policy — higher rates and reduced money supply lower demand and prices.",
    },
    commonMistakes: [
      "Confusing monetary and fiscal — CBK vs Treasury",
      "Thinking policies work instantly — lags exist",
    ],
    realLifeLink:
      "Kenya's interest rates affect mortgages, business loans — CBK decisions impact daily life.",
  },
  principles: [
    {
      kind: "definition",
      title: "Monetary policy",
      statement: "Central bank management of money supply and interest rates.",
    },
    {
      kind: "principle",
      title: "Counter-cyclical fiscal",
      statement: "Spend more in recession, less in boom.",
    },
  ],
  questions: [
    q1(
      "kceco-f4-x1-11",
      "foundation",
      "Monetary policy is conducted by:",
      mcq(
        [
          "Treasury",
          "Central Bank of Kenya",
          "Parliament",
          "County governments",
        ],
        1,
      ),
      "Central Bank of Kenya",
      ["CBK manages money supply and interest rates.", "Match institution."],
    ),
    q1(
      "kceco-f4-x1-12",
      "foundation",
      "Fiscal policy involves:",
      mcq(
        [
          "Interest rates",
          "Government taxation and spending",
          "Money supply",
          "Exchange rates",
        ],
        1,
      ),
      "Government taxation and spending",
      ["Treasury manages budget.", "Match policy."],
    ),
    q1(
      "kceco-f4-x1-13",
      "standard",
      "Name two monetary policy tools.",
      text([
        "Interest rate adjustment",
        "Open market operations",
        "Reserve requirements",
        "Moral suasion",
        "Currency intervention",
      ]),
      "Any two.",
      ["CBK uses multiple instruments.", "List tools."],
    ),
    q1(
      "kceco-f4-x1-14",
      "standard",
      "A progressive tax system means:",
      mcq(
        [
          "Flat rate for all",
          "Higher rates for higher incomes",
          "Only rich pay",
          "No tax",
        ],
        1,
      ),
      "Higher rates for higher incomes",
      ["Redistributive — equity.", "Match system."],
    ),
    q1(
      "kceco-f4-x1-15",
      "standard",
      "Special Economic Zones aim to:",
      mcq(
        [
          "Increase taxes",
          "Attract investment through incentives",
          "Reduce exports",
          "Ban imports",
        ],
        1,
      ),
      "Attract investment through incentives",
      ["Tax holidays, better infrastructure.", "Match purpose."],
    ),
  ],
});

export const kcseEcoF4Extra: StrandSeed[] = [
  {
    slug: "extra-economics-f4",
    title: "Extra Economics F4",
    subStrands: [
      {
        slug: "growth-measurement",
        title: "Growth measurement",
        description: "GDP, GNP, HDI and limitations.",
        concepts: [growthDetail],
      },
      {
        slug: "development-challenges",
        title: "Development challenges",
        description: "Poverty, inequality, unemployment, infrastructure.",
        concepts: [developmentChallenges],
      },
      {
        slug: "economic-policy",
        title: "Economic policy",
        description: "Monetary, fiscal, trade and industrial policy.",
        concepts: [economicPolicy],
      },
    ],
  },
];
