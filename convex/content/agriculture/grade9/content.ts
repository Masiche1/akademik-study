import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 9 Agriculture (Junior School).
 * Strands: Soil and Land Management; Animal Health and Production. */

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

const soilTypeTable = table(
  ["Soil type", "Texture", "Water holding", "Fertility", "Best for"],
  [
    ["Sandy", "Coarse, gritty", "Poor", "Low", "Groundnuts, cassava, cashew"],
    ["Clay", "Fine, sticky", "High", "High", "Rice, vegetables, maize"],
    [
      "Loam",
      "Medium, crumbly",
      "Good",
      "High",
      "Most crops, vegetables, fruits",
    ],
    [
      "Laterite",
      "Red, hard when dry",
      "Poor",
      "Low-medium",
      "Tolerant crops, tea, coffee",
    ],
  ],
  "Types of soil in Kenya",
);

const fertilityFlow = flow(
  "Steps to improve soil fertility",
  [
    ["Test the soil", "Find out which nutrients are lacking."],
    ["Add organic matter", "Use manure, compost or green manure."],
    ["Apply fertiliser", "Add the right fertiliser in the right amount."],
    ["Practice crop rotation", "Grow legumes to restore nitrogen."],
    ["Control erosion", "Use terraces, cover crops and trees."],
  ],
  { caption: "Fertile soil produces better crops year after year." },
);

const diseaseTable = table(
  ["Disease", "Affected animals", "Symptoms", "Control"],
  [
    [
      "Foot-and-mouth",
      "Cattle, goats, pigs",
      "Fever, blisters in mouth and feet",
      "Vaccination, quarantine, culling",
    ],
    [
      "Newcastle disease",
      "Poultry",
      "Sneezing, twisted neck, death",
      "Vaccination, hygiene",
    ],
    [
      "Mastitis",
      "Dairy cows",
      "Swollen udder, abnormal milk",
      "Hygiene, treatment, culling",
    ],
    [
      "Trypanosomiasis",
      "Cattle, goats",
      "Fever, weakness, emaciation",
      "Tick control, drugs, resistant breeds",
    ],
  ],
  "Common livestock diseases in Kenya",
);

const healthFlow = flow(
  "Steps for maintaining animal health",
  [
    ["Vaccinate", "Give vaccines against common diseases."],
    ["Control parasites", "Deworm regularly and control ticks and flies."],
    ["Maintain hygiene", "Clean housing, water and feeding troughs."],
    ["Feed properly", "Provide balanced feed and clean water."],
    ["Observe animals", "Check daily for signs of illness."],
  ],
  { caption: "Prevention is cheaper and more effective than treatment." },
);

/* ------------------------------------------------------------------ */
/* Strand: Soil and Land Management                                     */
/* ------------------------------------------------------------------ */

