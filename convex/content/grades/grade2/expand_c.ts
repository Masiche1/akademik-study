import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table, flow } from "../../_bulk.ts";

export const maths2ExpandC: StrandSeed = {
  slug: "fractions-time-money",
  title: "Fractions, Time and Money",
  subStrands: [
    {
      slug: "fractions-equal-parts",
      title: "Fractions and Equal Parts",
      description:
        "Recognise fractions as equal parts of a whole and find halves, quarters and thirds of small numbers.",
      concepts: [
        makeConcept({
          slug: "halves",
          title: "Halves and Equal Parts",
          summary:
            "Understand that a half is one of two equal parts and find halves of numbers up to 50.",
          principles: [
            {
              kind: "definition",
              title: "Fraction",
              statement:
                "A fraction names equal parts of a whole. $\\frac{1}{2}$ means one part out of two equal parts.",
            },
            {
              kind: "convention",
              title: "Equal parts",
              statement:
                "The parts must be EQUAL (the same size). A shape cut into two different-sized pieces does not show halves.",
            },
            {
              kind: "property",
              title: "Finding a half",
              statement:
                "To find half of a number, split it into two equal groups or divide by 2. Half of $12$ is $12 \\div 2 = 6$.",
            },
          ],
          lesson: {
            objectives: [
              "Recognise halves as one of two equal parts",
              "Find half of numbers up to 50",
              "Share a quantity equally between two people",
              "Spot whether a shape has been cut into equal parts",
            ],
            explanation: [
              "When we cut a cake or an orange into two pieces of the SAME size, each piece is a half, written $\\frac{1}{2}$. If the pieces are different sizes, they are not halves.",
              "To find half of a number, think of sharing it between two people equally. Half of 8 is 4 because $4 + 4 = 8$. Half of 20 is 10 because $10 + 10 = 20$.",
              "Sharing equally between 2 is the same as dividing by 2. So 'half of 14' is $14 \\div 2 = 7$.",
            ],
            keyFacts: [
              {
                title: "Half",
                statement:
                  "$\\frac{1}{2}$ is one of two equal parts; two halves make one whole.",
              },
              {
                title: "Half of a number",
                statement:
                  "Find half by dividing by 2: half of $n$ is $n \\div 2$.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru has 16 mangoes. She shares them equally between herself and her brother. How many mangoes does each get?",
              steps: [
                "Sharing equally between 2 means finding half of 16.",
                "$16 \\div 2 = 8$, or count pairs: 1 and 1 until all 16 are shared.",
                "Each gets 8 mangoes, which is $\\frac{1}{2}$ of 16.",
              ],
              answer: "8 mangoes each",
            },
            commonMistakes: [
              "Thinking any two pieces are halves, even if they are not equal",
              "Adding 2 instead of dividing by 2 when finding half",
              "Writing half of 7 as 3 and forgetting there is one left over (half of 7 is $3 \\frac{1}{2}$)",
            ],
            realLifeLink:
              "Sharing a chapati between two friends, cutting a mango into two equal pieces, or splitting a bill in half all use halves.",
            diagrams: [
              table(
                ["Whole", "Two halves", "Half of the number"],
                [
                  ["4", "2 + 2", "2"],
                  ["8", "4 + 4", "4"],
                  ["10", "5 + 5", "5"],
                  ["20", "10 + 10", "10"],
                ],
                "Finding halves by sharing equally",
              ),
            ],
          },
          questions: [
            q1(
              "m2c-half-01",
              "foundation",
              "What is one of two equal parts of a whole called?",
              mcq(
                ["A quarter", "A half", "A third", "The whole"],
                1,
              ),
              "A half",
              [
                "Two equal parts make halves; each part is written $\\frac{1}{2}$.",
                "One of two equal parts is a half.",
              ],
            ),
            q1(
              "m2c-half-02",
              "foundation",
              "A circle is cut into two pieces of exactly the same size. How many halves are there?",
              num(2, "halves"),
              "2 halves",
              [
                "Two equal parts make two halves.",
                "Each equal piece is one half, so there are 2 halves.",
              ],
            ),
            q1(
              "m2c-half-03",
              "foundation",
              "What is half of 8?",
              num(4),
              "4",
              [
                "Half of 8 is $8 \\div 2$.",
                "$8 \\div 2 = 4$, because $4 + 4 = 8$.",
              ],
            ),
            q1(
              "m2c-half-04",
              "foundation",
              "What is half of 10?",
              num(5),
              "5",
              [
                "Half of 10 is $10 \\div 2$.",
                "$10 \\div 2 = 5$, because $5 + 5 = 10$.",
              ],
            ),
            q1(
              "m2c-half-05",
              "foundation",
              "A mango is cut into two equal pieces. What fraction is one piece?",
              mcq(
                ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{4}$", "$\\frac{2}{2}$"],
                1,
              ),
              "$\\frac{1}{2}$",
              [
                "Two equal parts means each is one half.",
                "The fraction is $\\frac{1}{2}$.",
              ],
            ),
            q1(
              "m2c-half-06",
              "foundation",
              "What is half of 6?",
              num(3),
              "3",
              [
                "Half of 6 is $6 \\div 2$.",
                "$6 \\div 2 = 3$, because $3 + 3 = 6$.",
              ],
            ),
            q1(
              "m2c-half-07",
              "foundation",
              "Which shows a shape split into halves?",
              mcq(
                [
                  "A rectangle cut into two pieces of the same size",
                  "A rectangle cut into one big piece and one small piece",
                  "A circle cut into three equal pieces",
                  "A square with no cuts at all",
                ],
                0,
              ),
              "A rectangle cut into two pieces of the same size",
              [
                "Halves need exactly two EQUAL parts.",
                "Only the first option has two equal parts.",
              ],
            ),
            q1(
              "m2c-half-08",
              "standard",
              "What is half of 12?",
              num(6),
              "6",
              [
                "Half of 12 is $12 \\div 2$.",
                "$12 \\div 2 = 6$, because $6 + 6 = 12$.",
              ],
            ),
            q1(
              "m2c-half-09",
              "standard",
              "What is half of 16?",
              num(8),
              "8",
              [
                "Half of 16 is $16 \\div 2$.",
                "Count in 2s eight times: $16 \\div 2 = 8$.",
              ],
            ),
            q1(
              "m2c-half-10",
              "standard",
              "If half of a number is 7, what is the whole number?",
              num(14),
              "14",
              [
                "Two halves make the whole, so double the half.",
                "$7 + 7 = 14$.",
              ],
            ),
            q1(
              "m2c-half-11",
              "standard",
              "Wanjiru shares 18 sweets equally between herself and her brother. How many sweets does each get?",
              num(9, "sweets"),
              "9 sweets",
              [
                "Sharing between 2 is finding half of 18.",
                "$18 \\div 2 = 9$ sweets each.",
              ],
            ),
            q1(
              "m2c-half-12",
              "standard",
              "What is half of 20?",
              num(10),
              "10",
              [
                "Half of 20 is $20 \\div 2$.",
                "$20 \\div 2 = 10$, because $10 + 10 = 20$.",
              ],
            ),
            q1(
              "m2c-half-13",
              "standard",
              "What is half of 14?",
              num(7),
              "7",
              [
                "Half of 14 is $14 \\div 2$.",
                "$14 \\div 2 = 7$, because $7 + 7 = 14$.",
              ],
            ),
            q1(
              "m2c-half-14",
              "standard",
              "Which number has a half of 9?",
              num(18),
              "18",
              [
                "Half of the number is 9, so the whole is $9 \\times 2$.",
                "$9 + 9 = 18$.",
              ],
            ),
            bq({
              key: "m2c-half-15",
              difficulty: "advanced",
              prompt:
                "A trader had 40 mangoes. He sold half of them at the market. How many mangoes did he sell?",
              answer: num(20, "mangoes"),
              finalAnswer: "20 mangoes",
              steps: [
                [
                  "Half of 40 is $40 \\div 2 = 20$.",
                  "Find half by dividing by 2.",
                  "M1",
                ],
                [
                  "He sold 20 mangoes.",
                  "Half of the stock is what was sold.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m2c-half-16",
              difficulty: "advanced",
              prompt:
                "What is half of 8 added to half of 12?",
              answer: num(10),
              finalAnswer: "10",
              steps: [
                [
                  "Half of 8 is 4 and half of 12 is 6.",
                  "Find each half by dividing by 2.",
                  "M1",
                ],
                [
                  "$4 + 6 = 10$.",
                  "Add the two halves together.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m2c-half-17",
              "advanced",
              "Kamau has a rope 60 cm long. He cuts it into two equal pieces. How long is each piece?",
              num(30, "cm"),
              "30 cm",
              [
                "Two equal pieces means halves: $60 \\div 2$.",
                "Each piece is $60 \\div 2 = 30$ cm.",
              ],
            ),
            q1(
              "m2c-half-18",
              "advanced",
              "Which is more: half of 30 or half of 40?",
              mcq(
                ["Half of 30", "Half of 40", "They are equal", "Cannot tell"],
                1,
              ),
              "Half of 40",
              [
                "Half of 30 is 15 and half of 40 is 20.",
                "$20 > 15$, so half of 40 is more.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "quarters-thirds",
          title: "Quarters and Thirds",
          summary:
            "Recognise quarters (one of four equal parts) and thirds (one of three equal parts) and find them of small numbers.",
          principles: [
            {
              kind: "definition",
              title: "Quarter",
              statement:
                "A quarter is one of four equal parts of a whole, written $\\frac{1}{4}$.",
            },
            {
              kind: "definition",
              title: "Third",
              statement:
                "A third is one of three equal parts of a whole, written $\\frac{1}{3}$.",
            },
            {
              kind: "property",
              title: "Comparing unit fractions",
              statement:
                "The more equal parts a whole is split into, the smaller each part: $\\frac{1}{4} < \\frac{1}{3} < \\frac{1}{2}$.",
            },
          ],
          lesson: {
            objectives: [
              "Recognise quarters as one of four equal parts",
              "Recognise thirds as one of three equal parts",
              "Find quarters and thirds of numbers up to 50",
              "Compare halves, thirds and quarters of the same whole",
            ],
            explanation: [
              "A quarter means the whole is shared into 4 equal parts. If a chapati is cut into 4 equal pieces, each piece is $\\frac{1}{4}$. A third means 3 equal parts.",
              "To find a quarter of a number, divide by 4; to find a third, divide by 3. A quarter of 20 is $20 \\div 4 = 5$; a third of 12 is $12 \\div 3 = 4$.",
              "The more pieces you share into, the smaller each piece. Half is bigger than a third, and a third is bigger than a quarter.",
            ],
            keyFacts: [
              {
                title: "Quarters and thirds",
                statement:
                  "$\\frac{1}{4}$ = one of 4 equal parts; $\\frac{1}{3}$ = one of 3 equal parts.",
              },
              {
                title: "Finding parts",
                statement:
                  "Quarter of $n$ is $n \\div 4$; third of $n$ is $n \\div 3$.",
              },
            ],
            workedExample: {
              problem:
                "Amina cuts a cake into 4 equal pieces. She eats one piece. What fraction of the cake did she eat?",
              steps: [
                "The cake was cut into 4 equal parts, so each part is a quarter.",
                "She ate 1 part out of 4, which is $\\frac{1}{4}$.",
              ],
              answer: "$\\frac{1}{4}$ of the cake",
            },
            commonMistakes: [
              "Calling a piece a quarter when the whole is cut into only 2 or 3 parts",
              "Thinking $\\frac{1}{4}$ is bigger than $\\frac{1}{2}$ because 4 is bigger than 2",
              "Dividing by the wrong number: quarter means divide by 4",
            ],
            realLifeLink:
              "A quarter of a litre of milk, a third of a class absent, or cutting a sandwich into quarters for sharing are everyday fractions.",
            diagrams: [
              table(
                ["Fraction", "Number of equal parts", "Meaning"],
                [
                  ["1/2", "2", "one half"],
                  ["1/3", "3", "one third"],
                  ["1/4", "4", "one quarter"],
                ],
                "Unit fractions compared",
              ),
            ],
          },
          questions: [
            q1(
              "m2c-qtr-01",
              "foundation",
              "A quarter is one part out of how many equal parts?",
              num(4, "parts"),
              "4 parts",
              [
                "A quarter means 4 equal parts sharing the whole.",
                "One out of four equal parts is $\\frac{1}{4}$.",
              ],
            ),
            q1(
              "m2c-qtr-02",
              "foundation",
              "A pizza is cut into 3 equal slices. What fraction is one slice?",
              mcq(
                ["$\\frac{1}{4}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{3}{3}$"],
                1,
              ),
              "$\\frac{1}{3}$",
              [
                "Three equal parts means each is a third.",
                "One slice out of 3 is $\\frac{1}{3}$.",
              ],
            ),
            q1(
              "m2c-qtr-03",
              "foundation",
              "What is a third?",
              mcq(
                ["One of two equal parts", "One of three equal parts", "One of four equal parts", "The whole thing"],
                1,
              ),
              "One of three equal parts",
              [
                "A third is written $\\frac{1}{3}$: 1 part out of 3.",
                "So a third is one of three equal parts.",
              ],
            ),
            q1(
              "m2c-qtr-04",
              "foundation",
              "What is a quarter of 8?",
              num(2),
              "2",
              [
                "A quarter of 8 is $8 \\div 4$.",
                "$8 \\div 4 = 2$.",
              ],
            ),
            q1(
              "m2c-qtr-05",
              "foundation",
              "A rope is cut into 4 equal pieces. What fraction is each piece?",
              mcq(
                ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{4}$", "$\\frac{1}{5}$"],
                2,
              ),
              "$\\frac{1}{4}$",
              [
                "Four equal parts means each is a quarter.",
                "Each piece is $\\frac{1}{4}$ of the rope.",
              ],
            ),
            q1(
              "m2c-qtr-06",
              "foundation",
              "Which fraction is the smallest: $\\frac{1}{2}$, $\\frac{1}{3}$ or $\\frac{1}{4}$?",
              mcq(
                ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{4}$", "All are equal"],
                2,
              ),
              "$\\frac{1}{4}$",
              [
                "More parts means smaller pieces: 4 parts gives the smallest piece.",
                "$\\frac{1}{4}$ is the smallest.",
              ],
            ),
            q1(
              "m2c-qtr-07",
              "foundation",
              "What is a third of 9?",
              num(3),
              "3",
              [
                "A third of 9 is $9 \\div 3$.",
                "$9 \\div 3 = 3$.",
              ],
            ),
            q1(
              "m2c-qtr-08",
              "standard",
              "What is a quarter of 12?",
              num(3),
              "3",
              [
                "A quarter of 12 is $12 \\div 4$.",
                "$12 \\div 4 = 3$.",
              ],
            ),
            q1(
              "m2c-qtr-09",
              "standard",
              "What is a third of 12?",
              num(4),
              "4",
              [
                "A third of 12 is $12 \\div 3$.",
                "$12 \\div 3 = 4$.",
              ],
            ),
            q1(
              "m2c-qtr-10",
              "standard",
              "What is a quarter of 20?",
              num(5),
              "5",
              [
                "A quarter of 20 is $20 \\div 4$.",
                "$20 \\div 4 = 5$.",
              ],
            ),
            q1(
              "m2c-qtr-11",
              "standard",
              "If a quarter of a number is 5, what is the whole number?",
              num(20),
              "20",
              [
                "Four quarters make the whole, so multiply by 4.",
                "$5 \\times 4 = 20$.",
              ],
            ),
            q1(
              "m2c-qtr-12",
              "standard",
              "Which is bigger: a half or a quarter of the same cake?",
              mcq(
                ["A quarter", "A half", "They are equal", "Cannot tell"],
                1,
              ),
              "A half",
              [
                "A half is one of 2 parts; a quarter is one of 4 parts.",
                "Fewer, bigger parts means a half is bigger than a quarter.",
              ],
            ),
            q1(
              "m2c-qtr-13",
              "standard",
              "What is a third of 15?",
              num(5),
              "5",
              [
                "A third of 15 is $15 \\div 3$.",
                "$15 \\div 3 = 5$.",
              ],
            ),
            q1(
              "m2c-qtr-14",
              "standard",
              "What is a quarter of 40?",
              num(10),
              "10",
              [
                "A quarter of 40 is $40 \\div 4$.",
                "$40 \\div 4 = 10$.",
              ],
            ),
            bq({
              key: "m2c-qtr-15",
              difficulty: "advanced",
              prompt:
                "Amina cuts a chapati into 4 equal pieces and eats one piece. How many pieces are left?",
              answer: num(3, "pieces"),
              finalAnswer: "3 pieces",
              steps: [
                [
                  "The chapati has 4 equal pieces; she ate 1 piece.",
                  "Identify the number of equal parts.",
                  "M1",
                ],
                [
                  "$4 - 1 = 3$ pieces left.",
                  "Subtract the piece eaten.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m2c-qtr-16",
              difficulty: "advanced",
              prompt:
                "Otieno has 36 oranges. He gives a quarter of them to his sister. How many oranges does he give?",
              answer: num(9, "oranges"),
              finalAnswer: "9 oranges",
              steps: [
                [
                  "A quarter of 36 is $36 \\div 4 = 9$.",
                  "Divide by 4 to find a quarter.",
                  "M1",
                ],
                [
                  "He gives his sister 9 oranges.",
                  "The quarter is the amount given away.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m2c-qtr-17",
              "advanced",
              "Half of 16 is the same as a quarter of which number?",
              num(32),
              "32",
              [
                "Half of 16 is $16 \\div 2 = 8$.",
                "A quarter of 32 is $32 \\div 4 = 8$, so the number is 32.",
              ],
            ),
            q1(
              "m2c-qtr-18",
              "advanced",
              "Which is more: a third of 12 or a quarter of 16?",
              mcq(
                ["A third of 12", "A quarter of 16", "They are equal", "Cannot tell"],
                2,
              ),
              "They are equal",
              [
                "A third of 12 is $12 \\div 3 = 4$.",
                "A quarter of 16 is $16 \\div 4 = 4$. Both are 4, so they are equal.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "time-and-money",
      title: "Time and Money",
      description:
        "Tell time to the hour and half past, and count Kenyan coins and notes to solve money problems.",
      concepts: [
        makeConcept({
          slug: "telling-time",
          title: "Telling Time",
          summary:
            "Read o'clock and half past times on an analogue clock and work out simple time intervals.",
          principles: [
            {
              kind: "convention",
              title: "Parts of a clock",
              statement:
                "The short hand shows the hour and the long hand (minute hand) shows the minutes. The clock face has 12 numbers.",
            },
            {
              kind: "definition",
              title: "O'clock",
              statement:
                "O'clock means the minute hand points at 12. '3 o'clock' means the hour hand is on 3 and the minute hand is on 12.",
            },
            {
              kind: "definition",
              title: "Half past",
              statement:
                "Half past means 30 minutes after the hour. The minute hand points at 6 and the hour hand is halfway to the next number.",
            },
          ],
          lesson: {
            objectives: [
              "Read o'clock and half past times",
              "Tell how many minutes are in an hour and a half hour",
              "Work out simple time intervals like 'in 2 hours'",
              "Sequence daily events by time",
            ],
            explanation: [
              "At o'clock times, the minute hand points straight up at 12 and the hour hand points exactly at the hour number. At 5 o'clock, the hour hand is on 5.",
              "At half past, the minute hand points at 6 (30 minutes) and the hour hand has moved halfway towards the next number. 'Half past 4' is 30 minutes after 4 o'clock.",
              "There are 60 minutes in 1 hour and 30 minutes in half an hour. If it is 2 o'clock, in 2 hours it will be 4 o'clock.",
            ],
            keyFacts: [
              {
                title: "Clock hands",
                statement:
                  "Short hand = hour; long hand = minutes.",
              },
              {
                title: "Minutes",
                statement:
                  "1 hour = 60 minutes; half an hour = 30 minutes.",
              },
            ],
            workedExample: {
              problem:
                "A film starts at 4 o'clock and ends at 5 o'clock. How long does the film last?",
              steps: [
                "From 4 o'clock to 5 o'clock is one hour.",
                "The film lasts 1 hour (60 minutes).",
              ],
              answer: "1 hour",
            },
            commonMistakes: [
              "Reading the hour hand as pointing between numbers at o'clock — at o'clock it points exactly at the number",
              "Thinking half past means the minute hand points at 3 instead of 6",
              "Counting the hour number the hour hand is moving towards at half past",
            ],
            realLifeLink:
              "School bells, matatu departure times, TV programmes and market opening times are all told using o'clock and half past.",
            diagrams: [
              table(
                ["Time", "Minute hand points at", "Hour hand points at"],
                [
                  ["3 o'clock", "12", "3"],
                  ["Half past 5", "6", "between 5 and 6"],
                  ["10 o'clock", "12", "10"],
                ],
                "Reading an analogue clock",
              ),
            ],
          },
          questions: [
            q1(
              "m2c-time-01",
              "foundation",
              "On a clock, which hand shows the hour?",
              mcq(
                ["The long hand", "The short hand", "Both hands together", "Neither hand"],
                1,
              ),
              "The short hand",
              [
                "The short hand is the hour hand; the long hand shows minutes.",
                "The answer is the short hand.",
              ],
            ),
            q1(
              "m2c-time-02",
              "foundation",
              "How many minutes are there in 1 hour?",
              num(60, "minutes"),
              "60 minutes",
              [
                "One full turn of the minute hand is 60 minutes.",
                "1 hour = 60 minutes.",
              ],
            ),
            q1(
              "m2c-time-03",
              "foundation",
              "At o'clock times, where does the minute hand point?",
              mcq(["At the 3", "At the 6", "At the 9", "At the 12"], 3),
              "At the 12",
              [
                "O'clock means zero minutes past the hour.",
                "The minute hand points at 12 at every o'clock time.",
              ],
            ),
            q1(
              "m2c-time-04",
              "foundation",
              "The hour hand points at 3 and the minute hand points at 12. What time is it?",
              mcq(
                ["Half past 3", "3 o'clock", "12 o'clock", "3:30"],
                1,
              ),
              "3 o'clock",
              [
                "Minute hand at 12 means o'clock; hour hand on 3 means the 3rd hour.",
                "The time is 3 o'clock.",
              ],
            ),
            q1(
              "m2c-time-05",
              "foundation",
              "When it is half past, where does the minute hand point?",
              mcq(["At the 12", "At the 3", "At the 6", "At the 9"], 2),
              "At the 6",
              [
                "Half past is 30 minutes; 30 minutes is halfway round the clock.",
                "The minute hand points at 6.",
              ],
            ),
            q1(
              "m2c-time-06",
              "foundation",
              "How many hours pass from 1 o'clock to 3 o'clock?",
              num(2, "hours"),
              "2 hours",
              [
                "Count on: 1 o'clock, 2 o'clock, 3 o'clock.",
                "That is 2 hours.",
              ],
            ),
            q1(
              "m2c-time-07",
              "foundation",
              "How many minutes are in half an hour?",
              num(30, "minutes"),
              "30 minutes",
              [
                "Half of 60 minutes is 30 minutes.",
                "Half an hour = 30 minutes.",
              ],
            ),
            q1(
              "m2c-time-08",
              "standard",
              "It is 2 o'clock now. What time will it be in 2 hours?",
              mcq(
                ["3 o'clock", "4 o'clock", "Half past 2", "12 o'clock"],
                1,
              ),
              "4 o'clock",
              [
                "Add 2 hours to 2 o'clock.",
                "$2 + 2 = 4$, so it will be 4 o'clock.",
              ],
            ),
            q1(
              "m2c-time-09",
              "standard",
              "A film starts at 4 o'clock and ends at 5 o'clock. How long does the film last?",
              num(1, "hour"),
              "1 hour",
              [
                "From 4 o'clock to 5 o'clock is one hour.",
                "The film lasts 1 hour (60 minutes).",
              ],
            ),
            q1(
              "m2c-time-10",
              "standard",
              "How many minutes past the hour is half past?",
              num(30, "minutes"),
              "30 minutes",
              [
                "Half past means half of the 60 minutes have passed.",
                "Half of 60 is 30 minutes.",
              ],
            ),
            q1(
              "m2c-time-11",
              "standard",
              "The minute hand points at 6 and the hour hand is between 5 and 6. What time is it?",
              mcq(
                ["5 o'clock", "Half past 5", "Half past 6", "6 o'clock"],
                1,
              ),
              "Half past 5",
              [
                "Minute hand at 6 means half past; hour hand has passed 5 but not reached 6.",
                "The time is half past 5.",
              ],
            ),
            q1(
              "m2c-time-12",
              "standard",
              "How many minutes are there from 12 o'clock to half past 12?",
              num(30, "minutes"),
              "30 minutes",
              [
                "Half past is 30 minutes after the hour.",
                "From 12 o'clock to half past 12 is 30 minutes.",
              ],
            ),
            q1(
              "m2c-time-13",
              "standard",
              "Mum leaves home at 9 o'clock and returns at 1 o'clock. How many hours was she away?",
              num(4, "hours"),
              "4 hours",
              [
                "Count the hours: 9 to 10, 10 to 11, 11 to 12, 12 to 1.",
                "She was away for 4 hours.",
              ],
            ),
            q1(
              "m2c-time-14",
              "standard",
              "If the hour hand is between 4 and 5 and the minute hand points at 12, what time is it?",
              mcq(
                ["Half past 4", "4 o'clock", "5 o'clock", "Quarter past 4"],
                1,
              ),
              "4 o'clock",
              [
                "Minute hand at 12 means o'clock.",
                "The hour hand just passed 4, so it is 4 o'clock.",
              ],
            ),
            bq({
              key: "m2c-time-15",
              difficulty: "advanced",
              prompt:
                "Wanjiru wakes up at half past 6 and spends 1 hour getting ready. What time is she ready?",
              answer: text(["half past 7", "half past seven", "7:30"]),
              finalAnswer: "Half past 7",
              steps: [
                [
                  "Start at half past 6 and add 1 hour.",
                  "Adding 1 hour moves to the next o'clock-plus-half time.",
                  "M1",
                ],
                [
                  "Half past 6 + 1 hour = half past 7.",
                  "One hour after half past 6 is half past 7.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m2c-time-16",
              difficulty: "advanced",
              prompt:
                "School ends at 4 o'clock. Kamau plays football for 1 hour, then does homework for 30 minutes. What time does he finish homework?",
              answer: text(["half past 5", "half past five", "5:30"]),
              finalAnswer: "Half past 5",
              steps: [
                [
                  "4 o'clock + 1 hour = 5 o'clock.",
                  "Add the football hour first.",
                  "M1",
                ],
                [
                  "5 o'clock + 30 minutes = half past 5.",
                  "Add 30 minutes to reach half past 5.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m2c-time-17",
              "advanced",
              "How many minutes are there from 1 o'clock to half past 2?",
              num(90, "minutes"),
              "90 minutes",
              [
                "From 1 o'clock to 2 o'clock is 60 minutes; half past 2 is 30 more.",
                "$60 + 30 = 90$ minutes.",
              ],
            ),
            q1(
              "m2c-time-18",
              "advanced",
              "It is now half past 3. What time will it be in 30 minutes?",
              mcq(
                ["Half past 4", "4 o'clock", "Half past 3", "5 o'clock"],
                1,
              ),
              "4 o'clock",
              [
                "30 minutes after half past 3 is 60 minutes after 3 o'clock.",
                "60 minutes is exactly 1 hour, so it is 4 o'clock.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "coins-and-money",
          title: "Coins, Notes and Money Problems",
          summary:
            "Recognise Kenyan coins and notes and count amounts up to KSh 200 to solve buying and change problems.",
          principles: [
            {
              kind: "definition",
              title: "Money",
              statement:
                "Kenya uses shillings (KSh) and cents. Coins come in 1, 5, 10, 20, 40 and 50 shillings; notes come in 50, 100, 200, 500 and 1000 shillings.",
            },
            {
              kind: "convention",
              title: "Cents and shillings",
              statement:
                "100 cents make 1 shilling. A coin worth KSh 1 is 100 cents.",
              },
            {
              kind: "property",
              title: "Counting money",
              statement:
                "Add the values of coins and notes together. To find change, subtract the price from the amount paid.",
            },
          ],
          lesson: {
            objectives: [
              "Name and value Kenyan coins and notes",
              "Count collections of coins and notes",
              "Find the total cost of two items",
              "Calculate change from a purchase",
            ],
            explanation: [
              "Kenyan coins are worth KSh 1, 5, 10, 20, 40 and 50. The 50-shilling coin and the 50, 100, 200, 500 and 1000-shilling notes are also used.",
              "To count money, add the values: a 20-shilling coin plus a 10-shilling coin is KSh 30. Five 10-shilling coins make KSh 50.",
              "For change, subtract: if you pay KSh 100 for something costing KSh 65, your change is $100 - 65 = 35$ shillings. For two items, add the prices first.",
            ],
            keyFacts: [
              {
                title: "Kenyan coins",
                statement:
                  "Coins: KSh 1, 5, 10, 20, 40, 50. Notes: KSh 50, 100, 200, 500, 1000.",
              },
              {
                title: "Change",
                statement:
                  "Change = amount paid - price. Add prices first when buying two things.",
              },
            ],
            workedExample: {
              problem:
                "Baraka buys a pen for KSh 25 and a rubber for KSh 15. He pays with a KSh 50 coin. How much change does he get?",
              steps: [
                "Total cost: $25 + 15 = 40$ shillings.",
                "Change: $50 - 40 = 10$ shillings.",
                "Baraka gets KSh 10 change.",
              ],
              answer: "KSh 10 change",
            },
            commonMistakes: [
              "Adding the price to the money paid instead of subtracting for change",
              "Forgetting to add both item prices before finding change",
              "Thinking a KSh 1 coin is worth 1 cent instead of 100 cents",
            ],
            realLifeLink:
              "Every market purchase involves counting coins and notes and working out change — this is money maths in action.",
            diagrams: [
              table(
                ["Coins/notes", "Value (KSh)", "Counted total"],
                [
                  ["3 x 10-shilling coins", "10 each", "30"],
                  ["1 x 50 note + 1 x 20 coin", "50 + 20", "70"],
                  ["5 x 5-shilling coins", "5 each", "25"],
                ],
                "Counting Kenyan money",
              ),
            ],
          },
          questions: [
            q1(
              "m2c-money-01",
              "foundation",
              "Which of these is a Kenyan coin?",
              mcq(
                ["A US dollar coin", "A 10-shilling coin", "A 5-euro coin", "A pound coin"],
                1,
              ),
              "A 10-shilling coin",
              [
                "Kenya uses shillings; coins include 1, 5, 10, 20, 40 and 50 shillings.",
                "A 10-shilling coin is Kenyan money.",
              ],
            ),
            q1(
              "m2c-money-02",
              "foundation",
              "How many cents make 1 shilling?",
              num(100, "cents"),
              "100 cents",
              [
                "One shilling is divided into 100 cents.",
                "100 cents = KSh 1.",
              ],
            ),
            q1(
              "m2c-money-03",
              "foundation",
              "Which is the smallest Kenyan coin?",
              mcq(
                ["50-shilling coin", "20-shilling coin", "1-shilling coin", "10-shilling coin"],
                2,
              ),
              "1-shilling coin",
              [
                "Kenyan coins are 1, 5, 10, 20, 40 and 50 shillings.",
                "The smallest value is KSh 1.",
              ],
            ),
            q1(
              "m2c-money-04",
              "foundation",
              "How many 10-shilling coins make KSh 20?",
              num(2, "coins"),
              "2 coins",
              [
                "$10 + 10 = 20$.",
                "Two 10-shilling coins make KSh 20.",
              ],
            ),
            q1(
              "m2c-money-05",
              "foundation",
              "What is KSh 5 + KSh 10?",
              num(15, "shillings"),
              "KSh 15",
              [
                "Add the values: $5 + 10$.",
                "The total is KSh 15.",
              ],
            ),
            q1(
              "m2c-money-06",
              "foundation",
              "How many 10-shilling coins make KSh 50?",
              num(5, "coins"),
              "5 coins",
              [
                "Count in 10s until you reach 50: 10, 20, 30, 40, 50.",
                "You need 5 coins.",
              ],
            ),
            q1(
              "m2c-money-07",
              "foundation",
              "Which note is worth KSh 100?",
              mcq(
                ["KSh 50 note", "KSh 100 note", "KSh 20 coin", "KSh 10 coin"],
                1,
              ),
              "KSh 100 note",
              [
                "Kenyan notes come in 50, 100, 200, 500 and 1000 shillings.",
                "The KSh 100 note is worth one hundred shillings.",
              ],
            ),
            q1(
              "m2c-money-08",
              "standard",
              "What is KSh 20 + KSh 50?",
              num(70, "shillings"),
              "KSh 70",
              [
                "Add the values: $20 + 50$.",
                "The total is KSh 70.",
              ],
            ),
            q1(
              "m2c-money-09",
              "standard",
              "What is the total of three 10-shilling coins?",
              num(30, "shillings"),
              "KSh 30",
              [
                "Three coins of KSh 10: $10 + 10 + 10$.",
                "The total is KSh 30.",
              ],
            ),
            q1(
              "m2c-money-10",
              "standard",
              "Aisha buys sweets for KSh 30 and pays with a KSh 50 coin. How much change does she get?",
              num(20, "shillings"),
              "KSh 20",
              [
                "Change = amount paid - price: $50 - 30$.",
                "Her change is KSh 20.",
              ],
            ),
            q1(
              "m2c-money-11",
              "standard",
              "What is KSh 100 + KSh 20?",
              num(120, "shillings"),
              "KSh 120",
              [
                "Add the note and the coin: $100 + 20$.",
                "The total is KSh 120.",
              ],
            ),
            q1(
              "m2c-money-12",
              "standard",
              "Which combination of coins makes exactly KSh 20?",
              mcq(
                [
                  "Two 5-shilling coins",
                  "One 10-shilling coin and two 5-shilling coins",
                  "Four 1-shilling coins",
                  "One 50-shilling coin",
                ],
                1,
              ),
              "One 10-shilling coin and two 5-shilling coins",
              [
                "Check each: $10 + 5 + 5 = 20$.",
                "Only the second option totals KSh 20.",
              ],
            ),
            q1(
              "m2c-money-13",
              "standard",
              "What is the total of five 5-shilling coins?",
              num(25, "shillings"),
              "KSh 25",
              [
                "Count in 5s five times: 5, 10, 15, 20, 25.",
                "The total is KSh 25.",
              ],
            ),
            q1(
              "m2c-money-14",
              "standard",
              "Otieno has a 40-shilling coin and a 10-shilling coin. How much money does he have?",
              num(50, "shillings"),
              "KSh 50",
              [
                "Add the coin values: $40 + 10$.",
                "He has KSh 50.",
              ],
            ),
            bq({
              key: "m2c-money-15",
              difficulty: "advanced",
              prompt:
                "Baraka buys a pen for KSh 25 and an exercise book for KSh 35. He pays with a KSh 100 note. How much change does he get?",
              answer: num(40, "shillings"),
              finalAnswer: "KSh 40 change",
              steps: [
                [
                  "Total cost: $25 + 35 = 60$ shillings.",
                  "Add the prices of both items first.",
                  "M1",
                ],
                [
                  "Change: $100 - 60 = 40$ shillings.",
                  "Subtract the total cost from the amount paid.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m2c-money-16",
              difficulty: "advanced",
              prompt:
                "Amina saves KSh 10 every week. After 4 weeks she has saved some money, then she spends KSh 15 on a gift. How much money does she have left?",
              answer: num(25, "shillings"),
              finalAnswer: "KSh 25",
              steps: [
                [
                  "After 4 weeks: $4 \\times 10 = 40$ shillings.",
                  "Multiply the weekly saving by the number of weeks.",
                  "M1",
                ],
                [
                  "After spending KSh 15: $40 - 15 = 25$ shillings.",
                  "Subtract what she spent.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m2c-money-17",
              "advanced",
              "Which set of coins totals exactly KSh 30?",
              mcq(
                [
                  "Two 20-shilling coins",
                  "Three 10-shilling coins",
                  "Five 5-shilling coins",
                  "One 50-shilling coin",
                ],
                1,
              ),
              "Three 10-shilling coins",
              [
                "Check each total: $20 + 20 = 40$; $10 + 10 + 10 = 30$; $5 \\times 5 = 25$; $50$.",
                "Only three 10-shilling coins make KSh 30.",
              ],
            ),
            q1(
              "m2c-money-18",
              "advanced",
              "Wanjiru has KSh 50 and KSh 20 coins. She buys a KSh 30 item. How much change should she get?",
              num(40, "shillings"),
              "KSh 40",
              [
                "Total money: $50 + 20 = 70$ shillings.",
                "Change: $70 - 30 = 40$ shillings.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
