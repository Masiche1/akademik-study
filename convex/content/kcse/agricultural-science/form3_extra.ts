import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Agricultural Science — expansion B.
 * Covers: apiculture, sericulture, farm forestry, agribusiness
 * management and agricultural law/cooperatives detail. */

const apiculture = makeConcept({
  slug: "apiculture-beekeeping",
  title: "Apiculture (beekeeping)",
  summary:
    "Describe beekeeping — hive types, bee biology, honey production and marketing in Kenya.",
  lesson: {
    objectives: [
      "Describe bee biology and hive types",
      "Explain honey production management",
      "Describe marketing of bee products",
    ],
    explanation: [
      "Beekeeping (apiculture) is farming honeybees for honey, wax, pollen and propolis. Kenya has ~1.5m hives producing ~20,000 tonnes honey/year — mostly wild/traditional; modern beekeeping expanding. Bees live in colonies: queen (lays ~2000 eggs/day), drones (males, mating only), workers (females — forage, build, defend, ~42-day lifespan). Bees forage up to 5km for nectar/pollen; honey made from nectar evaporated and stored in wax combs.",
      "Hive types: traditional log hives (hollow logs — cheap, low yield, hard to inspect); top-bar hives (Kenyan design — horizontal, movable bars, natural comb, popular); Langstroth hives (vertical frames, highest yield, movable frames for inspection — standard commercial); Warré (vertical, no frames); modern Kenyan 'Kenya top bar'. Location: near water, diverse forage (wild flowers, crops), away from human traffic; shade in hot areas; apiary = collection of hives.",
      "Management: inspect hives regularly (every 7-10 days during buildup), control pests (wax moths, hive beetles — small hive beetle Aethina tumida major pest), provide water, harvest honey when supers full and capped (80% capped cells), extract by centrifugal force or crush-and-strain for small scale. Products: honey (table, medicinal), beeswax (candles, cosmetics, food coating), pollen, propolis (antimicrobial), royal jelly. Marketing: sell to processors, supermarkets, pharmacies (medicinal honey), export — Kenya exports some to EU. Value addition: creamed honey, honey vinegar, wax products.",
    ],
    keyFacts: [
      {
        title: "Colony",
        statement: "Queen, drones, workers — ~42-day worker lifespan.",
      },
      {
        title: "Top-bar hive",
        statement: "Kenyan design — horizontal, movable bars.",
      },
      {
        title: "Products",
        statement: "Honey, wax, pollen, propolis, royal jelly.",
      },
    ],
    workedExample: {
      problem: "When should honey be harvested?",
      steps: [
        "When supers full and cells capped.",
        "~80% capped = ripe, low moisture.",
      ],
      answer:
        "Harvest when frames are full and ~80% capped — indicates ripe honey with proper moisture.",
    },
    commonMistakes: [
      "Harvesting uncapped honey — high moisture ferments",
      "Ignoring pests — hive beetles devastate colonies",
    ],
    realLifeLink:
      "Kenya's Tana River and Kitui counties are beekeeping hubs — honey is a growing export.",
  },
  principles: [
    {
      kind: "definition",
      title: "Apiary",
      statement: "Collection of bee hives in one location.",
    },
    {
      kind: "principle",
      title: "Capped honey",
      statement: "Harvest when cells are capped — proper ripeness.",
    },
  ],
  questions: [
    q1(
      "kckags-f3-x1-01",
      "foundation",
      "The queen bee's main role is:",
      mcq(
        [
          "Foraging",
          "Laying eggs — up to 2000/day",
          "Defending hive",
          "Making honey",
        ],
        1,
      ),
      "Laying eggs — up to 2000/day",
      ["Queen is the only egg-layer.", "Match role."],
    ),
    q1(
      "kckags-f3-x1-02",
      "foundation",
      "The most common modern hive in Kenya is:",
      mcq(["Log hive", "Top-bar hive", "Warré", "Skep"], 1),
      "Top-bar hive",
      ["Kenyan top-bar hives popular — natural comb.", "Match hive."],
    ),
    q1(
      "kckags-f3-x1-03",
      "standard",
      "State two products of beekeeping besides honey.",
      text([
        "Beeswax",
        "Pollen",
        "Propolis",
        "Royal jelly",
        "Bee venom",
        "Brood",
      ]),
      "Any two.",
      ["Wax, pollen, propolis, royal jelly all valuable.", "List products."],
    ),
    q1(
      "kckags-f3-x1-04",
      "standard",
      "Honey should be harvested when:",
      mcq(
        [
          "Cells are open",
          "Supers are ~80% capped",
          "Bees are absent",
          "Every week",
        ],
        1,
      ),
      "Supers are ~80% capped",
      ["Capped = ripe, low moisture.", "Match timing."],
    ),
    q1(
      "kckags-f3-x1-05",
      "standard",
      "Small hive beetle is:",
      mcq(
        ["Beneficial", "A major pest of hives", "A honey type", "A flower"],
        1,
      ),
      "A major pest of hives",
      ["Aethina tumida damages combs and honey.", "Match pest."],
    ),
  ],
});

