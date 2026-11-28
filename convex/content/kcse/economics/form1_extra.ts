import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Economics — expansion                                  */
/* Covers: national income, price indices, unemployment and poverty,   */
/* development indicators and the role of government.                  */
/* ------------------------------------------------------------------ */

const nationalIncome = makeConcept({
  slug: "national-income",
  title: "National income",
  summary:
    "Describe national income concepts — GDP, GNP, per capita income — and their significance.",
  lesson: {
    objectives: [
      "Define national income, GDP and GNP",
      "Explain per capita income",
      "Discuss limitations of national income measures",
    ],
    explanation: [
      "National income is the total value of goods and services produced in a country in a year. Gross Domestic Product (GDP) measures output within a country's borders regardless of who owns the factors; Gross National Product (GNP) measures output by a country's citizens regardless of location. GDP = consumption + investment + government spending + net exports.",
      "Per capita income = national income ÷ population — average income per person; used to compare living standards between countries. Higher per capita income generally indicates higher living standards. Kenya's GDP is around $100+ billion; per capita income roughly $2,000-3,000 — middle-income status.",
      "Limitations: national income doesn't measure distribution (a country can be rich with poor majority), doesn't count informal economy (huge in Kenya — jua kali, mitumba), ignores non-market activities (home work), environmental costs and happiness. HDI (Human Development Index) combines income, education and health — better welfare measure. GDP can rise while poverty persists.",
    ],
    keyFacts: [
      { title: "GDP", statement: "Output within a country's borders." },
      { title: "GNP", statement: "Output by a country's citizens anywhere." },
      {
        title: "Per capita",
        statement: "National income ÷ population — average income.",
      },
    ],
    workedExample: {
      problem: "Why might a country with high GDP still have poverty?",
      steps: [
        "GDP measures total output, not distribution.",
        "Income may be concentrated in few hands.",
      ],
      answer:
        "High GDP doesn't guarantee shared prosperity — distribution matters; per capita income can still be low.",
    },
    commonMistakes: [
      "Confusing GDP and GNP — borders vs citizens",
      "Thinking GDP measures happiness or equity",
    ],
    realLifeLink:
      "Kenya's jua kali informal sector contributes hugely to GDP but is hard to measure — statistics understate real activity.",
  },
  principles: [
    {
      kind: "definition",
      title: "GDP",
      statement: "Total value of output produced within a country's borders.",
    },
    {
      kind: "definition",
      title: "Per capita income",
      statement: "National income divided by population.",
    },
  ],
  questions: [
    q1(
      "kceco-f1-x1-01",
      "foundation",
      "GDP measures:",
      mcq(
        [
          "Output by citizens abroad",
          "Output within a country's borders",
          "Total exports only",
          "Government revenue",
        ],
        1,
      ),
      "Output within a country's borders",
      ["GDP = domestic output.", "Match definition."],
    ),
    q1(
      "kceco-f1-x1-02",
      "foundation",
      "Per capita income is:",
      mcq(
        [
          "Total national income",
          "National income divided by population",
          "Minimum wage",
          "GDP growth rate",
        ],
        1,
      ),
      "National income divided by population",
      ["Per capita = average income per person.", "Match definition."],
    ),
    q1(
      "kceco-f1-x1-03",
      "standard",
      "State two limitations of national income measures.",
      text([
        "Doesn't measure distribution",
        "Ignores informal economy",
        "Ignores non-market work",
        "Ignores environmental costs",
        "Doesn't measure happiness",
      ]),
      "Any two.",
      [
        "GDP misses inequality, informal work and wellbeing.",
        "List limitations.",
      ],
    ),
    bq({
      key: "kceco-f1-x1-04",
      difficulty: "standard",
      prompt: "Differentiate between GDP and GNP.",
      answer: text([
        "GDP = output within borders; GNP = output by citizens anywhere",
        "GDP counts exports; GNP counts imports",
        "They are the same",
      ]),
      finalAnswer:
        "GDP measures output inside the country; GNP measures output by the country's citizens wherever they are.",
      steps: [
        ["GDP = territory-based measurement.", "GDP.", "B1"],
        ["GNP = citizenship-based measurement.", "GNP.", "A1"],
      ],
    }),
    q1(
      "kceco-f1-x1-05",
      "standard",
      "Kenya's large informal sector affects GDP because:",
      mcq(
        [
          "It increases GDP equally",
          "Much informal activity is unmeasured",
          "It reduces GDP always",
          "It only affects exports",
        ],
        1,
      ),
      "Much informal activity is unmeasured",
      [
        "Jua kali and mitumba trade are undercounted in statistics.",
        "Match effect.",
      ],
    ),
  ],
});

