import {
  bq,
  flow,
  makeConcept,
  mcq,
  net,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 7 Agriculture (Junior School) — expansion strand B.
 * Covers Crop Husbandry topics not covered by the seeded strands or
 * by expand_a.ts (animal production):
 *   - Land and soil: soil types and land preparation
 *   - Soil fertility: manure, compost and fertilisers
 *   - Planting: seed selection and planting methods
 *   - Crop management: crop rotation and intercropping
 *   - Crop protection: weeds, insect pests and plant diseases
 * Question keys are prefixed "ag7b-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const soilTypes = table(
  ["Soil type", "Texture", "Water holding", "Crops suited"],
  [
    [
      "Sandy soil",
      "Coarse, gritty",
      "Poor — drains fast",
      "Groundnuts, sweet potatoes, cassava",
    ],
    [
      "Clay soil",
      "Fine, sticky",
      "Very good — holds water",
      "Rice, wheat, vegetables",
    ],
    ["Loam", "Medium, crumbly", "Good", "Most crops: maize, beans, vegetables"],
    [
      "Laterite",
      "Hard, iron-rich",
      "Poor when dry",
      "Some hardy crops after improvement",
    ],
  ],
  "Main types of soil in Kenya",
);

const landPrep = flow(
  "Steps in preparing land for planting",
  [
    ["Clear the land", "Remove bushes, stumps and weeds from the plot."],
    [
      "Plough or dig",
      "Turn the soil to loosen it and bury weeds and residues.",
    ],
    ["Harrow or level", "Break clods and level the surface for even planting."],
    [
      "Make ridges or beds",
      "Shape the soil into ridges, beds or rows for planting.",
    ],
    [
      "Apply inputs",
      "Add manure or fertiliser, then plant seeds or seedlings.",
    ],
  ],
  {
    caption:
      "Good land preparation gives seeds a loose, fertile bed to grow in.",
  },
);

const fertilityTable = table(
  ["Input", "What it is", "How it helps"],
  [
    [
      "Farmyard manure",
      "Dung and urine from animals, often mixed with bedding",
      "Adds nutrients and improves soil structure",
    ],
    [
      "Compost",
      "Rotten plant and kitchen waste",
      "Adds humus and nutrients cheaply",
    ],
    [
      "Green manure",
      "A crop ploughed back into the soil, e.g. beans or legumes",
      "Adds nitrogen and organic matter",
    ],
    [
      "Chemical fertiliser",
      "Bought fertilisers such as CAN and DAP",
      "Supplies nitrogen, phosphorus and potassium quickly",
    ],
  ],
  "Ways of improving soil fertility",
);

const compostFlow = flow(
  "Making compost",
  [
    [
      "Collect materials",
      "Gather kitchen waste, crop residues, grass and animal manure.",
    ],
    [
      "Layer the heap",
      "Build layers of wet and dry materials in a pit or heap.",
    ],
    ["Keep it moist", "Water the heap so microbes can break materials down."],
    ["Turn regularly", "Turn the heap every few weeks to add air."],
    [
      "Use when ready",
      "After weeks to months it becomes dark, crumbly compost.",
    ],
  ],
  { caption: "Composting turns waste into free fertiliser for the farm." },
);

const plantingMethods = table(
  ["Method", "How it is done", "Crops suited"],
  [
    [
      "Broadcasting",
      "Seeds are scattered by hand over the field",
      "Small grains, grasses",
    ],
    [
      "Drilling",
      "Seeds are placed in rows at set spacing and depth",
      "Maize, beans, vegetables",
    ],
    [
      "Transplanting",
      "Seedlings raised in a nursery are moved to the field",
      "Tomatoes, cabbage, tea, coffee",
    ],
    [
      "Dibbling",
      "Seeds or seedlings are dropped into holes",
      "Vegetables, tuber sets",
    ],
  ],
  "Methods of planting crops",
);

const germinationNet = net(
  "From seed to harvest",
  [
    ["seed", "Selected seed", 0.5, 0.1, "bean", "store"],
    ["water", "Water and warmth", 0.12, 0.45, "droplet", "process"],
    ["soil", "Prepared soil", 0.5, 0.45, "leaf", "store"],
    ["germ", "Germination", 0.5, 0.8, "sprout", "process"],
    ["seedling", "Seedling", 0.85, 0.8, "sprout", "store"],
    ["crop", "Mature crop", 0.85, 0.4, "wheat", "result"],
  ],
  [
    ["seed", "soil", "sown into prepared soil"],
    ["soil", "germ", "seed contacts moist soil"],
    ["water", "germ", "water and warmth trigger germination"],
    ["germ", "seedling", "root and shoot emerge"],
    ["seedling", "crop", "seedling grows into crop"],
    ["crop", "seed", "some crops produce seed for next season", undefined],
  ],
  [
    ["Selected seed", "Good seed is clean, dry and from a healthy crop."],
    ["Prepared soil", "Loose, fertile soil holds water and lets roots grow."],
    ["Water and warmth", "Moisture and warmth start the seed growing."],
    ["Germination", "The seed swells, root and shoot emerge."],
    ["Seedling", "The young plant is tended until it is strong."],
    ["Mature crop", "The crop is harvested for food or seed."],
  ],
  { caption: "A seed needs moisture, warmth and good soil to become a crop." },
);

const rotationTable = table(
  ["Practice", "What the farmer does", "Benefit"],
  [
    [
      "Crop rotation",
      "Grows different crops in the same field in sequence",
      "Restores soil nutrients; breaks pest cycles",
    ],
    [
      "Legume rotation",
      "Follows cereals with beans or peas",
      "Legumes add nitrogen to the soil",
    ],
    [
      "Intercropping",
      "Grows two or more crops together in the same field",
      "More yield per area; pests spread less",
    ],
    [
      "Green manure",
      "Grows a legume and ploughs it back before flowering",
      "Adds nitrogen and organic matter",
    ],
  ],
  "Crop rotation and intercropping practices",
);

const weedTable = table(
  ["Method", "How it works", "Advantages"],
  [
    [
      "Hand weeding / slashing",
      "Weeds are pulled out or cut with a jembe or slashers",
      "Cheap, no chemicals",
    ],
    [
      "Mulching",
      "Dry grass, leaves or polythene cover the soil",
      "Stops weed growth; keeps moisture",
    ],
    [
      "Crop rotation",
      "Changing crops breaks weed cycles",
      "Reduces weed build-up",
    ],
    [
      "Herbicides",
      "Chemicals sprayed to kill weeds",
      "Fast on large farms; needs care",
    ],
  ],
  "Methods of weed control",
);

const pestTable = table(
  ["Pest", "Crop attacked", "Damage"],
  [
    ["Aphids", "Cabbage, beans, roses", "Suck sap; spread viruses"],
    ["Fall armyworm", "Maize", "Bores into stems and cobs"],
    ["Whiteflies", "Tomatoes, cassava", "Suck sap; spread viruses"],
    ["Nematodes", "Roots of many crops", "Cause galls and stunted growth"],
  ],
  "Common insect pests of crops",
);

const diseaseTable = table(
  ["Disease", "Crop affected", "Signs"],
  [
    ["Late blight", "Tomatoes, potatoes", "Dark lesions on leaves and fruit"],
    ["Maize rust", "Maize", "Orange-brown powdery spots on leaves"],
    ["Mosaic virus", "Beans, cassava, tobacco", "Mottled yellow-green leaves"],
    ["Damping off", "Seedlings", "Seedlings fall over and die"],
  ],
  "Common plant diseases",
);

const ipmFlow = flow(
  "Integrated pest management (IPM)",
  [
    [
      "Identify the pest",
      "Find out which pest or disease is attacking the crop.",
    ],
    ["Monitor regularly", "Scout the field often to catch problems early."],
    [
      "Use prevention first",
      "Clean seed, rotation and resistant varieties stop many problems.",
    ],
    [
      "Control carefully",
      "Use hand picking, traps or chemicals only when needed.",
    ],
    ["Record and learn", "Note what worked so next season is better."],
  ],
  {
    caption:
      "IPM combines prevention, monitoring and careful control to protect crops.",
  },
);