const sericulture = makeConcept({
  slug: "sericulture-silk-production",
  title: "Sericulture (silk production)",
  summary:
    "Describe silk production — mulberry cultivation, silkworm rearing, cocoon processing and silk marketing.",
  lesson: {
    objectives: [
      "Describe mulberry cultivation for silkworms",
      "Explain silkworm rearing stages",
      "Describe cocoon processing and silk uses",
    ],
    explanation: [
      "Sericulture is silk production from silkworms (Bombyx mori) fed on mulberry leaves. Kenya's silk industry small but growing — Mulberry (mua) introduced for sericulture; counties like Kirinyaga, Embu, Meru have initiatives. Mulberry: fast-growing tree/shrub, cut-and-carry leaves for worms, also grown for fodder/wood. Plant densely (1m×1m), prune regularly for leaf production; drought-tolerant once established.",
      "Silkworm life cycle: eggs hatch into larvae (silkworms) — feed exclusively on mulberry leaves for ~25-30 days, molting 4 times; then spin cocoons (~3-8 days) — each larva produces ~1000m silk filament in cocoon; pupate inside. Rearing: maintain clean trays, fresh chopped leaves 3-4 times daily, temperature 24-28°C, humidity 60-70%, protect from ants/predators (ants devastate worms), separate healthy from sick.",
      "Cocoon processing: harvest cocoons, sort by quality, stifle (steam/heat to kill pupa — prevents emergence breaking filament), soak in hot water to soften sericin (gumming protein), reel filament (unwind cocoons — 5-8 cocoons twisted together for thread strength), throw (twist threads), weave/dye into fabric. Silk properties: strong, lustrous, lightweight, hypoallergenic, absorbs moisture — 'queen of fabrics'. Uses: clothing, saris, scarves, upholstery, medical sutures (biocompatible). Value chain: farmers rear worms → sell cocoons → processors reel/weave → marketers sell fabric. Kenya's silk is 'peace silk' (ahimsa — allowing moth emergence) niche market.",
    ],
    keyFacts: [
      {
        title: "Mulberry",
        statement: "Sole food of silkworms — cut-and-carry leaves.",
      },
      {
        title: "Cocoon",
        statement: "Larva spins ~1000m filament — silk source.",
      },
      {
        title: "Sericin",
        statement: "Gumming protein removed to extract silk.",
      },
    ],
    workedExample: {
      problem: "Why are cocoons stifled before processing?",
      steps: [
        "Pupa inside would emerge and break filament.",
        "Stifling kills pupa preserving cocoon.",
      ],
      answer:
        "Stifling prevents moth emergence — emergence breaks the continuous silk filament.",
    },
    commonMistakes: [
      "Feeding other leaves — silkworms eat only mulberry",
      "Ignoring temperature — affects growth and survival",
    ],
    realLifeLink:
      "Kenya's sericulture projects in Central Kenya target women's groups — silk as poverty-alleviation enterprise.",
  },
  principles: [
    {
      kind: "definition",
      title: "Sericulture",
      statement: "Cultivation of silkworms for silk production.",
    },
    {
      kind: "principle",
      title: "Mulberry dependency",
      statement: "Silkworms feed exclusively on mulberry leaves.",
    },
  ],
  questions: [
    q1(
      "kckags-f3-x1-06",
      "foundation",
      "Silkworms feed exclusively on:",
      mcq(["Maize leaves", "Mulberry leaves", "Grass", "Banana leaves"], 1),
      "Mulberry leaves",
      ["Bombyx mori eats only mulberry.", "Match food."],
    ),
    q1(
      "kckags-f3-x1-07",
      "foundation",
      "Sericulture is:",
      mcq(
        [
          "Fish farming",
          "Silk production from silkworms",
          "Honey farming",
          "Wine making",
        ],
        1,
      ),
      "Silk production from silkworms",
      ["Sericulture = silk farming.", "Match term."],
    ),
    q1(
      "kckags-f3-x1-08",
      "standard",
      "State two requirements for successful silkworm rearing.",
      text([
        "Fresh mulberry leaves 3-4 times daily",
        "Temperature 24-28°C",
        "Clean trays",
        "Protection from ants",
        "Proper humidity",
        "Separation of healthy/sick worms",
      ]),
      "Any two.",
      ["Temperature, leaves, hygiene are critical.", "List requirements."],
    ),
    q1(
      "kckags-f3-x1-09",
      "standard",
      "Cocoons are stifled to:",
      mcq(
        [
          "Soften them",
          "Kill the pupa inside — prevent emergence breaking filament",
          "Clean them",
          "Dry them",
        ],
        1,
      ),
      "Kill the pupa inside — prevent emergence breaking filament",
      ["Emergence breaks continuous silk thread.", "Match reason."],
    ),
    q1(
      "kckags-f3-x1-10",
      "standard",
      "Sericin is:",
      mcq(
        [
          "Silk protein",
          "Gumming protein coating silk filament — removed in processing",
          "A worm disease",
          "Mulberry sap",
        ],
        1,
      ),
      "Gumming protein coating silk filament — removed in processing",
      ["Sericin must be removed to extract silk.", "Match term."],
    ),
  ],
});

