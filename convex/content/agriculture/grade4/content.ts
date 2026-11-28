import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 4 Agriculture (Upper Primary).
 * Strand: Farming Around Us. */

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
  ["Crop", "Part we eat", "What it gives us"],
  [
    ["Maize", "Seeds (grains)", "Porridge, ugali and flour"],
    ["Beans", "Seeds", "Protein for strong bodies"],
    ["Cabbage", "Leaves", "Vitamins for healthy bodies"],
    ["Carrots", "Roots", "Vitamin A for good eyesight"],
    ["Potatoes", "Tubers", "Energy for playing"],
  ],
  "Common crops grown in Kenya",
);

const plantPartsFlow = flow(
  "Parts of a plant and their jobs",
  [
    ["Roots", "Hold the plant in the soil and take in water."],
    ["Stem", "Carries water and food up and down the plant."],
    ["Leaves", "Make food for the plant using sunlight."],
    ["Flowers", "Help make seeds through pollination."],
    ["Fruits and seeds", "Hold new plants that can grow."],
  ],
  { caption: "Each part of a plant has a special job." },
);

/* ------------------------------------------------------------------ */
/* Strand: Farming Around Us                                          */
/* ------------------------------------------------------------------ */

export const farmingAroundUs4: StrandSeed = {
  slug: "farming-around-us",
  title: "Farming Around Us",
  subStrands: [
    {
      slug: "crops-and-plants",
      title: "Crops and Plants",
      description:
        "Identify common crops grown around us and the parts of a plant and their uses.",
      concepts: [
        makeConcept({
          slug: "common-crops",
          title: "Common crops and what they give us",
          summary:
            "Name common crops grown in Kenya and say what food or product each one gives us.",
          lesson: {
            objectives: [
              "Name common crops grown in Kenya",
              "Match each crop to the part we eat",
              "Say what each crop gives us",
            ],
            explanation: [
              "Farmers grow crops to give us food and other useful things. In Kenya, common crops include maize, beans, cabbage, carrots, potatoes, sweet potatoes, sukuma wiki, tomatoes and onions.",
              "We eat different parts of crops. For maize we eat the seeds (grains) to make ugali and porridge. For beans we eat the seeds too. For cabbage and sukuma wiki we eat the leaves. For carrots we eat the roots. For potatoes we eat the tubers (swollen underground stems).",
              "Every crop gives us something important. Maize and potatoes give us energy. Beans give us protein for strong muscles. Cabbage, carrots and sukuma wiki give us vitamins that keep us healthy. Onions and tomatoes add flavour to food.",
              "Some crops grow best in certain places. Maize grows well in high rainfall areas like the Rift Valley. Cabbage and potatoes grow well in cool highland areas. Farmers choose crops that suit their land and climate.",
            ],
            keyFacts: [
              {
                title: "Maize",
                statement:
                  "We eat the seeds (grains); gives energy for ugali and porridge.",
              },
              {
                title: "Beans",
                statement: "We eat the seeds; gives protein for strong bodies.",
              },
              {
                title: "Cabbage",
                statement: "We eat the leaves; gives vitamins for health.",
              },
              {
                title: "Potatoes",
                statement: "We eat the tubers; gives energy for playing.",
              },
            ],
            workedExample: {
              problem:
                "Mama grows carrots in her garden. Which part of the carrot plant does the family eat, and what does it give them?",
              steps: [
                "Carrots are root crops — we eat the swollen root.",
                "Roots like carrots give us vitamin A, good for eyesight.",
              ],
              answer: "The root; it gives vitamin A for good eyesight",
            },
            commonMistakes: [
              "Thinking we eat the whole plant — we eat only certain parts like seeds, leaves or roots",
              "Confusing tubers and roots — potato tubers are underground stems, carrot roots are true roots",
              "Saying all crops give the same thing — some give energy, some protein, some vitamins",
            ],
            realLifeLink:
              "Many families grow vegetables like sukuma wiki and tomatoes in a small kitchen garden near the house for fresh food every day.",
            diagrams: [cropTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Crop",
              statement:
                "A plant grown by farmers to give food or other useful products.",
            },
            {
              kind: "property",
              title: "Edible parts",
              statement:
                "Different crops give different parts to eat: seeds, leaves, roots or tubers.",
            },
            {
              kind: "principle",
              title: "Right crop, right place",
              statement:
                "Farmers choose crops that suit their land, soil and climate.",
            },
          ],
          questions: [
            vq({
              key: "ag4-crop-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Crop", "Part we eat"],
                [
                  ["Maize", "Seeds (grains)"],
                  ["Cabbage", "Leaves"],
                  ["Carrots", "?"],
                ],
              ),
              answer: mcq(["Seeds", "Roots", "Flowers", "Bark"], 1),
              finalAnswer: "Roots",
              steps: [
                s(
                  "Carrots are eaten as roots",
                  "Recall which part we eat.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag4-crop-2",
              difficulty: "foundation",
              prompt:
                "We mainly eat the leaves of which crop to make sukuma wiki?",
              answer: mcq(
                ["Maize", "Beans", "Sukuma wiki", "Potatoes"],
                2,
              ),
              finalAnswer: "Sukuma wiki",
              steps: [
                s(
                  "Sukuma wiki is eaten as leaves",
                  "Name the leafy vegetable.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag4-crop-3",
              difficulty: "standard",
              prompt:
                "Name two crops and say what part of each one we eat.",
              answer: text(
                "maize - seeds (grains); beans - seeds; cabbage - leaves; carrots - roots",
                "maize seeds and cabbage leaves",
                "beans seeds and potatoes tubers",
              ),
              finalAnswer: "e.g. maize - seeds; cabbage - leaves",
              steps: [
                s("Name first crop and part", "e.g. maize seeds.", "B1"),
                s("Name second crop and part", "e.g. cabbage leaves.", "B1"),
              ],
            }),
            vq({
              key: "ag4-crop-4",
              difficulty: "standard",
              prompt:
                "What does maize give our bodies, and why is it important?",
              answer: text(
                "energy; it is the main food for ugali and porridge which give us strength",
                "energy for strength and playing",
              ),
              finalAnswer: "Energy, for strength and playing",
              steps: [
                s("Identify what maize gives", "Energy.", "M1"),
                s("Say why it matters", "Gives strength for daily work.", "A1"),
              ],
            }),
            vq({
              key: "ag4-crop-5",
              difficulty: "advanced",
              prompt:
                "A farmer in a cool highland area wants to grow crops. Explain why he might choose cabbage and potatoes instead of maize.",
              answer: text(
                "cabbage and potatoes grow well in cool highland climates; maize needs warmer conditions and more heat",
                "they suit the cool climate of the highlands",
              ),
              finalAnswer:
                "Cabbage and potatoes suit the cool highland climate better than maize",
              steps: [
                s(
                  "Recognise climate matters",
                  "Crops need the right climate.",
                  "M1",
                ),
                s(
                  "Choose suitable crops",
                  "Cabbage and potatoes like cool weather.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "parts-of-a-plant",
          title: "Parts of a plant",
          summary:
            "Identify the root, stem, leaves, flowers and seeds of a plant and explain what each part does.",
          lesson: {
            objectives: [
              "Name the main parts of a plant",
              "Explain the job of each part",
              "Identify which parts we eat",
            ],
            explanation: [
              "A plant has different parts and each part has a special job. The roots grow under the ground and hold the plant in the soil. They also take in water and food from the soil.",
              "The stem stands above the ground and carries water and food between the roots and the leaves. The leaves are flat and green; they make food for the plant using sunlight, water and air. This process is called photosynthesis.",
              "The flowers are the colourful parts of the plant. They help make seeds. After pollination (when pollen moves to the flower), the flower develops into a fruit that holds seeds. Seeds can grow into new plants.",
              "We eat some parts of plants. We eat maize and bean seeds, cabbage and sukuma wiki leaves, carrot roots and potato tubers. We also eat fruits like mangoes and oranges, which come from flowers.",
            ],
            keyFacts: [
              {
                title: "Roots",
                statement: "Hold the plant and take in water from the soil.",
              },
              {
                title: "Stem",
                statement: "Carries water and food up and down the plant.",
              },
              {
                title: "Leaves",
                statement: "Make food for the plant using sunlight.",
              },
              {
                title: "Flowers and seeds",
                statement: "Flowers make seeds; seeds grow into new plants.",
              },
            ],
            workedExample: {
              problem:
                "A bean seedling is pulled out of the soil and the white thread-like parts are seen. What are these parts called and what do they do?",
              steps: [
                "White thread-like parts under the soil are roots.",
                "Roots hold the plant and take in water.",
              ],
              answer: "Roots; they hold the plant and take in water",
            },
            commonMistakes: [
              "Thinking flowers only look nice — they are needed to make seeds",
              "Thinking leaves are only for decoration — they make food for the plant",
              "Calling potato tubers roots — they are swollen underground stems",
            ],
            realLifeLink:
              "When we plant maize or beans in a kitchen garden, we can dig gently to see the roots holding the plant in the soil.",
            diagrams: [plantPartsFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Plant part",
              statement:
                "A structure of a plant with a special job, like roots, stem or leaves.",
            },
            {
              kind: "principle",
              title: "Photosynthesis",
              statement:
                "Leaves make food for the plant using sunlight, water and air.",
            },
            {
              kind: "property",
              title: "Reproduction",
              statement:
                "Flowers make seeds, and seeds can grow into new plants.",
            },
          ],
          questions: [
            vq({
              key: "ag4-plant-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: flow(
                "Parts of a plant and their jobs",
                [
                  ["Roots", "Take in water and hold the plant"],
                  ["Stem", "Carries water and food"],
                  ["Leaves", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Make seeds",
                  "Make food using sunlight",
                  "Hold the plant",
                  "Take in water",
                ],
                1,
              ),
              finalAnswer: "Make food using sunlight",
              steps: [
                s(
                  "Leaves make food for the plant",
                  "Recall the job of leaves.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag4-plant-2",
              difficulty: "foundation",
              prompt:
                "Which part of the plant grows under the ground and takes in water?",
              answer: mcq(["Leaves", "Flowers", "Roots", "Stem"], 2),
              finalAnswer: "Roots",
              steps: [
                s(
                  "Roots are under the ground and take in water",
                  "Recall plant parts.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag4-plant-3",
              difficulty: "standard",
              prompt:
                "Name two parts of a plant and explain what each one does.",
              answer: text(
                "roots hold the plant and take in water; leaves make food; stem carries water and food",
                "stem carries water; leaves make food",
                "flowers make seeds",
              ),
              finalAnswer: "e.g. roots take in water; leaves make food",
              steps: [
                s("Name first part and job", "e.g. roots take in water.", "B1"),
                s("Name second part and job", "e.g. leaves make food.", "B1"),
              ],
            }),
            vq({
              key: "ag4-plant-4",
              difficulty: "standard",
              prompt:
                "A maize plant has dry, yellow leaves. Explain what the leaves need to make food for the plant.",
              answer: text(
                "sunlight, water and air; without these the leaves cannot make food",
                "sunlight and water",
              ),
              finalAnswer: "Sunlight, water and air",
              steps: [
                s("Leaves need sunlight", "Sunlight for food making.", "M1"),
                s("Also need water and air", "Complete the list.", "A1"),
              ],
            }),
            vq({
              key: "ag4-plant-5",
              difficulty: "advanced",
              prompt:
                "A farmer cuts all the leaves off his cabbage plants and they die. Using what you know about plant parts, explain why this happened.",
              answer: text(
                "leaves make food for the plant using sunlight; without leaves the plant cannot make food and dies",
                "leaves make food; no leaves means no food",
              ),
              finalAnswer:
                "Leaves make food for the plant; without them the plant starves and dies",
              steps: [
                s(
                  "Identify leaf function",
                  "Leaves make food for the plant.",
                  "M1",
                ),
                s(
                  "Explain the result",
                  "No leaves means no food, so plant dies.",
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
