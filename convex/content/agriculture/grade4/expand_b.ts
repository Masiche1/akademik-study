import { bq, flow, mcq, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Agriculture (Upper Primary) — second expansion strand.
 * Covers new topics: soil types and formation, seeds and germination,
 * land preparation and planting, fertilisers and manure, weeds, pests
 * and diseases, and keeping dairy cattle and goats.
 * Question keys are prefixed "ag4b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const soilTable = table(
  ["Type of soil", "Texture", "How it feels", "Water holding"],
  [
    ["Sandy soil", "Coarse", "Grains feel gritty", "Drains fast, holds little"],
    ["Clay soil", "Fine", "Feels smooth and sticky", "Holds a lot of water"],
    ["Loamy soil", "Medium", "Feels crumbly", "Holds water but drains well"],
  ],
  "Types of soil",
);

const germFlow = flow(
  "Stages of germination",
  [
    ["Seed", "A dry seed lies in the soil waiting for the right conditions."],
    [
      "Water absorbed",
      "The seed takes in water and swells; this is called imbibition.",
    ],
    ["Root grows", "A root (radicle) grows downwards to anchor the plant."],
    ["Shoot grows", "A shoot grows upwards towards the light."],
    [
      "Seedling",
      "Leaves appear and the young plant can now make its own food.",
    ],
  ],
  { caption: "Germination needs water, warmth, air and light for the shoot." },
);

const landTable = table(
  ["Step", "What the farmer does", "Why it is done"],
  [
    [
      "Clearing",
      "Removes weeds, bushes and stones",
      "Prepares a clean field",
    ],
    ["Ploughing", "Turns the soil over with a plough or jembe", "Loosens soil and buries weeds"],
    [
      "Harrowing or raking",
      "Breaks clods and levels the surface",
      "Gives a fine, level seedbed",
    ],
    ["Planting", "Seeds or seedlings are put in the soil", "Starts crop growth"],
    ["Weeding", "Unwanted plants are removed", "Gives crops space and food"],
  ],
  "Steps in preparing land and planting crops",
);

const fertiliserTable = table(
  ["Type of fertiliser", "Source", "Example"],
  [
    ["Organic fertiliser", "Living things or their waste", "Manure, compost, farmyard dung"],
    [
      "Inorganic fertiliser",
      "Made in factories with chemicals",
      "CAN, NPK, Urea",
    ],
    [
      "Foliar feed",
      "Sprayed on leaves",
      "Liquid fertiliser sprayed on crops",
    ],
  ],
  "Types of fertilisers",
);

const pestTable = table(
  ["Problem", "Example", "What the farmer does"],
  [
    [
      "Weed",
      "Sorghum, oxalis",
      "Hand weeding, slashing, mulching or herbicides",
    ],
    ["Insect pest", "Aphids, stalk borers, armyworms", "Spray insecticide or use traps"],
    [
      "Disease",
      "Maize lethal necrosis, blight",
      "Use resistant seeds, remove infected plants, spray",
    ],
    [
      "Animal pest",
      "Rodents, birds, monkeys",
      "Fences, traps or scare methods",
    ],
  ],
  "Weeds, pests and diseases on the farm",
);

const livestockTable = table(
  ["Animal", "Main product", "Main need"],
  [
    ["Dairy cow", "Milk", "Good feed, clean water and a clean shed"],
    ["Goat", "Meat, milk and skin", "Browse, shelter and protection"],
    ["Sheep", "Meat and wool", "Pasture, clean water and dipping"],
    ["Chicken", "Eggs and meat", "Layer feed, water and a clean house"],
  ],
  "Farm animals and their needs",
);

/* ------------------------------------------------------------------ */
/* Strand: Soil and Crops                                              */
/* ------------------------------------------------------------------ */

