import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 5 Agriculture (Upper Primary).
 * Strand: Crops and Animals. */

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

const cropTable = table(
  ["Crop", "Group", "What it gives us"],
  [
    ["Maize", "Cereal", "Energy (ugali, porridge)"],
    ["Beans", "Legume", "Protein for strong bodies"],
    ["Sukuma wiki", "Vegetable", "Vitamins and minerals"],
    ["Cassava", "Root crop", "Energy and food security"],
    ["Tea", "Beverage crop", "Income for farmers"],
  ],
  "Common crops in Kenya",
);

const animalTable = table(
  ["Animal", "Main products", "What products give us"],
  [
    ["Cattle", "Milk and meat", "Protein, calcium and income"],
    ["Goats", "Meat, milk, skins", "Food, clothing and income"],
    ["Chickens", "Eggs and meat", "Protein-rich food"],
    ["Pigs", "Meat", "Meat for food"],
    ["Sheep", "Meat, wool", "Food and warm clothing"],
  ],
  "Common livestock in Kenya",
);

const farmProduceFlow = flow(
  "From farm to table",
  [
    ["Growing", "Crops are planted and animals are reared."],
    ["Harvesting", "Crops are picked; animals give products daily."],
    ["Processing", "Milk is boiled; crops are dried or cooked."],
    ["Selling", "Produce is sold at markets or to traders."],
    ["Using", "Families eat the food and use the money."],
  ],
  { caption: "Farm produce reaches our homes through these steps." },
);

/* ------------------------------------------------------------------ */
/* Strand: Crops and Animals                                          */
/* ------------------------------------------------------------------ */

