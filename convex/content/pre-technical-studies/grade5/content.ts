import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 5 Pre-Technical Studies (Upper Primary).
 * Strand: Materials and Making Things — properties of materials and making simple objects. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const materialTable = table(
  ["Material", "Properties", "Good for making", "Not good for"],
  [
    ["Wood", "Strong, can be cut and shaped", "Boxes, toys, furniture", "Things that must get wet"],
    ["Metal", "Very strong and hard", "Nails, tools, buckets", "Things that must float"],
    ["Plastic", "Light, waterproof, flexible", "Bottles, buckets, toys", "Very hot things"],
    ["Paper", "Light, easy to cut and fold", "Cards, models, envelopes", "Things that must be strong"],
  ],
  "Common materials and their uses",
);

const makingFlow = flow(
  "Steps for making a simple object",
  [
    ["Decide what to make", "Choose an object and what it is for."],
    ["Choose the material", "Pick a material with the right properties."],
    ["Cut and shape", "Measure, cut and join the pieces."],
    ["Check the result", "Test that the object works and looks right."],
  ],
  { caption: "Plan, choose, make, then check." },
);

const careTable = table(
  ["Material", "How to look after it"],
  [
    ["Wood", "Keep dry; paint or oil it to stop rot"],
    ["Metal", "Paint or oil it to stop rust"],
    ["Plastic", "Keep away from heat; it can melt"],
    ["Paper", "Keep dry; it tears easily"],
  ],
  "Looking after materials",
);

/* ------------------------------------------------------------------ */
/* Strand: Materials and Making Things                                  */
/* ------------------------------------------------------------------ */

