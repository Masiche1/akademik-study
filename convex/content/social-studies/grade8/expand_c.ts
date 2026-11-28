import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 8 Social Studies (Junior School), expansion strand C.
 * Strand: Economic Activities, Development and Sustainability.
 * Covers the factors of production and types of employment, plus
 * development, its indicators and sustainable development. The
 * existing Grade 8 strands already cover environment degradation and
 * conservation, economic sectors, trade and markets, democracy,
 * citizenship, rights, peace and people relationships, so this strand
 * avoids repeating those topics. Key prefix: ss8c-. */

const factorsTable = table(
  ["Factor of production", "Meaning", "Example in Kenya"],
  [
    [
      "Land",
      "Natural resources used in production",
      "Fertile soil, minerals, forests, rivers",
    ],
    [
      "Labour",
      "Human effort and skills",
      "Farm workers, teachers, builders, drivers",
    ],
    [
      "Capital",
      "Money, tools and buildings used to produce",
      "Tractors, shops, machinery, savings",
    ],
    [
      "Entrepreneurship",
      "The person who organises the other factors",
      "A farmer who decides what to plant",
    ],
  ],
  "The four factors of production",
);

const productionFlow = flow(
  "From resources to development",
  [
    [
      "Combine factors",
      "Land, labour, capital and entrepreneurship work together.",
    ],
    [
      "Produce goods and services",
      "Farms grow crops, factories make products and services are provided.",
    ],
    [
      "Trade and exchange",
      "Goods and services are sold for money at markets and shops.",
    ],
    [
      "Income and savings",
      "Workers and business owners earn money and save part of it.",
    ],
    [
      "Development",
      "Income is used for education, health, housing and better living.",
    ],
  ],
  { caption: "Production, trade and income build development." },
);

const employmentTable = table(
  ["Type of employment", "Description", "Example"],
  [
    [
      "Formal employment",
      "Regular paid work with a contract and benefits",
      "A teacher in a public school",
    ],
    [
      "Informal employment",
      "Work without a formal contract or benefits",
      "A vegetable seller at a market",
    ],
    [
      "Self-employment",
      "Working for yourself by running a business",
      "A boda-boda rider or a tailor",
    ],
    [
      "Unemployment",
      "Able and willing to work but without a job",
      "A graduate still seeking work",
    ],
  ],
  "Types of employment in Kenya",
);

const developmentTable = table(
  ["Indicator of development", "What it measures", "Example"],
  [
    [
      "Health",
      "Quality of life and access to care",
      "Life expectancy, hospitals, immunisation",
    ],
    [
      "Education",
      "Knowledge and skills of people",
      "School enrolment and literacy",
    ],
    [
      "Income",
      "Economic wellbeing",
      "Average earnings and poverty levels",
    ],
    [
      "Infrastructure",
      "Facilities that support daily life",
      "Roads, water, electricity and markets",
    ],
  ],
  "Indicators used to measure development",
);

