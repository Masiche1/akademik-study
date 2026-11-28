import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Geography — expansion.
 * Covers: environmental management detail, tourism economics,
 * trade patterns, and development planning. */

const environmentalManagement = makeConcept({
  slug: "environmental-management-depth",
  title: "Environmental management in Kenya",
  summary:
    "Describe Kenya's environmental challenges and management strategies — conservation, climate change and sustainable development.",
  lesson: {
    objectives: [
      "Describe major environmental challenges",
      "Explain conservation strategies",
      "Analyse climate change impacts and responses",
    ],
    explanation: [
      "Environmental challenges: deforestation (~2% forest cover — far below 10% target; Mau Forest encroachment, charcoal burning, logging); soil degradation (erosion, nutrient depletion — ~30 tonnes/ha/year lost); water pollution (industrial effluent, agricultural runoff — Lake Naivasha eutrophication, Nairobi River); air pollution (Nairobi traffic, industrial emissions); biodiversity loss (habitat destruction, poaching — rhino/elephant crises); waste management (plastic pollution — single-use plastics, e-waste); land degradation (overgrazing in ASALs — desertification creeping).",
      "Conservation strategies: protected areas (national parks — Maasai Mara, Amboseli, Tsavo; reserves — Amboseli, Nairobi NP; sanctuaries — Ol Pejeta rhino); community conservation (group ranches, conservancies — Northern Rangelands Trust; benefit-sharing — tourism revenue to communities); afforestation/reforestation (billion trees campaign, school nurseries); sustainable agriculture (conservation agriculture — minimum tillage, cover crops; organic farming); water harvesting (sand dams, pans, rooftop tanks); wildlife protection (KWS anti-poaching, community scouts); policy (Environmental Management and Coordination Act 1999, NEMA, county bye-laws).",
      "Climate change: impacts — erratic rainfall (droughts — 2008-09, 2016-17 crises; floods — 2023 El Niño), rising temperatures (glacier retreat on Mt Kenya, crop failures), sea level rise (coastal erosion — Mombasa, Malindi), disease spread (malaria highlands expansion), water scarcity; responses — mitigation (renewable energy — geothermal ~50% electricity, solar, wind — Turkana; afforestation; clean transport — e-buses pilot); adaptation (drought-resistant crops, early warning systems, insurance — KLIP livestock insurance, water harvesting); international — Paris Agreement, UNFCCC, Kenya's NDC (Nationally Determined Contributions); challenges — funding, technology, political will, competing development priorities.",
    ],
    keyFacts: [
      {
        title: "Deforestation",
        statement: "~2% forest cover — below 10% target.",
      },
      {
        title: "Community conservation",
        statement: "Conservancies, benefit-sharing.",
      },
      { title: "Climate", statement: "Droughts, floods, sea level rise." },
    ],
    workedExample: {
      problem: "How does community conservation work?",
      steps: [
        "Communities manage land for wildlife + livestock.",
        "Tourism revenue shared with communities.",
      ],
      answer:
        "Community conservancies give locals stake in wildlife — reducing poaching, improving livelihoods.",
    },
    commonMistakes: [
      "Thinking conservation excludes people — community involvement key",
      "Confusing mitigation (reduce causes) and adaptation (cope with effects)",
    ],
    realLifeLink:
      "Ol Pejeta Conservancy — rhino sanctuary, community-run — model of integrated conservation.",
  },
  principles: [
    {
      kind: "definition",
      title: "Conservancy",
      statement: "Community-managed land for wildlife and livelihoods.",
    },
    {
      kind: "principle",
      title: "Sustainable development",
      statement: "Meet needs without compromising future.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f4-x1-01",
      "foundation",
      "Kenya's forest cover is approximately:",
      mcq(["10%", "2%", "20%", "5%"], 1),
      "2%",
      ["Well below 10% target — deforestation concern.", "Match figure."],
    ),
    q1(
      "kcg-eo-f4-x1-02",
      "foundation",
      "A conservancy is:",
      mcq(
        [
          "Government park only",
          "Community-managed land for wildlife and livelihoods",
          "Private farm",
          "Forest reserve",
        ],
        1,
      ),
      "Community-managed land for wildlife and livelihoods",
      ["Communities benefit from conservation.", "Match term."],
    ),
    q1(
      "kcg-eo-f4-x1-03",
      "standard",
      "Name two environmental challenges in Kenya.",
      text([
        "Deforestation",
        "Soil degradation",
        "Water pollution",
        "Biodiversity loss",
        "Plastic pollution",
        "Land degradation",
      ]),
      "Any two.",
      ["Multiple pressures on environment.", "List challenges."],
    ),
    q1(
      "kcg-eo-f4-x1-04",
      "standard",
      "Mitigation vs adaptation in climate change:",
      mcq(
        [
          "Same thing",
          "Mitigation reduces causes; adaptation copes with effects",
          "Mitigation is worse",
          "Adaptation prevents change",
        ],
        1,
      ),
      "Mitigation reduces causes; adaptation copes with effects",
      [
        "Two approaches — reduce emissions vs cope with impacts.",
        "Match distinction.",
      ],
    ),
    q1(
      "kcg-eo-f4-x1-05",
      "standard",
      "Kenya's main renewable energy source is:",
      mcq(
        ["Solar", "Geothermal (~50% of electricity)", "Wind", "Hydro only"],
        1,
      ),
      "Geothermal (~50% of electricity)",
      ["Rift Valley geothermal — clean power.", "Match source."],
    ),
  ],
});

