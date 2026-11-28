import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, table, text } from "../../_bulk.ts";

/* KICD Grade 11 Core Mathematics, expansion strand B.
 * Covers topics not in content.ts, calculus.ts or expand_a.ts:
 * matrices, linear programming, applications of differentiation,
 * integration and simple differential equations, and advanced
 * statistics (grouped data, ogives, measures of dispersion). */

const matrixTable = table(
  ["Operation", "Rule", "Requirement"],
  [
    ["Addition", "Add corresponding entries", "Same order"],
    ["Scalar multiple", "Multiply every entry by k", "Any order"],
    [
      "Multiplication",
      "Rows of A dotted with columns of B",
      "Columns of A = rows of B",
    ],
    ["Transpose", "Swap rows and columns", "Always possible"],
    ["Determinant (2x2)", "ad - bc", "Square matrix"],
    ["Inverse (2x2)", "1/(ad-bc) * [[d,-b],[-c,a]]", "ad - bc is not 0"],
  ],
  "Core operations on matrices",
);

const lpTable = table(
  ["Term", "Meaning"],
  [
    ["Decision variables", "Quantities to be decided, e.g. x and y"],
    ["Objective function", "Quantity to maximise or minimise, e.g. P = 2x + y"],
    ["Constraints", "Linear inequalities the solution must satisfy"],
    ["Feasible region", "Set of all points satisfying every constraint"],
    [
      "Vertex (corner) point",
      "Corner of the feasible region where the optimum occurs",
    ],
  ],
  "Key terms in linear programming",
);

const dispersionTable = table(
  ["Measure", "Formula / meaning", "Sensitive to outliers?"],
  [
    ["Range", "Maximum - minimum", "Yes, very"],
    ["Interquartile range", "Q3 - Q1", "Less than range"],
    ["Variance", "Mean of squared deviations from the mean", "Yes"],
    ["Standard deviation", "Square root of variance", "Yes"],
  ],
  "Measures of dispersion",
);

/* ------------------------------------------------------------------ */
/* Strand: Matrices, Calculus Applications, Statistics and Inference   */
/* ------------------------------------------------------------------ */

