import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 8 Agriculture (Junior School).
 * Strands: Crop Production; Animal Production. */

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

const croppingSystemTable = table(
  ["System", "Description", "Example", "Advantage"],
  [
    [
      "Mono-cropping",
      "Growing one crop repeatedly on the same land",
      "Maize every season",
      "Simple to manage",
    ],
    [
      "Crop rotation",
      "Growing different crops in sequence",
      "Maize, then beans, then potatoes",
      "Restores soil nutrients",
    ],
    [
      "Intercropping",
      "Growing two or more crops together",
      "Maize with beans",
      "More produce per area",
    ],
    [
      "Mixed cropping",
      "Growing different crops in the same field",
      "Maize, beans and pumpkins",
      "Reduces risk of total loss",
    ],
  ],
  "Cropping systems",
);

const cropCalendar = flow(
  "Steps in crop production",
  [
    ["Land preparation", "Clear, plough and level the field."],
    [
      "Planting",
      "Sow seeds or plant seedlings at the right spacing and depth.",
    ],
    [
      "Weeding and pest control",
      "Remove weeds and control pests and diseases.",
    ],
    ["Harvesting", "Gather crops when mature, before losses occur."],
    ["Storage", "Dry, clean and store produce safely."],
  ],
  { caption: "Timely operations at each stage determine the yield." },
);

const animalTable = table(
  ["Animal", "Main products", "Common breeds in Kenya", "Main feed"],
  [
    [
      "Dairy cattle",
      "Milk",
      "Friesian, Ayrshire, Jersey, Guernsey",
      "Grass, hay, silage, concentrates",
    ],
    ["Beef cattle", "Meat", "Borans, Sahiwal, Zebu", "Grass, crop residues"],
    [
      "Goats",
      "Meat, milk, skins",
      "Galla, East African",
      "Bushes, grass, crop residues",
    ],
    [
      "Poultry",
      "Meat, eggs",
      "Rhode Island Red, KARI improved",
      "Commercial feeds, kitchen waste",
    ],
    [
      "Pigs",
      "Meat",
      "Large White, Landrace",
      "Kitchen waste, roots, commercial feed",
    ],
  ],
  "Common livestock in Kenya",
);

const feedingFlow = flow(
  "Balanced feeding of livestock",
  [
    ["Identify needs", "Animals need energy, protein, vitamins and minerals."],
    [
      "Choose feeds",
      "Combine roughage (grass, hay) with concentrates (maize, fishmeal).",
    ],
    ["Feed regularly", "Provide feeds at the right times and quantities."],
    ["Provide water", "Clean, fresh water must always be available."],
  ],
  { caption: "A balanced diet improves growth, milk and egg production." },
);

/* ------------------------------------------------------------------ */
/* Strand: Crop Production                                              */
/* ------------------------------------------------------------------ */

