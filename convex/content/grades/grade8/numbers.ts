import type { StrandSeed } from "../../types.ts";

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "integers",
      title: "Integers",
      description:
        "Operate with positive and negative integers and apply order of operations.",
      concepts: [
        {
          slug: "integer-operations",
          title: "Operations with integers",
          summary:
            "Use number-line direction and operation laws to calculate with signed integers.",
          lesson: {
            objectives: [
              "Add, subtract, multiply and divide integers",
              "Evaluate expressions using the correct order of operations",
            ],
            explanation: [
              "Integers include positive whole numbers, negative whole numbers and zero. On a number line, values increase to the right; adding a negative moves left, while subtracting a negative is equivalent to adding its positive opposite.",
              "For multiplication and division, equal signs give a positive result and unlike signs give a negative result. In a mixed expression, evaluate brackets first, then multiplication or division, then addition or subtraction from left to right.",
            ],
            keyFacts: [
              {
                title: "Signs",
                statement:
                  "Same signs in multiplication or division give a positive answer; unlike signs give a negative answer.",
              },
              { title: "Subtraction", statement: "$a - (-b) = a + b$" },
            ],
            workedExample: {
              problem: "Evaluate $-8 + 3 \\times (-2)$",
              steps: [
                "Multiply first: $3 \\times (-2) = -6$",
                "Add: $-8 + (-6) = -14$",
              ],
              answer: "$-14$",
            },
            commonMistakes: [
              "Treating subtraction of a negative as subtraction of a positive",
              "Adding before carrying out multiplication",
            ],
            realLifeLink:
              "Temperatures below zero and money owed can both be represented by negative integers.",
          },
          questions: [
            {
              key: "g8-int-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "What is $-7 + 12$?",
              answer: {
                type: "mcq",
                options: ["$-19$", "$-5$", "$5$", "$19$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Number line",
                    statement:
                      "Adding a positive integer moves to the right on the number line.",
                  },
                ],
                steps: [
                  {
                    working: "$-7 + 12 = 5$",
                    reasoning: "Moving 12 places right from $-7$ ends at 5.",
                    marks: "B1",
                  },
                  {
                    working: "Select $5$",
                    reasoning:
                      "The result is positive because 12 is greater than 7.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5$",
              },
            },
            {
              key: "g8-int-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Calculate $(-6) \\times 4$.",
              answer: { type: "numeric", value: -24 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Signs in multiplication",
                    statement:
                      "Unlike signs in multiplication produce a negative product.",
                  },
                ],
                steps: [
                  {
                    working: "$6 \\times 4 = 24$",
                    reasoning: "Multiply the absolute values first.",
                    marks: "M1",
                  },
                  {
                    working: "Apply unlike signs: $-24$",
                    reasoning:
                      "One factor is negative, so the product is negative.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-24$",
              },
            },
            {
              key: "g8-int-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Work out $18 - (-7)$.",
              answer: { type: "numeric", value: 25 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Subtracting a negative",
                    statement:
                      "Subtracting a negative number is equivalent to adding its opposite.",
                  },
                ],
                steps: [
                  {
                    working: "$18 - (-7) = 18 + 7$",
                    reasoning: "Change subtraction of a negative to addition.",
                    marks: "M1",
                  },
                  {
                    working: "$18 + 7 = 25$",
                    reasoning: "Add the positive integers.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$25$",
              },
            },
            {
              key: "g8-int-4",
              difficulty: "advanced",
              marks: 3,
              prompt: "Evaluate $(-3)^2 - 4 \\times 2$.",
              answer: {
                type: "mcq",
                options: ["$-17$", "$1$", "$17$", "$-1$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Order of operations",
                    statement:
                      "Evaluate powers before multiplication, then subtraction.",
                  },
                  {
                    kind: "convention",
                    title: "Brackets",
                    statement:
                      "The square of $(-3)$ is $(-3) \\times (-3)$, which is positive.",
                  },
                ],
                steps: [
                  {
                    working: "$(-3)^2 = 9$ and $4 \\times 2 = 8$",
                    reasoning:
                      "Evaluate the power and multiplication before subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "$9 - 8 = 1$",
                    reasoning:
                      "Subtract the two results in the original order.",
                    marks: "A1",
                  },
                  {
                    working: "Select $1$",
                    reasoning:
                      "The value matches the expression after correct precedence.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$1$",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "fractions",
      title: "Fractions",
      description:
        "Calculate with fractions and express results in their simplest form.",
      concepts: [
        {
          slug: "fraction-operations",
          title: "Operations with fractions",
          summary:
            "Use common denominators for addition and subtraction, and reciprocal multiplication for division.",
          lesson: {
            objectives: [
              "Add and subtract fractions with unlike denominators",
              "Multiply and divide fractions",
              "Simplify fraction answers",
            ],
            explanation: [
              "The denominator describes the size of equal parts. Addition and subtraction require equal-sized parts, so first rename fractions using a common denominator, preferably the lowest common multiple.",
              "For multiplication, multiply numerators together and denominators together, then simplify. To divide by a fraction, multiply by its reciprocal; this works because a number divided by itself is 1.",
            ],
            keyFacts: [
              {
                title: "Common denominator",
                statement:
                  "$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad+bc}{bd}$ for non-zero $b,d$",
              },
              {
                title: "Division",
                statement:
                  "$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$, where $c \\neq 0$",
              },
            ],
            workedExample: {
              problem: "Work out $\\frac{3}{4} + \\frac{1}{6}$",
              steps: [
                "LCM of 4 and 6 is 12",
                "Rename: $\\frac{3}{4}=\\frac{9}{12}$ and $\\frac{1}{6}=\\frac{2}{12}$",
                "Add: $\\frac{9}{12}+\\frac{2}{12}=\\frac{11}{12}$",
              ],
              answer: "$\\frac{11}{12}$",
            },
            commonMistakes: [
              "Adding denominators instead of finding equivalent fractions",
              "Forgetting to invert the divisor when dividing",
              "Not simplifying the final fraction",
            ],
            realLifeLink:
              "A recipe may require fractional measures of flour, milk or cooking oil, so fraction operations help scale ingredients accurately.",
          },
          questions: [
            {
              key: "g8-frac-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Find $\\frac{2}{3} + \\frac{1}{4}$.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{3}{7}$",
                  "$\\frac{11}{12}$",
                  "$\\frac{3}{12}$",
                  "$\\frac{5}{7}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Addition of fractions",
                    statement:
                      "Fractions must have a common denominator before their numerators are added.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{2}{3}=\\frac{8}{12}$ and $\\frac{1}{4}=\\frac{3}{12}$",
                    reasoning:
                      "The LCM of 3 and 4 is 12, so rename both fractions as twelfths.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{8}{12}+\\frac{3}{12}=\\frac{11}{12}$",
                    reasoning:
                      "Add numerators and retain the common denominator.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{11}{12}$",
              },
            },
            {
              key: "g8-frac-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Calculate $\\frac{5}{6} - \\frac{1}{4}$. Give your answer in its simplest form.",
              answer: {
                type: "numeric",
                value: 7 / 12,
                tolerance: 0.000000001,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Subtraction of fractions",
                    statement:
                      "Equivalent fractions with a common denominator can be subtracted by subtracting their numerators.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{5}{6}=\\frac{10}{12}$ and $\\frac{1}{4}=\\frac{3}{12}$",
                    reasoning: "The LCM of 6 and 4 is 12.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{10}{12}-\\frac{3}{12}=\\frac{7}{12}$",
                    reasoning:
                      "Subtract numerators; 7 and 12 have no common factor other than 1.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{7}{12}$",
              },
            },
            {
              key: "g8-frac-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Work out $\\frac{3}{5} \\times \\frac{10}{9}$.",
              answer: { type: "numeric", value: 2 / 3, tolerance: 0.000000001 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Multiplying fractions",
                    statement:
                      "$\\frac{a}{b} \\times \\frac{c}{d}=\\frac{ac}{bd}$ for non-zero denominators.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{3 \\times 10}{5 \\times 9}=\\frac{30}{45}$",
                    reasoning:
                      "Multiply corresponding numerators and denominators.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{30}{45}=\\frac{2}{3}$",
                    reasoning:
                      "Divide numerator and denominator by 15 to simplify.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{2}{3}$",
              },
            },
            {
              key: "g8-frac-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A container holds $\\frac{7}{8}$ litre of juice. How many servings of $\\frac{7}{30}$ litre can be poured?",
              answer: { type: "numeric", value: 15 / 4, unit: "servings" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Division as a quotient",
                    statement:
                      "The number of servings is total volume divided by volume per serving.",
                  },
                  {
                    kind: "law",
                    title: "Reciprocal",
                    statement:
                      "Dividing by a fraction is multiplying by its reciprocal.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{7}{8} \\div \\frac{7}{30}$",
                    reasoning:
                      "Divide the available volume by the volume of one serving.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{7}{8} \\times \\frac{30}{7}=\\frac{30}{8}$",
                    reasoning: "Multiply by the reciprocal of $\\frac{7}{30}$.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{30}{8}=\\frac{15}{4}=3\\frac{3}{4}$",
                    reasoning:
                      "Simplify the quotient; the result is a number of servings.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3\\frac{3}{4}$ servings",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "decimals",
      title: "Decimals",
      description:
        "Use place value and equivalent forms to calculate with decimals.",
      concepts: [
        {
          slug: "decimal-operations",
          title: "Operations with decimals",
          summary:
            "Align decimal places, use place value when multiplying or dividing, and round only as directed.",
          lesson: {
            objectives: [
              "Add and subtract decimals accurately",
              "Multiply and divide decimals by whole numbers",
              "Round decimal answers to a stated place value",
            ],
            explanation: [
              "Each decimal place represents a power of ten: tenths, hundredths, thousandths and so on. When adding or subtracting, align decimal points so digits with the same place value are combined.",
              "For multiplication or division, estimate first to check the size of the answer. Keep place value carefully, and round only at the end if the question requests an approximation.",
            ],
            keyFacts: [
              {
                title: "Place value",
                statement:
                  "In $4.275$, the digits 2, 7 and 5 represent tenths, hundredths and thousandths.",
              },
              {
                title: "Rounding",
                statement:
                  "To round to a given place, inspect the next digit: 5 or more rounds up; 4 or less leaves the digit unchanged.",
              },
            ],
            workedExample: {
              problem: "Calculate $6.4 \\times 0.5$",
              steps: [
                "Write $0.5=\\frac{1}{2}$",
                "Half of 6.4 is 3.2",
                "Check: multiplying by one half gives a result smaller than 6.4",
              ],
              answer: "$3.2$",
            },
            commonMistakes: [
              "Misaligning decimal points in addition or subtraction",
              "Placing a decimal point by guesswork after multiplication",
              "Rounding intermediate values too early",
            ],
            realLifeLink:
              "Decimal calculations are useful when recording prices, weights and distances in Kenyan shops and markets.",
          },
          questions: [
            {
              key: "g8-dec-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Calculate $3.45 + 2.7$.",
              answer: {
                type: "mcq",
                options: ["$3.72$", "$6.15$", "$6.42$", "$34.77$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Decimal alignment",
                    statement:
                      "Align decimal points so the same place values are added.",
                  },
                ],
                steps: [
                  {
                    working: "$3.45+2.70$",
                    reasoning: "Write 2.7 as 2.70 to show matching hundredths.",
                    marks: "M1",
                  },
                  {
                    working: "$3.45+2.70=6.15$",
                    reasoning:
                      "Add hundredths, tenths and whole-number parts by place value.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6.15$",
              },
            },
            {
              key: "g8-dec-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Work out $8.2 - 3.76$.",
              answer: { type: "numeric", value: 4.44 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Decimal alignment",
                    statement:
                      "Subtraction requires digits to be aligned by place value.",
                  },
                ],
                steps: [
                  {
                    working: "$8.20-3.76$",
                    reasoning: "Write 8.2 as 8.20 so hundredths are aligned.",
                    marks: "M1",
                  },
                  {
                    working: "$8.20-3.76=4.44$",
                    reasoning:
                      "Subtract corresponding place values, regrouping one tenth as needed.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4.44$",
              },
            },
            {
              key: "g8-dec-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A 2.4 kg bag of rice is divided equally among 6 families. How many kilograms does each family receive?",
              answer: { type: "numeric", value: 0.4, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equal sharing",
                    statement:
                      "Divide the total quantity by the number of equal shares.",
                  },
                ],
                steps: [
                  {
                    working: "$2.4 \\div 6$",
                    reasoning:
                      "Share the total mass equally among six families.",
                    marks: "M1",
                  },
                  {
                    working: "$2.4 \\div 6=0.4$",
                    reasoning:
                      "Since $24$ tenths divided by 6 is 4 tenths, each share is 0.4 kg.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.4$ kg per family",
              },
            },
            {
              key: "g8-dec-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A matatu travels 18.75 km in 0.75 hours. Find its average speed in kilometres per hour.",
              answer: { type: "numeric", value: 25, unit: "km/h" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Average speed",
                    statement:
                      "$\\text{speed}=\\frac{\\text{distance}}{\\text{time}}$",
                  },
                ],
                steps: [
                  {
                    working: "$18.75 \\div 0.75$",
                    reasoning: "Use distance divided by the time taken.",
                    marks: "M1",
                  },
                  {
                    working: "$18.75 \\div 0.75=1875 \\div 75$",
                    reasoning:
                      "Multiply both numbers by 100 to remove the decimals without changing the quotient.",
                    marks: "M1",
                  },
                  {
                    working: "$1875 \\div 75=25$",
                    reasoning:
                      "The quotient is a speed, so its unit is kilometres per hour.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$25$ km/h",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "squares-and-square-roots",
      title: "Squares and square roots",
      description:
        "Recognise square numbers and evaluate square roots, including perfect squares.",
      concepts: [
        {
          slug: "square-numbers-and-roots",
          title: "Square numbers and square roots",
          summary:
            "Relate squaring a number to finding the side length of a square with a given area.",
          lesson: {
            objectives: [
              "Find squares of whole numbers",
              "Identify perfect squares",
              "Find square roots of perfect squares",
            ],
            explanation: [
              "Squaring a number means multiplying it by itself. For example, $7^2=7 \\times 7=49$. A square number is the product of an integer by itself.",
              "The square root reverses this operation. Since $9^2=81$, the principal square root $\\sqrt{81}$ is 9. A square root is useful when an area of a square is known and its side length is required.",
            ],
            keyFacts: [
              { title: "Square", statement: "$n^2=n \\times n$" },
              {
                title: "Principal square root",
                statement:
                  "For $n \\geq 0$, $\\sqrt{n}$ is the non-negative number whose square is $n$.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{144}$",
              steps: [
                "Recall that $12 \\times 12=144$",
                "Therefore the non-negative square root of 144 is 12",
              ],
              answer: "$12$",
            },
            commonMistakes: [
              "Confusing $6^2$ with $6 \\times 2$",
              "Giving a negative value for the principal square root",
              "Assuming every whole number has a whole-number square root",
            ],
            realLifeLink:
              "Square roots help find the side of a square plot when its area is known.",
          },
          questions: [
            {
              key: "g8-sqr-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Find $9^2$.",
              answer: {
                type: "mcq",
                options: ["$18$", "$81$", "$729$", "$11$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Squaring",
                    statement:
                      "Squaring a number means multiplying it by itself.",
                  },
                ],
                steps: [
                  {
                    working: "$9^2=9 \\times 9$",
                    reasoning: "Rewrite the square as repeated multiplication.",
                    marks: "B1",
                  },
                  {
                    working: "$9 \\times 9=81$",
                    reasoning: "Evaluate the product.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$81$",
              },
            },
            {
              key: "g8-sqr-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $\\sqrt{196}$.",
              answer: { type: "numeric", value: 14 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Square root",
                    statement:
                      "$\\sqrt{n}$ is the non-negative number whose square is $n$.",
                  },
                ],
                steps: [
                  {
                    working: "$14^2=196$",
                    reasoning:
                      "Identify the whole number that gives 196 when squared.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{196}=14$",
                    reasoning:
                      "The square root symbol denotes the non-negative root.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$14$",
              },
            },
            {
              key: "g8-sqr-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A square garden has area $225$ m$^2$. Find the length of one side.",
              answer: { type: "numeric", value: 15, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a square",
                    statement: "$A=s^2$, so its side length is $s=\\sqrt{A}$.",
                  },
                ],
                steps: [
                  {
                    working: "$s=\\sqrt{225}$",
                    reasoning: "The side length squared equals the area.",
                    marks: "M1",
                  },
                  {
                    working: "$s=15$",
                    reasoning: "$15^2=225$, and length must be positive.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$15$ m",
              },
            },
            {
              key: "g8-sqr-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "The area of a square court is $2,500$ m$^2$. A fence is placed around it. Find the total fence length needed.",
              answer: { type: "numeric", value: 200, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Square area",
                    statement: "$A=s^2$, hence $s=\\sqrt{A}$.",
                  },
                  {
                    kind: "formula",
                    title: "Square perimeter",
                    statement: "$P=4s$",
                  },
                ],
                steps: [
                  {
                    working: "$s=\\sqrt{2500}=50$ m",
                    reasoning: "Find one side from the given area.",
                    marks: "M1",
                  },
                  {
                    working: "$P=4 \\times 50$",
                    reasoning:
                      "A square has four equal sides, so its perimeter is four side lengths.",
                    marks: "M1",
                  },
                  {
                    working: "$P=200$ m",
                    reasoning:
                      "The perimeter is the length of fence around the court.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$200$ m",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "ratio-proportion-and-rates",
      title: "Rates, ratio and proportion",
      description:
        "Simplify ratios and use direct proportion and unit rates in practical settings.",
      concepts: [
        {
          slug: "ratio-and-direct-proportion",
          title: "Ratio, rates and direct proportion",
          summary:
            "Compare quantities in a ratio and scale equivalent ratios to solve direct-proportion problems.",
          lesson: {
            objectives: [
              "Simplify ratios by dividing all terms by a common factor",
              "Find equivalent ratios",
              "Use unit rates and direct proportion to solve practical problems",
            ],
            explanation: [
              "A ratio compares quantities in the same order. Before forming a ratio, convert quantities to the same unit. Simplify by dividing every term by the same common factor; the comparison remains equivalent.",
              "In direct proportion, multiplying one quantity by a scale factor multiplies the other by the same factor. A unit rate gives the amount for one unit and can be used to compare prices, distances or quantities.",
            ],
            keyFacts: [
              {
                title: "Equivalent ratios",
                statement: "$a:b=ka:kb$ for any non-zero scale factor $k$.",
              },
              {
                title: "Unit rate",
                statement:
                  "$\\text{rate per unit}=\\frac{\\text{total quantity}}{\\text{number of units}}$",
              },
            ],
            workedExample: {
              problem:
                "A drink uses 2 cups of concentrate for 5 cups of water. How many cups of water are needed for 6 cups of concentrate?",
              steps: [
                "Concentrate is multiplied by 3: $2 \\times 3=6$",
                "Apply the same factor to water: $5 \\times 3=15$",
              ],
              answer: "15 cups of water",
            },
            commonMistakes: [
              "Reversing the order of quantities in a ratio",
              "Scaling only one term of an equivalent ratio",
              "Comparing rates without converting to the same unit",
            ],
            realLifeLink:
              "Ratios are used to mix household products and prepare food or drinks in consistent proportions.",
          },
          questions: [
            {
              key: "g8-rat-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Simplify the ratio $18:24$.",
              answer: {
                type: "mcq",
                options: ["$3:4$", "$4:3$", "$9:12$", "$6:8$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Simplifying a ratio",
                    statement:
                      "Divide every term of a ratio by the same common factor.",
                  },
                ],
                steps: [
                  {
                    working: "HCF of 18 and 24 is 6",
                    reasoning:
                      "The highest common factor gives the simplest equivalent ratio in one step.",
                    marks: "M1",
                  },
                  {
                    working: "$18:24=3:4$",
                    reasoning: "Divide both terms by 6.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3:4$",
              },
            },
            {
              key: "g8-rat-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The ratio of red beads to blue beads is $3:5$. If there are 24 red beads, how many blue beads are there?",
              answer: { type: "numeric", value: 40, unit: "beads" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equivalent ratios",
                    statement:
                      "Both terms of a ratio are multiplied by the same scale factor.",
                  },
                ],
                steps: [
                  {
                    working: "$3 \\times 8=24$",
                    reasoning: "The red-bead term is scaled by 8.",
                    marks: "M1",
                  },
                  {
                    working: "$5 \\times 8=40$",
                    reasoning:
                      "Apply the same scale factor to the blue-bead term.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "40 blue beads",
              },
            },
            {
              key: "g8-rat-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A kiosk sells 4 kg of maize flour for KSh 720. Find the cost per kilogram.",
              answer: { type: "numeric", value: 180, unit: "KSh/kg" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Unit price",
                    statement:
                      "$\\text{cost per kilogram}=\\frac{\\text{total cost}}{\\text{mass in kilograms}}$",
                  },
                ],
                steps: [
                  {
                    working: "$720 \\div 4$",
                    reasoning:
                      "Divide total cost by the number of kilograms to obtain the unit price.",
                    marks: "M1",
                  },
                  {
                    working: "$720 \\div 4=180$",
                    reasoning: "The cost for one kilogram is KSh 180.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 180 per kg",
              },
            },
            {
              key: "g8-rat-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A bus travels 156 km using 12 litres of fuel at a steady rate. How far can it travel using 20 litres?",
              answer: { type: "numeric", value: 260, unit: "km" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Direct proportion",
                    statement:
                      "At a constant rate, distance is directly proportional to fuel used.",
                  },
                  {
                    kind: "formula",
                    title: "Unit rate",
                    statement:
                      "$\\text{distance per litre}=\\frac{\\text{distance}}{\\text{litres}}$",
                  },
                ],
                steps: [
                  {
                    working: "$156 \\div 12=13$ km/L",
                    reasoning: "Find the distance travelled on one litre.",
                    marks: "M1",
                  },
                  {
                    working: "$13 \\times 20$",
                    reasoning: "Multiply the unit rate by 20 litres.",
                    marks: "M1",
                  },
                  {
                    working: "$260$ km",
                    reasoning:
                      "Distance scales directly with the fuel quantity.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$260$ km",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "percentages",
      title: "Percentages",
      description:
        "Find percentages and apply percentage change in everyday transactions.",
      concepts: [
        {
          slug: "percentage-calculations",
          title: "Percentage of a quantity and percentage change",
          summary:
            "Calculate percentages of amounts and solve discount, increase and decrease problems.",
          lesson: {
            objectives: [
              "Convert between a percentage and a fraction or decimal",
              "Find a percentage of a quantity",
              "Calculate a percentage increase or decrease",
            ],
            explanation: [
              "Percent means per hundred. To find a percentage of a quantity, convert the percentage to a fraction over 100 or a decimal and multiply by the quantity.",
              "For a percentage change, calculate the change as a fraction of the original amount, then multiply by 100%. For a discount, subtract the discount from the marked price; do not subtract the percentage number directly from the price.",
            ],
            keyFacts: [
              {
                title: "Percentage of a quantity",
                statement: "$p\\%$ of $N=\\frac{p}{100} \\times N$",
              },
              {
                title: "Percentage change",
                statement:
                  "$\\text{percentage change}=\\frac{\\text{change}}{\\text{original amount}} \\times 100\\%$",
              },
            ],
            workedExample: {
              problem:
                "A school bag costs KSh 2,400 and is discounted by 15%. Find the sale price.",
              steps: [
                "Discount $=0.15 \\times 2400=360$",
                "Sale price $=2400-360=2040$",
              ],
              answer: "KSh 2,040",
            },
            commonMistakes: [
              "Using the new amount instead of the original as the percentage-change base",
              "Subtracting a percentage value rather than the calculated discount",
              "Forgetting that a percentage is out of 100",
            ],
            realLifeLink:
              "Percentages help shoppers compare discounts and help families calculate price changes and savings.",
          },
          questions: [
            {
              key: "g8-pct-1",
              difficulty: "foundation",
              marks: 2,
              prompt: "Find 25% of 80.",
              answer: {
                type: "mcq",
                options: ["$20$", "$25$", "$32$", "$60$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Percentage of an amount",
                    statement: "$p\\%$ of $N=\\frac{p}{100} \\times N$",
                  },
                ],
                steps: [
                  {
                    working: "$25\\% \\times 80=\\frac{25}{100} \\times 80$",
                    reasoning: "Express 25% as a fraction of 100.",
                    marks: "M1",
                  },
                  {
                    working: "$20$",
                    reasoning: "One quarter of 80 is 20.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$20$",
              },
            },
            {
              key: "g8-pct-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school has 320 learners. If 15% walk to school, how many learners walk?",
              answer: { type: "numeric", value: 48, unit: "learners" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Percentage of an amount",
                    statement: "$p\\%$ of $N=\\frac{p}{100} \\times N$",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{15}{100} \\times 320$",
                    reasoning:
                      "Take 15 hundredths of the total number of learners.",
                    marks: "M1",
                  },
                  {
                    working: "$48$",
                    reasoning: "The count of learners is a whole number.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "48 learners",
              },
            },
            {
              key: "g8-pct-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A pair of shoes marked KSh 3,600 is sold at a 10% discount. Find the sale price.",
              answer: { type: "numeric", value: 3240, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Discount",
                    statement:
                      "$\\text{sale price}=\\text{marked price}-\\text{discount}$",
                  },
                ],
                steps: [
                  {
                    working: "$10\\% \\times 3600=360$",
                    reasoning:
                      "Calculate the discount as a percentage of the marked price.",
                    marks: "M1",
                  },
                  {
                    working: "$3600-360=3240$",
                    reasoning:
                      "Subtract the discount amount from the marked price.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 3,240",
              },
            },
            {
              key: "g8-pct-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "The price of a 20 kg bag of maize flour rises from KSh 2,500 to KSh 2,900. Find the percentage increase.",
              answer: { type: "numeric", value: 16, unit: "%" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Percentage increase",
                    statement:
                      "$\\text{percentage increase}=\\frac{\\text{increase}}{\\text{original price}} \\times 100\\%$",
                  },
                ],
                steps: [
                  {
                    working: "$2900-2500=400$",
                    reasoning: "Find the increase in price.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{400}{2500} \\times 100\\%$",
                    reasoning:
                      "Compare the increase with the original price, not the new price.",
                    marks: "M1",
                  },
                  {
                    working: "$16\\%$",
                    reasoning: "Evaluate the percentage increase.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$16\\%$",
              },
            },
          ],
        },
      ],
    },
  ],
};
