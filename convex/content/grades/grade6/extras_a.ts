import type { GradeExtras, QuestionSeed } from "../../types.ts";

type Step = QuestionSeed["markscheme"]["steps"][number];
type Principle = QuestionSeed["markscheme"]["principles"][number];

function q(
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes?: string[],
): QuestionSeed {
  return {
    key,
    difficulty,
    marks,
    prompt,
    answer,
    markscheme: {
      principles,
      steps,
      finalAnswer,
      ...(examinerNotes === undefined ? {} : { examinerNotes }),
    },
  };
}

const estimatePrinciple: Principle[] = [
  {
    kind: "principle",
    title: "Estimate with rounded numbers",
    statement:
      "Round each number to a convenient place before adding or subtracting; the result is an estimate, not an exact total.",
  },
];
const placePrinciple: Principle[] = [
  {
    kind: "definition",
    title: "Place value",
    statement:
      "A digit's value is determined by its position; each place to the left is ten times the place to its right.",
  },
];
const powerPrinciple: Principle[] = [
  {
    kind: "law",
    title: "Place-value scaling",
    statement:
      "Multiplying or dividing a whole number by 10, 100 or 1,000 scales its value by one, two or three place-value positions.",
  },
];
const fractionPrinciple: Principle[] = [
  {
    kind: "principle",
    title: "Equal-sized parts",
    statement:
      "A fraction of a whole-number quantity is found by dividing by the denominator and multiplying by the numerator.",
  },
];
const fractionAdditionPrinciple: Principle[] = [
  {
    kind: "principle",
    title: "Common denominator",
    statement:
      "Add fractions only after expressing them as equal-sized parts with a common denominator.",
  },
  {
    kind: "property",
    title: "Equivalent fractions",
    statement:
      "Multiplying the numerator and denominator by the same non-zero number preserves the fraction's value.",
  },
];
const decimalPrinciple: Principle[] = [
  {
    kind: "convention",
    title: "Decimal place value",
    statement:
      "Digits in a decimal number represent tenths, hundredths, thousandths and further place values.",
  },
  {
    kind: "law",
    title: "Scaling by powers of ten",
    statement:
      "Multiplying by 10, 100 or 1,000 moves each digit's value one, two or three places higher; division moves it lower.",
  },
];
const squarePrinciple: Principle[] = [
  {
    kind: "law",
    title: "Prime factor pairs",
    statement:
      "In a perfect square's prime factorisation, every prime factor occurs in a pair; one factor from each pair forms the square root.",
  },
];
const inequalityPrinciple: Principle[] = [
  {
    kind: "definition",
    title: "Inequality",
    statement:
      "The symbols > and < compare quantities that are not necessarily equal; an unknown can stand for a whole number satisfying the comparison.",
  },
];

