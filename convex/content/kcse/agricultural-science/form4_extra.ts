import type { StrandSeed } from "../../types.ts";
import { makeConcept, mcq, q1, text } from "../../_bulk.ts";

/* KCSE Form 4 Agricultural Science — expansion.
 * Covers: farm management detail, agricultural extension,
 * agribusiness detail, and agricultural education. */

const farmManagement = makeConcept({
  slug: "farm-management-detail",
  title: "Farm management in detail",
  summary:
    "Describe farm management functions — planning, organising, staffing, directing and controlling.",
  lesson: {
    objectives: [
      "Explain the five management functions on a farm",
      "Describe farm records and decision-making",
      "Evaluate management challenges",
    ],
    explanation: [
      "Farm management applies business principles to agriculture. Planning: setting objectives (profit, food security, sustainability), choosing enterprises (crop-livestock mix based on resources), budgeting, scheduling operations (planting, harvesting, breeding), contingency plans for drought/disease. Organising: allocating land, labour, capital and equipment; structuring departments (crops, livestock, machinery, records); delegating tasks.",
      "Directing: leadership — motivating workers, training, communication, supervision; workers include family labour, hired labour, casuals — motivation through wages, food, housing, bonuses. Controlling: monitoring performance against plans — records (production, expenses, yields), budgets vs actual, quality control (grades, standards), corrective action when off-target. Records are essential — farm diary, cash book, stock book, production records — without them decisions are guesswork.",
      "Management challenges: smallholder constraints — limited capital, land fragmentation, low education, access to markets and inputs; climate risks — drought, floods; price volatility — commodity prices fluctuate; labour shortages during peak seasons; disease outbreaks; land tenure insecurity; succession planning — who inherits the farm? Successful farms combine good agronomy with sound business management — 'good farmer is also good manager'.",
    ],
    keyFacts: [
      {
        title: "Five functions",
        statement: "Planning, organising, directing, controlling, staffing.",
      },
      {
        title: "Records",
        statement: "Farm diary, cash book — basis for decisions.",
      },
      {
        title: "Challenges",
        statement: "Capital, land, climate, market, labour.",
      },
    ],
    workedExample: {
      problem: "Why are records essential in farm management?",
      steps: [
        "Records track production, costs, yields.",
        "Without them decisions are guesswork.",
      ],
      answer:
        "Records provide data for budgeting, planning and evaluating performance.",
    },
    commonMistakes: [
      "Confusing agronomy with management — both needed",
      "Ignoring records — leads to poor decisions",
    ],
    realLifeLink:
      "Kenya's largest farms (e.g. tea estates) run like companies — departments, budgets, records.",
  },
  principles: [
    {
      kind: "definition",
      title: "Farm management",
      statement: "Application of business functions to agriculture.",
    },
    {
      kind: "principle",
      title: "Controlling",
      statement: "Monitoring performance and taking corrective action.",
    },
  ],
  questions: [
    q1(
      "kckags-f4-x1-01",
      "foundation",
      "The five functions of farm management include:",
      mcq(
        [
          "Planting, harvesting, selling",
          "Planning, organising, directing, controlling, staffing",
          "Buying, selling, storing",
          "Digging, weeding, spraying",
        ],
        1,
      ),
      "Planning, organising, directing, controlling, staffing",
      ["Management = business functions on farm.", "Match functions."],
    ),
    q1(
      "kckags-f4-x1-02",
      "foundation",
      "A farm diary records:",
      mcq(
        [
          "Only profits",
          "Daily activities — work done, weather, observations",
          "Only sales",
          "Only purchases",
        ],
        1,
      ),
      "Daily activities — work done, weather, observations",
      ["Diary = chronological farm record.", "Match record."],
    ),
    q1(
      "kckags-f4-x1-03",
      "standard",
      "Name two farm records used in management.",
      text([
        "Farm diary",
        "Cash book",
        "Stock book",
        "Production records",
        "Sales journal",
        "Input records",
      ]),
      "Any two.",
      ["Records track all farm activities.", "List records."],
    ),
    q1(
      "kckags-f4-x1-04",
      "standard",
      "'Controlling' in farm management means:",
      mcq(
        [
          "Stopping work",
          "Monitoring performance and taking corrective action",
          "Hiring workers",
          "Buying equipment",
        ],
        1,
      ),
      "Monitoring performance and taking corrective action",
      ["Compare actual vs planned.", "Match function."],
    ),
    q1(
      "kckags-f4-x1-05",
      "standard",
      "Land fragmentation is a challenge because it:",
      mcq(
        [
          "Increases yields",
          "Splits holdings — reduces efficiency and complicates management",
          "Improves soil",
          "Reduces costs",
        ],
        1,
      ),
      "Splits holdings — reduces efficiency and complicates management",
      ["Small scattered plots hard to manage.", "Match problem."],
    ),
  ],
});

