import type { ConceptSeed, GradeExtras } from "../../types.ts";
import type { Markscheme } from "../../../schema/content.ts";

/** Grade 8 part c: deepens the Percentages sub-strand. */

type Principles = Markscheme["principles"];

const asPercentPrinciples: Principles = [
  {
    kind: "formula",
    title: "One quantity as a percentage of another",
    statement:
      "$\\text{percentage}=\\frac{\\text{part}}{\\text{whole}} \\times 100\\%$",
  },
  {
    kind: "principle",
    title: "Same units",
    statement:
      "Both quantities must be in the same unit before comparing them.",
  },
  {
    kind: "definition",
    title: "Percent",
    statement: "Percent means per hundred: $1\\% = \\frac{1}{100}$.",
  },
];

const expressingAsPercentage: ConceptSeed = {
  slug: "expressing-one-quantity-as-a-percentage",
  title: "Expressing one quantity as a percentage of another",
  summary:
    "Write a part as a percentage of a whole, converting to the same units first, and compare results such as test scores.",
  lesson: {
    objectives: [
      "Express one quantity as a percentage of another",
      "Convert to the same units before comparing",
      "Use percentages to compare results with different totals",
    ],
    explanation: [
      "To express one quantity as a percentage of another, write the part as a fraction of the whole and multiply by 100%. For example, 18 out of 24 is $\\frac{18}{24} \\times 100\\% = 75\\%$.",
      "The two quantities must be in the same unit. To write 250 g as a percentage of 2 kg, first change 2 kg to 2000 g, then calculate $\\frac{250}{2000} \\times 100\\% = 12.5\\%$.",
      "Percentages make comparisons fair when totals differ. A score of 42 out of 60 (70%) is better than 34 out of 50 (68%), even though 34 out of 50 looks closer to full marks at first glance.",
    ],
    keyFacts: [
      {
        title: "Formula",
        statement: "$\\frac{\\text{part}}{\\text{whole}} \\times 100\\%$",
      },
      {
        title: "Units",
        statement: "Convert both quantities to the same unit first.",
      },
      {
        title: "Comparing",
        statement: "Change each result to a percentage, then compare.",
      },
    ],
    workedExample: {
      problem: "Express 45 minutes as a percentage of 2 hours.",
      steps: [
        "$2$ hours $= 120$ minutes",
        "$\\frac{45}{120} \\times 100\\%$",
        "$= 37.5\\%$",
      ],
      answer: "$37.5\\%$",
    },
    commonMistakes: [
      "Dividing the whole by the part (upside-down fraction)",
      "Comparing quantities in different units",
      "Forgetting to multiply by 100",
    ],
    realLifeLink:
      "Teachers convert marks to percentages so learners can compare their results across tests with different totals.",
  },
  questions: [
    {
      key: "g8xc-aspct-1",
      difficulty: "foundation",
      marks: 2,
      prompt:
        "A learner scored 36 out of 40 in a test. Express the score as a percentage.",
      answer: {
        type: "mcq",
        options: ["$36\\%$", "$80\\%$", "$90\\%$", "$111\\%$"],
        correctIndex: 2,
      },
      markscheme: {
        principles: asPercentPrinciples,
        steps: [
          {
            working: "$\\frac{36}{40} \\times 100\\%$",
            reasoning:
              "Write the score as a fraction of the total marks and multiply by 100%.",
            marks: "M1",
          },
          {
            working: "$= 90\\%$",
            reasoning: "$\\frac{36}{40} = 0.9$.",
            marks: "A1",
          },
        ],
        finalAnswer: "$90\\%$",
        examinerNotes: [
          "$111\\%$ comes from dividing 40 by 36, which puts the whole over the part.",
        ],
      },
    },
    {
      key: "g8xc-aspct-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Express 350 g as a percentage of 2 kg.",
      answer: { type: "numeric", value: 17.5, unit: "%" },
      markscheme: {
        principles: asPercentPrinciples,
        steps: [
          {
            working:
              "$2 \\text{ kg} = 2000 \\text{ g}$, so $\\frac{350}{2000} \\times 100\\%$",
            reasoning: "Convert to the same unit before forming the fraction.",
            marks: "M1",
          },
          {
            working: "$= 17.5\\%$",
            reasoning: "$350 \\div 2000 = 0.175$.",
            marks: "A1",
          },
        ],
        finalAnswer: "$17.5\\%$",
      },
    },
    {
      key: "g8xc-aspct-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A farmer planted 480 seedlings and 72 of them died. What percentage of the seedlings survived?",
      answer: { type: "numeric", value: 85, unit: "%" },
      markscheme: {
        principles: asPercentPrinciples,
        steps: [
          {
            working:
              "Survived $= 480 - 72 = 408$; $\\frac{408}{480} \\times 100\\%$",
            reasoning:
              "The question asks about the seedlings that survived, not those that died.",
            marks: "M1",
          },
          {
            working: "$= 85\\%$",
            reasoning: "$408 \\div 480 = 0.85$.",
            marks: "A1",
          },
        ],
        finalAnswer: "$85\\%$",
        examinerNotes: [
          "Alternative: $\\frac{72}{480} \\times 100\\% = 15\\%$ died, so $100\\% - 15\\% = 85\\%$ survived.",
        ],
      },
    },
    {
      key: "g8xc-aspct-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "Amina scored 42 out of 60 in Mathematics and 34 out of 50 in Science. In which subject did she perform better? Show your working.",
      answer: {
        type: "text",
        accepted: [
          "mathematics",
          "maths",
          "math",
          "mathematics, 70% > 68%",
          "mathematics 70%",
        ],
      },
      markscheme: {
        principles: asPercentPrinciples,
        steps: [
          {
            working: "Mathematics: $\\frac{42}{60} \\times 100\\% = 70\\%$",
            reasoning: "Convert the first score to a percentage.",
            marks: "M1",
          },
          {
            working: "Science: $\\frac{34}{50} \\times 100\\% = 68\\%$",
            reasoning:
              "Convert the second score so both have the same base of 100.",
            marks: "M1",
          },
          {
            working: "$70\\% > 68\\%$, so Mathematics",
            reasoning: "The higher percentage shows the better performance.",
            marks: "A1",
          },
        ],
        finalAnswer: "Mathematics ($70\\%$ compared with $68\\%$)",
        examinerNotes: [
          "Comparing marks lost (18 and 16) is not valid because the totals differ.",
        ],
      },
    },
  ],
};