const sustainabilityRing = ring(
  "Principles of sustainable development",
  [
    [
      "Meet needs",
      "Provide food, water, shelter and jobs for today's people.",
    ],
    [
      "Protect resources",
      "Use land, water and forests without destroying them.",
    ],
    [
      "Think ahead",
      "Leave a healthy environment for future generations.",
    ],
    [
      "Balance",
      "Develop the economy without harming people or nature.",
    ],
  ],
  {
    centre: "Sustainability",
    caption: "Development that lasts benefits everyone, now and later.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Economic Activities, Development and Sustainability          */
/* ------------------------------------------------------------------ */

export const socialStudies8ExpandC: StrandSeed = {
  slug: "economic-activities-development-and-sustainability",
  title: "Economic Activities, Development and Sustainability",
  subStrands: [
    {
      slug: "economic-activities-and-development",
      title: "Economic Activities and Development",
      description:
        "Explain the factors of production, types of employment and what development means for Kenya.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "factors-of-production-and-employment",
          title: "Factors of production and employment",
          summary:
            "Describe land, labour, capital and entrepreneurship and the types of employment in Kenya.",
          lesson: {
            objectives: [
              "Define the four factors of production",
              "Classify economic activities by factor",
              "Describe formal, informal and self-employment and unemployment",
            ],
            explanation: [
              "Production is the process of making goods and services. Every production process uses four factors of production: land, labour, capital and entrepreneurship. Land means natural resources such as soil, water, forests and minerals. Labour is the human effort and skills used in work. Capital is money, tools, machines and buildings used to produce. Entrepreneurship is the ability and willingness of a person to organise the other factors and take risks to produce goods or services.",
              "All four factors must work together. A farmer needs land to plant on, labour to dig and weed, capital such as seeds and a jembe, and entrepreneurship to decide what to grow and where to sell. Without one factor, production is difficult or impossible.",
              "Employment is work done for pay or income. Formal employment has a contract, regular salary and benefits such as leave and pension. Informal employment has no contract or benefits — a vegetable seller or a casual worker is informal. Self-employment means running your own business, like a tailor or boda-boda rider. Unemployment is being able and willing to work but having no job.",
              "Kenya faces high unemployment, especially among young people. Causes include rapid population growth, few industries, mismatch between skills and jobs, and limited capital for business. Solutions include skills training, encouraging self-employment, supporting small businesses and attracting investment. The informal sector gives many Kenyans income even without formal jobs.",
            ],
            keyFacts: [
              {
                title: "Factors of production",
                statement:
                  "Land, labour, capital and entrepreneurship — all needed to produce goods and services.",
              },
              {
                title: "Land",
                statement:
                  "Natural resources such as soil, water, forests and minerals.",
              },
              {
                title: "Labour",
                statement: "Human effort and skills used in production.",
              },
              {
                title: "Employment types",
                statement:
                  "Formal, informal, self-employment and unemployment.",
              },
            ],
            workedExample: {
              problem:
                "A carpenter in Kisumu buys wood, uses his skills and tools, and builds furniture for sale. Identify the four factors of production in this case.",
              steps: [
                "Wood is a natural resource: land.",
                "The carpenter's effort and skill: labour.",
                "Tools and money used: capital.",
                "The carpenter's idea and organisation: entrepreneurship.",
              ],
              answer:
                "Land (wood), labour (carpenter's skill), capital (tools and money), entrepreneurship (organising the work)",
            },
            commonMistakes: [
              "Thinking only land is a factor of production — all four factors are needed",
              "Confusing capital with money only — capital includes tools, machines and buildings",
              "Believing self-employment is not real work — running your own business is employment",
              "Assuming unemployment means laziness — many unemployed people lack jobs or skills",
            ],
            realLifeLink:
              "M-Pesa agents, boda-boda riders and market sellers show how Kenyans create income through self-employment and the informal sector.",
            diagrams: [factorsTable, productionFlow, employmentTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Factors of production",
              statement:
                "Land, labour, capital and entrepreneurship — the resources needed to produce goods and services.",
            },
            {
              kind: "principle",
              title: "Interdependence",
              statement:
                "All four factors must combine for production to succeed.",
            },
            {
              kind: "principle",
              title: "Employment",
              statement:
                "Work can be formal, informal or self-employment; unemployment means willing workers without jobs.",
            },
          ],
          questions: [
            q1(
              "ss8c-prod-01",
              "foundation",
              "The four factors of production are land, labour, capital and:",
              mcq(
                [
                  "Trade",
                  "Entrepreneurship",
                  "Government",
                  "Population",
                ],
                1,
              ),
              "Entrepreneurship",
              ["Recall the four factors of production."],
            ),
            q1(
              "ss8c-prod-02",
              "foundation",
              "Labour as a factor of production refers to:",
              mcq(
                [
                  "Money used for business",
                  "Human effort and skills used in work",
                  "Machines and tools",
                  "Natural resources like soil",
                ],
                1,
              ),
              "Human effort and skills used in work",
              ["Labour is the work people do."],
            ),
            q1(
              "ss8c-prod-03",
              "foundation",
              "Which of the following is an example of capital?",
              mcq(
                [
                  "A farmer's sweat",
                  "A tractor used on a farm",
                  "Rain falling on a field",
                  "A worker's idea",
                ],
                1,
              ),
              "A tractor used on a farm",
              ["Capital means tools, machines and money used in production."],
            ),
            q1(
              "ss8c-prod-04",
              "foundation",
              "Entrepreneurship is best described as:",
              mcq(
                [
                  "The money saved in a bank",
                  "The ability to organise factors of production and take risks",
                  "The soil used for farming",
                  "The number of workers in a factory",
                ],
                1,
              ),
              "The ability to organise factors of production and take risks",
              ["Entrepreneurship organises production."],
            ),
            q1(
              "ss8c-prod-05",
              "foundation",
              "A teacher in a school is providing which factor of production?",
              mcq(["Land", "Labour", "Capital", "Natural resources"], 1),
              "Labour",
              ["Teaching is human effort and skill."],
            ),
            q1(
              "ss8c-prod-06",
              "foundation",
              "Formal employment is work that:",
              mcq(
                [
                  "Has no contract and no benefits",
                  "Has a contract, regular pay and benefits",
                  "Is done only by family members",
                  "Is always unpaid",
                ],
                1,
              ),
              "Has a contract, regular pay and benefits",
              ["Formal jobs have contracts and benefits."],
            ),
            q1(
              "ss8c-prod-07",
              "foundation",
              "Which of the following is an example of self-employment?",
              mcq(
                [
                  "A civil servant",
                  "A boda-boda rider running his own business",
                  "A factory worker",
                  "An army officer",
                ],
                1,
              ),
              "A boda-boda rider running his own business",
              ["Self-employment means working for yourself."],
            ),
            q1(
              "ss8c-prod-08",
              "standard",
              "Classify each item under the correct factor of production: (a) fertile soil, (b) a builder's skills, (c) a sewing machine.",
              text([
                "(a) land, (b) labour, (c) capital",
                "land, labour, capital",
                "soil is land, skills are labour, machine is capital",
              ]),
              "(a) land, (b) labour, (c) capital",
              ["Match each item to its factor."],
            ),
            q1(
              "ss8c-prod-09",
              "standard",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Formal employment",
                  "Informal employment",
                  "Unemployment",
                  "Retirement",
                ],
                1,
              ),
              "Informal employment",
              [
                "A vegetable seller has no contract or benefits, so it is informal work.",
              ],
              employmentTable,
            ),
            q1(
              "ss8c-prod-10",
              "standard",
              "What is the difference between formal and informal employment?",
              text([
                "formal employment has a contract, regular pay and benefits; informal work has no contract or benefits",
                "formal jobs are permanent with benefits; informal jobs are casual without benefits",
                "formal = contract and salary; informal = no contract, no benefits",
              ]),
              "Formal has contract, pay and benefits; informal lacks them",
              ["Compare the two types clearly."],
            ),
            q1(
              "ss8c-prod-11",
              "standard",
              "A shopkeeper buys goods for KSh 2,000 and sells them for KSh 2,500. Calculate the profit made.",
              num(500, "KSh"),
              "KSh 500",
              [
                "Profit = selling price - buying price = 2500 - 2000.",
                "Profit = KSh 500.",
              ],
            ),
            q1(
              "ss8c-prod-12",
              "standard",
              "Study the diagram. Which stage is missing after 'Income and savings'?",
              mcq(
                [
                  "Buying land",
                  "Using income for education, health, housing and better living",
                  "Paying taxes only",
                  "Closing the business",
                ],
                1,
              ),
              "Using income for education, health, housing and better living",
              ["Income is used to improve living standards."],
              flow("From resources to development", [
                [
                  "Combine factors",
                  "Land, labour, capital and entrepreneurship work together.",
                ],
                [
                  "Produce goods and services",
                  "Farms grow crops, factories make products and services are provided.",
                ],
                ["Trade and exchange", "Goods and services are sold for money."],
                ["Income and savings", "Workers earn money and save part of it."],
                ["?", "Income is used to improve living standards."],
              ]),
            ),
            q1(
              "ss8c-prod-13",
              "standard",
              "Explain why the four factors of production must work together.",
              text([
                "each factor alone cannot produce goods; land needs labour, capital and entrepreneurship to produce",
                "production needs resources, work, tools and an organiser — removing one stops production",
                "all four factors are interdependent; none can produce alone",
              ]),
              "Each factor alone is insufficient; they must combine to produce",
              ["Explain the interdependence of factors."],
            ),
            bq({
              key: "ss8c-prod-14",
              difficulty: "standard",
              prompt:
                "State three causes of unemployment among young people in Kenya.",
              answer: text([
                "rapid population growth; few industries and jobs; mismatch between skills and available jobs",
                "few jobs, lack of skills and limited capital for business",
                "population growth, limited industries and skills mismatch",
              ]),
              finalAnswer:
                "e.g. rapid population growth, few industries and skills mismatch",
              steps: [
                [
                  "Identify causes of unemployment.",
                  "Think of supply of jobs versus demand.",
                  "B1",
                ],
                ["Give three causes.", "One mark per correct cause, max 3.", "A1"],
              ],
              notes: ["Accept any three valid causes of unemployment."],
            }),
            q1(
              "ss8c-prod-15",
              "standard",
              "How does self-employment help reduce unemployment?",
              text([
                "people create their own jobs by starting businesses instead of waiting for employers",
                "self-employment turns job seekers into job creators; it generates income and may create work for others",
                "running your own business provides income without needing a formal employer",
              ]),
              "Self-employment creates income and jobs without waiting for employers",
              ["Self-employment is a solution to unemployment."],
            ),
            q1(
              "ss8c-prod-16",
              "advanced",
              "Kenya has many young people and few formal jobs. Explain why high unemployment is a serious problem for development.",
              text([
                "unemployed youth waste their skills, increase poverty and may turn to crime; the economy loses their potential contribution",
                "unemployment means lost income, wasted talent and social problems like crime and poverty",
                "idle young people cannot contribute to production, slowing national development",
              ]),
              "Unemployment wastes skills, deepens poverty and slows development",
              ["Link unemployment to lost production and social problems."],
            ),
            q1(
              "ss8c-prod-17",
              "advanced",
              "Evaluate the contribution of the informal sector to Kenya's economy.",
              text([
                "it provides income and jobs to many people who lack formal employment; it also gives the government tax revenue, though it lacks regulation and security",
                "the informal sector employs millions and supports families, but workers lack benefits and the government loses taxes",
                "it is a major source of employment and income but has problems of insecurity and low pay",
              ]),
              "It gives jobs and income but lacks security and regulation",
              ["Weigh benefits against problems of the informal sector."],
            ),
            q1(
              "ss8c-prod-18",
              "advanced",
              "A Form Four leaver has KSh 20,000 saved and wants to start a business. Suggest two businesses she could start using the factors of production.",
              text([
                "a vegetable stall or food kiosk using land (space), labour (herself), capital (KSh 20,000) and her entrepreneurship; or a phone accessories shop",
                "a small shop, salon or tailoring business — she provides entrepreneurship and labour, capital buys stock and tools",
                "any small business like a kiosk, salon or boda services using her savings as capital",
              ]),
              "e.g. a vegetable kiosk or tailoring business using savings as capital",
              [
                "Apply the factors of production to a real business idea.",
              ],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "development-and-sustainability",
          title: "Development and sustainability",
          summary:
            "Define development, identify its indicators and explain sustainable development in Kenya.",
          lesson: {
            objectives: [
              "Define development and its indicators",
              "Describe challenges to development in Kenya",
              "Explain sustainable development and Vision 2030",
            ],
            explanation: [
              "Development is the process of improving people's lives by raising incomes, improving health and education, and providing better services. Development is more than money — it includes wellbeing, skills, opportunities and quality of life. Kenya is a developing country working to improve the lives of its people.",
              "We measure development using indicators such as health (life expectancy, hospitals), education (literacy, school enrolment), income (average earnings, poverty levels) and infrastructure (roads, water, electricity, markets). Countries with high scores on these indicators are developed; countries with low scores are developing or underdeveloped.",
              "Kenya faces many challenges to development: poverty, unemployment, diseases, poor infrastructure in some areas, corruption and rapid population growth. These problems slow progress and must be addressed through good policies, investment and responsible leadership.",
              "Sustainable development means meeting the needs of people today without harming the environment or the ability of future generations to meet their own needs. Kenya's Vision 2030 is the national development plan that aims to make Kenya a middle-income country with high quality of life by 2030. It focuses on infrastructure, manufacturing, tourism and social services while protecting the environment.",
            ],
            keyFacts: [
              {
                title: "Development",
                statement:
                  "Improving people's lives through income, health, education and services.",
              },
              {
                title: "Indicators",
                statement:
                  "Health, education, income and infrastructure measure development.",
              },
              {
                title: "Sustainable development",
                statement:
                  "Meeting today's needs without harming the environment or future generations.",
              },
              {
                title: "Vision 2030",
                statement:
                  "Kenya's plan to become a middle-income country with high quality of life.",
              },
            ],
            workedExample: {
              problem:
                "A county builds a new hospital, improves schools and provides clean water. Which indicators of development are being improved?",
              steps: [
                "Hospital and clean water improve health.",
                "Schools improve education.",
                "Together they raise quality of life.",
              ],
              answer: "Health and education indicators",
            },
            commonMistakes: [
              "Thinking development means only more money — it includes health, education and services",
              "Believing development can happen by destroying the environment — sustainability requires balance",
              "Assuming all counties develop at the same speed — development varies by region",
              "Confusing economic growth with development — growth alone does not guarantee better lives",
            ],
            realLifeLink:
              "Kenya's Vision 2030 and county development plans build roads, hospitals and schools to raise living standards while protecting natural resources.",
            diagrams: [developmentTable, sustainabilityRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Development",
              statement:
                "The process of improving people's lives through income, health, education and services.",
            },
            {
              kind: "property",
              title: "Indicators",
              statement:
                "Health, education, income and infrastructure show how developed a country is.",
            },
            {
              kind: "principle",
              title: "Sustainability",
              statement:
                "Development must meet today's needs without harming the future.",
            },
          ],
          questions: [
            q1(
              "ss8c-dev-01",
              "foundation",
              "Development is best described as:",
              mcq(
                [
                  "Only building big cities",
                  "Improving people's lives through income, health, education and services",
                  "Selling more goods abroad",
                  "Printing more money",
                ],
                1,
              ),
              "Improving people's lives through income, health, education and services",
              ["Recall the definition of development."],
            ),
            q1(
              "ss8c-dev-02",
              "foundation",
              "Which of the following is an indicator of development?",
              mcq(
                [
                  "Number of cows in a village",
                  "Access to hospitals and clean water",
                  "Size of a market",
                  "Number of songs a country has",
                ],
                1,
              ),
              "Access to hospitals and clean water",
              ["Health services are a development indicator."],
            ),
            q1(
              "ss8c-dev-03",
              "foundation",
              "Sustainable development means:",
              mcq(
                [
                  "Using all resources as fast as possible",
                  "Meeting today's needs without harming the environment or future generations",
                  "Developing only the capital city",
                  "Stopping all economic activity",
                ],
                1,
              ),
              "Meeting today's needs without harming the environment or future generations",
              ["Sustainability balances present and future needs."],
            ),
            q1(
              "ss8c-dev-04",
              "foundation",
              "Vision 2030 is:",
              mcq(
                [
                  "A football tournament",
                  "Kenya's national development plan to become a middle-income country",
                  "A type of currency",
                  "A school subject",
                ],
                1,
              ),
              "Kenya's national development plan to become a middle-income country",
              ["Vision 2030 is Kenya's development blueprint."],
            ),
            q1(
              "ss8c-dev-05",
              "foundation",
              "A developed country is one that has:",
              mcq(
                [
                  "Many poor people",
                  "High income, good health services and education",
                  "Few schools",
                  "No roads",
                ],
                1,
              ),
              "High income, good health services and education",
              ["Developed countries score high on development indicators."],
            ),
            q1(
              "ss8c-dev-06",
              "foundation",
              "Which of the following is a challenge to development in Kenya?",
              mcq(
                [
                  "Too many hospitals",
                  "Poverty and unemployment",
                  "Too much rainfall",
                  "Too many teachers",
                ],
                1,
              ),
              "Poverty and unemployment",
              ["Poverty and unemployment slow development."],
            ),
            q1(
              "ss8c-dev-07",
              "foundation",
              "We protect the environment for future generations because:",
              mcq(
                [
                  "They will pay us back",
                  "They will need clean air, water and resources to live",
                  "It is only for old people",
                  "Trees will grow by themselves",
                ],
                1,
              ),
              "They will need clean air, water and resources to live",
              ["Sustainability protects future needs."],
            ),
            q1(
              "ss8c-dev-08",
              "standard",
              "Study the table. Which of the following completes the cell marked ??",
              mcq(
                [
                  "Roads, water, electricity and markets",
                  "More cows",
                  "More songs",
                  "Bigger families",
                ],
                0,
              ),
              "Roads, water, electricity and markets",
              ["Infrastructure is a development indicator."],
              developmentTable,
            ),
            q1(
              "ss8c-dev-09",
              "standard",
              "Name two indicators used to measure development.",
              text([
                "health and education",
                "income and infrastructure",
                "health, education, income and infrastructure",
              ]),
              "e.g. health and education",
              ["Any two development indicators."],
            ),
            q1(
              "ss8c-dev-10",
              "standard",
              "What is the difference between a developed and a developing country?",
              text([
                "developed countries have high income, good services and infrastructure; developing countries are still improving these",
                "developed countries score high on health, education and income indicators; developing countries score lower",
                "developed = high quality of life; developing = still working to improve living standards",
              ]),
              "Developed countries have high income and services; developing countries are still improving",
              ["Compare using development indicators."],
            ),
            q1(
              "ss8c-dev-11",
              "standard",
              "Explain how improving education contributes to national development.",
              text([
                "educated people have better skills, earn more income and drive innovation and productivity",
                "education raises literacy and skills, creating a workforce that supports economic growth",
                "educated citizens contribute more to the economy and solve national problems",
              ]),
              "Education builds skills and income that drive development",
              ["Link education to productivity and growth."],
            ),
            q1(
              "ss8c-dev-12",
              "standard",
              "Study the diagram. Which principle of sustainable development is missing?",
              mcq(
                [
                  "Using resources as fast as possible",
                  "Protect resources — use land, water and forests without destroying them",
                  "Ignoring the future",
                  "Developing only cities",
                ],
                1,
              ),
              "Protect resources — use land, water and forests without destroying them",
              ["Sustainable development protects resources."],
              sustainabilityRing,
            ),
            q1(
              "ss8c-dev-13",
              "standard",
              "Explain how poor infrastructure, such as bad roads and lack of water, slows development.",
              text([
                "bad roads make transport expensive and slow; lack of clean water spreads disease and wastes time, reducing productivity",
                "poor infrastructure raises costs, spreads disease and limits access to markets and services",
                "without roads and water, businesses struggle and people spend time on basic needs",
              ]),
              "Poor infrastructure raises costs, spreads disease and limits services",
              ["Link infrastructure to economic efficiency and health."],
            ),
            bq({
              key: "ss8c-dev-14",
              difficulty: "standard",
              prompt:
                "State three challenges Kenya faces in achieving development.",
              answer: text([
                "poverty; unemployment; poor infrastructure in some areas; corruption; rapid population growth",
                "poverty, unemployment and inadequate infrastructure",
                "disease, corruption and skills mismatch",
              ]),
              finalAnswer:
                "e.g. poverty, unemployment and poor infrastructure",
              steps: [
                [
                  "Identify barriers to development.",
                  "Think of economic and social problems.",
                  "B1",
                ],
                ["Give three challenges.", "One mark per correct challenge, max 3.", "A1"],
              ],
              notes: ["Accept any three valid development challenges."],
            }),
            q1(
              "ss8c-dev-15",
              "standard",
              "How can individuals contribute to sustainable development?",
              text([
                "by planting trees, saving water, avoiding waste and using resources wisely",
                "conserving resources, keeping the environment clean and supporting community projects",
                "planting trees, reducing pollution and practising good farming",
              ]),
              "e.g. planting trees, saving water and avoiding waste",
              ["Any practical sustainable action."],
            ),
            q1(
              "ss8c-dev-16",
              "advanced",
              "Some people say economic growth always means development. Discuss this statement.",
              text([
                "not always; growth raises income but development also needs health, education and equity; growth can harm the environment or benefit only a few",
                "growth is necessary but not sufficient; true development requires improved wellbeing for all and sustainability",
                "partly true — growth helps but development needs more than rising GDP",
              ]),
              "Growth alone is not enough; development needs health, education and equity",
              ["Weigh economic growth against broader development."],
            ),
            q1(
              "ss8c-dev-17",
              "advanced",
              "Explain how environmental degradation can hinder Kenya's development.",
              text([
                "deforestation and pollution reduce farm yields, dry up water sources and cause diseases, lowering productivity and increasing costs",
                "degraded land produces less food, polluted water spreads disease and disasters increase, all slowing development",
                "environmental damage reduces resources for production and raises health and disaster costs",
              ]),
              "Environmental damage lowers productivity and raises health and disaster costs",
              ["Link degradation to lost resources and higher costs."],
            ),
            q1(
              "ss8c-dev-18",
              "advanced",
              "Evaluate the role of county governments in achieving development under Vision 2030.",
              text([
                "counties deliver local services like health, roads and markets that directly improve lives; they implement development plans closer to citizens",
                "county governments are key because they provide local services and implement development projects near the people",
                "counties matter because devolution brings development services to local communities",
              ]),
              "Counties deliver local services and projects that improve lives directly",
              ["Link devolution to local development delivery."],
            ),
          ],
        }),
      ],
    },
  ],
};