const extensionServices = makeConcept({
  slug: "agricultural-extension-services",
  title: "Agricultural extension services",
  summary:
    "Describe extension services — methods, agents and their role in transferring agricultural knowledge.",
  lesson: {
    objectives: [
      "Explain the role of agricultural extension",
      "Describe extension methods and agents",
      "Evaluate extension challenges",
    ],
    explanation: [
      "Agricultural extension = 'education for agriculture' — transferring research findings, technologies and skills to farmers. Goal: improve farm productivity, incomes and sustainability. Extension workers (government, NGO, private) visit farmers, demonstrate techniques, organise groups, and link farmers to markets and inputs. Key principle: 'farmer-led extension' — start from farmers' needs and knowledge, not push technologies.",
      "Extension methods: individual farm visits (most common — personalised advice); group meetings (barazas, field days — shared learning); demonstrations (field demonstrations of techniques); farmer field schools (FFS — participatory learning over seasons); radio/TV programmes; mobile phones (SMS advice, apps); print media (leaflets, newsletters); field days and agricultural shows (Nakuru, Nairobi shows). Agents: government extension officers (Ministry of Agriculture), NGO workers, private company agronomists (input companies), lead farmers (model farmers training others).",
      "Challenges: inadequate funding and staff — Kenya has few extension officers per farmer ratio; poor transport — reaching remote areas; low farmer literacy — communication barriers; top-down approach — officers push rather than listen; lack of incentives for officers; climate change — advice must adapt; evaluating impact — hard to measure adoption. Successful extension: builds farmer capacity not dependency, uses local languages, combines methods, links to research and markets, involves women and youth.",
    ],
    keyFacts: [
      {
        title: "Extension",
        statement: "Education for agriculture — knowledge transfer.",
      },
      {
        title: "Methods",
        statement: "Visits, groups, demonstrations, media, FFS.",
      },
      {
        title: "Challenge",
        statement: "Few officers, poor transport, low literacy.",
      },
    ],
    workedExample: {
      problem: "What is a Farmer Field School?",
      steps: [
        "Participatory learning over a season.",
        "Farmers learn by doing in their own fields.",
      ],
      answer:
        "FFS = hands-on seasonal learning — farmers observe and experiment together.",
    },
    commonMistakes: [
      "Thinking extension = free inputs — it's education and advice",
      "Top-down approach fails — farmers know their conditions",
    ],
    realLifeLink:
      "Kenya's agricultural extension was decentralised — county governments now deliver services.",
  },
  principles: [
    {
      kind: "definition",
      title: "Extension",
      statement: "Transferring agricultural knowledge to farmers.",
    },
    {
      kind: "principle",
      title: "Farmer-led",
      statement: "Start from farmers' needs and knowledge.",
    },
  ],
  questions: [
    q1(
      "kckags-f4-x1-06",
      "foundation",
      "Agricultural extension means:",
      mcq(
        [
          "Selling inputs",
          "Transferring agricultural knowledge to farmers",
          "Building roads",
          "Giving loans",
        ],
        1,
      ),
      "Transferring agricultural knowledge to farmers",
      ["Education for agriculture.", "Match definition."],
    ),
    q1(
      "kckags-f4-x1-07",
      "foundation",
      "A farmer field school involves:",
      mcq(
        [
          "Classroom lectures only",
          "Participatory learning in farmers' fields over a season",
          "Online courses",
          "Reading manuals",
        ],
        1,
      ),
      "Participatory learning in farmers' fields over a season",
      ["Hands-on seasonal learning.", "Match method."],
    ),
    q1(
      "kckags-f4-x1-08",
      "standard",
      "Name two extension methods.",
      text([
        "Farm visits",
        "Group meetings/barazas",
        "Field demonstrations",
        "Radio programmes",
        "Farmer field schools",
        "Mobile phone advice",
        "Agricultural shows",
      ]),
      "Any two.",
      ["Many methods reach different farmers.", "List methods."],
    ),
    q1(
      "kckags-f4-x1-09",
      "standard",
      "Lead farmers in extension are:",
      mcq(
        [
          "Government officers only",
          "Model farmers who train their neighbours",
          "Input sellers",
          "Researchers",
        ],
        1,
      ),
      "Model farmers who train their neighbours",
      ["Peer learning is powerful.", "Match role."],
    ),
    q1(
      "kckags-f4-x1-10",
      "standard",
      "A key extension challenge in Kenya is:",
      mcq(
        [
          "Too many farmers",
          "Few extension officers relative to farmers",
          "Too much funding",
          "Too many computers",
        ],
        1,
      ),
      "Few extension officers relative to farmers",
      ["Officer-farmer ratio very low.", "Match challenge."],
    ),
  ],
});

