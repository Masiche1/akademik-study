import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 4 Social Studies (Upper Primary).
 * Strand: My Community and Environment. */

const mcq = (options: string[], correctIndex: number): Answer => ({ type: "mcq", options, correctIndex });
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

const communityTable = table(
  ["Place", "What happens there"],
  [
    ["Home", "Family lives, sleeps and shares meals"],
    ["School", "Children learn and play"],
    ["Market", "People buy and sell goods"],
    ["Hospital", "Sick people get treatment"],
    ["Farm", "Crops and animals are grown and kept"],
  ],
  "Places in our community",
);

const envFlow = flow(
  "Taking care of our environment",
  [
    ["Keep it clean", "Do not litter; put rubbish in bins."],
    ["Plant trees", "Trees give shade and clean air."],
    ["Save water", "Close taps; use water wisely."],
    ["Protect animals", "Do not harm wild or domestic animals."],
  ],
);

export const myCommunity: StrandSeed = {
  slug: "my-community-and-environment",
  title: "My Community and Environment",
  subStrands: [
    {
      slug: "places-in-the-community",
      title: "Places in the Community",
      description: "Identify places in the community and what happens in each.",
      concepts: [
        makeConcept({
          slug: "places-and-roles-in-the-community",
          title: "Places and roles in the community",
          summary: "Identify community places like homes, schools, markets and hospitals and their roles.",
          lesson: {
            objectives: [
              "Name places in the community",
              "Describe what happens in each place",
              "Explain how community members use these places",
            ],
            explanation: [
              "A community is a group of people living together in one area. It has different places where people live, work, learn, buy things and get help.",
              "At home, families live, cook and sleep. At school, children learn reading, writing and maths. At the market, people buy fresh food and sell goods. At the hospital, sick people receive treatment from nurses and doctors.",
              "On farms, people grow crops like maize and keep animals like cows and goats. At the church or mosque, people worship. At the post office, people send letters. Each place has a special role that helps the community work.",
              "We use these places every day. We sleep at home, study at school, buy food at the market and visit the hospital when we are sick. A good community has clean, safe and well-run places.",
            ],
            keyFacts: [
              { title: "Community", statement: "A group of people living together in one area." },
              { title: "Home", statement: "Where families live and share meals." },
              { title: "School", statement: "Where children learn." },
              { title: "Market", statement: "Where people buy and sell goods." },
              { title: "Hospital", statement: "Where sick people get treatment." },
            ],
            workedExample: {
              problem: "Where do people go when they are sick? Why?",
              steps: [
                "Sick people need medicine and treatment.",
                "They go to the hospital or clinic.",
              ],
              answer: "The hospital, because that is where they receive treatment",
            },
            commonMistakes: [
              "Thinking the market is only for selling — people also buy there",
              "Forgetting that farms are part of the community too",
              "Confusing school with market — school is for learning, market for buying/selling",
            ],
            realLifeLink: "In Kenya, every village has a market, a school and often a health centre — these are the heart of community life.",
            diagrams: [communityTable],
          },
          principles: [
            { kind: "definition", title: "Community", statement: "A group of people living together in one area." },
            { kind: "property", title: "Places", statement: "Each place in a community has a special role." },
          ],
          questions: [
            vq({
              key: "ss4-place-1", difficulty: "foundation",
              prompt: "Study the table. Which place is missing?",
              diagram: communityTable,
              answer: mcq(["Home", "School", "Hospital", "Beach"], 3),
              finalAnswer: "Beach",
              steps: [s("Beach is not a typical community place like the others", "Compare places.", "B1")],
            }),
            vq({
              key: "ss4-place-2", difficulty: "foundation",
              prompt: "Where do children go to learn?",
              answer: mcq(["Market", "School", "Hospital", "Farm"], 1),
              finalAnswer: "School",
              steps: [s("Children learn at school", "Recall community places.", "B1")],
            }),
            vq({
              key: "ss4-place-3", difficulty: "standard",
              prompt: "State two places in the community and what happens in each.",
              answer: text(
                "market — people buy and sell goods; hospital — sick people get treatment",
                "school — children learn; market — buying and selling",
              ),
              finalAnswer: "Market (buying/selling) and hospital (treatment)",
              steps: [
                s("Name one place and role", "Market or hospital.", "B1"),
                s("Name another", "School or farm.", "B1"),
              ],
            }),
            vq({
              key: "ss4-place-4", difficulty: "standard",
              prompt: "Why is the market important to a community?",
              answer: text(
                "people can buy fresh food and sell their goods there; it helps the community get what it needs",
                "people buy and sell goods there",
              ),
              finalAnswer: "People buy and sell goods there, meeting community needs",
              steps: [
                s("Identify market function", "Buying and selling.", "M1"),
                s("Explain importance", "Meets community needs.", "A1"),
              ],
            }),
            vq({
              key: "ss4-place-5", difficulty: "advanced",
              prompt: "A new family moves into your village. Name two places they will visit in their first week and why.",
              answer: text(
                "the market to buy food and the school to register children; also the health centre if needed",
                "market for food and school for children",
              ),
              finalAnswer: "Market (food) and school (children's education)",
              steps: [
                s("Name one place", "Market.", "M1"),
                s("Name another", "School or health centre.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "taking-care-of-the-environment",
          title: "Taking Care of the Environment",
          summary: "Describe ways to keep the community and environment clean and safe.",
          lesson: {
            objectives: [
              "Explain why a clean environment is important",
              "Describe ways to keep the environment clean",
              "State how to protect plants and animals",
            ],
            explanation: [
              "A clean environment keeps people healthy and prevents diseases. Garbage attracts flies and mosquitoes that spread disease. Dirty water can make people sick.",
              "To keep the environment clean, we should not litter — put rubbish in bins. We should sweep our homes and school compounds. We should plant trees for shade and clean air. We should close taps to save water.",
              "Protecting plants means not cutting trees carelessly and watering gardens. Protecting animals means not harming them, feeding pets well and not polluting their homes.",
              "Everyone in the community has a role. Children can help clean, plant trees and save water. Parents can teach good habits. The whole community benefits when everyone works together.",
            ],
            keyFacts: [
              { title: "Clean environment", statement: "Keeps people healthy and prevents disease." },
              { title: "Do not litter", statement: "Put rubbish in bins." },
              { title: "Plant trees", statement: "Trees give shade, clean air and prevent soil erosion." },
              { title: "Save water", statement: "Close taps; do not waste water." },
            ],
            workedExample: {
              problem: "Why should we not throw rubbish on the ground?",
              steps: [
                "Rubbish attracts flies and mosquitoes.",
                "It spreads disease and makes the area dirty.",
              ],
              answer: "Because rubbish spreads disease and makes the environment dirty",
            },
            commonMistakes: [
              "Thinking only adults should clean — everyone helps",
              "Believing littering is harmless — it spreads disease",
              "Forgetting that trees need care too",
            ],
            realLifeLink: "Kenya has 'Clean-Up Day' where communities clean public places together.",
            diagrams: [envFlow],
          },
          principles: [
            { kind: "principle", title: "Cleanliness", statement: "A clean environment prevents disease and keeps people healthy." },
            { kind: "principle", title: "Shared responsibility", statement: "Everyone in the community helps keep it clean." },
          ],
          questions: [
            vq({
              key: "ss4-env-1", difficulty: "foundation",
              prompt: "Study the flow. Which step comes first?",
              diagram: envFlow,
              answer: mcq(["Plant trees", "Keep it clean", "Save water", "Protect animals"], 1),
              finalAnswer: "Keep it clean",
              steps: [s("The flow starts with keeping clean", "Recall the steps.", "B1")],
            }),
            vq({
              key: "ss4-env-2", difficulty: "foundation",
              prompt: "Why should we plant trees?",
              answer: mcq([
                "They look nice only",
                "They give shade, clean air and prevent soil erosion",
                "They make money directly",
                "They attract animals only",
              ], 1),
              finalAnswer: "Shade, clean air and soil protection",
              steps: [s("Trees provide shade, air and soil protection", "Recall benefits.", "B1")],
            }),
            vq({
              key: "ss4-env-3", difficulty: "standard",
              prompt: "State two ways to keep the environment clean.",
              answer: text(
                "do not litter and put rubbish in bins; sweep compounds and plant trees",
                "no littering and planting trees",
              ),
              finalAnswer: "Do not litter and plant trees",
              steps: [
                s("Name one way", "No littering.", "B1"),
                s("Name another", "Planting trees.", "B1"),
              ],
            }),
            vq({
              key: "ss4-env-4", difficulty: "standard",
              prompt: "Explain why littering is harmful to the community.",
              answer: text(
                "rubbish attracts flies and mosquitoes that spread disease; it makes the area dirty and unpleasant",
                "spreads disease and makes area dirty",
              ),
              finalAnswer: "It spreads disease and makes the area dirty",
              steps: [
                s("Identify harm", "Disease spread.", "M1"),
                s("Explain further", "Dirty and unpleasant.", "A1"),
              ],
            }),
            vq({
              key: "ss4-env-5", difficulty: "advanced",
              prompt: "Your school compound has rubbish everywhere. Suggest a plan to clean it and keep it clean.",
              answer: text(
                "organise a clean-up day, put bins around the school, teach students not to litter and plant trees",
                "clean-up day, bins, no littering, trees",
              ),
              finalAnswer: "Organise clean-up, provide bins, teach no littering and plant trees",
              steps: [
                s("Suggest immediate action", "Clean-up day.", "M1"),
                s("Suggest prevention", "Bins, rules, trees.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
