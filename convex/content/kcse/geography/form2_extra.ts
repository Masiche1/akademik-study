import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Geography — expansion B.
 * Covers: population dynamics detail, settlement types, transport
 * networks and Kenya's economic geography. */

const populationDetail = makeConcept({
  slug: "population-dynamics-kenya",
  title: "Population dynamics of Kenya",
  summary:
    "Describe Kenya's population growth, distribution, density and demographic characteristics.",
  lesson: {
    objectives: [
      "Describe Kenya's population size and growth rate",
      "Explain population distribution and density",
      "Describe demographic characteristics — age, sex, fertility",
    ],
    explanation: [
      "Kenya's population exceeds 54 million (2023 census ~55 million projected), growing ~2.2% annually — among the highest in Africa. Growth drivers: high birth rate (~28-30 per 1000), declining death rate (improved healthcare), and historically high fertility (TFR ~3.5-4). Population doubled from ~8.9m (1969) to ~38m (2009) — rapid growth strains resources.",
      "Distribution is uneven: highest densities in western Kenya (Kakamega, Vihiga ~1,000+/km²) and central highlands (Kiambu, Murang'a ~800+/km²) — fertile land, good rainfall, farming. Lowest in northern Kenya (Marsabit, Turkana ~15/km²) — arid, pastoral. Nairobi has ~4,500/km² — urban concentration. Density = population ÷ area. Distribution influenced by climate, soil, water, transport, economic opportunities — people cluster where farming is viable and jobs exist.",
      "Demographics: young population — ~40% under 15, median age ~20; high dependency ratio (many dependents per worker). Sex ratio roughly balanced (~100 males per 100 females). Urbanisation rising — ~27% urban (Nairobi, Mombasa, Kisumu, Nakuru), growing ~4%/year as rural youth migrate for jobs. Population pyramid broad at base — typical of high-fertility developing country. Challenges: youth unemployment, pressure on land/resources, need for family planning and job creation.",
    ],
    keyFacts: [
      {
        title: "Population",
        statement: "~54 million, growing ~2.2% annually.",
      },
      {
        title: "Distribution",
        statement: "High in west/central highlands, low in north.",
      },
      { title: "Demographics", statement: "Young population — ~40% under 15." },
    ],
    workedExample: {
      problem: "Why is western Kenya densely populated?",
      steps: [
        "High rainfall and fertile soils.",
        "Good for farming — attracts settlement.",
      ],
      answer:
        "Western Kenya has high rainfall, fertile soils and farming economy — supporting dense population.",
    },
    commonMistakes: [
      "Confusing population and density — total vs per area",
      "Thinking population evenly spread — it's concentrated",
    ],
    realLifeLink:
      "Kenya's young population is both challenge (jobs) and opportunity (demographic dividend).",
  },
  principles: [
    {
      kind: "formula",
      title: "Density",
      statement: "Population ÷ land area = persons per km².",
    },
    {
      kind: "principle",
      title: "Distribution factors",
      statement: "Climate, soil, water, transport, jobs determine settlement.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f2-x1-01",
      "foundation",
      "Kenya's population is approximately:",
      mcq(["10 million", "30 million", "54 million", "100 million"], 2),
      "54 million",
      ["2023 estimates ~54-55 million.", "Match figure."],
    ),
    q1(
      "kcg-eo-f2-x1-02",
      "foundation",
      "Population density is calculated as:",
      mcq(
        [
          "Population × area",
          "Population ÷ area",
          "Area ÷ population",
          "Births − deaths",
        ],
        1,
      ),
      "Population ÷ area",
      ["Density = persons per unit area.", "Match formula."],
    ),
    q1(
      "kcg-eo-f2-x1-03",
      "standard",
      "Which region has Kenya's highest population density?",
      text([
        "Western Kenya — Kakamega, Vihiga",
        "Northern Kenya",
        "Coastal strip",
        "Rift Valley floor",
      ]),
      "Western Kenya — Kakamega, Vihiga",
      [
        "Fertile, well-watered west supports dense settlement.",
        "Identify region.",
      ],
    ),
    q1(
      "kcg-eo-f2-x1-04",
      "standard",
      "About what percentage of Kenyans are under 15?",
      text(["20%", "40%", "60%", "10%"]),
      "40%",
      ["Young population — broad-based pyramid.", "Estimate."],
    ),
    q1(
      "kcg-eo-f2-x1-05",
      "standard",
      "Urbanisation in Kenya is driven by:",
      mcq(
        [
          "Better climate only",
          "Rural-urban migration for jobs and services",
          "Government forcing",
          "Land scarcity alone",
        ],
        1,
      ),
      "Rural-urban migration for jobs and services",
      ["People move to cities for opportunities.", "Match cause."],
    ),
  ],
});

