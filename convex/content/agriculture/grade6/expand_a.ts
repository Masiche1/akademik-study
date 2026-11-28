import { bq, flow, mcq, num, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 6 Agriculture (Upper Primary) — expansion strand.
 * Covers new topics not in the seeded strand: farm animals and their products,
 * animal feeds and nutrition, animal health and disease control, farm
 * structures and animal housing, and beekeeping.
 * Question keys are prefixed "ag6a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const livestockTable = table(
  ["Animal", "Main products", "Housing"],
  [
    ["Cattle (dairy)", "Milk, manure", "Zero-grazing unit or open kraal"],
    ["Goats", "Milk, meat, manure", "Kraal with a shed"],
    ["Sheep", "Meat, wool", "Kraal or pen"],
    ["Poultry", "Eggs, meat, manure", "Poultry house or coop"],
    ["Rabbits", "Meat, manure", "Rabbit hutch"],
    ["Bees", "Honey, wax", "Bee hive"],
  ],
  "Common farm animals in Kenya and what they give",
);

const feedingFlow = flow(
  "Choosing the right feed for an animal",
  [
    ["Identify the animal", "Cattle, goat, poultry, rabbit or pig."],
    ["Check its stage", "Young, pregnant, milking or growing."],
    ["Mix feeds", "Combine roughage, concentrates and supplements."],
    ["Feed correctly", "Give the right amount at the right time."],
    ["Provide water", "Fresh clean water must always be available."],
  ],
  { caption: "Good feeding keeps animals healthy and productive." },
);

const feedTable = table(
  ["Feed type", "Examples", "Main nutrients"],
  [
    ["Roughage", "Grass, hay, silage, crop residues", "Fibre, some energy"],
    ["Concentrates", "Maize bran, dairy meal, layers mash", "Energy and protein"],
    ["Supplements", "Mineral licks, salt", "Vitamins and minerals"],
    ["Succulents", "Napier grass, sweet potato vines", "Moisture and vitamins"],
  ],
  "Types of animal feed",
);

const diseaseTable = table(
  ["Disease", "Animal affected", "Main control measure"],
  [
    ["Newcastle disease", "Poultry", "Vaccination and clean housing"],
    ["Mastitis", "Dairy cows", "Clean milking and udder care"],
    ["Worms", "Goats, sheep, cattle", "Regular deworming"],
    ["Foot-and-mouth", "Cattle, goats, pigs", "Vaccination and quarantine"],
    ["Ticks and fleas", "All livestock", "Dipping and spraying"],
  ],
  "Common animal diseases and how they are controlled",
);

const housingTable = table(
  ["Structure", "Animal kept", "Key features"],
  [
    ["Kraal", "Cattle, goats, sheep", "Fenced enclosure with a shed"],
    ["Zero-grazing unit", "Dairy cattle", "Roofed pen, feeding and milking area"],
    ["Poultry house", "Chickens, ducks", "Ventilated, dry floor, nesting boxes"],
    ["Rabbit hutch", "Rabbits", "Raised wire cages, easy cleaning"],
    ["Pigsty", "Pigs", "Concrete or slatted floor, wallowing area"],
    ["Bee hive", "Bees", "Boxes with frames for comb"],
  ],
  "Farm structures and the animals they house",
);

const beeFlow = flow(
  "Stages in beekeeping",
  [
    ["Site the hives", "Place hives in a quiet, sheltered spot with water nearby."],
    ["Install the colony", "Introduce bees into a hive with frames."],
    ["Manage the hives", "Inspect regularly, control pests, feed if needed."],
    ["Harvest honey", "Remove honeycombs when honey is ripe."],
    ["Process and sell", "Extract honey, pack and sell to buyers."],
  ],
  { caption: "Beekeeping gives honey, wax and helps pollinate crops." },
);

/* ------------------------------------------------------------------ */
/* Strand: Keeping Livestock and Farm Life                           */
/* ------------------------------------------------------------------ */

