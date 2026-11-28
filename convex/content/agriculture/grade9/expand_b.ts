import type { StrandSeed } from "../../types.ts";
import {
  bq,
  q1,
  mcq,
  num,
  text,
  table,
  flow,
  net,
  ring,
  makeConcept,
} from "../../_bulk.ts";

/* KICD Grade 9 Agriculture expansion — Strand B.
 * Strand: Crop Production and Protection.
 * Sub-strands: Crop Husbandry; Crop Pests, Diseases and Protection;
 * Farm Produce Handling and Marketing. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const rotationRing = ring(
  "Crop rotation cycle",
  [
    ["Grow maize", "Maize uses a lot of nitrogen from the soil."],
    ["Grow legumes", "Beans and peas fix nitrogen back into the soil."],
    ["Rest the field", "Leave the field fallow or grow a cover crop."],
    ["Grow maize again", "The cycle repeats and soil stays fertile."],
  ],
  {
    centre: "Soil fertility",
    caption:
      "Rotating crops restores nutrients and breaks pest and disease cycles.",
  },
);

const cropTable = table(
  ["Crop", "Main growing regions", "Use"],
  [
    ["Maize", "Rift Valley, Western, Nyanza", "Staple food"],
    ["Beans", "Most highland areas", "Protein food, soil fertility"],
    ["Tea", "Kericho, Nyeri, Murang'a", "Cash crop for export"],
    ["Coffee", "Central highlands", "Cash crop for export"],
    ["Wheat", "Narok, Naivasha, Uasin Gishu", "Flour for bread"],
    ["Rice", "Mwea, Bunyala (irrigation)", "Staple food"],
  ],
  "Major crops grown in Kenya",
);

const nurseryFlow = flow(
  "Preparing a seedbed and nursery",
  [
    ["Choose a site", "Select a sunny, well-drained spot near water."],
    [
      "Prepare the seedbed",
      "Clear weeds, dig and break the soil into fine tilth.",
    ],
    ["Sow the seeds", "Sow thinly at the right spacing and depth."],
    ["Water and weed", "Keep the bed moist and remove weeds regularly."],
    ["Transplant", "Move strong seedlings to the main field when ready."],
  ],
  { caption: "Good seedbed preparation gives strong, healthy seedlings." },
);

const pestTable = table(
  ["Pest", "Crops affected", "Damage", "Control"],
  [
    [
      "Aphids",
      "Cabbage, beans, tomatoes",
      "Suck sap, spread viruses",
      "Spray soap solution, attract predators",
    ],
    [
      "Stem borer",
      "Maize",
      "Bores into stems, weakens plants",
      "Early planting, destroy infected stems",
    ],
    [
      "Fall armyworm",
      "Maize, sorghum",
      "Eats leaves and cobs",
      "Early detection, pesticides, push-pull",
    ],
    [
      "Weeds",
      "All crops",
      "Compete for water, nutrients, light",
      "Weeding, mulching, herbicides",
    ],
  ],
  "Common crop pests and weeds",
);

const diseaseNet = net(
  "The disease triangle",
  [
    ["host", "Host plant", 0.5, 0.12],
    ["pathogen", "Pathogen", 0.12, 0.72],
    ["environment", "Environment", 0.88, 0.72],
    ["disease", "Disease", 0.5, 0.9, undefined, "result"],
  ],
  [
    ["pathogen", "host", "attacks", { bend: -0.25 }],
    ["host", "disease", "suffers"],
    ["pathogen", "disease", "causes"],
    ["environment", "disease", "favours"],
  ],
  [
    ["Host", "The crop plant that can be infected."],
    ["Pathogen", "The disease-causing organism such as a fungus or virus."],
    ["Environment", "Weather and growing conditions that favour disease."],
    ["Disease", "Outbreak happens only when all three factors meet."],
  ],
  {
    caption:
      "Remove any one side of the triangle and the disease cannot develop.",
  },
);

const cropDiseaseTable = table(
  ["Disease", "Crops affected", "Symptoms", "Control"],
  [
    [
      "Late blight",
      "Potato, tomato",
      "Dark spots on leaves, rotting",
      "Resistant varieties, fungicides",
    ],
    [
      "Maize lethal necrosis",
      "Maize",
      "Yellowing, stunted growth, death",
      "Resistant seed, vector control",
    ],
    [
      "Coffee berry disease",
      "Coffee",
      "Dark lesions on berries",
      "Fungicides, pruning",
    ],
    [
      "Cassava mosaic",
      "Cassava",
      "Mottled leaves, stunted tubers",
      "Clean planting material, resistant varieties",
    ],
  ],
  "Common crop diseases in Kenya",
);

const harvestFlow = flow(
  "Steps in harvesting and handling produce",
  [
    [
      "Identify maturity",
      "Check colour, size and texture for the right stage.",
    ],
    [
      "Harvest correctly",
      "Pick or cut carefully to avoid bruising and damage.",
    ],
    ["Sort and grade", "Separate good produce from damaged and poor quality."],
    ["Package", "Pack in clean crates, sacks or boxes to prevent damage."],
    ["Store or sell", "Store properly or take to market while fresh."],
  ],
  { caption: "Careful handling at harvest protects quality and price." },
);

const postharvestFlow = flow(
  "From harvest to market",
  [
    ["Harvest", "Pick or cut produce at the right stage of maturity."],
    ["Sort and grade", "Remove damaged produce and grade by size and quality."],
    ["Pre-cool or cure", "Cool or dry produce to slow spoilage."],
    ["Store", "Keep in a clean, dry, well-ventilated store."],
    [
      "Market or process",
      "Sell fresh produce or process into value-added products.",
    ],
  ],
  { caption: "Good post-harvest handling reduces losses and raises income." },
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Production and Protection                              */
/* ------------------------------------------------------------------ */

