import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseGeoF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Geography — old 8-4-4 syllabus.
 * Covers: geomorphology (weathering, erosion, landforms),
 * natural hazards, population dynamics and migration,
 * and urbanisation. */

/* ------------------------------------------------------------------ */
/* Weathering and erosion                                              */
/* ------------------------------------------------------------------ */

const weatheringErosion = makeConcept({
  slug: "weathering-and-erosion",
  title: "Weathering and erosion",
  summary:
    "Describe physical and chemical weathering, the agents of erosion and the landforms they produce.",
  lesson: {
    objectives: [
      "Distinguish physical and chemical weathering",
      "Identify the agents of erosion and their landforms",
      "Explain how weathering and erosion shape the landscape",
    ],
    explanation: [
      "Weathering is the breakdown of rock in situ. Physical weathering breaks rock without changing its chemical composition — freeze-thaw (water expands in cracks), exfoliation (temperature changes), and biological action (roots, burrowing animals). Chemical weathering changes rock composition — dissolution (carbonic acid in rainwater dissolves limestone), oxidation (rusting of iron minerals), and hydrolysis (reaction with water).",
      "Erosion is the removal and transport of weathered material by agents: water (rivers, rain splash, waves), wind (deflation and abrasion), glaciers (plucking and abrasion) and gravity (mass movement — landslides, soil creep). Deposition occurs when the agent loses energy — forming deltas, floodplains, dunes and moraines.",
      "Landforms result from these processes. Fluvial erosion carves valleys, gorges and waterfalls; deposition builds floodplains and deltas. Wind erosion creates deflation hollows and yardangs; deposition creates dunes. Glacial erosion carves cirques, arêtes and U-shaped valleys; deposition forms moraines and drumlins. Weathering prepares material that erosion then transports.",
    ],
    keyFacts: [
      {
        title: "Physical weathering",
        statement:
          "Rock breaks apart without chemical change — freeze-thaw, exfoliation.",
      },
      {
        title: "Chemical weathering",
        statement:
          "Rock decomposes chemically — dissolution, oxidation, hydrolysis.",
      },
      {
        title: "Agents of erosion",
        statement:
          "Water, wind, glaciers and gravity wear down and transport material.",
      },
    ],
    workedExample: {
      problem: "Why do limestone areas develop caves and underground drainage?",
      steps: [
        "Rainwater absorbs carbon dioxide forming weak carbonic acid.",
        "The acid dissolves limestone along joints and bedding planes.",
        "Over time, dissolution enlarges cracks into caves and swallow holes.",
      ],
      answer:
        "Chemical weathering — dissolution of limestone by carbonic acid — creates caves and underground drainage.",
    },
    commonMistakes: [
      "Confusing weathering with erosion — weathering breaks down, erosion removes",
      "Thinking all erosion is by water — wind and glaciers also erode",
      "Believing landforms are permanent — they change continuously",
    ],
    realLifeLink:
      "Kenya's Great Rift Valley escarpments are evidence of faulting and erosion working together over millions of years.",
  },
  principles: [
    {
      kind: "definition",
      title: "Weathering",
      statement:
        "The breakdown of rock in situ by physical and chemical agents.",
    },
    {
      kind: "definition",
      title: "Erosion",
      statement:
        "The removal and transport of weathered material by water, wind, ice or gravity.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-geo-weather-1",
      difficulty: "foundation",
      prompt: "Freeze-thaw weathering is an example of:",
      answer: {
        type: "mcq",
        options: [
          "Chemical weathering",
          "Physical weathering",
          "Erosion",
          "Deposition",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Physical weathering",
      steps: [
        s(
          "Freeze-thaw breaks rock mechanically when water expands on freezing — no chemical change.",
          "Distinguish physical from chemical weathering.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-weather-2",
      difficulty: "foundation",
      prompt: "Dissolution of limestone by rainwater is:",
      answer: {
        type: "mcq",
        options: [
          "Physical weathering",
          "Chemical weathering",
          "Wind erosion",
          "Glacial erosion",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Chemical weathering",
      steps: [
        s(
          "Carbonic acid in rainwater dissolves limestone — a chemical change in the rock.",
          "Match process to weathering type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-weather-3",
      difficulty: "standard",
      prompt: "State two landforms created by river deposition.",
      answer: {
        type: "text",
        accepted: ["Floodplain", "Delta", "Meander deposits", "Levees"],
      },
      finalAnswer: "Any two: floodplain, delta, meander deposits, levees.",
      steps: [
        s(
          "Rivers deposit sediment where they slow — building floodplains and deltas.",
          "Deposition creates these landforms.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-weather-4",
      difficulty: "standard",
      prompt: "Explain how glaciers shape the landscape.",
      answer: {
        type: "text",
        accepted: [
          "Glacial erosion carves U-shaped valleys, cirques and arêtes",
          "Glacial deposition forms moraines and drumlins",
          "Ice plucks and abrades rock as it moves",
        ],
      },
      finalAnswer:
        "Glaciers erode by plucking and abrasion (U-valleys, cirques) and deposit moraines and drumlins.",
      steps: [
        s(
          "Moving ice plucks rock from the bed and abrades surfaces — carving U-shaped valleys and cirques.",
          "Erosional landforms.",
          "A1",
        ),
        s(
          "When ice melts it drops debris — forming moraines and drumlins.",
          "Depositional landforms.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Natural hazards                                                     */
/* ------------------------------------------------------------------ */

const naturalHazards = makeConcept({
  slug: "natural-hazards",
  title: "Natural hazards",
  summary:
    "Describe floods, drought, earthquakes and volcanic activity as natural hazards and their management.",
  lesson: {
    objectives: [
      "Identify major natural hazards affecting Kenya",
      "Explain the causes and effects of each hazard",
      "Describe strategies for hazard management",
    ],
    explanation: [
      "Floods result from heavy rainfall overwhelming drainage — common in western Kenya and coastal areas. They cause loss of life, destruction of property, waterborne diseases and crop damage. Drought — prolonged rainfall failure — affects arid and semi-arid lands, causing famine, livestock losses and migration.",
      "Earthquakes result from sudden movement along fault lines — Kenya lies on the East African Rift System, so seismic activity occurs (e.g., the 2019 Mw 5.1 tremor in Narok). Volcanic activity occurs at Mount Kenya (extinct), Mount Suswa and other rift volcanoes — eruptions and lava flows pose local hazards.",
      "Hazard management includes early warning systems, land-use planning (avoiding floodplains and fault zones), construction standards (earthquake-resistant buildings), drought-resistant crops and livestock, emergency preparedness, and community education. Kenya's National Disaster Operation Centre coordinates responses.",
    ],
    keyFacts: [
      {
        title: "Floods",
        statement:
          "Excess rainfall overwhelming drainage — major hazard in western Kenya.",
      },
      {
        title: "Drought",
        statement:
          "Prolonged rainfall failure — the most widespread hazard in ASAL areas.",
      },
      {
        title: "EAR",
        statement:
          "East African Rift System — Kenya's seismic and volcanic hazard zone.",
      },
    ],
    workedExample: {
      problem:
        "Why is western Kenya prone to floods while the north suffers drought?",
      steps: [
        "Western Kenya is highland with heavy rainfall and river valleys.",
        "The north is arid with unreliable rainfall.",
        "Same country, opposite hazards — climate and relief determine risk.",
      ],
      answer:
        "High rainfall and drainage in the west cause floods; aridity in the north causes drought.",
    },
    commonMistakes: [
      "Thinking hazards are random — they follow climate, relief and geology",
      "Confusing drought with famine — drought causes food shortage, famine is extreme",
      "Believing earthquakes only happen in Japan — Kenya sits on a rift system",
    ],
    realLifeLink:
      "Kenya's 2019 Narok earthquake damaged buildings — a reminder that seismic hazard is real along the rift.",
  },
  principles: [
    {
      kind: "definition",
      title: "Natural hazard",
      statement:
        "A natural event that threatens life, property or environment.",
    },
    {
      kind: "principle",
      title: "Hazard management",
      statement:
        "Early warning, land-use planning and preparedness reduce hazard impacts.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-geo-hazard-1",
      difficulty: "foundation",
      prompt: "The most widespread natural hazard in Kenya's ASAL areas is:",
      answer: {
        type: "mcq",
        options: ["Floods", "Drought", "Earthquakes", "Volcanoes"],
        correctIndex: 1,
      },
      finalAnswer: "Drought",
      steps: [
        s(
          "Arid and semi-arid lands suffer recurrent drought from rainfall failure.",
          "Match hazard to region.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-hazard-2",
      difficulty: "foundation",
      prompt: "Kenya's seismic activity is related to:",
      answer: {
        type: "mcq",
        options: [
          "Coastal erosion",
          "The East African Rift System",
          "Deforestation",
          "Overgrazing",
        ],
        correctIndex: 1,
      },
      finalAnswer: "The East African Rift System",
      steps: [
        s(
          "Kenya sits on the East African Rift System — faulting causes earthquakes and volcanoes.",
          "Geology controls seismic hazard.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-hazard-3",
      difficulty: "standard",
      prompt: "State two effects of drought on communities.",
      answer: {
        type: "text",
        accepted: [
          "Crop failure and famine",
          "Livestock deaths",
          "Water scarcity and conflict",
          "Migration to urban areas",
        ],
      },
      finalAnswer:
        "Any two: crop failure/famine; livestock deaths; water scarcity/conflict; migration.",
      steps: [
        s(
          "Drought kills crops and animals, causing food shortages.",
          "Direct impacts on food production.",
          "A1",
        ),
        s(
          "Water scarcity leads to conflict and migration.",
          "Social impacts of drought.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-hazard-4",
      difficulty: "standard",
      prompt: "Explain two strategies for managing natural hazards in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Early warning systems",
          "Land-use planning avoiding hazard zones",
          "Earthquake-resistant construction",
          "Drought-resistant crops and livestock",
        ],
      },
      finalAnswer:
        "Any two: early warning; land-use planning; resistant construction; drought-resistant varieties.",
      steps: [
        s(
          "Early warning gives communities time to prepare and evacuate.",
          "Preparedness reduces casualties.",
          "A1",
        ),
        s(
          "Avoiding floodplains and building earthquake-resistant structures reduces damage.",
          "Land-use and engineering reduce risk.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Population dynamics and migration                                   */
/* ------------------------------------------------------------------ */

const populationDynamics = makeConcept({
  slug: "population-dynamics-and-migration",
  title: "Population dynamics and migration",
  summary:
    "Describe population growth, structure, migration patterns and their effects on Kenya.",
  lesson: {
    objectives: [
      "Describe Kenya's population growth and structure",
      "Explain patterns and causes of migration",
      "Assess the effects of migration on areas of origin and destination",
    ],
    explanation: [
      "Kenya's population has grown rapidly — from about 8 million at independence to over 55 million today. The population pyramid shows a broad base (many young people) narrowing at the top — a youthful population with high birth rates and declining death rates. Life expectancy has risen to about 67 years.",
      "Migration takes several forms: rural-urban (people moving to cities for jobs — Nairobi, Mombasa, Kisumu), rural-rural (to agricultural areas), urban-rural (return migration), and international (Kenyans working abroad — especially in the Gulf states). Push factors drive people out — unemployment, poverty, land pressure, drought. Pull factors attract them — jobs, better services, education, relatives.",
      "Migration has mixed effects. In rural areas it causes labour shortages (especially of young men) but also brings remittances. In cities it strains housing, services and jobs but drives economic growth. Brain drain — skilled Kenyans leaving — is a concern. Circular migration — people moving seasonally — is common in agricultural work.",
    ],
    keyFacts: [
      {
        title: "Population growth",
        statement: "From ~8 million (1963) to over 55 million — rapid growth.",
      },
      {
        title: "Rural-urban migration",
        statement:
          "The dominant pattern — people moving to cities for jobs and services.",
      },
      {
        title: "Brain drain",
        statement: "Skilled Kenyans leaving for better opportunities abroad.",
      },
    ],
    workedExample: {
      problem: "Why do young Kenyans migrate from rural areas to cities?",
      steps: [
        "Push factors: unemployment, land pressure, poor services in rural areas.",
        "Pull factors: jobs, education, better healthcare in cities.",
        "Rural-urban migration is the dominant pattern.",
      ],
      answer:
        "Young Kenyans leave rural areas for urban jobs, education and services — pushed by rural hardship and pulled by city opportunities.",
    },
    commonMistakes: [
      "Thinking migration is only rural-urban — there are multiple patterns",
      "Believing cities only gain — they also lose people back to rural areas",
      "Confusing migration with population growth — migration redistributes, growth increases",
    ],
    realLifeLink:
      "Kenya's diaspora sends billions in remittances — over KSh 400 billion annually — supporting families back home.",
  },
  principles: [
    {
      kind: "definition",
      title: "Migration",
      statement:
        "The movement of people from one place to another — permanent, temporary or seasonal.",
    },
    {
      kind: "principle",
      title: "Push-pull factors",
      statement:
        "People migrate away from push factors and towards pull factors.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-geo-popdyn-1",
      difficulty: "foundation",
      prompt: "The dominant migration pattern in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Urban-rural", "Rural-rural", "Rural-urban", "International"],
        correctIndex: 2,
      },
      finalAnswer: "Rural-urban",
      steps: [
        s(
          "Most Kenyans migrate from rural areas to cities for jobs and services.",
          "Identify the dominant pattern.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-popdyn-2",
      difficulty: "foundation",
      prompt: "Push factors in migration are:",
      answer: {
        type: "mcq",
        options: [
          "Things that attract people",
          "Things that drive people away",
          "Jobs and services",
          "Family connections",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Things that drive people away",
      steps: [
        s(
          "Push factors (unemployment, poverty) drive people out; pull factors (jobs, services) attract them.",
          "Distinguish push from pull.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-popdyn-3",
      difficulty: "standard",
      prompt: "State two effects of rural-urban migration on rural areas.",
      answer: {
        type: "text",
        accepted: [
          "Labour shortage especially of young men",
          "Decline in agricultural production",
          "Remittances sent back",
          "Aging rural population",
        ],
      },
      finalAnswer:
        "Any two: labour shortage; declining agriculture; remittances; aging population.",
      steps: [
        s(
          "Young people leave — leaving an aging population and labour shortage.",
          "Demographic effect on origin.",
          "A1",
        ),
        s(
          "Less labour means declining farm output, though remittances help.",
          "Economic effects are mixed.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-popdyn-4",
      difficulty: "standard",
      prompt: "Explain what is meant by 'brain drain' and give an example.",
      answer: {
        type: "text",
        accepted: [
          "Skilled people leaving the country",
          "Loss of doctors, engineers, teachers",
          "Kenyans working abroad in Gulf states, UK, USA",
          "Weakens Kenya's skilled workforce",
        ],
      },
      finalAnswer:
        "Brain drain is the emigration of skilled professionals — doctors, engineers leaving for better opportunities abroad.",
      steps: [
        s(
          "Skilled Kenyans leave for better pay and conditions abroad.",
          "Define the phenomenon.",
          "A1",
        ),
        s(
          "The loss of doctors and engineers weakens Kenya's workforce.",
          "Impact on the country.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Urbanisation                                                        */
/* ------------------------------------------------------------------ */

const urbanisation = makeConcept({
  slug: "urbanisation",
  title: "Urbanisation",
  summary:
    "Describe the process and effects of urbanisation in Kenya — city growth, problems and management.",
  lesson: {
    objectives: [
      "Explain the causes of urbanisation",
      "Describe the problems of rapid urban growth",
      "Discuss strategies for managing urbanisation",
    ],
    explanation: [
      "Urbanisation is the increasing proportion of people living in towns and cities. Kenya's urban population has grown from about 8% at independence to over 27% today — Nairobi alone has over 4 million people. Causes include rural-urban migration, natural population increase, and reclassification of areas as urban.",
      "Rapid urban growth creates problems: housing shortages leading to informal settlements (slums), unemployment and underemployment, congestion, inadequate water and sanitation, traffic problems, crime and pollution. Nairobi's Kibera and Mathare are among Africa's largest informal settlements. Cities struggle to provide services fast enough.",
      "Managing urbanisation requires planning: affordable housing programmes, job creation, improved infrastructure (water, sanitation, roads), public transport, decongestion of city centres, and balanced regional development to reduce pressure on major cities. Devolution to counties has brought urban planning closer to communities.",
    ],
    keyFacts: [
      {
        title: "Urban growth",
        statement:
          "Urban population grew from ~8% to over 27% of Kenya's total.",
      },
      {
        title: "Informal settlements",
        statement:
          "Unplanned housing areas — Kibera and Mathare are Kenya's largest.",
      },
      {
        title: "Nairobi",
        statement: "Kenya's largest city — over 4 million people and growing.",
      },
    ],
    workedExample: {
      problem: "Why do informal settlements like Kibera develop in Nairobi?",
      steps: [
        "Rural-urban migration brings more people than jobs and housing.",
        "Formal housing is too expensive for low-income migrants.",
        "People build informal settlements on unused land.",
      ],
      answer:
        "Housing demand exceeds supply; low-income migrants occupy unused land creating informal settlements.",
    },
    commonMistakes: [
      "Thinking urbanisation is only about size — it is about the proportion living in cities",
      "Believing cities only have problems — they also drive economic growth",
      "Confusing informal settlements with rural areas — they are urban but unplanned",
    ],
    realLifeLink:
      "Nairobi's population is projected to reach 10 million by 2030 — urban planning is critical to managing growth.",
  },
  principles: [
    {
      kind: "definition",
      title: "Urbanisation",
      statement:
        "The increasing proportion of population living in urban areas.",
    },
    {
      kind: "principle",
      title: "Urban management",
      statement:
        "Planning, housing, infrastructure and jobs are needed to manage urban growth.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-geo-urban-1",
      difficulty: "foundation",
      prompt: "Urbanisation refers to:",
      answer: {
        type: "mcq",
        options: [
          "Building bigger cities",
          "Increasing proportion of people living in urban areas",
          "Rural development",
          "Population decline",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Increasing proportion of people living in urban areas",
      steps: [
        s(
          "Urbanisation is the rising share of population in towns and cities — not just city size.",
          "Match the term to its definition.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-urban-2",
      difficulty: "foundation",
      prompt: "The largest informal settlement in Kenya is:",
      answer: {
        type: "mcq",
        options: ["Kibera", "Mathare", "Kawangware", "Kasarani"],
        correctIndex: 0,
      },
      finalAnswer: "Kibera",
      steps: [
        s(
          "Kibera in Nairobi is Kenya's largest informal settlement — home to hundreds of thousands.",
          "Identify the largest settlement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-urban-3",
      difficulty: "standard",
      prompt: "State two problems caused by rapid urban growth in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Housing shortages and informal settlements",
          "Unemployment and underemployment",
          "Inadequate water, sanitation and services",
          "Traffic congestion and pollution",
        ],
      },
      finalAnswer:
        "Any two: housing shortage; unemployment; inadequate services; congestion/pollution.",
      steps: [
        s(
          "Housing demand exceeds supply — informal settlements grow.",
          "Shelter problem.",
          "A1",
        ),
        s(
          "Jobs lag behind population growth; services strain under demand.",
          "Employment and services problems.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-geo-urban-4",
      difficulty: "standard",
      prompt: "Explain two strategies for managing urbanisation in Kenya.",
      answer: {
        type: "text",
        accepted: [
          "Affordable housing programmes",
          "Job creation and skills training",
          "Improved infrastructure (water, sanitation, roads)",
          "Balanced regional development",
        ],
      },
      finalAnswer:
        "Any two: affordable housing; job creation; infrastructure improvement; balanced regional development.",
      steps: [
        s(
          "Housing programmes and infrastructure investment reduce overcrowding.",
          "Address shelter and services.",
          "A1",
        ),
        s(
          "Job creation and regional development reduce migration pressure on cities.",
          "Economic and spatial strategies.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseGeoF3: GradeSeed = {
  subject: "kcse-geography",
  grade: 3,
  strands: [
    {
      slug: "geomorphology",
      title: "Geomorphology",
      subStrands: [
        {
          slug: "weathering-and-erosion",
          title: "Weathering and erosion",
          description:
            "Physical and chemical weathering, erosion agents and landforms.",
          concepts: [weatheringErosion],
        },
      ],
    },
    {
      slug: "natural-hazards",
      title: "Natural Hazards",
      subStrands: [
        {
          slug: "natural-hazards",
          title: "Natural hazards",
          description:
            "Floods, drought, earthquakes and volcanic hazards in Kenya.",
          concepts: [naturalHazards],
        },
      ],
    },
    {
      slug: "population-studies",
      title: "Population Studies",
      subStrands: [
        {
          slug: "population-dynamics-and-migration",
          title: "Population dynamics and migration",
          description:
            "Population growth, migration patterns and their effects.",
          concepts: [populationDynamics],
        },
      ],
    },
    {
      slug: "settlement-studies",
      title: "Settlement Studies",
      subStrands: [
        {
          slug: "urbanisation",
          title: "Urbanisation",
          description:
            "Causes, problems and management of urban growth in Kenya.",
          concepts: [urbanisation],
        },
      ],
    },
    ...kcseGeoF3Extra,
  ],
};
