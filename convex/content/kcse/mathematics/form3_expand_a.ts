import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 3 Mathematics expansion A.
 * Deepens number work (indices, surds, standard form; number bases in
 * other bases), develops algebra (polynomials, factor and remainder
 * theorems, rational expressions) and introduces calculus (differentiation
 * from first principles through tangents, normals and stationary points;
 * integration and areas), plus advanced loci and constructions.
 * Question keys use the prefix kcmath3-a-. */

const indicesStandardForm = makeConcept({
  slug: "indices-surds-and-standard-form",
  title: "Indices, surds and standard form",
  summary:
    "Apply the full laws of indices including zero, negative and fractional powers, simplify surds, rationalise denominators and use standard form for very large and small numbers.",
  lesson: {
    objectives: [
      "Apply zero, negative and fractional indices",
      "Simplify surds and rationalise denominators",
      "Write numbers in standard form and compute with them",
    ],
    explanation: [
      "Beyond positive integer powers, indices include zero, negative and fractional powers. Any non-zero number to the power zero is $1$; a negative index means a reciprocal, so $a^{-n} = \\frac{1}{a^n}$; and a fractional index is a root, so $a^{m/n} = \\sqrt[n]{a^m}$. For example $8^{2/3} = \\sqrt[3]{8^2} = \\sqrt[3]{64} = 4$ and $16^{-1/2} = \\frac{1}{\\sqrt{16}} = \\frac{1}{4}$.",
      "A surd is an irrational root such as $\\sqrt{2}$ or $\\sqrt{18}$. Surds are simplified by extracting square factors: $\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$. To remove a surd from a denominator, multiply top and bottom by a conjugate or by the surd itself: $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ and $\\frac{5}{3-\\sqrt{2}} = \\frac{5(3+\\sqrt{2})}{(3-\\sqrt{2})(3+\\sqrt{2})} = \\frac{5(3+\\sqrt{2})}{7}$.",
      "Standard form writes a number as $a \\times 10^n$ where $1 \\le a < 10$ and $n$ is an integer: $45\\,000 = 4.5 \\times 10^4$ and $0.000045 = 4.5 \\times 10^{-5}$. Very large or small numbers — populations, atomic sizes, distances in space — are handled efficiently in standard form: $(3 \\times 10^4)(2 \\times 10^{-2}) = 6 \\times 10^2 = 600$.",
    ],
    keyFacts: [
      {
        title: "Index laws",
        statement:
          "$a^m \\times a^n = a^{m+n}$; $a^m \\div a^n = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0 = 1$; $a^{-n} = \\frac{1}{a^n}$; $a^{m/n} = \\sqrt[n]{a^m}$.",
      },
      {
        title: "Fractional index",
        statement:
          "$a^{1/n}$ is the $n$th root of $a$; $a^{m/n} = (\\sqrt[n]{a})^m$.",
      },
      {
        title: "Surd rules",
        statement:
          "$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$; $\\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}$; rationalise with the conjugate $a+b\\sqrt{c} \\leftrightarrow a-b\\sqrt{c}$.",
      },
      {
        title: "Standard form",
        statement:
          "$N = a \\times 10^n$ with $1 \\le a < 10$; $n > 0$ for large numbers, $n < 0$ for small.",
      },
    ],
    workedExample: {
      problem: "Evaluate $27^{-2/3}$.",
      steps: [
        "$27^{-2/3} = \\frac{1}{27^{2/3}}$ — negative index means reciprocal.",
        "$27^{1/3} = 3$, so $27^{2/3} = 3^2 = 9$.",
        "$27^{-2/3} = \\frac{1}{9}$.",
      ],
      answer: "$\\frac{1}{9}$",
    },
    commonMistakes: [
      "Treating $a^{-n}$ as $-a^n$ instead of $\\frac{1}{a^n}$",
      "Reading $a^{m/n}$ as $(a^m)/n$ instead of the $n$th root of $a^m$",
      "Writing standard form with $a \\ge 10$ or forgetting the negative power for small numbers",
      "Forgetting to multiply by the conjugate when rationalising a denominator with two terms",
    ],
    realLifeLink:
      "Standard form is essential in science: the mass of an electron, the distance to the nearest star and national budgets are all quoted in powers of ten.",
  },
  principles: [
    {
      kind: "law",
      title: "Laws of indices",
      statement:
        "$a^m a^n = a^{m+n}$; $a^m/a^n = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0=1$; $a^{-n}=1/a^n$; $a^{m/n}=\\sqrt[n]{a^m}$.",
    },
    {
      kind: "convention",
      title: "Standard form",
      statement:
        "$a \\times 10^n$ with $1 \\le a < 10$ and $n \\in \\mathbb{Z}$.",
    },
    {
      kind: "property",
      title: "Rationalising",
      statement:
        "Multiply numerator and denominator by the surd or its conjugate to remove radicals from the denominator.",
    },
  ],
  questions: [
    q1("kcmath3-a-idx-01", "foundation", "Evaluate $7^0$.", num(1), "$1$", [
      "Any non-zero number to the power zero is $1$.",
    ]),
    q1(
      "kcmath3-a-idx-02",
      "foundation",
      "Evaluate $10^{-2}$.",
      num(0.01),
      "$0.01$",
      ["$10^{-2} = \\frac{1}{10^2} = \\frac{1}{100} = 0.01$."],
    ),
    q1(
      "kcmath3-a-idx-03",
      "foundation",
      "Write $6 \\times 10^5$ as an ordinary number.",
      num(600000),
      "$600\\,000$",
      ["Move the decimal point five places right: $600\\,000$."],
    ),
    q1(
      "kcmath3-a-idx-04",
      "foundation",
      "Write $0.00082$ in standard form.",
      mcq(
        [
          "$8.2 \\times 10^{-4}$",
          "$8.2 \\times 10^{-3}$",
          "$82 \\times 10^{-5}$",
          "$0.82 \\times 10^{-3}$",
        ],
        0,
      ),
      "$8.2 \\times 10^{-4}$",
      [
        "$0.00082 = 8.2 \\times 10^{-4}$; $n$ counts the places the decimal moves.",
      ],
    ),
    q1(
      "kcmath3-a-idx-05",
      "foundation",
      "Which is the largest: $2^5$, $3^3$ or $4^{3/2}$?",
      mcq(
        [
          "$2^5 = 32$",
          "$3^3 = 27$",
          "$4^{3/2} = 8$",
          "$5^{3/2} \\approx 11.2$",
        ],
        0,
      ),
      "$2^5$",
      ["$32 > 27 > 11.2 > 8$, so $2^5$ is largest."],
    ),
    q1(
      "kcmath3-a-idx-06",
      "standard",
      "Simplify $3^2 \\times 3^{-5}$ in index form.",
      text(["$3^{-3}$", "3^-3"]),
      "$3^{-3}$",
      ["Add indices: $3^{2 + (-5)} = 3^{-3}$."],
    ),
    q1("kcmath3-a-idx-07", "standard", "Evaluate $8^{2/3}$.", num(4), "$4$", [
      "$8^{2/3} = \\sqrt[3]{64} = 4$ since $4^3 = 64$.",
    ]),
    q1("kcmath3-a-idx-08", "standard", "Evaluate $16^{3/4}$.", num(8), "$8$", [
      "$16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8$.",
    ]),
    q1(
      "kcmath3-a-idx-09",
      "standard",
      "Evaluate $(-27)^{-1/3}$.",
      num(-0.3333333333, undefined, 0.001),
      "$-\\frac{1}{3}$",
      [
        "$(-27)^{1/3} = -3$, so $(-27)^{-1/3} = -\\frac{1}{3} \\approx -0.333$.",
      ],
    ),
    q1(
      "kcmath3-a-idx-10",
      "standard",
      "Simplify $\\sqrt{18}$ into surd form.",
      text(["$3\\sqrt{2}$", "3sqrt2", "3√2"]),
      "$3\\sqrt{2}$",
      ["$\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$."],
    ),
    q1(
      "kcmath3-a-idx-11",
      "standard",
      "Simplify $\\sqrt{50} + \\sqrt{18}$.",
      text(["$8\\sqrt{2}$", "8sqrt2", "8√2"]),
      "$8\\sqrt{2}$",
      ["$5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$."],
    ),
    q1(
      "kcmath3-a-idx-12",
      "standard",
      "Rationalise the denominator of $\\frac{1}{\\sqrt{3}}$.",
      text(["$\\frac{\\sqrt{3}}{3}$", "sqrt3/3", "√3/3"]),
      "$\\frac{\\sqrt{3}}{3}$",
      ["Multiply top and bottom by $\\sqrt{3}$: $\\frac{\\sqrt{3}}{3}$."],
    ),
    bq({
      key: "kcmath3-a-idx-13",
      difficulty: "standard",
      prompt: "Evaluate $(3 \\times 10^4)(2 \\times 10^{-2})$.",
      answer: num(600),
      finalAnswer: "$600$",
      steps: [
        [
          "Multiply the mantissas and add the powers",
          "$(3 \\times 2) \\times 10^{4 + (-2)} = 6 \\times 10^2$.",
          "M1",
        ],
        ["Evaluate", "$6 \\times 10^2 = 600$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-idx-14",
      "standard",
      "Simplify $\\frac{6x^2 y}{9xy^2}$.",
      text(["$\\frac{2x}{3y}$", "2x/3y"]),
      "$\\frac{2x}{3y}$",
      ["Cancel $3x$ and one $y$: $\\frac{2x}{3y}$."],
    ),
    bq({
      key: "kcmath3-a-idx-15",
      difficulty: "standard",
      prompt: "Evaluate $\\frac{8 \\times 10^9}{2 \\times 10^4}$.",
      answer: num(200000),
      finalAnswer: "$4 \\times 10^5$",
      steps: [
        [
          "Divide mantissas, subtract powers",
          "$\\frac{8}{2} \\times 10^{9-4} = 4 \\times 10^5$.",
          "M1",
        ],
        ["Write the value", "$4 \\times 10^5 = 400\\,000$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-idx-16",
      "advanced",
      "Solve for $x$: $4^x = \\frac{1}{8}$.",
      text(["$x = -\\frac{3}{2}$", "x = -3/2", "-1.5"]),
      "$x = -\\frac{3}{2}$",
      [
        "Write both as powers of $2$: $2^{2x} = 2^{-3}$, so $2x = -3$ and $x = -\\frac{3}{2}$.",
      ],
    ),
    bq({
      key: "kcmath3-a-idx-17",
      difficulty: "advanced",
      prompt: "Rationalise the denominator of $\\frac{5}{3 - \\sqrt{2}}$.",
      answer: text(["$\\frac{5(3+\\sqrt{2})}{7}$", "5(3+√2)/7"]),
      finalAnswer: "$\\frac{5(3+\\sqrt{2})}{7}$",
      steps: [
        [
          "Multiply by the conjugate",
          "$\\frac{5}{3-\\sqrt{2}} \\times \\frac{3+\\sqrt{2}}{3+\\sqrt{2}} = \\frac{5(3+\\sqrt{2})}{9-2}$.",
          "M1",
        ],
        ["Simplify", "$= \\frac{5(3+\\sqrt{2})}{7}$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-idx-18",
      "advanced",
      "Simplify $\\frac{(x^{-2} y^3)^2}{x^4}$.",
      text(["$\\frac{y^6}{x^8}$", "y^6/x^8"]),
      "$\\frac{y^6}{x^8}$",
      [
        "Numerator: $x^{-4}y^6$; divide by $x^4$ gives $x^{-8}y^6 = \\frac{y^6}{x^8}$.",
      ],
    ),
    bq({
      key: "kcmath3-a-idx-19",
      difficulty: "advanced",
      prompt:
        "A bacterium doubles every hour. Write the population after $t$ hours starting from $N_0$ bacteria in index form, then find the population after 10 hours if $N_0 = 500$.",
      answer: num(512000),
      finalAnswer: "$512\\,000$ bacteria",
      steps: [
        ["Model the growth", "Population $= N_0 \\times 2^t$.", "M1"],
        [
          "Substitute $t=10$",
          "$500 \\times 2^{10} = 500 \\times 1024 = 512\\,000$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-idx-20",
      "advanced",
      "Evaluate $\\left(\\frac{1}{27}\\right)^{-2/3}$.",
      num(9),
      "$9$",
      [
        "$27^{2/3} = 9$, and the negative exponent inverts: $\\left(\\frac{1}{27}\\right)^{-2/3} = 27^{2/3} = 9$.",
      ],
    ),
    q1(
      "kcmath3-a-idx-21",
      "advanced",
      "Express $0.0000307$ correct to 2 significant figures in standard form.",
      text(["$3.1 \\times 10^{-5}$", "3.1e-5"]),
      "$3.1 \\times 10^{-5}$",
      [
        "$0.0000307 = 3.07 \\times 10^{-5}$; to 2 s.f. the $7$ rounds up: $3.1 \\times 10^{-5}$.",
      ],
    ),
    bq({
      key: "kcmath3-a-idx-22",
      difficulty: "advanced",
      prompt: "Solve for $x$: $9^{x} = 27$.",
      answer: text(["$x = \\frac{3}{2}$", "x = 3/2", "1.5"]),
      finalAnswer: "$x = \\frac{3}{2}$",
      steps: [
        [
          "Write both sides as powers of 3",
          "$3^{2x} = 3^3$, so $2x = 3$.",
          "M1",
        ],
        ["Solve", "$x = \\frac{3}{2}$.", "A1"],
      ],
    }),
  ],
});

const numberBasesDeep = makeConcept({
  slug: "number-bases-in-depth",
  title: "Number bases in depth",
  summary:
    "Convert between non-decimal bases, perform arithmetic in other bases, count numbers in a given base and solve for unknown digits.",
  lesson: {
    objectives: [
      "Convert between any two bases via decimal",
      "Add, subtract and multiply in bases other than ten",
      "Count and compare numbers in a given base",
    ],
    explanation: [
      "Conversion between two non-decimal bases always goes through decimal: convert the first number to decimal using place values, then convert the decimal result to the target base by repeated division. For example $45_6 = 4 \\times 6 + 5 = 29$ in decimal, and $29 = 1 \\times 27 + 0 \\times 9 + 0 \\times 3 + 2$ gives $1002_3$.",
      "Arithmetic in another base works exactly like base ten, except the base replaces ten in every rule. Adding $24_5 + 13_5$: units $4+3 = 7 = 12_5$, write $2$ carry $1$; fives column $2+1+1 = 4$, giving $42_5$. Check: $14 + 8 = 22 = 42_5$.",
      "A number with $n$ digits in base $b$ ranges from $b^{n-1}$ to $b^n - 1$ in decimal. The largest two-digit number in base $7$ is $66_7 = 48$, and the number of three-digit numbers in base $4$ is $3 \\times 4 \\times 4 = 48$ (first digit cannot be zero).",
    ],
    keyFacts: [
      {
        title: "Conversion",
        statement:
          "To change base, convert to decimal first, then divide repeatedly by the new base.",
      },
      {
        title: "Arithmetic in base b",
        statement:
          "Columns are powers of $b$; carry or borrow when a column reaches $b$.",
      },
      {
        title: "Digit count",
        statement:
          "An $n$-digit number in base $b$ lies between $b^{n-1}$ and $b^n - 1$.",
      },
    ],
    workedExample: {
      problem: "Convert $100$ in decimal to base eight.",
      steps: [
        "$100 \\div 8 = 12$ remainder $4$.",
        "$12 \\div 8 = 1$ remainder $4$; $1 \\div 8 = 0$ remainder $1$.",
        "Read remainders in reverse: $144_8$.",
      ],
      answer: "$144_8$",
    },
    commonMistakes: [
      "Forgetting that the digit zero cannot lead a number in any base",
      "Reading remainders in the wrong order when converting to another base",
      "Carrying a value equal to the base instead of writing zero and carrying one",
    ],
    realLifeLink:
      "Different bases appear wherever grouping differs from ten: hours and minutes (base 60), music octaves and computer memory addressing all use mixed or non-decimal bases.",
  },
  principles: [
    {
      kind: "formula",
      title: "Place value",
      statement:
        "Digit $d$ in place $i$ of a base-$b$ number contributes $d \\times b^i$ to the decimal value.",
    },
    {
      kind: "convention",
      title: "Conversion route",
      statement: "Between non-decimal bases, always convert through decimal.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-base-01",
      "foundation",
      "Convert $21_5$ to decimal.",
      num(11),
      "$11$",
      ["$2 \\times 5 + 1 = 11$."],
    ),
    q1(
      "kcmath3-a-base-02",
      "foundation",
      "Convert $12_3$ to decimal.",
      num(5),
      "$5$",
      ["$1 \\times 3 + 2 = 5$."],
    ),
    q1(
      "kcmath3-a-base-03",
      "foundation",
      "What is the decimal value of $34_5$?",
      num(19),
      "$19$",
      ["$3 \\times 5 + 4 = 19$."],
    ),
    q1(
      "kcmath3-a-base-04",
      "foundation",
      "Write $333_3$ in decimal.",
      num(39),
      "$39$",
      ["$27 + 9 + 3 = 39$."],
    ),
    q1(
      "kcmath3-a-base-05",
      "foundation",
      "Which digit cannot appear in a base six number?",
      mcq(["$3$", "$4$", "$5$", "$9$"], 3),
      "$9$",
      ["Base six uses only digits $0$ to $5$, so $9$ cannot appear."],
    ),
    q1(
      "kcmath3-a-base-06",
      "standard",
      "Convert $101_2$ to base four.",
      text(["$11_4$", "11 base 4"]),
      "$11_4$",
      ["$101_2 = 5$ in decimal, and $5 = 1 \\times 4 + 1 = 11_4$."],
    ),
    q1(
      "kcmath3-a-base-07",
      "standard",
      "Convert $777_8$ to decimal.",
      num(511),
      "$511$",
      ["$7 \\times 64 + 7 \\times 8 + 7 = 448 + 56 + 7 = 511$."],
    ),
    q1(
      "kcmath3-a-base-08",
      "standard",
      "The number $12_b$ equals $10$ in decimal. Find $b$.",
      num(8),
      "$b = 8$",
      ["$1 \\times b + 2 = 10$, so $b = 8$."],
    ),
    q1(
      "kcmath3-a-base-09",
      "standard",
      "Convert $2A_{16}$ to decimal.",
      num(42),
      "$42$",
      ["$2 \\times 16 + 10 = 42$ since $A = 10$."],
    ),
    q1(
      "kcmath3-a-base-10",
      "standard",
      "What is the value of the largest two-digit number in base seven?",
      num(48),
      "$48$",
      ["Largest is $66_7 = 6 \\times 7 + 6 = 48$."],
    ),
    bq({
      key: "kcmath3-a-base-11",
      difficulty: "standard",
      prompt: "Write $37$ in base five.",
      answer: text(["$122_5$", "122 base 5"]),
      finalAnswer: "$122_5$",
      steps: [
        [
          "Divide repeatedly by 5",
          "$37 \\div 5 = 7$ r $2$; $7 \\div 5 = 1$ r $2$; $1 \\div 5 = 0$ r $1$.",
          "M1",
        ],
        ["Read remainders in reverse", "$122_5$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-base-12",
      difficulty: "standard",
      prompt: "Add $24_5 + 13_5$ in base five.",
      answer: text(["$42_5$", "42 base 5"]),
      finalAnswer: "$42_5$",
      steps: [
        ["Add units column", "$4 + 3 = 7 = 12_5$: write $2$, carry $1$.", "M1"],
        ["Add fives column", "$2 + 1 + 1 = 4$: result $42_5$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-base-13",
      difficulty: "standard",
      prompt: "Subtract $32_5 - 14_5$ in base five.",
      answer: text(["$13_5$", "13 base 5"]),
      finalAnswer: "$13_5$",
      steps: [
        ["Units: borrow one five", "$12 - 4 = 3$ in the units column.", "M1"],
        ["Fives column", "$3 - 1 - 1 = 1$: result $13_5$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-base-14",
      "standard",
      "Multiply $11_2 \\times 11_2$ in binary.",
      text(["$1001_2$", "1001 base 2"]),
      "$1001_2$",
      ["$3 \\times 3 = 9 = 1001_2$."],
    ),
    q1(
      "kcmath3-a-base-15",
      "standard",
      "How many three-digit numbers exist in base four?",
      num(48),
      "$48$",
      [
        "First digit: $3$ choices ($1$-$3$); other two digits: $4$ each: $3 \\times 4 \\times 4 = 48$.",
      ],
    ),
    bq({
      key: "kcmath3-a-base-16",
      difficulty: "advanced",
      prompt: "Convert $45_6$ to base three.",
      answer: text(["$1002_3$", "1002 base 3"]),
      finalAnswer: "$1002_3$",
      steps: [
        ["Convert to decimal", "$45_6 = 4 \\times 6 + 5 = 29$.", "M1"],
        [
          "Convert 29 to base 3",
          "$29 = 27 + 2 = 1 \\times 3^3 + 0 \\times 3^2 + 0 \\times 3 + 2 = 1002_3$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-base-17",
      difficulty: "advanced",
      prompt: "Multiply $12_3 \\times 2_3$ in base three.",
      answer: text(["$101_3$", "101 base 3"]),
      finalAnswer: "$101_3$",
      steps: [
        [
          "Units column",
          "$2 \\times 2 = 4 = 11_3$: write $1$, carry $1$.",
          "M1",
        ],
        [
          "Threes column",
          "$1 \\times 2 + 1 = 3 = 10_3$: write $0$, carry $1$; thousands column $1$: result $101_3$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-base-18",
      "advanced",
      "Convert $0.1_2$ to a decimal fraction.",
      num(0.5),
      "$0.5$",
      ["$0.1_2 = 1 \\times 2^{-1} = 0.5$."],
    ),
    bq({
      key: "kcmath3-a-base-19",
      difficulty: "advanced",
      prompt:
        "In base $b$, the number $23_b$ equals $19$ in decimal. Find $b$.",
      answer: num(8),
      finalAnswer: "$b = 8$",
      steps: [
        ["Form the equation", "$2b + 3 = 19$.", "M1"],
        ["Solve", "$2b = 16$, so $b = 8$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-base-20",
      "advanced",
      "Express $255$ in base sixteen.",
      text(["$FF_{16}$", "FF base 16", "ff_16"]),
      "$FF_{16}$",
      ["$255 = 15 \\times 16 + 15$, and $15 = F$ in hexadecimal: $FF_{16}$."],
    ),
  ],
});

const polynomials = makeConcept({
  slug: "polynomials-factor-and-remainder-theorems",
  title: "Polynomials: factor and remainder theorems",
  summary:
    "Expand and factorise polynomials, apply the remainder and factor theorems, and solve polynomial equations.",
  lesson: {
    objectives: [
      "Expand and factorise quadratic and cubic polynomials",
      "Apply the remainder theorem to find remainders",
      "Use the factor theorem to test and find factors",
    ],
    explanation: [
      "A polynomial is an expression like $x^3 - 3x^2 + 4$ built from powers of $x$ with constant coefficients. Factorisation reverses expansion: $x^2 + 5x + 6 = (x+2)(x+3)$, found by looking for two numbers that multiply to $6$ and add to $5$.",
      "The remainder theorem states that when $f(x)$ is divided by $(x - a)$, the remainder is $f(a)$. For example, the remainder of $x^3 + 2x^2 - 5x + 1$ divided by $(x-2)$ is $f(2) = 8 + 8 - 10 + 1 = 7$. The factor theorem is the special case: $(x - a)$ is a factor of $f(x)$ exactly when $f(a) = 0$.",
      "These theorems let you solve polynomial equations: factorise fully, then set each factor to zero. For $2x^2 - x - 6 = 0$, factorise as $(2x+3)(x-2) = 0$ giving $x = -\\frac{3}{2}$ or $x = 2$.",
    ],
    keyFacts: [
      {
        title: "Remainder theorem",
        statement: "Remainder of $f(x) \\div (x - a)$ is $f(a)$.",
      },
      {
        title: "Factor theorem",
        statement: "$(x - a)$ is a factor of $f(x)$ if and only if $f(a) = 0$.",
      },
      {
        title: "Quadratic factorisation",
        statement:
          "$ax^2 + bx + c = (px + q)(rx + s)$ where $pr = a$, $qs = c$, $ps + qr = b$.",
      },
    ],
    workedExample: {
      problem:
        "Find the remainder when $x^3 - 3x^2 + 4$ is divided by $(x - 2)$.",
      steps: [
        "By the remainder theorem the remainder is $f(2)$.",
        "$f(2) = 8 - 12 + 4 = 0$.",
      ],
      answer: "Remainder $= 0$, so $(x-2)$ is a factor.",
    },
    commonMistakes: [
      "Using $f(-a)$ instead of $f(a)$ for a divisor $(x + a)$ — remember $x + a = x - (-a)$",
      "Forgetting the sign when expanding $(x - 3)(x + 2)$",
      "Stopping at one factor when the polynomial needs full factorisation",
    ],
    realLifeLink:
      "Polynomial equations model projectile motion, profit curves and the shape of arches and bridges.",
  },
  principles: [
    {
      kind: "law",
      title: "Remainder theorem",
      statement: "The remainder on dividing $f(x)$ by $(x - a)$ is $f(a)$.",
    },
    {
      kind: "law",
      title: "Factor theorem",
      statement: "$(x - a)$ is a factor of $f(x)$ iff $f(a) = 0$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-poly-01",
      "foundation",
      "Factorise $x^2 + 5x + 6$.",
      text(["$(x+2)(x+3)$", "(x+2)(x+3)", "x+2)(x+3"]),
      "$(x+2)(x+3)$",
      ["Need two numbers multiplying to $6$ and adding to $5$: $2$ and $3$."],
    ),
    q1(
      "kcmath3-a-poly-02",
      "foundation",
      "Factorise $x^2 - 9$.",
      text(["$(x-3)(x+3)$", "(x-3)(x+3)"]),
      "$(x-3)(x+3)$",
      ["Difference of squares: $x^2 - 3^2 = (x-3)(x+3)$."],
    ),
    q1(
      "kcmath3-a-poly-03",
      "foundation",
      "Expand $(x + 3)(x - 2)$.",
      text(["$x^2 + x - 6$", "x^2+x-6"]),
      "$x^2 + x - 6$",
      ["$x^2 - 2x + 3x - 6 = x^2 + x - 6$."],
    ),
    q1(
      "kcmath3-a-poly-04",
      "foundation",
      "Solve $x^2 - 5x + 6 = 0$.",
      text(["$x = 2$ or $x = 3$", "x=2,3", "2 and 3"]),
      "$x = 2$ or $x = 3$",
      ["$(x-2)(x-3) = 0$ gives $x = 2$ or $x = 3$."],
    ),
    q1(
      "kcmath3-a-poly-05",
      "foundation",
      "If $f(x) = x^2 - 4x + 3$, find $f(2)$.",
      num(-1),
      "$-1$",
      ["$f(2) = 4 - 8 + 3 = -1$."],
    ),
    q1(
      "kcmath3-a-poly-06",
      "standard",
      "Factorise $2x^2 + 7x + 3$.",
      text(["$(2x+1)(x+3)$", "(2x+1)(x+3)"]),
      "$(2x+1)(x+3)$",
      ["$(2x+1)(x+3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$."],
    ),
    q1(
      "kcmath3-a-poly-07",
      "standard",
      "Factorise $x^2 - x - 12$.",
      text(["$(x-4)(x+3)$", "(x-4)(x+3)"]),
      "$(x-4)(x+3)$",
      ["Numbers multiplying to $-12$ and adding to $-1$: $-4$ and $3$."],
    ),
    bq({
      key: "kcmath3-a-poly-08",
      difficulty: "standard",
      prompt:
        "Find the remainder when $x^3 + 2x^2 - 5x + 1$ is divided by $(x - 2)$.",
      answer: num(7),
      finalAnswer: "$7$",
      steps: [
        ["Apply the remainder theorem", "Remainder $= f(2)$.", "M1"],
        ["Evaluate", "$f(2) = 8 + 8 - 10 + 1 = 7$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-poly-09",
      difficulty: "standard",
      prompt:
        "Find the remainder when $2x^3 - 3x + 4$ is divided by $(x + 1)$.",
      answer: num(5),
      finalAnswer: "$5$",
      steps: [
        ["Note $x + 1 = x - (-1)$", "Remainder $= f(-1)$.", "M1"],
        ["Evaluate", "$f(-1) = -2 + 3 + 4 = 5$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-poly-10",
      "standard",
      "Is $(x - 2)$ a factor of $x^3 - 3x^2 + 4$?",
      text(["Yes", "yes, since f(2) = 0", "yes f(2)=0"]),
      "Yes",
      [
        "$f(2) = 8 - 12 + 4 = 0$, so by the factor theorem $(x-2)$ is a factor.",
      ],
    ),
    q1(
      "kcmath3-a-poly-11",
      "standard",
      "Solve $2x^2 - x - 6 = 0$.",
      text(["$x = 2$ or $x = -\\frac{3}{2}$", "x=2 or x=-3/2", "2, -1.5"]),
      "$x = 2$ or $x = -\\frac{3}{2}$",
      ["$(2x+3)(x-2) = 0$ gives $x = -\\frac{3}{2}$ or $x = 2$."],
    ),
    bq({
      key: "kcmath3-a-poly-12",
      difficulty: "standard",
      prompt:
        "Find the remainder when $x^4 - 2x^2 + 3$ is divided by $(x - 1)$.",
      answer: num(2),
      finalAnswer: "$2$",
      steps: [
        ["Apply the remainder theorem", "Remainder $= f(1)$.", "M1"],
        ["Evaluate", "$f(1) = 1 - 2 + 3 = 2$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-poly-13",
      "standard",
      "Find $k$ such that $(x - 3)$ is a factor of $x^2 + kx - 12$.",
      num(1),
      "$k = 1$",
      ["$f(3) = 9 + 3k - 12 = 0$ gives $3k = 3$, so $k = 1$."],
    ),
    bq({
      key: "kcmath3-a-poly-14",
      difficulty: "advanced",
      prompt:
        "Find the remainder when $x^3 + ax^2 - 5x + 6$ is divided by $(x - 2)$, given that the remainder is $0$.",
      answer: num(-1),
      finalAnswer: "$a = -1$",
      steps: [
        [
          "Apply the factor theorem",
          "$f(2) = 0$ since remainder is $0$.",
          "M1",
        ],
        [
          "Solve for $a$",
          "$8 + 4a - 10 + 6 = 0 \\Rightarrow 4a = -4 \\Rightarrow a = -1$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-poly-15",
      "advanced",
      "Factorise completely: $x^3 + x^2 - 6x$.",
      text(["$x(x+3)(x-2)$", "x(x+3)(x-2)"]),
      "$x(x+3)(x-2)$",
      ["$x(x^2 + x - 6) = x(x+3)(x-2)$."],
    ),
    bq({
      key: "kcmath3-a-poly-16",
      difficulty: "advanced",
      prompt:
        "Given that $(x - 1)$ and $(x + 2)$ are factors of $x^3 + ax^2 + bx - 6$, find $a$ and $b$.",
      answer: text(["$a = 4$, $b = 1$", "a=4 b=1"]),
      finalAnswer: "$a = 4$, $b = 1$",
      steps: [
        [
          "Use $f(1) = 0$ and $f(-2) = 0$",
          "$1 + a + b - 6 = 0$ gives $a + b = 5$; $-8 + 4a - 2b - 6 = 0$ gives $2a - b = 7$.",
          "M1",
        ],
        [
          "Solve simultaneously",
          "Adding: $3a = 12$, so $a = 4$ and $b = 1$.",
          "A1",
        ],
      ],
      notes: ["Check: $x^3 + 4x^2 + x - 6 = (x-1)(x+2)(x+3)$."],
    }),
    q1(
      "kcmath3-a-poly-17",
      "advanced",
      "The polynomial $x^3 - 6x^2 + 11x - 6$ has roots $1, 2, 3$. Write it in factorised form.",
      text(["$(x-1)(x-2)(x-3)$", "(x-1)(x-2)(x-3)"]),
      "$(x-1)(x-2)(x-3)$",
      ["Each root $r$ gives a factor $(x - r)$."],
    ),
    bq({
      key: "kcmath3-a-poly-18",
      difficulty: "advanced",
      prompt:
        "Find the value of $k$ for which $(x + 2)$ is a factor of $2x^3 + kx^2 - 5x + 6$.",
      answer: num(0),
      finalAnswer: "$k = 0$",
      steps: [
        ["Apply the factor theorem", "$f(-2) = 0$.", "M1"],
        ["Solve", "$2(-8) + 4k + 10 + 6 = 4k = 0$, so $k = 0$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-poly-19",
      "advanced",
      "If $x - 2$ is a factor of $x^3 + px^2 - 7x + 6$, find $p$.",
      num(0),
      "$p = 0$",
      ["$f(2) = 8 + 4p - 14 + 6 = 4p = 0$, so $p = 0$."],
    ),
    bq({
      key: "kcmath3-a-poly-20",
      difficulty: "advanced",
      prompt: "Expand $(x - 1)(x + 2)(x - 3)$ fully.",
      answer: text(["$x^3 - 2x^2 - 5x + 6$", "x^3-2x^2-5x+6"]),
      finalAnswer: "$x^3 - 2x^2 - 5x + 6$",
      steps: [
        ["Multiply two factors first", "$(x-1)(x+2) = x^2 + x - 2$.", "M1"],
        [
          "Multiply by the third",
          "$(x^2 + x - 2)(x - 3) = x^3 - 2x^2 - 5x + 6$.",
          "A1",
        ],
      ],
    }),
  ],
});

const rationalExpressions = makeConcept({
  slug: "rational-expressions",
  title: "Rational expressions",
  summary:
    "Simplify, add, subtract and solve equations involving algebraic fractions, and state restrictions on variables.",
  lesson: {
    objectives: [
      "Simplify rational expressions by factorising and cancelling",
      "Add and subtract algebraic fractions",
      "Solve equations containing algebraic fractions",
    ],
    explanation: [
      "A rational expression is a fraction with algebraic numerator and denominator, such as $\\frac{x^2 - 9}{x + 3}$. Simplify by factorising both parts and cancelling common factors: $\\frac{x^2 - 9}{x+3} = \\frac{(x-3)(x+3)}{x+3} = x - 3$ for $x \\ne -3$.",
      "To add fractions, find a common denominator. $\\frac{1}{x+2} + \\frac{1}{x-2} = \\frac{(x-2) + (x+2)}{(x+2)(x-2)} = \\frac{2x}{x^2 - 4}$. The denominator is never zero for valid values, so restrictions like $x \\ne \\pm 2$ must be noted.",
      "To solve an equation with fractions, clear denominators by multiplying through, or cross-multiply when there is a single fraction on each side: $\\frac{x+2}{x-3} = 2$ gives $x + 2 = 2(x-3)$, so $x = 8$. Always check the answer does not make any denominator zero.",
    ],
    keyFacts: [
      {
        title: "Simplification",
        statement:
          "Factorise numerator and denominator, then cancel common factors; state excluded values.",
      },
      {
        title: "Common denominator",
        statement:
          "For $\\frac{a}{b} + \\frac{c}{d}$, combine as $\\frac{ad + bc}{bd}$.",
      },
      {
        title: "Restrictions",
        statement:
          "A rational expression is undefined where its denominator equals zero.",
      },
    ],
    workedExample: {
      problem: "Simplify $\\frac{x^2 + 5x + 6}{x^2 - 4}$.",
      steps: [
        "Factorise: $\\frac{(x+2)(x+3)}{(x-2)(x+2)}$.",
        "Cancel $(x+2)$: $\\frac{x+3}{x-2}$, with $x \\ne \\pm 2$.",
      ],
      answer: "$\\frac{x+3}{x-2}$",
    },
    commonMistakes: [
      "Cancelling terms instead of factors, e.g. $\\frac{x+2}{2} \\ne x$",
      "Forgetting that cancelled factors still restrict the variable",
      "Multiplying only one side of an equation when clearing denominators",
    ],
    realLifeLink:
      "Rates, densities and concentrations are rational quantities — speed is distance over time, and mixing problems divide quantities by totals.",
  },
  principles: [
    {
      kind: "property",
      title: "Cancellation rule",
      statement:
        "Only common factors may be cancelled, never terms; the original restrictions still apply.",
    },
    {
      kind: "formula",
      title: "Adding fractions",
      statement: "$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-rat-01",
      "foundation",
      "Simplify $\\frac{x^2 - 9}{x + 3}$.",
      text(["$x - 3$", "x-3"]),
      "$x - 3$",
      ["$\\frac{(x-3)(x+3)}{x+3} = x - 3$ for $x \\ne -3$."],
    ),
    q1(
      "kcmath3-a-rat-02",
      "foundation",
      "Simplify $\\frac{2x^2 + 4x}{x}$.",
      text(["$2x + 4$", "2x+4"]),
      "$2x + 4$",
      ["$\\frac{2x(x+2)}{x} = 2x + 4$ for $x \\ne 0$."],
    ),
    q1(
      "kcmath3-a-rat-03",
      "foundation",
      "For which value of $x$ is $\\frac{x+1}{x-4}$ undefined?",
      num(4),
      "$x = 4$",
      ["The denominator is zero when $x = 4$."],
    ),
    q1(
      "kcmath3-a-rat-04",
      "foundation",
      "Solve $\\frac{x + 1}{3} = 2$.",
      num(5),
      "$x = 5$",
      ["$x + 1 = 6$, so $x = 5$."],
    ),
    q1(
      "kcmath3-a-rat-05",
      "foundation",
      "Evaluate $\\frac{2x + 6}{x + 3}$ when $x = 5$.",
      num(2),
      "$2$",
      ["$\\frac{10 + 6}{8} = \\frac{16}{8} = 2$."],
    ),
    bq({
      key: "kcmath3-a-rat-06",
      difficulty: "standard",
      prompt: "Simplify $\\frac{x^2 - 2x + 1}{x^2 - 1}$.",
      answer: text(["$\\frac{x-1}{x+1}$", "(x-1)/(x+1)"]),
      finalAnswer: "$\\frac{x-1}{x+1}$",
      steps: [
        ["Factorise", "$\\frac{(x-1)^2}{(x-1)(x+1)}$.", "M1"],
        ["Cancel $(x-1)$", "$= \\frac{x-1}{x+1}$ for $x \\ne \\pm 1$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-rat-07",
      "standard",
      "Simplify $\\frac{x^2 - y^2}{x - y}$.",
      text(["$x + y$", "x+y"]),
      "$x + y$",
      ["$\\frac{(x-y)(x+y)}{x-y} = x + y$ for $x \\ne y$."],
    ),
    bq({
      key: "kcmath3-a-rat-08",
      difficulty: "standard",
      prompt: "Simplify $\\frac{x^2 - 4x}{x^2 - 16}$.",
      answer: text(["$\\frac{x}{x+4}$", "x/(x+4)"]),
      finalAnswer: "$\\frac{x}{x+4}$",
      steps: [
        ["Factorise", "$\\frac{x(x-4)}{(x-4)(x+4)}$.", "M1"],
        ["Cancel $(x-4)$", "$= \\frac{x}{x+4}$ for $x \\ne \\pm 4$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-rat-09",
      difficulty: "standard",
      prompt: "Solve $\\frac{2}{x - 1} = 4$.",
      answer: num(1.5),
      finalAnswer: "$x = \\frac{3}{2}$",
      steps: [
        ["Cross-multiply", "$2 = 4(x-1)$.", "M1"],
        ["Solve", "$4x = 6$, so $x = \\frac{3}{2}$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-rat-10",
      "standard",
      "Simplify $\\left(\\frac{2}{x}\\right) \\div \\left(\\frac{3}{x}\\right)$.",
      num(0.6666666667, undefined, 0.001),
      "$\\frac{2}{3}$",
      ["$\\frac{2}{x} \\times \\frac{x}{3} = \\frac{2}{3}$."],
    ),
    bq({
      key: "kcmath3-a-rat-11",
      difficulty: "standard",
      prompt: "Solve $\\frac{x + 2}{x - 3} = 2$.",
      answer: num(8),
      finalAnswer: "$x = 8$",
      steps: [
        ["Cross-multiply", "$x + 2 = 2(x - 3)$.", "M1"],
        [
          "Solve",
          "$x + 2 = 2x - 6 \\Rightarrow x = 8$ (check: denominator $5 \\ne 0$).",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-rat-12",
      "standard",
      "Simplify $\\frac{1}{x} + \\frac{1}{y}$.",
      text(["$\\frac{x+y}{xy}$", "(x+y)/xy"]),
      "$\\frac{x+y}{xy}$",
      ["Common denominator $xy$: $\\frac{y + x}{xy}$."],
    ),
    bq({
      key: "kcmath3-a-rat-13",
      difficulty: "advanced",
      prompt: "Simplify $\\frac{1}{x+2} + \\frac{1}{x-2}$.",
      answer: text(["$\\frac{2x}{x^2-4}$", "2x/(x^2-4)"]),
      finalAnswer: "$\\frac{2x}{x^2 - 4}$",
      steps: [
        [
          "Common denominator $(x+2)(x-2)$",
          "$\\frac{(x-2) + (x+2)}{(x+2)(x-2)} = \\frac{2x}{x^2-4}$.",
          "M1",
        ],
        ["State restrictions", "$x \\ne \\pm 2$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-rat-14",
      difficulty: "advanced",
      prompt: "Simplify $\\frac{3}{x-1} - \\frac{2}{x+1}$.",
      answer: text(["$\\frac{x+5}{x^2-1}$", "(x+5)/(x^2-1)"]),
      finalAnswer: "$\\frac{x+5}{x^2 - 1}$",
      steps: [
        [
          "Common denominator $(x-1)(x+1)$",
          "$\\frac{3(x+1) - 2(x-1)}{(x-1)(x+1)} = \\frac{x+5}{x^2-1}$.",
          "M1",
        ],
        [
          "Confirm simplification",
          "Numerator $3x+3-2x+2 = x+5$; no further factors.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-rat-15",
      difficulty: "advanced",
      prompt: "Solve $\\frac{x}{x+1} = \\frac{1}{3}$.",
      answer: num(0.5),
      finalAnswer: "$x = \\frac{1}{2}$",
      steps: [
        ["Cross-multiply", "$3x = x + 1$.", "M1"],
        ["Solve", "$2x = 1$, so $x = \\frac{1}{2}$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-rat-16",
      "advanced",
      "Simplify $\\frac{x^2 + 5x + 6}{x^2 - 4}$.",
      text(["$\\frac{x+3}{x-2}$", "(x+3)/(x-2)"]),
      "$\\frac{x+3}{x-2}$",
      [
        "$\\frac{(x+2)(x+3)}{(x-2)(x+2)} = \\frac{x+3}{x-2}$ for $x \\ne \\pm 2$.",
      ],
    ),
    bq({
      key: "kcmath3-a-rat-17",
      difficulty: "advanced",
      prompt: "Simplify $\\frac{x^2 - y^2}{x^2 - 2xy + y^2}$.",
      answer: text(["$\\frac{x+y}{x-y}$", "(x+y)/(x-y)"]),
      finalAnswer: "$\\frac{x+y}{x-y}$",
      steps: [
        ["Factorise both parts", "$\\frac{(x-y)(x+y)}{(x-y)^2}$.", "M1"],
        ["Cancel one $(x-y)$", "$= \\frac{x+y}{x-y}$ for $x \\ne y$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-rat-18",
      "advanced",
      "Solve $\\frac{3}{x} + \\frac{1}{x} = 8$.",
      num(0.5),
      "$x = \\frac{1}{2}$",
      ["$\\frac{4}{x} = 8$ gives $x = \\frac{4}{8} = \\frac{1}{2}$."],
    ),
  ],
});

const differentiation = makeConcept({
  slug: "differentiation-first-principles-to-stationary-points",
  title: "Differentiation: from first principles to stationary points",
  summary:
    "Differentiate from first principles, apply the rules for polynomials, products, quotients and standard functions, find tangents and normals, and locate and classify stationary points.",
  lesson: {
    objectives: [
      "Differentiate using first principles and the standard rules",
      "Apply product and quotient rules",
      "Find equations of tangents and normals",
      "Locate and classify stationary points and sketch curve features",
    ],
    explanation: [
      "The derivative $\\frac{dy}{dx}$ measures the instantaneous rate of change — the gradient of the tangent to the curve. From first principles, $\\frac{dy}{dx} = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$. For $y = x^2$, this limit is $2x$.",
      "The standard rules: $\\frac{d}{dx}(x^n) = nx^{n-1}$, $\\frac{d}{dx}(c) = 0$, sums differentiate term by term, $\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}$ (product rule), and $\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2}$ (quotient rule). Standard derivatives include $\\frac{d}{dx}(\\sin x) = \\cos x$, $\\frac{d}{dx}(e^x) = e^x$, $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$.",
      "At a stationary point $\\frac{dy}{dx} = 0$. Classify it with the second derivative: $\\frac{d^2y}{dx^2} > 0$ gives a minimum, $< 0$ a maximum. The tangent at $(x_1, y_1)$ has equation $y - y_1 = m(x - x_1)$; the normal is perpendicular, so its gradient is $-\\frac{1}{m}$.",
    ],
    keyFacts: [
      {
        title: "Power rule",
        statement: "$\\frac{d}{dx}(x^n) = nx^{n-1}$; $\\frac{d}{dx}(c) = 0$.",
      },
      {
        title: "Product rule",
        statement: "$\\frac{d}{dx}(uv) = u v' + v u'$.",
      },
      {
        title: "Quotient rule",
        statement:
          "$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{vu' - uv'}{v^2}$.",
      },
      {
        title: "Stationary points",
        statement:
          "$\\frac{dy}{dx} = 0$; minimum if $\\frac{d^2y}{dx^2} > 0$, maximum if $< 0$.",
      },
      {
        title: "Tangent and normal",
        statement:
          "Tangent gradient $= f'(x_1)$; normal gradient $= -\\frac{1}{f'(x_1)}$.",
      },
    ],
    workedExample: {
      problem: "Find the equation of the tangent to $y = x^2$ at $x = 3$.",
      steps: [
        "$\\frac{dy}{dx} = 2x$; at $x = 3$ the gradient is $6$ and the point is $(3, 9)$.",
        "$y - 9 = 6(x - 3)$, so $y = 6x - 9$.",
      ],
      answer: "$y = 6x - 9$",
    },
    commonMistakes: [
      "Writing $\\frac{d}{dx}(x^n) = nx^{n+1}$ — the power goes down by one",
      "Using the tangent gradient for the normal (must be the negative reciprocal)",
      "Forgetting the constant of integration-style care: differentiating a constant gives $0$",
      "Applying the product rule when the expression is a sum",
    ],
    realLifeLink:
      "Rates of change in physics (velocity from displacement, acceleration from velocity) and marginal cost in economics are all derivatives.",
  },
  principles: [
    {
      kind: "formula",
      title: "Differentiation rules",
      statement:
        "$(x^n)' = nx^{n-1}$; $(uv)' = u'v + uv'$; $(u/v)' = (u'v - uv')/v^2$.",
    },
    {
      kind: "principle",
      title: "Stationary point test",
      statement:
        "Set $f'(x) = 0$; use the sign of $f''(x)$ to classify maximum or minimum.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-diff-01",
      "foundation",
      "Differentiate $y = x^3$ with respect to $x$.",
      text(["$3x^2$", "3x^2"]),
      "$3x^2$",
      ["Power rule: $3x^{3-1} = 3x^2$."],
    ),
    q1(
      "kcmath3-a-diff-02",
      "foundation",
      "Differentiate $y = 5$ with respect to $x$.",
      num(0),
      "$0$",
      ["The derivative of a constant is $0$."],
    ),
    q1(
      "kcmath3-a-diff-03",
      "foundation",
      "Differentiate $y = 4x^2$ with respect to $x$.",
      text(["$8x$", "8x"]),
      "$8x$",
      ["$4 \\times 2x = 8x$."],
    ),
    q1(
      "kcmath3-a-diff-04",
      "foundation",
      "Differentiate $y = \\sin x$ with respect to $x$.",
      text(["$\\cos x$", "cos x"]),
      "$\\cos x$",
      ["Standard derivative: $(\\sin x)' = \\cos x$."],
    ),
    q1(
      "kcmath3-a-diff-05",
      "foundation",
      "Differentiate $y = e^x$ with respect to $x$.",
      text(["$e^x$", "e^x"]),
      "$e^x$",
      ["$e^x$ is its own derivative."],
    ),
    bq({
      key: "kcmath3-a-diff-06",
      difficulty: "standard",
      prompt: "Differentiate $y = 3x^2 - 4x + 7$ with respect to $x$.",
      answer: text(["$6x - 4$", "6x-4"]),
      finalAnswer: "$\\frac{dy}{dx} = 6x - 4$",
      steps: [
        [
          "Differentiate term by term",
          "$3 \\times 2x - 4 \\times 1 + 0$.",
          "M1",
        ],
        ["Simplify", "$\\frac{dy}{dx} = 6x - 4$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-07",
      difficulty: "standard",
      prompt: "Differentiate $y = x^2 + \\frac{1}{x}$ with respect to $x$.",
      answer: text(["$2x - \\frac{1}{x^2}$", "2x - 1/x^2"]),
      finalAnswer: "$\\frac{dy}{dx} = 2x - \\frac{1}{x^2}$",
      steps: [
        [
          "Write $\\frac{1}{x}$ as $x^{-1}$",
          "$\\frac{d}{dx}(x^{-1}) = -x^{-2}$.",
          "M1",
        ],
        [
          "Combine",
          "$\\frac{dy}{dx} = 2x - x^{-2} = 2x - \\frac{1}{x^2}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-08",
      difficulty: "standard",
      prompt: "Use the product rule to differentiate $y = x^2(3x + 1)$.",
      answer: text(["$9x^2 + 2x$", "9x^2+2x"]),
      finalAnswer: "$\\frac{dy}{dx} = 9x^2 + 2x$",
      steps: [
        [
          "Apply $u'v + uv'$",
          "$u = x^2$, $v = 3x+1$: $2x(3x+1) + x^2(3)$.",
          "M1",
        ],
        ["Expand and simplify", "$6x^2 + 2x + 3x^2 = 9x^2 + 2x$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-09",
      difficulty: "standard",
      prompt:
        "Differentiate $y = \\frac{x + 1}{x - 2}$ using the quotient rule.",
      answer: text(["$-\\frac{3}{(x-2)^2}$", "-3/(x-2)^2"]),
      finalAnswer: "$\\frac{dy}{dx} = -\\frac{3}{(x-2)^2}$",
      steps: [
        [
          "Apply quotient rule",
          "$\\frac{(x-2)(1) - (x+1)(1)}{(x-2)^2}$.",
          "M1",
        ],
        [
          "Simplify numerator",
          "$x - 2 - x - 1 = -3$, so $\\frac{dy}{dx} = -\\frac{3}{(x-2)^2}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-diff-10",
      "standard",
      "Find the gradient of $y = 2x^2 + 3$ at $x = 2$.",
      num(8),
      "$8$",
      ["$\\frac{dy}{dx} = 4x$; at $x=2$ the gradient is $8$."],
    ),
    bq({
      key: "kcmath3-a-diff-11",
      difficulty: "standard",
      prompt: "Differentiate $y = \\sin x + \\cos x$ with respect to $x$.",
      answer: text(["$\\cos x - \\sin x$", "cos x - sin x"]),
      finalAnswer: "$\\frac{dy}{dx} = \\cos x - \\sin x$",
      steps: [
        [
          "Differentiate each term",
          "$(\\sin x)' = \\cos x$; $(\\cos x)' = -\\sin x$.",
          "M1",
        ],
        ["Combine", "$\\frac{dy}{dx} = \\cos x - \\sin x$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-diff-12",
      "standard",
      "Differentiate $y = \\ln x$ with respect to $x$.",
      text(["$\\frac{1}{x}$", "1/x"]),
      "$\\frac{1}{x}$",
      ["Standard derivative: $(\\ln x)' = \\frac{1}{x}$."],
    ),
    bq({
      key: "kcmath3-a-diff-13",
      difficulty: "standard",
      prompt: "From first principles, differentiate $y = x^2$.",
      answer: text(["$2x$", "2x"]),
      finalAnswer: "$\\frac{dy}{dx} = 2x$",
      steps: [
        [
          "Form the difference quotient",
          "$\\frac{(x+h)^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h$.",
          "M1",
        ],
        ["Take the limit as $h \\to 0$", "$\\frac{dy}{dx} = 2x$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-14",
      difficulty: "advanced",
      prompt:
        "Find the equation of the tangent to $y = x^2$ at the point where $x = 3$.",
      answer: text(["$y = 6x - 9$", "y=6x-9"]),
      finalAnswer: "$y = 6x - 9$",
      steps: [
        [
          "Find gradient and point",
          "$\\frac{dy}{dx} = 2x = 6$ at $x=3$; point $(3, 9)$.",
          "M1",
        ],
        [
          "Write tangent equation",
          "$y - 9 = 6(x - 3) \\Rightarrow y = 6x - 9$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-15",
      difficulty: "advanced",
      prompt:
        "Find the equation of the normal to $y = x^2$ at the point where $x = 1$.",
      answer: text(["$y = -\\frac{1}{2}x + \\frac{3}{2}$", "y=-0.5x+1.5"]),
      finalAnswer: "$y = -\\frac{1}{2}x + \\frac{3}{2}$",
      steps: [
        [
          "Find tangent gradient",
          "$\\frac{dy}{dx} = 2$ at $x=1$; normal gradient $= -\\frac{1}{2}$; point $(1, 1)$.",
          "M1",
        ],
        [
          "Write normal equation",
          "$y - 1 = -\\frac{1}{2}(x - 1) \\Rightarrow y = -\\frac{1}{2}x + \\frac{3}{2}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-16",
      difficulty: "advanced",
      prompt:
        "Find the stationary point of $y = x^2 - 4x + 1$ and state its nature.",
      answer: text(["Minimum at $(2, -3)$", "min (2,-3)", "(2,-3) minimum"]),
      finalAnswer: "Minimum point at $(2, -3)$",
      steps: [
        [
          "Set derivative to zero",
          "$\\frac{dy}{dx} = 2x - 4 = 0 \\Rightarrow x = 2$; $y = 4 - 8 + 1 = -3$.",
          "M1",
        ],
        [
          "Classify with second derivative",
          "$\\frac{d^2y}{dx^2} = 2 > 0$, so it is a minimum at $(2, -3)$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-17",
      difficulty: "advanced",
      prompt: "Find and classify the stationary points of $y = x^3 - 3x$.",
      answer: text([
        "Maximum at $(-1, 2)$, minimum at $(1, -2)$",
        "max (-1,2), min (1,-2)",
      ]),
      finalAnswer: "Maximum $(-1, 2)$; minimum $(1, -2)$",
      steps: [
        [
          "Solve $\\frac{dy}{dx} = 0$",
          "$3x^2 - 3 = 0 \\Rightarrow x = \\pm 1$; points $(-1, 2)$ and $(1, -2)$.",
          "M1",
        ],
        [
          "Classify",
          "$\\frac{d^2y}{dx^2} = 6x$: negative at $x=-1$ (maximum), positive at $x=1$ (minimum).",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-diff-18",
      "advanced",
      "For $y = x^2 - 6x + 5$, for what values of $x$ is the curve increasing?",
      text(["$x > 3$", "x>3"]),
      "$x > 3$",
      ["$\\frac{dy}{dx} = 2x - 6 > 0$ when $x > 3$."],
    ),
    bq({
      key: "kcmath3-a-diff-19",
      difficulty: "advanced",
      prompt:
        "The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$. Find the rate of change of volume with respect to radius when $r = 3$ cm.",
      answer: text(["$36\\pi$ cm³ per cm", "36π"]),
      finalAnswer: "$\\frac{dV}{dr} = 36\\pi$ cm³/cm",
      steps: [
        ["Differentiate", "$\\frac{dV}{dr} = 4\\pi r^2$.", "M1"],
        ["Substitute $r = 3$", "$4\\pi \\times 9 = 36\\pi$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-diff-20",
      difficulty: "advanced",
      prompt:
        "A rectangle has length $x$ and width $(20 - x)$. Find the value of $x$ that maximises its area.",
      answer: num(10),
      finalAnswer: "$x = 10$",
      steps: [
        [
          "Form area function",
          "$A = x(20 - x) = 20x - x^2$; $\\frac{dA}{dx} = 20 - 2x$.",
          "M1",
        ],
        [
          "Solve and verify",
          "$20 - 2x = 0 \\Rightarrow x = 10$; $\\frac{d^2A}{dx^2} = -2 < 0$, a maximum.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-diff-21",
      "advanced",
      "Differentiate $y = x^3 \\sin x$ using the product rule.",
      text(["$3x^2 \\sin x + x^3 \\cos x$", "3x^2 sin x + x^3 cos x"]),
      "$3x^2\\sin x + x^3\\cos x$",
      ["$u = x^3$, $v = \\sin x$: $3x^2 \\sin x + x^3 \\cos x$."],
    ),
    bq({
      key: "kcmath3-a-diff-22",
      difficulty: "advanced",
      prompt: "Differentiate $y = \\frac{x^2}{x + 1}$ using the quotient rule.",
      answer: text(["$\\frac{x^2 + 2x}{(x+1)^2}$", "(x^2+2x)/(x+1)^2"]),
      finalAnswer: "$\\frac{dy}{dx} = \\frac{x^2 + 2x}{(x+1)^2}$",
      steps: [
        ["Apply quotient rule", "$\\frac{2x(x+1) - x^2(1)}{(x+1)^2}$.", "M1"],
        [
          "Simplify",
          "$\\frac{2x^2 + 2x - x^2}{(x+1)^2} = \\frac{x^2 + 2x}{(x+1)^2}$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-diff-23",
      "advanced",
      "Find the $x$-coordinate of the stationary point of $y = x^3 - 12x$.",
      mcq(
        ["$x = 2$ or $x = -2$", "$x = 4$ or $x = -4$", "$x = 12$", "$x = 0$"],
        0,
      ),
      "$x = \\pm 2$",
      [
        "$\\frac{dy}{dx} = 3x^2 - 12 = 0 \\Rightarrow x^2 = 4 \\Rightarrow x = \\pm 2$.",
      ],
    ),
    bq({
      key: "kcmath3-a-diff-24",
      difficulty: "advanced",
      prompt:
        "A particle moves so that its displacement is $s = t^3 - 6t^2 + 9t$. Find its velocity when $t = 2$.",
      answer: num(-3, "m/s"),
      finalAnswer: "$v = -3$ m/s",
      steps: [
        [
          "Differentiate displacement",
          "$v = \\frac{ds}{dt} = 3t^2 - 12t + 9$.",
          "M1",
        ],
        ["Substitute $t = 2$", "$v = 12 - 24 + 9 = -3$ m/s.", "A1"],
      ],
    }),
  ],
});

const integration = makeConcept({
  slug: "integration-indefinite-and-definite",
  title: "Integration: indefinite and definite integrals",
  summary:
    "Integrate polynomials and standard functions, evaluate definite integrals, find areas under curves and apply integration to kinematics.",
  lesson: {
    objectives: [
      "Find indefinite integrals and use the constant of integration",
      "Evaluate definite integrals using limits",
      "Find areas under curves",
      "Apply integration to displacement, velocity and acceleration",
    ],
    explanation: [
      "Integration reverses differentiation. The indefinite integral $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + c$ for $n \\ne -1$, and $\\int \\frac{1}{x}\\,dx = \\ln|x| + c$. The constant $c$ appears because infinitely many functions differentiate to the same result; it is found from extra information, such as a point the curve passes through.",
      "A definite integral $\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F$ is any antiderivative — the constant cancels. This gives the net signed area between the curve and the $x$-axis from $x = a$ to $x = b$.",
      "In kinematics, displacement is the integral of velocity and velocity is the integral of acceleration: $s = \\int v\\,dt$, $v = \\int a\\,dt$. If initial conditions are given (e.g. $v(0) = 2$), use them to find $c$.",
    ],
    keyFacts: [
      {
        title: "Indefinite integral",
        statement:
          "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + c$ ($n \\ne -1$); $\\int \\frac{dx}{x} = \\ln|x| + c$.",
      },
      {
        title: "Standard integrals",
        statement:
          "$\\int \\sin x\\,dx = -\\cos x + c$; $\\int \\cos x\\,dx = \\sin x + c$; $\\int e^x\\,dx = e^x + c$.",
      },
      {
        title: "Definite integral",
        statement: "$\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
      },
      {
        title: "Area",
        statement:
          "Area under $y = f(x)$ from $a$ to $b$ is $\\int_a^b f(x)\\,dx$ where $f(x) \\ge 0$.",
      },
    ],
    workedExample: {
      problem: "Evaluate $\\int_0^2 3x^2\\,dx$.",
      steps: [
        "Antiderivative: $x^3$.",
        "$\\int_0^2 3x^2\\,dx = [x^3]_0^2 = 8 - 0 = 8$.",
      ],
      answer: "$8$",
    },
    commonMistakes: [
      "Forgetting the constant $c$ in an indefinite integral",
      "Subtracting limits in the wrong order",
      "Forgetting that $\\int \\sin x\\,dx = -\\cos x$, not $\\cos x$",
      "Using definite-integral area when the curve dips below the axis",
    ],
    realLifeLink:
      "Total distance travelled, areas under velocity-time graphs and volumes of revolution all use definite integrals.",
  },
  principles: [
    {
      kind: "formula",
      title: "Integration rules",
      statement:
        "$\\int x^n dx = \\frac{x^{n+1}}{n+1} + c$; $\\int_a^b f(x)dx = F(b) - F(a)$.",
    },
    {
      kind: "principle",
      title: "Inverse of differentiation",
      statement:
        "Integration undoes differentiation; definite integrals give accumulated change or area.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-int-01",
      "foundation",
      "Find $\\int 3x^2\\,dx$.",
      text(["$x^3 + c$", "x^3+c"]),
      "$x^3 + c$",
      ["Power rule in reverse: $\\frac{3x^3}{3} = x^3$, plus $c$."],
    ),
    q1(
      "kcmath3-a-int-02",
      "foundation",
      "Find $\\int 5\\,dx$.",
      text(["$5x + c$", "5x+c"]),
      "$5x + c$",
      ["The integral of a constant is the constant times $x$."],
    ),
    q1(
      "kcmath3-a-int-03",
      "foundation",
      "Evaluate $\\int_0^2 3x^2\\,dx$.",
      num(8),
      "$8$",
      ["$[x^3]_0^2 = 8 - 0 = 8$."],
    ),
    q1(
      "kcmath3-a-int-04",
      "foundation",
      "Find $\\int \\cos x\\,dx$.",
      text(["$\\sin x + c$", "sin x + c"]),
      "$\\sin x + c$",
      ["Standard integral: $(\\sin x)' = \\cos x$."],
    ),
    bq({
      key: "kcmath3-a-int-05",
      difficulty: "standard",
      prompt: "Find $\\int (2x + 1)\\,dx$.",
      answer: text(["$x^2 + x + c$", "x^2+x+c"]),
      finalAnswer: "$x^2 + x + c$",
      steps: [
        ["Integrate term by term", "$\\frac{2x^2}{2} + x + c$.", "M1"],
        ["Simplify", "$x^2 + x + c$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-int-06",
      difficulty: "standard",
      prompt: "Evaluate $\\int_1^3 2x\\,dx$.",
      answer: num(8),
      finalAnswer: "$8$",
      steps: [
        ["Antiderivative is $x^2$", "$[x^2]_1^3$.", "M1"],
        ["Apply limits", "$9 - 1 = 8$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-int-07",
      difficulty: "standard",
      prompt: "Find $\\int (x^2 - 3x)\\,dx$.",
      answer: text([
        "$\\frac{x^3}{3} - \\frac{3x^2}{2} + c$",
        "x^3/3 - 3x^2/2 + c",
      ]),
      finalAnswer: "$\\frac{x^3}{3} - \\frac{3x^2}{2} + c$",
      steps: [
        [
          "Integrate term by term",
          "$\\frac{x^3}{3} - \\frac{3x^2}{2} + c$.",
          "M1",
        ],
        ["No further simplification", "Coefficients stay as fractions.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-int-08",
      "standard",
      "Find $\\int \\frac{3}{x}\\,dx$.",
      text(["$3\\ln|x| + c$", "3ln|x|+c"]),
      "$3\\ln|x| + c$",
      ["$\\int \\frac{1}{x}dx = \\ln|x|$, so the integral is $3\\ln|x| + c$."],
    ),
    bq({
      key: "kcmath3-a-int-09",
      difficulty: "standard",
      prompt: "Evaluate $\\int_0^1 (x^2 + 1)\\,dx$.",
      answer: num(1.3333333333, undefined, 0.001),
      finalAnswer: "$\\frac{4}{3}$",
      steps: [
        ["Antiderivative", "$\\frac{x^3}{3} + x$.", "M1"],
        [
          "Apply limits",
          "$\\left(\\frac{1}{3} + 1\\right) - 0 = \\frac{4}{3}$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-int-10",
      difficulty: "standard",
      prompt: "Find the area under $y = 2x$ from $x = 0$ to $x = 3$.",
      answer: num(9, "units²"),
      finalAnswer: "$9$ square units",
      steps: [
        [
          "Area equals the definite integral",
          "$\\int_0^3 2x\\,dx = [x^2]_0^3$.",
          "M1",
        ],
        ["Evaluate", "$9 - 0 = 9$ square units.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-int-11",
      "standard",
      "Find $\\int_0^{\\pi/2} \\sin x\\,dx$.",
      num(1),
      "$1$",
      ["$[-\\cos x]_0^{\\pi/2} = -\\cos(\\pi/2) + \\cos(0) = 0 + 1 = 1$."],
    ),
    bq({
      key: "kcmath3-a-int-12",
      difficulty: "advanced",
      prompt:
        "Find the area under the curve $y = x^2$ from $x = 0$ to $x = 2$.",
      answer: num(2.6666666667, "units²", 0.001),
      finalAnswer: "$\\frac{8}{3}$ square units",
      steps: [
        [
          "Set up the integral",
          "$\\int_0^2 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^2$.",
          "M1",
        ],
        ["Evaluate", "$\\frac{8}{3} - 0 = \\frac{8}{3}$ square units.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-int-13",
      difficulty: "advanced",
      prompt:
        "Given that $\\int_0^1 (2x + c)\\,dx = 4$, find the value of $c$.",
      answer: num(3),
      finalAnswer: "$c = 3$",
      steps: [
        ["Integrate and apply limits", "$[x^2 + cx]_0^1 = 1 + c$.", "M1"],
        ["Solve", "$1 + c = 4$, so $c = 3$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-int-14",
      difficulty: "advanced",
      prompt:
        "A particle has velocity $v = 3t^2$ and starts from rest ($s = 0$ at $t = 0$). Find its displacement after $2$ seconds.",
      answer: num(8, "m"),
      finalAnswer: "$s = 8$ m",
      steps: [
        [
          "Integrate velocity",
          "$s = \\int 3t^2\\,dt = t^3 + c$; $s(0)=0$ gives $c=0$.",
          "M1",
        ],
        ["Evaluate at $t=2$", "$s = 8$ m.", "A1"],
      ],
    }),
    bq({
      key: "kcmath3-a-int-15",
      difficulty: "advanced",
      prompt:
        "A particle has acceleration $a = 6t$ and initial velocity $v(0) = 2$ m/s. Find its velocity after $3$ seconds.",
      answer: num(29, "m/s"),
      finalAnswer: "$v = 29$ m/s",
      steps: [
        [
          "Integrate acceleration",
          "$v = \\int 6t\\,dt = 3t^2 + c$; $v(0) = 2$ gives $c = 2$.",
          "M1",
        ],
        ["Evaluate at $t = 3$", "$v = 27 + 2 = 29$ m/s.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-int-16",
      "advanced",
      "Find $\\int \\left(\\frac{x+1}{x}\\right) dx$.",
      text(["$x + \\ln|x| + c$", "x + ln|x| + c"]),
      "$x + \\ln|x| + c$",
      ["$\\frac{x+1}{x} = 1 + \\frac{1}{x}$; integral is $x + \\ln|x| + c$."],
    ),
    q1(
      "kcmath3-a-int-17",
      "advanced",
      "Evaluate $\\int_1^e \\frac{1}{x}\\,dx$.",
      num(1),
      "$1$",
      ["$[\\ln x]_1^e = \\ln e - \\ln 1 = 1 - 0 = 1$."],
    ),
    q1(
      "kcmath3-a-int-18",
      "advanced",
      "If $\\int f(x)\\,dx = x^3 + 2x$, state $f(x)$.",
      text(["$3x^2 + 2$", "3x^2+2"]),
      "$f(x) = 3x^2 + 2$",
      ["Differentiate the result: $f(x) = 3x^2 + 2$."],
    ),
    bq({
      key: "kcmath3-a-int-19",
      difficulty: "advanced",
      prompt: "Evaluate $\\int_2^4 3x^2\\,dx$.",
      answer: num(56),
      finalAnswer: "$56$",
      steps: [
        ["Antiderivative", "$[x^3]_2^4$.", "M1"],
        ["Apply limits", "$64 - 8 = 56$.", "A1"],
      ],
    }),
    q1(
      "kcmath3-a-int-20",
      "advanced",
      "Find $\\int (2x^3 - x)\\,dx$.",
      text(["$\\frac{x^4}{2} - \\frac{x^2}{2} + c$", "x^4/2 - x^2/2 + c"]),
      "$\\frac{x^4}{2} - \\frac{x^2}{2} + c$",
      [
        "$\\frac{2x^4}{4} - \\frac{x^2}{2} + c = \\frac{x^4}{2} - \\frac{x^2}{2} + c$.",
      ],
    ),
    bq({
      key: "kcmath3-a-int-21",
      difficulty: "advanced",
      prompt: "Find the area under $y = \\sqrt{x}$ from $x = 0$ to $x = 4$.",
      answer: num(5.3333333333, "units²", 0.001),
      finalAnswer: "$\\frac{16}{3}$ square units",
      steps: [
        [
          "Write as $x^{1/2}$ and integrate",
          "$\\int_0^4 x^{1/2}dx = \\left[\\frac{2}{3}x^{3/2}\\right]_0^4$.",
          "M1",
        ],
        [
          "Evaluate",
          "$\\frac{2}{3} \\times 8 = \\frac{16}{3}$ square units.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath3-a-int-22",
      difficulty: "advanced",
      prompt:
        "A car accelerates at $a = 4$ m/s² from rest. Find its speed after $5$ seconds.",
      answer: num(20, "m/s"),
      finalAnswer: "$v = 20$ m/s",
      steps: [
        [
          "Integrate acceleration",
          "$v = \\int 4\\,dt = 4t + c$; $v(0)=0$ gives $c=0$.",
          "M1",
        ],
        ["Evaluate at $t=5$", "$v = 20$ m/s.", "A1"],
      ],
    }),
  ],
});

const lociAdvanced = makeConcept({
  slug: "loci-and-constructions-advanced",
  title: "Loci and constructions advanced",
  summary:
    "Identify and describe advanced loci, shade regions defined by inequalities and carry out standard geometrical constructions.",
  lesson: {
    objectives: [
      "Describe loci equidistant from points, lines and combinations",
      "Identify loci forming circles, perpendicular bisectors and angle bisectors",
      "Shade regions bounded by inequalities",
      "Describe standard constructions precisely",
    ],
    explanation: [
      "A locus is the set of all points satisfying a condition. The locus of points equidistant from two fixed points is the perpendicular bisector of the segment joining them. The locus equidistant from two intersecting lines is the pair of angle bisectors. The locus at a fixed distance from a point is a circle; at a fixed distance from a line is a pair of parallel lines.",
      "Combined conditions produce compound loci: points within a fixed distance of two points form the intersection of two circles; points satisfying distance inequalities form regions rather than curves. The locus of points equidistant from a point and a line is a parabola.",
      "Regions defined by inequalities such as $x > 2$, $y \\le 3$ and $x + y \\le 4$ are shaded by drawing each boundary (solid for $\\le$, dashed for strict inequalities) and keeping the correct side. Constructions such as bisecting an angle or a segment are performed with compasses and a ruler only, then verified by measurement.",
    ],
    keyFacts: [
      {
        title: "Standard loci",
        statement:
          "Equidistant from two points: perpendicular bisector. Equidistant from two lines: angle bisector(s). Fixed distance from a point: circle. Fixed distance from a line: parallel lines.",
      },
      {
        title: "Compound loci",
        statement:
          "Intersections of loci give points satisfying two conditions at once, e.g. circumcentre of a triangle.",
      },
      {
        title: "Inequality regions",
        statement:
          "Solid boundary for $\\le$ or $\\ge$; dashed for strict $<$ or $>$; shade the side containing test points.",
      },
    ],
    workedExample: {
      problem:
        "Describe the locus of points inside a circle of radius $4$ cm centred at $O$, and at least $3$ cm from $O$.",
      steps: [
        "Distance less than $4$ cm from $O$ means inside the circle.",
        "Distance at least $3$ cm from $O$ means outside or on a concentric circle of radius $3$ cm.",
      ],
      answer: "The annular region between circles of radii $3$ cm and $4$ cm.",
    },
    commonMistakes: [
      "Describing a locus as a single point when it is a curve or region",
      "Using a solid line for a strict inequality boundary",
      "Shading the wrong side of a boundary line",
    ],
    realLifeLink:
      "Loci model coverage areas for phone masts, flight paths equidistant from two airports and the reach of Wi-Fi signals.",
  },
  principles: [
    {
      kind: "definition",
      title: "Locus",
      statement:
        "The set of all points (and only those points) satisfying a stated geometric condition.",
    },
    {
      kind: "property",
      title: "Equidistance loci",
      statement:
        "Equidistant from two points $\\Rightarrow$ perpendicular bisector; equidistant from two lines $\\Rightarrow$ angle bisector.",
    },
  ],
  questions: [
    q1(
      "kcmath3-a-loci-01",
      "foundation",
      "What is the locus of points equidistant from two fixed points $A$ and $B$?",
      text([
        "The perpendicular bisector of AB",
        "perpendicular bisector of AB",
        "perp bisector",
      ]),
      "The perpendicular bisector of $AB$",
      [
        "Every point on the perpendicular bisector of $AB$ is equidistant from $A$ and $B$.",
      ],
    ),
    q1(
      "kcmath3-a-loci-02",
      "foundation",
      "What is the locus of points at a fixed distance of $5$ cm from a fixed point $O$?",
      text([
        "A circle of radius 5 cm centred at O",
        "circle radius 5",
        "circle",
      ]),
      "A circle of radius $5$ cm centred at $O$",
      ["Fixed distance from a point traces a circle."],
    ),
    q1(
      "kcmath3-a-loci-03",
      "foundation",
      "What is the locus of points equidistant from two intersecting straight lines?",
      text([
        "The angle bisectors",
        "angle bisector(s)",
        "bisectors of the angles",
      ]),
      "The angle bisectors",
      [
        "Points on an angle bisector are equidistant from both lines forming the angle.",
      ],
    ),
    q1(
      "kcmath3-a-loci-04",
      "foundation",
      "What is the locus of points at a fixed distance from a straight line?",
      text(["Two parallel lines", "parallel lines one on each side"]),
      "Two parallel lines",
      [
        "There is one line on each side of the given line at the fixed distance.",
      ],
    ),
    q1(
      "kcmath3-a-loci-05",
      "standard",
      "Describe the locus of points inside a circle of radius $6$ cm and outside a concentric circle of radius $2$ cm.",
      text([
        "The region between the two circles",
        "annulus",
        "ring-shaped region",
      ]),
      "The annular region between radii $2$ cm and $6$ cm",
      [
        "Inside radius $6$ and outside radius $2$ gives the region between the two circles.",
      ],
    ),
    bq({
      key: "kcmath3-a-loci-06",
      difficulty: "standard",
      prompt:
        "State the locus of points that are $4$ cm from a point $P$ and also $4$ cm from a point $Q$, where $PQ = 6$ cm.",
      answer: text([
        "Two points",
        "the two intersection points of the circles",
        "two points on perpendicular bisector",
      ]),
      finalAnswer: "Two points (intersections of two circles)",
      steps: [
        [
          "Draw circles of radius 4 cm about $P$ and $Q$",
          "Each condition gives a circle; the locus is where both hold.",
          "M1",
        ],
        [
          "Find intersections",
          "Since $PQ = 6 < 8$, the circles meet at two points on the perpendicular bisector of $PQ$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-loci-07",
      "standard",
      "What is the locus of points equidistant from the three vertices of a triangle?",
      text(["The circumcentre", "circumcentre of the triangle"]),
      "The circumcentre",
      [
        "The circumcentre is equidistant from all three vertices; it is the intersection of the perpendicular bisectors.",
      ],
    ),
    q1(
      "kcmath3-a-loci-08",
      "standard",
      "Name the locus of points equidistant from a fixed point and a fixed straight line (not through the point).",
      text(["A parabola", "parabola"]),
      "A parabola",
      ["Equal distance from a focus and a directrix defines a parabola."],
    ),
    q1(
      "kcmath3-a-loci-09",
      "standard",
      "A region is described by $x \\ge 0$, $y \\ge 0$ and $x + y \\le 4$. What shape is it?",
      text(["A triangle", "right-angled triangle"]),
      "A triangle",
      [
        "The three boundaries $x=0$, $y=0$ and $x+y=4$ form a right-angled triangle with vertices $(0,0)$, $(4,0)$, $(0,4)$.",
      ],
    ),
    q1(
      "kcmath3-a-loci-10",
      "standard",
      "In bisecting a line segment $AB$ by construction, what locus do the arc marks define?",
      text(["The perpendicular bisector of AB", "perpendicular bisector"]),
      "The perpendicular bisector of $AB$",
      [
        "Arcs of equal radius from $A$ and $B$ meet on the perpendicular bisector of $AB$.",
      ],
    ),
    bq({
      key: "kcmath3-a-loci-11",
      difficulty: "standard",
      prompt:
        "Describe how to construct the bisector of an angle $ABC$ using compasses and a ruler only.",
      answer: text([
        "Draw an arc from B cutting both arms; from each intersection draw equal arcs meeting at a point; join B to that point",
        "arc from vertex, equal arcs from intersections, join to vertex",
      ]),
      finalAnswer:
        "Arc from $B$, equal arcs from the arm intersections, join $B$ to the meeting point",
      steps: [
        [
          "Draw an arc centred at $B$ cutting both arms at $P$ and $Q$.",
          "First step of the standard construction.",
          "M1",
        ],
        [
          "From $P$ and $Q$ draw equal-radius arcs meeting at $R$; join $BR$.",
          "$BR$ is the angle bisector.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-loci-12",
      "standard",
      "A point $T$ is $7$ cm from a line $m$. Describe all possible positions of $T$.",
      text([
        "On two lines parallel to m, 7 cm on either side",
        "two parallel lines 7 cm away",
      ]),
      "On either of two lines parallel to $m$, $7$ cm away",
      ["Fixed perpendicular distance from a line gives two parallel lines."],
    ),
    q1(
      "kcmath3-a-loci-13",
      "advanced",
      "Points $P$ and $Q$ are $10$ cm apart. Describe the locus of points that are $6$ cm from $P$ and $8$ cm from $Q$.",
      text([
        "Two points",
        "two intersection points",
        "the intersections of two circles",
      ]),
      "Two points",
      [
        "Circles of radii $6$ and $8$ about $P$ and $Q$ intersect where $6 + 8 > 10$ and $|8-6| < 10$, giving two points.",
      ],
    ),
    bq({
      key: "kcmath3-a-loci-14",
      difficulty: "advanced",
      prompt:
        "Shade, in words, the region satisfying $|x| \\le 3$ and $|y| \\le 2$ on a coordinate grid.",
      answer: text([
        "The rectangle with corners (±3, ±2)",
        "rectangle -3≤x≤3, -2≤y≤2",
      ]),
      finalAnswer: "The rectangle $-3 \\le x \\le 3$, $-2 \\le y \\le 2$",
      steps: [
        [
          "Interpret the inequalities",
          "$|x| \\le 3$ means $-3 \\le x \\le 3$; $|y| \\le 2$ means $-2 \\le y \\le 2$.",
          "M1",
        ],
        [
          "Identify the region",
          "All points in that range form a rectangle centred at the origin.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath3-a-loci-15",
      "advanced",
      "What is the locus of the midpoints of all chords of a fixed circle that are parallel to a given direction?",
      text([
        "A diameter perpendicular to that direction",
        "a diameter",
        "perpendicular diameter",
      ]),
      "A diameter perpendicular to the given direction",
      [
        "Midpoints of parallel chords lie on the diameter perpendicular to them.",
      ],
    ),
    bq({
      key: "kcmath3-a-loci-16",
      difficulty: "advanced",
      prompt:
        "A garden must be within $50$ m of a well $W$ and within $30$ m of a borehole $B$, where $WB = 60$ m. Describe the possible positions of the garden.",
      answer: text([
        "The lens-shaped overlap of two circles",
        "intersection of the two circles' interiors",
        "overlap region of circles radius 50 and 30",
      ]),
      finalAnswer:
        "The overlap (intersection) of the interiors of circles of radii $50$ m and $30$ m",
      steps: [
        [
          "Translate conditions to circles",
          "Within $50$ m of $W$ and within $30$ m of $B$ are two circular regions.",
          "M1",
        ],
        [
          "Intersect the regions",
          "The garden can be anywhere inside both circles — the overlap region.",
          "A1",
        ],
      ],
    }),
  ],
});

export const kcseMathF3ExpandA: StrandSeed[] = [
  {
    slug: "number-and-algebra",
    title: "Number and Algebra",
    subStrands: [
      {
        slug: "number-work-deep",
        title: "Number work in depth",
        description:
          "Indices including fractional and negative powers, surds, standard form and number bases beyond ten.",
        concepts: [indicesStandardForm, numberBasesDeep],
      },
      {
        slug: "polynomials-and-rational-expressions",
        title: "Polynomials and rational expressions",
        description:
          "Factor and remainder theorems, polynomial equations and algebraic fractions.",
        concepts: [polynomials, rationalExpressions],
      },
    ],
  },
  {
    slug: "calculus",
    title: "Calculus",
    subStrands: [
      {
        slug: "differentiation-and-integration",
        title: "Differentiation and integration",
        description:
          "Differentiation rules, tangents, normals, stationary points and integration with applications.",
        concepts: [differentiation, integration],
      },
    ],
  },
  {
    slug: "geometry-work",
    title: "Geometry",
    subStrands: [
      {
        slug: "loci-and-constructions",
        title: "Loci and constructions",
        description:
          "Advanced loci, inequality regions and geometric constructions.",
        concepts: [lociAdvanced],
      },
    ],
  },
];
