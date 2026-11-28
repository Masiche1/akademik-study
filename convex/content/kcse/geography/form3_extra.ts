import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Geography — expansion B.
 * Covers: geomorphology detail, soils detail, hydrology detail,
 * and regional development issues. */

const geomorphology = makeConcept({
  slug: "geomorphology-landforms",
  title: "Geomorphology — landforms",
  summary:
    "Describe major landforms — plateaus, rift valleys, volcanic mountains, erosional and depositional features.",
  lesson: {
    objectives: [
      "Describe Kenya's major landform regions",
      "Explain the formation of Rift Valley and volcanic mountains",
      "Describe erosional and depositional features",
    ],
    explanation: [
      "Kenya's landforms reflect tectonic and erosional processes. The Rift Valley — part of the East African Rift System — formed by tectonic plate divergence: crust stretched, faulted, dropped between parallel faults creating graben (valley) and horsts (escarpments). Kenya's floor is 600-900m below surrounding plateaus — Lakes Nakuru, Naivasha, Bogoria, Baringo, Magadi occupy the depression. Formation ongoing — earthquakes occur; future may see new ocean forming (Red Sea extension).",
      "Volcanic mountains: Kenya's highlands include volcanic cones — Mount Kenya (5,199m — extinct volcano, glaciers historically), Aberdares, Mau Range, Cherangani Hills, Mount Elgon (4,321m — extinct, caldera). Formed by East African volcanic activity — lava flows created fertile soils (Andosols). Rift escarpments — Ngong Hills, Mau escarpment, Aberdare ranges — fault-line scarps marking plate boundary. Coastal plains — low-lying east of coastal ranges, sandy beaches, mangrove swamps.",
      "Erosional features: V-shaped valleys (young rivers cutting down), gorges (Nairobi National Park's Mbagathi, Tsavo's Galana), waterfalls (Lelwel, Cheplangat), inselbergs (isolated rock hills — kopjes of Tsavo, granite tors), pediments (eroded rock surfaces at mountain bases). Depositional: floodplains (Tana, Athi rivers — fertile), deltas (Tana delta — Kenya's largest wetland), alluvial fans, beaches, dunes (Malindi-Watamu). Each landform influences settlement, agriculture, transport — valleys for farming, mountains for water catchment and tourism, plains for ranching.",
    ],
    keyFacts: [
      {
        title: "Rift Valley",
        statement: "Tectonic graben — lakes, escarpments.",
      },
      {
        title: "Mount Kenya",
        statement: "5,199m extinct volcano — Kenya's highest.",
      },
      { title: "Depositional", statement: "Floodplains, deltas, dunes." },
    ],
    workedExample: {
      problem: "How did the Rift Valley form?",
      steps: [
        "Tectonic plates diverged — crust stretched.",
        "Faulting dropped central block — graben.",
      ],
      answer:
        "Rift Valley formed by tectonic divergence — crust faulted and dropped creating valley floor.",
    },
    commonMistakes: [
      "Thinking Rift Valley is just erosion — it's tectonic",
      "Confusing graben and horst — dropped vs uplifted blocks",
    ],
    realLifeLink:
      "Rift Valley lakes are tourist attractions — flamingos at Nakuru, Naivasha's Crescent Island.",
  },
  principles: [
    {
      kind: "definition",
      title: "Graben",
      statement: "Valley block dropped between faults.",
    },
    {
      kind: "definition",
      title: "Horst",
      statement: "Uplifted block forming escarpment.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f3-x1-01",
      "foundation",
      "The Rift Valley formed through:",
      mcq(
        [
          "River erosion",
          "Tectonic plate divergence",
          "Volcanic eruption",
          "Glaciation",
        ],
        1,
      ),
      "Tectonic plate divergence",
      ["Plates pulled apart — crust faulted.", "Match cause."],
    ),
    q1(
      "kcg-eo-f3-x1-02",
      "foundation",
      "Kenya's highest mountain is:",
      mcq(
        [
          "Mount Elgon",
          "Mount Kenya (5,199m)",
          "Aberdares",
          "Mount Kilimanjaro",
        ],
        1,
      ),
      "Mount Kenya (5,199m)",
      ["Kenya's peak — extinct volcano.", "Match peak."],
    ),
    q1(
      "kcg-eo-f3-x1-03",
      "standard",
      "A graben is:",
      mcq(
        [
          "Uplifted block",
          "Dropped block between faults",
          "Volcanic cone",
          "River valley",
        ],
        1,
      ),
      "Dropped block between faults",
      ["Graben = valley floor; horst = uplifted.", "Match term."],
    ),
    q1(
      "kcg-eo-f3-x1-04",
      "standard",
      "Name two erosional landforms in Kenya.",
      text([
        "V-shaped valleys",
        "Gorges",
        "Waterfalls",
        "Inselbergs",
        "Pediments",
        "Hogbacks",
      ]),
      "Any two.",
      ["Erosion carves valleys, gorges, waterfalls.", "List landforms."],
    ),
    q1(
      "kcg-eo-f3-x1-05",
      "standard",
      "The Tana delta is an example of:",
      mcq(
        [
          "Erosional feature",
          "Depositional feature — sediment accumulation",
          "Tectonic feature",
          "Volcanic feature",
        ],
        1,
      ),
      "Depositional feature — sediment accumulation",
      ["Deltas form where rivers deposit sediment.", "Match type."],
    ),
  ],
});