const priceIndices = makeConcept({
  slug: "price-indices-inflation",
  title: "Price indices and inflation",
  summary:
    "Describe price indices, inflation and their effects on the economy and households.",
  lesson: {
    objectives: [
      "Define price index and inflation",
      "Explain causes of inflation",
      "Describe effects of inflation",
    ],
    explanation: [
      "A price index measures changes in the general price level over time — comparing current prices to a base year. Kenya's main index is the Consumer Price Index (CPI), tracking prices of a basket of goods households buy (food, transport, housing, etc.). Inflation is a sustained rise in the general price level — money buys less over time.",
      "Causes of inflation: demand-pull (demand exceeds supply — too much money chasing few goods), cost-push (rising costs of production — fuel, wages, imported inputs push prices up), and monetary (government printing money or loose credit expands money supply). Kenya has faced cost-push inflation from fuel and food prices.",
      "Effects: hurts fixed-income earners (pensioners, salaried workers whose wages lag), erodes savings value, encourages borrowing ahead of repayment (debtors gain), creates uncertainty discouraging investment. Moderate inflation (2-3%) is normal in growing economies; high inflation (double digits) harms. Central banks control inflation via interest rates — Central Bank of Kenya raised rates to fight inflation.",
    ],
    keyFacts: [
      {
        title: "CPI",
        statement: "Consumer Price Index — tracks household price changes.",
      },
      {
        title: "Inflation",
        statement: "Sustained rise in general price level.",
      },
      {
        title: "Cost-push",
        statement: "Rising production costs push prices up.",
      },
    ],
    workedExample: {
      problem: "Why does inflation hurt savers?",
      steps: [
        "Prices rise but savings stay same in nominal terms.",
        "Real value of savings falls.",
      ],
      answer:
        "Inflation erodes purchasing power — saved money buys less over time unless interest exceeds inflation.",
    },
    commonMistakes: [
      "Confusing inflation with price rise of one good — it's general price level",
      "Thinking inflation is always bad — moderate inflation is normal",
    ],
    realLifeLink:
      "Kenyan households feel inflation when fuel and food prices rise — CPI tracks this monthly.",
  },
  principles: [
    {
      kind: "definition",
      title: "Inflation",
      statement:
        "A sustained rise in the general price level of goods and services.",
    },
    {
      kind: "definition",
      title: "Price index",
      statement: "Measure of price changes relative to a base period.",
    },
  ],
  questions: [
    q1(
      "kceco-f1-x1-06",
      "foundation",
      "Inflation is:",
      mcq(
        [
          "Fall in prices",
          "Sustained rise in general price level",
          "Rise in wages",
          "Increase in output",
        ],
        1,
      ),
      "Sustained rise in general price level",
      ["Inflation = general price increases over time.", "Match definition."],
    ),
    q1(
      "kceco-f1-x1-07",
      "foundation",
      "Kenya's main price index is:",
      mcq(
        [
          "GDP index",
          "Consumer Price Index (CPI)",
          "Export index",
          "Tax index",
        ],
        1,
      ),
      "Consumer Price Index (CPI)",
      ["CPI tracks household prices.", "Match index."],
    ),
    q1(
      "kceco-f1-x1-08",
      "standard",
      "State two causes of inflation.",
      text([
        "Demand-pull inflation",
        "Cost-push inflation",
        "Monetary expansion",
        "Too much supply",
        "Government printing money",
        "Rising production costs",
      ]),
      "Any two.",
      ["Demand-pull, cost-push and monetary causes.", "List causes."],
    ),
    bq({
      key: "kceco-f1-x1-09",
      difficulty: "standard",
      prompt: "How does inflation affect savers and borrowers differently?",
      answer: text([
        "Savers lose — money buys less; borrowers gain — repay with cheaper money",
        "Both lose equally",
        "Both gain equally",
      ]),
      finalAnswer:
        "Inflation hurts savers (purchasing power falls) but benefits borrowers (repay loans with less valuable money).",
      steps: [
        ["Savers' money loses value as prices rise.", "Savers.", "B1"],
        [
          "Borrowers repay fixed amounts with money worth less.",
          "Borrowers.",
          "A1",
        ],
      ],
    }),
    q1(
      "kceco-f1-x1-10",
      "standard",
      "The Central Bank controls inflation mainly by:",
      mcq(
        [
          "Printing money",
          "Adjusting interest rates",
          "Setting prices directly",
          "Banning imports",
        ],
        1,
      ),
      "Adjusting interest rates",
      ["CBK raises rates to reduce money supply and inflation.", "Match tool."],
    ),
  ],
});

