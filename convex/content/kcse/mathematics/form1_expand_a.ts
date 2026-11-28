import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

/* KCSE Form 1 Mathematics expansion A.
 * Extends the existing strands with: indices, powers and roots;
 * number sequences and patterns; rounding and estimation; formulae and
 * changing the subject; simultaneous linear equations; and linear
 * inequalities. Question keys use the prefix kcmath-a-. */

const indicesRoots = makeConcept({
  slug: "indices-powers-and-roots",
  title: "Indices, powers and roots",
  summary:
    "Evaluate powers and roots, apply the laws of indices for positive integer powers, and work with simple surds.",
  lesson: {
    objectives: [
      "Evaluate powers such as $a^n$ and recognise perfect squares and cubes",
      "Find square roots and cube roots of perfect powers",
      "Apply the laws $a^m \\times a^n = a^{m+n}$ and $a^m \\div a^n = a^{m-n}$",
      "Simplify products of roots of perfect squares",
    ],
    explanation: [
      "An index tells how many times a number is multiplied by itself: $3^4 = 3 \\times 3 \\times 3 \\times 3 = 81$. The number being multiplied is the base and the small raised number is the index or power. A perfect square is the product of a whole number with itself, and a perfect cube is the product of a whole number three times.",
      "A square root undoes squaring: $\\sqrt{144} = 12$ because $12^2 = 144$. A cube root undoes cubing: $\\sqrt[3]{64} = 4$ because $4^3 = 64$. When multiplying powers of the same base, add the indices; when dividing, subtract them: $3^4 \\times 3^2 = 3^6$ and $2^7 \\div 2^3 = 2^4$.",
      "The laws also apply to raising a power to another power: $(2^3)^2 = 2^{3 \\times 2} = 2^6 = 64$. For roots, $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}$ when the products are perfect squares, for example $\\sqrt{2} \\times \\sqrt{8} = \\sqrt{16} = 4$.",
    ],
    keyFacts: [
      {
        title: "Power",
        statement:
          "$a^n$ means $a$ multiplied by itself $n$ times; $a$ is the base and $n$ the index.",
      },
      {
        title: "Laws of indices",
        statement:
          "$a^m \\times a^n = a^{m+n}$; $\\;a^m \\div a^n = a^{m-n}$; $\\;(a^m)^n = a^{mn}$.",
      },
      {
        title: "Roots",
        statement:
          "$\\sqrt{a}=b$ means $b^2=a$; $\\sqrt[3]{a}=c$ means $c^3=a$.",
      },
    ],
    workedExample: {
      problem: "Evaluate $2^3 + 3^2 - \\sqrt{49}$.",
      steps: [
        "$2^3 = 8$, $3^2 = 9$ and $\\sqrt{49} = 7$.",
        "Add and subtract in order: $8 + 9 - 7$.",
        "$= 10$.",
      ],
      answer: "$10$",
    },
    commonMistakes: [
      "Multiplying the base by the index instead of repeated multiplication, e.g. writing $4^3 = 12$",
      "Adding indices when dividing powers of the same base",
      "Taking the square root of only part of a product, e.g. $\\sqrt{12 \\times 3} = \\sqrt{12} \\times \\sqrt{3}$ incorrectly as $\\sqrt{12}+3$",
    ],
    realLifeLink:
      "Areas of squares, volumes of cubes, compound interest growth and computer memory sizes (kilobytes, megabytes) all use powers of ten.",
  },
  principles: [
    {
      kind: "law",
      title: "Laws of indices",
      statement:
        "For the same base: $a^m \\times a^n = a^{m+n}$, $a^m \\div a^n = a^{m-n}$, $(a^m)^n = a^{mn}$.",
    },
    {
      kind: "definition",
      title: "Index",
      statement:
        "The index or power tells how many times the base is used as a factor.",
    },
    {
      kind: "property",
      title: "Inverse operations",
      statement:
        "Squaring and square root are inverse operations; cubing and cube root are inverse operations.",
    },
  ],
  questions: [
    q1("kcmath-a-idx-01", "foundation", "Evaluate $2^5$.", num(32), "$32$", [
      "$2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.",
    ]),
    q1(
      "kcmath-a-idx-02",
      "foundation",
      "What is the square root of $81$?",
      num(9),
      "$9$",
      ["$9^2 = 81$, so $\\sqrt{81} = 9$."],
    ),
    q1(
      "kcmath-a-idx-03",
      "foundation",
      "Write $7 \\times 7 \\times 7$ in index form.",
      mcq(["$7^3$", "$3^7$", "$21$", "$7 \\times 3$"], 0),
      "$7^3$",
      ["Three sevens multiplied together is $7^3$."],
    ),
    q1(
      "kcmath-a-idx-04",
      "foundation",
      "Find the cube root of $64$.",
      num(4),
      "$4$",
      ["$4^3 = 64$, so $\\sqrt[3]{64} = 4$."],
    ),
    q1(
      "kcmath-a-idx-05",
      "foundation",
      "Evaluate $10^3$.",
      num(1000),
      "$1\\,000$",
      ["$10^3 = 10 \\times 10 \\times 10 = 1\\,000$."],
    ),
    q1(
      "kcmath-a-idx-06",
      "foundation",
      "Evaluate $5^2 - 3^2$.",
      num(16),
      "$16$",
      ["$25 - 9 = 16$."],
    ),
    q1(
      "kcmath-a-idx-07",
      "foundation",
      "Which of these numbers is a perfect square?",
      mcq(["$50$", "$64$", "$90$", "$120$"], 1),
      "$64$",
      ["$64 = 8^2$; none of the others is a whole number squared."],
    ),
    q1("kcmath-a-idx-08", "foundation", "Evaluate $(-3)^2$.", num(9), "$9$", [
      "$(-3) \\times (-3) = 9$.",
    ]),
    q1(
      "kcmath-a-idx-09",
      "foundation",
      "What is the value of $1^n$ for any positive whole number $n$?",
      text(["1", "$1$"]),
      "$1$",
      ["One multiplied by itself any number of times is still $1$."],
    ),
    q1(
      "kcmath-a-idx-10",
      "standard",
      "Simplify $3^4 \\times 3^2$ in index form.",
      mcq(["$3^6$", "$3^8$", "$9^6$", "$3^{16}$"], 0),
      "$3^6$",
      ["Add the indices: $3^{4+2} = 3^6$."],
    ),
    q1(
      "kcmath-a-idx-11",
      "standard",
      "Simplify $2^7 \\div 2^3$ in index form.",
      text(["$2^4$", "2^4"]),
      "$2^4$",
      ["Subtract the indices: $2^{7-3} = 2^4$."],
    ),
    bq({
      key: "kcmath-a-idx-12",
      difficulty: "standard",
      prompt: "Evaluate $(2^3)^2$.",
      answer: num(64),
      finalAnswer: "$64$",
      steps: [
        ["Multiply the indices", "$(2^3)^2 = 2^{3 \\times 2} = 2^6$.", "M1"],
        ["Evaluate", "$2^6 = 64$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-idx-13",
      "standard",
      "Find the value of $\\sqrt{144} + \\sqrt{81}$.",
      num(21),
      "$21$",
      ["$\\sqrt{144}=12$ and $\\sqrt{81}=9$; $12+9=21$."],
    ),
    q1(
      "kcmath-a-idx-14",
      "standard",
      "Simplify $\\sqrt{12 \\times 3}$.",
      num(6),
      "$6$",
      ["$\\sqrt{36} = 6$ because $12 \\times 3 = 36$."],
    ),
    q1(
      "kcmath-a-idx-15",
      "standard",
      "A square tile has side $13$ cm. Find its area.",
      num(169, "cm²"),
      "$169$ cm²",
      ["Area $= 13^2 = 169$ cm²."],
    ),
    q1(
      "kcmath-a-idx-16",
      "standard",
      "Solve $x^2 = 49$.",
      text(["$x=7$ or $x=-7$", "x = 7 or x = -7", "±7"]),
      "$x = \\pm 7$",
      ["Both $7$ and $-7$ square to $49$."],
    ),
    q1(
      "kcmath-a-idx-17",
      "standard",
      "Evaluate $2^3 + 3^2$.",
      num(17),
      "$17$",
      ["$8 + 9 = 17$."],
    ),
    q1(
      "kcmath-a-idx-18",
      "standard",
      "Write $4^3 \\div 4$ in its simplest index form.",
      mcq(["$4^2$", "$4^3$", "$4^4$", "$4^0$"], 0),
      "$4^2$",
      ["$4^3 \\div 4^1 = 4^{3-1} = 4^2$."],
    ),
    bq({
      key: "kcmath-a-idx-19",
      difficulty: "advanced",
      prompt: "Evaluate $(3^2 \\times 3^3) \\div 3^4$.",
      answer: num(3),
      finalAnswer: "$3$",
      steps: [
        ["Combine the numerator", "$3^2 \\times 3^3 = 3^5$.", "M1"],
        ["Divide", "$3^5 \\div 3^4 = 3^{5-4} = 3$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-idx-20",
      difficulty: "advanced",
      prompt: "A cube has volume $125$ cm³. Find the length of one edge.",
      answer: num(5, "cm"),
      finalAnswer: "$5$ cm",
      steps: [
        ["Form the equation", "Edge $s$ satisfies $s^3 = 125$.", "M1"],
        ["Find the cube root", "$s = \\sqrt[3]{125} = 5$ cm.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-idx-21",
      "advanced",
      "Simplify $\\sqrt{2} \\times \\sqrt{8}$.",
      num(4),
      "$4$",
      ["$\\sqrt{2 \\times 8} = \\sqrt{16} = 4$."],
    ),
    bq({
      key: "kcmath-a-idx-22",
      difficulty: "advanced",
      prompt: "If $n^3 = 216$, find the value of $n^2$.",
      answer: num(36),
      finalAnswer: "$36$",
      steps: [
        ["Find $n$", "$n = \\sqrt[3]{216} = 6$ since $6^3 = 216$.", "M1"],
        ["Square it", "$n^2 = 36$.", "A1"],
      ],
    }),
  ],
});

const sequences = makeConcept({
  slug: "number-sequences-and-patterns",
  title: "Number sequences and patterns",
  summary:
    "Identify rules in number sequences, find terms using the nth term, and work with arithmetic and simple patterned sequences.",
  lesson: {
    objectives: [
      "Find the next term and common difference of a sequence",
      "Recognise arithmetic and geometric-style patterns",
      "Use the nth term rule $an+b$ to find terms",
      "Find which term number gives a required value",
    ],
    explanation: [
      "A sequence is an ordered list of numbers following a rule. In an arithmetic sequence the difference between consecutive terms, called the common difference $d$, is constant. For $5, 9, 13, 17$ the common difference is $4$, so the next term is $17+4=21$.",
      "A geometric-style pattern multiplies by a constant ratio instead of adding: $2, 6, 18, 54$ has ratio $3$. Other patterns, such as square or triangular numbers, follow a shape rule and are recognised by listing terms and testing differences.",
      "For an arithmetic sequence with first term $a$ and common difference $d$, the nth term is $a+(n-1)d$, which can be written as $dn+(a-d)$. For example, the sequence $3, 7, 11, 15$ has nth term $4n-1$; the 10th term is $4(10)-1=39$. To find which term equals a value, set the nth term equal to it and solve for $n$.",
    ],
    keyFacts: [
      {
        title: "Common difference",
        statement:
          "In an arithmetic sequence, $d$ = any term minus the previous term; it stays the same.",
      },
      {
        title: "nth term",
        statement: "nth term $= a + (n-1)d$ for an arithmetic sequence.",
      },
      {
        title: "Ratio pattern",
        statement:
          "In a geometric-style sequence each term is the previous term multiplied by a constant ratio.",
      },
    ],
    workedExample: {
      problem:
        "A sequence has nth term $5n+2$. Find the first term and the 10th term.",
      steps: [
        "First term: put $n=1$: $5(1)+2=7$.",
        "10th term: put $n=10$: $5(10)+2=52$.",
      ],
      answer: "First term $=7$; 10th term $=52$",
    },
    commonMistakes: [
      "Forgetting to subtract 1 when using $a+(n-1)d$ directly",
      "Reading the constant in $3n+5$ as the first term — the first term is $3(1)+5=8$",
      "Assuming every sequence is arithmetic without checking the differences",
    ],
    realLifeLink:
      "Saving a fixed amount each week, seat numbers in a hall, monthly payments and patterns in nature such as petals and seeds follow sequences.",
  },
  principles: [
    {
      kind: "formula",
      title: "nth term of an arithmetic sequence",
      statement: "nth term $= a + (n-1)d$.",
    },
    {
      kind: "definition",
      title: "Common difference",
      statement: "The constant amount added to each term to get the next term.",
    },
  ],
  questions: [
    q1(
      "kcmath-a-seq-01",
      "foundation",
      "Find the next term of $5, 9, 13, 17, \\ldots$",
      num(21),
      "$21$",
      ["Common difference is $4$: $17+4=21$."],
    ),
    q1(
      "kcmath-a-seq-02",
      "foundation",
      "What is the common difference of $3, 7, 11, 15$?",
      num(4),
      "$4$",
      ["$7-3=4$, $11-7=4$, $15-11=4$."],
    ),
    q1(
      "kcmath-a-seq-03",
      "foundation",
      "Write the next two terms of $2, 4, 8, 16, \\ldots$",
      text(["32 and 64", "32, 64"]),
      "$32$ and $64$",
      ["Each term doubles: $16\\times2=32$, $32\\times2=64$."],
    ),
    q1(
      "kcmath-a-seq-04",
      "foundation",
      "Which rule generates the sequence $4, 9, 14, 19$?",
      mcq(["Add 5", "Add 4", "Multiply by 2", "Add 9"], 0),
      "Add 5",
      ["$9-4=5$, $14-9=5$, $19-14=5$."],
    ),
    q1(
      "kcmath-a-seq-05",
      "foundation",
      "What is the first term of $7, 12, 17, 22, \\ldots$?",
      num(7),
      "$7$",
      ["The first term is the number at the start of the sequence."],
    ),
    q1(
      "kcmath-a-seq-06",
      "foundation",
      "Find the common difference of $-2, -5, -8, -11$.",
      num(-3),
      "$-3$",
      ["$-5-(-2)=-3$; the difference is constant."],
    ),
    q1(
      "kcmath-a-seq-07",
      "foundation",
      "Find the next term of $100, 90, 80, 70, \\ldots$",
      num(60),
      "$60$",
      ["Common difference is $-10$: $70-10=60$."],
    ),
    q1(
      "kcmath-a-seq-08",
      "foundation",
      "The sequence $1, 3, 5, 7, \\ldots$ has a constant common difference. What is it?",
      num(2),
      "$2$",
      ["$3-1=2$, $5-3=2$, $7-5=2$."],
    ),
    q1(
      "kcmath-a-seq-09",
      "foundation",
      "The nth term of a sequence is $2n+1$. What is the 6th term?",
      num(13),
      "$13$",
      ["Put $n=6$: $2(6)+1=13$."],
    ),
    bq({
      key: "kcmath-a-seq-10",
      difficulty: "standard",
      prompt: "The nth term of a sequence is $4n-3$. Find the 10th term.",
      answer: num(37),
      finalAnswer: "$37$",
      steps: [
        ["Substitute $n=10$", "$4(10)-3 = 40-3$.", "M1"],
        ["Evaluate", "$= 37$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-seq-11",
      "standard",
      "The nth term of a sequence is $5n+2$. What is the first term?",
      num(7),
      "$7$",
      ["Put $n=1$: $5(1)+2=7$."],
    ),
    q1(
      "kcmath-a-seq-12",
      "standard",
      "Find the nth term rule for $12, 9, 6, 3, 0, \\ldots$",
      mcq(["$-3n+15$", "$3n+9$", "$-3n+12$", "$3n-15$"], 0),
      "$-3n+15$",
      ["Check $n=1$: $-3+15=12$; $n=2$: $-6+15=9$. Correct."],
    ),
    bq({
      key: "kcmath-a-seq-13",
      difficulty: "standard",
      prompt: "A sequence has nth term $3n+1$. Find the 20th term.",
      answer: num(61),
      finalAnswer: "$61$",
      steps: [
        ["Substitute $n=20$", "$3(20)+1 = 60+1$.", "M1"],
        ["Evaluate", "$= 61$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-seq-14",
      "standard",
      "A sequence has nth term $7n-4$. What is its common difference?",
      num(7),
      "$7$",
      ["In $an+b$ the coefficient of $n$ is the common difference."],
    ),
    q1(
      "kcmath-a-seq-15",
      "standard",
      "Find the nth term rule for $2, 5, 8, 11, \\ldots$",
      text(["$3n-1$", "3n-1"]),
      "$3n-1$",
      ["Common difference $3$; $n=1$ gives $3(1)-1=2$. Correct."],
    ),
    bq({
      key: "kcmath-a-seq-16",
      difficulty: "standard",
      prompt:
        "A sequence has nth term $4n+2$. Which term number gives the value $50$?",
      answer: num(12),
      finalAnswer: "The $12$th term",
      steps: [
        ["Set the nth term equal to 50", "$4n+2=50$.", "M1"],
        ["Solve", "$4n=48$, so $n=12$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-seq-17",
      difficulty: "standard",
      prompt:
        "How many terms are there in the sequence $3, 6, 9, \\ldots, 60$?",
      answer: num(20),
      finalAnswer: "$20$ terms",
      steps: [
        [
          "Write the nth term",
          "Terms are multiples of $3$: nth term $=3n$.",
          "M1",
        ],
        ["Solve for $n$", "$3n=60$, so $n=20$ terms.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-seq-18",
      "standard",
      "Write the next three terms of $1, 1, 2, 3, 5, 8, 13, \\ldots$",
      text(["21, 34 and 55", "21, 34, 55"]),
      "$21, 34, 55$",
      [
        "Each term is the sum of the two before it: $8+13=21$, $13+21=34$, $21+34=55$.",
      ],
    ),
    bq({
      key: "kcmath-a-seq-19",
      difficulty: "advanced",
      prompt:
        "A sequence has nth term $5n-2$. Find the sum of the 1st and 10th terms.",
      answer: num(51),
      finalAnswer: "$51$",
      steps: [
        ["Find both terms", "1st: $5(1)-2=3$; 10th: $5(10)-2=48$.", "M1"],
        ["Add", "$3+48=51$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-seq-20",
      difficulty: "advanced",
      prompt:
        "The sequence $4, 7, 10, 13, \\ldots$ continues. Which term is $100$?",
      answer: num(33),
      finalAnswer: "The $33$rd term",
      steps: [
        [
          "Find the nth term",
          "Common difference $3$, first term $4$: nth term $=4+(n-1)3=3n+1$.",
          "M1",
        ],
        ["Solve", "$3n+1=100$, $3n=99$, $n=33$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-seq-21",
      difficulty: "advanced",
      prompt: "Find the next term of $2, 6, 12, 20, 30, \\ldots$",
      answer: num(42),
      finalAnswer: "$42$",
      steps: [
        [
          "Find the differences",
          "Differences are $4, 6, 8, 10$ — increasing by $2$ each time.",
          "M1",
        ],
        ["Extend the pattern", "Next difference is $12$: $30+12=42$.", "A1"],
      ],
      notes: [
        "These are oblong numbers: $n(n+1)$, so the next is $6 \\times 7 = 42$.",
      ],
    }),
    bq({
      key: "kcmath-a-seq-22",
      difficulty: "advanced",
      prompt: "A sequence has nth term $7n+3$. Find the 50th term.",
      answer: num(353),
      finalAnswer: "$353$",
      steps: [
        ["Substitute $n=50$", "$7(50)+3 = 350+3$.", "M1"],
        ["Evaluate", "$= 353$.", "A1"],
      ],
    }),
  ],
});

const rounding = makeConcept({
  slug: "rounding-and-estimation",
  title: "Rounding and estimation",
  summary:
    "Round numbers to tens, hundreds, thousands, whole numbers and decimal places, and use rounding to estimate answers.",
  lesson: {
    objectives: [
      "Round whole numbers to the nearest ten, hundred and thousand",
      "Round decimals to whole numbers and decimal places",
      "Estimate the result of a calculation by rounding first",
      "Understand the error introduced by rounding",
    ],
    explanation: [
      "Rounding replaces a number with a nearby simpler value. Look at the digit just after the place you are rounding to: if it is $5$ or more, round up; if it is $4$ or less, round down. For example, $47$ rounds to $50$ to the nearest ten because the tens digit is followed by $7$.",
      "For decimals the same rule applies after the decimal point: $3.6$ rounds to $4$ to the nearest whole number, and $0.248$ rounds to $0.2$ to one decimal place because the digit after the first decimal is $4$. When rounding to two decimal places look at the third decimal digit.",
      "Estimation uses rounded values to get a quick approximate answer. For $48.9 \\times 5.1$, rounding to $50 \\times 5$ gives about $250$. Estimation is useful for checking whether a calculator answer is sensible, and the difference between the exact and rounded value is the rounding error.",
    ],
    keyFacts: [
      {
        title: "Rounding rule",
        statement:
          "Digit $5$ or more rounds up; digit $4$ or less rounds down.",
      },
      {
        title: "Decimal places",
        statement: "1 d.p. keeps one digit after the point; 2 d.p. keeps two.",
      },
      {
        title: "Estimation",
        statement:
          "Round each number sensibly, then calculate to get an approximate answer.",
      },
    ],
    workedExample: {
      problem:
        "Estimate $19.8 + 402$ by rounding to the nearest ten and hundred.",
      steps: [
        "Round $19.8$ to nearest ten: $20$. Round $402$ to nearest hundred: $400$.",
        "Add the estimates: $20 + 400$.",
        "$= 420$ (exact answer is $421.8$).",
      ],
      answer: "About $420$",
    },
    commonMistakes: [
      "Rounding $0.05$ to $0.1$ when asked for 1 d.p. — check the digit after the rounding place",
      "Rounding before and after the calculation inconsistently",
      "Thinking a rounded value is exact rather than approximate",
    ],
    realLifeLink:
      "Shops round prices, builders round measurements and everyone estimates totals at the market before paying.",
  },
  principles: [
    {
      kind: "convention",
      title: "Rounding rule",
      statement:
        "If the first discarded digit is $5$ or more, increase the last kept digit by one.",
    },
    {
      kind: "definition",
      title: "Decimal place",
      statement:
        "Each position after the decimal point is one decimal place: tenths, hundredths, thousandths.",
    },
  ],
  questions: [
    q1(
      "kcmath-a-rnd-01",
      "foundation",
      "Round $47$ to the nearest ten.",
      num(50),
      "$50$",
      ["The ones digit $7 \\geq 5$, so round up: $47 \\to 50$."],
    ),
    q1(
      "kcmath-a-rnd-02",
      "foundation",
      "Round $3.6$ to the nearest whole number.",
      num(4),
      "$4$",
      ["The tenths digit is $6 \\geq 5$, so round up."],
    ),
    q1(
      "kcmath-a-rnd-03",
      "foundation",
      "Round $0.248$ to one decimal place.",
      num(0.2),
      "$0.2$",
      ["The digit after the first decimal is $4 < 5$, so keep $0.2$."],
    ),
    q1(
      "kcmath-a-rnd-04",
      "foundation",
      "Round $156$ to the nearest hundred.",
      num(200),
      "$200$",
      ["The tens digit is $5$, so round up to $200$."],
    ),
    q1(
      "kcmath-a-rnd-05",
      "foundation",
      "Round $8.74$ to one decimal place.",
      num(8.7),
      "$8.7$",
      ["The hundredths digit is $4 < 5$, so it stays $8.7$."],
    ),
    q1(
      "kcmath-a-rnd-06",
      "foundation",
      "Round $1248$ to the nearest ten.",
      num(1250),
      "$1\\,250$",
      ["The ones digit $8 \\geq 5$, so round up to $1250$."],
    ),
    q1(
      "kcmath-a-rnd-07",
      "foundation",
      "Round $0.067$ to two decimal places.",
      num(0.07),
      "$0.07$",
      ["The thousandths digit is $7 \\geq 5$, so $0.067 \\to 0.07$."],
    ),
    q1(
      "kcmath-a-rnd-08",
      "foundation",
      "Round $592$ to the nearest hundred.",
      num(600),
      "$600$",
      ["The tens digit $9 \\geq 5$, so round up to $600$."],
    ),
    q1(
      "kcmath-a-rnd-09",
      "foundation",
      "Round $3456$ to the nearest thousand.",
      num(3000),
      "$3\\,000$",
      ["The hundreds digit is $4 < 5$, so it stays $3\\,000$."],
    ),
    bq({
      key: "kcmath-a-rnd-10",
      difficulty: "standard",
      prompt:
        "Estimate $48.9 \\times 5.1$ by rounding each number to one significant figure.",
      answer: num(250),
      finalAnswer: "About $250$",
      steps: [
        ["Round the numbers", "$48.9 \\approx 50$ and $5.1 \\approx 5$.", "M1"],
        ["Multiply the estimates", "$50 \\times 5 = 250$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-rnd-11",
      difficulty: "standard",
      prompt: "Estimate $198 + 402$ by rounding to the nearest hundred.",
      answer: num(600),
      finalAnswer: "About $600$",
      steps: [
        [
          "Round each number",
          "$198 \\approx 200$ and $402 \\approx 400$.",
          "M1",
        ],
        ["Add", "$200 + 400 = 600$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-rnd-12",
      "standard",
      "A bag of maize weighs $4.97$ kg. What does it weigh to the nearest kilogram?",
      num(5, "kg"),
      "$5$ kg",
      ["The hundredths digit is $7 \\geq 5$, so $4.97 \\to 5$ kg."],
    ),
    q1(
      "kcmath-a-rnd-13",
      "standard",
      "Round $7.264$ to two decimal places.",
      num(7.26),
      "$7.26$",
      ["The third decimal is $4 < 5$, so it stays $7.26$."],
    ),
    q1(
      "kcmath-a-rnd-14",
      "standard",
      "Round $9\\,999$ to the nearest hundred.",
      num(10000),
      "$10\\,000$",
      ["The tens digit $9 \\geq 5$, so $9\\,999$ rounds up to $10\\,000$."],
    ),
    bq({
      key: "kcmath-a-rnd-15",
      difficulty: "standard",
      prompt:
        "Estimate $19.8 \\div 4.1$ by rounding to one significant figure.",
      answer: num(5),
      finalAnswer: "About $5$",
      steps: [
        ["Round the numbers", "$19.8 \\approx 20$ and $4.1 \\approx 4$.", "M1"],
        ["Divide", "$20 \\div 4 = 5$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-rnd-16",
      "standard",
      "Which is $0.045$ correctly rounded to one decimal place?",
      mcq(["$0.0$", "$0.1$", "$0.04$", "$0.5$"], 0),
      "$0.0$",
      ["The digit after the first decimal is $4 < 5$, so it stays $0.0$."],
    ),
    bq({
      key: "kcmath-a-rnd-17",
      difficulty: "advanced",
      prompt:
        "Estimate $0.98 \\times 198$ by rounding each number to one significant figure.",
      answer: num(200),
      finalAnswer: "About $200$",
      steps: [
        [
          "Round the numbers",
          "$0.98 \\approx 1$ and $198 \\approx 200$.",
          "M1",
        ],
        ["Multiply", "$1 \\times 200 = 200$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-rnd-18",
      "advanced",
      "Round $4.996$ to one decimal place.",
      num(5.0),
      "$5.0$",
      ["The hundredths digit $9 \\geq 5$ rounds the tenths up: $5.0$."],
    ),
    bq({
      key: "kcmath-a-rnd-19",
      difficulty: "advanced",
      prompt:
        "Estimate $(4.89 \\times 19.7) \\div 9.9$ by rounding each number to one significant figure.",
      answer: num(10),
      finalAnswer: "About $10$",
      steps: [
        [
          "Round and multiply",
          "$4.89 \\approx 5$, $19.7 \\approx 20$: $5 \\times 20 = 100$.",
          "M1",
        ],
        ["Divide", "$9.9 \\approx 10$, so $100 \\div 10 = 10$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-rnd-20",
      difficulty: "advanced",
      prompt:
        "A rope $9.87$ m long is cut into pieces of $0.5$ m. Estimate the number of pieces by rounding the rope length to the nearest metre.",
      answer: num(20),
      finalAnswer: "About $20$ pieces",
      steps: [
        ["Round and divide", "$9.87 \\approx 10$ m, so $10 \\div 0.5$.", "M1"],
        ["Evaluate", "$10 \\div 0.5 = 20$ pieces.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-rnd-21",
      difficulty: "advanced",
      prompt:
        "The exact value of a measurement is $2.996$ m. It is rounded to one decimal place. Find the rounding error.",
      answer: num(0.004, "m"),
      finalAnswer: "$0.004$ m",
      steps: [
        ["Round the value", "$2.996 \\to 3.0$ to one decimal place.", "M1"],
        ["Find the error", "$3.0 - 2.996 = 0.004$ m.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-rnd-22",
      difficulty: "advanced",
      prompt:
        "Two numbers are each rounded to the nearest ten, giving $40$ and $60$. What is the largest possible sum of the two original numbers?",
      answer: num(110),
      finalAnswer: "$110$",
      steps: [
        [
          "Find the largest originals",
          "Largest number rounding to $40$ is $45$; to $60$ is $65$.",
          "M1",
        ],
        ["Add", "$45 + 65 = 110$.", "A1"],
      ],
    }),
  ],
});

const formulae = makeConcept({
  slug: "formulae-and-changing-subject",
  title: "Formulae and changing the subject",
  summary:
    "Substitute values into formulae and rearrange simple formulae to make a different letter the subject.",
  lesson: {
    objectives: [
      "Evaluate formulae by substituting values",
      "Identify the subject of a formula",
      "Change the subject of simple formulae",
      "Apply formulae to area, perimeter, interest and motion",
    ],
    explanation: [
      "A formula is a rule written with letters, such as $A = lw$ for the area of a rectangle or $I = \\frac{PRT}{100}$ for simple interest. The letter standing alone on one side is the subject — the quantity being found. To use a formula, substitute the given values for the other letters and evaluate.",
      "Changing the subject means rearranging the formula so a different letter stands alone. Use inverse operations in reverse order: whatever was multiplied on the subject's side is divided, whatever was added is subtracted. For $V = lwh$, dividing both sides by $lw$ gives $h = \\frac{V}{lw}$, making $h$ the subject.",
      "When a letter is inside a fraction, multiply both sides by the denominator first. For $A = \\frac{1}{2}bh$, multiply by $2$ to get $2A = bh$, then divide by $h$ to make $b$ the subject: $b = \\frac{2A}{h}$.",
    ],
    keyFacts: [
      {
        title: "Subject",
        statement:
          "The subject is the single letter on one side of the equals sign, representing the quantity to be found.",
      },
      {
        title: "Changing subject",
        statement:
          "Apply inverse operations to both sides until the required letter stands alone.",
      },
      {
        title: "Common formulae",
        statement:
          "$A=lw$, $P=2(l+w)$, $A=\\frac12bh$, $V=lwh$, $C=2\\pi r$, $I=\\frac{PRT}{100}$, $d=vt$.",
      },
    ],
    workedExample: {
      problem: "Make $w$ the subject of $P = 2(l+w)$.",
      steps: [
        "Divide both sides by $2$: $\\frac{P}{2} = l + w$.",
        "Subtract $l$ from both sides: $\\frac{P}{2} - l = w$.",
        "So $w = \\frac{P}{2} - l$.",
      ],
      answer: "$w = \\frac{P}{2} - l$",
    },
    commonMistakes: [
      "Moving a term across the equals sign without changing its sign or operation",
      "Dividing only part of a product, e.g. dividing $lwh$ by $l$ but not by $w$ and $h$",
      "Forgetting to apply the operation to both sides",
    ],
    realLifeLink:
      "Formulae package rules compactly — interest earned, distance travelled and materials needed — and changing the subject lets us solve for whichever quantity is unknown.",
  },
  principles: [
    {
      kind: "formula",
      title: "Substitution",
      statement:
        "Replace each letter in a formula with its value, then evaluate using the order of operations.",
    },
    {
      kind: "law",
      title: "Changing the subject",
      statement:
        "Apply identical inverse operations to both sides until the required letter stands alone.",
    },
  ],
  questions: [
    q1(
      "kcmath-a-frm-01",
      "foundation",
      "The area of a rectangle is $A = lw$. Find $A$ when $l = 8$ and $w = 5$.",
      num(40, "cm²"),
      "$40$ cm²",
      ["$A = 8 \\times 5 = 40$ cm²."],
    ),
    q1(
      "kcmath-a-frm-02",
      "foundation",
      "The perimeter of a rectangle is $P = 2(l+w)$. Find $P$ when $l = 10$ and $w = 4$.",
      num(28, "cm"),
      "$28$ cm",
      ["$P = 2(10+4) = 2 \\times 14 = 28$ cm."],
    ),
    q1(
      "kcmath-a-frm-03",
      "foundation",
      "The volume of a cuboid is $V = lwh$. Find $V$ when $l = 3$, $w = 4$ and $h = 5$.",
      num(60, "cm³"),
      "$60$ cm³",
      ["$V = 3 \\times 4 \\times 5 = 60$ cm³."],
    ),
    q1(
      "kcmath-a-frm-04",
      "foundation",
      "The circumference of a circle is $C = \\pi d$. Find $C$ when $d = 10$ cm and $\\pi = 3.14$.",
      num(31.4, "cm"),
      "$31.4$ cm",
      ["$C = 3.14 \\times 10 = 31.4$ cm."],
    ),
    bq({
      key: "kcmath-a-frm-05",
      difficulty: "foundation",
      prompt:
        "Simple interest is $I = \\frac{PRT}{100}$. Find $I$ when $P = 2000$, $R = 5$ and $T = 2$.",
      answer: num(200, "KSh"),
      finalAnswer: "KSh $200$",
      steps: [
        ["Substitute", "$I = \\frac{2000 \\times 5 \\times 2}{100}$.", "M1"],
        ["Evaluate", "$I = \\frac{20\\,000}{100} = 200$ KSh.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-frm-06",
      "foundation",
      "The area of a triangle is $A = \\frac{1}{2}bh$. Find $A$ when $b = 10$ and $h = 8$.",
      num(40, "cm²"),
      "$40$ cm²",
      ["$A = \\frac{1}{2} \\times 10 \\times 8 = 40$ cm²."],
    ),
    q1(
      "kcmath-a-frm-07",
      "foundation",
      "Which formula gives the area of a rectangle of length $l$ and width $w$?",
      mcq(["$lw$", "$2(l+w)$", "$\\frac{1}{2}lw$", "$l+w$"], 0),
      "$lw$",
      ["Area of a rectangle is length times width."],
    ),
    q1(
      "kcmath-a-frm-08",
      "foundation",
      "If $y = 3x+2$ and $x = 4$, find $y$.",
      num(14),
      "$14$",
      ["$y = 3(4)+2 = 12+2 = 14$."],
    ),
    q1(
      "kcmath-a-frm-09",
      "foundation",
      "Which formula gives the perimeter of a square of side $s$?",
      mcq(["$4s$", "$s^2$", "$2s$", "$s^2/4$"], 0),
      "$4s$",
      ["A square has four equal sides."],
    ),
    q1(
      "kcmath-a-frm-10",
      "standard",
      "Make $y$ the subject of $x = 2y + 3$.",
      text(["$y=\\frac{x-3}{2}$", "y = (x-3)/2"]),
      "$y = \\frac{x-3}{2}$",
      ["Subtract $3$: $x-3 = 2y$; divide by $2$: $y = \\frac{x-3}{2}$."],
    ),
    q1(
      "kcmath-a-frm-11",
      "standard",
      "Make $h$ the subject of $V = lwh$.",
      text(["$h=\\frac{V}{lw}$", "h = V/(lw)"]),
      "$h = \\frac{V}{lw}$",
      ["Divide both sides by $lw$."],
    ),
    q1(
      "kcmath-a-frm-12",
      "standard",
      "Make $b$ the subject of $A = \\frac{1}{2}bh$.",
      text(["$b=\\frac{2A}{h}$", "b = 2A/h"]),
      "$b = \\frac{2A}{h}$",
      ["Multiply by $2$: $2A = bh$; divide by $h$: $b = \\frac{2A}{h}$."],
    ),
    q1(
      "kcmath-a-frm-13",
      "standard",
      "Make $r$ the subject of $C = 2\\pi r$.",
      text(["$r=\\frac{C}{2\\pi}$", "r = C/(2π)", "r = C/2π"]),
      "$r = \\frac{C}{2\\pi}$",
      ["Divide both sides by $2\\pi$."],
    ),
    q1(
      "kcmath-a-frm-14",
      "standard",
      "Make $w$ the subject of $P = 2(l+w)$.",
      text(["$w=\\frac{P}{2}-l$", "w = P/2 - l"]),
      "$w = \\frac{P}{2} - l$",
      ["Divide by $2$: $\\frac{P}{2}=l+w$; subtract $l$: $w=\\frac{P}{2}-l$."],
    ),
    q1(
      "kcmath-a-frm-15",
      "standard",
      "Make $c$ the subject of $y = mx + c$.",
      text(["$c=y-mx$", "c = y - mx"]),
      "$c = y - mx$",
      ["Subtract $mx$ from both sides."],
    ),
    bq({
      key: "kcmath-a-frm-16",
      difficulty: "standard",
      prompt:
        "The distance travelled is $S = ut + \\frac{1}{2}at^2$. Find $S$ when $u = 5$, $t = 2$ and $a = 3$.",
      answer: num(16, "m"),
      finalAnswer: "$16$ m",
      steps: [
        ["Substitute", "$S = 5(2) + \\frac{1}{2}(3)(2)^2$.", "M1"],
        ["Evaluate", "$S = 10 + 6 = 16$ m.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-frm-17",
      "standard",
      "Make $t$ the subject of $d = vt$.",
      text(["$t=\\frac{d}{v}$", "t = d/v"]),
      "$t = \\frac{d}{v}$",
      ["Divide both sides by $v$."],
    ),
    q1(
      "kcmath-a-frm-18",
      "standard",
      "The area of a circle is $A = \\pi r^2$. Find $A$ when $r = 7$ and $\\pi = \\frac{22}{7}$.",
      num(154, "cm²"),
      "$154$ cm²",
      ["$A = \\frac{22}{7} \\times 49 = 22 \\times 7 = 154$ cm²."],
    ),
    q1(
      "kcmath-a-frm-19",
      "advanced",
      "Make $R$ the subject of $I = \\frac{PRT}{100}$.",
      text(["$R=\\frac{100I}{PT}$", "R = 100I/(PT)"]),
      "$R = \\frac{100I}{PT}$",
      [
        "Multiply by $100$: $100I = PRT$; divide by $PT$: $R = \\frac{100I}{PT}$.",
      ],
    ),
    q1(
      "kcmath-a-frm-20",
      "advanced",
      "Make $x$ the subject of $y = \\frac{x-3}{2} + 1$.",
      text(["$x=2y+1$", "x = 2y + 1"]),
      "$x = 2y + 1$",
      [
        "Subtract $1$: $y-1=\\frac{x-3}{2}$; multiply by $2$: $2y-2=x-3$; add $3$: $x=2y+1$.",
      ],
    ),
    q1(
      "kcmath-a-frm-21",
      "advanced",
      "Make $a$ the subject of $S = \\frac{1}{2}(a+b)h$.",
      text(["$a=\\frac{2S}{h}-b$", "a = 2S/h - b"]),
      "$a = \\frac{2S}{h} - b$",
      [
        "Multiply by $2$: $2S=(a+b)h$; divide by $h$: $\\frac{2S}{h}=a+b$; subtract $b$.",
      ],
    ),
    bq({
      key: "kcmath-a-frm-22",
      difficulty: "advanced",
      prompt:
        "The cost of a journey is $C = 50 + 10n$ where $n$ is the number of kilometres. Make $n$ the subject and find $n$ when $C = 200$.",
      answer: num(15),
      finalAnswer: "$n = 15$ kilometres",
      steps: [
        [
          "Change the subject",
          "$10n = C - 50$, so $n = \\frac{C-50}{10}$.",
          "M1",
        ],
        [
          "Substitute $C=200$",
          "$n = \\frac{200-50}{10} = \\frac{150}{10} = 15$.",
          "A1",
        ],
      ],
    }),
  ],
});

const simultaneous = makeConcept({
  slug: "simultaneous-linear-equations",
  title: "Simultaneous linear equations",
  summary:
    "Solve pairs of linear equations in two unknowns by elimination and substitution, including simple word problems.",
  lesson: {
    objectives: [
      "Solve two linear equations in two unknowns",
      "Use the elimination method",
      "Use the substitution method",
      "Form and solve simultaneous equations from word problems",
    ],
    explanation: [
      "Simultaneous equations are two equations that must both be true at the same time, such as $x+y=10$ and $x-y=2$. A pair has a unique solution $(x,y)$ that satisfies both equations.",
      "In the elimination method, add or subtract the equations so that one unknown cancels. If the coefficients of $y$ are opposites, adding eliminates $y$; if they are equal, subtracting eliminates $y$. Solve for the remaining unknown, then substitute back to find the other.",
      "In the substitution method, make one unknown the subject of one equation — for example $y = 2x$ — and substitute it into the other equation. This gives one equation in one unknown, which is then solved. When coefficients do not match, multiply one or both equations by a constant first.",
    ],
    keyFacts: [
      {
        title: "Elimination",
        statement:
          "Add or subtract equations so one unknown cancels, then solve.",
      },
      {
        title: "Substitution",
        statement:
          "Replace one unknown using the other equation, then solve the single equation.",
      },
      {
        title: "Check",
        statement:
          "The solution must satisfy both equations; always substitute back to verify.",
      },
    ],
    workedExample: {
      problem: "Solve $x+y=9$ and $x-y=3$.",
      steps: [
        "Add the equations: $(x+y)+(x-y)=9+3$, so $2x=12$ and $x=6$.",
        "Substitute $x=6$ into $x+y=9$: $6+y=9$, so $y=3$.",
        "Check in the second equation: $6-3=3$. Correct.",
      ],
      answer: "$x=6$, $y=3$",
    },
    commonMistakes: [
      "Adding equations when the signs of the unknowns are the same — subtract instead",
      "Forgetting to multiply every term when making coefficients match",
      "Finding only one unknown and stopping without solving for both",
    ],
    realLifeLink:
      "Two unknowns appear when mixing two products, comparing two phone tariffs or sharing costs between two people — simultaneous equations solve them.",
  },
  principles: [
    {
      kind: "law",
      title: "Elimination",
      statement:
        "If two equations are true together, equal operations on both preserve the solution.",
    },
    {
      kind: "convention",
      title: "Substitution",
      statement:
        "Any expression equal to a letter may replace that letter in another equation.",
    },
  ],
  questions: [
    bq({
      key: "kcmath-a-sim-01",
      difficulty: "foundation",
      prompt: "Solve $x+y=5$ and $x-y=1$.",
      answer: text(["x=3, y=2", "x = 3 and y = 2"]),
      finalAnswer: "$x=3$, $y=2$",
      steps: [
        ["Add the equations", "$2x=6$, so $x=3$.", "M1"],
        ["Find $y$", "$3+y=5$, so $y=2$.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-sim-02",
      "foundation",
      "Which of these is a pair of simultaneous equations?",
      mcq(
        [
          "$x+y=5$ and $x-y=1$",
          "$x+y=5$ and $2x+2y=10$",
          "$x=5$ and $y=1$",
          "$x+y=5$ alone",
        ],
        0,
      ),
      "$x+y=5$ and $x-y=1$",
      [
        "Simultaneous equations are two different equations in the same unknowns.",
      ],
    ),
    q1(
      "kcmath-a-sim-03",
      "foundation",
      "Solve $x+y=10$ and $x-y=4$. What is $x$?",
      num(7),
      "$x=7$",
      ["Add: $2x=14$, so $x=7$."],
    ),
    q1(
      "kcmath-a-sim-04",
      "foundation",
      "Solve $x+y=9$ and $x-y=3$. What is $y$?",
      num(3),
      "$y=3$",
      ["Subtract: $2y=6$, so $y=3$."],
    ),
    q1(
      "kcmath-a-sim-05",
      "foundation",
      "Solve $x+2y=8$ and $x-2y=0$. What is $x$?",
      num(4),
      "$x=4$",
      ["Add: $2x=8$, so $x=4$; then $y=2$."],
    ),
    q1(
      "kcmath-a-sim-06",
      "standard",
      "Solve $2x+y=10$ and $x+y=7$. What is $y$?",
      num(4),
      "$y=4$",
      ["Subtract: $x=3$; then $3+y=7$, so $y=4$."],
    ),
    q1(
      "kcmath-a-sim-07",
      "standard",
      "Solve $3x+2y=12$ and $x+2y=8$. What is $x$?",
      num(2),
      "$x=2$",
      ["Subtract: $2x=4$, so $x=2$."],
    ),
    q1(
      "kcmath-a-sim-08",
      "standard",
      "Solve $x+y=6$ and $2x-y=3$. What is $x$?",
      num(3),
      "$x=3$",
      ["Add: $3x=9$, so $x=3$; then $y=3$."],
    ),
    q1(
      "kcmath-a-sim-09",
      "standard",
      "Given $y=2x$ and $x+y=9$, find $x$.",
      num(3),
      "$x=3$",
      ["Substitute: $x+2x=9$, so $3x=9$ and $x=3$."],
    ),
    q1(
      "kcmath-a-sim-10",
      "standard",
      "Solve $2x+3y=13$ and $x+y=5$. What is $x$?",
      num(2),
      "$x=2$",
      [
        "From the second equation $y=5-x$; substituting gives $2x+3(5-x)=13$, so $x=2$ and $y=3$.",
      ],
    ),
    bq({
      key: "kcmath-a-sim-11",
      difficulty: "standard",
      prompt:
        "Two numbers add up to $20$ and their difference is $6$. Find the larger number.",
      answer: num(13),
      finalAnswer: "$13$",
      steps: [
        [
          "Form the equations",
          "Let the numbers be $x$ and $y$: $x+y=20$ and $x-y=6$.",
          "M1",
        ],
        ["Solve", "Add: $2x=26$, so $x=13$ (the larger number).", "A1"],
      ],
    }),
    q1(
      "kcmath-a-sim-12",
      "standard",
      "Solve $x+2y=10$ and $2x-y=5$. What is $x$?",
      num(4),
      "$x=4$",
      [
        "From the first equation $x=10-2y$; substituting: $2(10-2y)-y=5$, so $20-5y=5$, $y=3$ and $x=4$.",
      ],
    ),
    q1(
      "kcmath-a-sim-13",
      "standard",
      "Solve $3x+y=9$ and $x+y=5$. What is $x$?",
      num(2),
      "$x=2$",
      ["Subtract: $2x=4$, so $x=2$; then $y=3$."],
    ),
    q1(
      "kcmath-a-sim-14",
      "standard",
      "Solve $4x+y=14$ and $2x+y=8$. What is $x$?",
      num(3),
      "$x=3$",
      ["Subtract: $2x=6$, so $x=3$; then $y=2$."],
    ),
    q1(
      "kcmath-a-sim-15",
      "standard",
      "Given $y=3x-1$ and $y=x+5$, find $x$.",
      num(3),
      "$x=3$",
      ["Equate: $3x-1=x+5$, so $2x=6$ and $x=3$."],
    ),
    bq({
      key: "kcmath-a-sim-16",
      difficulty: "advanced",
      prompt: "Solve $2x+3y=12$ and $3x-y=7$.",
      answer: text(["x=3, y=2", "x = 3 and y = 2"]),
      finalAnswer: "$x=3$, $y=2$",
      steps: [
        [
          "Make coefficients match",
          "From the second equation $y=3x-7$; substitute into the first.",
          "M1",
        ],
        ["Solve", "$2x+3(3x-7)=12$, so $11x=33$, $x=3$; then $y=2$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-sim-17",
      difficulty: "advanced",
      prompt: "Solve $2x+2y=20$ and $x-y=2$.",
      answer: text(["x=6, y=4", "x = 6 and y = 4"]),
      finalAnswer: "$x=6$, $y=4$",
      steps: [
        ["Simplify the first equation", "$2x+2y=20$ becomes $x+y=10$.", "M1"],
        [
          "Solve by elimination",
          "Add to $x-y=2$: $2x=12$, $x=6$; then $y=4$.",
          "A1",
        ],
      ],
    }),
    bq({
      key: "kcmath-a-sim-18",
      difficulty: "advanced",
      prompt:
        "A shop sells pencils and pens. Wanjiru buys $5$ pencils and $3$ pens for KSh $40$. Kamau buys $2$ pencils and $3$ pens for KSh $22$. Find the cost of one pencil.",
      answer: num(6, "KSh"),
      finalAnswer: "One pencil costs KSh $6$",
      steps: [
        [
          "Form the equations",
          "Let pencil $=x$, pen $=y$: $5x+3y=40$ and $2x+3y=22$.",
          "M1",
        ],
        ["Solve", "Subtract: $3x=18$, so $x=6$ KSh.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-sim-19",
      difficulty: "advanced",
      prompt: "Solve $x+2y=14$ and $3x-y=7$, giving the value of $x+y$.",
      answer: num(9),
      finalAnswer: "$x+y=9$",
      steps: [
        [
          "Solve for $y$",
          "From the second equation $y=3x-7$; substitute: $x+2(3x-7)=14$, so $7x=28$, $x=4$.",
          "M1",
        ],
        ["Find $y$ and $x+y$", "$y=5$, so $x+y=4+5=9$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-sim-20",
      difficulty: "advanced",
      prompt: "Solve $2x+3y=17$ and $4x+y=19$. What is $x+y$?",
      answer: num(7),
      finalAnswer: "$x+y=7$",
      steps: [
        [
          "Solve",
          "From the second equation $y=19-4x$; substitute: $2x+3(19-4x)=17$, so $-10x=-40$, $x=4$ and $y=3$.",
          "M1",
        ],
        ["Add the solution", "$x+y=4+3=7$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-sim-21",
      difficulty: "advanced",
      prompt: "Solve $2(x+y)=20$ and $x-y=2$.",
      answer: text(["x=6, y=4", "x = 6 and y = 4"]),
      finalAnswer: "$x=6$, $y=4$",
      steps: [
        [
          "Simplify",
          "$x+y=10$; with $x-y=2$, adding gives $2x=12$, $x=6$.",
          "M1",
        ],
        ["Find $y$", "$y=10-6=4$.", "A1"],
      ],
    }),
    bq({
      key: "kcmath-a-sim-22",
      difficulty: "advanced",
      prompt: "Solve $3x-y=7$ and $x+y=9$.",
      answer: text(["x=4, y=5", "x = 4 and y = 5"]),
      finalAnswer: "$x=4$, $y=5$",
      steps: [
        [
          "Solve",
          "From the second equation $y=9-x$; substitute: $3x-(9-x)=7$, so $4x=16$, $x=4$.",
          "M1",
        ],
        ["Find $y$", "$y=9-4=5$.", "A1"],
      ],
    }),
  ],
});

const inequalities = makeConcept({
  slug: "linear-inequalities",
  title: "Linear inequalities",
  summary:
    "Solve simple linear inequalities, including those with negative coefficients, and interpret solutions on a number line.",
  lesson: {
    objectives: [
      "Solve inequalities of the form $ax+b<c$",
      "Solve inequalities involving brackets",
      "Understand that multiplying or dividing by a negative reverses the sign",
      "Write inequalities from word statements and find integer solutions",
    ],
    explanation: [
      "An inequality compares two quantities using $<$, $>$, $\\leq$ or $\\geq$. It is solved like an equation — using inverse operations on both sides — but the answer is a range of values, not a single value. For $3x+2 \\leq 14$, subtract $2$ then divide by $3$ to get $x \\leq 4$.",
      "The crucial difference from equations is the sign rule: when you multiply or divide both sides by a negative number, reverse the inequality sign. For $-2x < 8$, dividing by $-2$ gives $x > -4$, not $x < -4$.",
      "Inequalities describe limits in real life: 'at most', 'at least', 'no more than', 'fewer than'. For example, 'a number is at most 15' is $x \\leq 15$. Solutions can be shown on a number line: an open circle for strict inequalities ($<$, $>$) and a filled circle for $\\leq$ and $\\geq$.",
    ],
    keyFacts: [
      {
        title: "Inequality signs",
        statement:
          "$x<a$ means $x$ is less than $a$; $x \\leq a$ means less than or equal.",
      },
      {
        title: "Negative rule",
        statement:
          "Multiplying or dividing both sides by a negative reverses the inequality sign.",
      },
      {
        title: "Number line",
        statement:
          "Open circle for $<$ or $>$; filled circle for $\\leq$ or $\\geq$.",
      },
    ],
    workedExample: {
      problem: "Solve $4x - 7 \\leq 9$.",
      steps: [
        "Add $7$ to both sides: $4x \\leq 16$.",
        "Divide both sides by $4$: $x \\leq 4$.",
      ],
      answer: "$x \\leq 4$",
    },
    commonMistakes: [
      "Forgetting to reverse the sign when dividing by a negative",
      "Writing $x > 4$ instead of $x \\geq 4$ when the sign includes equality",
      "Giving one answer instead of a range of values",
    ],
    realLifeLink:
      "Inequalities describe budgets, speed limits, age limits and 'at least' requirements in savings and exams.",
  },
  principles: [
    {
      kind: "law",
      title: "Reversing the sign",
      statement:
        "Multiplying or dividing an inequality by a negative number reverses the direction of the inequality.",
    },
    {
      kind: "convention",
      title: "Inequality symbols",
      statement:
        "$\\leq$ includes the boundary; $<$ does not. Same for $\\geq$ and $>$.",
    },
  ],
  questions: [
    q1(
      "kcmath-a-neq-01",
      "foundation",
      "Solve $x+3 > 7$.",
      text(["$x>4$", "x>4"]),
      "$x > 4$",
      ["Subtract $3$ from both sides: $x > 4$."],
    ),
    q1(
      "kcmath-a-neq-02",
      "foundation",
      "Solve $2x < 10$.",
      text(["$x<5$", "x<5"]),
      "$x < 5$",
      ["Divide both sides by $2$: $x < 5$."],
    ),
    q1(
      "kcmath-a-neq-03",
      "foundation",
      "Solve $x-5 \\geq 3$.",
      text(["$x\\geq8$", "x≥8", "x >= 8"]),
      "$x \\geq 8$",
      ["Add $5$ to both sides: $x \\geq 8$."],
    ),
    q1(
      "kcmath-a-neq-04",
      "foundation",
      "Solve $3x+2 \\leq 14$.",
      text(["$x\\leq4$", "x≤4", "x <= 4"]),
      "$x \\leq 4$",
      ["Subtract $2$: $3x \\leq 12$; divide by $3$: $x \\leq 4$."],
    ),
    q1(
      "kcmath-a-neq-05",
      "foundation",
      "Solve $\\frac{x}{2} > 3$.",
      text(["$x>6$", "x>6"]),
      "$x > 6$",
      ["Multiply both sides by $2$: $x > 6$."],
    ),
    q1(
      "kcmath-a-neq-06",
      "foundation",
      "The solution of $x < 4$ is shown on a number line. What kind of circle is used at $4$?",
      mcq(["Open circle", "Filled circle", "Square", "Triangle"], 0),
      "Open circle",
      [
        "Strict inequalities use an open circle because $4$ itself is not included.",
      ],
    ),
    q1(
      "kcmath-a-neq-07",
      "foundation",
      "Solve $5x-3 > 12$.",
      text(["$x>3$", "x>3"]),
      "$x > 3$",
      ["Add $3$: $5x > 15$; divide by $5$: $x > 3$."],
    ),
    q1(
      "kcmath-a-neq-08",
      "foundation",
      "Solve $2(x+1) \\geq 10$.",
      text(["$x\\geq4$", "x≥4", "x >= 4"]),
      "$x \\geq 4$",
      [
        "Expand: $2x+2 \\geq 10$; subtract $2$: $2x \\geq 8$; divide by $2$: $x \\geq 4$.",
      ],
    ),
    q1(
      "kcmath-a-neq-09",
      "standard",
      "Solve $4x-7 \\leq 9$.",
      text(["$x\\leq4$", "x≤4", "x <= 4"]),
      "$x \\leq 4$",
      ["Add $7$: $4x \\leq 16$; divide by $4$: $x \\leq 4$."],
    ),
    q1(
      "kcmath-a-neq-10",
      "standard",
      "Solve $-3x+6 > 9$.",
      text(["$x<-1$", "x<-1"]),
      "$x < -1$",
      ["Subtract $6$: $-3x > 3$; divide by $-3$ and reverse: $x < -1$."],
    ),
    q1(
      "kcmath-a-neq-11",
      "standard",
      "Solve $\\frac{x+2}{3} < 4$.",
      text(["$x<10$", "x<10"]),
      "$x < 10$",
      ["Multiply by $3$: $x+2 < 12$; subtract $2$: $x < 10$."],
    ),
    q1(
      "kcmath-a-neq-12",
      "standard",
      "Solve $7-2x \\leq 1$.",
      text(["$x\\geq3$", "x≥3", "x >= 3"]),
      "$x \\geq 3$",
      [
        "Subtract $7$: $-2x \\leq -6$; divide by $-2$ and reverse: $x \\geq 3$.",
      ],
    ),
    q1(
      "kcmath-a-neq-13",
      "standard",
      "Write an inequality for 'a number is at most 15'.",
      text(["$x\\leq15$", "x≤15", "x <= 15"]),
      "$x \\leq 15$",
      ["'At most' means less than or equal to."],
    ),
    q1(
      "kcmath-a-neq-14",
      "standard",
      "Solve $3x > 2x+5$.",
      text(["$x>5$", "x>5"]),
      "$x > 5$",
      ["Subtract $2x$: $x > 5$."],
    ),
    bq({
      key: "kcmath-a-neq-15",
      difficulty: "standard",
      prompt:
        "Aisha needs at least KSh 500 for a school trip. She has KSh 120 and saves KSh 40 per week. After how many weeks will she have enough?",
      answer: num(10, "weeks"),
      finalAnswer: "$10$ weeks",
      steps: [
        ["Form the inequality", "$120 + 40w \\geq 500$.", "M1"],
        [
          "Solve",
          "$40w \\geq 380$, so $w \\geq 9.5$; she needs $10$ whole weeks.",
          "A1",
        ],
      ],
      notes: ["Since weeks must be whole numbers, round up to 10."],
    }),
    q1(
      "kcmath-a-neq-16",
      "advanced",
      "Solve $5(x-2) < 3x+4$.",
      text(["$x<7$", "x<7"]),
      "$x < 7$",
      [
        "Expand: $5x-10 < 3x+4$; subtract $3x$: $2x-10 < 4$; add $10$: $2x < 14$, so $x < 7$.",
      ],
    ),
    q1(
      "kcmath-a-neq-17",
      "advanced",
      "Solve $-4x \\geq 12$.",
      text(["$x\\leq-3$", "x≤-3", "x <= -3"]),
      "$x \\leq -3$",
      ["Divide by $-4$ and reverse the sign: $x \\leq -3$."],
    ),
    bq({
      key: "kcmath-a-neq-18",
      difficulty: "advanced",
      prompt: "Find the largest integer that satisfies $2x+1 \\leq 9$.",
      answer: num(4),
      finalAnswer: "$4$",
      steps: [
        ["Solve the inequality", "$2x \\leq 8$, so $x \\leq 4$.", "M1"],
        [
          "Choose the largest integer",
          "The largest integer not exceeding $4$ is $4$.",
          "A1",
        ],
      ],
    }),
    q1(
      "kcmath-a-neq-19",
      "advanced",
      "Solve $\\frac{x}{3} - 2 > 1$.",
      text(["$x>9$", "x>9"]),
      "$x > 9$",
      ["Add $2$: $\\frac{x}{3} > 3$; multiply by $3$: $x > 9$."],
    ),
    bq({
      key: "kcmath-a-neq-20",
      difficulty: "advanced",
      prompt:
        "A taxi charges KSh 50 flagfall plus KSh 10 per kilometre. Find the greatest distance that can be travelled on a budget of KSh 200.",
      answer: num(15, "km"),
      finalAnswer: "$15$ km",
      steps: [
        ["Form the inequality", "$50 + 10d \\leq 200$.", "M1"],
        ["Solve", "$10d \\leq 150$, so $d \\leq 15$ km.", "A1"],
      ],
    }),
    q1(
      "kcmath-a-neq-21",
      "advanced",
      "Solve $3(2x-1) \\geq x+12$.",
      text(["$x\\geq3$", "x≥3", "x >= 3"]),
      "$x \\geq 3$",
      [
        "Expand: $6x-3 \\geq x+12$; subtract $x$: $5x-3 \\geq 12$; add $3$: $5x \\geq 15$, so $x \\geq 3$.",
      ],
    ),
    q1(
      "kcmath-a-neq-22",
      "advanced",
      "Solve $-2(x-3) > 8$.",
      text(["$x<-1$", "x<-1"]),
      "$x < -1$",
      [
        "Expand: $-2x+6 > 8$; subtract $6$: $-2x > 2$; divide by $-2$ and reverse: $x < -1$.",
      ],
    ),
  ],
});

export const kcseMathF1ExpandA: StrandSeed[] = [
  {
    slug: "number-work",
    title: "Number Work",
    subStrands: [
      {
        slug: "indices-sequences-and-estimation",
        title: "Indices, sequences and estimation",
        description:
          "Powers and roots, number sequences, and rounding and estimation.",
        concepts: [indicesRoots, sequences, rounding],
      },
    ],
  },
  {
    slug: "algebra-work",
    title: "Algebra Work",
    subStrands: [
      {
        slug: "formulae",
        title: "Formulae",
        description: "Substituting into formulae and changing the subject.",
        concepts: [formulae],
      },
      {
        slug: "equations-and-inequalities",
        title: "Equations and inequalities",
        description: "Simultaneous linear equations and linear inequalities.",
        concepts: [simultaneous, inequalities],
      },
    ],
  },
];
