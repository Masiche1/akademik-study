import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 10 Geography, Strand 3: Human and Economic Activities.
 * Sub-strands: Agriculture; Mining; Energy. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const farmingTable = table(
  ["Farming type", "Description", "Example in Kenya"],
  [
    [
      "Subsistence farming",
      "Growing food mainly for the family",
      "Maize and beans on small plots",
    ],
    [
      "Commercial farming",
      "Growing crops for sale",
      "Tea, coffee, horticulture for export",
    ],
    [
      "Mixed farming",
      "Crops and livestock together",
      "Dairy and maize in the highlands",
    ],
    [
      "Pastoralism",
      "Raising livestock as main activity",
      "Maasai cattle herding in the Rift Valley",
    ],
    [
      "Horticulture",
      "Growing fruits and vegetables for market",
      "Avocados and French beans for export",
    ],
  ],
  "Types of agriculture in Kenya",
);

const miningTable = table(
  ["Mineral", "Where found in Kenya", "Use"],
  [
    ["Soda ash (trona)", "Lake Magadi, Rift Valley", "Glass and detergents"],
    ["Fluorspar", "Kwale, Coast County", "Steel and aluminium production"],
    ["Limestone", "Widespread", "Cement manufacture"],
    [
      "Gold",
      "Small-scale mining in various counties",
      "Jewellery and reserves",
    ],
    ["Titanium sands", "Coast", "Aerospace and pigments"],
  ],
  "Mineral resources in Kenya",
);