const farmForestry = makeConcept({
  slug: "farm-forestry-agroforestry",
  title: "Farm forestry and agroforestry",
  summary:
    "Describe farm forestry — timber trees, agroforestry systems, and their economic and environmental benefits.",
  lesson: {
    objectives: [
      "Explain farm forestry and agroforestry",
      "Name common farm trees in Kenya",
      "Describe benefits and management",
    ],
    explanation: [
      "Farm forestry is growing trees on farms for timber, fuelwood, poles, fruit, and environmental benefits. Kenya faces wood fuel crisis — ~70% energy from firewood/charcoal; deforestation ~2%/year. Farm forestry addresses this while providing income. Agroforestry integrates trees with crops/livestock — trees provide shade, fodder, fertiliser (legumes), windbreaks, erosion control; crops benefit from improved microclimate and soil fertility.",
      "Common farm trees: exotic timber — cypress, pine, eucalyptus (fast-growing but water-hungry — restricted in some areas); indigenous — mkuyu (Melia), mukau (Pterocarpus), mutuba (fig), msindu (Croton); fruit trees — mango, avocado, citrus, papaya, banana; fodder trees — calliandra, leucaena, gliricidia (fix nitrogen); boundary trees — croton megalocarpus (used for live fences, traditional medicine).",
      "Benefits: timber/poles income (long-term), fuelwood/charcoal, fruit production, soil improvement (leaf litter, nitrogen fixation), erosion control (roots bind soil), windbreaks, shade for livestock, carbon sequestration, biodiversity. Management: choose species suited to altitude/soil/water; proper spacing (timber 3×3m; fruit wider); thinning for timber quality; pruning for fruit/poles; intercropping during establishment (beans fix nitrogen); protect from termites/grazing (young trees). Challenges: long gestation for timber (10-20 years), land competition, water use (eucalyptus), pests, insecure land tenure discouraging long-term investment.",
    ],
    keyFacts: [
      {
        title: "Agroforestry",
        statement: "Trees integrated with crops/livestock.",
      },
      {
        title: "Eucalyptus",
        statement: "Fast timber — water-hungry, some restrictions.",
      },
      {
        title: "Fuelwood crisis",
        statement: "~70% Kenya energy from wood fuel.",
      },
    ],
    workedExample: {
      problem: "Why plant calliandra on a farm?",
      steps: [
        "Legume tree — fixes nitrogen.",
        "Provides protein-rich fodder for livestock.",
      ],
      answer:
        "Calliandra is a leguminous fodder tree — improves soil nitrogen and feeds livestock.",
    },
    commonMistakes: [
      "Planting eucalyptus near water sources — depletes water",
      "Ignoring spacing — overcrowding reduces timber quality",
    ],
    realLifeLink:
      "Kenya's Vision 2030 targets 10% forest cover — farm forestry is key strategy.",
  },
  principles: [
    {
      kind: "definition",
      title: "Agroforestry",
      statement: "Integration of trees with crops and/or livestock.",
    },
    {
      kind: "principle",
      title: "Species selection",
      statement: "Match trees to altitude, soil and water availability.",
    },
  ],
  questions: [
    q1(
      "kckags-f3-x1-11",
      "foundation",
      "Agroforestry is:",
      mcq(
        [
          "Only timber farming",
          "Integration of trees with crops/livestock",
          "Only fruit trees",
          "Only forest reserves",
        ],
        1,
      ),
      "Integration of trees with crops/livestock",
      ["Agroforestry combines trees and agriculture.", "Match term."],
    ),
    q1(
      "kckags-f3-x1-12",
      "foundation",
      "About what percentage of Kenya's energy comes from wood fuel?",
      text(["30%", "50%", "70%", "90%"]),
      "70%",
      ["Firewood/charcoal dominant energy source.", "Estimate."],
    ),
    q1(
      "kckags-f3-x1-13",
      "standard",
      "State two benefits of farm forestry.",
      text([
        "Timber/fuelwood income",
        "Soil improvement",
        "Erosion control",
        "Fruit production",
        "Carbon sequestration",
        "Fodder for livestock",
        "Windbreaks",
      ]),
      "Any two.",
      ["Trees provide economic and environmental benefits.", "List benefits."],
    ),
    q1(
      "kckags-f3-x1-14",
      "standard",
      "Eucalyptus is controversial because it:",
      mcq(
        [
          "Grows too slowly",
          "Uses large amounts of water",
          "Has no uses",
          "Is invasive only",
        ],
        1,
      ),
      "Uses large amounts of water",
      ["Eucalyptus depletes water — restricted near sources.", "Match issue."],
    ),
    q1(
      "kckags-f3-x1-15",
      "standard",
      "Calliandra and leucaena are examples of:",
      mcq(
        [
          "Timber trees",
          "Leguminous fodder trees",
          "Fruit trees",
          "Boundary trees",
        ],
        1,
      ),
      "Leguminous fodder trees",
      ["They fix nitrogen and feed livestock.", "Match type."],
    ),
  ],
});