export const materialsAndMakingThings5: StrandSeed = {
  slug: "materials-and-making-things",
  title: "Materials and Making Things",
  subStrands: [
    {
      slug: "properties-of-materials",
      title: "Properties of Materials",
      description:
        "Describe the properties of wood, metal, plastic and paper and choose materials for making things.",
      concepts: [
        makeConcept({
          slug: "wood-metal-plastic-and-paper",
          title: "Wood, metal, plastic and paper",
          summary:
            "Describe the properties of wood, metal, plastic and paper and match them to the things we make.",
          lesson: {
            objectives: [
              "Name the four common materials",
              "Describe the properties of each material",
              "Match a material to a product it is good for",
            ],
            explanation: [
              "A material is what something is made from. Different materials have different properties — ways they behave. Knowing properties helps us choose the right material for the job.",
              "Wood is strong, light and easy to cut and shape. We use it for boxes, toys, tables and houses. It can rot if it stays wet, so we keep it dry. Metal is very strong and hard; we use it for nails, tools and buckets, but it can rust.",
              "Plastic is light, waterproof and can be bent or made rigid. We use it for bottles, buckets and toys. Paper is light and easy to fold and cut, so we use it for cards, books and models, but it tears easily and gets wet.",
              "Choosing a material means matching its properties to what we want to make. A raincoat needs waterproofing, so we choose plastic. A strong chair needs strength, so we choose wood or metal.",
            ],
            keyFacts: [
              {
                title: "Wood",
                statement: "Strong, light, easy to cut; used for boxes and furniture.",
              },
              {
                title: "Metal",
                statement: "Very strong and hard; used for tools and buckets.",
              },
              {
                title: "Plastic",
                statement: "Light and waterproof; used for bottles and buckets.",
              },
              {
                title: "Paper",
                statement: "Light and easy to fold; used for cards and models.",
              },
            ],
            workedExample: {
              problem:
                "A farmer wants to make a container to carry water to the shamba. Which material is best?",
              steps: [
                "The container must be waterproof and light.",
                "Plastic is light and waterproof.",
              ],
              answer: "Plastic — it is light and waterproof",
            },
            commonMistakes: [
              "Choosing a material just because it is cheap",
              "Forgetting that metal rusts and wood rots when wet",
              "Using paper for something that must be strong or waterproof",
            ],
            realLifeLink:
              "At home and in shops, makers choose wood, metal, plastic or paper depending on what they are making.",
            diagrams: [materialTable, careTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Material",
              statement: "What something is made from, like wood or plastic.",
            },
            {
              kind: "property",
              title: "Properties",
              statement:
                "The ways a material behaves, like strength, waterproofing or flexibility.",
            },
            {
              kind: "principle",
              title: "Choosing materials",
              statement:
                "Pick the material whose properties match what you want to make.",
            },
          ],
          questions: [
            vq({
              key: "pts5-mat-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which material is light and waterproof?",
              diagram: table(
                ["Material", "Properties"],
                [
                  ["Wood", "Strong but rots when wet"],
                  ["Metal", "Strong but rusts"],
                  ["?", "Light and waterproof"],
                ],
              ),
              answer: mcq(["Wood", "Metal", "Plastic", "Paper"], 2),
              finalAnswer: "Plastic",
              steps: [
                s(
                  "Plastic is light and waterproof",
                  "Recall material properties.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts5-mat-2",
              difficulty: "foundation",
              prompt: "Which material is used to make most books and cards?",
              answer: mcq(["Metal", "Plastic", "Paper", "Glass"], 2),
              finalAnswer: "Paper",
              steps: [
                s("Paper is light and easy to fold", "Match use to property.", "B1"),
              ],
            }),
            vq({
              key: "pts5-mat-3",
              difficulty: "standard",
              prompt:
                "State two properties of metal that make it good for making tools.",
              answer: text(
                "strong and hard",
                "strong, hard and durable",
              ),
              finalAnswer: "Strong and hard",
              steps: [
                s("Name the first property", "Strong.", "B1"),
                s("Name the second", "Hard or durable.", "B1"),
              ],
            }),
            vq({
              key: "pts5-mat-4",
              difficulty: "standard",
              prompt:
                "A student wants to make a toy boat that will float on water. Which material is most suitable? Explain why.",
              answer: text(
                "plastic or wood — plastic is light and waterproof; wood also floats but must stay dry",
                "plastic because it is light and waterproof",
              ),
              finalAnswer: "Plastic, because it is light and waterproof",
              steps: [
                s("Identify the need", "Light and waterproof.", "M1"),
                s("Choose and justify", "Plastic fits best.", "A1"),
              ],
            }),
            vq({
              key: "pts5-mat-5",
              difficulty: "advanced",
              prompt:
                "Compare wood and metal for making a garden gate. Give one advantage and one disadvantage of each.",
              answer: text(
                "wood is easy to work with and light but rots; metal is very strong but heavy and can rust",
                "wood easy but rots; metal strong but rusts/heavy",
              ),
              finalAnswer:
                "Wood is easy to work but rots; metal is strong but heavy and rusts",
              steps: [
                s("Wood advantage/disadvantage", "Easy but rots.", "M1"),
                s("Metal advantage/disadvantage", "Strong but heavy/rusts.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "making-simple-objects",
          title: "Making simple objects",
          summary:
            "Follow the steps of deciding, choosing materials, making and checking when creating simple objects.",
          lesson: {
            objectives: [
              "Describe the steps for making a simple object",
              "Choose suitable materials for a task",
              "Explain why checking the finished object matters",
            ],
            explanation: [
              "Making things is a process with steps. First we decide what to make and what it is for. Then we choose a material with the right properties — strong, waterproof, light, whatever the job needs.",
              "Next we prepare the material: measure, cut and join the pieces together. For example, to make a paper model we fold and glue the paper; to make a wooden box we saw and nail the wood. Simple objects use simple tools.",
              "After making the object we check it: does it hold what it should? Is it strong enough? Does it look right? If not, we fix it. Checking is just as important as making.",
              "Good makers plan first, use the right material, work carefully and always check their work. This is how simple objects become useful products.",
            ],
            keyFacts: [
              { title: "Decide", statement: "Choose what to make and what it is for." },
              {
                title: "Choose material",
                statement: "Pick a material with the right properties.",
              },
              {
                title: "Make",
                statement: "Cut, shape and join the pieces.",
              },
              {
                title: "Check",
                statement: "Test the finished object and fix problems.",
              },
            ],
            workedExample: {
              problem:
                "Describe how you would make a simple paper gift bag for a friend.",
              steps: [
                "Decide the size and design of the bag.",
                "Choose paper — light and easy to fold.",
                "Cut, fold and glue the paper into a bag.",
                "Check it holds a small gift.",
              ],
              answer: "Decide, choose paper, fold and glue, then check",
            },
            commonMistakes: [
              "Starting to make without deciding what the object is for",
              "Using the wrong material — paper for a heavy load",
              "Skipping the checking step and delivering a broken object",
            ],
            realLifeLink:
              "Artisans and small businesses in Kenya make baskets, pots and toys by choosing the right materials and checking their work.",
            diagrams: [makingFlow],
          },
          principles: [
            {
              kind: "principle",
              title: "Design first",
              statement: "Decide what to make before choosing materials or tools.",
            },
            {
              kind: "principle",
              title: "Match material to job",
              statement: "The material's properties must suit the object's use.",
            },
            {
              kind: "principle",
              title: "Check the result",
              statement: "Always test the finished object and fix problems.",
            },
          ],
          questions: [
            vq({
              key: "pts5-make-1",
              difficulty: "foundation",
              prompt:
                "Study the flow chart. Which step comes first when making an object?",
              diagram: flow(
                "Steps for making a simple object",
                [
                  ["Decide what to make", "Choose the object and its purpose"],
                  ["?", "Next step"],
                  ["Check the result", "Test that it works"],
                ],
              ),
              answer: mcq(
                ["Paint it", "Choose the material", "Throw it away", "Sell it"],
                1,
              ),
              finalAnswer: "Choose the material",
              steps: [
                s(
                  "After deciding, choose the material",
                  "Recall the steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "pts5-make-2",
              difficulty: "foundation",
              prompt: "Why do we check the object after making it?",
              answer: mcq(
                [
                  "To make it more expensive",
                  "To see if it works and fix any problems",
                  "To hide our mistakes",
                  "To use up more material",
                ],
                1,
              ),
              finalAnswer: "To see if it works and fix any problems",
              steps: [
                s("Checking finds problems", "It tests the result.", "B1"),
              ],
            }),
            vq({
              key: "pts5-make-3",
              difficulty: "standard",
              prompt:
                "List the four steps for making a simple object in order.",
              answer: text(
                "decide, choose material, make (cut and join), check",
                "decide, choose, make, check",
              ),
              finalAnswer: "Decide, choose material, make, check",
              steps: [
                s("Name the first two steps", "Decide and choose material.", "B1"),
                s("Name the last two", "Make and check.", "B1"),
              ],
            }),
            vq({
              key: "pts5-make-4",
              difficulty: "standard",
              prompt:
                "You want to make a small box to hold books. Which material would you choose and why?",
              answer: text(
                "wood or cardboard — strong enough to hold books and easy to shape",
                "wood because it is strong",
              ),
              finalAnswer: "Wood or cardboard, because it is strong enough for books",
              steps: [
                s("Identify the need", "Strong enough for books.", "M1"),
                s("Choose and justify", "Wood or cardboard fits.", "A1"),
              ],
            }),
            vq({
              key: "pts5-make-5",
              difficulty: "advanced",
              prompt:
                "A student makes a paper bag to carry heavy school books, but it tears. Explain what went wrong and how to fix it.",
              answer: text(
                "paper is too weak for heavy loads; use a stronger material like plastic or cardboard, or add handles and double layers",
                "wrong material — paper is weak; use stronger material",
              ),
              finalAnswer:
                "Paper is too weak; use a stronger material like plastic or cardboard",
              steps: [
                s("Identify the problem", "Paper cannot hold heavy books.", "M1"),
                s("Suggest the fix", "Choose a stronger material.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
