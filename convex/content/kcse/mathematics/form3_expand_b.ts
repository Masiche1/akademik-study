import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Mathematics expansion B.
 * Covers vectors in depth (magnitude, scalar product, position vectors,
 * section formula, collinearity), matrices and linear transformations,
 * statistics in depth (dispersion, correlation, regression, sampling),
 * probability in depth (conditional probability, Venn diagrams, binomial
 * introduction), mensuration of 3-D solids (frustum, spheres, composite
 * solids), deeper trigonometry (identities, compound angles, equations,
 * 3-D problems) and circle theorems in depth.
 * Question keys use the prefix kcmath3-b-. */

const vectorsDeep = makeConcept({
  slug: "vectors-magnitude-and-scalar-product",
  title: "Vectors: magnitude, scalar product and position vectors",
  summary:
    "Find magnitudes and unit vectors, use the scalar (dot) product for angles and perpendicularity, work with position vectors and the section formula, and prove collinearity.",
  lesson: {
    objectives: [
      "Find the magnitude and unit vector of a vector",
      "Use the scalar product to find angles and test perpendicularity",
      "Use position vectors and the section formula",
      "Prove points are collinear using vectors",
    ],
    explanation: [
      "A vector $\\vec{a} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ has magnitude $|\\vec{a}| = \\sqrt{x^2 + y^2}$ (or $\\sqrt{x^2+y^2+z^2}$ in three dimensions). The unit vector in its direction is $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$.",
      "The scalar (dot) product of $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} b_1 \\\\ b_2 \\end{pmatrix}$ is $\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2$. It also equals $|\\vec{a}||\\vec{b}|\\cos\\theta$, which gives the angle between the vectors. Two vectors are perpendicular exactly when their dot product is zero.",
      "The position vector of point $P$ relative to origin $O$ is $\\vec{OP}$. If $P$ divides $AB$ internally in the ratio $m:n$, then $\\vec{OP} = \\frac{n\\vec{OA} + m\\vec{OB}}{m+n}$. Points $A$, $B$ and $C$ are collinear when the vectors $\\vec{AB}$ and $\\vec{BC}$ are scalar multiples of each other.",
    ],
    keyFacts: [
      {
        title: "Magnitude",
        statement:
          "$|\\vec{a}| = \\sqrt{x^2 + y^2}$ in 2-D; $\\sqrt{x^2+y^2+z^2}$ in 3-D.",
      },
      {
        title: "Scalar product",
        statement:
          "$\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$; perpendicular iff the dot product is $0$.",
      },
      {
        title: "Section formula",
        statement:
          "Internal division in ratio $m:n$: $\\vec{OP} = \\frac{n\\vec{OA} + m\\vec{OB}}{m+n}$.",
      },
      {
        title: "Collinearity",
        statement:
          "Three points are collinear if the vectors joining them are scalar multiples.",
      },
    ],
    workedExample: {
      problem:
        "Find the angle between $\\vec{a} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.",
      steps: [
        "$\\vec{a} \\cdot \\vec{b} = 1$, $|\\vec{a}| = \\sqrt{2}$, $|\\vec{b}| = 1$.",
        "$\\cos\\theta = \\frac{1}{\\sqrt{2}}$, so $\\theta = 45°$.",
      ],
      answer: "$\\theta = 45°$",
    },
    commonMistakes: [
      "Multiplying vectors component-wise (that is not the scalar product)",
      "Forgetting the square root in the magnitude formula",
      "Reversing the ratio order in the section formula",
      "Assuming vectors with equal magnitudes are equal",
    ],
    realLifeLink:
      "Forces, velocities and displacements are vectors; the dot product tells whether two forces do work or whether two directions are perpendicular.",
  },
  principles: [
    {
      kind: "formula",
      title: "Scalar product",
      statement:
        "$\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 = |\\vec{a}||\\vec{b}|\\cos\\theta$.",
    },
    {
      kind: "property",
      title: "Perpendicularity",
      statement:
        "$\\vec{a} \\perp \\vec{b}$ if and only if $\\vec{a} \\cdot \\vec{b} = 0$.",
    },
    {
      kind: "formula",
      title: "Section formula",
      statement:
        "Point dividing $AB$ internally in ratio $m:n$ has position vector $\\frac{n\\vec{a} + m\\vec{b}}{m+n}$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-vec-01",
      "foundation",
      "Find the magnitude of $\\vec{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
      num(5),
      "$5$",
      ["$|\\vec{a}| = \\sqrt{9 + 16} = \\sqrt{25} = 5$."],
    ),
    q1(
      "kcmath3-b-vec-02",
      "foundation",
      "Find the magnitude of $\\vec{a} = \\begin{pmatrix} -6 \\\\ 8 \\end{pmatrix}$.",
      num(10),
      "$10$",
      ["$\\sqrt{36 + 64} = \\sqrt{100} = 10$."],
    ),
    q1(
      "kcmath3-b-vec-03",
      "foundation",
      "Find $\\vec{a} + \\vec{b}$ where $\\vec{a} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.",
      text(["$(5, 3)$", "(5,3)", "5, 3"]),
      "$\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$",
      ["Add corresponding components: $(2+3, -1+4) = (5, 3)$."],
    ),
    q1(
      "kcmath3-b-vec-04",
      "foundation",
      "Find the magnitude of $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ in three dimensions.",
      num(3),
      "$3$",
      ["$\\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$."],
    ),
    q1(
      "kcmath3-b-vec-05",
      "foundation",
      "Find $\\vec{a} \\cdot \\vec{b}$ for $\\vec{a} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$.",
      num(5),
      "$5$",
      ["$2 \\times 4 + 3 \\times (-1) = 8 - 3 = 5$."],
    ),
    q1(
      "kcmath3-b-vec-06",
      "foundation",
      "Are $\\vec{a} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$ perpendicular?",
      text(["Yes", "yes they are perpendicular", "yes, perpendicular"]),
      "Yes",
      ["$\\vec{a} \\cdot \\vec{b} = 0$, so they are perpendicular."],
    ),
    q1(
      "kcmath3-b-vec-07",
      "foundation",
      "If $\\vec{a} = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$, find $|3\\vec{a}|$.",
      num(3 * Math.sqrt(13)),
      "$3\\sqrt{13}$",
      [
        "$|\\vec{a}| = \\sqrt{13}$, so $|3\\vec{a}| = 3\\sqrt{13} \\approx 10.82$.",
      ],
    ),
    q1(
      "kcmath3-b-vec-08",
      "foundation",
      "What is the unit vector in the direction of $\\vec{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$?",
      text(["$(\\frac{3}{5}, \\frac{4}{5})$", "(0.6, 0.8)", "3/5, 4/5"]),
      "$\\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$",
      [
        "Divide by the magnitude $5$: $\\left(\\frac{3}{5}, \\frac{4}{5}\\right)$.",
      ],
    ),
    q1(
      "kcmath3-b-vec-09",
      "standard",
      "Find $3\\vec{a} - 2\\vec{b}$ where $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
      text(["$(-1, 8)$", "(-1,8)", "-1, 8"]),
      "$\\begin{pmatrix} -1 \\\\ 8 \\end{pmatrix}$",
      [
        "$3\\vec{a} = (3, 6)$, $2\\vec{b} = (4, -2)$; the difference is $(-1, 8)$.",
      ],
    ),
    bq({
      key: "kcmath3-b-vec-10",
      difficulty: "standard",
      prompt:
        "Find the angle between $\\vec{a} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$.",
      answer: num(45, "°"),
      finalAnswer: "$45°$",
      steps: [
        [
          "Compute dot product and magnitudes",
          "$\\vec{a}\\cdot\\vec{b} = 1$, $|\\vec{a}| = \\sqrt{2}$, $|\\vec{b}| = 1$.",
          "M1",
        ],
        [
          "Find the angle",
          "$\\cos\\theta = \\frac{1}{\\sqrt{2}}$, so $\\theta = 45°$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-vec-11",
      difficulty: "standard",
      prompt:
        "Find the value of $k$ such that $\\begin{pmatrix} 2 \\\\ k \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix} = 0$.",
      answer: num(3),
      finalAnswer: "$k = 3$",
      steps: [
        [
          "Set the dot product to zero",
          "$2 \\times 3 + k \\times (-2) = 0$.",
          "M1",
        ],
        ["Solve", "$6 - 2k = 0$, so $k = 3$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-vec-12",
      difficulty: "standard",
      prompt:
        "Find $|\\vec{a} - \\vec{b}|$ where $\\vec{a} = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$.",
      answer: num(3 * Math.SQRT2),
      finalAnswer: "$3\\sqrt{2}$",
      steps: [
        [
          "Subtract the vectors",
          "$\\vec{a} - \\vec{b} = \\begin{pmatrix} 3 \\\\ -3 \\end{pmatrix}$.",
          "M1",
        ],
        [
          "Find the magnitude",
          "$\\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-vec-13",
      "standard",
      "Find the position vector of the midpoint of $A(2, 4)$ and $B(6, 10)$.",
      text(["$(4, 7)$", "(4,7)", "4, 7"]),
      "$\\begin{pmatrix} 4 \\\\ 7 \\end{pmatrix}$",
      ["Midpoint $= \\left(\\frac{2+6}{2}, \\frac{4+10}{2}\\right) = (4, 7)$."],
    ),
    bq({
      key: "kcmath3-b-vec-14",
      difficulty: "standard",
      prompt:
        "Find the position vector of the point dividing the line joining $(1, 1)$ and $(5, 9)$ internally in the ratio $1:3$.",
      answer: text(["$(2, 3)$", "(2,3)", "2, 3"]),
      finalAnswer: "$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$",
      steps: [
        [
          "Apply the section formula",
          "$\\vec{OP} = \\frac{3\\begin{pmatrix}1\\\\1\\end{pmatrix} + 1\\begin{pmatrix}5\\\\9\\end{pmatrix}}{4} = \\frac{1}{4}\\begin{pmatrix}8\\\\12\\end{pmatrix}$.",
          "M1",
        ],
        [
          "Simplify",
          "$\\vec{OP} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-vec-15",
      "standard",
      "Show whether $A(1, 2)$, $B(3, 4)$ and $C(5, 6)$ are collinear.",
      text(["Yes, collinear", "yes they are collinear", "collinear"]),
      "Yes, they are collinear",
      [
        "$\\vec{AB} = (2,2)$ and $\\vec{BC} = (2,2)$ — scalar multiples, so the points are collinear.",
      ],
    ),
    bq({
      key: "kcmath3-b-vec-16",
      difficulty: "advanced",
      prompt:
        "Find the value of $t$ for which the point $(2, t)$ lies on the line through $(0, 1)$ and $(4, 5)$.",
      answer: num(3),
      finalAnswer: "$t = 3$",
      steps: [
        [
          "Find the line's gradient",
          "$m = \\frac{5-1}{4-0} = 1$; equation $y = x + 1$.",
          "M1",
        ],
        ["Substitute $x = 2$", "$t = 2 + 1 = 3$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-vec-17",
      difficulty: "advanced",
      prompt:
        "Find the angle between $\\vec{a} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$.",
      answer: num(45, "°", 0.1),
      finalAnswer: "$45°$",
      steps: [
        [
          "Compute dot product and magnitudes",
          "$\\vec{a}\\cdot\\vec{b} = 5$, $|\\vec{a}| = \\sqrt{5}$, $|\\vec{b}| = \\sqrt{10}$.",
          "M1",
        ],
        [
          "Find $\\cos\\theta$",
          "$\\cos\\theta = \\frac{5}{\\sqrt{50}} = \\frac{1}{\\sqrt{2}}$, so $\\theta = 45°$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-vec-18",
      "advanced",
      "If $\\vec{a} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$ and $\\vec{c} = \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$, find $\\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}$.",
      num(9),
      "$9$",
      [
        "$\\vec{a}\\cdot\\vec{b} = 3$ and $\\vec{a}\\cdot\\vec{c} = 6$, total $9$.",
      ],
    ),
    bq({
      key: "kcmath3-b-vec-19",
      difficulty: "advanced",
      prompt:
        "The position vectors of the vertices of a triangle are $\\vec{a} = \\begin{pmatrix}1\\\\2\\end{pmatrix}$, $\\vec{b} = \\begin{pmatrix}5\\\\0\\end{pmatrix}$ and $\\vec{c} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$. Find the position vector of the centroid.",
      answer: text(["$(3, 2)$", "(3,2)", "3, 2"]),
      finalAnswer: "$\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$",
      steps: [
        [
          "Average the position vectors",
          "$\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3} = \\frac{1}{3}\\begin{pmatrix}9\\\\6\\end{pmatrix}$.",
          "M1",
        ],
        ["Simplify", "$\\begin{pmatrix}3\\\\2\\end{pmatrix}$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-vec-20",
      "advanced",
      "Express the median vector $\\vec{AM}$ of a triangle $ABC$ in terms of $\\vec{AB}$ and $\\vec{AC}$, where $M$ is the midpoint of $BC$.",
      text([
        "$\\frac{1}{2}(\\vec{AB} + \\vec{AC})$",
        "half of AB+AC",
        "(AB+AC)/2",
      ]),
      "$\\vec{AM} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$",
      [
        "$\\vec{AM} = \\vec{AB} + \\vec{BM} = \\vec{AB} + \\frac{1}{2}\\vec{BC} = \\vec{AB} + \\frac{1}{2}(\\vec{AC} - \\vec{AB}) = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$.",
      ],
    ),
    bq({
      key: "kcmath3-b-vec-21",
      difficulty: "advanced",
      prompt:
        "Find $|3\\vec{a} + 4\\vec{b}|$ where $\\vec{a} = \\begin{pmatrix}1\\\\0\\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix}0\\\\1\\end{pmatrix}$.",
      answer: num(5),
      finalAnswer: "$5$",
      steps: [
        [
          "Combine the vectors",
          "$3\\vec{a} + 4\\vec{b} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$.",
          "M1",
        ],
        ["Find the magnitude", "$\\sqrt{9+16} = 5$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-vec-22",
      "advanced",
      "Are $\\vec{a} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$ and $\\vec{b} = \\begin{pmatrix}4\\\\6\\end{pmatrix}$ parallel?",
      text(["Yes", "yes they are parallel", "parallel"]),
      "Yes",
      ["$\\vec{b} = 2\\vec{a}$, a scalar multiple, so they are parallel."],
    ),
    bq({
      key: "kcmath3-b-vec-23",
      difficulty: "advanced",
      prompt:
        "Given $\\vec{a} = \\begin{pmatrix}4\\\\3\\end{pmatrix}$, find its magnitude and the angle it makes with the positive $x$-axis.",
      answer: text([
        "Magnitude $5$, angle $36.87°$",
        "5 and 36.87°",
        "5, 36.9°",
      ]),
      finalAnswer: "$|\\vec{a}| = 5$; angle $= 36.87°$",
      steps: [
        ["Find magnitude", "$|\\vec{a}| = \\sqrt{16+9} = 5$.", "M1"],
        [
          "Find the angle",
          "$\\tan\\theta = \\frac{3}{4}$, so $\\theta = 36.87°$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-vec-24",
      "advanced",
      "If $\\vec{AB} = \\begin{pmatrix}3\\\\-2\\end{pmatrix}$ and $A = (1, 2)$, find the coordinates of $B$.",
      text(["$(4, 0)$", "(4,0)", "4, 0"]),
      "$B = (4, 0)$",
      ["$B = A + \\vec{AB} = (1+3, 2-2) = (4, 0)$."],
    ),
  ],
});

const matricesTransformations = makeConcept({
  slug: "matrices-and-linear-transformations",
  title: "Matrices and linear transformations",
  summary:
    "Work with matrix order, addition, scalar multiplication, matrix multiplication, determinants and inverses, and describe linear transformations geometrically.",
  lesson: {
    objectives: [
      "Identify matrix order and perform matrix arithmetic",
      "Multiply matrices and evaluate determinants",
      "Find the inverse of a $2 \\times 2$ matrix",
      "Describe linear transformations such as reflection, rotation and enlargement",
    ],
    explanation: [
      "A matrix's order is written rows $\\times$ columns: $\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$ has order $2 \\times 3$. Matrices of the same order can be added or subtracted entry by entry, and multiplied by a scalar. Matrix multiplication requires the number of columns of the first to equal the rows of the second, and is not commutative.",
      "For $M = \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, the determinant is $\\det M = ad - bc$. If $\\det M \\ne 0$, the inverse is $M^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$. A linear transformation maps points by a matrix or rule: reflection in the $y$-axis sends $(x,y) \\to (-x,y)$; rotation through $90°$ anticlockwise sends $(x,y) \\to (-y,x)$; enlargement scale factor $k$ sends $(x,y) \\to (kx,ky)$.",
    ],
    keyFacts: [
      {
        title: "Multiplication condition",
        statement:
          "$A_{m \\times n} \\times B_{n \\times p}$ is defined; the result has order $m \\times p$.",
      },
      {
        title: "Determinant",
        statement: "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix} = ad - bc$.",
      },
      {
        title: "Inverse",
        statement:
          "$M^{-1} = \\frac{1}{\\det M}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$ when $\\det M \\ne 0$.",
      },
      {
        title: "Common transformations",
        statement:
          "Reflection in $y$-axis: $(x,y)\\to(-x,y)$; rotation $90°$ anticlockwise: $(x,y)\\to(-y,x)$; enlargement scale $k$: $(x,y)\\to(kx,ky)$.",
      },
    ],
    workedExample: {
      problem:
        "Find the determinant and inverse of $M = \\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.",
      steps: [
        "$\\det M = 2 \\times 1 - 1 \\times 1 = 1$.",
        "$M^{-1} = \\frac{1}{1}\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$.",
      ],
      answer:
        "$\\det M = 1$; $M^{-1} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$",
    },
    commonMistakes: [
      "Multiplying matrices entry-by-entry instead of row-by-column",
      "Assuming $AB = BA$ — matrix multiplication is not commutative",
      "Forgetting to swap and negate the off-diagonal entries in an inverse",
      "Multiplying matrices whose inner dimensions do not match",
    ],
    realLifeLink:
      "Matrices encode transformations in computer graphics and describe systems of linear equations in economics and engineering.",
  },
  principles: [
    {
      kind: "formula",
      title: "Matrix multiplication",
      statement:
        "$(AB)_{ij} = \\sum_k a_{ik}b_{kj}$; inner dimensions must match.",
    },
    {
      kind: "formula",
      title: "Determinant and inverse",
      statement:
        "$\\det M = ad - bc$; $M^{-1} = \\frac{1}{\\det M}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-mat-01",
      "foundation",
      "State the order of the matrix $\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$.",
      text(["$2 \\times 3$", "2x3", "2 by 3"]),
      "$2 \\times 3$",
      ["Two rows and three columns."],
    ),
    q1(
      "kcmath3-b-mat-02",
      "foundation",
      "What is the element $a_{23}$ of $\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$?",
      num(6),
      "$6$",
      ["Row 2, column 3 is the entry $6$."],
    ),
    q1(
      "kcmath3-b-mat-03",
      "foundation",
      "Find $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} + \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$.",
      text([
        "$\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$",
        "(1,3;4,4)",
        "[[1,3],[4,4]]",
      ]),
      "$\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$",
      ["Add corresponding entries."],
    ),
    q1(
      "kcmath3-b-mat-04",
      "foundation",
      "Find $2\\begin{pmatrix}1&3\\\\-2&4\\end{pmatrix}$.",
      text(["$\\begin{pmatrix}2&6\\\\-4&8\\end{pmatrix}$", "[[2,6],[-4,8]]"]),
      "$\\begin{pmatrix}2&6\\\\-4&8\\end{pmatrix}$",
      ["Multiply every entry by $2$."],
    ),
    q1(
      "kcmath3-b-mat-05",
      "foundation",
      "What is the identity matrix of order $2$?",
      text(["$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$", "[[1,0],[0,1]]"]),
      "$I = \\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$",
      [
        "The identity matrix has $1$s on the leading diagonal and $0$s elsewhere.",
      ],
    ),
    q1(
      "kcmath3-b-mat-06",
      "foundation",
      "The image of $(3, -2)$ under reflection in the $y$-axis is:",
      text(["$(-3, -2)$", "(-3,-2)", "-3,-2"]),
      "$(-3, -2)$",
      ["Reflection in the $y$-axis sends $(x,y) \\to (-x,y)$."],
    ),
    bq({
      key: "kcmath3-b-mat-07",
      difficulty: "standard",
      prompt:
        "Find $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix} \\times \\begin{pmatrix}5\\\\6\\end{pmatrix}$.",
      answer: text([
        "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$",
        "(17,39)",
        "[[17],[39]]",
      ]),
      finalAnswer: "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$",
      steps: [
        [
          "Multiply row by column",
          "Row 1: $1 \\times 5 + 2 \\times 6 = 17$; row 2: $3 \\times 5 + 4 \\times 6 = 39$.",
          "M1",
        ],
        [
          "Write the column vector",
          "$\\begin{pmatrix}17\\\\39\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-mat-08",
      difficulty: "standard",
      prompt:
        "Find $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix} \\times \\begin{pmatrix}2&3\\\\1&1\\end{pmatrix}$.",
      answer: text([
        "$\\begin{pmatrix}4&5\\\\1&1\\end{pmatrix}$",
        "[[4,5],[1,1]]",
      ]),
      finalAnswer: "$\\begin{pmatrix}4&5\\\\1&1\\end{pmatrix}$",
      steps: [
        [
          "Multiply each row by each column",
          "Row 1: $(1\\cdot2+2\\cdot1,\\; 1\\cdot3+2\\cdot1) = (4,5)$; row 2: $(1,1)$.",
          "M1",
        ],
        [
          "Write the product",
          "$\\begin{pmatrix}4&5\\\\1&1\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-mat-09",
      "standard",
      "Which statement about matrix multiplication is correct?",
      mcq(
        [
          "$AB = BA$ always",
          "$AB \\ne BA$ in general",
          "It is commutative",
          "Order does not matter",
        ],
        1,
      ),
      "$AB \\ne BA$ in general",
      ["Matrix multiplication is not commutative."],
    ),
    bq({
      key: "kcmath3-b-mat-10",
      difficulty: "standard",
      prompt:
        "Find the determinant of $\\begin{pmatrix}3&1\\\\2&5\\end{pmatrix}$.",
      answer: num(13),
      finalAnswer: "$13$",
      steps: [
        ["Apply $ad - bc$", "$3 \\times 5 - 1 \\times 2 = 15 - 2$.", "M1"],
        ["Evaluate", "$= 13$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-mat-11",
      "standard",
      "Find the determinant of $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$.",
      num(-2),
      "$-2$",
      ["$1 \\times 4 - 2 \\times 3 = 4 - 6 = -2$."],
    ),
    bq({
      key: "kcmath3-b-mat-12",
      difficulty: "advanced",
      prompt:
        "Find the inverse of $M = \\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.",
      answer: text([
        "$\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$",
        "[[1,-1],[-1,2]]",
      ]),
      finalAnswer: "$M^{-1} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$",
      steps: [
        ["Find the determinant", "$\\det M = 2 - 1 = 1$.", "M1"],
        [
          "Apply the inverse formula",
          "$M^{-1} = \\frac{1}{1}\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-mat-13",
      "standard",
      "The image of $(1, 2)$ under the transformation $T(x, y) = (2x, y)$ is:",
      text(["$(2, 2)$", "(2,2)", "2,2"]),
      "$(2, 2)$",
      ["$T(1,2) = (2 \\times 1, 2) = (2, 2)$."],
    ),
    q1(
      "kcmath3-b-mat-14",
      "standard",
      "The image of $(3, 1)$ under rotation through $90°$ anticlockwise about the origin is:",
      text(["$(-1, 3)$", "(-1,3)", "-1,3"]),
      "$(-1, 3)$",
      [
        "Rotation $90°$ anticlockwise sends $(x,y) \\to (-y,x)$: $(3,1) \\to (-1,3)$.",
      ],
    ),
    q1(
      "kcmath3-b-mat-15",
      "standard",
      "The image of $(4, 1)$ under reflection in the line $y = x$ is:",
      text(["$(1, 4)$", "(1,4)", "1,4"]),
      "$(1, 4)$",
      ["Reflection in $y = x$ swaps the coordinates."],
    ),
    bq({
      key: "kcmath3-b-mat-16",
      difficulty: "advanced",
      prompt:
        "A linear transformation $T$ maps $(1, 0) \\to (2, 1)$ and $(0, 1) \\to (1, 3)$. Write down its matrix.",
      answer: text([
        "$\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$",
        "[[2,1],[1,3]]",
      ]),
      finalAnswer: "$\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$",
      steps: [
        [
          "Recall the columns are the images of the basis vectors",
          "First column is $T(1,0) = (2,1)$; second column is $T(0,1) = (1,3)$.",
          "M1",
        ],
        [
          "Write the matrix",
          "$\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-mat-17",
      difficulty: "advanced",
      prompt:
        "Evaluate $\\begin{pmatrix}1&2\\end{pmatrix} \\times \\begin{pmatrix}1\\\\2\\end{pmatrix}$.",
      answer: num(5),
      finalAnswer: "$5$ (a $1 \\times 1$ matrix)",
      steps: [
        [
          "Check dimensions",
          "$1 \\times 2$ times $2 \\times 1$ gives $1 \\times 1$ — defined.",
          "M1",
        ],
        ["Multiply", "$1 \\times 1 + 2 \\times 2 = 5$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-mat-18",
      "advanced",
      "The image of $(2, 1)$ under enlargement with scale factor $3$ centred at the origin is:",
      text(["$(6, 3)$", "(6,3)", "6,3"]),
      "$(6, 3)$",
      ["Enlargement scale factor $3$ sends $(x,y) \\to (3x, 3y)$."],
    ),
    bq({
      key: "kcmath3-b-mat-19",
      difficulty: "advanced",
      prompt: "Find $\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix}^{-1}$.",
      answer: text([
        "$\\begin{pmatrix}\\frac{1}{2}&-\\frac{1}{2}\\\\0&1\\end{pmatrix}$",
        "[[0.5,-0.5],[0,1]]",
      ]),
      finalAnswer:
        "$\\begin{pmatrix}\\frac{1}{2}&-\\frac{1}{2}\\\\0&1\\end{pmatrix}$",
      steps: [
        [
          "Find the determinant",
          "$\\det = 2 \\times 1 - 1 \\times 0 = 2$.",
          "M1",
        ],
        [
          "Apply the inverse formula",
          "$M^{-1} = \\frac{1}{2}\\begin{pmatrix}1&-1\\\\0&2\\end{pmatrix} = \\begin{pmatrix}\\frac12&-\\frac12\\\\0&1\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-mat-20",
      "advanced",
      "Which transformation maps every point $(x, y)$ to $(-x, y)$?",
      mcq(
        [
          "Reflection in the $x$-axis",
          "Reflection in the $y$-axis",
          "Rotation of $90°$",
          "Enlargement scale $-1$",
        ],
        1,
      ),
      "Reflection in the $y$-axis",
      ["Changing the sign of $x$ only reflects in the $y$-axis."],
    ),
  ],
});

const statisticsDeep = makeConcept({
  slug: "statistics-dispersion-correlation-and-sampling",
  title: "Statistics: dispersion, correlation and sampling",
  summary:
    "Compute measures of dispersion, interpret correlation and regression, read cumulative frequency, and choose appropriate sampling methods.",
  lesson: {
    objectives: [
      "Find range, variance, standard deviation and interquartile range",
      "Interpret correlation and use the line of best fit for prediction",
      "Read medians and quartiles from ogives",
      "Distinguish sampling methods and identify bias",
    ],
    explanation: [
      "Measures of dispersion describe spread. The range is the largest minus smallest value. Variance $\\sigma^2 = \\frac{1}{n}\\sum (x - \\bar{x})^2$ and standard deviation $\\sigma = \\sqrt{\\sigma^2}$ measure how far values lie from the mean. The interquartile range $\\text{IQR} = Q_3 - Q_1$ covers the middle half of the data.",
      "Correlation describes the linear relationship between two variables: positive (both increase), negative (one increases as the other decreases) or zero. The line of best fit passes through $(\\bar{x}, \\bar{y})$; its equation $y = mx + c$ predicts $y$ from $x$. Correlation does not imply causation.",
      "An ogive (cumulative frequency curve) is drawn from cumulative frequencies at upper class boundaries; the median, quartiles and percentiles are read off it. Sampling methods include random, systematic (every $k$th item) and stratified (proportional subgroups); biased samples give misleading results.",
    ],
    keyFacts: [
      {
        title: "Dispersion",
        statement:
          "Range $=$ max $-$ min; $\\sigma^2 = \\frac{\\sum(x-\\bar{x})^2}{n}$; $\\text{IQR} = Q_3 - Q_1$.",
      },
      {
        title: "Regression line",
        statement:
          "$y = mx + c$ passes through $(\\bar{x}, \\bar{y})$; predicts $y$ from $x$.",
      },
      {
        title: "Ogive",
        statement:
          "Cumulative frequency plotted against upper class boundary; median is at cumulative frequency $\\frac{n}{2}$.",
      },
      {
        title: "Sampling",
        statement:
          "Random gives every member an equal chance; stratified samples each subgroup proportionally; systematic takes every $k$th item.",
      },
    ],
    workedExample: {
      problem: "Find the mean and variance of $2, 4, 6$.",
      steps: [
        "Mean $\\bar{x} = \\frac{2+4+6}{3} = 4$.",
        "Variance $= \\frac{(2-4)^2 + (4-4)^2 + (6-4)^2}{3} = \\frac{4+0+4}{3} = \\frac{8}{3}$.",
      ],
      answer: "$\\bar{x} = 4$; $\\sigma^2 = \\frac{8}{3}$",
    },
    commonMistakes: [
      "Dividing by $n-1$ when the population variance asks for $n$ (and vice versa)",
      "Claiming correlation proves one variable causes the other",
      "Reading cumulative frequency instead of frequency from an ogive",
      "Using a sample that excludes part of the population (bias)",
    ],
    realLifeLink:
      "Election polls, medical trials and quality control all depend on representative sampling and measures of spread.",
  },
  principles: [
    {
      kind: "formula",
      title: "Variance",
      statement:
        "$\\sigma^2 = \\frac{1}{n}\\sum (x_i - \\bar{x})^2$; standard deviation $\\sigma = \\sqrt{\\sigma^2}$.",
    },
    {
      kind: "principle",
      title: "Correlation vs causation",
      statement:
        "A strong correlation between two variables does not by itself prove one causes the other.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-stat-01",
      "foundation",
      "Find the mean of $2, 4, 6, 8$.",
      num(5),
      "$5$",
      ["$\\frac{2+4+6+8}{4} = \\frac{20}{4} = 5$."],
    ),
    q1(
      "kcmath3-b-stat-02",
      "foundation",
      "Find the median of $3, 7, 1, 9, 5$.",
      num(5),
      "$5$",
      ["Ordered: $1, 3, 5, 7, 9$; the middle value is $5$."],
    ),
    q1(
      "kcmath3-b-stat-03",
      "foundation",
      "Find the mode of $2, 3, 3, 5, 3, 7$.",
      num(3),
      "$3$",
      ["$3$ occurs three times, more than any other value."],
    ),
    q1(
      "kcmath3-b-stat-04",
      "foundation",
      "Find the range of $12, 5, 18, 9$.",
      num(13),
      "$13$",
      ["Range $= 18 - 5 = 13$."],
    ),
    q1(
      "kcmath3-b-stat-05",
      "foundation",
      "Which correlation coefficient value shows no linear relationship?",
      num(0),
      "$r = 0$",
      ["$r = 0$ means no linear correlation."],
    ),
    bq({
      key: "kcmath3-b-stat-06",
      difficulty: "standard",
      prompt: "Find the variance of $2, 4, 6$.",
      answer: num(2.6666666667, undefined, 0.001),
      finalAnswer: "$\\sigma^2 = \\frac{8}{3} \\approx 2.67$",
      steps: [
        ["Find the mean", "$\\bar{x} = 4$.", "M1"],
        [
          "Average squared deviations",
          "$\\frac{4 + 0 + 4}{3} = \\frac{8}{3} \\approx 2.67$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-stat-07",
      difficulty: "standard",
      prompt: "Find the standard deviation of $2, 4, 6$.",
      answer: num(1.6329931619, undefined, 0.001),
      finalAnswer: "$\\sigma = \\sqrt{\\frac{8}{3}} \\approx 1.63$",
      steps: [
        ["Use the variance", "$\\sigma^2 = \\frac{8}{3}$.", "M1"],
        [
          "Take the square root",
          "$\\sigma = \\sqrt{\\frac{8}{3}} \\approx 1.63$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-stat-08",
      "standard",
      "For the data $1, 2, 3, 4, 5, 6, 7, 8, 9$, find $Q_1$ and $Q_3$ and hence the interquartile range.",
      text(["$Q_1 = 3$, $Q_3 = 7$, IQR $= 4$", "IQR = 4"]),
      "$\\text{IQR} = 4$",
      [
        "$Q_1$ is the median of the lower half ($3$) and $Q_3$ of the upper half ($7$); $7 - 3 = 4$.",
      ],
    ),
    bq({
      key: "kcmath3-b-stat-09",
      difficulty: "standard",
      prompt:
        "A scatter diagram shows points rising from left to right. Describe the correlation.",
      answer: text([
        "Positive correlation",
        "positive",
        "positive linear correlation",
      ]),
      finalAnswer: "Positive correlation",
      steps: [
        [
          "Interpret the pattern",
          "Both variables increase together, so the correlation is positive.",
          "M1",
        ],
        ["State the type", "Positive (linear) correlation.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-stat-10",
      "standard",
      "The line of best fit for a data set is $y = 2x + 3$. Predict $y$ when $x = 5$.",
      num(13),
      "$13$",
      ["$y = 2(5) + 3 = 13$."],
    ),
    q1(
      "kcmath3-b-stat-11",
      "standard",
      "The line of best fit passes through which point for any data set?",
      text(["$(\\bar{x}, \\bar{y})$", "(mean of x, mean of y)", "(x̄, ȳ)"]),
      "$(\\bar{x}, \\bar{y})$",
      ["The regression line always passes through the point of means."],
    ),
    bq({
      key: "kcmath3-b-stat-12",
      difficulty: "standard",
      prompt:
        "The line of best fit has equation $y = 2x + 1$ and passes through $(4, 9)$. Predict $y$ when $x = 7$.",
      answer: num(15),
      finalAnswer: "$y = 15$",
      steps: [
        ["Substitute into the equation", "$y = 2(7) + 1$.", "M1"],
        ["Evaluate", "$= 15$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-stat-13",
      "standard",
      "A factory wants the opinions of workers in all departments. Which sampling method is most appropriate?",
      mcq(
        [
          "Simple random",
          "Stratified by department",
          "Convenience",
          "Voluntary",
        ],
        1,
      ),
      "Stratified by department",
      [
        "Stratified sampling ensures each department is represented proportionally.",
      ],
    ),
    q1(
      "kcmath3-b-stat-14",
      "standard",
      "In systematic sampling of $500$ items taking every $10$th item, which item is the $4$th selected?",
      num(40),
      "The $40$th item",
      ["Selections are items $10, 20, 30, 40, \\ldots$; the fourth is $40$."],
    ),
    bq({
      key: "kcmath3-b-stat-15",
      difficulty: "standard",
      prompt:
        "Data is grouped: $0$-$10$ (frequency $5$), $10$-$20$ (frequency $10$), $20$-$30$ (frequency $5$). Estimate the mean using midpoints.",
      answer: num(15),
      finalAnswer: "Mean $\\approx 15$",
      steps: [
        [
          "Use midpoints $5, 15, 25$",
          "Weighted mean $= \\frac{5(5) + 10(15) + 5(25)}{20} = \\frac{300}{20}$.",
          "M1",
        ],
        ["Evaluate", "$= 15$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-stat-16",
      "advanced",
      "Why is a survey asking only volunteers to participate biased?",
      text([
        "Volunteers may hold stronger views than the population",
        "volunteers are not representative",
        "self-selection bias",
      ]),
      "Volunteers may not represent the whole population",
      [
        "People who volunteer tend to differ from non-volunteers, so the sample is biased.",
      ],
    ),
    q1(
      "kcmath3-b-stat-17",
      "advanced",
      "A histogram is used instead of a bar chart when the data is:",
      mcq(
        [
          "Discrete categories",
          "Continuous with unequal class widths",
          "Nominal",
          "Ordinal only",
        ],
        1,
      ),
      "Continuous with unequal class widths",
      [
        "Histograms use frequency density on the vertical axis to handle unequal class widths.",
      ],
    ),
    bq({
      key: "kcmath3-b-stat-18",
      difficulty: "advanced",
      prompt:
        "The class $20 \\le x < 30$ has frequency $45$. Find its frequency density.",
      answer: num(4.5),
      finalAnswer: "$4.5$",
      steps: [
        [
          "Frequency density $=$ frequency $/$ class width",
          "Class width $= 30 - 20 = 10$.",
          "M1",
        ],
        ["Divide", "$45 \\div 10 = 4.5$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-stat-19",
      "advanced",
      "On an ogive for $n = 80$ values, at what cumulative frequency is the median read?",
      num(40),
      "$40$",
      [
        "Median is at cumulative frequency $\\frac{n}{2} = \\frac{80}{2} = 40$.",
      ],
    ),
    bq({
      key: "kcmath3-b-stat-20",
      difficulty: "advanced",
      prompt:
        "Two variables show points falling from left to right. Describe the correlation and what it means for prediction.",
      answer: text([
        "Negative correlation — as one increases the other decreases",
        "negative correlation",
        "negative",
      ]),
      finalAnswer: "Negative correlation",
      steps: [
        [
          "Interpret the pattern",
          "One variable decreases as the other increases.",
          "M1",
        ],
        [
          "State the type",
          "Negative correlation; predictions follow a downward line of best fit.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-stat-21",
      "advanced",
      "Ice cream sales and drowning deaths both rise in summer. Does this prove ice cream causes drowning?",
      text([
        "No — correlation is not causation; temperature is a lurking variable",
        "no, correlation ≠ causation",
        "no",
      ]),
      "No — correlation does not imply causation",
      [
        "Both are driven by hot weather; correlation alone cannot establish cause.",
      ],
    ),
    bq({
      key: "kcmath3-b-stat-22",
      difficulty: "advanced",
      prompt:
        "The interquartile range of a data set is $12$ and $Q_1 = 15$. Find $Q_3$ and the median's possible range.",
      answer: num(27),
      finalAnswer: "$Q_3 = 27$",
      steps: [
        ["Use $\\text{IQR} = Q_3 - Q_1$", "$Q_3 = 15 + 12 = 27$.", "M1"],
        [
          "Note on the median",
          "The median lies between $Q_1$ and $Q_3$, i.e. between $15$ and $27$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-stat-23",
      "advanced",
      "In a grouped frequency table the median class is found where cumulative frequency first exceeds:",
      text(["$\\frac{n}{2}$", "n/2", "half the total frequency"]),
      "$\\frac{n}{2}$",
      ["The median position is half the total frequency."],
    ),
    bq({
      key: "kcmath3-b-stat-24",
      difficulty: "advanced",
      prompt:
        "A data set has mean $10$ and standard deviation $2$; another has mean $10$ and standard deviation $5$. Which is more spread out and why?",
      answer: text([
        "The second — larger standard deviation means greater spread",
        "second, σ=5",
        "the one with σ=5",
      ]),
      finalAnswer: "The second data set ($\\sigma = 5$)",
      steps: [
        [
          "Compare standard deviations",
          "Standard deviation measures spread about the mean.",
          "M1",
        ],
        [
          "Conclude",
          "$5 > 2$, so the second set is more spread out despite the same mean.",
          "A1",
        ],
      ],
    }),
  ],
});

const probabilityDeep = makeConcept({
  slug: "probability-conditional-venn-and-binomial",
  title:
    "Probability: conditional probability, Venn diagrams and the binomial distribution",
  summary:
    "Apply the addition and multiplication rules, conditional probability, Venn diagram problems and an introduction to the binomial distribution.",
  lesson: {
    objectives: [
      "Apply $P(A \\cup B)$ and $P(A \\cap B)$ rules for independent and mutually exclusive events",
      "Compute conditional probabilities $P(A|B)$",
      "Solve Venn diagram counting problems",
      "Use the binomial probability formula for repeated trials",
    ],
    explanation: [
      "For any two events, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. If the events are mutually exclusive, $P(A \\cap B) = 0$. If independent, $P(A \\cap B) = P(A)P(B)$. The complement rule gives $P(A') = 1 - P(A)$.",
      "Conditional probability is the probability of $A$ given that $B$ has occurred: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$. In a Venn diagram, regions give counts: $|A \\cup B| = |A| + |B| - |A \\cap B|$, and $|A \\cap B'| = |A| - |A \\cap B|$.",
      "For $n$ independent trials each with success probability $p$, the probability of exactly $k$ successes is $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$, where $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$. For example, the probability of exactly $2$ heads in $4$ fair coin tosses is $\\binom{4}{2}(\\frac12)^4 = \\frac{6}{16} = \\frac{3}{8}$.",
    ],
    keyFacts: [
      {
        title: "Addition rule",
        statement: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
      },
      {
        title: "Conditional probability",
        statement: "$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$.",
      },
      {
        title: "Independence",
        statement: "$A$ and $B$ are independent iff $P(A \\cap B) = P(A)P(B)$.",
      },
      {
        title: "Binomial",
        statement:
          "$P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}$ for $n$ independent trials.",
      },
    ],
    workedExample: {
      problem:
        "Given $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cap B) = 0.2$, find $P(A \\cup B)$ and $P(A|B)$.",
      steps: [
        "$P(A \\cup B) = 0.5 + 0.4 - 0.2 = 0.7$.",
        "$P(A|B) = \\frac{0.2}{0.4} = 0.5$.",
      ],
      answer: "$P(A \\cup B) = 0.7$; $P(A|B) = 0.5$",
    },
    commonMistakes: [
      "Adding probabilities of non-mutually-exclusive events without subtracting the intersection",
      "Reversing the formula for conditional probability",
      "Forgetting the binomial coefficient $\\binom{n}{k}$ counts the arrangements",
      "Treating dependent draws (without replacement) as independent",
    ],
    realLifeLink:
      "Insurance premiums, medical test reliability and quality-control sampling all use conditional probability and binomial models.",
  },
  principles: [
    {
      kind: "formula",
      title: "Probability rules",
      statement:
        "$P(A \\cup B) = P(A)+P(B)-P(A\\cap B)$; $P(A|B) = P(A\\cap B)/P(B)$; $P(A') = 1-P(A)$.",
    },
    {
      kind: "formula",
      title: "Binomial probability",
      statement: "$P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-prob-01",
      "foundation",
      "Events $A$ and $B$ are mutually exclusive with $P(A) = 0.4$ and $P(B) = 0.3$. Find $P(A \\cup B)$.",
      num(0.7),
      "$0.7$",
      ["Mutually exclusive: $P(A \\cup B) = 0.4 + 0.3 = 0.7$."],
    ),
    q1(
      "kcmath3-b-prob-02",
      "foundation",
      "If $P(A) = 0.35$, find $P(A')$.",
      num(0.65),
      "$0.65$",
      ["$P(A') = 1 - 0.35 = 0.65$."],
    ),
    q1(
      "kcmath3-b-prob-03",
      "foundation",
      "A fair coin is tossed once. What is the probability of a head?",
      num(0.5),
      "$0.5$",
      ["One favourable outcome out of two."],
    ),
    bq({
      key: "kcmath3-b-prob-04",
      difficulty: "standard",
      prompt:
        "Events $A$ and $B$ are independent with $P(A) = 0.5$ and $P(B) = 0.4$. Find $P(A \\cap B)$.",
      answer: num(0.2),
      finalAnswer: "$0.2$",
      steps: [
        [
          "Use independence",
          "For independent events $P(A \\cap B) = P(A)P(B)$.",
          "M1",
        ],
        ["Multiply", "$0.5 \\times 0.4 = 0.2$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-05",
      difficulty: "standard",
      prompt:
        "Given $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cap B) = 0.2$, find $P(A \\cup B)$.",
      answer: num(0.7),
      finalAnswer: "$0.7$",
      steps: [
        ["Apply the addition rule", "$P(A \\cup B) = 0.5 + 0.4 - 0.2$.", "M1"],
        ["Evaluate", "$= 0.7$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-06",
      difficulty: "standard",
      prompt: "Given $P(A \\cap B) = 0.2$ and $P(B) = 0.5$, find $P(A|B)$.",
      answer: num(0.4),
      finalAnswer: "$P(A|B) = 0.4$",
      steps: [
        [
          "Apply conditional probability",
          "$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "M1",
        ],
        ["Evaluate", "$\\frac{0.2}{0.5} = 0.4$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-prob-07",
      "standard",
      "In a Venn diagram, $|A \\cup B| = 40$, $|A| = 25$, $|B| = 30$. Find $|A \\cap B|$.",
      num(15),
      "$15$",
      ["$|A \\cap B| = |A| + |B| - |A \\cup B| = 25 + 30 - 40 = 15$."],
    ),
    bq({
      key: "kcmath3-b-prob-08",
      difficulty: "standard",
      prompt:
        "A bag contains 3 red and 2 blue marbles. One marble is drawn. What is the probability it is red?",
      answer: num(0.6),
      finalAnswer: "$\\frac{3}{5} = 0.6$",
      steps: [
        [
          "Count favourable and total",
          "3 red out of $3 + 2 = 5$ marbles.",
          "M1",
        ],
        [
          "Write the probability",
          "$P(\\text{red}) = \\frac{3}{5} = 0.6$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-09",
      difficulty: "advanced",
      prompt:
        "Two marbles are drawn from the bag (3 red, 2 blue) WITH replacement. Find the probability of red then blue.",
      answer: num(0.24),
      finalAnswer: "$\\frac{6}{25} = 0.24$",
      steps: [
        [
          "Multiply the independent probabilities",
          "$P(R) = \\frac{3}{5}$, then $P(B) = \\frac{2}{5}$ (replacement keeps totals).",
          "M1",
        ],
        [
          "Multiply",
          "$\\frac{3}{5} \\times \\frac{2}{5} = \\frac{6}{25} = 0.24$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-10",
      difficulty: "advanced",
      prompt:
        "Two marbles are drawn from the same bag WITHOUT replacement. Find the probability of red then blue.",
      answer: num(0.3),
      finalAnswer: "$\\frac{3}{10} = 0.3$",
      steps: [
        [
          "First draw is red",
          "$P(R) = \\frac{3}{5}$; now 4 marbles remain with 2 blue.",
          "M1",
        ],
        [
          "Second draw is blue",
          "$P(B|R) = \\frac{2}{4}$; product $= \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10} = 0.3$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-11",
      difficulty: "advanced",
      prompt:
        "A fair coin is tossed 4 times. Find the probability of exactly 2 heads.",
      answer: num(0.375),
      finalAnswer: "$\\frac{3}{8} = 0.375$",
      steps: [
        [
          "Apply the binomial formula",
          "$P(X=2) = \\binom{4}{2}\\left(\\frac12\\right)^4 = 6 \\times \\frac{1}{16}$.",
          "M1",
        ],
        ["Evaluate", "$= \\frac{6}{16} = \\frac{3}{8} = 0.375$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-prob-12",
      difficulty: "advanced",
      prompt:
        "Three dice are thrown. Find the probability that at least one shows a six.",
      answer: num(0.4212962963, undefined, 0.001),
      finalAnswer: "$1 - \\left(\\frac{5}{6}\\right)^3 \\approx 0.421$",
      steps: [
        [
          "Use the complement",
          "$P(\\text{no six}) = \\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}$.",
          "M1",
        ],
        [
          "Subtract from 1",
          "$P(\\text{at least one six}) = 1 - \\frac{125}{216} = \\frac{91}{216} \\approx 0.421$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-prob-13",
      "standard",
      "Given $P(A) = 0.6$, $P(B) = 0.5$, $P(A \\cap B) = 0.3$, find $P(A \\cup B)$.",
      num(0.8),
      "$0.8$",
      ["$0.6 + 0.5 - 0.3 = 0.8$."],
    ),
    q1(
      "kcmath3-b-prob-14",
      "standard",
      "Can two events with $P(A) = 0.7$ and $P(B) = 0.5$ be mutually exclusive?",
      text(["No", "no, their probabilities sum to more than 1", "impossible"]),
      "No",
      [
        "Mutually exclusive events need $P(A) + P(B) \\le 1$; here $0.7 + 0.5 = 1.2 > 1$.",
      ],
    ),
    bq({
      key: "kcmath3-b-prob-15",
      difficulty: "advanced",
      prompt:
        "Given $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \\cap B) = 0.2$, determine whether $A$ and $B$ are independent.",
      answer: text([
        "Yes, independent",
        "yes they are independent",
        "independent",
      ]),
      finalAnswer: "Yes, they are independent",
      steps: [
        ["Test independence", "Check whether $P(A)P(B) = P(A \\cap B)$.", "M1"],
        [
          "Compare",
          "$0.4 \\times 0.5 = 0.2 = P(A \\cap B)$, so the events are independent.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-prob-16",
      "standard",
      "Given $P(A) = 0.4$, $P(B) = 0.5$, $P(A \\cap B) = 0.2$, find $P(A|B)$.",
      num(0.4),
      "$0.4$",
      ["$P(A|B) = \\frac{0.2}{0.5} = 0.4$."],
    ),
    bq({
      key: "kcmath3-b-prob-17",
      difficulty: "advanced",
      prompt:
        "In a class, $P(\\text{plays football}) = 0.3$, $P(\\text{plays netball}) = 0.5$ and $P(\\text{plays both}) = 0.1$. Find the probability a student plays football or netball.",
      answer: num(0.7),
      finalAnswer: "$0.7$",
      steps: [
        ["Apply the addition rule", "$P(F \\cup N) = 0.3 + 0.5 - 0.1$.", "M1"],
        ["Evaluate", "$= 0.7$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-prob-18",
      "advanced",
      "A biased coin has $P(\\text{head}) = 0.6$. Find the probability of no heads in 3 tosses.",
      num(0.064),
      "$0.064$",
      ["All tails: $(0.4)^3 = 0.064$."],
    ),
    q1(
      "kcmath3-b-prob-19",
      "advanced",
      "A machine produces defective items with probability $0.05$. In $10$ items, the probability of zero defectives is approximately:",
      num(0.5987369392, undefined, 0.001),
      "$0.95^{10} \\approx 0.599$",
      ["$(1 - 0.05)^{10} = 0.95^{10} \\approx 0.599$."],
    ),
    bq({
      key: "kcmath3-b-prob-20",
      difficulty: "advanced",
      prompt:
        "A bag has 4 red and 6 blue counters. Two are drawn without replacement. Find the probability both are red.",
      answer: num(0.1333333333, undefined, 0.001),
      finalAnswer: "$\\frac{2}{15} \\approx 0.133$",
      steps: [
        [
          "Multiply sequential probabilities",
          "$P(R_1) = \\frac{4}{10}$; after removing one red, $P(R_2|R_1) = \\frac{3}{9}$.",
          "M1",
        ],
        [
          "Multiply",
          "$\\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15} \\approx 0.133$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-prob-21",
      "advanced",
      "Given $P(A) = 0.7$, $P(B) = 0.6$ and $P(A \\cup B) = 0.9$, find $P(A \\cap B)$.",
      num(0.4),
      "$0.4$",
      ["$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.7 + 0.6 - 0.9 = 0.4$."],
    ),
    bq({
      key: "kcmath3-b-prob-22",
      difficulty: "advanced",
      prompt:
        "A fair die is rolled twice. Find the probability that the sum of the two numbers is $7$.",
      answer: num(0.1666666667, undefined, 0.001),
      finalAnswer: "$\\frac{1}{6} \\approx 0.167$",
      steps: [
        [
          "List favourable outcomes",
          "$(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ — six out of $36$.",
          "M1",
        ],
        [
          "Write the probability",
          "$\\frac{6}{36} = \\frac{1}{6} \\approx 0.167$.",
          "A1",
        ],
      ],
    }),
  ],
});

const mensuration3D = makeConcept({
  slug: "mensuration-spheres-frustums-and-composite-solids",
  title: "Mensuration: spheres, frustums and composite solids",
  summary:
    "Calculate volumes and surface areas of spheres, cones, cylinders and frustums, and combine solids to solve composite-shape problems.",
  lesson: {
    objectives: [
      "Find volumes and surface areas of spheres, cones and cylinders",
      "Apply the frustum formulae for volume and curved surface area",
      "Solve problems involving composite solids and density",
    ],
    explanation: [
      "A sphere of radius $r$ has volume $V = \\frac{4}{3}\\pi r^3$ and surface area $A = 4\\pi r^2$; a hemisphere is half of each. A cone has $V = \\frac{1}{3}\\pi r^2 h$, curved surface area $\\pi r l$ (where $l$ is the slant height, $l = \\sqrt{r^2 + h^2}$) and total surface area $\\pi r l + \\pi r^2$. A cylinder has $V = \\pi r^2 h$ and total surface area $2\\pi r^2 + 2\\pi r h$ (or $\\pi r^2 + 2\\pi r h$ if open-topped).",
      "A frustum is the part of a cone between two parallel circular faces with radii $R$ and $r$ and perpendicular height $h$: $V = \\frac{1}{3}\\pi h(R^2 + Rr + r^2)$ and curved surface area $= \\pi(R + r)l$, where $l = \\sqrt{h^2 + (R-r)^2}$.",
      "Composite solids are handled by adding or subtracting component volumes and areas. Density problems use $\\text{mass} = \\text{volume} \\times \\text{density}$, and melting problems use conservation of volume.",
    ],
    keyFacts: [
      {
        title: "Sphere",
        statement: "$V = \\frac{4}{3}\\pi r^3$; $A = 4\\pi r^2$.",
      },
      {
        title: "Cone",
        statement: "$V = \\frac{1}{3}\\pi r^2 h$; curved area $= \\pi r l$.",
      },
      {
        title: "Frustum",
        statement:
          "$V = \\frac{1}{3}\\pi h(R^2 + Rr + r^2)$; curved area $= \\pi(R+r)l$ with $l = \\sqrt{h^2 + (R-r)^2}$.",
      },
      {
        title: "Cylinder",
        statement:
          "$V = \\pi r^2 h$; total surface area $= 2\\pi r^2 + 2\\pi r h$.",
      },
    ],
    workedExample: {
      problem: "Find the volume of a sphere of radius $3$ cm.",
      steps: [
        "$V = \\frac{4}{3}\\pi (3)^3 = \\frac{4}{3}\\pi \\times 27 = 36\\pi$.",
        "$\\approx 113.1$ cm³.",
      ],
      answer: "$36\\pi \\approx 113.1$ cm³",
    },
    commonMistakes: [
      "Using diameter instead of radius in the formulae",
      "Forgetting to halve volume and surface area for a hemisphere",
      "Using the cone formula $\\frac{1}{3}\\pi r^2 h$ for a frustum",
      "Adding surface areas without removing the shared face in composite solids",
    ],
    realLifeLink:
      "Spherical tanks, conical funnels, frustum-shaped buckets and composite machine parts are everyday applications of these formulae.",
  },
  principles: [
    {
      kind: "formula",
      title: "Sphere and cone",
      statement:
        "$V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3$; $V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h$; cone curved area $= \\pi r l$.",
    },
    {
      kind: "formula",
      title: "Frustum",
      statement:
        "$V = \\frac{1}{3}\\pi h(R^2 + Rr + r^2)$; curved surface area $= \\pi(R+r)l$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-men-01",
      "foundation",
      "Find the volume of a cube of side $5$ cm.",
      num(125, "cm³"),
      "$125$ cm³",
      ["$V = 5^3 = 125$ cm³."],
    ),
    q1(
      "kcmath3-b-men-02",
      "foundation",
      "Find the surface area of a cube of side $4$ cm.",
      num(96, "cm²"),
      "$96$ cm²",
      ["$6 \\times 16 = 96$ cm²."],
    ),
    q1(
      "kcmath3-b-men-03",
      "foundation",
      "Find the volume of a cylinder with radius $2$ cm and height $5$ cm.",
      num(20 * Math.PI, "cm³", 0.01),
      "$20\\pi \\approx 62.8$ cm³",
      ["$V = \\pi r^2 h = \\pi \\times 4 \\times 5 = 20\\pi$ cm³."],
    ),
    bq({
      key: "kcmath3-b-men-04",
      difficulty: "standard",
      prompt:
        "Find the volume of a sphere of radius $3$ cm, leaving your answer in terms of $\\pi$.",
      answer: num(36 * Math.PI, "cm³", 0.01),
      finalAnswer: "$36\\pi$ cm³",
      steps: [
        ["Apply the sphere formula", "$V = \\frac{4}{3}\\pi (3)^3$.", "M1"],
        ["Simplify", "$= \\frac{4}{3}\\pi \\times 27 = 36\\pi$ cm³.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-men-05",
      difficulty: "standard",
      prompt:
        "Find the curved surface area of a cone with radius $3$ cm and slant height $5$ cm.",
      answer: num(15 * Math.PI, "cm²", 0.01),
      finalAnswer: "$15\\pi$ cm²",
      steps: [
        [
          "Apply $\\pi r l$",
          "Curved surface area $= \\pi \\times 3 \\times 5$.",
          "M1",
        ],
        ["Simplify", "$= 15\\pi$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-men-06",
      difficulty: "standard",
      prompt: "Find the volume of a cone with radius $3$ cm and height $8$ cm.",
      answer: num(24 * Math.PI, "cm³", 0.01),
      finalAnswer: "$24\\pi$ cm³",
      steps: [
        [
          "Apply $V = \\frac{1}{3}\\pi r^2 h$",
          "$V = \\frac{1}{3}\\pi \\times 9 \\times 8$.",
          "M1",
        ],
        ["Simplify", "$= 24\\pi$ cm³.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-men-07",
      "standard",
      "What is the volume of a hemisphere of radius $6$ cm?",
      num(144 * Math.PI, "cm³", 0.01),
      "$144\\pi$ cm³",
      [
        "Half the sphere: $\\frac{1}{2} \\times \\frac{4}{3}\\pi (6)^3 = \\frac{1}{2} \\times 288\\pi = 144\\pi$ cm³.",
      ],
    ),
    bq({
      key: "kcmath3-b-men-08",
      difficulty: "standard",
      prompt: "A hemispherical bowl has radius $3$ cm. Find its volume.",
      answer: num(18 * Math.PI, "cm³", 0.01),
      finalAnswer: "$18\\pi$ cm³",
      steps: [
        [
          "Use half the sphere volume",
          "$V = \\frac{2}{3}\\pi r^3 = \\frac{2}{3}\\pi \\times 27$.",
          "M1",
        ],
        ["Simplify", "$= 18\\pi$ cm³.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-men-09",
      "standard",
      "Find the total surface area of a cone with radius $3$ cm, height $4$ cm (slant height $5$ cm).",
      num(24 * Math.PI, "cm²", 0.01),
      "$24\\pi$ cm²",
      ["Total $= \\pi r l + \\pi r^2 = 15\\pi + 9\\pi = 24\\pi$ cm²."],
    ),
    q1(
      "kcmath3-b-men-10",
      "standard",
      "An open-top cylindrical tank has radius $3$ m and height $7$ m. Find the area of metal needed.",
      num(51 * Math.PI, "m²", 0.01),
      "$51\\pi$ m²",
      ["Open top: $\\pi r^2 + 2\\pi r h = 9\\pi + 42\\pi = 51\\pi$ m²."],
    ),
    bq({
      key: "kcmath3-b-men-11",
      difficulty: "advanced",
      prompt:
        "A frustum has radii $R = 5$ cm, $r = 3$ cm and height $h = 4$ cm. Find its volume.",
      answer: num((196 * Math.PI) / 3, "cm³", 0.1),
      finalAnswer: "$\\frac{196\\pi}{3} \\approx 205.3$ cm³",
      steps: [
        [
          "Apply the frustum formula",
          "$V = \\frac{1}{3}\\pi \\times 4 \\times (25 + 15 + 9)$.",
          "M1",
        ],
        [
          "Simplify",
          "$= \\frac{4\\pi}{3} \\times 49 = \\frac{196\\pi}{3} \\approx 205.3$ cm³.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-men-12",
      difficulty: "advanced",
      prompt:
        "For the same frustum ($R = 5$, $r = 3$, $h = 4$), find the slant height $l$ and the curved surface area.",
      answer: num(16 * Math.PI * Math.sqrt(5), "cm²", 0.1),
      finalAnswer: "$16\\pi\\sqrt{5}$ cm²",
      steps: [
        [
          "Find the slant height",
          "$l = \\sqrt{h^2 + (R-r)^2} = \\sqrt{16 + 4} = 2\\sqrt{5}$.",
          "M1",
        ],
        [
          "Apply curved surface area",
          "$A = \\pi(R + r)l = \\pi \\times 8 \\times 2\\sqrt{5} = 16\\pi\\sqrt{5}$ cm².",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-men-13",
      difficulty: "advanced",
      prompt:
        "A solid is made by joining a hemisphere of radius $3$ cm to a cylinder of radius $3$ cm and height $4$ cm. Find the total volume.",
      answer: num(54 * Math.PI, "cm³", 0.01),
      finalAnswer: "$54\\pi$ cm³",
      steps: [
        [
          "Add the volumes",
          "Hemisphere $= 18\\pi$; cylinder $= \\pi \\times 9 \\times 4 = 36\\pi$.",
          "M1",
        ],
        ["Sum", "$18\\pi + 36\\pi = 54\\pi$ cm³.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-men-14",
      "advanced",
      "A sphere has volume $\\frac{4}{3}\\pi r^3$. If its radius is doubled, by what factor does the volume increase?",
      num(8),
      "$8$ times",
      ["Volume scales as $r^3$: $2^3 = 8$."],
    ),
    bq({
      key: "kcmath3-b-men-15",
      difficulty: "advanced",
      prompt:
        "A cube of side $6$ cm is melted and recast into spheres of radius $1$ cm. Find the number of spheres made (take $\\pi = \\frac{22}{7}$).",
      answer: num(51),
      finalAnswer: "$51$ spheres",
      steps: [
        [
          "Equate volumes",
          "Cube volume $216$ cm³; sphere volume $= \\frac{4}{3} \\times \\frac{22}{7} = \\frac{88}{21}$ cm³.",
          "M1",
        ],
        [
          "Divide",
          "$216 \\div \\frac{88}{21} = 216 \\times \\frac{21}{88} = 51$ spheres.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-men-16",
      "advanced",
      "A solid iron sphere of radius $3$ cm has density $7.8$ g/cm³. Find its mass (use $\\pi = 3.14$).",
      num(881.64, "g", 0.5),
      "$\\approx 882$ g",
      [
        "Volume $= 36\\pi \\approx 113.04$ cm³; mass $= 113.04 \\times 7.8 \\approx 882$ g.",
      ],
    ),
    bq({
      key: "kcmath3-b-men-17",
      difficulty: "advanced",
      prompt:
        "A cone of height $9$ cm and base radius $6$ cm is cut by a plane parallel to the base at half its height. Find the volume of the frustum (top radius $3$ cm).",
      answer: num(94.5 * Math.PI, "cm³", 0.01),
      finalAnswer: "$94.5\\pi$ cm³",
      steps: [
        [
          "Apply the frustum formula with $h = 4.5$",
          "$V = \\frac{1}{3}\\pi \\times 4.5 \\times (36 + 18 + 9) = 1.5\\pi \\times 63$.",
          "M1",
        ],
        ["Evaluate", "$= 94.5\\pi$ cm³.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-men-18",
      "advanced",
      "Find the space diagonal of a cube of side $4$ cm.",
      num(4 * Math.sqrt(3), "cm", 0.01),
      "$4\\sqrt{3}$ cm",
      ["Space diagonal $= \\sqrt{3} \\times \\text{side} = 4\\sqrt{3}$ cm."],
    ),
    bq({
      key: "kcmath3-b-men-19",
      difficulty: "advanced",
      prompt:
        "A closed cylindrical tin has radius $2$ cm and height $6$ cm. Find the area of metal sheet needed to make it.",
      answer: num(32 * Math.PI, "cm²", 0.01),
      finalAnswer: "$32\\pi$ cm²",
      steps: [
        [
          "Apply total surface area",
          "$A = 2\\pi r^2 + 2\\pi r h = 2\\pi(4) + 2\\pi(12)$.",
          "M1",
        ],
        ["Simplify", "$= 8\\pi + 24\\pi = 32\\pi$ cm².", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-men-20",
      "advanced",
      "What is the ratio of the volume of a hemisphere to the volume of the full sphere of the same radius?",
      num(0.5),
      "$1:2$",
      ["The hemisphere is exactly half the sphere."],
    ),
  ],
});

const trigonometryDeep = makeConcept({
  slug: "trigonometry-identities-compound-angles-and-3d",
  title:
    "Trigonometry: identities, compound angles, equations and 3-D problems",
  summary:
    "Use the Pythagorean identity, compound angle formulae, solve trigonometric equations and apply trigonometry in three dimensions with the sine and cosine rules.",
  lesson: {
    objectives: [
      "Use $\\sin^2\\theta + \\cos^2\\theta = 1$ and related identities",
      "Apply compound angle formulae for $\\sin(A \\pm B)$ and $\\cos(A \\pm B)$",
      "Solve trigonometric equations in a given interval",
      "Apply the sine rule, cosine rule and 3-D angle problems",
    ],
    explanation: [
      "The fundamental identity is $\\sin^2\\theta + \\cos^2\\theta = 1$, with $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$. Given one ratio you can find the others, choosing signs from the quadrant. Compound angle formulae expand sums: $\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B$ and $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$, which give exact values such as $\\sin 75° = \\sin(45° + 30°) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.",
      "Trigonometric equations are solved by finding all angles in $[0°, 360°)$ (or the stated interval) whose ratio matches. For $\\sin x = k$ there are two solutions, $\\theta$ and $180° - \\theta$; for $\\cos x = k$ they are $\\theta$ and $360° - \\theta$; for $\\tan x = k$ they are $\\theta$ and $180° + \\theta$.",
      "For non-right-angled triangles, the sine rule $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$ handles side-angle pairs, and the cosine rule $a^2 = b^2 + c^2 - 2bc\\cos A$ handles two sides and the included angle (or three sides). The area is $\\frac{1}{2}ab\\sin C$. In 3-D problems, decompose the figure into right-angled triangles using perpendiculars.",
    ],
    keyFacts: [
      {
        title: "Pythagorean identity",
        statement:
          "$\\sin^2\\theta + \\cos^2\\theta = 1$; $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$.",
      },
      {
        title: "Compound angles",
        statement:
          "$\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B$; $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$.",
      },
      {
        title: "Sine rule",
        statement:
          "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.",
      },
      {
        title: "Cosine rule",
        statement:
          "$a^2 = b^2 + c^2 - 2bc\\cos A$; area $= \\frac{1}{2}ab\\sin C$.",
      },
    ],
    workedExample: {
      problem: "Find the exact value of $\\sin 75°$.",
      steps: [
        "$\\sin 75° = \\sin(45° + 30°) = \\sin 45°\\cos 30° + \\cos 45°\\sin 30°$.",
        "$= \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.",
      ],
      answer: "$\\frac{\\sqrt{6} + \\sqrt{2}}{4} \\approx 0.966$",
    },
    commonMistakes: [
      "Forgetting the second solution when solving trig equations in $[0°, 360°)$",
      "Using degrees when the calculator is in radian mode",
      "Applying the sine rule when the given angle is not opposite a known side",
      "Taking the negative square root without checking the quadrant",
    ],
    realLifeLink:
      "Navigation bearings, satellite dish angles, structural loading and alternating current waveforms all rely on these trigonometric tools.",
  },
  principles: [
    {
      kind: "formula",
      title: "Identities",
      statement:
        "$\\sin^2\\theta + \\cos^2\\theta = 1$; compound angle formulae for $\\sin(A\\pm B)$ and $\\cos(A\\pm B)$.",
    },
    {
      kind: "formula",
      title: "Sine and cosine rules",
      statement:
        "$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$; $a^2 = b^2 + c^2 - 2bc\\cos A$; area $= \\frac{1}{2}ab\\sin C$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-trig-01",
      "foundation",
      "If $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is acute, find $\\cos\\theta$.",
      num(0.8),
      "$\\frac{4}{5} = 0.8$",
      [
        "$\\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$.",
      ],
    ),
    q1(
      "kcmath3-b-trig-02",
      "foundation",
      "Find the exact value of $\\tan 45°$.",
      num(1),
      "$1$",
      ["$\\tan 45° = 1$."],
    ),
    q1(
      "kcmath3-b-trig-03",
      "foundation",
      "In a $3$-$4$-$5$ right-angled triangle, for the angle opposite the side $3$, state $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
      text(["$\\sin=3/5$, $\\cos=4/5$, $\\tan=3/4$", "3/5, 4/5, 3/4"]),
      "$\\sin\\theta = \\frac{3}{5}$, $\\cos\\theta = \\frac{4}{5}$, $\\tan\\theta = \\frac{3}{4}$",
      ["Opposite $=3$, adjacent $=4$, hypotenuse $=5$."],
    ),
    q1(
      "kcmath3-b-trig-04",
      "standard",
      "Find the exact value of $\\sin 60°$.",
      text(["$\\frac{\\sqrt{3}}{2}$", "√3/2", "0.866"]),
      "$\\frac{\\sqrt{3}}{2}$",
      ["$\\sin 60° = \\frac{\\sqrt{3}}{2}$."],
    ),
    q1(
      "kcmath3-b-trig-05",
      "standard",
      "Find the exact value of $\\cos 150°$.",
      num(-0.8660254038, undefined, 0.001),
      "$-\\frac{\\sqrt{3}}{2}$",
      ["$\\cos 150° = -\\cos 30° = -\\frac{\\sqrt{3}}{2}$."],
    ),
    q1(
      "kcmath3-b-trig-06",
      "standard",
      "Given $\\cos\\theta = \\frac{5}{13}$ and $\\theta$ acute, find $\\tan\\theta$.",
      num(2.4),
      "$\\frac{12}{5} = 2.4$",
      ["$\\sin\\theta = \\frac{12}{13}$; $\\tan\\theta = \\frac{12}{5}$."],
    ),
    bq({
      key: "kcmath3-b-trig-07",
      difficulty: "standard",
      prompt: "Solve $\\sin x = \\frac{1}{2}$ for $0° \\le x \\le 360°$.",
      answer: text(["$x = 30°$ or $x = 150°$", "30 and 150", "30°,150°"]),
      finalAnswer: "$x = 30°$ or $x = 150°$",
      steps: [
        [
          "Find the principal value",
          "$\\sin x = \\frac{1}{2}$ at $x = 30°$.",
          "M1",
        ],
        ["Add the second-quadrant solution", "$180° - 30° = 150°$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-trig-08",
      difficulty: "standard",
      prompt: "Solve $\\cos x = -\\frac{1}{2}$ for $0° \\le x \\le 360°$.",
      answer: text(["$x = 120°$ or $x = 240°$", "120 and 240", "120°,240°"]),
      finalAnswer: "$x = 120°$ or $x = 240°$",
      steps: [
        [
          "Find the principal value",
          "$\\cos x = -\\frac{1}{2}$ first at $x = 120°$.",
          "M1",
        ],
        ["Add the fourth-quadrant solution", "$360° - 120° = 240°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-trig-09",
      "standard",
      "Solve $\\tan x = 1$ for $0° \\le x \\le 360°$.",
      text(["$x = 45°$ or $x = 225°$", "45 and 225", "45°,225°"]),
      "$x = 45°$ or $x = 225°$",
      ["$\\tan x = 1$ at $45°$ and $45° + 180° = 225°$."],
    ),
    bq({
      key: "kcmath3-b-trig-10",
      difficulty: "advanced",
      prompt: "Find the exact value of $\\sin 75°$.",
      answer: num(0.9659258263, undefined, 0.001),
      finalAnswer: "$\\frac{\\sqrt{6}+\\sqrt{2}}{4} \\approx 0.966$",
      steps: [
        [
          "Use the compound angle formula",
          "$\\sin 75° = \\sin(45°+30°) = \\sin45°\\cos30° + \\cos45°\\sin30°$.",
          "M1",
        ],
        [
          "Evaluate exactly",
          "$= \\frac{\\sqrt{6}+\\sqrt{2}}{4} \\approx 0.966$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-trig-11",
      "advanced",
      "Find the exact value of $\\cos 15°$.",
      text(["$\\frac{\\sqrt{6}+\\sqrt{2}}{4}$", "(√6+√2)/4"]),
      "$\\frac{\\sqrt{6}+\\sqrt{2}}{4}$",
      [
        "$\\cos 15° = \\cos(45°-30°) = \\cos45°\\cos30° + \\sin45°\\sin30° = \\frac{\\sqrt{6}+\\sqrt{2}}{4}$.",
      ],
    ),
    bq({
      key: "kcmath3-b-trig-12",
      difficulty: "advanced",
      prompt: "Solve $2\\sin x = \\sqrt{3}$ for $0° \\le x \\le 360°$.",
      answer: text(["$x = 60°$ or $x = 120°$", "60 and 120", "60°,120°"]),
      finalAnswer: "$x = 60°$ or $x = 120°$",
      steps: [
        [
          "Isolate $\\sin x$",
          "$\\sin x = \\frac{\\sqrt{3}}{2}$, principal value $60°$.",
          "M1",
        ],
        ["Add the supplementary solution", "$180° - 60° = 120°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-trig-13",
      "advanced",
      "Solve $\\sin x = \\cos x$ for $0° < x < 360°$.",
      text(["$x = 45°$ or $x = 225°$", "45 and 225", "45°,225°"]),
      "$x = 45°$ or $x = 225°$",
      ["Dividing by $\\cos x$ gives $\\tan x = 1$, so $x = 45°$ or $225°$."],
    ),
    q1(
      "kcmath3-b-trig-14",
      "standard",
      "State the compound angle formula for $\\sin(A + B)$.",
      text(["$\\sin A\\cos B + \\cos A\\sin B$", "sinAcosB+cosAsinB"]),
      "$\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B$",
      ["This is the standard compound angle formula."],
    ),
    bq({
      key: "kcmath3-b-trig-15",
      difficulty: "standard",
      prompt:
        "In triangle $ABC$, $A = 40°$, $B = 60°$ and $a = 8$ cm. Use the sine rule to find $b$.",
      answer: num(10.7703296143, "cm", 0.01),
      finalAnswer: "$b \\approx 10.77$ cm",
      steps: [
        [
          "Apply the sine rule",
          "$\\frac{b}{\\sin 60°} = \\frac{8}{\\sin 40°}$.",
          "M1",
        ],
        [
          "Solve",
          "$b = \\frac{8 \\sin 60°}{\\sin 40°} \\approx 10.77$ cm.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-b-trig-16",
      difficulty: "advanced",
      prompt:
        "In triangle $ABC$, $a = 5$, $b = 7$ and $C = 60°$. Use the cosine rule to find $c$.",
      answer: num(Math.sqrt(39), "cm", 0.01),
      finalAnswer: "$c = \\sqrt{39} \\approx 6.24$ cm",
      steps: [
        [
          "Apply the cosine rule",
          "$c^2 = 25 + 49 - 2(5)(7)\\cos 60° = 74 - 35 = 39$.",
          "M1",
        ],
        ["Take the root", "$c = \\sqrt{39} \\approx 6.24$ cm.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-trig-17",
      "standard",
      "In a triangle with sides $a = 3$, $b = 4$, $c = 5$, find angle $A$ (opposite side $a$).",
      num(36.86989765, "°", 0.01),
      "$A \\approx 36.87°$",
      [
        "$\\cos A = \\frac{16 + 25 - 9}{2 \\times 4 \\times 5} = \\frac{32}{40} = 0.8$, so $A \\approx 36.87°$.",
      ],
    ),
    bq({
      key: "kcmath3-b-trig-18",
      difficulty: "standard",
      prompt:
        "Find the area of a triangle with two sides $6$ cm and $8$ cm and included angle $30°$.",
      answer: num(12, "cm²"),
      finalAnswer: "$12$ cm²",
      steps: [
        [
          "Apply $\\frac{1}{2}ab\\sin C$",
          "$\\text{Area} = \\frac{1}{2} \\times 6 \\times 8 \\times \\sin 30°$.",
          "M1",
        ],
        ["Evaluate", "$= 24 \\times 0.5 = 12$ cm².", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-b-trig-19",
      difficulty: "advanced",
      prompt:
        "From a point $P$ on level ground, the angle of elevation to the top of a $15$ m pole is $40°$. Find the distance from $P$ to the base of the pole.",
      answer: num(17.8954823446, "m", 0.01),
      finalAnswer: "$d \\approx 17.9$ m",
      steps: [
        [
          "Set up the ratio",
          "$\\tan 40° = \\frac{15}{d}$, so $d = \\frac{15}{\\tan 40°}$.",
          "M1",
        ],
        ["Evaluate", "$d \\approx 17.9$ m.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-trig-20",
      "advanced",
      "A tower $20$ m high is observed from a point on the ground with an angle of depression of $30°$. Find the distance from the observer to the base of the tower.",
      num(34.6410161514, "m", 0.01),
      "$d = 20\\sqrt{3} \\approx 34.6$ m",
      [
        "$\\tan 30° = \\frac{20}{d}$, so $d = \\frac{20}{\\tan 30°} = 20\\sqrt{3} \\approx 34.6$ m.",
      ],
    ),
    q1(
      "kcmath3-b-trig-21",
      "advanced",
      "If $\\sin\\theta = \\frac{5}{13}$ and $\\theta$ is obtuse, find $\\cos\\theta$.",
      num(-0.9230769231, undefined, 0.001),
      "$\\cos\\theta = -\\frac{12}{13}$",
      [
        "$\\cos\\theta = \\pm\\sqrt{1 - \\frac{25}{169}} = \\pm\\frac{12}{13}$; obtuse means negative: $-\\frac{12}{13}$.",
      ],
    ),
    bq({
      key: "kcmath3-b-trig-22",
      difficulty: "advanced",
      prompt:
        "In triangle $ABC$, $a = 8$, $c = 5$ and $B = 60°$. Find side $b$ using the cosine rule.",
      answer: num(Math.sqrt(49), "cm", 0.01),
      finalAnswer: "$b = 7$ cm",
      steps: [
        [
          "Apply the cosine rule for $b^2$",
          "$b^2 = 64 + 25 - 2(8)(5)\\cos 60° = 89 - 40 = 49$.",
          "M1",
        ],
        ["Take the root", "$b = 7$ cm.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-trig-23",
      "advanced",
      "Which is the correct statement of the compound angle formula for $\\cos(A - B)$?",
      mcq(
        [
          "$\\cos A\\cos B + \\sin A\\sin B$",
          "$\\cos A\\cos B - \\sin A\\sin B$",
          "$\\sin A\\cos B - \\cos A\\sin B$",
          "$\\cos A\\sin B + \\sin A\\cos B$",
        ],
        0,
      ),
      "$\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$",
      ["The cosine of a difference has both terms positive."],
    ),
    bq({
      key: "kcmath3-b-trig-24",
      difficulty: "advanced",
      prompt:
        "A vertical pole $AB$ stands on horizontal ground. From a point $C$ $30$ m from the base, the angle of elevation to the top is $60°$. Find the height of the pole.",
      answer: num(30 * Math.sqrt(3), "m", 0.01),
      finalAnswer: "$h = 30\\sqrt{3} \\approx 52.0$ m",
      steps: [
        ["Set up the ratio", "$\\tan 60° = \\frac{h}{30}$.", "M1"],
        ["Evaluate", "$h = 30\\sqrt{3} \\approx 52.0$ m.", "A1"],
      ],
    }),
  ],
});

const circleTheoremsDeep = makeConcept({
  slug: "circle-theorems-in-depth",
  title: "Circle theorems in depth",
  summary:
    "Apply circle theorems — angles at centre and circumference, same segment, semicircle, cyclic quadrilaterals, tangents and the alternate segment theorem — to multi-step problems.",
  lesson: {
    objectives: [
      "Relate angles at the centre and circumference",
      "Apply same-segment, semicircle and cyclic quadrilateral theorems",
      "Use tangent properties including the alternate segment theorem",
      "Solve multi-step circle geometry problems",
    ],
    explanation: [
      "The angle at the centre is twice the angle at the circumference subtended by the same arc: if $\\angle AOB = 2\\theta$ at the centre, then $\\angle ACB = \\theta$ on the major arc. Angles in the same segment are equal; the angle in a semicircle is $90°$; opposite angles of a cyclic quadrilateral sum to $180°$, and an exterior angle equals the interior opposite angle.",
      "A tangent is perpendicular to the radius at the point of contact, and tangents drawn from an external point are equal in length. The alternate segment theorem states that the angle between a tangent and a chord through the contact point equals the angle the chord subtends in the alternate segment.",
      "For two tangents from an external point $T$ touching at $A$ and $B$, $TA = TB$ and $\\angle AOB = 180° - \\angle ATB$ (since $OAT$ and $OBT$ are right angles).",
    ],
    keyFacts: [
      {
        title: "Centre and circumference",
        statement:
          "Angle at centre $= 2 \\times$ angle at circumference on the same arc.",
      },
      {
        title: "Semicircle",
        statement: "The angle in a semicircle is $90°$.",
      },
      {
        title: "Cyclic quadrilateral",
        statement:
          "Opposite angles sum to $180°$; exterior angle equals interior opposite angle.",
      },
      {
        title: "Tangents",
        statement:
          "Tangent $\\perp$ radius at contact; tangents from an external point are equal; alternate segment theorem.",
      },
    ],
    workedExample: {
      problem:
        "The angle at the centre subtended by chord $AB$ is $110°$. Find the angle at the circumference on the major arc.",
      steps: [
        "Angle at centre $= 110°$; angle at circumference on the major arc $= \\frac{110°}{2}$.",
        "$= 55°$.",
      ],
      answer: "$55°$",
    },
    commonMistakes: [
      "Using the reflex angle at the centre instead of the smaller one",
      "Forgetting that angles in the same segment must be on the same side of the chord",
      "Assuming a tangent meets the radius at any angle",
      "Mixing up the alternate segment with the corresponding segment",
    ],
    realLifeLink:
      "Circular arches, domes, gear designs and navigation by bearings all exploit these angle relationships.",
  },
  principles: [
    {
      kind: "law",
      title: "Centre angle theorem",
      statement:
        "The angle subtended at the centre is twice the angle subtended at the circumference by the same arc.",
    },
    {
      kind: "law",
      title: "Cyclic quadrilateral",
      statement:
        "Opposite angles of a cyclic quadrilateral are supplementary ($180°$).",
    },
    {
      kind: "law",
      title: "Alternate segment",
      statement:
        "The angle between a tangent and a chord equals the angle in the alternate segment.",
    },
  ],
  questions: [
    q1(
      "kcmath3-b-circ-01",
      "foundation",
      "The angle at the circumference subtended by an arc is $35°$. Find the angle at the centre subtended by the same arc.",
      num(70, "°"),
      "$70°$",
      ["Angle at centre $= 2 \\times 35° = 70°$."],
    ),
    q1(
      "kcmath3-b-circ-02",
      "foundation",
      "What is the angle in a semicircle?",
      num(90, "°"),
      "$90°$",
      ["The angle in a semicircle is always a right angle."],
    ),
    q1(
      "kcmath3-b-circ-03",
      "foundation",
      "Two angles in the same segment of a circle are:",
      mcq(["Equal", "Supplementary", "Complementary", "Unrelated"], 0),
      "Equal",
      ["Angles in the same segment are equal."],
    ),
    q1(
      "kcmath3-b-circ-04",
      "foundation",
      "The opposite angles of a cyclic quadrilateral sum to:",
      num(180, "°"),
      "$180°$",
      ["Opposite angles of a cyclic quadrilateral are supplementary."],
    ),
    q1(
      "kcmath3-b-circ-05",
      "foundation",
      "A tangent to a circle is perpendicular to:",
      mcq(
        [
          "Any chord",
          "The radius at the point of contact",
          "The diameter",
          "Another tangent always",
        ],
        1,
      ),
      "The radius at the point of contact",
      [
        "The tangent is perpendicular to the radius drawn to the point of contact.",
      ],
    ),
    bq({
      key: "kcmath3-b-circ-06",
      difficulty: "standard",
      prompt:
        "In a circle, the angle at the centre subtended by chord $AB$ is $110°$. Find the angle $ACB$ where $C$ is on the major arc.",
      answer: num(55, "°"),
      finalAnswer: "$\\angle ACB = 55°$",
      steps: [
        [
          "Apply the centre-angle theorem",
          "Angle at circumference $= \\frac{1}{2} \\times 110°$.",
          "M1",
        ],
        ["Evaluate", "$= 55°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-circ-07",
      "standard",
      "In a cyclic quadrilateral $ABCD$, $\\angle A = 80°$. Find $\\angle C$.",
      num(100, "°"),
      "$100°$",
      ["Opposite angles are supplementary: $180° - 80° = 100°$."],
    ),
    bq({
      key: "kcmath3-b-circ-08",
      difficulty: "standard",
      prompt:
        "$AB$ is a diameter of a circle and $C$ is a point on the circumference with $\\angle CAB = 35°$. Find $\\angle ACB$ and $\\angle ABC$.",
      answer: text(["$90°$ and $55°$", "90,55", "90° and 55°"]),
      finalAnswer: "$\\angle ACB = 90°$; $\\angle ABC = 55°$",
      steps: [
        [
          "Apply the semicircle theorem",
          "$\\angle ACB = 90°$ since $AB$ is a diameter.",
          "M1",
        ],
        [
          "Find the third angle",
          "$\\angle ABC = 180° - 90° - 35° = 55°$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-b-circ-09",
      "standard",
      "Tangents $PA$ and $PB$ are drawn from an external point $P$ to a circle touching at $A$ and $B$. State the relationship between $PA$ and $PB$.",
      text(["They are equal", "PA = PB", "equal in length"]),
      "$PA = PB$",
      ["Tangents from the same external point are equal in length."],
    ),
    q1(
      "kcmath3-b-circ-10",
      "standard",
      "State the alternate segment theorem.",
      text([
        "The angle between a tangent and a chord equals the angle in the alternate segment",
        "angle between tangent and chord = angle in alternate segment",
      ]),
      "Angle between tangent and chord $=$ angle in the alternate segment",
      ["This is the alternate segment theorem."],
    ),
    bq({
      key: "kcmath3-b-circ-11",
      difficulty: "advanced",
      prompt:
        "Tangents from an external point $T$ touch a circle (centre $O$) at $A$ and $B$, and $\\angle ATB = 60°$. Find $\\angle AOB$.",
      answer: num(120, "°"),
      finalAnswer: "$\\angle AOB = 120°$",
      steps: [
        [
          "Use the quadrilateral $OATB$",
          "$\\angle OAT = \\angle OBT = 90°$ (tangent $\\perp$ radius); angles sum to $360°$.",
          "M1",
        ],
        ["Solve", "$\\angle AOB = 360° - 90° - 90° - 60° = 120°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-circ-12",
      "advanced",
      "Point $C$ lies on the MINOR arc $AB$ of a circle where the minor arc subtends $110°$ at the centre. Find $\\angle ACB$.",
      num(125, "°"),
      "$125°$",
      [
        "The reflex angle at the centre is $360° - 110° = 250°$; half is $125°$.",
      ],
    ),
    bq({
      key: "kcmath3-b-circ-13",
      difficulty: "advanced",
      prompt:
        "A tangent at $P$ and a chord $PQ$ make an angle of $40°$. Find the angle subtended by chord $PQ$ in the alternate segment.",
      answer: num(40, "°"),
      finalAnswer: "$40°$",
      steps: [
        [
          "Apply the alternate segment theorem",
          "The angle between the tangent and chord equals the angle in the alternate segment.",
          "M1",
        ],
        ["State the result", "The angle is $40°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-circ-14",
      "advanced",
      "In cyclic quadrilateral $ABCD$, $\\angle BAD = 95°$. Find $\\angle BCD$.",
      num(85, "°"),
      "$85°$",
      ["Opposite angles are supplementary: $180° - 95° = 85°$."],
    ),
    bq({
      key: "kcmath3-b-circ-15",
      difficulty: "advanced",
      prompt:
        "From a point $13$ cm from the centre of a circle of radius $5$ cm, find the length of the tangent to the circle.",
      answer: num(12, "cm"),
      finalAnswer: "$12$ cm",
      steps: [
        [
          "Use Pythagoras on the right triangle",
          "Tangent$^2$ $= 13^2 - 5^2 = 169 - 25 = 144$.",
          "M1",
        ],
        ["Take the root", "Tangent length $= 12$ cm.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-circ-16",
      "advanced",
      "Two points $P$ and $Q$ on a circle subtend an angle of $65°$ at a point $R$ on the major arc. What angle do they subtend at a point $S$ also on the major arc?",
      num(65, "°"),
      "$65°$",
      ["Angles in the same segment are equal, so $\\angle PSQ = 65°$."],
    ),
    bq({
      key: "kcmath3-b-circ-17",
      difficulty: "advanced",
      prompt:
        "Chord $AB$ subtends $140°$ at the centre $O$. Find the angle subtended by $AB$ at a point $C$ on the major arc.",
      answer: num(70, "°"),
      finalAnswer: "$70°$",
      steps: [
        [
          "Apply the centre-angle theorem",
          "Angle at circumference on the major arc $= \\frac{140°}{2}$.",
          "M1",
        ],
        ["Evaluate", "$= 70°$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-b-circ-18",
      "advanced",
      "The exterior angle of a cyclic quadrilateral at vertex $A$ is $110°$. Find the interior angle at $A$ and the interior opposite angle.",
      text(["Interior $70°$; opposite interior $110°$", "70 and 110"]),
      "Interior angle $70°$; interior opposite angle $110°$",
      [
        "Exterior and interior angles at $A$ are supplementary ($180° - 110° = 70°$); the exterior angle equals the interior opposite angle ($110°$).",
      ],
    ),
  ],
});

export const kcseMathF3ExpandB: StrandSeed[] = [
  {
    slug: "vectors-and-transformations",
    title: "Vectors and Transformations",
    subStrands: [
      {
        slug: "vectors",
        title: "Vectors",
        description:
          "Magnitude, unit vectors, scalar product, position vectors, section formula and collinearity.",
        concepts: [vectorsDeep],
      },
      {
        slug: "matrices-and-transformations",
        title: "Matrices and transformations",
        description:
          "Matrix arithmetic, determinants, inverses and linear transformations.",
        concepts: [matricesTransformations],
      },
    ],
  },
  {
    slug: "data-and-probability",
    title: "Data and Probability",
    subStrands: [
      {
        slug: "statistics-deep",
        title: "Statistics",
        description:
          "Dispersion, correlation, regression, ogives and sampling methods.",
        concepts: [statisticsDeep],
      },
      {
        slug: "probability-deep",
        title: "Probability",
        description:
          "Conditional probability, Venn diagrams and the binomial distribution.",
        concepts: [probabilityDeep],
      },
    ],
  },
  {
    slug: "geometry-and-trigonometry",
    title: "Geometry and Trigonometry",
    subStrands: [
      {
        slug: "mensuration-and-trigonometry",
        title: "Mensuration and trigonometry",
        description:
          "Spheres, frustums and composite solids; trig identities, compound angles, equations and 3-D problems.",
        concepts: [mensuration3D, trigonometryDeep],
      },
      {
        slug: "circle-theorems-deep",
        title: "Circle theorems",
        description:
          "Deeper applications of circle theorems including tangents and the alternate segment theorem.",
        concepts: [circleTheoremsDeep],
      },
    ],
  },
];
