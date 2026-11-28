import {
  bq,
  flow,
  foodWeb,
  makeConcept,
  mcq,
  q1,
  ring,
  table,
  text,
} from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 7 Agriculture — expansion strand.
 * Covers new topics not in the seeded strands (soil conservation, water
 * harvesting, crop production, crop storage):
 *   Sub-strand 1: Livestock Production — feeds/nutrition; health, housing,
 *     breeding and farm records.
 *   Sub-strand 2: Poultry and Small Livestock — poultry production and
 *     management; rabbit and pig production.
 *   Sub-strand 3: Aquaculture and Beekeeping — fish farming; bee keeping and
 *     honey production.
 * Question keys are prefixed "ag7a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const feedTable = table(
  ["Feed type", "Examples", "Main role"],
  [
    ["Roughage", "Grass, hay, silage, crop residues", "Fibre and bulk of the diet"],
    ["Concentrates", "Maize bran, dairy meal, layers mash", "Energy and protein"],
    ["Succulents", "Napier grass, sweet potato vines, pasture", "Moisture and vitamins"],
    ["Supplements", "Mineral licks, salt, premixes", "Vitamins and minerals"],
  ],
  "Types of animal feed",
);

const feedCycle = ring(
  "The farm feed cycle",
  [
    ["Grow fodder", "Crops such as Napier grass and lucerne are grown for feed."],
    ["Feed the animals", "Animals eat fodder, concentrates and supplements."],
    ["Collect manure", "Droppings and urine become manure for the fields."],
    ["Fertilise crops", "Manure feeds the soil so more fodder grows."],
  ],
  {
    caption:
      "Livestock, crops and soil feed each other in a continuous cycle on the farm.",
    centre: "Farm cycle",
  },
);

const diseaseTable = table(
  ["Disease or problem", "Animal affected", "Main control measure"],
  [
    ["Anthrax", "Cattle, goats, sheep", "Vaccination and burning infected carcasses"],
    ["Foot-and-mouth disease", "Cattle, goats, pigs", "Vaccination and quarantine of sick animals"],
    ["Contagious bovine pleuropneumonia (CBPP)", "Cattle", "Vaccination and movement control"],
    ["Mastitis", "Dairy cows", "Clean milking, udder hygiene"],
    ["Ticks and external parasites", "All livestock", "Dipping and spraying"],
    ["Worms", "Cattle, goats, sheep, pigs", "Regular deworming"],
  ],
  "Common livestock diseases and their control",
);

const housingTable = table(
  ["Structure", "Animal kept", "Key features"],
  [
    ["Kraal", "Cattle, goats, sheep", "Fenced enclosure with a sheltered resting area"],
    ["Zero-grazing unit", "Dairy cattle", "Roofed pen, feeding and milking area"],
    ["Tethering post", "Goats, sheep, cattle", "Animal tied to a post with feed and water"],
    ["Poultry house", "Chickens, ducks", "Ventilated, dry floor with nesting boxes"],
    ["Rabbit hutch", "Rabbits", "Raised wire cages that stay clean"],
    ["Pigsty", "Pigs", "Wall or concrete floor and a wallowing area"],
  ],
  "Farm structures for keeping animals",
);

const breedingFlow = flow(
  "Steps in livestock breeding",
  [
    ["Select parents", "Choose healthy, productive animals with good records."],
    ["Mate or inseminate", "Let animals mate or use artificial insemination (AI)."],
    ["Pregnancy", "The cow carries a calf for about 9 months; goats and sheep about 5 months."],
    ["Birth and care", "Assist the birth if needed and care for the newborn."],
    ["Wean and sell", "Wean the young, keep good ones, sell the rest."],
  ],
  { caption: "Good breeding improves the quality of the herd over time." },
);

const poultryTable = table(
  ["Type", "Purpose", "Feed"],
  [
    ["Layers", "Egg production", "Layers mash with calcium"],
    ["Broilers", "Meat production", "Broiler starter and finisher mash"],
    ["Local / indigenous", "Eggs, meat and hardiness", "Kitchen waste, grains and greens"],
    ["Kienyeji improved", "Eggs and meat on little feed", "Grains plus small amounts of mash"],
  ],
  "Types of chicken kept in Kenya",
);

const chickenLife = ring(
  "Life cycle of a chicken",
  [
    ["Egg", "A hen lays an egg each day or almost every day."],
    ["Incubation", "The egg is kept warm for 21 days."],
    ["Chick", "A chick hatches and is kept warm with a brooder."],
    ["Grower then layer", "The chick grows, then begins laying eggs."],
  ],
  {
    caption: "The cycle repeats: eggs hatch into chicks that grow into layers.",
    centre: "Egg to layer",
  },
);

const smallLivestockTable = table(
  ["Animal", "Main products", "Housing"],
  [
    ["Rabbits", "Meat, manure", "Raised wire hutches"],
    ["Pigs", "Meat, manure", "Pigsty with wallowing area"],
    ["Guinea pigs", "Meat", "Small cages or pens"],
    ["Ducks", "Eggs, meat", "Sheltered pen near water"],
  ],
  "Small livestock kept on Kenyan farms",
);

const rabbitFlow = flow(
  "Rabbit production steps",
  [
    ["Select breeding stock", "Choose healthy, fast-growing rabbits."],
    ["Mate the pair", "Keep the buck and doe together briefly."],
    ["Kindling", "After about a month the doe gives birth to kits."],
    ["Wean the kits", "Separate kits at about 6-8 weeks."],
    ["Feed and sell", "Grow rabbits on pellets, hay and greens; sell for meat."],
  ],
  { caption: "Rabbits multiply quickly, so a small investment grows fast." },
);

const fishTable = table(
  ["Species", "Feeding", "Harvest after"],
  [
    ["Nile tilapia", "Pellets, kitchen waste, plankton", "5-8 months"],
    ["African catfish", "Pellets, earthworms, waste", "4-6 months"],
    ["Common carp", "Pellets and natural food", "8-12 months"],
    ["Lungfish", "Pellets and animal matter", "6-9 months"],
  ],
  "Fish commonly farmed in Kenya",
);

const pondWeb = foodWeb(
  [
    ["det", "Detritus and manure", 1, 0.15],
    ["phy", "Phytoplankton", 1, 0.45],
    ["zoo", "Zooplankton", 2, 0.6],
    ["sm", "Small fish", 3, 0.8],
    ["lg", "Large fish", 4, 0.92],
    ["bird", "Fish-eating birds", 5, 0.7],
  ],
  [
    "det>phy",
    "phy>zoo",
    "zoo>sm",
    "sm>lg",
    "sm>bird",
    "det>sm",
  ],
  "A simple food chain in a fish pond",
);

const pondFlow = flow(
  "Steps in setting up a fish pond",
  [
    ["Choose the site", "Flat land near a reliable water source with clay soil."],
    ["Dig and shape the pond", "Excavate the pond with an inlet, outlet and a deep end."],
    ["Fill with water", "Let water settle and check it is clean."],
    ["Fertilise the pond", "Add manure or fertiliser so plankton grows for fish food."],
    ["Stock and manage", "Introduce fingerlings and feed, monitor and protect them."],
    ["Harvest and sell", "Harvest when fish are big enough and sell to buyers."],
  ],
  { caption: "A well-built pond gives fish for food and income for years." },
);

const beeTable = table(
  ["Cast member", "Number", "Main job"],
  [
    ["Queen", "One per colony", "Lays all the eggs"],
    ["Workers", "Thousands", "Collect nectar, make honey, feed young, defend hive"],
    ["Drones", "A few hundred", "Mate with a new queen"],
  ],
  "Members of a bee colony",
);

const beeLife = ring(
  "Life cycle of a honeybee",
  [
    ["Egg", "The queen lays eggs in the cells of the comb."],
    ["Larva", "The egg hatches into a larva that workers feed."],
    ["Pupa", "The larva is sealed in its cell and changes form."],
    ["Adult", "A worker, drone or queen bee emerges."],
  ],
  {
    caption: "Every bee starts as an egg and becomes an adult worker, drone or queen.",
    centre: "Bee life cycle",
  },
);

const apiaryFlow = flow(
  "Stages in bee keeping",
  [
    ["Site the apiary", "Place hives in a quiet, sheltered spot with water and flowers nearby."],
    ["Set up hives", "Install top-bar or Langstroth hives and attract a colony."],
    ["Manage the colony", "Inspect regularly, feed in drought and control pests."],
    ["Harvest honey", "Smoke the bees, remove ripe combs and extract the honey."],
    ["Process and sell", "Filter, pack and sell honey, wax and other products."],
  ],
  { caption: "Beekeeping gives honey, wax and propolis plus free pollination." },
);

/* ------------------------------------------------------------------ */
/* Strand: Animal Production and Farm Enterprises                      */
/* ------------------------------------------------------------------ */