const tourismEconomics = makeConcept({
  slug: "tourism-economics",
  title: "Tourism economics in Kenya",
  summary:
    "Analyse tourism's economic contribution — revenue, employment, foreign exchange and challenges.",
  lesson: {
    objectives: [
      "Explain tourism's economic contribution",
      "Describe tourism types and products",
      "Evaluate tourism challenges",
    ],
    explanation: [
      "Tourism contribution: Kenya's second-largest foreign exchange earner (~KSh 150-200bn annually pre-COVID); ~2 million international arrivals (pre-COVID); employment — direct (hotels, tour operators, guides, drivers ~500,000) + indirect (suppliers, artisans, transport); GDP contribution ~10%; foreign exchange earnings fund imports; multiplier effect — tourist spending circulates through economy (hotel → staff wages → local shops → farmers).",
      "Tourism types: wildlife tourism (safaris — Maasai Mara, Amboseli, Tsavo — Big Five); beach tourism (Mombasa, Diani, Watamu — coastal resorts); cultural tourism (Maasai villages, Lamu old town, tribal cultures); adventure tourism (mountaineering — Mt Kenya, Kilimanjaro; white water — Tana, Athi; camping, hiking); eco-tourism (community conservancies, bird watching — Lake Nakuru flamingos); business tourism (conferences, MICE — Nairobi); diaspora tourism (Kenyans abroad visiting); domestic tourism (growing — middle class, school trips).",
      "Challenges: seasonality (peak Dec-Jan, Jul-Sep; low seasons); security concerns (travel advisories affect arrivals — 2013 Westgate, 2015 Garissa, COVID-19); infrastructure (roads to parks, airport capacity — JKIA expansion); high costs (park fees, lodge prices — limits domestic tourists); leakage (imported goods, foreign-owned lodges — ~60% revenue leaks out); competition (Tanzania's Serengeti, Rwanda's gorillas); environmental impact (overcrowding, waste, habitat disturbance); COVID-19 devastated sector — recovery ongoing; opportunities — domestic tourism promotion, niche products (birding, stargazing, agri-tourism), regional tourism circuits, technology (online booking, virtual tours).",
    ],
    keyFacts: [
      {
        title: "Revenue",
        statement: "~KSh 150-200bn — second largest forex earner.",
      },
      { title: "Employment", statement: "~500,000 direct jobs." },
      {
        title: "Challenges",
        statement: "Seasonality, security, leakage, costs.",
      },
    ],
    workedExample: {
      problem: "What is tourism leakage?",
      steps: [
        "Foreign-owned lodges import goods.",
        "Profits repatriated — revenue leaves economy.",
      ],
      answer:
        "Leakage = tourism revenue leaving host country through imports and foreign profits.",
    },
    commonMistakes: [
      "Thinking tourism only benefits hotels — multiplier effect spreads",
      "Ignoring seasonality — employment fluctuates",
    ],
    realLifeLink:
      "Maasai Mara generates ~KSh 20bn annually — critical for county revenue and community conservancies.",
  },
  principles: [
    {
      kind: "definition",
      title: "Tourism multiplier",
      statement: "Tourist spending circulates through economy.",
    },
    {
      kind: "principle",
      title: "Leakage",
      statement: "Revenue leaving host economy — imports, foreign profits.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f4-x1-06",
      "foundation",
      "Tourism is Kenya's:",
      mcq(
        [
          "Largest forex earner",
          "Second largest forex earner",
          "Third largest industry",
          "Smallest sector",
        ],
        1,
      ),
      "Second largest forex earner",
      ["After agriculture/diAspora — ~KSh 150-200bn.", "Match rank."],
    ),
    q1(
      "kcg-eo-f4-x1-07",
      "foundation",
      "Wildlife tourism in Kenya centres on:",
      mcq(
        [
          "Beaches only",
          "Safaris — Maasai Mara, Amboseli, Tsavo",
          "Mountains only",
          "Cities only",
        ],
        1,
      ),
      "Safaris — Maasai Mara, Amboseli, Tsavo",
      ["Big Five game viewing.", "Match type."],
    ),
    q1(
      "kcg-eo-f4-x1-08",
      "standard",
      "Name two tourism challenges in Kenya.",
      text([
        "Seasonality",
        "Security concerns",
        "High costs",
        "Revenue leakage",
        "Infrastructure gaps",
        "Competition",
        "Environmental impact",
      ]),
      "Any two.",
      ["Multiple challenges limit growth.", "List challenges."],
    ),
    q1(
      "kcg-eo-f4-x1-09",
      "standard",
      "Tourism multiplier effect means:",
      mcq(
        [
          "Only hotels benefit",
          "Tourist spending circulates through economy",
          "Only foreigners gain",
          "Only government benefits",
        ],
        1,
      ),
      "Tourist spending circulates through economy",
      [
        "Hotel wages → staff spend locally → farmers sell produce.",
        "Match concept.",
      ],
    ),
    q1(
      "kcg-eo-f4-x1-10",
      "standard",
      "Eco-tourism emphasises:",
      mcq(
        [
          "Luxury resorts",
          "Conservation and community benefit",
          "Mass tourism",
          "Speed",
        ],
        1,
      ),
      "Conservation and community benefit",
      ["Low-impact, sustainable tourism.", "Match type."],
    ),
  ],
});

