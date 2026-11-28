import { bq, flow, mcq, num, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 5 Agriculture (Upper Primary) — expansion strand.
 * Covers new topics: land preparation and planting, caring for crops,
 * harvesting and after-harvest handling, crop pests and crop diseases.
 * Question keys are prefixed "ag5a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const prepFlow = flow(
  "Steps of land preparation",
  [
    ["Clearing", "Remove weeds, bushes and old crop remains."],
    ["Ploughing", "Turn the topsoil to loosen it and mix in manure."],
    ["Harrowing", "Break the large clods into fine soil."],
    ["Ridging", "Make ridges and furrows for planting and drainage."],
    ["Planting", "Put seeds or seedlings at the right depth and spacing."],
  ],
  { caption: "Land must be prepared in this order before planting." },
);

const plantingTable = table(
  ["Method", "How it is done", "Crops suited to it"],
  [
    ["Drilling", "Seeds are dropped in rows at even spacing", "Maize, beans, sorghum"],
    ["Dibbling", "Seeds are pressed into small holes", "Vegetables, beans"],
    ["Broadcasting", "Seeds are scattered over the whole plot", "Millet, pasture grass"],
    ["Transplanting", "Seedlings are moved from a nursery", "Sukuma wiki, tomatoes, tea"],
  ],
  "Methods of planting crops",
);

const careTable = table(
  ["Crop care activity", "Why it is done"],
  [
    ["Weeding", "Removes weeds that compete with crops for water and nutrients"],
    ["Top dressing", "Adds manure or fertiliser to feed growing crops"],
    ["Mulching", "Covers soil to keep moisture and stop weeds"],
    ["Irrigation", "Supplies water when rain is not enough"],
  ],
  "Care given to crops after planting",
);

const harvestFlow = flow(
  "From harvest to storage",
  [
    ["Harvesting", "Crops are picked or cut when they are mature."],
    ["Threshing", "Grains are beaten or rubbed to remove them from the heads."],
    ["Winnowing", "The chaff is blown away from the grain."],
    ["Drying", "Grain is sun-dried to lower moisture and stop mould."],
    ["Storing", "Dried produce is kept in clean dry containers or stores."],
  ],
  { caption: "After-harvest steps keep produce safe for a long time." },
);

const pestTable = table(
  ["Pest", "Crop attacked", "Sign of damage"],
  [
    ["Aphids", "Sukuma wiki, cabbage", "Curled leaves and sticky 'honeydew'"],
    ["Caterpillars", "Maize, kales", "Holes chewed in leaves"],
    ["Weevils", "Stored maize and beans", "Holes and dust in stored grain"],
    ["Birds", "Maize, rice", "Eaten grains on the cobs"],
    ["Termites", "Seedlings, young crops", "Seedlings and stems cut at the base"],
  ],
  "Common crop pests in Kenya",
);