export const cropsAndAnimals5: StrandSeed = {
  slug: "crops-and-animals",
  title: "Crops and Animals",
  subStrands: [
    {
      slug: "crops-and-livestock",
      title: "Crops and Livestock",
      description:
        "Identify common crops and livestock and describe the products each one provides.",
      concepts: [
        makeConcept({
          slug: "common-crops-and-uses",
          title: "Common crops and their uses",
          summary:
            "Classify common crops as cereals, legumes, vegetables, root crops or beverage crops and explain what each provides.",
          lesson: {
            objectives: [
              "Classify common crops into groups",
              "Explain what each crop group gives us",
              "Describe how climate affects crop choice",
            ],
            explanation: [
              "Crops are plants grown by farmers for food, income or other uses. They can be grouped by what we use them for or by the part of the plant we eat.",
              "Cereals like maize, wheat and rice give us energy foods — ugali, porridge, chapati and rice. Legumes like beans, peas and cowpeas give us protein for building strong muscles. Vegetables like sukuma wiki, cabbage, tomatoes and onions give us vitamins and minerals for health.",
              "Root crops like cassava, sweet potatoes and Irish potatoes give us energy and are important when maize fails. They store well and provide food security. Beverage crops like tea, coffee and pyrethrum give farmers cash income when sold.",
              "Climate matters. Maize and beans grow well in high rainfall areas. Tea grows in cool highlands like Kericho. Coffee grows in highland areas too. Farmers choose crops that suit their local weather and soil.",
            ],
            keyFacts: [
              {
                title: "Cereals",
                statement:
                  "Maize, wheat, rice — give energy foods like ugali and chapati.",
              },
              {
                title: "Legumes",
                statement:
                  "Beans, peas — give protein for strong muscles.",
              },
              {
                title: "Vegetables",
                statement:
                  "Sukuma wiki, cabbage, tomatoes — give vitamins and minerals.",
              },
              {
                title: "Root crops",
                statement:
                  "Cassava, sweet potato — give energy and food security.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in western Kenya grows maize, beans and sukuma wiki. Classify each crop and say what it mainly gives the family.",
              steps: [
                "Maize is a cereal — gives energy (ugali, porridge).",
                "Beans are a legume — gives protein. Sukuma wiki is a vegetable — gives vitamins.",
              ],
              answer:
                "Maize - cereal (energy); beans - legume (protein); sukuma wiki - vegetable (vitamins)",
            },
            commonMistakes: [
              "Calling all crops 'vegetables' — cereals, legumes and root crops are different groups",
              "Thinking root crops are less important — cassava feeds families when maize fails",
              "Ignoring climate — tea only grows well in cool highlands",
            ],
            realLifeLink:
              "Tea from Kericho and coffee from the highlands are Kenya's major cash crops, earning the country billions of shillings.",
            diagrams: [cropTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Crop group",
              statement:
                "Crops grouped by the part we use: cereals, legumes, vegetables, root crops, beverage crops.",
            },
            {
              kind: "property",
              title: "Nutrient roles",
              statement:
                "Cereals give energy, legumes give protein, vegetables give vitamins.",
            },
            {
              kind: "principle",
              title: "Climate suitability",
              statement:
                "Crops must match the local climate and soil to grow well.",
            },
          ],
          questions: [
            vq({
              key: "ag5-crop-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Crop", "Group"],
                [
                  ["Maize", "Cereal"],
                  ["Beans", "Legume"],
                  ["Sukuma wiki", "?"],
                ],
              ),
              answer: mcq(
                ["Cereal", "Legume", "Vegetable", "Beverage crop"],
                2,
              ),
              finalAnswer: "Vegetable",
              steps: [
                s(
                  "Sukuma wiki is a leafy vegetable",
                  "Recall crop groups.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag5-crop-2",
              difficulty: "foundation",
              prompt:
                "Which crop group gives us protein for strong muscles?",
              answer: mcq(
                ["Cereals", "Legumes", "Beverage crops", "Spices"],
                1,
              ),
              finalAnswer: "Legumes",
              steps: [
                s(
                  "Legumes like beans give protein",
                  "Recall nutrient roles.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag5-crop-3",
              difficulty: "standard",
              prompt:
                "Classify cassava and tea into crop groups and say what each gives us.",
              answer: text(
                "cassava - root crop (energy, food security); tea - beverage crop (income)",
                "cassava root crop energy; tea beverage crop income",
              ),
              finalAnswer:
                "Cassava - root crop (energy); tea - beverage crop (income)",
              steps: [
                s("Classify cassava", "Root crop — energy.", "B1"),
                s("Classify tea", "Beverage crop — income.", "B1"),
              ],
            }),
            vq({
              key: "ag5-crop-4",
              difficulty: "standard",
              prompt:
                "Explain why a farmer in the Kericho highlands is likely to grow tea rather than maize.",
              answer: text(
                "tea grows well in cool highland climates; maize needs warmer conditions and more heat",
                "tea suits the cool highland climate",
              ),
              finalAnswer:
                "Tea suits the cool highland climate better than maize",
              steps: [
                s("Recognise climate matters", "Crops need right climate.", "M1"),
                s("Choose suitable crop", "Tea likes cool highlands.", "A1"),
              ],
            }),
            vq({
              key: "ag5-crop-5",
              difficulty: "advanced",
              prompt:
                "A family relies only on maize for food. A drought destroys the maize crop. Suggest two other crops that could have helped and explain why.",
              answer: text(
                "cassava or sweet potatoes (root crops) store well and give energy; beans (legumes) give protein — diversifying reduces hunger risk",
                "cassava and beans; they provide food when maize fails",
              ),
              finalAnswer:
                "Root crops like cassava and legumes like beans provide backup food and nutrients",
              steps: [
                s("Suggest backup crops", "Cassava, sweet potato, beans.", "M1"),
                s("Explain benefit", "Diversifying reduces risk of hunger.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "livestock-and-products",
          title: "Livestock and their products",
          summary:
            "Identify common livestock and describe the products each provides for food, income and other uses.",
          lesson: {
            objectives: [
              "Name common livestock in Kenya",
              "Match each animal to its products",
              "Explain the value of livestock products",
            ],
            explanation: [
              "Livestock are animals kept by farmers for food, income and other useful products. Common livestock in Kenya include cattle, goats, sheep, chickens, pigs, ducks and rabbits.",
              "Cattle give milk and meat (beef). Milk provides protein and calcium for strong bones and bodies. Goats give meat, milk and skins used for leather. Sheep give meat, wool for warm clothing and skins. Chickens give eggs and meat — both are rich in protein. Pigs give meat. Rabbits give meat and breed quickly.",
              "Livestock also provide income. Farmers sell milk, eggs and animals at markets. They use manure from animals to fertilise crops, which improves soil and crop growth. Animals like donkeys help carry loads on farms.",
              "Good livestock keeping requires proper feeding, clean shelter, clean water and protection from diseases. Healthy animals give more milk, eggs and meat. Vaccination protects animals from diseases like foot-and-mouth and Newcastle disease in chickens.",
            ],
            keyFacts: [
              {
                title: "Cattle",
                statement: "Give milk and meat; milk gives protein and calcium.",
              },
              {
                title: "Goats",
                statement: "Give meat, milk and skins for leather.",
              },
              {
                title: "Chickens",
                statement: "Give eggs and meat — both rich in protein.",
              },
              {
                title: "Sheep",
                statement: "Give meat, wool and skins.",
              },
            ],
            workedExample: {
              problem:
                "A farmer keeps chickens and cattle. List two products each animal gives and what each product is used for.",
              steps: [
                "Chickens give eggs and meat — food rich in protein.",
                "Cattle give milk and meat — milk for drinking, meat for eating.",
              ],
              answer:
                "Chickens - eggs and meat (food); cattle - milk and meat (food and income)",
            },
            commonMistakes: [
              "Saying all animals give the same products — chickens give eggs, cattle give milk, sheep give wool",
              "Thinking livestock only gives food — they also give income, skins and manure",
              "Ignoring animal health — sick animals give less milk, eggs and meat",
            ],
            realLifeLink:
              "Many Kenyan families keep chickens or dairy cows; milk and eggs are sold fresh or processed into ghee and dried products.",
            diagrams: [animalTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Livestock",
              statement:
                "Animals kept by farmers for food, income and other products.",
            },
            {
              kind: "property",
              title: "Product variety",
              statement:
                "Different animals give different products: milk, meat, eggs, wool, skins.",
            },
            {
              kind: "principle",
              title: "Animal care",
              statement:
                "Proper feeding, shelter, water and disease control keep animals healthy and productive.",
            },
          ],
          questions: [
            vq({
              key: "ag5-animal-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Animal", "Main products"],
                [
                  ["Cattle", "Milk and meat"],
                  ["Goats", "Meat, milk, skins"],
                  ["Chickens", "?"],
                ],
              ),
              answer: mcq(
                ["Wool and milk", "Eggs and meat", "Milk only", "Skins only"],
                1,
              ),
              finalAnswer: "Eggs and meat",
              steps: [
                s("Chickens give eggs and meat", "Recall animal products.", "B1"),
              ],
            }),
            vq({
              key: "ag5-animal-2",
              difficulty: "foundation",
              prompt: "Which animal gives us wool for warm clothing?",
              answer: mcq(["Goats", "Sheep", "Chickens", "Pigs"], 1),
              finalAnswer: "Sheep",
              steps: [
                s("Sheep give wool", "Recall animal products.", "B1"),
              ],
            }),
            vq({
              key: "ag5-animal-3",
              difficulty: "standard",
              prompt:
                "Name two products that cattle give and say what each is used for.",
              answer: text(
                "milk - drinking and making ghee; meat (beef) - food",
                "milk and meat; both are food and milk gives calcium",
              ),
              finalAnswer: "Milk and meat; milk gives protein and calcium",
              steps: [
                s("Name first product", "Milk — drinking/ghee.", "B1"),
                s("Name second product", "Meat (beef) — food.", "B1"),
              ],
            }),
            vq({
              key: "ag5-animal-4",
              difficulty: "standard",
              prompt:
                "Explain two ways livestock benefit a farming family besides giving food.",
              answer: text(
                "income from selling milk, eggs and animals; manure fertilises crops improving soil",
                "money from sales and manure for crops",
              ),
              finalAnswer:
                "Income from sales and manure to fertilise crops",
              steps: [
                s("Identify first benefit", "Income from sales.", "M1"),
                s("Identify second benefit", "Manure fertilises crops.", "A1"),
              ],
            }),
            vq({
              key: "ag5-animal-5",
              difficulty: "advanced",
              prompt:
                "A farmer's chickens stopped laying eggs and one died suddenly. Explain two likely causes and two ways to prevent this.",
              answer: text(
                "disease (e.g. Newcastle disease) or poor feeding/shelter; vaccinate regularly, give clean feed and water, and keep clean housing",
                "disease or poor feeding; vaccination and good care prevent it",
              ),
              finalAnswer:
                "Disease or poor care caused it; vaccination and proper feeding/shelter prevent it",
              steps: [
                s("Identify causes", "Disease or poor feeding/shelter.", "M1"),
                s("Suggest prevention", "Vaccination, clean feed, good shelter.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