export const agriculture4ExpandB: StrandSeed = {
  slug: "crops-and-livestock",
  title: "Crops and Livestock",
  subStrands: [
    {
      slug: "soil-and-planting",
      title: "Soil and Planting",
      description:
        "Identify types of soil, explain how seeds germinate, and describe how land is prepared for planting crops.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-types",
          title: "Types of soil and soil formation",
          summary:
            "Identify the main types of soil, describe how soil is formed and explain how soil is conserved.",
          lesson: {
            objectives: [
              "Name the main types of soil",
              "Describe how soil is formed",
              "Explain ways of conserving soil",
            ],
            explanation: [
              "Soil is the loose top layer of the earth in which plants grow. It is made up of small pieces of rock (minerals), water, air, dead plant and animal matter (humus) and living organisms like worms and insects. Soil is very important because it is where crops get their water and nutrients.",
              "The main types of soil are sandy, clay and loamy soil. Sandy soil has large particles, feels gritty and drains water very quickly; it is light and warm but holds little water and nutrients. Clay soil has very fine particles, feels smooth and sticky when wet, and holds a lot of water but drains slowly. Loamy soil is a mixture of sand, silt and clay; it is crumbly, holds water well and drains well, and is the best soil for growing most crops.",
              "Soil is formed very slowly when rocks are broken down by weather (rain, wind, heat and cold) and by plants and animals. Over many years, dead leaves and animal waste mix with the broken rock to form soil with humus.",
              "Soil is easily lost by erosion — when wind or running water carries away the topsoil. Farmers conserve soil by planting cover crops, building terraces on slopes, using grass strips, avoiding burning, and adding manure. Eroded or washed-away soil cannot easily be replaced.",
            ],
            keyFacts: [
              {
                title: "What soil contains",
                statement:
                  "Minerals, water, air, humus and living organisms.",
              },
              {
                title: "Sandy soil",
                statement:
                  "Gritty, drains fast, holds little water — good for root crops like carrots.",
              },
              {
                title: "Clay soil",
                statement:
                  "Smooth and sticky, holds much water, drains slowly.",
              },
              {
                title: "Loamy soil",
                statement:
                  "Crumbly mixture; best for most crops because it holds and drains water well.",
              },
              {
                title: "Soil conservation",
                statement:
                  "Terraces, cover crops, grass strips and manure stop soil erosion.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru's soil feels sticky and holds water for many days after rain. What type of soil does she likely have, and what should she watch out for?",
              steps: [
                "Sticky soil that holds water is clay soil.",
                "Clay drains slowly, so waterlogging and poor root growth are risks; adding manure and planting deep-rooted crops can help.",
              ],
              answer:
                "Clay soil; watch for waterlogging — add manure and improve drainage",
            },
            commonMistakes: [
              "Thinking all soil is the same — sandy, clay and loamy soils behave differently",
              "Believing soil forms quickly — it takes many years of rock weathering",
              "Thinking soil erosion only happens on mountains — it also happens on gentle slopes and bare fields",
            ],
            realLifeLink:
              "In Kenya, red clay soils are common in some highland areas, while sandy soils dominate dry regions like parts of Ukambani — farmers choose crops to match their soil.",
            diagrams: [soilTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil",
              statement:
                "The loose top layer of earth containing minerals, water, air, humus and living things in which plants grow.",
            },
            {
              kind: "property",
              title: "Soil types",
              statement:
                "Sandy, clay and loamy soils differ in texture, drainage and water holding.",
            },
            {
              kind: "principle",
              title: "Soil conservation",
              statement:
                "Protect topsoil from erosion using terraces, cover crops and manure.",
            },
          ],
          questions: [
            q1(
              "ag4b-soil-01",
              "foundation",
              "What is soil?",
              mcq(
                [
                  "The water in rivers",
                  "The loose top layer of earth in which plants grow",
                  "A type of rock",
                  "Sand from the desert",
                ],
                1,
              ),
              "The loose top layer of earth in which plants grow",
              ["Soil is where plants grow.", "Recall the definition."],
            ),
            q1(
              "ag4b-soil-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Grains feel gritty", "Feels smooth and sticky", "Feels crumbly", "Is very hard"],
                0,
              ),
              "Grains feel gritty",
              ["Sandy soil feels gritty.", "Recall soil textures."],
              table(
                ["Type of soil", "How it feels"],
                [
                  ["Sandy soil", "?"],
                  ["Clay soil", "Smooth and sticky"],
                  ["Loamy soil", "Crumbly"],
                ],
              ),
            ),
            q1(
              "ag4b-soil-04",
              "foundation",
              "Which type of soil drains water very quickly and holds little water?",
              mcq(["Clay soil", "Loamy soil", "Sandy soil", "Peat soil"], 2),
              "Sandy soil",
              ["Sand has large particles and drains fast.", "Match soil to behaviour."],
            ),
            q1(
              "ag4b-soil-05",
              "foundation",
              "Which soil is considered the best for growing most crops?",
              mcq(["Sandy soil", "Loamy soil", "Clay soil", "Rocky soil"], 1),
              "Loamy soil",
              ["Loam holds and drains water well.", "Name the best soil."],
            ),
            q1(
              "ag4b-soil-06",
              "foundation",
              "What is humus in soil?",
              mcq(
                [
                  "Live insects",
                  "Dead plant and animal matter",
                  "Fresh water",
                  "Pieces of plastic",
                ],
                1,
              ),
              "Dead plant and animal matter",
              ["Humus is decayed organic matter.", "Define humus."],
            ),
            bq({
              key: "ag4b-soil-07",
              difficulty: "standard",
              prompt:
                "Name the three main types of soil and give one property of each.",
              answer: text([
                "sandy - gritty and drains fast; clay - smooth and holds water; loamy - crumbly and best for crops",
                "sandy drains quickly, clay holds water, loam is balanced",
              ]),
              finalAnswer: "Sandy, clay and loamy soils with their properties",
              steps: [
                ["Name first soil", "e.g. sandy soil.", "B1"],
                [
                  "Give a property",
                  "e.g. gritty and drains fast.",
                  "B1",
                ],
                [
                  "Name two more soils and properties",
                  "e.g. clay holds water; loam is best.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag4b-soil-08",
              "standard",
              "How is soil formed?",
              text([
                "rocks are broken down by weather and plants and animals add dead matter over many years",
                "weathering of rocks mixed with humus forms soil slowly",
              ]),
              "Rock weathering plus humus over many years",
              ["Soil forms slowly from broken rock and organic matter.", "Describe formation."],
            ),
            q1(
              "ag4b-soil-09",
              "standard",
              "Why is sandy soil not ideal for growing vegetables like sukuma wiki?",
              text([
                "it drains too fast and holds little water or nutrients, so plants dry out",
                "sandy soil cannot retain enough water for crops",
              ]),
              "It cannot hold enough water",
              ["Fast drainage means less water for plants.", "Link texture to growth."],
            ),
            q1(
              "ag4b-soil-10",
              "foundation",
              "Which of the following is a way of conserving soil?",
              mcq(
                [
                  "Burning the field",
                  "Building terraces on slopes",
                  "Removing all grass",
                  "Ploughing up and down a hill",
                ],
                1,
              ),
              "Building terraces on slopes",
              ["Terraces slow runoff and hold soil.", "Recall conservation methods."],
            ),
            q1(
              "ag4b-soil-11",
              "standard",
              "A farmer's field on a slope loses topsoil every rainy season. Explain why this happens and one way to stop it.",
              text([
                "running water carries away topsoil (erosion); build terraces or plant grass strips",
                "rain washes soil downhill; terraces or cover crops prevent it",
              ]),
              "Erosion by running water; terraces or grass strips",
              ["Name erosion and a conservation method.", "Diagnose and solve."],
            ),
            q1(
              "ag4b-soil-12",
              "standard",
              "Why do farmers add manure to clay soil?",
              text([
                "manure adds humus which improves drainage and adds nutrients",
                "organic matter loosens clay and feeds plants",
              ]),
              "To improve drainage and add nutrients",
              ["Humus improves heavy clay soil.", "Link manure to soil improvement."],
            ),
            q1(
              "ag4b-soil-14",
              "standard",
              "What is soil erosion?",
              text([
                "the carrying away of topsoil by wind or running water",
                "loss of soil when rain or wind removes it",
              ]),
              "Carrying away of topsoil by wind or water",
              ["Erosion removes the fertile top layer.", "Define erosion."],
            ),
            q1(
              "ag4b-soil-15",
              "foundation",
              "Which crop grows well in sandy soil?",
              mcq(["Rice", "Carrots", "Water lily", "Papyrus"], 1),
              "Carrots",
              ["Root crops like carrots suit sandy soil.", "Match crop to soil."],
            ),
            bq({
              key: "ag4b-soil-16",
              difficulty: "standard",
              prompt:
                "Describe two differences between sandy soil and clay soil.",
              answer: text([
                "sandy feels gritty and drains fast while clay feels smooth, holds water and drains slowly",
                "sandy holds little water; clay holds much water",
              ]),
              finalAnswer: "Sandy drains fast and holds little; clay holds water and is sticky",
              steps: [
                ["First difference", "Texture: gritty vs smooth/sticky.", "M1"],
                ["Second difference", "Drainage and water holding differ.", "A1"],
              ],
            }),
            q1(
              "ag4b-soil-18",
              "foundation",
              "Which agent breaks rocks into smaller pieces that help form soil?",
              mcq(
                ["Only humans", "Weather such as rain, wind and heat", "Only plants", "Only animals"],
                1,
              ),
              "Weather such as rain, wind and heat",
              ["Weathering breaks rocks down.", "Identify the agent."],
            ),
            q1(
              "ag4b-soil-19",
              "standard",
              "Planting grass strips along a contour on a slope helps soil because it…",
              mcq(
                [
                  "makes the soil sandy",
                  "holds the soil and slows running water",
                  "removes all nutrients",
                  "dries the field faster",
                ],
                1,
              ),
              "It holds the soil and slows running water",
              ["Grass strips reduce erosion.", "Explain the method."],
            ),
            q1(
              "ag4b-soil-20",
              "advanced",
              "A farmer in a dry area has sandy soil. Suggest two ways he can improve it for growing vegetables.",
              text([
                "add manure and compost to hold water and nutrients; mulch to reduce evaporation; water regularly",
                "add organic matter and irrigate more often",
              ]),
              "Add manure/compost and mulch or irrigate",
              [
                "Counter sandy soil's poor water and nutrient holding.",
                "Choose suitable improvements.",
              ],
            ),
            q1(
              "ag4b-soil-22",
              "advanced",
              "A school garden has clay soil that becomes waterlogged after rain. Explain two problems this causes for crops and two solutions.",
              text([
                "roots cannot breathe and plants may rot; add manure to improve drainage and plant on ridges",
                "waterlogging suffocates roots; improve drainage and raise beds",
              ]),
              "Roots suffocate; add manure and plant on ridges",
              [
                "Waterlogged soil harms roots.",
                "Give drainage solutions.",
              ],
            ),
            bq({
              key: "ag4b-soil-23",
              difficulty: "advanced",
              prompt:
                "Otieno notices his sloping shamba loses soil every rainy season. Describe two conservation methods he can use and explain how each one works.",
              answer: text([
                "terraces break the slope into steps so water flows slowly and soil stays; planting cover crops or grass holds soil with roots",
                "terraces reduce runoff; vegetation binds the soil",
              ]),
              finalAnswer: "Terraces and cover crops/grass strips stop erosion",
              steps: [
                [
                  "First method",
                  "Terraces slow runoff on slopes.",
                  "M1",
                ],
                [
                  "Second method",
                  "Cover crops or grass hold soil with roots.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4b-soil-24",
              "advanced",
              "Explain why a farmer should test or examine his soil before choosing which crops to plant.",
              text([
                "different soils suit different crops; sandy soil suits root crops while loam suits most crops; knowing the soil avoids crop failure",
                "soil type and fertility determine which crops will grow well",
              ]),
              "Soil type and fertility determine suitable crops",
              ["Match crops to soil.", "Plan wisely."],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "seeds-and-germination",
          title: "Seeds and germination",
          summary:
            "Explain what seeds need to germinate, describe the stages of germination and name good planting practices.",
          lesson: {
            objectives: [
              "Name the conditions needed for germination",
              "Describe the stages of germination",
              "Explain good seed and planting practices",
            ],
            explanation: [
              "A seed contains a tiny young plant (embryo) wrapped in a food store and a protective coat. For a seed to germinate — that is, to start growing — it needs four conditions: water, warmth, air and light (light is needed once the shoot appears). Without any one of these, the seed will not germinate.",
              "When conditions are right, germination happens in stages. First the seed absorbs water and swells. Then the root (radicle) grows downwards to anchor the plant and take up water. Next the shoot grows upwards towards the light. Finally the first leaves appear, and the seedling can make its own food by photosynthesis.",
              "Farmers choose good seeds for planting. Improved seeds give better harvests than old or damaged seeds. Some seeds need special treatment before planting — for example maize and bean seeds may be treated with a pesticide to stop soil pests. Seeds are planted at the right depth: small seeds shallow, large seeds deeper.",
              "Good planting practices include planting at the right time (usually at the start of the rains), spacing plants so they do not compete for light, water and nutrients, and planting in rows so weeding and harvesting are easy. After planting, the soil must be kept moist until the seeds germinate.",
            ],
            keyFacts: [
              {
                title: "Four needs",
                statement: "Water, warmth, air and light.",
              },
              {
                title: "First stage",
                statement: "The seed absorbs water and swells (imbibition).",
              },
              {
                title: "Root then shoot",
                statement:
                  "Root grows down first, then the shoot grows up towards light.",
              },
              {
                title: "Good seeds",
                statement:
                  "Improved, clean and undamaged seeds give better harvests.",
              },
              {
                title: "Planting time",
                statement:
                  "Plant at the start of the rains and keep soil moist until germination.",
              },
            ],
            workedExample: {
              problem:
                "Kamau planted maize seeds in a dry field during the dry season. None of them germinated. Give two reasons why.",
              steps: [
                "Germination needs water and warmth; dry soil had no water.",
                "The dry season is cold for planting; seeds were also probably planted too deep or the soil was not kept moist.",
              ],
              answer:
                "No water (dry season) and possibly wrong planting time — seeds need moisture and warmth",
            },
            commonMistakes: [
              "Thinking seeds only need soil — they need water, warmth, air and light",
              "Planting seeds too deep so the shoot cannot reach the surface",
              "Planting during the dry season when there is no moisture",
            ],
            realLifeLink:
              "Kenyan farmers wait for the long rains (March to May or October to December) before planting maize and beans so the seeds have enough moisture to germinate.",
            diagrams: [germFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Germination",
              statement:
                "The process by which a seed starts to grow into a seedling.",
            },
            {
              kind: "property",
              title: "Conditions for germination",
              statement:
                "Seeds need water, warmth, air and light to germinate.",
            },
            {
              kind: "principle",
              title: "Good planting",
              statement:
                "Plant good seeds at the right time, depth and spacing in moist soil.",
            },
          ],
          questions: [
            q1(
              "ag4b-seed-01",
              "foundation",
              "What is germination?",
              mcq(
                [
                  "A seed drying in the sun",
                  "The process by which a seed starts to grow",
                  "A type of fertiliser",
                  "Cutting weeds",
                ],
                1,
              ),
              "The process by which a seed starts to grow",
              ["Germination is seed sprouting.", "Recall the definition."],
            ),
            q1(
              "ag4b-seed-03",
              "foundation",
              "Study the flow. Which of the following completes the step marked ?",
              mcq(
                [
                  "A shoot grows upwards towards the light",
                  "The seed dries out",
                  "The seed turns into a flower",
                  "The root grows upwards",
                ],
                0,
              ),
              "A shoot grows upwards towards the light",
              ["After the root grows, the shoot follows.", "Recall the stages."],
              flow(
                "Stages of germination",
                [
                  ["Seed absorbs water", "The seed swells."],
                  ["Root grows", "The root goes downwards."],
                  ["?", "The young shoot appears."],
                ],
              ),
            ),
            q1(
              "ag4b-seed-04",
              "foundation",
              "Which part of the germinating seed grows first and downwards?",
              mcq(["Leaf", "Root (radicle)", "Flower", "Fruit"], 1),
              "Root (radicle)",
              ["The root grows down first.", "Recall germination order."],
            ),
            q1(
              "ag4b-seed-05",
              "foundation",
              "Why do farmers plant seeds at the start of the rainy season?",
              text([
                "the rain provides the water seeds need to germinate",
                "seeds need moisture which rain provides",
              ]),
              "Rain provides the water seeds need",
              ["Link planting time to moisture.", "Explain timing."],
            ),
            q1(
              "ag4b-seed-06",
              "foundation",
              "Where is the food stored inside a seed until it germinates?",
              mcq(
                [
                  "In the soil",
                  "Inside the seed (cotyledons/food store)",
                  "In the farmer's pocket",
                  "In the water",
                ],
                1,
              ),
              "Inside the seed",
              ["Seeds carry their own food store.", "Recall seed structure."],
            ),
            bq({
              key: "ag4b-seed-07",
              difficulty: "standard",
              prompt:
                "Name the four conditions a seed needs to germinate.",
              answer: text([
                "water, warmth, air and light",
                "moisture, warmth, air and light",
              ]),
              finalAnswer: "Water, warmth, air and light",
              steps: [
                ["First need", "e.g. water.", "B1"],
                ["Second need", "e.g. warmth.", "B1"],
                ["Third and fourth", "Air and light.", "B1"],
              ],
            }),
            q1(
              "ag4b-seed-08",
              "foundation",
              "Describe what happens to a seed during the first stage of germination.",
              text([
                "it absorbs water and swells (imbibition)",
                "the seed takes in water and becomes plump",
              ]),
              "It absorbs water and swells",
              ["Water uptake is the first step.", "Describe stage one."],
            ),
            q1(
              "ag4b-seed-09",
              "standard",
              "Why should small seeds like sukuma wiki be planted shallowly?",
              text([
                "a deep-planted small seed may not have enough stored food for the shoot to reach the surface",
                "small seeds lack energy to grow up from deep soil",
              ]),
              "Small seeds may not reach the surface from deep",
              ["Match depth to seed size.", "Explain planting depth."],
            ),
            q1(
              "ag4b-seed-10",
              "foundation",
              "Which of the following is an improved practice when choosing seeds for planting?",
              mcq(
                [
                  "Use old shrivelled seeds",
                  "Use clean, healthy improved seeds",
                  "Use seeds from the floor",
                  "Mix seeds with sand",
                ],
                1,
              ),
              "Use clean, healthy improved seeds",
              ["Quality seeds give better harvests.", "Recall seed selection."],
            ),
            q1(
              "ag4b-seed-11",
              "standard",
              "Why are seeds sometimes treated with pesticide before planting?",
              text([
                "to protect them from soil pests that eat seeds or young roots",
                "the treatment stops insects and diseases attacking seeds",
              ]),
              "To protect seeds from soil pests",
              ["Seed dressing protects young plants.", "Explain seed treatment."],
            ),
            q1(
              "ag4b-seed-13",
              "foundation",
              "Why are crops planted in rows on the farm?",
              mcq(
                [
                  "To make weeding and harvesting easier",
                  "To use more water",
                  "To attract birds",
                  "It does not matter",
                ],
                0,
              ),
              "To make weeding and harvesting easier",
              ["Rows allow spacing and easy care.", "Explain row planting."],
            ),
            q1(
              "ag4b-seed-14",
              "foundation",
              "What should a farmer do if seeds fail to germinate in a dry spell?",
              text([
                "water the seedbed regularly to keep it moist until seeds germinate",
                "irrigate or wait for rain; keep soil moist",
              ]),
              "Keep the seedbed moist by watering",
              ["Moisture is the missing condition.", "Propose a fix."],
            ),
            q1(
              "ag4b-seed-15",
              "standard",
              "Why is spacing important when planting crops?",
              text([
                "spaced plants do not compete for light, water and nutrients",
                "spacing gives each plant enough room and resources",
              ]),
              "So plants do not compete for resources",
              ["Crowding reduces growth.", "Explain spacing."],
            ),
            bq({
              key: "ag4b-seed-16",
              difficulty: "standard",
              prompt:
                "List the stages of germination in the correct order.",
              answer: text([
                "seed absorbs water; root grows down; shoot grows up; leaves appear",
                "water uptake, root growth, shoot growth, seedling",
              ]),
              finalAnswer: "Water, root, shoot, leaves",
              steps: [
                ["First stage", "Seed absorbs water and swells.", "B1"],
                ["Second stage", "Root grows downwards.", "B1"],
                ["Last stages", "Shoot grows up; leaves appear.", "B1"],
              ],
            }),
            q1(
              "ag4b-seed-18",
              "standard",
              "A farmer finds that none of his bean seeds germinated even though he planted them deep in good soil. Give two likely causes.",
              text([
                "the soil was too dry for water uptake; the seeds may have been old or damaged",
                "lack of moisture or poor quality seeds",
              ]),
              "Dry soil or poor/old seeds",
              ["Check water and seed quality.", "Diagnose failure."],
            ),
            q1(
              "ag4b-seed-19",
              "standard",
              "Why does a seed need air to germinate?",
              text([
                "the young plant respires and needs oxygen to release energy for growth",
                "air provides oxygen for respiration during germination",
              ]),
              "For respiration and energy release",
              ["Seeds respire like other living things.", "Explain the air need."],
            ),
            q1(
              "ag4b-seed-20",
              "advanced",
              "Explain why germinating seeds are more sensitive to dry soil than established plants.",
              text([
                "the seedling has a tiny root system and few leaves so it cannot store or absorb much water; established plants have deeper roots and more leaves",
                "young seedlings have limited roots and leaves so drought harms them quickly",
              ]),
              "Seedlings have shallow roots and few leaves",
              [
                "Young plants have limited water access.",
                "Compare seedling and adult plant.",
              ],
            ),
            q1(
              "ag4b-seed-21",
              "advanced",
              "A farmer plants maize seeds during a cold spell before the rains. Predict what will happen and explain why.",
              text([
                "germination will be slow or fail because seeds need warmth; he should wait for warm rainy weather",
                "cold slows or stops germination; wait for warm conditions",
              ]),
              "Germination will be poor in cold weather",
              ["Warmth is needed for germination.", "Predict and explain."],
            ),
            bq({
              key: "ag4b-seed-23",
              difficulty: "advanced",
              prompt:
                "A farmer notices poor germination in part of his field. Suggest three possible causes and a solution for each.",
              answer: text([
                "dry soil - water regularly; old seeds - use fresh improved seeds; deep planting - plant at correct depth",
                "poor seed quality, lack of moisture or wrong depth can each be fixed",
              ]),
              finalAnswer: "e.g. dry soil, old seeds or wrong depth — fix each",
              steps: [
                ["Identify causes", "Dry soil, old seeds, wrong depth.", "M1"],
                ["Match solutions", "Water, use fresh seeds, correct depth.", "A1"],
              ],
            }),
            q1(
              "ag4b-seed-24",
              "advanced",
              "Explain the advantage of planting seeds in rows rather than scattering them randomly.",
              text([
                "rows give even spacing, easy weeding and harvesting, and help the farmer estimate the right seed rate",
                "rows improve spacing, care and harvesting efficiency",
              ]),
              "Rows improve spacing, weeding and harvesting",
              ["Systematic planting aids farm management.", "Evaluate the method."],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "land-preparation",
          title: "Land preparation and planting",
          summary:
            "Describe the steps of preparing land, planting crops and caring for young plants in a garden or shamba.",
          lesson: {
            objectives: [
              "List the steps of land preparation",
              "Describe how crops are planted",
              "Explain early crop care after planting",
            ],
            explanation: [
              "Before planting, the land must be prepared so crops grow well. The first step is clearing — removing weeds, bushes, stones and crop remains from the field or garden. Clearing gives the new crop space and prevents pests and diseases from surviving.",
              "Next the soil is dug or ploughed. A jembe or plough turns the soil over, loosening it so roots can grow easily and air and water can enter. On smaller gardens, farmers dig the whole bed by hand. The soil is then levelled or harrowed to break large lumps, giving a fine, even seedbed.",
              "Planting follows. Seeds are placed at the correct depth — small seeds shallow, large seeds deeper — and at the right spacing so each plant has enough room. Seedlings like sukuma wiki or tomatoes may be transplanted from a nursery. After planting, the soil is kept moist until seeds germinate or seedlings establish.",
              "Early care is critical. Weeding removes competing plants so crops get water, light and nutrients. Thinning removes extra seedlings where too many seeds germinated, leaving the strongest spaced plants. Mulching with dry grass or leaves keeps moisture in the soil and suppresses weeds.",
            ],
            keyFacts: [
              {
                title: "Clearing",
                statement:
                  "Remove weeds, bushes, stones and old crop remains.",
              },
              {
                title: "Digging and levelling",
                statement:
                  "Loosen soil and break lumps for a fine seedbed.",
              },
              {
                title: "Planting depth",
                statement:
                  "Small seeds shallow, large seeds deeper; correct spacing.",
              },
              {
                title: "Early care",
                statement:
                  "Weed, thin and mulch young crops to help them establish.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to plant sukuma wiki in a new garden. List the steps from clearing to planting in order.",
              steps: [
                "Clear weeds, bushes and stones.",
                "Dig and loosen the soil, then level it.",
                "Plant seedlings or seeds at correct spacing and keep soil moist.",
              ],
              answer:
                "Clear, dig, level, plant and keep moist",
            },
            commonMistakes: [
              "Planting before clearing, so weeds compete with the crop",
              "Planting all seeds at the same depth regardless of size",
              "Leaving seedlings crowded after germination instead of thinning",
            ],
            realLifeLink:
              "In Kenyan kitchen gardens, families clear a small plot, dig it with a jembe, plant sukuma wiki seedlings in rows and mulch with dry grass to keep moisture.",
            diagrams: [landTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Land preparation",
              statement:
                "The work done before planting to clear, loosen and level the soil.",
            },
            {
              kind: "property",
              title: "Steps",
              statement:
                "Clearing, digging or ploughing, levelling and planting follow each other.",
            },
            {
              kind: "principle",
              title: "Early crop care",
              statement:
                "Weeding, thinning and mulching help young crops establish well.",
            },
          ],
          questions: [
            q1(
              "ag4b-land-01",
              "foundation",
              "What is the first step in preparing land for planting?",
              mcq(
                [
                  "Harvesting",
                  "Clearing weeds, bushes and stones",
                  "Selling crops",
                  "Milking animals",
                ],
                1,
              ),
              "Clearing weeds, bushes and stones",
              ["Clearing comes first.", "Recall the steps."],
            ),
            q1(
              "ag4b-land-02",
              "foundation",
              "Why is land cleared before planting?",
              mcq(
                [
                  "To make the field pretty only",
                  "To remove weeds and obstacles that compete with crops",
                  "To dry the soil completely",
                  "To plant seeds faster",
                ],
                1,
              ),
              "To remove weeds and obstacles that compete with crops",
              ["Clearing removes competition.", "Explain the purpose."],
            ),
            q1(
              "ag4b-land-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Removes weeds, bushes and stones",
                  "Harvests the crop",
                  "Milks cows",
                  "Sprays pesticides",
                ],
                0,
              ),
              "Removes weeds, bushes and stones",
              ["Clearing removes unwanted material.", "Recall the table."],
              table(
                ["Step", "What the farmer does"],
                [
                  ["Clearing", "?"],
                  ["Ploughing", "Turns the soil over"],
                  ["Planting", "Puts seeds in the soil"],
                ],
              ),
            ),
            q1(
              "ag4b-land-04",
              "foundation",
              "What is the purpose of digging or ploughing the soil before planting?",
              mcq(
                [
                  "To make holes for drinking water",
                  "To loosen the soil so roots and air can enter",
                  "To bury tools",
                  "To remove all the soil",
                ],
                1,
              ),
              "To loosen the soil so roots and air can enter",
              ["Loose soil helps roots grow.", "Explain ploughing."],
            ),
            q1(
              "ag4b-land-06",
              "foundation",
              "What is harrowing or levelling the soil for?",
              text([
                "it breaks large lumps and gives a fine, even seedbed",
                "to make the surface smooth for planting",
              ]),
              "To give a fine, even seedbed",
              ["Levelling prepares the planting surface.", "State the purpose."],
            ),
            bq({
              key: "ag4b-land-07",
              difficulty: "standard",
              prompt:
                "List the steps of land preparation in the correct order.",
              answer: text([
                "clearing, digging or ploughing, levelling, planting",
                "clear, dig, level, plant",
              ]),
              finalAnswer: "Clear, dig, level, plant",
              steps: [
                ["First step", "Clearing.", "B1"],
                ["Middle steps", "Digging/ploughing then levelling.", "B1"],
                ["Last step", "Planting.", "B1"],
              ],
            }),
            q1(
              "ag4b-land-08",
              "standard",
              "Why should seeds be planted at the correct depth?",
              text([
                "too deep and the shoot may not reach the surface; too shallow and it may dry out or be eaten",
                "correct depth lets the shoot emerge and roots anchor",
              ]),
              "So the shoot reaches the surface and roots anchor",
              ["Depth affects emergence.", "Explain depth."],
            ),
            q1(
              "ag4b-land-09",
              "standard",
              "What is thinning and why is it done?",
              text([
                "removing extra seedlings so the strongest plants have enough space; done when too many seeds germinate",
                "thinning removes crowded weak seedlings leaving spaced strong ones",
              ]),
              "Removing extra seedlings for spacing",
              ["Thinning manages plant numbers.", "Define and explain."],
            ),
            q1(
              "ag4b-land-10",
              "foundation",
              "What is mulching?",
              mcq(
                [
                  "Spraying crops with chemicals",
                  "Covering soil with dry grass or leaves",
                  "Watering plants",
                  "Harvesting early",
                ],
                1,
              ),
              "Covering soil with dry grass or leaves",
              ["Mulch covers the soil surface.", "Define mulching."],
            ),
            q1(
              "ag4b-land-11",
              "standard",
              "Give two benefits of mulching young crops.",
              text([
                "it keeps soil moist and suppresses weeds",
                "mulch reduces evaporation and weed growth",
              ]),
              "Retains moisture and suppresses weeds",
              ["Mulch conserves water and blocks weeds.", "List benefits."],
            ),
            q1(
              "ag4b-land-12",
              "standard",
              "Why might a farmer transplant sukuma wiki seedlings instead of planting seeds directly?",
              text([
                "seedlings are already established so the crop is ready sooner and more reliably than direct seeding",
                "transplanting gives stronger, faster-growing plants",
              ]),
              "Seedlings are stronger and establish faster",
              ["Nursery-raised plants establish well.", "Explain transplanting."],
            ),
            q1(
              "ag4b-land-13",
              "foundation",
              "Which of the following is done AFTER planting crops?",
              mcq(
                [
                  "Clearing the field",
                  "Weeding and keeping soil moist",
                  "Ploughing the land",
                  "Buying seeds",
                ],
                1,
              ),
              "Weeding and keeping soil moist",
              ["Care follows planting.", "Order the operations."],
            ),
            q1(
              "ag4b-land-14",
              "foundation",
              "Why is it important to keep the seedbed moist after planting?",
              text([
                "seeds need water to germinate; dry soil stops germination",
                "moisture is required for the seed to sprout",
              ]),
              "Seeds need water to germinate",
              ["Link moisture to germination.", "Explain watering."],
            ),
            bq({
              key: "ag4b-land-16",
              difficulty: "standard",
              prompt:
                "Explain two early-care practices a farmer should do for young crops after planting.",
              answer: text([
                "weeding to remove competition and mulching to keep moisture and suppress weeds",
                "weeding and mulching help young crops establish",
              ]),
              finalAnswer: "Weeding and mulching",
              steps: [
                ["First practice", "Weeding removes competing plants.", "M1"],
                ["Second practice", "Mulching keeps moisture and blocks weeds.", "A1"],
              ],
            }),
            q1(
              "ag4b-land-17",
              "standard",
              "Why should old crop remains be removed during clearing?",
              text([
                "old remains can harbour pests and diseases that attack the new crop",
                "removing debris reduces pests and disease risk",
              ]),
              "To reduce pests and disease",
              ["Clearing breaks pest cycles.", "Explain clearing."],
            ),
            q1(
              "ag4b-land-19",
              "standard",
              "A farmer plants tomato seeds too deep. Predict two problems he may face.",
              text([
                "the shoot may not reach the surface; the seed may rot before emerging",
                "deep planting can stop emergence or cause rot",
              ]),
              "Poor emergence or seed rot",
              ["Depth affects emergence.", "Predict consequences."],
            ),
            q1(
              "ag4b-land-20",
              "advanced",
              "A farmer skips land preparation and plants directly into a weedy, hard-packed field. Explain three problems this causes.",
              text([
                "weeds compete for water and nutrients; hard soil stops roots growing; poor seedbed gives uneven germination",
                "competition, poor rooting and patchy germination result",
              ]),
              "Weed competition, poor rooting and patchy growth",
              [
                "Link skipped steps to problems.",
                "Evaluate the shortcut.",
              ],
            ),
            q1(
              "ag4b-land-21",
              "advanced",
              "Explain why a farmer should water newly planted seeds more often than established crops.",
              text([
                "new seeds and seedlings have shallow roots and few leaves so they dry out quickly and cannot survive long dry spells",
                "young plants lose water fast and have limited reserves",
              ]),
              "Young plants dry out quickly",
              ["Compare water needs of young vs established plants.", "Explain irrigation."],
            ),
            bq({
              key: "ag4b-land-23",
              difficulty: "advanced",
              prompt:
                "A school wants to start a vegetable garden. Describe the complete sequence of work from a bare plot to planted crops.",
              answer: text([
                "clear weeds and debris, dig and loosen soil, level the bed, plant seeds or seedlings at correct spacing, keep moist, then weed and mulch",
                "clear, dig, level, plant, water, weed and mulch",
              ]),
              finalAnswer: "Clear, dig, level, plant, water, weed and mulch",
              steps: [
                ["Preparation", "Clear, dig and level the soil.", "M1"],
                ["Planting", "Plant at correct depth and spacing.", "M1"],
                ["Care", "Water, weed and mulch young crops.", "A1"],
              ],
            }),
            q1(
              "ag4b-land-24",
              "advanced",
              "Why do farmers sometimes plant a cover crop after harvest instead of leaving the field bare?",
              text([
                "a cover crop protects soil from erosion, adds organic matter and suppresses weeds until the next planting",
                "cover crops conserve soil and fertility during the off-season",
              ]),
              "Cover crops protect soil and add fertility",
              [
                "Cover crops improve the soil between seasons.",
                "Explain the practice.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "crop-care-and-livestock",
      title: "Crop Care and Livestock",
      description:
        "Explain fertilisers and manure, identify weeds pests and diseases, and describe the basic needs of dairy cattle and goats.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "fertilisers-and-manure",
          title: "Fertilisers and manure",
          summary:
            "Distinguish organic and inorganic fertilisers, explain what they do for crops and describe safe use of manure.",
          lesson: {
            objectives: [
              "Distinguish organic and inorganic fertilisers",
              "Explain why crops need fertiliser",
              "Describe how manure and compost are used",
            ],
            explanation: [
              "Crops take nutrients from the soil. When the same crop is grown year after year, the soil loses nutrients and yields drop. Fertilisers replace these nutrients so plants grow strongly and give good harvests.",
              "Fertilisers are of two main types. Organic fertilisers come from living things or their waste — farmyard manure (dung and urine mixed with bedding), compost (rotted plant waste), and green manure from ploughed-under crops. They add humus, improve soil structure and feed soil organisms, but their nutrients are released slowly.",
              "Inorganic fertilisers are made in factories from chemicals. Common ones in Kenya are CAN (calcium ammonium nitrate), NPK (a mixture of nitrogen, phosphorus and potassium) and urea. They act quickly and are easy to apply but do not add humus, and too much can burn plants or pollute water.",
              "Manure should be well rotted before use — fresh manure can burn roots and carry weed seeds and germs. It is spread on the field and mixed into the soil before planting. Foliar feeds are liquid fertilisers sprayed directly on leaves for quick feeding. Farmers must follow instructions and wash hands after handling fertilisers.",
            ],
            keyFacts: [
              {
                title: "Why fertilise",
                statement:
                  "Crops remove soil nutrients; fertilisers replace them for better yields.",
              },
              {
                title: "Organic fertilisers",
                statement:
                  "Manure, compost and green manure; add humus, slow release.",
              },
              {
                title: "Inorganic fertilisers",
                statement:
                  "CAN, NPK, urea; fast acting but no humus.",
              },
              {
                title: "Safe manure use",
                statement:
                  "Use well-rotted manure; fresh manure can burn plants.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's maize yields keep falling even though he plants good seed. What is one likely cause and two solutions?",
              steps: [
                "Falling yields suggest the soil is losing nutrients.",
                "Apply manure or inorganic fertiliser and practice crop rotation.",
              ],
              answer:
                "Soil nutrient depletion; add manure or fertiliser and rotate crops",
            },
            commonMistakes: [
              "Thinking fertiliser replaces good seeds or water — it only adds nutrients",
              "Using fresh manure which can burn plants and carry weed seeds",
              "Applying too much inorganic fertiliser which can burn crops",
            ],
            realLifeLink:
              "Many Kenyan farmers keep a cow or goat partly for manure; the dung is collected, rotted and spread on shambas to keep soils fertile.",
            diagrams: [fertiliserTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Fertiliser",
              statement:
                "A substance added to soil or plants to supply nutrients for growth.",
            },
            {
              kind: "property",
              title: "Types",
              statement:
                "Organic fertilisers come from waste; inorganic ones are factory-made chemicals.",
            },
            {
              kind: "principle",
              title: "Balanced use",
              statement:
                "Use the right type and amount of fertiliser; too much can harm crops.",
            },
          ],
          questions: [
            q1(
              "ag4b-fert-01",
              "foundation",
              "What is a fertiliser?",
              mcq(
                [
                  "A tool for digging",
                  "A substance added to soil to supply nutrients",
                  "A type of seed",
                  "A farm animal",
                ],
                1,
              ),
              "A substance added to soil to supply nutrients",
              ["Fertiliser feeds the soil.", "Recall the definition."],
            ),
            q1(
              "ag4b-fert-02",
              "foundation",
              "Which of the following is an organic fertiliser?",
              mcq(["Urea", "Farmyard manure", "CAN", "NPK"], 1),
              "Farmyard manure",
              ["Manure comes from animals.", "Classify the fertiliser."],
            ),
            q1(
              "ag4b-fert-04",
              "foundation",
              "What is compost?",
              mcq(
                [
                  "Chemical fertiliser",
                  "Rotted plant and kitchen waste used as fertiliser",
                  "A type of soil",
                  "Animal feed",
                ],
                1,
              ),
              "Rotted plant and kitchen waste used as fertiliser",
              ["Compost is decayed organic waste.", "Define compost."],
            ),
            q1(
              "ag4b-fert-05",
              "foundation",
              "Why do farmers use fertilisers?",
              text([
                "to replace nutrients the soil loses so crops grow well and yield more",
                "fertilisers supply nutrients that crops take from the soil",
              ]),
              "To replace lost soil nutrients",
              ["Crops remove nutrients; fertiliser replaces them.", "State the purpose."],
            ),
            q1(
              "ag4b-fert-06",
              "foundation",
              "Which of these is an inorganic fertiliser?",
              mcq(["Compost", "NPK", "Manure", "Green manure"], 1),
              "NPK",
              ["NPK is a chemical fertiliser.", "Identify the type."],
            ),
            bq({
              key: "ag4b-fert-07",
              difficulty: "standard",
              prompt:
                "Give two examples of organic fertilisers and two examples of inorganic fertilisers.",
              answer: text([
                "organic - manure, compost; inorganic - CAN, urea or NPK",
                "manure and compost are organic; CAN and NPK are inorganic",
              ]),
              finalAnswer: "e.g. manure and compost; CAN and NPK",
              steps: [
                ["Organic examples", "e.g. manure, compost.", "B1"],
                ["Inorganic examples", "e.g. CAN, urea, NPK.", "B1"],
              ],
            }),
            q1(
              "ag4b-fert-08",
              "standard",
              "What is the advantage of organic fertilisers over inorganic ones?",
              text([
                "they add humus and improve soil structure while inorganic ones only add nutrients",
                "organic fertilisers improve the soil as well as feeding plants",
              ]),
              "They improve soil structure and add humus",
              ["Organic matter benefits soil long-term.", "Compare types."],
            ),
            q1(
              "ag4b-fert-09",
              "standard",
              "Why should manure be well rotted before applying to crops?",
              text([
                "fresh manure can burn plant roots, carry weed seeds and germs; rotting makes it safe",
                "rotted manure is safer and releases nutrients slowly",
              ]),
              "Fresh manure can burn plants and carry seeds/germs",
              ["Rotted manure is safe to use.", "Explain preparation."],
            ),
            q1(
              "ag4b-fert-11",
              "foundation",
              "Which of the following is a danger of using too much inorganic fertiliser?",
              mcq(
                [
                  "It makes crops grow faster always",
                  "It can burn plants and pollute water",
                  "It removes all weeds",
                  "It is too cheap",
                ],
                1,
              ),
              "It can burn plants and pollute water",
              ["Excess fertiliser harms crops and environment.", "Recall the risk."],
            ),
            q1(
              "ag4b-fert-12",
              "standard",
              "Why might crop yields fall even when the farmer plants good seeds every year?",
              text([
                "the soil loses nutrients each season; without fertiliser or manure yields drop",
                "continuous cropping depletes soil nutrients",
              ]),
              "Soil nutrient depletion",
              ["Repeated cropping removes nutrients.", "Diagnose the cause."],
            ),
            q1(
              "ag4b-fert-13",
              "standard",
              "What is crop rotation and how does it help soil?",
              text([
                "growing different crops in turn; different crops use different nutrients so soil stays fertile",
                "rotation prevents nutrient depletion and pest build-up",
              ]),
              "Growing different crops in turn to preserve fertility",
              ["Rotation maintains soil fertility.", "Define and explain."],
            ),
            q1(
              "ag4b-fert-14",
              "foundation",
              "Where is farmyard manure mostly obtained from?",
              mcq(
                ["Factories", "Animal dung mixed with bedding", "Chemicals", "Rivers"],
                1,
              ),
              "Animal dung mixed with bedding",
              ["Farmyard manure comes from kraals.", "Recall the source."],
            ),
            q1(
              "ag4b-fert-15",
              "standard",
              "Why do inorganic fertilisers act faster than manure?",
              text([
                "their nutrients are already in a form plants can take up quickly, while manure nutrients are released slowly as it decomposes",
                "chemical nutrients are readily available to plants",
              ]),
              "Nutrients are readily available",
              ["Compare nutrient release speed.", "Explain the difference."],
            ),
            bq({
              key: "ag4b-fert-16",
              difficulty: "standard",
              prompt:
                "A farmer wants to improve his poor soil. Give two ways he can do this using organic matter.",
              answer: text([
                "add well-rotted manure; make and apply compost",
                "apply farmyard manure or compost to add humus and nutrients",
              ]),
              finalAnswer: "Manure or compost",
              steps: [
                ["First way", "e.g. apply rotted manure.", "M1"],
                ["Second way", "e.g. make and use compost.", "A1"],
              ],
            }),
            q1(
              "ag4b-fert-17",
              "foundation",
              "Why should farmers wash their hands after handling fertilisers?",
              text([
                "fertilisers are chemicals that can irritate skin or be harmful if touched or eaten",
                "some fertilisers are toxic or irritant",
              ]),
              "Fertilisers can irritate or harm",
              ["Safety after chemical handling.", "Explain the precaution."],
            ),
            q1(
              "ag4b-fert-19",
              "standard",
              "A farmer applies manure directly against plant stems. What problem could this cause?",
              text([
                "fresh or concentrated manure can burn the stems and roots; it should be mixed into soil away from stems",
                "direct contact can burn plants; spread and mix it in soil",
              ]),
              "It can burn stems and roots",
              ["Manure must be placed carefully.", "Predict the problem."],
            ),
            q1(
              "ag4b-fert-20",
              "advanced",
              "Compare using manure and urea on a maize shamba, giving one advantage of each.",
              text([
                "manure improves soil structure and adds humus long-term; urea acts quickly to green the crop",
                "manure builds soil; urea gives quick nitrogen",
              ]),
              "Manure builds soil; urea acts fast",
              [
                "Weigh long-term soil health vs quick feeding.",
                "Compare the two.",
              ],
            ),
            q1(
              "ag4b-fert-21",
              "advanced",
              "A farmer notices his vegetable leaves are yellowing and growth is stunted. Suggest two possible nutrient problems and solutions.",
              text([
                "nitrogen deficiency causes yellowing; apply manure or nitrogen fertiliser; phosphorus deficiency stunts growth; use NPK or compost",
                "lack of nitrogen or other nutrients; apply suitable fertiliser",
              ]),
              "Nitrogen or phosphorus deficiency; apply fertiliser",
              ["Match symptoms to nutrients.", "Diagnose and treat."],
            ),
            q1(
              "ag4b-fert-22",
              "advanced",
              "Explain why a farmer should not apply inorganic fertiliser during heavy rain.",
              text([
                "rain washes the fertiliser away before plants use it, wasting money and polluting water sources",
                "runoff loses the fertiliser and can contaminate rivers",
              ]),
              "Rain washes fertiliser away and pollutes water",
              ["Timing affects fertiliser efficiency.", "Explain the risk."],
            ),
            bq({
              key: "ag4b-fert-23",
              difficulty: "advanced",
              prompt:
                "A farmer with only a few goats wants to keep his soil fertile cheaply. Suggest two methods using resources he already has and explain each.",
              answer: text([
                "collect goat dung as manure for the shamba; grow legume crops and plough them in as green manure",
                "use animal waste for manure and green manure crops for free fertility",
              ]),
              finalAnswer: "Goat manure and green manure crops",
              steps: [
                ["First method", "Use goat dung as manure.", "M1"],
                ["Second method", "Grow and plough in legume green manure.", "A1"],
              ],
            }),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "weeds-pests-and-diseases",
          title: "Weeds, pests and diseases",
          summary:
            "Identify weeds, insect pests, diseases and animal pests on the farm and explain how each is controlled.",
          lesson: {
            objectives: [
              "Define weeds, pests and diseases",
              "Give examples of each",
              "Describe control methods for each",
            ],
            explanation: [
              "A weed is any unwanted plant growing in the crop field or garden. Weeds compete with crops for water, light and nutrients, and some like striga or witchweed actually attack crop roots. Common Kenyan weeds include sorghum grass, oxalis and black jack.",
              "Pests are living things that damage crops or animals. Insect pests include aphids (tiny sap-sucking insects), stalk borers (larvae that bore into maize stems) and armyworms (caterpillars that eat leaves). Rodents like rats eat stored grain and young plants, while birds and monkeys can destroy crops.",
              "Diseases are caused by germs — fungi, bacteria or viruses — and often show as spots, wilting, rotting or stunted growth. Examples include maize lethal necrosis disease and early blight on tomatoes. Using disease-free seeds, crop rotation and removing infected plants help control diseases.",
              "Control methods differ for each problem. Weeds are controlled by hand weeding, slashing, mulching or herbicides. Insect pests are controlled by spraying insecticides at the right time, using traps, or encouraging natural enemies like ladybirds. Diseases are controlled by resistant varieties, hygiene and fungicides. Animal pests are controlled by fences, traps and scare devices.",
            ],
            keyFacts: [
              {
                title: "Weed",
                statement:
                  "An unwanted plant that competes with crops for resources.",
              },
              {
                title: "Insect pests",
                statement:
                  "Aphids, stalk borers, armyworms damage leaves and stems.",
              },
              {
                title: "Disease",
                statement:
                  "Caused by germs; shows as spots, wilting or rot.",
              },
              {
                title: "Control",
                statement:
                  "Weeding, spraying, resistant seeds, fences and traps.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's maize plants have holes bored into their stems and the plants are falling over. What pest is this and what should he do?",
              steps: [
                "Holes in maize stems with lodging indicate stalk borer.",
                "Spray with the right insecticide early and remove badly attacked plants.",
              ],
              answer:
                "Stalk borer; spray insecticide early and destroy attacked plants",
            },
            commonMistakes: [
              "Thinking all yellow leaves mean disease — they can also mean nutrient lack or drought",
              "Spraying pesticides without following safety instructions or waiting periods",
              "Ignoring weeds until they seed, which spreads them further",
            ],
            realLifeLink:
              "Kenyan maize farmers check their crops weekly for armyworms and stalk borers, especially in the rainy season when pests multiply fast.",
            diagrams: [pestTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weed",
              statement:
                "An unwanted plant growing with the crop that competes for resources.",
            },
            {
              kind: "definition",
              title: "Pest and disease",
              statement:
                "A pest damages crops or animals; a disease is caused by germs.",
            },
            {
              kind: "principle",
              title: "Integrated control",
              statement:
                "Combine cultural, chemical and physical methods to control farm problems.",
            },
          ],
          questions: [
            q1(
              "ag4b-pest-01",
              "foundation",
              "What is a weed?",
              mcq(
                [
                  "A useful crop plant",
                  "An unwanted plant growing with the crop",
                  "A farm tool",
                  "A type of fertiliser",
                ],
                1,
              ),
              "An unwanted plant growing with the crop",
              ["Weeds compete with crops.", "Recall the definition."],
            ),
            q1(
              "ag4b-pest-02",
              "foundation",
              "Which of the following is an insect pest of maize?",
              mcq(["Oxalis", "Stalk borer", "NPK", "Compost"], 1),
              "Stalk borer",
              ["Stalk borer is a maize pest.", "Identify the pest."],
            ),
            q1(
              "ag4b-pest-04",
              "foundation",
              "What causes plant diseases like blight and wilting?",
              mcq(
                ["Too much rain only",
                 "Germs such as fungi, bacteria or viruses",
                 "Too many worms",
                 "Strong sunlight"],
                1,
              ),
              "Germs such as fungi, bacteria or viruses",
              ["Diseases are caused by germs.", "Name the cause."],
            ),
            q1(
              "ag4b-pest-05",
              "foundation",
              "What is the simplest way to control weeds in a small garden?",
              mcq(["Burning the garden", "Hand weeding", "Flooding", "Ignoring them"], 1),
              "Hand weeding",
              ["Hand weeding removes weeds physically.", "Name the method."],
            ),
            q1(
              "ag4b-pest-06",
              "foundation",
              "Which animal pest eats stored maize grain?",
              mcq(["Aphid", "Rat", "Ladybird", "Earthworm"], 1),
              "Rat",
              ["Rats damage stored grain.", "Identify the pest."],
            ),
            bq({
              key: "ag4b-pest-07",
              difficulty: "standard",
              prompt:
                "Name two ways weeds harm crops on the farm.",
              answer: text([
                "weeds compete for water, light and nutrients; some weeds like striga attack crop roots",
                "they steal resources and some are parasitic",
              ]),
              finalAnswer: "Competition for resources and parasitic attack",
              steps: [
                ["First harm", "Compete for water, light and nutrients.", "B1"],
                ["Second harm", "e.g. striga attacks roots.", "B1"],
              ],
            }),
            q1(
              "ag4b-pest-08",
              "standard",
              "How are stalk borers controlled on maize farms?",
              text([
                "spray the crop with insecticide early before larvae bore deep; remove and destroy attacked plants",
                "early insecticide spraying and destroying infected plants",
              ]),
              "Early spraying and destroying attacked plants",
              ["Timing matters for borer control.", "Describe control."],
            ),
            q1(
              "ag4b-pest-09",
              "standard",
              "What is crop rotation and how does it help control pests and diseases?",
              text([
                "growing different crops each season; pests and diseases that attack one crop cannot survive on the next",
                "rotation breaks pest and disease cycles",
              ]),
              "It breaks pest and disease cycles",
              ["Rotation disrupts pest lifecycles.", "Explain the benefit."],
            ),
            q1(
              "ag4b-pest-10",
              "foundation",
              "Which of the following is a disease symptom in plants?",
              mcq(
                ["Deep green healthy leaves", "Spots, wilting and rotting", "Tall stems", "Sweet smell"],
                1,
              ),
              "Spots, wilting and rotting",
              ["Diseases show as spots, wilting or rot.", "Identify symptoms."],
            ),
            q1(
              "ag4b-pest-11",
              "foundation",
              "Why is it important to follow the waiting period after spraying pesticide?",
              text([
                "the waiting period lets the chemical break down so harvested crops are safe to eat",
                "it ensures pesticide residues are safe before harvest",
              ]),
              "So harvested crops are safe to eat",
              ["Safety interval protects consumers.", "Explain the rule."],
            ),
            q1(
              "ag4b-pest-12",
              "standard",
              "Give two ways of controlling animal pests like rats and monkeys on a farm.",
              text([
                "use fences to keep animals out; use traps or scare devices",
                "fencing and traps control animal pests",
              ]),
              "Fences and traps",
              ["Physical barriers and traps work.", "List controls."],
            ),
            q1(
              "ag4b-pest-13",
              "standard",
              "A farmer's tomato plants have yellow spots on leaves and fruits are rotting. What is the likely problem and what should he do?",
              text([
                "a fungal disease like early blight; remove infected parts, spray fungicide and avoid overhead watering",
                "fungal disease; spray and improve hygiene",
              ]),
              "Fungal disease; spray fungicide and remove infected parts",
              ["Spotty leaves and rot suggest disease.", "Diagnose and treat."],
            ),
            q1(
              "ag4b-pest-15",
              "standard",
              "Why should weeds be removed before they produce seeds?",
              text([
                "seeds spread to other parts of the field and next season, making the weed problem worse",
                "removing weeds early prevents seed spread",
              ]),
              "To prevent seed spread",
              ["Weeds spread by seed.", "Explain timing."],
            ),
            bq({
              key: "ag4b-pest-16",
              difficulty: "standard",
              prompt:
                "Describe two ways a farmer can control weeds without using chemicals.",
              answer: text([
                "hand weeding and mulching with dry grass or leaves",
                "slashing and mulching also control weeds without chemicals",
              ]),
              finalAnswer: "Hand weeding and mulching",
              steps: [
                ["First method", "Hand weeding removes weeds physically.", "M1"],
                ["Second method", "Mulching blocks weed growth.", "A1"],
              ],
            }),
            q1(
              "ag4b-pest-18",
              "standard",
              "Why do aphids damage crops?",
              text([
                "they suck sap from leaves and stems, weakening the plant and spreading viruses",
                "aphids feed on plant sap and transmit diseases",
              ]),
              "They suck sap and spread viruses",
              ["Sap-sucking weakens plants.", "Explain the damage."],
            ),
            q1(
              "ag4b-pest-19",
              "standard",
              "A farmer sees armyworms eating maize leaves at night. Suggest two control measures.",
              text([
                "spray with suitable insecticide and hand-pick or use traps; also encourage natural enemies",
                "insecticide spray and manual removal or traps",
              ]),
              "Insecticide spray and manual removal/traps",
              ["Chemical and physical methods combine.", "Suggest controls."],
            ),
            q1(
              "ag4b-pest-20",
              "advanced",
              "A farmer sprays his maize with insecticide every week 'just in case'. Explain two problems with this practice.",
              text([
                "it wastes money and can kill beneficial insects; pests may become resistant to the chemical",
                "overuse wastes money, harms beneficial insects and causes resistance",
              ]),
              "Wasted money, killed beneficials and resistance",
              ["Evaluate over-spraying.", "List the risks."],
            ),
            q1(
              "ag4b-pest-21",
              "advanced",
              "Explain why a disease outbreak is worse in a poorly maintained farm than a clean one.",
              text([
                "dirty farms harbour germs and pests; poor hygiene lets diseases spread quickly among crowded, stressed plants",
                "poor hygiene spreads disease faster",
              ]),
              "Poor hygiene spreads disease faster",
              ["Link farm condition to disease spread.", "Compare farms."],
            ),
            q1(
              "ag4b-pest-22",
              "advanced",
              "Suggest three cultural methods (non-chemical) a farmer can use to reduce weeds and pests.",
              text([
                "crop rotation, intercropping and proper spacing; also timely weeding and removing crop remains",
                "rotation, intercropping and good spacing reduce problems",
              ]),
              "e.g. rotation, intercropping and good spacing",
              ["Cultural methods prevent problems.", "List practices."],
            ),
            bq({
              key: "ag4b-pest-23",
              difficulty: "advanced",
              prompt:
                "A farmer's cabbages are attacked by aphids and the leaves are yellowing. Describe a sensible plan to control the problem safely.",
              answer: text([
                "identify aphids, spray with a suitable insecticide following label instructions, observe the waiting period before harvest, and encourage natural enemies",
                "spray correctly, wait before harvest and protect beneficial insects",
              ]),
              finalAnswer: "Spray correctly, observe waiting period, protect beneficials",
              steps: [
                ["Identify and treat", "Confirm aphids and spray insecticide.", "M1"],
                ["Safe harvest", "Observe waiting period and protect beneficials.", "A1"],
              ],
            }),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "dairy-and-goat-rearing",
          title: "Keeping dairy cattle and goats",
          summary:
            "Describe the basic needs of dairy cattle and goats and explain simple care practices for each.",
          lesson: {
            objectives: [
              "Name the basic needs of dairy cattle and goats",
              "Describe how milk is obtained from dairy cows",
              "Explain housing and feeding for goats",
            ],
            explanation: [
              "Dairy cattle are cows kept for milk. Common breeds in Kenya include Friesian (high milk yield but needs good feed), Jersey (rich milk, smaller) and Ayrshire. Crossbreeds of local and exotic cattle are popular because they combine hardiness with good milk production.",
              "Dairy cattle need five main things: good feed, clean water, a clean shelter, protection from disease and proper milking hygiene. They should be fed good pasture or hay plus concentrates like dairy meal. Milk is obtained by milking the cow twice a day — early morning and evening — into a clean container. The milk should be cooled or delivered to a dairy quickly.",
              "Disease control is important. Cows should be vaccinated on schedule, dewormed regularly and kept clean. Mastitis — infection of the udder — causes milk to drop and must be treated early. Ticks and flies spread diseases, so dipping and spraying help.",
              "Goats are kept for meat, milk and skin. They are hardy animals that eat a wide range of feeds including browse (leaves of trees and shrubs), grass and crop remains. Goats need shelter from rain and predators, clean water, and protection from diseases like caprine pleuropneumonia. Does (female goats) give birth to kids, and males are called bucks or rams for sheep.",
            ],
            keyFacts: [
              {
                title: "Dairy breeds",
                statement:
                  "Friesian, Jersey and Ayrshire; crosses are common.",
              },
              {
                title: "Cattle needs",
                statement:
                  "Good feed, clean water, clean shelter, disease control and milking hygiene.",
              },
              {
                title: "Milking",
                statement:
                  "Milk cows twice a day; keep milk clean and cool.",
              },
              {
                title: "Goat needs",
                statement:
                  "Browse, water, shelter and protection from disease and predators.",
              },
              {
                title: "Mastitis",
                statement:
                  "Udder infection that reduces milk; treat early.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's cow gives less milk than before and her udder is swollen and painful. What is the likely problem and what should he do?",
              steps: [
                "Swollen painful udder with reduced milk suggests mastitis.",
                "Separate the cow, keep the udder clean, call a vet for treatment and discard abnormal milk.",
              ],
              answer:
                "Mastitis; isolate, clean and treat the cow, discard abnormal milk",
            },
            commonMistakes: [
              "Milking with dirty hands or containers which spreads mastitis",
              "Overfeeding concentrates and forgetting pasture or water",
              "Letting goats roam into neighbours' crops, causing disputes",
            ],
            realLifeLink:
              "Many Kenyan families keep a dairy cow or a few goats; morning and evening milking is a daily routine and the milk is sold to neighbours or a dairy.",
            diagrams: [livestockTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Dairy cattle",
              statement:
                "Cows kept mainly for milk production.",
            },
            {
              kind: "property",
              title: "Animal needs",
              statement:
                "Animals need feed, water, shelter, protection and health care.",
            },
            {
              kind: "principle",
              title: "Hygiene in milking",
              statement:
                "Clean hands, clean containers and clean udder prevent mastitis.",
            },
          ],
          questions: [
            q1(
              "ag4b-dairy-01",
              "foundation",
              "What is dairy cattle?",
              mcq(
                [
                  "Cows kept for milk",
                  "Goats kept for meat only",
                  "Chickens kept for eggs",
                  "Pigs kept for manure",
                ],
                0,
              ),
              "Cows kept for milk",
              ["Dairy cattle give milk.", "Recall the term."],
            ),
            q1(
              "ag4b-dairy-02",
              "foundation",
              "Which breed of dairy cow is known for very high milk yield?",
              mcq(["Jersey", "Friesian", "Local zebu only", "Goat"], 1),
              "Friesian",
              ["Friesians give high yields.", "Name the breed."],
            ),
            q1(
              "ag4b-dairy-04",
              "foundation",
              "How many times a day should a dairy cow normally be milked?",
              mcq(["Once", "Twice", "Five times", "Never"], 1),
              "Twice",
              ["Cows are milked morning and evening.", "Recall the routine."],
            ),
            q1(
              "ag4b-dairy-05",
              "foundation",
              "What is mastitis?",
              mcq(
                [
                  "A disease of the legs",
                  "An infection of the udder that reduces milk",
                  "A type of feed",
                  "A milking machine",
                ],
                1,
              ),
              "An infection of the udder that reduces milk",
              ["Mastitis affects the udder.", "Define the disease."],
            ),
            q1(
              "ag4b-dairy-06",
              "foundation",
              "What do goats mainly eat besides grass?",
              mcq(
                ["Only meat", "Browse such as leaves of trees and shrubs", "Only milk", "Plastic"],
                1,
              ),
              "Browse such as leaves of trees and shrubs",
              ["Goats eat browse.", "Name their feed."],
            ),
            bq({
              key: "ag4b-dairy-07",
              difficulty: "standard",
              prompt:
                "Name three products obtained from keeping goats.",
              answer: text([
                "meat, milk and skin",
                "meat, milk and manure",
              ]),
              finalAnswer: "Meat, milk and skin",
              steps: [
                ["First product", "e.g. meat.", "B1"],
                ["Second product", "e.g. milk.", "B1"],
                ["Third product", "e.g. skin or manure.", "B1"],
              ],
            }),
            q1(
              "ag4b-dairy-08",
              "foundation",
              "Why should milk be kept clean and cool after milking?",
              text([
                "dirty or warm milk grows germs quickly and spoils; clean cool milk stays safe",
                "cleanliness and cooling prevent milk spoilage",
              ]),
              "To prevent spoilage and germs",
              ["Milk hygiene keeps milk safe.", "Explain the reason."],
            ),
            q1(
              "ag4b-dairy-09",
              "standard",
              "What should a farmer do if he notices milk from one quarter of the udder is clotted or bloody?",
              text([
                "do not sell that milk; clean the udder, call a vet and treat the cow for mastitis",
                "discard abnormal milk and treat the cow",
              ]),
              "Discard it and treat the cow",
              ["Abnormal milk signals mastitis.", "State the action."],
            ),
            q1(
              "ag4b-dairy-10",
              "standard",
              "Why are crossbred dairy cattle popular with Kenyan farmers?",
              text([
                "they combine the hardiness of local cattle with the higher milk yield of exotic breeds",
                "crosses are hardy and productive",
              ]),
              "They combine hardiness and milk yield",
              ["Crossbreeding gives best of both.", "Explain the choice."],
            ),
            q1(
              "ag4b-dairy-11",
              "standard",
              "What is deworming and why is it done for cattle and goats?",
              text([
                "giving medicine to remove internal worms; worms weaken animals and reduce milk or growth",
                "deworming removes parasites that harm animals",
              ]),
              "Removing worms that weaken animals",
              ["Worms reduce productivity.", "Explain deworming."],
            ),
            q1(
              "ag4b-dairy-12",
              "foundation",
              "Which of the following is a sign of a healthy dairy cow?",
              mcq(
                [
                  "Swollen udder and fever",
                  "Bright eyes, good appetite and steady milk",
                  "Limping and coughing",
                  "Refusing to eat",
                ],
                1,
              ),
              "Bright eyes, good appetite and steady milk",
              ["Healthy cows are active and producing.", "Identify health signs."],
            ),
            q1(
              "ag4b-dairy-13",
              "standard",
              "Why do dairy cows need concentrates like dairy meal?",
              text([
                "concentrates supply extra nutrients needed for high milk production that pasture alone may not provide",
                "high milk yield needs concentrated feed",
              ]),
              "For extra nutrients for milk production",
              ["Milk production needs rich feed.", "Explain concentrates."],
            ),
            q1(
              "ag4b-dairy-15",
              "foundation",
              "What is a kid?",
              mcq(
                ["A baby goat", "A baby cow", "A sheep", "A chicken"],
                0,
              ),
              "A baby goat",
              ["Kids are young goats.", "Recall the term."],
            ),
            bq({
              key: "ag4b-dairy-16",
              difficulty: "standard",
              prompt:
                "Describe two hygiene rules a farmer must follow when milking a cow.",
              answer: text([
                "wash hands and udder before milking; use clean containers and strip-test milk",
                "clean hands, clean udder and clean buckets prevent mastitis",
              ]),
              finalAnswer: "Clean hands, udder and containers",
              steps: [
                ["First rule", "Wash hands and clean the udder.", "M1"],
                ["Second rule", "Use clean containers; check milk.", "A1"],
              ],
            }),
            q1(
              "ag4b-dairy-17",
              "standard",
              "Why should a sick cow be separated from the rest of the herd?",
              text([
                "to stop disease spreading to healthy animals and to allow treatment",
                "isolation prevents disease transmission",
              ]),
              "To stop disease spreading",
              ["Sick animals need isolation.", "Explain separation."],
            ),
            q1(
              "ag4b-dairy-19",
              "standard",
              "A farmer's goats keep escaping and eating neighbours' crops. Give two solutions.",
              text([
                "build a strong fence and supervise them or tether them when unattended",
                "fence the goats and supervise or tether them",
              ]),
              "Fence and supervise or tether them",
              ["Containment solves crop damage.", "Suggest solutions."],
            ),
            q1(
              "ag4b-dairy-20",
              "advanced",
              "A farmer buys an exotic Friesian cow but feeds her only grass. Predict two problems and suggest solutions.",
              text([
                "high-yield cows need good feed; grass alone gives low milk — add concentrates and hay",
                "poor feed lowers milk yield; supplement with concentrates",
              ]),
              "Low milk from poor feed; add concentrates",
              ["Match feed to breed needs.", "Predict and solve."],
            ),
            q1(
              "ag4b-dairy-21",
              "advanced",
              "Explain why vaccinating and deworming cattle on schedule is better than treating animals only when they look sick.",
              text([
                "vaccines prevent disease before it starts and deworming stops production losses; treating sick animals is costly and some diseases cannot be cured",
                "prevention is cheaper and more effective than cure",
              ]),
              "Prevention is cheaper and more effective",
              ["Compare preventive vs curative care.", "Evaluate the approach."],
            ),
            bq({
              key: "ag4b-dairy-23",
              difficulty: "advanced",
              prompt:
                "A farmer notices one cow's milk has dropped sharply and her udder is hot. Outline three steps he should take.",
              answer: text([
                "separate the cow, clean the udder and call a vet for mastitis treatment; discard abnormal milk",
                "isolate, treat and discard bad milk",
              ]),
              finalAnswer: "Isolate, treat and discard abnormal milk",
              steps: [
                ["Isolate and treat", "Separate cow and call a vet.", "M1"],
                ["Manage milk", "Discard abnormal milk; prevent spread.", "A1"],
              ],
            }),
            q1(
              "ag4b-dairy-24",
              "advanced",
              "Compare keeping dairy cattle and goats for a poor farmer with little land. Give one advantage of each.",
              text([
                "goats need less feed and land and are hardier; dairy cattle give more milk per animal but need more feed and care",
                "goats are cheaper and hardier; cattle produce more milk",
              ]),
              "Goats are hardier and cheaper; cattle give more milk",
              ["Match animal to resources.", "Compare enterprises."],
            ),
          ],
        }),
      ],
    },
  ],
};
