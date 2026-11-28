import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 7 Agriculture, Strand 2: Food Production Processes.
 * Sub-strands: Crop Production; Storage of Crop Produce. */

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

const gardenSteps = flow(
  "Steps in growing vegetables in a kitchen garden",
  [
    [
      "Prepare the soil",
      "Clear weeds, loosen the soil and mix in manure or compost.",
    ],
    [
      "Make beds or rows",
      "Shape the soil into beds or straight rows for planting.",
    ],
    [
      "Plant seeds or seedlings",
      "Sow seeds at the right depth or transplant healthy seedlings.",
    ],
    [
      "Water regularly",
      "Water early morning or evening, keeping soil moist but not waterlogged.",
    ],
    [
      "Weed and harvest",
      "Remove weeds that compete for water, then pick vegetables when ripe.",
    ],
  ],
  {
    caption:
      "A kitchen garden supplies fresh vegetables for the household all year.",
  },
);

const cropsTable = table(
  ["Crop", "Best conditions", "Common pests or problems"],
  [
    [
      "Kales (sukuma wiki)",
      "Cool, moist conditions; shade helps",
      "Aphids, diamondback moth",
    ],
    [
      "Tomatoes",
      "Warm sunny weather; needs support (staking)",
      "Blight, fruit worms",
    ],
    [
      "Onions",
      "Well-drained soil; dry spell before harvest",
      "Thrips, purple blotch",
    ],
    ["Cabbage", "Cool weather; rich soil", "Black rot, aphids"],
    ["Beans", "Warm weather; climbs or bushes", "Bean fly, angular leaf spot"],
  ],
  "Common kitchen-garden crops",
);

const storageTable = table(
  ["Method", "How it works", "Good for"],
  [
    [
      "Drying in the sun",
      "Crops are spread thin in the sun until moisture is gone",
      "Maize, beans, chillies, fish",
    ],
    [
      "Granaries / raised stores",
      "Dried grain is kept in ventilated, raised stores off the ground",
      "Maize and other cereals",
    ],
    [
      "Root cellars / clamps",
      "Roots and tubers stored in cool, damp conditions",
      "Potatoes, carrots, cassava",
    ],
    [
      "Curing",
      "Tubers are left in the sun a few days to harden the skin",
      "Sweet potatoes, cassava",
    ],
    [
      "Refrigeration",
      "Cold slows decay and pests",
      "Vegetables, milk and meat where available",
    ],
  ],
  "Ways of storing crop produce",
);

