import type { StrandSeed } from "../../types.ts";
import {
  bq,
  flow,
  makeConcept,
  mcq,
  net,
  num,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";

/* KICD Grade 7 Social Studies, expansion strand A.
 * Strand: Environment and Natural Resources. Covers Kenya's natural
 * resources (land, water, forests, minerals, wildlife, energy),
 * conservation of soil, forests and water, sustainable development,
 * and waste management through the 3Rs. Kenyan context throughout.
 * Existing strands "personal-development" and
 * "people-population-and-relationships" are not repeated. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                     */
/* ------------------------------------------------------------------ */

const resTable = table(
  ["Resource", "Provided by nature as", "Example uses"],
  [
    ["Land", "Soil and space", "Farming, building, grazing"],
    ["Water", "Rain, rivers, lakes, groundwater", "Drinking, farming, industry"],
    ["Forests", "Trees and plants", "Timber, medicine, tourism, water catchment"],
  ],
  "Natural resources and their uses",
);

const forestNet = net(
  "How forests serve people",
  [
    ["forest", "Forest", 0.5, 0.5, undefined, "store"],
    ["timber", "Timber for building", 0.5, 0.06],
    ["medicine", "Medicines", 0.93, 0.28],
    ["tourism", "Tourism and jobs", 0.9, 0.72],
    ["habitat", "Animal habitat", 0.1, 0.72],
    ["water", "Water catchment", 0.1, 0.28],
  ],
  [
    ["forest", "timber", "provides"],
    ["forest", "medicine", "provides"],
    ["forest", "tourism", "provides"],
    ["forest", "habitat", "provides"],
    ["forest", "water", "protects"],
  ],
  [
    ["Forests give products", "Timber, medicines and tourist attractions."],
    ["Forests give services", "They catch water and give animals a home."],
  ],
  { caption: "A forest provides both products and services to people." },
);

const mineralTable = table(
  ["Mineral", "Where found in Kenya", "Main use"],
  [
    ["Gold", "Western Kenya and parts of Nyanza", "Jewellery and electronics"],
    ["Soda ash", "Lake Magadi, Kajiado", "Glass and detergents"],
    ["Limestone", "Kilifi, Kwale, Kitui", "Cement"],
    ["Coal", "Kitui", "Energy"],
    ["Fluorspar", "Kwale", "Chemicals and ceramics"],
  ],
  "Some mineral resources of Kenya",
);

const energyTable = table(
  ["Energy source", "Renewable?", "Example in Kenya"],
  [
    ["Hydropower", "Yes", "Seven Forks dams on the Tana River"],
    ["Geothermal", "Yes", "Olkaria plants in the Rift Valley"],
    ["Solar", "Yes", "Solar panels and solar lanterns"],
    ["Charcoal", "No", "Common cooking fuel made from wood"],
    ["Petroleum", "No", "Imported fuel for vehicles and machines"],
  ],
  "Energy sources in Kenya",
);

const renewTable = table(
  ["Resource", "Renewable?", "Why"],
  [
    ["Water", "Yes", "The water cycle replaces it"],
    ["Trees", "Yes", "They regrow if planted"],
    ["Gold", "No", "It cannot be replaced once mined"],
    ["Coal", "No", "It takes millions of years to form"],
    ["Fish", "Yes if managed", "They breed every season"],
  ],
  "Renewable and non-renewable resources",
);

const soilFlow = flow(
  "Steps of soil conservation on a farm",
  [
    ["Cover the soil", "Plant cover crops or leave crop residues to protect the soil."],
    ["Build barriers", "Make bunds, terraces or check dams to slow running water."],
    ["Plant trees", "Trees and grass hold soil with their roots."],
    ["Control grazing", "Limit animals so they do not eat all the grass cover."],
  ],
);

const waterFlow = flow(
  "How water is treated before use",
  [
    ["Abstract", "Water is pumped from a river, lake or dam."],
    ["Screen", "Large objects like sticks and leaves are removed."],
    ["Settle and filter", "Sand filters trap mud and small particles."],
    ["Disinfect", "Chlorine or other chemicals kill germs."],
    ["Store and supply", "Clean water is stored in tanks and piped to users."],
  ],
);

const waterFlowMissing = flow("Steps of water treatment (one step missing)", [
  ["Abstract", "Water is pumped from a river, lake or dam."],
  ["Screen", "Large objects are removed."],
  ["?"],
  ["Disinfect", "Chlorine kills germs."],
  ["Store and supply", "Clean water is piped to users."],
]);

const pollutionTable = table(
  ["Pollutant source", "What it dumps", "Effect on water"],
  [
    ["Factories", "Chemicals and industrial waste", "Kills fish and poisons people"],
    ["Farms", "Pesticides and fertiliser", "Causes algal growth and sickness"],
    ["Homes", "Sewage and detergents", "Spreads water-borne disease"],
    ["Mining", "Mud and chemicals", "Clouds water and harms life"],
  ],
  "Sources of water pollution",
);

const susFlow = flow(
  "From resource use to sustainable development",
  [
    ["Use resources", "People take water, timber, minerals and land."],
    ["Preserve for the future", "Leave enough for tomorrow's generations."],
    ["Develop wisely", "Grow the economy without destroying nature."],
    ["Sustainable development", "Meeting today's needs without harming the future."],
  ],
);

const threeRs = ring(
  "The three Rs of waste management",
  [
    ["Reduce", "Use less; avoid buying what you do not need."],
    ["Reuse", "Use items again before throwing them away."],
    ["Recycle", "Turn waste into new products."],
    ["Back to reduce", "Recycling lowers the need for new raw materials."],
  ],
  { centre: "Environment", caption: "The 3Rs form a cycle that protects the environment." },
);

const wasteTable = table(
  ["Waste type", "Example", "Best handling"],
  [
    ["Organic", "Leftover food, crop remains", "Compost"],
    ["Recyclable", "Paper, bottles, cans", "Send for recycling"],
    ["Hazardous", "Batteries, broken electronics", "Safe disposal"],
    ["Non-recyclable", "Broken glass, some plastics", "Landfill carefully"],
  ],
  "Types of waste and how to handle them",
);

/* ------------------------------------------------------------------ */
/* Strand: Environment and Natural Resources                           */
/* ------------------------------------------------------------------ */

export const socialStudies7ExpandA: StrandSeed = {
  slug: "environment-and-natural-resources",
  title: "Environment and Natural Resources",
  subStrands: [
    {
      slug: "natural-resources",
      title: "Natural Resources",
      description:
        "Identify Kenya's natural resources — land, water, forests, minerals, wildlife and energy — and explain their uses and value.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "land-water-and-forests",
          title: "Land, water and forests",
          summary:
            "Describe the importance of land, water and forests, distinguish renewable from non-renewable resources, and explain how forests protect water.",
          lesson: {
            objectives: [
              "Define natural resource and give examples",
              "Explain the uses of land, water and forests in Kenya",
              "Distinguish renewable from non-renewable resources",
            ],
            explanation: [
              "A natural resource is anything useful that comes from nature without people making it. Kenya is rich in natural resources: fertile land for farming, water in rivers, lakes and rainfall, forests, minerals, wildlife and energy sources such as wind, sun and geothermal heat.",
              "Land is used for farming, building homes and schools, grazing animals and growing trees. Water is essential for drinking, cooking, washing, farming and industry. Kenya's main water sources are rainfall, rivers such as the Tana, lakes such as Victoria and Naivasha, and groundwater found in wells and boreholes.",
              "Forests give many products — timber for building, bark and leaves for medicine, fruits and honey — and many services: they catch and store rainwater, prevent soil erosion, cool the air and provide homes for animals. Kenya's major forests include Kakamega, Mau and Arabuko-Sokoke.",
              "Some resources are renewable, meaning nature replaces them: water, forests and soil renew if we use them carefully. Others are non-renewable, like minerals and fossil fuels, which cannot be replaced once used up. Even renewable resources need conservation because using them faster than nature replaces them leads to scarcity.",
            ],
            keyFacts: [
              { title: "Natural resource", statement: "Anything useful that comes from nature without people making it." },
              { title: "Renewable", statement: "Resources nature replaces, such as water, forests and soil." },
              { title: "Non-renewable", statement: "Resources that cannot be replaced, such as minerals and fossil fuels." },
              { title: "Forest services", statement: "Forests catch water, prevent erosion and provide animal homes." },
            ],
            workedExample: {
              problem:
                "A village depends on the nearby forest for timber, medicinal herbs and a river that stays full even in the dry season. Identify two products and two services the forest gives.",
              steps: [
                "Products are things people take away: timber and medicinal herbs.",
                "Services are benefits the forest provides without being taken: keeping the river full (water catchment) and preventing soil erosion.",
              ],
              answer:
                "Products: timber and medicines; services: water catchment and soil protection",
            },
            commonMistakes: [
              "Thinking renewable resources can be used without limit",
              "Confusing a resource with a product: the forest is the resource, timber is a product from it",
              "Believing all water is safe to drink without treatment",
            ],
            realLifeLink:
              "The Mau Forest is Kenya's largest water tower: it feeds rivers that supply water to Nairobi, the Rift Valley and electricity to the national grid through dams.",
            diagrams: [resTable, forestNet],
          },
          principles: [
            { kind: "definition", title: "Natural resource", statement: "A useful material or service that comes from nature." },
            { kind: "principle", title: "Renewable", statement: "Renewable resources are replaced by nature if used wisely." },
            { kind: "principle", title: "Conservation", statement: "Even renewable resources must be conserved so future generations inherit them." },
          ],
          questions: [
            q1(
              "ss7a-res-01",
              "foundation",
              "A natural resource is:",
              mcq([
                "Anything made by people in factories",
                "Anything useful that comes from nature",
                "Only minerals found underground",
                "Money saved in a bank",
              ], 1),
              "Anything useful that comes from nature",
              ["Recall the definition of a natural resource."],
            ),
            q1(
              "ss7a-res-02",
              "foundation",
              "The main use of land in rural Kenya is:",
              mcq(["Fishing", "Farming", "Mining only", "Generating electricity"], 1),
              "Farming",
              ["Most rural land is used for agriculture."],
              resTable,
            ),
            q1(
              "ss7a-res-03",
              "foundation",
              "Which of the following is a renewable resource?",
              mcq(["Gold", "Coal", "Forest", "Petroleum"], 2),
              "Forest",
              ["Forests regrow when trees are planted."],
            ),
            q1(
              "ss7a-res-04",
              "foundation",
              "The longest river in Kenya is the:",
              mcq(["Nzoia River", "Tana River", "Athi River", "Turkwel River"], 1),
              "Tana River",
              ["The Tana rises in the Aberdares and flows to the Indian Ocean."],
            ),
            q1(
              "ss7a-res-05",
              "foundation",
              "Lake Victoria is shared by Kenya, Uganda and:",
              mcq(["Tanzania", "Rwanda", "South Sudan", "Somalia"], 0),
              "Tanzania",
              ["Lake Victoria borders Kenya, Uganda and Tanzania."],
            ),
            q1(
              "ss7a-res-06",
              "foundation",
              "Forests are important in Kenya because they provide:",
              mcq([
                "Only firewood for cooking",
                "Timber, medicine, tourism and water catchment",
                "Only places for animals",
                "Nothing useful to people",
              ], 1),
              "Timber, medicine, tourism and water catchment",
              ["Forests give many products and services."],
              forestNet,
            ),
            q1(
              "ss7a-res-07",
              "foundation",
              "Name two uses of land in Kenya.",
              text([
                "farming and building",
                "farming, grazing, building and growing trees",
                "agriculture and settlement",
              ]),
              "e.g. farming and building",
              ["Any two uses of land.", "Land is used for many purposes."],
            ),
            q1(
              "ss7a-res-08",
              "foundation",
              "Groundwater in Kenya is mostly found through:",
              mcq(["Rain gauges", "Wells and boreholes", "Dams only", "Lakes"], 1),
              "Wells and boreholes",
              ["Wells and boreholes tap water stored underground."],
            ),
            q1(
              "ss7a-res-09",
              "foundation",
              "A forest is called a 'water tower' because it:",
              mcq([
                "Stores water in tanks on trees",
                "Catches and releases rainwater slowly into rivers",
                "Makes rain by itself",
                "Blocks all rivers",
              ], 1),
              "Catches and releases rainwater slowly into rivers",
              ["Forests act as catchments that feed rivers."],
            ),
            q1(
              "ss7a-res-10",
              "foundation",
              "Water is essential in Kenya mainly for:",
              mcq([
                "Only drinking",
                "Drinking, cooking, washing, farming and industry",
                "Only washing clothes",
                "Nothing important",
              ], 1),
              "Drinking, cooking, washing, farming and industry",
              ["Water supports nearly every human activity."],
            ),
            q1(
              "ss7a-res-11",
              "standard",
              "Study the table. Which resource is matched correctly with its main use?",
              mcq(["Land - generating electricity", "Water - growing timber", "Forests - farming maize", "Forests - providing timber and catchment"], 3),
              "Forests - providing timber and catchment",
              ["Match each resource to what it actually provides."],
              table(
                ["Resource", "Main use"],
                [
                  ["Land", "Generating electricity"],
                  ["Water", "Growing timber"],
                  ["Forests", "Farming maize"],
                  ["Forests", "Providing timber and catchment"],
                ],
                "Resource-use matching",
              ),
            ),
            q1(
              "ss7a-res-12",
              "standard",
              "Why do forests help keep rivers flowing even during dry seasons?",
              mcq([
                "They pump water into rivers",
                "Their roots and soil hold rainwater and release it slowly",
                "They stop all rain from falling",
                "They make clouds by themselves",
              ], 1),
              "Their roots and soil hold rainwater and release it slowly",
              ["Forest soil acts like a sponge that releases water gradually."],
            ),
            q1(
              "ss7a-res-13",
              "standard",
              "Classify each resource as renewable or non-renewable: (a) Lake Victoria water (b) gold in Migori (c) Arabuko-Sokoke forest.",
              text([
                "(a) renewable, (b) non-renewable, (c) renewable",
                "water renewable, gold non-renewable, forest renewable",
                "renewable, non-renewable, renewable",
              ]),
              "(a) renewable, (b) non-renewable, (c) renewable",
              [
                "Water and forests renew; gold cannot be replaced.",
                "Apply the renewable/non-renewable test to each item.",
              ],
            ),
            q1(
              "ss7a-res-14",
              "standard",
              "Lake Victoria is important to Kenya mainly because it provides:",
              mcq([
                "Only drinking water",
                "Fish, transport, water for farms and electricity from dams",
                "Only places to swim",
                "Nothing useful",
              ], 1),
              "Fish, transport, water for farms and electricity from dams",
              ["The lake supports fishing, transport and hydropower."],
            ),
            q1(
              "ss7a-res-15",
              "standard",
              "Cutting down all the trees on a hill is likely to cause:",
              mcq([
                "More rain",
                "Soil erosion and reduced water in rivers",
                "Better farming automatically",
                "No change at all",
              ], 1),
              "Soil erosion and reduced water in rivers",
              ["Without tree roots, rain washes soil away and less water seeps into rivers."],
            ),
            q1(
              "ss7a-res-16",
              "standard",
              "Land degradation means:",
              mcq([
                "Land that has become very fertile",
                "Land losing its fertility and usefulness through erosion or pollution",
                "Land being divided into plots",
                "Land becoming a national park",
              ], 1),
              "Land losing its fertility and usefulness through erosion or pollution",
              ["Degradation is the loss of land quality."],
            ),
            q1(
              "ss7a-res-17",
              "standard",
              "Most parts of Kenya receive rainfall in:",
              mcq([
                "One season only",
                "Two seasons — long rains and short rains",
                "Every month equally",
                "No clear seasons",
              ], 1),
              "Two seasons - long rains and short rains",
              ["Kenya has a bimodal rainfall pattern: March to May and October to December."],
            ),
            q1(
              "ss7a-res-18",
              "standard",
              "Which sequence correctly shows how water reaches people from a forested catchment?",
              mcq([
                "People pump water, then it rains, then forests grow",
                "Rain falls on the forest, seeps into soil, feeds rivers and reaches people",
                "Rivers create rain, then forests drink it",
                "People drink first, then rain falls",
              ], 1),
              "Rain falls on the forest, seeps into soil, feeds rivers and reaches people",
              ["Trace the path: rain, forest soil, river, user."],
            ),
            q1(
              "ss7a-res-19",
              "standard",
              "Many traditional medicines in Kenya come from:",
              mcq(["Factories", "Plants in forests", "Minerals underground", "The sea only"], 1),
              "Plants in forests",
              ["Forest plants provide medicinal herbs used by herbalists."],
            ),
            q1(
              "ss7a-res-20",
              "standard",
              "A county had 5,000 hectares of forest. In one year, 1,200 hectares were cut down. How many hectares of forest remained?",
              num(3800, "ha"),
              "3,800 ha",
              ["Subtract the area lost from the original area: 5,000 - 1,200 = 3,800."],
            ),
            bq({
              key: "ss7a-res-21",
              difficulty: "advanced",
              prompt:
                "Forests are renewable, yet many are disappearing in Kenya. Explain why renewable resources still need conservation.",
              answer: text([
                "because regeneration is slow, so cutting faster than planting destroys them, and they provide services that money cannot replace",
                "trees take years to grow while demand for timber is high, so without protection forests disappear",
                "renewable means replaceable only if managed; unchecked use makes them effectively non-renewable",
              ]),
              finalAnswer:
                "Renewable only if used within the rate nature replaces them; unchecked cutting outpaces regrowth",
              steps: [
                ["State what renewable means.", "Nature can replace the resource.", "B1"],
                ["Give the rate argument.", "Trees take years to grow; cutting is faster than regrowth.", "M1"],
                ["Give the value argument.", "Forest services like water catchment cannot be bought or rebuilt quickly.", "A1"],
              ],
              notes: ["Accept any two solid reasons: rate of use, lost services, biodiversity."],
            }),
            q1(
              "ss7a-res-22",
              "advanced",
              "A county government plans to clear a large forest to build a housing estate. Give one benefit and one risk of this plan.",
              mcq(
                [
                  "Benefit: more timber; Risk: less water in rivers",
                  "Benefit: less soil erosion; Risk: more housing",
                  "Benefit: more animals; Risk: fewer jobs",
                  "No benefit and no risk",
                ],
                0,
              ),
              "Benefit: more timber; Risk: less water in rivers",
              ["Weigh development gains against environmental losses."],
            ),
            bq({
              key: "ss7a-res-23",
              difficulty: "advanced",
              prompt:
                "A survey found that in one district, rainwater provided 60% of water, rivers 25%, boreholes 10% and lakes 5%. Which source provides the most water, and what does this tell us about relying on rain?",
              answer: text([
                "rainwater at 60%, and the district depends heavily on rainfall so drought would cause serious shortage",
                "rain is the biggest source so the area is vulnerable to unreliable rains",
              ]),
              finalAnswer:
                "Rainwater (60%); the district is heavily dependent on rainfall",
              steps: [
                ["Compare the percentages.", "60% is the largest share.", "B1"],
                ["Interpret the result.", "High dependence on rain makes the district vulnerable to drought.", "M1"],
                ["State the conclusion.", "Rainwater is the main source.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-res-24",
              difficulty: "advanced",
              prompt:
                "Explain the link between forests, rainfall and the water available to people, using an example from Kenya.",
              answer: text([
                "forests release water vapour that forms rain and their soil stores water that feeds rivers, so less forest means less reliable water",
                "trees recycle moisture into the air forming clouds and hold soil that releases water slowly into rivers",
              ]),
              finalAnswer:
                "Forests recycle moisture into rain and store water that feeds rivers; losing forests reduces water security",
              steps: [
                ["Explain the rainfall link.", "Forest vegetation releases moisture that helps form rain clouds.", "M1"],
                ["Explain the river link.", "Forest soil stores rainwater and releases it slowly into rivers.", "M1"],
                ["Give a Kenyan example.", "The Mau Forest feeds rivers supplying Nairobi and Rift Valley water.", "A1"],
              ],
              notes: ["Award A1 for a correct Kenyan example such as Mau or Aberdare forests."],
            }),
          ],
        }),
        makeConcept({
          slug: "minerals-wildlife-and-energy",
          title: "Minerals, wildlife and energy",
          summary:
            "Identify Kenya's mineral resources, wildlife assets and energy sources, and explain their uses and conservation needs.",
          lesson: {
            objectives: [
              "Give examples of Kenya's mineral resources",
              "Explain the economic value of wildlife",
              "Distinguish renewable and non-renewable energy sources",
            ],
            explanation: [
              "Mineral resources are valuable substances found underground. Kenya has gold in western parts, soda ash at Lake Magadi, limestone for cement, coal in Kitui, fluorspar in Kwale and oil exploration along the coast. Minerals are non-renewable: once mined and used, they cannot be replaced.",
              "Wildlife is a living resource that gives Kenya international fame. The Maasai Mara, Amboseli, Tsavo and Nakuru are famous national parks and reserves. Animals like elephants, lions, giraffes, rhinos and zebras attract tourists from around the world, earning Kenya billions of shillings and creating jobs for guides, drivers and lodge staff.",
              "Energy is the power we use for cooking, lighting, transport and industry. Renewable energy comes from sources nature keeps supplying: hydropower from dams like Seven Forks, geothermal energy from hot rocks in the Rift Valley (Olkaria), solar energy from the sun and wind energy. Charcoal and petroleum are non-renewable because the wood and oil run out.",
              "Wildlife and minerals both need protection. Poaching, mining without rehabilitation and illegal logging destroy resources that belong to all Kenyans. Government agencies like the Kenya Wildlife Service and county governments work to protect them, but every citizen has a role.",
            ],
            keyFacts: [
              { title: "Mineral resource", statement: "A valuable substance obtained by mining, such as gold, limestone or soda ash." },
              { title: "Wildlife value", statement: "Animals attract tourists and earn foreign exchange for Kenya." },
              { title: "Renewable energy", statement: "Energy from sources nature keeps supplying: hydro, geothermal, solar, wind." },
              { title: "Non-renewable energy", statement: "Energy from limited stocks: charcoal, petroleum, coal." },
            ],
            workedExample: {
              problem:
                "The Olkaria geothermal plant produces electricity from hot rocks underground. Is this energy renewable or non-renewable? Give a reason.",
              steps: [
                "Geothermal energy comes from heat inside the earth.",
                "The earth keeps producing this heat, so the source is not used up.",
              ],
              answer: "Renewable, because the earth's heat is naturally replaced",
            },
            commonMistakes: [
              "Calling minerals renewable because they are found in many places",
              "Thinking wildlife only matters for photos, forgetting its tourism income",
              "Assuming all energy in Kenya comes from dams",
            ],
            realLifeLink:
              "Tourism centred on wildlife is one of Kenya's biggest foreign exchange earners, supporting hotels, transport and craft markets in towns near parks.",
            diagrams: [mineralTable, energyTable],
          },
          principles: [
            { kind: "definition", title: "Mineral resource", statement: "A valuable substance extracted from the earth by mining." },
            { kind: "principle", title: "Renewable energy", statement: "Renewable energy sources are naturally replenished and will not run out." },
            { kind: "principle", title: "Shared wealth", statement: "Minerals and wildlife belong to the nation and must benefit all Kenyans." },
          ],
          questions: [
            q1(
              "ss7a-min-01",
              "foundation",
              "A mineral resource is:",
              mcq([
                "A plant used for medicine",
                "A valuable substance found underground and mined",
                "Any rock on the surface",
                "Water stored in lakes",
              ], 1),
              "A valuable substance found underground and mined",
              ["Recall the definition of a mineral resource."],
              mineralTable,
            ),
            q1(
              "ss7a-min-02",
              "foundation",
              "Which of these is a non-renewable resource?",
              mcq(["River water", "Gold", "Solar energy", "Forest timber"], 1),
              "Gold",
              ["Gold cannot be replaced once mined."],
            ),
            q1(
              "ss7a-min-03",
              "foundation",
              "Two examples of wildlife in Kenya are:",
              mcq(["Goats and chickens", "Elephants and giraffes", "Cows and goats", "Dogs and cats"], 1),
              "Elephants and giraffes",
              ["Wildlife refers to wild animals, not domestic animals."],
            ),
            q1(
              "ss7a-min-04",
              "foundation",
              "Geothermal energy in Kenya is mostly found in:",
              mcq(["The coast", "The Rift Valley", "Mount Kenya only", "Lake Victoria"], 1),
              "The Rift Valley",
              ["Hot rocks underground in the Rift Valley produce steam for electricity."],
            ),
            q1(
              "ss7a-min-05",
              "foundation",
              "Hydropower is electricity generated by:",
              mcq([
                "Burning coal",
                "The force of moving water",
                "The sun's rays",
                "The wind",
              ], 1),
              "The force of moving water",
              ["Dams turn turbines with flowing water to make electricity."],
              energyTable,
            ),
            q1(
              "ss7a-min-06",
              "foundation",
              "Soda ash mined at Lake Magadi is mainly used to make:",
              mcq(["Gold jewellery", "Glass and detergents", "Cement", "Paper"], 1),
              "Glass and detergents",
              ["Soda ash is a key raw material for glass and washing powders."],
              mineralTable,
            ),
            q1(
              "ss7a-min-07",
              "foundation",
              "The Maasai Mara is famous mainly as:",
              mcq([
                "A mining area",
                "A national reserve known for wildlife",
                "A city",
                "A forest",
              ], 1),
              "A national reserve known for wildlife",
              ["The Mara hosts the great migration and many predators."],
            ),
            q1(
              "ss7a-min-08",
              "foundation",
              "Charcoal is made from:",
              mcq(["Minerals", "Wood", "Plastic", "Solar panels"], 1),
              "Wood",
              ["Charcoal is produced by burning wood slowly without air."],
              energyTable,
            ),
            q1(
              "ss7a-min-09",
              "foundation",
              "Solar energy comes from:",
              mcq(["The moon", "The sun", "Coal", "Geothermal heat"], 1),
              "The sun",
              ["Solar panels and lanterns convert sunlight into power."],
              energyTable,
            ),
            q1(
              "ss7a-min-10",
              "foundation",
              "Name two mineral resources found in Kenya.",
              text([
                "gold and limestone",
                "gold, soda ash, limestone, coal, fluorspar",
                "soda ash and coal",
              ]),
              "e.g. gold and limestone",
              ["Any two minerals from Kenya's mining areas."],
              mineralTable,
            ),
            q1(
              "ss7a-min-11",
              "standard",
              "Which renewable energy source does Kenya use most for electricity generation?",
              mcq([
                "Coal",
                "Petroleum",
                "Geothermal and hydropower",
                "Charcoal",
              ], 2),
              "Geothermal and hydropower",
              ["Kenya's electricity comes mainly from dams and Olkaria geothermal plants."],
              energyTable,
            ),
            q1(
              "ss7a-min-12",
              "standard",
              "Study the table. Which mineral is matched correctly with its use?",
              mcq(["Gold-cement", "Limestone-cement", "Coal-glass", "Soda ash-jewellery"], 1),
              "Limestone-cement",
              ["Match each mineral to its real industrial use."],
              table(
                ["Mineral", "Use"],
                [
                  ["Gold", "Making cement"],
                  ["Limestone", "Making cement"],
                  ["Coal", "Making glass"],
                  ["Soda ash", "Jewellery"],
                ],
                "Mineral-use matching",
              ),
            ),
            q1(
              "ss7a-min-13",
              "standard",
              "Minerals are called non-renewable because:",
              mcq([
                "They are found underground",
                "Once mined and used, they cannot be replaced",
                "They are shiny",
                "They are heavy",
              ], 1),
              "Once mined and used, they cannot be replaced",
              ["Non-renewable means the stock is limited and cannot be made again."],
            ),
            q1(
              "ss7a-min-14",
              "standard",
              "Wildlife benefits Kenya's economy mainly through:",
              mcq([
                "Selling animals for meat",
                "Tourism income from visitors who pay to see animals",
                "Keeping animals in zoos only",
                "Nothing",
              ], 1),
              "Tourism income from visitors who pay to see animals",
              ["Safari tourism earns foreign exchange and creates jobs."],
            ),
            q1(
              "ss7a-min-15",
              "standard",
              "Study the flow chart. Which step is missing?",
              mcq([
                "Water falls as rain again",
                "Steam spins the turbine",
                "Animals drink the water",
                "The sun heats the rocks",
              ], 1),
              "Steam spins the turbine",
              ["Steam pressure turns the turbine that generates power."],
              flow("Steps of geothermal electricity generation", [
                ["Rain falls", "Rainwater seeps deep into the ground."],
                ["Heated by magma", "Hot rocks underground heat the water."],
                ["Steam rises", "The hot water turns into steam and rises."],
                ["?"],
                ["Electricity", "The turbine spins a generator to make electricity."],
              ]),
            ),
            q1(
              "ss7a-min-16",
              "standard",
              "Why is wind energy becoming popular in some parts of Kenya, such as the Ngong hills?",
              mcq([
                "It is cheap to install everywhere",
                "Strong, steady winds are available and it is renewable",
                "There are many coal mines there",
                "It produces charcoal",
              ], 1),
              "Strong, steady winds are available and it is renewable",
              ["Wind farms need reliable wind; Ngong hills have strong winds."],
            ),
            q1(
              "ss7a-min-17",
              "standard",
              "Explain two ways wildlife conservation benefits Kenya.",
              text([
                "tourism earns foreign exchange and jobs, and healthy ecosystems support farming and water",
                "income from visitors and protected habitats keep soil and water healthy",
              ]),
              "Tourism income and ecosystem services such as soil and water protection",
              [
                "Economic benefit plus environmental benefit.",
                "Any two valid benefits of conserving wildlife.",
              ],
            ),
            q1(
              "ss7a-min-18",
              "standard",
              "Illegal mining and logging most directly harm the environment by:",
              mcq([
                "Making more minerals",
                "Destroying forests and polluting rivers and land",
                "Creating jobs",
                "Improving soil",
              ], 1),
              "Destroying forests and polluting rivers and land",
              ["Uncontrolled extraction leaves bare land and dirty water."],
            ),
            q1(
              "ss7a-min-19",
              "standard",
              "Which of the following is NOT a mineral resource?",
              mcq(["Gold", "Coal", "Forest timber", "Limestone"], 2),
              "Forest timber",
              ["Timber is a plant product, not a mineral."],
              mineralTable,
            ),
            q1(
              "ss7a-min-20",
              "standard",
              "The Kenya Wildlife Service mainly works to:",
              mcq([
                "Sell wild animals",
                "Protect wildlife and manage national parks",
                "Build dams",
                "Mine gold",
              ], 1),
              "Protect wildlife and manage national parks",
              ["KWS is the government agency responsible for wildlife."],
            ),
            bq({
              key: "ss7a-min-21",
              difficulty: "advanced",
              prompt:
                "Compare charcoal and LPG (gas) for cooking in Kenyan homes. Which is more sustainable and why?",
              answer: text([
                "LPG is more sustainable because it burns cleaner and does not destroy forests, though charcoal is cheaper",
                "gas is cleaner and does not need tree cutting while charcoal relies on wood that must be replaced",
                "LPG wins on sustainability despite higher cost",
              ]),
              finalAnswer:
                "LPG is more sustainable: cleaner burning and no forest loss, though it costs more",
              steps: [
                ["Compare the sources.", "Charcoal comes from cutting trees; LPG is refined fuel.", "M1"],
                ["Compare the impacts.", "Charcoal drives deforestation and smoke; LPG burns cleaner.", "M1"],
                ["Weigh cost vs sustainability.", "Charcoal is cheaper but less sustainable; LPG is cleaner.", "A1"],
              ],
              notes: ["Award A1 for recognising the cost trade-off of LPG."],
            }),
            bq({
              key: "ss7a-min-22",
              difficulty: "advanced",
              prompt:
                "Explain why Kenya has invested heavily in geothermal energy even though building the plants is expensive.",
              answer: text([
                "because geothermal is renewable, reliable and produces cheap electricity in the long run, and Kenya has abundant hot rocks in the Rift Valley",
                "the resource is free and endless once the plant is built, saving money on imported fuel",
              ]),
              finalAnswer:
                "Geothermal is renewable, reliable and cheap to run once built; Kenya has abundant heat underground",
              steps: [
                ["Identify the resource advantage.", "Kenya sits on the Rift Valley with abundant geothermal heat.", "B1"],
                ["Explain the economic case.", "High upfront cost but low running cost and no fuel imports.", "M1"],
                ["Explain the sustainability case.", "It is renewable and does not pollute like charcoal or diesel.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-min-23",
              difficulty: "advanced",
              prompt:
                "Poachers are killing rhinos for their horns. Explain two consequences of this for Kenya.",
              answer: text([
                "rhino extinction reduces tourism income and damages Kenya's international image, and lost animals weaken the ecosystem",
                "fewer rhinos means fewer tourists and a damaged reputation; ecosystems lose a species",
              ]),
              finalAnswer:
                "Loss of tourism income and international image; weakened ecosystems",
              steps: [
                ["Give an economic consequence.", "Fewer rhinos mean fewer tourists and less park income.", "M1"],
                ["Give an ecological consequence.", "The species declines and the ecosystem loses a member.", "M1"],
                ["Give a reputational consequence.", "Kenya's image as a wildlife destination suffers.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-min-24",
              difficulty: "advanced",
              prompt:
                "A county must choose between building more coal plants or expanding solar power. Using your knowledge of resource types, evaluate which choice is more sustainable.",
              answer: text([
                "solar is more sustainable because sunlight is renewable and clean while coal is non-renewable, polluting and will eventually run out",
                "choose solar: renewable, non-polluting and unlimited; coal is finite and harms health and climate",
              ]),
              finalAnswer:
                "Solar power is more sustainable because it is renewable, clean and unlimited, unlike coal",
              steps: [
                ["Classify each resource.", "Sunlight is renewable; coal is non-renewable.", "M1"],
                ["Compare pollution.", "Coal produces smoke and greenhouse gases; solar is clean.", "M1"],
                ["Conclude.", "Solar is the sustainable choice for the long term.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "conservation",
      title: "Conservation of Natural Resources",
      description:
        "Explain how soil, forests, water and wildlife are conserved through methods such as afforestation, terracing, water harvesting and pollution control.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-and-forest-conservation",
          title: "Soil and forest conservation",
          summary:
            "Identify the causes of soil erosion and deforestation, and describe methods such as terracing, contour ploughing, check dams and afforestation.",
          lesson: {
            objectives: [
              "Explain what soil erosion and deforestation are",
              "Identify causes of soil erosion",
              "Describe methods used to conserve soil and forests",
            ],
            explanation: [
              "Soil erosion is the wearing away of the top fertile soil by water, wind or overgrazing. It happens fastest on bare land on slopes, where rain washes soil downhill into rivers. When soil is lost, farms produce less food and rivers fill with mud that harms fish and dams.",
              "Deforestation is the clearing of forests without replacing the trees. Causes include farming, charcoal burning, logging for timber and settlement. Forests hold soil with their roots, so cutting them leads to erosion, landslides and less water in rivers.",
              "Soil conservation methods include terracing (cutting flat steps on slopes), contour ploughing (ploughing along the curve of the land so water cannot run straight downhill), planting cover crops and mulching with crop residues. Check dams and grass strips slow running water and trap soil.",
              "Forest conservation includes afforestation (planting trees where there was no forest) and reforestation (replanting trees where a forest was cut). Tree planting along farm boundaries, in river banks and on hills protects soil, provides timber and medicine, and keeps rivers flowing.",
            ],
            keyFacts: [
              { title: "Soil erosion", statement: "The wearing away of fertile topsoil by water, wind or grazing." },
              { title: "Terracing", statement: "Cutting flat steps on slopes so water cannot wash soil away." },
              { title: "Contour ploughing", statement: "Ploughing along the curve of the land to slow runoff." },
              { title: "Afforestation", statement: "Planting trees where no forest existed before." },
            ],
            workedExample: {
              problem:
                "A farmer in the highlands has a steep field losing soil every rainy season. Suggest two conservation methods and explain why each helps.",
              steps: [
                "Terracing: flat steps slow rainwater so it cannot carry soil downhill.",
                "Planting grass strips or trees along contours: roots hold the soil in place.",
              ],
              answer: "Terracing and planting grass strips or trees along contours",
            },
            commonMistakes: [
              "Thinking erosion only happens on flat land",
              "Believing charcoal making does not destroy forests",
              "Thinking trees can be cut freely because they are renewable",
            ],
            realLifeLink:
              "In the Aberdare highlands and parts of the Rift Valley, farmers use terraces and contour bunds to keep their soil on steep slopes that feed tea and coffee farms.",
            diagrams: [soilFlow],
          },
          principles: [
            { kind: "definition", title: "Soil erosion", statement: "The removal of fertile topsoil by water, wind or overgrazing." },
            { kind: "principle", title: "Cover the soil", statement: "Bare soil erodes; vegetation and residues protect it." },
            { kind: "principle", title: "Slow the water", statement: "Barriers like terraces and check dams reduce runoff and trap soil." },
          ],
          questions: [
            q1(
              "ss7a-soil-01",
              "foundation",
              "Soil erosion is:",
              mcq([
                "Adding soil to a field",
                "The wearing away of topsoil by water, wind or overgrazing",
                "Ploughing a field deeply",
                "Planting trees",
              ], 1),
              "The wearing away of topsoil by water, wind or overgrazing",
              ["Recall the definition of soil erosion."],
            ),
            q1(
              "ss7a-soil-02",
              "foundation",
              "Which of these is a cause of soil erosion?",
              mcq([
                "Planting grass strips",
                "Deforestation and overgrazing",
                "Terracing",
                "Check dams",
              ], 1),
              "Deforestation and overgrazing",
              ["Erosion is caused by removing cover and disturbing soil."],
            ),
            q1(
              "ss7a-soil-03",
              "foundation",
              "Terracing is used to conserve soil mainly on:",
              mcq(["Flat land", "Steep slopes", "Deserts", "Lakes"], 1),
              "Steep slopes",
              ["Flat steps on slopes slow runoff and hold soil."],
            ),
            q1(
              "ss7a-soil-04",
              "foundation",
              "Afforestation means:",
              mcq([
                "Cutting down all trees",
                "Planting trees where there was no forest before",
                "Building dams",
                "Growing only crops",
              ], 1),
              "Planting trees where there was no forest before",
              ["Afforestation creates new forest; reforestation replaces cut forest."],
            ),
            q1(
              "ss7a-soil-05",
              "foundation",
              "Reforestation differs from afforestation because reforestation:",
              mcq([
                "Means planting on land that never had trees",
                "Means replanting trees where a forest was cut down",
                "Means cutting trees for timber",
                "Means growing crops only",
              ], 1),
              "Means replanting trees where a forest was cut down",
              ["Re-forestation replaces a forest that existed before."],
            ),
            q1(
              "ss7a-soil-06",
              "foundation",
              "Contour ploughing involves ploughing:",
              mcq([
                "Straight up and down the slope",
                "Along the curve of the land to slow water",
                "Only around trees",
                "Underwater",
              ], 1),
              "Along the curve of the land to slow water",
              ["Contour lines follow the shape of the land and trap runoff."],
            ),
            q1(
              "ss7a-soil-07",
              "foundation",
              "A check dam is:",
              mcq([
                "A wall built across a gully or stream to slow water and trap soil",
                "A type of tree",
                "A fishing net",
                "A road across a river",
              ], 0),
              "A wall built across a gully or stream to slow water and trap soil",
              ["Check dams reduce the speed of runoff."],
            ),
            q1(
              "ss7a-soil-08",
              "foundation",
              "Mulching helps conserve soil by:",
              mcq([
                "Making soil harder",
                "Covering the soil with crop residues to reduce evaporation and erosion",
                "Adding more rocks",
                "Flooding the field",
              ], 1),
              "Covering the soil with crop residues to reduce evaporation and erosion",
              ["A mulch layer protects soil from rain impact and sun."],
            ),
            q1(
              "ss7a-soil-09",
              "foundation",
              "Soil fertility means:",
              mcq([
                "Soil is very wet",
                "Soil can support healthy plant growth",
                "Soil is full of rocks",
                "Soil is new",
              ], 1),
              "Soil can support healthy plant growth",
              ["Fertile soil has nutrients plants need."],
            ),
            q1(
              "ss7a-soil-10",
              "foundation",
              "Name two methods of conserving soil.",
              text([
                "terracing and contour ploughing",
                "tree planting, terracing, check dams, mulching, cover crops",
                "afforestation and check dams",
              ]),
              "e.g. terracing and contour ploughing",
              ["Any two soil conservation methods."],
            ),
            q1(
              "ss7a-soil-11",
              "standard",
              "Study the flow chart. Which step is missing?",
              mcq([
                "Burn the field",
                "Build barriers such as terraces or check dams",
                "Cut all the trees",
                "Leave the soil bare",
              ], 1),
              "Build barriers such as terraces or check dams",
              ["Barriers slow runoff; this is the key conservation action."],
              flow("Steps of soil conservation (one step missing)", [
                ["Identify the problem", "Bare soil on a slope is washing away."],
                ["Cover the soil", "Plant cover crops or leave residues."],
                ["?"],
                ["Monitor", "Check each season whether soil is still being lost."],
              ]),
            ),
            q1(
              "ss7a-soil-12",
              "standard",
              "Why is soil conservation important for Kenya's food supply?",
              mcq([
                "It makes farms prettier",
                "Eroded soil cannot grow enough food, so conserving it keeps farms productive",
                "It helps only animals",
                "It has no effect on food",
              ], 1),
              "Eroded soil cannot grow enough food, so conserving it keeps farms productive",
              ["Soil is the base of agriculture."],
            ),
            q1(
              "ss7a-soil-13",
              "standard",
              "Study the table. Which cause is matched correctly with its effect?",
              mcq(
                [
                  "Deforestation - more fertile soil",
                  "Overgrazing - grass cover destroyed and soil exposed",
                  "Terracing - faster erosion",
                  "Check dams - more flooding",
                ],
                1,
              ),
              "Overgrazing - grass cover destroyed and soil exposed",
              ["Overgrazing removes the protective grass cover."],
              table(
                ["Cause", "Effect"],
                [
                  ["Deforestation", "More fertile soil"],
                  ["Overgrazing", "Grass cover destroyed and soil exposed"],
                  ["Terracing", "Faster erosion"],
                  ["Check dams", "More flooding"],
                ],
                "Causes and effects of soil loss",
              ),
            ),
            q1(
              "ss7a-soil-14",
              "standard",
              "Which method is most suitable for a farmer with a steep, erosion-prone field?",
              mcq([
                "Burning the vegetation",
                "Terracing and planting grass strips along contours",
                "Ploughing straight up and down",
                "Leaving the soil bare",
              ], 1),
              "Terracing and planting grass strips along contours",
              ["Both methods slow water and hold soil on slopes."],
            ),
            q1(
              "ss7a-soil-15",
              "standard",
              "Why do farmers plant trees along the edges of their fields?",
              mcq([
                "Only for decoration",
                "Tree roots hold soil, provide shade and act as windbreaks",
                "To block the road",
                "To make the land look green for visitors",
              ], 1),
              "Tree roots hold soil, provide shade and act as windbreaks",
              ["Boundary trees protect soil from wind and water."],
            ),
            q1(
              "ss7a-soil-16",
              "standard",
              "Gully erosion can be controlled by:",
              mcq([
                "Throwing rubbish into the gully",
                "Planting grass, building check dams and filling gullies with soil",
                "Cutting trees around the gully",
                "Ignoring it",
              ], 1),
              "Planting grass, building check dams and filling gullies with soil",
              ["Vegetation and barriers stabilise gullies."],
            ),
            q1(
              "ss7a-soil-17",
              "standard",
              "A farmer plants 5 rows of trees with 40 trees in each row. How many trees are planted?",
              num(200),
              "200 trees",
              ["Multiply rows by trees per row: 5 x 40 = 200."],
            ),
            q1(
              "ss7a-soil-18",
              "standard",
              "Overgrazing harms soil mainly because it:",
              mcq([
                "Adds more grass",
                "Removes the grass cover, leaving soil exposed to erosion",
                "Makes animals stronger",
                "Improves soil fertility",
              ], 1),
              "Removes the grass cover, leaving soil exposed to erosion",
              ["Without grass, rain and wind wash soil away."],
            ),
            q1(
              "ss7a-soil-19",
              "standard",
              "What is agroforestry?",
              mcq([
                "Growing only trees for timber",
                "Growing trees and crops together on the same land",
                "Cutting all trees for farming",
                "Keeping animals in forests",
              ], 1),
              "Growing trees and crops together on the same land",
              ["Agroforestry combines trees and agriculture for mutual benefit."],
            ),
            q1(
              "ss7a-soil-20",
              "standard",
              "The best time to plant trees for conservation is:",
              mcq(["During the dry season only", "At the start of the rainy season", "Never", "After harvest only"], 1),
              "At the start of the rainy season",
              ["Rain helps young trees establish roots."],
            ),
            bq({
              key: "ss7a-soil-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'Trees on a farm are a waste of land that could grow crops.' Do you agree? Give two reasons.",
              answer: text([
                "disagree because trees hold soil, provide shade, windbreaks and extra income from timber or fruit",
                "trees protect crops from wind and erosion and can earn money, so they are not wasted land",
              ]),
              finalAnswer:
                "Disagree: trees protect soil and crops, reduce wind damage and can provide income",
              steps: [
                ["State a position.", "Trees on farms have real benefits.", "B1"],
                ["Give protection reasons.", "Roots hold soil; canopy reduces wind and evaporation.", "M1"],
                ["Give economic reasons.", "Timber, fruit, medicine or shade for crops add value.", "A1"],
              ],
              notes: ["Accept either agree with strong counter-reasons or disagree with benefits."],
            }),
            bq({
              key: "ss7a-soil-22",
              difficulty: "advanced",
              prompt:
                "A farmer owns a steep 2-hectare field that loses soil every rainy season. Design a simple conservation plan for the field.",
              answer: text([
                "terrace the slope, plant grass strips and trees along contours, use cover crops and control grazing",
                "build terraces and check dams, plant trees and grass, keep soil covered with crops or mulch",
              ]),
              finalAnswer:
                "Terrace the slope, plant grass strips and trees along contours, and keep soil covered",
              steps: [
                ["Identify the main problem.", "Steep bare slope loses soil to rain.", "B1"],
                ["Propose structural measures.", "Terraces or contour bunds slow water.", "M1"],
                ["Propose cover measures.", "Grass strips, trees and cover crops hold soil.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-soil-23",
              difficulty: "advanced",
              prompt:
                "Explain the chain of events from deforestation to food shortage in a Kenyan district.",
              answer: text([
                "cutting trees removes roots that hold soil, so rain washes soil into rivers, farms lose fertility and harvests fall",
                "deforestation leads to erosion, loss of fertile soil, lower crop yields and less food",
              ]),
              finalAnswer:
                "Deforestation → soil erosion → loss of fertility → lower yields → food shortage",
              steps: [
                ["Link deforestation to erosion.", "Tree roots no longer hold the soil.", "M1"],
                ["Link erosion to fertility.", "Topsoil carrying nutrients is washed away.", "M1"],
                ["Link fertility to food.", "Less fertile soil means smaller harvests.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-soil-24",
              difficulty: "advanced",
              prompt:
                "Compare terracing and contour ploughing as soil conservation methods. Which would you recommend for a moderately sloping field and why?",
              answer: text([
                "contour ploughing is cheaper and easier for moderate slopes while terracing suits very steep land; contour ploughing is recommended for moderate slopes",
                "for moderate slopes contour ploughing is simpler and cheaper; terracing is better for steep slopes",
              ]),
              finalAnswer:
                "Contour ploughing is recommended for moderate slopes: simpler and cheaper than terracing",
              steps: [
                ["Describe terracing.", "Flat steps cut into the slope; strong but labour-intensive.", "B1"],
                ["Describe contour ploughing.", "Plough along contour lines; simpler but weaker on steep land.", "B1"],
                ["Make a recommendation.", "For moderate slopes, contour ploughing balances cost and protection.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "water-conservation-and-pollution",
          title: "Water conservation and pollution",
          summary:
            "Describe methods of conserving and harvesting water, and identify the causes and effects of water pollution.",
          lesson: {
            objectives: [
              "Define water conservation and water harvesting",
              "Identify sources and effects of water pollution",
              "Describe ways to reduce pollution and save water",
            ],
            explanation: [
              "Water conservation means using water carefully so that enough remains for people, animals, crops and the environment. Methods include fixing leaking pipes, taking shorter showers, using drip irrigation on farms, recycling water in industries and harvesting rainwater.",
              "Rainwater harvesting collects rain from roofs into tanks or dams for later use. In Kenya, many rural homes, schools and farms harvest rain because rivers and piped water may be far away or unreliable. Dams like Masinga store river water for drinking, farming and electricity.",
              "Water pollution is the contamination of water by harmful substances. Sources include factories dumping chemicals, farms using too much fertiliser and pesticide, homes releasing sewage and detergent, and mining washing mud into rivers. Polluted water spreads diseases like cholera and diarrhoea, kills fish and makes water unsafe.",
              "To fight pollution, treat sewage before releasing it, control factory waste, use chemicals carefully on farms and avoid throwing rubbish into rivers. To conserve water, fix leaks, use water-saving devices, plant drought-resistant crops and recharge groundwater by letting rain soak into the ground.",
            ],
            keyFacts: [
              { title: "Water conservation", statement: "Using water wisely so enough remains for people and nature." },
              { title: "Rainwater harvesting", statement: "Collecting rain from roofs into tanks or dams for later use." },
              { title: "Water pollution", statement: "Contamination of water by chemicals, sewage, waste or mud." },
              { title: "Water-borne diseases", statement: "Illnesses spread by contaminated water, such as cholera." },
            ],
            workedExample: {
              problem:
                "A river near a town is becoming dirty and fish are dying. Identify two possible causes and two actions residents can take.",
              steps: [
                "Causes: factories dumping chemicals and homes releasing untreated sewage.",
                "Actions: report polluters to authorities and stop pouring waste into the river; treat water before use.",
              ],
              answer:
                "Causes: industrial chemicals and sewage; actions: report and stop dumping, treat water",
            },
            commonMistakes: [
              "Thinking rainwater can be drunk without treatment",
              "Believing a little pollution does not matter because rivers are big",
              "Confusing water conservation with water wastage",
            ],
            realLifeLink:
              "In many Kenyan schools and homes, plastic tanks on roofs harvest rain during the long rains, providing water for the dry season.",
            diagrams: [waterFlow, pollutionTable],
          },
          principles: [
            { kind: "definition", title: "Water conservation", statement: "Using water carefully so it lasts for people and the environment." },
            { kind: "principle", title: "Polluter pays", statement: "Those who pollute water must pay for cleaning it or face penalties." },
            { kind: "principle", title: "Multiple barriers", statement: "Saving water needs many small actions by many people." },
          ],
          questions: [
            q1(
              "ss7a-water-01",
              "foundation",
              "Water conservation means:",
              mcq([
                "Using as much water as possible",
                "Using water carefully so enough remains for everyone",
                "Building more dams only",
                "Drinking more water",
              ], 1),
              "Using water carefully so enough remains for everyone",
              ["Recall the definition of water conservation."],
            ),
            q1(
              "ss7a-water-02",
              "foundation",
              "Rainwater harvesting is:",
              mcq([
                "Waiting for rivers to flood",
                "Collecting rain from roofs into tanks or dams for later use",
                "Drilling deep boreholes",
                "Buying water from shops",
              ], 1),
              "Collecting rain from roofs into tanks or dams for later use",
              ["Harvesting stores rain for dry periods."],
            ),
            q1(
              "ss7a-water-03",
              "foundation",
              "Water pollution is:",
              mcq([
                "Cleaning a river",
                "Contamination of water by harmful substances",
                "Drinking clean water",
                "Building a dam",
              ], 1),
              "Contamination of water by harmful substances",
              ["Pollution makes water unsafe or harmful."],
              pollutionTable,
            ),
            q1(
              "ss7a-water-04",
              "foundation",
              "Which is a source of water pollution?",
              mcq([
                "Planting trees",
                "Factories dumping chemicals and homes releasing sewage",
                "Harvesting rainwater",
                "Treating water",
              ], 1),
              "Factories dumping chemicals and homes releasing sewage",
              ["Industrial and domestic waste contaminate water."],
              pollutionTable,
            ),
            q1(
              "ss7a-water-05",
              "foundation",
              "Cholera is an example of a:",
              mcq(["Water-borne disease", "Air disease", "Skin disease", "Bone disease"], 0),
              "Water-borne disease",
              ["Cholera spreads through contaminated water."],
            ),
            q1(
              "ss7a-water-06",
              "foundation",
              "Dams like Masinga are built mainly to:",
              mcq([
                "Stop all rivers",
                "Store water for drinking, farming and electricity",
                "Make fishing easier only",
                "Block rainfall",
              ], 1),
              "Store water for drinking, farming and electricity",
              ["Dams store and regulate river water."],
            ),
            q1(
              "ss7a-water-07",
              "foundation",
              "Water treatment is done to:",
              mcq([
                "Make water taste sweet",
                "Remove dirt and kill germs so water is safe",
                "Cool the water",
                "Add colour",
              ], 1),
              "Remove dirt and kill germs so water is safe",
              ["Treatment makes water safe to drink."],
              waterFlow,
            ),
            q1(
              "ss7a-water-08",
              "foundation",
              "Drip irrigation saves water by:",
              mcq([
                "Flooding the whole field",
                "Delivering water drop by drop directly to plant roots",
                "Using no water at all",
                "Spraying water into the air",
              ], 1),
              "Delivering water drop by drop directly to plant roots",
              ["Drip systems waste almost no water through evaporation."],
            ),
            q1(
              "ss7a-water-09",
              "foundation",
              "Groundwater is water found:",
              mcq(["Only in rivers", "Underground in soil and rock", "Only in clouds", "In tanks only"], 1),
              "Underground in soil and rock",
              ["Wells and boreholes tap groundwater."],
            ),
            q1(
              "ss7a-water-10",
              "foundation",
              "Name two ways a household can conserve water.",
              text([
                "fixing leaks and turning off taps",
                "repairing leaks, shorter showers, reusing water",
                "closing taps and using a bucket",
              ]),
              "e.g. fixing leaks and turning off taps",
              ["Any two sensible water-saving actions."],
            ),
            q1(
              "ss7a-water-11",
              "standard",
              "Study the flow chart. Which step is missing from water treatment?",
              mcq([
                "Boiling all the water forever",
                "Filtering and settling to remove mud and particles",
                "Adding sugar",
                "Painting the tank",
              ], 1),
              "Filtering and settling to remove mud and particles",
              ["Physical removal of particles comes before disinfection."],
              waterFlowMissing,
            ),
            q1(
              "ss7a-water-12",
              "standard",
              "A factory pours waste chemicals into a river. This is an example of:",
              mcq(["Water conservation", "Industrial water pollution", "Rainwater harvesting", "Water treatment"], 1),
              "Industrial water pollution",
              ["Factory chemicals are a major pollutant."],
              pollutionTable,
            ),
            q1(
              "ss7a-water-13",
              "standard",
              "Why must river water be treated before drinking?",
              mcq([
                "To make it colder",
                "Because it may contain germs, chemicals and dirt",
                "To make it blue",
                "Treatment is optional always",
              ], 1),
              "Because it may contain germs, chemicals and dirt",
              ["Untreated water can carry disease."],
            ),
            q1(
              "ss7a-water-14",
              "standard",
              "Which of the following is NOT a common water pollutant?",
              mcq(["Sewage", "Industrial chemicals", "Clean rainwater", "Pesticide runoff"], 2),
              "Clean rainwater",
              ["Rainwater itself is not a pollutant, though it may carry dust."],
            ),
            q1(
              "ss7a-water-15",
              "standard",
              "Study the table. Which polluter-effect pair is correct?",
              mcq(
                [
                  "Farms - no effect on water",
                  "Factories - chemicals kill fish and poison people",
                  "Homes - nothing harmful",
                  "Rain - always pure",
                ],
                1,
              ),
              "Factories - chemicals kill fish and poison people",
              ["Industrial waste is highly toxic to water life."],
              table(
                ["Polluter", "Effect"],
                [
                  ["Farms", "No effect on water"],
                  ["Factories", "Chemicals kill fish and poison people"],
                  ["Homes", "Nothing harmful"],
                  ["Rain", "Always pure"],
                ],
                "Polluter and effect",
              ),
            ),
            q1(
              "ss7a-water-16",
              "standard",
              "A leaking tap loses 2 litres of water every minute. How much water is wasted in 15 minutes?",
              num(30, "litres"),
              "30 litres",
              ["Multiply rate by time: 2 x 15 = 30 litres."],
            ),
            q1(
              "ss7a-water-17",
              "standard",
              "Groundwater from a borehole usually needs treatment mainly because it may contain:",
              mcq([
                "Too much colour only",
                "Germs, minerals and chemicals from the soil",
                "Nothing at all",
                "Only sand",
              ], 1),
              "Germs, minerals and chemicals from the soil",
              ["Underground water picks up natural and human-made substances."],
            ),
            q1(
              "ss7a-water-18",
              "standard",
              "Which is the best way for a school to conserve water?",
              mcq([
                "Leave all taps running",
                "Fix leaks, use water-saving taps and educate students",
                "Wash cars with hoses daily",
                "Ignore broken pipes",
              ], 1),
              "Fix leaks, use water-saving taps and educate students",
              ["Combining repairs and behaviour change saves most water."],
            ),
            q1(
              "ss7a-water-19",
              "standard",
              "Explain two harmful effects of water pollution.",
              text([
                "it spreads diseases like cholera and kills fish and plants",
                "people get sick, fish die, and water becomes unsafe for drinking and farming",
              ]),
              "Disease spread and death of aquatic life",
              ["Any two valid effects: health, ecology, farming."],
            ),
            q1(
              "ss7a-water-20",
              "standard",
              "Farmers can reduce water pollution from their land by:",
              mcq([
                "Using more fertiliser",
                "Using fertiliser and pesticides carefully and planting buffer zones",
                "Washing chemicals into rivers",
                "Burning crop waste near rivers",
              ], 1),
              "Using fertiliser and pesticides carefully and planting buffer zones",
              ["Careful chemical use and vegetation strips reduce runoff."],
            ),
            bq({
              key: "ss7a-water-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the benefit of installing a rainwater harvesting tank in a rural Kenyan home that is far from a piped water supply.",
              answer: text([
                "it provides water during dry seasons, reduces walking to fetch water and lowers cost, but the tank needs maintenance and may run dry in long droughts",
                "harvesting rain saves time and money and gives a dry-season reserve though capacity is limited",
              ]),
              finalAnswer:
                "A rain tank gives a dry-season reserve and saves time and money, though capacity is limited",
              steps: [
                ["Identify benefits.", "Reliable dry-season water, less walking, lower cost.", "M1"],
                ["Identify limits.", "Tank size is finite; long droughts can empty it.", "M1"],
                ["Conclude.", "Overall a valuable investment if maintained properly.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-water-22",
              difficulty: "advanced",
              prompt:
                "A factory is caught dumping untreated waste into a river that supplies a downstream town. Explain two harms and suggest two actions.",
              answer: text([
                "harms: people downstream drink poisoned water and fish die; actions: stop the dumping, treat waste, and punish or fine the factory",
                "disease and dead fish downstream; actions: halt discharge, treat effluent, enforce penalties",
              ]),
              finalAnswer:
                "Harm: poisoned water and dead fish; action: stop dumping, treat waste and enforce the law",
              steps: [
                ["Give harm one.", "Downstream users get sick from contaminated water.", "M1"],
                ["Give harm two.", "Fish and other water life die; farming suffers.", "M1"],
                ["Suggest two actions.", "Stop discharge, treat waste, report and enforce penalties.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-water-23",
              difficulty: "advanced",
              prompt:
                "Design a simple three-step plan for a household to reduce water use and pollution.",
              answer: text([
                "repair leaks and turn off taps, avoid pouring waste or chemicals down drains, and harvest rainwater or reuse greywater",
                "fix leaks, keep drains clean of chemicals, and store rain for reuse",
              ]),
              finalAnswer:
                "Repair leaks, keep waste out of drains, and harvest or reuse water",
              steps: [
                ["Conservation step.", "Fix leaks and close taps while brushing or washing.", "B1"],
                ["Pollution step.", "Do not pour chemicals or waste into drains or rivers.", "B1"],
                ["Supply step.", "Harvest rain or reuse greywater for gardens.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-water-24",
              difficulty: "advanced",
              prompt:
                "Compare dams and rainwater harvesting as ways of securing water in Kenya. Which suits a rural family better and why?",
              answer: text([
                "rainwater harvesting suits a rural family because it is cheap, local and serves one household, while dams serve whole regions but need big investment",
                "a family tank is affordable and private; dams are for national supply and too costly for one family",
              ]),
              finalAnswer:
                "Rainwater harvesting suits a rural family: cheap, local and household-scale",
              steps: [
                ["Describe dams.", "Large structures storing river water for many users; costly to build.", "B1"],
                ["Describe harvesting.", "Small tanks collect roof rain for one home; cheap and local.", "B1"],
                ["Recommend.", "For a rural family, rainwater harvesting is the practical choice.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "sustainable-development",
      title: "Sustainable Development",
      description:
        "Explain sustainable development, renewable and non-renewable resources, and the role of waste management and the 3Rs in protecting the environment.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sustainable-development-and-renewable-resources",
          title: "Sustainable development and renewable resources",
          summary:
            "Define sustainable development, distinguish renewable from non-renewable resources, and explain why development must meet today's needs without harming the future.",
          lesson: {
            objectives: [
              "Define sustainable development",
              "Distinguish renewable from non-renewable resources",
              "Explain why Kenya must develop without destroying its environment",
            ],
            explanation: [
              "Sustainable development means meeting the needs of people today without harming the ability of future generations to meet their own needs. It requires balancing economic growth, social wellbeing and environmental protection — Kenya cannot develop at the expense of its forests, water and wildlife.",
              "Renewable resources are replaced by nature: water, forests, soil, fish and sunlight. They are sustainable only if we use them no faster than nature replaces them. Non-renewable resources — gold, coal, petroleum and limestone — exist in fixed amounts and cannot be replaced once used up.",
              "Overexploitation means using a resource faster than it can renew or replacing it faster than it forms. Cutting forests faster than trees grow, fishing beyond sustainable limits and burning charcoal faster than wood regrows are examples. Overexploitation turns renewable resources into scarce ones.",
              "Sustainable practices in Kenya include planting trees while farming (agroforestry), using geothermal and solar energy, managing fish stocks in Lake Victoria, eco-tourism that funds conservation, and recycling waste. These practices let Kenya grow economically while keeping its natural wealth for the future.",
            ],
            keyFacts: [
              { title: "Sustainable development", statement: "Meeting today's needs without harming future generations' ability to meet theirs." },
              { title: "Renewable resource", statement: "A resource nature replaces, such as water, forests and fish." },
              { title: "Non-renewable resource", statement: "A resource that cannot be replaced, such as gold and petroleum." },
              { title: "Overexploitation", statement: "Using a resource faster than it can be replaced." },
            ],
            workedExample: {
              problem:
                "A fishery in Lake Victoria catches more fish each year until stocks collapse. Is this sustainable? Classify fish as a resource and suggest a fix.",
              steps: [
                "Fish are renewable because they breed each season.",
                "Catching faster than they breed is overexploitation — not sustainable.",
                "Fix: set catch limits and closed seasons so stocks recover.",
              ],
              answer:
                "Not sustainable: fish are renewable but were overexploited; fix with catch limits",
            },
            commonMistakes: [
              "Thinking sustainable means no development at all",
              "Believing all natural resources are unlimited",
              "Confusing renewable with non-renewable resources",
            ],
            realLifeLink:
              "Kenya's 'tree planting days' and the Green Belt legacy show sustainability in action: millions of seedlings are planted each year to restore forests and catchments.",
            diagrams: [susFlow, renewTable],
          },
          principles: [
            { kind: "definition", title: "Sustainable development", statement: "Development that meets present needs without compromising the future." },
            { kind: "principle", title: "Balance", statement: "Growth must be balanced with conservation of resources." },
            { kind: "principle", title: "Intergenerational equity", statement: "Future generations have an equal right to natural resources." },
          ],
          questions: [
            q1(
              "ss7a-sus-01",
              "foundation",
              "Sustainable development means:",
              mcq([
                "Developing as fast as possible",
                "Meeting today's needs without harming future generations",
                "Stopping all development",
                "Using all resources today",
              ], 1),
              "Meeting today's needs without harming future generations",
              ["Recall the definition of sustainable development."],
              susFlow,
            ),
            q1(
              "ss7a-sus-02",
              "foundation",
              "A renewable resource is one that:",
              mcq([
                "Cannot be replaced",
                "Nature replaces or renews",
                "Is always expensive",
                "Comes from mines",
              ], 1),
              "Nature replaces or renews",
              ["Renewable resources replenish naturally."],
              renewTable,
            ),
            q1(
              "ss7a-sus-03",
              "foundation",
              "Which is a non-renewable resource?",
              mcq(["Sunlight", "River water", "Petroleum", "Forest trees"], 2),
              "Petroleum",
              ["Oil formed millions of years ago and cannot be replaced."],
              renewTable,
            ),
            q1(
              "ss7a-sus-04",
              "foundation",
              "Future generations in sustainable development refers to:",
              mcq([
                "People alive today only",
                "People who will live after us",
                "Animals only",
                "Companies",
              ], 1),
              "People who will live after us",
              ["Sustainability includes people not yet born."],
            ),
            q1(
              "ss7a-sus-05",
              "foundation",
              "Sustainable development requires balancing:",
              mcq([
                "Only economic growth",
                "Economic growth, social wellbeing and environmental protection",
                "Only environmental protection",
                "Only politics",
              ], 1),
              "Economic growth, social wellbeing and environmental protection",
              ["The three pillars must all be served."],
            ),
            q1(
              "ss7a-sus-06",
              "foundation",
              "Which is a sustainable practice?",
              mcq([
                "Cutting all trees for charcoal",
                "Planting trees while farming",
                "Dumping waste in rivers",
                "Overfishing every season",
              ], 1),
              "Planting trees while farming",
              ["Agroforestry combines production with conservation."],
            ),
            q1(
              "ss7a-sus-07",
              "foundation",
              "Overexploitation means:",
              mcq([
                "Using a resource very little",
                "Using a resource faster than it can be replaced",
                "Sharing a resource fairly",
                "Protecting a resource",
              ], 1),
              "Using a resource faster than it can be replaced",
              ["Overexploitation exhausts renewable resources."],
            ),
            q1(
              "ss7a-sus-08",
              "foundation",
              "Geothermal energy is renewable because:",
              mcq([
                "It uses coal",
                "The earth keeps producing heat naturally",
                "It comes from trees",
                "It is imported",
              ], 1),
              "The earth keeps producing heat naturally",
              ["Geothermal heat is continuously regenerated."],
            ),
            q1(
              "ss7a-sus-09",
              "foundation",
              "Overfishing in Lake Victoria can lead to:",
              mcq([
                "More fish forever",
                "Fish stocks collapsing and less food and income for fishermen",
                "Cleaner water",
                "No change",
              ], 1),
              "Fish stocks collapsing and less food and income for fishermen",
              ["Fishing beyond breeding capacity destroys the resource."],
            ),
            q1(
              "ss7a-sus-10",
              "foundation",
              "Name two sustainable practices in Kenya.",
              text([
                "tree planting and geothermal energy",
                "agroforestry, recycling, solar power, eco-tourism",
                "rainwater harvesting and afforestation",
              ]),
              "e.g. tree planting and geothermal energy",
              ["Any two practices that meet needs without harming the environment."],
            ),
            q1(
              "ss7a-sus-11",
              "standard",
              "Study the flow chart. Which step completes the path to sustainable development?",
              mcq([
                "Use everything today",
                "Review and adjust so future generations also benefit",
                "Stop all farming",
                "Ignore the environment",
              ], 1),
              "Review and adjust so future generations also benefit",
              ["Sustainability is an ongoing cycle of review and care."],
              flow("Steps to sustainable development", [
                ["Assess resources", "Know what the community has and needs."],
                ["Plan wisely", "Decide how to use resources without wasting them."],
                ["Use carefully", "Take only what is needed and protect what remains."],
                ["?"],
              ]),
            ),
            q1(
              "ss7a-sus-12",
              "standard",
              "How does sustainable development differ from simple conservation?",
              mcq([
                "They mean exactly the same",
                "Conservation protects resources; sustainable development also allows wise economic and social development",
                "Sustainable development means no growth",
                "Conservation means using everything",
              ], 1),
              "Conservation protects resources; sustainable development also allows wise economic and social development",
              ["Conservation is one part of the wider idea of sustainability."],
            ),
            q1(
              "ss7a-sus-13",
              "standard",
              "Study the table. Which resource is renewable?",
              mcq(["Coal", "Gold", "Fish", "Petroleum"], 2),
              "Fish",
              ["Fish breed each season but need management."],
              renewTable,
            ),
            q1(
              "ss7a-sus-14",
              "standard",
              "Why does Kenya need sustainable development?",
              mcq([
                "To stop all progress",
                "To grow economically while keeping forests, water and wildlife for the future",
                "Only to please tourists",
                "Because resources are unlimited",
              ], 1),
              "To grow economically while keeping forests, water and wildlife for the future",
              ["Development without sustainability destroys the resources it depends on."],
            ),
            q1(
              "ss7a-sus-15",
              "standard",
              "Between charcoal cooking and solar cooking, the more sustainable choice is:",
              mcq([
                "Charcoal because it is cheap",
                "Solar because it does not cut trees and does not pollute",
                "Both are equal",
                "Neither matters",
              ], 1),
              "Solar because it does not cut trees and does not pollute",
              ["Solar is renewable and clean; charcoal drives deforestation."],
            ),
            q1(
              "ss7a-sus-16",
              "standard",
              "Which of the following is an example of NON-sustainable practice?",
              mcq([
                "Planting trees",
                "Cutting all trees for charcoal with no replacement",
                "Using solar lamps",
                "Harvesting rainwater",
              ], 1),
              "Cutting all trees for charcoal with no replacement",
              ["It uses a renewable resource faster than it renews."],
            ),
            q1(
              "ss7a-sus-17",
              "standard",
              "Afforestation supports sustainable development because it:",
              mcq([
                "Destroys habitats",
                "Restores forests that catch water, hold soil and provide timber",
                "Uses up minerals",
                "Pollutes rivers",
              ], 1),
              "Restores forests that catch water, hold soil and provide timber",
              ["New forests rebuild natural capital."],
            ),
            q1(
              "ss7a-sus-18",
              "standard",
              "Eco-tourism is sustainable because it:",
              mcq([
                "Destroys wildlife habitats",
                "Earns income for communities while protecting the animals tourists come to see",
                "Uses no resources",
                "Only benefits foreigners",
              ], 1),
              "Earns income for communities while protecting the animals tourists come to see",
              ["It links economic benefit to conservation."],
            ),
            q1(
              "ss7a-sus-19",
              "standard",
              "Explain two reasons why Kenya should conserve non-renewable resources like minerals and petroleum.",
              text([
                "they cannot be replaced once used and future generations will need them for industry and energy",
                "once finished they are gone forever so we must use them wisely and find alternatives",
              ]),
              "They cannot be replaced, so future generations will lack them",
              ["Any two reasons centred on finite supply and future need."],
            ),
            q1(
              "ss7a-sus-20",
              "standard",
              "A tea estate plants shade trees among the bushes. This is an example of:",
              mcq([
                "Unsustainable farming",
                "Sustainable land use that protects soil and improves the crop",
                "Deforestation",
                "Mining",
              ], 1),
              "Sustainable land use that protects soil and improves the crop",
              ["Trees among crops conserve soil and can improve tea quality."],
            ),
            bq({
              key: "ss7a-sus-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the claim: 'A country should use all its resources now because they belong to us.' Do you agree? Give two reasons.",
              answer: text([
                "disagree because resources also belong to future generations and using them all now leaves nothing for tomorrow",
                "resources are borrowed from future generations so we must leave enough for them",
              ]),
              finalAnswer:
                "Disagree: resources must be shared with future generations",
              steps: [
                ["State a position.", "Resources are not ours alone.", "B1"],
                ["Give the intergenerational reason.", "Future Kenyans need the same forests, water and minerals.", "M1"],
                ["Give the practical reason.", "Using everything now causes scarcity, conflict and collapse of industries.", "A1"],
              ],
              notes: ["Accept strong counter-arguments if the learner defends limited use with conservation."],
            }),
            bq({
              key: "ss7a-sus-22",
              difficulty: "advanced",
              prompt:
                "A tea company wants to expand its estate by clearing a nearby forest. Evaluate this plan and suggest a sustainable alternative.",
              answer: text([
                "clearing forest causes erosion, less water and lost biodiversity; alternative is expand onto already degraded land or use agroforestry",
                "the plan is unsustainable because forests provide services worth more than short-term gain; use degraded land instead",
              ]),
              finalAnswer:
                "Unsustainable: forest loss harms water and soil; expand on degraded land instead",
              steps: [
                ["Identify the cost.", "Forest loss means erosion, less water and lost habitat.", "M1"],
                ["Identify the gain.", "More tea land gives short-term income.", "B1"],
                ["Suggest alternative.", "Use already cleared or degraded land; plant shade trees.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-sus-23",
              difficulty: "advanced",
              prompt:
                "A community depends on a forest for firewood, timber and water. Design a plan for using the forest sustainably for the next 20 years.",
              answer: text([
                "limit cutting to what regrows, plant new trees each year, protect the water catchment, and find alternative energy like solar or efficient stoves",
                "set sustainable harvest limits, replant trees, guard the catchment and reduce firewood demand",
              ]),
              finalAnswer:
                "Harvest within regrowth limits, replant yearly, protect the catchment and reduce firewood demand",
              steps: [
                ["Set harvest rules.", "Cut only what the forest can replace each year.", "B1"],
                ["Restore the forest.", "Plant seedlings annually to replace what is cut.", "B1"],
                ["Protect and reduce demand.", "Guard the catchment and promote solar or efficient stoves.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-sus-24",
              difficulty: "advanced",
              prompt:
                "Argue why Kenya should conserve non-renewable energy sources such as petroleum even though it imports most of its fuel.",
              answer: text([
                "petroleum is finite worldwide, prices keep rising and future generations will need alternatives; conserving now through efficiency and renewables reduces dependence",
                "oil will run out and be costly; efficient use and solar/geothermal now means less suffering later",
              ]),
              finalAnswer:
                "Petroleum is finite and costly; conserving it and switching to renewables protects the future",
              steps: [
                ["State the scarcity argument.", "Oil formed over millions of years and cannot be replaced.", "M1"],
                ["State the economic argument.", "Imports cost foreign exchange and prices keep rising.", "M1"],
                ["State the future argument.", "Conserving now and adopting renewables secures energy for tomorrow.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "waste-management-and-recycling",
          title: "Waste management and recycling",
          summary:
            "Describe the types of waste, the 3Rs (reduce, reuse, recycle), composting and safe disposal methods in Kenyan communities.",
          lesson: {
            objectives: [
              "Define waste and identify its types",
              "Explain the 3Rs: reduce, reuse, recycle",
              "Describe composting and safe disposal of hazardous waste",
            ],
            explanation: [
              "Waste is any material people no longer need and throw away. It comes in types: organic waste like leftover food and crop remains; recyclable waste like paper, plastic bottles, cans and glass; hazardous waste like batteries, broken electronics and chemicals; and non-recyclable waste like broken ceramics and some plastics.",
              "The 3Rs form a cycle that reduces waste. Reduce means using less — buying only what you need and avoiding disposable items. Reuse means using items again — refilling bottles, mending clothes, using boxes for storage. Recycle means turning waste into new products — paper into new paper, plastic bottles into furniture or fencing posts.",
              "Composting is a way of recycling organic waste. Food scraps, leaves and manure are piled in a compost heap where tiny organisms break them down into rich manure for farms and gardens. Composting reduces the amount of waste going to dumpsites and gives farmers free fertiliser.",
              "Safe waste management also means separating waste at source, taking hazardous waste like batteries and e-waste to designated collection points, and using landfills properly. Open burning and dumping in rivers or open fields pollute air, water and soil. Cities like Nairobi manage large dumpsites, but every household and school can reduce what reaches them.",
            ],
            keyFacts: [
              { title: "Waste", statement: "Material people no longer need and throw away." },
              { title: "3Rs", statement: "Reduce, reuse and recycle — in that order of priority." },
              { title: "Composting", statement: "Breaking down organic waste into manure using tiny organisms." },
              { title: "Hazardous waste", statement: "Waste that can harm people or the environment, such as batteries and chemicals." },
            ],
            workedExample: {
              problem:
                "A household throws away food scraps, old newspapers, plastic bottles and a broken phone battery each week. Suggest the best handling for each.",
              steps: [
                "Food scraps: compost them.",
                "Newspapers and bottles: recycle them.",
                "Battery: take it to a hazardous waste collection point.",
              ],
              answer:
                "Compost food scraps; recycle newspapers and bottles; safely dispose of the battery",
            },
            commonMistakes: [
              "Thinking recycling is the first and only solution — reducing comes first",
              "Burning waste thinking it disappears — smoke pollutes the air",
              "Mixing hazardous waste with ordinary rubbish",
            ],
            realLifeLink:
              "Many Kenyan schools now compost food waste from kitchens and use the manure on school gardens, teaching learners practical sustainability.",
            diagrams: [threeRs, wasteTable],
          },
          principles: [
            { kind: "definition", title: "Waste", statement: "Unwanted material that must be handled safely." },
            { kind: "principle", title: "Hierarchy", statement: "Reduce first, then reuse, then recycle — prevention beats cure." },
            { kind: "principle", title: "Segregation", statement: "Separating waste at source makes recycling and safe disposal possible." },
          ],
          questions: [
            q1(
              "ss7a-waste-01",
              "foundation",
              "Waste is:",
              mcq([
                "Anything useful",
                "Material people no longer need and throw away",
                "Only plastic",
                "Money",
              ], 1),
              "Material people no longer need and throw away",
              ["Recall the definition of waste."],
            ),
            q1(
              "ss7a-waste-02",
              "foundation",
              "Which of these is organic waste?",
              mcq(["Plastic bottle", "Leftover food", "Broken glass", "Old batteries"], 1),
              "Leftover food",
              ["Organic waste comes from living things and can compost."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-03",
              "foundation",
              "The 3Rs of waste management are:",
              mcq([
                "Read, write, run",
                "Reduce, reuse, recycle",
                "Rain, river, road",
                "Rot, rust, rain",
              ], 1),
              "Reduce, reuse, recycle",
              ["The 3Rs form a cycle that minimises waste."],
              threeRs,
            ),
            q1(
              "ss7a-waste-04",
              "foundation",
              "Composting is:",
              mcq([
                "Burning waste",
                "Breaking down organic waste into manure",
                "Throwing waste in rivers",
                "Burying plastic",
              ], 1),
              "Breaking down organic waste into manure",
              ["Tiny organisms decompose food scraps into fertiliser."],
            ),
            q1(
              "ss7a-waste-05",
              "foundation",
              "Recycling means:",
              mcq([
                "Throwing things away",
                "Turning waste into new products",
                "Buying new things",
                "Burning rubbish",
              ], 1),
              "Turning waste into new products",
              ["Recycling gives waste a second life."],
              threeRs,
            ),
            q1(
              "ss7a-waste-06",
              "foundation",
              "Hazardous waste includes:",
              mcq([
                "Paper",
                "Batteries, chemicals and broken electronics",
                "Banana peels",
                "Newspaper",
              ], 1),
              "Batteries, chemicals and broken electronics",
              ["Hazardous waste can poison people and the environment."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-07",
              "foundation",
              "Littering causes:",
              mcq([
                "Cleaner towns",
                "Blocked drains, disease and a dirty environment",
                "More jobs",
                "Nothing bad",
              ], 1),
              "Blocked drains, disease and a dirty environment",
              ["Rubbish in drains causes floods and spreads germs."],
            ),
            q1(
              "ss7a-waste-08",
              "foundation",
              "Segregation at source means:",
              mcq([
                "Throwing everything together",
                "Separating different types of waste where it is produced",
                "Hiding waste",
                "Buying less",
              ], 1),
              "Separating different types of waste where it is produced",
              ["Sorting at home or school makes recycling possible."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-09",
              "foundation",
              "Which of these can be recycled?",
              mcq(["Plastic bottles", "Food scraps", "Used cooking oil only", "Nothing"], 0),
              "Plastic bottles",
              ["Many plastics, metals, glass and paper can be recycled."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-10",
              "foundation",
              "Name two materials that can be recycled.",
              text([
                "paper and plastic",
                "plastic bottles, cans, glass, paper, metals",
                "glass and metal cans",
              ]),
              "e.g. paper and plastic",
              ["Any two recyclable materials."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-11",
              "standard",
              "Study the cycle diagram. Which step should come FIRST in managing waste?",
              mcq([
                "Recycle",
                "Reduce",
                "Reuse",
                "Burn",
              ], 1),
              "Reduce",
              ["The hierarchy starts with using less."],
              threeRs,
            ),
            q1(
              "ss7a-waste-12",
              "standard",
              "Why does 'reduce' come before 'recycle' in the 3Rs?",
              mcq([
                "It is easier to say",
                "Using less prevents waste at the source, saving resources and energy",
                "Recycling is illegal",
                "Reduce means throw away",
              ], 1),
              "Using less prevents waste at the source, saving resources and energy",
              ["Prevention is better than managing waste after it exists."],
              threeRs,
            ),
            q1(
              "ss7a-waste-13",
              "standard",
              "Study the table. Which waste-type and handling pair is correct?",
              mcq(
                [
                  "Organic - compost",
                  "Recyclable - burn openly",
                  "Hazardous - mix with food waste",
                  "Non-recyclable - pour into river",
                ],
                0,
              ),
              "Organic - compost",
              ["Each waste type has its proper handling method."],
              table(
                ["Waste type", "Best handling"],
                [
                  ["Organic", "Compost"],
                  ["Recyclable", "Burn openly"],
                  ["Hazardous", "Mix with food waste"],
                  ["Non-recyclable", "Pour into river"],
                ],
                "Waste handling",
              ),
            ),
            q1(
              "ss7a-waste-14",
              "standard",
              "Compost benefits farmers mainly because it:",
              mcq([
                "Pollutes the soil",
                "Adds nutrients to soil and improves crop growth",
                "Attracts pests only",
                "Costs a lot",
              ], 1),
              "Adds nutrients to soil and improves crop growth",
              ["Compost is natural fertiliser."],
            ),
            q1(
              "ss7a-waste-15",
              "standard",
              "E-waste such as broken phones and batteries is dangerous because it:",
              mcq([
                "Is easy to recycle",
                "Contains toxic metals that poison soil and water",
                "Is organic",
                "Has no effect",
              ], 1),
              "Contains toxic metals that poison soil and water",
              ["Heavy metals in electronics contaminate the environment."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-16",
              "standard",
              "Burning waste openly is harmful mainly because it:",
              mcq([
                "Creates useful energy always",
                "Releases smoke and toxic gases that pollute the air",
                "Destroys all germs safely",
                "Helps plants grow",
              ], 1),
              "Releases smoke and toxic gases that pollute the air",
              ["Open burning produces harmful air pollution."],
            ),
            q1(
              "ss7a-waste-17",
              "standard",
              "A school collects 4 kg of kitchen waste daily. If 30% is organic and can be composted, how many kilograms can be composted?",
              num(1.2, "kg"),
              "1.2 kg",
              ["Calculate 30% of 4 kg: 0.30 x 4 = 1.2 kg."],
            ),
            q1(
              "ss7a-waste-18",
              "standard",
              "Which of the following is best described as non-recyclable waste?",
              mcq([
                "Newspaper",
                "Broken glass and contaminated plastics",
                "Tin cans",
                "Cardboard",
              ], 1),
              "Broken glass and contaminated plastics",
              ["Some materials cannot be recycled and need careful landfill."],
              wasteTable,
            ),
            q1(
              "ss7a-waste-19",
              "standard",
              "Explain two benefits of recycling waste.",
              text([
                "it saves natural resources and reduces pollution from new production",
                "less raw material is needed and less garbage reaches dumpsites",
              ]),
              "Saving resources and reducing pollution",
              ["Any two valid benefits of recycling."],
            ),
            q1(
              "ss7a-waste-20",
              "standard",
              "Poorly managed dumpsites like open landfills mainly cause:",
              mcq([
                "Better health",
                "Disease, smell, flies and contaminated water",
                "More recycling",
                "Nothing harmful",
              ], 1),
              "Disease, smell, flies and contaminated water",
              ["Open dumps breed disease carriers and leak waste."],
            ),
            bq({
              key: "ss7a-waste-21",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'Burning rubbish is the best way to get rid of waste.' Do you agree? Give two reasons.",
              answer: text([
                "disagree because burning releases toxic smoke that harms health and does not destroy all waste, just moves pollution to the air",
                "open burning pollutes air and leaves ash and unburned waste; proper disposal or recycling is safer",
              ]),
              finalAnswer:
                "Disagree: burning pollutes air, harms health and does not eliminate waste",
              steps: [
                ["State a position.", "Open burning is not the best option.", "B1"],
                ["Give health reason.", "Smoke contains toxic gases that cause breathing diseases.", "M1"],
                ["Give waste reason.", "Some waste remains and ash still pollutes soil and water.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-waste-22",
              difficulty: "advanced",
              prompt:
                "A market generates lots of plastic bags, food waste and broken crates. Design a waste management plan for the market.",
              answer: text([
                "segregate waste at source, compost food waste, recycle plastics and crates, and take hazardous waste to safe disposal",
                "separate organic for compost, plastics for recycling, and provide bins for each type",
              ]),
              finalAnswer:
                "Segregate waste, compost organics, recycle plastics and dispose of the rest safely",
              steps: [
                ["Segregate.", "Provide separate bins for organic, recyclable and other waste.", "B1"],
                ["Compost.", "Food waste becomes manure for gardens or sold.", "B1"],
                ["Recycle and dispose.", "Plastics and crates go to recyclers; remainder to proper landfill.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-waste-23",
              difficulty: "advanced",
              prompt:
                "Explain why 'reduce' is considered the most important of the 3Rs, using an example from a Kenyan household.",
              answer: text([
                "reducing prevents waste at source so less energy and resources are used; e.g. carrying a shopping bag avoids plastic waste entirely",
                "not creating waste is better than managing it; buying only what is needed stops waste before it exists",
              ]),
              finalAnswer:
                "Reduce prevents waste before it exists, saving resources; e.g. carrying a shopping bag",
              steps: [
                ["Define reduce.", "Using less and avoiding unnecessary items.", "B1"],
                ["Explain the advantage.", "No waste means no disposal, recycling or pollution costs.", "M1"],
                ["Give an example.", "Carrying a bag avoids plastic waste completely.", "A1"],
              ],
            }),
            bq({
              key: "ss7a-waste-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the effectiveness of a school recycling programme that only collects paper but ignores plastic and food waste.",
              answer: text([
                "partly effective because it saves paper but misses most waste; a full programme should segregate all types, compost organics and recycle plastics too",
                "limited success — it helps paper recycling but most waste still goes to dumps",
              ]),
              finalAnswer:
                "Partly effective: helps paper but misses plastic and organic waste; needs a fuller programme",
              steps: [
                ["Identify what works.", "Paper collection does reduce landfill paper.", "B1"],
                ["Identify what is missed.", "Plastic and food waste still go to dumps, limiting impact.", "M1"],
                ["Suggest improvement.", "Add bins for plastics and composting for food waste.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
