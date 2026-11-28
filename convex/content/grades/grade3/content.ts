import type { StrandSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { table, flow } from "../../science/_helpers.ts";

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

export const multiplicationAndDivision: StrandSeed = {
  slug: "multiplication-and-division",
  title: "Multiplication and Division",
  subStrands: [
    {
      slug: "times-tables-and-sharing",
      title: "Times tables and sharing",
      description:
        "Use times tables for multiplication and division and introduce simple fractions.",
      concepts: [
        makeConcept({
          slug: "times-tables-and-multiplication",
          title: "Times tables and multiplication",
          summary:
            "Use times tables (2s, 5s, 10s) to multiply quickly and see multiplication as repeated addition.",
          principles: [
            {
              kind: "definition",
              title: "Multiplication",
              statement:
                "Multiplication is repeated addition: 3 × 4 means 4 + 4 + 4 (or 3 added 4 times).",
            },
            {
              kind: "convention",
              title: "Times table facts",
              statement:
                "Each times table lists the products of one number with 1, 2, 3, ... up to 10 or 12.",
            },
          ],
          lesson: {
            objectives: [
              "Recite and use the 2, 5 and 10 times tables",
              "Write multiplication as repeated addition and as an array",
              "Solve simple multiplication word problems",
            ],
            explanation: [
              "Multiplication is a fast way of adding equal groups. 4 × 3 means 3 + 3 + 3 + 3 = 12, or 4 groups of 3.",
              "An array shows multiplication visually: 3 rows of 4 dots make 12 dots, which is 3 × 4 = 4 × 3 = 12.",
              "The 10 times table is the easiest: each answer ends in 0 (10, 20, 30 ...). The 5 table alternates between numbers ending in 5 and 0.",
            ],
            keyFacts: [
              {
                title: "Commutative property",
                statement: "a × b = b × a; order does not change the product.",
              },
              {
                title: "Multiplication by 1 and 10",
                statement: "Any number × 1 stays the same; any number × 10 gains a zero.",
              },
            ],
            workedExample: {
              problem:
                "A packet contains 6 pencils. How many pencils are in 4 packets?",
              steps: [
                "4 packets of 6 is 6 × 4.",
                "Repeated addition: 6 + 6 + 6 + 6 = 24.",
                "Answer: 24 pencils.",
              ],
              answer: "24 pencils",
            },
            commonMistakes: [
              "Adding the two numbers instead of multiplying (6 + 4 = 10 instead of 24)",
              "Forgetting that 3 × 4 and 4 × 3 give the same answer",
              "Mixing up the × sign with the + sign in word problems",
            ],
            realLifeLink:
              "Multiplication helps count things in equal groups: eggs in trays of 6, or fingers on 5 hands.",
            diagrams: [
              table(
                ["×", "1", "2", "3", "4", "5"],
                [
                  ["2", "2", "4", "6", "8", "10"],
                  ["5", "5", "10", "15", "20", "25"],
                  ["10", "10", "20", "30", "40", "50"],
                ],
                "2, 5 and 10 times tables",
              ),
            ],
          },
          questions: [
            vq({
              key: "math3-mult-1",
              difficulty: "foundation",
              prompt: "What is 4 × 3?",
              answer: mcq(["7", "12", "10", "14"], 1),
              finalAnswer: "12",
              steps: [
                s("3 + 3 + 3 + 3 = 12.", "Multiplication is repeated addition of equal groups.", "A1"),
              ],
            }),
            vq({
              key: "math3-mult-2",
              difficulty: "foundation",
              prompt: "What is 5 × 6?",
              answer: num(30),
              finalAnswer: "30",
              steps: [
                s("5 × 6 = 6 + 6 + 6 + 6 + 6 = 30.", "Five groups of six.", "A1"),
              ],
            }),
            vq({
              key: "math3-mult-3",
              difficulty: "standard",
              prompt: "What is 7 × 4?",
              answer: num(28),
              finalAnswer: "28",
              steps: [
                s("7 × 4 = 4 + 4 + 4 + 4 + 4 + 4 + 4 = 28.", "Repeated addition confirms the product.", "M1"),
                s("28", "Or recall the 4 times table: 4, 8, 12, 16, 20, 24, 28.", "A1"),
              ],
            }),
            vq({
              key: "math3-mult-4",
              difficulty: "standard",
              prompt:
                "A carton holds 10 eggs. How many eggs are in 6 cartons?",
              answer: num(60, "eggs"),
              finalAnswer: "60 eggs",
              steps: [
                s("6 cartons of 10 is 10 × 6.", "Equal groups means multiply.", "M1"),
                s("10 × 6 = 60.", "Each step in the 10 times table adds 10.", "A1"),
              ],
            }),
            vq({
              key: "math3-mult-5",
              difficulty: "advanced",
              prompt:
                "Write 3 × 5 as a repeated addition sum.",
              answer: text(["5 + 5 + 5", "3 + 3 + 3 + 3 + 3"]),
              finalAnswer: "5 + 5 + 5",
              steps: [
                s("3 × 5 means 3 groups of 5.", "The first number tells how many groups.", "M1"),
                s("5 + 5 + 5 = 15.", "Repeated addition gives the same product.", "A1"),
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "division-and-fractions",
          title: "Division and simple fractions",
          summary:
            "Share quantities equally using division facts from times tables and recognise simple fractions.",
          principles: [
            {
              kind: "definition",
              title: "Division",
              statement:
                "Division shares a quantity into equal groups or finds how many groups of a size fit.",
            },
            {
              kind: "definition",
              title: "Fraction",
              statement:
                "A fraction names equal parts of a whole: the denominator says how many equal parts, the numerator says how many are taken.",
            },
          ],
          lesson: {
            objectives: [
              "Divide numbers using times-table facts",
              "Solve sharing and grouping word problems",
              "Recognise halves, thirds and quarters of a shape",
            ],
            explanation: [
              "Division is the inverse of multiplication. If 3 × 4 = 12, then 12 ÷ 4 = 3 and 12 ÷ 3 = 4. Knowing times tables makes division quick.",
              "There are two division situations: sharing (12 sweets among 4 children gives 3 each) and grouping (12 sweets in groups of 3 makes 4 groups).",
              "A fraction is part of a whole. If a shape is cut into 4 equal parts and 1 part is shaded, the shaded part is one quarter, written $\\frac{1}{4}$. Half is $\\frac{1}{2}$ and one third is $\\frac{1}{3}$.",
            ],
            keyFacts: [
              {
                title: "Inverse relationship",
                statement: "a × b = c means c ÷ a = b and c ÷ b = a.",
              },
              {
                title: "Fraction names",
                statement:
                  "$\\frac{1}{2}$ is one half, $\\frac{1}{3}$ is one third, $\\frac{1}{4}$ is one quarter.",
              },
            ],
            workedExample: {
              problem:
                "18 pencils are shared equally among 3 boxes. How many pencils go in each box?",
              steps: [
                "Sharing equally means divide: 18 ÷ 3.",
                "Times-table link: 3 × 6 = 18, so 18 ÷ 3 = 6.",
                "Answer: 6 pencils per box.",
              ],
              answer: "6 pencils",
            },
            commonMistakes: [
              "Dividing in the wrong order (sharing 18 among 6 gives 3, not the reverse)",
              "Thinking $\\frac{1}{4}$ is bigger than $\\frac{1}{2}$",
              "Counting unequal parts as fractions — parts must be equal",
            ],
            realLifeLink:
              "Sharing chapati equally at supper, or cutting a mandazi into quarters for friends, uses division and fractions.",
            diagrams: [
              flow("Sharing equally", [
                ["Write the total", "18 pencils to share."],
                ["Count the groups", "3 boxes."],
                ["Use a times-table fact", "3 × 6 = 18."],
                ["State the answer", "18 ÷ 3 = 6 per box."],
              ]),
            ],
          },
          questions: [
            vq({
              key: "math3-div-1",
              difficulty: "foundation",
              prompt: "What is 12 ÷ 3?",
              answer: mcq(["4", "3", "9", "6"], 0),
              finalAnswer: "4",
              steps: [
                s("3 × 4 = 12, so 12 ÷ 3 = 4.", "Division undoes multiplication.", "A1"),
              ],
            }),
            vq({
              key: "math3-div-2",
              difficulty: "foundation",
              prompt: "What is 20 ÷ 5?",
              answer: num(4),
              finalAnswer: "4",
              steps: [
                s("5 × 4 = 20, so 20 ÷ 5 = 4.", "Use the 5 times table backwards.", "A1"),
              ],
            }),
            vq({
              key: "math3-div-3",
              difficulty: "standard",
              prompt: "What is 36 ÷ 6?",
              answer: num(6),
              finalAnswer: "6",
              steps: [
                s("6 × 6 = 36, so 36 ÷ 6 = 6.", "The times-table fact gives the quotient directly.", "M1"),
                s("6", "36 divided into 6 equal groups gives 6 in each.", "A1"),
              ],
            }),
            vq({
              key: "math3-div-4",
              difficulty: "standard",
              prompt:
                "24 mangoes are shared equally among 4 baskets. How many mangoes in each basket?",
              answer: num(6, "mangoes"),
              finalAnswer: "6 mangoes",
              steps: [
                s("Shared equally means divide: 24 ÷ 4.", "Identify the operation from the question.", "M1"),
                s("4 × 6 = 24, so 24 ÷ 4 = 6.", "Use the inverse times-table fact.", "A1"),
              ],
            }),
            vq({
              key: "math3-div-5",
              difficulty: "advanced",
              prompt:
                "A circle is divided into 4 equal parts and 1 part is shaded. What fraction of the circle is shaded?",
              answer: mcq(["$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{3}{4}$", "$\\frac{4}{1}$"], 0),
              finalAnswer: "$\\frac{1}{4}$",
              steps: [
                s("4 equal parts means the denominator is 4.", "The denominator counts the equal parts.", "M1"),
                s("1 part is shaded, so the fraction is $\\frac{1}{4}$.", "The numerator counts the shaded parts.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
