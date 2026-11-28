import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseAgriF3Extra } from "./form3_extra.ts";

/* KCSE Form 3 Agricultural Science — old 8-4-4 syllabus.
 * Covers: crop agronomy and rotations, animal management and
 * production systems, farm planning and budgeting, and
 * agricultural marketing and agribusiness. */

/* ------------------------------------------------------------------ */
/* Crop agronomy and rotations                                         */
/* ------------------------------------------------------------------ */

const cropAgronomy = makeConcept({
  slug: "crop-agronomy-and-rotations",
  title: "Crop agronomy and rotations",
  summary:
    "Apply agronomic principles to crop management — planting, spacing, fertiliser, rotations and intercropping.",
  lesson: {
    objectives: [
      "Explain agronomic practices for major crops",
      "Describe crop rotation and its benefits",
      "Explain intercropping and its advantages",
    ],
    explanation: [
      "Agronomy is the science of crop production. Key practices include selecting the right variety for the agro-ecological zone, planting at the correct time and density, ensuring good seedbed preparation, applying the right fertiliser at the right time, and timely weed, pest and disease control.",
      "Crop rotation is growing different crops in sequence on the same land. Legumes fix nitrogen, so rotating cereals with legumes restores soil fertility. Rotation also breaks pest and disease cycles — e.g., maize followed by beans reduces striga and nematode problems.",
      "Intercropping grows two or more crops together — e.g., maize with beans or sorghum with pigeon peas. Benefits include efficient use of light, water and nutrients (crops occupy different soil layers), reduced pest attack (crops confuse pests), soil cover reducing erosion, and higher total yield per unit area (land equivalent ratio > 1).",
    ],
    keyFacts: [
      {
        title: "Crop rotation",
        statement:
          "Growing different crops in sequence — legumes restore nitrogen, break pest cycles.",
      },
      {
        title: "Intercropping",
        statement:
          "Growing two or more crops together for higher land productivity.",
      },
      {
        title: "Land equivalent ratio",
        statement:
          "Yield of intercropped area ÷ yield of same area under sole crop — >1 means advantage.",
      },
    ],
    workedExample: {
      problem:
        "A farmer grows maize every season on the same field and yields are falling. Suggest two solutions.",
      steps: [
        "Continuous maize depletes soil nutrients and builds up pests.",
        "Rotate with legumes (beans, cowpeas) to restore nitrogen and break pest cycles.",
        "Alternatively intercrop maize with beans for better land use.",
      ],
      answer:
        "Rotate maize with legumes and/or intercrop — restores fertility and reduces pest build-up.",
    },
    commonMistakes: [
      "Growing the same crop continuously — depletes soil and builds pests",
      "Spacing crops too close — competition reduces yield",
      "Applying fertiliser without soil testing — waste and pollution",
    ],
    realLifeLink:
      "Kenyan smallholders traditionally intercrop maize with beans — a practice now recommended for sustainable intensification.",
  },
  principles: [
    {
      kind: "definition",
      title: "Crop rotation",
      statement:
        "Growing different crops in sequence on the same land to maintain fertility.",
    },
    {
      kind: "definition",
      title: "Intercropping",
      statement:
        "Growing two or more crops together on the same land at the same time.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-agri-agronomy-1",
      difficulty: "foundation",
      prompt:
        "Which crop is commonly rotated with maize to restore soil nitrogen?",
      answer: {
        type: "mcq",
        options: ["Sorghum", "Beans", "Cassava", "Banana"],
        correctIndex: 1,
      },
      finalAnswer: "Beans",
      steps: [
        s(
          "Legumes like beans fix atmospheric nitrogen in root nodules, enriching the soil.",
          "Match the crop to its nitrogen-fixing ability.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agronomy-2",
      difficulty: "foundation",
      prompt: "Intercropping maize with beans is beneficial because:",
      answer: {
        type: "mcq",
        options: [
          "It uses land more efficiently",
          "It requires less labour",
          "It eliminates all pests",
          "It needs no fertiliser",
        ],
        correctIndex: 0,
      },
      finalAnswer: "It uses land more efficiently",
      steps: [
        s(
          "Intercropped crops use different soil layers and reduce competition — higher yield per area.",
          "Match the practice to its benefit.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agronomy-3",
      difficulty: "standard",
      prompt: "State two benefits of crop rotation.",
      answer: {
        type: "text",
        accepted: [
          "Restores soil fertility (legumes fix nitrogen)",
          "Breaks pest and disease cycles",
          "Improves soil structure",
          "Reduces soil erosion",
        ],
      },
      finalAnswer:
        "Any two: restores fertility; breaks pest cycles; improves soil structure; reduces erosion.",
      steps: [
        s(
          "Legumes in rotation fix nitrogen, restoring soil fertility.",
          "Rotation replenishes nutrients.",
          "A1",
        ),
        s(
          "Different crops host different pests — rotation breaks their life cycles.",
          "Pest control through rotation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agronomy-4",
      difficulty: "standard",
      prompt:
        "Explain why intercropping gives a higher yield per unit area than sole cropping.",
      answer: {
        type: "text",
        accepted: [
          "Crops use different soil layers for nutrients",
          "Reduced competition for light and water",
          "Pest confusion reduces crop loss",
          "Soil cover reduces evaporation and erosion",
        ],
      },
      finalAnswer:
        "Intercropping uses resources more efficiently — different soil layers, less competition, pest reduction — giving higher yield per area.",
      steps: [
        s(
          "Different crops occupy different soil depths and niches — more complete resource use.",
          "Complementary resource use.",
          "A1",
        ),
        s(
          "Reduced competition and pest attack mean less crop loss.",
          "Ecological advantages of mixing.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Animal management and production systems                            */
/* ------------------------------------------------------------------ */

const animalManagement = makeConcept({
  slug: "animal-management-and-production-systems",
  title: "Animal management and production systems",
  summary:
    "Describe intensive and extensive livestock systems, breeding, feeding and housing management.",
  lesson: {
    objectives: [
      "Distinguish intensive and extensive production systems",
      "Describe breeding and selection of livestock",
      "Explain feeding, housing and health management",
    ],
    explanation: [
      "Extensive systems keep animals on large areas of natural pasture — common in arid and semi-arid areas (e.g., nomadic pastoralism). Animals forage freely; costs are low but yields are also low. Intensive systems keep animals in small areas with provided feed and housing — common in dairy and poultry. Yields are high but costs are also high.",
      "Breeding management selects superior animals for breeding. Artificial insemination (AI) uses semen from proven sires to improve herds. Record keeping tracks production (milk yield, weight gain, eggs) to identify the best animals. Crossbreeding combines desirable traits — e.g., Zebu hardiness with exotic dairy yield.",
      "Feeding management provides balanced rations — concentrates plus roughage. Housing provides shelter, ventilation and protection from predators and weather. Health management includes vaccination, dipping, deworming, quarantine and hygiene — preventing disease is cheaper than treating it.",
    ],
    keyFacts: [
      {
        title: "Extensive",
        statement:
          "Large areas, natural pasture, low input, low output — suited to arid zones.",
      },
      {
        title: "Intensive",
        statement:
          "Small areas, provided feed/housing, high input, high output — dairy/poultry.",
      },
      {
        title: "Artificial insemination",
        statement:
          "Using semen from proven sires to improve breeding without keeping the bull.",
      },
    ],
    workedExample: {
      problem:
        "A dairy farmer in Kiambu wants to improve milk yield. Suggest two management strategies.",
      steps: [
        "Use artificial insemination with proven Friesian semen to improve genetics.",
        "Feed balanced rations — concentrates plus quality roughage.",
        "Keep records to select the best-producing cows.",
      ],
      answer:
        "AI breeding, balanced feeding and record-based selection to improve milk yield.",
    },
    commonMistakes: [
      "Keeping high-yield breeds in extensive systems — they need intensive management",
      "Ignoring records — can't improve what you don't measure",
      "Vaccinating irregularly — disease breaks through",
    ],
    realLifeLink:
      "Kenya's dairy industry uses AI extensively — semen from proven bulls improves herds nationwide without keeping expensive bulls.",
  },
  principles: [
    {
      kind: "definition",
      title: "Extensive system",
      statement:
        "Livestock production on large natural areas with minimal inputs.",
    },
    {
      kind: "definition",
      title: "Intensive system",
      statement:
        "Livestock production in confined areas with provided feed and housing.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-agri-animalmgmt-1",
      difficulty: "foundation",
      prompt: "Which system is most suitable for dairy farming?",
      answer: {
        type: "mcq",
        options: ["Extensive", "Intensive", "Nomadic", "Transhumance"],
        correctIndex: 1,
      },
      finalAnswer: "Intensive",
      steps: [
        s(
          "Dairy needs high yields — intensive systems provide feed, housing and care for maximum production.",
          "Match system to production level.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-animalmgmt-2",
      difficulty: "foundation",
      prompt: "Artificial insemination is used to:",
      answer: {
        type: "mcq",
        options: [
          "Increase feed intake",
          "Improve breeding using semen from proven sires",
          "Treat diseases",
          "Reduce housing costs",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Improve breeding using semen from proven sires",
      steps: [
        s(
          "AI spreads the genes of superior sires widely without keeping the bull.",
          "Match the technique to its purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-animalmgmt-3",
      difficulty: "standard",
      prompt: "State two advantages of extensive livestock systems.",
      answer: {
        type: "text",
        accepted: [
          "Low input costs",
          "Suited to arid and semi-arid areas",
          "Less labour required",
          "Animals forage on natural pasture",
        ],
      },
      finalAnswer:
        "Any two: low cost; suited to arid areas; less labour; natural forage.",
      steps: [
        s(
          "Extensive systems use natural pasture — minimal feed, housing and labour costs.",
          "Low inputs mean low costs.",
          "A1",
        ),
        s(
          "They suit arid and semi-arid areas where intensive systems fail.",
          "Environment determines system choice.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-animalmgmt-4",
      difficulty: "standard",
      prompt:
        "Explain why record keeping is essential in livestock production.",
      answer: {
        type: "text",
        accepted: [
          "Identifies best-performing animals for breeding",
          "Tracks health and treatment history",
          "Enables selection for improvement",
          "Supports financial decisions",
        ],
      },
      finalAnswer:
        "Records identify superior animals, track health and enable selection for genetic improvement.",
      steps: [
        s(
          "Milk yield, weight gain and egg production records identify the best animals.",
          "Performance data drives selection.",
          "A1",
        ),
        s(
          "Health records prevent disease spread and guide breeding decisions.",
          "Records support both health and breeding.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm planning and budgeting                                         */
/* ------------------------------------------------------------------ */

const farmPlanning = makeConcept({
  slug: "farm-planning-and-budgeting",
  title: "Farm planning and budgeting",
  summary:
    "Prepare a farm plan, estimate costs and returns, and use budgets for farm management.",
  lesson: {
    objectives: [
      "Explain the purpose of farm planning",
      "Prepare a simple farm budget",
      "Use budget information for management decisions",
    ],
    explanation: [
      "Farm planning is deciding what to produce, how, when and with what resources. A good plan considers the agro-ecological zone, market demand, available capital, labour and family needs. It prevents waste — planting crops that can't be sold or that the climate can't support.",
      "A farm budget estimates income and expenditure for a period. Income includes sales of crops, animals and by-products. Expenditure includes inputs (seed, fertiliser, feed), labour, equipment, land preparation and overheads. Profit = income − expenditure. The budget shows whether the plan is viable and where costs can be reduced.",
      "Budgets guide management: comparing planned vs actual performance reveals problems early; identifying high-cost items shows where to economise; and profit projections help secure loans. A farmer who budgets can plan purchases, predict cash flow and avoid over-borrowing.",
    ],
    keyFacts: [
      {
        title: "Farm budget",
        statement:
          "Estimate of farm income and expenditure for a planning period.",
      },
      {
        title: "Profit",
        statement:
          "Income minus expenditure — the bottom line of the farm business.",
      },
      {
        title: "Cash flow",
        statement:
          "Timing of money coming in and going out — critical for paying bills.",
      },
    ],
    workedExample: {
      problem:
        "A farmer plans to grow maize on 2 acres. Estimated income KSh 80 000; costs KSh 45 000. Should he proceed?",
      steps: [
        "Profit = income − costs = 80 000 − 45 000 = KSh 35 000.",
        "The plan is profitable.",
        "But also check cash flow — can he pay costs before harvest?",
      ],
      answer:
        "Yes — projected profit of KSh 35 000 justifies the plan, if cash flow allows paying costs upfront.",
    },
    commonMistakes: [
      "Planning without a budget — can't tell if the plan makes money",
      "Ignoring cash flow — profitable on paper but can't pay bills in time",
      "Underestimating costs — surprises reduce profit",
    ],
    realLifeLink:
      "Kenyan banks and SACCOs require farm budgets before lending — they show the farmer has planned properly.",
  },
  principles: [
    {
      kind: "definition",
      title: "Farm budget",
      statement:
        "A statement of expected farm income and expenditure for a period.",
    },
    {
      kind: "formula",
      title: "Profit",
      statement: "Income − expenditure = profit.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-agri-planning-1",
      difficulty: "foundation",
      prompt: "A farm budget is used to:",
      answer: {
        type: "mcq",
        options: [
          "Record actual sales only",
          "Estimate income and expenditure for planning",
          "Pay workers",
          "Buy land",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Estimate income and expenditure for planning",
      steps: [
        s(
          "A budget projects income and costs to test whether a plan is viable.",
          "Match the tool to its purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-planning-2",
      difficulty: "foundation",
      prompt: "Profit is calculated as:",
      answer: {
        type: "mcq",
        options: [
          "Income + expenditure",
          "Income − expenditure",
          "Expenditure − income",
          "Income × expenditure",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Income − expenditure",
      steps: [
        s(
          "Profit = total income minus total expenditure.",
          "Recall the profit formula.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-planning-3",
      difficulty: "standard",
      prompt: "State two benefits of preparing a farm budget.",
      answer: {
        type: "text",
        accepted: [
          "Shows whether the plan is profitable",
          "Helps plan purchases and cash flow",
          "Identifies high-cost items to reduce",
          "Needed for bank loans",
        ],
      },
      finalAnswer:
        "Any two: shows profitability; plans cash flow; identifies cost savings; needed for loans.",
      steps: [
        s(
          "A budget reveals if income will exceed costs before committing resources.",
          "Planning prevents losses.",
          "A1",
        ),
        s(
          "It helps manage cash flow and is required by lenders.",
          "Financial planning and external requirements.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-planning-4",
      difficulty: "standard",
      prompt:
        "A farmer's budget shows income of KSh 120 000 and costs of KSh 95 000. Calculate profit and comment on viability.",
      answer: {
        type: "text",
        accepted: [
          "Profit = KSh 25 000",
          "Profitable — income exceeds costs",
          "Viable if cash flow allows paying costs",
        ],
      },
      finalAnswer: "Profit = KSh 25 000 — the plan is profitable and viable.",
      steps: [
        s(
          "Profit = 120 000 − 95 000 = KSh 25 000.",
          "Apply the profit formula.",
          "M1",
        ),
        s(
          "Positive profit means the plan is financially viable.",
          "Income exceeds costs.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Agricultural marketing and agribusiness                             */
/* ------------------------------------------------------------------ */

const agribusiness = makeConcept({
  slug: "agricultural-marketing-and-agribusiness",
  title: "Agricultural marketing and agribusiness",
  summary:
    "Describe agricultural marketing channels, marketing functions and the role of agribusiness.",
  lesson: {
    objectives: [
      "Describe the channels through which farm produce reaches consumers",
      "Explain the functions of agricultural marketing",
      "Explain the role of agribusiness in the farm economy",
    ],
    explanation: [
      "Farm produce reaches consumers through marketing channels: farm gate sales (sold at the farm), local markets (sold to traders), wholesale markets (sold to retailers), processors (sold to factories), exporters and supermarkets. Each channel has different costs, prices and volumes — farmers choose based on quantity, quality and market access.",
      "Marketing functions include: assembly (gathering produce from farmers), grading and standardisation (sorting by quality), processing (adding value — e.g., milling maize), packaging, transport, storage (preventing spoilage), advertising and selling. Efficient marketing reduces post-harvest losses and increases farmers' returns.",
      "Agribusiness is the commercial activity around farming — supplying inputs (seed, fertiliser, machinery), providing services (extension, credit, transport) and processing/marketing outputs. Agribusiness links farmers to markets and inputs; a strong agribusiness sector is essential for commercial agriculture. Contract farming — where companies contract farmers to grow specific crops — is a growing form of agribusiness.",
    ],
    keyFacts: [
      {
        title: "Marketing channels",
        statement:
          "Farm gate → local markets → wholesale → processors → retailers → consumers.",
      },
      {
        title: "Post-harvest losses",
        statement:
          "Produce lost to spoilage, pests and poor handling — prevented by storage and processing.",
      },
      {
        title: "Contract farming",
        statement:
          "Companies contract farmers to grow specific crops at agreed prices.",
      },
    ],
    workedExample: {
      problem: "Why do Kenyan farmers often get low prices for their produce?",
      steps: [
        "Farmers sell at farm gate or local markets — the lowest prices.",
        "Middlemen capture most of the value through transport, storage and processing.",
        "Poor market information means farmers accept any price offered.",
      ],
      answer:
        "Farmers sell at low-value points in the chain; middlemen capture value through processing, storage and transport.",
    },
    commonMistakes: [
      "Thinking marketing is only selling — it includes grading, storage, processing and transport",
      "Believing farm gate sales are always best — they give the lowest prices",
      "Ignoring post-harvest losses — they can consume 30-40% of produce",
    ],
    realLifeLink:
      "Kenya's tea and coffee are sold through auction centres — farmers get better prices than selling at the farm gate.",
  },
  principles: [
    {
      kind: "definition",
      title: "Agribusiness",
      statement:
        "Commercial activity supplying inputs and services to farming and marketing outputs.",
    },
    {
      kind: "principle",
      title: "Marketing chain",
      statement:
        "Produce moves from farm to consumer through assembly, grading, processing, transport and sale.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-agri-agbus-1",
      difficulty: "foundation",
      prompt: "The marketing channel that gives farmers the lowest prices is:",
      answer: {
        type: "mcq",
        options: ["Supermarket", "Processor", "Farm gate", "Exporter"],
        correctIndex: 2,
      },
      finalAnswer: "Farm gate",
      steps: [
        s(
          "Farm gate sales give the lowest prices — the farmer sells directly but captures little value.",
          "Match channel to price level.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agbus-2",
      difficulty: "foundation",
      prompt: "Agribusiness includes:",
      answer: {
        type: "mcq",
        options: [
          "Only farming itself",
          "Input supply, services and output marketing",
          "Only crop production",
          "Only livestock keeping",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Input supply, services and output marketing",
      steps: [
        s(
          "Agribusiness covers everything around farming — inputs, services, processing and marketing.",
          "Match the term to its scope.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agbus-3",
      difficulty: "standard",
      prompt: "State two functions of agricultural marketing.",
      answer: {
        type: "text",
        accepted: [
          "Grading and standardisation",
          "Storage and transport",
          "Processing and packaging",
          "Advertising and selling",
        ],
      },
      finalAnswer:
        "Any two: grading; storage/transport; processing/packaging; advertising/selling.",
      steps: [
        s(
          "Marketing includes grading produce, storing it safely and transporting it to markets.",
          "Physical functions of marketing.",
          "A1",
        ),
        s(
          "Processing and packaging add value; advertising and selling connect to customers.",
          "Value-adding and exchange functions.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-agri-agbus-4",
      difficulty: "standard",
      prompt:
        "Explain how contract farming benefits both the company and the farmer.",
      answer: {
        type: "text",
        accepted: [
          "Company gets guaranteed supply of quality produce",
          "Farmer gets assured market and often inputs on credit",
          "Reduces market risk for the farmer",
          "Company provides extension and technical support",
        ],
      },
      finalAnswer:
        "Company gets guaranteed quality supply; farmer gets assured market, inputs and technical support.",
      steps: [
        s(
          "The company secures a reliable supply of the crop it needs at agreed standards.",
          "Benefit to the buyer.",
          "A1",
        ),
        s(
          "The farmer gets a guaranteed buyer, often inputs on credit and extension advice.",
          "Benefit to the producer.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseAgricF3: GradeSeed = {
  subject: "kcse-agricultural-science",
  grade: 3,
  strands: [
    {
      slug: "advanced-crop-production",
      title: "Advanced Crop Production",
      subStrands: [
        {
          slug: "crop-agronomy-and-rotations",
          title: "Crop agronomy and rotations",
          description: "Agronomic practices, crop rotation and intercropping.",
          concepts: [cropAgronomy],
        },
      ],
    },
    {
      slug: "advanced-animal-production",
      title: "Advanced Animal Production",
      subStrands: [
        {
          slug: "animal-management-and-production-systems",
          title: "Animal management and production systems",
          description:
            "Intensive/extensive systems, breeding and animal management.",
          concepts: [animalManagement],
        },
      ],
    },
    {
      slug: "farm-business",
      title: "Farm Business",
      subStrands: [
        {
          slug: "farm-planning-and-budgeting",
          title: "Farm planning and budgeting",
          description: "Farm plans, budgets and their use in management.",
          concepts: [farmPlanning],
        },
        {
          slug: "agricultural-marketing-and-agribusiness",
          title: "Agricultural marketing and agribusiness",
          description: "Marketing channels, functions and agribusiness role.",
          concepts: [agribusiness],
        },
      ],
    },
    ...kcseAgriF3Extra,
  ],
};
