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

/* KICD Grade 6 Agriculture (Upper Primary) — second expansion strand.
 * Covers crop production: soil types and land, land preparation and planting,
 * crop care and harvesting, plus farm tools, farm power and farm records.
 * Question keys are prefixed "ag6b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const soilTable = table(
  ["Soil type", "Feel", "Main feature", "Best crops"],
  [
    [
      "Clay",
      "Sticky when wet",
      "Holds water and nutrients",
      "Rice, vegetables",
    ],
    [
      "Sandy",
      "Grains fall apart",
      "Drains fast, low nutrients",
      "Groundnuts, cassava",
    ],
    [
      "Loam",
      "Soft and crumbly",
      "Balanced air, water and nutrients",
      "Maize, beans, coffee",
    ],
    ["Laterite", "Red and hard", "Iron-rich, drains well", "Tea, cassava"],
  ],
  "Common soil types in Kenya and their uses",
);

const plantingFlow = flow(
  "Steps in preparing land and planting a crop",
  [
    ["Clear the land", "Remove weeds, stumps and stones."],
    ["Plough and harrow", "Break the soil and level it."],
    ["Apply manure", "Add manure or fertiliser for nutrients."],
    ["Plant seeds", "Sow seeds at the right depth and spacing."],
    ["Water and cover", "Water the seeds and cover with mulch."],
  ],
  { caption: "Good land preparation gives crops a strong start." },
);

const cropStagesFlow = flow(
  "Stages in growing a crop like maize",
  [
    ["Planting", "Sow seed at the right depth and spacing."],
    ["Germination", "Seed sprouts and young plant appears."],
    ["Vegetative growth", "Leaves and stems grow fast."],
    ["Flowering", "Plants flower before forming fruit or grain."],
    ["Harvesting", "Collect crop when mature and dry."],
  ],
  { caption: "Crops pass through these stages from seed to harvest." },
);

const toolTable = table(
  ["Tool", "Use", "Care"],
  [
    ["Jembe", "Digging, weeding, planting", "Clean and oil the blade"],
    ["Panga", "Cutting weeds, clearing bushes", "Sharpen the blade"],
    ["Spade", "Digging holes and trenches", "Keep the handle tight"],
    ["Rake", "Leveelling and gathering leaves", "Store dry to avoid rust"],
    ["Watering can", "Watering seedlings and vegetables", "Wash after use"],
    [
      "Sprayer",
      "Applying pesticides and fertiliser spray",
      "Rinse after each use",
    ],
  ],
  "Common farm tools, their uses and care",
);

const powerTable = table(
  ["Source of power", "Example", "Best for"],
  [
    ["Human", "Hands, hoe, watering can", "Small plots, garden work"],
    [
      "Animal",
      "Oxen, donkey, tractor pulled by animals",
      "Ploughing, transport, planting",
    ],
    ["Mechanical", "Tractor, water pump, thresher", "Large farms, fast work"],
  ],
  "Sources of farm power",
);

const recordTable = table(
  ["Record", "What it shows"],
  [
    ["Income", "Money earned from selling produce"],
    ["Expenses", "Money spent on seeds, fertiliser, labour"],
    ["Profit", "Income minus expenses"],
    ["Stock", "Seeds, fertiliser and supplies remaining"],
  ],
  "What farmers record on the farm",
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Production, Tools and Farm Records                    */
/* ------------------------------------------------------------------ */

