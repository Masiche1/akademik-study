import { bq, mcq, num, q1, table, text, makeConcept } from "../../_bulk.ts";
import type { StrandSeed } from "../../types.ts";

/* KICD Grade 4 Agriculture (Upper Primary) — expansion strand.
 * Covers new topics: farm tools and equipment, sources of farm power,
 * poultry keeping, water for farming and farm records.
 * Question keys are prefixed "ag4a-" to stay globally unique. */

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const toolTable = table(
  ["Tool", "Main job", "How it is used"],
  [
    ["Jembe", "Digging and weeding", "Swing it to turn the soil or cut weeds"],
    ["Panga", "Clearing and cutting", "Chop weeds, grass and small branches"],
    [
      "Rake",
      "Gathering and levelling",
      "Pull it to collect leaves or level soil",
    ],
    ["Dibble", "Making planting holes", "Press it into the soil to make holes"],
    [
      "Wheelbarrow",
      "Carrying loads",
      "Push or pull it to move manure and crops",
    ],
  ],
  "Common hand tools used on a Kenyan farm",
);

const powerFlow = table(
  ["Source of power", "Example", "Best used for"],
  [
    ["Human power", "Hands and muscles", "Weeding, planting and picking"],
    [
      "Animal power",
      "Ox or donkey pulling a plough",
      "Ploughing and transporting loads",
    ],
    [
      "Mechanical power",
      "Tractor or combine harvester",
      "Ploughing, harvesting and spraying",
    ],
    [
      "Other power",
      "Wind, water or solar energy",
      "Pumping water and drying crops",
    ],
  ],
  "Sources of farm power",
);

const poultryTable = table(
  ["Need", "Why it matters"],
  [
    ["Clean house", "Keeps birds healthy and free from diseases"],
    ["Good food", "Layers need layer mash to lay many eggs"],
    ["Clean water", "Birds drink a lot and need fresh water daily"],
    ["Protection", "A fence keeps away dogs, foxes and thieves"],
    ["Clean nests", "Fresh nesting material gives clean eggs"],
  ],
  "What poultry need to stay healthy and productive",
);

const waterTable = table(
  ["Water source", "Example", "How it is used on the farm"],
  [
    [
      "Rain",
      "Rainfall in the rainy seasons",
      "Water for crops that grow in open fields",
    ],
    [
      "Rivers and streams",
      "Rivers like the Tana and streams in highlands",
      "Drawn by bucket or pumped to crops",
    ],
    [
      "Wells and boreholes",
      "Water under the ground",
      "Drawn with a bucket, hand pump or engine pump",
    ],
    [
      "Dams and ponds",
      "Small dams and fish ponds",
      "Stored water for animals and irrigation",
    ],
  ],
  "Sources of water for farming",
);

const recordTable = table(
  ["Record", "What is written"],
  [
    ["Cash book", "Money received and money spent"],
    ["Inventory", "Items and animals owned, with their value"],
    ["Production record", "Crops harvested, eggs collected or animals sold"],
    ["Stock record", "Feeds, seeds and medicines bought"],
  ],
  "Types of farm records",
);

/* ------------------------------------------------------------------ */
/* Strand: Farming Systems                                             */
/* ------------------------------------------------------------------ */

