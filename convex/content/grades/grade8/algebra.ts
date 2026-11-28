import type { StrandSeed } from "../../types.ts";

export const algebra: StrandSeed = {
  slug: "algebra",
  title: "Algebra",
  subStrands: [
    {
      slug: "algebraic-expressions",
      title: "Algebraic expressions",
      description:
        "Form, simplify and evaluate expressions using operations on variables and constants.",
      concepts: [
        {
          slug: "simplifying-and-evaluating-expressions",
          title: "Simplifying and evaluating expressions",
          summary:
            "Collect like terms and substitute given values into algebraic expressions.",
          lesson: {
            objectives: [
              "Identify coefficients, variables and constants",
              "Collect like terms",
              "Evaluate an expression by substitution",
            ],
            explanation: [
              "An algebraic expression combines numbers, variables and operations. A coefficient multiplies a variable, while a constant has no variable. Like terms have exactly the same variable part, so their coefficients can be added or subtracted.",
              "To evaluate an expression, replace each variable with its given value and follow the order of operations. Use brackets around substituted negative numbers to avoid sign errors.",
            ],
            keyFacts: [
              { title: "Like terms", statement: "$ax+bx=(a+b)x$" },
              {
                title: "Substitution",
                statement:
                  "Replace each variable by its value, then apply the order of operations.",
              },
            ],
            workedExample: {
              problem: "Simplify $4x+3-2x+5$ and evaluate it when $x=3$.",
              steps: [
                "Collect variable terms and constants: $(4x-2x)+(3+5)$",
                "Simplify to $2x+8$",
                "Substitute $x=3$: $2(3)+8=14$",
              ],
              answer: "$2x+8$; value $14$",
            },
            commonMistakes: [
              "Combining unlike terms such as $2x$ and $3y$",
              "Forgetting that a coefficient of $x$ is 1",
              "Substituting a negative value without brackets",
            ],
            realLifeLink:
              "An expression can represent the total cost of several items when the number purchased is not yet known.",
          },
          questions: [
            {
              key: "g8-alg-expr-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Simplify $5a+2a$.",
              answer: {
                type: "mcq",
                options: ["$7a$", "$7a^2$", "$10a$", "$3a$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Collecting like terms",
                    statement:
                      "Add coefficients of like terms and retain their common variable part.",
                  },
                ],
                steps: [
                  {
                    working: "$5a+2a=(5+2)a$",
                    reasoning: "Both terms contain the same variable $a$.",
                    marks: "M1",
                  },
                  {
                    working: "$7a$",
                    reasoning: "Add the coefficients 5 and 2.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$7a$",
              },
            },
            {
              key: "g8-alg-expr-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Simplify $6x+4-2x+7$.",
              answer: { type: "text", accepted: ["4x+11", "4x + 11"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Like terms",
                    statement:
                      "Only terms with the same variable part can be combined.",
                  },
                ],
                steps: [
                  {
                    working: "$(6x-2x)+(4+7)$",
                    reasoning:
                      "Group the variable terms and the constant terms separately.",
                    marks: "M1",
                  },
                  {
                    working: "$4x+11$",
                    reasoning: "Subtract coefficients and add constants.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4x+11$",
              },
            },
            {
              key: "g8-alg-expr-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $3p-2q$ when $p=4$ and $q=5$.",
              answer: { type: "numeric", value: 2 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Substitution",
                    statement:
                      "Replace each variable with its stated value before calculating.",
                  },
                ],
                steps: [
                  {
                    working: "$3(4)-2(5)$",
                    reasoning: "Substitute 4 for $p$ and 5 for $q$.",
                    marks: "M1",
                  },
                  {
                    working: "$12-10=2$",
                    reasoning: "Multiply before subtracting.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2$",
              },
            },
            {
              key: "g8-alg-expr-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school bus charges KSh $x$ per learner for a trip. There are $n$ learners and a fixed booking fee of KSh 1,200. Write an expression for the total cost, then find the cost when $x=350$ and $n=28$.",
              answer: {
                type: "text",
                accepted: [
                  "nx+1200; ksh 11000",
                  "nx + 1200; ksh 11,000",
                  "total cost=nx+1200; ksh 11000",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Repeated equal cost",
                    statement:
                      "The cost for $n$ learners at KSh $x$ each is $nx$.",
                  },
                  {
                    kind: "principle",
                    title: "Total cost",
                    statement: "Add the fixed fee to the variable charge.",
                  },
                ],
                steps: [
                  {
                    working: "$nx+1200$",
                    reasoning:
                      "Multiply the per-learner charge by the number of learners, then add the booking fee.",
                    marks: "M1",
                  },
                  {
                    working: "$350(28)+1200$",
                    reasoning: "Substitute the given charge and learner count.",
                    marks: "M1",
                  },
                  {
                    working: "$9800+1200=11000$",
                    reasoning:
                      "Add the two cost components and state currency.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 11,000",
                examinerNotes: [
                  "Accept an equivalent correctly evaluated total with or without the comma.",
                ],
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
        "Solve one-variable linear equations and an introductory pair of simultaneous linear equations.",
      concepts: [
        {
          slug: "linear-and-simultaneous-equations",
          title: "Linear and simultaneous equations",
          summary:
            "Maintain equality while solving linear equations and find a pair satisfying two equations.",
          lesson: {
            objectives: [
              "Solve linear equations using inverse operations",
              "Check a solution by substitution",
              "Solve simple simultaneous equations by elimination",
            ],
            explanation: [
              "An equation states that two expressions have equal value. To find an unknown, apply the same operation to both sides so equality is preserved. Undo addition or subtraction first, then multiplication or division as needed.",
              "Two simultaneous equations describe conditions that must both be true. In a simple elimination method, add or subtract equations to remove one variable, solve for the other, then substitute back to find the remaining value.",
            ],
            keyFacts: [
              {
                title: "Equality property",
                statement:
                  "Applying the same operation to both sides of an equation preserves equality.",
              },
              {
                title: "Simultaneous solution",
                statement: "A solution pair must satisfy both equations.",
              },
            ],
            workedExample: {
              problem: "Solve $3x+5=20$.",
              steps: [
                "Subtract 5 from both sides: $3x=15$",
                "Divide both sides by 3: $x=5$",
                "Check: $3(5)+5=20$",
              ],
              answer: "$x=5$",
            },
            commonMistakes: [
              "Changing one side only",
              "Dividing before removing an added constant",
              "Giving a simultaneous-equation pair that satisfies only one equation",
            ],
            realLifeLink:
              "Equations can model unknown fares, quantities or ages when a known total is given.",
          },
          questions: [
            {
              key: "g8-alg-eq-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Solve $x+7=19$.",
              answer: {
                type: "mcq",
                options: ["$x=12$", "$x=26$", "$x=7$", "$x=-12$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Inverse operation",
                    statement:
                      "Subtracting 7 from both sides removes the addition of 7.",
                  },
                ],
                steps: [
                  {
                    working: "$x+7-7=19-7$",
                    reasoning:
                      "Subtract the same number from both sides to preserve equality.",
                    marks: "M1",
                  },
                  {
                    working: "$x=12$",
                    reasoning: "Evaluate the right-hand side.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=12$",
              },
            },
            {
              key: "g8-alg-eq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $4y-3=21$.",
              answer: { type: "numeric", value: 6 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Balance method",
                    statement:
                      "Use inverse operations on both sides while keeping the equation balanced.",
                  },
                ],
                steps: [
                  {
                    working: "$4y=24$",
                    reasoning:
                      "Add 3 to both sides to isolate the term containing $y$.",
                    marks: "M1",
                  },
                  {
                    working: "$y=6$",
                    reasoning: "Divide both sides by 4.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$y=6$",
              },
            },
            {
              key: "g8-alg-eq-3",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve $2x+5=17$ and check your answer.",
              answer: { type: "numeric", value: 6 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Inverse operations",
                    statement:
                      "Undo addition before dividing by the coefficient.",
                  },
                  {
                    kind: "convention",
                    title: "Checking",
                    statement:
                      "A solution is verified by substitution into the original equation.",
                  },
                ],
                steps: [
                  {
                    working: "$2x=12$",
                    reasoning: "Subtract 5 from both sides.",
                    marks: "M1",
                  },
                  {
                    working: "$x=6$",
                    reasoning: "Divide both sides by 2.",
                    marks: "A1",
                  },
                  {
                    working: "$2(6)+5=17$",
                    reasoning:
                      "Substitution gives a true statement, so the solution checks.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x=6$",
              },
            },
            {
              key: "g8-alg-eq-4",
              difficulty: "advanced",
              marks: 4,
              prompt: "Solve simultaneously: $x+y=11$ and $x-y=3$.",
              answer: {
                type: "text",
                accepted: ["x=7, y=4", "(7,4)", "x 7 y 4"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Elimination",
                    statement:
                      "Adding equations with opposite coefficients of a variable eliminates that variable.",
                  },
                  {
                    kind: "definition",
                    title: "Simultaneous equations",
                    statement: "The solution must make both equations true.",
                  },
                ],
                steps: [
                  {
                    working: "$2x=14$",
                    reasoning: "Add the two equations; $+y$ and $-y$ cancel.",
                    marks: "M1",
                  },
                  {
                    working: "$x=7$",
                    reasoning: "Divide both sides by 2.",
                    marks: "A1",
                  },
                  {
                    working: "$7+y=11$, so $y=4$",
                    reasoning: "Substitute $x=7$ into one original equation.",
                    marks: "M1",
                  },
                  {
                    working: "$(x,y)=(7,4)$",
                    reasoning:
                      "The pair satisfies both equations: $7+4=11$ and $7-4=3$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=7, y=4$",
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
        "Solve simple linear inequalities and represent their solution sets on a number line.",
      concepts: [
        {
          slug: "solving-linear-inequalities",
          title: "Solving and representing inequalities",
          summary:
            "Use inverse operations to find values satisfying an inequality and show the solution set clearly.",
          lesson: {
            objectives: [
              "Interpret inequality symbols",
              "Solve one-step and simple two-step inequalities",
              "Represent a solution set on a number line",
            ],
            explanation: [
              "An inequality compares values that are not necessarily equal. The symbols $<$ and $>$ exclude the endpoint; $\\leq$ and $\\geq$ include it. Solving uses the same balancing idea as equations.",
              "When multiplying or dividing both sides by a negative number, reverse the inequality sign. On a number line, use an open circle for a strict endpoint and a filled circle for an included endpoint.",
            ],
            keyFacts: [
              {
                title: "Negative multiplication",
                statement:
                  "Multiplying or dividing an inequality by a negative number reverses its direction.",
              },
              {
                title: "Endpoint",
                statement:
                  "Use an open endpoint for $<$ or $>$ and a filled endpoint for $\\leq$ or $\\geq$.",
              },
            ],
            workedExample: {
              problem: "Solve $2x+1<9$.",
              steps: [
                "Subtract 1 from both sides: $2x<8$",
                "Divide both sides by positive 2: $x<4$",
                "Show an open circle at 4 and shade to the left",
              ],
              answer: "$x<4$",
            },
            commonMistakes: [
              "Reversing the sign when adding or subtracting",
              "Failing to reverse the sign when dividing by a negative",
              "Using a filled circle for a strict inequality",
            ],
            realLifeLink:
              "Inequalities express limits such as a fare budget below KSh 500 or a minimum age requirement.",
          },
          questions: [
            {
              key: "g8-alg-ineq-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Which statement means that $x$ is at most 8?",
              answer: {
                type: "mcq",
                options: ["$x<8$", "$x\\leq 8$", "$x>8$", "$x\\geq 8$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "At most",
                    statement:
                      "At most includes the stated value and all values below it.",
                  },
                ],
                steps: [
                  {
                    working: "At most 8 includes 8",
                    reasoning:
                      "The endpoint is allowed, so the comparison is inclusive.",
                    marks: "B1",
                  },
                  {
                    working: "$x\\leq 8$",
                    reasoning:
                      "The symbol $\\leq$ means less than or equal to.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x\\leq 8$",
              },
            },
            {
              key: "g8-alg-ineq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $x-4>6$.",
              answer: { type: "text", accepted: ["x>10", "x > 10"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Inequality balance",
                    statement:
                      "Adding the same value to both sides preserves the direction of an inequality.",
                  },
                ],
                steps: [
                  {
                    working: "$x-4+4>6+4$",
                    reasoning: "Add 4 to both sides to isolate $x$.",
                    marks: "M1",
                  },
                  {
                    working: "$x>10$",
                    reasoning:
                      "The inequality remains strict because only addition was used.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x>10$",
              },
            },
            {
              key: "g8-alg-ineq-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $3m\\leq 18$.",
              answer: {
                type: "text",
                accepted: ["m<=6", "m ≤ 6", "m is less than or equal to 6"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Positive division",
                    statement:
                      "Dividing both sides by a positive number preserves the inequality direction.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{3m}{3}\\leq\\frac{18}{3}$",
                    reasoning: "Divide both sides by positive 3.",
                    marks: "M1",
                  },
                  {
                    working: "$m\\leq 6$",
                    reasoning: "The inclusive endpoint remains included.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$m\\leq 6$",
              },
            },
            {
              key: "g8-alg-ineq-4",
              difficulty: "advanced",
              marks: 3,
              prompt: "Solve $-2x+5\\geq 13$.",
              answer: {
                type: "text",
                accepted: ["x<=-4", "x ≤ -4", "x is less than or equal to -4"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Reversing inequality",
                    statement:
                      "Dividing or multiplying both sides by a negative number reverses the inequality sign.",
                  },
                ],
                steps: [
                  {
                    working: "$-2x\\geq 8$",
                    reasoning: "Subtract 5 from both sides.",
                    marks: "M1",
                  },
                  {
                    working: "$x\\leq -4$",
                    reasoning: "Divide by $-2$ and reverse $\\geq$ to $\\leq$.",
                    marks: "M1",
                  },
                  {
                    working: "Boundary $-4$ is included",
                    reasoning:
                      "The original inequality is inclusive, so equality at the boundary is allowed.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x\\leq -4$",
              },
            },
          ],
        },
      ],
    },
  ],
};