const settlementTypes = makeConcept({
  slug: "settlement-patterns-detail",
  title: "Settlement patterns in detail",
  summary:
    "Describe nucleated, linear and dispersed settlement patterns with Kenyan examples.",
  lesson: {
    objectives: [
      "Identify settlement patterns — nucleated, linear, dispersed",
      "Explain factors determining patterns",
      "Give Kenyan examples of each",
    ],
    explanation: [
      "Nucleated settlement — houses clustered together around a central point (well, market, church). Common in highland farming areas — defence historically, shared resources, social cohesion. Examples: many Kenyan highland villages — homes clustered along a ridge or around a market centre. Advantages: social interaction, shared facilities, easier defence; disadvantages: congestion, disease spread, limited expansion space.",
      "Linear settlement — houses strung along a line — road, river, railway, or contour. Common along transport routes (e.g. along the Mombasa-Nairobi highway, railway line) or rivers. Advantages: access to transport/water, linear expansion possible; disadvantages: vulnerable to flooding along rivers, traffic hazards, elongated services. Examples: settlements along Thika Road, railway stations.",
      "Dispersed settlement — houses isolated, spread over wide area. Common in pastoral areas (Maasai manyattas spread across grazing land) and plantation agriculture (tea/sisal estates — workers' houses scattered). Advantages: space for activities, hygiene, privacy; disadvantages: isolation, expensive services (water, electricity, roads per household high), security concerns. Kenyan pastoral north = dispersed; highland villages = nucleated; transport corridors = linear.",
    ],
    keyFacts: [
      {
        title: "Nucleated",
        statement: "Clustered houses — highland villages.",
      },
      { title: "Linear", statement: "Houses along road/river/railway." },
      { title: "Dispersed", statement: "Isolated houses — pastoral areas." },
    ],
    workedExample: {
      problem: "Why are Maasai settlements dispersed?",
      steps: [
        "Pastoralism needs grazing space.",
        "Houses spread to be near pastures/water.",
      ],
      answer:
        "Maasai settlements are dispersed — houses spread across grazing land for access to pasture and water.",
    },
    commonMistakes: [
      "Confusing nucleated and dispersed — clustered vs scattered",
      "Thinking pattern is random — it's determined by factors",
    ],
    realLifeLink:
      "Kenyan highland villages (nucleated), roadside settlements (linear) and Maasai areas (dispersed) show all patterns.",
  },
  principles: [
    {
      kind: "definition",
      title: "Nucleated",
      statement: "Settlement clustered around a central point.",
    },
    {
      kind: "definition",
      title: "Linear",
      statement: "Settlement strung along a transport/water feature.",
    },
    {
      kind: "definition",
      title: "Dispersed",
      statement: "Isolated houses spread over area.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f2-x1-06",
      "foundation",
      "Nucleated settlement means:",
      mcq(
        [
          "Houses scattered",
          "Houses clustered together",
          "Houses along a road",
          "Houses on a hill only",
        ],
        1,
      ),
      "Houses clustered together",
      ["Nucleated = clustered around centre.", "Match pattern."],
    ),
    q1(
      "kcg-eo-f2-x1-07",
      "foundation",
      "Maasai settlements are typically:",
      mcq(["Nucleated", "Dispersed", "Linear", "Urban"], 1),
      "Dispersed",
      ["Pastoral areas = scattered houses.", "Match example."],
    ),
    q1(
      "kcg-eo-f2-x1-08",
      "standard",
      "State two factors influencing settlement patterns.",
      text([
        "Water availability",
        "Soil fertility",
        "Transport routes",
        "Defence needs",
        "Economic activities",
        "Climate",
        "Topography",
      ]),
      "Any two.",
      ["Physical and human factors shape patterns.", "List factors."],
    ),
    q1(
      "kcg-eo-f2-x1-09",
      "standard",
      "Settlements along the railway are examples of:",
      mcq(["Nucleated", "Linear", "Dispersed", "Grid pattern"], 1),
      "Linear",
      ["Houses along transport = linear pattern.", "Match pattern."],
    ),
    q1(
      "kcg-eo-f2-x1-10",
      "standard",
      "A disadvantage of dispersed settlement is:",
      mcq(
        [
          "Too many neighbours",
          "High cost of providing services",
          "Easy defence",
          "Shared facilities",
        ],
        1,
      ),
      "High cost of providing services",
      [
        "Scattered houses need more pipes/cables per household.",
        "Match disadvantage.",
      ],
    ),
  ],
});

