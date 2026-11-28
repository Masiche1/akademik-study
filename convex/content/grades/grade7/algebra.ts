import type { StrandSeed } from "../../types.ts";

export const algebra: StrandSeed = {
  slug: "algebra",
  title: "Algebra",
  subStrands: [
    {
      slug: "algebraic-expressions",
      title: "Algebraic expressions",
      description:
        "Represent quantities with variables and simplify or evaluate algebraic expressions.",
      concepts: [
        {
          slug: "form-simplify-and-evaluate-expressions",
          title: "Forming, simplifying and evaluating expressions",
          summary:
            "Translate verbal rules into expressions, collect like terms and substitute values.",
          lesson: {
            objectives: [
              "Represent an unknown quantity with a variable",
              "Write and simplify algebraic expressions",
              "Evaluate expressions by substituting given values",
            ],
            explanation: [
              "A variable is a letter used to represent a number that may be unknown or may vary. Multiplication is usually written without the multiplication sign, so $4 \\times n$ is written $4n$.",
              "Terms are like terms when they have exactly the same variable part. For example, $3x$ and $5x$ are like terms, but $3x$ and $3y$ are not. Collect like terms by adding or subtracting their coefficients.",
              "To evaluate an expression, replace each variable with its stated value and follow the order of operations. Use brackets around a substituted negative number to avoid sign errors.",
            ],
            keyFacts: [
              {
                title: "Like terms",
                statement:
                  "$ax+bx=(a+b)x$; only like variable parts can be combined.",
              },
              {
                title: "Substitution",
                statement:
                  "Replace each variable with its given value, then evaluate using the order of operations.",
              },
            ],
            workedExample: {
              problem: "Simplify $5a+3-2a+7$.",
              steps: [
                "Group like terms: $(5a-2a)+(3+7)$.",
                "$5a-2a=3a$ and $3+7=10$.",
                "So the simplified expression is $3a+10$.",
              ],
              answer: "$3a+10$",
            },
            commonMistakes: [
              "Combining terms with different variables",
              "Treating $4x$ as $4+x$",
              "Substituting a value but omitting brackets when it is negative",
            ],
            realLifeLink:
              "An expression can represent the cost of several identical items when the price or quantity is not yet known.",
          },
          questions: [
            {
              key: "g7-ae-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which expression represents 5 more than $n$?",
              answer: {
                type: "mcq",
                options: ["$5n$", "$n-5$", "$n+5$", "$5-n$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Algebraic translation",
                    statement:
                      "A quantity increased by 5 is represented by adding 5.",
                  },
                ],
                steps: [
                  {
                    working: "$n+5$",
                    reasoning:
                      "The phrase '5 more than n' means start with n and add 5.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$n+5$",
              },
            },
            {
              key: "g7-ae-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Simplify $7p+4-3p+9$.",
              answer: { type: "text", accepted: ["4p+13", "4p + 13"] },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Collecting like terms",
                    statement:
                      "Add or subtract coefficients of terms with identical variable parts.",
                  },
                ],
                steps: [
                  {
                    working: "$7p-3p=4p$",
                    reasoning:
                      "The two variable terms are like terms, so their coefficients can be subtracted.",
                    marks: "M1",
                  },
                  {
                    working: "$4+9=13$, giving $4p+13$",
                    reasoning:
                      "The constants combine separately from the variable terms.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4p+13$",
              },
            },
            {
              key: "g7-ae-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $3x^2-2x$ when $x=4$.",
              answer: { type: "numeric", value: 40 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Substitution",
                    statement:
                      "Replace the variable with its given value before evaluating.",
                  },
                  {
                    kind: "convention",
                    title: "Order of operations",
                    statement:
                      "Powers are evaluated before multiplication and subtraction.",
                  },
                ],
                steps: [
                  {
                    working: "$3(4)^2-2(4)$",
                    reasoning: "Substitute 4 for each occurrence of x.",
                    marks: "M1",
                  },
                  {
                    working: "$3 \\times 16-8=40$",
                    reasoning: "Square before multiplying, then subtract.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "40",
              },
            },
            {
              key: "g7-ae-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A matatu fare is KSh $f$ per learner. A group of 8 learners also pays one fixed booking fee of KSh 120. Write and simplify an expression for the total cost, then find it when $f=75$.",
              answer: { type: "numeric", value: 720, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Repeated equal cost",
                    statement:
                      "The cost for several people at the same rate is the number of people multiplied by the rate.",
                  },
                  {
                    kind: "principle",
                    title: "Total cost",
                    statement: "Add fixed costs to variable costs.",
                  },
                ],
                steps: [
                  {
                    working: "Expression: $8f+120$",
                    reasoning:
                      "Eight learner fares cost $8f$, and the single booking fee is added once.",
                    marks: "M1",
                  },
                  {
                    working: "$8(75)+120$",
                    reasoning: "Substitute 75 for the fare variable.",
                    marks: "M1",
                  },
                  {
                    working: "$600+120=720$",
                    reasoning: "Evaluating gives the group's total cost.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$8f+120$; at $f=75$, KSh 720",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "linear-equations",
      title: "Linear equations",
      description:
        "Solve one-step and straightforward two-step linear equations and check solutions.",
      concepts: [
        {
          slug: "solve-linear-equations",
          title: "Solving linear equations",
          summary:
            "Use inverse operations on both sides to find an unknown and verify the result.",
          lesson: {
            objectives: [
              "Solve one-step equations",
              "Solve two-step linear equations",
              "Check a solution by substitution",
            ],
            explanation: [
              "An equation states that two expressions have equal value. The letter represents the same unknown number wherever it appears in that equation.",
              "To isolate the unknown, undo operations in reverse order. Whatever operation is applied to one side must also be applied to the other side to preserve equality.",
              "Check a proposed solution by substituting it into the original equation. If both sides have equal values, the solution is correct.",
            ],
            keyFacts: [
              {
                title: "Balance principle",
                statement:
                  "Applying the same operation to both sides of an equation preserves equality.",
              },
              {
                title: "Inverse operations",
                statement:
                  "Addition and subtraction are inverses; multiplication and division are inverses.",
              },
            ],
            workedExample: {
              problem: "Solve $3x+5=20$.",
              steps: [
                "Subtract 5 from both sides: $3x=15$.",
                "Divide both sides by 3: $x=5$.",
                "Check: $3(5)+5=20$.",
              ],
              answer: "$x=5$",
            },
            commonMistakes: [
              "Changing only one side of an equation",
              "Undoing operations in the wrong order",
              "Not checking the answer in the original equation",
            ],
            realLifeLink:
              "An equation can find an unknown number of items when a total bill and the price of each item are known.",
          },
          questions: [
            {
              key: "g7-eq-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Solve $x+9=17$.",
              answer: {
                type: "mcq",
                options: ["6", "8", "26", "-8"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equality balance",
                    statement:
                      "Subtracting the same number from both sides preserves equality.",
                  },
                ],
                steps: [
                  {
                    working: "$x=17-9=8$",
                    reasoning: "Subtract 9 from both sides to isolate x.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x=8$",
              },
            },
            {
              key: "g7-eq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $5y=45$.",
              answer: { type: "numeric", value: 9 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Inverse operation",
                    statement: "Division reverses multiplication.",
                  },
                ],
                steps: [
                  {
                    working: "$y=45 \\div 5$",
                    reasoning: "Divide both sides by 5 to leave y by itself.",
                    marks: "M1",
                  },
                  {
                    working: "$y=9$",
                    reasoning: "45 divided by 5 is 9.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$y=9$",
              },
            },
            {
              key: "g7-eq-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $4a-7=21$.",
              answer: { type: "numeric", value: 7 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equality balance",
                    statement:
                      "The same inverse operation is applied to both sides of an equation.",
                  },
                ],
                steps: [
                  {
                    working: "$4a=21+7=28$",
                    reasoning: "Add 7 to both sides to undo subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "$a=28 \\div 4=7$",
                    reasoning: "Divide both sides by 4 to isolate a.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$a=7$",
              },
            },
            {
              key: "g7-eq-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Three identical exercise books and a KSh 50 pen cost KSh 410 altogether. If an exercise book costs KSh $b$, form an equation and find $b$.",
              answer: { type: "numeric", value: 120, unit: "KSh per book" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total cost",
                    statement:
                      "Total cost is the sum of the costs of all items.",
                  },
                  {
                    kind: "law",
                    title: "Solving an equation",
                    statement:
                      "Use inverse operations equally on both sides to isolate the unknown.",
                  },
                ],
                steps: [
                  {
                    working: "$3b+50=410$",
                    reasoning:
                      "Three book costs plus the pen cost make the total bill.",
                    marks: "M1",
                  },
                  {
                    working: "$3b=360$",
                    reasoning:
                      "Subtract 50 from both sides to leave the book costs.",
                    marks: "M1",
                  },
                  {
                    working: "$b=120$",
                    reasoning:
                      "Divide the cost of three books by 3 to find one book's cost.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$b=120$; each book costs KSh 120",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "linear-inequalities",
      title: "Linear inequalities",
      description:
        "Represent and solve simple linear inequalities and interpret their solution sets.",
      concepts: [
        {
          slug: "represent-and-solve-inequalities",
          title: "Representing and solving inequalities",
          summary:
            "Translate comparison statements into inequality symbols and solve simple inequalities.",
          lesson: {
            objectives: [
              "Interpret $<, >, \\leq$ and $\\geq$",
              "Write inequalities from everyday conditions",
              "Solve one-step inequalities and describe integer solutions",
            ],
            explanation: [
              "An inequality compares quantities that may not be equal. The symbols $<$ and $>$ mean less than and greater than; $\\leq$ and $\\geq$ include equality.",
              "To solve a simple inequality, use inverse operations on both sides just as for an equation. For Grade 7 examples involving positive multiplication or division, the direction of the inequality remains unchanged.",
              "Interpret the answer in context. If a number of learners must be no more than 30, the number is at most 30 and must also be a whole number.",
            ],
            keyFacts: [
              {
                title: "Inclusive symbols",
                statement:
                  "$x \\leq a$ means x is less than or equal to a; $x \\geq a$ means x is greater than or equal to a.",
              },
              {
                title: "Solving",
                statement:
                  "Adding or subtracting the same number on both sides preserves the direction of an inequality.",
              },
            ],
            workedExample: {
              problem:
                "A group needs at least 18 learners. Write and solve the inequality for the number $n$ of learners already enrolled if 6 more join to reach 18 or more.",
              steps: [
                "$n+6 \\geq 18$",
                "Subtract 6 from both sides: $n \\geq 12$.",
              ],
              answer: "$n \\geq 12$",
            },
            commonMistakes: [
              "Using $<$ when the condition includes equality",
              "Treating an inequality as if it requires exactly one value",
              "Failing to state whole-number restrictions in a counting context",
            ],
            realLifeLink:
              "Inequalities model limits such as a vehicle carrying no more than its permitted passenger capacity.",
          },
          questions: [
            {
              key: "g7-in-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which inequality means that $x$ is at least 12?",
              answer: {
                type: "mcq",
                options: ["$x<12$", "$x\\leq12$", "$x>12$", "$x\\geq12$"],
                correctIndex: 3,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "At least",
                    statement:
                      "At least a number includes that number and every greater number.",
                  },
                ],
                steps: [
                  {
                    working: "$x \\geq 12$",
                    reasoning:
                      "The symbol $\\geq$ includes equality and values greater than 12.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x \\geq 12$",
              },
            },
            {
              key: "g7-in-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $x-5<9$.",
              answer: { type: "text", accepted: ["x<14", "x < 14"] },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Inequality balance",
                    statement:
                      "Adding the same number to both sides preserves the inequality direction.",
                  },
                ],
                steps: [
                  {
                    working: "$x-5+5<9+5$",
                    reasoning: "Add 5 to both sides to undo subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "$x<14$",
                    reasoning:
                      "The inequality direction stays the same because the same number was added.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x<14$",
              },
            },
            {
              key: "g7-in-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school bus can carry at most 45 learners. If 8 seats are reserved for staff, what is the greatest whole number of learners, $L$, that can travel? Write the inequality and give the maximum value.",
              answer: { type: "numeric", value: 37, unit: "learners" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "At most",
                    statement: "At most means less than or equal to.",
                  },
                  {
                    kind: "principle",
                    title: "Capacity",
                    statement:
                      "Learners and staff together cannot exceed the vehicle capacity.",
                  },
                ],
                steps: [
                  {
                    working: "$L+8 \\leq 45$",
                    reasoning:
                      "The total number of learners and staff must not exceed 45.",
                    marks: "M1",
                  },
                  {
                    working: "$L \\leq 37$",
                    reasoning:
                      "Subtract 8; the greatest whole-number learner count is 37.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$L \\leq 37$; at most 37 learners",
              },
            },
            {
              key: "g7-in-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A learner has KSh 500 to buy exercise books costing KSh 65 each. How many books, $n$, can the learner buy if the learner must keep at least KSh 110? Form and solve an inequality, giving the greatest possible whole number of books.",
              answer: { type: "numeric", value: 6, unit: "books" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Budget condition",
                    statement:
                      "The amount spent plus the amount kept must equal the starting amount.",
                  },
                  {
                    kind: "definition",
                    title: "At least",
                    statement:
                      "A retained amount of at least 110 is represented with $\\geq 110$.",
                  },
                ],
                steps: [
                  {
                    working: "$500-65n \\geq 110$",
                    reasoning:
                      "After buying n books, the remaining money must be at least KSh 110.",
                    marks: "M1",
                  },
                  {
                    working: "$65n \\leq 390$, so $n \\leq 6$",
                    reasoning:
                      "The inequality gives the spending limit, and division by positive 65 keeps its direction.",
                    marks: "M1",
                  },
                  {
                    working: "Greatest whole number: 6",
                    reasoning:
                      "Six books cost KSh 390 and leave KSh 110; a seventh would leave less than KSh 110.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "At most 6 books",
              },
            },
          ],
        },
      ],
    },
  ],
};