export const agriculture6ExpandA: StrandSeed = {
  slug: "keeping-livestock-and-farm-life",
  title: "Keeping Livestock and Farm Life",
  subStrands: [
    {
      slug: "keeping-animals",
      title: "Keeping Animals",
      description:
        "Identify common farm animals, the products they give and how they are fed and cared for.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-animals-and-products",
          title: "Farm animals and their products",
          summary:
            "Identify common farm animals in Kenya, the products they give and why farmers keep them.",
          lesson: {
            objectives: [
              "Name common farm animals kept in Kenya",
              "Identify the main products of each animal",
              "Explain why farmers keep different animals",
            ],
            explanation: [
              "Livestock are farm animals that provide products and services to farmers. In Kenya the common livestock are cattle, goats, sheep, pigs, poultry (chickens, ducks, turkeys), rabbits and bees. Each animal gives different products: cattle give milk and meat, goats give milk, meat and manure, sheep give meat and wool, pigs give meat, poultry give eggs and meat, rabbits give meat and manure, and bees give honey and wax.",
              "Farmers keep animals for many reasons. Products like milk, eggs, meat and honey are sold for money or eaten at home. Manure from animals fertilises the soil and improves crop yields. Animals also provide draught power for ploughing, transport and riding, and some are kept for their skins, horns and feathers. Keeping different animals spreads risk — if one product fails, another may succeed.",
              "Farm animals are classified as ruminants and non-ruminants. Ruminants such as cattle, goats and sheep have a special stomach with four chambers that lets them chew cud and digest grass. Non-ruminants like pigs, poultry and rabbits have a simple stomach and need concentrates and greens in their feed.",
              "Different animals need different care. Dairy cattle are usually kept in zero-grazing units where they are fed cut grass and concentrates. Goats and sheep are often grazed on open land or tethered. Poultry need a dry, clean house and a balanced diet of mash and grains. Rabbits are kept in raised hutches. Choosing the right animal depends on the farmer's resources, land, climate and market.",
            ],
            keyFacts: [
              {
                title: "Products",
                statement:
                  "Cattle give milk and meat; goats milk, meat and manure; poultry eggs and meat; bees honey and wax.",
              },
              {
                title: "Why keep animals",
                statement:
                  "For food, money from sales, manure, draught power and skins.",
              },
              {
                title: "Ruminants",
                statement:
                  "Cattle, goats and sheep chew cud; they digest grass well.",
              },
              {
                title: "Risk spreading",
                statement:
                  "Keeping different animals protects the farmer when one product fails.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Nakuru wants milk, eggs and manure for her shamba but has little grazing land. Which animals should she keep and why?",
              steps: [
                "Dairy goats or zero-grazed cows give milk on little land.",
                "Chickens give eggs and manure.",
                "Both produce manure for crops.",
              ],
              answer:
                "Dairy goats or zero-grazed dairy cattle plus poultry — all give products and manure with little grazing land",
            },
            commonMistakes: [
              "Thinking animals are kept only for meat — they also give milk, eggs, manure, draught power and skins",
              "Forgetting that bees are farm animals — they give honey and wax",
              "Thinking all animals eat the same feed — ruminants and non-ruminants need different diets",
            ],
            realLifeLink:
              "Most Kenyan smallholder farms keep a mix — a dairy cow or goats, chickens and sometimes bees — so the family has milk, eggs, manure and income all year round.",
            diagrams: [livestockTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Livestock",
              statement:
                "Farm animals kept by humans for products such as milk, meat, eggs, manure and draught power.",
            },
            {
              kind: "property",
              title: "Ruminants",
              statement:
                "Ruminants chew cud and can live on grass; cattle, goats and sheep are ruminants.",
            },
            {
              kind: "principle",
              title: "Product diversity",
              statement:
                "Different animals give different products; keeping several types spreads risk and income.",
            },
          ],
          questions: [
            q1(
              "ag6a-an-01",
              "foundation",
              "What are livestock?",
              mcq(
                [
                  "Wild animals in the forest",
                  "Farm animals kept for products",
                  "Only large animals like elephants",
                  "Plants grown for food",
                ],
                1,
              ),
              "Farm animals kept for products",
              ["Livestock are kept farm animals.", "Define livestock."],
            ),
            q1(
              "ag6a-an-02",
              "foundation",
              "Which of the following is a product of dairy cattle?",
              mcq(["Wool", "Honey", "Milk", "Eggs"], 2),
              "Milk",
              ["Dairy cattle give milk.", "Recall cattle products."],
            ),
            q1(
              "ag6a-an-03",
              "foundation",
              "Which animal gives both honey and wax?",
              mcq(
                ["Goat", "Chicken", "Rabbit", "Bee"],
                3,
              ),
              "Bee",
              ["Bees give honey and wax.", "Match animal to product."],
            ),
            q1(
              "ag6a-an-04",
              "foundation",
              "What do poultry mainly give a farmer?",
              mcq(
                ["Milk and wool", "Eggs and meat", "Honey and wax", "Manure only"],
                1,
              ),
              "Eggs and meat",
              ["Poultry give eggs and meat.", "Recall poultry products."],
            ),
            q1(
              "ag6a-an-05",
              "foundation",
              "Which group of animals are called ruminants?",
              mcq(
                ["Cattle, goats and sheep", "Pigs, rabbits and poultry", "Dogs, cats and donkeys", "Bees and termites"],
                0,
              ),
              "Cattle, goats and sheep",
              ["Ruminants chew cud.", "Classify animals."],
            ),
            q1(
              "ag6a-an-06",
              "foundation",
              "What is manure?",
              mcq(
                [
                  "Animal waste used to fertilise soil",
                  "A type of animal feed",
                  "A farm tool",
                  "A disease of crops",
                ],
                0,
              ),
              "Animal waste used to fertilise soil",
              ["Manure fertilises soil.", "Define manure."],
            ),
            q1(
              "ag6a-an-07",
              "foundation",
              "Which product do rabbits mainly give?",
              mcq(
                ["Milk and eggs", "Meat and manure", "Honey and wax", "Wool and hides"],
                1,
              ),
              "Meat and manure",
              ["Rabbits give meat and manure.", "Recall rabbit products."],
            ),
            q1(
              "ag6a-an-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Eggs", "Meat", "Milk", "Honey"],
                0,
              ),
              "Eggs",
              ["Poultry give eggs.", "Recall the table."],
              table(
                ["Animal", "Main products"],
                [
                  ["Cattle", "Milk, meat"],
                  ["Poultry", "?"],
                  ["Bees", "Honey, wax"],
                ],
              ),
            ),
            q1(
              "ag6a-an-09",
              "foundation",
              "Which of these is NOT a reason farmers keep animals?",
              mcq(
                [
                  "To get milk, meat or eggs",
                  "To get manure for crops",
                  "To get draught power",
                  "To make the farm look beautiful only",
                ],
                3,
              ),
              "To make the farm look beautiful only",
              ["Animals give products, manure and power.", "List reasons for keeping animals."],
            ),
            q1(
              "ag6a-an-10",
              "foundation",
              "Which animals can use their stomachs to digest grass well?",
              mcq(
                ["Pigs and poultry", "Ruminants like cattle and goats", "Rabbits only", "Cats and dogs"],
                1,
              ),
              "Ruminants like cattle and goats",
              ["Ruminants digest grass.", "Recall digestion."],
            ),
            q1(
              "ag6a-an-11",
              "standard",
              "Explain what is meant by chewing cud.",
              text([
                "ruminants bring food back from the stomach to chew it again; this helps digest grass",
                "chewing cud is re-chewing food from the rumen; it helps digestion",
              ]),
              "Ruminants re-chew food from the stomach to digest grass",
              ["Cud is food brought back for re-chewing.", "Explain the term."],
            ),
            q1(
              "ag6a-an-12",
              "standard",
              "Name two products a farmer can get from keeping goats.",
              text([
                "milk and meat",
                "milk, meat and manure",
                "goats give milk and meat",
              ]),
              "e.g. milk and meat (also manure)",
              ["Goats give milk, meat, manure.", "List two products."],
            ),
            q1(
              "ag6a-an-13",
              "standard",
              "Why is it wise for a farmer to keep more than one type of animal?",
              mcq(
                [
                  "It makes the farm look busy",
                  "It spreads risk and gives several products",
                  "Animals like each other",
                  "It uses more land",
                ],
                1,
              ),
              "It spreads risk and gives several products",
              ["Mixed keeping spreads risk.", "Explain diversification."],
            ),
            q1(
              "ag6a-an-14",
              "standard",
              "Which animals are best kept in a zero-grazing unit?",
              mcq(
                ["Goats and sheep only", "Dairy cattle", "Wild birds", "Fish"],
                1,
              ),
              "Dairy cattle",
              ["Zero-grazing suits dairy cows.", "Match animals to housing."],
            ),
            q1(
              "ag6a-an-15",
              "standard",
              "What is the main advantage of keeping poultry for a family with little land?",
              mcq(
                [
                  "They need no food at all",
                  "They give eggs and meat and need little space",
                  "They can pull ploughs",
                  "They live in trees",
                ],
                1,
              ),
              "They give eggs and meat and need little space",
              ["Poultry need little space.", "Explain advantage."],
            ),
            bq({
              key: "ag6a-an-16",
              difficulty: "standard",
              prompt:
                "Otieno keeps only dairy cows. Give two problems he may face and suggest one way to reduce the risk.",
              answer: text([
                "if milk prices fall or cows fall sick he loses all income; keeping goats or poultry too spreads risk",
                "one product only is risky; add other animals or crops",
              ]),
              finalAnswer: "Single income is risky; diversify with other animals or crops",
              steps: [
                ["Problem", "All income depends on milk prices and cow health.", "M1"],
                ["Solution", "Add goats, poultry or crops to spread risk.", "A1"],
              ],
            }),
            q1(
              "ag6a-an-17",
              "standard",
              "Which of the following is a non-ruminant farm animal?",
              mcq(
                ["Goat", "Sheep", "Pig", "Cow"],
                2,
              ),
              "Pig",
              ["Pigs have a simple stomach.", "Classify ruminants."],
            ),
            q1(
              "ag6a-an-18",
              "standard",
              "What service do donkeys and oxen provide to farmers?",
              mcq(
                [
                  "They lay eggs",
                  "They give draught power for ploughing and transport",
                  "They make honey",
                  "They produce milk only",
                ],
                1,
              ),
              "They give draught power for ploughing and transport",
              ["Draught animals pull ploughs.", "Recall animal services."],
            ),
            q1(
              "ag6a-an-19",
              "standard",
              "Why do farmers use animal manure on their crops?",
              mcq(
                [
                  "It kills all weeds instantly",
                  "It adds nutrients and improves soil structure",
                  "It attracts more pests",
                  "It makes the soil hard",
                ],
                1,
              ),
              "It adds nutrients and improves soil structure",
              ["Manure feeds and improves soil.", "Explain manure use."],
            ),
            bq({
              key: "ag6a-an-20",
              difficulty: "advanced",
              prompt:
                "A farmer with only half an acre wants milk, eggs and manure for the family. Recommend two animals and explain why each suits the small farm.",
              answer: text([
                "dairy goat or zero-grazed cow — gives milk on little land; chickens — give eggs and manure in a small coop",
                "goats and poultry suit small farms; both give products and manure",
              ]),
              finalAnswer: "Dairy goat or zero-grazed cow plus chickens",
              steps: [
                ["Animal one", "Dairy goat or zero-grazed cow for milk on small land.", "M1"],
                ["Animal two", "Chickens for eggs and manure in a small coop.", "A1"],
              ],
            }),
            bq({
              key: "ag6a-an-21",
              difficulty: "advanced",
              prompt:
                "Explain how keeping a mix of animals protects a farming family during a bad season.",
              answer: text([
                "if one product fails — milk price falls or animals fall sick — other products (eggs, meat, manure) still earn or feed the family; risk is spread",
                "diversification means losses in one product are covered by others",
              ]),
              finalAnswer: "Different products spread risk so the family still has income and food",
              steps: [
                ["Idea of risk", "One product can fail through price or disease.", "M1"],
                ["Explanation", "Other products still provide food and income.", "A1"],
              ],
            }),
            q1(
              "ag6a-an-22",
              "advanced",
              "A child says 'Bees are not farm animals because they are wild.' Give two points to correct this statement.",
              text([
                "bees are kept in hives on farms and give honey and wax; they also pollinate crops which helps farmers",
                "bees are managed like livestock and give useful products",
              ]),
              "Bees are kept in hives and give honey, wax and pollination",
              ["Bees are managed for products.", "Correct the statement."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "feeds-and-animal-nutrition",
          title: "Animal feeds and nutrition",
          summary:
            "Describe the types of feed animals need, balanced rations, and how feeding affects animal health and products.",
          lesson: {
            objectives: [
              "Name the types of animal feed",
              "Explain what a balanced ration is",
              "Describe how to feed different animals correctly",
            ],
            explanation: [
              "Animals need food to grow, stay healthy and produce milk, eggs or meat. Animal feed is anything given to animals to eat. Feeds are grouped into roughage, concentrates, supplements and succulents. Roughage is fibrous feed like grass, hay and crop residues — it fills the stomach and is the main feed for ruminants. Concentrates are energy and protein rich feeds like maize bran, dairy meal and layers mash. Supplements like mineral licks and salt provide vitamins and minerals. Succulents like Napier grass and sweet potato vines are juicy feeds rich in moisture and vitamins.",
              "A balanced ration is a mixture of feeds that gives an animal all the nutrients it needs in the right amounts — energy, protein, vitamins, minerals, fibre and water. A balanced diet keeps animals healthy, helps them grow well and increases products. For example, a dairy cow needs grass or hay (roughage), dairy meal (concentrate), mineral lick (supplement) and clean water.",
              "Different animals need different feeds. Ruminants like cattle and goats live mainly on roughage but need concentrates when milk or meat production is high. Non-ruminants like pigs, poultry and rabbits cannot live on grass alone — they need concentrates and greens. Young growing animals, pregnant animals and animals producing milk or eggs need more protein and energy than adult animals at rest.",
              "Feeding must be done correctly. Feed should be fresh and clean — mouldy or rotten feed causes disease. Animals should be fed at regular times with the right amount; underfeeding makes animals thin and reduces products, while overfeeding wastes money and can make animals fat or sick. Clean water must always be available — an animal can survive longer without food than without water.",
            ],
            keyFacts: [
              {
                title: "Roughage",
                statement:
                  "Fibrous feeds like grass and hay; main food for ruminants.",
              },
              {
                title: "Concentrates",
                statement:
                  "Energy and protein feeds like maize bran and dairy meal.",
              },
              {
                title: "Balanced ration",
                statement:
                  "A mix of feeds giving all nutrients in the right amounts.",
              },
              {
                title: "Water",
                statement:
                  "Clean water must always be available to animals.",
              },
            ],
            workedExample: {
              problem:
                "A dairy cow gives little milk. Her feed is only grass. What is missing and what should be added?",
              steps: [
                "Grass is roughage only; milk production needs more energy and protein.",
                "Add concentrates like dairy meal and a mineral lick.",
              ],
              answer:
                "Add concentrates (dairy meal) and mineral supplements — grass alone is not a balanced ration",
            },
            commonMistakes: [
              "Feeding only grass to animals that need concentrates — milk and egg production drops",
              "Giving mouldy or dirty feed — causes disease",
              "Forgetting water — animals need fresh water daily",
              "Overfeeding concentrates — wastes money and can make animals sick",
            ],
            realLifeLink:
              "Zero-grazing dairy farmers in Kenya buy dairy meal and silage to feed their cows because there is no grazing; a balanced ration keeps milk flowing all year.",
            diagrams: [feedTable, feedingFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Animal feed",
              statement:
                "Any food given to livestock, grouped as roughage, concentrates, supplements and succulents.",
            },
            {
              kind: "definition",
              title: "Balanced ration",
              statement:
                "A mixture of feeds supplying all nutrients an animal needs in the right amounts.",
            },
            {
              kind: "principle",
              title: "Feed quality",
              statement:
                "Fresh, clean feed and constant clean water are essential for health and production.",
            },
          ],
          questions: [
            q1(
              "ag6a-feed-01",
              "foundation",
              "What is animal feed?",
              mcq(
                [
                  "Medicine given to animals",
                  "Any food given to livestock to eat",
                  "Water given to animals",
                  "Straw used for bedding",
                ],
                1,
              ),
              "Any food given to livestock to eat",
              ["Feed is food for animals.", "Define feed."],
            ),
            q1(
              "ag6a-feed-02",
              "foundation",
              "Which of these is a roughage feed?",
              mcq(
                ["Maize bran", "Dairy meal", "Hay", "Mineral lick"],
                2,
              ),
              "Hay",
              ["Hay is fibrous roughage.", "Classify feeds."],
            ),
            q1(
              "ag6a-feed-03",
              "foundation",
              "What is a concentrate feed?",
              mcq(
                [
                  "A feed rich in fibre like grass",
                  "A feed rich in energy and protein like maize bran",
                  "A type of drinking water",
                  "Bedding for animals",
                ],
                1,
              ),
              "A feed rich in energy and protein like maize bran",
              ["Concentrates are energy and protein rich.", "Define concentrate."],
            ),
            q1(
              "ag6a-feed-04",
              "foundation",
              "What is a balanced ration?",
              mcq(
                [
                  "Only one type of feed",
                  "A mix of feeds giving all needed nutrients",
                  "The cheapest feed available",
                  "Feed given only once a week",
                ],
                1,
              ),
              "A mix of feeds giving all needed nutrients",
              ["Balanced ration mixes nutrients.", "Define ration."],
            ),
            q1(
              "ag6a-feed-05",
              "foundation",
              "Which feed provides minerals to animals?",
              mcq(
                ["Salt lick", "Dried maize cobs", "Old polythene", "Sand"],
                0,
              ),
              "Salt lick",
              ["Mineral licks give minerals.", "Identify supplements."],
            ),
            q1(
              "ag6a-feed-06",
              "foundation",
              "Which animals can live mainly on grass and other roughage?",
              mcq(
                ["Pigs and poultry", "Cattle, goats and sheep", "Rabbits only", "Fish"],
                1,
              ),
              "Cattle, goats and sheep",
              ["Ruminants live on roughage.", "Match feed to animal."],
            ),
            q1(
              "ag6a-feed-07",
              "foundation",
              "Why must animals always have clean water?",
              mcq(
                [
                  "It makes them sleep more",
                  "Water is needed for digestion, growth and milk",
                  "Water is a type of feed",
                  "Animals do not need water",
                ],
                1,
              ),
              "Water is needed for digestion, growth and milk",
              ["Water is essential for animals.", "Explain water need."],
            ),
            q1(
              "ag6a-feed-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Layers mash", "Silage", "Napier grass", "Salt block"],
                0,
              ),
              "Layers mash",
              ["Layers mash feeds chickens.", "Recall the table."],
              table(
                ["Animal", "Main concentrate feed"],
                [
                  ["Dairy cow", "Dairy meal"],
                  ["Layer chicken", "?"],
                  ["Pig", "Pig mash"],
                ],
              ),
            ),
            q1(
              "ag6a-feed-09",
              "foundation",
              "What is silage?",
              mcq(
                [
                  "Animal feed preserved by fermenting green fodder",
                  "A type of fertiliser",
                  "A fishing net",
                  "Dried fish for animals",
                ],
                0,
              ),
              "Animal feed preserved by fermenting green fodder",
              ["Silage is fermented fodder.", "Define silage."],
            ),
            q1(
              "ag6a-feed-10",
              "foundation",
              "Which is the BEST reason to give layers mash to chickens?",
              mcq(
                [
                  "It makes them fly faster",
                  "It is balanced for egg production",
                  "It stops them from laying",
                  "It is the cheapest feed",
                ],
                1,
              ),
              "It is balanced for egg production",
              ["Layers mash suits egg layers.", "Match feed to purpose."],
            ),
            q1(
              "ag6a-feed-11",
              "standard",
              "A dairy cow eats only grass but gives little milk. Explain why and what should be added.",
              text([
                "grass is roughage only; milk production needs energy and protein so add concentrates like dairy meal and a mineral lick",
                "grass alone is not balanced; add dairy meal and minerals",
              ]),
              "Grass lacks energy and protein; add concentrates and minerals",
              ["Milk needs a balanced ration.", "Diagnose the problem."],
            ),
            q1(
              "ag6a-feed-12",
              "standard",
              "Why do pigs and poultry need concentrates while cattle can live on grass?",
              mcq(
                [
                  "Pigs and poultry are smaller",
                  "They are non-ruminants with simple stomachs and cannot digest grass well",
                  "Cattle refuse concentrates",
                  "Pigs and poultry do not need food",
                ],
                1,
              ),
              "They are non-ruminants with simple stomachs and cannot digest grass well",
              ["Non-ruminants need concentrates.", "Explain digestion difference."],
            ),
            q1(
              "ag6a-feed-13",
              "standard",
              "What is the main problem with feeding mouldy or rotten feed to animals?",
              mcq(
                [
                  "It makes animals grow faster",
                  "It can make animals sick",
                  "It gives animals more energy",
                  "There is no problem",
                ],
                1,
              ),
              "It can make animals sick",
              ["Mouldy feed causes disease.", "Explain feed quality."],
            ),
            q1(
              "ag6a-feed-14",
              "standard",
              "Why do young, pregnant and milk-producing animals need better feed than adult animals at rest?",
              mcq(
                [
                  "They are hungrier only",
                  "They need more energy and protein for growth, babies and milk",
                  "They cannot digest grass",
                  "They need no water",
                ],
                1,
              ),
              "They need more energy and protein for growth, babies and milk",
              ["Production needs more nutrients.", "Explain nutrient needs."],
            ),
            q1(
              "ag6a-feed-15",
              "standard",
              "Which is the correct order of feeds in a balanced ration for a dairy cow?",
              mcq(
                [
                  "Only concentrates",
                  "Roughage plus concentrates plus mineral supplement",
                  "Only water",
                  "Only succulents",
                ],
                1,
              ),
              "Roughage plus concentrates plus mineral supplement",
              ["Balanced ration combines feed types.", "Recall ration parts."],
            ),
            bq({
              key: "ag6a-feed-16",
              difficulty: "standard",
              prompt:
                "A farmer feeds his goats only Napier grass and they are losing weight. Explain two reasons and suggest a better ration.",
              answer: text([
                "Napier grass alone is only roughage; goats need concentrates for energy and protein; add maize bran or dairy meal and a mineral lick",
                "one feed type is not balanced; add concentrates and minerals",
              ]),
              finalAnswer: "Grass alone is unbalanced; add concentrates and mineral lick",
              steps: [
                ["Problem", "Only roughage; missing energy and protein.", "M1"],
                ["Solution", "Add maize bran/dairy meal and mineral lick.", "A1"],
              ],
            }),
            q1(
              "ag6a-feed-17",
              "standard",
              "Which is a succulent feed?",
              mcq(
                ["Dried maize stalks", "Sweet potato vines", "Sand", "Polythene sheets"],
                1,
              ),
              "Sweet potato vines",
              ["Succulents are juicy fresh feeds.", "Identify succulents."],
            ),
            q1(
              "ag6a-feed-18",
              "standard",
              "What happens to a layer chicken fed only maize without layers mash?",
              mcq(
                [
                  "It lays more eggs",
                  "Egg production drops because the diet lacks balanced nutrients",
                  "It grows feathers faster",
                  "Nothing changes",
                ],
                1,
              ),
              "Egg production drops because the diet lacks balanced nutrients",
              ["Unbalanced feed reduces production.", "Link diet to eggs."],
            ),
            q1(
              "ag6a-feed-19",
              "standard",
              "Why should feed be given at regular times?",
              mcq(
                [
                  "Animals like routines",
                  "Regular feeding keeps digestion steady and prevents over or under feeding",
                  "It saves the farmer time only",
                  "Feed spoils faster at night",
                ],
                1,
              ),
              "Regular feeding keeps digestion steady and prevents over or under feeding",
              ["Regular feeding is best practice.", "Explain feeding routine."],
            ),
            bq({
              key: "ag6a-feed-20",
              difficulty: "advanced",
              prompt:
                "A farmer has 10 kg of maize bran and wants to feed 5 dairy cows. Each cow needs 2 kg of concentrate per day. How many days will the feed last, and what should he add to make a complete ration?",
              answer: num(1, "day", 0.01),
              finalAnswer:
                "1 day of concentrate for all five cows (10 kg ÷ 10 kg per day); add roughage like hay or silage and a mineral lick",
              steps: [
                ["Daily need", "5 cows × 2 kg = 10 kg per day.", "M1"],
                ["Days", "10 kg ÷ 10 kg = 1 day.", "M1"],
                ["Complete ration", "Add roughage and mineral supplement.", "A1"],
              ],
              notes: [
                "The numeric answer marks the calculation; full credit also needs roughage and minerals mentioned.",
              ],
            }),
            bq({
              key: "ag6a-feed-21",
              difficulty: "advanced",
              prompt:
                "Compare the feeding of a grazing cow and a zero-grazing dairy cow. Explain two differences.",
              answer: text([
                "a grazing cow eats grass directly from the field; a zero-grazing cow is fed cut grass or silage brought to the pen",
                "zero-grazing cows need more bought concentrates because they cannot graze",
              ]),
              finalAnswer: "Grazing cows eat from pasture; zero-grazing cows are fed cut fodder and concentrates",
              steps: [
                ["Difference one", "Source of roughage: pasture vs cut fodder.", "M1"],
                ["Difference two", "Zero-grazing needs more bought concentrates.", "A1"],
              ],
            }),
            q1(
              "ag6a-feed-22",
              "advanced",
              "A rabbit keeper feeds only maize grains. Predict two health problems and explain why.",
              text([
                "rabbits need fibre and greens; maize only can cause digestive problems and poor growth because the diet lacks roughage and vitamins",
                "lack of fibre and nutrients causes gut problems and weak growth",
              ]),
              "Poor digestion and weak growth from missing fibre and nutrients",
              ["Rabbits need fibre and greens too.", "Link diet to health."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "animal-care",
      title: "Animal Care",
      description:
        "Describe animal health, disease control, and the farm structures used to house livestock.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "animal-health-and-disease-control",
          title: "Animal health and disease control",
          summary:
            "Describe signs of healthy and sick animals, common livestock diseases and how they are prevented and controlled.",
          lesson: {
            objectives: [
              "Identify signs of a healthy animal",
              "Name common livestock diseases and their signs",
              "Explain prevention and control of animal diseases",
            ],
            explanation: [
              "Healthy animals are active, eat well, have bright eyes, a smooth coat or skin, and produce milk or eggs steadily. A sick animal shows signs like loss of appetite, drooping, fever, unusual discharge, coughing, diarrhoea, wounds, limping or a drop in production. Farmers should check their animals every day so sickness is noticed early.",
              "Common livestock diseases in Kenya include Newcastle disease in poultry (sudden deaths, twisted necks), foot-and-mouth in cattle, goats and pigs (sores in the mouth and on the feet), mastitis in dairy cows (swollen, painful udder), worms in goats and sheep (thin animals, diarrhoea), and external parasites like ticks and fleas (sores, restlessness, loss of blood). Many diseases are caused by germs, viruses, parasites and poor feeding or dirty housing.",
              "Disease control has three parts: prevention, treatment and isolation. Prevention is best — vaccinate animals on schedule (chicks get Newcastle vaccine, cattle get foot-and-mouth vaccine), deworm regularly, dip or spray against ticks, keep housing clean and dry, provide good feed and clean water, and quarantine new animals before mixing them with the herd. Sick animals should be separated so disease does not spread, and a vet or animal health assistant should be called for treatment.",
              "Some diseases can pass from animals to people (zoonoses), like rabies and brucellosis. Good hygiene — washing hands after handling animals, boiling milk and cooking meat well — protects people. Keeping records of vaccinations, treatments and deaths helps farmers manage animal health and plan.",
            ],
            keyFacts: [
              {
                title: "Healthy signs",
                statement:
                  "Active, good appetite, bright eyes, smooth coat, steady production.",
              },
              {
                title: "Prevention",
                statement:
                  "Vaccination, deworming, dipping, clean housing and good feed.",
              },
              {
                title: "Isolation",
                statement:
                  "Sick and new animals are kept apart to stop disease spreading.",
              },
              {
                title: "Zoonoses",
                statement:
                  "Some animal diseases can pass to people; hygiene protects both.",
              },
            ],
            workedExample: {
              problem:
                "A farmer buys three new goats and puts them straight into the kraal with his breeding does. What risks does this create and what should he have done?",
              steps: [
                "New animals may carry diseases like worms or FMD.",
                "They should have been quarantined for two weeks and dewormed first.",
              ],
              answer:
                "New animals could bring disease; quarantine and deworm them before mixing",
            },
            commonMistakes: [
              "Waiting until animals are very sick before calling a vet — early treatment saves lives",
              "Skipping vaccination — diseases like Newcastle can wipe out a whole flock",
              "Not isolating sick animals — disease spreads through the herd",
              "Ignoring ticks and worms — they weaken animals and reduce products",
            ],
            realLifeLink:
              "Kenyan farmers vaccinate chicks against Newcastle at hatcheries and dip cattle against ticks every week; county vets run free vaccination campaigns for foot-and-mouth.",
            diagrams: [diseaseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Animal health",
              statement:
                "The condition of an animal's body; healthy animals are active, eat well and produce steadily.",
            },
            {
              kind: "principle",
              title: "Prevention first",
              statement:
                "Vaccination, deworming, dipping and clean housing prevent disease better than treatment.",
            },
            {
              kind: "principle",
              title: "Disease spread",
              statement:
                "Sick and new animals must be isolated; hygiene stops germs passing between animals and to people.",
            },
          ],
          questions: [
            q1(
              "ag6a-hlth-01",
              "foundation",
              "Which of these is a sign of a HEALTHY animal?",
              mcq(
                [
                  "Loss of appetite and drooping",
                  "Bright eyes, good appetite and active movement",
                  "Continuous coughing and wounds",
                  "Very thin body and diarrhoea",
                ],
                1,
              ),
              "Bright eyes, good appetite and active movement",
              ["Healthy animals are active and eat well.", "Identify health signs."],
            ),
            q1(
              "ag6a-hlth-02",
              "foundation",
              "Which disease affects poultry and causes sudden deaths and twisted necks?",
              mcq(
                ["Newcastle disease", "Mastitis", "Foot rot", "Bovine tuberculosis"],
                0,
              ),
              "Newcastle disease",
              ["Newcastle is the big poultry disease.", "Match disease to animal."],
            ),
            q1(
              "ag6a-hlth-03",
              "foundation",
              "What is mastitis?",
              mcq(
                [
                  "A disease of the udder in dairy cows",
                  "A disease of chickens' wings",
                  "A type of animal feed",
                  "A tick that bites goats",
                ],
                0,
              ),
              "A disease of the udder in dairy cows",
              ["Mastitis affects the udder.", "Define mastitis."],
            ),
            q1(
              "ag6a-hlth-04",
              "foundation",
              "What are worms in livestock?",
              mcq(
                [
                  "Helpful creatures in soil",
                  "Parasites inside the animal's gut that make it thin and weak",
                  "A type of grass",
                  "A mineral supplement",
                ],
                1,
              ),
              "Parasites inside the animal's gut that make it thin and weak",
              ["Worms are gut parasites.", "Define worms."],
            ),
            q1(
              "ag6a-hlth-05",
              "foundation",
              "Which of these is a prevention measure for animal disease?",
              mcq(
                [
                  "Wait for the animal to get very sick",
                  "Vaccination on schedule",
                  "Mix sick animals with healthy ones",
                  "Give mouldy feed",
                ],
                1,
              ),
              "Vaccination on schedule",
              ["Vaccines prevent disease.", "Recall prevention."],
            ),
            q1(
              "ag6a-hlth-06",
              "foundation",
              "What does 'quarantine' mean on a farm?",
              mcq(
                [
                  "Killing sick animals",
                  "Keeping new or sick animals apart from the herd",
                  "Selling all the animals",
                  "Washing the kraal",
                ],
                1,
              ),
              "Keeping new or sick animals apart from the herd",
              ["Quarantine isolates animals.", "Define quarantine."],
            ),
            q1(
              "ag6a-hlth-07",
              "foundation",
              "What is deworming?",
              mcq(
                [
                  "Giving animals medicine to kill internal worms",
                  "Cleaning the animal's skin",
                  "Cutting the animal's nails",
                  "Feeding the animal more grass",
                ],
                0,
              ),
              "Giving animals medicine to kill internal worms",
              ["Deworming treats gut worms.", "Define deworming."],
            ),
            q1(
              "ag6a-hlth-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Vaccination", "Clean milking and udder care", "Deworming", "Dipping"],
                1,
              ),
              "Clean milking and udder care",
              ["Mastitis is controlled by clean milking.", "Recall the table."],
              table(
                ["Disease", "Main control measure"],
                [
                  ["Newcastle disease", "Vaccination and clean housing"],
                  ["Mastitis", "?"],
                  ["Worms", "Regular deworming"],
                ],
              ),
            ),
            q1(
              "ag6a-hlth-09",
              "foundation",
              "Which parasites live on the outside of an animal's body?",
              mcq(
                ["Tapeworms only", "Ticks and fleas", "Bacteria only", "Viruses"],
                1,
              ),
              "Ticks and fleas",
              ["Ticks and fleas are external parasites.", "Classify parasites."],
            ),
            q1(
              "ag6a-hlth-10",
              "foundation",
              "Why is foot-and-mouth disease serious for farmers?",
              mcq(
                [
                  "It only affects chickens",
                  "It causes sores and reduces milk and meat production in cattle, goats and pigs",
                  "It makes animals grow faster",
                  "It has no effect on animals",
                ],
                1,
              ),
              "It causes sores and reduces milk and meat production in cattle, goats and pigs",
              ["FMD affects cloven-hoofed animals.", "Explain seriousness."],
            ),
            q1(
              "ag6a-hlth-11",
              "standard",
              "Name two signs that a goat may be sick.",
              text([
                "loss of appetite and drooping; diarrhoea or limping",
                "not eating and weak; coughing or wounds",
              ]),
              "e.g. loss of appetite, drooping, diarrhoea or limping",
              ["Sick animals show behaviour and body changes.", "List two signs."],
            ),
            q1(
              "ag6a-hlth-12",
              "standard",
              "Explain why vaccination is better than treating disease after it appears.",
              mcq(
                [
                  "Vaccines are cheaper always",
                  "Vaccination prevents disease before it starts; treatment only cures some animals and disease may spread",
                  "Vaccines make animals grow bigger",
                  "There is no difference",
                ],
                1,
              ),
              "Vaccination prevents disease before it starts; treatment only cures some animals and disease may spread",
              ["Prevention beats cure.", "Compare prevention and treatment."],
            ),
            q1(
              "ag6a-hlth-13",
              "standard",
              "What should a farmer do first when he notices one chicken is sick in a flock of twenty?",
              mcq(
                [
                  "Sell the whole flock immediately",
                  "Isolate the sick chicken and watch the rest for signs",
                  "Give all chickens more feed",
                  "Ignore it",
                ],
                1,
              ),
              "Isolate the sick chicken and watch the rest for signs",
              ["Isolate sick animals first.", "Choose first action."],
            ),
            q1(
              "ag6a-hlth-14",
              "standard",
              "Why should new animals be quarantined before joining the herd?",
              mcq(
                [
                  "To make them fatter",
                  "They may carry diseases that could spread to healthy animals",
                  "To train them",
                  "Quarantine is not needed",
                ],
                1,
              ),
              "They may carry diseases that could spread to healthy animals",
              ["New animals may bring disease.", "Explain quarantine."],
            ),
            q1(
              "ag6a-hlth-15",
              "standard",
              "Which is a zoonotic disease — one that can pass from animals to people?",
              mcq(
                ["Newcastle disease only", "Rabies", "Mastitis only", "Foot rot"],
                1,
              ),
              "Rabies",
              ["Rabies passes to humans.", "Identify zoonosis."],
            ),
            bq({
              key: "ag6a-hlth-16",
              difficulty: "standard",
              prompt:
                "A dairy farmer's cow has a swollen, painful udder and gives less milk. Name the likely disease, two causes, and two control measures.",
              answer: text([
                "mastitis; caused by dirty udder, unclean milking or injury; control by clean milking, udder care and calling a vet",
                "mastitis from dirty milking; keep udder clean and treat early",
              ]),
              finalAnswer: "Mastitis; prevented by clean milking and udder hygiene",
              steps: [
                ["Disease", "Mastitis — udder infection.", "B1"],
                ["Causes", "Dirty udder, unclean milking, injury.", "M1"],
                ["Control", "Clean milking, udder care, vet treatment.", "A1"],
              ],
            }),
            q1(
              "ag6a-hlth-17",
              "standard",
              "Why do ticks and fleas harm livestock?",
              mcq(
                [
                  "They make animals grow faster",
                  "They suck blood, cause sores and can spread disease",
                  "They help pollinate crops",
                  "They are harmless",
                ],
                1,
              ),
              "They suck blood, cause sores and can spread disease",
              ["External parasites weaken animals.", "Explain harm."],
            ),
            q1(
              "ag6a-hlth-18",
              "standard",
              "What is the role of an animal health assistant or vet?",
              mcq(
                [
                  "They only sell feed",
                  "They diagnose diseases and give treatment or advice",
                  "They build kraals",
                  "They harvest crops",
                ],
                1,
              ),
              "They diagnose diseases and give treatment or advice",
              ["Vets treat sick animals.", "Define the role."],
            ),
            q1(
              "ag6a-hlth-19",
              "standard",
              "Why is it important to keep records of vaccinations and treatments?",
              mcq(
                [
                  "Records are only for fun",
                  "They help the farmer know what was done and plan future care",
                  "They make animals sick",
                  "They are not needed",
                ],
                1,
              ),
              "They help the farmer know what was done and plan future care",
              ["Records support animal management.", "Explain record keeping."],
            ),
            bq({
              key: "ag6a-hlth-20",
              difficulty: "advanced",
              prompt:
                "During the rainy season, many goats in a herd start limping and losing condition. Suggest two possible causes and three steps the farmer should take.",
              answer: text([
                "causes: foot rot from wet muddy ground or worms; steps: separate lame goats, clean and treat feet, deworm and improve the kraal floor",
                "wet ground causes foot disease and worms weaken animals; isolate, treat and deworm",
              ]),
              finalAnswer: "Foot rot or worms; isolate, treat feet, deworm and fix housing",
              steps: [
                ["Cause one", "Wet ground causing foot rot.", "M1"],
                ["Cause two", "Internal worms or ticks.", "M1"],
                ["Steps", "Isolate, treat feet, deworm, improve kraal.", "A1"],
              ],
            }),
            bq({
              key: "ag6a-hlth-21",
              difficulty: "advanced",
              prompt:
                "Explain why 'an ounce of prevention is worth a pound of cure' applies to livestock farming, using two examples.",
              answer: text([
                "vaccinating chicks prevents Newcastle which could kill a whole flock; deworming and dipping prevent weakness and disease that treatment cannot fully undo",
                "prevention (vaccines, deworming, clean housing) avoids losses that treatment cannot recover",
              ]),
              finalAnswer: "Vaccination and deworming prevent losses that treatment cannot undo",
              steps: [
                ["Principle", "Preventing disease is cheaper than treating it.", "M1"],
                ["Examples", "Newcastle vaccine, deworming/dipping.", "A1"],
              ],
            }),
            q1(
              "ag6a-hlth-22",
              "advanced",
              "A farmer says 'I will only call the vet when many animals are dead.' Explain two reasons why this approach is wrong.",
              text([
                "by then disease has spread and most animals are lost; early treatment saves animals and is cheaper",
                "waiting loses animals and spreads disease; early signs should be treated",
              ]),
              "Waiting lets disease spread and lose animals; treat early",
              ["Early treatment saves animals.", "Criticise the approach."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-structures-and-animal-housing",
          title: "Farm structures and animal housing",
          summary:
            "Describe the structures used to house different animals and the features good housing must have.",
          lesson: {
            objectives: [
              "Identify farm structures for different animals",
              "Describe the features of good animal housing",
              "Explain why housing affects animal health and products",
            ],
            explanation: [
              "Farm structures are buildings and enclosures built to house animals, store feed and protect them from weather and theft. Each animal needs a suitable structure. Cattle, goats and sheep are kept in kraals — fenced enclosures with a raised shed — or in zero-grazing units which are roofed pens with feeding and milking areas. Pigs are kept in a pigsty with a concrete or slatted floor and a wallowing area. Chickens are kept in a poultry house or coop with nesting boxes, perches and good ventilation. Rabbits are kept in raised hutches made of wire cages. Beekeepers use hives — stacked boxes with frames for the comb.",
              "Good animal housing has certain features. It must be dry — damp floors cause foot rot, pneumonia and worms. It must be well ventilated so air circulates and removes ammonia fumes from urine and dung, but draught-free so animals do not catch cold. Floors should be easy to clean — concrete, slatted or raised wire floors let dung and urine be washed away. There must be enough space for each animal to move, lie down and feed without crowding, which spreads disease. It should be secure — strong fences and walls keep animals in and predators like dogs and hyenas out.",
              "Housing directly affects health and production. Clean, dry, well-ventilated housing reduces disease and stress, so animals eat well, grow well and produce more milk or eggs. Overcrowded or dirty housing spreads disease quickly. A good brooder — a warm box for young chicks — keeps chicks alive in cold weather. The location matters too: housing should be on higher ground that drains well, away from waterlogged areas and not too close to the house where smells and flies bother people.",
              "Farm structures also include feed stores and dipping structures. Feed stores keep maize, concentrates and hay dry and safe from rats and weevils. A dip or spray race is used to treat cattle against ticks. Manure pits collect animal waste so it can rot into fertiliser for crops. Building and maintaining these structures is part of good farm management.",
            ],
            keyFacts: [
              {
                title: "Kraal",
                statement:
                  "Fenced enclosure with a shed for cattle, goats and sheep.",
              },
              {
                title: "Zero-grazing unit",
                statement:
                  "Roofed pen for dairy cattle with feeding and milking areas.",
              },
              {
                title: "Housing features",
                statement:
                  "Dry, ventilated, easy to clean, enough space, secure.",
              },
              {
                title: "Brooder",
                statement:
                  "Warm box that keeps young chicks alive in cold weather.",
              },
            ],
            workedExample: {
              problem:
                "A poultry farmer keeps 200 chickens in a small, damp, crowded house. Give three problems this creates and three improvements.",
              steps: [
                "Damp and crowded housing spreads disease like coccidiosis.",
                "Improve ventilation, use a raised dry floor, and reduce numbers or enlarge the house.",
              ],
              answer:
                "Disease spreads in damp crowded housing; ventilate, dry the floor and reduce crowding",
            },
            commonMistakes: [
              "Keeping animals in damp, dirty housing — causes disease",
              "Overcrowding — animals fight, get stressed and spread germs",
              "No ventilation — ammonia builds up and animals get sick",
              "Building on waterlogged ground — feet and hooves rot",
            ],
            realLifeLink:
              "Kenyan dairy farmers build zero-grazing units with concrete floors and feeding troughs; chicken farmers raise poultry houses on stilts with wire floors to keep out rats and keep the floor dry.",
            diagrams: [housingTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm structure",
              statement:
                "A building or enclosure for housing animals or storing farm inputs.",
            },
            {
              kind: "property",
              title: "Good housing",
              statement:
                "Dry, ventilated, cleanable, spacious and secure.",
            },
            {
              kind: "principle",
              title: "Housing and health",
              statement:
                "Clean dry housing reduces disease and improves growth and production.",
            },
          ],
          questions: [
            q1(
              "ag6a-hs-01",
              "foundation",
              "What is a kraal?",
              mcq(
                [
                  "A type of animal feed",
                  "A fenced enclosure with a shed for cattle, goats or sheep",
                  "A tool for ploughing",
                  "A market for selling milk",
                ],
                1,
              ),
              "A fenced enclosure with a shed for cattle, goats or sheep",
              ["Kraals house ruminants.", "Define kraal."],
            ),
            q1(
              "ag6a-hs-02",
              "foundation",
              "Which structure is used for keeping chickens?",
              mcq(
                ["Kraal", "Poultry house or coop", "Pigsty", "Bee hive"],
                1,
              ),
              "Poultry house or coop",
              ["Chickens need a poultry house.", "Match structure to animal."],
            ),
            q1(
              "ag6a-hs-03",
              "foundation",
              "What is a zero-grazing unit?",
              mcq(
                [
                  "A field where cows graze freely",
                  "A roofed pen where dairy cattle are fed cut fodder",
                  "A pond for fish",
                  "A market shed",
                ],
                1,
              ),
              "A roofed pen where dairy cattle are fed cut fodder",
              ["Zero-grazing keeps cows indoors.", "Define zero-grazing."],
            ),
            q1(
              "ag6a-hs-04",
              "foundation",
              "Which animal is kept in a pigsty?",
              mcq(["Goat", "Chicken", "Pig", "Rabbit"], 2),
              "Pig",
              ["Pigsty houses pigs.", "Match animal to structure."],
            ),
            q1(
              "ag6a-hs-05",
              "foundation",
              "What is a brooder?",
              mcq(
                [
                  "A tool for castrating animals",
                  "A warm box that keeps young chicks alive",
                  "A type of fence",
                  "A store for hay",
                ],
                1,
              ),
              "A warm box that keeps young chicks alive",
              ["Brooders warm chicks.", "Define brooder."],
            ),
            q1(
              "ag6a-hs-06",
              "foundation",
              "Which of these is a feature of GOOD animal housing?",
              mcq(
                [
                  "Damp floors and no air",
                  "Dry, ventilated and easy to clean",
                  "Overcrowded pens",
                  "Mud everywhere",
                ],
                1,
              ),
              "Dry, ventilated and easy to clean",
              ["Good housing is dry and airy.", "Recall housing features."],
            ),
            q1(
              "ag6a-hs-07",
              "foundation",
              "Why should animal housing be well ventilated?",
              mcq(
                [
                  "To keep animals warm only",
                  "To remove stale air and ammonia fumes from urine and dung",
                  "To let rain in",
                  "Ventilation is not important",
                ],
                1,
              ),
              "To remove stale air and ammonia fumes from urine and dung",
              ["Ventilation removes harmful gases.", "Explain ventilation."],
            ),
            q1(
              "ag6a-hs-08",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                ["Raised wire cages", "Kraal", "Poultry house", "Bee hive"],
                0,
              ),
              "Raised wire cages",
              ["Rabbit hutches use wire cages.", "Recall the table."],
              table(
                ["Structure", "Key features"],
                [
                  ["Poultry house", "Ventilated, dry floor"],
                  ["Rabbit hutch", "?"],
                  ["Pigsty", "Concrete floor, wallowing area"],
                ],
              ),
            ),
            q1(
              "ag6a-hs-09",
              "foundation",
              "Where should farm structures like kraals be built?",
              mcq(
                [
                  "In the middle of a swamp",
                  "On higher, well-drained ground",
                  "On top of the roof",
                  "Inside the maize field",
                ],
                1,
              ),
              "On higher, well-drained ground",
              ["High ground drains water.", "Choose the site."],
            ),
            q1(
              "ag6a-hs-10",
              "foundation",
              "What is a feed store for?",
              mcq(
                [
                  "To keep animals warm",
                  "To keep feed dry and safe from rats and weevils",
                  "To house calves",
                  "To sell animals",
                ],
                1,
              ),
              "To keep feed dry and safe from rats and weevils",
              ["Feed stores protect feed.", "Define feed store."],
            ),
            q1(
              "ag6a-hs-11",
              "standard",
              "Why is a concrete or slatted floor better than a mud floor in a pigsty?",
              mcq(
                [
                  "It looks nicer only",
                  "It stays dry and is easy to clean, so pigs stay healthy",
                  "It makes pigs grow slower",
                  "Mud floors are always better",
                ],
                1,
              ),
              "It stays dry and is easy to clean, so pigs stay healthy",
              ["Dry clean floors prevent disease.", "Compare floors."],
            ),
            q1(
              "ag6a-hs-12",
              "standard",
              "Explain why overcrowding animals in a small house is dangerous.",
              mcq(
                [
                  "It makes them sleep more",
                  "Animals fight, get stressed and spread disease quickly",
                  "It saves feed",
                  "It helps them grow faster",
                ],
                1,
              ),
              "Animals fight, get stressed and spread disease quickly",
              ["Crowding spreads disease.", "Explain the danger."],
            ),
            q1(
              "ag6a-hs-13",
              "standard",
              "What is the main purpose of a fence around a kraal?",
              mcq(
                [
                  "To make the farm beautiful",
                  "To keep animals in and predators out",
                  "To grow crops",
                  "To store water",
                ],
                1,
              ),
              "To keep animals in and predators out",
              ["Fences protect livestock.", "Explain fencing."],
            ),
            q1(
              "ag6a-hs-14",
              "standard",
              "Why do young chicks need a brooder during cold weather?",
              mcq(
                [
                  "Chicks are too big for the house",
                  "Chicks cannot regulate their body temperature and would die of cold",
                  "Brooders are used for feeding",
                  "Chicks do not need warmth",
                ],
                1,
              ),
              "Chicks cannot regulate their body temperature and would die of cold",
              ["Chicks need warmth to survive.", "Explain brooder use."],
            ),
            q1(
              "ag6a-hs-15",
              "standard",
              "Which of these structures is used to treat cattle against ticks?",
              mcq(
                ["Poultry house", "Dip or spray race", "Rabbit hutch", "Bee hive"],
                1,
              ),
              "Dip or spray race",
              ["Dips treat ticks.", "Identify the structure."],
            ),
            bq({
              key: "ag6a-hs-16",
              difficulty: "standard",
              prompt:
                "A farmer builds a goat kraal on flat, waterlogged ground. Give two problems this causes and two ways to fix them.",
              answer: text([
                "waterlogged ground makes hooves and legs rot and breeds parasites; build on raised ground with a concrete or gravel floor and good drainage",
                "wet ground causes foot rot; raise the floor and improve drainage",
              ]),
              finalAnswer: "Wet ground causes rot; raise floor and improve drainage",
              steps: [
                ["Problem", "Waterlogged ground rots hooves and breeds parasites.", "M1"],
                ["Fix", "Build on higher ground with drainage and a dry floor.", "A1"],
              ],
            }),
            q1(
              "ag6a-hs-17",
              "standard",
              "Why should rabbit hutches be raised off the ground?",
              mcq(
                [
                  "To let rabbits see better",
                  "To keep them dry, clean and safe from predators and rats",
                  "Rabbits cannot climb",
                  "To save space only",
                ],
                1,
              ),
              "To keep them dry, clean and safe from predators and rats",
              ["Raised hutches protect rabbits.", "Explain the design."],
            ),
            q1(
              "ag6a-hs-18",
              "standard",
              "What feature should a poultry house have to keep chickens healthy?",
              mcq(
                [
                  "Dark, damp and crowded",
                  "Dry floor, good ventilation, nesting boxes and perches",
                  "No windows at all",
                  "A mud floor",
                ],
                1,
              ),
              "Dry floor, good ventilation, nesting boxes and perches",
              ["Good poultry housing is dry and airy.", "List features."],
            ),
            q1(
              "ag6a-hs-19",
              "standard",
              "Why are manure pits built on farms?",
              mcq(
                [
                  "To store water",
                  "To collect animal waste so it rots into fertiliser for crops",
                  "To keep animals",
                  "They are not needed",
                ],
                1,
              ),
              "To collect animal waste so it rots into fertiliser for crops",
              ["Manure pits recycle waste.", "Explain manure pits."],
            ),
            bq({
              key: "ag6a-hs-20",
              difficulty: "advanced",
              prompt:
                "Compare a kraal and a zero-grazing unit for keeping dairy cattle. Give two differences and say which suits a farmer with no grazing land.",
              answer: text([
                "a kraal is an open fenced enclosure where animals may graze; a zero-grazing unit is a roofed pen where feed is brought in",
                "zero-grazing suits a farmer with no grazing land because all feed is brought to the animals",
              ]),
              finalAnswer: "Kraal is open grazing; zero-grazing is roofed feeding — zero-grazing suits no-grazing farmers",
              steps: [
                ["Difference one", "Open vs roofed structure.", "M1"],
                ["Difference two", "Grazing vs brought feed.", "M1"],
                ["Choice", "Zero-grazing for no grazing land.", "A1"],
              ],
            }),
            bq({
              key: "ag6a-hs-21",
              difficulty: "advanced",
              prompt:
                "A farmer's poultry die in large numbers every cold, wet season. The house has a mud floor, no windows and is overcrowded. Explain how each fault contributes to deaths and suggest improvements.",
              answer: text([
                "mud floor stays wet and breeds germs; no windows means no ventilation so ammonia builds up; overcrowding spreads disease; improve by raising the floor, adding ventilation, and reducing numbers",
                "wet floor, poor air and crowding all spread disease; fix floor, ventilate and reduce crowding",
              ]),
              finalAnswer: "Wet floor, poor ventilation and crowding spread disease; fix all three",
              steps: [
                ["Fault one", "Mud floor breeds germs.", "M1"],
                ["Fault two", "No ventilation builds ammonia; crowding spreads disease.", "M1"],
                ["Improvement", "Raised dry floor, ventilation, fewer birds.", "A1"],
              ],
            }),
            q1(
              "ag6a-hs-22",
              "advanced",
              "Explain why keeping farm structures clean is as important as feeding animals well.",
              text([
                "dirty housing breeds germs and parasites that cause disease, so even well-fed animals fall sick; clean housing protects health and products",
                "disease from dirty housing wastes the feed given; cleanliness prevents sickness",
              ]),
              "Dirty housing breeds disease that wastes good feed",
              ["Cleanliness prevents disease.", "Link housing to health."],
            ),
          ],
        }),
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "beekeeping",
          title: "Beekeeping",
          summary:
            "Describe what bees give, how beehives are managed, and the steps of harvesting honey.",
          lesson: {
            objectives: [
              "Explain the benefits of keeping bees",
              "Describe how bee hives are set up and managed",
              "Explain how honey is harvested and sold",
            ],
            explanation: [
              "Beekeeping is the keeping of bees in hives to get honey, wax and other products. Bees are important farm 'animals' — besides honey, they pollinate crops like maize, beans, fruits and vegetables, which helps the farmer's crops set seed and fruit better. Many Kenyan farmers keep a few hives beside their shamba.",
              "Bees live in colonies inside a hive — a stack of wooden boxes with frames where the bees build combs of wax cells. The colony has three castes: the queen (lays all the eggs), the drones (male bees) and the worker bees (do all the work — collecting nectar and pollen, feeding the young and guarding the hive). A healthy colony has tens of thousands of workers.",
              "Hives are sited in a quiet, sheltered place with water nearby and flowering plants around for forage. The beekeeper inspects hives regularly to check the queen is laying, to control pests like ants, mites and hive beetles, and to feed sugar syrup if there is little flower nectar. Protective gear — veil, gloves and smoker — is worn when opening hives because bees sting to defend the colony.",
              "Honey is harvested when the combs are capped with wax — a sign the honey is ripe. The beekeeper removes the honeycombs, scrapes off the wax caps and spins or presses out the honey. The honey is then strained, packed in clean jars or bottles and sold to neighbours, shops or cooperatives. The remaining wax is used for candles, polish and medicine. Good beekeepers keep records of harvests and sales.",
            ],
            keyFacts: [
              {
                title: "Bee products",
                statement: "Honey and wax; bees also pollinate crops.",
              },
              {
                title: "Castes",
                statement: "Queen lays eggs; drones are male; workers do the work.",
              },
              {
                title: "Hive site",
                statement: "Quiet, sheltered spot with water and flowering plants.",
              },
              {
                title: "Harvest sign",
                statement: "Honeycombs capped with wax mean honey is ripe.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to start beekeeping but his only space is beside a busy footpath. What should he consider and what protective gear does he need?",
              steps: [
                "Hives need a quiet spot — move them away from the path to avoid stinging people.",
                "Wear a veil, gloves and use a smoker when opening hives.",
              ],
              answer:
                "Site hives in a quiet place away from people and wear protective gear",
            },
            commonMistakes: [
              "Opening hives without protection — bees sting and the colony may abscond",
              "Harvesting honey before combs are capped — the honey is not ripe",
              "Siting hives near paths or schools — stings cause problems",
              "Ignoring pests like hive beetles — they destroy combs and honey",
            ],
            realLifeLink:
              "Kenya has a strong beekeeping industry — groups like the Kenya Bee keepers supply honey to supermarkets and export markets, and many schools keep hives as club projects.",
            diagrams: [beeFlow, livestockTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Beekeeping",
              statement:
                "Keeping bees in hives to get honey, wax and to help pollinate crops.",
            },
            {
              kind: "property",
              title: "Colony castes",
              statement:
                "A colony has a queen, drones and worker bees with different roles.",
            },
            {
              kind: "principle",
              title: "Harvest timing",
              statement:
                "Honey is harvested only when combs are capped with wax.",
            },
          ],
          questions: [
            q1(
              "ag6a-bee-01",
              "foundation",
              "What is beekeeping?",
              mcq(
                [
                  "Keeping bees in hives to get honey and wax",
                  "Growing bees as pets",
                  "Selling honey only",
                  "Killing bees for their wax",
                ],
                0,
              ),
              "Keeping bees in hives to get honey and wax",
              ["Beekeeping keeps bees for products.", "Define beekeeping."],
            ),
            q1(
              "ag6a-bee-02",
              "foundation",
              "Which of these is a product of bees?",
              mcq(["Milk", "Honey", "Eggs", "Meat"], 1),
              "Honey",
              ["Bees give honey and wax.", "Recall bee products."],
            ),
            q1(
              "ag6a-bee-03",
              "foundation",
              "What is the main job of worker bees in a hive?",
              mcq(
                [
                  "Lay all the eggs",
                  "Collect nectar and pollen and feed the young",
                  "Guard the queen only",
                  "They do nothing",
                ],
                1,
              ),
              "Collect nectar and pollen and feed the young",
              ["Workers do the colony work.", "Identify the caste."],
            ),
            q1(
              "ag6a-bee-04",
              "foundation",
              "Which bee in the colony lays the eggs?",
              mcq(
                ["Worker bee", "Drone", "Queen bee", "Honey bee"],
                2,
              ),
              "Queen bee",
              ["The queen lays eggs.", "Match caste to role."],
            ),
            q1(
              "ag6a-bee-05",
              "foundation",
              "What is a beehive?",
              mcq(
                [
                  "A box with frames where bees build combs",
                  "A type of crop",
                  "A tool for harvesting maize",
                  "A fence for goats",
                ],
                0,
              ),
              "A box with frames where bees build combs",
              ["Hives house bee colonies.", "Define hive."],
            ),
            q1(
              "ag6a-bee-06",
              "foundation",
              "Why is it good to keep bees near a crop farm?",
              mcq(
                [
                  "Bees eat the crops",
                  "Bees pollinate crops which helps them fruit and set seed",
                  "Bees steal the harvest",
                  "It makes no difference",
                ],
                1,
              ),
              "Bees pollinate crops which helps them fruit and set seed",
              ["Bees help pollination.", "Explain the benefit."],
            ),
            q1(
              "ag6a-bee-07",
              "foundation",
              "What protective gear should a beekeeper wear when opening hives?",
              mcq(
                [
                  "Nothing special",
                  "Veil, gloves and a smoker",
                  "A raincoat only",
                  "A helmet",
                ],
                1,
              ),
              "Veil, gloves and a smoker",
              ["Protection prevents stings.", "Recall safety gear."],
            ),
            q1(
              "ag6a-bee-08",
              "foundation",
              "Study the flow. Which of the following completes the cell marked ?",
              mcq(
                ["Sell the bees", "Harvest honey", "Plant crops", "Build a kraal"],
                1,
              ),
              "Harvest honey",
              ["Honey is harvested from capped combs.", "Recall the flow."],
              flow(
                "Stages in beekeeping",
                [
                  ["Site the hives", "Place hives in a quiet, sheltered spot."],
                  ["Manage the hives", "Inspect regularly and control pests."],
                  ["?", "Remove honeycombs when honey is ripe."],
                ],
              ),
            ),
            q1(
              "ag6a-bee-09",
              "foundation",
              "Where should bee hives be sited?",
              mcq(
                [
                  "In the middle of a busy path",
                  "In a quiet, sheltered spot with water and flowers nearby",
                  "Inside the house",
                  "On the roof",
                ],
                1,
              ),
              "In a quiet, sheltered spot with water and flowers nearby",
              ["Quiet sites keep bees calm.", "Choose the site."],
            ),
            q1(
              "ag6a-bee-10",
              "foundation",
              "What does wax from the hive get used for?",
              mcq(
                [
                  "Only for eating",
                  "Candles, polish and medicine",
                  "Only for building",
                  "It is wasted",
                ],
                1,
              ),
              "Candles, polish and medicine",
              ["Wax has many uses.", "Recall wax uses."],
            ),
            q1(
              "ag6a-bee-11",
              "standard",
              "Explain why honey should only be harvested when combs are capped with wax.",
              mcq(
                [
                  "Capped combs look nice",
                  "Wax caps show the honey is ripe and ready to harvest",
                  "It is easier to sell",
                  "Bees prefer it",
                ],
                1,
              ),
              "Wax caps show the honey is ripe and ready to harvest",
              ["Caps signal ripe honey.", "Explain timing."],
            ),
            q1(
              "ag6a-bee-12",
              "standard",
              "What is the role of the queen bee in the colony?",
              mcq(
                [
                  "Collect nectar",
                  "Lay all the eggs to keep the colony growing",
                  "Guard the hive entrance",
                  "Make honey",
                ],
                1,
              ),
              "Lay all the eggs to keep the colony growing",
              ["The queen is the only layer.", "Identify her role."],
            ),
            q1(
              "ag6a-bee-13",
              "standard",
              "Why should a beekeeper inspect hives regularly?",
              mcq(
                [
                  "To count the bees for fun",
                  "To check the queen, control pests and feed if nectar is short",
                  "To take honey every day",
                  "It is not needed",
                ],
                1,
              ),
              "To check the queen, control pests and feed if nectar is short",
              ["Regular checks keep colonies healthy.", "Explain inspection."],
            ),
            q1(
              "ag6a-bee-14",
              "standard",
              "Name two pests that can damage bee hives.",
              text([
                "ants and hive beetles",
                "mites and hive beetles",
                "ants, mites and hive beetles",
              ]),
              "e.g. ants and hive beetles (also mites)",
              ["Hive pests destroy combs.", "Name two pests."],
            ),
            q1(
              "ag6a-bee-15",
              "standard",
              "What should a beekeeper do if there is little flower nectar around the hives?",
              mcq(
                [
                  "Move the hives every day",
                  "Feed the bees sugar syrup",
                  "Close the hives forever",
                  "Ignore it",
                ],
                1,
              ),
              "Feed the bees sugar syrup",
              ["Syrup replaces missing nectar.", "Choose the action."],
            ),
            bq({
              key: "ag6a-bee-16",
              difficulty: "standard",
              prompt:
                "After harvesting honey, a farmer finds the combs are full of small worm-like pests. Name the likely problem and two steps he should take next season.",
              answer: text([
                "hive beetles or wax moth larvae; keep hives clean, reduce entrances, use traps and harvest on time so no honey is left behind",
                "pests like hive beetles; clean hives and harvest fully",
              ]),
              finalAnswer: "Hive beetles or wax moths; clean hives and harvest fully",
              steps: [
                ["Problem", "Hive beetles or wax moth larvae infested combs.", "M1"],
                ["Steps", "Clean hives, harvest fully, use traps.", "A1"],
              ],
            }),
            q1(
              "ag6a-bee-17",
              "standard",
              "Why is a smoker used when opening a bee hive?",
              mcq(
                [
                  "To keep bees warm",
                  "The smoke calms the bees and makes them less likely to sting",
                  "To feed the bees",
                  "To light the hive",
                ],
                1,
              ),
              "The smoke calms the bees and makes them less likely to sting",
              ["Smoke calms bees.", "Explain smoker use."],
            ),
            q1(
              "ag6a-bee-18",
              "standard",
              "How does honey get from the flower to the hive?",
              mcq(
                [
                  "Worker bees collect nectar and pollen and carry them back",
                  "The queen flies out",
                  "Rain washes it in",
                  "The farmer pours it in",
                ],
                0,
              ),
              "Worker bees collect nectar and pollen and carry them back",
              ["Workers forage for nectar.", "Explain the process."],
            ),
            q1(
              "ag6a-bee-19",
              "standard",
              "What is the first step in harvesting honey?",
              mcq(
                [
                  "Selling the jars",
                  "Checking that combs are capped with wax",
                  "Washing the bees",
                  "Opening the hive at night",
                ],
                1,
              ),
              "Checking that combs are capped with wax",
              ["Check ripeness first.", "Recall harvest steps."],
            ),
            bq({
              key: "ag6a-bee-20",
              difficulty: "advanced",
              prompt:
                "A farmer harvests 20 litres of honey and sells 12 litres at KSh 300 per litre. Calculate his income and explain one way he could earn more from bees.",
              answer: num(3600, "KSh", 1),
              finalAnswer:
                "KSh 3,600 from sales; sell the remaining 8 litres or sell wax and honey products",
              steps: [
                ["Income", "12 litres × KSh 300 = KSh 3,600.", "M1"],
                ["More income", "Sell remaining honey or beeswax products.", "A1"],
              ],
            }),
            bq({
              key: "ag6a-bee-21",
              difficulty: "advanced",
              prompt:
                "Explain two ways beekeeping benefits a crop farmer besides the sale of honey.",
              answer: text([
                "bees pollinate crops which increases fruit set and yield; the farmer also earns from selling honey and wax",
                "pollination improves crop yields; honey and wax add income",
              ]),
              finalAnswer: "Pollination raises yields; honey and wax add income",
              steps: [
                ["Benefit one", "Pollination improves crop yields.", "M1"],
                ["Benefit two", "Honey and wax sales add income.", "A1"],
              ],
            }),
            q1(
              "ag6a-bee-22",
              "advanced",
              "A beginner beekeeper says 'If I open the hive every day I will get more honey.' Explain why this is wrong and what he should do instead.",
              text([
                "opening hives too often disturbs the colony, stresses bees and reduces honey; inspect only when needed, keep the hive calm and harvest on time",
                "frequent opening stresses bees and lowers production; inspect regularly but not daily",
              ]),
              "Frequent opening stresses bees; inspect when needed and harvest on time",
              ["Minimal disturbance is best.", "Correct the idea."],
            ),
          ],
        }),
      ],
    },
  ],
};