export const soilAndLandManagement: StrandSeed = {
  slug: "soil-and-land-management",
  title: "Soil and Land Management",
  subStrands: [
    {
      slug: "soil-types-and-fertility",
      title: "Soil Types and Fertility",
      description:
        "Identify soil types in Kenya and explain how to manage and improve soil fertility.",
      concepts: [
        makeConcept({
          slug: "types-of-soil-in-kenya",
          title: "Types of soil in Kenya",
          summary:
            "Identify sandy, clay, loam and laterite soils and their agricultural uses.",
          lesson: {
            objectives: [
              "Define soil texture and structure",
              "Identify types of soil in Kenya",
              "Match soil types to suitable crops",
            ],
            explanation: [
              "Soil is the top layer of the earth where plants grow. Its texture — the proportion of sand, silt and clay — determines how it behaves: sandy soil drains fast but holds little water; clay soil holds water but becomes sticky; loam is a balanced mix ideal for most crops.",
              "Kenya has several soil types. Sandy soils are common in coastal and arid areas; they are light, drain quickly and suit drought-tolerant crops like groundnuts and cassava. Clay soils are found in river valleys and highlands; they hold water well and suit rice and vegetables but can waterlog.",
              "Loam soils are the most fertile and widespread in Kenya's highlands; they hold water and nutrients well and suit most crops including maize, tea and vegetables. Laterite soils are red, iron-rich and common in western Kenya; they are hard when dry but can be productive with good management.",
              "Soil structure — how particles clump together — affects root growth and drainage. Good structure has crumbly aggregates with spaces for air and water. Compaction, erosion and poor organic matter destroy structure.",
            ],
            keyFacts: [
              {
                title: "Sandy soil",
                statement:
                  "Coarse, drains fast, low fertility; suits groundnuts and cassava.",
              },
              {
                title: "Clay soil",
                statement:
                  "Fine, sticky, holds water; suits rice and vegetables.",
              },
              {
                title: "Loam soil",
                statement: "Balanced mix, most fertile; suits most crops.",
              },
              {
                title: "Laterite soil",
                statement: "Red, iron-rich; found in western Kenya.",
              },
            ],
            workedExample: {
              problem:
                "A farmer in Busia has red, iron-rich soil that is hard when dry. Which soil type is this likely to be?",
              steps: [
                "Red colour and hardness suggest laterite soil.",
                "Laterite is common in western Kenya including Busia.",
              ],
              answer: "Laterite soil",
            },
            commonMistakes: [
              "Thinking all red soil is the same — laterite has specific properties",
              "Assuming clay soil is always bad — it is excellent for rice and vegetables if managed",
              "Ignoring that soil texture affects which crops can grow",
            ],
            realLifeLink:
              "Kenya's tea is grown mainly on loam and laterite soils in the highlands, while rice is grown on clay soils in irrigation schemes like Mwea.",
            diagrams: [soilTypeTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil texture",
              statement: "The proportion of sand, silt and clay in soil.",
            },
            {
              kind: "property",
              title: "Water holding",
              statement: "Clay holds more water; sandy soil drains faster.",
            },
            {
              kind: "property",
              title: "Crop matching",
              statement: "Different soils suit different crops.",
            },
          ],
          questions: [
            vq({
              key: "ag9-soil-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Soil type", "Best for"],
                [
                  ["Sandy", "Groundnuts"],
                  ["Clay", "Rice"],
                  ["Loam", "?"],
                ],
              ),
              answer: mcq(
                ["Only cassava", "Most crops", "Only rice", "Nothing"],
                1,
              ),
              finalAnswer: "Most crops",
              steps: [
                s(
                  "Loam is the most fertile and suits most crops",
                  "Recall soil types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-soil-2",
              difficulty: "foundation",
              prompt: "Which soil type holds water best?",
              answer: mcq(["Sandy", "Clay", "Loam", "Gravel"], 1),
              finalAnswer: "Clay",
              steps: [
                s(
                  "Clay particles are fine and hold water",
                  "Recall water-holding properties.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-soil-3",
              difficulty: "standard",
              prompt:
                "A farmer in the highlands has crumbly, dark soil that holds water well. Identify the soil type and two crops it suits.",
              answer: text(
                "loam soil; suits maize, tea, vegetables and most crops",
                "loam; maize, tea, vegetables",
              ),
              finalAnswer: "Loam soil; suits maize, tea and vegetables",
              steps: [
                s("Identify the soil", "Loam.", "M1"),
                s("Name crops", "Maize, tea or vegetables.", "A1"),
              ],
            }),
            vq({
              key: "ag9-soil-4",
              difficulty: "standard",
              prompt:
                "Explain why sandy soil is less fertile than clay or loam.",
              answer: text(
                "sandy particles are large with spaces that drain water and nutrients quickly; clay and loam hold water and nutrients better",
                "sandy soil drains quickly and holds fewer nutrients",
              ),
              finalAnswer:
                "Sandy soil drains quickly and holds fewer nutrients than clay or loam",
              steps: [
                s(
                  "Describe sandy texture",
                  "Large particles, fast drainage.",
                  "M1",
                ),
                s(
                  "Compare fertility",
                  "Less water and nutrient retention.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "ag9-soil-5",
              difficulty: "advanced",
              prompt:
                "A rice farmer in Mwea has soil that stays wet for long periods. Explain why this soil type is suitable for rice and one challenge it presents.",
              answer: text(
                "clay soil holds water well which rice needs; challenge is poor drainage can waterlog other crops and make tillage difficult",
                "clay holds water for rice; challenge is waterlogging",
              ),
              finalAnswer:
                "Clay holds water well for rice; challenge is waterlogging and difficult tillage",
              steps: [
                s("Explain suitability", "Water retention suits rice.", "M1"),
                s(
                  "State the challenge",
                  "Waterlogging or poor drainage.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "improving-soil-fertility",
          title: "Improving soil fertility",
          summary:
            "Describe methods to improve and maintain soil fertility on farms.",
          lesson: {
            objectives: [
              "Define soil fertility",
              "Explain methods to improve fertility",
              "Describe how to maintain fertility long-term",
            ],
            explanation: [
              "Soil fertility is the ability of soil to supply nutrients to plants. Fertile soil produces healthy crops; infertile soil gives poor yields. Fertility depends on organic matter, nutrients (nitrogen, phosphorus, potassium), pH and soil structure.",
              "Soil fertility is improved by adding organic matter (manure, compost), applying fertilisers, practising crop rotation with legumes, and controlling erosion. Manure and compost add nutrients and improve soil structure; fertilisers provide specific nutrients quickly.",
              "Crop rotation with legumes like beans and peas restores nitrogen because these plants have bacteria in their roots that fix nitrogen from the air into the soil. This reduces the need for nitrogen fertiliser and improves the next crop.",
              "Maintaining fertility requires preventing erosion, avoiding overuse, adding organic matter regularly and testing soil periodically. Overusing fertiliser can damage soil; erosion strips the fertile topsoil. Good management keeps soil productive for generations.",
            ],
            keyFacts: [
              {
                title: "Soil fertility",
                statement: "The ability of soil to supply nutrients to plants.",
              },
              {
                title: "Organic matter",
                statement:
                  "Manure, compost and crop residues that improve soil.",
              },
              {
                title: "Legumes",
                statement: "Plants like beans that fix nitrogen in the soil.",
              },
              {
                title: "Soil testing",
                statement:
                  "Checking nutrient levels to apply the right fertiliser.",
              },
            ],
            workedExample: {
              problem:
                "A farmer's maize yields are declining. Suggest three ways to improve soil fertility.",
              steps: [
                "Add manure or compost to restore organic matter.",
                "Rotate with beans to fix nitrogen.",
                "Apply the right fertiliser based on soil test.",
              ],
              answer:
                "Add organic matter, rotate with legumes and apply fertiliser",
            },
            commonMistakes: [
              "Applying too much fertiliser — it can burn crops and pollute water",
              "Ignoring soil testing — different soils need different nutrients",
              "Thinking fertility is permanent — it must be maintained",
            ],
            realLifeLink:
              "Kenya's ' Conservation Agriculture' programme promotes minimum tillage, cover crops and crop rotation to maintain soil fertility sustainably.",
            diagrams: [fertilityFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Soil fertility",
              statement: "The ability of soil to supply nutrients to plants.",
            },
            {
              kind: "principle",
              title: "Organic matter",
              statement:
                "Adding manure and compost improves structure and nutrients.",
            },
            {
              kind: "principle",
              title: "Nitrogen fixation",
              statement: "Legumes restore nitrogen to the soil.",
            },
          ],
          questions: [
            vq({
              key: "ag9-fert-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: fertilityFlow,
              answer: mcq(
                [
                  "Burn the field",
                  "Control erosion",
                  "Sell the soil",
                  "Ignore nutrients",
                ],
                1,
              ),
              finalAnswer: "Control erosion",
              steps: [
                s(
                  "Erosion strips fertile topsoil; controlling it maintains fertility",
                  "Recall fertility steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-fert-2",
              difficulty: "foundation",
              prompt: "Soil fertility is:",
              answer: mcq(
                [
                  "The colour of the soil",
                  "The ability of soil to supply nutrients to plants",
                  "The depth of the soil",
                  "The amount of sand in the soil",
                ],
                1,
              ),
              finalAnswer: "The ability of soil to supply nutrients to plants",
              steps: [
                s(
                  "Fertility is about nutrient supply",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-fert-3",
              difficulty: "standard",
              prompt: "Explain how legumes improve soil fertility.",
              answer: text(
                "legumes have bacteria in their root nodules that fix nitrogen from the air into the soil, enriching it for the next crop",
                "legumes fix nitrogen into the soil",
              ),
              finalAnswer: "Legumes fix nitrogen from the air into the soil",
              steps: [
                s(
                  "Identify the mechanism",
                  "Root bacteria fix nitrogen.",
                  "M1",
                ),
                s("Explain the benefit", "Soil enriched for next crop.", "A1"),
              ],
            }),
            vq({
              key: "ag9-fert-4",
              difficulty: "standard",
              prompt: "State two methods of improving soil fertility.",
              answer: text(
                "adding manure or compost and applying fertiliser; also crop rotation and erosion control",
                "manure/compost, fertiliser, rotation, erosion control",
              ),
              finalAnswer:
                "Adding organic matter, applying fertiliser, crop rotation and controlling erosion",
              steps: [
                s("Name one method", "Manure or fertiliser.", "B1"),
                s("Name another", "Rotation or erosion control.", "B1"),
              ],
            }),
            vq({
              key: "ag9-fert-5",
              difficulty: "advanced",
              prompt:
                "A farmer applies double the recommended fertiliser to 'speed up' growth. Explain two risks of this practice.",
              answer: text(
                "excess fertiliser can burn plants and pollute water sources; it is also expensive and can damage soil structure",
                "burns plants, pollutes water and wastes money",
              ),
              finalAnswer:
                "Excess fertiliser burns plants, pollutes water and wastes money",
              steps: [
                s("Identify plant risk", "Fertiliser burn.", "M1"),
                s(
                  "Identify environmental/economic risk",
                  "Water pollution or waste.",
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

/* ------------------------------------------------------------------ */
/* Strand: Animal Health and Production                                 */
/* ------------------------------------------------------------------ */

export const animalHealthAndProduction9: StrandSeed = {
  slug: "animal-health-and-production",
  title: "Animal Health and Production",
  subStrands: [
    {
      slug: "disease-control-and-productivity",
      title: "Disease Control and Productivity",
      description:
        "Identify common livestock diseases and describe how to prevent and control them.",
      concepts: [
        makeConcept({
          slug: "common-livestock-diseases-and-control",
          title: "Common livestock diseases and control",
          summary:
            "Identify common diseases in cattle, poultry and other livestock and describe control measures.",
          lesson: {
            objectives: [
              "Identify common livestock diseases in Kenya",
              "Describe symptoms of each disease",
              "Explain control and prevention measures",
            ],
            explanation: [
              "Livestock diseases reduce productivity and can spread to humans. Common diseases in Kenya include foot-and-mouth disease (FMD) in cattle, Newcastle disease in poultry, mastitis in dairy cows and trypanosomiasis in cattle and goats.",
              "Foot-and-mouth disease causes fever and blisters in the mouth and feet of cloven-hoofed animals. It spreads through contact with infected animals and contaminated feed. Control involves vaccination, quarantine of infected herds and culling of severely affected animals.",
              "Newcastle disease is a viral disease of poultry causing sneezing, twisted necks and high mortality. It spreads through contact with infected birds and contaminated equipment. Vaccination and strict hygiene prevent outbreaks.",
              "Mastitis is inflammation of the udder in dairy cows, causing swollen udders and abnormal milk. It is caused by bacteria entering through the teat. Control includes milking hygiene, treating infected cows and culling chronic cases.",
              "Trypanosomiasis (nagana) is caused by parasites transmitted by tsetse flies. It causes fever, weakness and emaciation in cattle and goats. Control involves tick and fly control, drugs and breeding resistant animals.",
            ],
            keyFacts: [
              {
                title: "Foot-and-mouth",
                statement:
                  "Fever and blisters; affects cattle, goats, pigs; controlled by vaccination and quarantine.",
              },
              {
                title: "Newcastle disease",
                statement:
                  "Poultry disease causing sneezing and twisted necks; prevented by vaccination.",
              },
              {
                title: "Mastitis",
                statement:
                  "Udder infection in dairy cows; controlled by hygiene and treatment.",
              },
              {
                title: "Trypanosomiasis",
                statement:
                  "Parasite disease from tsetse flies; controlled by fly control and drugs.",
              },
            ],
            workedExample: {
              problem:
                "A poultry farmer notices chickens sneezing with twisted necks. Identify the likely disease and two control measures.",
              steps: [
                "Sneezing and twisted necks suggest Newcastle disease.",
                "Vaccinate the flock and improve hygiene.",
              ],
              answer: "Newcastle disease; vaccination and hygiene",
            },
            commonMistakes: [
              "Waiting until animals are sick to act — prevention through vaccination is better",
              "Ignoring hygiene — dirty housing spreads disease quickly",
              "Not reporting notifiable diseases — some diseases must be reported to authorities",
            ],
            realLifeLink:
              "Kenya's Directorate of Veterinary Services runs vaccination campaigns against FMD and Newcastle disease to protect the livestock industry.",
            diagrams: [diseaseTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Livestock disease",
              statement:
                "An illness affecting domestic animals that reduces health and productivity.",
            },
            {
              kind: "principle",
              title: "Prevention",
              statement:
                "Vaccination, hygiene and parasite control prevent most diseases.",
            },
            {
              kind: "property",
              title: "Zoonoses",
              statement: "Some livestock diseases can spread to humans.",
            },
          ],
          questions: [
            vq({
              key: "ag9-disease-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Disease", "Affected animals"],
                [
                  ["Foot-and-mouth", "Cattle, goats"],
                  ["Newcastle", "Poultry"],
                  ["Mastitis", "?"],
                ],
              ),
              answer: mcq(["Pigs", "Dairy cows", "Sheep", "Camels"], 1),
              finalAnswer: "Dairy cows",
              steps: [
                s(
                  "Mastitis affects dairy cows' udders",
                  "Recall disease table.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-disease-2",
              difficulty: "foundation",
              prompt: "Newcastle disease mainly affects:",
              answer: mcq(["Cattle", "Poultry", "Pigs", "Goats"], 1),
              finalAnswer: "Poultry",
              steps: [
                s(
                  "Newcastle is a poultry disease",
                  "Recall the disease table.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-disease-3",
              difficulty: "standard",
              prompt: "State two symptoms of foot-and-mouth disease.",
              answer: text(
                "fever and blisters in the mouth and feet",
                "fever, blisters in mouth and feet",
              ),
              finalAnswer: "Fever and blisters in the mouth and feet",
              steps: [
                s("Name one symptom", "Fever.", "B1"),
                s("Name another", "Blisters in mouth/feet.", "B1"),
              ],
            }),
            vq({
              key: "ag9-disease-4",
              difficulty: "standard",
              prompt:
                "Explain two ways mastitis can be controlled in a dairy herd.",
              answer: text(
                "maintain milking hygiene and treat infected cows early; also cull chronic cases",
                "hygiene, early treatment and culling",
              ),
              finalAnswer:
                "Milking hygiene, early treatment and culling chronic cases",
              steps: [
                s("Give one control", "Hygiene or treatment.", "M1"),
                s("Give another", "Culling or the other measure.", "A1"),
              ],
            }),
            vq({
              key: "ag9-disease-5",
              difficulty: "advanced",
              prompt:
                "A farmer in an area with tsetse flies loses several cattle to weakness and fever. Identify the likely disease and suggest three control measures.",
              answer: text(
                "trypanosomiasis (nagana); control tsetse flies, use drugs, and breed or select resistant animals",
                "nagana; fly control, drugs and resistant breeds",
              ),
              finalAnswer:
                "Trypanosomiasis; control tsetse flies, use drugs and breed resistant animals",
              steps: [
                s("Identify the disease", "Trypanosomiasis/nagana.", "M1"),
                s(
                  "Suggest controls",
                  "Fly control, drugs, resistant breeds.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "maintaining-animal-health",
          title: "Maintaining animal health",
          summary:
            "Describe daily practices that keep livestock healthy and productive.",
          lesson: {
            objectives: [
              "List daily animal health practices",
              "Explain the role of vaccination and deworming",
              "Describe signs of a healthy animal",
            ],
            explanation: [
              "Maintaining animal health requires daily attention: clean housing, fresh water, balanced feed and regular observation. Healthy animals are active, eat well, produce milk or eggs regularly and have clean eyes, nose and coat.",
              "Vaccination protects animals against specific diseases. Vaccines are given at the right age and repeated as recommended. Deworming removes internal parasites that reduce growth and production; it is done regularly, usually every three months.",
              "External parasites like ticks, fleas and flies cause irritation, transmit diseases and reduce productivity. Control involves spraying, dusting and keeping housing clean. Foot rot in cattle is prevented by keeping hooves clean and dry.",
              "Early detection of illness is crucial. Farmers should observe animals daily for signs like loss of appetite, fever, abnormal milk, coughing or lameness. Sick animals should be isolated and treated promptly by a veterinary officer. Records of vaccinations, treatments and births help manage the herd.",
            ],
            keyFacts: [
              {
                title: "Vaccination",
                statement: "Giving vaccines to prevent specific diseases.",
              },
              {
                title: "Deworming",
                statement: "Removing internal parasites regularly.",
              },
              {
                title: "External parasites",
                statement:
                  "Ticks, fleas and flies controlled by spraying and hygiene.",
              },
              {
                title: "Observation",
                statement: "Daily checks for signs of illness.",
              },
            ],
            workedExample: {
              problem:
                "A dairy farmer notices a cow has a swollen udder and produces watery milk. What should she do?",
              steps: [
                "Isolate the cow to prevent spread.",
                "Call a veterinary officer for diagnosis and treatment.",
                "Improve milking hygiene for the rest of the herd.",
              ],
              answer: "Isolate, treat and improve hygiene",
            },
            commonMistakes: [
              "Skipping vaccinations to save money — disease costs more than prevention",
              "Not deworming regularly — parasites reduce production silently",
              "Ignoring early signs of illness — early treatment is more effective",
            ],
            realLifeLink:
              "Kenya's 'Animal Health Act' requires farmers to vaccinate against certain diseases and report outbreaks to veterinary authorities.",
            diagrams: [healthFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Prevention",
              statement:
                "Vaccination, deworming and hygiene prevent most diseases.",
            },
            {
              kind: "principle",
              title: "Early detection",
              statement: "Daily observation catches illness before it spreads.",
            },
            {
              kind: "property",
              title: "Records",
              statement:
                "Keeping records helps manage herd health and productivity.",
            },
          ],
          questions: [
            vq({
              key: "ag9-health-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: healthFlow,
              answer: mcq(
                [
                  "Give only water",
                  "Observe animals",
                  "Ignore signs",
                  "Stop feeding",
                ],
                1,
              ),
              finalAnswer: "Observe animals",
              steps: [
                s(
                  "Daily observation detects illness early",
                  "Recall health steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-health-2",
              difficulty: "foundation",
              prompt: "Deworming is important because it:",
              answer: mcq(
                [
                  "Makes animals grow faster only",
                  "Removes internal parasites that reduce growth and production",
                  "Replaces vaccination",
                  "Is only needed once",
                ],
                1,
              ),
              finalAnswer:
                "Removes internal parasites that reduce growth and production",
              steps: [
                s(
                  "Deworming removes internal parasites",
                  "Recall the purpose.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag9-health-3",
              difficulty: "standard",
              prompt: "State two signs of a healthy animal.",
              answer: text(
                "active, eating well, producing milk/eggs regularly; also clean eyes, nose and coat",
                "active, good appetite, regular production",
              ),
              finalAnswer: "Active, good appetite and regular production",
              steps: [
                s("Name one sign", "Active or good appetite.", "B1"),
                s("Name another", "Regular production or clean coat.", "B1"),
              ],
            }),
            vq({
              key: "ag9-health-4",
              difficulty: "standard",
              prompt: "Explain why sick animals should be isolated.",
              answer: text(
                "isolation prevents the disease from spreading to healthy animals in the herd",
                "prevents spread to other animals",
              ),
              finalAnswer:
                "To prevent the disease from spreading to healthy animals",
              steps: [
                s("Identify the purpose", "Prevent spread.", "M1"),
                s("Explain why", "Sick animals infect others.", "A1"),
              ],
            }),
            vq({
              key: "ag9-health-5",
              difficulty: "advanced",
              prompt:
                "A farmer has never vaccinated his herd and now faces an outbreak of foot-and-mouth disease. Explain two mistakes he made and two steps he should take now.",
              answer: text(
                "he failed to vaccinate and maintain hygiene; now he should vaccinate the remaining herd, quarantine infected animals and call veterinary authorities",
                "no vaccination/hygiene; now vaccinate, quarantine and report",
              ),
              finalAnswer:
                "Failed vaccination and hygiene; now vaccinate, quarantine and report to authorities",
              steps: [
                s("Identify mistakes", "No vaccination, poor hygiene.", "M1"),
                s("Suggest steps", "Vaccinate, quarantine, report.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
