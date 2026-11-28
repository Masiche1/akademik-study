import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 6 Agriculture (Upper Primary).
 * Strand: Farm Products and Marketing. */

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

const marketChannelsTable = table(
  ["Channel", "Description", "Advantage", "Disadvantage"],
  [
    ["Farm gate", "Buyer comes to the farm", "No transport cost", "Low prices"],
    ["Local market", "Sold at a market centre", "Fair prices, cash", "Transport needed"],
    ["Middlemen/traders", "Sold to buyers who resell", "Ready market", "Lower prices paid"],
    ["Cooperatives", "Sold through a group", "Better bargaining power", "Must follow rules"],
  ],
  "Ways farmers sell their produce",
);

const farmToMarketFlow = flow(
  "Steps in marketing farm produce",
  [
    ["Harvesting", "Gather produce at the right stage of maturity."],
    ["Grading and packaging", "Sort by quality and pack in clean containers."],
    ["Transport", "Move produce to market safely and quickly."],
    ["Selling", "Sell at a fair price through a suitable channel."],
    ["Keeping records", "Record sales to track profits and plan."],
  ],
  { caption: "Good marketing gives farmers better prices and less waste." },
);

const preservationTable = table(
  ["Method", "How it works", "Examples", "Keeps food for"],
  [
    ["Drying", "Remove moisture in the sun", "Maize, beans, fish", "Months"],
    ["Smoking", "Smoke over fire", "Fish, meat", "Weeks to months"],
    ["Cooling", "Keep at low temperature", "Milk, vegetables", "Days"],
    ["Fermenting", "Use microbes to change food", "Milk to yoghurt, sugarcane to alcohol", "Weeks"],
    ["Canning", "Seal in airtight containers", "Fruits, vegetables", "Years"],
  ],
  "Ways of preserving food",
);

/* ------------------------------------------------------------------ */
/* Strand: Farm Products and Marketing                                */
/* ------------------------------------------------------------------ */

