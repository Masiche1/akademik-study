import {
  bq,
  flow,
  mcq,
  num,
  q1,
  table,
  text,
  makeConcept,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 6 Agriculture (Upper Primary) — third expansion strand.
 * Covers new topics not in the seeded strands: irrigation and water
 * management, soil erosion and conservation, processing and value
 * addition, and farm cooperatives and group marketing.
 * Question keys are prefixed "ag6c-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const irrigationTable = table(
  ["Method", "How it works", "Best for"],
  [
    [
      "Watering can",
      "Water carried and poured by hand",
      "Small gardens and nurseries",
    ],
    [
      "Furrow/flood",
      "Water flows along channels or covers the field",
      "Large flat fields",
    ],
    [
      "Sprinkler",
      "Water sprayed into the air like rain",
      "Lawns, vegetables, orchards",
    ],
    [
      "Drip",
      "Water drips slowly at plant roots",
      "Water-scarce areas, valuable crops",
    ],
    [
      "Basin",
      "Small basins around each plant hold water",
      "Trees, orchards, seedlings",
    ],
  ],
  "Common irrigation methods used by Kenyan farmers",
);

const irrigationFlow = flow(
  "Steps in irrigating a crop",
  [
    [
      "Choose the method",
      "Pick watering can, furrow, sprinkler or drip for the farm.",
    ],
    [
      "Check soil moisture",
      "Water only when the soil is dry below the surface.",
    ],
    [
      "Water at the right time",
      "Early morning or evening; seedlings need water most.",
    ],
    ["Avoid waterlogging", "Do not leave water standing — roots need air too."],
    [
      "Mulch and record",
      "Mulch to keep moisture and record watering in a book.",
    ],
  ],
  { caption: "Good irrigation gives crops water without wasting it." },
);

const erosionTable = table(
  ["Cause of erosion", "What happens", "Main control practice"],
  [
    [
      "Heavy rain on bare soil",
      "Soil is washed downhill in gullies",
      "Cover soil with mulch or crops",
    ],
    [
      "Steep slopes",
      "Water flows fast and carries soil",
      "Terracing and contour ploughing",
    ],
    [
      "Overgrazing",
      "Animals remove grass that holds soil",
      "Controlled grazing and grass strips",
    ],
    [
      "Deforestation",
      "Tree roots no longer hold soil",
      "Agroforestry and planting trees",
    ],
    ["Wind on dry soil", "Topsoil blows away", "Windbreaks and cover crops"],
  ],
  "Causes of soil erosion and how to control them",
);

const conservationFlow = flow(
  "Protecting soil on a sloping farm",
  [
    ["Observe the slope", "Find where water flows fast after rain."],
    ["Contour plough", "Plough along the level, not up and down the slope."],
    ["Build terraces", "Level steps on steep land to slow water."],
    [
      "Plant grass strips",
      "Leave strips of grass across the slope to trap soil.",
    ],
    ["Keep cover", "Mulch or grow cover crops to protect bare soil."],
  ],
  { caption: "Soil conservation keeps the topsoil where crops need it." },
);

const valueTable = table(
  ["Raw product", "Processed product", "Benefit"],
  [
    ["Maize grain", "Maize flour", "Easier to cook, sells for more"],
    ["Milk", "Yoghurt, ghee, cheese", "Lasts longer, higher price"],
    ["Tomatoes", "Tomato paste, sauce", "Reduces spoilage losses"],
    ["Cassava", "Cassava flour, chips", "Easier to store and transport"],
    ["Fruits", "Dried fruit, juice", "Keeps for months, sells well"],
  ],
  "Examples of value addition on the farm",
);

const valueFlow = flow(
  "Steps in processing and value addition",
  [
    [
      "Harvest and sort",
      "Pick produce at the right stage and grade by quality.",
    ],
    ["Clean and prepare", "Wash, peel or grind as needed."],
    ["Process", "Dry, ferment, grind, cook or pack the produce."],
    ["Package", "Pack in clean, labelled containers to attract buyers."],
    ["Sell or store", "Sell at a higher price or store for later use."],
  ],
  { caption: "Value addition turns raw produce into products that earn more." },
);

const coopTable = table(
  ["Benefit", "What it means for a farmer"],
  [
    ["Better prices", "Sell together in bulk for a fair price"],
    ["Access to credit", "Borrow from the society to buy inputs or animals"],
    ["Cheaper inputs", "Buy seeds and fertiliser together at bulk price"],
    ["Training", "Learn new farming and business skills"],
    ["Shared resources", "Use a common store, equipment or collection centre"],
  ],
  "Benefits of joining a farm cooperative",
);

