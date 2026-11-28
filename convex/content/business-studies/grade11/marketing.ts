import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Business Studies, additional strand: Marketing. */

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

const mixTable = table(
  ["Element", "What it means", "Example"],
  [
    [
      "Product",
      "What is sold — features and quality",
      "A phone with long battery life",
    ],
    [
      "Price",
      "What is charged — cost, profit, competition",
      "KSh 15,000 for a phone",
    ],
    [
      "Place",
      "Where it is sold — distribution channels",
      "Shops, online, agents",
    ],
    [
      "Promotion",
      "How customers are informed — advertising",
      "TV ads, social media, posters",
    ],
  ],
  "The marketing mix (4 Ps)",
);

const marketTable = table(
  ["Market type", "Number of sellers", "Number of buyers", "Example"],
  [
    ["Perfect competition", "Many", "Many", "Agricultural produce markets"],
    ["Monopoly", "One", "Many", "Kenya Power, KPLC"],
    ["Oligopoly", "Few", "Many", "Telecoms (Safaricom, Airtel)"],
    ["Monopolistic", "Many", "Many", "Restaurants, clothing shops"],
  ],
  "Types of markets",
);

const marketingFlow = flow(
  "Marketing process",
  [
    ["Identify target market", "Decide who the product is for."],
    ["Develop marketing mix", "Set product, price, place and promotion."],
    ["Implement", "Launch product and execute marketing plan."],
    ["Monitor and adjust", "Check results and improve."],
  ],
  { caption: "Effective marketing starts with knowing your customer." },
);

