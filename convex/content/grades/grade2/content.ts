import type { StrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { flow } from "../../science/_helpers.ts";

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

export const additionAndSubtraction: StrandSeed = {
  slug: "addition-and-subtraction",
  title: "Addition and Subtraction",
  subStrands: [
    {
      slug: "operations-within-100",
      title: "Operations within 100",
      description:
        "Add and subtract numbers within 100 and solve simple word problems.",
      concepts: [
        makeConcept({
          slug: "adding-within-100",
          title: "Adding within 100",
          summary:
            "Add two numbers up to 100 using tens and ones, and solve addition word problems.",
          principles: [
            {
              kind: "definition",
              title: "Addition",
              statement:
                "Addition combines two or more quantities to find a total or sum.",
            },
            {
              kind: "convention",
              title: "Place-value addition",
              statement:
                "Add the tens to the tens and the ones to the ones, then combine the parts.",
            },
          ],
          lesson: {
            objectives: [
              "Add two numbers within 100 without counting every object",
              "Use tens-and-ones to add two-digit numbers",
              "Solve word problems that need addition",
            ],
            explanation: [
              "Addition finds a total. A quick way is to split each number into tens and ones. For example, 34 + 25 is 30 + 20 and 4 + 5, which is 50 + 9 = 59.",
              "When the ones add to 10 or more, regroup: 10 ones make 1 ten. For example, 36 + 7 is 36 + 4 + 3 = 40 + 3 = 43.",
              "In word problems, look for clues like 'altogether', 'in total' or 'more'. These tell you to add.",
            ],
            keyFacts: [
              {
                title: "Regrouping ones",
                statement: "10 ones = 1 ten, so extra ones move into the tens.",
              },
              {
                title: "Addition is commutative",
                statement: "a + b = b + a; the order of addends does not matter.",
              },
            ],
            workedExample: {
              problem:
                "There are 27 mangoes in one basket and 36 in another. How many mangoes altogether?",
              steps: [
                "Split: 27 = 20 + 7 and 36 = 30 + 6.",
                "Add tens: 20 + 30 = 50. Add ones: 7 + 6 = 13.",
                "13 = 1 ten + 3 ones, so 50 + 13 = 63.",
              ],
              answer: "63 mangoes",
            },
            commonMistakes: [
              "Adding the tens to the ones instead of tens to tens",
              "Forgetting to regroup when the ones make 10 or more",
              "Choosing subtraction when the question asks for a total",
            ],
            realLifeLink:
              "A trader adds the money from selling oranges and bananas to find the day's total takings.",
            diagrams: [
              flow("Steps for an addition word problem", [
                ["Read the question", "Find what is being combined."],
                ["Choose the operation", "'Altogether' or 'total' means add."],
                ["Split into tens and ones", "Add tens to tens, ones to ones."],
                ["Combine and check", "Regroup extra ones into a ten."],
              ]),
            ],
          },
          questions: [
            vq({
              key: "math2-add-1",
              difficulty: "foundation",
              prompt: "What is 24 + 13?",
              answer: num(37),
              finalAnswer: "37",
              steps: [
                s("Tens: 20 + 10 = 30; ones: 4 + 3 = 7.", "Add matching place values.", "M1"),
                s("30 + 7 = 37.", "Combine the tens and ones.", "A1"),
              ],
            }),
            vq({
              key: "math2-add-2",
              difficulty: "foundation",
              prompt: "What is 45 + 8?",
              answer: num(53),
              finalAnswer: "53",
              steps: [
                s("45 + 5 = 50, then 50 + 3 = 53.", "Split 8 into 5 and 3 to make a ten first.", "M1"),
                s("53", "Making a ten first makes the addition easy.", "A1"),
              ],
            }),
            vq({
              key: "math2-add-3",
              difficulty: "standard",
              prompt: "What is 36 + 27?",
              answer: num(63),
              finalAnswer: "63",
              steps: [
                s("Tens: 30 + 20 = 50; ones: 6 + 7 = 13.", "Add tens and ones separately.", "M1"),
                s("13 = 10 + 3, so 50 + 10 + 3 = 63.", "Regroup 10 ones as 1 ten.", "A1"),
              ],
            }),
            vq({
              key: "math2-add-4",
              difficulty: "standard",
              prompt:
                "A class has 28 girls and 25 boys. How many learners are there altogether?",
              answer: num(53, "learners"),
              finalAnswer: "53 learners",
              steps: [
                s("'Altogether' means add: 28 + 25.", "Identify the operation from the question.", "M1"),
                s("28 + 25 = 53.", "Tens: 50; ones: 13 = 1 ten + 3 ones; total 53.", "A1"),
              ],
            }),
            vq({
              key: "math2-add-5",
              difficulty: "advanced",
              prompt:
                "Musa saved some money. After adding 35 shillings he has 80 shillings. How much did he save at first?",
              answer: num(45, "shillings"),
              finalAnswer: "45 shillings",
              steps: [
                s("Start + 35 = 80, so start = 80 - 35.", "Work backwards using the inverse operation.", "M1"),
                s("80 - 35 = 45.", "Subtract to find the missing part.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "subtracting-within-100",
          title: "Subtracting within 100 and word problems",
          summary:
            "Subtract numbers within 100 using tens and ones and solve subtraction word problems.",
          principles: [
            {
              kind: "definition",
              title: "Subtraction",
              statement:
                "Subtraction finds the difference or what remains after taking away a quantity.",
            },
            {
              kind: "convention",
              title: "Inverse of addition",
              statement:
                "Subtraction undoes addition: if a + b = c then c - b = a.",
            },
          ],
          lesson: {
            objectives: [
              "Subtract two numbers within 100 using tens and ones",
              "Solve word problems that need subtraction",
              "Check a subtraction answer using addition",
            ],
            explanation: [
              "Subtraction finds what is left or how much more one number is. Split numbers into tens and ones: 62 - 35 is 60 - 30 and 2 - 5, which needs care because 2 - 5 is negative.",
              "When the ones are too small, borrow one ten: break 1 ten into 10 ones. For 62 - 35, think 52 + 10 - 35 = 52 - 25 = 27.",
              "Check subtraction by adding the answer back: if 62 - 35 = 27, then 27 + 35 = 62 confirms the answer.",
            ],
            keyFacts: [
              {
                title: "Borrowing",
                statement: "1 ten can be broken into 10 ones when the ones are too small.",
              },
              {
                title: "Check by adding",
                statement: "difference + subtrahend = original number.",
              },
            ],
            workedExample: {
              problem:
                "There were 84 mangoes in a basket. 37 were sold. How many mangoes remain?",
              steps: [
                "'Remain' means subtract: 84 - 37.",
                "Borrow: 84 - 37 = (84 - 4) - 33 = 80 - 33 = 47.",
                "Check: 47 + 37 = 84. Correct.",
              ],
              answer: "47 mangoes",
            },
            commonMistakes: [
              "Subtracting the smaller digit from the larger in each column regardless of order",
              "Forgetting to reduce the tens digit after borrowing",
              "Choosing addition when the question asks 'how many are left'",
            ],
            realLifeLink:
              "A shopkeeper subtracts items sold from the stock count to know what remains on the shelf.",
          },
          questions: [
            vq({
              key: "math2-sub-1",
              difficulty: "foundation",
              prompt: "What is 53 - 21?",
              answer: num(32),
              finalAnswer: "32",
              steps: [
                s("Tens: 50 - 20 = 30; ones: 3 - 1 = 2.", "Subtract matching place values.", "M1"),
                s("30 + 2 = 32.", "Combine the parts.", "A1"),
              ],
            }),
            vq({
              key: "math2-sub-2",
              difficulty: "foundation",
              prompt: "What is 70 - 4?",
              answer: num(66),
              finalAnswer: "66",
              steps: [
                s("70 - 4 = 66.", "Think of 70 as 60 + 10, then take 4 from the 10.", "A1"),
              ],
            }),
            vq({
              key: "math2-sub-3",
              difficulty: "standard",
              prompt: "What is 65 - 28?",
              answer: num(37),
              finalAnswer: "37",
              steps: [
                s("Borrow a ten: 65 - 28 = 55 + 10 - 28 = 55 - 18.", "Break 1 ten into 10 ones so the ones are big enough.", "M1"),
                s("55 - 18 = 37.", "Complete the subtraction.", "A1"),
              ],
            }),
            vq({
              key: "math2-sub-4",
              difficulty: "standard",
              prompt:
                "A farmer had 90 eggs. He sold 46 eggs at the market. How many eggs remain?",
              answer: num(44, "eggs"),
              finalAnswer: "44 eggs",
              steps: [
                s("'Remain' means subtract: 90 - 46.", "Identify the operation from the question.", "M1"),
                s("90 - 46 = 44.", "Borrow: 90 - 46 = 44; check 44 + 46 = 90.", "A1"),
              ],
            }),
            vq({
              key: "math2-sub-5",
              difficulty: "advanced",
              prompt:
                "Grace had some beads. After giving away 29 she has 55 left. How many beads did she have at first?",
              answer: num(84, "beads"),
              finalAnswer: "84 beads",
              steps: [
                s("Start - 29 = 55, so start = 55 + 29.", "Use the inverse operation to work backwards.", "M1"),
                s("55 + 29 = 84.", "Add the parts to find the original amount.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
