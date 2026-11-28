import type { GradeExtras } from "../../types.ts";

/** Additional Grade 7 concepts and sub-strands (part a). */
export const extras: GradeExtras = {
  numbers: {
    concepts: {
      "whole-numbers": [
        {
          slug: "place-value-beyond-millions",
          title: "Place value to hundreds of millions",
          summary:
            "Read, write and partition whole numbers through the hundreds of millions place.",
          lesson: {
            objectives: [
              "Identify digit values up to hundreds of millions",
              "Write numbers in expanded form",
              "Compare large whole numbers by place value",
            ],
            explanation: [
              "In a whole number, each place to the left is ten times the place to its right. The groups are ones, thousands and millions; in $583,406,217$, the 5 is worth $500,000,000$ and the 8 is worth $80,000,000$.",
              "Expanded form shows the value contributed by each non-zero digit. Placeholders such as zero keep the remaining digits in the correct positions, so reading the groups from left to right prevents errors.",
              "To compare two large numbers, compare their digits from the greatest place value down. The first place where they differ determines which number is greater.",
            ],
            keyFacts: [
              {
                title: "Place value",
                statement:
                  "A digit's value equals its digit multiplied by its place value.",
              },
              {
                title: "Expanded form",
                statement:
                  "Write a number as the sum of the place values of its non-zero digits.",
              },
              {
                title: "Comparing",
                statement:
                  "Compare corresponding digits from the left; the first unequal digit decides the order.",
              },
            ],
            workedExample: {
              problem: "Write $307,052,481$ in expanded form.",
              steps: [
                "Read the groups as 307 million, 52 thousand and 481.",
                "$307,052,481=300,000,000+7,000,000+50,000+2,000+400+80+1$.",
              ],
              answer: "$300,000,000+7,000,000+50,000+2,000+400+80+1$",
            },
            commonMistakes: [
              "Giving a digit's face value instead of its place value",
              "Dropping a zero and shifting later digits",
              "Grouping digits incorrectly when reading a long number",
            ],
            realLifeLink:
              "Large population, national budget and agricultural production figures rely on careful reading of millions and hundreds of millions.",
          },
          questions: [
            {
              key: "g7xa-001",
              difficulty: "foundation",
              marks: 1,
              prompt: "What is the value of the digit 8 in $583,406,217$?",
              answer: {
                type: "mcq",
                options: [
                  "$8,000,000$",
                  "$80,000,000$",
                  "$800,000$",
                  "$800,000,000$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Place value",
                    statement:
                      "The value of a digit depends on the position it occupies.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The 8 is in the ten-millions place, so its value is $8\\times10,000,000=80,000,000$.",
                    reasoning:
                      "The place-value position, not the digit alone, determines its value.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$80,000,000$",
              },
            },
            {
              key: "g7xa-002",
              difficulty: "standard",
              marks: 2,
              prompt: "Write $406,030,205$ in expanded form.",
              answer: {
                type: "text",
                accepted: [
                  "400000000+6000000+30000+200+5",
                  "400,000,000 + 6,000,000 + 30,000 + 200 + 5",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Expanded form",
                    statement:
                      "A whole number is the sum of the place values represented by its non-zero digits.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Identify the non-zero places: 400,000,000; 6,000,000; 30,000; 200; 5.",
                    reasoning:
                      "Each digit contributes its value at its own place; zero places contribute nothing.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$406,030,205=400,000,000+6,000,000+30,000+200+5$.",
                    reasoning:
                      "Adding these place values reconstructs the original number.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$400,000,000+6,000,000+30,000+200+5$",
              },
            },
            {
              key: "g7xa-003",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Which number is greater: $298,765,432$ or $298,756,432$?",
              answer: {
                type: "mcq",
                options: [
                  "$298,756,432$",
                  "They are equal",
                  "$298,765,432$",
                  "Cannot be compared",
                ],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Compare by place value",
                    statement:
                      "Compare corresponding digits from left to right; the first unequal digit determines the greater number.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The hundred-millions, ten-millions and millions digits match; at the ten-thousands place, 6 is greater than 5.",
                    reasoning:
                      "The first unequal place decides the comparison, regardless of later digits.",
                    marks: "M1",
                  },
                  {
                    working: "$298,765,432>298,756,432$.",
                    reasoning:
                      "The first number has the larger digit at the first differing place.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$298,765,432$ is greater.",
              },
            },
            {
              key: "g7xa-004",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A county recorded $74,685,219$ residents across its districts. Write this number in words and state the value of the digit 6.",
              answer: {
                type: "text",
                accepted: [
                  "Seventy-four million, six hundred eighty-five thousand, two hundred nineteen; 600,000",
                  "Seventy-four million six hundred and eighty-five thousand two hundred and nineteen; 600,000",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Reading grouped whole numbers",
                    statement:
                      "Read a large whole number in three-digit groups, naming the millions, thousands and units groups.",
                  },
                  {
                    kind: "definition",
                    title: "Place value",
                    statement:
                      "A digit's value is set by its position in the number.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$74|685|219$ is 74 million, 685 thousand and 219.",
                    reasoning:
                      "Separating the digits into groups of three gives the correct number names.",
                    marks: "M1",
                  },
                  {
                    working: "The digit 6 is in the hundred-thousands place.",
                    reasoning:
                      "In the thousands group, 6 represents six hundred thousand.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Seventy-four million, six hundred eighty-five thousand, two hundred nineteen; value $600,000$.",
                    reasoning:
                      "The written name and digit value both reflect the grouped place values.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer:
                  "Seventy-four million, six hundred eighty-five thousand, two hundred nineteen; the 6 is worth $600,000$.",
              },
            },
          ],
        },
        {
          slug: "rounding-whole-numbers",
          title: "Rounding large whole numbers",
          summary:
            "Round whole numbers to a stated place value and use rounding to make sensible estimates.",
          lesson: {
            objectives: [
              "Round whole numbers to a named place",
              "Identify the deciding digit",
              "Use rounded values to estimate and check calculations",
            ],
            explanation: [
              "To round to a given place, keep the digit in that place and inspect the digit immediately to its right. If the deciding digit is 5, 6, 7, 8 or 9, increase the kept digit by one; if it is 0, 1, 2, 3 or 4, leave it unchanged.",
              "After rounding, replace every digit to the right of the chosen place with zero. This preserves the scale of the number while making it easier to communicate and calculate with.",
              "Rounding gives an estimate, not an exact value. Choose the place value that suits the purpose, such as the nearest thousand for a school attendance estimate or the nearest million for a population estimate.",
            ],
            keyFacts: [
              {
                title: "Deciding digit",
                statement:
                  "A following digit of 5 or more rounds the chosen digit up; a digit below 5 leaves it unchanged.",
              },
              {
                title: "Placeholder zeros",
                statement:
                  "When rounding a whole number, replace all digits to the right of the rounded place with zeros.",
              },
              {
                title: "Estimate",
                statement:
                  "A rounded result is approximate and should be labelled or understood as an estimate.",
              },
            ],
            workedExample: {
              problem: "Round $386,742,915$ to the nearest million.",
              steps: [
                "The millions digit is 6 and the next digit, in the hundred-thousands place, is 7.",
                "Since $7\\geq5$, increase 6 to 7 and replace following digits with zeros.",
              ],
              answer: "$387,000,000$",
            },
            commonMistakes: [
              "Inspecting a digit other than the one immediately after the chosen place",
              "Changing the wrong digit",
              "Writing an exact-value sign instead of indicating an approximation",
            ],
            realLifeLink:
              "Rounded totals help communicate approximate populations, school enrolments and market quantities quickly.",
          },
          questions: [
            {
              key: "g7xa-005",
              difficulty: "foundation",
              marks: 1,
              prompt: "Round $63,482$ to the nearest thousand.",
              answer: { type: "numeric", value: 63000 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Rounding to a place",
                    statement:
                      "To round to the nearest thousand, inspect the hundreds digit.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The thousands digit is 3 and the hundreds digit is 4, so keep 3 and replace later digits with zeros.",
                    reasoning:
                      "Four is below 5, so the thousands digit does not increase.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$63,000$",
              },
            },
            {
              key: "g7xa-006",
              difficulty: "standard",
              marks: 2,
              prompt: "Round $8,764,351$ to the nearest hundred thousand.",
              answer: { type: "numeric", value: 8800000 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Rounding",
                    statement:
                      "When rounding to hundred thousands, the ten-thousands digit determines whether the hundred-thousands digit increases.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The hundred-thousands digit is 7; the ten-thousands digit is 6.",
                    reasoning:
                      "The digit immediately to the right is the deciding digit.",
                    marks: "M1",
                  },
                  {
                    working: "$8,764,351\\approx8,800,000$.",
                    reasoning:
                      "Since 6 is at least 5, increase 7 to 8 and change following digits to zero.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$8,800,000$",
              },
            },
            {
              key: "g7xa-007",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school has 2,487 learners. Estimate the total number of learners in 6 schools by first rounding 2,487 to the nearest hundred.",
              answer: {
                type: "numeric",
                value: 15000,
                unit: "learners (approximately)",
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Estimate by rounding",
                    statement:
                      "Round a quantity to a convenient place value before calculating an approximate result.",
                  },
                ],
                steps: [
                  {
                    working: "$2,487\\approx2,500$ to the nearest hundred.",
                    reasoning:
                      "The tens digit 8 rounds the hundreds digit 4 up to 5.",
                    marks: "M1",
                  },
                  {
                    working: "$6\\times2,500=15,000$ learners.",
                    reasoning:
                      "Multiplying the rounded school enrolment by six gives the estimate.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Approximately 15,000 learners.",
              },
            },
            {
              key: "g7xa-008",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A market cooperative sold 48,762 kg of maize in one season and 51,348 kg in the next. Estimate the two-season total by rounding each amount to the nearest thousand, then give the exact total.",
              answer: {
                type: "text",
                accepted: [
                  "Estimate 100,000 kg; exact total 100,110 kg",
                  "100000 kg estimate; 100110 kg exact",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Rounding to thousands",
                    statement:
                      "Inspect the hundreds digit to round each amount to the nearest thousand.",
                  },
                  {
                    kind: "principle",
                    title: "Addition",
                    statement:
                      "The combined amount is the sum of the two seasonal amounts.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$48,762\\approx49,000$ and $51,348\\approx51,000$; estimated sum $=100,000$ kg.",
                    reasoning:
                      "The hundreds digits 7 and 3 respectively round the quantities up and down.",
                    marks: "M1",
                  },
                  {
                    working: "$48,762+51,348$.",
                    reasoning:
                      "The exact total is found by adding the original amounts rather than rounded values.",
                    marks: "M1",
                  },
                  {
                    working: "$48,762+51,348=100,110$ kg.",
                    reasoning:
                      "The exact result is close to the estimate, which is a useful reasonableness check.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer:
                  "Estimated total: 100,000 kg; exact total: 100,110 kg.",
              },
            },
          ],
        },
      ],
      factors: [
        {
          slug: "divisibility-tests",
          title: "Divisibility tests",
          summary:
            "Use digit and place-value patterns to test divisibility by 2, 3, 4, 5, 6, 8, 9, 10 and 11.",
          lesson: {
            objectives: [
              "Apply divisibility tests for common whole-number divisors",
              "Decide whether a number is divisible by more than one number",
              "Use divisibility to check factors without carrying out full division",
            ],
            explanation: [
              "A divisibility test uses a pattern in a number's digits to decide whether division leaves no remainder. The last digit tests divisibility by 2, 5 and 10; the last two digits test divisibility by 4; the last three digits test divisibility by 8.",
              "For 3 and 9, add the digits: a sum divisible by 3 or 9 means the original number is divisible by that divisor. A number is divisible by 6 when it is divisible by both 2 and 3.",
              "For 11, find the difference between the sums of alternating digits. If that difference is 0 or a multiple of 11, the number is divisible by 11. These tests identify divisibility, not necessarily the quotient.",
            ],
            keyFacts: [
              {
                title: "Last digits",
                statement:
                  "2: even last digit; 5: last digit 0 or 5; 10: last digit 0; 4 and 8: last two or three digits divisible by 4 or 8.",
              },
              {
                title: "Digit sums",
                statement:
                  "A number is divisible by 3 or 9 when its digit sum is divisible by 3 or 9 respectively.",
              },
              {
                title: "Composite tests",
                statement:
                  "Divisibility by 6 requires divisibility by both 2 and 3; for 11, alternating digit-sum difference is a multiple of 11.",
              },
            ],
            workedExample: {
              problem:
                "Test whether $2,376$ is divisible by 3, 4, 6, 8 and 11.",
              steps: [
                "Digit sum $=2+3+7+6=18$, so it is divisible by 3.",
                "Last two digits 76 are divisible by 4; last three digits 376 are divisible by 8.",
                "It is even, so divisibility by 2 and 3 gives divisibility by 6. Alternating sums are $2+7=9$ and $3+6=9$, difference 0, so it is divisible by 11.",
              ],
              answer: "It is divisible by 3, 4, 6, 8 and 11.",
            },
            commonMistakes: [
              "Testing 4 or 8 with too few final digits",
              "Assuming an even number is automatically divisible by 6",
              "Adding all digits for the divisibility test for 11",
            ],
            realLifeLink:
              "Divisibility tests help a shopkeeper, teacher or farmer check whether items can be shared evenly into groups.",
          },
          questions: [
            {
              key: "g7xa-009",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which number is divisible by both 2 and 5?",
              answer: {
                type: "mcq",
                options: ["132", "245", "370", "418"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Divisibility by 2 and 5",
                    statement: "A number divisible by both 2 and 5 ends in 0.",
                  },
                ],
                steps: [
                  {
                    working:
                      "370 ends in 0, so it is even and its last digit is 0.",
                    reasoning:
                      "The last-digit tests establish divisibility by both 2 and 5.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "370",
              },
            },
            {
              key: "g7xa-010",
              difficulty: "standard",
              marks: 2,
              prompt: "Is $4,326$ divisible by 6? Show why.",
              answer: {
                type: "text",
                accepted: [
                  "Yes; it is even and 4+3+2+6=15, divisible by 3",
                  "Yes, divisible by 2 and 3",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Divisibility by 6",
                    statement:
                      "A whole number is divisible by 6 exactly when it is divisible by both 2 and 3.",
                  },
                ],
                steps: [
                  {
                    working:
                      "4,326 ends in 6, so it is divisible by 2; digit sum $4+3+2+6=15$.",
                    reasoning:
                      "An even last digit tests divisibility by 2, and a digit sum divisible by 3 tests divisibility by 3.",
                    marks: "M1",
                  },
                  {
                    working:
                      "15 is divisible by 3, so 4,326 is divisible by 2 and 3, hence by 6.",
                    reasoning:
                      "Both required divisibility conditions are satisfied.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Yes, $4,326$ is divisible by 6.",
              },
            },
            {
              key: "g7xa-011",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Use a divisibility test to decide whether $5,148$ is divisible by 11.",
              answer: {
                type: "mcq",
                options: [
                  "No; the alternating-sum difference is 2",
                  "Yes; the alternating-sum difference is 0",
                  "No; its digit sum is 18",
                  "No; it is not even",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Divisibility by 11",
                    statement:
                      "A number is divisible by 11 when the difference between alternating digit sums is 0 or a multiple of 11.",
                  },
                ],
                steps: [
                  {
                    working: "Alternating sums: $5+4=9$ and $1+8=9$.",
                    reasoning:
                      "Group alternate digits, then compare the two sums.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Difference $=9-9=0$, so $5,148$ is divisible by 11.",
                    reasoning:
                      "Zero is a multiple of 11, so the divisibility condition is satisfied.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Yes, $5,148$ is divisible by 11.",
              },
            },
            {
              key: "g7xa-012",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Which of these numbers is divisible by both 8 and 9: 2,370; 2,430; 2,448; or 2,466? Show the tests.",
              answer: { type: "numeric", value: 2448 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Tests for 8 and 9",
                    statement:
                      "Divisibility by 8 is tested with the last three digits; divisibility by 9 is tested with the sum of all digits.",
                  },
                ],
                steps: [
                  {
                    working:
                      "For 2,448, the last three digits 448 equal $8\\times56$.",
                    reasoning: "This establishes divisibility by 8.",
                    marks: "M1",
                  },
                  {
                    working: "Digit sum $2+4+4+8=18=9\\times2$.",
                    reasoning:
                      "A digit sum divisible by 9 establishes divisibility by 9.",
                    marks: "M1",
                  },
                  {
                    working: "Therefore 2,448 is divisible by both 8 and 9.",
                    reasoning:
                      "It satisfies both tests; the other listed choices fail at least one test.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "2,448",
              },
            },
          ],
        },
        {
          slug: "prime-factorisation-and-common-multiples",
          title: "Prime factorisation, HCF and LCM",
          summary:
            "Use prime factorisation to find highest common factors and lowest common multiples in practical problems.",
          lesson: {
            objectives: [
              "Express a whole number as a product of prime factors",
              "Find an HCF and LCM from prime factors",
              "Choose HCF or LCM to solve equal-sharing and repeating-event problems",
            ],
            explanation: [
              "Prime factorisation writes a composite number as a product of prime numbers. Divide by prime factors until every factor is prime; for example, $60=2^2\\times3\\times5$.",
              "To find an HCF from prime factorizations, multiply only the prime factors shared by all numbers, using the smallest power of each. To find an LCM, include every prime factor that appears, using the greatest power of each.",
              "Use the HCF when making the greatest number of identical groups with no remainder. Use the LCM when finding the first time repeating events happen together, such as bells with different ringing intervals.",
            ],
            keyFacts: [
              {
                title: "Prime factorisation",
                statement:
                  "Write a composite number as a product of prime factors.",
              },
              {
                title: "HCF",
                statement:
                  "Multiply common prime factors using the smallest exponent in each factorisation.",
              },
              {
                title: "LCM",
                statement:
                  "Multiply all prime factors present using the greatest exponent in each factorisation.",
              },
            ],
            workedExample: {
              problem:
                "Two bells ring every 12 minutes and 18 minutes. If they ring together now, when will they next ring together?",
              steps: [
                "$12=2^2\\times3$ and $18=2\\times3^2$.",
                "The LCM is $2^2\\times3^2=36$ minutes.",
              ],
              answer: "They next ring together after 36 minutes.",
            },
            commonMistakes: [
              "Using the HCF for a repeating-event question",
              "Using the LCM for the greatest number of equal groups",
              "Taking the wrong power of a shared prime",
            ],
            realLifeLink:
              "Prime factors help plan repeating school bells and divide classroom supplies into equal groups without leftovers.",
          },
          questions: [
            {
              key: "g7xa-013",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which is the prime factorisation of 28?",
              answer: {
                type: "mcq",
                options: [
                  "$2\\times14$",
                  "$2^2\\times7$",
                  "$4\\times7$",
                  "$2\\times2\\times2\\times7$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Prime factorisation",
                    statement:
                      "A prime factorisation expresses a number as a product of prime numbers only.",
                  },
                ],
                steps: [
                  {
                    working: "$28=2\\times14=2\\times2\\times7=2^2\\times7$.",
                    reasoning:
                      "All factors in the final product, 2 and 7, are prime.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$2^2\\times7$",
              },
            },
            {
              key: "g7xa-014",
              difficulty: "standard",
              marks: 2,
              prompt: "Find the HCF of 36 and 60 using prime factorisation.",
              answer: { type: "numeric", value: 12 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "HCF from prime factors",
                    statement:
                      "Multiply the shared prime factors using the smallest exponent in either factorisation.",
                  },
                ],
                steps: [
                  {
                    working: "$36=2^2\\times3^2$ and $60=2^2\\times3\\times5$.",
                    reasoning:
                      "Prime factorisation shows which factors are common and their powers.",
                    marks: "M1",
                  },
                  {
                    working: "HCF $=2^2\\times3=12$.",
                    reasoning:
                      "The common primes are 2 and 3; use the smaller power of 3.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "12",
              },
            },
            {
              key: "g7xa-015",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A school bell rings every 12 minutes and another rings every 18 minutes. If they ring together at 9:00 a.m., at what time will they next ring together?",
              answer: {
                type: "text",
                accepted: [
                  "9:36 a.m.",
                  "9.36 am",
                  "36 minutes after 9:00 a.m.",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Lowest common multiple",
                    statement:
                      "The LCM is the earliest positive time interval that is a multiple of each repeating interval.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$12=2^2\\times3$ and $18=2\\times3^2$, so LCM $=2^2\\times3^2=36$ minutes.",
                    reasoning:
                      "The first simultaneous ring is determined by the least common multiple of the intervals.",
                    marks: "M1",
                  },
                  {
                    working: "9:00 a.m. + 36 minutes = 9:36 a.m.",
                    reasoning:
                      "Adding the interval to the starting time gives the next shared ringing time.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "9:36 a.m.",
              },
            },
            {
              key: "g7xa-016",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A teacher has 48 pens and 60 pencils and wants to make the greatest number of identical packs, using every item. How many packs can be made, and what will each pack contain?",
              answer: {
                type: "text",
                accepted: [
                  "12 packs, 4 pens and 5 pencils in each",
                  "12 packs; each has 4 pens and 5 pencils",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Equal grouping",
                    statement:
                      "The greatest number of identical groups that divide each supply exactly is the HCF of the quantities.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$48=2^4\\times3$ and $60=2^2\\times3\\times5$, so HCF $=2^2\\times3=12$.",
                    reasoning:
                      "The common prime factors with their smallest powers give the greatest group count.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$48\\div12=4$ pens and $60\\div12=5$ pencils per pack.",
                    reasoning: "Divide each total equally among the 12 packs.",
                    marks: "M1",
                  },
                  {
                    working:
                      "12 identical packs, each with 4 pens and 5 pencils.",
                    reasoning:
                      "Both item totals are used exactly, so the HCF grouping works without leftovers.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "12 packs, each containing 4 pens and 5 pencils.",
              },
            },
          ],
        },
      ],
      fractions: [
        {
          slug: "dividing-fractions-and-operation-order",
          title: "Dividing fractions and order of operations",
          summary:
            "Divide fractions by multiplying by the reciprocal and evaluate mixed-operation expressions in the correct order.",
          lesson: {
            objectives: [
              "Divide a fraction by a non-zero fraction",
              "Use reciprocals to turn division into multiplication",
              "Apply operation order to expressions containing fractions",
            ],
            explanation: [
              "Dividing by a fraction asks how many groups of that size fit. The inverse of multiplying by a fraction is multiplying by its reciprocal, so divide by $\\frac{a}{b}$ by multiplying by $\\frac{b}{a}$, provided the divisor is not zero.",
              "For example, $\\frac{3}{4}\\div\\frac{2}{5}=\\frac{3}{4}\\times\\frac{5}{2}$. Multiply numerators and denominators, then simplify. Keep the first fraction unchanged and invert only the second fraction.",
              "In an expression with several operations, do brackets first, then multiplication and division from left to right, followed by addition and subtraction from left to right. This convention gives one consistent value for the expression.",
            ],
            keyFacts: [
              {
                title: "Reciprocal",
                statement:
                  "The reciprocal of $\\frac{a}{b}$ is $\\frac{b}{a}$, where $a,b\\neq0$.",
              },
              {
                title: "Fraction division",
                statement:
                  "$\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}$ for non-zero divisors.",
              },
              {
                title: "Operation order",
                statement:
                  "Brackets, multiplication and division left to right, then addition and subtraction left to right.",
              },
            ],
            workedExample: {
              problem: "Evaluate $\\frac{1}{2}+\\frac{3}{4}\\div\\frac{1}{2}$.",
              steps: [
                "Divide before adding: $\\frac{3}{4}\\div\\frac{1}{2}=\\frac{3}{4}\\times\\frac{2}{1}=\\frac{3}{2}$.",
                "$\\frac{1}{2}+\\frac{3}{2}=\\frac{4}{2}=2$.",
              ],
              answer: "$2$",
            },
            commonMistakes: [
              "Inverting the first fraction instead of the divisor",
              "Adding before carrying out a division",
              "Forgetting to simplify the result",
            ],
            realLifeLink:
              "Fraction division helps determine how many smaller portions can be filled from a measured amount of food or liquid.",
          },
          questions: [
            {
              key: "g7xa-017",
              difficulty: "foundation",
              marks: 1,
              prompt: "Find $\\frac{2}{3}\\div\\frac{1}{6}$.",
              answer: { type: "numeric", value: 4 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Divide by a fraction",
                    statement:
                      "Dividing by a non-zero fraction is equivalent to multiplying by its reciprocal.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{2}{3}\\div\\frac{1}{6}=\\frac{2}{3}\\times\\frac{6}{1}=4$.",
                    reasoning:
                      "Invert the divisor and multiply; four sixths fit into two thirds.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "4",
              },
            },
            {
              key: "g7xa-018",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Calculate $\\frac{3}{5}\\div\\frac{9}{10}$ and give the answer in simplest form.",
              answer: { type: "numeric", value: 2 / 3 },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Fraction division",
                    statement:
                      "Keep the first fraction, change division to multiplication and invert the second fraction.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{3}{5}\\times\\frac{10}{9}$.",
                    reasoning:
                      "The reciprocal of the divisor $\\frac{9}{10}$ is $\\frac{10}{9}$.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{30}{45}=\\frac{2}{3}$.",
                    reasoning:
                      "Multiplying gives $\\frac{30}{45}$, which simplifies by dividing top and bottom by 15.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{2}{3}$",
              },
            },
            {
              key: "g7xa-019",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Evaluate $\\frac{1}{4}+\\frac{2}{3}\\times\\frac{3}{8}$.",
              answer: { type: "numeric", value: 1 / 2 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Order of operations",
                    statement:
                      "Multiplication is carried out before addition when there are no brackets.",
                  },
                  {
                    kind: "formula",
                    title: "Fraction multiplication",
                    statement:
                      "Multiply the numerators together and the denominators together.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{2}{3}\\times\\frac{3}{8}=\\frac{6}{24}=\\frac{1}{4}$.",
                    reasoning:
                      "Complete the multiplication first, then simplify the product.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}$.",
                    reasoning:
                      "The remaining like fractions are added by adding their numerators.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{1}{2}$",
              },
            },
            {
              key: "g7xa-020",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A jerrycan contains $2\\frac{1}{4}$ litres of juice. It is poured into cups that each hold $\\frac{3}{8}$ litre. How many full cups can be filled?",
              answer: { type: "numeric", value: 6, unit: "cups" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Number of portions",
                    statement:
                      "The number of equal portions is the total amount divided by the size of each portion.",
                  },
                  {
                    kind: "formula",
                    title: "Fraction division",
                    statement:
                      "Divide by a fraction by multiplying by its reciprocal.",
                  },
                ],
                steps: [
                  {
                    working: "$2\\frac{1}{4}=\\frac{9}{4}$ litres.",
                    reasoning:
                      "Convert the mixed number to an improper fraction before dividing.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{9}{4}\\div\\frac{3}{8}=\\frac{9}{4}\\times\\frac{8}{3}=6$.",
                    reasoning:
                      "The reciprocal of the cup capacity is $\\frac{8}{3}$; the quotient counts cups.",
                    marks: "M1",
                  },
                  {
                    working: "The quotient is exactly 6.",
                    reasoning:
                      "There is no fractional remainder, so six full cups can be filled.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "6 full cups",
              },
            },
          ],
        },
        {
          slug: "multi-step-fraction-word-problems",
          title: "Multi-step fraction word problems",
          summary:
            "Choose and combine fraction operations to solve everyday problems involving parts of a whole.",
          lesson: {
            objectives: [
              "Identify the whole and the quantity represented by each fraction",
              "Select addition, subtraction or multiplication from a context",
              "Solve multi-step fraction problems and state what the result represents",
            ],
            explanation: [
              "Begin by identifying the whole quantity and what each fraction refers to. A fraction of a whole is found by multiplying; fractions of the same whole can be added or subtracted after renaming them with a common denominator.",
              "Some problems have more than one step. If a farmer uses a fraction of the land and then a fraction of that used area for a crop, multiply the two fractions to express the crop area as a fraction of the original whole.",
              "Keep units and the reference whole clear. Simplify the final fraction and check that it makes sense: a part of a whole should not exceed the whole unless the context describes repeated quantities.",
            ],
            keyFacts: [
              {
                title: "Fraction of a quantity",
                statement:
                  "Find a fraction of a quantity by multiplying the fraction by that quantity.",
              },
              {
                title: "Like wholes",
                statement:
                  "Add or subtract fractions only after expressing them with a common denominator.",
              },
              {
                title: "Nested parts",
                statement:
                  "A fraction of a fraction is found by multiplying the fractions.",
              },
            ],
            workedExample: {
              problem:
                "A farmer plants $\\frac{2}{3}$ of a shamba with maize and uses $\\frac{3}{8}$ of the maize area for beans. What fraction of the whole shamba has beans?",
              steps: [
                "The bean area is $\\frac{3}{8}$ of the maize area, which is $\\frac{2}{3}$ of the whole.",
                "$\\frac{3}{8}\\times\\frac{2}{3}=\\frac{6}{24}=\\frac{1}{4}$.",
              ],
              answer: "$\\frac{1}{4}$ of the shamba",
            },
            commonMistakes: [
              "Using addition when a question asks for a fraction of a fraction",
              "Adding denominators instead of finding a common denominator",
              "Not stating which whole the final fraction describes",
            ],
            realLifeLink:
              "Farmers, cooks and learners use fractions to measure portions of a shamba, a recipe or a shared item.",
          },
          questions: [
            {
              key: "g7xa-021",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A family eats $\\frac{2}{8}$ of a cake. What fraction of the cake remains?",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{2}{8}$",
                  "$\\frac{6}{8}$",
                  "$\\frac{4}{8}$",
                  "$\\frac{8}{10}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Remainder of a whole",
                    statement:
                      "The whole is 1; the remaining fraction is 1 minus the fraction used.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$1-\\frac{2}{8}=\\frac{8}{8}-\\frac{2}{8}=\\frac{6}{8}$.",
                    reasoning:
                      "Express the whole cake in eighths and subtract the eaten portion.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{6}{8}$ of the cake, or $\\frac{3}{4}$",
              },
            },
            {
              key: "g7xa-022",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Wanjiku walks $\\frac{3}{5}$ km to school in the morning and $\\frac{2}{3}$ km home in the afternoon. How far does she walk altogether?",
              answer: { type: "numeric", value: 19 / 15, unit: "km" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Adding unlike fractions",
                    statement:
                      "Rename fractions with a common denominator before adding their numerators.",
                  },
                ],
                steps: [
                  {
                    working:
                      "LCM of 5 and 3 is 15; $\\frac{3}{5}=\\frac{9}{15}$ and $\\frac{2}{3}=\\frac{10}{15}$.",
                    reasoning:
                      "Fifteenths give both distances the same-sized units.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{9}{15}+\\frac{10}{15}=\\frac{19}{15}=1\\frac{4}{15}$ km.",
                    reasoning:
                      "Add the numerators and express the improper fraction as a mixed number.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$1\\frac{4}{15}$ km",
              },
            },
            {
              key: "g7xa-023",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A 24-litre water container is $\\frac{5}{6}$ full. How many litres of water are in it?",
              answer: { type: "numeric", value: 20, unit: "litres" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Fraction of a quantity",
                    statement:
                      "Multiply the fraction by the full quantity to find that part of it.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{5}{6}\\times24$.",
                    reasoning:
                      "The container holds five-sixths of its full 24-litre capacity.",
                    marks: "M1",
                  },
                  {
                    working: "$24\\div6\\times5=4\\times5=20$ litres.",
                    reasoning:
                      "One sixth is 4 litres, so five sixths is 20 litres.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "20 litres",
              },
            },
            {
              key: "g7xa-024",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A farmer uses $\\frac{3}{4}$ of a shamba for crops. Of the cropped area, $\\frac{2}{5}$ is planted with beans and $\\frac{1}{3}$ with maize. What fraction of the whole shamba is planted with beans or maize altogether?",
              answer: {
                type: "numeric",
                value: 11 / 20,
                unit: "of the shamba",
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Fraction of a fraction",
                    statement:
                      "Multiply fractions to find a part of an area that is itself a part of a whole.",
                  },
                  {
                    kind: "principle",
                    title: "Adding parts of the same whole",
                    statement:
                      "Fractions referring to the same whole are added using a common denominator.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Beans: $\\frac{3}{4}\\times\\frac{2}{5}=\\frac{3}{10}$ of the whole; maize: $\\frac{3}{4}\\times\\frac{1}{3}=\\frac{1}{4}$.",
                    reasoning:
                      "Each crop fraction applies to the cropped area, not directly to the whole shamba.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{3}{10}+\\frac{1}{4}=\\frac{6}{20}+\\frac{5}{20}$.",
                    reasoning:
                      "Both crop areas are now fractions of the same whole; use twentieths to add them.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{11}{20}$ of the shamba.",
                    reasoning:
                      "Adding the numerators gives the combined planted portion.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{11}{20}$ of the shamba",
              },
            },
          ],
        },
      ],
      decimals: [
        {
          slug: "fractions-and-recurring-decimals",
          title: "Fractions and recurring decimals",
          summary:
            "Convert terminating and recurring decimals to fractions and recognise their equivalent forms.",
          lesson: {
            objectives: [
              "Convert terminating decimals to fractions",
              "Recognise recurring decimals and convert simple recurring forms",
              "Convert fractions with denominators related to 10, 100 or 1,000 to decimals",
            ],
            explanation: [
              "A terminating decimal has a final digit. Write its digits over 10, 100, 1,000 and so on, according to the number of decimal places, then simplify. For example, $0.375=\\frac{375}{1000}=\\frac{3}{8}$.",
              "A recurring decimal has a digit or block of digits that repeats forever. A bar can show the repeating part, such as $0.\\overline{3}=0.333\\ldots=\\frac{1}{3}$. Familiar fractions such as thirds and elevenths produce recurring decimals.",
              "To convert a fraction to a decimal, divide the numerator by the denominator. A denominator whose prime factors are only 2 and 5 gives a terminating decimal; other denominators may give a recurring decimal.",
            ],
            keyFacts: [
              {
                title: "Terminating decimal",
                statement:
                  "Write the decimal over 10, 100, 1,000, etc., then simplify the fraction.",
              },
              {
                title: "Recurring notation",
                statement:
                  "$0.\\overline{3}=0.333\\ldots=\\frac{1}{3}$ and $0.\\overline{6}=\\frac{2}{3}$.",
              },
              {
                title: "Fraction to decimal",
                statement:
                  "Divide the numerator by the denominator; denominators with only prime factors 2 and 5 terminate.",
              },
            ],
            workedExample: {
              problem: "Convert $0.375$ to a fraction in simplest form.",
              steps: [
                "There are three decimal places: $0.375=\\frac{375}{1000}$.",
                "Divide numerator and denominator by 125: $\\frac{375}{1000}=\\frac{3}{8}$.",
              ],
              answer: "$\\frac{3}{8}$",
            },
            commonMistakes: [
              "Using the wrong power of 10 for the number of decimal places",
              "Forgetting to simplify a fraction",
              "Writing a recurring decimal as though its final shown digit is the end",
            ],
            realLifeLink:
              "Converting between fractions and decimals helps compare prices, portions and measurements in markets and recipes.",
          },
          questions: [
            {
              key: "g7xa-025",
              difficulty: "foundation",
              marks: 1,
              prompt: "Write $0.6$ as a fraction in simplest form.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{6}{100}$",
                  "$\\frac{3}{5}$",
                  "$\\frac{6}{5}$",
                  "$\\frac{1}{6}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Decimal as a fraction",
                    statement:
                      "One digit after the decimal point represents tenths.",
                  },
                ],
                steps: [
                  {
                    working: "$0.6=\\frac{6}{10}=\\frac{3}{5}$.",
                    reasoning:
                      "Six tenths simplifies by dividing numerator and denominator by 2.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{3}{5}$",
              },
            },
            {
              key: "g7xa-026",
              difficulty: "standard",
              marks: 2,
              prompt: "Convert $\\frac{7}{20}$ to a decimal.",
              answer: { type: "numeric", value: 0.35 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Fraction to decimal",
                    statement:
                      "A fraction is converted to a decimal by dividing its numerator by its denominator.",
                  },
                ],
                steps: [
                  {
                    working: "$7\\div20$.",
                    reasoning: "The fraction bar means division.",
                    marks: "M1",
                  },
                  {
                    working: "$7\\div20=0.35$.",
                    reasoning:
                      "The quotient is the decimal equivalent of the fraction.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.35$",
              },
            },
            {
              key: "g7xa-027",
              difficulty: "standard",
              marks: 2,
              prompt: "Write $0.\\overline{6}$ as a fraction in simplest form.",
              answer: { type: "text", accepted: ["2/3", "\\frac{2}{3}"] },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Recurring decimal",
                    statement:
                      "The recurring decimal $0.666\\ldots$ is equivalent to the fraction $\\frac{2}{3}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{2}{3}=0.666\\ldots$ by division.",
                    reasoning:
                      "Dividing 2 by 3 produces a 6 that repeats without ending.",
                    marks: "M1",
                  },
                  {
                    working: "$0.\\overline{6}=\\frac{2}{3}$.",
                    reasoning:
                      "The bar indicates that the digit 6 repeats indefinitely.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{2}{3}$",
              },
            },
            {
              key: "g7xa-028",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Convert $0.\\overline{27}$ to a fraction in simplest form. (The block 27 repeats.)",
              answer: { type: "text", accepted: ["3/11", "\\frac{3}{11}"] },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Recurring block",
                    statement:
                      "A two-digit block repeating in a decimal can be written over 99 before simplification.",
                  },
                ],
                steps: [
                  {
                    working: "$0.\\overline{27}=\\frac{27}{99}$.",
                    reasoning:
                      "Two repeating digits correspond to a denominator of 99.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Divide 27 and 99 by 9: $\\frac{27}{99}=\\frac{3}{11}$.",
                    reasoning:
                      "Simplifying gives an equivalent fraction in lowest terms.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{3}{11}=0.272727\\ldots$.",
                    reasoning:
                      "The repeating block 27 confirms the fraction matches the decimal.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{3}{11}$",
              },
            },
          ],
        },
        {
          slug: "multiplying-and-dividing-decimals",
          title: "Multiplying and dividing decimals",
          summary:
            "Multiply and divide decimals using place value and check results with estimates.",
          lesson: {
            objectives: [
              "Multiply decimal numbers accurately",
              "Divide decimals by whole numbers and simple decimal divisors",
              "Use estimation to check the size of a decimal answer",
            ],
            explanation: [
              "To multiply decimals, multiply as if the numbers were whole numbers, then place the decimal point so the product has the combined number of decimal places in both factors. Estimate first to catch misplaced decimal points.",
              "To divide by a decimal, multiply both the dividend and divisor by the same power of 10 until the divisor is a whole number. The quotient stays the same because both numbers have been scaled equally.",
              "In a context, check the unit and scale. Multiplying a length by a number below 1 gives a smaller amount, while dividing by a number below 1 can give a larger quotient.",
            ],
            keyFacts: [
              {
                title: "Decimal multiplication",
                statement:
                  "The product has as many decimal places as the total decimal places in the factors before simplifying trailing zeros.",
              },
              {
                title: "Decimal division",
                statement:
                  "Multiply dividend and divisor by the same power of 10 to make the divisor a whole number.",
              },
              {
                title: "Estimation",
                statement:
                  "Estimate the magnitude first to check that the decimal point is sensible.",
              },
            ],
            workedExample: {
              problem: "Calculate $15.6\\div0.4$.",
              steps: [
                "Multiply both numbers by 10: $15.6\\div0.4=156\\div4$.",
                "$156\\div4=39$.",
              ],
              answer: "$39$",
            },
            commonMistakes: [
              "Placing the decimal point in a product without counting decimal places",
              "Moving the decimal in only one number during division",
              "Assuming division by a decimal must make the answer smaller",
            ],
            realLifeLink:
              "Decimal multiplication and division are useful for calculating the cost of weighed produce or splitting measured quantities.",
          },
          questions: [
            {
              key: "g7xa-029",
              difficulty: "foundation",
              marks: 1,
              prompt: "Calculate $0.4\\times0.3$.",
              answer: { type: "numeric", value: 0.12 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Decimal multiplication",
                    statement:
                      "Multiply the digits as whole numbers, then account for the decimal places in both factors.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$4\\times3=12$ and there are two decimal places altogether, so the product is $0.12$.",
                    reasoning:
                      "Each factor has one decimal place, giving two places in the product.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.12$",
              },
            },
            {
              key: "g7xa-030",
              difficulty: "standard",
              marks: 2,
              prompt: "Calculate $2.4\\times0.35$.",
              answer: { type: "numeric", value: 0.84 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Decimal multiplication",
                    statement:
                      "The number of decimal places in the product is the sum of those in the factors.",
                  },
                ],
                steps: [
                  {
                    working: "$24\\times35=840$.",
                    reasoning:
                      "Ignore decimal points temporarily and multiply the whole-number digits.",
                    marks: "M1",
                  },
                  {
                    working:
                      "There are three decimal places in the factors, so $2.4\\times0.35=0.840=0.84$.",
                    reasoning:
                      "Place the decimal three places from the right and remove the unnecessary final zero.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.84$",
              },
            },
            {
              key: "g7xa-031",
              difficulty: "standard",
              marks: 2,
              prompt: "Calculate $15.6\\div0.4$.",
              answer: { type: "numeric", value: 39 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Equivalent quotient",
                    statement:
                      "Multiplying both dividend and divisor by the same non-zero number leaves the quotient unchanged.",
                  },
                ],
                steps: [
                  {
                    working: "$15.6\\div0.4=156\\div4$.",
                    reasoning:
                      "Multiply both numbers by 10 to make the divisor a whole number.",
                    marks: "M1",
                  },
                  {
                    working: "$156\\div4=39$.",
                    reasoning:
                      "The whole-number division gives the unchanged quotient.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$39$",
              },
            },
            {
              key: "g7xa-032",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A market vendor has 6.3 kg of beans and packs them equally into bags holding 0.45 kg each. How many full bags can be filled?",
              answer: { type: "numeric", value: 14, unit: "bags" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Number of equal groups",
                    statement:
                      "Divide the total quantity by the amount in one group to find the number of groups.",
                  },
                  {
                    kind: "property",
                    title: "Equivalent quotient",
                    statement:
                      "Scale both terms of a division by the same power of 10 to make the divisor a whole number.",
                  },
                ],
                steps: [
                  {
                    working: "$6.3\\div0.45=630\\div45$.",
                    reasoning:
                      "Multiplying both quantities by 100 preserves the quotient and clears the divisor's decimal places.",
                    marks: "M1",
                  },
                  {
                    working: "$630\\div45=14$.",
                    reasoning: "$45\\times14=630$, so the quotient is exact.",
                    marks: "M1",
                  },
                  {
                    working: "14 full bags.",
                    reasoning:
                      "No beans remain because the division has no remainder.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "14 full bags",
              },
            },
          ],
        },
      ],
      "squares-and-square-roots": [
        {
          slug: "squares-and-square-roots-of-decimals",
          title: "Squares and square roots of decimals",
          summary:
            "Square decimal numbers and find square roots of decimal perfect squares using place value.",
          lesson: {
            objectives: [
              "Square decimals by multiplying a number by itself",
              "Recognise decimal perfect squares",
              "Find decimal square roots using equivalent whole-number squares",
            ],
            explanation: [
              "A square is a number multiplied by itself. For a decimal, multiply as usual and count the decimal places in both factors; for example, $0.4^2=0.4\\times0.4=0.16$.",
              "To find the square root of a decimal perfect square, identify a decimal whose square gives the number. Scaling by powers of 10 can turn the problem into a familiar whole-number square, as $\\sqrt{0.81}=\\sqrt{81}/10=0.9$.",
              "Check a proposed square root by squaring it. Remember that the principal square root symbol gives the non-negative root, and use the same unit conventions as for other square-root problems.",
            ],
            keyFacts: [
              {
                title: "Decimal square",
                statement:
                  "To square a decimal, multiply it by itself and place the decimal using the factor place values.",
              },
              {
                title: "Square root",
                statement:
                  "The principal square root of a non-negative number is the non-negative number whose square equals it.",
              },
              {
                title: "Scaling",
                statement: "$\\sqrt{0.81}=0.9$ because $0.9^2=0.81$.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{2.25}$.",
              steps: [
                "Since $2.25=225/100$, $\\sqrt{2.25}=\\sqrt{225}/\\sqrt{100}$.",
                "$15/10=1.5$, and checking gives $1.5^2=2.25$.",
              ],
              answer: "$1.5$",
            },
            commonMistakes: [
              "Treating squaring as multiplying by 2",
              "Placing the decimal point incorrectly after squaring",
              "Giving a negative value for the principal square root",
            ],
            realLifeLink:
              "Decimal squares and roots can be used when measuring square plots whose side lengths include tenths of a metre.",
          },
          questions: [
            {
              key: "g7xa-033",
              difficulty: "foundation",
              marks: 1,
              prompt: "Calculate $0.4^2$.",
              answer: {
                type: "mcq",
                options: ["$0.8$", "$0.16$", "$0.04$", "$1.6$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Square",
                    statement:
                      "Squaring a number means multiplying it by itself.",
                  },
                ],
                steps: [
                  {
                    working: "$0.4\\times0.4=0.16$.",
                    reasoning:
                      "Four tenths multiplied by four tenths is sixteen hundredths.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.16$",
              },
            },
            {
              key: "g7xa-034",
              difficulty: "standard",
              marks: 2,
              prompt: "Find $\\sqrt{0.81}$.",
              answer: { type: "numeric", value: 0.9 },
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
                    working: "$0.9\\times0.9=0.81$.",
                    reasoning:
                      "Testing the tenths number 0.9 reproduces the decimal under the root.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{0.81}=0.9$.",
                    reasoning:
                      "The non-negative square root is selected by the principal-root convention.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.9$",
              },
            },
            {
              key: "g7xa-035",
              difficulty: "standard",
              marks: 2,
              prompt: "Find $\\sqrt{2.25}$.",
              answer: { type: "numeric", value: 1.5 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Square roots and scaling",
                    statement:
                      "A decimal perfect square can be related to a whole-number square by scaling both decimal places consistently.",
                  },
                ],
                steps: [
                  {
                    working: "$2.25=225/100$, so $\\sqrt{2.25}=15/10$.",
                    reasoning: "$225=15^2$ and $100=10^2$.",
                    marks: "M1",
                  },
                  {
                    working: "$15/10=1.5$.",
                    reasoning: "The positive decimal squares to 2.25.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$1.5$",
              },
            },
            {
              key: "g7xa-036",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A square patio has area $0.0064$ m$^2$. Find the length of one side.",
              answer: { type: "numeric", value: 0.08, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a square",
                    statement:
                      "For a square, area $A=s^2$, so its positive side length is $s=\\sqrt{A}$.",
                  },
                ],
                steps: [
                  {
                    working: "$0.0064=64/10,000$.",
                    reasoning:
                      "Writing the decimal as a fraction exposes the familiar square 64 and square 10,000.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{0.0064}=8/100=0.08$.",
                    reasoning: "$\\sqrt{64}=8$ and $\\sqrt{10,000}=100$.",
                    marks: "M1",
                  },
                  {
                    working: "Check: $0.08^2=0.0064$.",
                    reasoning:
                      "The positive root gives the side length, measured in metres.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$0.08$ m",
              },
            },
          ],
        },
        {
          slug: "square-roots-of-fractions",
          title: "Square roots of fractions",
          summary:
            "Simplify square roots of fractions by finding roots of numerator and denominator or using prime factors.",
          lesson: {
            objectives: [
              "Recognise fractions whose numerator and denominator are perfect squares",
              "Find and simplify the principal square root of a fraction",
              "Verify a fractional root by squaring it",
            ],
            explanation: [
              "When the numerator and denominator are perfect squares, take their positive square roots separately: $\\sqrt{\\frac{a^2}{b^2}}=\\frac{a}{b}$ for positive $a$ and $b$. For example, $\\sqrt{\\frac{49}{64}}=\\frac{7}{8}$.",
              "If a fraction is not already in simplest form, simplify it first or use prime factorisation to identify square factors. A perfect-square fraction has square numerator and denominator after simplification.",
              "The square-root symbol denotes the principal, non-negative root. Check the result by squaring the answer and confirming that it equals the original fraction.",
            ],
            keyFacts: [
              {
                title: "Root of a fraction",
                statement:
                  "$\\sqrt{\\frac{a}{b}}=\\frac{\\sqrt a}{\\sqrt b}$ when $a\\geq0$ and $b>0$.",
              },
              {
                title: "Perfect-square fraction",
                statement:
                  "If $a=m^2$ and $b=n^2$, then $\\sqrt{\\frac{a}{b}}=\\frac{m}{n}$ for positive $m,n$.",
              },
              {
                title: "Verification",
                statement:
                  "Square the proposed root to check that it equals the original fraction.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{\\frac{196}{225}}$.",
              steps: [
                "$196=14^2$ and $225=15^2$.",
                "$\\sqrt{\\frac{196}{225}}=\\frac{14}{15}$; squaring gives $\\frac{196}{225}$.",
              ],
              answer: "$\\frac{14}{15}$",
            },
            commonMistakes: [
              "Taking the square root of the numerator but not the denominator",
              "Forgetting that the principal square root is non-negative",
              "Failing to simplify the fraction before identifying square factors",
            ],
            realLifeLink:
              "Fractional square roots can describe the side length of a square plot when its area is given as a fraction of a square unit.",
          },
          questions: [
            {
              key: "g7xa-037",
              difficulty: "foundation",
              marks: 1,
              prompt: "Find $\\sqrt{\\frac{49}{64}}$.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{7}{8}$",
                  "$\\frac{49}{8}$",
                  "$\\frac{7}{64}$",
                  "$\\frac{8}{7}$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Root of a perfect-square fraction",
                    statement:
                      "Take the non-negative square root of the numerator and denominator separately.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\sqrt{49}=7$ and $\\sqrt{64}=8$, so $\\sqrt{\\frac{49}{64}}=\\frac{7}{8}$.",
                    reasoning:
                      "Both 49 and 64 are perfect squares, and 7 and 8 are positive.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{7}{8}$",
              },
            },
            {
              key: "g7xa-038",
              difficulty: "standard",
              marks: 2,
              prompt: "Find $\\sqrt{\\frac{81}{100}}$.",
              answer: { type: "numeric", value: 0.9 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Square root of a quotient",
                    statement:
                      "For non-negative numerator and positive denominator, the root of a fraction is the fraction of the roots.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sqrt{81}=9$ and $\\sqrt{100}=10$.",
                    reasoning:
                      "The numerator and denominator are perfect squares.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{\\frac{81}{100}}=\\frac{9}{10}$.",
                    reasoning:
                      "The positive root fraction is in simplest form.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{9}{10}$",
              },
            },
            {
              key: "g7xa-039",
              difficulty: "standard",
              marks: 2,
              prompt: "Simplify and find $\\sqrt{\\frac{144}{225}}$.",
              answer: { type: "text", accepted: ["4/5", "\\frac{4}{5}"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Simplifying before rooting",
                    statement:
                      "An equivalent simplified fraction has the same value and can make its square factors easier to see.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{144}{225}=\\frac{16}{25}$ after dividing by 9.",
                    reasoning:
                      "Simplification reduces numerator and denominator by their common factor.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{\\frac{16}{25}}=\\frac{4}{5}$.",
                    reasoning:
                      "16 and 25 are perfect squares, with positive roots 4 and 5.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{4}{5}$",
              },
            },
            {
              key: "g7xa-040",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A square garden has area $\\frac{25}{36}$ m$^2$. Find its side length and verify your answer.",
              answer: { type: "numeric", value: 5 / 6, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Square area",
                    statement:
                      "The side length of a square is the positive square root of its area.",
                  },
                  {
                    kind: "property",
                    title: "Root of a fraction",
                    statement:
                      "For a fraction of perfect squares, take the positive root of its numerator and denominator.",
                  },
                ],
                steps: [
                  {
                    working: "Side $=\\sqrt{\\frac{25}{36}}$ m.",
                    reasoning:
                      "Taking the square root reverses the area formula $A=s^2$.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{\\frac{25}{36}}=\\frac{5}{6}$ m.",
                    reasoning: "$25=5^2$ and $36=6^2$.",
                    marks: "M1",
                  },
                  {
                    working: "$\\left(\\frac{5}{6}\\right)^2=\\frac{25}{36}$.",
                    reasoning:
                      "Squaring the side verifies it reproduces the given area.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{5}{6}$ m",
              },
            },
          ],
        },
      ],
    },
  },
  algebra: {
    concepts: {
      "algebraic-expressions": [
        {
          slug: "forming-expressions-from-word-statements",
          title: "Forming expressions from word statements",
          summary:
            "Translate multi-step verbal descriptions and repeated quantities into algebraic expressions.",
          lesson: {
            objectives: [
              "Choose a variable for an unknown quantity",
              "Translate operation words into algebra",
              "Represent repeated quantities and fixed amounts in an expression",
            ],
            explanation: [
              "A variable stands for a quantity that may be unknown or may change. Translate a statement in the order it is described, noting which operation applies to which quantity; for instance, 'five less than twice a number' is $2n-5$.",
              "A repeated equal quantity is represented by multiplication: three items at $x$ shillings each cost $3x$ shillings. A fixed amount added to or taken from that total is written as a separate constant.",
              "An expression describes a value but does not claim that it equals another value. Use brackets when an operation applies to a whole group, then check the expression with a simple value if helpful.",
            ],
            keyFacts: [
              {
                title: "Repeated quantity",
                statement:
                  "A quantity repeated $k$ times is written as $k$ multiplied by that quantity, such as $kx$.",
              },
              {
                title: "Order in phrases",
                statement:
                  "'Less than' reverses the order: five less than $2n$ is $2n-5$.",
              },
              {
                title: "Expression",
                statement:
                  "An algebraic expression represents a quantity but has no equality sign unless an equation is stated.",
              },
            ],
            workedExample: {
              problem:
                "An exercise book costs KSh $b$. Write an expression for the cost of 4 books and a ruler costing KSh 35.",
              steps: [
                "Four books cost $4b$ shillings.",
                "Add the fixed ruler cost of 35 shillings.",
              ],
              answer: "$4b+35$ shillings",
            },
            commonMistakes: [
              "Reversing phrases such as 'less than'",
              "Writing repeated addition instead of a concise product",
              "Treating an expression as an equation without an equals sign",
            ],
            realLifeLink:
              "Expressions can describe a shopping bill when the price of one item or the number of items is not yet known.",
          },
          questions: [
            {
              key: "g7xa-041",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Write an expression for five less than twice a number $n$.",
              answer: {
                type: "mcq",
                options: ["$5-2n$", "$2n-5$", "$5n-2$", "$2(n-5)$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Translating word statements",
                    statement:
                      "Twice a number is $2n$; 'five less than' means subtract 5 from that quantity.",
                  },
                ],
                steps: [
                  {
                    working: "$2n-5$.",
                    reasoning: "First form twice $n$, then subtract five.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$2n-5$",
              },
            },
            {
              key: "g7xa-042",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A matatu fare is KSh $f$ per learner. Write an expression for the fares of 7 learners plus one fixed booking charge of KSh 80.",
              answer: { type: "text", accepted: ["7f+80", "7 f + 80"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total cost",
                    statement:
                      "The total is the sum of repeated equal fares and the fixed booking charge.",
                  },
                ],
                steps: [
                  {
                    working: "Seven fares cost $7f$.",
                    reasoning:
                      "Multiply the fare per learner by the number of learners.",
                    marks: "M1",
                  },
                  {
                    working: "Add the fixed 80: $7f+80$.",
                    reasoning:
                      "The booking charge is paid once, so it is added as a constant.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$7f+80$ shillings",
              },
            },
            {
              key: "g7xa-043",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner has $p$ pencils, buys 3 more, then shares the pencils equally between 2 friends. Write an expression for the number each friend receives.",
              answer: {
                type: "text",
                accepted: ["(p+3)/2", "(p + 3) / 2", "\\frac{p+3}{2}"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Grouping operations",
                    statement:
                      "Brackets show that addition is completed before division when the whole total is shared.",
                  },
                ],
                steps: [
                  {
                    working: "The total number of pencils is $p+3$.",
                    reasoning:
                      "The 3 new pencils are added to the original amount before sharing.",
                    marks: "M1",
                  },
                  {
                    working: "Each friend receives $\\frac{p+3}{2}$ pencils.",
                    reasoning:
                      "Divide the full total by 2 to represent equal sharing.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$\\frac{p+3}{2}$ pencils each",
              },
            },
            {
              key: "g7xa-044",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school bus carries $n$ learners. A second bus carries 8 fewer learners than the first. Write and simplify an expression for the total number of learners on both buses.",
              answer: { type: "text", accepted: ["2n-8", "2n − 8", "n+(n-8)"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Representing related quantities",
                    statement:
                      "Express each quantity in terms of the same variable, then add quantities to find a total.",
                  },
                ],
                steps: [
                  {
                    working: "First bus: $n$; second bus: $n-8$.",
                    reasoning: "The second carries eight fewer than the first.",
                    marks: "M1",
                  },
                  {
                    working: "Total $=n+(n-8)$.",
                    reasoning: "Add the number of learners on the two buses.",
                    marks: "M1",
                  },
                  {
                    working: "$n+n-8=2n-8$.",
                    reasoning:
                      "Collect the like terms $n+n$ to simplify the expression.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$2n-8$ learners",
              },
            },
          ],
        },
        {
          slug: "factorising-by-common-factor",
          title: "Factorising by a common factor",
          summary:
            "Rewrite algebraic expressions as products by taking out the greatest common factor.",
          lesson: {
            objectives: [
              "Identify the greatest common factor of terms",
              "Factorise expressions with numeric and variable factors",
              "Check factorisation by expanding the brackets",
            ],
            explanation: [
              "Factorising reverses expanding brackets. Find the greatest factor shared by every term, then write it outside brackets and place the remaining parts inside.",
              "For $6x+9$, both coefficients are divisible by 3, so $6x+9=3(2x+3)$. When a variable is common, include it in the factor taken out, as in $8y^2+12y=4y(2y+3)$.",
              "Check by multiplying the outside factor through each term in the brackets. If expansion returns the original expression, the factorisation is correct.",
            ],
            keyFacts: [
              {
                title: "Common factor",
                statement:
                  "A common factor divides every term in the expression.",
              },
              {
                title: "Factorising",
                statement:
                  "$ab+ac=a(b+c)$; the shared factor is placed outside brackets.",
              },
              {
                title: "Check",
                statement:
                  "Expand the brackets to verify that factorisation reproduces the original expression.",
              },
            ],
            workedExample: {
              problem: "Factorise $10x+15$.",
              steps: [
                "The greatest common factor of 10 and 15 is 5.",
                "$10x+15=5(2x+3)$.",
                "Check: $5(2x)+5(3)=10x+15$.",
              ],
              answer: "$5(2x+3)$",
            },
            commonMistakes: [
              "Taking out a factor that does not divide every term",
              "Forgetting to divide each term by the outside factor",
              "Changing addition to multiplication between the terms",
            ],
            realLifeLink:
              "Factorising can reveal a shared price or quantity in a total made from several equal groups.",
          },
          questions: [
            {
              key: "g7xa-045",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "Factorise $6x+12$ by taking out the greatest common factor.",
              answer: {
                type: "mcq",
                options: ["$6(x+2)$", "$3(2x+12)$", "$2(3x+12)$", "$6x(1+2)$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Common-factor law",
                    statement:
                      "$ab+ac=a(b+c)$, so a common factor can be taken outside brackets.",
                  },
                ],
                steps: [
                  {
                    working: "$6x+12=6(x+2)$.",
                    reasoning:
                      "Six divides both terms and leaves $x$ and 2 inside the brackets.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$6(x+2)$",
              },
            },
            {
              key: "g7xa-046",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $8y+20$ fully.",
              answer: { type: "text", accepted: ["4(2y+5)", "4(2y + 5)"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Greatest common factor",
                    statement:
                      "Take out the greatest number that divides every term, leaving no further common numerical factor inside.",
                  },
                ],
                steps: [
                  {
                    working: "The greatest common factor of 8 and 20 is 4.",
                    reasoning:
                      "Four divides both coefficients and is greater than their other common factors.",
                    marks: "M1",
                  },
                  {
                    working: "$8y+20=4(2y+5)$.",
                    reasoning:
                      "Dividing each term by 4 gives the terms inside the brackets.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$4(2y+5)$",
              },
            },
            {
              key: "g7xa-047",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $12a^2+18a$ fully.",
              answer: { type: "text", accepted: ["6a(2a+3)", "6a(2a + 3)"] },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Factorising a common variable factor",
                    statement:
                      "Factor out the common numerical and variable factors from every term.",
                  },
                ],
                steps: [
                  {
                    working:
                      "The greatest common factor of $12a^2$ and $18a$ is $6a$.",
                    reasoning:
                      "Both coefficients share 6 and both terms contain at least one factor of $a$.",
                    marks: "M1",
                  },
                  {
                    working: "$12a^2+18a=6a(2a+3)$.",
                    reasoning: "Dividing each term by $6a$ gives $2a$ and 3.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$6a(2a+3)$",
              },
            },
            {
              key: "g7xa-048",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Factorise $15m^2-25m$ fully, then verify your answer by expanding it.",
              answer: { type: "text", accepted: ["5m(3m-5)", "5m(3m − 5)"] },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Common-factor law",
                    statement:
                      "$ab-ac=a(b-c)$; factorising reverses distribution.",
                  },
                ],
                steps: [
                  {
                    working: "The greatest common factor is $5m$.",
                    reasoning:
                      "Both coefficients share 5 and both terms contain $m$.",
                    marks: "M1",
                  },
                  {
                    working: "$15m^2-25m=5m(3m-5)$.",
                    reasoning:
                      "Dividing each term by $5m$ leaves $3m$ and $-5$.",
                    marks: "M1",
                  },
                  {
                    working: "$5m(3m-5)=15m^2-25m$.",
                    reasoning:
                      "Distributing $5m$ returns the original expression, verifying the factorisation.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$5m(3m-5)$",
              },
            },
          ],
        },
      ],
      "linear-equations": [
        {
          slug: "forming-equations-from-word-problems",
          title: "Forming equations from word problems",
          summary:
            "Represent a practical situation as a linear equation and solve it using inverse operations.",
          lesson: {
            objectives: [
              "Identify the unknown and assign it a variable",
              "Translate a total or relationship into an equation",
              "Solve and check the answer in the original context",
            ],
            explanation: [
              "Begin by naming the unknown with a variable. Express each part of the situation in terms of that variable, then use the stated total or relationship to form an equation with an equals sign.",
              "Solve the equation by undoing operations in reverse order. Apply each operation to both sides so equality is maintained; once the variable is isolated, interpret its value with the appropriate unit.",
              "Substitute the result into the original situation to check it. A correct solution should satisfy the equation and make practical sense, such as a positive whole number of items.",
            ],
            keyFacts: [
              {
                title: "Unknown",
                statement:
                  "Choose a variable to represent the quantity asked for.",
              },
              {
                title: "Equation",
                statement:
                  "Use the equals sign to express that two quantities in the situation have the same value.",
              },
              {
                title: "Check",
                statement:
                  "Substitute the solution into the original equation and context.",
              },
            ],
            workedExample: {
              problem:
                "Five equal school trip fares and a KSh 180 booking charge total KSh 1,180. Find one fare, $f$.",
              steps: [
                "Form $5f+180=1,180$.",
                "Subtract 180: $5f=1,000$; divide by 5: $f=200$.",
                "Check: $5(200)+180=1,180$.",
              ],
              answer: "Each fare is KSh 200.",
            },
            commonMistakes: [
              "Forgetting to include a fixed charge",
              "Writing an expression without setting it equal to the known total",
              "Giving a numerical answer without checking its unit or context",
            ],
            realLifeLink:
              "Equations can find an unknown item price or fare from a group purchase total.",
          },
          questions: [
            {
              key: "g7xa-049",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "A number $x$ increased by 12 is 31. Which equation represents this statement?",
              answer: {
                type: "mcq",
                options: ["$12x=31$", "$x-12=31$", "$x+12=31$", "$x=31+12$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Equation",
                    statement:
                      "An equation uses an equals sign to state that two quantities have the same value.",
                  },
                ],
                steps: [
                  {
                    working: "$x+12=31$.",
                    reasoning:
                      "'Increased by 12' means add 12 to the number, and the result equals 31.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$x+12=31$",
              },
            },
            {
              key: "g7xa-050",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Four equal bags of rice and a KSh 30 delivery charge cost KSh 430. Form an equation and find the cost, $r$, of one bag.",
              answer: { type: "numeric", value: 100, unit: "KSh per bag" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total cost equation",
                    statement:
                      "The sum of the repeated item costs and fixed charge equals the total bill.",
                  },
                  {
                    kind: "law",
                    title: "Balance principle",
                    statement:
                      "Subtracting the same amount from both sides and then dividing both sides preserves equality.",
                  },
                ],
                steps: [
                  {
                    working: "$4r+30=430$.",
                    reasoning:
                      "Four bags cost $4r$, and the delivery charge is added once.",
                    marks: "M1",
                  },
                  {
                    working: "$4r=400$, so $r=100$.",
                    reasoning:
                      "Subtract 30, then divide by 4 to isolate one bag's cost.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$r=100$; one bag costs KSh 100.",
              },
            },
            {
              key: "g7xa-051",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A learner starts with KSh 340, buys 5 identical exercise books and has KSh 40 left. If each book costs KSh $b$, form an equation and find $b$.",
              answer: { type: "numeric", value: 60, unit: "KSh per book" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Money balance",
                    statement:
                      "The amount spent plus the amount remaining equals the starting amount.",
                  },
                  {
                    kind: "law",
                    title: "Solving an equation",
                    statement:
                      "Use inverse operations on both sides to isolate the unknown.",
                  },
                ],
                steps: [
                  {
                    working: "$5b+40=340$.",
                    reasoning:
                      "The five book costs and the remaining 40 shillings make the starting 340 shillings.",
                    marks: "M1",
                  },
                  {
                    working: "$5b=300$, so $b=60$.",
                    reasoning:
                      "Subtract 40, then divide the spending for five books by 5.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$b=60$; each book costs KSh 60.",
              },
            },
            {
              key: "g7xa-052",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school trip costs KSh 1,260. The school pays KSh 210 towards the bus and the remaining cost is shared equally by 7 learners. Form an equation for one learner's contribution $c$ and solve it.",
              answer: { type: "numeric", value: 150, unit: "KSh per learner" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Shared cost",
                    statement:
                      "The fixed contribution plus the sum of equal learner contributions equals the total cost.",
                  },
                  {
                    kind: "law",
                    title: "Solving a linear equation",
                    statement:
                      "Apply inverse operations equally to both sides to isolate the unknown.",
                  },
                ],
                steps: [
                  {
                    working: "$7c+210=1,260$.",
                    reasoning:
                      "Seven learners each contribute $c$, and the school adds KSh 210.",
                    marks: "M1",
                  },
                  {
                    working: "$7c=1,050$.",
                    reasoning:
                      "Subtract the school's contribution from both sides.",
                    marks: "M1",
                  },
                  {
                    working: "$c=1,050\\div7=150$.",
                    reasoning:
                      "Divide the learners' share equally among the seven learners.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Each learner contributes KSh 150.",
              },
            },
          ],
        },
        {
          slug: "solving-linear-equations-with-brackets",
          title: "Solving equations with brackets",
          summary:
            "Solve linear equations by expanding brackets or applying inverse operations while maintaining equality.",
          lesson: {
            objectives: [
              "Expand a single bracket in a linear equation",
              "Solve equations with the unknown on both sides",
              "Check a solution by substitution",
            ],
            explanation: [
              "When a number multiplies a bracket, distribute it to every term inside: $a(b+c)=ab+ac$. After expanding, collect like terms where needed.",
              "To solve an equation, collect variable terms on one side and constants on the other using equal operations on both sides. Undo multiplication by dividing only after the additive terms have been moved.",
              "Check by substituting the value into both sides of the original equation. The two sides must be equal; this catches errors made while expanding or moving terms.",
            ],
            keyFacts: [
              {
                title: "Distributive law",
                statement: "$a(b+c)=ab+ac$ and $a(b-c)=ab-ac$.",
              },
              {
                title: "Equality balance",
                statement:
                  "Adding, subtracting, multiplying or dividing both sides by the same allowed quantity preserves equality.",
              },
              {
                title: "Check",
                statement:
                  "Substitution into the original equation must make its left and right sides equal.",
              },
            ],
            workedExample: {
              problem: "Solve $3(x+2)=27$.",
              steps: [
                "Expand: $3x+6=27$.",
                "Subtract 6: $3x=21$; divide by 3: $x=7$.",
                "Check: $3(7+2)=27$.",
              ],
              answer: "$x=7$",
            },
            commonMistakes: [
              "Multiplying only the first term inside a bracket",
              "Moving a term across the equals sign without changing its operation",
              "Checking a transformed equation instead of the original one",
            ],
            realLifeLink:
              "Equations with brackets model a group price where the same rate applies to a combined quantity.",
          },
          questions: [
            {
              key: "g7xa-053",
              difficulty: "foundation",
              marks: 1,
              prompt: "Expand $2(x+4)$.",
              answer: {
                type: "mcq",
                options: ["$2x+4$", "$2x+8$", "$x+8$", "$2x+6$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Distributive law",
                    statement:
                      "$a(b+c)=ab+ac$; multiply the factor outside by every term inside.",
                  },
                ],
                steps: [
                  {
                    working: "$2(x+4)=2x+8$.",
                    reasoning: "Distribute 2 to both $x$ and 4.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$2x+8$",
              },
            },
            {
              key: "g7xa-054",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $3(x+2)=27$.",
              answer: { type: "numeric", value: 7 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Distributive law",
                    statement:
                      "Expand the bracket by multiplying the outside factor by every term inside.",
                  },
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Apply the same inverse operations to both sides to isolate the unknown.",
                  },
                ],
                steps: [
                  {
                    working: "$3x+6=27$, so $3x=21$.",
                    reasoning: "Expand first, then subtract 6 from each side.",
                    marks: "M1",
                  },
                  {
                    working: "$x=21\\div3=7$.",
                    reasoning: "Divide both sides by 3 to leave $x$ alone.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$x=7$",
              },
            },
            {
              key: "g7xa-055",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $5x+8=3x+22$.",
              answer: { type: "numeric", value: 7 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equality balance",
                    statement:
                      "Subtracting or adding the same term on both sides preserves equality.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$2x+8=22$ after subtracting $3x$ from both sides.",
                    reasoning:
                      "Collect variable terms on one side without changing the equation's balance.",
                    marks: "M1",
                  },
                  {
                    working: "$2x=14$, so $x=7$.",
                    reasoning:
                      "Subtract 8 and divide by 2 to isolate the variable.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$x=7$",
              },
            },
            {
              key: "g7xa-056",
              difficulty: "advanced",
              marks: 3,
              prompt: "Solve $4(2x-1)=3x+16$ and check your solution.",
              answer: { type: "numeric", value: 4 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Distributive law",
                    statement:
                      "Multiply the factor outside a bracket by every term inside.",
                  },
                  {
                    kind: "law",
                    title: "Equality balance",
                    statement:
                      "Perform equivalent operations on both sides of an equation.",
                  },
                ],
                steps: [
                  {
                    working: "$8x-4=3x+16$.",
                    reasoning: "Expand the bracket using the distributive law.",
                    marks: "M1",
                  },
                  {
                    working: "$5x=20$, so $x=4$.",
                    reasoning:
                      "Subtract $3x$ and add 4 to both sides, then divide by 5.",
                    marks: "M1",
                  },
                  {
                    working: "Left side $=4(8-1)=28$; right side $=12+16=28$.",
                    reasoning:
                      "Both sides agree when $x=4$, so the solution checks.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$x=4$",
              },
            },
          ],
        },
      ],
      "linear-inequalities": [
        {
          slug: "solving-compound-inequalities",
          title: "Solving compound inequalities",
          summary:
            "Solve double inequalities by applying equivalent operations to all three parts.",
          lesson: {
            objectives: [
              "Interpret a double inequality with two bounds",
              "Solve a compound inequality using inverse operations",
              "Describe the values that satisfy both bounds",
            ],
            explanation: [
              "A compound or double inequality places a variable between a lower and an upper bound, such as $2<x\\leq6$. It means both conditions must be true at the same time.",
              "When the variable appears in the middle, apply the same addition, subtraction or positive multiplication or division to all three parts. This preserves both inequality relationships.",
              "Check that the final interval satisfies both original bounds. In a counting context, list or state only whole-number values when the quantity cannot be fractional.",
            ],
            keyFacts: [
              {
                title: "Between two bounds",
                statement:
                  "$a<x\\leq b$ means $x$ is greater than $a$ and less than or equal to $b$.",
              },
              {
                title: "Equivalent operations",
                statement:
                  "Apply the same addition, subtraction or positive scaling to all three parts of a double inequality.",
              },
              {
                title: "Integer context",
                statement:
                  "A count must be a whole number even when the inequality describes an interval of real numbers.",
              },
            ],
            workedExample: {
              problem: "Solve $5<2x+1\\leq13$.",
              steps: [
                "Subtract 1 throughout: $4<2x\\leq12$.",
                "Divide all parts by 2: $2<x\\leq6$.",
              ],
              answer: "$2<x\\leq6$",
            },
            commonMistakes: [
              "Applying an operation to only one side of a double inequality",
              "Changing an endpoint that includes equality into a strict endpoint",
              "Listing fractional counts in a context that requires whole people or items",
            ],
            realLifeLink:
              "Double inequalities describe acceptable ranges such as a school trip budget or a vehicle load between two limits.",
          },
          questions: [
            {
              key: "g7xa-057",
              difficulty: "foundation",
              marks: 1,
              prompt: "Which statement describes $3<x\\leq7$?",
              answer: {
                type: "mcq",
                options: [
                  "$x$ is at least 3 and less than 7",
                  "$x$ is greater than 3 and at most 7",
                  "$x$ is between 3 and 7, including both",
                  "$x$ is less than 3 or at least 7",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Double inequality",
                    statement:
                      "The left relation and right relation must both be true; $<$ excludes an endpoint and $\\leq$ includes it.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$3<x$ means greater than 3; $x\\leq7$ means at most 7.",
                    reasoning:
                      "Read each inequality symbol separately and combine the conditions.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$x$ is greater than 3 and at most 7.",
              },
            },
            {
              key: "g7xa-058",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $4< x+3\\leq10$.",
              answer: {
                type: "text",
                accepted: ["1<x<=7", "1 < x ≤ 7", "1<x\\leq7"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equivalent compound inequality",
                    statement:
                      "Subtracting the same number from all three parts preserves both inequality relationships.",
                  },
                ],
                steps: [
                  {
                    working: "$4-3<x+3-3\\leq10-3$.",
                    reasoning: "Subtract 3 throughout to isolate $x$.",
                    marks: "M1",
                  },
                  {
                    working: "$1<x\\leq7$.",
                    reasoning:
                      "The lower endpoint remains strict and the upper endpoint remains inclusive.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$1<x\\leq7$",
              },
            },
            {
              key: "g7xa-059",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $2\\leq3n-1<11$.",
              answer: {
                type: "text",
                accepted: ["1<=n<4", "1 ≤ n < 4", "1\\leq n<4"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Equivalent operations",
                    statement:
                      "Adding the same amount and dividing by a positive number preserve the direction of each inequality.",
                  },
                ],
                steps: [
                  {
                    working: "$3\\leq3n<12$ after adding 1 to all three parts.",
                    reasoning:
                      "Adding 1 isolates the term containing $n$ while preserving both bounds.",
                    marks: "M1",
                  },
                  {
                    working: "$1\\leq n<4$ after dividing throughout by 3.",
                    reasoning:
                      "Three is positive, so neither inequality direction changes.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$1\\leq n<4$",
              },
            },
            {
              key: "g7xa-060",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A learner has KSh 100. A notebook costs KSh 12 and a pen costs KSh 8. The learner must spend more than KSh 40 but no more than KSh 76. If $n$ is the number of notebooks and the learner buys 2 pens, find the possible whole-number values of $n$.",
              answer: { type: "text", accepted: ["3, 4, 5", "n=3, 4 or 5"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Total spending",
                    statement:
                      "Total cost is the sum of each item's price multiplied by its quantity.",
                  },
                  {
                    kind: "definition",
                    title: "Compound inequality",
                    statement:
                      "A value must satisfy both the lower and upper spending limits.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Spending is $12n+2(8)=12n+16$, so $40<12n+16\\leq76$.",
                    reasoning:
                      "Two pens cost KSh 16; include that fixed amount with the notebook cost.",
                    marks: "M1",
                  },
                  {
                    working: "$24<12n\\leq60$, hence $2<n\\leq5$.",
                    reasoning:
                      "Subtract 16 throughout and divide by positive 12.",
                    marks: "M1",
                  },
                  {
                    working: "$n=3,4,5$.",
                    reasoning:
                      "The possible whole numbers are integers strictly greater than 2 and no greater than 5.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$n=3,4$ or $5$ notebooks.",
              },
            },
          ],
        },
        {
          slug: "representing-inequalities-on-number-lines",
          title: "Representing inequalities on number lines",
          summary:
            "Represent simple and compound inequality solution sets with open or closed endpoints and shaded intervals.",
          lesson: {
            objectives: [
              "Choose open or closed endpoints for inequality symbols",
              "Show a solution set by shading the correct direction",
              "Read interval information from a number-line description",
            ],
            explanation: [
              "A number line represents all possible values of a variable. Use an open endpoint for a strict inequality ($<$ or $>$), because the boundary is not included; use a closed endpoint for $\\leq$ or $\\geq$, because the boundary is included.",
              "Shade to the left for values less than a boundary and to the right for values greater than a boundary. A compound inequality between two bounds is shown by shading only the interval between its endpoints.",
              "With text-only descriptions, state the endpoint style and direction of shading precisely. For instance, $-2\\leq x<4$ has a closed endpoint at $-2$, an open endpoint at 4, and shading between them.",
            ],
            keyFacts: [
              {
                title: "Open endpoint",
                statement:
                  "Use an open circle when the boundary is excluded: $x<a$ or $x>a$.",
              },
              {
                title: "Closed endpoint",
                statement:
                  "Use a closed circle when the boundary is included: $x\\leq a$ or $x\\geq a$.",
              },
              {
                title: "Shading",
                statement:
                  "Shade left for less-than values, right for greater-than values, and between bounds for a double inequality.",
              },
            ],
            workedExample: {
              problem:
                "Describe the number-line representation of $-2\\leq x<4$.",
              steps: [
                "The value $-2$ is included, so mark it with a closed endpoint.",
                "The value 4 is excluded, so mark it with an open endpoint.",
                "Shade the interval between $-2$ and 4.",
              ],
              answer: "Closed at $-2$, open at 4, shaded between them.",
            },
            commonMistakes: [
              "Using an open endpoint for an inclusive inequality",
              "Shading in the wrong direction",
              "Shading outside the two bounds instead of between them",
            ],
            realLifeLink:
              "A number line makes allowable ranges visible, such as a temperature range for storing food or a safe weight range.",
          },
          questions: [
            {
              key: "g7xa-061",
              difficulty: "foundation",
              marks: 1,
              prompt:
                "For $x\\geq4$, what endpoint and shading describe the number-line solution?",
              answer: {
                type: "mcq",
                options: [
                  "Open at 4, shade left",
                  "Closed at 4, shade right",
                  "Open at 4, shade right",
                  "Closed at 4, shade left",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Number-line inequality",
                    statement:
                      "An inclusive greater-than inequality uses a closed endpoint and includes values to the right.",
                  },
                ],
                steps: [
                  {
                    working: "$\\geq$ includes 4 and values greater than 4.",
                    reasoning:
                      "Equality requires a closed endpoint; greater values lie to its right.",
                    marks: "B1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Closed endpoint at 4; shade to the right.",
              },
            },
            {
              key: "g7xa-062",
              difficulty: "standard",
              marks: 2,
              prompt: "Describe the number-line representation of $x< -1$.",
              answer: {
                type: "text",
                accepted: [
                  "Open circle at -1; shade left",
                  "Open at -1 and shade to the left",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Strict inequality on a number line",
                    statement:
                      "A strict inequality excludes its boundary, while values less than the boundary lie to the left.",
                  },
                ],
                steps: [
                  {
                    working: "Use an open endpoint at $-1$.",
                    reasoning:
                      "The strict symbol $<$ means $x$ cannot equal $-1$.",
                    marks: "M1",
                  },
                  {
                    working: "Shade to the left of $-1$.",
                    reasoning:
                      "Numbers less than $-1$ are positioned to its left.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "Open endpoint at $-1$, shaded to the left.",
              },
            },
            {
              key: "g7xa-063",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A number line has a closed endpoint at 2, an open endpoint at 6, and shading between them. Write the inequality it represents.",
              answer: {
                type: "text",
                accepted: ["2<=x<6", "2 ≤ x < 6", "2\\leq x<6"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Reading number-line endpoints",
                    statement:
                      "A closed endpoint includes its value; an open endpoint excludes its value; shading between them gives values in the interval.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Closed at 2 gives $x\\geq2$; open at 6 gives $x<6$.",
                    reasoning:
                      "Translate each endpoint into the corresponding inclusive or strict comparison.",
                    marks: "M1",
                  },
                  {
                    working: "Together, $2\\leq x<6$.",
                    reasoning:
                      "The shading between endpoints means both bounds apply at once.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer: "$2\\leq x<6$",
              },
            },
            {
              key: "g7xa-064",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Describe the number-line representation of $-3<x\\leq4$, and state which of $-3, 0, 4, 5$ are included.",
              answer: {
                type: "text",
                accepted: [
                  "Open at -3, closed at 4, shade between; 0 and 4",
                  "Open circle at -3, closed circle at 4, shade between; includes 0 and 4",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Compound inequality representation",
                    statement:
                      "A double inequality is shown by its two endpoints and shading only the values satisfying both bounds.",
                  },
                ],
                steps: [
                  {
                    working:
                      "Open endpoint at $-3$ and closed endpoint at 4; shade between.",
                    reasoning:
                      "$-3$ is excluded by $<$, while 4 is included by $\\leq$.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$-3$ is not included; 0 and 4 are included; 5 is not included.",
                    reasoning:
                      "Test each value against both bounds: $-3<x\\leq4$.",
                    marks: "M1",
                  },
                  {
                    working: "Included listed values are 0 and 4.",
                    reasoning: "Both lie above $-3$ and at or below 4.",
                    marks: "A1",
                  },
                ],
                examinerNotes: [
                  "Common errors include reversing an operation, mishandling place value or inequality endpoints, or omitting the requested unit or interpretation; use the question-specific working to identify the likely error.",
                ],
                finalAnswer:
                  "Open at $-3$, closed at 4, shade between; of the listed values, 0 and 4 are included.",
              },
            },
          ],
        },
      ],
    },
  },
};
