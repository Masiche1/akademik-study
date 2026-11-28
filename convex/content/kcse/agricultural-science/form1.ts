import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseAgriF1Extra } from "./form1_extra.ts";

/* KCSE Form 1 Agricultural Science — old 8-4-4 syllabus.
 * Covers: the farm and farming systems, soil formation and
 * properties, soil erosion and conservation, factors of crop
 * production, and farm animals. */

/* ------------------------------------------------------------------ */
/* The farm and farming systems                                        */
/* ------------------------------------------------------------------ */

const farmSystems = makeConcept({
  slug: "the-farm-and-farming-systems",
  title: "The farm and farming systems",
  summary:
    "Define agriculture and farming, distinguish farming systems and identify the main features of a farm.",
  lesson: {
    objectives: [
      "Define agriculture, farming and agribusiness",
      "Distinguish subsistence, commercial and mixed farming",
      "Describe the main parts of a farm",
    ],
    explanation: [
      "Agriculture is the science and practice of cultivating land, growing crops and rearing animals for food, fibre and other useful products. Farming is the activity itself: growing crops or keeping animals. Agribusiness is the wider commercial activity around farming — processing, transport, marketing and supplying farm inputs.",
      "Farming systems differ by purpose and scale. Subsistence farming produces only enough food for the farmer's family, often on small plots with simple tools. Commercial farming grows crops or rears animals for sale, usually on larger farms with improved inputs. Mixed farming combines crops and livestock on the same farm, so manure and crop residues feed both enterprises.",
      "A farm is any piece of land used for agriculture. Its main parts include the homestead (house and yard), fields or plots for crops, structures such as barns and stores, water sources, and access routes. A good farm layout places buildings near water and on high, well-drained ground, keeps livestock away from crops, and provides clear paths for machines and animals.",
    ],
    keyFacts: [
      {
        title: "Agriculture",
        statement:
          "The science and practice of cultivating crops and rearing animals for useful products.",
      },
      {
        title: "Subsistence farming",
        statement:
          "Farming mainly to feed the farmer's family, usually small-scale and low-input.",
      },
      {
        title: "Mixed farming",
        statement:
          "Crops and livestock kept together on one farm so each enterprise supports the other.",
      },
    ],
    workedExample: {
      problem:
        "A farmer grows maize and keeps dairy cows on the same five-acre shamba. Identify the type of farming system and give one advantage.",
      steps: [
        "The farm combines crop production and livestock keeping.",
        "Producing crops and animals together on one holding is mixed farming.",
        "An advantage is that cattle manure fertilises the maize while crop residues and pasture feed the cows.",
      ],
      answer:
        "It is mixed farming; the advantage is that manure and residues benefit both the crops and the animals.",
    },
    commonMistakes: [
      "Confusing agriculture (the science) with farming (the practice)",
      "Thinking mixed farming means growing many crops — it means crops plus livestock",
      "Placing the homestead in a waterlogged area — buildings need high, drained ground",
    ],
    realLifeLink:
      "Most Kenyan smallholders practise mixed subsistence farming, growing maize and beans while keeping a few goats or chickens.",
  },
  principles: [
    {
      kind: "definition",
      title: "Agriculture",
      statement:
        "The science and practice of cultivating crops and rearing animals for food, fibre and other useful products.",
    },
    {
      kind: "definition",
      title: "Mixed farming",
      statement:
        "A system combining crop production and livestock keeping on the same farm.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-farm-1",
      difficulty: "foundation",
      prompt: "Which of the following best defines agriculture?",
      answer: {
        type: "mcq",
        options: [
          "The keeping of animals only",
          "The science and practice of growing crops and rearing animals",
          "The selling of farm produce in markets",
          "The construction of farm buildings",
        ],
        correctIndex: 1,
      },
      finalAnswer:
        "The science and practice of growing crops and rearing animals",
      steps: [
        s(
          "Agriculture covers both crop production and animal production for useful products.",
          "Select the option that includes both crops and animals.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-farm-2",
      difficulty: "foundation",
      prompt:
        "A farmer in Trans Nzoia grows wheat and keeps no animals. The main type of farming is:",
      answer: {
        type: "mcq",
        options: [
          "Subsistence",
          "Mixed",
          "Commercial crop farming",
          "Pastoralism",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Commercial crop farming",
      steps: [
        s(
          "Wheat grown for sale on a large scale is commercial crop farming; no livestock are kept, so it is not mixed.",
          "Match the enterprise (crops only) and scale (large-scale, sale) to the system.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-farm-3",
      difficulty: "standard",
      prompt: "State two advantages of mixed farming over growing crops alone.",
      answer: {
        type: "text",
        accepted: [
          "Manure from livestock fertilises crops",
          "Crop residues and pasture feed the animals",
          "Income is spread across two enterprises",
          "Risk is reduced if one enterprise fails",
        ],
      },
      finalAnswer:
        "Any two: manure fertilises crops; residues/pasture feed animals; spread of income; reduced risk.",
      steps: [
        s(
          "Livestock produce manure, a natural fertiliser for crops.",
          "This is a direct benefit of keeping animals with crops.",
          "A1",
        ),
        s(
          "Crop residues such as maize stalks and grass provide feed for animals.",
          "The two enterprises support each other.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-farm-4",
      difficulty: "standard",
      prompt:
        "List three parts of a farm that a farmer must plan before planting.",
      answer: {
        type: "text",
        accepted: [
          "Homestead",
          "Fields or crop plots",
          "Livestock structures",
          "Water source",
          "Access routes",
          "Storage facilities",
        ],
      },
      finalAnswer:
        "Any three: homestead, crop fields/plots, livestock structures, water source, access routes, storage.",
      steps: [
        s(
          "A farm layout includes the homestead, crop fields, animal structures, water source and access routes.",
          "Each is a distinct part that must be sited carefully.",
          "A1",
        ),
        s(
          "Storage for produce and farm inputs is also planned.",
          "Produce must be kept safe from pests and weather.",
          "A1",
        ),
        s(
          "Water source must be accessible to both crops and animals.",
          "Water is essential for all farm operations.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Soil formation and profile                                           */
/* ------------------------------------------------------------------ */

const soilFormation = makeConcept({
  slug: "soil-formation-and-profile",
  title: "Soil formation and profile",
  summary:
    "Describe how soil forms from parent rock and identify the layers (horizons) of a soil profile.",
  lesson: {
    objectives: [
      "Explain how soil forms from parent material",
      "Name the horizons of a soil profile and their properties",
      "Relate soil formation to climate and organisms",
    ],
    explanation: [
      "Soil forms when parent rock is broken down into particles by weathering. Physical weathering includes heating and cooling, freezing and thawing, and the action of roots and burrowing animals. Chemical weathering includes the action of rainwater, which dissolves minerals, and oxidation, which rusts iron-bearing rocks. Organic matter from dead plants and animals is mixed in over time.",
      "Weathering is accelerated in hot, wet climates and slowed in cold, dry ones. Organisms such as earthworms, bacteria and plant roots mix the particles and add humus. The result after many years is a soil profile: a vertical section showing distinct layers called horizons.",
      "The topsoil or A horizon is dark, rich in humus and most fertile. Below it the subsoil or B horizon is lighter, with leached minerals and clay. The parent material or C horizon is partly weathered rock, and the bedrock is the unweathered rock beneath. Topsoil depth varies — soils in cool climates and steep slopes have thin topsoil.",
    ],
    keyFacts: [
      {
        title: "Weathering",
        statement:
          "Breakdown of parent rock into soil particles by physical and chemical agents.",
      },
      {
        title: "Topsoil (A horizon)",
        statement:
          "The dark, humus-rich, most fertile layer where most roots grow.",
      },
      {
        title: "Bedrock",
        statement:
          "The unweathered rock layer at the bottom of a soil profile.",
      },
    ],
    workedExample: {
      problem:
        "A soil profile shows: dark humus-rich layer, then a pale clayey layer, then weathered rock fragments, then solid rock. Name each layer.",
      steps: [
        "The dark humus-rich layer is the topsoil (A horizon).",
        "The pale clayey layer is the subsoil (B horizon).",
        "The weathered rock fragments are the parent material (C horizon) and the solid rock is the bedrock.",
      ],
      answer: "Topsoil (A), subsoil (B), parent material (C), bedrock.",
    },
    commonMistakes: [
      "Thinking soil is made only of rock particles — humus and organisms are essential",
      "Believing subsoil is more fertile than topsoil — topsoil is the fertile layer",
      "Assuming soil forms quickly — profile development takes hundreds to thousands of years",
    ],
    realLifeLink:
      "Kenya's volcanic highlands have deep, fertile soils formed over thousands of years, which is why they are the country's food basket.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soil profile",
      statement:
        "A vertical section through soil showing its distinct layers or horizons.",
    },
    {
      kind: "principle",
      title: "Weathering",
      statement:
        "Soil forms when parent rock is broken down physically and chemically into particles.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-soil-1",
      difficulty: "foundation",
      prompt: "Which horizon of a soil profile is the most fertile?",
      answer: {
        type: "mcq",
        options: [
          "Bedrock",
          "Parent material (C horizon)",
          "Topsoil (A horizon)",
          "Subsoil (B horizon)",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Topsoil (A horizon)",
      steps: [
        s(
          "Topsoil is dark, humus-rich and contains most of the nutrients and roots.",
          "Fertility is highest where humus and nutrients concentrate.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-soil-2",
      difficulty: "foundation",
      prompt: "Which of the following is a chemical agent of weathering?",
      answer: {
        type: "mcq",
        options: [
          "Freezing and thawing",
          "Plant roots",
          "Dissolving by rainwater",
          "Burrowing animals",
        ],
        correctIndex: 2,
      },
      finalAnswer: "Dissolving by rainwater",
      steps: [
        s(
          "Rainwater dissolves minerals from rocks — a chemical weathering process.",
          "Freezing, roots and burrowing animals are physical agents.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-soil-3",
      difficulty: "standard",
      prompt:
        "Name the four horizons of a soil profile from the surface downwards.",
      answer: {
        type: "text",
        accepted: [
          "Topsoil (A), subsoil (B), parent material (C), bedrock",
          "A horizon, B horizon, C horizon, bedrock",
          "Topsoil, subsoil, parent rock, bedrock",
        ],
      },
      finalAnswer:
        "Topsoil (A horizon), subsoil (B horizon), parent material (C horizon), bedrock.",
      steps: [
        s(
          "From the surface: topsoil (A), then subsoil (B), then parent material (C), then bedrock.",
          "Order them by depth in the profile.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-soil-4",
      difficulty: "standard",
      prompt: "Explain how climate affects the rate of soil formation.",
      answer: {
        type: "text",
        accepted: [
          "Hot wet climates speed weathering",
          "Cold dry climates slow weathering",
          "Warm moist conditions accelerate chemical and physical breakdown",
          "Freezing climates weather rock through ice expansion",
        ],
      },
      finalAnswer:
        "Hot, wet climates speed up weathering and soil formation; cold, dry climates slow it down.",
      steps: [
        s(
          "Weathering agents — heat, water, freeze-thaw — act faster in hot, moist conditions.",
          "More energy and water mean faster breakdown of rock.",
          "A1",
        ),
        s(
          "In cold, dry climates there is little water and little biological activity.",
          "Weathering is slow, so soils develop very slowly.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Physical and chemical properties of soil                            */
/* ------------------------------------------------------------------ */

const soilProperties = makeConcept({
  slug: "physical-and-chemical-properties-of-soil",
  title: "Physical and chemical properties of soil",
  summary:
    "Describe soil texture, structure, porosity and pH, and explain how they affect plant growth.",
  lesson: {
    objectives: [
      "Distinguish sand, silt, clay and loam by texture",
      "Explain soil structure, porosity and drainage",
      "Relate soil pH to plant nutrient availability",
    ],
    explanation: [
      "Soil texture refers to the proportions of sand, silt and clay particles. Sandy soil has large particles with big pores: it drains quickly, warms fast but holds little water or nutrients. Clay soil has tiny particles with small pores: it holds water and nutrients well but drains slowly and becomes hard when dry. Silt is intermediate. Loam — a balanced mixture of sand, silt and clay — is the most fertile texture for most crops.",
      "Soil structure is how particles are arranged into crumbs or peds. Good structure creates pore spaces that let air and water move and give roots room to grow. Porosity is the proportion of soil volume that is pore space — clay soils are highly porous but pores are small, while sandy soils have fewer but larger pores. Well-structured soil drains well yet retains enough water.",
      "Soil pH measures acidity or alkalinity on a scale of 0–14; 7 is neutral. Most crops grow best at pH 6–7. In very acid soils (pH below 5.5) aluminium becomes soluble and toxic, and phosphorus is locked up. In alkaline soils (above 8) iron and other minerals become unavailable. Farmers test pH and correct it — lime raises pH, sulphur or organic matter lowers it.",
    ],
    keyFacts: [
      {
        title: "Loam",
        statement:
          "A balanced mixture of sand, silt and clay; the best texture for most crops.",
      },
      {
        title: "Soil pH",
        statement:
          "Measure of acidity/alkalinity; most crops grow best at pH 6–7.",
      },
      {
        title: "Porosity",
        statement:
          "The proportion of soil volume occupied by pore spaces for air and water.",
      },
    ],
    workedExample: {
      problem:
        "A soil test shows pH 5.0. A farmer wants to grow maize, which prefers pH 6–7. What should the farmer do?",
      steps: [
        "pH 5.0 is too acidic for maize.",
        "Lime (calcium carbonate) neutralises acid and raises pH.",
        "Adding lime will bring the soil towards the optimum range.",
      ],
      answer:
        "Add lime (or another liming material) to raise the pH towards 6–7.",
    },
    commonMistakes: [
      "Thinking sandy soil is always bad — it is ideal for crops that dislike waterlogging",
      "Believing clay soil is infertile — it is fertile but needs drainage",
      "Adding lime to alkaline soil — lime raises pH; acid soils need it, alkaline soils need sulphur",
    ],
    realLifeLink:
      "Kenyan tea estates maintain soil pH around 5.5 because tea prefers slightly acidic soil — liming is unnecessary there.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soil texture",
      statement:
        "The relative proportions of sand, silt and clay particles in soil.",
    },
    {
      kind: "property",
      title: "Optimal pH",
      statement:
        "Most crops grow best in soil of pH 6–7; extremes lock up nutrients.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-prop-1",
      difficulty: "foundation",
      prompt: "Which soil texture drains most quickly?",
      answer: {
        type: "mcq",
        options: ["Clay", "Silt", "Sand", "Loam"],
        correctIndex: 2,
      },
      finalAnswer: "Sand",
      steps: [
        s(
          "Sandy soil has large particles and large pores, so water drains rapidly.",
          "Match texture to drainage: sand drains fastest.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-prop-2",
      difficulty: "foundation",
      prompt: "Soil pH of 7 means the soil is:",
      answer: {
        type: "mcq",
        options: ["Acidic", "Neutral", "Alkaline", "Saline"],
        correctIndex: 1,
      },
      finalAnswer: "Neutral",
      steps: [
        s(
          "pH 7 on the 0–14 scale is neutral; below 7 acidic, above 7 alkaline.",
          "Recall the pH scale reference point.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-prop-3",
      difficulty: "standard",
      prompt: "Compare the water-holding capacity of sandy soil and clay soil.",
      answer: {
        type: "text",
        accepted: [
          "Clay holds more water",
          "Sand drains freely and holds little water",
          "Clay soil retains more moisture due to small pores",
        ],
      },
      finalAnswer:
        "Clay soil holds more water; sandy soil drains quickly and holds little.",
      steps: [
        s(
          "Clay has tiny particles and small pores that hold water tightly.",
          "Small pores retain water against drainage.",
          "A1",
        ),
        s(
          "Sand has large pores, so water moves through and drains away.",
          "Large pores give rapid drainage.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-prop-4",
      difficulty: "standard",
      prompt:
        "A soil has pH 8.5. State two problems this may cause for crops and one remedy.",
      answer: {
        type: "text",
        accepted: [
          "Iron and other nutrients become unavailable",
          "Phosphorus is locked up",
          "Add sulphur or acidic organic matter",
          "Some crops cannot tolerate alkalinity",
        ],
      },
      finalAnswer:
        "High pH locks up iron/phosphorus; remedy: add sulphur or acidic organic matter to lower pH.",
      steps: [
        s(
          "At pH above 8 the soil is strongly alkaline and minerals such as iron become unavailable to plants.",
          "Extreme pH affects nutrient availability.",
          "A1",
        ),
        s(
          "Sulphur or acidic organic matter lowers the pH towards neutral.",
          "Use an acidifying amendment, not lime.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Soil erosion and conservation                                        */
/* ------------------------------------------------------------------ */

const erosionConservation = makeConcept({
  slug: "soil-erosion-and-conservation",
  title: "Soil erosion and conservation",
  summary:
    "Identify agents of soil erosion and describe methods of conserving soil on the farm.",
  lesson: {
    objectives: [
      "Distinguish water, wind and tillage erosion",
      "Explain the effects of soil erosion on fertility",
      "Describe conservation methods including terracing and cover crops",
    ],
    explanation: [
      "Soil erosion is the wearing away and movement of the topsoil. Water erosion occurs when rain splash and runoff carry soil downhill — worst on bare, sloping land. Wind erosion lifts dry, loose soil in arid areas. Tillage erosion moves soil downhill during ploughing, especially on slopes ploughed up and down.",
      "Erosion removes the fertile topsoil, leaving subsoil that is less productive. It silts rivers, reduces water storage and can bury crops. The loss is permanent on human timescales — soil forms far more slowly than it erodes.",
      "Conservation methods include: terracing — cutting level steps into slopes so runoff is slowed and trapped; contour ploughing and contour planting — working across the slope so furrows trap water; cover cropping and mulching — keeping soil covered to absorb raindrop energy; crop rotation and agroforestry — trees and deep-rooted plants bind soil; strip cropping — alternating strips of erosion-prone and protective crops.",
    ],
    keyFacts: [
      {
        title: "Water erosion",
        statement:
          "Removal of topsoil by rain splash and runoff, worst on bare slopes.",
      },
      {
        title: "Terracing",
        statement:
          "Level steps cut into a slope that slow runoff and trap soil.",
      },
      {
        title: "Cover crop",
        statement:
          "A crop grown to protect and improve soil rather than for harvest.",
      },
    ],
    workedExample: {
      problem:
        "A farmer on a steep slope loses topsoil every rainy season. Suggest two conservation measures.",
      steps: [
        "The slope causes water erosion of bare topsoil.",
        "Terracing cuts level steps that slow runoff and trap soil.",
        "Contour planting or a cover crop keeps soil covered and binds it.",
      ],
      answer: "Terracing plus contour planting/cover cropping.",
    },
    commonMistakes: [
      "Thinking erosion only happens in deserts — water erosion is the biggest problem on farms",
      "Believing fertiliser replaces eroded soil — nutrients wash away with the soil",
      "Ploughing up and down slopes — this causes tillage erosion",
    ],
    realLifeLink:
      "Kenya's tea and coffee zones on the Kericho and Aberdare slopes use terracing and mulching to protect their valuable topsoil.",
  },
  principles: [
    {
      kind: "definition",
      title: "Soil erosion",
      statement:
        "The wearing away and transport of soil, mainly by water, wind or tillage.",
    },
    {
      kind: "principle",
      title: "Conservation",
      statement:
        "Protecting topsoil by covering it, slowing runoff and binding it with roots.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-erosion-1",
      difficulty: "foundation",
      prompt:
        "Which agent causes the most soil erosion on cultivated land in Kenya?",
      answer: {
        type: "mcq",
        options: ["Wind", "Water", "Glaciers", "Earthquakes"],
        correctIndex: 1,
      },
      finalAnswer: "Water",
      steps: [
        s(
          "Rain splash and runoff carry topsoil downhill on bare, sloping farmland.",
          "Water is the dominant erosion agent in Kenya's agricultural areas.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-erosion-2",
      difficulty: "foundation",
      prompt: "Terracing is mainly used to control:",
      answer: {
        type: "mcq",
        options: [
          "Wind erosion",
          "Water erosion on slopes",
          "Soil acidity",
          "Pest attack",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Water erosion on slopes",
      steps: [
        s(
          "Level terraces slow runoff and trap soil on steep slopes.",
          "Match the method to the agent it controls.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-erosion-3",
      difficulty: "standard",
      prompt: "State two effects of soil erosion on crop production.",
      answer: {
        type: "text",
        accepted: [
          "Loss of fertile topsoil",
          "Reduced soil depth for roots",
          "Siltation of rivers and dams",
          "Lower yields and nutrient loss",
        ],
      },
      finalAnswer:
        "Any two: loss of fertile topsoil; reduced rooting depth; siltation of water bodies; lower yields.",
      steps: [
        s(
          "Erosion removes topsoil — the most fertile layer — reducing nutrients and rooting depth.",
          "The productive layer is what is lost.",
          "A1",
        ),
        s(
          "Washed soil silts rivers, dams and lower-lying fields.",
          "Sediment affects water bodies and farmland.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-erosion-4",
      difficulty: "standard",
      prompt: "Explain how contour ploughing conserves soil.",
      answer: {
        type: "text",
        accepted: [
          "Furrows run across the slope not up and down",
          "Runoff is slowed and trapped in furrows",
          "Soil is not carried straight downhill",
        ],
      },
      finalAnswer:
        "Furrows across the slope slow runoff and trap soil instead of letting it wash downhill.",
      steps: [
        s(
          "Ploughing along contour lines creates ridges across the slope.",
          "The ridges intercept water flowing downhill.",
          "A1",
        ),
        s(
          "Runoff is slowed and soil settles in the furrows.",
          "Slowing water prevents it carrying soil away.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Factors of crop production                                          */
/* ------------------------------------------------------------------ */

const cropFactors = makeConcept({
  slug: "factors-of-crop-production",
  title: "Factors of crop production",
  summary:
    "Identify the natural and artificial factors that determine crop growth and yield.",
  lesson: {
    objectives: [
      "List natural factors affecting crop growth",
      "List artificial factors a farmer can control",
      "Explain how each factor influences yield",
    ],
    explanation: [
      "Natural factors are set by the environment. Climate determines temperature, rainfall, sunlight and humidity — each crop has an optimum range; maize needs warmth and about 500–1200 mm of rain, while coffee needs a cooler, wetter climate. Soil provides nutrients, water and anchorage; poor soil limits yield however good the variety. Terrain affects drainage and erosion risk.",
      "Artificial factors are the inputs a farmer manages. These include variety — improved varieties give higher yields; seed quality; planting time and spacing; fertility through manure and fertiliser; weed, pest and disease control; and irrigation where rain is unreliable.",
      "Yield is the result of all factors together. A farmer cannot change the climate but can choose crops suited to it, improve soil, select improved varieties and manage pests. The limiting factor is the one in shortest supply — adding fertiliser to a field that lacks water will not raise yield much.",
    ],
    keyFacts: [
      {
        title: "Natural factors",
        statement:
          "Climate, soil, terrain and topography — set by the environment.",
      },
      {
        title: "Artificial factors",
        statement:
          "Variety, seed, planting, fertility, pest control, irrigation — managed by the farmer.",
      },
      {
        title: "Limiting factor",
        statement: "The factor in shortest supply that restricts yield.",
      },
    ],
    workedExample: {
      problem:
        "A farmer in a dry area plants maize but gets poor yields even with fertiliser. Give a likely explanation.",
      steps: [
        "Maize needs reliable moisture through the season.",
        "The dry climate is the limiting factor.",
        "Extra fertiliser cannot compensate for lack of water.",
      ],
      answer:
        "Water is the limiting factor; fertiliser alone cannot overcome drought.",
    },
    commonMistakes: [
      "Thinking fertiliser fixes all yield problems — water and climate still limit",
      "Planting a crop outside its climate range",
      "Ignoring weed competition — weeds steal water and nutrients",
    ],
    realLifeLink:
      "Kenyan farmers in arid counties are advised to plant drought-tolerant crops such as sorghum and millet rather than maize.",
  },
  principles: [
    {
      kind: "principle",
      title: "Limiting factor",
      statement:
        "Yield is restricted by whichever essential factor is in shortest supply.",
    },
    {
      kind: "definition",
      title: "Artificial factors",
      statement:
        "Inputs the farmer controls: variety, seed, planting, fertility, pest control, irrigation.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-crop-1",
      difficulty: "foundation",
      prompt: "Which of the following is a natural factor of crop production?",
      answer: {
        type: "mcq",
        options: ["Variety", "Irrigation", "Climate", "Fertiliser"],
        correctIndex: 2,
      },
      finalAnswer: "Climate",
      steps: [
        s(
          "Climate — temperature, rainfall, sunlight — is set by nature, not the farmer.",
          "The other options are inputs the farmer manages.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-crop-2",
      difficulty: "foundation",
      prompt:
        "An improved crop variety differs from a local variety mainly by:",
      answer: {
        type: "mcq",
        options: [
          "Being cheaper to plant",
          "Higher yield potential and disease resistance",
          "Needing less water",
          "Growing in any climate",
        ],
        correctIndex: 1,
      },
      finalAnswer: "Higher yield potential and disease resistance",
      steps: [
        s(
          "Improved varieties are bred for higher yield, better quality and resistance to pests and diseases.",
          "Select the option describing genetic improvement.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-crop-3",
      difficulty: "standard",
      prompt:
        "State two artificial factors that a farmer can control to increase yield.",
      answer: {
        type: "text",
        accepted: [
          "Use of improved variety",
          "Correct planting time and spacing",
          "Fertiliser and manure application",
          "Weed, pest and disease control",
          "Irrigation",
        ],
      },
      finalAnswer:
        "Any two: improved variety; planting time/spacing; fertiliser; pest control; irrigation.",
      steps: [
        s(
          "The farmer chooses the variety and planting arrangement.",
          "These are management decisions, not natural conditions.",
          "A1",
        ),
        s(
          "Fertiliser, pest control and irrigation are bought or applied inputs.",
          "Artificial factors are the inputs the farmer manages.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-crop-4",
      difficulty: "standard",
      prompt:
        "A crop fails to respond to fertiliser. Give two possible reasons.",
      answer: {
        type: "text",
        accepted: [
          "Water shortage (drought) is the limiting factor",
          "Wrong planting time or poor variety",
          "Severe pest or disease attack",
          "Soil too acidic or alkaline for the crop",
        ],
      },
      finalAnswer:
        "Any two: water shortage; wrong planting/variety; pests or disease; unsuitable soil pH.",
      steps: [
        s(
          "If another factor — water, pests, variety — is limiting, extra nutrients cannot raise yield.",
          "The limiting factor overrides fertiliser.",
          "A1",
        ),
        s(
          "Pest attack or disease can destroy the crop regardless of fertility.",
          "Biological factors limit yield independently.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Farm animals                                                        */
/* ------------------------------------------------------------------ */

const farmAnimals = makeConcept({
  slug: "farm-animals-classification-and-uses",
  title: "Farm animals: classification and uses",
  summary:
    "Classify farm animals, describe their major uses and match them to suitable agro-ecological zones.",
  lesson: {
    objectives: [
      "Classify farm animals as ruminants, monogastrics and poultry",
      "State the main products of each group",
      "Match livestock to suitable climate and feed zones",
    ],
    explanation: [
      "Ruminants are hoofed mammals with a four-chambered stomach — cattle, sheep and goats. They can eat roughage such as grass and crop residues because microbes in the rumen break down cellulose. Their products are milk, meat, hide and manure; goats also give hair for rope.",
      "Monogastrics have a single-chambered stomach and cannot digest much roughage — pigs and poultry such as chickens, ducks and turkeys. They need concentrated feeds. Poultry give eggs and meat; pigs give meat and manure.",
      "Matching animals to zones matters. Dairy cattle need good pasture and cool highlands. Zebu cattle and goats tolerate drier lowlands. Pigs and poultry need more intensive feed and housing. Overstocking degrades pasture and spreads disease, so carrying capacity must be respected.",
    ],
    keyFacts: [
      {
        title: "Ruminants",
        statement:
          "Cattle, sheep, goats — four-chambered stomach, eat roughage.",
      },
      {
        title: "Monogastrics",
        statement: "Pigs, poultry — single stomach, need concentrated feed.",
      },
      {
        title: "Carrying capacity",
        statement:
          "The number of animals a pasture can support without degradation.",
      },
    ],
    workedExample: {
      problem:
        "A farmer in dry Machakos wants to keep animals for both milk and manure. Suggest a suitable animal and reason.",
      steps: [
        "The area is dry with limited pasture.",
        "Goats tolerate dry conditions and poor browse better than cattle.",
        "Goats give milk, meat and manure — meeting both needs.",
      ],
      answer: "Goats — suited to dry areas, give milk, meat and manure.",
    },
    commonMistakes: [
      "Thinking all farm animals eat the same feed — ruminants eat roughage, monogastrics need concentrates",
      "Keeping too many animals on small pasture — overstocking degrades land",
      "Confusing poultry with ruminants — chickens have a gizzard, not a rumen",
    ],
    realLifeLink:
      "In Kenya's arid north, pastoralists keep goats and camels — hardy animals that thrive where cattle would starve.",
  },
  principles: [
    {
      kind: "definition",
      title: "Ruminant",
      statement:
        "A mammal with a four-chambered stomach that digests roughage by microbial fermentation.",
    },
    {
      kind: "property",
      title: "Carrying capacity",
      statement:
        "The maximum number of animals a piece of land can support sustainably.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-agri-animals-1",
      difficulty: "foundation",
      prompt: "Which group of animals has a four-chambered stomach?",
      answer: {
        type: "mcq",
        options: ["Poultry", "Pigs", "Ruminants", "Fish"],
        correctIndex: 2,
      },
      finalAnswer: "Ruminants",
      steps: [
        s(
          "Cattle, sheep and goats are ruminants with a four-chambered stomach for fermenting roughage.",
          "Match the digestive feature to the animal group.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-animals-2",
      difficulty: "foundation",
      prompt: "Which of the following is a monogastric farm animal?",
      answer: {
        type: "mcq",
        options: ["Goat", "Cow", "Chicken", "Sheep"],
        correctIndex: 2,
      },
      finalAnswer: "Chicken",
      steps: [
        s(
          "Poultry and pigs have a single-chambered stomach; chickens are poultry, a monogastric.",
          "Goats, cows and sheep are all ruminants.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-animals-3",
      difficulty: "standard",
      prompt: "State two advantages of keeping goats on a dry farm.",
      answer: {
        type: "text",
        accepted: [
          "Goats tolerate dry conditions and browse",
          "They need less pasture than cattle",
          "Provide milk, meat and manure",
          "Hardy and disease resistant",
        ],
      },
      finalAnswer:
        "Any two: tolerance of dry conditions; lower feed demand; milk, meat and manure; hardiness.",
      steps: [
        s(
          "Goats browse on shrubs and weeds that cattle ignore, suiting dry areas.",
          "Their feeding habit matches arid conditions.",
          "A1",
        ),
        s(
          "They are hardy, need little water and give multiple products.",
          "Suitability plus product range.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-agri-animals-4",
      difficulty: "standard",
      prompt: "Explain why overstocking a pasture is harmful.",
      answer: {
        type: "text",
        accepted: [
          "Grass is eaten faster than it regrows",
          "Soil is exposed and erodes",
          "Weeds invade and carrying capacity is exceeded",
          "Animals lose condition and spread disease",
        ],
      },
      finalAnswer:
        "Overstocking exceeds carrying capacity: pasture is overgrazed, soil exposed and eroded, weeds invade.",
      steps: [
        s(
          "Too many animals remove grass faster than it regrows.",
          "Regeneration cannot keep pace with grazing pressure.",
          "A1",
        ),
        s(
          "Bare soil erodes and weeds colonise the weakened sward.",
          "Loss of cover leads to degradation.",
          "A1",
        ),
      ],
    }),
  ],
});

export const kcseAgricF1: GradeSeed = {
  subject: "kcse-agricultural-science",
  grade: 1,
  strands: [
    {
      slug: "introduction-to-agriculture",
      title: "Introduction to Agriculture",
      subStrands: [
        {
          slug: "the-farm-and-farming-systems",
          title: "The farm and farming systems",
          description:
            "Agriculture, farming systems and farm layout under the old 8-4-4 syllabus.",
          concepts: [farmSystems],
        },
      ],
    },
    {
      slug: "soil-science",
      title: "Soil Science",
      subStrands: [
        {
          slug: "soil-formation",
          title: "Soil formation",
          description:
            "How soil forms from rock and the horizons of a soil profile.",
          concepts: [soilFormation],
        },
        {
          slug: "soil-properties",
          title: "Soil properties",
          description: "Texture, structure, porosity, drainage and pH.",
          concepts: [soilProperties],
        },
        {
          slug: "soil-erosion-and-conservation",
          title: "Soil erosion and conservation",
          description: "Agents of erosion and methods of conserving soil.",
          concepts: [erosionConservation],
        },
      ],
    },
    {
      slug: "crop-production",
      title: "Crop Production",
      subStrands: [
        {
          slug: "factors-of-crop-production",
          title: "Factors of crop production",
          description:
            "Natural and artificial factors determining crop growth and yield.",
          concepts: [cropFactors],
        },
      ],
    },
    {
      slug: "animal-production",
      title: "Animal Production",
      subStrands: [
        {
          slug: "farm-animals",
          title: "Farm animals",
          description:
            "Classification of livestock, their uses and suitable zones.",
          concepts: [farmAnimals],
        },
      ],
    },
    ...kcseAgriF1Extra,
  ],
};
