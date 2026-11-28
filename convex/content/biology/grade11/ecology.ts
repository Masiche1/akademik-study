import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Biology, additional strand: Plant Nutrition and Ecology. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const processTable = table(
  ["Process", "What enters", "What leaves", "Where it occurs"],
  [
    [
      "Photosynthesis",
      "CO₂ + water + light",
      "Glucose + oxygen",
      "Chloroplasts in leaves",
    ],
    [
      "Respiration",
      "Glucose + oxygen",
      "CO₂ + water + energy",
      "Mitochondria in cells",
    ],
    [
      "Transpiration",
      "Water in xylem",
      "Water vapour from leaves",
      "Stomata in leaves",
    ],
    [
      "Germination",
      "Water + oxygen + warmth",
      "Seedling growth",
      "In soil or seed tray",
    ],
  ],
  "Key plant processes",
);

const ecosystemTable = table(
  ["Component", "Role", "Example in Kenya"],
  [
    [
      "Producers",
      "Make their own food by photosynthesis",
      "Grass, trees, algae",
    ],
    ["Consumers", "Eat other organisms", "Zebra, lion, bird"],
    ["Decomposers", "Break down dead matter", "Fungi, bacteria, earthworms"],
    [
      "Abiotic factors",
      "Non-living parts of ecosystem",
      "Sunlight, water, soil, temperature",
    ],
  ],
  "Components of an ecosystem",
);