const agribusiness = makeConcept({
  slug: "agribusiness-detail",
  title: "Agribusiness in detail",
  summary:
    "Describe agribusiness — value chains, agro-processing, contract farming and market access.",
  lesson: {
    objectives: [
      "Explain agricultural value chains",
      "Describe agro-processing and contract farming",
      "Evaluate market access challenges",
    ],
    explanation: [
      "Agribusiness = all businesses involved in agriculture — inputs (seeds, fertiliser, machinery), production (farms), processing (mills, canneries), marketing (traders, exporters), and services (transport, finance, extension). Value chain: production → collection → processing → wholesale → retail → consumer — each link adds value. Kenya's key chains: tea (production → factories → auction → export), coffee (similar), dairy (farmers → processors → shops), horticulture (farm → packhouses → air export to Europe), maize (farm → millers → retailers).",
      "Agro-processing: adds value — maize to flour, milk to powder/yoghurt, fruits to juice/dried, meat to sausages. Benefits: higher prices, less spoilage, year-round availability, employment. Kenya's agro-processing includes: maize milling, dairy processing (Brookside, New KCC), horticulture packhouses, meat processing, coffee curing, tea factories, sisal processing. Contract farming: company provides inputs (seeds, fertiliser, extension) and buys produce at agreed price — benefits farmers (guaranteed market, inputs, advice) and companies (quality control, supply security); risks: price disputes, power imbalance, side-selling (farmers sell elsewhere), company failure leaving farmers stranded.",
      "Market access: challenges — poor roads (post-harvest losses ~30-40% for perishables), lack of storage/cold chain, middlemen capturing margins, quality standards (export requirements — EUREP for flowers, GlobalGAP for vegetables), price information asymmetry (farmers don't know market prices), certification costs, import competition (cheap subsidised imports), trade policies. Opportunities: growing urban demand, exports (horticulture ~KSh 100bn+ annually), regional trade (EAC, COMESA), digital platforms (M-Farm, Twiga), cooperatives aggregating volumes.",
    ],
    keyFacts: [
      {
        title: "Value chain",
        statement: "Production → processing → marketing → consumer.",
      },
      {
        title: "Agro-processing",
        statement: "Adds value — flour, powder, juice, dried.",
      },
      {
        title: "Contract farming",
        statement: "Company provides inputs, buys produce.",
      },
    ],
    workedExample: {
      problem: "How does contract farming benefit farmers?",
      steps: [
        "Guaranteed market and price.",
        "Access to inputs and extension advice.",
      ],
      answer:
        "Contract farming gives farmers market security, inputs and technical support.",
    },
    commonMistakes: [
      "Confusing agribusiness with farming — wider scope",
      "Thinking contract farming is risk-free — disputes happen",
    ],
    realLifeLink:
      "Kenya's horticulture exports (flowers, vegetables) use contract farming and certification heavily.",
  },
  principles: [
    {
      kind: "definition",
      title: "Value chain",
      statement: "Sequence of activities adding value to produce.",
    },
    {
      kind: "principle",
      title: "Agro-processing",
      statement: "Transforming raw produce into higher-value products.",
    },
  ],
  questions: [
    q1(
      "kckags-f4-x1-11",
      "foundation",
      "Agribusiness includes:",
      mcq(
        [
          "Only farming",
          "Inputs, production, processing, marketing, services",
          "Only selling",
          "Only processing",
        ],
        1,
      ),
      "Inputs, production, processing, marketing, services",
      ["Wider than farming — whole value chain.", "Match scope."],
    ),
    q1(
      "kckags-f4-x1-12",
      "foundation",
      "Contract farming means:",
      mcq(
        [
          "Free inputs",
          "Company provides inputs and buys produce at agreed price",
          "Government contract",
          "No agreement",
        ],
        1,
      ),
      "Company provides inputs and buys produce at agreed price",
      ["Mutual agreement — inputs for produce.", "Match term."],
    ),
    q1(
      "kckags-f4-x1-13",
      "standard",
      "Name two benefits of agro-processing.",
      text([
        "Higher prices",
        "Less spoilage",
        "Year-round availability",
        "Employment creation",
        "Export opportunities",
        "Value addition",
      ]),
      "Any two.",
      ["Processing adds value and reduces losses.", "List benefits."],
    ),
    q1(
      "kckags-f4-x1-14",
      "standard",
      "A key market access challenge is:",
      mcq(
        [
          "Too many buyers",
          "Poor roads causing post-harvest losses",
          "Too much storage",
          "Too many certificates",
        ],
        1,
      ),
      "Poor roads causing post-harvest losses",
      ["Perishables spoil — ~30-40% losses.", "Match challenge."],
    ),
    q1(
      "kckags-f4-x1-15",
      "standard",
      "GlobalGAP certification is required for:",
      mcq(
        [
          "Domestic sales",
          "Export of fresh produce — quality standards",
          "Import of goods",
          "Local markets",
        ],
        1,
      ),
      "Export of fresh produce — quality standards",
      ["European buyers require certification.", "Match standard."],
    ),
  ],
});