const tradePatterns = makeConcept({
  slug: "trade-patterns-depth",
  title: "International trade patterns",
  summary:
    "Describe Kenya's trade patterns — major exports, imports, partners and trade agreements.",
  lesson: {
    objectives: [
      "Identify Kenya's major exports and imports",
      "Describe trade partners and agreements",
      "Analyse trade challenges",
    ],
    explanation: [
      "Kenya's exports: agricultural — tea (~KSh 200bn — world's largest tea exporter), coffee (~KSh 50bn), flowers/horticulture (~KSh 100bn — roses, vegetables to Europe), vegetables, fruits, sisal, pyrethrum; manufactured — cement, steel (limited); services — tourism, transport, ICT (M-Pesa remittances); minerals — soda ash (Magadi), titanium, limestone; fisheries. Main destinations — EU (flowers, vegetables — Netherlands, UK), UK (tea), Pakistan/Egypt (tea), US (AGOA — textiles, handicrafts), UAE, China.",
      "Kenya's imports: petroleum products (oil — Kenya imports ~90% energy), machinery, vehicles, electronics, pharmaceuticals, wheat, rice, sugar (deficit — imports ~500,000 tonnes annually), fertiliser, industrial raw materials. Major sources — China (~25% imports — machinery, electronics), UAE (oil), India (rice, textiles), Japan, South Africa, EU. Trade balance — persistent deficit (~KSh 500bn annually); invisible earnings (tourism, remittances ~KSh 400bn from diaspora) partially offset visible deficit.",
      "Trade agreements: EAC (East African Community — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, DRC — common market, customs union); COMESA (Common Market for Eastern and Southern Africa — 21 members — free trade area); AfCFTA (African Continental Free Trade Area — 54 countries — world's largest free trade area); AGOA (Africa Growth and Opportunity Act — US duty-free access for eligible goods); EU Economic Partnership Agreement (EPA — flowers, vegetables duty-free); bilateral agreements. Challenges — non-tariff barriers, standards (Sanitary and Phytosanitary — SPS), dumping (cheap subsidised imports — chicken, maize), infrastructure (Mombasa port congestion), trade finance, corruption at borders (non-tariff costs ~20% of trade value).",
    ],
    keyFacts: [
      {
        title: "Exports",
        statement: "Tea, flowers, coffee, tourism services.",
      },
      {
        title: "Imports",
        statement: "Oil, machinery, wheat, rice, fertiliser.",
      },
      { title: "Deficit", statement: "~KSh 500bn trade deficit annually." },
    ],
    workedExample: {
      problem: "Why does Kenya run a trade deficit?",
      steps: [
        "Imports (oil, machinery) exceed exports.",
        "Diaspora remittances partially offset.",
      ],
      answer:
        "Kenya imports more than it exports — deficit covered by services and remittances.",
    },
    commonMistakes: [
      "Confusing trade deficit with budget deficit — different things",
      "Thinking all imports are bad — some are necessary (oil, machinery)",
    ],
    realLifeLink:
      "Tea is Kenya's top agricultural export — KTDA manages smallholder factories.",
  },
  principles: [
    {
      kind: "definition",
      title: "Trade deficit",
      statement: "Imports exceed exports.",
    },
    {
      kind: "principle",
      title: "Comparative advantage",
      statement: "Export what you produce most efficiently.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f4-x1-11",
      "foundation",
      "Kenya's top export commodity is:",
      mcq(["Coffee", "Tea", "Flowers", "Sisal"], 1),
      "Tea",
      ["World's largest tea exporter.", "Match export."],
    ),
    q1(
      "kcg-eo-f4-x1-12",
      "foundation",
      "Kenya's largest import is:",
      mcq(["Wheat", "Petroleum products", "Machinery", "Phones"], 1),
      "Petroleum products",
      ["~90% energy imported.", "Match import."],
    ),
    q1(
      "kcg-eo-f4-x1-13",
      "standard",
      "Name two Kenya trade agreements.",
      text([
        "EAC — East African Community",
        "COMESA",
        "AfCFTA",
        "AGOA (US)",
        "EU EPA",
        "IGAD",
      ]),
      "Any two.",
      ["Multiple regional agreements.", "List agreements."],
    ),
    q1(
      "kcg-eo-f4-x1-14",
      "standard",
      "A trade deficit means:",
      mcq(
        [
          "Exports > imports",
          "Imports > exports",
          "Balanced trade",
          "No trade",
        ],
        1,
      ),
      "Imports > exports",
      ["Kenya runs ~KSh 500bn deficit.", "Match term."],
    ),
    q1(
      "kcg-eo-f4-x1-15",
      "standard",
      "AGOA gives Kenya:",
      mcq(
        [
          "Loans",
          "Duty-free access to US market for eligible goods",
          "Military aid",
          "Oil subsidies",
        ],
        1,
      ),
      "Duty-free access to US market for eligible goods",
      ["US trade preference programme.", "Match programme."],
    ),
  ],
});

