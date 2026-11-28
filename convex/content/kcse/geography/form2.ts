import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseGeoF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Geography — old 8-4-4 syllabus.
 * Covers: map interpretation, population, settlement,
 * transport and communication, and Kenya's economic
 * activities. */

/* ------------------------------------------------------------------ */
/* Map interpretation                                                  */
/* ------------------------------------------------------------------ */

const mapInterpretation = makeConcept({
  slug: "map-interpretation",
  title: "Map interpretation",
  summary:
    "Use map features — contours, grid references, symbols and heights — to interpret and measure on maps.",
  lesson: {
    objectives: [
      "Read grid references accurately",
      "Interpret contour patterns and heights",
      "Calculate distances, areas and gradients from maps",
    ],
    explanation: [
      "Grid references locate places on a map using eastings (vertical lines) and northings (horizontal lines). A four-figure reference gives a 1 km square (e.g., 36/45 = the square containing the point); a six-figure reference is precise to 100 m within that square.",
      "Contours reveal relief. Closely spaced contours = steep slope; widely spaced = gentle. V-shaped contours pointing uphill indicate valleys; contours bending uphill indicate spurs. Index contours (thicker, labelled) show heights — the height of any point can be estimated by interpolation between contours.",
      "Distance is measured with a ruler then converted by the scale. Area is estimated by counting grid squares. Gradient (slope steepness) = vertical height difference ÷ horizontal distance. These calculations are essential for route planning, settlement site selection and engineering.",
    ],
    keyFacts: [
      {
        title: "Grid reference",
        statement:
          "Four figures = 1 km square; six figures = precise to 100 m.",
      },
      {
        title: "Contour spacing",
        statement: "Close spacing = steep; wide spacing = gentle slope.",
      },
      {
        title: "Gradient",
        statement:
          "Height difference divided by horizontal distance — measures slope steepness.",
      },
    ],
    workedExample: {
      problem:
        "Two points on a 1:50 000 map are 5 cm apart. The contour heights differ by 100 m. Calculate the gradient.",
      steps: [
        "Map distance 5 cm × 0.5 km/cm = 2.5 km = 2500 m horizontal.",
        "Gradient = height difference ÷ horizontal distance.",
        "100 m ÷ 2500 m = 0.04 = 4% or 1:25.",
      ],
      answer: "Gradient = 0.04 (1:25 or 4%)",
    },
    commonMistakes: [
      "Reading northing first — eastings always come first",
      "Forgetting to convert map distance before calculating gradient",
      "Thinking V contours always point downhill — they point uphill in valleys",
    ],
    realLifeLink:
      "Surveyors and road engineers use these map skills to choose routes and calculate earthworks for roads and pipelines.",
  },
  principles: [
    {
      kind: "definition",
      title: "Grid reference",
      statement:
        "A pair of numbers (easting, northing) locating a point on a map.",
    },
    {
      kind: "formula",
      title: "Gradient",
      statement: "Vertical height difference ÷ horizontal distance.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-geo-map-1",
      difficulty: "foundation",
      prompt:
        "In a four-figure grid reference, what does the first pair of numbers give?",
      answer: {
        type: "mcq",
        options: [
          "Eastings (vertical lines)",
          "Northings (horizontal lines)",
          "Height above sea level",
          "Map scale",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Eastings (vertical lines)",
      steps: [
        s(
          "Grid references are written easting first, then northing.",
          "Eastings are the vertical lines on the map.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-map-2",
      difficulty: "foundation",
      prompt: "Closely spaced contour lines indicate:",
      answer: {
        type: "mcq",
        options: ["Flat land", "Gentle slope", "Steep slope", "A river"],
        correctIndex: 2,
      },
      finalAnswer: "Steep slope",
      steps: [
        s(
          "Contours bunch together where height changes rapidly — steep slopes.",
          "Spacing reflects slope steepness.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-map-3",
      difficulty: "standard",
      prompt:
        "On a 1:50 000 map, two towns are 10 cm apart. Calculate the real distance in kilometres.",
      answer: {
        type: "numeric",
        value: 5,
        unit: "km",
      },
      finalAnswer: "5 km",
      steps: [
        s(
          "Scale 1:50 000 → 1 cm = 0.5 km.",
          "Convert the scale to km per cm.",
          "M1",
        ),
        s(
          "10 cm × 0.5 km/cm = 5 km.",
          "Multiply map distance by scale factor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-map-4",
      difficulty: "standard",
      prompt: "V-shaped contours that point uphill typically indicate:",
      answer: {
        type: "text",
        accepted: ["A valley", "A river valley", "A drainage line"],
      },
      finalAnswer: "A valley",
      steps: [
        s(
          "Contours bend to form a V pointing uphill in valleys — the V points towards higher ground.",
          "Valley contours point uphill; spur contours point downhill.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Population                                                          */
/* ------------------------------------------------------------------ */

const population = makeConcept({
  slug: "population-of-kenya",
  title: "Population of Kenya",
  summary:
    "Describe Kenya's population distribution, density and the factors affecting them.",
  lesson: {
    objectives: [
      "Describe the distribution and density of Kenya's population",
      "Explain factors affecting population distribution",
      "Discuss population problems and policies",
    ],
    explanation: [
      "Kenya's population is about 55 million (2023) and growing. It is unevenly distributed: the highest densities are in the central highlands (Kiambu, Murang'a, Nyeri, Meru), around Lake Victoria (Kisumu, Siaya), and the coastal towns (Mombasa). The lowest densities are in the arid north (Turkana, Mandera, Wajir) and parts of the Rift Valley.",
      "Distribution is controlled by physical and human factors. High rainfall and fertile volcanic soils attract settlement in the highlands. Water availability, flat or gently sloping land, and transport routes also attract people. Conversely, aridity, poor soils, tsetse fly, malaria and distance from markets repel settlement — the north is sparsely populated partly because of disease and drought.",
      "Rapid population growth creates pressure: land subdivision, urban congestion, unemployment, pressure on services and environmental degradation. Kenya's population policy promotes family planning, education and economic development to manage growth. Urbanisation — people moving to towns — creates its own problems of overcrowding and informal settlements.",
    ],
    keyFacts: [
      {
        title: "Population density",
        statement:
          "Highest in central highlands and around Lake Victoria; lowest in the arid north.",
      },
      {
        title: "Population growth",
        statement:
          "Kenya's population grows rapidly — about 55 million and increasing.",
      },
      {
        title: "Urbanisation",
        statement:
          "Movement of people from rural to urban areas — a major demographic trend.",
      },
    ],
    workedExample: {
      problem:
        "Why is Turkana County sparsely populated while Kiambu is densely populated?",
      steps: [
        "Turkana is arid with poor soils, drought and disease.",
        "Kiambu has fertile volcanic soils, reliable rainfall and good transport.",
        "Physical factors repel settlement in Turkana and attract it in Kiambu.",
      ],
      answer:
        "Aridity and poor conditions repel settlement in Turkana; fertile soils and rainfall attract dense settlement in Kiambu.",
    },
    commonMistakes: [
      "Thinking population is evenly distributed — it is concentrated in high-potential areas",
      "Confusing density with total population — density is people per unit area",
      "Believing all population problems are negative — growth also means a larger workforce",
    ],
    realLifeLink:
      "Nairobi's population exceeds 4 million, but rural-urban migration continues to strain urban services and housing.",
  },
  principles: [
    {
      kind: "definition",
      title: "Population density",
      statement:
        "The number of people per unit area — persons per square kilometre.",
    },
    {
      kind: "principle",
      title: "Population distribution",
      statement:
        "People cluster where physical conditions and economic opportunities are favourable.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-geo-pop-1",
      difficulty: "foundation",
      prompt: "The region with the highest population density in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Turkana", "Mandera", "Central highlands", "Northern Kenya"],
        correctIndex: 2,
      },
      finalAnswer: "Central highlands",
      steps: [
        s(
          "The central highlands (Kiambu, Murang'a, Nyeri) have the highest density due to fertile soils and rainfall.",
          "Identify the most densely populated region.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-pop-2",
      difficulty: "foundation",
      prompt: "Population density is measured as:",
      answer: {
        type: "mcq",
        options: [
          "Total population",
          "People per square kilometre",
          "Birth rate minus death rate",
          "Number of towns",
        ],
        correctIndex: 1,
      },
      finalAnswer: "People per square kilometre",
      steps: [
        s(
          "Density = total population ÷ land area, expressed per square kilometre.",
          "Match the term to its definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-pop-3",
      difficulty: "standard",
      prompt: "State two physical factors that attract settlement in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Fertile volcanic soils",
          "Reliable rainfall",
          "Flat or gently sloping land",
          "Availability of water",
        ],
      },
      finalAnswer:
        "Any two: fertile soils, reliable rainfall, gentle terrain, water availability.",
      steps: [
        s(
          "Fertile soils and reliable rainfall support agriculture and attract settlers.",
          "Physical conditions determine habitability.",
          "A1",
        ),
        s(
          "Gently sloping land is easier to farm and build on; water availability is essential.",
          "Terrain and water attract settlement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-pop-4",
      difficulty: "standard",
      prompt: "Explain why arid northern Kenya is sparsely populated.",
      answer: {
        type: "text",
        accepted: [
          "Low unreliable rainfall and drought",
          "Poor soils unsuitable for farming",
          "Disease such as malaria and tsetse fly",
          "Distance from markets and services",
        ],
      },
      finalAnswer:
        "Aridity, poor soils, disease and distance from services repel settlement in the north.",
      steps: [
        s(
          "The north receives little and unreliable rainfall — drought is common.",
          "Water scarcity limits settlement.",
          "A1",
        ),
        s(
          "Poor soils, disease and distance from markets make the area unattractive.",
          "Multiple repelling factors.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Settlement                                                          */
/* ------------------------------------------------------------------ */

const settlement = makeConcept({
  slug: "settlement-patterns",
  title: "Settlement patterns",
  summary:
    "Describe rural and urban settlement patterns and the factors influencing them.",
  lesson: {
    objectives: [
      "Distinguish nucleated, linear and dispersed settlement",
      "Describe urban settlement patterns",
      "Explain factors influencing settlement",
    ],
    explanation: [
      "Rural settlement patterns describe how houses and farms are arranged. Nucleated settlement — houses clustered together around a centre — is common where land is limited or defence is needed. Linear settlement — houses along a road, river or ridge — follows a natural feature. Dispersed settlement — isolated farms scattered across the land — occurs where each family needs large land for farming.",
      "Urban settlement patterns include the concentric zone model — city centre (CBD) surrounded by rings of older housing, newer suburbs, then commuter zones. The sector model shows growth along transport routes; the multiple nuclei model shows growth around several centres.",
      "Settlement is influenced by water availability (people settle near rivers and lakes), defensibility (hills and forts), transport (roads and railways), economic activity (markets, mines, ports) and land quality (fertile soils attract farms). Modern factors include government planning, land tenure and urbanisation trends.",
    ],
    keyFacts: [
      {
        title: "Nucleated",
        statement:
          "Houses clustered together — common where land is scarce or defence needed.",
      },
      {
        title: "Linear",
        statement: "Houses along a road, river or ridge.",
      },
      {
        title: "Concentric zones",
        statement:
          "Urban model: CBD at centre, rings of housing and suburbs outward.",
      },
    ],
    workedExample: {
      problem:
        "A Kenyan village has all houses in one tight cluster with fields radiating out. What pattern is this and why might it have developed?",
      steps: [
        "Houses clustered together = nucleated settlement.",
        "Possible reasons: limited land, defence, water source nearby.",
        "Fields outside the nucleus are worked by the villagers.",
      ],
      answer:
        "Nucleated settlement — likely for defence, shared resources or limited building land.",
    },
    commonMistakes: [
      "Confusing nucleated with dispersed — clustered vs scattered",
      "Thinking settlement patterns are random — they follow water, transport and land",
      "Believing urban patterns are identical everywhere — models are simplifications",
    ],
    realLifeLink:
      "Many Kenyan market centres grew along the Uganda Railway — a classic linear settlement pattern.",
  },
  principles: [
    {
      kind: "definition",
      title: "Settlement pattern",
      statement:
        "The spatial arrangement of buildings and farms — nucleated, linear or dispersed.",
    },
    {
      kind: "principle",
      title: "Settlement factors",
      statement:
        "Water, defence, transport, land quality and economic activity shape settlement.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-geo-settle-1",
      difficulty: "foundation",
      prompt: "Houses clustered together in one place is called:",
      answer: {
        type: "mcq",
        options: ["Dispersed", "Linear", "Nucleated", "Scattered"],
        correctIndex: 2,
      },
      finalAnswer: "Nucleated",
      steps: [
        s(
          "Nucleated = clustered around a centre; dispersed = scattered; linear = along a feature.",
          "Match the pattern to its description.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-settle-2",
      difficulty: "foundation",
      prompt: "Which factor most influences where rural settlement develops?",
      answer: {
        type: "mcq",
        options: [
          "Availability of water",
          "Distance to coast",
          "Soil colour",
          "Language",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Availability of water",
      steps: [
        s(
          "Water is essential for drinking, cooking and farming — settlements cluster near water sources.",
          "Water is the most fundamental settlement factor.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-settle-3",
      difficulty: "standard",
      prompt: "Describe the concentric zone model of urban structure.",
      answer: {
        type: "text",
        accepted: [
          "CBD at centre surrounded by rings",
          "Inner ring older housing",
          "Outer rings newer suburbs and commuter zones",
          "Each ring has a different land use",
        ],
      },
      finalAnswer:
        "The concentric model shows the CBD at centre with rings of progressively newer housing and suburbs outward.",
      steps: [
        s(
          "The CBD is at the centre — the commercial heart of the city.",
          "The model is built around the centre.",
          "A1",
        ),
        s(
          "Rings outward show older inner housing, then newer suburbs and commuter zones.",
          "Each ring represents a different era of growth.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-settle-4",
      difficulty: "standard",
      prompt:
        "State two factors that would encourage dispersed rural settlement.",
      answer: {
        type: "text",
        accepted: [
          "Each family needs large land for farming",
          "Water sources are scattered",
          "Low population density",
          "No need for defence",
        ],
      },
      finalAnswer:
        "Any two: large land needs per family; scattered water; low density; no defensive need.",
      steps: [
        s(
          "When each family needs extensive land, houses spread out — dispersed pattern.",
          "Land requirement drives dispersion.",
          "A1",
        ),
        s(
          "Scattered water sources and low population density also favour dispersion.",
          "Resource distribution shapes patterns.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Transport and communication                                         */
/* ------------------------------------------------------------------ */

const transport = makeConcept({
  slug: "transport-and-communication",
  title: "Transport and communication",
  summary:
    "Describe Kenya's transport and communication networks and their importance to the economy.",
  lesson: {
    objectives: [
      "Describe the main transport modes in Kenya",
      "Explain the importance of transport to the economy",
      "Identify communication systems and their uses",
    ],
    explanation: [
      "Kenya's transport network includes roads (the most important — over 150 000 km of roads), railways (the Mombasa–Nairobi–Kisumu line and the Standard Gauge Railway to Naivasha), air transport (Jomo Kenyatta International, Moi International), water transport (Lake Victoria ferries, coastal shipping) and pipelines (oil from Mombasa to Nairobi).",
      "Transport is vital to the economy: it moves people, raw materials and finished goods, opens markets for farmers, and supports tourism. Poor transport raises the cost of goods — a farmer far from a road gets lower prices for produce. The Mombasa port handles most of Kenya's imports and exports.",
      "Communication systems include the postal service, telephone (landline and mobile — Safaricom, Airtel), radio (very important in rural areas), television, internet and mobile money (M-Pesa revolutionised payments). Communication links businesses to markets, delivers information and services, and connects Kenya to the world.",
    ],
    keyFacts: [
      {
        title: "Roads",
        statement:
          "The dominant transport mode — most goods and people move by road.",
      },
      {
        title: "Mombasa port",
        statement:
          "Handles most of Kenya's imports and exports — the gateway to the world.",
      },
      {
        title: "M-Pesa",
        statement:
          "Mobile money service that transformed Kenyan payments and banking.",
      },
    ],
    workedExample: {
      problem:
        "Why does a farmer near a good road earn more than one far from transport?",
      steps: [
        "Roads let farmers reach markets cheaply and quickly.",
        "Better access means more buyers and higher prices.",
        "Poor transport raises costs and reduces market access.",
      ],
      answer:
        "Good transport gives access to more markets and higher prices; poor transport isolates farmers.",
    },
    commonMistakes: [
      "Thinking railways are the main transport — roads dominate in Kenya",
      "Believing Mombasa is just a tourist port — it handles most trade",
      "Confusing communication with transport — one moves goods/people, the other information",
    ],
    realLifeLink:
      "M-Pesa, launched in 2007, transformed Kenyan commerce — over 30 million Kenyans use mobile money daily.",
  },
  principles: [
    {
      kind: "definition",
      title: "Transport",
      statement: "The movement of people and goods from one place to another.",
    },
    {
      kind: "definition",
      title: "Communication",
      statement:
        "The transmission of information — postal, telephone, radio, internet.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-geo-trans-1",
      difficulty: "foundation",
      prompt: "The most important mode of transport in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Railway", "Road", "Air", "Water"],
        correctIndex: 1,
      },
      finalAnswer: "Road",
      steps: [
        s(
          "Roads carry most people and goods in Kenya — over 150 000 km of road network.",
          "Match mode to its dominance.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-trans-2",
      difficulty: "foundation",
      prompt: "Which port handles most of Kenya's imports and exports?",
      answer: {
        type: "mcq",
        options: ["Lamu", "Mombasa", "Kisumu", "Malindi"],
        correctIndex: 1,
      },
      finalAnswer: "Mombasa",
      steps: [
        s(
          "Mombasa is Kenya's main seaport — it handles the bulk of international trade.",
          "Identify the principal port.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-trans-3",
      difficulty: "standard",
      prompt: "State two ways transport affects agricultural production.",
      answer: {
        type: "text",
        accepted: [
          "Opens markets for farm produce",
          "Reduces cost of inputs like fertiliser",
          "Allows export of cash crops",
          "Poor transport lowers farm-gate prices",
        ],
      },
      finalAnswer:
        "Any two: market access; cheaper inputs; export capability; poor transport lowers prices.",
      steps: [
        s(
          "Transport connects farmers to markets — good access means better prices.",
          "Market access determines profitability.",
          "A1",
        ),
        s(
          "Transport also brings inputs like fertiliser and machinery to the farm.",
          "Inputs reach farms via transport.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-trans-4",
      difficulty: "standard",
      prompt:
        "Explain the importance of communication systems to Kenya's economy.",
      answer: {
        type: "text",
        accepted: [
          "Connects businesses to markets and customers",
          "Mobile money enables financial transactions",
          "Delivers information and services",
          "Supports e-commerce and digital services",
        ],
      },
      finalAnswer:
        "Communication links businesses to markets, enables mobile money and delivers information — driving economic activity.",
      steps: [
        s(
          "Mobile phones and internet connect businesses to customers and markets.",
          "Communication is essential for commerce.",
          "A1",
        ),
        s(
          "M-Pesa and mobile banking transformed financial inclusion and trade.",
          "Digital communication enables financial services.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Kenya's economic activities                                         */
/* ------------------------------------------------------------------ */

const economicActivities = makeConcept({
  slug: "kenyas-economic-activities",
  title: "Kenya's economic activities",
  summary:
    "Describe the main economic activities in Kenya — agriculture, mining, manufacturing and services.",
  lesson: {
    objectives: [
      "Describe Kenya's main economic sectors",
      "Identify major agricultural, mineral and industrial products",
      "Explain the distribution of economic activities",
    ],
    explanation: [
      "Agriculture is Kenya's largest employer and a major export earner. Cash crops include tea (Kenya is a top-10 tea exporter), coffee, sisal, pyrethrum and flowers (Kenya is a leading cut-flower exporter). Food crops include maize, wheat, rice, potatoes and vegetables. Livestock — dairy, beef and poultry — is also major.",
      "Mining contributes minerals including soda ash (Lake Magadi), fluorspar, limestone, gold (Kakamega, Migori), titanium (Kwale) and oil (Lokichar basin, discovered 2012). Manufacturing includes food processing, cement ( Bamburi), textiles, beverages (EABL) and assembly plants. The sector is concentrated in Nairobi, Mombasa and Kisumu.",
      "Services — tourism, banking, telecommunications, transport and government — dominate Kenya's GDP. Tourism is a major foreign exchange earner centred on the coast and safari parks. The economy has grown but faces challenges: unemployment, inequality, dependence on rain-fed agriculture and infrastructure gaps.",
    ],
    keyFacts: [
      {
        title: "Cash crops",
        statement:
          "Tea, coffee, sisal, pyrethrum and flowers — Kenya's main agricultural exports.",
      },
      {
        title: "Mining",
        statement:
          "Soda ash, limestone, gold, titanium and oil — mostly in Rift Valley and coastal areas.",
      },
      {
        title: "Tourism",
        statement:
          "A major service sector — safari parks and coast beaches attract visitors.",
      },
    ],
    workedExample: {
      problem:
        "Why is agriculture still important to Kenya's economy despite growth in services?",
      steps: [
        "Agriculture employs over 70% of the workforce.",
        "It provides food security and raw materials for industry.",
        "Cash crop exports earn foreign exchange.",
      ],
      answer:
        "Agriculture remains the largest employer, food source and export earner despite service sector growth.",
    },
    commonMistakes: [
      "Thinking mining or manufacturing dominates — agriculture employs most Kenyans",
      "Confusing cash crops with food crops — cash crops are grown for sale/export",
      "Believing oil is a major current export — it is newly discovered and not yet fully exploited",
    ],
    realLifeLink:
      "Kenya is the world's third-largest tea exporter and Africa's largest cut-flower exporter.",
  },
  principles: [
    {
      kind: "definition",
      title: "Cash crop",
      statement:
        "A crop grown primarily for sale — tea, coffee, flowers — rather than subsistence.",
    },
    {
      kind: "definition",
      title: "Economic sector",
      statement:
        "A broad category of economic activity — agriculture, industry, services.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-geo-econ-1",
      difficulty: "foundation",
      prompt: "Kenya's most important cash crop export is:",
      answer: {
        type: "mcq",
        options: ["Coffee", "Tea", "Sisal", "Cotton"],
        correctIndex: 1,
      },
      finalAnswer: "Tea",
      steps: [
        s(
          "Tea is Kenya's largest agricultural export — grown mainly in the highlands.",
          "Match crop to its export rank.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-econ-2",
      difficulty: "foundation",
      prompt: "Soda ash in Kenya is obtained from:",
      answer: {
        type: "mcq",
        options: [
          "Lake Victoria",
          "Lake Magadi",
          "Mount Kenya glaciers",
          "Coastal reefs",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Lake Magadi",
      steps: [
        s(
          "Lake Magadi in the Rift Valley is famous for soda ash — a major mineral export.",
          "Identify the mineral's source.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-econ-3",
      difficulty: "standard",
      prompt: "State two reasons why tourism is important to Kenya's economy.",
      answer: {
        type: "text",
        accepted: [
          "Major source of foreign exchange",
          "Creates employment",
          "Supports transport and hospitality sectors",
          "Promotes conservation of wildlife",
        ],
      },
      finalAnswer:
        "Any two: foreign exchange; employment; supports related sectors; conservation.",
      steps: [
        s(
          "Tourism earns foreign exchange from international visitors.",
          "Tourism is a top foreign exchange earner.",
          "A1",
        ),
        s(
          "It creates jobs in hotels, transport, guiding and craft industries.",
          "Tourism has wide employment effects.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-geo-econ-4",
      difficulty: "standard",
      prompt:
        "Explain why agriculture remains Kenya's largest employer despite growth in other sectors.",
      answer: {
        type: "text",
        accepted: [
          "Over 70% of workforce engaged in agriculture",
          "Subsistence farming absorbs labour",
          "Limited industrialisation and urbanisation",
          "Agriculture is the main livelihood for rural Kenyans",
        ],
      },
      finalAnswer:
        "Agriculture employs most Kenyans because the majority live in rural areas and depend on farming for livelihood.",
      steps: [
        s(
          "Most Kenyans live in rural areas where farming is the main occupation.",
          "Rural population depends on agriculture.",
          "A1",
        ),
        s(
          "Limited industrial jobs mean agriculture remains the dominant employer.",
          "Economic structure keeps agriculture dominant.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseGeoF2: GradeSeed = {
  subject: "kcse-geography",
  grade: 2,
  strands: [
    {
      slug: "map-work",
      title: "Map Work",
      subStrands: [
        {
          slug: "map-interpretation",
          title: "Map interpretation",
          description:
            "Grid references, contours, distances, areas and gradients.",
          concepts: [mapInterpretation],
        },
      ],
    },
    {
      slug: "population-and-settlement",
      title: "Population and Settlement",
      subStrands: [
        {
          slug: "population-of-kenya",
          title: "Population of Kenya",
          description: "Population distribution, density and growth.",
          concepts: [population],
        },
        {
          slug: "settlement-patterns",
          title: "Settlement patterns",
          description: "Rural and urban settlement patterns and their factors.",
          concepts: [settlement],
        },
      ],
    },
    {
      slug: "transport-and-economy",
      title: "Transport and Economy",
      subStrands: [
        {
          slug: "transport-and-communication",
          title: "Transport and communication",
          description:
            "Kenya's transport networks, ports and communication systems.",
          concepts: [transport],
        },
        {
          slug: "kenyas-economic-activities",
          title: "Kenya's economic activities",
          description:
            "Agriculture, mining, manufacturing and services in Kenya.",
          concepts: [economicActivities],
        },
      ],
    },
    ...kcseGeoF2Extra,
  ],
};
