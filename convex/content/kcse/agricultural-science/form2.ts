import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseAgriF2Extra } from "./form2_extra.ts";

/* KCSE Form 2 Agricultural Science — old 8-4-4 syllabus.
 * Covers: crop husbandry (improvement, planting, pests),
 * animal husbandry (feeds, breeds, diseases), farm tools and
 * equipment, and farm records. */

/* ------------------------------------------------------------------ */
/* Crop husbandry                                                      */
/* ------------------------------------------------------------------ */

const cropHusbandry = makeConcept({
  slug: "crop-husbandry",
  title: "Crop husbandry",
  summary:
    "Describe crop improvement, planting practices and the control of weeds, pests and diseases.",
  lesson: {
    objectives: [
      "Explain crop improvement methods",
      "Describe correct planting practices",
      "Identify methods of weed, pest and disease control",
    ],
    explanation: [
      "Crop improvement produces varieties with higher yield, better quality, disease resistance and drought tolerance. Methods include selection — choosing the best plants each season; hybridisation — crossing two parents to combine desirable traits; and breeding for specific traits such as pest resistance or early maturity. Improved varieties must suit local conditions.",
      "Correct planting includes using certified seed, planting at the right depth and spacing, at the correct time for the rains, and at the recommended density. Proper spacing reduces competition for light, water and nutrients. Thinning removes weak seedlings so the strongest remain.",
      "Weeds compete with crops for water, nutrients and light; they are controlled by hand weeding, herbicides, mulching or cover crops. Pests — insects, mites, nematodes — are controlled by pesticides, biological control (natural enemies) or resistant varieties. Diseases — fungal, bacterial, viral — are controlled by fungicides, crop rotation, removing infected material and resistant varieties.",
    ],
    keyFacts: [
      {
        title: "Selection",
        statement:
          "Choosing the best plants each season to improve the crop over generations.",
      },
      {
        title: "Hybridisation",
        statement:
          "Crossing two varieties to combine desirable traits in offspring.",
      },
      {
        title: "Weed control",
        statement:
          "Hand weeding, herbicides, mulching and cover crops reduce competition.",
      },
    ],
    workedExample: {
      problem:
        "A maize farmer notices striga (witchweed) attacking the crop. Suggest two control methods.",
      steps: [
        "Striga is a parasitic weed that attaches to maize roots.",
        "Hand-pull striga before it flowers, or use resistant maize varieties.",
        "Crop rotation and keeping the field clean reduce striga seed bank.",
      ],
      answer:
        "Hand-pull striga before flowering, use resistant varieties, and rotate crops.",
    },
    commonMistakes: [
      "Planting too deep or too shallow — seeds need the right depth for emergence",
      "Ignoring weeds early — they compete most when crops are young",
      "Using the same pesticide repeatedly — pests develop resistance",
    ],
    realLifeLink:
      "Kenyan seed companies sell hybrid maize varieties such as H614D that resist striga and give higher yields.",
  },
  principles: [
    {
      kind: "principle",
      title: "Crop improvement",
      statement:
        "Selection and hybridisation produce varieties with better yield, quality and resistance.",
    },
    {
      kind: "principle",
      title: "Pest control",
      statement:
        "Pests, weeds and diseases are controlled by chemicals, biological methods and resistant varieties.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-agri-crop-1",
      difficulty: "foundation",
      prompt:
        "Which method of crop improvement involves crossing two different varieties?",
      answer: {
        type: "mcq",
        options: ["Selection", "Hybridisation", "Mutation", "Cloning"],
        correctIndex: 1,
      },
      finalAnswer: "Hybridisation",
      steps: [
        s(
          "Hybridisation crosses two parents to combine desirable traits; selection chooses the best individuals.",
          "Match the method to its description.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-crop-2",
      difficulty: "foundation",
      prompt: "Why is correct spacing important when planting crops?",
      answer: {
        type: "mcq",
        options: [
          "It makes the field look neat",
          "It reduces competition for light, water and nutrients",
          "It prevents all pests",
          "It speeds up harvesting",
        ],
        correctIndex: 1,
      },
      finalAnswer: "It reduces competition for light, water and nutrients",
      steps: [
        s(
          "Proper spacing gives each plant enough room for light, water and nutrients.",
          "Crowded plants compete and yield less.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-crop-3",
      difficulty: "standard",
      prompt: "State two methods of controlling weeds in a crop field.",
      answer: {
        type: "text",
        accepted: ["Hand weeding", "Herbicides", "Mulching", "Cover cropping"],
      },
      finalAnswer:
        "Any two: hand weeding, herbicides, mulching, cover cropping.",
      steps: [
        s(
          "Weeds are removed physically by hand or by herbicides.",
          "Mechanical and chemical control methods.",
          "A1",
        ),
        s(
          "Mulching and cover crops suppress weeds by shading and competition.",
          "Cultural control prevents weed growth.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-crop-4",
      difficulty: "standard",
      prompt: "Explain why crop rotation helps control pests and diseases.",
      answer: {
        type: "text",
        accepted: [
          "Different crops host different pests",
          "Rotation breaks the pest life cycle",
          "Prevents build-up of soil-borne diseases",
          "Improves soil fertility",
        ],
      },
      finalAnswer:
        "Rotation breaks pest/disease cycles by not growing the same crop — and its pests — repeatedly in the same field.",
      steps: [
        s(
          "Pests and diseases specific to one crop cannot survive on a different crop.",
          "Rotation removes their host.",
          "A1",
        ),
        s(
          "Soil-borne pathogens decline when their host is absent for a season.",
          "Breaking the cycle reduces infection.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Animal husbandry                                                    */
/* ------------------------------------------------------------------ */

const animalHusbandry = makeConcept({
  slug: "animal-husbandry",
  title: "Animal husbandry",
  summary: "Describe animal feeds, breeds and common diseases of farm animals.",
  lesson: {
    objectives: [
      "Classify animal feeds and describe balanced rations",
      "Distinguish breeds and their characteristics",
      "Identify common livestock diseases and control",
    ],
    explanation: [
      "Animal feeds are classified as concentrates (grains, proteins — high energy), roughages (grass, hay, silage — high fibre) and succulents (fresh pasture, roots). A balanced ration provides energy, protein, vitamins and minerals in the right proportions. Ruminants need mostly roughage; monogastrics need more concentrates.",
      "Breeds are varieties developed for specific traits. Exotic breeds like Friesian cattle and Boer goats give high milk/meat yields but need good feed and care. Indigenous breeds like Zebu cattle and indigenous chickens are hardy, disease-resistant and suited to local conditions but lower yielding. Crossbreeding combines hardiness with productivity.",
      "Common diseases include East Coast Fever (ticks), mastitis (udder infection), foot-and-mouth disease, anthrax and Newcastle disease in poultry. Control uses vaccination, dipping/spraying for ticks, quarantine of new animals, clean housing and good nutrition. Prevention through vaccination and hygiene is cheaper than treatment.",
    ],
    keyFacts: [
      {
        title: "Concentrates",
        statement:
          "High-energy feeds like grains and proteins — needed by monogastrics especially.",
      },
      {
        title: "Exotic vs indigenous",
        statement:
          "Exotics give high yields but need care; indigenous breeds are hardy but lower yielding.",
      },
      {
        title: "East Coast Fever",
        statement:
          "Tick-borne disease of cattle, controlled by dipping and vaccination.",
      },
    ],
    workedExample: {
      problem:
        "A farmer keeps Zebu cattle on dry rangeland. Should she switch to Friesian? Explain.",
      steps: [
        "Friesian gives more milk but needs good feed, housing and care.",
        "Zebu is hardy, disease-resistant and suited to dry conditions.",
        "The environment determines which breed is suitable.",
      ],
      answer:
        "Keep Zebu — it is suited to dry conditions; Friesian needs resources the farmer lacks.",
    },
    commonMistakes: [
      "Feeding ruminants only concentrates — they need roughage for rumen function",
      "Introducing new animals without quarantine — spreads disease",
      "Thinking indigenous breeds are inferior — they are adapted to local conditions",
    ],
    realLifeLink:
      "Kenya's dairy industry depends on Friesian and their crosses for milk, while beef production relies on Zebu and Boran breeds.",
  },
  principles: [
    {
      kind: "definition",
      title: "Balanced ration",
      statement:
        "Feed providing energy, protein, vitamins and minerals in correct proportions.",
    },
    {
      kind: "definition",
      title: "Breed",
      statement:
        "A variety of animal developed for specific traits like yield or hardiness.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-agri-animal-1",
      difficulty: "foundation",
      prompt: "Which feed is a roughage?",
      answer: {
        type: "mcq",
        options: ["Maize grains", "Hay", "Fish meal", "Cottonseed cake"],
        correctIndex: 1,
      },
      finalAnswer: "Hay",
      steps: [
        s(
          "Hay is dried grass — a roughage; the others are concentrates.",
          "Match feed to its class.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-animal-2",
      difficulty: "foundation",
      prompt: "Friesian cattle are known for:",
      answer: {
        type: "mcq",
        options: [
          "Disease resistance",
          "High milk yield",
          "Meat production",
          "Drought tolerance",
        ],
        correctIndex: 1,
      },
      finalAnswer: "High milk yield",
      steps: [
        s(
          "Friesian is an exotic dairy breed selected for high milk production.",
          "Match breed to its main product.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-animal-3",
      difficulty: "standard",
      prompt:
        "State two advantages of indigenous breeds like Zebu cattle over exotic breeds.",
      answer: {
        type: "text",
        accepted: [
          "Hardy and disease resistant",
          "Adapted to local climate and feed",
          "Need less expensive feed",
          "Lower maintenance costs",
        ],
      },
      finalAnswer:
        "Any two: hardiness; disease resistance; adaptation to local conditions; lower feed/maintenance needs.",
      steps: [
        s(
          "Indigenous breeds are adapted to local climate, feed and disease pressures.",
          "Adaptation gives them resilience.",
          "A1",
        ),
        s(
          "They need less expensive feed and care than exotic breeds.",
          "Lower input requirements suit smallholders.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-animal-4",
      difficulty: "standard",
      prompt:
        "Explain why new animals should be quarantined before joining the herd.",
      answer: {
        type: "text",
        accepted: [
          "To observe for diseases before mixing",
          "Prevent spread of infection to the herd",
          "Allow vaccination/treatment before introduction",
          "Check the animal's health status",
        ],
      },
      finalAnswer:
        "Quarantine isolates new animals so any disease is detected and treated before it spreads to the herd.",
      steps: [
        s(
          "New animals may carry diseases not yet showing symptoms.",
          "Subclinical infection can spread rapidly.",
          "A1",
        ),
        s(
          "Isolation allows observation, vaccination or treatment before mixing.",
          "Biosecurity protects the existing herd.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm tools and equipment                                            */
/* ------------------------------------------------------------------ */

const farmTools = makeConcept({
  slug: "farm-tools-and-equipment",
  title: "Farm tools and equipment",
  summary:
    "Identify hand tools, animal-drawn implements and machinery used on the farm.",
  lesson: {
    objectives: [
      "Name hand tools used in crop and animal production",
      "Describe animal-drawn implements and their uses",
      "Distinguish hand tools from farm machinery",
    ],
    explanation: [
      "Hand tools are operated by hand and include the jembe (digging and weeding), panga (cutting grass and clearing), rake (collecting hay), fork (handling manure), wheelbarrow (carrying loads), watering can and knapsack sprayer (applying chemicals). Each tool has a specific purpose; using the wrong tool wastes effort and damages crops.",
      "Animal-drawn implements are pulled by oxen or donkeys: the plough turns soil for planting, the harrow levels and breaks clods, the ridger makes ridges, the planter drops seed at the right depth and spacing, and the cart transports produce and manure. They are cheaper than tractors but slower and need healthy draft animals.",
      "Machinery includes tractors, harvesters, milking machines and irrigation equipment — faster and less labour-intensive but expensive to buy and maintain. The choice depends on farm size, capital and terrain. Most smallholders rely on hand tools and animal power; large farms use machinery.",
    ],
    keyFacts: [
      {
        title: "Jembe",
        statement:
          "The most important hand tool — used for digging, planting and weeding.",
      },
      {
        title: "Plough",
        statement:
          "Turns and loosens soil for planting; pulled by animals or tractor.",
      },
      {
        title: "Knapsack sprayer",
        statement: "Carries chemicals on the back for spraying crops.",
      },
    ],
    workedExample: {
      problem:
        "A farmer wants to clear a new field and plant maize. Which tools would he need for each task?",
      steps: [
        "Clearing: panga to cut grass and bushes.",
        "Soil preparation: jembe or plough to dig and loosen soil.",
        "Planting: planter or jembe; weeding later with jembe or herbicide.",
      ],
      answer:
        "Panga for clearing, jembe/plough for soil prep, planter/jembe for planting, jembe/herbicide for weeding.",
    },
    commonMistakes: [
      "Using a panga for digging — it is for cutting, not digging",
      "Ignoring tool maintenance — blunt tools waste effort and injure users",
      "Choosing machinery for a small farm — capital cost outweighs benefit",
    ],
    realLifeLink:
      "The jembe is so important in Kenya that it appears on the national coat of arms and in proverbs about hard work.",
  },
  principles: [
    {
      kind: "definition",
      title: "Hand tool",
      statement:
        "A tool operated by hand for farm tasks — jembe, panga, rake, sprayer.",
    },
    {
      kind: "definition",
      title: "Draft power",
      statement: "Animals (oxen, donkeys) or machines that pull implements.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-agri-tools-1",
      difficulty: "foundation",
      prompt: "Which tool is used for weeding crops?",
      answer: {
        type: "mcq",
        options: ["Panga", "Jembe", "Watering can", "Rake"],
        correctIndex: 1,
      },
      finalAnswer: "Jembe",
      steps: [
        s(
          "The jembe is the all-purpose hand tool for digging, planting and weeding.",
          "Match the tool to its main use.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-tools-2",
      difficulty: "foundation",
      prompt: "A knapsack sprayer is used for:",
      answer: {
        type: "mcq",
        options: [
          "Digging soil",
          "Applying pesticides and herbicides",
          "Transporting manure",
          "Milking cows",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Applying pesticides and herbicides",
      steps: [
        s(
          "The knapsack sprayer carries liquid chemicals sprayed onto crops.",
          "Match the tool to its purpose.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-tools-3",
      difficulty: "standard",
      prompt:
        "State two advantages of animal-drawn implements over hand tools.",
      answer: {
        type: "text",
        accepted: [
          "Cover larger areas faster",
          "Less labour required",
          "Cheaper than tractors",
          "Suitable for small and medium farms",
        ],
      },
      finalAnswer:
        "Any two: cover more area faster; less labour; cheaper than machinery; suited to small farms.",
      steps: [
        s(
          "Animal-drawn ploughs and planters work faster than hand tools over larger areas.",
          "Mechanisation by draft animals increases efficiency.",
          "A1",
        ),
        s(
          "They are cheaper to buy and maintain than tractors.",
          "Accessible to smallholders.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-tools-4",
      difficulty: "standard",
      prompt:
        "Explain why a smallholder farmer might choose hand tools over a tractor.",
      answer: {
        type: "text",
        accepted: [
          "Tractors are expensive to buy and maintain",
          "Small farms do not need the capacity",
          "Hand tools are cheaper and simpler",
          "Limited capital available",
        ],
      },
      finalAnswer:
        "Smallholders choose hand tools because tractors are too expensive and small farms don't need that capacity.",
      steps: [
        s(
          "Tractors cost a lot to buy, fuel and maintain — beyond smallholder budgets.",
          "Capital constraint drives the choice.",
          "A1",
        ),
        s(
          "Small farms are worked efficiently with hand tools and animal power.",
          "The right tool matches the farm scale.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm records and management                                         */
/* ------------------------------------------------------------------ */

const farmRecords = makeConcept({
  slug: "farm-records-and-management",
  title: "Farm records and management",
  summary:
    "Explain why farm records are kept and describe the main types of farm records.",
  lesson: {
    objectives: [
      "Explain the importance of farm records",
      "Describe the main types of farm records",
      "Use records to make farm management decisions",
    ],
    explanation: [
      "Farm records are written accounts of all farm activities — crops planted, inputs used, labour employed, animals kept, produce harvested and sold. They help the farmer know whether the farm is profitable, which enterprises perform best, and where losses occur.",
      "The main records include the farm diary or day book (daily activities), the input record (seeds, fertiliser, chemicals used), the stock record (animals and their products), the production record (yield per crop/enterprise) and the cash record (money received and spent). Together they form the basis of farm accounts.",
      "Records enable management decisions: which crop to expand, whether to keep a loss-making animal enterprise, when to sell produce for best prices, and whether to borrow money. Without records, decisions are guesswork. Even simple records — a notebook and receipts — are better than none.",
    ],
    keyFacts: [
      {
        title: "Farm diary",
        statement:
          "Daily record of all farm activities — work done, inputs used, animals treated.",
      },
      {
        title: "Production record",
        statement:
          "Yield per crop or enterprise — used to judge profitability.",
      },
      {
        title: "Cash record",
        statement:
          "Money received and spent — shows whether the farm makes a profit.",
      },
    ],
    workedExample: {
      problem:
        "A farmer keeps no records. His maize yields fall every year but he can't explain why. How would records help?",
      steps: [
        "Records would show inputs used, yields and costs each year.",
        "Comparing years would reveal declining yields and rising costs.",
        "The farmer could identify the cause — soil depletion, pests or wrong variety.",
      ],
      answer:
        "Records would track inputs, yields and costs to reveal the cause of declining yields.",
    },
    commonMistakes: [
      "Keeping records only at year-end — daily records are accurate and complete",
      "Recording only money — production and input records matter too",
      "Thinking records are only for large farms — smallholders benefit most",
    ],
    realLifeLink:
      "Kenya's tea factories require farmers to keep delivery records — they are paid per kilogram of green leaf delivered.",
  },
  principles: [
    {
      kind: "definition",
      title: "Farm record",
      statement:
        "A written account of farm activities, inputs, production and finance.",
    },
    {
      kind: "principle",
      title: "Record-based management",
      statement:
        "Farm decisions should be based on recorded data, not guesswork.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-agri-records-1",
      difficulty: "foundation",
      prompt: "Which record shows whether a farm is making a profit?",
      answer: {
        type: "mcq",
        options: ["Farm diary", "Stock record", "Cash record", "Input record"],
        correctIndex: 2,
      },
      finalAnswer: "Cash record",
      steps: [
        s(
          "The cash record tracks money received and spent — profit = income minus expenses.",
          "Match the record to what it shows.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-records-2",
      difficulty: "foundation",
      prompt: "A farm diary records:",
      answer: {
        type: "mcq",
        options: [
          "Only financial transactions",
          "Daily farm activities and work done",
          "Only animal births",
          "Only crop sales",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Daily farm activities and work done",
      steps: [
        s(
          "The farm diary records daily activities — work done, inputs applied, animals treated.",
          "Match the record to its content.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-records-3",
      difficulty: "standard",
      prompt: "State two benefits of keeping farm records.",
      answer: {
        type: "text",
        accepted: [
          "Know if farm is profitable",
          "Identify best-performing enterprises",
          "Plan for the next season",
          "Meet loan/tax requirements",
        ],
      },
      finalAnswer:
        "Any two: know profitability; identify best enterprises; plan ahead; meet loan/tax needs.",
      steps: [
        s(
          "Records show which enterprises earn money and which lose it.",
          "Performance comparison guides decisions.",
          "A1",
        ),
        s(
          "Records provide the information needed for planning and for loans or taxes.",
          "Management and external uses.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-agri-records-4",
      difficulty: "standard",
      prompt:
        "Explain how production records help a farmer decide which crop to expand.",
      answer: {
        type: "text",
        accepted: [
          "Records show yield per crop",
          "Compare yields and profits across crops",
          "Expand the most profitable crop",
          "Identify underperforming crops",
        ],
      },
      finalAnswer:
        "Production records show yield and profit per crop — the farmer expands the most profitable and drops the weakest.",
      steps: [
        s(
          "Production records give yield for each crop or enterprise.",
          "Yield data enables comparison.",
          "A1",
        ),
        s(
          "Combined with cost records, the farmer sees which crop earns most per unit.",
          "Profitability decides expansion.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseAgricF2: GradeSeed = {
  subject: "kcse-agricultural-science",
  grade: 2,
  strands: [
    {
      slug: "crop-production",
      title: "Crop Production",
      subStrands: [
        {
          slug: "crop-husbandry",
          title: "Crop husbandry",
          description:
            "Crop improvement, planting practices and pest/disease control.",
          concepts: [cropHusbandry],
        },
      ],
    },
    {
      slug: "animal-production",
      title: "Animal Production",
      subStrands: [
        {
          slug: "animal-husbandry",
          title: "Animal husbandry",
          description: "Feeds, breeds and disease control for farm animals.",
          concepts: [animalHusbandry],
        },
      ],
    },
    {
      slug: "farm-management",
      title: "Farm Management",
      subStrands: [
        {
          slug: "farm-tools-and-equipment",
          title: "Farm tools and equipment",
          description:
            "Hand tools, animal-drawn implements and farm machinery.",
          concepts: [farmTools],
        },
        {
          slug: "farm-records-and-management",
          title: "Farm records and management",
          description:
            "Why farm records are kept and how they guide decisions.",
          concepts: [farmRecords],
        },
      ],
    },
    ...kcseAgriF2Extra,
  ],
};
