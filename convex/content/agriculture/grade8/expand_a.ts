import {
  bq,
  flow,
  foodWeb,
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

/* KICD Grade 8 Agriculture and Nutrition — expansion strand.
 * Covers new Food Production Processes and hygiene topics not in the seeded
 * crop and animal production strands: kitchen and backyard gardening,
 * poultry rearing in a fold, crop pest and disease control, preparation of
 * animal products, preserving milk and meat, and clean balanced meals.
 * Question keys are prefixed "ag8a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const gardenCycle = ring(
  "Kitchen garden production cycle",
  [
    [
      "Choose site",
      "Select a sunny spot near the home with drainage and water.",
    ],
    ["Prepare beds", "Clear, loosen soil and add compost or manure."],
    ["Plant crops", "Sow or transplant vegetables at the right spacing."],
    ["Water and weed", "Keep soil moist and remove competing weeds."],
    ["Harvest", "Pick vegetables when they are young and fresh."],
    ["Compost and rotate", "Return plant waste to soil and change crops."],
  ],
  {
    centre: "Fresh food",
    caption: "A small garden can repeat this cycle through the year.",
  },
);

const gardenTable = table(
  ["Feature", "Good choice", "Reason"],
  [
    ["Site", "Near the home", "Easy to water, weed and harvest"],
    ["Sunlight", "At least six hours", "Vegetables need light to grow"],
    ["Soil", "Loose and fertile", "Roots grow and absorb water"],
    ["Water", "Clean source nearby", "Crops need regular watering"],
    ["Space", "Beds, sacks or vertical units", "Small areas can still produce"],
  ],
  "Features of a good kitchen or backyard garden",
);

const foldCycle = ring(
  "Moving fold cycle",
  [
    ["Move fold", "Shift the poultry fold to fresh ground."],
    ["Birds graze", "Chickens eat grass, seeds and insects under the fold."],
    ["Manure drops", "Droppings fertilise the soil where birds walked."],
    ["Add feeds", "Give mash and clean water each day."],
    ["Return later", "Move back after the ground has rested."],
  ],
  {
    centre: "Healthy birds",
    caption: "Regular moving gives birds fresh feed and spreads manure.",
  },
);

const foldTable = table(
  ["Part or material", "Function"],
  [
    ["Wood frame", "Gives the fold shape and strength"],
    ["Wire mesh", "Protects birds and lets light and air enter"],
    ["Roof", "Shelters birds from sun and rain"],
    ["Door and latch", "Lets the keeper enter safely and securely"],
    ["Feed and water troughs", "Provide daily feed and clean water"],
  ],
  "Main parts of a poultry fold",
);

const pestControlCycle = net(
  "Pest and disease control cycle",
  [
    ["inspect", "Inspect plants", 0.1, 0.5, "search", "process"],
    ["remove", "Remove pests or damaged parts", 0.5, 0.1, "hand", "process"],
    ["protect", "Protect with safe methods", 0.9, 0.5, "shield", "process"],
    ["improve", "Improve soil and hygiene", 0.5, 0.9, "leaf", "process"],
    ["monitor", "Monitor and repeat", 0.1, 0.9, "check", "decision"],
  ],
  [
    ["inspect", "remove", "spot the problem"],
    ["remove", "protect", "stop spread"],
    ["protect", "improve", "strengthen plants"],
    ["improve", "monitor", "check result"],
    ["monitor", "inspect", "repeat weekly", { bend: 0.25 }],
  ],
  [
    [
      "Look for holes, spots, wilting or pests.",
      "Early signs guide the response.",
    ],
    [
      "Handpick pests and remove damaged leaves or fruits.",
      "This reduces pest numbers.",
    ],
    [
      "Use ash, soapy water or safe sprays when needed.",
      "Natural methods protect without harm.",
    ],
    [
      "Weed, compost and rotate crops to keep plants strong.",
      "Healthy plants resist pests and diseases.",
    ],
  ],
  { caption: "Control is repeated because new pests and diseases can appear." },
);

const pestTable = table(
  ["Sign seen", "Likely cause", "First response"],
  [
    [
      "Holes in leaves",
      "Caterpillars or beetles",
      "Handpick and remove damaged leaves",
    ],
    ["Seedlings cut at base", "Cutworms", "Find and remove worms in soil"],
    ["Curling sticky leaves", "Aphids", "Spray soapy water and remove leaves"],
    [
      "Wilting in wet weather",
      "Disease or poor drainage",
      "Improve drainage and remove plant",
    ],
    [
      "Black or brown spots",
      "Fungal disease",
      "Remove affected parts and avoid wet leaves",
    ],
  ],
  "Signs and first responses for vegetable pests and diseases",
);

const fishFlow = flow(
  "Processing fresh fish",
  [
    ["Select fresh fish", "Choose firm fish with clear eyes and fresh smell."],
    ["Scale", "Scrape scales from tail to head on both sides."],
    ["Gut", "Open the belly and remove internal organs carefully."],
    ["Clean", "Rinse inside and outside with clean water."],
    [
      "Salt, cook or dry",
      "Use the fish today, keep it briefly or preserve it.",
    ],
  ],
  { caption: "Processing fish quickly keeps it safe and reduces waste." },
);

const poultryFlow = flow(
  "Dressing poultry carcass",
  [
    ["Prepare safely", "Wash hands and use clean sharp tools."],
    ["Kill humanely", "Use a quick, calm method approved locally."],
    ["Scald and defeather", "Loosen feathers and remove them completely."],
    ["Eviscerate", "Open the body and remove internal organs carefully."],
    ["Wash and store", "Rinse with clean water and cook or chill soon."],
  ],
  { caption: "Clean dressing gives safe poultry meat for cooking." },
);

const preserveNet = net(
  "Household preservation choices",
  [
    ["milk", "Fresh milk", 0.15, 0.25, "droplet", "store"],
    ["boil", "Boil or ferment milk", 0.45, 0.12, "flame", "process"],
    ["cool", "Cool and cover milk", 0.82, 0.25, "droplets", "process"],
    ["use", "Use milk soon", 0.82, 0.05, "check", "result"],
    ["meat", "Fresh meat", 0.15, 0.75, "paw", "store"],
    ["treat", "Salt, dry or smoke meat", 0.45, 0.88, "shield", "process"],
    ["keep", "Store meat safely", 0.82, 0.72, "box", "store"],
  ],
  [
    ["milk", "boil", "treat milk"],
    ["boil", "cool", "cool covered"],
    ["cool", "use", "use soon"],
    ["meat", "treat", "treat meat"],
    ["treat", "keep", "store safely"],
    ["keep", "meat", "prepare next batch", { dashed: true }],
  ],
  [
    ["Fresh milk can be boiled or fermented.", "Heat or acid slows spoilage."],
    [
      "Boiled or fermented milk should be cooled and covered.",
      "Clean storage keeps it safe.",
    ],
    [
      "Fresh meat can be salted, dried or smoked.",
      "These methods remove moisture or add protection.",
    ],
    [
      "Preserved meat must be kept clean and dry.",
      "Good storage prevents mould and pests.",
    ],
  ],
  { caption: "Choose the method that suits the product, climate and time." },
);

const preserveTable = table(
  ["Product", "Method", "How it works"],
  [
    ["Milk", "Boiling", "Kills many spoilage organisms"],
    ["Milk", "Fermentation", "Acid produced slows spoilage"],
    ["Meat", "Salting", "Salt draws out moisture"],
    ["Meat", "Sun drying", "Removes water needed by microbes"],
    ["Meat", "Smoking", "Smoke and dryness protect the surface"],
  ],
  "Common household methods of preserving milk and meat",
);

const kitchenNet = net(
  "Kitchen contamination and control",
  [
    ["raw", "Raw meat or fish", 0.1, 0.25, "paw", "store"],
    ["hands", "Unwashed hands", 0.1, 0.75, "hand", "process"],
    ["board", "Shared cutting board", 0.5, 0.5, "box", "process"],
    ["food", "Ready-to-eat food", 0.9, 0.25, "leaf", "store"],
    ["clean", "Wash, separate and cover", 0.5, 0.9, "check", "process"],
  ],
  [
    ["raw", "board", "cut raw food"],
    ["hands", "board", "touch surfaces"],
    ["board", "food", "can spread germs", { bend: 0.2 }],
    ["food", "clean", "protect food"],
    ["clean", "raw", "start clean", { bend: -0.2 }],
  ],
  [
    ["Raw products may carry germs.", "They must be handled carefully."],
    [
      "Use separate boards and wash hands.",
      "This stops germs reaching cooked food.",
    ],
    ["Cover food and clean surfaces.", "Flies and dust can contaminate food."],
    [
      "Cook food thoroughly and store leftovers safely.",
      "Heat and cold slow spoilage.",
    ],
  ],
  { caption: "Clean habits break the path from raw food to illness." },
);

const mealTable = table(
  ["Food group", "Examples", "Main role"],
  [
    [
      "Energy foods",
      "Ugali, rice, potatoes",
      "Give energy for work and growth",
    ],
    [
      "Body-building foods",
      "Beans, eggs, fish, meat",
      "Build muscles and repair the body",
    ],
    [
      "Protective foods",
      "Sukuma wiki, carrots, fruits",
      "Protect against disease",
    ],
  ],
  "Food groups in a balanced meal",
);

const mealWeb = foodWeb(
  [
    ["maize", "Maize", 0, 0.15, "wheat"],
    ["beans", "Beans", 0, 0.45, "bean"],
    ["greens", "Greens", 0, 0.75, "leaf"],
    ["fish", "Fish", 1, 0.2, "fish"],
    ["chicken", "Chicken", 1, 0.6, "bird"],
    ["family", "Family meal", 2, 0.5, "people"],
  ],
  [
    "maize>family",
    "beans>family",
    "greens>family",
    "fish>family",
    "chicken>family",
  ],
  "Foods from the farm and water can combine into a balanced meal",
);

/* ------------------------------------------------------------------ */
/* Strand: Food Production and Nutrition                               */
/* ------------------------------------------------------------------ */

export const agriculture8ExpandA: StrandSeed = {
  slug: "food-production-and-nutrition",
  title: "Food Production and Nutrition",
  subStrands: [
    {
      slug: "growing-food",
      title: "Growing Food",
      description:
        "Establish kitchen gardens and rear poultry in movable folds for household food.",
      concepts: [
        makeConcept({
          slug: "kitchen-and-backyard-gardening",
          title: "Kitchen and backyard gardening",
          summary:
            "Explain the role, site, crops and management of small gardens near the home.",
          lesson: {
            objectives: [
              "Explain the role of kitchen and backyard gardens",
              "Select a suitable site and crops for a small garden",
              "Establish and manage a garden for continuous food",
            ],
            explanation: [
              "A kitchen garden is a small food plot very close to the house, while a backyard garden is a larger area behind or beside the home. Both are used to grow vegetables, herbs and spices for the family. They provide fresh food every day, save money that would be spent buying vegetables, and use small spaces efficiently.",
              "A good garden site needs sunlight for at least six hours, free drainage so roots do not rot, and a clean water source nearby. The place should also be safe from animals and easy to reach for watering, weeding and harvesting. Kitchen gardens are often made with beds, tins, sacks or vertical units so they fit beside the house.",
              "Common crops include sukuma wiki, spinach, onions, tomatoes, carrots, amaranth, cabbage and herbs. Fast-growing vegetables are useful because they mature quickly and can be harvested often. The soil should be loose, fertile and mixed with compost or manure so plants have nutrients and water can enter easily.",
              "To establish a garden, clear the area, loosen the soil, add compost, mark rows or pockets, plant at the right spacing and water gently. Plants need regular watering, especially in dry weather, and weeds must be removed because they compete for water and nutrients. Harvest vegetables while young and tender, then return plant waste to the soil as compost and change crops to keep the soil healthy.",
            ],
            keyFacts: [
              {
                title: "Purpose",
                statement:
                  "Provide fresh food, save money and use small spaces productively.",
              },
              {
                title: "Site",
                statement:
                  "Choose a sunny, well-drained place near home with water nearby.",
              },
              {
                title: "Methods",
                statement:
                  "Use beds, sacks, tins, vertical gardens or backyard plots.",
              },
              {
                title: "Care",
                statement:
                  "Water regularly, weed often and harvest young vegetables.",
              },
            ],
            workedExample: {
              problem:
                "A family has only a small space beside the kitchen door. How can they still grow vegetables?",
              steps: [
                "Use sacks, tins or vertical units for sukuma wiki, spinach and herbs.",
                "Place them in sunlight, fill with fertile soil and water daily.",
              ],
              answer:
                "A sack or vertical kitchen garden beside the door using containers and good soil",
            },
            commonMistakes: [
              "Choosing a shady or waterlogged site — vegetables need sun and drainage",
              "Planting seeds too close — crowded plants compete and yield poorly",
              "Watering only when plants wilt — regular moist soil is better",
              "Ignoring pests until plants are destroyed — inspect leaves every week",
            ],
            realLifeLink:
              "Many Kenyan families grow sukuma wiki and tomatoes in sacks or tins beside the kitchen, giving fresh vegetables without needing a large shamba.",
            diagrams: [gardenCycle, gardenTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Kitchen garden",
              statement:
                "A small plot or container garden near the home for household vegetables and herbs.",
            },
            {
              kind: "principle",
              title: "Site selection",
              statement:
                "Select a sunny, drained, safe site with easy water access.",
            },
            {
              kind: "principle",
              title: "Continuous production",
              statement:
                "Water, weed, harvest and compost so the garden keeps producing.",
            },
          ],
          questions: [
            q1(
              "ag8a-garden-01",
              "foundation",
              "What is a kitchen garden?",
              mcq(
                [
                  "A large farm for export crops",
                  "A small plot near the home for vegetables",
                  "A place for keeping cattle",
                  "A forest reserved for timber",
                ],
                1,
              ),
              "A small plot near the home for vegetables",
              [
                "Kitchen gardens grow food beside the home.",
                "Define the term.",
              ],
            ),
            q1(
              "ag8a-garden-02",
              "foundation",
              "Which is the MAIN purpose of a kitchen garden?",
              mcq(
                [
                  "To sell timber",
                  "To provide fresh food for the family",
                  "To keep wild animals",
                  "To store harvested grain",
                ],
                1,
              ),
              "To provide fresh food for the family",
              ["Kitchen gardens supply household food.", "Recall the purpose."],
            ),
            q1(
              "ag8a-garden-03",
              "foundation",
              "Which site is BEST for a kitchen garden?",
              mcq(
                [
                  "A shady swamp",
                  "A sunny place with drainage and water nearby",
                  "A dusty road shoulder",
                  "A deep rocky valley",
                ],
                1,
              ),
              "A sunny place with drainage and water nearby",
              [
                "Vegetables need sun, drainage and water.",
                "Choose a suitable site.",
              ],
            ),
            q1(
              "ag8a-garden-04",
              "foundation",
              "Which crop is commonly grown in a kitchen garden?",
              mcq(["Tea", "Sukuma wiki", "Coffee", "Pyrethrum"], 1),
              "Sukuma wiki",
              ["Sukuma wiki is a common kitchen crop.", "Recall garden crops."],
            ),
            q1(
              "ag8a-garden-05",
              "foundation",
              "Which method allows vegetables to be grown in a small space?",
              mcq(
                [
                  "Planting one tree only",
                  "Using sacks or vertical units",
                  "Flooding the land",
                  "Leaving soil bare",
                ],
                1,
              ),
              "Using sacks or vertical units",
              ["Containers save space.", "Identify a small-space method."],
            ),
            q1(
              "ag8a-garden-06",
              "foundation",
              "How often should a kitchen garden be watered in dry weather?",
              mcq(
                [
                  "Once a month",
                  "Regularly, keeping the soil moist",
                  "Only after plants die",
                  "Never",
                ],
                1,
              ),
              "Regularly, keeping the soil moist",
              ["Plants need steady moisture.", "Recall watering."],
            ),
            q1(
              "ag8a-garden-07",
              "foundation",
              "Why is compost added to garden soil?",
              mcq(
                [
                  "To make the soil hard",
                  "To add nutrients and improve soil",
                  "To stop all watering",
                  "To attract pests",
                ],
                1,
              ),
              "To add nutrients and improve soil",
              ["Compost feeds and loosens soil.", "Explain compost use."],
            ),
            q1(
              "ag8a-garden-08",
              "foundation",
              "Why is correct spacing important in a garden?",
              mcq(
                [
                  "Plants too close compete for water and nutrients",
                  "It makes watering impossible",
                  "It kills all weeds instantly",
                  "It stops sunlight reaching leaves",
                ],
                0,
              ),
              "Plants too close compete for water and nutrients",
              ["Crowded plants compete.", "Explain spacing."],
            ),
            q1(
              "ag8a-garden-09",
              "foundation",
              "When should vegetables be harvested?",
              mcq(
                [
                  "When fully rotten",
                  "While young, tender and fresh",
                  "After they have flowered only",
                  "Never",
                ],
                1,
              ),
              "While young, tender and fresh",
              ["Young vegetables taste best.", "Recall harvest timing."],
            ),
            q1(
              "ag8a-garden-10",
              "standard",
              "Explain two advantages of growing vegetables near the kitchen.",
              text([
                "fresh food is easy to reach and harvesting and watering take less time; it also saves money on buying vegetables",
                "convenient access and lower cost; food is fresh",
              ]),
              "Convenience and freshness; money saved on purchases",
              ["Near-home gardens save time and money.", "Give two benefits."],
            ),
            q1(
              "ag8a-garden-11",
              "standard",
              "How is a backyard garden different from a kitchen garden?",
              text([
                "a kitchen garden is a very small plot or container beside the kitchen; a backyard garden is a larger area behind or beside the home",
                "backyard garden is larger; kitchen garden is small and near the kitchen",
              ]),
              "Kitchen garden is small and beside the kitchen; backyard garden is larger",
              [
                "Both grow food but differ in size and location.",
                "Compare the gardens.",
              ],
            ),
            q1(
              "ag8a-garden-12",
              "standard",
              "A family wants a garden but the only sunny space is beside a busy road. What should they check before planting?",
              mcq(
                [
                  "Only the colour of the road",
                  "Safety from traffic, animals, dust and pollution",
                  "Whether the road has fuel",
                  "The number of cars passing at night only",
                ],
                1,
              ),
              "Safety from traffic, animals, dust and pollution",
              ["A garden site must be safe and clean.", "Evaluate the site."],
            ),
            q1(
              "ag8a-garden-13",
              "standard",
              "What is the main advantage of a vertical garden?",
              mcq(
                [
                  "It uses very little water always",
                  "It grows crops upward to save ground space",
                  "It needs no soil",
                  "It only grows trees",
                ],
                1,
              ),
              "It grows crops upward to save ground space",
              ["Vertical units save space.", "Explain the advantage."],
            ),
            q1(
              "ag8a-garden-14",
              "standard",
              "Arrange these garden steps correctly: planting, clearing, composting, watering.",
              mcq(
                [
                  "Planting, clearing, composting, watering",
                  "Clearing, composting, planting, watering",
                  "Watering, planting, clearing, composting",
                  "Composting, watering, clearing, planting",
                ],
                1,
              ),
              "Clearing, composting, planting, watering",
              ["Prepare soil before planting.", "Recall the sequence."],
            ),
            q1(
              "ag8a-garden-15",
              "standard",
              "Why should garden soil be kept moist but not waterlogged?",
              mcq(
                [
                  "Roots need water and air; waterlogging can rot roots",
                  "Waterlogging makes plants grow faster",
                  "Moisture is not needed at all",
                  "Dry soil is always best",
                ],
                0,
              ),
              "Roots need water and air; waterlogging can rot roots",
              ["Balance water and drainage.", "Explain watering."],
            ),
            q1(
              "ag8a-garden-16",
              "standard",
              "Why is weeding important in a kitchen garden?",
              mcq(
                [
                  "Weeds provide shade for vegetables",
                  "Weeds compete with crops for water and nutrients",
                  "Weeds attract useful insects only",
                  "Weeds improve soil instantly",
                ],
                1,
              ),
              "Weeds compete with crops for water and nutrients",
              ["Weeds steal resources.", "Explain weeding."],
            ),
            q1(
              "ag8a-garden-17",
              "standard",
              "What should a gardener do if holes appear in sukuma wiki leaves?",
              mcq(
                [
                  "Ignore the leaves",
                  "Inspect the plant and handpick or control the pest",
                  "Water less and hope it stops",
                  "Harvest immediately and burn the garden",
                ],
                1,
              ),
              "Inspect the plant and handpick or control the pest",
              ["Holes suggest pests.", "Choose an early response."],
            ),
            q1(
              "ag8a-garden-18",
              "standard",
              "How can kitchen waste help a garden?",
              mcq(
                [
                  "It poisons the soil",
                  "It can be composted to provide nutrients",
                  "It attracts only rats",
                  "It replaces all watering",
                ],
                1,
              ),
              "It can be composted to provide nutrients",
              ["Compost returns nutrients.", "Link waste to soil."],
            ),
            q1(
              "ag8a-garden-19",
              "standard",
              "Why should a gardener change or rotate the crops grown?",
              text([
                "rotation prevents soil nutrient depletion and reduces pests and diseases that build up on one crop",
                "different crops use different nutrients and break pest cycles",
              ]),
              "It keeps soil fertile and reduces pests and diseases",
              ["Rotation protects soil and plants.", "Explain rotation."],
            ),
            bq({
              key: "ag8a-garden-20",
              difficulty: "advanced",
              prompt:
                "A learner wants a productive kitchen garden in only 2 m by 1 m beside the house. Design a simple plan naming two crops, the method and two care practices.",
              answer: text([
                "use raised beds or a sack garden with sukuma wiki and spinach; space plants correctly, water regularly and weed",
                "small beds with sukuma and spinach plus watering and weeding",
              ]),
              finalAnswer:
                "Use beds or sacks for sukuma wiki and spinach with correct spacing, watering and weeding",
              steps: [
                [
                  "Space",
                  "Choose compact crops and a container or bed method for 2 m².",
                  "M1",
                ],
                [
                  "Crops and care",
                  "Plant sukuma wiki and spinach; water, weed and harvest.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag8a-garden-21",
              difficulty: "advanced",
              prompt:
                "Tomatoes in a kitchen garden have yellowing leaves, stunted growth and poor fruit. Give three possible causes and one correction for each.",
              answer: text([
                "poor soil lacking nutrients — add compost; irregular watering — water regularly; pests or disease — inspect leaves and remove affected parts",
                "nutrient deficiency, water stress and pest damage; compost, watering and pest control",
              ]),
              finalAnswer:
                "Check soil nutrients, watering and pests; correct with compost, regular water and control",
              steps: [
                [
                  "Causes",
                  "Poor soil, irregular water or pests/disease.",
                  "M1",
                ],
                [
                  "Corrections",
                  "Compost, regular watering and pest control.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-garden-22",
              "advanced",
              "Compare growing vegetables in a sack garden with growing them on a backyard plot. State one advantage of each.",
              text([
                "sack garden saves space and can stand beside the kitchen; backyard plot allows more crops and easier crop rotation",
                "sack saves space; backyard allows larger production",
              ]),
              "Sack saves space; backyard allows more space and variety",
              ["Compare space and capacity.", "Evaluate both methods."],
            ),
            q1(
              "ag8a-garden-23",
              "advanced",
              "A rectangular garden bed is 3 m long and 1 m wide. If sukuma wiki is planted 30 cm apart along the length, how many plants fit in one row?",
              num(10, "plants", 0),
              "10 plants",
              [
                "3 m = 300 cm; 300 ÷ 30 = 10 plants.",
                "Divide length by spacing.",
              ],
            ),
            bq({
              key: "ag8a-garden-24",
              difficulty: "advanced",
              prompt:
                "Evaluate the statement: 'A kitchen garden is only for decoration and cannot improve family food security.' Give three points to support or challenge it.",
              answer: text([
                "the statement is wrong; kitchen gardens supply fresh vegetables daily, reduce spending on food and can be grown in very small spaces",
                "kitchen gardens provide food, save money and use limited space",
              ]),
              finalAnswer:
                "The statement is wrong because kitchen gardens provide food security in small spaces",
              steps: [
                [
                  "Position",
                  "A kitchen garden is productive, not just decorative.",
                  "M1",
                ],
                [
                  "Evidence",
                  "It gives fresh food, saves money and fits small spaces.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "poultry-rearing-in-a-fold",
          title: "Poultry rearing in a fold",
          summary:
            "Describe a poultry fold, its construction, stocking and daily management.",
          lesson: {
            objectives: [
              "Describe what a poultry fold is",
              "Explain the materials and construction of a fold",
              "Describe feeding, moving and managing poultry in a fold",
            ],
            explanation: [
              "A poultry fold is a light, movable house for chickens and other poultry. It has a roofed sleeping area and an open or mesh-covered run where birds can graze. The keeper moves the fold to fresh ground so birds feed on grass, seeds and insects while their droppings fertilise the soil.",
              "Kenyan kienyeji and kuroiler birds suit a school or home fold because they are hardy and give eggs and meat. Very young chicks may need a warmer brooder before moving to a fold. Heavy commercial broilers may need special feed and care.",
              "A fold is built from locally available materials such as wood, wire mesh, plastic sheets, nails or fencing staples and a claw hammer. Smaller folds may have wheels or handles to make moving easier. The size depends on the number and type of birds: about 2 m by 1 m can hold four to six grown kienyeji birds.",
              "Daily management includes clean feed and water, moving the fold regularly, keeping the floor dry, watching for predators and collecting eggs. The roof protects birds from sun and rain, while mesh protects them from hawks, dogs and other predators. A clean fold reduces disease and keeps birds healthy and productive.",
            ],
            keyFacts: [
              {
                title: "Fold",
                statement:
                  "A movable poultry house that is shifted to fresh ground.",
              },
              {
                title: "Birds",
                statement:
                  "Kienyeji and kuroiler are suitable for home and school folds.",
              },
              {
                title: "Materials",
                statement:
                  "Wood, wire mesh, plastic, nails or staples and tools.",
              },
              {
                title: "Management",
                statement:
                  "Move regularly, feed, water, clean and protect from predators.",
              },
            ],
            workedExample: {
              problem:
                "A class wants to build a fold for six kienyeji chickens. What floor area is needed if each bird needs about 0.3 m²?",
              steps: [
                "Floor area = 6 birds × 0.3 m² = 1.8 m².",
                "A fold of about 2 m by 1 m gives 2 m², which is suitable.",
              ],
              answer: "About 1.8 m²; a 2 m by 1 m fold is suitable",
            },
            commonMistakes: [
              "Using too few materials — predators can break weak mesh or doors",
              "Overcrowding the fold — birds fight, sicken and lay fewer eggs",
              "Never moving the fold — birds eat the same ground and droppings build up",
              "Forgetting clean water — thirsty birds grow slowly and lay poorly",
            ],
            realLifeLink:
              "School gardens and homes in Kenya use folds because they are cheap to move, protect birds and spread manure across the field.",
            diagrams: [foldCycle, foldTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Poultry fold",
              statement:
                "A movable, light structure for rearing poultry on fresh ground.",
            },
            {
              kind: "property",
              title: "Protection",
              statement:
                "Roof, mesh, door and latch protect birds from weather and predators.",
            },
            {
              kind: "principle",
              title: "Mobility",
              statement:
                "Moving the fold gives birds fresh feed and spreads manure.",
            },
          ],
          questions: [
            q1(
              "ag8a-fold-01",
              "foundation",
              "What is a poultry fold?",
              mcq(
                [
                  "A fixed chicken house with no movement",
                  "A movable structure for rearing poultry",
                  "A tool for plucking feathers",
                  "A type of feed for chickens",
                ],
                1,
              ),
              "A movable structure for rearing poultry",
              ["A fold is portable.", "Define the fold."],
            ),
            q1(
              "ag8a-fold-02",
              "foundation",
              "Which feature makes a fold different from a fixed poultry house?",
              mcq(
                [
                  "It cannot be moved",
                  "It can be moved to fresh ground",
                  "It has no roof",
                  "It keeps only ducks",
                ],
                1,
              ),
              "It can be moved to fresh ground",
              ["Mobility is the key feature.", "Compare structures."],
            ),
            q1(
              "ag8a-fold-03",
              "foundation",
              "Which material is commonly used to make a poultry fold?",
              mcq(
                [
                  "Glass only",
                  "Wire mesh and wood",
                  "Concrete only",
                  "Gold wire",
                ],
                1,
              ),
              "Wire mesh and wood",
              ["Folds use local materials.", "Recall materials."],
            ),
            q1(
              "ag8a-fold-04",
              "foundation",
              "Which birds are MOST suitable for a school fold?",
              mcq(
                [
                  "Day-old commercial broilers only",
                  "Kienyeji and kuroiler",
                  "Wild eagles",
                  "Large ostriches",
                ],
                1,
              ),
              "Kienyeji and kuroiler",
              ["Hardy local and improved birds suit folds.", "Choose birds."],
            ),
            q1(
              "ag8a-fold-05",
              "foundation",
              "What protects poultry in a fold from rain and strong sun?",
              mcq(
                [
                  "The wire mesh only",
                  "The roof",
                  "The feed trough",
                  "The wheels",
                ],
                1,
              ),
              "The roof",
              ["The roof gives shelter.", "Identify the part."],
            ),
            q1(
              "ag8a-fold-06",
              "foundation",
              "What protects poultry in a fold from hawks and dogs?",
              mcq(
                [
                  "The roof only",
                  "Wire mesh and a secure door",
                  "Open bare ground",
                  "Extra feed only",
                ],
                1,
              ),
              "Wire mesh and a secure door",
              ["Mesh and latch stop predators.", "Identify protection."],
            ),
            q1(
              "ag8a-fold-07",
              "foundation",
              "Where are feed and water placed in a fold?",
              mcq(
                [
                  "Outside the reach of birds",
                  "Inside the fold in troughs",
                  "Under the roof only at night",
                  "In the neighbour's house",
                ],
                1,
              ),
              "Inside the fold in troughs",
              ["Troughs keep feed and water accessible.", "Locate equipment."],
            ),
            q1(
              "ag8a-fold-08",
              "foundation",
              "Why is the fold moved to fresh ground?",
              mcq(
                [
                  "To frighten the birds",
                  "To give birds fresh vegetation and spread manure",
                  "To make the fold heavier",
                  "To stop eggs being laid",
                ],
                1,
              ),
              "To give birds fresh vegetation and spread manure",
              [
                "Moving improves feed and fertilises soil.",
                "Explain movement.",
              ],
            ),
            q1(
              "ag8a-fold-09",
              "foundation",
              "What benefit do poultry droppings give the ground?",
              mcq(
                [
                  "They poison all plants",
                  "They fertilise the soil",
                  "They attract only flies",
                  "They harden the soil",
                ],
                1,
              ),
              "They fertilise the soil",
              ["Manure adds nutrients.", "Recall the benefit."],
            ),
            q1(
              "ag8a-fold-10",
              "foundation",
              "A fold measures 2 m by 1 m. What is its floor area?",
              num(2, "m²", 0),
              "2 m²",
              ["Area = length × width = 2 × 1 = 2 m².", "Calculate the area."],
            ),
            q1(
              "ag8a-fold-11",
              "standard",
              "Arrange the construction steps correctly: mesh, frame, roof, door.",
              mcq(
                [
                  "Roof, mesh, door, frame",
                  "Frame, mesh, roof, door",
                  "Door, frame, roof, mesh",
                  "Mesh, door, frame, roof",
                ],
                1,
              ),
              "Frame, mesh, roof, door",
              [
                "Build the frame first, then cover and finish.",
                "Recall construction order.",
              ],
            ),
            q1(
              "ag8a-fold-12",
              "standard",
              "How many grown kienyeji birds can a 2 m by 1 m fold usually hold?",
              mcq(
                [
                  "One bird",
                  "About four to six birds",
                  "Fifty birds",
                  "No birds",
                ],
                1,
              ),
              "About four to six birds",
              ["Stocking depends on floor area.", "Estimate capacity."],
            ),
            q1(
              "ag8a-fold-13",
              "standard",
              "How often should a fold be moved in normal use?",
              mcq(
                [
                  "Never",
                  "Regularly, when the ground is eaten or soiled",
                  "Only once a year",
                  "Only when it rains heavily",
                ],
                1,
              ),
              "Regularly, when the ground is eaten or soiled",
              [
                "Fresh ground keeps birds healthy.",
                "Recall movement schedule.",
              ],
            ),
            q1(
              "ag8a-fold-14",
              "standard",
              "Besides scavenging, what should poultry in a fold be fed?",
              mcq(
                [
                  "Only sand",
                  "Balanced mash or grains and clean water",
                  "Only milk",
                  "Only bones",
                ],
                1,
              ),
              "Balanced mash or grains and clean water",
              ["Poultry need feed and water.", "Identify daily feed."],
            ),
            q1(
              "ag8a-fold-15",
              "standard",
              "Why must water in a poultry fold be clean and fresh?",
              mcq(
                [
                  "Dirty water spreads disease and reduces growth",
                  "Clean water makes birds heavier instantly",
                  "Birds do not need water",
                  "Water is only for washing the fold",
                ],
                0,
              ),
              "Dirty water spreads disease and reduces growth",
              ["Water quality affects health.", "Explain water need."],
            ),
            q1(
              "ag8a-fold-16",
              "standard",
              "What is the main reason for cleaning a poultry fold?",
              mcq(
                [
                  "To make the fold heavier",
                  "To reduce disease and keep birds healthy",
                  "To attract more predators",
                  "To stop birds laying eggs",
                ],
                1,
              ),
              "To reduce disease and keep birds healthy",
              ["Sanitation protects poultry.", "Explain cleaning."],
            ),
            q1(
              "ag8a-fold-17",
              "standard",
              "Which sign suggests a predator has attacked poultry in a fold?",
              mcq(
                [
                  "More eggs in the nest",
                  "Torn mesh, missing birds or deep scratches",
                  "Cleaner water",
                  "More grass outside",
                ],
                1,
              ),
              "Torn mesh, missing birds or deep scratches",
              ["Predator damage is visible.", "Identify the sign."],
            ),
            q1(
              "ag8a-fold-18",
              "standard",
              "Which products can poultry in a fold provide?",
              mcq(
                [
                  "Milk and wool",
                  "Eggs and meat",
                  "Honey and wax",
                  "Only manure",
                ],
                1,
              ),
              "Eggs and meat",
              ["Poultry give eggs and meat.", "Recall products."],
            ),
            q1(
              "ag8a-fold-19",
              "standard",
              "Which is a responsibility of a fold keeper?",
              text([
                "move the fold regularly, provide clean feed and water, and protect birds from predators",
                "feed, water, move and protect the birds",
              ]),
              "Feed, water, move and protect the birds",
              ["Good keepers manage daily needs.", "List responsibilities."],
            ),
            q1(
              "ag8a-fold-20",
              "advanced",
              "A fold has a weak door and open gaps in the mesh. Explain two risks and how to correct them.",
              text([
                "predators can enter and injure or kill birds; repair the door, close gaps and use stronger mesh or staples",
                "predator attack and escapes; strengthen door and mesh",
              ]),
              "Predators can enter; strengthen door, mesh and latches",
              ["Weak openings invite predators.", "Diagnose and correct."],
            ),
            bq({
              key: "ag8a-fold-21",
              difficulty: "advanced",
              prompt:
                "Egg production in a fold has dropped. Give three possible causes and a management change for each.",
              answer: text([
                "poor feed or water — provide balanced mash and clean water; overcrowding or stress — reduce birds; disease or parasites — clean the fold and inspect birds",
                "feed, water, space and disease can reduce eggs; improve each",
              ]),
              finalAnswer:
                "Check feed, water, space and health; improve each weak point",
              steps: [
                ["Causes", "Poor nutrition, overcrowding or disease.", "M1"],
                [
                  "Management",
                  "Feed better, reduce crowding and clean/control disease.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-fold-22",
              "advanced",
              "Compare a poultry fold with a fixed poultry house. State one advantage and one disadvantage of the fold.",
              text([
                "advantage: birds get fresh grass and manure is spread; disadvantage: it needs regular moving and may be less secure than a fixed house",
                "fresh feed and mobility versus more work and less security",
              ]),
              "Fold gives fresh feed and spreads manure but needs moving and care",
              ["Compare mobility and security.", "Evaluate the fold."],
            ),
            q1(
              "ag8a-fold-23",
              "advanced",
              "A fold floor is 2 m by 1.5 m. Each bird needs 0.3 m². How many birds should be kept at most?",
              num(10, "birds", 0),
              "10 birds",
              [
                "Area = 2 × 1.5 = 3 m²; 3 ÷ 0.3 = 10 birds.",
                "Calculate capacity.",
              ],
            ),
            bq({
              key: "ag8a-fold-24",
              difficulty: "advanced",
              prompt:
                "A learner claims a fold is 'just a box with no real farming value.' Write a short response using three facts about poultry folds.",
              answer: text([
                "a fold produces eggs and meat, gives birds fresh vegetation and spreads manure on the soil; it is a real small poultry enterprise",
                "folds produce food and fertilise soil",
              ]),
              finalAnswer:
                "A fold is a productive small poultry enterprise giving eggs, meat and manure",
              steps: [
                ["Products", "Eggs and meat are produced.", "M1"],
                [
                  "Farm benefit",
                  "Fresh feed and manure improve the land.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "protecting-and-preparing-food",
      title: "Protecting and Preparing Food",
      description:
        "Control pests and diseases on vegetables and process fish and poultry safely.",
      concepts: [
        makeConcept({
          slug: "crop-pest-and-disease-control",
          title: "Crop pest and disease control",
          summary:
            "Identify pests and diseases on vegetables and control them safely.",
          lesson: {
            objectives: [
              "Identify signs of pests and diseases on vegetable crops",
              "Describe methods of controlling pests and diseases",
              "Explain why control protects food production",
            ],
            explanation: [
              "Pests are living organisms that damage crops, such as caterpillars, aphids, beetles and cutworms. Diseases are caused by micro-organisms such as fungi, bacteria and viruses. Both reduce the growth, quality and yield of vegetables.",
              "Pests can be recognised by punctured or chewed leaves, cut-off seedlings, curling sticky leaves, holes in fruits and visible insects. Diseases often show wilting, black or brown spots, rotting plant parts, yellowing or unusual growth. Inspect leaves on both sides, stems and soil around the plant.",
              "Simple control methods include handpicking pests, removing damaged leaves or fruits, uprooting heavily affected plants and using natural pesticides such as ash or soapy water. Keeping the garden clean, weeding, rotating crops and improving drainage help prevent problems.",
              "Early action is important because one affected plant can spread pests or disease to others. A gardener should check the garden regularly, remove problems promptly and avoid contaminating healthy plants. Safe control protects food, reduces losses and keeps the produce healthy for the family.",
            ],
            keyFacts: [
              {
                title: "Pests",
                statement:
                  "Organisms like caterpillars, aphids and cutworms that damage plants.",
              },
              {
                title: "Disease signs",
                statement:
                  "Wilting, spots, rotting or yellowing without visible pests.",
              },
              {
                title: "Control",
                statement:
                  "Handpick, remove damaged parts, uproot severe cases and use safe methods.",
              },
              {
                title: "Prevention",
                statement:
                  "Clean garden, rotation, drainage and healthy plants reduce losses.",
              },
            ],
            workedExample: {
              problem:
                "A sukuma wiki plant has curled, sticky leaves but no holes. What is the likely problem and first step?",
              steps: [
                "Curling sticky leaves suggest sucking pests such as aphids.",
                "Inspect the leaf underside and growing tip, then remove pests or spray soapy water.",
              ],
              answer:
                "Likely aphids; inspect and control them before the plant weakens",
            },
            commonMistakes: [
              "Confusing pest damage with disease — pests are visible or leave chewing marks",
              "Waiting until the whole garden is affected — early control is easier",
              "Pulling healthy plants with diseased ones — remove only affected parts or plants",
              "Using unsafe chemicals carelessly — follow safety rules and prefer safe methods",
            ],
            realLifeLink:
              "Kitchen gardeners inspect sukuma wiki and tomatoes weekly; catching caterpillars early protects the family food supply.",
            diagrams: [pestControlCycle, pestTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Pest",
              statement:
                "A living organism that damages crops by feeding on or boring into plants.",
            },
            {
              kind: "definition",
              title: "Crop disease",
              statement:
                "A harmful condition caused by micro-organisms such as fungi, bacteria or viruses.",
            },
            {
              kind: "principle",
              title: "Integrated control",
              statement:
                "Combine inspection, removal, safe treatment and prevention.",
            },
          ],
          questions: [
            q1(
              "ag8a-pest-01",
              "foundation",
              "What is a crop pest?",
              mcq(
                [
                  "A useful soil organism",
                  "An organism that damages crops",
                  "A type of fertiliser",
                  "A garden tool",
                ],
                1,
              ),
              "An organism that damages crops",
              ["Pests harm plants.", "Define a pest."],
            ),
            q1(
              "ag8a-pest-02",
              "foundation",
              "What causes most crop diseases?",
              mcq(
                [
                  "Too much sunlight only",
                  "Micro-organisms such as fungi and bacteria",
                  "Clean water",
                  "Correct spacing",
                ],
                1,
              ),
              "Micro-organisms such as fungi and bacteria",
              [
                "Diseases are caused by micro-organisms.",
                "Recall disease causes.",
              ],
            ),
            q1(
              "ag8a-pest-03",
              "foundation",
              "Holes in vegetable leaves most likely indicate what?",
              mcq(
                [
                  "A fungal disease",
                  "A pest such as caterpillars",
                  "Too much water only",
                  "A nutrient shortage only",
                ],
                1,
              ),
              "A pest such as caterpillars",
              ["Chewed holes suggest pests.", "Match sign to cause."],
            ),
            q1(
              "ag8a-pest-04",
              "foundation",
              "Seedlings cut off at soil level may be attacked by what?",
              mcq(["Cutworms", "Earthworms only", "Bees", "Ladybirds"], 0),
              "Cutworms",
              ["Cutworms cut seedlings.", "Identify the pest."],
            ),
            q1(
              "ag8a-pest-05",
              "foundation",
              "Curling sticky leaves on vegetables may indicate which pest?",
              mcq(
                [
                  "Aphids",
                  "Termites in the soil only",
                  "Fungi only",
                  "Snails in the air",
                ],
                0,
              ),
              "Aphids",
              ["Aphids suck sap and leave stickiness.", "Identify the pest."],
            ),
            q1(
              "ag8a-pest-06",
              "foundation",
              "Wilting plants in wet weather may indicate what?",
              mcq(
                [
                  "Too much food",
                  "Disease or poor drainage",
                  "Perfect health",
                  "Too much sun only",
                ],
                1,
              ),
              "Disease or poor drainage",
              [
                "Wilting suggests disease or root problems.",
                "Match sign to cause.",
              ],
            ),
            q1(
              "ag8a-pest-07",
              "foundation",
              "Black or brown spots on leaves may indicate what?",
              mcq(
                [
                  "A pest only",
                  "A fungal or bacterial disease",
                  "Healthy growth",
                  "Ready harvest",
                ],
                1,
              ),
              "A fungal or bacterial disease",
              ["Spots often mean disease.", "Identify disease sign."],
            ),
            q1(
              "ag8a-pest-08",
              "foundation",
              "Which method removes pests by hand?",
              mcq(
                [
                  "Handpicking",
                  "Flooding",
                  "Burning the whole farm",
                  "Ignoring them",
                ],
                0,
              ),
              "Handpicking",
              ["Handpicking is a simple control.", "Recall a method."],
            ),
            q1(
              "ag8a-pest-09",
              "foundation",
              "What should be done with heavily damaged plant parts?",
              mcq(
                [
                  "Leave them to spread",
                  "Remove them safely",
                  "Water them more",
                  "Cover them with soil",
                ],
                1,
              ),
              "Remove them safely",
              ["Removing parts reduces spread.", "Recall control."],
            ),
            q1(
              "ag8a-pest-10",
              "foundation",
              "Which natural material can help control some vegetable pests?",
              mcq(
                [
                  "Salt only",
                  "Ash or soapy water",
                  "Engine oil",
                  "Broken glass",
                ],
                1,
              ),
              "Ash or soapy water",
              ["Natural sprays can repel pests.", "Identify a safe method."],
            ),
            q1(
              "ag8a-pest-11",
              "standard",
              "Tomato fruits have small holes and rotten spots. What is the likely problem and first action?",
              text([
                "fruit pests such as borers or fruit flies; inspect fruits and remove damaged ones before pests spread",
                "pest damage on fruits; remove affected fruits and control the pest",
              ]),
              "Fruit pests; remove affected fruits and control the pest",
              ["Holes and rot suggest pests.", "Diagnose and respond."],
            ),
            q1(
              "ag8a-pest-12",
              "standard",
              "How can a gardener tell a pest problem from a disease?",
              mcq(
                [
                  "Pests are usually visible or leave chewing or sucking signs; diseases often cause spots, wilting or rot",
                  "They cannot be told apart",
                  "All problems are caused by rain",
                  "Diseases always have holes in leaves",
                ],
                0,
              ),
              "Pests are visible or leave feeding signs; diseases cause spots, wilting or rot",
              ["Compare signs of pests and disease.", "Distinguish causes."],
            ),
            q1(
              "ag8a-pest-13",
              "standard",
              "What should be done if cutworms are found near cabbage seedlings?",
              mcq(
                [
                  "Ignore the soil",
                  "Search the soil, remove worms and protect seedlings",
                  "Water the seedlings less",
                  "Harvest the cabbage immediately",
                ],
                1,
              ),
              "Search the soil, remove worms and protect seedlings",
              ["Cutworms hide in soil.", "Choose control."],
            ),
            q1(
              "ag8a-pest-14",
              "standard",
              "Which is a safe first response to aphids on vegetable leaves?",
              mcq(
                [
                  "Spray engine oil",
                  "Spray soapy water and remove heavily infested leaves",
                  "Cover the plant with polythene",
                  "Pull all healthy plants",
                ],
                1,
              ),
              "Spray soapy water and remove heavily infested leaves",
              ["Soapy water and removal control aphids.", "Select a method."],
            ),
            q1(
              "ag8a-pest-15",
              "standard",
              "How can fungal leaf spots be controlled in a garden?",
              mcq(
                [
                  "Water leaves heavily every hour",
                  "Remove affected parts, avoid wet leaves and improve airflow",
                  "Plant more closely",
                  "Ignore all spots",
                ],
                1,
              ),
              "Remove affected parts, avoid wet leaves and improve airflow",
              ["Fungal diseases spread in damp conditions.", "Choose control."],
            ),
            q1(
              "ag8a-pest-16",
              "standard",
              "Why is early detection of pests and diseases important?",
              mcq(
                [
                  "It makes the garden look nicer only",
                  "It allows control before the problem spreads",
                  "It stops all watering",
                  "It has no effect on yield",
                ],
                1,
              ),
              "It allows control before the problem spreads",
              ["Early action reduces losses.", "Explain timing."],
            ),
            q1(
              "ag8a-pest-17",
              "standard",
              "What does integrated pest management mean?",
              mcq(
                [
                  "Using only one chemical always",
                  "Combining inspection, removal, safe treatments and prevention",
                  "Ignoring all pests",
                  "Burning the entire garden",
                ],
                1,
              ),
              "Combining inspection, removal, safe treatments and prevention",
              ["IPM uses several safe methods.", "Define the term."],
            ),
            q1(
              "ag8a-pest-18",
              "standard",
              "When should a gardener uproot a whole vegetable plant?",
              mcq(
                [
                  "Whenever it has one small hole",
                  "When disease or pest damage is severe and spreading",
                  "Only after harvest",
                  "Never",
                ],
                1,
              ),
              "When disease or pest damage is severe and spreading",
              ["Severe cases need removal.", "Explain uprooting."],
            ),
            q1(
              "ag8a-pest-19",
              "standard",
              "Why is controlling crop pests important for food production?",
              mcq(
                [
                  "It makes plants grow faster only",
                  "It protects yield, quality and food for the family",
                  "It increases water use",
                  "It has no effect on food",
                ],
                1,
              ),
              "It protects yield, quality and food for the family",
              ["Control protects produce.", "Explain importance."],
            ),
            q1(
              "ag8a-pest-20",
              "standard",
              "What should a gardener record about pests and diseases?",
              text([
                "the type of sign, plants affected, date found and control method used",
                "signs seen, where they occur and what was done",
              ]),
              "Signs, affected plants, dates and control methods",
              ["Records help plan control.", "List what to record."],
            ),
            bq({
              key: "ag8a-pest-21",
              difficulty: "advanced",
              prompt:
                "Cabbage seedlings are being cut at the base and leaves show sticky curls. Identify the two problems and describe a safe control plan.",
              answer: text([
                "cutworms and aphids; search soil and remove cutworms, spray soapy water on aphids, remove damaged leaves and keep the garden clean",
                "cutworms plus aphids; remove worms, use soapy water and improve hygiene",
              ]),
              finalAnswer:
                "Cutworms and aphids; remove worms, spray soapy water and improve hygiene",
              steps: [
                [
                  "Identify",
                  "Cut seedlings suggest cutworms; sticky curls suggest aphids.",
                  "M1",
                ],
                [
                  "Control",
                  "Remove pests, use soapy water and keep garden clean.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag8a-pest-22",
              difficulty: "advanced",
              prompt:
                "Evaluate this control plan for a vegetable garden: 'Wait until half the plants are dead, then spray any chemical.' Give three weaknesses and suggest improvements.",
              answer: text([
                "waiting lets pests and disease spread; chemical may be unsafe; better to inspect weekly, remove affected parts and use safe methods first",
                "late action and unsafe chemical; use early inspection and safe control",
              ]),
              finalAnswer:
                "The plan is late and unsafe; inspect early and use safe integrated control",
              steps: [
                ["Weaknesses", "Late action and unsafe chemical use.", "M1"],
                [
                  "Improvements",
                  "Inspect early, remove damage and prefer safe methods.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-pest-23",
              "advanced",
              "Compare handpicking pests with spraying a chemical. State one advantage of each method.",
              text([
                "handpicking is safe and cheap for small gardens; chemicals can cover large areas quickly but must be used carefully",
                "handpicking is safe; chemicals are fast for large areas",
              ]),
              "Handpicking is safe; chemicals cover large areas quickly",
              ["Compare safety and speed.", "Evaluate methods."],
            ),
            q1(
              "ag8a-pest-24",
              "advanced",
              "A fungal disease appears on lower leaves after heavy rain. Predict how it may spread and give two preventive measures.",
              text([
                "rain splash and wind can move spores to healthy leaves; avoid wetting leaves, space plants for airflow and remove infected parts",
                "splashes spread spores; keep leaves dry and remove infected parts",
              ]),
              "Rain splash spreads it; keep leaves dry and remove infected parts",
              ["Predict spread and prevention.", "Apply disease knowledge."],
            ),
          ],
        }),
        makeConcept({
          slug: "preparation-of-animal-products",
          title: "Preparation of animal products",
          summary:
            "Describe safe processing of fresh fish and dressing of poultry carcass.",
          lesson: {
            objectives: [
              "Explain why fish and poultry are processed before eating",
              "Describe steps for processing fresh fish",
              "Describe steps for dressing poultry carcass safely",
            ],
            explanation: [
              "Fresh fish and poultry must be prepared before cooking because they may carry germs, waste and parts that are not eaten. Processing makes the food clean, safe and ready for cooking, storage or sale. It also reduces waste and helps the family use animal products well.",
              "Fresh fish should be processed soon after harvest. Select firm fish with clear eyes and a fresh smell. Scale from tail to head on both sides, remove the gills, open the belly and remove internal organs carefully. Rinse inside and outside with clean water until it runs clear, then salt, cook, dry or refrigerate as needed.",
              "Poultry carcass dressing begins with safe preparation: wash hands, use clean sharp tools and keep raw meat away from ready-to-eat food. The bird should be killed humanely, then scalded and defeathered, eviscerated, washed and inspected. The carcass should be cooked soon or chilled safely.",
              "Safety and ethics are important. Use clean water, clean knives and separate boards for raw and cooked food. Dispose of guts and waste in a covered bin. Slaughter should be quick and humane, and learners should follow local rules and adult guidance.",
            ],
            keyFacts: [
              {
                title: "Fish processing",
                statement:
                  "Select, scale, gut, clean and then cook, salt or dry.",
              },
              {
                title: "Poultry dressing",
                statement:
                  "Kill humanely, scald, defeather, eviscerate, wash and store.",
              },
              {
                title: "Safety",
                statement:
                  "Clean hands, tools, water and separate raw from cooked food.",
              },
              {
                title: "Ethics",
                statement:
                  "Use humane, quick methods and handle animals responsibly.",
              },
            ],
            workedExample: {
              problem:
                "A learner has a fresh tilapia and needs to prepare it for cooking. What are the main steps?",
              steps: [
                "Check the fish is fresh, then scale from tail to head.",
                "Gut carefully, rinse with clean water and cook or preserve.",
              ],
              answer: "Select, scale, gut, clean and cook the fish safely",
            },
            commonMistakes: [
              "Processing fish too late — spoilage begins quickly after harvest",
              "Bursting the gut — germs can spread inside the fish",
              "Using the same board for raw and cooked food — contamination risk",
              "Handling animals roughly — slaughter must be humane and calm",
            ],
            realLifeLink:
              "Fishing families around Lake Victoria scale and gut tilapia soon after catching it so the fish stays fresh for cooking or sale.",
            diagrams: [fishFlow, poultryFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Processing",
              statement:
                "Preparing fresh animal products into clean food for cooking or storage.",
            },
            {
              kind: "principle",
              title: "Food safety",
              statement:
                "Clean tools, hands and surfaces prevent contamination.",
            },
            {
              kind: "principle",
              title: "Humane handling",
              statement:
                "Animals should be handled calmly and killed quickly and humanely.",
            },
          ],
          questions: [
            q1(
              "ag8a-prep-01",
              "foundation",
              "Why is fresh fish processed soon after harvest?",
              mcq(
                [
                  "To make it heavier only",
                  "To keep it clean and prevent spoilage",
                  "To remove all flavour",
                  "To make scales grow back",
                ],
                1,
              ),
              "To keep it clean and prevent spoilage",
              ["Early processing keeps fish safe.", "Recall the reason."],
            ),
            q1(
              "ag8a-prep-02",
              "foundation",
              "What is scaling a fish?",
              mcq(
                [
                  "Removing internal organs",
                  "Removing the hard outer scales",
                  "Cooking the fish",
                  "Drying the fish in the sun",
                ],
                1,
              ),
              "Removing the hard outer scales",
              ["Scaling removes scales.", "Define the step."],
            ),
            q1(
              "ag8a-prep-03",
              "foundation",
              "What is gutting a fish?",
              mcq(
                [
                  "Removing scales",
                  "Removing internal organs",
                  "Washing the tail",
                  "Salting the flesh",
                ],
                1,
              ),
              "Removing internal organs",
              ["Gutting removes organs.", "Define the step."],
            ),
            q1(
              "ag8a-prep-04",
              "foundation",
              "After gutting, fish should be cleaned with what?",
              mcq(
                [
                  "Dirty pond water",
                  "Clean running or fresh water",
                  "Cooking oil",
                  "Ash only",
                ],
                1,
              ),
              "Clean running or fresh water",
              ["Clean water removes germs and waste.", "Recall cleaning."],
            ),
            q1(
              "ag8a-prep-05",
              "foundation",
              "What is dressing a poultry carcass?",
              mcq(
                [
                  "Feeding the birds",
                  "Preparing the slaughtered bird for cooking",
                  "Painting the coop",
                  "Selling live chicks",
                ],
                1,
              ),
              "Preparing the slaughtered bird for cooking",
              ["Dressing prepares the carcass.", "Define the process."],
            ),
            q1(
              "ag8a-prep-06",
              "foundation",
              "What is defeathering?",
              mcq(
                [
                  "Removing internal organs",
                  "Removing feathers from poultry",
                  "Washing scales",
                  "Boiling the meat",
                ],
                1,
              ),
              "Removing feathers from poultry",
              ["Defeathering removes feathers.", "Define the term."],
            ),
            q1(
              "ag8a-prep-07",
              "foundation",
              "What does eviscerating a bird mean?",
              mcq(
                [
                  "Removing feathers",
                  "Removing internal organs",
                  "Adding feed",
                  "Moulting feathers",
                ],
                1,
              ),
              "Removing internal organs",
              ["Evisceration removes organs.", "Define the term."],
            ),
            q1(
              "ag8a-prep-08",
              "foundation",
              "Why wash hands before preparing animal products?",
              mcq(
                [
                  "To make the food taste sweeter",
                  "To reduce germs that can contaminate food",
                  "To warm the hands only",
                  "To dry the meat faster",
                ],
                1,
              ),
              "To reduce germs that can contaminate food",
              ["Clean hands prevent contamination.", "Recall hygiene."],
            ),
            q1(
              "ag8a-prep-09",
              "foundation",
              "Which is a sign of fresh fish?",
              mcq(
                [
                  "Slimy smell and cloudy eyes",
                  "Firm flesh, clear eyes and fresh smell",
                  "Soft rotten body",
                  "Broken bones only",
                ],
                1,
              ),
              "Firm flesh, clear eyes and fresh smell",
              ["Fresh fish looks and smells clean.", "Identify freshness."],
            ),
            q1(
              "ag8a-prep-10",
              "standard",
              "Arrange the fish processing steps correctly: gutting, scaling, cleaning, selecting.",
              mcq(
                [
                  "Gutting, scaling, cleaning, selecting",
                  "Selecting, scaling, gutting, cleaning",
                  "Cleaning, selecting, gutting, scaling",
                  "Scaling, cleaning, selecting, gutting",
                ],
                1,
              ),
              "Selecting, scaling, gutting, cleaning",
              [
                "Select first, then scale, gut and clean.",
                "Recall the sequence.",
              ],
            ),
            q1(
              "ag8a-prep-11",
              "standard",
              "When scaling fish, which direction should the scraper move?",
              mcq(
                [
                  "Head to tail only",
                  "Tail to head on both sides",
                  "Middle to nowhere",
                  "Only around the fins",
                ],
                1,
              ),
              "Tail to head on both sides",
              ["Scales come off tail to head.", "Recall direction."],
            ),
            q1(
              "ag8a-prep-12",
              "standard",
              "Why should internal organs be removed carefully from fish?",
              mcq(
                [
                  "To make the fish heavier",
                  "To avoid bursting them and spreading germs",
                  "To remove the scales",
                  "To cook the fish faster",
                ],
                1,
              ),
              "To avoid bursting them and spreading germs",
              ["Careful gutting prevents contamination.", "Explain care."],
            ),
            q1(
              "ag8a-prep-13",
              "standard",
              "Arrange poultry dressing steps correctly: eviscerating, killing, defeathering, washing.",
              mcq(
                [
                  "Washing, killing, eviscerating, defeathering",
                  "Killing, defeathering, eviscerating, washing",
                  "Defeathering, washing, killing, eviscerating",
                  "Eviscerating, killing, washing, defeathering",
                ],
                1,
              ),
              "Killing, defeathering, eviscerating, washing",
              [
                "Kill first, then defeather, eviscerate and wash.",
                "Recall the sequence.",
              ],
            ),
            q1(
              "ag8a-prep-14",
              "standard",
              "What is the purpose of scalding poultry before defeathering?",
              mcq(
                [
                  "To cook the meat fully",
                  "To loosen feathers for easier removal",
                  "To remove scales",
                  "To add salt",
                ],
                1,
              ),
              "To loosen feathers for easier removal",
              ["Scalding loosens feathers.", "Explain the step."],
            ),
            q1(
              "ag8a-prep-15",
              "standard",
              "What does humane slaughter mean?",
              mcq(
                [
                  "Killing slowly and loudly",
                  "Killing quickly and calmly to reduce suffering",
                  "Leaving the animal hungry",
                  "Dropping the bird from a height",
                ],
                1,
              ),
              "Killing quickly and calmly to reduce suffering",
              ["Humane slaughter reduces suffering.", "Define the term."],
            ),
            q1(
              "ag8a-prep-16",
              "standard",
              "Which tool safety rule applies when dressing poultry?",
              mcq(
                [
                  "Use a dull knife",
                  "Use a clean sharp knife and pass it handle-first",
                  "Share one dirty board for everything",
                  "Leave waste uncovered",
                ],
                1,
              ),
              "Use a clean sharp knife and pass it handle-first",
              ["Sharp clean tools are safer.", "Recall tool safety."],
            ),
            q1(
              "ag8a-prep-17",
              "standard",
              "Why should raw meat and cooked food use separate boards?",
              mcq(
                [
                  "Cooked food tastes better only",
                  "To prevent germs from raw meat contaminating cooked food",
                  "Raw meat needs more space",
                  "Boards are colour-coded only for beauty",
                ],
                1,
              ),
              "To prevent germs from raw meat contaminating cooked food",
              ["Separation reduces contamination.", "Explain boards."],
            ),
            q1(
              "ag8a-prep-18",
              "standard",
              "Where should fish guts and poultry waste be disposed?",
              mcq(
                [
                  "In the vegetable garden",
                  "In a covered waste bin away from food",
                  "In the drinking water",
                  "On the cooking pot",
                ],
                1,
              ),
              "In a covered waste bin away from food",
              ["Waste must be covered and removed.", "Recall disposal."],
            ),
            q1(
              "ag8a-prep-19",
              "standard",
              "After dressing, when should poultry meat be cooked or chilled?",
              mcq(
                [
                  "After three days on the floor",
                  "Soon, or kept cold to prevent spoilage",
                  "Only after it smells bad",
                  "Never",
                ],
                1,
              ),
              "Soon, or kept cold to prevent spoilage",
              ["Fresh meat needs prompt handling.", "Recall storage."],
            ),
            q1(
              "ag8a-prep-20",
              "standard",
              "What can be done with prepared fish if it will not be eaten immediately?",
              text([
                "salt it, dry it or cook and store it safely; some fish can be smoked or preserved",
                "salt, dry, smoke or chill it for later use",
              ]),
              "Salt, dry, smoke or chill it for later use",
              ["Prepared fish can be preserved or chilled.", "Give options."],
            ),
            q1(
              "ag8a-prep-21",
              "advanced",
              "A learner cuts fish scales from head to tail and then tries to gut it. Identify two mistakes and correct them.",
              text([
                "scales should be removed tail to head; gutting should follow scaling and be done carefully without bursting organs",
                "scale direction is wrong; gut after scaling carefully",
              ]),
              "Scale tail to head and gut carefully after scaling",
              ["Direction and order matter.", "Correct the mistakes."],
            ),
            bq({
              key: "ag8a-prep-22",
              difficulty: "advanced",
              prompt:
                "Describe a safe plan for dressing a chicken at home for family lunch, including hygiene and humane handling.",
              answer: text([
                "wash hands, prepare clean tools, kill humanely, scald, defeather, eviscerate, wash carcass, keep raw away from cooked food and cook thoroughly",
                "clean preparation, humane kill, defeather, eviscerate, wash and cook safely",
              ]),
              finalAnswer:
                "Clean tools, humane kill, defeather, eviscerate, wash and cook safely",
              steps: [
                [
                  "Preparation",
                  "Wash hands and prepare clean tools and area.",
                  "M1",
                ],
                [
                  "Process",
                  "Kill humanely, defeather, eviscerate, wash and cook thoroughly.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-prep-23",
              "advanced",
              "Evaluate this practice: 'Use the same knife and board for raw fish and cooked vegetables.' Give two risks and two corrections.",
              text([
                "risks are germ transfer and food poisoning; use separate boards, wash knife and hands, and clean surfaces between tasks",
                "contamination and illness; separate and wash tools",
              ]),
              "Germ transfer and food poisoning; separate tools and wash between tasks",
              ["Shared tools spread germs.", "Evaluate and correct."],
            ),
            bq({
              key: "ag8a-prep-24",
              difficulty: "advanced",
              prompt:
                "A family wants to prepare both fish and chicken for a meal. Write a checklist of four safety steps that apply to both.",
              answer: text([
                "wash hands, use clean sharp tools, separate raw from cooked food, cook thoroughly and dispose of waste safely",
                "clean hands and tools, separate boards, cook well and dispose of waste",
              ]),
              finalAnswer:
                "Clean hands/tools, separate raw and cooked food, cook thoroughly and dispose safely",
              steps: [
                ["Hygiene", "Wash hands and use clean tools.", "M1"],
                [
                  "Safety",
                  "Separate raw and cooked food, cook well and dispose of waste.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "preserving-and-cooking-food",
      title: "Preserving and Cooking Food",
      description:
        "Preserve milk and meat, clean the kitchen and prepare balanced meals.",
      concepts: [
        makeConcept({
          slug: "preserving-milk-and-meat",
          title: "Preserving milk and meat",
          summary:
            "Explain household methods for preserving milk and meat safely.",
          lesson: {
            objectives: [
              "Explain why milk and meat are preserved",
              "Describe methods of preserving milk",
              "Describe methods of preserving meat",
            ],
            explanation: [
              "Milk and meat spoil quickly because micro-organisms grow on them. Preservation is the process of slowing or stopping spoilage so food stays safe for a longer time. At household level, preservation helps families save food, reduce waste and manage times when fresh supplies are scarce.",
              "Milk can be preserved by boiling or pasteurisation, which uses heat to kill many micro-organisms, or by fermentation, where acids produced during souring slow spoilage. Fermented products such as mala and mursik-style milk are traditional ways of keeping milk longer. Milk should always be handled with clean utensils and stored covered.",
              "Meat can be preserved by salting, sun drying or smoking. Salt draws out moisture and makes it hard for micro-organisms to grow. Sun drying removes water from thin pieces of meat, while smoking adds protective compounds and flavour and helps dry the surface. Meat must be fresh, clean and handled hygienically before preservation.",
              "Whatever method is used, clean water, clean containers, washed hands and covered storage are essential. Preserved food should be labelled and checked regularly for mould, bad smell or pests. Correct preservation extends shelf life but does not make spoiled food safe to eat.",
            ],
            keyFacts: [
              {
                title: "Preservation",
                statement:
                  "Treating food to slow or stop spoilage and extend shelf life.",
              },
              {
                title: "Milk methods",
                statement: "Boiling, pasteurisation and fermentation.",
              },
              {
                title: "Meat methods",
                statement: "Salting, sun drying and smoking.",
              },
              {
                title: "Hygiene",
                statement:
                  "Clean tools, hands, water and containers are essential.",
              },
            ],
            workedExample: {
              problem:
                "A family has surplus fresh milk but no refrigerator. Suggest two safe household methods to preserve it.",
              steps: [
                "Boil the milk and cool it covered, or ferment it into mala.",
                "Store in clean covered containers and use within a short time.",
              ],
              answer:
                "Boiling and fermentation, using clean covered containers",
            },
            commonMistakes: [
              "Preserving milk or meat that is already spoiled — start with fresh product",
              "Using dirty containers — contamination makes preservation unsafe",
              "Thinking drying works in a damp, shaded place — meat needs clean sun and airflow",
              "Ignoring labels — date and contents help safe use",
            ],
            realLifeLink:
              "Many Kenyan households boil or ferment milk into mala and sun-dry or smoke meat so food lasts through dry seasons.",
            diagrams: [preserveNet, preserveTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Food preservation",
              statement:
                "Treating food to slow spoilage and extend its safe shelf life.",
            },
            {
              kind: "principle",
              title: "Microbial control",
              statement:
                "Heat, acid, salt and dryness make conditions unsafe for spoilage organisms.",
            },
            {
              kind: "principle",
              title: "Hygiene",
              statement:
                "Clean tools, water, containers and hands are essential.",
            },
          ],
          questions: [
            q1(
              "ag8a-preserve-01",
              "foundation",
              "What is food preservation?",
              mcq(
                [
                  "Cooking food only once",
                  "Treating food to slow spoilage and extend shelf life",
                  "Adding only salt to water",
                  "Freezing every food always",
                ],
                1,
              ),
              "Treating food to slow spoilage and extend shelf life",
              ["Preservation extends safe storage.", "Define preservation."],
            ),
            q1(
              "ag8a-preserve-02",
              "foundation",
              "Why are milk and meat preserved at household level?",
              mcq(
                [
                  "To make them taste worse",
                  "To keep them safe and available for longer",
                  "To remove all nutrients",
                  "To attract pests",
                ],
                1,
              ),
              "To keep them safe and available for longer",
              ["Preservation reduces waste.", "Recall the purpose."],
            ),
            q1(
              "ag8a-preserve-03",
              "foundation",
              "Which method preserves milk by heating?",
              mcq(
                [
                  "Sun drying",
                  "Boiling or pasteurisation",
                  "Smoking only",
                  "Salt brine only",
                ],
                1,
              ),
              "Boiling or pasteurisation",
              ["Heat kills spoilage organisms.", "Identify a milk method."],
            ),
            q1(
              "ag8a-preserve-04",
              "foundation",
              "Fermentation of milk produces what that helps preservation?",
              mcq(
                [
                  "More water",
                  "Acid that slows spoilage",
                  "Sand",
                  "Carbon dioxide bubbles only",
                ],
                1,
              ),
              "Acid that slows spoilage",
              ["Fermentation creates acid.", "Recall fermentation."],
            ),
            q1(
              "ag8a-preserve-05",
              "foundation",
              "Which method preserves meat by drawing out moisture?",
              mcq(
                ["Boiling only", "Salting", "Freezing only", "Grinding only"],
                1,
              ),
              "Salting",
              ["Salt removes moisture.", "Identify a meat method."],
            ),
            q1(
              "ag8a-preserve-06",
              "foundation",
              "How does sun drying preserve meat?",
              mcq(
                [
                  "It adds water",
                  "It removes moisture needed by micro-organisms",
                  "It makes meat colder",
                  "It changes meat into milk",
                ],
                1,
              ),
              "It removes moisture needed by micro-organisms",
              ["Dryness slows microbes.", "Explain drying."],
            ),
            q1(
              "ag8a-preserve-07",
              "foundation",
              "What does smoking do to meat?",
              mcq(
                [
                  "Adds moisture",
                  "Adds protective compounds and helps dry the surface",
                  "Removes all protein",
                  "Makes meat fresh forever without care",
                ],
                1,
              ),
              "Adds protective compounds and helps dry the surface",
              ["Smoke protects and dries.", "Explain smoking."],
            ),
            q1(
              "ag8a-preserve-08",
              "foundation",
              "What is brine?",
              mcq(
                [
                  "A strong salt solution",
                  "A type of milk",
                  "A garden tool",
                  "A pest spray",
                ],
                0,
              ),
              "A strong salt solution",
              ["Brine is salty water for preserving.", "Define brine."],
            ),
            q1(
              "ag8a-preserve-09",
              "foundation",
              "Which is essential before preserving milk or meat?",
              mcq(
                [
                  "Dirty containers",
                  "Clean tools, hands and containers",
                  "Spoiled product",
                  "Open-air uncovered storage",
                ],
                1,
              ),
              "Clean tools, hands and containers",
              ["Hygiene makes preservation safe.", "Recall hygiene."],
            ),
            q1(
              "ag8a-preserve-10",
              "foundation",
              "Why should preserved food be labelled?",
              mcq(
                [
                  "Labels are only decoration",
                  "To show contents and date for safe use",
                  "To make it heavier",
                  "To hide spoilage",
                ],
                1,
              ),
              "To show contents and date for safe use",
              ["Labels help safe use.", "Explain labelling."],
            ),
            q1(
              "ag8a-preserve-11",
              "standard",
              "Compare boiling milk with fermenting milk. State one difference in result.",
              text([
                "boiling kills many micro-organisms and keeps milk fresh for a short time; fermentation produces sour milk such as mala that lasts differently",
                "boiled milk is heated; fermented milk becomes sour and thick",
              ]),
              "Boiling kills microbes; fermentation produces acidic preserved milk",
              ["Heat and acid work differently.", "Compare methods."],
            ),
            q1(
              "ag8a-preserve-12",
              "standard",
              "Compare salting meat with sun drying meat. State one advantage of each.",
              text([
                "salting draws out moisture and adds flavour; sun drying removes water and is simple in sunny weather",
                "salt preserves and flavours; drying removes moisture",
              ]),
              "Salting adds flavour and draws moisture; drying removes water",
              ["Both reduce moisture differently.", "Compare methods."],
            ),
            q1(
              "ag8a-preserve-13",
              "standard",
              "How does salt preserve meat?",
              mcq(
                [
                  "It adds water",
                  "It draws out moisture and slows micro-organisms",
                  "It makes meat sweeter",
                  "It turns meat into vegetables",
                ],
                1,
              ),
              "It draws out moisture and slows micro-organisms",
              ["Salt reduces water activity.", "Explain salting."],
            ),
            q1(
              "ag8a-preserve-14",
              "standard",
              "Why should meat be cut into thin pieces for sun drying?",
              mcq(
                [
                  "Thin pieces dry faster and more evenly",
                  "Thin pieces stay wet longer",
                  "Thin pieces cannot be eaten",
                  "Thin pieces attract only salt",
                ],
                0,
              ),
              "Thin pieces dry faster and more evenly",
              ["Thin pieces dry quickly.", "Explain preparation."],
            ),
            q1(
              "ag8a-preserve-15",
              "standard",
              "Besides flavour, how does smoke help preserve meat?",
              mcq(
                [
                  "It adds water",
                  "Its compounds and dryness inhibit micro-organisms",
                  "It makes meat colder only",
                  "It removes all fat instantly",
                ],
                1,
              ),
              "Its compounds and dryness inhibit micro-organisms",
              ["Smoke protects meat.", "Explain smoking."],
            ),
            q1(
              "ag8a-preserve-16",
              "standard",
              "What happens during fermentation of milk?",
              mcq(
                [
                  "The milk turns to meat",
                  "Micro-organisms produce acids that thicken and preserve it",
                  "All water is removed",
                  "The milk becomes salt",
                ],
                1,
              ),
              "Micro-organisms produce acids that thicken and preserve it",
              ["Fermentation creates acid.", "Explain the process."],
            ),
            q1(
              "ag8a-preserve-17",
              "standard",
              "After boiling milk, how should it be stored at household level?",
              mcq(
                [
                  "Open in the sun",
                  "Cooled, covered and in a clean container",
                  "Mixed with soil",
                  "Left uncovered overnight",
                ],
                1,
              ),
              "Cooled, covered and in a clean container",
              [
                "Covered clean storage prevents contamination.",
                "Recall storage.",
              ],
            ),
            q1(
              "ag8a-preserve-18",
              "standard",
              "Which storage condition is BEST for dried or smoked meat?",
              mcq(
                [
                  "Warm damp cupboard",
                  "Clean, dry and covered place",
                  "Open wet kitchen floor",
                  "Inside fresh milk",
                ],
                1,
              ),
              "Clean, dry and covered place",
              ["Dry storage prevents mould.", "Choose storage."],
            ),
            bq({
              key: "ag8a-preserve-19",
              difficulty: "advanced",
              prompt:
                "A household has fresh meat but no refrigerator and lives in a sunny area. Recommend two preservation methods and explain why each suits the situation.",
              answer: text([
                "sun drying removes moisture and suits sunny weather; smoking adds protection and flavour while drying the surface",
                "drying and smoking suit no-fridge sunny conditions",
              ]),
              finalAnswer:
                "Sun drying and smoking suit sunny no-fridge conditions",
              steps: [
                ["Methods", "Choose sun drying and smoking.", "M1"],
                ["Reasons", "Both remove moisture and suit the climate.", "A1"],
              ],
            }),
            bq({
              key: "ag8a-preserve-20",
              difficulty: "advanced",
              prompt:
                "A learner wants to preserve surplus milk for two days without a fridge. Describe a safe method and two hygiene rules.",
              answer: text([
                "boil the milk, cool it covered and store in a clean container; use clean utensils and keep flies away",
                "boil and cover; clean tools and protected storage",
              ]),
              finalAnswer:
                "Boil, cool and cover milk using clean tools and protected storage",
              steps: [
                ["Method", "Boil, cool and cover the milk.", "M1"],
                [
                  "Hygiene",
                  "Use clean utensils and protect from contamination.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-preserve-21",
              "advanced",
              "Predict two problems if meat is dried in a damp, shaded place instead of a sunny dry place.",
              text([
                "moisture remains so microbes grow; mould and bad smell develop and the meat spoils faster",
                "damp shade prevents drying and causes mould",
              ]),
              "Damp shade leaves moisture, causing mould and spoilage",
              ["Drying needs sun and airflow.", "Predict the outcome."],
            ),
            q1(
              "ag8a-preserve-22",
              "advanced",
              "Compare the shelf life of boiled milk, fermented milk and dried meat. Which generally lasts longest and why?",
              text([
                "dried or smoked meat usually lasts longer because moisture is removed; milk preservation is shorter unless properly handled",
                "meat dried or smoked lasts longer due to low moisture",
              ]),
              "Dried or smoked meat generally lasts longest because it has low moisture",
              ["Low moisture extends storage.", "Compare shelf life."],
            ),
            bq({
              key: "ag8a-preserve-23",
              difficulty: "advanced",
              prompt:
                "A family preserved meat by salting but stored it in a wet, uncovered container. Identify two mistakes and explain the risk.",
              answer: text([
                "wet uncovered storage allows mould and contamination; use clean dry covered containers and keep pests away",
                "wet uncovered storage causes mould; store dry and covered",
              ]),
              finalAnswer:
                "Wet uncovered storage causes mould; store dry and covered",
              steps: [
                ["Mistakes", "Wet and uncovered storage.", "M1"],
                [
                  "Risk and correction",
                  "Mould and contamination; store dry and covered.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag8a-preserve-24",
              difficulty: "advanced",
              prompt:
                "Design a simple preservation plan for a family with surplus milk and meat during the dry season.",
              answer: text([
                "boil or ferment milk and store covered; salt, dry or smoke meat and keep it in clean dry containers; label and check regularly",
                "preserve milk by boiling/fermenting and meat by salting/drying/smoking with clean storage",
              ]),
              finalAnswer:
                "Boil or ferment milk; salt, dry or smoke meat; store clean and labelled",
              steps: [
                ["Milk plan", "Boil or ferment and store covered.", "M1"],
                [
                  "Meat plan",
                  "Salt, dry or smoke and store dry and labelled.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "kitchen-hygiene-and-balanced-meals",
          title: "Kitchen hygiene and balanced meals",
          summary:
            "Describe clean kitchen practices and how to prepare a balanced meal.",
          lesson: {
            objectives: [
              "Describe kitchen hygiene practices that prevent contamination",
              "Explain the food groups in a balanced meal",
              "Plan and prepare a clean balanced meal",
            ],
            explanation: [
              "Kitchen hygiene means keeping the cooking area, tools, hands and food clean so germs do not cause illness. Wash hands before and after handling food, clean surfaces and utensils, use safe water, cover food and dispose of waste properly. Raw meat, fish and eggs should be kept away from ready-to-eat food.",
              "Contamination can happen through dirty hands, shared cutting boards, flies, pests, spoiled food or undercooked food. To prevent it, separate raw and cooked foods, wash vegetables, cook food thoroughly, store leftovers covered and cool and clean the kitchen daily.",
              "A balanced meal contains foods from the main groups: energy foods such as ugali, rice or potatoes; body-building foods such as beans, eggs, fish or meat; and protective foods such as sukuma wiki, carrots and fruits. A meal like ugali, beans and sukuma wiki gives energy, protein and vitamins.",
              "Planning a balanced meal means choosing foods from each group, cooking them cleanly and serving the right amounts. Good hygiene and balanced eating protect health, support growth and help the family use food resources wisely.",
            ],
            keyFacts: [
              {
                title: "Hygiene",
                statement:
                  "Clean hands, surfaces, tools and safe food handling prevent illness.",
              },
              {
                title: "Energy foods",
                statement:
                  "Carbohydrate-rich foods such as ugali, rice and potatoes.",
              },
              {
                title: "Body-building foods",
                statement:
                  "Protein-rich foods such as beans, eggs, fish and meat.",
              },
              {
                title: "Protective foods",
                statement: "Vitamin and mineral rich vegetables and fruits.",
              },
            ],
            workedExample: {
              problem:
                "A family serves ugali with beans and sukuma wiki. Is the meal balanced?",
              steps: [
                "Ugali gives energy, beans give protein and sukuma wiki gives vitamins.",
                "The meal includes all three food groups.",
              ],
              answer:
                "Yes, it is balanced because it has energy, body-building and protective foods",
            },
            commonMistakes: [
              "Using one cutting board for raw meat and vegetables — germs can spread",
              "Leaving food uncovered — flies and dust contaminate it",
              "Serving only ugali — the meal lacks protein and vitamins",
              "Cleaning only after cooking — daily cleaning prevents pest and germ build-up",
            ],
            realLifeLink:
              "A typical Kenyan meal of ugali, beans and sukuma wiki is balanced, but it must be prepared in a clean kitchen to protect the family.",
            diagrams: [kitchenNet, mealTable, mealWeb],
          },
          principles: [
            {
              kind: "definition",
              title: "Kitchen hygiene",
              statement:
                "Practices that keep the kitchen, tools and food clean to prevent illness.",
            },
            {
              kind: "definition",
              title: "Balanced meal",
              statement:
                "A meal containing energy, body-building and protective foods.",
            },
            {
              kind: "principle",
              title: "Separation",
              statement:
                "Raw and ready-to-eat foods must be kept apart to avoid contamination.",
            },
          ],
          questions: [
            q1(
              "ag8a-kitchen-01",
              "foundation",
              "What is kitchen hygiene?",
              mcq(
                [
                  "Decorating the kitchen",
                  "Keeping the kitchen, tools and food clean to prevent illness",
                  "Cooking only one food",
                  "Buying expensive utensils",
                ],
                1,
              ),
              "Keeping the kitchen, tools and food clean to prevent illness",
              ["Hygiene prevents contamination.", "Define kitchen hygiene."],
            ),
            q1(
              "ag8a-kitchen-02",
              "foundation",
              "When should hands be washed during food preparation?",
              mcq(
                [
                  "Only before eating",
                  "Before and after handling food",
                  "Only on Sundays",
                  "Never",
                ],
                1,
              ),
              "Before and after handling food",
              ["Handwashing reduces germs.", "Recall timing."],
            ),
            q1(
              "ag8a-kitchen-03",
              "foundation",
              "Why should raw meat and cooked food be separated?",
              mcq(
                [
                  "To make the kitchen look tidy only",
                  "To prevent germs from raw food contaminating cooked food",
                  "Raw meat needs no cleaning",
                  "Cooked food cannot be eaten",
                ],
                1,
              ),
              "To prevent germs from raw food contaminating cooked food",
              ["Separation prevents contamination.", "Explain separation."],
            ),
            q1(
              "ag8a-kitchen-04",
              "foundation",
              "Why should food be covered in the kitchen?",
              mcq(
                [
                  "To keep it warm only",
                  "To protect it from flies, dust and germs",
                  "To make it heavier",
                  "To stop cooking",
                ],
                1,
              ),
              "To protect it from flies, dust and germs",
              ["Covering protects food.", "Recall the reason."],
            ),
            q1(
              "ag8a-kitchen-05",
              "foundation",
              "What is a balanced meal?",
              mcq(
                [
                  "A meal with only one food",
                  "A meal containing energy, body-building and protective foods",
                  "A meal eaten only once a year",
                  "A meal with no vegetables",
                ],
                1,
              ),
              "A meal containing energy, body-building and protective foods",
              ["Balanced meals have all food groups.", "Define the term."],
            ),
            q1(
              "ag8a-kitchen-06",
              "foundation",
              "Which food gives mainly energy?",
              mcq(["Sukuma wiki", "Ugali", "Eggs only", "Oranges only"], 1),
              "Ugali",
              ["Ugali is an energy food.", "Classify the food."],
            ),
            q1(
              "ag8a-kitchen-07",
              "foundation",
              "Which food is rich in protein for body building?",
              mcq(["Beans", "Soda", "Sugar only", "Water"], 0),
              "Beans",
              ["Beans provide protein.", "Identify body-building food."],
            ),
            q1(
              "ag8a-kitchen-08",
              "foundation",
              "Which food group protects the body from disease?",
              mcq(
                [
                  "Protective foods such as vegetables and fruits",
                  "Only soft drinks",
                  "Only salt",
                  "Only cooking oil",
                ],
                0,
              ),
              "Protective foods such as vegetables and fruits",
              ["Vegetables and fruits protect health.", "Identify the group."],
            ),
            q1(
              "ag8a-kitchen-09",
              "foundation",
              "Which meal is balanced?",
              mcq(
                [
                  "Ugali alone",
                  "Ugali, beans and sukuma wiki",
                  "Only sugar water",
                  "Only rice with no side dish",
                ],
                1,
              ),
              "Ugali, beans and sukuma wiki",
              ["The meal has all food groups.", "Choose a balanced meal."],
            ),
            q1(
              "ag8a-kitchen-10",
              "foundation",
              "Why should food be cooked thoroughly?",
              mcq(
                [
                  "To make it taste only",
                  "To kill harmful micro-organisms",
                  "To remove all water",
                  "To make it cold",
                ],
                1,
              ),
              "To kill harmful micro-organisms",
              ["Heat reduces germs.", "Explain cooking."],
            ),
            q1(
              "ag8a-kitchen-11",
              "standard",
              "Arrange the daily kitchen cleaning steps: washing utensils, sweeping floor, washing hands, storing food.",
              mcq(
                [
                  "Storing food, washing hands, sweeping, washing utensils",
                  "Washing hands, sweeping floor, washing utensils, storing food",
                  "Washing utensils, storing food, sweeping, washing hands",
                  "Sweeping, storing food, washing hands, washing utensils",
                ],
                1,
              ),
              "Washing hands, sweeping floor, washing utensils, storing food",
              ["Clean as you go and finish with storage.", "Recall routine."],
            ),
            q1(
              "ag8a-kitchen-12",
              "standard",
              "What is the main risk of using the same cutting board for raw meat and vegetables?",
              mcq(
                [
                  "The vegetables become meat",
                  "Germs from raw meat can contaminate vegetables",
                  "The board becomes heavier",
                  "No risk at all",
                ],
                1,
              ),
              "Germs from raw meat can contaminate vegetables",
              ["Shared boards spread germs.", "Identify contamination."],
            ),
            q1(
              "ag8a-kitchen-13",
              "standard",
              "How can kitchen pests be controlled?",
              mcq(
                [
                  "Leave food uncovered",
                  "Cover food, clean spills and keep waste covered",
                  "Store food on the floor",
                  "Ignore flies",
                ],
                1,
              ),
              "Cover food, clean spills and keep waste covered",
              ["Cleanliness and covering deter pests.", "Choose pest control."],
            ),
            q1(
              "ag8a-kitchen-14",
              "standard",
              "Where should kitchen waste be disposed?",
              mcq(
                [
                  "In the cooking pot",
                  "In a covered bin emptied regularly",
                  "On the vegetables",
                  "In the drinking water",
                ],
                1,
              ),
              "In a covered bin emptied regularly",
              ["Covered waste prevents pests.", "Recall disposal."],
            ),
            q1(
              "ag8a-kitchen-15",
              "standard",
              "A meal has ugali and rice only. What is missing for balance?",
              mcq(
                [
                  "More energy foods only",
                  "Body-building and protective foods",
                  "Only water",
                  "Nothing is missing",
                ],
                1,
              ),
              "Body-building and protective foods",
              ["Add protein and vegetables.", "Identify missing groups."],
            ),
            q1(
              "ag8a-kitchen-16",
              "standard",
              "Why is portion size important in a balanced meal?",
              mcq(
                [
                  "Large portions always mean better nutrition",
                  "Right portions meet needs without wasting food",
                  "Small portions are always better",
                  "Portion size does not matter",
                ],
                1,
              ),
              "Right portions meet needs without wasting food",
              ["Portions should match needs.", "Explain portions."],
            ),
            q1(
              "ag8a-kitchen-17",
              "standard",
              "How should leftovers be handled?",
              mcq(
                [
                  "Left open on the table",
                  "Cooled, covered and stored or eaten soon",
                  "Mixed with raw waste",
                  "Thrown on the floor",
                ],
                1,
              ),
              "Cooled, covered and stored or eaten soon",
              ["Covered storage prevents spoilage.", "Recall leftovers."],
            ),
            q1(
              "ag8a-kitchen-18",
              "standard",
              "Why must utensils be washed after use?",
              mcq(
                [
                  "To make them shiny only",
                  "To remove food remains and germs",
                  "To cool them quickly",
                  "To change their colour",
                ],
                1,
              ),
              "To remove food remains and germs",
              ["Clean utensils prevent contamination.", "Explain washing."],
            ),
            q1(
              "ag8a-kitchen-19",
              "standard",
              "Which is part of a good daily kitchen routine?",
              mcq(
                [
                  "Leave spills until weekly cleaning",
                  "Wash hands, clean surfaces and store food safely each day",
                  "Keep doors open at night",
                  "Store raw and cooked food together",
                ],
                1,
              ),
              "Wash hands, clean surfaces and store food safely each day",
              ["Daily hygiene prevents problems.", "Choose routine."],
            ),
            q1(
              "ag8a-kitchen-20",
              "standard",
              "Why is a balanced meal important for health?",
              mcq(
                [
                  "It only fills the stomach",
                  "It supplies energy, protein and protective nutrients",
                  "It makes food expensive",
                  "It reduces the need for water",
                ],
                1,
              ),
              "It supplies energy, protein and protective nutrients",
              ["Balance supports health.", "Explain nutrition."],
            ),
            bq({
              key: "ag8a-kitchen-21",
              difficulty: "advanced",
              prompt:
                "Design a simple daily cleaning schedule for a school kitchen covering surfaces, utensils, waste and food storage.",
              answer: text([
                "wash hands and surfaces before and after cooking, wash utensils daily, cover and store food safely, empty covered waste bins regularly",
                "clean hands, surfaces, utensils, store food covered and empty waste regularly",
              ]),
              finalAnswer:
                "Clean hands, surfaces and utensils daily; cover food and empty waste bins",
              steps: [
                [
                  "Cleaning",
                  "Wash hands, surfaces and utensils regularly.",
                  "M1",
                ],
                [
                  "Storage and waste",
                  "Cover food safely and empty waste bins.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "ag8a-kitchen-22",
              difficulty: "advanced",
              prompt:
                "Several family members fell ill after eating a meal prepared with one knife for raw chicken and salad. Identify the contamination route and give three corrections.",
              answer: text([
                "the knife spread germs from raw chicken to salad; use separate knives and boards, wash hands and tools, and cook chicken thoroughly",
                "cross-contamination from raw chicken; separate tools and cook thoroughly",
              ]),
              finalAnswer:
                "Cross-contamination from raw chicken; separate tools, wash hands and cook thoroughly",
              steps: [
                ["Route", "Germs moved from raw chicken to salad.", "M1"],
                [
                  "Corrections",
                  "Separate tools, wash hands and cook thoroughly.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag8a-kitchen-23",
              "advanced",
              "A family eats ugali, beans and sukuma wiki every day but the beans are sometimes undercooked. Explain two health risks and one correction.",
              text([
                "undercooked beans may carry germs and cause stomach illness; cook beans fully until soft and hot",
                "germs and poor digestion; cook beans thoroughly",
              ]),
              "Undercooked beans can carry germs; cook them thoroughly",
              ["Cooking kills germs.", "Evaluate the risk."],
            ),
            bq({
              key: "ag8a-kitchen-24",
              difficulty: "advanced",
              prompt:
                "Plan a balanced lunch for a school family of four using local foods. Name one food from each group and one hygiene practice.",
              answer: text([
                "energy: ugali or rice; body-building: beans or eggs; protective: sukuma wiki or carrots; hygiene: wash hands and keep food covered",
                "ugali, beans and sukuma wiki plus clean covered preparation",
              ]),
              finalAnswer:
                "Ugali, beans and sukuma wiki prepared with clean covered hygiene",
              steps: [
                [
                  "Meal",
                  "Choose energy, body-building and protective foods.",
                  "M1",
                ],
                ["Hygiene", "Wash hands and keep food covered.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