const agribusiness = makeConcept({
  slug: "agribusiness-management",
  title: "Agribusiness management",
  summary:
    "Describe agribusiness — value chains, agribusiness enterprises, contract farming and agribusiness management.",
  lesson: {
    objectives: [
      "Define agribusiness and its components",
      "Describe value chains and contract farming",
      "Explain agribusiness management",
    ],
    explanation: [
      "Agribusiness is the business of agriculture — all activities from input supply to production, processing, marketing and distribution. Includes: input suppliers (seeds, fertiliser, machinery), farmers/producers, processors (dairies, mills, factories), distributors (wholesalers, retailers), financiers (banks, SACCOs, microfinance), and support services (extension, transport, storage). Kenya's agribusiness employs millions — tea (KTDA), dairy (KCC), horticulture exports.",
      "Value chain: sequence of activities adding value — production → harvesting → grading → processing → packaging → transport → wholesale → retail → consumer. Value addition at each stage increases price — raw milk → pasteurised → cheese → higher value. Kenya loses value through poor post-harvest handling — 30-40% losses. Contract farming: agreements between farmers and buyers/processors — buyer provides inputs/extension, farmer guarantees supply at agreed price (e.g. sugarcane outgrowers with Mumias, poultry with processors). Reduces market risk for farmers but requires enforcement.",
      "Agribusiness management: planning (choosing enterprises, budgets), organising (cooperatives, companies, partnerships), staffing (labour management), directing (leadership, motivation), controlling (records, budgets, quality). Key issues: market access (connecting farmers to buyers), finance (access to credit for inputs/expansion), quality standards (grades, certifications — GLOBALGAP for exports), risk management (price, weather, pests — insurance), technology adoption, and value addition. Successful agribusiness requires business skills — farming alone isn't enough; understanding markets, costs and returns is essential.",
    ],
    keyFacts: [
      {
        title: "Agribusiness",
        statement: "Business of agriculture — inputs to consumer.",
      },
      {
        title: "Value chain",
        statement: "Activities adding value from farm to consumer.",
      },
      {
        title: "Contract farming",
        statement: "Farmer-buyer agreements for guaranteed markets.",
      },
    ],
    workedExample: {
      problem: "What is value addition in agribusiness?",
      steps: [
        "Processing increases product value.",
        "Raw milk → cheese commands higher price.",
      ],
      answer:
        "Value addition = processing/packaging that increases product value and price — milk to cheese.",
    },
    commonMistakes: [
      "Thinking farming = only production — agribusiness includes whole chain",
      "Ignoring post-harvest losses — huge value lost",
    ],
    realLifeLink:
      "KTDA tea factories and KCC dairies are agribusinesses — processing adds billions to Kenya's economy.",
  },
  principles: [
    {
      kind: "definition",
      title: "Agribusiness",
      statement: "Business activities of agriculture — inputs to distribution.",
    },
    {
      kind: "definition",
      title: "Value chain",
      statement:
        "Sequence of activities adding value to agricultural products.",
    },
  ],
  questions: [
    q1(
      "kckags-f3-x1-16",
      "foundation",
      "Agribusiness includes:",
      mcq(
        [
          "Only farming",
          "All activities from inputs to consumer",
          "Only processing",
          "Only marketing",
        ],
        1,
      ),
      "All activities from inputs to consumer",
      ["Agribusiness = entire agricultural value chain.", "Match scope."],
    ),
    q1(
      "kckags-f3-x1-17",
      "foundation",
      "Contract farming involves:",
      mcq(
        [
          "No agreements",
          "Farmer-buyer agreements for guaranteed supply",
          "Government control",
          "Random sales",
        ],
        1,
      ),
      "Farmer-buyer agreements for guaranteed supply",
      ["Contracts secure markets for farmers.", "Match term."],
    ),
    q1(
      "kckags-f3-x1-18",
      "standard",
      "State two stages of the agricultural value chain.",
      text([
        "Production",
        "Harvesting",
        "Processing",
        "Packaging",
        "Transport",
        "Wholesale",
        "Retail",
        "Grading",
      ]),
      "Any two.",
      ["Chain runs farm to consumer.", "List stages."],
    ),
    q1(
      "kckags-f3-x1-19",
      "standard",
      "Value addition means:",
      mcq(
        [
          "Adding water only",
          "Processing/packaging that increases product value",
          "Reducing quality",
          "Only selling raw",
        ],
        1,
      ),
      "Processing/packaging that increases product value",
      ["Processing raises prices.", "Match term."],
    ),
    q1(
      "kckags-f3-x1-20",
      "standard",
      "Kenya loses agricultural value mainly through:",
      mcq(
        [
          "Too much processing",
          "Post-harvest losses — 30-40%",
          "Too many farmers",
          "Overproduction",
        ],
        1,
      ),
      "Post-harvest losses — 30-40%",
      ["Poor handling wastes huge value.", "Match issue."],
    ),
  ],
});

