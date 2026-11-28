import type { ConceptSeed } from "./types.ts";

/**
 * STYLE REFERENCE for content authors. Not loaded into the database.
 * Every concept, lesson, question and markscheme must match this depth.
 */
export const EXAMPLE_CONCEPT: ConceptSeed = {
  slug: "adding-fractions-unlike-denominators",
  title: "Adding fractions with different denominators",
  summary:
    "Use the LCM of the denominators to rename fractions as equivalent fractions, then add the numerators.",
  lesson: {
    objectives: [
      "Find the LCM of two or three denominators",
      "Rename fractions as equivalent fractions with a common denominator",
      "Add fractions and express the answer in its simplest form or as a mixed number",
    ],
    explanation: [
      "Fractions can only be added directly when they describe parts of the same size. $\\frac{1}{2}$ and $\\frac{1}{3}$ are halves and thirds, so we must first cut both into equal smaller parts.",
      "The smallest part size that both denominators divide into is the Lowest Common Multiple (LCM). For 2 and 3 the LCM is 6, so we rename both fractions as sixths.",
      "Multiply the numerator and denominator of each fraction by the same number so its value does not change: $\\frac{1}{2} = \\frac{3}{6}$ and $\\frac{1}{3} = \\frac{2}{6}$. Then add the numerators: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.",
    ],
    keyFacts: [
      {
        title: "Equivalent fractions",
        statement:
          "$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$ for any whole number $k \\neq 0$",
      },
      {
        title: "Adding like fractions",
        statement: "$\\frac{a}{n} + \\frac{b}{n} = \\frac{a + b}{n}$",
      },
    ],
    workedExample: {
      problem: "Work out $\\frac{3}{4} + \\frac{5}{6}$",
      steps: [
        "Multiples of 4: 4, 8, 12, 16. Multiples of 6: 6, 12, 18. LCM $= 12$",
        "$\\frac{3}{4} = \\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}$ and $\\frac{5}{6} = \\frac{5 \\times 2}{6 \\times 2} = \\frac{10}{12}$",
        "$\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}$",
        "$\\frac{19}{12} = 1\\frac{7}{12}$",
      ],
      answer: "$1\\frac{7}{12}$",
    },
    commonMistakes: [
      "Adding denominators as well as numerators: $\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$",
      "Multiplying only the denominator when renaming, which changes the value of the fraction",
      "Leaving an improper fraction when the question asks for a mixed number",
    ],
    realLifeLink:
      "A mama mboga sells $\\frac{1}{4}$ of her sukuma wiki in the morning and $\\frac{1}{3}$ in the afternoon. Adding fractions tells her she has sold $\\frac{7}{12}$ of her stock.",
  },
  questions: [
    {
      key: "g5-frac-add-unlike-1",
      difficulty: "standard",
      marks: 3,
      prompt:
        "Wanjiku read $\\frac{2}{5}$ of a story book on Monday and $\\frac{1}{3}$ of it on Tuesday. What fraction of the book did she read altogether?",
      answer: {
        type: "mcq",
        options: [
          "$\\frac{3}{8}$",
          "$\\frac{11}{15}$",
          "$\\frac{3}{15}$",
          "$\\frac{2}{15}$",
        ],
        correctIndex: 1,
      },
      markscheme: {
        principles: [
          {
            kind: "principle",
            title: "Common denominator",
            statement:
              "Fractions can only be added when they have the same denominator. Use the LCM of the denominators.",
          },
          {
            kind: "property",
            title: "Equivalent fractions",
            statement:
              "$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$: multiplying top and bottom by the same number keeps the value.",
          },
        ],
        steps: [
          {
            working: "LCM of 5 and 3 $= 15$",
            reasoning:
              "5 and 3 have no common factor other than 1, so their LCM is their product.",
            marks: "M1",
          },
          {
            working:
              "$\\frac{2}{5} = \\frac{6}{15}, \\quad \\frac{1}{3} = \\frac{5}{15}$",
            reasoning:
              "Multiply $\\frac{2}{5}$ by $\\frac{3}{3}$ and $\\frac{1}{3}$ by $\\frac{5}{5}$ to rename as fifteenths.",
            marks: "M1",
          },
          {
            working: "$\\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$",
            reasoning:
              "Add numerators; the denominator (size of each part) stays 15. 11 and 15 share no common factor, so it is in simplest form.",
            marks: "A1",
          },
        ],
        finalAnswer: "$\\frac{11}{15}$ of the book",
        examinerNotes: [
          "Option $\\frac{3}{8}$ comes from adding numerators and denominators separately, which is a common error.",
        ],
      },
    },
  ],
};
