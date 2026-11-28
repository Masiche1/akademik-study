import type { StrandSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

export const algebra: StrandSeed = {
  slug: "algebra",
  title: "Algebra",
  subStrands: [
    {
      slug: "matrices",
      title: "Matrices",
      description:
        "Represent information in rows and columns using matrices and carry out introductory matrix operations.",
      concepts: [
        makeConcept({
          slug: "matrix-notation-and-addition",
          title: "Matrix notation and operations",
          summary:
            "Identify matrix order and corresponding entries, then add and subtract matrices of equal order.",
          lesson: {
            objectives: [
              "Describe a matrix by its number of rows and columns",
              "Identify entries by row and column position",
              "Add or subtract matrices of equal order",
            ],
            explanation: [
              "A matrix is a rectangular arrangement of numbers in rows and columns. Its order is written as rows by columns; a matrix with 2 rows and 3 columns has order $2\\times3$.",
              "An entry is identified by its row and column positions. In $a_{ij}$, the first subscript $i$ gives the row and the second $j$ gives the column.",
              "Matrices of the same order can be added or subtracted by operating on corresponding entries. Their orders must match because each position must have a partner.",
            ],
            keyFacts: [
              {
                title: "Order",
                statement:
                  "Matrix order $=$ number of rows $\\times$ number of columns.",
              },
              {
                title: "Addition",
                statement:
                  "Add corresponding entries of matrices of equal order.",
              },
            ],
            workedExample: {
              problem:
                "Find $\\begin{pmatrix}2&-1\\\\4&3\\end{pmatrix}+\\begin{pmatrix}5&2\\\\-1&6\\end{pmatrix}$.",
              steps: [
                "Add the corresponding top-row entries: $2+5=7$ and $-1+2=1$.",
                "Add the corresponding bottom-row entries: $4+(-1)=3$ and $3+6=9$.",
                "Write the results in the same $2\\times2$ arrangement.",
              ],
              answer: "$\\begin{pmatrix}7&1\\\\3&9\\end{pmatrix}$",
            },
            commonMistakes: [
              "Writing columns by rows when stating the order",
              "Adding entries that do not occupy corresponding positions",
              "Trying to add matrices of different orders",
            ],
            realLifeLink:
              "Matrices organise data such as prices, quantities sold, or sports scores by category and time.",
          },
          principles: [
            {
              kind: "definition",
              title: "Matrix order",
              statement:
                "The order of a matrix is its number of rows followed by its number of columns.",
            },
            {
              kind: "property",
              title: "Corresponding entries",
              statement:
                "For addition or subtraction, operate on entries in the same position; both matrices must have equal order.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-mat-1",
              difficulty: "foundation",
              prompt:
                "What is the order of $\\begin{pmatrix}3&1&0\\\\-2&4&5\\end{pmatrix}$?",
              answer: {
                type: "mcq",
                options: [
                  "$3\\times2$",
                  "$2\\times3$",
                  "$2\\times2$",
                  "$3\\times3$",
                ],
                correctIndex: 1,
              },
              finalAnswer: "$2\\times3$",
              workings: [
                {
                  working: "There are 2 rows and 3 columns.",
                  reasoning: "Matrix order is stated as rows by columns.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-mat-2",
              difficulty: "standard",
              prompt:
                "Find $\\begin{pmatrix}4&-2\\\\1&5\\end{pmatrix}+\\begin{pmatrix}-1&3\\\\6&-2\\end{pmatrix}$.",
              answer: { type: "text", accepted: ["[[3,1],[7,3]]", "3 1; 7 3"] },
              finalAnswer: "$\\begin{pmatrix}3&1\\\\7&3\\end{pmatrix}$",
              workings: [
                {
                  working: "$4+(-1)=3$, $-2+3=1$",
                  reasoning:
                    "Add the two corresponding entries in the first row.",
                  marks: "M1",
                },
                {
                  working: "$1+6=7$, $5+(-2)=3$",
                  reasoning: "Add the corresponding entries in the second row.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-mat-3",
              difficulty: "standard",
              prompt:
                "Given $A=\\begin{pmatrix}7&-3\\\\2&8\\end{pmatrix}$ and $B=\\begin{pmatrix}4&5\\\\-1&6\\end{pmatrix}$, find $A-B$.",
              answer: {
                type: "text",
                accepted: ["[[3,-8],[3,2]]", "3 -8; 3 2"],
              },
              finalAnswer: "$\\begin{pmatrix}3&-8\\\\3&2\\end{pmatrix}$",
              workings: [
                {
                  working: "$7-4=3$, $-3-5=-8$",
                  reasoning:
                    "Subtract each entry of $B$ from the corresponding entry of $A$.",
                  marks: "M1",
                },
                {
                  working: "$2-(-1)=3$, $8-6=2$",
                  reasoning:
                    "Subtracting a negative entry is adding its opposite.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-mat-4",
              difficulty: "advanced",
              prompt:
                "A school records the number of footballs and netballs bought by two departments as $P=\\begin{pmatrix}6&4\\\\3&8\\end{pmatrix}$. The first row is Games and the second is PE; columns are footballs then netballs. A later order is $Q=\\begin{pmatrix}2&5\\\\4&1\\end{pmatrix}$. How many netballs are ordered by PE in total?",
              answer: { type: "numeric", value: 9, unit: "netballs" },
              finalAnswer:
                "$\\begin{pmatrix}8&9\\\\7&9\\end{pmatrix}$; PE ordered 9 netballs",
              workings: [
                {
                  working:
                    "$P+Q=\\begin{pmatrix}6+2&4+5\\\\3+4&8+1\\end{pmatrix}=\\begin{pmatrix}8&9\\\\7&9\\end{pmatrix}$",
                  reasoning:
                    "Add each later-order count to its corresponding department and item count.",
                  marks: "M1",
                },
                {
                  working:
                    "PE netballs is the second-row, second-column entry: 9.",
                  reasoning:
                    "The stated row and column convention identifies the required entry.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "equation-of-a-straight-line",
      title: "Equation of a Straight Line",
      description:
        "Find and interpret gradients, intercepts and equations of straight lines in the form $y=mx+c$.",
      concepts: [
        makeConcept({
          slug: "gradient-intercepts-and-line-equations",
          title: "Gradient, intercepts and equations of straight lines",
          summary:
            "Use coordinates to calculate gradient and determine the equation of a straight line in slope-intercept form.",
          lesson: {
            objectives: [
              "Calculate gradient from two points",
              "Identify the y-intercept in a straight-line equation",
              "Find a line equation from a point and gradient or from two points",
            ],
            explanation: [
              "The gradient measures the change in $y$ for each unit change in $x$. Between $(x_1,y_1)$ and $(x_2,y_2)$, $m=\\frac{y_2-y_1}{x_2-x_1}$, provided the two $x$-coordinates are different.",
              "A straight line with gradient $m$ and y-intercept $c$ has equation $y=mx+c$. The y-intercept is where the line crosses the vertical axis, so $x=0$ there.",
              "To find an equation from a point and gradient, substitute the point's coordinates into $y=mx+c$ and solve for $c$. For two points, first calculate the gradient, then substitute either point.",
            ],
            keyFacts: [
              { title: "Gradient", statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$" },
              {
                title: "Line form",
                statement:
                  "$y=mx+c$, where $m$ is the gradient and $c$ is the y-intercept.",
              },
            ],
            workedExample: {
              problem:
                "Find the equation of the line with gradient 3 passing through $(2,7)$.",
              steps: [
                "Use $y=mx+c$ and substitute $m=3$: $y=3x+c$.",
                "Substitute $(2,7)$: $7=3(2)+c$.",
                "$c=1$, so the equation is $y=3x+1$.",
              ],
              answer: "$y=3x+1$",
            },
            commonMistakes: [
              "Reversing the order of subtraction in only one part of the gradient formula",
              "Confusing the x-intercept with the y-intercept",
              "Using a point's x-coordinate as the y-intercept",
            ],
            realLifeLink:
              "Straight-line equations model fixed starting charges plus a constant cost per kilometre, item, or unit of time.",
          },
          principles: [
            {
              kind: "formula",
              title: "Gradient",
              statement:
                "$m=\\frac{y_2-y_1}{x_2-x_1}$ for two distinct points with different x-coordinates.",
            },
            {
              kind: "convention",
              title: "Gradient-intercept form",
              statement:
                "In $y=mx+c$, $m$ is gradient and $c$ is the y-intercept.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-line-1",
              difficulty: "foundation",
              prompt: "For the line $y=-2x+5$, state its gradient.",
              answer: {
                type: "mcq",
                options: ["$5$", "$-2$", "$2$", "$-5$"],
                correctIndex: 1,
              },
              finalAnswer: "$-2$",
              workings: [
                {
                  working: "Compare $y=-2x+5$ with $y=mx+c$.",
                  reasoning:
                    "The coefficient of $x$ is the gradient in this form.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-line-2",
              difficulty: "standard",
              prompt:
                "Find the gradient of the line through $(1,3)$ and $(5,11)$.",
              answer: { type: "numeric", value: 2 },
              finalAnswer: "$2$",
              workings: [
                {
                  working: "$m=\\frac{11-3}{5-1}$",
                  reasoning:
                    "Use change in y divided by change in x, keeping the point order consistent.",
                  marks: "M1",
                },
                {
                  working: "$m=\\frac84=2$",
                  reasoning:
                    "Simplify the ratio of vertical to horizontal change.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-line-3",
              difficulty: "standard",
              prompt:
                "Find the equation of the line with gradient $-1$ that passes through $(0,4)$.",
              answer: { type: "text", accepted: ["y=-x+4", "$y=-x+4$"] },
              finalAnswer: "$y=-x+4$",
              workings: [
                {
                  working: "$y=-x+c$",
                  reasoning: "Substitute the known gradient into $y=mx+c$.",
                  marks: "M1",
                },
                {
                  working: "$4=-0+ c$, so $c=4$; hence $y=-x+4$",
                  reasoning: "At the y-intercept, $x=0$ and $y=4$.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-line-4",
              difficulty: "advanced",
              prompt:
                "A boda boda trip costs KSh 80 as a fixed booking charge plus KSh 25 per kilometre. Write the cost $C$ for $d$ kilometres as a straight-line equation, then find the cost of a 12 km trip.",
              answer: { type: "numeric", value: 380, unit: "KSh" },
              finalAnswer: "$C=25d+80$; KSh 380",
              workings: [
                {
                  working: "$C=25d+80$",
                  reasoning:
                    "The distance charge is the gradient-like rate and the fixed charge is the intercept.",
                  marks: "M1",
                },
                {
                  working: "$C=25(12)+80=300+80=380$",
                  reasoning:
                    "Substitute 12 km and add the fixed booking charge.",
                  marks: "M1",
                },
                {
                  working: "Cost $=$ KSh 380",
                  reasoning: "The calculated value is the total trip cost.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "linear-inequalities",
      title: "Linear Inequalities",
      description:
        "Solve and represent linear inequalities, preserving the correct inequality direction.",
      concepts: [
        makeConcept({
          slug: "solving-linear-inequalities",
          title: "Solving linear inequalities",
          summary:
            "Solve one-variable linear inequalities and express solution sets using inequality notation and number lines.",
          lesson: {
            objectives: [
              "Solve linear inequalities using inverse operations",
              "Reverse the inequality sign when multiplying or dividing by a negative number",
              "Represent solution sets on a number line",
            ],
            explanation: [
              "An inequality compares quantities using $<,>,\\leq,\\geq$. Solve it like an equation by applying the same operation to both sides, while keeping the comparison true.",
              "When multiplying or dividing both sides by a negative number, reverse the inequality sign. For example, if $-2x<6$, then dividing by $-2$ gives $x>-3$.",
              "On a number line, use an open circle for a strict inequality and a filled circle for an inclusive inequality. Shade in the direction of all values that satisfy the statement.",
            ],
            keyFacts: [
              {
                title: "Preserving order",
                statement:
                  "Adding or subtracting the same number on both sides preserves the inequality sign.",
              },
              {
                title: "Negative multiplier",
                statement:
                  "Multiplying or dividing both sides by a negative number reverses the inequality sign.",
              },
            ],
            workedExample: {
              problem: "Solve $3x-5\\leq10$.",
              steps: [
                "Add 5 to both sides: $3x\\leq15$.",
                "Divide both sides by positive 3: $x\\leq5$.",
                "Use a filled point at 5 and shade to the left on a number line.",
              ],
              answer: "$x\\leq5$",
            },
            commonMistakes: [
              "Not reversing the sign after dividing by a negative number",
              "Using a filled circle for a strict inequality",
              "Shading toward values that do not satisfy the inequality",
            ],
            realLifeLink:
              "Inequalities represent limits such as a maximum load, budget, age requirement, or minimum score.",
          },
          principles: [
            {
              kind: "property",
              title: "Equivalent inequalities",
              statement:
                "Adding or subtracting the same value on both sides preserves the solution set.",
            },
            {
              kind: "property",
              title: "Reversing order",
              statement:
                "Multiplying or dividing both sides by a negative reverses the inequality sign.",
            },
          ],
          questions: [
            makeQuestion({
              key: "g9-ineq-1",
              difficulty: "foundation",
              prompt: "Which value satisfies $x+3<7$?",
              answer: {
                type: "mcq",
                options: ["$5$", "$4$", "$3$", "$7$"],
                correctIndex: 2,
              },
              finalAnswer: "$3$",
              workings: [
                {
                  working: "$x<7-3$, so $x<4$",
                  reasoning:
                    "Subtract 3 from both sides; values strictly less than 4 satisfy the inequality.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-ineq-2",
              difficulty: "standard",
              prompt: "Solve $5x+2\\geq17$.",
              answer: { type: "text", accepted: ["x>=3", "x ≥ 3"] },
              finalAnswer: "$x\\geq3$",
              workings: [
                {
                  working: "$5x\\geq15$",
                  reasoning:
                    "Subtract 2 from both sides to isolate the term containing x.",
                  marks: "M1",
                },
                {
                  working: "$x\\geq3$",
                  reasoning:
                    "Divide by positive 5, so the inequality direction stays unchanged.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-ineq-3",
              difficulty: "standard",
              prompt: "Solve $-4x<12$.",
              answer: { type: "text", accepted: ["x>-3", "$x>-3$"] },
              finalAnswer: "$x>-3$",
              workings: [
                {
                  working: "$x>12/(-4)$",
                  reasoning:
                    "Dividing an inequality by a negative number reverses its direction.",
                  marks: "M1",
                },
                {
                  working: "$x>-3$",
                  reasoning: "Simplify the quotient after reversing the sign.",
                  marks: "A1",
                },
              ],
            }),
            makeQuestion({
              key: "g9-ineq-4",
              difficulty: "advanced",
              prompt:
                "A learner has KSh 1,200 to buy notebooks costing KSh 75 each and must keep at least KSh 150 for fare. Write and solve an inequality for the greatest number $n$ of notebooks she can buy.",
              answer: { type: "numeric", value: 14, unit: "notebooks" },
              finalAnswer: "$n\\leq14$; greatest number is 14 notebooks",
              workings: [
                {
                  working: "$75n+150\\leq1\\,200$",
                  reasoning:
                    "Notebook cost plus fare reserve cannot exceed the available money.",
                  marks: "M1",
                },
                {
                  working: "$75n\\leq1\\,050$, so $n\\leq14$",
                  reasoning:
                    "Subtract 150, then divide by positive 75 without changing the sign.",
                  marks: "M1",
                },
                {
                  working: "Greatest whole-number value is $n=14$",
                  reasoning:
                    "The number of notebooks must be a whole number and 14 satisfies the budget.",
                  marks: "A1",
                },
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