const agriculturalEducation = makeConcept({
  slug: "agricultural-education",
  title: "Agricultural education",
  summary:
    "Describe agricultural education — institutions, courses and its role in development.",
  lesson: {
    objectives: [
      "Describe agricultural education institutions",
      "Explain courses offered",
      "Evaluate its role in national development",
    ],
    explanation: [
      "Agricultural education develops skilled personnel for the sector. Levels: primary (agriculture as subject in primary schools — 'education for self-reliance' policy 1970s), secondary (agriculture elective in forms 1-4 — practical and theory), tertiary (colleges, universities, polytechnics). Institutions: public universities (University of Nairobi, Egerton, Jomo Kenyatta University of Agriculture and Technology — JKUT), agricultural colleges (e.g. Egerton, Kabete), polytechnics (Nairobi, Eldoret), TVET institutions, KNEC examinations.",
      "Courses: diploma/degree in agricultural science, agronomy, animal science, agricultural economics, agricultural engineering, food science and technology, agricultural extension and education, horticulture, fisheries, forestry. Skills: crop production, animal husbandry, farm management, soil science, pest management, machinery operation, food processing, agribusiness, research methods. Practical training — farms attached to institutions provide hands-on experience.",
      "Role in development: produces extension officers, researchers, agribusiness managers, teachers, progressive farmers; drives innovation — research and development; improves productivity — trained farmers yield more; supports food security; creates employment in agri-sector; policy influence — graduates enter ministry, NGOs, companies. Challenges: brain drain (graduates leave for urban jobs), funding constraints, outdated curricula, gender imbalance (fewer women in agri courses though they do much farm work), link with industry weak, practical skills vs theory balance. 'Education for self-reliance' aims to make graduates productive — reduce unemployment through agriculture.",
    ],
    keyFacts: [
      {
        title: "Institutions",
        statement: "Universities, colleges, polytechnics, TVET.",
      },
      {
        title: "Courses",
        statement: "Agronomy, animal science, agri-economics, food tech.",
      },
      {
        title: "Role",
        statement: "Skills for productivity, food security, employment.",
      },
    ],
    workedExample: {
      problem: "What is 'education for self-reliance'?",
      steps: [
        "1970s policy — education should make students productive.",
        "Agriculture as practical subject reduces unemployment.",
      ],
      answer:
        "Self-reliance education aims to equip students with productive skills, especially in agriculture.",
    },
    commonMistakes: [
      "Thinking agri education is only for farmers — includes researchers, officers",
      "Theory without practice fails — hands-on training essential",
    ],
    realLifeLink:
      "JKUAT (formerly University of Agriculture) is Kenya's premier agricultural university.",
  },
  principles: [
    {
      kind: "definition",
      title: "Self-reliance education",
      statement: "Education making students productive.",
    },
    {
      kind: "principle",
      title: "Practical training",
      statement: "Hands-on skills alongside theory.",
    },
  ],
  questions: [
    q1(
      "kckags-f4-x1-16",
      "foundation",
      "Primary agricultural education aims at:",
      mcq(
        [
          "University entrance",
          "Education for self-reliance — productive skills",
          "Research only",
          "Export only",
        ],
        1,
      ),
      "Education for self-reliance — productive skills",
      ["1970s policy — practical agriculture.", "Match aim."],
    ),
    q1(
      "kckags-f4-x1-17",
      "foundation",
      "JKUAT is:",
      mcq(
        [
          "A college",
          "Jomo Kenyatta University of Agriculture and Technology",
          "A polytechnic",
          "A research station",
        ],
        1,
      ),
      "Jomo Kenyatta University of Agriculture and Technology",
      ["Premier agricultural university.", "Match institution."],
    ),
    q1(
      "kckags-f4-x1-18",
      "standard",
      "Name two agricultural courses offered in tertiary institutions.",
      text([
        "Agronomy",
        "Animal science",
        "Agricultural economics",
        "Food science and technology",
        "Agricultural engineering",
        "Horticulture",
        "Fisheries",
        "Forestry",
      ]),
      "Any two.",
      ["Wide range of agri specialisations.", "List courses."],
    ),
    q1(
      "kckags-f4-x1-19",
      "standard",
      "Brain drain in agriculture means:",
      mcq(
        [
          "Students fail",
          "Trained graduates leave for urban/non-agri jobs",
          "Too many applicants",
          "Low fees",
        ],
        1,
      ),
      "Trained graduates leave for urban/non-agri jobs",
      ["Sector loses skilled personnel.", "Match problem."],
    ),
    q1(
      "kckags-f4-x1-20",
      "standard",
      "Practical training in agri education is important because:",
      mcq(
        [
          "It is cheaper",
          "Hands-on skills are needed for real farming",
          "It is faster",
          "It needs no teachers",
        ],
        1,
      ),
      "Hands-on skills are needed for real farming",
      ["Theory alone insufficient — practice essential.", "Match reason."],
    ),
  ],
});

export const kcseAgriF4Extra: StrandSeed[] = [
  {
    slug: "extra-agriculture-f4",
    title: "Extra Agricultural Science F4",
    subStrands: [
      {
        slug: "farm-management",
        title: "Farm management",
        description: "Functions, records, challenges.",
        concepts: [farmManagement],
      },
      {
        slug: "extension",
        title: "Extension services",
        description: "Methods, agents, challenges.",
        concepts: [extensionServices],
      },
      {
        slug: "agribusiness",
        title: "Agribusiness",
        description: "Value chains, processing, contract farming, markets.",
        concepts: [agribusiness],
      },
      {
        slug: "agricultural-education",
        title: "Agricultural education",
        description: "Institutions, courses, development role.",
        concepts: [agriculturalEducation],
      },
    ],
  },
];