export const agriculture4ExpandA: StrandSeed = {
  slug: "farming-systems",
  title: "Farming Systems",
  subStrands: [
    {
      slug: "tools-and-power",
      title: "Farm Tools and Power",
      description:
        "Name the tools and equipment used on the farm and the sources of power that make farm work easier.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-tools",
          title: "Farm tools and equipment",
          summary:
            "Identify common farm tools, say what each one is used for and explain how to look after them.",
          lesson: {
            objectives: [
              "Name common hand tools used on the farm",
              "Match each tool to the job it does",
              "Explain how tools should be looked after",
            ],
            explanation: [
              "Farmers use tools to make their work easier and faster. Hand tools are tools powered by human strength. The jembe is the most common Kenyan farm tool; it is used for digging, planting and weeding. The panga is used for clearing weeds, grass and small branches.",
              "Other hand tools include the rake, which gathers leaves and levels soil; the fork jembe, which turns soil and mixes manure; the hoe, which makes planting holes; and the dibble, a pointed stick that presses holes for seeds. A wheelbarrow is used to carry manure, water and harvested crops.",
              "Some tools use power other than human strength. A sprayer is used to spray pesticides and foliar feeds. On bigger farms, machines such as tractors, harvesters and milking machines do heavy work quickly. Farmers also use protective equipment like gloves, gumboots and hats to keep safe.",
              "Tools must be looked after so they last long and work well. Clean tools after use, dry them to stop rust, oil moving parts and store them in a dry place. A blunt jembe or panga wastes energy and can be dangerous, so blades should be sharpened regularly.",
            ],
            keyFacts: [
              {
                title: "Jembe",
                statement:
                  "Used for digging, planting and weeding; the most common Kenyan farm tool.",
              },
              {
                title: "Panga",
                statement: "Used for clearing weeds, grass and small branches.",
              },
              {
                title: "Wheelbarrow",
                statement: "Used to carry manure, water and harvested crops.",
              },
              {
                title: "Tool care",
                statement:
                  "Clean, dry and oil tools; sharpen blades; store in a dry place.",
              },
            ],
            workedExample: {
              problem:
                "Kamau's jembe has become blunt and rusted after the rainy season. What two problems could this cause, and what should he do?",
              steps: [
                "A blunt jembe makes digging hard and wastes energy.",
                "Rust weakens the metal and can spread to other tools.",
                "He should clean, dry, sharpen and oil the jembe, then store it dry.",
              ],
              answer:
                "It makes work harder and can damage the tool; clean, sharpen and oil it",
            },
            commonMistakes: [
              "Thinking the panga is only for chopping wood — it also clears weeds and grass on the farm",
              "Leaving tools dirty and wet, which causes rust",
              "Using a blunt tool — it wastes energy and can slip and cause accidents",
            ],
            realLifeLink:
              "Most families in rural Kenya keep a jembe, panga and hoe at home; sharpening them at the local jua kali worker keeps them ready for farm work.",
            diagrams: [toolTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm tool",
              statement:
                "An instrument used to make farm work easier, like a jembe or panga.",
            },
            {
              kind: "property",
              title: "Hand tools",
              statement:
                "Hand tools are powered by human strength, for example jembe, panga, rake and dibble.",
            },
            {
              kind: "principle",
              title: "Tool maintenance",
              statement:
                "Clean, dry, oil and sharpen tools after use so they last and work safely.",
            },
          ],
          questions: [
            q1(
              "ag4a-tools-01",
              "foundation",
              "Which of the following farm tools is used mainly for digging and weeding?",
              mcq(["Panga", "Jembe", "Wheelbarrow", "Sprayer"], 1),
              "Jembe",
              [
                "Jembe is the digging and weeding tool.",
                "Recall common farm tools.",
              ],
            ),
            q1(
              "ag4a-tools-02",
              "foundation",
              "A farmer wants to clear thick grass and small weeds from a new shamba. Which tool is most suitable?",
              mcq(["Dibble", "Rake", "Panga", "Hoe"], 2),
              "Panga",
              ["Panga cuts grass and weeds.", "Match tool to job."],
            ),
            q1(
              "ag4a-tools-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Gathering and levelling",
                  "Cutting weeds",
                  "Making holes",
                  "Spraying",
                ],
                0,
              ),
              "Gathering and levelling",
              ["A rake gathers leaves and levels soil.", "Recall the table."],
              table(
                ["Tool", "Main job"],
                [
                  ["Jembe", "Digging and weeding"],
                  ["Wheelbarrow", "Carrying loads"],
                  ["Rake", "?"],
                ],
              ),
            ),
            q1(
              "ag4a-tools-04",
              "foundation",
              "Which tool is used to spray pesticides and foliar feeds on crops?",
              mcq(["Panga", "Dibble", "Sprayer", "Fork jembe"], 2),
              "Sprayer",
              ["Sprayer applies liquid to plants.", "Name the spraying tool."],
            ),
            q1(
              "ag4a-tools-05",
              "foundation",
              "What is a dibble used for on the farm?",
              mcq(
                [
                  "Cutting weeds",
                  "Making planting holes",
                  "Carrying water",
                  "Harvesting maize",
                ],
                1,
              ),
              "Making planting holes",
              ["Dibble presses holes for seeds.", "Recall its use."],
            ),
            q1(
              "ag4a-tools-06",
              "foundation",
              "Why should a farmer keep farm tools clean and dry?",
              text([
                "to prevent rust",
                "prevents rust and keeps tools working well",
                "so the tools do not rust",
              ]),
              "To prevent rust",
              ["Moisture causes rust on metal tools.", "Explain tool care."],
            ),
            bq({
              key: "ag4a-tools-07",
              difficulty: "standard",
              prompt:
                "Name two hand tools and state the job each one is used for.",
              answer: text([
                "jembe - digging and weeding; panga - clearing weeds and grass",
                "rake - gathering leaves and levelling; wheelbarrow - carrying loads",
                "hoe - making planting holes; fork jembe - turning soil and mixing manure",
              ]),
              finalAnswer: "e.g. jembe for digging; panga for clearing",
              steps: [
                ["Name first tool", "e.g. jembe.", "B1"],
                ["State its job", "e.g. digging and weeding.", "B1"],
                [
                  "Name second tool and job",
                  "e.g. panga for clearing weeds.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag4a-tools-08",
              "standard",
              "A farmer finds that his jembe has become blunt. What problem does this cause and what should he do about it?",
              text([
                "blunt tool makes work harder and can slip causing accidents; sharpen the blade",
                "it wastes energy; he should sharpen it",
              ]),
              "Work becomes harder and unsafe; sharpen the blade",
              [
                "Blunt tools waste energy and can slip.",
                "Sharpen blades regularly.",
              ],
            ),
            q1(
              "ag4a-tools-09",
              "foundation",
              "Which of the following is NOT a hand tool?",
              mcq(["Jembe", "Panga", "Tractor", "Rake"], 2),
              "Tractor",
              ["Tractor is a machine, not a hand tool.", "Classify tools."],
            ),
            q1(
              "ag4a-tools-10",
              "foundation",
              "Wanjiru carries manure from the cattle kraal to her vegetable garden. Which farm tool would make this work easiest?",
              mcq(["Dibble", "Wheelbarrow", "Panga", "Hoe"], 1),
              "Wheelbarrow",
              ["Wheelbarrow carries loads.", "Match tool to task."],
            ),
            q1(
              "ag4a-tools-11",
              "standard",
              "After using farm tools, why is it important to oil moving parts?",
              text([
                "to reduce friction and stop parts from wearing out",
                "it keeps moving parts working smoothly",
              ]),
              "To keep moving parts working smoothly",
              [
                "Oil reduces friction between moving parts.",
                "Explain maintenance.",
              ],
            ),
            q1(
              "ag4a-tools-12",
              "foundation",
              "Which safety item should a farmer wear when using a panga?",
              mcq(
                [
                  "A tie",
                  "Gumboots or protective footwear",
                  "A sweater",
                  "A hat only",
                ],
                1,
              ),
              "Gumboots or protective footwear",
              [
                "Protective footwear prevents cut injuries.",
                "Recall farm safety.",
              ],
            ),
            q1(
              "ag4a-tools-13",
              "foundation",
              "Name the machine that combines reaping, threshing and winnowing of grains on large farms.",
              mcq(
                ["Tractor", "Combine harvester", "Milking machine", "Sprayer"],
                1,
              ),
              "Combine harvester",
              [
                "Combine harvester does all grain harvesting work.",
                "Name the machine.",
              ],
            ),
            q1(
              "ag4a-tools-14",
              "standard",
              "Why do farmers store tools in a dry place?",
              text([
                "to prevent rust and damage",
                "dry storage stops rust forming on metal tools",
              ]),
              "To prevent rust",
              ["Moisture causes rust.", "Link storage to tool life."],
            ),
            q1(
              "ag4a-tools-15",
              "standard",
              "Which pair of tools would a farmer use to prepare a seedbed for planting vegetables?",
              mcq(
                [
                  "Panga and sprayer",
                  "Jembe and rake",
                  "Hoe and wheelbarrow only",
                  "Dibble and panga",
                ],
                1,
              ),
              "Jembe and rake",
              ["Jembe digs and rake levels the bed.", "Choose the right pair."],
            ),
            bq({
              key: "ag4a-tools-16",
              difficulty: "standard",
              prompt:
                "Describe two ways a farmer should look after a panga after use.",
              answer: text([
                "clean and dry it to prevent rust; sharpen the blade regularly",
                "wash off soil, dry it and oil the handle",
              ]),
              finalAnswer: "e.g. clean, dry and sharpen it",
              steps: [
                [
                  "Cleaning and drying",
                  "Remove soil and moisture to stop rust.",
                  "M1",
                ],
                [
                  "Sharpening or oiling",
                  "Keep the blade sharp and handle oiled.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-tools-17",
              "standard",
              "Otieno wants to plant sukuma wiki seeds in straight rows. Which tool helps him press small holes at regular spacing?",
              mcq(["Panga", "Wheelbarrow", "Dibble", "Rake"], 2),
              "Dibble",
              ["Dibble makes planting holes.", "Match tool to task."],
            ),
            q1(
              "ag4a-tools-18",
              "standard",
              "Which is the correct order for preparing a tool after use?",
              mcq(
                [
                  "Use, leave dirty, store wet",
                  "Use, clean, dry, oil and store",
                  "Oil, use, clean",
                  "Store, use, sharpen",
                ],
                1,
              ),
              "Use, clean, dry, oil and store",
              [
                "Tools are cleaned, dried, oiled then stored.",
                "Recall maintenance order.",
              ],
            ),
            q1(
              "ag4a-tools-19",
              "standard",
              "A sprayer is broken into two parts: the tank and the pump. What is the tank used for?",
              mcq(
                [
                  "To hold the liquid pesticide",
                  "To sharpen blades",
                  "To carry manure",
                  "To level soil",
                ],
                0,
              ),
              "To hold the liquid pesticide",
              ["The tank stores the spray liquid.", "Recall sprayer parts."],
            ),
            q1(
              "ag4a-tools-20",
              "advanced",
              "A farmer uses a blunt hoe to dig planting holes. Explain two ways this affects his work compared with a sharp hoe.",
              text([
                "blunt hoe makes digging slower and harder and wastes his energy; sharp hoe cuts soil easily and saves time",
                "it takes more effort and time; a sharp hoe is faster and safer",
              ]),
              "Blunt hoe is slower and wastes energy; sharp hoe is faster and safer",
              [
                "Blunt tools need more force and time.",
                "Sharp tools are efficient and safer.",
              ],
            ),
            q1(
              "ag4a-tools-21",
              "advanced",
              "Why is it dangerous to use a panga with a loose or cracked wooden handle?",
              text([
                "the handle can break during use causing injury; it should be replaced or repaired",
                "it may break and cause the user to get hurt",
              ]),
              "The handle may break and cause injury",
              [
                "A broken handle can injure the user.",
                "Link damage to safety.",
              ],
            ),
            q1(
              "ag4a-tools-22",
              "advanced",
              "A large-scale farmer harvests two hectares of wheat in three days using a combine harvester, while a neighbour using a sickle takes three weeks. Explain why the machine is better for large farms.",
              text([
                "machines are faster and save time and labour; they suit large farms with many hectares",
                "it harvests faster and needs fewer workers",
              ]),
              "Machines are faster and save labour on large farms",
              [
                "Machines do work faster than hand tools.",
                "They suit large areas.",
              ],
            ),
            bq({
              key: "ag4a-tools-23",
              difficulty: "advanced",
              prompt:
                "A farmer stores his tools outside in the rain and they develop rust. State two causes of the rust and two steps he should take to fix and prevent it.",
              answer: text([
                "water and air cause rust; he should clean, dry and oil the tools and store them in a dry place",
                "moisture causes rust; dry and oil tools, keep them indoors",
              ]),
              finalAnswer: "Water causes rust; clean, dry, oil and store dry",
              steps: [
                ["Cause of rust", "Water and air react with metal.", "M1"],
                [
                  "Fix and prevention",
                  "Clean, dry, oil tools; store in a dry place.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-tools-24",
              "advanced",
              "Baraka keeps his jembe blade sharp but never cleans it after use. After a season the blade is weak. Explain the mistake and how he can correct it.",
              text([
                "soil and moisture left on the blade cause rust which weakens metal; he should clean, dry and oil it after every use",
                "neglect causes rust; clean and oil regularly",
              ]),
              "Neglect caused rust; clean, dry and oil regularly",
              [
                "Dirt and moisture cause rust.",
                "Regular cleaning prevents it.",
              ],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "sources-of-farm-power",
          title: "Sources of farm power",
          summary:
            "Identify human, animal and mechanical sources of farm power and explain the advantages and disadvantages of each.",
          lesson: {
            objectives: [
              "Name sources of farm power",
              "Give examples of each source",
              "Explain advantages and disadvantages of each",
            ],
            explanation: [
              "Farm work requires power to move tools and machines. The oldest source of farm power is human power — the muscles of people. People use hands and bodies to dig with a jembe, weed, plant seeds and pick crops. Human power is cheap and always available but it is slow and tires the worker.",
              "Animals also provide farm power. Oxen and donkeys pull ploughs to turn soil, pull carts to transport crops to market, and help with threshing. Animal power is stronger than human power and works for long hours, but animals need food, water and care, and they can get sick.",
              "Machines provide mechanical power. A tractor can plough, harrow, plant and spray quickly over large areas. A combine harvester reaps, threshes and winnows grain. A milking machine milks cows faster than by hand. Machines are very fast but are expensive to buy, need fuel or electricity, and need skilled operators.",
              "Other sources include wind power (wind pumps that lift water), water power (water wheels and pumps) and solar power (solar pumps for irrigation). Farmers choose the source that suits their farm size, budget and the work to be done.",
            ],
            keyFacts: [
              {
                title: "Human power",
                statement:
                  "Powered by muscles; cheap but slow; used for weeding, planting, picking.",
              },
              {
                title: "Animal power",
                statement:
                  "Oxen and donkeys pull ploughs and carts; stronger but needs feeding and care.",
              },
              {
                title: "Mechanical power",
                statement:
                  "Tractors and machines; very fast but expensive and need fuel.",
              },
              {
                title: "Choosing power",
                statement:
                  "Match the power source to the farm size, budget and work required.",
              },
            ],
            workedExample: {
              problem:
                "A small-scale farmer with one acre wants to plough her field. Should she use a tractor or oxen? Give a reason for your answer.",
              steps: [
                "One acre is small; a tractor is expensive to hire or buy.",
                "Oxen are cheaper and suitable for small plots.",
              ],
              answer: "Oxen; they are cheaper and suitable for a small plot",
            },
            commonMistakes: [
              "Thinking only machines give farm power — humans and animals are also sources",
              "Believing a tractor is always best — it is too expensive for small farms",
              "Forgetting that animals need feeding, water and shelter",
            ],
            realLifeLink:
              "In many parts of Kenya, oxen and donkeys still plough fields and pull carts to market, especially in areas where tractors cannot reach.",
            diagrams: [powerFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm power",
              statement:
                "The energy used to do farm work, from human muscles to machines.",
            },
            {
              kind: "property",
              title: "Sources",
              statement:
                "Sources include human, animal, mechanical, wind, water and solar power.",
            },
            {
              kind: "principle",
              title: "Right power for the job",
              statement:
                "Choose power that suits the size of the farm and the work to be done.",
            },
          ],
          questions: [
            q1(
              "ag4a-power-01",
              "foundation",
              "Which of the following is a source of human farm power?",
              mcq(["A tractor", "A person's muscles", "An ox", "Wind"], 1),
              "A person's muscles",
              ["Human power comes from muscles.", "Recall sources of power."],
            ),
            q1(
              "ag4a-power-02",
              "foundation",
              "Which animal is commonly used to pull a plough on Kenyan farms?",
              mcq(["Goat", "Ox", "Rabbit", "Cat"], 1),
              "Ox",
              ["Oxen pull ploughs.", "Name the working animal."],
            ),
            q1(
              "ag4a-power-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "A donkey cart",
                  "A tractor",
                  "A person's hands",
                  "A wind pump",
                ],
                1,
              ),
              "A tractor",
              ["Tractor is mechanical power.", "Recall examples."],
              table(
                ["Source of power", "Example"],
                [
                  ["Human power", "Hands and muscles"],
                  ["Animal power", "Ox pulling a plough"],
                  ["Mechanical power", "?"],
                ],
              ),
            ),
            q1(
              "ag4a-power-04",
              "foundation",
              "Which machine is used to harvest, thresh and winnow grain at the same time?",
              mcq(["Tractor", "Combine harvester", "Sprayer", "Dibble"], 1),
              "Combine harvester",
              ["Combine harvester does all grain work.", "Name the machine."],
            ),
            q1(
              "ag4a-power-05",
              "foundation",
              "A wind pump is an example of which source of farm power?",
              mcq(
                ["Human power", "Animal power", "Wind power", "Fuel power"],
                2,
              ),
              "Wind power",
              ["Wind pumps use wind energy.", "Classify the source."],
            ),
            q1(
              "ag4a-power-06",
              "foundation",
              "What does a milking machine do on a dairy farm?",
              mcq(
                [
                  "Feeds the cows",
                  "Milks cows faster than by hand",
                  "Herds the cows",
                  "Cleans the cowshed",
                ],
                1,
              ),
              "Milks cows faster than by hand",
              ["Milking machines milk cows mechanically.", "State its job."],
            ),
            bq({
              key: "ag4a-power-07",
              difficulty: "standard",
              prompt:
                "Name two sources of animal power used on farms and give one job each performs.",
              answer: text([
                "ox - pulling a plough; donkey - pulling a cart",
                "ox - ploughing; donkey - transporting loads",
              ]),
              finalAnswer: "e.g. ox ploughs; donkey pulls carts",
              steps: [
                ["Name first animal", "e.g. ox.", "B1"],
                ["Give its job", "e.g. pulling a plough.", "B1"],
                [
                  "Name second animal and job",
                  "e.g. donkey pulling a cart.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag4a-power-08",
              "standard",
              "Give two advantages of using human power on a farm.",
              text([
                "it is cheap; it is always available",
                "does not need fuel; anyone can do it",
              ]),
              "Cheap and always available",
              ["Human power needs no money or fuel.", "List advantages."],
            ),
            q1(
              "ag4a-power-09",
              "standard",
              "Why might a large-scale farmer choose a tractor instead of oxen to plough his 50-acre farm?",
              text([
                "a tractor is faster and can plough a large area quickly; oxen would take too long",
                "machines save time on large farms",
              ]),
              "A tractor is faster and suited to large areas",
              ["Machines work faster over big areas.", "Compare sources."],
            ),
            q1(
              "ag4a-power-10",
              "foundation",
              "Which of the following is a disadvantage of using animal power?",
              mcq(
                [
                  "It is too fast",
                  "Animals need food, water and care",
                  "It cannot plough",
                  "It needs fuel",
                ],
                1,
              ),
              "Animals need food, water and care",
              ["Working animals require daily care.", "Recall disadvantages."],
            ),
            q1(
              "ag4a-power-11",
              "standard",
              "Give two disadvantages of using machines on a farm.",
              text([
                "they are expensive to buy and need fuel or electricity",
                "costly and need skilled operators",
              ]),
              "Expensive and need fuel",
              ["Machines cost money and need fuel.", "List disadvantages."],
            ),
            q1(
              "ag4a-power-12",
              "foundation",
              "A donkey is pulling a cart loaded with cabbages to the market. Which source of farm power is being used?",
              mcq(
                [
                  "Human power",
                  "Animal power",
                  "Mechanical power",
                  "Solar power",
                ],
                1,
              ),
              "Animal power",
              ["Donkeys are animals providing power.", "Classify the source."],
            ),
            q1(
              "ag4a-power-13",
              "standard",
              "Which source of power can pump water from a well without fuel or electricity?",
              mcq(
                [
                  "Solar pump",
                  "A tractor",
                  "A combine harvester",
                  "A hand pump",
                ],
                0,
              ),
              "Solar pump",
              [
                "Solar pumps use sunlight, no fuel needed.",
                "Recall alternatives.",
              ],
            ),
            q1(
              "ag4a-power-14",
              "standard",
              "Why is human power still important on many small farms in Kenya?",
              text([
                "it is cheap and suitable for small jobs like weeding and planting",
                "small farms cannot afford machines",
              ]),
              "It is cheap and suits small tasks",
              [
                "Human power fits small farms and budgets.",
                "Explain relevance.",
              ],
            ),
            q1(
              "ag4a-power-15",
              "foundation",
              "Match the machine to its job: combine harvester is to grain as milking machine is to…",
              mcq(["Feeding", "Milking cows", "Ploughing", "Weeding"], 1),
              "Milking cows",
              ["Milking machine milks cows.", "Match machine to job."],
            ),
            bq({
              key: "ag4a-power-16",
              difficulty: "standard",
              prompt:
                "Compare animal power and mechanical power by giving one advantage of each.",
              answer: text([
                "animals are cheaper and do not need fuel; machines are faster and stronger",
                "animal power is affordable; mechanical power is fast",
              ]),
              finalAnswer: "Animals are cheaper; machines are faster",
              steps: [
                ["Advantage of animal power", "Cheaper, no fuel needed.", "M1"],
                [
                  "Advantage of mechanical power",
                  "Faster and stronger for heavy work.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-power-17",
              "foundation",
              "A farmer uses a water wheel to lift water for his irrigation canal. Which source of power is this?",
              mcq(
                [
                  "Human power",
                  "Animal power",
                  "Water power",
                  "Mechanical power",
                ],
                2,
              ),
              "Water power",
              ["Water wheels use flowing water.", "Classify the source."],
            ),
            q1(
              "ag4a-power-18",
              "standard",
              "Which task is best done using human power rather than a machine?",
              mcq(
                [
                  "Ploughing 50 acres",
                  "Weeding a small kitchen garden",
                  "Harvesting a wheat field",
                  "Spraying a tea estate",
                ],
                1,
              ),
              "Weeding a small kitchen garden",
              ["Small jobs suit human power.", "Choose the right source."],
            ),
            q1(
              "ag4a-power-19",
              "standard",
              "Why do oxen used for ploughing need good feeding and shelter?",
              text([
                "they stay strong and healthy so they can work well for many years",
                "healthy animals work better and longer",
              ]),
              "So they stay strong and healthy",
              ["Working animals need good care.", "Link care to performance."],
            ),
            q1(
              "ag4a-power-20",
              "advanced",
              "A farmer owns five acres of maize and cannot afford a tractor. Suggest two suitable sources of power for ploughing and explain your choice.",
              text([
                "oxen or donkeys — they are affordable and strong enough for five acres; or hiring a tractor for a short time",
                "animals are cheaper; hiring machinery occasionally is another option",
              ]),
              "Oxen/donkeys or hired tractor — affordable for the size of farm",
              [
                "Match power to budget and farm size.",
                "Five acres needs more than hands but not a full-time machine.",
              ],
            ),
            q1(
              "ag4a-power-21",
              "advanced",
              "A dairy farmer with 30 cows wants to milk them all before 7 a.m. each day. Explain why a milking machine is more suitable than milking by hand.",
              text([
                "a machine milks many cows quickly and saves time and labour",
                "it is faster and less tiring for many animals",
              ]),
              "A machine milks faster and saves time",
              ["Machines handle large numbers quickly.", "Compare efficiency."],
            ),
            q1(
              "ag4a-power-22",
              "advanced",
              "Explain why a smallholder farmer growing vegetables on half an acre might not benefit from buying a tractor.",
              text([
                "a tractor is too expensive and powerful for such a small area; jembes and hand tools are enough",
                "the farm is too small to justify the cost",
              ]),
              "The farm is too small to justify the cost",
              ["Match power to scale.", "Avoid over-investment."],
            ),
            bq({
              key: "ag4a-power-23",
              difficulty: "advanced",
              prompt:
                "A community group wants to pump water for irrigation but has no money for fuel or electricity. Suggest two sources of power they could use and explain why each is suitable.",
              answer: text([
                "solar pump — uses sunlight, free after buying; wind pump — uses wind, free after buying",
                "solar and wind power need no fuel so running costs are zero",
              ]),
              finalAnswer: "Solar or wind power — no fuel costs",
              steps: [
                [
                  "Identify renewable sources",
                  "Solar and wind need no fuel.",
                  "M1",
                ],
                [
                  "Explain suitability",
                  "No running fuel cost for the community.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-power-24",
              "advanced",
              "During a drought, a farmer's oxen are too weak to plough. Explain two ways the farmer could still prepare his field and what source of power each uses.",
              text([
                "hire a tractor (mechanical power) or use human power with hoes and jembes",
                "mechanical or human power can replace weak animals",
              ]),
              "Tractor (mechanical) or hoes (human)",
              ["Name alternative power sources.", "Link to animal weakness."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "farm-care-and-records",
      title: "Farm Care and Records",
      description:
        "Look after poultry and farm water sources, and keep simple farm records.",
      concepts: [
        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "poultry-keeping",
          title: "Keeping poultry",
          summary:
            "Explain the needs of poultry and how to keep chickens healthy so they lay many eggs and grow well.",
          lesson: {
            objectives: [
              "Name types of poultry kept in Kenya",
              "List what poultry need to stay healthy",
              "Explain how poultry are fed and housed",
            ],
            explanation: [
              "Poultry are domestic birds kept for eggs and meat. Common types in Kenya include chickens (local and improved breeds), ducks, turkeys and guinea fowl. Improved chicken breeds like the layers and broilers are kept for many eggs or fast meat, while local chickens are hardier but lay fewer eggs.",
              "Poultry need five main things: a clean house, good food, clean water, protection from predators, and clean nesting material. The house keeps birds dry, warm and safe from rain, wind and diseases. It should be cleaned regularly to stop disease spreading.",
              "Layers (egg-laying chickens) must be fed layer mash or layers' meal which has extra calcium for strong eggshells. They also need grit to help grind food in their stomachs. Clean drinking water must be available at all times. Nests should have fresh straw or wood shavings so eggs stay clean.",
              "Protection is very important. A fence or strong mesh keeps out dogs, foxes, hawks and thieves. Sick birds should be separated from healthy ones and reported or treated. Good poultry keeping means healthy birds that lay many clean eggs and grow fast for meat.",
            ],
            keyFacts: [
              {
                title: "Types of poultry",
                statement: "Chickens, ducks, turkeys and guinea fowl.",
              },
              {
                title: "Five needs",
                statement:
                  "Clean house, food, water, protection and clean nests.",
              },
              {
                title: "Layer feed",
                statement:
                  "Layers need layer mash with calcium for strong eggshells.",
              },
              {
                title: "Protection",
                statement:
                  "Fence the poultry house against dogs, foxes and hawks.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's hens lay few eggs and some eggs are broken. Give two possible causes and two solutions.",
              steps: [
                "Broken eggs may be caused by weak shells from lack of calcium in feed.",
                "Few eggs may be caused by poor feed, stress or disease.",
                "Feed layer mash and collect eggs daily to protect them.",
              ],
              answer:
                "Feed layer mash for calcium; collect eggs daily and keep nests clean",
            },
            commonMistakes: [
              "Thinking poultry only need food — they also need water, shelter and protection",
              "Feeding layers ordinary mash — they need layer feed with calcium",
              "Leaving the poultry house dirty, which spreads disease",
            ],
            realLifeLink:
              "Many Kenyan families keep a few chickens behind the house; collecting eggs every morning and selling the extra eggs earns them money.",
            diagrams: [poultryTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Poultry",
              statement:
                "Domestic birds such as chickens, ducks and turkeys kept for eggs and meat.",
            },
            {
              kind: "property",
              title: "Needs of poultry",
              statement:
                "Poultry need food, clean water, shelter, protection and clean nests.",
            },
            {
              kind: "principle",
              title: "Health and productivity",
              statement:
                "Healthy, well-fed and protected birds lay more eggs and grow faster.",
            },
          ],
          questions: [
            q1(
              "ag4a-poultry-01",
              "foundation",
              "Which of the following is NOT a type of poultry?",
              mcq(["Chicken", "Duck", "Goat", "Turkey"], 2),
              "Goat",
              ["Goats are mammals, not birds.", "Classify poultry."],
            ),
            q1(
              "ag4a-poultry-02",
              "foundation",
              "What are poultry mainly kept for?",
              mcq(["Milk and wool", "Eggs and meat", "Honey", "Leather"], 1),
              "Eggs and meat",
              ["Poultry give eggs and meat.", "Recall their products."],
            ),
            q1(
              "ag4a-poultry-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Birds drink a lot and need fresh water daily",
                  "Water is for washing only",
                  "Birds do not need water",
                  "Water is for plants only",
                ],
                0,
              ),
              "Birds drink a lot and need fresh water daily",
              ["Poultry need clean water every day.", "Recall poultry needs."],
              table(
                ["Need", "Why it matters"],
                [
                  ["Clean house", "Keeps birds healthy"],
                  ["Good food", "Birds grow and lay well"],
                  ["Clean water", "?"],
                ],
              ),
            ),
            q1(
              "ag4a-poultry-04",
              "foundation",
              "Which feed is best for egg-laying chickens?",
              mcq(
                [
                  "Layer mash",
                  "Fresh grass only",
                  "Kitchen leftovers only",
                  "Maize stalks",
                ],
                0,
              ),
              "Layer mash",
              ["Layer mash has calcium for eggs.", "Choose correct feed."],
            ),
            q1(
              "ag4a-poultry-05",
              "foundation",
              "Why do laying hens need grit in their feed?",
              mcq(
                [
                  "It makes eggs bigger",
                  "It helps grind food in their stomach",
                  "It gives them feathers",
                  "It stops them laying",
                ],
                1,
              ),
              "It helps grind food in their stomach",
              ["Grit aids digestion in the gizzard.", "Recall feed needs."],
            ),
            q1(
              "ag4a-poultry-06",
              "foundation",
              "What material should be put in nests to keep eggs clean?",
              mcq(["Sand", "Fresh straw or wood shavings", "Mud", "Paper"], 1),
              "Fresh straw or wood shavings",
              ["Soft clean material keeps eggs clean.", "Recall nest care."],
            ),
            bq({
              key: "ag4a-poultry-07",
              difficulty: "standard",
              prompt:
                "Name three things poultry need to stay healthy and productive.",
              answer: text([
                "clean house, good food, clean water",
                "shelter, food, protection from predators",
                "food, water and a clean house",
              ]),
              finalAnswer: "e.g. food, water and clean shelter",
              steps: [
                ["First need", "e.g. clean house.", "B1"],
                ["Second need", "e.g. good food.", "B1"],
                ["Third need", "e.g. clean water.", "B1"],
              ],
            }),
            q1(
              "ag4a-poultry-08",
              "standard",
              "Why should a poultry house be cleaned regularly?",
              text([
                "to prevent disease and keep birds healthy",
                "cleanliness stops germs spreading among birds",
              ]),
              "To prevent disease",
              ["Dirty houses spread diseases.", "Explain hygiene."],
            ),
            q1(
              "ag4a-poultry-09",
              "foundation",
              "What is the main job of a fence around a poultry house?",
              mcq(
                [
                  "To make the house pretty",
                  "To keep away predators and thieves",
                  "To give birds shade",
                  "To store feed",
                ],
                1,
              ),
              "To keep away predators and thieves",
              [
                "Fences protect birds from animals and people.",
                "State its purpose.",
              ],
            ),
            q1(
              "ag4a-poultry-10",
              "standard",
              "Why are improved layer breeds kept by farmers who want many eggs?",
              text([
                "they have been bred to lay many eggs compared to local chickens",
                "improved layers produce more eggs",
              ]),
              "They lay more eggs",
              [
                "Improved breeds are selected for high egg production.",
                "Compare breeds.",
              ],
            ),
            q1(
              "ag4a-poultry-11",
              "foundation",
              "What should a farmer do with a sick bird in the flock?",
              mcq(
                [
                  "Kill all the birds",
                  "Separate it from healthy birds and treat or report it",
                  "Ignore it",
                  "Mix it with other animals",
                ],
                1,
              ),
              "Separate it from healthy birds and treat or report it",
              [
                "Sick birds spread disease; isolate them.",
                "Recall disease control.",
              ],
            ),
            q1(
              "ag4a-poultry-12",
              "standard",
              "Why must drinking water for poultry be changed daily?",
              text([
                "stale water grows germs; fresh water keeps birds healthy",
                "old water can make birds sick",
              ]),
              "Stale water can make birds sick",
              ["Fresh water prevents disease.", "Explain water care."],
            ),
            q1(
              "ag4a-poultry-13",
              "standard",
              "A farmer's eggs are dirty and some are broken. What two improvements can he make?",
              text([
                "use clean nesting material and collect eggs daily",
                "keep nests clean and gather eggs often",
              ]),
              "Clean nests and collect eggs daily",
              [
                "Clean nests keep eggs clean.",
                "Daily collection prevents breakage.",
              ],
            ),
            q1(
              "ag4a-poultry-14",
              "foundation",
              "Which of the following is a product of keeping poultry?",
              mcq(["Milk", "Eggs", "Wool", "Honey"], 1),
              "Eggs",
              ["Poultry give eggs and meat.", "Recall products."],
            ),
            q1(
              "ag4a-poultry-15",
              "standard",
              "Why do layers need extra calcium in their feed?",
              text([
                "calcium makes strong eggshells so eggs do not break easily",
                "it is needed for strong eggshells",
              ]),
              "For strong eggshells",
              [
                "Calcium strengthens eggshells.",
                "Link feed to product quality.",
              ],
            ),
            bq({
              key: "ag4a-poultry-16",
              difficulty: "standard",
              prompt:
                "Explain two reasons why a poultry house should have a fence.",
              answer: text([
                "to keep out dogs, foxes and hawks; to stop thieves stealing birds or eggs",
                "protection from predators and security from thieves",
              ]),
              finalAnswer: "Protection from predators and thieves",
              steps: [
                [
                  "First reason",
                  "Keep out predators like dogs and foxes.",
                  "M1",
                ],
                ["Second reason", "Prevent theft of birds and eggs.", "A1"],
              ],
            }),
            q1(
              "ag4a-poultry-17",
              "standard",
              "What is the difference between a layer and a broiler chicken?",
              text([
                "layers are kept for eggs; broilers are kept for meat",
                "layers lay eggs, broilers are grown for meat",
              ]),
              "Layers for eggs; broilers for meat",
              [
                "Layers produce eggs, broilers grow fast for meat.",
                "Compare types.",
              ],
            ),
            q1(
              "ag4a-poultry-18",
              "standard",
              "A farmer feeds his chickens only maize grains. Why might egg production fall?",
              text([
                "maize alone lacks the balanced nutrients and calcium needed for egg laying; layer mash is better",
                "the feed is not balanced for layers",
              ]),
              "The feed lacks balanced nutrients and calcium",
              ["Layers need complete feed with calcium.", "Evaluate the diet."],
            ),
            q1(
              "ag4a-poultry-19",
              "foundation",
              "Why should poultry be kept dry at night?",
              mcq(
                [
                  "Dry birds stay warm and healthy; dampness spreads disease",
                  "Wet birds lay more eggs",
                  "Wet feathers help them fly",
                  "It does not matter",
                ],
                0,
              ),
              "Dry birds stay warm and healthy",
              ["Dampness causes cold and disease.", "Explain shelter."],
            ),
            q1(
              "ag4a-poultry-20",
              "advanced",
              "A farmer notices his hens are eating well but laying fewer eggs. Give three possible causes other than feed.",
              text([
                "stress or overcrowding, disease or parasites, lack of clean water, or old age of the birds",
                "disease, overcrowding or stress",
              ]),
              "e.g. disease, stress or overcrowding",
              [
                "Consider health, space and water factors.",
                "Any three reasonable causes accepted.",
              ],
            ),
            q1(
              "ag4a-poultry-21",
              "advanced",
              "Explain why separating sick birds from healthy ones is important for the whole flock.",
              text([
                "disease spreads quickly among birds in close contact; separation protects healthy birds",
                "it stops the disease from spreading",
              ]),
              "It stops disease spreading",
              [
                "Isolation prevents disease transmission.",
                "Explain disease control.",
              ],
            ),
            q1(
              "ag4a-poultry-22",
              "advanced",
              "A farmer wants to start a small poultry project with his savings. List four things he must prepare before buying the birds.",
              text([
                "a clean house, feed, water containers, fencing and nesting material",
                "shelter, feed, water and protection",
              ]),
              "e.g. house, feed, water and fence",
              ["Prepare all five needs before buying.", "Plan ahead."],
            ),
            bq({
              key: "ag4a-poultry-23",
              difficulty: "advanced",
              prompt:
                "Wanjiru keeps 50 layers but has no money for a fancy house. Explain three simple, cheap measures she can take to keep the birds healthy and laying well.",
              answer: text([
                "keep the house clean and dry; provide layer mash and fresh water daily; fence it against predators",
                "cleanliness, proper feed and protection are cheap and effective",
              ]),
              finalAnswer: "Clean house, proper feed and fencing",
              steps: [
                ["Hygiene measure", "Clean and dry house and nests.", "M1"],
                ["Feed and water", "Layer mash and fresh water daily.", "M1"],
                ["Protection", "Fence against predators and thieves.", "A1"],
              ],
            }),
            q1(
              "ag4a-poultry-24",
              "advanced",
              "During a disease outbreak, a farmer sells all his birds at once and buys new ones from the same source without cleaning the house. Explain two mistakes he made.",
              text([
                "he did not disinfect the house so disease may remain; he bought birds without checking their health",
                "no cleaning and unchecked new birds can reintroduce disease",
              ]),
              "No cleaning and unchecked birds",
              ["Disinfect housing after losses.", "Check health of new stock."],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "water-for-farming",
          title: "Water for farming",
          summary:
            "Identify sources of water for farming and explain how water is obtained and used for crops and animals.",
          lesson: {
            objectives: [
              "Name sources of water for farming",
              "Explain how water is obtained from each source",
              "Describe how water is used on the farm",
            ],
            explanation: [
              "All living things need water, and farming is impossible without it. The main source of farm water in Kenya is rain. During the rainy seasons, crops in open fields get water naturally. But rain does not fall evenly all year, so farmers also use other sources.",
              "Rivers and streams provide water in many areas. Water is drawn using buckets, watering cans or pumped to the fields. In dry areas, water is found underground. Wells and boreholes are holes drilled or dug to reach this water; it is lifted with a bucket, hand pump or engine pump.",
              "Dams, ponds and tanks store water for use during dry periods. Small earth dams collect rainwater that flows downhill, and the stored water can be used for irrigation, for animals, or to recharge wells. Ponds also support fish farming.",
              "Farm water is used to irrigate crops in dry seasons, to water animals, to mix pesticides and feeds, and for washing farm tools and produce. Farmers who store water are able to farm all year round, unlike those who depend only on rain.",
            ],
            keyFacts: [
              {
                title: "Rain",
                statement:
                  "Main source; waters open-field crops in rainy seasons.",
              },
              {
                title: "Rivers and streams",
                statement: "Water drawn by bucket, watering can or pump.",
              },
              {
                title: "Wells and boreholes",
                statement:
                  "Underground water lifted by hand pump, bucket or engine pump.",
              },
              {
                title: "Dams and ponds",
                statement:
                  "Stored water for dry periods, irrigation and fish farming.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Kitui has no river nearby and little rain. Where could she get water for her garden during the dry season?",
              steps: [
                "Kitui is dry; rain is unreliable.",
                "She could drill a borehole or well and pump water, or harvest rainwater in a tank.",
              ],
              answer: "A borehole or rainwater tank",
            },
            commonMistakes: [
              "Thinking only rain waters farms — rivers, wells and stored water also count",
              "Believing a borehole never runs dry — water levels can fall in drought",
              "Using dirty water for drinking animals without treatment",
            ],
            realLifeLink:
              "Many families harvest rainwater from iron-sheet roofs into tanks, giving them water for cooking and gardening even in dry months.",
            diagrams: [waterTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm water",
              statement:
                "Water used on the farm for crops, animals, mixing feeds and cleaning.",
            },
            {
              kind: "property",
              title: "Sources",
              statement:
                "Sources include rain, rivers, streams, wells, boreholes, dams and ponds.",
            },
            {
              kind: "principle",
              title: "Water storage",
              statement:
                "Stored water allows farming through dry seasons when rain fails.",
            },
          ],
          questions: [
            q1(
              "ag4a-water-01",
              "foundation",
              "Which is the main source of water for crops in the rainy seasons?",
              mcq(["Rivers", "Rain", "Boreholes", "Ponds"], 1),
              "Rain",
              ["Rainfall waters open-field crops.", "Recall the main source."],
            ),
            q1(
              "ag4a-water-02",
              "foundation",
              "What is a borehole?",
              mcq(
                [
                  "A hole drilled to reach underground water",
                  "A pond for fish",
                  "A dam for irrigation",
                  "A well for rainwater",
                ],
                0,
              ),
              "A hole drilled to reach underground water",
              ["Boreholes reach deep groundwater.", "Define the term."],
            ),
            q1(
              "ag4a-water-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(["Rain", "Dams and ponds", "Wells", "Streams"], 1),
              "Dams and ponds",
              ["Dams and ponds store water.", "Recall sources."],
              table(
                ["Water source", "Example"],
                [
                  ["Rain", "Rainfall in rainy seasons"],
                  ["Rivers", "Tana River"],
                  ["?", "Stored water for dry periods"],
                ],
              ),
            ),
            q1(
              "ag4a-water-04",
              "foundation",
              "Which device is used to lift water from a well or borehole by hand?",
              mcq(
                ["A tractor", "A hand pump", "A combine harvester", "A dibble"],
                1,
              ),
              "A hand pump",
              ["Hand pumps lift groundwater.", "Name the device."],
            ),
            q1(
              "ag4a-water-05",
              "foundation",
              "Why do farmers harvest rainwater from roofs into tanks?",
              text([
                "to store water for use during dry periods",
                "so they have water when there is no rain",
              ]),
              "To store water for dry periods",
              ["Storage covers dry seasons.", "Explain rainwater harvesting."],
            ),
            q1(
              "ag4a-water-06",
              "foundation",
              "Which of the following is a use of water on the farm?",
              mcq(
                [
                  "Irrigating crops",
                  "Making bricks",
                  "Building a fence",
                  "Weaving baskets",
                ],
                0,
              ),
              "Irrigating crops",
              ["Water is used for irrigation.", "Recall farm uses."],
            ),
            bq({
              key: "ag4a-water-07",
              difficulty: "standard",
              prompt:
                "Name three sources of water that a farmer can use besides rain.",
              answer: text([
                "rivers, wells, boreholes",
                "streams, dams, ponds",
                "rivers, boreholes and tanks",
              ]),
              finalAnswer: "e.g. rivers, wells and boreholes",
              steps: [
                ["First source", "e.g. rivers.", "B1"],
                ["Second source", "e.g. wells.", "B1"],
                ["Third source", "e.g. boreholes or dams.", "B1"],
              ],
            }),
            q1(
              "ag4a-water-08",
              "foundation",
              "How is water obtained from a river for use on a farm?",
              text([
                "it is drawn using buckets, watering cans or pumped to the fields",
                "buckets or pumps lift river water to crops",
              ]),
              "Buckets, watering cans or pumps",
              ["River water is lifted or pumped.", "Describe the method."],
            ),
            q1(
              "ag4a-water-09",
              "standard",
              "What is the advantage of a farmer who stores water in a dam?",
              text([
                "he can farm through the dry season when rain fails",
                "stored water supports irrigation and animals all year",
              ]),
              "He can farm through dry seasons",
              ["Storage removes dependence on rain.", "Explain the benefit."],
            ),
            q1(
              "ag4a-water-10",
              "standard",
              "Which water source is most reliable in areas with very little rainfall?",
              mcq(["Rain", "Streams", "Boreholes", "Ponds only"], 2),
              "Boreholes",
              [
                "Groundwater is less dependent on rain.",
                "Evaluate reliability.",
              ],
            ),
            q1(
              "ag4a-water-11",
              "foundation",
              "Why is clean water important for animals on the farm?",
              text([
                "dirty water carries germs that make animals sick",
                "clean water keeps animals healthy",
              ]),
              "Dirty water can make animals sick",
              ["Water quality affects animal health.", "Explain hygiene."],
            ),
            q1(
              "ag4a-water-12",
              "standard",
              "What is irrigation?",
              text([
                "supplying water to crops by channels, sprinklers or pipes",
                "watering crops artificially during dry periods",
              ]),
              "Supplying water to crops artificially",
              ["Irrigation adds water to crops.", "Define irrigation."],
            ),
            q1(
              "ag4a-water-13",
              "standard",
              "A small earth dam is built on a farmer's shamba. Give two uses of the stored water.",
              text([
                "irrigating crops and watering animals",
                "for irrigation and for fish farming",
              ]),
              "e.g. irrigation and watering animals",
              ["Stored water serves crops and livestock.", "List uses."],
            ),
            q1(
              "ag4a-water-14",
              "standard",
              "Why can a borehole dry up during a long drought?",
              text([
                "too much water is pumped out and rain does not refill the underground supply",
                "the water table falls when rainfall is low",
              ]),
              "The water table falls in drought",
              [
                "Groundwater depends on recharge by rain.",
                "Explain the limit.",
              ],
            ),
            q1(
              "ag4a-water-15",
              "foundation",
              "Which method is NOT a way of lifting water from a well?",
              mcq(
                [
                  "Hand pump",
                  "Bucket and rope",
                  "Engine pump",
                  "Tractor plough",
                ],
                3,
              ),
              "Tractor plough",
              ["A plough does not lift water.", "Eliminate the odd one out."],
            ),
            bq({
              key: "ag4a-water-16",
              difficulty: "standard",
              prompt:
                "Explain two ways a farmer in a dry area can obtain water for farming.",
              answer: text([
                "drill a borehole and pump groundwater; harvest rainwater into a tank or dam",
                "use a well with a hand pump or collect rainwater",
              ]),
              finalAnswer: "e.g. borehole or rainwater harvesting",
              steps: [
                ["First method", "e.g. borehole with pump.", "M1"],
                ["Second method", "e.g. rainwater tank or dam.", "A1"],
              ],
            }),
            q1(
              "ag4a-water-17",
              "foundation",
              "What is rainwater harvesting?",
              text([
                "collecting rainwater from roofs into tanks for later use",
                "storing rain that falls for dry periods",
              ]),
              "Collecting and storing rainwater",
              ["Harvesting captures rain for later.", "Define the practice."],
            ),
            q1(
              "ag4a-water-18",
              "standard",
              "Besides drinking, give two other uses of water on a farm.",
              text([
                "irrigating crops and mixing feeds or pesticides",
                "watering animals and washing tools",
              ]),
              "e.g. irrigation and mixing feeds",
              ["Water serves many farm tasks.", "List uses."],
            ),
            q1(
              "ag4a-water-19",
              "standard",
              "Why is a pond useful on a farm?",
              text([
                "it stores water for irrigation and can be used for fish farming",
                "stored water plus fish production",
              ]),
              "Stores water and supports fish farming",
              ["Ponds store water and raise fish.", "Explain uses."],
            ),
            q1(
              "ag4a-water-20",
              "advanced",
              "A farmer's village has a seasonal river that dries up in the dry season. Explain two problems this causes and two solutions.",
              text([
                "no water for crops and animals; he should store water in a dam or tank and/or dig a borehole",
                "dry river means no irrigation; store rainwater or use groundwater",
              ]),
              "No water in dry season; store water or use borehole",
              [
                "Identify the dry-season problem.",
                "Propose storage or groundwater solutions.",
              ],
            ),
            q1(
              "ag4a-water-21",
              "advanced",
              "A borehole pump broke down and the farmer could not afford a new one. Explain two alternative ways he could still lift water for his garden.",
              text([
                "use a bucket and rope; or dig a shallow well with a hand pump",
                "manual methods like buckets or a hand pump replace the engine",
              ]),
              "Buckets or a hand pump",
              [
                "Manual methods need no engine.",
                "Adapt to available resources.",
              ],
            ),
            q1(
              "ag4a-water-22",
              "advanced",
              "Explain why a farmer who depends only on rain is at greater risk than one who has a dam, during a poor rainy season.",
              text([
                "the rain-dependent farmer has no stored water so crops fail; the dam farmer can irrigate from stored water",
                "stored water protects against poor rainfall",
              ]),
              "He has no stored water when rain fails",
              [
                "Compare dependence on rain vs storage.",
                "Link to food security.",
              ],
            ),
            bq({
              key: "ag4a-water-23",
              difficulty: "advanced",
              prompt:
                "A county wants to improve water for farming in dry areas. Suggest two projects and explain how each helps farmers.",
              answer: text([
                "drill boreholes so farmers get groundwater; build small dams to store rainwater for irrigation",
                "boreholes provide water in dry areas; dams store water for dry seasons",
              ]),
              finalAnswer: "Boreholes for groundwater; dams for storage",
              steps: [
                ["First project", "e.g. boreholes for groundwater.", "M1"],
                ["Second project", "e.g. dams to store rainwater.", "M1"],
                [
                  "Explain benefit",
                  "Both give water through dry periods.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-water-24",
              "advanced",
              "Otieno notices animals drinking from a pond shared with humans get sick. Give two reasons and two precautions.",
              text([
                "the water may be contaminated with germs; he should fence the pond and treat or boil water",
                "dirty shared water spreads disease; protect and treat the water",
              ]),
              "Contaminated water; fence and treat it",
              ["Shared water can carry germs.", "Protect and treat water."],
            ),
          ],
        }),

        /* ---------------------------------------------------------- */
        makeConcept({
          slug: "farm-records",
          title: "Farm records",
          summary:
            "Explain what farm records are, name common types and describe why keeping records helps a farmer make good decisions.",
          lesson: {
            objectives: [
              "Define a farm record",
              "Name types of farm records",
              "Explain why records are important",
            ],
            explanation: [
              "A farm record is written information about what happens on the farm. It can be kept in a notebook, a register or a simple book. Recording helps the farmer remember details that are easily forgotten.",
              "The cash book records money received and money spent, like sales of milk, eggs or vegetables and purchases of feed, seeds and medicine. The inventory records items and animals owned and their value. Production records note crops harvested, eggs collected or animals sold each day or week.",
              "Other records include a stock record for feeds, seeds and chemicals bought, and a breeding or health record for animals — showing dates of vaccination, treatment and births. Even simple daily notes about weather and work done can be useful.",
              "Keeping records helps a farmer know whether the farm is making profit or loss. It shows which crops or animals earn the most money, which expenses are too high, and helps plan for the future. Banks and lenders may also ask for farm records before giving loans.",
            ],
            keyFacts: [
              {
                title: "Cash book",
                statement:
                  "Records money received and money spent on the farm.",
              },
              {
                title: "Inventory",
                statement: "Lists items and animals owned and their value.",
              },
              {
                title: "Production record",
                statement: "Notes harvests, eggs collected or animals sold.",
              },
              {
                title: "Why record",
                statement: "Shows profit or loss and helps planning and loans.",
              },
            ],
            workedExample: {
              problem:
                "Kamau sold 30 eggs at KSh 30 each and bought feed costing KSh 500. What should he enter in his cash book?",
              steps: [
                "Egg sales are money received: 30 × KSh 30 = KSh 900.",
                "Feed is money spent: KSh 500.",
                "Record KSh 900 under money received and KSh 500 under money spent.",
              ],
              answer: "Received KSh 900 from egg sales; spent KSh 500 on feed",
            },
            commonMistakes: [
              "Thinking records are only for big farms — even small farms benefit",
              "Recording only money received and forgetting expenses",
              "Not writing down small daily records which matter later",
            ],
            realLifeLink:
              "Cooperative members often keep records of milk deliveries and payments; good records help them get better prices and loans.",
            diagrams: [recordTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Farm record",
              statement:
                "Written information kept about farm activities, money and production.",
            },
            {
              kind: "property",
              title: "Types of records",
              statement:
                "Cash book, inventory, production and stock records are common types.",
            },
            {
              kind: "principle",
              title: "Decision making",
              statement:
                "Records show profit, losses and performance to guide farm decisions.",
            },
          ],
          questions: [
            q1(
              "ag4a-records-01",
              "foundation",
              "What is a farm record?",
              mcq(
                [
                  "A tool for digging",
                  "Written information about farm activities and money",
                  "A type of crop",
                  "A machine for harvesting",
                ],
                1,
              ),
              "Written information about farm activities and money",
              [
                "Records are written farm information.",
                "Recall the definition.",
              ],
            ),
            q1(
              "ag4a-records-02",
              "foundation",
              "Which book records money received and money spent on a farm?",
              mcq(
                [
                  "Cash book",
                  "Exercise book",
                  "Story book",
                  "Record of births",
                ],
                0,
              ),
              "Cash book",
              ["Cash book tracks money in and out.", "Name the record."],
            ),
            q1(
              "ag4a-records-03",
              "foundation",
              "Study the table. Which of the following completes the cell marked ?",
              mcq(
                [
                  "Crops harvested, eggs collected or animals sold",
                  "Weather each day",
                  "Names of workers",
                  "Soil types",
                ],
                0,
              ),
              "Crops harvested, eggs collected or animals sold",
              ["Production records track output.", "Recall the table."],
              table(
                ["Record", "What is written"],
                [
                  ["Cash book", "Money received and spent"],
                  ["Inventory", "Items owned and their value"],
                  ["Production record", "?"],
                ],
              ),
            ),
            q1(
              "ag4a-records-04",
              "foundation",
              "An inventory record is used to keep track of what?",
              mcq(
                [
                  "Daily weather",
                  "Items and animals owned and their value",
                  "Egg sales only",
                  "Rainfall",
                ],
                1,
              ),
              "Items and animals owned and their value",
              ["Inventory lists assets owned.", "State its purpose."],
            ),
            q1(
              "ag4a-records-05",
              "foundation",
              "Why does a farmer keep records?",
              text([
                "to know if the farm is making profit or loss and to plan",
                "records help him make good decisions",
              ]),
              "To know profit/loss and plan",
              ["Records support decisions.", "Recall the purpose."],
            ),
            q1(
              "ag4a-records-06",
              "foundation",
              "Which of the following is a farm record?",
              mcq(["A jembe", "A cash book", "A tractor", "A fence"], 1),
              "A cash book",
              ["Cash book is a record.", "Identify the record."],
            ),
            bq({
              key: "ag4a-records-07",
              difficulty: "standard",
              prompt:
                "Name two types of farm records and state what each one records.",
              answer: text([
                "cash book - money received and spent; inventory - items and animals owned",
                "production record - harvests and sales; stock record - feeds and seeds bought",
              ]),
              finalAnswer: "e.g. cash book for money; inventory for assets",
              steps: [
                ["Name first record", "e.g. cash book.", "B1"],
                [
                  "State what it records",
                  "e.g. money received and spent.",
                  "B1",
                ],
                [
                  "Name second record and content",
                  "e.g. inventory of items owned.",
                  "B1",
                ],
              ],
            }),
            q1(
              "ag4a-records-08",
              "standard",
              "Kamau sold 20 litres of milk at KSh 60 per litre. How much money did he receive, and where should this be recorded?",
              num(1200, "KSh"),
              "KSh 1200; recorded in the cash book as money received",
              [
                "20 litres × KSh 60 = KSh 1200.",
                "Record it under money received in the cash book.",
              ],
            ),
            q1(
              "ag4a-records-09",
              "standard",
              "Why should expenses like feed and medicine be recorded in the cash book?",
              text([
                "so the farmer knows the true cost of production and whether he is making profit",
                "expenses must be counted to calculate profit",
              ]),
              "To calculate true profit",
              [
                "Expenses reduce profit; they must be tracked.",
                "Explain accounting.",
              ],
            ),
            q1(
              "ag4a-records-10",
              "foundation",
              "A farmer keeps a record of eggs collected each day. What type of record is this?",
              mcq(
                ["Cash book", "Production record", "Inventory", "Stock record"],
                1,
              ),
              "Production record",
              ["Egg collection is production output.", "Classify the record."],
            ),
            q1(
              "ag4a-records-11",
              "standard",
              "Why might a bank ask a farmer for farm records before giving a loan?",
              text([
                "to check whether the farm is profitable and the farmer can repay the loan",
                "records show the farm's financial health",
              ]),
              "To check the farm's profitability",
              ["Lenders assess repayment ability.", "Link records to credit."],
            ),
            q1(
              "ag4a-records-12",
              "standard",
              "What is a stock record used for?",
              text([
                "to record feeds, seeds, medicines and chemicals bought",
                "tracks purchases of farm inputs",
              ]),
              "Recording farm inputs bought",
              ["Stock records track supplies.", "Define the record."],
            ),
            q1(
              "ag4a-records-13",
              "standard",
              "A farmer's records show he spent more money than he received in a year. What does this tell him?",
              mcq(
                [
                  "The farm is making a profit",
                  "The farm is making a loss",
                  "He should buy more animals",
                  "Records are wrong",
                ],
                1,
              ),
              "The farm is making a loss",
              [
                "Spending more than earning means a loss.",
                "Interpret the record.",
              ],
            ),
            q1(
              "ag4a-records-14",
              "standard",
              "How can records help a farmer decide which crop to grow next season?",
              text([
                "records show which crops earned the most money and which cost less",
                "compare profits from past crops",
              ]),
              "They show which crop was most profitable",
              [
                "Records reveal best-performing crops.",
                "Explain planning use.",
              ],
            ),
            q1(
              "ag4a-records-15",
              "standard",
              "Where can a farmer keep simple farm records?",
              mcq(
                [
                  "In a notebook or register",
                  "In the soil",
                  "On the fence",
                  "Inside a jembe",
                ],
                0,
              ),
              "In a notebook or register",
              [
                "A notebook is enough for small farms.",
                "Recall where to record.",
              ],
            ),
            bq({
              key: "ag4a-records-16",
              difficulty: "standard",
              prompt:
                "Give two reasons why even a small-scale farmer should keep farm records.",
              answer: text([
                "to know profit or loss; to plan and improve the farm",
                "records show which enterprises earn most and help with loans",
              ]),
              finalAnswer: "e.g. know profit and plan better",
              steps: [
                [
                  "First reason",
                  "Know whether the farm makes profit or loss.",
                  "M1",
                ],
                ["Second reason", "Plan improvements or secure loans.", "A1"],
              ],
            }),
            q1(
              "ag4a-records-17",
              "standard",
              "What should be written in a health record for farm animals?",
              text([
                "dates of vaccination, treatment and births",
                "health events like vaccines and medicines given",
              ]),
              "Vaccination, treatment and birth dates",
              ["Health records track animal care.", "List contents."],
            ),
            q1(
              "ag4a-records-18",
              "standard",
              "A farmer sells cabbages for KSh 4,000 and spends KSh 1,500 on seeds and manure. What is his profit from the cabbages?",
              num(2500, "KSh"),
              "KSh 2500",
              [
                "Profit = money received − money spent.",
                "KSh 4,000 − KSh 1,500 = KSh 2,500.",
              ],
            ),
            q1(
              "ag4a-records-19",
              "standard",
              "Why is it better to record farm information daily rather than once a year?",
              text([
                "daily records are more accurate and details are not forgotten",
                "recording daily avoids losing information",
              ]),
              "Daily records are more accurate",
              [
                "Fresh records are accurate and complete.",
                "Explain good practice.",
              ],
            ),
            q1(
              "ag4a-records-20",
              "advanced",
              "A farmer has kept records for two years and discovers his tomato venture loses money while his sukuma wiki earns a profit. Explain two actions he should take based on this information.",
              text([
                "reduce or stop tomato growing and expand sukuma wiki production",
                "shift effort to the profitable crop and fix losses on tomatoes",
              ]),
              "Expand sukuma wiki; reduce tomatoes",
              [
                "Use records to guide decisions.",
                "Invest in profitable enterprises.",
              ],
            ),
            q1(
              "ag4a-records-21",
              "advanced",
              "Explain how keeping a cash book can help a farmer detect theft or dishonesty on the farm.",
              text([
                "every sale and expense is written down so missing money or stock becomes obvious",
                "records create accountability for money and goods",
              ]),
              "Records make missing money or stock obvious",
              [
                "Written records expose discrepancies.",
                "Link records to accountability.",
              ],
            ),
            q1(
              "ag4a-records-22",
              "advanced",
              "A farmer wants a loan to buy dairy cows. Explain how his farm records could help him get the loan.",
              text([
                "records show his farm's income, expenses and profitability, proving he can repay",
                "good records demonstrate the farm's financial health",
              ]),
              "Records prove the farm can repay",
              [
                "Records support credit applications.",
                "Connect records to loans.",
              ],
            ),
            bq({
              key: "ag4a-records-23",
              difficulty: "advanced",
              prompt:
                "A farmer's cash book shows KSh 50,000 received and KSh 62,000 spent in a year. Calculate his profit or loss and state two changes he could make based on the records.",
              answer: text([
                "loss of KSh 12,000; he should cut expenses and focus on profitable enterprises",
                "KSh 62,000 − KSh 50,000 = KSh 12,000 loss; reduce costs or change crops",
              ]),
              finalAnswer: "Loss of KSh 12,000; cut costs and improve income",
              steps: [
                [
                  "Calculate result",
                  "KSh 62,000 − KSh 50,000 = KSh 12,000 loss.",
                  "M1",
                ],
                [
                  "Suggest changes",
                  "Reduce expenses or grow more profitable crops.",
                  "A1",
                ],
              ],
            }),
            q1(
              "ag4a-records-24",
              "advanced",
              "Some farmers say record keeping is a waste of time. Give two arguments against this view.",
              text([
                "records prevent losses, guide better decisions and are needed for loans",
                "they help spot problems early and prove profitability",
              ]),
              "Records prevent losses and guide decisions",
              ["Records have clear practical benefits.", "Evaluate the claim."],
            ),
          ],
        }),
      ],
    },
  ],
};
