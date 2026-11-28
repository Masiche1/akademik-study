import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table, flow } from "../../_bulk.ts";

export const maths2ExpandB: StrandSeed = {
  slug: "numbers-shapes-data",
  title: "Numbers, Shapes and Data",
  subStrands: [
    {
      slug: "numbers-to-100",
      title: "Numbers to 100",
      description:
        "Understand place value of tens and ones, compare and order numbers, and continue number patterns.",
      concepts: [
        makeConcept({
          slug: "place-value",
          title: "Place Value: Tens and Ones",
          summary:
            "Read, write and compare numbers to 100 by splitting them into tens and ones.",
          principles: [
            {
              kind: "definition",
              title: "Place value",
              statement:
                "In a two-digit number, the first digit shows the tens and the second digit shows the ones. $47$ is $4$ tens and $7$ ones, or $40 + 7$.",
            },
            {
              kind: "convention",
              title: "Counting to 100",
              statement:
                "We count in tens: $10, 20, 30, \\ldots, 100$. Ten ones make one ten, and ten tens make one hundred.",
            },
            {
              kind: "property",
              title: "Comparing numbers",
              statement:
                "Compare the tens first. If the tens are equal, compare the ones. $68 < 86$ because $6$ tens is less than $8$ tens.",
            },
          ],
          lesson: {
            objectives: [
              "Say, read and write numbers to 100",
              "Split a two-digit number into tens and ones",
              "Compare and order two-digit numbers",
              "Find numbers that are 10 more or 10 less than a given number",
            ],
            explanation: [
              "Every two-digit number has a tens digit and an ones digit. The number $52$ means 5 tens (50) and 2 ones, so it is $50 + 2$.",
              "To compare numbers, look at the tens first. $74$ and $69$: $7$ tens beats $6$ tens, so $74 > 69$. If the tens are the same, compare the ones.",
              "Counting on or back in tens is fast: 10 more than 45 is 55, and 10 less than 60 is 50. The digits stay the same and only the tens digit changes.",
            ],
            keyFacts: [
              {
                title: "Tens and ones",
                statement:
                  "Two-digit number = (tens digit $\\times$ 10) + ones digit.",
              },
              {
                title: "10 more, 10 less",
                statement:
                  "Adding 10 changes only the tens digit; the ones digit stays the same.",
              },
            ],
            workedExample: {
              problem:
                "Kamau has 68 marbles. His sister has 86 marbles. Who has more, and by how much?",
              steps: [
                "Compare the tens: $6$ tens and $8$ tens.",
                "$8$ tens is more, so 86 is greater than 68.",
                "Difference: $86 - 68 = 18$. She has 18 more.",
              ],
              answer: "Sister has 18 more marbles",
            },
            commonMistakes: [
              "Comparing the ones digit before the tens digit",
              "Thinking 10 more than 45 is 55 but writing 46 or 54",
              "Reading $30$ as 'three' instead of 'three tens' (30)",
            ],
            realLifeLink:
              "Prices at the market, ages and house numbers all use two-digit numbers that we compare every day.",
            diagrams: [
              table(
                ["Number", "Tens", "Ones", "Expanded form"],
                [
                  ["35", "3", "5", "30 + 5"],
                  ["72", "7", "2", "70 + 2"],
                  ["90", "9", "0", "90 + 0"],
                  ["100", "10", "0", "100"],
                ],
                "Numbers split into tens and ones",
              ),
            ],
          },
          questions: [
            q1(
              "m2b-pv-01",
              "foundation",
              "How many tens are there in the number $60$?",
              num(6, "tens"),
              "6 tens",
              [
                "In $60$, the digit $6$ is in the tens place.",
                "$60 = 6$ tens and $0$ ones.",
              ],
            ),
            q1(
              "m2b-pv-02",
              "foundation",
              "What is $30 + 8$?",
              num(38),
              "38",
              [
                "$30 + 8$ means 3 tens and 8 ones.",
                "That makes $38$.",
              ],
            ),
            q1(
              "m2b-pv-03",
              "foundation",
              "In the number $47$, which digit is in the tens place?",
              num(4),
              "4",
              [
                "The tens digit is the first digit of a two-digit number.",
                "In $47$ the tens digit is $4$.",
              ],
            ),
            q1(
              "m2b-pv-04",
              "foundation",
              "What number is made of 5 tens and 3 ones?",
              num(53),
              "53",
              [
                "5 tens is $50$; 3 ones is $3$.",
                "$50 + 3 = 53$.",
              ],
            ),
            q1(
              "m2b-pv-05",
              "foundation",
              "Which number is greater: $68$ or $86$?",
              mcq(["$68$", "$86$", "They are equal", "Cannot tell"], 1),
              "$86$",
              [
                "Compare the tens first: $8$ tens is more than $6$ tens.",
                "So $86 > 68$.",
              ],
            ),
            q1(
              "m2b-pv-06",
              "foundation",
              "How many ones are there in the number $45$?",
              num(5, "ones"),
              "5 ones",
              [
                "The last digit of $45$ is $5$.",
                "$45$ has 5 ones.",
              ],
            ),
            q1(
              "m2b-pv-07",
              "foundation",
              "What number comes just after $79$?",
              num(80),
              "80",
              [
                "Count on one from $79$.",
                "$79 + 1 = 80$.",
              ],
            ),
            q1(
              "m2b-pv-08",
              "foundation",
              "Write the number $62$ in words.",
              text(["sixty-two", "sixty two", "Sixty-two", "Sixty two"]),
              "sixty-two",
              [
                "The tens digit $6$ is 'sixty' and the ones digit $2$ is 'two'.",
                "$62$ is sixty-two.",
              ],
            ),
            q1(
              "m2b-pv-09",
              "foundation",
              "What is $90 + 7$?",
              num(97),
              "97",
              [
                "$90$ has 9 tens and $0$ ones.",
                "Adding $7$ ones gives $97$.",
              ],
            ),
            q1(
              "m2b-pv-10",
              "standard",
              "What is $50 + 30$?",
              num(80),
              "80",
              [
                "Add the tens: $5 + 3 = 8$ tens.",
                "$80$.",
              ],
            ),
            q1(
              "m2b-pv-11",
              "standard",
              "Which is the smallest number: $12$, $21$, $11$ or $22$?",
              mcq(["$11$", "$12$", "$21$", "$22$"], 0),
              "$11$",
              [
                "Compare the tens first: $11$ and $12$ have 1 ten; $21$ and $22$ have 2 tens.",
                "Between $11$ and $12$, the smaller ones digit wins: $11$ is smallest.",
              ],
            ),
            q1(
              "m2b-pv-12",
              "standard",
              "Arrange these numbers from smallest to largest: $34$, $43$, $14$, $41$.",
              mcq(
                [
                  "$14, 34, 41, 43$",
                  "$14, 41, 34, 43$",
                  "$43, 41, 34, 14$",
                  "$34, 14, 41, 43$",
                ],
                0,
              ),
              "$14, 34, 41, 43$",
              [
                "Numbers with $1$ ten come first: $14$ and $41$; then $34$ and $43$ have $3$ and $4$ tens.",
                "Order: $14 < 34 < 41 < 43$? Check tens: $14$ (1 ten), $34$ (3 tens), $41$ (4 tens), $43$ (4 tens). Within 4 tens, $41 < 43$. So order is $14, 34, 41, 43$.",
              ],
            ),
            q1(
              "m2b-pv-13",
              "standard",
              "What is $70 - 30$?",
              num(40),
              "40",
              [
                "Subtract the tens: $7 - 3 = 4$ tens.",
                "$40$.",
              ],
            ),
            q1(
              "m2b-pv-14",
              "standard",
              "Which correctly describes the number $58$?",
              mcq(
                [
                  "5 tens and 8 ones",
                  "8 tens and 5 ones",
                  "5 ones and 8 tens",
                  "58 tens and 0 ones",
                ],
                0,
              ),
              "5 tens and 8 ones",
              [
                "The first digit $5$ is the tens, the second digit $8$ is the ones.",
                "$58 = 50 + 8$.",
              ],
            ),
            q1(
              "m2b-pv-15",
              "standard",
              "How many tens and how many ones are there in $26$?",
              text(["2 tens and 6 ones", "2 tens, 6 ones", "2 tens 6 ones"]),
              "2 tens and 6 ones",
              [
                "$26$ splits into $20$ and $6$.",
                "That is 2 tens and 6 ones.",
              ],
            ),
            q1(
              "m2b-pv-16",
              "standard",
              "What number is made of 6 tens and 9 ones?",
              num(69),
              "69",
              [
                "6 tens is $60$; 9 ones is $9$.",
                "$60 + 9 = 69$.",
              ],
            ),
            q1(
              "m2b-pv-17",
              "standard",
              "What number is 10 more than $45$?",
              num(55),
              "55",
              [
                "Adding 10 changes the tens digit: $4$ tens becomes $5$ tens.",
                "$45 + 10 = 55$.",
              ],
            ),
            q1(
              "m2b-pv-18",
              "standard",
              "What number is 10 less than $60$?",
              num(50),
              "50",
              [
                "Subtracting 10 changes the tens digit: $6$ tens becomes $5$ tens.",
                "$60 - 10 = 50$.",
              ],
            ),
            q1(
              "m2b-pv-19",
              "advanced",
              "What is the greatest two-digit number?",
              num(99),
              "99",
              [
                "To be greatest, both digits must be as large as possible.",
                "The largest digit is $9$, so $99$.",
              ],
            ),
            q1(
              "m2b-pv-20",
              "advanced",
              "What is 10 more than $89$?",
              num(99),
              "99",
              [
                "Add 1 ten to $89$: $8$ tens becomes $9$ tens.",
                "$89 + 10 = 99$.",
              ],
            ),
            q1(
              "m2b-pv-21",
              "advanced",
              "Amina counts in tens: $20, 30, \\_\\_, 50$. What is the missing number?",
              num(40),
              "40",
              [
                "The pattern adds 10 each time.",
                "$30 + 10 = 40$.",
              ],
            ),
            q1(
              "m2b-pv-22",
              "advanced",
              "Which number is between $57$ and $59$?",
              mcq(["$56$", "$58$", "$60$", "$57$ and $59$ only"], 1),
              "$58$",
              [
                "The number just after $57$ and just before $59$ is $58$.",
                "$57 < 58 < 59$.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "number-patterns",
          title: "Number Patterns",
          summary:
            "Continue and complete number patterns by skip counting forwards and backwards.",
          principles: [
            {
              kind: "definition",
              title: "Number pattern",
              statement:
                "A number pattern follows a rule — usually adding or subtracting the same amount each time.",
            },
            {
              kind: "convention",
              title: "Skip counting",
              statement:
                "Counting in 2s, 5s or 10s is the same as adding that number each step: $5, 10, 15, 20, \\ldots$",
            },
            {
              kind: "property",
              title: "Growing and shrinking patterns",
              statement:
                "Patterns can grow ($+5$ each step) or shrink ($-5$ each step). Find the rule by checking the difference between neighbours.",
            },
          ],
          lesson: {
            objectives: [
              "Continue patterns counting in 2s, 5s and 10s",
              "Find the missing number in a pattern",
              "Complete patterns that grow and patterns that shrink",
              "Describe the rule of a number pattern",
            ],
            explanation: [
              "A number pattern has a hidden rule. To find it, subtract one number from the next: in $8, 16, 24$ the difference is always $8$, so the rule is 'add 8'.",
              "Counting in 5s gives $5, 10, 15, 20$; counting in 10s gives $10, 20, 30$. Backwards patterns subtract: $50, 45, 40$.",
              "Use a number line to check: count on or back by the same jump each time to fill in the missing number.",
            ],
            keyFacts: [
              {
                title: "Find the rule",
                statement:
                  "Subtract neighbouring numbers to discover what is added (or subtracted) each step.",
              },
              {
                title: "Patterns can go down",
                statement:
                  "A shrinking pattern subtracts each step, e.g. $100, 90, 80, 70$.",
              },
            ],
            workedExample: {
              problem:
                "The pattern is $15, 20, 25, \\_\\_, 35$. What is the missing number?",
              steps: [
                "Find the rule: $20 - 15 = 5$, so add 5 each time.",
                "The number after $25$ is $25 + 5 = 30$.",
                "Check: $30 + 5 = 35$. Correct.",
              ],
              answer: "30",
            },
            commonMistakes: [
              "Adding 1 each time instead of finding the real jump",
              "Forgetting that a pattern can shrink (subtract)",
              "Counting the terms wrong when asked 'which count'",
            ],
            realLifeLink:
              "Saving KSh 10 each week or counting laps around a track are number patterns in real life.",
            diagrams: [
              flow("How to solve a number pattern", [
                ["Write the numbers in order", "Put them in a row or on a number line."],
                ["Find the difference", "Subtract one number from the next."],
                ["Apply the rule", "Add or subtract that amount to fill the gap."],
                ["Check", "Make sure the next number also fits the rule."],
              ]),
            ],
          },
          questions: [
            q1(
              "m2b-pattern-01",
              "foundation",
              "Count in twos: $2, 4, 6, \\_\\_$. What is the next number?",
              num(8),
              "8",
              [
                "The pattern adds 2 each time.",
                "$6 + 2 = 8$.",
              ],
            ),
            q1(
              "m2b-pattern-02",
              "foundation",
              "Count in fives: $5, 10, 15, \\_\\_$. What is the next number?",
              num(20),
              "20",
              [
                "The pattern adds 5 each time.",
                "$15 + 5 = 20$.",
              ],
            ),
            q1(
              "m2b-pattern-03",
              "foundation",
              "Count in tens: $10, 20, 30, \\_\\_$. What is the next number?",
              num(40),
              "40",
              [
                "The pattern adds 10 each time.",
                "$30 + 10 = 40$.",
              ],
            ),
            q1(
              "m2b-pattern-04",
              "foundation",
              "Baraka counts in fives: $70, 75, 80, \\_\\_$. What comes next?",
              num(85),
              "85",
              [
                "Each number is 5 more than the one before.",
                "$80 + 5 = 85$.",
              ],
            ),
            q1(
              "m2b-pattern-05",
              "foundation",
              "What number comes before $50$ when counting in tens?",
              num(40),
              "40",
              [
                "Counting in tens: $30, 40, 50$.",
                "The number before $50$ is $40$.",
              ],
            ),
            q1(
              "m2b-pattern-06",
              "foundation",
              "Pattern: $3, 6, 9, \\_\\_$. What is the next number?",
              num(12),
              "12",
              [
                "The rule is add 3 each time.",
                "$9 + 3 = 12$.",
              ],
            ),
            q1(
              "m2b-pattern-07",
              "foundation",
              "Pattern: $11, 22, 33, \\_\\_$. What is the next number?",
              num(44),
              "44",
              [
                "Each number is 11 more than the one before.",
                "$33 + 11 = 44$.",
              ],
            ),
            q1(
              "m2b-pattern-08",
              "standard",
              "Pattern: $25, 30, 35, \\_\\_$. What is the missing number?",
              num(40),
              "40",
              [
                "The rule is add 5: $35 - 30 = 5$.",
                "$35 + 5 = 40$.",
              ],
            ),
            q1(
              "m2b-pattern-09",
              "standard",
              "Pattern: $50, 45, 40, \\_\\_$. What is the missing number?",
              num(35),
              "35",
              [
                "The pattern shrinks by 5 each time.",
                "$40 - 5 = 35$.",
              ],
            ),
            q1(
              "m2b-pattern-10",
              "standard",
              "Pattern: $8, 16, 24, \\_\\_$. What is the next number?",
              num(32),
              "32",
              [
                "The rule is add 8: $24 + 8$.",
                "$24 + 8 = 32$.",
              ],
            ),
            q1(
              "m2b-pattern-11",
              "standard",
              "Which pattern counts in fives?",
              mcq(
                [
                  "$5, 10, 15, 20$",
                  "$5, 6, 7, 8$",
                  "$10, 20, 30, 40$",
                  "$2, 4, 6, 8$",
                ],
                0,
              ),
              "$5, 10, 15, 20$",
              [
                "Counting in fives adds 5 each time.",
                "$5, 10, 15, 20$ goes up by 5.",
              ],
            ),
            q1(
              "m2b-pattern-12",
              "standard",
              "Pattern: $10, 15, \\_\\_, 25, 30$. What is the missing number?",
              num(20),
              "20",
              [
                "The rule is add 5 each time.",
                "$15 + 5 = 20$, and $20 + 5 = 25$. Correct.",
              ],
            ),
            q1(
              "m2b-pattern-13",
              "standard",
              "Pattern: $100, 90, 80, \\_\\_$. What is the next number?",
              num(70),
              "70",
              [
                "The pattern subtracts 10 each time.",
                "$80 - 10 = 70$.",
              ],
            ),
            q1(
              "m2b-pattern-14",
              "standard",
              "Pattern: $7, 14, 21, 28, \\_\\_$. What is the next number?",
              num(35),
              "35",
              [
                "The rule is add 7 each time.",
                "$28 + 7 = 35$.",
              ],
            ),
            q1(
              "m2b-pattern-15",
              "advanced",
              "Pattern: $90, 80, 70, \\_\\_, 50$. What is the missing number?",
              num(60),
              "60",
              [
                "The pattern subtracts 10 each time.",
                "$70 - 10 = 60$, and $60 - 10 = 50$. Correct.",
              ],
            ),
            q1(
              "m2b-pattern-16",
              "advanced",
              "Which rule makes the pattern $12, 18, 24, 30$?",
              mcq(
                ["Add 6 each time", "Add 12 each time", "Add 4 each time", "Subtract 6 each time"],
                0,
              ),
              "Add 6 each time",
              [
                "$18 - 12 = 6$, $24 - 18 = 6$, $30 - 24 = 6$.",
                "The rule is add 6.",
              ],
            ),
            q1(
              "m2b-pattern-17",
              "advanced",
              "Grace counts in 4s starting at $4$: $4, 8, 12, \\ldots$. Which number does she say on the 8th count?",
              num(32),
              "32",
              [
                "The nth count is $4 \\times n$.",
                "8th count: $4 \\times 8 = 32$.",
              ],
            ),
            q1(
              "m2b-pattern-18",
              "advanced",
              "How many numbers are in the pattern $5, 10, 15, 20, 25, 30, 35, 40, 45, 50$?",
              num(10, "numbers"),
              "10 numbers",
              [
                "The pattern counts in 5s from $5$ to $50$.",
                "Count: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50 — 10 numbers.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "operations-and-problems",
      title: "Operations and Problem Solving",
      description:
        "Solve addition and subtraction word problems within 100, including missing numbers and two-step problems.",
      concepts: [
        makeConcept({
          slug: "addsub-problems",
          title: "Addition and Subtraction Word Problems",
          summary:
            "Choose the correct operation and solve word problems within 100, including missing numbers and two-step problems.",
          principles: [
            {
              kind: "definition",
              title: "Word problem",
              statement:
                "A word problem tells a story with numbers. You must decide whether to add or subtract.",
            },
            {
              kind: "convention",
              title: "Clue words",
              statement:
                "'Altogether', 'in total', 'more' suggest addition; 'left', 'remain', 'less', 'spent' suggest subtraction.",
            },
            {
              kind: "principle",
              title: "Missing numbers",
              statement:
                "If one part is missing, use the inverse: $a + \\_\\_ = c$ means $\\_\\_ = c - a$, and $\\_\\_ - b = c$ means $\\_\\_ = c + b$.",
            },
          ],
          lesson: {
            objectives: [
              "Solve addition and subtraction word problems within 100",
              "Find missing numbers in number sentences",
              "Solve two-step word problems",
              "Check answers by using the inverse operation",
            ],
            explanation: [
              "First read the whole problem and ask: 'Am I combining amounts or taking some away?' Combining means add; taking away means subtract.",
              "For a missing number, think backwards. If $\\_\\_ + 25 = 70$, then the missing number is $70 - 25 = 45$. If $60 - \\_\\_ = 25$, the missing number is $60 - 25 = 35$.",
              "Two-step problems need two operations. Solve step by step and check each part. 'Had 65 shillings, spent 20 then 15' means $65 - 20 - 15$.",
            ],
            keyFacts: [
              {
                title: "Inverse check",
                statement:
                  "Check addition with subtraction and subtraction with addition.",
              },
              {
                title: "Two-step problems",
                statement:
                  "Do one operation at a time; the answer to step 1 feeds step 2.",
              },
            ],
            workedExample: {
              problem:
                "Otieno had 65 shillings. He bought a pen for 20 shillings and a rubber for 15 shillings. How much money is left?",
              steps: [
                "Total spent: $20 + 15 = 35$ shillings.",
                "Money left: $65 - 35 = 30$ shillings.",
                "Check: $30 + 35 = 65$. Correct.",
              ],
              answer: "30 shillings",
            },
            commonMistakes: [
              "Adding when the question asks 'how many are left'",
              "Solving only the first step of a two-step problem",
              "Forgetting to carry or borrow when adding or subtracting two-digit numbers",
            ],
            realLifeLink:
              "A shopper adds prices to know the total, then subtracts from the money carried to find the change.",
            diagrams: [
              flow("Steps for a word problem", [
                ["Read carefully", "Find the numbers and what is asked."],
                ["Choose the operation", "Combining = add; taking away = subtract."],
                ["Work it out", "Use tens and ones; check with the inverse."],
                ["Answer in full", "Include the unit, e.g. shillings or mangoes."],
              ]),
            ],
          },
          questions: [
            q1(
              "m2b-addsub-01",
              "foundation",
              "What is $25 + 14$?",
              num(39),
              "39",
              [
                "Tens: $20 + 10 = 30$; ones: $5 + 4 = 9$.",
                "$30 + 9 = 39$.",
              ],
            ),
            q1(
              "m2b-addsub-02",
              "foundation",
              "What is $56 - 23$?",
              num(33),
              "33",
              [
                "Tens: $50 - 20 = 30$; ones: $6 - 3 = 3$.",
                "$30 + 3 = 33$.",
              ],
            ),
            q1(
              "m2b-addsub-03",
              "foundation",
              "Amina has 45 beads. She buys 20 more beads. How many beads does she have altogether?",
              num(65, "beads"),
              "65 beads",
              [
                "'Altogether' means add: $45 + 20$.",
                "$45 + 20 = 65$ beads.",
              ],
            ),
            q1(
              "m2b-addsub-04",
              "foundation",
              "There were 70 mangoes in a basket. 25 were sold. How many mangoes remain?",
              num(45, "mangoes"),
              "45 mangoes",
              [
                "'Remain' means subtract: $70 - 25$.",
                "$70 - 25 = 45$ mangoes.",
              ],
            ),
            q1(
              "m2b-addsub-05",
              "foundation",
              "What is $80 - 30$?",
              num(50),
              "50",
              [
                "Subtract the tens: $8 - 3 = 5$ tens.",
                "$50$.",
              ],
            ),
            q1(
              "m2b-addsub-06",
              "foundation",
              "What is $12 + 8$?",
              num(20),
              "20",
              [
                "$12 + 8$ makes a ten and two more.",
                "$12 + 8 = 20$.",
              ],
            ),
            q1(
              "m2b-addsub-07",
              "foundation",
              "One basket has 18 mangoes and another has 15 mangoes. How many mangoes are there altogether?",
              num(33, "mangoes"),
              "33 mangoes",
              [
                "Altogether means add: $18 + 15$.",
                "$18 + 15 = 33$ mangoes.",
              ],
            ),
            q1(
              "m2b-addsub-08",
              "foundation",
              "What is $90 - 10$?",
              num(80),
              "80",
              [
                "Subtract one ten: $9 - 1 = 8$ tens.",
                "$80$.",
              ],
            ),
            q1(
              "m2b-addsub-09",
              "foundation",
              "What number makes this true: $30 + \\_\\_ = 50$?",
              num(20),
              "20",
              [
                "Think backwards: $50 - 30$.",
                "$50 - 30 = 20$.",
              ],
            ),
            q1(
              "m2b-addsub-10",
              "standard",
              "What is $47 + 36$?",
              num(83),
              "83",
              [
                "Tens: $40 + 30 = 70$; ones: $7 + 6 = 13$.",
                "13 = 1 ten + 3 ones, so $70 + 13 = 83$.",
              ],
            ),
            q1(
              "m2b-addsub-11",
              "standard",
              "What is $62 - 28$?",
              num(34),
              "34",
              [
                "Borrow a ten: $62 - 28 = 52 + 10 - 28 = 52 - 18$.",
                "$52 - 18 = 34$. Check: $34 + 28 = 62$.",
              ],
            ),
            q1(
              "m2b-addsub-12",
              "standard",
              "A shop had 80 eggs. It sold 25 eggs in the morning and 20 eggs in the afternoon. How many eggs are left?",
              num(35, "eggs"),
              "35 eggs",
              [
                "Total sold: $25 + 20 = 45$ eggs.",
                "Eggs left: $80 - 45 = 35$.",
              ],
            ),
            q1(
              "m2b-addsub-13",
              "standard",
              "What number makes this true: $\\_\\_ - 15 = 40$?",
              num(55),
              "55",
              [
                "Work backwards with addition: $40 + 15$.",
                "$40 + 15 = 55$. Check: $55 - 15 = 40$.",
              ],
            ),
            q1(
              "m2b-addsub-14",
              "standard",
              "What is $35 + 47$?",
              num(82),
              "82",
              [
                "Tens: $30 + 40 = 70$; ones: $5 + 7 = 12$.",
                "12 = 1 ten + 2 ones, so $70 + 12 = 82$.",
              ],
            ),
            q1(
              "m2b-addsub-15",
              "standard",
              "What is $76 - 39$?",
              num(37),
              "37",
              [
                "Borrow a ten: $76 - 39 = 66 + 10 - 39 = 66 - 29$.",
                "$66 - 29 = 37$. Check: $37 + 39 = 76$.",
              ],
            ),
            q1(
              "m2b-addsub-16",
              "standard",
              "Wanjiru reads 24 pages in the morning and 19 pages in the evening. How many pages does she read altogether?",
              num(43, "pages"),
              "43 pages",
              [
                "Altogether means add: $24 + 19$.",
                "$24 + 19 = 43$ pages.",
              ],
            ),
            q1(
              "m2b-addsub-17",
              "standard",
              "What number makes this true: $60 - \\_\\_ = 25$?",
              num(35),
              "35",
              [
                "Work backwards: $60 - 25$.",
                "$60 - 25 = 35$. Check: $60 - 35 = 25$.",
              ],
            ),
            q1(
              "m2b-addsub-18",
              "standard",
              "What is $28 + 55$?",
              num(83),
              "83",
              [
                "Tens: $20 + 50 = 70$; ones: $8 + 5 = 13$.",
                "$70 + 13 = 83$.",
              ],
            ),
            q1(
              "m2b-addsub-19",
              "advanced",
              "Which is the correct answer to $48 + 36$?",
              mcq(["$74$", "$84$", "$814$", "$78$"], 1),
              "$84$",
              [
                "Tens: $40 + 30 = 70$; ones: $8 + 6 = 14$.",
                "14 = 1 ten + 4 ones, so $70 + 14 = 84$.",
              ],
            ),
            q1(
              "m2b-addsub-20",
              "advanced",
              "A number plus 25 equals 70. What is the number?",
              num(45),
              "45",
              [
                "Use the inverse: $70 - 25$.",
                "$70 - 25 = 45$. Check: $45 + 25 = 70$.",
              ],
            ),
            q1(
              "m2b-addsub-21",
              "advanced",
              "There are 100 learners in a school. 45 are girls. How many learners are boys?",
              num(55, "learners"),
              "55 learners",
              [
                "Girls + boys = 100, so boys = $100 - 45$.",
                "$100 - 45 = 55$ boys.",
              ],
            ),
            bq({
              key: "m2b-addsub-22",
              difficulty: "advanced",
              prompt:
                "A trader had 90 oranges. She sold 28 oranges in the morning and 35 oranges in the afternoon. How many oranges are left?",
              answer: num(27, "oranges"),
              finalAnswer: "27 oranges",
              steps: [
                [
                  "Total sold: $28 + 35 = 63$ oranges.",
                  "Add the two amounts sold first.",
                  "M1",
                ],
                [
                  "Oranges left: $90 - 63 = 27$.",
                  "Subtract the total sold from the starting amount.",
                  "A1",
                ],
              ],
              notes: [
                "Accept two-step working $90 - 28 = 62$, then $62 - 35 = 27$.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "number-bonds",
          title: "Number Bonds and Fact Families",
          summary:
            "Learn number bonds to 10 and 20 and use inverse operations to check answers.",
          principles: [
            {
              kind: "definition",
              title: "Number bond",
              statement:
                "A number bond shows two (or more) numbers that add up to a target, e.g. $7$ and $3$ are number bonds of $10$.",
            },
            {
              kind: "convention",
              title: "Bonds to 10",
              statement:
                "Pairs that make 10: $1 + 9$, $2 + 8$, $3 + 7$, $4 + 6$, $5 + 5$. These are worth memorising.",
            },
            {
              kind: "principle",
              title: "Fact family",
              statement:
                "Three numbers make a family of four facts: if $3 + 7 = 10$, then $7 + 3 = 10$, $10 - 3 = 7$ and $10 - 7 = 3$.",
            },
          ],
          lesson: {
            objectives: [
              "Recall number bonds to 10 and 20",
              "Use bonds to add and subtract quickly",
              "Write related addition and subtraction facts",
              "Check calculations using inverse operations",
            ],
            explanation: [
              "Number bonds are pairs of numbers that add to a target. Knowing bonds to 10 by heart makes mental maths fast: $8 + 5 = 8 + 2 + 3 = 13$.",
              "The same three numbers always make four related facts — a fact family. From $4, 6, 10$ we get $4 + 6 = 10$, $6 + 4 = 10$, $10 - 4 = 6$, $10 - 6 = 4$.",
              "Inverse operations undo each other: addition undoes subtraction and vice versa. Use this to check answers quickly.",
            ],
            keyFacts: [
              {
                title: "Bonds to 10",
                statement: "1+9, 2+8, 3+7, 4+6, 5+5 all equal 10.",
              },
              {
                title: "Split to make 10",
                statement:
                  "To add $8 + 5$, split $5$ into $2 + 3$: $8 + 2 = 10$, then $10 + 3 = 13$.",
              },
            ],
            workedExample: {
              problem:
                "Work out $9 + 6$ by splitting to make 10 first.",
              steps: [
                "Split $6$ into $1 + 5$.",
                "$9 + 1 = 10$, then $10 + 5 = 15$.",
                "So $9 + 6 = 15$.",
              ],
              answer: "15",
            },
            commonMistakes: [
              "Memorising only addition bonds and forgetting the subtraction facts",
              "Splitting the wrong number when making 10",
              "Thinking $8 + 7$ equals $15$ by luck but not understanding the bond $8 + 2 = 10$",
            ],
            realLifeLink:
              "A cashier uses number bonds to give change quickly: to make KSh 20 from KSh 50, think $50 - 20$ or bonds to 20.",
            diagrams: [
              table(
                ["First number", "Bond partner", "Total"],
                [
                  ["1", "9", "10"],
                  ["2", "8", "10"],
                  ["3", "7", "10"],
                  ["4", "6", "10"],
                  ["5", "5", "10"],
                ],
                "Number bonds to 10",
              ),
            ],
          },
          questions: [
            q1(
              "m2b-bond-01",
              "foundation",
              "Which number bonds with $7$ to make $10$?",
              num(3),
              "3",
              [
                "Think: $7 + \\_\\_ = 10$.",
                "$7 + 3 = 10$, so the bond partner is $3$.",
              ],
            ),
            q1(
              "m2b-bond-02",
              "foundation",
              "What is $6 + 4$?",
              num(10),
              "10",
              [
                "6 and 4 are number bonds of 10.",
                "$6 + 4 = 10$.",
              ],
            ),
            q1(
              "m2b-bond-03",
              "foundation",
              "What is $10 - 8$?",
              num(2),
              "2",
              [
                "Think: $8 + \\_\\_ = 10$.",
                "$8 + 2 = 10$, so $10 - 8 = 2$.",
              ],
            ),
            q1(
              "m2b-bond-04",
              "foundation",
              "What number bonds with $12$ to make $20$?",
              num(8),
              "8",
              [
                "Think: $12 + \\_\\_ = 20$.",
                "$12 + 8 = 20$.",
              ],
            ),
            q1(
              "m2b-bond-05",
              "foundation",
              "What is $9 + 1$?",
              num(10),
              "10",
              [
                "9 and 1 are number bonds of 10.",
                "$9 + 1 = 10$.",
              ],
            ),
            q1(
              "m2b-bond-06",
              "foundation",
              "Which pair of numbers adds up to $10$?",
              mcq(
                ["$7$ and $2$", "$8$ and $2$", "$6$ and $3$", "$9$ and $2$"],
                1,
              ),
              "$8$ and $2$",
              [
                "Check each: $7 + 2 = 9$, $8 + 2 = 10$, $6 + 3 = 9$, $9 + 2 = 11$.",
                "Only $8 + 2 = 10$.",
              ],
            ),
            q1(
              "m2b-bond-07",
              "foundation",
              "What is $20 - 13$?",
              num(7),
              "7",
              [
                "Think: $13 + \\_\\_ = 20$.",
                "$13 + 7 = 20$, so $20 - 13 = 7$.",
              ],
            ),
            q1(
              "m2b-bond-08",
              "standard",
              "What is $15 + 5$?",
              num(20),
              "20",
              [
                "15 and 5 are bonds of 20.",
                "$15 + 5 = 20$.",
              ],
            ),
            q1(
              "m2b-bond-09",
              "standard",
              "What number bonds with $4$ to make $10$?",
              num(6),
              "6",
              [
                "Think: $4 + \\_\\_ = 10$.",
                "$4 + 6 = 10$.",
              ],
            ),
            q1(
              "m2b-bond-10",
              "standard",
              "What is $8 + 7$?",
              num(15),
              "15",
              [
                "Split $7$ into $2 + 5$: $8 + 2 = 10$, then $10 + 5$.",
                "$10 + 5 = 15$.",
              ],
            ),
            q1(
              "m2b-bond-11",
              "standard",
              "What number bonds with $13$ to make $20$?",
              num(7),
              "7",
              [
                "Think: $13 + \\_\\_ = 20$.",
                "$13 + 7 = 20$.",
              ],
            ),
            q1(
              "m2b-bond-12",
              "standard",
              "Which number sentence is correct?",
              mcq(
                ["$9 + 6 = 15$", "$9 + 6 = 14$", "$9 + 6 = 16$", "$9 + 6 = 45$"],
                0,
              ),
              "$9 + 6 = 15$",
              [
                "Split $6$ into $1 + 5$: $9 + 1 = 10$, then $10 + 5 = 15$.",
                "Only $9 + 6 = 15$ is correct.",
              ],
            ),
            q1(
              "m2b-bond-13",
              "standard",
              "What is $18 - 9$?",
              num(9),
              "9",
              [
                "Think: $9 + \\_\\_ = 18$? Easier: $18 - 9$ is half of 18.",
                "$18 - 9 = 9$.",
              ],
            ),
            q1(
              "m2b-bond-14",
              "standard",
              "What number bonds with $5$ to make $12$?",
              num(7),
              "7",
              [
                "Think: $5 + \\_\\_ = 12$.",
                "$5 + 7 = 12$.",
              ],
            ),
            q1(
              "m2b-bond-15",
              "advanced",
              "What is $11 + 9$?",
              num(20),
              "20",
              [
                "11 and 9 are bonds of 20.",
                "$11 + 9 = 20$.",
              ],
            ),
            q1(
              "m2b-bond-16",
              "advanced",
              "If $8 + 5 = 13$, what is $13 - 5$?",
              num(8),
              "8",
              [
                "Subtraction undoes addition (inverse operation).",
                "$13 - 5 = 8$.",
              ],
            ),
            q1(
              "m2b-bond-17",
              "advanced",
              "What is $20 - 7 - 3$?",
              num(10),
              "10",
              [
                "Work left to right: $20 - 7 = 13$.",
                "$13 - 3 = 10$.",
              ],
            ),
            q1(
              "m2b-bond-18",
              "advanced",
              "How many addition facts can be made from the numbers $4$, $6$ and $10$?",
              num(2, "facts"),
              "2 facts",
              [
                "The fact family has two addition facts: $4 + 6$ and $6 + 4$.",
                "The other two facts are subtraction: $10 - 4$ and $10 - 6$.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "shapes-and-data",
      title: "Shapes, Measurement and Data",
      description:
        "Describe properties of 2D and 3D shapes, measure and compare quantities, and collect and read simple data.",
      concepts: [
        makeConcept({
          slug: "shapes",
          title: "2D and 3D Shapes",
          summary:
            "Name shapes and describe their properties: sides, corners, faces and whether they are flat or solid.",
          principles: [
            {
              kind: "definition",
              title: "2D shapes",
              statement:
                "Flat shapes with sides and corners: circle, triangle, square, rectangle, pentagon, hexagon.",
            },
            {
              kind: "definition",
              title: "3D shapes",
              statement:
                "Solid shapes with faces: cube, cuboid, cylinder, cone, sphere. A sphere has no flat faces.",
            },
            {
              kind: "convention",
              title: "Naming polygons",
              statement:
                "A polygon is named by its number of sides: 3 = triangle, 4 = quadrilateral, 5 = pentagon, 6 = hexagon.",
            },
          ],
          lesson: {
            objectives: [
              "Count the sides and corners of 2D shapes",
              "Count the faces of 3D shapes",
              "Name polygons by their number of sides",
              "Match everyday objects to shapes",
            ],
            explanation: [
              "2D shapes are flat. Count their sides and corners: a triangle has 3 of each, a square has 4 equal sides, a rectangle has 4 sides (not all equal).",
              "Polygons are named after their side count: pentagon (5), hexagon (6), octagon (8). A circle has no sides or corners.",
              "3D shapes are solid. Count the flat faces: a cube has 6 square faces, a cuboid has 6 rectangular faces, a cylinder has 2 flat faces and 1 curved surface, a cone has 1 flat face, and a sphere has none.",
            ],
            keyFacts: [
              {
                title: "Sides and corners",
                statement:
                  "Every polygon has the same number of sides and corners.",
              },
              {
                title: "Flat vs curved",
                statement:
                  "Cube, cuboid and pyramid faces are flat; cylinder, cone and sphere have curved surfaces.",
              },
            ],
            workedExample: {
              problem:
                "Aisha draws a shape with 5 sides and 5 corners. What is the shape called?",
              steps: [
                "Count the sides: 5.",
                "A 5-sided polygon is a pentagon.",
              ],
              answer: "Pentagon",
            },
            commonMistakes: [
              "Counting corners but forgetting the circle has none",
              "Calling a rectangle a square — a square needs 4 EQUAL sides",
              "Thinking a sphere has flat faces like a ball's panels",
            ],
            realLifeLink:
              "Road signs are shapes: a stop sign is an octagon and a yield sign is a triangle.",
            diagrams: [
              table(
                ["Shape", "Sides / corners", "Flat or solid"],
                [
                  ["Triangle", "3 sides, 3 corners", "Flat"],
                  ["Square", "4 equal sides, 4 corners", "Flat"],
                  ["Pentagon", "5 sides, 5 corners", "Flat"],
                  ["Hexagon", "6 sides, 6 corners", "Flat"],
                ],
                "Common 2D shapes",
              ),
            ],
          },
          questions: [
            q1(
              "m2b-shape-01",
              "foundation",
              "How many sides does a triangle have?",
              num(3, "sides"),
              "3 sides",
              [
                "A triangle is a 3-sided polygon.",
                "It has 3 sides and 3 corners.",
              ],
            ),
            q1(
              "m2b-shape-02",
              "foundation",
              "How many corners does a rectangle have?",
              num(4, "corners"),
              "4 corners",
              [
                "A rectangle is a 4-sided polygon.",
                "It has 4 corners.",
              ],
            ),
            q1(
              "m2b-shape-03",
              "foundation",
              "Which 2D shape is perfectly round?",
              text(["circle", "a circle"]),
              "circle",
              [
                "A circle has no sides or corners.",
                "It is the round 2D shape.",
              ],
            ),
            q1(
              "m2b-shape-04",
              "foundation",
              "How many flat faces does a cube have?",
              num(6, "faces"),
              "6 faces",
              [
                "A cube is like a dice.",
                "It has 6 flat square faces.",
              ],
            ),
            q1(
              "m2b-shape-05",
              "foundation",
              "Which of these is a 3D shape?",
              mcq(["Square", "Circle", "Cube", "Triangle"], 2),
              "Cube",
              [
                "3D shapes are solid objects with faces.",
                "A cube is solid; square, circle and triangle are flat.",
              ],
            ),
            q1(
              "m2b-shape-06",
              "foundation",
              "How many sides does a square have?",
              num(4, "sides"),
              "4 sides",
              [
                "A square has 4 equal sides.",
                "It also has 4 corners.",
              ],
            ),
            q1(
              "m2b-shape-07",
              "foundation",
              "A tin of beans is shaped like which 3D shape?",
              text(["cylinder", "a cylinder"]),
              "cylinder",
              [
                "A tin can has two flat circular ends and a curved side.",
                "That is a cylinder.",
              ],
            ),
            q1(
              "m2b-shape-08",
              "foundation",
              "How many corners does a triangle have?",
              num(3, "corners"),
              "3 corners",
              [
                "A triangle has 3 sides meeting at 3 points.",
                "Each meeting point is a corner, so 3 corners.",
              ],
            ),
            q1(
              "m2b-shape-09",
              "foundation",
              "Which 2D shape has no corners?",
              text(["circle", "a circle"]),
              "circle",
              [
                "A circle is a continuous curve.",
                "It has no sides and no corners.",
              ],
            ),
            q1(
              "m2b-shape-10",
              "standard",
              "Which 2D shape has 4 equal sides and 4 corners?",
              text(["square", "a square"]),
              "square",
              [
                "A square has 4 sides that are all the same length.",
                "A rectangle has 4 sides but they are not all equal.",
              ],
            ),
            q1(
              "m2b-shape-11",
              "standard",
              "How many flat faces does a cuboid (a box) have?",
              num(6, "faces"),
              "6 faces",
              [
                "A cuboid has 6 flat rectangular faces.",
                "Think of a matchbox or a brick.",
              ],
            ),
            q1(
              "m2b-shape-12",
              "standard",
              "What is the name of a shape with 5 sides?",
              text(["pentagon", "a pentagon"]),
              "pentagon",
              [
                "Polygons are named by side count: 5 sides = pentagon.",
                "It has 5 sides and 5 corners.",
              ],
            ),
            q1(
              "m2b-shape-13",
              "standard",
              "How many flat faces does a cylinder have?",
              num(2, "faces"),
              "2 faces",
              [
                "A cylinder has two flat circular ends.",
                "The curved side is not a flat face.",
              ],
            ),
            q1(
              "m2b-shape-14",
              "standard",
              "Which of these is NOT a 2D shape?",
              mcq(["Square", "Circle", "Triangle", "Cube"], 3),
              "Cube",
              [
                "2D shapes are flat.",
                "A cube is solid (3D); the others are flat.",
              ],
            ),
            q1(
              "m2b-shape-15",
              "standard",
              "How many corners does a pentagon have?",
              num(5, "corners"),
              "5 corners",
              [
                "A pentagon has 5 sides.",
                "Every polygon has the same number of sides and corners: 5.",
              ],
            ),
            q1(
              "m2b-shape-16",
              "standard",
              "How many flat faces does a cone have?",
              num(1, "face"),
              "1 face",
              [
                "A cone has one flat circular base.",
                "The rest is a curved surface coming to a point.",
              ],
            ),
            q1(
              "m2b-shape-17",
              "standard",
              "Which 2D shape has exactly 3 sides and 3 corners?",
              text(["triangle", "a triangle"]),
              "triangle",
              [
                "A 3-sided polygon is a triangle.",
                "It has 3 sides and 3 corners.",
              ],
            ),
            q1(
              "m2b-shape-18",
              "standard",
              "What is the name of a shape with 6 sides?",
              text(["hexagon", "a hexagon"]),
              "hexagon",
              [
                "Polygons are named by side count: 6 sides = hexagon.",
                "A honeycomb cell is hexagon-shaped.",
              ],
            ),
            q1(
              "m2b-shape-19",
              "advanced",
              "Which 3D shape has NO flat faces at all?",
              text(["sphere", "a sphere", "ball"]),
              "sphere",
              [
                "A sphere is round everywhere with no flat surfaces.",
                "A ball is the everyday example.",
              ],
            ),
            q1(
              "m2b-shape-20",
              "advanced",
              "A door is most like which 2D shape?",
              text(["rectangle", "a rectangle"]),
              "rectangle",
              [
                "A door is taller than it is wide, with 4 sides.",
                "Opposite sides are equal but not all four sides are equal, so it is a rectangle.",
              ],
            ),
            q1(
              "m2b-shape-21",
              "advanced",
              "Which 3D shape has exactly 1 flat face and 1 curved surface?",
              text(["cone", "a cone"]),
              "cone",
              [
                "A cone has one flat circular base.",
                "The rest is one curved surface meeting at a point.",
              ],
            ),
            bq({
              key: "m2b-shape-22",
              difficulty: "advanced",
              prompt:
                "Amina draws a shape with 5 sides and 5 corners. (a) What is the shape called? (b) How many corners does it have?",
              answer: text(["pentagon, 5 corners", "pentagon and 5 corners", "a pentagon, 5 corners", "pentagon 5"]),
              finalAnswer: "Pentagon, with 5 corners",
              steps: [
                [
                  "Count the sides: 5 sides means a pentagon.",
                  "Polygons are named by side count.",
                  "M1",
                ],
                [
                  "Every polygon has the same number of sides and corners, so it has 5 corners.",
                  "Give both the name and the corner count.",
                  "A1",
                ],
              ],
              notes: [
                "Award the answer mark only if both the name (pentagon) and 5 corners are given.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "data-handling",
          title: "Collecting and Reading Data",
          summary:
            "Sort objects, record counts with tally marks and read simple pictographs and tables.",
          principles: [
            {
              kind: "definition",
              title: "Data",
              statement:
                "Data is information we collect about things, like how many learners like each fruit.",
            },
            {
              kind: "convention",
              title: "Tally marks",
              statement:
                "Tally marks count objects: four vertical strokes, and the fifth crosses all four (the 'gate of five').",
            },
            {
              kind: "convention",
              title: "Pictograph",
              statement:
                "A pictograph uses pictures or symbols to show data. Always check what ONE picture stands for.",
            },
          ],
          lesson: {
            objectives: [
              "Sort objects by an attribute (colour, shape, type)",
              "Record counts using tally marks",
              "Read a pictograph where one symbol may stand for several items",
              "Compare data in a simple table or chart",
            ],
            explanation: [
              "To collect data, first decide what to count and sort objects into groups. Then record each group with tally marks: $||$ then $|||$, and a group of five is four strokes crossed by a fifth.",
              "A pictograph replaces tally counting with pictures. The key tells you what one picture means — it could be 1 orange or 5 oranges. Multiply the number of pictures by the key value.",
              "Tables list the counts directly. To compare, find the largest and smallest numbers; to find a total, add all the counts.",
            ],
            keyFacts: [
              {
                title: "The gate of five",
                statement:
                  "Five tally marks are written as four vertical lines crossed by a diagonal line.",
              },
              {
                title: "Check the key",
                statement:
                  "In a pictograph, one symbol may represent more than one item — always read the key.",
              },
            ],
            workedExample: {
              problem:
                "A pictograph shows favourite fruits. Each apple picture stands for 2 learners. There are 3 apple pictures and 2 banana pictures. How many learners like apples?",
              steps: [
                "Read the key: 1 apple picture = 2 learners.",
                "Multiply: $3 \\times 2 = 6$ learners like apples.",
                "Bananas: $2 \\times 2 = 4$ learners like bananas.",
              ],
              answer: "6 learners like apples",
            },
            commonMistakes: [
              "Counting pictures without multiplying by the key value",
              "Miscounting tally groups — a crossed group of five is still 5, not 6",
              "Adding all the data when the question only asks for one category",
            ],
            realLifeLink:
              "A head teacher uses a tally chart to count how many learners bring lunch each day.",
            diagrams: [
              table(
                ["Fruit", "Tally marks", "Count"],
                [
                  ["Mangoes", "|||| ||", "7"],
                  ["Oranges", "||||", "4"],
                  ["Bananas", "|||", "3"],
                ],
                "Tally chart of favourite fruits",
              ),
            ],
          },
          questions: [
            q1(
              "m2b-data-01",
              "foundation",
              "What do tally marks help us do?",
              text(["count", "counting", "to count", "counting objects"]),
              "count",
              [
                "Tally marks are a quick way to count objects.",
                "Each mark stands for one object.",
              ],
            ),
            q1(
              "m2b-data-02",
              "foundation",
              "Four tally marks $||||$ stand for how many objects?",
              num(4, "objects"),
              "4 objects",
              [
                "Each tally mark counts as 1.",
                "Four marks = 4 objects.",
              ],
            ),
            q1(
              "m2b-data-03",
              "foundation",
              "Which tool uses pictures to show data?",
              text(["pictograph", "picture graph", "pictogram", "a pictograph"]),
              "pictograph",
              [
                "A pictograph uses pictures or symbols to represent data.",
                "The key tells what each picture stands for.",
              ],
            ),
            q1(
              "m2b-data-04",
              "foundation",
              "In a pictograph each orange picture stands for 1 orange. There are 5 orange pictures. How many oranges are shown?",
              num(5, "oranges"),
              "5 oranges",
              [
                "The key says 1 picture = 1 orange.",
                "$5 \\times 1 = 5$ oranges.",
              ],
            ),
            q1(
              "m2b-data-05",
              "foundation",
              "Of 10 shapes sorted by colour, 4 are red. How many red shapes are there?",
              num(4, "shapes"),
              "4 shapes",
              [
                "The red group has 4 shapes.",
                "Read the count directly for the red group.",
              ],
            ),
            q1(
              "m2b-data-06",
              "foundation",
              "What does a tally chart collect?",
              text(["data", "information", "counts", "numbers"]),
              "data",
              [
                "A tally chart records counts of different groups.",
                "The information it collects is data.",
              ],
            ),
            q1(
              "m2b-data-07",
              "foundation",
              "How many tally marks make one complete group of five?",
              num(5, "marks"),
              "5 marks",
              [
                "A group of five is four vertical strokes crossed by a fifth.",
                "Five tally marks make one group.",
              ],
            ),
            q1(
              "m2b-data-08",
              "standard",
              "In a pictograph each star stands for 3 pencils. There are 4 star pictures. How many pencils are shown?",
              num(12, "pencils"),
              "12 pencils",
              [
                "Read the key: 1 star = 3 pencils.",
                "$4 \\times 3 = 12$ pencils.",
              ],
            ),
            q1(
              "m2b-data-09",
              "standard",
              "A tally chart shows $|||| \\ |||$ — two groups with extra marks. How many objects are there altogether?",
              num(8, "objects"),
              "8 objects",
              [
                "Count: 4 + 4? No — the first group has 5 (the gate of five) and the second has 3.",
                "Total: $5 + 3 = 8$ objects.",
              ],
            ),
            q1(
              "m2b-data-10",
              "standard",
              "A class votes for favourite fruit: oranges 5, mangoes 3, bananas 2. Which fruit is most popular?",
              text(["oranges", "orange", "Oranges"]),
              "oranges",
              [
                "Compare the counts: $5 > 3 > 2$.",
                "Oranges has the highest count.",
              ],
            ),
            q1(
              "m2b-data-11",
              "standard",
              "Using the same votes (oranges 5, mangoes 3, bananas 2), which fruit is least popular?",
              text(["bananas", "banana", "Bananas"]),
              "bananas",
              [
                "The smallest count is 2, which belongs to bananas.",
                "Bananas is least popular.",
              ],
            ),
            q1(
              "m2b-data-12",
              "standard",
              "5 learners like mathematics, 3 like English and 2 like Kiswahili. How many learners were asked?",
              num(10, "learners"),
              "10 learners",
              [
                "Add all the groups: $5 + 3 + 2$.",
                "$5 + 3 + 2 = 10$ learners.",
              ],
            ),
            q1(
              "m2b-data-13",
              "standard",
              "A tally chart shows books read: Monday $||||$, Tuesday $|||$. How many books were read on Monday?",
              num(4, "books"),
              "4 books",
              [
                "Monday's tally is 4 marks.",
                "Each mark is 1 book, so 4 books.",
              ],
            ),
            q1(
              "m2b-data-14",
              "standard",
              "Arrange these counts from most to least: $8$, $3$, $5$.",
              mcq(["$8, 5, 3$", "$3, 5, 8$", "$5, 8, 3$", "$8, 3, 5$"], 0),
              "$8, 5, 3$",
              [
                "Start with the biggest: 8, then 5, then 3.",
                "$8 > 5 > 3$.",
              ],
            ),
            q1(
              "m2b-data-15",
              "advanced",
              "A pictograph shows each ball picture stands for 5 marbles. There are 3 pictures for red and 2 for blue. How many MORE red marbles than blue marbles are shown?",
              num(5, "marbles"),
              "5 marbles",
              [
                "Red: $3 \\times 5 = 15$; blue: $2 \\times 5 = 10$.",
                "Difference: $15 - 10 = 5$ marbles.",
              ],
            ),
            q1(
              "m2b-data-16",
              "advanced",
              "A tally chart has 3 complete groups of 5 and 2 extra marks. What is the total count?",
              num(17, "marks"),
              "17 marks",
              [
                "Three complete groups: $3 \\times 5 = 15$.",
                "Plus 2 extra: $15 + 2 = 17$.",
              ],
            ),
            q1(
              "m2b-data-17",
              "advanced",
              "A class votes for monitor: Amina 6, Baraka 4, Wanjiru 8. Who won, and by how many more votes than Baraka?",
              text(["Wanjiru, 4 more", "Wanjiru by 4", "Wanjiru, 4", "Wanjiru won by 4"]),
              "Wanjiru, 4 more",
              [
                "The highest count is 8 (Wanjiru).",
                "Margin over Baraka: $8 - 4 = 4$ votes.",
              ],
            ),
            bq({
              key: "m2b-data-18",
              difficulty: "advanced",
              prompt:
                "A shopkeeper records orange sales: 5 on Monday, 8 on Tuesday and 6 on Wednesday. What is the total sold, and on which day were the most oranges sold?",
              answer: text(["19 and Tuesday", "19, Tuesday", "Tuesday, 19", "total 19; Tuesday most"]),
              finalAnswer: "19 oranges total; Tuesday had the most",
              steps: [
                [
                  "Total: $5 + 8 + 6 = 19$ oranges.",
                  "Add all three days' sales.",
                  "M1",
                ],
                [
                  "The largest daily count is 8, which is Tuesday.",
                  "Give both the total and the busiest day.",
                  "A1",
                ],
              ],
              notes: [
                "Award the answer mark only if both the total (19) and Tuesday are stated.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