const coopFlow = flow(
  "How a farming cooperative works",
  [
    [
      "Members join",
      "Farmers who share the same activity join and pay shares.",
    ],
    ["Save together", "Members save money regularly into the society."],
    [
      "Buy and sell together",
      "The group buys inputs cheaply and sells produce well.",
    ],
    [
      "Share benefits",
      "Profits are shared among members at the end of the year.",
    ],
  ],
  {
    caption: "Cooperatives help small farmers achieve what they cannot alone.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Water, Land Care and Farm Business                         */
/* ------------------------------------------------------------------ */

export const agriculture6ExpandC: StrandSeed = {
  slug: "water-land-care-and-farm-business",
  title: "Water, Land Care and Farm Business",
  subStrands: [
    {
      slug: "water-and-land-care",
      title: "Water and Land Care",
      description:
        "Describe irrigation methods, water conservation and how farmers protect soil from erosion.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "irrigation-and-water-management",
          title: "Irrigation and water management",
          summary:
            "Describe irrigation methods, when to irrigate and how farmers conserve water on the farm.",
          lesson: {
            objectives: [
              "Define irrigation and name its sources of water",
              "Describe the common irrigation methods",
              "Explain how to irrigate correctly and conserve water",
            ],
            explanation: [
              "Irrigation is the artificial application of water to crops when rain is not enough. It is important in Kenya's dry areas and dry seasons. Sources of irrigation water include rivers, streams, dams, boreholes, wells, springs and harvested rainwater. Water can also come from water pans and shallow wells.",
              "Common irrigation methods are the watering can for small gardens, furrow or flood irrigation where water flows along channels or covers the field, sprinkler irrigation where water is sprayed into the air like rain, and drip irrigation where water drips slowly at the roots of plants. Drip irrigation is the most efficient — it saves water and reduces weeds — but it is expensive to install. Basin irrigation surrounds each tree or seedling with a small basin that holds water.",
              "Crops need water most at germination and when young, and again when flowering and forming grain or fruit. Water should be applied early in the morning or in the evening to reduce evaporation. Soil moisture should be checked — water only when the soil is dry below the surface. Too much water causes waterlogging, which rots roots; too little causes wilting and poor yields.",
              "Farmers conserve water by mulching, which keeps moisture in the soil, by growing cover crops, by terracing slopes so water seeps in instead of running off, and by harvesting rainwater in tanks, dams or pans. Drip irrigation and watering at the right time also reduce wastage.",
            ],
            keyFacts: [
              {
                title: "Irrigation",
                statement:
                  "Applying water to crops artificially when rain is not enough.",
              },
              {
                title: "Water sources",
                statement:
                  "Rivers, dams, boreholes, wells, springs and rainwater.",
              },
              {
                title: "Drip irrigation",
                statement:
                  "Water drips at plant roots; most efficient but costly.",
              },
              {
                title: "When to water",
                statement: "When soil is dry; seedlings need water most.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Kitui grows vegetables but water is scarce. Which irrigation method should he choose and why?",
              steps: [
                "Water is scarce, so he needs a method that wastes little.",
                "Drip irrigation delivers water slowly at the roots, saving water.",
              ],
              answer:
                "Drip irrigation — it uses water efficiently and suits water-scarce areas",
            },
            commonMistakes: [
              "Watering every day without checking soil — wastes water and waterlogs roots",
              "Watering at midday — most water evaporates in the heat",
              "Choosing furrow irrigation where water is scarce — it wastes a lot",
            ],
            realLifeLink:
              "Flower farmers in Naivasha use drip irrigation to save water and keep roses healthy, while small-scale vegetable farmers in dry areas use watering cans and basins.",
            diagrams: [irrigationTable, irrigationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Irrigation",
              statement:
                "The artificial application of water to crops when rainfall is not sufficient.",
            },
            {
              kind: "property",
              title: "Water efficiency",
              statement:
                "Drip irrigation wastes the least water; furrow irrigation uses the most.",
            },
            {
              kind: "principle",
              title: "Correct watering",
              statement:
                "Water when soil is dry, early morning or evening, and never leave water standing.",
            },
          ],
          questions: [
            q1(
              "ag6c-ir-01",
              "foundation",
              "What is irrigation?",
              mcq(
                [
                  "Removing weeds from a field",
                  "Applying water to crops when rain is not enough",
                  "Planting seeds in rows",
                  "Selling produce at market",
                ],
                1,
              ),
              "Applying water to crops when rain is not enough",
              ["Irrigation adds water to crops.", "Define irrigation."],
            ),
            q1(
              "ag6c-ir-02",
              "foundation",
              "Which of the following is NOT an irrigation method?",
              mcq(
                [
                  "Sprinkler irrigation",
                  "Drip irrigation",
                  "Weeding by hand",
                  "Furrow irrigation",
                ],
                2,
              ),
              "Weeding by hand",
              ["Weeding is not watering.", "Identify irrigation methods."],
            ),
            q1(
              "ag6c-ir-03",
              "foundation",
              "In which irrigation method does water drip slowly at the roots of plants?",
              mcq(
                [
                  "Furrow irrigation",
                  "Drip irrigation",
                  "Flood irrigation",
                  "Broadcast planting",
                ],
                1,
              ),
              "Drip irrigation",
              ["Drip irrigation targets plant roots.", "Name the method."],
            ),
            q1(
              "ag6c-ir-04",
              "foundation",
              "Which of these can be a source of irrigation water?",
              mcq(
                [
                  "A borehole",
                  "A market stall",
                  "A chicken coop",
                  "A farm gate",
                ],
                0,
              ),
              "A borehole",
              ["Boreholes supply water.", "Recall water sources."],
            ),
            q1(
              "ag6c-ir-05",
              "foundation",
              "When do young plants and seedlings need water most?",
              mcq(
                [
                  "Only at harvest time",
                  "At germination and when young",
                  "Never — rain is enough",
                  "Only at night",
                ],
                1,
              ),
              "At germination and when young",
              ["Young plants are vulnerable.", "Recall watering needs."],
            ),
            q1(
              "ag6c-ir-06",
              "foundation",
              "What is rainwater harvesting?",
              mcq(
                [
                  "Collecting rainwater in tanks or pans for later use",
                  "Digging a river",
                  "Selling rain to neighbours",
                  "Planting grass on roofs",
                ],
                0,
              ),
              "Collecting rainwater in tanks or pans for later use",
              ["Rainwater can be stored.", "Define harvesting."],
            ),
            q1(
              "ag6c-ir-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Watering can", "Axe", "Hoe", "Sprayer for pesticides"], 0),
              "Watering can",
              ["Watering cans water gardens.", "Read the table."],
              table(
                ["Tool or method", "Best for"],
                [
                  ["Watering can", "Small gardens and nurseries"],
                  ["?", "Large flat fields with channels"],
                  ["Drip", "Water-scarce areas"],
                ],
              ),
            ),
            q1(
              "ag6c-ir-08",
              "standard",
              "Why is drip irrigation considered the most efficient method?",
              mcq(
                [
                  "It is the cheapest to install",
                  "It delivers water slowly at plant roots, wasting little",
                  "It waters the whole field evenly",
                  "It needs no water source",
                ],
                1,
              ),
              "It delivers water slowly at plant roots, wasting little",
              ["Drip saves water.", "Explain efficiency."],
            ),
            q1(
              "ag6c-ir-09",
              "standard",
              "What is the main danger of watering crops too much?",
              mcq(
                [
                  "Crops grow too fast",
                  "Waterlogging rots the roots",
                  "Seeds germinate twice",
                  "Soil becomes more fertile",
                ],
                1,
              ),
              "Waterlogging rots the roots",
              ["Too much water harms roots.", "Explain overwatering."],
            ),
            q1(
              "ag6c-ir-10",
              "standard",
              "Compare sprinkler and drip irrigation in one sentence.",
              mcq(
                [
                  "Both waste water equally",
                  "Sprinkler sprays water like rain; drip delivers water slowly at roots",
                  "Drip covers the whole field; sprinkler reaches only roots",
                  "Sprinkler needs no pump; drip always needs one",
                ],
                1,
              ),
              "Sprinkler sprays water like rain; drip delivers water slowly at roots",
              ["Methods differ in delivery.", "Compare methods."],
            ),
            q1(
              "ag6c-ir-11",
              "standard",
              "A farmer's maize is wilting during a dry spell. What should he do first?",
              mcq(
                [
                  "Harvest immediately",
                  "Check soil moisture and irrigate if dry",
                  "Add more fertiliser",
                  "Burn the weeds",
                ],
                1,
              ),
              "Check soil moisture and irrigate if dry",
              ["Wilting means lack of water.", "Decide action."],
            ),
            q1(
              "ag6c-ir-12",
              "standard",
              "Why is it better to water crops early in the morning or in the evening?",
              mcq(
                [
                  "Plants sleep then",
                  "Less water evaporates in the cooler hours",
                  "Workers are not paid then",
                  "Sunlight kills the plants",
                ],
                1,
              ),
              "Less water evaporates in the cooler hours",
              ["Cool hours lose less water.", "Explain timing."],
            ),
            q1(
              "ag6c-ir-13",
              "standard",
              "Give two ways a farmer can conserve water on the farm.",
              text([
                "mulching to keep soil moist and harvesting rainwater in tanks or pans",
                "mulch, rainwater harvesting, drip irrigation, terracing",
              ]),
              "e.g. mulching and rainwater harvesting",
              ["Conservation saves water.", "List two methods."],
            ),
            q1(
              "ag6c-ir-14",
              "standard",
              "What should a farmer do before watering a field?",
              mcq(
                [
                  "Water every day whatever the weather",
                  "Check whether the soil is dry below the surface",
                  "Remove all the plants",
                  "Sell the harvest first",
                ],
                1,
              ),
              "Check whether the soil is dry below the surface",
              ["Check before watering.", "Recall good practice."],
            ),
            q1(
              "ag6c-ir-15",
              "standard",
              "How does mulching help with water management?",
              mcq(
                [
                  "It makes soil harder",
                  "It keeps moisture in the soil and reduces evaporation",
                  "It attracts more weeds",
                  "It blocks all sunlight",
                ],
                1,
              ),
              "It keeps moisture in the soil and reduces evaporation",
              ["Mulch holds moisture.", "Explain mulching."],
            ),
            bq({
              key: "ag6c-ir-16",
              difficulty: "advanced",
              prompt:
                "A farmer has a borehole and grows vegetables on a small plot but water is expensive. Recommend an irrigation method and give two reasons.",
              answer: text([
                "drip irrigation — it saves water because it delivers water slowly at roots, and it reduces weed growth between plants",
                "drip irrigation saves water and suits small plots of vegetables",
              ]),
              finalAnswer:
                "Drip irrigation — it saves water and suits small vegetable plots",
              steps: [
                [
                  "Method",
                  "Drip irrigation is best for small plots with scarce water.",
                  "M1",
                ],
                [
                  "Reasons",
                  "Saves water; reduces weeds; delivers water at roots.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-ir-17",
              difficulty: "advanced",
              prompt:
                "Explain what can go wrong if a farmer irrigates carelessly — give two problems and one solution for each.",
              answer: text([
                "too much water waterlogs soil and rots roots — irrigate only when soil is dry; midday watering wastes water through evaporation — water early morning or evening",
                "waterlogging and evaporation losses; check soil moisture and water at cool times",
              ]),
              finalAnswer:
                "Waterlogging rots roots; midday watering wastes water — check soil and time watering well",
              steps: [
                [
                  "Problem one",
                  "Too much water waterlogs and rots roots.",
                  "M1",
                ],
                [
                  "Problem two and fix",
                  "Midday watering evaporates; water early or evening.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-ir-18",
              difficulty: "advanced",
              prompt:
                "Compare furrow irrigation and drip irrigation for a small vegetable farm in a dry area. Which would you recommend and why?",
              answer: text([
                "furrow irrigation is cheap and simple but wastes water and spreads weeds; drip saves water, feeds roots directly and suits dry areas though it costs more to install",
                "drip recommended for dry areas because it conserves water despite higher cost",
              ]),
              finalAnswer:
                "Drip irrigation — it saves scarce water and suits small plots despite higher cost",
              steps: [
                ["Furrow", "Cheap and simple but wastes water.", "M1"],
                [
                  "Drip",
                  "Efficient, saves water, costlier — recommended for dry areas.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-erosion-and-conservation",
          title: "Soil erosion and conservation",
          summary:
            "Explain what soil erosion is, its causes and signs, and the practices farmers use to conserve soil.",
          lesson: {
            objectives: [
              "Define soil erosion and name its causes",
              "Identify signs of soil erosion on a farm",
              "Describe soil conservation practices",
            ],
            explanation: [
              "Soil erosion is the wearing away and removal of the topsoil by agents like water, wind and tillage. The topsoil is the most fertile layer — when it is lost, crop yields fall and the land becomes poor. Erosion happens when rain falls on bare soil, when water flows fast down steep slopes, when strong winds blow dry soil away, and when animals overgraze and remove the grass that holds soil together.",
              "Signs of soil erosion include rills and gullies (small and large channels cut by water), exposed roots and stones, thin soil, muddy water in rivers after rain, and patches where crops grow poorly. Farmers can see gullies forming on slopes after heavy rain as clear evidence of erosion.",
              "Farmers control erosion in several ways. Covering soil with mulch or growing cover crops protects it from raindrops. Terracing breaks a steep slope into level steps so water cannot flow fast. Contour ploughing means ploughing along the level of the land rather than up and down the slope, so water is trapped. Grass strips and agroforestry — planting trees and shrubs — hold soil with their roots and slow water. Controlled grazing prevents animals from removing all the grass.",
              "Soil conservation keeps the soil fertile and productive for future generations. Healthy topsoil holds water and nutrients, so crops grow better and the farm earns more. Conserving soil is cheaper than trying to repair badly eroded land.",
            ],
            keyFacts: [
              {
                title: "Soil erosion",
                statement: "Wearing away of topsoil by water, wind or tillage.",
              },
              {
                title: "Causes",
                statement:
                  "Heavy rain on bare soil, steep slopes, overgrazing, deforestation, wind.",
              },
              {
                title: "Signs",
                statement:
                  "Gullies, rills, exposed roots and stones, thin soil.",
              },
              {
                title: "Conservation",
                statement:
                  "Mulch, terraces, contour ploughing, grass strips, trees, controlled grazing.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's field on a steep slope has deep gullies after the rains. Suggest two conservation measures.",
              steps: [
                "Gullies mean water is flowing fast downhill carrying soil.",
                "Terraces and contour ploughing slow the water; grass strips trap soil.",
              ],
              answer:
                "Build terraces and plough along the contour; plant grass strips to hold the soil",
            },
            commonMistakes: [
              "Thinking erosion only happens on steep land — flat land erodes too in heavy rain",
              "Leaving soil bare after harvest — raindrops wash it away",
              "Ignoring small rills — they grow into deep gullies",
            ],
            realLifeLink:
              "Tea and coffee farmers in the Kenyan highlands terrace their slopes to stop erosion, and dairy farmers plant Napier grass strips to hold soil on grazing land.",
            diagrams: [erosionTable, conservationFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil erosion",
              statement:
                "The removal of topsoil by water, wind or tillage, leaving land less fertile.",
            },
            {
              kind: "property",
              title: "Erosion signs",
              statement:
                "Gullies, rills, exposed stones and thin soil show erosion.",
            },
            {
              kind: "principle",
              title: "Protect the topsoil",
              statement:
                "Keep soil covered and slow down water flow to prevent erosion.",
            },
          ],
          questions: [
            q1(
              "ag6c-ero-01",
              "foundation",
              "What is soil erosion?",
              mcq(
                [
                  "Adding fertiliser to soil",
                  "Wearing away of topsoil by water, wind or tillage",
                  "Digging a well for water",
                  "Planting trees on a farm",
                ],
                1,
              ),
              "Wearing away of topsoil by water, wind or tillage",
              ["Erosion removes soil.", "Define erosion."],
            ),
            q1(
              "ag6c-ero-02",
              "foundation",
              "Which of these causes soil erosion?",
              mcq(
                [
                  "Planting cover crops",
                  "Heavy rain on bare soil",
                  "Mulching",
                  "Terracing",
                ],
                1,
              ),
              "Heavy rain on bare soil",
              ["Bare soil washes away.", "Identify a cause."],
            ),
            q1(
              "ag6c-ero-03",
              "foundation",
              "Which of these is a sign of soil erosion?",
              mcq(
                [
                  "Deep dark humus",
                  "Gullies and exposed stones",
                  "Many earthworms",
                  "Thick grass cover",
                ],
                1,
              ),
              "Gullies and exposed stones",
              ["Gullies show erosion.", "Identify signs."],
            ),
            q1(
              "ag6c-ero-04",
              "foundation",
              "What is terracing?",
              mcq(
                [
                  "Building steps on steep land to slow water",
                  "Digging trenches for drainage",
                  "Planting trees in rows",
                  "Spraying crops with water",
                ],
                0,
              ),
              "Building steps on steep land to slow water",
              ["Terraces slow runoff.", "Define terracing."],
            ),
            q1(
              "ag6c-ero-05",
              "foundation",
              "What does contour ploughing mean?",
              mcq(
                [
                  "Ploughing up and down the slope",
                  "Ploughing along the level of the land",
                  "Ploughing only once a year",
                  "Not ploughing at all",
                ],
                1,
              ),
              "Ploughing along the level of the land",
              ["Contour follows the level.", "Define contour ploughing."],
            ),
            q1(
              "ag6c-ero-06",
              "foundation",
              "Why is topsoil important to farmers?",
              mcq(
                [
                  "It is the most fertile layer for crop growth",
                  "It is used to build houses",
                  "It holds only water",
                  "It is needed for ploughing only",
                ],
                0,
              ),
              "It is the most fertile layer for crop growth",
              ["Topsoil feeds crops.", "Explain importance."],
            ),
            q1(
              "ag6c-ero-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Planting more trees",
                  "Burning the grass",
                  "Removing all soil cover",
                  "Leaving land bare",
                ],
                0,
              ),
              "Planting more trees",
              ["Trees hold soil with roots.", "Recall control practice."],
              table(
                ["Cause", "Control practice"],
                [
                  ["Deforestation", "?"],
                  ["Steep slopes", "Terracing"],
                  ["Overgrazing", "Controlled grazing"],
                ],
              ),
            ),
            q1(
              "ag6c-ero-08",
              "standard",
              "Explain why heavy rain on bare soil causes erosion.",
              text([
                "rain drops hit bare soil, loosen it and water flowing downhill carries it away",
                "without cover, raindrops break up soil and runoff washes it downhill",
              ]),
              "Raindrops loosen bare soil and runoff carries it away",
              ["Bare soil is easily washed.", "Explain the process."],
            ),
            q1(
              "ag6c-ero-09",
              "standard",
              "How does overgrazing cause soil erosion?",
              mcq(
                [
                  "Animals add manure that erodes soil",
                  "Animals remove grass and trampling loosens soil, so rain washes it away",
                  "Overgrazing makes soil harder",
                  "Animals eat the topsoil directly",
                ],
                1,
              ),
              "Animals remove grass and trampling loosens soil, so rain washes it away",
              ["Grass holds soil in place.", "Explain overgrazing."],
            ),
            q1(
              "ag6c-ero-10",
              "standard",
              "Why is terracing used on steep slopes?",
              mcq(
                [
                  "To make the land look nice",
                  "Level steps slow down water so it cannot carry soil away fast",
                  "To plant more crops per acre",
                  "To stop all rainfall",
                ],
                1,
              ),
              "Level steps slow down water so it cannot carry soil away fast",
              ["Terraces slow runoff.", "Explain terracing."],
            ),
            q1(
              "ag6c-ero-11",
              "standard",
              "Give two ways covering the soil helps prevent erosion.",
              text([
                "mulch or cover crops absorb raindrop impact and their roots hold soil",
                "cover absorbs rain energy and roots bind the soil",
              ]),
              "Cover absorbs raindrops and roots hold the soil",
              ["Cover protects soil.", "Explain soil cover."],
            ),
            q1(
              "ag6c-ero-12",
              "standard",
              "What are grass strips and how do they control erosion?",
              mcq(
                [
                  "Wide roads cut through fields",
                  "Strips of grass across the slope that trap soil and slow water",
                  "Rows of maize planted downhill",
                  "Paved channels for drainage",
                ],
                1,
              ),
              "Strips of grass across the slope that trap soil and slow water",
              ["Grass strips trap soil.", "Define grass strips."],
            ),
            q1(
              "ag6c-ero-13",
              "standard",
              "Why do farmers avoid leaving fields bare after harvest?",
              mcq(
                [
                  "Bare fields attract pests",
                  "Rain and wind wash or blow away unprotected topsoil",
                  "Weeds cannot grow on bare soil",
                  "It makes the field too hot",
                ],
                1,
              ),
              "Rain and wind wash or blow away unprotected topsoil",
              ["Bare soil erodes.", "Explain bare fields."],
            ),
            q1(
              "ag6c-ero-14",
              "standard",
              "Name two benefits of conserving soil on a farm.",
              text([
                "conserved soil stays fertile so yields remain high and the land can be farmed for generations",
                "keeps topsoil fertile, maintains yields, prevents gully formation",
              ]),
              "e.g. keeps soil fertile and maintains good yields",
              ["Conservation preserves fertility.", "List benefits."],
            ),
            bq({
              key: "ag6c-ero-15",
              difficulty: "standard",
              prompt:
                "A farmer notices small channels forming on his sloping field after rains. Identify the problem and suggest two solutions.",
              answer: text([
                "the channels are rills — early signs of soil erosion; plough along the contour and plant grass strips or mulching to hold the soil",
                "rills mean erosion starting; use contour ploughing and grass strips",
              ]),
              finalAnswer:
                "Rills are early erosion; control with contour ploughing and grass strips",
              steps: [
                ["Identify", "Channels are rills — early soil erosion.", "M1"],
                [
                  "Solutions",
                  "Contour ploughing, grass strips, mulch to hold soil.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-ero-16",
              difficulty: "advanced",
              prompt:
                "Explain why agroforestry (planting trees and shrubs on farmland) helps conserve soil.",
              answer: text([
                "tree and shrub roots hold soil together, their leaves slow raindrops and their shade reduces runoff; they also add manure when pruned",
                "tree roots bind soil and leaves reduce raindrop impact",
              ]),
              finalAnswer:
                "Tree roots and leaves hold soil and slow water, reducing erosion",
              steps: [
                ["Roots", "Tree roots bind the soil.", "M1"],
                [
                  "Canopy and litter",
                  "Leaves slow rain and add organic matter.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-ero-17",
              difficulty: "advanced",
              prompt:
                "A tea farm on a steep slope suffers severe erosion and falling yields. Evaluate three conservation practices the farmer could adopt.",
              answer: text([
                "terracing slows water on the steep slope; contour ploughing traps water along the level; planting grass strips and trees holds topsoil — all keep soil on the farm and protect yields",
                "terraces, contour ploughing and grass strips/trees all slow water and hold soil",
              ]),
              finalAnswer:
                "Terracing, contour ploughing and grass strips/trees will slow water and hold soil",
              steps: [
                ["Practice one", "Terracing slows runoff on steep land.", "M1"],
                [
                  "Practices two and three",
                  "Contour ploughing and grass strips/trees hold soil.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-ero-18",
              difficulty: "advanced",
              prompt:
                "Explain the link between soil erosion and falling crop yields, using the idea of topsoil fertility.",
              answer: text([
                "topsoil holds most nutrients and humus; when erosion removes it, soil becomes thin and poor, so crops lack nutrients and yields fall until conservation restores cover",
                "erosion strips fertile topsoil so crops starve and yields drop",
              ]),
              finalAnswer:
                "Erosion removes fertile topsoil, so crops lose nutrients and yields fall",
              steps: [
                ["Topsoil role", "Topsoil holds nutrients and humus.", "M1"],
                ["Effect", "Losing it starves crops and lowers yields.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "value-addition-and-farm-business",
      title: "Value Addition and Farm Business",
      description:
        "Describe how farmers process produce to add value, and how cooperatives help farmers market and grow their businesses.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "processing-and-value-addition",
          title: "Processing and value addition",
          summary:
            "Explain how farmers process raw produce into products that last longer and earn higher prices.",
          lesson: {
            objectives: [
              "Define value addition and give examples",
              "Describe the steps in processing farm produce",
              "Explain why processed products earn more",
            ],
            explanation: [
              "Value addition is processing raw farm produce into a new product that is more useful, lasts longer or sells for more money. A farmer who sells fresh milk earns less than one who sells yoghurt or ghee. Processing turns raw produce into products like flour, juice, cheese, dried fruit and tomato paste.",
              "Examples of value addition in Kenya include grinding maize into flour, fermenting milk into yoghurt or sour milk, making ghee from milk, drying fish and vegetables, making fruit juice, and processing cassava into flour or chips. These products store better, travel farther and fetch higher prices than the raw produce.",
              "The steps in processing are: harvest and sort the produce by quality, clean and prepare it, process it (grind, ferment, dry, cook or pack), package it in clean labelled containers, then sell it or store it. Hygiene is important — clean hands, clean equipment and clean water prevent contamination that spoils the product or makes people sick.",
              "Processed products earn more because buyers pay for convenience, quality and keeping quality. Dried maize flour does not rot like fresh maize, packaged juice is ready to drink, and cheese keeps for weeks. Value addition also reduces post-harvest losses — produce that would rot is turned into something useful. It creates jobs for family members and neighbours who help process and sell.",
            ],
            keyFacts: [
              {
                title: "Value addition",
                statement:
                  "Processing raw produce into products that sell for more or last longer.",
              },
              {
                title: "Examples",
                statement:
                  "Maize to flour, milk to yoghurt or ghee, fruit to juice, fish to dried fish.",
              },
              {
                title: "Steps",
                statement:
                  "Harvest, sort, clean, process, package, sell or store.",
              },
              {
                title: "Why it pays",
                statement:
                  "Higher prices, longer storage, less spoilage, more jobs.",
              },
            ],
            workedExample: {
              problem:
                "A dairy farmer sells fresh milk at KSh 50 per litre. She can make yoghurt that sells for KSh 80 per litre. Explain why yoghurt earns more.",
              steps: [
                "Yoghurt is processed — it keeps longer and is more convenient for buyers.",
                "Buyers pay more for a ready-to-eat product.",
              ],
              answer:
                "Yoghurt is processed, lasts longer and is convenient, so it sells for a higher price",
            },
            commonMistakes: [
              "Selling all produce fresh — it spoils and earns little",
              "Processing in dirty conditions — spoils the product and risks sickness",
              "Thinking value addition is only for big factories — small farms can process too",
            ],
            realLifeLink:
              "Many Kenyan households process milk into ghee and yoghurt, maize into flour, and tomatoes into paste to sell at market and school feeding programmes.",
            diagrams: [valueTable, valueFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Value addition",
              statement:
                "Processing raw produce into a product that is more useful or earns more money.",
            },
            {
              kind: "principle",
              title: "Processing steps",
              statement:
                "Harvest and sort, clean and prepare, process, package, sell or store.",
            },
            {
              kind: "principle",
              title: "Hygiene",
              statement:
                "Clean hands, equipment and water are essential in processing food.",
            },
          ],
          questions: [
            q1(
              "ag6c-va-01",
              "foundation",
              "What is value addition?",
              mcq(
                [
                  "Adding water to crops",
                  "Processing raw produce into a product that sells for more or lasts longer",
                  "Building a bigger farm",
                  "Selling produce at the farm gate",
                ],
                1,
              ),
              "Processing raw produce into a product that sells for more or lasts longer",
              ["Value addition improves products.", "Define value addition."],
            ),
            q1(
              "ag6c-va-02",
              "foundation",
              "Which of the following is an example of value addition?",
              mcq(
                [
                  "Growing more maize",
                  "Making yoghurt from milk",
                  "Digging a borehole",
                  "Ploughing a field",
                ],
                1,
              ),
              "Making yoghurt from milk",
              ["Yoghurt is processed milk.", "Identify value addition."],
            ),
            q1(
              "ag6c-va-03",
              "foundation",
              "What is processing?",
              mcq(
                [
                  "Selling produce immediately after harvest",
                  "Changing raw produce into a new product like flour or juice",
                  "Watering crops regularly",
                  "Weeding the farm",
                ],
                1,
              ),
              "Changing raw produce into a new product like flour or juice",
              ["Processing transforms produce.", "Define processing."],
            ),
            q1(
              "ag6c-va-04",
              "foundation",
              "Why do processed products usually sell for more than raw produce?",
              mcq(
                [
                  "They are always bigger",
                  "Buyers pay for convenience, quality and keeping quality",
                  "They weigh less",
                  "They are harder to make",
                ],
                1,
              ),
              "Buyers pay for convenience, quality and keeping quality",
              ["Processed goods have value.", "Explain price."],
            ),
            q1(
              "ag6c-va-05",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Maize flour",
                  "Fresh maize only",
                  "Maize stalks",
                  "Maize seeds for planting",
                ],
                0,
              ),
              "Maize flour",
              ["Maize is ground into flour.", "Read the table."],
              table(
                ["Raw product", "Processed product"],
                [
                  ["Milk", "Yoghurt"],
                  ["Maize grain", "?"],
                  ["Fruit", "Juice"],
                ],
              ),
            ),
            q1(
              "ag6c-va-06",
              "foundation",
              "Which of these is a preserved or processed fish product?",
              mcq(
                [
                  "Live fish in a pond",
                  "Dried fish (omena)",
                  "Fish scales",
                  "A fishing net",
                ],
                1,
              ),
              "Dried fish (omena)",
              ["Dried fish keeps longer.", "Identify processed product."],
            ),
            q1(
              "ag6c-va-07",
              "foundation",
              "What is the first step in processing farm produce?",
              mcq(
                [
                  "Packaging",
                  "Harvesting and sorting by quality",
                  "Selling at market",
                  "Buying containers",
                ],
                1,
              ),
              "Harvesting and sorting by quality",
              ["Good produce starts with sorting.", "Recall steps."],
            ),
            q1(
              "ag6c-va-08",
              "standard",
              "Give two reasons why a farmer should process part of the harvest instead of selling everything fresh.",
              text([
                "processed products earn higher prices and keep longer so the farmer can sell when prices are good or in lean seasons",
                "value addition increases income and reduces spoilage losses",
              ]),
              "e.g. higher prices and longer storage reduce losses",
              ["Processing pays more and lasts longer.", "List two reasons."],
            ),
            q1(
              "ag6c-va-09",
              "standard",
              "List the steps of processing produce in the correct order.",
              text([
                "harvest and sort, clean and prepare, process, package, sell or store",
                "harvest, sort, clean, process, package, sell/store",
              ]),
              "Harvest and sort → clean → process → package → sell or store",
              ["Order matters in processing.", "Sequence the steps."],
            ),
            q1(
              "ag6c-va-10",
              "standard",
              "Why is hygiene important during processing?",
              mcq(
                [
                  "It makes the product look colourful",
                  "Dirty conditions spoil the product and can make people sick",
                  "It uses more water only",
                  "It is needed only for selling",
                ],
                1,
              ),
              "Dirty conditions spoil the product and can make people sick",
              ["Clean processing is safe.", "Explain hygiene."],
            ),
            q1(
              "ag6c-va-11",
              "standard",
              "What is ghee and how is it made from milk?",
              text([
                "ghee is clarified butter made by boiling or churning milk until butter separates and is heated to remove water",
                "ghee is butterfat from milk made by heating or churning cream",
              ]),
              "Butterfat product made by heating or churning milk",
              ["Ghee comes from milk fat.", "Describe ghee."],
            ),
            q1(
              "ag6c-va-12",
              "standard",
              "How does value addition reduce post-harvest losses?",
              mcq(
                [
                  "It makes harvest faster",
                  "Produce that would rot is turned into dried, packed or processed products that keep",
                  "It removes all pests",
                  "It needs no storage",
                ],
                1,
              ),
              "Produce that would rot is turned into dried, packed or processed products that keep",
              ["Processing preserves produce.", "Explain loss reduction."],
            ),
            q1(
              "ag6c-va-13",
              "standard",
              "Why should processed products be packaged in clean, labelled containers?",
              mcq(
                [
                  "To make them heavier",
                  "Clean packaging keeps the product safe and labels tell buyers what it is",
                  "Labels are required only for exports",
                  "Containers prevent cooking",
                ],
                1,
              ),
              "Clean packaging keeps the product safe and labels tell buyers what it is",
              ["Packaging protects and informs.", "Explain packaging."],
            ),
            q1(
              "ag6c-va-14",
              "standard",
              "A tomato farmer loses half his harvest to spoilage. Suggest a value addition activity that would help.",
              mcq(
                [
                  "Sell tomatoes only at farm gate",
                  "Process tomatoes into paste or sauce that keeps for months",
                  "Water tomatoes more",
                  "Plant fewer tomatoes",
                ],
                1,
              ),
              "Process tomatoes into paste or sauce that keeps for months",
              ["Processing reduces spoilage.", "Suggest solution."],
            ),
            bq({
              key: "ag6c-va-15",
              difficulty: "standard",
              prompt:
                "A dairy farmer sells fresh milk at KSh 50 per litre. Making yoghurt takes the milk to KSh 80 per litre but some milk is lost in processing. Explain whether value addition is worthwhile.",
              answer: text([
                "yes — even with some loss, KSh 80 per litre beats KSh 50, and yoghurt keeps longer so the farmer can sell when prices are good",
                "yoghurt earns more per litre and stores better, so processing pays despite losses",
              ]),
              finalAnswer:
                "Yes — higher price per litre and longer storage outweigh small processing losses",
              steps: [
                ["Compare", "KSh 80 > KSh 50 per litre.", "M1"],
                [
                  "Judge",
                  "Longer storage and higher price make it worthwhile.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-va-16",
              difficulty: "advanced",
              prompt:
                "A farmer wants to add value to cassava. Describe the steps she should follow from harvest to selling.",
              answer: text([
                "harvest cassava, peel and wash it, process into flour or chips by drying, pack in clean bags, then sell or store",
                "harvest, clean/peel, dry or process into flour/chips, pack, sell",
              ]),
              finalAnswer:
                "Harvest, peel/wash, process into flour or chips, pack and sell",
              steps: [
                ["Preparation", "Harvest, peel and wash the cassava.", "M1"],
                [
                  "Processing and sale",
                  "Dry/process into flour or chips, pack and sell.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-va-17",
              difficulty: "advanced",
              prompt:
                "Compare selling fresh maize grain versus selling maize flour. Give two advantages of selling the flour.",
              answer: text([
                "flour sells for more per kg, keeps longer without rotting, is ready to cook and is easier to transport and store",
                "flour earns more and stores better than grain",
              ]),
              finalAnswer:
                "Flour earns more, keeps longer and is ready to cook",
              steps: [
                [
                  "Price and use",
                  "Flour sells higher and is ready to cook.",
                  "M1",
                ],
                ["Storage", "Flour keeps longer and transports easily.", "A1"],
              ],
            }),
            bq({
              key: "ag6c-va-18",
              difficulty: "advanced",
              prompt:
                "A farmer processes 20 litres of milk into yoghurt and sells it at KSh 80 per litre, but 4 litres are lost during processing. Calculate the income from the yoghurt.",
              answer: num(1280, "KSh"),
              finalAnswer: "KSh 1,280 (16 litres × KSh 80)",
              steps: [
                [
                  "Milk left",
                  "20 litres − 4 litres lost = 16 litres yoghurt.",
                  "M1",
                ],
                ["Income", "16 litres × KSh 80 = KSh 1,280.", "A1"],
              ],
              notes: ["Accept 1280 without the KSh unit."],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-cooperatives-and-group-marketing",
          title: "Farm cooperatives and group marketing",
          summary:
            "Explain what a cooperative is, its benefits for farmers and how farmers sell produce together as a group.",
          lesson: {
            objectives: [
              "Define a cooperative society",
              "Explain the benefits of joining a cooperative",
              "Describe how cooperatives help farmers market produce",
            ],
            explanation: [
              "A cooperative (co-op) is a group of people with a common interest who work together to achieve what they cannot do alone. A farming cooperative is a group of farmers — often growing the same crop or keeping the same animals — who join together to save money, buy inputs cheaply, sell produce at better prices and share profits.",
              "Farmers join cooperatives for many benefits. Selling together in bulk gives better bargaining power — a truckload of maize sells for more per bag than a few kilograms at the farm gate. Members can borrow money from the society for seeds, fertiliser or animals. Groups buy inputs like fertiliser and feed at wholesale prices. Cooperatives provide training, share equipment like tractors or milk coolers, and distribute profits to members at the end of the year.",
              "To join a cooperative, a farmer applies for membership, pays a registration fee and buys shares in the society. Members must attend meetings, pay dues regularly and follow the society's rules. Records are kept of members' contributions, produce sold and money earned so that benefits can be shared fairly.",
              "Cooperatives strengthen the farming economy. Smallholder farmers who sell alone often get low prices from middlemen; through a cooperative they can reach bigger markets, get fair prices and reduce losses through collective transport and storage. Famous Kenyan examples include dairy cooperatives that collect milk and pay farmers, and coffee and tea societies that process and market members' crops.",
            ],
            keyFacts: [
              {
                title: "Cooperative",
                statement: "A group working together for a common benefit.",
              },
              {
                title: "Benefits",
                statement:
                  "Better prices, credit, cheap inputs, training, shared equipment.",
              },
              {
                title: "Joining",
                statement:
                  "Apply, pay registration and shares, follow rules and pay dues.",
              },
              {
                title: "Group marketing",
                statement:
                  "Selling together in bulk gives farmers bargaining power.",
              },
            ],
            workedExample: {
              problem:
                "A group of tomato farmers each sells a few crates at the farm gate. How could forming a cooperative help them?",
              steps: [
                "Together they can fill a truck and sell to a bigger buyer at a better price.",
                "They can also buy crates and fertiliser cheaply and borrow for inputs.",
              ],
              answer:
                "A cooperative lets them sell in bulk for better prices and buy inputs cheaply",
            },
            commonMistakes: [
              "Thinking cooperatives are only for big farmers — smallholders benefit most",
              "Expecting benefits without paying shares and dues",
              "Selling produce to middlemen before the group sale — weakens bargaining power",
            ],
            realLifeLink:
              "Kenya's dairy cooperatives collect milk from thousands of small farmers, cool it and pay members a fair price — many families depend on this income.",
            diagrams: [coopTable, coopFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Cooperative",
              statement:
                "A member-owned group that works together for shared economic benefit.",
            },
            {
              kind: "property",
              title: "Member duties",
              statement:
                "Pay shares and dues, attend meetings, follow rules, keep records.",
            },
            {
              kind: "principle",
              title: "Collective strength",
              statement:
                "Selling and buying together gives small farmers better prices and access.",
            },
          ],
          questions: [
            q1(
              "ag6c-coop-01",
              "foundation",
              "What is a cooperative?",
              mcq(
                [
                  "A government office",
                  "A group of people working together for a common benefit",
                  "A type of farm tool",
                  "A single large farm",
                ],
                1,
              ),
              "A group of people working together for a common benefit",
              ["Co-ops work together.", "Define cooperative."],
            ),
            q1(
              "ag6c-coop-02",
              "foundation",
              "Which of these is a benefit of joining a farming cooperative?",
              mcq(
                [
                  "Better prices when selling together",
                  "Free land for everyone",
                  "No need to farm",
                  "Free tractors for life",
                ],
                0,
              ),
              "Better prices when selling together",
              ["Groups sell better.", "Recall a benefit."],
            ),
            q1(
              "ag6c-coop-03",
              "foundation",
              "What does a member of a cooperative pay when joining?",
              mcq(
                [
                  "Only a fine",
                  "A registration fee and shares",
                  "A licence to sell",
                  "Taxes to the government",
                ],
                1,
              ),
              "A registration fee and shares",
              ["Members buy shares.", "Recall joining costs."],
            ),
            q1(
              "ag6c-coop-04",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Training in new farming skills",
                  "Paying rent for land",
                  "Buying a tractor alone",
                  "Selling to one buyer",
                ],
                0,
              ),
              "Training in new farming skills",
              ["Co-ops train members.", "Read the table."],
              table(
                ["Benefit", "What it means"],
                [
                  ["Better prices", "Sell together in bulk"],
                  ["?", "Learn new farming and business skills"],
                  ["Credit", "Borrow to buy inputs"],
                ],
              ),
            ),
            q1(
              "ag6c-coop-05",
              "foundation",
              "Why do farmers in a cooperative sell produce together?",
              mcq(
                [
                  "To hide their harvest",
                  "To sell in bulk and get better bargaining power",
                  "To avoid paying tax",
                  "To use less land",
                ],
                1,
              ),
              "To sell in bulk and get better bargaining power",
              ["Bulk selling earns more.", "Explain group marketing."],
            ),
            q1(
              "ag6c-coop-06",
              "foundation",
              "What are shares in a cooperative?",
              mcq(
                [
                  "Free gifts from the government",
                  "Money members pay to own part of the society",
                  "Loans that never need repaying",
                  "Crops grown by members",
                ],
                1,
              ),
              "Money members pay to own part of the society",
              ["Shares make members owners.", "Define shares."],
            ),
            q1(
              "ag6c-coop-07",
              "foundation",
              "Which of these is a duty of a cooperative member?",
              mcq(
                [
                  "Paying dues and attending meetings",
                  "Selling to middlemen secretly",
                  "Refusing to follow rules",
                  "Taking all profits alone",
                ],
                0,
              ),
              "Paying dues and attending meetings",
              ["Members must participate.", "Recall member duties."],
            ),
            q1(
              "ag6c-coop-08",
              "standard",
              "Explain how a cooperative helps members get better prices.",
              mcq(
                [
                  "It gives free produce",
                  "Members pool produce and sell in bulk to bigger buyers",
                  "It stores produce forever",
                  "It lowers demand",
                ],
                1,
              ),
              "Members pool produce and sell in bulk to bigger buyers",
              ["Bulk gives bargaining power.", "Explain group selling."],
            ),
            q1(
              "ag6c-coop-09",
              "standard",
              "Give two benefits a small-scale farmer gains from joining a cooperative.",
              text([
                "better prices through group selling and access to credit or cheap inputs",
                "bulk selling, loans, cheap inputs, training, shared equipment",
              ]),
              "e.g. better prices and access to credit",
              ["Co-ops help in many ways.", "List two benefits."],
            ),
            q1(
              "ag6c-coop-10",
              "standard",
              "What is meant by 'profits are shared among members'?",
              mcq(
                [
                  "Only leaders keep the money",
                  "At year end, money earned by the society is divided among members",
                  "Members pay the profits",
                  "Profits go only to the poorest member",
                ],
                1,
              ),
              "At year end, money earned by the society is divided among members",
              ["Members share profits.", "Explain profit sharing."],
            ),
            q1(
              "ag6c-coop-11",
              "standard",
              "Why can a cooperative buy fertiliser cheaper than an individual farmer?",
              mcq(
                [
                  "The government gives it free",
                  "The group buys in bulk at wholesale prices",
                  "It uses no fertiliser",
                  "Farmers work for free",
                ],
                1,
              ),
              "The group buys in bulk at wholesale prices",
              ["Bulk buying is cheaper.", "Explain input costs."],
            ),
            q1(
              "ag6c-coop-12",
              "standard",
              "Name two duties of a cooperative member besides paying dues.",
              text([
                "attending meetings and following the society's rules; also selling produce through the group",
                "attending meetings, following rules, participating in group activities",
              ]),
              "e.g. attending meetings and following the rules",
              ["Members must participate.", "List duties."],
            ),
            q1(
              "ag6c-coop-13",
              "standard",
              "How do records help a cooperative run fairly?",
              mcq(
                [
                  "They are needed only for taxes",
                  "They show each member's contributions and sales so benefits can be shared fairly",
                  "They make members work slower",
                  "They hide the society's money",
                ],
                1,
              ),
              "They show each member's contributions and sales so benefits can be shared fairly",
              ["Records ensure fairness.", "Explain record keeping."],
            ),
            q1(
              "ag6c-coop-14",
              "standard",
              "A farmer sells his whole maize harvest to a middleman at the farm gate even though his cooperative collects produce weekly. What is the problem?",
              mcq(
                [
                  "Nothing — middlemen always pay best",
                  "He gets a low price and weakens the group's bargaining power",
                  "He saves the society money",
                  "Middlemen pay more than cooperatives",
                ],
                1,
              ),
              "He gets a low price and weakens the group's bargaining power",
              ["Bypassing the group loses value.", "Identify the problem."],
            ),
            bq({
              key: "ag6c-coop-15",
              difficulty: "advanced",
              prompt:
                "Explain two reasons why smallholder farmers benefit MORE from cooperatives than large farmers.",
              answer: text([
                "small farmers cannot fill a truck or get credit alone, so pooling produce and savings through a co-op gives them prices and loans they could never get individually",
                "small farmers gain bargaining power and access to credit that large farmers already have",
              ]),
              finalAnswer:
                "Co-ops give small farmers bargaining power and credit they lack alone",
              steps: [
                ["Idea one", "Small farms cannot sell in bulk alone.", "M1"],
                [
                  "Idea two",
                  "Small farmers lack collateral for loans; co-op savings help.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-coop-16",
              difficulty: "standard",
              prompt:
                "Describe how a dairy cooperative helps milk farmers from collection to payment.",
              answer: text([
                "farmers deliver milk to a collection centre, the co-op tests and cools it, transports it to a processor, sells it and pays members a fair share of the proceeds",
                "collect, test/cool, transport, sell, share payment with members",
              ]),
              finalAnswer:
                "Collect, cool, process/sell, then share payment with members",
              steps: [
                [
                  "Collection",
                  "Milk is delivered to a centre and cooled.",
                  "M1",
                ],
                [
                  "Sale and payment",
                  "Co-op sells milk and pays members their share.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-coop-17",
              difficulty: "advanced",
              prompt:
                "A group of bean farmers wants to form a cooperative. List four steps they should follow from idea to operation.",
              answer: text([
                "meet and agree on the common activity; draft rules and objectives; register the society and collect registration fees and shares; elect officials and start saving, buying and selling together",
                "agree, draft rules, register and collect shares, elect officials and operate",
              ]),
              finalAnswer:
                "Agree, draft rules, register and collect shares, elect officials, then operate",
              steps: [
                [
                  "Formation",
                  "Agree, draft rules, register, collect shares.",
                  "M1",
                ],
                [
                  "Operation",
                  "Elect officials and start buying/selling together.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag6c-coop-18",
              difficulty: "advanced",
              prompt:
                "Evaluate whether a farmer should join a cooperative or continue selling alone at the farm gate. Give a justified conclusion.",
              answer: text([
                "joining is better for most smallholders — group selling gives fair prices, access to credit and inputs, and shared transport; selling alone is only convenient but earns low prices and offers no support",
                "join — collective strength outweighs the convenience of selling alone",
              ]),
              finalAnswer:
                "Join the cooperative — better prices, credit and inputs outweigh selling alone",
              steps: [
                [
                  "Selling alone",
                  "Convenient but low prices, no credit.",
                  "M1",
                ],
                [
                  "Joining",
                  "Better prices, credit and inputs justify joining.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