const soilsDetail = makeConcept({
  slug: "soils-of-kenya-detail",
  title: "Soils of Kenya in detail",
  summary:
    "Describe Kenya's soil types in detail — formation factors, distribution and agricultural suitability.",
  lesson: {
    objectives: [
      "Explain soil formation factors",
      "Describe major Kenya soil types and distribution",
      "Evaluate agricultural suitability",
    ],
    explanation: [
      "Soil formation (pedogenesis) involves five factors: parent material (rock type — granite gives sandy soils, volcanic gives fertile andosols), climate (tropical weathering leaches nutrients — humid tropics have poor soils despite lush vegetation; arid areas accumulate salts), organisms (vegetation, microbes, earthworms add organic matter), topography (slopes erode thin soils, valleys accumulate deep soils), and time (young soils thin, old soils deeply weathered). Soil profile: O (organic litter), A (topsoil — humus, dark), B (subsoil — minerals, clay), C (weathered parent rock), R (bedrock).",
      "Kenya's main soil types: Ferralsols (Oxisols) — deeply weathered, acidic, low fertility, red from iron oxides — western and central highlands; Luvisols — clayey subsoil, moderate-high fertility — Rift Valley, central; Acrisols — sandy, acidic, low fertility — eastern Kenya, marginal lands; Cambisols — moderately developed, brown — central highlands, good for coffee/tea; Vertisols — black cotton soils, cracking clays, high fertility when wet but hard when dry — eastern Kenya (Machakos, Kitui); Fluvisols — young alluvial soils along rivers — very fertile (Tana, Athi valleys); Arenosols — sandy soils, low fertility — coastal areas; Andosols — volcanic ash soils, very fertile — Mount Kenya/Aberdares slopes.",
      "Agricultural suitability: fertile soils (luvisols, fluvisols, andosols, vertisols when managed) support intensive cultivation — maize, tea, coffee, vegetables. Acidic soils (ferralsols, acrisols) need lime and fertiliser — tea/coffee tolerate acidity, maize needs correction. Sandy soils (arenosols) suit drought-resistant crops (sorghum, millet, cassava) or irrigation. Management: soil testing (pH, nutrients), lime application for acidity, fertiliser for fertility, organic matter (manure, compost) for structure, terracing/contour farming for erosion control, crop rotation, cover crops, conservation agriculture (minimum tillage). Soil is non-renewable on human timescale — erosion loses ~30 tonnes/ha/year in some areas — sustainable management critical.",
    ],
    keyFacts: [
      {
        title: "Soil factors",
        statement: "Parent material, climate, organisms, topography, time.",
      },
      {
        title: "Ferralsols",
        statement: "Red acidic soils — western/central highlands.",
      },
      { title: "Vertisols", statement: "Black cotton soils — eastern Kenya." },
    ],
    workedExample: {
      problem: "Why are ferralsols acidic despite lush vegetation?",
      steps: [
        "Heavy rainfall leaches bases (calcium, magnesium).",
        "Iron oxides remain — red colour, low fertility.",
      ],
      answer:
        "Intense tropical weathering leaches nutrients leaving acidic iron-rich soils — need lime/fertiliser.",
    },
    commonMistakes: [
      "Thinking green = fertile — tropical soils often poor",
      "Ignoring soil management — fertility declines without care",
    ],
    realLifeLink:
      "Kenyan farmers apply lime on acidic western soils — soil testing guides input use.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pedogenesis",
      statement: "Soil formation from parent material over time.",
    },
    {
      kind: "principle",
      title: "Leaching",
      statement: "Rainfall removes soluble nutrients — causes acidity.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f3-x1-06",
      "foundation",
      "Which is NOT a soil formation factor?",
      mcq(["Parent material", "Climate", "Time", "Government policy"], 3),
      "Government policy",
      [
        "Soil forms from rock, climate, organisms, topography, time.",
        "Match factor.",
      ],
    ),
    q1(
      "kcg-eo-f3-x1-07",
      "foundation",
      "Black cotton soils are:",
      mcq(["Ferralsols", "Vertisols", "Acrisols", "Fluvisols"], 1),
      "Vertisols",
      ["Vertisols = cracking clays, eastern Kenya.", "Match soil."],
    ),
    q1(
      "kcg-eo-f3-x1-08",
      "standard",
      "State two management practices for acidic soils.",
      text([
        "Apply lime",
        "Add fertiliser",
        "Add organic matter",
        "Plant acid-tolerant crops",
        "Test soil pH first",
        "Crop rotation",
      ]),
      "Any two.",
      ["Lime and fertiliser correct acidity.", "List practices."],
    ),
    q1(
      "kcg-eo-f3-x1-09",
      "standard",
      "Andosols are formed from:",
      mcq(
        [
          "River deposits",
          "Volcanic ash",
          "Glacial deposits",
          "Marine sediments",
        ],
        1,
      ),
      "Volcanic ash",
      ["Volcanic soils — very fertile.", "Match parent material."],
    ),
    q1(
      "kcg-eo-f3-x1-10",
      "standard",
      "Kenya loses soil mainly through:",
      mcq(
        [
          "Too much fertiliser",
          "Erosion — water and wind",
          "Too much rain",
          "Flooding only",
        ],
        1,
      ),
      "Erosion — water and wind",
      ["Water and wind erosion remove topsoil.", "Match process."],
    ),
  ],
});

