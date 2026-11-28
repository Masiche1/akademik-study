import {
  bq,
  foodWeb,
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
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 9 Agriculture (Junior School) — expansion strand.
 * Covers new topics not in the seeded strands (soil types/fertility and
 * animal health): main crops grown in Kenya, cultural practices in crop
 * production, water harvesting and irrigation, farm inputs and budgeting,
 * post-harvest handling and storage, and marketing of farm produce.
 * Question keys are prefixed "ag9a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const cropTable = table(
  ["Crop group", "Examples", "Best growing zone"],
  [
    ["Cereals", "Maize, wheat, rice, sorghum, millet", "All zones; wheat in cool highlands"],
    ["Legumes", "Beans, green grams, peas, cowpeas", "Most zones, especially highlands"],
    ["Roots and tubers", "Cassava, sweet potatoes, Irish potatoes", "Dry areas and highlands"],
    ["Vegetables", "Cabbage, kale, tomatoes, onions, carrots", "Highlands and peri-urban areas"],
    ["Cash crops", "Tea, coffee, sugarcane, pyrethrum, cotton", "Tea and coffee in highlands"],
  ],
  "Main crop groups grown in Kenya",
);

const practicesFlow = flow(
  "Main cultural practices in crop production",
  [
    ["Prepare the land", "Clear, plough and harrow to make a good seedbed."],
    ["Plant at the right time", "Sow seeds at the start of the rains at correct depth and spacing."],
    ["Weed regularly", "Remove weeds early so crops get water, light and nutrients."],
    ["Apply fertiliser", "Use basal dressing at planting and topdress later."],
    ["Scout for pests", "Inspect crops regularly and control pests and diseases."],
    ["Harvest on time", "Pick produce at the right stage to reduce losses."],
  ],
  { caption: "Good cultural practices give healthy crops and high yields." },
);

const rotationRing = ring(
  "A simple three-year crop rotation",
  [
    ["Year 1: Maize", "A heavy feeder that uses up soil nutrients."],
    ["Year 2: Beans", "A legume that fixes nitrogen back into the soil."],
    ["Year 3: Vegetables", "A lighter feeder that uses remaining nutrients."],
    ["Year 4: Maize again", "The cycle repeats with a healthier soil."],
  ],
  {
    centre: "Rotation",
    caption: "Rotating crops keeps the soil fertile and breaks pest cycles.",
  },
);

const pestWeb = foodWeb(
  [
    ["maize", "Maize", 0, 0.4, "wheat"],
    ["grass", "Weeds", 0, 0.8, "leaf"],
    ["hopper", "Grasshopper", 1, 0.2, "bug"],
    ["bird", "Bird", 1, 0.6, "bird"],
    ["frog", "Frog", 2, 0.3, "paw"],
    ["snake", "Snake", 3, 0.55, "worm"],
    ["eagle", "Eagle", 4, 0.5, "bird"],
    ["rat", "Rat", 1, 0.9, "rat"],
  ],
  [
    "maize>hopper",
    "grass>hopper",
    "hopper>frog",
    "hopper>bird",
    "frog>snake",
    "snake>eagle",
    "bird>eagle",
    "maize>rat",
    "grass>rat",
  ],
  "A food web in a maize field: pests are kept in check by their predators.",
);

const waterNet = net(
  "Harvesting and using rainwater on a farm",
  [
    ["rain", "Rainfall", 0.5, 0.05, "rain", "store"],
    ["roof", "Roof catchment", 0.15, 0.3, "house", "process"],
    ["rock", "Rock catchment", 0.5, 0.35, "mountain", "process"],
    ["tank", "Storage tank", 0.15, 0.6, "droplets", "store"],
    ["pan", "Water pan", 0.5, 0.65, "dam", "store"],
    ["drip", "Drip irrigation", 0.85, 0.6, "droplet", "process"],
    ["farm", "Farm crops", 0.85, 0.85, "sprout", "result"],
  ],
  [
    ["rain", "roof", "runoff"],
    ["rain", "rock", "runoff"],
    ["roof", "tank", "filtered water"],
    ["rock", "pan", "stored water"],
    ["tank", "drip", "water supply"],
    ["pan", "drip", "water supply"],
    ["drip", "farm", "water to roots"],
  ],
  [
    ["Rain falls on roofs and rock surfaces.", "Runoff is the flowing water we can collect."],
    ["Gutters carry roof water to tanks.", "Filtering keeps the stored water clean."],
    ["Rock catchments feed pans and dams.", "Storage holds water for the dry season."],
    ["Pipes and channels move water to the farm.", "Drip lines deliver water slowly to roots."],
  ],
  {
    caption:
      "Water harvesting collects rainwater during the wet season for use in the dry season.",
  },
);

const inputTable = table(
  ["Farm input", "Examples", "Main use"],
  [
    ["Seeds", "Certified maize seed, bean seed", "Planting a crop"],
    ["Fertilisers", "DAP, CAN, NPK", "Supplying plant nutrients"],
    ["Pesticides", "Insecticides, herbicides, fungicides", "Controlling pests and diseases"],
    ["Tools", "Jembe, panga, wheelbarrow", "Land preparation and weeding"],
  ],
  "Common farm inputs",
);

const harvestFlow = flow(
  "Post-harvest steps for maize",
  [
    ["Harvest on time", "Pick cobs when grains are mature and dry."],
    ["Dry the cobs", "Dry in the sun or a crib until grains are hard."],
    ["Shell and clean", "Remove grains from cobs and remove dirt and chaff."],
    ["Grade the grain", "Sort into sizes and remove damaged grains."],
    ["Store safely", "Keep in a crib, silo or hermetic bag away from pests."],
    ["Sell or process", "Sell when prices are good or process into flour."],
  ],
  { caption: "Good post-harvest handling keeps grain safe and fetches better prices." },
);