export const agriculture7ExpandA: StrandSeed = {
  slug: "animal-production-and-farm-enterprises",
  title: "Animal Production and Farm Enterprises",
  subStrands: [
    {
      slug: "livestock-production",
      title: "Livestock Production",
      description:
        "Feed, house, breed and care for cattle, goats, sheep and pigs for milk, meat and manure.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "feeding-and-nutrition-of-livestock",
          title: "Feeding and nutrition of livestock",
          summary:
            "Classify animal feeds, explain the feeding needs of ruminants and non-ruminants, and describe good feeding and storage practices.",
          lesson: {
            objectives: [
              "Classify feeds into roughage, concentrates, succulents and supplements",
              "Explain the feeding needs of ruminants and non-ruminants",
              "Describe feeding practices, water supply and feed storage",
            ],
            explanation: [
              "Animals need a balanced diet to grow, reproduce and produce milk, meat or eggs. Their food must supply energy, protein, fats, vitamins, minerals and water. A shortage of any one nutrient lowers production and makes animals sickly.",
              "Feeds are grouped into four types. Roughage is fibrous feed such as grass, hay, silage and crop residues — it fills the stomach and keeps the gut working. Concentrates such as maize bran, dairy meal and layers mash are rich in energy and protein for growth and production. Succulents like Napier grass and sweet potato vines are juicy and supply moisture and vitamins. Supplements such as mineral licks and salt supply minerals that feeds alone may lack.",
              "Ruminants — cattle, goats and sheep — have a stomach with four chambers and chew cud. They can live on grass and other roughage but still need concentrates when they are growing, pregnant or milking. Non-ruminants such as pigs, poultry and rabbits have a simple stomach and must be fed concentrates plus greens and kitchen waste.",
              "Water is the most important feed of all — animals drink several times more water than feed. Clean troughs, feeding at regular times, not overfeeding and storing feed in a dry, clean, raised place prevent waste and disease. Farmers save money by growing their own fodder such as Napier grass and lucerne.",
            ],
            keyFacts: [
              {
                title: "Roughage",
                statement:
                  "Fibrous feeds such as grass, hay, silage and crop residues that form the bulk of the diet.",
              },
              {
                title: "Concentrates",
                statement:
                  "Energy- and protein-rich feeds such as maize bran, dairy meal and layers mash.",
              },
              {
                title: "Ruminants",
                statement:
                  "Cattle, goats and sheep have four-chambered stomachs and chew cud.",
              },
              {
                title: "Water",
                statement:
                  "Animals need fresh clean water at all times; it is the most important nutrient.",
              },
            ],
            workedExample: {
              problem:
                "A dairy farmer in Uasin Gishu keeps a milking cow. Suggest a balanced daily feeding plan and explain each part.",
              steps: [
                "Give plenty of roughage — hay or Napier grass — as the bulk of the diet.",
                "Add concentrates such as dairy meal for milk production.",
                "Provide a mineral lick and fresh water all day.",
              ],
              answer:
                "Roughage (hay/Napier) plus dairy meal concentrate, a mineral lick and plenty of clean water",
            },
            commonMistakes: [
              "Feeding only concentrates — animals still need roughage for a healthy gut",
              "Forgetting water — an animal can survive days without feed but not without water",
              "Storing feed on the floor in damp conditions — mould and pests destroy it",
            ],
            realLifeLink:
              "Kenyan dairy farmers in the Rift Valley grow Napier grass (Bana grass) and lucerne in small plots to cut feed costs and keep zero-grazed cows healthy.",
            diagrams: [feedTable, feedCycle],
          },
          principles: [
            {
              kind: "definition",
              title: "Roughage",
              statement:
                "Fibrous feed such as grass, hay and silage that forms the bulk of an animal's diet.",
            },
            {
              kind: "definition",
              title: "Concentrate",
              statement:
                "A feed rich in energy and protein, such as maize bran or dairy meal.",
            },
            {
              kind: "principle",
              title: "Balance",
              statement:
                "Animals need a mix of roughage, concentrates, succulents and supplements plus water.",
            },
            {
              kind: "principle",
              title: "Storage",
              statement:
                "Feed must be kept dry, clean and off the ground to prevent mould and pests.",
            },
          ],
          questions: [
            q1(
              "ag7a-feed-01",
              "foundation",
              "Roughage is best defined as:",
              mcq(
                [
                  "Feeds rich in energy and protein such as dairy meal",
                  "Fibrous feeds such as grass, hay and crop residues",
                  "Minerals added to feed such as salt licks",
                  "Feeds given only to young animals",
                ],
                1,
              ),
              "Fibrous feeds such as grass, hay and crop residues",
              ["Roughage is high-fibre feed.", "Recall the definition of roughage."],
            ),
            q1(
              "ag7a-feed-02",
              "foundation",
              "Which of the following is a ruminant?",
              mcq(
                ["Pig", "Chicken", "Goat", "Rabbit"],
                2,
              ),
              "Goat",
              ["Goats have four-chambered stomachs.", "Classify ruminants."],
            ),
            q1(
              "ag7a-feed-03",
              "foundation",
              "Name two examples of roughage.",
              text([
                "grass and hay",
                "hay and silage",
                "napier grass and crop residues",
                "grass and napier grass",
              ]),
              "Any two of: grass, hay, silage, crop residues, Napier grass",
              ["Roughage is fibrous feed.", "Give two examples of roughage."],
            ),
            q1(
              "ag7a-feed-04",
              "foundation",
              "Concentrates are feeds that are:",
              mcq(
                [
                  "Rich in fibre",
                  "Rich in energy and protein",
                  "Very wet and juicy",
                  "Only for baby animals",
                ],
                1,
              ),
              "Rich in energy and protein",
              ["Concentrates are energy and protein rich.", "Recall concentrates."],
            ),
            q1(
              "ag7a-feed-05",
              "foundation",
              "Why must livestock always have fresh clean water?",
              mcq(
                [
                  "It makes their milk taste sweet",
                  "Water is the most important nutrient and animals drink several times more water than feed",
                  "It replaces the need for feed",
                  "It is only needed in the dry season",
                ],
                1,
              ),
              "Water is the most important nutrient and animals drink several times more water than feed",
              ["Water is essential for life.", "Explain the role of water."],
            ),
            q1(
              "ag7a-feed-06",
              "foundation",
              "Which of the following is a feed supplement?",
              mcq(
                ["Hay", "Maize bran", "Mineral lick", "Sweet potato vines"],
                2,
              ),
              "Mineral lick",
              ["Mineral licks supply minerals.", "Identify a supplement."],
            ),
            q1(
              "ag7a-feed-07",
              "foundation",
              "Silage is:",
              mcq(
                [
                  "Sun-dried grass",
                  "Fermented, stored fodder such as maize stalks",
                  "A type of concentrate",
                  "Animal droppings used as feed",
                ],
                1,
              ),
              "Fermented, stored fodder such as maize stalks",
              ["Silage is fermented fodder.", "Define silage."],
            ),
            q1(
              "ag7a-feed-08",
              "foundation",
              "Which feed is best suited for laying hens?",
              mcq(
                ["Broiler finisher mash", "Layers mash", "Cattle dairy meal", "Fish pellets"],
                1,
              ),
              "Layers mash",
              ["Layers mash is made for egg production.", "Match feed to animal."],
            ),
            q1(
              "ag7a-feed-09",
              "foundation",
              "What is a balanced ration?",
              text([
                "a mixture of feeds giving all the nutrients an animal needs",
                "a feed mix containing roughage, concentrates, succulents and supplements in the right amounts",
              ]),
              "A mixture of feeds that supplies all the nutrients an animal needs",
              ["A ration must meet all nutrient needs.", "Define balanced ration."],
            ),
            q1(
              "ag7a-feed-10",
              "standard",
              "Explain why ruminants need plenty of roughage in their diet.",
              text([
                "roughage provides fibre that fills the rumen, keeps the gut healthy and is needed for the animal to chew cud",
                "ruminants digest grass and fibre well; roughage keeps their stomachs healthy and helps them chew cud",
              ]),
              "Roughage supplies fibre that fills the rumen, keeps digestion healthy and supports cud chewing",
              [
                "Roughage is fibrous.",
                "Link fibre to rumen health and cud chewing.",
              ],
            ),
            bq({
              key: "ag7a-feed-11",
              difficulty: "standard",
              prompt:
                "Name three types of animal feed and give one example of each.",
              answer: text([
                "roughage — grass; concentrate — maize bran; supplement — mineral lick",
                "roughage — hay; concentrate — dairy meal; succulent — napier grass",
              ]),
              finalAnswer:
                "Any three: roughage (grass/hay), concentrate (maize bran/dairy meal), succulent (Napier grass), supplement (mineral lick)",
              steps: [
                ["Name the first feed type with an example.", "Identify a correct type and example.", "A1"],
                ["Name a second feed type with an example.", "Identify a correct type and example.", "A1"],
                ["Name a third feed type with an example.", "Identify a correct type and example.", "A1"],
              ],
              notes: ["Accept any three correct feed types with matching examples."],
            }),
            q1(
              "ag7a-feed-12",
              "standard",
              "What is the best feed for a dairy cow that is in milk?",
              mcq(
                [
                  "Only dry maize stalks",
                  "A mix of roughage (hay or Napier) and dairy meal concentrate",
                  "Only kitchen waste",
                  "Only mineral lick",
                ],
                1,
              ),
              "A mix of roughage (hay or Napier) and dairy meal concentrate",
              ["Milking cows need roughage plus concentrates.", "Choose a balanced feed."],
            ),
            q1(
              "ag7a-feed-13",
              "standard",
              "Explain why animal feed should be stored in a dry, clean place.",
              text([
                "damp storage causes mould, and dirty storage attracts pests such as weevils and rats, both of which destroy the feed",
                "moisture encourages mould growth and pests; clean dry storage keeps feed safe to eat",
              ]),
              "Moisture causes mould and pests, which destroy feed; dry clean storage keeps it safe",
              ["State the risks of damp dirty storage.", "Explain mould and pests."],
            ),
            q1(
              "ag7a-feed-14",
              "standard",
              "A goat is thin even though it is fed plenty of maize. What is most likely missing from its diet?",
              mcq(
                [
                  "More maize",
                  "Roughage such as grass or hay",
                  "More water",
                  "Salt only",
                ],
                1,
              ),
              "Roughage such as grass or hay",
              ["A goat needs fibre-rich roughage.", "Diagnose the missing feed type."],
            ),
            q1(
              "ag7a-feed-15",
              "standard",
              "Explain what can happen if an animal is fed only concentrates and no roughage.",
              text([
                "the gut lacks fibre, digestion is upset, the animal may get acidosis or bloat, and it will not chew cud properly",
                "feeding only concentrates causes digestive problems such as bloat and acidosis because the gut needs fibre",
              ]),
              "The gut lacks fibre, causing digestive problems such as bloat and acidosis",
              ["Roughage is needed for fibre.", "Explain the problem of concentrate-only feeding."],
            ),
            bq({
              key: "ag7a-feed-16",
              difficulty: "standard",
              prompt:
                "A farmer keeps 20 layers. Suggest two feeds she should give them and explain the role of each.",
              answer: text([
                "layers mash — provides energy, protein and calcium for eggs; grit — helps grind food in the gizzard",
                "layers mash for egg production and kitchen waste or greens for extra nutrients",
              ]),
              finalAnswer:
                "Layers mash (energy, protein, calcium) plus greens or grit for digestion",
              steps: [
                ["Name a suitable concentrate for layers.", "Choose layers mash.", "A1"],
                ["Name a second feed and explain its role.", "Give greens, grit or waste with its role.", "A1"],
              ],
              notes: ["Accept layers mash plus greens, kitchen waste or grit."],
            }),
            q1(
              "ag7a-feed-17",
              "standard",
              "The best water for livestock is:",
              mcq(
                [
                  "Dirty pond water",
                  "Fresh, clean water that is changed or topped up regularly",
                  "Salt water",
                  "Water mixed with feed",
                ],
                1,
              ),
              "Fresh, clean water that is changed or topped up regularly",
              ["Clean water prevents disease.", "Choose clean water."],
            ),
            q1(
              "ag7a-feed-18",
              "standard",
              "Why do farmers grow Napier grass and lucerne on their farms?",
              text([
                "they are high-yielding fodder crops that feed livestock cheaply and can also be sold or used for erosion control",
                "napier grass and lucerne are grown as fodder to feed animals and reduce feed costs",
              ]),
              "They are high-yielding fodder crops that feed livestock and reduce feed costs",
              ["Identify fodder crops.", "Explain why farmers grow them."],
            ),
            q1(
              "ag7a-feed-19",
              "standard",
              "Which of the following is a succulent feed?",
              mcq(
                ["Dry maize stalks", "Napier grass and sweet potato vines", "Cereal grains only", "Salt block"],
                1,
              ),
              "Napier grass and sweet potato vines",
              ["Succulents are juicy green feeds.", "Identify a succulent."],
            ),
            q1(
              "ag7a-feed-20",
              "standard",
              "What is the main problem with feeding animals in heavy rain or leaving feed uncovered?",
              mcq(
                [
                  "The animals eat faster",
                  "The feed gets wet, moulds and is wasted, attracting pests",
                  "The animals drink too much",
                  "Nothing — rain improves the feed",
                ],
                1,
              ),
              "The feed gets wet, moulds and is wasted, attracting pests",
              ["Wet feed moulds and attracts pests.", "Identify the problem."],
            ),
            q1(
              "ag7a-feed-21",
              "advanced",
              "Why do farmers provide mineral licks or salt to livestock even when they eat plenty of grass and concentrates?",
              text([
                "grass and concentrates may lack minerals such as calcium and phosphorus, which are needed for strong bones, milk and growth",
                "mineral licks supply minerals missing from other feeds, preventing deficiency diseases",
              ]),
              "They supply minerals (like calcium and phosphorus) missing from other feeds",
              ["Identify missing minerals.", "Explain deficiency risk."],
            ),
            bq({
              key: "ag7a-feed-22",
              difficulty: "advanced",
              prompt:
                "A farmer feeds a dairy cow 10 kg of hay and 3 kg of dairy meal each day, but gives no mineral lick and lets the water trough run dry by midday. Identify two problems and suggest corrections.",
              answer: text([
                "no mineral supplement — provide a mineral lick for minerals; no water in the afternoon — keep fresh water available all day",
                "missing minerals and water; add a mineral lick and ensure water is always available",
              ]),
              finalAnswer:
                "Add a mineral lick and keep fresh water available at all times",
              steps: [
                ["Identify the missing mineral supplement.", "Spot the lack of minerals.", "A1"],
                ["Identify the water problem and its correction.", "Spot no afternoon water; keep water available.", "A1"],
              ],
              notes: ["Accept either order of the two problems."],
            }),
            q1(
              "ag7a-feed-23",
              "advanced",
              "A farmer wants to cut feed costs without lowering milk production. Which strategy is most sensible?",
              mcq(
                [
                  "Stop feeding concentrates completely",
                  "Grow his own Napier grass and lucerne and keep the same balanced ration",
                  "Feed the cow only kitchen waste",
                  "Let the cow graze on bare, eroded land",
                ],
                1,
              ),
              "Grow his own Napier grass and lucerne and keep the same balanced ration",
              ["Home-grown fodder cuts costs while keeping nutrition balanced.", "Evaluate the options."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "livestock-health-housing-and-breeding",
          title: "Livestock health, housing and breeding",
          summary:
            "Prevent and control animal diseases, provide suitable housing, and manage breeding and farm records.",
          lesson: {
            objectives: [
              "Name common livestock diseases and their control measures",
              "Describe the features of good animal housing",
              "Explain breeding practices and the importance of records",
            ],
            explanation: [
              "Healthy animals produce more milk, meat and eggs and live longer. Farmers prevent disease by vaccinating animals, deworming them regularly, dipping or spraying to control ticks, quarantining new or sick animals, and keeping housing clean and dry. When an animal does fall sick, a vet or animal health assistant should be called.",
              "Common diseases include anthrax, foot-and-mouth disease and contagious bovine pleuropneumonia in cattle and small stock, mastitis in dairy cows, and worms and ticks in all livestock. Vaccination protects animals before disease strikes; clean housing, good feeding and prompt treatment stop diseases from spreading.",
              "Good housing protects animals from rain, sun, wind and predators. A kraal is a fenced enclosure for cattle, goats and sheep with a sheltered resting area. A zero-grazing unit is a roofed pen for dairy cattle where feed and water are brought to the animal. Housing must be dry, ventilated, cleanable and large enough for the animals to move.",
              "Breeding improves the herd. Farmers select healthy, productive parents, mate them or use artificial insemination (AI), and care for the newborn. Cows carry calves for about 9 months; goats and sheep about 5 months. Keeping records of births, deaths, milk yield and treatments helps the farmer make good decisions and sell healthy animals.",
            ],
            keyFacts: [
              {
                title: "Disease control",
                statement:
                  "Vaccination, deworming, dipping, quarantine and clean housing prevent disease.",
              },
              {
                title: "Kraal",
                statement:
                  "A fenced enclosure with a shelter for cattle, goats and sheep.",
              },
              {
                title: "Zero-grazing unit",
                statement:
                  "A roofed pen where dairy cattle are fed and milked without grazing.",
              },
              {
                title: "Gestation",
                statement:
                  "Cows carry calves about 9 months; goats and sheep about 5 months.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's goats keep getting thin and have diarrhoea. Suggest three steps to investigate and control the problem.",
              steps: [
                "Check feeding — is the ration balanced with roughage and water?",
                "Deworm the goats and check for ticks and other parasites.",
                "Call a vet or animal health assistant if illness continues.",
              ],
              answer:
                "Check feed and water, deworm and control parasites, and call a vet if needed",
            },
            commonMistakes: [
              "Waiting until animals are very sick before treating them — prevention is cheaper",
              "Keeping sick and healthy animals together — diseases spread quickly",
              "Not keeping records — without records the farmer cannot track health or production",
            ],
            realLifeLink:
              "Kenya's livestock extension officers and animal health assistants visit farms to vaccinate cattle against foot-and-mouth disease and train farmers on zero-grazing dairy units.",
            diagrams: [diseaseTable, housingTable, breedingFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Prevention",
              statement:
                "Vaccination, deworming and clean housing prevent disease better than treatment.",
            },
            {
              kind: "property",
              title: "Housing",
              statement:
                "Good housing is dry, ventilated, cleanable and protects animals from weather and predators.",
            },
            {
              kind: "principle",
              title: "Selection",
              statement:
                "Breeding from healthy, productive parents improves the herd over generations.",
            },
            {
              kind: "principle",
              title: "Records",
              statement:
                "Records of health, breeding and production help the farmer manage the enterprise.",
            },
          ],
          questions: [
            q1(
              "ag7a-health-01",
              "foundation",
              "Which of the following is a common cattle disease in Kenya?",
              mcq(
                ["Malaria", "Foot-and-mouth disease", "Typhoid", "Dengue fever"],
                1,
              ),
              "Foot-and-mouth disease",
              ["FMD affects cloven-hoofed animals.", "Recall livestock diseases."],
            ),
            q1(
              "ag7a-health-02",
              "foundation",
              "Vaccination protects animals by:",
              mcq(
                [
                  "Killing all the parasites instantly",
                  "Preparing the animal's body to fight a specific disease",
                  "Making the animal stronger than the farmer",
                  "Replacing the need for feed",
                ],
                1,
              ),
              "Preparing the animal's body to fight a specific disease",
              ["Vaccines build immunity.", "Explain vaccination."],
            ),
            q1(
              "ag7a-health-03",
              "foundation",
              "What is mastitis?",
              text([
                "an infection of the udder in dairy animals that reduces milk yield",
                "a disease of the udder causing swelling, pain and less milk",
              ]),
              "An infection of the udder in dairy animals that reduces milk yield",
              ["Mastitis affects the udder.", "Define mastitis."],
            ),
            q1(
              "ag7a-health-04",
              "foundation",
              "Which structure is best for keeping dairy cattle that cannot graze?",
              mcq(
                ["Open field", "Zero-grazing unit", "Fish pond", "Bee hive"],
                1,
              ),
              "Zero-grazing unit",
              ["Zero-grazing units house cattle without grazing.", "Match structure to animal."],
            ),
            q1(
              "ag7a-health-05",
              "foundation",
              "How long does a cow normally carry a calf?",
              mcq(
                ["About 3 months", "About 5 months", "About 9 months", "About 12 months"],
                2,
              ),
              "About 9 months",
              ["Cow gestation is about 9 months.", "Recall gestation period."],
            ),
            q1(
              "ag7a-health-06",
              "foundation",
              "What is a kraal?",
              text([
                "a fenced enclosure with a shelter for keeping cattle, goats or sheep",
                "a raised wire cage for keeping rabbits",
              ]),
              "A fenced enclosure with a shelter for keeping livestock",
              ["A kraal holds cattle, goats or sheep.", "Define kraal."],
            ),
            q1(
              "ag7a-health-07",
              "foundation",
              "Which parasite is controlled by dipping or spraying animals?",
              mcq(
                ["Tapeworm only", "Ticks and external parasites", "Only bacteria", "Fungi"],
                1,
              ),
              "Ticks and external parasites",
              ["Dipping controls ticks.", "Match control to parasite."],
            ),
            q1(
              "ag7a-health-08",
              "foundation",
              "What should be done with a new animal before adding it to the herd?",
              mcq(
                [
                  "Put it straight into the kraal",
                  "Quarantine and check it for disease",
                  "Feed it only concentrates",
                  "Sell it immediately",
                ],
                1,
              ),
              "Quarantine and check it for disease",
              ["New animals may carry disease.", "Recall quarantine."],
            ),
            q1(
              "ag7a-health-09",
              "foundation",
              "Which of these is a good feature of animal housing?",
              mcq(
                [
                  "It is damp and dark",
                  "It is dry, ventilated and easy to clean",
                  "It is shared with wild animals",
                  "It has no floor",
                ],
                1,
              ),
              "It is dry, ventilated and easy to clean",
              ["Good housing is dry and clean.", "Identify good housing."],
            ),
            q1(
              "ag7a-health-10",
              "standard",
              "Explain why a farmer should quarantine a new or sick animal.",
              text([
                "quarantine keeps the animal apart so any disease it carries cannot spread to the healthy herd",
                "isolating sick or new animals prevents the spread of disease to other animals",
              ]),
              "It prevents disease from spreading to the healthy herd",
              ["Quarantine isolates animals.", "Explain the purpose."],
            ),
            q1(
              "ag7a-health-11",
              "standard",
              "Name two ways a farmer can prevent worms in goats.",
              text([
                "regular deworming and clean feeding and watering areas",
                "deworming regularly and keeping housing clean",
              ]),
              "Regular deworming and clean housing or feeding areas",
              ["Worms are controlled by deworming and hygiene.", "Give two control methods."],
            ),
            q1(
              "ag7a-health-12",
              "standard",
              "Why should milking be done with clean hands and a clean udder?",
              text([
                "dirty hands and udders introduce bacteria that cause mastitis and spoil the milk",
                "cleanliness prevents mastitis and keeps the milk safe to drink and sell",
              ]),
              "Cleanliness prevents mastitis and keeps milk safe",
              ["Dirty milking spreads bacteria.", "Explain hygiene in milking."],
            ),
            q1(
              "ag7a-health-13",
              "standard",
              "Describe two features a good kraal should have.",
              text([
                "a strong fence to keep animals in and predators out, and a sheltered dry resting area",
                "secure fencing and a clean dry shelter with space for the animals",
              ]),
              "Strong fencing and a clean, dry sheltered area",
              ["A kraal needs security and shelter.", "List two features."],
            ),
            q1(
              "ag7a-health-14",
              "standard",
              "What is artificial insemination (AI)?",
              text([
                "introducing semen from a selected male into a female's reproductive tract without natural mating",
                "a breeding method where semen is collected from a good bull and used to inseminate cows",
              ]),
              "Introducing semen from a selected male into the female without natural mating",
              ["AI is semen collection and introduction.", "Define AI."],
            ),
            bq({
              key: "ag7a-health-15",
              difficulty: "standard",
              prompt:
                "List three records a livestock farmer should keep and state the benefit of each.",
              answer: text([
                "health records — show which animals were treated or vaccinated; breeding records — show which animals produced offspring and when; production records — show milk or growth performance",
                "health records for treatment history; breeding records for births; production records for yields",
              ]),
              finalAnswer:
                "Health records (treatment history), breeding records (births) and production records (milk/weight yields)",
              steps: [
                ["Name a health or treatment record and its benefit.", "Correct record plus benefit.", "A1"],
                ["Name a breeding record and its benefit.", "Correct record plus benefit.", "A1"],
                ["Name a production record and its benefit.", "Correct record plus benefit.", "A1"],
              ],
              notes: ["Accept any three sensible records with benefits."],
            }),
            q1(
              "ag7a-health-16",
              "standard",
              "Why do farmers select breeding animals carefully?",
              mcq(
                [
                  "To make the animals look nicer",
                  "To pass on good traits like high milk yield and disease resistance",
                  "To sell them at a lower price",
                  "To make them eat less",
                ],
                1,
              ),
              "To pass on good traits like high milk yield and disease resistance",
              ["Selection improves the herd.", "Explain selection."],
            ),
            q1(
              "ag7a-health-17",
              "standard",
              "Which is the correct order of livestock breeding?",
              mcq(
                [
                  "Birth — mate — pregnancy — select",
                  "Select parents — mate — pregnancy — birth — wean",
                  "Wean — select — birth — mate",
                  "Mate — wean — select — birth",
                ],
                1,
              ),
              "Select parents — mate — pregnancy — birth — wean",
              ["Breeding runs from selection to weaning.", "Order the stages."],
            ),
            q1(
              "ag7a-health-18",
              "standard",
              "A cow is limping and has swellings on her legs. What should the farmer first suspect and do?",
              text([
                "ticks or foot rot; dip or spray the animal and keep the kraal clean, and call a vet if it worsens",
                "external parasites or foot disease; treat with dipping/spraying and improve hygiene",
              ]),
              "Ticks or foot disease; dip/spray and improve hygiene, call a vet if needed",
              ["Identify likely cause.", "Give treatment steps."],
            ),
            q1(
              "ag7a-health-19",
              "standard",
              "Why should sick animals be kept apart from healthy ones?",
              mcq(
                [
                  "So they can eat different feed",
                  "To prevent the disease spreading to the healthy herd",
                  "So they can be sold faster",
                  "Because they need more space to sleep",
                ],
                1,
              ),
              "To prevent the disease spreading to the healthy herd",
              ["Separation stops disease spread.", "Explain isolation."],
            ),
            q1(
              "ag7a-health-20",
              "standard",
              "What is the main reason for deworming livestock regularly?",
              mcq(
                [
                  "To make their hair grow",
                  "To kill internal parasites that steal nutrients and cause illness",
                  "To improve the taste of milk",
                  "To help them grow taller",
                ],
                1,
              ),
              "To kill internal parasites that steal nutrients and cause illness",
              ["Worms steal nutrients.", "Explain deworming."],
            ),
            q1(
              "ag7a-health-21",
              "advanced",
              "A farmer notices several goats died suddenly after showing no signs of illness, and one had blood at the nose. Which disease is most likely and what should be done?",
              text([
                "anthrax — a highly infectious bacterial disease; stop selling or moving animals, burn or bury carcasses safely, call a vet, and vaccinate the remaining herd",
                "anthrax likely; isolate the farm, dispose of carcasses safely and vaccinate after vet confirmation",
              ]),
              "Anthrax; isolate, safely dispose of carcasses and vaccinate the herd after vet confirmation",
              ["Sudden death with bleeding suggests anthrax.", "Give control steps."],
            ),
            bq({
              key: "ag7a-health-22",
              difficulty: "advanced",
              prompt:
                "Explain how a farmer can use farm records to decide which animals to keep for breeding and which to sell.",
              answer: text([
                "compare records of milk yield, growth and disease history; keep the best-performing healthy animals as breeding stock and sell poor performers or carriers of disease",
                "use production and health records to select high-yielding healthy animals for breeding and sell the rest",
              ]),
              finalAnswer:
                "Use production and health records to keep the best animals for breeding and sell the poor performers",
              steps: [
                ["State that records show performance.", "Link records to performance.", "M1"],
                ["Keep high performers and sell low performers.", "Apply selection logic.", "A1"],
              ],
            }),
            q1(
              "ag7a-health-23",
              "advanced",
              "A zero-grazing dairy unit is always damp, smelly and the cows have skin sores. Which single change would most improve animal health?",
              mcq(
                [
                  "Feed the cows more concentrates",
                  "Improve drainage, ventilation and cleaning of the unit",
                  "Keep more cows in the same space",
                  "Remove the roof to let rain in",
                ],
                1,
              ),
              "Improve drainage, ventilation and cleaning of the unit",
              ["Damp dirty housing causes disease.", "Choose the housing fix."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "poultry-and-small-livestock",
      title: "Poultry and Small Livestock",
      description:
        "Raise chickens, rabbits and pigs for eggs, meat and manure using suitable housing and feeding.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "poultry-production-and-management",
          title: "Poultry production and management",
          summary:
            "Raise layers, broilers and local chickens; manage poultry housing, feeding and common diseases.",
          lesson: {
            objectives: [
              "Distinguish layers, broilers and local chickens",
              "Describe good poultry housing and feeding",
              "Identify common poultry diseases and their control",
            ],
            explanation: [
              "Poultry farming is one of the fastest-growing livestock enterprises in Kenya because chickens need little space and start producing quickly. The main types are layers kept for eggs, broilers kept for meat, and local or improved kienyeji chickens that are hardy and give both eggs and meat.",
              "Different types need different feeds. Layers need layers mash rich in calcium to form strong eggshells. Broilers need starter mash when young and finisher mash as they grow for meat. Local chickens can live on grains, kitchen waste and greens with small supplements. All poultry need grit to grind food in the gizzard and fresh water at all times.",
              "A good poultry house is dry, ventilated, predator-proof and easy to clean. It has nesting boxes for layers, perches for roosting at night, a brooder lamp for chicks, and deep litter or a raised floor that is changed regularly to prevent disease and parasites.",
              "Common diseases include Newcastle disease, which can kill many birds, coccidiosis which causes bloody droppings, and fowl pox. Control is by vaccination on a schedule, keeping the house clean and dry, not overcrowding birds, and separating sick birds. Eggs should be collected daily and stored in a clean, cool place.",
            ],
            keyFacts: [
              {
                title: "Layers",
                statement:
                  "Chickens kept for eggs; fed layers mash rich in calcium.",
              },
              {
                title: "Broilers",
                statement:
                  "Chickens kept for meat; fed starter and finisher mash.",
              },
              {
                title: "Poultry house",
                statement:
                  "Must be dry, ventilated, predator-proof and easy to clean.",
              },
              {
                title: "Newcastle disease",
                statement:
                  "A deadly poultry disease controlled mainly by vaccination.",
              },
            ],
            workedExample: {
              problem:
                "A family wants to keep 20 chickens for eggs and income. Recommend a type of chicken, housing features and feeding plan.",
              steps: [
                "Choose layers for egg production.",
                "Provide a dry, ventilated house with nesting boxes.",
                "Feed layers mash plus greens and grit, with clean water daily.",
              ],
              answer:
                "Keep layers in a dry ventilated house with nesting boxes, fed layers mash and greens",
            },
            commonMistakes: [
              "Overcrowding birds — disease spreads fast in crowded, dirty houses",
              "Feeding layers with broiler mash — eggs will be weak or soft-shelled",
              "Letting water and feed run out — chickens stop laying and may die",
            ],
            realLifeLink:
              "Kenya's informal poultry sector — 'kienyeji' chickens kept behind many homes — supplies most of the eggs and chicken meat eaten in towns and rural areas.",
            diagrams: [poultryTable, chickenLife],
          },
          principles: [
            {
              kind: "definition",
              title: "Layers",
              statement:
                "Chickens bred and fed for high egg production.",
            },
            {
              kind: "definition",
              title: "Broilers",
              statement:
                "Chickens bred and fed for fast meat production.",
            },
            {
              kind: "principle",
              title: "Housing",
              statement:
                "Poultry houses must be dry, ventilated, cleanable and predator-proof.",
            },
            {
              kind: "principle",
              title: "Disease control",
              statement:
                "Vaccination, cleanliness and avoiding overcrowding control poultry disease.",
            },
          ],
          questions: [
            q1(
              "ag7a-poultry-01",
              "foundation",
              "Which chickens are kept mainly for eggs?",
              mcq(
                ["Broilers", "Layers", "Ducks only", "Turkeys only"],
                1,
              ),
              "Layers",
              ["Layers are bred for eggs.", "Classify poultry types."],
            ),
            q1(
              "ag7a-poultry-02",
              "foundation",
              "What is the main feed for laying hens?",
              mcq(
                ["Broiler finisher mash", "Layers mash", "Fish pellets", "Only grass"],
                1,
              ),
              "Layers mash",
              ["Layers mash is formulated for egg production.", "Match feed to type."],
            ),
            q1(
              "ag7a-poultry-03",
              "foundation",
              "Why do layers need extra calcium?",
              mcq(
                [
                  "To make their feathers bright",
                  "To form strong eggshells",
                  "To help them fly",
                  "To make them grow faster",
                ],
                1,
              ),
              "To form strong eggshells",
              ["Calcium builds eggshells.", "Explain calcium need."],
            ),
            q1(
              "ag7a-poultry-04",
              "foundation",
              "Broilers are chickens kept for:",
              mcq(
                ["Eggs only", "Meat", "Feathers only", "Manure only"],
                1,
              ),
              "Meat",
              ["Broilers are raised for meat.", "Recall broiler purpose."],
            ),
            q1(
              "ag7a-poultry-05",
              "foundation",
              "What is grit and why do chickens need it?",
              text([
                "small hard particles such as sand or gravel that help grind food in the chicken's gizzard",
                "grit is sand or gravel eaten to help the gizzard grind feed",
              ]),
              "Small hard particles (sand/gravel) that help grind feed in the gizzard",
              ["Grit aids digestion.", "Define grit."],
            ),
            q1(
              "ag7a-poultry-06",
              "foundation",
              "How many days does a chicken egg usually take to hatch?",
              mcq(
                ["7 days", "14 days", "21 days", "30 days"],
                2,
              ),
              "21 days",
              ["Incubation takes about 21 days.", "Recall incubation period."],
            ),
            q1(
              "ag7a-poultry-07",
              "foundation",
              "Which of these is a common poultry disease?",
              mcq(
                ["Foot-and-mouth disease", "Newcastle disease", "Mastitis", "Anthrax"],
                1,
              ),
              "Newcastle disease",
              ["Newcastle disease affects poultry.", "Identify a poultry disease."],
            ),
            q1(
              "ag7a-poultry-08",
              "foundation",
              "A good poultry house must be:",
              mcq(
                [
                  "Damp and crowded",
                  "Dry, ventilated and easy to clean",
                  "Open to wild animals",
                  "Without a floor",
                ],
                1,
              ),
              "Dry, ventilated and easy to clean",
              ["Good houses are dry and clean.", "Identify housing features."],
            ),
            q1(
              "ag7a-poultry-09",
              "foundation",
              "What are nesting boxes used for in a poultry house?",
              text([
                "they are private boxes where hens lay their eggs",
                "nesting boxes give hens a place to lay eggs",
              ]),
              "Private boxes where hens lay their eggs",
              ["Hens lay eggs in nests.", "Explain nesting boxes."],
            ),
            q1(
              "ag7a-poultry-10",
              "standard",
              "Explain why overcrowding chickens in a poultry house is harmful.",
              text([
                "crowded birds spread disease quickly, fight, and produce fewer eggs because they are stressed and dirty conditions breed parasites",
                "overcrowding causes stress, disease spread and parasite infestation, lowering egg production",
              ]),
              "Crowding spreads disease, causes stress and lowers egg production",
              ["Crowding spreads disease and stress.", "Explain the harm."],
            ),
            q1(
              "ag7a-poultry-11",
              "standard",
              "Why should eggs be collected daily and stored in a cool, clean place?",
              text([
                "eggs spoil quickly in heat and can crack or be eaten by pests; clean storage keeps them safe to eat and sell",
                "daily collection and cool clean storage prevent spoilage and contamination",
              ]),
              "To prevent spoilage, breakage and contamination",
              ["Heat and dirt spoil eggs.", "Explain egg handling."],
            ),
            q1(
              "ag7a-poultry-12",
              "standard",
              "A farmer feeds layers with broiler finisher mash. What problem is likely and what should be done?",
              text([
                "the layers may stop laying or lay weak, soft-shelled eggs because broiler mash lacks the calcium needed for eggs; switch to layers mash",
                "wrong feed; layers need layers mash with calcium for strong eggs",
              ]),
              "Layers need layers mash with calcium; broiler mash gives poor or no eggs",
              ["Match feed to purpose.", "Diagnose the problem."],
            ),
            bq({
              key: "ag7a-poultry-13",
              difficulty: "standard",
              prompt:
                "Describe three features of a well-built poultry house.",
              answer: text([
                "dry floor with deep litter, good ventilation, nesting boxes for layers and protection from predators",
                "ventilated, dry, predator-proof house with nesting boxes and easy cleaning",
              ]),
              finalAnswer:
                "Dry ventilated floor, nesting boxes and predator-proof construction",
              steps: [
                ["Describe one correct feature.", "Any correct feature.", "A1"],
                ["Describe a second correct feature.", "Any correct feature.", "A1"],
                ["Describe a third correct feature.", "Any correct feature.", "A1"],
              ],
              notes: ["Accept any three: dry floor, ventilation, nesting boxes, predator-proofing, easy cleaning."],
            }),
            q1(
              "ag7a-poultry-14",
              "standard",
              "What is the main way Newcastle disease is controlled?",
              mcq(
                [
                  "Feeding more mash",
                  "Vaccination on a schedule",
                  "Keeping birds in the rain",
                  "Selling all the birds",
                ],
                1,
              ),
              "Vaccination on a schedule",
              ["Vaccines prevent Newcastle disease.", "Recall disease control."],
            ),
            q1(
              "ag7a-poultry-15",
              "standard",
              "Why do chicks need a brooder lamp in the first weeks?",
              mcq(
                [
                  "To scare away predators",
                  "To keep them warm since they cannot regulate their body temperature well",
                  "To help them see in the dark",
                  "To make them lay eggs earlier",
                ],
                1,
              ),
              "To keep them warm since they cannot regulate their body temperature well",
              ["Chicks need warmth.", "Explain the brooder."],
            ),
            q1(
              "ag7a-poultry-16",
              "standard",
              "Which feed is most suitable for broiler chickens?",
              mcq(
                ["Layers mash", "Broiler starter then finisher mash", "Only grass", "Dairy meal"],
                1,
              ),
              "Broiler starter then finisher mash",
              ["Broilers have their own mash stages.", "Match feed to broilers."],
            ),
            q1(
              "ag7a-poultry-17",
              "standard",
              "What should a farmer do when several birds suddenly die or show nervous signs like twisted necks?",
              text([
                "isolate the sick birds, call a vet, improve hygiene and vaccinate the flock if Newcastle disease is confirmed",
                "quarantine sick birds, seek veterinary help and follow vaccination advice",
              ]),
              "Isolate sick birds, call a vet and vaccinate the flock if needed",
              ["Sudden deaths suggest disease.", "Give response steps."],
            ),
            q1(
              "ag7a-poultry-18",
              "standard",
              "Why are local kienyeji chickens popular with small farmers?",
              text([
                "they are hardy, need little special feed, resist disease better and give both eggs and meat",
                "kienyeji chickens are hardy, cheap to feed and give eggs and meat",
              ]),
              "They are hardy, cheap to feed and give both eggs and meat",
              ["Kienyeji are hardy dual-purpose birds.", "Explain their popularity."],
            ),
            q1(
              "ag7a-poultry-19",
              "standard",
              "Deep litter in a poultry house should be changed regularly because:",
              mcq(
                [
                  "It makes the house smell nice",
                  "Old wet litter breeds parasites and diseases such as coccidiosis",
                  "Chickens refuse to eat fresh litter",
                  "It attracts rain",
                ],
                1,
              ),
              "Old wet litter breeds parasites and diseases such as coccidiosis",
              ["Dirty litter spreads disease.", "Explain litter management."],
            ),
            q1(
              "ag7a-poultry-20",
              "standard",
              "A layer stops laying eggs in the dry season. Which two factors should the farmer check first?",
              mcq(
                [
                  "The colour of the eggs and the breed name",
                  "Feed quality/quantity and day length (light)",
                  "The price of eggs and the market",
                  "The number of nesting boxes only",
                ],
                1,
              ),
              "Feed quality/quantity and day length (light)",
              ["Laying depends on feed and light.", "Check the right factors."],
            ),
            q1(
              "ag7a-poultry-21",
              "advanced",
              "A farmer keeps 50 layers but gets fewer and fewer eggs, and many birds look thin. Analyse the likely causes and suggest a plan.",
              text([
                "causes may include poor or insufficient feed, disease, parasites, stress or old birds; check feed quality and water, inspect for disease and lice, improve housing hygiene and replace old hens",
                "check feed, water, disease and bird age; improve nutrition, treat disease and replace old layers",
              ]),
              "Check feed, water, disease/parasites and bird age; correct each",
              ["List possible causes.", "Give corrective actions."],
            ),
            bq({
              key: "ag7a-poultry-22",
              difficulty: "advanced",
              prompt:
                "Compare layers and broilers in terms of purpose, feed and time to produce.",
              answer: text([
                "layers are kept for eggs, fed layers mash with calcium, and start laying at about 5-6 months; broilers are kept for meat, fed starter and finisher mash, and are ready for slaughter in about 6-8 weeks",
                "layers give eggs on layers mash from about 5-6 months; broilers give meat on broiler mash in about 6-8 weeks",
              ]),
              finalAnswer:
                "Layers produce eggs (layers mash, ~5-6 months to lay); broilers produce meat (broiler mash, ~6-8 weeks)",
              steps: [
                ["State the purpose of each type.", "Layers=eggs, broilers=meat.", "A1"],
                ["State the feed for each type.", "Layers mash vs broiler mash.", "A1"],
                ["State the production time for each.", "Layers ~5-6 months; broilers ~6-8 weeks.", "A1"],
              ],
            }),
            q1(
              "ag7a-poultry-23",
              "advanced",
              "Which poultry enterprise is likely to give income sooner for a family with little capital: 20 layers or 50 broilers? Justify your answer.",
              mcq(
                [
                  "Broilers — they reach slaughter weight in about 6-8 weeks, giving quick income",
                  "Layers — they live longer",
                  "Both give income at exactly the same time",
                  "Neither can give income",
                ],
                0,
              ),
              "Broilers — they reach slaughter weight in about 6-8 weeks, giving quick income",
              ["Broilers mature fast.", "Evaluate time to income."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "rabbit-and-pig-production",
          title: "Rabbit and pig production",
          summary:
            "Raise rabbits and pigs for meat and manure; manage their housing, feeding and breeding.",
          lesson: {
            objectives: [
              "Describe the products and housing of rabbits and pigs",
              "Explain feeding and breeding of rabbits and pigs",
              "Compare rabbit and pig production as small livestock enterprises",
            ],
            explanation: [
              "Rabbits and pigs are small livestock that convert feed into meat efficiently. Rabbits are especially popular with small farmers because they need little space, breed quickly and their droppings make excellent manure. Pigs are valued for large litters and high meat yield but need more space, including a wallowing area.",
              "Rabbits are kept in raised wire hutches that stay clean and protect them from predators and damp. They are fed pellets or good concentrates plus hay and fresh greens such as sukuma wiki leaves. Does give birth to kits after about a month (31 days) of pregnancy, and the kits are weaned at about 6-8 weeks.",
              "Pigs are kept in a pigsty with a concrete or slatted floor and a mud wallowing area where they cool themselves. They eat kitchen waste, vegetables, grains and concentrates. A sow can give birth to 8-12 piglets per litter and can produce two litters a year, making pig farming very productive.",
              "Both animals need clean water, protection from disease and parasites, and good hygiene. Rabbits should be dewormed regularly and their hutches cleaned weekly. Pigs need vaccination against diseases such as swine fever and regular deworming. Both give valuable manure for the farm.",
            ],
            keyFacts: [
              {
                title: "Rabbit housing",
                statement:
                  "Raised wire hutches keep rabbits clean and safe from predators.",
              },
              {
                title: "Rabbit gestation",
                statement:
                  "A doe carries kits for about a month (about 31 days).",
              },
              {
                title: "Pigsty",
                statement:
                  "Needs a concrete or slatted floor and a wallowing area.",
              },
              {
                title: "Pig litters",
                statement:
                  "Sows can give birth to 8-12 piglets, sometimes twice a year.",
              },
            ],
            workedExample: {
              problem:
                "A family with a small compound wants to start small livestock for meat. Compare keeping rabbits and pigs and recommend one.",
              steps: [
                "Rabbits need little space and reproduce quickly.",
                "Pigs need more space including a wallowing area but give more meat per litter.",
                "For a small compound, rabbits are easier to start.",
              ],
              answer:
                "Rabbits — they need little space, breed fast and are easier for a small compound",
            },
            commonMistakes: [
              "Keeping rabbits on damp ground — they get sick; hutches must be raised",
              "Feeding pigs only on waste — they still need concentrates for good growth",
              "Ignoring deworming — both rabbits and pigs suffer from internal parasites",
            ],
            realLifeLink:
              "Rabbit farming has grown fast in Kenya's peri-urban areas, where families keep hutches behind their homes and sell rabbits to butchers and neighbours for meat.",
            diagrams: [smallLivestockTable, rabbitFlow],
          },
          principles: [
            {
              kind: "property",
              title: "Rabbit housing",
              statement:
                "Raised wire hutches keep rabbits dry, clean and safe.",
            },
            {
              kind: "property",
              title: "Pig housing",
              statement:
                "Pigsties need a solid floor and a wallowing area for cooling.",
            },
            {
              kind: "principle",
              title: "Fast breeding",
              statement:
                "Both rabbits and pigs breed quickly, so herds grow fast if managed well.",
            },
            {
              kind: "principle",
              title: "Hygiene",
              statement:
                "Clean housing, deworming and vaccination keep small livestock healthy.",
            },
          ],
          questions: [
            q1(
              "ag7a-small-01",
              "foundation",
              "Rabbits are best kept in:",
              mcq(
                ["Open fields", "Raised wire hutches", "Fish ponds", "Bee hives"],
                1,
              ),
              "Raised wire hutches",
              ["Hutches keep rabbits clean and safe.", "Recall rabbit housing."],
            ),
            q1(
              "ag7a-small-02",
              "foundation",
              "What is the main product of pig farming?",
              mcq(
                ["Milk", "Meat and manure", "Eggs", "Honey"],
                1,
              ),
              "Meat and manure",
              ["Pigs give meat and manure.", "Recall pig products."],
            ),
            q1(
              "ag7a-small-03",
              "foundation",
              "A pigsty should have a wallowing area mainly to:",
              mcq(
                [
                  "Let pigs dig for food",
                  "Let pigs cool themselves in mud and water",
                  "Store feed",
                  "Keep cats away",
                ],
                1,
              ),
              "Let pigs cool themselves in mud and water",
              ["Pigs wallow to cool down.", "Explain wallowing."],
            ),
            q1(
              "ag7a-small-04",
              "foundation",
              "How long is a rabbit (doe) pregnant before kindling?",
              mcq(
                ["About 2 weeks", "About a month (31 days)", "About 5 months", "About 9 months"],
                1,
              ),
              "About a month (31 days)",
              ["Rabbit gestation is about 31 days.", "Recall gestation."],
            ),
            q1(
              "ag7a-small-05",
              "foundation",
              "Baby rabbits are called:",
              mcq(
                ["Piglets", "Kits", "Chicks", "Calves"],
                1,
              ),
              "Kits",
              ["Baby rabbits are kits.", "Recall the term."],
            ),
            q1(
              "ag7a-small-06",
              "foundation",
              "Which feed is good for rabbits besides pellets?",
              mcq(
                [
                  "Only dry maize",
                  "Hay and fresh greens such as sukuma wiki leaves",
                  "Fish meal only",
                  "Cattle concentrates only",
                ],
                1,
              ),
              "Hay and fresh greens such as sukuma wiki leaves",
              ["Rabbits eat hay and greens.", "Identify rabbit feed."],
            ),
            q1(
              "ag7a-small-07",
              "foundation",
              "What is a litter in pig farming?",
              text([
                "the group of piglets born to a sow at one time",
                "piglets born together to one sow",
              ]),
              "The group of piglets born to a sow at one time",
              ["A litter is a sow's offspring.", "Define litter."],
            ),
            q1(
              "ag7a-small-08",
              "foundation",
              "Why should rabbit hutches be raised off the ground?",
              mcq(
                [
                  "To make them look nice",
                  "To keep rabbits dry and clean and away from predators and damp",
                  "To save space",
                  "To help them jump higher",
                ],
                1,
              ),
              "To keep rabbits dry and clean and away from predators and damp",
              ["Raised hutches keep rabbits healthy.", "Explain the design."],
            ),
            q1(
              "ag7a-small-09",
              "foundation",
              "Which of these is NOT a product of keeping pigs?",
              mcq(
                ["Meat", "Manure", "Honey", "Piglets for breeding"],
                2,
              ),
              "Honey",
              ["Honey comes from bees, not pigs.", "Identify the product."],
            ),
            q1(
              "ag7a-small-10",
              "standard",
              "Explain why rabbits are suitable for families with small plots of land.",
              text([
                "they need little space, breed quickly, eat cheap feeds and their droppings make good manure",
                "small hutches fit small plots, rabbits reproduce fast and give meat and manure cheaply",
              ]),
              "They need little space, breed fast and give meat and manure cheaply",
              ["Rabbits suit small farms.", "Explain suitability."],
            ),
            q1(
              "ag7a-small-11",
              "standard",
              "What should a farmer feed pigs besides kitchen waste?",
              mcq(
                [
                  "Only grass",
                  "Concentrates or grains for protein and energy",
                  "Only milk",
                  "Nothing extra",
                ],
                1,
              ),
              "Concentrates or grains for protein and energy",
              ["Pigs need concentrates with waste.", "Complete the diet."],
            ),
            q1(
              "ag7a-small-12",
              "standard",
              "Why should rabbit hutches be cleaned regularly?",
              text([
                "waste and wet bedding breed disease and parasites such as coccidia, and dirty hutches attract flies and rats",
                "clean hutches prevent disease and parasites and keep rabbits healthy",
              ]),
              "Dirty hutches breed disease and parasites; regular cleaning keeps rabbits healthy",
              ["Hygiene prevents disease.", "Explain cleaning."],
            ),
            q1(
              "ag7a-small-13",
              "standard",
              "When should rabbit kits be weaned?",
              mcq(
                ["At birth", "At about 6-8 weeks", "At one year", "Never"],
                1,
              ),
              "At about 6-8 weeks",
              ["Kits are weaned at 6-8 weeks.", "Recall weaning age."],
            ),
            q1(
              "ag7a-small-14",
              "standard",
              "A pig farmer notices pigs are always muddy and have skin sores. What housing problem is likely?",
              text([
                "the pigsty is too wet and dirty; improve drainage, provide a dry sleeping area and clean the sty regularly",
                "poor drainage and dirty conditions; fix drainage and clean the sty",
              ]),
              "Poor drainage and dirty housing; improve drainage and clean regularly",
              ["Wet dirty housing causes sores.", "Diagnose and fix."],
            ),
            bq({
              key: "ag7a-small-15",
              difficulty: "standard",
              prompt:
                "State two advantages and one challenge of keeping rabbits.",
              answer: text([
                "advantages — quick breeding and little space needed; challenge — susceptibility to disease and predators if housing is poor",
                "quick reproduction and small space; challenge is disease/predator control",
              ]),
              finalAnswer:
                "Advantages: fast breeding, little space; Challenge: disease and predator control",
              steps: [
                ["State one correct advantage.", "Any correct advantage.", "A1"],
                ["State a second advantage or the challenge.", "Any correct point.", "A1"],
                ["State a correct challenge.", "Disease or predator control.", "A1"],
              ],
              notes: ["Accept any two advantages and one challenge."],
            }),
            q1(
              "ag7a-small-16",
              "standard",
              "What is the main reason pigs are fed concentrates in addition to kitchen waste?",
              mcq(
                [
                  "To make them sleep more",
                  "To supply protein and energy for fast growth and good meat",
                  "To change the taste of their manure",
                  "To stop them rooting",
                ],
                1,
              ),
              "To supply protein and energy for fast growth and good meat",
              ["Concentrates support growth.", "Explain concentrate role."],
            ),
            q1(
              "ag7a-small-17",
              "standard",
              "Which order describes rabbit production?",
              mcq(
                [
                  "Kindling — select — wean — mate",
                  "Select breeding stock — mate — kindling — wean — sell",
                  "Wean — mate — select — kindling",
                  "Mate — sell — select — kindling",
                ],
                1,
              ),
              "Select breeding stock — mate — kindling — wean — sell",
              ["Rabbit production runs to sale.", "Order the stages."],
            ),
            q1(
              "ag7a-small-18",
              "standard",
              "Why do pig farmers vaccinate sows and piglets?",
              mcq(
                [
                  "To make them grow hair",
                  "To protect them from diseases such as swine fever",
                  "To increase litter size",
                  "To improve the taste of meat",
                ],
                1,
              ),
              "To protect them from diseases such as swine fever",
              ["Vaccines prevent swine diseases.", "Explain vaccination."],
            ),
            q1(
              "ag7a-small-19",
              "standard",
              "What is the best flooring for a pigsty and why?",
              mcq(
                [
                  "Soft soil — pigs like digging",
                  "Concrete or slatted floor — it drains well, stays clean and is easy to wash",
                  "Wooden planks — cheaper",
                  "No floor — pigs need open ground",
                ],
                1,
              ),
              "Concrete or slatted floor — it drains well, stays clean and is easy to wash",
              ["Solid floors keep pigs clean.", "Choose flooring."],
            ),
            q1(
              "ag7a-small-20",
              "standard",
              "A farmer wants to start the cheapest small livestock enterprise. Which should she choose and why?",
              mcq(
                [
                  "Dairy cattle — they give the most milk",
                  "Rabbits — they need little space and cheap feed",
                  "Fish — they need ponds",
                  "Bees — they need hives",
                ],
                1,
              ),
              "Rabbits — they need little space and cheap feed",
              ["Rabbits are low-cost to start.", "Evaluate cost."],
            ),
            q1(
              "ag7a-small-21",
              "advanced",
              "Compare the labour and space demands of rabbit farming and pig farming for a busy family.",
              text([
                "rabbits need less space and daily cleaning of small hutches, while pigs need a larger sty, wallowing area, more feed and heavier cleaning; rabbits suit small families better",
                "rabbits need little space and less labour; pigs need more space, feed and cleaning work",
              ]),
              "Rabbits need less space and labour; pigs need more space, feed and cleaning",
              ["Compare space and labour.", "Recommend for the family."],
            ),
            bq({
              key: "ag7a-small-22",
              difficulty: "advanced",
              prompt:
                "A farmer's rabbits are not breeding well and many kits die young. Suggest three possible causes and how to address each.",
              answer: text([
                "poor breeding stock — select healthy fast-growing rabbits; inadequate nutrition — feed balanced pellets and greens; dirty or damp hutches spreading disease — clean and disinfect housing regularly",
                "check breeding stock, nutrition and housing hygiene",
              ]),
              finalAnswer:
                "Check breeding stock quality, nutrition and housing hygiene",
              steps: [
                ["Identify a possible cause with a fix.", "Any valid cause and fix.", "A1"],
                ["Identify a second cause with a fix.", "Any valid cause and fix.", "A1"],
                ["Identify a third cause with a fix.", "Any valid cause and fix.", "A1"],
              ],
              notes: ["Accept causes such as disease, inbreeding, stress or poor feed."],
            }),
            q1(
              "ag7a-small-23",
              "advanced",
              "Which enterprise gives more total meat per breeding female in a year: a sow with two litters of 10 piglets, or a doe rabbit with 6 litters of 8 kits? Justify roughly.",
              mcq(
                [
                  "The sow — about 20 piglets a year versus about 48 kits, and piglets grow to heavier weights, giving far more meat",
                  "The rabbit — 48 kits is more offspring",
                  "They are equal",
                  "Neither gives meat",
                ],
                0,
              ),
              "The sow — fewer offspring but each piglet grows much heavier, giving far more meat",
              ["Compare offspring number and weight.", "Judge total meat yield."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "aquaculture-and-beekeeping",
      title: "Aquaculture and Beekeeping",
      description:
        "Farm fish in ponds and keep bees for honey, wax and pollination services.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "fish-farming-aquaculture",
          title: "Fish farming (aquaculture)",
          summary:
            "Set up and manage a fish pond: site selection, construction, stocking, feeding, water quality and harvesting.",
          lesson: {
            objectives: [
              "Explain what aquaculture is and why it matters",
              "Describe pond site selection and construction",
              "Explain stocking, feeding, water quality and harvesting",
            ],
            explanation: [
              "Aquaculture is the farming of fish, prawns and other water animals. It is important in Kenya because fish from lakes and the sea cannot meet the demand for cheap protein. Fish ponds give families a steady supply of food and can earn income when surplus fish are sold.",
              "A good pond site is flat or gently sloping, near a reliable water source such as a river, stream or rainwater, and has clay soil that holds water. The pond needs an inlet to bring water in and an outlet with a screen to let water out while keeping fish in. The deepest part should be about 1-1.5 metres so fish have cool water in hot weather.",
              "Common species are Nile tilapia and African catfish, which grow fast on local feeds. Fingerlings are stocked at the right density, and the pond is fertilised with manure or fertiliser so plankton grows — plankton feeds small fish, which feed bigger fish. Supplementary feeds such as pellets, kitchen waste and earthworms are added.",
              "Water quality decides success. Fish need oxygen, so ponds should not be overcrowded and water should be changed or topped up regularly. Check temperature, and watch for green or foul-smelling water. Fish are harvested when they reach table size, using a seine net or by draining the pond, and sold fresh or smoked.",
            ],
            keyFacts: [
              {
                title: "Aquaculture",
                statement:
                  "The farming of fish and other water animals in ponds or cages.",
              },
              {
                title: "Pond site",
                statement:
                  "Flat land near water with clay soil that holds water.",
              },
              {
                title: "Common species",
                statement:
                  "Nile tilapia and African catfish grow fast in Kenyan ponds.",
              },
              {
                title: "Water quality",
                statement:
                  "Fish need oxygen and clean water; overcrowding and foul water kill fish.",
              },
            ],
            workedExample: {
              problem:
                "A family near a stream wants to dig a fish pond. Describe how they should prepare and stock it.",
              steps: [
                "Choose flat clay soil near the stream for the site.",
                "Dig the pond with an inlet, screened outlet and a deep end.",
                "Fill with clean water, fertilise, then stock tilapia or catfish fingerlings.",
              ],
              answer:
                "Site on clay soil near the stream, dig with inlet/outlet, fertilise and stock fingerlings",
            },
            commonMistakes: [
              "Digging a pond in sandy soil — water leaks away; clay soil is needed",
              "Stocking too many fish — poor water quality and slow growth",
              "Letting the outlet wash fish out — the outlet needs a screen",
            ],
            realLifeLink:
              "Smallholder fish ponds are common around Lake Victoria and in central Kenya, where families supplement diets with tilapia and sell surplus to local markets.",
            diagrams: [fishTable, pondWeb, pondFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Aquaculture",
              statement:
                "The farming of fish and other aquatic animals in ponds, cages or tanks.",
            },
            {
              kind: "property",
              title: "Site selection",
              statement:
                "A pond site needs water, clay soil and gentle topography.",
            },
            {
              kind: "principle",
              title: "Water quality",
              statement:
                "Clean, oxygen-rich water is essential; do not overcrowd fish.",
            },
            {
              kind: "principle",
              title: "Pond fertilisation",
              statement:
                "Manure or fertiliser grows plankton, the natural food of small fish.",
            },
          ],
          questions: [
            q1(
              "ag7a-fish-01",
              "foundation",
              "Aquaculture is:",
              mcq(
                [
                  "Catching wild fish from the sea",
                  "Farming fish and other water animals",
                  "Selling fish at the market",
                  "Making ponds for swimming",
                ],
                1,
              ),
              "Farming fish and other water animals",
              ["Aquaculture is fish farming.", "Define aquaculture."],
            ),
            q1(
              "ag7a-fish-02",
              "foundation",
              "Which soil is best for digging a fish pond?",
              mcq(
                ["Sandy soil", "Clay soil", "Rocky soil", "Forest soil"],
                1,
              ),
              "Clay soil",
              ["Clay holds water; sand leaks.", "Choose the soil type."],
            ),
            q1(
              "ag7a-fish-03",
              "foundation",
              "Name two fish commonly farmed in Kenya.",
              text([
                "nile tilapia and african catfish",
                "tilapia and common carp",
                "catfish and lungfish",
              ]),
              "Nile tilapia and African catfish (or other farmed species)",
              ["Tilapia and catfish are common.", "Name two species."],
            ),
            q1(
              "ag7a-fish-04",
              "foundation",
              "Why should a pond have an outlet with a screen?",
              mcq(
                [
                  "To let fish jump out",
                  "To let water out while keeping the fish inside",
                  "To attract birds",
                  "To make the pond deeper",
                ],
                1,
              ),
              "To let water out while keeping the fish inside",
              ["A screen keeps fish in.", "Explain the outlet."],
            ),
            q1(
              "ag7a-fish-05",
              "foundation",
              "What are fingerlings?",
              text([
                "young fish stocked in a pond to grow into table fish",
                "small young fish used for stocking ponds",
              ]),
              "Young fish stocked in a pond to grow to harvest size",
              ["Fingerlings are young fish.", "Define fingerlings."],
            ),
            q1(
              "ag7a-fish-06",
              "foundation",
              "A good pond site should be near:",
              mcq(
                [
                  "A busy market only",
                  "A reliable water source such as a stream or river",
                  "A main road",
                  "A forest",
                ],
                1,
              ),
              "A reliable water source such as a stream or river",
              ["Ponds need water.", "Choose the site factor."],
            ),
            q1(
              "ag7a-fish-07",
              "foundation",
              "Why is pond water fertilised with manure or fertiliser?",
              mcq(
                [
                  "To make the water salty",
                  "To grow plankton, which is natural food for small fish",
                  "To kill all the fish",
                  "To change the water colour",
                ],
                1,
              ),
              "To grow plankton, which is natural food for small fish",
              ["Fertiliser grows plankton.", "Explain fertilisation."],
            ),
            q1(
              "ag7a-fish-08",
              "foundation",
              "The deepest part of a fish pond should be about:",
              mcq(
                ["10 cm", "50 cm", "1-1.5 metres", "5 metres"],
                2,
              ),
              "1-1.5 metres",
              ["Depth gives cool water in hot weather.", "Recall pond depth."],
            ),
            q1(
              "ag7a-fish-09",
              "foundation",
              "What is the main reason fish farmers sell surplus fish?",
              mcq(
                [
                  "To feed the birds",
                  "To earn income and provide protein for the family",
                  "To fill the pond again",
                  "To make the water dirty",
                ],
                1,
              ),
              "To earn income and provide protein for the family",
              ["Fish give food and income.", "Explain the benefit."],
            ),
            q1(
              "ag7a-fish-10",
              "standard",
              "Explain why a fish pond should not be overcrowded with fish.",
              text([
                "too many fish use up oxygen and produce waste, so water quality drops and fish die or grow slowly",
                "overcrowding lowers oxygen and raises waste, causing poor growth or deaths",
              ]),
              "Overcrowding lowers oxygen and increases waste, harming fish",
              ["Fish need oxygen and clean water.", "Explain overcrowding."],
            ),
            q1(
              "ag7a-fish-11",
              "standard",
              "Describe the correct order of setting up a fish pond.",
              mcq(
                [
                  "Stock fish — dig pond — fertilise — harvest",
                  "Choose site — dig pond — fill water — fertilise — stock fish — manage — harvest",
                  "Harvest — stock — dig — fertilise",
                  "Fertilise — stock — dig — harvest",
                ],
                1,
              ),
              "Choose site — dig pond — fill water — fertilise — stock fish — manage — harvest",
              ["Site, dig, fill, fertilise, stock, manage, harvest.", "Order the stages."],
            ),
            q1(
              "ag7a-fish-12",
              "standard",
              "What supplementary feeds can be given to farmed fish?",
              text([
                "pellets, kitchen waste, earthworms and crop residues",
                "commercial fish pellets plus kitchen waste or worms",
              ]),
              "Pellets, kitchen waste, earthworms or crop residues",
              ["Fish take pellets and organic waste.", "List feeds."],
            ),
            q1(
              "ag7a-fish-13",
              "standard",
              "Why does pond water need to be changed or topped up regularly?",
              mcq(
                [
                  "To make the pond deeper",
                  "To maintain oxygen and remove waste that builds up",
                  "To attract more fish",
                  "To cool the fish at night",
                ],
                1,
              ),
              "To maintain oxygen and remove waste that builds up",
              ["Fresh water keeps oxygen up.", "Explain water exchange."],
            ),
            q1(
              "ag7a-fish-14",
              "standard",
              "What should a fish farmer do if pond water turns green and smells bad?",
              text([
                "reduce feeding, change some water, check for overcrowding and remove excess manure or fertiliser",
                "improve water quality by changing water, reducing feed and checking stocking density",
              ]),
              "Change water, reduce feeding and check overcrowding or excess fertiliser",
              ["Bad water needs correction.", "Give corrective steps."],
            ),
            bq({
              key: "ag7a-fish-15",
              difficulty: "standard",
              prompt:
                "List three factors to consider when choosing a site for a fish pond.",
              answer: text([
                "near a reliable water source, clay soil that holds water, and flat or gentle land",
                "water source, clay soil and gentle topography",
              ]),
              finalAnswer:
                "Reliable water source, clay soil and flat/gentle land",
              steps: [
                ["Name one site factor.", "Any correct factor.", "A1"],
                ["Name a second site factor.", "Any correct factor.", "A1"],
                ["Name a third site factor.", "Any correct factor.", "A1"],
              ],
              notes: ["Accept also: security from floods, good sunlight."],
            }),
            q1(
              "ag7a-fish-16",
              "standard",
              "Why are Nile tilapia and African catfish popular for pond farming?",
              mcq(
                [
                  "They are the largest fish in the sea",
                  "They grow fast, eat local feeds and tolerate Kenyan pond conditions",
                  "They need no water",
                  "They live only in rivers",
                ],
                1,
              ),
              "They grow fast, eat local feeds and tolerate Kenyan pond conditions",
              ["Both species suit ponds.", "Explain popularity."],
            ),
            q1(
              "ag7a-fish-17",
              "standard",
              "When should fish be harvested from a pond?",
              mcq(
                [
                  "As soon as fingerlings are stocked",
                  "When they have reached table size, using a net or by draining",
                  "Only after ten years",
                  "Never — leave them forever",
                ],
                1,
              ),
              "When they have reached table size, using a net or by draining",
              ["Harvest at market size.", "Time the harvest."],
            ),
            q1(
              "ag7a-fish-18",
              "standard",
              "What is the role of plankton in a fish pond?",
              text([
                "plankton are tiny water plants and animals that feed small fish naturally",
                "plankton is natural food for young and small fish in the pond",
              ]),
              "Plankton is natural food for young and small fish",
              ["Plankton feeds small fish.", "Explain the food chain."],
            ),
            q1(
              "ag7a-fish-19",
              "standard",
              "A farmer's pond fish keep dying and the water is low and warm. What is the likely cause?",
              mcq(
                [
                  "Too much rain",
                  "Low water level and high temperature reducing oxygen",
                  "Too many birds",
                  "The fish are too young",
                ],
                1,
              ),
              "Low water level and high temperature reducing oxygen",
              ["Warm shallow water holds less oxygen.", "Diagnose the cause."],
            ),
            q1(
              "ag7a-fish-20",
              "standard",
              "Why is aquaculture important for Kenya's food supply?",
              text([
                "wild fish catches cannot meet demand; pond fish provide cheap protein and income for families",
                "fish farming supplements declining wild catches and provides protein and income",
              ]),
              "It supplements wild catches with cheap protein and income",
              ["Aquaculture meets protein demand.", "Explain importance."],
            ),
            q1(
              "ag7a-fish-21",
              "advanced",
              "A farmer stocks 500 tilapia fingerlings in a small pond and feeds them heavily, but after two months many are dead and the survivors are thin. Analyse the mistakes and suggest corrections.",
              text([
                "the pond is likely overcrowded and overfed; reduce stocking density, feed less, change water regularly, fertilise moderately and harvest some fish to lower density",
                "overcrowding and overfeeding caused poor water; reduce stocking and feed, improve water management",
              ]),
              "Overcrowding/overfeeding ruined water quality; reduce density and feed, improve water",
              ["Identify overcrowding and overfeeding.", "Suggest corrections."],
            ),
            bq({
              key: "ag7a-fish-22",
              difficulty: "advanced",
              prompt:
                "Explain how fertilising a pond and supplementary feeding work together to produce fish.",
              answer: text([
                "fertiliser grows plankton which feeds small fish naturally; supplementary feeds like pellets and waste provide extra nutrients so fish grow faster and bigger",
                "fertiliser grows natural plankton food; supplements add protein and energy for faster growth",
              ]),
              finalAnswer:
                "Fertiliser grows plankton (natural food); supplementary feeds speed growth",
              steps: [
                ["Explain what fertiliser does.", "Grows plankton food.", "M1"],
                ["Explain what supplementary feed does.", "Adds nutrients for growth.", "A1"],
              ],
            }),
            q1(
              "ag7a-fish-23",
              "advanced",
              "Which is the best way to protect a fish pond from losing fish through the outlet during heavy rains?",
              mcq(
                [
                  "Remove the outlet completely",
                  "Fit a fine mesh screen on the outlet and control water flow",
                  "Add more fish",
                  "Deepen the pond banks only",
                ],
                1,
              ),
              "Fit a fine mesh screen on the outlet and control water flow",
              ["Screens stop fish escaping.", "Choose the protection."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "beekeeping-and-honey-production",
          title: "Beekeeping and honey production",
          summary:
            "Keep bees in hives for honey, wax and pollination; manage the colony, harvest honey and control pests.",
          lesson: {
            objectives: [
              "Explain the benefits of beekeeping",
              "Describe the castes of a bee colony and the bee life cycle",
              "Describe hive types, colony management and honey harvesting",
            ],
            explanation: [
              "Beekeeping (apiculture) is the keeping of bees for honey, beeswax, propolis and pollination services. Beyond the products sold, bees pollinate crops and wild plants, which raises farm yields — a benefit worth more than the honey itself in many areas.",
              "A bee colony has three castes. The queen is the only female that lays eggs — thousands a day. The workers are females that collect nectar and pollen, make honey and wax, feed the young and defend the hive. The drones are males whose only job is to mate with a new queen. Bees develop through egg, larva, pupa and adult stages inside wax cells.",
              "Hives are kept in an apiary — a quiet, sheltered place with water and flowers nearby. Common hives are the traditional log or bark hive, the top-bar hive and the modern Langstroth hive with movable frames. Colonies are managed by inspecting hives regularly, feeding sugar syrup or clean water in dry times, and controlling pests such as varroa mites, ants and hive beetles.",
              "Honey is harvested when the comb is capped with wax, meaning it is ripe. The beekeeper uses a smoker to calm the bees, removes the combs, uncaps them and spins the honey out in an extractor. Honey is then filtered, packed and sold. Wax, propolis and royal jelly are also valuable products.",
            ],
            keyFacts: [
              {
                title: "Queen",
                statement:
                  "The only female that lays eggs; one per colony.",
              },
              {
                title: "Workers",
                statement:
                  "Female bees that collect nectar, make honey and defend the hive.",
              },
              {
                title: "Drones",
                statement:
                  "Male bees that mate with a new queen.",
              },
              {
                title: "Hive types",
                statement:
                  "Log/traditional, top-bar and Langstroth hives are used in Kenya.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to start beekeeping near a coffee farm. Recommend a site and explain how to harvest honey safely.",
              steps: [
                "Site hives in a quiet, sheltered spot with water and flowers nearby.",
                "Use a smoker and protective clothing when opening hives.",
                "Remove only capped combs and extract the honey cleanly.",
              ],
              answer:
                "Quiet sheltered apiary near flowers/water; harvest with a smoker, remove capped combs and extract honey",
            },
            commonMistakes: [
              "Taking honey before combs are capped — unripe honey has too much water and ferments",
              "Keeping hives in noisy, windy or dry spots — colonies weaken or abscond",
              "Ignoring pests like varroa mites — weak colonies die or produce less honey",
            ],
            realLifeLink:
              "Kenya is a major honey producer; groups such as the Kenya Honey and Bee Products Exporters Association market organic honey from hives in the Rift Valley and western highlands.",
            diagrams: [beeTable, beeLife, apiaryFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Apiary",
              statement:
                "The place where a number of beehives are kept.",
            },
            {
              kind: "definition",
              title: "Castes",
              statement:
                "Queen (egg layer), workers (all other jobs) and drones (males).",
            },
            {
              kind: "principle",
              title: "Pollination",
              statement:
                "Bees pollinate crops, raising yields on the farm.",
            },
            {
              kind: "principle",
              title: "Harvesting",
              statement:
                "Harvest only capped, ripe combs using a smoker and clean equipment.",
            },
          ],
          questions: [
            q1(
              "ag7a-bee-01",
              "foundation",
              "Beekeeping is also called:",
              mcq(
                ["Aquaculture", "Apiculture", "Horticulture", "Sericulture"],
                1,
              ),
              "Apiculture",
              ["Apiculture is bee keeping.", "Recall the term."],
            ),
            q1(
              "ag7a-bee-02",
              "foundation",
              "What is the main job of the queen bee?",
              mcq(
                ["Collect nectar", "Lay eggs", "Defend the hive", "Make wax"],
                1,
              ),
              "Lay eggs",
              ["The queen lays eggs.", "Identify the queen's role."],
            ),
            q1(
              "ag7a-bee-03",
              "foundation",
              "Which bees collect nectar and make honey?",
              mcq(
                ["The queen", "The workers", "The drones", "The queen and drones"],
                1,
              ),
              "The workers",
              ["Workers do all the hive work.", "Identify worker role."],
            ),
            q1(
              "ag7a-bee-04",
              "foundation",
              "What is the only job of drone bees?",
              mcq(
                [
                  "Collect nectar",
                  "Mate with a new queen",
                  "Make honey",
                  "Guard the entrance",
                ],
                1,
              ),
              "Mate with a new queen",
              ["Drones mate with queens.", "Recall drone role."],
            ),
            q1(
              "ag7a-bee-05",
              "foundation",
              "Name two products bees give besides honey.",
              text([
                "wax and propolis",
                "beeswax and royal jelly",
                "wax and pollen",
              ]),
              "Beeswax and propolis (or royal jelly, pollen)",
              ["Bees give wax and propolis.", "Name two products."],
            ),
            q1(
              "ag7a-bee-06",
              "foundation",
              "An apiary is:",
              mcq(
                [
                  "A single bee hive",
                  "The place where beehives are kept",
                  "A type of honey",
                  "A bee disease",
                ],
                1,
              ),
              "The place where beehives are kept",
              ["An apiary holds many hives.", "Define apiary."],
            ),
            q1(
              "ag7a-bee-07",
              "foundation",
              "Honey should be harvested only when combs are:",
              mcq(
                ["Open and wet", "Capped with wax", "Green and soft", "Empty"],
                1,
              ),
              "Capped with wax",
              ["Capped comb means ripe honey.", "Identify harvest stage."],
            ),
            q1(
              "ag7a-bee-08",
              "foundation",
              "Which hive type has movable frames for easy inspection?",
              mcq(
                ["Log hive", "Langstroth hive", "Clay pot", "Hanging basket"],
                1,
              ),
              "Langstroth hive",
              ["Langstroth hives have frames.", "Match hive type."],
            ),
            q1(
              "ag7a-bee-09",
              "foundation",
              "Besides honey, the biggest benefit bees give farmers is:",
              mcq(
                [
                  "Eating crop pests",
                  "Pollinating crops, which raises yields",
                  "Making the soil fertile",
                  "Guarding the farm",
                ],
                1,
              ),
              "Pollinating crops, which raises yields",
              ["Bees pollinate plants.", "Explain pollination."],
            ),
            q1(
              "ag7a-bee-10",
              "standard",
              "Explain why a bee smoker is used when opening a hive.",
              text([
                "smoke calms the bees and reduces aggression while the beekeeper inspects or harvests",
                "smoke makes bees calm so the beekeeper can work safely",
              ]),
              "Smoke calms the bees so the beekeeper can work safely",
              ["Smoke calms bees.", "Explain the smoker."],
            ),
            q1(
              "ag7a-bee-11",
              "standard",
              "Describe the life cycle of a honeybee.",
              text([
                "egg — larva — pupa — adult",
                "the bee develops from egg to larva to pupa to adult",
              ]),
              "Egg → larva → pupa → adult",
              ["Bee stages: egg, larva, pupa, adult.", "Order the stages."],
            ),
            q1(
              "ag7a-bee-12",
              "standard",
              "Where is the best place to site beehives?",
              mcq(
                [
                  "In a noisy, windy market",
                  "In a quiet, sheltered spot with water and flowers nearby",
                  "On a busy road",
                  "In a damp swamp",
                ],
                1,
              ),
              "In a quiet, sheltered spot with water and flowers nearby",
              ["Hives need quiet shelter and forage.", "Choose the site."],
            ),
            q1(
              "ag7a-bee-13",
              "standard",
              "Why should beekeepers inspect hives regularly?",
              text([
                "to check colony strength, spot diseases and pests early, and see if the queen is laying",
                "regular inspection detects disease, pests and queen problems early",
              ]),
              "To check colony health, detect pests/disease early and confirm the queen is laying",
              ["Inspection finds problems early.", "Explain management."],
            ),
            q1(
              "ag7a-bee-14",
              "standard",
              "What should a beekeeper do if honey is scarce during a dry season?",
              mcq(
                [
                  "Remove all the honeycombs",
                  "Feed sugar syrup or clean water to support the colony",
                  "Move hives to the city",
                  "Sell the bees",
                ],
                1,
              ),
              "Feed sugar syrup or clean water to support the colony",
              ["Supplement feed in drought.", "Choose the action."],
            ),
            q1(
              "ag7a-bee-15",
              "standard",
              "Name two common pests or problems of bee colonies.",
              text([
                "varroa mites and hive beetles",
                "ants and varroa mites",
                "wax moths and ants",
              ]),
              "Varroa mites and hive beetles (or ants, wax moths)",
              ["Varroa and beetles attack hives.", "Name two pests."],
            ),
            bq({
              key: "ag7a-bee-16",
              difficulty: "standard",
              prompt:
                "List three things a beekeeper should do to keep a colony healthy.",
              answer: text([
                "inspect hives regularly, control pests such as varroa, and provide water or syrup in dry seasons",
                "regular inspection, pest control and feeding in drought",
              ]),
              finalAnswer:
                "Regular inspection, pest control and supplementary feeding in dry times",
              steps: [
                ["Give one correct practice.", "Any correct practice.", "A1"],
                ["Give a second correct practice.", "Any correct practice.", "A1"],
                ["Give a third correct practice.", "Any correct practice.", "A1"],
              ],
              notes: ["Accept also: clean equipment, good hive site, queen checks."],
            }),
            q1(
              "ag7a-bee-17",
              "standard",
              "Why is beeswax valuable besides making combs?",
              mcq(
                [
                  "It is eaten by bees only",
                  "It is used to make candles, polishes, cosmetics and medicines",
                  "It is worthless",
                  "It is a type of honey",
                ],
                1,
              ),
              "It is used to make candles, polishes, cosmetics and medicines",
              ["Wax has many uses.", "Explain wax value."],
            ),
            q1(
              "ag7a-bee-18",
              "standard",
              "What happens to a colony if the queen dies and is not replaced?",
              mcq(
                [
                  "The colony stops laying eggs and dies out",
                  "The workers become queens",
                  "The drones take over",
                  "Nothing changes",
                ],
                0,
              ),
              "The colony stops laying eggs and dies out",
              ["Only the queen lays eggs.", "Explain queen loss."],
            ),
            q1(
              "ag7a-bee-19",
              "standard",
              "Why should honey be filtered and packed cleanly before selling?",
              mcq(
                [
                  "To make it weigh more",
                  "To remove wax bits and keep it safe and appealing to buyers",
                  "To make it sour",
                  "To hide its colour",
                ],
                1,
              ),
              "To remove wax bits and keep it safe and appealing to buyers",
              ["Clean packing sells better.", "Explain processing."],
            ),
            q1(
              "ag7a-bee-20",
              "standard",
              "A farmer places hives next to a busy market square. What problem is likely?",
              mcq(
                [
                  "The bees will make more honey",
                  "Noise and disturbance weaken or drive away the colonies",
                  "The hives will be safer",
                  "Nothing bad happens",
                ],
                1,
              ),
              "Noise and disturbance weaken or drive away the colonies",
              ["Quiet sites suit bees.", "Identify the problem."],
            ),
            q1(
              "ag7a-bee-21",
              "advanced",
              "A beekeeper harvests honey every week and finds combs always open, and honey yield keeps dropping. Analyse what is wrong and advise.",
              text([
                "harvesting open combs removes unripe honey and stresses the colony; wait for combs to be capped, harvest less often, leave enough honey for the bees and check for disease or pests",
                "harvest only capped combs, less frequently, leave honey for the colony and check hive health",
              ]),
              "Harvest only capped combs less often, leave honey for bees and check colony health",
              ["Unripe harvest harms the colony.", "Give corrections."],
            ),
            bq({
              key: "ag7a-bee-22",
              difficulty: "advanced",
              prompt:
                "Explain how keeping bees can increase a farmer's crop yields even if the honey is never sold.",
              answer: text([
                "bees pollinate flowers while collecting nectar, transferring pollen between plants so crops set more fruit and seed; this raises yields without any honey sales",
                "bee pollination improves fruit and seed set, raising crop yields",
              ]),
              finalAnswer:
                "Bee pollination raises fruit and seed set, increasing crop yields",
              steps: [
                ["State that bees pollinate crops.", "Bees transfer pollen.", "M1"],
                ["Link pollination to higher yields.", "More fruit/seed means more yield.", "A1"],
              ],
            }),
            q1(
              "ag7a-bee-23",
              "advanced",
              "Which hive is best for a beginner who wants to inspect the colony easily, and why?",
              mcq(
                [
                  "Log hive — it is cheapest",
                  "Langstroth hive — movable frames allow inspection without destroying combs",
                  "Clay pot — it keeps bees warmest",
                  "Hanging basket — it needs no management",
                ],
                1,
              ),
              "Langstroth hive — movable frames allow inspection without destroying combs",
              ["Frames allow inspection.", "Choose the hive."],
            ),
          ],
        }),
      ],
    },
  ],
};