const agriculturalLaw = makeConcept({
  slug: "agricultural-law-cooperatives",
  title: "Agricultural law and cooperatives",
  summary:
    "Describe agricultural laws, land laws and cooperative societies law in Kenya.",
  lesson: {
    objectives: [
      "Describe key agricultural laws in Kenya",
      "Explain land laws affecting agriculture",
      "Describe cooperative societies law",
    ],
    explanation: [
      "Agricultural laws regulate farming: Agriculture Act (crop varieties, pests, marketing — Pest Control Products Act for pesticides), Animal Diseases Act (livestock health, quarantine, meat inspection), Fertiliser and Seeds regulations (quality standards), Food Safety and Standards Act 2014 (food safety — Kenya Bureau of Standards, Pharmacy and Poisons Board), Seeds and Plant Varieties Act (plant breeders' rights), and Cooperative Societies Act (cooperative registration/management).",
      "Land laws: Constitution 2010 (Article 60 — land principles: equitable access, security of tenure, sustainable management), Land Act 2012 (land transactions, registration), Land Registration Act (titles), Community Land Act 2016 (community land rights — previously 'trust land'), Land Control Act (transactions need consent), and various settlement schemes (Million Acre, Ol Kalou — historical land redistribution). Land remains contentious — historical injustices, land grabbing, evictions (e.g. Endorois, Ogiek cases won at African Commission).",
      "Cooperative Societies Act: governs registration, management, auditing, dissolution of cooperatives. Requirements: minimum members (usually 10), registration with Registrar of Cooperatives, elected committee, annual audit, member meetings. Member rights: vote, share profits, access services. Challenges: political interference, mismanagement, fraud, elite capture. Successful cooperatives need good governance — transparent accounts, democratic elections, business focus. Other relevant: Water Act (irrigation rights), Environmental Management and Co-ordination Act (EIA for agricultural projects), and county governments' agricultural roles post-devolution.",
    ],
    keyFacts: [
      {
        title: "Food safety",
        statement: "Food Safety and Standards Act 2014.",
      },
      {
        title: "Land Act 2012",
        statement: "Governs land transactions and registration.",
      },
      {
        title: "Cooperatives Act",
        statement: "Registration and management of cooperatives.",
      },
    ],
    workedExample: {
      problem: "What does the Community Land Act 2016 do?",
      steps: [
        "Recognises community land rights.",
        "Previously 'trust land' — now formalised.",
      ],
      answer:
        "Community Land Act formalises community land ownership — previously trust land without clear rights.",
    },
    commonMistakes: [
      "Confusing land ownership types — freehold, leasehold, community",
      "Thinking cooperatives are unregulated — strict Act governs them",
    ],
    realLifeLink:
      "Kenyan farmers need land titles for loans — land law affects agricultural finance.",
  },
  principles: [
    {
      kind: "definition",
      title: "Food safety law",
      statement: "Food Safety and Standards Act 2014 regulates food quality.",
    },
    {
      kind: "principle",
      title: "Land security",
      statement: "Constitution Article 60 — secure land tenure for all.",
    },
  ],
  questions: [
    q1(
      "kckags-f3-x1-21",
      "foundation",
      "The Food Safety and Standards Act was passed in:",
      mcq(["1990", "2005", "2014", "2020"], 2),
      "2014",
      ["Act 2014 regulates food quality/safety.", "Match year."],
    ),
    q1(
      "kckags-f3-x1-22",
      "foundation",
      "Community Land Act was passed in:",
      mcq(["2000", "2010", "2016", "2020"], 2),
      "2016",
      ["Formalises community land rights.", "Match year."],
    ),
    q1(
      "kckags-f3-x1-23",
      "standard",
      "State two functions of the Cooperative Societies Act.",
      text([
        "Registration of cooperatives",
        "Management and auditing requirements",
        "Member rights protection",
        "Dissolution procedures",
        "Financial oversight",
        "Governance rules",
      ]),
      "Any two.",
      ["Act regulates cooperative formation and operation.", "List functions."],
    ),
    q1(
      "kckags-f3-x1-24",
      "standard",
      "Constitution Article 60 provides for:",
      mcq(
        [
          "Free land for all",
          "Equitable access and security of land tenure",
          "Government ownership of all land",
          "No land rights",
        ],
        1,
      ),
      "Equitable access and security of land tenure",
      ["Article 60 = land principles.", "Match article."],
    ),
    q1(
      "kckags-f3-x1-25",
      "standard",
      "Pest Control Products Act regulates:",
      mcq(
        [
          "Seeds only",
          "Pesticides/herbicides/fungicides",
          "Farm machinery",
          "Water use",
        ],
        1,
      ),
      "Pesticides/herbicides/fungicides",
      ["Act controls agrochemicals.", "Match scope."],
    ),
  ],
});

export const kcseAgriF3Extra: StrandSeed[] = [
  {
    slug: "extra-agriculture-f3",
    title: "Extra Agriculture F3",
    subStrands: [
      {
        slug: "apiculture",
        title: "Apiculture",
        description: "Bee biology, hives, honey production and marketing.",
        concepts: [apiculture],
      },
      {
        slug: "sericulture",
        title: "Sericulture",
        description: "Mulberry, silkworm rearing, cocoon processing.",
        concepts: [sericulture],
      },
      {
        slug: "farm-forestry",
        title: "Farm forestry",
        description: "Timber trees, agroforestry systems, benefits.",
        concepts: [farmForestry],
      },
      {
        slug: "agribusiness-law",
        title: "Agribusiness and law",
        description: "Value chains, contract farming, agricultural laws.",
        concepts: [agribusiness, agriculturalLaw],
      },
    ],
  },
];
