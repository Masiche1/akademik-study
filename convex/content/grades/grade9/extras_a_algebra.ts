import type { ConceptSeed } from "../../types.ts";
import { makeConcept, makeQuestion } from "./_shared.ts";

const s = (working: string, reasoning: string, marks: string) => ({
  working,
  reasoning,
  marks,
});

const matrices: ConceptSeed[] = [
  makeConcept({
    slug: "scalar-multiplication-and-subtraction-of-matrices",
    title: "Scalar multiplication and subtraction of matrices",
    summary:
      "Multiply a matrix by a number and subtract matrices of the same order, including solving for unknown entries.",
    lesson: {
      objectives: [
        "Multiply every entry of a matrix by a scalar",
        "Subtract matrices of the same order entry by entry",
        "Find unknown entries from matrix equations",
      ],
      explanation: [
        "A scalar is an ordinary number. To multiply a matrix by a scalar, multiply every entry by it: $3\\begin{pmatrix}2&-1\\\\0&4\\end{pmatrix}=\\begin{pmatrix}6&-3\\\\0&12\\end{pmatrix}$. This is repeated addition: $A+A+A=3A$.",
        "Matrices can only be subtracted when they have the same order, because we subtract entries in matching positions. $A-B$ means $A+(-1)B$, so each entry of $B$ changes sign when added.",
        "Two matrices are equal only when all matching entries are equal. For equations such as $2A-B=C$, find $2A$ first, subtract $B$, then compare entries to get ordinary equations for unknowns.",
      ],
      keyFacts: [
        { title: "Scalar multiple", statement: "$k$ multiplies every entry." },
        {
          title: "Subtraction",
          statement:
            "Allowed only for matrices of the same order; subtract matching entries.",
        },
      ],
      workedExample: {
        problem:
          "Find $2\\begin{pmatrix}3&1\\\\0&2\\end{pmatrix}-\\begin{pmatrix}4&-2\\\\1&5\\end{pmatrix}$.",
        steps: [
          "$2A=\\begin{pmatrix}6&2\\\\0&4\\end{pmatrix}$.",
          "Subtract matching entries: $6-4=2$, $2-(-2)=4$, $0-1=-1$, $4-5=-1$.",
        ],
        answer: "$\\begin{pmatrix}2&4\\\\-1&-1\\end{pmatrix}$",
      },
      commonMistakes: [
        "Multiplying only one row by the scalar",
        "Forgetting that subtracting a negative entry adds",
        "Trying to subtract matrices of different orders",
      ],
      realLifeLink:
        "Shops record stock and sales in tables; scalar multiples scale a day's figures to a week and subtraction finds remaining stock.",
    },
    principles: [
      {
        kind: "definition",
        title: "Scalar multiplication",
        statement: "$kA$ multiplies every entry of $A$ by $k$.",
      },
      {
        kind: "convention",
        title: "Subtraction",
        statement:
          "$A-B$ is defined only when $A$ and $B$ have the same order and subtracts matching entries.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-mat-sc-1",
        difficulty: "foundation",
        prompt: "Find $3\\begin{pmatrix}2&-1\\\\0&4\\end{pmatrix}$.",
        answer: {
          type: "mcq",
          options: [
            "$\\begin{pmatrix}5&2\\\\3&7\\end{pmatrix}$",
            "$\\begin{pmatrix}6&-1\\\\0&4\\end{pmatrix}$",
            "$\\begin{pmatrix}6&-3\\\\0&12\\end{pmatrix}$",
            "$\\begin{pmatrix}6&3\\\\0&12\\end{pmatrix}$",
          ],
          correctIndex: 2,
        },
        finalAnswer: "$\\begin{pmatrix}6&-3\\\\0&12\\end{pmatrix}$",
        workings: [
          s(
            "Multiply each entry by 3",
            "Scalar multiplication affects every entry.",
            "M1",
          ),
          s(
            "$\\begin{pmatrix}6&-3\\\\0&12\\end{pmatrix}$",
            "$3\\times(-1)=-3$.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-sc-2",
        difficulty: "standard",
        prompt:
          "Given $A=\\begin{pmatrix}5&3\\\\2&7\\end{pmatrix}$ and $B=\\begin{pmatrix}1&4\\\\6&2\\end{pmatrix}$, find the entry in the second row, first column of $A-B$.",
        answer: { type: "numeric", value: -4 },
        finalAnswer: "$-4$",
        workings: [
          s(
            "Entry $=2-6$",
            "Subtract matching entries in row 2, column 1.",
            "M1",
          ),
          s("$=-4$", "$2-6=-4$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-sc-3",
        difficulty: "standard",
        prompt:
          "Find $x$ and $y$ if $2\\begin{pmatrix}x&3\\\\1&y\\end{pmatrix}-\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}=\\begin{pmatrix}5&4\\\\-1&2\\end{pmatrix}$.",
        answer: {
          type: "text",
          accepted: [
            "x=3,y=3",
            "x=3, y=3",
            "x = 3, y = 3",
            "x=3 and y=3",
            "3,3",
            "3, 3",
          ],
        },
        finalAnswer: "$x=3$, $y=3$",
        workings: [
          s("$2x-1=5$", "Equate matching entries in position (1,1).", "M1"),
          s("$x=3$", "Solve.", "A1"),
          s("$2y-4=2$", "Equate entries in position (2,2).", "M1"),
          s("$y=3$", "Solve.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-sc-4",
        difficulty: "advanced",
        prompt:
          "Monday's sales of two items in two shops are $M=\\begin{pmatrix}12&8\\\\5&9\\end{pmatrix}$ and Tuesday's are $T=\\begin{pmatrix}10&6\\\\7&4\\end{pmatrix}$. Find the entry in row 2, column 2 of $3M-2T$.",
        answer: { type: "numeric", value: 19 },
        finalAnswer: "$19$",
        workings: [
          s(
            "$3M=\\begin{pmatrix}36&24\\\\15&27\\end{pmatrix}$",
            "Multiply each entry by 3.",
            "M1",
          ),
          s(
            "$2T=\\begin{pmatrix}20&12\\\\14&8\\end{pmatrix}$",
            "Multiply each entry by 2.",
            "M1",
          ),
          s("Entry $=27-8$", "Subtract matching entries.", "M1"),
          s("$=19$", "Evaluate.", "A1"),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "matrix-multiplication-with-sales",
    title: "Matrix multiplication with sales",
    summary:
      "Multiply a 2x2 matrix by a 2x1 or 2x2 matrix using row-by-column products, applied to shop income.",
    lesson: {
      objectives: [
        "Decide whether two matrices can be multiplied",
        "Multiply a 2x2 matrix by a 2x1 matrix and by another 2x2 matrix",
        "Interpret products in a sales context",
      ],
      explanation: [
        "To multiply $AB$, the number of columns of $A$ must equal the number of rows of $B$. A $2\\times2$ times a $2\\times1$ gives a $2\\times1$. Each entry of the product is a row of $A$ multiplied entry by entry with a column of $B$, then added.",
        "For example $\\begin{pmatrix}12&5\\\\8&10\\end{pmatrix}\\begin{pmatrix}50\\\\80\\end{pmatrix}=\\begin{pmatrix}12\\times50+5\\times80\\\\8\\times50+10\\times80\\end{pmatrix}=\\begin{pmatrix}1\\,000\\\\1\\,200\\end{pmatrix}$. If rows are shops and columns are items, and the price column is in KSh, the result is each shop's income.",
        "For two $2\\times2$ matrices, repeat the row-by-column rule for each column of the second matrix. Unlike ordinary numbers, $AB$ is generally not equal to $BA$, so the order matters.",
      ],
      keyFacts: [
        {
          title: "Compatibility",
          statement: "Columns of $A$ must equal rows of $B$.",
        },
        { title: "Non-commutative", statement: "In general $AB\\neq BA$." },
      ],
      workedExample: {
        problem:
          "Find $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5\\\\6\\end{pmatrix}$.",
        steps: [
          "Row 1: $1\\times5+2\\times6=17$.",
          "Row 2: $3\\times5+4\\times6=39$.",
        ],
        answer: "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$",
      },
      commonMistakes: [
        "Multiplying entries in matching positions like addition",
        "Assuming $AB=BA$",
        "Mixing up rows and columns",
      ],
      realLifeLink:
        "A shop owner multiplies items sold by their prices to get the income per shop in one calculation.",
    },
    principles: [
      {
        kind: "definition",
        title: "Matrix product",
        statement:
          "Entry $(i,j)$ of $AB$ is row $i$ of $A$ times column $j$ of $B$, summed.",
      },
      {
        kind: "property",
        title: "Non-commutative",
        statement: "Matrix multiplication is generally not commutative.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-mat-mm-1",
        difficulty: "foundation",
        prompt:
          "Find $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5\\\\6\\end{pmatrix}$.",
        answer: {
          type: "mcq",
          options: [
            "$\\begin{pmatrix}5\\\\24\\end{pmatrix}$",
            "$\\begin{pmatrix}11\\\\10\\end{pmatrix}$",
            "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$",
            "$\\begin{pmatrix}39\\\\17\\end{pmatrix}$",
          ],
          correctIndex: 2,
        },
        finalAnswer: "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$",
        workings: [
          s("$1\\times5+2\\times6=17$", "Row 1 times the column.", "M1"),
          s("$3\\times5+4\\times6=39$", "Row 2 times the column.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-mm-2",
        difficulty: "standard",
        prompt:
          "Shop A and shop B sell mandazi and samosas. Sales (in numbers) are $\\begin{pmatrix}12&5\\\\8&10\\end{pmatrix}$ (rows are shops; columns are mandazi and samosas). Prices are $\\begin{pmatrix}50\\\\80\\end{pmatrix}$ in KSh. Find shop B's income in KSh.",
        answer: { type: "numeric", value: 1200, unit: "KSh" },
        finalAnswer: "KSh 1,200",
        workings: [
          s(
            "Shop B row: $\\begin{pmatrix}8&10\\end{pmatrix}$",
            "Row 2 corresponds to shop B.",
            "B1",
          ),
          s(
            "$8\\times50+10\\times80=400+800$",
            "Row times price column.",
            "M1",
          ),
          s("$=1\\,200$", "Add the two items.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-mm-3",
        difficulty: "standard",
        prompt:
          "Given $A=\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$ and $B=\\begin{pmatrix}1&4\\\\2&-1\\end{pmatrix}$, find the entry in row 1, column 2 of $AB$.",
        answer: { type: "numeric", value: 7 },
        finalAnswer: "$7$",
        workings: [
          s(
            "Row 1 of $A$: $(2, 1)$; column 2 of $B$: $(4, -1)$",
            "Entry $(1,2)$ uses row 1 and column 2.",
            "M1",
          ),
          s("$2\\times4+1\\times(-1)=8-1$", "Multiply and add.", "M1"),
          s("$=7$", "Evaluate.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-mat-mm-4",
        difficulty: "advanced",
        prompt:
          "Let $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}3&0\\\\1&1\\end{pmatrix}$. Find (entry in row 1, column 2 of $AB$) $-$ (entry in row 1, column 2 of $BA$).",
        answer: { type: "numeric", value: -4 },
        finalAnswer: "$-4$",
        workings: [
          s(
            "$AB$ entry: $1\\times0+2\\times1=2$",
            "Row 1 of $A$ times column 2 of $B$.",
            "M1",
          ),
          s(
            "$BA$ entry: $3\\times2+0\\times1=6$",
            "Row 1 of $B$ times column 2 of $A$.",
            "M1",
          ),
          s("$2-6$", "Subtract the entries.", "M1"),
          s("$=-4$", "Shows $AB\\neq BA$.", "A1"),
        ],
      }),
    ],
  }),
];

const lines: ConceptSeed[] = [
  makeConcept({
    slug: "gradient-from-two-points",
    title: "Gradient and equation from two points",
    summary:
      "Find the gradient of a line through two points and write its equation.",
    lesson: {
      objectives: [
        "Calculate the gradient from two points",
        "Find the equation of a line through two points",
        "Check that a point lies on a line",
      ],
      explanation: [
        "The gradient measures steepness: change in $y$ divided by change in $x$. For points $(x_1,y_1)$ and $(x_2,y_2)$, $m=\\frac{y_2-y_1}{x_2-x_1}$. Use the same order of subtraction on top and bottom.",
        "Once $m$ is known, substitute one point into $y=mx+c$ to find $c$. For $(1,3)$ and $(3,7)$, $m=\\frac{7-3}{3-1}=2$; then $3=2(1)+c$ gives $c=1$, so $y=2x+1$.",
        "Check by substituting the other point. A positive gradient rises left to right; a negative gradient falls.",
      ],
      keyFacts: [
        { title: "Gradient", statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$." },
        {
          title: "Line form",
          statement: "$y=mx+c$ where $c$ is the $y$-intercept.",
        },
      ],
      workedExample: {
        problem: "Find the equation of the line through $(1,3)$ and $(3,7)$.",
        steps: [
          "$m=\\frac{7-3}{3-1}=2$.",
          "$3=2(1)+c$ so $c=1$.",
          "Equation $y=2x+1$.",
        ],
        answer: "$y=2x+1$",
      },
      commonMistakes: [
        "Subtracting in different orders on top and bottom",
        "Putting $x$ change on top",
        "Forgetting to find $c$",
      ],
      realLifeLink:
        "A matatu fare chart or M-Pesa charge table can be modelled by a line through two known values.",
    },
    principles: [
      {
        kind: "formula",
        title: "Gradient",
        statement: "$m=\\frac{y_2-y_1}{x_2-x_1}$.",
      },
      { kind: "formula", title: "Line equation", statement: "$y=mx+c$." },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-line-gp-1",
        difficulty: "foundation",
        prompt: "Find the gradient of the line through $(1,3)$ and $(3,7)$.",
        answer: {
          type: "mcq",
          options: ["$\\frac{1}{2}$", "$2$", "$-2$", "$4$"],
          correctIndex: 1,
        },
        finalAnswer: "$2$",
        workings: [
          s("$m=\\frac{7-3}{3-1}$", "Change in $y$ over change in $x$.", "M1"),
          s("$=2$", "$\\frac{4}{2}=2$.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-gp-2",
        difficulty: "standard",
        prompt: "Find the gradient of the line through $(-2,5)$ and $(4,-1)$.",
        answer: { type: "numeric", value: -1 },
        finalAnswer: "$-1$",
        workings: [
          s(
            "$m=\\frac{-1-5}{4-(-2)}$",
            "Same order of subtraction top and bottom.",
            "M1",
          ),
          s("$=\\frac{-6}{6}=-1$", "Negative gradient: the line falls.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-gp-3",
        difficulty: "standard",
        prompt:
          "Find the equation of the line through $(1,3)$ and $(3,7)$ in the form $y=mx+c$.",
        answer: {
          type: "text",
          accepted: ["y=2x+1", "y = 2x + 1", "y=1+2x", "y = 1 + 2x"],
        },
        finalAnswer: "$y=2x+1$",
        workings: [
          s("$m=\\frac{7-3}{3-1}=2$", "Gradient from the two points.", "M1"),
          s("$3=2(1)+c$", "Substitute a point on the line.", "M1"),
          s("$c=1$, so $y=2x+1$", "Solve for the intercept.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-gp-4",
        difficulty: "advanced",
        prompt:
          "A boda boda charges KSh 150 for 2 km and KSh 330 for 5 km, with a cost that is linear in distance. Find the fixed charge in KSh.",
        answer: { type: "numeric", value: 30, unit: "KSh" },
        finalAnswer: "KSh 30",
        workings: [
          s(
            "$m=\\frac{330-150}{5-2}=60$",
            "Gradient is the cost per km.",
            "M1",
          ),
          s("$150=60(2)+c$", "Substitute $(2,150)$ into $y=mx+c$.", "M1"),
          s("$c=30$", "Solve.", "A1"),
          s("Fixed charge KSh 30", "The intercept is the cost at 0 km.", "A1"),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "parallel-perpendicular-and-rearranging-lines",
    title: "Parallel and perpendicular lines and rearranging equations",
    summary:
      "Rewrite linear equations as y = mx + c, and use gradients to identify and construct parallel and perpendicular lines.",
    lesson: {
      objectives: [
        "Rearrange a linear equation into $y=mx+c$ to read gradient and intercept",
        "Identify parallel lines by equal gradients",
        "Use $m_1m_2=-1$ for perpendicular lines",
      ],
      explanation: [
        "To find the gradient of a line like $2x+3y=12$, make $y$ the subject: $3y=-2x+12$, so $y=-\\frac{2}{3}x+4$. The gradient is $-\\frac{2}{3}$ and the $y$-intercept is $4$. Do the same operation to every term.",
        "Parallel lines never meet because they slope equally, so they have the same gradient. The line $y=3x+1$ is parallel to $y=3x-5$.",
        "Perpendicular lines meet at a right angle, and their gradients multiply to $-1$: the perpendicular gradient is the negative reciprocal. A line of gradient $2$ is perpendicular to one of gradient $-\\frac{1}{2}$.",
      ],
      keyFacts: [
        { title: "Parallel", statement: "$m_1=m_2$." },
        { title: "Perpendicular", statement: "$m_1m_2=-1$." },
      ],
      workedExample: {
        problem: "Find the gradient of $2x+3y=12$.",
        steps: ["$3y=-2x+12$.", "$y=-\\frac{2}{3}x+4$."],
        answer: "$-\\frac{2}{3}$",
      },
      commonMistakes: [
        "Reading the gradient as the coefficient of $x$ before making $y$ the subject",
        "Taking just the reciprocal without changing the sign",
        "Dividing only some terms by the coefficient of $y$",
      ],
      realLifeLink:
        "Road and fence layouts use parallel and perpendicular lines, such as streets meeting at right angles.",
    },
    principles: [
      {
        kind: "property",
        title: "Parallel lines",
        statement: "Parallel lines have equal gradients.",
      },
      {
        kind: "property",
        title: "Perpendicular lines",
        statement: "Gradients of perpendicular lines satisfy $m_1m_2=-1$.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-line-pp-1",
        difficulty: "foundation",
        prompt: "Which line is parallel to $y=3x+1$?",
        answer: {
          type: "mcq",
          options: ["$y=-3x+1$", "$y=\\frac{1}{3}x+1$", "$y=3x-5$", "$y=x+3$"],
          correctIndex: 2,
        },
        finalAnswer: "$y=3x-5$",
        workings: [
          s(
            "Gradient of $y=3x+1$ is $3$",
            "Coefficient of $x$ in $y=mx+c$.",
            "B1",
          ),
          s(
            "$y=3x-5$ has gradient $3$",
            "Parallel lines have equal gradients.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-pp-2",
        difficulty: "standard",
        prompt:
          "Find the gradient of the line $2x+3y=12$ as a decimal rounded to 2 decimal places.",
        answer: { type: "numeric", value: -0.67, tolerance: 0.01 },
        finalAnswer: "$-\\frac{2}{3}\\approx-0.67$",
        workings: [
          s("$3y=-2x+12$", "Isolate the $y$ term.", "M1"),
          s("$y=-\\frac{2}{3}x+4$", "Divide every term by 3.", "M1"),
          s(
            "$m=-\\frac{2}{3}\\approx-0.67$",
            "Gradient is the coefficient of $x$.",
            "A1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-pp-3",
        difficulty: "standard",
        prompt:
          "A line has gradient $2$. What is the gradient of a line perpendicular to it?",
        answer: {
          type: "text",
          accepted: ["-1/2", "-0.5", "$-\\frac{1}{2}$", "−1/2", "-1/2 or -0.5"],
        },
        finalAnswer: "$-\\frac{1}{2}$",
        workings: [
          s(
            "$2\\times m_2=-1$",
            "Perpendicular gradients multiply to $-1$.",
            "M1",
          ),
          s("$m_2=-\\frac{1}{2}$", "Negative reciprocal.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-line-pp-4",
        difficulty: "advanced",
        prompt:
          "Find the $y$-intercept of the line through $(4,5)$ that is perpendicular to $2x+y=3$.",
        answer: { type: "numeric", value: 3 },
        finalAnswer: "$3$",
        workings: [
          s(
            "$y=-2x+3$, so gradient $-2$",
            "Rearrange to read the gradient.",
            "M1",
          ),
          s(
            "Perpendicular gradient $=\\frac{1}{2}$",
            "Negative reciprocal of $-2$.",
            "M1",
          ),
          s("$5=\\frac{1}{2}(4)+c$", "Substitute $(4,5)$.", "M1"),
          s("$c=3$", "Solve.", "A1"),
        ],
      }),
    ],
  }),
];

const inequalities: ConceptSeed[] = [
  makeConcept({
    slug: "inequalities-from-word-problems",
    title: "Forming and solving inequalities from word problems",
    summary:
      "Translate worded constraints into linear inequalities, solve them and interpret the solution in context.",
    lesson: {
      objectives: [
        "Translate phrases like at least and at most into inequality symbols",
        "Form and solve a linear inequality from a context",
        "Interpret the solution for whole-number situations",
      ],
      explanation: [
        "Key phrases map to symbols: at least means $\\ge$, at most means $\\le$, more than means $>$, fewer than means $<$. Define a letter for the unknown first, then write the inequality using the total cost or amount.",
        "Solve as for an equation, with one extra rule: multiplying or dividing by a negative number reverses the inequality sign. Adding or subtracting never changes the direction.",
        "Finally interpret. If the unknown is a count of items, only whole numbers make sense, so you may round down for a maximum and up for a minimum.",
      ],
      keyFacts: [
        {
          title: "Symbols",
          statement:
            "At least $\\ge$; at most $\\le$; more than $>$; less than $<$.",
        },
        {
          title: "Negative multiplier",
          statement: "Dividing or multiplying by a negative reverses the sign.",
        },
      ],
      workedExample: {
        problem:
          "Wanjiru has KSh 1,000 and buys exercise books at KSh 60 each. What is the maximum number she can buy?",
        steps: ["$60n\\le1\\,000$.", "$n\\le16.67$.", "Whole number: $n=16$."],
        answer: "16 books",
      },
      commonMistakes: [
        "Using $<$ when 'at most' needs $\\le$",
        "Not reversing the sign when dividing by a negative",
        "Giving a fractional number of items",
      ],
      realLifeLink:
        "Budgeting for school fees, bus fare limits and transport loads all need inequalities.",
    },
    principles: [
      {
        kind: "convention",
        title: "Inequality language",
        statement: "At least means $\\ge$ and at most means $\\le$.",
      },
      {
        kind: "law",
        title: "Reversal",
        statement:
          "Multiplying or dividing by a negative reverses the inequality.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-ineq-wp-1",
        difficulty: "foundation",
        prompt: "Which inequality represents 'a number $n$ is at least 7'?",
        answer: {
          type: "mcq",
          options: ["$n>7$", "$n\\le7$", "$n<7$", "$n\\ge7$"],
          correctIndex: 3,
        },
        finalAnswer: "$n\\ge7$",
        workings: [
          s(
            "At least 7 includes 7 and above: $n\\ge7$",
            "At least means greater than or equal to.",
            "B1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-wp-2",
        difficulty: "standard",
        prompt:
          "Wanjiru has KSh 1,000 and buys exercise books at KSh 60 each. What is the greatest number of books she can buy?",
        answer: { type: "numeric", value: 16 },
        finalAnswer: "16 books",
        workings: [
          s("$60n\\le1\\,000$", "Total cost cannot exceed her money.", "M1"),
          s("$n\\le16.67$", "Divide by a positive number.", "M1"),
          s("$n=16$", "Books are whole numbers; round down.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-wp-3",
        difficulty: "standard",
        prompt:
          "Solve $5-2x>11$ and write the answer in the form $x<a$ or $x>a$.",
        answer: { type: "text", accepted: ["x<-3", "x < -3", "x<−3", "-3>x"] },
        finalAnswer: "$x<-3$",
        workings: [
          s("$-2x>6$", "Subtract 5 from both sides.", "M1"),
          s("$x<-3$", "Dividing by $-2$ reverses the sign.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-wp-4",
        difficulty: "advanced",
        prompt:
          "A matatu charges a fixed KSh 200 plus KSh 45 per km. Odhiambo's budget is at most KSh 1,000. What is the greatest whole number of kilometres he can travel?",
        answer: { type: "numeric", value: 17, unit: "km" },
        finalAnswer: "17 km",
        workings: [
          s(
            "$200+45k\\le1\\,000$",
            "Total charge cannot exceed the budget.",
            "M1",
          ),
          s("$45k\\le800$", "Subtract 200.", "M1"),
          s("$k\\le17.78$", "Divide by 45.", "A1"),
          s(
            "Greatest whole $k=17$",
            "Round down so the budget is not exceeded.",
            "A1",
          ),
        ],
      }),
    ],
  }),
  makeConcept({
    slug: "two-variable-inequalities-regions",
    title: "Two-variable inequalities and regions",
    summary:
      "Describe the region defined by linear inequalities in x and y, using boundary lines and test points.",
    lesson: {
      objectives: [
        "Draw or describe the boundary line of an inequality",
        "Decide which side of the line to include using a test point",
        "Describe regions defined by two or more inequalities",
      ],
      explanation: [
        "An inequality such as $y\\le2x+1$ describes all points on or below the line $y=2x+1$. The line itself is the boundary: draw it solid for $\\le$ or $\\ge$, dashed for $<$ or $>$.",
        "To find which side, test a point not on the line, usually $(0,0)$. For $y\\le2x+1$, $0\\le1$ is true, so the side containing the origin is included. Shade (or describe) that side.",
        "A region defined by several inequalities is where all conditions hold together. Test a point against each inequality to confirm whether it lies inside.",
      ],
      keyFacts: [
        {
          title: "Boundary",
          statement: "Solid line for $\\le,\\ge$; dashed for $<,>$.",
        },
        {
          title: "Test point",
          statement: "Substitute $(0,0)$ to choose the side.",
        },
      ],
      workedExample: {
        problem: "Is $(1,4)$ in the region $y\\le2x+1$?",
        steps: ["Substitute: $4\\le2(1)+1=3$.", "$4\\le3$ is false."],
        answer: "No",
      },
      commonMistakes: [
        "Using a solid line for a strict inequality",
        "Shading the wrong side without a test point",
        "Testing a point that lies on the boundary",
      ],
      realLifeLink:
        "A farmer limited by land and money to plant maize and beans uses regions to see allowed combinations.",
    },
    principles: [
      {
        kind: "convention",
        title: "Boundary line",
        statement: "Solid for $\\le,\\ge$ and dashed for $<,>$.",
      },
      {
        kind: "principle",
        title: "Test point",
        statement:
          "A point satisfies the inequality if substituting it makes the statement true.",
      },
    ],
    questions: [
      makeQuestion({
        key: "g9xa-ineq-reg-1",
        difficulty: "foundation",
        prompt:
          "The region $y>x+2$ is bounded by the line $y=x+2$. How should this boundary be drawn?",
        answer: {
          type: "mcq",
          options: [
            "Dashed, because the points on the line are not included",
            "Solid, because the points on the line are included",
            "Not drawn at all",
            "As a curve",
          ],
          correctIndex: 0,
        },
        finalAnswer: "Dashed",
        workings: [
          s(
            "Strict inequality $>$ excludes the boundary",
            "Points on the line give equality, not $>$.",
            "B1",
          ),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-reg-2",
        difficulty: "standard",
        prompt: "Does the point $(0,0)$ satisfy $y\\le2x+1$? Answer yes or no.",
        answer: { type: "text", accepted: ["yes", "Yes", "YES"] },
        finalAnswer: "Yes",
        workings: [
          s("$0\\le2(0)+1=1$", "Substitute the point.", "M1"),
          s("True, so yes", "The statement holds.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-reg-3",
        difficulty: "standard",
        prompt:
          "How many of the points $(1,1)$, $(2,3)$, $(4,1)$ and $(3,3)$ satisfy $x+y\\le5$?",
        answer: { type: "numeric", value: 3 },
        finalAnswer: "$3$",
        workings: [
          s("Sums: $2$, $5$, $5$, $6$", "Compute $x+y$ for each point.", "M1"),
          s(
            "$2\\le5$, $5\\le5$, $5\\le5$ are true; $6\\le5$ is false",
            "Compare each with 5.",
            "M1",
          ),
          s("Count $=3$", "Three points satisfy.", "A1"),
        ],
      }),
      makeQuestion({
        key: "g9xa-ineq-reg-4",
        difficulty: "advanced",
        prompt:
          "A region is defined by $x\\ge0$, $y\\ge0$ and $x+y\\le4$ with $x$ and $y$ whole numbers. How many points are in the region?",
        answer: { type: "numeric", value: 15 },
        finalAnswer: "$15$",
        workings: [
          s(
            "$x=0$: $y=0..4$ gives 5",
            "Count allowed $y$ values for each $x$.",
            "M1",
          ),
          s(
            "$x=1$: 4; $x=2$: 3; $x=3$: 2; $x=4$: 1",
            "Each step reduces by one.",
            "M1",
          ),
          s("$5+4+3+2+1$", "Add the counts.", "M1"),
          s("$=15$", "Total points.", "A1"),
        ],
      }),
    ],
  }),
];

export const algebraExtras = {
  matrices,
  "equation-of-a-straight-line": lines,
  "linear-inequalities": inequalities,
} satisfies Record<string, ConceptSeed[]>;