const hydrology = makeConcept({
  slug: "hydrology-water-resources",
  title: "Hydrology and water resources",
  summary:
    "Describe Kenya's drainage systems, lakes, water resources and water management issues.",
  lesson: {
    objectives: [
      "Describe Kenya's drainage patterns",
      "Explain major lakes and their characteristics",
      "Describe water resources and management challenges",
    ],
    explanation: [
      "Kenya's drainage: two main systems — Indian Ocean drainage (east — Tana, Athi/Galana rivers, Ewaso Ng'iro) and endorheic/closed drainage (west — rivers flow to Lake Victoria, e.g. Sondu, Nyando; Rift Valley lakes — Nakuru, Naivasha, Bogoria, Baringo, Magadi — no outlet). Tana River — Kenya's longest (~800km), flows from Aberdares through Rift Valley to Indian Ocean at Kipini — provides most hydroelectric power (Seven Forks dams). Athi/Galana — second major, flows through Nairobi to coast.",
      "Major lakes: Lake Victoria (shared with Uganda/Tanzania — Kenya's portion ~3,500km² — source of White Nile via Ripon Falls); Lake Turkana (world's largest desert lake — endorheic, alkaline, fish — Nile perch introduced); Lake Naivasha (freshwater — flower farms, tourism); Lake Nakuru (alkaline — flamingos, rhino sanctuary); Lake Baringo (freshwater — fishing); Lake Magadi (soda lake — trona mining); Lake Naivasha's Crescent Island. Rift Valley lakes are mostly alkaline (soda) — high evaporation concentrates salts; freshwater lakes receive inflow balancing evaporation.",
      "Water resources: rainfall is main source — uneven (coast/west wet, north/east dry). Surface water: rivers, lakes, dams (Masinga — largest, Turkwel, Sondu Miriu). Groundwater: aquifers (Mombasa limestone, Nairobi groundwater — over-exploited), boreholes, wells — critical in arid north. Challenges: scarcity (~65% population water-stressed), pollution (industrial, agricultural runoff, Nairobi River — one of world's most polluted urban rivers), over-exploitation (Nairobi aquifer declining), climate change (erratic rainfall), conflicts (upstream-downstream disputes — Tana). Management: Water Act 2016, Water Resources Authority (WRMA), Water Services Regulatory Board, county water services post-devolution, dams and reservoirs, rainwater harvesting, water conservation, irrigation schemes.",
    ],
    keyFacts: [
      {
        title: "Tana River",
        statement: "Longest river — source of most hydroelectric power.",
      },
      {
        title: "Lake Turkana",
        statement: "World's largest desert lake — endorheic.",
      },
      {
        title: "Water stress",
        statement: "~65% of Kenyans face water scarcity.",
      },
    ],
    workedExample: {
      problem: "Why is Lake Turkana alkaline?",
      steps: ["Endorheic — no outlet.", "Evaporation concentrates salts."],
      answer:
        "No outlet + high evaporation = dissolved salts accumulate — alkaline lake.",
    },
    commonMistakes: [
      "Confusing drainage systems — Indian Ocean vs Lake Victoria vs Rift",
      "Thinking all lakes have outlets — Rift lakes are closed",
    ],
    realLifeLink:
      "Nairobi's water comes partly from Tana and Northern Water Works — distant sources.",
  },
  principles: [
    {
      kind: "definition",
      title: "Endorheic basin",
      statement: "Closed drainage — no outlet to sea.",
    },
    {
      kind: "principle",
      title: "Water stress",
      statement: "Demand exceeds sustainable supply.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f3-x1-11",
      "foundation",
      "Kenya's longest river is:",
      mcq(["Athi", "Tana", "Ewaso Ng'iro", "Nzoia"], 1),
      "Tana",
      ["Tana ~800km — most hydropower.", "Match river."],
    ),
    q1(
      "kcg-eo-f3-x1-12",
      "foundation",
      "Lake Turkana is:",
      mcq(
        [
          "Freshwater",
          "Alkaline desert lake — endorheic",
          "Connected to sea",
          "Smallest lake",
        ],
        1,
      ),
      "Alkaline desert lake — endorheic",
      ["Closed basin, high evaporation.", "Match lake."],
    ),
    q1(
      "kcg-eo-f3-x1-13",
      "standard",
      "State two water resource challenges in Kenya.",
      text([
        "Scarcity — ~65% water-stressed",
        "Pollution — Nairobi River",
        "Over-exploitation of groundwater",
        "Climate change",
        "Upstream-downstream conflicts",
        "Uneven distribution",
      ]),
      "Any two.",
      ["Scarcity, pollution, overuse are key issues.", "List challenges."],
    ),
    q1(
      "kcg-eo-f3-x1-14",
      "standard",
      "Endorheic drainage means:",
      mcq(
        [
          "Flows to sea",
          "Closed basin — no outlet",
          "Underground only",
          "Glacial melt",
        ],
        1,
      ),
      "Closed basin — no outlet",
      ["Endorheic = internal drainage.", "Match term."],
    ),
    q1(
      "kcg-eo-f3-x1-15",
      "standard",
      "Masinga Dam is important because it:",
      mcq(
        [
          "Irrigates only",
          "Generates most of Kenya's hydroelectric power",
          "Is largest lake",
          "Controls flooding only",
        ],
        1,
      ),
      "Generates most of Kenya's hydroelectric power",
      ["Seven Forks dams on Tana — key power source.", "Match function."],
    ),
  ],
});

