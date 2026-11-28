import type { GradeExtras } from "../../types.ts";

/** Additional Grade 10 concepts and sub-strands (part a). */
export const extras: GradeExtras = {
  "numbers-and-algebra": {
    concepts: {
      "real-numbers": [
        {
          slug: "operations-on-surds",
          title: "Adding, multiplying and expanding surds",
          summary:
            "Combine surds by simplifying first, multiply them using the product rule, and expand brackets containing surds.",
          lesson: {
            objectives: [
              "Add and subtract surds after simplifying them",
              "Multiply surds using $\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$",
              "Expand brackets containing surds, including conjugate pairs",
            ],
            explanation: [
              "Surds behave like algebraic terms. Just as $3x+2x=5x$, we can write $3\\sqrt{2}+2\\sqrt{2}=5\\sqrt{2}$, because the surds are identical (like surds). Unlike surds such as $\\sqrt{2}$ and $\\sqrt{3}$ cannot be merged. Always simplify each surd first, because $\\sqrt{8}$ and $\\sqrt{50}$ turn out to be like surds: $2\\sqrt{2}$ and $5\\sqrt{2}$.",
              "To multiply, use $\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$ and multiply any whole-number coefficients separately. In particular $\\sqrt{a}\\times\\sqrt{a}=a$, since squaring undoes the square root.",
              "Brackets are expanded exactly as in algebra: multiply every term in the first bracket by every term in the second. For a conjugate pair, $(a+\\sqrt{b})(a-\\sqrt{b})=a^2-b$; the middle terms cancel, leaving a rational number. This fact is the key to rationalising denominators.",
            ],
            keyFacts: [
              {
                title: "Product rule",
                statement:
                  "$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$ and $\\sqrt{a}\\times\\sqrt{a}=a$ for $a,b\\ge0$.",
              },
              {
                title: "Conjugates",
                statement:
                  "$(a+\\sqrt{b})(a-\\sqrt{b})=a^2-b$, which is rational.",
              },
              {
                title: "Like surds",
                statement:
                  "Only surds with the same radicand can be added or subtracted.",
              },
            ],
            workedExample: {
              problem: "Expand and simplify $(4+\\sqrt{3})(2-\\sqrt{3})$.",
              steps: [
                "Multiply each term: $4\\times2-4\\sqrt{3}+2\\sqrt{3}-\\sqrt{3}\\times\\sqrt{3}$",
                "$=8-4\\sqrt{3}+2\\sqrt{3}-3$",
                "Collect rational parts $8-3=5$ and surd parts $-4\\sqrt{3}+2\\sqrt{3}=-2\\sqrt{3}$",
              ],
              answer: "$5-2\\sqrt{3}$",
            },
            commonMistakes: [
              "Writing $\\sqrt{2}+\\sqrt{3}=\\sqrt{5}$",
              "Forgetting that $\\sqrt{3}\\times\\sqrt{3}=3$, not $\\sqrt{9}$ left unsimplified or $2\\sqrt{3}$",
              "Expanding $(a+\\sqrt{b})^2$ as $a^2+b$ and missing the middle term $2a\\sqrt{b}$",
            ],
            realLifeLink:
              "A rectangular shamba measuring $(3+\\sqrt{2})$ m by $(3-\\sqrt{2})$ m has area exactly $7\\text{ m}^2$, found without any decimals.",
          },
          questions: [
            {
              key: "g10xa-surd-ops-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Simplify $\\sqrt{2}\\times\\sqrt{8}$.",
              answer: {
                type: "mcq",
                options: ["$\\sqrt{10}$", "$4$", "$16$", "$2\\sqrt{2}$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Product rule",
                    statement:
                      "$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$ for non-negative $a,b$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sqrt{2}\\times\\sqrt{8}=\\sqrt{16}=4$.",
                    reasoning:
                      "Multiplying the radicands is allowed by the product rule; 16 is a perfect square.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$4$",
                examinerNotes: [
                  "Adding the radicands to get $\\sqrt{10}$ is a common error.",
                ],
              },
            },
            {
              key: "g10xa-surd-ops-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Expand and simplify $(3+\\sqrt{2})(3-\\sqrt{2})$.",
              answer: { type: "numeric", value: 7 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Conjugate pair",
                    statement: "$(a+\\sqrt{b})(a-\\sqrt{b})=a^2-b$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$9-3\\sqrt{2}+3\\sqrt{2}-\\sqrt{2}\\times\\sqrt{2}$ or $3^2-(\\sqrt{2})^2$.",
                    reasoning:
                      "Multiply every term in the first bracket by every term in the second.",
                    marks: "M1",
                  },
                  {
                    working: "$9-2=7$.",
                    reasoning: "The middle terms cancel and $(\\sqrt{2})^2=2$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$7$",
              },
            },
            {
              key: "g10xa-surd-ops-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Simplify $\\sqrt{50}+\\sqrt{18}-\\sqrt{8}$, giving your answer in the form $a\\sqrt{b}$.",
              answer: {
                type: "text",
                accepted: [
                  "6\\sqrt{2}",
                  "6\\sqrt2",
                  "6√2",
                  "6 root 2",
                  "6sqrt2",
                  "6sqrt(2)",
                  "6 \\sqrt{2}",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Extract square factors",
                    statement:
                      "$\\sqrt{a^2b}=a\\sqrt{b}$ for non-negative $a,b$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\sqrt{50}=5\\sqrt{2}$, $\\sqrt{18}=3\\sqrt{2}$, $\\sqrt{8}=2\\sqrt{2}$.",
                    reasoning:
                      "Simplify each surd so that they become like surds.",
                    marks: "M1",
                  },
                  {
                    working: "$5\\sqrt{2}+3\\sqrt{2}-2\\sqrt{2}=6\\sqrt{2}$.",
                    reasoning:
                      "Like surds are combined by adding their coefficients: $5+3-2=6$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6\\sqrt{2}$",
                examinerNotes: [
                  "Candidates must simplify each surd before combining.",
                ],
              },
            },
            {
              key: "g10xa-surd-ops-4",
              difficulty: "advanced",
              marks: 3,
              prompt: "Expand and simplify $(2+\\sqrt{3})^2$.",
              answer: {
                type: "mcq",
                options: [
                  "$7$",
                  "$7+2\\sqrt{3}$",
                  "$7+4\\sqrt{3}$",
                  "$10\\sqrt{3}$",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Expanding brackets",
                    statement:
                      "Each term of one bracket multiplies each term of the other; $(a+b)^2=a^2+2ab+b^2$.",
                  },
                  {
                    kind: "property",
                    title: "Square of a root",
                    statement: "$\\sqrt{3}\\times\\sqrt{3}=3$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$(2+\\sqrt{3})(2+\\sqrt{3})=4+2\\sqrt{3}+2\\sqrt{3}+\\sqrt{3}\\sqrt{3}$.",
                    reasoning:
                      "Write the square as a product of two identical brackets and multiply out.",
                    marks: "M1",
                  },
                  {
                    working: "$4+3=7$ and $2\\sqrt{3}+2\\sqrt{3}=4\\sqrt{3}$.",
                    reasoning:
                      "Replace $\\sqrt{3}\\times\\sqrt{3}$ by 3 and collect like terms.",
                    marks: "M1",
                  },
                  {
                    working: "$7+4\\sqrt{3}$.",
                    reasoning:
                      "The rational part and surd part cannot be combined further.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$7+4\\sqrt{3}$",
                examinerNotes: [
                  "Option $7$ comes from forgetting the middle term.",
                ],
              },
            },
          ],
        },
        {
          slug: "rationalising-denominators",
          title: "Rationalising denominators",
          summary:
            "Remove surds from the denominator of a fraction by multiplying by a suitable surd or conjugate.",
          lesson: {
            objectives: [
              "Rationalise denominators of the form $\\frac{a}{\\sqrt{b}}$",
              "Rationalise denominators of the form $\\frac{a}{b+\\sqrt{c}}$ using conjugates",
              "Simplify sums of surd fractions",
            ],
            explanation: [
              "A fraction is easier to evaluate and compare when its denominator is rational. To rationalise $\\frac{a}{\\sqrt{b}}$, multiply the numerator and denominator by $\\sqrt{b}$. This is the same as multiplying by 1, so the value does not change, but $\\sqrt{b}\\times\\sqrt{b}=b$ makes the denominator rational.",
              "When the denominator is a two-term expression such as $3-\\sqrt{2}$, multiplying by $\\sqrt{2}$ does not help. Instead multiply top and bottom by the conjugate $3+\\sqrt{2}$. By the difference of two squares the denominator becomes $9-2=7$, with no surd.",
              "After rationalising, always simplify the result and check that the denominator is rational. When adding fractions with conjugate denominators, the denominators combine to a rational number, often giving a neat answer.",
            ],
            keyFacts: [
              {
                title: "Single surd",
                statement: "$\\frac{a}{\\sqrt{b}}=\\frac{a\\sqrt{b}}{b}$.",
              },
              {
                title: "Conjugate method",
                statement:
                  "Multiply by the conjugate: the denominator becomes $p^2-q$ for $p\\pm\\sqrt{q}$.",
              },
            ],
            workedExample: {
              problem: "Rationalise $\\frac{4}{3+\\sqrt{5}}$.",
              steps: [
                "Multiply top and bottom by the conjugate $3-\\sqrt{5}$",
                "Numerator: $4(3-\\sqrt{5})=12-4\\sqrt{5}$",
                "Denominator: $9-5=4$",
                "Divide: $\\frac{12-4\\sqrt{5}}{4}=3-\\sqrt{5}$",
              ],
              answer: "$3-\\sqrt{5}$",
            },
            commonMistakes: [
              "Multiplying only the denominator and not the numerator",
              "Using $3+\\sqrt{5}$ itself instead of the conjugate $3-\\sqrt{5}$",
              "Getting the denominator wrong by squaring each term: $(3+\\sqrt{5})(3-\\sqrt{5})\\ne9+5$",
            ],
            realLifeLink:
              "Engineers and surveyors keep answers in rationalised form so lengths like $\\frac{10}{\\sqrt{2}}=5\\sqrt{2}$ m can be compared and measured easily.",
          },
          questions: [
            {
              key: "g10xa-rationalise-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Rationalise the denominator of $\\frac{6}{\\sqrt{3}}$.",
              answer: {
                type: "mcq",
                options: [
                  "$3\\sqrt{2}$",
                  "$6\\sqrt{3}$",
                  "$2$",
                  "$2\\sqrt{3}$",
                ],
                correctIndex: 3,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equivalent fractions",
                    statement:
                      "Multiplying numerator and denominator by the same non-zero number does not change the value.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{6}{\\sqrt{3}}\\times\\frac{\\sqrt{3}}{\\sqrt{3}}=\\frac{6\\sqrt{3}}{3}=2\\sqrt{3}$.",
                    reasoning:
                      "$\\sqrt{3}\\times\\sqrt{3}=3$ makes the denominator rational.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$2\\sqrt{3}$",
              },
            },
            {
              key: "g10xa-rationalise-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Rationalise the denominator of $\\frac{1}{\\sqrt{5}-2}$.",
              answer: {
                type: "text",
                accepted: [
                  "\\sqrt{5}+2",
                  "2+\\sqrt{5}",
                  "\\sqrt5+2",
                  "2+\\sqrt5",
                  "√5+2",
                  "2+√5",
                  "sqrt5+2",
                  "2+sqrt5",
                  "\\sqrt{5} + 2",
                  "2 + \\sqrt{5}",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Conjugate pair",
                    statement: "$(a-\\sqrt{b})(a+\\sqrt{b})=a^2-b$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{1}{\\sqrt{5}-2}\\times\\frac{\\sqrt{5}+2}{\\sqrt{5}+2}=\\frac{\\sqrt{5}+2}{5-4}$.",
                    reasoning:
                      "Multiply by the conjugate so the denominator becomes a difference of two squares.",
                    marks: "M1",
                  },
                  {
                    working: "$=\\sqrt{5}+2$.",
                    reasoning: "The denominator equals 1.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\sqrt{5}+2$",
              },
            },
            {
              key: "g10xa-rationalise-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Evaluate $\\frac{6}{3-\\sqrt{3}}$ correct to 2 decimal places.",
              answer: { type: "numeric", value: 4.73, tolerance: 0.01 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Conjugate pair",
                    statement: "$(3-\\sqrt{3})(3+\\sqrt{3})=9-3=6$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{6(3+\\sqrt{3})}{(3-\\sqrt{3})(3+\\sqrt{3})}=\\frac{6(3+\\sqrt{3})}{6}=3+\\sqrt{3}$.",
                    reasoning:
                      "Rationalising gives an exact simple form to evaluate.",
                    marks: "M1",
                  },
                  {
                    working: "$3+1.7321=4.73$.",
                    reasoning:
                      "Substitute $\\sqrt{3}\\approx1.7321$ and round to 2 decimal places.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4.73$",
              },
            },
            {
              key: "g10xa-rationalise-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Simplify $\\frac{1}{2+\\sqrt{3}}+\\frac{1}{2-\\sqrt{3}}$.",
              answer: {
                type: "mcq",
                options: ["$2$", "$4$", "$\\frac{1}{4}$", "$4\\sqrt{3}$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Conjugate pair",
                    statement: "$(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$.",
                  },
                  {
                    kind: "principle",
                    title: "Adding fractions",
                    statement: "Use a common denominator, then add numerators.",
                  },
                ],
                steps: [
                  {
                    working: "Common denominator $(2+\\sqrt{3})(2-\\sqrt{3})$.",
                    reasoning:
                      "Adding fractions requires a common denominator.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{(2-\\sqrt{3})+(2+\\sqrt{3})}{4-3}$.",
                    reasoning:
                      "The denominator is a difference of two squares and is rational.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{4}{1}=4$.",
                    reasoning: "The surd terms $\\pm\\sqrt{3}$ cancel.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4$",
              },
            },
          ],
        },
        {
          slug: "recurring-decimals-as-fractions",
          title: "Recurring decimals as fractions",
          summary:
            "Convert recurring decimals to exact fractions by multiplying by powers of 10 and subtracting.",
          lesson: {
            objectives: [
              "Recognise recurring decimals and dot notation",
              "Convert pure recurring decimals to fractions",
              "Convert mixed recurring decimals to fractions in lowest terms",
            ],
            explanation: [
              "A recurring decimal has a digit or block of digits that repeats forever, shown by dots, for example $0.\\dot{3}=0.333\\ldots$ and $0.\\dot{4}\\dot{5}=0.4545\\ldots$. Every recurring decimal is rational, so it can be written as a fraction.",
              "Let $x$ equal the decimal. Multiply by a power of 10 that shifts the decimal point by one full repeating block (10 for one digit, 100 for two digits). Subtracting the original equation cancels the endless repeating part, leaving an ordinary equation.",
              "For a mixed decimal such as $0.1\\dot{6}$, first multiply to bring the repeating part just after the point, then multiply again by the block length. Subtract the two results so the repeating tails cancel. Finally, simplify the fraction to lowest terms.",
            ],
            keyFacts: [
              {
                title: "Pure recurring shortcut",
                statement:
                  "$0.\\dot{a}\\dot{b}=\\frac{ab}{99}$; one repeating digit gives denominator 9.",
              },
              {
                title: "Why subtract",
                statement:
                  "Subtracting two multiples of $x$ with identical tails removes the infinite part.",
              },
            ],
            workedExample: {
              problem:
                "Express $0.\\dot{7}\\dot{2}$ as a fraction in lowest terms.",
              steps: [
                "Let $x=0.7272\\ldots$",
                "$100x=72.7272\\ldots$",
                "$100x-x=72$, so $99x=72$",
                "$x=\\frac{72}{99}=\\frac{8}{11}$",
              ],
              answer: "$\\frac{8}{11}$",
            },
            commonMistakes: [
              "Multiplying by 10 when two digits repeat, so the tails do not line up",
              "Forgetting to simplify the fraction",
              "Treating $0.\\dot{3}$ as $\\frac{3}{10}$",
            ],
            realLifeLink:
              "Sharing KSh 100 equally among 3 people gives KSh $33.\\dot{3}$ each, a recurring decimal that is exactly one third of the money.",
          },
          questions: [
            {
              key: "g10xa-recurring-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which fraction equals $0.\\dot{6}$?",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{6}{10}$",
                  "$\\frac{3}{5}$",
                  "$\\frac{2}{3}$",
                  "$\\frac{6}{99}$",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Recurring decimal conversion",
                    statement:
                      "Multiply by $10$ for one repeating digit and subtract.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$10x-x=6$, so $9x=6$ and $x=\\frac{6}{9}=\\frac{2}{3}$.",
                    reasoning:
                      "One repeating digit gives denominator 9; simplify to lowest terms.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\frac{2}{3}$",
                examinerNotes: [
                  "$\\frac{6}{10}$ is the terminating decimal $0.6$.",
                ],
              },
            },
            {
              key: "g10xa-recurring-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Express $0.\\dot{4}\\dot{5}$ as a fraction in its lowest terms.",
              answer: {
                type: "text",
                accepted: ["5/11", "\\frac{5}{11}", "\\frac5{11}", "5 / 11"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Recurring decimal conversion",
                    statement:
                      "Multiply by $10^n$ for an $n$-digit repeating block, then subtract the original.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$x=0.4545\\ldots$, $100x=45.4545\\ldots$, so $99x=45$.",
                    reasoning:
                      "Two digits repeat, so multiply by 100 to align the tails, then subtract.",
                    marks: "M1",
                  },
                  {
                    working: "$x=\\frac{45}{99}=\\frac{5}{11}$.",
                    reasoning: "Divide numerator and denominator by 9.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{5}{11}$",
              },
            },
            {
              key: "g10xa-recurring-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Write $0.\\dot{2}\\dot{7}$ as a fraction $\\frac{p}{q}$ in lowest terms. Find $p+q$.",
              answer: { type: "numeric", value: 14 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Recurring decimal conversion",
                    statement:
                      "A two-digit repeating block gives denominator 99 before simplifying.",
                  },
                ],
                steps: [
                  {
                    working: "$99x=27$, so $x=\\frac{27}{99}=\\frac{3}{11}$.",
                    reasoning: "Lowest terms: divide both by 9.",
                    marks: "M1",
                  },
                  {
                    working: "$p+q=3+11=14$.",
                    reasoning: "Use the simplified numerator and denominator.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$14$",
              },
            },
            {
              key: "g10xa-recurring-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Express $2.3\\dot{4}$ as an improper fraction in lowest terms.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{234}{99}$",
                  "$\\frac{211}{90}$",
                  "$\\frac{211}{99}$",
                  "$\\frac{117}{50}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Mixed recurring decimals",
                    statement:
                      "Create two multiples of $x$ with identical recurring tails, then subtract.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$x=2.3444\\ldots$, $10x=23.444\\ldots$, $100x=234.444\\ldots$.",
                    reasoning:
                      "Only one digit repeats, so the tails align after multiplying by 10 and by 100.",
                    marks: "M1",
                  },
                  {
                    working: "$100x-10x=234-23$, so $90x=211$.",
                    reasoning: "Subtracting cancels the repeating tail.",
                    marks: "M1",
                  },
                  {
                    working: "$x=\\frac{211}{90}$, already in lowest terms.",
                    reasoning: "211 is prime, so no common factor with 90.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{211}{90}$",
                examinerNotes: [
                  "$\\frac{117}{50}$ is the terminating decimal $2.34$.",
                ],
              },
            },
          ],
        },
      ],
      "indices-and-logarithms": [
        {
          slug: "exponential-equations",
          title: "Solving exponential equations",
          summary:
            "Solve equations with the unknown in the index by writing both sides with a common base.",
          lesson: {
            objectives: [
              "Express numbers as powers of a common base",
              "Equate indices to solve simple exponential equations",
              "Solve equations that reduce to quadratics in $2^x$",
            ],
            explanation: [
              "In an exponential equation the unknown appears in the index. The method relies on the fact that if $a^m=a^n$ with $a>0$ and $a\\ne1$, then $m=n$, because the power function is one-to-one. So we rewrite both sides with the same base and equate the indices.",
              "For $2^{x+1}=32$ write $32=2^5$ so $x+1=5$ and $x=4$. For $9^x=27$ both are powers of 3: $(3^2)^x=3^3$, so $3^{2x}=3^3$ and $2x=3$, giving $x=\\frac{3}{2}$. Use the index laws $(a^m)^n=a^{mn}$ and $a^{-n}=\\frac{1}{a^n}$.",
              "Some equations, like $2^{2x}-5\\times2^x+4=0$, are quadratics in disguise. Let $y=2^x$, solve the quadratic, then convert back using $2^x=y$. Remember $2^x$ is always positive, so negative values of $y$ give no solution.",
            ],
            keyFacts: [
              {
                title: "Equal bases",
                statement: "If $a^m=a^n$ with $a>0,a\\ne1$, then $m=n$.",
              },
              { title: "Power of a power", statement: "$(a^m)^n=a^{mn}$." },
              {
                title: "Negative index",
                statement: "$a^{-n}=\\frac{1}{a^n}$.",
              },
            ],
            workedExample: {
              problem: "Solve $8^{x}=\\frac{1}{4}$.",
              steps: [
                "Write both sides as powers of 2: $(2^3)^x=2^{-2}$",
                "$2^{3x}=2^{-2}$",
                "Equate indices: $3x=-2$",
              ],
              answer: "$x=-\\frac{2}{3}$",
            },
            commonMistakes: [
              "Dividing the bases, for example solving $9^x=27$ as $x=3$ by treating 9 and 27 as equal bases",
              "Forgetting to multiply the index when removing a bracket: $(3^2)^x=3^{2x}$, not $3^{x+2}$",
              "Not rejecting $2^x=-1$ or other negative values",
            ],
            realLifeLink:
              "A Kenyan sacco balance that doubles each year follows $2^x$; solving $2^x=32$ tells how many years until it grows 32 times.",
          },
          questions: [
            {
              key: "g10xa-exp-eq-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Solve $2^{x+1}=32$.",
              answer: { type: "numeric", value: 4 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equal bases",
                    statement: "If $a^m=a^n$ then $m=n$.",
                  },
                ],
                steps: [
                  {
                    working: "$2^{x+1}=2^5$, so $x+1=5$ and $x=4$.",
                    reasoning: "Write 32 as $2^5$ and equate the indices.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x=4$",
              },
            },
            {
              key: "g10xa-exp-eq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $9^x=27$.",
              answer: {
                type: "mcq",
                options: [
                  "$3$",
                  "$\\frac{1}{3}$",
                  "$\\frac{3}{2}$",
                  "$\\frac{2}{3}$",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Power of a power",
                    statement: "$(a^m)^n=a^{mn}$.",
                  },
                  {
                    kind: "law",
                    title: "Equal bases",
                    statement: "If $a^m=a^n$ then $m=n$.",
                  },
                ],
                steps: [
                  {
                    working: "$(3^2)^x=3^3$, so $3^{2x}=3^3$.",
                    reasoning: "Express 9 and 27 as powers of 3.",
                    marks: "M1",
                  },
                  {
                    working: "$2x=3$, so $x=\\frac{3}{2}$.",
                    reasoning: "Equate the indices.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=\\frac{3}{2}$",
                examinerNotes: [
                  "$x=\\frac{2}{3}$ comes from inverting the index equation.",
                ],
              },
            },
            {
              key: "g10xa-exp-eq-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $4^x=\\frac{1}{8}$.",
              answer: {
                type: "text",
                accepted: [
                  "-3/2",
                  "-1.5",
                  "x=-3/2",
                  "x = -3/2",
                  "x=-1.5",
                  "x = -1.5",
                  "-\\frac{3}{2}",
                  "x=-\\frac{3}{2}",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Negative index",
                    statement: "$a^{-n}=\\frac{1}{a^n}$.",
                  },
                  {
                    kind: "law",
                    title: "Equal bases",
                    statement: "If $a^m=a^n$ then $m=n$.",
                  },
                ],
                steps: [
                  {
                    working: "$(2^2)^x=2^{-3}$, so $2^{2x}=2^{-3}$.",
                    reasoning: "Write $4=2^2$ and $\\frac{1}{8}=2^{-3}$.",
                    marks: "M1",
                  },
                  {
                    working: "$2x=-3$, so $x=-\\frac{3}{2}$.",
                    reasoning: "Equate indices and solve.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=-\\frac{3}{2}$",
              },
            },
            {
              key: "g10xa-exp-eq-4",
              difficulty: "advanced",
              marks: 3,
              prompt: "Solve $2^{2x}-5\\times2^{x}+4=0$.",
              answer: {
                type: "text",
                accepted: [
                  "x=0 or x=2",
                  "x = 0 or x = 2",
                  "0, 2",
                  "0 and 2",
                  "x=0, x=2",
                  "2, 0",
                  "x=2 or x=0",
                  "x = 2 or x = 0",
                  "0 or 2",
                  "2 or 0",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Substitution",
                    statement:
                      "Let $y=2^x$ so that $2^{2x}=y^2$, giving a quadratic in $y$.",
                  },
                ],
                steps: [
                  {
                    working: "$y^2-5y+4=0$ where $y=2^x$.",
                    reasoning:
                      "$2^{2x}=(2^x)^2$ turns the equation into a quadratic.",
                    marks: "M1",
                  },
                  {
                    working: "$(y-1)(y-4)=0$, so $y=1$ or $y=4$.",
                    reasoning: "Factorise to find the values of $y$.",
                    marks: "M1",
                  },
                  {
                    working: "$2^x=1$ gives $x=0$; $2^x=4$ gives $x=2$.",
                    reasoning:
                      "Convert back to $x$ using equal bases; both $y$ values are positive so both are valid.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=0$ or $x=2$",
              },
            },
          ],
        },
        {
          slug: "laws-of-logarithms",
          title: "Laws of logarithms",
          summary:
            "Combine and split logarithms using the product, quotient and power laws.",
          lesson: {
            objectives: [
              "State the product, quotient and power laws of logarithms",
              "Simplify and evaluate logarithmic expressions",
              "Express several logarithms as a single logarithm",
            ],
            explanation: [
              "A logarithm is an index: $\\log_a N=x$ means $a^x=N$. Because logarithms are indices, the index laws turn into logarithm laws. Multiplying numbers adds their indices, so $\\log_a(MN)=\\log_a M+\\log_a N$.",
              "Dividing subtracts indices: $\\log_a\\frac{M}{N}=\\log_a M-\\log_a N$. Raising to a power multiplies the index: $\\log_a M^k=k\\log_a M$. Also $\\log_a a=1$ and $\\log_a1=0$. All laws need the same base and positive arguments.",
              "To combine logs into one, first move coefficients into powers, then use the product law for addition and quotient law for subtraction. To evaluate, combine until the argument is a power of the base.",
            ],
            keyFacts: [
              {
                title: "Product law",
                statement: "$\\log_a(MN)=\\log_a M+\\log_a N$.",
              },
              {
                title: "Quotient law",
                statement: "$\\log_a\\frac{M}{N}=\\log_a M-\\log_a N$.",
              },
              { title: "Power law", statement: "$\\log_a M^k=k\\log_a M$." },
            ],
            workedExample: {
              problem: "Evaluate $\\log_2 40-\\log_2 5$.",
              steps: [
                "Use the quotient law: $\\log_2\\frac{40}{5}$",
                "$=\\log_2 8$",
                "Since $2^3=8$, the value is 3",
              ],
              answer: "$3$",
            },
            commonMistakes: [
              "Writing $\\log(M+N)=\\log M+\\log N$",
              "Writing $\\log M-\\log N=\\frac{\\log M}{\\log N}$ instead of $\\log\\frac{M}{N}$",
              "Applying the power law to only part of the argument, for example $2\\log a\\ne\\log 2a$",
            ],
            realLifeLink:
              "The Richter scale for earthquakes is logarithmic, so adding 1 to a magnitude multiplies the ground motion by 10.",
          },
          questions: [
            {
              key: "g10xa-log-laws-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Evaluate $\\log_{10}4+\\log_{10}25$.",
              answer: {
                type: "mcq",
                options: ["$\\log_{10}29$", "$2$", "$10$", "$100$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Product law",
                    statement: "$\\log_a M+\\log_a N=\\log_a(MN)$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\log_{10}(4\\times25)=\\log_{10}100=2$.",
                    reasoning: "Add logs by multiplying arguments; $10^2=100$.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$2$",
              },
            },
            {
              key: "g10xa-log-laws-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $\\log_3 54-\\log_3 2$.",
              answer: { type: "numeric", value: 3 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Quotient law",
                    statement: "$\\log_a M-\\log_a N=\\log_a\\frac{M}{N}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\log_3\\frac{54}{2}=\\log_3 27$.",
                    reasoning: "Subtracting logs divides the arguments.",
                    marks: "M1",
                  },
                  {
                    working: "$3^3=27$, so the value is 3.",
                    reasoning:
                      "A logarithm is the index to which the base is raised.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3$",
              },
            },
            {
              key: "g10xa-log-laws-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Express $2\\log a+3\\log b-\\log c$ as a single logarithm.",
              answer: {
                type: "mcq",
                options: [
                  "$\\log\\frac{6ab}{c}$",
                  "$\\log(a^2+b^3-c)$",
                  "$\\log\\frac{a^2c}{b^3}$",
                  "$\\log\\frac{a^2b^3}{c}$",
                ],
                correctIndex: 3,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Power law",
                    statement: "$k\\log M=\\log M^k$.",
                  },
                  {
                    kind: "law",
                    title: "Product and quotient laws",
                    statement:
                      "Addition multiplies arguments; subtraction divides them.",
                  },
                ],
                steps: [
                  {
                    working: "$\\log a^2+\\log b^3-\\log c$.",
                    reasoning: "Move coefficients into powers first.",
                    marks: "M1",
                  },
                  {
                    working: "$\\log\\frac{a^2b^3}{c}$.",
                    reasoning: "Add means multiply, subtract means divide.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\log\\frac{a^2b^3}{c}$",
              },
            },
            {
              key: "g10xa-log-laws-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Given that $\\log_2 3=1.585$, find $\\log_2 24$ correct to 3 decimal places.",
              answer: { type: "numeric", value: 4.585, tolerance: 0.001 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Product law",
                    statement: "$\\log_a(MN)=\\log_a M+\\log_a N$.",
                  },
                  {
                    kind: "property",
                    title: "Log of the base power",
                    statement: "$\\log_2 2^k=k$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$24=8\\times3$, so $\\log_2 24=\\log_2 8+\\log_2 3$.",
                    reasoning:
                      "Split 24 into a power of 2 and the known value 3.",
                    marks: "M1",
                  },
                  {
                    working: "$\\log_2 8=3$.",
                    reasoning: "Since $2^3=8$.",
                    marks: "B1",
                  },
                  {
                    working: "$3+1.585=4.585$.",
                    reasoning: "Add the two logarithms.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4.585$",
              },
            },
          ],
        },
        {
          slug: "solving-logarithmic-equations",
          title: "Solving logarithmic equations",
          summary:
            "Solve equations containing logarithms by converting to index form and checking validity.",
          lesson: {
            objectives: [
              "Convert between logarithmic and index form",
              "Combine logarithms with the laws before solving",
              "Reject solutions that make a logarithm's argument non-positive",
            ],
            explanation: [
              "The definition $\\log_a N=x\\iff a^x=N$ is the main tool. If the equation has a single logarithm, such as $\\log_3(x+1)=2$, convert to index form: $x+1=3^2=9$, so $x=8$.",
              "If the equation has several logarithms, use the laws to combine them into one logarithm on each side. Then either convert to index form, or, when both sides are single logs of the same base, equate arguments.",
              "A logarithm is only defined for positive arguments. After solving, always substitute back and reject any value that makes an argument zero or negative. This is why quadratics from log equations often give one valid and one extraneous root.",
            ],
            keyFacts: [
              { title: "Definition", statement: "$\\log_a N=x\\iff a^x=N$." },
              {
                title: "Domain",
                statement: "$\\log_a N$ exists only if $N>0$.",
              },
              {
                title: "Same-base equality",
                statement: "If $\\log_a M=\\log_a N$ then $M=N$.",
              },
            ],
            workedExample: {
              problem: "Solve $\\log_2(x+3)+\\log_2(x-3)=4$.",
              steps: [
                "Product law: $\\log_2(x+3)(x-3)=4$",
                "Index form: $x^2-9=2^4=16$",
                "$x^2=25$, so $x=5$ or $x=-5$",
                "For $x=-5$ the arguments are negative, so reject it",
              ],
              answer: "$x=5$",
            },
            commonMistakes: [
              "Forgetting to check the domain and keeping a negative root",
              "Converting $\\log_a N=x$ wrongly to $N^x=a$",
              "Splitting $\\log(x+3)$ as $\\log x+\\log 3$",
            ],
            realLifeLink:
              "Finding how many years a deposit at compound interest needs to reach a target amount leads to equations that are solved with logarithms.",
          },
          questions: [
            {
              key: "g10xa-log-eq-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Solve $\\log_2 x=5$.",
              answer: { type: "numeric", value: 32 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Logarithm",
                    statement: "$\\log_a N=x\\iff a^x=N$.",
                  },
                ],
                steps: [
                  {
                    working: "$x=2^5=32$.",
                    reasoning: "Convert from logarithmic form to index form.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$x=32$",
              },
            },
            {
              key: "g10xa-log-eq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $\\log_3(x+1)=2$.",
              answer: { type: "text", accepted: ["8", "x=8", "x = 8"] },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Logarithm",
                    statement: "$\\log_a N=x\\iff a^x=N$.",
                  },
                ],
                steps: [
                  {
                    working: "$x+1=3^2=9$.",
                    reasoning: "Convert to index form.",
                    marks: "M1",
                  },
                  {
                    working: "$x=8$.",
                    reasoning:
                      "Subtract 1; check $x+1=9>0$ so the log is defined.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=8$",
              },
            },
            {
              key: "g10xa-log-eq-3",
              difficulty: "advanced",
              marks: 3,
              prompt: "Solve $\\log_{10}x+\\log_{10}(x-3)=1$.",
              answer: { type: "numeric", value: 5 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Product law",
                    statement: "$\\log M+\\log N=\\log(MN)$.",
                  },
                  {
                    kind: "principle",
                    title: "Domain",
                    statement: "Arguments of logarithms must be positive.",
                  },
                ],
                steps: [
                  {
                    working: "$\\log_{10}x(x-3)=1$, so $x^2-3x=10$.",
                    reasoning:
                      "Combine the logs, then convert to index form: $10^1=10$.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$x^2-3x-10=0$, $(x-5)(x+2)=0$, so $x=5$ or $x=-2$.",
                    reasoning: "Solve the quadratic by factorising.",
                    marks: "M1",
                  },
                  {
                    working: "Reject $x=-2$; $x=5$.",
                    reasoning:
                      "$\\log_{10}(-2)$ is undefined, so only $x=5$ is valid.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=5$",
                examinerNotes: [
                  "Marks for the final answer require the rejection of $x=-2$.",
                ],
              },
            },
            {
              key: "g10xa-log-eq-4",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $\\log_2(x+6)-\\log_2 x=2$.",
              answer: {
                type: "mcq",
                options: ["$x=1$", "$x=2$", "$x=3$", "$x=6$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Quotient law",
                    statement: "$\\log M-\\log N=\\log\\frac{M}{N}$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\log_2\\frac{x+6}{x}=2$, so $\\frac{x+6}{x}=4$.",
                    reasoning:
                      "Combine logs, then convert to index form: $2^2=4$.",
                    marks: "M1",
                  },
                  {
                    working: "$x+6=4x$, so $x=2$.",
                    reasoning:
                      "Multiply by $x$ and solve; $x=2>0$ so both logs are defined.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=2$",
              },
            },
          ],
        },
      ],
      "quadratic-expressions-and-equations": [
        {
          slug: "difference-of-squares-and-perfect-squares",
          title: "Difference of two squares and perfect squares",
          summary:
            "Recognise and factorise special quadratic expressions quickly.",
          lesson: {
            objectives: [
              "Factorise $a^2-b^2$ as $(a-b)(a+b)$",
              "Recognise and factorise perfect-square trinomials",
              "Factorise fully by taking out common factors first",
            ],
            explanation: [
              "Expanding $(a-b)(a+b)$ gives $a^2-b^2$, since the middle terms $+ab$ and $-ab$ cancel. Reading this backwards, any difference of two squares factorises at once. For example $9x^2-16=(3x)^2-4^2=(3x-4)(3x+4)$. A sum of two squares does not factorise over the real numbers.",
              "Expanding $(a+b)^2$ gives $a^2+2ab+b^2$, and $(a-b)^2=a^2-2ab+b^2$. A trinomial is a perfect square if the first and last terms are squares and the middle term is twice the product of their roots. So $4x^2-20x+25=(2x-5)^2$ because $2\\times2x\\times5=20x$.",
              "Always look for a common factor first: $3x^2-75=3(x^2-25)=3(x-5)(x+5)$. The pattern also speeds up arithmetic: $53^2-47^2=(53-47)(53+47)=6\\times100=600$.",
            ],
            keyFacts: [
              {
                title: "Difference of squares",
                statement: "$a^2-b^2=(a-b)(a+b)$.",
              },
              {
                title: "Perfect squares",
                statement: "$a^2\\pm2ab+b^2=(a\\pm b)^2$.",
              },
              {
                title: "Check",
                statement:
                  "Middle term of a perfect square is twice the product of the square roots of the outer terms.",
              },
            ],
            workedExample: {
              problem: "Factorise $25x^2-30x+9$.",
              steps: [
                "$25x^2=(5x)^2$ and $9=3^2$",
                "Middle term: $2\\times5x\\times3=30x$, so it is a perfect square",
                "Signs: middle term is negative, so $(5x-3)^2$",
              ],
              answer: "$(5x-3)^2$",
            },
            commonMistakes: [
              "Writing $a^2-b^2=(a-b)^2$",
              "Trying to factorise $x^2+16$ as $(x+4)(x-4)$",
              "Forgetting to remove a common factor first, leaving the answer not fully factorised",
            ],
            realLifeLink:
              "A square plot of side $x$ m with a smaller square of side 3 m fenced off has remaining area $x^2-9=(x-3)(x+3)$ square metres.",
          },
          questions: [
            {
              key: "g10xa-squares-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Factorise $x^2-49$.",
              answer: {
                type: "mcq",
                options: [
                  "$(x-7)^2$",
                  "$(x-7)(x+7)$",
                  "$(x+7)^2$",
                  "$(x-49)(x+1)$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Difference of squares",
                    statement: "$a^2-b^2=(a-b)(a+b)$.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2-7^2=(x-7)(x+7)$.",
                    reasoning:
                      "49 is $7^2$, so the expression is a difference of two squares.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$(x-7)(x+7)$",
              },
            },
            {
              key: "g10xa-squares-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $9x^2-16$.",
              answer: {
                type: "text",
                accepted: [
                  "(3x-4)(3x+4)",
                  "(3x+4)(3x-4)",
                  "(3x - 4)(3x + 4)",
                  "(3x + 4)(3x - 4)",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Difference of squares",
                    statement: "$a^2-b^2=(a-b)(a+b)$.",
                  },
                ],
                steps: [
                  {
                    working: "$9x^2-16=(3x)^2-4^2$.",
                    reasoning: "Identify both terms as perfect squares.",
                    marks: "M1",
                  },
                  {
                    working: "$(3x-4)(3x+4)$.",
                    reasoning: "Apply $a^2-b^2=(a-b)(a+b)$ with $a=3x,b=4$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$(3x-4)(3x+4)$",
              },
            },
            {
              key: "g10xa-squares-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The expression $x^2+kx+36$, with $k>0$, is a perfect square. Find $k$.",
              answer: { type: "numeric", value: 12 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Perfect square",
                    statement: "$(x+b)^2=x^2+2bx+b^2$.",
                  },
                ],
                steps: [
                  {
                    working: "$b^2=36$, so $b=6$ (taking $b>0$ since $k>0$).",
                    reasoning:
                      "The last term of a perfect square is the square of $b$.",
                    marks: "M1",
                  },
                  {
                    working: "$k=2b=12$.",
                    reasoning: "The middle coefficient is twice $b$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$k=12$",
              },
            },
            {
              key: "g10xa-squares-4",
              difficulty: "advanced",
              marks: 3,
              prompt: "Factorise $3x^2-75$ completely.",
              answer: {
                type: "text",
                accepted: [
                  "3(x-5)(x+5)",
                  "3(x+5)(x-5)",
                  "3(x - 5)(x + 5)",
                  "3(x + 5)(x - 5)",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Common factor first",
                    statement:
                      "Remove the highest common factor before looking for patterns.",
                  },
                  {
                    kind: "formula",
                    title: "Difference of squares",
                    statement: "$a^2-b^2=(a-b)(a+b)$.",
                  },
                ],
                steps: [
                  {
                    working: "$3(x^2-25)$.",
                    reasoning: "3 is a common factor of both terms.",
                    marks: "M1",
                  },
                  {
                    working: "$x^2-25=x^2-5^2$.",
                    reasoning: "The bracket is a difference of two squares.",
                    marks: "M1",
                  },
                  {
                    working: "$3(x-5)(x+5)$.",
                    reasoning:
                      "Apply the formula; the expression is now fully factorised.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3(x-5)(x+5)$",
                examinerNotes: [
                  "Leaving $(3x-15)(x+5)$ is not fully factorised.",
                ],
              },
            },
          ],
        },
        {
          slug: "completing-the-square",
          title: "Completing the square",
          summary:
            "Rewrite quadratics in the form $(x+p)^2+q$ and use it to solve equations and area problems.",
          lesson: {
            objectives: [
              "Write $x^2+bx+c$ in the form $(x+p)^2+q$",
              "Solve quadratic equations by completing the square",
              "Form and solve quadratic equations from area problems",
            ],
            explanation: [
              "Since $(x+p)^2=x^2+2px+p^2$, a quadratic $x^2+bx$ becomes a perfect square if we add $\\left(\\frac{b}{2}\\right)^2$. So $x^2+bx=\\left(x+\\frac{b}{2}\\right)^2-\\left(\\frac{b}{2}\\right)^2$. We subtract the same amount to keep the value unchanged.",
              "To solve $x^2+4x-1=0$, write $(x+2)^2-4-1=0$, so $(x+2)^2=5$. Taking square roots (both signs) gives $x+2=\\pm\\sqrt{5}$ and $x=-2\\pm\\sqrt{5}$. This works even when the quadratic does not factorise.",
              "Word problems often give a quadratic. If a rectangle is $5$ m longer than it is wide, with width $x$, and area is $84\\text{ m}^2$, then $x(x+5)=84$. Complete the square or factorise, and reject any negative length.",
            ],
            keyFacts: [
              {
                title: "Completing the square",
                statement:
                  "$x^2+bx+c=\\left(x+\\frac{b}{2}\\right)^2+c-\\frac{b^2}{4}$.",
              },
              {
                title: "Square roots",
                statement:
                  "$(x+p)^2=k$ gives $x=-p\\pm\\sqrt{k}$ when $k\\ge0$.",
              },
            ],
            workedExample: {
              problem: "Solve $x^2-6x+2=0$ leaving the answer in surd form.",
              steps: [
                "Complete the square: $(x-3)^2-9+2=0$",
                "$(x-3)^2=7$",
                "$x-3=\\pm\\sqrt{7}$",
              ],
              answer: "$x=3\\pm\\sqrt{7}$",
            },
            commonMistakes: [
              "Adding $\\frac{b}{2}$ instead of $\\left(\\frac{b}{2}\\right)^2$",
              "Forgetting to subtract the same quantity to balance the expression",
              "Losing the negative root when taking the square root",
            ],
            realLifeLink:
              "Farmers marking a rectangular shamba whose length exceeds its width by a fixed amount use such equations to find the dimensions from the area.",
          },
          questions: [
            {
              key: "g10xa-complete-sq-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Write $x^2+6x$ in the form $(x+p)^2+q$.",
              answer: {
                type: "mcq",
                options: [
                  "$(x+6)^2-36$",
                  "$(x+3)^2+9$",
                  "$(x+3)^2-9$",
                  "$(x+3)^2-3$",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Completing the square",
                    statement:
                      "$x^2+bx=\\left(x+\\frac{b}{2}\\right)^2-\\frac{b^2}{4}$.",
                  },
                ],
                steps: [
                  {
                    working: "$(x+3)^2-3^2=(x+3)^2-9$.",
                    reasoning:
                      "Half of 6 is 3; subtract its square to cancel the extra 9 created.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$(x+3)^2-9$",
              },
            },
            {
              key: "g10xa-complete-sq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Express $x^2-8x+5$ in the form $(x+a)^2+b$.",
              answer: {
                type: "text",
                accepted: [
                  "(x-4)^2-11",
                  "(x - 4)^2 - 11",
                  "(x-4)^2 -11",
                  "(x-4)^2 - 11",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Completing the square",
                    statement:
                      "$x^2+bx+c=\\left(x+\\frac{b}{2}\\right)^2+c-\\frac{b^2}{4}$.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2-8x=(x-4)^2-16$.",
                    reasoning: "Half of $-8$ is $-4$; subtract $(-4)^2=16$.",
                    marks: "M1",
                  },
                  {
                    working: "$(x-4)^2-16+5=(x-4)^2-11$.",
                    reasoning: "Add back the constant term 5.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$(x-4)^2-11$",
              },
            },
            {
              key: "g10xa-complete-sq-3",
              difficulty: "standard",
              marks: 3,
              prompt:
                "Solve $x^2+4x-1=0$ by completing the square. Give the larger root correct to 2 decimal places.",
              answer: { type: "numeric", value: 0.24, tolerance: 0.005 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Completing the square",
                    statement:
                      "$x^2+bx=\\left(x+\\frac{b}{2}\\right)^2-\\frac{b^2}{4}$.",
                  },
                  {
                    kind: "principle",
                    title: "Square roots",
                    statement: "$y^2=k$ gives $y=\\pm\\sqrt{k}$.",
                  },
                ],
                steps: [
                  {
                    working: "$(x+2)^2-4-1=0$, so $(x+2)^2=5$.",
                    reasoning:
                      "Complete the square and move constants to the right.",
                    marks: "M1",
                  },
                  {
                    working: "$x=-2\\pm\\sqrt{5}$.",
                    reasoning: "Take both square roots.",
                    marks: "M1",
                  },
                  {
                    working: "Larger root $-2+2.2361=0.24$.",
                    reasoning: "The plus sign gives the larger value.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=0.24$ (the other root is $-4.24$)",
              },
            },
            {
              key: "g10xa-complete-sq-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A rectangular shamba is 5 m longer than it is wide, and its area is $84\\text{ m}^2$. Find its width in metres.",
              answer: { type: "numeric", value: 7, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of rectangle",
                    statement: "Area = length $\\times$ width.",
                  },
                  {
                    kind: "principle",
                    title: "Completing the square",
                    statement:
                      "$x^2+bx=\\left(x+\\frac{b}{2}\\right)^2-\\frac{b^2}{4}$.",
                  },
                ],
                steps: [
                  {
                    working: "Let width be $x$: $x(x+5)=84$, so $x^2+5x-84=0$.",
                    reasoning:
                      "Length is $x+5$; set the product equal to the area.",
                    marks: "M1",
                  },
                  {
                    working: "$(x+2.5)^2=84+6.25=90.25$, so $x+2.5=\\pm9.5$.",
                    reasoning: "Complete the square and take both roots.",
                    marks: "M1",
                  },
                  {
                    working: "$x=7$ or $x=-12$; reject $-12$. Width is 7 m.",
                    reasoning: "A length cannot be negative.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$7\\text{ m}$ (length 12 m)",
              },
            },
          ],
        },
        {
          slug: "quadratic-formula-and-discriminant",
          title: "Quadratic formula, discriminant and word problems",
          summary:
            "Solve any quadratic with the formula, use the discriminant to describe the roots, and form equations from word problems.",
          lesson: {
            objectives: [
              "Solve $ax^2+bx+c=0$ using the quadratic formula",
              "Use the discriminant $b^2-4ac$ to determine the nature of roots",
              "Form and solve quadratic equations from consecutive-number and area problems",
            ],
            explanation: [
              "Completing the square on $ax^2+bx+c=0$ gives the formula $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. It works for every quadratic, including those that do not factorise. Always write the equation as $ax^2+bx+c=0$ first, and keep the signs of $a$, $b$ and $c$.",
              "The expression under the root, $\\Delta=b^2-4ac$, is the discriminant. If $\\Delta>0$ there are two distinct real roots; if $\\Delta=0$ there is one repeated root; if $\\Delta<0$ there are no real roots since a negative number has no real square root.",
              "For word problems, define a variable, form an equation, solve, then check the answer in the context. For two consecutive integers $n$ and $n+1$ with product 156, $n(n+1)=156$ gives $n^2+n-156=0$. Reject solutions that do not fit, such as negative lengths.",
            ],
            keyFacts: [
              {
                title: "Quadratic formula",
                statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$.",
              },
              {
                title: "Discriminant",
                statement:
                  "$\\Delta>0$: two real roots; $\\Delta=0$: equal roots; $\\Delta<0$: no real roots.",
              },
              {
                title: "Consecutive integers",
                statement: "Write them as $n$, $n+1$, $n+2$.",
              },
            ],
            workedExample: {
              problem: "Solve $x^2-3x-5=0$ correct to 2 decimal places.",
              steps: [
                "$a=1,b=-3,c=-5$",
                "$\\Delta=9+20=29$",
                "$x=\\frac{3\\pm\\sqrt{29}}{2}$",
                "$x=\\frac{3+5.385}{2}=4.19$ or $x=\\frac{3-5.385}{2}=-1.19$",
              ],
              answer: "$x=4.19$ or $x=-1.19$",
            },
            commonMistakes: [
              "Using $b$ instead of $-b$ at the start of the formula",
              "Computing $b^2$ wrongly when $b$ is negative: $(-3)^2=9$, not $-9$",
              "Dividing only part of the numerator by $2a$",
            ],
            realLifeLink:
              "Fencing a rectangular plot with a given perimeter and area leads to a quadratic whose discriminant tells whether such a plot is possible at all.",
          },
          questions: [
            {
              key: "g10xa-quad-formula-1",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "What does the discriminant of $x^2-6x+9=0$ tell you about its roots?",
              answer: {
                type: "mcq",
                options: [
                  "Two distinct real roots",
                  "Two equal real roots",
                  "No real roots",
                  "It cannot be determined",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Discriminant",
                    statement:
                      "$\\Delta=b^2-4ac$; $\\Delta=0$ gives equal roots.",
                  },
                ],
                steps: [
                  {
                    working: "$\\Delta=(-6)^2-4(1)(9)=36-36=0$.",
                    reasoning: "A zero discriminant means a repeated root.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "Two equal real roots",
              },
            },
            {
              key: "g10xa-quad-formula-2",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve $2x^2-5x-3=0$ using the quadratic formula.",
              answer: {
                type: "text",
                accepted: [
                  "x=3 or x=-1/2",
                  "x = 3 or x = -1/2",
                  "x=3 or x=-0.5",
                  "x = 3 or x = -0.5",
                  "3, -1/2",
                  "3, -0.5",
                  "-0.5, 3",
                  "-1/2, 3",
                  "x=3, x=-1/2",
                  "x=3, x=-0.5",
                  "x=-1/2 or x=3",
                  "x=-0.5 or x=3",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Quadratic formula",
                    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$.",
                  },
                ],
                steps: [
                  {
                    working: "$a=2,b=-5,c=-3$; $\\Delta=25+24=49$.",
                    reasoning:
                      "Identify coefficients with their signs and compute the discriminant.",
                    marks: "M1",
                  },
                  {
                    working: "$x=\\frac{5\\pm7}{4}$.",
                    reasoning: "Substitute into the formula; $\\sqrt{49}=7$.",
                    marks: "M1",
                  },
                  {
                    working: "$x=3$ or $x=-\\frac{1}{2}$.",
                    reasoning:
                      "Evaluate the plus and minus cases: $\\frac{12}{4}$ and $\\frac{-2}{4}$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=3$ or $x=-\\frac{1}{2}$",
              },
            },
            {
              key: "g10xa-quad-formula-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The equation $x^2+kx+9=0$ has equal roots. Find the positive value of $k$.",
              answer: { type: "numeric", value: 6 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Equal roots",
                    statement: "Equal roots occur when $b^2-4ac=0$.",
                  },
                ],
                steps: [
                  {
                    working: "$k^2-4(1)(9)=0$, so $k^2=36$.",
                    reasoning: "Set the discriminant to zero.",
                    marks: "M1",
                  },
                  {
                    working: "$k=6$ (positive value).",
                    reasoning: "$k=\\pm6$, and we need the positive one.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$k=6$",
              },
            },
            {
              key: "g10xa-quad-formula-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "The product of two consecutive positive integers is 156. Find the smaller integer.",
              answer: { type: "numeric", value: 12 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Consecutive integers",
                    statement: "Two consecutive integers are $n$ and $n+1$.",
                  },
                  {
                    kind: "formula",
                    title: "Quadratic formula",
                    statement: "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$.",
                  },
                ],
                steps: [
                  {
                    working: "$n(n+1)=156$, so $n^2+n-156=0$.",
                    reasoning: "Form the equation from the product.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$n=\\frac{-1\\pm\\sqrt{1+624}}{2}=\\frac{-1\\pm25}{2}$.",
                    reasoning: "Substitute $a=1,b=1,c=-156$ into the formula.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$n=12$ or $n=-13$; reject $-13$. Integers are 12 and 13.",
                    reasoning:
                      "The integers must be positive; check $12\\times13=156$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$12$ (the integers are 12 and 13)",
              },
            },
          ],
        },
      ],
    },
  },
};