const weedRing = ring(
  "The weed problem and control cycle",
  [
    ["Weeds grow", "Weeds compete with crops for water, nutrients and light."],
    ["Yield falls", "Uncontrolled weeds reduce the harvest."],
    ["Control them", "Hand weeding, mulching or rotation suppress weeds."],
    ["Crop recovers", "With weeds controlled, the crop grows well again."],
  ],
  { caption: "Weeds must be controlled early and regularly." },
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Husbandry                                             */
/* ------------------------------------------------------------------ */

export const agriculture7ExpandB: StrandSeed = {
  slug: "crop-husbandry",
  title: "Crop Husbandry",
  subStrands: [
    /* ---------------------------------------------------------------- */
    {
      slug: "land-and-soil",
      title: "Land and Soil",
      description: "Identify soil types and prepare land for planting crops.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "soil-types-and-land-preparation",
          title: "Soil types and land preparation",
          summary:
            "Identify the main soil types in Kenya and describe the steps of preparing land for planting.",
          lesson: {
            objectives: [
              "Name the main types of soil and their properties",
              "Match soil types to suitable crops",
              "Describe the steps of land preparation for planting",
            ],
            explanation: [
              "Soil is the medium in which crops grow, and different soils suit different crops. Sandy soil is coarse and gritty, drains water quickly and suits crops like groundnuts, sweet potatoes and cassava. Clay soil is fine and sticky, holds water well and suits rice, wheat and vegetables. Loam is a balanced mixture that holds water and drains well, making it the best soil for most crops such as maize, beans and vegetables. Laterite is hard, iron-rich soil common in some parts of Kenya that needs improvement before farming.",
              "Before planting, land must be prepared. First the land is cleared of bushes, stumps and existing weeds. Then it is ploughed or dug to loosen the soil and bury weeds and residues. The surface is harrowed or levelled to break clods, and ridges, beds or rows are made to suit the crop. Manure or fertiliser is then applied before seeds or seedlings are planted.",
              "Good land preparation gives seeds a loose, fertile bed: loose soil lets roots penetrate, holds enough water without waterlogging, and allows air to reach roots. Poorly prepared land gives patchy germination, weak seedlings and low yields.",
              "Different crops need different seedbed conditions. Maize and beans do well on ridges or flat seedbeds; rice needs flooded or very moist clay; vegetables grow well on raised beds. The farmer should prepare the seedbed to match the crop and the season.",
            ],
            keyFacts: [
              {
                title: "Loam",
                statement:
                  "Balanced soil that holds water and drains well; best for most crops.",
              },
              {
                title: "Clay soil",
                statement:
                  "Fine, sticky soil that holds water; good for rice and vegetables.",
              },
              {
                title: "Ploughing",
                statement: "Turning and loosening the soil before planting.",
              },
              {
                title: "Ridging",
                statement: "Shaping soil into ridges or beds to suit the crop.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Kirinyaga has loam soil and wants to plant maize and beans. Describe how to prepare the land.",
              steps: [
                "Clear the land of weeds and bushes.",
                "Plough or dig to loosen the soil.",
                "Harrow or level and make ridges or rows.",
                "Apply manure and plant the seeds.",
              ],
              answer:
                "Clear, plough, level into ridges/rows, add manure, then plant maize and beans",
            },
            commonMistakes: [
              "Planting on unprepared, compacted soil — seeds cannot germinate well",
              "Leaving large weeds and stumps — they compete with the crop",
              "Making ridges across the slope on erodible land — worsens erosion",
            ],
            realLifeLink:
              "In Kenya's Rift Valley and central highlands, farmers prepare seedbeds each season with ox-drawn ploughs and harrows before planting maize and wheat.",
            diagrams: [soilTypes, landPrep],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil types",
              statement:
                "Sandy, clay, loam and laterite soils differ in texture and water holding.",
            },
            {
              kind: "principle",
              title: "Match crop to soil",
              statement: "Choose crops suited to the soil type and drainage.",
            },
            {
              kind: "principle",
              title: "Prepare the seedbed",
              statement:
                "Clear, loosen, level and shape the soil before planting.",
            },
          ],
          questions: [
            q1(
              "ag7b-soil-01",
              "foundation",
              "Loam soil is best for most crops because it:",
              mcq(
                [
                  "Holds no water at all",
                  "Holds water and drains well",
                  "Is always hard",
                  "Cannot grow plants",
                ],
                1,
              ),
              "Holds water and drains well",
              ["Loam balances water holding and drainage."],
            ),
            q1(
              "ag7b-soil-02",
              "foundation",
              "Clay soil is good for rice mainly because it:",
              mcq(
                [
                  "Drains instantly",
                  "Holds water well",
                  "Is very sandy",
                  "Has no nutrients",
                ],
                1,
              ),
              "Holds water well",
              ["Rice needs flooded conditions on clay."],
            ),
            q1(
              "ag7b-soil-03",
              "foundation",
              "The first step in preparing land for planting is to:",
              mcq(
                [
                  "Plant seeds",
                  "Clear the land of weeds and bushes",
                  "Harvest",
                  "Sell the crop",
                ],
                1,
              ),
              "Clear the land of weeds and bushes",
              ["Clearing comes before ploughing."],
            ),
            q1(
              "ag7b-soil-04",
              "foundation",
              "Ploughing or digging the soil helps because it:",
              mcq(
                [
                  "Makes the soil harder",
                  "Loosens soil so roots can grow and weeds are buried",
                  "Removes all water",
                  "Kills all seeds",
                ],
                1,
              ),
              "Loosens soil so roots can grow and weeds are buried",
              ["Loose soil lets roots penetrate."],
            ),
            q1(
              "ag7b-soil-05",
              "foundation",
              "Sandy soil suits crops like groundnuts because it:",
              mcq(
                [
                  "Holds too much water",
                  "Drains well and lets roots breathe",
                  "Is always wet",
                  "Has no minerals",
                ],
                1,
              ),
              "Drains well and lets roots breathe",
              ["Groundnuts need well-drained soil."],
            ),
            q1(
              "ag7b-soil-06",
              "foundation",
              "Harrowing after ploughing is done to:",
              mcq(
                [
                  "Remove all soil",
                  "Break clods and level the surface",
                  "Plant seeds by hand",
                  "Water the crop",
                ],
                1,
              ),
              "Break clods and level the surface",
              ["Harrowing levels the seedbed."],
            ),
            bq({
              key: "ag7b-soil-07",

              difficulty: "standard",

              prompt:
                "Name three steps in preparing land for planting, in order.",

              answer: text([
                "clearing the land, ploughing or digging, harrowing or levelling, making ridges or beds, then planting",
                "clear, plough, level/ridge, then plant",
              ]),

              finalAnswer:
                "Clearing, ploughing, levelling/ridging, then planting",

              steps: [
                ["List steps in order", "Clear, plough, level, plant.", "M1"],
                ["Confirm sequence", "Steps follow production order.", "A1"],
              ],
            }),
            bq({
              key: "ag7b-soil-08",

              difficulty: "standard",

              prompt: "Why is it wrong to plant seeds on hard, compacted soil?",

              answer: text([
                "roots cannot penetrate hard soil, water does not soak in and germination is poor, so the crop grows weakly or fails",
                "hard soil stops roots and water, giving poor germination",
              ]),

              finalAnswer:
                "Hard compacted soil stops roots and water, giving poor germination",

              steps: [
                ["State the problems", "Roots, water, germination.", "M1"],
                ["Conclude effect", "Weak or failed crop.", "A1"],
              ],
            }),
            q1(
              "ag7b-soil-09",
              "standard",
              "Which crop suits clay soil best?",
              mcq(["Cassava", "Rice", "Groundnuts", "Sweet potatoes"], 1),
              "Rice",
              ["Rice needs waterlogged clay."],
            ),
            bq({
              key: "ag7b-soil-10",
              difficulty: "standard",
              prompt:
                "A farmer has a bushy, weed-covered plot. Describe how she should prepare it for planting maize.",
              answer: text([
                "clear bushes and weeds, plough or dig the soil, level or make ridges, add manure, then plant maize seeds at the right spacing",
                "clear, plough, ridge/level, manure, plant",
              ]),
              finalAnswer:
                "Clear the plot, plough, make ridges, add manure and plant maize",
              steps: [
                ["Clear the plot", "Remove bushes and weeds.", "M1"],
                [
                  "Prepare soil and plant",
                  "Plough, ridge, manure, plant.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-soil-11",
              "standard",
              "Laterite soil needs improvement before farming mainly because it:",
              mcq(
                [
                  "Is too fertile",
                  "Is hard and poor in nutrients when dry",
                  "Holds too much water",
                  "Is always sandy",
                ],
                1,
              ),
              "Is hard and poor in nutrients when dry",
              ["Laterite must be broken up and fertilised."],
            ),
            q1(
              "ag7b-soil-12",
              "standard",
              "Ridges or beds are made after levelling mainly to:",
              mcq(
                [
                  "Waste soil",
                  "Suit the crop's planting needs and improve drainage",
                  "Stop all rain",
                  "Hide seeds",
                ],
                1,
              ),
              "Suit the crop's planting needs and improve drainage",
              ["Seedbed shape matches the crop."],
            ),
            q1(
              "ag7b-soil-13",
              "standard",
              "Which soil type drains water fastest?",
              mcq(["Clay", "Sandy", "Loam", "Peat"], 1),
              "Sandy",
              ["Sandy soil has large particles and drains fast."],
            ),
            q1(
              "ag7b-soil-14",
              "standard",
              "Manure or fertiliser is applied during land preparation to:",
              mcq(
                [
                  "Make soil harder",
                  "Supply nutrients the crop needs",
                  "Kill all seeds",
                  "Cover the land with grass",
                ],
                1,
              ),
              "Supply nutrients the crop needs",
              ["Fertiliser feeds the growing crop."],
            ),
            bq({
              key: "ag7b-soil-15",
              difficulty: "standard",
              prompt:
                "Explain why loose soil is important for seed germination.",
              answer: text([
                "loose soil lets the seed swell, the root push down and the shoot push up; it holds moisture around the seed and lets air reach it",
                "loose soil lets roots and shoots emerge and holds moisture for germination",
              ]),
              finalAnswer:
                "Loose soil lets the root and shoot emerge and holds moisture for germination",
              steps: [
                ["Describe seed needs", "Moisture, air, room to grow.", "M1"],
                ["Link to loose soil", "Loose soil provides all three.", "A1"],
              ],
            }),
            q1(
              "ag7b-soil-16",
              "advanced",
              "A farmer plants maize on a steep slope and makes ridges up and down the slope. This is wrong because it:",
              mcq(
                [
                  "Helps the crop",
                  "Channels rainwater downhill and worsens soil erosion",
                  "Makes soil fertile",
                  "Stops weeds",
                ],
                1,
              ),
              "Channels rainwater downhill and worsens soil erosion",
              ["Ridges should follow the contour on slopes."],
            ),
            q1(
              "ag7b-soil-17",
              "advanced",
              "A seedbed has patchy germination — some areas grow well, others poorly. The most likely cause is:",
              mcq(
                [
                  "Too much seed",
                  "Uneven soil preparation, poor seed or uneven moisture",
                  "Too much water everywhere",
                  "Too many weeds only",
                ],
                1,
              ),
              "Uneven soil preparation, poor seed or uneven moisture",
              ["Patchiness points to uneven seedbed conditions."],
            ),
            bq({
              key: "ag7b-soil-18",
              difficulty: "advanced",
              prompt:
                "Compare the suitability of sandy, clay and loam soils for growing vegetables, and recommend the best soil.",
              answer: text([
                "sandy drains too fast and dries out; clay holds water but may waterlog; loam holds water and drains well, giving steady moisture and nutrients, so it is best for vegetables",
                "loam is best — balanced water holding and drainage",
              ]),
              finalAnswer:
                "Loam is best for vegetables; sandy drains too fast and clay may waterlog",
              steps: [
                [
                  "Compare sandy and clay",
                  "Sandy dries, clay waterlogs.",
                  "M1",
                ],
                [
                  "Recommend loam",
                  "Balanced properties suit vegetables.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-soil-19",
              "foundation",
              "Why should land be cleared of perennial weeds before planting?",
              mcq(
                [
                  "Weeds help crops grow",
                  "Perennial weeds regrow and compete with the crop for water and nutrients",
                  "Weeds add fertility",
                  "Weeds attract rain",
                ],
                1,
              ),
              "Perennial weeds regrow and compete with the crop for water and nutrients",
              ["Weeds steal resources from the crop."],
            ),
            q1(
              "ag7b-soil-20",
              "foundation",
              "A farmer levels his field but leaves it flat with no ridges or beds. For vegetables, this may cause:",
              mcq(
                [
                  "Better growth always",
                  "Poor drainage and waterlogging in wet areas",
                  "More nutrients",
                  "Less weeds",
                ],
                1,
              ),
              "Poor drainage and waterlogging in wet areas",
              ["Raised beds help drainage for vegetables."],
            ),
            bq({
              key: "ag7b-soil-21",
              difficulty: "advanced",
              prompt:
                "Design a land preparation plan for a school garden that will grow sukuma wiki and onions, explaining each step.",
              answer: text([
                "clear the plot of weeds and stones; dig and loosen the soil; mix in manure or compost; make raised beds for sukuma wiki and well-drained rows for onions; level and plant",
                "clear, dig, manure, beds/rows, plant",
              ]),
              finalAnswer:
                "Clear, dig, add manure, make beds/rows suited to each crop, then plant",
              steps: [
                ["Give preparation steps", "Clear, dig, manure, shape.", "M1"],
                [
                  "Match beds to crops",
                  "Raised beds for sukuma wiki, rows for onions.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-soil-22",
              "foundation",
              "The best time to clear and plough land before planting is:",
              mcq(
                [
                  "During heavy rain on wet soil",
                  "Early in the rainy season while soil is moist but not waterlogged",
                  "In the middle of the dry season on hard soil",
                  "After harvest when soil is dusty",
                ],
                1,
              ),
              "Early in the rainy season while soil is moist but not waterlogged",
              ["Moist workable soil ploughs best."],
            ),
            q1(
              "ag7b-soil-23",
              "foundation",
              "Compacted soil from repeated foot traffic is a problem because it:",
              mcq(
                [
                  "Improves drainage",
                  "Stops air and water reaching roots, weakening crops",
                  "Adds nutrients",
                  "Prevents weeds",
                ],
                1,
              ),
              "Stops air and water reaching roots, weakening crops",
              ["Compaction reduces root growth."],
            ),
            bq({
              key: "ag7b-soil-24",
              difficulty: "advanced",
              prompt:
                "A farmer finds his field has both sandy patches and a clay patch. Explain how he can manage this for a mixed vegetable garden.",
              answer: text([
                "plant water-loving crops like sukuma wiki in the clay area where moisture is held; plant drought-tolerant crops like sweet potatoes or cassava in sandy areas; add manure to improve both and make beds to manage drainage",
                "match crops to soil patches: water-lovers in clay, drought-tolerant in sand",
              ]),
              finalAnswer:
                "Plant water-loving crops in clay and drought-tolerant crops in sandy patches; improve with manure",
              steps: [
                [
                  "Match crops to soil",
                  "Clay for water-lovers, sand for drought-tolerant.",
                  "M1",
                ],
                [
                  "Add improvement",
                  "Manure and beds improve both areas.",
                  "A1",
                ],
              ],
            }),
          ],
        }),

        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "soil-fertility-and-manuring",
          title: "Soil fertility and manuring",
          summary:
            "Describe how manure, compost and fertilisers improve soil fertility for better crops.",
          lesson: {
            objectives: [
              "Explain what soil fertility means",
              "Describe farmyard manure, compost and green manure",
              "Explain the role of chemical fertilisers",
            ],
            explanation: [
              "Soil fertility is the ability of soil to supply the nutrients plants need. Continuous cropping removes nutrients, so soil must be replenished. Farmers add manure, compost and fertilisers to keep soil fertile and maintain good yields.",
              "Farmyard manure is dung and urine from animals, often mixed with bedding straw. It adds nutrients and improves soil structure. Compost is made by rotting plant and kitchen waste — layers of wet and dry materials are kept moist and turned until they become dark, crumbly humus. Green manure is a crop, often a legume like beans or crotalaria, that is grown and ploughed back into the soil before flowering, adding nitrogen and organic matter.",
              "Chemical fertilisers supply nutrients quickly. Common fertilisers in Kenya include CAN (calcium ammonium nitrate) for nitrogen and DAP (diammonium phosphate) for phosphorus. Fertilisers should be applied at the right rate and placed near the roots — too much wastes money and can burn plants.",
              "Good fertility management combines organic and inorganic inputs. Manure and compost improve soil structure over time while fertilisers give a quick nutrient boost. A soil test can show which nutrients are lacking so the right input is used.",
            ],
            keyFacts: [
              {
                title: "Farmyard manure",
                statement:
                  "Animal dung and urine mixed with bedding; adds nutrients and improves soil.",
              },
              {
                title: "Compost",
                statement: "Rotten plant and kitchen waste made into humus.",
              },
              {
                title: "Green manure",
                statement:
                  "A legume crop ploughed back into soil to add nitrogen.",
              },
              {
                title: "CAN and DAP",
                statement:
                  "Common fertilisers supplying nitrogen and phosphorus.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's maize yields are falling after three seasons. Suggest two ways to restore soil fertility and explain each.",
              steps: [
                "Add farmyard manure or compost to replace lost nutrients.",
                "Apply CAN or DAP fertiliser for quick nutrients.",
                "Alternatively grow a legume as green manure.",
              ],
              answer:
                "Add manure/compost and fertiliser, or grow a legume green manure",
            },
            commonMistakes: [
              "Using fresh, undried manure — it can burn plants and carry weed seeds",
              "Applying too much fertiliser — wastes money and burns roots",
              "Compost heaps left too dry — nothing rots without moisture",
            ],
            realLifeLink:
              "Kenyan smallholders often combine kraal manure from zero-grazing cattle with bought CAN fertiliser to keep maize fields productive.",
            diagrams: [fertilityTable, compostFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil fertility",
              statement:
                "The ability of soil to supply the nutrients plants need.",
            },
            {
              kind: "principle",
              title: "Replace what crops remove",
              statement:
                "Manure, compost and fertiliser replace nutrients taken by harvests.",
            },
            {
              kind: "principle",
              title: "Right rate",
              statement:
                "Apply fertiliser at recommended rates near roots to avoid waste and burn.",
            },
          ],
          questions: [
            q1(
              "ag7b-fert-01",
              "foundation",
              "Soil fertility means:",
              mcq(
                [
                  "The colour of soil",
                  "The ability of soil to supply nutrients to plants",
                  "The amount of sand",
                  "The depth of soil",
                ],
                1,
              ),
              "The ability of soil to supply nutrients to plants",
              ["Fertility is about nutrients for crops."],
            ),
            q1(
              "ag7b-fert-02",
              "foundation",
              "Farmyard manure is made from:",
              mcq(
                [
                  "Plastic bags",
                  "Animal dung and urine mixed with bedding",
                  "Rock pieces",
                  "Plastic bottles",
                ],
                1,
              ),
              "Animal dung and urine mixed with bedding",
              ["Manure comes from livestock waste."],
            ),
            q1(
              "ag7b-fert-03",
              "foundation",
              "Compost is made by rotting:",
              mcq(["Plastic", "Plant and kitchen waste", "Metal", "Glass"], 1),
              "Plant and kitchen waste",
              ["Compost comes from organic waste."],
            ),
            q1(
              "ag7b-fert-04",
              "foundation",
              "Green manure is:",
              mcq(
                [
                  "A type of grass",
                  "A legume crop ploughed back into the soil",
                  "Chemical fertiliser",
                  "Animal feed",
                ],
                1,
              ),
              "A legume crop ploughed back into the soil",
              ["Green manure adds nitrogen to soil."],
            ),
            q1(
              "ag7b-fert-05",
              "foundation",
              "CAN fertiliser mainly supplies:",
              mcq(["Water", "Nitrogen", "Sand", "Seeds"], 1),
              "Nitrogen",
              ["CAN is a nitrogen fertiliser."],
            ),
            q1(
              "ag7b-fert-06",
              "foundation",
              "DAP fertiliser mainly supplies:",
              mcq(["Chlorine", "Phosphorus", "Sugar", "Oxygen"], 1),
              "Phosphorus",
              ["DAP is a phosphorus fertiliser."],
            ),
            bq({
              key: "ag7b-fert-07",

              difficulty: "standard",

              prompt: "Why do farmers add manure to soil?",

              answer: text([
                "manure adds nutrients and improves soil structure so crops grow better",
                "manure feeds the soil and improves its structure",
              ]),

              finalAnswer: "Manure adds nutrients and improves soil structure",

              steps: [
                ["State nutrient benefit", "Adds nutrients.", "M1"],
                ["State structure benefit", "Improves soil structure.", "A1"],
              ],
            }),
            q1(
              "ag7b-fert-08",
              "standard",
              "A compost heap must be kept moist because:",
              mcq(
                [
                  "Moisture makes it heavy",
                  "Microbes need moisture to break down the materials",
                  "It stops animals eating it",
                  "It adds colour",
                ],
                1,
              ),
              "Microbes need moisture to break down the materials",
              ["Decomposition needs moisture."],
            ),
            q1(
              "ag7b-fert-09",
              "standard",
              "Turning a compost heap regularly helps because it:",
              mcq(
                [
                  "Makes it smell worse",
                  "Adds air so decomposition is faster",
                  "Stops all rotting",
                  "Adds plastic",
                ],
                1,
              ),
              "Adds air so decomposition is faster",
              ["Aeration speeds composting."],
            ),
            bq({
              key: "ag7b-fert-10",
              difficulty: "standard",
              prompt:
                "Describe how a farmer can make compost from farm and kitchen waste.",
              answer: text([
                "layer wet and dry materials (kitchen waste, crop residues, grass, manure) in a pit or heap, keep moist, turn every few weeks until dark crumbly humus forms",
                "layer materials, keep moist, turn regularly until humus forms",
              ]),
              finalAnswer:
                "Layer wet and dry waste, keep moist and turn until dark crumbly compost forms",
              steps: [
                ["Layer materials", "Wet and dry organic waste.", "M1"],
                ["Maintain and use", "Keep moist, turn, use when ready.", "A1"],
              ],
            }),
            q1(
              "ag7b-fert-11",
              "standard",
              "Green manure adds nitrogen to soil mainly because:",
              mcq(
                [
                  "It is made of plastic",
                  "Legume plants fix nitrogen from the air into the soil",
                  "It is always dry",
                  "It kills all microbes",
                ],
                1,
              ),
              "Legume plants fix nitrogen from the air into the soil",
              ["Legumes add nitrogen naturally."],
            ),
            q1(
              "ag7b-fert-12",
              "standard",
              "Applying too much chemical fertiliser can:",
              mcq(
                [
                  "Improve the crop always",
                  "Burn plants, waste money and pollute water",
                  "Make soil harder",
                  "Stop rain",
                ],
                1,
              ),
              "Burn plants, waste money and pollute water",
              ["Excess fertiliser harms plants and environment."],
            ),
            q1(
              "ag7b-fert-13",
              "standard",
              "Fertiliser should be placed:",
              mcq(
                [
                  "On leaves only",
                  "Near the roots where plants can take it up",
                  "In the river",
                  "On top of weeds",
                ],
                1,
              ),
              "Near the roots where plants can take it up",
              ["Root-zone placement is most effective."],
            ),
            q1(
              "ag7b-fert-14",
              "standard",
              "Crop yields falling after several seasons usually means:",
              mcq(
                [
                  "Soil is too fertile",
                  "Soil nutrients have been used up and need replacing",
                  "Too much rain",
                  "Too many seeds",
                ],
                1,
              ),
              "Soil nutrients have been used up and need replacing",
              ["Continuous cropping depletes nutrients."],
            ),
            bq({
              key: "ag7b-fert-15",
              difficulty: "standard",
              prompt:
                "Explain the difference between organic manure and chemical fertiliser.",
              answer: text([
                "manure and compost are organic, improve soil structure and release nutrients slowly; chemical fertilisers supply nutrients quickly but do not improve soil structure and can burn plants if overused",
                "manure is slow and improves soil; fertiliser is fast but does not build soil",
              ]),
              finalAnswer:
                "Manure improves soil and releases slowly; fertiliser gives quick nutrients but does not build soil",
              steps: [
                ["Describe manure", "Organic, slow, builds soil.", "M1"],
                [
                  "Describe fertiliser",
                  "Quick nutrients, no soil building.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-fert-16",
              "foundation",
              "Fresh animal manure should be composted or dried before applying because fresh manure can:",
              mcq(
                [
                  "Improve plants instantly",
                  "Burn plants with ammonia and carry weed seeds and germs",
                  "Add water",
                  "Stop growth",
                ],
                1,
              ),
              "Burn plants with ammonia and carry weed seeds and germs",
              ["Fresh manure must be aged or composted."],
            ),
            q1(
              "ag7b-fert-17",
              "foundation",
              "A soil test is useful because it:",
              mcq(
                [
                  "Costs nothing always",
                  "Shows which nutrients are lacking so the right fertiliser is used",
                  "Removes weeds",
                  "Water the crop",
                ],
                1,
              ),
              "Shows which nutrients are lacking so the right fertiliser is used",
              ["Testing targets fertiliser use."],
            ),
            bq({
              key: "ag7b-fert-18",
              difficulty: "advanced",
              prompt:
                "A farmer wants to reduce spending on fertiliser. Suggest two ways and justify each.",
              answer: text([
                "make and use compost and farmyard manure — free nutrients that also improve soil; grow legumes as green manure — adds nitrogen at no cost; apply fertiliser only where needed based on a soil test",
                "use compost/manure and legumes to cut fertiliser costs",
              ]),
              finalAnswer:
                "Use compost, manure and green manures, and fertilise only as needed — all cut costs",
              steps: [
                ["Give organic option", "Compost, manure, legumes.", "M1"],
                [
                  "Give targeted option",
                  "Soil test guides fertiliser use.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-fert-19",
              "foundation",
              "Nitrogen is especially important for crops because it:",
              mcq(
                [
                  "Makes soil red",
                  "Promotes leaf and stem growth",
                  "Stops all pests",
                  "Hardens seeds",
                ],
                1,
              ),
              "Promotes leaf and stem growth",
              ["Nitrogen drives vegetative growth."],
            ),
            q1(
              "ag7b-fert-20",
              "advanced",
              "Phosphorus in fertiliser mainly helps:",
              mcq(
                [
                  "Leaf colour only",
                  "Root development, flowering and fruit/seed formation",
                  "Stop rain",
                  "Kill weeds",
                ],
                1,
              ),
              "Root development, flowering and fruit/seed formation",
              ["Phosphorus supports roots, flowers and seeds."],
            ),
            bq({
              key: "ag7b-fert-21",
              difficulty: "advanced",
              prompt:
                "Explain why combining manure with chemical fertiliser is better than using either alone.",
              answer: text([
                "manure improves soil structure and releases nutrients slowly for long-term fertility; fertiliser gives quick nutrients for immediate growth; together they give quick and lasting fertility",
                "manure builds soil slowly, fertiliser feeds quickly — together best",
              ]),
              finalAnswer:
                "Manure builds soil and fertiliser feeds quickly — together they give quick and lasting fertility",
              steps: [
                ["Explain manure role", "Slow, builds structure.", "M1"],
                ["Explain fertiliser role", "Fast nutrients.", "M1"],
                ["Combine", "Quick plus lasting fertility.", "A1"],
              ],
            }),
            q1(
              "ag7b-fert-22",
              "foundation",
              "Legumes improve soil mainly because they:",
              mcq(
                [
                  "Need no water",
                  "Fix nitrogen from the air with root nodules",
                  "Kill all weeds",
                  "Produce sand",
                ],
                1,
              ),
              "Fix nitrogen from the air with root nodules",
              ["Root nodules house nitrogen-fixing bacteria."],
            ),
            q1(
              "ag7b-fert-23",
              "advanced",
              "Compost is ready to use when it is:",
              mcq(
                [
                  "Still hot and fresh",
                  "Dark, crumbly and earthy-smelling",
                  "Full of plastic",
                  "White and hard",
                ],
                1,
              ),
              "Dark, crumbly and earthy-smelling",
              ["Finished compost is dark and crumbly."],
            ),
            bq({
              key: "ag7b-fert-24",
              difficulty: "advanced",
              prompt:
                "A school garden has poor soil. Design a fertility plan using at least three inputs and explain the role of each.",
              answer: text([
                "add farmyard manure for nutrients and structure; make compost from garden waste; plant beans as green manure to add nitrogen; use CAN or DAP sparingly for quick nutrients",
                "manure, compost, green manure and fertiliser each add nutrients or improve soil",
              ]),
              finalAnswer:
                "Manure, compost, legume green manure and targeted fertiliser together rebuild fertility",
              steps: [
                ["Give inputs", "Manure, compost, legumes, fertiliser.", "M1"],
                [
                  "Explain roles",
                  "Nutrients, structure, nitrogen, quick boost.",
                  "A1",
                ],
              ],
              notes: ["Accept any three sensible inputs with explanation."],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      slug: "planting-and-crop-management",
      title: "Planting and Crop Management",
      description:
        "Select good seed, plant crops correctly and manage them through rotation and intercropping.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "seeds-and-planting-methods",
          title: "Seeds and planting methods",
          summary:
            "Select quality seed and choose the right planting method for different crops.",
          lesson: {
            objectives: [
              "Explain what makes a good seed",
              "Describe broadcasting, drilling, transplanting and dibbling",
              "Explain germination and the care seedlings need",
            ],
            explanation: [
              "Good seed is the start of a good crop. Quality seed is clean, dry, free from weed seeds and pests, and comes from a healthy, high-yielding crop. Seed should be stored dry and cool so it stays viable — able to germinate — until planting.",
              "There are several planting methods. Broadcasting scatters seed by hand over the field — quick for small grains and grasses but gives uneven spacing. Drilling places seeds in rows at set spacing and depth — best for maize, beans and many vegetables because it gives even stands and easy weeding. Transplanting moves seedlings raised in a nursery to the field — used for tomatoes, cabbage, tea and coffee. Dibbling drops seeds or seedlings into holes at set spacing — good for vegetables and tuber sets.",
              "For a seed to grow it must germinate — swell, send out a root and a shoot. Germination needs moisture, warmth and oxygen. After germination, seedlings need thinning to the right spacing, watering, weeding and protection from pests so they grow into strong plants.",
              "Spacing matters: crops planted too close compete for light, water and nutrients; too far apart wastes land. The correct spacing depends on the crop — maize needs wider spacing than sukuma wiki. Following recommended spacing gives the best yield.",
            ],
            keyFacts: [
              {
                title: "Quality seed",
                statement:
                  "Clean, dry, pest-free seed from a healthy crop, stored dry and cool.",
              },
              {
                title: "Germination",
                statement:
                  "The seed swelling and sending out root and shoot; needs moisture and warmth.",
              },
              {
                title: "Drilling",
                statement: "Planting seeds in rows at set spacing and depth.",
              },
              {
                title: "Transplanting",
                statement: "Moving nursery seedlings to the field.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to plant tomatoes in a school garden. Recommend a method and explain why.",
              steps: [
                "Raise tomato seedlings in a nursery.",
                "Transplant them to the field at the right spacing.",
                "Water, weed and protect them as they grow.",
              ],
              answer:
                "Transplant tomato seedlings from a nursery to the field at correct spacing",
            },
            commonMistakes: [
              "Using old or damp seed — poor germination and weak crops",
              "Broadcasting crops that need precise spacing — uneven growth",
              "Planting too deep or too shallow — seeds fail to germinate",
            ],
            realLifeLink:
              "Kenyan vegetable farmers raise tomato and cabbage seedlings in nurseries and transplant them to fields, giving earlier harvests than direct seeding.",
            diagrams: [plantingMethods, germinationNet],
          },
          principles: [
            {
              kind: "definition",
              title: "Germination",
              statement:
                "The process by which a seed sprouts and begins to grow.",
            },
            {
              kind: "principle",
              title: "Quality seed",
              statement: "Clean, dry, viable seed gives the best stand.",
            },
            {
              kind: "principle",
              title: "Right method",
              statement: "Choose the planting method that suits the crop.",
            },
          ],
          questions: [
            q1(
              "ag7b-seed-01",
              "foundation",
              "Good seed for planting should be:",
              mcq(
                [
                  "Wet and mouldy",
                  "Clean, dry and free from pests",
                  "Mixed with stones",
                  "Old and cracked",
                ],
                1,
              ),
              "Clean, dry and free from pests",
              ["Quality seed is clean and viable."],
            ),
            q1(
              "ag7b-seed-02",
              "foundation",
              "Germination is the process of:",
              mcq(
                [
                  "Harvesting",
                  "A seed swelling and sending out root and shoot",
                  "Selling seed",
                  "Making compost",
                ],
                1,
              ),
              "A seed swelling and sending out root and shoot",
              ["Germination starts growth."],
            ),
            q1(
              "ag7b-seed-03",
              "foundation",
              "Broadcasting is planting by:",
              mcq(
                [
                  "Placing seeds in rows",
                  "Scattering seed by hand over the field",
                  "Digging holes",
                  "Transplanting seedlings",
                ],
                1,
              ),
              "Scattering seed by hand over the field",
              ["Broadcasting scatters seed."],
            ),
            q1(
              "ag7b-seed-04",
              "foundation",
              "Drilling means planting seeds:",
              mcq(
                [
                  "In a heap",
                  "In rows at set spacing and depth",
                  "In water",
                  "On leaves",
                ],
                1,
              ),
              "In rows at set spacing and depth",
              ["Drilling gives even rows."],
            ),
            q1(
              "ag7b-seed-05",
              "foundation",
              "Transplanting is:",
              mcq(
                [
                  "Harvesting",
                  "Moving seedlings from a nursery to the field",
                  "Making compost",
                  "Selling seed",
                ],
                1,
              ),
              "Moving seedlings from a nursery to the field",
              ["Transplanting uses nursery seedlings."],
            ),
            q1(
              "ag7b-seed-06",
              "foundation",
              "Seed should be stored:",
              mcq(["In water", "Dry and cool", "In the sun", "In mud"], 1),
              "Dry and cool",
              ["Dry cool storage keeps seed viable."],
            ),
            bq({
              key: "ag7b-seed-07",

              difficulty: "standard",

              prompt: "Name two factors needed for seed germination.",

              answer: text([
                "moisture/water and warmth; also oxygen",
                "water and warmth",
              ]),

              finalAnswer: "Moisture and warmth (and oxygen)",

              steps: [
                ["List factors", "Moisture, warmth, oxygen.", "M1"],
                ["Confirm two", "Any two correct factors.", "A1"],
              ],
            }),
            q1(
              "ag7b-seed-08",
              "standard",
              "Which planting method suits maize best?",
              mcq(
                [
                  "Broadcasting only",
                  "Drilling in rows at set spacing",
                  "Dibbling in water",
                  "Transplanting from a nursery",
                ],
                1,
              ),
              "Drilling in rows at set spacing",
              ["Maize is drilled in rows."],
            ),
            q1(
              "ag7b-seed-09",
              "standard",
              "Tomatoes and cabbage are usually established by:",
              mcq(
                [
                  "Broadcasting",
                  "Transplanting seedlings",
                  "Dibbling tubers",
                  "Planting in water",
                ],
                1,
              ),
              "Transplanting seedlings",
              ["These crops use nursery seedlings."],
            ),
            bq({
              key: "ag7b-seed-10",
              difficulty: "standard",
              prompt:
                "Describe the steps a farmer follows to plant maize by drilling.",
              answer: text([
                "prepare the seedbed, mark rows, drill seeds at recommended spacing and depth, cover lightly, then water if needed",
                "prepare bed, drill at spacing and depth, cover and water",
              ]),
              finalAnswer:
                "Prepare seedbed, drill at correct spacing and depth, cover and water",
              steps: [
                ["Prepare seedbed", "Loosen and level soil.", "M1"],
                [
                  "Drill and cover",
                  "Correct spacing/depth, cover, water.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-seed-11",
              "standard",
              "After germination, seedlings may need thinning because:",
              mcq(
                [
                  "They grow too fast",
                  "Too many seedlings compete for light, water and nutrients",
                  "They are too tall",
                  "They need more sun",
                ],
                1,
              ),
              "Too many seedlings compete for light, water and nutrients",
              ["Thinning gives each plant space."],
            ),
            q1(
              "ag7b-seed-12",
              "standard",
              "Dibbling is planting by:",
              mcq(
                [
                  "Scattering seed",
                  "Dropping seeds or seedlings into holes",
                  "Ploughing",
                  "Harvesting",
                ],
                1,
              ),
              "Dropping seeds or seedlings into holes",
              ["Dibbling places seed in holes."],
            ),
            q1(
              "ag7b-seed-13",
              "standard",
              "Planting seeds too deep usually causes:",
              mcq(
                [
                  "Faster growth",
                  "Poor germination because the shoot cannot reach the surface",
                  "More weeds",
                  "Better yield",
                ],
                1,
              ),
              "Poor germination because the shoot cannot reach the surface",
              ["Depth must suit the seed."],
            ),
            q1(
              "ag7b-seed-14",
              "standard",
              "Crops planted too close together will:",
              mcq(
                [
                  "Yield more",
                  "Compete for light, water and nutrients and give poor yield",
                  "Grow taller always",
                  "Need no water",
                ],
                1,
              ),
              "Compete for light, water and nutrients and give poor yield",
              ["Overcrowding reduces yield."],
            ),
            bq({
              key: "ag7b-seed-15",
              difficulty: "standard",
              prompt:
                "Explain why transplanting is preferred for vegetables like tomatoes.",
              answer: text([
                "seedlings raised in a nursery are protected early and transplanted when strong, giving earlier, more uniform and better yields than direct seeding",
                "nursery seedlings are protected and give earlier uniform growth",
              ]),
              finalAnswer:
                "Transplanting protects young plants and gives earlier, more uniform growth",
              steps: [
                ["Describe nursery advantage", "Protected early growth.", "M1"],
                ["State outcome", "Earlier uniform yield.", "A1"],
              ],
            }),
            q1(
              "ag7b-seed-16",
              "advanced",
              "A farmer's maize germinates poorly despite good seed. The most likely cause is:",
              mcq(
                [
                  "Too much light",
                  "Dry soil at planting, seeds too deep, or soil too cold",
                  "Too much manure",
                  "Too many rows",
                ],
                1,
              ),
              "Dry soil at planting, seeds too deep, or soil too cold",
              ["Germination needs moisture, warmth and correct depth."],
            ),
            q1(
              "ag7b-seed-17",
              "advanced",
              "Broadcasting is less suitable than drilling for most crops because it:",
              mcq(
                [
                  "Uses too much seed only",
                  "Gives uneven spacing, uneven growth and harder weeding",
                  "Is too expensive",
                  "Needs no soil",
                ],
                1,
              ),
              "Gives uneven spacing, uneven growth and harder weeding",
              ["Even spacing improves yield and weeding."],
            ),
            bq({
              key: "ag7b-seed-18",
              difficulty: "advanced",
              prompt:
                "Compare broadcasting and drilling in terms of seed use, spacing and ease of weeding.",
              answer: text([
                "broadcasting scatters seed wastefully with uneven spacing and hard weeding; drilling places seed precisely at set spacing and depth, saving seed, giving even growth and easy weeding",
                "drilling saves seed, gives even spacing and easier weeding; broadcasting is uneven",
              ]),
              finalAnswer:
                "Drilling saves seed, gives even spacing and easier weeding; broadcasting is uneven",
              steps: [
                [
                  "Compare seed use and spacing",
                  "Broadcast uneven, drill precise.",
                  "M1",
                ],
                ["Compare weeding", "Drilled rows weed easier.", "A1"],
              ],
            }),
            q1(
              "ag7b-seed-19",
              "foundation",
              "Seed viability declines over time mainly because:",
              mcq(
                [
                  "Seeds get stronger",
                  "The embryo dies or weakens, especially if stored moist or hot",
                  "Seeds multiply",
                  "Seeds turn to manure",
                ],
                1,
              ),
              "The embryo dies or weakens, especially if stored moist or hot",
              ["Poor storage kills seed viability."],
            ),
            q1(
              "ag7b-seed-20",
              "foundation",
              "A nursery bed for tomato seedlings should be:",
              mcq(
                [
                  "Dry and hard",
                  "Moist, shaded and protected from pests",
                  "Full of stones",
                  "Underwater",
                ],
                1,
              ),
              "Moist, shaded and protected from pests",
              ["Seedlings need gentle protected conditions."],
            ),
            bq({
              key: "ag7b-seed-21",
              difficulty: "advanced",
              prompt:
                "Explain the care seedlings need from germination until transplanting or establishment.",
              answer: text([
                "keep soil moist, thin to correct spacing, weed regularly, protect from pests and harsh sun, and harden off before transplanting",
                "water, thin, weed, protect and harden off seedlings",
              ]),
              finalAnswer:
                "Keep moist, thin, weed, protect and harden off before transplanting",
              steps: [
                ["List care needs", "Water, thin, weed, protect.", "M1"],
                ["Add hardening", "Harden off before transplant.", "A1"],
              ],
            }),
            q1(
              "ag7b-seed-22",
              "foundation",
              "Planting at the recommended spacing mainly ensures:",
              mcq(
                [
                  "More weeds",
                  "Each plant gets enough light, water and nutrients for best yield",
                  "Less harvest",
                  "Faster weeds",
                ],
                1,
              ),
              "Each plant gets enough light, water and nutrients for best yield",
              ["Correct spacing maximises yield."],
            ),
            q1(
              "ag7b-seed-23",
              "foundation",
              "Buying certified seed is better than saving seed from a poor crop because certified seed is:",
              mcq(
                [
                  "Always free",
                  "Guaranteed clean, viable and pest-free",
                  "Heavier only",
                  "Never available",
                ],
                1,
              ),
              "Guaranteed clean, viable and pest-free",
              ["Certified seed gives reliable germination."],
            ),
            bq({
              key: "ag7b-seed-24",
              difficulty: "advanced",
              prompt:
                "A farmer has limited seed. Advise on spacing and method to maximise the harvest from that seed.",
              answer: text([
                "use drilling to place seed precisely at recommended spacing and depth so no seed is wasted; thin to correct spacing after germination; water and weed so every plant survives",
                "drill precisely, thin correctly and care for every plant",
              ]),
              finalAnswer:
                "Drill at correct spacing, thin properly and care for plants so seed is not wasted",
              steps: [
                ["Choose precise method", "Drilling saves seed.", "M1"],
                ["Care for plants", "Thin, water, weed for survival.", "A1"],
              ],
            }),
          ],
        }),

        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "crop-rotation-and-intercropping",
          title: "Crop rotation and intercropping",
          summary:
            "Use crop rotation, legume rotation and intercropping to keep soil fertile and reduce pests.",
          lesson: {
            objectives: [
              "Explain crop rotation and its benefits",
              "Explain intercropping and its advantages",
              "Choose suitable crop sequences",
            ],
            explanation: [
              "Continuous cropping of the same crop on the same land exhausts soil nutrients and builds up pests and diseases. Crop rotation means growing different crops in the same field in sequence — for example maize one season, beans the next, then vegetables. This restores soil fertility and breaks pest and disease cycles because pests that attack one crop often cannot survive on another.",
              "Legume rotation is especially valuable: legumes such as beans, peas and groundnuts have root nodules containing bacteria that fix nitrogen from the air into the soil. Following a cereal like maize with a legume naturally fertilises the field for the next crop, reducing the need for bought fertiliser.",
              "Intercropping means growing two or more crops together in the same field at the same time — for example maize with beans, or sorghum with cowpeas. The crops may use different levels of soil nutrients and light, so the land produces more. Intercropping also reduces pest damage because pests find it harder to locate their host crop, and it gives some protection against total crop failure.",
              "Green manure is a related practice: a legume or other crop is grown and then ploughed back into the soil before flowering, adding nitrogen and organic matter. Crop rotation, legume rotation, intercropping and green manure together form a sustainable system that keeps soil fertile without relying only on chemicals.",
            ],
            keyFacts: [
              {
                title: "Crop rotation",
                statement:
                  "Growing different crops in sequence on the same land to restore fertility and break pests.",
              },
              {
                title: "Legume rotation",
                statement:
                  "Following a cereal with a legume to add nitrogen to the soil.",
              },
              {
                title: "Intercropping",
                statement:
                  "Growing two or more crops together in the same field.",
              },
              {
                title: "Green manure",
                statement: "A crop ploughed back into soil to add nutrients.",
              },
            ],
            workedExample: {
              problem:
                "A farmer has grown maize on the same plot for three years and yields are falling. Suggest a rotation plan and explain the benefit.",
              steps: [
                "Next season plant beans or another legume.",
                "The legume fixes nitrogen and breaks maize pest cycles.",
                "Follow with a vegetable or another cereal.",
              ],
              answer:
                "Rotate maize with beans/legumes to restore nitrogen and break pest cycles",
            },
            commonMistakes: [
              "Growing the same crop year after year — soil exhausts and pests build up",
              "Planting two crops that compete for the same nutrients together",
              "Thinking rotation is only for big farms — it works on small plots too",
            ],
            realLifeLink:
              "Smallholder farmers across Kenya commonly intercrop maize with beans or grow beans after maize to maintain soil fertility without buying fertiliser.",
            diagrams: [rotationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Crop rotation",
              statement:
                "Growing different crops in sequence on the same land.",
            },
            {
              kind: "definition",
              title: "Intercropping",
              statement:
                "Growing two or more crops together in the same field.",
            },
            {
              kind: "principle",
              title: "Legumes fix nitrogen",
              statement:
                "Legume crops add nitrogen to the soil for the next crop.",
            },
          ],
          questions: [
            q1(
              "ag7b-rot-01",
              "foundation",
              "Crop rotation means:",
              mcq(
                [
                  "Planting many crops randomly",
                  "Growing different crops in sequence on the same land",
                  "Harvesting twice",
                  "Selling crops",
                ],
                1,
              ),
              "Growing different crops in sequence on the same land",
              ["Rotation changes crops each season."],
            ),
            q1(
              "ag7b-rot-02",
              "foundation",
              "Intercropping means growing:",
              mcq(
                [
                  "One crop alone",
                  "Two or more crops together in the same field",
                  "No crops",
                  "Crops in water",
                ],
                1,
              ),
              "Two or more crops together in the same field",
              ["Intercropping mixes crops."],
            ),
            q1(
              "ag7b-rot-03",
              "foundation",
              "A good legume to rotate with maize is:",
              mcq(["Tomato", "Beans", "Onion", "Rice"], 1),
              "Beans",
              ["Beans fix nitrogen in the soil."],
            ),
            q1(
              "ag7b-rot-04",
              "foundation",
              "Growing the same crop on the same land every year causes:",
              mcq(
                [
                  "Better soil",
                  "Soil nutrient loss and pest build-up",
                  "More rain",
                  "Faster growth",
                ],
                1,
              ),
              "Soil nutrient loss and pest build-up",
              ["Monoculture exhausts soil and pests."],
            ),
            q1(
              "ag7b-rot-05",
              "foundation",
              "Maize is commonly intercropped with:",
              mcq(["Beans", "Only wheat", "Cactus", "Lily"], 0),
              "Beans",
              ["Maize and beans intercrop well."],
            ),
            q1(
              "ag7b-rot-06",
              "foundation",
              "Legumes add nitrogen to soil because of:",
              mcq(
                [
                  "Their colour",
                  "Root nodules that fix nitrogen from air",
                  "Their smell",
                  "Their height",
                ],
                1,
              ),
              "Root nodules that fix nitrogen from air",
              ["Nodules host nitrogen-fixing bacteria."],
            ),
            bq({
              key: "ag7b-rot-07",

              difficulty: "standard",

              prompt: "Give two benefits of crop rotation.",

              answer: text([
                "restores soil nutrients and reduces pests/diseases",
                "improves fertility and breaks pest cycles",
              ]),

              finalAnswer: "Restores soil nutrients and reduces pests/diseases",

              steps: [
                ["List benefits", "Fertility, pest/disease break.", "M1"],
                ["Confirm two", "Two valid benefits.", "A1"],
              ],
            }),
            bq({
              key: "ag7b-rot-08",

              difficulty: "standard",

              prompt: "Why is growing beans after maize good for the soil?",

              answer: text([
                "beans are legumes that fix nitrogen into the soil, restoring fertility for the next crop",
                "beans add nitrogen to the soil",
              ]),

              finalAnswer:
                "Beans fix nitrogen into the soil, restoring fertility",

              steps: [
                ["State legume action", "Beans fix nitrogen.", "M1"],
                [
                  "Link to fertility",
                  "Soil is replenished for next crop.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-rot-09",
              "standard",
              "Intercropping maize with beans gives more yield per area mainly because:",
              mcq(
                [
                  "Beans eat maize",
                  "The two crops use different nutrients and light levels",
                  "It uses less land",
                  "It stops rain",
                ],
                1,
              ),
              "The two crops use different nutrients and light levels",
              ["Different resource use increases total yield."],
            ),
            bq({
              key: "ag7b-rot-10",
              difficulty: "standard",
              prompt:
                "A farmer has grown maize on one plot for four years. Suggest a three-season rotation plan and explain the benefit.",
              answer: text([
                "season one maize, season two beans or another legume, season three vegetables or sorghum; rotation restores nutrients, especially nitrogen from the legume, and breaks pest cycles",
                "maize, then beans/legume, then vegetables — restores fertility and reduces pests",
              ]),
              finalAnswer:
                "Maize, then beans/legume, then vegetables — restores fertility and reduces pests",
              steps: [
                ["Give sequence", "Maize, legume, vegetables.", "M1"],
                ["Explain benefit", "Nitrogen and pest break.", "A1"],
              ],
            }),
            q1(
              "ag7b-rot-11",
              "standard",
              "Intercropping can reduce pest damage because:",
              mcq(
                [
                  "Pests like mixed crops",
                  "Pests find it harder to locate their host crop among mixed plants",
                  "It uses more pesticides",
                  "It stops all rain",
                ],
                1,
              ),
              "Pests find it harder to locate their host crop among mixed plants",
              ["Mixing crops confuses pests."],
            ),
            q1(
              "ag7b-rot-12",
              "standard",
              "Green manure differs from crop rotation mainly because the crop is:",
              mcq(
                [
                  "Harvested for sale",
                  "Ploughed back into the soil before flowering",
                  "Left to dry",
                  "Burned",
                ],
                1,
              ),
              "Ploughed back into the soil before flowering",
              ["Green manure is incorporated into soil."],
            ),
            q1(
              "ag7b-rot-13",
              "standard",
              "Which pair is a good intercropping combination?",
              mcq(
                [
                  "Maize and beans",
                  "Maize and cassava only",
                  "Beans and onions only",
                  "Rice and lilies",
                ],
                0,
              ),
              "Maize and beans",
              ["Maize-bean intercrop is classic."],
            ),
            q1(
              "ag7b-rot-14",
              "standard",
              "A farmer should avoid intercropping two crops that:",
              mcq(
                [
                  "Grow at different heights",
                  "Compete heavily for the same nutrients and space",
                  "Are both legumes",
                  "Are both vegetables",
                ],
                1,
              ),
              "Compete heavily for the same nutrients and space",
              ["Choose complementary crops."],
            ),
            bq({
              key: "ag7b-rot-15",
              difficulty: "standard",
              prompt:
                "Explain why crop rotation is called a sustainable practice.",
              answer: text([
                "it maintains soil fertility naturally through legume nitrogen and nutrient cycling, reduces pests and diseases without chemicals, and keeps yields stable over years",
                "rotation keeps soil fertile and reduces pests sustainably",
              ]),
              finalAnswer:
                "Rotation maintains fertility and reduces pests naturally over years",
              steps: [
                [
                  "State fertility benefit",
                  "Legumes and cycling restore nutrients.",
                  "M1",
                ],
                [
                  "State pest benefit",
                  "Breaks pest cycles without chemicals.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-rot-16",
              "foundation",
              "After growing beans, the soil is richer in nitrogen. This is called:",
              mcq(
                [
                  "Erosion",
                  "Biological nitrogen fixation",
                  "Compaction",
                  "Leaching only",
                ],
                1,
              ),
              "Biological nitrogen fixation",
              ["Legume nodules fix atmospheric nitrogen."],
            ),
            q1(
              "ag7b-rot-17",
              "foundation",
              "A rotation of maize-maize-maize is called:",
              mcq(
                [
                  "Intercropping",
                  "Monocropping or continuous cropping",
                  "Green manuring",
                  "Broadcasting",
                ],
                1,
              ),
              "Monocropping or continuous cropping",
              ["Same crop every season is monocropping."],
            ),
            bq({
              key: "ag7b-rot-18",
              difficulty: "advanced",
              prompt:
                "Compare crop rotation with intercropping — how does each improve the farm?",
              answer: text([
                "rotation changes crops in sequence, restoring nutrients and breaking pests over time; intercropping grows crops together at once, using resources efficiently and confusing pests immediately",
                "rotation works over seasons, intercropping works within the same season",
              ]),
              finalAnswer:
                "Rotation restores soil over seasons; intercropping uses resources and confuses pests within a season",
              steps: [
                ["Explain rotation", "Sequence over seasons.", "M1"],
                ["Explain intercropping", "Simultaneous mixed cropping.", "M1"],
                ["Contrast", "Different timing and mechanism.", "A1"],
              ],
            }),
            q1(
              "ag7b-rot-19",
              "foundation",
              "Groundnuts and beans are good rotation crops partly because they:",
              mcq(
                [
                  "Need no soil",
                  "Are legumes that add nitrogen and break cereal pest cycles",
                  "Stop all rain",
                  "Only grow in water",
                ],
                1,
              ),
              "Are legumes that add nitrogen and break cereal pest cycles",
              ["Legumes benefit following cereals."],
            ),
            q1(
              "ag7b-rot-20",
              "advanced",
              "Intercropping sorghum with cowpeas is useful in dry areas because:",
              mcq(
                [
                  "Both need lots of water",
                  "Cowpeas tolerate dry conditions and add nitrogen, complementing sorghum",
                  "It uses no land",
                  "It stops pests only",
                ],
                1,
              ),
              "Cowpeas tolerate dry conditions and add nitrogen, complementing sorghum",
              ["Drought-tolerant legume complements cereal."],
            ),
            bq({
              key: "ag7b-rot-21",
              difficulty: "advanced",
              prompt:
                "Design a two-year rotation for a small maize-growing farm and justify each crop choice.",
              answer: text([
                "year one maize for food and sale; year two beans or another legume to add nitrogen and break maize pests; then return to maize with healthier soil",
                "maize then legume then maize — restores nitrogen and breaks pests",
              ]),
              finalAnswer:
                "Maize then beans/legume then maize — restores nitrogen and breaks pests",
              steps: [
                ["Give sequence", "Maize, legume, maize.", "M1"],
                ["Justify", "Nitrogen and pest break benefits.", "A1"],
              ],
            }),
            q1(
              "ag7b-rot-22",
              "advanced",
              "A farmer notices fewer pests after intercropping. The most likely reason is:",
              mcq(
                [
                  "More pesticides used",
                  "Pests are confused and find host crops less easily among mixed plants",
                  "Crops grew taller",
                  "Soil became sandy",
                ],
                1,
              ),
              "Pests are confused and find host crops less easily among mixed plants",
              ["Diversification disrupts pests."],
            ),
            q1(
              "ag7b-rot-23",
              "foundation",
              "Planting a legume and ploughing it back before it flowers is called:",
              mcq(
                [
                  "Intercropping",
                  "Green manuring",
                  "Rotation only",
                  "Broadcasting",
                ],
                1,
              ),
              "Green manuring",
              ["Green manure is incorporated while green."],
            ),
            bq({
              key: "ag7b-rot-24",
              difficulty: "advanced",
              prompt:
                "A farmer asks whether to rotate or intercrop to deal with falling maize yields. Explain which he should choose and why.",
              answer: text([
                "he should do both if possible: rotation over seasons restores soil fertility and breaks pests; intercropping within the season gives immediate benefits and pest confusion; at minimum rotate maize with a legume",
                "do both: rotate over seasons and intercrop within the season",
              ]),
              finalAnswer:
                "Use both — rotation restores soil over seasons and intercropping gives immediate benefits",
              steps: [
                [
                  "Recommend rotation",
                  "For soil fertility over seasons.",
                  "M1",
                ],
                ["Recommend intercropping", "For immediate benefits.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },

    /* ---------------------------------------------------------------- */
    {
      slug: "crop-protection",
      title: "Crop Protection",
      description:
        "Control weeds, insect pests and plant diseases to protect crops and improve yields.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "weed-control",
          title: "Weed control",
          summary:
            "Identify the harm weeds cause and describe methods of controlling them.",
          lesson: {
            objectives: [
              "Explain why weeds harm crops",
              "Describe methods of weed control",
              "Choose suitable weed control for a given situation",
            ],
            explanation: [
              "Weeds are unwanted plants growing with the crop. They compete with crops for water, nutrients, light and space, and some harbour pests and diseases. If left uncontrolled, weeds can reduce yields by half or more. Weeds also make harvesting harder and can taint produce.",
              "The simplest weed control is hand weeding or slashing with a jembe or slashers — cheap and effective on small plots, though labour-intensive. Mulching covers the soil with dry grass, leaves, straw or polythene, which blocks light so weed seeds cannot germinate and also conserves moisture. Crop rotation helps because changing crops breaks weed cycles. Herbicides are chemicals sprayed to kill weeds — fast on large farms but expensive and needing careful handling to avoid harming crops and people.",
              "Timing matters: weeds are easiest to control when young, before they set seed. If weeds are allowed to seed, the problem multiplies for next season. Clean cultivation — removing weeds before planting — plus regular weeding gives the best results.",
              "The best weed control combines methods: clear weeds before planting, mulch where possible, weed regularly by hand, and use herbicides only when necessary and safe. Preventing weeds from seeding is the cheapest long-term control.",
            ],
            keyFacts: [
              {
                title: "Weeds",
                statement:
                  "Unwanted plants that compete with crops for water, nutrients and light.",
              },
              {
                title: "Hand weeding",
                statement:
                  "Pulling or slashing weeds by hand — cheap for small plots.",
              },
              {
                title: "Mulching",
                statement: "Covering soil to block light and stop weed growth.",
              },
              {
                title: "Herbicides",
                statement: "Chemicals sprayed to kill weeds; need careful use.",
              },
            ],
            workedExample: {
              problem:
                "A school garden is overrun with weeds. Recommend a low-cost weed control plan.",
              steps: [
                "Clear all weeds before planting.",
                "Mulch beds with dry grass or leaves.",
                "Hand-weed regularly before weeds seed.",
              ],
              answer:
                "Clear weeds, mulch beds and hand-weed regularly before seeding",
            },
            commonMistakes: [
              "Letting weeds seed — one season of seeding creates years of weeds",
              "Weeding only once — weeds regrow and need regular control",
              "Using herbicides carelessly — they can kill crops and harm people",
            ],
            realLifeLink:
              "Kenyan vegetable farmers often mulch tomato and cabbage beds with grass or polythene, which suppresses weeds and keeps soil moist for better yields.",
            diagrams: [weedTable, weedRing],
          },
          principles: [
            {
              kind: "definition",
              title: "Weeds",
              statement:
                "Unwanted plants competing with crops for water, nutrients and light.",
            },
            {
              kind: "principle",
              title: "Weed early",
              statement: "Control weeds when young, before they set seed.",
            },
            {
              kind: "principle",
              title: "Combine methods",
              statement:
                "Use clearing, mulching, rotation and hand weeding together.",
            },
          ],
          questions: [
            q1(
              "ag7b-weed-01",
              "foundation",
              "Weeds harm crops mainly because they:",
              mcq(
                [
                  "Give shade only",
                  "Compete for water, nutrients, light and space",
                  "Add nutrients",
                  "Attract rain",
                ],
                1,
              ),
              "Compete for water, nutrients, light and space",
              ["Weeds steal resources from crops."],
            ),
            q1(
              "ag7b-weed-02",
              "foundation",
              "Hand weeding means:",
              mcq(
                [
                  "Spraying chemicals",
                  "Pulling or cutting weeds by hand",
                  "Burning the field",
                  "Flooding the field",
                ],
                1,
              ),
              "Pulling or cutting weeds by hand",
              ["Hand weeding removes weeds manually."],
            ),
            q1(
              "ag7b-weed-03",
              "foundation",
              "Mulching controls weeds by:",
              mcq(
                [
                  "Feeding them",
                  "Covering soil to block light so weeds cannot grow",
                  "Watering them",
                  "Spreading them",
                ],
                1,
              ),
              "Covering soil to block light so weeds cannot grow",
              ["Mulch blocks light from weed seeds."],
            ),
            q1(
              "ag7b-weed-04",
              "foundation",
              "Herbicides are:",
              mcq(
                [
                  "Types of seed",
                  "Chemicals sprayed to kill weeds",
                  "Kinds of manure",
                  "Tools for digging",
                ],
                1,
              ),
              "Chemicals sprayed to kill weeds",
              ["Herbicides kill weeds chemically."],
            ),
            q1(
              "ag7b-weed-05",
              "foundation",
              "Weeds are easiest to control when they are:",
              mcq(
                [
                  "Flowering",
                  "Young, before they set seed",
                  "Old and woody",
                  "In seed",
                ],
                1,
              ),
              "Young, before they set seed",
              ["Early control prevents seeding."],
            ),
            q1(
              "ag7b-weed-06",
              "foundation",
              "Mulch can be made from:",
              mcq(
                [
                  "Metal sheets",
                  "Dry grass, leaves or polythene",
                  "Concrete",
                  "Glass",
                ],
                1,
              ),
              "Dry grass, leaves or polythene",
              ["Organic or plastic mulch covers soil."],
            ),
            bq({
              key: "ag7b-weed-07",

              difficulty: "standard",

              prompt: "Give two ways weeds reduce crop yield.",

              answer: text([
                "they compete for water, nutrients and light, and some harbour pests and diseases",
                "competition for resources and harbouring pests",
              ]),

              finalAnswer:
                "Competition for water/nutrients/light and harbouring pests/diseases",

              steps: [
                ["List effects", "Resource competition, pest harbour.", "M1"],
                ["Confirm two", "Two valid effects.", "A1"],
              ],
            }),
            q1(
              "ag7b-weed-08",
              "standard",
              "Why is mulching especially useful in dry areas?",
              mcq(
                [
                  "It adds water",
                  "It conserves soil moisture while suppressing weeds",
                  "It kills all plants",
                  "It makes soil sandy",
                ],
                1,
              ),
              "It conserves soil moisture while suppressing weeds",
              ["Mulch retains moisture."],
            ),
            q1(
              "ag7b-weed-09",
              "standard",
              "Crop rotation helps control weeds because:",
              mcq(
                [
                  "It uses more water",
                  "Changing crops breaks weed life cycles",
                  "It stops all rain",
                  "It adds plastic",
                ],
                1,
              ),
              "Changing crops breaks weed life cycles",
              ["Rotation disrupts weeds."],
            ),
            bq({
              key: "ag7b-weed-10",
              difficulty: "standard",
              prompt:
                "A smallholder wants to control weeds on a vegetable plot cheaply. Recommend two methods and justify each.",
              answer: text([
                "hand weeding — cheap and effective on small plots; mulching with dry grass or leaves — suppresses weeds and conserves moisture at low cost",
                "hand weeding and mulching — both cheap and effective",
              ]),
              finalAnswer:
                "Hand weeding and mulching — cheap and effective for small plots",
              steps: [
                [
                  "Recommend hand weeding",
                  "Cheap, effective on small plots.",
                  "M1",
                ],
                [
                  "Recommend mulching",
                  "Cheap, suppresses weeds and moisture loss.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-weed-11",
              "standard",
              "Herbicides should be used carefully mainly because they can:",
              mcq(
                [
                  "Feed the crop",
                  "Kill crops and harm people if misused",
                  "Add nutrients",
                  "Water the soil",
                ],
                1,
              ),
              "Kill crops and harm people if misused",
              ["Herbicides are potent chemicals."],
            ),
            q1(
              "ag7b-weed-12",
              "standard",
              "If weeds are left to flower and set seed, the problem:",
              mcq(
                [
                  "Disappears",
                  "Multiplies for the next season",
                  "Helps the crop",
                  "Stops rain",
                ],
                1,
              ),
              "Multiplies for the next season",
              ["Weeds that seed create more weeds next season."],
            ),
            q1(
              "ag7b-weed-13",
              "standard",
              "Weeds make harvesting harder because they:",
              mcq(
                [
                  "Add nutrients",
                  "Entangle with crops and hide produce",
                  "Stop growth",
                  "Add water",
                ],
                1,
              ),
              "Entangle with crops and hide produce",
              ["Weeds interfere with harvest."],
            ),
            q1(
              "ag7b-weed-14",
              "standard",
              "The cheapest long-term weed control is:",
              mcq(
                [
                  "Buying herbicides",
                  "Preventing weeds from setting seed",
                  "Flooding fields",
                  "Burning crops",
                ],
                1,
              ),
              "Preventing weeds from setting seed",
              ["Stopping seed production breaks the cycle."],
            ),
            bq({
              key: "ag7b-weed-15",
              difficulty: "standard",
              prompt:
                "Describe a weed control plan for a maize field for the whole season.",
              answer: text([
                "clear weeds before planting, weed by hand or slash when weeds are young, repeat weeding regularly before weeds seed, and use mulch or rotation where possible",
                "clear before planting, weed young weeds regularly before seeding",
              ]),
              finalAnswer:
                "Clear before planting and weed regularly while weeds are young",
              steps: [
                ["Pre-plant clearing", "Remove existing weeds.", "M1"],
                ["Regular control", "Weed young weeds repeatedly.", "A1"],
              ],
            }),
            q1(
              "ag7b-weed-16",
              "foundation",
              "Some weeds are worse than others because they:",
              mcq(
                [
                  "Have pretty flowers",
                  "Are perennial and spread by roots or runners",
                  "Are always tall",
                  "Give shade only",
                ],
                1,
              ),
              "Are perennial and spread by roots or runners",
              ["Perennial weeds are hard to remove."],
            ),
            q1(
              "ag7b-weed-17",
              "advanced",
              "Polythene mulch controls weeds better than grass mulch mainly because it:",
              mcq(
                [
                  "Is cheaper",
                  "Completely blocks light and lasts longer",
                  "Adds nutrients",
                  "Feeds weeds",
                ],
                1,
              ),
              "Completely blocks light and lasts longer",
              ["Polythene is more complete and durable."],
            ),
            bq({
              key: "ag7b-weed-18",
              difficulty: "advanced",
              prompt:
                "Compare hand weeding and herbicides for a smallholder's vegetable plot.",
              answer: text([
                "hand weeding is cheap, safe and selective but labour-intensive; herbicides are fast and less labour but costly, need care to avoid crop damage and health risks, and may not suit small plots",
                "hand weeding is cheap and safe but slow; herbicides are fast but costly and risky",
              ]),
              finalAnswer:
                "Hand weeding is cheap and safe but slow; herbicides are fast but costly and risky",
              steps: [
                [
                  "Compare hand weeding",
                  "Cheap, safe, labour-intensive.",
                  "M1",
                ],
                ["Compare herbicides", "Fast but costly and risky.", "A1"],
              ],
            }),
            q1(
              "ag7b-weed-19",
              "foundation",
              "Weeds harbour pests and diseases mainly because they:",
              mcq(
                [
                  "Are green",
                  "Provide shelter and alternative hosts for pests",
                  "Stop rain",
                  "Add water",
                ],
                1,
              ),
              "Provide shelter and alternative hosts for pests",
              ["Weeds shelter pests near crops."],
            ),
            q1(
              "ag7b-weed-20",
              "advanced",
              "A field has heavy weed infestation every season. The best long-term solution is:",
              mcq(
                [
                  "Weeding once at harvest",
                  "Combining rotation, mulching and regular weeding to break weed cycles",
                  "Doing nothing",
                  "Planting more weeds",
                ],
                1,
              ),
              "Combining rotation, mulching and regular weeding to break weed cycles",
              ["Integrated control breaks cycles."],
            ),
            bq({
              key: "ag7b-weed-21",
              difficulty: "advanced",
              prompt: "Explain why weeds are most damaging to young crops.",
              answer: text([
                "young crops have shallow roots and small leaves, so weeds quickly outcompete them for light, water and nutrients; early competition stunts growth and reduces yield for the whole season",
                "young crops cannot compete with fast-growing weeds and are stunted early",
              ]),
              finalAnswer:
                "Young crops are easily outcompeted by weeds, which stunts them and cuts yield",
              steps: [
                [
                  "Describe vulnerability",
                  "Shallow roots, small leaves.",
                  "M1",
                ],
                ["Explain impact", "Stunted growth, lower yield.", "A1"],
              ],
            }),
            q1(
              "ag7b-weed-22",
              "foundation",
              "Mulching with polythene around tomato plants mainly helps by:",
              mcq(
                [
                  "Feeding weeds",
                  "Suppressing weeds, conserving moisture and warming soil",
                  "Stopping all growth",
                  "Adding pests",
                ],
                1,
              ),
              "Suppressing weeds, conserving moisture and warming soil",
              ["Mulch gives multiple benefits."],
            ),
            q1(
              "ag7b-weed-23",
              "foundation",
              "The most effective single weed control timing is:",
              mcq(
                [
                  "After harvest",
                  "Before weeds flower and set seed",
                  "In the dry season only",
                  "Never",
                ],
                1,
              ),
              "Before weeds flower and set seed",
              ["Preventing seeding is key."],
            ),
            bq({
              key: "ag7b-weed-24",
              difficulty: "advanced",
              prompt:
                "A farmer asks if weeds can ever be useful. Explain one benefit weeds can give and one reason to remove them anyway.",
              answer: text([
                "some weeds indicate soil conditions or can be used as mulch/green manure or forage; but they compete with crops and harbour pests, so they must still be controlled",
                "weeds can indicate soil or be used as mulch, but they compete and harbour pests",
              ]),
              finalAnswer:
                "Weeds can indicate soil or serve as mulch/forage, but they compete and harbour pests",
              steps: [
                ["Give a benefit", "Indicator, mulch or forage.", "M1"],
                [
                  "Give reason to remove",
                  "Competition and pest harbour.",
                  "A1",
                ],
              ],
            }),
          ],
        }),

        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "pests-and-diseases-of-crops",
          title: "Pests and diseases of crops",
          summary:
            "Identify common insect pests and plant diseases and describe how to control them.",
          lesson: {
            objectives: [
              "Name common insect pests of crops and the damage they cause",
              "Name common plant diseases and their signs",
              "Describe methods of controlling pests and diseases",
            ],
            explanation: [
              "Insect pests damage crops by eating leaves, boring into stems or sucking sap. Aphids suck sap from cabbage, beans and many crops and can spread viruses. Fall armyworm is a serious pest of maize that bores into stems and cobs. Whiteflies attack tomatoes and cassava and spread viruses. Nematodes are tiny worms that attack roots, causing galls and stunted growth.",
              "Plant diseases are caused by fungi, bacteria and viruses. Late blight causes dark lesions on tomato and potato leaves and fruit. Maize rust appears as orange-brown powdery spots on leaves. Mosaic virus causes mottled yellow-green leaves on beans and cassava. Damping off kills young seedlings, making them fall over. Diseases spread through infected seed, water, wind and tools.",
              "Control starts with prevention: use clean certified seed, practice crop rotation, remove diseased plants, keep fields clean and choose resistant varieties. Regular scouting — walking the field to spot problems early — helps. When needed, pesticides or fungicides can be sprayed, but they must be used according to instructions to avoid harming people, animals and beneficial insects. Hand picking pests and using traps also helps.",
              "Integrated pest management (IPM) combines all these: identify the pest or disease, monitor regularly, use prevention first, and control carefully only when necessary. Healthy, well-fed plants resist pests and diseases better, so good soil fertility is part of crop protection.",
            ],
            keyFacts: [
              {
                title: "Aphids",
                statement:
                  "Sap-sucking insects that weaken plants and spread viruses.",
              },
              {
                title: "Fall armyworm",
                statement: "A maize pest that bores into stems and cobs.",
              },
              {
                title: "Late blight",
                statement:
                  "A fungal disease causing dark lesions on tomato and potato.",
              },
              {
                title: "IPM",
                statement:
                  "Integrated pest management combines prevention, monitoring and careful control.",
              },
            ],
            workedExample: {
              problem:
                "A farmer finds orange-brown spots on maize leaves. Identify the problem and suggest control.",
              steps: [
                "The signs match maize rust, a fungal disease.",
                "Remove infected leaves, avoid overhead watering.",
                "Use resistant varieties and fungicides if severe.",
              ],
              answer:
                "Maize rust — remove infected leaves, use resistant varieties and fungicides if needed",
            },
            commonMistakes: [
              "Waiting until damage is severe before acting — early control is cheaper and better",
              "Using pesticides without following instructions — harms people and beneficial insects",
              "Ignoring diseased plants — they spread disease to healthy crops",
            ],
            realLifeLink:
              "Fall armyworm arrived in Kenya in 2016 and became a major maize pest, pushing farmers to adopt IPM, resistant varieties and biological control.",
            diagrams: [pestTable, diseaseTable, ipmFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Plant pest",
              statement: "An organism such as an insect that damages crops.",
            },
            {
              kind: "definition",
              title: "Plant disease",
              statement:
                "A condition caused by fungi, bacteria or viruses that harms the plant.",
            },
            {
              kind: "principle",
              title: "Prevention first",
              statement:
                "Clean seed, rotation and resistant varieties prevent most problems.",
            },
            {
              kind: "principle",
              title: "IPM",
              statement:
                "Identify, monitor, prevent and control carefully only when needed.",
            },
          ],
          questions: [
            q1(
              "ag7b-pest-01",
              "foundation",
              "Aphids damage crops by:",
              mcq(
                [
                  "Boring holes",
                  "Sucking sap from leaves and stems",
                  "Eating roots only",
                  "Spreading sand",
                ],
                1,
              ),
              "Sucking sap from leaves and stems",
              ["Aphids are sap-suckers."],
            ),
            q1(
              "ag7b-pest-02",
              "foundation",
              "Fall armyworm mainly attacks:",
              mcq(["Tomatoes", "Maize", "Bananas", "Tea"], 1),
              "Maize",
              ["Fall armyworm is a maize pest."],
            ),
            q1(
              "ag7b-pest-03",
              "foundation",
              "Late blight is a disease of:",
              mcq(["Cattle", "Tomatoes and potatoes", "Chickens", "Fish"], 1),
              "Tomatoes and potatoes",
              ["Late blight affects tomatoes and potatoes."],
            ),
            q1(
              "ag7b-pest-04",
              "foundation",
              "Maize rust appears as:",
              mcq(
                [
                  "Black spots",
                  "Orange-brown powdery spots on leaves",
                  "White flowers",
                  "Green stripes",
                ],
                1,
              ),
              "Orange-brown powdery spots on leaves",
              ["Rust shows as powdery orange spots."],
            ),
            q1(
              "ag7b-pest-05",
              "foundation",
              "Mosaic virus causes leaves to become:",
              mcq(
                [
                  "Pure green",
                  "Mottled yellow-green",
                  "Thick and woody",
                  "Purple",
                ],
                1,
              ),
              "Mottled yellow-green",
              ["Mosaic gives mottled discolouration."],
            ),
            q1(
              "ag7b-pest-06",
              "foundation",
              "Damping off affects:",
              mcq(
                [
                  "Old trees",
                  "Young seedlings",
                  "Dry seeds",
                  "Harvested grain",
                ],
                1,
              ),
              "Young seedlings",
              ["Damping off kills seedlings."],
            ),
            bq({
              key: "ag7b-pest-07",

              difficulty: "standard",

              prompt: "Name two ways plant diseases spread.",

              answer: text([
                "through infected seed, water, wind, tools and insects",
                "infected seed and water/wind/tools",
              ]),

              finalAnswer: "Infected seed, water, wind, tools and insects",

              steps: [
                [
                  "List spread methods",
                  "Seed, water, wind, tools, insects.",
                  "M1",
                ],
                ["Confirm two", "Any two correct.", "A1"],
              ],
            }),
            q1(
              "ag7b-pest-08",
              "standard",
              "Whiteflies are dangerous mainly because they:",
              mcq(
                [
                  "Lay eggs in soil",
                  "Suck sap and spread viruses",
                  "Eat wood",
                  "Make honey",
                ],
                1,
              ),
              "Suck sap and spread viruses",
              ["Whiteflies vector viruses."],
            ),
            q1(
              "ag7b-pest-09",
              "standard",
              "Nematodes damage crops by:",
              mcq(
                [
                  "Eating leaves",
                  "Attacking roots and causing galls",
                  "Spreading rust",
                  "Boring cobs only",
                ],
                1,
              ),
              "Attacking roots and causing galls",
              ["Nematodes are root pests."],
            ),
            bq({
              key: "ag7b-pest-10",
              difficulty: "standard",
              prompt:
                "A farmer sees small soft-bodied insects clustering on cabbage leaves. Identify the likely pest and suggest two control measures.",
              answer: text([
                "aphids — control by hand picking or spraying soapy water/insecticide according to instructions, and removing weeds that harbour them",
                "aphids; hand pick, spray insecticide or remove weeds",
              ]),
              finalAnswer:
                "Aphids — control by hand picking, spraying or removing weeds",
              steps: [
                ["Identify pest", "Aphids on cabbage.", "M1"],
                ["Give controls", "Hand pick, spray, remove weeds.", "A1"],
              ],
            }),
            q1(
              "ag7b-pest-11",
              "standard",
              "The best first step in controlling a new pest or disease is:",
              mcq(
                [
                  "Spray everything blindly",
                  "Identify the pest or disease correctly",
                  "Burn the whole farm",
                  "Ignore it",
                ],
                1,
              ),
              "Identify the pest or disease correctly",
              ["Correct identification guides control."],
            ),
            q1(
              "ag7b-pest-12",
              "standard",
              "Using certified clean seed helps control disease because it:",
              mcq(
                [
                  "Is expensive",
                  "Is free of seed-borne diseases",
                  "Grows faster",
                  "Needs no water",
                ],
                1,
              ),
              "Is free of seed-borne diseases",
              ["Clean seed prevents disease entry."],
            ),
            q1(
              "ag7b-pest-13",
              "standard",
              "Regularly walking through the crop to spot problems early is called:",
              mcq(
                [
                  "Harvesting",
                  "Scouting or monitoring",
                  "Composting",
                  "Ploughing",
                ],
                1,
              ),
              "Scouting or monitoring",
              ["Scouting catches problems early."],
            ),
            q1(
              "ag7b-pest-14",
              "standard",
              "Pesticides must be used according to instructions mainly to:",
              mcq(
                [
                  "Save money only",
                  "Avoid harming people, animals and beneficial insects",
                  "Make crops sweeter",
                  "Stop rain",
                ],
                1,
              ),
              "Avoid harming people, animals and beneficial insects",
              ["Safe use protects non-target organisms."],
            ),
            bq({
              key: "ag7b-pest-15",
              difficulty: "standard",
              prompt: "Explain what IPM means and list its main steps.",
              answer: text([
                "integrated pest management combines prevention, monitoring and careful control; steps: identify the pest, monitor regularly, use prevention first (clean seed, rotation, resistant varieties), and control only when needed",
                "identify, monitor, prevent, control carefully",
              ]),
              finalAnswer:
                "Identify, monitor, prevent first, control carefully — integrated pest management",
              steps: [
                ["Define IPM", "Combined pest management approach.", "M1"],
                ["List steps", "Identify, monitor, prevent, control.", "A1"],
              ],
            }),
            q1(
              "ag7b-pest-16",
              "advanced",
              "A crop variety resistant to a disease is useful because it:",
              mcq(
                [
                  "Needs more water",
                  "Does not get the disease even when the pathogen is present",
                  "Grows only in shade",
                  "Needs no soil",
                ],
                1,
              ),
              "Does not get the disease even when the pathogen is present",
              ["Resistance reduces disease damage."],
            ),
            q1(
              "ag7b-pest-17",
              "advanced",
              "Spraying insecticide at the wrong time is wasteful and risky because it:",
              mcq(
                [
                  "Kills more pests always",
                  "May miss the pest stage and harm beneficial insects",
                  "Adds nutrients",
                  "Waters the crop",
                ],
                1,
              ),
              "May miss the pest stage and harm beneficial insects",
              ["Timing affects effectiveness and safety."],
            ),
            bq({
              key: "ag7b-pest-18",
              difficulty: "advanced",
              prompt:
                "A farmer finds dark sunken lesions on tomato leaves and fruit. Diagnose the problem and give a control plan.",
              answer: text([
                "late blight, a fungal disease; remove and destroy infected parts, avoid overhead watering, use resistant varieties, and apply fungicide according to instructions if severe",
                "late blight — remove infected parts, improve hygiene, use resistant varieties and fungicide",
              ]),
              finalAnswer:
                "Late blight — remove infected parts, use resistant varieties and fungicides",
              steps: [
                ["Diagnose", "Late blight fungal disease.", "M1"],
                [
                  "Give control",
                  "Remove, hygiene, resistant variety, fungicide.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag7b-pest-19",
              "foundation",
              "Biological control of pests means:",
              mcq(
                [
                  "Using more chemicals",
                  "Using natural enemies like predators or parasites to control pests",
                  "Burning crops",
                  "Adding weeds",
                ],
                1,
              ),
              "Using natural enemies like predators or parasites to control pests",
              ["Natural enemies reduce pests safely."],
            ),
            q1(
              "ag7b-pest-20",
              "foundation",
              "Healthy, well-fed plants resist pests and diseases better because:",
              mcq(
                [
                  "They are weaker",
                  "Good nutrition strengthens the plant's natural defences",
                  "They grow slower",
                  "They need no water",
                ],
                1,
              ),
              "Good nutrition strengthens the plant's natural defences",
              ["Plant vigour improves resistance."],
            ),
            bq({
              key: "ag7b-pest-21",
              difficulty: "advanced",
              prompt: "Compare chemical control and cultural control of pests.",
              answer: text([
                "chemical control uses pesticides/fungicides — fast and effective but costly and can harm non-target organisms; cultural control uses practices like rotation, clean seed, resistant varieties and field hygiene — slower but sustainable and safe",
                "chemicals are fast but risky; cultural methods are slow but sustainable",
              ]),
              finalAnswer:
                "Chemicals are fast but risky; cultural methods are slow but sustainable and safe",
              steps: [
                ["Describe chemical control", "Fast, costly, risky.", "M1"],
                ["Describe cultural control", "Slow, safe, sustainable.", "A1"],
              ],
            }),
            q1(
              "ag7b-pest-22",
              "foundation",
              "Removing diseased plants from the field helps because it:",
              mcq(
                [
                  "Feeds pests",
                  "Stops the disease spreading to healthy plants",
                  "Adds nutrients",
                  "Stops rain",
                ],
                1,
              ),
              "Stops the disease spreading to healthy plants",
              ["Removing sources prevents spread."],
            ),
            q1(
              "ag7b-pest-23",
              "foundation",
              "Fall armyworm control in maize should start:",
              mcq(
                [
                  "After harvest",
                  "Early, by scouting for eggs and young larvae and using IPM",
                  "Never",
                  "Only at flowering",
                ],
                1,
              ),
              "Early, by scouting for eggs and young larvae and using IPM",
              ["Early detection gives best control."],
            ),
            bq({
              key: "ag7b-pest-24",
              difficulty: "advanced",
              prompt:
                "Explain why a farmer should not rely only on pesticides to protect crops.",
              answer: text([
                "pesticides are costly, can harm people, animals and beneficial insects, and pests can become resistant; prevention and cultural methods like rotation, clean seed and scouting give sustainable protection",
                "pesticides alone are costly, risky and pests resist them; IPM is better",
              ]),
              finalAnswer:
                "Pesticides alone are costly, risky and pests resist them; IPM is better",
              steps: [
                ["List pesticide problems", "Cost, harm, resistance.", "M1"],
                [
                  "Recommend IPM",
                  "Prevention, monitoring, careful control.",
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