export const farmProductsAndMarketing6: StrandSeed = {
  slug: "farm-products-and-marketing",
  title: "Farm Products and Marketing",
  subStrands: [
    {
      slug: "marketing-and-preservation",
      title: "Marketing and Preservation",
      description:
        "Describe how farm produce is marketed and how food can be preserved for longer storage.",
      concepts: [
        makeConcept({
          slug: "selling-farm-produce",
          title: "Selling farm produce",
          summary:
            "Describe the channels farmers use to sell produce and the steps involved in marketing.",
          lesson: {
            objectives: [
              "List the channels farmers use to sell produce",
              "Explain the steps in marketing farm produce",
              "Explain why quality and records matter",
            ],
            explanation: [
              "Marketing is the process of selling farm produce to buyers. Farmers can sell at the farm gate, at local markets, through middlemen (traders) or through cooperatives. Each channel has advantages and disadvantages.",
              "Selling at the farm gate is convenient — buyers come to the farm — but prices are often low. Local markets give fair prices and cash, but farmers need transport. Middlemen buy produce and resell it at a profit, paying farmers lower prices. Cooperatives are groups of farmers who sell together, giving them better bargaining power and access to bigger markets.",
              "Before selling, farmers must grade and package produce — sorting it by size and quality and packing it in clean containers so it stays fresh. Produce should be transported quickly to avoid spoilage. Prices depend on quality, quantity, season and demand.",
              "Keeping records is important. Farmers should record what they sold, to whom, at what price and their costs (seeds, fertiliser, labour). Records help farmers know if they are making profit and plan for the next season.",
            ],
            keyFacts: [
              {
                title: "Farm gate",
                statement:
                  "Convenient but often gives low prices.",
              },
              {
                title: "Local market",
                statement: "Fair prices and cash, but needs transport.",
              },
              {
                title: "Cooperatives",
                statement:
                  "Groups of farmers selling together for better prices.",
              },
              {
                title: "Records",
                statement:
                  "Tracking sales and costs helps farmers plan and profit.",
              },
            ],
            workedExample: {
              problem:
                "A farmer grows tomatoes but sells them cheaply to a middleman at the farm gate. Suggest two better ways he could sell and explain why.",
              steps: [
                "Take graded, packed tomatoes to a local market for fair prices.",
                "Join a cooperative to sell together and get better bargaining power.",
              ],
              answer:
                "Local market or cooperative — both give fairer prices than a middleman at the farm gate",
            },
            commonMistakes: [
              "Selling everything to one middleman — they pay low prices and control the market",
              "Selling ungraded, poorly packed produce — buyers pay less for poor quality",
              "Not keeping records — farmers cannot tell if they are making profit",
            ],
            realLifeLink:
              "Kenyan farmers' cooperatives like the Kenya Coffee and Tea cooperatives help smallholders sell together and get better prices.",
            diagrams: [marketChannelsTable, farmToMarketFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing",
              statement:
                "The process of selling farm produce to buyers for money.",
            },
            {
              kind: "property",
              title: "Quality matters",
              statement:
                "Graded, well-packed produce fetches better prices.",
            },
            {
              kind: "principle",
              title: "Records",
              statement:
                "Keeping sales and cost records helps farmers know their profit.",
            },
          ],
          questions: [
            vq({
              key: "ag6-market-1",
              difficulty: "foundation",
              prompt:
                "Study the flow. Which of the following completes the cell marked ?",
              diagram: farmToMarketFlow,
              answer: mcq(
                ["Eating", "Selling", "Burning", "Giving away"],
                1,
              ),
              finalAnswer: "Selling",
              steps: [
                s(
                  "After transport, produce is sold",
                  "Recall the marketing steps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag6-market-2",
              difficulty: "foundation",
              prompt:
                "Which marketing channel gives farmers the best bargaining power?",
              answer: mcq(
                ["Farm gate", "Middlemen", "Cooperatives", "Roadside"],
                2,
              ),
              finalAnswer: "Cooperatives",
              steps: [
                s(
                  "Cooperatives sell together for better prices",
                  "Recall the channels.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag6-market-3",
              difficulty: "standard",
              prompt:
                "A farmer sells maize at the farm gate to a middleman. Give one advantage and one disadvantage of this channel.",
              answer: text(
                "advantage - convenient, no transport cost; disadvantage - low prices paid",
                "convenient but low prices",
              ),
              finalAnswer:
                "Convenient (no transport) but prices are often low",
              steps: [
                s("Give advantage", "Convenient, no transport.", "B1"),
                s("Give disadvantage", "Low prices.", "B1"),
              ],
            }),
            vq({
              key: "ag6-market-4",
              difficulty: "standard",
              prompt:
                "Why should farmers grade and package their produce before selling?",
              answer: text(
                "grading sorts produce by quality and packaging keeps it fresh; both make buyers pay better prices",
                "better quality and packaging fetch higher prices",
              ),
              finalAnswer:
                "Grading and packaging improve quality, so buyers pay better prices",
              steps: [
                s("Identify the benefit", "Better quality attracts buyers.", "M1"),
                s("Link to price", "Higher quality means higher prices.", "A1"),
              ],
            }),
            vq({
              key: "ag6-market-5",
              difficulty: "advanced",
              prompt:
                "A farmer made good sales this season but cannot tell if he made a profit. Explain why keeping records matters and what he should record.",
              answer: text(
                "records show income from sales minus costs (seeds, fertiliser, labour); he should record sales, buyers, prices and all costs to know his profit",
                "records track sales and costs to show profit",
              ),
              finalAnswer:
                "Records show sales minus costs = profit; record sales, prices and expenses",
              steps: [
                s(
                  "Explain record purpose",
                  "Records show profit or loss.",
                  "M1",
                ),
                s(
                  "Say what to record",
                  "Sales, prices, costs (seeds, fertiliser, labour).",
                  "A1",
                ),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "preserving-food-and-inputs",
          title: "Preserving food and farm inputs",
          summary:
            "Describe ways of preserving food and the farm inputs farmers need to grow crops and keep animals.",
          lesson: {
            objectives: [
              "Explain why food is preserved",
              "Describe methods of preserving food",
              "Identify farm inputs farmers need",
            ],
            explanation: [
              "Food preservation is keeping food safe and good to eat for a longer time. Fresh food spoils quickly because of bacteria, moulds and enzymes. Preservation stops or slows these, so food is available when needed — during dry seasons or when crops fail.",
              "Drying removes moisture — maize, beans and fish are dried in the sun. Smoking fish and meat over fire preserves them for weeks or months. Cooling keeps milk and vegetables fresh for days. Fermenting uses microbes to change food — milk becomes yoghurt and sugarcane becomes alcohol. Canning seals food in airtight containers so it lasts for years.",
              "Farm inputs are things farmers need to produce crops and keep animals. These include seeds, fertiliser, manure, pesticides, farm tools, feed for animals, veterinary drugs and water. Good inputs give healthy crops and animals and better yields.",
              "Farmers must use inputs correctly. Too much fertiliser or pesticide can harm the soil, water and people who eat the food. Following instructions and using recommended amounts keeps farms and food safe.",
            ],
            keyFacts: [
              {
                title: "Drying",
                statement:
                  "Removing moisture in the sun; used for maize, beans, fish.",
              },
              {
                title: "Fermenting",
                statement:
                  "Using microbes to change food; milk to yoghurt.",
              },
              {
                title: "Farm inputs",
                statement:
                  "Seeds, fertiliser, manure, pesticides, tools, feed, drugs, water.",
              },
              {
                title: "Safe use",
                statement:
                  "Use inputs at recommended amounts to avoid harming people and soil.",
              },
            ],
            workedExample: {
              problem:
                "A fish trader wants to keep fish good for longer without a fridge. Suggest two preservation methods and explain how each works.",
              steps: [
                "Dry the fish in the sun to remove moisture.",
                "Smoke the fish over fire; smoke preserves it for weeks or months.",
              ],
              answer: "Drying or smoking — both remove moisture and slow spoilage",
            },
            commonMistakes: [
              "Thinking food spoils only from dirt — bacteria, moulds and enzymes also cause spoilage",
              "Using too much fertiliser or pesticide — harms soil, water and people",
              "Thinking preservation is only for fish — maize, beans, milk and fruits are also preserved",
            ],
            realLifeLink:
              "Kenyan families preserve sukuma wiki by drying it, make yoghurt from milk by fermenting, and store maize in airtight tins to stop weevils.",
            diagrams: [preservationTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Food preservation",
              statement:
                "Keeping food safe and good to eat for a longer time.",
            },
            {
              kind: "property",
              title: "Spoilage causes",
              statement:
                "Bacteria, moulds and enzymes make fresh food spoil quickly.",
            },
            {
              kind: "definition",
              title: "Farm input",
              statement:
                "Anything a farmer needs to grow crops or keep animals: seeds, fertiliser, feed, tools, drugs.",
            },
          ],
          questions: [
            vq({
              key: "ag6-preserve-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: table(
                ["Method", "How it works"],
                [
                  ["Drying", "Remove moisture in the sun"],
                  ["Smoking", "Smoke over fire"],
                  ["Fermenting", "?"],
                ],
              ),
              answer: mcq(
                [
                  "Seal in airtight containers",
                  "Use microbes to change food",
                  "Keep at low temperature",
                  "Remove all water",
                ],
                1,
              ),
              finalAnswer: "Use microbes to change food",
              steps: [
                s(
                  "Fermenting uses microbes",
                  "Recall preservation methods.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "ag6-preserve-2",
              difficulty: "foundation",
              prompt:
                "Which farm input is used to feed animals?",
              answer: mcq(
                ["Fertiliser", "Feed", "Pesticide", "Seed"],
                1,
              ),
              finalAnswer: "Feed",
              steps: [
                s("Feed is for animals", "Recall farm inputs.", "B1"),
              ],
            }),
            vq({
              key: "ag6-preserve-3",
              difficulty: "standard",
              prompt:
                "Explain why preserving food is important for farming families.",
              answer: text(
                "fresh food spoils quickly; preserved food lasts longer so families have food during dry seasons or when crops fail",
                "preserved food prevents hunger when fresh food is scarce",
              ),
              finalAnswer:
                "Preserved food lasts longer, preventing hunger during shortages",
              steps: [
                s("Identify the problem", "Fresh food spoils quickly.", "M1"),
                s("Explain the benefit", "Preserved food prevents hunger.", "A1"),
              ],
            }),
            vq({
              key: "ag6-preserve-4",
              difficulty: "standard",
              prompt:
                "Name two farm inputs a crop farmer needs and say what each is used for.",
              answer: text(
                "seeds - to plant crops; fertiliser - to feed the soil; pesticides - to control pests",
                "seeds and fertiliser",
                "pesticides and tools",
              ),
              finalAnswer: "e.g. seeds to plant; fertiliser to feed soil",
              steps: [
                s("Name first input and use", "e.g. seeds to plant.", "B1"),
                s("Name second input and use", "e.g. fertiliser feeds soil.", "B1"),
              ],
            }),
            vq({
              key: "ag6-preserve-5",
              difficulty: "advanced",
              prompt:
                "A farmer sprays too much pesticide on his vegetables to kill all pests quickly. Explain two dangers of this and suggest a better approach.",
              answer: text(
                "excess pesticide harms people who eat the vegetables and pollutes soil and water; use recommended amounts and follow instructions, or use natural pest control",
                "too much pesticide poisons food and soil; use correct amounts",
              ),
              finalAnswer:
                "Excess pesticide harms people and the environment; use recommended amounts",
              steps: [
                s("Identify dangers", "Poisons food, soil and water.", "M1"),
                s("Suggest better approach", "Use recommended amounts or natural control.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