export const agriculture6ExpandB: StrandSeed = {
  slug: "crop-production-tools-and-records",
  title: "Crop Production, Farm Tools and Records",
  subStrands: [
    {
      slug: "crop-production",
      title: "Crop Production",
      description:
        "Identify soil types, prepare land, plant crops and care for them until harvest.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "soil-types-and-land",
          title: "Soil types and choosing land for farming",
          summary:
            "Identify the main soil types in Kenya, their properties and the crops each suits.",
          lesson: {
            objectives: [
              "Name the main soil types in Kenya",
              "Describe the properties of each soil type",
              "Explain how soil type affects crop choice and land selection",
            ],
            explanation: [
              "Soil is the top layer of the earth where plants grow. It is made of weathered rock, humus, water, air and living organisms. Different soils have different textures — clay is sticky, sandy soil feels gritty and loam is soft and crumbly.",
              "Clay soil holds water and nutrients well, so it suits rice and vegetables, but it becomes waterlogged in heavy rain and is hard to work when wet. Sandy soil drains fast but loses nutrients easily, so it suits drought-tolerant crops like groundnuts and cassava. Loam is the best farming soil — it balances air, water and nutrients and suits most crops including maize, beans and coffee. Laterite is red, iron-rich soil common in western Kenya; it drains well and suits tea and cassava.",
              "Farmers choose land by testing the soil. They observe the colour, feel the texture and sometimes taste or smell it. Dark, crumbly soil rich in humus is usually fertile. The land should also have a gentle slope for drainage, be near a water source and not be waterlogged or rocky.",
              "Soil fertility can be tested with a soil test kit or by growing indicator plants. Crops like maize grow well in fertile soil, while weeds like striga signal poor soil. Adding manure and practising crop rotation improves soil fertility over time.",
            ],
            keyFacts: [
              {
                title: "Soil parts",
                statement:
                  "Soil contains weathered rock, humus, water, air and living organisms.",
              },
              {
                title: "Clay",
                statement:
                  "Sticky, holds water and nutrients; suits rice and vegetables.",
              },
              {
                title: "Loam",
                statement:
                  "Soft and crumbly, balanced; the best soil for most crops.",
              },
              {
                title: "Land choice",
                statement:
                  "Choose land that is fertile, well drained, near water and gently sloping.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Busia wants to grow rice but her land is sandy and dries quickly. What should she do?",
              steps: [
                "Sandy soil drains fast and does not hold water, which rice needs.",
                "She should choose a clay soil area or improve the soil with manure and organic matter.",
              ],
              answer:
                "Move to clay soil or improve the sandy soil with organic matter so it can hold water for rice",
            },
            commonMistakes: [
              "Thinking all soils are the same — texture and fertility differ greatly",
              "Choosing waterlogged land — crops rot when soil stays wet",
              "Thinking sandy soil is always bad — it suits groundnuts and cassava well",
            ],
            realLifeLink:
              "Kenyan tea is grown on laterite soils in Kericho, while rice paddies need clay soils that hold water in Mwea.",
            diagrams: [soilTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil",
              statement:
                "The top layer of earth where plants grow; made of rock particles, humus, water, air and organisms.",
            },
            {
              kind: "property",
              title: "Soil texture",
              statement:
                "Clay is sticky and holds water; sand is gritty and drains fast; loam is balanced.",
            },
            {
              kind: "principle",
              title: "Match crop to soil",
              statement:
                "Choose crops that suit the soil type; loam suits most crops, clay suits rice, sand suits groundnuts.",
            },
          ],
          questions: [
            q1(
              "ag6b-soil-01",
              "foundation",
              "What is soil?",
              mcq(
                [
                  "The top layer of earth where plants grow",
                  "A type of rock found underground",
                  "Water found in rivers",
                  "A farm tool used for digging",
                ],
                0,
              ),
              "The top layer of earth where plants grow",
              ["Soil is where plants grow.", "Define soil."],
            ),
            q1(
              "ag6b-soil-02",
              "foundation",
              "Which of the following is a soil type found in Kenya?",
              mcq(["Clay", "Marble", "Granite", "Quartz"], 0),
              "Clay",
              [
                "Clay, sandy, loam and laterite are soil types.",
                "Recall soil types.",
              ],
            ),
            q1(
              "ag6b-soil-03",
              "foundation",
              "How does sandy soil feel when dry?",
              mcq(
                [
                  "Sticky like glue",
                  "Gritty like grains of sand",
                  "Soft like sponge",
                  "Slimy like mud",
                ],
                1,
              ),
              "Gritty like grains of sand",
              ["Sandy soil is gritty.", "Recall soil texture."],
            ),
            q1(
              "ag6b-soil-04",
              "foundation",
              "Which soil type is considered the best for farming most crops?",
              mcq(["Clay", "Sandy", "Loam", "Laterite"], 2),
              "Loam",
              [
                "Loam balances air, water and nutrients.",
                "Identify best soil.",
              ],
            ),
            q1(
              "ag6b-soil-05",
              "foundation",
              "Which crop grows well in clay soil?",
              mcq(["Groundnuts", "Rice", "Cassava", "Millet only"], 1),
              "Rice",
              ["Clay holds water, which rice needs.", "Match crop to soil."],
            ),
            q1(
              "ag6b-soil-06",
              "foundation",
              "What gives soil its dark colour and fertility?",
              mcq(["Sand", "Humus", "Gravel", "Plastic"], 1),
              "Humus",
              ["Humus is decayed organic matter.", "Recall soil fertility."],
            ),
            q1(
              "ag6b-soil-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Tea", "Rice", "Beans", "Groundnuts"], 0),
              "Tea",
              ["Laterite suits tea.", "Read the table."],
              table(
                ["Soil type", "Best crops"],
                [
                  ["Clay", "Rice"],
                  ["Laterite", "?"],
                  ["Sandy", "Groundnuts"],
                ],
              ),
            ),
            q1(
              "ag6b-soil-08",
              "foundation",
              "Which of these is NOT a good feature when choosing farmland?",
              mcq(
                [
                  "Gentle slope for drainage",
                  "Near a water source",
                  "Fertile dark soil",
                  "Waterlogged and rocky land",
                ],
                3,
              ),
              "Waterlogged and rocky land",
              ["Waterlogged land is bad for crops.", "Evaluate land choice."],
            ),
            q1(
              "ag6b-soil-09",
              "standard",
              "Explain why loam soil is preferred for growing most crops.",
              text([
                "loam balances air, water and nutrients; it drains well but holds enough water for roots",
                "loam is soft, crumbly and fertile; most crops grow well in it",
              ]),
              "Loam balances air, water and nutrients for healthy growth",
              ["Loam has balanced properties.", "Explain soil preference."],
            ),
            q1(
              "ag6b-soil-10",
              "standard",
              "What is humus and why is it important in soil?",
              text([
                "humus is decayed organic matter; it adds nutrients and improves soil structure",
                "humus is dead plant and animal matter; it makes soil fertile",
              ]),
              "Decayed organic matter that adds nutrients and improves soil",
              ["Humus feeds the soil.", "Define humus."],
            ),
            q1(
              "ag6b-soil-11",
              "standard",
              "Why is clay soil unsuitable for crops during very heavy rain?",
              mcq(
                [
                  "It becomes waterlogged and plants may rot",
                  "It turns into sand",
                  "It loses all its colour",
                  "It becomes too acidic for any crop",
                ],
                0,
              ),
              "It becomes waterlogged and plants may rot",
              ["Clay holds too much water.", "Explain clay limitation."],
            ),
            q1(
              "ag6b-soil-12",
              "standard",
              "Which crops suit sandy soil and why?",
              mcq(
                [
                  "Rice and vegetables because sandy soil holds water",
                  "Groundnuts and cassava because they tolerate low water and nutrients",
                  "Tea and coffee because they need rich soil",
                  "Bananas because they need clay",
                ],
                1,
              ),
              "Groundnuts and cassava because they tolerate low water and nutrients",
              [
                "Sandy soil drains fast; drought crops suit it.",
                "Match crops to soil.",
              ],
            ),
            q1(
              "ag6b-soil-13",
              "standard",
              "Name two ways a farmer can test whether soil is fertile.",
              text([
                "use a soil test kit; observe dark crumbly soil rich in humus",
                "soil test; grow indicator plants; check for earthworms",
              ]),
              "e.g. soil test kit and observing dark crumbly humus-rich soil",
              ["Tests show fertility.", "List testing methods."],
            ),
            q1(
              "ag6b-soil-14",
              "standard",
              "What is laterite soil and where is it commonly found in Kenya?",
              text([
                "laterite is red iron-rich soil that drains well; common in western Kenya",
                "red soil rich in iron; found in the western highlands",
              ]),
              "Red iron-rich soil found mainly in western Kenya",
              ["Laterite is red and iron-rich.", "Describe laterite."],
            ),
            bq({
              key: "ag6b-soil-15",
              difficulty: "standard",
              prompt:
                "A farmer wants to grow vegetables but has sandy soil. Explain two problems he may face and suggest two solutions.",
              answer: text([
                "sandy soil drains fast and loses nutrients; add manure or compost and mulch to hold water and nutrients",
                "low water and nutrient retention; improve with organic matter and irrigation",
              ]),
              finalAnswer:
                "Sandy soil loses water and nutrients; add manure and mulch or irrigate",
              steps: [
                [
                  "Problems",
                  "Fast drainage loses water; low nutrient retention.",
                  "M1",
                ],
                [
                  "Solutions",
                  "Add manure/mulch and irrigate to hold water.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-soil-16",
              "standard",
              "Why should farmland have a gentle slope rather than being flat or very steep?",
              mcq(
                [
                  "Flat land floods and steep land erodes; gentle slope drains well",
                  "Gentle slope makes tractors move faster",
                  "Flat land is always better for all crops",
                  "Steep land holds more water",
                ],
                0,
              ),
              "Flat land floods and steep land erodes; gentle slope drains well",
              ["Slope affects drainage and erosion.", "Explain slope choice."],
            ),
            q1(
              "ag6b-soil-17",
              "standard",
              "Which of the following improves soil fertility?",
              mcq(
                [
                  "Burning all vegetation",
                  "Adding manure and crop rotation",
                  "Leaving land bare",
                  "Planting the same crop every year",
                ],
                1,
              ),
              "Adding manure and crop rotation",
              [
                "Manure and rotation feed the soil.",
                "Identify fertility practices.",
              ],
            ),
            bq({
              key: "ag6b-soil-18",
              difficulty: "advanced",
              prompt:
                "Compare clay and sandy soils in terms of water retention, nutrient holding and suitable crops.",
              answer: text([
                "clay holds water and nutrients well, suits rice and vegetables but waterlogs; sandy drains fast, low nutrients, suits groundnuts and cassava",
                "clay retains water and nutrients; sand drains and loses nutrients; different crops suit each",
              ]),
              finalAnswer:
                "Clay holds water/nutrients (rice); sand drains and loses nutrients (groundnuts)",
              steps: [
                [
                  "Clay",
                  "Holds water and nutrients; suits rice and vegetables.",
                  "M1",
                ],
                [
                  "Sandy",
                  "Drains fast, low nutrients; suits groundnuts and cassava.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-soil-19",
              "advanced",
              "Striga weed is common on a farm. What does this suggest about the soil, and what should the farmer do?",
              mcq(
                [
                  "The soil is very fertile; plant more maize",
                  "The soil may be poor; add manure and rotate with legumes",
                  "The soil has too much water; stop watering",
                  "The soil is too sandy; add only sand",
                ],
                1,
              ),
              "The soil may be poor; add manure and rotate with legumes",
              ["Striga signals poor soil.", "Interpret indicator plants."],
            ),
            bq({
              key: "ag6b-soil-20",
              difficulty: "advanced",
              prompt:
                "A farmer inherits land that is clay, flat and near a river but floods in the rainy season. Advise him on two improvements before planting.",
              answer: text([
                "build a simple drainage channel or raise beds so water does not waterlog the soil; clear weeds and add manure to improve fertility",
                "drain excess water and add organic matter to improve the clay soil",
              ]),
              finalAnswer:
                "Drain the waterlogged land and add manure to improve fertility",
              steps: [
                ["Problem", "Flat clay near river floods and waterlogs.", "M1"],
                [
                  "Improvements",
                  "Drainage channels/raised beds plus manure.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "land-preparation-and-planting",
          title: "Land preparation and planting",
          summary:
            "Describe how farmers clear, plough, plant and space seeds for a good crop.",
          lesson: {
            objectives: [
              "Describe the steps of land preparation",
              "Explain correct planting depth and spacing",
              "Identify common planting methods used in Kenya",
            ],
            explanation: [
              "Land preparation begins with clearing — removing weeds, stumps, stones and old crop remains. Next the land is ploughed to break the soil and bury weeds, then harrowed to level it. Manure or fertiliser is applied and mixed into the soil before planting.",
              "Planting methods include broadcasting (scattering seed by hand), drilling (dropping seed in rows at set spacing) and transplanting (moving seedlings from a nursery). Drilling and transplanting give better yields because plants are well spaced and easy to weed.",
              "Seeds must be planted at the right depth — small seeds like vegetables need shallow planting, while large seeds like beans and maize can go deeper. Correct spacing gives each plant room, light, water and nutrients. Crowded plants compete and yield less; too wide spacing wastes land.",
              "After planting, seeds need water to germinate. Mulching with dry grass or leaves keeps moisture, suppresses weeds and adds nutrients as it rots. Seedlings should be thinned so only the strongest plants remain.",
            ],
            keyFacts: [
              {
                title: "Clearing",
                statement: "Remove weeds, stumps and stones before ploughing.",
              },
              {
                title: "Ploughing",
                statement:
                  "Breaking and turning soil to bury weeds and loosen it for roots.",
              },
              {
                title: "Spacing",
                statement:
                  "Correct spacing stops competition and gives better yields.",
              },
              {
                title: "Mulching",
                statement:
                  "Covering soil with dry grass or leaves keeps moisture and kills weeds.",
              },
            ],
            workedExample: {
              problem:
                "A farmer broadcasts maize seed thickly over his field. The harvest is poor. Explain two reasons.",
              steps: [
                "Thick broadcasting crowds plants so they compete for light, water and nutrients.",
                "Many seeds are wasted and weeding is hard in a crowded stand.",
              ],
              answer:
                "Crowding causes competition and wastes seed; drilling at correct spacing would give better yields",
            },
            commonMistakes: [
              "Planting seeds too deep — small seeds cannot push through the soil",
              "Broadcasting thickly — plants crowd and yields drop",
              "Skipping manure — soil lacks nutrients for strong growth",
            ],
            realLifeLink:
              "Kenyan vegetable farmers start seedlings in nurseries and transplant them, while maize farmers drill seed in rows for easy weeding.",
            diagrams: [plantingFlow, cropStagesFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Land preparation",
              statement: "Clear, plough, harrow, apply manure, then plant.",
            },
            {
              kind: "property",
              title: "Correct spacing",
              statement:
                "Proper spacing reduces competition and increases yield.",
            },
            {
              kind: "definition",
              title: "Mulching",
              statement:
                "Covering soil with dry grass, leaves or other material to keep moisture and control weeds.",
            },
          ],
          questions: [
            q1(
              "ag6b-plant-01",
              "foundation",
              "What is the first step in preparing land for planting?",
              mcq(
                [
                  "Planting seeds",
                  "Clearing weeds and stones",
                  "Harvesting",
                  "Selling produce",
                ],
                1,
              ),
              "Clearing weeds and stones",
              ["Clearing removes obstacles first.", "Recall land prep steps."],
            ),
            q1(
              "ag6b-plant-02",
              "foundation",
              "What does ploughing do to the soil?",
              mcq(
                [
                  "Makes the soil harder",
                  "Breaks and loosens the soil and buries weeds",
                  "Removes all the humus",
                  "Turns soil into dust",
                ],
                1,
              ),
              "Breaks and loosens the soil and buries weeds",
              ["Ploughing loosens soil.", "Explain ploughing."],
            ),
            q1(
              "ag6b-plant-03",
              "foundation",
              "Which planting method means scattering seed by hand over the field?",
              mcq(["Drilling", "Broadcasting", "Transplanting", "Thinning"], 1),
              "Broadcasting",
              ["Broadcasting is scattering seed.", "Name planting method."],
            ),
            q1(
              "ag6b-plant-04",
              "foundation",
              "What is mulching?",
              mcq(
                [
                  "Removing all weeds by hand",
                  "Covering soil with dry grass or leaves to keep moisture",
                  "Spraying crops with water",
                  "Ploughing the field deeply",
                ],
                1,
              ),
              "Covering soil with dry grass or leaves to keep moisture",
              ["Mulch covers the soil.", "Define mulching."],
            ),
            q1(
              "ag6b-plant-05",
              "foundation",
              "Why must small seeds be planted shallowly?",
              mcq(
                [
                  "They cannot push through deep soil to germinate",
                  "They need more sunlight",
                  "Deep soil is too hot for them",
                  "They have no roots",
                ],
                0,
              ),
              "They cannot push through deep soil to germinate",
              ["Small seeds need shallow planting.", "Explain planting depth."],
            ),
            q1(
              "ag6b-plant-06",
              "foundation",
              "Study the flow. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Water the seeds",
                  "Harvest the crop",
                  "Sell the produce",
                  "Burn the field",
                ],
                0,
              ),
              "Water the seeds",
              ["After planting, water helps germination.", "Read the flow."],
              flow("After planting", [
                ["Plant seeds", "Sow at right depth and spacing."],
                ["Germination", "Seed sprouts with water and warmth."],
                ["Next step", "?"],
              ]),
            ),
            q1(
              "ag6b-plant-07",
              "foundation",
              "Which of these is a benefit of correct plant spacing?",
              mcq(
                [
                  "Plants compete less and yield more",
                  "Plants get less water",
                  "Weeds grow faster",
                  "Harvesting takes longer",
                ],
                0,
              ),
              "Plants compete less and yield more",
              ["Spacing reduces competition.", "Explain spacing."],
            ),
            q1(
              "ag6b-plant-08",
              "foundation",
              "What is transplanting?",
              mcq(
                [
                  "Moving seedlings from a nursery to the field",
                  "Digging up mature crops",
                  "Selling seedlings to neighbours",
                  "Burning old plants",
                ],
                0,
              ),
              "Moving seedlings from a nursery to the field",
              ["Transplanting moves seedlings.", "Define transplanting."],
            ),
            q1(
              "ag6b-plant-09",
              "standard",
              "List the steps of land preparation in the correct order.",
              text([
                "clear land, plough, harrow, apply manure, plant seeds",
                "clearing, ploughing, harrowing, manuring, planting",
              ]),
              "Clear, plough, harrow, apply manure, plant",
              ["Order matters in land prep.", "Sequence the steps."],
            ),
            q1(
              "ag6b-plant-10",
              "standard",
              "Why is harrowing done after ploughing?",
              mcq(
                [
                  "To bury all the seeds deeper",
                  "To level the soil and break large clods",
                  "To remove stones from the field",
                  "To water the field",
                ],
                1,
              ),
              "To level the soil and break large clods",
              ["Harrowing levels soil.", "Explain harrowing."],
            ),
            q1(
              "ag6b-plant-11",
              "standard",
              "What is the advantage of drilling seed over broadcasting?",
              mcq(
                [
                  "It uses less seed",
                  "It gives even spacing, saves seed and makes weeding easy",
                  "It needs no water",
                  "It grows bigger weeds",
                ],
                1,
              ),
              "It gives even spacing, saves seed and makes weeding easy",
              ["Drilling gives better spacing.", "Compare planting methods."],
            ),
            q1(
              "ag6b-plant-12",
              "standard",
              "Why do farmers thin seedlings after germination?",
              mcq(
                [
                  "To remove weak plants so strong ones have room",
                  "To make the field look tidy",
                  "To add more seeds",
                  "To stop the plants flowering",
                ],
                0,
              ),
              "To remove weak plants so strong ones have room",
              ["Thinning reduces competition.", "Explain thinning."],
            ),
            q1(
              "ag6b-plant-13",
              "standard",
              "Give two benefits of mulching a newly planted field.",
              text([
                "mulch keeps soil moist and suppresses weeds",
                "conserves water and controls weeds; adds nutrients as it decomposes",
              ]),
              "Keeps moisture and suppresses weeds",
              ["Mulch helps young plants.", "List benefits."],
            ),
            q1(
              "ag6b-plant-14",
              "standard",
              "Why should manure be mixed into the soil before planting?",
              mcq(
                [
                  "It makes the soil harder",
                  "It adds nutrients and improves soil structure",
                  "It kills all seeds",
                  "It prevents rain",
                ],
                1,
              ),
              "It adds nutrients and improves soil structure",
              ["Manure feeds the soil.", "Explain manure use."],
            ),
            bq({
              key: "ag6b-plant-15",
              difficulty: "standard",
              prompt:
                "A farmer plants maize seeds very close together. Explain two problems this will cause and one solution.",
              answer: text([
                "plants will compete for light, water and nutrients and yields will drop; thin seedlings to correct spacing",
                "crowding reduces yield; thin to proper spacing",
              ]),
              finalAnswer:
                "Crowding causes competition and low yield; thin the seedlings",
              steps: [
                [
                  "Problems",
                  "Competition for light, water, nutrients; low yield.",
                  "M1",
                ],
                ["Solution", "Thin seedlings to correct spacing.", "A1"],
              ],
            }),
            q1(
              "ag6b-plant-16",
              "standard",
              "What is the correct order of crop growth stages?",
              mcq(
                [
                  "Harvesting, flowering, planting, germination",
                  "Planting, germination, vegetative growth, flowering, harvesting",
                  "Germination, harvesting, planting, flowering",
                  "Flowering, planting, harvesting, germination",
                ],
                1,
              ),
              "Planting, germination, vegetative growth, flowering, harvesting",
              ["Crop goes from seed to harvest.", "Order the stages."],
            ),
            q1(
              "ag6b-plant-17",
              "standard",
              "Why do vegetable farmers use nurseries before transplanting?",
              mcq(
                [
                  "To protect seedlings and give them a strong start",
                  "To sell seedlings at market",
                  "To use less land",
                  "To avoid watering",
                ],
                0,
              ),
              "To protect seedlings and give them a strong start",
              ["Nurseries protect young plants.", "Explain nurseries."],
            ),
            bq({
              key: "ag6b-plant-18",
              difficulty: "advanced",
              prompt:
                "Compare broadcasting and drilling as methods of planting. Give one advantage and one disadvantage of each.",
              answer: text([
                "broadcasting is quick and needs little skill but wastes seed and gives uneven spacing; drilling saves seed, gives even spacing and easy weeding but needs tools and time",
                "broadcast quick but wasteful; drilling precise but slower",
              ]),
              finalAnswer:
                "Broadcasting is quick but wasteful; drilling is precise but needs tools",
              steps: [
                [
                  "Broadcasting",
                  "Quick and easy; wastes seed, uneven spacing.",
                  "M1",
                ],
                [
                  "Drilling",
                  "Saves seed, even spacing; needs tools and time.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-plant-19",
              "advanced",
              "A farmer skips clearing and ploughing and plants directly on untilled, weedy land. Predict two problems he will face.",
              mcq(
                [
                  "Crops will grow faster with no problems",
                  "Weeds will compete with crops and seeds may not germinate well in hard soil",
                  "The soil will become too soft",
                  "Rain will wash away all the weeds",
                ],
                1,
              ),
              "Weeds will compete with crops and seeds may not germinate well in hard soil",
              [
                "Poor land prep causes competition and poor germination.",
                "Predict consequences.",
              ],
            ),
            bq({
              key: "ag6b-plant-20",
              difficulty: "advanced",
              prompt:
                "Plan the steps a farmer should follow to establish a maize crop on a new field, starting from clearing to thinning.",
              answer: text([
                "clear weeds and stones; plough and harrow; apply manure; drill or broadcast seed at correct depth and spacing; water; mulch; thin seedlings",
                "clear, plough, harrow, manure, plant, water, mulch, thin",
              ]),
              finalAnswer:
                "Clear, plough, harrow, manure, plant, water, mulch, thin",
              steps: [
                ["Land prep", "Clear, plough, harrow and apply manure.", "M1"],
                [
                  "Planting and care",
                  "Plant at right depth/spacing, water, mulch and thin.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "crop-care-and-harvesting",
          title: "Crop care and harvesting",
          summary:
            "Describe weeding, watering, pest control and harvesting at the right stage of maturity.",
          lesson: {
            objectives: [
              "Explain the importance of weeding and watering crops",
              "Describe how pests and diseases are controlled",
              "Explain when and how crops are harvested",
            ],
            explanation: [
              "Crop care is everything done after planting to help crops grow well. Weeding removes unwanted plants that compete with crops for water, nutrients and light. Weeds are removed by hand, using a jembe or by mulching. Watering is needed when rain is scarce — young plants need water most.",
              "Pests such as aphids, caterpillars, locusts and stem borers damage crops. Diseases like maize streak and blight are caused by viruses, fungi and bacteria. Control methods include using resistant varieties, crop rotation, removing infected plants, spraying with approved pesticides and biological control.",
              "Harvesting is collecting crops when they are mature. Maize is harvested when cobs are dry and grains are hard. Vegetables are picked young and tender. Harvesting should be done on dry days, carefully to avoid damage, and produce should be dried or stored properly to prevent losses.",
              "Timely harvesting matters — leaving crops too long invites pests, diseases and shattering losses. Proper drying and storage after harvest reduce post-harvest losses. Farmers grade and sort produce before selling.",
            ],
            keyFacts: [
              {
                title: "Weeding",
                statement:
                  "Removing weeds so crops get water, nutrients and light.",
              },
              {
                title: "Pest control",
                statement:
                  "Use resistant varieties, rotation, clean field hygiene and approved sprays.",
              },
              {
                title: "Harvest timing",
                statement:
                  "Harvest when the crop is mature — maize when grains are hard and dry.",
              },
              {
                title: "Post-harvest",
                statement:
                  "Dry, sort and store produce properly to reduce losses.",
              },
            ],
            workedExample: {
              problem:
                "A maize farmer notices caterpillars boring into stems and leaves drying up. What should he do?",
              steps: [
                "Identify the pest — stem borers damage maize stems.",
                "Remove and destroy infected plants; spray with an approved pesticide if infestation is heavy.",
              ],
              answer:
                "Control stem borers by removing damaged plants and spraying with approved pesticide",
            },
            commonMistakes: [
              "Weeding only once — weeds grow back and compete all season",
              "Spraying any pesticide without reading instructions — can poison people and crops",
              "Harvesting too early or too late — loses yield and quality",
            ],
            realLifeLink:
              "Kenyan maize farmers check for maize stalk borer during the long rains and spray when needed; sukuma wiki is picked leaf by leaf every few days.",
            diagrams: [cropStagesFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Weeding",
              statement:
                "Removing unwanted plants that compete with crops for water, nutrients and light.",
            },
            {
              kind: "principle",
              title: "Integrated pest control",
              statement:
                "Combine resistant varieties, hygiene, rotation and safe spraying to control pests and diseases.",
            },
            {
              kind: "principle",
              title: "Timely harvest",
              statement:
                "Harvest at full maturity to get maximum yield and quality.",
            },
          ],
          questions: [
            q1(
              "ag6b-care-01",
              "foundation",
              "Why do farmers weed their crops?",
              mcq(
                [
                  "To make the field look nice",
                  "To remove plants competing for water, nutrients and light",
                  "To attract more pests",
                  "To make soil harder",
                ],
                1,
              ),
              "To remove plants competing for water, nutrients and light",
              ["Weeds compete with crops.", "Explain weeding."],
            ),
            q1(
              "ag6b-care-02",
              "foundation",
              "When do maize cobs indicate the crop is ready for harvest?",
              mcq(
                [
                  "When the cobs are green and milky",
                  "When the grains are hard and dry",
                  "When the leaves are all green",
                  "As soon as flowers appear",
                ],
                1,
              ),
              "When the grains are hard and dry",
              ["Maize is harvested when dry.", "Identify harvest time."],
            ),
            q1(
              "ag6b-care-03",
              "foundation",
              "Which of the following is a common crop pest?",
              mcq(["Aphids", "Earthworms", "Bees", "Ladybirds"], 0),
              "Aphids",
              ["Aphids damage crops.", "Name a pest."],
            ),
            q1(
              "ag6b-care-04",
              "foundation",
              "What causes plant diseases like blight?",
              mcq(
                [
                  "Too much rain only",
                  "Fungi, bacteria and viruses",
                  "Too many weeds",
                  "Strong sunlight",
                ],
                1,
              ),
              "Fungi, bacteria and viruses",
              ["Pathogens cause disease.", "Recall disease causes."],
            ),
            q1(
              "ag6b-care-05",
              "foundation",
              "What should a farmer do with infected crop plants?",
              mcq(
                [
                  "Leave them to spread",
                  "Remove and destroy them",
                  "Sell them quickly",
                  "Water them more",
                ],
                1,
              ),
              "Remove and destroy them",
              ["Remove infected plants.", "Describe disease control."],
            ),
            q1(
              "ag6b-care-06",
              "foundation",
              "Which vegetable is harvested by picking leaves regularly?",
              mcq(["Maize", "Sukuma wiki", "Cassava", "Sugarcane"], 1),
              "Sukuma wiki",
              [
                "Sukuma wiki leaves are picked young.",
                "Match crop to harvest.",
              ],
            ),
            q1(
              "ag6b-care-07",
              "foundation",
              "What is the main reason young plants need regular watering?",
              mcq(
                [
                  "To make them grow weeds",
                  "Their roots are shallow and dry out fast",
                  "To cool the soil for pests",
                  "Water makes them flower early",
                ],
                1,
              ),
              "Their roots are shallow and dry out fast",
              ["Young roots need water.", "Explain watering."],
            ),
            q1(
              "ag6b-care-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Picking leaves young",
                  "Leaving cobs on the plant for a year",
                  "Burning the field",
                  "Harvesting at flowering",
                ],
                0,
              ),
              "Picking leaves young",
              ["Sukuma wiki is picked young.", "Read the table."],
              table(
                ["Crop", "Harvest method"],
                [
                  ["Maize", "Dry cobs picked by hand"],
                  ["Sukuma wiki", "?"],
                  ["Cassava", "Roots dug up when mature"],
                ],
              ),
            ),
            q1(
              "ag6b-care-09",
              "standard",
              "Name three ways farmers control crop pests and diseases.",
              text([
                "use resistant varieties; rotate crops; spray with approved pesticides; remove infected plants",
                "resistant seeds, crop rotation, clean hygiene and safe spraying",
              ]),
              "e.g. resistant varieties, crop rotation, approved spraying, removing infected plants",
              ["Many control methods exist.", "List control measures."],
            ),
            q1(
              "ag6b-care-10",
              "standard",
              "Why is it wrong to harvest maize before the grains are dry?",
              mcq(
                [
                  "The grains will be heavy and hard to carry",
                  "Grains are immature and will spoil or have low quality",
                  "The cobs will fall off by themselves",
                  "Farmers cannot sell green maize",
                ],
                1,
              ),
              "Grains are immature and will spoil or have low quality",
              ["Early harvest gives poor grain.", "Explain harvest timing."],
            ),
            q1(
              "ag6b-care-11",
              "standard",
              "What is integrated pest management?",
              text([
                "combining several methods — resistant varieties, hygiene, rotation and safe spraying — to control pests",
                "using many control methods together for better results",
              ]),
              "Combining several pest control methods for better results",
              ["IPM combines methods.", "Define IPM."],
            ),
            q1(
              "ag6b-care-12",
              "standard",
              "Why should crops be dried after harvest before storage?",
              mcq(
                [
                  "Drying makes crops heavier to sell",
                  "Drying prevents mould, rot and pest attack in storage",
                  "Drying changes the colour for buyers",
                  "Drying is only for decoration",
                ],
                1,
              ),
              "Drying prevents mould, rot and pest attack in storage",
              ["Drying preserves produce.", "Explain drying."],
            ),
            q1(
              "ag6b-care-13",
              "standard",
              "What is the danger of spraying pesticide without reading the instructions?",
              text([
                "wrong dose can poison people who eat the crop and damage the environment",
                "overuse or misuse poisons food, soil and water",
              ]),
              "Misuse can poison people and harm soil and water",
              ["Pesticides need safe use.", "Explain danger."],
            ),
            q1(
              "ag6b-care-14",
              "standard",
              "Which stage of crop growth is most important for weeding?",
              mcq(
                [
                  "After harvest",
                  "Early growth when weeds compete strongly",
                  "When the crop is flowering",
                  "When the crop is fully mature",
                ],
                1,
              ),
              "Early growth when weeds compete strongly",
              ["Young crops need weed-free space.", "Identify weeding time."],
            ),
            bq({
              key: "ag6b-care-15",
              difficulty: "standard",
              prompt:
                "A vegetable farmer notices holes in leaves and small insects on the plants. Suggest two actions he should take.",
              answer: text([
                "identify the pest; spray with an approved pesticide following instructions; remove badly damaged plants",
                "check pest type, use approved spray correctly and remove infected parts",
              ]),
              finalAnswer:
                "Identify the pest, spray with approved pesticide and remove damaged plants",
              steps: [
                ["Identify", "Confirm the pest causing damage.", "M1"],
                [
                  "Control",
                  "Spray with approved pesticide; remove damaged plants.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-care-16",
              "standard",
              "Why is crop rotation helpful in controlling pests and diseases?",
              mcq(
                [
                  "It makes the field look different",
                  "It breaks pest and disease cycles that build up in one crop",
                  "It uses more water",
                  "It prevents all rain",
                ],
                1,
              ),
              "It breaks pest and disease cycles that build up in one crop",
              ["Rotation interrupts pest cycles.", "Explain rotation."],
            ),
            q1(
              "ag6b-care-17",
              "standard",
              "What should a farmer do with harvested maize before storing it?",
              mcq(
                [
                  "Store it wet in bags",
                  "Dry it in the sun to reduce moisture",
                  "Leave it on the cob forever",
                  "Mix it with fresh vegetables",
                ],
                1,
              ),
              "Dry it in the sun to reduce moisture",
              ["Drying prevents storage losses.", "Describe post-harvest."],
            ),
            bq({
              key: "ag6b-care-18",
              difficulty: "advanced",
              prompt:
                "A farmer's tomato plants show yellowing leaves and spots. He wants to use chemicals quickly. Advise him on a safer, better approach.",
              answer: text([
                "identify whether it is a disease or nutrient problem; remove infected plants; use resistant varieties next season and spray only with approved products following instructions",
                "diagnose first, remove infected plants, use correct chemicals safely",
              ]),
              finalAnswer:
                "Diagnose the problem, remove infected plants and use chemicals safely",
              steps: [
                ["Diagnose", "Check if disease, pest or nutrient lack.", "M1"],
                [
                  "Safe control",
                  "Remove infected plants; use approved sprays correctly.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-care-19",
              "advanced",
              "Explain why leaving a crop in the field too long after maturity causes losses.",
              mcq(
                [
                  "The crop becomes too heavy for buyers",
                  "Pests, diseases and shattering reduce yield and quality",
                  "The soil becomes too rich",
                  "Rain washes away all nutrients",
                ],
                1,
              ),
              "Pests, diseases and shattering reduce yield and quality",
              ["Late harvest loses yield.", "Explain delay losses."],
            ),
            bq({
              key: "ag6b-care-20",
              difficulty: "advanced",
              prompt:
                "Plan a crop care calendar for maize from planting to harvest, listing at least four care activities in order.",
              answer: text([
                "water regularly after planting; weed early and often; scout for pests and spray if needed; harvest when cobs are dry; dry and store grains",
                "water, weed, control pests, harvest dry, dry and store",
              ]),
              finalAnswer:
                "Water, weed, control pests, harvest when dry, then dry and store",
              steps: [
                ["Early care", "Water and weed young plants.", "M1"],
                [
                  "Later care",
                  "Control pests, harvest dry, dry and store.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "tools-power-and-records",
      title: "Farm Tools, Power and Records",
      description:
        "Identify common farm tools and their uses, sources of farm power and the records farmers keep.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-tools-and-machinery",
          title: "Farm tools and machinery",
          summary:
            "Identify common hand tools and machines used on farms and how they are maintained.",
          lesson: {
            objectives: [
              "Name common farm hand tools and their uses",
              "Identify machines used on larger farms",
              "Explain how tools are cleaned, sharpened and stored",
            ],
            explanation: [
              "Farm tools are equipment used to work the land and care for crops and animals. Hand tools include the jembe (digging, weeding, planting), panga (cutting weeds and clearing), spade (digging holes and trenches), rake (levelling and gathering), hoe, watering can and sprayer.",
              "Each tool has a specific use. A jembe is the most common Kenyan tool — it digs, weeds and makes planting furrows. A panga cuts through thick weeds and bush. A spade is used for digging planting holes and trenches. A rake levels soil and gathers leaves. A watering can waters seedlings, and a sprayer applies liquid fertiliser or pesticide.",
              "Machines reduce labour on bigger farms. A tractor pulls ploughs, harrows and planters. A water pump lifts water for irrigation. A thresher separates grain from chaff. A milking machine milks cows quickly. Knapsack sprayers apply pesticides.",
              "Tool care extends their life. Clean tools after use to remove soil and chemicals, sharpen blades regularly, oil metal parts to prevent rust, tighten loose handles and store tools in a dry place. A blunt or broken tool makes work harder and can cause accidents.",
            ],
            keyFacts: [
              {
                title: "Jembe",
                statement:
                  "The most common tool — digging, weeding and planting.",
              },
              {
                title: "Panga",
                statement:
                  "Cuts weeds and clears bush; must be sharpened often.",
              },
              {
                title: "Machines",
                statement:
                  "Tractors, pumps and threshers do heavy work on large farms.",
              },
              {
                title: "Tool care",
                statement: "Clean, sharpen, oil and store tools properly.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's panga is blunt and rusty. Explain two problems this causes and how to fix them.",
              steps: [
                "A blunt panga makes cutting hard and can slip causing injury; rust weakens the blade.",
                "Sharpen the blade on a stone and oil it; store dry.",
              ],
              answer:
                "Blunt rusted tools are unsafe and ineffective; sharpen and oil them regularly",
            },
            commonMistakes: [
              "Using the wrong tool for the job — a panga cannot dig like a jembe",
              "Leaving tools dirty and wet — rust destroys them",
              "Ignoring damaged handles — can cause accidents",
            ],
            realLifeLink:
              "Most Kenyan smallholders rely on the jembe; larger farms hire tractors for ploughing and planting at the start of the rains.",
            diagrams: [toolTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm tool",
              statement:
                "Equipment used to work the land, plant, weed, harvest or care for crops and animals.",
            },
            {
              kind: "property",
              title: "Right tool",
              statement:
                "Each job needs the right tool — jembe for digging, panga for cutting, sprayer for spraying.",
            },
            {
              kind: "principle",
              title: "Tool maintenance",
              statement:
                "Clean, sharpen, oil and store tools to keep them safe and durable.",
            },
          ],
          questions: [
            q1(
              "ag6b-tool-01",
              "foundation",
              "Which tool is most commonly used by Kenyan farmers for digging and weeding?",
              mcq(["Tractor", "Jembe", "Water pump", "Thresher"], 1),
              "Jembe",
              ["The jembe is the common hand tool.", "Name the tool."],
            ),
            q1(
              "ag6b-tool-02",
              "foundation",
              "What is a panga used for?",
              mcq(
                [
                  "Watering young plants",
                  "Cutting weeds and clearing bush",
                  "Milking cows",
                  "Measuring rainfall",
                ],
                1,
              ),
              "Cutting weeds and clearing bush",
              ["Panga cuts vegetation.", "Recall tool use."],
            ),
            q1(
              "ag6b-tool-03",
              "foundation",
              "Which tool is used to level soil and gather leaves?",
              mcq(["Spade", "Rake", "Hoe", "Panga"], 1),
              "Rake",
              ["Rake levels and gathers.", "Match tool to use."],
            ),
            q1(
              "ag6b-tool-04",
              "foundation",
              "What is a sprayer used for on the farm?",
              mcq(
                [
                  "Digging planting holes",
                  "Applying liquid fertiliser or pesticide",
                  "Pulling ploughs",
                  "Harvesting grain",
                ],
                1,
              ),
              "Applying liquid fertiliser or pesticide",
              ["Sprayers apply liquids.", "Recall sprayer use."],
            ),
            q1(
              "ag6b-tool-05",
              "foundation",
              "Which machine pulls a plough on a large farm?",
              mcq(["Tractor", "Watering can", "Rake", "Spade"], 0),
              "Tractor",
              ["Tractors pull implements.", "Name the machine."],
            ),
            q1(
              "ag6b-tool-06",
              "foundation",
              "What should a farmer do with tools after use?",
              mcq(
                [
                  "Leave them in the rain",
                  "Clean, sharpen and store them properly",
                  "Throw them away",
                  "Paint them every day",
                ],
                1,
              ),
              "Clean, sharpen and store them properly",
              ["Care extends tool life.", "Recall tool care."],
            ),
            q1(
              "ag6b-tool-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Digging planting holes",
                  "Cutting grass",
                  "Watering crops",
                  "Spraying chemicals",
                ],
                0,
              ),
              "Digging planting holes",
              ["Spade digs holes.", "Read the table."],
              table(
                ["Tool", "Use"],
                [
                  ["Jembe", "Weeding"],
                  ["Spade", "?"],
                  ["Rake", "Leveling"],
                ],
              ),
            ),
            q1(
              "ag6b-tool-08",
              "foundation",
              "Why should a panga be sharpened regularly?",
              mcq(
                [
                  "To make it look shiny",
                  "A sharp blade cuts easily and is safer to use",
                  "To make it heavier",
                  "To stop it rusting",
                ],
                1,
              ),
              "A sharp blade cuts easily and is safer to use",
              ["Sharp tools work better.", "Explain sharpening."],
            ),
            q1(
              "ag6b-tool-09",
              "standard",
              "Match these tools to their uses: jembe, panga, watering can, sprayer.",
              text([
                "jembe - digging and weeding; panga - cutting weeds; watering can - watering; sprayer - spraying",
                "jembe digs, panga cuts, watering can waters, sprayer sprays",
              ]),
              "Jembe-digging/weeding, panga-cutting, watering can-watering, sprayer-spraying",
              ["Each tool has a job.", "Match tools."],
            ),
            q1(
              "ag6b-tool-10",
              "standard",
              "Name two machines a large-scale farmer might use and what each does.",
              text([
                "tractor - ploughs and plants; water pump - lifts water; thresher - separates grain",
                "tractor for ploughing; pump for irrigation; thresher for grain",
              ]),
              "e.g. tractor ploughs; water pump irrigates; thresher separates grain",
              ["Machines do heavy work.", "List machines."],
            ),
            q1(
              "ag6b-tool-11",
              "standard",
              "Why is it dangerous to use a tool with a loose or broken handle?",
              mcq(
                [
                  "It makes work slower only",
                  "The tool can slip and cause injury",
                  "It makes the soil harder",
                  "It uses more fuel",
                ],
                1,
              ),
              "The tool can slip and cause injury",
              ["Damaged tools are unsafe.", "Explain danger."],
            ),
            q1(
              "ag6b-tool-12",
              "standard",
              "What is the difference between hand tools and farm machinery?",
              text([
                "hand tools are operated by hand (jembe, panga) while machinery uses engines or power (tractor, pump)",
                "hand tools need human power; machines use mechanical power",
              ]),
              "Hand tools are powered by hand; machinery uses engines",
              ["Tools vs machines.", "Distinguish the two."],
            ),
            q1(
              "ag6b-tool-13",
              "standard",
              "How does oiling prevent damage to farm tools?",
              mcq(
                [
                  "Oil makes tools heavier",
                  "It prevents rust and keeps metal parts working smoothly",
                  "Oil removes all dirt",
                  "Oil makes blades dull",
                ],
                1,
              ),
              "It prevents rust and keeps metal parts working smoothly",
              ["Oil protects metal.", "Explain oiling."],
            ),
            q1(
              "ag6b-tool-14",
              "standard",
              "Which tool would you use to dig a hole for planting a tree seedling?",
              mcq(["Panga", "Spade", "Rake", "Sprayer"], 1),
              "Spade",
              ["Spade digs holes.", "Choose the right tool."],
            ),
            bq({
              key: "ag6b-tool-15",
              difficulty: "standard",
              prompt:
                "A farmer stores his tools outside in the rain. Explain two problems this causes and how to prevent them.",
              answer: text([
                "rain causes rust which weakens blades and handles; store tools in a dry shed, clean and oil them",
                "rust damages tools; keep them dry and oiled",
              ]),
              finalAnswer: "Rain causes rust; store tools dry, clean and oiled",
              steps: [
                ["Problem", "Water causes rust and weakens tools.", "M1"],
                ["Prevention", "Store dry; clean and oil regularly.", "A1"],
              ],
            }),
            q1(
              "ag6b-tool-16",
              "standard",
              "What is a knapsack sprayer and what is it used for?",
              text([
                "a sprayer carried on the back used to apply pesticides or liquid fertiliser to crops",
                "back-carried sprayer for spraying chemicals",
              ]),
              "Back-carried sprayer for applying pesticides or liquid fertiliser",
              ["Knapsack sprayer sprays chemicals.", "Describe the tool."],
            ),
            q1(
              "ag6b-tool-17",
              "standard",
              "Why are threshers useful to grain farmers?",
              mcq(
                [
                  "They plant seeds faster",
                  "They separate grain from chaff quickly",
                  "They water crops",
                  "They build barns",
                ],
                1,
              ),
              "They separate grain from chaff quickly",
              ["Thresher separates grain.", "Explain thresher."],
            ),
            bq({
              key: "ag6b-tool-18",
              difficulty: "advanced",
              prompt:
                "A small-scale farmer cannot afford a tractor. Suggest two machines or tools he could use instead and explain why each suits his farm.",
              answer: text([
                "hand tools like jembe and panga are cheap and good for small plots; a donkey can pull a plough for medium work; hire a tractor only when needed",
                "jembe/panga for small work; donkey-drawn plough; hire machines when necessary",
              ]),
              finalAnswer:
                "Use cheap hand tools or animal power; hire machinery when needed",
              steps: [
                [
                  "Option one",
                  "Hand tools are affordable for small plots.",
                  "M1",
                ],
                [
                  "Option two",
                  "Animal power or hiring machines for bigger jobs.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-tool-19",
              "advanced",
              "A farmer uses a hoe to cut thick weeds. Predict two problems and suggest the correct tool.",
              mcq(
                [
                  "The hoe will break; use a panga for cutting weeds",
                  "The weeds will die; no problem at all",
                  "The soil will improve; keep using the hoe",
                  "The farmer will get more exercise",
                ],
                0,
              ),
              "The hoe will break; use a panga for cutting weeds",
              ["Right tool for the job.", "Evaluate tool choice."],
            ),
            bq({
              key: "ag6b-tool-20",
              difficulty: "advanced",
              prompt:
                "Design a tool care routine for a farm tool box. List at least four maintenance steps and explain why each matters.",
              answer: text([
                "clean after use to remove soil and chemicals; sharpen blades for easy cutting; oil metal to prevent rust; tighten handles and store dry",
                "clean, sharpen, oil and store dry to keep tools safe and lasting",
              ]),
              finalAnswer: "Clean, sharpen, oil and store tools dry",
              steps: [
                [
                  "Cleaning and sharpening",
                  "Removes dirt; sharp blades cut easily and safely.",
                  "M1",
                ],
                [
                  "Oiling and storage",
                  "Prevents rust; dry storage keeps tools lasting.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sources-of-farm-power",
          title: "Sources of farm power",
          summary:
            "Compare human, animal and mechanical power and when each is used on the farm.",
          lesson: {
            objectives: [
              "Identify sources of farm power",
              "Explain the advantages and limits of each source",
              "Choose suitable power for different farm tasks",
            ],
            explanation: [
              "Farm power is the energy used to do farm work. There are three main sources: human power, animal power and mechanical power. Each suits different sizes of farm and different tasks.",
              "Human power uses muscles — hands, backs and simple tools like the jembe and watering can. It is cheap and good for small gardens but slow and tiring for heavy work. Animal power uses oxen, donkeys, horses or camels to pull ploughs, carts and planters. It is stronger than humans and cheaper than machines, and suits medium farms. Mechanical power uses engines — tractors, water pumps, threshers and milking machines. It is fast and strong but expensive, needing fuel and maintenance.",
              "Farmers choose power based on the task and their resources. Small gardens need only hand tools. Ploughing large fields needs a tractor or animal-drawn plough. Irrigation needs a water pump. Harvesting and processing on big farms need machines.",
              "Animal power is very common in Kenya — oxen and donkeys plough and transport produce. Mechanical power is used by large farms and cooperatives. Combining sources — humans for weeding, animals for ploughing, machines for processing — is efficient.",
            ],
            keyFacts: [
              {
                title: "Human power",
                statement: "Muscles and hand tools; cheap but slow and tiring.",
              },
              {
                title: "Animal power",
                statement:
                  "Oxen and donkeys pull ploughs and carts; strong and affordable.",
              },
              {
                title: "Mechanical power",
                statement: "Tractors, pumps and machines; fast but expensive.",
              },
              {
                title: "Choosing power",
                statement:
                  "Match the power source to the task size and the farmer's resources.",
              },
            ],
            workedExample: {
              problem:
                "A farmer with two acres wants to plough, plant and transport produce to market. Which sources of power suit each task?",
              steps: [
                "Two acres is medium — an ox-drawn plough or hired tractor can plough.",
                "Humans can plant and weed with hand tools; a donkey cart can transport produce.",
              ],
              answer:
                "Animal power (oxen/donkey) for ploughing and transport; human power with hand tools for planting and weeding",
            },
            commonMistakes: [
              "Thinking machines are always better — they are expensive and need fuel",
              "Using human power for heavy work — slow and exhausting",
              "Ignoring animal welfare — overworked animals produce less",
            ],
            realLifeLink:
              "In many Kenyan districts oxen and donkeys still plough fields, while large farms and cooperatives use tractors and harvesters.",
            diagrams: [powerTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm power",
              statement:
                "The energy used to do farm work — human, animal or mechanical.",
            },
            {
              kind: "property",
              title: "Human power",
              statement:
                "Cheap and flexible but slow and tiring; best for small jobs.",
            },
            {
              kind: "principle",
              title: "Match power to task",
              statement:
                "Use the cheapest suitable power — humans for small jobs, animals for medium, machines for large.",
            },
          ],
          questions: [
            q1(
              "ag6b-power-01",
              "foundation",
              "What is farm power?",
              mcq(
                [
                  "Electricity only",
                  "The energy used to do farm work",
                  "A type of seed",
                  "A farm building",
                ],
                1,
              ),
              "The energy used to do farm work",
              ["Power does the work.", "Define farm power."],
            ),
            q1(
              "ag6b-power-02",
              "foundation",
              "Which of the following is a source of human farm power?",
              mcq(["Oxen", "Tractor", "Hands and muscles", "Donkey"], 2),
              "Hands and muscles",
              ["Human power uses muscles.", "Identify power source."],
            ),
            q1(
              "ag6b-power-03",
              "foundation",
              "Which animals are commonly used for farm power in Kenya?",
              mcq(
                ["Dogs and cats", "Oxen and donkeys", "Goats only", "Fish"],
                1,
              ),
              "Oxen and donkeys",
              ["Oxen and donkeys pull ploughs.", "Name draught animals."],
            ),
            q1(
              "ag6b-power-04",
              "foundation",
              "Which machine is used for irrigation?",
              mcq(["Thresher", "Water pump", "Panga", "Hoe"], 1),
              "Water pump",
              ["Pumps lift water.", "Match machine to use."],
            ),
            q1(
              "ag6b-power-05",
              "foundation",
              "What is mechanical power?",
              mcq(
                [
                  "Power from muscles",
                  "Power from engines and machines",
                  "Power from animals",
                  "Power from wind only",
                ],
                1,
              ),
              "Power from engines and machines",
              ["Machines give mechanical power.", "Define mechanical power."],
            ),
            q1(
              "ag6b-power-06",
              "foundation",
              "Which source of power is cheapest for a small garden?",
              mcq(
                [
                  "Tractor",
                  "Human power with hand tools",
                  "Combine harvester",
                  "Truck",
                ],
                1,
              ),
              "Human power with hand tools",
              ["Hand tools are cheap.", "Choose suitable power."],
            ),
            q1(
              "ag6b-power-07",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Tractor", "Watering can", "Jembe", "Sprayer"], 2),
              "Jembe",
              ["Hand tools are human power.", "Read the table."],
              table(
                ["Source", "Example"],
                [
                  ["Human", "?"],
                  ["Animal", "Ox-drawn plough"],
                  ["Mechanical", "Tractor"],
                ],
              ),
            ),
            q1(
              "ag6b-power-08",
              "foundation",
              "What does a donkey-drawn plough provide?",
              mcq(
                [
                  "Speed like a tractor",
                  "Animal power for ploughing at lower cost",
                  "No power at all",
                  "Only electricity",
                ],
                1,
              ),
              "Animal power for ploughing at lower cost",
              ["Donkeys pull ploughs cheaply.", "Explain animal power."],
            ),
            q1(
              "ag6b-power-09",
              "standard",
              "Compare human power and mechanical power — give one advantage of each.",
              text([
                "human power is cheap and flexible; mechanical power is fast and strong but expensive",
                "humans cheap and simple; machines fast but costly",
              ]),
              "Human power is cheap; mechanical is fast but expensive",
              ["Compare the two sources.", "Give advantages."],
            ),
            q1(
              "ag6b-power-10",
              "standard",
              "Why is animal power still useful on Kenyan farms?",
              mcq(
                [
                  "Animals work for free forever",
                  "It is stronger than humans and cheaper than machines",
                  "Machines cannot plough",
                  "Animals need no food",
                ],
                1,
              ),
              "It is stronger than humans and cheaper than machines",
              [
                "Animal power balances cost and strength.",
                "Explain animal power.",
              ],
            ),
            q1(
              "ag6b-power-11",
              "standard",
              "Which farm task is best done with mechanical power?",
              mcq(
                [
                  "Picking sukuma wiki leaves",
                  "Operating a water pump for irrigation or a thresher for grain",
                  "Weeding a small garden",
                  "Watering seedlings by hand",
                ],
                1,
              ),
              "Operating a water pump for irrigation or a thresher for grain",
              ["Machines do heavy/large work.", "Choose mechanical power."],
            ),
            q1(
              "ag6b-power-12",
              "standard",
              "What are two disadvantages of mechanical power?",
              text([
                "machines are expensive to buy and need fuel and maintenance",
                "high cost and need for fuel/repairs",
              ]),
              "Expensive to buy and needs fuel and maintenance",
              ["Machines cost money to run.", "List disadvantages."],
            ),
            q1(
              "ag6b-power-13",
              "standard",
              "Why should draught animals be rested and fed well?",
              mcq(
                [
                  "To make them heavier",
                  "Healthy animals work better and live longer",
                  "To slow down ploughing",
                  "To make them eat more crops",
                ],
                1,
              ),
              "Healthy animals work better and live longer",
              ["Animal health affects work.", "Explain animal care."],
            ),
            q1(
              "ag6b-power-14",
              "standard",
              "A farmer has 10 acres to plough. Why might he choose a tractor over hand tools?",
              mcq(
                [
                  "Tractors are always free",
                  "Hand tools would take too long for such a large area",
                  "Tractors do not need fuel",
                  "Hand tools break on large farms only",
                ],
                1,
              ),
              "Hand tools would take too long for such a large area",
              ["Size decides power choice.", "Evaluate power choice."],
            ),
            bq({
              key: "ag6b-power-15",
              difficulty: "standard",
              prompt:
                "A farmer needs to (a) weed a small vegetable garden and (b) plough two acres. Suggest a suitable power source for each task and justify.",
              answer: text([
                "weeding the small garden - human power with a jembe or hand fork; ploughing two acres - animal power (oxen) or hired tractor",
                "human power for weeding; animal or mechanical for ploughing",
              ]),
              finalAnswer:
                "Human power for weeding; animal or mechanical power for ploughing",
              steps: [
                [
                  "Weeding",
                  "Small garden - human power with hand tools.",
                  "M1",
                ],
                [
                  "Ploughing",
                  "Two acres - animal power or hired tractor.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-power-16",
              "standard",
              "What is a water pump used for on the farm?",
              mcq(
                [
                  "To pump milk from cows",
                  "To lift water for irrigation",
                  "To pump fuel into tractors",
                  "To drain swamps only",
                ],
                1,
              ),
              "To lift water for irrigation",
              ["Pumps move water.", "Recall pump use."],
            ),
            q1(
              "ag6b-power-17",
              "standard",
              "Why do large farms prefer mechanical power?",
              mcq(
                [
                  "Machines need no skills at all",
                  "Machines work fast and cover large areas quickly",
                  "Machines are always cheap",
                  "Machines never break down",
                ],
                1,
              ),
              "Machines work fast and cover large areas quickly",
              ["Speed is the advantage.", "Explain mechanical power."],
            ),
            bq({
              key: "ag6b-power-18",
              difficulty: "advanced",
              prompt:
                "Compare the three sources of farm power in a table-like answer: give one strength and one weakness of each.",
              answer: text([
                "human - cheap and flexible but slow/tiring; animal - strong and affordable but needs care and food; mechanical - fast and powerful but expensive and needs fuel",
                "human cheap but slow; animal strong but needs care; mechanical fast but costly",
              ]),
              finalAnswer:
                "Human cheap/slow, animal strong/needs care, mechanical fast/costly",
              steps: [
                [
                  "Human and animal",
                  "Human cheap/slow; animal strong/needs care.",
                  "M1",
                ],
                [
                  "Mechanical",
                  "Fast and powerful but expensive and needs fuel.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-power-19",
              "advanced",
              "A farmer relies only on human power for a 50-acre farm. Predict two problems and suggest an improvement.",
              mcq(
                [
                  "Work will be done too fast; hire more machines",
                  "Work will be too slow and exhausting for the large area; use animal or mechanical power",
                  "The farm will become too small",
                  "Crops will grow automatically",
                ],
                1,
              ),
              "Work will be too slow and exhausting for the large area; use animal or mechanical power",
              [
                "Human power cannot cover large farms.",
                "Evaluate power choice.",
              ],
            ),
            bq({
              key: "ag6b-power-20",
              difficulty: "advanced",
              prompt:
                "Plan a power strategy for a medium farm doing ploughing, planting, weeding, spraying and transport. Assign a power source to each task with reasons.",
              answer: text([
                "ploughing - tractor or oxen for strength; planting and weeding - human power with hand tools; spraying - human with knapsack sprayer; transport - donkey cart or lorry",
                "match each task to suitable power: strong for ploughing, human for detail work, vehicle for transport",
              ]),
              finalAnswer:
                "Assign power by task: strong power for ploughing, human for weeding/planting/spraying, vehicle for transport",
              steps: [
                ["Heavy tasks", "Ploughing needs tractor or oxen.", "M1"],
                [
                  "Light and transport",
                  "Human tools for detail work; cart/lorry for transport.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-records-and-budgeting",
          title: "Farm records and budgeting",
          summary:
            "Explain the records farmers keep, how to calculate profit and why records matter.",
          lesson: {
            objectives: [
              "Identify the main farm records",
              "Calculate profit from income and expenses",
              "Explain why keeping records helps farmers",
            ],
            explanation: [
              "Farm records are written notes of everything that happens on the farm. They include records of income (money from sales), expenses (money spent on seeds, fertiliser, feed, labour, fuel), stock (seeds, fertiliser and supplies on hand), and production (what was planted, harvested and sold).",
              "Profit is calculated as income minus expenses. If a farmer sells maize for KSh 20,000 and spends KSh 12,000 on inputs, the profit is KSh 8,000. If expenses exceed income, the farmer makes a loss.",
              "Keeping records helps farmers in many ways. They show whether the farm is making profit or loss, help plan for the next season, show which crops are most profitable, help apply for loans or support, and prevent disputes.",
              "Simple records can be kept in a notebook or on a phone. Farmers should record sales with dates, buyers and prices, and expenses with receipts where possible. Regular review of records helps farmers make better decisions.",
            ],
            keyFacts: [
              {
                title: "Income record",
                statement:
                  "Money earned from selling produce — date, buyer, price.",
              },
              {
                title: "Expense record",
                statement:
                  "Money spent on seeds, fertiliser, feed, labour and fuel.",
              },
              {
                title: "Profit",
                statement: "Profit = income minus expenses.",
              },
              {
                title: "Why records",
                statement:
                  "Show profit/loss, guide planning and help access support.",
              },
            ],
            workedExample: {
              problem:
                "A farmer earned KSh 30,000 from selling vegetables and spent KSh 18,000 on seeds, fertiliser and labour. What was the profit?",
              steps: [
                "Profit = income - expenses.",
                "30,000 - 18,000 = 12,000.",
              ],
              answer: "KSh 12,000 profit",
            },
            commonMistakes: [
              "Thinking income alone means profit — must subtract expenses",
              "Not recording small expenses — they add up",
              "Keeping records only sometimes — gaps make planning hard",
            ],
            realLifeLink:
              "Kenyan farmers' cooperatives require members to keep records; banks ask for farm records before giving loans.",
            diagrams: [recordTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm record",
              statement:
                "Written notes of farm income, expenses, stock and production.",
            },
            {
              kind: "formula",
              title: "Profit",
              statement: "Profit = total income - total expenses.",
            },
            {
              kind: "principle",
              title: "Record keeping",
              statement:
                "Regular records help farmers plan, decide and access support.",
            },
          ],
          questions: [
            q1(
              "ag6b-rec-01",
              "foundation",
              "What are farm records?",
              mcq(
                [
                  "Photos of crops",
                  "Written notes of farm income, expenses and activities",
                  "Seeds kept for planting",
                  "Tools stored in a shed",
                ],
                1,
              ),
              "Written notes of farm income, expenses and activities",
              ["Records track farm activities.", "Define records."],
            ),
            q1(
              "ag6b-rec-02",
              "foundation",
              "Which of the following is a farm expense?",
              mcq(
                [
                  "Money from selling maize",
                  "Money spent on seeds and fertiliser",
                  "Eggs collected",
                  "Milk sold",
                ],
                1,
              ),
              "Money spent on seeds and fertiliser",
              ["Expenses are money spent.", "Identify an expense."],
            ),
            q1(
              "ag6b-rec-03",
              "foundation",
              "A farmer earned KSh 10,000 and spent KSh 4,000. What is the profit?",
              num(6000, "KSh"),
              "KSh 6,000",
              ["Profit = 10,000 - 4,000 = 6,000.", "Calculate profit."],
            ),
            q1(
              "ag6b-rec-04",
              "foundation",
              "What does a farmer record in an income record?",
              mcq(
                [
                  "Money spent on feed",
                  "Money earned from sales, with date, buyer and price",
                  "Names of weeds",
                  "Hours of sunshine",
                ],
                1,
              ),
              "Money earned from sales, with date, buyer and price",
              ["Income is money earned.", "Describe income record."],
            ),
            q1(
              "ag6b-rec-05",
              "foundation",
              "What is profit?",
              mcq(
                [
                  "Total money earned",
                  "Income minus expenses",
                  "Money spent on seeds",
                  "The price of one crop",
                ],
                1,
              ),
              "Income minus expenses",
              ["Profit = income - expenses.", "Define profit."],
            ),
            q1(
              "ag6b-rec-06",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Income", "Stock", "Profit", "Loss"], 1),
              "Stock",
              ["Stock shows supplies remaining.", "Read the table."],
              table(
                ["Record", "Shows"],
                [
                  ["Income", "Money earned"],
                  ["?", "Seeds and fertiliser remaining"],
                  ["Expenses", "Money spent"],
                ],
              ),
            ),
            q1(
              "ag6b-rec-07",
              "foundation",
              "Why do farmers keep records of their expenses?",
              mcq(
                [
                  "To show where money goes and calculate profit",
                  "To impress neighbours",
                  "To make the farm look busy",
                  "To sell records",
                ],
                0,
              ),
              "To show where money goes and calculate profit",
              ["Expenses affect profit.", "Explain expense records."],
            ),
            q1(
              "ag6b-rec-08",
              "foundation",
              "What should a farmer record when selling produce?",
              mcq(
                [
                  "Only the weather",
                  "Date, buyer, quantity and price",
                  "Only the colour of the crop",
                  "Nothing at all",
                ],
                1,
              ),
              "Date, buyer, quantity and price",
              ["Sales need full details.", "List sale record items."],
            ),
            q1(
              "ag6b-rec-09",
              "standard",
              "Calculate: a farmer sold produce for KSh 25,000 and spent KSh 15,000 on inputs. What is the profit?",
              num(10000, "KSh"),
              "KSh 10,000",
              ["25,000 - 15,000 = 10,000.", "Calculate profit."],
            ),
            q1(
              "ag6b-rec-10",
              "standard",
              "Why is keeping farm records important?",
              mcq(
                [
                  "It makes farming slower",
                  "It shows profit or loss and helps plan the next season",
                  "It uses more paper",
                  "It confuses the farmer",
                ],
                1,
              ),
              "It shows profit or loss and helps plan the next season",
              ["Records guide decisions.", "Explain importance."],
            ),
            q1(
              "ag6b-rec-11",
              "standard",
              "A farmer's expenses are KSh 20,000 but income is only KSh 15,000. What does this mean?",
              mcq(
                [
                  "He made a profit of KSh 5,000",
                  "He made a loss of KSh 5,000",
                  "He broke even",
                  "He made double the profit",
                ],
                1,
              ),
              "He made a loss of KSh 5,000",
              ["Expenses > income = loss.", "Interpret the figures."],
            ),
            q1(
              "ag6b-rec-12",
              "standard",
              "Name two things a farmer should record besides money.",
              text([
                "stock (seeds and supplies) and production (what was planted and harvested)",
                "stock levels and production details",
              ]),
              "Stock levels and production details",
              ["Records cover more than money.", "List other records."],
            ),
            q1(
              "ag6b-rec-13",
              "standard",
              "How can records help a farmer apply for a bank loan?",
              mcq(
                [
                  "Banks never check records",
                  "Records prove income, expenses and profit, showing the farm is viable",
                  "Records replace money",
                  "Records are only for decoration",
                ],
                1,
              ),
              "Records prove income, expenses and profit, showing the farm is viable",
              ["Records support loans.", "Explain loan link."],
            ),
            q1(
              "ag6b-rec-14",
              "standard",
              "What is a stock record?",
              mcq(
                [
                  "A record of animals",
                  "A record of seeds, fertiliser and supplies on hand",
                  "A record of weather",
                  "A record of prices only",
                ],
                1,
              ),
              "A record of seeds, fertiliser and supplies on hand",
              ["Stock tracks supplies.", "Define stock record."],
            ),
            bq({
              key: "ag6b-rec-15",
              difficulty: "standard",
              prompt:
                "A farmer earned KSh 40,000 and spent KSh 22,000 on seeds, fertiliser and labour. Calculate the profit and state what the money can be used for.",
              answer: text([
                "profit = 40,000 - 22,000 = KSh 18,000; can be reinvested in inputs, saved or used for family needs",
                "KSh 18,000 profit",
              ]),
              finalAnswer: "KSh 18,000 profit",
              steps: [
                ["Calculate", "40,000 - 22,000 = 18,000.", "M1"],
                ["Use", "Reinvest, save or spend on family needs.", "A1"],
              ],
            }),
            q1(
              "ag6b-rec-16",
              "standard",
              "Why should small expenses like transport be recorded?",
              mcq(
                [
                  "They are too small to matter",
                  "Small expenses add up and affect true profit",
                  "They make records longer",
                  "Only big expenses count",
                ],
                1,
              ),
              "Small expenses add up and affect true profit",
              ["All expenses count.", "Explain small expenses."],
            ),
            q1(
              "ag6b-rec-17",
              "standard",
              "Which is the simplest way for a farmer to keep records?",
              mcq(
                [
                  "A notebook or phone app",
                  "A computer only",
                  "A lawyer",
                  "Memorising everything",
                ],
                0,
              ),
              "A notebook or phone app",
              ["Records can be simple.", "Suggest method."],
            ),
            bq({
              key: "ag6b-rec-18",
              difficulty: "advanced",
              prompt:
                "Two farmers grow the same crop. Farmer A keeps records; Farmer B does not. Explain two advantages Farmer A has over Farmer B.",
              answer: text([
                "A knows his profit and which crops pay best; he can plan next season and prove income for loans; B cannot tell if he is gaining or losing",
                "records show profit and guide planning; no records means guessing",
              ]),
              finalAnswer: "A knows profit and can plan; B is guessing",
              steps: [
                ["Knowledge", "A knows profit, best crops and losses.", "M1"],
                [
                  "Planning and support",
                  "A can plan and get loans; B cannot.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag6b-rec-19",
              "advanced",
              "A farmer records income KSh 50,000 and expenses KSh 30,000, but forgets to record KSh 5,000 spent on fuel. What is his true profit?",
              num(15000, "KSh"),
              "KSh 15,000",
              [
                "True expenses = 30,000 + 5,000 = 35,000; profit = 50,000 - 35,000 = 15,000.",
                "Recalculate with all expenses.",
              ],
            ),
            bq({
              key: "ag6b-rec-20",
              difficulty: "advanced",
              prompt:
                "Design a simple record-keeping system for a small vegetable farm. State what to record weekly and what to review at season end.",
              answer: text([
                "record weekly sales, expenses and stock; at season end review income vs expenses to find profit, best crops and plan next season",
                "weekly sales/expenses/stock; season-end profit review",
              ]),
              finalAnswer:
                "Record sales, expenses and stock weekly; review profit at season end",
              steps: [
                [
                  "Weekly records",
                  "Sales, expenses and stock each week.",
                  "M1",
                ],
                [
                  "Season review",
                  "Compare income and expenses to find profit and plan.",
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