const transportDetail = makeConcept({
  slug: "transport-networks-kenya",
  title: "Transport networks of Kenya",
  summary:
    "Describe Kenya's transport systems — road, rail, air, water — and their distribution and problems.",
  lesson: {
    objectives: [
      "Describe Kenya's transport modes",
      "Explain the distribution of transport networks",
      "Identify transport problems",
    ],
    explanation: [
      "Road transport dominates — ~160,000 km of roads (classified A, B, C, D by capacity). Trunk roads (A) connect major towns; feeder roads serve rural areas. Problems: only ~10% paved (rest gravel/murram — wash out in rains), traffic congestion in cities (Nairobi), poor maintenance, accidents. Matatu industry provides most passenger transport but faces regulation issues.",
      "Rail transport: Kenya Railways (SGR — Standard Gauge Railway completed 2017 Mombasa-Nairobi, extended to Naivasha) — fast freight/passenger, complements older metre-gauge. SGR handles cargo that previously choked road/port. Air transport: Jomo Kenyatta International (Nairobi — hub), Moi International (Mombasa), Kisumu, Eldoret airports — vital for tourism, exports (flowers, vegetables to Europe), business travel. Challenges: high costs, limited domestic routes, dependence on tourism.",
      "Water transport: Mombasa port — Kenya's gateway (handles ~90% of imports/exports); Lake Victoria ports (Kisumu, Homa Bay) for regional trade with Uganda/Tanzania; coastal shipping. Pipeline: Kenya Pipeline (Mombasa-Nairobi-Eldoret) — oil products, cheaper/safer than road. Problems overall: uneven distribution (north poorly served), congestion at port, high transport costs (15-20% of product cost vs 5% in developed countries), infrastructure decay, funding gaps. Transport is key determinant of economic activity location.",
    ],
    keyFacts: [
      {
        title: "Roads",
        statement: "Dominant mode — ~160,000km, mostly unpaved.",
      },
      {
        title: "SGR",
        statement: "Standard Gauge Railway Mombasa-Nairobi-Naivasha.",
      },
      { title: "Mombasa port", statement: "Handles ~90% of Kenya's trade." },
    ],
    workedExample: {
      problem: "Why is Mombasa port critical?",
      steps: [
        "Handles ~90% of imports/exports.",
        "All trade passes through it.",
      ],
      answer:
        "Mombasa port handles most of Kenya's international trade — its efficiency determines national commerce.",
    },
    commonMistakes: [
      "Thinking all roads are paved — only ~10% are",
      "Ignoring water transport — vital for bulk goods",
    ],
    realLifeLink:
      "SGR decongested Mombasa-Nairobi corridor — freight now moves faster and cheaper.",
  },
  principles: [
    {
      kind: "principle",
      title: "Transport determines location",
      statement: "Economic activities cluster near transport routes.",
    },
    {
      kind: "definition",
      title: "Trunk road",
      statement: "Major road connecting important towns (Class A).",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f2-x1-11",
      "foundation",
      "The dominant transport mode in Kenya is:",
      mcq(["Rail", "Road", "Air", "Water"], 1),
      "Road",
      ["Roads carry most passengers and goods.", "Match mode."],
    ),
    q1(
      "kcg-eo-f2-x1-12",
      "foundation",
      "SGR stands for:",
      mcq(
        [
          "Standard Gauge Railway",
          "Southern Gateway Route",
          "Special Goods Railway",
          "Strategic Goods Route",
        ],
        0,
      ),
      "Standard Gauge Railway",
      ["SGR = modern Mombasa-Nairobi line.", "Match acronym."],
    ),
    q1(
      "kcg-eo-f2-x1-13",
      "standard",
      "State two problems of Kenya's road network.",
      text([
        "Only ~10% paved",
        "Traffic congestion in cities",
        "Poor maintenance",
        "High accident rates",
        "Uneven distribution",
      ]),
      "Any two problems.",
      ["Unpaved roads and congestion are key issues.", "List problems."],
    ),
    q1(
      "kcg-eo-f2-x1-14",
      "standard",
      "Mombasa port handles approximately what share of Kenya's trade?",
      text(["50%", "70%", "90%", "30%"]),
      "90%",
      ["Most imports/exports pass through Mombasa.", "Estimate."],
    ),
    q1(
      "kcg-eo-f2-x1-15",
      "standard",
      "The SGR mainly benefits Kenya by:",
      mcq(
        [
          "Replacing all roads",
          "Moving freight faster and cheaper, decongesting roads",
          "Only carrying passengers",
          "Eliminating ports",
        ],
        1,
      ),
      "Moving freight faster and cheaper, decongesting roads",
      ["SGR complements road transport for bulk cargo.", "Match benefit."],
    ),
  ],
});

