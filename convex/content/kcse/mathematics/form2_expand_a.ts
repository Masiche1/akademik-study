import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 2 Mathematics expansion A.
 * Extends the existing strands with: number bases and number systems;
 * logarithms; arithmetic and geometric series; inequalities;
 * simultaneous equations; linear programming; and an introduction to
 * vectors. Question keys use the prefix kcmath2-a-. */

const numberBases = makeConcept({
  slug: "number-bases-and-number-systems",
  title: "Number bases and number systems",
  summary:
    "Understand place value in other bases, convert between bases and decimal, and add and subtract in binary.",
  lesson: {
    objectives: [
      "Write numbers in place value notation in bases other than ten",
      "Convert numbers from bases two, eight and sixteen to decimal",
      "Convert decimal numbers to other bases",
      "Add and subtract whole numbers in base two",
    ],
    explanation: [
      "The base of a number system tells how many different digits are used and the value of each place. In base ten the places are powers of ten. In base two (binary) only digits $0$ and $1$ are used and places are powers of two; in base eight (octal) digits $0$ to $7$ and powers of eight; in base sixteen (hexadecimal) digits $0$ to $9$ and letters $A=10$ to $F=15$ with powers of sixteen.",
      "To convert from any base to decimal, multiply each digit by its place value and add: $1011_2 = 1 \\times 2^3 + 0 \\times 2^2 + 1 \\times 2^1 + 1 \\times 2^0 = 11$. To convert from decimal to another base, divide repeatedly by the base and read the remainders in reverse order.",
      "In binary addition, carry when a column reaches $2$: $101_2 + 11_2 = 1000_2$. Subtraction borrows one unit from the next place, which is worth two units in binary.",
    ],
    keyFacts: [
      {
        title: "Place value",
        statement:
          "A digit in place $n$ of a base-$b$ number is worth $d \\times b^n$ in decimal.",
      },
      {
        title: "Base notation",
        statement:
          "The base is written as a subscript: $1011_2$ is binary, $27_{16}$ hexadecimal.",
      },
      {
        title: "Binary arithmetic",
        statement:
          "In binary, $1+1=10$; a carry of $1$ moves to the next place.",
      },
    ],
    workedExample: {
      problem: "Convert $1101_2$ to decimal.",
      steps: [
        "Write place values: $1 \\times 2^3 + 1 \\times 2^2 + 0 \\times 2^1 + 1 \\times 2^0$.",
        "Evaluate: $8 + 4 + 0 + 1$.",
        "$= 13$.",
      ],
      answer: "$13$",
    },
    commonMistakes: [
      "Reading the digits of a binary number as a decimal number, e.g. reading $101_2$ as one hundred and one",
      "Forgetting that the rightmost digit has place value $b^0 = 1$",
      "Writing remainders in the wrong order when converting to another base",
    ],
    realLifeLink:
      "Computers store all data in binary; hexadecimal is used for colours and memory addresses, and octal appears in file permissions on computers.",
  },
  principles: [
    {
      kind: "definition",
      title: "Base",
      statement:
        "The base of a number system is the number of digits used and the place value multiplier.",
    },
    {
      kind: "formula",
      title: "Place value expansion",
      statement:
        "Any number $d_n d_{n-1} \\ldots d_0$ in base $b$ equals the sum of $d_i b^i$ in decimal.",
    },
    {
      kind: "convention",
      title: "Hexadecimal digits",
      statement: "In base sixteen, $A=10, B=11, C=12, D=13, E=14, F=15$.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-base-01",
      "foundation",
      "How many different digits are used in base two (binary)?",
      num(2),
      "$2$ digits (0 and 1)",
      ["Binary uses only the digits $0$ and $1$, so there are $2$ digits."],
    ),
    q1(
      "kcmath2-a-base-02",
      "foundation",
      "Write the decimal number $23$ in binary.",
      text(["$10111$", "10111"]),
      "$10111_2$",
      ["$23 = 16+4+2+1 = 2^4+2^2+2^1+2^0$, giving $10111_2$."],
    ),
    q1(
      "kcmath2-a-base-03",
      "foundation",
      "Convert $1001_2$ to decimal.",
      num(9),
      "$9$",
      ["$1 \\times 8 + 0 + 0 + 1 \\times 1 = 9$."],
    ),
    q1(
      "kcmath2-a-base-04",
      "foundation",
      "What is the value of the digit $1$ in the number $1011_2$ that is three places from the right?",
      num(8),
      "$8$",
      ["Three places from the right is the $2^3$ place: $1 \\times 8 = 8$."],
    ),
    q1(
      "kcmath2-a-base-05",
      "foundation",
      "In which base can the digit $8$ NOT appear?",
      mcq(["Base ten", "Base eight", "Base two", "Base sixteen"], 2),
      "Base two",
      ["Base two uses only digits $0$ and $1$, so $8$ cannot appear."],
    ),
    q1(
      "kcmath2-a-base-06",
      "foundation",
      "Convert $12_{10}$ to binary.",
      text(["$1100$", "1100"]),
      "$1100_2$",
      ["$12 = 8+4 = 2^3+2^2$, giving $1100_2$."],
    ),
    q1(
      "kcmath2-a-base-07",
      "foundation",
      "What does the subscript $2$ in $101_2$ tell you?",
      mcq(["the base", "base two", "number base"], 0),
      "The number is in base two",
      ["The subscript shows the base of the number system."],
    ),
    q1(
      "kcmath2-a-base-08",
      "foundation",
      "Convert $7_{10}$ to base two.",
      text(["$111$", "111"]),
      "$111_2$",
      ["$7 = 4+2+1$, giving $111_2$."],
    ),
    bq({
      key: "kcmath2-a-base-09",
      difficulty: "standard",
      prompt: "Convert $10110_2$ to decimal.",
      answer: num(22),
      finalAnswer: "$22$",
      steps: [
        [
          "Expand in powers of two",
          "$1 \\times 2^4 + 0 + 1 \\times 2^2 + 1 \\times 2^1 + 0$.",
          "M1",
        ],
        ["Evaluate", "$16+4+2 = 22$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-base-10",
      "standard",
      "Convert $45_{10}$ to octal (base eight).",
      text(["$55$", "55"]),
      "$55_8$",
      ["$45 = 5 \\times 8 + 5$, so octal digits are $5$ and $5$."],
    ),
    q1(
      "kcmath2-a-base-11",
      "standard",
      "In hexadecimal, what does the letter $A$ stand for?",
      num(10),
      "$10$",
      ["In base sixteen, $A$ represents the value $10$."],
    ),
    q1(
      "kcmath2-a-base-12",
      "standard",
      "Convert $26_{10}$ to hexadecimal.",
      text(["$1A$", "1A"]),
      "$1A_{16}$",
      ["$26 = 1 \\times 16 + 10 = 1 \\times 16 + A$, giving $1A_{16}$."],
    ),
    q1(
      "kcmath2-a-base-13",
      "standard",
      "Convert $25_8$ to decimal.",
      num(21),
      "$21$",
      ["$2 \\times 8 + 5 = 16 + 5 = 21$."],
    ),
    q1(
      "kcmath2-a-base-14",
      "standard",
      "Convert $110_2$ to decimal.",
      num(6),
      "$6$",
      ["$4 + 2 + 0 = 6$."],
    ),
    bq({
      key: "kcmath2-a-base-15",
      difficulty: "standard",
      prompt: "Add $101_2 + 11_2$ in binary.",
      answer: text(["$1000$", "1000"]),
      finalAnswer: "$1000_2$",
      steps: [
        [
          "Column by column",
          "Units $1+1=10$ write $0$ carry $1$; twos $0+1+1=10$ write $0$ carry $1$; fours $1+0+1=10$ write $0$ carry $1$; sixteens $1$.",
          "M1",
        ],
        ["Read the result", "$1000_2$.", "A1"],
      ],
      notes: ["Check: $5 + 3 = 8 = 1000_2$."],
    }),
    q1(
      "kcmath2-a-base-16",
      "standard",
      "Convert $2A_{16}$ to decimal.",
      num(42),
      "$42$",
      ["$2 \\times 16 + 10 = 32 + 10 = 42$."],
    ),
    q1(
      "kcmath2-a-base-17",
      "standard",
      "Convert $100_{10}$ to binary.",
      text(["$1100100$", "1100100"]),
      "$1100100_2$",
      ["$100 = 64+32+4 = 2^6+2^5+2^2$, giving $1100100_2$."],
    ),
    bq({
      key: "kcmath2-a-base-18",
      difficulty: "standard",
      prompt: "Subtract $1010_2 - 011_2$ in binary.",
      answer: text(["$111$", "111"]),
      finalAnswer: "$111_2$",
      steps: [
        [
          "Set out the columns",
          "$1010 - 0011$ with borrowing where needed.",
          "M1",
        ],
        [
          "Work column by column",
          "Result $111_2$; check: $10 - 3 = 7 = 111_2$.",
          "A1",
        ],
      ],
      notes: ["$1010_2 = 10$, $011_2 = 3$, and $10-3=7$."],
    }),
    q1(
      "kcmath2-a-base-19",
      "standard",
      "Which of these is equal to $9_{10}$?",
      mcq(["$1001_2$", "$101_2$", "$10_8$", "$A_{16}$"], 0),
      "$1001_2$",
      ["$1001_2 = 8+1 = 9$; $101_2=5$, $10_8=8$, $A_{16}=10$."],
    ),
    q1(
      "kcmath2-a-base-20",
      "standard",
      "Convert $14_{10}$ to octal.",
      text(["$16$", "16"]),
      "$16_8$",
      ["$14 = 1 \\times 8 + 6$, giving $16_8$."],
    ),
    bq({
      key: "kcmath2-a-base-21",
      difficulty: "advanced",
      prompt: "Convert $101101_2$ to decimal.",
      answer: num(45),
      finalAnswer: "$45$",
      steps: [
        ["Expand in powers of two", "$32 + 8 + 4 + 1$.", "M1"],
        ["Add", "$45$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-base-22",
      difficulty: "advanced",
      prompt: "Convert $255_{10}$ to hexadecimal.",
      answer: text(["$FF$", "FF"]),
      finalAnswer: "$FF_{16}$",
      steps: [
        ["Divide repeatedly by 16", "$255 = 15 \\times 16 + 15$.", "M1"],
        ["Write digits", "Both digits are $15 = F$, so $FF_{16}$.", "A1"],
      ],
    }),
  ],
});

const logarithms = makeConcept({
  slug: "logarithms-introduction",
  title: "Logarithms",
  summary:
    "Understand logarithms as the inverse of indices, apply the laws of logarithms, and evaluate logarithmic expressions.",
  lesson: {
    objectives: [
      "Define a logarithm as the index to which a base must be raised",
      "Evaluate logarithms to base ten and base two",
      "Apply the laws of logarithms for products, quotients and powers",
      "Use the change of base relationship",
    ],
    explanation: [
      "A logarithm is the index form of an equation: $\\log_a N = x$ means $a^x = N$. For example, $\\log_2 8 = 3$ because $2^3 = 8$. The base $a$ must be positive and not equal to $1$, and $N$ must be positive.",
      "Common logarithms use base ten and are written $\\log$ without a subscript: $\\log 100 = 2$ because $10^2 = 100$. Logarithms to base two are written $\\log_2$: $\\log_2 32 = 5$ because $2^5 = 32$.",
      "The laws of logarithms mirror the laws of indices: $\\log_a(MN) = \\log_a M + \\log_a N$; $\\log_a(M/N) = \\log_a M - \\log_a N$; $\\log_a M^n = n \\log_a M$; and $\\log_a a = 1$, $\\log_a 1 = 0$.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement: "$\\log_a N = x$ is equivalent to $a^x = N$.",
      },
      {
        title: "Common values",
        statement: "$\\log_a a = 1$, $\\log_a 1 = 0$, $\\log_{10} 10 = 1$.",
      },
      {
        title: "Laws",
        statement:
          "$\\log_a(MN)=\\log_a M+\\log_a N$; $\\log_a(M/N)=\\log_a M-\\log_a N$; $\\log_a M^n=n\\log_a M$.",
      },
    ],
    workedExample: {
      problem: "Given $\\log_2 8 = x$, find $x$.",
      steps: ["Convert to index form: $2^x = 8$.", "$2^3 = 8$, so $x = 3$."],
      answer: "$x = 3$",
    },
    commonMistakes: [
      "Writing $\\log_a N$ as $N/a$ or $a/N$ instead of the index",
      "Taking the logarithm of a sum: $\\log(a+b)$ is not $\\log a + \\log b$",
      "Forgetting that $\\log_a 1 = 0$ for every valid base",
    ],
    realLifeLink:
      "Logarithms measure earthquakes (Richter scale), acidity (pH), sound intensity (decibels) and are used in computer science for algorithms and data compression.",
  },
  principles: [
    {
      kind: "definition",
      title: "Logarithm",
      statement:
        "$\\log_a N$ is the power to which $a$ must be raised to give $N$.",
    },
    {
      kind: "law",
      title: "Laws of logarithms",
      statement:
        "$\\log_a(MN)=\\log_a M+\\log_a N$; $\\log_a(M/N)=\\log_a M-\\log_a N$; $\\log_a M^n=n\\log_a M$.",
    },
    {
      kind: "property",
      title: "Inverse of indices",
      statement:
        "Logarithms and indices are inverse operations: $a^{\\log_a N} = N$ and $\\log_a(a^x)=x$.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-log-01",
      "foundation",
      "Evaluate $\\log_2 8$.",
      num(3),
      "$3$",
      ["$2^3 = 8$, so $\\log_2 8 = 3$."],
    ),
    q1(
      "kcmath2-a-log-02",
      "foundation",
      "Evaluate $\\log_{10} 100$.",
      num(2),
      "$2$",
      ["$10^2 = 100$, so $\\log_{10} 100 = 2$."],
    ),
    q1(
      "kcmath2-a-log-03",
      "foundation",
      "What is $\\log_a 1$ for any valid base $a$?",
      num(0),
      "$0$",
      ["$a^0 = 1$ for every nonzero $a$, so $\\log_a 1 = 0$."],
    ),
    q1(
      "kcmath2-a-log-04",
      "foundation",
      "Evaluate $\\log_{10} 10$.",
      num(1),
      "$1$",
      ["$10^1 = 10$, so $\\log_{10} 10 = 1$."],
    ),
    q1(
      "kcmath2-a-log-05",
      "foundation",
      "If $\\log_3 x = 2$, what is $x$?",
      num(9),
      "$9$",
      ["$3^2 = 9$, so $x = 9$."],
    ),
    q1(
      "kcmath2-a-log-06",
      "foundation",
      "Evaluate $\\log_5 25$.",
      num(2),
      "$2$",
      ["$5^2 = 25$, so $\\log_5 25 = 2$."],
    ),
    q1(
      "kcmath2-a-log-07",
      "foundation",
      "Write $2^4 = 16$ in logarithmic form.",
      text(["$\\log_2 16 = 4$", "log base 2 of 16 equals 4"]),
      "$\\log_2 16 = 4$",
      ["In $a^x = N$, the logarithmic form is $\\log_a N = x$."],
    ),
    q1(
      "kcmath2-a-log-08",
      "foundation",
      "Evaluate $\\log_2 32$.",
      num(5),
      "$5$",
      ["$2^5 = 32$, so $\\log_2 32 = 5$."],
    ),
    bq({
      key: "kcmath2-a-log-09",
      difficulty: "standard",
      prompt: "Evaluate $\\log_{10} 1000$.",
      answer: num(3),
      finalAnswer: "$3$",
      steps: [
        ["Write as index form", "$10^x = 1000$.", "M1"],
        ["Recognise power", "$10^3 = 1000$, so $x=3$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-log-10",
      "standard",
      "Simplify $\\log_2 8 + \\log_2 4$.",
      num(5),
      "$5$",
      ["$\\log_2 8 = 3$ and $\\log_2 4 = 2$; $3+2=5$."],
    ),
    q1(
      "kcmath2-a-log-11",
      "standard",
      "Simplify $\\log_{10} 100 - \\log_{10} 10$.",
      num(1),
      "$1$",
      ["$2 - 1 = 1$."],
    ),
    q1(
      "kcmath2-a-log-12",
      "standard",
      "Evaluate $\\log_3 81$.",
      num(4),
      "$4$",
      ["$3^4 = 81$, so $\\log_3 81 = 4$."],
    ),
    bq({
      key: "kcmath2-a-log-13",
      difficulty: "standard",
      prompt: "Simplify $\\log_5 25 + \\log_5 5$.",
      answer: num(3),
      finalAnswer: "$3$",
      steps: [
        ["Evaluate each term", "$\\log_5 25 = 2$ and $\\log_5 5 = 1$.", "M1"],
        ["Add", "$2+1=3$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-log-14",
      "standard",
      "Simplify $\\log_2 64 - \\log_2 8$.",
      num(3),
      "$3$",
      ["$6 - 3 = 3$."],
    ),
    q1(
      "kcmath2-a-log-15",
      "standard",
      "Evaluate $\\log_7 49$.",
      num(2),
      "$2$",
      ["$7^2 = 49$, so $\\log_7 49 = 2$."],
    ),
    bq({
      key: "kcmath2-a-log-16",
      difficulty: "standard",
      prompt: "If $\\log_4 x = 3$, find $x$.",
      answer: num(64),
      finalAnswer: "$x = 64$",
      steps: [
        ["Convert to index form", "$x = 4^3$.", "M1"],
        ["Evaluate", "$x = 64$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-log-17",
      "standard",
      "Which is equal to $\\log_2 16 + \\log_2 2$?",
      mcq(["$5$", "$4$", "$6$", "$18$"], 0),
      "$5$",
      ["$\\log_2 16 = 4$ and $\\log_2 2 = 1$; sum is $5$."],
    ),
    q1(
      "kcmath2-a-log-18",
      "standard",
      "Evaluate $\\log_{10} 0.01$.",
      num(-2),
      "$-2$",
      ["$10^{-2} = 0.01$, so $\\log_{10} 0.01 = -2$."],
    ),
    bq({
      key: "kcmath2-a-log-19",
      difficulty: "advanced",
      prompt: "Solve $\\log_3 x = 4$ for $x$.",
      answer: num(81),
      finalAnswer: "$x = 81$",
      steps: [
        ["Convert to index form", "$x = 3^4$.", "M1"],
        ["Evaluate", "$x = 81$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-log-20",
      difficulty: "advanced",
      prompt: "Simplify $\\log_2 8 \\times \\log_2 4$.",
      answer: num(6),
      finalAnswer: "$6$",
      steps: [
        ["Evaluate the logs", "$\\log_2 8 = 3$, $\\log_2 4 = 2$.", "M1"],
        ["Multiply", "$3 \\times 2 = 6$.", "A1"],
      ],
      notes: ["This is a product of logarithms, not a logarithm of a product."],
    }),
    bq({
      key: "kcmath2-a-log-21",
      difficulty: "advanced",
      prompt: "Given $\\log_5 2 = a$, express $\\log_5 50$ in terms of $a$.",
      answer: text(["$a+2$", "a + 2"]),
      finalAnswer: "$a+2$",
      steps: [
        ["Break down 50", "$50 = 2 \\times 25 = 2 \\times 5^2$.", "M1"],
        [
          "Apply log laws",
          "$\\log_5 50 = \\log_5 2 + \\log_5 25 = a + 2$.",
          "A1",
        ],
      ],
      notes: ["$\\log_5 25 = 2$ since $5^2 = 25$."],
    }),
    bq({
      key: "kcmath2-a-log-22",
      difficulty: "advanced",
      prompt: "Find $\\log_{10} 5 + \\log_{10} 2$.",
      answer: num(1),
      finalAnswer: "$1$",
      steps: [
        [
          "Use the product law",
          "$\\log_{10}(5 \\times 2) = \\log_{10} 10$.",
          "M1",
        ],
        ["Evaluate", "$\\log_{10} 10 = 1$.", "A1"],
      ],
    }),
  ],
});

const series = makeConcept({
  slug: "arithmetic-and-geometric-series",
  title: "Arithmetic and geometric series",
  summary:
    "Find the nth term and the sum of arithmetic and geometric series using formulae and direct calculation.",
  lesson: {
    objectives: [
      "Write the nth term of an arithmetic series",
      "Find the sum of the first n terms of an arithmetic series",
      "Recognise a geometric series and find its nth term and sum",
      "Apply series formulae to real-life situations",
    ],
    explanation: [
      "An arithmetic series adds a constant difference $d$ each time: $a, a+d, a+2d, \\ldots$. The nth term is $a+(n-1)d$ and the sum of the first $n$ terms is $S_n = \\frac{n}{2}[2a+(n-1)d]$, or $\\frac{n}{2}(\\text{first} + \\text{last})$.",
      "A geometric series multiplies by a constant ratio $r$: $a, ar, ar^2, \\ldots$. The nth term is $ar^{n-1}$ and the sum of the first $n$ terms is $S_n = \\frac{a(r^n-1)}{r-1}$ for $r \\neq 1$. Infinite geometric series converge only when $|r|<1$, with sum $\\frac{a}{1-r}$.",
    ],
    keyFacts: [
      {
        title: "Arithmetic nth term",
        statement: "nth term $= a + (n-1)d$; $S_n = \\frac{n}{2}[2a+(n-1)d]$.",
      },
      {
        title: "Geometric nth term",
        statement:
          "nth term $= ar^{n-1}$; $S_n = \\frac{a(r^n-1)}{r-1}$ ($r \\neq 1$).",
      },
      {
        title: "Infinite geometric series",
        statement: "If $|r|<1$, the infinite sum is $\\frac{a}{1-r}$.",
      },
    ],
    workedExample: {
      problem:
        "Find the sum of the first $10$ terms of $3, 7, 11, 15, \\ldots$",
      steps: [
        "Identify $a=3$ and $d=4$.",
        "10th term: $3+(10-1)4 = 39$.",
        "Sum: $S_{10} = \\frac{10}{2}(3+39) = 5 \\times 42$.",
        "$= 210$.",
      ],
      answer: "$210$",
    },
    commonMistakes: [
      "Using $n$ instead of $n-1$ in the nth term formula",
      "Using the arithmetic formula on a geometric series or vice versa",
      "Applying the infinite sum formula when $|r| \\geq 1$",
    ],
    realLifeLink:
      "Savings plans, stacked cans, population growth, depreciation and loan repayment schedules are modelled by series.",
  },
  principles: [
    {
      kind: "formula",
      title: "Arithmetic series",
      statement:
        "nth term $=a+(n-1)d$; $S_n=\\frac{n}{2}[2a+(n-1)d]=\\frac{n}{2}(\\text{first}+\\text{last})$.",
    },
    {
      kind: "formula",
      title: "Geometric series",
      statement:
        "nth term $=ar^{n-1}$; $S_n=\\frac{a(r^n-1)}{r-1}$ for $r\\neq1$; infinite sum $=\\frac{a}{1-r}$ when $|r|<1$.",
    },
    {
      kind: "definition",
      title: "Common difference / ratio",
      statement:
        "Arithmetic series add constant $d$; geometric series multiply by constant $r$.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-seq-01",
      "foundation",
      "Find the common difference of $5, 9, 13, 17$.",
      num(4),
      "$4$",
      ["$9-5=4$, $13-9=4$, $17-13=4$."],
    ),
    q1(
      "kcmath2-a-seq-02",
      "foundation",
      "Find the common ratio of $3, 6, 12, 24$.",
      num(2),
      "$2$",
      ["$6/3=2$, $12/6=2$, $24/12=2$."],
    ),
    q1(
      "kcmath2-a-seq-03",
      "foundation",
      "What is the nth term of an arithmetic series with first term $a$ and common difference $d$?",
      text(["$a+(n-1)d$", "a + (n-1)d"]),
      "$a+(n-1)d$",
      ["Each term adds one more $d$ as $n$ increases."],
    ),
    q1(
      "kcmath2-a-seq-04",
      "foundation",
      "Find the 10th term of $2, 5, 8, 11, \\ldots$",
      num(29),
      "$29$",
      ["$a=2$, $d=3$: $2+(10-1)3 = 2+27 = 29$."],
    ),
    q1(
      "kcmath2-a-seq-05",
      "foundation",
      "Find the 5th term of $4, 12, 36, 108, \\ldots$",
      num(324),
      "$324$",
      ["Ratio $3$: $4 \\times 3^{5-1} = 4 \\times 81 = 324$."],
    ),
    q1(
      "kcmath2-a-seq-06",
      "foundation",
      "How many terms are in the arithmetic series $7, 12, 17, \\ldots, 52$?",
      num(10),
      "$10$ terms",
      ["$d=5$; $52 = 7+(n-1)5$, so $n-1=9$, $n=10$."],
    ),
    q1(
      "kcmath2-a-seq-07",
      "foundation",
      "Find the sum of the first $5$ terms of $1, 2, 3, 4, 5$.",
      num(15),
      "$15$",
      ["$S_5 = \\frac{5}{2}(1+5) = 15$."],
    ),
    q1(
      "kcmath2-a-seq-08",
      "foundation",
      "Find the common ratio of $5, 10, 20, 40$.",
      num(2),
      "$2$",
      ["$10/5=2$ and the ratio stays constant."],
    ),
    bq({
      key: "kcmath2-a-seq-09",
      difficulty: "standard",
      prompt: "Find the nth term of $6, 10, 14, 18, \\ldots$",
      answer: text(["$4n+2$", "4n + 2"]),
      finalAnswer: "$4n+2$",
      steps: [
        ["Find $a$ and $d$", "$a=6$, $d=4$.", "M1"],
        ["Write nth term", "$6+(n-1)4 = 4n+2$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-seq-10",
      difficulty: "standard",
      prompt: "Find the sum of the first $20$ terms of $1, 3, 5, 7, \\ldots$",
      answer: num(400),
      finalAnswer: "$400$",
      steps: [
        ["Identify $a=1$, $d=2$; 20th term $=1+19 \\times 2=39$.", "M1"],
        [
          "Apply sum formula",
          "$S_{20}=\\frac{20}{2}(1+39)=10 \\times 40=400$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-a-seq-11",
      "standard",
      "Find the 8th term of $100, 90, 80, 70, \\ldots$",
      num(30),
      "$30$",
      ["$d=-10$: $100+(8-1)(-10) = 100-70 = 30$."],
    ),
    q1(
      "kcmath2-a-seq-12",
      "standard",
      "Find the sum of the first $6$ terms of $2, 6, 18, 54, \\ldots$",
      num(728),
      "$728$",
      ["$a=2$, $r=3$: $S_6 = \\frac{2(3^6-1)}{3-1} = 3^6-1 = 729-1 = 728$."],
    ),
    bq({
      key: "kcmath2-a-seq-13",
      difficulty: "standard",
      prompt: "Find the sum of the first $10$ terms of $5, 8, 11, 14, \\ldots$",
      answer: num(185),
      finalAnswer: "$185$",
      steps: [
        ["Identify", "$a=5$, $d=3$; 10th term $=5+9 \\times 3=32$.", "M1"],
        ["Sum", "$S_{10}=\\frac{10}{2}(5+32)=5 \\times 37=185$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-seq-14",
      "standard",
      "Find the 7th term of $3, 6, 12, 24, \\ldots$",
      num(192),
      "$192$",
      ["Ratio $2$: $3 \\times 2^6 = 3 \\times 64 = 192$."],
    ),
    q1(
      "kcmath2-a-seq-15",
      "standard",
      "A series has nth term $4n-1$. Find its 15th term.",
      num(59),
      "$59$",
      ["$4(15)-1 = 60-1 = 59$."],
    ),
    bq({
      key: "kcmath2-a-seq-16",
      difficulty: "standard",
      prompt: "Find the sum of the first $5$ terms of $1, 2, 4, 8, \\ldots$",
      answer: num(31),
      finalAnswer: "$31$",
      steps: [
        ["Identify $a=1$, $r=2$.", "M1"],
        ["Apply formula", "$S_5=\\frac{1(2^5-1)}{2-1}=31$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-seq-17",
      "standard",
      "Which series is geometric?",
      mcq(
        ["$2, 5, 8, 11$", "$3, 6, 12, 24$", "$1, 4, 9, 16$", "$10, 7, 4, 1$"],
        1,
      ),
      "$3, 6, 12, 24$",
      ["Only this multiplies each term by a constant ratio $2$."],
    ),
    bq({
      key: "kcmath2-a-seq-18",
      difficulty: "standard",
      prompt: "Find the 12th term of $-4, -1, 2, 5, \\ldots$",
      answer: num(29),
      finalAnswer: "$29$",
      steps: [
        ["Identify $a=-4$, $d=3$.", "M1"],
        ["nth term", "$-4+(12-1)3 = -4+33 = 29$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-seq-19",
      "standard",
      "Find the sum of $10 + 20 + 30 + \\ldots + 100$.",
      num(550),
      "$550$",
      [
        "$n=10$ terms, first $10$ last $100$: $S=\\frac{10}{2}(10+100)=5 \\times 110=550$.",
      ],
    ),
    bq({
      key: "kcmath2-a-seq-20",
      difficulty: "advanced",
      prompt: "Find the sum of the first $12$ terms of $2, 6, 18, 54, \\ldots$",
      answer: num(531440),
      finalAnswer: "$531\\,440$",
      steps: [
        ["Identify $a=2$, $r=3$.", "M1"],
        [
          "Apply formula",
          "$S_{12}=\\frac{2(3^{12}-1)}{3-1}=3^{12}-1=531441-1=531440$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath2-a-seq-21",
      difficulty: "advanced",
      prompt: "Find the sum to infinity of $8 + 4 + 2 + 1 + \\ldots$",
      answer: num(16),
      finalAnswer: "$16$",
      steps: [
        [
          "Check convergence",
          "$r = 1/2$, and $|r|<1$ so the series converges.",
          "M1",
        ],
        [
          "Apply infinite sum",
          "$S_\\infty = \\frac{8}{1-\\frac12} = 16$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath2-a-seq-22",
      difficulty: "advanced",
      prompt:
        "Amina saves KSh 500 in January and increases her saving by KSh 100 each month. How much does she save in the first year (12 months)?",
      answer: num(12600, "KSh"),
      finalAnswer: "KSh $12\\,600$",
      steps: [
        [
          "Identify arithmetic series",
          "$a=500$, $d=100$, $n=12$; December saving $=500+11 \\times 100=1600$.",
          "M1",
        ],
        [
          "Apply sum",
          "$S_{12}=\\frac{12}{2}(500+1600)=6 \\times 2100=12600$.",
          "A1",
        ],
      ],
    }),
  ],
});

const inequalities = makeConcept({
  slug: "linear-inequalities",
  title: "Linear inequalities",
  summary:
    "Solve linear inequalities, represent solutions on a number line, and handle compound inequalities.",
  lesson: {
    objectives: [
      "Solve linear inequalities and state the solution set",
      "Represent solutions on a number line with open and closed circles",
      "Solve inequalities involving negative coefficients (reversing the sign)",
      "Write and solve inequalities from word problems",
    ],
    explanation: [
      "An inequality compares two expressions using $<, >, \\leq, \\geq$. Solving works like solving equations, except when you multiply or divide by a negative number the inequality sign reverses.",
      "On a number line, a closed (filled) circle means the value is included ($\\leq$ or $\\geq$) and an open (hollow) circle means it is excluded ($<$ or $>$). The solution is shaded in the direction of the inequality.",
      "Compound inequalities like $2 < x \\leq 7$ describe a range: $x$ is greater than $2$ but at most $7$, so the whole-number solutions are $3,4,5,6,7$.",
    ],
    keyFacts: [
      {
        title: "Sign reversal",
        statement:
          "Multiplying or dividing an inequality by a negative number reverses the inequality sign.",
      },
      {
        title: "Number line",
        statement: "Closed circle for $\\leq,\\geq$; open circle for $<,>$.",
      },
      {
        title: "Interval notation",
        statement:
          "$a < x \\leq b$ means $x$ is between $a$ (excluded) and $b$ (included).",
      },
    ],
    workedExample: {
      problem:
        "Solve $3x - 4 > 11$ and represent the solution on a number line.",
      steps: [
        "Add 4: $3x > 15$.",
        "Divide by 3: $x > 5$.",
        "On a number line, an open circle at $5$ with shading to the right.",
      ],
      answer: "$x > 5$",
    },
    commonMistakes: [
      "Forgetting to reverse the inequality sign when dividing by a negative",
      "Using a closed circle for a strict inequality",
      "Writing the solution set in the wrong direction on the number line",
    ],
    realLifeLink:
      "Inequalities describe budgets (spending at most KSh x), speed limits, age restrictions and acceptable measurement tolerances.",
  },
  principles: [
    {
      kind: "law",
      title: "Sign reversal rule",
      statement:
        "If $a<b$ then $-a>-b$; multiplying or dividing by a negative reverses the sign.",
    },
    {
      kind: "convention",
      title: "Number line notation",
      statement:
        "Open circle excludes the endpoint; closed circle includes it.",
    },
    {
      kind: "definition",
      title: "Inequality",
      statement:
        "A statement that one quantity is less than, greater than or between bounds.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-ineq-01",
      "foundation",
      "Solve $x + 3 > 7$.",
      text(["$x>4$", "x > 4"]),
      "$x > 4$",
      ["Subtract 3: $x > 4$."],
    ),
    q1(
      "kcmath2-a-ineq-02",
      "foundation",
      "Solve $2x \\leq 10$.",
      text(["$x \\leq 5$", "x <= 5"]),
      "$x \\leq 5$",
      ["Divide by 2: $x \\leq 5$."],
    ),
    q1(
      "kcmath2-a-ineq-03",
      "foundation",
      "Which symbol means 'at most'?",
      mcq(["$<$", "$\\leq$", "$>$", "$=$"], 1),
      "$\\leq$",
      ["$\\leq$ means less than or equal to, i.e. at most."],
    ),
    q1(
      "kcmath2-a-ineq-04",
      "foundation",
      "Solve $x - 5 < 2$.",
      text(["$x<7$", "x < 7"]),
      "$x < 7$",
      ["Add 5: $x < 7$."],
    ),
    q1(
      "kcmath2-a-ineq-05",
      "foundation",
      "What are the whole-number solutions of $x < 4$?",
      mcq(["0, 1, 2, 3", "1, 2, 3", "..., 2, 3"], 0),
      "$x = \\ldots, 1, 2, 3$",
      ["All whole numbers strictly less than $4$."],
    ),
    q1(
      "kcmath2-a-ineq-06",
      "foundation",
      "Solve $3x + 2 \\geq 11$.",
      text(["$x \\geq 3$", "x >= 3"]),
      "$x \\geq 3$",
      ["Subtract 2 then divide by 3: $x \\geq 3$."],
    ),
    q1(
      "kcmath2-a-ineq-07",
      "foundation",
      "On a number line, what does an open circle at $3$ represent?",
      mcq(
        [
          "the value 3 is included",
          "the value 3 is excluded",
          "3 is the only solution",
        ],
        1,
      ),
      "The value 3 is excluded",
      ["An open circle shows the endpoint is not included."],
    ),
    q1(
      "kcmath2-a-ineq-08",
      "foundation",
      "Solve $x/2 > 4$.",
      text(["$x>8$", "x > 8"]),
      "$x > 8$",
      ["Multiply both sides by 2: $x > 8$."],
    ),
    bq({
      key: "kcmath2-a-ineq-09",
      difficulty: "standard",
      prompt: "Solve $4x - 3 \\leq 9$ and list the whole-number solutions.",
      answer: text(["$x \\leq 3$", "x <= 3"]),
      finalAnswer: "$x \\leq 3$",
      steps: [
        ["Add 3 to both sides", "$4x \\leq 12$.", "M1"],
        [
          "Divide by 4",
          "$x \\leq 3$; whole-number solutions are $3, 2, 1, 0, -1, \\ldots$",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-a-ineq-10",
      "standard",
      "Solve $-2x > 8$.",
      text(["$x<-4$", "x < -4"]),
      "$x < -4$",
      ["Divide by $-2$ and reverse the sign: $x < -4$."],
    ),
    q1(
      "kcmath2-a-ineq-11",
      "standard",
      "Solve $5 - x \\geq 2$.",
      text(["$x \\leq 3$", "x <= 3"]),
      "$x \\leq 3$",
      ["Subtract 5: $-x \\geq -3$; divide by $-1$ and reverse: $x \\leq 3$."],
    ),
    bq({
      key: "kcmath2-a-ineq-12",
      difficulty: "standard",
      prompt: "Solve $2(x+1) > 10$.",
      answer: text(["$x>4$", "x > 4"]),
      finalAnswer: "$x > 4$",
      steps: [
        ["Expand", "$2x+2 > 10$.", "M1"],
        ["Solve", "$2x > 8$, so $x > 4$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-ineq-13",
      "standard",
      "List the whole numbers that satisfy $1 < x \\leq 4$.",
      text(["2, 3, 4", "2 3 4"]),
      "$2, 3, 4$",
      ["$x$ must be greater than $1$ and at most $4$: $2, 3, 4$."],
    ),
    q1(
      "kcmath2-a-ineq-14",
      "standard",
      "Solve $\\frac{x}{3} - 1 \\geq 2$.",
      text(["$x \\geq 9$", "x >= 9"]),
      "$x \\geq 9$",
      ["Add 1: $\\frac{x}{3} \\geq 3$; multiply by 3: $x \\geq 9$."],
    ),
    bq({
      key: "kcmath2-a-ineq-15",
      difficulty: "standard",
      prompt:
        "A bus can carry at most 60 passengers. If 25 are already aboard, write and solve an inequality for the number $x$ of additional passengers.",
      answer: text(["$x \\leq 35$", "x <= 35"]),
      finalAnswer: "$x \\leq 35$",
      steps: [
        ["Write inequality", "$25 + x \\leq 60$.", "M1"],
        ["Solve", "$x \\leq 35$ more passengers.", "A1"],
      ],
      notes: ["Interpretation: at most 35 more passengers."],
    }),
    q1(
      "kcmath2-a-ineq-16",
      "standard",
      "Solve $-x < 5$.",
      text(["$x>-5$", "x > -5"]),
      "$x > -5$",
      ["Multiply by $-1$ and reverse: $x > -5$."],
    ),
    bq({
      key: "kcmath2-a-ineq-17",
      difficulty: "advanced",
      prompt:
        "Solve $3x - 2 \\leq 2x + 5$ and give the largest whole-number solution.",
      answer: num(7),
      finalAnswer: "$7$",
      steps: [
        ["Collect x terms", "$3x - 2x \\leq 5 + 2$.", "M1"],
        ["Solve", "$x \\leq 7$, so the largest whole number is $7$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-ineq-18",
      "standard",
      "Solve $\\frac{2x}{5} > 4$.",
      text(["$x>10$", "x > 10"]),
      "$x > 10$",
      ["Multiply by 5: $2x > 20$; divide by 2: $x > 10$."],
    ),
    bq({
      key: "kcmath2-a-ineq-19",
      difficulty: "advanced",
      prompt: "Solve the compound inequality $-2 < x + 1 \\leq 6$.",
      answer: text(["$-3 < x \\leq 5$", "-3 < x <= 5"]),
      finalAnswer: "$-3 < x \\leq 5$",
      steps: [
        ["Subtract 1 from all parts", "$-3 < x \\leq 5$.", "M1"],
        ["State solution", "$x$ is greater than $-3$ and at most $5$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-ineq-20",
      difficulty: "advanced",
      prompt:
        "Amina's score in three tests must average at least 60. Her first two scores are 55 and 58. Write an inequality for the third score $x$ and solve it.",
      answer: text(["$x \\geq 67$", "x >= 67"]),
      finalAnswer: "$x \\geq 67$",
      steps: [
        ["Write inequality", "$\\frac{55+58+x}{3} \\geq 60$.", "M1"],
        ["Solve", "$113+x \\geq 180$, so $x \\geq 67$.", "A1"],
      ],
      notes: ["She needs at least 67 on the third test."],
    }),
  ],
});

const simultaneous = makeConcept({
  slug: "simultaneous-equations",
  title: "Simultaneous equations",
  summary:
    "Solve pairs of simultaneous linear equations by elimination and substitution, and solve word problems leading to two equations.",
  lesson: {
    objectives: [
      "Solve two simultaneous linear equations by substitution",
      "Solve two simultaneous linear equations by elimination",
      "Solve three-variable simultaneous equations",
      "Translate word problems into pairs of simultaneous equations",
    ],
    explanation: [
      "Simultaneous equations are equations that must all be true at once. Two equations in two unknowns usually have one solution pair $(x,y)$. Substitution solves one equation for a variable and substitutes into the other; elimination adds or subtracts the equations to remove one variable.",
      "In elimination, make the coefficients of one variable equal (multiply one or both equations by constants), then add or subtract to eliminate it. Fractional equations are cleared by multiplying through by the denominators first.",
      "Three equations in three unknowns are solved by eliminating variables one at a time, reducing to two equations then one.",
    ],
    keyFacts: [
      {
        title: "Substitution",
        statement:
          "Solve one equation for $x$ or $y$, substitute into the other equation.",
      },
      {
        title: "Elimination",
        statement:
          "Make coefficients of one variable equal, then add or subtract.",
      },
      {
        title: "Solution pair",
        statement:
          "A pair of simultaneous linear equations has a unique solution $(x,y)$ when the lines intersect.",
      },
    ],
    workedExample: {
      problem: "Solve $x+y=7$ and $x-y=1$.",
      steps: [
        "Add the equations: $2x = 8$, so $x = 4$.",
        "Substitute: $4+y=7$, so $y=3$.",
      ],
      answer: "$x=4$, $y=3$",
    },
    commonMistakes: [
      "Adding equations without first making coefficients equal or opposite",
      "Substituting a value into the same equation it came from (circular)",
      "Sign errors when subtracting equations",
    ],
    realLifeLink:
      "Simultaneous equations solve mixture problems, ticket pricing, age problems and any situation where two unknown quantities are linked by two conditions.",
  },
  principles: [
    {
      kind: "principle",
      title: "Substitution method",
      statement:
        "Isolate one variable and substitute it into the other equation.",
    },
    {
      kind: "principle",
      title: "Elimination method",
      statement:
        "Equalise coefficients of one variable, then add or subtract equations.",
    },
    {
      kind: "property",
      title: "Unique solution",
      statement:
        "Two independent linear equations in two unknowns have exactly one solution pair.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-sim-01",
      "foundation",
      "Solve $x+y=5$ and $x-y=1$.",
      text(["$x=3$, $y=2$", "x=3 y=2"]),
      "$x=3$, $y=2$",
      ["Add: $2x=6$, $x=3$; then $y=2$."],
    ),
    q1(
      "kcmath2-a-sim-02",
      "foundation",
      "Solve $x=4$ and $y=x+1$.",
      text(["$x=4$, $y=5$", "x=4 y=5"]),
      "$x=4$, $y=5$",
      ["Substitute $x=4$: $y=4+1=5$."],
    ),
    q1(
      "kcmath2-a-sim-03",
      "foundation",
      "Solve $2x+y=9$ and $x=3$.",
      text(["$x=3$, $y=3$", "x=3 y=3"]),
      "$x=3$, $y=3$",
      ["$2(3)+y=9$, so $y=3$."],
    ),
    q1(
      "kcmath2-a-sim-04",
      "foundation",
      "What does 'simultaneous equations' mean?",
      mcq(
        ["equations solved at the same time", "equations with one unknown"],
        0,
      ),
      "Equations that must be solved together",
      ["They are true simultaneously and must be solved as a system."],
    ),
    q1(
      "kcmath2-a-sim-05",
      "foundation",
      "Solve $x+y=10$ and $x-y=4$.",
      text(["$x=7$, $y=3$", "x=7 y=3"]),
      "$x=7$, $y=3$",
      ["Add: $2x=14$, $x=7$; subtract: $2y=6$, $y=3$."],
    ),
    q1(
      "kcmath2-a-sim-06",
      "foundation",
      "If $y=2x$ and $x+y=12$, find $x$.",
      num(4),
      "$x=4$",
      ["$x+2x=12$, $3x=12$, $x=4$."],
    ),
    q1(
      "kcmath2-a-sim-07",
      "foundation",
      "If $x=5$ and $y=2$, what is $x+y$?",
      num(7),
      "$7$",
      ["$5+2=7$."],
    ),
    q1(
      "kcmath2-a-sim-08",
      "foundation",
      "Solve $a+b=8$ and $a-b=2$.",
      text(["$a=5$, $b=3$", "a=5 b=3"]),
      "$a=5$, $b=3$",
      ["Add: $2a=10$, $a=5$; subtract: $2b=6$, $b=3$."],
    ),
    bq({
      key: "kcmath2-a-sim-09",
      difficulty: "standard",
      prompt: "Solve $3x+y=10$ and $x+y=6$ by elimination.",
      answer: text(["$x=2$, $y=4$", "x=2 y=4"]),
      finalAnswer: "$x=2$, $y=4$",
      steps: [
        ["Subtract the equations", "$2x=4$, so $x=2$.", "M1"],
        ["Substitute back", "$2+y=6$, so $y=4$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-sim-10",
      difficulty: "standard",
      prompt: "Solve $x+2y=8$ and $3x-y=3$.",
      answer: text(["$x=2$, $y=3$", "x=2 y=3"]),
      finalAnswer: "$x=2$, $y=3$",
      steps: [
        [
          "Eliminate y: multiply second by 2",
          "$6x-2y=6$; add to first: $7x=14$, $x=2$.",
          "M1",
        ],
        ["Substitute", "$2+2y=8$, $y=3$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-sim-11",
      "standard",
      "Solve $2x+y=7$ and $x-y=2$.",
      text(["$x=3$, $y=1$", "x=3 y=1"]),
      "$x=3$, $y=1$",
      ["Add: $3x=9$, $x=3$; then $3-y=2$, $y=1$."],
    ),
    bq({
      key: "kcmath2-a-sim-12",
      difficulty: "standard",
      prompt: "Solve $y=3x-2$ and $y=x+6$.",
      answer: text(["$x=4$, $y=10$", "x=4 y=10"]),
      finalAnswer: "$x=4$, $y=10$",
      steps: [
        ["Set equal", "$3x-2=x+6$.", "M1"],
        ["Solve", "$2x=8$, $x=4$; $y=3(4)-2=10$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-sim-13",
      "standard",
      "Solve $3x+y=11$ and $x+y=7$.",
      text(["$x=2$, $y=5$", "x=2 y=5"]),
      "$x=2$, $y=5$",
      ["Subtract: $2x=4$, $x=2$; then $y=5$."],
    ),
    bq({
      key: "kcmath2-a-sim-14",
      difficulty: "standard",
      prompt:
        "The sum of two numbers is 12 and their difference is 4. Find the numbers.",
      answer: text(["$8$ and $4$", "8 and 4"]),
      finalAnswer: "$8$ and $4$",
      steps: [
        ["Write equations", "$x+y=12$, $x-y=4$.", "M1"],
        ["Solve", "Adding: $2x=16$, $x=8$; $y=4$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-sim-15",
      "standard",
      "Solve $\\frac{x}{2}+\\frac{y}{3}=5$ and $x+y=10$.",
      text(["$x=4$, $y=6$", "x=4 y=6"]),
      "$x=4$, $y=6$",
      [
        "Clear fractions: $3x+2y=30$; with $x+y=10$ doubled and subtracted: $x=4$, $y=6$.",
      ],
    ),
    bq({
      key: "kcmath2-a-sim-16",
      difficulty: "standard",
      prompt: "Solve $3x+2y=12$ and $x-2y=-4$.",
      answer: text(["$x=2$, $y=3$", "x=2 y=3"]),
      finalAnswer: "$x=2$, $y=3$",
      steps: [
        ["Add equations", "$4x=8$, so $x=2$.", "M1"],
        ["Substitute", "$2-2y=-4$, so $y=3$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-sim-17",
      "standard",
      "Solve $x=2y$ and $3x+2y=16$.",
      text(["$x=4$, $y=2$", "x=4 y=2"]),
      "$x=4$, $y=2$",
      ["Substitute: $3(2y)+2y=16$, $8y=16$, $y=2$; $x=4$."],
    ),
    bq({
      key: "kcmath2-a-sim-18",
      difficulty: "advanced",
      prompt:
        "The sum of two numbers is 9 and their product is 20. Find the numbers.",
      answer: text(["$4$ and $5$", "4 and 5"]),
      finalAnswer: "$4$ and $5$",
      steps: [
        ["Write equations", "$x+y=9$, $xy=20$.", "M1"],
        [
          "Solve",
          "Substituting $y=9-x$: $x(9-x)=20$, so $x^2-9x+20=0$, giving $(x-4)(x-5)=0$; the numbers are $4$ and $5$.",
          "A1",
        ],
      ],
      notes: ["Either order is acceptable."],
    }),
    q1(
      "kcmath2-a-sim-19",
      "standard",
      "Solve $2x+3y=13$ and $4x-3y=5$.",
      text(["$x=3$, $y=7/3$", "x=3 y=7/3"]),
      "$x=3$, $y=\\frac{7}{3}$",
      ["Add: $6x=18$, $x=3$; $6+3y=13$, $y=\\frac{7}{3}$."],
    ),
    bq({
      key: "kcmath2-a-sim-20",
      difficulty: "advanced",
      prompt: "Solve the three equations: $x+y+z=6$, $x-y+z=2$, $x+y-z=0$.",
      answer: text(["$x=1$, $y=2$, $z=3$", "x=1 y=2 z=3"]),
      finalAnswer: "$x=1$, $y=2$, $z=3$",
      steps: [
        ["Add first two equations", "$2x+2z=8$, so $x+z=4$.", "M1"],
        ["Add first and third", "$2x+2y=6$, so $x+y=3$.", "M1"],
        [
          "Add second and third",
          "$2x=2$, so $x=1$; then $z=3$ and $y=2$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath2-a-sim-21",
      difficulty: "advanced",
      prompt:
        "A shop sells pens and pencils. 5 pens and 3 pencils cost KSh 260; 2 pens and 5 pencils cost KSh 180. Find the price of one pen and one pencil.",
      answer: text(["Pen KSh 40, pencil KSh 20", "40 and 20"]),
      finalAnswer: "Pen = KSh $40$, pencil = KSh $20$",
      steps: [
        [
          "Write equations",
          "Let $p$ = pen price, $c$ = pencil price: $5p+3c=260$, $2p+5c=180$.",
          "M1",
        ],
        [
          "Eliminate and solve",
          "Multiply first by 5, second by 3 and subtract: $19p = 760$, so $p=40$; then $c=20$.",
          "A1",
        ],
      ],
      notes: ["Check: $5(40)+3(20)=260$ and $2(40)+5(20)=180$."],
    }),
    q1(
      "kcmath2-a-sim-22",
      "advanced",
      "Solve $\\frac{x}{y}=2$ and $x+y=12$.",
      text(["$x=8$, $y=4$", "x=8 y=4"]),
      "$x=8$, $y=4$",
      ["$x=2y$; $2y+y=12$, $y=4$, $x=8$."],
    ),
  ],
});

const linearProgramming = makeConcept({
  slug: "linear-programming-basics",
  title: "Linear programming basics",
  summary:
    "Form inequalities from constraints, graph feasible regions, and identify optimal solutions for simple linear programmes.",
  lesson: {
    objectives: [
      "Translate word problems into systems of linear inequalities",
      "Graph linear inequalities on the Cartesian plane",
      "Identify the feasible region",
      "Find the maximum or minimum of a linear objective",
    ],
    explanation: [
      "Linear programming optimises a quantity (cost, profit, number of items) subject to constraints expressed as linear inequalities such as $x+y \\leq 10$ and $x \\geq 0$. Each inequality is graphed by drawing the boundary line (solid for $\\leq,\\geq$; dashed for strict) and shading the correct side.",
      "The feasible region is the overlap of all shaded regions where every constraint is satisfied. In simple problems the optimal value of the objective occurs at a corner (vertex) of the feasible region, so it is enough to test the vertices.",
    ],
    keyFacts: [
      {
        title: "Objective",
        statement:
          "The quantity being maximised or minimised, written as $z = ax+by$.",
      },
      {
        title: "Feasible region",
        statement:
          "The set of all points satisfying every constraint simultaneously.",
      },
      {
        title: "Optimal solution",
        statement:
          "The best value of the objective, found at a vertex of the feasible region.",
      },
    ],
    workedExample: {
      problem:
        "A farmer has $x$ goats and $y$ sheep with $x+y \\leq 20$, $x \\geq 0$, $y \\geq 0$. Write the constraints.",
      steps: [
        "Total animals limited: $x+y \\leq 20$.",
        "Non-negativity: $x \\geq 0$, $y \\geq 0$.",
      ],
      answer: "$x+y \\leq 20$, $x \\geq 0$, $y \\geq 0$",
    },
    commonMistakes: [
      "Shading the wrong side of a boundary line",
      "Forgetting non-negativity constraints ($x \\geq 0$, $y \\geq 0$)",
      "Testing a point inside the region instead of the vertices for the optimum",
    ],
    realLifeLink:
      "Linear programming is used in transport scheduling, diet planning, production planning and resource allocation where limited resources must meet demand.",
  },
  principles: [
    {
      kind: "definition",
      title: "Linear programme",
      statement:
        "Optimisation of a linear objective subject to linear inequality constraints.",
    },
    {
      kind: "property",
      title: "Vertex theorem",
      statement:
        "For a linear objective over a polygonal feasible region, the optimum occurs at a vertex.",
    },
    {
      kind: "convention",
      title: "Boundary lines",
      statement:
        "Solid line for $\\leq$ or $\\geq$; dashed line for strict inequalities.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-lp-01",
      "foundation",
      "What is a constraint in linear programming?",
      mcq(
        ["a limit on the variables", "an inequality the solution must satisfy"],
        1,
      ),
      "An inequality the solution must satisfy",
      ["Constraints restrict the values the variables can take."],
    ),
    q1(
      "kcmath2-a-lp-02",
      "foundation",
      "What is the feasible region?",
      mcq(
        [
          "the region where all constraints are satisfied",
          "the region above all lines",
        ],
        0,
      ),
      "Points satisfying all constraints",
      ["It is the overlap of all shaded constraint regions."],
    ),
    q1(
      "kcmath2-a-lp-03",
      "foundation",
      "A factory makes $x$ tables and $y$ chairs with $x+y \\leq 50$. What does this constraint mean?",
      mcq(["at most 50 items total", "exactly 50 items"], 0),
      "At most 50 items in total",
      ["$x+y$ is the total number of items, limited to 50."],
    ),
    q1(
      "kcmath2-a-lp-04",
      "foundation",
      "Which point satisfies $x \\geq 0$, $y \\geq 0$ and $x+y \\leq 4$?",
      mcq(["$(5, 0)$", "$(2, 2)$", "$(0, -1)$", "$(-1, 3)$"], 1),
      "$(2, 2)$",
      ["$(2,2)$ gives $x+y=4$; the others violate a constraint."],
    ),
    q1(
      "kcmath2-a-lp-05",
      "foundation",
      "Write the constraint that $x$ cannot be negative.",
      text(["$x \\geq 0$", "x >= 0"]),
      "$x \\geq 0$",
      ["Non-negativity is standard in linear programming."],
    ),
    q1(
      "kcmath2-a-lp-06",
      "foundation",
      "What is an objective function?",
      mcq(["the quantity to be maximised or minimised", "a constraint"], 0),
      "The quantity to be optimised",
      ["e.g. $z = 3x + 2y$ is maximised or minimised."],
    ),
    q1(
      "kcmath2-a-lp-07",
      "foundation",
      "A baker has $x$ loaves and $y$ buns with $x+y \\leq 30$. If $x=10$, what is the largest $y$?",
      num(20),
      "$20$",
      ["$10+y \\leq 30$, so $y \\leq 20$."],
    ),
    q1(
      "kcmath2-a-lp-08",
      "foundation",
      "How many constraints does $x \\geq 0$, $y \\geq 0$, $x+y \\leq 5$ contain?",
      num(3),
      "$3$",
      ["Three separate inequalities."],
    ),
    bq({
      key: "kcmath2-a-lp-09",
      difficulty: "standard",
      prompt:
        "Write the constraints for: a farmer keeps goats $x$ and sheep $y$, with at least 5 goats, at most 30 animals, and sheep at least as many as goats.",
      answer: text([
        "$x \\geq 5$, $x+y \\leq 30$, $y \\geq x$",
        "x >= 5, x+y <= 30, y >= x",
      ]),
      finalAnswer: "$x \\geq 5$, $x+y \\leq 30$, $y \\geq x$",
      steps: [
        [
          "Translate each condition",
          "At least 5 goats: $x \\geq 5$; at most 30: $x+y \\leq 30$; sheep at least goats: $y \\geq x$.",
          "M1",
        ],
        ["List all", "Also $x,y \\geq 0$ implied.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-lp-10",
      "standard",
      "Is the point $(3, 4)$ inside the region $x+y \\leq 10$?",
      text(["yes", "no"]),
      "Yes",
      ["$3+4=7 \\leq 10$, so it satisfies the constraint."],
    ),
    q1(
      "kcmath2-a-lp-11",
      "standard",
      "A tailor makes shirts $x$ and trousers $y$. Each shirt needs 2 m of cloth, each trouser 3 m, with at most 60 m. Write the constraint.",
      text(["$2x+3y \\leq 60$", "2x + 3y <= 60"]),
      "$2x+3y \\leq 60$",
      ["Total cloth used is $2x+3y$ metres, at most 60."],
    ),
    bq({
      key: "kcmath2-a-lp-12",
      difficulty: "standard",
      prompt:
        "For constraints $x \\geq 0$, $y \\geq 0$, $x+y \\leq 6$, list all corner points of the feasible region.",
      answer: text(["$(0,0)$, $(6,0)$, $(0,6)$", "(0,0), (6,0), (0,6)"]),
      finalAnswer: "$(0,0)$, $(6,0)$, $(0,6)$",
      steps: [
        [
          "Find axis intercepts",
          "$x+y=6$ meets axes at $(6,0)$ and $(0,6)$.",
          "M1",
        ],
        ["Include origin", "Non-negativity adds $(0,0)$.", "A1"],
      ],
      notes: ["The feasible region is a triangle with these three vertices."],
    }),
    q1(
      "kcmath2-a-lp-13",
      "standard",
      "If the objective is $z = x + y$ and the constraint is $x+y \\leq 8$, what is the maximum value of $z$?",
      num(8),
      "$8$",
      ["$z$ equals $x+y$, which is at most 8."],
    ),
    q1(
      "kcmath2-a-lp-14",
      "standard",
      "Which of these is NOT a valid linear-programming constraint?",
      mcq(["$x \\geq 0$", "$y \\geq 0$", "$x+y \\leq 10$", "$xy \\leq 10$"], 3),
      "$xy \\leq 10$",
      ["Linear programming uses linear constraints only; $xy$ is not linear."],
    ),
    bq({
      key: "kcmath2-a-lp-15",
      difficulty: "standard",
      prompt:
        "A school canteen sells mandazi $x$ and samosas $y$. Constraints: $x+y \\leq 40$, $x \\geq 0$, $y \\geq 0$. If profit is $z=5x+3y$, find the maximum profit if all mandazi are sold and no samosas.",
      answer: num(200),
      finalAnswer: "KSh $200$ profit",
      steps: [
        ["Set $y=0$", "All mandazi: $x \\leq 40$.", "M1"],
        ["Compute profit", "$z = 5(40) + 3(0) = 200$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-lp-16",
      "standard",
      "For the line $x+y=5$ with constraint $x+y \\leq 5$, which side is shaded?",
      text(["the side containing $(0,0)$", "the side away from origin"]),
      "The side containing $(0,0)$",
      ["Test $(0,0)$: $0 \\leq 5$ is true, so that side is shaded."],
    ),
    bq({
      key: "kcmath2-a-lp-17",
      difficulty: "advanced",
      prompt:
        "A trader sells mangoes $x$ and oranges $y$ crates. Constraints: $x+y \\leq 20$, $x \\geq 2$, $y \\geq 2$, $x,y$ whole numbers. Find the maximum value of $x+y$.",
      answer: num(20),
      finalAnswer: "$20$",
      steps: [
        [
          "Maximise total",
          "The objective is $x+y$, bounded above by 20.",
          "M1",
        ],
        [
          "Check feasibility",
          "$x=18,y=2$ or $x=2,y=18$ both satisfy constraints; max is $20$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-a-lp-18",
      "standard",
      "In linear programming, where is the optimal solution of a linear objective found?",
      mcq(
        [
          "anywhere in the region",
          "at a vertex of the feasible region",
          "on the y-axis",
          "at the origin only",
        ],
        1,
      ),
      "At a vertex of the feasible region",
      ["The vertex theorem guarantees the optimum is at a corner."],
    ),
    bq({
      key: "kcmath2-a-lp-19",
      difficulty: "advanced",
      prompt:
        "A feasible region has vertices $(0,0)$, $(60,0)$, $(0,100)$ and $(20,80)$. The objective is $z = 10x + 15y$. Find the maximum value of $z$.",
      answer: num(1500),
      finalAnswer: "$z_{max} = 1500$",
      steps: [
        [
          "Evaluate z at each vertex",
          "$(0,0): 0$; $(60,0): 600$; $(0,100): 1500$; $(20,80): 200+1200=1400$.",
          "M1",
        ],
        ["Compare", "The largest is $1500$ at $(0,100)$.", "A1"],
      ],
      notes: ["Check each vertex satisfies all constraints before using it."],
    }),
    q1(
      "kcmath2-a-lp-20",
      "advanced",
      "A point is feasible only if it satisfies ALL constraints. A point satisfying just one constraint is...",
      mcq(["feasible", "not feasible", "optimal", "a vertex"], 1),
      "Not feasible",
      ["Feasibility requires every constraint to hold."],
    ),
  ],
});

const vectorsIntro = makeConcept({
  slug: "vectors-introduction",
  title: "Introduction to vectors",
  summary:
    "Introduce position vectors, vector addition and subtraction, scalar multiples, and magnitude of a vector.",
  lesson: {
    objectives: [
      "Write the position vector of a point",
      "Find the vector between two points",
      "Add, subtract and multiply vectors by scalars",
      "Find the magnitude of a vector",
    ],
    explanation: [
      "A vector has both magnitude (size) and direction. The position vector of a point $A$ is the vector from the origin to $A$, written as a column vector $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ where $(x,y)$ are the coordinates of $A$.",
      "The vector from $A(x_1,y_1)$ to $B(x_2,y_2)$ is the column vector with components $x_2-x_1$ and $y_2-y_1$ (final minus initial). Vectors add component-wise, and a scalar multiple $k\\vec{v}$ scales the length by $k$.",
      "The magnitude (length) of $\\vec{v}=\\begin{pmatrix}x\\\\y\\end{pmatrix}$ is $|\\vec{v}|=\\sqrt{x^2+y^2}$, from Pythagoras.",
    ],
    keyFacts: [
      {
        title: "Position vector",
        statement:
          "Point $(x,y)$ has position vector $\\begin{pmatrix}x\\\\y\\end{pmatrix}$.",
      },
      {
        title: "Vector between points",
        statement:
          "$\\vec{AB}=\\begin{pmatrix}x_2-x_1\\\\y_2-y_1\\end{pmatrix}$ (final minus initial).",
      },
      {
        title: "Magnitude",
        statement:
          "$|\\begin{pmatrix}x\\\\y\\end{pmatrix}| = \\sqrt{x^2+y^2}$.",
      },
    ],
    workedExample: {
      problem:
        "Find $\\vec{AB}$ where $A(1,2)$ and $B(4,6)$, and its magnitude.",
      steps: [
        "$\\vec{AB} = \\begin{pmatrix}4-1\\\\6-2\\end{pmatrix} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$.",
        "Magnitude: $\\sqrt{3^2+4^2} = \\sqrt{25} = 5$.",
      ],
      answer:
        "$\\vec{AB}=\\begin{pmatrix}3\\\\4\\end{pmatrix}$, $|\\vec{AB}|=5$",
    },
    commonMistakes: [
      "Computing $\\vec{AB}$ as initial minus final instead of final minus initial",
      "Adding vectors of different dimensions",
      "Forgetting that scalar multiplication scales each component",
    ],
    realLifeLink:
      "Vectors describe displacement in navigation, forces in physics, velocities and any quantity needing both size and direction.",
  },
  principles: [
    {
      kind: "definition",
      title: "Vector",
      statement:
        "A quantity with magnitude and direction, written as a column vector or with an arrow.",
    },
    {
      kind: "formula",
      title: "Magnitude",
      statement: "$|\\begin{pmatrix}x\\\\y\\end{pmatrix}| = \\sqrt{x^2+y^2}$.",
    },
    {
      kind: "property",
      title: "Componentwise operations",
      statement:
        "Addition, subtraction and scalar multiplication are done component by component.",
    },
  ],
  questions: [
    q1(
      "kcmath2-a-vec-01",
      "foundation",
      "What is the position vector of the point $(3, 5)$?",
      text([
        "column vector with components 3 and 5",
        "vector (3, 5) from origin",
      ]),
      "$\\begin{pmatrix}3\\\\5\\end{pmatrix}$",
      ["The coordinates give the components of the position vector."],
    ),
    q1(
      "kcmath2-a-vec-02",
      "foundation",
      "Find $\\vec{AB}$ for $A(1,1)$ and $B(4,5)$.",
      text(["$\\begin{pmatrix}3\\\\4\\end{pmatrix}$", "(3, 4)"]),
      "$\\begin{pmatrix}3\\\\4\\end{pmatrix}$",
      [
        "$\\vec{AB} = \\begin{pmatrix}4-1\\\\5-1\\end{pmatrix} = \\begin{pmatrix}3\\\\4\\end{pmatrix}$.",
      ],
    ),
    q1(
      "kcmath2-a-vec-03",
      "foundation",
      "What is the magnitude of $\\begin{pmatrix}3\\\\4\\end{pmatrix}$?",
      num(5),
      "$5$",
      ["$\\sqrt{9+16} = \\sqrt{25} = 5$."],
    ),
    q1(
      "kcmath2-a-vec-04",
      "foundation",
      "A vector has magnitude and what else?",
      mcq(["direction", "colour", "mass"], 0),
      "Direction",
      ["Vectors need both magnitude and direction."],
    ),
    q1(
      "kcmath2-a-vec-05",
      "foundation",
      "Compute $\\begin{pmatrix}2\\\\3\\end{pmatrix} + \\begin{pmatrix}1\\\\4\\end{pmatrix}$.",
      text(["$\\begin{pmatrix}3\\\\7\\end{pmatrix}$", "(3, 7)"]),
      "$\\begin{pmatrix}3\\\\7\\end{pmatrix}$",
      ["Add components: $2+1=3$, $3+4=7$."],
    ),
    q1(
      "kcmath2-a-vec-06",
      "foundation",
      "Compute $3\\begin{pmatrix}2\\\\1\\end{pmatrix}$.",
      text(["$\\begin{pmatrix}6\\\\3\\end{pmatrix}$", "(6, 3)"]),
      "$\\begin{pmatrix}6\\\\3\\end{pmatrix}$",
      ["Multiply each component by 3."],
    ),
    q1(
      "kcmath2-a-vec-07",
      "foundation",
      "Compute $\\begin{pmatrix}5\\\\7\\end{pmatrix} - \\begin{pmatrix}2\\\\3\\end{pmatrix}$.",
      text(["$\\begin{pmatrix}3\\\\4\\end{pmatrix}$", "(3, 4)"]),
      "$\\begin{pmatrix}3\\\\4\\end{pmatrix}$",
      ["Subtract components: $5-2=3$, $7-3=4$."],
    ),
    q1(
      "kcmath2-a-vec-08",
      "foundation",
      "What is the magnitude of $\\begin{pmatrix}6\\\\8\\end{pmatrix}$?",
      num(10),
      "$10$",
      ["$\\sqrt{36+64}=\\sqrt{100}=10$."],
    ),
    bq({
      key: "kcmath2-a-vec-09",
      difficulty: "standard",
      prompt:
        "Find $\\vec{PQ}$ where $P(-1, 3)$ and $Q(2, -1)$, and state its magnitude.",
      answer: text([
        "$\\begin{pmatrix}3\\\\-4\\end{pmatrix}$, magnitude $5$",
        "(3, -4), 5",
      ]),
      finalAnswer:
        "$\\vec{PQ}=\\begin{pmatrix}3\\\\-4\\end{pmatrix}$, $|\\vec{PQ}|=5$",
      steps: [
        [
          "Compute components",
          "$\\vec{PQ}=\\begin{pmatrix}2-(-1)\\\\-1-3\\end{pmatrix}=\\begin{pmatrix}3\\\\-4\\end{pmatrix}$.",
          "M1",
        ],
        ["Magnitude", "$\\sqrt{9+16}=5$.", "A1"],
      ],
    }),
    q1(
      "kcmath2-a-vec-10",
      "standard",
      "If $\\vec{a}=\\begin{pmatrix}2\\\\-1\\end{pmatrix}$ and $\\vec{b}=\\begin{pmatrix}1\\\\3\\end{pmatrix}$, find $\\vec{a}+\\vec{b}$.",
      text(["$\\begin{pmatrix}3\\\\2\\end{pmatrix}$", "(3, 2)"]),
      "$\\begin{pmatrix}3\\\\2\\end{pmatrix}$",
      ["$2+1=3$, $-1+3=2$."],
    ),
    q1(
      "kcmath2-a-vec-11",
      "standard",
      "Find the magnitude of $\\begin{pmatrix}5\\\\12\\end{pmatrix}$.",
      num(13),
      "$13$",
      ["$\\sqrt{25+144}=\\sqrt{169}=13$."],
    ),
    bq({
      key: "kcmath2-a-vec-12",
      difficulty: "standard",
      prompt:
        "Given $\\vec{u}=\\begin{pmatrix}4\\\\2\\end{pmatrix}$, find $2\\vec{u}$ and $-\\vec{u}$.",
      answer: text([
        "$\\begin{pmatrix}8\\\\4\\end{pmatrix}$ and $\\begin{pmatrix}-4\\\\-2\\end{pmatrix}$",
        "(8,4) and (-4,-2)",
      ]),
      finalAnswer:
        "$2\\vec{u}=\\begin{pmatrix}8\\\\4\\end{pmatrix}$, $-\\vec{u}=\\begin{pmatrix}-4\\\\-2\\end{pmatrix}$",
      steps: [
        [
          "Scale by 2",
          "$2\\vec{u}=\\begin{pmatrix}8\\\\4\\end{pmatrix}$.",
          "M1",
        ],
        [
          "Negative scalar",
          "$-\\vec{u}=\\begin{pmatrix}-4\\\\-2\\end{pmatrix}$ (opposite direction).",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath2-a-vec-13",
      "standard",
      "What is $\\vec{AC}$ when $A$ is the origin and $C$ is $(6,8)$?",
      text(["$\\begin{pmatrix}6\\\\8\\end{pmatrix}$", "(6, 8)"]),
      "$\\begin{pmatrix}6\\\\8\\end{pmatrix}$",
      ["Position vector of $C$ from origin: $(6,8)$."],
    ),
    q1(
      "kcmath2-a-vec-14",
      "standard",
      "Which describes the vector $\\begin{pmatrix}2\\\\-3\\end{pmatrix}$?",
      mcq(
        [
          "2 right, 3 down",
          "2 up, 3 right",
          "3 right, 2 down",
          "-2 right, 3 down",
        ],
        0,
      ),
      "2 right, 3 down",
      [
        "First component is horizontal displacement, second vertical; negative means down.",
      ],
    ),
    bq({
      key: "kcmath2-a-vec-15",
      difficulty: "advanced",
      prompt: "Find the magnitude of $\\vec{AB}$ where $A(1,2)$ and $B(7,10)$.",
      answer: num(10),
      finalAnswer: "$10$",
      steps: [
        [
          "Find components",
          "$\\vec{AB}=\\begin{pmatrix}7-1\\\\10-2\\end{pmatrix}=\\begin{pmatrix}6\\\\8\\end{pmatrix}$.",
          "M1",
        ],
        ["Magnitude", "$\\sqrt{36+64}=\\sqrt{100}=10$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath2-a-vec-16",
      difficulty: "advanced",
      prompt:
        "Given $\\vec{p}=\\begin{pmatrix}1\\\\2\\end{pmatrix}$ and $\\vec{q}=\\begin{pmatrix}3\\\\-1\\end{pmatrix}$, find $\\vec{p}+2\\vec{q}$.",
      answer: text(["$\\begin{pmatrix}7\\\\0\\end{pmatrix}$", "(7, 0)"]),
      finalAnswer: "$\\begin{pmatrix}7\\\\0\\end{pmatrix}$",
      steps: [
        [
          "Compute $2\\vec{q}$",
          "$2\\vec{q}=\\begin{pmatrix}6\\\\-2\\end{pmatrix}$.",
          "M1",
        ],
        [
          "Add",
          "$\\vec{p}+2\\vec{q}=\\begin{pmatrix}1+6\\\\2+(-2)\\end{pmatrix}=\\begin{pmatrix}7\\\\0\\end{pmatrix}$.",
          "A1",
        ],
      ],
    }),
  ],
});

export const kcseMathF2ExpandA: StrandSeed[] = [
  {
    slug: "number-systems-and-series",
    title: "Number Systems and Series",
    subStrands: [
      {
        slug: "number-bases",
        title: "Number bases",
        description:
          "Place value in bases other than ten, base conversion and binary arithmetic.",
        concepts: [numberBases],
      },
      {
        slug: "logarithms-and-series",
        title: "Logarithms and series",
        description:
          "Logarithms as inverse indices, and arithmetic and geometric series.",
        concepts: [logarithms, series],
      },
    ],
  },
  {
    slug: "algebra-work",
    title: "Algebra Work",
    subStrands: [
      {
        slug: "equations-and-inequalities",
        title: "Equations and inequalities",
        description:
          "Linear inequalities, simultaneous equations and linear programming.",
        concepts: [inequalities, simultaneous, linearProgramming],
      },
      {
        slug: "vectors",
        title: "Vectors",
        description: "Position vectors, vector operations and magnitude.",
        concepts: [vectorsIntro],
      },
    ],
  },
];
