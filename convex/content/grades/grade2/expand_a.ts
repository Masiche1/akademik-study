import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table, flow } from "../../_bulk.ts";

export const maths2ExpandA: StrandSeed = {
  slug: "everyday-maths",
  title: "Everyday Mathematics",
  subStrands: [
    {
      slug: "operations-beyond-basics",
      title: "Multiplication and Division",
      description:
        "Introduce multiplication as repeated addition and division as sharing or grouping, using numbers within 50.",
      concepts: [
        makeConcept({
          slug: "multiplication-intro",
          title: "Introduction to Multiplication",
          summary:
            "Multiply by counting equal groups, skip counting and arrays, using numbers within 50.",
          principles: [
            {
              kind: "definition",
              title: "Multiplication",
              statement:
                "Multiplication finds the total in equal groups. $3 \\times 4$ means 3 groups of 4, or 4 + 4 + 4.",
            },
            {
              kind: "property",
              title: "Equal groups",
              statement:
                "Multiplication only works with groups that have the SAME number of objects in each group.",
            },
            {
              kind: "property",
              title: "Commutative property",
              statement:
                "The order of the numbers does not change the answer: $3 \\times 4 = 4 \\times 3$.",
            },
          ],
          lesson: {
            objectives: [
              "Write repeated addition as a multiplication sentence",
              "Find totals of equal groups using skip counting",
              "Use arrays (rows and columns) to multiply",
              "Solve simple word problems using multiplication",
            ],
            explanation: [
              "Multiplication is a quick way of adding equal groups. Four bags with 3 oranges in each is 3 + 3 + 3 + 3, which we write as $4 \\times 3 = 12$.",
              "Skip counting helps: counting in 3s (3, 6, 9, 12) is the same as adding 3 each time. Arrays are rows of objects — 3 rows of 4 dots is $3 \\times 4 = 12$ dots.",
              "In word problems, look for 'each', 'every', 'altogether' and 'total'. If every group has the same number, multiply the number of groups by the number in each group.",
            ],
            keyFacts: [
              {
                title: "Times sign",
                statement:
                  "The sign $\\times$ means 'groups of'. $2 \\times 5$ is 2 groups of 5.",
              },
              {
                title: "Multiplying by 1 and 10",
                statement:
                  "Any number times 1 stays the same, and any number times 10 gives a multiple of ten.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru packs 4 packets with 6 pencils in each packet. How many pencils are there altogether?",
              steps: [
                "There are 4 equal groups of 6 pencils.",
                "Repeated addition: 6 + 6 + 6 + 6 = 24.",
                "Multiplication: $4 \\times 6 = 24$ pencils.",
              ],
              answer: "24 pencils",
            },
            commonMistakes: [
              "Multiplying groups that do not have the same number of objects",
              "Adding the two numbers instead of finding the total of equal groups",
              "Forgetting that $3 \\times 4$ and $4 \\times 3$ give the same answer",
            ],
            realLifeLink:
              "A parent buys 5 packs of biscuits with 10 biscuits in each pack; multiplication finds the total quickly.",
            diagrams: [
              table(
                ["Repeated addition", "Multiplication", "Total"],
                [
                  ["5 + 5 + 5", "3 x 5", "15"],
                  ["2 + 2 + 2 + 2", "4 x 2", "8"],
                  ["10 + 10", "2 x 10", "20"],
                ],
                "Repeated addition and multiplication",
              ),
            ],
          },
          questions: [
            q1(
              "m2a-mult-01",
              "foundation",
              "Which sentence shows 3 groups of 4?",
              mcq(["4 + 4 + 4", "3 + 4", "4 x 3 = 7", "3 - 4"], 0),
              "4 + 4 + 4",
              [
                "3 groups of 4 means three lots of 4 added together.",
                "That is $4 + 4 + 4 = 12$, which is $3 \\times 4$.",
              ],
            ),
            q1(
              "m2a-mult-02",
              "foundation",
              "What is $2 \\times 5$?",
              num(10),
              "10",
              [
                "$2 \\times 5$ means 2 groups of 5: $5 + 5$.",
                "$5 + 5 = 10$.",
              ],
            ),
            q1(
              "m2a-mult-03",
              "foundation",
              "A pattern counts in twos: 2, 4, 6, __. What is the next number?",
              num(8),
              "8",
              [
                "The pattern adds 2 each time: $6 + 2$.",
                "The next number is 8.",
              ],
            ),
            q1(
              "m2a-mult-04",
              "foundation",
              "What is $4 \\times 3$?",
              num(12),
              "12",
              [
                "$4 \\times 3$ is 4 groups of 3: $3 + 3 + 3 + 3$.",
                "$3 + 3 + 3 + 3 = 12$.",
              ],
            ),
            q1(
              "m2a-mult-05",
              "foundation",
              "An array has 3 rows with 5 dots in each row. How many dots are there?",
              num(15, "dots"),
              "15 dots",
              [
                "The array shows 3 groups of 5.",
                "$3 \\times 5 = 15$ dots.",
              ],
            ),
            q1(
              "m2a-mult-06",
              "foundation",
              "What is $5 \\times 2$?",
              num(10),
              "10",
              [
                "5 groups of 2: $2 + 2 + 2 + 2 + 2$.",
                "That total is 10.",
              ],
            ),
            q1(
              "m2a-mult-07",
              "foundation",
              "Which multiplication sentence equals $6 + 6 + 6$?",
              mcq(["$6 \\times 3$", "$6 + 3$", "$3 + 3 + 3$", "$6 - 3$"], 0),
              "$6 \\times 3$",
              [
                "There are three 6s, so it is 3 groups of 6.",
                "$6 \\times 3 = 18$ and $6 + 6 + 6 = 18$.",
              ],
            ),
            q1(
              "m2a-mult-08",
              "foundation",
              "A pattern counts in fives: 5, 10, 15, __. What is the next number?",
              num(20),
              "20",
              [
                "The pattern adds 5 each time.",
                "$15 + 5 = 20$.",
              ],
            ),
            q1(
              "m2a-mult-09",
              "foundation",
              "What is $6 \\times 1$?",
              num(6),
              "6",
              [
                "Any number multiplied by 1 stays the same.",
                "$6 \\times 1 = 6$.",
              ],
            ),
            q1(
              "m2a-mult-10",
              "foundation",
              "What is $1 \\times 7$?",
              num(7),
              "7",
              [
                "1 group of 7 is just 7.",
                "$1 \\times 7 = 7$.",
              ],
            ),
            q1(
              "m2a-mult-11",
              "foundation",
              "What is $10 \\times 2$?",
              num(20),
              "20",
              [
                "10 groups of 2: count in 10s — 10, 20.",
                "The total is 20.",
              ],
            ),
            q1(
              "m2a-mult-12",
              "foundation",
              "Which shows repeated addition for $5 \\times 3$?",
              mcq(
                ["$5 + 3$", "$5 + 5 + 5$", "$3 + 3$", "$5 \\times 5$"],
                1,
              ),
              "$5 + 5 + 5$",
              [
                "$5 \\times 3$ is 3 groups of 5.",
                "Three lots of 5 added: $5 + 5 + 5 = 15$.",
              ],
            ),
            q1(
              "m2a-mult-13",
              "standard",
              "Otieno has 4 packets with 6 mangoes in each packet. How many mangoes are there altogether?",
              num(24, "mangoes"),
              "24 mangoes",
              [
                "4 equal groups of 6: $4 \\times 6$.",
                "$4 \\times 6 = 24$ mangoes.",
              ],
            ),
            q1(
              "m2a-mult-14",
              "standard",
              "What is $7 \\times 3$?",
              num(21),
              "21",
              [
                "Skip count in 7s three times: 7, 14, 21.",
                "$7 \\times 3 = 21$.",
              ],
            ),
            q1(
              "m2a-mult-15",
              "standard",
              "What is $8 \\times 2$?",
              num(16),
              "16",
              [
                "8 groups of 2 is the same as doubling 8.",
                "$8 + 8 = 16$, so $8 \\times 2 = 16$.",
              ],
            ),
            q1(
              "m2a-mult-16",
              "standard",
              "What is $6 \\times 4$?",
              num(24),
              "24",
              [
                "$6 \\times 4$ is 4 groups of 6: $6 + 6 + 6 + 6$.",
                "The total is 24.",
              ],
            ),
            q1(
              "m2a-mult-17",
              "standard",
              "A pattern counts in fives: 15, 20, 25, __. What is the missing number?",
              num(30),
              "30",
              [
                "Each number is 5 more than the one before.",
                "$25 + 5 = 30$.",
              ],
            ),
            q1(
              "m2a-mult-18",
              "standard",
              "Which array shows $3 \\times 4$?",
              mcq(
                [
                  "3 rows of 4 dots",
                  "4 rows of 5 dots",
                  "3 rows of 3 dots",
                  "4 rows of 4 dots",
                ],
                0,
              ),
              "3 rows of 4 dots",
              [
                "The first number is the rows, the second is the dots in each row.",
                "3 rows of 4 gives $3 \\times 4 = 12$ dots.",
              ],
            ),
            q1(
              "m2a-mult-19",
              "standard",
              "What is $5 \\times 5$?",
              num(25),
              "25",
              [
                "5 groups of 5: $5 + 5 + 5 + 5 + 5$.",
                "The total is 25.",
              ],
            ),
            q1(
              "m2a-mult-20",
              "standard",
              "There are 3 baskets with 8 mangoes in each basket. How many mangoes are there altogether?",
              num(24, "mangoes"),
              "24 mangoes",
              [
                "3 equal groups of 8: $3 \\times 8$.",
                "$3 \\times 8 = 24$ mangoes.",
              ],
            ),
            q1(
              "m2a-mult-21",
              "standard",
              "Kamau has 6 rows of 5 chairs in his hall. How many chairs are there?",
              num(30, "chairs"),
              "30 chairs",
              [
                "6 equal groups of 5: $6 \\times 5$.",
                "Count in 5s six times: 5, 10, 15, 20, 25, 30.",
              ],
            ),
            bq({
              key: "m2a-mult-22",
              difficulty: "advanced",
              prompt:
                "Amina arranges 4 rows of 7 books on a shelf. She then adds 2 more books on the side. How many books are there altogether?",
              answer: num(30, "books"),
              finalAnswer: "30 books",
              steps: [
                [
                  "First find the books in rows: $4 \\times 7 = 28$.",
                  "Multiply the equal groups first.",
                  "M1",
                ],
                [
                  "Then add the extra 2 books: $28 + 2 = 30$.",
                  "Add the extra books to the total.",
                  "A1",
                ],
              ],
              notes: [
                "Accept working shown as repeated addition $7 + 7 + 7 + 7 + 2$.",
              ],
            }),
            q1(
              "m2a-mult-23",
              "advanced",
              "Which is greater: $6 \\times 3$ or $5 \\times 4$?",
              mcq(["$6 \\times 3$", "$5 \\times 4$", "They are equal", "Cannot tell"], 1),
              "$5 \\times 4$",
              [
                "$6 \\times 3 = 18$ and $5 \\times 4 = 20$.",
                "$5 \\times 4$ is greater because $20 > 18$.",
              ],
            ),
            q1(
              "m2a-mult-24",
              "advanced",
              "What number makes this true: $4 \\times \\_\\_ = 20$?",
              num(5),
              "5",
              [
                "Think: which number of 4s makes 20? Count in 4s: 4, 8, 12, 16, 20.",
                "20 is reached after 5 fours, so the missing number is 5.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "division-intro",
          title: "Introduction to Division",
          summary:
            "Share quantities equally among groups and form equal groups, using numbers within 20.",
          principles: [
            {
              kind: "definition",
              title: "Division",
              statement:
                "Division shares a quantity into equal parts or finds how many equal groups can be made.",
            },
            {
              kind: "definition",
              title: "Sharing",
              statement:
                "Sharing equally means every person or group gets the SAME number, with none left over.",
            },
            {
              kind: "property",
              title: "Inverse of multiplication",
              statement:
                "Division undoes multiplication: if $4 \\times 3 = 12$ then $12 \\div 4 = 3$ and $12 \\div 3 = 4$.",
            },
          ],
          lesson: {
            objectives: [
              "Share objects equally among a number of people",
              "Find how many equal groups can be made",
              "Write division sentences using $\\div$",
              "Spot when objects are left over (remainder)",
            ],
            explanation: [
              "Division has two meanings: sharing equally (12 sweets shared by 3 children gives 4 each) and grouping (12 pencils in groups of 4 makes 3 groups).",
              "We write division with the $\\div$ sign. $12 \\div 3 = 4$ means share 12 into 3 equal parts. Division is the opposite of multiplication.",
              "Sometimes objects are left over — these are the remainder. For example, 11 sweets shared by 3 children gives 3 each with 2 left over.",
            ],
            keyFacts: [
              {
                title: "Division sign",
                statement: "$\\div$ means 'shared equally' or 'how many groups of'.",
              },
              {
                title: "Check by multiplying",
                statement:
                  "Check a division by multiplying: if $12 \\div 3 = 4$, then $4 \\times 3 = 12$.",
              },
            ],
            workedExample: {
              problem:
                "Baraka has 20 mangoes and shares them equally among 4 friends. How many mangoes does each friend get?",
              steps: [
                "Share 20 into 4 equal parts: $20 \\div 4$.",
                "Deal them out one at a time until all are gone: each friend gets 5.",
                "Check: $5 \\times 4 = 20$. Correct.",
              ],
              answer: "5 mangoes each",
            },
            commonMistakes: [
              "Sharing so that groups are not equal — every group must have the same number",
              "Forgetting the objects left over when they cannot be shared equally",
              "Adding instead of sharing when the question says 'shared among'",
            ],
            realLifeLink:
              "When a mother shares chapati equally among her children, she is dividing.",
            diagrams: [
              flow(
                "Steps for a sharing problem",
                [
                  ["Read the question", "Find the total and the number of groups."],
                  ["Deal one at a time", "Give each group one object, repeat."],
                  ["Count what each group has", "That is the answer."],
                  ["Check for leftovers", "Mention any remainder."],
                ],
              ),
            ],
          },
          questions: [
            q1(
              "m2a-div-01",
              "foundation",
              "12 sweets are shared equally among 3 children. How many sweets does each child get?",
              num(4, "sweets"),
              "4 sweets",
              [
                "$12 \\div 3$: deal one sweet to each child in turn.",
                "Each child gets 4 sweets. Check: $4 \\times 3 = 12$.",
              ],
            ),
            q1(
              "m2a-div-02",
              "foundation",
              "What is $8 \\div 2$?",
              num(4),
              "4",
              [
                "Share 8 into 2 equal groups.",
                "Each group has 4.",
              ],
            ),
            q1(
              "m2a-div-03",
              "foundation",
              "15 oranges are packed into bags of 5. How many bags are needed?",
              num(3, "bags"),
              "3 bags",
              [
                "This is grouping: how many groups of 5 in 15?",
                "Count in 5s: 5, 10, 15 — three groups, so 3 bags.",
              ],
            ),
            q1(
              "m2a-div-04",
              "foundation",
              "What is $10 \\div 5$?",
              num(2),
              "2",
              [
                "Share 10 into 5 equal groups.",
                "Each group has 2.",
              ],
            ),
            q1(
              "m2a-div-05",
              "foundation",
              "6 pencils are shared equally between 2 friends. How many pencils does each friend get?",
              num(3, "pencils"),
              "3 pencils",
              [
                "$6 \\div 2$.",
                "Each friend gets 3 pencils.",
              ],
            ),
            q1(
              "m2a-div-06",
              "foundation",
              "Which of these is a division problem?",
              mcq(
                [
                  "Share 10 biscuits equally among 5 children",
                  "Add 10 and 5",
                  "Find 10 times 5",
                  "Count from 10 to 15",
                ],
                0,
              ),
              "Share 10 biscuits equally among 5 children",
              [
                "Division shares a quantity into equal parts.",
                "Sharing equally is the division idea.",
              ],
            ),
            q1(
              "m2a-div-07",
              "foundation",
              "What is $12 \\div 3$?",
              num(4),
              "4",
              [
                "12 shared into 3 equal groups.",
                "Each group has 4. Check: $4 \\times 3 = 12$.",
              ],
            ),
            q1(
              "m2a-div-08",
              "foundation",
              "What is $9 \\div 3$?",
              num(3),
              "3",
              [
                "9 shared into 3 equal groups.",
                "Each group has 3.",
              ],
            ),
            q1(
              "m2a-div-09",
              "foundation",
              "What is $20 \\div 4$?",
              num(5),
              "5",
              [
                "20 shared into 4 equal groups.",
                "Each group has 5. Check: $5 \\times 4 = 20$.",
              ],
            ),
            q1(
              "m2a-div-10",
              "foundation",
              "14 sticks are placed in groups of 7. How many groups are there?",
              num(2, "groups"),
              "2 groups",
              [
                "Grouping: how many 7s in 14?",
                "$7 + 7 = 14$, so there are 2 groups.",
              ],
            ),
            q1(
              "m2a-div-11",
              "foundation",
              "10 biscuits are shared equally among 5 children. How many biscuits does each child get?",
              num(2, "biscuits"),
              "2 biscuits",
              [
                "$10 \\div 5$.",
                "Each child gets 2 biscuits.",
              ],
            ),
            q1(
              "m2a-div-12",
              "foundation",
              "When sharing equally, what must be true about each group?",
              mcq(
                [
                  "Each group has the same number of objects",
                  "Each group has a different number",
                  "The first group gets more",
                  "One group gets all the objects",
                ],
                0,
              ),
              "Each group has the same number of objects",
              [
                "Equal sharing means every group gets the same amount.",
                "If groups differ, the sharing is not equal.",
              ],
            ),
            q1(
              "m2a-div-13",
              "standard",
              "What is $18 \\div 3$?",
              num(6),
              "6",
              [
                "18 shared into 3 equal groups.",
                "Count in 3s: 3, 6, 9, 12, 15, 18 — six groups of 3, so each gets 6.",
              ],
            ),
            q1(
              "m2a-div-14",
              "standard",
              "24 pencils are shared equally among 4 children. How many pencils does each child get?",
              num(6, "pencils"),
              "6 pencils",
              [
                "$24 \\div 4$.",
                "Count in 4s six times to reach 24, so each child gets 6.",
              ],
            ),
            q1(
              "m2a-div-15",
              "standard",
              "What is $16 \\div 4$?",
              num(4),
              "4",
              [
                "16 shared into 4 equal groups.",
                "Each group has 4. Check: $4 \\times 4 = 16$.",
              ],
            ),
            q1(
              "m2a-div-16",
              "standard",
              "11 sweets are shared equally among 3 children. How many sweets are left over?",
              num(2, "sweets"),
              "2 sweets",
              [
                "$11 \\div 3 = 3$ each with some left over.",
                "$3 \\times 3 = 9$, and $11 - 9 = 2$ left over.",
              ],
            ),
            q1(
              "m2a-div-17",
              "standard",
              "17 sticks are placed in groups of 5. How many complete groups can be made?",
              num(3, "groups"),
              "3 groups",
              [
                "Count in 5s up to 17: 5, 10, 15.",
                "Three complete groups of 5, with 2 sticks left over.",
              ],
            ),
            q1(
              "m2a-div-18",
              "standard",
              "Which number makes this true: $12 \\div \\_\\_ = 4$?",
              num(3),
              "3",
              [
                "Think: $\\_\\_ \\times 4 = 12$.",
                "$3 \\times 4 = 12$, so the missing number is 3.",
              ],
            ),
            q1(
              "m2a-div-19",
              "standard",
              "What is $15 \\div 5$?",
              num(3),
              "3",
              [
                "15 shared into 5 equal groups.",
                "Each group has 3. Check: $3 \\times 5 = 15$.",
              ],
            ),
            q1(
              "m2a-div-20",
              "standard",
              "20 learners in a class are split into 4 equal groups for a game. How many learners are in each group?",
              num(5, "learners"),
              "5 learners",
              [
                "$20 \\div 4$.",
                "Each group has 5 learners.",
              ],
            ),
            q1(
              "m2a-div-21",
              "advanced",
              "A class of 24 learners is split into 2 equal groups. Then each group is split into 2 smaller groups. How many learners are in each smallest group?",
              num(6, "learners"),
              "6 learners",
              [
                "First split: $24 \\div 2 = 12$ in each group.",
                "Second split: $12 \\div 2 = 6$ in each smallest group.",
              ],
            ),
            q1(
              "m2a-div-22",
              "advanced",
              "Which division sentence has an answer of 4?",
              mcq(
                ["$20 \\div 5$", "$20 \\div 4$", "$18 \\div 3$", "$16 \\div 2$"],
                0,
              ),
              "$20 \\div 5$",
              [
                "Work out each: $20 \\div 5 = 4$, $20 \\div 4 = 5$, $18 \\div 3 = 6$, $16 \\div 2 = 8$.",
                "Only $20 \\div 5$ gives 4.",
              ],
            ),
            q1(
              "m2a-div-23",
              "advanced",
              "Grace shares 25 sweets equally among 4 friends. How many sweets are left over?",
              num(1, "sweet"),
              "1 sweet",
              [
                "$25 \\div 4 = 6$ each with some left over.",
                "$6 \\times 4 = 24$, and $25 - 24 = 1$ left over.",
              ],
            ),
            bq({
              key: "m2a-div-24",
              difficulty: "advanced",
              prompt:
                "A farmer has 30 eggs. He packs them into cartons of 6 eggs. How many full cartons does he fill, and how many eggs are left over?",
              answer: text([
                "5 cartons and 0 eggs left over",
                "5 full cartons, no eggs left over",
                "5 cartons, 0 left",
              ]),
              finalAnswer: "5 full cartons, 0 eggs left over",
              steps: [
                [
                  "Count in 6s up to 30: 6, 12, 18, 24, 30.",
                  "There are 5 sixes in 30.",
                  "M1",
                ],
                [
                  "$30 \\div 6 = 5$ full cartons, and $30 - 30 = 0$ left over.",
                  "Give the number of cartons and the remainder.",
                  "A1",
                ],
              ],
              notes: [
                "Award the answer mark only if both the cartons and the remainder are stated.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "everyday-numbers",
      title: "Money, Time and Measurement",
      description:
        "Use Kenyan money, tell time and use simple measurements in everyday life.",
      concepts: [
        makeConcept({
          slug: "money",
          title: "Money and Coins",
          summary:
            "Recognise Kenyan coins and notes, add money amounts and make simple payments.",
          principles: [
            {
              kind: "definition",
              title: "Money",
              statement:
                "Money is used to buy things. In Kenya we use shillings (KSh) with coins of 1, 5, 10, 20, 40, 50 and 100 shillings.",
            },
            {
              kind: "convention",
              title: "Coin values",
              statement:
                "Know the value of each coin by its size and number: KSh 1, 5, 10, 20, 40, 50, 100.",
            },
            {
              kind: "principle",
              title: "Counting money",
              statement:
                "Start with the biggest coins and notes, then add the smaller ones to find the total.",
            },
          ],
          lesson: {
            objectives: [
              "Name and state the value of Kenyan coins and notes",
              "Add two or three money amounts",
              "Find the total cost of simple purchases",
              "Know how to write amounts like KSh 25",
            ],
            explanation: [
              "Kenya uses shillings. Coins are 1, 5, 10, 20, 40, 50 and 100 shillings; notes are 50, 100, 200, 500 and 1000 shillings. We write KSh 25 for twenty-five shillings.",
              "To count money, put the biggest coins or notes together first, then add the smaller coins. KSh 100 + KSh 50 + KSh 20 = KSh 170.",
              "When buying, add the prices of the items to find the total. If you pay with a bigger note or coin, the change is what is left over.",
            ],
            keyFacts: [
              {
                title: " Kenyan coins",
                statement:
                  "The seven Kenyan coins are worth 1, 5, 10, 20, 40, 50 and 100 shillings.",
              },
              {
                title: "Add to find the total",
                statement: "Total cost = price of item 1 + price of item 2 + ...",
              },
            ],
            workedExample: {
              problem:
                "Neema buys a pencil for KSh 10 and a rubber for KSh 5. How much does she pay altogether?",
              steps: [
                "Add the two prices: $10 + 5$.",
                "Total = KSh 15.",
                "She pays KSh 15.",
              ],
              answer: "KSh 15",
            },
            commonMistakes: [
              "Mixing up coin values, especially the 20, 40 and 50 shilling coins",
              "Adding the numbers but forgetting to write KSh in the answer",
              "Counting coins one by one instead of using the biggest coins first",
            ],
            realLifeLink:
              "At the market, a buyer adds the cost of tomatoes and onions to know how much money to carry.",
            diagrams: [
              table(
                ["Coin or note", "Value (KSh)"],
                [
                  ["1 shilling coin", "1"],
                  ["10 shilling coin", "10"],
                  ["50 shilling note", "50"],
                  ["100 shilling note", "100"],
                ],
                "Some Kenyan money",
              ),
            ],
          },
          questions: [
            q1(
              "m2a-money-01",
              "foundation",
              "Which Kenyan coin is worth 10 shillings?",
              mcq(
                ["The 1 shilling coin", "The 10 shilling coin", "The 50 shilling coin", "The 100 shilling coin"],
                1,
              ),
              "The 10 shilling coin",
              [
                "Learn the value of each coin.",
                "The 10 shilling coin is worth KSh 10.",
              ],
            ),
            q1(
              "m2a-money-02",
              "foundation",
              "What is KSh 20 + KSh 10?",
              num(30, "KSh"),
              "KSh 30",
              [
                "Add the amounts: $20 + 10$.",
                "The total is KSh 30.",
              ],
            ),
            q1(
              "m2a-money-03",
              "foundation",
              "How much is a KSh 50 note plus a KSh 50 note?",
              num(100, "KSh"),
              "KSh 100",
              [
                "$50 + 50$.",
                "Two fifty-shilling notes make KSh 100.",
              ],
            ),
            q1(
              "m2a-money-04",
              "foundation",
              "Which amount is written correctly?",
              mcq(
                ["KSh 25", "USD 25", "25 dollars", "KES only"],
                0,
              ),
              "KSh 25",
              [
                "Shillings are written as KSh followed by the number.",
                "KSh 25 means twenty-five shillings.",
              ],
            ),
            q1(
              "m2a-money-05",
              "foundation",
              "A mango costs KSh 5 and a banana costs KSh 5. How much do they cost altogether?",
              num(10, "KSh"),
              "KSh 10",
              [
                "Add the prices: $5 + 5$.",
                "Altogether they cost KSh 10.",
              ],
            ),
            q1(
              "m2a-money-06",
              "foundation",
              "What is KSh 10 + KSh 20 + KSh 5?",
              num(35, "KSh"),
              "KSh 35",
              [
                "Add the biggest first: $10 + 20 = 30$, then $30 + 5$.",
                "The total is KSh 35.",
              ],
            ),
            q1(
              "m2a-money-07",
              "foundation",
              "Which coins make KSh 20?",
              mcq(
                [
                  "Two 10 shilling coins",
                  "One 20 shilling coin and one 5 shilling coin",
                  "Four 1 shilling coins",
                  "One 50 shilling coin",
                ],
                0,
              ),
              "Two 10 shilling coins",
              [
                "$10 + 10 = 20$.",
                "Two 10 shilling coins make KSh 20.",
              ],
            ),
            q1(
              "m2a-money-08",
              "foundation",
              "What is KSh 100 - KSh 40?",
              num(60, "KSh"),
              "KSh 60",
              [
                "Subtract the smaller from the bigger.",
                "$100 - 40 = 60$ shillings.",
              ],
            ),
            q1(
              "m2a-money-09",
              "foundation",
              "Which is the largest Kenyan note?",
              mcq(["KSh 50", "KSh 100", "KSh 500", "KSh 1000"], 3),
              "KSh 1000",
              [
                "Notes are 50, 100, 200, 500 and 1000 shillings.",
                "The largest note is KSh 1000.",
              ],
            ),
            q1(
              "m2a-money-10",
              "foundation",
              "Aisha has KSh 30. She buys sweets for KSh 10. How much money does she have left?",
              num(20, "KSh"),
              "KSh 20",
              [
                "Money left = money she had - money spent.",
                "$30 - 10 = 20$ shillings.",
              ],
            ),
            q1(
              "m2a-money-11",
              "foundation",
              "What is KSh 5 + KSh 1?",
              num(6, "KSh"),
              "KSh 6",
              [
                "Add the small coins.",
                "$5 + 1 = 6$ shillings.",
              ],
            ),
            q1(
              "m2a-money-12",
              "foundation",
              "Which coin is worth 1 shilling?",
              mcq(
                ["The smallest coin", "The biggest coin", "A note", "The 100 shilling coin"],
                0,
              ),
              "The smallest coin",
              [
                "The 1 shilling coin is the smallest Kenyan coin.",
                "It is worth KSh 1.",
              ],
            ),
            q1(
              "m2a-money-13",
              "standard",
              "Brian buys a cake for KSh 50 and juice for KSh 20. How much does he pay altogether?",
              num(70, "KSh"),
              "KSh 70",
              [
                "Add the two prices: $50 + 20$.",
                "The total is KSh 70.",
              ],
            ),
            q1(
              "m2a-money-14",
              "standard",
              "What is KSh 100 + KSh 50 + KSh 20?",
              num(170, "KSh"),
              "KSh 170",
              [
                "Add the biggest coins first.",
                "$100 + 50 = 150$, then $150 + 20 = 170$.",
              ],
            ),
            q1(
              "m2a-money-15",
              "standard",
              "Faith pays for a KSh 40 item with a KSh 100 note. How much change should she get?",
              num(60, "KSh"),
              "KSh 60",
              [
                "Change = amount paid - price.",
                "$100 - 40 = 60$ shillings.",
              ],
            ),
            q1(
              "m2a-money-16",
              "standard",
              "Which set of coins makes KSh 30?",
              mcq(
                ["Three 10 shilling coins", "Six 1 shilling coins", "One 50 shilling coin", "Two 20 shilling coins"],
                0,
              ),
              "Three 10 shilling coins",
              [
                "Check each set: $10 + 10 + 10 = 30$.",
                "Three 10 shilling coins make KSh 30.",
              ],
            ),
            q1(
              "m2a-money-17",
              "standard",
              "A pen costs KSh 15 and a sharpener costs KSh 5. How much change from KSh 25?",
              num(5, "KSh"),
              "KSh 5",
              [
                "First find the total: $15 + 5 = 20$.",
                "Then change: $25 - 20 = 5$ shillings.",
              ],
            ),
            q1(
              "m2a-money-18",
              "standard",
              "What is KSh 40 + KSh 40 + KSh 20?",
              num(100, "KSh"),
              "KSh 100",
              [
                "Add step by step: $40 + 40 = 80$, then $80 + 20$.",
                "The total is KSh 100.",
              ],
            ),
            q1(
              "m2a-money-19",
              "standard",
              "John has two KSh 50 notes. How much money does he have?",
              num(100, "KSh"),
              "KSh 100",
              [
                "$50 + 50$.",
                "He has KSh 100.",
              ],
            ),
            q1(
              "m2a-money-20",
              "standard",
              "A loaf of bread costs KSh 30 and milk costs KSh 45. How much do they cost together?",
              num(75, "KSh"),
              "KSh 75",
              [
                "Add the prices: $30 + 45$.",
                "The total is KSh 75.",
              ],
            ),
            q1(
              "m2a-money-21",
              "standard",
              "Which is more: KSh 50 or KSh 40 + KSh 5?",
              mcq(["KSh 50", "KSh 40 + KSh 5", "They are equal", "Cannot tell"], 0),
              "KSh 50",
              [
                "$40 + 5 = 45$, and $50 > 45$.",
                "KSh 50 is more than KSh 45.",
              ],
            ),
            bq({
              key: "m2a-money-22",
              difficulty: "advanced",
              prompt:
                "Mama Njeri buys a dress for KSh 200 and a headscarf for KSh 50. She pays with a KSh 500 note. How much change does she receive?",
              answer: num(250, "KSh"),
              finalAnswer: "KSh 250",
              steps: [
                [
                  "Total cost: $200 + 50 = 250$.",
                  "Add the prices of both items.",
                  "M1",
                ],
                [
                  "Change: $500 - 250 = 250$.",
                  "Subtract the total cost from the amount paid.",
                  "A1",
                ],
              ],
              notes: ["Accept correct answers reached by counting up from 250 to 500."],
            }),
            q1(
              "m2a-money-23",
              "advanced",
              "Peter wants to buy a toy for KSh 60. Which coins could he use to pay exactly?",
              mcq(
                [
                  "One 50 shilling coin and two 5 shilling coins",
                  "One 100 shilling coin",
                  "Four 10 shilling coins",
                  "Two 20 shilling coins and one 10 shilling coin",
                ],
                0,
              ),
              "One 50 shilling coin and two 5 shilling coins",
              [
                "Check each option: $50 + 5 + 5 = 60$, but $100$, $40$ and $50$ do not equal 60.",
                "That combination makes exactly KSh 60.",
              ],
            ),
            q1(
              "m2a-money-24",
              "advanced",
              "Aisha saved KSh 150. She spent KSh 60 on books. How much more does she need to buy a bag costing KSh 120?",
              num(30, "KSh"),
              "KSh 30",
              [
                "Money left after books: $150 - 60 = 90$.",
                "Still needed: $120 - 90 = 30$ shillings.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "time-and-calendar",
          title: "Time and Calendar",
          summary:
            "Know the days of the week and months of the year, and tell time to the hour and half hour.",
          principles: [
            {
              kind: "convention",
              title: "Days of the week",
              statement:
                "There are 7 days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
            },
            {
              kind: "convention",
              title: "Months of the year",
              statement:
                "There are 12 months: January to December.",
            },
            {
              kind: "convention",
              title: "Telling time",
              statement:
                "At 'o'clock' the long hand points to 12. At half past, the long hand points to 6.",
            },
          ],
          lesson: {
            objectives: [
              "List the days of the week and months of the year in order",
              "Tell time to the hour (o'clock) and half hour",
              "Know which day comes before or after a given day",
              "Sequence daily events using time words",
            ],
            explanation: [
              "A week has 7 days starting Monday and ending Sunday. A year has 12 months starting January and ending December.",
              "An analogue clock has a short hand (hour) and a long hand (minutes). When the long hand points to 12 it is o'clock; when it points to 6 it is half past the hour.",
              "Days and time help us plan: school starts Monday, market day may be Saturday, and we eat lunch at half past twelve.",
            ],
            keyFacts: [
              {
                title: "7 days, 12 months",
                statement: "A week = 7 days; a year = 12 months.",
              },
              {
                title: "Clock hands",
                statement:
                  "Long hand on 12 = o'clock; long hand on 6 = half past; short hand shows the hour.",
              },
            ],
            workedExample: {
              problem:
                "If today is Wednesday, what day was yesterday and what day is tomorrow?",
              steps: [
                "Yesterday is the day before Wednesday: Tuesday.",
                "Tomorrow is the day after Wednesday: Thursday.",
              ],
              answer: "Yesterday: Tuesday; tomorrow: Thursday",
            },
            commonMistakes: [
              "Starting the week on Sunday when the Kenyan school week starts Monday",
              "Mixing up 'half past' and 'o'clock' — check where the long hand points",
              "Forgetting there are 12 months, not 10 or 13",
            ],
            realLifeLink:
              "Families plan the week around market day (often Saturday) and church day (often Sunday).",
            diagrams: [
              flow(
                "Days of the school week",
                [
                  ["Monday", "First school day."],
                  ["Tuesday", "Second day."],
                  ["Wednesday", "Middle of the week."],
                  ["Thursday", "Fourth day."],
                  ["Friday", "Last school day."],
                ],
              ),
            ],
          },
          questions: [
            q1(
              "m2a-time-01",
              "foundation",
              "How many days are there in a week?",
              num(7, "days"),
              "7 days",
              ["A week has 7 days.", "Monday to Sunday is 7 days."],
            ),
            q1(
              "m2a-time-02",
              "foundation",
              "Which day comes after Friday?",
              text(["Saturday", "saturday"]),
              "Saturday",
              [
                "The week order is Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
                "The day after Friday is Saturday.",
              ],
            ),
            q1(
              "m2a-time-03",
              "foundation",
              "How many months are there in a year?",
              num(12, "months"),
              "12 months",
              ["A year has 12 months.", "January to December is 12 months."],
            ),
            q1(
              "m2a-time-04",
              "foundation",
              "The long hand of a clock points to 12 and the short hand points to 3. What time is it?",
              text(["3 o'clock", "3 o’clock", "three o'clock", "3:00", "3 o clock", "3"]),
              "3 o'clock",
              [
                "Long hand on 12 means o'clock.",
                "Short hand on 3 means 3 o'clock.",
              ],
            ),
            q1(
              "m2a-time-05",
              "foundation",
              "Which month comes first in the year?",
              text(["January", "january"]),
              "January",
              [
                "The year starts in January.",
                "Months run January to December.",
              ],
            ),
            q1(
              "m2a-time-06",
              "foundation",
              "If today is Monday, what day was yesterday?",
              text(["Sunday", "sunday"]),
              "Sunday",
              [
                "Yesterday is the day before Monday.",
                "Sunday is the last day of the week, before Monday.",
              ],
            ),
            q1(
              "m2a-time-07",
              "foundation",
              "When the long hand points to 6, the time is __ the hour.",
              text(["half past", "half-past", "half past the", "half"]),
              "half past",
              [
                "Long hand on 6 means half past.",
                "The short hand shows which hour.",
              ],
            ),
            q1(
              "m2a-time-08",
              "foundation",
              "Which day is the middle of the week?",
              text(["Wednesday", "wednesday"]),
              "Wednesday",
              [
                "Monday to Friday are the school days.",
                "Wednesday is the middle day.",
              ],
            ),
            q1(
              "m2a-time-09",
              "foundation",
              "The short hand points to 8 and the long hand points to 12. What time is it?",
              text(["8 o'clock", "8 o’clock", "eight o'clock", "8:00", "8 o clock", "8"]),
              "8 o'clock",
              [
                "Long hand on 12 = o'clock.",
                "Short hand on 8 = 8 o'clock.",
              ],
            ),
            q1(
              "m2a-time-10",
              "foundation",
              "Which month comes after June?",
              text(["July", "july"]),
              "July",
              [
                "Months in order: January, February, March, April, May, June, July...",
                "The month after June is July.",
              ],
            ),
            q1(
              "m2a-time-11",
              "foundation",
              "A clock shows the long hand on 6 and the short hand between 1 and 2. What time is it?",
              text(["half past 1", "half past one", "1:30", "half past 1 o'clock", "half past one o'clock"]),
              "half past 1",
              [
                "Long hand on 6 = half past.",
                "Short hand past 1 = half past 1.",
              ],
            ),
            q1(
              "m2a-time-12",
              "foundation",
              "How many days are there from Monday to Friday?",
              num(5, "days"),
              "5 days",
              [
                "Monday, Tuesday, Wednesday, Thursday, Friday.",
                "That is 5 school days.",
              ],
            ),
            q1(
              "m2a-time-13",
              "standard",
              "If today is Thursday, what day will it be 2 days from now?",
              text(["Saturday", "saturday"]),
              "Saturday",
              [
                "Count forward 2 days: Friday is 1 day, Saturday is 2 days.",
                "2 days from Thursday is Saturday.",
              ],
            ),
            q1(
              "m2a-time-14",
              "standard",
              "Which month comes between March and May?",
              text(["April", "april"]),
              "April",
              [
                "Months in order: March, April, May.",
                "April is between March and May.",
              ],
            ),
            q1(
              "m2a-time-15",
              "standard",
              "School starts at 8 o'clock and ends at 3 o'clock. How many hours is school?",
              num(7, "hours"),
              "7 hours",
              [
                "Count from 8 to 3: 8, 9, 10, 11, 12, 1, 2, 3.",
                "That is 7 hours.",
              ],
            ),
            q1(
              "m2a-time-16",
              "standard",
              "A clock shows half past 5. Where does the long hand point?",
              mcq(
                ["At the 6", "At the 12", "At the 3", "At the 9"],
                0,
              ),
              "At the 6",
              [
                "Half past means the long hand points to 6.",
                "The short hand shows the hour (5).",
              ],
            ),
            q1(
              "m2a-time-17",
              "standard",
              "Which day comes before Sunday?",
              text(["Saturday", "saturday"]),
              "Saturday",
              [
                "The week ends Sunday.",
                "The day before Sunday is Saturday.",
              ],
            ),
            q1(
              "m2a-time-18",
              "standard",
              "A clock shows the short hand on 10 and the long hand on 6. What time is it?",
              text(["half past 10", "half past ten", "10:30", "half past 10 o'clock"]),
              "half past 10",
              [
                "Long hand on 6 = half past.",
                "Short hand on 10 = half past 10.",
              ],
            ),
            q1(
              "m2a-time-19",
              "standard",
              "If today is Friday, what day will it be tomorrow?",
              text(["Saturday", "saturday"]),
              "Saturday",
              [
                "Tomorrow is the day after Friday.",
                "Friday is followed by Saturday.",
              ],
            ),
            q1(
              "m2a-time-20",
              "standard",
              "Which list shows the months in the correct order?",
              mcq(
                [
                  "January, February, March, April, May",
                  "May, April, March, February, January",
                  "January, March, February, April, May",
                  "February, January, March, April, May",
                ],
                0,
              ),
              "January, February, March, April, May",
              [
                "Months start in January and go in order.",
                "January, February, March, April, May is correct.",
              ],
            ),
            q1(
              "m2a-time-21",
              "advanced",
              "Wanjiku wakes up at 6 o'clock and leaves for school at 7 o'clock. How many hours is that?",
              num(1, "hour"),
              "1 hour",
              [
                "From 6 o'clock to 7 o'clock is one hour.",
                "She has 1 hour before leaving.",
              ],
            ),
            q1(
              "m2a-time-22",
              "advanced",
              "If today is Tuesday, what day was 3 days ago?",
              text(["Saturday", "saturday"]),
              "Saturday",
              [
                "Count backwards: Monday is 1 day ago, Sunday is 2 days ago, Saturday is 3 days ago.",
                "3 days before Tuesday is Saturday.",
              ],
            ),
            q1(
              "m2a-time-23",
              "advanced",
              "The long hand of a clock points to 6 and the short hand points to 4. What time is it?",
              text(["half past 4", "half past four", "4:30", "half past 4 o'clock"]),
              "half past 4",
              [
                "Long hand on 6 means half past the hour.",
                "Short hand on 4 means it is half past 4.",
              ],
            ),
            bq({
              key: "m2a-time-24",
              difficulty: "advanced",
              prompt:
                "Amina's birthday is on Saturday. Today is Wednesday. How many days until her birthday?",
              answer: num(3, "days"),
              finalAnswer: "3 days",
              steps: [
                [
                  "Count forward from Wednesday: Thursday is 1 day, Friday is 2 days, Saturday is 3 days.",
                  "Count each day carefully.",
                  "M1",
                ],
                [
                  "Her birthday is 3 days away.",
                  "Give the total number of days.",
                  "A1",
                ],
              ],
              notes: ["Accept '3' if unit days is understood from the question."],
            }),
          ],
        }),
        makeConcept({
          slug: "measurement-and-shapes",
          title: "Measurement, Shapes and Data",
          summary:
            "Measure length, weight and capacity using standard units, name 2D and 3D shapes, and read simple data.",
          principles: [
            {
              kind: "convention",
              title: "Units of measurement",
              statement:
                "Length uses centimetres (cm) and metres (m); weight uses grams (g) and kilograms (kg); capacity uses litres (L).",
            },
            {
              kind: "definition",
              title: "2D shapes",
              statement:
                "Flat shapes: circle, square, rectangle, triangle. They have only length and width.",
            },
            {
              kind: "definition",
              title: "3D shapes",
              statement:
                "Solid shapes: sphere (ball), cube, cuboid (box), cylinder, cone. They have length, width and height.",
            },
          ],
          lesson: {
            objectives: [
              "Measure length with a ruler in cm and compare objects",
              "Estimate and compare weight using g and kg",
              "Name common 2D and 3D shapes",
              "Read simple data from a tally chart or pictograph",
            ],
            explanation: [
              "We measure length with a ruler in centimetres or metres. A pencil may be 15 cm long; a door is about 2 m tall. Weight is measured in grams for light things and kilograms for heavy things.",
              "2D shapes are flat (circle, square, rectangle, triangle). 3D shapes are solid objects you can hold (sphere, cube, cuboid, cylinder, cone).",
              "Data handling means collecting and reading information. A tally chart uses marks to count; a pictograph uses pictures where one picture may stand for several items.",
            ],
            keyFacts: [
              {
                title: "Standard units",
                statement: "100 cm = 1 m; 1000 g = 1 kg.",
              },
              {
                title: "Flat vs solid",
                statement:
                  "2D shapes are flat drawings; 3D shapes are objects with thickness.",
              },
            ],
            workedExample: {
              problem:
                "A ruler shows a pencil is 12 cm long. A crayon is 8 cm long. How much longer is the pencil?",
              steps: [
                "Difference = longer - shorter: $12 - 8$.",
                "$12 - 8 = 4$ cm.",
              ],
              answer: "4 cm longer",
            },
            commonMistakes: [
              "Mixing up grams and kilograms — a bag of flour is heavy, use kg",
              "Calling a flat drawing of a box a cube — a cube is a solid 3D shape",
              "Reading a pictograph without checking what one picture represents",
            ],
            realLifeLink:
              "A tailor measures cloth in metres and a shopkeeper weighs sugar in kilograms.",
            diagrams: [
              table(
                ["Shape", "Flat or solid", "Example"],
                [
                  ["Circle", "Flat (2D)", "Plate drawing"],
                  ["Square", "Flat (2D)", "Window drawing"],
                  ["Cube", "Solid (3D)", "Dice"],
                  ["Sphere", "Solid (3D)", "Ball"],
                ],
                "Common shapes",
              ),
            ],
          },
          questions: [
            q1(
              "m2a-measure-01",
              "foundation",
              "What unit do we use to measure the length of a pencil?",
              mcq(["Centimetres (cm)", "Kilograms (kg)", "Litres (L)", "Hours"], 0),
              "Centimetres (cm)",
              [
                "Length is measured in cm or m.",
                "A pencil is short, so centimetres are used.",
              ],
            ),
            q1(
              "m2a-measure-02",
              "foundation",
              "A ball is an example of which 3D shape?",
              text(["sphere", "ball", "circle"]),
              "sphere",
              [
                "A ball is round in every direction — a sphere.",
                "A circle is flat; a sphere is solid.",
              ],
            ),
            q1(
              "m2a-measure-03",
              "foundation",
              "Which shape has 4 equal sides and 4 corners?",
              text(["square", "rectangle", "triangle"]),
              "square",
              [
                "A square has 4 equal sides.",
                "A rectangle has 4 sides but not all equal.",
              ],
            ),
            q1(
              "m2a-measure-04",
              "foundation",
              "A dice is shaped like which 3D shape?",
              text(["cube", "sphere", "cylinder", "cone"]),
              "cube",
              [
                "A dice has 6 flat square faces.",
                "That is a cube.",
              ],
            ),
            q1(
              "m2a-measure-05",
              "foundation",
              "Which is heavier: 1 kg of rice or 500 g of sugar?",
              mcq(["1 kg of rice", "500 g of sugar", "They are equal", "Cannot tell"], 0),
              "1 kg of rice",
              [
                "1 kg = 1000 g, which is more than 500 g.",
                "The rice is heavier.",
              ],
            ),
            q1(
              "m2a-measure-06",
              "foundation",
              "How many centimetres are there in 1 metre?",
              num(100, "cm"),
              "100 cm",
              ["100 cm = 1 m.", "A metre is 100 centimetres."],
            ),
            q1(
              "m2a-measure-07",
              "foundation",
              "A pencil is 15 cm long. A crayon is 10 cm long. Which is longer?",
              text(["pencil", "the pencil"]),
              "pencil",
              [
                "Compare the lengths: $15 > 10$.",
                "The pencil is longer by 5 cm.",
              ],
            ),
            q1(
              "m2a-measure-08",
              "foundation",
              "A traffic cone is shaped like which 3D shape?",
              text(["cone", "sphere", "cube", "cuboid"]),
              "cone",
              [
                "A cone has a circular base and comes to a point.",
                "A traffic cone is cone-shaped.",
              ],
            ),
            q1(
              "m2a-measure-09",
              "foundation",
              "Which shape is flat and has 3 sides?",
              text(["triangle", "square", "circle", "rectangle"]),
              "triangle",
              [
                "A triangle has 3 sides and 3 corners.",
                "It is a flat 2D shape.",
              ],
            ),
            q1(
              "m2a-measure-10",
              "foundation",
              "A bottle of water holds 1 ___.",
              text(["litre", "litres", "L", "liter"]),
              "litre",
              [
                "Capacity is measured in litres.",
                "A bottle holds about 1 litre.",
              ],
            ),
            q1(
              "m2a-measure-11",
              "foundation",
              "Which unit measures weight?",
              mcq(["Grams (g)", "Centimetres (cm)", "Litres (L)", "Days"], 0),
              "Grams (g)",
              [
                "Weight uses grams and kilograms.",
                "Length uses cm/m; capacity uses litres.",
              ],
            ),
            q1(
              "m2a-measure-12",
              "foundation",
              "A ruler is the best tool to measure ___.",
              text(["length", "weight", "capacity", "time"]),
              "length",
              [
                "A ruler measures length in cm.",
                "Scales measure weight; jugs measure capacity.",
              ],
            ),
            q1(
              "m2a-measure-13",
              "standard",
              "A rope is 50 cm long. A stick is 30 cm long. How much longer is the rope?",
              num(20, "cm"),
              "20 cm",
              [
                "Difference = $50 - 30$.",
                "The rope is 20 cm longer.",
              ],
            ),
            q1(
              "m2a-measure-14",
              "standard",
              "Which is longer: 80 cm or 1 m?",
              mcq(["1 m", "80 cm", "They are equal", "Cannot tell"], 0),
              "1 m",
              [
                "1 m = 100 cm, and $100 > 80$.",
                "1 metre is longer than 80 cm.",
              ],
            ),
            q1(
              "m2a-measure-15",
              "standard",
              "A bag of maize weighs 2 kg. How many grams is that?",
              num(2000, "g"),
              "2000 g",
              [
                "1 kg = 1000 g, so $2 \\times 1000$.",
                "2 kg = 2000 g.",
              ],
            ),
            q1(
              "m2a-measure-16",
              "standard",
              "In a tally chart, what does |||| with a diagonal line (the 5th mark) represent?",
              num(5),
              "5",
              [
                "Four vertical marks plus one diagonal make a bundle.",
                "That bundle counts as 5.",
              ],
            ),
            q1(
              "m2a-measure-17",
              "standard",
              "Which object is most likely to weigh about 1 kg?",
              mcq(
                ["A bag of sugar", "A feather", "A pencil", "An egg"],
                0,
              ),
              "A bag of sugar",
              [
                "A bag of sugar is heavy — about 1 kg.",
                "Feathers, pencils and eggs are much lighter.",
              ],
            ),
            q1(
              "m2a-measure-18",
              "standard",
              "A jug holds 2 litres of water. How many 500 ml cups can it fill?",
              num(4, "cups"),
              "4 cups",
              [
                "2 litres = 2000 ml; one cup is 500 ml.",
                "$2000 \\div 500 = 4$ cups.",
              ],
            ),
            q1(
              "m2a-measure-19",
              "standard",
              "Which is a flat (2D) shape?",
              mcq(["Circle", "Sphere", "Cube", "Cylinder"], 0),
              "Circle",
              [
                "A circle is flat — it has only length and width.",
                "Sphere, cube and cylinder are solid 3D shapes.",
              ],
            ),
            q1(
              "m2a-measure-20",
              "standard",
              "A piece of string is 25 cm and another is 35 cm. What is their total length?",
              num(60, "cm"),
              "60 cm",
              [
                "Add the lengths: $25 + 35$.",
                "Together they are 60 cm.",
              ],
            ),
            q1(
              "m2a-measure-21",
              "advanced",
              "A door is 2 m tall. How many centimetres is that?",
              num(200, "cm"),
              "200 cm",
              [
                "1 m = 100 cm, so $2 \\times 100$.",
                "2 m = 200 cm.",
              ],
            ),
            q1(
              "m2a-measure-22",
              "advanced",
              "A pictograph shows fruits where one picture = 4 fruits. If there are 3 pictures for oranges, how many oranges are there?",
              num(12, "oranges"),
              "12 oranges",
              [
                "One picture stands for 4 oranges.",
                "$3 \\times 4 = 12$ oranges.",
              ],
            ),
            q1(
              "m2a-measure-23",
              "advanced",
              "Which shape has a curved surface and two flat circular ends?",
              text(["cylinder", "cone", "sphere", "cube"]),
              "cylinder",
              [
                "A cylinder has two circular ends and a curved side.",
                "Examples: a tin can, a pipe.",
              ],
            ),
            bq({
              key: "m2a-measure-24",
              difficulty: "advanced",
              prompt:
                "Wanjiru measures her ribbon as 45 cm. She cuts off 18 cm for a gift. How many centimetres of ribbon does she have left, and is that more or less than half a metre?",
              answer: text([
                "27 cm, less than half a metre",
                "27 cm left, less than 50 cm",
                "27 cm, less",
              ]),
              finalAnswer: "27 cm left — less than half a metre",
              steps: [
                [
                  "Remaining length: $45 - 18 = 27$ cm.",
                  "Subtract the piece cut off from the original length.",
                  "M1",
                ],
                [
                  "Half a metre = 50 cm; $27 < 50$, so it is less than half a metre.",
                  "Compare with half of 100 cm.",
                  "A1",
                ],
              ],
              notes: [
                "Both the length and the comparison must be stated for full marks.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