export const plantNutritionAndEcology: StrandSeed = {
  slug: "plant-nutrition-and-ecology",
  title: "Plant Nutrition and Ecology",
  subStrands: [
    {
      slug: "photosynthesis-and-plant-nutrition",
      title: "Photosynthesis and Plant Nutrition",
      description:
        "Explain photosynthesis, plant nutrition and the factors affecting plant growth.",
      concepts: [
        makeConcept({
          slug: "photosynthesis-and-plant-growth",
          title: "Photosynthesis and plant growth",
          summary:
            "Describe photosynthesis, its requirements and factors affecting plant growth.",
          lesson: {
            objectives: [
              "Define photosynthesis",
              "State the requirements for photosynthesis",
              "Explain factors affecting plant growth",
            ],
            explanation: [
              "Photosynthesis is the process by which green plants make food using sunlight, carbon dioxide and water. It occurs in chloroplasts containing chlorophyll. The products are glucose (food) and oxygen.",
              "The equation is: $6CO_2 + 6H_2O \\xrightarrow{light} C_6H_{12}O_6 + 6O_2$. Photosynthesis is essential — it produces food for plants and oxygen for all living things.",
              "Requirements for photosynthesis are: light, carbon dioxide, water and chlorophyll. If any is missing, photosynthesis stops. This is why plants need sunlight, why forests are important (they absorb CO₂), and why water is essential.",
              "Plant growth depends on photosynthesis and other factors: nutrients (nitrogen, phosphorus, potassium), temperature, water and space. Legumes fix nitrogen; fertilisers supply nutrients; too much or too little water harms growth.",
            ],
            keyFacts: [
              {
                title: "Photosynthesis",
                statement:
                  "Process where plants make food using light, CO₂ and water.",
              },
              {
                title: "Chlorophyll",
                statement:
                  "Green pigment that absorbs light for photosynthesis.",
              },
              { title: "Products", statement: "Glucose (food) and oxygen." },
              {
                title: "Requirements",
                statement: "Light, CO₂, water and chlorophyll.",
              },
            ],
            workedExample: {
              problem:
                "A plant is kept in a dark room. Explain why it will eventually die.",
              steps: [
                "No light means no photosynthesis.",
                "Without glucose from photosynthesis, the plant cannot make food and will starve.",
              ],
              answer:
                "No light stops photosynthesis, so the plant cannot produce food",
            },
            commonMistakes: [
              "Thinking plants get food from soil — they make their own food via photosynthesis",
              "Believing all plants are green — some are parasitic or lack chlorophyll",
              "Ignoring that oxygen is a product, not a requirement",
            ],
            realLifeLink:
              "Kenyan forests like Kakamega are vital because trees absorb CO₂ and produce oxygen through photosynthesis.",
            diagrams: [processTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Photosynthesis",
              statement:
                "Process where plants convert light energy to chemical energy (glucose).",
            },
            {
              kind: "principle",
              title: "Requirements",
              statement: "Light, CO₂, water and chlorophyll are essential.",
            },
            {
              kind: "property",
              title: "Products",
              statement: "Glucose and oxygen are produced.",
            },
          ],
          questions: [
            vq({
              key: "bio11-plant-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: processTable,
              answer: mcq(
                ["Chloroplasts in leaves", "Roots in soil", "Stems", "Flowers"],
                0,
              ),
              finalAnswer: "Chloroplasts in leaves",
              steps: [
                s(
                  "Photosynthesis occurs in chloroplasts",
                  "Recall location.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-plant-2",
              difficulty: "foundation",
              prompt: "Photosynthesis produces:",
              answer: mcq(
                [
                  "Oxygen only",
                  "Glucose and oxygen",
                  "Carbon dioxide",
                  "Nitrogen",
                ],
                1,
              ),
              finalAnswer: "Glucose and oxygen",
              steps: [
                s(
                  "Products are glucose and oxygen",
                  "Recall the equation.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-plant-3",
              difficulty: "standard",
              prompt: "List three requirements for photosynthesis.",
              answer: text(
                "light, carbon dioxide and water; also chlorophyll",
                "light, CO2, water, chlorophyll",
              ),
              finalAnswer: "Light, carbon dioxide, water and chlorophyll",
              steps: [
                s("Name one requirement", "Light or CO₂.", "B1"),
                s("Name two more", "Water and chlorophyll.", "B1"),
              ],
            }),
            vq({
              key: "bio11-plant-4",
              difficulty: "standard",
              prompt:
                "Explain why plants are called producers in an ecosystem.",
              answer: text(
                "they make their own food through photosynthesis, providing energy for all other organisms",
                "they produce food via photosynthesis for the ecosystem",
              ),
              finalAnswer:
                "They make their own food through photosynthesis, providing energy for others",
              steps: [
                s("Identify the process", "Photosynthesis.", "M1"),
                s(
                  "Explain the role",
                  "Provide energy/food for ecosystem.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bio11-plant-5",
              difficulty: "advanced",
              prompt:
                "A farmer notices poor plant growth despite adequate water. Suggest two possible causes and solutions.",
              answer: text(
                "lack of nutrients or insufficient light; apply fertiliser and ensure plants get enough sunlight",
                "nutrient deficiency or lack of light; fertilise and provide light",
              ),
              finalAnswer:
                "Nutrient deficiency or insufficient light; apply fertiliser and ensure sunlight",
              steps: [
                s("Identify possible causes", "Nutrients or light.", "M1"),
                s("Suggest solutions", "Fertiliser and sunlight.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "ecosystems-and-food-chains",
          title: "Ecosystems and food chains",
          summary:
            "Describe ecosystem components and explain food chains and energy flow.",
          lesson: {
            objectives: [
              "Define ecosystem and its components",
              "Describe food chains and food webs",
              "Explain energy flow in ecosystems",
            ],
            explanation: [
              "An ecosystem is a community of living organisms interacting with each other and their non-living environment. It includes producers (plants), consumers (animals) and decomposers (fungi, bacteria), plus abiotic factors like sunlight, water and soil.",
              "A food chain shows the transfer of energy from one organism to another: grass → zebra → lion. Producers are at the base; consumers eat producers or other consumers; decomposers break down dead matter and return nutrients to the soil.",
              "Food webs are more complex — they show multiple food chains interconnected. In a Kenyan savanna, grass is eaten by zebras, antelopes and gazelles; these are eaten by lions, cheetahs and hyenas; decomposers recycle nutrients.",
              "Energy flows through ecosystems but is lost at each level as heat. Only about 10% of energy passes to the next level, which is why there are fewer top predators than prey. This explains why ecosystems have many plants, fewer herbivores and few carnivores.",
            ],
            keyFacts: [
              {
                title: "Ecosystem",
                statement:
                  "Community of organisms interacting with environment.",
              },
              {
                title: "Producers",
                statement: "Plants that make food via photosynthesis.",
              },
              {
                title: "Consumers",
                statement: "Animals that eat other organisms.",
              },
              {
                title: "Decomposers",
                statement: "Fungi and bacteria that break down dead matter.",
              },
              {
                title: "Energy flow",
                statement: "Only ~10% of energy passes to next level.",
              },
            ],
            workedExample: {
              problem: "Construct a food chain for a Kenyan savanna ecosystem.",
              steps: [
                "Producer: grass",
                "Primary consumer: zebra",
                "Secondary consumer: lion",
              ],
              answer: "Grass → zebra → lion",
            },
            commonMistakes: [
              "Putting decomposers in the food chain — they recycle nutrients but don't eat living prey",
              "Thinking energy is recycled — it flows through but is lost as heat",
              "Ignoring abiotic factors like sunlight and water",
            ],
            realLifeLink:
              "Kenya's Maasai Mara ecosystem shows this perfectly: grass supports zebras and gazelles, which support lions and cheetahs.",
            diagrams: [ecosystemTable, processTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Ecosystem",
              statement: "Community of living organisms and their environment.",
            },
            {
              kind: "principle",
              title: "Energy flow",
              statement:
                "Energy flows from producers to consumers, decreasing at each level.",
            },
            {
              kind: "definition",
              title: "Food chain",
              statement: "Sequence showing energy transfer between organisms.",
            },
          ],
          questions: [
            vq({
              key: "bio11-eco-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: ecosystemTable,
              answer: mcq(["Zebra", "Lion", "Grass", "Fungi"], 0),
              finalAnswer: "Zebra",
              steps: [
                s(
                  "Zebra is a consumer — eats plants",
                  "Identify the role.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-eco-2",
              difficulty: "foundation",
              prompt: "In a food chain grass → zebra → lion, the lion is a:",
              answer: mcq(
                [
                  "Producer",
                  "Primary consumer",
                  "Secondary consumer",
                  "Decomposer",
                ],
                2,
              ),
              finalAnswer: "Secondary consumer",
              steps: [
                s(
                  "Lion eats zebra which eats grass — second level consumer",
                  "Identify the level.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bio11-eco-3",
              difficulty: "standard",
              prompt:
                "Explain why there are fewer lions than zebras in a savanna ecosystem.",
              answer: text(
                "only about 10% of energy passes to each level; lions need many zebras to survive",
                "energy decreases at each level; lions need many prey",
              ),
              finalAnswer:
                "Only ~10% of energy passes up; lions need many zebras for energy",
              steps: [
                s("Explain energy loss", "~10% per level.", "M1"),
                s("Connect to numbers", "Fewer top predators.", "A1"),
              ],
            }),
            vq({
              key: "bio11-eco-4",
              difficulty: "standard",
              prompt: "State the role of decomposers in an ecosystem.",
              answer: text(
                "they break down dead organic matter and return nutrients to the soil for plants to use",
                "break down dead matter and recycle nutrients",
              ),
              finalAnswer:
                "They break down dead matter and recycle nutrients to the soil",
              steps: [
                s("Identify the action", "Break down dead matter.", "M1"),
                s("Explain the benefit", "Nutrients return to soil.", "A1"),
              ],
            }),
            vq({
              key: "bio11-eco-5",
              difficulty: "advanced",
              prompt:
                "A Kenyan farmer clears all trees on his land for farming. Predict two effects on the local ecosystem.",
              answer: text(
                "loss of producers reduces food for herbivores; soil erosion increases and biodiversity declines",
                "fewer producers, soil erosion, biodiversity loss",
              ),
              finalAnswer:
                "Loss of producers, soil erosion and reduced biodiversity",
              steps: [
                s("Identify producer loss", "Trees are producers.", "M1"),
                s(
                  "Predict consequences",
                  "Food chain disruption, erosion.",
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