export const cropProduction8: StrandSeed = {
  slug: "crop-production",
  title: "Crop Production",
  subStrands: [
    {
      slug: "cropping-systems-and-operations",
      title: "Cropping Systems and Farm Operations",
      description:
        "Describe cropping systems and the operations involved in producing crops.",
      concepts: [
        makeConcept({
          slug: "cropping-systems",
          title: "Cropping systems",
          summary:
            "Distinguish mono-cropping, crop rotation, intercropping and mixed cropping.",
          lesson: {
            objectives: [
              "Define mono-cropping, crop rotation, intercropping and mixed cropping",
              "Explain the advantages of each system",
              "Choose a suitable cropping system for a farm",
            ],
            explanation: [
              "A cropping system is the way crops are arranged on a farm over time. Different systems suit different soils, climates and farmer needs.",
              "Mono-cropping means growing the same crop repeatedly on the same land, like maize every season. It is simple but can exhaust soil nutrients and increase pest problems.",
              "Crop rotation means growing different crops in sequence on the same land, like maize then beans then potatoes. Different crops use different nutrients, so rotation restores soil fertility and breaks pest cycles.",
              "Intercropping means growing two or more crops together in the same field at the same time, like maize with beans. The crops share space and nutrients; beans fix nitrogen that helps maize. Mixed cropping grows several crops in one field, spreading risk if one crop fails.",
              "Choosing a system depends on land size, soil fertility, climate and market. Smallholders often use intercropping or mixed cropping; large farms may rotate crops to maintain soil health.",
            ],
            keyFacts: [
              {
                title: "Mono-cropping",
                statement:
                  "Same crop repeatedly on the same land; simple but can exhaust soil.",
              },
              {
                title: "Crop rotation",
                statement:
                  "Different crops in sequence; restores soil fertility and breaks pests.",
              },
              {
                title: "Intercropping",
                statement:
                  "Two or more crops grown together; shares space and nutrients.",
              },
              {
                title: "Mixed cropping",
                statement: "Several crops in one field; spreads risk of loss.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Western Kenya grows maize every season on the same field and notices declining yields. Which cropping system would you recommend and why?",
              steps: [
                "Declining yields suggest soil nutrient depletion.",
                "Crop rotation with legumes like beans would restore nitrogen and improve yields.",
              ],
              answer:
                "Crop rotation, because different crops restore soil nutrients and reduce pests",
            },
            commonMistakes: [
              "Confusing intercropping with mixed cropping — intercropping is two crops together, mixed is several in one field",
              "Thinking mono-cropping is always best because it is simple — it can exhaust soil",
              "Ignoring that legumes in rotation fix nitrogen and improve soil",
            ],
            realLifeLink:
              "Kenyan smallholders commonly intercrop maize and beans, a practice called 'githeri' farming that improves both yield and soil.",
            diagrams: [croppingSystemTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Cropping system",
              statement: "The way crops are arranged on a farm over time.",
            },
            {
              kind: "property",
              title: "Rotation benefit",
              statement:
                "Different crops in sequence restore soil nutrients and break pest cycles.",
            },
            {
              kind: "property",
              title: "Intercropping benefit",
              statement:
                "Growing crops together shares space and can improve yields.",
            },
          ],
          questions: [
            vq({
              key: "ag8-crop-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["System", "Description"],
                [
                  ["Mono-cropping", "Same crop every season"],
                  ["Crop rotation", "Different crops in sequence"],
                  ["Intercropping", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Several crops in one field",
                  "Two or more crops grown together",
                  "Only one crop ever",
                  "No crops at all",
                ],
                1,
              ),
              finalAnswer: "Two or more crops grown together",
              steps: [
                s(
                  "Intercropping means growing crops together",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-crop-2",
              difficulty: "foundation",
              prompt:
                "Growing maize then beans then potatoes on the same field is an example of:",
              answer: mcq(
                [
                  "Mono-cropping",
                  "Crop rotation",
                  "Intercropping",
                  "Mixed cropping",
                ],
                1,
              ),
              finalAnswer: "Crop rotation",
              steps: [
                s(
                  "Different crops in sequence is rotation",
                  "Identify the system.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-crop-3",
              difficulty: "standard",
              prompt:
                "A farmer grows maize and beans together in the same field. Explain one advantage of this practice.",
              answer: text(
                "beans fix nitrogen that helps maize; the crops share space and nutrients, giving more produce per area",
                "beans fix nitrogen and crops share space for higher yield",
              ),
              finalAnswer:
                "Beans fix nitrogen for maize and the crops share space, improving yield",
              steps: [
                s("Identify the practice", "Intercropping.", "M1"),
                s(
                  "Explain the benefit",
                  "Nitrogen fixation and shared space.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ag8-crop-4",
              difficulty: "standard",
              prompt: "State two disadvantages of mono-cropping.",
              answer: text(
                "it can exhaust soil nutrients and increase pest and disease problems",
                "soil nutrient depletion and pest build-up",
              ),
              finalAnswer:
                "Soil nutrient depletion and increased pests/diseases",
              steps: [
                s("Give one disadvantage", "Nutrient depletion.", "B1"),
                s("Give another", "Pest/disease build-up.", "B1"),
              ],
            }),
            vq({
              key: "ag8-crop-5",
              difficulty: "advanced",
              prompt:
                "A smallholder has limited land and wants to reduce the risk of losing everything if one crop fails. Suggest two cropping strategies and justify each.",
              answer: text(
                "intercropping or mixed cropping spreads risk and uses space efficiently; crop rotation maintains soil fertility for long-term production",
                "intercropping/mixed cropping reduces risk; rotation maintains soil",
              ),
              finalAnswer:
                "Intercropping/mixed cropping spreads risk; rotation maintains soil fertility",
              steps: [
                s(
                  "Suggest risk-reducing system",
                  "Intercropping or mixed cropping.",
                  "M1",
                ),
                s("Suggest soil-maintaining system", "Crop rotation.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "crop-production-operations",
          title: "Crop production operations",
          summary:
            "Describe the operations involved in producing crops from land preparation to storage.",
          lesson: {
            objectives: [
              "List the operations in crop production",
              "Explain the importance of each operation",
              "Describe how to manage weeds, pests and diseases",
            ],
            explanation: [
              "Crop production involves a sequence of operations: land preparation, planting, weeding, pest and disease control, harvesting and storage. Each operation must be done at the right time for good yields.",
              "Land preparation clears the field, ploughs the soil and levels it. This loosens the soil so roots can grow, incorporates manure and controls early weeds. Planting must use the right seed variety, spacing and depth for the crop and climate.",
              "Weeding removes unwanted plants that compete with crops for water, light and nutrients. Weeds can be controlled by hand, using mulch or herbicides. Pests (insects, rodents) and diseases (fungi, viruses) reduce yields; they are controlled by spraying, using resistant varieties and practising crop rotation.",
              "Harvesting must be done when crops are mature but before losses occur. Crops are then dried, cleaned and stored properly to prevent spoilage. Maize is dried to below 13% moisture; potatoes are stored in dark, cool places.",
            ],
            keyFacts: [
              {
                title: "Land preparation",
                statement:
                  "Clearing, ploughing and levelling the field before planting.",
              },
              {
                title: "Weeding",
                statement: "Removing unwanted plants that compete with crops.",
              },
              {
                title: "Pest control",
                statement:
                  "Managing insects, rodents and diseases that reduce yields.",
              },
              {
                title: "Harvesting",
                statement: "Gathering crops at the right stage of maturity.",
              },
            ],
            workedExample: {
              problem:
                "A maize farmer notices weeds competing with his crop. Explain two ways he can control them.",
              steps: [
                "Hand-weed regularly before weeds set seed.",
                "Use mulch to suppress weed growth or apply herbicides carefully.",
              ],
              answer: "Hand-weeding, mulching or herbicides",
            },
            commonMistakes: [
              "Planting too shallow or too deep — seeds need the right depth for the crop",
              "Harvesting too early or too late — timing affects quality and quantity",
              "Ignoring pests until damage is severe — early control is more effective",
            ],
            realLifeLink:
              "Kenya's 'One Farm' initiative and agricultural extension officers teach smallholders proper crop operations to improve yields.",
            diagrams: [cropCalendar],
          },
          principles: [
            {
              kind: "principle",
              title: "Timely operations",
              statement:
                "Each crop operation must be done at the right time for good yields.",
            },
            {
              kind: "property",
              title: "Weed competition",
              statement:
                "Weeds compete with crops for water, light and nutrients.",
            },
            {
              kind: "property",
              title: "Storage",
              statement:
                "Proper drying and storage prevent post-harvest losses.",
            },
          ],
          questions: [
            vq({
              key: "ag8-ops-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: cropCalendar,
              answer: mcq(["Selling", "Storage", "Eating", "Burning"], 1),
              finalAnswer: "Storage",
              steps: [
                s(
                  "After harvesting, crops must be stored properly",
                  "Recall the operations sequence.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-ops-2",
              difficulty: "foundation",
              prompt: "Which operation prepares the field before planting?",
              answer: mcq(
                ["Harvesting", "Land preparation", "Storage", "Marketing"],
                1,
              ),
              finalAnswer: "Land preparation",
              steps: [
                s(
                  "Land preparation clears and ploughs the field",
                  "Recall the sequence.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-ops-3",
              difficulty: "standard",
              prompt: "Explain why weeding is important in crop production.",
              answer: text(
                "weeds compete with crops for water, light and nutrients; removing them improves crop growth and yield",
                "weeds compete for resources; removing them helps crops",
              ),
              finalAnswer:
                "Weeds compete for water, light and nutrients; removing them improves yields",
              steps: [
                s(
                  "Identify the competition",
                  "Weeds take water, light, nutrients.",
                  "M1",
                ),
                s(
                  "Explain the benefit",
                  "Crops grow better without competition.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ag8-ops-4",
              difficulty: "standard",
              prompt:
                "State two ways pests and diseases can be controlled in crops.",
              answer: text(
                "spraying with pesticides and using resistant crop varieties; also crop rotation and good field hygiene",
                "pesticides, resistant varieties and crop rotation",
              ),
              finalAnswer: "Pesticides, resistant varieties and crop rotation",
              steps: [
                s(
                  "Name one method",
                  "Pesticides or resistant varieties.",
                  "B1",
                ),
                s("Name another", "Rotation or hygiene.", "B1"),
              ],
            }),
            vq({
              key: "ag8-ops-5",
              difficulty: "advanced",
              prompt:
                "A farmer harvests maize but stores it in a damp, open place. Explain two problems this causes and suggest better storage.",
              answer: text(
                "moisture causes mould and pests, reducing quality and quantity; store in dry, clean, covered containers or raised granaries",
                "mould and pests; store dry and covered",
              ),
              finalAnswer:
                "Moisture causes mould and pests; store in dry, clean, covered containers",
              steps: [
                s(
                  "Identify the problem",
                  "Damp storage causes mould/pests.",
                  "M1",
                ),
                s("Suggest solution", "Dry, clean, covered storage.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Animal Production                                            */
/* ------------------------------------------------------------------ */

export const animalProduction8: StrandSeed = {
  slug: "animal-production",
  title: "Animal Production",
  subStrands: [
    {
      slug: "livestock-management",
      title: "Livestock Management",
      description:
        "Describe common livestock, their products and how to manage their feeding and housing.",
      concepts: [
        makeConcept({
          slug: "common-livestock-and-their-products",
          title: "Common livestock and their products",
          summary:
            "Identify common Kenyan livestock and the products they provide.",
          lesson: {
            objectives: [
              "Name common livestock in Kenya",
              "State the products of each animal",
              "Explain the main uses of livestock products",
            ],
            explanation: [
              "Livestock are domestic animals kept for products and work. Kenya has diverse livestock adapted to different climates: dairy cattle, beef cattle, goats, sheep, pigs, poultry and camels.",
              "Dairy cattle like Friesian, Ayrshire and Jersey produce milk. Milk is used for drinking, making yoghurt, cheese and ghee. Beef cattle like Boran and Sahiwal provide meat and hides. Goats and sheep provide meat (chevon and mutton), milk and skins for leather.",
              "Poultry (chickens, ducks, turkeys) provide meat and eggs. Eggs are a cheap source of protein; chicken meat is popular in hotels and homes. Pigs provide pork, which is eaten in some communities. Camels are important in arid areas for milk, meat and transport.",
              "Livestock products support nutrition, income and culture. Milk and eggs provide protein and vitamins; meat provides iron and protein; hides and skins are used for leather; manure fertilises crops. Livestock also provide draught power and manure.",
            ],
            keyFacts: [
              {
                title: "Dairy cattle",
                statement: "Friesian, Ayrshire, Jersey — produce milk.",
              },
              {
                title: "Beef cattle",
                statement: "Boran, Sahiwal, Zebu — provide meat and hides.",
              },
              {
                title: "Goats and sheep",
                statement: "Provide meat, milk and skins.",
              },
              { title: "Poultry", statement: "Provide meat and eggs." },
            ],
            workedExample: {
              problem:
                "A farmer in Nyeri wants to produce milk for sale. Which animals and breeds should she choose?",
              steps: [
                "Choose dairy breeds like Friesian or Ayrshire for high milk yield.",
                "Ensure good feeding, housing and health care to maintain production.",
              ],
              answer:
                "Friesian or Ayrshire dairy cattle with proper management",
            },
            commonMistakes: [
              "Choosing breeds not suited to the local climate — exotic breeds may not survive in hot areas",
              "Ignoring that different animals serve different purposes — dairy vs beef vs dual-purpose",
              "Thinking all livestock products are only for food — hides, skins and manure are valuable too",
            ],
            realLifeLink:
              "Kenya's dairy industry, led by companies like Brookside and New KCC, processes milk from smallholder farmers into products sold across East Africa.",
            diagrams: [animalTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Livestock",
              statement: "Domestic animals kept for products and work.",
            },
            {
              kind: "property",
              title: "Products",
              statement: "Milk, meat, eggs, hides, skins and manure.",
            },
            {
              kind: "property",
              title: "Breed selection",
              statement:
                "Choose breeds suited to the local climate and purpose.",
            },
          ],
          questions: [
            vq({
              key: "ag8-anim-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Animal", "Main product"],
                [
                  ["Dairy cattle", "Milk"],
                  ["Beef cattle", "Meat"],
                  ["Poultry", "?"],
                ],
              ),
              answer: mcq(["Milk only", "Meat and eggs", "Wool", "Honey"], 1),
              finalAnswer: "Meat and eggs",
              steps: [
                s(
                  "Poultry provides meat and eggs",
                  "Recall livestock products.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-anim-2",
              difficulty: "foundation",
              prompt: "Which breed is best for milk production in Kenya?",
              answer: mcq(
                ["Boran", "Friesian", "Galla goat", "Landrace pig"],
                1,
              ),
              finalAnswer: "Friesian",
              steps: [
                s(
                  "Friesian is a high-yield dairy breed",
                  "Identify the dairy breed.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-anim-3",
              difficulty: "standard",
              prompt: "State two products of goats.",
              answer: text("meat and milk; also skins", "meat, milk and skins"),
              finalAnswer: "Meat, milk and skins",
              steps: [
                s("Name one product", "Meat or milk.", "B1"),
                s("Name another", "Skins or the other product.", "B1"),
              ],
            }),
            vq({
              key: "ag8-anim-4",
              difficulty: "standard",
              prompt:
                "Explain why a farmer in a hot, dry area might choose Boran cattle over Friesian.",
              answer: text(
                "Borans are adapted to hot climates and poor pastures; Friesians need cool conditions and good feed to produce milk",
                "Borans suit hot dry areas; Friesians need cool conditions",
              ),
              finalAnswer:
                "Borans are adapted to hot dry areas while Friesians need cool conditions and good feed",
              steps: [
                s(
                  "Identify adaptation",
                  "Borans tolerate heat and poor feed.",
                  "M1",
                ),
                s(
                  "Contrast with Friesian",
                  "Friesian needs cool, well-fed conditions.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ag8-anim-5",
              difficulty: "advanced",
              prompt:
                "A farmer wants to diversify income on a small farm. Suggest three livestock enterprises and justify each choice.",
              answer: text(
                "poultry for eggs and meat with quick returns; goats for meat and milk in dry areas; dairy cattle for regular milk income if land and feed are available",
                "poultry, goats and dairy cattle for different products",
              ),
              finalAnswer:
                "Poultry for quick returns, goats for dry areas, dairy cattle for milk income",
              steps: [
                s("Suggest one enterprise", "Poultry.", "M1"),
                s(
                  "Suggest two more with reasons",
                  "Goats and dairy cattle.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "feeding-and-housing-livestock",
          title: "Feeding and housing livestock",
          summary:
            "Describe balanced feeding, housing requirements and water needs of livestock.",
          lesson: {
            objectives: [
              "Explain balanced feeding for livestock",
              "Describe housing requirements",
              "State the importance of clean water",
            ],
            explanation: [
              "Balanced feeding means giving animals the right nutrients in the right amounts. Animals need energy (carbohydrates and fats), protein (for growth and milk), vitamins and minerals. A diet combining roughage (grass, hay) and concentrates (maize, fishmeal) meets these needs.",
              "Different animals have different feeding needs. Dairy cows need high-energy feeds for milk production; beef cattle can survive on roughage; poultry need protein-rich feeds for eggs and growth; pigs need a mix of kitchen waste and concentrates.",
              "Housing protects animals from weather, predators and disease. Cattle need sheds with good ventilation and drainage; poultry need cages or houses with nest boxes; pigs need wallows for cooling. Housing should be clean, dry and well-ventilated to prevent diseases.",
              "Clean, fresh water is essential. Animals drink water daily; lack of water reduces feed intake, growth and milk production. Water troughs should be cleaned regularly to prevent contamination. Good feeding, housing and water management improve animal health and productivity.",
            ],
            keyFacts: [
              {
                title: "Balanced feeding",
                statement:
                  "Providing energy, protein, vitamins and minerals in the right amounts.",
              },
              {
                title: "Roughage",
                statement: "Fibrous feeds like grass and hay.",
              },
              {
                title: "Concentrates",
                statement: "Nutrient-dense feeds like maize and fishmeal.",
              },
              {
                title: "Housing",
                statement:
                  "Shelter that protects animals from weather and disease.",
              },
            ],
            workedExample: {
              problem:
                "A dairy cow is producing less milk. Suggest two management improvements.",
              steps: [
                "Check her feed — she may need more concentrates or better roughage.",
                "Ensure clean water and a clean, comfortable shed.",
              ],
              answer:
                "Improve feed quality/quantity and ensure clean water and housing",
            },
            commonMistakes: [
              "Feeding only one type of feed — animals need a balanced diet",
              "Ignoring water — animals need clean water daily",
              "Housing animals in damp, crowded conditions — this spreads disease",
            ],
            realLifeLink:
              "Kenya's dairy cooperatives provide training on balanced feeding and housing to improve milk yields for smallholders.",
            diagrams: [feedingFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Balanced feeding",
              statement:
                "Providing all necessary nutrients in the right amounts.",
            },
            {
              kind: "definition",
              title: "Housing",
              statement:
                "Shelter that protects animals from weather, predators and disease.",
            },
            {
              kind: "property",
              title: "Water",
              statement:
                "Clean, fresh water is essential for health and production.",
            },
          ],
          questions: [
            vq({
              key: "ag8-feed-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: feedingFlow,
              answer: mcq(
                [
                  "Feed once a week",
                  "Provide water",
                  "Lock animals inside",
                  "Give only grass",
                ],
                1,
              ),
              finalAnswer: "Provide water",
              steps: [
                s(
                  "Animals need clean water daily",
                  "Recall feeding steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-feed-2",
              difficulty: "foundation",
              prompt: "Which of the following is a concentrate feed?",
              answer: mcq(["Grass", "Maize", "Hay", "Straw"], 1),
              finalAnswer: "Maize",
              steps: [
                s(
                  "Concentrates are nutrient-dense feeds like maize",
                  "Identify the concentrate.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag8-feed-3",
              difficulty: "standard",
              prompt: "Explain two benefits of balanced feeding for livestock.",
              answer: text(
                "improved growth, milk and egg production; better health and disease resistance",
                "better production and health",
              ),
              finalAnswer: "Improved growth, production and health",
              steps: [
                s("Give one benefit", "Production.", "M1"),
                s("Give another", "Health or growth.", "A1"),
              ],
            }),
            vq({
              key: "ag8-feed-4",
              difficulty: "standard",
              prompt: "State two features of good livestock housing.",
              answer: text(
                "clean, dry and well-ventilated; also protected from predators and weather",
                "clean, dry, ventilated and predator-proof",
              ),
              finalAnswer:
                "Clean, dry, well-ventilated and protected from weather/predators",
              steps: [
                s("Name one feature", "Clean and dry.", "B1"),
                s("Name another", "Ventilated or protected.", "B1"),
              ],
            }),
            vq({
              key: "ag8-feed-5",
              difficulty: "advanced",
              prompt:
                "A farmer keeps pigs in a damp, crowded pen with no water trough. Identify three problems and suggest improvements.",
              answer: text(
                "dampness spreads disease; crowding causes stress and fights; no water reduces growth; provide dry bedding, space and clean water",
                "disease, stress and dehydration; improve housing and water",
              ),
              finalAnswer:
                "Dampness spreads disease, crowding causes stress, no water reduces growth; improve housing and water",
              steps: [
                s("Identify problems", "Disease, stress, no water.", "M1"),
                s(
                  "Suggest improvements",
                  "Dry bedding, space, clean water.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
