import type { PriceTagsDiagram, ReceiptDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";

/* Money and shopping: bills, change, best buys (Grade 7); discounts, profit and loss (Grade 8). */

const MARKET_PHOTO = "https://hercules-cdn.com/file_V2E5rp7mdkJg3E4f3MotMqQ7";
const SHELF_PHOTO = "https://hercules-cdn.com/file_PzAO8RUP8Jnw5cpO3kjUiVds";

const receipt = (r: Omit<ReceiptDiagram, "type">): ReceiptDiagram => ({
  type: "receipt",
  ...r,
});
const tags = (
  t: PriceTagsDiagram["tags"],
  caption?: string,
): PriceTagsDiagram => ({
  type: "priceTags",
  tags: t,
  ...(caption ? { caption } : {}),
});

const dukaBill = receipt({
  shop: "Mama Wanjiku Duka",
  subtitle: "Kiambu Road",
  items: [
    { name: "Maize flour 2 kg", qty: "2", unitPrice: "180", amount: "360" },
    { name: "Sugar 1 kg", qty: "3", unitPrice: "160", amount: "480" },
    { name: "Milk 500 ml", qty: "4", unitPrice: "60", amount: "240" },
    { name: "Bread", qty: "1", unitPrice: "65", amount: "65" },
  ],
  totals: [{ label: "TOTAL", value: "?", bold: true }],
});

const oilTags = tags(
  [
    { name: "Cooking oil", price: "KSh 340", detail: "1 litre" },
    { name: "Cooking oil", price: "KSh 960", detail: "3 litres" },
    { name: "Cooking oil", price: "KSh 1,550", detail: "5 litres" },
  ],
  "Which size is the best buy?",
);

/* ------------------------------------------------------------------ */
/* Grade 7: shopping bills, change and best buys                      */
/* ------------------------------------------------------------------ */

const shopping7 = makeConcept({
  slug: "shopping-bills-change-and-best-buys",
  title: "Shopping: bills, change and best buys",
  summary:
    "Read and complete shop receipts, work out change, and compare unit prices to find the best buy.",
  lesson: {
    objectives: [
      "Complete a shopping bill: quantity times unit price, then add the amounts",
      "Work out the change from a given amount of money",
      "Compare prices per unit (per kg, per litre, per item) to find the best buy",
    ],
    explanation: [
      "A bill or receipt lists each item with its quantity, its price for one (unit price) and the amount. Amount $=$ quantity $\\times$ unit price. The total is the sum of the amounts.",
      "Change $=$ money given $-$ total bill. Check it by adding the change to the bill: you should get back the money given.",
      "Bigger packs are not always cheaper. To compare, find the price of one unit (one litre, one kilogram) for each pack. The lowest unit price is the best buy.",
    ],
    keyFacts: [
      { title: "Amount", statement: "Quantity $\\times$ unit price." },
      { title: "Change", statement: "Money given $-$ total." },
      {
        title: "Unit price",
        statement: "Price $\\div$ number of units. Lowest is the best buy.",
      },
    ],
    workedExample: {
      problem:
        "Find the total of Mama Wanjiku's bill and the change from KSh 1,500.",
      diagram: dukaBill,
      steps: [
        "Amounts: $360$, $480$, $240$, $65$.",
        "Total $=360+480+240+65=1145$.",
        "Change $=1500-1145=355$.",
      ],
      answer: "Total KSh 1,145; change KSh 355",
    },
    commonMistakes: [
      "Adding the unit prices instead of the amounts",
      "Assuming the biggest pack is always the cheapest",
      "Forgetting to check change by adding it back to the bill",
    ],
    realLifeLink:
      "Every trip to the duka, the market or the supermarket uses these skills.",
    diagrams: [
      {
        type: "image",
        url: MARKET_PHOTO,
        alt: "A colourful fruit and vegetable stall at a Kenyan market",
        caption:
          "At the market, prices are often given per heap or per kilogram.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Amount",
      statement: "Quantity $\\times$ unit price.",
    },
    {
      kind: "principle",
      title: "Best buy",
      statement: "Compare the price for the same quantity.",
    },
  ],
  questions: [
    vq({
      key: "m7-shop-1",
      difficulty: "foundation",
      prompt: "Find the total of the bill.",
      diagram: dukaBill,
      answer: { type: "numeric", value: 1145, unit: "KSh" },
      finalAnswer: "KSh 1,145",
      steps: [
        s("$360+480+240+65$", "Add the amounts column.", "M1"),
        s("$=1145$", "Total.", "A1"),
      ],
    }),
    vq({
      key: "m7-shop-2",
      difficulty: "foundation",
      prompt:
        "The customer pays the bill with three KSh 500 notes. Find the change.",
      diagram: dukaBill,
      answer: { type: "numeric", value: 355, unit: "KSh" },
      finalAnswer: "KSh 355",
      steps: [
        s("Paid $=3\\times500=1500$", "Money given.", "B1"),
        s("$1500-1145=355$", "Change.", "A1"),
      ],
    }),
    vq({
      key: "m7-shop-3",
      difficulty: "standard",
      prompt:
        "Fill in the missing amounts and the total on the stationery receipt. Enter the total.",
      diagram: receipt({
        shop: "Bidii Stationers",
        items: [
          { name: "Exercise book", qty: "6", unitPrice: "45", amount: "?" },
          { name: "Pen", qty: "4", unitPrice: "?", amount: "100" },
          { name: "Geometry set", qty: "1", unitPrice: "350", amount: "350" },
        ],
        totals: [{ label: "TOTAL", value: "?", bold: true }],
      }),
      answer: { type: "numeric", value: 720, unit: "KSh" },
      finalAnswer: "Books KSh 270; pen KSh 25 each; total KSh 720",
      steps: [
        s("$6\\times45=270$", "Amount for the books.", "B1"),
        s("$100\\div4=25$", "Unit price of a pen.", "B1"),
        s("$270+100+350=720$", "Total.", "B1"),
      ],
    }),
    vq({
      key: "m7-shop-4",
      difficulty: "standard",
      prompt:
        "Find the price of 1 litre in each pack. Which pack is the best buy?",
      diagram: oilTags,
      answer: {
        type: "mcq",
        options: ["1 litre", "3 litres", "5 litres", "All the same"],
        correctIndex: 2,
      },
      finalAnswer: "5 litres (KSh 310 per litre)",
      steps: [
        s("$340$, $960\\div3=320$, $1550\\div5=310$", "Price per litre.", "M1"),
        s("KSh 310 per litre is the lowest", "Compare.", "A1"),
      ],
    }),
    vq({
      key: "m7-shop-5",
      difficulty: "standard",
      prompt:
        "At the market, tomatoes are sold at 3 for KSh 50. Achieng buys 12 tomatoes. How much does she pay?",
      diagram: {
        type: "image",
        url: MARKET_PHOTO,
        alt: "A market stall with heaps of tomatoes, onions and fruit",
      },
      answer: { type: "numeric", value: 200, unit: "KSh" },
      finalAnswer: "KSh 200",
      steps: [
        s("$12\\div3=4$ groups", "Number of lots of 3.", "M1"),
        s("$4\\times50=200$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "m7-shop-6",
      difficulty: "advanced",
      prompt:
        "A supermarket sells maize flour in 2 kg packets at KSh 185 and 5 kg bags at KSh 440. A school needs 20 kg. How much does it save by buying 5 kg bags instead of 2 kg packets?",
      diagram: {
        type: "image",
        url: SHELF_PHOTO,
        alt: "A supermarket shelf with cooking oil bottles and maize flour packets",
      },
      answer: { type: "numeric", value: 90, unit: "KSh" },
      finalAnswer: "KSh 90",
      steps: [
        s("2 kg packets: $10\\times185=1850$", "$20\\div2=10$ packets.", "M1"),
        s("5 kg bags: $4\\times440=1760$", "$20\\div5=4$ bags.", "M1"),
        s("$1850-1760=90$", "Saving.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 8: discounts, profit and loss when shopping                  */
/* ------------------------------------------------------------------ */

const saleTags = tags(
  [
    {
      name: "School shoes",
      price: "KSh 2,400",
      oldPrice: "KSh 3,000",
      badge: "SALE",
    },
    {
      name: "School bag",
      price: "KSh 1,350",
      oldPrice: "KSh 1,800",
      badge: "25% OFF",
    },
    { name: "Sweater", price: "?", oldPrice: "KSh 1,200", badge: "15% OFF" },
  ],
  "Back-to-school sale.",
);

const vatReceipt = receipt({
  shop: "Jumla Supermarket",
  subtitle: "Prices include 16% VAT",
  items: [
    { name: "Rice 5 kg", qty: "1", unitPrice: "1,050", amount: "1,050" },
    { name: "Soap bar", qty: "5", unitPrice: "90", amount: "450" },
    { name: "Tea leaves 500 g", qty: "2", unitPrice: "250", amount: "500" },
  ],
  totals: [
    { label: "Subtotal", value: "2,000" },
    { label: "Discount 5%", value: "?" },
    { label: "TO PAY", value: "?", bold: true },
  ],
});

const discount8 = makeConcept({
  slug: "shopping-discounts-profit-and-loss",
  title: "Shopping: discounts, profit and loss",
  summary:
    "Use sale tags and receipts to find discounts, percentage discounts, sale prices, and a trader's profit or loss.",
  lesson: {
    objectives: [
      "Find a discount and the sale price from a percentage",
      "Find the percentage discount from the marked and sale prices",
      "Find the profit or loss of a trader as a percentage of the buying price",
    ],
    explanation: [
      "The marked price is the price on the tag before the sale. Discount $=$ marked price $-$ sale price. Percentage discount $=\\frac{\\text{discount}}{\\text{marked price}}\\times100\\%$.",
      "To find a sale price from a percentage discount, either find the discount and subtract it, or multiply: $15\\%$ off means you pay $85\\%$, so sale price $=0.85\\times$ marked price.",
      "A trader buys goods at the cost (buying) price and sells them at the selling price. Profit $=$ selling $-$ buying. Percentage profit or loss is always worked out on the buying price.",
    ],
    keyFacts: [
      {
        title: "Percentage discount",
        statement:
          "$\\frac{\\text{discount}}{\\text{marked price}}\\times100\\%$.",
      },
      { title: "Sale price", statement: "$(100-d)\\%$ of the marked price." },
      {
        title: "Profit %",
        statement:
          "$\\frac{\\text{profit}}{\\text{buying price}}\\times100\\%$.",
      },
    ],
    workedExample: {
      problem:
        "School shoes marked KSh 3,000 are sold for KSh 2,400. Find the percentage discount.",
      diagram: saleTags,
      steps: [
        "Discount $=3000-2400=600$.",
        "$\\frac{600}{3000}\\times100=20\\%$.",
      ],
      answer: "20%",
    },
    commonMistakes: [
      "Dividing the discount by the sale price instead of the marked price",
      "Working out percentage profit on the selling price instead of the buying price",
      "Subtracting the percentage itself (e.g. KSh 1,200 $-$ 15) instead of 15% of the price",
    ],
    realLifeLink:
      "Shops use discounts to attract customers, and every mama mboga needs to know whether she is making a profit.",
    diagrams: [vatReceipt],
  },
  principles: [
    {
      kind: "formula",
      title: "Percentage discount",
      statement: "Discount $\\div$ marked price $\\times100\\%$.",
    },
    {
      kind: "formula",
      title: "Percentage profit",
      statement: "Profit $\\div$ buying price $\\times100\\%$.",
    },
  ],
  questions: [
    vq({
      key: "m8-sale-1",
      difficulty: "foundation",
      prompt: "Find the percentage discount on the school shoes.",
      diagram: saleTags,
      answer: { type: "numeric", value: 20, unit: "%" },
      finalAnswer: "20%",
      steps: [
        s("$3000-2400=600$", "Discount.", "M1"),
        s("$\\frac{600}{3000}\\times100=20$", "Out of the marked price.", "A1"),
      ],
    }),
    vq({
      key: "m8-sale-2",
      difficulty: "foundation",
      prompt: "Check the tag: is the school bag really 25% off?",
      diagram: saleTags,
      answer: {
        type: "mcq",
        options: [
          "Yes, the discount is 25%",
          "No, it is 30% off",
          "No, it is 20% off",
          "No, it is 35% off",
        ],
        correctIndex: 0,
      },
      finalAnswer: "Yes: $\\frac{450}{1800}=25\\%$",
      steps: [
        s(
          "$1800-1350=450$; $\\frac{450}{1800}\\times100=25$",
          "Discount out of the marked price.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "m8-sale-3",
      difficulty: "standard",
      prompt: "Find the sale price of the sweater.",
      diagram: saleTags,
      answer: { type: "numeric", value: 1020, unit: "KSh" },
      finalAnswer: "KSh 1,020",
      steps: [
        s("Discount $=0.15\\times1200=180$", "15% of the marked price.", "M1"),
        s("$1200-180=1020$", "Sale price.", "A1"),
      ],
    }),
    vq({
      key: "m8-sale-4",
      difficulty: "standard",
      prompt:
        "Complete the receipt: find the 5% discount and the amount to pay.",
      diagram: vatReceipt,
      answer: { type: "numeric", value: 1900, unit: "KSh" },
      finalAnswer: "Discount KSh 100; to pay KSh 1,900",
      steps: [
        s("$0.05\\times2000=100$", "Discount.", "M1"),
        s("$2000-100=1900$", "Amount to pay.", "A1"),
      ],
    }),
    vq({
      key: "m8-sale-5",
      difficulty: "standard",
      prompt:
        "A mama mboga buys a crate of 60 avocados for KSh 900 and sells them at KSh 20 each. Find her percentage profit.",
      diagram: {
        type: "image",
        url: MARKET_PHOTO,
        alt: "A market stall with avocados, tomatoes and fruit",
      },
      answer: { type: "numeric", value: 33.3, unit: "%", tolerance: 0.1 },
      finalAnswer: "33.3%",
      steps: [
        s("Selling $=60\\times20=1200$", "Total takings.", "M1"),
        s("Profit $=1200-900=300$", "Selling minus buying.", "M1"),
        s(
          "$\\frac{300}{900}\\times100=33.3\\%$",
          "Out of the buying price.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "m8-sale-6",
      difficulty: "advanced",
      prompt:
        "A trader bought the school bags at KSh 1,500 each. Before the sale she sold them at the marked price. Find her percentage profit before the sale and her percentage profit or loss during the sale.",
      diagram: saleTags,
      answer: { type: "numeric", value: -10, unit: "%" },
      finalAnswer:
        "Before: 20% profit. During the sale: 10% loss (enter $-10$)",
      steps: [
        s(
          "Before: $\\frac{1800-1500}{1500}\\times100=20\\%$ profit",
          "On the buying price.",
          "M1 A1",
        ),
        s(
          "Sale: $\\frac{1350-1500}{1500}\\times100=-10\\%$",
          "Selling below cost is a loss.",
          "M1 A1",
        ),
      ],
      notes: ["Enter the sale result; a loss is negative."],
    }),
  ],
});

export const shopping7Extras: GradeExtras = {
  measurements: { concepts: { money: [shopping7] } },
};
export const shopping8Extras: GradeExtras = {
  measurements: { concepts: { money: [discount8] } },
};
