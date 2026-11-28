import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseGeoF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Geography — old 8-4-4 syllabus.
 * Covers: environmental issues, tourism, international
 * trade and regional development. */

/* ------------------------------------------------------------------ */
/* Environmental issues                                                */
/* ------------------------------------------------------------------ */

const environmentalIssues = makeConcept({
  slug: "environmental-issues",
  title: "Environmental issues",
  summary:
    "Describe deforestation, desertification, pollution and climate change and their management in Kenya.",
  lesson: {
    objectives: [
      "Identify major environmental issues in Kenya",
      "Explain the causes and effects of each issue",
      "Describe strategies for environmental management",
    ],
    explanation: [
      "Deforestation — clearing forests for fuelwood, charcoal, farming and settlement — has reduced Kenya's forest cover to under 10%. Effects include soil erosion, reduced rainfall, biodiversity loss, and climate change contribution. Kenya's forests face pressure from charcoal production and agricultural expansion.",
      "Desertification — the degradation of land in arid areas into desert-like conditions — results from overgrazing, deforestation, poor farming and drought. It affects northern Kenya where pastoralism meets expanding agriculture. Pollution takes forms: water pollution (industrial effluent, agricultural runoff), air pollution (vehicle emissions, industrial smoke) and soil pollution (pesticides, waste).",
      "Climate change — global warming from greenhouse gas emissions — brings erratic rainfall, droughts, floods and rising temperatures, threatening agriculture and water resources. Management strategies include afforestation, sustainable land use, pollution control, climate-smart agriculture, and international agreements like the Paris Agreement.",
    ],
    keyFacts: [
      {
        title: "Deforestation",
        statement:
          "Forest cover under 10% — driven by charcoal, fuelwood and farming.",
      },
      {
        title: "Desertification",
        statement:
          "Land degradation in arid areas from overgrazing, deforestation and drought.",
      },
      {
        title: "Climate change",
        statement:
          "Erratic rainfall, droughts and floods threaten agriculture and water.",
      },
    ],
    workedExample: {
      problem:
        "Why is charcoal production a major environmental problem in Kenya?",
      steps: [
        "Charcoal production drives deforestation — trees are cut for fuel.",
        "Forest loss causes soil erosion, reduced rainfall and biodiversity loss.",
        "It also contributes to climate change.",
      ],
      answer:
        "Charcoal production deforests land — causing erosion, climate change and biodiversity loss.",
    },
    commonMistakes: [
      "Thinking environmental issues only affect rural areas — cities pollute too",
      "Confusing desertification with drought — desertification is land degradation",
      "Believing one country can solve climate change alone — it needs global action",
    ],
    realLifeLink:
      "Kenya's Mata wa Jamii programme pays communities to protect forests — a payment for ecosystem services approach.",
  },
  principles: [
    {
      kind: "definition",
      title: "Desertification",
      statement:
        "Degradation of land in arid areas into desert-like conditions.",
    },
    {
      kind: "definition",
      title: "Deforestation",
      statement: "The clearing of forests for fuel, farming or settlement.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-geo-env-1",
      difficulty: "foundation",
      prompt: "Desertification is:",
      answer: {
        type: "mcq",
        options: [
          "The expansion of deserts by wind",
          "Degradation of land in arid areas into desert-like conditions",
          "Natural desert formation",
          "Drought only",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "Degradation of land in arid areas into desert-like conditions",
      steps: [
        s(
          "Desertification is human-driven land degradation — overgrazing, deforestation, poor farming.",
          "Match the term to its meaning.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-env-2",
      difficulty: "foundation",
      prompt: "Kenya's forest cover is approximately:",
      answer: {
        type: "mcq",
        options: ["30%", "50%", "Under 10%", "70%"],
        correctIndex: 2,
      },
      finalAnswer: "Under 10%",
      steps: [
        s(
          "Kenya's forest cover has fallen below 10% due to deforestation.",
          "Recall the current forest cover.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-env-3",
      difficulty: "standard",
      prompt: "State two effects of deforestation in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Soil erosion and reduced fertility",
          "Reduced rainfall and water catchment",
          "Biodiversity loss",
          "Contribution to climate change",
        ],
      },
      finalAnswer:
        "Any two: soil erosion; reduced rainfall/catchment; biodiversity loss; climate change.",
      steps: [
        s(
          "Tree roots bind soil — removing forests exposes soil to erosion.",
          "Erosion is a direct effect.",
          "A1",
        ),
        s(
          "Forests act as water catchments; their loss reduces rainfall and biodiversity.",
          "Water and ecosystem effects.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-env-4",
      difficulty: "standard",
      prompt: "Explain how climate change affects Kenyan agriculture.",
      answer: {
        type: "text",
        accepted: [
          "Erratic and unreliable rainfall",
          "More frequent droughts and floods",
          "Shifting suitable areas for crops",
          "Reduced crop yields and food insecurity",
        ],
      },
      finalAnswer:
        "Climate change brings erratic rainfall, droughts and floods — threatening crop yields and food security.",
      steps: [
        s(
          "Rainfall patterns become unpredictable — planting calendars fail.",
          "Rain-fed agriculture is vulnerable.",
          "A1",
        ),
        s(
          "Droughts and floods increase, reducing yields and threatening food security.",
          "Extreme events increase.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Tourism                                                             */
/* ------------------------------------------------------------------ */

const tourism = makeConcept({
  slug: "tourism-in-kenya",
  title: "Tourism in Kenya",
  summary:
    "Describe Kenya's tourism industry — attractions, economic importance and challenges.",
  lesson: {
    objectives: [
      "Describe Kenya's main tourist attractions",
      "Explain the economic importance of tourism",
      "Discuss challenges facing the tourism industry",
    ],
    explanation: [
      "Kenya's tourism attractions include: wildlife safaris in national parks and reserves (Maasai Mara, Amboseli, Tsavo, Nakuru — famous for the Great Migration and Big Five), coastal beaches and marine parks (Diani, Watamu, Malindi), cultural tourism (Maasai villages, Lamu), mountain climbing (Mount Kenya, Kilimanjaro access), and conference tourism in Nairobi.",
      "Tourism is a major foreign exchange earner — contributing about 10% of GDP and employing over 2 million people directly and indirectly. It supports hotels, transport, guiding, craft industries and conservation. Safari tourism and coastal tourism are the mainstays; domestic tourism is growing.",
      "Challenges include insecurity (terrorist attacks affecting visitor numbers), seasonality (peak and off-peak seasons), environmental degradation (overcrowding in parks, pollution), competition from other destinations, high costs, and infrastructure gaps. Sustainable tourism — eco-tourism and community-based tourism — is being promoted to reduce negative impacts.",
    ],
    keyFacts: [
      {
        title: "Big Five",
        statement:
          "Lion, leopard, elephant, buffalo and rhino — Kenya's famous safari animals.",
      },
      {
        title: "Great Migration",
        statement:
          "Annual movement of wildebeest and zebra between Tanzania and Kenya's Maasai Mara.",
      },
      {
        title: "Tourism contribution",
        statement:
          "About 10% of GDP; over 2 million jobs directly and indirectly.",
      },
    ],
    workedExample: {
      problem:
        "Why is the Maasai Mara Kenya's most famous tourist destination?",
      steps: [
        "It hosts the Great Migration — millions of wildebeest and zebra.",
        "It has the Big Five in abundance.",
        "It offers year-round wildlife viewing.",
      ],
      answer:
        "The Maasai Mara hosts the Great Migration and the Big Five — making it Kenya's premier safari destination.",
    },
    commonMistakes: [
      "Thinking tourism only means beaches — safaris are Kenya's main attraction",
      "Believing tourism is risk-free for the environment — overuse degrades parks",
      "Confusing domestic and international tourism — both matter",
    ],
    realLifeLink:
      "Kenya's tourism was devastated by the 1998 US embassy bombing and 2013 Westgate attack — security remains critical to the industry.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ecotourism",
      statement:
        "Tourism that minimises environmental impact and benefits local communities.",
    },
    {
      kind: "property",
      title: "Big Five",
      statement:
        "Lion, leopard, elephant, buffalo and rhino — the flagship safari animals.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-geo-tourism-1",
      difficulty: "foundation",
      prompt: "The 'Big Five' safari animals are:",
      answer: {
        type: "mcq",
        options: [
          "Lion, leopard, elephant, buffalo, rhino",
          "Lion, tiger, elephant, bear, zebra",
          "Giraffe, zebra, hippo, crocodile, leopard",
          "Elephant, rhino, buffalo, hyena, cheetah",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Lion, leopard, elephant, buffalo, rhino",
      steps: [
        s(
          "The Big Five are lion, leopard, elephant, buffalo and rhino — the most sought-after safari animals.",
          "Recall the Big Five.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-tourism-2",
      difficulty: "foundation",
      prompt: "Kenya's tourism contributes approximately what share of GDP?",
      answer: {
        type: "mcq",
        options: ["2%", "5%", "10%", "25%"],
        correctIndex: 2,
      },
      finalAnswer: "10%",
      steps: [
        s(
          "Tourism contributes about 10% of Kenya's GDP and employs over 2 million people.",
          "Recall tourism's economic weight.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-tourism-3",
      difficulty: "standard",
      prompt: "State two challenges facing Kenya's tourism industry.",
      answer: {
        type: "text",
        accepted: [
          "Security threats and terrorist attacks",
          "Seasonality and dependence on peak seasons",
          "Environmental degradation from overuse",
          "High costs and competition",
        ],
      },
      finalAnswer:
        "Any two: security threats; seasonality; environmental degradation; high costs/competition.",
      steps: [
        s(
          "Terrorist attacks have disrupted tourism — security is a major concern.",
          "Security affects visitor numbers.",
          "A1",
        ),
        s(
          "Overcrowding in parks and seasonality create sustainability challenges.",
          "Environmental and economic challenges.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-tourism-4",
      difficulty: "standard",
      prompt: "Explain how tourism supports conservation in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Park entry fees fund conservation",
          "Tourism gives wildlife economic value",
          "Safari tourism funds anti-poaching",
          "Communities benefit and protect wildlife",
        ],
      },
      finalAnswer:
        "Tourism funds conservation through park fees and gives wildlife economic value — communities protect what earns them income.",
      steps: [
        s(
          "Park entry fees and tourism revenue fund conservation programmes.",
          "Direct funding link.",
          "A1",
        ),
        s(
          "Wildlife generates tourism income — communities protect animals that bring money.",
          "Economic incentive for conservation.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* International trade                                                 */
/* ------------------------------------------------------------------ */

const internationalTrade = makeConcept({
  slug: "international-trade",
  title: "International trade",
  summary:
    "Describe Kenya's imports and exports, trade partners and trade agreements.",
  lesson: {
    objectives: [
      "Describe Kenya's major exports and imports",
      "Identify Kenya's main trading partners",
      "Explain the role of trade agreements in Kenya's economy",
    ],
    explanation: [
      "Kenya's main exports include tea, coffee, flowers, vegetables, fruits, meat and fish, manufactured goods and services (tourism). Agricultural products dominate merchandise exports. Imports include petroleum products, machinery, vehicles, chemicals, pharmaceuticals, and manufactured goods.",
      "Kenya's main trading partners include the European Union (especially the UK for tea and flowers), the United States, China, India, Japan and Uganda (regional trade through the EAC). The Mombasa port is the gateway for most imports; exports leave through Mombasa and air freight for flowers and perishables.",
      "Trade agreements shape Kenya's trade: the EAC (East African Community) gives preferential access to regional markets; the AGOA (African Growth and Opportunity Act) gives Kenya duty-free access to US markets for textiles; COMESA and the EU's Economic Partnership Agreements provide frameworks. Kenya also trades under WTO rules.",
    ],
    keyFacts: [
      {
        title: "Main exports",
        statement: "Tea, coffee, flowers, vegetables, meat, fish and services.",
      },
      {
        title: "Main imports",
        statement:
          "Petroleum, machinery, vehicles, chemicals and pharmaceuticals.",
      },
      {
        title: "EAC",
        statement:
          "East African Community — preferential trade with regional partners.",
      },
    ],
    workedExample: {
      problem: "Why do Kenya's flowers reach European supermarkets quickly?",
      steps: [
        "Flowers are highly perishable — air freight is used.",
        "EU agreements give duty-free access.",
        "Kenya's proximity and direct flights make it competitive.",
      ],
      answer:
        "Air freight and EU trade agreements let Kenyan flowers reach Europe fresh and competitively.",
    },
    commonMistakes: [
      "Thinking Kenya only trades with Europe — it trades widely with Asia and Africa",
      "Confusing exports and imports — exports earn foreign exchange, imports spend it",
      "Believing trade agreements are only about tariffs — they also cover standards and services",
    ],
    realLifeLink:
      "Kenya's cut-flower industry exports over KSh 100 billion annually — a top-3 global exporter.",
  },
  principles: [
    {
      kind: "definition",
      title: "Export",
      statement:
        "Goods and services sold to other countries — earns foreign exchange.",
    },
    {
      kind: "definition",
      title: "Import",
      statement:
        "Goods and services bought from other countries — spends foreign exchange.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-geo-trade-1",
      difficulty: "foundation",
      prompt: "Kenya's main agricultural export is:",
      answer: {
        type: "mcq",
        options: ["Coffee", "Tea", "Cotton", "Tobacco"],
        correctIndex: 1,
      },
      finalAnswer: "Tea",
      steps: [
        s(
          "Tea is Kenya's largest agricultural export — grown mainly in the highlands.",
          "Identify the top export.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-trade-2",
      difficulty: "foundation",
      prompt: "Kenya's main import is:",
      answer: {
        type: "mcq",
        options: ["Tea", "Petroleum products", "Coffee", "Flowers"],
        correctIndex: 1,
      },
      finalAnswer: "Petroleum products",
      steps: [
        s(
          "Kenya imports most of its petroleum — a major import bill.",
          "Match import to its category.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-trade-3",
      difficulty: "standard",
      prompt: "State two benefits of the EAC to Kenya's trade.",
      answer: {
        type: "text",
        accepted: [
          "Preferential access to regional markets",
          "Free movement of goods and people",
          "Reduced tariffs on regional trade",
          "Common market of 200+ million people",
        ],
      },
      finalAnswer:
        "Any two: preferential market access; free movement; reduced tariffs; large common market.",
      steps: [
        s(
          "The EAC gives Kenya preferential access to a regional market of over 200 million people.",
          "Market size advantage.",
          "A1",
        ),
        s(
          "Reduced tariffs and free movement make regional trade easier.",
          "Trade facilitation benefits.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-trade-4",
      difficulty: "standard",
      prompt: "Explain why Kenya runs a trade deficit.",
      answer: {
        type: "text",
        accepted: [
          "Imports (oil, machinery) exceed exports",
          "Heavy dependence on imported petroleum",
          "Manufactured goods imported rather than produced",
          "Terms of trade unfavourable for raw materials",
        ],
      },
      finalAnswer:
        "Imports exceed exports — Kenya imports expensive manufactured goods and petroleum while exporting lower-value raw materials.",
      steps: [
        s(
          "Kenya imports petroleum, machinery and manufactured goods — costly items.",
          "Import structure.",
          "A1",
        ),
        s(
          "Exports are mainly raw agricultural products — lower value than imports.",
          "Terms of trade disadvantage.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Regional development                                                */
/* ------------------------------------------------------------------ */

const regionalDevelopment = makeConcept({
  slug: "regional-development",
  title: "Regional development",
  summary:
    "Describe Kenya's regional economic differences and strategies for balanced development.",
  lesson: {
    objectives: [
      "Describe Kenya's regional economic disparities",
      "Explain causes of regional imbalance",
      "Discuss strategies for balanced regional development",
    ],
    explanation: [
      "Kenya's regions have different economic profiles: the central highlands are the agricultural and manufacturing heartland (tea, coffee, dairy); Nairobi is the commercial and industrial capital; Mombasa is the port and tourism centre; the Rift Valley has mixed agriculture and tourism; western Kenya relies on agriculture and fishing; the arid north is pastoralist and least developed.",
      "Regional disparities arise from physical factors (climate, soils, mineral resources), historical factors (colonial infrastructure concentrated on the railway line and highlands), economic factors (agglomeration in Nairobi), and political factors (resource allocation). The north and some ASAL areas lag in infrastructure, services and investment.",
      "Balanced development strategies include: devolution (county governments bringing resources closer), infrastructure development (roads, railways, electricity to lagging regions), special economic zones, targeted programmes for ASAL areas, tourism development in under-visited regions, and resource allocation based on need rather than political influence.",
    ],
    keyFacts: [
      {
        title: "Regional disparities",
        statement:
          "Highlands/Nairobi developed; arid north lags in services and investment.",
      },
      {
        title: "Devolution",
        statement:
          "County governments aim to reduce regional inequality through local resource allocation.",
      },
      {
        title: "ASAL",
        statement:
          "Arid and Semi-Arid Lands — the least developed regions of Kenya.",
      },
    ],
    workedExample: {
      problem: "Why is Turkana County less developed than Kiambu?",
      steps: [
        "Turkana is arid — poor soils, unreliable rainfall, distance from markets.",
        "Kiambu has fertile soils, reliable rain, good transport and proximity to Nairobi.",
        "Physical and historical factors created the disparity.",
      ],
      answer:
        "Aridity and remoteness limit Turkana's development; fertile soils and access to markets developed Kiambu.",
    },
    commonMistakes: [
      "Thinking all regions should be identical — they have different resource endowments",
      "Believing devolution automatically solves inequality — it requires resources and capacity",
      "Confusing regional development with national growth — they are related but distinct",
    ],
    realLifeLink:
      "Kenya's Lamu port project aims to develop the neglected coast — a regional development strategy.",
  },
  principles: [
    {
      kind: "definition",
      title: "Regional disparity",
      statement:
        "Differences in development levels between regions of a country.",
    },
    {
      kind: "principle",
      title: "Balanced development",
      statement:
        "Strategies to reduce regional inequality through infrastructure, investment and devolution.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-geo-region-1",
      difficulty: "foundation",
      prompt: "The most developed region of Kenya is:",
      answer: {
        type: "mcq",
        options: [
          "Northern Kenya",
          "Coastal region",
          "Central highlands and Nairobi",
          "Western Kenya",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Central highlands and Nairobi",
      steps: [
        s(
          "The central highlands and Nairobi are Kenya's most developed — agriculture, industry and services.",
          "Identify the most developed region.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-region-2",
      difficulty: "foundation",
      prompt: "ASAL stands for:",
      answer: {
        type: "mcq",
        options: [
          "Agricultural and Soil Area Lands",
          "Arid and Semi-Arid Lands",
          "African Sustainable Agriculture Lands",
          "All Season Agriculture Lands",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Arid and Semi-Arid Lands",
      steps: [
        s(
          "ASAL = Arid and Semi-Arid Lands — Kenya's driest, least developed regions.",
          "Expand the acronym.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-region-3",
      difficulty: "standard",
      prompt: "State two causes of regional disparity in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Physical factors — climate, soils, resources",
          "Historical — colonial infrastructure concentrated on highlands",
          "Economic — agglomeration in Nairobi",
          "Political — unequal resource allocation",
        ],
      },
      finalAnswer:
        "Any two: physical factors; historical infrastructure; economic agglomeration; political allocation.",
      steps: [
        s(
          "Climate, soils and resources differ — fertile highlands vs arid north.",
          "Physical endowments differ.",
          "A1",
        ),
        s(
          "Colonial infrastructure favoured the highlands; economic activity agglomerates in cities.",
          "Historical and economic factors.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-geo-region-4",
      difficulty: "standard",
      prompt: "Explain how devolution promotes regional development.",
      answer: {
        type: "text",
        accepted: [
          "County governments allocate resources locally",
          "Brings services closer to citizens",
          "Reduces dependence on central government",
          "Allows counties to address local needs",
        ],
      },
      finalAnswer:
        "Devolution gives counties resources and powers to address local development needs directly.",
      steps: [
        s(
          "The 2010 constitution devolved power and resources to 47 counties.",
          "Decentralisation mechanism.",
          "A1",
        ),
        s(
          "Counties can prioritise local needs — agriculture, health, infrastructure.",
          "Local control of development.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseGeoF4: GradeSeed = {
  subject: "kcse-geography",
  grade: 4,
  strands: [
    {
      slug: "environmental-studies",
      title: "Environmental Studies",
      subStrands: [
        {
          slug: "environmental-issues",
          title: "Environmental issues",
          description:
            "Deforestation, desertification, pollution and climate change.",
          concepts: [environmentalIssues],
        },
      ],
    },
    {
      slug: "tourism",
      title: "Tourism",
      subStrands: [
        {
          slug: "tourism-in-kenya",
          title: "Tourism in Kenya",
          description:
            "Attractions, economic importance and challenges of tourism.",
          concepts: [tourism],
        },
      ],
    },
    {
      slug: "trade",
      title: "Trade",
      subStrands: [
        {
          slug: "international-trade",
          title: "International trade",
          description:
            "Kenya's imports, exports, partners and trade agreements.",
          concepts: [internationalTrade],
        },
      ],
    },
    {
      slug: "development",
      title: "Development",
      subStrands: [
        {
          slug: "regional-development",
          title: "Regional development",
          description:
            "Regional disparities and strategies for balanced development.",
          concepts: [regionalDevelopment],
        },
      ],
    },
    ...kcseGeoF4Extra,
  ],
};