const unemployment = makeConcept({
  slug: "unemployment-and-poverty",
  title: "Unemployment and poverty",
  summary:
    "Describe unemployment, its causes and effects, and the problem of poverty.",
  lesson: {
    objectives: [
      "Define unemployment and its types",
      "Explain causes of unemployment",
      "Describe poverty and its causes",
    ],
    explanation: [
      "Unemployment is when people willing and able to work cannot find jobs. Types: frictional (between jobs — short-term), structural (skills mismatch — jobs exist but workers lack skills), cyclical (economic downturn), seasonal (farming seasons) and disguised (working but underutilised — e.g. casual labour with no security). Kenya's youth unemployment is among the highest in the region — millions of school leavers enter a job market creating too few formal jobs.",
      "Causes of unemployment: rapid population growth outpacing job creation, education not matching job market skills, limited industries and investment, rural-urban migration flooding cities, corruption and poor governance, technological change eliminating jobs, and the informal sector absorbing workers without security or growth.",
      "Poverty is lack of basic necessities — food, shelter, clothing, health, education. Causes: low incomes, unemployment, inequality, poor education, corruption, disease, and dependence on rain-fed agriculture. Effects: poor health, limited education, high birth rates, crime, and intergenerational poverty. Solutions: job creation, skills training (TVET), social protection (cash transfers), affordable credit, agricultural support and good governance.",
    ],
    keyFacts: [
      {
        title: "Unemployment",
        statement: "Able and willing workers without jobs.",
      },
      {
        title: "Structural unemployment",
        statement: "Skills don't match available jobs.",
      },
      {
        title: "Poverty",
        statement: "Lack of basic necessities for a decent life.",
      },
    ],
    workedExample: {
      problem: "Why is youth unemployment high in Kenya?",
      steps: [
        "Population growth outpaces job creation.",
        "Education doesn't match market needs; few formal jobs.",
      ],
      answer:
        "Youth unemployment is high because job creation lags population growth and graduates lack market-relevant skills.",
    },
    commonMistakes: [
      "Thinking unemployment only means no job at all — includes underemployment",
      "Believing poverty is only about money — includes lack of health, education, dignity",
    ],
    realLifeLink:
      "Kenya's Hustler Fund and Youth Fund try to turn unemployed youth into entrepreneurs — creating jobs instead of waiting for them.",
  },
  principles: [
    {
      kind: "definition",
      title: "Unemployment",
      statement: "Situation where able and willing workers cannot find jobs.",
    },
    {
      kind: "definition",
      title: "Poverty",
      statement: "Lack of resources to meet basic human needs.",
    },
  ],
  questions: [
    q1(
      "kceco-f1-x1-11",
      "foundation",
      "Unemployment is:",
      mcq(
        [
          "Having too many jobs",
          "Able and willing workers without jobs",
          "Working too much",
          "Being too young",
        ],
        1,
      ),
      "Able and willing workers without jobs",
      ["Unemployment = willing workers without jobs.", "Match definition."],
    ),
    q1(
      "kceco-f1-x1-12",
      "foundation",
      "Structural unemployment occurs when:",
      mcq(
        [
          "Economy booms",
          "Workers' skills don't match available jobs",
          "It's harvest season",
          "People refuse to work",
        ],
        1,
      ),
      "Workers' skills don't match available jobs",
      ["Skills mismatch = structural unemployment.", "Match type."],
    ),
    q1(
      "kceco-f1-x1-13",
      "standard",
      "State two causes of unemployment in Kenya.",
      text([
        "Rapid population growth",
        "Education not matching jobs",
        "Limited industries",
        "Rural-urban migration",
        "Corruption",
        "Technological change",
      ]),
      "Any two.",
      [
        "Job creation lags population; skills mismatch; few industries.",
        "List causes.",
      ],
    ),
    bq({
      key: "kceco-f1-x1-14",
      difficulty: "standard",
      prompt: "What is poverty and name one cause.",
      answer: text([
        "Lack of basic necessities — food, shelter, health, education",
        "Causes: low income, unemployment, inequality, poor education",
        "Causes: corruption, disease, dependence on rain-fed farming",
      ]),
      finalAnswer:
        "Poverty = lack of basic necessities; caused by low income, unemployment, inequality, poor education.",
      steps: [
        ["Poverty = inability to meet basic needs.", "Definition.", "B1"],
        [
          "Causes include low income, unemployment and inequality.",
          "Causes.",
          "A1",
        ],
      ],
    }),
    q1(
      "kceco-f1-x1-15",
      "standard",
      "Disguised unemployment means:",
      mcq(
        [
          "No one is working",
          "People work but are underutilised",
          "Everyone has two jobs",
          "Jobs are hidden",
        ],
        1,
      ),
      "People work but are underutilised",
      [
        "Workers appear employed but contribute little — e.g. casual labour.",
        "Match type.",
      ],
    ),
  ],
});

