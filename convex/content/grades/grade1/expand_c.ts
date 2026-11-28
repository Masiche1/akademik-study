import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table } from "../../_bulk.ts";

export const maths1ExpandC: StrandSeed = {
  slug: "bonds-time-and-money",
  title: "Number Bonds, Time, Ordinals and Money",
  subStrands: [
    {
      slug: "bonds-and-missing-numbers",
      title: "Number Bonds and Missing Numbers",
      description:
        "Learn the partners of ten, find missing numbers in sums, and solve number problems with gaps.",
      concepts: [
        makeConcept({
          slug: "number-bonds-to-10",
          title: "Number Bonds to 10",
          summary:
            "Learn the pairs of numbers that add up to 10 and use them to add and subtract quickly.",
          principles: [
            {
              kind: "definition",
              title: "Number bond",
              statement:
                "A number bond is a pair of numbers that fit together to make a bigger number, like 3 and 7 making 10.",
            },
            {
              kind: "convention",
              title: "Partners of ten",
              statement:
                "The partners of 10 are: 0 and 10, 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.",
            },
          ],
          lesson: {
            objectives: [
              "Say the partner of a number that makes 10",
              "Add two numbers that make 10",
              "Take away from 10 to find the missing part",
            ],
            explanation: [
              "Two numbers that add up to 10 are called partners or a number bond. 4 and 6 are partners because $4 + 6 = 10$.",
              "Every number from 1 to 9 has a partner that makes 10: 1's partner is 9, 2's partner is 8, 3's is 7, and so on. 5's partner is also 5.",
              "Number bonds help us subtract. If $7 + 3 = 10$, then $10 - 7 = 3$. The missing part of 10 after 7 is 3.",
            ],
            keyFacts: [
              {
                title: "Partners of 10",
                statement:
                  "1+9, 2+8, 3+7, 4+6 and 5+5 all make 10.",
              },
              {
                title: "Bonds help subtract",
                statement:
                  "If you know $6 + 4 = 10$, then you also know $10 - 6 = 4$.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru has 3 mangoes. How many more mangoes does she need to have 10 mangoes altogether?",
              steps: [
                "Find the partner of 3 that makes 10: $3 + 7 = 10$.",
                "She needs 7 more mangoes.",
              ],
              answer: "7",
            },
            commonMistakes: [
              "Counting all the way from 1 instead of remembering the partner",
              "Mixing up which number is being added",
              "Forgetting that 5 + 5 = 10 is also a bond",
            ],
            realLifeLink:
              "Market sellers use number bonds when they make change: if something costs KSh 6, they know they need KSh 4 to make KSh 10.",
            diagrams: [
              table(
                ["First number", "Partner", "Sum"],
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
              "m1c-bonds-01",
              "foundation",
              "What number goes with 3 to make 10? $3 + \\_ = 10$",
              num(7),
              "7",
              [
                "$3 + 7 = 10$, so 7 is the partner of 3.",
                "The partners of 10 include 3 and 7.",
              ],
            ),
            q1(
              "m1c-bonds-02",
              "foundation",
              "What is $4 + 6$?",
              num(10),
              "10",
              [
                "4 and 6 are partners of 10: $4 + 6 = 10$.",
                "The sum is 10.",
              ],
            ),
            q1(
              "m1c-bonds-03",
              "foundation",
              "What is $2 + 8$?",
              num(10),
              "10",
              [
                "$2 + 8 = 10$.",
                "2 and 8 are partners of 10.",
              ],
            ),
            q1(
              "m1c-bonds-04",
              "foundation",
              "What is $9 + 1$?",
              num(10),
              "10",
              [
                "$9 + 1 = 10$.",
                "Counting on one from 9 gives 10.",
              ],
            ),
            q1(
              "m1c-bonds-05",
              "foundation",
              "Which number makes 10 with 5?",
              num(5),
              "5",
              [
                "$5 + 5 = 10$.",
                "5 is its own partner.",
              ],
            ),
            q1(
              "m1c-bonds-06",
              "foundation",
              "Kamau has 6 pencils. How many more pencils does he need to have 10 pencils?",
              num(4),
              "4",
              [
                "$6 + 4 = 10$, so he needs 4 more.",
                "The partner of 6 is 4.",
              ],
            ),
            q1(
              "m1c-bonds-07",
              "standard",
              "What is $7 + 3$?",
              num(10),
              "10",
              [
                "$7 + 3 = 10$.",
                "7 and 3 are partners of 10.",
              ],
            ),
            q1(
              "m1c-bonds-08",
              "standard",
              "If $8 + 2 = 10$, what is $10 - 8$?",
              num(2),
              "2",
              [
                "$8 + 2 = 10$ means the missing part of 10 after 8 is 2.",
                "Subtraction is the opposite of addition: $10 - 8 = 2$.",
              ],
            ),
            q1(
              "m1c-bonds-09",
              "standard",
              "Amina is 4 years old. Her sister is 6 years old. How old will they be altogether?",
              num(10),
              "10",
              [
                "$4 + 6 = 10$.",
                "4 and 6 are partners, so their ages add to 10.",
              ],
            ),
            q1(
              "m1c-bonds-10",
              "standard",
              "What number is missing? $10 - 6 = \\_$",
              num(4),
              "4",
              [
                "Because $6 + 4 = 10$, taking 6 away from 10 leaves 4.",
                "$10 - 6 = 4$.",
              ],
            ),
            q1(
              "m1c-bonds-11",
              "standard",
              "Which pair of numbers does NOT add up to 10?",
              mcq(["2 and 8", "4 and 5", "1 and 9", "7 and 3"], 1),
              "4 and 5",
              [
                "$4 + 5 = 9$, not 10.",
                "The other pairs are all partners of 10.",
              ],
            ),
            q1(
              "m1c-bonds-12",
              "standard",
              "Otieno has KSh 10. He spends KSh 4 on sweets. How much money is left?",
              num(6, "shillings"),
              "KSh 6",
              [
                "$10 - 4 = 6$.",
                "The partner of 4 is 6, so KSh 6 is left.",
              ],
            ),
            q1(
              "m1c-bonds-13",
              "advanced",
              "If $5 + 5 = 10$, what is $10 - 5$?",
              num(5),
              "5",
              [
                "$5 + 5 = 10$, so $10 - 5 = 5$.",
                "5 is its own partner on both sides.",
              ],
            ),
            q1(
              "m1c-bonds-14",
              "advanced",
              "A farmer has 10 hens. 4 hens run into the coop. How many hens are still outside?",
              num(6),
              "6",
              [
                "Outside hens $= 10 - 4$.",
                "$10 - 4 = 6$, so 6 hens are outside.",
              ],
            ),
            bq({
              key: "m1c-bonds-15",
              difficulty: "advanced",
              prompt:
                "Wanjiru has 3 mangoes. She buys 7 more mangoes at the market. How many mangoes does she have now?",
              answer: num(10),
              finalAnswer: "10 mangoes",
              steps: [
                [
                  "She had 3 and adds 7: $3 + 7$.",
                  "Use the number bond for 10.",
                  "M1",
                ],
                [
                  "$3 + 7 = 10$.",
                  "3 and 7 are partners of 10.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1c-bonds-16",
              "advanced",
              "Which of these sums equals 10?",
              mcq(["$3 + 4$", "$6 + 3$", "$8 + 2$", "$9 + 4$"], 2),
              "$8 + 2$",
              [
                "$8 + 2 = 10$; the others give 7, 9 and 13.",
                "Only 8 and 2 are partners of 10.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "missing-number-problems",
          title: "Missing Number Problems",
          summary:
            "Find the missing number in addition and subtraction number sentences and word problems.",
          principles: [
            {
              kind: "definition",
              title: "Missing number",
              statement:
                "A missing number problem hides one number in a sum or difference, like $5 + \\_ = 9$.",
            },
            {
              kind: "convention",
              title: "Use the opposite operation",
              statement:
                "To find a missing addend, count on or subtract. To find a missing part in subtraction, add the answer to the take-away number.",
            },
          ],
          lesson: {
            objectives: [
              "Find the missing number in $a + \\_ = b$",
              "Find the missing number in $a - \\_ = b$",
              "Solve word problems where one number is unknown",
            ],
            explanation: [
              "In $5 + \\_ = 9$, the missing number is what you add to 5 to reach 9. Count on from 5: 6, 7, 8, 9 — that is 4 steps, so the answer is 4.",
              "In $9 - \\_ = 4$, the missing number is what you take away from 9 to leave 4. Since $4 + 5 = 9$, the answer is 5.",
              "In word problems, first decide whether to add or subtract, then find the missing number.",
            ],
            keyFacts: [
              {
                title: "Count on for missing addends",
                statement:
                  "$5 + \\_ = 9$ means count on from 5 to 9: the answer is 4.",
              },
              {
                title: "Check by adding back",
                statement:
                  "After finding a missing part in subtraction, check by adding: the part plus the answer should make the starting number.",
              },
            ],
            workedExample: {
              problem:
                "Baraka had some oranges. He ate 3 oranges and 5 oranges were left. How many oranges did he have at first?",
              steps: [
                "He ate 3 and 5 were left, so add: $3 + 5 = 8$.",
                "He had 8 oranges at first.",
              ],
              answer: "8",
            },
            commonMistakes: [
              "Counting the starting number again when counting on",
              "Subtracting when the problem needs adding",
              "Forgetting to check the answer in the original sum",
            ],
            realLifeLink:
              "Finding missing numbers is like finding how many more you need: if you have KSh 5 and want KSh 9, you need KSh 4 more.",
            diagrams: [
              table(
                ["Number sentence", "Missing number", "Check"],
                [
                  ["5 + _ = 9", "4", "5 + 4 = 9"],
                  ["8 - _ = 3", "5", "3 + 5 = 8"],
                  ["_ + 6 = 10", "4", "4 + 6 = 10"],
                  ["12 - _ = 7", "5", "7 + 5 = 12"],
                ],
                "Missing number examples",
              ),
            ],
          },
          questions: [
            q1(
              "m1c-miss-01",
              "foundation",
              "What number is missing? $5 + \\_ = 9$",
              num(4),
              "4",
              [
                "Count on from 5 to 9: 6, 7, 8, 9 is 4 steps.",
                "$5 + 4 = 9$.",
              ],
            ),
            q1(
              "m1c-miss-02",
              "foundation",
              "What number is missing? $\\_ + 3 = 7$",
              num(4),
              "4",
              [
                "$4 + 3 = 7$.",
                "Count on from 3 to 7 backwards, or think $7 - 3 = 4$.",
              ],
            ),
            q1(
              "m1c-miss-03",
              "foundation",
              "What number is missing? $9 - \\_ = 5$",
              num(4),
              "4",
              [
                "$5 + 4 = 9$, so taking away 4 leaves 5.",
                "$9 - 4 = 5$.",
              ],
            ),
            q1(
              "m1c-miss-04",
              "foundation",
              "What number is missing? $6 + \\_ = 10$",
              num(4),
              "4",
              [
                "4 is the partner of 6 that makes 10.",
                "$6 + 4 = 10$.",
              ],
            ),
            q1(
              "m1c-miss-05",
              "foundation",
              "What number is missing? $8 - 3 = \\_$",
              num(5),
              "5",
              [
                "Count back from 8 by 3: 7, 6, 5.",
                "$8 - 3 = 5$.",
              ],
            ),
            q1(
              "m1c-miss-06",
              "standard",
              "What number is missing? $12 - \\_ = 7$",
              num(5),
              "5",
              [
                "$7 + 5 = 12$, so the missing number is 5.",
                "Check: $12 - 5 = 7$.",
              ],
            ),
            q1(
              "m1c-miss-07",
              "standard",
              "What number is missing? $\\_ - 4 = 6$",
              num(10),
              "10",
              [
                "$6 + 4 = 10$, so the starting number is 10.",
                "Check: $10 - 4 = 6$.",
              ],
            ),
            q1(
              "m1c-miss-08",
              "standard",
              "Kamau had some beads. He gave away 3 beads and 6 beads were left. How many beads did he have at first?",
              num(9),
              "9",
              [
                "Add the given away and left: $3 + 6 = 9$.",
                "He had 9 beads at first.",
              ],
            ),
            q1(
              "m1c-miss-09",
              "standard",
              "Amina wants to buy a toy for KSh 10. She has KSh 4. How much more money does she need?",
              num(6, "shillings"),
              "KSh 6",
              [
                "$10 - 4 = 6$, or $4 + 6 = 10$.",
                "She needs KSh 6 more.",
              ],
            ),
            q1(
              "m1c-miss-10",
              "standard",
              "What number is missing? $15 - \\_ = 9$",
              num(6),
              "6",
              [
                "$9 + 6 = 15$.",
                "The missing number is 6.",
              ],
            ),
            q1(
              "m1c-miss-11",
              "standard",
              "Otieno is thinking of a number. He adds 5 and gets 11. What is his number?",
              num(6),
              "6",
              [
                "$6 + 5 = 11$, so his number is 6.",
                "Check: $11 - 5 = 6$.",
              ],
            ),
            bq({
              key: "m1c-miss-12",
              difficulty: "advanced",
              prompt:
                "A class has 20 learners. 8 learners are boys. How many learners are girls?",
              answer: num(12),
              finalAnswer: "12 learners",
              steps: [
                [
                  "Find the missing part: $20 - 8$.",
                  "The girls are the part of 20 that is not boys.",
                  "M1",
                ],
                [
                  "$20 - 8 = 12$.",
                  "There are 12 girls.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1c-miss-13",
              "advanced",
              "Wanjiru had 12 beads. She gave 4 beads to her sister and then bought 3 more beads. How many beads does she have now?",
              num(11),
              "11",
              [
                "$12 - 4 = 8$, then $8 + 3 = 11$.",
                "Two steps: take away 4, then add 3.",
              ],
            ),
            q1(
              "m1c-miss-14",
              "advanced",
              "What number is missing? $\\_ + \\_ = 10$ where both numbers are the same",
              num(5),
              "5",
              [
                "The only equal partners of 10 are 5 and 5.",
                "$5 + 5 = 10$.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "time-ordinals-and-money",
      title: "Ordinals, Time and Money",
      description:
        "Use ordinal numbers, tell the time to the hour and half past, and recognise Kenyan coins and shillings.",
      concepts: [
        makeConcept({
          slug: "ordinal-numbers",
          title: "Ordinal Numbers",
          summary:
            "Use first, second, third and so on up to tenth to say a position in a line or order.",
          principles: [
            {
              kind: "definition",
              title: "Ordinal number",
              statement:
                "Ordinal numbers tell the position of something in order: first, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth.",
            },
            {
              kind: "convention",
              title: "Ordinals in order",
              statement:
                "First comes before second, second before third, and so on. The last position in a group of ten is tenth.",
            },
          ],
          lesson: {
            objectives: [
              "Say the ordinal word for a position in a line",
              "Put events in order using ordinal numbers",
              "Tell what comes before and after an ordinal number",
            ],
            explanation: [
              "Ordinal numbers name positions: the child at the very front of a line is first, the next is second, then third, fourth, fifth and so on.",
              "We use ordinals for races too: the runner who finishes at the front is first, the next finisher is second, and so on up to tenth.",
              "To say what comes before or after an ordinal, say the number words in order: first, second, third, fourth, fifth.",
            ],
            keyFacts: [
              {
                title: "Ordinal list",
                statement:
                  "1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 6th sixth, 7th seventh, 8th eighth, 9th ninth, 10th tenth.",
              },
              {
                title: "Position words",
                statement:
                  "Between means in the middle of two positions. Last means the final position.",
              },
            ],
            workedExample: {
              problem:
                "Five children are in a line: Amina is first, Baraka is second, Wanjiru is third, Otieno is fourth, Kip is fifth. Who is in the third position?",
              steps: [
                "Count the positions: first Amina, second Baraka, third Wanjiru.",
                "Wanjiru is in the third position.",
              ],
              answer: "Wanjiru",
            },
            commonMistakes: [
              "Saying 'three' instead of 'third' for a position",
              "Counting the wrong number of people when finding a position",
              "Mixing up before and after",
            ],
            realLifeLink:
              "Ordinals are used in races, queues at the shop, and telling the order of days and events.",
            diagrams: [
              table(
                ["Position", "Ordinal word", "Number"],
                [
                  ["1", "first", "1st"],
                  ["2", "second", "2nd"],
                  ["3", "third", "3rd"],
                  ["4", "fourth", "4th"],
                  ["5", "fifth", "5th"],
                  ["10", "tenth", "10th"],
                ],
                "Ordinal numbers",
              ),
            ],
          },
          questions: [
            q1(
              "m1c-ord-01",
              "foundation",
              "Kamau finishes a race at the very front. What position is he in?",
              text(["first", "1st"]),
              "first",
              [
                "The front position is first.",
                "First means position 1.",
              ],
            ),
            q1(
              "m1c-ord-02",
              "foundation",
              "What comes after second?",
              text(["third", "3rd"]),
              "third",
              [
                "The order is first, second, third.",
                "Third comes after second.",
              ],
            ),
            q1(
              "m1c-ord-03",
              "foundation",
              "What comes before fifth?",
              text(["fourth", "4th"]),
              "fourth",
              [
                "The order is fourth, fifth.",
                "Fourth comes before fifth.",
              ],
            ),
            q1(
              "m1c-ord-04",
              "foundation",
              "Amina is third in the queue. How many children are in front of her?",
              num(2),
              "2",
              [
                "First and second are in front of third.",
                "There are 2 children in front of her.",
              ],
            ),
            q1(
              "m1c-ord-05",
              "foundation",
              "What is the last position in a race with 6 runners?",
              text(["sixth", "6th"]),
              "sixth",
              [
                "Six runners fill positions first to sixth.",
                "The last position is sixth.",
              ],
            ),
            q1(
              "m1c-ord-06",
              "foundation",
              "In the line, Kip is between second and fourth. What position is Kip in?",
              text(["third", "3rd"]),
              "third",
              [
                "The position between second and fourth is third.",
                "Kip is third.",
              ],
            ),
            q1(
              "m1c-ord-07",
              "standard",
              "Wanjiru finished a race: Otieno was first, Wanjiru was second, Amina was third. What position was Wanjiru in?",
              text(["second", "2nd"]),
              "second",
              [
                "Otieno first, then Wanjiru second, then Amina third.",
                "Wanjiru was second.",
              ],
            ),
            q1(
              "m1c-ord-08",
              "standard",
              "Five books are on a shelf. The red book is first, the blue book is second, the green book is third. What position is the green book?",
              text(["third", "3rd"]),
              "third",
              [
                "Count the order: first red, second blue, third green.",
                "The green book is third.",
              ],
            ),
            q1(
              "m1c-ord-09",
              "standard",
              "In a line of children, Baraka is fifth. How many children are behind him if there are 8 children altogether?",
              num(3),
              "3",
              [
                "Positions after fifth in a group of 8 are sixth, seventh, eighth.",
                "There are 3 children behind him.",
              ],
            ),
            q1(
              "m1c-ord-10",
              "standard",
              "The runners finished in this order: Kamau, Otieno, Wanjiru, Amina. Who finished between Otieno and Amina?",
              text(["Wanjiru"]),
              "Wanjiru",
              [
                "Order: Kamau first, Otieno second, Wanjiru third, Amina fourth.",
                "Wanjiru is between Otieno and Amina.",
              ],
            ),
            q1(
              "m1c-ord-11",
              "standard",
              "What is the ordinal word for position 10?",
              text(["tenth", "10th"]),
              "tenth",
              [
                "The ordinals go first to tenth.",
                "Position 10 is tenth.",
              ],
            ),
            q1(
              "m1c-ord-12",
              "standard",
              "Amina, Baraka and Kip are in a line. Baraka is second and Kip is third. Who is first?",
              text(["Amina"]),
              "Amina",
              [
                "The remaining position is first.",
                "Amina must be first.",
              ],
            ),
            q1(
              "m1c-ord-13",
              "advanced",
              "In a race of 9 runners, Otieno finished eighth. Who finished right after him?",
              text(["ninth", "9th"]),
              "ninth",
              [
                "The position after eighth is ninth.",
                "The ninth runner finished after Otieno.",
              ],
            ),
            q1(
              "m1c-ord-14",
              "advanced",
              "Five children line up for lunch. Wanjiru is behind Amina but in front of Baraka. If Amina is second and Baraka is fourth, what position is Wanjiru in?",
              text(["third", "3rd"]),
              "third",
              [
                "Second, then third, then fourth — Wanjiru is between them.",
                "Wanjiru is third.",
              ],
            ),
            bq({
              key: "m1c-ord-15",
              difficulty: "advanced",
              prompt:
                "Six runners finished a race. Kamau was first, Otieno second, Wanjiru third, Amina fourth, Baraka fifth and Kip sixth. Which runner finished immediately before Baraka?",
              answer: text(["Amina"]),
              finalAnswer: "Amina",
              steps: [
                [
                  "List the order: first Kamau, second Otieno, third Wanjiru, fourth Amina, fifth Baraka, sixth Kip.",
                  "Find Baraka's position: fifth.",
                  "M1",
                ],
                [
                  "The runner before fifth (Baraka) is fourth, Amina.",
                  "The position before fifth is fourth.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "telling-time",
          title: "Telling Time to the Hour and Half Past",
          summary:
            "Read a clock face to tell the time to the hour (o'clock) and half past.",
          principles: [
            {
              kind: "definition",
              title: "O'clock",
              statement:
                "When the long hand points to 12, the time is o'clock, like 3 o'clock or 8 o'clock.",
            },
            {
              kind: "convention",
              title: "Half past",
              statement:
                "When the long hand points to 6, the time is half past the hour shown by the short hand.",
            },
          ],
          lesson: {
            objectives: [
              "Tell the time to the hour from a clock face",
              "Tell the time to half past the hour",
              "Match daily events to o'clock and half past times",
            ],
            explanation: [
              "A clock has a short hand for hours and a long hand for minutes. When the long hand points to 12, we say o'clock: if the short hand points to 4, it is 4 o'clock.",
              "When the long hand points to 6, half an hour has passed, so we say half past. If the short hand is between 4 and 5, it is half past 4.",
              "The short hand moves slowly from one number to the next as time passes.",
            ],
            keyFacts: [
              {
                title: "Long hand to 12",
                statement:
                  "Long hand on 12 means o'clock; read the hour from the short hand.",
              },
              {
                title: "Long hand to 6",
                statement:
                  "Long hand on 6 means half past; the short hand shows which hour has passed halfway.",
              },
            ],
            workedExample: {
              problem:
                "On the clock, the short hand is between 7 and 8, and the long hand points to 6. What time is it?",
              steps: [
                "Long hand on 6 means half past.",
                "Short hand past 7 means half past 7.",
              ],
              answer: "half past 7",
            },
            commonMistakes: [
              "Reading the long hand as the hour hand",
              "Saying half past 8 when the short hand has only just passed 7",
              "Forgetting that o'clock needs the long hand on 12",
            ],
            realLifeLink:
              "We use the time to know when to go to school, eat lunch, and sleep.",
            diagrams: [
              table(
                ["Long hand points to", "Short hand points to", "Time"],
                [
                  ["12", "3", "3 o'clock"],
                  ["12", "8", "8 o'clock"],
                  ["6", "between 4 and 5", "half past 4"],
                  ["6", "between 9 and 10", "half past 9"],
                ],
                "Reading a clock face",
              ),
            ],
          },
          questions: [
            q1(
              "m1c-time-01",
              "foundation",
              "On a clock, the long hand points to 12 and the short hand points to 3. What time is it?",
              mcq(
                ["half past 3", "3 o'clock", "12 o'clock", "half past 12"],
                1,
              ),
              "3 o'clock",
              [
                "Long hand on 12 means o'clock; short hand on 3 means 3 o'clock.",
                "The time is 3 o'clock.",
              ],
            ),
            q1(
              "m1c-time-02",
              "foundation",
              "The long hand points to 12 and the short hand points to 7. What time is it?",
              mcq(
                ["7 o'clock", "half past 7", "12 o'clock", "half past 12"],
                0,
              ),
              "7 o'clock",
              [
                "Long hand on 12 and short hand on 7 means 7 o'clock.",
                "The time is 7 o'clock.",
              ],
            ),
            q1(
              "m1c-time-03",
              "foundation",
              "Which hand on a clock is longer: the hour hand or the minute hand?",
              mcq(["The hour hand", "The minute hand", "Both are the same", "Neither"], 1),
              "The minute hand",
              [
                "The minute (long) hand is longer than the hour (short) hand.",
                "The long hand shows minutes.",
              ],
            ),
            q1(
              "m1c-time-04",
              "foundation",
              "The long hand points to 6 and the short hand points to 5. What time is it?",
              mcq(
                ["5 o'clock", "half past 5", "half past 6", "6 o'clock"],
                1,
              ),
              "half past 5",
              [
                "Long hand on 6 means half past; short hand on 5 means hour 5.",
                "The time is half past 5.",
              ],
            ),
            q1(
              "m1c-time-05",
              "foundation",
              "School break time is at 10 o'clock. Where does the long hand point at 10 o'clock?",
              mcq(["6", "12", "3", "9"], 1),
              "12",
              [
                "At o'clock the long hand always points to 12.",
                "The long hand points to 12.",
              ],
            ),
            q1(
              "m1c-time-06",
              "foundation",
              "What time is it when the long hand points to 12 and the short hand points to 9?",
              text(["9 o'clock", "nine o'clock"]),
              "9 o'clock",
              [
                "Long hand on 12 means o'clock; short hand on 9.",
                "The time is 9 o'clock.",
              ],
            ),
            q1(
              "m1c-time-07",
              "standard",
              "The long hand points to 6 and the short hand is between 2 and 3. What time is it?",
              mcq(
                ["2 o'clock", "half past 3", "half past 2", "3 o'clock"],
                2,
              ),
              "half past 2",
              [
                "Long hand on 6 means half past; short hand past 2 means hour 2.",
                "The time is half past 2.",
              ],
            ),
            q1(
              "m1c-time-08",
              "standard",
              "It is half past 8. Where does the short hand point?",
              mcq(
                ["Exactly on 8", "Between 8 and 9", "Exactly on 9", "Between 7 and 8"],
                1,
              ),
              "Between 8 and 9",
              [
                "At half past, the short hand has moved halfway to the next number.",
                "It points between 8 and 9.",
              ],
            ),
            q1(
              "m1c-time-09",
              "standard",
              "Lunch is at 1 o'clock. Where does the short hand point?",
              mcq(["12", "1", "6", "halfway between 1 and 2"], 1),
              "1",
              [
                "At o'clock the short hand points exactly to the hour number.",
                "It points to 1.",
              ],
            ),
            q1(
              "m1c-time-10",
              "standard",
              "The short hand points to 4 and the long hand points to 6. What time is it?",
              text(["half past 4", "half past four"]),
              "half past 4",
              [
                "Long hand on 6 means half past; short hand on 4.",
                "The time is half past 4.",
              ],
            ),
            q1(
              "m1c-time-11",
              "standard",
              "It is 5 o'clock now. The long hand moves to 6. What time will it be?",
              text(["half past 5", "half past five"]),
              "half past 5",
              [
                "Long hand on 6 means half past; hour is still 5.",
                "It will be half past 5.",
              ],
            ),
            q1(
              "m1c-time-12",
              "standard",
              "Which of these is a time to the hour (o'clock)?",
              mcq(
                ["half past 3", "3 o'clock", "half past 9", "half past 12"],
                1,
              ),
              "3 o'clock",
              [
                "O'clock times have the long hand on 12.",
                "3 o'clock is a time to the hour.",
              ],
            ),
            q1(
              "m1c-time-13",
              "advanced",
              "It is half past 7 now. When the long hand moves to 12, what time will it be?",
              text(["8 o'clock", "eight o'clock"]),
              "8 o'clock",
              [
                "Long hand on 12 means o'clock; short hand will have reached 8.",
                "It will be 8 o'clock.",
              ],
            ),
            q1(
              "m1c-time-14",
              "advanced",
              "Amina goes to bed at 9 o'clock. Her brother goes to bed at half past 9. Who goes to bed later?",
              text(["Her brother", "The brother"]),
              "Her brother",
              [
                "Half past 9 is later than 9 o'clock.",
                "Her brother goes to bed later.",
              ],
            ),
            bq({
              key: "m1c-time-15",
              difficulty: "advanced",
              prompt:
                "At half past 6 the long hand points to 6. The short hand is between 6 and 7. What time is it?",
              answer: mcq(
                ["6 o'clock", "half past 6", "half past 7", "7 o'clock"],
                1,
              ),
              finalAnswer: "half past 6",
              steps: [
                [
                  "Long hand on 6 means the time is half past an hour.",
                  "Check which hand shows the hour.",
                  "M1",
                ],
                [
                  "Short hand past 6 and before 7 means hour 6.",
                  "The time is half past 6.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1c-time-16",
              "advanced",
              "It is 11 o'clock at night. The long hand moves to 12 again after one more hour. What time will it be?",
              text(["12 o'clock", "midnight", "twelve o'clock"]),
              "12 o'clock",
              [
                "One hour after 11 o'clock is 12 o'clock (midnight).",
                "The time will be 12 o'clock.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "coins-and-shillings",
          title: "Coins and Shillings",
          summary:
            "Recognise Kenyan coins and notes, know their values, and find totals and change.",
          principles: [
            {
              kind: "definition",
              title: "Money",
              statement:
                "Money is what we use to buy things. In Kenya we use shillings and cents.",
            },
            {
              kind: "convention",
              title: "Coins and notes",
              statement:
                "Common coins are 1, 5, 10, 20, 50 and 100 cents; a 100-cent coin is 1 shilling. Notes come in 50, 100, 200, 500 and 1000 shillings.",
            },
          ],
          lesson: {
            objectives: [
              "Name coins and say their values",
              "Find the total value of a group of coins",
              "Work out simple change after buying something",
            ],
            explanation: [
              "Money in Kenya is counted in shillings and cents. 100 cents make 1 shilling, so a 100-cent coin is the same as a 1-shilling coin.",
              "To find the total, add the values of the coins. Two 50-cent coins make KSh 1.",
              "Change is what is left after paying. If you pay with KSh 1 and spend 50 cents, your change is 50 cents.",
            ],
            keyFacts: [
              {
                title: "100 cents = 1 shilling",
                statement:
                  "One hundred cents make one shilling; the 100-cent coin equals 1 shilling.",
              },
              {
                title: "Counting money",
                statement:
                  "Add the coin values together, starting with the biggest coin.",
              },
            ],
            workedExample: {
              problem:
                "Kip has one 50-cent coin and two 10-cent coins. How much money does he have?",
              steps: [
                "Add the values: $50 + 10 + 10$ cents.",
                "Total: 70 cents.",
              ],
              answer: "70 cents",
            },
            commonMistakes: [
              "Mixing up cents and shillings",
              "Adding the number of coins instead of their values",
              "Forgetting that 100 cents is 1 shilling",
            ],
            realLifeLink:
              "We use money at the market, in shops and to pay for transport.",
            diagrams: [
              table(
                ["Coin or note", "Value"],
                [
                  ["1-cent coin", "1 cent"],
                  ["50-cent coin", "50 cents (half a shilling)"],
                  ["100-cent coin", "1 shilling"],
                  ["50-shilling note", "KSh 50"],
                  ["100-shilling note", "KSh 100"],
                ],
                "Kenyan money values",
              ),
            ],
          },
          questions: [
            q1(
              "m1c-money-01",
              "foundation",
              "Which coin is worth the most: a 1-cent coin, a 50-cent coin, or a 10-cent coin?",
              mcq(["1-cent coin", "50-cent coin", "10-cent coin", "They are all equal"], 1),
              "50-cent coin",
              [
                "50 cents is more than 10 cents and 1 cent.",
                "The 50-cent coin is worth the most.",
              ],
            ),
            q1(
              "m1c-money-02",
              "foundation",
              "How many cents make 1 shilling?",
              num(100),
              "100",
              [
                "100 cents = 1 shilling.",
                "There are 100 cents in a shilling.",
              ],
            ),
            q1(
              "m1c-money-03",
              "foundation",
              "What is a 50-cent coin worth in shillings?",
              text(["half a shilling", "half shilling", "0.5 shilling"]),
              "half a shilling",
              [
                "50 cents is half of 100 cents, so half a shilling.",
                "A 50-cent coin is half a shilling.",
              ],
            ),
            q1(
              "m1c-money-04",
              "foundation",
              "Wanjiru has one 100-cent coin. How much money does she have?",
              text(["1 shilling", "one shilling", "KSh 1"]),
              "1 shilling",
              [
                "100 cents make 1 shilling.",
                "She has 1 shilling.",
              ],
            ),
            q1(
              "m1c-money-05",
              "foundation",
              "Otieno buys a sweet for 50 cents. He pays with a 1-shilling coin. How much change does he get?",
              text(["50 cents", "half a shilling", "half shilling"]),
              "50 cents",
              [
                "KSh 1 minus 50 cents leaves 50 cents.",
                "His change is 50 cents.",
              ],
            ),
            q1(
              "m1c-money-06",
              "standard",
              "Kamau has two 50-cent coins. How much money does he have altogether?",
              text(["1 shilling", "one shilling", "KSh 1"]),
              "1 shilling",
              [
                "$50 + 50 = 100$ cents.",
                "100 cents is 1 shilling.",
              ],
            ),
            q1(
              "m1c-money-07",
              "standard",
              "Amina has a 50-shilling note and a 10-shilling coin. How much money does she have in total?",
              num(60, "shillings"),
              "KSh 60",
              [
                "$50 + 10 = 60$ shillings.",
                "She has KSh 60.",
              ],
            ),
            q1(
              "m1c-money-08",
              "standard",
              "Baraka has 3 one-shilling coins. How much money does he have?",
              num(3, "shillings"),
              "KSh 3",
              [
                "$1 + 1 + 1 = 3$ shillings.",
                "He has KSh 3.",
              ],
            ),
            q1(
              "m1c-money-09",
              "standard",
              "A pencil costs KSh 5. Otieno pays with a KSh 10 note. How much change should he get?",
              num(5, "shillings"),
              "KSh 5",
              [
                "$10 - 5 = 5$ shillings.",
                "His change is KSh 5.",
              ],
            ),
            q1(
              "m1c-money-10",
              "standard",
              "Which of these coins is worth half a shilling?",
              mcq(["10-cent coin", "50-cent coin", "1-shilling coin", "20-cent coin"], 1),
              "50-cent coin",
              [
                "50 cents is half of 100 cents.",
                "The 50-cent coin is half a shilling.",
              ],
            ),
            bq({
              key: "m1c-money-11",
              difficulty: "advanced",
              prompt:
                "Kip has five 1-shilling coins. He buys a mango for KSh 3. How much change does he get?",
              answer: num(2, "shillings"),
              finalAnswer: "KSh 2",
              steps: [
                [
                  "Total money: $5 \\times 1 = 5$ shillings, so KSh 5.",
                  "Five 1-shilling coins make KSh 5.",
                  "M1",
                ],
                [
                  "Change: $5 - 3 = 2$ shillings, so KSh 2.",
                  "Subtract the price from the money paid.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1c-money-12",
              "advanced",
              "Which set of coins makes exactly KSh 2?",
              mcq(
                ["Two 1-shilling coins", "Two 50-cent coins", "One 1-shilling coin and one 50-cent coin", "One 50-cent coin"],
                0,
              ),
              "Two 1-shilling coins",
              [
                "KSh 1 + KSh 1 = KSh 2.",
                "Two 1-shilling coins make exactly KSh 2.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
