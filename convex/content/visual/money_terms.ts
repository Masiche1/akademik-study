import type { PriceTagsDiagram, ReceiptDiagram } from "../../schema/diagram.ts";
import type { GradeExtras } from "../types.ts";
import { makeConcept, s, vq } from "./_helpers.ts";

/* Money language and money in trade:
 * G7 for / at / each (@) / every; G8 buying, marked and selling price, profit, loss, commission;
 * G9 interest rates, cash price, hire purchase and instalments. */

const MARKET_PHOTO = "https://hercules-cdn.com/file_V2E5rp7mdkJg3E4f3MotMqQ7";
const HP_SHOP_PHOTO = "https://hercules-cdn.com/file_JpZR0DmRA0hanYrYN64ThJnY";
const BANK_PHOTO = "https://hercules-cdn.com/file_bAiCLHwIj3iX9clGwb07sLMH";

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

/* ------------------------------------------------------------------ */
/* Grade 7: for, at, each (@), every                                  */
/* ------------------------------------------------------------------ */

const kioskTags = tags(
  [
    { name: "Pens", price: "3 for KSh 60", detail: "Blue or black" },
    { name: "Eggs", price: "KSh 15 each", detail: "or KSh 420 per tray of 30" },
    { name: "Juice 500 ml", price: "KSh 120", badge: "BUY 2 GET 1 FREE" },
  ],
  "Prices at Baraka Kiosk.",
);

const atReceipt = receipt({
  shop: "Baraka Kiosk",
  subtitle: "8 @ 15 means 8 items at KSh 15 each",
  items: [
    { name: "Oranges", qty: "8", unitPrice: "15", amount: "120" },
    { name: "Mandazi", qty: "6", unitPrice: "10", amount: "60" },
    { name: "Soda 500 ml", qty: "3", unitPrice: "70", amount: "?" },
  ],
  totals: [{ label: "TOTAL", value: "?", bold: true }],
});

