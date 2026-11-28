import type { QuestionSeed, StrandSeed } from "../../types.ts";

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

const placePrinciples: Principle[] = [
  {
    kind: "definition",
    title: "Place value",
    statement:
      "A digit's value depends on its position; each place to the left is ten times the place to its right.",
  },
];
const operationPrinciples: Principle[] = [
  {
    kind: "law",
    title: "Place-value multiplication",
    statement:
      "Multiply by each place-value part of the multiplier, then add the partial products.",
  },
];

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "whole-numbers-to-millions",
      title: "Whole numbers to millions",
      description:
        "Read, write, compare, order and round whole numbers up to millions using place value.",
      concepts: [
        {
          slug: "read-compare-and-round-large-numbers",
          title: "Read, compare and round large numbers",
          summary:
            "Use place-value positions to interpret numbers up to millions, compare them and round to a stated place.",
          lesson: {
            objectives: [
              "Read and write whole numbers up to millions",
              "Identify the value of a digit",
              "Compare and order whole numbers using place value",
              "Round whole numbers to a stated place",
            ],
            explanation: [
              "A whole number is arranged in groups of three digits: ones, thousands and millions. Commas help us read the groups, but they do not change the value.",
              "To compare two numbers, start at the greatest place value and move right until the digits differ. The number with the greater digit in that place is greater.",
              "To round, look at the digit immediately to the right of the place named. A digit from 5 to 9 rounds up; a digit from 0 to 4 leaves the named digit unchanged. Replace the digits to its right with zeros.",
            ],
            keyFacts: [
              {
                title: "Place-value groups",
                statement:
                  "The groups are millions, thousands and ones; each place is ten times the place to its right.",
              },
              {
                title: "Rounding rule",
                statement:
                  "5, 6, 7, 8 or 9 rounds the named place up; 0, 1, 2, 3 or 4 leaves it unchanged.",
              },
            ],
            workedExample: {
              problem: "Round 6,485,700 to the nearest 10,000",
              steps: [
                "The ten-thousands digit is 8.",
                "The digit immediately to its right, in the thousands place, is 5.",
                "Increase 8 to 9 and change the digits to its right to zeros.",
              ],
              answer: "6,490,000",
            },
            commonMistakes: [
              "Reading groups of digits without saying the group name, such as thousands",
              "Rounding the wrong digit instead of checking the place immediately to its right",
            ],
            realLifeLink:
              "Large numbers describe populations, distances and harvest totals across counties in Kenya.",
          },
          questions: [
            q(
              "g6-num-whole-1",
              "foundation",
              1,
              "In 4,306,215, what is the value of the digit 3?",
              {
                type: "mcq",
                options: ["3,000", "30,000", "300,000", "3,000,000"],
                correctIndex: 2,
              },
              placePrinciples,
              [
                {
                  working: "The digit 3 is in the hundred-thousands place.",
                  reasoning:
                    "The place position, not the digit alone, determines its value.",
                  marks: "B1",
                },
              ],
              "300,000",
              [
                "3,000,000 treats the 3 as millions; 30,000 treats it as ten-thousands.",
              ],
            ),
            q(
              "g6-num-whole-2",
              "standard",
              2,
              "Write this number in figures: five million, seven hundred and twenty-nine thousand, eighty-four.",
              { type: "numeric", value: 5729084 },
              placePrinciples,
              [
                {
                  working:
                    "Millions group: 5; thousands group: 729; ones group: 084.",
                  reasoning:
                    "Each group must keep its three place positions, including the zero tens.",
                  marks: "M1",
                },
                {
                  working: "5,729,084",
                  reasoning:
                    "Combining the groups in order gives the required numeral.",
                  marks: "A1",
                },
              ],
              "5,729,084",
            ),
            q(
              "g6-num-whole-3",
              "standard",
              2,
              "Choose the correct comparison: 6,405,321 ___ 6,450,231.",
              {
                type: "mcq",
                options: [">", "<", "=", "Cannot be compared"],
                correctIndex: 1,
              },
              placePrinciples,
              [
                {
                  working:
                    "Both numbers have 6 millions and 4 hundred-thousands; compare the ten-thousands digits: 0 and 5.",
                  reasoning:
                    "The first differing digit decides the comparison.",
                  marks: "M1",
                },
                {
                  working: "6,405,321 < 6,450,231",
                  reasoning: "0 is less than 5 in the ten-thousands place.",
                  marks: "A1",
                },
              ],
              "<",
              [
                "Comparing later digits before the first differing place leads to an incorrect sign.",
              ],
            ),
            q(
              "g6-num-whole-4",
              "advanced",
              3,
              "A county records 6,485,700 visitors. Round this number to the nearest 10,000.",
              { type: "numeric", value: 6490000, unit: "visitors" },
              placePrinciples,
              [
                {
                  working:
                    "The ten-thousands digit is 8; the thousands digit is 5.",
                  reasoning:
                    "The digit to the right of the rounding place determines whether to round up.",
                  marks: "M1",
                },
                {
                  working:
                    "Increase 8 to 9 and replace the following digits by zeros.",
                  reasoning:
                    "A following digit of 5 requires rounding the named place up.",
                  marks: "M1",
                },
                {
                  working: "6,490,000 visitors",
                  reasoning:
                    "This is the rounded number to the nearest 10,000.",
                  marks: "A1",
                },
              ],
              "6,490,000 visitors",
              ["6,480,000 results from treating 5 as a round-down digit."],
            ),
          ],
        },
      ],
    },
    {
      slug: "multiplication",
      title: "Multiplication",
      description:
        "Multiply whole numbers using place value and apply multiplication to practical situations.",
      concepts: [
        {
          slug: "multiply-whole-numbers-efficiently",
          title: "Multiply whole numbers",
          summary:
            "Use place-value partitioning and written multiplication to solve whole-number products and everyday problems.",
          lesson: {
            objectives: [
              "Multiply a three- or four-digit number by a two-digit number",
              "Use partial products to explain a written method",
              "Apply multiplication to equal groups in a Kenyan context",
            ],
            explanation: [
              "Multiplication finds the total in equal groups. For example, 24 groups of 6 can be found as 20 groups of 6 plus 4 groups of 6.",
              "For a two-digit multiplier, partition it into tens and ones. Multiply by each part, keeping place value clear, then add the partial products.",
              "Estimate first to check whether the product is reasonable. A zero in a partial product may be essential because it represents tens or hundreds.",
            ],
            keyFacts: [
              {
                title: "Distributive property",
                statement: "$a \u00d7 (b + c) = (a \u00d7 b) + (a \u00d7 c)$",
              },
              {
                title: "Product estimate",
                statement:
                  "Round factors to convenient numbers to check the size of a product.",
              },
            ],
            workedExample: {
              problem: "Find 1,248 \u00d7 35",
              steps: [
                "Partition 35 as 30 + 5.",
                "1,248 \u00d7 30 = 37,440.",
                "1,248 \u00d7 5 = 6,240.",
                "37,440 + 6,240 = 43,680.",
              ],
              answer: "43,680",
            },
            commonMistakes: [
              "Forgetting the zero in the tens partial product",
              "Adding partial products incorrectly or losing a carry digit",
            ],
            realLifeLink:
              "A school can use multiplication to find the number of books in equal cartons delivered to classrooms.",
          },
          questions: [
            q(
              "g6-num-mult-1",
              "foundation",
              1,
              "A tray has 24 mandazi. How many mandazi are on 6 such trays?",
              { type: "numeric", value: 144, unit: "mandazi" },
              [
                {
                  kind: "principle",
                  title: "Equal groups",
                  statement:
                    "The total in equal groups is the number in one group multiplied by the number of groups.",
                },
              ],
              [
                {
                  working: "24 \u00d7 6 = 144",
                  reasoning:
                    "Six equal trays contain six groups of 24 mandazi.",
                  marks: "B1",
                },
              ],
              "144 mandazi",
            ),
            q(
              "g6-num-mult-2",
              "standard",
              2,
              "Work out 306 \u00d7 24.",
              {
                type: "mcq",
                options: ["7,344", "7,224", "734", "73,440"],
                correctIndex: 0,
              },
              operationPrinciples,
              [
                {
                  working: "306 \u00d7 20 = 6,120 and 306 \u00d7 4 = 1,224.",
                  reasoning:
                    "Partition 24 into 20 and 4 to retain the place value of each partial product.",
                  marks: "M1",
                },
                {
                  working: "6,120 + 1,224 = 7,344",
                  reasoning:
                    "Adding the partial products gives the complete product.",
                  marks: "A1",
                },
              ],
              "7,344",
              [
                "7,224 may result from a regrouping error; 734 omits place value.",
              ],
            ),
            q(
              "g6-num-mult-3",
              "standard",
              2,
              "A dairy packs 1,248 packets of milk each day for 35 days. How many packets does it pack altogether?",
              { type: "numeric", value: 43680, unit: "packets" },
              operationPrinciples,
              [
                {
                  working: "1,248 \u00d7 30 = 37,440; 1,248 \u00d7 5 = 6,240.",
                  reasoning:
                    "Thirty-five days are 30 days and 5 days, so calculate both equal-group totals.",
                  marks: "M1",
                },
                {
                  working: "37,440 + 6,240 = 43,680",
                  reasoning:
                    "The sum combines the packets packed in both periods.",
                  marks: "A1",
                },
              ],
              "43,680 packets",
            ),
            q(
              "g6-num-mult-4",
              "advanced",
              3,
              "A farmer fills 36 crates with 24 oranges each. How many oranges are there, and how many remain if 5 oranges are found spoiled? Give the number fit for sale.",
              { type: "numeric", value: 859, unit: "oranges" },
              operationPrinciples,
              [
                {
                  working:
                    "36 \u00d7 24 = 36 \u00d7 20 + 36 \u00d7 4 = 720 + 144 = 864.",
                  reasoning:
                    "The crates contain equal groups, so multiplication gives the total before removing spoiled fruit.",
                  marks: "M1",
                },
                {
                  working: "864 - 5 = 859",
                  reasoning:
                    "Subtract the 5 spoiled oranges from the total to find those fit for sale.",
                  marks: "M1",
                },
                {
                  working: "859 oranges",
                  reasoning:
                    "The requested quantity is the saleable fruit, not the original total.",
                  marks: "A1",
                },
              ],
              "859 oranges",
            ),
          ],
        },
      ],
    },
    {
      slug: "division",
      title: "Division",
      description:
        "Divide whole numbers by one- and two-digit divisors and interpret quotients and remainders.",
      concepts: [
        {
          slug: "divide-and-interpret-remainders",
          title: "Divide whole numbers and interpret remainders",
          summary:
            "Use multiplication facts and place value to divide, check a quotient and make sense of a remainder.",
          lesson: {
            objectives: [
              "Divide whole numbers by one- and two-digit numbers",
              "Check division using multiplication",
              "Explain what a remainder means in a practical situation",
            ],
            explanation: [
              "Division shares a quantity equally or counts how many equal groups can be made. A written method follows place value from left to right.",
              "The quotient tells how many are in each share or how many full groups fit. A remainder is what is left and must be interpreted using the question.",
              "Check a division by multiplying the quotient by the divisor and adding the remainder. The result should equal the original dividend.",
            ],
            keyFacts: [
              {
                title: "Division check",
                statement:
                  "Dividend = divisor \u00d7 quotient + remainder, with remainder less than divisor.",
              },
              {
                title: "Exact division",
                statement:
                  "If the remainder is zero, the divisor is a factor of the dividend.",
              },
            ],
            workedExample: {
              problem: "Share 3,276 seedlings equally among 12 groups",
              steps: [
                "12 goes into 32 hundreds two times; remainder 8 hundreds.",
                "Bring down 7: 87 tens divide into 12 seven times; remainder 3 tens.",
                "Bring down 6: 36 ones divide into 12 three times.",
                "Check: 273 \u00d7 12 = 3,276.",
              ],
              answer: "273 seedlings per group",
            },
            commonMistakes: [
              "Leaving out a zero in the quotient when a place has no groups",
              "Treating the remainder as a decimal or a whole extra group without checking the context",
            ],
            realLifeLink:
              "Division helps share seedlings, water containers or food portions equally among groups.",
          },
          questions: [
            q(
              "g6-num-div-1",
              "foundation",
              1,
              "Share 84 mangoes equally among 7 pupils. How many mangoes does each pupil receive?",
              { type: "numeric", value: 12, unit: "mangoes" },
              [
                {
                  kind: "principle",
                  title: "Equal sharing",
                  statement:
                    "To share equally, divide the total quantity by the number of shares.",
                },
              ],
              [
                {
                  working: "84 \u00f7 7 = 12",
                  reasoning: "Seven equal shares of 12 use all 84 mangoes.",
                  marks: "B1",
                },
              ],
              "12 mangoes each",
            ),
            q(
              "g6-num-div-2",
              "standard",
              2,
              "Work out 1,248 \u00f7 6.",
              {
                type: "mcq",
                options: ["208", "28", "218", "200 remainder 8"],
                correctIndex: 0,
              },
              [
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "Division can be checked by multiplying the quotient by the divisor.",
                },
              ],
              [
                {
                  working: "1,248 \u00f7 6 = 200 + 8",
                  reasoning:
                    "1,200 divides into 200 groups of 6 and 48 divides into 8 groups of 6.",
                  marks: "M1",
                },
                {
                  working: "200 + 8 = 208",
                  reasoning:
                    "The partial quotients combine to give the complete quotient.",
                  marks: "A1",
                },
              ],
              "208",
              [
                "28 loses the hundreds place; 200 remainder 8 fails because 48 is also divisible by 6.",
              ],
            ),
            q(
              "g6-num-div-3",
              "standard",
              2,
              "A nursery has 3,276 seedlings to share equally among 12 school gardens. How many seedlings go to each garden?",
              { type: "numeric", value: 273, unit: "seedlings" },
              [
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "Multiplying divisor by quotient and adding remainder checks a division.",
                },
              ],
              [
                {
                  working: "3,276 \u00f7 12 = 273",
                  reasoning: "The total is split into 12 equal groups.",
                  marks: "M1",
                },
                {
                  working: "273 \u00d7 12 = 3,276",
                  reasoning:
                    "The multiplication check confirms the quotient is exact.",
                  marks: "A1",
                },
              ],
              "273 seedlings per garden",
            ),
            q(
              "g6-num-div-4",
              "advanced",
              3,
              "A school has 2,640 exercise books. Each class needs a bundle of 24 books. How many complete class bundles can be made?",
              { type: "numeric", value: 110, unit: "bundles" },
              [
                {
                  kind: "principle",
                  title: "Quotient as number of groups",
                  statement:
                    "The number of equal groups is the total quantity divided by the size of each group.",
                },
                {
                  kind: "law",
                  title: "Inverse operations",
                  statement:
                    "Divisor multiplied by quotient gives the dividend when division is exact.",
                },
              ],
              [
                {
                  working: "2,640 \u00f7 24 = 110",
                  reasoning:
                    "Divide the total books by 24 books in each bundle.",
                  marks: "M1",
                },
                {
                  working: "24 \u00d7 100 = 2,400; 24 \u00d7 10 = 240.",
                  reasoning:
                    "These partial products show 110 bundles account for all the books.",
                  marks: "M1",
                },
                {
                  working: "2,400 + 240 = 2,640, so 110 complete bundles",
                  reasoning:
                    "The check gives the original number exactly, with no books left over.",
                  marks: "A1",
                },
              ],
              "110 complete bundles",
            ),
          ],
        },
      ],
    },
    {
      slug: "fractions",
      title: "Fractions",
      description:
        "Recognise equivalent fractions and calculate with fractions in simple practical contexts.",
      concepts: [
        {
          slug: "equivalent-fractions-and-addition",
          title: "Equivalent fractions and addition",
          summary:
            "Rename fractions using common denominators before adding or subtracting, then simplify where possible.",
          lesson: {
            objectives: [
              "Generate an equivalent fraction",
              "Add or subtract fractions with like and unlike denominators",
              "Simplify a fraction and interpret a mixed-number result",
            ],
            explanation: [
              "A fraction names equal parts of a whole. The denominator tells the number of equal parts and the numerator tells how many parts are considered.",
              "Fractions can be added or subtracted when the parts are the same size. For unlike denominators, use a common denominator and multiply the numerator and denominator by the same number.",
              "Simplify by dividing numerator and denominator by a common factor. If the numerator is larger than the denominator, the result may be written as a mixed number.",
            ],
            keyFacts: [
              {
                title: "Equivalent fractions",
                statement:
                  "$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$ for $k \\neq 0$",
              },
              {
                title: "Adding like fractions",
                statement: "$\\frac{a}{n} + \\frac{b}{n} = \\frac{a+b}{n}$",
              },
            ],
            workedExample: {
              problem: "Work out $\\frac{3}{4} + \\frac{5}{6}$",
              steps: [
                "The LCM of 4 and 6 is 12.",
                "$\\frac{3}{4}=\\frac{9}{12}$ and $\\frac{5}{6}=\\frac{10}{12}$.",
                "$\\frac{9}{12}+\\frac{10}{12}=\\frac{19}{12}$.",
                "$\\frac{19}{12}=1\\frac{7}{12}$.",
              ],
              answer: "$1\\frac{7}{12}$",
            },
            commonMistakes: [
              "Adding denominators as well as numerators",
              "Multiplying only the denominator when making an equivalent fraction",
            ],
            realLifeLink:
              "Fraction calculations help a farmer combine portions of a shamba planted with different crops.",
          },
          questions: [
            q(
              "g6-num-frac-1",
              "foundation",
              1,
              "Which fraction is equivalent to $\\frac{2}{3}$ with denominator 12?",
              {
                type: "mcq",
                options: [
                  "$\\frac{8}{12}$",
                  "$\\frac{6}{12}$",
                  "$\\frac{2}{12}$",
                  "$\\frac{10}{12}$",
                ],
                correctIndex: 0,
              },
              [
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Multiplying numerator and denominator by the same non-zero number preserves a fraction's value.",
                },
              ],
              [
                {
                  working: "$\\frac{2}{3} \\times \\frac{4}{4}=\\frac{8}{12}$",
                  reasoning:
                    "The denominator is multiplied by 4, so the numerator must also be multiplied by 4.",
                  marks: "B1",
                },
              ],
              "$\\frac{8}{12}$",
              [
                "$\\frac{6}{12}$ is one half and $\\frac{2}{12}$ changes only the denominator.",
              ],
            ),
            q(
              "g6-num-frac-2",
              "standard",
              2,
              "Amina walks $\\frac{3}{8}$ of a trail in the morning and $\\frac{3}{8}$ in the afternoon. What fraction of the trail does she walk altogether? Give the simplest fraction.",
              {
                type: "text",
                accepted: ["3/4", "three quarters", "3/4 of the trail"],
              },
              [
                {
                  kind: "principle",
                  title: "Adding like fractions",
                  statement:
                    "When denominators are equal, add the numerators and keep the common denominator.",
                },
                {
                  kind: "property",
                  title: "Simplifying",
                  statement:
                    "Divide numerator and denominator by the same common factor to write a fraction in simplest form.",
                },
              ],
              [
                {
                  working: "$\\frac{3}{8}+\\frac{3}{8}=\\frac{6}{8}$",
                  reasoning:
                    "Both fractions count eighths, so only the number of eighths is added.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{6}{8}=\\frac{3}{4}$",
                  reasoning:
                    "Dividing both terms by 2 gives the simplest equivalent fraction.",
                  marks: "A1",
                },
              ],
              "$\\frac{3}{4}$ of the trail",
            ),
            q(
              "g6-num-frac-3",
              "standard",
              2,
              "Work out $\\frac{5}{6}-\\frac{1}{4}$.",
              {
                type: "mcq",
                options: [
                  "$\\frac{1}{2}$",
                  "$\\frac{4}{2}$",
                  "$\\frac{4}{10}$",
                  "$\\frac{7}{12}$",
                ],
                correctIndex: 3,
              },
              [
                {
                  kind: "principle",
                  title: "Common denominator",
                  statement:
                    "Subtract fractions only after renaming them with a common denominator.",
                },
              ],
              [
                {
                  working:
                    "$\\frac{5}{6}=\\frac{10}{12}$ and $\\frac{1}{4}=\\frac{3}{12}$",
                  reasoning:
                    "The LCM of 6 and 4 is 12, so both fractions are renamed as twelfths.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{10}{12}-\\frac{3}{12}=\\frac{7}{12}$",
                  reasoning:
                    "Subtract the numerators and retain the common denominator.",
                  marks: "A1",
                },
              ],
              "$\\frac{7}{12}$",
              [
                "$\\frac{4}{10}$ comes from subtracting both numerators and denominators.",
              ],
            ),
            q(
              "g6-num-frac-4",
              "advanced",
              3,
              "A container has $3\\frac{1}{4}$ L of water. The family uses $1\\frac{5}{8}$ L. What volume of water remains?",
              { type: "numeric", value: 1.625, unit: "L" },
              [
                {
                  kind: "principle",
                  title: "Mixed-number subtraction",
                  statement:
                    "Rename mixed numbers as fractions with a common denominator before subtracting.",
                },
                {
                  kind: "property",
                  title: "Equivalent fractions",
                  statement:
                    "Equivalent fractions are formed by multiplying numerator and denominator by the same non-zero number.",
                },
              ],
              [
                {
                  working:
                    "$3\\frac{1}{4}=\\frac{13}{4}=\\frac{26}{8}$ and $1\\frac{5}{8}=\\frac{13}{8}$",
                  reasoning:
                    "Write both amounts in eighths so the parts being subtracted are equal in size.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{26}{8}-\\frac{13}{8}=\\frac{13}{8}$",
                  reasoning:
                    "Subtract the numerators while retaining eighths as the unit fraction.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{13}{8}=1\\frac{5}{8}$",
                  reasoning:
                    "Convert the improper fraction to a mixed number to state the remaining tank amount.",
                  marks: "A1",
                },
              ],
              "$1\\frac{5}{8}$ L",
            ),
          ],
        },
      ],
    },
    {
      slug: "decimals",
      title: "Decimals",
      description:
        "Use decimal place value to compare and calculate decimal numbers, including money and measurement.",
      concepts: [
        {
          slug: "decimal-place-value-and-operations",
          title: "Decimal place value and operations",
          summary:
            "Align decimal points and use place value when multiplying, adding or subtracting decimals.",
          lesson: {
            objectives: [
              "Identify tenths and hundredths in decimal numbers",
              "Add and subtract decimals accurately",
              "Multiply a decimal by a whole number in context",
            ],
            explanation: [
              "Digits after a decimal point represent tenths, hundredths and thousandths. Aligning decimal points keeps units of equal size in the same column.",
              "When multiplying a decimal by 10, each digit moves one place to the left in value. Multiplying by a whole number can also be done with partial products.",
              "Money is commonly written to two decimal places when cents are included. Estimate the answer before calculating to check its size.",
            ],
            keyFacts: [
              {
                title: "Decimal places",
                statement:
                  "The first digit after the point is tenths; the second is hundredths.",
              },
              {
                title: "Multiplying by 10",
                statement:
                  "Multiplying a number by 10 makes each digit ten times its former value.",
              },
            ],
            workedExample: {
              problem:
                "A notebook costs KSh 8.35 and a pen costs KSh 2.78. Find their total cost.",
              steps: [
                "Align decimal points.",
                "Add hundredths: 5 + 8 = 13 hundredths; write 3 and carry 1 tenth.",
                "Add tenths and whole shillings with the carry.",
                "KSh 8.35 + KSh 2.78 = KSh 11.13.",
              ],
              answer: "KSh 11.13",
            },
            commonMistakes: [
              "Adding digits without lining up decimal points",
              "Leaving a decimal point in the wrong place after multiplication",
            ],
            realLifeLink:
              "Decimal operations are used when checking market prices, mobile-money receipts and measurements.",
          },
          questions: [
            q(
              "g6-num-dec-1",
              "foundation",
              1,
              "What is $5.6 \\times 10$?",
              {
                type: "mcq",
                options: ["56", "5.60", "0.56", "560"],
                correctIndex: 0,
              },
              [
                {
                  kind: "law",
                  title: "Multiplying by ten",
                  statement:
                    "Multiplication by 10 makes each digit ten times its former value.",
                },
              ],
              [
                {
                  working: "$5.6 \\times 10=56$",
                  reasoning:
                    "The 5 ones become 5 tens and the 6 tenths become 6 ones.",
                  marks: "B1",
                },
              ],
              "56",
              ["5.60 is unchanged; 0.56 is the result of dividing by 10."],
            ),
            q(
              "g6-num-dec-2",
              "standard",
              2,
              "Work out 4.75 + 2.6.",
              { type: "numeric", value: 7.35 },
              [
                {
                  kind: "convention",
                  title: "Aligning decimals",
                  statement:
                    "Align decimal points so tenths, hundredths and ones are added in matching place-value columns.",
                },
              ],
              [
                {
                  working: "Write 2.6 as 2.60.",
                  reasoning:
                    "A zero in the hundredths place does not change the value and makes place alignment clear.",
                  marks: "M1",
                },
                {
                  working: "4.75 + 2.60 = 7.35",
                  reasoning:
                    "Add each place-value column, regrouping where necessary.",
                  marks: "A1",
                },
              ],
              "7.35",
            ),
            q(
              "g6-num-dec-3",
              "standard",
              2,
              "A shopkeeper has 8.35 kg of beans and sells 2.78 kg. How many kilograms remain?",
              { type: "numeric", value: 5.57, unit: "kg" },
              [
                {
                  kind: "convention",
                  title: "Aligning decimals",
                  statement:
                    "Align decimal points before subtracting so like place values are in the same column.",
                },
              ],
              [
                {
                  working: "8.35 - 2.78",
                  reasoning:
                    "Both masses are expressed in kilograms and hundredths, so subtract in matching decimal columns.",
                  marks: "M1",
                },
                {
                  working: "8.35 - 2.78 = 5.57",
                  reasoning:
                    "Regroup across the tenths place to subtract the hundredths correctly.",
                  marks: "A1",
                },
              ],
              "5.57 kg",
              ["5.67 commonly results from failing to regroup correctly."],
            ),
            q(
              "g6-num-dec-4",
              "advanced",
              3,
              "Six exercise books cost KSh 4.25 each. What is the total cost?",
              { type: "numeric", value: 25.5, unit: "KSh" },
              [
                {
                  kind: "principle",
                  title: "Equal groups",
                  statement:
                    "The total cost of identical items is price per item multiplied by the number of items.",
                },
                {
                  kind: "convention",
                  title: "Money notation",
                  statement:
                    "A money amount is stated in shillings and cents, with two decimal places where needed.",
                },
              ],
              [
                {
                  working: "4.25 \u00d7 6 = (4 \u00d7 6) + (0.25 \u00d7 6)",
                  reasoning:
                    "Partitioning the price separates whole shillings from the fractional shilling amount.",
                  marks: "M1",
                },
                {
                  working: "24 + 1.50 = 25.50",
                  reasoning:
                    "Six quarters of a shilling make KSh 1.50, which is added to KSh 24.",
                  marks: "M1",
                },
                {
                  working: "KSh 25.50",
                  reasoning:
                    "The total price is stated to two decimal places as money.",
                  marks: "A1",
                },
              ],
              "KSh 25.50",
            ),
          ],
        },
      ],
    },
    {
      slug: "squares-and-square-roots",
      title: "Squares and square roots",
      description:
        "Find squares of whole numbers and square roots of perfect squares.",
      concepts: [
        {
          slug: "recognise-squares-and-square-roots",
          title: "Recognise squares and square roots",
          summary:
            "Connect a square number to equal rows and columns, then use inverse operations to find its square root.",
          lesson: {
            objectives: [
              "Find the square of a whole number",
              "Recognise common perfect squares",
              "Find the square root of a perfect square",
            ],
            explanation: [
              "Squaring a number means multiplying it by itself. Thus, $7^2=7 \\times 7=49$; it does not mean multiplying by 2.",
              "A square number can represent objects arranged in equal rows and columns. The number of rows equals the number in each row.",
              "The square root reverses squaring. Since $12 \\times 12=144$, the square root of 144 is 12.",
            ],
            keyFacts: [
              { title: "Square", statement: "$n^2=n \\times n$" },
              {
                title: "Square root",
                statement:
                  "$\\sqrt{n^2}=n$ for a non-negative whole number $n$.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{225}$",
              steps: [
                "Recall nearby squares: $14^2=196$ and $15^2=225$.",
                "Therefore, 225 is 15 multiplied by 15.",
                "So $\\sqrt{225}=15$.",
              ],
              answer: "15",
            },
            commonMistakes: [
              "Reading $9^2$ as 9 multiplied by 2 instead of 9 multiplied by 9",
              "Giving the square rather than the square root",
            ],
            realLifeLink:
              "Square numbers help plan a square vegetable bed using equal rows and columns of seedlings.",
          },
          questions: [
            q(
              "g6-num-sq-1",
              "foundation",
              1,
              "Find $7^2$.",
              { type: "numeric", value: 49 },
              [
                {
                  kind: "definition",
                  title: "Square",
                  statement:
                    "The square of a number is the number multiplied by itself.",
                },
              ],
              [
                {
                  working: "$7^2=7 \\times 7=49$",
                  reasoning: "The exponent 2 means two equal factors of 7.",
                  marks: "B1",
                },
              ],
              "49",
              ["14 is found by multiplying 7 by 2, not by squaring."],
            ),
            q(
              "g6-num-sq-2",
              "standard",
              2,
              "Which number is $9^2$?",
              {
                type: "mcq",
                options: ["18", "81", "27", "99"],
                correctIndex: 1,
              },
              [
                {
                  kind: "definition",
                  title: "Square",
                  statement:
                    "Squaring a number means multiplying it by itself.",
                },
              ],
              [
                {
                  working: "$9^2=9 \\times 9$",
                  reasoning: "The exponent 2 indicates two factors of 9.",
                  marks: "M1",
                },
                {
                  working: "$9 \\times 9=81$",
                  reasoning:
                    "The product of the two equal factors is the square number.",
                  marks: "A1",
                },
              ],
              "81",
              ["18 is 9 doubled; 27 is 9 cubed."],
            ),
            q(
              "g6-num-sq-3",
              "standard",
              2,
              "A square shamba bed has an area of 144 m$^2$. What is the length of one side?",
              { type: "numeric", value: 12, unit: "m" },
              [
                {
                  kind: "formula",
                  title: "Area of a square",
                  statement: "Area of a square = side \u00d7 side.",
                },
                {
                  kind: "law",
                  title: "Inverse operation",
                  statement:
                    "The square root reverses the operation of squaring.",
                },
              ],
              [
                {
                  working: "Side length $=\\sqrt{144}$",
                  reasoning:
                    "For a square, the side multiplied by itself gives its area.",
                  marks: "M1",
                },
                {
                  working: "$12 \\times 12=144$, so $\\sqrt{144}=12$.",
                  reasoning:
                    "Twelve is the non-negative whole number whose square is 144.",
                  marks: "A1",
                },
              ],
              "12 m",
            ),
            q(
              "g6-num-sq-4",
              "advanced",
              3,
              "A school lays 225 seedlings in a square arrangement with the same number of rows as seedlings in each row. How many seedlings are in each row?",
              { type: "numeric", value: 15, unit: "seedlings" },
              [
                {
                  kind: "principle",
                  title: "Square arrangement",
                  statement:
                    "A square arrangement with n rows and n items in each row has $n^2$ items.",
                },
                {
                  kind: "law",
                  title: "Square root",
                  statement:
                    "The square root of a perfect square gives the number multiplied by itself to make that square.",
                },
              ],
              [
                {
                  working: "Let the number in each row be $n$; then $n^2=225$.",
                  reasoning:
                    "The number of rows and the number in each row are equal, so their product is the total.",
                  marks: "M1",
                },
                {
                  working: "$\\sqrt{225}=15$ because $15 \\times 15=225$.",
                  reasoning:
                    "Taking the square root finds the equal number of rows and columns.",
                  marks: "M1",
                },
                {
                  working: "15 seedlings in each row",
                  reasoning:
                    "This is the positive whole-number side length of the arrangement.",
                  marks: "A1",
                },
              ],
              "15 seedlings in each row",
            ),
          ],
        },
      ],
    },
  ],
};
