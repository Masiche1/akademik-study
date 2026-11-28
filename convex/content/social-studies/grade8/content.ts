import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 8 Social Studies (Junior School).
 * Strands: Environment and Development; Economic Activities and Trade. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const degradationTable = table(
  ["Activity", "Effect on the environment", "Example"],
  [
    [
      "Deforestation",
      "Loss of trees, soil erosion, less rainfall",
      "Cutting trees for timber or charcoal",
    ],
    [
      "Pollution",
      "Dirty air, water and land harm living things",
      "Factories dumping waste into rivers",
    ],
    [
      "Overgrazing",
      "Animals eat all the grass, land becomes bare",
      "Too many cattle on one pasture",
    ],
    [
      "Poor farming methods",
      "Soil loses nutrients and washes away",
      "Farming the same field every year without resting it",
    ],
  ],
  "Human activities that degrade the environment",
);

const conservationFlow = flow(
  "Steps for conserving the environment",
  [
    [
      "Identify the problem",
      "Decide what is harming the environment, e.g. rivers blocked with rubbish.",
    ],
    [
      "Educate the community",
      "Teach people why conservation matters and what they can do.",
    ],
    [
      "Take action",
      "Plant trees, clean rivers, use less charcoal, practise good farming.",
    ],
    [
      "Monitor and protect",
      "Check that the improvements are working and enforce rules.",
    ],
  ],
  { caption: "Conservation works when the whole community participates." },
);

const sectorTable = table(
  ["Sector", "What it produces", "Example in Kenya"],
  [
    [
      "Primary",
      "Raw materials from nature",
      "Farming, fishing, mining, forestry",
    ],
    [
      "Secondary",
      "Processed goods made from raw materials",
      "Factories, construction, baking",
    ],
    [
      "Tertiary",
      "Services that support the other sectors",
      "Teaching, transport, banking, tourism",
    ],
  ],
  "Sectors of the economy",
);

const tradeFlow = flow(
  "How trade works",
  [
    ["Production", "A farmer grows maize or a factory makes goods."],
    ["Specialisation", "Producers focus on what they do best."],
    ["Exchange", "Goods, services or money are traded at markets."],
    ["Consumption", "People use the goods and services they need."],
  ],
  { caption: "Trade lets people get goods they cannot produce themselves." },
);

/* ------------------------------------------------------------------ */
/* Strand: Environment and Development                                  */
/* ------------------------------------------------------------------ */

