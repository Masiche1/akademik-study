import type { StrandSeed } from "../../types.ts";

export const numbersAndAlgebra: StrandSeed = {
  slug: "numbers-and-algebra",
  title: "Numbers and Algebra",
  subStrands: [
    {
      slug: "real-numbers",
      title: "Real numbers",
      description:
        "Classify rational and irrational numbers, simplify surds, and use exact values in calculations.",
      concepts: [
        {
          slug: "real-numbers-and-surds",
          title: "Classifying real numbers and simplifying surds",
          summary:
            "Distinguish rational from irrational numbers and simplify square roots using perfect-square factors.",
          lesson: {
            objectives: [
              "Classify real numbers as rational or irrational",
              "Simplify square roots by extracting perfect-square factors",
              "Use exact surd values in geometric calculations",
            ],
            explanation: [
              "Every rational number can be written as a fraction of integers with a non-zero denominator. Terminating and recurring decimals are rational; a non-terminating, non-recurring decimal is irrational. The real numbers include both groups.",
              "A surd is an irrational root expressed exactly. To simplify $\\sqrt{n}$, factor out the greatest perfect-square factor: $\\sqrt{ab}=\\sqrt{a}\\sqrt{b}$ for non-negative $a$ and $b$. For example, $\\sqrt{75}=\\sqrt{25\\times3}=5\\sqrt{3}$.",
              "Only like surds can be added or subtracted. Exact surd answers are useful in measurement because they avoid rounding error until a decimal value is actually required.",
            ],
            keyFacts: [
              {
                title: "Rational number",
                statement:
                  "A number expressible as $\\frac{p}{q}$, where $p,q$ are integers and $q\\ne0$.",
              },
              {
                title: "Surd simplification",
                statement:
                  "$\\sqrt{a^2b}=a\\sqrt{b}$ for $a\\ge0$ and $b\\ge0$.",
              },
            ],
            workedExample: {
              problem: "Simplify $2\\sqrt{12}+\\sqrt{27}$.",
              steps: [
                "$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt3$ and $\\sqrt{27}=\\sqrt{9\\times3}=3\\sqrt3$",
                "$2(2\\sqrt3)+3\\sqrt3=4\\sqrt3+3\\sqrt3$",
                "Combine like surds to obtain $7\\sqrt3$.",
              ],
              answer: "$7\\sqrt3$",
            },
            commonMistakes: [
              "Writing $\\sqrt{a+b}=\\sqrt a+\\sqrt b$; square roots do not distribute over addition",
              "Adding unlike surds without first simplifying them",
              "Replacing an exact surd with a rounded decimal when an exact answer is requested",
            ],
            realLifeLink:
              "A square plot with area $75\\text{ m}^2$ has side length $5\\sqrt3\\text{ m}$ exactly; the surd form preserves the exact measurement.",
          },
          questions: [
            {
              key: "g10-real-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which number is irrational?",
              answer: {
                type: "mcq",
                options: [
                  "$0.25$",
                  "$\\frac{7}{9}$",
                  "$\\sqrt{11}$",
                  "$\\sqrt{49}$",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Irrational number",
                    statement:
                      "An irrational number cannot be expressed as a ratio of two integers.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\sqrt{11}$ is irrational because 11 is not a perfect square.",
                    reasoning:
                      "The other choices are fractions or square roots of perfect squares, hence rational.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\sqrt{11}$",
              },
            },
            {
              key: "g10-real-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Simplify $\\sqrt{180}$ fully.",
              answer: {
                type: "mcq",
                options: ["$6\\sqrt5$", "$3\\sqrt{20}$", "$9\\sqrt2$", "$30$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Product of roots",
                    statement:
                      "$\\sqrt{ab}=\\sqrt a\\sqrt b$ for non-negative $a,b$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sqrt{180}=\\sqrt{36\\times5}=6\\sqrt5$.",
                    reasoning:
                      "36 is the largest perfect-square factor of 180, leaving no further square factor in 5.",
                    marks: "M1",
                  },
                  {
                    working: "Select option A.",
                    reasoning: "The remaining surd is simplified completely.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6\\sqrt5$",
              },
            },
            {
              key: "g10-real-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A square garden has area $12\\text{ m}^2$. A second square garden has area $3\\text{ m}^2$. Find the product of their side lengths, in square metres.",
              answer: { type: "numeric", value: 6, unit: "m²" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Side of a square",
                    statement:
                      "For area $A$, the positive side length is $\\sqrt A$.",
                  },
                  {
                    kind: "property",
                    title: "Product of roots",
                    statement:
                      "$\\sqrt a\\times\\sqrt b=\\sqrt{ab}$ for non-negative $a,b$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sqrt{12}\\times\\sqrt3=\\sqrt{36}$.",
                    reasoning:
                      "The side lengths are the positive square roots of the stated areas.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{36}=6$.",
                    reasoning:
                      "The requested product is therefore 6 square metres.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6\\text{ m}^2$",
              },
            },
            {
              key: "g10-real-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Simplify $3\\sqrt{48}-2\\sqrt{27}+\\sqrt{75}$, giving an exact answer.",
              answer: {
                type: "mcq",
                options: [
                  "$11\\sqrt3$",
                  "$9\\sqrt3$",
                  "$7\\sqrt3$",
                  "$11\\sqrt{6}$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Extract square factors",
                    statement:
                      "$\\sqrt{a^2b}=a\\sqrt b$ for non-negative $a,b$.",
                  },
                  {
                    kind: "principle",
                    title: "Like surds",
                    statement:
                      "Coefficients of identical surds may be combined.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\sqrt{48}=4\\sqrt3$, $\\sqrt{27}=3\\sqrt3$, and $\\sqrt{75}=5\\sqrt3$.",
                    reasoning:
                      "Factor each radicand into a perfect square multiplied by 3.",
                    marks: "M1",
                  },
                  {
                    working: "$3(4\\sqrt3)-2(3\\sqrt3)+5\\sqrt3$.",
                    reasoning:
                      "Substitute the simplified surds before combining terms.",
                    marks: "M1",
                  },
                  {
                    working: "$(12-6+5)\\sqrt3=11\\sqrt3$.",
                    reasoning:
                      "All terms are like surds, so their coefficients combine.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$11\\sqrt3$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "indices-and-logarithms",
      title: "Indices and logarithms",
      description:
        "Apply index laws, including zero and negative indices, and connect powers with logarithms.",
      concepts: [
        {
          slug: "index-laws-and-logarithms",
          title: "Index laws and logarithmic form",
          summary:
            "Simplify powers and interpret logarithms as statements about exponents.",
          lesson: {
            objectives: [
              "Apply product, quotient and power laws of indices",
              "Evaluate zero and negative integer powers",
              "Rewrite exponential statements in logarithmic form and evaluate simple logarithms",
            ],
            explanation: [
              "An index states how many times a base is used as a factor. For the same non-zero base, multiplying powers adds indices and dividing powers subtracts indices. Raising a power to another power multiplies the indices.",
              "A non-zero number to the power zero is 1, and a negative index means take the reciprocal: $a^{-n}=\\frac1{a^n}$. These laws require a non-zero base where division or reciprocals are involved.",
              "A logarithm answers the question ‘what power?’ The statement $a^x=b$ is equivalent to $\\log_a b=x$, where $a>0$, $a\\ne1$, and $b>0$. Logarithms therefore provide another way to express and solve exponential relationships.",
            ],
            keyFacts: [
              {
                title: "Index laws",
                statement:
                  "$a^m a^n=a^{m+n}$, $\\frac{a^m}{a^n}=a^{m-n}$, and $(a^m)^n=a^{mn}$.",
              },
              {
                title: "Zero and negative indices",
                statement: "$a^0=1$ and $a^{-n}=\\frac1{a^n}$ for $a\\ne0$.",
              },
              {
                title: "Logarithmic definition",
                statement: "$a^x=b\\iff\\log_a b=x$.",
              },
            ],
            workedExample: {
              problem:
                "Simplify $\\frac{2^5\\times2^{-2}}{2^1}$ and evaluate $\\log_3 27$.",
              steps: [
                "For the quotient, subtract the denominator index: $2^{5+(-2)-1}=2^2$",
                "$2^2=4$",
                "$\\log_3 27=3$ because $3^3=27$.",
              ],
              answer: "$4$ and $3$",
            },
            commonMistakes: [
              "Multiplying the bases when using the product law instead of adding their indices",
              "Treating $a^{-n}$ as a negative number rather than a reciprocal",
              "Confusing $\\log_a b$ with $a^b$",
            ],
            realLifeLink:
              "Index notation efficiently describes repeated scaling, such as population growth by a fixed factor each year; logarithms can determine how many growth periods are needed to reach a target.",
          },
          questions: [
            {
              key: "g10-ind-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Simplify $5^3\\times5^2$.",
              answer: {
                type: "mcq",
                options: ["$5^5$", "$25^5$", "$5^6$", "$10^5$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Product law",
                    statement: "$a^m a^n=a^{m+n}$ for a common base.",
                  },
                ],
                steps: [
                  {
                    working: "$5^{3+2}=5^5$.",
                    reasoning:
                      "When multiplying powers with the same base, add the indices.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$5^5$",
              },
            },
            {
              key: "g10-ind-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $4^0+2^{-1}$.",
              answer: { type: "numeric", value: 1.5 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Zero index",
                    statement: "$a^0=1$ for $a\\ne0$.",
                  },
                  {
                    kind: "law",
                    title: "Negative index",
                    statement: "$a^{-n}=\\frac1{a^n}$ for $a\\ne0$.",
                  },
                ],
                steps: [
                  {
                    working: "$4^0=1$ and $2^{-1}=\\frac12$.",
                    reasoning:
                      "Use the zero-index rule and rewrite the negative index as a reciprocal.",
                    marks: "M1",
                  },
                  {
                    working: "$1+\\frac12=1.5$.",
                    reasoning: "Add the two evaluated terms.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$1.5$",
              },
            },
            {
              key: "g10-ind-3",
              difficulty: "standard",
              marks: 1,
              prompt: "Evaluate $\\log_{10}1000$.",
              answer: { type: "numeric", value: 3 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Logarithm",
                    statement: "$\\log_a b=x$ exactly when $a^x=b$.",
                  },
                ],
                steps: [
                  {
                    working: "$10^3=1000$, so $\\log_{10}1000=3$.",
                    reasoning:
                      "The logarithm is the exponent on 10 that produces 1000.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$3$",
              },
            },
            {
              key: "g10-ind-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A water tank's treatment system multiplies the concentration reading by 2 at each test interval. It reaches 32 times its starting reading after $x$ intervals. Find $x$.",
              answer: { type: "numeric", value: 5 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Repeated multiplication",
                    statement:
                      "After $x$ equal doublings, the scale factor is $2^x$.",
                  },
                  {
                    kind: "definition",
                    title: "Exponential equation",
                    statement: "$2^x=32$ is equivalent to $x=\\log_2 32$.",
                  },
                ],
                steps: [
                  {
                    working: "$2^x=32$.",
                    reasoning:
                      "Each interval doubles the reading, so after $x$ intervals the scale factor is $2^x$.",
                    marks: "M1",
                  },
                  {
                    working: "$32=2^5$.",
                    reasoning:
                      "Express the target scale factor as a power of the same base.",
                    marks: "M1",
                  },
                  {
                    working: "$x=5$.",
                    reasoning: "Equal powers of base 2 have equal indices.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5$ intervals",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "quadratic-expressions-and-equations",
      title: "Quadratic expressions and equations",
      description:
        "Expand and factorise quadratic expressions and solve quadratic equations by factorisation or the quadratic formula.",
      concepts: [
        {
          slug: "factorising-and-solving-quadratics",
          title: "Factorising and solving quadratic equations",
          summary:
            "Recognise quadratic expressions, factorise monic trinomials and solve equations using the zero-product property.",
          lesson: {
            objectives: [
              "Expand products of linear factors",
              "Factorise monic quadratic trinomials",
              "Solve factorisable quadratic equations and verify roots",
            ],
            explanation: [
              "A quadratic expression has highest power 2 and can be written as $ax^2+bx+c$, where $a\\ne0$. Expanding two brackets uses the distributive law, and collecting like terms gives the standard form.",
              "For a monic trinomial $x^2+bx+c$, seek two numbers whose product is $c$ and whose sum is $b$. These numbers form the constants in the two brackets. Always check a factorisation by expanding it.",
              "To solve a product equal to zero, use the zero-product property: at least one factor must be zero. Set each linear factor equal to zero, solve both resulting equations, and state both roots. For quadratics that do not factor simply, the quadratic formula can be used.",
            ],
            keyFacts: [
              {
                title: "Quadratic form",
                statement: "$ax^2+bx+c=0$, where $a\\ne0$.",
              },
              {
                title: "Zero-product property",
                statement: "If $AB=0$, then $A=0$ or $B=0$.",
              },
              {
                title: "Quadratic formula",
                statement:
                  "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ for $ax^2+bx+c=0$.",
              },
            ],
            workedExample: {
              problem: "Solve $x^2-x-12=0$ by factorisation.",
              steps: [
                "Find two numbers with product $-12$ and sum $-1$: $-4$ and $3$",
                "$x^2-x-12=(x-4)(x+3)$",
                "$x-4=0$ or $x+3=0$",
                "$x=4$ or $x=-3$",
              ],
              answer: "$x=4$ or $x=-3$",
            },
            commonMistakes: [
              "Choosing factors with the correct product but the wrong sum",
              "Setting the whole quadratic equal to each factor without first factorising it",
              "Giving only one root of a quadratic equation",
            ],
            realLifeLink:
              "Quadratic equations model situations with a squared measurement, such as finding the dimensions of a rectangular school garden when its area and perimeter are related.",
          },
          questions: [
            {
              key: "g10-quad-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Expand $(x+2)(x+5)$.",
              answer: {
                type: "mcq",
                options: [
                  "$x^2+7x+10$",
                  "$x^2+10x+7$",
                  "$x^2+3x+10$",
                  "$2x^2+7x+10$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Distributive law",
                    statement:
                      "Multiply each term in one bracket by each term in the other bracket.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2+5x+2x+10=x^2+7x+10$.",
                    reasoning:
                      "The cross-products add to $7x$ and the constants multiply to 10.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x^2+7x+10$",
              },
            },
            {
              key: "g10-quad-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $x^2+9x+20$.",
              answer: { type: "text", accepted: ["(x+4)(x+5)", "(x+5)(x+4)"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Monic trinomial factorisation",
                    statement:
                      "For $x^2+bx+c$, choose factors of $c$ whose sum is $b$.",
                  },
                ],
                steps: [
                  {
                    working: "$4\\times5=20$ and $4+5=9$.",
                    reasoning:
                      "The two constants must produce the constant term and the coefficient of $x$.",
                    marks: "M1",
                  },
                  {
                    working: "$x^2+9x+20=(x+4)(x+5)$.",
                    reasoning: "The selected pair satisfies both conditions.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$(x+4)(x+5)$",
              },
            },
            {
              key: "g10-quad-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $x^2-7x+12=0$.",
              answer: {
                type: "mcq",
                options: [
                  "$x=3$ or $x=4$",
                  "$x=-3$ or $x=-4$",
                  "$x=2$ or $x=6$",
                  "$x=1$ or $x=12$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Zero-product property",
                    statement:
                      "If a product is zero, at least one of its factors is zero.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2-7x+12=(x-3)(x-4)$.",
                    reasoning:
                      "The factors multiply to 12 and their signed constants sum to $-7$.",
                    marks: "M1",
                  },
                  {
                    working: "$x=3$ or $x=4$.",
                    reasoning:
                      "Set each factor to zero and solve; both roots satisfy the equation.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=3$ or $x=4$",
              },
            },
            {
              key: "g10-quad-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A rectangular school garden has width $x$ metres and length $(x+3)$ metres. Its area is $40\\text{ m}^2$. Find the positive width.",
              answer: { type: "numeric", value: 5, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of rectangle",
                    statement: "$A=lw$.",
                  },
                  {
                    kind: "property",
                    title: "Zero-product property",
                    statement: "If $AB=0$, then $A=0$ or $B=0$.",
                  },
                ],
                steps: [
                  {
                    working: "$x(x+3)=40$, hence $x^2+3x-40=0$.",
                    reasoning:
                      "Area is length multiplied by width, and the equation is rearranged to zero.",
                    marks: "M1",
                  },
                  {
                    working: "$x^2+3x-40=(x+8)(x-5)=0$.",
                    reasoning:
                      "The factor constants multiply to $-40$ and add to 3.",
                    marks: "M1",
                  },
                  {
                    working: "$x=-8$ or $x=5$; reject the negative width.",
                    reasoning:
                      "A physical width must be positive, so only 5 is valid.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5\\text{ m}$",
              },
            },
          ],
        },
      ],
    },
  ],
};
