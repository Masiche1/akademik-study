import type { QuestionSeed, StrandSeed } from "../../types.ts";

type Step = QuestionSeed["markscheme"]["steps"][number];
type Principle = QuestionSeed["markscheme"]["principles"][number];

const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const q = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles, steps, finalAnswer, examinerNotes },
});
const placeValue = principle(
  "principle",
  "Place value",
  "The value of a digit depends on its position; each place to the left is ten times the place to its right.",
);
const operations = principle(
  "law",
  "Place-value operations",
  "Line up digits in the same place-value columns; regroup when a column total reaches ten.",
);
const fractions = principle(
  "property",
  "Fraction parts",
  "A fraction names equal parts; the denominator tells the number of equal parts and the numerator counts the parts selected.",
);
const decimals = principle(
  "convention",
  "Decimal places",
  "In a decimal, the first digit after the decimal point shows tenths and the second shows hundredths.",
);

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "whole-numbers",
      title: "Whole numbers",
      description:
        "Read, write and interpret whole numbers using place value and expanded notation.",
      concepts: [
        {
          slug: "place-value-to-100000",
          title: "Place value up to 100,000",
          summary:
            "Read and partition numbers up to 100,000 by the value of each digit.",
          lesson: {
            objectives: [
              "Identify the place and value of a digit in a number up to 100,000",
              "Write a whole number in expanded form",
              "Compose a number from its place-value parts",
            ],
            explanation: [
              "Whole numbers are organised into ones, tens, hundreds, thousands, ten thousands and hundred thousands. Each place is ten times the place immediately to its right.",
              "A digit's value is the digit multiplied by the value of its place. In 64,281, the 6 represents 60,000, while the 6 in 6,428 would represent 6,000.",
              "Expanded form shows the sum of the non-zero place values. It makes the size of each part visible and helps learners check that a number has been read correctly.",
            ],
            keyFacts: [
              {
                title: "Place-value pattern",
                statement:
                  "10 ones $= 1$ ten; $10$ tens $= 1$ hundred; $10$ thousands $= 1$ ten thousand",
              },
              {
                title: "Expanded form",
                statement: "$36,205 = 30,000 + 6,000 + 200 + 5$",
              },
            ],
            workedExample: {
              problem:
                "Write 52,407 in expanded form and state the value of 2.",
              steps: [
                "Identify the places: 5 ten-thousands, 2 thousands, 4 hundreds, 0 tens and 7 ones.",
                "Add the non-zero values: $50,000 + 2,000 + 400 + 7$.",
                "The 2 is in the thousands place, so its value is 2,000.",
              ],
              answer: "$50,000 + 2,000 + 400 + 7$; value of 2 is 2,000",
            },
            commonMistakes: [
              "Writing the digit itself instead of its value, such as saying 2 instead of 2,000",
              "Leaving out a zero place in a number when composing it",
              "Adding a zero to a place value that already has its correct position",
            ],
            realLifeLink:
              "A school records the number of seedlings distributed to several shambas. Place value helps learners read and compare large totals accurately.",
          },
          questions: [
            q(
              "g4-num-pv-1",
              "foundation",
              1,
              "In 37,462, what is the value of the digit 7?",
              {
                type: "mcq",
                options: ["7", "70", "700", "7,000"],
                correctIndex: 3,
              },
              [placeValue],
              [
                {
                  working: "7 is in the thousands place.",
                  reasoning:
                    "A digit in the thousands column represents that many thousands.",
                  marks: "B1",
                },
              ],
              "7,000",
            ),
            q(
              "g4-num-pv-2",
              "standard",
              2,
              "Write 84,306 in expanded form.",
              {
                type: "text",
                accepted: [
                  "80,000 + 4,000 + 300 + 6",
                  "80 000 + 4 000 + 300 + 6",
                ],
              },
              [placeValue],
              [
                {
                  working: "$80,000 + 4,000 + 300 + 6$",
                  reasoning:
                    "The 0 tens contribute nothing, so only non-zero place values are included.",
                  marks: "M1",
                },
                {
                  working:
                    "All five place values are represented, including the 0 tens.",
                  reasoning:
                    "The zero tens do not change the sum, and the place positions stay correct.",
                  marks: "A1",
                },
              ],
              "$80,000 + 4,000 + 300 + 6$",
            ),
            q(
              "g4-num-pv-3",
              "standard",
              2,
              "A number has 6 ten-thousands, 2 thousands, 5 hundreds, 0 tens and 9 ones. Write the number.",
              { type: "numeric", value: 62509 },
              [placeValue],
              [
                {
                  working: "$60,000 + 2,000 + 500 + 9 = 62,509$",
                  reasoning:
                    "Each stated digit is placed in its named column, with zero holding the tens place.",
                  marks: "M1",
                },
                {
                  working: "62,509",
                  reasoning:
                    "The place-value parts combine to make the required whole number.",
                  marks: "A1",
                },
              ],
              "62,509",
            ),
            q(
              "g4-num-pv-4",
              "advanced",
              3,
              "A number has 8 in the ten-thousands place, 4 in the hundreds place and 6 in the ones place. The other digits are zero. What is the number, and what is the value of its 4?",
              {
                type: "text",
                accepted: ["80,406; 400", "80406; 400", "80 406; 400"],
              },
              [placeValue],
              [
                {
                  working:
                    "Place the digits: 8 ten-thousands, 0 thousands, 4 hundreds, 0 tens, 6 ones.",
                  reasoning:
                    "Zeroes are required to hold the empty thousands and tens positions.",
                  marks: "M1",
                },
                {
                  working: "Number $= 80,406$; value of 4 $= 400$.",
                  reasoning:
                    "The 4 is in the hundreds column, so it represents four hundreds.",
                  marks: "A1",
                },
                {
                  working: "Check: $80,000 + 400 + 6 = 80,406$.",
                  reasoning:
                    "Recombining the place values confirms the written number.",
                  marks: "B1",
                },
              ],
              "80,406; the value of 4 is 400",
            ),
          ],
        },
        {
          slug: "comparing-and-rounding-whole-numbers",
          title: "Comparing and rounding whole numbers",
          summary:
            "Compare numbers by place value and round to the nearest ten, hundred or thousand.",
          lesson: {
            objectives: [
              "Compare and order whole numbers by examining corresponding digits",
              "Use $<$, $>$ and $=$ correctly",
              "Round whole numbers to a named place value",
            ],
            explanation: [
              "To compare two whole numbers, first compare the number of digits. If the numbers have the same number of digits, compare from the leftmost place until the digits differ.",
              "Rounding replaces digits to the right of a chosen place with zeroes. Look at the digit immediately to the right of the rounding place: 0–4 means round down; 5–9 means round up.",
              "A rounded number is an estimate, not an exact replacement. The place named in the question must stay visible, for example 4,700 when rounding to the nearest hundred.",
            ],
            keyFacts: [
              {
                title: "Comparison symbols",
                statement:
                  "$<$ means less than; $>$ means greater than; $=$ means equal to",
              },
              {
                title: "Rounding rule",
                statement:
                  "If the next digit is 5 or more, increase the rounding digit by 1; otherwise leave it unchanged.",
              },
            ],
            workedExample: {
              problem: "Round 38,649 to the nearest hundred.",
              steps: [
                "The hundreds digit is 6; the tens digit immediately to its right is 4.",
                "Since 4 is less than 5, keep the hundreds digit as 6.",
                "Change the tens and ones to zero: 38,600.",
              ],
              answer: "38,600",
            },
            commonMistakes: [
              "Rounding based on a digit two places away instead of the next digit",
              "Changing a digit even when the next digit is 0–4",
              "Writing a rounded value without zeroes in the places to its right",
            ],
            realLifeLink:
              "A county may estimate the number of people at a community event to the nearest hundred so a report is easier to read.",
          },
          questions: [
            q(
              "g4-num-round-1",
              "foundation",
              1,
              "Choose the correct comparison: 48,315 ___ 48,351.",
              { type: "mcq", options: [">", "<", "=", "+"], correctIndex: 1 },
              [
                principle(
                  "convention",
                  "Compare from the left",
                  "For numbers with the same number of digits, compare the digits from the greatest place value until they differ.",
                ),
              ],
              [
                {
                  working:
                    "The ten-thousands, thousands and hundreds digits match. At the tens place, 1 is less than 5.",
                  reasoning:
                    "The tens are the first differing place, so 48,315 is the smaller number.",
                  marks: "B1",
                },
              ],
              "48,315 < 48,351",
              [
                "Compare the hundreds first; they are both 3. The tens digits decide the comparison.",
              ],
            ),
            q(
              "g4-num-round-2",
              "standard",
              2,
              "Round 6,742 to the nearest hundred.",
              { type: "numeric", value: 6700 },
              [
                principle(
                  "convention",
                  "Rounding",
                  "Use the digit immediately to the right of the named place: 0–4 rounds down and 5–9 rounds up.",
                ),
              ],
              [
                {
                  working: "Hundreds digit $= 7$; tens digit $= 4$.",
                  reasoning:
                    "The tens digit is the deciding digit for rounding to the nearest hundred.",
                  marks: "M1",
                },
                {
                  working: "$6,700$",
                  reasoning:
                    "Since 4 is less than 5, keep 7 and change tens and ones to zero.",
                  marks: "A1",
                },
              ],
              "6,700",
            ),
            q(
              "g4-num-round-3",
              "standard",
              2,
              "Round 27,568 to the nearest thousand.",
              { type: "numeric", value: 28000 },
              [
                principle(
                  "convention",
                  "Rounding",
                  "Use the digit immediately to the right of the named place: 0–4 rounds down and 5–9 rounds up.",
                ),
              ],
              [
                {
                  working: "Thousands digit $= 7$; hundreds digit $= 5$.",
                  reasoning:
                    "The hundreds digit determines rounding to the nearest thousand.",
                  marks: "M1",
                },
                {
                  working: "$28,000$",
                  reasoning:
                    "5 rounds the thousands digit up from 7 to 8; smaller places become zero.",
                  marks: "A1",
                },
              ],
              "28,000",
            ),
            q(
              "g4-num-round-4",
              "advanced",
              3,
              "A school has 46,285 books. Wanjiku estimates the number to the nearest thousand. Give the estimate and state how many books below the exact number the estimate is.",
              {
                type: "text",
                accepted: [
                  "46,000; 285 books below",
                  "46,000; 285 fewer",
                  "estimate 46,000, difference 285",
                ],
              },
              [
                principle(
                  "convention",
                  "Rounding and difference",
                  "To find how far an estimate is from an exact amount, subtract the smaller amount from the larger amount.",
                ),
              ],
              [
                {
                  working:
                    "Hundreds digit is 2, so $46,285$ rounds to $46,000$.",
                  reasoning:
                    "The next digit after the thousands place is 2, which is less than 5.",
                  marks: "M1",
                },
                {
                  working: "$46,285 - 46,000 = 285$.",
                  reasoning:
                    "The estimate is lower than the exact count, and subtraction gives the difference.",
                  marks: "M1",
                },
                {
                  working:
                    "Estimate: 46,000; it is 285 books below the exact count.",
                  reasoning:
                    "The direction and size of the difference are both stated.",
                  marks: "A1",
                },
              ],
              "46,000 books; 285 books below the exact number",
            ),
          ],
        },
      ],
    },
    {
      slug: "addition",
      title: "Addition",
      description:
        "Add whole numbers using place-value strategies and apply addition to everyday situations.",
      concepts: [
        {
          slug: "adding-whole-numbers",
          title: "Adding whole numbers",
          summary:
            "Add whole numbers with regrouping and solve contextual addition problems.",
          lesson: {
            objectives: [
              "Add two or more whole numbers accurately",
              "Regroup ten ones, tens or hundreds into the next place",
              "Choose addition to find a total in a word problem",
            ],
            explanation: [
              "Addition combines quantities to find a total. Arrange numbers so ones are under ones, tens under tens, and so on; this prevents place-value errors.",
              "When a column totals ten or more, regroup ten of that place as one unit in the next place. For example, 14 ones become 1 ten and 4 ones.",
              "Estimate first to judge whether the answer is sensible. Then add each column from right to left, recording any carried value in the next column.",
            ],
            keyFacts: [
              {
                title: "Commutative property",
                statement:
                  "$a + b = b + a$; changing the order of addends does not change the sum.",
              },
              {
                title: "Addition check",
                statement:
                  "Subtract one addend from the sum to check the other addend.",
              },
            ],
            workedExample: {
              problem: "Add 2,438 and 1,527.",
              steps: [
                "Ones: $8 + 7 = 15$; write 5 and regroup 1 ten.",
                "Tens: $3 + 2 + 1 = 6$; hundreds: $4 + 5 = 9$.",
                "Thousands: $2 + 1 = 3$.",
              ],
              answer: "3,965",
            },
            commonMistakes: [
              "Not lining up digits in matching place-value columns",
              "Forgetting a regrouped ten in the next column",
              "Adding only two numbers when the question gives three addends",
            ],
            realLifeLink:
              "A farmer can add the weights of produce collected from different sections of a shamba to find the day's harvest.",
          },
          questions: [
            q(
              "g4-num-add-1",
              "foundation",
              1,
              "What is $238 + 147$?",
              {
                type: "mcq",
                options: ["275", "375", "385", "3,785"],
                correctIndex: 2,
              },
              [operations],
              [
                {
                  working: "$238 + 147 = 385$.",
                  reasoning:
                    "Adding the place values with regrouping gives 3 hundreds, 8 tens and 5 ones.",
                  marks: "B1",
                },
              ],
              "385",
            ),
            q(
              "g4-num-add-2",
              "standard",
              2,
              "Work out $5,609 + 2,784$.",
              { type: "numeric", value: 8393 },
              [operations],
              [
                {
                  working:
                    "Ones: $9+4=13$; tens: $0+8+1=9$; hundreds: $6+7=13$; thousands: $5+2+1=8$.",
                  reasoning:
                    "Regroup each column total of ten or more into the next place.",
                  marks: "M1",
                },
                {
                  working: "$5,609+2,784=8,393$.",
                  reasoning: "The aligned column addition gives the exact sum.",
                  marks: "A1",
                },
              ],
              "8,393",
            ),
            q(
              "g4-num-add-3",
              "standard",
              2,
              "A school collects 1,250 bottle tops on Monday, 980 on Tuesday and 1,375 on Wednesday. How many bottle tops are collected altogether?",
              { type: "numeric", value: 3605, unit: "bottle tops" },
              [
                principle(
                  "principle",
                  "Addition of quantities",
                  "To find a total of separate amounts, add the amounts using matching units.",
                ),
              ],
              [
                {
                  working: "$1,250+980+1,375=3,605$.",
                  reasoning:
                    "The question asks for the combined total, so all three daily collections are added.",
                  marks: "M1",
                },
                {
                  working: "3,605 bottle tops",
                  reasoning:
                    "The total is labelled with the same unit as each collection.",
                  marks: "A1",
                },
              ],
              "3,605 bottle tops",
            ),
            q(
              "g4-num-add-4",
              "advanced",
              3,
              "A dairy cooperative receives 18,765 litres of milk from one area and 26,489 litres from another. How many litres does it receive in total?",
              { type: "numeric", value: 45254, unit: "L" },
              [operations],
              [
                {
                  working: "Estimate: about $19,000+26,000=45,000$.",
                  reasoning:
                    "The estimate provides a check on the size of the exact total.",
                  marks: "B1",
                },
                {
                  working: "$18,765+26,489=45,254$.",
                  reasoning:
                    "Column addition with regrouping combines both deliveries.",
                  marks: "M1",
                },
                {
                  working: "45,254 L",
                  reasoning:
                    "The exact total is close to the estimate and uses the given unit.",
                  marks: "A1",
                },
              ],
              "45,254 L",
            ),
          ],
        },
      ],
    },
    {
      slug: "subtraction",
      title: "Subtraction",
      description:
        "Subtract whole numbers using regrouping and interpret the difference in context.",
      concepts: [
        {
          slug: "subtracting-whole-numbers",
          title: "Subtracting whole numbers",
          summary:
            "Find the difference between whole numbers, including cases that require regrouping across zeroes.",
          lesson: {
            objectives: [
              "Subtract whole numbers using place-value columns",
              "Regroup across one or more zeroes when needed",
              "Check a subtraction answer using addition",
            ],
            explanation: [
              "Subtraction can find what remains, how much more one amount is than another, or the missing part needed to reach a total.",
              "Align the numbers by place value. If a top digit is smaller than the digit below it, exchange one unit from the next place; one hundred becomes ten tens, for example.",
              "Zeros may require regrouping from a place further left. Keep track of each exchange and check by adding the difference to the number subtracted.",
            ],
            keyFacts: [
              {
                title: "Subtraction check",
                statement: "$a - b = c$ can be checked by $c + b = a$.",
              },
              {
                title: "Difference",
                statement:
                  "The difference is the amount by which the greater number exceeds the smaller number.",
              },
            ],
            workedExample: {
              problem: "Work out $5,002 - 2,687$.",
              steps: [
                "Regroup 5,002 as 4 thousands, 9 hundreds, 9 tens and 12 ones.",
                "Subtract ones, tens and hundreds: $12-7=5$, $9-8=1$, $9-6=3$.",
                "Subtract thousands: $4-2=2$. Check: $2,315+2,687=5,002$.",
              ],
              answer: "2,315",
            },
            commonMistakes: [
              "Subtracting the smaller digit from the larger digit in each column regardless of position",
              "Forgetting to reduce the place from which a unit was exchanged",
              "Failing to check subtraction by addition",
            ],
            realLifeLink:
              "A matatu conductor can subtract the number of passengers already on board from the seat capacity to find how many seats remain.",
          },
          questions: [
            q(
              "g4-num-sub-1",
              "foundation",
              1,
              "Find $500 - 275$.",
              {
                type: "mcq",
                options: ["225", "235", "325", "775"],
                correctIndex: 0,
              },
              [operations],
              [
                {
                  working: "$500-275=225$.",
                  reasoning:
                    "Regrouping the hundreds allows each place to be subtracted correctly.",
                  marks: "B1",
                },
              ],
              "225",
            ),
            q(
              "g4-num-sub-2",
              "standard",
              2,
              "Work out $8,000 - 3,475$.",
              { type: "numeric", value: 4525 },
              [operations],
              [
                {
                  working:
                    "Regroup $8,000$ as 7 thousands, 9 hundreds, 9 tens and 10 ones.",
                  reasoning:
                    "Exchanges across the zero places make enough units for each subtraction column.",
                  marks: "M1",
                },
                {
                  working: "$8,000-3,475=4,525$.",
                  reasoning:
                    "Subtracting the aligned place values gives the difference.",
                  marks: "A1",
                },
              ],
              "4,525",
            ),
            q(
              "g4-num-sub-3",
              "standard",
              2,
              "A water tank held 6,500 litres. The school used 2,875 litres. How many litres remain?",
              { type: "numeric", value: 3625, unit: "L" },
              [
                principle(
                  "principle",
                  "Remaining amount",
                  "When some of an original quantity is used, subtract the amount used from the original amount.",
                ),
              ],
              [
                {
                  working: "$6,500-2,875=3,625$.",
                  reasoning:
                    "The amount remaining is the original capacity minus the amount used.",
                  marks: "M1",
                },
                {
                  working: "3,625 L",
                  reasoning:
                    "The answer states the remaining volume in litres.",
                  marks: "A1",
                },
              ],
              "3,625 L",
            ),
            q(
              "g4-num-sub-4",
              "advanced",
              3,
              "A county planned to plant 50,000 trees. It planted 28,746 trees in the first season. How many more trees must it plant to meet the plan? Check your answer.",
              { type: "numeric", value: 21254, unit: "trees" },
              [
                principle(
                  "principle",
                  "Missing addend",
                  "The amount needed to reach a target is the target minus the amount already achieved.",
                ),
              ],
              [
                {
                  working: "$50,000-28,746=21,254$.",
                  reasoning:
                    "Subtract the completed planting from the target to find the missing amount.",
                  marks: "M1",
                },
                {
                  working: "$28,746+21,254=50,000$.",
                  reasoning:
                    "Adding the difference back to the amount already planted checks the result.",
                  marks: "B1",
                },
                {
                  working: "21,254 trees",
                  reasoning:
                    "The checked difference is the number still needed.",
                  marks: "A1",
                },
              ],
              "21,254 trees",
            ),
          ],
        },
      ],
    },
    {
      slug: "multiplication",
      title: "Multiplication",
      description:
        "Use multiplication facts and place-value strategies to find products and solve equal-group problems.",
      concepts: [
        {
          slug: "multiplying-whole-numbers",
          title: "Multiplying whole numbers",
          summary:
            "Multiply whole numbers using equal groups, partitioning and written methods.",
          lesson: {
            objectives: [
              "Interpret multiplication as equal groups",
              "Multiply a two- or three-digit number by a one-digit number",
              "Use partitioning or a written method and check the product",
            ],
            explanation: [
              "Multiplication is a quicker way to add equal groups. For example, 4 groups of 23 can be written as $4 \\times 23$.",
              "Partitioning uses place value: $23=20+3$, so $4 \\times 23=(4 \\times 20)+(4 \\times 3)$.",
              "In a written method, multiply each place and regroup as needed. Estimate first to notice a misplaced digit or forgotten carry.",
            ],
            keyFacts: [
              {
                title: "Repeated addition",
                statement: "$n \\times a$ means $n$ equal groups of $a$.",
              },
              {
                title: "Distributive property",
                statement: "$a \\times (b+c) = (a \\times b)+(a \\times c)$",
              },
            ],
            workedExample: {
              problem: "Work out $23 \\times 15$.",
              steps: [
                "Partition 15 as $10+5$.",
                "$23 \\times 10=230$ and $23 \\times 5=115$.",
                "$230+115=345$.",
              ],
              answer: "345",
            },
            commonMistakes: [
              "Forgetting to multiply every place-value part",
              "Adding a carried digit incorrectly",
              "Writing the tens partial product as if it were a ones product",
            ],
            realLifeLink:
              "If each of 15 learners receives 23 exercise books, multiplication finds the total books needed.",
          },
          questions: [
            q(
              "g4-num-mul-1",
              "foundation",
              1,
              "There are 6 baskets with 34 oranges in each. How many oranges are there?",
              {
                type: "mcq",
                options: ["40", "184", "204", "234"],
                correctIndex: 2,
              },
              [
                principle(
                  "definition",
                  "Equal groups",
                  "The total in equal groups is the number of groups multiplied by the number in each group.",
                ),
              ],
              [
                {
                  working: "$6 \\times 34=204$.",
                  reasoning:
                    "Six equal groups of 34 oranges are represented by multiplication.",
                  marks: "B1",
                },
              ],
              "204 oranges",
            ),
            q(
              "g4-num-mul-2",
              "standard",
              2,
              "Work out $128 \\times 4$.",
              { type: "numeric", value: 512 },
              [
                principle(
                  "property",
                  "Distributive property",
                  "Multiply each place-value part by the factor, then add the partial products.",
                ),
              ],
              [
                {
                  working:
                    "$4 \\times 100=400$, $4 \\times 20=80$, $4 \\times 8=32$.",
                  reasoning:
                    "Partitioning 128 preserves the value of each place while making the multiplication manageable.",
                  marks: "M1",
                },
                {
                  working: "$400+80+32=512$.",
                  reasoning:
                    "The partial products combine to give the exact product.",
                  marks: "A1",
                },
              ],
              "512",
            ),
            q(
              "g4-num-mul-3",
              "standard",
              2,
              "A school buys 15 packets of pencils. Each packet contains 23 pencils. How many pencils does it buy?",
              { type: "numeric", value: 345, unit: "pencils" },
              [
                principle(
                  "definition",
                  "Equal groups",
                  "The total in equal groups is the number of groups multiplied by the amount in each group.",
                ),
              ],
              [
                {
                  working:
                    "$15 \\times 23=(10 \\times 23)+(5 \\times 23)=230+115$.",
                  reasoning:
                    "Partitioning 15 into 10 and 5 finds the two group totals.",
                  marks: "M1",
                },
                {
                  working: "345 pencils",
                  reasoning:
                    "Adding the partial products gives the number of pencils bought.",
                  marks: "A1",
                },
              ],
              "345 pencils",
            ),
            q(
              "g4-num-mul-4",
              "advanced",
              3,
              "A farmer plants 206 seedlings in each of 7 rows. How many seedlings does the farmer plant?",
              { type: "numeric", value: 1442, unit: "seedlings" },
              [
                principle(
                  "property",
                  "Distributive property",
                  "Multiply each place-value part by the factor, then add the partial products.",
                ),
              ],
              [
                {
                  working:
                    "$206 \\times 7=(200 \\times 7)+(0 \\times 7)+(6 \\times 7)$.",
                  reasoning:
                    "Partitioning 206 ensures the hundreds and ones are both included.",
                  marks: "M1",
                },
                {
                  working: "$1,400+0+42=1,442$.",
                  reasoning:
                    "The partial products add to the total across all seven rows.",
                  marks: "M1",
                },
                {
                  working: "1,442 seedlings",
                  reasoning: "The product is stated with the appropriate unit.",
                  marks: "A1",
                },
              ],
              "1,442 seedlings",
            ),
          ],
        },
      ],
    },
    {
      slug: "division",
      title: "Division",
      description:
        "Share and group whole numbers equally, including interpreting remainders in context.",
      concepts: [
        {
          slug: "dividing-whole-numbers",
          title: "Dividing whole numbers",
          summary:
            "Divide using known multiplication facts and interpret exact answers or remainders.",
          lesson: {
            objectives: [
              "Relate division to equal sharing and grouping",
              "Use multiplication facts to divide",
              "Interpret a remainder according to the situation",
            ],
            explanation: [
              "Division answers how many are in each equal share or how many equal groups can be made. It is the inverse operation of multiplication.",
              "Use a related multiplication fact to find a quotient. For $168 \\div 7$, ask which number multiplied by 7 gives 168.",
              "If items cannot be shared equally, the remainder is what is left after making complete groups. In context, explain whether the remainder is left over or whether another group is needed.",
            ],
            keyFacts: [
              {
                title: "Inverse relationship",
                statement:
                  "If $a \\div b = c$, then $c \\times b = a$ (when the division is exact).",
              },
              {
                title: "Remainder",
                statement: "The remainder is smaller than the divisor.",
              },
            ],
            workedExample: {
              problem:
                "Share 947 mangoes equally among 4 classes. How many does each class get, and how many are left?",
              steps: [
                "Use division: $947 \\div 4$.",
                "$4 \\times 236=944$.",
                "$947-944=3$, so the quotient is 236 and the remainder is 3.",
              ],
              answer: "236 mangoes each; 3 left over",
            },
            commonMistakes: [
              "Writing a remainder equal to or greater than the divisor",
              "Confusing how many groups with how many items in each group",
              "Ignoring the meaning of a remainder in a word problem",
            ],
            realLifeLink:
              "A teacher sharing exercise books equally among groups uses division to find each group's share and any books left over.",
          },
          questions: [
            q(
              "g4-num-div-1",
              "foundation",
              1,
              "What is $96 \\div 8$?",
              {
                type: "mcq",
                options: ["10", "11", "12", "14"],
                correctIndex: 2,
              },
              [
                principle(
                  "law",
                  "Inverse operations",
                  "Division can be checked using multiplication: quotient multiplied by divisor equals dividend.",
                ),
              ],
              [
                {
                  working: "$8 \\times 12=96$, so $96 \\div 8=12$.",
                  reasoning:
                    "The multiplication fact identifies the equal share.",
                  marks: "B1",
                },
              ],
              "12",
            ),
            q(
              "g4-num-div-2",
              "standard",
              2,
              "Work out $168 \\div 7$.",
              { type: "numeric", value: 24 },
              [
                principle(
                  "law",
                  "Inverse operations",
                  "Division can be checked using multiplication: quotient multiplied by divisor equals dividend.",
                ),
              ],
              [
                {
                  working: "$7 \\times 20=140$ and $7 \\times 4=28$.",
                  reasoning:
                    "Split 168 into multiples of 7 to build the quotient.",
                  marks: "M1",
                },
                {
                  working: "$20+4=24$; check $24 \\times 7=168$.",
                  reasoning:
                    "The quotient is confirmed by the inverse multiplication.",
                  marks: "A1",
                },
              ],
              "24",
            ),
            q(
              "g4-num-div-3",
              "standard",
              2,
              "365 eggs are packed equally into trays of 5. How many full trays are filled?",
              { type: "numeric", value: 73, unit: "trays" },
              [
                principle(
                  "definition",
                  "Grouping division",
                  "The number of equal groups is the total quantity divided by the quantity in each group.",
                ),
              ],
              [
                {
                  working: "$365 \\div 5=73$.",
                  reasoning:
                    "Each tray holds 5 eggs, so division finds the number of full trays.",
                  marks: "M1",
                },
                {
                  working: "73 trays",
                  reasoning:
                    "$73 \\times 5=365$, so all eggs fill exactly 73 trays.",
                  marks: "A1",
                },
              ],
              "73 trays",
            ),
            q(
              "g4-num-div-4",
              "advanced",
              3,
              "947 beads are shared equally among 4 craft groups. How many beads does each group receive, and how many are left?",
              {
                type: "text",
                accepted: [
                  "236 beads each, 3 left",
                  "236 each with 3 left over",
                  "236 remainder 3",
                ],
              },
              [
                principle(
                  "definition",
                  "Division with remainder",
                  "Dividend equals divisor multiplied by quotient plus remainder; the remainder is less than the divisor.",
                ),
              ],
              [
                {
                  working: "$4 \\times 236=944$.",
                  reasoning:
                    "236 beads in each of 4 groups accounts for 944 beads.",
                  marks: "M1",
                },
                {
                  working: "$947-944=3$; $947=4 \\times 236+3$.",
                  reasoning:
                    "Subtract the shared beads to find what remains; 3 is less than 4.",
                  marks: "M1",
                },
                {
                  working: "236 beads each; 3 beads left.",
                  reasoning:
                    "The quotient and remainder are both interpreted in the sharing context.",
                  marks: "A1",
                },
              ],
              "236 beads per group; 3 beads left over",
            ),
          ],
        },
      ],
    },
    {
      slug: "fractions",
      title: "Fractions",
      description:
        "Represent fractions as equal parts and use simple fractions in collections and calculations.",
      concepts: [
        {
          slug: "fractions-of-collections",
          title: "Fractions of a collection",
          summary:
            "Find a unit fraction and a simple non-unit fraction of a whole-number collection.",
          lesson: {
            objectives: [
              "Find a unit fraction of a collection by sharing equally",
              "Find a non-unit fraction by multiplying the unit fraction",
              "Check that the answer is a reasonable part of the whole",
            ],
            explanation: [
              "To find a unit fraction of a collection, divide the total into the number of equal parts shown by the denominator. One part is the unit fraction.",
              "To find a fraction such as three quarters, first find one quarter, then take three equal parts. This connects fraction notation with equal sharing.",
              "The numerator cannot describe more parts than the whole contains unless the fraction is greater than one. Use the context to include the correct unit in the answer.",
            ],
            keyFacts: [
              {
                title: "Unit fraction of a set",
                statement:
                  "$\\frac{1}{n}$ of a quantity is the quantity divided by $n$.",
              },
              {
                title: "Non-unit fraction",
                statement:
                  "$\\frac{a}{n}$ of a quantity is $a$ times the quantity divided by $n$.",
              },
            ],
            workedExample: {
              problem: "Find $\\frac{3}{4}$ of 20 oranges.",
              steps: [
                "Find one quarter: $20 \\div 4=5$ oranges.",
                "Take three quarters: $5 \\times 3=15$ oranges.",
                "Check that 15 is less than the whole collection of 20.",
              ],
              answer: "15 oranges",
            },
            commonMistakes: [
              "Multiplying by the denominator instead of dividing to find one equal part",
              "Using only the denominator and forgetting to multiply by the numerator",
              "Treating the numerator as the number of equal parts",
            ],
            realLifeLink:
              "A group can share a harvest of tomatoes equally and use fractions to describe how much each household receives.",
          },
          questions: [
            q(
              "g4-num-frset-1",
              "foundation",
              1,
              "What is $\\frac{1}{4}$ of 24 mangoes?",
              { type: "mcq", options: ["4", "6", "8", "20"], correctIndex: 1 },
              [fractions],
              [
                {
                  working: "$24 \\div 4=6$.",
                  reasoning: "One quarter means one of four equal groups.",
                  marks: "B1",
                },
              ],
              "6 mangoes",
            ),
            q(
              "g4-num-frset-2",
              "standard",
              2,
              "Find $\\frac{3}{5}$ of 30 exercise books.",
              { type: "numeric", value: 18, unit: "books" },
              [
                principle(
                  "formula",
                  "Fraction of a quantity",
                  "Divide the quantity by the denominator, then multiply by the numerator.",
                ),
              ],
              [
                {
                  working: "$30 \\div 5=6$ books in one fifth.",
                  reasoning:
                    "The denominator 5 divides the whole collection into five equal groups.",
                  marks: "M1",
                },
                {
                  working: "$6 \\times 3=18$ books.",
                  reasoning:
                    "Three fifths contains three of those equal groups.",
                  marks: "A1",
                },
              ],
              "18 books",
            ),
            q(
              "g4-num-frset-3",
              "standard",
              2,
              "A farmer packs 28 kg of potatoes into 4 equal sacks. What fraction of the potatoes is in each sack, and how many kilograms is that?",
              {
                type: "text",
                accepted: [
                  "1/4; 7 kg",
                  "one quarter; 7 kg",
                  "\\frac{1}{4}; 7 kg",
                ],
              },
              [
                principle(
                  "definition",
                  "Equal parts",
                  "When a whole is divided into four equal parts, each part is one quarter of the whole.",
                ),
              ],
              [
                {
                  working:
                    "Each sack is one of 4 equal shares: $\\frac{1}{4}$.",
                  reasoning:
                    "The four equal sacks partition the whole amount into quarters.",
                  marks: "M1",
                },
                {
                  working: "$28 \\div 4=7$ kg.",
                  reasoning:
                    "Dividing the total mass equally gives the amount in one sack.",
                  marks: "A1",
                },
              ],
              "Each sack holds $\\frac{1}{4}$, or 7 kg",
            ),
            q(
              "g4-num-frset-4",
              "advanced",
              3,
              "There are 36 learners in a class. Two thirds of them walk to school. How many learners walk to school, and how many do not?",
              {
                type: "text",
                accepted: [
                  "24 walk; 12 do not",
                  "24 learners walk and 12 do not",
                  "24; 12",
                ],
              },
              [
                principle(
                  "formula",
                  "Fraction of a quantity",
                  "Divide the quantity by the denominator, then multiply by the numerator.",
                ),
              ],
              [
                {
                  working: "$36 \\div 3=12$ learners in one third.",
                  reasoning: "Three equal parts make the whole class.",
                  marks: "M1",
                },
                {
                  working: "$12 \\times 2=24$ walk; $36-24=12$ do not.",
                  reasoning:
                    "Two thirds is two equal parts, and subtraction finds the remainder of the class.",
                  marks: "M1",
                },
                {
                  working: "24 learners walk; 12 do not.",
                  reasoning:
                    "The two groups together account for all 36 learners.",
                  marks: "A1",
                },
              ],
              "24 learners walk; 12 learners do not",
            ),
          ],
        },
        {
          slug: "equivalent-and-like-fractions",
          title: "Equivalent and like fractions",
          summary:
            "Recognise equivalent fractions and add or subtract fractions with the same denominator.",
          lesson: {
            objectives: [
              "Recognise equivalent fractions using equal-sized parts",
              "Add fractions with the same denominator",
              "Subtract like fractions and simplify familiar results",
            ],
            explanation: [
              "Equivalent fractions name the same amount using different-sized equal parts. Multiplying or dividing both numerator and denominator by the same non-zero number preserves the value.",
              "For like fractions, the denominators are the same, so the parts are the same size. Add or subtract the numerators and keep the denominator unchanged.",
              "After calculating, check whether the fraction can be written more simply. In Grade 4, use familiar equivalent forms such as $\\frac{2}{4}=\\frac{1}{2}$.",
            ],
            keyFacts: [
              {
                title: "Equivalent fractions",
                statement:
                  "$\\frac{a}{b}=\\frac{a \\times k}{b \\times k}$ for a non-zero whole number $k$.",
              },
              {
                title: "Like fractions",
                statement:
                  "$\\frac{a}{n}+\\frac{b}{n}=\\frac{a+b}{n}$; the denominator stays the same.",
              },
            ],
            workedExample: {
              problem: "Work out $\\frac{1}{4}+\\frac{2}{4}$.",
              steps: [
                "The denominators are both 4, so the fractions describe quarters.",
                "Add numerators: $1+2=3$; keep the denominator 4.",
                "The answer is $\\frac{3}{4}$, already in simplest form.",
              ],
              answer: "$\\frac{3}{4}$",
            },
            commonMistakes: [
              "Adding denominators as well as numerators",
              "Changing the denominator when adding like fractions",
              "Claiming fractions are equivalent without scaling numerator and denominator equally",
            ],
            realLifeLink:
              "Fractions help learners combine portions of a chapati shared among friends when every portion is cut into the same-sized parts.",
          },
          questions: [
            q(
              "g4-num-frlike-1",
              "foundation",
              1,
              "Which fraction is equivalent to $\\frac{1}{2}$?",
              {
                type: "mcq",
                options: [
                  "$\\frac{1}{3}$",
                  "$\\frac{2}{4}$",
                  "$\\frac{1}{4}$",
                  "$\\frac{3}{4}$",
                ],
                correctIndex: 1,
              },
              [
                principle(
                  "property",
                  "Equivalent fractions",
                  "Multiplying the numerator and denominator by the same number gives an equivalent fraction.",
                ),
              ],
              [
                {
                  working:
                    "$\\frac{1}{2}=\\frac{1 \\times 2}{2 \\times 2}=\\frac{2}{4}$.",
                  reasoning:
                    "Both numerator and denominator are doubled, so the fraction's value stays the same.",
                  marks: "B1",
                },
              ],
              "$\\frac{2}{4}$",
            ),
            q(
              "g4-num-frlike-2",
              "standard",
              2,
              "Work out $\\frac{2}{8}+\\frac{3}{8}$.",
              { type: "numeric", value: 0.625 },
              [
                principle(
                  "law",
                  "Adding like fractions",
                  "When denominators are equal, add the numerators and keep the common denominator.",
                ),
              ],
              [
                {
                  working: "$2+3=5$.",
                  reasoning:
                    "There are two eighths and three more eighths, all the same size.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{2}{8}+\\frac{3}{8}=\\frac{5}{8}$.",
                  reasoning:
                    "The denominator remains 8 because the parts are still eighths.",
                  marks: "A1",
                },
              ],
              "$\\frac{5}{8}$",
            ),
            q(
              "g4-num-frlike-3",
              "standard",
              2,
              "Amina used $\\frac{5}{6}$ of a metre of ribbon and gave away $\\frac{2}{6}$ of a metre. How much ribbon remains?",
              { type: "numeric", value: 0.5, unit: "m" },
              [
                principle(
                  "law",
                  "Subtracting like fractions",
                  "When denominators are equal, subtract the numerators and keep the common denominator.",
                ),
              ],
              [
                {
                  working: "$5-2=3$.",
                  reasoning:
                    "The same-sized sixths are being removed from the original length.",
                  marks: "M1",
                },
                {
                  working:
                    "$\\frac{5}{6}-\\frac{2}{6}=\\frac{3}{6}$ of a metre.",
                  reasoning:
                    "The result is three sixths; the denominator stays 6.",
                  marks: "A1",
                },
              ],
              "$\\frac{3}{6}$ m (or $\\frac{1}{2}$ m)",
            ),
            q(
              "g4-num-frlike-4",
              "advanced",
              3,
              "A jug is $\\frac{1}{4}$ full of juice. Kendi adds another $\\frac{2}{4}$ of a jug. What fraction of a jug is in it now? Is the answer less than, equal to or greater than one whole jug?",
              {
                type: "text",
                accepted: [
                  "3/4; less than one",
                  "three quarters; less than one whole",
                  "\\frac{3}{4}; less than one",
                ],
              },
              [
                principle(
                  "law",
                  "Adding like fractions",
                  "When denominators are equal, add numerators and keep the common denominator; compare the numerator with the denominator to judge size.",
                ),
              ],
              [
                {
                  working: "$\\frac{1}{4}+\\frac{2}{4}=\\frac{3}{4}$.",
                  reasoning:
                    "The two amounts are quarters, so add 1 and 2 quarters.",
                  marks: "M1",
                },
                {
                  working: "$3<4$, so $\\frac{3}{4}<1$.",
                  reasoning:
                    "Three of the four equal parts is less than all four parts of one jug.",
                  marks: "M1",
                },
                {
                  working: "$\\frac{3}{4}$ of a jug; less than one whole jug.",
                  reasoning: "The fraction and its comparison are both stated.",
                  marks: "A1",
                },
              ],
              "$\\frac{3}{4}$ of a jug, less than one whole jug",
            ),
          ],
        },
      ],
    },
    {
      slug: "decimals",
      title: "Decimals",
      description:
        "Read, compare and calculate with simple decimals in tenths and hundredths.",
      concepts: [
        {
          slug: "decimal-place-value",
          title: "Decimal place value",
          summary:
            "Read tenths and hundredths and compare decimals by aligning place values.",
          lesson: {
            objectives: [
              "Identify tenths and hundredths in a decimal",
              "Represent familiar fractions as decimals",
              "Compare decimals by place value",
            ],
            explanation: [
              "The decimal point separates whole-number units from parts of one. The first place after it is tenths, and the second place is hundredths.",
              "A zero can hold an empty place: 0.5 and 0.50 have the same value, because five tenths equals fifty hundredths.",
              "Compare decimals by lining up the decimal points, then compare digits from left to right. Extra zeroes at the end do not change a decimal's value.",
            ],
            keyFacts: [
              {
                title: "Decimal places",
                statement: "$0.1=\\frac{1}{10}$ and $0.01=\\frac{1}{100}$",
              },
              {
                title: "Equivalent decimals",
                statement:
                  "$0.5=0.50$; adding a zero to the end of a decimal does not change its value.",
              },
            ],
            workedExample: {
              problem: "Which is greater: 0.7 or 0.65?",
              steps: [
                "Write 0.7 as 0.70 so both numbers have hundredths.",
                "Compare tenths: 7 tenths is greater than 6 tenths.",
                "Therefore $0.70>0.65$.",
              ],
              answer: "0.7 is greater",
            },
            commonMistakes: [
              "Treating the digits after the decimal point as a whole number",
              "Thinking 0.65 is greater than 0.7 because 65 is greater than 7",
              "Forgetting that a zero at the end does not change the value",
            ],
            realLifeLink:
              "Decimals are used for measurements such as 1.5 metres of cloth or 0.75 litres of milk.",
          },
          questions: [
            q(
              "g4-num-decplace-1",
              "foundation",
              1,
              "In 4.36, what is the value of the digit 3?",
              {
                type: "mcq",
                options: ["3 ones", "3 tenths", "3 hundredths", "3 tens"],
                correctIndex: 1,
              },
              [decimals],
              [
                {
                  working: "3 is the first digit after the decimal point.",
                  reasoning: "The first decimal place is the tenths place.",
                  marks: "B1",
                },
              ],
              "3 tenths (0.3)",
            ),
            q(
              "g4-num-decplace-2",
              "standard",
              2,
              "Write $\\frac{7}{10}$ as a decimal.",
              { type: "numeric", value: 0.7 },
              [
                principle(
                  "convention",
                  "Tenths",
                  "A fraction with denominator 10 records tenths; its numerator gives the digit in the tenths place.",
                ),
              ],
              [
                {
                  working: "$\\frac{7}{10}$ means 7 tenths.",
                  reasoning: "The denominator 10 identifies tenths.",
                  marks: "M1",
                },
                {
                  working: "7 tenths $=0.7$.",
                  reasoning:
                    "Write the 7 in the first place after the decimal point.",
                  marks: "A1",
                },
              ],
              "0.7",
            ),
            q(
              "g4-num-decplace-3",
              "standard",
              2,
              "Put these decimals in order from smallest to largest: 0.8, 0.38, 0.5.",
              {
                type: "text",
                accepted: ["0.38, 0.5, 0.8", "0.38, 0.50, 0.80"],
              },
              [
                principle(
                  "convention",
                  "Compare decimals",
                  "Align decimal points and compare digits from the greatest place value; trailing zeroes do not change value.",
                ),
              ],
              [
                {
                  working: "Write as hundredths: 0.38, 0.50, 0.80.",
                  reasoning:
                    "Equal decimal places make comparison straightforward.",
                  marks: "M1",
                },
                {
                  working: "$0.38<0.50<0.80$.",
                  reasoning:
                    "Compare tenths first; 3 tenths is smallest, then 5, then 8.",
                  marks: "A1",
                },
              ],
              "0.38, 0.5, 0.8",
            ),
            q(
              "g4-num-decplace-4",
              "advanced",
              3,
              "A cloth seller has 2.45 m of blue cloth and 2.5 m of red cloth. Which length is greater, and by how much?",
              {
                type: "text",
                accepted: [
                  "red by 0.05 m",
                  "2.5 m is greater by 0.05 m",
                  "red cloth by five hundredths of a metre",
                ],
              },
              [
                decimals,
                principle(
                  "principle",
                  "Decimal difference",
                  "Align decimal places before subtracting one measurement from another.",
                ),
              ],
              [
                {
                  working: "$2.5=2.50$; compare 2.50 m and 2.45 m.",
                  reasoning:
                    "Writing equal decimal places reveals the difference in hundredths.",
                  marks: "M1",
                },
                {
                  working: "$2.50-2.45=0.05$ m.",
                  reasoning:
                    "Subtract the smaller length from the greater length to find how much greater.",
                  marks: "M1",
                },
                {
                  working: "The red cloth is greater by 0.05 m.",
                  reasoning:
                    "The comparison and difference are stated with the correct unit.",
                  marks: "A1",
                },
              ],
              "The red cloth is longer by 0.05 m",
            ),
          ],
        },
        {
          slug: "adding-and-subtracting-decimals",
          title: "Adding and subtracting decimals",
          summary:
            "Add and subtract simple decimals by aligning decimal points and place values.",
          lesson: {
            objectives: [
              "Add and subtract decimals with tenths and hundredths",
              "Align decimal points before calculating",
              "Use decimal calculations in measurement and money contexts",
            ],
            explanation: [
              "Decimal addition and subtraction follow the same place-value rules as whole-number calculations. Decimal points must be directly below one another.",
              "Use zeroes as placeholders when one number has fewer decimal places. For example, 1.4 can be written as 1.40 without changing its value.",
              "Estimate the result before calculating and include the unit in a real-life answer. In money questions, write KSh rather than using a currency symbol in mathematical notation.",
            ],
            keyFacts: [
              {
                title: "Alignment",
                statement:
                  "Align decimal points so tenths are added to tenths and hundredths to hundredths.",
              },
              {
                title: "Placeholder zero",
                statement:
                  "$1.4=1.40$; a trailing zero does not change the decimal's value.",
              },
            ],
            workedExample: {
              problem: "Work out $3.45+1.2$.",
              steps: [
                "Write 1.2 as 1.20 to show hundredths.",
                "Align decimal points and add: $3.45+1.20$.",
                "The sum is 4.65.",
              ],
              answer: "4.65",
            },
            commonMistakes: [
              "Aligning the last digits rather than the decimal points",
              "Dropping a placeholder zero and shifting a decimal place",
              "Leaving the unit out of a measurement answer",
            ],
            realLifeLink:
              "A learner can add two lengths of ribbon or calculate the change from a purchase using decimal place value.",
          },
          questions: [
            q(
              "g4-num-decadd-1",
              "foundation",
              1,
              "Work out $0.4+0.3$.",
              {
                type: "mcq",
                options: ["0.07", "0.34", "0.7", "7"],
                correctIndex: 2,
              },
              [decimals],
              [
                {
                  working: "$4$ tenths $+3$ tenths $=7$ tenths.",
                  reasoning:
                    "Both amounts are tenths, so add the tenths digits.",
                  marks: "B1",
                },
              ],
              "0.7",
            ),
            q(
              "g4-num-decadd-2",
              "standard",
              2,
              "Work out $2.35+1.4$.",
              { type: "numeric", value: 3.75 },
              [
                principle(
                  "convention",
                  "Decimal addition",
                  "Align decimal points so digits with the same place value are combined.",
                ),
              ],
              [
                {
                  working: "Write $1.4$ as $1.40$.",
                  reasoning:
                    "A trailing zero shows the hundredths place without changing the value.",
                  marks: "M1",
                },
                {
                  working: "$2.35+1.40=3.75$.",
                  reasoning:
                    "Aligned hundredths and tenths are added in their matching columns.",
                  marks: "A1",
                },
              ],
              "3.75",
            ),
            q(
              "g4-num-decadd-3",
              "standard",
              2,
              "A ribbon is 5.8 m long. A learner cuts off 2.35 m. How much ribbon remains?",
              { type: "numeric", value: 3.45, unit: "m" },
              [
                principle(
                  "convention",
                  "Decimal subtraction",
                  "Align decimal points and subtract matching place values; trailing zeroes may be used as placeholders.",
                ),
              ],
              [
                {
                  working: "Write $5.8$ as $5.80$.",
                  reasoning:
                    "The zero placeholder aligns tenths and hundredths.",
                  marks: "M1",
                },
                {
                  working: "$5.80-2.35=3.45$ m.",
                  reasoning:
                    "Subtract the cut length from the original length to find what remains.",
                  marks: "A1",
                },
              ],
              "3.45 m",
            ),
            q(
              "g4-num-decadd-4",
              "advanced",
              3,
              "A notebook costs KSh 45.75 and a pen costs KSh 18.50. Kendi pays with KSh 100. How much change should she receive?",
              { type: "numeric", value: 35.75, unit: "KSh" },
              [
                principle(
                  "principle",
                  "Money calculation",
                  "Add the costs to find the total spent, then subtract that total from the amount paid to find change.",
                ),
              ],
              [
                {
                  working: "$45.75+18.50=64.25$.",
                  reasoning:
                    "Add both prices with decimal points aligned to find the total cost.",
                  marks: "M1",
                },
                {
                  working: "$100.00-64.25=35.75$.",
                  reasoning: "Change is the amount paid minus the total spent.",
                  marks: "M1",
                },
                {
                  working: "KSh 35.75",
                  reasoning:
                    "The change is stated in the same currency as the prices.",
                  marks: "A1",
                },
              ],
              "KSh 35.75",
            ),
          ],
        },
      ],
    },
  ],
};
