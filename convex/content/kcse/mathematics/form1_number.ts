import type { SubStrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

const placeValue = makeConcept({
  slug: "place-value-and-operations",
  title: "Place value and operations on natural numbers",
  summary:
    "Read and write natural numbers, use place value, and add, subtract, multiply and divide accurately.",
  lesson: {
    objectives: [
      "Read and write whole numbers up to millions",
      "Use place value to compare and order numbers",
      "Carry out the four operations with whole numbers",
      "Apply divisibility tests for 2, 3, 5 and 10",
    ],
    explanation: [
      "Every digit in a whole number has a place value based on its position: ones, tens, hundreds, thousands, ten-thousands and so on. For example, in $45\\,672$ the digit $6$ is in the hundreds place, so its value is $600$.",
      "When adding or subtracting, line up digits in columns with the same place value and work from the smallest place to the largest, carrying or borrowing when needed. For multiplication, split the larger number into convenient parts; for division, use multiplication facts and estimate the quotient.",
      "Divisibility tests make checking factors quick: a number is divisible by $2$ if it ends in $0$, $2$, $4$, $6$ or $8$; by $5$ if it ends in $0$ or $5$; by $10$ if it ends in $0$; and by $3$ if the sum of its digits is divisible by $3$.",
    ],
    keyFacts: [
      {
        title: "Place value",
        statement:
          "Each digit's value is the digit multiplied by its place value: $1, 10, 100, 1\\,000, 10\\,000, \\dots$",
      },
      {
        title: "Divisibility by 3",
        statement:
          "Add the digits; if the total is divisible by $3$, the whole number is divisible by $3$.",
      },
      {
        title: "Order of operations",
        statement:
          "Brackets first, then multiplication and division left to right, then addition and subtraction left to right.",
      },
    ],
    workedExample: {
      problem: "Find the value of the digit $7$ in $3\\,075\\,040$.",
      steps: [
        "Write the digits by place: $3$ millions, $0$ hundred-thousands, $7$ ten-thousands, $5$ thousands, $0$ hundreds, $4$ tens, $0$ ones.",
        "The digit $7$ is in the ten-thousands place.",
        "Its value is $7 \\times 10\\,000 = 70\\,000$.",
      ],
      answer: "$70\\,000$",
    },
    commonMistakes: [
      "Reading a digit's face value instead of its place value",
      "Lining up numbers wrongly when adding or subtracting",
      "Using the last digit only for divisibility by $3$ instead of summing all digits",
    ],
    realLifeLink:
      "Place value and operations are used when counting money, measuring harvests, comparing prices and checking whether amounts can be shared equally.",
  },
  principles: [
    {
      kind: "definition",
      title: "Place value",
      statement:
        "The value of a digit depends on its position in the number, not only on the digit itself.",
    },
    {
      kind: "convention",
      title: "Order of operations",
      statement:
        "Evaluate brackets, then multiplication and division, then addition and subtraction, each left to right.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-place-value-1",
      "foundation",
      "What is the value of the digit $6$ in $405\\,672$?",
      mcq(["60", "600", "6\\,000", "60\\,000"], 1),
      "600",
      [
        "The digit 6 is in the hundreds place, so its value is $6 \\times 100 = 600$.",
      ],
    ),
    q1(
      "kcse-f1-math-place-value-2",
      "standard",
      "A school has $36$ classrooms with $42$ learners in each. How many learners are there altogether?",
      num(1512),
      "1\\,512 learners",
      [
        "Multiply $36 \\times 42 = (36 \\times 40) + (36 \\times 2) = 1\\,440 + 72 = 1\\,512$.",
      ],
    ),
    bq({
      key: "kcse-f1-math-place-value-3",
      difficulty: "standard",
      prompt:
        "State whether $4\\,872$ is divisible by $2$, by $3$ and by $5$, giving a reason for each.",
      answer: text([
        "divisible by 2 and 3 but not by 5",
        "yes for 2 and 3, no for 5",
      ]),
      finalAnswer: "Divisible by $2$ and $3$, not by $5$",
      steps: [
        [
          "Check divisibility by 2 and 5",
          "It ends in 2, so divisible by 2; it does not end in 0 or 5, so not divisible by 5.",
          "B1",
        ],
        [
          "Check divisibility by 3",
          "Digit sum $= 4+8+7+2 = 21$, which is divisible by 3.",
          "B1",
        ],
        ["State the conclusion", "Divisible by 2 and 3, but not by 5.", "A1"],
      ],
    }),
  ],
});

const integers = makeConcept({
  slug: "integers-and-operations",
  title: "Integers and their operations",
  summary:
    "Use positive and negative integers on the number line and add, subtract, multiply and divide them correctly.",
  lesson: {
    objectives: [
      "Identify positive, negative and zero integers",
      "Order integers on a number line",
      "Add, subtract, multiply and divide integers",
      "Apply integers to temperature and direction problems",
    ],
    explanation: [
      "Integers are whole numbers and their opposites: $\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots$. Negative integers are less than zero and are often used for temperatures below freezing, debts and levels below sea level.",
      "To add integers, move along the number line: adding a positive moves right, adding a negative moves left. Subtracting is the same as adding the opposite. For multiplication and division, multiply or divide the numbers ignoring signs first, then apply the sign rule: same signs give a positive answer, different signs give a negative answer.",
      "When two negatives are subtracted, the result moves towards the positives. For example, $5-(-3)=5+3=8$. Always write the sign with the answer so it is not lost.",
    ],
    keyFacts: [
      {
        title: "Sign rule",
        statement:
          "Same signs multiply or divide to a positive; different signs give a negative.",
      },
      {
        title: "Subtracting a negative",
        statement: "$a-(-b)=a+b$.",
      },
      {
        title: "Zero",
        statement:
          "Zero is neither positive nor negative, and $a+0=a$ and $a-0=a$.",
      },
    ],
    workedExample: {
      problem: "Evaluate $(-4) \\times (-6) + (-18) \\div 3$.",
      steps: [
        "Multiply first: $(-4) \\times (-6) = 24$ because same signs give a positive.",
        "Divide next: $(-18) \\div 3 = -6$ because different signs give a negative.",
        "Add: $24 + (-6) = 18$.",
      ],
      answer: "$18$",
    },
    commonMistakes: [
      "Treating $-3$ as smaller than $-10$ because $3 < 10$",
      "Forgetting that subtracting a negative adds",
      "Applying the wrong sign after multiplying or dividing",
    ],
    realLifeLink:
      "Integers describe temperatures in cold regions, account balances, floors below ground level and scores above and below par.",
  },
  principles: [
    {
      kind: "law",
      title: "Integer sign rule",
      statement:
        "For multiplication and division, same signs give positive and different signs give negative.",
    },
    {
      kind: "definition",
      title: "Integer",
      statement:
        "An integer is a whole number or its opposite, including zero and the negative whole numbers.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-integers-1",
      "foundation",
      "Evaluate $-7 + 12$.",
      num(5),
      "$5$",
      ["Move $12$ steps right from $-7$: $-7 + 12 = 5$."],
    ),
    q1(
      "kcse-f1-math-integers-2",
      "standard",
      "Evaluate $5 - (-3)$.",
      num(8),
      "$8$",
      ["Subtracting a negative is adding the positive: $5 + 3 = 8$."],
    ),
    bq({
      key: "kcse-f1-math-integers-3",
      difficulty: "standard",
      prompt:
        "A submarine is $120$ m below sea level. It rises $45$ m, then dives $80$ m. What is its final position relative to sea level?",
      answer: text(["-155 m", "155 m below sea level", "-155 metres"]),
      finalAnswer: "$-155$ m (155 m below sea level)",
      steps: [
        [
          "Write the starting position",
          "Below sea level is negative: $-120$ m.",
          "B1",
        ],
        ["Apply the movements", "$-120 + 45 - 80 = -155$ m.", "M1"],
        [
          "Interpret the sign",
          "The negative sign means 155 m below sea level.",
          "A1",
        ],
      ],
    }),
  ],
});

const fractionsDecimals = makeConcept({
  slug: "fractions-and-decimals",
  title: "Fractions and decimals",
  summary:
    "Work with equivalent fractions, add, subtract, multiply and divide fractions, and convert between fractions, decimals and percentages.",
  lesson: {
    objectives: [
      "Find equivalent fractions and simplest form",
      "Add, subtract, multiply and divide fractions",
      "Convert between fractions, decimals and percentages",
      "Solve problems involving fractions of quantities",
    ],
    explanation: [
      "A fraction names part of a whole. Equivalent fractions have the same value, such as $\\frac{2}{4}=\\frac{1}{2}$. To add or subtract fractions, use a common denominator; to multiply, multiply numerators and denominators; to divide, multiply by the reciprocal.",
      "A decimal is another way of writing a fraction with denominator $10$, $100$ or $1\\,000$. For example, $\\frac{3}{4}=0.75$ and $75\\%=0.75$. Percentages are fractions out of $100$, so $40\\%=\\frac{40}{100}=\\frac{2}{5}$.",
      "To find a fraction of a quantity, multiply the quantity by the fraction: $\\frac{3}{4}$ of $24$ is $\\frac{3}{4}\\times24=18$. Always simplify fractions where possible and check whether the answer should be a fraction, decimal or percentage.",
    ],
    keyFacts: [
      {
        title: "Common denominator",
        statement:
          "Before adding or subtracting fractions, rewrite them with the same denominator.",
      },
      {
        title: "Reciprocal",
        statement:
          "To divide by a fraction, multiply by its reciprocal: $a \\div \\frac{b}{c}=a\\times\\frac{c}{b}$.",
      },
      {
        title: "Percentage",
        statement:
          "A percentage is a fraction out of $100$: $p\\% = \\frac{p}{100}$.",
      },
    ],
    workedExample: {
      problem:
        "A recipe uses $\\frac{3}{4}$ cup of flour for one batch. How much flour is needed for $8$ batches?",
      steps: [
        "Flour per batch $= \\frac{3}{4}$ cup.",
        "For $8$ batches, multiply: $\\frac{3}{4} \\times 8$.",
        "$\\frac{3}{4} \\times 8 = \\frac{24}{4} = 6$ cups.",
      ],
      answer: "$6$ cups",
    },
    commonMistakes: [
      "Adding numerators and denominators directly, such as $\\frac{1}{2}+\\frac{1}{3}=\\frac{2}{5}$",
      "Forgetting to find a common denominator before adding or subtracting",
      "Multiplying by the reciprocal when dividing instead of multiplying by the fraction itself",
    ],
    realLifeLink:
      "Fractions, decimals and percentages appear in recipes, discounts, exam scores, measurements and sharing food or money.",
  },
  principles: [
    {
      kind: "definition",
      title: "Equivalent fraction",
      statement:
        "Fractions that name the same part of a whole can be written in different ways.",
    },
    {
      kind: "formula",
      title: "Fraction of a quantity",
      statement:
        "A fraction of a number is found by multiplying the number by the fraction.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-fractions-1",
      "foundation",
      "Write $\\frac{18}{24}$ in its simplest form.",
      text(["3/4", "0.75", "$\\frac{3}{4}$"]),
      "$\\frac{3}{4}$",
      [
        "Divide numerator and denominator by their HCF, $6$: $\\frac{18}{24}=\\frac{3}{4}$.",
      ],
    ),
    q1(
      "kcse-f1-math-fractions-2",
      "standard",
      "Calculate $\\frac{2}{5} + \\frac{1}{4}$.",
      text(["13/20", "0.65", "$\\frac{13}{20}$"]),
      "$\\frac{13}{20}$",
      [
        "Use denominator $20$: $\\frac{2}{5}=\\frac{8}{20}$ and $\\frac{1}{4}=\\frac{5}{20}$.",
        "Add: $\\frac{8}{20}+\\frac{5}{20}=\\frac{13}{20}$.",
      ],
    ),
    bq({
      key: "kcse-f1-math-fractions-3",
      difficulty: "standard",
      prompt:
        "A jug contains $6$ litres of juice. $\\frac{3}{4}$ of it is shared equally among $8$ children. How much juice does each child get?",
      answer: text(["0.5625 litres", "$\\frac{9}{16}$ litre", "9/16 litre"]),
      finalAnswer: "$\\frac{9}{16}$ litre ($0.5625$ litres)",
      steps: [
        [
          "Find the amount shared",
          "$\\frac{3}{4}$ of $6$ litres $= \\frac{3}{4} \\times 6 = \\frac{18}{4} = 4.5$ litres.",
          "M1",
        ],
        [
          "Share equally",
          "$4.5 \\div 8 = \\frac{4.5}{8} = 0.5625$ litres, or $\\frac{9}{16}$ litre.",
          "A1",
        ],
      ],
    }),
  ],
});

export const kcseMathF1NumberSubStrands: SubStrandSeed[] = [
  {
    slug: "natural-numbers",
    title: "Natural numbers",
    description:
      "Place value, the four operations and divisibility tests for whole numbers.",
    concepts: [placeValue],
  },
  {
    slug: "integers",
    title: "Integers",
    description:
      "Positive and negative whole numbers used for temperature, debt and position.",
    concepts: [integers],
  },
  {
    slug: "fractions-and-decimals",
    title: "Fractions and decimals",
    description:
      "Equivalent fractions, the four operations and conversion to decimals and percentages.",
    concepts: [fractionsDecimals],
  },
];