export const extras: GradeExtras = {
  numbers: {
    concepts: {
      "whole-numbers-to-millions": [
        {
          slug: "estimate-large-number-sums-and-differences",
          title: "Estimate sums and differences of large numbers",
          summary:
            "Round large whole numbers to convenient place values to estimate totals and differences, then judge whether an exact answer is reasonable.",
          lesson: {
            objectives: [
              "Choose a useful place value for rounding",
              "Estimate a sum or difference of large whole numbers",
              "Use an estimate to check whether an exact calculation is reasonable",
            ],
            explanation: [
              "An estimate gives a nearby answer quickly. First decide how accurate it needs to be: rounding to the nearest hundred-thousand is useful for large totals, while rounding to the nearest thousand may be better for a smaller difference.",
              "Round each number separately using the digit immediately to the right of the chosen place. Then add or subtract the rounded numbers. Keep the answer labelled as an estimate so it is not confused with an exact result.",
              "An estimate is also a check. If an exact sum is much smaller or larger than the estimate, revisit the place values and regrouping in the calculation.",
            ],
            keyFacts: [
              {
                title: "Choose the rounding place",
                statement:
                  "Round to a place that makes the calculation manageable while keeping enough accuracy for the situation.",
              },
              {
                title: "Estimate",
                statement:
                  "An estimated sum or difference is found by calculating with rounded numbers.",
              },
              {
                title: "Reasonableness check",
                statement:
                  "An exact answer should usually be close to a sensible estimate of the same calculation.",
              },
            ],
            workedExample: {
              problem: "Estimate 3,842,160 + 2,276,490 to the nearest 100,000.",
              steps: [
                "3,842,160 rounds to 3,800,000 because the ten-thousands digit is 4.",
                "2,276,490 rounds to 2,300,000 because the ten-thousands digit is 7.",
                "Add the rounded values: 3,800,000 + 2,300,000 = 6,100,000.",
              ],
              answer: "About 6,100,000",
            },
            commonMistakes: [
              "Calling the rounded estimate an exact answer",
              "Rounding one number down and another up without applying the stated place-value rule",
              "Choosing a rounding place that is too coarse for the question",
            ],
            realLifeLink:
              "A school can estimate the cost of supplies or the number of visitors at an event before checking the exact figures.",
          },
          questions: [
            q(
              "g6xa-est-1",
              "foundation",
              1,
              "Round 684,215 to the nearest 100,000 to estimate it.",
              { type: "numeric", value: 700000 },
              estimatePrinciple,
              [
                {
                  working:
                    "The ten-thousands digit is 8, so round the hundred-thousands digit up.",
                  reasoning:
                    "A following digit of 5 or more increases the stated rounding place by one.",
                  marks: "B1",
                },
              ],
              "About 700,000",
            ),
            q(
              "g6xa-est-2",
              "standard",
              2,
              "Estimate 2,438,600 + 1,561,900 to the nearest 100,000.",
              { type: "numeric", value: 4000000 },
              estimatePrinciple,
              [
                {
                  working:
                    "2,438,600 rounds to 2,400,000; 1,561,900 rounds to 1,600,000.",
                  reasoning:
                    "Round both addends to the same stated place before calculating.",
                  marks: "M1",
                },
                {
                  working: "2,400,000 + 1,600,000 = 4,000,000.",
                  reasoning: "Add the rounded values to obtain the estimate.",
                  marks: "A1",
                },
              ],
              "About 4,000,000",
            ),
            q(
              "g6xa-est-3",
              "standard",
              2,
              "A county had 5,276,000 residents and 1,843,000 moved away. Estimate how many remained by rounding both numbers to the nearest 1,000,000.",
              {
                type: "mcq",
                options: [
                  "About 3,000,000",
                  "About 4,000,000",
                  "About 7,000,000",
                  "About 2,000,000",
                ],
                correctIndex: 0,
              },
              estimatePrinciple,
              [
                {
                  working:
                    "5,276,000 rounds to 5,000,000 and 1,843,000 rounds to 2,000,000.",
                  reasoning:
                    "The nearest-million estimates make the requested subtraction manageable.",
                  marks: "M1",
                },
                {
                  working: "5,000,000 - 2,000,000 = 3,000,000.",
                  reasoning:
                    "Subtract the rounded number who moved away from the rounded original population.",
                  marks: "A1",
                },
              ],
              "About 3,000,000 residents",
              [
                "7,000,000 adds instead of subtracting; the other choices do not follow the rounded difference.",
              ],
            ),
            q(
              "g6xa-est-4",
              "advanced",
              3,
              "A school calculates 2,784,650 + 1,936,480 = 4,721,130. Estimate the sum to the nearest 100,000 and state whether the exact sum is reasonable.",
              {
                type: "text",
                accepted: [
                  "Estimate 4,700,000; yes",
                  "About 4,700,000; the exact sum is reasonable",
                  "4,700,000, yes",
                ],
              },
              estimatePrinciple,
              [
                {
                  working:
                    "2,784,650 rounds to 2,800,000 and 1,936,480 rounds to 1,900,000.",
                  reasoning:
                    "Each number is rounded to the nearest 100,000 using its ten-thousands digit.",
                  marks: "M1",
                },
                {
                  working: "2,800,000 + 1,900,000 = 4,700,000.",
                  reasoning:
                    "Adding the rounded quantities gives the estimate.",
                  marks: "M1",
                },
                {
                  working:
                    "4,721,130 is close to 4,700,000, so it is reasonable.",
                  reasoning:
                    "An exact answer close to the estimate is consistent with the calculation's scale.",
                  marks: "A1",
                },
              ],
              "The estimate is 4,700,000; the exact sum is reasonable.",
            ),
          ],
        },
      ],
      multiplication: [
        {
          slug: "multiply-whole-numbers-by-powers-of-ten",
          title: "Multiply whole numbers by 10, 100 and 1,000",
          summary:
            "Use place value to multiply whole numbers by powers of ten without losing the value of any digit.",
          lesson: {
            objectives: [
              "Multiply whole numbers by 10, 100 and 1,000",
              "Explain how each digit's place value changes",
              "Use the pattern to solve practical scaling problems",
            ],
            explanation: [
              "Multiplying by 10 makes a whole number ten times as large; multiplying by 100 makes it one hundred times as large. The digits keep their order, while the number's place-value positions shift left.",
              "For whole numbers, this can be recorded by adding one, two or three zeros when the number ends in zeros or has no decimal part. Thinking in place-value positions is safer than memorising a rule about moving a decimal point.",
              "Estimate the size before calculating. For example, 430 multiplied by 100 should be about 43,000, not 4,300 or 430,000.",
            ],
            keyFacts: [
              {
                title: "Multiply by 10",
                statement:
                  "Multiplying a whole number by 10 makes each digit worth ten times as much.",
              },
              {
                title: "Powers of ten",
                statement:
                  "Multiplication by 100 or 1,000 shifts the value of each digit by two or three places.",
              },
            ],
            workedExample: {
              problem: "Find 3,406 × 100.",
              steps: [
                "Multiplication by 100 makes the number one hundred times as large.",
                "Each digit takes a place two positions to the left; the empty places are zeros.",
                "3,406 × 100 = 340,600.",
              ],
              answer: "340,600",
            },
            commonMistakes: [
              "Adding only one zero when multiplying by 100",
              "Changing the order of digits",
              "Using a result that is smaller even though the number was multiplied",
            ],
            realLifeLink:
              "A shop can scale the cost of one item to find the cost of 100 identical items before checking a bulk order.",
          },
          questions: [
            q(
              "g6xa-mul10-1",
              "foundation",
              1,
              "Find 426 × 10.",
              { type: "numeric", value: 4260 },
              powerPrinciple,
              [
                {
                  working: "426 × 10 = 4,260.",
                  reasoning:
                    "Each digit's value becomes ten times greater, so the digits occupy places one position higher.",
                  marks: "B1",
                },
              ],
              "4,260",
            ),
            q(
              "g6xa-mul10-2",
              "standard",
              2,
              "A school orders 240 exercise books for each of 100 schools. How many exercise books are ordered?",
              { type: "numeric", value: 24000, unit: "books" },
              [
                {
                  kind: "principle",
                  title: "Equal groups",
                  statement:
                    "The total number in equal groups is the amount in one group multiplied by the number of groups.",
                },
                ...powerPrinciple,
              ],
              [
                {
                  working: "240 × 100",
                  reasoning: "There are 100 equal groups of 240 books.",
                  marks: "M1",
                },
                {
                  working: "240 × 100 = 24,000.",
                  reasoning:
                    "Multiplication by 100 makes the place value two positions greater.",
                  marks: "A1",
                },
              ],
              "24,000 exercise books",
            ),
            q(
              "g6xa-mul10-3",
              "standard",
              2,
              "What is 5,032 × 1,000?",
              {
                type: "mcq",
                options: ["503,200", "5,032,000", "50,320", "50,320,000"],
                correctIndex: 1,
              },
              powerPrinciple,
              [
                {
                  working:
                    "Multiplication by 1,000 shifts place values three positions higher.",
                  reasoning:
                    "One thousand is ten multiplied by itself three times.",
                  marks: "M1",
                },
                {
                  working: "5,032 × 1,000 = 5,032,000.",
                  reasoning:
                    "The result is one thousand times the original number.",
                  marks: "A1",
                },
              ],
              "5,032,000",
              [
                "The other options use a factor of 10, 100 or 10,000 instead of 1,000.",
              ],
            ),
            q(
              "g6xa-mul10-4",
              "advanced",
              3,
              "A farmers' cooperative packs 1,275 kg of maize in each of 100 equal deliveries. Find the total mass in tonnes. (1 tonne = 1,000 kg.)",
              { type: "numeric", value: 127.5, unit: "tonnes" },
              [
                {
                  kind: "principle",
                  title: "Equal groups",
                  statement:
                    "Multiply the mass in one delivery by the number of deliveries to find the total mass.",
                },
                {
                  kind: "convention",
                  title: "Metric conversion",
                  statement:
                    "1 tonne = 1,000 kg; convert kilograms to tonnes by dividing by 1,000.",
                },
                ...powerPrinciple,
              ],
              [
                {
                  working: "1,275 × 100 = 127,500 kg.",
                  reasoning:
                    "One hundred deliveries contain one hundred equal masses of 1,275 kg.",
                  marks: "M1",
                },
                {
                  working: "127,500 ÷ 1,000 = 127.5 tonnes.",
                  reasoning:
                    "Divide kilograms by 1,000 to express the total in tonnes.",
                  marks: "M1",
                },
                {
                  working: "The total is 127.5 tonnes.",
                  reasoning:
                    "This gives the cooperative's total mass in the requested unit.",
                  marks: "A1",
                },
              ],
              "127.5 tonnes",
            ),
          ],
        },
      ],
      division: [
        {
          slug: "divide-whole-numbers-by-powers-of-ten",
          title: "Divide whole numbers by 10, 100 and 1,000",
          summary:
            "Use place value to divide whole numbers by powers of ten and interpret the resulting quotient.",
          lesson: {
            objectives: [
              "Divide whole numbers by 10, 100 and 1,000",
              "Describe the change in place value",
              "Use division by powers of ten in practical conversions",
            ],
            explanation: [
              "Dividing by 10, 100 or 1,000 makes a quantity ten, one hundred or one thousand times smaller. Each digit's value shifts one, two or three places lower.",
              "When the number is not a multiple of the divisor, the quotient may include a decimal. The digits do not disappear: their place values are expressed in tenths, hundredths or thousandths as needed.",
              "Check by multiplying the quotient by the divisor. The product should return the original dividend, which helps catch a shift in the wrong direction.",
            ],
            keyFacts: [
              {
                title: "Division by ten",
                statement:
                  "Dividing by 10 makes each digit's value one place smaller.",
              },
              {
                title: "Division by 100 or 1,000",
                statement:
                  "Each additional factor of ten moves the value one further place to the right.",
              },
              {
                title: "Inverse check",
                statement:
                  "Quotient × divisor = dividend when the division is exact.",
              },
            ],
            workedExample: {
              problem: "Find 48,000 ÷ 100.",
              steps: [
                "Dividing by 100 makes each digit's value one hundred times smaller.",
                "The value shifts two places lower: 48,000 ÷ 100 = 480.",
                "Check: 480 × 100 = 48,000.",
              ],
              answer: "480",
            },
            commonMistakes: [
              "Making the quotient larger when dividing",
              "Shifting the value by one place for division by 100",
              "Dropping meaningful zeros in the quotient",
            ],
            realLifeLink:
              "Dividing by 1,000 helps convert a large amount in grams into kilograms or a distance in metres into kilometres.",
          },
          questions: [
            q(
              "g6xa-div10-1",
              "foundation",
              1,
              "Find 7,200 ÷ 10.",
              { type: "numeric", value: 720 },
              powerPrinciple,
              [
                {
                  working: "7,200 ÷ 10 = 720.",
                  reasoning:
                    "Division by 10 makes each digit's value one place smaller.",
                  marks: "B1",
                },
              ],
              "720",
            ),
            q(
              "g6xa-div10-2",
              "standard",
              2,
              "A 36,000 m route is divided into 100 equal sections. How many metres long is each section?",
              { type: "numeric", value: 360, unit: "m" },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "The size of each equal share is the total quantity divided by the number of shares.",
                },
                ...powerPrinciple,
              ],
              [
                {
                  working: "36,000 ÷ 100",
                  reasoning: "The route is split into 100 equal sections.",
                  marks: "M1",
                },
                {
                  working: "36,000 ÷ 100 = 360 m.",
                  reasoning:
                    "Dividing by 100 makes the total one hundred times smaller.",
                  marks: "A1",
                },
              ],
              "360 m per section",
            ),
            q(
              "g6xa-div10-3",
              "standard",
              2,
              "Find 5,040,000 ÷ 1,000.",
              {
                type: "mcq",
                options: ["50,400", "5,040", "504,000", "5,040,000,000"],
                correctIndex: 1,
              },
              powerPrinciple,
              [
                {
                  working:
                    "Division by 1,000 shifts place values three positions lower.",
                  reasoning:
                    "The divisor is one thousand, or ten multiplied three times.",
                  marks: "M1",
                },
                {
                  working: "5,040,000 ÷ 1,000 = 5,040.",
                  reasoning:
                    "The quotient is one thousand times smaller than the dividend.",
                  marks: "A1",
                },
              ],
              "5,040",
              [
                "50,400 and 504,000 are too large; the last option multiplies instead of divides.",
              ],
            ),
            q(
              "g6xa-div10-4",
              "advanced",
              3,
              "A cooperative shares 2,475 kg of beans equally among 10 groups. How many kilograms does each group receive? Check your answer by multiplication.",
              { type: "numeric", value: 247.5, unit: "kg" },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "Divide the total mass by the number of equal groups to find one group's share.",
                },
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "Multiplying a quotient by its divisor checks the original dividend.",
                },
                ...powerPrinciple,
              ],
              [
                {
                  working: "2,475 ÷ 10 = 247.5 kg.",
                  reasoning:
                    "Ten equal shares are found by dividing the total by 10; the tenths place records the half kilogram.",
                  marks: "M1",
                },
                {
                  working: "247.5 × 10 = 2,475 kg.",
                  reasoning:
                    "The product returns the original total, confirming the share.",
                  marks: "M1",
                },
                {
                  working: "Each group receives 247.5 kg.",
                  reasoning:
                    "The checked quotient is the amount in one equal group.",
                  marks: "A1",
                },
              ],
              "247.5 kg per group",
            ),
          ],
        },
      ],
      fractions: [
        {
          slug: "multiply-a-fraction-by-a-whole-number",
          title: "Multiply a fraction by a whole number",
          summary:
            "Find a fractional part of a whole-number quantity and simplify the resulting fraction or mixed number.",
          lesson: {
            objectives: [
              "Multiply a fraction by a whole number",
              "Simplify an improper fraction or express it as a mixed number",
              "Apply fraction multiplication to a quantity in context",
            ],
            explanation: [
              "Multiplying a fraction by a whole number asks for that fraction of the whole-number quantity. Divide the quantity into the denominator's number of equal groups, then take the numerator's number of groups.",
              "A useful order is to divide the whole number by the denominator first when it divides exactly, then multiply by the numerator. Otherwise, multiply the whole number by the numerator and divide by the denominator; the fraction's value remains the same.",
              "If the answer is an improper fraction, simplify it or write it as a mixed number. Check that the answer's size makes sense: one half of a number is smaller than the number, while three halves is larger.",
            ],
            keyFacts: [
              {
                title: "Fraction of a quantity",
                statement: "$\\frac{a}{b}$ of $N = N \\div b \\times a$.",
              },
              {
                title: "Simplifying",
                statement:
                  "Divide the numerator and denominator by the same common factor to make an equivalent fraction in simplest form.",
              },
              {
                title: "Improper fraction",
                statement:
                  "An improper fraction can be written as a mixed number by grouping complete denominators.",
              },
            ],
            workedExample: {
              problem: "Find $\\frac{3}{4}$ of 28 mangoes.",
              steps: [
                "Divide 28 by the denominator: 28 ÷ 4 = 7.",
                "Take 3 of these groups: 7 × 3 = 21.",
                "So $\\frac{3}{4}$ of 28 is 21 mangoes.",
              ],
              answer: "21 mangoes",
            },
            commonMistakes: [
              "Multiplying by the denominator instead of dividing by it",
              "Taking the denominator's share but forgetting to multiply by the numerator",
              "Leaving an improper fraction when the answer is clearer as a mixed number",
            ],
            realLifeLink:
              "A family can use fractions to divide a harvest or a shared meal into equal portions.",
          },
          questions: [
            q(
              "g6xa-fracmul-1",
              "foundation",
              1,
              "Find $\\frac{2}{5}$ of 20 oranges.",
              { type: "numeric", value: 8, unit: "oranges" },
              fractionPrinciple,
              [
                {
                  working: "20 ÷ 5 × 2 = 4 × 2 = 8.",
                  reasoning:
                    "Split the oranges into five equal parts and take two parts.",
                  marks: "B1",
                },
              ],
              "8 oranges",
            ),
            q(
              "g6xa-fracmul-2",
              "standard",
              2,
              "Work out $\\frac{3}{8}$ of 40 litres.",
              { type: "numeric", value: 15, unit: "L" },
              fractionPrinciple,
              [
                {
                  working: "40 ÷ 8 = 5.",
                  reasoning:
                    "The denominator divides the whole quantity into eight equal parts.",
                  marks: "M1",
                },
                {
                  working: "5 × 3 = 15 L.",
                  reasoning:
                    "Take three of the equal parts to find three-eighths.",
                  marks: "A1",
                },
              ],
              "15 L",
            ),
            q(
              "g6xa-fracmul-3",
              "standard",
              2,
              "A farmer sells $\\frac{5}{6}$ of 42 kg of maize. How many kilograms does the farmer sell?",
              {
                type: "mcq",
                options: ["35 kg", "7 kg", "30 kg", "252 kg"],
                correctIndex: 0,
              },
              fractionPrinciple,
              [
                {
                  working: "42 ÷ 6 = 7; 7 × 5 = 35.",
                  reasoning:
                    "Divide the total into six equal shares and take five shares.",
                  marks: "M1",
                },
                {
                  working: "The amount sold is 35 kg.",
                  reasoning:
                    "The answer is five of the six equal parts of 42 kg.",
                  marks: "A1",
                },
              ],
              "35 kg",
              [
                "7 kg is one-sixth; 30 kg and 252 kg do not follow the fraction-of-a-quantity method.",
              ],
            ),
            q(
              "g6xa-fracmul-4",
              "advanced",
              3,
              "A school uses $\\frac{7}{8}$ of 36 m of cloth to make flags. How many metres of cloth are used?",
              { type: "numeric", value: 31.5, unit: "m" },
              fractionPrinciple,
              [
                {
                  working: "36 ÷ 8 = 4.5 m.",
                  reasoning:
                    "One eighth is found by dividing the total length into eight equal parts.",
                  marks: "M1",
                },
                {
                  working: "4.5 × 7 = 31.5 m.",
                  reasoning:
                    "Seven equal eighths make seven-eighths of the cloth.",
                  marks: "M1",
                },
                {
                  working: "31.5 m of cloth is used.",
                  reasoning:
                    "The result is less than the original 36 m, as a fraction smaller than one should be.",
                  marks: "A1",
                },
              ],
              "31.5 m",
            ),
          ],
        },
        {
          slug: "add-mixed-numbers",
          title: "Add mixed numbers",
          summary:
            "Add whole-number and fractional parts of mixed numbers using common denominators, then simplify the result.",
          lesson: {
            objectives: [
              "Add mixed numbers with like or unlike denominators",
              "Rename fractions as equivalent fractions when needed",
              "Regroup an improper fractional part as a whole number",
            ],
            explanation: [
              "A mixed number contains a whole number and a fraction. Add the whole-number parts and fractional parts, keeping track of both contributions to the total.",
              "When the fractional parts have unlike denominators, rename them using a common denominator before adding. This makes the units being counted the same size.",
              "If the fractional sum is an improper fraction, convert it to a mixed number and combine its whole part with the other whole numbers. Simplify the fraction in the final answer.",
            ],
            keyFacts: [
              {
                title: "Mixed-number form",
                statement:
                  "A mixed number is the sum of its whole-number part and its proper-fraction part.",
              },
              {
                title: "Unlike denominators",
                statement:
                  "Use a common denominator before adding fractional parts.",
              },
              {
                title: "Regrouping",
                statement:
                  "An improper fractional sum can be changed into whole units and a remaining fraction.",
              },
            ],
            workedExample: {
              problem: "Add $2\\frac{1}{3} + 1\\frac{1}{6}$.",
              steps: [
                "The LCM of 3 and 6 is 6; $\\frac{1}{3}=\\frac{2}{6}$.",
                "Add whole parts: 2 + 1 = 3. Add fractional parts: $\\frac{2}{6}+\\frac{1}{6}=\\frac{3}{6}=\\frac{1}{2}$.",
                "Combine the parts: $3\\frac{1}{2}$.",
              ],
              answer: "$3\\frac{1}{2}$",
            },
            commonMistakes: [
              "Adding denominators instead of renaming the fractions",
              "Forgetting to include the whole-number parts",
              "Failing to regroup an improper fraction",
            ],
            realLifeLink:
              "Mixed numbers are useful when combining lengths of fabric, water amounts or parts of a day's journey.",
          },
          questions: [
            q(
              "g6xa-mixedadd-1",
              "foundation",
              1,
              "Work out $2\\frac{1}{5} + 1\\frac{2}{5}$.",
              {
                type: "text",
                accepted: ["3 3/5", "3 and 3/5", "three and three fifths"],
              },
              [
                {
                  kind: "principle",
                  title: "Like denominators",
                  statement:
                    "Add numerators of fractions with the same denominator and keep that denominator.",
                },
                {
                  kind: "principle",
                  title: "Mixed numbers",
                  statement:
                    "Add the whole-number parts and the fractional parts.",
                },
              ],
              [
                {
                  working:
                    "2 + 1 = 3 and $\\frac{1}{5}+\\frac{2}{5}=\\frac{3}{5}$.",
                  reasoning:
                    "The fractional parts are already fifths, so their numerators can be added directly.",
                  marks: "B1",
                },
              ],
              "$3\\frac{3}{5}$",
            ),
            q(
              "g6xa-mixedadd-2",
              "standard",
              2,
              "Add $1\\frac{3}{4} + 2\\frac{1}{4}$.",
              { type: "numeric", value: 4 },
              [
                {
                  kind: "principle",
                  title: "Like denominators",
                  statement:
                    "Add fractional numerators when their denominators are equal.",
                },
                {
                  kind: "property",
                  title: "Regrouping",
                  statement: "Four quarters make one whole.",
                },
              ],
              [
                {
                  working:
                    "1 + 2 = 3; $\\frac{3}{4}+\\frac{1}{4}=\\frac{4}{4}=1$.",
                  reasoning:
                    "The fractional parts combine to one whole because four quarters equal one.",
                  marks: "M1",
                },
                {
                  working: "3 + 1 = 4.",
                  reasoning:
                    "Add the regrouped whole to the original whole-number total.",
                  marks: "A1",
                },
              ],
              "4",
            ),
            q(
              "g6xa-mixedadd-3",
              "standard",
              2,
              "A tailor joins cloth lengths of $2\\frac{1}{3}$ m and $1\\frac{1}{6}$ m. What is the total length?",
              {
                type: "mcq",
                options: [
                  "$3\\frac{1}{2}$ m",
                  "$3\\frac{2}{9}$ m",
                  "$4\\frac{1}{2}$ m",
                  "$3\\frac{5}{6}$ m",
                ],
                correctIndex: 0,
              },
              fractionAdditionPrinciple,
              [
                {
                  working:
                    "$\\frac{1}{3}=\\frac{2}{6}$, so $\\frac{2}{6}+\\frac{1}{6}=\\frac{3}{6}=\\frac{1}{2}$.",
                  reasoning:
                    "The fractional parts are renamed as sixths before adding.",
                  marks: "M1",
                },
                {
                  working: "$2 + 1 + \\frac{1}{2} = 3\\frac{1}{2}$ m.",
                  reasoning:
                    "Add the whole parts and the simplified fractional part.",
                  marks: "A1",
                },
              ],
              "$3\\frac{1}{2}$ m",
              [
                "Adding denominators gives the incorrect $\\frac{2}{9}$; the whole-number parts must also be included.",
              ],
            ),
            q(
              "g6xa-mixedadd-4",
              "advanced",
              3,
              "A walking group travels $3\\frac{5}{8}$ km in the morning and $2\\frac{3}{4}$ km in the afternoon. How far does it travel altogether?",
              {
                type: "text",
                accepted: [
                  "6 3/8 km",
                  "6 and 3/8 km",
                  "six and three eighths kilometres",
                ],
              },
              fractionAdditionPrinciple,
              [
                {
                  working: "$\\frac{3}{4}=\\frac{6}{8}$.",
                  reasoning:
                    "Convert the fractional parts to eighths so they count parts of equal size.",
                  marks: "M1",
                },
                {
                  working:
                    "$\\frac{5}{8}+\\frac{6}{8}=\\frac{11}{8}=1\\frac{3}{8}$; whole parts total 3 + 2 = 5.",
                  reasoning:
                    "Add the fractional parts, then regroup eight eighths as one whole kilometre.",
                  marks: "M1",
                },
                {
                  working: "5 + 1\\frac{3}{8}=6\\frac{3}{8} km.",
                  reasoning:
                    "Combine the regrouped whole kilometre with the original whole-number total.",
                  marks: "A1",
                },
              ],
              "$6\\frac{3}{8}$ km",
            ),
          ],
        },
        {
          slug: "convert-fractions-to-percentages",
          title: "Convert fractions to percentages",
          summary:
            "Express a fraction as an equivalent fraction out of 100 and write it as a percentage.",
          lesson: {
            objectives: [
              "Explain percent as parts per hundred",
              "Convert familiar fractions to equivalent hundredths",
              "Use fraction-to-percentage conversions in comparisons",
            ],
            explanation: [
              "Percent means per hundred. A percentage tells how many parts there are in every 100 equal parts, so 25% means 25 out of 100.",
              "To convert a fraction to a percentage, rename it as an equivalent fraction with denominator 100 when possible. Multiply or divide both numerator and denominator by the same number so the fraction's value does not change.",
              "The numerator of the equivalent fraction gives the percentage. Check that the answer makes sense: a proper fraction is less than 100%, and one half is 50%.",
            ],
            keyFacts: [
              {
                title: "Meaning of percent",
                statement:
                  "$p\\% = \\frac{p}{100}$; percent means per hundred.",
              },
              {
                title: "Equivalent fractions",
                statement:
                  "Multiply numerator and denominator by the same non-zero number to preserve a fraction's value.",
              },
            ],
            workedExample: {
              problem: "Convert $\\frac{3}{4}$ to a percentage.",
              steps: [
                "Multiply numerator and denominator by 25 to make the denominator 100.",
                "$\\frac{3}{4} = \\frac{75}{100}$.",
                "75 parts per hundred is 75%.",
              ],
              answer: "75%",
            },
            commonMistakes: [
              "Changing only the denominator when finding an equivalent fraction",
              "Writing the denominator instead of the numerator as the percentage",
              "Forgetting that a whole is 100%",
            ],
            realLifeLink:
              "Percentages help compare test results, discounts and survey responses in everyday Kenyan settings.",
          },
          questions: [
            q(
              "g6xa-fracpct-1",
              "foundation",
              1,
              "Convert $\\frac{1}{2}$ to a percentage.",
              { type: "numeric", value: 50, unit: "%" },
              [
                {
                  kind: "definition",
                  title: "Percent",
                  statement: "Percent means per hundred.",
                },
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Multiplying numerator and denominator by the same non-zero number preserves a fraction's value.",
                },
              ],
              [
                {
                  working: "$\\frac{1}{2} = \\frac{50}{100}$.",
                  reasoning:
                    "Multiply the numerator and denominator by 50 to express the fraction in hundredths.",
                  marks: "B1",
                },
              ],
              "50%",
            ),
            q(
              "g6xa-fracpct-2",
              "standard",
              2,
              "Convert $\\frac{3}{5}$ to a percentage.",
              { type: "numeric", value: 60, unit: "%" },
              [
                {
                  kind: "definition",
                  title: "Percent",
                  statement: "Percent means per hundred.",
                },
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Multiplying both terms of a fraction by the same number gives an equivalent fraction.",
                },
              ],
              [
                {
                  working:
                    "$\\frac{3}{5} = \\frac{60}{100}$ by multiplying both terms by 20.",
                  reasoning:
                    "The denominator becomes 100 without changing the fraction's value.",
                  marks: "M1",
                },
                {
                  working: "60 parts per hundred = 60%.",
                  reasoning:
                    "The numerator of the equivalent hundredths fraction gives the percentage.",
                  marks: "A1",
                },
              ],
              "60%",
            ),
            q(
              "g6xa-fracpct-3",
              "standard",
              2,
              "A pupil answers $\\frac{7}{20}$ of 100 questions correctly. What percentage is this?",
              {
                type: "mcq",
                options: ["35%", "28%", "70%", "7%"],
                correctIndex: 0,
              },
              [
                {
                  kind: "definition",
                  title: "Percent",
                  statement: "A percentage is the number of parts out of 100.",
                },
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Multiplying numerator and denominator by the same non-zero number preserves the fraction's value.",
                },
              ],
              [
                {
                  working:
                    "$\\frac{7}{20} = \\frac{35}{100}$ by multiplying both terms by 5.",
                  reasoning:
                    "An equivalent fraction with denominator 100 directly expresses hundredths.",
                  marks: "M1",
                },
                {
                  working: "The pupil scored 35%.",
                  reasoning: "Thirty-five out of every hundred is 35 percent.",
                  marks: "A1",
                },
              ],
              "35%",
              [
                "28% and 70% do not follow from writing the fraction in hundredths; 7% mistakes the numerator for the percentage.",
              ],
            ),
            q(
              "g6xa-fracpct-4",
              "advanced",
              3,
              "A market trader sells $\\frac{9}{25}$ of a sack of maize in the morning. Express this as a percentage and state what percentage of the sack remains.",
              {
                type: "text",
                accepted: [
                  "36% sold and 64% remains",
                  "36% sold; 64% left",
                  "36 percent sold and 64 percent remains",
                ],
              },
              [
                {
                  kind: "definition",
                  title: "Percent",
                  statement:
                    "Percent means per hundred, so a fraction converted to hundredths gives its percentage.",
                },
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Multiplying numerator and denominator by the same number preserves the fraction's value.",
                },
                {
                  kind: "principle",
                  title: "Whole quantity",
                  statement:
                    "A whole amount is 100%; the remaining percentage is 100% minus the percentage already sold.",
                },
              ],
              [
                {
                  working:
                    "$\\frac{9}{25} = \\frac{36}{100}$ by multiplying top and bottom by 4.",
                  reasoning:
                    "Changing the fraction to hundredths reveals the percentage sold.",
                  marks: "M1",
                },
                {
                  working: "100% - 36% = 64%.",
                  reasoning:
                    "Subtract the sold part from 100% to find the amount remaining.",
                  marks: "M1",
                },
                {
                  working: "36% was sold and 64% remains.",
                  reasoning:
                    "Together, the sold and remaining percentages make 100%.",
                  marks: "A1",
                },
              ],
              "36% sold; 64% of the sack remains.",
            ),
          ],
        },
      ],
      decimals: [
        {
          slug: "decimal-place-value-by-powers-of-ten",
          title: "Multiply and divide decimals by powers of ten",
          summary:
            "Scale decimals by 10, 100 and 1,000 by reasoning about how each digit's place value changes.",
          lesson: {
            objectives: [
              "Multiply decimals by 10, 100 and 1,000",
              "Divide decimals by 10, 100 and 1,000",
              "Explain the change using place-value positions",
            ],
            explanation: [
              "A decimal point separates whole units from parts of a unit. When multiplying by a power of ten, each digit's value becomes ten, one hundred or one thousand times greater; when dividing, it becomes that many times smaller.",
              "Track each digit's place value rather than simply moving a decimal point. A zero may be needed to show a place that has no digit, as in 4.6 × 100 = 460.",
              "Check the direction using size: multiplying a positive decimal by 100 makes it larger, while dividing by 100 makes it smaller. The inverse operation can verify the result.",
            ],
            keyFacts: [
              {
                title: "Multiplying",
                statement:
                  "Multiplying by 10, 100 or 1,000 increases each digit's place value by one, two or three places.",
              },
              {
                title: "Dividing",
                statement:
                  "Dividing by 10, 100 or 1,000 decreases each digit's place value by one, two or three places.",
              },
              {
                title: "Inverse check",
                statement:
                  "Multiply a quotient by its divisor to check a division, or divide a product by its factor to check multiplication.",
              },
            ],
            workedExample: {
              problem: "Find 6.28 ÷ 100.",
              steps: [
                "Dividing by 100 makes the number one hundred times smaller.",
                "The digits take place-value positions two places lower: 6.28 ÷ 100 = 0.0628.",
                "Check: 0.0628 × 100 = 6.28.",
              ],
              answer: "0.0628",
            },
            commonMistakes: [
              "Making a number larger when dividing by 100",
              "Moving a decimal point the wrong number of places",
              "Removing a zero that is needed to hold a place",
            ],
            realLifeLink:
              "Scaling decimal measurements is useful when converting between metres and centimetres or comparing quantities at different scales.",
          },
          questions: [
            q(
              "g6xa-decscale-1",
              "foundation",
              1,
              "Find 3.7 × 100.",
              { type: "numeric", value: 370 },
              decimalPrinciple,
              [
                {
                  working: "3.7 × 100 = 370.",
                  reasoning:
                    "Multiplication by 100 makes the value one hundred times greater.",
                  marks: "B1",
                },
              ],
              "370",
            ),
            q(
              "g6xa-decscale-2",
              "standard",
              2,
              "Find 45.6 ÷ 10.",
              { type: "numeric", value: 4.56 },
              decimalPrinciple,
              [
                {
                  working:
                    "Division by 10 makes each digit's value one place smaller.",
                  reasoning: "A power-of-ten divisor scales the quantity down.",
                  marks: "M1",
                },
                {
                  working: "45.6 ÷ 10 = 4.56.",
                  reasoning: "The quotient is one tenth of the dividend.",
                  marks: "A1",
                },
              ],
              "4.56",
            ),
            q(
              "g6xa-decscale-3",
              "standard",
              2,
              "A ribbon is 8.25 m long. It is cut into 100 equal lengths. How long is each piece in metres?",
              {
                type: "mcq",
                options: ["0.825 m", "0.0825 m", "82.5 m", "0.00825 m"],
                correctIndex: 1,
              },
              decimalPrinciple,
              [
                {
                  working: "8.25 ÷ 100",
                  reasoning:
                    "Sharing the ribbon into 100 equal pieces requires division by 100.",
                  marks: "M1",
                },
                {
                  working: "8.25 ÷ 100 = 0.0825 m.",
                  reasoning: "The value becomes one hundred times smaller.",
                  marks: "A1",
                },
              ],
              "0.0825 m per piece",
              [
                "0.825 m divides by 10; 82.5 m is multiplication by 10; 0.00825 m divides by 1,000.",
              ],
            ),
            q(
              "g6xa-decscale-4",
              "advanced",
              3,
              "A dispenser releases 0.375 L of juice per cup. Find the amount released for 1,000 cups in litres and millilitres.",
              {
                type: "text",
                accepted: [
                  "375 L; 375,000 mL",
                  "375 litres and 375000 millilitres",
                  "375 L and 375 000 mL",
                ],
              },
              [
                {
                  kind: "principle",
                  title: "Equal groups",
                  statement:
                    "The total amount in equal portions is the amount in one portion multiplied by the number of portions.",
                },
                ...decimalPrinciple,
                {
                  kind: "convention",
                  title: "Capacity conversion",
                  statement: "1 L = 1,000 mL.",
                },
              ],
              [
                {
                  working: "0.375 × 1,000 = 375 L.",
                  reasoning: "Multiply the amount per cup by 1,000 equal cups.",
                  marks: "M1",
                },
                {
                  working: "375 × 1,000 = 375,000 mL.",
                  reasoning:
                    "Convert litres to millilitres by multiplying by 1,000.",
                  marks: "M1",
                },
                {
                  working: "The total is 375 L, or 375,000 mL.",
                  reasoning:
                    "Both values describe the same amount in the requested units.",
                  marks: "A1",
                },
              ],
              "375 L or 375,000 mL",
            ),
          ],
        },
        {
          slug: "divide-decimals-by-whole-numbers",
          title: "Divide decimals by whole numbers",
          summary:
            "Divide decimal quantities into equal groups by keeping place values aligned and interpreting the quotient with its unit.",
          lesson: {
            objectives: [
              "Divide a decimal by a one-digit whole number",
              "Use place value to position decimal digits in a quotient",
              "Check decimal division using multiplication",
            ],
            explanation: [
              "Decimal division can be understood as equal sharing. Share the whole units first; if there are remaining units, exchange them for tenths, hundredths or another suitable smaller unit.",
              "In a written method, keep the dividend's decimal place clear and divide digits in order. The quotient's decimal point is placed so that its digits retain their correct place values.",
              "Multiply the quotient by the divisor to check the answer. In a context, include the correct unit and make sure the size of each share is sensible.",
            ],
            keyFacts: [
              {
                title: "Equal shares",
                statement:
                  "To share a decimal quantity equally, divide the total quantity by the number of shares.",
              },
              {
                title: "Place value",
                statement:
                  "Keep tenths and hundredths in their correct positions when dividing.",
              },
              {
                title: "Check",
                statement:
                  "Quotient × divisor = dividend for an exact division.",
              },
            ],
            workedExample: {
              problem: "Share 8.4 L equally among 4 containers.",
              steps: [
                "Share the 8 L: 8 ÷ 4 = 2 L per container.",
                "Share the 0.4 L: 0.4 ÷ 4 = 0.1 L per container.",
                "2 + 0.1 = 2.1 L per container. Check: 2.1 × 4 = 8.4.",
              ],
              answer: "2.1 L per container",
            },
            commonMistakes: [
              "Ignoring the decimal part of the dividend",
              "Writing the quotient's decimal point in the wrong place",
              "Forgetting the unit in a sharing problem",
            ],
            realLifeLink:
              "Decimal division helps share fuel, juice or measured ingredients equally among people or containers.",
          },
          questions: [
            q(
              "g6xadivdec-1",
              "foundation",
              1,
              "Find 6.4 ÷ 2.",
              { type: "numeric", value: 3.2 },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "Division splits a quantity into the stated number of equal shares.",
                },
                ...decimalPrinciple,
              ],
              [
                {
                  working: "6.4 ÷ 2 = 3.2.",
                  reasoning:
                    "Half of 6.4 is 3.2, with tenths kept in their correct place.",
                  marks: "B1",
                },
              ],
              "3.2",
            ),
            q(
              "g6xadivdec-2",
              "standard",
              2,
              "Share 12.6 kg of rice equally among 3 families. How many kilograms does each family receive?",
              { type: "numeric", value: 4.2, unit: "kg" },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "The quantity in each equal share is the total quantity divided by the number of shares.",
                },
                ...decimalPrinciple,
              ],
              [
                {
                  working: "12.6 ÷ 3",
                  reasoning:
                    "Divide the total mass among the three families equally.",
                  marks: "M1",
                },
                {
                  working: "12.6 ÷ 3 = 4.2 kg.",
                  reasoning:
                    "Each family receives one of the equal shares of the total mass.",
                  marks: "A1",
                },
              ],
              "4.2 kg per family",
            ),
            q(
              "g6xadivdec-3",
              "standard",
              2,
              "Work out 5.75 ÷ 5.",
              {
                type: "mcq",
                options: ["1.15", "11.5", "0.115", "1.05"],
                correctIndex: 0,
              },
              [
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "Multiplying a quotient by its divisor checks a division.",
                },
                ...decimalPrinciple,
              ],
              [
                {
                  working: "5.75 ÷ 5 = 1.15.",
                  reasoning:
                    "Divide each place-value part while keeping hundredths in the correct place.",
                  marks: "M1",
                },
                {
                  working: "1.15 × 5 = 5.75.",
                  reasoning: "The multiplication check returns the dividend.",
                  marks: "A1",
                },
              ],
              "1.15",
              [
                "11.5 is ten times too large; 0.115 is ten times too small; 1.05 does not multiply back to 5.75.",
              ],
            ),
            q(
              "g6xadivdec-4",
              "advanced",
              3,
              "A 7.8 L can of paint is shared equally among 6 classrooms. How many litres does each classroom receive? Show a check.",
              { type: "numeric", value: 1.3, unit: "L" },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "The size of one equal share is the total amount divided by the number of shares.",
                },
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "The quotient multiplied by the divisor should equal the dividend.",
                },
                ...decimalPrinciple,
              ],
              [
                {
                  working: "7.8 ÷ 6 = 1.3 L.",
                  reasoning:
                    "Divide the total amount of paint into six equal classroom shares.",
                  marks: "M1",
                },
                {
                  working: "1.3 × 6 = 7.8 L.",
                  reasoning:
                    "Multiplication by the number of shares checks the division.",
                  marks: "M1",
                },
                {
                  working: "Each classroom receives 1.3 L.",
                  reasoning:
                    "The checked quotient is the amount in each equal share.",
                  marks: "A1",
                },
              ],
              "1.3 L per classroom",
            ),
          ],
        },
      ],
      "squares-and-square-roots": [
        {
          slug: "find-square-roots-by-factorisation",
          title: "Find square roots by factorisation",
          summary:
            "Use prime factor pairs to identify a perfect square and find its square root.",
          lesson: {
            objectives: [
              "Write a perfect square as a product of prime factors",
              "Pair equal prime factors",
              "Find and check the square root from the pairs",
            ],
            explanation: [
              "A factorisation writes a number as a product of factors. In prime factorisation, every factor is prime, such as 2, 3, 5 or 7.",
              "A perfect square has an even number of each prime factor, so the factors can be arranged into equal pairs. To find its square root, take one factor from each pair and multiply them.",
              "Check the result by squaring it. If the product of the paired factors is not the original number, revisit the factorisation or pairing.",
            ],
            keyFacts: [
              {
                title: "Perfect square",
                statement:
                  "A perfect square has prime factors that can all be paired equally.",
              },
              {
                title: "Square root from pairs",
                statement:
                  "Take one factor from each prime pair and multiply the selected factors.",
              },
              {
                title: "Check",
                statement:
                  "Square the proposed root; its product must equal the original number.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{196}$ by factorisation.",
              steps: [
                "$196 = 2 × 98 = 2 × 2 × 49 = 2 × 2 × 7 × 7$.",
                "Pair the prime factors: $(2 × 2)(7 × 7)$.",
                "Take one factor from each pair: 2 × 7 = 14. Check: 14 × 14 = 196.",
              ],
              answer: "14",
            },
            commonMistakes: [
              "Pairing different prime factors together",
              "Taking every factor instead of one from each pair",
              "Not checking the root by squaring it",
            ],
            realLifeLink:
              "Factor pairs help find the side length of a square layout when its total number of tiles or seedlings is known.",
          },
          questions: [
            q(
              "g6xasqrt-1",
              "foundation",
              1,
              "Using factor pairs, what is $\\sqrt{36}$?",
              { type: "numeric", value: 6 },
              squarePrinciple,
              [
                {
                  working:
                    "$36 = 2 × 2 × 3 × 3$; pairs are $(2 × 2)$ and $(3 × 3)$.",
                  reasoning:
                    "A square root takes one prime factor from each equal pair.",
                  marks: "B1",
                },
              ],
              "6",
            ),
            q(
              "g6xasqrt-2",
              "standard",
              2,
              "Find $\\sqrt{144}$ by prime factorisation.",
              { type: "numeric", value: 12 },
              squarePrinciple,
              [
                {
                  working: "$144 = 2 × 2 × 2 × 2 × 3 × 3$.",
                  reasoning:
                    "Write 144 as a product of prime factors before pairing them.",
                  marks: "M1",
                },
                {
                  working: "Pairs give $2 × 2 × 3 = 12$; check $12^2 = 144$.",
                  reasoning:
                    "One factor from each pair forms the root, and squaring checks it.",
                  marks: "A1",
                },
              ],
              "12",
            ),
            q(
              "g6xasqrt-3",
              "standard",
              2,
              "Which is the square root of 225, found by pairing prime factors?",
              {
                type: "mcq",
                options: ["15", "25", "45", "112.5"],
                correctIndex: 0,
              },
              squarePrinciple,
              [
                {
                  working: "$225 = 3 × 3 × 5 × 5$.",
                  reasoning: "The prime factors form two equal pairs.",
                  marks: "M1",
                },
                {
                  working: "One factor from each pair gives 3 × 5 = 15.",
                  reasoning: "$15 × 15 = 225$, so 15 is the square root.",
                  marks: "A1",
                },
              ],
              "15",
              [
                "25 is a factor but not the root; 45 is not the square root; 112.5 is half of 225.",
              ],
            ),
            q(
              "g6xasqrt-4",
              "advanced",
              3,
              "A square school garden contains 324 equal seedling spaces. Use prime factorisation to find the number of spaces along one side, then check your result.",
              { type: "numeric", value: 18, unit: "spaces" },
              [
                ...squarePrinciple,
                {
                  kind: "formula",
                  title: "Square arrangement",
                  statement:
                    "A square with n spaces along each side contains $n × n$ spaces altogether.",
                },
              ],
              [
                {
                  working: "$324 = 2 × 2 × 3 × 3 × 3 × 3$.",
                  reasoning:
                    "Prime factorisation expresses the total number of spaces as prime factors.",
                  marks: "M1",
                },
                {
                  working:
                    "Pair the factors: $(2 × 2)(3 × 3)(3 × 3)$; take one from each pair: 2 × 3 × 3 = 18.",
                  reasoning:
                    "Equal prime pairs show the total is a square and give its positive square root.",
                  marks: "M1",
                },
                {
                  working:
                    "$18 × 18 = 324$, so there are 18 spaces along each side.",
                  reasoning:
                    "Squaring the root verifies the total square arrangement.",
                  marks: "A1",
                },
              ],
              "18 spaces along each side",
            ),
          ],
        },
      ],
    },
    subStrands: [
      {
        slug: "addition-and-subtraction",
        title: "Addition and subtraction",
        description:
          "Add and subtract large whole numbers using place value, regrouping and inverse-operation checks.",
        concepts: [
          {
            slug: "add-large-whole-numbers",
            title: "Add large whole numbers",
            summary:
              "Add whole numbers up to millions by aligning place values and regrouping accurately.",
            lesson: {
              objectives: [
                "Align digits by place value",
                "Add large whole numbers with regrouping",
                "Check a sum using an estimate or subtraction",
              ],
              explanation: [
                "Write the numbers so ones, tens, hundreds and larger places line up in columns. Adding matching places ensures that only quantities of the same size are combined.",
                "Add from the ones column towards the left. When a column totals ten or more, regroup ten of its units as one unit in the next place and carry that unit forward.",
                "Estimate the total first or subtract one addend from the sum to check. The total should be at least as large as either positive addend.",
              ],
              keyFacts: [
                {
                  title: "Place-value alignment",
                  statement:
                    "Align ones with ones, tens with tens, and each larger place with its matching place.",
                },
                {
                  title: "Regrouping",
                  statement:
                    "Ten units in one place are regrouped as one unit in the place immediately to the left.",
                },
                {
                  title: "Addition check",
                  statement:
                    "Subtract one addend from the sum; the result should be the other addend.",
                },
              ],
              workedExample: {
                problem: "Add 3,758,649 + 2,486,573.",
                steps: [
                  "Align the digits in matching place-value columns.",
                  "Add from right to left, regrouping ten ones as one ten and carrying any further groups of ten.",
                  "The sum is 6,245,222. Check: 6,245,222 - 2,486,573 = 3,758,649.",
                ],
                answer: "6,245,222",
              },
              commonMistakes: [
                "Misaligning digits when one number has fewer places",
                "Forgetting a carried digit",
                "Subtracting when the problem asks for a total",
              ],
              realLifeLink:
                "A school can add large enrolment totals from several classes or combine fundraising totals from different events.",
            },
            questions: [
              q(
                "g6xa-add-1",
                "foundation",
                1,
                "Find 245,300 + 32,400.",
                { type: "numeric", value: 277700 },
                [
                  {
                    kind: "principle",
                    title: "Place-value addition",
                    statement:
                      "Add digits in matching place-value columns and regroup when a column reaches ten.",
                  },
                ],
                [
                  {
                    working: "245,300 + 32,400 = 277,700.",
                    reasoning:
                      "The place values are aligned and the matching quantities are added.",
                    marks: "B1",
                  },
                ],
                "277,700",
              ),
              q(
                "g6xa-add-2",
                "standard",
                2,
                "A county receives 1,875,460 vaccine doses in one shipment and 2,346,785 in another. How many doses are received altogether?",
                { type: "numeric", value: 4222245, unit: "doses" },
                [
                  {
                    kind: "principle",
                    title: "Addition",
                    statement:
                      "The total of two quantities is found by adding their place values, regrouping when necessary.",
                  },
                ],
                [
                  {
                    working:
                      "Align the numbers and add from ones to millions, regrouping where a column is ten or greater.",
                    reasoning:
                      "Matching place values can be combined only after the columns are correctly aligned.",
                    marks: "M1",
                  },
                  {
                    working: "1,875,460 + 2,346,785 = 4,222,245 doses.",
                    reasoning:
                      "The sum is the combined number of doses in both shipments.",
                    marks: "A1",
                  },
                ],
                "4,222,245 doses",
              ),
              q(
                "g6xa-add-3",
                "standard",
                2,
                "Work out 5,047,816 + 2,980,375.",
                {
                  type: "mcq",
                  options: ["8,028,191", "7,927,191", "8,028,091", "8,128,191"],
                  correctIndex: 0,
                },
                [
                  {
                    kind: "principle",
                    title: "Regrouping",
                    statement:
                      "When a place-value column totals ten or more, regroup ten units as one unit in the next place.",
                  },
                ],
                [
                  {
                    working:
                      "Add in aligned columns, carrying the regrouped units through the tens, hundreds and thousands as required.",
                    reasoning:
                      "Regrouping preserves the value of each column while combining the addends.",
                    marks: "M1",
                  },
                  {
                    working: "5,047,816 + 2,980,375 = 8,028,191.",
                    reasoning: "The column sum gives the combined total.",
                    marks: "A1",
                  },
                ],
                "8,028,191",
                [
                  "The distractors reflect skipped or misplaced carries in the middle columns.",
                ],
              ),
              q(
                "g6xa-add-4",
                "advanced",
                3,
                "A school's three campuses collected KSh 1,765,890, KSh 2,948,675 and KSh 1,380,450 for a project. Find the total collected and check it by estimating to the nearest 100,000.",
                { type: "numeric", value: 6095015, unit: "KSh" },
                [
                  {
                    kind: "principle",
                    title: "Addition",
                    statement:
                      "The combined amount is found by adding all three amounts in matching place-value columns.",
                  },
                  {
                    kind: "principle",
                    title: "Estimate",
                    statement:
                      "Rounded addends provide a nearby total that can be used to judge whether an exact sum is reasonable.",
                  },
                ],
                [
                  {
                    working:
                      "1,765,890 + 2,948,675 = 4,714,565; 4,714,565 + 1,380,450 = 6,095,015.",
                    reasoning:
                      "Add the three amounts, regrouping digits as required in each place.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Estimates: 1,800,000 + 2,900,000 + 1,400,000 = 6,100,000.",
                    reasoning:
                      "Round each addend to the nearest 100,000 and add the rounded values.",
                    marks: "M1",
                  },
                  {
                    working:
                      "The total collected is KSh 6,095,015, close to the estimate KSh 6,100,000.",
                    reasoning:
                      "The exact answer is reasonable because it is close to the independently calculated estimate.",
                    marks: "A1",
                  },
                ],
                "KSh 6,095,015; the estimate is KSh 6,100,000.",
              ),
            ],
          },
          {
            slug: "subtract-large-whole-numbers",
            title: "Subtract large whole numbers",
            summary:
              "Subtract whole numbers up to millions by aligning place values and regrouping across zeroes when necessary.",
            lesson: {
              objectives: [
                "Align numbers by place value",
                "Regroup across one or more zeroes during subtraction",
                "Check a difference using addition",
              ],
              explanation: [
                "Write the smaller number beneath the larger number, lining up matching places. Subtract each column from right to left so the digits represent the same units.",
                "If a top digit is too small, regroup one unit from the next place to the left. When that place is zero, continue left until a non-zero digit can be regrouped, then pass the value through the zero places.",
                "Check by adding the difference to the number subtracted. The result should be the original starting number, which confirms the regrouping and calculation.",
              ],
              keyFacts: [
                {
                  title: "Subtraction order",
                  statement:
                    "For a positive difference, subtract the smaller number from the larger number, aligning matching places.",
                },
                {
                  title: "Regrouping across zeroes",
                  statement:
                    "Exchange one unit from the nearest available non-zero place and represent it in each intervening place.",
                },
                {
                  title: "Addition check",
                  statement:
                    "Difference + subtracted number = starting number.",
                },
              ],
              workedExample: {
                problem: "Find 5,000,000 - 2,684,375.",
                steps: [
                  "Align each place-value column, including zeroes in the minuend.",
                  "Regroup from the millions place across the zeroes so the lower places can be subtracted.",
                  "5,000,000 - 2,684,375 = 2,315,625. Check: 2,315,625 + 2,684,375 = 5,000,000.",
                ],
                answer: "2,315,625",
              },
              commonMistakes: [
                "Subtracting the smaller digit from the larger digit in every column regardless of order",
                "Forgetting to reduce a place after regrouping",
                "Losing the regrouped value when there are zeroes",
              ],
              realLifeLink:
                "Subtraction helps a school find how much of a large budget, stock or target remains after some has been used.",
            },
            questions: [
              q(
                "g6xa-sub-1",
                "foundation",
                1,
                "Find 8,500 - 2,300.",
                { type: "numeric", value: 6200 },
                [
                  {
                    kind: "principle",
                    title: "Place-value subtraction",
                    statement:
                      "Subtract matching place values, regrouping if the top digit in a column is too small.",
                  },
                ],
                [
                  {
                    working: "8,500 - 2,300 = 6,200.",
                    reasoning:
                      "Subtract thousands from thousands and hundreds from hundreds.",
                    marks: "B1",
                  },
                ],
                "6,200",
              ),
              q(
                "g6xa-sub-2",
                "standard",
                2,
                "A county had 4,750,000 litres of water in storage and distributed 1,864,275 litres. How many litres remain?",
                { type: "numeric", value: 2885725, unit: "L" },
                [
                  {
                    kind: "principle",
                    title: "Subtraction",
                    statement:
                      "The remaining amount is the starting quantity minus the amount removed.",
                  },
                  {
                    kind: "property",
                    title: "Regrouping",
                    statement:
                      "A unit in a higher place can be exchanged for ten units in the next lower place.",
                  },
                ],
                [
                  {
                    working:
                      "Set out 4,750,000 - 1,864,275 in aligned columns and regroup across zeroes.",
                    reasoning:
                      "Regrouping supplies enough units in columns where the top digit is smaller.",
                    marks: "M1",
                  },
                  {
                    working: "4,750,000 - 1,864,275 = 2,885,725 L.",
                    reasoning:
                      "Subtracting the distributed water gives the amount still stored.",
                    marks: "A1",
                  },
                ],
                "2,885,725 L remain",
              ),
              q(
                "g6xa-sub-3",
                "standard",
                2,
                "Find 6,003,020 - 2,758,496.",
                {
                  type: "mcq",
                  options: ["3,244,524", "3,354,624", "4,755,476", "3,244,624"],
                  correctIndex: 0,
                },
                [
                  {
                    kind: "principle",
                    title: "Regrouping across zeroes",
                    statement:
                      "Borrow from the nearest non-zero place and pass the regrouped units across intervening zero places.",
                  },
                ],
                [
                  {
                    working:
                      "Align the place values and regroup from the millions and thousands places across the zeroes.",
                    reasoning:
                      "The smaller top digits in several columns require regrouping before subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "6,003,020 - 2,758,496 = 3,244,524.",
                    reasoning:
                      "Subtracting the aligned columns after regrouping gives the difference.",
                    marks: "A1",
                  },
                ],
                "3,244,524",
                [
                  "The other options contain likely borrow or subtraction errors.",
                ],
              ),
              q(
                "g6xa-sub-4",
                "advanced",
                3,
                "A county's target was 8,000,000 tree seedlings. It has distributed 3,647,825 seedlings. How many more seedlings must it distribute to meet the target? Check by addition.",
                { type: "numeric", value: 4352175, unit: "seedlings" },
                [
                  {
                    kind: "principle",
                    title: "Difference",
                    statement:
                      "The amount needed to reach a target is the target minus the amount already distributed.",
                  },
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Adding the difference to the amount already distributed should give the target.",
                  },
                ],
                [
                  {
                    working: "8,000,000 - 3,647,825 = 4,352,175.",
                    reasoning:
                      "Subtract the amount already distributed from the target to find the shortfall.",
                    marks: "M1",
                  },
                  {
                    working: "3,647,825 + 4,352,175 = 8,000,000.",
                    reasoning:
                      "Addition checks that the shortfall and completed amount reach the target.",
                    marks: "M1",
                  },
                  {
                    working:
                      "The county must distribute 4,352,175 more seedlings.",
                    reasoning:
                      "The checked difference is the amount still needed to meet the target.",
                    marks: "A1",
                  },
                ],
                "4,352,175 seedlings",
              ),
            ],
          },
        ],
      },
      {
        slug: "inequalities",
        title: "Inequalities",
        description:
          "Represent comparisons with inequality symbols and solve simple one-step inequalities using whole numbers.",
        concepts: [
          {
            slug: "form-inequalities-from-statements",
            title: "Form inequalities from statements",
            summary:
              "Translate simple verbal comparisons into inequalities using an unknown and the correct comparison symbol.",
            lesson: {
              objectives: [
                "Use > and < to compare quantities",
                "Represent an unknown quantity with a letter",
                "Translate a simple verbal comparison into an inequality and test values",
              ],
              explanation: [
                "An inequality describes a comparison that may be true for more than one value. The symbol > means greater than and < means less than; unlike an equals sign, it does not say the two quantities are the same.",
                "Choose a letter for the unknown quantity and translate each part of the statement in order. For example, 'a number increased by 3 is greater than 7' becomes x + 3 > 7.",
                "Test a value by substituting it into both sides. A value that makes the comparison true is a solution; a value that makes it false is not. For whole-number contexts, keep solutions to the stated whole-number domain.",
              ],
              keyFacts: [
                {
                  title: "Comparison signs",
                  statement:
                    ">$ means greater than and <$ means less than; the open side faces the greater quantity.",
                },
                {
                  title: "Unknowns",
                  statement:
                    "A letter such as x can represent the number being compared.",
                },
                {
                  title: "Testing",
                  statement:
                    "Substitute a proposed value into both sides to check whether it makes the inequality true.",
                },
              ],
              workedExample: {
                problem:
                  "Write as an inequality: 'A number n is less than 12.'",
                steps: [
                  "Let n represent the number.",
                  "'Is less than' is represented by <.",
                  "Write n < 12.",
                ],
                answer: "$n < 12$",
              },
              commonMistakes: [
                "Using = when the statement describes a comparison",
                "Reversing < and >",
                "Changing the order of the quantities without reversing the comparison sign",
              ],
              realLifeLink:
                "Inequalities can describe a spending limit, such as keeping a matatu fare budget below a stated amount.",
            },
            questions: [
              q(
                "g6xa-ineqform-1",
                "foundation",
                1,
                "Which symbol makes this statement true for every number shown: 9 ___ 5?",
                { type: "mcq", options: [">", "<", "=", "+"], correctIndex: 0 },
                inequalityPrinciple,
                [
                  {
                    working: "9 > 5.",
                    reasoning:
                      "Nine is greater than five, so the greater-than symbol is correct.",
                    marks: "B1",
                  },
                ],
                "$>$",
                [
                  "< reverses the comparison; = claims the different numbers are equal.",
                ],
              ),
              q(
                "g6xa-ineqform-2",
                "standard",
                2,
                "Let x be a whole number. Write an inequality for: 'x is at least 8.'",
                {
                  type: "text",
                  accepted: [
                    "x >= 8",
                    "x≥8",
                    "x is greater than or equal to 8",
                  ],
                },
                [
                  {
                    kind: "definition",
                    title: "At least",
                    statement:
                      "'At least 8' includes 8 and all greater values, represented by greater than or equal to 8.",
                  },
                  ...inequalityPrinciple,
                ],
                [
                  {
                    working: "Use x for the unknown whole number.",
                    reasoning:
                      "The letter represents the number being described.",
                    marks: "M1",
                  },
                  {
                    working: "'At least 8' means x ≥ 8.",
                    reasoning:
                      "The phrase includes 8 itself as well as greater values.",
                    marks: "A1",
                  },
                ],
                "$x \u2265 8$",
              ),
              q(
                "g6xa-ineqform-3",
                "standard",
                2,
                "A pupil has x exercise books and receives 4 more. The total is less than 15. Which inequality represents the situation?",
                {
                  type: "mcq",
                  options: [
                    "x + 4 < 15",
                    "x - 4 < 15",
                    "x + 4 > 15",
                    "4x < 15",
                  ],
                  correctIndex: 0,
                },
                inequalityPrinciple,
                [
                  {
                    working: "The new total is x + 4.",
                    reasoning:
                      "Receiving four more means add 4 to the starting number x.",
                    marks: "M1",
                  },
                  {
                    working: "The total is less than 15, so x + 4 < 15.",
                    reasoning: "The phrase 'less than' is represented by <.",
                    marks: "A1",
                  },
                ],
                "$x + 4 < 15$",
                [
                  "x - 4 subtracts instead of adding; > reverses 'less than'; 4x describes multiplication.",
                ],
              ),
              q(
                "g6xa-ineqform-4",
                "advanced",
                3,
                "A school van can carry at most 18 pupils. Let p be the number of pupils travelling. Write an inequality and state whether 19 pupils satisfy it.",
                {
                  type: "text",
                  accepted: [
                    "p <= 18; no",
                    "p≤18; no",
                    "p is at most 18; 19 does not satisfy it",
                    "p ≤ 18 and 19 is not a solution",
                  ],
                },
                [
                  {
                    kind: "definition",
                    title: "At most",
                    statement:
                      "'At most 18' means 18 or any smaller number, represented by less than or equal to 18.",
                  },
                  ...inequalityPrinciple,
                ],
                [
                  {
                    working:
                      "Let p represent the number of pupils; at most 18 gives p ≤ 18.",
                    reasoning:
                      "At most includes the limit itself and all values below it.",
                    marks: "M1",
                  },
                  {
                    working: "Substitute 19: 19 ≤ 18 is false.",
                    reasoning:
                      "Testing the proposed value shows it exceeds the van's capacity.",
                    marks: "M1",
                  },
                  {
                    working:
                      "The inequality is p ≤ 18; 19 pupils do not satisfy it.",
                    reasoning:
                      "The symbol and test state both the model and the result clearly.",
                    marks: "A1",
                  },
                ],
                "$p \u2264 18$; 19 pupils do not satisfy it.",
              ),
            ],
          },
          {
            slug: "solve-one-step-inequalities-with-whole-numbers",
            title: "Solve one-step inequalities with whole numbers",
            summary:
              "Use inverse operations to find whole-number values that make simple addition or subtraction inequalities true.",
            lesson: {
              objectives: [
                "Solve one-step inequalities by undoing addition or subtraction",
                "List whole-number solutions in a stated range",
                "Check a solution by substitution",
              ],
              explanation: [
                "Solve a one-step inequality by undoing the operation applied to the unknown. If 3 is added to x, subtract 3 from both sides to find which values of x satisfy the comparison.",
                "For these simple whole-number inequalities, adding or subtracting the same number on both sides keeps the direction of the comparison the same. After isolating the unknown, identify the whole-number values allowed by the result.",
                "Check the boundary by substitution. For x + 3 > 7, x = 4 gives equality and is not a solution, while x = 5 makes the left side greater than 7 and is a solution.",
              ],
              keyFacts: [
                {
                  title: "Inverse operations",
                  statement:
                    "Undo addition by subtracting the same amount from both sides; undo subtraction by adding it to both sides.",
                },
                {
                  title: "Direction",
                  statement:
                    "Adding or subtracting the same number on both sides keeps the inequality direction unchanged.",
                },
                {
                  title: "Whole-number solutions",
                  statement:
                    "List only values from the stated domain that make the original inequality true.",
                },
              ],
              workedExample: {
                problem: "Solve x + 3 > 7 for whole numbers x.",
                steps: [
                  "Subtract 3 from both sides: x + 3 - 3 > 7 - 3.",
                  "So x > 4.",
                  "The whole-number solutions begin 5, 6, 7, ...; 4 is not included because it gives equality.",
                ],
                answer: "$x > 4$; whole-number solutions are 5, 6, 7, ...",
              },
              commonMistakes: [
                "Adding instead of subtracting to undo addition",
                "Reversing the inequality direction after adding or subtracting the same number",
                "Including the boundary value when the sign is strict, such as > or <",
              ],
              realLifeLink:
                "A pupil can use a one-step inequality to find how many additional items fit under a spending or capacity limit.",
            },
            questions: [
              q(
                "g6xasolve-1",
                "foundation",
                1,
                "Solve x + 2 > 6. What is the smallest whole-number solution?",
                { type: "numeric", value: 5 },
                [
                  ...inequalityPrinciple,
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Subtract the same number from both sides to undo addition without changing the inequality direction.",
                  },
                ],
                [
                  {
                    working:
                      "x + 2 > 6 gives x > 4; the smallest whole number greater than 4 is 5.",
                    reasoning:
                      "Subtract 2 from both sides and choose the first whole number satisfying the strict comparison.",
                    marks: "B1",
                  },
                ],
                "5",
              ),
              q(
                "g6xasolve-2",
                "standard",
                2,
                "Solve x - 5 < 9 for whole numbers x. State the greatest whole-number solution.",
                { type: "numeric", value: 13 },
                [
                  ...inequalityPrinciple,
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Add the same number to both sides to undo subtraction, keeping the inequality direction unchanged.",
                  },
                ],
                [
                  {
                    working: "Add 5 to both sides: x < 14.",
                    reasoning:
                      "Adding 5 undoes the subtraction of 5 and preserves the less-than direction.",
                    marks: "M1",
                  },
                  {
                    working: "The greatest whole number less than 14 is 13.",
                    reasoning:
                      "14 is excluded by the strict < sign, so the greatest whole-number solution is 13.",
                    marks: "A1",
                  },
                ],
                "13",
              ),
              q(
                "g6xasolve-3",
                "standard",
                2,
                "Solve x + 4 ≤ 10 for whole numbers x. Which set lists all the solutions?",
                {
                  type: "mcq",
                  options: [
                    "0, 1, 2, 3, 4, 5, 6",
                    "0, 1, 2, 3, 4, 5",
                    "6, 7, 8, ...",
                    "All whole numbers greater than 6",
                  ],
                  correctIndex: 0,
                },
                [
                  ...inequalityPrinciple,
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Subtract the same number from both sides to isolate the unknown in an addition inequality.",
                  },
                ],
                [
                  {
                    working: "Subtract 4 from both sides: x ≤ 6.",
                    reasoning:
                      "Subtracting 4 undoes the addition and keeps the inequality direction.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Whole-number solutions are 0, 1, 2, 3, 4, 5 and 6.",
                    reasoning:
                      "The ≤ sign includes 6 and all smaller non-negative whole numbers.",
                    marks: "A1",
                  },
                ],
                "$x \u2264 6$: 0, 1, 2, 3, 4, 5, 6",
                [
                  "The second set wrongly excludes 6; the remaining options give values that are too large.",
                ],
              ),
              q(
                "g6xasolve-4",
                "advanced",
                3,
                "A pupil has KSh 200 and spends KSh 35 on a notebook. Each pen costs KSh 15. Let n be the number of pens. Form and solve an inequality to find the greatest number of pens the pupil can buy.",
                { type: "numeric", value: 11, unit: "pens" },
                [
                  {
                    kind: "principle",
                    title: "Budget limit",
                    statement:
                      "Total spending must be less than or equal to the available amount.",
                  },
                  ...inequalityPrinciple,
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Subtract or add the same amount on both sides to isolate the unknown while preserving the inequality direction.",
                  },
                ],
                [
                  {
                    working: "35 + 15n ≤ 200.",
                    reasoning:
                      "The notebook costs KSh 35 and n pens cost KSh 15 each; the total cannot exceed KSh 200.",
                    marks: "M1",
                  },
                  {
                    working: "15n ≤ 165, so n ≤ 11.",
                    reasoning:
                      "Subtract 35, then divide the whole-number amounts by 15 to find the upper bound.",
                    marks: "M1",
                  },
                  {
                    working:
                      "The greatest number of pens is 11; KSh 35 + 11 × KSh 15 = KSh 200.",
                    reasoning:
                      "Eleven pens use the full budget, while 12 pens would exceed it.",
                    marks: "A1",
                  },
                ],
                "11 pens",
              ),
            ],
          },
        ],
      },
    ],
  },
};