const diseaseTable = table(
  ["Disease", "Crop attacked", "Sign of disease"],
  [
    ["Maize smut", "Maize", "Big grey galls on the cobs"],
    ["Early blight", "Tomatoes, potatoes", "Dark spots on leaves"],
    ["Powdery mildew", "Cucurbits, beans", "White powdery coating on leaves"],
    ["Mosaic virus", "Cassava, beans", "Mottled yellow and green leaves"],
    ["Wilt", "Tomatoes, cassava", "Leaves and stems droop and dry"],
  ],
  "Common crop diseases in Kenya",
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Production                                             */
/* ------------------------------------------------------------------ */

export const agriculture5ExpandA: StrandSeed = {
  slug: "crop-production",
  title: "Crop Production",
  subStrands: [
    {
      slug: "growing-crops",
      title: "Growing Crops",
      description:
        "Describe how land is prepared, crops are planted, cared for and harvested.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "land-preparation-and-planting",
          title: "Land preparation and planting",
          summary:
            "Explain the steps of preparing land and the methods and rules of planting crops.",
          lesson: {
            objectives: [
              "Describe the steps of land preparation",
              "Explain how to select good seed",
              "Describe methods of planting and correct spacing and depth",
            ],
            explanation: [
              "Before crops are planted, the land must be prepared so that seeds can grow well. First the land is cleared of weeds, bushes and old crop remains, usually with a panga or slasher. Then the soil is ploughed — turned over with a jembe or plough to loosen it and mix in manure. After ploughing, large clods of soil are broken by harrowing so the soil becomes fine and crumbly.",
              "Ridges and furrows are then made. Ridges are raised lines of soil and furrows are the channels between them. They help water drain away in wet areas, support plants and make weeding easier. Flat land is used where waterlogging is a risk.",
              "Good seed is clean, dry, disease-free and from a certified source with a high germination rate — meaning most seeds will sprout. Seeds are planted by drilling (dropping in rows), dibbling (pressing into holes), broadcasting (scattering) or transplanting seedlings from a nursery, as for sukuma wiki and tomatoes.",
              "Seeds should be planted at the right depth — usually two to three times their size — and covered gently with soil. Spacing matters: plants too close compete for water and nutrients, while plants too far apart waste land. For maize, spacing of about 75 cm between rows and 25 cm between plants is common.",
            ],
            keyFacts: [
              {
                title: "Clearing",
                statement: "Remove weeds and bushes with a panga or slasher before ploughing.",
              },
              {
                title: "Ploughing and harrowing",
                statement: "Ploughing loosens soil; harrowing breaks clods into fine soil.",
              },
              {
                title: "Ridging",
                statement: "Ridges drain water and support plants; used in wet areas.",
              },
              {
                title: "Good seed",
                statement: "Clean, dry, disease-free seed from a certified source with high germination.",
              },
            ],
            workedExample: {
              problem:
                "A maize field is planted at 75 cm between rows and 25 cm between plants. How many plants fit in one hectare (10,000 m²)?",
              steps: [
                "Area per plant = 0.75 m × 0.25 m = 0.1875 m².",
                "Plants per hectare = 10,000 ÷ 0.1875 ≈ 53,333 plants.",
              ],
              answer: "About 53,000 plants",
            },
            commonMistakes: [
              "Planting seeds too deep — the shoot cannot reach the surface",
              "Planting too close together — plants compete and yield drops",
              "Using old or damp seed that will not germinate",
              "Skipping clearing — weeds grow with the crop and steal nutrients",
            ],
            realLifeLink:
              "Most Kenyan farmers prepare shambas by hand with a jembe; large farms use tractors and ploughs, but the same order — clear, plough, harrow, ridge, plant — is followed.",
            diagrams: [prepFlow, plantingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Land preparation",
              statement:
                "The steps of clearing, ploughing, harrowing and ridging that make soil ready for planting.",
            },
            {
              kind: "property",
              title: "Germination",
              statement:
                "Germination is the sprouting of a seed; good seed has a high germination rate.",
            },
            {
              kind: "principle",
              title: "Spacing and depth",
              statement:
                "Correct spacing avoids competition; correct depth protects the seed and lets the shoot emerge.",
            },
          ],
          questions: [
            q1(
              "ag5a-land-01",
              "foundation",
              "What is land preparation?",
              mcq(
                [
                  "Harvesting all the crops",
                  "Making the soil ready for planting",
                  "Selling farm produce",
                  "Building a kraal for animals",
                ],
                1,
              ),
              "Making the soil ready for planting",
              ["Land preparation prepares soil for seeds.", "Define the term."],
            ),
            q1(
              "ag5a-land-02",
              "foundation",
              "Which is the FIRST step of land preparation?",
              mcq(
                ["Ridging", "Clearing weeds and bushes", "Planting seeds", "Harvesting"],
                1,
              ),
              "Clearing weeds and bushes",
              ["Clearing removes weeds before soil work.", "Recall the order of steps."],
            ),
            q1(
              "ag5a-land-03",
              "foundation",
              "What is ploughing?",
              mcq(
                [
                  "Watering the crops",
                  "Turning over the topsoil to loosen it",
                  "Spraying pests",
                  "Planting seeds in rows",
                ],
                1,
              ),
              "Turning over the topsoil to loosen it",
              ["Ploughing loosens and mixes the soil.", "Define ploughing."],
            ),
            q1(
              "ag5a-land-04",
              "foundation",
              "What is the main purpose of ridges on a farm?",
              mcq(
                [
                  "To store harvested grain",
                  "To drain water and support plants",
                  "To keep animals inside",
                  "To spray pesticides",
                ],
                1,
              ),
              "To drain water and support plants",
              ["Ridges drain water and support crops.", "Recall the function of ridges."],
            ),
            q1(
              "ag5a-land-05",
              "foundation",
              "Which of the following makes good planting seed?",
              mcq(
                [
                  "Old damp seed from last season",
                  "Clean, dry, disease-free certified seed",
                  "Seed mixed with sand",
                  "Half-eaten maize grains",
                ],
                1,
              ),
              "Clean, dry, disease-free certified seed",
              ["Good seed is clean, dry and disease-free.", "Choose quality seed."],
            ),
            q1(
              "ag5a-land-06",
              "foundation",
              "In which planting method are seeds scattered over the whole plot?",
              mcq(["Drilling", "Transplanting", "Broadcasting", "Dibbling"], 2),
              "Broadcasting",
              ["Broadcasting scatters seeds.", "Recall planting methods."],
            ),
            q1(
              "ag5a-land-07",
              "foundation",
              "What is dibbling?",
              mcq(
                [
                  "Scattering seed by hand",
                  "Pressing seeds into small holes",
                  "Moving seedlings from a nursery",
                  "Ploughing with a tractor",
                ],
                1,
              ),
              "Pressing seeds into small holes",
              ["Dibbling makes planting holes.", "Define the method."],
            ),
            q1(
              "ag5a-land-08",
              "foundation",
              "Which crops are usually planted by transplanting?",
              mcq(
                ["Maize and sorghum", "Millet and rice", "Sukuma wiki and tomatoes", "Beans and groundnuts"],
                2,
              ),
              "Sukuma wiki and tomatoes",
              ["Vegetable crops use transplanted seedlings.", "Match crops to method."],
            ),
            q1(
              "ag5a-land-09",
              "foundation",
              "What does germination mean?",
              mcq(
                [
                  "The drying of harvested grain",
                  "The sprouting of a seed",
                  "The weeding of a field",
                  "The sale of farm produce",
                ],
                1,
              ),
              "The sprouting of a seed",
              ["Germination is seed sprouting.", "Define the term."],
            ),
            q1(
              "ag5a-land-10",
              "foundation",
              "Why should seeds be covered with soil after planting?",
              mcq(
                [
                  "To attract birds",
                  "To protect them and keep them in contact with moisture",
                  "To stop them from sprouting",
                  "To make them dry faster",
                ],
                1,
              ),
              "To protect them and keep them in contact with moisture",
              ["Soil cover protects seeds and holds moisture.", "Explain covering seeds."],
            ),
            q1(
              "ag5a-land-11",
              "standard",
              "Arrange the following land preparation steps in the correct order: ridging, clearing, harrowing, ploughing.",
              mcq(
                [
                  "Clearing, ridging, ploughing, harrowing",
                  "Clearing, ploughing, harrowing, ridging",
                  "Ploughing, clearing, ridging, harrowing",
                  "Harrowing, ridging, clearing, ploughing",
                ],
                1,
              ),
              "Clearing, ploughing, harrowing, ridging",
              ["Clear first, then plough, harrow and ridge.", "Recall the sequence."],
            ),
            q1(
              "ag5a-land-12",
              "standard",
              "Why is harrowing done after ploughing?",
              mcq(
                [
                  "To kill all the insects",
                  "To break large clods into fine soil",
                  "To plant the seeds",
                  "To water the field",
                ],
                1,
              ),
              "To break large clods into fine soil",
              ["Harrowing breaks clods after ploughing.", "Explain the purpose."],
            ),
            q1(
              "ag5a-land-13",
              "standard",
              "What is the main advantage of drilling compared with broadcasting?",
              mcq(
                [
                  "It uses less seed",
                  "It gives even spacing which makes weeding easier",
                  "It needs no soil preparation",
                  "It works only for trees",
                ],
                1,
              ),
              "It gives even spacing which makes weeding easier",
              ["Drilled rows give even spacing.", "Compare planting methods."],
            ),
            q1(
              "ag5a-land-14",
              "standard",
              "A farmer plants maize seeds 10 cm deep. What problem could this cause?",
              mcq(
                [
                  "The seeds will be eaten by birds",
                  "The shoots may not reach the surface",
                  "The soil will become too wet",
                  "The seeds will germinate faster",
                ],
                1,
              ),
              "The shoots may not reach the surface",
              ["Too-deep planting stops shoots emerging.", "Link depth to germination."],
            ),
            q1(
              "ag5a-land-15",
              "standard",
              "Why is spacing important when planting crops?",
              mcq(
                [
                  "It makes the field look tidy",
                  "Plants too close compete for water and nutrients",
                  "It stops animals from entering",
                  "It makes harvesting faster only",
                ],
                1,
              ),
              "Plants too close compete for water and nutrients",
              ["Close spacing causes competition.", "Explain spacing."],
            ),
            q1(
              "ag5a-land-16",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Maize and beans", "Millet and sorghum", "Sukuma wiki and tomatoes", "Tea and coffee"],
                2,
              ),
              "Sukuma wiki and tomatoes",
              ["Transplanting suits vegetable seedlings.", "Recall the table."],
              table(
                ["Method", "Crops suited to it"],
                [
                  ["Drilling", "Maize and beans"],
                  ["Broadcasting", "Millet and pasture"],
                  ["Transplanting", "?"],
                ],
              ),
            ),
            bq({
              key: "ag5a-land-17",
              difficulty: "standard",
              prompt:
                "Explain two reasons why certified, disease-free seed is better than seed saved from a sick crop.",
              answer: text([
                "certified seed has high germination so more plants grow; it is free from diseases that could spread to the whole field",
                "better germination and no disease; saved seed may carry disease and sprout poorly",
              ]),
              finalAnswer: "Better germination and freedom from disease",
              steps: [
                ["Germination", "Certified seed sprouts more reliably.", "M1"],
                ["Disease freedom", "It does not carry diseases into the field.", "A1"],
              ],
            }),
            q1(
              "ag5a-land-18",
              "standard",
              "In which type of area are ridges most useful?",
              mcq(
                [
                  "Areas with heavy rainfall where waterlogging occurs",
                  "Very dry deserts only",
                  "Rocky mountain tops",
                  "Flooded river beds",
                ],
                0,
              ),
              "Areas with heavy rainfall where waterlogging occurs",
              ["Ridges drain excess water.", "Match ridges to climate."],
            ),
            q1(
              "ag5a-land-19",
              "standard",
              "A maize field is planted at 75 cm between rows and 25 cm between plants. What is the area occupied by one plant?",
              num(0.1875, "m²", 0.001),
              "0.1875 m²",
              ["0.75 × 0.25 = 0.1875 m²", "Multiply row and plant spacing."],
            ),
            q1(
              "ag5a-land-20",
              "standard",
              "Why do farmers transplant sukuma wiki instead of broadcasting its seed directly?",
              text([
                "seedlings grow faster and are easier to manage; direct sowing gives poor, uneven growth",
                "transplanted seedlings establish quickly and give a better crop",
              ]),
              "Seedlings establish faster and give better, more even growth",
              ["Seedlings are stronger and easier to space.", "Explain transplanting."],
            ),
            q1(
              "ag5a-land-21",
              "advanced",
              "A new shamba is covered with thick weeds and has hard, compacted soil. Describe the correct order of work a farmer should do before planting maize.",
              text([
                "clear the weeds and bushes, plough to loosen the soil, harrow to break clods, then make ridges before planting",
                "clear, plough, harrow and ridge in that order",
              ]),
              "Clear, plough, harrow, then ridge before planting",
              ["Each step prepares soil for the next.", "Recall land preparation sequence."],
            ),
            bq({
              key: "ag5a-land-22",
              difficulty: "advanced",
              prompt:
                "A farmer plants all his maize seeds 2 cm deep instead of the recommended 5 cm. Predict two effects on the crop and explain why.",
              answer: text([
                "birds may eat the shallow seeds and the seedlings may dry out; correct depth protects seeds and keeps moisture around them",
                "seeds may be eaten or dry; deeper planting protects them",
              ]),
              finalAnswer: "Seeds may be eaten or dry out; correct depth protects them",
              steps: [
                ["Effect one", "Shallow seeds can be eaten by birds or dry out.", "M1"],
                ["Explanation", "Correct depth keeps seeds moist and hidden.", "A1"],
              ],
            }),
            bq({
              key: "ag5a-land-23",
              difficulty: "advanced",
              prompt:
                "Wanjiru's bean seeds fail to sprout after planting. Give two possible reasons related to the seed or planting, and one way to avoid each.",
              answer: text([
                "old or damp seed with low germination — use certified fresh seed; planted too deep or too shallow — plant at correct depth and cover gently",
                "poor seed quality or wrong depth; buy certified seed and plant correctly",
              ]),
              finalAnswer: "Poor seed quality or wrong depth; use certified seed and plant correctly",
              steps: [
                ["Reason one", "Old, damp or low-germination seed.", "M1"],
                ["Reason two", "Wrong depth or poor soil cover.", "M1"],
                ["Prevention", "Certified seed and correct planting.", "A1"],
              ],
            }),
            q1(
              "ag5a-land-24",
              "advanced",
              "Explain why a farmer might choose flat land instead of ridges for growing paddy rice in a flooded field.",
              text([
                "rice grows in standing water; ridges would drain the water away, so flat land keeps the field flooded",
                "flat land holds water which rice needs; ridges would drain it",
              ]),
              "Rice needs standing water; flat land keeps the field flooded",
              ["Match land form to crop water needs.", "Link ridges to drainage."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "caring-for-growing-crops",
          title: "Caring for growing crops",
          summary:
            "Describe weeding, manuring, mulching and watering as ways to keep crops healthy and productive.",
          lesson: {
            objectives: [
              "Explain why crops need weeding, feeding and water",
              "Describe top dressing with manure and fertiliser",
              "Explain mulching and irrigation",
            ],
            explanation: [
              "After planting, crops need regular care to grow well. Weeds are unwanted plants that grow with the crop. They compete with crops for water, nutrients and sunlight, and can harbour pests and diseases. Weeding is done by hand or with a jembe, and should be done early and regularly — the first weeding is most important.",
              "Crops also need nutrients. Top dressing means adding manure or fertiliser to the soil around growing plants. Manure is rotted animal or plant waste — organic fertiliser — while fertilisers like CAN and DAP are manufactured chemicals. Top dressing is usually done when crops are knee-high or flowering. The right amount matters: too little starves the crop, too much can burn the roots.",
              "Mulching covers the soil around plants with dry grass, leaves or polythene. It keeps moisture in the soil, stops weeds from growing and keeps soil cool. It is very useful in dry areas and for vegetables.",
              "Crops need water to grow. Rain-fed crops depend on rainfall, but when rain fails farmers irrigate. Irrigation supplies water through channels, sprinklers or drip pipes. Drip irrigation saves the most water because it drops water directly at the roots. Signs that a crop needs water include wilting leaves in the morning and dry cracked soil.",
            ],
            keyFacts: [
              {
                title: "Weeding",
                statement: "Removes competing weeds; most important when crops are young.",
              },
              {
                title: "Top dressing",
                statement: "Adding manure or fertiliser to feed growing crops.",
              },
              {
                title: "Mulching",
                statement: "Covers soil to keep moisture and stop weeds.",
              },
              {
                title: "Irrigation",
                statement: "Supplying water to crops when rain is not enough.",
              },
            ],
            workedExample: {
              problem:
                "Kamau's maize is knee-high and the leaves are turning yellow. The soil is poor. What should he do and why?",
              steps: [
                "Yellow leaves on poor soil show the crop lacks nutrients.",
                "He should top dress with manure or fertiliser to supply nutrients.",
              ],
              answer: "Top dress with manure or fertiliser",
            },
            commonMistakes: [
              "Waiting too long to weed — young weeds are easy to remove and do less damage",
              "Applying too much fertiliser — it can burn crop roots",
              "Thinking rain-fed crops never need water — dry spells require irrigation",
              "Mulching with fresh green material that rots and attracts pests",
            ],
            realLifeLink:
              "In dry areas like Machakos, farmers dig water pans and use drip kits so sukuma wiki and tomatoes survive the dry season.",
            diagrams: [careTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Weeding",
              statement:
                "Removing unwanted plants that compete with crops for water, nutrients and light.",
            },
            {
              kind: "property",
              title: "Top dressing",
              statement:
                "Adding manure or fertiliser around growing plants to supply nutrients.",
            },
            {
              kind: "principle",
              title: "Water needs",
              statement:
                "Crops need steady moisture; irrigation supplements rainfall when it fails.",
            },
          ],
          questions: [
            q1(
              "ag5a-care-01",
              "foundation",
              "What are weeds?",
              mcq(
                [
                  "Useful plants grown on purpose",
                  "Unwanted plants that grow with the crop",
                  "Types of fertiliser",
                  "Tools for harvesting",
                ],
                1,
              ),
              "Unwanted plants that grow with the crop",
              ["Weeds compete with crops.", "Define weeds."],
            ),
            q1(
              "ag5a-care-02",
              "foundation",
              "Why is weeding important for crops?",
              mcq(
                [
                  "It makes the field look beautiful",
                  "Weeds compete with crops for water, nutrients and light",
                  "It helps animals find food",
                  "It dries the soil faster",
                ],
                1,
              ),
              "Weeds compete with crops for water, nutrients and light",
              ["Weeds steal what crops need.", "Explain weeding."],
            ),
            q1(
              "ag5a-care-03",
              "foundation",
              "What is top dressing?",
              mcq(
                [
                  "Harvesting the crop",
                  "Adding manure or fertiliser to growing plants",
                  "Planting more seeds",
                  "Building a fence",
                ],
                1,
              ),
              "Adding manure or fertiliser to growing plants",
              ["Top dressing feeds growing crops.", "Define top dressing."],
            ),
            q1(
              "ag5a-care-04",
              "foundation",
              "Which of the following is an organic fertiliser?",
              mcq(["CAN", "DAP", "Manure", "Urea"], 2),
              "Manure",
              ["Manure comes from animals and plants.", "Classify fertilisers."],
            ),
            q1(
              "ag5a-care-05",
              "foundation",
              "What is mulching?",
              mcq(
                [
                  "Covering soil around plants with dry grass or leaves",
                  "Spraying crops with water",
                  "Cutting weeds with a panga",
                  "Digging planting holes",
                ],
                0,
              ),
              "Covering soil around plants with dry grass or leaves",
              ["Mulch covers and protects soil.", "Define mulching."],
            ),
            q1(
              "ag5a-care-06",
              "foundation",
              "What is irrigation?",
              mcq(
                [
                  "Growing crops without water",
                  "Supplying water to crops when rain is not enough",
                  "Removing weeds from the field",
                  "Selling crops at the market",
                ],
                1,
              ),
              "Supplying water to crops when rain is not enough",
              ["Irrigation adds water to crops.", "Define irrigation."],
            ),
            q1(
              "ag5a-care-07",
              "foundation",
              "Which tool or method is used for weeding small vegetables?",
              mcq(
                ["Pesticide spray", "Hand pulling", "Combine harvester", "Panga only"],
                1,
              ),
              "Hand pulling",
              ["Hand pulling removes weeds in gardens.", "Choose weeding method."],
            ),
            q1(
              "ag5a-care-08",
              "foundation",
              "What is the main benefit of mulching in a dry area?",
              mcq(
                [
                  "It makes weeds grow faster",
                  "It keeps moisture in the soil",
                  "It attracts more pests",
                  "It makes the soil harder",
                ],
                1,
              ),
              "It keeps moisture in the soil",
              ["Mulch holds soil moisture.", "Recall mulching benefits."],
            ),
            q1(
              "ag5a-care-09",
              "foundation",
              "When is the best time to top dress maize?",
              mcq(
                ["After harvesting", "When the crop is knee-high or flowering", "Before planting", "During the dry season only"],
                1,
              ),
              "When the crop is knee-high or flowering",
              ["Top dress when crop needs nutrients most.", "Recall timing."],
            ),
            q1(
              "ag5a-care-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["To make the field look tidy", "To stop weeds and keep moisture in the soil", "To fertilise the crops", "To control pests"],
                1,
              ),
              "To stop weeds and keep moisture in the soil",
              ["Mulching stops weeds and holds moisture.", "Recall the table."],
              table(
                ["Activity", "Why it is done"],
                [
                  ["Weeding", "Removes competing weeds"],
                  ["Mulching", "?"],
                  ["Irrigation", "Supplies water"],
                ],
              ),
            ),
            bq({
              key: "ag5a-care-11",
              difficulty: "standard",
              prompt:
                "Name two signs that a crop is not getting enough water.",
              answer: text([
                "wilted or drooping leaves; dry cracked soil around the plant",
                "leaves wilt in the morning; soil is dry",
              ]),
              finalAnswer: "Wilting leaves and dry soil",
              steps: [
                ["Sign one", "Leaves wilt or droop.", "B1"],
                ["Sign two", "Soil around plant is dry.", "B1"],
              ],
            }),
            q1(
              "ag5a-care-12",
              "standard",
              "Why is the first weeding of a crop the most important?",
              mcq(
                [
                  "Weeds are biggest then",
                  "Young weeds are easy to remove before they compete with the crop",
                  "The soil is wettest then",
                  "Crops do not need water then",
                ],
                1,
              ),
              "Young weeds are easy to remove before they compete with the crop",
              ["Early weeding stops weed damage.", "Explain timing."],
            ),
            q1(
              "ag5a-care-13",
              "standard",
              "What is the difference between manure and fertiliser?",
              mcq(
                [
                  "Manure is natural waste; fertiliser is manufactured",
                  "They are exactly the same",
                  "Fertiliser is only for animals",
                  "Manure is only for watering",
                ],
                0,
              ),
              "Manure is natural waste; fertiliser is manufactured",
              ["Manure is organic; fertiliser is chemical.", "Compare the two."],
            ),
            q1(
              "ag5a-care-14",
              "standard",
              "What can happen if too much fertiliser is applied to crops?",
              mcq(
                [
                  "The crops grow faster forever",
                  "It can burn the roots and damage the plants",
                  "The soil becomes too fertile to grow anything",
                  "Nothing bad happens",
                ],
                1,
              ),
              "It can burn the roots and damage the plants",
              ["Excess fertiliser burns roots.", "Explain correct dosage."],
            ),
            q1(
              "ag5a-care-15",
              "standard",
              "Why is drip irrigation considered the most water-saving method?",
              mcq(
                [
                  "It waters the whole field evenly",
                  "It drops water directly at the roots with little waste",
                  "It uses no water at all",
                  "It only works in swamps",
                ],
                1,
              ),
              "It drops water directly at the roots with little waste",
              ["Drip delivers water at roots.", "Compare irrigation methods."],
            ),
            q1(
              "ag5a-care-16",
              "standard",
              "A farmer mulches his sukuma wiki with dry grass. Give two benefits he will get.",
              text([
                "soil keeps moisture so less watering is needed; weeds are suppressed",
                "moisture is retained and weeds are stopped",
              ]),
              "Moisture is retained and weeds are suppressed",
              ["Mulch holds water and blocks weeds.", "List two benefits."],
            ),
            q1(
              "ag5a-care-17",
              "standard",
              "Why should weeds be removed before they flower and set seed?",
              mcq(
                [
                  "They look ugly",
                  "They spread seeds that cause more weeds next season",
                  "They attract butterflies",
                  "They help the crops grow",
                ],
                1,
              ),
              "They spread seeds that cause more weeds next season",
              ["Weeds reproduce through seeds.", "Explain weed control."],
            ),
            q1(
              "ag5a-care-18",
              "standard",
              "Otieno notices his maize leaves turning pale yellow during a dry spell. What is the most likely problem and what should he do?",
              text([
                "the crop lacks water; he should irrigate or water the plants",
                "water stress; irrigate the crop",
              ]),
              "The crop lacks water; irrigate it",
              ["Yellowing in dry spell shows water need.", "Diagnose and act."],
            ),
            q1(
              "ag5a-care-19",
              "standard",
              "What is the main purpose of top dressing with fertiliser?",
              mcq(
                [
                  "To kill weeds",
                  "To supply nutrients to growing crops",
                  "To water the plants",
                  "To protect seeds from birds",
                ],
                1,
              ),
              "To supply nutrients to growing crops",
              ["Top dressing feeds the crop.", "Recall its purpose."],
            ),
            bq({
              key: "ag5a-care-20",
              difficulty: "advanced",
              prompt:
                "A vegetable farmer in a dry area can either irrigate every day or mulch heavily and irrigate twice a week. Explain why the second option may be better.",
              answer: text([
                "mulch keeps soil moist so less frequent watering is needed; it also stops weeds and keeps roots cool, saving labour and water",
                "mulching reduces water need and weed growth",
              ]),
              finalAnswer: "Mulching reduces watering needs and suppresses weeds",
              steps: [
                ["Mulch effect", "Mulch retains soil moisture.", "M1"],
                ["Benefit", "Less watering and weeding needed.", "A1"],
              ],
            }),
            q1(
              "ag5a-care-21",
              "advanced",
              "Why do farmers avoid using fresh green weeds as mulch?",
              mcq(
                [
                  "They are too expensive",
                  "Fresh material rots, attracts pests and may carry weed seeds",
                  "They make the soil too soft",
                  "They attract birds only",
                ],
                1,
              ),
              "Fresh material rots, attracts pests and may carry weed seeds",
              ["Fresh mulch causes problems.", "Explain mulch choice."],
            ),
            q1(
              "ag5a-care-22",
              "advanced",
              "A farmer top dresses her maize with fertiliser but the crop still grows poorly. Suggest two other crop care practices she may be neglecting.",
              text([
                "weeding — weeds compete with the crop; watering/irrigation — the crop may lack moisture",
                "weeding and watering",
              ]),
              "Weeding and watering/irrigation",
              ["Nutrients alone are not enough.", "Name other care needs."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "harvesting-and-after",
          title: "Harvesting and after-harvest handling",
          summary:
            "Describe when and how crops are harvested and the steps of threshing, winnowing, drying and storing.",
          lesson: {
            objectives: [
              "Describe signs that a crop is ready for harvest",
              "Explain methods of harvesting",
              "Describe threshing, winnowing, drying and storage",
            ],
            explanation: [
              "Crops should be harvested when they are mature — not too early, when produce is small, and not too late, when quality drops or losses occur. Maize is ready when the cobs are dry and the husks turn brown. Beans are ready when the pods are dry and rattling. Sukuma wiki and other vegetables are picked leaf by leaf as needed. Tomatoes are picked when red and firm.",
              "Harvesting is done by hand for most crops — picking, cutting or pulling. A sickle or panga is used for cereals and grasses. Large farms use machines like combine harvesters. Careful harvesting avoids damaging the crop or the plant, which matters for crops picked many times like sukuma wiki.",
              "After harvesting grain crops, threshing removes the grains from the heads or pods by beating, rubbing or trampling. Winnowing separates the grain from the chaff — the light husks — usually by tossing the mixture in the wind or using a winnowing tray. The grain is then dried in the sun to reduce moisture, which stops mould and rot.",
              "Finally, dried produce is stored in clean, dry, rat-proof containers or stores to protect it from pests, moisture and theft. Proper storage keeps grain safe for months, providing food security for the family through the dry season.",
            ],
            keyFacts: [
              {
                title: "Harvest timing",
                statement: "Harvest when mature: maize cobs dry, bean pods dry, vegetables picked as needed.",
              },
              {
                title: "Threshing",
                statement: "Beating or rubbing to remove grains from heads or pods.",
              },
              {
                title: "Winnowing",
                statement: "Separating grain from chaff using wind or a tray.",
              },
              {
                title: "Drying and storage",
                statement: "Sun-dry grain, then store in clean dry containers to stop mould and pests.",
              },
            ],
            workedExample: {
              problem:
                "A farmer harvests beans, beats them to remove seeds from pods, then tosses the mixture in the wind. Name the two processes described.",
              steps: [
                "Beating pods to remove seeds is threshing.",
                "Tossing in wind to remove husks is winnowing.",
              ],
              answer: "Threshing and winnowing",
            },
            commonMistakes: [
              "Harvesting too early — produce is small and will not store well",
              "Harvesting too late — grains may rot or be lost in the field",
              "Storing damp grain — mould and weevils destroy it",
              "Confusing threshing and winnowing — threshing frees grains, winnowing cleans them",
            ],
            realLifeLink:
              "In Kenyan homes, harvested maize is dried on tarpaulins or store floors, then kept in silos or sacks for the family's food through the year.",
            diagrams: [harvestFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Harvesting",
              statement:
                "Picking or cutting crops when they are mature and ready.",
            },
            {
              kind: "property",
              title: "Threshing and winnowing",
              statement:
                "Threshing removes grains from heads; winnowing removes chaff from grain.",
            },
            {
              kind: "principle",
              title: "Dry storage",
              statement:
                "Dry, clean storage prevents mould, rot and pest damage to produce.",
            },
          ],
          questions: [
            q1(
              "ag5a-harv-01",
              "foundation",
              "When is maize ready for harvesting?",
              mcq(
                [
                  "When the leaves are green",
                  "When the cobs are dry and husks turn brown",
                  "Two weeks after planting",
                  "When the stems are flowering",
                ],
                1,
              ),
              "When the cobs are dry and husks turn brown",
              ["Maize is mature when cobs dry.", "Recall harvest signs."],
            ),
            q1(
              "ag5a-harv-02",
              "foundation",
              "How are beans usually harvested?",
              mcq(
                [
                  "By uprooting the whole plant early",
                  "When the pods are dry and can be pulled",
                  "While the pods are still green",
                  "By cutting the stems with a panga",
                ],
                1,
              ),
              "When the pods are dry and can be pulled",
              ["Dry bean pods are pulled off.", "Recall harvest method."],
            ),
            q1(
              "ag5a-harv-03",
              "foundation",
              "What is threshing?",
              mcq(
                [
                  "Drying grain in the sun",
                  "Beating or rubbing grains to remove them from heads or pods",
                  "Storing grain in sacks",
                  "Picking vegetables",
                ],
                1,
              ),
              "Beating or rubbing grains to remove them from heads or pods",
              ["Threshing frees grain from heads.", "Define threshing."],
            ),
            q1(
              "ag5a-harv-04",
              "foundation",
              "What is winnowing?",
              mcq(
                [
                  "Separating grain from chaff using wind or a tray",
                  "Planting seeds in rows",
                  "Watering the crop",
                  "Removing weeds",
                ],
                0,
              ),
              "Separating grain from chaff using wind or a tray",
              ["Winnowing cleans grain of husks.", "Define winnowing."],
            ),
            q1(
              "ag5a-harv-05",
              "foundation",
              "Why is grain dried after threshing?",
              mcq(
                [
                  "To make it taste better",
                  "To reduce moisture and stop mould and rot",
                  "To remove all the chaff",
                  "To make it heavier for selling",
                ],
                1,
              ),
              "To reduce moisture and stop mould and rot",
              ["Drying prevents mould.", "Explain drying."],
            ),
            q1(
              "ag5a-harv-06",
              "foundation",
              "Where should dried grain be stored?",
              mcq(
                [
                  "In a wet muddy place",
                  "In clean, dry, rat-proof containers or stores",
                  "On the open field",
                  "In a damp kitchen",
                ],
                1,
              ),
              "In clean, dry, rat-proof containers or stores",
              ["Clean dry storage protects grain.", "Recall storage rules."],
            ),
            q1(
              "ag5a-harv-07",
              "foundation",
              "What tool is commonly used to harvest cereals by hand?",
              mcq(["Dibble", "Sickle", "Wheelbarrow", "Sprayer"], 1),
              "Sickle",
              ["Sickle cuts cereals.", "Name the tool."],
            ),
            q1(
              "ag5a-harv-08",
              "foundation",
              "How is sukuma wiki harvested?",
              mcq(
                [
                  "By cutting the whole plant once",
                  "Leaf by leaf as needed",
                  "By digging up the roots",
                  "Only when it flowers",
                ],
                1,
              ),
              "Leaf by leaf as needed",
              ["Sukuma wiki is picked repeatedly.", "Recall method."],
            ),
            q1(
              "ag5a-harv-09",
              "foundation",
              "What is chaff?",
              mcq(
                [
                  "The edible grain",
                  "The light husks removed during winnowing",
                  "A type of fertiliser",
                  "A farm tool",
                ],
                1,
              ),
              "The light husks removed during winnowing",
              ["Chaff is the waste husk.", "Define chaff."],
            ),
            q1(
              "ag5a-harv-10",
              "standard",
              "Arrange these steps in order: winnowing, harvesting, drying, threshing.",
              mcq(
                [
                  "Harvesting, threshing, winnowing, drying",
                  "Threshing, harvesting, drying, winnowing",
                  "Harvesting, winnowing, threshing, drying",
                  "Drying, threshing, winnowing, harvesting",
                ],
                0,
              ),
              "Harvesting, threshing, winnowing, drying",
              ["Harvest then thresh, winnow and dry.", "Recall the sequence."],
            ),
            q1(
              "ag5a-harv-11",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Leaves are green", "Cobs are dry and husks turn brown", "Stems are flowering", "Roots are soft"],
                1,
              ),
              "Cobs are dry and husks turn brown",
              ["Maize cobs dry before harvest.", "Recall the table."],
              table(
                ["Crop", "Sign it is ready for harvest"],
                [
                  ["Maize", "?"],
                  ["Beans", "Dry pods that rattle"],
                  ["Sukuma wiki", "Leaves picked as needed"],
                ],
              ),
            ),
            q1(
              "ag5a-harv-12",
              "standard",
              "Why is it bad to store grain that is still damp?",
              mcq(
                [
                  "It will taste sweet",
                  "Mould and pests like weevils will destroy it",
                  "It will become heavier",
                  "It cannot be sold",
                ],
                1,
              ),
              "Mould and pests like weevils will destroy it",
              ["Damp grain rots and attracts pests.", "Explain dry storage."],
            ),
            q1(
              "ag5a-harv-13",
              "standard",
              "What is the difference between threshing and winnowing?",
              mcq(
                [
                  "Threshing cleans grain; winnowing removes it from pods",
                  "Threshing removes grain from heads; winnowing removes chaff",
                  "They are the same process",
                  "Winnowing is done before harvesting",
                ],
                1,
              ),
              "Threshing removes grain from heads; winnowing removes chaff",
              ["Threshing frees grain; winnowing cleans it.", "Compare the two."],
            ),
            bq({
              key: "ag5a-harv-14",
              difficulty: "standard",
              prompt:
                "State two problems that can happen if a farmer harvests maize too early.",
              answer: text([
                "the cobs are small and yield is low; grains may not be fully formed or dry so they store badly",
                "low yield and poor grain that does not store well",
              ]),
              finalAnswer: "Low yield and grain that does not store well",
              steps: [
                ["Problem one", "Small cobs mean less grain.", "B1"],
                ["Problem two", "Immature grain stores poorly.", "B1"],
              ],
            }),
            q1(
              "ag5a-harv-15",
              "standard",
              "Why do farmers winnow grain in a windy place or use a winnowing tray?",
              mcq(
                [
                  "To cool the grain",
                  "The wind blows away the light chaff, leaving clean grain",
                  "To dry the grain faster",
                  "To attract buyers",
                ],
                1,
              ),
              "The wind blows away the light chaff, leaving clean grain",
              ["Wind separates chaff from grain.", "Explain winnowing."],
            ),
            q1(
              "ag5a-harv-16",
              "standard",
              "Which machine does the work of harvesting, threshing and winnowing on large farms?",
              mcq(
                ["Tractor only", "Combine harvester", "Sprayer", "Dibble"],
                1,
              ),
              "Combine harvester",
              ["Combine harvester does all three jobs.", "Name the machine."],
            ),
            q1(
              "ag5a-harv-17",
              "standard",
              "A farmer stores dried maize in sacks raised off the floor. Give one reason for this practice.",
              text([
                "it protects the grain from dampness and rats on the floor",
                "prevents moisture and pests reaching the grain",
              ]),
              "Protects grain from damp and pests",
              ["Raised storage avoids floor damp and rats.", "Explain storage practice."],
            ),
            bq({
              key: "ag5a-harv-18",
              difficulty: "advanced",
              prompt:
                "A farmer's stored maize is attacked by weevils and the grain is mouldy. Give two mistakes he may have made in harvesting and storage.",
              answer: text([
                "he stored grain that was not dry enough, and in unclean or open containers that let pests in",
                "damp storage and poor containers; grain must be dry and stored clean",
              ]),
              finalAnswer: "Poor drying and poor storage containers",
              steps: [
                ["Mistake one", "Grain stored damp.", "M1"],
                ["Mistake two", "Unclean or open storage let pests in.", "A1"],
              ],
            }),
            q1(
              "ag5a-harv-19",
              "advanced",
              "Compare harvesting sukuma wiki by hand with harvesting wheat on a large farm using a combine harvester.",
              text([
                "sukuma wiki is picked leaf by leaf by hand over many weeks; wheat is cut and threshed by machine quickly on large farms",
                "hand picking is slow and repeated; machine harvesting is fast for large areas",
              ]),
              "Hand picking suits leafy vegetables; machines suit large cereal farms",
              ["Match method to crop and farm size.", "Compare methods."],
            ),
            q1(
              "ag5a-harv-20",
              "advanced",
              "Explain why a farmer should harvest beans as soon as the pods are dry rather than leaving them in the field longer.",
              text([
                "dry pods can shatter and drop seeds, or rain and pests can damage them; timely harvest reduces losses",
                "pods may shatter or rot; early harvest prevents loss",
              ]),
              "Leaving them risks shattering, rain damage or pests",
              ["Late harvest loses grain.", "Explain timing."],
            ),
            bq({
              key: "ag5a-harv-21",
              difficulty: "advanced",
              prompt:
                "Baraka harvests maize, beats the cobs to remove grains, then stores the grain immediately while it is still moist inside the cobs' chaff. Explain two risks of his action and what he should do instead.",
              answer: text([
                "moist grain will mould and attract weevils; he should thresh fully, winnow, sun-dry the grain, then store it in clean dry containers",
                "damp grain rots; dry it before storing",
              ]),
              finalAnswer: "Moist grain moulds; dry and clean it before storage",
              steps: [
                ["Risk one", "Moisture causes mould.", "M1"],
                ["Risk two", "Weevils and rot attack stored grain.", "M1"],
                ["Correct action", "Thresh, winnow, sun-dry, then store clean.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
    /* -------------------------------------------------------------- */
    {
      slug: "protecting-crops",
      title: "Protecting Crops",
      description:
        "Identify common crop pests and diseases and explain how to control them.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "crop-pests-and-control",
          title: "Crop pests and their control",
          summary:
            "Identify common crop pests, recognise their damage and describe ways to control them.",
          lesson: {
            objectives: [
              "Define a crop pest and give examples",
              "Match pests to the crops they attack",
              "Describe physical, biological, cultural and chemical control methods",
            ],
            explanation: [
              "A pest is an organism that damages crops and reduces yield. Common crop pests in Kenya include aphids and caterpillars on vegetables, termites on young crops, birds on maize, rodents in stored grain and weevils in stored maize and beans. Each pest leaves signs — aphids cause curled leaves and sticky honeydew, caterpillars chew holes in leaves, birds peck grains, and weevils bore holes in stored grain.",
              "Physical control means removing pests by hand — picking caterpillars off kales, using traps for rodents, or scaring birds away with scarecrows or noise. Cultural control means changing farming practices — crop rotation, intercropping, planting early and keeping the field clean so pests have fewer hosts.",
              "Biological control uses natural enemies. Ladybirds and their larvae eat aphids, and some wasps kill caterpillars. This method is safe for people and the environment. Chemical control uses pesticides — sprays that kill or repel pests — but they must be used carefully: wear protective clothing, follow instructions, keep away from children and observe the waiting period before harvest.",
              "The best protection combines methods. Spraying alone may fail if the cause is poor field hygiene or stored grain is not protected. Healthy, well-fed crops also resist pests better, so good crop care is part of pest control.",
            ],
            keyFacts: [
              {
                title: "Pest",
                statement: "An organism that damages crops and reduces yield.",
              },
              {
                title: "Aphids and caterpillars",
                statement: "Attack vegetables like sukuma wiki and cabbage.",
              },
              {
                title: "Weevils",
                statement: "Bore holes in stored maize and beans.",
              },
              {
                title: "Control methods",
                statement: "Physical removal, cultural practices, biological enemies and careful chemical sprays.",
              },
            ],
            workedExample: {
              problem:
                "A farmer finds aphids on his cabbage and caterpillars on his sukuma wiki. Suggest one biological and one physical control method.",
              steps: [
                "Ladybirds eat aphids — biological control.",
                "Hand-pick caterpillars — physical control.",
              ],
              answer: "Ladybirds for aphids; hand-picking for caterpillars",
            },
            commonMistakes: [
              "Spraying pesticides without protection — dangerous to the user and consumers",
              "Ignoring stored grain — weevils multiply quickly in sacks",
              "Killing all insects including helpful ones like ladybirds",
              "Using the same pesticide every season — pests can become resistant",
            ],
            realLifeLink:
              "Many Kenyan farmers spray cabbage and sukuma wiki with pesticides bought at agrovets; some now use neem-based sprays and ladybirds to reduce chemical use.",
            diagrams: [pestTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Crop pest",
              statement:
                "An organism that damages crops, feeds on them or transmits disease.",
            },
            {
              kind: "property",
              title: "Control methods",
              statement:
                "Pests are controlled physically, culturally, biologically and chemically.",
            },
            {
              kind: "principle",
              title: "Integrated control",
              statement:
                "Combining methods gives better and safer pest control than one method alone.",
            },
          ],
          questions: [
            q1(
              "ag5a-pest-01",
              "foundation",
              "What is a crop pest?",
              mcq(
                [
                  "A helpful insect that pollinates crops",
                  "An organism that damages crops and reduces yield",
                  "A type of fertiliser",
                  "A farm tool",
                ],
                1,
              ),
              "An organism that damages crops and reduces yield",
              ["Pests damage crops.", "Define pest."],
            ),
            q1(
              "ag5a-pest-02",
              "foundation",
              "Which pest is known for boring holes in stored maize and beans?",
              mcq(["Aphids", "Weevils", "Caterpillars", "Birds"], 1),
              "Weevils",
              ["Weevils attack stored grain.", "Name the pest."],
            ),
            q1(
              "ag5a-pest-03",
              "foundation",
              "What sign shows aphids are attacking sukuma wiki?",
              mcq(
                [
                  "Yellow dust on the leaves",
                  "Curled leaves and sticky honeydew",
                  "White flowers on the stem",
                  "Taller plants",
                ],
                1,
              ),
              "Curled leaves and sticky honeydew",
              ["Aphids curl leaves and leave honeydew.", "Recall the sign."],
            ),
            q1(
              "ag5a-pest-04",
              "foundation",
              "Which pest chews holes in the leaves of kales and maize?",
              mcq(["Weevils", "Caterpillars", "Termites", "Aphids"], 1),
              "Caterpillars",
              ["Caterpillars chew leaf holes.", "Name the pest."],
            ),
            q1(
              "ag5a-pest-05",
              "foundation",
              "Which pest is most likely to damage maize cobs in the field?",
              mcq(["Aphids", "Birds", "Weevils", "Powdery mildew"], 1),
              "Birds",
              ["Birds peck grains on cobs.", "Identify the pest."],
            ),
            q1(
              "ag5a-pest-06",
              "foundation",
              "What do termites mainly attack?",
              mcq(
                [
                  "Only mature trees",
                  "Seedlings and young crops",
                  "Only stored grain",
                  "Only flowers",
                ],
                1,
              ),
              "Seedlings and young crops",
              ["Termites cut young plants at the base.", "Recall target."],
            ),
            q1(
              "ag5a-pest-07",
              "foundation",
              "What is physical pest control?",
              mcq(
                [
                  "Spraying crops with chemicals",
                  "Removing pests by hand or with traps",
                  "Rotating crops yearly",
                  "Using ladybirds",
                ],
                1,
              ),
              "Removing pests by hand or with traps",
              ["Physical control removes pests directly.", "Define the method."],
            ),
            q1(
              "ag5a-pest-08",
              "foundation",
              "Which insect helps control aphids naturally?",
              mcq(["Caterpillar", "Ladybird", "Termite", "Weevil"], 1),
              "Ladybird",
              ["Ladybirds eat aphids.", "Name the helper."],
            ),
            q1(
              "ag5a-pest-09",
              "foundation",
              "What must a farmer wear when spraying pesticides?",
              mcq(
                [
                  "Nothing special",
                  "Protective clothing, gloves and a mask",
                  "Only a hat",
                  "Only gumboots",
                ],
                1,
              ),
              "Protective clothing, gloves and a mask",
              ["Pesticides need protection.", "Recall safety."],
            ),
            q1(
              "ag5a-pest-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Maize cobs", "Stored maize and beans", "Sukuma wiki only", "Tea bushes"],
                1,
              ),
              "Stored maize and beans",
              ["Weevils attack stored grain.", "Recall the table."],
              table(
                ["Pest", "Crop attacked"],
                [
                  ["Aphids", "Sukuma wiki and cabbage"],
                  ["Weevils", "?"],
                  ["Birds", "Maize and rice"],
                ],
              ),
            ),
            bq({
              key: "ag5a-pest-11",
              difficulty: "standard",
              prompt:
                "Name two cultural methods a farmer can use to reduce crop pests.",
              answer: text([
                "crop rotation and keeping the field clean of weeds and crop remains",
                "intercropping and planting at the right time",
              ]),
              finalAnswer: "e.g. crop rotation and field hygiene",
              steps: [
                ["Method one", "Crop rotation or intercropping.", "B1"],
                ["Method two", "Field hygiene or timely planting.", "B1"],
              ],
            }),
            q1(
              "ag5a-pest-12",
              "standard",
              "What is biological pest control?",
              mcq(
                [
                  "Killing pests with strong chemicals",
                  "Using natural enemies like ladybirds to eat pests",
                  "Burning the whole field",
                  "Picking weeds by hand",
                ],
                1,
              ),
              "Using natural enemies like ladybirds to eat pests",
              ["Biological control uses predators.", "Define the method."],
            ),
            q1(
              "ag5a-pest-13",
              "standard",
              "Why is it important to observe the waiting period after spraying before harvesting?",
              mcq(
                [
                  "So the spray can dry and become ineffective",
                  "So pesticide residues do not remain on the food we eat",
                  "To let weeds grow",
                  "To save money on water",
                ],
                1,
              ),
              "So pesticide residues do not remain on the food we eat",
              ["Waiting period protects consumers.", "Explain safe spraying."],
            ),
            q1(
              "ag5a-pest-14",
              "standard",
              "What damage do weevils cause to stored maize?",
              mcq(
                [
                  "They eat the leaves",
                  "They bore holes in the grain and reduce its quality and weight",
                  "They dry the grain faster",
                  "They make the grain sweeter",
                ],
                1,
              ),
              "They bore holes in the grain and reduce its quality and weight",
              ["Weevils damage stored grain.", "Explain the damage."],
            ),
            q1(
              "ag5a-pest-15",
              "standard",
              "How can a farmer protect stored beans from weevils?",
              mcq(
                [
                  "Keep them in open sacks in the sun",
                  "Store them in clean, sealed, dry containers",
                  "Mix them with fresh water",
                  "Leave them on the floor",
                ],
                1,
              ),
              "Store them in clean, sealed, dry containers",
              ["Sealed dry storage stops weevils.", "Choose protection."],
            ),
            q1(
              "ag5a-pest-16",
              "standard",
              "Why is crop rotation useful against pests?",
              mcq(
                [
                  "It makes the soil wetter",
                  "Pests that attack one crop cannot find their host in the next crop",
                  "It saves water",
                  "It makes crops grow taller",
                ],
                1,
              ),
              "Pests that attack one crop cannot find their host in the next crop",
              ["Rotation breaks pest cycles.", "Explain rotation."],
            ),
            q1(
              "ag5a-pest-17",
              "standard",
              "A farmer sprays the same pesticide on his cabbage every week for a whole season. What problem could this cause?",
              mcq(
                [
                  "The pests die faster each time",
                  "Pests can become resistant and the spray stops working",
                  "The cabbage grows sweeter",
                  "Nothing bad can happen",
                ],
                1,
              ),
              "Pests can become resistant and the spray stops working",
              ["Overuse breeds resistance.", "Explain pesticide risk."],
            ),
            q1(
              "ag5a-pest-18",
              "standard",
              "Which pair correctly matches pest to damage?",
              mcq(
                [
                  "Aphids - holes in stored grain; Birds - curled leaves",
                  "Termites - cut seedlings; Weevils - holes in stored grain",
                  "Ladybirds - eat crops; Caterpillars - help crops grow",
                  "Weevils - eat leaves only; Birds - attack roots",
                ],
                1,
              ),
              "Termites - cut seedlings; weevils - holes in stored grain",
              ["Match each pest to its damage.", "Check the pairs."],
            ),
            bq({
              key: "ag5a-pest-19",
              difficulty: "advanced",
              prompt:
                "A farmer relies only on spraying pesticides to control caterpillars on his sukuma wiki. Explain two reasons why this may not be enough and suggest two additional controls.",
              answer: text([
                "spraying kills only present pests and is costly; pests return if eggs remain; add hand-picking, traps or encouraging ladybirds and keep field clean",
                "pests return and spray alone is costly; combine with physical and biological control",
              ]),
              finalAnswer: "Pests return; combine spraying with hand-picking and biological control",
              steps: [
                ["Limitation", "Spraying does not remove eggs or future pests.", "M1"],
                ["Additional controls", "Hand-picking, traps or ladybirds; field hygiene.", "A1"],
              ],
            }),
            q1(
              "ag5a-pest-20",
              "advanced",
              "Birds destroy 10% of a farmer's maize harvest of 40 bags. How many bags are lost?",
              num(4, "bags"),
              "4 bags",
              ["10% of 40 = 4 bags", "Calculate the percentage loss."],
            ),
            q1(
              "ag5a-pest-21",
              "advanced",
              "Explain why healthy, well-fed crops suffer less pest damage than weak crops.",
              text([
                "strong plants resist pests better and recover faster; weak crops attract and suffer more damage",
                "healthy crops resist pests better",
              ]),
              "Healthy crops resist pests better than weak ones",
              ["Crop vigour affects pest damage.", "Link care to resistance."],
            ),
            bq({
              key: "ag5a-pest-22",
              difficulty: "advanced",
              prompt:
                "Design a simple pest control plan for a kitchen garden growing sukuma wiki and tomatoes that has aphids and caterpillars.",
              answer: text([
                "hand-pick caterpillars, encourage ladybirds for aphids, keep the garden weed-free, and spray only if needed following safety instructions",
                "physical removal, biological control, hygiene and careful spraying",
              ]),
              finalAnswer: "Combine hand-picking, ladybirds, hygiene and careful spraying",
              steps: [
                ["Physical control", "Hand-pick caterpillars.", "B1"],
                ["Biological control", "Ladybirds eat aphids.", "B1"],
                ["Hygiene and spraying", "Keep clean; spray safely only if needed.", "A1"],
              ],
            }),
            q1(
              "ag5a-pest-23",
              "advanced",
              "Why is killing ALL insects in a field a bad pest control strategy?",
              mcq(
                [
                  "It makes the soil too clean",
                  "It kills helpful insects like ladybirds and pollinators that help the farm",
                  "It makes crops grow faster",
                  "It has no effect at all",
                ],
                1,
              ),
              "It kills helpful insects like ladybirds and pollinators",
              ["Not all insects are pests.", "Explain balance."],
            ),
            q1(
              "ag5a-pest-24",
              "advanced",
              "A farmer notices sticky 'honeydew' and curled leaves on his cabbage. Identify the likely pest and explain two ways to control it.",
              text([
                "aphids; control by spraying with recommended pesticide or introducing ladybirds/squashing them by hand",
                "aphids; spray or use ladybirds",
              ]),
              "Aphids; spray carefully or use ladybirds",
              ["Identify pest from signs, then control.", "Diagnose and treat."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "crop-diseases-and-control",
          title: "Crop diseases and their control",
          summary:
            "Identify common crop diseases, recognise their signs and describe how to prevent and control them.",
          lesson: {
            objectives: [
              "Define a crop disease and its causes",
              "Match common diseases to crops and signs",
              "Describe prevention and control of crop diseases",
            ],
            explanation: [
              "A disease is an abnormal condition that harms a plant and reduces yield. Diseases are caused by tiny organisms — fungi, bacteria and viruses — which are much smaller than pests and cannot always be seen. Fungal diseases include maize smut, early blight on tomatoes and powdery mildew. Bacterial and viral diseases include mosaic virus on cassava and beans and wilts that make plants droop.",
              "Each disease leaves signs. Maize smut produces large grey galls on the cobs. Early blight causes dark spots on tomato and potato leaves. Powdery mildew covers leaves with a white powdery coating. Mosaic virus gives leaves a mottled yellow-and-green pattern. Wilt makes leaves and stems droop and dry up even when the plant has water.",
              "Diseases spread through infected seed, wind, water, tools and insects. Prevention is the best control: use disease-free certified seed, choose resistant varieties, practise crop rotation, keep the field clean of infected plant remains, and sterilise tools. Removing and burning infected plants stops disease spreading to healthy ones.",
              "When disease appears, farmers can spray with fungicides — chemicals that kill fungi — or remove affected parts. Unlike pests, diseases cannot be picked off by hand easily, so prevention and early action matter most. A field left uncleaned can infect next season's crop with the same disease.",
            ],
            keyFacts: [
              {
                title: "Disease",
                statement: "An abnormal condition of a plant caused by fungi, bacteria or viruses.",
              },
              {
                title: "Maize smut",
                statement: "Fungal disease causing grey galls on maize cobs.",
              },
              {
                title: "Early blight",
                statement: "Fungal disease causing dark spots on tomato and potato leaves.",
              },
              {
                title: "Disease control",
                statement: "Use clean seed, resistant varieties, rotation, field hygiene and fungicides.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's tomato plants have dark spots on their leaves and some leaves are dying. Name the likely disease and two control measures.",
              steps: [
                "Dark leaf spots on tomatoes indicate early blight.",
                "Control by spraying fungicide and removing infected leaves; prevent with rotation and clean seed.",
              ],
              answer: "Early blight; fungicide spray and field hygiene",
            },
            commonMistakes: [
              "Confusing diseases with pests — diseases are caused by microbes, pests by animals",
              "Leaving infected plants in the field — they spread disease",
              "Reusing seed from a diseased crop",
              "Spraying water on leaves in a way that spreads fungal spores",
            ],
            realLifeLink:
              "Maize smut used to be common in Kenyan fields; farmers now buy resistant varieties and clean seed to protect their harvests.",
            diagrams: [diseaseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Crop disease",
              statement:
                "An abnormal condition of a plant caused by fungi, bacteria or viruses.",
            },
            {
              kind: "property",
              title: "Disease signs",
              statement:
                "Each disease has signs: galls, spots, powdery coating, mottling or wilting.",
            },
            {
              kind: "principle",
              title: "Prevention first",
              statement:
                "Clean seed, rotation, hygiene and resistant varieties prevent disease better than curing it.",
            },
          ],
          questions: [
            q1(
              "ag5a-dis-01",
              "foundation",
              "What is a crop disease?",
              mcq(
                [
                  "An insect eating the leaves",
                  "An abnormal condition of a plant caused by fungi, bacteria or viruses",
                  "A lack of water only",
                  "Too much sunlight",
                ],
                1,
              ),
              "An abnormal condition caused by fungi, bacteria or viruses",
              ["Diseases come from microbes.", "Define disease."],
            ),
            q1(
              "ag5a-dis-02",
              "foundation",
              "Which organisms cause most crop diseases?",
              mcq(["Birds", "Fungi, bacteria and viruses", "Termites", "Weevils"], 1),
              "Fungi, bacteria and viruses",
              ["Microbes cause diseases.", "Name the causes."],
            ),
            q1(
              "ag5a-dis-03",
              "foundation",
              "What sign does maize smut cause?",
              mcq(
                [
                  "Dark spots on leaves",
                  "Large grey galls on the cobs",
                  "White powder on leaves",
                  "Holes in the grain",
                ],
                1,
              ),
              "Large grey galls on the cobs",
              ["Smut forms galls on cobs.", "Recall the sign."],
            ),
            q1(
              "ag5a-dis-04",
              "foundation",
              "Which disease causes dark spots on tomato and potato leaves?",
              mcq(["Maize smut", "Early blight", "Mosaic virus", "Powdery mildew"], 1),
              "Early blight",
              ["Early blight spots leaves.", "Name the disease."],
            ),
            q1(
              "ag5a-dis-05",
              "foundation",
              "What does powdery mildew look like on leaves?",
              mcq(
                [
                  "A white powdery coating",
                  "Large grey galls",
                  "Mottled yellow-green patches",
                  "Chewed holes",
                ],
                0,
              ),
              "A white powdery coating",
              ["Mildew looks powdery.", "Recall the sign."],
            ),
            q1(
              "ag5a-dis-06",
              "foundation",
              "What is mosaic virus?",
              mcq(
                [
                  "A fungus that makes galls",
                  "A virus causing mottled yellow-and-green leaves",
                  "A type of pest",
                  "A fertiliser",
                ],
                1,
              ),
              "A virus causing mottled yellow-and-green leaves",
              ["Mosaic virus mottles leaves.", "Define the disease."],
            ),
            q1(
              "ag5a-dis-07",
              "foundation",
              "Which crop is attacked by mosaic virus?",
              mcq(["Maize only", "Cassava and beans", "Tea only", "Wheat only"], 1),
              "Cassava and beans",
              ["Mosaic hits cassava and beans.", "Match crop to disease."],
            ),
            q1(
              "ag5a-dis-08",
              "foundation",
              "What is a wilt?",
              mcq(
                [
                  "A disease where leaves and stems droop and dry",
                  "A type of insect",
                  "A method of harvesting",
                  "A kind of soil",
                ],
                0,
              ),
              "A disease where leaves and stems droop and dry",
              ["Wilt droops and dries plants.", "Define wilt."],
            ),
            q1(
              "ag5a-dis-09",
              "foundation",
              "Which of the following is a fungal disease?",
              mcq(["Mosaic virus", "Early blight", "Bacterial wilt only", "Aphid damage"], 1),
              "Early blight",
              ["Early blight is fungal.", "Classify the disease."],
            ),
            q1(
              "ag5a-dis-10",
              "standard",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Maize", "Tomatoes and potatoes", "Tea bushes", "Groundnuts only"],
                1,
              ),
              "Tomatoes and potatoes",
              ["Early blight attacks tomatoes and potatoes.", "Recall the table."],
              table(
                ["Disease", "Crop attacked"],
                [
                  ["Maize smut", "Maize"],
                  ["Early blight", "?"],
                  ["Mosaic virus", "Cassava and beans"],
                ],
              ),
            ),
            q1(
              "ag5a-dis-11",
              "standard",
              "How is a crop disease different from a crop pest?",
              mcq(
                [
                  "Diseases are caused by animals; pests by microbes",
                  "Diseases are caused by microbes like fungi; pests are animals like insects",
                  "They are the same thing",
                  "Diseases only affect animals",
                ],
                1,
              ),
              "Diseases are caused by microbes; pests are animals",
              ["Distinguish causes of disease and pest."],
            ),
            bq({
              key: "ag5a-dis-12",
              difficulty: "standard",
              prompt:
                "Name two ways crop diseases can spread from one plant or field to another.",
              answer: text([
                "through infected seed and through wind, water, tools or insects carrying the disease",
                "infected seed; wind/water/tools/insects spread it",
              ]),
              finalAnswer: "Infected seed and wind, water, tools or insects",
              steps: [
                ["Way one", "Infected seed carries disease.", "B1"],
                ["Way two", "Wind, water, tools or insects spread it.", "B1"],
              ],
            }),
            q1(
              "ag5a-dis-13",
              "standard",
              "Why should a farmer remove and destroy plants showing signs of disease?",
              mcq(
                [
                  "To make the field look clean",
                  "To stop the disease spreading to healthy plants",
                  "To feed the animals",
                  "To dry the soil faster",
                ],
                1,
              ),
              "To stop the disease spreading to healthy plants",
              ["Removing infected plants stops spread.", "Explain control."],
            ),
            q1(
              "ag5a-dis-14",
              "standard",
              "What is a fungicide?",
              mcq(
                [
                  "A chemical that kills insects",
                  "A chemical used to control fungal diseases",
                  "A type of fertiliser",
                  "A farm tool",
                ],
                1,
              ),
              "A chemical used to control fungal diseases",
              ["Fungicides fight fungi.", "Define fungicide."],
            ),
            q1(
              "ag5a-dis-15",
              "standard",
              "Why is crop rotation useful against diseases?",
              mcq(
                [
                  "It makes the soil darker",
                  "It breaks disease cycles because the next crop is not attacked by the same disease",
                  "It waters the crops",
                  "It attracts more pests",
                ],
                1,
              ),
              "It breaks disease cycles because the next crop is not attacked by the same disease",
              ["Rotation breaks disease cycles.", "Explain rotation."],
            ),
            q1(
              "ag5a-dis-16",
              "standard",
              "What is a resistant variety?",
              mcq(
                [
                  "A crop that needs no water",
                  "A crop variety bred to withstand disease",
                  "A very old crop",
                  "A crop that grows only in swamps",
                ],
                1,
              ),
              "A crop variety bred to withstand disease",
              ["Resistant varieties resist disease.", "Define the term."],
            ),
            q1(
              "ag5a-dis-17",
              "standard",
              "A farmer notices his tomato leaves have dark spots and yellowing. What should he do first?",
              mcq(
                [
                  "Water the plants more",
                  "Remove infected leaves and spray with a recommended fungicide",
                  "Plant more tomatoes beside them",
                  "Ignore it; diseases heal themselves",
                ],
                1,
              ),
              "Remove infected leaves and spray with a recommended fungicide",
              ["Treat early blight promptly.", "Choose the action."],
            ),
            q1(
              "ag5a-dis-18",
              "standard",
              "Why is it risky to save seed from a crop that had disease last season?",
              mcq(
                [
                  "The seed will be too small",
                  "The seed may carry the disease and infect the whole new crop",
                  "The seed will taste different",
                  "There is no risk at all",
                ],
                1,
              ),
              "The seed may carry the disease and infect the whole new crop",
              ["Diseased seed spreads disease.", "Explain the risk."],
            ),
            q1(
              "ag5a-dis-19",
              "standard",
              "Which practice best prevents diseases in a new shamba?",
              mcq(
                [
                  "Planting the same crop every year",
                  "Using certified disease-free seed and keeping the field clean",
                  "Watering leaves heavily every day",
                  "Leaving old crop remains on the field",
                ],
                1,
              ),
              "Using certified disease-free seed and keeping the field clean",
              ["Clean seed and hygiene prevent disease.", "Choose best practice."],
            ),
            bq({
              key: "ag5a-dis-20",
              difficulty: "advanced",
              prompt:
                "Cassava plants in a shamba show mottled yellow-green leaves. Explain the likely disease, one way it may have spread, and two control measures.",
              answer: text([
                "mosaic virus; spread by infected seed or insects; control by using disease-free cuttings/seed, removing infected plants and controlling aphids",
                "mosaic virus; clean planting material and remove infected plants",
              ]),
              finalAnswer: "Mosaic virus; use clean planting material and remove infected plants",
              steps: [
                ["Disease", "Mosaic virus.", "M1"],
                ["Spread", "Infected seed or insects.", "B1"],
                ["Control", "Clean material, remove infected plants, control aphids.", "A1"],
              ],
            }),
            q1(
              "ag5a-dis-21",
              "advanced",
              "A farmer grows tomatoes in the same field every year and early blight keeps returning worse each season. Explain why and suggest two changes.",
              text([
                "the disease survives in soil and plant remains; he should rotate with a non-susceptible crop, remove infected remains and use resistant varieties",
                "disease stays in soil; rotate crops and clean the field",
              ]),
              "Disease stays in soil; rotate crops and clean the field",
              ["Same-crop fields rebuild disease.", "Suggest fixes."],
            ),
            bq({
              key: "ag5a-dis-22",
              difficulty: "advanced",
              prompt:
                "Distinguish between a crop pest and a crop disease, giving one example of each and one control method for each.",
              answer: text([
                "a pest is an animal like caterpillars controlled by hand-picking or spraying; a disease is caused by microbes like early blight controlled by fungicide and hygiene",
                "pest = insect/animal (caterpillar, spray); disease = microbe (blight, fungicide)",
              ]),
              finalAnswer: "Pest is an animal (spray/hand-pick); disease is a microbe (fungicide/hygiene)",
              steps: [
                ["Pest", "Animal like caterpillar; control by hand-picking or pesticide.", "M1"],
                ["Disease", "Microbe like early blight; control by fungicide and hygiene.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