const energyFlow = flow(
  "Energy sources in Kenya",
  [
    ["Renewable sources", "Hydropower, geothermal, solar, wind and biomass."],
    ["Non-renewable sources", "Petroleum, coal, natural gas — imported."],
    [
      "Geothermal power",
      "Kenya is a world leader in geothermal energy from the Rift Valley.",
    ],
    ["Challenges", "Reliance on hydro makes power vulnerable to drought."],
  ],
  {
    caption:
      "Kenya leads Africa in geothermal power but still relies partly on imported fuels.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Human and Economic Activities                               */
/* ------------------------------------------------------------------ */

export const humanEconomic: StrandSeed = {
  slug: "human-and-economic-activities",
  title: "Human and Economic Activities",
  subStrands: [
    {
      slug: "agriculture",
      title: "Agriculture",
      description:
        "Study the types of farming in Kenya, their distribution and their importance to the economy.",
      concepts: [
        makeConcept({
          slug: "agriculture-in-kenya",
          title: "Agriculture in Kenya",
          summary:
            "Describe the types of farming, their distribution by region, and agriculture's role in Kenya's economy.",
          lesson: {
            objectives: [
              "Distinguish types of farming in Kenya",
              "Relate farming types to physical regions",
              "Explain agriculture's importance to Kenya's economy",
            ],
            explanation: [
              "Agriculture is Kenya's largest economic activity and employs most of the population. Farming types vary by region and purpose. Subsistence farming grows food mainly for the family — maize and beans on small plots are common. Commercial farming grows cash crops for sale — tea, coffee and horticultural produce for export earn foreign exchange.",
              "Mixed farming combines crops and livestock, common in the highlands where dairy cows provide milk and manure while maize and vegetables feed families. Pastoralism, the main activity in arid and semi-arid lands (ASALs) like the Rift Valley and North Eastern, involves raising cattle, goats, sheep and camels for milk, meat and trade.",
              "Farming distribution follows climate and soils. The highlands (Mount Kenya region, parts of Rift Valley) suit tea, coffee, dairy and intensive cropping because of reliable rainfall and fertile volcanic soils. The Coast and Lake Victoria regions support rice, sugarcane and cassava. ASALs suit pastoralism and drought-resistant crops like sorghum and millet.",
              "Agriculture faces challenges: land fragmentation as plots are divided among heirs, soil degradation, unreliable rainfall and pests. Despite this, agriculture remains vital — it feeds the nation, employs the majority, provides raw materials for industry and is the backbone of rural livelihoods. Improving agriculture through better seeds, irrigation and agribusiness is key to Kenya's development.",
            ],
            keyFacts: [
              {
                title: "Subsistence",
                statement:
                  "Food for the family — maize and beans on small plots.",
              },
              {
                title: "Commercial",
                statement: "Cash crops for sale — tea, coffee, horticulture.",
              },
              {
                title: "Pastoralism",
                statement:
                  "Livestock herding in ASALs — cattle, goats, camels.",
              },
              {
                title: "Highlands",
                statement: "Tea, coffee, dairy on fertile volcanic soils.",
              },
            ],
            workedExample: {
              problem:
                "A Maasai family in Kajiado keeps large herds of cattle and goats, selling milk and animals at market. What type of farming is this, and why does it suit their region?",
              steps: [
                "Raising livestock as the main activity is pastoralism.",
                "Kajiado is semi-arid, where crops fail but livestock survive on grazing.",
              ],
              answer:
                "Pastoralism — suited to the semi-arid ASALs where livestock outcompete crops.",
            },
            commonMistakes: [
              "Confusing subsistence (for family) with commercial (for sale) farming",
              "Thinking all Kenya is good for crops — ASALs are better for pastoralism",
              "Forgetting that agriculture employs most Kenyans — it is the largest employer",
              "Believing tea/coffee grow everywhere — they need highland conditions",
            ],
            realLifeLink:
              "Kenya is the world's largest tea exporter after China and India — the tea estates of Kericho in the highlands employ thousands and earn billions in foreign exchange annually.",
            diagrams: [farmingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Subsistence farming",
              statement: "Growing food mainly for the family.",
            },
            {
              kind: "definition",
              title: "Commercial farming",
              statement: "Growing cash crops for sale.",
            },
            {
              kind: "definition",
              title: "Pastoralism",
              statement: "Raising livestock as the main activity.",
            },
            {
              kind: "property",
              title: "Highlands",
              statement: "Tea, coffee, dairy on fertile volcanic soils.",
            },
          ],
          questions: [
            vq({
              key: "geo10-agri-1",
              difficulty: "foundation",
              prompt:
                "Which type of farming grows crops mainly for sale to earn income?",
              answer: mcq(
                [
                  "Subsistence farming",
                  "Commercial farming",
                  "Pastoralism",
                  "Shifting cultivation",
                ],
                1,
              ),
              finalAnswer: "Commercial farming",
              steps: [
                s("Commercial farming is for sale", "Recall the types.", "B1"),
              ],
            }),
            vq({
              key: "geo10-agri-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Farming type", "Main activity"],
                [
                  ["Subsistence", "Food for the family"],
                  ["?", "Raising livestock in ASALs"],
                  ["Commercial", "Cash crops for sale"],
                ],
              ),
              answer: mcq(
                ["Horticulture", "Pastoralism", "Mixed farming", "Irrigation"],
                1,
              ),
              finalAnswer: "Pastoralism",
              steps: [
                s(
                  "Livestock herding in ASALs is pastoralism",
                  "Match type to activity.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-agri-3",
              difficulty: "standard",
              prompt:
                "Explain why tea and coffee are mainly grown in Kenya's highlands rather than the ASALs.",
              answer: text(
                "tea and coffee need reliable rainfall, moderate temperatures and fertile volcanic soils found in the highlands; ASALs are too dry and hot for these crops",
                "highlands have rainfall, cool temps and volcanic soils; ASALs too dry",
              ),
              finalAnswer:
                "Tea and coffee need highland conditions — rainfall, cool temperatures, volcanic soils — that ASALs lack",
              steps: [
                s(
                  "State the crop requirements",
                  "Rainfall, cool temps, soils.",
                  "M1",
                ),
                s("Contrast with ASALs", "Too dry and hot.", "A1"),
              ],
            }),
            vq({
              key: "geo10-agri-4",
              difficulty: "standard",
              prompt: "Name two challenges facing agriculture in Kenya.",
              answer: text(
                "land fragmentation as plots are divided among heirs; soil degradation and erosion; unreliable rainfall; pests and diseases; poor access to markets and credit",
                "land fragmentation, soil degradation, unreliable rainfall, pests",
              ),
              finalAnswer:
                "Two challenges, e.g. land fragmentation and unreliable rainfall",
              steps: [
                s("Give one challenge", "Land or soil or rainfall.", "B1"),
                s(
                  "Give a second challenge",
                  "Pests or markets or credit.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-agri-5",
              difficulty: "advanced",
              prompt:
                "Discuss the importance of agriculture to Kenya's economy and the lives of ordinary Kenyans.",
              answer: text(
                "agriculture is the largest employer and feeds the nation; it provides raw materials for industry; cash crops like tea and coffee earn foreign exchange; for rural families it is the main source of food, income and employment",
                "largest employer, food security, foreign exchange, rural livelihoods",
              ),
              finalAnswer:
                "Agriculture feeds the nation, employs most Kenyans, earns foreign exchange and supports rural livelihoods",
              steps: [
                s(
                  "Explain economic importance",
                  "Employment, exports, raw materials.",
                  "M1",
                ),
                s(
                  "Explain social importance",
                  "Food, income, rural livelihoods.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "mining",
      title: "Mining",
      description:
        "Study Kenya's mineral resources, their distribution and their contribution to the economy.",
      concepts: [
        makeConcept({
          slug: "mineral-resources-in-kenya",
          title: "Mineral resources in Kenya",
          summary:
            "Describe Kenya's mineral resources, where they are found and their economic importance.",
          lesson: {
            objectives: [
              "Identify Kenya's main mineral resources",
              "Locate minerals on a map of Kenya",
              "Explain mining's contribution to the economy",
            ],
            explanation: [
              "Kenya has diverse mineral resources, though it is not as mineral-rich as some African countries. The most economically important is soda ash (trona), found at Lake Magadi in the Rift Valley — Kenya is one of the world's largest producers, and soda ash is used in glass and detergent manufacture. Fluorspar in Kwale County is mined for steel and aluminium production.",
              "Other important minerals include limestone, found widely across Kenya and the main raw material for cement — Kenya has several large cement plants. Gold is mined on a small scale in various counties, mostly by artisanal miners. Titanium sands along the Coast are mined for use in aerospace and pigments. Kenya also has deposits of gypsum, diatomite and other industrial minerals.",
              "Mineral distribution follows Kenya's geology. The Rift Valley is rich in minerals — soda ash at Magadi, fluorspar nearby, and geothermal resources. The Coast has heavy mineral sands and limestone. The western region has gold and other minerals. Understanding where minerals are found helps explain settlement patterns, industrial location and transport networks.",
              "Mining contributes to Kenya's economy through employment, export earnings and raw materials for industry. However, challenges include environmental degradation from open-pit mines, conflicts between mining and agriculture over land, unsafe artisanal mining, and revenue management. Responsible mining that protects the environment and benefits local communities is important for sustainable development.",
            ],
            keyFacts: [
              {
                title: "Soda ash",
                statement:
                  "Lake Magadi, Rift Valley — major export, glass/detergents.",
              },
              {
                title: "Fluorspar",
                statement: "Kwale, Coast — for steel and aluminium.",
              },
              {
                title: "Limestone",
                statement: "Widespread — main raw material for cement.",
              },
              {
                title: "Rift Valley",
                statement: "Rich in minerals and geothermal resources.",
              },
            ],
            workedExample: {
              problem:
                "Which Kenyan mineral is mined at Lake Magadi and used to make glass and detergents?",
              steps: [
                "Lake Magadi is famous for soda ash (trona).",
                "Soda ash is used in glass and detergent manufacture.",
              ],
              answer: "Soda ash (trona)",
            },
            commonMistakes: [
              "Thinking Kenya has huge mineral wealth like South Africa — its minerals are more modest",
              "Confusing soda ash (Magadi) with other minerals",
              "Forgetting that limestone is vital for Kenya's cement industry",
              "Ignoring environmental impacts — mining can degrade land and water",
            ],
            realLifeLink:
              "Kenya's cement industry, built on local limestone, supplies construction across East Africa — Athi River Mining and Bamburi Cement are among the largest companies in the country.",
            diagrams: [miningTable],
          },
          principles: [
            {
              kind: "property",
              title: "Soda ash",
              statement: "Lake Magadi, Rift Valley — glass and detergents.",
            },
            {
              kind: "property",
              title: "Fluorspar",
              statement: "Kwale, Coast — steel and aluminium.",
            },
            {
              kind: "property",
              title: "Limestone",
              statement: "Widespread — cement manufacture.",
            },
            {
              kind: "property",
              title: "Rift Valley",
              statement: "Rich in minerals and geothermal resources.",
            },
          ],
          questions: [
            vq({
              key: "geo10-mine-1",
              difficulty: "foundation",
              prompt:
                "Which mineral is mined at Lake Magadi in Kenya's Rift Valley?",
              answer: mcq(
                ["Gold", "Soda ash (trona)", "Fluorspar", "Limestone"],
                1,
              ),
              finalAnswer: "Soda ash (trona)",
              steps: [
                s(
                  "Lake Magadi is famous for soda ash",
                  "Recall the mineral.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-mine-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Mineral", "Use"],
                [
                  ["Soda ash", "Glass and detergents"],
                  ["Fluorspar", "?"],
                  ["Limestone", "Cement"],
                ],
              ),
              answer: mcq(
                [
                  "Cement",
                  "Steel and aluminium production",
                  "Jewellery only",
                  "Fertiliser only",
                ],
                1,
              ),
              finalAnswer: "Steel and aluminium production",
              steps: [
                s(
                  "Fluorspar is used for steel and aluminium",
                  "Recall the use.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-mine-3",
              difficulty: "standard",
              prompt:
                "Explain why the Rift Valley is important for Kenya's mineral resources.",
              answer: text(
                "the Rift Valley's geological activity has brought minerals close to the surface — soda ash at Magadi and fluorspar are mined there, and it also has geothermal resources; understanding this geology explains settlement and industry location",
                "geological activity brought minerals near surface; soda ash and fluorspar; plus geothermal",
              ),
              finalAnswer:
                "Geological activity exposed minerals like soda ash and fluorspar, plus geothermal resources",
              steps: [
                s(
                  "Explain the geological reason",
                  "Activity brought minerals up.",
                  "M1",
                ),
                s("Give examples", "Soda ash, fluorspar, geothermal.", "A1"),
              ],
            }),
            vq({
              key: "geo10-mine-4",
              difficulty: "standard",
              prompt:
                "Name two challenges facing the mining industry in Kenya.",
              answer: text(
                "environmental degradation from open-pit mines and waste; conflicts between mining and agriculture over land; unsafe artisanal mining; revenue management and corruption",
                "environmental damage, land conflicts, unsafe artisanal mining, revenue issues",
              ),
              finalAnswer:
                "Two challenges, e.g. environmental degradation and land conflicts with agriculture",
              steps: [
                s("Give one challenge", "Environment or land conflict.", "B1"),
                s(
                  "Give a second challenge",
                  "Artisanal safety or revenue.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-mine-5",
              difficulty: "advanced",
              prompt:
                "Evaluate the contribution of mining to Kenya's economy and the need for sustainable practices.",
              answer: text(
                "mining contributes jobs, export earnings and raw materials for cement and other industries; however it can degrade the environment and displace communities, so sustainable mining that protects land, water and benefits local people is essential",
                "jobs/exports/raw materials vs environmental damage; sustainable mining needed",
              ),
              finalAnswer:
                "Mining supports jobs and industry but must be managed sustainably to protect the environment",
              steps: [
                s(
                  "Explain economic contribution",
                  "Jobs, exports, raw materials.",
                  "M1",
                ),
                s(
                  "Explain sustainability need",
                  "Environmental protection and community benefit.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "energy",
      title: "Energy",
      description:
        "Study Kenya's energy sources — hydro, geothermal, solar, fossil fuels — and energy challenges.",
      concepts: [
        makeConcept({
          slug: "energy-resources-in-kenya",
          title: "Energy resources in Kenya",
          summary:
            "Describe Kenya's renewable and non-renewable energy sources, their distribution and challenges.",
          lesson: {
            objectives: [
              "Distinguish renewable and non-renewable energy",
              "Describe Kenya's main energy sources",
              "Explain energy challenges and the move to renewables",
            ],
            explanation: [
              "Energy is essential for cooking, lighting, transport, industry and modern life. Sources are classified as renewable — naturally replenished, like solar, wind, hydro and geothermal — or non-renewable — finite, like petroleum, coal and natural gas. Kenya relies on both but is shifting toward renewables.",
              "Hydropower was historically Kenya's main electricity source, generated at dams like Masinga and Kamburu on the Tana River. However, drought makes hydro unreliable — when rainfall fails, power generation drops. Geothermal energy, harnessed from the heat of the Rift Valley's volcanic activity at Olkaria, has made Kenya a world leader — it now provides most of Kenya's electricity.",
              "Other renewables are growing: solar power is expanding in homes and businesses, wind power operates at sites like Lake Turkana, and biomass (charcoal, firewood) remains important for rural cooking though it causes deforestation. Non-renewable petroleum is imported and used mainly for transport and industry; Kenya has no significant oil production yet, though exploration continues.",
              "Kenya faces energy challenges: high costs, unreliable supply in rural areas, dependence on imported fuels, and environmental damage from charcoal production. The government promotes renewables — geothermal, solar, wind — through policies and investment, aiming for universal electricity access and reduced carbon emissions. For ordinary Kenyans, energy access affects everything from homework to business, making affordable, reliable power a development priority.",
            ],
            keyFacts: [
              {
                title: "Renewable",
                statement:
                  "Solar, wind, hydro, geothermal — naturally replenished.",
              },
              {
                title: "Geothermal",
                statement:
                  "Kenya is a world leader; Olkaria plants use Rift Valley heat.",
              },
              {
                title: "Hydro",
                statement: "Historically main source; vulnerable to drought.",
              },
              {
                title: "Biomass",
                statement:
                  "Charcoal and firewood — important but causes deforestation.",
              },
            ],
            workedExample: {
              problem:
                "Why has Kenya shifted from relying mainly on hydropower to geothermal energy?",
              steps: [
                "Hydropower depends on rainfall — drought causes shortages.",
                "Geothermal uses constant volcanic heat, providing reliable power year-round.",
              ],
              answer:
                "Geothermal is reliable year-round, unlike hydro which fails during drought.",
            },
            commonMistakes: [
              "Confusing renewable (replenished) with non-renewable (finite) energy",
              "Thinking Kenya has lots of oil — it imports petroleum",
              "Forgetting that charcoal/firewood causes deforestation despite being 'natural'",
              "Believing hydro is always reliable — drought makes it vulnerable",
            ],
            realLifeLink:
              "Kenya's geothermal plants at Olkaria have made it the world's eighth-largest geothermal producer — the same volcanic activity that creates the Rift Valley's lakes also powers the nation's electricity.",
            diagrams: [energyFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Renewable energy",
              statement:
                "Naturally replenished — solar, wind, hydro, geothermal.",
            },
            {
              kind: "definition",
              title: "Non-renewable energy",
              statement: "Finite — petroleum, coal, natural gas.",
            },
            {
              kind: "property",
              title: "Geothermal",
              statement: "Kenya's main reliable source; Olkaria plants.",
            },
            {
              kind: "property",
              title: "Hydro",
              statement: "Historically main source; drought-vulnerable.",
            },
          ],
          questions: [
            vq({
              key: "geo10-en-1",
              difficulty: "foundation",
              prompt: "Which of the following is a renewable energy source?",
              answer: mcq(
                ["Petroleum", "Coal", "Geothermal", "Natural gas"],
                2,
              ),
              finalAnswer: "Geothermal",
              steps: [
                s("Geothermal is renewable", "Classify the sources.", "B1"),
              ],
            }),
            vq({
              key: "geo10-en-2",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which of the following completes the missing source?",
              diagram: flow("Energy sources in Kenya", [
                ["Hydropower", "Dams on the Tana River; drought-vulnerable."],
                ["?", "World leader; Olkaria plants use Rift Valley heat."],
                ["Solar and wind", "Growing sources for homes and businesses."],
              ]),
              answer: mcq(
                ["Petroleum", "Geothermal", "Coal", "Biomass only"],
                1,
              ),
              finalAnswer: "Geothermal",
              steps: [
                s(
                  "Olkaria geothermal is Kenya's reliable leader",
                  "Recall the source.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-en-3",
              difficulty: "standard",
              prompt:
                "Explain why Kenya has invested heavily in geothermal energy.",
              answer: text(
                "geothermal provides reliable, constant power unlike hydro which fails in drought; Kenya has abundant Rift Valley heat; it reduces dependence on imported fuels and supports clean energy goals",
                "reliable year-round; abundant Rift Valley heat; reduces imports and emissions",
              ),
              finalAnswer:
                "Geothermal is reliable year-round, uses abundant Rift Valley heat, and reduces fuel imports",
              steps: [
                s(
                  "Explain reliability",
                  "Constant vs drought-vulnerable hydro.",
                  "M1",
                ),
                s(
                  "Explain other benefits",
                  "Abundant resource, clean energy.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "geo10-en-4",
              difficulty: "standard",
              prompt:
                "Name two challenges Kenya faces in providing energy to all citizens.",
              answer: text(
                "high costs of electricity; unreliable supply in rural areas; dependence on imported petroleum; environmental damage from charcoal production",
                "high costs, rural unreliability, fuel imports, charcoal deforestation",
              ),
              finalAnswer:
                "Two challenges, e.g. high costs and unreliable rural supply",
              steps: [
                s("Give one challenge", "Cost or reliability.", "B1"),
                s(
                  "Give a second challenge",
                  "Imports or charcoal damage.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "geo10-en-5",
              difficulty: "advanced",
              prompt:
                "Evaluate Kenya's shift toward renewable energy and its likely future impact.",
              answer: text(
                "renewables reduce dependence on imported fuels, lower carbon emissions and improve energy security; geothermal already provides most electricity; expanding solar and wind will extend access to rural areas, though costs and infrastructure remain challenges",
                "renewables cut imports and emissions, expand access, but costs and infrastructure remain",
              ),
              finalAnswer:
                "The shift to renewables cuts imports and emissions and extends access, though costs and infrastructure remain challenges",
              steps: [
                s(
                  "Explain benefits",
                  "Energy security, clean energy, access.",
                  "M1",
                ),
                s("Acknowledge challenges", "Costs, infrastructure.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