const marketTable = table(
  ["Marketing channel", "How the farmer sells", "Advantage"],
  [
    ["Farm gate", "Buyer comes to the farm", "No transport cost or middlemen"],
    ["Local market", "Sell at the nearest market day", "Quick cash for small quantities"],
    ["Wholesale market", "Sell large quantities to traders", "Handles big harvests"],
    ["Cooperative", "Sell through a group", "Better bargaining and prices"],
    ["Supermarkets and hotels", "Supply graded produce under contract", "Stable, higher prices"],
  ],
  "Channels for marketing farm produce",
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Production and Farm Management                         */
/* ------------------------------------------------------------------ */

export const agriculture9ExpandA: StrandSeed = {
  slug: "crop-production-and-farm-management",
  title: "Crop Production and Farm Management",
  subStrands: [
    {
      slug: "growing-crops",
      title: "Growing Crops",
      description:
        "Identify the main crops grown in Kenya and the cultural practices used to grow them well.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "main-crops-in-kenya",
          title: "Main crops grown in Kenya",
          summary:
            "Identify cereals, legumes, roots, vegetables and cash crops and the zones where they grow best.",
          lesson: {
            objectives: [
              "Name the main crop groups grown in Kenya",
              "Match crops to the climatic zones where they grow best",
              "Explain why farmers grow a mixture of food and cash crops",
            ],
            explanation: [
              "Kenyan farmers grow many types of crops. Cereals like maize, wheat, rice, sorghum and millet are staple foods. Legumes such as beans, green grams, peas and cowpeas are rich in protein and fix nitrogen in the soil. Root and tuber crops like cassava, sweet potatoes and Irish potatoes are important food security crops.",
              "Vegetables such as cabbage, kale (sukuma wiki), tomatoes, onions and carrots are grown mainly in the highlands and near towns where there is a ready market. Cash crops like tea, coffee, sugarcane, pyrethrum and cotton are grown mainly for sale and bring income to the farmer.",
              "Different crops suit different climatic zones. The high rainfall zone near Lake Victoria and the cool highlands suit tea, coffee, wheat, vegetables and Irish potatoes. The medium rainfall zone suits maize, beans and most food crops. The arid and semi-arid lands suit drought-tolerant crops like sorghum, millet, cassava and certain vegetables.",
              "Soil type, altitude, rainfall and market also determine which crops a farmer can grow. Tea and coffee need cool temperatures and reliable rainfall, so they are grown in the highlands. Rice needs standing water and is grown under irrigation in schemes like Mwea. Cassava tolerates poor, dry soils and is common in coastal and dry areas. Growing a mixture of food crops for the family and cash crops for income reduces risk and improves the family's food security.",
            ],
            keyFacts: [
              {
                title: "Cereals",
                statement:
                  "Maize, wheat, rice, sorghum and millet — staple foods for most Kenyans.",
              },
              {
                title: "Legumes",
                statement:
                  "Beans, peas and cowpeas — protein-rich and fix nitrogen in the soil.",
              },
              {
                title: "Tea and coffee",
                statement: "Cash crops grown mainly in the cool highlands.",
              },
              {
                title: "ASAL crops",
                statement:
                  "Sorghum, millet and cassava suit dry, semi-arid areas.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Nyeri has cool temperatures and reliable rainfall. Suggest two cash crops and two food crops suitable for her farm.",
              steps: [
                "Cool highland conditions suit tea and coffee as cash crops.",
                "Food crops like maize, beans and Irish potatoes also grow well.",
              ],
              answer:
                "Tea and coffee (cash); maize and beans or Irish potatoes (food)",
            },
            commonMistakes: [
              "Growing crops that do not match the climate — tea in a dry area will fail",
              "Growing only cash crops — the family may run out of food",
              "Ignoring soil type when choosing crops",
            ],
            realLifeLink:
              "Tea is Kenya's leading cash crop, grown mainly in Kericho, Nyeri and Meru highlands, while maize is the staple food grown across most of the country.",
            diagrams: [cropTable, rotationRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Cereal",
              statement: "A grass crop grown for its grain, e.g. maize or wheat.",
            },
            {
              kind: "definition",
              title: "Legume",
              statement:
                "A crop that fixes nitrogen in the soil, e.g. beans or peas.",
            },
            {
              kind: "principle",
              title: "Crop matching",
              statement:
                "Choose crops that suit the local climate, soil and market.",
            },
          ],
          questions: [
            q1(
              "ag9a-crops-01",
              "foundation",
              "Which of the following is a cereal crop?",
              mcq(["Maize", "Beans", "Cabbage", "Cassava"], 0),
              "Maize",
              ["Maize is a cereal grown for its grain.", "Recall crop groups."],
            ),
            q1(
              "ag9a-crops-02",
              "foundation",
              "Legumes are important in crop rotation because they:",
              mcq(
                [
                  "Fix nitrogen in the soil",
                  "Need no water at all",
                  "Only grow in swamps",
                  "Kill all weeds",
                ],
                0,
              ),
              "Fix nitrogen in the soil",
              ["Legume roots host bacteria that fix nitrogen.", "Recall legume benefit."],
            ),
            q1(
              "ag9a-crops-03",
              "foundation",
              "Tea is mainly grown in:",
              mcq(
                [
                  "Cool highlands with reliable rainfall",
                  "Hot dry lowlands",
                  "Flooded swamps",
                  "Sandy coastal beaches",
                ],
                0,
              ),
              "Cool highlands with reliable rainfall",
              ["Tea needs cool temperatures and rainfall.", "Recall tea growing zone."],
            ),
            q1(
              "ag9a-crops-04",
              "foundation",
              "Which crop is mainly grown under irrigation in schemes like Mwea?",
              mcq(["Rice", "Millet", "Sorghum", "Cowpeas"], 0),
              "Rice",
              ["Rice needs standing water and is grown in irrigation schemes.", "Recall rice growing."],
            ),
            q1(
              "ag9a-crops-05",
              "foundation",
              "Cassava is best suited to:",
              mcq(
                [
                  "Dry areas with poor soils",
                  "Flooded rice paddies",
                  "Cold high mountain tops",
                  "Deep permanent swamps",
                ],
                0,
              ),
              "Dry areas with poor soils",
              ["Cassava tolerates drought and poor soils.", "Recall cassava requirements."],
            ),
            q1(
              "ag9a-crops-06",
              "foundation",
              "Which of the following is a root crop?",
              mcq(["Cassava", "Maize", "Beans", "Wheat"], 0),
              "Cassava",
              ["Cassava is a root/tuber crop.", "Recall root crops."],
            ),
            q1(
              "ag9a-crops-07",
              "foundation",
              "Horticultural crops are:",
              mcq(
                [
                  "Vegetables and fruits grown for the market",
                  "Only cereal grains",
                  "Only crops grown for their roots",
                  "Only tree crops like tea",
                ],
                0,
              ),
              "Vegetables and fruits grown for the market",
              ["Horticulture covers vegetables and fruits for sale.", "Recall horticultural crops."],
            ),
            q1(
              "ag9a-crops-08",
              "foundation",
              "Sugarcane is mainly a:",
              mcq(
                ["Cash crop", "Food crop for the family only", "Fodder crop", "Oil crop"],
                0,
              ),
              "Cash crop",
              ["Sugarcane is sold to factories for sugar and earns income.", "Recall cash crops."],
            ),
            q1(
              "ag9a-crops-09",
              "foundation",
              "Which climatic zone receives the highest rainfall in Kenya?",
              mcq(
                [
                  "High rainfall zone near Lake Victoria and the highlands",
                  "Arid and semi-arid zones",
                  "Coastal strip only",
                  "Northern Kenya deserts",
                ],
                0,
              ),
              "High rainfall zone near Lake Victoria and the highlands",
              ["Highest rainfall falls near Lake Victoria and in the highlands.", "Recall rainfall zones."],
            ),
            q1(
              "ag9a-crops-10",
              "standard",
              "Name two cash crops and two food crops suitable for a cool highland farm like Nyeri.",
              text([
                "tea or coffee as cash crops; maize or beans or Irish potatoes as food crops",
                "tea, coffee; maize, beans",
                "coffee, pyrethrum; wheat, vegetables",
              ]),
              "Tea or coffee; maize or beans",
              ["Cool highlands suit tea, coffee, wheat and vegetables.", "Match crops to the zone."],
            ),
            q1(
              "ag9a-crops-11",
              "standard",
              "Explain why most farmers grow both food crops and cash crops.",
              text([
                "food crops feed the family while cash crops earn money for school fees, inputs and other needs; growing both spreads risk",
                "food crops provide food security and cash crops provide income",
              ]),
              "Food crops feed the family; cash crops earn income",
              ["Food crops ensure food; cash crops earn money.", "Explain mixed farming."],
            ),
            q1(
              "ag9a-crops-12",
              "standard",
              "State one similarity and one difference between maize and beans as crops.",
              text([
                "similarity: both are food crops grown in most zones; difference: maize is a cereal while beans are a legume that fixes nitrogen",
                "both are staples; maize is a cereal, beans fix nitrogen",
              ]),
              "Both are food crops; maize is a cereal, beans are legumes",
              ["Compare crop classification and nitrogen fixing.", "Contrast the two crops."],
            ),
            q1(
              "ag9a-crops-13",
              "standard",
              "A farmer in semi-arid Machakos wants to grow crops. Recommend three drought-tolerant crops.",
              text([
                "sorghum, millet and cassava",
                "sorghum, millet, cowpeas",
                "millet, cassava, sweet potatoes",
              ]),
              "Sorghum, millet and cassava",
              ["ASAL areas suit drought-tolerant crops.", "Choose crops for arid conditions."],
            ),
            q1(
              "ag9a-crops-14",
              "standard",
              "Explain why vegetable farmers often locate their farms near towns and cities.",
              text([
                "vegetables are perishable and towns provide a large, ready market close to the farm, reducing transport costs and losses",
                "perishability means they must reach the market quickly; towns have ready buyers",
              ]),
              "Vegetables are perishable and towns offer ready markets",
              ["Link perishability to market access.", "Explain peri-urban farming."],
            ),
            q1(
              "ag9a-crops-15",
              "standard",
              "State two factors, besides climate, that determine which crops a Kenyan farmer can grow.",
              text([
                "soil type and market availability; also altitude and availability of inputs like seeds and fertiliser",
                "soil type, market, altitude, inputs",
              ]),
              "Soil type and market (also altitude and inputs)",
              ["Other factors: soil, market, altitude, inputs.", "List crop-choice factors."],
            ),
            q1(
              "ag9a-crops-16",
              "standard",
              "What is intercropping and give one benefit of the practice?",
              text([
                "growing two or more crops together on the same land at the same time; benefit: reduces risk, uses space efficiently or controls pests",
                "growing crops together; spreads risk and uses land well",
              ]),
              "Growing different crops together; reduces risk and uses land efficiently",
              ["Define intercropping and its advantage.", "Explain the practice."],
            ),
            q1(
              "ag9a-crops-17",
              "standard",
              "Wheat in Kenya is mainly grown in:",
              mcq(
                [
                  "Cool upper highlands such as Kitale and Narok",
                  "Hot coastal lowlands",
                  "Arid semi-desert areas",
                  "Swampy lake shores",
                ],
                0,
              ),
              "Cool upper highlands such as Kitale and Narok",
              ["Wheat needs cool temperatures found in upper highlands.", "Recall wheat zones."],
            ),
            q1(
              "ag9a-crops-18",
              "standard",
              "Rice cultivation requires:",
              mcq(
                [
                  "Standing water or reliable irrigation",
                  "Very dry sandy soil",
                  "No water at all",
                  "Only salty soils",
                ],
                0,
              ),
              "Standing water or reliable irrigation",
              ["Rice is a paddy crop needing water.", "Recall rice requirements."],
            ),
            bq({
              key: "ag9a-crops-19",
              difficulty: "standard",
              prompt: "Give two reasons why a farmer should include legumes in the crop rotation.",
              answer: text([
                "legumes fix nitrogen which improves soil fertility; also they break pest and disease cycles and provide protein-rich food",
                "fix nitrogen and break pest cycles",
              ]),
              finalAnswer: "They fix nitrogen and break pest and disease cycles",
              steps: [
                ["Identify first reason", "Legumes fix nitrogen into the soil.", "M1"],
                ["Identify second reason", "They break pest cycles or provide food.", "A1"],
              ],
              notes: ["Accept any two correct reasons."],
            }),
            q1(
              "ag9a-crops-20",
              "advanced",
              "A farmer in Nyeri wants to maximise income from her two-hectare farm. Recommend three suitable crops and justify each choice.",
              text([
                "tea or coffee for cash income suited to the cool highlands; vegetables such as cabbage or potatoes for a ready market; maize or beans for family food security",
                "tea/coffee, vegetables and maize/beans with justification",
              ]),
              "Tea or coffee plus vegetables and a staple food crop",
              ["Match cash and food crops to the highland zone.", "Apply crop-zone matching."],
            ),
            q1(
              "ag9a-crops-21",
              "advanced",
              "A piece of land in Kitui has sandy soil, 400 mm annual rainfall and is far from markets. Which three crops would you recommend and why?",
              text([
                "sorghum, millet and cassava because they tolerate drought and poor sandy soils; they are also low-input crops suited to remote areas",
                "sorghum, millet, cassava — drought-tolerant and suited to poor soils",
              ]),
              "Sorghum, millet and cassava — drought-tolerant crops for poor soils",
              ["Match drought-tolerant crops to the environment.", "Apply crop requirements."],
            ),
            q1(
              "ag9a-crops-22",
              "advanced",
              "Explain how increasingly unreliable rainfall in Kenya's dry areas affects farmers' choice of crops.",
              text([
                "farmers must shift to more drought-tolerant crops like sorghum, millet and cassava, plant at the onset of rains and adopt water harvesting; unreliable rains also raise the risk of crop failure",
                "shift to drought-tolerant crops and adopt water harvesting",
              ]),
              "Farmers shift to drought-tolerant crops and adopt water harvesting",
              ["Link rainfall unreliability to crop adaptation.", "Analyse climate impact."],
            ),
            q1(
              "ag9a-crops-23",
              "advanced",
              "A farmer grows only maize every season. Explain two benefits he would gain by diversifying into other crops.",
              text([
                "diversification spreads risk if maize fails due to drought or pests; legumes restore nitrogen to the soil and other crops like vegetables or beans provide extra income and food variety",
                "reduces risk, improves soil fertility through legumes and adds income",
              ]),
              "Spreads risk, restores soil nitrogen and adds income and food variety",
              ["Evaluate monoculture versus mixed cropping.", "Analyse diversification benefits."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "cultural-practices-in-crop-production",
          title: "Cultural practices in crop production",
          summary:
            "Describe land preparation, planting, weeding, fertiliser application, pest control and timely harvesting.",
          lesson: {
            objectives: [
              "Explain the main steps of crop production from land preparation to harvest",
              "Describe correct planting, weeding and fertiliser practices",
              "Explain how pests are scouted for and controlled",
            ],
            explanation: [
              "Crop production starts with land preparation: clearing bushes, ploughing to break up the soil and harrowing to level it and make a fine seedbed. Good land preparation allows roots to grow deeply, water to soak in and seeds to germinate evenly.",
              "Planting must be done at the right time — usually at the start of the rains so seeds have moisture to germinate. Seeds are planted at the correct depth and spacing for each crop. Too deep and seeds fail to emerge; too shallow and they dry out. Correct spacing prevents overcrowding so each plant gets enough light, water and nutrients.",
              "After planting, weeds must be controlled because they compete with crops for water, nutrients and light. The first weeding is most critical, usually within four to six weeks after planting. Fertiliser is applied in two main ways: basal dressing mixed with the soil at planting, and topdressing sprinkled on the crop later to supply nutrients as the plant grows.",
              "Pests and diseases must be scouted for — that means inspecting crops regularly for signs like holes in leaves, discoloured spots or wilting. Once found, pests are controlled using recommended pesticides or natural enemies. Harvesting at the right time is the final practice: picking produce when it is mature but before it spoils reduces losses and gives the best price.",
            ],
            keyFacts: [
              {
                title: "Land preparation",
                statement: "Clearing, ploughing and harrowing make a good seedbed.",
              },
              {
                title: "Planting time",
                statement: "Sow at the start of the rains at correct depth and spacing.",
              },
              {
                title: "Weeding",
                statement: "Most critical in the first four to six weeks.",
              },
              {
                title: "Fertiliser timing",
                statement: "Basal dressing at planting; topdressing later.",
              },
            ],
            workedExample: {
              problem:
                "A farmer planted maize but weeds are covering the field one month after planting. What should she do and why is it urgent?",
              steps: [
                "Weed the field immediately.",
                "Weeds in the first weeks compete strongly with the crop for water and nutrients.",
              ],
              answer: "Weed now because early weeding prevents heavy yield losses",
            },
            commonMistakes: [
              "Planting before the rains — seeds fail to germinate",
              "Planting too deep or too close together",
              "Weeding late — weeds have already stolen nutrients",
              "Applying fertiliser without following recommendations — it can burn plants",
            ],
            realLifeLink:
              "Kenyan extension officers teach farmers the 'four Rs' of crop production: right seed, right time, right spacing and right inputs.",
            diagrams: [practicesFlow, pestWeb],
          },
          principles: [
            {
              kind: "principle",
              title: "Seedbed",
              statement: "A fine, level seedbed gives even germination.",
            },
            {
              kind: "principle",
              title: "Competition",
              statement: "Weeds and overcrowded plants compete for water and nutrients.",
            },
            {
              kind: "definition",
              title: "Scouting",
              statement: "Regularly inspecting crops for pests and diseases.",
            },
          ],
          questions: [
            q1(
              "ag9a-prac-01",
              "foundation",
              "The main purpose of ploughing and harrowing before planting is to:",
              mcq(
                [
                  "Prepare a fine seedbed for planting",
                  "Kill all insects permanently",
                  "Add nitrogen to the soil",
                  "Water the crops directly",
                ],
                0,
              ),
              "Prepare a fine seedbed for planting",
              ["Land preparation makes a seedbed.", "Recall land preparation."],
            ),
            q1(
              "ag9a-prac-02",
              "foundation",
              "Weeding a crop is done mainly to:",
              mcq(
                [
                  "Remove weeds that compete with crops for water and nutrients",
                  "Make the farm look tidy only",
                  "Add fertiliser to the soil",
                  "Attract more pests",
                ],
                0,
              ),
              "Remove weeds competing with crops for water and nutrients",
              ["Weeds compete with crops for resources.", "Recall weeding purpose."],
            ),
            q1(
              "ag9a-prac-03",
              "foundation",
              "Topdressing a crop means:",
              mcq(
                [
                  "Applying fertiliser to the growing crop after planting",
                  "Watering the crop heavily",
                  "Cutting the crop for harvest",
                  "Spraying weeds with water",
                ],
                0,
              ),
              "Applying fertiliser to the growing crop after planting",
              ["Topdressing is a later fertiliser application.", "Recall fertiliser practice."],
            ),
            q1(
              "ag9a-prac-04",
              "foundation",
              "Correct plant spacing is important because it:",
              mcq(
                [
                  "Prevents overcrowding so each plant gets enough light, water and nutrients",
                  "Makes harvesting slower",
                  "Uses more seed than needed",
                  "Stops all rainfall",
                ],
                0,
              ),
              "Prevents overcrowding so each plant gets enough light, water and nutrients",
              ["Spacing reduces competition between plants.", "Recall spacing purpose."],
            ),
            q1(
              "ag9a-prac-05",
              "foundation",
              "Mulching helps a crop by:",
              mcq(
                [
                  "Conserving soil moisture and suppressing weeds",
                  "Making the soil harder",
                  "Killing all soil life",
                  "Increasing evaporation",
                ],
                0,
              ),
              "Conserving soil moisture and suppressing weeds",
              ["Mulch covers soil to retain water and block weeds.", "Recall mulching."],
            ),
            q1(
              "ag9a-prac-06",
              "foundation",
              "A seedbed is:",
              mcq(
                [
                  "The prepared soil surface where seeds are planted",
                  "A bed for sleeping",
                  "A store for harvested grain",
                  "A channel for irrigation water",
                ],
                0,
              ),
              "The prepared soil surface where seeds are planted",
              ["Seedbed is soil prepared for sowing.", "Recall seedbed definition."],
            ),
            q1(
              "ag9a-prac-07",
              "foundation",
              "Seeds should be planted:",
              mcq(
                [
                  "At the start of the rains so they have moisture to germinate",
                  "In the middle of the dry season",
                  "On frozen ground",
                  "Only after harvest",
                ],
                0,
              ),
              "At the start of the rains",
              ["Rain at planting gives seeds moisture to germinate.", "Recall planting time."],
            ),
            q1(
              "ag9a-prac-08",
              "foundation",
              "Which is the first step in growing a crop on a new piece of land?",
              mcq(
                ["Clearing and preparing the land", "Harvesting", "Selling the produce", "Storing grain"],
                0,
              ),
              "Clearing and preparing the land",
              ["Production starts with land preparation.", "Recall production sequence."],
            ),
            q1(
              "ag9a-prac-09",
              "foundation",
              "Planting seeds at the correct depth is important because it:",
              mcq(
                [
                  "Ensures good germination — too deep or too shallow seeds fail",
                  "Makes the crop grow faster colours",
                  "Stops birds eating seeds",
                  "Reduces the need for water entirely",
                ],
                0,
              ),
              "Ensures good germination",
              ["Correct depth lets seeds emerge and grow.", "Recall planting depth."],
            ),
            q1(
              "ag9a-prac-10",
              "standard",
              "Arrange these crop production activities in the correct order: weeding, planting, harvesting, land preparation, topdressing.",
              text([
                "land preparation, planting, weeding, topdressing, harvesting",
                "prepare land, plant, weed, topdress, harvest",
              ]),
              "Land preparation, planting, weeding, topdressing, harvesting",
              ["Production follows a sequence from land prep to harvest.", "Order the practices."],
            ),
            q1(
              "ag9a-prac-11",
              "standard",
              "Explain why planting at the onset of the rains improves crop yields.",
              text([
                "seeds have moisture to germinate quickly and young plants get water throughout early growth, giving the crop a strong start",
                "rain provides moisture for germination and early growth",
              ]),
              "Rain provides moisture for germination and early growth",
              ["Link rain timing to germination and growth.", "Explain planting time."],
            ),
            q1(
              "ag9a-prac-12",
              "standard",
              "Why is the first weeding within four to six weeks after planting the most critical?",
              text([
                "young crops are small and cannot outcompete weeds; weeds remove water and nutrients that the crop desperately needs at this stage",
                "young plants are weak and weeds steal their water and nutrients",
              ]),
              "Young crops cannot outcompete weeds and need the water and nutrients",
              ["Early growth stage is when competition hurts most.", "Explain critical weeding period."],
            ),
            q1(
              "ag9a-prac-13",
              "standard",
              "Explain the difference between basal dressing and topdressing of fertiliser.",
              text([
                "basal dressing is fertiliser mixed with the soil at planting time to feed early growth; topdressing is fertiliser applied to the growing crop later to supply nutrients as it develops",
                "basal at planting, topdressing later on the growing crop",
              ]),
              "Basal is at planting; topdressing is later on the growing crop",
              ["Compare timing and method of fertiliser application.", "Contrast the two dressings."],
            ),
            q1(
              "ag9a-prac-14",
              "standard",
              "A farmer plants maize seeds very close together 'to get more plants'. Explain two problems this causes.",
              text([
                "plants compete for light, water and nutrients so all grow poorly; also diseases spread faster and harvesting is difficult",
                "overcrowding causes competition, poor growth and more disease",
              ]),
              "Overcrowding causes competition, poor growth and more disease",
              ["Dense planting increases competition and disease.", "Explain spacing problems."],
            ),
            q1(
              "ag9a-prac-15",
              "standard",
              "What is scouting and why should a farmer do it regularly?",
              text([
                "scouting is regularly inspecting crops for pests, diseases and nutrient problems; early detection allows control before losses become serious",
                "regular inspection to catch pests and diseases early",
              ]),
              "Regular inspection to detect pests and diseases early",
              ["Define scouting and its benefit.", "Explain crop inspection."],
            ),
            q1(
              "ag9a-prac-16",
              "standard",
              "Explain why harvesting maize at the right time reduces losses.",
              text([
                "harvesting when grains are mature and dry on the cob prevents mould, rot and pest attack that occur if cobs stay too long in the field",
                "mature dry grain resists mould and pests better than over-mature grain",
              ]),
              "Mature dry grain resists mould and pests and avoids field losses",
              ["Link harvest timing to grain quality and losses.", "Explain timely harvest."],
            ),
            bq({
              key: "ag9a-prac-17",
              difficulty: "standard",
              prompt: "Give two reasons why correct plant spacing is recommended for crops like maize.",
              answer: text([
                "prevents overcrowding competition for light, water and nutrients; allows good air circulation which reduces disease",
                "reduces competition and improves air circulation reducing disease",
              ]),
              finalAnswer: "Prevents overcrowding and improves air circulation",
              steps: [
                ["First reason", "Spacing stops plants competing for light, water and nutrients.", "M1"],
                ["Second reason", "Good spacing improves air flow and reduces disease.", "A1"],
              ],
              notes: ["Accept any two correct reasons."],
            }),
            q1(
              "ag9a-prac-18",
              "standard",
              "Which cultural practice most directly helps conserve soil moisture in dry areas?",
              mcq(
                ["Mulching", "Burning the field", "Removing all plants", "Deep ploughing daily"],
                0,
              ),
              "Mulching",
              ["Mulch covers the soil and slows evaporation.", "Recall moisture conservation."],
            ),
            q1(
              "ag9a-prac-19",
              "advanced",
              "A farmer plants maize without ploughing or harrowing on hard, compacted soil. Explain three likely consequences for the crop.",
              text([
                "seeds germinate poorly because the seedbed is rough; roots cannot penetrate compacted soil so plants grow weakly; rainwater runs off instead of soaking in, causing moisture stress",
                "poor germination, weak roots and water runoff",
              ]),
              "Poor germination, weak roots and water runoff",
              ["Connect land preparation to germination, roots and water.", "Analyse poor land prep."],
            ),
            q1(
              "ag9a-prac-20",
              "advanced",
              "A bean field was not weeded until ten weeks after planting. Explain the likely effect on yield and suggest how the farmer should manage weeding next season.",
              text([
                "yield will drop because weeds removed water and nutrients during the critical early growth period; next season weed early, within four to six weeks, and repeat as needed",
                "lower yield from early competition; weed within 4-6 weeks next time",
              ]),
              "Yield drops from early competition; weed within four to six weeks",
              ["Link late weeding to yield loss and correct timing.", "Evaluate and recommend."],
            ),
            q1(
              "ag9a-prac-21",
              "advanced",
              "A farmer reports that only half his maize seeds germinated. Suggest three possible causes related to planting practices.",
              text([
                "seeds planted too deep or too shallow; planted before the rains so soil was dry; poor land preparation left a hard seedbed",
                "wrong depth, dry soil at planting or poor seedbed",
              ]),
              "Wrong depth, dry soil or poor seedbed",
              ["Identify planting-practice causes of poor germination.", "Diagnose the problem."],
            ),
            q1(
              "ag9a-prac-22",
              "advanced",
              "Describe a suitable cultural practice plan for growing tomatoes on a small farm, from land preparation to harvest.",
              text([
                "prepare a fine seedbed or use seedlings; plant at correct spacing in rows; weed regularly; mulch to conserve moisture; apply fertiliser and scout for pests; harvest ripe tomatoes regularly",
                "prepare land, plant spaced seedlings, weed, mulch, fertilise, control pests and harvest regularly",
              ]),
              "Prepare land, plant spaced seedlings, weed, mulch, fertilise and harvest regularly",
              ["Apply the cultural practice sequence to tomatoes.", "Plan crop management."],
            ),
            q1(
              "ag9a-prac-23",
              "advanced",
              "Explain two benefits of conservation agriculture practices such as minimum tillage and keeping crop residues on the field.",
              text([
                "less ploughing preserves soil structure and reduces erosion; crop residues act as mulch conserving moisture and adding organic matter to the soil",
                "preserves soil structure and conserves moisture through residue mulch",
              ]),
              "Preserves soil structure and conserves moisture",
              ["Link reduced tillage and residues to soil health.", "Explain conservation agriculture."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "farm-water-and-inputs",
      title: "Farm Water and Inputs",
      description:
        "Describe water harvesting and irrigation methods and the farm inputs and budgeting used to run a farm.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "water-harvesting-and-irrigation",
          title: "Water harvesting and irrigation",
          summary:
            "Describe methods of harvesting rainwater and irrigating crops, especially in dry areas.",
          lesson: {
            objectives: [
              "Explain why water harvesting is important in Kenya",
              "Describe methods of harvesting rainwater",
              "Explain different irrigation methods and their advantages",
            ],
            explanation: [
              "Kenya's rainfall is unreliable — some areas get too little rain and rain comes in short, intense periods. Water harvesting means collecting rainwater during the wet season and storing it for use during dry spells or the dry season. It is essential for crop production in arid and semi-arid areas.",
              "Common harvesting methods include rock catchments, where runoff from rock surfaces is channelled into tanks or pans; sand dams, where a dam across a sandy riverbed stores water within the sand; earth dams and water pans that store runoff; and roof catchments, where rain falling on roofs is collected through gutters into tanks. Micro-catchments collect rain around individual plants.",
              "Once harvested, water reaches crops through irrigation. Drip irrigation delivers water slowly and directly to the roots through small tubes, wasting very little water — ideal for vegetables and orchards. Sprinkler irrigation sprays water like rain over the field. Furrow irrigation channels water along rows of crops. The watering can is used for small gardens and nurseries.",
              "Terracing on slopes slows runoff and prevents soil erosion while allowing water to soak in. Mulching also conserves soil moisture. Combining water harvesting with conservation agriculture — minimum tillage, cover crops and good agronomy — gives the best results in dry areas.",
            ],
            keyFacts: [
              {
                title: "Water harvesting",
                statement:
                  "Collecting rainwater in the wet season for use in dry times.",
              },
              {
                title: "Sand dam",
                statement: "Stores water within sand across a dry riverbed.",
              },
              {
                title: "Drip irrigation",
                statement: "Delivers water slowly and directly to roots; very efficient.",
              },
              {
                title: "Terracing",
                statement: "Slows runoff on slopes and prevents erosion.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Kitui has rocky hillsides and a small house. Suggest two ways she can harvest rainwater.",
              steps: [
                "Use rock catchments on the rocky hillsides to collect runoff.",
                "Fit gutters on the house roof to collect rain into tanks.",
              ],
              answer: "Rock catchments and roof catchment",
            },
            commonMistakes: [
              "Harvesting water without storing it — runoff is lost",
              "Using flood irrigation on steep land — causes erosion",
              "Ignoring that stored water needs protection from evaporation and contamination",
            ],
            realLifeLink:
              "Kitui county is famous for its sand dams, which have transformed dry riverbeds into reliable water sources for farms and communities.",
            diagrams: [waterNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Water harvesting",
              statement:
                "Collecting and storing rainwater for later agricultural use.",
            },
            {
              kind: "definition",
              title: "Irrigation",
              statement: "Artificial application of water to crops.",
            },
            {
              kind: "principle",
              title: "Efficiency",
              statement:
                "Drip irrigation wastes the least water; choose method to suit the crop and land.",
            },
          ],
          questions: [
            q1(
              "ag9a-water-01",
              "foundation",
              "Water harvesting is:",
              mcq(
                [
                  "Collecting rainwater and storing it for later use",
                  "Boiling river water for drinking",
                  "Building a borehole",
                  "Flooding the fields daily",
                ],
                0,
              ),
              "Collecting rainwater and storing it for later use",
              ["Harvesting captures rain for later use.", "Recall definition."],
            ),
            q1(
              "ag9a-water-02",
              "foundation",
              "Water harvesting is especially important in Kenya because:",
              mcq(
                [
                  "rainfall is unreliable and many areas experience dry spells",
                  "Kenya has too much rain everywhere",
                  "rivers are always full",
                  "crops never need water",
                ],
                0,
              ),
              "Rainfall is unreliable with frequent dry spells",
              ["Unreliable rains create the need for storage.", "Recall why harvest."],
            ),
            q1(
              "ag9a-water-03",
              "foundation",
              "A rock catchment works by:",
              mcq(
                [
                  "Collecting runoff from rock surfaces into tanks or pans",
                  "Pumping water from deep underground",
                  "Melting snow from mountains",
                  "Digging a well in rock",
                ],
                0,
              ),
              "Collecting runoff from rock surfaces into tanks or pans",
              ["Rock surfaces shed water that is collected.", "Recall rock catchment."],
            ),
            q1(
              "ag9a-water-04",
              "foundation",
              "A sand dam stores water by:",
              mcq(
                [
                  "Building a wall across a sandy riverbed so water is held within the sand",
                  "Pumping water into plastic bottles",
                  "Covering a river with concrete",
                  "Planting trees in the river",
                ],
                0,
              ),
              "Holding water within sand behind a wall across a riverbed",
              ["Sand dams store water in the sand of dry riverbeds.", "Recall sand dam."],
            ),
            q1(
              "ag9a-water-05",
              "foundation",
              "Roof catchment harvests rainwater by:",
              mcq(
                [
                  "Collecting rain that falls on a roof through gutters into a tank",
                  "Soaking the roof with a hose",
                  "Melting ice on the roof",
                  "Drilling through the roof",
                ],
                0,
              ),
              "Collecting roof runoff through gutters into a tank",
              ["Gutters channel roof rain to storage.", "Recall roof catchment."],
            ),
            q1(
              "ag9a-water-06",
              "foundation",
              "Drip irrigation delivers water by:",
              mcq(
                [
                  "Slowly dripping it directly to the roots through tubes",
                  "Flooding the whole field at once",
                  "Spraying it high into the air",
                  "Pouring it only once a year",
                ],
                0,
              ),
              "Slowly dripping water directly to the roots through tubes",
              ["Drip lines place water at the root zone.", "Recall drip irrigation."],
            ),
            q1(
              "ag9a-water-07",
              "foundation",
              "Terracing on a slope mainly helps to:",
              mcq(
                [
                  "Slow runoff and prevent soil erosion while letting water soak in",
                  "Make the land flat for building",
                  "Increase rainfall",
                  "Kill weeds only",
                ],
                0,
              ),
              "Slow runoff and prevent erosion while letting water soak in",
              ["Terraces break slope length and trap water.", "Recall terracing."],
            ),
            q1(
              "ag9a-water-08",
              "foundation",
              "A water pan is:",
              mcq(
                [
                  "A dug depression that stores rainwater runoff",
                  "A pan used for cooking",
                  "A metal water tank",
                  "A type of irrigation pipe",
                ],
                0,
              ),
              "A dug depression that stores rainwater runoff",
              ["Pans are excavated to hold runoff.", "Recall water pan."],
            ),
            q1(
              "ag9a-water-09",
              "foundation",
              "A micro-catchment collects rainwater:",
              mcq(
                [
                  "From a small area around an individual plant",
                  "From a whole river",
                  "Only from the ocean",
                  "From underground springs",
                ],
                0,
              ),
              "From a small area around an individual plant",
              ["Micro-catchments serve single plants.", "Recall micro-catchment."],
            ),
            q1(
              "ag9a-water-10",
              "standard",
              "A farm in an arid area has large exposed rock outcrops. Which water harvesting method is most suitable and why?",
              text([
                "rock catchment because rain running off the rock surfaces can be channelled into tanks or pans for storage",
                "rock catchment — runoff from rocks is easy to collect",
              ]),
              "Rock catchment, because rock runoff is easily collected",
              ["Match method to available resource (rock).", "Apply method selection."],
            ),
            q1(
              "ag9a-water-11",
              "standard",
              "Explain how a sand dam stores water in a dry riverbed.",
              text([
                "a wall is built across the sandy riverbed; during floods sand builds up behind the wall and the water is stored in the spaces between the sand particles",
                "wall across riverbed traps sand which stores flood water",
              ]),
              "A wall traps sand which holds flood water",
              ["Describe the sand dam mechanism.", "Explain the structure."],
            ),
            q1(
              "ag9a-water-12",
              "standard",
              "State two benefits of storing harvested rainwater on a farm.",
              text([
                "water is available during dry spells for irrigation; it reduces crop failure risk and can also provide water for livestock and domestic use",
                "irrigation during dry spells and reduced crop failure risk",
              ]),
              "Water for irrigation in dry spells and reduced crop failure",
              ["List uses of stored water.", "Explain storage benefits."],
            ),
            q1(
              "ag9a-water-13",
              "standard",
              "Compare drip irrigation and furrow irrigation, giving one advantage of each.",
              text([
                "drip delivers water directly to roots with little waste, ideal for vegetables; furrow channels water along crop rows and is cheaper to set up for field crops",
                "drip is efficient; furrow is simpler and cheaper",
              ]),
              "Drip is efficient; furrow is simpler and cheaper",
              ["Contrast efficiency, cost and suitability.", "Compare methods."],
            ),
            q1(
              "ag9a-water-14",
              "standard",
              "Explain how mulching helps conserve soil moisture.",
              text([
                "mulch covers the soil surface so sunlight cannot reach it directly, slowing evaporation and keeping the soil moist longer",
                "mulch shades the soil and reduces evaporation",
              ]),
              "Mulch shades the soil and reduces evaporation",
              ["Link mulch cover to slower evaporation.", "Explain moisture conservation."],
            ),
            bq({
              key: "ag9a-water-15",
              difficulty: "standard",
              prompt: "Describe the steps a farmer follows to harvest rainwater from a house roof.",
              answer: text([
                "fit gutters along the roof edges to collect runoff; channel the water through a pipe; filter it into a storage tank; use it for irrigation or domestic purposes",
                "gutters, pipe, filter, tank",
              ]),
              finalAnswer: "Gutters collect roof runoff, pipe it to a filtered storage tank",
              steps: [
                ["Collection", "Fit gutters on the roof edges to catch runoff.", "M1"],
                ["Storage", "Pipe the water through a filter into a tank for use.", "A1"],
              ],
              notes: ["Accept any correct sequence of collection, conveyance and storage."],
            }),
            q1(
              "ag9a-water-16",
              "standard",
              "Why is terracing recommended for farms on steep slopes?",
              text([
                "terraces reduce the speed of runoff, prevent soil erosion and allow rainwater to soak into the soil instead of washing away",
                "it slows runoff, prevents erosion and helps water soak in",
              ]),
              "It slows runoff, prevents erosion and helps water soak in",
              ["Link terraces to erosion control and infiltration.", "Explain terracing."],
            ),
            q1(
              "ag9a-water-17",
              "standard",
              "A farmer's roof measures 40 square metres and receives 25 mm of rain. Calculate the volume of water harvested, in litres.",
              num(1000, "litres"),
              "1000 litres",
              ["1 mm of rain on 1 m² gives 1 litre; so 40 × 25 = 1000 litres.", "Compute roof area times rainfall."],
            ),
            q1(
              "ag9a-water-18",
              "standard",
              "State two factors that determine how much water a roof catchment can harvest.",
              text([
                "the size of the roof and the amount (intensity and duration) of rainfall; also the condition of gutters",
                "roof size and rainfall amount",
              ]),
              "Roof size and amount of rainfall",
              ["Yield depends on catchment area and rainfall.", "List influencing factors."],
            ),
            q1(
              "ag9a-water-19",
              "advanced",
              "A farmer in semi-arid Machakos has a seasonal river, a rocky hillside and a small house. Design a water harvesting system for his two-acre farm.",
              text([
                "build a sand dam or earth dam across the seasonal river to store water; add a rock catchment on the hillside feeding a tank; fit roof gutters to the house; use drip irrigation to apply the stored water to crops",
                "sand dam or pond plus rock catchment and roof tank, with drip irrigation",
              ]),
              "Sand dam plus rock catchment and roof tank with drip irrigation",
              ["Combine suitable harvesting methods with efficient irrigation.", "Design the system."],
            ),
            q1(
              "ag9a-water-20",
              "advanced",
              "Explain why many farm dams and pans silt up over time and suggest two ways to prevent it.",
              text([
                "runoff carries soil and debris into the dam, filling it with silt; prevent by planting grass or trees on the catchment area and building silt traps or desilting regularly",
                "soil erosion fills dams with silt; plant cover and use silt traps",
              ]),
              "Eroded soil silts dams; plant catchment cover and use silt traps",
              ["Identify silt source and two control measures.", "Analyse dam maintenance."],
            ),
            q1(
              "ag9a-water-21",
              "advanced",
              "Explain how water harvesting can be combined with conservation agriculture to improve yields in dry areas.",
              text([
                "harvested water irrigates crops during dry spells while minimum tillage, crop residues as mulch and cover crops conserve the same water in the soil, so each practice reinforces the other",
                "stored water plus residue mulch and minimum tillage conserve moisture together",
              ]),
              "Stored water plus residue mulch and minimum tillage conserve moisture together",
              ["Show how the practices complement each other.", "Integrate the methods."],
            ),
            q1(
              "ag9a-water-22",
              "advanced",
              "A farmer's water pan dries up two months before the rains return. Explain two causes and two possible solutions.",
              text([
                "causes: the catchment area is too small for the water demand, or silt has reduced storage; solutions: enlarge the catchment or add another harvesting structure, and desilt the pan",
                "small catchment or silted pan; enlarge catchment and desilt",
              ]),
              "Small catchment or silted pan; enlarge catchment and desilt",
              ["Diagnose causes and propose fixes.", "Problem-solve storage shortage."],
            ),
            q1(
              "ag9a-water-23",
              "advanced",
              "A small-scale vegetable farmer must choose between investing in a drip irrigation system or drilling a borehole. Evaluate both options for a farm near Nakuru.",
              text([
                "drip irrigation is cheaper and efficient but needs a reliable water source; a borehole gives year-round water but is expensive to drill and maintain; the best choice depends on the farm's budget, water table and crop water needs",
                "drip is cheap but needs a water source; borehole is costly but reliable; depends on budget",
              ]),
              "Drip is cheap but needs water; borehole is costly but reliable",
              ["Weigh cost, reliability and water availability.", "Evaluate the options."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-inputs-and-budgeting",
          title: "Farm inputs and budgeting",
          summary:
            "Identify farm inputs such as seeds, fertilisers, pesticides and tools, and explain budgeting and record keeping.",
          lesson: {
            objectives: [
              "Identify the main categories of farm inputs",
              "Explain the safe and correct use of fertilisers and pesticides",
              "Describe farm budgets, records and how profit is calculated",
            ],
            explanation: [
              "Farm inputs are the resources a farmer buys to produce crops or keep animals. The main inputs are seeds, fertilisers, pesticides, farm tools and labour. Certified improved seeds give higher yields and resist diseases. Fertilisers like DAP, CAN and NPK supply nutrients that the soil lacks. Pesticides — insecticides, herbicides and fungicides — control pests, weeds and diseases.",
              "Farm tools such as the jembe, panga, wheelbarrow and knapsack sprayer help with land preparation, weeding and spraying. Labour may be the farmer's own or hired workers. Choosing the right input matters: a soil test tells the farmer which fertiliser the soil needs, and the pesticide label gives the correct dosage and safety precautions.",
              "A farm budget is a plan of expected income and expenses for a season. It helps the farmer decide how much to spend on inputs and whether the farm will make a profit. Before buying inputs, the farmer lists expected sales (income) and all costs (expenses). Profit is calculated as income minus expenses. If expenses are higher than income, the farm runs at a loss.",
              "Keeping farm records — writing down what was spent and earned — lets the farmer see which enterprises are profitable, plan next season's budget and prove income for loans or subsidies. Good records include a cash book of money in and out, a stock record of inputs and produce, and notes on yields and prices received.",
            ],
            keyFacts: [
              {
                title: "Farm inputs",
                statement:
                  "Seeds, fertilisers, pesticides, tools and labour used in production.",
              },
              {
                title: "DAP fertiliser",
                statement: "A fertiliser rich in phosphorus for root and early growth.",
              },
              {
                title: "Farm budget",
                statement: "A plan of expected income and expenses for a season.",
              },
              {
                title: "Profit",
                statement: "Income minus expenses; positive profit means the farm earns money.",
              },
            ],
            workedExample: {
              problem:
                "A farmer spends KSh 40,000 on maize inputs and sells the harvest for KSh 65,000. Calculate the profit.",
              steps: [
                "Profit = income - expenses = 65,000 - 40,000.",
                "Profit = KSh 25,000.",
              ],
              answer: "KSh 25,000 profit",
            },
            commonMistakes: [
              "Buying fertiliser without a soil test — wrong nutrients waste money",
              "Ignoring the pesticide label — overdose harms crops, people and the environment",
              "Not keeping records — the farmer cannot tell which enterprise is profitable",
            ],
            realLifeLink:
              "Kenya's 'One Acre Fund' and government extension programmes help small farmers plan budgets and buy inputs on credit for the planting season.",
            diagrams: [inputTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm input",
              statement: "Any resource bought or used to produce farm products.",
            },
            {
              kind: "definition",
              title: "Farm budget",
              statement: "A plan of expected income and expenses for a production period.",
            },
            {
              kind: "formula",
              title: "Profit",
              statement: "Profit = total income - total expenses.",
            },
          ],
          questions: [
            q1(
              "ag9a-input-01",
              "foundation",
              "Certified improved seeds are preferred because they:",
              mcq(
                [
                  "Give higher yields and resist diseases better than ordinary seeds",
                  "Are always free",
                  "Never need planting",
                  "Grow without water",
                ],
                0,
              ),
              "Give higher yields and resist diseases",
              ["Improved seed has better genetics.", "Recall seed quality."],
            ),
            q1(
              "ag9a-input-02",
              "foundation",
              "DAP fertiliser is especially rich in:",
              mcq(["Phosphorus", "Water only", "Pesticide chemicals", "Organic matter"], 0),
              "Phosphorus",
              ["DAP supplies nitrogen and phosphorus, mainly for roots.", "Recall fertiliser content."],
            ),
            q1(
              "ag9a-input-03",
              "foundation",
              "CAN fertiliser mainly supplies the nutrient:",
              mcq(["Nitrogen", "Phosphorus", "Potassium", "Calcium only"], 0),
              "Nitrogen",
              ["CAN is calcium ammonium nitrate, rich in nitrogen.", "Recall CAN."],
            ),
            q1(
              "ag9a-input-04",
              "foundation",
              "Pesticides are farm inputs used to control:",
              mcq(
                ["Pests, weeds and diseases",
                 "Only the weather",
                 "Soil colour",
                 "Market prices"],
                0,
              ),
              "Pests, weeds and diseases",
              ["Pesticides control harmful organisms.", "Recall pesticide purpose."],
            ),
            q1(
              "ag9a-input-05",
              "foundation",
              "A farm budget is:",
              mcq(
                [
                  "A plan of expected income and expenses for a season",
                  "A list of neighbours",
                  "A type of crop",
                  "A payment to the government",
                ],
                0,
              ),
              "A plan of expected income and expenses",
              ["Budgeting plans money in and out.", "Recall budget definition."],
            ),
            q1(
              "ag9a-input-06",
              "foundation",
              "Farm records are important because they help the farmer to:",
              mcq(
                [
                  "Track income, expenses and profits to plan better",
                  "Make the farm look busy",
                  "Avoid buying any inputs",
                  "Hide losses from neighbours",
                ],
                0,
              ),
              "Track income, expenses and profits",
              ["Records show what works financially.", "Recall record keeping."],
            ),
            q1(
              "ag9a-input-07",
              "foundation",
              "Herbicides are chemicals used to kill:",
              mcq(["Weeds", "Insects only", "Fungi in bread", "Rats in the house"], 0),
              "Weeds",
              ["Herbicides target weeds.", "Recall pesticide types."],
            ),
            q1(
              "ag9a-input-08",
              "foundation",
              "Farm tools such as the jembe, panga and wheelbarrow are examples of:",
              mcq(["Farm implements", "Fertilisers", "Pesticides", "Seeds"], 0),
              "Farm implements",
              ["Tools are implements used in farm work.", "Recall farm tools."],
            ),
            q1(
              "ag9a-input-09",
              "foundation",
              "Profit on a farm is calculated as:",
              mcq(
                ["Income minus expenses",
                 "Expenses minus income",
                 "Income plus expenses",
                 "Only the cost of seeds"],
                0,
              ),
              "Income minus expenses",
              ["Profit = income - expenses.", "Recall profit formula."],
            ),
            q1(
              "ag9a-input-10",
              "standard",
              "Explain why a farmer should test the soil before buying fertiliser.",
              text([
                "soil testing shows which nutrients are lacking so the farmer buys only the needed fertiliser, saving money and avoiding damage from excess fertiliser",
                "the test shows which nutrients are missing so the right fertiliser is bought",
              ]),
              "Soil test shows which nutrients are lacking",
              ["Link testing to correct fertiliser choice.", "Explain soil testing."],
            ),
            q1(
              "ag9a-input-11",
              "standard",
              "State two safety precautions a farmer must follow when using pesticides.",
              text([
                "wear protective clothing such as gloves, boots and a mask; follow the label instructions for dosage and observe the waiting period before harvesting",
                "protective clothing and follow label dosage and waiting period",
              ]),
              "Wear protective clothing and follow label instructions",
              ["Safety includes PPE and correct dosage.", "Recall pesticide safety."],
            ),
            q1(
              "ag9a-input-12",
              "standard",
              "Give two ways keeping farm records benefits a farmer.",
              text([
                "records show which crops or animals are profitable and help plan next season's spending; they also provide evidence of income for loans or subsidies",
                "identify profitable enterprises and support loans",
              ]),
              "Show profitable enterprises and support loans or planning",
              ["List two record-keeping benefits.", "Explain records."],
            ),
            q1(
              "ag9a-input-13",
              "standard",
              "Distinguish between capital expenses and running expenses on a farm, giving one example of each.",
              text([
                "capital expenses are one-time purchases of lasting assets like a tractor or water tank; running expenses are recurring costs like seeds, fertiliser and labour each season",
                "capital is lasting assets; running is seasonal recurring costs",
              ]),
              "Capital = lasting assets; running = recurring seasonal costs",
              ["Classify expenses by duration.", "Distinguish expense types."],
            ),
            q1(
              "ag9a-input-14",
              "standard",
              "A farmer earns KSh 80,000 from tomato sales and spends KSh 55,000 on inputs and labour. Calculate the profit.",
              num(25000, "KSh"),
              "KSh 25,000",
              ["Profit = 80,000 - 55,000 = KSh 25,000.", "Subtract expenses from income."],
            ),
            q1(
              "ag9a-input-15",
              "standard",
              "Explain why buying certified seeds is better than saving seed from the previous harvest in many cases.",
              text([
                "certified seeds are pure, disease-free and of known variety with guaranteed germination; farm-saved seed may carry diseases and lose vigour over time",
                "certified seed is disease-free with known variety and germination",
              ]),
              "Certified seed is disease-free with guaranteed germination",
              ["Compare seed quality and reliability.", "Explain certified seed."],
            ),
            q1(
              "ag9a-input-16",
              "standard",
              "When should fertiliser be applied during crop production?",
              mcq(
                [
                  "As basal dressing at planting and again as topdressing later",
                  "Only once at harvest time",
                  "Never, crops get all nutrients from air",
                  "Only on weeds",
                ],
                0,
              ),
              "Basal at planting and topdressing later",
              ["Fertiliser is applied at planting and during growth.", "Recall fertiliser timing."],
            ),
            q1(
              "ag9a-input-17",
              "standard",
              "A poultry farmer sells eggs for KSh 120,000 in a year and spends KSh 90,000 on feed, drugs and labour. What is the profit?",
              num(30000, "KSh"),
              "KSh 30,000",
              ["Profit = 120,000 - 90,000 = KSh 30,000.", "Subtract expenses from income."],
            ),
            q1(
              "ag9a-input-18",
              "standard",
              "Explain why a farmer should prepare a budget before the planting season.",
              text([
                "a budget shows how much money is needed for inputs and whether the farm can afford them; it prevents overspending and helps plan purchases and sales",
                "it shows required spending and prevents overspending",
              ]),
              "It shows required spending and prevents overspending",
              ["Link budget to planning and affordability.", "Explain budgeting."],
            ),
            q1(
              "ag9a-input-19",
              "advanced",
              "A farmer's budget shows expected income of KSh 200,000 and expenses of KSh 260,000 for a maize season. Should he proceed? Explain.",
              text([
                "no — expenses exceed income by KSh 60,000 so the farm would make a loss; he should reduce costs, increase expected yield or income, or seek cheaper inputs before planting",
                "no, it would lose KSh 60,000; reduce costs or increase income",
              ]),
              "No — it would run at a KSh 60,000 loss",
              ["Compare income and expenses; advise action.", "Evaluate the budget."],
            ),
            q1(
              "ag9a-input-20",
              "advanced",
              "Explain how a farm can have high sales income yet still make a loss.",
              text([
                "if expenses such as feed, fertiliser, hired labour and transport are higher than the income from sales, the farm loses money despite high turnover; this is why tracking all costs matters",
                "expenses exceed income even when sales are high",
              ]),
              "Expenses can exceed income even with high sales",
              ["Explain the difference between turnover and profit.", "Analyse loss scenario."],
            ),
            q1(
              "ag9a-input-21",
              "advanced",
              "A farmer has KSh 50,000 to spend on inputs for one acre of maize. Plan how he might allocate the money across seeds, fertiliser and pest control.",
              text([
                "spend on certified seed first, then basal fertiliser based on a soil test, and reserve some for topdressing and pesticides; e.g. seed 10,000, fertiliser 25,000, pesticides and labour 15,000",
                "prioritise seed and fertiliser, reserve funds for topdressing and pesticides",
              ]),
              "Prioritise seed and fertiliser, reserve for topdressing and pesticides",
              ["Allocate budget across input categories sensibly.", "Plan input spending."],
            ),
            q1(
              "ag9a-input-22",
              "advanced",
              "Compare buying inorganic fertiliser with using farmyard manure, giving one advantage of each.",
              text([
                "inorganic fertiliser acts quickly and supplies specific nutrients but is expensive and can damage soil if overused; manure is cheap, improves soil structure and organic matter but acts slowly and has lower nutrient content",
                "fertiliser is fast but costly; manure is cheap and improves soil but slow",
              ]),
              "Fertiliser is fast but costly; manure is cheap and improves soil but slow",
              ["Weigh nutrient content, cost and soil effects.", "Compare input options."],
            ),
            q1(
              "ag9a-input-23",
              "advanced",
              "A farmer's records show his vegetable enterprise has lost money for three seasons. Suggest four actions he could take based on the records.",
              text([
                "review which costs are too high and cut them; check prices received and find better markets; consider changing the crop mix to more profitable varieties; improve yields through better practices or reduce the area planted",
                "cut costs, find better markets, change crops or improve yields",
              ]),
              "Cut costs, find better markets, change crops or improve yields",
              ["Use records to diagnose and correct losses.", "Recommend corrective actions."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "post-harvest-and-marketing",
      title: "Post-Harvest and Marketing",
      description:
        "Describe how to handle, store and market farm produce to reduce losses and earn better prices.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "post-harvest-handling-and-storage",
          title: "Post-harvest handling and storage",
          summary:
            "Describe the steps of harvesting, grading, drying, packaging and storing farm produce safely.",
          lesson: {
            objectives: [
              "Explain what post-harvest handling involves",
              "Describe grading, drying and packaging of produce",
              "Explain storage methods that protect produce from pests and spoilage",
            ],
            explanation: [
              "Post-harvest handling covers everything that happens to produce after it is picked or harvested: handling, sorting, grading, cleaning, drying, packaging, storage and transport to market. Poor handling causes bruising, rot and pest damage, and can destroy half or more of a harvest.",
              "Harvesting at the right time is the first step — produce picked too early is immature and low quality; picked too late it may be over-ripe and spoiling. Grading sorts produce by size and quality so the best produce fetches a better price. Cleaning removes soil and debris. Drying removes moisture from grains and some fruits so mould and pests cannot grow.",
              "Packaging protects produce during transport and display. Crates, bags, baskets and cartons keep produce intact and presentable. For grains, packaging in hermetic bags or storing in cribs and silos protects against weevils and other storage pests. Vegetables and fruits are often kept in cool, shaded or refrigerated conditions to slow ripening and spoilage.",
              "Storage allows farmers to keep produce and sell when prices are high rather than selling everything immediately at harvest when prices are low. However, stored produce must be kept clean and dry, checked regularly for pests, and stored in suitable structures. Good post-harvest practices turn a harvest into income; poor ones turn it into losses.",
            ],
            keyFacts: [
              {
                title: "Post-harvest losses",
                statement:
                  "Produce lost to bruising, rot and pests after harvest — often huge.",
              },
              {
                title: "Grading",
                statement: "Sorting produce by size and quality for better prices.",
              },
              {
                title: "Hermetic bags",
                statement: "Airtight bags that keep storage pests out of grain.",
              },
              {
                title: "Storage benefit",
                statement: "Lets farmers sell later when prices are higher.",
              },
            ],
            workedExample: {
              problem:
                "A maize farmer wants to store his harvest for three months until prices rise. Suggest a safe method and two precautions.",
              steps: [
                "Dry the cobs fully, shell and clean the grain.",
                "Store in a crib, silo or hermetic bag away from moisture and pests.",
              ],
              answer: "Dry, clean grain stored in a crib or hermetic bag",
            },
            commonMistakes: [
              "Harvesting too early or too late",
              "Storing damp grain — mould and pests destroy it",
              "Rough handling that bruises fruits and vegetables",
              "Selling everything at once at harvest when prices are lowest",
            ],
            realLifeLink:
              "Hermetic bags such as Purdue Improved Crop Storage bags have helped Kenyan farmers keep maize weevil-free for months without chemicals.",
            diagrams: [harvestFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Post-harvest handling",
              statement:
                "All practices applied to produce after harvest up to marketing.",
            },
            {
              kind: "principle",
              title: "Dryness",
              statement: "Dry produce resists mould and storage pests.",
            },
            {
              kind: "principle",
              title: "Timing",
              statement: "Harvest and sell at the right time for quality and price.",
            },
          ],
          questions: [
            q1(
              "ag9a-ph-01",
              "foundation",
              "Post-harvest handling begins:",
              mcq(
                ["At harvest time", "At planting time", "During land preparation", "After selling"],
                0,
              ),
              "At harvest time",
              ["Handling starts when produce is picked.", "Recall the sequence."],
            ),
            q1(
              "ag9a-ph-02",
              "foundation",
              "Grading produce means:",
              mcq(
                [
                  "Sorting it by size and quality",
                  "Weighing it only",
                  "Painting it",
                  "Cooking it",
                ],
                0,
              ),
              "Sorting it by size and quality",
              ["Grading sorts produce into quality classes.", "Recall grading."],
            ),
            q1(
              "ag9a-ph-03",
              "foundation",
              "Drying grains before storage mainly helps to:",
              mcq(
                [
                  "Remove moisture so mould and pests cannot grow",
                  "Make them taste sweeter",
                  "Change their colour only",
                  "Increase their weight for cheating",
                ],
                0,
              ),
              "Remove moisture so mould and pests cannot grow",
              ["Dry grain resists spoilage.", "Recall drying purpose."],
            ),
            q1(
              "ag9a-ph-04",
              "foundation",
              "Hermetic bags protect stored grain by:",
              mcq(
                [
                  "Sealing it airtight so weevils and other pests cannot enter or breathe",
                  "Adding colour to the grain",
                  "Making the grain heavier",
                  "Keeping rats out only",
                ],
                0,
              ),
              "Sealing grain airtight so pests cannot enter",
              ["Hermetic bags suffocate storage pests.", "Recall hermetic storage."],
            ),
            q1(
              "ag9a-ph-05",
              "foundation",
              "A maize crib is used to:",
              mcq(
                ["Store dried maize cobs safely above the ground", "Cook maize", "Sell maize", "Plant maize"],
                0,
              ),
              "Store dried maize cobs safely above the ground",
              ["Cribs are raised stores for cobs.", "Recall grain storage."],
            ),
            q1(
              "ag9a-ph-06",
              "foundation",
              "Harvesting produce at the right time ensures:",
              mcq(
                [
                  "Good quality and fewer losses from over-ripening or pests",
                  "Bigger farms",
                  "More rainfall",
                  "Cheaper fertiliser",
                ],
                0,
              ),
              "Good quality and fewer losses",
              ["Timely harvest protects quality.", "Recall harvest timing."],
            ),
            q1(
              "ag9a-ph-07",
              "foundation",
              "Packaging produce protects it during:",
              mcq(
                ["Transport and display at the market", "Planting", "Weeding", "Rain only"],
                0,
              ),
              "Transport and display at the market",
              ["Packaging prevents damage in transit.", "Recall packaging."],
            ),
            q1(
              "ag9a-ph-08",
              "foundation",
              "Rough handling of fruits and vegetables causes:",
              mcq(["Bruising and damage that lowers quality", "Higher prices", "Better taste", "Longer shelf life"], 0),
              "Bruising and damage that lowers quality",
              ["Bruising reduces market value.", "Recall handling care."],
            ),
            q1(
              "ag9a-ph-09",
              "foundation",
              "Leafy vegetables like sukuma wiki are best stored:",
              mcq(
                ["In a cool, shaded place to slow wilting", "In direct hot sun", "In waterlogged soil", "In sealed plastic bags for weeks"],
                0,
              ),
              "In a cool, shaded place to slow wilting",
              ["Cool storage slows spoilage of greens.", "Recall vegetable storage."],
            ),
            q1(
              "ag9a-ph-10",
              "standard",
              "Arrange these maize post-harvest steps in order: drying, harvesting, storage, grading.",
              text([
                "harvesting, drying, grading, storage",
                "harvest, dry, grade, store",
              ]),
              "Harvesting, drying, grading, storage",
              ["Produce moves from field to store.", "Order the steps."],
            ),
            q1(
              "ag9a-ph-11",
              "standard",
              "Explain why grains must be dried before being stored for long periods.",
              text([
                "dry grain has low moisture so mould cannot grow and storage pests like weevils cannot survive or breed; damp grain spoils quickly",
                "dry grain resists mould and weevils; damp grain spoils",
              ]),
              "Dry grain resists mould and pests; damp grain spoils",
              ["Link moisture to spoilage organisms.", "Explain drying before storage."],
            ),
            q1(
              "ag9a-ph-12",
              "standard",
              "Give two benefits of grading produce before selling it.",
              text([
                "graded produce earns better prices because buyers pay more for uniform quality; it also reduces arguments and losses at the market and helps the farmer know the true value of the harvest",
                "better prices and easier selling",
              ]),
              "Better prices and easier selling",
              ["Grading links quality to price.", "List grading benefits."],
            ),
            q1(
              "ag9a-ph-13",
              "standard",
              "Name the common storage pest of maize and state one way to control it without chemicals.",
              text([
                "maize weevil; control by storing dry grain in hermetic bags or airtight containers, or in raised cribs",
                "weevil; hermetic bags or cribs",
              ]),
              "Maize weevil — use hermetic bags or cribs",
              ["Identify pest and a chemical-free control.", "Recall storage pests."],
            ),
            bq({
              key: "ag9a-ph-14",
              difficulty: "standard",
              prompt: "Name any four post-harvest operations a farmer performs on tomatoes before selling them.",
              answer: text([
                "harvesting, sorting/grading, cleaning, packaging, and storage or transport to market",
                "harvest, grade, clean, package, transport",
              ]),
              finalAnswer: "Harvesting, grading, cleaning and packaging",
              steps: [
                ["Name two operations", "Harvesting and grading (or cleaning/packaging).", "M1"],
                ["Name two more", "Cleaning and packaging (or storage/transport).", "A1"],
              ],
              notes: ["Accept any four correct post-harvest operations."],
            }),
            q1(
              "ag9a-ph-15",
              "standard",
              "Explain why produce should be cleaned before storage.",
              text([
                "soil and debris on produce harbour mould and pests and cause rot; cleaning removes these so the produce stores safely and looks better for sale",
                "cleaning removes soil and pests that cause rot",
              ]),
              "Cleaning removes soil and pests that cause rot",
              ["Link cleanliness to storage safety.", "Explain cleaning."],
            ),
            q1(
              "ag9a-ph-16",
              "standard",
              "Explain two effects of poor packaging on vegetables being transported to market.",
              text([
                "produce gets bruised and crushed so it loses quality and fetches a lower price; also it may spill or dry out and become unmarketable",
                "bruising lowers quality and produce may dry out or spill",
              ]),
              "Bruising lowers quality and produce may dry out or spill",
              ["Connect packaging to quality and losses.", "Explain packaging role."],
            ),
            q1(
              "ag9a-ph-17",
              "standard",
              "Suggest three ways a farmer can reduce post-harvest losses of fruits like mangoes.",
              text([
                "harvest carefully to avoid bruising, sort out damaged fruit, store in a cool shaded place or process into dried fruit or juice to extend shelf life",
                "careful harvest, sorting and cool storage or processing",
              ]),
              "Careful harvest, sorting and cool storage or processing",
              ["List handling, storage and processing options.", "Recommend loss reduction."],
            ),
            q1(
              "ag9a-ph-18",
              "standard",
              "Which is the best way to store maize grain for several months?",
              mcq(
                [
                  "In a clean, dry crib or hermetic bag away from pests",
                  "In a wet sack on the floor",
                  "In an open heap in the rain",
                  "In a plastic bag with holes",
                ],
                0,
              ),
              "In a clean, dry crib or hermetic bag",
              ["Dry, sealed, raised storage protects grain.", "Choose storage method."],
            ),
            q1(
              "ag9a-ph-19",
              "advanced",
              "A tomato farmer loses half his harvest every season. Suggest four likely post-harvest causes and matching solutions.",
              text([
                "harvesting over-ripe or damaged fruit, rough handling causing bruising, storing in hot sun causing wilting, and transporting without packaging; solve by harvesting at the right stage, sorting, packing in crates and storing cool",
                "over-ripeness, rough handling, heat and poor transport; fix by sorting, packing and cool storage",
              ]),
              "Over-ripeness, rough handling, heat and poor transport",
              ["Diagnose causes and pair each with a solution.", "Analyse losses."],
            ),
            q1(
              "ag9a-ph-20",
              "advanced",
              "Compare sun drying and mechanical drying of maize, giving one advantage of each.",
              text([
                "sun drying is cheap and needs no machines but depends on weather and can be contaminated; mechanical drying is fast and reliable regardless of weather but costs money and needs fuel or electricity",
                "sun drying is cheap but weather-dependent; mechanical is fast but costly",
              ]),
              "Sun drying is cheap but weather-dependent; mechanical is fast but costly",
              ["Weigh cost, speed and reliability.", "Compare drying methods."],
            ),
            q1(
              "ag9a-ph-21",
              "advanced",
              "Design a post-harvest plan for a bean harvest that minimises losses before sale.",
              text([
                "harvest when pods are dry but before shattering, thresh and winnow carefully, sort out damaged beans, dry to safe moisture, store in clean bags or crates away from pests, and sell graded lots",
                "harvest dry pods, thresh, sort, dry, store clean and sell graded",
              ]),
              "Harvest dry pods, thresh, sort, dry, store clean and sell graded",
              ["Apply the handling sequence to beans.", "Plan post-harvest."],
            ),
            q1(
              "ag9a-ph-22",
              "advanced",
              "Explain how proper storage can increase a farmer's total income from a harvest.",
              text([
                "storing produce safely lets the farmer wait and sell when prices are high instead of selling everything at harvest when prices are lowest; storage also prevents losses so more produce is available to sell",
                "sell later at higher prices and avoid losses",
              ]),
              "Sell later at higher prices and avoid losses",
              ["Link storage to price timing and quantity.", "Explain economic benefit."],
            ),
            q1(
              "ag9a-ph-23",
              "advanced",
              "A farmer wants to decide whether to harvest maize early for sale as fresh cobs or leave it to dry fully for grain. Evaluate both options.",
              text([
                "early harvest gives quick cash and fresh-cob sales but lower total value and risks field losses; full drying gives more grain, better storage and higher price but takes longer and needs storage facilities; the choice depends on market demand and storage ability",
                "early gives quick cash but lower value; drying gives more grain and price but needs time and storage",
              ]),
              "Early harvest gives quick cash; drying gives more grain but needs storage",
              ["Weigh timing, price and storage requirements.", "Evaluate the decision."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "marketing-farm-produce",
          title: "Marketing farm produce",
          summary:
            "Describe the channels through which farmers sell produce and how to earn better prices.",
          lesson: {
            objectives: [
              "Define marketing of farm produce",
              "Describe the main marketing channels available to farmers",
              "Explain how grading, cooperatives and value addition improve prices",
            ],
            explanation: [
              "Marketing is the process of moving farm produce from the farmer to the consumer in exchange for money. It includes harvesting, grading, transport, selling and receiving payment. A farmer who cannot sell produce cannot earn income, so marketing is as important as growing the crop.",
              "Farmers can sell through several channels. Farm gate sales mean the buyer comes to the farm — convenient but prices are often lower. Local markets are held on market days and give access to many buyers. Wholesale markets in towns buy large quantities from traders. Supermarkets, hotels and institutions buy graded produce, sometimes under contract. Cooperatives and farmer groups sell together, giving members better bargaining power.",
              "Middlemen or brokers buy produce from farmers and resell it at a profit. While they offer quick cash and transport, farmers often receive lower prices because the middleman takes a share. Joining a cooperative helps farmers bargain collectively and get better prices. Contract farming — an agreement with a company to supply a crop at an agreed price — gives farmers a guaranteed market and sometimes inputs on credit.",
              "Value addition increases the price of produce by processing it — for example drying mangoes, making milk into yoghurt or ghee, milling maize into flour, or packing vegetables attractively. Grading produce by quality before selling also earns better prices. To choose the best channel, a farmer should compare prices in different markets, consider transport costs, and keep records of what sells best and when.",
            ],
            keyFacts: [
              {
                title: "Marketing",
                statement:
                  "The process of selling farm produce to consumers for money.",
              },
              {
                title: "Farm gate",
                statement: "Selling at the farm — convenient but often low prices.",
              },
              {
                title: "Cooperatives",
                statement: "Groups that bargain collectively for better prices.",
              },
              {
                title: "Value addition",
                statement: "Processing produce to increase its price.",
              },
            ],
            workedExample: {
              problem:
                "A tomato farmer sells all his produce at the farm gate to a middleman. Suggest two ways he could earn more money.",
              steps: [
                "Take graded tomatoes to the local market or a cooperative for better prices.",
                "Consider processing some tomatoes into sauce or paste to add value.",
              ],
              answer: "Sell through a cooperative or market, and add value by processing",
            },
            commonMistakes: [
              "Selling everything to the first middleman — prices are often unfairly low",
              "Not grading produce — buyers pay less for mixed quality",
              "Ignoring transport costs when choosing a market",
              "Not keeping records of sales and prices",
            ],
            realLifeLink:
              "Kenya's dairy cooperatives like the Kenya Cooperative Creameries collect milk from thousands of farmers and process it into milk, butter and cheese sold nationwide.",
            diagrams: [marketTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing",
              statement:
                "The process of moving produce from farmer to consumer for payment.",
            },
            {
              kind: "principle",
              title: "Grading",
              statement: "Uniform quality earns better prices.",
            },
            {
              kind: "principle",
              title: "Value addition",
              statement: "Processing increases produce value and shelf life.",
            },
          ],
          questions: [
            q1(
              "ag9a-mkt-01",
              "foundation",
              "Marketing of farm produce means:",
              mcq(
                [
                  "Selling produce to consumers in exchange for money",
                  "Growing more crops",
                  "Storing grain only",
                  "Feeding animals",
                ],
                0,
              ),
              "Selling produce to consumers for money",
              ["Marketing turns produce into income.", "Recall definition."],
            ),
            q1(
              "ag9a-mkt-02",
              "foundation",
              "A farm gate sale is when:",
              mcq(
                [
                  "The buyer comes to the farm to buy produce",
                  "The farmer travels to another country",
                  "Produce is sold on the internet only",
                  "The crop is given away free",
                ],
                0,
              ),
              "The buyer comes to the farm to buy produce",
              ["Farm gate means selling at the farm.", "Recall channel."],
            ),
            q1(
              "ag9a-mkt-03",
              "foundation",
              "Middlemen buy produce from farmers mainly to:",
              mcq(
                ["Resell it at a higher price to other buyers", "Eat it themselves", "Plant new crops", "Give it to animals"],
                0,
              ),
              "Resell it at a higher price",
              ["Middlemen profit from resale.", "Recall middlemen role."],
            ),
            q1(
              "ag9a-mkt-04",
              "foundation",
              "Agricultural cooperatives help farmers by:",
              mcq(
                [
                  "Bargaining collectively for better prices and services",
                  "Taking the farmers' land",
                  "Selling only to one person",
                  "Hiding market information",
                ],
                0,
              ),
              "Bargaining collectively for better prices",
              ["Groups have more bargaining power.", "Recall cooperatives."],
            ),
            q1(
              "ag9a-mkt-05",
              "foundation",
              "Value addition means:",
              mcq(
                [
                  "Processing produce to increase its value or price",
                  "Adding more water to it",
                  "Selling it for less",
                  "Throwing away the bad parts only",
                ],
                0,
              ),
              "Processing produce to increase its value or price",
              ["Processing raises value, e.g. milk to ghee.", "Recall value addition."],
            ),
            q1(
              "ag9a-mkt-06",
              "foundation",
              "A market is best described as:",
              mcq(
                ["A place where buyers and sellers meet to exchange goods", "A type of fertiliser", "A farm tool", "A government office"],
                0,
              ),
              "A place where buyers and sellers meet",
              ["Markets connect buyers and sellers.", "Recall market definition."],
            ),
            q1(
              "ag9a-mkt-07",
              "foundation",
              "Processing farm produce such as drying or milling mainly helps to:",
              mcq(
                [
                  "Extend its shelf life and increase its selling price",
                  "Make it rot faster",
                  "Reduce its weight for free",
                  "Hide its quality",
                ],
                0,
              ),
              "Extend shelf life and increase selling price",
              ["Processing preserves and adds value.", "Recall processing benefit."],
            ),
            q1(
              "ag9a-mkt-08",
              "foundation",
              "Supermarkets and hotels buy farm produce in order to:",
              mcq(
                ["Resell it to consumers at a profit", "Give it away", "Use it as seed", "Compost it"],
                0,
              ),
              "Resell it to consumers at a profit",
              ["They are buyers who resell to consumers.", "Recall buyers."],
            ),
            q1(
              "ag9a-mkt-09",
              "foundation",
              "Keeping records of farm sales helps the farmer to:",
              mcq(
                [
                  "Know which produce earns the most and plan better",
                  "Avoid paying any tax",
                  "Grow crops faster",
                  "Forget what was sold",
                ],
                0,
              ),
              "Know which produce earns the most",
              ["Sales records guide marketing decisions.", "Recall sales records."],
            ),
            q1(
              "ag9a-mkt-10",
              "standard",
              "Compare selling produce at the farm gate and at the local market.",
              text([
                "farm gate is convenient with no transport cost but prices are often lower because there is less competition; the market gives access to many buyers and better prices but costs time and transport",
                "farm gate is convenient but lower price; market gives better price but costs transport",
              ]),
              "Farm gate is convenient but lower price; market gives better price but costs transport",
              ["Weigh convenience against price in each channel.", "Compare channels."],
            ),
            q1(
              "ag9a-mkt-11",
              "standard",
              "Give two benefits of joining a farmers' cooperative for marketing produce.",
              text([
                "the cooperative negotiates better prices with bulk sales and may provide transport, storage or inputs to members",
                "better prices and access to services like transport",
              ]),
              "Better prices and access to services",
              ["List two cooperative benefits.", "Explain cooperatives."],
            ),
            q1(
              "ag9a-mkt-12",
              "standard",
              "Give one example of value addition for milk and one for maize.",
              text([
                "milk can be processed into yoghurt, butter or ghee; maize can be milled into flour or processed into posho",
                "milk to ghee or yoghurt; maize to flour or posho",
              ]),
              "Milk to ghee/yoghurt; maize to flour/posho",
              ["Give one processed product for each.", "Recall value addition examples."],
            ),
            q1(
              "ag9a-mkt-13",
              "standard",
              "Explain why farmers often receive very low prices for produce immediately after harvest.",
              text([
                "many farmers harvest at the same time so supply is high and prices fall; buyers take advantage of the glut, but prices usually rise later in the season",
                "glut at harvest lowers prices; prices rise later",
              ]),
              "Supply is high at harvest so prices are low",
              ["Link seasonal supply to low prices.", "Explain price seasonality."],
            ),
            bq({
              key: "ag9a-mkt-14",
              difficulty: "standard",
              prompt: "Name any three channels through which a Kenyan farmer can sell farm produce.",
              answer: text([
                "farm gate, local market, wholesale market, cooperative, supermarket or contract buyer",
                "farm gate, market, cooperative",
              ]),
              finalAnswer: "Farm gate, local market and cooperative",
              steps: [
                ["Name one channel", "Farm gate or local market.", "M1"],
                ["Name two more", "Wholesale market, cooperative or supermarket.", "A1"],
              ],
              notes: ["Accept any three correct channels."],
            }),
            q1(
              "ag9a-mkt-15",
              "standard",
              "Explain why grading produce before selling earns the farmer a better price.",
              text([
                "buyers pay more for uniform, high-quality produce and less for mixed or damaged goods; grading separates the good lots so each sells at its true value",
                "uniform quality commands higher prices",
              ]),
              "Uniform quality commands higher prices",
              ["Link grading to price differentiation.", "Explain grading value."],
            ),
            q1(
              "ag9a-mkt-16",
              "standard",
              "How does poor transport affect a farmer's ability to market produce?",
              text([
                "bad roads and lack of transport raise costs and cause delays; produce may arrive damaged or spoiled, reducing the price or making it unsellable",
                "damage and delay lower the selling price",
              ]),
              "Damage and delay lower the selling price",
              ["Connect transport quality to price received.", "Explain transport impact."],
            ),
            q1(
              "ag9a-mkt-17",
              "standard",
              "Explain one advantage of contract farming for the farmer and one for the company.",
              text([
                "the farmer gets a guaranteed market and sometimes inputs on credit; the company gets a reliable supply of a known quality at an agreed price",
                "farmer gets guaranteed market; company gets reliable quality supply",
              ]),
              "Farmer gets a guaranteed market; company gets reliable quality supply",
              ["State one benefit for each party.", "Explain contract farming."],
            ),
            q1(
              "ag9a-mkt-18",
              "standard",
              "A farmer wants to know if he is getting a fair price for his cabbages. What should he do?",
              mcq(
                [
                  "Compare prices in different markets before deciding where to sell",
                  "Always accept the first offer",
                  "Sell only to one buyer forever",
                  "Stop selling cabbages",
                ],
                0,
              ),
              "Compare prices in different markets",
              ["Price comparison ensures fair value.", "Choose best action."],
            ),
            q1(
              "ag9a-mkt-19",
              "advanced",
              "A vegetable farmer near Nairobi sells all his produce cheaply at the farm gate to one middleman. Suggest three better marketing strategies and justify each.",
              text([
                "join a cooperative or supplier group to bargain better prices; sell graded produce directly to supermarkets or hotels under contract for stable higher prices; add value by packing or processing to increase the price per unit",
                "cooperative, contract supply to supermarkets and value addition",
              ]),
              "Cooperative, contract supply and value addition",
              ["Propose channels that improve bargaining and price.", "Advise better marketing."],
            ),
            q1(
              "ag9a-mkt-20",
              "advanced",
              "Explain how storage and marketing work together to increase a farmer's income.",
              text([
                "stored produce avoids the harvest-time price glut; the farmer can wait for higher prices later and choose the best market, while also reducing losses so more produce is available to sell",
                "storage avoids the price glut and lets the farmer choose better markets",
              ]),
              "Storage avoids the price glut and enables better market choice",
              ["Connect storage timing to price and market choice.", "Integrate the concepts."],
            ),
            q1(
              "ag9a-mkt-21",
              "advanced",
              "A maize farmer is considering buying a small milling machine to process his maize into flour. Evaluate whether this is a good value-addition investment.",
              text([
                "milling adds value because flour sells for more than grain and keeps longer; however it needs capital, fuel or electricity and a market for flour; the investment pays off if there is local demand and enough maize to process",
                "flour adds value and keeps longer, but needs capital and a market",
              ]),
              "Flour adds value but needs capital and a market",
              ["Weigh added value against costs and demand.", "Evaluate the investment."],
            ),
            q1(
              "ag9a-mkt-22",
              "advanced",
              "Explain why some farmers prefer selling to middlemen even though they receive lower prices.",
              text([
                "middlemen offer immediate cash, collect produce at the farm and handle transport; for small quantities or remote farms, the convenience and certainty of sale may outweigh the lower price",
                "convenience, immediate cash and no transport burden",
              ]),
              "Convenience, immediate cash and no transport burden",
              ["Weigh price against convenience and certainty.", "Explain middleman appeal."],
            ),
            q1(
              "ag9a-mkt-23",
              "advanced",
              "Design a marketing plan for a vegetable farmer near Nairobi who grows sukuma wiki and tomatoes.",
              text([
                "harvest early in the morning and keep produce cool; grade by size and quality; sell daily to nearby markets or contract with a supermarket or hotel for reliable prices; keep records of prices and quantities to choose the best market each day",
                "harvest fresh, grade, sell to markets or contract buyers and keep records",
              ]),
              "Harvest fresh, grade, sell to markets or contract buyers and keep records",
              ["Combine handling, grading, channel choice and records.", "Design the plan."],
            ),
          ],
        }),
      ],
    },
  ],
};
