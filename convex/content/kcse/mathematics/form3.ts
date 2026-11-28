import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseMathF3ExpandA } from "./form3_expand_a.ts";
import { kcseMathF3ExpandB } from "./form3_expand_b.ts";

/* KCSE Form 3 Mathematics — old 8-4-4 syllabus.
 * Covers: logarithms, simultaneous equations, linear inequalities,
 * variations, sequences and series, trigonometry, and coordinate
 * geometry. */

/* ------------------------------------------------------------------ */
/* Number: logarithms                                                   */
/* ------------------------------------------------------------------ */

const logarithms = makeConcept({
  slug: "logarithms",
  title: "Logarithms",
  summary:
    "Use logarithms as inverse operations to indices, apply the laws of logarithms, and solve equations involving them.",
  lesson: {
    objectives: [
      "Define a logarithm as the inverse of an index",
      "Apply the laws of logarithms",
      "Solve equations using logarithms",
    ],
    explanation: [
      "A logarithm answers the question 'to what power?' If 2^3 = 8, then log₂8 = 3. In general, if a^x = N then log_a N = x. Logarithms to base 10 (log) and base e (ln) are the most common; on calculators use the log and ln keys.",
      "The laws of logarithms mirror the laws of indices: log(M × N) = log M + log N; log(M ÷ N) = log M − log N; log(M^n) = n log M; and log_a a = 1, log_a 1 = 0. These laws let you expand or condense logarithmic expressions.",
      "To solve equations like 3^x = 81, take logarithms of both sides: x log 3 = log 81, so x = log 81 / log 3 = 4. The same technique solves equations where the unknown is in the exponent.",
    ],
    keyFacts: [
      {
        title: "Definition",
        statement: "If a^x = N then log_a N = x (a > 0, a ≠ 1, N > 0).",
      },
      {
        title: "Product law",
        statement: "log(M × N) = log M + log N.",
      },
      {
        title: "Quotient law",
        statement: "log(M ÷ N) = log M − log N.",
      },
      {
        title: "Power law",
        statement: "log(M^n) = n log M.",
      },
      {
        title: "Special values",
        statement: "log_a a = 1; log_a 1 = 0.",
      },
    ],
    workedExample: {
      problem: "Solve 5^x = 125.",
      steps: [
        "Take logs: x log 5 = log 125.",
        "x = log 125 / log 5 = 3 (since 125 = 5^3).",
      ],
      answer: "x = 3.",
    },
    commonMistakes: [
      "Writing log(M + N) = log M + log N — the product law is for multiplication",
      "Forgetting that log of a number < 1 (base > 1) is negative",
      "Using log(M^n) = (log M)^n instead of n log M",
    ],
    realLifeLink:
      "Logarithms model exponential growth — population, compound interest, radioactive decay and the Richter scale all use them.",
  },
  principles: [
    {
      kind: "definition",
      title: "Logarithm",
      statement:
        "log_a N = x means a^x = N — the power to which the base must be raised to give N.",
    },
    {
      kind: "formula",
      title: "Laws of logarithms",
      statement:
        "log(MN) = log M + log N; log(M/N) = log M − log N; log(M^n) = n log M.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-log-01",
      difficulty: "foundation",
      prompt: "Evaluate log₂ 32.",
      answer: { type: "numeric", value: 5 },
      finalAnswer: "5.",
      steps: [
        s("2^x = 32 → x = 5 because 2^5 = 32.", "Definition of log.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-log-02",
      difficulty: "foundation",
      prompt: "Evaluate log₁₀ 1000.",
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3.",
      steps: [s("10^x = 1000 → x = 3.", "10^3 = 1000.", "B1")],
    }),
    vq({
      key: "kcse-f3-math-log-03",
      difficulty: "standard",
      prompt: "Expand log(8x²) into a sum of logarithms (base 10).",
      answer: {
        type: "text",
        accepted: [
          "log 8 + 2 log x",
          "log8 + log x^2",
          "log 8 + log x + log x",
        ],
      },
      finalAnswer: "log 8 + 2 log x.",
      steps: [
        s("log(8x²) = log 8 + log(x²).", "Product law.", "M1"),
        s(
          "log(x²) = 2 log x, so result = log 8 + 2 log x.",
          "Power law.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-math-log-04",
      difficulty: "standard",
      prompt: "Condense: 2 log x + log y into a single logarithm.",
      answer: {
        type: "text",
        accepted: ["log(x²y)", "log x^2 y", "log(x^2 y)"],
      },
      finalAnswer: "log(x²y).",
      steps: [
        s("2 log x = log(x²).", "Power law in reverse.", "M1"),
        s("log(x²) + log y = log(x²y).", "Product law.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-log-05",
      difficulty: "advanced",
      prompt: "Solve for x: 3^x = 81.",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "x = 4.",
      steps: [
        s("Take logs: x log 3 = log 81.", "Apply log to both sides.", "M1"),
        s("x = log 81 / log 3 = 4 (since 81 = 3^4).", "Solve for x.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-log-06",
      difficulty: "advanced",
      prompt: "Given log 2 = 0.3010 and log 3 = 0.4771, find log 12.",
      answer: {
        type: "text",
        accepted: ["1.0791", "1.08", "1.079", "log12 = 1.0791"],
      },
      finalAnswer: "log 12 = 1.0791 (4dp).",
      steps: [
        s(
          "12 = 4 × 3 = 2² × 3, so log 12 = 2 log 2 + log 3.",
          "Factorise 12.",
          "M1",
        ),
        s(
          "= 2(0.3010) + 0.4771 = 0.6020 + 0.4771 = 1.0791.",
          "Apply the laws of logarithms.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Algebra: simultaneous equations and inequalities                     */
/* ------------------------------------------------------------------ */

const simultaneousAndInequalities = makeConcept({
  slug: "simultaneous-equations-and-inequalities",
  title: "Simultaneous equations and inequalities",
  summary:
    "Solve pairs of linear equations in two variables and represent and solve linear inequalities.",
  lesson: {
    objectives: [
      "Solve simultaneous linear equations by substitution and elimination",
      "Solve linear inequalities and represent solutions on a number line",
      "Solve a pair of equations where one is linear and one is quadratic (basic)",
    ],
    explanation: [
      "Simultaneous equations are solved when two equations share the same unknowns. Elimination adds or subtracts equations to cancel one variable; substitution replaces one variable with an expression from the other equation. The solution is the (x, y) pair satisfying both.",
      "Inequalities use <, >, ≤, ≥ instead of =. They are solved like equations, except: when multiplying or dividing by a negative number, the inequality sign reverses. Solutions are ranges of values, often shown on a number line.",
      "For a linear-quadratic pair, substitute the linear expression into the quadratic to get a quadratic in one variable, then solve by factorisation.",
    ],
    keyFacts: [
      {
        title: "Elimination",
        statement:
          "Add/subtract equations to cancel one variable, then solve the other.",
      },
      {
        title: "Substitution",
        statement:
          "Isolate one variable and substitute into the other equation.",
      },
      {
        title: "Inequality sign rule",
        statement: "Multiplying/dividing by a negative reverses the sign.",
      },
      {
        title: "Solution set",
        statement: "Inequalities have infinitely many solutions — a range.",
      },
    ],
    workedExample: {
      problem: "Solve: x + y = 7 and x − y = 1.",
      steps: [
        "Add the equations: 2x = 8 → x = 4.",
        "Substitute: 4 + y = 7 → y = 3.",
      ],
      answer: "x = 4, y = 3.",
    },
    commonMistakes: [
      "Forgetting to reverse the inequality sign when multiplying by a negative",
      "Adding equations without making coefficients equal first",
      "Giving only one value for an inequality solution",
    ],
    realLifeLink:
      "Simultaneous equations model two constraints at once — e.g. budget and quantity in shopping problems.",
  },
  principles: [
    {
      kind: "convention",
      title: "Negative multiplier rule",
      statement:
        "When solving inequalities, multiplying or dividing by a negative reverses the inequality sign.",
    },
    {
      kind: "principle",
      title: "Unique solution",
      statement:
        "A pair of linear equations in two variables has one solution (the intersection point).",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-simul-01",
      difficulty: "foundation",
      prompt: "Solve: x + y = 10 and x − y = 4.",
      answer: {
        type: "text",
        accepted: ["x = 7, y = 3", "(7, 3)", "x=7 y=3"],
      },
      finalAnswer: "x = 7, y = 3.",
      steps: [
        s("Add: 2x = 14 → x = 7.", "Elimination.", "M1"),
        s("7 + y = 10 → y = 3.", "Back-substitute.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-simul-02",
      difficulty: "foundation",
      prompt: "Solve the inequality: 2x − 3 < 7.",
      answer: {
        type: "text",
        accepted: ["x < 5", "x<5", "x is less than 5"],
      },
      finalAnswer: "x < 5.",
      steps: [
        s(
          "2x < 10 → x < 5 (positive multiplier, sign unchanged).",
          "Solve like an equation.",
          "M1",
        ),
        s("Solution: all x less than 5.", "State the set.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-simul-03",
      difficulty: "standard",
      prompt: "Solve: 2x + y = 8 and x − y = 1.",
      answer: {
        type: "text",
        accepted: ["x = 3, y = 2", "(3, 2)", "x=3 y=2"],
      },
      finalAnswer: "x = 3, y = 2.",
      steps: [
        s("Add equations: 3x = 9 → x = 3.", "Eliminate y.", "M1"),
        s("3 − y = 1 → y = 2.", "Back-substitute.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-simul-04",
      difficulty: "standard",
      prompt: "Solve: −3x > 12.",
      answer: {
        type: "text",
        accepted: ["x < −4", "x<-4", "x is less than -4"],
      },
      finalAnswer: "x < −4 (sign reversed).",
      steps: [
        s(
          "Divide by −3 (negative) → reverse the sign: x < −4.",
          "Negative divisor reverses inequality.",
          "M1",
        ),
        s("Solution: x < −4.", "State the set.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-simul-05",
      difficulty: "advanced",
      prompt:
        "Solve the simultaneous equations: y = 2x + 1 and y = x² − 2x + 5.",
      answer: {
        type: "text",
        accepted: ["x = 2, y = 5 or x = 2, y = 5; (2,5)", "(2, 5)"],
      },
      finalAnswer: "x = 2, y = 5.",
      steps: [
        s(
          "Equate: 2x + 1 = x² − 2x + 5 → x² − 4x + 4 = 0.",
          "Substitute linear into quadratic.",
          "M1",
        ),
        s(
          "(x − 2)² = 0 → x = 2; y = 2(2) + 1 = 5.",
          "Solve and back-substitute.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Variations                                                           */
/* ------------------------------------------------------------------ */

const variations = makeConcept({
  slug: "variations",
  title: "Variations",
  summary:
    "Identify and use direct, inverse, joint and partial variation, including forming the variation equation.",
  lesson: {
    objectives: [
      "Identify direct, inverse, joint and partial variation",
      "Form and use the variation equation",
      "Find the constant of variation and solve problems",
    ],
    explanation: [
      "In direct variation, y is proportional to x: y = kx. As x doubles, y doubles. Example: cost varies directly with quantity bought.",
      "In inverse variation, y is inversely proportional to x: y = k/x (or xy = k). As x doubles, y halves. Example: time to complete a job varies inversely with number of workers.",
      "Joint variation involves more than one variable: z = kxy (z varies jointly with x and y). Partial variation combines terms: y = kx + c or z = kx + my. The constant k is found by substituting known values.",
    ],
    keyFacts: [
      {
        title: "Direct",
        statement: "y = kx — both change in the same proportion.",
      },
      {
        title: "Inverse",
        statement: "xy = k (y = k/x) — one increases as the other decreases.",
      },
      {
        title: "Joint",
        statement: "z = kxy — proportional to the product of variables.",
      },
      {
        title: "Constant k",
        statement:
          "Find k by substituting one known set of values into the equation.",
      },
    ],
    workedExample: {
      problem: "y varies directly as x. When x = 4, y = 10. Find y when x = 7.",
      steps: [
        "y = kx → 10 = k(4) → k = 2.5.",
        "When x = 7: y = 2.5 × 7 = 17.5.",
      ],
      answer: "y = 17.5.",
    },
    commonMistakes: [
      "Writing y = k/x for direct variation",
      "Forgetting to find k before using the equation",
      "Assuming joint variation is the same as two separate direct variations",
    ],
    realLifeLink:
      "Direct variation models price vs quantity; inverse variation models workers vs time; both appear constantly in business and science.",
  },
  principles: [
    {
      kind: "formula",
      title: "Variation equations",
      statement:
        "Direct: y = kx. Inverse: y = k/x. Joint: z = kxy. Partial: y = kx + c.",
    },
    {
      kind: "principle",
      title: "Constant of variation",
      statement:
        "k is fixed for a given relationship — solve for it first, then apply.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-var-01",
      difficulty: "foundation",
      prompt: "y varies directly as x. If x = 3 gives y = 12, find k.",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "k = 4.",
      steps: [s("y = kx → 12 = k(3) → k = 4.", "Substitute and solve.", "B1")],
    }),
    vq({
      key: "kcse-f3-math-var-02",
      difficulty: "foundation",
      prompt: "p varies inversely as q. When q = 5, p = 8. Find p when q = 10.",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "p = 4.",
      steps: [
        s("pq = k → 5 × 8 = 40 → k = 40.", "Find constant.", "M1"),
        s("p = 40/10 = 4.", "Apply inverse relation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-var-03",
      difficulty: "standard",
      prompt:
        "The cost C of a journey varies directly as distance d. A 60 km trip costs KSh 900. Find the cost of a 85 km trip.",
      answer: { type: "numeric", value: 1275, unit: "KSh" },
      finalAnswer: "KSh 1,275.",
      steps: [
        s("C = kd → 900 = k(60) → k = 15.", "Find cost per km.", "M1"),
        s("C = 15 × 85 = KSh 1,275.", "Calculate new cost.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-var-04",
      difficulty: "standard",
      prompt:
        "z varies jointly as x and y. When x = 2 and y = 3, z = 24. Find z when x = 4 and y = 5.",
      answer: { type: "numeric", value: 80 },
      finalAnswer: "z = 80.",
      steps: [
        s("z = kxy → 24 = k(2)(3) → k = 4.", "Find k.", "M1"),
        s("z = 4 × 4 × 5 = 80.", "Apply joint variation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-var-05",
      difficulty: "advanced",
      prompt:
        "A varies partly directly as B and partly inversely as C: A = pB + q/C. When B = 2, C = 4, A = 10; when B = 3, C = 2, A = 15. Find p and q.",
      answer: {
        type: "text",
        accepted: ["p = 4, q = 8", "p=4 q=8", "4 and 8"],
      },
      finalAnswer: "p = 4, q = 8.",
      steps: [
        s(
          "Substitute: 10 = 2p + q/4 and 15 = 3p + q/2.",
          "Set up two equations.",
          "M1",
        ),
        s("Solve simultaneously: p = 4, q = 8.", "Eliminate and solve.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Sequences and series                                                 */
/* ------------------------------------------------------------------ */

const sequencesAndSeries = makeConcept({
  slug: "sequences-and-series",
  title: "Sequences and series",
  summary:
    "Identify arithmetic and geometric progressions, find the nth term and sum of terms, and solve related problems.",
  lesson: {
    objectives: [
      "Identify arithmetic and geometric progressions",
      "Find the nth term and sum of an arithmetic progression",
      "Find the nth term and sum of a geometric progression",
    ],
    explanation: [
      "A sequence is an ordered list of numbers. An arithmetic progression (AP) has a constant difference d between consecutive terms: nth term = a + (n−1)d, and sum of n terms Sₙ = n/2[2a + (n−1)d] or n/2(a + l).",
      "A geometric progression (GP) has a constant ratio r between consecutive terms: nth term = ar^(n−1), and sum of n terms Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1.",
      "To identify the type, check whether consecutive terms have a common difference (AP) or a common ratio (GP). The sum formulae let you add many terms quickly without listing them all.",
    ],
    keyFacts: [
      {
        title: "AP nth term",
        statement: "Tₙ = a + (n−1)d.",
      },
      {
        title: "AP sum",
        statement: "Sₙ = n/2[2a + (n−1)d] = n/2(a + l).",
      },
      {
        title: "GP nth term",
        statement: "Tₙ = ar^(n−1).",
      },
      {
        title: "GP sum",
        statement: "Sₙ = a(rⁿ − 1)/(r − 1), r ≠ 1.",
      },
      {
        title: "Infinite GP",
        statement: "Sum to infinity S∞ = a/(1−r) when |r| < 1.",
      },
    ],
    workedExample: {
      problem:
        "Find the 10th term and sum of the first 10 terms of 3, 7, 11, 15, ...",
      steps: [
        "Common difference d = 4, first term a = 3.",
        "T₁₀ = 3 + 9(4) = 39; S₁₀ = 10/2[2(3) + 9(4)] = 5(42) = 210.",
      ],
      answer: "T₁₀ = 39; S₁₀ = 210.",
    },
    commonMistakes: [
      "Using (n+1) instead of (n−1) in the nth term formula",
      "Dividing by (r − 1) when r = 1",
      "Forgetting that infinite GP only converges when |r| < 1",
    ],
    realLifeLink:
      "Compound interest, depreciation and population growth are geometric sequences; savings plans and depreciation use these formulae.",
  },
  principles: [
    {
      kind: "formula",
      title: "AP formulae",
      statement: "Tₙ = a + (n−1)d; Sₙ = n/2[2a + (n−1)d].",
    },
    {
      kind: "formula",
      title: "GP formulae",
      statement:
        "Tₙ = ar^(n−1); Sₙ = a(rⁿ − 1)/(r − 1); S∞ = a/(1−r) if |r|<1.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-seq-01",
      difficulty: "foundation",
      prompt:
        "Is 5, 8, 11, 14 an AP or GP? State the common difference or ratio.",
      answer: {
        type: "text",
        accepted: [
          "AP, d = 3",
          "arithmetic progression, common difference 3",
          "AP d=3",
        ],
      },
      finalAnswer: "AP with common difference d = 3.",
      steps: [
        s(
          "Differences are all 3 — constant difference means AP.",
          "Identify by common difference.",
          "B1",
        ),
      ],
    }),
    vq({
      key: "kcse-f3-math-seq-02",
      difficulty: "foundation",
      prompt: "Find the 6th term of the AP: 4, 9, 14, 19, ...",
      answer: { type: "numeric", value: 29 },
      finalAnswer: "29.",
      steps: [
        s("a = 4, d = 5; T₆ = 4 + 5(5) = 29.", "Apply nth term formula.", "M1"),
        s("T₆ = 29.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-seq-03",
      difficulty: "standard",
      prompt: "Find the sum of the first 20 terms of the AP: 7, 12, 17, ...",
      answer: { type: "numeric", value: 1090 },
      finalAnswer: "S₂₀ = 1090.",
      steps: [
        s(
          "a = 7, d = 5; S₂₀ = 20/2[2(7) + 19(5)] = 10(14 + 95).",
          "Apply sum formula.",
          "M1",
        ),
        s("S₂₀ = 10 × 109 = 1090.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-seq-04",
      difficulty: "standard",
      prompt: "Find the 5th term of the GP: 3, 6, 12, 24, ...",
      answer: { type: "numeric", value: 48 },
      finalAnswer: "48.",
      steps: [
        s("r = 2, a = 3; T₅ = 3 × 2⁴ = 48.", "Apply GP nth term.", "M1"),
        s("T₅ = 48.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-seq-05",
      difficulty: "advanced",
      prompt:
        "A GP has first term 2 and common ratio 1/2. Find the sum to infinity.",
      answer: { type: "numeric", value: 4 },
      finalAnswer: "S∞ = 4.",
      steps: [
        s("S∞ = a/(1−r) = 2/(1 − 1/2) = 2/(1/2).", "Apply infinite sum.", "M1"),
        s("S∞ = 4 (since |r| = 0.5 < 1).", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Trigonometry                                                         */
/* ------------------------------------------------------------------ */

const trigonometry = makeConcept({
  slug: "trigonometry",
  title: "Trigonometry",
  summary:
    "Use sine, cosine and tangent ratios to find missing sides and angles in right-angled triangles, including heights and distances.",
  lesson: {
    objectives: [
      "Define sine, cosine and tangent in terms of a right-angled triangle",
      "Use the ratios to find missing sides and angles",
      "Solve problems involving heights and distances",
    ],
    explanation: [
      "For a right-angled triangle, label the sides relative to an acute angle θ: opposite (across from θ), adjacent (next to θ), and hypotenuse (opposite the right angle). Then sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.",
      "To find a side, set up the ratio equation and solve for the unknown. To find an angle, use the inverse functions on a calculator: θ = sin⁻¹(opposite/hypotenuse), etc.",
      "For heights and distances, draw the triangle from the description — the angle of elevation is measured upward from the horizontal, the angle of depression downward. Two observations from different points often create two triangles sharing a height.",
    ],
    keyFacts: [
      {
        title: "SOH CAH TOA",
        statement:
          "sin = O/H, cos = A/H, tan = O/A (opposite, adjacent, hypotenuse).",
      },
      {
        title: "Special angles",
        statement: "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2.",
      },
      {
        title: "Angle of elevation",
        statement: "Angle measured upward from the horizontal.",
      },
      {
        title: "Angle of depression",
        statement: "Angle measured downward from the horizontal.",
      },
    ],
    workedExample: {
      problem:
        "A ladder 5 m long leans against a wall, making 60° with the ground. How high does it reach?",
      steps: [
        "Height is opposite the 60° angle; hypotenuse = 5 m.",
        "sin 60° = h/5 → h = 5 sin 60° = 5(√3/2) ≈ 4.33 m.",
      ],
      answer: "h ≈ 4.33 m.",
    },
    commonMistakes: [
      "Mixing up opposite and adjacent sides",
      "Using degrees when the calculator is in radians (or vice versa)",
      "Forgetting the hypotenuse is always opposite the right angle",
    ],
    realLifeLink:
      "Surveyors measure heights and distances with trigonometry; architects use it for roof angles and ramps.",
  },
  principles: [
    {
      kind: "formula",
      title: "Trigonometric ratios",
      statement: "sin θ = O/H; cos θ = A/H; tan θ = O/A.",
    },
    {
      kind: "convention",
      title: "SOH CAH TOA",
      statement:
        "Mnemonic for sine=opposite/hypotenuse, cosine=adjacent/hypotenuse, tangent=opposite/adjacent.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-trig-01",
      difficulty: "foundation",
      prompt: "In a right-angled triangle, sin θ equals:",
      answer: {
        type: "mcq",
        options: [
          "adjacent/hypotenuse",
          "opposite/hypotenuse",
          "opposite/adjacent",
          "adjacent/opposite",
        ],
        correctIndex: 1,
      },
      finalAnswer: "opposite/hypotenuse.",
      steps: [
        s("SOH: sine = opposite over hypotenuse.", "Recall the ratio.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-trig-02",
      difficulty: "foundation",
      prompt: "Find the value of sin 30°.",
      answer: { type: "text", accepted: ["0.5", "1/2", "0.50"] },
      finalAnswer: "sin 30° = 0.5 (= 1/2).",
      steps: [s("sin 30° = 1/2 = 0.5.", "Special angle value.", "B1")],
    }),
    vq({
      key: "kcse-f3-math-trig-03",
      difficulty: "standard",
      prompt:
        "A right-angled triangle has opposite side 3 cm and hypotenuse 5 cm relative to angle θ. Find θ.",
      answer: { type: "numeric", value: 36.87, unit: "°", tolerance: 0.1 },
      finalAnswer: "θ ≈ 36.87°.",
      steps: [
        s("sin θ = 3/5 = 0.6 → θ = sin⁻¹(0.6).", "Set up ratio.", "M1"),
        s("θ ≈ 36.87°.", "Inverse sine.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-trig-04",
      difficulty: "standard",
      prompt:
        "A flagpole casts a shadow 12 m long when the sun's angle of elevation is 50°. Find the height of the flagpole.",
      answer: { type: "numeric", value: 14.3, unit: "m", tolerance: 0.2 },
      finalAnswer: "h ≈ 14.3 m.",
      steps: [
        s(
          "Height is opposite, shadow (12 m) is adjacent: tan 50° = h/12.",
          "Set up the ratio.",
          "M1",
        ),
        s("h = 12 tan 50° ≈ 14.3 m.", "Solve for h.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-trig-05",
      difficulty: "advanced",
      prompt:
        "From a point 40 m from the base of a tower, the angle of elevation to the top is 35°. Calculate the height of the tower.",
      answer: { type: "numeric", value: 28.0, unit: "m", tolerance: 0.3 },
      finalAnswer: "h ≈ 28.0 m.",
      steps: [
        s(
          "tan 35° = h/40 → h = 40 tan 35°.",
          "Angle of elevation, opposite/adjacent.",
          "M1",
        ),
        s("h = 40 × 0.7002 ≈ 28.0 m.", "Evaluate.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Coordinate geometry                                                  */
/* ------------------------------------------------------------------ */

const coordinateGeometry = makeConcept({
  slug: "co-ordinate-geometry",
  title: "Coordinate geometry",
  summary:
    "Find distances, midpoints and gradients between points, determine equations of lines, and test for parallel and perpendicular lines.",
  lesson: {
    objectives: [
      "Calculate distance and midpoint between two points",
      "Find the gradient of a line",
      "Determine equations of lines and test parallel/perpendicular",
    ],
    explanation: [
      "The distance between A(x₁, y₁) and B(x₂, y₂) is √[(x₂−x₁)² + (y₂−y₁)²] — this is Pythagoras applied to coordinate differences. The midpoint is [(x₁+x₂)/2, (y₁+y₂)/2].",
      "The gradient (slope) of a line is m = (y₂−y₁)/(x₂−x₁). A positive gradient rises left-to-right; negative falls; zero is horizontal; undefined is vertical.",
      "The equation of a line can be written y = mx + c (gradient-intercept form) or y − y₁ = m(x − x₁) (point-gradient form). Two lines are parallel if their gradients are equal; perpendicular if m₁ × m₂ = −1.",
    ],
    keyFacts: [
      {
        title: "Distance",
        statement: "d = √[(x₂−x₁)² + (y₂−y₁)²].",
      },
      {
        title: "Midpoint",
        statement: "M = [(x₁+x₂)/2, (y₁+y₂)/2].",
      },
      {
        title: "Gradient",
        statement: "m = (y₂−y₁)/(x₂−x₁).",
      },
      {
        title: "Line equation",
        statement: "y = mx + c or y − y₁ = m(x − x₁).",
      },
      {
        title: "Parallel / perpendicular",
        statement: "Parallel: m₁ = m₂. Perpendicular: m₁m₂ = −1.",
      },
    ],
    workedExample: {
      problem:
        "Find the gradient and equation of the line through (2, 3) and (6, 11).",
      steps: ["m = (11−3)/(6−2) = 8/4 = 2.", "y − 3 = 2(x − 2) → y = 2x − 1."],
      answer: "m = 2; y = 2x − 1.",
    },
    commonMistakes: [
      "Reversing the order of subtraction in gradient (consistent order is essential)",
      "Forgetting to square both differences before adding in distance",
      "Thinking perpendicular gradients are equal — they multiply to −1",
    ],
    realLifeLink:
      "GPS and map apps compute distances and routes with these same coordinate formulas.",
  },
  principles: [
    {
      kind: "formula",
      title: "Distance formula",
      statement: "d = √[(x₂−x₁)² + (y₂−y₁)²].",
    },
    {
      kind: "formula",
      title: "Gradient",
      statement: "m = (y₂−y₁)/(x₂−x₁); perpendicular lines satisfy m₁m₂ = −1.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f3-math-coord-01",
      difficulty: "foundation",
      prompt: "Find the distance between (1, 2) and (4, 6).",
      answer: { type: "numeric", value: 5, unit: "units" },
      finalAnswer: "5 units.",
      steps: [
        s(
          "d = √[(4−1)² + (6−2)²] = √[9 + 16] = √25 = 5.",
          "Apply distance formula.",
          "M1",
        ),
        s("d = 5 units.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-coord-02",
      difficulty: "foundation",
      prompt: "Find the midpoint of (2, 4) and (8, 10).",
      answer: {
        type: "text",
        accepted: ["(5, 7)", "(5,7)", "x=5, y=7"],
      },
      finalAnswer: "Midpoint = (5, 7).",
      steps: [
        s("M = [(2+8)/2, (4+10)/2] = [5, 7].", "Apply midpoint formula.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-coord-03",
      difficulty: "standard",
      prompt: "Find the gradient of the line through (1, 3) and (5, 11).",
      answer: { type: "numeric", value: 2 },
      finalAnswer: "m = 2.",
      steps: [
        s("m = (11−3)/(5−1) = 8/4 = 2.", "Apply gradient formula.", "M1"),
        s("m = 2.", "State the gradient.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-coord-04",
      difficulty: "standard",
      prompt:
        "Find the equation of the line passing through (0, 4) with gradient 3.",
      answer: {
        type: "text",
        accepted: ["y = 3x + 4", "y=3x+4", "3x - y + 4 = 0"],
      },
      finalAnswer: "y = 3x + 4.",
      steps: [
        s(
          "y = mx + c with m = 3 and c = 4 (y-intercept).",
          "Identify m and c.",
          "M1",
        ),
        s("y = 3x + 4.", "Write the equation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f3-math-coord-05",
      difficulty: "advanced",
      prompt:
        "Determine whether the lines y = 2x + 1 and y = −½x + 5 are parallel, perpendicular, or neither.",
      answer: {
        type: "text",
        accepted: [
          "perpendicular",
          "they are perpendicular",
          "perpendicular since 2 × (−1/2) = −1",
        ],
      },
      finalAnswer: "Perpendicular (m₁m₂ = 2 × −½ = −1).",
      steps: [
        s("m₁ = 2, m₂ = −1/2.", "Extract gradients.", "M1"),
        s("m₁m₂ = 2(−0.5) = −1 → perpendicular.", "Apply the test.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 3 Mathematics seed, kept separate from CBE grades. */
export const kcseMathematicsForm3: GradeSeed = {
  subject: "kcse-mathematics",
  grade: 3,
  strands: [
    {
      slug: "number",
      title: "Number",
      subStrands: [
        {
          slug: "logarithms",
          title: "Logarithms",
          description:
            "Definition, laws of logarithms and solving exponential equations.",
          concepts: [logarithms],
        },
      ],
    },
    {
      slug: "algebra",
      title: "Algebra",
      subStrands: [
        {
          slug: "simultaneous-equations-and-inequalities",
          title: "Simultaneous equations and inequalities",
          description:
            "Linear pairs, substitution/elimination and linear inequalities.",
          concepts: [simultaneousAndInequalities],
        },
        {
          slug: "variations",
          title: "Variations",
          description: "Direct, inverse, joint and partial variation.",
          concepts: [variations],
        },
        {
          slug: "sequences-and-series",
          title: "Sequences and series",
          description:
            "Arithmetic and geometric progressions, nth term and sums.",
          concepts: [sequencesAndSeries],
        },
      ],
    },
    {
      slug: "geometry-and-trigonometry",
      title: "Geometry and Trigonometry",
      subStrands: [
        {
          slug: "trigonometry",
          title: "Trigonometry",
          description:
            "Sine, cosine and tangent ratios; heights and distances.",
          concepts: [trigonometry],
        },
      ],
    },
    {
      slug: "co-ordinate-geometry",
      title: "Co-ordinate Geometry",
      subStrands: [
        {
          slug: "co-ordinate-geometry",
          title: "Co-ordinate geometry",
          description:
            "Distance, midpoint, gradient, line equations and parallel/perpendicular tests.",
          concepts: [coordinateGeometry],
        },
      ],
    },
    ...kcseMathF3ExpandA,
    ...kcseMathF3ExpandB,
  ],
};