const reversePrinciples: Principles = [
  {
    kind: "principle",
    title: "Multiplier after a change",
    statement:
      "After a $p\\%$ increase, the new amount is $(100 + p)\\%$ of the original; after a $p\\%$ decrease, it is $(100 - p)\\%$ of the original.",
  },
  {
    kind: "formula",
    title: "Reverse percentage",
    statement:
      "$\\text{original}=\\frac{\\text{new amount}}{(100 \\pm p)} \\times 100$",
  },
  {
    kind: "principle",
    title: "Unitary method",
    statement:
      "Find the value of $1\\%$ of the original, then multiply by 100.",
  },
];

const reversePercentages: ConceptSeed = {
  slug: "reverse-percentages-finding-the-original",
  title: "Reverse percentages: finding the original amount",
  summary:
    "Work backwards from a price after a discount, increase or tax to find the original amount.",
  lesson: {
    objectives: [
      "Recognise when a question asks for the original amount",
      "Use the unitary method to undo a percentage change",
      "Check answers by reapplying the percentage change",
    ],
    explanation: [
      "Sometimes we know the amount after a percentage change and need the amount before it. The key idea is that the original amount is always 100%.",
      "If a price is reduced by 20%, the sale price is 80% of the original. If the sale price is KSh 2,400, then 80% is 2,400, so 1% is $2400 \\div 80 = 30$ and 100% is $30 \\times 100 = 3000$.",
      "If a price increases by 16% (for example after VAT), the new price is 116% of the original. Divide by 116 and multiply by 100. Always check by applying the change to your answer.",
    ],
    keyFacts: [
      { title: "Original", statement: "The original amount is $100\\%$." },
      { title: "Decrease", statement: "New $= (100 - p)\\%$ of original." },
      { title: "Increase", statement: "New $= (100 + p)\\%$ of original." },
    ],
    workedExample: {
      problem:
        "After a 25% discount a radio costs KSh 4,500. Find the original price.",
      steps: [
        "Sale price $= 75\\%$ of the original.",
        "$1\\% = 4500 \\div 75 = 60$",
        "$100\\% = 60 \\times 100 = 6000$",
      ],
      answer: "KSh 6,000",
    },
    commonMistakes: [
      "Adding 25% of the sale price back on, which gives the wrong base",
      "Using $(100 + p)$ for a decrease",
      "Not checking the answer by reapplying the change",
    ],
    realLifeLink:
      "Shoppers use reverse percentages to find the price before VAT or the original price of an item on sale.",
  },
  questions: [
    {
      key: "g8xc-revpct-1",
      difficulty: "foundation",
      marks: 2,
      prompt:
        "After a 10% discount, a shirt costs KSh 900. Find its original price.",
      answer: {
        type: "mcq",
        options: ["KSh 810", "KSh 990", "KSh 1,000", "KSh 1,090"],
        correctIndex: 2,
      },
      markscheme: {
        principles: reversePrinciples,
        steps: [
          {
            working:
              "$90\\%$ of original $= 900$, so $1\\% = 900 \\div 90 = 10$",
            reasoning: "A 10% discount leaves 90% of the original price.",
            marks: "M1",
          },
          {
            working: "$100\\% = 10 \\times 100 = 1000$",
            reasoning: "The original price is 100%.",
            marks: "A1",
          },
        ],
        finalAnswer: "KSh 1,000",
        examinerNotes: [
          "KSh 990 comes from adding 10% of 900; the discount was 10% of the original, not of the sale price.",
        ],
      },
    },
    {
      key: "g8xc-revpct-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A school's enrolment rose by 20% to 960 learners. How many learners were there before the increase?",
      answer: { type: "numeric", value: 800, unit: "learners" },
      markscheme: {
        principles: reversePrinciples,
        steps: [
          {
            working:
              "$120\\%$ of original $= 960$; $\\frac{960}{120} \\times 100$",
            reasoning:
              "After a 20% increase the new number is 120% of the original.",
            marks: "M1",
          },
          {
            working: "$= 800$",
            reasoning: "$960 \\div 120 = 8$, and $8 \\times 100 = 800$.",
            marks: "A1",
          },
        ],
        finalAnswer: "800 learners",
      },
    },
    {
      key: "g8xc-revpct-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "The price of a phone including 16% VAT is KSh 11,600. Find the price before VAT.",
      answer: { type: "numeric", value: 10000, unit: "KSh" },
      markscheme: {
        principles: reversePrinciples,
        steps: [
          {
            working:
              "$116\\%$ of price $= 11600$; $\\frac{11600}{116} \\times 100$",
            reasoning:
              "Adding 16% VAT makes the price 116% of the pre-VAT price.",
            marks: "M1",
          },
          {
            working: "$= 10000$",
            reasoning: "$11600 \\div 116 = 100$.",
            marks: "A1",
          },
        ],
        finalAnswer: "KSh 10,000",
        examinerNotes: [
          "Subtracting 16% of 11,600 gives KSh 9,744, which is wrong because VAT is 16% of the pre-VAT price.",
        ],
      },
    },
    {
      key: "g8xc-revpct-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A trader sold a bicycle for KSh 7,020 and made a loss of 22%. Find the cost price and the amount lost.",
      answer: {
        type: "text",
        accepted: [
          "cost price KSh 9,000; loss KSh 1,980",
          "9000; 1980",
          "KSh 9,000 and KSh 1,980",
          "9,000 and 1,980",
        ],
      },
      markscheme: {
        principles: reversePrinciples,
        steps: [
          {
            working:
              "Selling price $= 78\\%$ of cost price; $\\frac{7020}{78} \\times 100$",
            reasoning:
              "A 22% loss means the selling price is $100\\% - 22\\% = 78\\%$ of the cost price.",
            marks: "M1",
          },
          {
            working: "Cost price $= 90 \\times 100 = 9000$",
            reasoning: "$7020 \\div 78 = 90$.",
            marks: "A1",
          },
          {
            working: "Loss $= 9000 - 7020 = 1980$",
            reasoning:
              "Loss is cost price minus selling price. Check: $22\\%$ of $9000 = 1980$.",
            marks: "B1",
          },
        ],
        finalAnswer: "Cost price KSh 9,000; loss KSh 1,980",
      },
    },
  ],
};

export const extras: GradeExtras = {
  numbers: {
    concepts: {
      percentages: [expressingAsPercentage, reversePercentages],
    },
  },
};