const development = makeConcept({
  slug: "development-indicators",
  title: "Development indicators",
  summary:
    "Describe indicators of development — HDI, literacy, life expectancy, income — and compare developed and developing countries.",
  lesson: {
    objectives: [
      "Define development and its indicators",
      "Describe the Human Development Index",
      "Compare developed and developing countries",
    ],
    explanation: [
      "Development is improvement in living standards and wellbeing — not just income but health, education, freedom and dignity. Indicators measure development: per capita income/GDP, literacy rate, life expectancy, infant mortality, access to clean water, electricity, sanitation, and the Human Development Index (HDI) combining income, education and health.",
      "Developed countries (e.g. USA, UK, Japan, Germany) have high incomes, advanced technology, good infrastructure, high literacy and life expectancy, industrial economies and stable governance. Developing countries (most of Africa including Kenya) have lower incomes, agriculture-dependent economies, limited infrastructure, lower literacy and life expectancy, and are industrialising. Kenya is lower-middle-income — developing but progressing.",
      "The HDI ranks countries 0-1 on health (life expectancy), education (mean and expected years of schooling) and income (GNI per capita). Norway tops HDI (~0.96); Kenya ranks ~0.6 — medium human development. Other measures: Gender Development Index, inequality-adjusted HDI, Multidimensional Poverty Index. Development requires balanced progress — Kenya's Vision 2030 aims for newly industrialised country status.",
    ],
    keyFacts: [
      {
        title: "HDI",
        statement:
          "Combines income, education and health — ranks countries 0-1.",
      },
      {
        title: "Developed",
        statement: "High income, industrial, good infrastructure and services.",
      },
      {
        title: "Developing",
        statement: "Lower income, agriculture-dependent, industrialising.",
      },
    ],
    workedExample: {
      problem: "Why use HDI instead of just GDP per capita?",
      steps: [
        "HDI includes health and education, not just income.",
        "It better reflects people's actual wellbeing.",
      ],
      answer:
        "HDI measures health, education and income together — a fuller picture of development than income alone.",
    },
    commonMistakes: [
      "Confusing growth with development — growth is income; development is wellbeing",
      "Thinking development is only about money",
    ],
    realLifeLink:
      "Kenya's Vision 2030 targets 'newly industrialised country' status — development measured by HDI and more.",
  },
  principles: [
    {
      kind: "definition",
      title: "Development",
      statement:
        "Improvement in living standards, health, education and wellbeing.",
    },
    {
      kind: "definition",
      title: "HDI",
      statement:
        "Index combining income, education and health to rank countries.",
    },
  ],
  questions: [
    q1(
      "kceco-f1-x1-16",
      "foundation",
      "HDI stands for:",
      mcq(
        [
          "Human Development Index",
          "High Daily Income",
          "Health and Diet Index",
          "Housing Development Index",
        ],
        0,
      ),
      "Human Development Index",
      ["HDI combines income, education, health.", "Match acronym."],
    ),
    q1(
      "kceco-f1-x1-17",
      "foundation",
      "Which is NOT a development indicator?",
      mcq(
        [
          "Literacy rate",
          "Life expectancy",
          "Access to clean water",
          "Number of languages spoken",
        ],
        3,
      ),
      "Number of languages spoken",
      [
        "Indicators measure wellbeing — literacy, health, income, services.",
        "Match indicator.",
      ],
    ),
    q1(
      "kceco-f1-x1-18",
      "standard",
      "Name the three components of HDI.",
      text([
        "Health (life expectancy)",
        "Education (schooling)",
        "Income (GNI per capita)",
        "Happiness survey",
        "Forest cover",
      ]),
      "Health, education and income/GNI per capita.",
      ["HDI = health + education + income.", "List components."],
    ),
    bq({
      key: "kceco-f1-x1-19",
      difficulty: "standard",
      prompt: "Differentiate developed and developing countries.",
      answer: text([
        "Developed: high income, industrial, good services; Developing: lower income, agriculture-dependent, industrialising",
        "Developed countries are in Africa; developing in Europe",
        "No real difference",
      ]),
      finalAnswer:
        "Developed = high income/industrial; developing = lower income/agriculture-dependent — Kenya is developing.",
      steps: [
        ["Developed: high income, technology, services.", "Developed.", "B1"],
        [
          "Developing: lower income, agriculture, industrialising.",
          "Developing.",
          "A1",
        ],
      ],
    }),
    q1(
      "kceco-f1-x1-20",
      "standard",
      "Kenya's Vision 2030 aims to make Kenya:",
      mcq(
        [
          "A developed country immediately",
          "A newly industrialised country",
          "A monarchy",
          "A single-party state",
        ],
        1,
      ),
      "A newly industrialised country",
      ["Vision 2030 targets NIC status by 2030.", "Match goal."],
    ),
  ],
});