const economicActivities = makeConcept({
  slug: "economic-activities-kenya",
  title: "Kenya's economic activities",
  summary:
    "Describe the spatial distribution of agriculture, manufacturing, mining and services in Kenya.",
  lesson: {
    objectives: [
      "Describe distribution of major economic activities",
      "Explain factors influencing their location",
      "Identify problems facing each sector",
    ],
    explanation: [
      "Agriculture employs ~35% of workforce but contributes ~20% of GDP — declining share. Distribution: tea (Kericho, Nyeri highlands), coffee (Central, Rift Valley), horticulture/flowers (Naivasha, Thika — for export to Europe), maize (Western, Rift Valley, Central — food staple), sugarcane (Western, Coast), rice (Mwea irrigation), livestock (Northern pastoral). Problems: smallholder dominance with low productivity, land fragmentation, unreliable rainfall, poor market access, post-harvest losses, climate change.",
      "Manufacturing ~15% GDP, concentrated in Nairobi and Mombasa — food processing (dairies, breweries, milling), textiles (limited — competition from imports), cement (East African Portland), oil refining (Kipevu, Mombasa), vehicle assembly (small). Problems: high production costs (power, transport, corruption), cheap imports, limited value addition — Kenya exports raw materials (tea, coffee, flowers) and imports manufactured goods — unfavourable terms.",
      "Mining: limited but growing — soda ash (Lake Magadi — largest), fluorspar (Eldoret — for aluminium), limestone (cement), titanium (Kwale — Base Titanium), gold (small-scale western), diatomite. Services dominate ~55-60% GDP — banking/finance (Nairobi — regional hub), tourism (coastal beaches, safari — ~10% GDP), ICT/mobile money (Safaricom M-Pesa — world-leading), education, health. Kenya's economy is services-led but must industrialise for job creation — Vision 2030 targets manufacturing 15%+ of GDP.",
    ],
    keyFacts: [
      { title: "Agriculture", statement: "~35% jobs, ~20% GDP — declining." },
      { title: "Services", statement: "~55-60% GDP — banking, tourism, ICT." },
      {
        title: "M-Pesa",
        statement: "Mobile money — transformed Kenyan finance.",
      },
    ],
    workedExample: {
      problem: "Why is Kenya's economy called 'services-led'?",
      steps: ["Services = ~55-60% of GDP.", "Banking, tourism, ICT dominate."],
      answer:
        "Services contribute over half of GDP — banking, tourism, ICT (M-Pesa) — making Kenya services-led.",
    },
    commonMistakes: [
      "Confusing GDP share and employment — agriculture employs more than its GDP share",
      "Thinking manufacturing dominates — services do",
    ],
    realLifeLink:
      "M-Pesa put Kenya on the fintech map — services now drive growth.",
  },
  principles: [
    {
      kind: "principle",
      title: "Sector distribution",
      statement:
        "Activities cluster where factors of production are favourable.",
    },
    {
      kind: "principle",
      title: "Structural transformation",
      statement: "Economies shift from agriculture to industry to services.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f2-x1-16",
      "foundation",
      "Which sector employs the most Kenyans?",
      mcq(["Manufacturing", "Services", "Agriculture", "Mining"], 2),
      "Agriculture",
      ["~35% workforce in agriculture.", "Match sector."],
    ),
    q1(
      "kcg-eo-f2-x1-17",
      "foundation",
      "M-Pesa is an example of Kenya's growing:",
      mcq(
        ["Agriculture", "ICT/financial services", "Mining", "Manufacturing"],
        1,
      ),
      "ICT/financial services",
      ["Mobile money = services sector.", "Match sector."],
    ),
    q1(
      "kcg-eo-f2-x1-18",
      "standard",
      "State two problems facing Kenyan agriculture.",
      text([
        "Smallholder low productivity",
        "Land fragmentation",
        "Unreliable rainfall",
        "Poor market access",
        "Post-harvest losses",
        "Climate change",
      ]),
      "Any two.",
      [
        "Productivity, land, weather, markets are key issues.",
        "List problems.",
      ],
    ),
    q1(
      "kcg-eo-f2-x1-19",
      "standard",
      "Kenya's manufacturing is concentrated in:",
      mcq(
        [
          "Western Kenya only",
          "Nairobi and Mombasa",
          "Northern Kenya",
          "Coastal villages",
        ],
        1,
      ),
      "Nairobi and Mombasa",
      ["Industry needs markets, ports, infrastructure.", "Match location."],
    ),
    q1(
      "kcg-eo-f2-x1-20",
      "standard",
      "Soda ash is mined at:",
      mcq(["Kwale", "Lake Magadi", "Eldoret", "Migori"], 1),
      "Lake Magadi",
      ["Magadi is world's largest soda ash deposit.", "Match location."],
    ),
  ],
});

export const kcseGeoF2Extra: StrandSeed[] = [
  {
    slug: "extra-geography-f2",
    title: "Extra Geography F2",
    subStrands: [
      {
        slug: "population",
        title: "Population dynamics",
        description:
          "Kenya's population size, growth, distribution and demographics.",
        concepts: [populationDetail],
      },
      {
        slug: "settlement",
        title: "Settlement patterns",
        description: "Nucleated, linear, dispersed patterns and factors.",
        concepts: [settlementTypes],
      },
      {
        slug: "transport",
        title: "Transport networks",
        description: "Road, rail, air, water — distribution and problems.",
        concepts: [transportDetail],
      },
      {
        slug: "economic-activities",
        title: "Economic activities",
        description:
          "Distribution of agriculture, manufacturing, mining, services.",
        concepts: [economicActivities],
      },
    ],
  },
];