export const marketing: StrandSeed = {
  slug: "marketing",
  title: "Marketing",
  subStrands: [
    {
      slug: "marketing-mix-and-market-types",
      title: "Marketing Mix and Market Types",
      description:
        "Describe the marketing mix (4 Ps) and types of market structures.",
      concepts: [
        makeConcept({
          slug: "marketing-mix-4ps",
          title: "The marketing mix (4 Ps)",
          summary:
            "Describe product, price, place and promotion as the marketing mix.",
          lesson: {
            objectives: [
              "Define the marketing mix",
              "Describe each of the 4 Ps",
              "Apply the marketing mix to a product",
            ],
            explanation: [
              "The marketing mix is the set of tools a business uses to market its product. It consists of four elements known as the 4 Ps: Product, Price, Place and Promotion.",
              "Product refers to what is being sold — its features, quality, design and packaging. A good product meets customer needs. Price is what is charged — it must cover costs, make profit and be competitive. Place is where the product is sold — distribution channels like shops, agents or online.",
              "Promotion is how customers learn about the product — advertising, sales promotion, public relations and personal selling. Effective promotion builds awareness and persuades customers to buy.",
              "The 4 Ps work together. A high-quality product (Product) priced competitively (Price) sold in convenient locations (Place) and promoted effectively (Promotion) is more likely to succeed. Businesses adjust the mix based on market conditions.",
            ],
            keyFacts: [
              {
                title: "Product",
                statement: "What is sold — features, quality, design.",
              },
              {
                title: "Price",
                statement: "What is charged — cost, profit, competition.",
              },
              {
                title: "Place",
                statement: "Where sold — distribution channels.",
              },
              {
                title: "Promotion",
                statement:
                  "How customers learn — advertising, sales promotion.",
              },
            ],
            workedExample: {
              problem:
                "A company launches a new soft drink. Describe the 4 Ps for this product.",
              steps: [
                "Product: refreshing soft drink in attractive bottles.",
                "Price: competitive with other drinks.",
                "Place: supermarkets, kiosks, online.",
                "Promotion: TV ads, social media, posters.",
              ],
              answer:
                "Product: soft drink; Price: competitive; Place: shops/online; Promotion: ads and social media",
            },
            commonMistakes: [
              "Thinking price is the only important P — all four must work together",
              "Ignoring promotion — a good product still needs marketing",
              "Setting price too high or too low without market research",
            ],
            realLifeLink:
              "Safaricom's marketing of M-Pesa used all 4 Ps: product (mobile money), price (low fees), place (agents everywhere), promotion (massive advertising).",
            diagrams: [mixTable, marketingFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Marketing mix",
              statement: "The 4 Ps: Product, Price, Place and Promotion.",
            },
            {
              kind: "principle",
              title: "Integration",
              statement:
                "All four Ps must work together for effective marketing.",
            },
            {
              kind: "property",
              title: "Customer focus",
              statement: "The marketing mix should meet customer needs.",
            },
          ],
          questions: [
            vq({
              key: "bus11-mkt-1",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: mixTable,
              answer: mcq(["Product", "Price", "Place", "Promotion"], 2),
              finalAnswer: "Place",
              steps: [
                s(
                  "Place refers to where the product is sold",
                  "Recall the 4 Ps.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bus11-mkt-2",
              difficulty: "foundation",
              prompt: "The marketing mix consists of:",
              answer: mcq(
                [
                  "Product, Price, Place, Promotion",
                  "Produce, Process, Package, Promote",
                  "Plan, Price, Place, Product",
                  "Profit, Price, Place, Promotion",
                ],
                0,
              ),
              finalAnswer: "Product, Price, Place, Promotion",
              steps: [
                s(
                  "4 Ps = Product, Price, Place, Promotion",
                  "Recall the mix.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bus11-mkt-3",
              difficulty: "standard",
              prompt:
                "A company wants to increase sales of its new soap. Suggest two promotion strategies.",
              answer: text(
                "advertise on TV/social media and offer discounts or free samples",
                "advertising and sales promotion",
              ),
              finalAnswer:
                "Advertising and sales promotion (discounts/samples)",
              steps: [
                s("Name one strategy", "Advertising.", "M1"),
                s("Name another", "Discounts or samples.", "A1"),
              ],
            }),
            vq({
              key: "bus11-mkt-4",
              difficulty: "standard",
              prompt:
                "Explain why place (distribution) is important in marketing.",
              answer: text(
                "customers must be able to find and buy the product easily; poor distribution limits sales",
                "customers need easy access to buy",
              ),
              finalAnswer:
                "Customers must easily find and buy the product; poor distribution limits sales",
              steps: [
                s("Identify the role", "Access to product.", "M1"),
                s(
                  "Explain consequence",
                  "Poor distribution = lost sales.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "bus11-mkt-5",
              difficulty: "advanced",
              prompt:
                "A new soft drink is launched but sales are low. The product is good and priced well, but few people know about it. Which P is failing and how can it be fixed?",
              answer: text(
                "promotion is failing; increase advertising, use social media, offer samples and run promotions",
                "promotion; increase advertising and awareness",
              ),
              finalAnswer:
                "Promotion is failing; increase advertising and awareness campaigns",
              steps: [
                s("Identify the problem", "Low awareness.", "M1"),
                s("Suggest solution", "More advertising and promotion.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "types-of-markets",
          title: "Types of markets",
          summary:
            "Describe market structures: perfect competition, monopoly, oligopoly and monopolistic.",
          lesson: {
            objectives: [
              "Define market structure",
              "Describe the four main market types",
              "Give examples of each in Kenya",
            ],
            explanation: [
              "Market structure describes how many sellers and buyers are in a market and how they compete. The main types are perfect competition, monopoly, oligopoly and monopolistic competition.",
              "Perfect competition has many sellers and buyers with identical products — like agricultural produce markets where farmers sell maize or vegetables. Prices are set by supply and demand.",
              "A monopoly has one seller controlling the market — like Kenya Power (KPLC) which is the sole electricity provider. The monopolist can set prices without competition, which may lead to high prices.",
              "An oligopoly has a few large sellers dominating the market — like Kenyan telecoms (Safaricom, Airtel, Telkom). They compete but also watch each other closely. Monopolistic competition has many sellers with differentiated products — like restaurants or clothing shops.",
            ],
            keyFacts: [
              {
                title: "Perfect competition",
                statement:
                  "Many sellers, identical products, price by supply/demand.",
              },
              {
                title: "Monopoly",
                statement: "One seller controls the market.",
              },
              { title: "Oligopoly", statement: "Few large sellers dominate." },
              {
                title: "Monopolistic",
                statement: "Many sellers, differentiated products.",
              },
            ],
            workedExample: {
              problem: "Classify Kenya Power's electricity market.",
              steps: [
                "Kenya Power is the only electricity provider.",
                "One seller = monopoly.",
              ],
              answer: "Monopoly",
            },
            commonMistakes: [
              "Confusing monopoly and oligopoly — monopoly is one seller, oligopoly is few",
              "Thinking perfect competition means no competition — it means many competitors",
              "Ignoring that market structure affects prices and choices",
            ],
            realLifeLink:
              "Kenya's telecom market is an oligopoly — Safaricom, Airtel and Telkom dominate, affecting prices and services.",
            diagrams: [marketTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Market structure",
              statement: "How many sellers and buyers are in a market.",
            },
            {
              kind: "property",
              title: "Competition level",
              statement: "Perfect = many; Monopoly = one; Oligopoly = few.",
            },
            {
              kind: "property",
              title: "Price control",
              statement:
                "Monopolies can set prices; competition keeps prices lower.",
            },
          ],
          questions: [
            vq({
              key: "bus11-mkt-6",
              difficulty: "foundation",
              prompt:
                "Study the table. Which of the following completes the cell marked ?",
              diagram: marketTable,
              answer: mcq(
                [
                  "Perfect competition",
                  "Monopoly",
                  "Oligopoly",
                  "Monopolistic",
                ],
                3,
              ),
              finalAnswer: "Monopolistic",
              steps: [
                s(
                  "Many sellers with differentiated products = monopolistic",
                  "Recall market types.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bus11-mkt-7",
              difficulty: "foundation",
              prompt: "Kenya Power is an example of a:",
              answer: mcq(
                [
                  "Perfect competition",
                  "Monopoly",
                  "Oligopoly",
                  "Monopolistic competition",
                ],
                1,
              ),
              finalAnswer: "Monopoly",
              steps: [
                s(
                  "Only one electricity provider",
                  "Identify market type.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "bus11-mkt-8",
              difficulty: "standard",
              prompt:
                "Classify Kenyan telecoms (Safaricom, Airtel, Telkom) by market structure.",
              answer: text(
                "oligopoly — few large sellers dominate",
                "oligopoly",
              ),
              finalAnswer: "Oligopoly",
              steps: [
                s("Few dominant sellers", "Identify the type.", "M1"),
                s("Name it", "Oligopoly.", "A1"),
              ],
            }),
            vq({
              key: "bus11-mkt-9",
              difficulty: "standard",
              prompt:
                "Explain why a monopoly can charge higher prices than a competitive market.",
              answer: text(
                "with only one seller, customers have no choice and cannot switch to competitors",
                "no competition means customers can't switch",
              ),
              finalAnswer:
                "No competition means customers cannot switch, allowing higher prices",
              steps: [
                s("Identify lack of choice", "Only one seller.", "M1"),
                s("Explain consequence", "Can charge more.", "A1"),
              ],
            }),
            vq({
              key: "bus11-mkt-10",
              difficulty: "advanced",
              prompt:
                "A new farmer wants to sell tomatoes at a local market. Classify this market structure and explain why prices may vary between sellers.",
              answer: text(
                "perfect competition — many sellers with similar products; prices vary due to quality, freshness and location",
                "perfect competition; prices vary by quality/location",
              ),
              finalAnswer:
                "Perfect competition; prices vary by quality, freshness and location",
              steps: [
                s("Identify the type", "Perfect competition.", "M1"),
                s(
                  "Explain price variation",
                  "Quality and location differences.",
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
