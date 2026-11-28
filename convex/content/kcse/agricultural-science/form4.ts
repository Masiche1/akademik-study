import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseAgriF4Extra } from "./form4_extra.ts";

/* KCSE Form 4 Agricultural Science — old 8-4-4 syllabus.
 * Covers: farm economics (costs, returns, enterprise
 * budgeting), farm mechanisation, soil and water
 * conservation, and farm produce handling and storage. */

/* ------------------------------------------------------------------ */
/* Farm economics and enterprise budgeting                             */
/* ------------------------------------------------------------------ */

const farmEconomics = makeConcept({
  slug: "farm-economics-and-enterprise-budgeting",
  title: "Farm economics and enterprise budgeting",
  summary:
    "Calculate farm costs and returns, prepare enterprise budgets and assess profitability.",
  lesson: {
    objectives: [
      "Distinguish fixed and variable farm costs",
      "Calculate gross margin and net profit for an enterprise",
      "Use enterprise budgets to compare farm enterprises",
    ],
    explanation: [
      "Farm costs are classified as fixed costs — incurred regardless of output (land rent, buildings, machinery depreciation, permanent labour) — and variable costs — varying with output (seed, fertiliser, feed, casual labour, fuel). Total cost = fixed + variable costs.",
      "Returns include total revenue (quantity sold × price) and gross margin (revenue − variable costs). Gross margin shows whether an enterprise covers its variable costs and contributes to fixed costs. Net profit = gross margin − fixed costs. An enterprise is viable if gross margin is positive; it is profitable if net profit is positive.",
      "Enterprise budgeting compares different enterprises — e.g., maize vs dairy — by calculating gross margins per unit area or per animal. The farmer allocates land and capital to the most profitable enterprises. Break-even analysis finds the output level where revenue equals total cost.",
    ],
    keyFacts: [
      {
        title: "Fixed costs",
        statement:
          "Costs incurred regardless of output — land, buildings, depreciation.",
      },
      {
        title: "Variable costs",
        statement:
          "Costs varying with output — seed, fertiliser, feed, casual labour.",
      },
      {
        title: "Gross margin",
        statement:
          "Revenue − variable costs; shows contribution to fixed costs.",
      },
    ],
    workedExample: {
      problem:
        "A dairy enterprise has revenue KSh 200 000, variable costs KSh 120 000 and fixed costs KSh 50 000. Calculate gross margin and net profit.",
      steps: [
        "Gross margin = revenue − variable costs = 200 000 − 120 000 = KSh 80 000.",
        "Net profit = gross margin − fixed costs = 80 000 − 50 000 = KSh 30 000.",
        "The enterprise is profitable.",
      ],
      answer: "Gross margin KSh 80 000; net profit KSh 30 000 — profitable.",
    },
    commonMistakes: [
      "Confusing gross margin with profit — gross margin is before fixed costs",
      "Ignoring fixed costs — they must be covered by gross margin",
      "Comparing enterprises without common units — use per hectare or per animal",
    ],
    realLifeLink:
      "Kenyan tea farmers calculate gross margin per hectare to decide whether to expand or diversify into other crops.",
  },
  principles: [
    {
      kind: "formula",
      title: "Gross margin",
      statement: "Total revenue − total variable costs.",
    },
    {
      kind: "formula",
      title: "Net profit",
      statement: "Gross margin − fixed costs = revenue − total costs.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-agri-econ-1",
      difficulty: "foundation",
      prompt: "Which is a fixed cost on a farm?",
      answer: {
        type: "mcq",
        options: ["Fertiliser", "Seed", "Land rent", "Feed"],
        correctIndex: 2,
      },
      finalAnswer: "Land rent",
      steps: [
        s(
          "Land rent is paid regardless of output — a fixed cost; fertiliser, seed and feed vary with production.",
          "Match cost to its type.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-econ-2",
      difficulty: "foundation",
      prompt: "Gross margin is calculated as:",
      answer: {
        type: "mcq",
        options: [
          "Revenue + variable costs",
          "Revenue − variable costs",
          "Revenue − fixed costs",
          "Variable costs − fixed costs",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Revenue − variable costs",
      steps: [
        s(
          "Gross margin = revenue − variable costs; it shows contribution to fixed costs.",
          "Recall the gross margin formula.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-econ-3",
      difficulty: "standard",
      prompt:
        "Revenue KSh 150 000, variable costs KSh 90 000, fixed costs KSh 40 000. Calculate gross margin and net profit.",
      answer: {
        type: "text",
        accepted: [
          "Gross margin KSh 60 000",
          "Net profit KSh 20 000",
          "Profitable enterprise",
        ],
      },
      finalAnswer:
        "Gross margin KSh 60 000; net profit KSh 20 000 — profitable.",
      steps: [
        s(
          "Gross margin = 150 000 − 90 000 = KSh 60 000.",
          "Apply gross margin formula.",
          "M1",
        ),
        s(
          "Net profit = 60 000 − 40 000 = KSh 20 000.",
          "Apply net profit formula.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-econ-4",
      difficulty: "standard",
      prompt: "Explain how enterprise budgeting helps a farmer allocate land.",
      answer: {
        type: "text",
        accepted: [
          "Calculates gross margin per hectare for each enterprise",
          "Compares profitability of different crops/animals",
          "Allocates land to most profitable enterprises",
          "Identifies enterprises to expand or drop",
        ],
      },
      finalAnswer:
        "Enterprise budgets compare gross margins per unit — the farmer allocates land to the most profitable enterprises.",
      steps: [
        s(
          "Each enterprise's gross margin per hectare shows its contribution.",
          "Standardised comparison enables choice.",
          "A1",
        ),
        s(
          "The farmer allocates limited land to enterprises with highest returns.",
          "Resource allocation follows profitability.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm mechanisation                                                  */
/* ------------------------------------------------------------------ */

const mechanisation = makeConcept({
  slug: "farm-mechanisation",
  title: "Farm mechanisation",
  summary:
    "Evaluate the role of farm machinery — tractors, harvesters and irrigation equipment — in agriculture.",
  lesson: {
    objectives: [
      "Identify the main types of farm machinery",
      "Explain the advantages and disadvantages of mechanisation",
      "Assess when mechanisation is appropriate for a farm",
    ],
    explanation: [
      "Farm mechanisation replaces human and animal labour with machines. Tractors perform tillage, planting, transport and haulage; harvesters (combine harvesters for cereals, tea pluckers, coffee pickers) speed harvesting; milking machines and feed mixers serve livestock; irrigation equipment pumps and distributes water.",
      "Advantages include faster operations (saving time during critical periods), reduced labour costs, more timely operations (planting and harvesting at the right time), and precision (consistent depth and spacing). Disadvantages include high capital and running costs, need for skilled operators and maintenance, soil compaction from heavy machinery, and unsuitability for small or fragmented farms.",
      "Mechanisation is appropriate for large, consolidated farms with capital and skilled labour. For smallholders, animal power and hand tools remain more practical. Mechanisation levels include basic (hand tools), intermediate (animal-drawn implements), and advanced (tractors and machinery).",
    ],
    keyFacts: [
      {
        title: "Tractor",
        statement:
          "Versatile machine for tillage, planting, transport and haulage.",
      },
      {
        title: "Mechanisation levels",
        statement:
          "Basic (hand tools), intermediate (animal power), advanced (tractors/machinery).",
      },
      {
        title: "Combine harvester",
        statement:
          "Machine that reaps, threshes and winnows cereals in one operation.",
      },
    ],
    workedExample: {
      problem:
        "A large wheat farm in Narok considers buying a combine harvester. Give two reasons for and against.",
      steps: [
        "For: faster harvesting, less labour cost, timely harvest reduces losses.",
        "Against: high capital cost, needs skilled operator, may compact soil.",
      ],
      answer:
        "For: speed and labour savings; against: high cost and operator requirements.",
    },
    commonMistakes: [
      "Thinking mechanisation is always better — it depends on scale and capital",
      "Ignoring running costs — fuel, maintenance and operator wages",
      "Using heavy machinery on small fields — causes compaction and is inefficient",
    ],
    realLifeLink:
      "Kenya's tea industry uses mechanical pluckers, while smallholders still hand-pick — mechanisation levels differ by scale.",
  },
  principles: [
    {
      kind: "definition",
      title: "Mechanisation",
      statement:
        "The use of machines to replace human and animal labour in farming.",
    },
    {
      kind: "principle",
      title: "Appropriate mechanisation",
      statement: "Machinery level should match farm size, capital and terrain.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-agri-mech-1",
      difficulty: "foundation",
      prompt: "A combine harvester is used for:",
      answer: {
        type: "mcq",
        options: [
          "Ploughing soil",
          "Harvesting cereals",
          "Milking cows",
          "Spraying crops",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Harvesting cereals",
      steps: [
        s(
          "A combine harvester reaps, threshes and winnows cereals in one pass.",
          "Match the machine to its function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-mech-2",
      difficulty: "foundation",
      prompt: "Which level of mechanisation uses animal-drawn implements?",
      answer: {
        type: "mcq",
        options: ["Basic", "Intermediate", "Advanced", "Fully mechanised"],
        correctIndex: 1,
      },
      finalAnswer: "Intermediate",
      steps: [
        s(
          "Intermediate mechanisation uses animal-drawn ploughs, harrows and planters.",
          "Match level to power source.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-mech-3",
      difficulty: "standard",
      prompt: "State two advantages of farm mechanisation.",
      answer: {
        type: "text",
        accepted: [
          "Faster operations saving time",
          "Reduced labour costs",
          "Timely planting and harvesting",
          "Precision and consistency",
        ],
      },
      finalAnswer: "Any two: speed; reduced labour; timeliness; precision.",
      steps: [
        s(
          "Machines work faster than humans — critical during planting and harvest windows.",
          "Speed and timeliness.",
          "A1",
        ),
        s(
          "Machinery reduces labour costs and performs operations consistently.",
          "Cost saving and precision.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-mech-4",
      difficulty: "standard",
      prompt:
        "Explain why a smallholder farmer might not benefit from a tractor.",
      answer: {
        type: "text",
        accepted: [
          "High capital and running costs",
          "Small fragmented fields unsuitable",
          "Needs skilled operator and maintenance",
          "Hand tools and animal power are adequate",
        ],
      },
      finalAnswer:
        "Smallholders can't afford tractors and their small fields don't need that capacity — hand tools and animal power suffice.",
      steps: [
        s(
          "Tractors are expensive to buy, fuel and maintain — beyond smallholder budgets.",
          "Capital constraint.",
          "A1",
        ),
        s(
          "Small fragmented fields are inefficient for large machinery.",
          "Scale determines suitability.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Soil and water conservation                                         */
/* ------------------------------------------------------------------ */

const soilWaterConservation = makeConcept({
  slug: "soil-and-water-conservation",
  title: "Soil and water conservation",
  summary:
    "Describe advanced methods of conserving soil and water on the farm — terraces, bunds, dams and rainwater harvesting.",
  lesson: {
    objectives: [
      "Describe structural conservation methods — terraces, bunds, dams",
      "Explain water conservation through rainwater harvesting",
      "Assess the effectiveness of conservation measures",
    ],
    explanation: [
      "Structural methods physically modify the land. Terraces cut level steps into slopes to slow runoff and trap soil. Bunds (earthen ridges) and contour bunds follow contour lines to intercept water. Check dams — small barriers across gullies — trap sediment and recharge groundwater. Water pans and dams store runoff for dry-season use.",
      "Water conservation includes rainwater harvesting — collecting roof or ground runoff in tanks, ponds or dams. Contour ploughing and cover cropping reduce runoff and increase infiltration. Mulching covers soil to reduce evaporation. Drip irrigation delivers water directly to roots, minimising waste — crucial in arid areas.",
      "Effectiveness depends on design and maintenance. Terraces need proper gradient and maintenance; check dams need regular desilting. Conservation works best when combined — terracing plus cover crops plus water harvesting. Neglected structures fail and can worsen erosion.",
    ],
    keyFacts: [
      {
        title: "Terraces",
        statement: "Level steps on slopes that slow runoff and trap soil.",
      },
      {
        title: "Check dam",
        statement:
          "Small barrier across a gully that traps sediment and recharges groundwater.",
      },
      {
        title: "Rainwater harvesting",
        statement:
          "Collecting runoff in tanks, ponds or dams for dry-season use.",
      },
    ],
    workedExample: {
      problem:
        "A farm on a steep slope suffers severe erosion. Suggest three conservation measures.",
      steps: [
        "Terrace the slope to slow runoff and trap soil.",
        "Contour plough and plant cover crops to protect soil.",
        "Construct check dams in gullies to trap sediment.",
      ],
      answer: "Terracing, contour ploughing/cover crops and check dams.",
    },
    commonMistakes: [
      "Building terraces without maintenance — they fail and cause worse erosion",
      "Ignoring water harvesting — conservation is about both soil and water",
      "Using one method alone — combining methods is more effective",
    ],
    realLifeLink:
      "Kenya's dryland programmes promote terracing, check dams and sand dams — communities in Kitui now have water year-round.",
  },
  principles: [
    {
      kind: "definition",
      title: "Check dam",
      statement:
        "A small barrier across a gully that traps sediment and recharges groundwater.",
    },
    {
      kind: "principle",
      title: "Conservation",
      statement:
        "Combining structural and vegetative methods protects soil and conserves water.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-agri-conserve-1",
      difficulty: "foundation",
      prompt: "A check dam is built to:",
      answer: {
        type: "mcq",
        options: [
          "Block rivers",
          "Trap sediment and recharge groundwater",
          "Store drinking water only",
          "Prevent all flooding",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Trap sediment and recharge groundwater",
      steps: [
        s(
          "Check dams trap sediment in gullies and allow water to infiltrate — recharging groundwater.",
          "Match the structure to its function.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-conserve-2",
      difficulty: "foundation",
      prompt: "Rainwater harvesting involves:",
      answer: {
        type: "mcq",
        options: [
          "Pumping groundwater",
          "Collecting runoff in tanks or ponds",
          "Desalinating seawater",
          "Building dams on rivers",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Collecting runoff in tanks or ponds",
      steps: [
        s(
          "Rainwater harvesting collects roof or ground runoff for storage and dry-season use.",
          "Match the practice to its method.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-conserve-3",
      difficulty: "standard",
      prompt: "State two structural methods of soil conservation.",
      answer: {
        type: "text",
        accepted: [
          "Terracing",
          "Contour bunds",
          "Check dams",
          "Water pans and dams",
        ],
      },
      finalAnswer:
        "Any two: terracing, contour bunds, check dams, water pans/dams.",
      steps: [
        s(
          "Terraces and bunds physically modify slopes to slow runoff and trap soil.",
          "Structural methods change the land.",
          "A1",
        ),
        s(
          "Check dams and water pans store water and trap sediment.",
          "Water-holding structures conserve resources.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-conserve-4",
      difficulty: "standard",
      prompt: "Explain why conservation measures must be maintained.",
      answer: {
        type: "text",
        accepted: [
          "Neglected structures fail and worsen erosion",
          "Terraces need repair after heavy rains",
          "Check dams need desilting",
          "Vegetation needs protection to survive",
        ],
      },
      finalAnswer:
        "Unmaintained structures fail — terraces collapse, dams silt up — and can cause worse erosion than before.",
      steps: [
        s(
          "Terraces and dams need regular repair and desilting to function.",
          "Structures degrade without maintenance.",
          "A1",
        ),
        s(
          "Failed structures can channel water and worsen erosion.",
          "Neglect turns protection into hazard.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm produce handling and storage                                   */
/* ------------------------------------------------------------------ */

const produceHandling = makeConcept({
  slug: "farm-produce-handling-and-storage",
  title: "Farm produce handling and storage",
  summary:
    "Describe harvesting, handling, storage and preservation of farm produce.",
  lesson: {
    objectives: [
      "Describe proper harvesting and handling practices",
      "Explain methods of storing farm produce",
      "Describe methods of preserving produce",
    ],
    explanation: [
      "Proper harvesting and handling minimise damage and loss. Harvest at the right stage of maturity — too early reduces yield, too late reduces quality. Handle gently to avoid bruising; sort and grade by quality; use clean containers; and transport quickly to market or storage. Rough handling causes bruising, rot and reduced market value.",
      "Storage protects produce between harvest and sale. Methods include traditional granaries (raised, ventilated structures for grains), modern silos (metal or concrete for bulk grain), refrigeration (for perishables), and simple structures like cribs and barns. Good storage requires dryness, ventilation, pest control and protection from rodents and moisture.",
      "Preservation extends shelf life: drying (removing moisture — grains, fruits, vegetables), smoking (fish, meat), salting (meat, fish), canning (fruits, vegetables), freezing and pickling. Each method suits different produce. Preservation reduces post-harvest losses, allows sale when prices are high, and provides food security.",
    ],
    keyFacts: [
      {
        title: "Post-harvest loss",
        statement:
          "Produce lost between harvest and consumption — up to 40% in developing countries.",
      },
      {
        title: "Granary/silo",
        statement:
          "Structures for storing grain — raised and ventilated to prevent pests and moisture.",
      },
      {
        title: "Drying",
        statement:
          "Removing moisture to preserve produce — grains, fruits, vegetables.",
      },
    ],
    workedExample: {
      problem:
        "A farmer harvests tomatoes but cannot sell them all immediately. Suggest two ways to reduce loss.",
      steps: [
        "Store in a cool, ventilated place to slow ripening.",
        "Process — make sauce, dry or pickle — to preserve surplus.",
      ],
      answer:
        "Store properly and/or process (sauce, drying, pickling) to preserve surplus.",
    },
    commonMistakes: [
      "Harvesting too late or too early — affects yield and quality",
      "Storing produce in damp conditions — promotes mould and rot",
      "Ignoring pests in storage — weevils and rodents destroy grain",
    ],
    realLifeLink:
      "Kenya's dairy industry depends on cold storage — milk must be chilled within hours of milking to prevent spoilage.",
  },
  principles: [
    {
      kind: "definition",
      title: "Post-harvest loss",
      statement:
        "Produce lost between harvest and consumption due to damage, spoilage or pests.",
    },
    {
      kind: "principle",
      title: "Preservation",
      statement:
        "Removing moisture, heat or adding preservatives extends produce shelf life.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f4-agri-storage-1",
      difficulty: "foundation",
      prompt: "The main cause of post-harvest loss in Kenya is:",
      answer: {
        type: "mcq",
        options: [
          "Overproduction",
          "Poor handling, storage and pests",
          "Low prices",
          "Too much rain",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Poor handling, storage and pests",
      steps: [
        s(
          "Post-harvest losses come from rough handling, poor storage, pests and spoilage.",
          "Match the cause to the loss.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-storage-2",
      difficulty: "foundation",
      prompt: "A granary is used to store:",
      answer: {
        type: "mcq",
        options: ["Milk", "Grain", "Vegetables", "Meat"],
        correctIndex: 1,
      },
      finalAnswer: "Grain",
      steps: [
        s(
          "Granaries are raised, ventilated structures for storing grain safely.",
          "Match the structure to its produce.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-storage-3",
      difficulty: "standard",
      prompt: "State two methods of preserving farm produce.",
      answer: {
        type: "text",
        accepted: [
          "Drying",
          "Smoking",
          "Canning",
          "Freezing",
          "Salting/pickling",
        ],
      },
      finalAnswer:
        "Any two: drying, smoking, canning, freezing, salting/pickling.",
      steps: [
        s(
          "Drying removes moisture — suitable for grains, fruits and vegetables.",
          "Dehydration preserves produce.",
          "A1",
        ),
        s(
          "Smoking, canning, freezing and salting also extend shelf life.",
          "Other preservation methods.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f4-agri-storage-4",
      difficulty: "standard",
      prompt: "Explain why proper storage is important for farmers.",
      answer: {
        type: "text",
        accepted: [
          "Reduces post-harvest losses",
          "Allows sale when prices are high",
          "Provides food security between seasons",
          "Protects produce from pests and weather",
        ],
      },
      finalAnswer:
        "Storage reduces losses, allows selling at better prices and provides food between harvests.",
      steps: [
        s(
          "Proper storage prevents spoilage — reducing the up-to-40% losses.",
          "Storage protects the harvest.",
          "A1",
        ),
        s(
          "Storing lets farmers wait for better prices and eat between harvests.",
          "Storage creates marketing flexibility.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseAgricF4: GradeSeed = {
  subject: "kcse-agricultural-science",
  grade: 4,
  strands: [
    {
      slug: "farm-economics",
      title: "Farm Economics",
      subStrands: [
        {
          slug: "farm-economics-and-enterprise-budgeting",
          title: "Farm economics and enterprise budgeting",
          description: "Costs, returns, gross margin and enterprise budgets.",
          concepts: [farmEconomics],
        },
      ],
    },
    {
      slug: "farm-technology",
      title: "Farm Technology",
      subStrands: [
        {
          slug: "farm-mechanisation",
          title: "Farm mechanisation",
          description: "Machinery, mechanisation levels and appropriate use.",
          concepts: [mechanisation],
        },
      ],
    },
    {
      slug: "resource-conservation",
      title: "Resource Conservation",
      subStrands: [
        {
          slug: "soil-and-water-conservation",
          title: "Soil and water conservation",
          description:
            "Terraces, check dams, rainwater harvesting and conservation practice.",
          concepts: [soilWaterConservation],
        },
      ],
    },
    {
      slug: "produce-management",
      title: "Produce Management",
      subStrands: [
        {
          slug: "farm-produce-handling-and-storage",
          title: "Farm produce handling and storage",
          description:
            "Harvesting, storage, preservation and reducing post-harvest loss.",
          concepts: [produceHandling],
        },
      ],
    },
    ...kcseAgriF4Extra,
  ],
};
