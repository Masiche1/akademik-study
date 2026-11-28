import type { StrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { table } from "../../science/_helpers.ts";

const mcq = (options: string[], correctIndex: number) => ({
  type: "mcq" as const,
  options,
  correctIndex,
});
const num = (value: number, unit?: string) => ({
  type: "numeric" as const,
  value,
  ...(unit ? { unit } : {}),
});
const text = (accepted: string[]) => ({ type: "text" as const, accepted });

export const numbersAndCounting: StrandSeed = {
  slug: "numbers-and-counting",
  title: "Numbers and Counting",
  subStrands: [
    {
      slug: "counting-and-number-names",
      title: "Counting and number names",
      description:
        "Count objects, read and write numbers to 100, and connect numerals with number names.",
      concepts: [
        makeConcept({
          slug: "counting-to-100",
          title: "Counting to 100",
          summary:
            "Count groups of objects and write the total as a number from 1 to 100.",
          principles: [
            {
              kind: "definition",
              title: "Counting",
              statement:
                "Counting means saying one number name for each object, in order, without missing or repeating any object.",
            },
            {
              kind: "convention",
              title: "Tens and ones",
              statement:
                "Numbers from 10 to 99 are made of tens and ones; 63 means 6 tens and 3 ones.",
            },
          ],
          lesson: {
            objectives: [
              "Count a group of objects and give the correct total",
              "Read and write numbers from 0 to 100",
              "Say the number names for tens and ones",
            ],
            explanation: [
              "When we count, we touch or point to each object once and say the next number name in order: 1, 2, 3, 4, 5 ... up to 100.",
              "Numbers from 11 to 19 have special names, like eleven, twelve, thirteen. From 20 onwards, the tens name comes first: twenty-one is 2 tens and 1 one, and sixty-three is 6 tens and 3 ones.",
              "Counting in tens is a quick way to reach bigger numbers: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.",
            ],
            keyFacts: [
              {
                title: "One-to-one counting",
                statement:
                  "Each object gets exactly one number name, counted in order.",
              },
              {
                title: "Tens pattern",
                statement:
                  "Every ten, the ones go back to zero: 29, 30, 31 ... 99, 100.",
              },
            ],
            workedExample: {
              problem:
                "Aisha has a tray of mangoes. She counts them in tens: one full group of ten and 4 extra mangoes. How many mangoes does she have?",
              steps: [
                "One group of ten is 10.",
                "Add the 4 extra mangoes: 10 + 4 = 14.",
              ],
              answer: "14 mangoes",
            },
            commonMistakes: [
              "Counting the same object twice or skipping an object",
              "Saying 'twenty-ten' or 'sixty-three' backwards as 'three-sixty'",
              "Losing count when the objects are not in a neat row",
            ],
            realLifeLink:
              "Counting is used every day: counting beads on a string, fingers on hands, or people in a line at school.",
            diagrams: [
              table(
                ["Number", "Tens", "Ones"],
                [
                  ["63", "6", "3"],
                  ["48", "4", "8"],
                  ["90", "9", "0"],
                ],
                "Numbers as tens and ones",
              ),
            ],
          },
          questions: [
            vq({
              key: "math1-count-1",
              difficulty: "foundation",
              prompt: "What number comes straight after 49?",
              answer: mcq(["48", "50", "59", "40"], 1),
              finalAnswer: "50",
              steps: [
                s("After 49 comes 50.", "Counting in order, the next number after 49 is 50.", "A1"),
              ],
            }),
            vq({
              key: "math1-count-2",
              difficulty: "foundation",
              prompt: "How many tens make 60?",
              answer: num(6),
              finalAnswer: "6 tens",
              steps: [
                s("60 = 6 tens and 0 ones.", "Each ten counts as one group of ten.", "A1"),
              ],
            }),
            vq({
              key: "math1-count-3",
              difficulty: "standard",
              prompt: "Write the number 83 in words.",
              answer: text(["eighty-three", "eighty three"]),
              finalAnswer: "eighty-three",
              steps: [
                s("8 is in the tens place and 3 is in the ones place.", "Say the tens name first, then the ones.", "M1"),
                s("83 = eighty-three.", "8 tens is eighty, and 3 ones is three.", "A1"),
              ],
            }),
            vq({
              key: "math1-count-4",
              difficulty: "standard",
              prompt: "Which of these numbers is the greatest?",
              answer: mcq(["67", "76", "57", "75"], 1),
              finalAnswer: "76",
              steps: [
                s("76 has 7 tens, which is more than 6 tens or 5 tens.", "Compare the tens first; the bigger tens wins.", "M1"),
                s("76 is greatest.", "Both 67 and 75 have fewer tens than 76.", "A1"),
              ],
            }),
            vq({
              key: "math1-count-5",
              difficulty: "advanced",
              prompt: "Start at 45 and count on 3 more. What number do you reach?",
              answer: num(48),
              finalAnswer: "48",
              steps: [
                s("46, 47, 48.", "Count on one at a time: 46, then 47, then 48.", "M1"),
                s("48", "Three counting steps from 45 lands on 48.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "before-after-and-order",
          title: "Before, after and number order",
          summary:
            "Find the number before or after a given number and order numbers from smallest to greatest.",
          principles: [
            {
              kind: "definition",
              title: "Before and after",
              statement:
                "The number before n is n - 1; the number after n is n + 1.",
            },
            {
              kind: "convention",
              title: "Ordering numbers",
              statement:
                "To order numbers, compare the tens first, then the ones.",
            },
          ],
          lesson: {
            objectives: [
              "Find the number that comes before or after a given number",
              "Order a set of numbers from smallest to greatest",
              "Fill in missing numbers in a counting sequence",
            ],
            explanation: [
              "The number before a number is one less; the number after it is one more. For example, the number before 60 is 59 and the number after 60 is 61.",
              "When numbers have the same number of digits, compare the tens digit first. If the tens are equal, compare the ones digit. 34, 43 and 24 in order are 24, 34, 43.",
              "Counting sequences follow a pattern, such as counting backwards: 50, 49, 48, 47, or filling a gap: 56, 57, 58, 59.",
            ],
            keyFacts: [
              {
                title: "Neighbour numbers",
                statement: "Before n is n - 1; after n is n + 1.",
              },
              {
                title: "Ordering rule",
                statement:
                  "Compare tens first, then ones, when the numbers have two digits.",
              },
            ],
            workedExample: {
              problem: "Put these numbers in order from smallest to greatest: 52, 25, 45.",
              steps: [
                "Compare the tens: 2 tens, then 4 tens, then 5 tens.",
                "Order: 25, 45, 52.",
              ],
              answer: "25, 45, 52",
            },
            commonMistakes: [
              "Thinking 100 has no number after it (99 comes before 100, and 100 is the last we count)",
              "Comparing the ones digit before the tens digit",
              "Mixing up 'before' and 'after' when counting backwards",
            ],
            realLifeLink:
              "Children line up for assembly by house number; knowing which number comes before or after helps them find their place.",
          },
          questions: [
            vq({
              key: "math1-order-1",
              difficulty: "foundation",
              prompt: "What number comes straight before 60?",
              answer: mcq(["59", "61", "50", "70"], 0),
              finalAnswer: "59",
              steps: [
                s("One less than 60 is 59.", "Before means one step back in the counting order.", "A1"),
              ],
            }),
            vq({
              key: "math1-order-2",
              difficulty: "foundation",
              prompt: "Which number is between 29 and 31?",
              answer: num(30),
              finalAnswer: "30",
              steps: [
                s("Counting on from 29: 30, then 31.", "The middle number is 30.", "A1"),
              ],
            }),
            vq({
              key: "math1-order-3",
              difficulty: "standard",
              prompt: "Which is the smallest number?",
              answer: mcq(["34", "24", "43", "42"], 1),
              finalAnswer: "24",
              steps: [
                s("24 has only 2 tens; the others have 3 or 4 tens.", "Fewer tens means a smaller number.", "M1"),
                s("24 is smallest.", "2 tens is the smallest tens value in the list.", "A1"),
              ],
            }),
            vq({
              key: "math1-order-4",
              difficulty: "standard",
              prompt: "Count backwards: 50, 49, 48, __. What is the missing number?",
              answer: num(47),
              finalAnswer: "47",
              steps: [
                s("Each number is one less than the one before it.", "Counting backwards subtracts 1 each step.", "M1"),
                s("47", "One less than 48 is 47.", "A1"),
              ],
            }),
            vq({
              key: "math1-order-5",
              difficulty: "advanced",
              prompt: "Write the missing number: 56, 57, __, 59.",
              answer: text(["58"]),
              finalAnswer: "58",
              steps: [
                s("The sequence goes up by 1 each time.", "57 plus 1 more is the missing number.", "M1"),
                s("58", "57, then 58, then 59 completes the pattern.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
