import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept } from "../../_bulk.ts";

/**
 * Grade 5 maths expansion strand B: fractions of quantities, number patterns,
 * simple equations, symmetry and angle measurement.
 */
export const maths5ExpandB: StrandSeed = {
  slug: "fractions-patterns-and-shape",
  title: "Fractions, Patterns and Shape",
  subStrands: [
    {
      slug: "fractions-of-quantities",
      title: "Fractions of Quantities",
      description:
        "Multiply fractions by whole numbers and find fractions of quantities.",
      concepts: [
        makeConcept({
          slug: "multiplying-fractions-by-whole-numbers",
          title: "Multiplying fractions by whole numbers",
          summary:
            "Find products such as $3 \\times \\frac{2}{5}$ and simplify the result, including mixed numbers.",
          principles: [
            {
              kind: "law",
              title: "Whole times fraction",
              statement:
                "$c \\times \\frac{a}{b} = \\frac{c \\times a}{b}$; multiply the numerator by the whole number and keep the denominator.",
            },
            {
              kind: "principle",
              title: "Repeated addition",
              statement:
                "$c \\times \\frac{a}{b}$ means $\\frac{a}{b}$ added $c$ times.",
            },
          ],
          lesson: {
            objectives: [
              "Multiply a fraction by a whole number",
              "Simplify the product and write improper fractions as mixed numbers",
              "Solve word problems involving repeated fractional amounts",
            ],
            explanation: [
              "Multiplying a fraction by a whole number means taking that fraction several times. For example, $3 \\times \\frac{2}{5}$ is $\\frac{2}{5} + \\frac{2}{5} + \\frac{2}{5} = \\frac{6}{5}$.",
              "A quicker method is to multiply the numerator by the whole number and keep the denominator unchanged: $3 \\times \\frac{2}{5} = \\frac{3 \\times 2}{5} = \\frac{6}{5}$. When the result is an improper fraction, convert it to a mixed number: $\\frac{6}{5} = 1\\frac{1}{5}$.",
              "Always simplify by dividing the numerator and denominator by a common factor. In a word problem, identify how many equal fractional amounts are being combined before multiplying.",
            ],
            keyFacts: [
              {
                title: "Product rule",
                statement: "$c \\times \\frac{a}{b} = \\frac{ca}{b}$",
              },
              {
                title: "Simplifying",
                statement:
              "Divide the numerator and denominator by the same number, e.g. $\\frac{12}{8} = \\frac{3}{2}$.",
              },
            ],
            workedExample: {
              problem: "Work out $4 \\times \\frac{3}{8}$.",
              steps: [
                "Multiply the numerator by 4: $4 \\times 3 = 12$, so the product is $\\frac{12}{8}$.",
                "Simplify by dividing top and bottom by 4: $\\frac{12}{8} = \\frac{3}{2}$.",
                "Write as a mixed number: $\\frac{3}{2} = 1\\frac{1}{2}$.",
              ],
              answer: "$1\\frac{1}{2}$",
            },
            commonMistakes: [
              "Multiplying both numerator and denominator by the whole number",
              "Forgetting to simplify or convert an improper fraction",
              "Adding the whole number and the fraction instead of multiplying",
            ],
            realLifeLink:
              "A baker uses $\\frac{3}{4}$ cup of flour for each batch; multiplying by the number of batches finds the total flour needed.",
          },
          questions: [
            q1(
              "m5b-mulf-01",
              "foundation",
              "Work out $3 \\times \\frac{1}{6}$.",
              mcq(["$\\frac{1}{18}$", "$\\frac{1}{2}$", "$\\frac{3}{2}$", "$\\frac{1}{9}$"], 1),
              "$\\frac{1}{2}$",
              ["$3 \\times \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$."],
            ),
            q1(
              "m5b-mulf-02",
              "foundation",
              "Work out $4 \\times \\frac{1}{2}$.",
              mcq(["$\\frac{1}{8}$", "2", "$\\frac{1}{2}$", "8"], 1),
              "2",
              ["$4 \\times \\frac{1}{2} = \\frac{4}{2} = 2$."],
            ),
            q1(
              "m5b-mulf-03",
              "foundation",
              "Work out $2 \\times \\frac{3}{4}$.",
              mcq(["$\\frac{3}{8}$", "$\\frac{3}{2}$", "$\\frac{2}{3}$", "1"], 1),
              "$\\frac{3}{2}$",
              ["$2 \\times \\frac{3}{4} = \\frac{6}{4} = \\frac{3}{2}$."],
            ),
            q1(
              "m5b-mulf-04",
              "foundation",
              "Work out $5 \\times \\frac{1}{5}$.",
              num(1),
              "1",
              ["$5 \\times \\frac{1}{5} = \\frac{5}{5} = 1$."],
            ),
            q1(
              "m5b-mulf-05",
              "standard",
              "Work out $3 \\times \\frac{2}{5}$ and give your answer as a mixed number.",
              text(["1 1/5", "$1\\frac{1}{5}$", "$\\frac{6}{5}$", "6/5"]),
              "$1\\frac{1}{5}$",
              ["$3 \\times \\frac{2}{5} = \\frac{6}{5} = 1\\frac{1}{5}$."],
            ),
            q1(
              "m5b-mulf-06",
              "standard",
              "Work out $4 \\times \\frac{3}{8}$.",
              text(["1 1/2", "$1\\frac{1}{2}$", "$\\frac{3}{2}$", "3/2", "1.5"]),
              "$1\\frac{1}{2}$",
              ["$4 \\times \\frac{3}{8} = \\frac{12}{8} = \\frac{3}{2} = 1\\frac{1}{2}$."],
            ),
            q1(
              "m5b-mulf-07",
              "foundation",
              "Work out $6 \\times \\frac{2}{3}$.",
              num(4),
              "4",
              ["$6 \\times \\frac{2}{3} = \\frac{12}{3} = 4$."],
            ),
            q1(
              "m5b-mulf-08",
              "foundation",
              "Work out $9 \\times \\frac{1}{3}$.",
              num(3),
              "3",
              ["$9 \\times \\frac{1}{3} = \\frac{9}{3} = 3$."],
            ),
            q1(
              "m5b-mulf-09",
              "standard",
              "Work out $5 \\times \\frac{4}{10}$.",
              num(2),
              "2",
              ["$5 \\times \\frac{4}{10} = \\frac{20}{10} = 2$."],
            ),
            q1(
              "m5b-mulf-10",
              "standard",
              "Work out $7 \\times \\frac{3}{14}$.",
              text(["1 1/2", "$1\\frac{1}{2}$", "$\\frac{3}{2}$", "3/2"]),
              "$1\\frac{1}{2}$",
              ["$7 \\times \\frac{3}{14} = \\frac{21}{14} = \\frac{3}{2} = 1\\frac{1}{2}$."],
            ),
            bq({
              key: "m5b-mulf-11",
              difficulty: "advanced",
              prompt: "Work out $8 \\times \\frac{5}{16}$. Give your answer as a mixed number.",
              answer: text(["2 1/2", "$2\\frac{1}{2}$", "$\\frac{5}{2}$", "5/2"]),
              finalAnswer: "$2\\frac{1}{2}$",
              steps: [
                ["$8 \\times \\frac{5}{16} = \\frac{40}{16}$.", "Multiply the numerator by 8 and keep the denominator.", "M1"],
                ["$\\frac{40}{16} = \\frac{5}{2} = 2\\frac{1}{2}$.", "Simplify by dividing by 8, then convert to a mixed number.", "A1"],
              ],
            }),
            bq({
              key: "m5b-mulf-12",
              difficulty: "advanced",
              prompt:
                "A recipe uses $\\frac{3}{4}$ cup of flour for each batch of mandazi. How much flour is needed for 6 batches? Give your answer in cups as a mixed number.",
              answer: text(["4 1/2", "$4\\frac{1}{2}$", "$\\frac{9}{2}$", "4.5"]),
              finalAnswer: "$4\\frac{1}{2}$ cups",
              steps: [
                ["Flour needed = $6 \\times \\frac{3}{4} = \\frac{18}{4}$ cups.", "Six batches each need three quarters of a cup.", "M1"],
                ["$\\frac{18}{4} = \\frac{9}{2} = 4\\frac{1}{2}$ cups.", "Simplify and write as a mixed number.", "A1"],
              ],
            }),
            q1(
              "m5b-mulf-13",
              "standard",
              "Which calculation gives the same answer as $5 \\times \\frac{2}{3}$?",
              mcq(["$\\frac{10}{15}$", "$\\frac{10}{3}$", "$\\frac{7}{8}$", "$\\frac{2}{15}$"], 1),
              "$\\frac{10}{3}$",
              ["$5 \\times \\frac{2}{3} = \\frac{10}{3}$."],
            ),
            q1(
              "m5b-mulf-14",
              "standard",
              "Each of 12 learners receives $\\frac{1}{4}$ of a packet of biscuits. How many whole packets of biscuits are needed?",
              num(3, "packets"),
              "3 packets",
              ["$12 \\times \\frac{1}{4} = \\frac{12}{4} = 3$ packets."],
            ),
          ],
        }),
        makeConcept({
          slug: "finding-fractions-of-quantities",
          title: "Finding fractions of quantities",
          summary:
            "Find $\\frac{a}{b}$ of a whole number or quantity by dividing by the denominator and multiplying by the numerator.",
          principles: [
            {
              kind: "formula",
              title: "Fraction of a quantity",
              statement:
                "$\\frac{a}{b}$ of $N = (N \\div b) \\times a$.",
            },
            {
              kind: "principle",
              title: "Order of operations",
              statement:
                "Divide by the denominator first, then multiply by the numerator to keep numbers easy to handle.",
            },
          ],
          lesson: {
            objectives: [
              "Find unit fractions of quantities",
              "Find non-unit fractions of whole numbers, money and sets",
              "Solve word problems involving fractions of quantities",
            ],
            explanation: [
              "Finding $\\frac{1}{4}$ of 48 means sharing 48 into 4 equal parts: $48 \\div 4 = 12$.",
              "For $\\frac{3}{4}$ of 48, first find one quarter ($48 \\div 4 = 12$), then take 3 parts: $12 \\times 3 = 36$. So $\\frac{3}{4}$ of 48 is 36.",
              "This works for money, distances, numbers of objects and percentages-like situations. Always state the unit of the answer.",
            ],
            keyFacts: [
              {
                title: "Unit fraction",
                statement: "$\\frac{1}{b}$ of $N = N \\div b$",
              },
              {
                title: "General fraction",
                statement: "$\\frac{a}{b}$ of $N = (N \\div b) \\times a$",
              },
            ],
            workedExample: {
              problem: "Find $\\frac{2}{5}$ of 45.",
              steps: [
                "One fifth of 45 is $45 \\div 5 = 9$.",
                "Two fifths is $9 \\times 2 = 18$.",
              ],
              answer: "18",
            },
            commonMistakes: [
              "Multiplying by the numerator before dividing by the denominator and losing track of the answer",
              "Dividing by the numerator instead of the denominator",
              "Forgetting to attach the correct unit to the answer",
            ],
            realLifeLink:
              "A class of 40 learners where $\\frac{3}{5}$ walk to school: finding the fraction of the quantity gives the number who walk.",
          },
          questions: [
            q1(
              "m5b-frq-01",
              "foundation",
              "Find $\\frac{1}{2}$ of 30.",
              num(15),
              "15",
              ["Half of 30 is $30 \\div 2 = 15$."],
            ),
            q1(
              "m5b-frq-02",
              "foundation",
              "Find $\\frac{1}{4}$ of 40.",
              num(10),
              "10",
              ["One quarter of 40 is $40 \\div 4 = 10$."],
            ),
            q1(
              "m5b-frq-03",
              "foundation",
              "Find $\\frac{1}{5}$ of 45.",
              num(9),
              "9",
              ["One fifth of 45 is $45 \\div 5 = 9$."],
            ),
            q1(
              "m5b-frq-04",
              "foundation",
              "Find $\\frac{1}{10}$ of 60.",
              num(6),
              "6",
              ["One tenth of 60 is $60 \\div 10 = 6$."],
            ),
            q1(
              "m5b-frq-05",
              "foundation",
              "Find $\\frac{2}{3}$ of 9.",
              num(6),
              "6",
              ["One third of 9 is 3, and two thirds is $3 \\times 2 = 6$."],
            ),
            q1(
              "m5b-frq-06",
              "standard",
              "Find $\\frac{3}{4}$ of 48.",
              num(36),
              "36",
              ["One quarter of 48 is 12; three quarters is $12 \\times 3 = 36$."],
            ),
            q1(
              "m5b-frq-07",
              "standard",
              "Find $\\frac{2}{5}$ of 45.",
              num(18),
              "18",
              ["One fifth of 45 is 9; two fifths is $9 \\times 2 = 18$."],
            ),
            q1(
              "m5b-frq-08",
              "standard",
              "Find $\\frac{5}{6}$ of 72.",
              num(60),
              "60",
              ["One sixth of 72 is 12; five sixths is $12 \\times 5 = 60$."],
            ),
            q1(
              "m5b-frq-09",
              "standard",
              "Find $\\frac{3}{8}$ of 64.",
              num(24),
              "24",
              ["One eighth of 64 is 8; three eighths is $8 \\times 3 = 24$."],
            ),
            q1(
              "m5b-frq-10",
              "standard",
              "Find $\\frac{4}{7}$ of 56.",
              num(32),
              "32",
              ["One seventh of 56 is 8; four sevenths is $8 \\times 4 = 32$."],
            ),
            bq({
              key: "m5b-frq-11",
              difficulty: "advanced",
              prompt:
                "A school has 250 learners. If $\\frac{3}{5}$ of them travel by bus, how many learners travel by bus?",
              answer: num(150, "learners"),
              finalAnswer: "150 learners",
              steps: [
                ["One fifth of 250 is $250 \\div 5 = 50$.", "Divide by the denominator to find one share.", "M1"],
                ["Three fifths is $50 \\times 3 = 150$ learners.", "Multiply by the numerator for the required fraction.", "A1"],
              ],
            }),
            bq({
              key: "m5b-frq-12",
              difficulty: "advanced",
              prompt: "Find $\\frac{3}{4}$ of KSh 800.",
              answer: num(600, "KSh"),
              finalAnswer: "KSh 600",
              steps: [
                ["One quarter of KSh 800 is $800 \\div 4 = $ KSh 200.", "Divide the amount by the denominator.", "M1"],
                ["Three quarters is KSh 200 $\\times 3 =$ KSh 600.", "Multiply by the numerator.", "A1"],
              ],
            }),
            q1(
              "m5b-frq-13",
              "standard",
              "Which fraction of 36 gives the answer 9?",
              mcq(["$\\frac{1}{2}$", "$\\frac{1}{4}$", "$\\frac{1}{3}$", "$\\frac{3}{4}$"], 1),
              "$\\frac{1}{4}$",
              ["$36 \\div 4 = 9$, so one quarter of 36 is 9."],
            ),
            q1(
              "m5b-frq-14",
              "standard",
              "A farmer has 480 eggs. He sells $\\frac{5}{8}$ of them at the market. How many eggs are left?",
              num(180, "eggs"),
              "180 eggs",
              ["One eighth of 480 is 60; five eighths is $60 \\times 5 = 300$ sold, leaving $480 - 300 = 180$."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "patterns-and-equations",
      title: "Patterns and Simple Equations",
      description:
        "Describe number patterns, find missing terms and solve for an unknown in simple equations.",
      concepts: [
        makeConcept({
          slug: "number-patterns-and-rules",
          title: "Number patterns and rules",
          summary:
            "Continue, complete and describe arithmetic and simple multiplicative number patterns.",
          principles: [
            {
              kind: "principle",
              title: "Pattern rule",
              statement:
                "A number pattern follows a rule such as 'add 4' or 'multiply by 2' applied to each term to get the next.",
            },
            {
              kind: "principle",
              title: "Finding terms",
              statement:
                "Use the rule to move from one term to the next; check that the rule works for every pair of consecutive terms.",
            },
          ],
          lesson: {
            objectives: [
              "Continue number patterns and find missing terms",
              "State the rule of a pattern in words",
              "Identify an incorrect term in a pattern",
            ],
            explanation: [
              "A number pattern is a sequence where each term follows the same rule. In 4, 8, 12, 16, each term is 4 more than the previous one.",
              "To find the next term, apply the rule to the last term. In 5, 10, 20, 40 the rule is 'multiply by 2', so the next term is 80.",
              "To check a pattern, test the rule on every pair of neighbours. If one term breaks the rule, that is the incorrect term.",
            ],
            keyFacts: [
              {
                title: "Additive pattern",
                statement: "Add the same number each time, e.g. +4: 3, 7, 11, 15.",
              },
              {
                title: "Multiplicative pattern",
                statement: "Multiply by the same number each time, e.g. ×2: 5, 10, 20, 40.",
              },
            ],
            workedExample: {
              problem: "Find the next two terms of 1, 3, 6, 10, 15.",
              steps: [
                "The gaps are +2, +3, +4, +5 — each gap grows by 1.",
                "The next gap is +6, so the next term is $15 + 6 = 21$.",
                "The gap after that is +7, so the term after is $21 + 7 = 28$.",
              ],
              answer: "21 and 28",
            },
            commonMistakes: [
              "Assuming the rule from only two terms when a third term is needed to confirm it",
              "Adding a constant gap to a multiplicative pattern",
              "Not checking the rule across the whole sequence before finding the next term",
            ],
            realLifeLink:
              "Savings plans, plant growth and seat rows in a hall often follow number patterns that can be described by a rule.",
          },
          questions: [
            q1(
              "m5b-pat-01",
              "foundation",
              "Find the next term: 4, 8, 12, 16, __.",
              num(20),
              "20",
              ["The rule is add 4: $16 + 4 = 20$."],
            ),
            q1(
              "m5b-pat-02",
              "foundation",
              "Find the next term: 5, 10, 20, 40, __.",
              num(80),
              "80",
              ["The rule is multiply by 2: $40 \\times 2 = 80$."],
            ),
            q1(
              "m5b-pat-03",
              "foundation",
              "Find the next term: 90, 80, 70, 60, __.",
              num(50),
              "50",
              ["The rule is subtract 10: $60 - 10 = 50$."],
            ),
            q1(
              "m5b-pat-04",
              "foundation",
              "What is the rule of the pattern 3, 6, 12, 24?",
              text(["multiply by 2", "times 2", "double", "x2", "2x"]),
              "multiply by 2",
              ["Each term is twice the previous term."],
            ),
            q1(
              "m5b-pat-05",
              "foundation",
              "Find the missing term: 9, __, 17, 21.",
              num(13),
              "13",
              ["The rule is add 4, so the missing term is $9 + 4 = 13$ (check: $13 + 4 = 17$)."],
            ),
            q1(
              "m5b-pat-06",
              "foundation",
              "Find the next term: 7, 11, 15, 19, __.",
              num(23),
              "23",
              ["The rule is add 4: $19 + 4 = 23$."],
            ),
            q1(
              "m5b-pat-07",
              "standard",
              "Find the next term: 96, 84, 72, 60, __.",
              num(48),
              "48",
              ["Each term decreases by 12: $60 - 12 = 48$."],
            ),
            q1(
              "m5b-pat-08",
              "standard",
              "State the rule of the pattern 5, 9, 13, 17, 21.",
              text(["add 4", "plus 4", "+4", "increase by 4"]),
              "add 4",
              ["Each term is 4 more than the previous term."],
            ),
            q1(
              "m5b-pat-09",
              "standard",
              "Find the next term: 2, 5, 11, 23, 47, __.",
              num(95),
              "95",
              ["The rule is multiply by 2 then add 1: $47 \\times 2 + 1 = 95$."],
            ),
            q1(
              "m5b-pat-10",
              "standard",
              "One term in the pattern 4, 8, 13, 16, 20 is wrong. Which one?",
              mcq(["4", "8", "13", "16"], 2),
              "13",
              ["The rule is add 4; after 8 should come 12, not 13."],
            ),
            q1(
              "m5b-pat-11",
              "standard",
              "Find the next term: 6, 11, 21, 41, __.",
              num(81),
              "81",
              ["The rule is multiply by 2 then subtract 1: $41 \\times 2 - 1 = 81$."],
            ),
            bq({
              key: "m5b-pat-12",
              difficulty: "advanced",
              prompt: "Find the next two terms of the pattern 1, 3, 6, 10, 15.",
              answer: text(["21 and 28", "21, 28", "21 then 28"]),
              finalAnswer: "21 and 28",
              steps: [
                ["Gaps between terms are +2, +3, +4, +5, so the gaps increase by 1 each time.", "Identify how the difference changes between consecutive terms.", "M1"],
                ["Next gap is +6: $15 + 6 = 21$; following gap is +7: $21 + 7 = 28$.", "Apply the growing gaps to find both terms.", "A1"],
              ],
            }),
            q1(
              "m5b-pat-13",
              "standard",
              "Find the next term: 2, 4, 8, 16, 32, __.",
              num(64),
              "64",
              ["The rule is multiply by 2: $32 \\times 2 = 64$."],
            ),
            bq({
              key: "m5b-pat-14",
              difficulty: "advanced",
              prompt:
                "A pattern starts at 50 and each term is 5 less than the previous one: 50, 45, 40, 35, ... Which term (counting 50 as the first term) is 20?",
              answer: num(7, "th term"),
              finalAnswer: "The 7th term",
              steps: [
                ["The terms are 50, 45, 40, 35, 30, 25, 20.", "Continue subtracting 5 until reaching 20.", "M1"],
                ["Counting the terms, 20 is the 7th term.", "Position 50 as term 1 and count forward.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "missing-numbers-in-equations",
          title: "Missing numbers in equations",
          summary:
            "Find the unknown value in simple equations using inverse operations and check the answer.",
          principles: [
            {
              kind: "principle",
              title: "Inverse operations",
              statement:
                "Addition undoes subtraction and multiplication undoes division; use the inverse to isolate the unknown.",
            },
            {
              kind: "convention",
              title: "Balance",
              statement:
                "Both sides of an equation must remain equal, so whatever is done to one side must be done to the other.",
            },
          ],
          lesson: {
            objectives: [
              "Find a missing number in addition and subtraction equations",
              "Find a missing number in multiplication and division equations",
              "Solve two-step equations and check by substitution",
            ],
            explanation: [
              "An equation states that two expressions are equal. When a number is missing, use the inverse operation: if $7 + \\square = 15$, subtract 7 from both sides to get $\\square = 8$.",
              "For multiplication, divide: if $\\square \\times 6 = 42$, then $\\square = 42 \\div 6 = 7$. For division, multiply: if $48 \\div \\square = 6$, then $\\square = 48 \\div 6 = 8$.",
              "In a two-step equation like $3\\square + 5 = 20$, undo the operations in reverse order: subtract 5 first, then divide by 3, giving $\\square = 5$. Always check by substituting back.",
            ],
            keyFacts: [
              {
                title: "Check",
                statement:
                  "Substitute the found value back into the equation; both sides should be equal.",
              },
              {
                title: "Order",
                statement:
                  "Undo addition/subtraction before multiplication/division when solving.",
              },
            ],
            workedExample: {
              problem: "Find $\\square$ in $6\\square - 4 = 32$.",
              steps: [
                "Add 4 to both sides: $6\\square = 36$.",
                "Divide both sides by 6: $\\square = 6$.",
                "Check: $6 \\times 6 - 4 = 36 - 4 = 32$.",
              ],
              answer: "$\\square = 6$",
            },
            commonMistakes: [
              "Doing operations in the wrong order (dividing before subtracting)",
              "Forgetting to apply the same operation to both sides",
              "Not checking the answer by substitution",
            ],
            realLifeLink:
              "Finding an unknown price, distance or number of items in a shopping or sharing problem is solving an equation.",
          },
          questions: [
            q1(
              "m5b-eq-01",
              "foundation",
              "Find $\\square$: $7 + \\square = 15$.",
              num(8),
              "8",
              ["$15 - 7 = 8$; check $7 + 8 = 15$."],
            ),
            q1(
              "m5b-eq-02",
              "foundation",
              "Find $\\square$: $\\square + 9 = 14$.",
              num(5),
              "5",
              ["$14 - 9 = 5$; check $5 + 9 = 14$."],
            ),
            q1(
              "m5b-eq-03",
              "foundation",
              "Find $\\square$: $\\square - 6 = 11$.",
              num(17),
              "17",
              ["$11 + 6 = 17$; check $17 - 6 = 11$."],
            ),
            q1(
              "m5b-eq-04",
              "foundation",
              "Find $\\square$: $4 \\times \\square = 36$.",
              num(9),
              "9",
              ["$36 \\div 4 = 9$; check $4 \\times 9 = 36$."],
            ),
            q1(
              "m5b-eq-05",
              "foundation",
              "Find $\\square$: $\\square \\times 8 = 64$.",
              num(8),
              "8",
              ["$64 \\div 8 = 8$; check $8 \\times 8 = 64$."],
            ),
            q1(
              "m5b-eq-06",
              "foundation",
              "Find $\\square$: $72 \\div \\square = 9$.",
              num(8),
              "8",
              ["$72 \\div 9 = 8$; check $72 \\div 8 = 9$."],
            ),
            q1(
              "m5b-eq-07",
              "standard",
              "Find $\\square$: $3\\square + 5 = 20$.",
              num(5),
              "5",
              ["Subtract 5: $3\\square = 15$; divide by 3: $\\square = 5$. Check: $3 \\times 5 + 5 = 20$."],
            ),
            q1(
              "m5b-eq-08",
              "standard",
              "Find $\\square$: $\\square - 15 = 28$.",
              num(43),
              "43",
              ["$28 + 15 = 43$; check $43 - 15 = 28$."],
            ),
            q1(
              "m5b-eq-09",
              "standard",
              "Find $\\square$: $5 \\times \\square = 55$.",
              num(11),
              "11",
              ["$55 \\div 5 = 11$; check $5 \\times 11 = 55$."],
            ),
            q1(
              "m5b-eq-10",
              "standard",
              "Find $\\square$: $90 - \\square = 57$.",
              num(33),
              "33",
              ["$90 - 57 = 33$; check $90 - 33 = 57$."],
            ),
            q1(
              "m5b-eq-11",
              "standard",
              "If $\\square \\div 6 = 9$, what is the value of $\\square$?",
              mcq(["3", "15", "54", "63"], 2),
              "54",
              ["$\\square = 9 \\times 6 = 54$; check $54 \\div 6 = 9$."],
            ),
            bq({
              key: "m5b-eq-12",
              difficulty: "advanced",
              prompt: "Find $\\square$: $6\\square - 4 = 32$.",
              answer: num(6),
              finalAnswer: "$\\square = 6$",
              steps: [
                ["Add 4 to both sides: $6\\square = 36$.", "Undo the subtraction first.", "M1"],
                ["Divide both sides by 6: $\\square = 6$.", "Undo the multiplication.", "A1"],
                ["Check: $6 \\times 6 - 4 = 36 - 4 = 32$.", "Substitution confirms the answer.", "B1"],
              ],
            }),
            bq({
              key: "m5b-eq-13",
              difficulty: "advanced",
              prompt:
                "A number is multiplied by 7 and then 3 is subtracted. The answer is 25. Find the number.",
              answer: num(4),
              finalAnswer: "4",
              steps: [
                ["The equation is $7n - 3 = 25$.", "Translate the words into an equation.", "M1"],
                ["$7n = 25 + 3 = 28$, so $n = 28 \\div 7 = 4$.", "Add 3 back, then divide by 7.", "A1"],
                ["Check: $7 \\times 4 - 3 = 28 - 3 = 25$.", "Substitution confirms the answer.", "B1"],
              ],
            }),
            q1(
              "m5b-eq-14",
              "standard",
              "Wanjiru had some exercise books. After lending 12 to her sister, she had 25 left. How many books did she have at first?",
              num(37, "books"),
              "37 books",
              ["$25 + 12 = 37$; check $37 - 12 = 25$."],
            ),
          ],
        }),
      ],
    },
    {
      slug: "shape-and-measurement",
      title: "Shape and Angle Measurement",
      description:
        "Identify lines of symmetry in 2D shapes and measure and classify angles.",
      concepts: [
        makeConcept({
          slug: "symmetry-reflection",
          title: "Symmetry in two-dimensional shapes",
          summary:
            "Count the lines of symmetry of common 2D shapes and letters and identify shapes with no symmetry.",
          principles: [
            {
              kind: "definition",
              title: "Line of symmetry",
              statement:
                "A line of symmetry divides a shape into two parts that are mirror images of each other.",
            },
            {
              kind: "property",
              title: "Regular shapes",
              statement:
                "A regular polygon with $n$ equal sides has $n$ lines of symmetry; a rectangle has 2 and a square has 4.",
            },
          ],
          lesson: {
            objectives: [
              "Identify the line(s) of symmetry of common shapes",
              "Count lines of symmetry of squares, rectangles, triangles and regular polygons",
              "Recognise shapes and letters with no symmetry",
            ],
            explanation: [
              "A line of symmetry is like a mirror line: folding the shape along it makes both halves match exactly. A square has 4 such lines — two through opposite corners and two through the midpoints of opposite sides.",
              "A rectangle has only 2 lines of symmetry (through the midpoints of opposite sides), because folding corner-to-corner does not make the halves match. An equilateral triangle has 3 lines, an isosceles triangle has 1, and a scalene triangle has none.",
              "A circle has infinitely many lines of symmetry because every diameter is a mirror line. Letters such as A and H have symmetry, while letters such as F and R have none.",
            ],
            keyFacts: [
              { title: "Square", statement: "4 lines of symmetry" },
              { title: "Rectangle", statement: "2 lines of symmetry" },
              { title: "Circle", statement: "Infinitely many lines of symmetry" },
            ],
            workedExample: {
              problem: "How many lines of symmetry does a regular pentagon have?",
              steps: [
                "A regular pentagon has 5 equal sides and 5 equal angles.",
                "Each line of symmetry passes through a vertex and the midpoint of the opposite side, giving 5 lines.",
              ],
              answer: "5",
            },
            commonMistakes: [
              "Assuming every quadrilateral has 4 lines of symmetry",
              "Ignoring the word 'regular' when counting symmetry lines of polygons",
              "Confusing symmetry with the number of sides",
            ],
            realLifeLink:
              "Floor tiles, company logos and road signs often use symmetry to look balanced and attractive.",
          },
          questions: [
            q1(
              "m5b-sym-01",
              "foundation",
              "How many lines of symmetry does a square have?",
              num(4),
              "4",
              ["A square has 4 lines of symmetry."],
            ),
            q1(
              "m5b-sym-02",
              "foundation",
              "How many lines of symmetry does a rectangle have?",
              num(2),
              "2",
              ["A rectangle has 2 lines of symmetry through the midpoints of opposite sides."],
            ),
            q1(
              "m5b-sym-03",
              "foundation",
              "How many lines of symmetry does an equilateral triangle have?",
              num(3),
              "3",
              ["An equilateral triangle has 3 lines of symmetry."],
            ),
            q1(
              "m5b-sym-04",
              "foundation",
              "How many lines of symmetry does a circle have?",
              text(["infinitely many", "infinite", "many", "countless", "unlimited"]),
              "infinitely many",
              ["Every diameter of a circle is a line of symmetry."],
            ),
            q1(
              "m5b-sym-05",
              "foundation",
              "How many lines of symmetry does an isosceles triangle have?",
              num(1),
              "1",
              ["An isosceles triangle has 1 line of symmetry down its axis."],
            ),
            q1(
              "m5b-sym-06",
              "foundation",
              "How many lines of symmetry does a regular pentagon have?",
              num(5),
              "5",
              ["A regular pentagon has 5 equal sides, giving 5 lines of symmetry."],
            ),
            q1(
              "m5b-sym-07",
              "standard",
              "How many lines of symmetry does a regular hexagon have?",
              num(6),
              "6",
              ["A regular hexagon has 6 lines of symmetry, one through each pair of opposite vertices."],
            ),
            q1(
              "m5b-sym-08",
              "standard",
              "Which of these shapes has NO line of symmetry?",
              mcq(["a square", "a rectangle", "a scalene triangle", "a circle"], 2),
              "a scalene triangle",
              ["A scalene triangle has all sides different, so no fold makes matching halves."],
            ),
            q1(
              "m5b-sym-09",
              "standard",
              "Which of these shapes has exactly ONE line of symmetry?",
              mcq(["a square", "a rectangle", "an isosceles triangle", "an equilateral triangle"], 2),
              "an isosceles triangle",
              ["Only the isosceles triangle has exactly one line of symmetry among the choices."],
            ),
            q1(
              "m5b-sym-10",
              "standard",
              "How many lines of symmetry does the capital letter A have?",
              num(1),
              "1",
              ["The letter A has one vertical line of symmetry."],
            ),
            q1(
              "m5b-sym-11",
              "standard",
              "How many lines of symmetry does a rhombus have?",
              num(2),
              "2",
              ["A rhombus has 2 lines of symmetry along its diagonals."],
            ),
            q1(
              "m5b-sym-12",
              "standard",
              "Which shape has the MOST lines of symmetry?",
              mcq(["a rectangle", "an equilateral triangle", "a square", "a parallelogram"], 2),
              "a square",
              ["A square has 4 lines, more than the rectangle's 2, the triangle's 3 and the parallelogram's 0."],
            ),
            bq({
              key: "m5b-sym-13",
              difficulty: "advanced",
              prompt:
                "Name a two-dimensional shape that has exactly 3 lines of symmetry and all its sides equal in length.",
              answer: text(["equilateral triangle", "regular triangle"]),
              finalAnswer: "An equilateral triangle",
              steps: [
                ["Three lines of symmetry and equal sides point to a regular 3-sided shape.", "Match the properties to a regular polygon.", "M1"],
                ["The shape is an equilateral triangle.", "A regular triangle is the equilateral triangle.", "A1"],
              ],
              notes: ["Accept 'regular triangle' as an alternative name."],
            }),
            bq({
              key: "m5b-sym-14",
              difficulty: "advanced",
              prompt:
                "A shape has exactly 4 lines of symmetry. Give two different shapes that satisfy this description.",
              answer: text([
                "square and circle",
                "square, circle",
                "circle and square",
                "a square and a circle",
              ]),
              finalAnswer: "e.g. a square and a circle",
              steps: [
                ["Count or picture lines of symmetry for regular shapes.", "Recall symmetry counts for common shapes.", "M1"],
                ["A square has 4 lines of symmetry and a circle has infinitely many (which includes 4 or more).", "Identify shapes meeting the condition.", "A1"],
              ],
              notes: [
                "A circle has infinitely many lines of symmetry, so it qualifies; accept 'any regular quadrilateral' type answers only if justified.",
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "measuring-and-classifying-angles",
          title: "Measuring and classifying angles",
          summary:
            "Use a protractor to measure angles, name angle types and find missing angles around a point.",
          principles: [
            {
              kind: "convention",
              title: "Angle types",
              statement:
                "Acute $< 90^\\circ$; right $= 90^\\circ$; obtuse $> 90^\\circ$ and $< 180^\\circ$; straight $= 180^\\circ$; reflex $> 180^\\circ$.",
            },
            {
              kind: "property",
              title: "Angles around a point",
              statement: "Angles around a complete point add up to $360^\\circ$.",
            },
            {
              kind: "convention",
              title: "Using a protractor",
              statement:
                "Place the protractor centre on the vertex and the baseline on one arm, then read where the other arm crosses the scale.",
            },
          ],
          lesson: {
            objectives: [
              "Classify angles as acute, right, obtuse, straight or reflex",
              "Measure angles with a protractor",
              "Find missing angles around a point",
            ],
            explanation: [
              "Angles are measured in degrees. An acute angle is smaller than a right angle, an obtuse angle is bigger than a right angle but smaller than a straight angle, and a reflex angle is bigger than a straight angle.",
              "To measure with a protractor, put the centre mark on the vertex of the angle and align the baseline with one arm. Read the scale where the second arm crosses — use the scale that starts at 0 on the aligned arm.",
              "Angles that go all the way around a point add to $360^\\circ$. To find a missing angle, add the known angles and subtract from 360.",
            ],
            keyFacts: [
              { title: "Right angle", statement: "$90^\\circ$" },
              { title: "Straight angle", statement: "$180^\\circ$" },
              { title: "Full turn", statement: "$360^\\circ$" },
            ],
            workedExample: {
              problem:
                "Three angles around a point measure $100^\\circ$, $120^\\circ$ and $x$. Find $x$.",
              steps: [
                "Angles around a point total $360^\\circ$.",
                "Known angles: $100 + 120 = 220^\\circ$.",
                "$x = 360^\\circ - 220^\\circ = 140^\\circ$.",
              ],
              answer: "$140^\\circ$",
            },
            commonMistakes: [
              "Reading the wrong scale on the protractor",
              "Placing the protractor centre off the vertex",
              "Using 180 degrees instead of 360 degrees for angles around a point",
            ],
            realLifeLink:
              "Builders, carpenters and surveyors use protractors to measure corners and ensure structures are square and level.",
          },
          questions: [
            q1(
              "m5b-ang-01",
              "foundation",
              "An angle measuring $45^\\circ$ is called:",
              mcq(["an acute angle", "a right angle", "an obtuse angle", "a reflex angle"], 0),
              "an acute angle",
              ["$45^\\circ$ is less than $90^\\circ$, so it is acute."],
            ),
            q1(
              "m5b-ang-02",
              "foundation",
              "An angle measuring exactly $90^\\circ$ is called:",
              mcq(["an acute angle", "a right angle", "an obtuse angle", "a straight angle"], 1),
              "a right angle",
              ["A right angle measures exactly $90^\\circ$."],
            ),
            q1(
              "m5b-ang-03",
              "foundation",
              "An angle measuring $135^\\circ$ is called:",
              mcq(["an acute angle", "a right angle", "an obtuse angle", "a straight angle"], 2),
              "an obtuse angle",
              ["$135^\\circ$ is between $90^\\circ$ and $180^\\circ$, so it is obtuse."],
            ),
            q1(
              "m5b-ang-04",
              "foundation",
              "An angle measuring $180^\\circ$ is called:",
              mcq(["a right angle", "an obtuse angle", "a straight angle", "a reflex angle"], 2),
              "a straight angle",
              ["A straight angle measures exactly $180^\\circ$."],
            ),
            q1(
              "m5b-ang-05",
              "foundation",
              "An angle measuring $250^\\circ$ is called:",
              mcq(["an obtuse angle", "a straight angle", "a reflex angle", "a right angle"], 2),
              "a reflex angle",
              ["$250^\\circ$ is greater than $180^\\circ$, so it is reflex."],
            ),
            q1(
              "m5b-ang-06",
              "foundation",
              "When using a protractor, where should its centre be placed?",
              mcq(["on one end of an arm", "on the vertex of the angle", "on the baseline only", "anywhere on the protractor"], 1),
              "on the vertex of the angle",
              ["The protractor centre must sit on the vertex for an accurate reading."],
            ),
            q1(
              "m5b-ang-07",
              "standard",
              "Two angles make a right angle. One is $35^\\circ$. Find the other angle.",
              num(55, "degrees"),
              "55 degrees",
              ["Right angles total $90^\\circ$: $90 - 35 = 55$."],
            ),
            q1(
              "m5b-ang-08",
              "standard",
              "Angles around a point measure $90^\\circ$, $90^\\circ$, $60^\\circ$ and $x$. Find $x$.",
              num(120, "degrees"),
              "120 degrees",
              ["Known total: $90 + 90 + 60 = 240$; $x = 360 - 240 = 120$."],
            ),
            q1(
              "m5b-ang-09",
              "standard",
              "Two angles make a right angle. One is $28^\\circ$. Find the other angle.",
              num(62, "degrees"),
              "62 degrees",
              ["$90 - 28 = 62$ degrees."],
            ),
            q1(
              "m5b-ang-10",
              "standard",
              "On a protractor, the second arm of an angle points to the 130 mark. What is the angle?",
              num(130, "degrees"),
              "130 degrees",
              ["The arm crossing the 130 mark gives an angle of $130^\\circ$."],
            ),
            q1(
              "m5b-ang-11",
              "standard",
              "An angle slightly smaller than a right angle is best described as:",
              mcq(["an obtuse angle", "an acute angle", "a reflex angle", "a straight angle"], 1),
              "an acute angle",
              ["Anything below $90^\\circ$ is acute."],
            ),
            q1(
              "m5b-ang-12",
              "standard",
              "A right angle is split into two equal parts. What is the measure of each part?",
              num(45, "degrees"),
              "45 degrees",
              ["$90 \\div 2 = 45$ degrees."],
            ),
            bq({
              key: "m5b-ang-13",
              difficulty: "advanced",
              prompt:
                "Three angles around a point measure $110^\\circ$, $95^\\circ$ and $125^\\circ$. A fourth angle $x$ completes the turn. Find $x$.",
              answer: num(30, "degrees"),
              finalAnswer: "$x = 30^\\circ$",
              steps: [
                ["Angles around a point add to $360^\\circ$.", "Use the full-turn property.", "M1"],
                ["Known total: $110 + 95 + 125 = 330^\\circ$.", "Add the three known angles.", "M1"],
                ["$x = 360^\\circ - 330^\\circ = 30^\\circ$.", "Subtract from 360 to find the missing angle.", "A1"],
              ],
            }),
            bq({
              key: "m5b-ang-14",
              difficulty: "advanced",
              prompt:
                "Four angles around a point measure $90^\\circ$, $100^\\circ$, $140^\\circ$ and $x$. Find the value of $x$ and name its type.",
              answer: text(["30 degrees acute", "30° acute", "x = 30, acute"]),
              finalAnswer: "$x = 30^\\circ$, an acute angle",
              steps: [
                ["Angles around a point add to $360^\\circ$; known total is $90 + 100 + 140 = 330^\\circ$.", "Add the known angles.", "M1"],
                ["$x = 360^\\circ - 330^\\circ = 30^\\circ$.", "Subtract from the full turn.", "A1"],
                ["$30^\\circ < 90^\\circ$, so $x$ is acute.", "Classify using the angle-type ranges.", "B1"],
              ],
            }),
            q1(
              "m5b-ang-15",
              "standard",
              "Angles are measured in which unit?",
              mcq(["centimetres", "degrees", "litres", "kilograms"], 1),
              "degrees",
              ["Angles are measured in degrees, written with the symbol $^\\circ$."],
            ),
          ],
        }),
      ],
    },
  ],
};
