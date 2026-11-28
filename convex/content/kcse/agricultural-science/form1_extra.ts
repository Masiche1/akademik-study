import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* ------------------------------------------------------------------ */
/* KCSE Form 1 Agricultural Science — expansion                       */
/* Covers: irrigation, agricultural extension, pests/weeds/diseases,   */
/* farm records and land tenure.                                       */
/* ------------------------------------------------------------------ */

const irrigation = makeConcept({
  slug: "irrigation-and-water-management",
  title: "Irrigation and water management",
  summary:
    "Describe the types of irrigation, their advantages and problems, and water conservation on the farm.",
  lesson: {
    objectives: [
      "Define irrigation and state its importance",
      "Describe surface, sprinkler and drip irrigation",
      "State advantages and problems of irrigation",
    ],
    explanation: [
      "Irrigation is the artificial application of water to crops — supplementing rainfall where it is inadequate or unreliable. It allows year-round cropping, higher yields and growth of water-loving crops. Kenya relies heavily on rain-fed agriculture, so irrigation schemes (e.g. Mwea, Ahero, Perkerra) are important for food security.",
      "Surface irrigation floods or channels water over the field — furrow, basin and border methods; cheap but wastes water. Sprinkler irrigation sprays water through sprinklers or sprinkling cans — efficient for large fields but costly and wind-sensitive. Drip (trickle) irrigation delivers water drop by drop at the root zone through pipes — most efficient, saves water and fertiliser, ideal for high-value crops like horticulture.",
      "Problems of irrigation include waterlogging and salinisation (salt build-up in soil), cost of installation and maintenance, and disease spread through shared water. Water conservation practices include mulching, crop rotation, terracing, drought-resistant varieties and rainwater harvesting.",
    ],
    keyFacts: [
      {
        title: "Irrigation",
        statement: "Artificial application of water to crops.",
      },
      {
        title: "Drip irrigation",
        statement: "Most efficient — water at root zone.",
      },
      {
        title: "Salinisation",
        statement: "Salt build-up from poor irrigation.",
      },
    ],
    workedExample: {
      problem: "Compare surface and drip irrigation.",
      steps: [
        "Surface irrigation floods fields — cheap, wastes water.",
        "Drip delivers water at roots — efficient, costly.",
      ],
      answer:
        "Surface irrigation is cheap but wasteful; drip is efficient but costly — suited to high-value crops.",
    },
    commonMistakes: [
      "Thinking irrigation is only for dry areas — used to supplement rainfall",
      "Confusing sprinkler and drip — sprinkler sprays, drip trickles at roots",
    ],
    realLifeLink:
      "Mwea and Ahero irrigation schemes produce much of Kenya's rice and support thousands of farmers.",
  },
  principles: [
    {
      kind: "definition",
      title: "Irrigation",
      statement: "Artificial application of water to supplement rainfall.",
    },
    {
      kind: "principle",
      title: "Efficiency",
      statement: "Drip irrigation is the most water-efficient method.",
    },
  ],
  questions: [
    q1(
      "kckags-f1-x1-01",
      "foundation",
      "Irrigation means:",
      mcq(
        [
          "Applying fertiliser",
          "Artificial application of water to crops",
          "Ploughing the soil",
          "Planting seeds",
        ],
        1,
      ),
      "Artificial application of water to crops",
      ["Irrigation = adding water artificially to crops.", "Match definition."],
    ),
    q1(
      "kckags-f1-x1-02",
      "foundation",
      "The most water-efficient irrigation method is:",
      mcq(
        [
          "Surface irrigation",
          "Drip irrigation",
          "Flood irrigation",
          "Basin irrigation",
        ],
        1,
      ),
      "Drip irrigation",
      ["Drip delivers water drop by drop at the root zone.", "Match method."],
    ),
    q1(
      "kckags-f1-x1-03",
      "standard",
      "State two problems caused by irrigation.",
      text([
        "Waterlogging",
        "Salinisation (salt build-up)",
        "Soil erosion",
        "Weed growth",
      ]),
      "Any two: waterlogging; salinisation; cost; disease spread.",
      [
        "Poor drainage causes waterlogging.",
        "Salts accumulate in soil from irrigation water.",
      ],
    ),
    bq({
      key: "kckags-f1-x1-04",
      difficulty: "standard",
      prompt: "Compare surface and drip irrigation.",
      answer: text([
        "Surface is cheap but wastes water; drip is efficient but costly",
        "Surface floods fields; drip trickles at roots",
      ]),
      finalAnswer:
        "Surface irrigation is cheap but wasteful; drip irrigation is efficient but expensive.",
      steps: [
        [
          "Surface irrigation floods or channels water — cheap, wasteful.",
          "Surface method.",
          "B1",
        ],
        [
          "Drip irrigation delivers water at root zone — efficient, costly.",
          "Drip method.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckags-f1-x1-05",
      "standard",
      "Salinisation is:",
      mcq(
        [
          "Soil becoming salty from irrigation",
          "Soil erosion",
          "Pest attack",
          "Flooding of fields",
        ],
        0,
      ),
      "Soil becoming salty from irrigation",
      [
        "Salts accumulate in soil when water evaporates — reduces fertility.",
        "Match problem.",
      ],
    ),
  ],
});

const extension = makeConcept({
  slug: "agricultural-extension",
  title: "Agricultural extension",
  summary:
    "Explain the role of agricultural extension services in transferring knowledge to farmers.",
  lesson: {
    objectives: [
      "Define agricultural extension",
      "State the roles of extension officers",
      "Describe extension methods",
    ],
    explanation: [
      "Agricultural extension is the process of transferring agricultural knowledge, skills and technologies from researchers to farmers. Extension workers (government officers, NGO staff, lead farmers) bridge the gap between research stations and the field — helping farmers adopt improved practices.",
      "Roles include: disseminating research findings (new varieties, pest control), training farmers through demonstrations and field days, helping farmers access inputs (seeds, fertiliser, credit), collecting feedback from farmers to researchers, and promoting sustainable practices. In Kenya, extension services are provided by the Ministry of Agriculture through sub-county agricultural officers.",
      "Extension methods include: individual farm visits, group meetings and barazas, demonstration plots and field days, farmer field schools, radio and TV programmes, printed materials (leaflets, bulletins) and mobile phone messaging (SMS, WhatsApp groups).",
    ],
    keyFacts: [
      {
        title: "Extension",
        statement:
          "Transfer of agricultural knowledge from research to farmers.",
      },
      {
        title: "Methods",
        statement:
          "Farm visits, demonstrations, field days, farmer field schools.",
      },
      { title: "Purpose", statement: "Help farmers adopt improved practices." },
    ],
    workedExample: {
      problem: "How do extension officers help farmers?",
      steps: [
        "They demonstrate new techniques on farms.",
        "They train farmers in groups and through visits.",
      ],
      answer:
        "Extension officers transfer knowledge — demonstrating techniques, training farmers, linking them to inputs and markets.",
    },
    commonMistakes: [
      "Thinking extension is only about advice — includes training, inputs and feedback",
      "Confusing extension with research — extension delivers research to farmers",
    ],
    realLifeLink:
      "Kenyan sub-county agricultural officers run barazas and demonstration plots to teach farmers new methods.",
  },
  principles: [
    {
      kind: "definition",
      title: "Agricultural extension",
      statement:
        "Transfer of agricultural knowledge, skills and technology to farmers.",
    },
    {
      kind: "principle",
      title: "Farmer field schools",
      statement:
        "Hands-on learning where farmers experiment on their own fields.",
    },
  ],
  questions: [
    q1(
      "kckags-f1-x1-06",
      "foundation",
      "Agricultural extension is:",
      mcq(
        [
          "Growing crops",
          "Transferring agricultural knowledge to farmers",
          "Selling farm produce",
          "Soil testing",
        ],
        1,
      ),
      "Transferring agricultural knowledge to farmers",
      ["Extension bridges research and farming practice.", "Match definition."],
    ),
    q1(
      "kckags-f1-x1-07",
      "foundation",
      "An extension officer's main role is to:",
      mcq(
        [
          "Collect taxes",
          "Transfer knowledge and train farmers",
          "Build roads",
          "Sell fertiliser",
        ],
        1,
      ),
      "Transfer knowledge and train farmers",
      ["Extension officers teach farmers improved practices.", "Match role."],
    ),
    q1(
      "kckags-f1-x1-08",
      "standard",
      "State two extension methods.",
      text([
        "Farm visits",
        "Group meetings/barazas",
        "Demonstration plots",
        "Farmer field schools",
        "Radio programmes",
        "SMS messaging",
      ]),
      "Any two: farm visits; barazas; demonstration plots; farmer field schools; media.",
      [
        "Methods include individual visits and group meetings.",
        "Practical methods.",
      ],
    ),
    bq({
      key: "kckags-f1-x1-09",
      difficulty: "standard",
      prompt: "Explain the importance of agricultural extension.",
      answer: text([
        "Transfers research findings to farmers",
        "Helps farmers adopt improved practices",
        "Links farmers to inputs and markets",
        "Collects feedback for researchers",
      ]),
      finalAnswer:
        "Extension transfers research to farmers, helps adoption of improved practices and links farmers to inputs and markets.",
      steps: [
        [
          "Extension delivers research findings — new varieties, pest control.",
          "Knowledge transfer.",
          "B1",
        ],
        [
          "It trains farmers and links them to inputs and markets.",
          "Adoption support.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckags-f1-x1-10",
      "standard",
      "Farmer field schools involve:",
      mcq(
        [
          "Examining students",
          "Farmers learning by experimenting on their own fields",
          "Lecturing in classrooms only",
          "Selling seeds",
        ],
        1,
      ),
      "Farmers learning by experimenting on their own fields",
      ["Hands-on learning on farmers' own plots.", "Match method."],
    ),
  ],
});

const pests = makeConcept({
  slug: "pests-weeds-and-diseases",
  title: "Pests, weeds and diseases",
  summary:
    "Identify common pests, weeds and diseases and describe their control measures.",
  lesson: {
    objectives: [
      "Define pests, weeds and diseases",
      "Give examples of each",
      "Describe control measures",
    ],
    explanation: [
      "Pests are organisms that damage crops or stored produce — insects (aphids, stem borers, armyworms, locusts), rodents (rats, mice) and birds (quelea birds). They reduce yield by feeding on plants or stored grain. Weeds are unwanted plants competing with crops for water, nutrients, light and space — examples include black jack (bidii), witchweed (ashina) and couch grass (ng'ombe). Diseases are caused by pathogens — fungi (maize rust, coffee berry disease), bacteria (blight), viruses (cassava mosaic, maize streak) and nematodes.",
      "Control measures: cultural (crop rotation, clean cultivation, early planting, intercropping, resistant varieties); mechanical (hand weeding, slashing, trapping); chemical (pesticides, herbicides, fungicides — used carefully to avoid resistance and pollution); biological (natural enemies — ladybirds eat aphids, parasitic wasps, Bacillus thuringiensis); and integrated pest management (IPM) combining all methods sustainably.",
      "Prevention is better than cure — healthy plants resist pests. Quarantine of new planting material, field hygiene, balanced fertiliser and proper spacing reduce pest pressure. Always follow safe pesticide handling — wear protective clothing, observe pre-harvest intervals.",
    ],
    keyFacts: [
      {
        title: "Pests",
        statement: "Organisms damaging crops — insects, rodents, birds.",
      },
      { title: "Weeds", statement: "Unwanted plants competing with crops." },
      {
        title: "IPM",
        statement: "Integrated pest management — combining control methods.",
      },
    ],
    workedExample: {
      problem: "How can a farmer control weeds?",
      steps: [
        "Cultural — crop rotation, mulching, early planting.",
        "Mechanical — hand weeding, slashing.",
      ],
      answer:
        "Weeds are controlled culturally (rotation, mulching), mechanically (weeding) and chemically (herbicides) — IPM combines them.",
    },
    commonMistakes: [
      "Thinking all insects are pests — many are beneficial predators",
      "Overusing pesticides — causes resistance and pollution",
    ],
    realLifeLink:
      "Maize farmers in Kenya fight stem borers and striga weed — extension promotes IPM to reduce losses.",
  },
  principles: [
    {
      kind: "definition",
      title: "Pest",
      statement: "An organism that damages crops, animals or stored produce.",
    },
    {
      kind: "principle",
      title: "IPM",
      statement:
        "Integrated pest management combines cultural, mechanical, biological and chemical control.",
    },
  ],
  questions: [
    q1(
      "kckags-f1-x1-11",
      "foundation",
      "A pest is:",
      mcq(
        [
          "A useful insect",
          "An organism that damages crops or produce",
          "A type of fertiliser",
          "A farming tool",
        ],
        1,
      ),
      "An organism that damages crops or produce",
      ["Pests harm crops or stored produce.", "Match definition."],
    ),
    q1(
      "kckags-f1-x1-12",
      "foundation",
      "Black jack (bidii) is an example of a:",
      mcq(["Pest insect", "Weed", "Disease", "Beneficial organism"], 1),
      "Weed",
      ["Black jack is a common weed in Kenyan farms.", "Match example."],
    ),
    q1(
      "kckags-f1-x1-13",
      "standard",
      "State two cultural methods of pest control.",
      text([
        "Crop rotation",
        "Intercropping",
        "Early planting",
        "Clean cultivation",
        "Resistant varieties",
        "Field hygiene",
      ]),
      "Any two: crop rotation; intercropping; early planting; clean cultivation; resistant varieties.",
      [
        "Cultural methods change the farming system to reduce pests.",
        "List methods.",
      ],
    ),
    bq({
      key: "kckags-f1-x1-14",
      difficulty: "standard",
      prompt: "What is integrated pest management (IPM)?",
      answer: text([
        "Combining cultural, mechanical, biological and chemical control",
        "Using only pesticides",
        "A single pest control method",
      ]),
      finalAnswer:
        "IPM combines cultural, mechanical, biological and chemical methods for sustainable pest control.",
      steps: [
        [
          "IPM combines several control methods rather than relying on one.",
          "Definition.",
          "B1",
        ],
        [
          "It is sustainable — reduces pesticide dependence.",
          "Advantage.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckags-f1-x1-15",
      "standard",
      "Maize streak disease is caused by a:",
      mcq(["Fungus", "Virus", "Bacterium", "Nematode"], 1),
      "Virus",
      [
        "Maize streak is a viral disease spread by leafhoppers.",
        "Match pathogen.",
      ],
    ),
  ],
});

const records = makeConcept({
  slug: "farm-records-and-land-tenure",
  title: "Farm records and land tenure",
  summary: "Describe farm records and types of land tenure in Kenya.",
  lesson: {
    objectives: [
      "Explain the importance of farm records",
      "List types of farm records",
      "Describe types of land tenure in Kenya",
    ],
    explanation: [
      "Farm records are written accounts of all farm activities — inputs used, outputs produced, costs and income. They help the farmer plan, monitor performance, calculate profit/loss and make decisions. Records include: input records (seed, fertiliser, labour), production records (yield per crop/animal), financial records (sales, expenses) and inventory records (stock of feeds, chemicals).",
      "Importance: knowing which enterprises are profitable, planning next season's budget, securing loans (banks require records), comparing performance year to year, and improving efficiency. Simple records (exercise books, charts) suffice for small farms.",
      "Land tenure is the system of owning or holding land. Kenya's types: freehold (absolute ownership with title deed), leasehold (leased for fixed period), customary tenure (traditional community ownership — now rare after adjudication), and public/ trust land (government-owned). Land adjudication converted customary land into individual freehold titles (e.g. through Nyayo Estate programmes).",
    ],
    keyFacts: [
      {
        title: "Farm records",
        statement: "Written accounts of inputs, outputs, costs and income.",
      },
      {
        title: "Freehold",
        statement: "Absolute land ownership with title deed.",
      },
      {
        title: "Customary tenure",
        statement: "Traditional community land ownership.",
      },
    ],
    workedExample: {
      problem: "Why keep farm records?",
      steps: [
        "Records show profit/loss per enterprise.",
        "They help planning and securing loans.",
      ],
      answer:
        "Farm records track inputs, outputs and money — enabling planning, profit calculation and loan applications.",
    },
    commonMistakes: [
      "Thinking records are only for large farms — small farms benefit most",
      "Confusing leasehold and freehold — lease is temporary",
    ],
    realLifeLink:
      "SACCOs and banks require farm records before lending — good records unlock credit.",
  },
  principles: [
    {
      kind: "definition",
      title: "Land tenure",
      statement: "The system by which land is owned or held.",
    },
    {
      kind: "principle",
      title: "Record keeping",
      statement:
        "Records enable planning, profit calculation and access to credit.",
    },
  ],
  questions: [
    q1(
      "kckags-f1-x1-16",
      "foundation",
      "Farm records are:",
      mcq(
        [
          "Songs about farming",
          "Written accounts of farm activities, costs and income",
          "Fertiliser types",
          "Crop varieties",
        ],
        1,
      ),
      "Written accounts of farm activities, costs and income",
      ["Records track inputs, outputs and finances.", "Match definition."],
    ),
    q1(
      "kckags-f1-x1-17",
      "foundation",
      "Freehold tenure means:",
      mcq(
        [
          "Temporary land use",
          "Absolute ownership of land with title deed",
          "Community land",
          "Government land",
        ],
        1,
      ),
      "Absolute ownership of land with title deed",
      ["Freehold = full ownership.", "Match tenure."],
    ),
    q1(
      "kckags-f1-x1-18",
      "standard",
      "State two types of farm records.",
      text([
        "Input records",
        "Production records",
        "Financial records",
        "Inventory records",
        "Sales records",
      ]),
      "Any two: input; production; financial; inventory; sales records.",
      ["Records cover inputs, outputs and money.", "List types."],
    ),
    bq({
      key: "kckags-f1-x1-19",
      difficulty: "standard",
      prompt: "State two benefits of keeping farm records.",
      answer: text([
        "Calculate profit/loss",
        "Plan next season",
        "Secure bank loans",
        "Compare performance",
        "Improve efficiency",
      ]),
      finalAnswer:
        "Any two: calculating profit/loss; planning; securing loans; comparing performance.",
      steps: [
        [
          "Records show which enterprises are profitable.",
          "Profit tracking.",
          "B1",
        ],
        ["They help planning and loan applications.", "Planning/credit.", "A1"],
      ],
    }),
    q1(
      "kckags-f1-x1-20",
      "standard",
      "Customary land tenure refers to:",
      mcq(
        [
          "Government land",
          "Traditional community ownership of land",
          "Private titled land",
          "Leased land",
        ],
        1,
      ),
      "Traditional community ownership of land",
      [
        "Customary tenure = traditional community land holding.",
        "Match tenure.",
      ],
    ),
  ],
});

const soilTypes = makeConcept({
  slug: "soil-types-and-management",
  title: "Soil types and management",
  summary:
    "Describe the main soil types of Kenya, their properties and management.",
  lesson: {
    objectives: [
      "Name Kenya's main soil types",
      "Describe properties of each soil type",
      "State how each soil type should be managed",
    ],
    explanation: [
      "Kenya has diverse soils. Ferralsols (red soils) cover much of western and central highlands — deep, acidic, low fertility but respond well to fertiliser; suitable for tea, coffee, maize. Luvisols are fertile soils of the Rift Valley and central areas — good for maize, wheat and horticulture. Acrisols are sandy, acidic soils of eastern Kenya — poor fertility, suited to drought-resistant crops like sorghum and millet. Fluvisols are young fertile soils along river valleys — ideal for intensive cultivation of rice, sugarcane and vegetables.",
      "Other soils include: cambisols (brown soils of central highlands — good for coffee and tea), vertisols (black cotton soils of eastern Kenya — cracking clay, fertile when wet but hard when dry — suited to cotton, wheat), and arenosols (sandy soils of coastal areas — poor water retention).",
      "Soil management depends on type: acidic soils need lime to reduce acidity and fertiliser to boost fertility; sandy soils need organic matter (manure, compost) to improve water retention; clay soils need good drainage and careful tillage to avoid compaction; all soils benefit from crop rotation, cover crops and erosion control.",
    ],
    keyFacts: [
      {
        title: "Ferralsols",
        statement:
          "Red acidic soils — western/central highlands, tea and coffee.",
      },
      {
        title: "Vertisols",
        statement: "Black cotton soils — cracking clay, eastern Kenya.",
      },
      {
        title: "Fluvisols",
        statement: "Young fertile soils along river valleys.",
      },
    ],
    workedExample: {
      problem: "How should acidic soils be managed?",
      steps: [
        "Apply lime to reduce acidity.",
        "Add fertiliser and organic matter to improve fertility.",
      ],
      answer:
        "Acidic soils need lime (to reduce acidity) plus fertiliser and organic matter to improve fertility.",
    },
    commonMistakes: [
      "Thinking all soils are the same — different soils need different management",
      "Ignoring soil pH — acidity affects nutrient availability",
    ],
    realLifeLink:
      "Tea grows best on acidic ferralsols of the highlands — soil type determines crop choice.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soil type",
      statement:
        "A category of soil defined by formation, texture and properties.",
    },
    {
      kind: "principle",
      title: "Soil-crop match",
      statement: "Choose crops suited to the soil type for best yields.",
    },
  ],
  questions: [
    q1(
      "kckags-f1-x1-21",
      "foundation",
      "Ferralsols are:",
      mcq(
        [
          "Black clay soils",
          "Red acidic soils of western and central Kenya",
          "Sandy coastal soils",
          "River valley soils",
        ],
        1,
      ),
      "Red acidic soils of western and central Kenya",
      ["Ferralsols = red soils, acidic, tea/coffee areas.", "Match soil."],
    ),
    q1(
      "kckags-f1-x1-22",
      "foundation",
      "Black cotton soils are also called:",
      mcq(["Ferralsols", "Vertisols", "Acrisols", "Fluvisols"], 1),
      "Vertisols",
      ["Vertisols are cracking clay soils of eastern Kenya.", "Match soil."],
    ),
    q1(
      "kckags-f1-x1-23",
      "standard",
      "State two ways of managing acidic soils.",
      text([
        "Applying lime",
        "Adding fertiliser",
        "Adding organic matter",
        "Planting acid-loving crops",
        "Liming and fertilising",
      ]),
      "Any two: applying lime; adding fertiliser; adding organic matter.",
      [
        "Lime reduces acidity; fertiliser and manure boost fertility.",
        "List methods.",
      ],
    ),
    bq({
      key: "kckags-f1-x1-24",
      difficulty: "standard",
      prompt: "Name two fertile soil types in Kenya and where they occur.",
      answer: text([
        "Luvisols — Rift Valley/central highlands",
        "Fluvisols — river valleys",
        "Ferralsols — western/central highlands",
        "Cambisols — central highlands",
      ]),
      finalAnswer:
        "Any two with locations: luvisols (Rift Valley), fluvisols (river valleys), ferralsols (highlands), cambisols (highlands).",
      steps: [
        [
          "Luvisols and fluvisols are among Kenya's most fertile soils.",
          "Identify fertile soils.",
          "B1",
        ],
        [
          "Ferralsols cover western/central highlands; fluvisols occur along rivers.",
          "Locations.",
          "A1",
        ],
      ],
    }),
    q1(
      "kckags-f1-x1-25",
      "standard",
      "Vertisols are best suited to:",
      mcq(["Rice", "Cotton and wheat", "Tea", "Coffee"], 1),
      "Cotton and wheat",
      [
        "Black cotton soils suit cotton and wheat in eastern Kenya.",
        "Match crop.",
      ],
    ),
  ],
});

export const kcseAgriF1Extra: StrandSeed[] = [
  {
    slug: "extra-agriculture",
    title: "Extra Agriculture",
    subStrands: [
      {
        slug: "irrigation",
        title: "Irrigation",
        description:
          "Types of irrigation, advantages, problems and water conservation.",
        concepts: [irrigation],
      },
      {
        slug: "extension",
        title: "Agricultural extension",
        description:
          "Role of extension services in transferring knowledge to farmers.",
        concepts: [extension],
      },
      {
        slug: "pests-weeds-diseases",
        title: "Pests, weeds and diseases",
        description: "Identification and control of pests, weeds and diseases.",
        concepts: [pests],
      },
      {
        slug: "records-tenure",
        title: "Farm records and land tenure",
        description: "Farm records and types of land tenure in Kenya.",
        concepts: [records],
      },
      {
        slug: "soil-types",
        title: "Soil types and management",
        description: "Kenya's main soil types, properties and management.",
        concepts: [soilTypes],
      },
    ],
  },
];