const moneyWords7 = makeConcept({
  slug: "money-words-for-at-each-every",
  title: "Money words: for, at, each (@) and every",
  summary:
    "Understand how prices are written in shops and markets, such as 3 for KSh 60, 8 @ KSh 15, KSh 2 for every 30 seconds, and buy 2 get 1 free.",
  lesson: {
    objectives: [
      "Read prices written with for, at, each and the @ sign",
      "Use the unitary method to find the cost of any number of items",
      "Work out charges made for every unit or part of a unit, and special offers",
    ],
    explanation: [
      '"Each" gives the price of one item. "At" and the sign @ mean "at a price of ... each": $8$ @ KSh $15$ means $8$ items at KSh $15$ each, costing $8\\times15=120$.',
      '"For" gives the price of a group: 3 for KSh 60 means three items cost KSh 60 together. Find how many groups you need, then multiply: 15 pens is $15\\div3=5$ groups, so $5\\times60=300$.',
      '"Every" sets a charge for each block, such as KSh 2 for every 30 seconds. When it says "or part of it", any part of a block is charged as a full block, so round the number of blocks up.',
      "Unitary method: find the cost of one, then multiply. If 4 kg cost KSh 520, then 1 kg costs $520\\div4=130$, and 7 kg cost $7\\times130=910$.",
    ],
    keyFacts: [
      { title: "n @ p", statement: "Cost $=n\\times p$." },
      {
        title: "k for p",
        statement: "Cost of $n$ items $=\\frac{n}{k}\\times p$.",
      },
      {
        title: "Every block, or part",
        statement:
          "Round the number of blocks up, then multiply by the charge.",
      },
    ],
    workedExample: {
      problem: "Complete the receipt from Baraka Kiosk.",
      diagram: atReceipt,
      steps: [
        "Soda: $3$ @ $70$ $=3\\times70=210$.",
        "Total $=120+60+210=390$.",
      ],
      answer: "Soda KSh 210; total KSh 390",
    },
    commonMistakes: [
      "Reading 3 for KSh 60 as KSh 60 each",
      'Rounding down when a charge is for every block "or part of it"',
      'With "buy 2 get 1 free", paying for every item instead of 2 in every 3',
    ],
    realLifeLink:
      'Market traders sell "3 for 50", phone bundles charge per minute, and parking is charged for every hour or part of an hour.',
    diagrams: [kioskTags],
  },
  principles: [
    {
      kind: "definition",
      title: "@",
      statement: '@ means "at a price of, each".',
    },
    {
      kind: "principle",
      title: "Unitary method",
      statement: "Find the cost of one unit first, then multiply.",
    },
  ],
  questions: [
    vq({
      key: "m7-word-1",
      difficulty: "foundation",
      prompt: "Use the price tag. Find the cost of 15 pens.",
      diagram: kioskTags,
      answer: { type: "numeric", value: 300, unit: "KSh" },
      finalAnswer: "KSh 300",
      steps: [
        s(
          "$15\\div3=5$ lots of 3",
          "3 for KSh 60 is the price of a group of 3.",
          "M1",
        ),
        s("$5\\times60=300$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "m7-word-2",
      difficulty: "foundation",
      prompt: "Complete the receipt. Enter the total.",
      diagram: atReceipt,
      answer: { type: "numeric", value: 390, unit: "KSh" },
      finalAnswer: "Soda KSh 210; total KSh 390",
      steps: [
        s("$3\\times70=210$", "3 @ 70 means 3 at KSh 70 each.", "B1"),
        s("$120+60+210=390$", "Add the amounts.", "A1"),
      ],
    }),
    vq({
      key: "m7-word-3",
      difficulty: "standard",
      prompt:
        "4 kg of rice cost KSh 520. Find the cost of 7 kg of rice at the same rate.",
      answer: {
        type: "mcq",
        options: ["KSh 910", "KSh 3,640", "KSh 130", "KSh 880"],
        correctIndex: 0,
      },
      finalAnswer: "KSh 910",
      steps: [
        s("1 kg: $520\\div4=130$", "Cost of one unit.", "M1"),
        s("$7\\times130=910$", "Multiply.", "A1"),
      ],
      notes: ["KSh 3,640 comes from multiplying 520 by 7."],
    }),
    vq({
      key: "m7-word-4",
      difficulty: "standard",
      prompt:
        "Use the egg tag. How much does a hotel save by buying a tray of 30 eggs instead of 30 eggs at the price each?",
      diagram: kioskTags,
      answer: { type: "numeric", value: 30, unit: "KSh" },
      finalAnswer: "KSh 30",
      steps: [
        s("$30\\times15=450$", "30 eggs @ KSh 15.", "M1"),
        s("$450-420=30$", "Saving.", "A1"),
      ],
    }),
    vq({
      key: "m7-word-5",
      difficulty: "standard",
      prompt:
        "Use the juice tag. Wanjiru takes 9 bottles of juice. How much does she pay?",
      diagram: kioskTags,
      answer: { type: "numeric", value: 720, unit: "KSh" },
      finalAnswer: "KSh 720",
      steps: [
        s(
          "$9\\div3=3$ offers; she pays for $3\\times2=6$ bottles",
          "In every 3 bottles, 1 is free.",
          "M1",
        ),
        s("$6\\times120=720$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "m7-word-6",
      difficulty: "advanced",
      prompt:
        "A phone network charges KSh 2 for every 30 seconds or part of 30 seconds. Find the cost of a call lasting 3 minutes 10 seconds.",
      answer: { type: "numeric", value: 14, unit: "KSh" },
      finalAnswer: "KSh 14",
      steps: [
        s("$3$ min $10$ s $=190$ s", "Change to seconds.", "B1"),
        s(
          "$190\\div30=6.3$, so $7$ blocks",
          "A part block counts as a full block.",
          "M1",
        ),
        s("$7\\times2=14$", "Cost.", "A1"),
      ],
    }),
    vq({
      key: "m7-word-7",
      difficulty: "advanced",
      prompt:
        "At the market, onions are sold at 4 for KSh 50 and tomatoes at KSh 10 each. Otieno buys 20 onions and 15 tomatoes and pays with a KSh 1,000 note. Find his change.",
      diagram: {
        type: "image",
        url: MARKET_PHOTO,
        alt: "A Kenyan market stall with heaps of onions, tomatoes and fruit",
      },
      answer: { type: "numeric", value: 600, unit: "KSh" },
      finalAnswer: "KSh 600",
      steps: [
        s("Onions: $20\\div4=5$; $5\\times50=250$", "4 for KSh 50.", "M1"),
        s("Tomatoes: $15\\times10=150$", "KSh 10 each.", "M1"),
        s("$1000-(250+150)=600$", "Change.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 8: buying, marked and selling price; profit, loss, commission */
/* ------------------------------------------------------------------ */

const shirtTag = tags(
  [
    {
      name: "Shirt",
      price: "KSh 1,200",
      detail: "Marked price",
      badge: "10% OFF",
    },
    { name: "Phone", price: "KSh 10,800", detail: "Bought at KSh 12,000" },
    {
      name: "Jacket",
      price: "?",
      detail: "Bought at KSh 2,000",
      badge: "20% OFF",
    },
  ],
  "Tags in Neema Outfitters.",
);

const salesSlip = receipt({
  shop: "Neema Outfitters",
  subtitle: "Sales agent: monthly pay slip",
  items: [
    { name: "Basic salary", amount: "18,000" },
    { name: "Sales this month", amount: "350,000" },
    { name: "Commission 3% on sales over 100,000", amount: "?" },
  ],
  totals: [{ label: "GROSS PAY", value: "?", bold: true }],
});

const trade8 = makeConcept({
  slug: "buying-selling-price-profit-loss-and-commission",
  title: "Buying, marked and selling price, profit, loss and commission",
  summary:
    "Tell apart buying price, marked price and selling price, find profit or loss and their percentages, and calculate commission earned by agents.",
  lesson: {
    objectives: [
      "Use the words buying (cost) price, marked price and selling price correctly",
      "Find profit or loss and express it as a percentage of the buying price",
      "Find the buying price from the selling price and percentage profit",
      "Calculate commission as a percentage of sales",
    ],
    explanation: [
      "Buying (cost) price: what the trader paid. Marked price: the price written on the tag. Selling price: what the customer actually pays, which is the marked price minus any discount.",
      "Profit $=$ selling price $-$ buying price. If the answer is negative it is a loss. Percentage profit or loss $=\\frac{\\text{profit or loss}}{\\text{buying price}}\\times100\\%$.",
      "To go backwards: a $15\\%$ profit means selling price $=115\\%$ of the buying price. So buying price $=$ selling price $\\div1.15$.",
      "Commission is money paid to an agent or salesperson as a percentage of the value of goods sold. Pay $=$ basic salary $+$ commission. Read carefully: sometimes commission is paid only on sales above a set amount.",
    ],
    keyFacts: [
      { title: "Selling price", statement: "Marked price $-$ discount." },
      { title: "Profit %", statement: "$\\frac{SP-BP}{BP}\\times100\\%$." },
      { title: "Commission", statement: "Rate $\\times$ value of sales." },
    ],
    workedExample: {
      problem:
        "A trader buys a shirt at KSh 800 and marks it at KSh 1,200. She gives a 10% discount. Find her percentage profit.",
      diagram: shirtTag,
      steps: [
        "Discount $=0.10\\times1200=120$; selling price $=1080$.",
        "Profit $=1080-800=280$.",
        "$\\frac{280}{800}\\times100=35\\%$.",
      ],
      answer: "35%",
    },
    commonMistakes: [
      "Using the marked price as the selling price when a discount is given",
      "Dividing profit by the selling price instead of the buying price",
      "Finding a buying price by taking 15% off the selling price instead of dividing by 1.15",
      "Paying commission on all sales when it is only on sales above a set amount",
    ],
    realLifeLink:
      "Shopkeepers set marked prices so they still make a profit after discounts, and land agents, insurance agents and M-Pesa agents earn commission.",
    diagrams: [
      {
        type: "image",
        url: MARKET_PHOTO,
        alt: "A Kenyan market stall where traders buy and sell goods",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Percentage profit or loss",
      statement: "$\\frac{SP-BP}{BP}\\times100\\%$; negative means a loss.",
    },
    {
      kind: "formula",
      title: "Commission",
      statement: "Commission $=\\frac{r}{100}\\times$ sales.",
    },
  ],
  questions: [
    vq({
      key: "m8-trade-1",
      difficulty: "foundation",
      prompt:
        "A trader buys a shirt at KSh 800 and sells it at the price shown on its tag after the discount. Find her percentage profit.",
      diagram: shirtTag,
      answer: { type: "numeric", value: 35, unit: "%" },
      finalAnswer: "35%",
      steps: [
        s(
          "SP $=1200-0.10\\times1200=1080$",
          "Selling price after the discount.",
          "M1",
        ),
        s("Profit $=1080-800=280$", "Selling minus buying.", "M1"),
        s("$\\frac{280}{800}\\times100=35\\%$", "On the buying price.", "A1"),
      ],
    }),
    vq({
      key: "m8-trade-2",
      difficulty: "foundation",
      prompt: "Use the phone tag. Find the percentage loss.",
      diagram: shirtTag,
      answer: { type: "numeric", value: 10, unit: "%" },
      finalAnswer: "10% loss",
      steps: [
        s("Loss $=12000-10800=1200$", "Buying minus selling.", "M1"),
        s(
          "$\\frac{1200}{12000}\\times100=10\\%$",
          "On the buying price.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "m8-trade-3",
      difficulty: "standard",
      prompt:
        "A bicycle was sold at KSh 13,800, giving a profit of 15%. Find the buying price.",
      answer: {
        type: "mcq",
        options: ["KSh 12,000", "KSh 11,730", "KSh 15,870", "KSh 12,800"],
        correctIndex: 0,
      },
      finalAnswer: "KSh 12,000",
      steps: [
        s(
          "SP $=115\\%$ of BP",
          "A 15% profit is added to the buying price.",
          "M1",
        ),
        s("BP $=13800\\div1.15=12000$", "Divide by 1.15.", "A1"),
      ],
      notes: [
        "KSh 11,730 comes from taking 15% off the selling price, which is wrong.",
      ],
    }),
    vq({
      key: "m8-trade-4",
      difficulty: "foundation",
      prompt:
        "A land agent is paid a commission of 2.5% for selling a plot at KSh 1,800,000. Find the commission.",
      answer: { type: "numeric", value: 45000, unit: "KSh" },
      finalAnswer: "KSh 45,000",
      steps: [
        s(
          "$\\frac{2.5}{100}\\times1800000$",
          "Rate times value of the sale.",
          "M1",
        ),
        s("$=45000$", "Commission.", "A1"),
      ],
    }),
    vq({
      key: "m8-trade-5",
      difficulty: "standard",
      prompt:
        "Complete the pay slip. Find the agent's gross pay for the month.",
      diagram: salesSlip,
      answer: { type: "numeric", value: 25500, unit: "KSh" },
      finalAnswer: "Commission KSh 7,500; gross pay KSh 25,500",
      steps: [
        s(
          "$350000-100000=250000$",
          "Commission is only on sales above KSh 100,000.",
          "M1",
        ),
        s("$0.03\\times250000=7500$", "Commission.", "A1"),
        s("$18000+7500=25500$", "Basic salary plus commission.", "B1"),
      ],
    }),
    vq({
      key: "m8-trade-6",
      difficulty: "advanced",
      prompt:
        "Use the jacket tag. The trader wants a 20% profit even after giving the 20% discount. What marked price must she put on the tag?",
      diagram: shirtTag,
      answer: { type: "numeric", value: 3000, unit: "KSh" },
      finalAnswer: "KSh 3,000",
      steps: [
        s(
          "SP $=1.20\\times2000=2400$",
          "Selling price for a 20% profit.",
          "M1 A1",
        ),
        s(
          "SP $=80\\%$ of MP, so MP $=2400\\div0.8=3000$",
          "After a 20% discount she receives 80% of the marked price.",
          "M1 A1",
        ),
      ],
    }),
    vq({
      key: "m8-trade-7",
      difficulty: "advanced",
      prompt:
        "A dealer buys 50 bags of potatoes at KSh 1,800 each. She pays KSh 5,000 for transport. She sells 40 bags at KSh 2,400 each and the rest at KSh 1,500 each. Find her percentage profit, to 1 decimal place.",
      answer: { type: "numeric", value: 16.8, unit: "%", tolerance: 0.1 },
      finalAnswer: "16.8%",
      steps: [
        s(
          "Cost $=50\\times1800+5000=95000$",
          "Transport is part of the buying cost.",
          "M1",
        ),
        s(
          "Sales $=40\\times2400+10\\times1500=111000$",
          "Total selling price.",
          "M1",
        ),
        s(
          "$\\frac{111000-95000}{95000}\\times100=16.8\\%$",
          "Profit on total cost.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Grade 9: interest, cash price, hire purchase and instalments        */
/* ------------------------------------------------------------------ */

const hpTags = tags(
  [
    {
      name: "32-inch TV",
      price: "KSh 42,000",
      detail: "Cash price",
      badge: "CASH",
    },
    {
      name: "32-inch TV",
      price: "KSh 12,000",
      detail: "Deposit, then 12 × KSh 3,000 monthly",
      badge: "HIRE PURCHASE",
    },
    {
      name: "Fridge",
      price: "KSh 36,000",
      detail: "5% off for cash, or deposit KSh 8,000 + 10 × KSh 3,200",
      badge: "OFFER",
    },
  ],
  "Offers at Umoja Electronics.",
);

const loanStatement = receipt({
  shop: "Tujenge SACCO",
  subtitle: "Simple interest loan statement",
  items: [
    { name: "Principal (loan)", amount: "120,000" },
    { name: "Rate 12.5% p.a. for 18 months", amount: "?" },
  ],
  totals: [{ label: "AMOUNT TO REPAY", value: "?", bold: true }],
});

const interest9 = makeConcept({
  slug: "interest-cash-price-and-hire-purchase",
  title: "Interest, cash price and hire purchase",
  summary:
    "Calculate simple and compound interest from interest rates, and compare paying cash with paying a deposit and instalments on hire purchase.",
  lesson: {
    objectives: [
      "Calculate simple interest, amount, rate and time with $I=\\frac{PRT}{100}$",
      "Calculate compound interest year by year",
      "Find hire purchase price, extra cost and instalments, and compare with the cash price",
    ],
    explanation: [
      "Interest is the charge for using money. The principal $P$ is the money borrowed or saved, the rate $R$ is a percentage per year (p.a.), and $T$ is the time in years. Simple interest $I=\\frac{PRT}{100}$, and the amount is $A=P+I$. Change months to years: 18 months $=1.5$ years.",
      "With compound interest, each year's interest is added to the principal, so next year's interest is larger: $A=P\\left(1+\\frac{R}{100}\\right)^n$.",
      "Cash price is what you pay if you pay everything at once, sometimes with a cash discount. On hire purchase you pay a deposit, take the item, and pay the rest in instalments. HP price $=$ deposit $+$ number of instalments $\\times$ instalment. Extra cost $=$ HP price $-$ cash price.",
    ],
    keyFacts: [
      { title: "Simple interest", statement: "$I=\\frac{PRT}{100}$, $A=P+I$." },
      {
        title: "Compound amount",
        statement: "$A=P\\left(1+\\frac{R}{100}\\right)^n$.",
      },
      { title: "HP price", statement: "Deposit $+n\\times$ instalment." },
    ],
    workedExample: {
      problem:
        "Use the TV tags. How much more does a buyer pay on hire purchase than for cash?",
      diagram: hpTags,
      steps: [
        "Instalments $=12\\times3000=36000$.",
        "HP price $=12000+36000=48000$.",
        "Extra $=48000-42000=6000$.",
      ],
      answer: "KSh 6,000",
    },
    commonMistakes: [
      "Using months for $T$ instead of years",
      "Forgetting to add the deposit to the instalments",
      "Charging interest on the whole cash price when it is charged on the balance after the deposit",
      "Using simple interest when the question says compounded",
    ],
    realLifeLink:
      "SACCOs, banks and M-Shwari charge interest on loans and pay it on savings, while shops sell phones, TVs and furniture on hire purchase.",
    diagrams: [
      {
        type: "image",
        url: HP_SHOP_PHOTO,
        alt: "A Kenyan electronics and furniture shop with a hire purchase sign",
        caption:
          "Hire purchase lets you take the item home after paying a deposit.",
      },
    ],
  },
  principles: [
    {
      kind: "formula",
      title: "Simple interest",
      statement: "$I=\\frac{PRT}{100}$ with $T$ in years.",
    },
    {
      kind: "formula",
      title: "Hire purchase",
      statement:
        "HP price $=$ deposit $+$ all instalments; extra cost $=$ HP price $-$ cash price.",
    },
  ],
  questions: [
    vq({
      key: "m9-int-1",
      difficulty: "foundation",
      prompt:
        "Amina saves KSh 50,000 in a SACCO at a simple interest rate of 8% p.a. Find the interest after 3 years.",
      diagram: {
        type: "image",
        url: BANK_PHOTO,
        alt: "A bank counter with a poster showing savings interest rates",
      },
      answer: { type: "numeric", value: 12000, unit: "KSh" },
      finalAnswer: "KSh 12,000",
      steps: [
        s(
          "$I=\\frac{50000\\times8\\times3}{100}$",
          "Simple interest formula.",
          "M1",
        ),
        s("$=12000$", "Interest.", "A1"),
      ],
    }),
    vq({
      key: "m9-int-2",
      difficulty: "standard",
      prompt: "Complete the loan statement. Find the amount to repay.",
      diagram: loanStatement,
      answer: { type: "numeric", value: 142500, unit: "KSh" },
      finalAnswer: "Interest KSh 22,500; amount KSh 142,500",
      steps: [
        s("$T=18\\div12=1.5$ years", "Time must be in years.", "B1"),
        s(
          "$I=\\frac{120000\\times12.5\\times1.5}{100}=22500$",
          "Simple interest.",
          "M1 A1",
        ),
        s("$A=120000+22500=142500$", "Principal plus interest.", "B1"),
      ],
    }),
    vq({
      key: "m9-int-3",
      difficulty: "standard",
      prompt:
        "A loan of KSh 30,000 earns simple interest of KSh 7,200 in 4 years. Find the rate of interest per year.",
      answer: { type: "numeric", value: 6, unit: "%" },
      finalAnswer: "6% p.a.",
      steps: [
        s(
          "$R=\\frac{100I}{PT}=\\frac{100\\times7200}{30000\\times4}$",
          "Rearrange $I=\\frac{PRT}{100}$.",
          "M1",
        ),
        s("$=6$", "Rate per year.", "A1"),
      ],
    }),
    vq({
      key: "m9-int-4",
      difficulty: "foundation",
      prompt:
        "Use the TV tags. How much more does the buyer pay on hire purchase than for cash?",
      diagram: hpTags,
      answer: { type: "numeric", value: 6000, unit: "KSh" },
      finalAnswer: "KSh 6,000",
      steps: [
        s("$12\\times3000=36000$", "Total of the instalments.", "M1"),
        s("HP price $=12000+36000=48000$", "Add the deposit.", "A1"),
        s("$48000-42000=6000$", "Extra cost.", "B1"),
      ],
    }),
    vq({
      key: "m9-int-5",
      difficulty: "advanced",
      prompt:
        "Use the fridge tag. How much does a buyer save by paying cash (with the 5% discount) instead of using hire purchase?",
      diagram: hpTags,
      answer: { type: "numeric", value: 5800, unit: "KSh" },
      finalAnswer: "KSh 5,800",
      steps: [
        s("Cash: $0.95\\times36000=34200$", "5% cash discount.", "M1"),
        s("HP: $8000+10\\times3200=40000$", "Deposit plus instalments.", "M1"),
        s("$40000-34200=5800$", "Saving.", "A1"),
      ],
    }),
    vq({
      key: "m9-int-6",
      difficulty: "advanced",
      prompt:
        "A sofa set has a cash price of KSh 60,000. On hire purchase the buyer pays a deposit of 25% of the cash price. Interest of 20% is charged on the balance, and the balance plus interest is paid in 10 equal monthly instalments. Find each instalment.",
      diagram: {
        type: "image",
        url: HP_SHOP_PHOTO,
        alt: "A furniture shop with sofas and a hire purchase sign",
      },
      answer: { type: "numeric", value: 5400, unit: "KSh" },
      finalAnswer: "KSh 5,400",
      steps: [
        s(
          "Deposit $=0.25\\times60000=15000$; balance $=45000$",
          "Interest is on the balance only.",
          "M1",
        ),
        s("Interest $=0.20\\times45000=9000$", "Charge on the balance.", "M1"),
        s("$(45000+9000)\\div10=5400$", "Share equally over 10 months.", "A1"),
      ],
    }),
    vq({
      key: "m9-int-7",
      difficulty: "advanced",
      prompt:
        "KSh 100,000 is saved at 10% p.a. compound interest, added once a year. Find the interest earned after 2 years, and compare it with simple interest at the same rate.",
      diagram: {
        type: "image",
        url: BANK_PHOTO,
        alt: "A bank counter with a poster showing a fixed deposit rate",
      },
      answer: { type: "numeric", value: 21000, unit: "KSh" },
      finalAnswer:
        "Compound interest KSh 21,000; KSh 1,000 more than simple interest (KSh 20,000)",
      steps: [
        s("Year 1: $100000\\times1.1=110000$", "Add 10% interest.", "M1"),
        s(
          "Year 2: $110000\\times1.1=121000$",
          "Interest on the new amount.",
          "M1",
        ),
        s(
          "$121000-100000=21000$; simple $=20000$",
          "Compound interest and comparison.",
          "A1 B1",
        ),
      ],
      notes: ["Enter the compound interest."],
    }),
  ],
});

export const moneyTerms7: GradeExtras = {
  measurements: { concepts: { money: [moneyWords7] } },
};
export const moneyTerms8: GradeExtras = {
  measurements: { concepts: { money: [trade8] } },
};
export const moneyTerms9: GradeExtras = {
  measurements: { concepts: { money: [interest9] } },
};