const developmentPlanning = makeConcept({
  slug: "development-planning",
  title: "Development planning in Kenya",
  summary:
    "Study Kenya's development planning — Vision 2030, MTPs, county plans and implementation.",
  lesson: {
    objectives: [
      "Describe Kenya's development planning framework",
      "Explain Vision 2030 and Medium Term Plans",
      "Evaluate planning challenges",
    ],
    explanation: [
      "Planning framework: Vision 2030 (long-term — 'globally competitive and prosperous Kenya' by 2030); Medium Term Plans (MTPs — 5-year implementation plans — MTP 2008-2012, 2013-2017, 2018-2022, 2023-2027); county integrated development plans (CIDPs — 5-year plans per county under devolution); sector plans (agriculture, health, education strategies); annual budgets (national and county). Planning hierarchy: Vision → MTP → CIDP → sector plans → budgets → projects.",
      "Vision 2030 pillars: economic (manufacturing 15% GDP, tourism, agriculture, ICT — 'Digital Kenya'); social (education, health — UHC, housing); political (democracy, rule of law, peace, security). Flagship projects: Konza Technopolis ('Silicon Savannah'), LAPSSET corridor, Standard Gauge Railway, Nairobi-Mombasa expressway, affordable housing, Universal Health Coverage. MTPs operationalise — allocate budgets, set targets, coordinate ministries.",
      "Challenges: implementation gap — plans excellent on paper but poor execution (corruption, capacity, funding); funding shortfall — Vision 2030 requires ~KSh 3 trillion but budget covers fraction; overlapping plans — national, county, sector duplication/conflict; monitoring weak — no clear metrics for success; political cycles — plans interrupted by elections; capacity — county governments lack technical skills; corruption — projects inflated, funds diverted; public participation — 'participatory' often tokenistic; debt — infrastructure funded by loans creating debt burden (~60% GDP); evaluation — few plans rigorously assessed. Success stories: mobile money ecosystem, geothermal expansion, devolution of services, infrastructure improvements.",
    ],
    keyFacts: [
      { title: "Vision 2030", statement: "Long-term development blueprint." },
      {
        title: "MTPs",
        statement: "5-year Medium Term Plans implement Vision.",
      },
      {
        title: "Challenges",
        statement: "Implementation gap, funding, corruption.",
      },
    ],
    workedExample: {
      problem: "Why do development plans often fail?",
      steps: [
        "Funding shortfall vs plan requirements.",
        "Corruption and weak capacity.",
      ],
      answer:
        "Plans fail from underfunding, corruption, weak implementation capacity and poor monitoring.",
    },
    commonMistakes: [
      "Thinking plans guarantee development — execution matters",
      "Confusing Vision 2030 (aspirational) with MTP (implementation)",
    ],
    realLifeLink:
      "SGR (Standard Gauge Railway) was MTP flagship — completed but questions about cost-benefit remain.",
  },
  principles: [
    {
      kind: "definition",
      title: "Vision 2030",
      statement: "Kenya's long-term development blueprint.",
    },
    {
      kind: "principle",
      title: "Devolved planning",
      statement: "County integrated development plans under devolution.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f4-x1-16",
      "foundation",
      "Vision 2030 aims for:",
      mcq(
        [
          "Kenya to be poorest",
          "Globally competitive and prosperous Kenya",
          "Only agriculture",
          "Only tourism",
        ],
        1,
      ),
      "Globally competitive and prosperous Kenya",
      ["Long-term development blueprint.", "Match vision."],
    ),
    q1(
      "kcg-eo-f4-x1-17",
      "foundation",
      "MTP stands for:",
      mcq(
        [
          "Medium Term Plan",
          "Maximum Trade Policy",
          "Modern Transport Plan",
          "Ministry of Trade Plan",
        ],
        0,
      ),
      "Medium Term Plan",
      ["5-year implementation plans.", "Match acronym."],
    ),
    q1(
      "kcg-eo-f4-x1-18",
      "standard",
      "Name two Vision 2030 flagship projects.",
      text([
        "Konza Technopolis",
        "LAPSSET corridor",
        "Standard Gauge Railway",
        "Affordable housing",
        "Universal Health Coverage",
        "Nairobi-Mombasa expressway",
      ]),
      "Any two.",
      ["Major infrastructure and social projects.", "List projects."],
    ),
    q1(
      "kcg-eo-f4-x1-19",
      "standard",
      "A key planning challenge is:",
      mcq(
        [
          "Too much funding",
          "Implementation gap — plans fail in execution",
          "Too few plans",
          "Too much participation",
        ],
        1,
      ),
      "Implementation gap — plans fail in execution",
      ["Paper plans vs reality.", "Match challenge."],
    ),
    q1(
      "kcg-eo-f4-x1-20",
      "standard",
      "CIDP stands for:",
      mcq(
        [
          "County Integrated Development Plan",
          "Central Investment Development Plan",
          "County Infrastructure Development Programme",
          "Common Industrial Development Plan",
        ],
        0,
      ),
      "County Integrated Development Plan",
      ["5-year plan per county.", "Match acronym."],
    ),
  ],
});

export const kcseGeoF4Extra: StrandSeed[] = [
  {
    slug: "extra-geography-f4",
    title: "Extra Geography F4",
    subStrands: [
      {
        slug: "environment-management",
        title: "Environmental management",
        description: "Challenges, conservation, climate change.",
        concepts: [environmentalManagement],
      },
      {
        slug: "tourism-economics",
        title: "Tourism economics",
        description: "Contribution, types, challenges.",
        concepts: [tourismEconomics],
      },
      {
        slug: "trade-patterns",
        title: "Trade patterns",
        description: "Exports, imports, partners, agreements.",
        concepts: [tradePatterns],
      },
      {
        slug: "development-planning",
        title: "Development planning",
        description: "Vision 2030, MTPs, CIDPs, challenges.",
        concepts: [developmentPlanning],
      },
    ],
  },
];