const governmentRole = makeConcept({
  slug: "government-role-economy",
  title: "The role of government in the economy",
  summary:
    "Describe how government influences the economy — taxation, spending, regulation and provision of services.",
  lesson: {
    objectives: [
      "Explain government's economic roles",
      "Describe taxation and government spending",
      "Explain regulation and provision of services",
    ],
    explanation: [
      "Government plays several economic roles: provider of public goods (roads, security, education, health — things markets underprovide), regulator (laws ensuring fair competition, safety, environmental protection), stabiliser (managing inflation, employment, growth through fiscal and monetary policy) and distributor (taxation and spending to reduce inequality).",
      "Taxation funds government — direct taxes (pay-as-you-earn income tax, corporation tax on companies) and indirect taxes (VAT on goods, customs duty on imports, excise on specific goods). Government spending goes to salaries, infrastructure, healthcare, education, subsidies. The budget balances revenue and spending — Kenya's budget runs deficits funded by borrowing.",
      "Regulation includes: competition law (preventing monopolies), labour laws (minimum wage, working conditions), environmental regulation (pollution control), financial regulation (Central Bank oversight of banks). Provision: free primary education, subsidised healthcare (SHA), rural electrification, agricultural support (subsidised fertiliser). Government also runs state corporations — Kenya Airways, KPLC, Kenya Pipeline.",
    ],
    keyFacts: [
      {
        title: "Public goods",
        statement: "Roads, security, education — underprovided by markets.",
      },
      {
        title: "Direct taxes",
        statement: "Income tax, corporation tax — paid directly.",
      },
      {
        title: "Indirect taxes",
        statement: "VAT, customs duty — included in prices.",
      },
    ],
    workedExample: {
      problem: "Why does government provide free primary education?",
      steps: [
        "Education is a public good markets underprovide.",
        "It benefits society — literate workforce.",
      ],
      answer:
        "Government provides education because it's a public good with social benefits — markets alone would underprovide it.",
    },
    commonMistakes: [
      "Thinking government only collects taxes — it also spends, regulates, provides",
      "Confusing direct and indirect taxes",
    ],
    realLifeLink:
      "Kenya's free primary education and subsidised fertiliser are government economic interventions.",
  },
  principles: [
    {
      kind: "definition",
      title: "Public good",
      statement:
        "Good that markets underprovide — benefits all, hard to exclude.",
    },
    {
      kind: "principle",
      title: "Fiscal policy",
      statement:
        "Government use of taxation and spending to manage the economy.",
    },
  ],
  questions: [
    q1(
      "kceco-f1-x1-21",
      "foundation",
      "VAT is an example of:",
      mcq(["Direct tax", "Indirect tax", "Income tax", "Corporation tax"], 1),
      "Indirect tax",
      ["VAT is included in prices — indirect tax.", "Match tax type."],
    ),
    q1(
      "kceco-f1-x1-22",
      "foundation",
      "Public goods include:",
      mcq(
        ["Private cars", "Roads and security", "Restaurants", "Clothing shops"],
        1,
      ),
      "Roads and security",
      [
        "Public goods benefit all and are underprovided by markets.",
        "Match good.",
      ],
    ),
    q1(
      "kceco-f1-x1-23",
      "standard",
      "State two roles of government in the economy.",
      text([
        "Providing public goods",
        "Regulating business",
        "Stabilising the economy",
        "Redistributing income",
        "Collecting taxes",
        "Running state corporations",
      ]),
      "Any two.",
      [
        "Government provides, regulates, stabilises, redistributes.",
        "List roles.",
      ],
    ),
    bq({
      key: "kceco-f1-x1-24",
      difficulty: "standard",
      prompt: "Differentiate direct and indirect taxes.",
      answer: text([
        "Direct: income/corporation tax paid directly; Indirect: VAT/customs included in prices",
        "Direct taxes are higher; indirect are lower",
        "Both are the same",
      ]),
      finalAnswer:
        "Direct taxes paid directly by taxpayer; indirect taxes embedded in goods' prices.",
      steps: [
        ["Direct: income tax, corporation tax.", "Direct.", "B1"],
        ["Indirect: VAT, customs duty — in prices.", "Indirect.", "A1"],
      ],
    }),
    q1(
      "kceco-f1-x1-25",
      "standard",
      "The government's budget is:",
      mcq(
        [
          "Only income",
          "Plan of revenue and spending",
          "Only spending",
          "Only borrowing",
        ],
        1,
      ),
      "Plan of revenue and spending",
      ["Budget = expected income vs expenditure.", "Match term."],
    ),
  ],
});

export const kcseEcoF1Extra: StrandSeed[] = [
  {
    slug: "extra-economics",
    title: "Extra Economics",
    subStrands: [
      {
        slug: "national-income",
        title: "National income",
        description: "GDP, GNP, per capita income and limitations.",
        concepts: [nationalIncome],
      },
      {
        slug: "price-indices",
        title: "Price indices and inflation",
        description: "CPI, causes and effects of inflation.",
        concepts: [priceIndices],
      },
      {
        slug: "unemployment-poverty",
        title: "Unemployment and poverty",
        description: "Types and causes of unemployment; poverty problem.",
        concepts: [unemployment],
      },
      {
        slug: "development",
        title: "Development indicators",
        description: "HDI, developed vs developing countries.",
        concepts: [development],
      },
      {
        slug: "government-role",
        title: "Government role",
        description:
          "Government's economic roles — provision, regulation, stabilisation.",
        concepts: [governmentRole],
      },
    ],
  },
];
