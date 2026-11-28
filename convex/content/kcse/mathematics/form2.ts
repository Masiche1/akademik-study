import type { GradeSeed } from "../../types.ts";
import { makeConcept, s, vq } from "../../visual/_helpers.ts";
import { kcseMathF2ExpandA } from "./form2_expand_a.ts";
import { kcseMathF2ExpandB } from "./form2_expand_b.ts";

/* KCSE Form 2 Mathematics — old 8-4-4 syllabus.
 * Covers: indices and standard form, algebraic fractions, factorization,
 * quadratic equations, surface area and volume, distance-time and
 * speed-time graphs, the equation of a straight line, and sets. */

/* ------------------------------------------------------------------ */
/* Number                                                              */
/* ------------------------------------------------------------------ */

const indicesStandardForm = makeConcept({
  slug: "indices-and-standard-form",
  title: "Indices and standard form",
  summary:
    "Apply the laws of indices, use negative and zero indices, and express numbers in standard form and compute with them.",
  lesson: {
    objectives: [
      "Apply the laws of indices",
      "Use zero and negative indices",
      "Convert numbers to and from standard form",
      "Add, subtract, multiply and divide numbers in standard form",
    ],
    explanation: [
      "Indices (powers) describe repeated multiplication. The laws: a^m × a^n = a^(m+n); a^m ÷ a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1; and a^(-n) = 1/a^n. For example 2^3 × 2^4 = 2^7 and 5^0 = 1.",
      "Standard form writes a number as a × 10^n where 1 ≤ a < 10 and n is an integer. For example 45,000 = 4.5 × 10^4 and 0.0032 = 3.2 × 10^-3. Large numbers have positive n; small numbers have negative n.",
      "To multiply in standard form, multiply the mantissas and add the powers of 10: (2 × 10^3)(3 × 10^4) = 6 × 10^7. To divide, divide the mantissas and subtract the powers: (8 × 10^5)/(2 × 10^2) = 4 × 10^3. Always give the final answer in standard form (adjust if the mantissa is ≥ 10 or < 1).",
    ],
    keyFacts: [
      {
        title: "Laws of indices",
        statement:
          "a^m × a^n = a^(m+n); a^m ÷ a^n = a^(m-n); (a^m)^n = a^(mn).",
      },
      {
        title: "Zero and negative",
        statement: "a^0 = 1; a^(-n) = 1/a^n.",
      },
      {
        title: "Standard form",
        statement:
          "a × 10^n with 1 ≤ a < 10; large n positive, small n negative.",
      },
    ],
    workedExample: {
      problem:
        "Simplify (3x^2 y)^3 ÷ (9x^4 y^2) and express 0.00056 in standard form.",
      steps: [
        "(3x^2 y)^3 = 27x^6 y^3.",
        "27x^6 y^3 ÷ 9x^4 y^2 = 3x^2 y.",
        "0.00056 = 5.6 × 10^-4.",
      ],
      answer: "3x^2 y and 5.6 × 10^-4.",
    },
    commonMistakes: [
      "Multiplying powers of 10 by adding exponents in division",
      "Writing standard form with a mantissa outside 1 ≤ a < 10",
      "Forgetting that a^0 = 1 for any non-zero a",
    ],
    realLifeLink:
      "Scientists use standard form for astronomical distances and atomic sizes; indices appear in computer science (binary) and population growth.",
  },
  principles: [
    {
      kind: "formula",
      title: "Laws of indices",
      statement:
        "a^m × a^n = a^(m+n); a^m ÷ a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1; a^(-n) = 1/a^n.",
    },
    {
      kind: "convention",
      title: "Standard form",
      statement: "a × 10^n where 1 ≤ a < 10 and n is an integer.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-idx-01",
      difficulty: "foundation",
      prompt: "Simplify 5^3 × 5^2.",
      answer: { type: "text", accepted: ["5^5", "3125", "5^5 = 3125"] },
      finalAnswer: "5^5 (= 3125).",
      steps: [
        s("Add the indices: 3 + 2 = 5.", "Same base — add powers.", "M1"),
        s("5^5 = 3125.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-idx-02",
      difficulty: "foundation",
      prompt: "Evaluate 3^0 + 2^-2.",
      answer: { type: "numeric", value: 1.25 },
      finalAnswer: "1.25.",
      steps: [
        s("3^0 = 1 and 2^-2 = 1/4 = 0.25.", "Zero and negative indices.", "M1"),
        s("1 + 0.25 = 1.25.", "Add.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-idx-03",
      difficulty: "standard",
      prompt:
        "Simplify (2x^3 y^2)^2 ÷ (4x y^4), giving your answer with positive indices only.",
      answer: { type: "text", accepted: ["x^5", "x^5 y^0"] },
      finalAnswer: "x^5.",
      steps: [
        s("(2x^3 y^2)^2 = 4x^6 y^4.", "Apply power to each factor.", "M1"),
        s(
          "4x^6 y^4 ÷ 4x y^4 = x^5 y^0 = x^5.",
          "Divide coefficients and powers.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-math-idx-04",
      difficulty: "standard",
      prompt: "Write 0.00072 in standard form.",
      answer: {
        type: "text",
        accepted: ["7.2 × 10^-4", "7.2e-4", "7.2 x 10^-4"],
      },
      finalAnswer: "7.2 × 10^-4.",
      steps: [
        s(
          "Move the decimal 4 places right to get 7.2.",
          "Place mantissa in 1–10.",
          "M1",
        ),
        s(
          "Small number → negative power: 7.2 × 10^-4.",
          "Assign the exponent.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-math-idx-05",
      difficulty: "advanced",
      prompt:
        "The speed of light is 3 × 10^8 m/s and the distance to the Sun is 1.5 × 10^11 m. Calculate the time light takes to reach Earth, in seconds.",
      answer: { type: "numeric", value: 500, unit: "s" },
      finalAnswer: "500 s (about 8.3 minutes).",
      steps: [
        s(
          "t = d/v = (1.5 × 10^11) / (3 × 10^8).",
          "Time = distance ÷ speed.",
          "M1",
        ),
        s("= 0.5 × 10^3 = 500 s.", "Divide mantissas and powers.", "A1"),
      ],
    }),
  ],
});

const sets = makeConcept({
  slug: "sets",
  title: "Sets",
  summary:
    "Use set notation, describe sets in words and builder form, and find union, intersection and complement of sets.",
  lesson: {
    objectives: [
      "Describe sets using notation and builder form",
      "Find the union, intersection and complement of sets",
      "Represent sets on a Venn diagram",
    ],
    explanation: [
      "A set is a well-defined collection of objects called elements. Sets are written with curly brackets listing elements {2, 4, 6} or in builder form {x : x is a whole number less than 5}. The empty set ∅ contains no elements.",
      "The union A ∪ B contains all elements in A or B (or both). The intersection A ∩ B contains elements in both A and B. The complement A' contains all elements of the universal set that are not in A.",
      "On a Venn diagram, two overlapping circles represent A and B inside a rectangle (the universal set). The overlap is the intersection; the whole shaded region is the union; the area outside the circles is the complement.",
    ],
    keyFacts: [
      {
        title: "Set notation",
        statement:
          "{2, 4, 6} list form; {x : condition} builder form; ∅ empty set.",
      },
      {
        title: "Union",
        statement: "A ∪ B = elements in A or B or both.",
      },
      {
        title: "Intersection",
        statement: "A ∩ B = elements in both A and B.",
      },
      {
        title: "Complement",
        statement: "A' = elements of the universal set not in A.",
      },
    ],
    workedExample: {
      problem:
        "Let A = {1, 2, 3, 4} and B = {3, 4, 5}. Find A ∪ B, A ∩ B and n(A ∪ B).",
      steps: ["A ∪ B = {1, 2, 3, 4, 5}.", "A ∩ B = {3, 4}.", "n(A ∪ B) = 5."],
      answer: "A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; n(A ∪ B) = 5.",
    },
    commonMistakes: [
      "Listing elements twice in a union — sets have no duplicates",
      "Confusing union (or) with intersection (and)",
      "Forgetting the universal set when finding a complement",
    ],
    realLifeLink:
      "Sets describe groups in databases and surveys — union for 'either group', intersection for 'both groups', complement for 'everyone else'.",
  },
  principles: [
    {
      kind: "definition",
      title: "Set",
      statement: "A well-defined collection of distinct objects (elements).",
    },
    {
      kind: "definition",
      title: "Union and intersection",
      statement:
        "A ∪ B = elements in A or B; A ∩ B = elements in both A and B.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-set-01",
      difficulty: "foundation",
      prompt: "Write the set of even numbers between 1 and 9 in set notation.",
      answer: { type: "text", accepted: ["{2, 4, 6, 8}", "2,4,6,8"] },
      finalAnswer: "{2, 4, 6, 8}.",
      steps: [
        s(
          "Even numbers between 1 and 9: 2, 4, 6, 8.",
          "List the elements.",
          "M1",
        ),
        s("Write with braces.", "Set notation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-set-02",
      difficulty: "foundation",
      prompt: "Let P = {a, b, c} and Q = {b, c, d}. Find P ∩ Q.",
      answer: { type: "text", accepted: ["{b, c}", "b,c"] },
      finalAnswer: "P ∩ Q = {b, c}.",
      steps: [
        s("Intersection = elements in both sets.", "Definition of ∩.", "M1"),
        s("Common elements are b and c.", "Identify shared elements.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-set-03",
      difficulty: "standard",
      prompt:
        "In a class of 40 students, 25 study Mathematics, 20 study Biology and 8 study both. How many study neither subject?",
      answer: { type: "numeric", value: 3 },
      finalAnswer: "3 students study neither.",
      steps: [
        s(
          "n(M ∪ B) = 25 + 20 - 8 = 37.",
          "Inclusion-exclusion for union.",
          "M1",
        ),
        s("Neither = 40 - 37 = 3.", "Subtract from the class size.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-set-04",
      difficulty: "advanced",
      prompt:
        "The universal set ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, A = {even numbers}, B = {multiples of 3}. List the elements of A ∩ B and state n(A' ∩ B).",
      answer: {
        type: "text",
        accepted: ["A ∩ B = {6}; A' ∩ B = {3, 9}", "{6}; {3, 9}", "6; 3 and 9"],
      },
      finalAnswer: "A ∩ B = {6}; A' ∩ B = {3, 9}.",
      steps: [
        s("A = {2,4,6,8,10}, B = {3,6,9}.", "List both sets.", "M1"),
        s(
          "A ∩ B = {6}; A' ∩ B = elements of B not in A = {3, 9}.",
          "Apply ∩ and complement.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Algebra                                                             */
/* ------------------------------------------------------------------ */

const algebraicFractions = makeConcept({
  slug: "algebraic-fractions",
  title: "Algebraic fractions",
  summary:
    "Simplify algebraic fractions by factorizing, and solve equations containing algebraic fractions.",
  lesson: {
    objectives: [
      "Simplify algebraic fractions by factorizing numerator and denominator",
      "Add and subtract algebraic fractions with a common denominator",
      "Solve equations containing algebraic fractions",
    ],
    explanation: [
      "An algebraic fraction has algebraic expressions on top and/or bottom. To simplify, factorize both parts and cancel common factors — like cancelling numbers in 6/9 = 2/3. For example (x^2 - 9)/(x + 3) = (x-3)(x+3)/(x+3) = x - 3.",
      "To add or subtract algebraic fractions, find a common denominator first — exactly like numerical fractions. (x+1)/3 + (x-1)/6 = [2(x+1) + (x-1)]/6 = (3x+1)/6.",
      "To solve an equation with fractions, multiply every term by the lowest common denominator to clear the fractions, then solve the resulting linear or quadratic equation. Always check that the solution does not make any original denominator zero.",
    ],
    keyFacts: [
      {
        title: "Simplifying",
        statement:
          "Factorize numerator and denominator, then cancel common factors.",
      },
      {
        title: "Common denominator",
        statement: "Needed before adding or subtracting algebraic fractions.",
      },
      {
        title: "Solving",
        statement: "Multiply through by the LCM of denominators, then solve.",
      },
    ],
    workedExample: {
      problem: "Simplify (x^2 - 5x + 6)/(x^2 - 4).",
      steps: [
        "Factorize: x^2 - 5x + 6 = (x-2)(x-3); x^2 - 4 = (x-2)(x+2).",
        "Cancel (x-2): result = (x-3)/(x+2).",
      ],
      answer: "(x - 3)/(x + 2).",
    },
    commonMistakes: [
      "Cancelling terms instead of factors — (x+3)/x cannot become 3",
      "Forgetting to multiply every term when clearing fractions",
      "Not checking that a solution makes a denominator zero",
    ],
    realLifeLink:
      "Rates (speed = distance/time) and proportions in recipes or maps are everyday algebraic fractions.",
  },
  principles: [
    {
      kind: "principle",
      title: "Simplifying fractions",
      statement:
        "Factorize and cancel common factors — never cancel terms across the vinculum.",
    },
    {
      kind: "principle",
      title: "Clearing fractions",
      statement:
        "Multiply every term of an equation by the lowest common denominator.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-af-01",
      difficulty: "foundation",
      prompt: "Simplify (x^2 - 9)/(x + 3).",
      answer: { type: "text", accepted: ["x - 3", "x-3"] },
      finalAnswer: "x - 3.",
      steps: [
        s("x^2 - 9 = (x-3)(x+3).", "Difference of two squares.", "M1"),
        s("Cancel (x+3): result = x - 3.", "Cancel common factor.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-af-02",
      difficulty: "foundation",
      prompt: "Simplify (2x^2 + 4x)/(6x).",
      answer: { type: "text", accepted: ["(x + 2)/3", "(x+2)/3", "(x+2)/3."] },
      finalAnswer: "(x + 2)/3.",
      steps: [
        s("2x^2 + 4x = 2x(x+2); 6x = 6x.", "Factorize the numerator.", "M1"),
        s("Cancel x: = 2(x+2)/6 = (x+2)/3.", "Cancel and simplify.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-af-03",
      difficulty: "standard",
      prompt: "Solve for x: (x + 2)/3 + (x - 1)/6 = 2.",
      answer: { type: "numeric", value: 3 },
      finalAnswer: "x = 3.",
      steps: [
        s(
          "Multiply all terms by 6: 2(x+2) + (x-1) = 12.",
          "Clear denominators.",
          "M1",
        ),
        s(
          "2x + 4 + x - 1 = 12 → 3x + 3 = 12 → x = 3.",
          "Solve the linear equation.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-math-af-04",
      difficulty: "advanced",
      prompt: "Simplify 1/(x - 2) - 1/(x + 2) as a single fraction.",
      answer: {
        type: "text",
        accepted: ["4/(x^2 - 4)", "4/(x^2-4)", "4/(x-2)(x+2)"],
      },
      finalAnswer: "4/(x^2 - 4).",
      steps: [
        s(
          "Common denominator (x-2)(x+2) = x^2 - 4.",
          "Find common denominator.",
          "M1",
        ),
        s("[(x+2) - (x-2)]/(x^2-4) = 4/(x^2-4).", "Subtract numerators.", "A1"),
      ],
    }),
  ],
});

const factorization = makeConcept({
  slug: "factorization",
  title: "Factorization",
  summary:
    "Factorize expressions using common factors, difference of two squares and quadratic trinomials.",
  lesson: {
    objectives: [
      "Factorize by taking out a common factor",
      "Factorize the difference of two squares",
      "Factorize quadratic trinomials of the form x^2 + bx + c",
    ],
    explanation: [
      "Factorizing means writing an expression as a product of factors — the reverse of expanding. The simplest case is a common factor: 6x + 9y = 3(2x + 3y). Always take out the HCF of all terms first, including any common variable powers.",
      "The difference of two squares factors as a^2 - b^2 = (a - b)(a + b). For example x^2 - 25 = (x - 5)(x + 5) and 9y^2 - 4 = (3y - 2)(3y + 2). Note it only works for a difference, not a sum.",
      "A quadratic x^2 + bx + c factors into (x + p)(x + q) where p + q = b and pq = c. For x^2 + 5x + 6, p = 2 and q = 3 since 2 + 3 = 5 and 2 × 3 = 6, giving (x + 2)(x + 3). When c is negative, one factor is positive and one negative: x^2 - x - 6 = (x - 3)(x + 2).",
    ],
    keyFacts: [
      {
        title: "Common factor",
        statement: "Take out the HCF of coefficients and variable powers.",
      },
      {
        title: "Difference of squares",
        statement: "a^2 - b^2 = (a - b)(a + b).",
      },
      {
        title: "Quadratic trinomials",
        statement: "x^2 + bx + c = (x + p)(x + q) with p + q = b, pq = c.",
      },
    ],
    workedExample: {
      problem: "Factorize x^2 - 7x + 12 completely.",
      steps: [
        "Need p + q = -7 and pq = 12 → p = -3, q = -4.",
        "x^2 - 7x + 12 = (x - 3)(x - 4).",
      ],
      answer: "(x - 3)(x - 4).",
    },
    commonMistakes: [
      "Trying to factorize a sum of squares — a^2 + b^2 does not factor over reals",
      "Forgetting the negative sign when b is negative",
      "Not checking the answer by expanding",
    ],
    realLifeLink:
      "Factorization is the key skill for solving quadratic equations and simplifying algebraic fractions.",
  },
  principles: [
    {
      kind: "formula",
      title: "Difference of two squares",
      statement: "a^2 - b^2 = (a - b)(a + b).",
    },
    {
      kind: "principle",
      title: "Quadratic trinomials",
      statement: "x^2 + bx + c = (x + p)(x + q) where p + q = b and pq = c.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-fact-01",
      difficulty: "foundation",
      prompt: "Factorize 4x + 8.",
      answer: { type: "text", accepted: ["4(x + 2)", "4(x+2)"] },
      finalAnswer: "4(x + 2).",
      steps: [
        s("HCF of 4 and 8 is 4.", "Find common factor.", "M1"),
        s("4x + 8 = 4(x + 2).", "Take out the factor.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-fact-02",
      difficulty: "foundation",
      prompt: "Factorize x^2 - 16.",
      answer: { type: "text", accepted: ["(x - 4)(x + 4)", "(x+4)(x-4)"] },
      finalAnswer: "(x - 4)(x + 4).",
      steps: [
        s("x^2 - 16 = x^2 - 4^2.", "Recognize difference of squares.", "M1"),
        s("= (x - 4)(x + 4).", "Apply a^2 - b^2.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-fact-03",
      difficulty: "standard",
      prompt: "Factorize x^2 + 7x + 12.",
      answer: { type: "text", accepted: ["(x + 3)(x + 4)", "(x+4)(x+3)"] },
      finalAnswer: "(x + 3)(x + 4).",
      steps: [
        s("Need p + q = 7 and pq = 12 → 3 and 4.", "Find factor pair.", "M1"),
        s("= (x + 3)(x + 4).", "Write the factors.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-fact-04",
      difficulty: "advanced",
      prompt: "Factorize 2x^2 + 5x - 3 completely.",
      answer: {
        type: "text",
        accepted: ["(2x - 1)(x + 3)", "(x + 3)(2x - 1)"],
      },
      finalAnswer: "(2x - 1)(x + 3).",
      steps: [
        s(
          "Try (2x + a)(x + b): need ab terms giving -3 and 5x.",
          "Factor the leading coefficient 2.",
          "M1",
        ),
        s("a = -1, b = 3 works: (2x - 1)(x + 3).", "Check by expanding.", "A1"),
      ],
    }),
  ],
});

const quadraticEquations = makeConcept({
  slug: "quadratic-equations",
  title: "Quadratic equations",
  summary:
    "Solve quadratic equations by factorization and by the quadratic formula, and interpret the discriminant.",
  lesson: {
    objectives: [
      "Solve quadratic equations by factorization",
      "Apply the quadratic formula",
      "Use the discriminant to determine the nature of roots",
    ],
    explanation: [
      "A quadratic equation has the form ax^2 + bx + c = 0 with a ≠ 0. The simplest method is factorization: if x^2 + bx + c = 0 factors as (x + p)(x + q) = 0, then x = -p or x = -q because a product is zero only when a factor is zero.",
      "When factorization is difficult, use the quadratic formula: x = (-b ± √(b^2 - 4ac)) / 2a. For example x^2 - 5x + 6 = 0 gives x = (5 ± √(25-24))/2 = (5 ± 1)/2, so x = 3 or x = 2.",
      "The discriminant Δ = b^2 - 4ac tells the nature of the roots: Δ > 0 gives two distinct real roots; Δ = 0 gives one repeated real root; Δ < 0 gives no real roots (two complex roots). This is useful for checking whether a quadratic has real solutions before solving.",
    ],
    keyFacts: [
      {
        title: "Standard form",
        statement: "ax^2 + bx + c = 0, a ≠ 0.",
      },
      {
        title: "Quadratic formula",
        statement: "x = (-b ± √(b^2 - 4ac)) / 2a.",
      },
      {
        title: "Discriminant",
        statement:
          "Δ = b^2 - 4ac: >0 two real roots, =0 one repeated, <0 no real roots.",
      },
    ],
    workedExample: {
      problem: "Solve x^2 - 5x + 6 = 0 by factorization.",
      steps: [
        "Factorize: (x - 2)(x - 3) = 0.",
        "x - 2 = 0 or x - 3 = 0 → x = 2 or x = 3.",
      ],
      answer: "x = 2 or x = 3.",
    },
    commonMistakes: [
      "Forgetting the ± in the quadratic formula",
      "Dividing by x when solving — loses the x = 0 solution",
      "Taking the square root of a negative discriminant for real roots",
    ],
    realLifeLink:
      "Quadratics model projectile motion, areas and profit problems; the discriminant tells whether a real solution exists.",
  },
  principles: [
    {
      kind: "formula",
      title: "Quadratic formula",
      statement: "x = (-b ± √(b^2 - 4ac)) / 2a.",
    },
    {
      kind: "formula",
      title: "Discriminant",
      statement: "Δ = b^2 - 4ac determines the number and type of roots.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-quad-01",
      difficulty: "foundation",
      prompt: "Solve x^2 - 9 = 0.",
      answer: {
        type: "text",
        accepted: ["x = 3 or x = -3", "x = ±3", "3, -3", "x=3 or x=-3"],
      },
      finalAnswer: "x = 3 or x = -3.",
      steps: [
        s("(x-3)(x+3) = 0.", "Difference of squares.", "M1"),
        s("x = 3 or x = -3.", "Set each factor to zero.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-quad-02",
      difficulty: "foundation",
      prompt: "Solve x^2 + 2x - 8 = 0 by factorization.",
      answer: {
        type: "text",
        accepted: ["x = 2 or x = -4", "x=2 or x=-4", "2, -4"],
      },
      finalAnswer: "x = 2 or x = -4.",
      steps: [
        s(
          "(x+4)(x-2) = 0 — check: 4 + (-2) = 2, 4×(-2) = -8.",
          "Find factor pair.",
          "M1",
        ),
        s("x = -4 or x = 2.", "Set factors to zero.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-quad-03",
      difficulty: "standard",
      prompt:
        "Use the quadratic formula to solve 2x^2 - 4x - 3 = 0, giving answers to 2 decimal places.",
      answer: {
        type: "text",
        accepted: ["x = 2.58 or x = -0.58", "2.58, -0.58", "x=2.58 or x=-0.58"],
      },
      finalAnswer: "x = 2.58 or x = -0.58.",
      steps: [
        s(
          "a=2, b=-4, c=-3: x = (4 ± √(16+24))/4 = (4 ± √40)/4.",
          "Apply the formula.",
          "M1",
        ),
        s(
          "√40 ≈ 6.325: x = (4 + 6.325)/4 ≈ 2.58 and x = (4 - 6.325)/4 ≈ -0.58.",
          "Evaluate both roots.",
          "A1",
        ),
      ],
    }),
    vq({
      key: "kcse-f2-math-quad-04",
      difficulty: "advanced",
      prompt:
        "Without solving, determine the nature of the roots of 3x^2 - 2x + 5 = 0 using the discriminant.",
      answer: {
        type: "text",
        accepted: [
          "no real roots (discriminant is negative)",
          "two complex roots; discriminant negative",
          "Δ < 0 so no real roots",
        ],
      },
      finalAnswer:
        "Δ = 4 - 60 = -56 < 0, so the equation has no real roots (two complex roots).",
      steps: [
        s(
          "Δ = b^2 - 4ac = (-2)^2 - 4(3)(5) = 4 - 60 = -56.",
          "Compute the discriminant.",
          "M1",
        ),
        s("Δ < 0 → no real roots.", "Interpret the sign.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Mensuration                                                          */
/* ------------------------------------------------------------------ */

const surfaceAreaVolume = makeConcept({
  slug: "surface-area-and-volume",
  title: "Surface area and volume of solids",
  summary:
    "Calculate the surface area and volume of cuboids, cylinders, cones, spheres and prisms.",
  lesson: {
    objectives: [
      "Distinguish surface area from volume",
      "Calculate volume and surface area of common solids",
      "Solve problems involving composite solids",
    ],
    explanation: [
      "Volume measures the space inside a solid (in cubic units: cm^3, m^3); surface area measures the total area of all faces (in square units: cm^2, m^2). For a cuboid: V = lwh and SA = 2(lw + lh + wh). For a cylinder: V = πr^2 h, curved surface area = 2πrh, total surface area = 2πrh + 2πr^2.",
      "For a cone: V = (1/3)πr^2 h — exactly one-third of the cylinder with the same base and height. For a sphere: V = (4/3)πr^3 and surface area = 4πr^2. For a triangular prism, V = (1/2) × base × height × length.",
      "For composite solids (like a cylinder topped with a hemisphere), calculate each part separately and add or subtract as needed. If the hemisphere sits on top of the cylinder, add the hemisphere's curved surface to the cylinder's curved surface plus the shared base handled correctly — check which faces are exposed.",
    ],
    keyFacts: [
      {
        title: "Cuboid",
        statement: "V = lwh; SA = 2(lw + lh + wh).",
      },
      {
        title: "Cylinder",
        statement: "V = πr^2 h; TSA = 2πrh + 2πr^2.",
      },
      {
        title: "Cone",
        statement: "V = (1/3)πr^2 h.",
      },
      {
        title: "Sphere",
        statement: "V = (4/3)πr^3; SA = 4πr^2.",
      },
    ],
    workedExample: {
      problem:
        "A cylindrical tank has radius 0.7 m and height 2 m. Calculate its volume in m^3 (π = 3.14).",
      steps: [
        "V = πr^2 h = 3.14 × 0.7^2 × 2.",
        "= 3.14 × 0.49 × 2 = 3.0772 m^3.",
      ],
      answer: "≈ 3.08 m^3.",
    },
    commonMistakes: [
      "Using diameter instead of radius",
      "Forgetting to include all faces in total surface area",
      "Using πr^2h for a cone — cones use one-third of that",
    ],
    realLifeLink:
      "Tank volumes determine how much water or fuel they hold; paint coverage depends on surface area.",
  },
  principles: [
    {
      kind: "formula",
      title: "Cylinder",
      statement: "V = πr^2 h; TSA = 2πr(h + r).",
    },
    {
      kind: "formula",
      title: "Sphere and cone",
      statement: "Sphere: V = (4/3)πr^3, SA = 4πr^2; Cone: V = (1/3)πr^2 h.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-ms-01",
      difficulty: "foundation",
      prompt: "A cuboid measures 8 cm × 5 cm × 3 cm. Calculate its volume.",
      answer: { type: "numeric", value: 120, unit: "cm^3" },
      finalAnswer: "120 cm^3.",
      steps: [
        s("V = lwh = 8 × 5 × 3.", "Cuboid volume formula.", "M1"),
        s("= 120 cm^3.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-ms-02",
      difficulty: "foundation",
      prompt:
        "Find the curved surface area of a cylinder of radius 7 cm and height 10 cm. (π = 22/7)",
      answer: { type: "numeric", value: 440, unit: "cm^2" },
      finalAnswer: "440 cm^2.",
      steps: [
        s(
          "CSA = 2πrh = 2 × (22/7) × 7 × 10.",
          "Curved surface area formula.",
          "M1",
        ),
        s("= 440 cm^2.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-ms-03",
      difficulty: "standard",
      prompt:
        "A cone has radius 3 cm and height 4 cm. Calculate its volume. (π = 3.14)",
      answer: { type: "numeric", value: 37.68, unit: "cm^3", tolerance: 0.1 },
      finalAnswer: "≈ 37.68 cm^3.",
      steps: [
        s(
          "V = (1/3)πr^2 h = (1/3) × 3.14 × 9 × 4.",
          "Cone volume formula.",
          "M1",
        ),
        s("= 37.68 cm^3.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-ms-04",
      difficulty: "advanced",
      prompt:
        "A solid consists of a cylinder of radius 7 cm and height 10 cm surmounted by a hemisphere of the same radius. Calculate the total surface area. (π = 22/7)",
      answer: { type: "numeric", value: 902, unit: "cm^2" },
      finalAnswer: "902 cm^2.",
      steps: [
        s(
          "Cylinder curved area = 2πrh = 440 cm^2; bottom base = πr^2 = 154 cm^2.",
          "Exposed faces of the cylinder; top face is covered by the hemisphere.",
          "M1",
        ),
        s(
          "Hemisphere curved area = 2πr^2 = 308 cm^2; total = 440 + 154 + 308 = 902 cm^2.",
          "Add the hemisphere's curved surface; the shared circular face is internal.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Graphs                                                              */
/* ------------------------------------------------------------------ */

const motionGraphs = makeConcept({
  slug: "distance-time-and-speed-time-graphs",
  title: "Distance-time and speed-time graphs",
  summary:
    "Interpret and sketch distance-time and speed-time graphs, and use them to find distance, speed and acceleration.",
  lesson: {
    objectives: [
      "Interpret distance-time graphs",
      "Interpret speed-time graphs",
      "Calculate distance from a speed-time graph",
      "Sketch graphs from a description of motion",
    ],
    explanation: [
      "On a distance-time graph, the gradient (slope) gives the speed: gradient = distance ÷ time. A horizontal line means the object is stationary; a straight sloping line means constant speed; a curve means changing speed. The area under a speed-time graph gives the distance travelled.",
      "On a speed-time graph, the gradient gives the acceleration: acceleration = change in speed ÷ time. A horizontal line means constant speed (zero acceleration); a sloping line means acceleration or deceleration depending on the slope direction.",
      "To sketch: a journey with a stop produces a horizontal section on a distance-time graph; constant acceleration produces a curve or straight slope on a speed-time graph. Always label axes (time on x-axis, distance or speed on y-axis) and note units.",
    ],
    keyFacts: [
      {
        title: "Distance-time",
        statement:
          "Gradient = speed; horizontal = stationary; area not meaningful.",
      },
      {
        title: "Speed-time",
        statement: "Gradient = acceleration; area under graph = distance.",
      },
      {
        title: "Sketching",
        statement: "Label axes, mark stops and changes of speed.",
      },
    ],
    workedExample: {
      problem:
        "A car travels 60 km in 1 hour, stops for 30 minutes, then travels 90 km in 1.5 hours. Sketch the distance-time graph.",
      steps: [
        "Line rises steeply for first hour (60 km).",
        "Horizontal line for 0.5 h (stationary).",
        "Line rises for 1.5 h reaching 150 km total.",
      ],
      answer:
        "Distance-time graph: rising line (0–1 h), flat line (1–1.5 h), rising line (1.5–3 h).",
    },
    commonMistakes: [
      "Reading speed from a speed-time graph's height instead of its area",
      "Confusing distance-time gradient (speed) with speed-time gradient (acceleration)",
      "Not showing stationary periods as horizontal lines",
    ],
    realLifeLink:
      "Speed cameras measure average speed; travel apps plot distance-time journeys; athletes analyse speed-time in training.",
  },
  principles: [
    {
      kind: "principle",
      title: "Distance-time graph",
      statement: "Gradient gives speed; horizontal section means stationary.",
    },
    {
      kind: "principle",
      title: "Speed-time graph",
      statement:
        "Gradient gives acceleration; area under the graph gives distance.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-gr-01",
      difficulty: "foundation",
      prompt:
        "On a distance-time graph, a horizontal straight line means the object is:",
      answer: {
        type: "text",
        accepted: [
          "stationary",
          "at rest",
          "not moving",
          "stationary (speed = 0)",
        ],
      },
      finalAnswer: "Stationary.",
      steps: [
        s("No change in distance over time.", "Interpret the flat line.", "B1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-gr-02",
      difficulty: "foundation",
      prompt:
        "A distance-time graph shows an object covering 100 m in 20 s at constant speed. What is its speed?",
      answer: { type: "numeric", value: 5, unit: "m/s" },
      finalAnswer: "5 m/s.",
      steps: [
        s(
          "Speed = distance / time = 100 / 20.",
          "Speed = gradient of distance-time graph.",
          "M1",
        ),
        s("= 5 m/s.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-gr-03",
      difficulty: "standard",
      prompt:
        "A speed-time graph shows a car accelerating uniformly from 0 to 20 m/s in 10 s. Calculate the distance travelled.",
      answer: { type: "numeric", value: 100, unit: "m" },
      finalAnswer: "100 m.",
      steps: [
        s(
          "Distance = area under speed-time graph = area of triangle = (1/2) × 10 × 20.",
          "Area under speed-time graph.",
          "M1",
        ),
        s("= 100 m.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-gr-04",
      difficulty: "advanced",
      prompt:
        "Describe the distance-time graph for a cyclist who rides at constant speed for 10 minutes, stops for 5 minutes, then rides back to the start in 10 minutes.",
      answer: {
        type: "text",
        accepted: [
          "rising straight line, horizontal line, falling straight line",
          "line up, flat line, line down",
          "upward slope, horizontal, downward slope",
        ],
      },
      finalAnswer:
        "A rising straight line (constant speed away), a horizontal line (stationary), then a falling straight line back to the start.",
      steps: [
        s("Constant speed away = rising straight line.", "First leg.", "B1"),
        s(
          "Stop = horizontal; return = falling line to zero distance.",
          "Remaining legs.",
          "A1",
        ),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Coordinate geometry                                                  */
/* ------------------------------------------------------------------ */

const equationOfLine = makeConcept({
  slug: "equation-of-a-straight-line",
  title: "Equation of a straight line",
  summary:
    "Find the gradient and equation of a straight line in the form y = mx + c, and use parallel and perpendicular conditions.",
  lesson: {
    objectives: [
      "Find the gradient of a line through two points",
      "Write the equation of a line as y = mx + c",
      "Use parallel and perpendicular gradient conditions",
    ],
    explanation: [
      "The gradient (slope) m of a line through (x1, y1) and (x2, y2) is m = (y2 - y1)/(x2 - x1) — change in y over change in x. A positive gradient rises to the right; a negative one falls; zero gradient is horizontal; undefined gradient is vertical.",
      "Every non-vertical straight line has equation y = mx + c, where m is the gradient and c is the y-intercept (where the line crosses the y-axis). Given two points, find m first, then substitute one point to find c.",
      "Parallel lines have the same gradient: m1 = m2. Perpendicular lines have gradients whose product is -1: m1 × m2 = -1. For example, if a line has gradient 2, a perpendicular line has gradient -1/2.",
    ],
    keyFacts: [
      {
        title: "Gradient",
        statement: "m = (y2 - y1)/(x2 - x1) = change in y / change in x.",
      },
      {
        title: "Equation",
        statement: "y = mx + c; c is the y-intercept.",
      },
      {
        title: "Parallel/perpendicular",
        statement: "Parallel: m1 = m2; perpendicular: m1 × m2 = -1.",
      },
    ],
    workedExample: {
      problem: "Find the equation of the line through (2, 3) and (4, 7).",
      steps: [
        "m = (7 - 3)/(4 - 2) = 4/2 = 2.",
        "Substitute (2, 3): 3 = 2(2) + c → c = -1.",
        "Equation: y = 2x - 1.",
      ],
      answer: "y = 2x - 1.",
    },
    commonMistakes: [
      "Reversing the gradient formula — it is Δy/Δx, not Δx/Δy",
      "Forgetting to substitute a point to find c",
      "Thinking perpendicular gradients are equal — they multiply to -1",
    ],
    realLifeLink:
      "Line equations model straight-line relationships — cost vs quantity, temperature change over time, distance vs speed.",
  },
  principles: [
    {
      kind: "formula",
      title: "Gradient",
      statement: "m = (y2 - y1)/(x2 - x1).",
    },
    {
      kind: "formula",
      title: "Line equation",
      statement:
        "y = mx + c; parallel lines share m; perpendicular lines have m1·m2 = -1.",
    },
  ],
  questions: [
    vq({
      key: "kcse-f2-math-line-01",
      difficulty: "foundation",
      prompt:
        "Find the gradient of the line passing through (1, 2) and (5, 10).",
      answer: { type: "numeric", value: 2 },
      finalAnswer: "m = 2.",
      steps: [
        s(
          "m = (10 - 2)/(5 - 1) = 8/4 = 2.",
          "Apply the gradient formula.",
          "M1",
        ),
        s("m = 2.", "Evaluate.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-line-02",
      difficulty: "foundation",
      prompt: "What is the y-intercept of the line y = 3x - 5?",
      answer: { type: "numeric", value: -5 },
      finalAnswer: "c = -5 (the line crosses the y-axis at (0, -5)).",
      steps: [s("Compare with y = mx + c.", "Identify c.", "B1")],
    }),
    vq({
      key: "kcse-f2-math-line-03",
      difficulty: "standard",
      prompt: "Find the equation of the line through (0, 4) with gradient 3.",
      answer: { type: "text", accepted: ["y = 3x + 4", "y=3x+4"] },
      finalAnswer: "y = 3x + 4.",
      steps: [
        s(
          "m = 3, c = 4 (y-intercept given by the point (0,4)).",
          "Read off m and c.",
          "M1",
        ),
        s("y = 3x + 4.", "Write the equation.", "A1"),
      ],
    }),
    vq({
      key: "kcse-f2-math-line-04",
      difficulty: "advanced",
      prompt:
        "A line L has equation y = 2x + 1. Find the equation of a line perpendicular to L that passes through (4, 5).",
      answer: {
        type: "text",
        accepted: [
          "y = -0.5x + 7",
          "y = -x/2 + 7",
          "y = -1/2 x + 7",
          "2y = -x + 14",
        ],
      },
      finalAnswer: "y = -0.5x + 7 (or equivalent forms).",
      steps: [
        s("Perpendicular gradient = -1/m = -1/2.", "Apply m1·m2 = -1.", "M1"),
        s("5 = (-1/2)(4) + c → c = 7.", "Substitute the point.", "A1"),
      ],
    }),
  ],
});

/* ------------------------------------------------------------------ */
/* Seed                                                                 */
/* ------------------------------------------------------------------ */

/** KCSE Form 2 Mathematics seed, kept separate from CBE grades. */
export const kcseMathematicsForm2: GradeSeed = {
  subject: "kcse-mathematics",
  grade: 2,
  strands: [
    {
      slug: "number",
      title: "Number",
      subStrands: [
        {
          slug: "indices-and-standard-form",
          title: "Indices and standard form",
          description:
            "Laws of indices, negative indices and computation in standard form.",
          concepts: [indicesStandardForm, sets],
        },
      ],
    },
    {
      slug: "algebra",
      title: "Algebra",
      subStrands: [
        {
          slug: "algebraic-fractions",
          title: "Algebraic fractions",
          description:
            "Simplifying and solving equations with algebraic fractions.",
          concepts: [algebraicFractions],
        },
        {
          slug: "factorization-and-quadratics",
          title: "Factorization and quadratics",
          description:
            "Factorizing expressions and solving quadratic equations.",
          concepts: [factorization, quadraticEquations],
        },
      ],
    },
    {
      slug: "mensuration",
      title: "Mensuration",
      subStrands: [
        {
          slug: "surface-area-and-volume",
          title: "Surface area and volume",
          description: "Calculating surface area and volume of common solids.",
          concepts: [surfaceAreaVolume],
        },
      ],
    },
    {
      slug: "graphs-and-coordinate-geometry",
      title: "Graphs and Coordinate Geometry",
      subStrands: [
        {
          slug: "motion-graphs",
          title: "Motion graphs",
          description: "Distance-time and speed-time graphs.",
          concepts: [motionGraphs],
        },
        {
          slug: "equation-of-a-line",
          title: "Equation of a straight line",
          description:
            "Gradients, y = mx + c and parallel/perpendicular lines.",
          concepts: [equationOfLine],
        },
      ],
    },
    ...kcseMathF2ExpandA,
    ...kcseMathF2ExpandB,
  ],
};