export const maths11ExpandB: StrandSeed = {
  slug: "matrices-calculus-and-inference",
  title: "Matrices, Calculus Applications and Inference",
  subStrands: [
    /* ================================================================== */
    {
      slug: "matrices-and-optimisation",
      title: "Matrices and Linear Programming",
      description:
        "Work with matrix operations and solve optimisation problems using linear programming.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "matrix-operations",
          title: "Matrix operations",
          summary:
            "Understand matrix order, notation, addition, scalar and matrix multiplication, transpose, determinant and inverse.",
          lesson: {
            objectives: [
              "State the order and elements of a matrix",
              "Add, subtract and scalar-multiply matrices",
              "Multiply compatible matrices and find determinants and inverses of 2x2 matrices",
            ],
            explanation: [
              "A matrix is a rectangular array of numbers arranged in rows and columns. A matrix with $m$ rows and $n$ columns has order $m \\times n$. The entry in row $i$ and column $j$ is written $a_{ij}$; for example $a_{23}$ is the entry in the second row and third column.",
              "Two matrices can only be added or subtracted if they have the same order; the operation is carried out entry by entry. Scalar multiplication multiplies every entry by the same number. Matrix multiplication is different: the entry in row $i$, column $j$ of the product is the dot product of row $i$ of the first matrix with column $j$ of the second. For the product $AB$ to exist, the number of columns of $A$ must equal the number of rows of $B$.",
              "The transpose $A^T$ swaps rows and columns. For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the determinant is $\\det(A) = ad - bc$. If $\\det(A) \\neq 0$ the matrix is non-singular and has an inverse $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$; if $\\det(A) = 0$ the matrix is singular and has no inverse.",
            ],
            keyFacts: [
              {
                title: "Order",
                statement:
                  "Rows $\\times$ columns, e.g. a $3 \\times 2$ matrix has 3 rows and 2 columns.",
              },
              {
                title: "Addition rule",
                statement: "Matrices must have the same order to be added.",
              },
              {
                title: "Determinant",
                statement:
                  "$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.",
              },
              {
                title: "Inverse",
                statement:
                  "$A^{-1} = \\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ when $\\det A \\neq 0$.",
              },
            ],
            workedExample: {
              problem:
                "Given $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, find $AB$ and $\\det(A)$.",
              steps: [
                "$AB = \\begin{pmatrix} 1(5)+2(7) & 1(6)+2(8) \\\\ 3(5)+4(7) & 3(6)+4(8) \\end{pmatrix} = \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$",
                "$\\det(A) = (1)(4) - (2)(3) = 4 - 6 = -2$",
              ],
              answer:
                "$AB = \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$ and $\\det(A) = -2$",
            },
            commonMistakes: [
              "Multiplying matrices entry by entry like addition",
              "Forgetting that rows of A must match columns of B",
              "Computing the determinant as $ad + bc$ instead of $ad - bc$",
              "Swapping the off-diagonal signs incorrectly when finding the inverse",
            ],
            realLifeLink:
              "Matrices organise data such as prices, distances or exam scores in a table, and matrix multiplication lets us combine information from two related tables efficiently.",
            diagrams: [matrixTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Matrix order",
              statement:
                "An $m \\times n$ matrix has $m$ rows and $n$ columns.",
            },
            {
              kind: "principle",
              title: "Compatibility",
              statement:
                "Addition needs the same order; multiplication needs columns of A = rows of B.",
            },
            {
              kind: "formula",
              title: "Determinant",
              statement:
                "$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.",
            },
            {
              kind: "formula",
              title: "Inverse",
              statement:
                "$A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ for $2\\times2$ matrices.",
            },
          ],
          questions: [
            q1(
              "m11b-mat-01",
              "foundation",
              "What is the order of the matrix $\\begin{pmatrix} 1 & 4 & 7 \\\\ 2 & 5 & 8 \\end{pmatrix}$?",
              mcq(
                [
                  "2 $\\times$ 3",
                  "3 $\\times$ 2",
                  "2 $\\times$ 2",
                  "6 $\\times$ 1",
                ],
                0,
              ),
              "2 $\\times$ 3",
              [
                "Count the rows (2) then the columns (3)",
                "Order is rows $\\times$ columns",
              ],
            ),
            q1(
              "m11b-mat-02",
              "foundation",
              "In the matrix $\\begin{pmatrix} 4 & 7 \\\\ 2 & 9 \\end{pmatrix}$, the element $a_{12}$ is:",
              num(7),
              "7",
              ["$a_{12}$ is row 1, column 2", "That entry is 7"],
            ),
            q1(
              "m11b-mat-03",
              "foundation",
              "Find $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 & 8 \\\\ 10 & 11 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 & 4 \\\\ 4 & 4 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$",
              [
                "Add corresponding entries",
                "$(1+5,\\ 2+6,\\ 3+7,\\ 4+8) = (6,8,10,12)$",
              ],
            ),
            q1(
              "m11b-mat-04",
              "foundation",
              "Compute $3\\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 & 2 \\\\ 3 & 7 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 & -3 \\\\ 0 & 12 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 & -1 \\\\ 0 & 12 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2 & -3 \\\\ 0 & 12 \\end{pmatrix}$",
                ],
                1,
              ),
              "$\\begin{pmatrix} 6 & -3 \\\\ 0 & 12 \\end{pmatrix}$",
              ["Multiply every entry by 3", "Including the negative sign"],
            ),
            q1(
              "m11b-mat-05",
              "foundation",
              "Which pair of matrices CAN be added together?",
              mcq(
                [
                  "A $2 \\times 2$ and a $2 \\times 3$ matrix",
                  "A $2 \\times 2$ and a $3 \\times 2$ matrix",
                  "A $2 \\times 2$ and a $2 \\times 2$ matrix",
                  "A $3 \\times 1$ and a $1 \\times 3$ matrix",
                ],
                2,
              ),
              "A $2 \\times 2$ and a $2 \\times 2$ matrix",
              [
                "Addition requires the same order",
                "Only the matching pair qualifies",
              ],
            ),
            q1(
              "m11b-mat-06",
              "foundation",
              "The identity matrix $I_2$ is:",
              mcq(
                [
                  "$\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$",
                ],
                1,
              ),
              "$I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
              [
                "Identity has 1s on the main diagonal and 0s elsewhere",
                "Multiplying by it changes nothing",
              ],
            ),
            q1(
              "m11b-mat-07",
              "foundation",
              "Find the determinant of $\\begin{pmatrix} 3 & 1 \\\\ 2 & 5 \\end{pmatrix}$.",
              num(13),
              "13",
              ["$\\det = ad - bc = 3(5) - 1(2) = 15 - 2$", "$= 13$"],
            ),
            q1(
              "m11b-mat-08",
              "foundation",
              "Find the determinant of $\\begin{pmatrix} 2 & 4 \\\\ 1 & 2 \\end{pmatrix}$.",
              num(0),
              "0",
              [
                "$\\det = 2(2) - 4(1) = 4 - 4$",
                "$= 0$; the matrix is singular",
              ],
            ),
            q1(
              "m11b-mat-09",
              "foundation",
              "The transpose of $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ is:",
              mcq(
                [
                  "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 & 3 \\\\ 2 & 1 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$",
                ],
                2,
              ),
              "$\\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$",
              ["Transpose swaps rows and columns", "Row 1 becomes column 1"],
            ),
            q1(
              "m11b-mat-10",
              "foundation",
              "Evaluate $\\begin{pmatrix} 1 & 2 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
              num(11),
              "11",
              [
                "Row vector dotted with column vector: $1(3) + 2(4)$",
                "$= 3 + 8 = 11$",
              ],
            ),
            q1(
              "m11b-mat-11",
              "standard",
              "Find $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 12 & 16 \\\\ 27 & 38 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 19 & 24 \\\\ 43 & 52 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 35 & 46 \\\\ 39 & 54 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$",
              [
                "Row 1 dot column 1: $5 + 14 = 19$; row 1 dot column 2: $6 + 16 = 22$",
                "Row 2 dot column 1: $15 + 28 = 43$; row 2 dot column 2: $18 + 32 = 50$",
              ],
            ),
            q1(
              "m11b-mat-12",
              "standard",
              "Compute $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 7 & 9 \\\\ 2 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & 5 \\\\ 2 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 7 & 9 \\\\ 6 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 3 & 9 \\\\ 2 & 4 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 7 & 9 \\\\ 2 & 4 \\end{pmatrix}$",
              [
                "Row 1: $(1(3)+2(2),\\ 1(1)+2(4)) = (7, 9)$",
                "Row 2: $(0(3)+1(2),\\ 0(1)+1(4)) = (2, 4)$",
              ],
            ),
            q1(
              "m11b-mat-13",
              "standard",
              "For a $2 \\times 2$ matrix $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the determinant is given by:",
              mcq(
                [
                  "$ad + bc$",
                  "$ad - bc$",
                  "$a + d - b - c$",
                  "$\\frac{a}{d} - \\frac{b}{c}$",
                ],
                1,
              ),
              "$ad - bc$",
              [
                "Recall the determinant formula",
                "Main diagonal product minus off-diagonal product",
              ],
            ),
            q1(
              "m11b-mat-14",
              "standard",
              "Does $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ have an inverse?",
              mcq(
                [
                  "No, its determinant is 0",
                  "Yes, its determinant is -2",
                  "Yes, its determinant is 2",
                  "No, it is not square",
                ],
                1,
              ),
              "Yes, its determinant is -2",
              [
                "$\\det = 4 - 6 = -2 \\neq 0$",
                "A non-zero determinant means an inverse exists",
              ],
            ),
            q1(
              "m11b-mat-15",
              "standard",
              "Find the value of $k$ for which $\\begin{pmatrix} 1 & k \\\\ 2 & 4 \\end{pmatrix}$ is singular.",
              num(2),
              "2",
              [
                "Singular means $\\det = 0$: $1(4) - k(2) = 0$",
                "$4 - 2k = 0$, so $k = 2$",
              ],
            ),
            q1(
              "m11b-mat-16",
              "standard",
              "The matrix equation $\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$ gives:",
              mcq(
                [
                  "$x = 1,\\ y = 3$",
                  "$x = 2,\\ y = 1$",
                  "$x = 3,\\ y = -1$",
                  "$x = -1,\\ y = 7$",
                ],
                1,
              ),
              "$x = 2,\\ y = 1$",
              [
                "The equations are $2x + y = 5$ and $x + y = 3$",
                "Subtracting gives $x = 2$, then $y = 1$",
              ],
            ),
            q1(
              "m11b-mat-17",
              "standard",
              "Compute $\\begin{pmatrix} 1 & -2 \\\\ 3 & 0 \\end{pmatrix} + \\begin{pmatrix} 4 & 1 \\\\ -1 & 2 \\end{pmatrix}$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 & -1 \\\\ 2 & 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -3 & -3 \\\\ 4 & -2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & -3 \\\\ 2 & 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & 1 \\\\ -4 & 2 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 & -1 \\\\ 2 & 2 \\end{pmatrix}$",
              [
                "Add entry by entry, keeping signs",
                "$(1+4,\\ -2+1,\\ 3+(-1),\\ 0+2) = (5,-1,2,2)$",
              ],
            ),
            q1(
              "m11b-mat-18",
              "standard",
              "If $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 4 \\\\ 2 & 0 \\end{pmatrix}$, find $2A - B$.",
              mcq(
                [
                  "$\\begin{pmatrix} 5 & -2 \\\\ -2 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 7 & 6 \\\\ -2 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & -6 \\\\ -2 & 8 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & 6 \\\\ 2 & 4 \\end{pmatrix}$",
                ],
                0,
              ),
              "$\\begin{pmatrix} 5 & -2 \\\\ -2 & 4 \\end{pmatrix}$",
              [
                "$2A = \\begin{pmatrix} 6 & 2 \\\\ 0 & 4 \\end{pmatrix}$",
                "Subtract B entry by entry: $(6-1,\\ 2-4,\\ 0-2,\\ 4-0) = (5,-2,-2,4)$",
              ],
            ),
            q1(
              "m11b-mat-19",
              "standard",
              "If $A$ is a $2 \\times 3$ matrix and $B$ is a $3 \\times 1$ matrix, the order of the product $AB$ is:",
              mcq(
                [
                  "$2 \\times 1$",
                  "$3 \\times 3$",
                  "$2 \\times 3$",
                  "The product does not exist",
                ],
                0,
              ),
              "$2 \\times 1$",
              [
                "Product order = rows of A $\\times$ columns of B",
                "Columns of A (3) match rows of B (3)",
              ],
            ),
            q1(
              "m11b-mat-20",
              "standard",
              "Given $A + X = B$ where $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $B = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$, find $X$.",
              mcq(
                [
                  "$\\begin{pmatrix} 4 & 4 \\\\ 4 & 4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 6 & 8 \\\\ 10 & 12 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 & 8 \\\\ 4 & 12 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -4 & -4 \\\\ -4 & -4 \\end{pmatrix}$",
                ],
                0,
              ),
              "$X = \\begin{pmatrix} 4 & 4 \\\\ 4 & 4 \\end{pmatrix}$",
              ["$X = B - A$", "$(5-1,\\ 6-2,\\ 7-3,\\ 8-4) = (4,4,4,4)$"],
            ),
            bq({
              key: "m11b-mat-21",
              difficulty: "advanced",
              prompt:
                "Using matrices, solve the simultaneous equations $2x + 3y = 12$ and $x - y = 1$.",
              answer: mcq(
                [
                  "$x = 3,\\ y = 2$",
                  "$x = 2,\\ y = 1$",
                  "$x = 4,\\ y = 3$",
                  "$x = 1,\\ y = 2$",
                ],
                0,
              ),
              finalAnswer: "$x = 3,\\ y = 2$",
              steps: [
                [
                  "Write as $\\begin{pmatrix} 2 & 3 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 12 \\\\ 1 \\end{pmatrix}$",
                  "Express the equations in matrix form.",
                  "M1",
                ],
                [
                  "From the second equation $x = y + 1$; substitute: $2(y+1) + 3y = 12$, so $5y = 10$, $y = 2$ and $x = 3$",
                  "Solve the resulting equation.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11b-mat-22",
              difficulty: "advanced",
              prompt:
                "Find the inverse of $\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$.",
              answer: mcq(
                [
                  "$\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -1 & 1 \\\\ 1 & -2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 2 & -1 \\\\ -1 & 1 \\end{pmatrix}$",
                ],
                0,
              ),
              finalAnswer:
                "$\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$",
              steps: [
                [
                  "$\\det = 2(1) - 1(1) = 1$, so the inverse exists",
                  "Check the determinant is non-zero.",
                  "M1",
                ],
                [
                  "$A^{-1} = \\frac{1}{1}\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$",
                  "Swap diagonal entries, negate off-diagonals, divide by determinant.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-mat-23",
              "advanced",
              "If $\\begin{pmatrix} 1 & 2 \\\\ 3 & k \\end{pmatrix}$ has determinant $-1$, find $k$.",
              num(5),
              "5",
              ["$\\det = 1(k) - 2(3) = k - 6 = -1$", "$k = 5$"],
            ),
            q1(
              "m11b-mat-24",
              "advanced",
              "Let $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 3 & 4 \\\\ 5 & 6 \\end{pmatrix}$. Find $AB - BA$.",
              mcq(
                [
                  "$\\begin{pmatrix} 2 & 6 \\\\ -6 & -2 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 11 & 14 \\\\ 17 & 20 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 13 & 16 \\\\ 11 & 14 \\end{pmatrix}$",
                ],
                0,
              ),
              "$AB - BA = \\begin{pmatrix} 2 & 6 \\\\ -6 & -2 \\end{pmatrix}$",
              [
                "$AB = \\begin{pmatrix} 13 & 16 \\\\ 11 & 14 \\end{pmatrix}$, $BA = \\begin{pmatrix} 11 & 10 \\\\ 17 & 16 \\end{pmatrix}$",
                "Subtract entry by entry",
              ],
            ),
            bq({
              key: "m11b-mat-25",
              difficulty: "advanced",
              prompt:
                "Find the matrix $X$ such that $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} X = \\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.",
              answer: mcq(
                [
                  "$\\begin{pmatrix} -3 & -4 \\\\ 4 & 5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 4 & 5 \\\\ -3 & -4 \\end{pmatrix}$",
                  "$\\begin{pmatrix} -2 & 1 \\\\ 1.5 & -0.5 \\end{pmatrix}$",
                  "$\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$",
                ],
                0,
              ),
              finalAnswer:
                "$X = \\begin{pmatrix} -3 & -4 \\\\ 4 & 5 \\end{pmatrix}$",
              steps: [
                [
                  "$\\det(A) = -2$, so $A^{-1} = -\\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix} = \\begin{pmatrix} -2 & 1 \\\\ 1.5 & -0.5 \\end{pmatrix}$",
                  "Find the inverse of the coefficient matrix.",
                  "M1",
                ],
                [
                  "$X = A^{-1}B = \\begin{pmatrix} -3 & -4 \\\\ 4 & 5 \\end{pmatrix}$; check $AX = B$ entry by entry",
                  "Multiply $A^{-1}$ by $B$ and verify.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "linear-programming",
          title: "Linear programming",
          summary:
            "Formulate and solve linear programming problems: objective function, constraints, feasible region and vertex principle.",
          lesson: {
            objectives: [
              "Define decision variables, objective function and constraints",
              "Identify the feasible region of a set of inequalities",
              "Apply the vertex principle to find the optimum",
            ],
            explanation: [
              "Linear programming (LP) is a method for finding the best outcome (maximum profit or minimum cost) subject to linear restrictions. The quantities being decided are called decision variables, usually $x$ and $y$.",
              "The objective function is the linear expression to be optimised, for example $P = 3x + 2y$ for profit. Each restriction is written as a linear inequality, such as $x + y \\leq 10$ or $2x + y \\leq 20$, together with the non-negativity conditions $x \\geq 0$ and $y \\geq 0$.",
              "Every point satisfying all the constraints lies in the feasible region. The vertex principle states that the optimum value of the objective function, if it exists, occurs at a vertex (corner point) of the feasible region. So the method is: draw the boundary lines, shade the feasible region, list the corner points, evaluate the objective function at each, and choose the best value.",
            ],
            keyFacts: [
              {
                title: "Objective function",
                statement: "The linear quantity to be maximised or minimised.",
              },
              {
                title: "Feasible region",
                statement:
                  "All points satisfying every constraint and $x, y \\geq 0$.",
              },
              {
                title: "Vertex principle",
                statement:
                  "The optimum occurs at a corner point of the feasible region.",
              },
              {
                title: "Non-negativity",
                statement:
                  "Decision variables cannot be negative: $x \\geq 0$, $y \\geq 0$.",
              },
            ],
            workedExample: {
              problem:
                "Maximise $P = x + 2y$ subject to $x + y \\leq 6$, $x \\leq 4$, $x \\geq 0$, $y \\geq 0$.",
              steps: [
                "Corner points of the feasible region: $(0,0)$, $(4,0)$, $(4,2)$, $(0,6)$",
                "$P$ values: $0$, $4$, $8$, $12$ — the maximum is $12$ at $(0,6)$",
              ],
              answer: "Maximum $P = 12$ at $x = 0$, $y = 6$",
            },
            commonMistakes: [
              "Shading the wrong side of a boundary line",
              "Forgetting the non-negativity constraints",
              "Evaluating the objective at an interior point instead of the vertices",
              "Using $\\geq$ where the constraint says $\\leq$",
            ],
            realLifeLink:
              "A farmer deciding how many bags of maize and beans to plant, or a factory deciding machine run-times, uses linear programming to maximise profit within limited land, labour and capital.",
            diagrams: [lpTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Decision variables",
              statement: "The quantities to be decided, e.g. $x$ and $y$.",
            },
            {
              kind: "definition",
              title: "Feasible region",
              statement: "The set of all points satisfying every constraint.",
            },
            {
              kind: "principle",
              title: "Vertex principle",
              statement:
                "The optimum value of a linear objective function occurs at a vertex of the feasible region.",
            },
            {
              kind: "convention",
              title: "Non-negativity",
              statement: "$x \\geq 0$ and $y \\geq 0$ are always included.",
            },
          ],
          questions: [
            q1(
              "m11b-lp-01",
              "foundation",
              "In linear programming, the quantity to be maximised or minimised is called the:",
              mcq(
                [
                  "Constraint",
                  "Objective function",
                  "Feasible region",
                  "Decision boundary",
                ],
                1,
              ),
              "Objective function",
              [
                "The objective function is what we optimise",
                "Constraints restrict it",
              ],
            ),
            q1(
              "m11b-lp-02",
              "foundation",
              "A baker makes $x$ loaves and $y$ cakes. The constraint $x + y \\leq 10$ means:",
              mcq(
                [
                  "At least 10 items are made",
                  "At most 10 items are made in total",
                  "Exactly 10 loaves are made",
                  "Only cakes are limited to 10",
                ],
                1,
              ),
              "At most 10 items are made in total",
              [
                "$\\leq$ means 'at most' or 'no more than'",
                "It applies to the total $x + y$",
              ],
            ),
            q1(
              "m11b-lp-03",
              "foundation",
              "The feasible region of a linear programming problem is:",
              mcq(
                [
                  "The line of the objective function",
                  "The set of all points satisfying every constraint",
                  "The single best point found",
                  "The graph of the objective function",
                ],
                1,
              ),
              "The set of all points satisfying every constraint",
              [
                "Feasible means it satisfies all restrictions",
                "It is usually a polygonal region",
              ],
            ),
            q1(
              "m11b-lp-04",
              "foundation",
              "Why are the constraints $x \\geq 0$ and $y \\geq 0$ always included?",
              mcq(
                [
                  "They make the graph a square",
                  "Decision variables cannot be negative",
                  "They simplify the objective function",
                  "They are required by the vertex principle",
                ],
                1,
              ),
              "Decision variables cannot be negative",
              [
                "You cannot produce a negative number of items",
                "Negative quantities are meaningless here",
              ],
            ),
            q1(
              "m11b-lp-05",
              "foundation",
              "According to the vertex principle, the optimum of a linear programming problem occurs at:",
              mcq(
                [
                  "Any point inside the feasible region",
                  "The midpoint of the feasible region",
                  "A vertex (corner point) of the feasible region",
                  "The point closest to the origin",
                ],
                2,
              ),
              "A vertex (corner point) of the feasible region",
              [
                "The objective is linear, so its best value is at a corner",
                "Interior points never give the optimum",
              ],
            ),
            q1(
              "m11b-lp-06",
              "foundation",
              "For the constraint $x + y \\leq 10$, the feasible region lies:",
              mcq(
                [
                  "Above the line $x + y = 10$",
                  "On or below the line $x + y = 10$",
                  "Only on the line $x + y = 10$",
                  "To the right of the line $x + y = 10$",
                ],
                1,
              ),
              "On or below the line $x + y = 10$",
              [
                "Test $(0,0)$: $0 \\leq 10$ is true",
                "The origin side is the feasible side",
              ],
            ),
            q1(
              "m11b-lp-07",
              "foundation",
              "Does the point $(2, 3)$ satisfy the constraint $x + y \\leq 6$?",
              mcq(
                [
                  "Yes, since $5 \\leq 6$",
                  "No, since $5 > 6$",
                  "Yes, since $6 \\leq 5$",
                  "No, since $2 + 3 = 6$",
                ],
                0,
              ),
              "Yes, since $5 \\leq 6$",
              ["Substitute: $2 + 3 = 5$", "And $5 \\leq 6$ is true"],
            ),
            q1(
              "m11b-lp-08",
              "foundation",
              "The line $x + y = 5$ meets the axes at:",
              mcq(
                [
                  "$(5, 0)$ and $(0, 5)$",
                  "$(5, 5)$ and $(0, 0)$",
                  "$(1, 4)$ and $(4, 1)$",
                  "$(10, 0)$ and $(0, 10)$",
                ],
                0,
              ),
              "$(5, 0)$ and $(0, 5)$",
              [
                "Set $y = 0$ to get $x = 5$; set $x = 0$ to get $y = 5$",
                "These are the axis intercepts",
              ],
            ),
            q1(
              "m11b-lp-09",
              "foundation",
              "The quantities being decided in a linear programming problem are called:",
              mcq(
                [
                  "Objective variables",
                  "Decision variables",
                  "Feasible variables",
                  "Constraint variables",
                ],
                1,
              ),
              "Decision variables",
              [
                "They are the unknowns we choose values for",
                "Usually denoted $x$ and $y$",
              ],
            ),
            q1(
              "m11b-lp-10",
              "foundation",
              "An optimal solution to a linear programming problem must:",
              mcq(
                [
                  "Lie outside the feasible region",
                  "Satisfy all constraints and give the best objective value",
                  "Give the smallest possible values of $x$ and $y$",
                  "Make the objective function equal to zero",
                ],
                1,
              ),
              "Satisfy all constraints and give the best objective value",
              [
                "It must be feasible first",
                "Then it maximises or minimises the objective",
              ],
            ),
            q1(
              "m11b-lp-11",
              "standard",
              "A feasible region has vertices $(0,0)$, $(3,0)$, $(2,4)$ and $(0,3)$. For $P = x + y$, the maximum value of $P$ is:",
              num(6),
              "6",
              [
                "Evaluate at each vertex: $0$, $3$, $6$, $3$",
                "The maximum is $6$ at $(2,4)$",
              ],
            ),
            q1(
              "m11b-lp-12",
              "standard",
              "Maximise $P = 2x + y$ subject to $x + y \\leq 5$, $x \\geq 0$, $y \\geq 0$. The maximum occurs at:",
              mcq(
                [
                  "$(5, 0)$ with $P = 10$",
                  "$(0, 5)$ with $P = 5$",
                  "$(2.5, 2.5)$ with $P = 7.5$",
                  "$(5, 5)$ with $P = 15$",
                ],
                0,
              ),
              "$(5, 0)$ with $P = 10$",
              [
                "Vertices are $(0,0)$, $(5,0)$, $(0,5)$",
                "$P$ values: $0$, $10$, $5$; maximum is $10$",
              ],
            ),
            q1(
              "m11b-lp-13",
              "standard",
              "The feasible region of $x \\geq 0$, $y \\geq 0$, $x + y \\leq 4$ has vertices:",
              text(["(0,0), (4,0), (0,4)", "(0, 0), (4, 0), (0, 4)"]),
              "$(0,0)$, $(4,0)$ and $(0,4)$",
              [
                "The boundary $x + y = 4$ meets the axes at $(4,0)$ and $(0,4)$",
                "Together with the origin these are the three corners",
              ],
            ),
            q1(
              "m11b-lp-14",
              "standard",
              "For the constraints $x + y \\leq 4$, which point is NOT feasible?",
              mcq(["$(1, 2)$", "$(3, 2)$", "$(3, 1)$", "$(0, 0)$"], 1),
              "$(3, 2)$",
              [
                "Check each sum: $1+2=3$, $3+2=5$, $3+1=4$, $0+0=0$",
                "Only $(3,2)$ gives $5 > 4$, so it is infeasible",
              ],
            ),
            q1(
              "m11b-lp-15",
              "standard",
              "Which point satisfies ALL of $x \\leq 3$, $y \\leq 4$, $x + y \\leq 5$, $x \\geq 0$, $y \\geq 0$?",
              mcq(["$(2, 4)$", "$(3, 3)$", "$(1, 3)$", "$(4, 1)$"], 2),
              "$(1, 3)$",
              [
                "$(1,3)$: $1 \\leq 3$, $3 \\leq 4$, $1+3=4 \\leq 5$ — all true",
                "$(2,4)$: $2+4=6 > 5$ fails; $(3,3)$: $6 > 5$ fails; $(4,1)$: $4 > 3$ fails",
              ],
            ),
            q1(
              "m11b-lp-16",
              "standard",
              "The constraint $2x + y \\leq 6$ has boundary line intercepts at:",
              mcq(
                [
                  "$(6, 0)$ and $(0, 6)$",
                  "$(3, 0)$ and $(0, 6)$",
                  "$(3, 0)$ and $(0, 3)$",
                  "$(2, 3)$ and $(3, 0)$",
                ],
                1,
              ),
              "$(3, 0)$ and $(0, 6)$",
              ["Set $y=0$: $2x=6$, $x=3$", "Set $x=0$: $y=6$"],
            ),
            q1(
              "m11b-lp-17",
              "standard",
              "A transport company wants to MINIMISE total cost. Its objective function should be written as:",
              mcq(
                [
                  "A constraint to be satisfied",
                  "A linear expression to be minimised, e.g. $C = 500x + 800y$",
                  "The equation of the feasible region boundary",
                  "A non-negativity condition",
                ],
                1,
              ),
              "A linear expression to be minimised, e.g. $C = 500x + 800y$",
              [
                "Cost minimisation still uses an objective function",
                "The word 'minimise' tells the direction",
              ],
            ),
            q1(
              "m11b-lp-18",
              "standard",
              "For $P = 4x + 2y$, the value of $P$ at the point $(3, 2)$ is:",
              num(16),
              "16",
              ["$P = 4(3) + 2(2) = 12 + 4$", "$= 16$"],
            ),
            q1(
              "m11b-lp-19",
              "standard",
              "A company's profit is modelled by $P = 3x + y$ where $x$ is the number of chairs and $y$ the number of tables sold. The value of $P$ when 10 chairs and 4 tables are sold is:",
              num(34),
              "34",
              ["$P = 3(10) + 1(4) = 30 + 4$", "$= 34$"],
            ),
            q1(
              "m11b-lp-20",
              "standard",
              "For the constraint $3x + y \\geq 6$, the feasible region lies:",
              mcq(
                [
                  "Below the line $3x + y = 6$",
                  "On or above the line $3x + y = 6$",
                  "Only on the line $3x + y = 6$",
                  "To the left of the line $3x + y = 6$",
                ],
                1,
              ),
              "On or above the line $3x + y = 6$",
              [
                "$\\geq$ means 'at least'",
                "Test $(0,0)$: $0 \\geq 6$ is false, so the origin side is excluded",
              ],
            ),
            bq({
              key: "m11b-lp-21",
              difficulty: "advanced",
              prompt:
                "Maximise $P = x + 2y$ subject to $x + y \\leq 6$, $x \\leq 4$, $x \\geq 0$, $y \\geq 0$. Give the maximum value of $P$.",
              answer: num(12),
              finalAnswer: "Maximum $P = 12$",
              steps: [
                [
                  "Corner points: $(0,0)$, $(4,0)$, $(4,2)$, $(0,6)$",
                  "Find where the boundary lines intersect, including axis intercepts.",
                  "M1",
                ],
                [
                  "$P$ values: $0$, $4$, $8$, $12$; the largest is $12$",
                  "Evaluate the objective at each vertex and pick the maximum.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11b-lp-22",
              difficulty: "advanced",
              prompt:
                "Minimise $C = x + 3y$ subject to $x + y \\geq 4$, $x \\leq 5$, $y \\leq 4$, $x \\geq 0$, $y \\geq 0$.",
              answer: num(4),
              finalAnswer: "Minimum $C = 4$ at $(4, 0)$",
              steps: [
                [
                  "Corner points: $(4,0)$, $(5,0)$, $(5,4)$, $(0,4)$",
                  "List the vertices of the feasible region.",
                  "M1",
                ],
                [
                  "$C$ values: $4$, $5$, $17$, $12$; minimum is $4$ at $(4,0)$",
                  "Evaluate $C$ at each vertex and choose the smallest.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-lp-23",
              "advanced",
              "A student maximises $P = 2x + y$ subject to $x + y \\leq 5$, $x \\geq 0$, $y \\geq 0$. The maximum value of $P$ is:",
              num(10),
              "10",
              [
                "Vertices: $(0,0)$, $(5,0)$, $(0,5)$",
                "$P = 10$, $5$, $0$ respectively; maximum is $10$",
              ],
            ),
            q1(
              "m11b-lp-24",
              "advanced",
              "For the constraints $x + y \\leq 8$ and $x + 2y \\leq 10$ with $x, y \\geq 0$, the maximum value of $P = 2x + y$ is:",
              mcq(
                [
                  "14 at $(6, 2)$",
                  "16 at $(8, 0)$",
                  "15 at $(7, 1)$",
                  "12 at $(0, 5)$",
                ],
                1,
              ),
              "16 at $(8, 0)$",
              [
                "Vertices: $(0,0)$, $(8,0)$, $(6,2)$, $(0,5)$",
                "$P$ values: $0$, $16$, $14$, $5$; maximum is $16$",
              ],
            ),
            bq({
              key: "m11b-lp-25",
              difficulty: "advanced",
              prompt:
                "A trader sells $x$ bags of maize at KSh 800 profit each and $y$ bags of beans at KSh 500 profit each. She can buy at most 200 bags total, at most 120 bags of maize, and at least 40 bags of beans. Write down the objective function and the constraints for maximising profit $P$.",
              answer: text([
                "P = 800x + 500y; x + y <= 200, x <= 120, y >= 40, x >= 0",
                "P=800x+500y with x+y<=200, x<=120, y>=40",
                "objective 800x+500y; constraints x+y<=200, x<=120, y>=40, x,y>=0",
              ]),
              finalAnswer:
                "$P = 800x + 500y$; $x + y \\leq 200$, $x \\leq 120$, $y \\geq 40$, $x \\geq 0$, $y \\geq 0$",
              steps: [
                [
                  "$P = 800x + 500y$ — profit per bag times number of bags",
                  "Build the objective from the profit rates.",
                  "M1",
                ],
                [
                  "Constraints: total $x + y \\leq 200$; maize $x \\leq 120$; beans $y \\geq 40$; non-negativity $x, y \\geq 0$",
                  "Translate each restriction into an inequality.",
                  "A1",
                ],
              ],
              notes: [
                "Accept any order of the constraints; all four must appear.",
              ],
            }),
          ],
        }),
      ],
    },
    /* ================================================================== */
    {
      slug: "calculus-applications",
      title: "Calculus Applications",
      description:
        "Apply differentiation to tangents, normals, stationary points and rates of change; integrate and solve simple differential equations.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "differentiation-applications",
          title: "Applications of differentiation",
          summary:
            "Find gradients of curves, equations of tangents and normals, stationary points, and use derivatives for rates of change and optimisation.",
          lesson: {
            objectives: [
              "Find the gradient of a curve at a point",
              "Form equations of tangents and normals",
              "Locate and classify stationary points using f'(x) = 0 and f''(x)",
            ],
            explanation: [
              "The derivative $f'(x)$ gives the gradient of the tangent to the curve $y = f(x)$ at the point where the $x$-coordinate is $x$. For example if $f(x) = x^2$ then $f'(x) = 2x$, so the gradient at $x = 3$ is $6$.",
              "The equation of the tangent at $(x_1, y_1)$ is $y - y_1 = m(x - x_1)$ where $m = f'(x_1)$. The normal is perpendicular to the tangent, so its gradient is $-1/m$ (when $m \\neq 0$).",
              "A stationary point occurs where $f'(x) = 0$. To classify it, find $f''(x)$: if $f''(x) > 0$ the point is a minimum, if $f''(x) < 0$ it is a maximum, and if $f''(x) = 0$ the test is inconclusive. Where $f'(x) > 0$ the function is increasing and where $f'(x) < 0$ it is decreasing. The derivative also measures rate of change: if $s(t)$ is displacement then $v(t) = s'(t)$ is velocity.",
            ],
            keyFacts: [
              {
                title: "Gradient of a curve",
                statement: "The gradient of $y = f(x)$ at $x = a$ is $f'(a)$.",
              },
              {
                title: "Tangent",
                statement: "$y - y_1 = f'(x_1)(x - x_1)$.",
              },
              {
                title: "Normal",
                statement:
                  "Perpendicular to the tangent; gradient $= -1/f'(x_1)$.",
              },
              {
                title: "Second derivative test",
                statement:
                  "$f'' > 0$ minimum, $f'' < 0$ maximum at a stationary point.",
              },
            ],
            workedExample: {
              problem:
                "Find the equation of the tangent to $y = x^2$ at the point $(2, 4)$.",
              steps: [
                "$\\frac{dy}{dx} = 2x$, so at $x = 2$ the gradient is $m = 4$",
                "$y - 4 = 4(x - 2)$, i.e. $y = 4x - 4$",
              ],
              answer: "Tangent: $y = 4x - 4$",
            },
            commonMistakes: [
              "Using the function value instead of the derivative as the gradient",
              "Forgetting that the normal gradient is the negative reciprocal",
              "Solving $f(x) = 0$ instead of $f'(x) = 0$ for stationary points",
              "Ignoring the constant of integration when finding $y$ from $dy/dx$",
            ],
            realLifeLink:
              "Rates of change model real phenomena: the derivative of distance gives speed, the derivative of population gives growth rate, and tangent lines give instantaneous rates in economics and science.",
          },
          principles: [
            {
              kind: "formula",
              title: "Gradient of tangent",
              statement: "At $x = a$, the tangent gradient is $f'(a)$.",
            },
            {
              kind: "formula",
              title: "Tangent equation",
              statement: "$y - y_1 = f'(x_1)(x - x_1)$.",
            },
            {
              kind: "principle",
              title: "Stationary point",
              statement: "$f'(x) = 0$; classified by the sign of $f''(x)$.",
            },
            {
              kind: "property",
              title: "Monotonicity",
              statement: "$f'(x) > 0$ increasing, $f'(x) < 0$ decreasing.",
            },
          ],
          questions: [
            q1(
              "m11b-dapp-01",
              "foundation",
              "Find the gradient of the curve $y = x^2$ at the point where $x = 3$.",
              num(6),
              "6",
              ["$\\frac{dy}{dx} = 2x$", "At $x = 3$: gradient $= 6$"],
            ),
            q1(
              "m11b-dapp-02",
              "foundation",
              "The gradient of the tangent to $y = x^2$ at $(2, 4)$ is:",
              num(4),
              "4",
              [
                "$\\frac{dy}{dx} = 2x = 4$ at $x = 2$",
                "Gradient equals the derivative there",
              ],
            ),
            q1(
              "m11b-dapp-03",
              "foundation",
              "A stationary point of a curve occurs where:",
              mcq(["$f(x) = 0$", "$f'(x) = 0$", "$f''(x) = 0$", "$x = 0$"], 1),
              "$f'(x) = 0$",
              [
                "Stationary means the tangent is horizontal",
                "Horizontal tangent means zero gradient",
              ],
            ),
            q1(
              "m11b-dapp-04",
              "foundation",
              "For $f(x) = x^3 - 3x$, the values of $x$ giving stationary points are:",
              mcq(
                [
                  "$x = 0$ only",
                  "$x = 1$ and $x = -1$",
                  "$x = 3$ and $x = -3$",
                  "$x = 1$ only",
                ],
                1,
              ),
              "$x = 1$ and $x = -1$",
              ["$f'(x) = 3x^2 - 3 = 0$", "$x^2 = 1$, so $x = \\pm 1$"],
            ),
            q1(
              "m11b-dapp-05",
              "foundation",
              "For $f(x) = x^3$, the second derivative is:",
              mcq(
                [
                  "$f''(x) = 3x^2$",
                  "$f''(x) = 6x$",
                  "$f''(x) = 6$",
                  "$f''(x) = x$",
                ],
                1,
              ),
              "$f''(x) = 6x$",
              ["$f'(x) = 3x^2$", "Differentiate again: $f''(x) = 6x$"],
            ),
            q1(
              "m11b-dapp-06",
              "foundation",
              "A function is increasing on an interval when:",
              mcq(
                [
                  "$f'(x) < 0$ there",
                  "$f'(x) > 0$ there",
                  "$f''(x) > 0$ there",
                  "$f(x) > 0$ there",
                ],
                1,
              ),
              "$f'(x) > 0$ there",
              [
                "Positive gradient means the curve rises",
                "That is the definition of increasing",
              ],
            ),
            q1(
              "m11b-dapp-07",
              "foundation",
              "The gradient of the curve $y = 7$ (a horizontal line) is:",
              num(0),
              "0",
              [
                "$\\frac{dy}{dx} = 0$ for a constant function",
                "Horizontal lines have zero gradient",
              ],
            ),
            q1(
              "m11b-dapp-08",
              "foundation",
              "The equation of the tangent to $y = x^2$ at the origin $(0, 0)$ is:",
              mcq(["$y = x$", "$y = 0$", "$y = 2x$", "$x = 0$"], 1),
              "$y = 0$",
              [
                "At $x = 0$, $f'(0) = 0$ — a horizontal tangent",
                "The tangent is the $x$-axis",
              ],
            ),
            q1(
              "m11b-dapp-09",
              "foundation",
              "If $f(x) = 2x + 3$, then $f'(x) = $",
              num(2),
              "2",
              [
                "Derivative of $2x$ is 2; derivative of constant 3 is 0",
                "$f'(x) = 2$",
              ],
            ),
            q1(
              "m11b-dapp-10",
              "foundation",
              "The function $f(x) = x^2 - 2x$ has a stationary point at $x = $",
              num(1),
              "1",
              ["$f'(x) = 2x - 2 = 0$", "$x = 1$"],
            ),
            q1(
              "m11b-dapp-11",
              "standard",
              "Find the equation of the normal to $y = x^2$ at the point $(1, 1)$.",
              mcq(
                [
                  "$y = -\\frac{1}{2}x + \\frac{3}{2}$",
                  "$y = -2x + 3$",
                  "$y = \\frac{1}{2}x + \\frac{1}{2}$",
                  "$y = 2x - 1$",
                ],
                0,
              ),
              "$y = -\\frac{1}{2}x + \\frac{3}{2}$",
              [
                "Tangent gradient $f'(1) = 2$, so normal gradient $= -1/2$",
                "$y - 1 = -\\frac{1}{2}(x - 1)$ gives $y = -\\frac{1}{2}x + \\frac{3}{2}$",
              ],
            ),
            q1(
              "m11b-dapp-12",
              "standard",
              "For $f(x) = x^3 - 6x^2 + 9x + 1$, the stationary points occur at $x = $",
              mcq(
                [
                  "$x = 1$ and $x = 3$",
                  "$x = -1$ and $x = -3$",
                  "$x = 2$ only",
                  "$x = 0$ only",
                ],
                0,
              ),
              "$x = 1$ and $x = 3$",
              [
                "$f'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3)$",
                "Setting $f'(x) = 0$ gives $x = 1, 3$",
              ],
            ),
            q1(
              "m11b-dapp-13",
              "standard",
              "For $f(x) = x^3 - 6x^2 + 9x + 1$, the stationary point at $x = 1$ is a:",
              mcq(
                [
                  "Minimum",
                  "Maximum",
                  "Point of inflection",
                  "Stationary point of neither kind",
                ],
                1,
              ),
              "Maximum",
              [
                "$f''(x) = 6x - 12$, so $f''(1) = -6 < 0$",
                "Negative second derivative means maximum",
              ],
            ),
            q1(
              "m11b-dapp-14",
              "standard",
              "The minimum value of $f(x) = x^2 - 4x + 3$ is:",
              num(-1),
              "-1",
              ["$f'(x) = 2x - 4 = 0$ gives $x = 2$", "$f(2) = 4 - 8 + 3 = -1$"],
            ),
            q1(
              "m11b-dapp-15",
              "standard",
              "The function $f(x) = x^2 - 4x$ is increasing for:",
              mcq(["$x < 2$", "$x > 2$", "$x < -2$", "All $x$"], 1),
              "$x > 2$",
              [
                "$f'(x) = 2x - 4 > 0$ when $x > 2$",
                "Positive gradient means increasing",
              ],
            ),
            q1(
              "m11b-dapp-16",
              "standard",
              "A particle's displacement is $s(t) = t^2 + 2t$ metres. Its velocity at $t = 3$ seconds is:",
              num(8, "m/s"),
              "8 m/s",
              ["$v = s'(t) = 2t + 2$", "At $t = 3$: $v = 8$ m/s"],
            ),
            q1(
              "m11b-dapp-17",
              "standard",
              "The equation of the tangent to $y = x^3$ at $(1, 1)$ is:",
              mcq(["$y = x$", "$y = 3x - 2$", "$y = 3x + 2$", "$y = x^3$"], 1),
              "$y = 3x - 2$",
              [
                "$\\frac{dy}{dx} = 3x^2 = 3$ at $x = 1$",
                "$y - 1 = 3(x - 1)$ gives $y = 3x - 2$",
              ],
            ),
            q1(
              "m11b-dapp-18",
              "standard",
              "The minimum value of $f(x) = x^2 + 4x + 5$ is:",
              num(1),
              "1",
              ["Vertex at $x = -\\frac{4}{2} = -2$", "$f(-2) = 4 - 8 + 5 = 1$"],
            ),
            q1(
              "m11b-dapp-19",
              "standard",
              "For $f(x) = x^3$, the point where $f''(x) = 0$ is:",
              mcq(
                ["$(0, 0)$", "$(1, 1)$", "$(3, 27)$", "There is no such point"],
                0,
              ),
              "$(0, 0)$",
              [
                "$f''(x) = 6x = 0$ when $x = 0$",
                "$f(0) = 0$, so the point is $(0,0)$ — a point of inflection",
              ],
            ),
            q1(
              "m11b-dapp-20",
              "standard",
              "The gradient of the tangent to $y = 3x^2 - 2x$ at $x = 2$ is:",
              num(10),
              "10",
              ["$\\frac{dy}{dx} = 6x - 2$", "At $x = 2$: $12 - 2 = 10$"],
            ),
            bq({
              key: "m11b-dapp-21",
              difficulty: "advanced",
              prompt:
                "Find the stationary points of $f(x) = x^3 - 3x^2 + 4$ and state their nature.",
              answer: text([
                "x = 0 maximum, x = 2 minimum",
                "maximum at x=0 and minimum at x=2",
              ]),
              finalAnswer: "Maximum at $x = 0$, minimum at $x = 2$",
              steps: [
                [
                  "$f'(x) = 3x^2 - 6x = 3x(x - 2) = 0$ gives $x = 0$ and $x = 2$",
                  "Locate stationary points.",
                  "M1",
                ],
                [
                  "$f''(x) = 6x - 6$; $f''(0) = -6 < 0$ maximum, $f''(2) = 6 > 0$ minimum",
                  "Classify using the second derivative test.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11b-dapp-22",
              difficulty: "advanced",
              prompt:
                "Find the equations of the tangent and the normal to $y = x^3 - 3x$ at the point where $x = 1$.",
              answer: text(["tangent y = -2, normal x = 1", "y=-2 and x=1"]),
              finalAnswer: "Tangent: $y = -2$; normal: $x = 1$",
              steps: [
                [
                  "At $x = 1$: $y = 1 - 3 = -2$ and $f'(1) = 3 - 3 = 0$, so the tangent is horizontal: $y = -2$",
                  "Evaluate the function and derivative at $x = 1$.",
                  "M1",
                ],
                [
                  "The normal is perpendicular to a horizontal tangent, so it is vertical through $(1, -2)$: $x = 1$",
                  "A vertical line has undefined gradient; it is perpendicular to $y = -2$.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-dapp-23",
              "advanced",
              "The maximum value of $f(x) = x^3 - 12x + 1$ on the interval $-3 \\leq x \\leq 3$ is:",
              num(17),
              "17",
              [
                "Stationary points: $f'(x) = 3x^2 - 12 = 0$ gives $x = \\pm 2$",
                "$f(-2) = -8 + 24 + 1 = 17$; check endpoints $f(-3) = 10$, $f(3) = -8$; maximum is $17$",
              ],
            ),
            q1(
              "m11b-dapp-24",
              "advanced",
              "The curve $y = x^2 - 2x + 3$ has a tangent parallel to the line $y = 3x - 1$. The $x$-coordinate of the point of contact is:",
              num(2.5),
              "2.5",
              [
                "Parallel lines have equal gradients: $2x - 2 = 3$",
                "$x = \\frac{5}{2} = 2.5$",
              ],
            ),
            bq({
              key: "m11b-dapp-25",
              difficulty: "advanced",
              prompt:
                "The curve $y = x^3 + px + q$ has a stationary point at $x = 2$ and passes through $(0, 5)$. Find $p$ and $q$.",
              answer: text(["p = -12, q = 5", "p=-12 and q=5"]),
              finalAnswer: "$p = -12$, $q = 5$",
              steps: [
                [
                  "$\\frac{dy}{dx} = 3x^2 + p$; stationary at $x = 2$: $12 + p = 0$ so $p = -12$",
                  "Use $f'(2) = 0$ to find $p$.",
                  "M1",
                ],
                [
                  "At $(0,5)$: $y = 0 + 0 + q = 5$, so $q = 5$",
                  "Substitute the point into the curve.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "integration-and-differential-equations",
          title: "Integration and simple differential equations",
          summary:
            "Evaluate indefinite and definite integrals, find areas under curves, and solve basic differential equations.",
          lesson: {
            objectives: [
              "Integrate polynomial functions using the reverse power rule",
              "Evaluate definite integrals and interpret them as areas",
              "Solve simple differential equations by integration",
            ],
            explanation: [
              "Integration reverses differentiation. The reverse power rule states that $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ for $n \\neq -1$, where $C$ is the constant of integration — needed because the derivative of a constant is zero. For example $\\int 3x^2\\,dx = x^3 + C$.",
              "A definite integral $\\int_a^b f(x)\\,dx$ is evaluated as $F(b) - F(a)$ where $F$ is any antiderivative of $f$; the constant cancels. When $f(x) \\geq 0$ on $[a,b]$, the definite integral gives the area between the curve and the $x$-axis.",
              "A differential equation relates a function to its derivatives, e.g. $\\frac{dy}{dx} = 2x + 1$. Integrating both sides gives $y = x^2 + x + C$; an initial condition such as $y(0) = 3$ fixes the value of $C$. This models situations where a rate of change is known and we want the accumulated quantity.",
            ],
            keyFacts: [
              {
                title: "Reverse power rule",
                statement:
                  "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$, $n \\neq -1$.",
              },
              {
                title: "Definite integral",
                statement: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
              },
              {
                title: "Area",
                statement:
                  "For $f(x) \\geq 0$, $\\int_a^b f(x)\\,dx$ is the area under the curve.",
              },
              {
                title: "Differential equation",
                statement:
                  "Integrate $dy/dx$ to recover $y$, then use an initial condition for $C$.",
              },
            ],
            workedExample: {
              problem: "Evaluate $\\int_0^2 (2x + 1)\\,dx$.",
              steps: [
                "Antiderivative: $x^2 + x$",
                "$[x^2 + x]_0^2 = (4 + 2) - (0 + 0) = 6$",
              ],
              answer: "6 square units",
            },
            commonMistakes: [
              "Forgetting the constant of integration $+C$ in indefinite integrals",
              "Adding 1 to the power instead of the correct new power for integration",
              "Subtracting the limits in the wrong order",
              "Forgetting to divide by the new power",
            ],
            realLifeLink:
              "If a company's rate of profit is known, integrating it over time gives total profit; if velocity is known, integrating gives displacement — integration recovers totals from rates.",
          },
          principles: [
            {
              kind: "formula",
              title: "Indefinite integral",
              statement:
                "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ for $n \\neq -1$.",
            },
            {
              kind: "formula",
              title: "Definite integral",
              statement: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
            },
            {
              kind: "principle",
              title: "Area interpretation",
              statement:
                "The definite integral of a non-negative function gives the area under its curve.",
            },
            {
              kind: "definition",
              title: "Differential equation",
              statement:
                "An equation involving a function and its derivative, solved by integration.",
            },
          ],
          questions: [
            q1(
              "m11b-int-01",
              "foundation",
              "$\\int 3x^2\\,dx = $",
              mcq(
                ["$x^3 + C$", "$3x^3 + C$", "$6x + C$", "$\\frac{x^3}{3} + C$"],
                0,
              ),
              "$x^3 + C$",
              [
                "Raise the power by 1 and divide by the new power",
                "$\\frac{3x^3}{3} = x^3$",
              ],
            ),
            q1(
              "m11b-int-02",
              "foundation",
              "$\\int 4\\,dx = $",
              mcq(
                ["$4x + C$", "$4 + C$", "$\\frac{x^2}{2} + C$", "$x^4 + C$"],
                0,
              ),
              "$4x + C$",
              [
                "Integral of a constant $k$ is $kx + C$",
                "$\\int 4\\,dx = 4x + C$",
              ],
            ),
            q1(
              "m11b-int-03",
              "foundation",
              "$\\int 2x\\,dx = $",
              mcq(
                ["$x^2 + C$", "$2x^2 + C$", "$x + C$", "$\\frac{x^2}{2} + C$"],
                0,
              ),
              "$x^2 + C$",
              ["$\\frac{2x^2}{2} = x^2$", "Plus the constant of integration"],
            ),
            q1(
              "m11b-int-04",
              "foundation",
              "$\\int (3x^2 + 2x)\\,dx = $",
              mcq(
                [
                  "$x^3 + x^2 + C$",
                  "$3x^3 + x^2 + C$",
                  "$x^3 + 2x^2 + C$",
                  "$x^3 + x + C$",
                ],
                0,
              ),
              "$x^3 + x^2 + C$",
              [
                "Integrate term by term",
                "$x^3 + \\frac{2x^2}{2} + C = x^3 + x^2 + C$",
              ],
            ),
            q1(
              "m11b-int-05",
              "foundation",
              "$\\int x^5\\,dx = $",
              mcq(
                [
                  "$x^6 + C$",
                  "$\\frac{x^6}{6} + C$",
                  "$5x^4 + C$",
                  "$\\frac{x^5}{5} + C$",
                ],
                1,
              ),
              "$\\frac{x^6}{6} + C$",
              ["New power is $5 + 1 = 6$", "Divide by the new power: $x^6/6$"],
            ),
            q1(
              "m11b-int-06",
              "foundation",
              "Evaluate $\\int_0^1 2x\\,dx$.",
              num(1),
              "1",
              ["Antiderivative $x^2$; $[x^2]_0^1 = 1 - 0$", "$= 1$"],
            ),
            q1(
              "m11b-int-07",
              "foundation",
              "Evaluate $\\int_1^2 3x^2\\,dx$.",
              num(7),
              "7",
              ["Antiderivative $x^3$; $2^3 - 1^3 = 8 - 1$", "$= 7$"],
            ),
            q1(
              "m11b-int-08",
              "foundation",
              "Why does an indefinite integral include $+C$?",
              mcq(
                [
                  "Because the integral could be negative",
                  "Because the derivative of a constant is zero, so many functions share the same derivative",
                  "Because integration always gives a range of answers",
                  "Because $C$ stands for the area",
                ],
                1,
              ),
              "Because the derivative of a constant is zero",
              [
                "$\\frac{d}{dx}(F(x) + C) = F'(x)$ for any constant $C$",
                "So the constant cannot be determined without more information",
              ],
            ),
            q1(
              "m11b-int-09",
              "foundation",
              "$\\int \\frac{1}{x}\\,dx = $ (for $x > 0$)",
              mcq(
                [
                  "$x + C$",
                  "$\\ln x + C$",
                  "$\\frac{1}{x^2} + C$",
                  "$-\\frac{1}{x} + C$",
                ],
                1,
              ),
              "$\\ln x + C$",
              [
                "The integral of $1/x$ is the natural logarithm",
                "Standard result: $\\int x^{-1}dx = \\ln|x| + C$",
              ],
            ),
            q1(
              "m11b-int-10",
              "foundation",
              "If $\\frac{dy}{dx} = 2x$, then $y = $",
              mcq(
                ["$x^2 + C$", "$2x^2 + C$", "$\\frac{x^2}{2} + C$", "$2 + C$"],
                0,
              ),
              "$x^2 + C$",
              ["Integrate both sides with respect to $x$", "$y = x^2 + C$"],
            ),
            q1(
              "m11b-int-11",
              "standard",
              "$\\int (2x - 3)\\,dx = $",
              mcq(
                [
                  "$x^2 - 3x + C$",
                  "$2x^2 - 3x + C$",
                  "$x^2 - 3 + C$",
                  "$\\frac{x^2}{2} - 3x + C$",
                ],
                0,
              ),
              "$x^2 - 3x + C$",
              ["Integrate term by term", "$x^2 - 3x + C$"],
            ),
            q1(
              "m11b-int-12",
              "standard",
              "Evaluate $\\int_0^2 (x^2 + 1)\\,dx$.",
              num(4.6667, "", 0.001),
              "$\\frac{14}{3}$ (about 4.67)",
              [
                "Antiderivative $\\frac{x^3}{3} + x$; at 2: $\\frac{8}{3} + 2 = \\frac{14}{3}$; at 0: 0",
                "$\\int_0^2 = \\frac{14}{3} \\approx 4.67$",
              ],
            ),
            q1(
              "m11b-int-13",
              "standard",
              "The area under the curve $y = 2x$ from $x = 0$ to $x = 3$ is:",
              num(9, "square units"),
              "9 square units",
              [
                "$\\int_0^3 2x\\,dx = [x^2]_0^3 = 9$",
                "For $y \\geq 0$ the integral gives the area",
              ],
            ),
            q1(
              "m11b-int-14",
              "standard",
              "$\\int x^3\\,dx = $",
              mcq(
                [
                  "$\\frac{x^4}{4} + C$",
                  "$x^4 + C$",
                  "$3x^2 + C$",
                  "$\\frac{x^3}{3} + C$",
                ],
                0,
              ),
              "$\\frac{x^4}{4} + C$",
              ["New power $3 + 1 = 4$; divide by 4", "$\\frac{x^4}{4} + C$"],
            ),
            q1(
              "m11b-int-15",
              "standard",
              "Given $\\frac{dy}{dx} = 6x^2 - 4x + 1$ and $y(0) = 5$, find $y$ when $x = 1$.",
              num(6),
              "6",
              [
                "$y = 2x^3 - 2x^2 + x + C$ with $C = 5$ from $y(0) = 5$",
                "At $x = 1$: $y = 2 - 2 + 1 + 5 = 6$",
              ],
            ),
            q1(
              "m11b-int-16",
              "standard",
              "$\\int (x^2 - 2x + 1)\\,dx = $",
              mcq(
                [
                  "$\\frac{x^3}{3} - x^2 + x + C$",
                  "$\\frac{x^3}{3} - 2x + C$",
                  "$x^3 - x^2 + x + C$",
                  "$\\frac{x^3}{3} - x^2 + 1 + C$",
                ],
                0,
              ),
              "$\\frac{x^3}{3} - x^2 + x + C$",
              [
                "Integrate each term: $x^3/3$, $-x^2$, $+x$",
                "Constant term integrates to $x$",
              ],
            ),
            q1(
              "m11b-int-17",
              "standard",
              "Evaluate $\\int_{-1}^{1} 3x^2\\,dx$.",
              num(2),
              "2",
              ["Antiderivative $x^3$; $1^3 - (-1)^3 = 1 - (-1) = 2$", "$= 2$"],
            ),
            q1(
              "m11b-int-18",
              "standard",
              "$\\int (4x^3 - 6x)\\,dx = $",
              mcq(
                [
                  "$x^4 - 3x^2 + C$",
                  "$4x^4 - 6x^2 + C$",
                  "$x^4 - 6x^2 + C$",
                  "$12x^2 - 6 + C$",
                ],
                0,
              ),
              "$x^4 - 3x^2 + C$",
              [
                "$\\frac{4x^4}{4} = x^4$ and $\\frac{-6x^2}{2} = -3x^2$",
                "Add $+C$",
              ],
            ),
            q1(
              "m11b-int-19",
              "standard",
              "A body moves with velocity $v(t) = 2t + 1$ m/s. Its displacement from $t = 0$ to $t = 4$ seconds is:",
              num(20, "m"),
              "20 m",
              [
                "Displacement $= \\int_0^4 (2t+1)dt = [t^2 + t]_0^4$",
                "$= (16 + 4) - 0 = 20$ m",
              ],
            ),
            q1(
              "m11b-int-20",
              "standard",
              "$\\int_0^3 x^2\\,dx = $",
              num(9),
              "9",
              ["Antiderivative $\\frac{x^3}{3}$; $\\frac{27}{3} - 0$", "$= 9$"],
            ),
            bq({
              key: "m11b-int-21",
              difficulty: "advanced",
              prompt:
                "Find $y$ given that $\\frac{dy}{dx} = 3x^2 + 2$ and the curve passes through $(1, 4)$.",
              answer: text(["y = x^3 + 2x + 1", "y=x^3+2x+1"]),
              finalAnswer: "$y = x^3 + 2x + 1$",
              steps: [
                [
                  "$y = x^3 + 2x + C$",
                  "Integrate $dy/dx$ with respect to $x$.",
                  "M1",
                ],
                [
                  "At $(1,4)$: $4 = 1 + 2 + C$, so $C = 1$; hence $y = x^3 + 2x + 1$",
                  "Use the point to find the constant.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11b-int-22",
              difficulty: "advanced",
              prompt:
                "Find the area enclosed between the curve $y = x^2$ and the $x$-axis from $x = 0$ to $x = 2$.",
              answer: num(2.6667, "square units", 0.001),
              finalAnswer: "$\\frac{8}{3}$ square units (about 2.67)",
              steps: [
                [
                  "Since $y = x^2 \\geq 0$ on $[0,2]$, area $= \\int_0^2 x^2\\,dx$",
                  "Set up the definite integral for the area.",
                  "M1",
                ],
                [
                  "$= \\left[\\frac{x^3}{3}\\right]_0^2 = \\frac{8}{3} - 0 = \\frac{8}{3}$",
                  "Evaluate using the limits.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-int-23",
              "advanced",
              "$\\int (x + 1)^2\\,dx = $ (expand first)",
              mcq(
                [
                  "$\\frac{x^3}{3} + x^2 + x + C$",
                  "$\\frac{(x+1)^3}{3} + C$",
                  "$x^2 + 2x + 1 + C$",
                  "$\\frac{x^3}{3} + x^2 + x^2 + C$",
                ],
                0,
              ),
              "$\\frac{x^3}{3} + x^2 + x + C$",
              [
                "$(x+1)^2 = x^2 + 2x + 1$",
                "Integrate: $\\frac{x^3}{3} + x^2 + x + C$",
              ],
            ),
            bq({
              key: "m11b-int-24",
              difficulty: "advanced",
              prompt:
                "Find the area enclosed between the curve $y = x^2 - 4$ and the $x$-axis.",
              answer: num(10.6667, "square units", 0.001),
              finalAnswer: "$\\frac{32}{3}$ square units (about 10.67)",
              steps: [
                [
                  "Curve meets $x$-axis where $x^2 - 4 = 0$, i.e. $x = \\pm 2$; the curve is below the axis on $(-2, 2)$",
                  "Find the limits and note the curve is negative between them.",
                  "M1",
                ],
                [
                  "Area $= \\int_{-2}^{2} (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^{2} = \\frac{16}{3} + \\frac{16}{3} = \\frac{32}{3}$",
                  "Integrate $4 - x^2$ (the positive distance) between the limits.",
                  "A1",
                ],
              ],
            }),
            bq({
              key: "m11b-int-25",
              difficulty: "advanced",
              prompt:
                "Given $\\frac{d^2y}{dx^2} = 6x$, $\\frac{dy}{dx} = 4$ when $x = 1$, and $y = 2$ when $x = 0$, find $y$ in terms of $x$.",
              answer: text(["y = x^3 + x + 2", "y=x^3+x+2"]),
              finalAnswer: "$y = x^3 + x + 2$",
              steps: [
                [
                  "Integrate once: $\\frac{dy}{dx} = 3x^2 + C_1$; at $x=1$: $3 + C_1 = 4$ so $C_1 = 1$, giving $\\frac{dy}{dx} = 3x^2 + 1$",
                  "Integrate the second derivative and apply the gradient condition.",
                  "M1",
                ],
                [
                  "Integrate again: $y = x^3 + x + C_2$; at $(0,2)$: $C_2 = 2$, so $y = x^3 + x + 2$",
                  "Apply the point condition to fix the second constant.",
                  "A1",
                ],
              ],
            }),
          ],
        }),
      ],
    },
    /* ================================================================== */
    {
      slug: "statistics-advanced",
      title: "Advanced Statistics",
      description:
        "Handle grouped data, cumulative frequency and ogives, and measure spread using quartiles, variance and standard deviation.",
      concepts: [
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "grouped-data-and-ogives",
          title: "Grouped data and ogives",
          summary:
            "Organise data into classes, compute cumulative frequency, estimate median and quartiles from ogives, and estimate the mean of grouped data.",
          lesson: {
            objectives: [
              "Construct and interpret grouped frequency tables",
              "Draw and read cumulative frequency curves (ogives)",
              "Estimate mean, median and quartiles from grouped data",
            ],
            explanation: [
              "When data has many values it is grouped into classes such as $0 \\leq x < 10$, $10 \\leq x < 20$. The class midpoint is $\\frac{\\text{lower} + \\text{upper}}{2}$ and the class width is upper minus lower boundary. The modal class is the class with the highest frequency.",
              "Cumulative frequency is the running total of frequencies up to each class upper boundary. An ogive plots cumulative frequency against upper class boundary; it is a smooth S-shaped curve used to estimate the median (at half the total frequency), the lower quartile (at one quarter) and the upper quartile (at three quarters).",
              "For grouped data the estimated mean is $\\bar{x} = \\frac{\\sum fx}{\\sum f}$ where $f$ is the class frequency and $x$ the class midpoint. Because individual values are lost, all estimates from grouped data are approximate.",
            ],
            keyFacts: [
              {
                title: "Class midpoint",
                statement:
                  "$\\frac{\\text{lower boundary} + \\text{upper boundary}}{2}$.",
              },
              {
                title: "Cumulative frequency",
                statement:
                  "Running total of frequencies at each upper class boundary.",
              },
              {
                title: "Ogive",
                statement:
                  "Graph of cumulative frequency vs upper class boundary.",
              },
              {
                title: "Estimated mean",
                statement:
                  "$\\bar{x} = \\frac{\\sum fx}{\\sum f}$ using class midpoints.",
              },
            ],
            workedExample: {
              problem:
                "Classes $0$–$10$, $10$–$20$, $20$–$30$ have frequencies $5$, $8$, $7$. Estimate the mean.",
              steps: [
                "Midpoints: $5$, $15$, $25$; $\\sum fx = 5(5) + 8(15) + 7(25) = 25 + 120 + 175 = 320$",
                "$\\sum f = 20$; $\\bar{x} = \\frac{320}{20} = 16$",
              ],
              answer: "Estimated mean $= 16$",
            },
            commonMistakes: [
              "Using class boundaries instead of midpoints in the mean formula",
              "Reading the median at the wrong cumulative frequency",
              "Joining the ogive points with straight lines instead of a smooth curve",
              "Forgetting that grouped-data answers are estimates",
            ],
            realLifeLink:
              "Exam boards publish grouped mark distributions; ogives let candidates estimate their percentile, and schools estimate average performance without handling every raw score.",
          },
          principles: [
            {
              kind: "definition",
              title: "Class midpoint",
              statement: "Average of the lower and upper class boundaries.",
            },
            {
              kind: "definition",
              title: "Cumulative frequency",
              statement:
                "Running total of frequencies up to each class boundary.",
            },
            {
              kind: "formula",
              title: "Estimated mean",
              statement: "$\\bar{x} = \\frac{\\sum fx}{\\sum f}$.",
            },
            {
              kind: "principle",
              title: "Ogive readings",
              statement:
                "Median at $\\frac{1}{2}\\sum f$, quartiles at $\\frac{1}{4}$ and $\\frac{3}{4}\\sum f$.",
            },
          ],
          questions: [
            q1(
              "m11b-grp-01",
              "foundation",
              "The midpoint of the class $20 \\leq x < 30$ is:",
              num(25),
              "25",
              ["$\\frac{20 + 30}{2} = 25$", "Average the boundaries"],
            ),
            q1(
              "m11b-grp-02",
              "foundation",
              "The class width of the class $30 \\leq x < 40$ is:",
              num(10),
              "10",
              ["$40 - 30 = 10$", "Subtract the lower boundary from the upper"],
            ),
            q1(
              "m11b-grp-03",
              "foundation",
              "The upper class boundary of the class $20 \\leq x < 30$ is:",
              num(30),
              "30",
              [
                "The upper boundary is where the next class begins",
                "Classes are continuous: 20–30 then 30–40",
              ],
            ),
            q1(
              "m11b-grp-04",
              "foundation",
              "Cumulative frequency means:",
              mcq(
                [
                  "The frequency of each class",
                  "The running total of frequencies up to each class boundary",
                  "The highest frequency in the table",
                  "The difference between the largest and smallest values",
                ],
                1,
              ),
              "The running total of frequencies up to each class boundary",
              [
                "It accumulates: add each frequency to the previous total",
                "Last cumulative frequency equals total frequency",
              ],
            ),
            q1(
              "m11b-grp-05",
              "foundation",
              "A grouped table has class frequencies $4$, $7$, $5$, $9$. The total frequency is:",
              num(25),
              "25",
              ["$4 + 7 + 5 + 9 = 25$", "Sum all class frequencies"],
            ),
            q1(
              "m11b-grp-06",
              "foundation",
              "The modal class of a grouped frequency table is the class with:",
              mcq(
                [
                  "The largest class width",
                  "The highest frequency",
                  "The largest midpoint",
                  "The highest cumulative frequency",
                ],
                1,
              ),
              "The highest frequency",
              [
                "Mode relates to frequency",
                "Modal class = most frequent class",
              ],
            ),
            q1(
              "m11b-grp-07",
              "foundation",
              "An ogive is a graph of:",
              mcq(
                [
                  "Frequency against class midpoint",
                  "Cumulative frequency against upper class boundary",
                  "Class width against frequency",
                  "Mean against median",
                ],
                1,
              ),
              "Cumulative frequency against upper class boundary",
              [
                "Cumulative frequency accumulates",
                "It is always plotted against upper class boundaries",
              ],
            ),
            q1(
              "m11b-grp-08",
              "foundation",
              "On an ogive, the median is estimated at a cumulative frequency equal to:",
              mcq(
                [
                  "The total frequency",
                  "Half the total frequency",
                  "One quarter of the total frequency",
                  "Three quarters of the total frequency",
                ],
                1,
              ),
              "Half the total frequency",
              [
                "Median splits the data in half",
                "Read across at $\\frac{1}{2}\\sum f$ then down to the axis",
              ],
            ),
            q1(
              "m11b-grp-09",
              "foundation",
              "On an ogive, the lower quartile is read at cumulative frequency equal to:",
              mcq(
                [
                  "$\\frac{1}{2}\\sum f$",
                  "$\\frac{1}{4}\\sum f$",
                  "$\\frac{3}{4}\\sum f$",
                  "$\\sum f$",
                ],
                1,
              ),
              "$\\frac{1}{4}\\sum f$",
              [
                "Q1 marks the first quarter of the data",
                "Read at 25% of total cumulative frequency",
              ],
            ),
            q1(
              "m11b-grp-10",
              "foundation",
              "For grouped data the estimated mean is calculated as:",
              mcq(
                [
                  "$\\frac{\\sum f}{\\sum fx}$",
                  "$\\frac{\\sum fx}{\\sum f}$",
                  "$\\sum f \\times \\sum x$",
                  "$\\frac{\\sum x}{\\text{number of classes}}$",
                ],
                1,
              ),
              "$\\frac{\\sum fx}{\\sum f}$",
              [
                "Multiply each midpoint by its frequency and sum",
                "Divide by total frequency",
              ],
            ),
            q1(
              "m11b-grp-11",
              "standard",
              "Classes $0$–$10$, $10$–$20$, $20$–$30$ have frequencies $5$, $8$, $7$. Estimate the mean.",
              num(16),
              "16",
              [
                "Midpoints $5, 15, 25$; $\\sum fx = 25 + 120 + 175 = 320$; $\\sum f = 20$",
                "$\\bar{x} = 320/20 = 16$",
              ],
            ),
            q1(
              "m11b-grp-12",
              "standard",
              "A table has classes $0$–$10$, $10$–$20$, $20$–$30$ with cumulative frequencies $5$, $13$, $20$. The median lies in which class?",
              mcq(
                ["$0$–$10$", "$10$–$20$", "$20$–$30$", "Cannot be determined"],
                1,
              ),
              "$10$–$20$",
              [
                "Half of $20$ is $10$; cumulative frequency reaches $10$ within the class $10$–$20$",
                "Median class is where cumulative frequency crosses $\\frac{1}{2}\\sum f$",
              ],
            ),
            q1(
              "m11b-grp-13",
              "standard",
              "On an ogive, cumulative frequencies at boundaries $10$, $20$, $30$ are $4$, $12$, $20$. Estimate the median.",
              num(17.5),
              "17.5",
              [
                "Half of $20$ is $10$; this lies between cf $4$ (at boundary 10) and cf $12$ (at boundary 20)",
                "Median $= 10 + \\frac{10 - 4}{12 - 4} \\times 10 = 10 + 7.5 = 17.5$",
              ],
            ),
            q1(
              "m11b-grp-14",
              "standard",
              "In a histogram of grouped data with equal class widths, the height of each bar represents:",
              mcq(
                [
                  "The class midpoint",
                  "The frequency",
                  "The cumulative frequency",
                  "The class width",
                ],
                1,
              ),
              "The frequency",
              [
                "With equal widths, frequency density is proportional to frequency",
                "Bar height shows how many observations are in the class",
              ],
            ),
            q1(
              "m11b-grp-15",
              "standard",
              "Classes $5$–$15$, $15$–$25$, $25$–$35$ have frequencies $3$, $9$, $6$. The modal class is:",
              mcq(
                ["$5$–$15$", "$15$–$25$", "$25$–$35$", "All classes equally"],
                1,
              ),
              "$15$–$25$",
              [
                "Modal class has the highest frequency",
                "Frequency 9 is the largest",
              ],
            ),
            q1(
              "m11b-grp-16",
              "standard",
              "For the classes $0$–$10$ and $10$–$20$ with frequencies $6$ and $14$, the cumulative frequency at the boundary $20$ is:",
              num(20),
              "20",
              [
                "Cumulative frequency = $6 + 14$",
                "$= 20$, the total frequency",
              ],
            ),
            q1(
              "m11b-grp-17",
              "standard",
              "Why are statistics estimated from grouped data only approximate?",
              mcq(
                [
                  "Because the classes overlap",
                  "Because individual values within each class are unknown",
                  "Because frequencies are always rounded",
                  "Because the ogive is curved",
                ],
                1,
              ),
              "Because individual values within each class are unknown",
              [
                "Grouping loses the exact data",
                "We assume values sit at midpoints for estimates",
              ],
            ),
            q1(
              "m11b-grp-18",
              "standard",
              "The estimated mean formula $\\bar{x} = \\frac{\\sum fx}{\\sum f}$ uses:",
              mcq(
                [
                  "Class boundaries as $x$",
                  "Class midpoints as $x$ and class frequencies as $f$",
                  "Cumulative frequencies as $x$",
                  "Class widths as $x$",
                ],
                1,
              ),
              "Class midpoints as $x$ and class frequencies as $f$",
              [
                "Midpoints represent each class",
                "$f$ weights each midpoint by how often it occurs",
              ],
            ),
            q1(
              "m11b-grp-19",
              "standard",
              "A class is written $30 \\leq x < 40$. Its lower class boundary is:",
              num(30),
              "30",
              ["The lower boundary is the start of the class", "$30 \\leq x$"],
            ),
            q1(
              "m11b-grp-20",
              "standard",
              "Classes $0$–$10$, $10$–$20$, $20$–$30$ have frequencies $2$, $6$, $12$. Estimate the mean.",
              num(20),
              "20",
              [
                "Midpoints $5, 15, 25$; $\\sum fx = 10 + 90 + 300 = 400$; $\\sum f = 20$",
                "$\\bar{x} = 400/20 = 20$",
              ],
            ),
            bq({
              key: "m11b-grp-21",
              difficulty: "advanced",
              prompt:
                "On an ogive the cumulative frequencies at boundaries $10$, $20$, $30$, $40$ are $5$, $15$, $24$, $30$. Estimate the median and the interquartile range.",
              answer: text([
                "median 20, IQR about 15.8",
                "median=20, IQR≈15.8",
              ]),
              finalAnswer: "Median $= 20$; IQR $\\approx 15.8$",
              steps: [
                [
                  "Half of 30 is 15; cumulative frequency 15 occurs exactly at boundary 20, so the median is 20",
                  "Read the median at $\\frac{1}{2}\\times 30 = 15$ on the ogive.",
                  "M1",
                ],
                [
                  "Q1 at $\\frac{1}{4}\\times 30 = 7.5$: between cf 5 (at 10) and cf 15 (at 20), $10 + \\frac{2.5}{10}\\times 10 = 12.5$; Q3 at $22.5$: between cf 15 (at 20) and cf 24 (at 30), $20 + \\frac{7.5}{9}\\times 10 \\approx 28.3$; IQR $\\approx 28.3 - 12.5 \\approx 15.8$",
                  "Interpolate Q1 and Q3 then subtract.",
                  "A1",
                ],
              ],
              notes: [
                "Accept answers within rounding; interpolation may vary slightly by method.",
              ],
            }),
            q1(
              "m11b-grp-22",
              "advanced",
              "Which statement about grouped data is TRUE?",
              mcq(
                [
                  "The mean can be found exactly",
                  "All statistics from grouped data are estimates because exact values are lost",
                  "The ogive must be a straight line",
                  "Class midpoints are always whole numbers",
                ],
                1,
              ),
              "All statistics from grouped data are estimates",
              [
                "Grouping replaces individual values with class representatives",
                "Hence mean, median and quartiles are approximate",
              ],
            ),
            q1(
              "m11b-grp-23",
              "advanced",
              "How does a histogram differ from a bar graph for grouped data?",
              mcq(
                [
                  "A histogram has gaps between bars; a bar graph does not",
                  "A histogram has bars touching with area representing frequency; a bar graph has separated bars for categories",
                  "They are identical",
                  "A histogram uses cumulative frequency",
                ],
                1,
              ),
              "Bars touch and area represents frequency",
              [
                "Grouped numerical data is continuous",
                "Bars touch because classes are adjacent intervals",
              ],
            ),
            bq({
              key: "m11b-grp-24",
              difficulty: "advanced",
              prompt:
                "Classes $0$–$10$, $10$–$20$, $20$–$30$, $30$–$40$ have frequencies $4$, $10$, $14$, $12$. Find the modal class and estimate the mean.",
              answer: text(["modal class 20-30, mean 23.5", "20-30 and 23.5"]),
              finalAnswer: "Modal class $20$–$30$; estimated mean $= 23.5$",
              steps: [
                [
                  "Modal class is $20$–$30$ with frequency 14, the largest",
                  "Identify the class with maximum frequency.",
                  "M1",
                ],
                [
                  "Midpoints $5,15,25,35$; $\\sum fx = 20 + 150 + 350 + 420 = 940$; $\\sum f = 40$; $\\bar{x} = 940/40 = 23.5$",
                  "Apply $\\bar{x} = \\sum fx / \\sum f$.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-grp-25",
              "advanced",
              "A grouped table has classes $0$–$10$ (frequency 8) and $10$–$20$ (frequency $x$). If the estimated mean is 12.5, find $x$.",
              num(24),
              "24",
              [
                "$\\frac{8(5) + 15x}{8 + x} = 12.5$",
                "$40 + 15x = 100 + 12.5x$, so $2.5x = 60$ and $x = 24$",
              ],
            ),
          ],
        }),
        /* -------------------------------------------------------------- */
        makeConcept({
          slug: "measures-of-dispersion",
          title: "Measures of dispersion",
          summary:
            "Measure spread of data using range, quartiles, interquartile range, variance and standard deviation, and interpret them.",
          lesson: {
            objectives: [
              "Calculate range, quartiles and interquartile range",
              "Calculate variance and standard deviation",
              "Interpret measures of dispersion and compare data sets",
            ],
            explanation: [
              "Dispersion measures how spread out data values are. The range is maximum minus minimum and is very sensitive to outliers. The quartiles divide ordered data into four equal parts: Q1 (lower quartile), Q2 (median) and Q3 (upper quartile). The interquartile range $\\text{IQR} = Q_3 - Q_1$ measures the spread of the middle 50% and is less affected by extreme values.",
              "Variance is the mean of the squared deviations from the mean: $\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n}$. Squaring removes negative signs but also makes the units squared, so we take the square root to get the standard deviation $\\sigma$, which is in the same units as the data. A larger standard deviation means more spread.",
              "The five-number summary (minimum, Q1, median, Q3, maximum) is shown in a box plot. Comparing two data sets: the one with the smaller standard deviation or IQR is more consistent; the one with the larger range may just contain an outlier.",
            ],
            keyFacts: [
              {
                title: "Range",
                statement: "Maximum value minus minimum value.",
              },
              {
                title: "IQR",
                statement:
                  "$Q_3 - Q_1$: spread of the middle half of the data.",
              },
              {
                title: "Variance",
                statement: "$\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n}$.",
              },
              {
                title: "Standard deviation",
                statement:
                  "$\\sigma = \\sqrt{\\text{variance}}$; larger means more spread.",
              },
            ],
            workedExample: {
              problem:
                "Find the range, IQR and standard deviation of $2, 4, 6, 8, 10$.",
              steps: [
                "Range $= 10 - 2 = 8$; median $= 6$; Q1 $= 3$, Q3 $= 9$; IQR $= 6$",
                "Mean $= 6$; $\\sigma^2 = \\frac{16 + 4 + 0 + 4 + 16}{5} = 8$; $\\sigma = \\sqrt{8} \\approx 2.83$",
              ],
              answer: "Range 8, IQR 6, SD $\\approx 2.83$",
            },
            commonMistakes: [
              "Forgetting to square deviations before averaging in variance",
              "Using $n - 1$ instead of $n$ when the question specifies population data",
              "Confusing Q1 with the median",
              "Comparing means instead of dispersion when judging consistency",
            ],
            realLifeLink:
              "A farmer comparing two maize varieties uses standard deviation to see which gives more reliable yields; examiners use IQR to describe the middle half of scores.",
            diagrams: [dispersionTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Range",
              statement: "Maximum minus minimum value.",
            },
            {
              kind: "formula",
              title: "IQR",
              statement: "$\\text{IQR} = Q_3 - Q_1$.",
            },
            {
              kind: "formula",
              title: "Variance",
              statement: "$\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n}$.",
            },
            {
              kind: "property",
              title: "Interpretation",
              statement:
                "Larger standard deviation or IQR means greater spread.",
            },
          ],
          questions: [
            q1(
              "m11b-disp-01",
              "foundation",
              "Find the range of the data $3, 7, 2, 9, 5$.",
              num(7),
              "7",
              ["Maximum 9, minimum 2", "Range $= 9 - 2 = 7$"],
            ),
            q1(
              "m11b-disp-02",
              "foundation",
              "The range of a data set is:",
              mcq(
                [
                  "The middle value",
                  "Maximum minus minimum",
                  "The sum of all values",
                  "The most frequent value",
                ],
                1,
              ),
              "Maximum minus minimum",
              [
                "Range measures spread from lowest to highest",
                "It uses only two values",
              ],
            ),
            q1(
              "m11b-disp-03",
              "foundation",
              "The median of $4, 8, 2, 6, 10$ is:",
              num(6),
              "6",
              ["Ordered: $2, 4, 6, 8, 10$", "Middle (3rd) value is 6"],
            ),
            q1(
              "m11b-disp-04",
              "foundation",
              "The second quartile $Q_2$ is the same as the:",
              mcq(["Mean", "Median", "Mode", "Range"], 1),
              "Median",
              [
                "Quartiles divide data into four parts",
                "The middle quartile boundary is the median",
              ],
            ),
            q1(
              "m11b-disp-05",
              "foundation",
              "The interquartile range is calculated as:",
              mcq(
                [
                  "$Q_1 - Q_3$",
                  "$Q_3 - Q_1$",
                  "$Q_2 - Q_1$",
                  "Maximum - minimum",
                ],
                1,
              ),
              "$Q_3 - Q_1$",
              [
                "IQR is the spread of the middle 50%",
                "Upper quartile minus lower quartile",
              ],
            ),
            q1(
              "m11b-disp-06",
              "foundation",
              "The lower quartile $Q_1$ is found at approximately what position in ordered data?",
              mcq(
                [
                  "The middle value",
                  "One quarter of the way through the data",
                  "Three quarters of the way through",
                  "The smallest value",
                ],
                1,
              ),
              "One quarter of the way through the data",
              [
                "Quartiles split data into four equal groups",
                "Q1 is the boundary of the first quarter",
              ],
            ),
            q1(
              "m11b-disp-07",
              "foundation",
              "The standard deviation of a data set measures:",
              mcq(
                [
                  "The average value",
                  "How spread out the values are",
                  "The most common value",
                  "The total of the values",
                ],
                1,
              ),
              "How spread out the values are",
              [
                "It is the square root of the mean squared deviation",
                "Bigger SD means more spread",
              ],
            ),
            q1(
              "m11b-disp-08",
              "foundation",
              "Between two data sets with the same mean, the one with the LARGER standard deviation is:",
              mcq(
                [
                  "More consistent",
                  "More spread out",
                  "More accurate",
                  "Larger in total",
                ],
                1,
              ),
              "More spread out",
              [
                "Standard deviation measures dispersion",
                "Larger SD = values farther from the mean",
              ],
            ),
            q1(
              "m11b-disp-09",
              "foundation",
              "The five-number summary consists of:",
              mcq(
                [
                  "Mean, median, mode, range, SD",
                  "Minimum, Q1, median, Q3, maximum",
                  "Q1, Q2, Q3, variance, range",
                  "Sum, mean, mode, median, range",
                ],
                1,
              ),
              "Minimum, Q1, median, Q3, maximum",
              [
                "These five values define a box plot",
                "They capture centre and spread",
              ],
            ),
            q1(
              "m11b-disp-10",
              "foundation",
              "The range of the data $5, 5, 5, 5, 5$ is:",
              num(0),
              "0",
              [
                "Maximum = minimum = 5",
                "Range $= 5 - 5 = 0$; no spread at all",
              ],
            ),
            q1(
              "m11b-disp-11",
              "standard",
              "For the data $2, 4, 6, 8, 10$, the interquartile range is:",
              num(6),
              "6",
              [
                "Q1 = 3, Q3 = 9 (averages of the lower/upper pairs)",
                "IQR $= 9 - 3 = 6$",
              ],
            ),
            q1(
              "m11b-disp-12",
              "standard",
              "For the data $2, 4, 6, 8, 10$ (mean 6), the variance is:",
              num(8),
              "8",
              [
                "Squared deviations: $16, 4, 0, 4, 16$; sum $= 40$",
                "$\\sigma^2 = 40/5 = 8$",
              ],
            ),
            q1(
              "m11b-disp-13",
              "standard",
              "For the data $2, 4, 6, 8, 10$, the standard deviation is approximately:",
              num(2.83, "", 0.01),
              "2.83",
              ["$\\sigma = \\sqrt{8}$", "$\\approx 2.83$"],
            ),
            q1(
              "m11b-disp-14",
              "standard",
              "A data set has values $10, 11, 12, 13, 40$. Compared with $10, 11, 12, 13, 14$, the first set has:",
              mcq(
                [
                  "The same range",
                  "A much larger range and standard deviation",
                  "A smaller standard deviation",
                  "The same mean and median",
                ],
                1,
              ),
              "A much larger range and standard deviation",
              ["The value 40 is an outlier", "It inflates both range and SD"],
            ),
            q1(
              "m11b-disp-15",
              "standard",
              "In a box plot, the box represents:",
              mcq(
                [
                  "The range from minimum to maximum",
                  "The interquartile range from Q1 to Q3",
                  "The mean to the median",
                  "All values above Q3",
                ],
                1,
              ),
              "The interquartile range from Q1 to Q3",
              ["The box spans Q1 to Q3", "Whiskers extend to min and max"],
            ),
            q1(
              "m11b-disp-16",
              "standard",
              "Two classes have the same mean test score. Class A has SD 4 and Class B has SD 12. Which statement is correct?",
              mcq(
                [
                  "Class A is more consistent",
                  "Class B is more consistent",
                  "Both are equally consistent",
                  "Class A scored higher on average",
                ],
                0,
              ),
              "Class A is more consistent",
              [
                "Smaller SD means scores cluster closer to the mean",
                "Class B has wider spread",
              ],
            ),
            q1(
              "m11b-disp-17",
              "standard",
              "For the data $1, 3, 5, 7, 9$, the value of Q3 is:",
              num(8),
              "8",
              [
                "Median is 5; upper half $7, 9$ gives Q3 = average $= 8$",
                "$Q_3 = 8$",
              ],
            ),
            q1(
              "m11b-disp-18",
              "standard",
              "The variance of the data $5, 5, 5, 5$ is:",
              num(0),
              "0",
              ["Mean is 5; every deviation is 0", "Variance $= 0/4 = 0$"],
            ),
            q1(
              "m11b-disp-19",
              "standard",
              "If every value in a data set is increased by 10, the standard deviation:",
              mcq(
                [
                  "Increases by 10",
                  "Stays the same",
                  "Decreases by 10",
                  "Doubles",
                ],
                1,
              ),
              "Stays the same",
              [
                "Adding a constant shifts all values equally",
                "Deviations from the mean are unchanged",
              ],
            ),
            q1(
              "m11b-disp-20",
              "standard",
              "If every value in a data set is multiplied by 3, the standard deviation is multiplied by:",
              num(3),
              "3",
              ["Scaling data by $k$ scales SD by $k$", "$3\\sigma$"],
            ),
            bq({
              key: "m11b-disp-21",
              difficulty: "advanced",
              prompt:
                "Data set P: $4, 6, 8, 10, 12$; data set Q: $4, 4, 8, 12, 12$. Both have mean 8. Compare their spreads using range and standard deviation.",
              answer: text([
                "P range 8 SD ~2.83; Q range 8 SD ~3.58 — Q more spread",
                "Q has larger SD",
              ]),
              finalAnswer:
                "Both have range 8, but Q has the larger standard deviation ($\\approx 3.58$ vs $\\approx 2.83$), so Q is more spread out.",
              steps: [
                [
                  "Range P $= 12 - 4 = 8$; range Q $= 12 - 4 = 8$ — equal ranges",
                  "Compute the range for both sets.",
                  "M1",
                ],
                [
                  "P: deviations $-4,-2,0,2,4$ → variance $= 40/5 = 8$, SD $= 2.83$; Q: deviations $-4,-4,0,4,4$ → variance $= 64/5 = 12.8$, SD $= 3.58$",
                  "Compute variance and SD for each set.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m11b-disp-22",
              "advanced",
              "Why is the interquartile range often preferred to the range when describing spread?",
              mcq(
                [
                  "It is easier to calculate",
                  "It is less affected by extreme values and outliers",
                  "It uses more data points",
                  "It is always smaller",
                ],
                1,
              ),
              "It is less affected by extreme values and outliers",
              [
                "IQR uses only the middle 50% of data",
                "The range depends entirely on the two extreme values",
              ],
            ),
            q1(
              "m11b-disp-23",
              "advanced",
              "The data $3, 5, 7, 9$ has mean 6. Its variance is:",
              num(5),
              "5",
              [
                "Deviations: $-3, -1, 1, 3$; squares: $9, 1, 1, 9$; sum $= 20$",
                "$\\sigma^2 = 20/4 = 5$",
              ],
            ),
            bq({
              key: "m11b-disp-24",
              difficulty: "advanced",
              prompt:
                "From an ogive, Q1 is estimated at 24, the median at 32 and Q3 at 44. Find the interquartile range.",
              answer: num(20),
              finalAnswer: "IQR $= 20$",
              steps: [
                ["IQR $= Q_3 - Q_1 = 44 - 24$", "Apply the IQR formula.", "M1"],
                ["$= 20$", "Subtract the quartiles.", "A1"],
              ],
            }),
            q1(
              "m11b-disp-25",
              "advanced",
              "A data set of five values has mean 10 and variance 4. If a sixth value of 20 is added, the mean becomes:",
              num(11.667, "", 0.01),
              "$\\frac{35}{3} \\approx 11.67$",
              [
                "Old total $= 5 \\times 10 = 50$; new total $= 50 + 20 = 70$",
                "New mean $= 70/6 \\approx 11.67$",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
