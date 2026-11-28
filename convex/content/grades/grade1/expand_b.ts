import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table, flow } from "../../_bulk.ts";

export const maths1ExpandB: StrandSeed = {
  slug: "numbers-and-operations",
  title: "Numbers, Operations and Everyday Maths",
  subStrands: [
    {
      slug: "numbers-operations-20",
      title: "Numbers and Operations",
      description:
        "Read tens and ones, add and subtract within 20, and work out missing numbers.",
      concepts: [
        makeConcept({
          slug: "tens-and-ones",
          title: "Tens and Ones",
          summary:
            "Split two-digit numbers into tens and ones and use this to add and subtract.",
          principles: [
            {
              kind: "definition",
              title: "Place value",
              statement:
                "In a two-digit number, the first digit tells how many tens and the second digit tells how many ones.",
            },
            {
              kind: "convention",
              title: "Tens and ones",
              statement:
                "47 means 4 tens and 7 ones; 90 means 9 tens and 0 ones; 100 means 10 tens.",
            },
          ],
          lesson: {
            objectives: [
              "Say how many tens and how many ones are in a two-digit number",
              "Write a number when told its tens and ones",
              "Add or subtract a multiple of ten, like $46 + 30$ or $58 - 20$",
            ],
            explanation: [
              "Every two-digit number is made of tens and ones. The tens digit shows groups of ten; the ones digit shows single ones. 35 is 3 tens (30) and 5 ones (5), so $30 + 5 = 35$.",
              "Numbers like 50, 60, 70 are easy: they are whole tens, so the ones digit is 0.",
              "To add tens, add to the tens only: $46 + 30$ means $40 + 30 = 70$ and $70 + 6 = 76$. To subtract tens, take away from the tens: $58 - 20 = 38$.",
            ],
            keyFacts: [
              {
                title: "Tens are bundles of ten",
                statement:
                  "1 ten is 10, 2 tens is 20, 3 tens is 30, and so on up to 10 tens, which is 100.",
              },
              {
                title: "Adding tens",
                statement:
                  "To add 30 to a number, add 3 to the tens digit and keep the ones digit the same.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru has $62$ KSh. Her mother gives her $30$ KSh more. How much does she have now?",
              steps: [
                "$62$ is 6 tens and 2 ones; $30$ is 3 tens.",
                "Add the tens: $60 + 30 = 90$, then keep the 2 ones: $90 + 2 = 92$.",
              ],
              answer: "92 KSh",
            },
            commonMistakes: [
              "Reading the ones digit before the tens digit (saying 'sixty-three' as 'three-sixty')",
              "Adding tens and ones together, like $46 + 30 = 76$ written as $4 + 6 + 3 + 0$ wrongly giving $13$",
              "Forgetting that 10 tens make 100, not 101",
            ],
            realLifeLink:
              "Market sellers count money in bundles of ten shillings, so understanding tens helps them add prices quickly.",
            diagrams: [
              table(
                ["Number", "Tens", "Ones"],
                [
                  ["35", "3", "5"],
                  ["58", "5", "8"],
                  ["70", "7", "0"],
                  ["94", "9", "4"],
                ],
                "Splitting two-digit numbers into tens and ones",
              ),
            ],
          },
          questions: [
            q1(
              "m1b-tens-01",
              "foundation",
              "How many tens and how many ones are in the number 45?",
              mcq(["4 tens and 5 ones", "5 tens and 4 ones", "4 tens and 0 ones", "45 tens"], 0),
              "4 tens and 5 ones",
              [
                "4 is in the tens place and 5 is in the ones place.",
                "45 = 4 tens and 5 ones.",
              ],
            ),
            q1(
              "m1b-tens-02",
              "foundation",
              "How many tens are in the number 80?",
              num(8),
              "8 tens",
              [
                "80 has 8 in the tens place.",
                "80 = 8 tens and 0 ones.",
              ],
            ),
            q1(
              "m1b-tens-03",
              "foundation",
              "Write the number that has 6 tens and 3 ones.",
              num(63),
              "63",
              [
                "6 tens is 60 and 3 ones is 3.",
                "60 + 3 = 63.",
              ],
            ),
            q1(
              "m1b-tens-04",
              "foundation",
              "Which number is made of 2 tens and 9 ones?",
              mcq(["29", "92", "20", "209"], 0),
              "29",
              [
                "2 tens is 20 and 9 ones is 9.",
                "20 + 9 = 29.",
              ],
            ),
            q1(
              "m1b-tens-05",
              "foundation",
              "What is 10 tens?",
              num(100),
              "100",
              [
                "10 bundles of ten make 100.",
                "10 tens = 100.",
              ],
            ),
            q1(
              "m1b-tens-06",
              "foundation",
              "The number 57 is the same as which addition?",
              mcq(["$50 + 7$", "$5 + 7$", "$70 + 5$", "$57 + 0$"], 0),
              "$50 + 7$",
              [
                "57 is 5 tens and 7 ones.",
                "5 tens is 50, so 57 = $50 + 7$.",
              ],
            ),
            q1(
              "m1b-tens-07",
              "foundation",
              "How many ones are in the number 84?",
              num(4),
              "4 ones",
              [
                "84 has 4 in the ones place.",
                "84 = 8 tens and 4 ones.",
              ],
            ),
            q1(
              "m1b-tens-08",
              "foundation",
              "Which number has 9 tens and 1 one?",
              mcq(["19", "91", "90", "901"], 1),
              "91",
              [
                "9 tens is 90 and 1 one is 1.",
                "90 + 1 = 91.",
              ],
            ),
            q1(
              "m1b-tens-09",
              "standard",
              "Kamau has 3 tens of mangoes and 6 more mangoes. How many mangoes does he have?",
              num(36),
              "36 mangoes",
              [
                "3 tens is 30.",
                "30 + 6 = 36 mangoes.",
              ],
            ),
            q1(
              "m1b-tens-10",
              "standard",
              "Add: $46 + 30 = $?",
              num(76),
              "76",
              [
                "$40 + 30 = 70$; keep the 6 ones.",
                "$70 + 6 = 76$.",
              ],
            ),
            q1(
              "m1b-tens-11",
              "standard",
              "Add: $25 + 40 = $?",
              num(65),
              "65",
              [
                "$20 + 40 = 60$; keep the 5 ones.",
                "$60 + 5 = 65$.",
              ],
            ),
            q1(
              "m1b-tens-12",
              "standard",
              "Subtract: $58 - 20 = $?",
              num(38),
              "38",
              [
                "$50 - 20 = 30$; keep the 8 ones.",
                "$30 + 8 = 38$.",
              ],
            ),
            q1(
              "m1b-tens-13",
              "standard",
              "Subtract: $74 - 40 = $?",
              num(34),
              "34",
              [
                "$70 - 40 = 30$; keep the 4 ones.",
                "$30 + 4 = 34$.",
              ],
            ),
            q1(
              "m1b-tens-14",
              "standard",
              "Amina wrote the number 68 backwards as 86. How much bigger is 86 than 68?",
              num(18),
              "18",
              [
                "86 - 68: $80 - 60 = 20$, but 86 has 6 ones and 68 has 8 ones, so $86 - 68 = 18$.",
                "86 - 68 = 18.",
              ],
            ),
            q1(
              "m1b-tens-15",
              "standard",
              "Which number is 4 tens and 7 ones more than 40?",
              num(47),
              "47",
              [
                "4 tens is 40; add 7 ones.",
                "$40 + 7 = 47$.",
              ],
            ),
            q1(
              "m1b-tens-16",
              "standard",
              "Otieno buys pencils for KSh 50 and a ruler for KSh 20. How much does he spend?",
              num(70),
              "KSh 70",
              [
                "$50 + 20 = 70$; both are whole tens.",
                "He spends KSh 70.",
              ],
            ),
            q1(
              "m1b-tens-17",
              "standard",
              "Which number comes between 79 and 81?",
              num(80),
              "80",
              [
                "79, then 80, then 81.",
                "80 is between 79 and 81.",
              ],
            ),
            bq({
              key: "m1b-tens-18",
              difficulty: "advanced",
              prompt:
                "Wanjiru has $54$ beads. She buys $30$ more beads. How many beads does she have now? Show your working.",
              answer: num(84),
              finalAnswer: "84 beads",
              steps: [
                [
                  "$54$ is 5 tens and 4 ones; $30$ is 3 tens.",
                  "Split the numbers into tens and ones before adding.",
                  "M1",
                ],
                [
                  "$50 + 30 = 80$, then $80 + 4 = 84$.",
                  "Add the tens, then keep the ones.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m1b-tens-19",
              difficulty: "advanced",
              prompt:
                "A bus has $62$ passengers. $20$ passengers get off at the next stop. How many passengers are left?",
              answer: num(42),
              finalAnswer: "42 passengers",
              steps: [
                [
                  "$62$ is 6 tens and 2 ones; take away 2 tens.",
                  "Subtracting tens only changes the tens digit.",
                  "M1",
                ],
                [
                  "$60 - 20 = 40$, then $40 + 2 = 42$.",
                  "The 2 ones stay the same.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-tens-20",
              "advanced",
              "Which is the greatest number: $49$, $94$, $74$, $59$?",
              mcq(["49", "94", "74", "59"], 1),
              "94",
              [
                "Compare the tens first: 9 tens is the most.",
                "94 has 9 tens, more than 4, 7 or 5 tens.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "adding-within-20",
          title: "Adding within 20",
          summary:
            "Add two numbers up to 10 to make a total up to 20, using counting on.",
          principles: [
            {
              kind: "definition",
              title: "Addition",
              statement:
                "Addition means putting two groups together to find how many there are in all.",
            },
            {
              kind: "convention",
              title: "Count on",
              statement:
                "To add, start from the bigger number and count on the smaller number of steps.",
            },
          ],
          lesson: {
            objectives: [
              "Add two numbers whose total is up to 20",
              "Use counting on from the bigger number",
              "Find a missing addend, like $8 + ? = 15$",
            ],
            explanation: [
              "When we add, we join two groups. $7 + 5$ means 7 things and 5 more things, which makes 12 in all.",
              "Counting on is quick: for $7 + 5$, start at 7 and count on 5: 8, 9, 10, 11, 12. The answer is 12.",
              "We can also add by making 10: $8 + 5 = 8 + 2 + 3 = 10 + 3 = 13$.",
            ],
            keyFacts: [
              {
                title: "Count on, don't recount",
                statement:
                  "Start at the bigger number and count on the smaller number of steps instead of counting everything again.",
              },
              {
                title: "Number bonds to 10",
                statement:
                  "Pairs that make 10 are quick facts: $1+9$, $2+8$, $3+7$, $4+6$ and $5+5$.",
              },
            ],
            workedExample: {
              problem: "Baraka has 9 mangoes and buys 6 more. How many mangoes does he have now?",
              steps: [
                "Start at 9 and count on 6: 10, 11, 12, 13, 14, 15.",
                "9 + 6 = 15 mangoes.",
              ],
              answer: "15 mangoes",
            },
            commonMistakes: [
              "Counting from 1 again instead of starting at the bigger number",
              "Losing count when crossing over 10",
              "Reading $8 + 6$ as 8 plus 8 instead of 8 plus 6",
            ],
            realLifeLink:
              "Adding helps when sharing sweets with a friend or counting the total number of children in two classes.",
            diagrams: [
              table(
                ["Addition", "Count on from", "Answer"],
                [
                  ["7 + 5", "7", "12"],
                  ["9 + 6", "9", "15"],
                  ["8 + 4", "8", "12"],
                  ["6 + 7", "7", "13"],
                ],
                "Adding by counting on",
              ),
            ],
          },
          questions: [
            q1(
              "m1b-add-01",
              "foundation",
              "What is $3 + 4$?",
              num(7),
              "7",
              [
                "Count on 4 from 3: 4, 5, 6, 7.",
                "$3 + 4 = 7$.",
              ],
            ),
            q1(
              "m1b-add-02",
              "foundation",
              "What is $5 + 2$?",
              num(7),
              "7",
              [
                "Start at 5 and count on 2: 6, 7.",
                "$5 + 2 = 7$.",
              ],
            ),
            q1(
              "m1b-add-03",
              "foundation",
              "Amina has 4 pencils and buys 3 more. How many pencils does she have?",
              num(7),
              "7 pencils",
              [
                "$4 + 3 = 7$.",
                "She has 7 pencils.",
              ],
            ),
            q1(
              "m1b-add-04",
              "foundation",
              "What is $6 + 3$?",
              num(9),
              "9",
              [
                "Count on 3 from 6: 7, 8, 9.",
                "$6 + 3 = 9$.",
              ],
            ),
            q1(
              "m1b-add-05",
              "foundation",
              "What is $2 + 8$?",
              num(10),
              "10",
              [
                "$2 + 8$ is a number bond to 10.",
                "The answer is 10.",
              ],
            ),
            q1(
              "m1b-add-06",
              "foundation",
              "Which addition makes 10?",
              mcq(["$4 + 4$", "$5 + 5$", "$6 + 3$", "$7 + 2$"], 1),
              "$5 + 5$",
              [
                "$5 + 5 = 10$.",
                "The other sums are 8, 9 and 9.",
              ],
            ),
            q1(
              "m1b-add-07",
              "foundation",
              "What is $7 + 2$?",
              num(9),
              "9",
              [
                "Count on 2 from 7: 8, 9.",
                "$7 + 2 = 9$.",
              ],
            ),
            q1(
              "m1b-add-08",
              "foundation",
              "Kamau has 8 balls and gets 1 more. How many balls does he have?",
              num(9),
              "9 balls",
              [
                "$8 + 1 = 9$.",
                "He has 9 balls.",
              ],
            ),
            q1(
              "m1b-add-09",
              "standard",
              "What is $9 + 6$?",
              num(15),
              "15",
              [
                "Start at 9 and count on 6: 10, 11, 12, 13, 14, 15.",
                "$9 + 6 = 15$.",
              ],
            ),
            q1(
              "m1b-add-10",
              "standard",
              "What is $8 + 5$?",
              num(13),
              "13",
              [
                "Count on 5 from 8: 9, 10, 11, 12, 13.",
                "$8 + 5 = 13$.",
              ],
            ),
            q1(
              "m1b-add-11",
              "standard",
              "What is $7 + 8$?",
              num(15),
              "15",
              [
                "Start at the bigger number 8 and count on 7: 9, 10, 11, 12, 13, 14, 15.",
                "$7 + 8 = 15$.",
              ],
            ),
            q1(
              "m1b-add-12",
              "standard",
              "What is $6 + 9$?",
              num(15),
              "15",
              [
                "Start at 9 and count on 6: 10, 11, 12, 13, 14, 15.",
                "$6 + 9 = 15$.",
              ],
            ),
            q1(
              "m1b-add-13",
              "standard",
              "What is $9 + 4$?",
              num(13),
              "13",
              [
                "Count on 4 from 9: 10, 11, 12, 13.",
                "$9 + 4 = 13$.",
              ],
            ),
            q1(
              "m1b-add-14",
              "standard",
              "There are 8 boys and 7 girls in class. How many children are there altogether?",
              num(15),
              "15 children",
              [
                "$8 + 7 = 15$.",
                "There are 15 children altogether.",
              ],
            ),
            q1(
              "m1b-add-15",
              "standard",
              "What number makes $8 + ? = 13$?",
              num(5),
              "5",
              [
                "Count on from 8 to 13: 9, 10, 11, 12, 13 — that is 5 steps.",
                "The missing number is 5.",
              ],
            ),
            q1(
              "m1b-add-16",
              "standard",
              "What number makes $? + 6 = 14$?",
              num(8),
              "8",
              [
                "Count back from 14 to 6: 14, 13, 12, 11, 10, 9, 8 — that is 8.",
                "The missing addend is 8.",
              ],
            ),
            q1(
              "m1b-add-17",
              "standard",
              "Wanjiru reads 11 pages in the morning and 7 pages in the afternoon. How many pages does she read in all?",
              num(18),
              "18 pages",
              [
                "$11 + 7 = 18$.",
                "She reads 18 pages in all.",
              ],
            ),
            bq({
              key: "m1b-add-18",
              difficulty: "advanced",
              prompt:
                "Otieno has 9 oranges. His friend gives him 6 more oranges. How many oranges does he have now? Show your counting on.",
              answer: num(15),
              finalAnswer: "15 oranges",
              steps: [
                [
                  "Start at the bigger number 9 and count on 6 steps.",
                  "Counting on is faster than counting all the oranges again.",
                  "M1",
                ],
                [
                  "10, 11, 12, 13, 14, 15 — so $9 + 6 = 15$.",
                  "Six counting steps from 9 lands on 15.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m1b-add-19",
              difficulty: "advanced",
              prompt:
                "A box holds 7 red pens and some blue pens. The total is 13 pens. How many blue pens are in the box?",
              answer: num(6),
              finalAnswer: "6 blue pens",
              steps: [
                [
                  "Write the problem as $7 + ? = 13$.",
                  "The total minus the red pens gives the blue pens.",
                  "M1",
                ],
                [
                  "Count on from 7 to 13: 8, 9, 10, 11, 12, 13 — 6 steps.",
                  "The missing number is 6 blue pens.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-add-20",
              "advanced",
              "Which pair of numbers adds to make 16?",
              mcq(["$8 + 7$", "$9 + 6$", "$7 + 7$", "$8 + 8$"], 3),
              "$8 + 8$",
              [
                "Check each: $8 + 7 = 15$, $9 + 6 = 15$, $7 + 7 = 14$.",
                "$8 + 8 = 16$, so that is the pair.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "subtracting-within-20",
          title: "Subtracting within 20",
          summary:
            "Take away one number from another up to 20, using counting back.",
          principles: [
            {
              kind: "definition",
              title: "Subtraction",
              statement:
                "Subtraction means taking away from a group to find how many are left.",
            },
            {
              kind: "convention",
              title: "Count back",
              statement:
                "To subtract, start from the bigger number and count back the number being taken away.",
            },
          ],
          lesson: {
            objectives: [
              "Subtract one number from another when the answer is up to 20",
              "Use counting back to find how many are left",
              "Find a missing number in a subtraction sentence",
            ],
            explanation: [
              "When we subtract, we take away part of a group. $15 - 6$ means start with 15 things and take away 6, leaving some left.",
              "Counting back is quick: for $15 - 6$, start at 15 and count back 6: 14, 13, 12, 11, 10, 9. The answer is 9.",
              "Addition and subtraction are linked: if $9 + 6 = 15$, then $15 - 6 = 9$ and $15 - 9 = 6$.",
            ],
            keyFacts: [
              {
                title: "Count back, don't recount",
                statement:
                  "Start at the bigger number and count back the number of steps you are taking away.",
              },
              {
                title: "Add and subtract are partners",
                statement:
                  "Every addition fact has matching subtraction facts: $9 + 6 = 15$ gives $15 - 6 = 9$ and $15 - 9 = 6$.",
              },
            ],
            workedExample: {
              problem: "There are 14 mangoes on a tray. 5 mangoes are eaten. How many are left?",
              steps: [
                "Start at 14 and count back 5: 13, 12, 11, 10, 9.",
                "14 - 5 = 9 mangoes left.",
              ],
              answer: "9 mangoes",
            },
            commonMistakes: [
              "Counting up instead of counting back",
              "Subtracting the smaller number from the smaller one instead of the bigger",
              "Forgetting that $15 - 6$ and $15 - 9$ are different",
            ],
            realLifeLink:
              "Subtracting helps when counting how many sweets are left after sharing some with friends, or how many seats are empty in a classroom.",
            diagrams: [
              table(
                ["Subtraction", "Count back from", "Answer"],
                [
                  ["15 - 6", "15", "9"],
                  ["14 - 5", "14", "9"],
                  ["12 - 7", "12", "5"],
                  ["18 - 9", "18", "9"],
                ],
                "Subtracting by counting back",
              ),
            ],
          },
          questions: [
            q1(
              "m1b-sub-01",
              "foundation",
              "What is $7 - 3$?",
              num(4),
              "4",
              [
                "Count back 3 from 7: 6, 5, 4.",
                "$7 - 3 = 4$.",
              ],
            ),
            q1(
              "m1b-sub-02",
              "foundation",
              "What is $9 - 4$?",
              num(5),
              "5",
              [
                "Count back 4 from 9: 8, 7, 6, 5.",
                "$9 - 4 = 5$.",
              ],
            ),
            q1(
              "m1b-sub-03",
              "foundation",
              "Amina has 8 sweets and eats 2. How many sweets are left?",
              num(6),
              "6 sweets",
              [
                "$8 - 2 = 6$.",
                "She has 6 sweets left.",
              ],
            ),
            q1(
              "m1b-sub-04",
              "foundation",
              "What is $10 - 5$?",
              num(5),
              "5",
              [
                "Count back 5 from 10: 9, 8, 7, 6, 5.",
                "$10 - 5 = 5$.",
              ],
            ),
            q1(
              "m1b-sub-05",
              "foundation",
              "What is $6 - 6$?",
              num(0),
              "0",
              [
                "Taking away all 6 leaves nothing.",
                "$6 - 6 = 0$.",
              ],
            ),
            q1(
              "m1b-sub-06",
              "foundation",
              "Which subtraction makes 0?",
              mcq(["$5 - 3$", "$8 - 8$", "$9 - 2$", "$7 - 1$"], 1),
              "$8 - 8$",
              [
                "A number minus itself always makes 0.",
                "The others make 2, 7 and 6.",
              ],
            ),
            q1(
              "m1b-sub-07",
              "foundation",
              "What is $5 - 2$?",
              num(3),
              "3",
              [
                "Count back 2 from 5: 4, 3.",
                "$5 - 2 = 3$.",
              ],
            ),
            q1(
              "m1b-sub-08",
              "foundation",
              "Kamau had 7 balloons and 3 popped. How many balloons are left?",
              num(4),
              "4 balloons",
              [
                "$7 - 3 = 4$.",
                "He has 4 balloons left.",
              ],
            ),
            q1(
              "m1b-sub-09",
              "standard",
              "What is $15 - 6$?",
              num(9),
              "9",
              [
                "Count back 6 from 15: 14, 13, 12, 11, 10, 9.",
                "$15 - 6 = 9$.",
              ],
            ),
            q1(
              "m1b-sub-10",
              "standard",
              "What is $14 - 5$?",
              num(9),
              "9",
              [
                "Count back 5 from 14: 13, 12, 11, 10, 9.",
                "$14 - 5 = 9$.",
              ],
            ),
            q1(
              "m1b-sub-11",
              "standard",
              "What is $12 - 7$?",
              num(5),
              "5",
              [
                "Count back 7 from 12: 11, 10, 9, 8, 7, 6, 5.",
                "$12 - 7 = 5$.",
              ],
            ),
            q1(
              "m1b-sub-12",
              "standard",
              "What is $18 - 9$?",
              num(9),
              "9",
              [
                "18 - 9 is half of 18.",
                "The answer is 9.",
              ],
            ),
            q1(
              "m1b-sub-13",
              "standard",
              "What is $? - 6 = 8$?",
              num(14),
              "14",
              [
                "$8 + 6 = 14$, so the starting number is 14.",
                "The missing number is 14.",
              ],
            ),
            q1(
              "m1b-sub-14",
              "standard",
              "There are 16 children in class. 7 go home early. How many children are still at school?",
              num(9),
              "9 children",
              [
                "$16 - 7 = 9$.",
                "9 children are still at school.",
              ],
            ),
            q1(
              "m1b-sub-15",
              "standard",
              "What is $13 - 8$?",
              num(5),
              "5",
              [
                "Count back 8 from 13: 12, 11, 10, 9, 8, 7, 6, 5.",
                "$13 - 8 = 5$.",
              ],
            ),
            q1(
              "m1b-sub-16",
              "standard",
              "If $9 + 5 = 14$, what is $14 - 9$?",
              num(5),
              "5",
              [
                "Addition and subtraction are partners.",
                "If $9 + 5 = 14$, then $14 - 9 = 5$.",
              ],
            ),
            q1(
              "m1b-sub-17",
              "standard",
              "Wanjiru had 20 beads and gave 11 to her friend. How many beads does she have left?",
              num(9),
              "9 beads",
              [
                "Count back 11 from 20: 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9.",
                "$20 - 11 = 9$ beads.",
              ],
            ),
            bq({
              key: "m1b-sub-18",
              difficulty: "advanced",
              prompt:
                "A farmer had 17 chickens. 8 chickens were sold at the market. How many chickens are left? Show your counting back.",
              answer: num(9),
              finalAnswer: "9 chickens",
              steps: [
                [
                  "Start at 17 and count back 8 steps.",
                  "Subtracting means counting back from the bigger number.",
                  "M1",
                ],
                [
                  "16, 15, 14, 13, 12, 11, 10, 9 — so $17 - 8 = 9$.",
                  "Eight counting steps from 17 lands on 9.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m1b-sub-19",
              difficulty: "advanced",
              prompt:
                "There were 15 pupils in the line. Some left and now there are 9 pupils. How many pupils left the line?",
              answer: num(6),
              finalAnswer: "6 pupils",
              steps: [
                [
                  "Write the problem as $15 - ? = 9$.",
                  "Find how many were taken away to leave 9.",
                  "M1",
                ],
                [
                  "Count on from 9 to 15: 10, 11, 12, 13, 14, 15 — 6 steps.",
                  "6 pupils left the line.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-sub-20",
              "advanced",
              "Which subtraction is the partner of $7 + 8 = 15$?",
              mcq(["$15 - 7 = 8$", "$15 - 8 = 7$", "both of them", "neither"], 2),
              "both of them",
              [
                "Both $15 - 7 = 8$ and $15 - 8 = 7$ are true.",
                "Every addition fact gives two subtraction facts.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "measurement-shapes-and-data",
      title: "Measurement, Shapes and Data",
      description:
        "Measure length with everyday objects, name 3D shapes, and read simple data.",
      concepts: [
        makeConcept({
          slug: "measuring-length",
          title: "Measuring Length",
          summary:
            "Compare and measure lengths using non-standard units like paper clips and hand spans.",
          principles: [
            {
              kind: "definition",
              title: "Length",
              statement:
                "Length is how long something is from one end to the other.",
            },
            {
              kind: "convention",
              title: "Non-standard units",
              statement:
                "We measure with everyday objects like paper clips or hand spans; every unit must be the same size and laid without gaps.",
            },
          ],
          lesson: {
            objectives: [
              "Compare two lengths and say which is longer or shorter",
              "Measure a length using paper clips or hand spans",
              "Order three objects from shortest to longest",
            ],
            explanation: [
              "To compare lengths, we line up the ends of two objects. The one that sticks out further is longer.",
              "We can measure length by laying the same-size units along the object, like paper clips or sticks, from one end to the other, with no gaps.",
              "When we count how many units fit, that number is the length. If a pencil is 6 paper clips long, its length is 6 paper clips.",
            ],
            keyFacts: [
              {
                title: "Same units only",
                statement:
                  "Always use the same-size units and lay them in a straight line with no gaps or overlaps.",
              },
              {
                title: "Longer and shorter",
                statement:
                  "Longer means greater length; shorter means less length; the same length means equal.",
              },
            ],
            workedExample: {
              problem:
                "A ribbon is measured with paper clips. It takes 8 paper clips to cover the ribbon. How long is the ribbon?",
              steps: [
                "Count the paper clips laid along the ribbon: 8.",
                "The ribbon is 8 paper clips long.",
              ],
              answer: "8 paper clips",
            },
            commonMistakes: [
              "Using different-size units and comparing the counts",
              "Leaving gaps or overlapping the units when measuring",
              "Not lining up the ends when comparing two objects",
            ],
            realLifeLink:
              "Carpenters measure wood with a tape, and tailors measure cloth with a tape measure; at home we can measure with hand spans or pencils.",
            diagrams: [
              table(
                ["Object", "Unit used", "Length"],
                [
                  ["Pencil", "paper clips", "6 paper clips"],
                  ["Desk", "hand spans", "4 hand spans"],
                  ["Ribbon", "sticks", "9 sticks"],
                ],
                "Measuring objects with everyday units",
              ),
            ],
          },
          questions: [
            q1(
              "m1b-meas-01",
              "foundation",
              "Which word describes how long something is?",
              mcq(["Length", "Colour", "Shape", "Weight"], 0),
              "Length",
              [
                "Length is how long something is.",
                "Colour, shape and weight are different properties.",
              ],
            ),
            q1(
              "m1b-meas-02",
              "foundation",
              "A pencil is longer than an eraser. Which is shorter?",
              mcq(["The pencil", "The eraser", "They are equal", "Cannot tell"], 1),
              "The eraser",
              [
                "The pencil is longer, so the eraser must be shorter.",
                "The eraser is shorter.",
              ],
            ),
            q1(
              "m1b-meas-03",
              "foundation",
              "To compare two sticks, what should we line up?",
              mcq(["Their middle points", "One end of each", "Their colours", "Their shapes"], 1),
              "One end of each",
              [
                "Line up one end of each stick.",
                "The stick that sticks out further is longer.",
              ],
            ),
            q1(
              "m1b-meas-04",
              "foundation",
              "A crayon is 5 paper clips long. How many paper clips long is it?",
              num(5),
              "5 paper clips",
              [
                "The length is the number of units used.",
                "The crayon is 5 paper clips long.",
              ],
            ),
            q1(
              "m1b-meas-05",
              "foundation",
              "Which is a non-standard unit for measuring length?",
              mcq(["Paper clips", "Metres", "Centimetres", "Kilometres"], 0),
              "Paper clips",
              [
                "Paper clips are everyday objects used as units.",
                "Metres, centimetres and kilometres are standard units.",
              ],
            ),
            q1(
              "m1b-meas-06",
              "foundation",
              "A rope is 7 hand spans long. A ribbon is 4 hand spans long. Which is longer?",
              mcq(["The ribbon", "The rope", "They are equal", "Cannot tell"], 1),
              "The rope",
              [
                "7 is more than 4.",
                "The rope is longer.",
              ],
            ),
            q1(
              "m1b-meas-07",
              "foundation",
              "When measuring with paper clips, where should we start?",
              mcq(["In the middle", "At one end", "At the top", "Anywhere"], 1),
              "At one end",
              [
                "Start at one end of the object.",
                "Lay the units in a straight line to the other end.",
              ],
            ),
            q1(
              "m1b-meas-08",
              "foundation",
              "Baraka's book is 6 pencils long. Amina's book is 9 pencils long. Whose book is longer?",
              mcq(["Baraka's", "Amina's", "Both same", "Neither"], 1),
              "Amina's",
              [
                "9 pencils is more than 6 pencils.",
                "Amina's book is longer.",
              ],
            ),
            q1(
              "m1b-meas-09",
              "standard",
              "A desk is 8 hand spans wide. A table is 5 hand spans wide. How many hand spans longer is the desk?",
              num(3),
              "3 hand spans",
              [
                "$8 - 5 = 3$.",
                "The desk is 3 hand spans longer.",
              ],
            ),
            q1(
              "m1b-meas-10",
              "standard",
              "Otieno measures a stick twice: first with big clips (5 clips) then with small clips (10 clips). Why are the counts different?",
              mcq(
                [
                  "He counted wrongly both times",
                  "The units are different sizes",
                  "The stick changed length",
                  "Hand spans are always longer",
                ],
                1,
              ),
              "The units are different sizes",
              [
                "Bigger units give a smaller count; smaller units give a bigger count.",
                "The counts differ because the units differ in size.",
              ],
            ),
            q1(
              "m1b-meas-11",
              "standard",
              "A ribbon is 10 paper clips long. Half of it is cut off. How long is the piece left?",
              num(5),
              "5 paper clips",
              [
                "Half of 10 is 5.",
                "The piece left is 5 paper clips long.",
              ],
            ),
            q1(
              "m1b-meas-12",
              "standard",
              "Kamau lays 4 sticks end to end along a table. The table is 8 sticks long. If he uses shorter sticks, will the count be bigger or smaller?",
              mcq(["Bigger", "Smaller", "The same", "Zero"], 0),
              "Bigger",
              [
                "Shorter units mean more units fit along the same length.",
                "The count will be bigger.",
              ],
            ),
            q1(
              "m1b-meas-13",
              "standard",
              "Wanjiru's pencil is 7 paper clips long. She breaks it so it is now 4 paper clips long. How much shorter is it?",
              num(3),
              "3 paper clips",
              [
                "$7 - 4 = 3$.",
                "The pencil is 3 paper clips shorter.",
              ],
            ),
            q1(
              "m1b-meas-14",
              "standard",
              "Which is the correct way to measure a ribbon with paper clips?",
              mcq(
                [
                  "Lay them with gaps and overlaps",
                  "Lay them in a straight line, no gaps, from one end to the other",
                  "Scatter them randomly along the ribbon",
                  "Use one long paper clip and one short one",
                ],
                1,
              ),
              "Lay them in a straight line, no gaps, from one end to the other",
              [
                "Units must be the same size, in a line, with no gaps.",
                "That is the correct measuring method.",
              ],
            ),
            q1(
              "m1b-meas-15",
              "standard",
              "Three ribbons are measured: 6, 9 and 8 paper clips. Put them in order from shortest to longest.",
              text(["6, 8, 9", "6 paper clips, 8 paper clips, 9 paper clips"]),
              "6, 8, 9",
              [
                "Order the lengths from smallest to biggest.",
                "6 is less than 8, and 8 is less than 9.",
              ],
            ),
            q1(
              "m1b-meas-16",
              "standard",
              "A child's arm is 5 hand spans long. The teacher's arm is 7 hand spans long. Who has the longer arm?",
              mcq(["The child", "The teacher", "They are the same", "Cannot tell"], 1),
              "The teacher",
              [
                "7 hand spans is more than 5 hand spans.",
                "The teacher has the longer arm.",
              ],
            ),
            q1(
              "m1b-meas-17",
              "standard",
              "A board is 12 paper clips long. If its length is doubled, how many paper clips would fit along it?",
              num(24),
              "24 paper clips",
              [
                "Double 12: $12 + 12 = 24$.",
                "24 paper clips would fit.",
              ],
            ),
            bq({
              key: "m1b-meas-18",
              difficulty: "advanced",
              prompt:
                "Aisha's ribbon is 9 paper clips long. She joins it to Baraka's ribbon which is 7 paper clips long, end to end. How long is the joined ribbon?",
              answer: num(16),
              finalAnswer: "16 paper clips",
              steps: [
                [
                  "Join the lengths end to end: add the two measurements.",
                  "$9 + 7 = 16$.",
                  "M1",
                ],
                [
                  "The joined ribbon is 16 paper clips long.",
                  "Adding the two lengths gives the total.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m1b-meas-19",
              difficulty: "advanced",
              prompt:
                "Otieno's pencil is 8 paper clips long. Kamau's pencil is 5 paper clips long. How many paper clips longer is Otieno's pencil?",
              answer: num(3),
              finalAnswer: "3 paper clips",
              steps: [
                [
                  "Compare the two lengths: find how much longer 8 is than 5.",
                  "Subtract the shorter from the longer.",
                  "M1",
                ],
                [
                  "$8 - 5 = 3$.",
                  "Otieno's pencil is 3 paper clips longer.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-meas-20",
              "advanced",
              "Which measurement would give the biggest number for the same table: big clips, medium clips, or small clips?",
              mcq(["Big clips", "Medium clips", "Small clips", "All the same"], 2),
              "Small clips",
              [
                "Smaller units mean more units fit along the same length.",
                "Small clips give the biggest count.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "three-dimensional-shapes",
          title: "Three-Dimensional Shapes",
          summary:
            "Name and describe 3D shapes like cubes, spheres, cylinders and cuboids.",
          principles: [
            {
              kind: "definition",
              title: "3D shape",
              statement:
                "A 3D shape is a solid object that has length, width and height — it can be picked up and held.",
            },
            {
              kind: "convention",
              title: "Faces, edges and corners",
              statement:
                "A face is a flat surface; an edge is where two faces meet; a corner (vertex) is where edges meet.",
            },
          ],
          lesson: {
            objectives: [
              "Name common 3D shapes: cube, cuboid, sphere, cylinder, cone",
              "Say whether a shape can roll, slide or stack",
              "Match 3D shapes to everyday objects",
            ],
            explanation: [
              "We see 2D shapes flat on paper, but 3D shapes are solid. A dice is a cube, a ball is a sphere, a tin can is a cylinder.",
              "A cube has 6 square faces and 8 corners. A cuboid (like a matchbox) has 6 rectangular faces. A sphere is perfectly round and has no flat faces.",
              "A cylinder has two flat circular faces and one curved surface; it can roll. A cone has one flat circular face and comes to a point; a ball rolls, a box slides and stacks.",
            ],
            keyFacts: [
              {
                title: "Sphere",
                statement:
                  "A sphere is perfectly round with no flat faces — like a ball or an orange.",
              },
              {
                title: "Cylinder",
                statement:
                  "A cylinder has two flat circular ends and a curved surface — like a tin can or a rolling pin.",
              },
              {
                title: "Cube and cuboid",
                statement:
                  "A cube has 6 square faces; a cuboid has 6 rectangular faces — like a dice and a matchbox.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru sees a tin can of milk. Which 3D shape is it?",
              steps: [
                "A tin can has two flat circular ends and a curved side.",
                "That describes a cylinder.",
              ],
              answer: "cylinder",
            },
            commonMistakes: [
              "Calling every round object a sphere even when it has flat ends",
              "Confusing a cylinder (like a tin can) with a cone (like an ice-cream cone)",
              "Thinking a cube and a cuboid are the same shape",
            ],
            realLifeLink:
              "A football is a sphere, a sweet tin is a cylinder, a dice is a cube and a pencil box is a cuboid — 3D shapes are everywhere around us.",
            diagrams: [
              table(
                ["3D shape", "Faces", "Everyday object"],
                [
                  ["cube", "6 square faces", "dice"],
                  ["cuboid", "6 rectangular faces", "matchbox"],
                  ["sphere", "no flat faces", "ball"],
                  ["cylinder", "2 circular + curved", "tin can"],
                  ["cone", "1 circular + point", "ice-cream cone"],
                ],
                "Common 3D shapes and real objects",
              ),
            ],
          },
          questions: [
            q1(
              "m1b-3d-01",
              "foundation",
              "Which 3D shape is a ball?",
              mcq(["Cube", "Sphere", "Cylinder", "Cone"], 1),
              "Sphere",
              [
                "A ball is perfectly round with no flat faces.",
                "That is a sphere.",
              ],
            ),
            q1(
              "m1b-3d-02",
              "foundation",
              "Which 3D shape is a dice?",
              mcq(["Sphere", "Cylinder", "Cube", "Cone"], 2),
              "Cube",
              [
                "A dice has 6 square faces and 8 corners.",
                "That is a cube.",
              ],
            ),
            q1(
              "m1b-3d-03",
              "foundation",
              "A tin of milk has two flat circular ends and a curved side. What shape is it?",
              mcq(["Cube", "Sphere", "Cylinder", "Cone"], 2),
              "Cylinder",
              [
                "Two flat circular faces plus a curved surface is a cylinder.",
                "That is a cylinder.",
              ],
            ),
            q1(
              "m1b-3d-04",
              "foundation",
              "Which 3D shape can roll easily?",
              mcq(["Sphere", "Cube", "Cuboid", "Matchbox"], 0),
              "Sphere",
              [
                "A sphere is round all over, so it rolls.",
                "Cubes, cuboids and matchboxes slide rather than roll.",
              ],
            ),
            q1(
              "m1b-3d-05",
              "foundation",
              "How many flat faces does a cube have?",
              num(6),
              "6",
              [
                "A cube has 6 square faces.",
                "The answer is 6.",
              ],
            ),
            q1(
              "m1b-3d-06",
              "foundation",
              "An ice-cream cone has one flat circular face and comes to a point. What shape is it?",
              mcq(["Cylinder", "Sphere", "Cone", "Cuboid"], 2),
              "Cone",
              [
                "One flat circle and a pointed top is a cone.",
                "That is a cone.",
              ],
            ),
            q1(
              "m1b-3d-07",
              "foundation",
              "Which object is shaped like a cuboid?",
              mcq(["Ball", "Tin can", "Matchbox", "Orange"], 2),
              "Matchbox",
              [
                "A matchbox has 6 rectangular faces.",
                "That is a cuboid.",
              ],
            ),
            q1(
              "m1b-3d-08",
              "foundation",
              "Which shape has no flat faces?",
              mcq(["Cube", "Cuboid", "Cylinder", "Sphere"], 3),
              "Sphere",
              [
                "A sphere is curved all over with no flat faces.",
                "That is a sphere.",
              ],
            ),
            q1(
              "m1b-3d-09",
              "standard",
              "How many corners does a cube have?",
              num(8),
              "8",
              [
                "A cube has 8 corners where three edges meet.",
                "The answer is 8.",
              ],
            ),
            q1(
              "m1b-3d-10",
              "standard",
              "Ama wants to stack her toys in a tower. Which shape stacks best?",
              mcq(["Sphere", "Cone", "Cylinder", "Cube"], 3),
              "Cube",
              [
                "A cube has flat faces that stack steadily.",
                "Spheres and cones roll or tip over.",
              ],
            ),
            q1(
              "m1b-3d-11",
              "standard",
              "Which pair are both 3D shapes?",
              mcq(["Circle and square", "Sphere and cylinder", "Triangle and cube", "Cube and circle"], 1),
              "Sphere and cylinder",
              [
                "Circles, squares and triangles are 2D shapes.",
                "Sphere and cylinder are solid 3D shapes.",
              ],
            ),
            q1(
              "m1b-3d-12",
              "standard",
              "Which everyday object is closest in shape to a cylinder?",
              mcq(["A football", "A rolling pin", "A book", "A dice"], 1),
              "A rolling pin",
              [
                "A rolling pin has two flat circular ends and a curved body.",
                "That is a cylinder.",
              ],
            ),
            q1(
              "m1b-3d-13",
              "standard",
              "How many flat circular faces does a cylinder have?",
              num(2),
              "2",
              [
                "A cylinder has two flat circular ends.",
                "The answer is 2.",
              ],
            ),
            q1(
              "m1b-3d-14",
              "standard",
              "A cone is placed standing on its flat circular face. What will it do?",
              mcq(
                [
                  "Roll away quickly",
                  "Stay still",
                  "Spin like a top",
                  "Float in the air",
                ],
                1,
              ),
              "Stay still",
              [
                "A cone on its flat base is stable and does not roll.",
                "It stays still because the flat face rests on the surface.",
              ],
            ),
            q1(
              "m1b-3d-15",
              "standard",
              "A box of tissues is shaped like a cuboid. How many faces does it have?",
              num(6),
              "6",
              [
                "A cuboid has 6 rectangular faces.",
                "The answer is 6.",
              ],
            ),
            q1(
              "m1b-3d-16",
              "standard",
              "Baraka wants a shape that can both roll and has a flat base. Which shape fits?",
              mcq(["Sphere", "Cube", "Cylinder", "Cone"], 2),
              "Cylinder",
              [
                "A cylinder has flat circular ends and a curved surface that rolls.",
                "A sphere rolls but has no flat base; a cube has flat faces but does not roll.",
              ],
            ),
            q1(
              "m1b-3d-17",
              "standard",
              "How many corners does a cuboid have?",
              num(8),
              "8",
              [
                "A cuboid has 8 corners like a stretched cube.",
                "The answer is 8.",
              ],
            ),
            bq({
              key: "m1b-3d-18",
              difficulty: "advanced",
              prompt:
                "Name the 3D shape of each object: a football, a sweet tin, and a pencil box. Write them in order.",
              answer: text(["sphere, cylinder, cuboid", "sphere cylinder cuboid"]),
              finalAnswer: "sphere, cylinder, cuboid",
              steps: [
                [
                  "A football is perfectly round: sphere.",
                  "A sweet tin has two flat circular ends and a curved side: cylinder.",
                  "M1",
                ],
                [
                  "A pencil box has 6 rectangular faces: cuboid.",
                  "Match each object to its 3D shape.",
                  "A1",
                ],
              ],
              notes: ["Accept 'sphere, cylinder, cuboid' in any order if clearly matched."],
            }),
            bq({
              key: "m1b-3d-19",
              difficulty: "advanced",
              prompt:
                "Kamau stacks a cylinder on top of a cube. Will the cylinder stay balanced, slide, or fall? Explain your answer.",
              answer: mcq(
                [
                  "It will stay balanced because the cylinder has a flat base",
                  "It will slide off because it is round",
                  "It will fall because cylinders cannot stack",
                  "It will roll away because it is a sphere",
                ],
                0,
              ),
              finalAnswer: "It will stay balanced because the cylinder has a flat base",
              steps: [
                [
                  "Look at the bottom face of the cylinder.",
                  "A cylinder has two flat circular faces that can sit on a flat surface.",
                  "M1",
                ],
                [
                  "The flat base gives a stable platform, so it stays balanced.",
                  "Flat faces stack better than curved or pointed shapes.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-3d-20",
              "advanced",
              "Which 3D shape has exactly one flat face and one curved surface that comes to a point?",
              mcq(["Cylinder", "Sphere", "Cone", "Cuboid"], 2),
              "Cone",
              [
                "A cone has one flat circular face and a curved surface meeting at a point.",
                "That is a cone.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "collecting-and-reading-data",
          title: "Collecting and Reading Data",
          summary:
            "Collect information, use tally marks, and read simple pictographs.",
          principles: [
            {
              kind: "definition",
              title: "Data",
              statement:
                "Data is information we collect about things, like how many children like each fruit.",
            },
            {
              kind: "convention",
              title: "Tally marks",
              statement:
                "Tally marks count in groups of five: four straight marks and a fifth mark across them (the gate).",
            },
          ],
          lesson: {
            objectives: [
              "Collect data by asking questions and counting answers",
              "Use tally marks to record counts",
              "Read a simple pictograph to answer questions",
            ],
            explanation: [
              "We collect data by asking a question and counting the answers. For example: 'What is your favourite fruit?' Count how many say mango, banana and orange.",
              "Tally marks help us count quickly. We write four marks (||||) then a fifth mark across them (like a gate) to make 5. Six is five plus one.",
              "A pictograph shows data with pictures or symbols. Each picture stands for a number — read the key first to know what one picture means.",
            ],
            keyFacts: [
              {
                title: "Tally of five",
                statement:
                  "Five tally marks look like a gate: four vertical lines with one diagonal line across.",
              },
              {
                title: "Pictograph key",
                statement:
                  "In a pictograph, one symbol stands for a set number — always check the key before counting.",
              },
            ],
            workedExample: {
              problem:
                "A class counts favourite fruits: 6 children like mango, 4 like banana, 3 like orange. Which fruit is most liked?",
              steps: [
                "Compare the counts: 6 is more than 4 and 3.",
                "Mango is the most liked fruit.",
              ],
              answer: "mango",
            },
            commonMistakes: [
              "Counting tally marks wrongly when the gate (fifth mark) is used",
              "Ignoring the pictograph key and assuming each picture means 1",
              "Forgetting to count all categories before deciding which is most",
            ],
            realLifeLink:
              "Weather charts, sports results and market sales all use data; reading a pictograph is like reading a scoreboard.",
            diagrams: [
              flow("Steps in collecting and showing data", [
                ["Ask a question"],
                ["Collect answers"],
                ["Count with tallies"],
                ["Draw a pictograph"],
              ]),
            ],
          },
          questions: [
            q1(
              "m1b-data-01",
              "foundation",
              "What is data?",
              mcq(
                [
                  "A type of shape",
                  "Information we collect about things",
                  "A kind of number",
                  "A measuring tool",
                ],
                1,
              ),
              "Information we collect about things",
              [
                "Data is collected information, like counts of favourite fruits.",
                "That is data.",
              ],
            ),
            q1(
              "m1b-data-02",
              "foundation",
              "How many tally marks make one complete group of five?",
              num(5),
              "5",
              [
                "Four straight marks plus the gate mark make 5.",
                "The answer is 5.",
              ],
            ),
            q1(
              "m1b-data-03",
              "foundation",
              "A tally shows four straight marks and one diagonal across them. What number is it?",
              num(5),
              "5",
              [
                "The gate mark completes a group of five.",
                "It represents 5.",
              ],
            ),
            q1(
              "m1b-data-04",
              "foundation",
              "In a pictograph, what does the key tell us?",
              mcq(
                [
                  "How many pictures to draw",
                  "What one picture or symbol stands for",
                  "The name of the class",
                  "How to count to 100",
                ],
                1,
              ),
              "What one picture or symbol stands for",
              [
                "The key shows what each symbol means, e.g. one apple picture = 2 children.",
                "Always read the key first.",
              ],
            ),
            q1(
              "m1b-data-05",
              "foundation",
              "A class asked: 'What is your favourite colour?' This is called:",
              mcq(["A sum", "A question for collecting data", "A shape", "A measurement"], 1),
              "A question for collecting data",
              [
                "We collect data by asking questions and counting answers.",
                "That is collecting data.",
              ],
            ),
            q1(
              "m1b-data-06",
              "foundation",
              "Tally marks for 7 look like one gate (5) plus:",
              num(2),
              "2 extra marks",
              [
                "7 = 5 + 2, so two extra marks after the gate.",
                "Two extra tally marks.",
              ],
            ),
            q1(
              "m1b-data-07",
              "foundation",
              "A pictograph shows one apple picture for every 2 children who like apples. If there are 3 apple pictures, how many children like apples?",
              num(6),
              "6 children",
              [
                "Each picture = 2 children; 3 pictures = $3 \\times 2 = 6$.",
                "6 children like apples.",
              ],
            ),
            q1(
              "m1b-data-08",
              "foundation",
              "Which is the best way to record answers when collecting data quickly?",
              mcq(["Tally marks", "Draw pictures of everyone", "Write full sentences", "Guess the answers"], 0),
              "Tally marks",
              [
                "Tally marks let us count quickly and neatly.",
                "That is the best way.",
              ],
            ),
            q1(
              "m1b-data-09",
              "standard",
              "A tally chart shows: mango has one gate plus 2 marks (7), banana has one gate (5), orange has 4 marks. Which fruit is most liked?",
              mcq(["Banana", "Orange", "Mango", "They are equal"], 2),
              "Mango",
              [
                "Mango = 7, banana = 5, orange = 4.",
                "Mango has the highest count.",
              ],
            ),
            q1(
              "m1b-data-10",
              "standard",
              "In a pictograph, one ball picture = 3 children. There are 4 ball pictures. How many children does that represent?",
              num(12),
              "12 children",
              [
                "$4 \\times 3 = 12$.",
                "It represents 12 children.",
              ],
            ),
            q1(
              "m1b-data-11",
              "standard",
              "A tally chart shows cats = 8, dogs = 6, birds = 9. How many more children like birds than dogs?",
              num(3),
              "3",
              [
                "$9 - 6 = 3$.",
                "3 more children like birds than dogs.",
              ],
            ),
            q1(
              "m1b-data-12",
              "standard",
              "A pictograph uses one star = 5 votes. A candidate has 6 star pictures. How many votes is that?",
              num(30),
              "30 votes",
              [
                "$6 \\times 5 = 30$.",
                "The candidate has 30 votes.",
              ],
            ),
            q1(
              "m1b-data-13",
              "standard",
              "Children counted their pets: 10 have dogs, 4 have cats, 6 have birds. How many children were counted altogether?",
              num(20),
              "20 children",
              [
                "$10 + 4 + 6 = 20$.",
                "20 children were counted.",
              ],
            ),
            q1(
              "m1b-data-14",
              "standard",
              "A tally chart has two gates (10) plus 3 marks for 'read' and one gate (5) for 'run'. How many more chose read than run?",
              num(8),
              "8",
              [
                "Read = 10 + 3 = 13; run = 5.",
                "$13 - 5 = 8$ more chose read.",
              ],
            ),
            q1(
              "m1b-data-15",
              "standard",
              "Which question is best for collecting data about the class?",
              mcq(
                [
                  "How many children are in the class?",
                  "What is your favourite fruit?",
                  "What is 5 + 3?",
                  "What is the capital of Kenya?",
                ],
                1,
              ),
              "What is your favourite fruit?",
              [
                "Data questions ask for preferences or counts that people can answer differently.",
                "That question collects data about the class.",
              ],
            ),
            q1(
              "m1b-data-16",
              "standard",
              "A pictograph shows favourite sports: football has 5 pictures, running has 3 pictures, and each picture = 2 children. How many children chose football?",
              num(10),
              "10 children",
              [
                "$5 \\times 2 = 10$.",
                "10 children chose football.",
              ],
            ),
            q1(
              "m1b-data-17",
              "standard",
              "A class votes for class monitor. Tally marks show: Amina 12, Baraka 9, Wanjiru 11. Who won?",
              mcq(["Baraka", "Wanjiru", "Amina", "It was a tie"], 2),
              "Amina",
              [
                "Compare: 12 > 11 > 9.",
                "Amina has the most votes.",
              ],
            ),
            bq({
              key: "m1b-data-18",
              difficulty: "advanced",
              prompt:
                "A class counts favourite animals using tally marks: lions 8, elephants 6, giraffes 9. How many children were counted, and which animal is most liked?",
              answer: text(["23 and giraffes", "23, giraffes", "23 giraffes"]),
              finalAnswer: "23 children; giraffes",
              steps: [
                [
                  "Add all the tallies: $8 + 6 + 9 = 23$.",
                  "The total is the sum of all categories.",
                  "M1",
                ],
                [
                  "Compare: 9 is the biggest count, so giraffes.",
                  "The biggest count shows the most liked animal.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m1b-data-19",
              difficulty: "advanced",
              prompt:
                "In a pictograph, one book picture = 4 children. The 'story books' row has 5 pictures and the 'picture books' row has 7 pictures. How many more children chose picture books?",
              answer: num(8),
              finalAnswer: "8 children",
              steps: [
                [
                  "Story books: $5 \\times 4 = 20$; picture books: $7 \\times 4 = 28$.",
                  "Multiply each row's pictures by the key value.",
                  "M1",
                ],
                [
                  "$28 - 20 = 8$.",
                  "8 more children chose picture books.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1b-data-20",
              "advanced",
              "A tally chart shows two full gates plus 1 mark for 'red' and one gate plus 3 marks for 'blue'. How many chose blue?",
              num(8),
              "8",
              [
                "One gate = 5, plus 3 marks = 8.",
                "Blue has 8 votes.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