const harvestFlow = flow(
  "From harvest to storage",
  [
    [
      "Harvest at the right time",
      "Pick crops when ripe — too early loses quality, too late invites pests.",
    ],
    [
      "Dry or cure",
      "Sun-dry cereals and beans, or cure tubers so the skin hardens.",
    ],
    ["Clean and sort", "Remove dirt, damaged pieces and insects."],
    [
      "Store properly",
      "Keep dried grain in raised, ventilated stores; tubers in cool damp places.",
    ],
    [
      "Check regularly",
      "Inspect stores for moisture and pests; use older stock first (first in, first out).",
    ],
  ],
  {
    caption:
      "Proper storage prevents losses that can reach a third of a harvest.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Food Production Processes                                    */
/* ------------------------------------------------------------------ */

export const foodProduction: StrandSeed = {
  slug: "food-production-processes",
  title: "Food Production Processes",
  subStrands: [
    {
      slug: "crop-production",
      title: "Crop Production",
      description:
        "Grow vegetables and crops in a kitchen garden or school farm using good soil, water and care.",
      concepts: [
        makeConcept({
          slug: "growing-vegetables-in-a-kitchen-garden",
          title: "Growing vegetables in a kitchen garden",
          summary:
            "Plan and manage a kitchen garden: prepare soil, plant, water, weed and harvest common vegetables.",
          lesson: {
            objectives: [
              "List the steps of establishing a kitchen garden",
              "Match common vegetables to their growing conditions",
              "Explain the importance of watering, weeding and timely harvesting",
            ],
            explanation: [
              "A kitchen garden is a small plot near the home where vegetables are grown for family use. It is one of the most important parts of agriculture in Kenya because it provides fresh vegetables, saves money and teaches children where food comes from.",
              "The first step is preparing the soil. Clear weeds, loosen the soil with a jembe and mix in manure or compost so it becomes fertile and holds water. Shape the soil into beds or straight rows — rows are easier to weed and water.",
              "Different vegetables need different conditions. Kales and cabbages grow well in cool, moist conditions and need some shade. Tomatoes need warm, sunny weather and support from stakes so the fruit does not touch the soil. Onions need well-drained soil and a dry spell before harvest. Beans fix nitrogen in the soil and can climb or grow as bushes.",
              "After planting, water regularly — early morning or evening is best — keeping the soil moist but not waterlogged. Weeds compete with crops for water and nutrients, so remove them often. Harvest vegetables when ripe: kales by picking the older leaves, tomatoes when fully red, onions when the tops dry and fall over.",
            ],
            keyFacts: [
              {
                title: "Soil preparation",
                statement:
                  "Clear weeds, loosen soil and add manure or compost.",
              },
              {
                title: "Watering",
                statement:
                  "Keep soil moist, not waterlogged; water early morning or evening.",
              },
              {
                title: "Kales",
                statement:
                  "Cool, moist conditions; harvest by picking older leaves.",
              },
              {
                title: "Tomatoes",
                statement:
                  "Warm and sunny; need staking to keep fruit off the soil.",
              },
            ],
            workedExample: {
              problem:
                "A family wants a kitchen garden that supplies vegetables all year. Suggest three vegetables to plant and one care practice for each season.",
              steps: [
                "Choose vegetables for the season: kales for cool/wet periods, tomatoes for warm sunny periods, onions for well-drained plots.",
                "Prepare beds with compost before planting.",
                "Water regularly and weed weekly; harvest at the right time.",
              ],
              answer:
                "Plant kales, tomatoes and onions matched to the season, with compost, regular watering and weeding",
            },
            commonMistakes: [
              "Planting all vegetables at once instead of staggering for continuous harvest",
              "Watering in the hot sun, which wastes water through evaporation and can scorch leaves",
              "Letting weeds grow — they steal water and nutrients from the crops",
            ],
            realLifeLink:
              "School feeding programmes across Kenya rely on kitchen gardens and school farms to supply fresh sukuma wiki and tomatoes for learners' meals.",
            diagrams: [gardenSteps, cropsTable],
          },
          principles: [
            {
              kind: "principle",
              title: "Soil first",
              statement:
                "A productive garden starts with fertile, well-prepared soil.",
            },
            {
              kind: "property",
              title: "Right crop, right place",
              statement:
                "Match each vegetable to its preferred conditions for best yield.",
            },
            {
              kind: "principle",
              title: "Care",
              statement:
                "Regular watering, weeding and timely harvesting keep the garden productive.",
            },
          ],
          questions: [
            vq({
              key: "ss7-agri-crop-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Crop", "Best conditions"],
                [
                  ["Kales", "Cool, moist conditions"],
                  ["Tomatoes", "Warm, sunny weather"],
                  ["Onions", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Cool and very wet",
                  "Well-drained soil with a dry spell before harvest",
                  "Deep shade all day",
                  "Swampy ground",
                ],
                1,
              ),
              finalAnswer: "Well-drained soil with a dry spell before harvest",
              steps: [
                s(
                  "Onions need well-drained soil and dry conditions before harvest",
                  "Recall the growing conditions.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-crop-2",
              difficulty: "foundation",
              prompt: "The first step in establishing a kitchen garden is to:",
              answer: mcq(
                [
                  "Buy expensive fertiliser",
                  "Prepare the soil by clearing weeds, loosening it and adding manure or compost",
                  "Plant seeds immediately",
                  "Build a fence",
                ],
                1,
              ),
              finalAnswer:
                "Prepare the soil by clearing weeds, loosening it and adding manure or compost",
              steps: [
                s(
                  "Soil preparation comes before planting",
                  "Recall the first step.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-crop-3",
              difficulty: "standard",
              prompt: "Explain why weeding is important in a kitchen garden.",
              answer: text(
                "weeds compete with crops for water, nutrients and light, so removing them helps the vegetables grow well",
                "weeds steal water and nutrients from the crops",
              ),
              finalAnswer:
                "Weeds compete with crops for water, nutrients and light; removing them lets vegetables grow well",
              steps: [
                s(
                  "State what weeds take from crops",
                  "Identify water, nutrients, light.",
                  "M1",
                ),
                s(
                  "Conclude crops grow better without competition",
                  "Link to yield.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-crop-4",
              difficulty: "standard",
              prompt:
                "A learner plants tomatoes but the fruits rot where they touch the soil. Explain the cause and give one solution.",
              answer: text(
                "tomatoes need support; stake or cage the plants so fruit hangs above the soil and stays dry",
                "lack of staking; support the plants so fruit does not touch wet soil",
              ),
              finalAnswer:
                "The plants were not staked; support them so the fruit hangs above the soil and stays dry",
              steps: [
                s(
                  "Identify missing support as the cause",
                  "Diagnose the problem.",
                  "M1",
                ),
                s(
                  "Give staking/caging as the solution",
                  "Propose the fix.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-crop-5",
              difficulty: "advanced",
              prompt:
                "A family has a small garden and wants fresh vegetables every week of the year. Design a simple planting plan using at least three vegetables and explain how you will stagger planting.",
              answer: text(
                "plant quick crops like sukuma wiki and onions for steady supply, add tomatoes in the warm season, and sow small batches every few weeks so harvests overlap and supply never stops",
                "stagger sowing of fast and slow crops so harvests are continuous",
              ),
              finalAnswer:
                "Stagger plantings of fast crops (sukuma wiki, onions) and seasonal crops (tomatoes) so harvests overlap all year",
              steps: [
                s(
                  "Choose crops with different growth rates",
                  "Select fast and seasonal vegetables.",
                  "M1",
                ),
                s(
                  "Explain staggering so harvests overlap",
                  "Show continuous supply logic.",
                  "A1",
                ),
              ],
              notes: [
                "Accept any sensible plan that produces overlapping harvests.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "storage-of-crop-produce",
      title: "Storage of Crop Produce",
      description:
        "Store harvested crops safely so they last until the next season without spoiling or being eaten by pests.",
      concepts: [
        makeConcept({
          slug: "storing-crop-produce-safely",
          title: "Storing crop produce safely",
          summary:
            "Describe methods of drying, curing and storing cereals, tubers and vegetables to prevent loss.",
          lesson: {
            objectives: [
              "Explain why proper storage matters",
              "Describe methods for storing cereals, tubers and vegetables",
              "Identify common storage pests and how to prevent them",
            ],
            explanation: [
              "A good harvest is wasted if the crop spoils before it is eaten or sold. In Kenya, large amounts of grain and tubers are lost after harvest to moisture, mould, insects and rodents. Proper storage protects the harvest and the family's food supply through the dry season.",
              "Cereals such as maize and beans are dried in the sun until hard, then stored in raised, ventilated granaries — never on the floor where moisture and rats reach them. The store must be clean and dry, and old grain should be used before new grain (first in, first out).",
              "Tubers like potatoes and cassava are cured first: left in the sun for a few days so the skin hardens and wounds heal. They are then stored in cool, damp, dark places — clamps or cellars — because they need some moisture to stay firm. Sweet potatoes keep longest when cured and hung.",
              "Vegetables and fruits are more perishable. Leafy vegetables should be used quickly or preserved; tomatoes can be dried or made into sauce. Where available, refrigeration slows decay. Whatever is stored must be checked regularly for moisture and pests such as weevils, which are controlled by keeping stores clean and using approved protectants.",
            ],
            keyFacts: [
              {
                title: "Drying",
                statement:
                  "Sun-dry cereals and beans until hard before storage.",
              },
              {
                title: "Curing",
                statement:
                  "Leave tubers in the sun a few days so skins harden.",
              },
              {
                title: "Granaries",
                statement:
                  "Raised, ventilated, dry stores keep grain safe from moisture and rats.",
              },
              {
                title: "Pests",
                statement:
                  "Weevils and rodents are controlled by cleanliness and proper storage.",
              },
            ],
            workedExample: {
              problem:
                "A farmer harvests 10 bags of maize and some sweet potatoes. Describe how each should be stored.",
              steps: [
                "Dry the maize cobs in the sun until kernels are hard.",
                "Shell and store grain in a raised, ventilated, dry granary.",
                "Cure sweet potatoes in the sun, then hang or store them in a cool dark place.",
                "Check stores regularly for moisture and weevils.",
              ],
              answer:
                "Dry and shell maize into a raised dry granary; cure sweet potatoes and store in a cool, dark place",
            },
            commonMistakes: [
              "Storing grain while still damp — mould and weevils destroy it",
              "Keeping stores on the floor where rats and moisture reach the grain",
              "Mixing old and new grain — pests in old grain spread to the new",
            ],
            realLifeLink:
              "The National Cereals and Produce Board and county silos across Kenya use drying floors, aeration and metal silos to store strategic grain reserves.",
            diagrams: [storageTable, harvestFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Curing",
              statement:
                "Leaving tubers in the sun so their skins harden before storage.",
            },
            {
              kind: "principle",
              title: "Dry and ventilated stores",
              statement:
                "Grain must be dry and stored in raised, ventilated containers off the ground.",
            },
            {
              kind: "principle",
              title: "First in, first out",
              statement:
                "Use older stored produce before newer produce to prevent losses.",
            },
          ],
          questions: [
            vq({
              key: "ss7-agri-store-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Produce", "Storage method"],
                [
                  [
                    "Maize and beans",
                    "Dried and kept in raised, ventilated stores",
                  ],
                  ["Potatoes and cassava", "Cured and stored cool and damp"],
                  ["Leafy vegetables", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Stored in airtight wet containers",
                  "Used quickly or preserved",
                  "Kept in warm dry places for months",
                  "Stored in open sunlight",
                ],
                1,
              ),
              finalAnswer: "Used quickly or preserved",
              steps: [
                s(
                  "Leafy vegetables are perishable and must be used fast or preserved",
                  "Recall storage for vegetables.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-store-2",
              difficulty: "foundation",
              prompt: "Curing of tubers means:",
              answer: mcq(
                [
                  "Cooking them before eating",
                  "Leaving them in the sun so the skin hardens before storage",
                  "Drying them until completely hard",
                  "Grating them into flour",
                ],
                1,
              ),
              finalAnswer:
                "Leaving them in the sun so the skin hardens before storage",
              steps: [
                s(
                  "Curing hardens the skin of tubers",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-store-3",
              difficulty: "standard",
              prompt:
                "Explain why grain should not be stored while still damp.",
              answer: text(
                "damp grain grows mould and attracts weevils, which spoil it; grain must be dried thoroughly before storage",
                "moisture causes mould and pest attack",
              ),
              finalAnswer:
                "Damp grain develops mould and attracts weevils, so it must be dried thoroughly before storage",
              steps: [
                s(
                  "Identify mould and pests as the danger",
                  "Name the risks of damp storage.",
                  "M1",
                ),
                s(
                  "Conclude grain must be dried first",
                  "State the rule.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-store-4",
              difficulty: "standard",
              prompt: "Describe two features of a good grain store.",
              answer: text(
                "raised off the ground (keeps rats and moisture away) and dry and ventilated (prevents mould)",
                "dry, ventilated and raised off the ground",
              ),
              finalAnswer: "Dry, ventilated and raised off the ground",
              steps: [
                s(
                  "Name the raised feature and its reason",
                  "Give one feature with reason.",
                  "B1",
                ),
                s(
                  "Name the dry/ventilated feature and its reason",
                  "Give the second feature.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ss7-agri-store-5",
              difficulty: "advanced",
              prompt:
                "A farmer finds weevils in her stored maize. Describe a sensible plan to save the remaining grain.",
              answer: text(
                "dry and clean the store thoroughly, remove and destroy infested grain, spread approved protectant or sun-dry the grain, store it raised and covered, and inspect regularly",
                "clean and dry the store, destroy infested grain, treat remaining grain and inspect regularly",
              ),
              finalAnswer:
                "Clean and dry the store, destroy infested grain, treat remaining grain against pests and inspect it regularly",
              steps: [
                s(
                  "Remove the source: clean store and destroy infested grain",
                  "Stop the pest problem.",
                  "M1",
                ),
                s(
                  "Protect remaining grain and monitor",
                  "Apply treatment and checks.",
                  "A1",
                ),
              ],
              notes: [
                "Accept any plan covering cleaning, removing infested grain and protection.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