export const agriculture9ExpandB: StrandSeed = {
  slug: "crop-production-and-protection",
  title: "Crop Production and Protection",
  subStrands: [
    {
      slug: "crop-husbandry",
      title: "Crop Husbandry",
      description:
        "Identify major crops grown in Kenya and describe seedbed preparation, planting and crop rotation.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "major-crops-and-crop-rotation",
          title: "Major crops and crop rotation",
          summary:
            "Identify major crops grown in Kenya and explain the benefits of crop rotation.",
          lesson: {
            objectives: [
              "Identify major crops grown in Kenya and their regions",
              "Distinguish between staple and cash crops",
              "Explain the benefits of crop rotation",
            ],
            explanation: [
              "Kenya grows a wide range of crops. Maize is the main staple crop, eaten as ugali across the country. Beans are an important legume providing protein. Rice is grown in irrigation schemes like Mwea and Bunyala. Wheat is grown in the cool highlands of Narok and Naivasha.",
              "Cash crops such as tea, coffee, pyrethrum and sugarcane are grown mainly for sale. Tea and coffee are Kenya's leading export crops, grown on the cool highland soils of Kericho, Nyeri and the Central region. Horticultural crops like French beans, capsicum and mangoes are exported to Europe and earn foreign exchange.",
              "Crop rotation means growing different crops on the same land in a planned sequence. For example, a farmer may grow maize for two seasons, then beans, then let the field rest. Legumes like beans and peas have bacteria in their root nodules that fix nitrogen from the air into the soil, restoring fertility for the next crop.",
              "Rotation also breaks pest and disease cycles. Many pests and diseases attack only one crop, so changing the crop starves them. Rotating crops reduces the need for chemicals, controls weeds and improves soil structure. Monocropping — growing the same crop year after year — exhausts soil nutrients and encourages pests and diseases.",
            ],
            keyFacts: [
              {
                title: "Staple crop",
                statement:
                  "A crop eaten as the main food, e.g. maize and rice.",
              },
              {
                title: "Cash crop",
                statement:
                  "A crop grown mainly for sale, e.g. tea, coffee, sugarcane.",
              },
              {
                title: "Crop rotation",
                statement:
                  "Growing different crops in sequence on the same land.",
              },
              {
                title: "Nitrogen fixation",
                statement: "Legume root bacteria add nitrogen to the soil.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Nakuru grows maize every season and yields are falling. Suggest a crop rotation plan and explain two benefits.",
              steps: [
                "Rotate maize with beans or another legume for one or two seasons.",
                "Legumes restore nitrogen, improving fertility for the next maize crop.",
                "Rotation also reduces buildup of maize pests and diseases.",
              ],
              answer:
                "Grow maize, then beans, then maize again; benefits are restored nitrogen and fewer pests",
            },
            commonMistakes: [
              "Confusing staple and cash crops — staple crops feed the family, cash crops are sold",
              "Thinking rotation is random — it must be planned in sequence",
              "Ignoring that some crops like tea and coffee are perennial and are not rotated yearly",
            ],
            realLifeLink:
              "Kenya's tea and coffee industries employ hundreds of thousands of people in the highlands, while smallholder farmers rotate maize and beans to keep their soils productive.",
            diagrams: [rotationRing, cropTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Staple crop",
              statement: "The main food crop eaten by most people.",
            },
            {
              kind: "definition",
              title: "Cash crop",
              statement: "A crop grown mainly for sale to earn income.",
            },
            {
              kind: "principle",
              title: "Rotation",
              statement:
                "Changing crops in sequence restores fertility and breaks pest cycles.",
            },
          ],
          questions: [
            q1(
              "ag9b-crop-01",
              "foundation",
              "Which is the main staple crop grown in Kenya?",
              mcq(["Rice", "Wheat", "Maize", "Coffee"], 2),
              "Maize",
              [
                "Maize is Kenya's staple food, eaten as ugali.",
                "Recall major crops.",
              ],
            ),
            q1(
              "ag9b-crop-02",
              "foundation",
              "Which crop is a legume that fixes nitrogen in the soil?",
              mcq(["Maize", "Beans", "Rice", "Wheat"], 1),
              "Beans",
              [
                "Legumes like beans fix nitrogen through root bacteria.",
                "Recall nitrogen fixation.",
              ],
            ),
            q1(
              "ag9b-crop-03",
              "foundation",
              "Tea is mainly grown in which part of Kenya?",
              mcq(
                [
                  "Coastal lowlands",
                  "Cool highlands",
                  "Dry northern rangelands",
                  "Lake Victoria basin",
                ],
                1,
              ),
              "Cool highlands",
              [
                "Tea needs cool, moist highland conditions.",
                "Recall tea growing regions.",
              ],
            ),
            q1(
              "ag9b-crop-04",
              "foundation",
              "Crop rotation means:",
              mcq(
                [
                  "Growing the same crop every season",
                  "Growing different crops in sequence on the same land",
                  "Planting many crops at once",
                  "Harvesting crops early",
                ],
                1,
              ),
              "Growing different crops in sequence on the same land",
              [
                "Rotation is a planned sequence of different crops.",
                "Recall the definition.",
              ],
            ),
            q1(
              "ag9b-crop-05",
              "foundation",
              "Which of the following is a cash crop?",
              mcq(["Maize", "Cassava", "Tea", "Sorghum"], 2),
              "Tea",
              [
                "Cash crops are grown for sale, e.g. tea and coffee.",
                "Distinguish staple and cash crops.",
              ],
            ),
            q1(
              "ag9b-crop-06",
              "foundation",
              "Wheat in Kenya is mainly grown in:",
              mcq(
                [
                  "Mwea irrigation scheme",
                  "Coastal areas",
                  "Cool highlands such as Narok and Naivasha",
                  "Western Kenya",
                ],
                2,
              ),
              "Cool highlands such as Narok and Naivasha",
              [
                "Wheat needs cool conditions found in highlands.",
                "Recall wheat regions.",
              ],
            ),
            q1(
              "ag9b-crop-07",
              "foundation",
              "Horticultural crops include:",
              mcq(
                [
                  "Maize and beans",
                  "Tea and coffee",
                  "Fruits and vegetables for market",
                  "Sisal and cotton",
                ],
                2,
              ),
              "Fruits and vegetables for market",
              [
                "Horticulture covers fruits and vegetables grown for sale.",
                "Recall crop categories.",
              ],
            ),
            q1(
              "ag9b-crop-08",
              "foundation",
              "Following maize with beans in rotation is good because beans:",
              mcq(
                [
                  "Use less water only",
                  "Restore nitrogen to the soil",
                  "Kill all pests instantly",
                  "Need no sunlight",
                ],
                1,
              ),
              "Restore nitrogen to the soil",
              [
                "Legume root bacteria fix nitrogen back into the soil.",
                "Recall nitrogen fixation.",
              ],
            ),
            q1(
              "ag9b-crop-09",

              "foundation",

              "Study the cycle. Which step completes the missing stage marked ?",

              mcq(
                [
                  "Grow the same crop again",
                  "Grow legumes or rest the field",
                  "Stop farming forever",
                  "Burn the field",
                ],
                1,
              ),

              "Grow legumes or rest the field",

              [
                "After maize, legumes or fallow restore soil fertility.",
                "Read the rotation cycle.",
              ],

              rotationRing,
            ),
            bq({
              key: "ag9b-crop-10",
              difficulty: "standard",
              prompt: "State two benefits of crop rotation.",
              answer: text([
                "restores soil fertility through nitrogen fixation; reduces pests and diseases; controls weeds",
                "improves soil fertility and reduces pests and diseases",
              ]),
              finalAnswer:
                "Restores soil fertility and reduces pests and diseases",
              steps: [
                [
                  "Name one benefit",
                  "Nitrogen restoration or pest reduction.",
                  "B1",
                ],
                ["Name another benefit", "The other benefit.", "B1"],
              ],
              notes: ["Accept any two correct benefits."],
            }),
            q1(
              "ag9b-crop-11",
              "standard",
              "Why is monocropping (growing maize every season) risky?",
              mcq(
                [
                  "It always increases yields",
                  "It exhausts soil nutrients and encourages pests and diseases",
                  "It requires no labour",
                  "It prevents weeds completely",
                ],
                1,
              ),
              "It exhausts soil nutrients and encourages pests and diseases",
              [
                "Continuous maize depletes nitrogen and lets pests build up.",
                "Explain monocropping risk.",
              ],
            ),
            q1(
              "ag9b-crop-12",
              "standard",
              "A farmer in Kericho wants to grow a cash crop for export. Which crop is most suitable?",
              mcq(["Maize", "Rice", "Tea", "Cassava"], 2),
              "Tea",
              [
                "Tea is a highland cash crop grown for export.",
                "Match crop to region and use.",
              ],
            ),
            q1(
              "ag9b-crop-13",
              "standard",
              "Explain why maize is called a staple crop in Kenya.",
              text([
                "maize is the main food eaten by most Kenyans as ugali; it is grown widely across the country",
                "it is the main food crop for most people",
              ]),
              "Maize is the main food eaten by most Kenyans as ugali",
              [
                "Staple means the food most people rely on daily.",
                "Define staple crop.",
              ],
            ),
            bq({
              key: "ag9b-crop-14",
              difficulty: "standard",
              prompt:
                "A farmer grows maize every season and yields are falling. Give two problems this causes and two solutions.",
              answer: text([
                "problems: soil nutrient loss, pest and disease buildup; solutions: rotate with legumes and control pests",
                "soil exhaustion and pests; rotate crops and control pests",
              ]),
              finalAnswer:
                "Soil exhaustion and pests; rotate crops and control pests",
              steps: [
                [
                  "Identify problems",
                  "Nutrient depletion and pest/disease buildup.",
                  "M1",
                ],
                ["Suggest solutions", "Crop rotation and pest control.", "A1"],
              ],
            }),
            q1(
              "ag9b-crop-15",
              "standard",
              "What is the main purpose of leaving a field fallow or growing a cover crop?",
              mcq(
                [
                  "To grow cash crops faster",
                  "To restore soil fertility and control weeds",
                  "To make the field look green",
                  "To stop all rainfall",
                ],
                1,
              ),
              "To restore soil fertility and control weeds",
              [
                "Fallow and cover crops rebuild nutrients and suppress weeds.",
                "Recall fallow purpose.",
              ],
            ),
            q1(
              "ag9b-crop-16",
              "standard",
              "Which is the best crop rotation sequence for a smallholder?",
              mcq(
                [
                  "Maize, maize, maize",
                  "Maize, beans, maize",
                  "Beans, beans, beans",
                  "Coffee, coffee, coffee",
                ],
                1,
              ),
              "Maize, beans, maize",
              [
                "Alternating maize and legumes restores nitrogen.",
                "Evaluate rotation sequences.",
              ],
            ),
            q1(
              "ag9b-crop-17",
              "standard",
              "A cash crop is one that is:",
              mcq(
                [
                  "Eaten only by the farmer's family",
                  "Grown mainly for sale to earn income",
                  "Never watered",
                  "Grown only in deserts",
                ],
                1,
              ),
              "Grown mainly for sale to earn income",
              [
                "Cash crops like tea and coffee are grown for sale.",
                "Recall cash crop definition.",
              ],
            ),
            bq({
              key: "ag9b-crop-18",
              difficulty: "standard",
              prompt: "Name two legume crops grown in Kenya.",
              answer: text([
                "beans and peas; also green grams, cowpeas, pigeon peas",
                "beans and peas",
              ]),
              finalAnswer: "Beans and peas (or other legumes)",
              steps: [
                [
                  "Name one legume",
                  "Beans, peas, green grams, cowpeas or pigeon peas.",
                  "B1",
                ],
                ["Name another legume", "A second legume.", "B1"],
              ],
            }),
            q1(
              "ag9b-crop-19",
              "advanced",
              "Explain how crop rotation reduces the need for pesticides.",
              text([
                "many pests attack only one crop; changing crops each season starves the pest and breaks its life cycle, so fewer chemicals are needed",
                "rotation breaks pest cycles so fewer pesticides are needed",
              ]),
              "Rotation breaks pest cycles so fewer pesticides are needed",
              [
                "Pests specific to one crop cannot survive when it is removed.",
                "Link rotation to pest control.",
              ],
            ),
            bq({
              key: "ag9b-crop-20",
              difficulty: "advanced",
              prompt:
                "A farmer's maize field suffers repeated stem borer attack. Recommend a two-year rotation plan and justify it.",
              answer: text([
                "year one grow beans or another legume, year two return to maize; stem borers starve without maize and the legume restores nitrogen",
                "grow a legume for one year then maize; pests starve and soil improves",
              ]),
              finalAnswer:
                "Legume for one year, then maize; breaks pest cycle and restores fertility",
              steps: [
                [
                  "Plan the rotation",
                  "Replace maize with a legume for a season.",
                  "M1",
                ],
                [
                  "Justify",
                  "Pests starve without maize and nitrogen is restored.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-crop-21",
              "advanced",
              "Why are tea and coffee not included in annual crop rotation on most farms?",
              mcq(
                [
                  "They are annual crops",
                  "They are perennial crops that produce for many years",
                  "They cannot grow in Kenya",
                  "They are weeds",
                ],
                1,
              ),
              "They are perennial crops that produce for many years",
              [
                "Tea and coffee bushes live for decades, so they are not rotated yearly.",
                "Understand perennial crops.",
              ],
            ),
            q1(
              "ag9b-crop-22",
              "advanced",
              "Evaluate the statement: crop rotation is only about soil fertility.",
              text([
                "false; rotation also controls pests and diseases, manages weeds and improves soil structure, not only fertility",
                "false; it also controls pests and weeds",
              ]),
              "False; rotation also controls pests and diseases and manages weeds",
              [
                "Rotation has multiple benefits beyond fertility.",
                "Evaluate the statement.",
              ],
            ),
            bq({
              key: "ag9b-crop-23",
              difficulty: "advanced",
              prompt:
                "Design a three-year crop rotation for a smallholder growing maize and beans, and give one reason for each year.",
              answer: text([
                "year one maize for food, year two beans to fix nitrogen, year three maize or another crop after fertility is restored; reasons: food security, soil fertility, pest break",
                "maize, beans, maize; beans restore nitrogen and break pests",
              ]),
              finalAnswer:
                "Maize, beans, maize; beans restore nitrogen and break pest cycles",
              steps: [
                [
                  "Sequence the crops",
                  "Maize, legumes, then maize or another crop.",
                  "M1",
                ],
                ["Give reasons", "Food security and soil/pest benefits.", "A1"],
              ],
            }),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "seedbed-preparation-and-planting",
          title: "Seedbed preparation and planting",
          summary:
            "Describe seedbed and nursery preparation, sowing methods and transplanting.",
          lesson: {
            objectives: [
              "Describe how to prepare a seedbed and nursery",
              "Compare sowing methods: broadcasting, drilling and dibbling",
              "Explain transplanting and why spacing matters",
            ],
            explanation: [
              "A seedbed is the small prepared area where seeds are first sown. For crops like cabbage, tomatoes and tea, seedlings are raised in a nursery and later transplanted to the main field. A good site is sunny, well drained and near a water source.",
              "Seedbed preparation involves clearing weeds, digging the soil to a fine tilth (crumbly texture), adding compost or manure and levelling the bed. Seeds are sown thinly at the correct depth and spacing, then watered gently and kept weed-free until seedlings are ready.",
              "Seeds can be sown by broadcasting (scattering by hand), drilling (dropping in rows at set spacing) or dibbling (placing a few seeds in holes). Drilling and dibbling give more even spacing and make weeding easier; broadcasting is quick but wastes seed and gives uneven plants.",
              "Transplanting moves young seedlings from the nursery to the field once they have 3 to 4 true leaves. Seedlings must be hardened off — exposed gradually to sunlight and wind — before transplanting so they survive in the field. Correct spacing gives each plant enough room for roots, water and sunlight; overcrowding reduces yields.",
            ],
            keyFacts: [
              {
                title: "Seedbed",
                statement: "Prepared area where seeds are first sown.",
              },
              {
                title: "Nursery",
                statement: "Area for raising seedlings before transplanting.",
              },
              {
                title: "Tilth",
                statement:
                  "Fine, crumbly soil texture ideal for seed germination.",
              },
              {
                title: "Hardening off",
                statement: "Gradually exposing seedlings to field conditions.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to grow tomatoes. Explain where seeds should first be sown and when seedlings should be moved to the field.",
              steps: [
                "Sow tomato seeds in a prepared nursery seedbed.",
                "Raise seedlings until they have 3 to 4 true leaves.",
                "Harden off and transplant to the main field.",
              ],
              answer: "Nursery first; transplant after 3 to 4 true leaves",
            },
            commonMistakes: [
              "Sowing seeds too deep or too thick — poor germination and overcrowding",
              "Transplanting weak or very young seedlings",
              "Skipping hardening off, so seedlings wilt after transplanting",
            ],
            realLifeLink:
              "Most vegetable farmers in Kenya raise seedlings in nurseries because direct sowing wastes seed and makes early crop management harder.",
            diagrams: [nurseryFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Seedbed",
              statement: "Prepared area where seeds are sown first.",
            },
            {
              kind: "definition",
              title: "Transplanting",
              statement: "Moving seedlings from nursery to the field.",
            },
            {
              kind: "principle",
              title: "Spacing",
              statement:
                "Correct spacing gives plants room for roots, water and light.",
            },
          ],
          questions: [
            q1(
              "ag9b-seed-01",
              "foundation",
              "A seedbed is:",
              mcq(
                [
                  "A place for storing harvested grain",
                  "A prepared area where seeds are first sown",
                  "A building for animals",
                  "A type of fertiliser",
                ],
                1,
              ),
              "A prepared area where seeds are first sown",
              ["Recall the definition of a seedbed."],
            ),
            q1(
              "ag9b-seed-02",
              "foundation",
              "A nursery is used to:",
              mcq(
                [
                  "Store fertiliser",
                  "Raise seedlings before transplanting",
                  "Dry harvested crops",
                  "Keep animals",
                ],
                1,
              ),
              "Raise seedlings before transplanting",
              ["Nurseries produce strong seedlings for the field."],
            ),
            q1(
              "ag9b-seed-03",
              "foundation",
              "Tilth refers to:",
              mcq(
                [
                  "The colour of the soil",
                  "The fine, crumbly texture of prepared soil",
                  "The depth of a well",
                  "A type of seed",
                ],
                1,
              ),
              "The fine, crumbly texture of prepared soil",
              ["Tilth is the soil condition ideal for germination."],
            ),
            q1(
              "ag9b-seed-04",
              "foundation",
              "Transplanting is:",
              mcq(
                [
                  "Moving seedlings from the nursery to the field",
                  "Harvesting ripe crops",
                  "Applying fertiliser",
                  "Digging a well",
                ],
                0,
              ),
              "Moving seedlings from the nursery to the field",
              ["Recall the definition of transplanting."],
            ),
            q1(
              "ag9b-seed-05",
              "foundation",
              "Which sowing method gives the most even spacing?",
              mcq(
                [
                  "Broadcasting",
                  "Drilling or dibbling",
                  "Throwing seed by hand only",
                  "Wind dispersal",
                ],
                1,
              ),
              "Drilling or dibbling",
              ["Drilling and dibbling place seeds at set spacing."],
            ),
            q1(
              "ag9b-seed-06",
              "foundation",
              "Seeds should be sown:",
              mcq(
                [
                  "Very deep always",
                  "At the correct depth for the crop",
                  "On top of rocks",
                  "Without any water",
                ],
                1,
              ),
              "At the correct depth for the crop",
              ["Depth depends on seed size; small seeds need shallow sowing."],
            ),
            q1(
              "ag9b-seed-07",
              "foundation",
              "Hardening off means:",
              mcq(
                [
                  "Making seedlings grow faster",
                  "Gradually exposing seedlings to field conditions",
                  "Adding more water",
                  "Killing weak plants",
                ],
                1,
              ),
              "Gradually exposing seedlings to field conditions",
              ["Hardening off prepares seedlings for transplanting."],
            ),
            q1(
              "ag9b-seed-08",
              "foundation",
              "Broadcasting seed means:",
              mcq(
                [
                  "Placing seeds in rows",
                  "Scattering seeds by hand over the field",
                  "Transplanting seedlings",
                  "Storing seed in sacks",
                ],
                1,
              ),
              "Scattering seeds by hand over the field",
              ["Broadcasting is quick but gives uneven spacing."],
            ),
            q1(
              "ag9b-seed-09",

              "foundation",

              "Study the flow. Which step comes right after preparing the seedbed?",

              mcq(
                [
                  "Harvest the crop",
                  "Sow the seeds",
                  "Sell the produce",
                  "Build a barn",
                ],
                1,
              ),

              "Sow the seeds",

              ["After preparing the bed, seeds are sown."],

              nurseryFlow,
            ),
            bq({
              key: "ag9b-seed-10",
              difficulty: "standard",
              prompt: "List three steps in preparing a seedbed.",
              answer: text([
                "clear weeds, dig and break soil to fine tilth, add compost or manure, level the bed",
                "clear weeds, dig soil, add manure, level",
              ]),
              finalAnswer:
                "Clear weeds, dig to fine tilth, add manure and level",
              steps: [
                ["Name one step", "Clearing weeds or digging.", "B1"],
                ["Name two more steps", "Fine tilth, manure, levelling.", "B1"],
              ],
            }),
            q1(
              "ag9b-seed-11",
              "standard",
              "Why is correct spacing important when planting?",
              mcq(
                [
                  "It makes the field look neat only",
                  "It gives plants room for roots, water and sunlight",
                  "It stops all rainfall",
                  "It prevents seeds from germinating",
                ],
                1,
              ),
              "It gives plants room for roots, water and sunlight",
              ["Overcrowding reduces growth and yield."],
            ),
            q1(
              "ag9b-seed-12",
              "standard",
              "A farmer sows maize seeds 10 cm apart in all directions. What problem is likely?",
              text([
                "plants will be overcrowded, compete for nutrients and water, and yields will be low",
                "overcrowding and low yields",
              ]),
              "Plants will be overcrowded and yields will be low",
              ["Close spacing causes competition for resources."],
            ),
            q1(
              "ag9b-seed-13",
              "standard",
              "When should seedlings be transplanted to the main field?",
              mcq(
                [
                  "Immediately after sowing",
                  "When they have 3 to 4 true leaves",
                  "After they flower",
                  "When they are dead",
                ],
                1,
              ),
              "When they have 3 to 4 true leaves",
              ["Seedlings need a few true leaves before transplanting."],
            ),
            bq({
              key: "ag9b-seed-14",
              difficulty: "standard",
              prompt:
                "Maize is sown at 75 cm between rows and 25 cm between plants. Calculate the number of plants in one hectare (10 000 m²).",
              answer: num(53333, "plants", 100),
              finalAnswer: "About 53 333 plants per hectare",
              steps: [
                [
                  "Area per plant",
                  "0.75 m × 0.25 m = 0.1875 m² per plant.",
                  "M1",
                ],
                [
                  "Number of plants",
                  "10 000 ÷ 0.1875 ≈ 53 333 plants per hectare.",
                  "A1",
                ],
              ],
              notes: ["Accept answers rounding to 53 000–53 400."],
            }),
            q1(
              "ag9b-seed-15",
              "standard",
              "Why are seeds sown thinly in a nursery?",
              mcq(
                [
                  "To save water only",
                  "So seedlings are not overcrowded and grow strong",
                  "To make weeding impossible",
                  "To attract birds",
                ],
                1,
              ),
              "So seedlings are not overcrowded and grow strong",
              ["Thin sowing gives each seedling space to grow."],
            ),
            q1(
              "ag9b-seed-16",
              "standard",
              "Which is an advantage of drilling over broadcasting?",
              mcq(
                [
                  "It is always faster",
                  "It gives even spacing and makes weeding easier",
                  "It needs no seed",
                  "It prevents all pests",
                ],
                1,
              ),
              "It gives even spacing and makes weeding easier",
              ["Drilling spaces seeds uniformly in rows."],
            ),
            q1(
              "ag9b-seed-17",
              "standard",
              "A seedbed should be located:",
              mcq(
                [
                  "In a shady swamp",
                  "In a sunny, well-drained place near water",
                  "On a steep rocky slope",
                  "Inside a cattle shed",
                ],
                1,
              ),
              "In a sunny, well-drained place near water",
              ["Seedlings need sunlight, drainage and easy watering."],
            ),
            bq({
              key: "ag9b-seed-18",
              difficulty: "standard",
              prompt:
                "State two reasons for adding compost or manure to a seedbed.",
              answer: text([
                "adds nutrients for seedling growth; improves soil structure and water holding",
                "nutrients and better soil structure",
              ]),
              finalAnswer: "Adds nutrients and improves soil structure",
              steps: [
                ["Name one reason", "Nutrient supply or soil structure.", "B1"],
                ["Name another reason", "The other reason.", "B1"],
              ],
            }),
            q1(
              "ag9b-seed-19",
              "advanced",
              "Explain why direct sowing is preferred for maize while transplanting is preferred for tomatoes.",
              text([
                "maize germinates and grows well from direct sowing in the field; tomatoes are delicate and benefit from strong nursery seedlings that can be transplanted",
                "maize is direct sown; tomatoes are transplanted because they are delicate",
              ]),
              "Maize is direct sown; tomatoes are transplanted as delicate seedlings",
              ["Compare crop establishment methods."],
            ),
            bq({
              key: "ag9b-seed-20",
              difficulty: "advanced",
              prompt:
                "A farmer transplants tomato seedlings and most wilt within two days. Give two likely causes and two remedies.",
              answer: text([
                "causes: no hardening off, dry roots or shock; remedies: harden off seedlings and water immediately after transplanting",
                "lack of hardening off and transplant shock; harden off and water well",
              ]),
              finalAnswer:
                "No hardening off and transplant shock; harden off and water well",
              steps: [
                [
                  "Identify causes",
                  "No hardening off, root damage, dry conditions.",
                  "M1",
                ],
                [
                  "Suggest remedies",
                  "Harden off before transplanting and water well.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag9b-seed-21",
              difficulty: "advanced",
              prompt:
                "Calculate: a plot is 20 m long and 10 m wide. How many maize plants fit at 0.75 m × 0.25 m spacing?",
              answer: num(1067, "plants", 2),
              finalAnswer: "About 1067 plants",
              steps: [
                [
                  "Area = 20 × 10 = 200 m²; space per plant = 0.75 × 0.25 = 0.1875 m².",
                  "Find plot area and space per plant.",
                  "M1",
                ],
                [
                  "200 ÷ 0.1875 ≈ 1067 plants.",
                  "Divide plot area by space per plant.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-seed-22",
              "advanced",
              "Why might a farmer raise seedlings in a nursery instead of sowing directly in the field?",
              mcq(
                [
                  "To use more seed always",
                  "To get strong, uniform seedlings and better early survival",
                  "To avoid weeding forever",
                  "To grow only weeds",
                ],
                1,
              ),
              "To get strong, uniform seedlings and better early survival",
              ["Nursery care protects young plants until transplanting."],
            ),
            bq({
              key: "ag9b-seed-23",
              difficulty: "advanced",
              prompt:
                "Compare broadcasting and drilling for sowing wheat, and recommend one method with a reason.",
              answer: text([
                "broadcasting is fast but uneven; drilling gives even spacing and easier weeding — recommend drilling for better yield",
                "drilling is better because spacing is even",
              ]),
              finalAnswer: "Drilling is better because it gives even spacing",
              steps: [
                [
                  "Compare methods",
                  "Broadcasting uneven; drilling even.",
                  "M1",
                ],
                ["Recommend", "Drilling for better spacing and weeding.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "crop-pests-diseases-and-protection",
      title: "Crop Pests, Diseases and Protection",
      description:
        "Identify common crop pests, weeds and diseases and describe control and protection measures.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "crop-pests-and-weeds",
          title: "Crop pests and weeds",
          summary:
            "Identify common insect pests and weeds and describe methods of control.",
          lesson: {
            objectives: [
              "Define crop pests and weeds",
              "Identify common insect pests of Kenyan crops",
              "Describe physical, biological and chemical pest control",
            ],
            explanation: [
              "A pest is any organism that damages crops. Insect pests such as aphids, stem borers and fall armyworm attack leaves, stems and grains, reducing yield. Weeds are unwanted plants that compete with crops for water, nutrients, sunlight and space.",
              "Weeds can be annuals (complete life cycle in one season, e.g. witchweed, star grass) or perennials (live many seasons, e.g. couch grass, spear grass). Weeds are controlled by hand weeding, mulching, cultivation and herbicides. Early weeding is critical because young crops compete poorly with weeds.",
              "Insect pests are controlled physically (handpicking, traps), biologically (introducing natural enemies like ladybirds that eat aphids) or chemically (pesticides and insecticides). Cultural methods like crop rotation, early planting and field sanitation also reduce pest damage.",
              "Integrated Pest Management (IPM) combines all these methods sensibly. Pesticides should be used only when necessary, at the right dose and with protective clothing, because misuse harms beneficial insects, contaminates food and water, and can cause pest resistance. Always read and follow label instructions.",
            ],
            keyFacts: [
              {
                title: "Pest",
                statement: "Any organism that damages crops, e.g. insects.",
              },
              {
                title: "Weed",
                statement: "An unwanted plant competing with crops.",
              },
              {
                title: "Aphids",
                statement: "Sap-sucking insects that spread plant viruses.",
              },
              {
                title: "IPM",
                statement:
                  "Integrated use of cultural, biological and chemical control.",
              },
            ],
            workedExample: {
              problem:
                "A cabbage farmer finds small green insects on the leaves that leave a sticky substance. Identify the pest and suggest two control methods.",
              steps: [
                "Green sap-sucking insects with sticky honeydew suggest aphids.",
                "Control by spraying soapy water or encouraging ladybird predators.",
              ],
              answer: "Aphids; soap spray and biological control",
            },
            commonMistakes: [
              "Spraying pesticides without protective clothing — dangerous to health",
              "Using pesticides as the first option instead of cultural and biological control",
              "Weeding too late — early weeds cause the most damage",
            ],
            realLifeLink:
              "Fall armyworm is a major threat to maize in Kenya; farmers are trained to scout fields early and use IPM to limit damage.",
            diagrams: [pestTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Pest",
              statement: "An organism that damages crops.",
            },
            {
              kind: "definition",
              title: "Weed",
              statement: "An unwanted plant competing with crops.",
            },
            {
              kind: "principle",
              title: "IPM",
              statement:
                "Combining cultural, biological and chemical control is safest and most effective.",
            },
          ],
          questions: [
            q1(
              "ag9b-pest-01",
              "foundation",
              "A pest is:",
              mcq(
                [
                  "Any helpful insect",
                  "Any organism that damages crops",
                  "A type of fertiliser",
                  "A soil type",
                ],
                1,
              ),
              "Any organism that damages crops",
              ["Recall the definition of a pest."],
            ),
            q1(
              "ag9b-pest-02",
              "foundation",
              "A weed is:",
              mcq(
                [
                  "A crop grown for sale",
                  "An unwanted plant competing with crops",
                  "A type of pest spray",
                  "A disease of animals",
                ],
                1,
              ),
              "An unwanted plant competing with crops",
              ["Weeds compete for water, nutrients and light."],
            ),
            q1(
              "ag9b-pest-03",
              "foundation",
              "Aphids damage crops by:",
              mcq(
                [
                  "Boring into stems only",
                  "Sucking sap and spreading viruses",
                  "Eating soil",
                  "Blocking sunlight only",
                ],
                1,
              ),
              "Sucking sap and spreading viruses",
              ["Aphids pierce leaves and transmit viruses."],
            ),
            q1(
              "ag9b-pest-04",
              "foundation",
              "Fall armyworm mainly attacks:",
              mcq(["Cabbage", "Maize and sorghum", "Tea", "Coffee"], 1),
              "Maize and sorghum",
              ["Fall armyworm is a serious pest of cereals."],
            ),
            q1(
              "ag9b-pest-05",
              "foundation",
              "The simplest way to control weeds in a small garden is:",
              mcq(
                [
                  "Ignore them",
                  "Hand weeding or mulching",
                  "Flood the field",
                  "Burn the crops",
                ],
                1,
              ),
              "Hand weeding or mulching",
              ["Physical removal or mulching suppresses weeds."],
            ),
            q1(
              "ag9b-pest-06",
              "foundation",
              "Mulching controls weeds by:",
              mcq(
                [
                  "Feeding the weeds",
                  "Blocking sunlight so weeds cannot grow",
                  "Adding more pests",
                  "Making soil harder",
                ],
                1,
              ),
              "Blocking sunlight so weeds cannot grow",
              ["Mulch shades out and smothers weeds."],
            ),
            q1(
              "ag9b-pest-07",
              "foundation",
              "Stem borers damage maize by:",
              mcq(
                [
                  "Eating the roots only",
                  "Boring into stems and weakening plants",
                  "Spreading through water",
                  "Turning leaves yellow only",
                ],
                1,
              ),
              "Boring into stems and weakening plants",
              ["Stem borers tunnel into stems causing breakage."],
            ),
            q1(
              "ag9b-pest-08",
              "foundation",
              "An annual weed is one that:",
              mcq(
                [
                  "Lives for many years",
                  "Completes its life cycle in one season",
                  "Never flowers",
                  "Grows only in water",
                ],
                1,
              ),
              "Completes its life cycle in one season",
              ["Annuals like witchweed complete life in one year."],
            ),
            q1(
              "ag9b-pest-09",

              "foundation",

              "Study the table. Which pest affects maize?",

              mcq(
                [
                  "Aphids",
                  "Stem borer and fall armyworm",
                  "Weeds only",
                  "Ladybirds",
                ],
                1,
              ),

              "Stem borer and fall armyworm",

              ["Stem borer and fall armyworm attack maize."],

              pestTable,
            ),
            bq({
              key: "ag9b-pest-10",
              difficulty: "standard",
              prompt: "State two ways weeds harm crops.",
              answer: text([
                "compete for water, nutrients and sunlight; can harbour pests and diseases",
                "competition for nutrients and harbouring pests",
              ]),
              finalAnswer: "They compete for nutrients and can harbour pests",
              steps: [
                ["Name one harm", "Competition for resources.", "B1"],
                ["Name another harm", "Harbouring pests or diseases.", "B1"],
              ],
            }),
            q1(
              "ag9b-pest-11",
              "standard",
              "Why is early weeding more effective than late weeding?",
              mcq(
                [
                  "Weeds grow faster when old",
                  "Young crops compete poorly with weeds, so early removal protects them",
                  "Late weeding kills crops",
                  "Weeds cannot be removed late",
                ],
                1,
              ),
              "Young crops compete poorly with weeds, so early removal protects them",
              ["Early weeding prevents weeds from establishing."],
            ),
            q1(
              "ag9b-pest-12",
              "standard",
              "Biological control of pests means:",
              mcq(
                [
                  "Using more chemicals",
                  "Using natural enemies like predators and parasites",
                  "Burning the field",
                  "Flooding the crops",
                ],
                1,
              ),
              "Using natural enemies like predators and parasites",
              ["Ladybirds eating aphids is biological control."],
            ),
            q1(
              "ag9b-pest-13",
              "standard",
              "Which is a physical method of pest control?",
              mcq(
                [
                  "Spraying insecticide",
                  "Handpicking insects or using traps",
                  "Introducing predators",
                  "Crop rotation only",
                ],
                1,
              ),
              "Handpicking insects or using traps",
              ["Physical control removes pests directly."],
            ),
            bq({
              key: "ag9b-pest-14",
              difficulty: "standard",
              prompt:
                "A cabbage farmer finds green insects on leaves with a sticky substance. Identify the pest and suggest two control measures.",
              answer: text([
                "aphids; spray soapy water or attract ladybirds; also remove heavily infested leaves",
                "aphids; soap spray and biological control",
              ]),
              finalAnswer: "Aphids; soap spray and biological control",
              steps: [
                [
                  "Identify the pest",
                  "Aphids (sap-sucking, sticky honeydew).",
                  "M1",
                ],
                [
                  "Suggest controls",
                  "Soap spray, predators, leaf removal.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-pest-15",
              "standard",
              "Crop rotation helps control pests because:",
              mcq(
                [
                  "It makes pests stronger",
                  "Changing crops removes the host many pests depend on",
                  "It stops all rain",
                  "It kills all insects instantly",
                ],
                1,
              ),
              "Changing crops removes the host many pests depend on",
              ["Pests specific to one crop cannot survive rotation."],
            ),
            q1(
              "ag9b-pest-16",
              "standard",
              "Integrated Pest Management (IPM) is:",
              mcq(
                [
                  "Using only chemicals",
                  "Combining cultural, biological and chemical methods sensibly",
                  "Ignoring pests",
                  "Using the strongest pesticide always",
                ],
                1,
              ),
              "Combining cultural, biological and chemical methods sensibly",
              ["IPM uses all control methods wisely."],
            ),
            q1(
              "ag9b-pest-17",
              "standard",
              "Before spraying pesticide, a farmer should:",
              mcq(
                [
                  "Spray without protection",
                  "Wear protective clothing and read label instructions",
                  "Mix extra chemical",
                  "Spray at midday always",
                ],
                1,
              ),
              "Wear protective clothing and read label instructions",
              ["Safety first when handling chemicals."],
            ),
            bq({
              key: "ag9b-pest-18",
              difficulty: "standard",
              prompt: "Give two disadvantages of using too much pesticide.",
              answer: text([
                "harms beneficial insects and pollinators; contaminates food and water; causes pest resistance; dangerous to humans",
                "kills beneficial insects and pollutes the environment",
              ]),
              finalAnswer:
                "Harms beneficial insects and pollutes the environment",
              steps: [
                [
                  "Name one disadvantage",
                  "Harm to beneficial insects or pollution.",
                  "B1",
                ],
                [
                  "Name another disadvantage",
                  "Resistance, food contamination or health risk.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag9b-pest-19",
              "advanced",
              "Explain why relying only on pesticides is a poor pest control strategy.",
              text([
                "pests develop resistance, beneficial insects are killed, chemicals pollute food and water, and costs rise; IPM is safer and more sustainable",
                "resistance and environmental harm make chemicals-only control poor",
              ]),
              "Pesticide-only control causes resistance and environmental harm",
              ["Over-reliance on chemicals fails long-term."],
            ),
            bq({
              key: "ag9b-pest-20",
              difficulty: "advanced",
              prompt:
                "Design an IPM plan for a maize farmer facing fall armyworm, giving one cultural, one biological and one chemical measure.",
              answer: text([
                "cultural: early planting and field sanitation; biological: encourage natural enemies; chemical: targeted pesticide only when necessary",
                "early planting, natural enemies and careful spraying",
              ]),
              finalAnswer:
                "Early planting, natural enemies and targeted spraying",
              steps: [
                [
                  "Give cultural measure",
                  "Early planting, rotation or sanitation.",
                  "M1",
                ],
                [
                  "Give biological and chemical measures",
                  "Natural enemies; careful pesticide use.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-pest-21",
              "advanced",
              "Why are weeds considered more damaging to young crops than to mature crops?",
              mcq(
                [
                  "Young crops need no water",
                  "Young crops are small and compete poorly for light, water and nutrients",
                  "Mature crops eat weeds",
                  "Weeds only grow near old crops",
                ],
                1,
              ),
              "Young crops are small and compete poorly for light, water and nutrients",
              ["Seedlings are vulnerable to competition."],
            ),
            q1(
              "ag9b-pest-22",
              "advanced",
              "Evaluate the statement: herbicides are always better than hand weeding.",
              text([
                "false; herbicides are fast but can harm soil, water and beneficial plants, while hand weeding is safe but labour-intensive; choice depends on scale and weed type",
                "false; herbicides have drawbacks and hand weeding is safer",
              ]),
              "False; herbicides have drawbacks and hand weeding is safer",
              ["Weigh costs, safety and effectiveness of each method."],
            ),
            bq({
              key: "ag9b-pest-23",
              difficulty: "advanced",
              prompt:
                "A farmer notices aphids on beans and ladybirds on the same plants. Explain what is happening and what the farmer should do.",
              answer: text([
                "ladybirds are natural predators of aphids and are controlling them; the farmer should avoid spraying to protect the ladybirds",
                "ladybirds eat aphids; do not spray",
              ]),
              finalAnswer: "Ladybirds are controlling aphids; avoid spraying",
              steps: [
                [
                  "Identify the relationship",
                  "Ladybirds prey on aphids.",
                  "M1",
                ],
                [
                  "Advise the farmer",
                  "Do not spray; encourage predators.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "crop-diseases-and-protection",
          title: "Crop diseases and plant protection",
          summary:
            "Identify common crop diseases, explain the disease triangle and describe protection measures.",
          lesson: {
            objectives: [
              "Define plant disease and name common crop diseases",
              "Explain the disease triangle",
              "Describe prevention and control measures for crop diseases",
            ],
            explanation: [
              "A plant disease is an abnormal condition that reduces a plant's ability to grow and produce. Diseases are caused by pathogens — fungi, bacteria, viruses and nematodes — that attack leaves, stems, roots and fruits.",
              "Common crop diseases in Kenya include late blight of potato and tomato (fungal, causing dark spots and rotting), maize lethal necrosis (viral, causing yellowing and death), coffee berry disease (fungal, darkening berries) and cassava mosaic (viral, mottled leaves and stunted tubers).",
              "The disease triangle shows that disease occurs only when three factors meet: a susceptible host plant, a pathogen, and a favourable environment (warm, wet weather). Remove any one side and the disease cannot develop. This is why disease outbreaks are common in wet seasons.",
              "Protection uses prevention first: planting resistant varieties, using clean certified seed, rotating crops, removing diseased plants, controlling weeds and vectors (insects that spread disease), and keeping the farm clean. Chemical control uses fungicides and bactericides, applied correctly with protective clothing. Always follow label instructions and observe the correct pre-harvest interval.",
            ],
            keyFacts: [
              {
                title: "Pathogen",
                statement:
                  "Disease-causing organism: fungus, bacterium or virus.",
              },
              {
                title: "Disease triangle",
                statement:
                  "Disease needs host + pathogen + favourable environment.",
              },
              {
                title: "Late blight",
                statement:
                  "Fungal disease of potato and tomato with dark spots.",
              },
              {
                title: "Vector",
                statement:
                  "An organism such as an insect that spreads disease.",
              },
            ],
            workedExample: {
              problem:
                "Tomato leaves develop dark spots and rot after a long rainy period. Identify the likely disease and two control measures.",
              steps: [
                "Dark spots and rotting after rain suggest late blight.",
                "Use resistant varieties and spray with a suitable fungicide.",
              ],
              answer: "Late blight; resistant varieties and fungicides",
            },
            commonMistakes: [
              "Waiting for disease to appear before acting — prevention is cheaper",
              "Ignoring the pre-harvest interval — eating sprayed produce too soon is unsafe",
              "Confusing nutrient deficiency with disease",
            ],
            realLifeLink:
              "Kenya's potato farmers lose large harvests to late blight; agronomists advise resistant varieties and timely fungicide sprays during wet weather.",
            diagrams: [diseaseNet, cropDiseaseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Plant disease",
              statement:
                "An abnormal condition reducing a plant's growth and yield.",
            },
            {
              kind: "principle",
              title: "Disease triangle",
              statement:
                "Disease needs a host, a pathogen and a favourable environment.",
            },
            {
              kind: "principle",
              title: "Prevention",
              statement:
                "Clean seed, resistant varieties and hygiene prevent most diseases.",
            },
          ],
          questions: [
            q1(
              "ag9b-dis-01",
              "foundation",
              "A plant disease is:",
              mcq(
                [
                  "Normal growth",
                  "An abnormal condition that reduces growth and yield",
                  "A type of fertiliser",
                  "A healthy leaf colour",
                ],
                1,
              ),
              "An abnormal condition that reduces growth and yield",
              ["Recall the definition of plant disease."],
            ),
            q1(
              "ag9b-dis-02",
              "foundation",
              "Which is NOT a cause of plant diseases?",
              mcq(["Fungi", "Bacteria", "Viruses", "Good compost"], 3),
              "Good compost",
              ["Compost is beneficial; pathogens cause disease."],
            ),
            q1(
              "ag9b-dis-03",
              "foundation",
              "Late blight mainly affects:",
              mcq(["Maize", "Potato and tomato", "Tea", "Sisal"], 1),
              "Potato and tomato",
              ["Late blight is a fungal disease of potato and tomato."],
            ),
            q1(
              "ag9b-dis-04",
              "foundation",
              "Cassava mosaic disease causes:",
              mcq(
                [
                  "Dark spots on fruit",
                  "Mottled leaves and stunted tubers",
                  "Stem boring",
                  "Root rot only",
                ],
                1,
              ),
              "Mottled leaves and stunted tubers",
              ["Mosaic virus gives mottled leaves and stunts growth."],
            ),
            q1(
              "ag9b-dis-05",
              "foundation",
              "The disease triangle consists of:",
              mcq(
                [
                  "Sun, rain and wind",
                  "Host, pathogen and favourable environment",
                  "Seeds, soil and water only",
                  "Weeds, pests and fertiliser",
                ],
                1,
              ),
              "Host, pathogen and favourable environment",
              ["All three factors must be present for disease."],
            ),
            q1(
              "ag9b-dis-06",
              "foundation",
              "A vector is:",
              mcq(
                [
                  "A type of fertiliser",
                  "An organism such as an insect that spreads disease",
                  "A resistant variety",
                  "A storage crate",
                ],
                1,
              ),
              "An organism such as an insect that spreads disease",
              ["Aphids spreading viruses are vectors."],
            ),
            q1(
              "ag9b-dis-07",
              "foundation",
              "Coffee berry disease is caused by:",
              mcq(
                ["A virus only", "A fungus", "A nematode only", "Drought"],
                1,
              ),
              "A fungus",
              ["Coffee berry disease is fungal, causing dark lesions."],
            ),
            q1(
              "ag9b-dis-08",
              "foundation",
              "Maize lethal necrosis is caused by:",
              mcq(["A fungus", "A virus", "A bacterium only", "Weeds"], 1),
              "A virus",
              ["MLN is a viral disease causing yellowing and death."],
            ),
            q1(
              "ag9b-dis-09",

              "foundation",

              "Study the triangle. Which factor, if removed, stops disease?",

              mcq(
                [
                  "Removing any one of host, pathogen or environment",
                  "Adding more rain",
                  "Planting more crops",
                  "Ignoring weeds",
                ],
                0,
              ),

              "Removing any one of host, pathogen or environment",

              ["Break any side of the triangle and disease cannot develop."],

              diseaseNet,
            ),
            bq({
              key: "ag9b-dis-10",
              difficulty: "standard",
              prompt: "State two symptoms of late blight in tomatoes.",
              answer: text([
                "dark spots on leaves and fruit rotting; also wilting and stem lesions",
                "dark spots and rotting",
              ]),
              finalAnswer: "Dark spots on leaves and fruit rotting",
              steps: [
                ["Name one symptom", "Dark spots on leaves.", "B1"],
                ["Name another symptom", "Fruit rotting or wilting.", "B1"],
              ],
            }),
            q1(
              "ag9b-dis-11",
              "standard",
              "Why do crop diseases often appear during rainy seasons?",
              mcq(
                [
                  "Rain washes away all pests",
                  "Wet, warm conditions favour pathogen growth and spread",
                  "Rain makes plants immune",
                  "Diseases only occur in drought",
                ],
                1,
              ),
              "Wet, warm conditions favour pathogen growth and spread",
              ["Moisture helps fungi and bacteria multiply."],
            ),
            q1(
              "ag9b-dis-12",
              "standard",
              "Planting disease-resistant varieties is an example of:",
              mcq(
                [
                  "Chemical control",
                  "Preventive/cultural control",
                  "Doing nothing",
                  "Biological control only",
                ],
                1,
              ),
              "Preventive/cultural control",
              ["Resistant varieties prevent disease before it starts."],
            ),
            q1(
              "ag9b-dis-13",
              "standard",
              "Why should diseased plants be removed from the field?",
              mcq(
                [
                  "To feed animals",
                  "To stop the pathogen spreading to healthy plants",
                  "To make compost only",
                  "They look ugly",
                ],
                1,
              ),
              "To stop the pathogen spreading to healthy plants",
              ["Removing infected plants breaks the disease cycle."],
            ),
            bq({
              key: "ag9b-dis-14",
              difficulty: "standard",
              prompt:
                "A tomato farmer sees dark spots on leaves after rain. Identify the likely disease and suggest two control measures.",
              answer: text([
                "late blight; spray with a suitable fungicide and plant resistant varieties next season",
                "late blight; fungicide and resistant varieties",
              ]),
              finalAnswer:
                "Late blight; fungicide spray and resistant varieties",
              steps: [
                [
                  "Identify the disease",
                  "Late blight (dark spots, wet weather).",
                  "M1",
                ],
                [
                  "Suggest controls",
                  "Fungicide and resistant varieties.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-dis-15",
              "standard",
              "What is a fungicide used for?",
              mcq(
                [
                  "Killing insects only",
                  "Controlling fungal diseases",
                  "Adding nutrients",
                  "Weed control only",
                ],
                1,
              ),
              "Controlling fungal diseases",
              ["Fungicides target fungal pathogens."],
            ),
            q1(
              "ag9b-dis-16",
              "standard",
              "Crop rotation helps control plant diseases because:",
              mcq(
                [
                  "It makes diseases stronger",
                  "It removes the host plant the pathogen needs",
                  "It stops all rain",
                  "It kills all fungi instantly",
                ],
                1,
              ),
              "It removes the host plant the pathogen needs",
              ["Without the host, the pathogen cannot survive."],
            ),
            q1(
              "ag9b-dis-17",
              "standard",
              "The pre-harvest interval is:",
              mcq(
                [
                  "Time before planting",
                  "The waiting period between spraying and harvesting",
                  "Time spent storing",
                  "Time for germination",
                ],
                1,
              ),
              "The waiting period between spraying and harvesting",
              ["It ensures sprayed produce is safe to eat."],
            ),
            bq({
              key: "ag9b-dis-18",
              difficulty: "standard",
              prompt: "Give two preventive measures against crop diseases.",
              answer: text([
                "use clean certified seed and plant resistant varieties; also rotate crops and remove diseased plants",
                "clean seed, resistant varieties, rotation, hygiene",
              ]),
              finalAnswer: "Clean seed, resistant varieties and crop rotation",
              steps: [
                ["Name one measure", "Clean seed or resistant variety.", "B1"],
                [
                  "Name another measure",
                  "Rotation, hygiene or vector control.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag9b-dis-19",
              "advanced",
              "Using the disease triangle, explain why late blight outbreaks are worse in wet weather.",
              text([
                "wet warm weather is the favourable environment side of the triangle, so when host and pathogen are present disease develops quickly",
                "wet weather provides the favourable environment for the pathogen",
              ]),
              "Wet weather supplies the favourable environment in the disease triangle",
              ["Apply the disease triangle to weather conditions."],
            ),
            bq({
              key: "ag9b-dis-20",
              difficulty: "advanced",
              prompt:
                "A farmer keeps getting coffee berry disease every season. Suggest three integrated measures to break the cycle.",
              answer: text([
                "prune to improve air circulation, spray fungicide at the right time, remove and destroy infected berries, use resistant varieties",
                "pruning, timely fungicide and removing infected berries",
              ]),
              finalAnswer:
                "Pruning, timely fungicide and removing infected berries",
              steps: [
                [
                  "Name one measure",
                  "Pruning, fungicide, sanitation or resistant variety.",
                  "M1",
                ],
                ["Name two more measures", "The other two measures.", "A1"],
              ],
            }),
            q1(
              "ag9b-dis-21",
              "advanced",
              "Why is prevention considered better than cure for crop diseases?",
              mcq(
                [
                  "Diseases cannot be cured at all",
                  "Prevention is cheaper, safer and more reliable than treating after infection",
                  "Cures do not exist",
                  "Prevention needs no effort",
                ],
                1,
              ),
              "Prevention is cheaper, safer and more reliable than treating after infection",
              ["Once established, diseases are hard to control."],
            ),
            q1(
              "ag9b-dis-22",
              "advanced",
              "A farmer sprays fungicide and harvests tomatoes the same day. What risk does this pose?",
              text([
                "consumers may eat pesticide residues; the farmer should observe the pre-harvest interval on the label",
                "pesticide residues on food; observe pre-harvest interval",
              ]),
              "Pesticide residues on food; observe the pre-harvest interval",
              ["Harvesting too soon after spraying is unsafe."],
            ),
            bq({
              key: "ag9b-dis-23",
              difficulty: "advanced",
              prompt:
                "Explain how a farmer can use each side of the disease triangle to prevent late blight.",
              answer: text([
                "use resistant varieties to reduce susceptibility (host); keep field clean and control vectors (pathogen); improve drainage and avoid overhead watering (environment)",
                "resistant host, pathogen control, dry environment",
              ]),
              finalAnswer:
                "Resistant host, pathogen control and dry environment",
              steps: [
                ["Address the host", "Resistant varieties.", "M1"],
                [
                  "Address pathogen and environment",
                  "Sanitation/vectors and drainage.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "farm-produce-handling",
      title: "Farm Produce Handling and Marketing",
      description:
        "Describe harvesting, grading, storage and marketing of farm produce.",
      concepts: [
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "harvesting-and-grading",
          title: "Harvesting and grading",
          summary:
            "Identify the right time to harvest crops and describe grading and sorting of produce.",
          lesson: {
            objectives: [
              "Explain how to identify crop maturity for harvest",
              "Describe harvesting methods for common crops",
              "Explain grading and sorting of farm produce",
            ],
            explanation: [
              "Harvesting is gathering crops at the right stage of maturity. Harvesting too early gives low yield and poor quality; harvesting too late causes losses from pests, diseases and shattering. Maturity is judged by colour change, size, texture and dryness — maize is ready when cobs are fully formed and grains are hard, while vegetables are picked young and tender.",
              "Different crops need different methods. Maize and beans are picked by hand; tea and coffee leaves are plucked selectively; potatoes and carrots are dug or uprooted; fruits like mangoes are picked with clippers to avoid damage. Harvest should be done in the cool of the day to reduce heat damage.",
              "After harvest, produce is sorted and graded. Grading separates produce by size, colour, shape and quality — grade one is the best for export and supermarkets, lower grades go to local markets or processing. Damaged, diseased or discoloured produce is removed to prevent spoilage spreading.",
              "Careful handling prevents bruising, cuts and contamination. Crates should be clean and not overfilled; produce should not be stepped on or dropped from height. Good grading raises prices because buyers pay more for uniform, high-quality produce.",
            ],
            keyFacts: [
              {
                title: "Maturity",
                statement:
                  "Signs that a crop is ready to harvest: colour, size, texture.",
              },
              {
                title: "Grading",
                statement: "Sorting produce by size, colour and quality.",
              },
              {
                title: "Grade one",
                statement:
                  "The highest quality produce, best for export and supermarkets.",
              },
              {
                title: "Post-harvest loss",
                statement: "Produce wasted or spoiled after harvesting.",
              },
            ],
            workedExample: {
              problem:
                "A vegetable farmer picks tomatoes daily. Explain why daily picking gives better quality than waiting until all are ripe.",
              steps: [
                "Daily picking harvests each fruit at its best stage.",
                "Waiting causes over-ripening, cracking and pest damage.",
              ],
              answer:
                "Daily picking keeps quality high; waiting causes over-ripening",
            },
            commonMistakes: [
              "Harvesting too early or too late — both reduce quality",
              "Throwing or dropping produce — causes bruising",
              "Mixing damaged produce with good — lowers grade and price",
            ],
            realLifeLink:
              "Kenyan horticultural exporters grade French beans and capsicum carefully because European supermarkets reject poor-quality produce.",
            diagrams: [harvestFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Maturity",
              statement: "The stage when a crop is ready to harvest.",
            },
            {
              kind: "definition",
              title: "Grading",
              statement: "Sorting produce by quality and size.",
            },
            {
              kind: "principle",
              title: "Careful handling",
              statement: "Avoid bruising and contamination to protect quality.",
            },
          ],
          questions: [
            q1(
              "ag9b-harv-01",
              "foundation",
              "Harvesting is:",
              mcq(
                [
                  "Planting seeds",
                  "Gathering crops at the right stage of maturity",
                  "Storing grain",
                  "Weeding the field",
                ],
                1,
              ),
              "Gathering crops at the right stage of maturity",
              ["Recall the definition of harvesting."],
            ),
            q1(
              "ag9b-harv-02",
              "foundation",
              "Maize is ready to harvest when:",
              mcq(
                [
                  "The leaves are green",
                  "Grains are hard and cobs fully formed",
                  "The plant is flowering",
                  "The cobs are empty",
                ],
                1,
              ),
              "Grains are hard and cobs fully formed",
              ["Maize matures when kernels harden and dry."],
            ),
            q1(
              "ag9b-harv-03",
              "foundation",
              "Grading produce means:",
              mcq(
                [
                  "Cooking it",
                  "Sorting by size, colour and quality",
                  "Selling it cheap",
                  "Throwing it away",
                ],
                1,
              ),
              "Sorting by size, colour and quality",
              ["Grading sorts produce into quality classes."],
            ),
            q1(
              "ag9b-harv-04",
              "foundation",
              "Grade one produce is:",
              mcq(
                [
                  "The worst quality",
                  "The best quality for export and supermarkets",
                  "Damaged produce",
                  "Produce for animals only",
                ],
                1,
              ),
              "The best quality for export and supermarkets",
              ["Grade one fetches the highest price."],
            ),
            q1(
              "ag9b-harv-05",
              "foundation",
              "Why should vegetables be harvested early in the morning or cool of the day?",
              mcq(
                [
                  "Pests are asleep",
                  "Heat damages produce and wilts leaves",
                  "It is easier to see",
                  "Soil is wet",
                ],
                1,
              ),
              "Heat damages produce and wilts leaves",
              ["Cool conditions reduce heat damage after harvest."],
            ),
            q1(
              "ag9b-harv-06",
              "foundation",
              "Tea is harvested by:",
              mcq(
                [
                  "Uprooting the bush",
                  "Plucking the young leaves selectively",
                  "Cutting the whole plant",
                  "Digging roots",
                ],
                1,
              ),
              "Plucking the young leaves selectively",
              ["Tea bushes are plucked for two leaves and a bud."],
            ),
            q1(
              "ag9b-harv-07",
              "foundation",
              "Sorting out damaged or diseased produce before packing prevents:",
              mcq(
                [
                  "Better prices only",
                  "Spoilage spreading and contamination of good produce",
                  "More weeds",
                  "Faster growth",
                ],
                1,
              ),
              "Spoilage spreading and contamination of good produce",
              ["Removing bad produce protects the batch."],
            ),
            q1(
              "ag9b-harv-08",
              "foundation",
              "Maturity of a crop can be judged by:",
              mcq(
                [
                  "Smell only",
                  "Colour, size and texture",
                  "Price only",
                  "The weather",
                ],
                1,
              ),
              "Colour, size and texture",
              ["Visual and tactile signs show maturity."],
            ),
            q1(
              "ag9b-harv-09",

              "foundation",

              "Study the flow. Which step comes after harvesting?",

              mcq(
                [
                  "Planting seeds",
                  "Sorting and grading",
                  "Weeding",
                  "Fertilising",
                ],
                1,
              ),

              "Sorting and grading",

              ["After harvest, produce is sorted and graded."],

              harvestFlow,
            ),
            bq({
              key: "ag9b-harv-10",
              difficulty: "standard",
              prompt: "State two signs that maize is ready for harvest.",
              answer: text([
                "grains are hard and fully formed; husks turn brown and cobs droop",
                "hard grains and brown husks",
              ]),
              finalAnswer: "Hard grains and brown husks",
              steps: [
                ["Name one sign", "Hard grains or brown husks.", "B1"],
                ["Name another sign", "Cob drooping or full cobs.", "B1"],
              ],
            }),
            q1(
              "ag9b-harv-11",
              "standard",
              "Why is harvesting too early a problem?",
              mcq(
                [
                  "It gives higher yield",
                  "Yield and quality are low because the crop has not matured",
                  "It prevents all pests",
                  "It makes storage easier only",
                ],
                1,
              ),
              "Yield and quality are low because the crop has not matured",
              ["Immature crops have low weight and poor quality."],
            ),
            q1(
              "ag9b-harv-12",
              "standard",
              "Harvesting too late causes losses because:",
              mcq(
                [
                  "Crops grow faster",
                  "Pests, diseases and shattering damage the crop",
                  "Grains become harder only",
                  "Nothing bad happens",
                ],
                1,
              ),
              "Pests, diseases and shattering damage the crop",
              ["Over-mature crops lose quality and quantity."],
            ),
            q1(
              "ag9b-harv-13",
              "standard",
              "Why do exporters pay more for grade one produce?",
              mcq(
                [
                  "It is cheaper to grow",
                  "It is uniform, attractive and meets quality standards",
                  "It needs no water",
                  "It grows faster",
                ],
                1,
              ),
              "It is uniform, attractive and meets quality standards",
              ["High-grade produce commands premium prices."],
            ),
            bq({
              key: "ag9b-harv-14",
              difficulty: "standard",
              prompt:
                "A farmer harvests tomatoes and throws them into sacks, causing bruising. Explain two problems this causes and two better practices.",
              answer: text([
                "problems: bruising and rotting reduce quality and price; better practices: pick gently and pack in clean crates",
                "bruising lowers quality; use crates and gentle handling",
              ]),
              finalAnswer:
                "Bruising lowers quality; use crates and gentle handling",
              steps: [
                ["Identify problems", "Bruising, damage, lower grade.", "M1"],
                ["Suggest practices", "Gentle picking and clean crates.", "A1"],
              ],
            }),
            q1(
              "ag9b-harv-15",
              "standard",
              "Why are potatoes harvested by digging rather than picking?",
              mcq(
                [
                  "They grow on trees",
                  "They grow underground and must be dug up",
                  "They are picked by hand daily",
                  "They cannot be touched",
                ],
                1,
              ),
              "They grow underground and must be dug up",
              ["Root/tuber crops need digging or uprooting."],
            ),
            q1(
              "ag9b-harv-16",
              "standard",
              "Which tool is best for picking mature mangoes without damage?",
              mcq(
                [
                  "A machete",
                  "A picking clippers or pole",
                  "A spade",
                  "Hands only",
                ],
                1,
              ),
              "A picking clippers or pole",
              ["Clippers avoid tearing the fruit."],
            ),
            q1(
              "ag9b-harv-17",
              "standard",
              "Grading helps farmers because it:",
              mcq(
                [
                  "Wastes produce",
                  "Separates quality so good produce earns more",
                  "Stops all sales",
                  "Makes crops grow faster",
                ],
                1,
              ),
              "Separates quality so good produce earns more",
              ["Grading sorts produce into price classes."],
            ),
            bq({
              key: "ag9b-harv-18",
              difficulty: "standard",
              prompt:
                "Give two reasons why damaged produce should not be mixed with good produce.",
              answer: text([
                "it lowers the overall grade and price; it can spread rot and contamination to good produce",
                "lowers grade and spreads spoilage",
              ]),
              finalAnswer: "Lowers grade and spreads spoilage",
              steps: [
                ["Name one reason", "Lower grade/price.", "B1"],
                [
                  "Name another reason",
                  "Spreads spoilage or contamination.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag9b-harv-19",
              "advanced",
              "A cabbage farmer harvests whole heads once. Explain why this loses quality compared to selective picking of outer leaves.",
              text([
                "whole-head harvest stops further growth and wastes the plant; picking outer leaves allows regrowth and continuous yield",
                "outer-leaf picking gives continuous yield; whole harvest ends production",
              ]),
              "Selective picking gives continuous yield; whole harvest ends production",
              ["Compare harvest methods for leafy crops."],
            ),
            bq({
              key: "ag9b-harv-20",
              difficulty: "advanced",
              prompt:
                "A farmer sells maize cobs mixed with broken and mouldy ones and gets a low price. Explain why and suggest two improvements.",
              answer: text([
                "mixed quality lowers grade and price; improvements: grade and dry properly before selling, and sell clean uniform cobs",
                "low grade lowers price; grade, dry and sell clean produce",
              ]),
              finalAnswer:
                "Mixed quality lowers price; grade and dry before selling",
              steps: [
                [
                  "Explain the low price",
                  "Poor grading and quality reduce value.",
                  "M1",
                ],
                [
                  "Suggest improvements",
                  "Grade, dry and sell uniform produce.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag9b-harv-21",
              "advanced",
              "Why is post-harvest loss a serious problem for farmers?",
              mcq(
                [
                  "It increases income",
                  "Produce spoils or is wasted, reducing income and food supply",
                  "It saves time",
                  "It improves quality",
                ],
                1,
              ),
              "Produce spoils or is wasted, reducing income and food supply",
              ["Losses after harvest reduce what farmers earn."],
            ),
            q1(
              "ag9b-harv-22",
              "advanced",
              "Evaluate the statement: the best time to harvest is always when the crop is fully ripe.",
              text([
                "not always; some crops are harvested before full maturity for tenderness (e.g. vegetables) or at specific stages for storage (e.g. green bananas)",
                "false; some crops are harvested before full maturity",
              ]),
              "False; some crops are harvested before full maturity",
              ["Harvest stage depends on crop and market."],
            ),
            bq({
              key: "ag9b-harv-23",
              difficulty: "advanced",
              prompt:
                "A cooperative rejects a farmer's beans for poor quality. Suggest three things the farmer should change next season.",
              answer: text([
                "control pests and diseases during growth, harvest at correct maturity, sort and grade properly before delivery",
                "pest control, correct harvest timing, proper grading",
              ]),
              finalAnswer:
                "Pest control, correct harvest timing and proper grading",
              steps: [
                [
                  "Name one change",
                  "Field care, harvest timing or grading.",
                  "M1",
                ],
                ["Name two more", "The other two improvements.", "A1"],
              ],
            }),
          ],
        }),
        /* ------------------------------------------------------------ */
        makeConcept({
          slug: "postharvest-storage-and-marketing",
          title: "Post-harvest handling, storage and marketing",
          summary:
            "Describe curing, storage, value addition and marketing channels for farm produce.",
          lesson: {
            objectives: [
              "Explain curing and storage of farm produce",
              "Describe value addition through processing",
              "Identify marketing channels for farm produce",
            ],
            explanation: [
              "After harvesting, produce must be handled carefully to prevent losses. Curing is drying or hardening produce to extend shelf life — potatoes and onions are cured in a shaded, airy place for one to two weeks, while coffee is dried on raised beds before milling. Curing seals wounds and reduces rot.",
              "Storage keeps produce safe until sale or consumption. Good storage is clean, dry, cool, dark and well ventilated. Cribs and raised stores protect maize from moisture and rodents; silos store grain hermetically; root crops like cassava are processed quickly because they spoil fast. Proper storage reduces losses from mould, pests and rodents.",
              "Value addition means processing produce into more valuable products — maize into flour, milk into yoghurt and ghee, fruits into juices and dried products, coffee into roasted beans. Processed products last longer, earn more per unit and open new markets.",
              "Farmers sell produce through various channels: local markets, middlemen/brokers, cooperatives, institutions (schools, hospitals), supermarkets and export companies. Cooperatives aggregate smallholder produce, grade it and negotiate better prices. Keeping records of sales and costs helps farmers plan and access credit.",
            ],
            keyFacts: [
              {
                title: "Curing",
                statement: "Drying or hardening produce to extend shelf life.",
              },
              {
                title: "Storage",
                statement:
                  "Keeping produce clean, dry, cool and ventilated until sale.",
              },
              {
                title: "Value addition",
                statement: "Processing produce into more valuable products.",
              },
              {
                title: "Marketing channel",
                statement:
                  "The route produce takes to reach buyers, e.g. markets, cooperatives, supermarkets.",
              },
            ],
            workedExample: {
              problem:
                "A maize farmer sells fresh maize cobs cheaply. Suggest two ways to increase income through value addition.",
              steps: [
                "Dry the maize and mill it into flour.",
                "Sell flour or packaged products for a higher price.",
              ],
              answer: "Dry and mill maize into flour for higher value",
            },
            commonMistakes: [
              "Storing produce wet or in damp rooms — causes mould and rot",
              "Selling immediately after harvest at low prices",
              "Ignoring record keeping — makes it hard to plan and borrow",
            ],
            realLifeLink:
              "Kenya's dairy cooperatives collect milk daily, process some into yoghurt and ghee, and pay farmers more than selling raw milk to brokers.",
            diagrams: [postharvestFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Curing",
              statement: "Drying or hardening produce to extend shelf life.",
            },
            {
              kind: "definition",
              title: "Value addition",
              statement:
                "Processing produce to increase its value and shelf life.",
            },
            {
              kind: "principle",
              title: "Storage",
              statement: "Clean, dry, cool, ventilated storage reduces losses.",
            },
          ],
          questions: [
            q1(
              "ag9b-post-01",
              "foundation",
              "Curing is:",
              mcq(
                [
                  "Cooking produce",
                  "Drying or hardening produce to extend shelf life",
                  "Selling produce",
                  "Planting seeds",
                ],
                1,
              ),
              "Drying or hardening produce to extend shelf life",
              ["Curing like drying potatoes extends storage life."],
            ),
            q1(
              "ag9b-post-02",
              "foundation",
              "Value addition means:",
              mcq(
                [
                  "Adding water only",
                  "Processing produce into more valuable products",
                  "Adding more pests",
                  "Throwing away waste",
                ],
                1,
              ),
              "Processing produce into more valuable products",
              ["Processing like milling flour adds value."],
            ),
            q1(
              "ag9b-post-03",
              "foundation",
              "Good storage conditions are:",
              mcq(
                [
                  "Wet and dark",
                  "Clean, dry, cool and ventilated",
                  "Hot and crowded",
                  "Open to rats",
                ],
                1,
              ),
              "Clean, dry, cool and ventilated",
              ["Dry, airy storage prevents mould and pests."],
            ),
            q1(
              "ag9b-post-04",
              "foundation",
              "A marketing channel is:",
              mcq(
                [
                  "A type of fertiliser",
                  "The route produce takes to reach buyers",
                  "A storage crate",
                  "A crop variety",
                ],
                1,
              ),
              "The route produce takes to reach buyers",
              ["Channels include markets, brokers, cooperatives."],
            ),
            q1(
              "ag9b-post-05",
              "foundation",
              "Potatoes are cured to:",
              mcq(
                [
                  "Make them sweeter only",
                  "Dry the skins and reduce rot during storage",
                  "Kill all nutrients",
                  "Grow new plants",
                ],
                1,
              ),
              "Dry the skins and reduce rot during storage",
              ["Curing hardens skins and reduces spoilage."],
            ),
            q1(
              "ag9b-post-06",
              "foundation",
              "A cooperative helps farmers by:",
              mcq(
                [
                  "Buying all produce cheaply",
                  "Aggregating produce and negotiating better prices",
                  "Stopping all sales",
                  "Growing only tea",
                ],
                1,
              ),
              "Aggregating produce and negotiating better prices",
              ["Cooperatives pool produce for better markets."],
            ),
            q1(
              "ag9b-post-07",
              "foundation",
              "Maize is commonly stored in:",
              mcq(
                [
                  "Plastic bags in the sun",
                  "Cribs or silos to keep it dry",
                  "Water",
                  "Open fields",
                ],
                1,
              ),
              "Cribs or silos to keep it dry",
              ["Dry raised storage protects grain."],
            ),
            q1(
              "ag9b-post-08",
              "foundation",
              "Processing milk into yoghurt is an example of:",
              mcq(["Curing", "Value addition", "Grading", "Weeding"], 1),
              "Value addition",
              ["Processing adds value and extends shelf life."],
            ),
            q1(
              "ag9b-post-09",

              "foundation",

              "Study the flow. What should happen right after grading produce?",

              mcq(
                [
                  "Sell at any price",
                  "Pre-cool or cure then store",
                  "Leave in the sun",
                  "Mix with weeds",
                ],
                1,
              ),

              "Pre-cool or cure then store",

              ["After grading, produce is cooled or cured then stored."],

              postharvestFlow,
            ),
            bq({
              key: "ag9b-post-10",
              difficulty: "standard",
              prompt: "Name two ways farmers can add value to their produce.",
              answer: text([
                "processing into flour, yoghurt, juices or dried products; also grading and packaging",
                "processing and packaging",
              ]),
              finalAnswer: "Processing and packaging",
              steps: [
                ["Name one way", "Processing or packaging.", "B1"],
                ["Name another way", "The other way.", "B1"],
              ],
            }),
            q1(
              "ag9b-post-11",
              "standard",
              "Why does proper storage reduce post-harvest losses?",
              mcq(
                [
                  "It makes produce grow",
                  "It protects produce from mould, pests and moisture",
                  "It stops all sales",
                  "It adds water",
                ],
                1,
              ),
              "It protects produce from mould, pests and moisture",
              ["Good storage prevents spoilage."],
            ),
            q1(
              "ag9b-post-12",
              "standard",
              "Cassava spoils quickly after harvest mainly because:",
              mcq(
                [
                  "It is too dry",
                  "It has high moisture and must be processed soon",
                  "It is a grain",
                  "It cannot be eaten",
                ],
                1,
              ),
              "It has high moisture and must be processed soon",
              ["Fresh cassava roots rot fast; they need quick processing."],
            ),
            q1(
              "ag9b-post-13",
              "standard",
              "Which is an advantage of selling through a cooperative?",
              mcq(
                [
                  "Prices are always lower",
                  "Better prices through bulk selling and grading",
                  "Produce is never graded",
                  "No records are kept",
                ],
                1,
              ),
              "Better prices through bulk selling and grading",
              ["Cooperatives aggregate and negotiate."],
            ),
            bq({
              key: "ag9b-post-14",
              difficulty: "standard",
              prompt:
                "A dairy farmer sells raw milk cheaply to a broker. Suggest two ways to increase income.",
              answer: text([
                "sell through a cooperative for better prices; process milk into yoghurt or ghee for value addition",
                "cooperative and processing into yoghurt",
              ]),
              finalAnswer: "Sell via cooperative and process into yoghurt",
              steps: [
                ["Suggest one way", "Cooperative or processing.", "M1"],
                ["Suggest another way", "The other way.", "A1"],
              ],
            }),
            q1(
              "ag9b-post-15",
              "standard",
              "Which marketing channel often pays the highest prices for grade one horticultural produce?",
              mcq(
                [
                  "Local roadside stall",
                  "Supermarkets and export companies",
                  "Feeding animals",
                  "Composting",
                ],
                1,
              ),
              "Supermarkets and export companies",
              ["Formal markets pay premiums for quality."],
            ),
            q1(
              "ag9b-post-16",
              "standard",
              "Why should farmers keep records of sales and costs?",
              mcq(
                [
                  "Records are useless",
                  "They help plan, compare profits and access credit",
                  "They stop pests",
                  "They replace weeding",
                ],
                1,
              ),
              "They help plan, compare profits and access credit",
              ["Records support farm business management."],
            ),
            q1(
              "ag9b-post-17",
              "standard",
              "Coffee is cured by:",
              mcq(
                [
                  "Boiling it",
                  "Drying the parchment coffee on raised beds",
                  "Soaking in water only",
                  "Freezing it",
                ],
                1,
              ),
              "Drying the parchment coffee on raised beds",
              ["Coffee is sun-dried on raised beds before milling."],
            ),
            bq({
              key: "ag9b-post-18",
              difficulty: "standard",
              prompt: "Give two causes of post-harvest losses on farms.",
              answer: text([
                "poor storage allowing mould, moisture and pests; rough handling causing bruising and damage; also delayed marketing",
                "poor storage and rough handling",
              ]),
              finalAnswer: "Poor storage and rough handling",
              steps: [
                ["Name one cause", "Poor storage or rough handling.", "B1"],
                [
                  "Name another cause",
                  "The other cause or delayed marketing.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag9b-post-19",
              "advanced",
              "Explain why processing produce can increase a farmer's income even if the raw price is the same.",
              text([
                "processed products have longer shelf life, reduce losses, can be sold in larger quantities and command higher prices per unit",
                "longer shelf life and higher prices per unit",
              ]),
              "Processed products last longer and earn higher prices",
              ["Value addition reduces losses and raises price."],
            ),
            bq({
              key: "ag9b-post-20",
              difficulty: "advanced",
              prompt:
                "A farmer harvests 100 kg of tomatoes but loses 30 kg to rot before reaching market. Explain three ways to reduce this loss.",
              answer: text([
                "harvest at the right stage, handle gently and package in crates, store cool and ventilated, sell quickly or process",
                "proper harvest, careful handling, good storage and fast marketing",
              ]),
              finalAnswer:
                "Proper harvest, careful handling, good storage and fast marketing",
              steps: [
                [
                  "Name two measures",
                  "Harvest timing and handling/storage.",
                  "M1",
                ],
                ["Name a third measure", "Fast marketing or processing.", "A1"],
              ],
            }),
            q1(
              "ag9b-post-21",
              "advanced",
              "Compare selling fresh maize versus selling milled maize flour in terms of value and shelf life.",
              text([
                "fresh maize cobs sell cheaply and spoil fast; flour stores longer, wastes less and earns more per unit",
                "flour stores longer and earns more than fresh cobs",
              ]),
              "Flour stores longer and earns more than fresh cobs",
              ["Weigh shelf life, losses and price."],
            ),
            q1(
              "ag9b-post-22",
              "advanced",
              "Evaluate the statement: middlemen always exploit farmers and should be avoided.",
              text([
                "not always; middlemen provide transport and market access but take a margin; farmers can reduce dependence through cooperatives and direct sales",
                "middlemen have a role but farmers can use cooperatives",
              ]),
              "Middlemen provide access but farmers can use cooperatives",
              ["Balanced evaluation of marketing channels."],
            ),
            bq({
              key: "ag9b-post-23",
              difficulty: "advanced",
              prompt:
                "A farmer wants to sell dried mangoes instead of fresh mangoes. Explain two advantages and one challenge.",
              answer: text([
                "advantages: longer shelf life and higher value; challenge: needs equipment, time and quality control for drying",
                "longer shelf life and higher price; challenge is drying equipment and quality",
              ]),
              finalAnswer:
                "Longer shelf life and higher price; challenge is processing",
              steps: [
                ["Give advantages", "Shelf life and higher value.", "M1"],
                [
                  "Give the challenge",
                  "Processing cost or quality control.",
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
