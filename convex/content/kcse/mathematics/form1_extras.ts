import type { StrandSeed, SubStrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";

/* KCSE Form 1 Mathematics — gap-fill content.
 * Adds the missing Form 1 topics: percentages, ratios and proportion
 * (number strand), commercial arithmetic (profit/loss, discount, VAT,
 * simple interest) and an introduction to statistics (averages and
 * range). */

const percentagesRatios = makeConcept({
  slug: "percentages-ratios-and-proportion",
  title: "Percentages, ratios and proportion",
  summary:
    "Convert between percentages, fractions and decimals; simplify and share ratios; solve direct proportion problems.",
  lesson: {
    objectives: [
      "Convert between percentages, fractions and decimals",
      "Find a percentage of a quantity and percentage change",
      "Simplify ratios and share quantities in a given ratio",
      "Solve direct proportion problems",
    ],
    explanation: [
      "A percentage is a fraction out of 100 — 50% = 50/100 = 0.5. To find a percentage of a quantity, multiply: 20% of 150 = 0.20 × 150 = 30. Percentage change = (change / original) × 100%.",
      "A ratio compares quantities — 2:3 means 2 parts to 3 parts. Simplify by dividing by the HCF. To share a quantity in a ratio, add the parts, divide the quantity by the total parts, then multiply each share.",
      "Proportion states that two ratios are equal — if 3 pens cost Ksh 45, then 5 pens cost x where 3/45 = 5/x. Solve by cross-multiplication: x = (5 × 45) / 3 = Ksh 75. Direct proportion means as one quantity increases, the other increases in the same ratio.",
    ],
    keyFacts: [
      {
        title: "Percentage",
        statement: "Parts per hundred: 50% = 0.5 = 1/2.",
      },
      {
        title: "Percentage of",
        statement: "Multiply the percentage (as decimal) by the quantity.",
      },
      {
        title: "Ratio",
        statement:
          "Comparison of quantities; simplify by HCF, share by total parts.",
      },
      {
        title: "Direct proportion",
        statement: "Two ratios equal; solve by cross-multiplication.",
      },
    ],
    workedExample: {
      problem: "Share Ksh 900 between A and B in the ratio 2:3.",
      steps: [
        "Total parts = 2 + 3 = 5.",
        "One part = 900 / 5 = Ksh 180.",
        "A gets 2 × 180 = Ksh 360; B gets 3 × 180 = Ksh 540.",
      ],
      answer: "A = Ksh 360, B = Ksh 540.",
    },
    commonMistakes: [
      "Forgetting to convert the percentage to a decimal before multiplying",
      "Adding the ratio parts incorrectly when sharing",
      "Cross-multiplying proportion incorrectly",
    ],
    realLifeLink:
      "Discounts in shops are percentages; recipes use ratios; exchange rates and map scales are proportions.",
  },
  principles: [
    {
      kind: "formula",
      title: "Percentage of a quantity",
      statement: "Percentage × quantity (as a decimal).",
    },
    {
      kind: "formula",
      title: "Sharing a ratio",
      statement:
        "Total parts = sum of ratio; each share = (part / total parts) × quantity.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-math-pct-01",
      difficulty: "foundation",
      prompt: "Write 35% as a decimal and as a fraction in its simplest form.",
      answer: {
        type: "text",
        accepted: ["0.35 and 7/20", "0.35, 7/20", "0.35 = 7/20"],
      },
      finalAnswer: "35% = 0.35 = 7/20.",
      steps: [
        s(
          "Divide by 100: 35/100 = 0.35.",
          "Convert percentage to decimal.",
          "M1",
        ),
        s("Simplify 35/100 = 7/20.", "Convert to simplest fraction.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-pct-02",
      difficulty: "foundation",
      prompt: "Find 30% of Ksh 450.",
      answer: { type: "numeric", value: 135, unit: "Ksh" },
      finalAnswer: "30% of Ksh 450 = Ksh 135.",
      steps: [
        s("0.30 × 450.", "Convert percentage and multiply.", "M1"),
        s("= 135.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-pct-03",
      difficulty: "standard",
      prompt:
        "A price rises from Ksh 200 to Ksh 250. Calculate the percentage increase.",
      answer: { type: "numeric", value: 25, unit: "%", tolerance: 0.5 },
      finalAnswer: "Percentage increase = 25%.",
      steps: [
        s("Change = 250 - 200 = Ksh 50.", "Find the increase.", "M1"),
        s(
          "% increase = (50 / 200) × 100 = 25%.",
          "Apply percentage change formula.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-math-pct-04",
      difficulty: "standard",
      prompt: "Share Ksh 720 between three brothers in the ratio 1:2:3.",
      answer: {
        type: "text",
        accepted: ["Ksh 120, Ksh 240, Ksh 360", "120, 240, 360"],
      },
      finalAnswer: "Shares: Ksh 120, Ksh 240 and Ksh 360.",
      steps: [
        s("Total parts = 1 + 2 + 3 = 6.", "Add ratio parts.", "M1"),
        s(
          "One part = 720 / 6 = 120; shares = 120, 240, 360.",
          "Divide and multiply.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f1-math-pct-05",
      difficulty: "advanced",
      prompt:
        "If 4 books cost Ksh 600, find the cost of 7 books assuming the cost is directly proportional to the number of books.",
      answer: { type: "numeric", value: 1050, unit: "Ksh" },
      finalAnswer: "Cost of 7 books = Ksh 1050.",
      steps: [
        s(
          "4 books = Ksh 600, so 1 book = 600 / 4 = Ksh 150.",
          "Find unit cost.",
          "M1",
        ),
        s("7 books = 7 × 150 = Ksh 1050.", "Multiply by quantity.", "A1"),
      ],
    }),
  ],
});

const commercialArithmetic = makeConcept({
  slug: "commercial-arithmetic",
  title: "Commercial arithmetic",
  summary:
    "Calculate profit and loss, apply discounts and VAT, and find simple interest.",
  lesson: {
    objectives: [
      "Calculate profit and loss",
      "Apply percentage discounts and VAT",
      "Calculate simple interest",
    ],
    explanation: [
      "Profit = selling price - cost price (when positive); loss = cost price - selling price (when negative). Profit percentage = (profit / cost price) × 100. A trader buys goods at cost price and sells at selling price.",
      "A discount is a percentage reduction on the marked price — 20% off Ksh 500 = Ksh 100 off, selling at Ksh 400. VAT (Value Added Tax) is a tax added to the selling price — in Kenya VAT is 16%, so a Ksh 1000 item costs Ksh 1160 including VAT.",
      "Simple interest is the extra money earned or paid on a loan or savings over time: I = PRT/100, where P is principal, R is rate per year (%), T is time in years. Total amount = P + I.",
    ],
    keyFacts: [
      {
        title: "Profit/loss",
        statement: "Profit = SP - CP; loss = CP - SP.",
      },
      {
        title: "Discount",
        statement: "Percentage reduction on marked price.",
      },
      {
        title: "VAT",
        statement: "Tax added to selling price (16% in Kenya).",
      },
      {
        title: "Simple interest",
        statement: "I = PRT/100; total = principal + interest.",
      },
    ],
    workedExample: {
      problem:
        "A trader buys a bicycle for Ksh 3,000 and sells it for Ksh 3,600. Calculate the profit percentage.",
      steps: [
        "Profit = 3,600 - 3,000 = Ksh 600.",
        "Profit % = (600 / 3,000) × 100 = 20%.",
      ],
      answer: "Profit = Ksh 600, profit percentage = 20%.",
    },
    commonMistakes: [
      "Using selling price instead of cost price as the base for profit percentage",
      "Adding VAT when the question asks for the price before VAT",
      "Forgetting to convert time to years in the interest formula",
    ],
    realLifeLink:
      "Everyday shopping involves discounts and VAT; savings accounts and loans use interest; businesses calculate profit to stay viable.",
  },
  principles: [
    {
      kind: "formula",
      title: "Profit percentage",
      statement: "(Selling price - cost price) / cost price × 100.",
    },
    {
      kind: "formula",
      title: "Simple interest",
      statement: "I = PRT/100 — principal × rate × time.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-math-com-01",
      difficulty: "foundation",
      prompt:
        "A trader buys an item for Ksh 800 and sells it for Ksh 1,000. Calculate the profit.",
      answer: { type: "numeric", value: 200, unit: "Ksh" },
      finalAnswer: "Profit = Ksh 200.",
      steps: [
        s("Profit = SP - CP = 1000 - 800.", "Profit formula.", "M1"),
        s("= Ksh 200.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-com-02",
      difficulty: "foundation",
      prompt:
        "A jacket marked Ksh 2,000 is sold at a 15% discount. Calculate the selling price.",
      answer: { type: "numeric", value: 1700, unit: "Ksh" },
      finalAnswer: "Selling price = Ksh 1,700.",
      steps: [
        s("Discount = 15% of 2000 = Ksh 300.", "Find discount amount.", "M1"),
        s("Selling price = 2000 - 300 = Ksh 1700.", "Subtract discount.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-com-03",
      difficulty: "standard",
      prompt:
        "A TV set costs Ksh 20,000 before VAT. Calculate the price including 16% VAT.",
      answer: { type: "numeric", value: 23200, unit: "Ksh" },
      finalAnswer: "Price including VAT = Ksh 23,200.",
      steps: [
        s("VAT = 16% of 20000 = Ksh 3,200.", "Calculate VAT amount.", "M1"),
        s("Total = 20000 + 3200 = Ksh 23200.", "Add VAT.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-com-04",
      difficulty: "advanced",
      prompt:
        "Ksh 50,000 is invested at 8% simple interest per year. Calculate the total amount after 3 years.",
      answer: { type: "numeric", value: 62000, unit: "Ksh" },
      finalAnswer: "Total amount = Ksh 62,000.",
      steps: [
        s(
          "I = PRT/100 = (50000 × 8 × 3)/100 = Ksh 12,000.",
          "Simple interest formula.",
          "M1",
        ),
        s(
          "Total = 50000 + 12000 = Ksh 62000.",
          "Add interest to principal.",
          "A1",
        ),
      ],
    }),
  ],
});

const statisticsIntro = makeConcept({
  slug: "measures-of-central-tendency",
  title: "Measures of central tendency",
  summary:
    "Calculate the mean, median and mode of a data set and find the range.",
  lesson: {
    objectives: [
      "Calculate mean, median and mode",
      "Find the range of a data set",
      "Choose an appropriate measure for a given data set",
    ],
    explanation: [
      "The mean is the average — add all values and divide by the number of values. The median is the middle value when data is arranged in order — for an even number of values it is the mean of the two middle values. The mode is the most frequent value — there may be no mode or more than one.",
      "The range measures spread — it is the difference between the highest and lowest values. A small range means data is clustered; a large range means data is spread out.",
      "Each measure has uses: the mean uses all data but is affected by extreme values; the median is better when there are outliers; the mode suits categorical data like 'most popular colour'.",
    ],
    keyFacts: [
      {
        title: "Mean",
        statement: "Sum of values ÷ number of values.",
      },
      {
        title: "Median",
        statement: "Middle value of ordered data.",
      },
      {
        title: "Mode",
        statement: "Most frequent value.",
      },
      {
        title: "Range",
        statement: "Highest value - lowest value.",
      },
    ],
    workedExample: {
      problem: "Find the mean, median, mode and range of: 4, 7, 7, 9, 13.",
      steps: [
        "Mean = (4+7+7+9+13)/5 = 40/5 = 8.",
        "Median = middle value of ordered data = 7.",
        "Mode = most frequent = 7; range = 13 - 4 = 9.",
      ],
      answer: "Mean = 8, median = 7, mode = 7, range = 9.",
    },
    commonMistakes: [
      "Not arranging data in order before finding the median",
      "Forgetting to divide by the number of values for the mean",
      "Reporting a mode when all values occur equally often",
    ],
    realLifeLink:
      "Exam averages use the mean; house prices are often reported by median to avoid skew; 'most popular' questions use the mode.",
  },
  principles: [
    {
      kind: "formula",
      title: "Mean",
      statement: "Mean = sum of values / number of values.",
    },
    {
      kind: "formula",
      title: "Range",
      statement: "Range = highest value - lowest value.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f1-math-stat-01",
      difficulty: "foundation",
      prompt: "Find the mean of: 5, 8, 12, 15.",
      answer: { type: "numeric", value: 10 },
      finalAnswer: "Mean = 10.",
      steps: [
        s("Sum = 5 + 8 + 12 + 15 = 40.", "Add the values.", "M1"),
        s("Mean = 40 / 4 = 10.", "Divide by number of values.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-stat-02",
      difficulty: "foundation",
      prompt: "Find the median and mode of: 3, 5, 5, 7, 9, 12.",
      answer: {
        type: "text",
        accepted: ["median 6, mode 5", "6 and 5", "median = 6, mode = 5"],
      },
      finalAnswer: "Median = 6, mode = 5.",
      steps: [
        s("Median = (5 + 7) / 2 = 6.", "Average the two middle values.", "M1"),
        s("Mode = 5 (appears twice).", "Most frequent value.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-stat-03",
      difficulty: "standard",
      prompt: "Find the range of: 14, 8, 22, 17, 11.",
      answer: { type: "numeric", value: 14 },
      finalAnswer: "Range = 14.",
      steps: [
        s("Highest = 22, lowest = 8.", "Identify extremes.", "M1"),
        s("Range = 22 - 8 = 14.", "Subtract lowest from highest.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f1-math-stat-04",
      difficulty: "advanced",
      prompt:
        "A data set is 10, 12, 14, 100. Explain why the mean might be misleading here and which measure would be better.",
      answer: {
        type: "text",
        accepted: [
          "the value 100 is an outlier that pulls the mean up; the median is better because it is not affected by extreme values",
          "the mean is skewed by the outlier 100; use the median instead",
          "the extreme value 100 makes the mean misleading; the median represents the data better",
        ],
      },
      finalAnswer:
        "The extreme value 100 pulls the mean far above most of the data; the median is a better measure because it is unaffected by outliers.",
      steps: [
        s("Identify the outlier.", "100 is far from the rest.", "B1"),
        s(
          "Median is resistant to outliers.",
          "Choose the appropriate measure.",
          "A1",
        ),
      ],
    }),
  ],
});

const numberExtras: SubStrandSeed[] = [
  {
    slug: "percentages-ratios-and-proportion",
    title: "Percentages, ratios and proportion",
    description:
      "Converting percentages, finding percentages, simplifying ratios and solving proportions.",
    concepts: [percentagesRatios],
  },
];

const commercialStrand: StrandSeed = {
  slug: "commercial-arithmetic",
  title: "Commercial Arithmetic",
  subStrands: [
    {
      slug: "profit-loss-discount-vat-interest",
      title: "Profit, loss, discount, VAT and interest",
      description:
        "Everyday commercial calculations: profit/loss, discounts, VAT and simple interest.",
      concepts: [commercialArithmetic],
    },
  ],
};

const statisticsStrand: StrandSeed = {
  slug: "statistics",
  title: "Statistics",
  subStrands: [
    {
      slug: "averages-and-range",
      title: "Averages and range",
      description: "Mean, median, mode and range of a data set.",
      concepts: [statisticsIntro],
    },
  ],
};

export const kcseMathF1Extras: {
  numberExtras: SubStrandSeed[];
  strands: StrandSeed[];
} = {
  numberExtras,
  strands: [commercialStrand, statisticsStrand],
};
