import type { StrandSeed } from "../../types.ts";

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "whole-numbers",
      title: "Whole numbers",
      description:
        "Read, write, compare and use whole numbers in practical situations.",
      concepts: [
        {
          slug: "whole-number-place-value-and-operations",
          title: "Place value and operations with whole numbers",
          summary:
            "Use place value and the order of operations to calculate accurately with large whole numbers.",
          lesson: {
            objectives: [
              "Identify the value of a digit in a whole number",
              "Compare and order whole numbers",
              "Apply the order of operations to practical calculations",
            ],
            explanation: [
              "The value of a digit depends on its position. In $4,582,306$, the digit 5 represents $500,000$, while 8 represents $80,000$. A zero holds a place and should not be omitted when writing the number.",
              "To compare whole numbers, first compare their number of digits. For numbers with the same number of digits, compare corresponding digits from left to right. The first place where the digits differ determines which number is greater.",
              "For calculations containing more than one operation, do brackets first, then multiplication and division from left to right, and finally addition and subtraction from left to right. Estimate first to check whether the result is sensible.",
            ],
            keyFacts: [
              {
                title: "Place value",
                statement:
                  "A digit's value is its digit multiplied by the value of its place.",
              },
              {
                title: "Order of operations",
                statement:
                  "Brackets, multiplication or division from left to right, then addition or subtraction from left to right.",
              },
            ],
            workedExample: {
              problem:
                "A school collects 2,460 exercise books in each of 18 cartons. How many books are collected?",
              steps: [
                "$2,460 \\times 18 = 2,460 \\times (10 + 8)$",
                "$24,600 + 19,680 = 44,280$",
                "Check: $2,460 \\times 20 = 49,200$, so the product should be slightly smaller.",
              ],
              answer: "$44,280$ exercise books",
            },
            commonMistakes: [
              "Reading a digit without considering its place value",
              "Omitting a zero that holds a place",
              "Adding before multiplying when there are no brackets",
            ],
            realLifeLink:
              "County offices use place value and accurate whole-number calculations when counting residents, textbooks or items delivered to schools.",
          },
          questions: [
            {
              key: "g7-wn-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "What is the value of the digit 6 in $3,461,208$?",
              answer: {
                type: "mcq",
                options: ["$6,000$", "$60,000$", "$600,000$", "$6,000,000$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Place value",
                    statement:
                      "A digit's value is determined by its position in the number.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The 6 is in the ten-thousands place, so its value is $60,000$.",
                    reasoning:
                      "Counting place positions from the right identifies the correct value rather than the digit alone.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$60,000$",
              },
            },
            {
              key: "g7-wn-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A county library has 28,475 books and receives 6,938 more. How many books does it have now?",
              answer: { type: "numeric", value: 35413, unit: "books" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Addition",
                    statement:
                      "Add corresponding place values, regrouping when a place total is ten or more.",
                  },
                ],
                steps: [
                  {
                    working: "$28,475 + 6,938$",
                    reasoning:
                      "Addition combines the books already held with the new delivery.",
                    marks: "M1",
                  },
                  {
                    working: "$28,475 + 6,938 = 35,413$",
                    reasoning:
                      "Regrouping each place correctly gives the new total.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "35,413 books",
              },
            },
            {
              key: "g7-wn-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $720 - 8 \\times 35$.",
              answer: { type: "numeric", value: 440 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Order of operations",
                    statement:
                      "Multiplication is completed before subtraction when there are no brackets.",
                  },
                ],
                steps: [
                  {
                    working: "$8 \\times 35 = 280$",
                    reasoning:
                      "The multiplication must be done before the subtraction.",
                    marks: "M1",
                  },
                  {
                    working: "$720 - 280 = 440$",
                    reasoning:
                      "Subtracting the product gives the value of the expression.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$440$",
              },
            },
            {
              key: "g7-wn-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school orders 24 boxes of pencils. Each box contains 375 pencils. It distributes 6,480 pencils. How many pencils remain?",
              answer: { type: "numeric", value: 2520, unit: "pencils" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Multiplication",
                    statement:
                      "Equal groups are found by multiplying the number of groups by the number in each group.",
                  },
                  {
                    kind: "principle",
                    title: "Subtraction",
                    statement:
                      "The remainder is the starting total minus the amount distributed.",
                  },
                ],
                steps: [
                  {
                    working: "$24 \\times 375 = 9,000$",
                    reasoning:
                      "Multiplying finds the total number of pencils ordered.",
                    marks: "M1",
                  },
                  {
                    working: "$9,000 - 6,480$",
                    reasoning:
                      "Subtract the pencils distributed from the total ordered.",
                    marks: "M1",
                  },
                  {
                    working: "$9,000 - 6,480 = 2,520$",
                    reasoning: "The difference is the number still in stock.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "2,520 pencils",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "factors",
      title: "Factors",
      description:
        "Find and apply factors, multiples, prime numbers and common factors.",
      concepts: [
        {
          slug: "factors-primes-and-common-factors",
          title: "Factors, prime numbers and common factors",
          summary:
            "Recognise factors and primes and use common factors to solve equal-grouping problems.",
          lesson: {
            objectives: [
              "List factor pairs of a whole number",
              "Distinguish prime numbers from composite numbers",
              "Find the highest common factor in practical grouping",
            ],
            explanation: [
              "A factor divides a number exactly, leaving no remainder. Factors occur in pairs: for example, $24 = 1 \\times 24 = 2 \\times 12 = 3 \\times 8 = 4 \\times 6$.",
              "A prime number is a whole number greater than 1 with exactly two factors, 1 and itself. The number 1 is not prime. A composite number has more than two factors.",
              "The highest common factor (HCF) is the greatest factor shared by two or more numbers. In a grouping problem, the HCF gives the greatest possible number of equal groups when every item is used.",
            ],
            keyFacts: [
              {
                title: "Factor test",
                statement:
                  "$a$ is a factor of $n$ if $n \\div a$ is a whole number.",
              },
              {
                title: "Prime number",
                statement:
                  "A prime number has exactly two different positive factors: 1 and itself.",
              },
            ],
            workedExample: {
              problem:
                "A teacher has 30 rulers and 42 pencils. What is the greatest number of identical sets she can make with no items left?",
              steps: [
                "Factors of 30 include 1, 2, 3, 5, 6, 10, 15, 30.",
                "Factors of 42 include 1, 2, 3, 6, 7, 14, 21, 42.",
                "The greatest common factor is 6.",
              ],
              answer: "6 identical sets",
            },
            commonMistakes: [
              "Calling 1 a prime number",
              "Listing multiples when asked for factors",
              "Choosing a common factor that is not the greatest one",
            ],
            realLifeLink:
              "A teacher can use common factors to divide learning materials into equal groups without leftovers.",
          },
          questions: [
            {
              key: "g7-fac-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which number is a factor of 36?",
              answer: {
                type: "mcq",
                options: ["5", "7", "9", "10"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Factor",
                    statement:
                      "A factor divides a number exactly, with no remainder.",
                  },
                ],
                steps: [
                  {
                    working: "$36 \\div 9 = 4$",
                    reasoning:
                      "Since the quotient is a whole number, 9 divides 36 exactly.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "9",
              },
            },
            {
              key: "g7-fac-2",
              difficulty: "standard",
              marks: 2,
              prompt: "List all the positive factors of 18.",
              answer: {
                type: "text",
                accepted: ["1, 2, 3, 6, 9, 18", "1,2,3,6,9,18"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Factor pairs",
                    statement: "Factors pair to give the original product.",
                  },
                ],
                steps: [
                  {
                    working: "$1 \\times 18$, $2 \\times 9$, $3 \\times 6$",
                    reasoning:
                      "Checking factor pairs up to the square root ensures no factors are missed.",
                    marks: "M1",
                  },
                  {
                    working: "Factors: 1, 2, 3, 6, 9, 18",
                    reasoning:
                      "Both members of each pair form the complete ordered list.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "1, 2, 3, 6, 9 and 18",
              },
            },
            {
              key: "g7-fac-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A coach has 48 learners and 60 bottles of water. What is the greatest number of identical groups into which the learners and bottles can be shared with none left over?",
              answer: { type: "numeric", value: 12, unit: "groups" },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Highest common factor",
                    statement:
                      "The HCF is the greatest number that is a factor of each given number.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Common factors of 48 and 60 include 1, 2, 3, 4, 6 and 12.",
                    reasoning:
                      "A valid number of groups must divide both the learners and the bottles exactly.",
                    marks: "M1",
                  },
                  {
                    working: "HCF$(48,60)=12$",
                    reasoning:
                      "12 is the greatest shared factor, so it gives the greatest number of equal groups.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "12 groups",
              },
            },
            {
              key: "g7-fac-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A number between 40 and 60 has exactly three positive factors. Find the number and state why it has exactly three factors.",
              answer: { type: "numeric", value: 49 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Square of a prime",
                    statement:
                      "The square of a prime number, $p^2$, has exactly three positive factors: 1, $p$ and $p^2$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The prime squares between 40 and 60 are $7^2=49$.",
                    reasoning:
                      "A number with exactly three factors must be the square of a prime.",
                    marks: "M1",
                  },
                  {
                    working: "Factors of 49: 1, 7, 49",
                    reasoning:
                      "These are the only factor pairs because $7 \\times 7=49$.",
                    marks: "M1",
                  },
                  {
                    working: "The number is 49.",
                    reasoning:
                      "It has exactly three positive factors, as required.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "49; its factors are 1, 7 and 49.",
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
        "Represent, compare and calculate with fractions in mathematical and everyday situations.",
      concepts: [
        {
          slug: "equivalent-compare-and-operate-fractions",
          title: "Equivalent fractions and operations",
          summary:
            "Use equivalent fractions to compare and calculate with fractions, simplifying results where possible.",
          lesson: {
            objectives: [
              "Generate equivalent fractions and simplify fractions",
              "Compare fractions using a common denominator",
              "Add, subtract and multiply fractions in context",
            ],
            explanation: [
              "Equivalent fractions name the same amount. Multiplying or dividing both numerator and denominator by the same non-zero number preserves the value. Simplify by dividing by the highest common factor.",
              "To compare or add fractions with different denominators, rename them with a common denominator. The least common multiple of the denominators is often the most efficient choice. Subtracting works the same way, but subtract the numerators.",
              "To multiply fractions, multiply numerators together and denominators together, then simplify. In a word problem, identify whether the fractions describe parts of the same whole before choosing an operation.",
            ],
            keyFacts: [
              {
                title: "Equivalent fractions",
                statement:
                  "$\\frac{a}{b}=\\frac{a \\times k}{b \\times k}$ for $k \\neq 0$.",
              },
              {
                title: "Fraction multiplication",
                statement:
                  "$\\frac{a}{b} \\times \\frac{c}{d}=\\frac{ac}{bd}$, where $b,d \\neq 0$.",
              },
            ],
            workedExample: {
              problem: "Work out $\\frac{3}{4}-\\frac{1}{6}$.",
              steps: [
                "LCM of 4 and 6 is 12.",
                "$\\frac{3}{4}=\\frac{9}{12}$ and $\\frac{1}{6}=\\frac{2}{12}$.",
                "$\\frac{9}{12}-\\frac{2}{12}=\\frac{7}{12}$.",
              ],
              answer: "$\\frac{7}{12}$",
            },
            commonMistakes: [
              "Adding or subtracting denominators",
              "Changing only the denominator when making equivalent fractions",
              "Forgetting to simplify a fraction when required",
            ],
            realLifeLink:
              "Fractions help compare shared portions of a chapati, a water container or a length of fabric at a market.",
          },
          questions: [
            {
              key: "g7-fr-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which fraction is equivalent to $\\frac{3}{5}$?",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{6}{10}$",
                  "$\\frac{6}{8}$",
                  "$\\frac{4}{10}$",
                  "$\\frac{3}{10}$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Equivalent fractions",
                    statement:
                      "Multiplying the numerator and denominator by the same non-zero number preserves the fraction's value.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{3}{5} \\times \\frac{2}{2}=\\frac{6}{10}$",
                    reasoning:
                      "Both parts are multiplied by 2, so the fraction remains equivalent.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$\\frac{6}{10}$",
              },
            },
            {
              key: "g7-fr-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Simplify $\\frac{42}{56}$ to its lowest terms.",
              answer: { type: "numeric", value: 0.75 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Simplifying",
                    statement:
                      "Divide numerator and denominator by their highest common factor.",
                  },
                ],
                steps: [
                  {
                    working: "HCF of 42 and 56 is 14.",
                    reasoning:
                      "Dividing by the greatest shared factor gives the fraction in lowest terms.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{42}{56}=\\frac{42 \\div 14}{56 \\div 14}=\\frac{3}{4}$",
                    reasoning:
                      "The equivalent fraction $\\frac{3}{4}$ cannot be reduced further.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{3}{4}$",
              },
            },
            {
              key: "g7-fr-3",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A water tank is $\\frac{5}{6}$ full. The family uses $\\frac{1}{4}$ of the tank's full capacity. What fraction of the full capacity remains?",
              answer: { type: "numeric", value: 7 / 12, unit: "of the tank" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Subtracting fractions",
                    statement:
                      "Rename fractions with a common denominator before subtracting numerators.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{5}{6}=\\frac{10}{12}$ and $\\frac{1}{4}=\\frac{3}{12}$",
                    reasoning:
                      "A common denominator makes both amounts refer to twelfths of the same tank.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{10}{12}-\\frac{3}{12}=\\frac{7}{12}$",
                    reasoning:
                      "Subtracting the used capacity from the initial capacity gives what remains.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{7}{12}$ of the tank",
              },
            },
            {
              key: "g7-fr-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A farmer uses $\\frac{2}{3}$ of a plot for maize. He plants beans on $\\frac{3}{8}$ of the area used for maize. What fraction of the whole plot is planted with beans?",
              answer: { type: "numeric", value: 1 / 4, unit: "of the plot" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Fraction of a quantity",
                    statement:
                      "Finding a fraction of another fraction requires multiplication.",
                  },
                  {
                    kind: "formula",
                    title: "Fraction multiplication",
                    statement:
                      "$\\frac{a}{b} \\times \\frac{c}{d}=\\frac{ac}{bd}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{3}{8} \\times \\frac{2}{3}$",
                    reasoning:
                      "The beans occupy three-eighths of the maize area, which is two-thirds of the whole plot.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{6}{24}$",
                    reasoning:
                      "Multiply the numerators together and the denominators together.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{6}{24}=\\frac{1}{4}$",
                    reasoning:
                      "Simplifying gives the beans' share of the entire plot.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{4}$ of the plot",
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
        "Use decimal place value to compare, round and calculate decimal numbers.",
      concepts: [
        {
          slug: "decimal-place-value-and-operations",
          title: "Decimal place value and operations",
          summary:
            "Compare and round decimals and perform calculations with correct place-value alignment.",
          lesson: {
            objectives: [
              "Identify decimal place values",
              "Round decimals to a stated place",
              "Add, subtract and multiply decimals accurately",
            ],
            explanation: [
              "After the decimal point, digits represent tenths, hundredths, thousandths and so on. A zero may be needed as a place holder, as in $3.07$, which has zero tenths and seven hundredths.",
              "When adding or subtracting decimals, line up the decimal points so digits of the same place value are aligned. Add zeros at the end if needed; this does not change a decimal's value.",
              "To round to a given place, look at the digit immediately to its right. Increase the rounding digit by one if that next digit is 5 or more; otherwise leave it unchanged.",
            ],
            keyFacts: [
              {
                title: "Decimal alignment",
                statement:
                  "Align decimal points before adding or subtracting decimal numbers.",
              },
              {
                title: "Rounding",
                statement:
                  "A following digit of 5 or more rounds the stated digit up; a digit below 5 leaves it unchanged.",
              },
            ],
            workedExample: {
              problem:
                "A 2.75 kg bag of rice is combined with a 1.8 kg bag. Find the total mass.",
              steps: [
                "Write $1.8$ as $1.80$ to show hundredths.",
                "$2.75+1.80=4.55$",
              ],
              answer: "$4.55$ kg",
            },
            commonMistakes: [
              "Aligning the last digit instead of the decimal points",
              "Dropping a place-holding zero",
              "Rounding by looking at a digit other than the one immediately to the right",
            ],
            realLifeLink:
              "Decimal calculations are useful when weighing produce, measuring ingredients or recording distances in kilometres.",
          },
          questions: [
            {
              key: "g7-dec-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "What is the value of the digit 7 in $5.274$?",
              answer: {
                type: "mcq",
                options: [
                  "7 tenths",
                  "7 hundredths",
                  "7 thousandths",
                  "7 units",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Decimal place value",
                    statement:
                      "The first, second and third places after the decimal point are tenths, hundredths and thousandths.",
                  },
                ],
                steps: [
                  {
                    working:
                      "In $5.274$, 2 is tenths, 7 is hundredths and 4 is thousandths.",
                    reasoning:
                      "Counting places from the decimal point identifies the digit's value.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "7 hundredths, or $0.07$",
              },
            },
            {
              key: "g7-dec-2",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A sack of maize weighs 18.65 kg and a second sack weighs 7.8 kg. Find their combined mass.",
              answer: { type: "numeric", value: 26.45, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Decimal addition",
                    statement:
                      "Align decimal points so like place values are added.",
                  },
                ],
                steps: [
                  {
                    working: "$18.65+7.80$",
                    reasoning:
                      "Writing 7.8 as 7.80 aligns the hundredths and tenths places.",
                    marks: "M1",
                  },
                  {
                    working: "$18.65+7.80=26.45$",
                    reasoning:
                      "Adding the aligned place values gives the combined mass.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$26.45$ kg",
              },
            },
            {
              key: "g7-dec-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Round 36.748 to the nearest hundredth.",
              answer: { type: "numeric", value: 36.75 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Rounding decimals",
                    statement:
                      "To round to hundredths, inspect the thousandths digit.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The hundredths digit is 4; the thousandths digit is 8.",
                    reasoning:
                      "The thousandths digit determines whether the hundredths digit changes.",
                    marks: "M1",
                  },
                  {
                    working: "$36.748 \\approx 36.75$",
                    reasoning:
                      "Since 8 is at least 5, increase the hundredths digit by one.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$36.75$",
              },
            },
            {
              key: "g7-dec-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A shopkeeper has 12.5 kg of beans. She packs 3.75 kg into each of 3 bags. How many kilograms remain unpacked?",
              answer: { type: "numeric", value: 1.25, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Total packed",
                    statement:
                      "The total in equal bags is the number of bags multiplied by the mass per bag.",
                  },
                  {
                    kind: "principle",
                    title: "Remainder",
                    statement:
                      "Subtract the amount used from the original amount.",
                  },
                ],
                steps: [
                  {
                    working: "$3 \\times 3.75=11.25$ kg",
                    reasoning:
                      "Multiplication gives the total mass packed into the three bags.",
                    marks: "M1",
                  },
                  {
                    working: "$12.50-11.25$",
                    reasoning:
                      "Subtracting the packed mass from the stock gives the remainder.",
                    marks: "M1",
                  },
                  {
                    working: "$12.50-11.25=1.25$ kg",
                    reasoning:
                      "The subtraction is aligned by decimal place value.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$1.25$ kg",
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
        "Find squares and square roots of whole numbers and apply them to simple area problems.",
      concepts: [
        {
          slug: "perfect-squares-and-roots",
          title: "Perfect squares and square roots",
          summary:
            "Recognise perfect squares, calculate their square roots and use the inverse relationship.",
          lesson: {
            objectives: [
              "Calculate squares of whole numbers",
              "Recognise perfect-square numbers",
              "Find square roots and connect them to square area",
            ],
            explanation: [
              "The square of a number is the number multiplied by itself: $n^2=n \\times n$. For example, $9^2=81$. The superscript 2 means square, not multiply by 2.",
              "A square root reverses squaring. Since $9 \\times 9=81$, the principal square root is $\\sqrt{81}=9$. A perfect square is a whole number produced by squaring a whole number.",
              "The area of a square is side length multiplied by itself. Therefore, if the area is known, its side length is the positive square root of that area. Include the correct units for length and area.",
            ],
            keyFacts: [
              { title: "Square", statement: "$n^2=n \\times n$." },
              {
                title: "Square root",
                statement:
                  "$\\sqrt{n}$ is the non-negative number whose square is $n$.",
              },
            ],
            workedExample: {
              problem:
                "A square garden has area $144$ m$^2$. Find its side length.",
              steps: [
                "Side length $=\\sqrt{144}$ m.",
                "Since $12 \\times 12=144$, $\\sqrt{144}=12$.",
              ],
              answer: "$12$ m",
            },
            commonMistakes: [
              "Interpreting $7^2$ as $7 \\times 2$",
              "Giving both positive and negative values for the principal square root symbol",
              "Giving a square-root answer in square units instead of length units",
            ],
            realLifeLink:
              "Square roots help find the side length of a square plot when its area is known.",
          },
          questions: [
            {
              key: "g7-sq-1",
              difficulty: "foundation",
              marks: 1,
              prompt: "Evaluate $8^2$.",
              answer: {
                type: "mcq",
                options: ["16", "64", "10", "32"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Square",
                    statement: "$n^2$ means $n$ multiplied by itself.",
                  },
                ],
                steps: [
                  {
                    working: "$8^2=8 \\times 8=64$",
                    reasoning: "Squaring means using 8 as both factors.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "64",
              },
            },
            {
              key: "g7-sq-2",
              difficulty: "standard",
              marks: 2,
              prompt: "Find $\\sqrt{196}$.",
              answer: { type: "numeric", value: 14 },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Square root",
                    statement:
                      "The principal square root is the non-negative number whose square is the given number.",
                  },
                ],
                steps: [
                  {
                    working: "$14 \\times 14=196$",
                    reasoning:
                      "A number whose square is 196 is a square root of 196.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{196}=14$",
                    reasoning:
                      "The square-root symbol denotes the non-negative root.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "14",
              },
            },
            {
              key: "g7-sq-3",
              difficulty: "standard",
              marks: 2,
              prompt: "Which of these numbers is a perfect square?",
              answer: {
                type: "mcq",
                options: ["72", "90", "121", "150"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Perfect square",
                    statement:
                      "A perfect square is the product of a whole number multiplied by itself.",
                  },
                ],
                steps: [
                  {
                    working: "$11 \\times 11=121$",
                    reasoning:
                      "121 is produced by squaring the whole number 11.",
                    marks: "M1",
                  },
                  {
                    working: "Therefore 121 is the perfect square.",
                    reasoning:
                      "The other choices are not squares of whole numbers.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "121",
              },
            },
            {
              key: "g7-sq-4",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A square school compound has an area of 625 m$^2$. A path of width 2 m is marked all the way across the middle from one side to the opposite side. Find the area of the compound not covered by the path.",
              answer: { type: "numeric", value: 575, unit: "m^2" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a square",
                    statement: "$A=s^2$, so the side length is $s=\\sqrt{A}$.",
                  },
                  {
                    kind: "formula",
                    title: "Area of a rectangle",
                    statement: "$A=\\text{length} \\times \\text{width}$.",
                  },
                ],
                steps: [
                  {
                    working: "Side of square $=\\sqrt{625}=25$ m.",
                    reasoning:
                      "The square root of the area gives the compound's side length.",
                    marks: "M1",
                  },
                  {
                    working: "Path area $=25 \\times 2=50$ m$^2$.",
                    reasoning:
                      "The path is a 2 m-wide rectangle spanning the 25 m side.",
                    marks: "M1",
                  },
                  {
                    working: "$625-50=575$ m$^2$",
                    reasoning:
                      "Subtracting the path area leaves the uncovered compound area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$575$ m$^2$",
              },
            },
          ],
        },
      ],
    },
  ],
};