export const environmentAndDevelopment: StrandSeed = {
  slug: "environment-and-development",
  title: "Environment and Development",
  subStrands: [
    {
      slug: "environmental-degradation-and-conservation",
      title: "Environmental Degradation and Conservation",
      description:
        "Identify human activities that damage the environment and explain how to conserve it.",
      concepts: [
        makeConcept({
          slug: "human-activities-that-degrade-the-environment",
          title: "Human activities that degrade the environment",
          summary:
            "Describe deforestation, pollution, overgrazing and poor farming and their effects.",
          lesson: {
            objectives: [
              "Define environmental degradation",
              "Identify human activities that harm the environment",
              "Explain the effects of each activity",
            ],
            explanation: [
              "Environmental degradation is the damage done to the environment by human activities. It makes the land less productive, dirty water unsafe and air harmful to breathe. Kenya faces degradation from deforestation, pollution, overgrazing and poor farming methods.",
              "Deforestation is cutting down trees faster than they grow. Trees hold soil, attract rain and provide air. When they are removed for timber or charcoal, soil washes away, rivers dry up and landslides become more likely. Kenya loses thousands of hectares of forest each year.",
              "Pollution is adding harmful substances to air, water or land. Factories may dump chemicals into rivers, killing fish and making water unsafe to drink. Open burning of waste releases smoke that causes breathing problems.",
              "Overgrazing happens when too many animals eat the same pasture. The grass cannot grow back, the land becomes bare and soil is carried away by wind and rain. Poor farming methods, like not resting fields or not adding manure, also strip the soil of nutrients.",
            ],
            keyFacts: [
              {
                title: "Environmental degradation",
                statement:
                  "Damage to the environment caused by human activities.",
              },
              {
                title: "Deforestation",
                statement:
                  "Cutting down trees faster than they grow; causes soil erosion and less rain.",
              },
              {
                title: "Pollution",
                statement: "Adding harmful substances to air, water or land.",
              },
              {
                title: "Overgrazing",
                statement:
                  "Too many animals eating one pasture so grass cannot grow back.",
              },
            ],
            workedExample: {
              problem:
                "A community near Nakuru cuts all the trees on a hillside for firewood. Explain two effects this will have.",
              steps: [
                "Without tree roots, rain will wash the soil down the hill: soil erosion.",
                "Less rainfall may be attracted to the area and streams may dry up.",
              ],
              answer: "Soil erosion and reduced rainfall/stream flow",
            },
            commonMistakes: [
              "Thinking only factories cause pollution — open burning and littering also pollute",
              "Believing trees are only useful for timber — they prevent erosion and attract rain",
              "Ignoring that overgrazing is caused by too many animals, not the animals themselves being harmful",
            ],
            realLifeLink:
              "Kenya's 'Greening Kenya' initiative and community tree-planting days respond directly to deforestation and soil erosion.",
            diagrams: [degradationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Environmental degradation",
              statement:
                "Damage to the environment caused by human activities.",
            },
            {
              kind: "property",
              title: "Causes",
              statement:
                "Deforestation, pollution, overgrazing and poor farming degrade the environment.",
            },
            {
              kind: "property",
              title: "Effects",
              statement:
                "Soil erosion, water scarcity, air pollution and loss of biodiversity.",
            },
          ],
          questions: [
            vq({
              key: "ss8-env-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Activity", "Effect"],
                [
                  ["Deforestation", "Loss of trees and soil erosion"],
                  ["Pollution", "Dirty air, water and land"],
                  ["Overgrazing", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Too many trees",
                  "Grass cannot grow back and soil is lost",
                  "Clean rivers",
                  "More rainfall",
                ],
                1,
              ),
              finalAnswer: "Grass cannot grow back and soil is lost",
              steps: [
                s(
                  "Overgrazing means too many animals eat one pasture",
                  "Recall the meaning of overgrazing.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-env-2",
              difficulty: "foundation",
              prompt:
                "Which human activity adds harmful substances to air, water or land?",
              answer: mcq(
                ["Planting trees", "Pollution", "Conservation", "Recycling"],
                1,
              ),
              finalAnswer: "Pollution",
              steps: [
                s(
                  "Pollution means adding harmful substances to the environment",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-env-3",
              difficulty: "standard",
              prompt:
                "A farmer plants the same crop on the same field every year without resting it or adding manure. Explain two problems this causes.",
              answer: text(
                "the soil loses nutrients and becomes less fertile; crops yield less and soil may erode",
                "soil loses nutrients and yields decrease",
              ),
              finalAnswer:
                "The soil loses nutrients, yields decrease and the land may erode",
              steps: [
                s(
                  "Repeated cropping without rest strips nutrients",
                  "Identify nutrient loss.",
                  "M1",
                ),
                s(
                  "Explain the result",
                  "Lower yields and possible erosion.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss8-env-4",
              difficulty: "standard",
              prompt: "State two effects of deforestation in Kenya.",
              answer: text(
                "soil erosion because tree roots no longer hold the soil; reduced rainfall and drying streams",
                "soil erosion and less rainfall",
              ),
              finalAnswer: "Soil erosion and reduced rainfall/stream flow",
              steps: [
                s("Give one effect", "Soil erosion.", "B1"),
                s("Give another", "Less rainfall or drying streams.", "B1"),
              ],
            }),
            vq({
              key: "ss8-env-5",
              difficulty: "advanced",
              prompt:
                "A factory is found dumping waste into a river used by nearby communities. Discuss two ways this harms the environment and people.",
              answer: text(
                "the water becomes polluted, killing fish and making it unsafe to drink or wash in; communities suffer waterborne diseases and lose a food and water source",
                "polluted water kills fish and spreads disease",
              ),
              finalAnswer:
                "Polluted water kills fish, is unsafe to drink and spreads disease to communities",
              steps: [
                s(
                  "Describe the environmental harm",
                  "Water pollution kills aquatic life.",
                  "M1",
                ),
                s(
                  "Describe the human harm",
                  "Unsafe water causes disease and loss of food.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "conserving-the-environment",
          title: "Conserving the environment",
          summary:
            "Explain practical steps communities and individuals can take to conserve the environment.",
          lesson: {
            objectives: [
              "Define conservation",
              "Describe ways to conserve soil, water, forests and wildlife",
              "Explain the role of individuals and communities",
            ],
            explanation: [
              "Conservation is the wise use and protection of the environment so that it continues to support life. It means using resources without destroying them, so that future generations can also benefit.",
              "To conserve soil, farmers plant trees on slopes, terrace hillsides, practise crop rotation and add manure. To conserve water, people harvest rainwater, avoid polluting rivers and use water sparingly. To conserve forests, communities plant trees and stop illegal logging.",
              "Wildlife conservation protects animals and plants from extinction. National parks like Maasai Mara and Amboseli protect habitats, while laws punish poaching. Communities living near parks benefit through tourism and employment.",
              "Conservation requires everyone to participate. Individuals can avoid littering, plant trees and use less charcoal. Communities can organise clean-ups, enforce bylaws against illegal logging and grazing and support conservation groups. Government provides policies and enforcement.",
            ],
            keyFacts: [
              {
                title: "Conservation",
                statement:
                  "The wise use and protection of the environment for present and future generations.",
              },
              {
                title: "Soil conservation",
                statement:
                  "Terracing, tree planting, crop rotation and adding manure.",
              },
              {
                title: "Water conservation",
                statement:
                  "Rainwater harvesting, preventing pollution and using water sparingly.",
              },
              {
                title: "Wildlife conservation",
                statement:
                  "Protecting animals and plants through parks and laws.",
              },
            ],
            workedExample: {
              problem:
                "A village near a forest is losing trees to charcoal burners. Suggest three conservation measures.",
              steps: [
                "Organise tree-planting and educate people on alternatives to charcoal.",
                "Enforce bylaws against illegal tree cutting.",
                "Promote fuel-efficient stoves and other energy sources.",
              ],
              answer:
                "Tree planting, enforcement of cutting laws and promotion of alternative energy",
            },
            commonMistakes: [
              "Thinking conservation is only the government's job — everyone must participate",
              "Believing planting one tree is enough — forests need continuous care",
              "Ignoring that conservation also means using resources wisely, not stopping all use",
            ],
            realLifeLink:
              "Kenya's community forest associations and the Kenya Forest Service work with villages to plant trees and manage forests sustainably.",
            diagrams: [conservationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Conservation",
              statement: "The wise use and protection of the environment.",
            },
            {
              kind: "principle",
              title: "Participation",
              statement:
                "Conservation succeeds when individuals, communities and government work together.",
            },
            {
              kind: "property",
              title: "Sustainability",
              statement:
                "Resources should be used in a way that does not destroy them for future use.",
            },
          ],
          questions: [
            vq({
              key: "ss8-cons-1",
              difficulty: "foundation",
              prompt: "Conservation means:",
              answer: mcq(
                [
                  "Stopping all use of natural resources",
                  "The wise use and protection of the environment",
                  "Only planting trees",
                  "Leaving the environment untouched forever",
                ],
                1,
              ),
              finalAnswer: "The wise use and protection of the environment",
              steps: [
                s(
                  "Conservation is wise use, not total avoidance",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-cons-2",
              difficulty: "foundation",
              prompt: "Which of the following is a way to conserve soil?",
              answer: mcq(
                [
                  "Cutting all trees on a slope",
                  "Terracing and planting trees",
                  "Overgrazing",
                  "Burning bushes",
                ],
                1,
              ),
              finalAnswer: "Terracing and planting trees",
              steps: [
                s(
                  "Terracing and trees hold soil in place",
                  "Recall soil conservation methods.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-cons-3",
              difficulty: "standard",
              prompt:
                "Complete the conservation process shown: Identify the problem → Educate the community → ? → Monitor and protect",
              diagram: conservationFlow,
              answer: text("take action", "act", "implement the plan"),
              finalAnswer: "Take action",
              steps: [
                s(
                  "After educating, the community must act on the problem",
                  "Identify the missing step.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-cons-4",
              difficulty: "standard",
              prompt:
                "Explain two ways individuals can help conserve the environment at home.",
              answer: text(
                "plant trees and avoid littering; use less charcoal and save water and electricity",
                "plant trees, do not litter and save water/energy",
              ),
              finalAnswer:
                "Plant trees, avoid littering and conserve water/energy",
              steps: [
                s(
                  "Give one personal action",
                  "Planting or not littering.",
                  "B1",
                ),
                s(
                  "Give another",
                  "Saving water/energy or using less charcoal.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-cons-5",
              difficulty: "advanced",
              prompt:
                "National parks like Maasai Mara protect wildlife. Explain two benefits this brings to Kenya.",
              answer: text(
                "tourism earns foreign exchange and creates jobs; wildlife is protected from extinction for future generations",
                "tourism income and jobs plus wildlife protection",
              ),
              finalAnswer:
                "Tourism income and jobs, and protection of wildlife from extinction",
              steps: [
                s("Give an economic benefit", "Tourism income and jobs.", "M1"),
                s(
                  "Give an environmental benefit",
                  "Wildlife protected from extinction.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Economic Activities and Trade                                */
/* ------------------------------------------------------------------ */

export const economicActivitiesAndTrade: StrandSeed = {
  slug: "economic-activities-and-trade",
  title: "Economic Activities and Trade",
  subStrands: [
    {
      slug: "sectors-of-the-economy",
      title: "Sectors of the Economy",
      description:
        "Classify economic activities into primary, secondary and tertiary sectors.",
      concepts: [
        makeConcept({
          slug: "primary-secondary-and-tertiary-sectors",
          title: "Primary, secondary and tertiary sectors",
          summary:
            "Define the three sectors of the economy and give Kenyan examples.",
          lesson: {
            objectives: [
              "Define the three sectors of the economy",
              "Classify economic activities into sectors",
              "Explain how the sectors depend on each other",
            ],
            explanation: [
              "The economy is made up of all the activities people do to produce goods and services. These activities are grouped into three sectors: primary, secondary and tertiary.",
              "The primary sector produces raw materials from nature: farming, fishing, forestry and mining. Kenya's primary sector includes tea and coffee farming, fishing in Lake Victoria and mining in the Rift Valley.",
              "The secondary sector processes raw materials into finished goods: factories, construction, baking and tailoring. A tea factory turning fresh tea leaves into packaged tea is secondary; a bakery turning flour into bread is secondary.",
              "The tertiary sector provides services that support the other two: teaching, transport, banking, tourism and health care. A driver who transports maize from the farm to the market is doing tertiary work.",
              "The sectors depend on each other. The primary sector supplies raw materials to the secondary sector; the secondary sector makes goods that the tertiary sector distributes and sells. Without farmers there would be no factories; without transport there would be no trade.",
            ],
            keyFacts: [
              {
                title: "Primary sector",
                statement:
                  "Produces raw materials from nature: farming, fishing, mining, forestry.",
              },
              {
                title: "Secondary sector",
                statement:
                  "Processes raw materials into finished goods: factories, construction, baking.",
              },
              {
                title: "Tertiary sector",
                statement:
                  "Provides services: teaching, transport, banking, tourism.",
              },
              {
                title: "Interdependence",
                statement:
                  "Each sector depends on the others for raw materials, goods and services.",
              },
            ],
            workedExample: {
              problem:
                "Classify each activity: (a) a fisherman in Lake Victoria, (b) a teacher at a school, (c) a baker making bread.",
              steps: [
                "Fishing produces raw fish from nature: primary.",
                "Teaching is a service: tertiary.",
                "Baking processes flour into bread: secondary.",
              ],
              answer: "(a) primary, (b) tertiary, (c) secondary",
            },
            commonMistakes: [
              "Putting a teacher in the primary sector because education is important — it is a service, so tertiary",
              "Thinking a shopkeeper is secondary — selling is a service, so tertiary",
              "Ignoring that the same person may work in different sectors at different times",
            ],
            realLifeLink:
              "Kenya's Vision 2030 aims to grow the manufacturing (secondary) sector so that the country processes more of its raw materials before exporting them.",
            diagrams: [sectorTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Primary sector",
              statement:
                "Economic activities that extract or harvest raw materials from nature.",
            },
            {
              kind: "definition",
              title: "Secondary sector",
              statement:
                "Economic activities that process raw materials into finished goods.",
            },
            {
              kind: "definition",
              title: "Tertiary sector",
              statement:
                "Economic activities that provide services supporting production and trade.",
            },
            {
              kind: "principle",
              title: "Interdependence",
              statement: "The three sectors depend on each other to function.",
            },
          ],
          questions: [
            vq({
              key: "ss8-sec-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Sector", "Example"],
                [
                  ["Primary", "Farming"],
                  ["Secondary", "Factory work"],
                  ["Tertiary", "?"],
                ],
              ),
              answer: mcq(["Mining", "Teaching", "Baking", "Fishing"], 1),
              finalAnswer: "Teaching",
              steps: [
                s(
                  "Teaching is a service, so it belongs to the tertiary sector",
                  "Recall the sector definitions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-sec-2",
              difficulty: "foundation",
              prompt:
                "A tea factory turning fresh tea leaves into packaged tea is an example of the:",
              answer: mcq(
                [
                  "Primary sector",
                  "Secondary sector",
                  "Tertiary sector",
                  "Informal sector",
                ],
                1,
              ),
              finalAnswer: "Secondary sector",
              steps: [
                s(
                  "Processing raw leaves into packaged tea is manufacturing",
                  "Identify the sector.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-sec-3",
              difficulty: "standard",
              prompt:
                "Classify each activity into primary, secondary or tertiary: (a) mining limestone, (b) building a house, (c) a bus driver transporting goods.",
              answer: text(
                "(a) primary, (b) secondary, (c) tertiary",
                "primary, secondary, tertiary",
              ),
              finalAnswer: "(a) primary, (b) secondary, (c) tertiary",
              steps: [
                s(
                  "Mining extracts raw material: primary",
                  "Classify mining.",
                  "B1",
                ),
                s(
                  "Building processes materials into a structure: secondary",
                  "Classify construction.",
                  "B1",
                ),
                s(
                  "Driving is a service: tertiary",
                  "Classify transport.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-sec-4",
              difficulty: "standard",
              prompt:
                "Explain why the three sectors of the economy depend on each other.",
              answer: text(
                "the primary sector supplies raw materials, the secondary sector makes goods from them, and the tertiary sector transports and sells them",
                "primary supplies raw materials, secondary makes goods, tertiary distributes them",
              ),
              finalAnswer:
                "Primary supplies raw materials, secondary makes goods and tertiary distributes and sells them",
              steps: [
                s(
                  "Describe the primary-secondary link",
                  "Raw materials to factories.",
                  "M1",
                ),
                s(
                  "Describe the tertiary link",
                  "Transport and sale of goods.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss8-sec-5",
              difficulty: "advanced",
              prompt:
                "Kenya exports raw tea leaves and imports packaged tea. Explain one economic disadvantage of this and how processing at home would help.",
              answer: text(
                "exporting raw leaves earns less money than exporting packaged tea; processing at home creates jobs, adds value and increases export earnings",
                "raw exports earn less; processing adds value and creates jobs",
              ),
              finalAnswer:
                "Raw exports earn less; local processing adds value, creates jobs and increases earnings",
              steps: [
                s("Compare earnings", "Raw is cheaper than processed.", "M1"),
                s(
                  "Explain the benefit of processing",
                  "Value added, jobs and higher earnings.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "trade-and-markets",
          title: "Trade and markets",
          summary:
            "Explain how trade and markets allow people to exchange goods and services.",
          lesson: {
            objectives: [
              "Define trade and a market",
              "Describe how markets work",
              "Explain the benefits of trade",
            ],
            explanation: [
              "Trade is the exchange of goods and services between people or countries. No person or region produces everything they need, so trade allows them to get what they lack.",
              "A market is any place — physical or virtual — where buyers and sellers meet to exchange goods and services. Markets can be open-air markets, shops, online platforms or even a neighbour's kiosk. Prices are set by supply (how much is available) and demand (how much people want).",
              "Trade has many benefits. It allows specialisation — farmers can focus on crops they grow best while buying other goods. It creates jobs in transport, selling and services. It gives consumers more choice and can lower prices through competition.",
              "However, trade can also have problems. Some traders cheat with false weights or sell unsafe goods. Imports can hurt local producers if foreign goods are cheaper. Kenya balances these by regulating trade through agencies like the Kenya Bureau of Standards.",
            ],
            keyFacts: [
              {
                title: "Trade",
                statement:
                  "The exchange of goods and services between people or countries.",
              },
              {
                title: "Market",
                statement:
                  "A place where buyers and sellers meet to exchange goods and services.",
              },
              {
                title: "Supply and demand",
                statement:
                  "Prices are set by how much is available and how much people want.",
              },
              {
                title: "Specialisation",
                statement: "Focusing on producing what you do best.",
              },
            ],
            workedExample: {
              problem:
                "A market sells 100 kg of maize at KSh 50/kg and 50 kg of beans at KSh 80/kg. Calculate the total value of goods sold.",
              steps: [
                "Maize value: $100\\times50=KSh\\,5000$",
                "Beans value: $50\\times80=KSh\\,4000$",
                "Total: $5000+4000=KSh\\,9000$",
              ],
              answer: "KSh 9,000",
            },
            commonMistakes: [
              "Thinking markets only mean big supermarkets — any place of exchange counts",
              "Believing prices are fixed — they change with supply and demand",
              "Assuming trade always benefits everyone — some local producers can be hurt by cheap imports",
            ],
            realLifeLink:
              "M-Pesa and online platforms like Jumia have turned Kenya into a digital market where goods and services are bought and sold without physical shops.",
            diagrams: [tradeFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Trade",
              statement:
                "The exchange of goods and services between buyers and sellers.",
            },
            {
              kind: "definition",
              title: "Market",
              statement:
                "A place where buyers and sellers meet to exchange goods and services.",
            },
            {
              kind: "principle",
              title: "Supply and demand",
              statement:
                "Prices depend on how much is available and how much people want.",
            },
          ],
          questions: [
            vq({
              key: "ss8-trade-1",
              difficulty: "foundation",
              prompt: "A market is:",
              answer: mcq(
                [
                  "Only a large supermarket",
                  "Any place where buyers and sellers meet to exchange goods",
                  "A government building",
                  "A factory",
                ],
                1,
              ),
              finalAnswer:
                "Any place where buyers and sellers meet to exchange goods",
              steps: [
                s(
                  "Markets include shops, stalls, online platforms and anywhere exchange happens",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-trade-2",
              difficulty: "foundation",
              prompt: "Prices in a market are mainly set by:",
              answer: mcq(
                [
                  "The teacher's decision",
                  "Supply and demand",
                  "The weather only",
                  "The size of the market",
                ],
                1,
              ),
              finalAnswer: "Supply and demand",
              steps: [
                s(
                  "Prices respond to how much is available and how much people want",
                  "Recall price determination.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss8-trade-3",
              difficulty: "standard",
              prompt:
                "A trader sells 20 kg of rice at KSh 100/kg and 10 kg of sugar at KSh 150/kg. Calculate the total value of goods sold.",
              answer: num(3500, "KSh"),
              finalAnswer: "KSh 3,500",
              steps: [
                s("Rice: $20\\times100=2000$", "Calculate rice value.", "M1"),
                s(
                  "Sugar: $10\\times150=1500$; total $=2000+1500=3500$",
                  "Calculate total.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss8-trade-4",
              difficulty: "standard",
              prompt: "Explain two benefits of trade to a farming community.",
              answer: text(
                "farmers can sell surplus crops for money and buy goods they cannot produce; trade creates jobs in transport and selling",
                "farmers sell surplus and buy other goods; creates jobs",
              ),
              finalAnswer:
                "Farmers sell surplus and buy goods they cannot produce; trade creates jobs",
              steps: [
                s(
                  "Give an exchange benefit",
                  "Sell surplus, buy other goods.",
                  "M1",
                ),
                s(
                  "Give another benefit",
                  "Jobs in transport and selling.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss8-trade-5",
              difficulty: "advanced",
              prompt:
                "Cheap imported rice is flooding a Kenyan market, hurting local rice farmers. Explain one problem this causes and one way the government can help local farmers.",
              answer: text(
                "local farmers cannot compete and may lose income; the government can support local farmers with training, subsidies or by regulating imports",
                "farmers lose income; government can support them with training or regulation",
              ),
              finalAnswer:
                "Local farmers lose income; government can support them with training, subsidies or import regulation",
              steps: [
                s(
                  "Identify the problem",
                  "Local farmers cannot compete.",
                  "M1",
                ),
                s(
                  "Suggest a solution",
                  "Training, subsidies or regulation.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