const regionalDevelopment = makeConcept({
  slug: "regional-development-issues",
  title: "Regional development issues",
  summary:
    "Describe regional development disparities in Kenya — causes, consequences and development strategies.",
  lesson: {
    objectives: [
      "Describe regional development disparities",
      "Explain causes of disparities",
      "Describe development strategies",
    ],
    explanation: [
      "Kenya has significant regional disparities — Nairobi and central highlands developed; northern Kenya (Turkana, Marsabit, Mandera, Wajir) lagging. Development indicators vary: poverty rates (north ~60%+ vs central ~20%), literacy, access to services (health, electricity, water), infrastructure (roads, schools, hospitals), and economic activity (formal employment concentrated in urban centres). Coastal and western regions intermediate.",
      "Causes of disparities: historical — colonial development focused on settler areas (highlands) and export routes (coast-Mombasa, Nairobi); physical geography — north arid, low rainfall, poor soils limits agriculture; distance from markets — transport costs high; education gaps — fewer schools, lower quality; infrastructure deficits — roads, electricity, water lacking; governance — marginalisation, corruption, weak county capacity; climate — recurrent droughts/floods in ASAL (Arid and Semi-Arid Lands) regions.",
      "Development strategies: devolution (2010 constitution — 47 counties get budgets — aims to reduce disparities through local prioritisation); Vision 2030 (infrastructure — roads, energy, ICT; manufacturing; tourism; agriculture); ASAL programmes (Northern Kenya Development Authority — NKDA, drought resilience); special initiatives (Lamu Port-South Sudan-Ethiopia Transport Corridor — LAPSSET; Konza Technopolis — 'Silicon Savannah'); social services (free primary education, subsidised healthcare — SHA); county governments (health, agriculture, water, trade functions devolved). Challenges: capacity (weak county governments), corruption, debt (infrastructure loans), sustainability (projects need maintenance), and measuring impact.",
    ],
    keyFacts: [
      {
        title: "Disparities",
        statement: "North lags; central/urban developed.",
      },
      { title: "ASAL", statement: "Arid and Semi-Arid Lands — ~80% of land." },
      { title: "Devolution", statement: "2010 — 47 counties receive budgets." },
    ],
    workedExample: {
      problem: "Why is northern Kenya less developed?",
      steps: [
        "Arid climate — low rainfall.",
        "Distance from markets, infrastructure deficits.",
      ],
      answer:
        "North is ASAL — arid, remote, infrastructure-poor — development lagging.",
    },
    commonMistakes: [
      "Thinking all Kenya develops equally — huge disparities",
      "Confusing devolution with instant results — takes time",
    ],
    realLifeLink:
      "County budgets post-2010 aim to reduce disparities — northern counties getting more resources.",
  },
  principles: [
    {
      kind: "definition",
      title: "ASAL",
      statement: "Arid and Semi-Arid Lands — ~80% of Kenya.",
    },
    {
      kind: "principle",
      title: "Devolution",
      statement: "Power and resources to counties for local development.",
    },
  ],
  questions: [
    q1(
      "kcg-eo-f3-x1-16",
      "foundation",
      "ASAL stands for:",
      mcq(
        [
          "African Semi-Arid Lands",
          "Arid and Semi-Arid Lands",
          "Agricultural Semi-Arid Lands",
          "Arid Soil Areas Lands",
        ],
        1,
      ),
      "Arid and Semi-Arid Lands",
      ["ASAL = dry regions — ~80% of Kenya.", "Match acronym."],
    ),
    q1(
      "kcg-eo-f3-x1-17",
      "foundation",
      "Devolution in Kenya means:",
      mcq(
        [
          "Central control",
          "Power and resources to 47 counties",
          "No government",
          "Only Nairobi rules",
        ],
        1,
      ),
      "Power and resources to 47 counties",
      ["2010 constitution devolved power.", "Match term."],
    ),
    q1(
      "kcg-eo-f3-x1-18",
      "standard",
      "State two causes of regional disparities.",
      text([
        "Historical colonial focus on highlands",
        "Physical geography — arid north",
        "Distance from markets",
        "Infrastructure deficits",
        "Education gaps",
        "Climate — droughts",
      ]),
      "Any two.",
      ["History and geography created disparities.", "List causes."],
    ),
    q1(
      "kcg-eo-f3-x1-19",
      "standard",
      "LAPSSET is:",
      mcq(
        [
          "A dam project",
          "Lamu Port-South Sudan-Ethiopia Transport Corridor",
          "A school programme",
          "A health initiative",
        ],
        1,
      ),
      "Lamu Port-South Sudan-Ethiopia Transport Corridor",
      ["Major infrastructure corridor project.", "Match project."],
    ),
    q1(
      "kcg-eo-f3-x1-20",
      "standard",
      "Konza Technopolis is known as:",
      mcq(
        [
          "A port",
          "'Silicon Savannah' — technology hub",
          "A university",
          "A dam",
        ],
        1,
      ),
      "'Silicon Savannah' — technology hub",
      ["Konza aims to be Africa's tech city.", "Match project."],
    ),
  ],
});

export const kcseGeoF3Extra: StrandSeed[] = [
  {
    slug: "extra-geography-f3",
    title: "Extra Geography F3",
    subStrands: [
      {
        slug: "landforms",
        title: "Landforms",
        description:
          "Rift Valley, volcanic mountains, erosional/depositional features.",
        concepts: [geomorphology],
      },
      {
        slug: "soils",
        title: "Soils",
        description: "Formation, types, distribution, management.",
        concepts: [soilsDetail],
      },
      {
        slug: "hydrology",
        title: "Hydrology",
        description: "Drainage, lakes, water resources, management.",
        concepts: [hydrology],
      },
      {
        slug: "regional-development",
        title: "Regional development",
        description: "Disparities, causes, strategies, devolution.",
        concepts: [regionalDevelopment],
      },
    ],
  },
];
