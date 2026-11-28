import type { StrandSeed } from "../../types.ts";
import { bq, makeConcept, mcq, num, q1, text } from "../../_bulk.ts";

const expressions = makeConcept({
  slug: "algebraic-expressions",
  title: "Algebraic expressions",
  summary:
    "Use letters for unknowns, collect like terms, expand brackets and substitute values into expressions.",
  lesson: {
    objectives: [
      "Identify like terms and simplify expressions",
      "Expand brackets and factorise simple expressions",
      "Substitute values into expressions",
      "Write simple expressions from word statements",
    ],
    explanation: [
      "An algebraic expression contains letters that stand for unknown or varying quantities. Terms are separated by $+$ or $-$ signs. Like terms have exactly the same letters and powers, so $3x$ and $-5x$ are like terms, while $3x$ and $3y$ are not.",
      "To simplify, collect like terms by adding their coefficients and keep the letter part unchanged. To expand brackets, multiply every term inside by the factor outside: $2(x+3)=2x+6$. To substitute, replace each letter with its value and calculate using the order of operations.",
      "Expressions let us write rules compactly. For example, the perimeter of a rectangle can be written as $2(l+w)$, and the cost of $n$ books at KSh $250$ each is $250n$.",
    ],
    keyFacts: [
      {
        title: "Like terms",
        statement:
          "Like terms have the same letters raised to the same powers; only their coefficients are added or subtracted.",
      },
      {
        title: "Expanding brackets",
        statement:
          "$a(b+c)=ab+ac$; every term inside the bracket is multiplied.",
      },
      {
        title: "Substitution",
        statement:
          "Replace each variable with its given value, then simplify using the order of operations.",
      },
    ],
    workedExample: {
      problem: "Simplify $4x + 3y - x + 2y$.",
      steps: [
        "Group like terms: $(4x - x) + (3y + 2y)$.",
        "Combine the $x$ terms: $4x - x = 3x$.",
        "Combine the $y$ terms: $3y + 2y = 5y$.",
        "Result: $3x + 5y$.",
      ],
      answer: "$3x + 5y$",
    },
    commonMistakes: [
      "Adding unlike terms, such as $2x+3y=5xy$",
      "Multiplying only the first term when expanding brackets",
      "Substituting values without keeping track of signs",
    ],
    realLifeLink:
      "Algebraic expressions describe costs, distances, areas and rules that change with one or more quantities.",
  },
  principles: [
    {
      kind: "law",
      title: "Collecting like terms",
      statement:
        "Only like terms can be combined; the letter part stays the same and coefficients are added or subtracted.",
    },
    {
      kind: "formula",
      title: "Expansion",
      statement: "$a(b+c)=ab+ac$.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-algebra-expressions-1",
      "foundation",
      "Simplify $3x + 2y - 5x + 4y$.",
      text(["-2x + 6y", "$-2x+6y$"]),
      "$-2x + 6y$",
      ["Combine like terms: $(3x-5x)+(2y+4y)=-2x+6y$."],
    ),
    q1(
      "kcse-f1-math-algebra-expressions-2",
      "standard",
      "Expand and simplify $2(x+3)+4x$.",
      text(["6x + 6", "$6x+6$"]),
      "$6x + 6$",
      ["Expand: $2x+6+4x$, then collect like terms: $6x+6$."],
    ),
    bq({
      key: "kcse-f1-math-algebra-expressions-3",
      difficulty: "standard",
      prompt: "If $a = 4$ and $b = 5$, evaluate $3a^2 - 2b$.",
      answer: num(38),
      finalAnswer: "$38$",
      steps: [
        ["Substitute the values", "$3(4)^2 - 2(5) = 3 \\times 16 - 10$.", "M1"],
        ["Evaluate", "$48 - 10 = 38$.", "A1"],
      ],
    }),
  ],
});

const linearEquations = makeConcept({
  slug: "linear-equations",
  title: "Simple linear equations",
  summary:
    "Solve equations of the form $ax+b=c$ and translate simple word problems into equations.",
  lesson: {
    objectives: [
      "Solve equations by inverse operations",
      "Check solutions by substitution",
      "Form equations from word problems",
      "Solve equations involving brackets",
    ],
    explanation: [
      "A linear equation has one unknown, usually $x$, raised only to the power $1$. To solve $ax+b=c$, undo the operations in reverse order: subtract $b$ first, then divide by $a$, or divide first if $b$ is inside brackets.",
      "Whatever is done to one side must be done to the other to keep the equation balanced. After finding a solution, substitute it back into the original equation to check that both sides are equal.",
      "Word problems become equations when the unknown quantity is given a letter. Read carefully, write what is known, choose the unknown, form the equation, solve it and answer in words with units if needed.",
    ],
    keyFacts: [
      {
        title: "Balance",
        statement:
          "The same operation must be applied to both sides of an equation.",
      },
      {
        title: "Inverse operations",
        statement:
          "Undo addition with subtraction and multiplication with division.",
      },
      {
        title: "Checking",
        statement:
          "Always substitute the answer back into the original equation to verify it.",
      },
    ],
    workedExample: {
      problem: "Solve $3x + 5 = 20$.",
      steps: [
        "Subtract $5$ from both sides: $3x = 15$.",
        "Divide both sides by $3$: $x = 5$.",
        "Check: $3(5)+5=15+5=20$.",
      ],
      answer: "$x = 5$",
    },
    commonMistakes: [
      "Subtracting from only one side of the equation",
      "Dividing by the coefficient before removing the constant term",
      "Giving the answer as the value of the expression instead of $x$",
    ],
    realLifeLink:
      "Linear equations solve problems about money, distances, ages and unknown quantities in everyday situations.",
  },
  principles: [
    {
      kind: "law",
      title: "Balance principle",
      statement:
        "Both sides of an equation must remain equal, so identical operations are applied to each side.",
    },
    {
      kind: "convention",
      title: "Inverse operations",
      statement:
        "Solve equations by reversing the operations in the reverse order they were applied.",
    },
  ],
  questions: [
    q1(
      "kcse-f1-math-linear-equations-1",
      "foundation",
      "Solve $3x + 5 = 20$.",
      num(5),
      "$x = 5$",
      ["Subtract $5$: $3x = 15$; divide by $3$: $x = 5$."],
    ),
    q1(
      "kcse-f1-math-linear-equations-2",
      "standard",
      "Solve $2(x - 3) = 10$.",
      num(8),
      "$x = 8$",
      ["Divide by $2$: $x-3=5$; add $3$: $x=8$."],
    ),
    bq({
      key: "kcse-f1-math-linear-equations-3",
      difficulty: "advanced",
      prompt:
        "A number is multiplied by $4$ and then increased by $6$. The result is $30$. Find the number.",
      answer: num(6),
      finalAnswer: "$6$",
      steps: [
        ["Form the equation", "Let the number be $x$: $4x + 6 = 30$.", "M1"],
        ["Solve", "$4x = 24$, so $x = 6$. Check: $4(6)+6=30$.", "A1"],
      ],
    }),
  ],
});

export const kcseMathF1AlgebraStrands: StrandSeed[] = [
  {
    slug: "algebra",
    title: "Algebra",
    subStrands: [
      {
        slug: "algebraic-expressions",
        title: "Algebraic expressions",
        description:
          "Letters for unknowns, like terms, expansion, factorisation and substitution.",
        concepts: [expressions],
      },
      {
        slug: "linear-equations",
        title: "Linear equations",
        description:
          "Solving $ax+b=c$ type equations and simple word problems.",
        concepts: [linearEquations],
      },
    ],
  },
];
