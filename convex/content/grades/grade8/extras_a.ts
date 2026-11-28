import type { GradeExtras } from "../../types.ts";

/** Additional Grade 8 concepts and sub-strands (part a). */
export const extras: GradeExtras = {
  numbers: {
    concepts: {
      integers: [
        {
          slug: "locating-and-comparing-integers",
          title: "Locating and comparing integers",
          summary:
            "Place signed integers on a number line and compare their positions in numerical and everyday contexts.",
          lesson: {
            objectives: [
              "Place positive and negative integers on a number line",
              "Compare and order integers",
              "Interpret integers used for temperatures, floors and money owed",
            ],
            explanation: [
              "A number line extends in both directions from zero. Positive integers lie to the right and negative integers to the left; the farther right a number is, the greater its value. This means, for example, that $-2>-5$ even though 5 is greater than 2, because $-2$ is farther to the right.",
              "Choose equal intervals when drawing or reading a number line. In context, decide what zero represents before assigning signs: a temperature below $0^\\circ$C, a basement floor below ground level or a debt may be represented by a negative integer.",
            ],
            keyFacts: [
              {
                title: "Position and order",
                statement:
                  "On a number line, numbers increase from left to right.",
              },
              {
                title: "Opposites",
                statement:
                  "$a$ and $-a$ are the same distance from zero on opposite sides.",
              },
            ],
            workedExample: {
              problem:
                "Order the temperatures $-4^\\circ$C, $3^\\circ$C and $-1^\\circ$C from coldest to warmest.",
              steps: [
                "Place them on the number line: $-4<-1<0<3$",
                "Read from left to right for increasing temperature",
              ],
              answer: "$-4^\\circ$C, $-1^\\circ$C, $3^\\circ$C",
            },
            commonMistakes: [
              "Assuming $-4>-1$ because 4 is greater than 1",
              "Placing zero to the left of negative integers",
              "Forgetting to identify the meaning of zero in a context",
            ],
            realLifeLink:
              "Negative integers describe temperatures below freezing, floors below ground level, and debts or account balances below zero.",
          },
          questions: [
            {
              key: "g8xa-intline-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Which integer is farthest to the left on a number line: $-3$, $2$, $-7$ or $0$?",
              answer: {
                type: "mcq",
                options: ["$-3$", "$2$", "$-7$", "$0$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Number-line order",
                    statement:
                      "The smaller integer lies farther to the left on a number line.",
                  },
                ],
                steps: [
                  {
                    working: "$-7<-3<0<2$",
                    reasoning:
                      "Order the integers from left to right using their positions relative to zero.",
                    marks: "M1",
                  },
                  {
                    working: "Choose $-7$",
                    reasoning:
                      "$-7$ is the least integer in the list and therefore lies farthest left.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-7$",
                examinerNotes: [
                  "Do not choose 2 by comparing absolute values only; direction from zero matters.",
                ],
              },
            },
            {
              key: "g8xa-intline-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "At dawn, Lodwar is at $-2^\\circ$C and Nairobi is at $5^\\circ$C. By how many degrees is Nairobi warmer?",
              answer: { type: "numeric", value: 7, unit: "°C" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Difference on a number line",
                    statement:
                      "The difference between two temperatures is the distance between their positions on the number line.",
                  },
                ],
                steps: [
                  {
                    working: "$5-(-2)$",
                    reasoning:
                      "Find the distance from $-2$ to 5 by subtracting the lower temperature from the higher one.",
                    marks: "M1",
                  },
                  {
                    working: "$5+2=7$",
                    reasoning:
                      "Subtracting a negative is addition, so the temperature difference is 7 degrees.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Nairobi is $7^\\circ$C warmer.",
                examinerNotes: [
                  "The signed change from Lodwar to Nairobi is $+7^\\circ$C.",
                ],
              },
            },
            {
              key: "g8xa-intline-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A lift is on floor $-2$. It rises 6 floors. On which floor does it stop?",
              answer: { type: "numeric", value: 4, unit: "floor" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Integer movement",
                    statement:
                      "Moving upward on a floor-number line increases the floor number.",
                  },
                ],
                steps: [
                  {
                    working: "$-2+6$",
                    reasoning:
                      "Rising six floors means add 6 to the starting floor number.",
                    marks: "M1",
                  },
                  {
                    working: "$-2+6=4$",
                    reasoning:
                      "Counting six floors upward from floor $-2$ ends on floor 4.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The lift stops on floor 4.",
                examinerNotes: [
                  "Floor $-2$ is two levels below ground, so the six-floor rise passes floor 0.",
                ],
              },
            },
            {
              key: "g8xa-intline-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A hiker starts at a point represented by $-3$ m relative to a marked level, climbs 8 m, then descends 6 m. Give the final position and state whether it is above or below the marked level.",
              answer: {
                type: "text",
                accepted: [
                  "-1 m, below",
                  "-1 m below the marked level",
                  "-1; below",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Signed displacement",
                    statement:
                      "An upward movement is positive and a downward movement is negative relative to the chosen level.",
                  },
                  {
                    kind: "definition",
                    title: "Sign of position",
                    statement:
                      "A negative final position is below the reference level.",
                  },
                ],
                steps: [
                  {
                    working: "$-3+8-6$",
                    reasoning:
                      "Add the climb and subtract the descent from the initial signed position.",
                    marks: "M1",
                  },
                  {
                    working: "$-3+8=5$, then $5-6=-1$",
                    reasoning: "Evaluate the movements in their stated order.",
                    marks: "M1",
                  },
                  {
                    working: "$-1<0$",
                    reasoning:
                      "A negative final position is below the marked level.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "The hiker is 1 m below the marked level ($-1$ m).",
                examinerNotes: ["The descent is subtracted, not added."],
              },
            },
          ],
        },
        {
          slug: "integer-addition-subtraction-in-context",
          title: "Adding and subtracting integers in context",
          summary:
            "Represent real-life gains, losses and changes with signed integers, then calculate the resulting value.",
          lesson: {
            objectives: [
              "Translate gains and losses into signed integers",
              "Calculate a final value after integer changes",
              "Explain a negative or positive result in context",
            ],
            explanation: [
              "An integer change describes both size and direction. A gain, rise or deposit is positive; a loss, fall or withdrawal is negative. Add each signed change to the starting value to find the final value.",
              "Subtracting a negative change is equivalent to adding its positive opposite. A useful check is to decide whether the answer should rise or fall before calculating, then interpret the sign in the original context.",
            ],
            keyFacts: [
              {
                title: "Net change",
                statement:
                  "$\\text{final value}=\\text{starting value}+\\text{signed changes}$",
              },
              { title: "Opposite change", statement: "$a-(-b)=a+b$" },
            ],
            workedExample: {
              problem:
                "A shopkeeper has KSh 120 in a till, pays out KSh 175, then receives KSh 40. What is the net till balance relative to zero?",
              steps: [
                "Represent the payout as $-175$ and the receipt as $+40$",
                "$120-175+40=-15$",
              ],
              answer: "The balance is KSh 15 below zero ($-15$).",
            },
            commonMistakes: [
              "Representing a loss or withdrawal as positive",
              "Ignoring the starting amount",
              "Reporting a negative balance as positive money available",
            ],
            realLifeLink:
              "Daily account movements, changes in temperatures and score differences can all be calculated as signed integer changes.",
          },
          questions: [
            {
              key: "g8xa-intctx-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A school team has 3 points and loses 5 points. What is its new score relative to zero?",
              answer: {
                type: "mcq",
                options: ["$8$", "$-8$", "$2$", "$-2$"],
                correctIndex: 3,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Signed changes",
                    statement:
                      "A loss is represented by a negative integer and is added to the starting score.",
                  },
                ],
                steps: [
                  {
                    working: "$3+(-5)$",
                    reasoning:
                      "The team begins at 3 points and the loss is a change of $-5$.",
                    marks: "M1",
                  },
                  {
                    working: "$3-5=-2$",
                    reasoning: "The final score is two points below zero.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-2$ points",
                examinerNotes: [
                  "Adding 5 would model a gain rather than a loss.",
                ],
              },
            },
            {
              key: "g8xa-intctx-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A farmer's M-Pesa float is KSh 640. She pays KSh 850 for supplies and later receives KSh 300. Find the final balance relative to the original zero balance.",
              answer: { type: "numeric", value: 90, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Balance changes",
                    statement:
                      "Add deposits and subtract payments from the starting balance.",
                  },
                ],
                steps: [
                  {
                    working: "$640-850+300$",
                    reasoning:
                      "The purchase is an outflow and the later receipt is an inflow.",
                    marks: "M1",
                  },
                  {
                    working: "$-210+300=90$",
                    reasoning:
                      "Combine the signed transactions to find the remaining balance.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 90",
                examinerNotes: [
                  "The intermediate balance is negative KSh 210 before the receipt.",
                ],
              },
            },
            {
              key: "g8xa-intctx-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "The temperature is $4^\\circ$C at midday. It falls by $9^\\circ$C overnight. What is the overnight temperature?",
              answer: { type: "numeric", value: -5, unit: "°C" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Temperature change",
                    statement:
                      "A fall in temperature is a negative change added to the starting temperature.",
                  },
                ],
                steps: [
                  {
                    working: "$4+(-9)$",
                    reasoning: "Represent the fall of 9 degrees by $-9$.",
                    marks: "M1",
                  },
                  {
                    working: "$4-9=-5$",
                    reasoning: "The result is five degrees below zero.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-5^\\circ$C",
                examinerNotes: [
                  "A fall of 9 is not the same as a final temperature of $-9^\\circ$C.",
                ],
              },
            },
            {
              key: "g8xa-intctx-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school trip account starts at KSh 2,500. The school pays a bus deposit of KSh 3,200, receives a contribution of KSh 1,450, then pays KSh 600 for entry tickets. Find the final balance and state whether money remains or is owed.",
              answer: {
                type: "text",
                accepted: ["KSh 150 remains", "150 remains", "KSh 150 credit"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Net account balance",
                    statement:
                      "The balance is the starting amount plus signed receipts and payments.",
                  },
                  {
                    kind: "convention",
                    title: "Balance interpretation",
                    statement:
                      "A positive balance is money remaining; a negative balance is an amount owed.",
                  },
                ],
                steps: [
                  {
                    working: "$2500-3200+1450-600$",
                    reasoning:
                      "Represent each payment as negative and the contribution as positive.",
                    marks: "M1",
                  },
                  {
                    working: "$-700+1450-600=750-600=150$",
                    reasoning:
                      "Combine the transactions in order to obtain the final signed balance.",
                    marks: "M1",
                  },
                  {
                    working: "$150>0$",
                    reasoning:
                      "The positive balance means the school still has money rather than owing money.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "KSh 150 remains in the account.",
                examinerNotes: [
                  "A negative intermediate balance does not determine the final balance after later receipts.",
                ],
              },
            },
          ],
        },
      ],
      fractions: [
        {
          slug: "mixed-fraction-operations",
          title: "Mixed operations with fractions",
          summary:
            "Evaluate expressions containing more than one fraction operation by following operation order and simplifying the result.",
          lesson: {
            objectives: [
              "Apply operation order in fraction expressions",
              "Use reciprocals for division within a mixed expression",
              "Simplify the final fraction or express it as a mixed number",
            ],
            explanation: [
              "When an expression contains several operations, deal with brackets first, then multiplication and division from left to right, and finally addition and subtraction from left to right. Use a common denominator only when adding or subtracting; multiplication and division use different rules.",
              "To divide by a fraction, multiply by its reciprocal. Keep the order of operations in view: for example, multiplication and division take precedence over addition, so an added fraction is not combined before a division that comes earlier in the expression.",
            ],
            keyFacts: [
              {
                title: "Operation order",
                statement:
                  "Brackets; multiplication and division from left to right; addition and subtraction from left to right.",
              },
              {
                title: "Reciprocal division",
                statement:
                  "$\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}$, where $b,c,d\\ne0$.",
              },
            ],
            workedExample: {
              problem: "Evaluate $\\frac{1}{2}+\\frac{3}{4}\\div\\frac{3}{2}$.",
              steps: [
                "Divide first: $\\frac{3}{4}\\times\\frac{2}{3}=\\frac{1}{2}$",
                "Add: $\\frac{1}{2}+\\frac{1}{2}=1$",
              ],
              answer: "$1$",
            },
            commonMistakes: [
              "Adding before performing division",
              "Inverting the first fraction instead of the divisor",
              "Forgetting to simplify the final answer",
            ],
            realLifeLink:
              "Multi-step fraction calculations help when adapting a recipe and then dividing its ingredients into equal portions.",
          },
          questions: [
            {
              key: "g8xa-fracmix-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Evaluate $\\frac{1}{3}+\\frac{1}{2}\\times\\frac{2}{3}$.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{5}{9}$",
                  "$\\frac{2}{3}$",
                  "$\\frac{1}{3}$",
                  "$\\frac{7}{18}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Order of operations",
                    statement:
                      "Multiplication is performed before addition unless brackets change the order.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{1}{2}\\times\\frac{2}{3}=\\frac{1}{3}$",
                    reasoning:
                      "Multiply the fractions before carrying out the addition.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{1}{3}+\\frac{1}{3}=\\frac{2}{3}$",
                    reasoning: "Add the two like fractions.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{2}{3}$",
                examinerNotes: [
                  "Adding first would ignore the stated operation order.",
                ],
              },
            },
            {
              key: "g8xa-fracmix-02",
              difficulty: "standard",
              marks: 2,
              prompt: "Work out $\\frac{5}{6}-\\frac{1}{3}\\div\\frac{2}{3}$.",
              answer: { type: "numeric", value: 1 / 3 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Operation order",
                    statement: "Division is completed before subtraction.",
                  },
                  {
                    kind: "law",
                    title: "Dividing fractions",
                    statement:
                      "Divide by a fraction by multiplying by its reciprocal.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{1}{3}\\div\\frac{2}{3}=\\frac{1}{3}\\times\\frac{3}{2}=\\frac{1}{2}$",
                    reasoning:
                      "Perform the division first and use the reciprocal of the divisor.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$\\frac{5}{6}-\\frac{1}{2}=\\frac{5}{6}-\\frac{3}{6}=\\frac{1}{3}$",
                    reasoning:
                      "Rename with denominator 6, then subtract the numerators.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{3}$",
                examinerNotes: [
                  "The divisor is $\\frac{2}{3}$, whose reciprocal is $\\frac{3}{2}$.",
                ],
              },
            },
            {
              key: "g8xa-fracmix-03",
              difficulty: "standard",
              marks: 3,
              prompt:
                "Evaluate $\\left(\\frac{3}{4}+\\frac{1}{2}\\right)\\times\\frac{2}{5}$.",
              answer: { type: "numeric", value: 1 / 2 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Brackets",
                    statement:
                      "Evaluate the operation inside brackets before multiplying by the outside factor.",
                  },
                  {
                    kind: "principle",
                    title: "Fraction multiplication",
                    statement:
                      "Multiply numerators together and denominators together, then simplify.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{3}{4}+\\frac{1}{2}=\\frac{3}{4}+\\frac{2}{4}=\\frac{5}{4}$",
                    reasoning:
                      "Use a common denominator to complete the bracket first.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{5}{4}\\times\\frac{2}{5}=\\frac{10}{20}$",
                    reasoning: "Multiply the bracket result by $\\frac{2}{5}$.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{10}{20}=\\frac{1}{2}$",
                    reasoning:
                      "Divide numerator and denominator by 10 to simplify.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{2}$",
                examinerNotes: [
                  "The brackets are essential; the addition must be completed before multiplication.",
                ],
              },
            },
            {
              key: "g8xa-fracmix-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Evaluate $1\\frac{1}{2}\\div\\frac{3}{4}+\\frac{2}{3}$. Give the answer as a mixed number.",
              answer: {
                type: "text",
                accepted: ["2 2/3", "2 and 2/3", "2\\frac{2}{3}"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Operation order",
                    statement: "Division is performed before addition.",
                  },
                  {
                    kind: "law",
                    title: "Reciprocal",
                    statement:
                      "A mixed number is converted to an improper fraction before fraction division; divide by multiplying by the divisor's reciprocal.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$1\\frac{1}{2}=\\frac{3}{2}$ and $\\frac{3}{2}\\div\\frac{3}{4}=\\frac{3}{2}\\times\\frac{4}{3}=2$",
                    reasoning:
                      "Convert the mixed number, then perform the division before adding.",
                    marks: "M1",
                  },
                  {
                    working: "$2+\\frac{2}{3}=2\\frac{2}{3}$",
                    reasoning:
                      "Add the remaining fraction after completing the division.",
                    marks: "M1 A1",
                  },
                ],
                finalAnswer: "$2\\frac{2}{3}$",
                examinerNotes: [
                  "Adding $\\frac{2}{3}$ before carrying out the division changes the expression.",
                ],
              },
            },
          ],
        },
        {
          slug: "fraction-word-problems",
          title: "Solving fraction word problems",
          summary:
            "Translate sharing, remaining amounts and repeated fractional quantities into fraction operations.",
          lesson: {
            objectives: [
              "Identify the whole and the fractional parts in a situation",
              "Select addition, subtraction, multiplication or division to model a problem",
              "State an exact simplified result with suitable units",
            ],
            explanation: [
              "Read the question to identify the whole amount and what each fraction refers to. A fraction of a quantity is found by multiplying; combining parts of the same whole uses addition or subtraction with a common denominator. Sharing a quantity into fractional-sized portions uses division.",
              "Write an operation before calculating and check that the answer is sensible in the context. For example, a remaining fraction after some has been used should be less than or equal to one whole, and a number of equal portions may be greater than one.",
            ],
            keyFacts: [
              {
                title: "Fraction of a quantity",
                statement: "$\\frac{a}{b}$ of $N=\\frac{a}{b}\\times N$.",
              },
              {
                title: "Remaining part",
                statement:
                  "The amount remaining is the original whole minus the amount already used.",
              },
            ],
            workedExample: {
              problem:
                "A 2-litre jug is $\\frac{3}{8}$ full. How many litres of juice are in it?",
              steps: [
                "Multiply the capacity by the fraction full: $\\frac{3}{8}\\times2$",
                "$\\frac{6}{8}=\\frac{3}{4}$ litre",
              ],
              answer: "$\\frac{3}{4}$ litre",
            },
            commonMistakes: [
              "Using the fraction as a whole-number count",
              "Adding fractions that refer to different-sized wholes",
              "Giving a numerical result without the required unit",
            ],
            realLifeLink:
              "Fractions describe portions of produce sold at a market, water used from a tank and ingredients shared for a school meal.",
          },
          questions: [
            {
              key: "g8xafracword-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A tray has 24 mandazi. A learner takes $\\frac{1}{4}$ of them. How many mandazi does the learner take?",
              answer: {
                type: "mcq",
                options: ["4", "6", "8", "18"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Fraction of a quantity",
                    statement:
                      "$\\frac{a}{b}$ of a quantity is found by multiplying the quantity by $\\frac{a}{b}$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{1}{4}\\times24$",
                    reasoning: "Find one quarter of the total 24 mandazi.",
                    marks: "M1",
                  },
                  {
                    working: "$24\\div4=6$",
                    reasoning: "One quarter is one of four equal groups.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "6 mandazi",
                examinerNotes: [
                  "18 mandazi is the amount left, not the amount taken.",
                ],
              },
            },
            {
              key: "g8xafracword-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A water tank is $\\frac{5}{6}$ full. The school uses $\\frac{1}{4}$ of the tank's full capacity. What fraction of the full tank remains?",
              answer: { type: "numeric", value: 7 / 12 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Subtracting parts of a whole",
                    statement:
                      "When fractions refer to the same whole, rename them with a common denominator before subtracting.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{5}{6}-\\frac{1}{4}=\\frac{10}{12}-\\frac{3}{12}$",
                    reasoning:
                      "The available amount and the amount used are both fractions of full capacity; use denominator 12.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{7}{12}$",
                    reasoning:
                      "Subtract the numerators to find the remaining share.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{7}{12}$ of the tank remains.",
                examinerNotes: [
                  "The used amount is explicitly one quarter of the full tank, not one quarter of the current water.",
                ],
              },
            },
            {
              key: "g8xafracword-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A recipe uses $\\frac{2}{3}$ kg of maize flour per batch. How much flour is needed for $3\\frac{1}{2}$ batches?",
              answer: { type: "numeric", value: 7 / 3, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Scaling a quantity",
                    statement:
                      "For multiple batches, multiply the amount per batch by the number of batches.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$\\frac{2}{3}\\times3\\frac{1}{2}=\\frac{2}{3}\\times\\frac{7}{2}$",
                    reasoning:
                      "Convert the mixed number to an improper fraction and multiply by the per-batch amount.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{14}{6}=\\frac{7}{3}=2\\frac{1}{3}$",
                    reasoning:
                      "Simplify the product and express it in kilograms.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2\\frac{1}{3}$ kg",
                examinerNotes: [
                  "Accept $\\frac{7}{3}$ kg as the same exact quantity.",
                ],
              },
            },
            {
              key: "g8xafracword-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A 3-litre container of porridge is poured into cups holding $\\frac{3}{10}$ litre each. How many full cups can be filled, and what fraction of a cup's capacity remains?",
              answer: {
                type: "text",
                accepted: [
                  "10 full cups, 0",
                  "10 cups, no remainder",
                  "10 full cups and no remainder",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Counting equal portions",
                    statement:
                      "The number of portions equals the total quantity divided by the quantity in one portion.",
                  },
                  {
                    kind: "law",
                    title: "Division by a fraction",
                    statement:
                      "Divide by a fraction by multiplying by its reciprocal.",
                  },
                ],
                steps: [
                  {
                    working: "$3\\div\\frac{3}{10}=3\\times\\frac{10}{3}$",
                    reasoning:
                      "Divide the total litres by the capacity of one cup.",
                    marks: "M1",
                  },
                  {
                    working: "$3\\times\\frac{10}{3}=10$",
                    reasoning:
                      "The quotient is an exact whole number of cupfuls.",
                    marks: "M1",
                  },
                  {
                    working: "$10\\times\\frac{3}{10}=3$ L, so remainder $0$ L",
                    reasoning:
                      "Ten cups use all 3 litres, leaving no fractional cup capacity.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "10 full cups; no porridge remains.",
                examinerNotes: [
                  "If discussing a remainder as a fraction of a cup, it is 0 cup.",
                ],
              },
            },
          ],
        },
      ],
      decimals: [
        {
          slug: "recognising-recurring-decimals",
          title: "Recognising recurring decimals",
          summary:
            "Identify a repeating digit or block in a decimal and distinguish a recurring decimal from a terminating decimal.",
          lesson: {
            objectives: [
              "Recognise repeated digit patterns in decimal expansions",
              "Use a recurring-decimal bar to show the repeating block",
              "Distinguish recurring and terminating decimals",
            ],
            explanation: [
              "A terminating decimal has a final digit, such as $0.375$. A recurring decimal has a digit or block of digits that repeats forever, such as $0.272727\\ldots$. The ellipsis indicates that the pattern continues without ending.",
              "Place a bar over the shortest repeating block to show exactly which digits repeat: $0.\\overline{27}$ means 27 repeats, while $0.2\\overline{7}$ means only 7 repeats after the initial 2. Recognising the repeating block is important before converting a recurring decimal to a fraction.",
            ],
            keyFacts: [
              {
                title: "Terminating decimal",
                statement:
                  "A terminating decimal has finitely many digits after the decimal point.",
              },
              {
                title: "Recurring notation",
                statement:
                  "$0.\\overline{ab}=0.ababab\\ldots$; the bar marks the repeating block.",
              },
            ],
            workedExample: {
              problem:
                "Write $0.363636\\ldots$ using recurring notation and identify the repeating block.",
              steps: [
                "The two-digit block 36 repeats",
                "Place a bar over both digits",
              ],
              answer: "$0.\\overline{36}$; repeating block 36",
            },
            commonMistakes: [
              "Putting the bar over digits that do not all repeat",
              "Treating an ellipsis after a terminating decimal as proof of a recurring pattern",
              "Confusing $0.\\overline{24}$ with $0.2\\overline{4}$",
            ],
            realLifeLink:
              "Recognising repeating decimals helps describe exact ratios and calculator results that display a repeating pattern.",
          },
          questions: [
            {
              key: "g8xarecognise-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Which decimal is recurring?",
              answer: {
                type: "mcq",
                options: ["$0.45$", "$2.125$", "$0.\\overline{6}$", "$3.04$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Recurring decimal",
                    statement:
                      "A recurring decimal has a digit or block of digits that repeats indefinitely.",
                  },
                ],
                steps: [
                  {
                    working: "$0.\\overline{6}=0.6666\\ldots$",
                    reasoning:
                      "The bar means that 6 continues to repeat without end.",
                    marks: "B1",
                  },
                  {
                    working: "The other options terminate",
                    reasoning:
                      "Each other decimal has a finite number of decimal digits.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.\\overline{6}$ is recurring.",
                examinerNotes: [
                  "A decimal with several digits is not necessarily recurring; it must repeat indefinitely.",
                ],
              },
            },
            {
              key: "g8xarecognise-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "In $0.\\overline{42}$, what is the shortest repeating block?",
              answer: { type: "text", accepted: ["42", "the digits 42"] },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Recurring bar",
                    statement:
                      "A bar over digits identifies the complete block that repeats.",
                  },
                ],
                steps: [
                  {
                    working: "$0.\\overline{42}=0.424242\\ldots$",
                    reasoning:
                      "Expand the notation to see which digits repeat.",
                    marks: "M1",
                  },
                  {
                    working: "The block is 42",
                    reasoning:
                      "Both digits repeat together, giving the shortest repeating block shown.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The repeating block is 42.",
                examinerNotes: [
                  "The block is not 4 alone; the decimal pattern is 42, 42, 42, and so on.",
                ],
              },
            },
            {
              key: "g8xarecognise-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Write $0.818181\\ldots$ using a bar over the shortest repeating block.",
              answer: {
                type: "text",
                accepted: ["0.\\overline{81}", "0.̅81", "0.818181... recurring"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Recurring-decimal notation",
                    statement:
                      "Place the recurring bar above the shortest sequence of digits that repeats.",
                  },
                ],
                steps: [
                  {
                    working: "$81,81,81,\\ldots$",
                    reasoning: "The two-digit sequence repeats consecutively.",
                    marks: "M1",
                  },
                  {
                    working: "$0.\\overline{81}$",
                    reasoning:
                      "The bar above 81 records the repeating two-digit block.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.\\overline{81}$",
                examinerNotes: [
                  "A bar over only 1 would describe a different decimal, $0.8\\overline{1}$.",
                ],
              },
            },
            {
              key: "g8xarecognise-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Compare $0.2\\overline{7}$ and $0.\\overline{27}$. State the repeating block in each and say whether the decimals are equal.",
              answer: {
                type: "text",
                accepted: [
                  "first 7; second 27; not equal",
                  "7 and 27; not equal",
                  "0.2777... and 0.2727...; not equal",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Bar placement",
                    statement:
                      "Only the digits beneath the recurring bar repeat; any digits before it occur once.",
                  },
                  {
                    kind: "principle",
                    title: "Decimal comparison",
                    statement:
                      "Decimals with different digit sequences can be compared by examining their place values.",
                  },
                ],
                steps: [
                  {
                    working: "$0.2\\overline{7}=0.2777\\ldots$; block 7",
                    reasoning: "The 2 occurs once and only the 7 repeats.",
                    marks: "M1",
                  },
                  {
                    working: "$0.\\overline{27}=0.2727\\ldots$; block 27",
                    reasoning: "Both 2 and 7 repeat as a two-digit group.",
                    marks: "M1",
                  },
                  {
                    working: "$0.2777\\ldots\\ne0.2727\\ldots$",
                    reasoning:
                      "The hundredths are equal but the thousandths differ, so the values are not equal.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "The repeating blocks are 7 and 27; the decimals are not equal.",
                examinerNotes: [
                  "In the first decimal, the initial 2 is not part of the repeating block.",
                ],
              },
            },
          ],
        },
        {
          slug: "converting-recurring-decimals-to-fractions",
          title: "Converting recurring decimals to fractions",
          summary:
            "Use place-value equations and subtraction to convert simple recurring decimals into exact fractions.",
          lesson: {
            objectives: [
              "Convert a one-digit recurring decimal into a fraction",
              "Convert a two-digit recurring block into a fraction",
              "Simplify the resulting fraction",
            ],
            explanation: [
              "Let the recurring decimal equal a variable. Multiply by 10 when one digit repeats, or by 100 when a two-digit block repeats, so the repeating parts line up. Subtract the original equation from the multiplied equation; the recurring tails cancel and leave an equation that can be solved.",
              "For example, if $x=0.\\overline{3}$ then $10x=3.\\overline{3}$. Subtraction gives $9x=3$, so $x=\\frac{1}{3}$. Always simplify the fraction and check that its decimal expansion has the original repeating pattern.",
            ],
            keyFacts: [
              {
                title: "One recurring digit",
                statement:
                  "If $x=0.\\overline{a}$, then $10x-x=9x=a$, so $x=\\frac{a}{9}$.",
              },
              {
                title: "Two recurring digits",
                statement:
                  "If $x=0.\\overline{ab}$, then $100x-x=99x=ab$, so $x=\\frac{ab}{99}$ before simplifying.",
              },
            ],
            workedExample: {
              problem:
                "Convert $0.\\overline{27}$ to a fraction in simplest form.",
              steps: [
                "Let $x=0.\\overline{27}$; then $100x=27.\\overline{27}$",
                "Subtract: $99x=27$, so $x=\\frac{27}{99}$",
                "Simplify by 9: $x=\\frac{3}{11}$",
              ],
              answer: "$\\frac{3}{11}$",
            },
            commonMistakes: [
              "Multiplying by 10 for a two-digit repeating block",
              "Subtracting equations before aligning the recurring digits",
              "Leaving a fraction that can still be simplified",
            ],
            realLifeLink:
              "The method gives an exact fraction when a measurement or ratio appears as a repeating decimal on a calculator.",
          },
          questions: [
            {
              key: "g8xaconvertrec-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Convert $0.\\overline{4}$ to a fraction in simplest form.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{4}{10}$",
                  "$\\frac{4}{9}$",
                  "$\\frac{1}{4}$",
                  "$\\frac{4}{99}$",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "One-digit recurrence",
                    statement:
                      "For $x=0.\\overline{a}$, subtracting $x$ from $10x$ gives $9x=a$.",
                  },
                ],
                steps: [
                  {
                    working: "$x=0.\\overline{4}$; $10x=4.\\overline{4}$",
                    reasoning:
                      "Multiplication by 10 aligns the recurring digits.",
                    marks: "M1",
                  },
                  {
                    working: "$9x=4$, so $x=\\frac{4}{9}$",
                    reasoning:
                      "Subtracting cancels the repeating decimal tail.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{4}{9}$",
                examinerNotes: [
                  "$\\frac{4}{10}$ represents the terminating decimal 0.4, not the recurring decimal.",
                ],
              },
            },
            {
              key: "g8xaconvertrec-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Convert $0.\\overline{6}$ to a fraction in simplest form.",
              answer: { type: "numeric", value: 2 / 3 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Recurring decimal subtraction",
                    statement:
                      "Subtract aligned equations to eliminate a repeating decimal tail.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$x=0.\\overline{6}$ and $10x=6.\\overline{6}$, so $9x=6$",
                    reasoning:
                      "Multiplying by 10 aligns the repeating sixes; subtract the first equation from the second.",
                    marks: "M1",
                  },
                  {
                    working: "$x=\\frac{6}{9}=\\frac{2}{3}$",
                    reasoning: "Solve for $x$ and simplify the fraction by 3.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{2}{3}$",
                examinerNotes: ["The final fraction should be simplified."],
              },
            },
            {
              key: "g8xaconvertrec-03",
              difficulty: "standard",
              marks: 3,
              prompt:
                "Convert $0.\\overline{18}$ to a fraction in simplest form.",
              answer: { type: "numeric", value: 2 / 11 },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Two-digit recurrence",
                    statement:
                      "For a two-digit repeating block, multiply by 100 to align one full repeating block.",
                  },
                  {
                    kind: "principle",
                    title: "Equivalent fractions",
                    statement:
                      "Divide numerator and denominator by their common factor to simplify a fraction.",
                  },
                ],
                steps: [
                  {
                    working: "$x=0.\\overline{18}$; $100x=18.\\overline{18}$",
                    reasoning:
                      "Multiplying by 100 shifts the decimal two places and aligns the repeating block.",
                    marks: "M1",
                  },
                  {
                    working: "$99x=18$, so $x=\\frac{18}{99}$",
                    reasoning:
                      "Subtract the original equation so the recurring tails cancel.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{18}{99}=\\frac{2}{11}$",
                    reasoning: "Divide top and bottom by 9.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{2}{11}$",
                examinerNotes: [
                  "Use 99 as the denominator before simplification because two digits recur.",
                ],
              },
            },
            {
              key: "g8xaconvertrec-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Convert $0.1\\overline{6}$ to a fraction in simplest form.",
              answer: { type: "numeric", value: 1 / 6 },
              markscheme: {
                principles: [
                  {
                    kind: "convention",
                    title: "Recurring block alignment",
                    statement:
                      "For a non-repeating digit followed by one recurring digit, multiply by 10 to move past the initial digit and by 100 to align the repeating part.",
                  },
                  {
                    kind: "principle",
                    title: "Subtracting equations",
                    statement:
                      "Subtract equations with aligned recurring tails so the tails cancel.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$x=0.1666\\ldots$; $10x=1.6666\\ldots$; $100x=16.6666\\ldots$",
                    reasoning:
                      "Write equations that place the repeating sixes in matching decimal positions.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$100x-10x=16.6666\\ldots-1.6666\\ldots$, so $90x=15$",
                    reasoning: "Subtract to cancel the repeating part.",
                    marks: "M1",
                  },
                  {
                    working: "$x=\\frac{15}{90}=\\frac{1}{6}$",
                    reasoning:
                      "Solve and simplify by dividing numerator and denominator by 15.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{1}{6}$",
                examinerNotes: [
                  "Using $10x-x$ alone does not align the initial non-recurring digit with the repeating tail.",
                ],
              },
            },
          ],
        },
      ],
      "squares-and-square-roots": [
        {
          slug: "estimating-square-roots",
          title: "Estimating square roots",
          summary:
            "Bound and estimate a non-square root by comparing it with nearby perfect squares.",
          lesson: {
            objectives: [
              "Find perfect squares immediately below and above a number",
              "Place a non-perfect-square root between consecutive integers",
              "Estimate a square root to a stated decimal place",
            ],
            explanation: [
              "If $n^2<N<(n+1)^2$, then $n<\\sqrt{N}<n+1$. This gives an integer bound for a root that is not a whole number. For example, since $25<30<36$, the value of $\\sqrt{30}$ lies between 5 and 6.",
              "For a decimal estimate, test values between the bounds by squaring them. Compare the squares with the radicand and choose the value that meets the requested accuracy. A calculator may check an estimate, but nearby perfect squares explain why its size is reasonable.",
            ],
            keyFacts: [
              {
                title: "Root bounds",
                statement: "If $n^2<N<(n+1)^2$, then $n<\\sqrt{N}<n+1$.",
              },
              {
                title: "Checking an estimate",
                statement:
                  "Square a positive estimate and compare it with the number under the root.",
              },
            ],
            workedExample: {
              problem: "Estimate $\\sqrt{50}$ to one decimal place.",
              steps: [
                "$49<50<64$, so $7<\\sqrt{50}<8$",
                "$7.1^2=50.41$ and $7.0^2=49$",
                "$\\sqrt{50}\\approx7.1$ to one decimal place",
              ],
              answer: "$7.1$",
            },
            commonMistakes: [
              "Giving an integer root for a number that is not a perfect square",
              "Reversing the bounds after comparing squares",
              "Rounding before establishing the interval",
            ],
            realLifeLink:
              "Estimating a square root helps approximate a square plot's side length when the area is not a perfect square.",
          },
          questions: [
            {
              key: "g8xaestroot-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Between which two consecutive whole numbers does $\\sqrt{20}$ lie?",
              answer: {
                type: "mcq",
                options: [
                  "Between 2 and 3",
                  "Between 3 and 4",
                  "Between 4 and 5",
                  "Between 5 and 6",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Square-root bounds",
                    statement: "If $n^2<N<(n+1)^2$, then $n<\\sqrt{N}<n+1$.",
                  },
                ],
                steps: [
                  {
                    working:
                      "$3^2=9$ and $4^2=16$; correction: $4^2=16$, $5^2=25$",
                    reasoning:
                      "Compare 20 with consecutive perfect squares 16 and 25.",
                    marks: "M1",
                  },
                  {
                    working: "$16<20<25$, hence $4<\\sqrt{20}<5$",
                    reasoning:
                      "Taking non-negative square roots preserves the order.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\sqrt{20}$ lies between 4 and 5.",
                examinerNotes: [
                  "The answer interval follows the squares 16 and 25, not 9 and 16.",
                ],
              },
            },
            {
              key: "g8xaestroot-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "State the two consecutive integers between which $\\sqrt{70}$ lies.",
              answer: {
                type: "text",
                accepted: [
                  "8 and 9",
                  "8<sqrt(70)<9",
                  "8 and 9 inclusive bounds not endpoints",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Perfect-square bounds",
                    statement:
                      "A number strictly between consecutive perfect squares has a square root strictly between their positive roots.",
                  },
                ],
                steps: [
                  {
                    working: "$8^2=64$ and $9^2=81$",
                    reasoning: "Find consecutive squares that enclose 70.",
                    marks: "M1",
                  },
                  {
                    working: "$64<70<81$, so $8<\\sqrt{70}<9$",
                    reasoning: "The positive square root lies between 8 and 9.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$8<\\sqrt{70}<9$.",
                examinerNotes: [
                  "Neither endpoint is included because 70 is not a perfect square.",
                ],
              },
            },
            {
              key: "g8xaestroot-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Estimate $\\sqrt{26}$ to one decimal place. Use $5.1^2=26.01$ and $5.0^2=25$ to guide your estimate.",
              answer: { type: "numeric", value: 5.1, tolerance: 0.05 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Decimal estimation",
                    statement:
                      "Compare squares of candidate values with the radicand to estimate a positive square root.",
                  },
                ],
                steps: [
                  {
                    working: "$5^2=25<26<36=6^2$",
                    reasoning:
                      "The root is between 5 and 6, so test tenths in this interval.",
                    marks: "M1",
                  },
                  {
                    working: "$5.1^2=26.01$, so $\\sqrt{26}\\approx5.1$",
                    reasoning:
                      "The square of 5.1 is very close to 26 and rounds to the required tenth.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\sqrt{26}\\approx5.1$ to 1 decimal place.",
                examinerNotes: [
                  "Accept a value that rounds to 5.1 to one decimal place.",
                ],
              },
            },
            {
              key: "g8xaestroot-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A square shamba has an area of $180$ m$^2$. Estimate its side length to one decimal place, given $13.4^2=179.56$ and $13.5^2=182.25$.",
              answer: {
                type: "numeric",
                value: 13.4,
                tolerance: 0.05,
                unit: "m",
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Area of a square",
                    statement:
                      "$A=s^2$, hence the positive side length is $s=\\sqrt{A}$.",
                  },
                  {
                    kind: "principle",
                    title: "Estimate by squaring",
                    statement:
                      "Compare the squares of nearby tenths with the given area.",
                  },
                ],
                steps: [
                  {
                    working: "$s=\\sqrt{180}$ m",
                    reasoning:
                      "The area of a square is the side length squared, and length is positive.",
                    marks: "M1",
                  },
                  {
                    working: "$13.4^2=179.56<180<182.25=13.5^2$",
                    reasoning:
                      "These adjacent tenths bound the required side length.",
                    marks: "M1",
                  },
                  {
                    working: "$s\\approx13.4$ m",
                    reasoning:
                      "To one decimal place, the root rounds to 13.4 m.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The side length is approximately 13.4 m.",
                examinerNotes: [
                  "The side length is not the area; include metres rather than square metres.",
                ],
              },
            },
          ],
        },
        {
          slug: "square-roots-of-decimals",
          title: "Square roots of decimal numbers",
          summary:
            "Find square roots of decimal perfect squares by rewriting them as fractions or scaling to whole-number squares.",
          lesson: {
            objectives: [
              "Recognise decimal numbers that are perfect squares",
              "Use place value to find square roots of decimal squares",
              "Check a decimal root by squaring it",
            ],
            explanation: [
              "A decimal can be a perfect square. For example, $0.49=\\frac{49}{100}$, so $\\sqrt{0.49}=\\frac{7}{10}=0.7$. The root is a decimal because squaring 7 tenths gives 49 hundredths.",
              "Another way to work is to scale the radicand by a square power of ten: $\\sqrt{0.0081}=\\sqrt{81/10000}=9/100=0.09$. Always check by squaring the proposed root and use the principal, non-negative square root.",
            ],
            keyFacts: [
              {
                title: "Decimal square root",
                statement:
                  "$\\sqrt{\\frac{a}{b}}=\\frac{\\sqrt a}{\\sqrt b}$ when $a,b$ are non-negative and the roots are defined.",
              },
              {
                title: "Check",
                statement:
                  "If $\\sqrt{d}=r$, then $r^2=d$ and the principal root $r$ is non-negative.",
              },
            ],
            workedExample: {
              problem: "Find $\\sqrt{0.64}$.",
              steps: [
                "$0.64=\\frac{64}{100}$",
                "$\\sqrt{0.64}=\\frac{8}{10}=0.8$",
                "Check: $0.8^2=0.64$",
              ],
              answer: "$0.8$",
            },
            commonMistakes: [
              "Moving the decimal point by the same number of places as the radicand",
              "Giving 8 instead of 0.8 for $\\sqrt{0.64}$",
              "Giving a negative value for the principal square root",
            ],
            realLifeLink:
              "Decimal square roots can be useful for side lengths measured in metres when the area is recorded as a decimal.",
          },
          questions: [
            {
              key: "g8xadecroot-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Find $\\sqrt{0.81}$.",
              answer: {
                type: "mcq",
                options: ["$0.09$", "$0.9$", "$9$", "$-0.9$"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Principal square root",
                    statement:
                      "The principal square root is the non-negative number whose square is the radicand.",
                  },
                ],
                steps: [
                  {
                    working: "$0.9\\times0.9=0.81$",
                    reasoning:
                      "Test the decimal with one digit after the decimal point.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{0.81}=0.9$",
                    reasoning:
                      "0.9 is non-negative and its square equals 0.81.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.9$",
                examinerNotes: ["$9^2=81$, not 0.81; place value matters."],
              },
            },
            {
              key: "g8xadecroot-02",
              difficulty: "standard",
              marks: 2,
              prompt: "Evaluate $\\sqrt{0.49}$.",
              answer: { type: "numeric", value: 0.7 },
              markscheme: {
                principles: [
                  {
                    kind: "property",
                    title: "Decimal square",
                    statement:
                      "Squaring 7 tenths gives 49 hundredths: $0.7^2=0.49$.",
                  },
                ],
                steps: [
                  {
                    working: "$\\sqrt{0.49}=\\sqrt{\\frac{49}{100}}$",
                    reasoning:
                      "Write the decimal as a fraction with square numerator and denominator.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{7}{10}=0.7$",
                    reasoning:
                      "The principal root is non-negative and equals seven tenths.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.7$",
                examinerNotes: [
                  "The root is 0.7, not 0.07, because $0.07^2=0.0049$.",
                ],
              },
            },
            {
              key: "g8xadecroot-03",
              difficulty: "standard",
              marks: 2,
              prompt: "Find $\\sqrt{0.0081}$.",
              answer: { type: "numeric", value: 0.09 },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Place value under a square root",
                    statement:
                      "$0.0081=\\frac{81}{10000}$, whose positive square root is $\\frac{9}{100}$.",
                  },
                ],
                steps: [
                  {
                    working: "$0.0081=\\frac{81}{10000}$",
                    reasoning:
                      "Express the decimal as a fraction with perfect-square numerator and denominator.",
                    marks: "M1",
                  },
                  {
                    working: "$\\sqrt{0.0081}=\\frac{9}{100}=0.09$",
                    reasoning:
                      "Take the non-negative square roots and convert back to decimal form.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$0.09$",
                examinerNotes: ["Check: $0.09^2=0.0081$."],
              },
            },
            {
              key: "g8xadecroot-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A square floor tile has area $0.0225$ m$^2$. Find the length of one side in metres and verify it by squaring.",
              answer: { type: "numeric", value: 0.15, unit: "m" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Square area",
                    statement:
                      "$A=s^2$, so the positive side length is $s=\\sqrt{A}$.",
                  },
                  {
                    kind: "property",
                    title: "Decimal root check",
                    statement:
                      "Squaring the proposed side must reproduce the given area.",
                  },
                ],
                steps: [
                  {
                    working: "$s=\\sqrt{0.0225}$ m",
                    reasoning:
                      "Use the square-root inverse of the area formula.",
                    marks: "M1",
                  },
                  {
                    working:
                      "$0.0225=\\frac{225}{10000}$, so $s=\\frac{15}{100}=0.15$ m",
                    reasoning:
                      "Take roots of the perfect-square numerator and denominator.",
                    marks: "M1",
                  },
                  {
                    working: "$0.15^2=0.0225$",
                    reasoning:
                      "The square verifies the side length against the area.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Each side is 0.15 m long.",
                examinerNotes: [
                  "Use metres for the side length and square metres only for the area.",
                ],
              },
            },
          ],
        },
      ],
      "ratio-proportion-and-rates": [
        {
          slug: "dividing-quantities-in-a-ratio",
          title: "Dividing quantities in a ratio",
          summary:
            "Share a total into parts using the sum of the ratio parts as the number of equal shares.",
          lesson: {
            objectives: [
              "Find the total number of ratio parts",
              "Calculate the value of one ratio part",
              "Share a quantity in a stated ratio and check the total",
            ],
            explanation: [
              "A ratio such as $2:3$ describes 2 equal parts for the first quantity and 3 equal parts for the second. There are $2+3=5$ parts altogether. Divide the total by 5 to find the value of one part, then multiply by each ratio term.",
              "Keep the order of the quantities as stated, include units, and check that the shares add back to the original total. If the total does not divide evenly by the number of parts, a share may be a fraction or decimal.",
            ],
            keyFacts: [
              {
                title: "Number of parts",
                statement:
                  "For a ratio $a:b$, the total number of equal parts is $a+b$.",
              },
              {
                title: "Share",
                statement:
                  "One part $=\\frac{\\text{total quantity}}{a+b}$; shares are $a$ times and $b$ times one part.",
              },
            ],
            workedExample: {
              problem:
                "Share KSh 1,200 between Akinyi and Baraka in the ratio $2:3$.",
              steps: [
                "Total parts: $2+3=5$",
                "One part: $1200\\div5=240$",
                "Shares: $2(240)=480$ and $3(240)=720$",
              ],
              answer: "Akinyi receives KSh 480 and Baraka receives KSh 720.",
            },
            commonMistakes: [
              "Dividing by one ratio term instead of the sum of the terms",
              "Reversing the order of the people or quantities",
              "Failing to check that the shares add up to the total",
            ],
            realLifeLink:
              "A group can divide trip costs, harvests or prizes fairly using a ratio agreed in advance.",
          },
          questions: [
            {
              key: "g8xashare-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Share 28 mangoes between two groups in the ratio $3:4$. How many mangoes does the first group receive?",
              answer: {
                type: "mcq",
                options: ["7", "12", "16", "21"],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Ratio parts",
                    statement:
                      "The total number of shares is the sum of the ratio terms.",
                  },
                ],
                steps: [
                  {
                    working: "$3+4=7$ parts; $28\\div7=4$ mangoes per part",
                    reasoning:
                      "Find the value of one of the seven equal parts.",
                    marks: "M1",
                  },
                  {
                    working: "$3\\times4=12$",
                    reasoning: "The first group receives three parts.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The first group receives 12 mangoes.",
                examinerNotes: [
                  "16 mangoes is the second group's share, not the first group's share.",
                ],
              },
            },
            {
              key: "g8xashare-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Divide KSh 3,600 between Wanjiku and Kamau in the ratio $5:7$. How much does Kamau receive?",
              answer: { type: "numeric", value: 2100, unit: "KSh" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Sharing in a ratio",
                    statement:
                      "Divide the total by the sum of the ratio terms, then multiply by the required term.",
                  },
                ],
                steps: [
                  {
                    working: "$5+7=12$; $3600\\div12=300$",
                    reasoning: "There are 12 equal parts worth KSh 300 each.",
                    marks: "M1",
                  },
                  {
                    working: "$7\\times300=2100$",
                    reasoning:
                      "Kamau receives the seven parts assigned to his position in the ratio.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Kamau receives KSh 2,100.",
                examinerNotes: [
                  "Check that Wanjiku's KSh 1,500 and Kamau's KSh 2,100 sum to KSh 3,600.",
                ],
              },
            },
            {
              key: "g8xashare-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A 45 kg harvest is divided between a school kitchen and a market stall in the ratio $2:3$. Find the mass sent to the kitchen.",
              answer: { type: "numeric", value: 18, unit: "kg" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Ratio sharing",
                    statement:
                      "The first quantity receives the first number of equal parts in the ratio.",
                  },
                ],
                steps: [
                  {
                    working: "$2+3=5$; $45\\div5=9$ kg per part",
                    reasoning:
                      "The full harvest is shared over five equal parts.",
                    marks: "M1",
                  },
                  {
                    working: "$2\\times9=18$ kg",
                    reasoning:
                      "The kitchen receives two parts, as given by the first term.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "18 kg is sent to the kitchen.",
                examinerNotes: [
                  "Do not allocate three parts to the kitchen; it is listed first in the ratio.",
                ],
              },
            },
            {
              key: "g8xashare-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school trip fund of KSh 7,200 is shared among the bus, meals and entry fees in the ratio $4:3:5$. Find each allocation and verify the total.",
              answer: {
                type: "text",
                accepted: [
                  "Bus 2400, meals 1800, entry 3000",
                  "2400; 1800; 3000",
                  "KSh 2,400 bus; KSh 1,800 meals; KSh 3,000 entry",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Three-part ratio",
                    statement:
                      "For a ratio $a:b:c$, the total number of parts is $a+b+c$, and each part has equal value.",
                  },
                  {
                    kind: "convention",
                    title: "Check a sharing",
                    statement:
                      "All allocations must add to the original total.",
                  },
                ],
                steps: [
                  {
                    working: "$4+3+5=12$ parts; $7200\\div12=600$ per part",
                    reasoning:
                      "Find the value of one equal part of the trip fund.",
                    marks: "M1",
                  },
                  {
                    working:
                      "Bus $4(600)=2400$; meals $3(600)=1800$; entry $5(600)=3000$",
                    reasoning:
                      "Multiply each cost's ratio term by the value of one part.",
                    marks: "M1",
                  },
                  {
                    working: "$2400+1800+3000=7200$",
                    reasoning:
                      "The three allocations correctly use the whole fund.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Bus: KSh 2,400; meals: KSh 1,800; entry fees: KSh 3,000.",
                examinerNotes: [
                  "Keep the allocation order matched to the order of the ratio terms.",
                ],
              },
            },
          ],
        },
        {
          slug: "solving-indirect-proportion-problems",
          title: "Solving indirect proportion problems",
          summary:
            "Solve situations in which one quantity increases while the other decreases at a constant product.",
          lesson: {
            objectives: [
              "Recognise an inverse or indirect proportion situation",
              "Use a constant product to find an unknown quantity",
              "Check that the result changes in the opposite direction",
            ],
            explanation: [
              "Two quantities are indirectly proportional when increasing one causes the other to decrease in such a way that their product remains constant. For a fixed journey, for example, if speed increases, travel time decreases; distance equals speed multiplied by time.",
              "Write the product for the known pair and set it equal to the product for the new pair. Solve for the unknown and check the direction: if one quantity has increased, the other should be smaller when the product stays fixed. This model applies only when the total work or distance remains constant.",
            ],
            keyFacts: [
              {
                title: "Constant product",
                statement:
                  "For inverse proportion, $xy=k$ for a fixed constant $k$.",
              },
              {
                title: "Equivalent relation",
                statement:
                  "If $x_1y_1=x_2y_2$, then $y_2=\\frac{x_1y_1}{x_2}$ when $x_2\\ne0$.",
              },
            ],
            workedExample: {
              problem:
                "A trip takes 6 hours at 50 km/h. How long will the same trip take at 75 km/h?",
              steps: [
                "Distance is fixed: $50\\times6=300$ km",
                "Time $=300\\div75=4$ hours",
              ],
              answer: "4 hours",
            },
            commonMistakes: [
              "Using direct proportion when the product should remain constant",
              "Keeping time unchanged as speed increases",
              "Applying inverse proportion when the total distance or work is not fixed",
            ],
            realLifeLink:
              "Indirect proportion models a fixed journey at different speeds and a fixed job shared among different numbers of workers, assuming equal work rates.",
          },
          questions: [
            {
              key: "g8xainverse-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "For a fixed journey, a matatu's speed increases while travel time decreases. Which relationship describes speed $s$ and time $t$ if $st$ remains constant?",
              answer: {
                type: "mcq",
                options: [
                  "Direct proportion",
                  "Indirect proportion",
                  "No relationship",
                  "Equal quantities",
                ],
                correctIndex: 1,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Indirect proportion",
                    statement:
                      "Two quantities are indirectly proportional when their product remains constant as one increases and the other decreases.",
                  },
                ],
                steps: [
                  {
                    working: "$st=k$ for a fixed journey",
                    reasoning:
                      "Distance is the product of speed and travel time and stays fixed.",
                    marks: "B1",
                  },
                  {
                    working: "Speed up, time down",
                    reasoning:
                      "The opposite changes with constant product identify indirect proportion.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "Speed and time are indirectly proportional.",
                examinerNotes: [
                  "Direct proportion would mean that speed and time rise together, which is not true for a fixed journey.",
                ],
              },
            },
            {
              key: "g8xainverse-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Four workers complete a task in 18 days. If the same rate of work is maintained, how many days would 6 workers take?",
              answer: { type: "numeric", value: 12, unit: "days" },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Fixed-work inverse proportion",
                    statement:
                      "For a fixed job with equally productive workers, workers multiplied by days is constant.",
                  },
                ],
                steps: [
                  {
                    working: "$4\\times18=72$ worker-days",
                    reasoning:
                      "Find the constant amount of work in worker-days.",
                    marks: "M1",
                  },
                  {
                    working: "$72\\div6=12$ days",
                    reasoning: "Share the same total work among six workers.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "6 workers take 12 days.",
                examinerNotes: [
                  "This assumes all workers work at the same steady rate.",
                ],
              },
            },
            {
              key: "g8xainverse-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "A water pump fills a tank in 15 minutes at 8 litres per minute. At 12 litres per minute, how long will the same tank take to fill?",
              answer: { type: "numeric", value: 10, unit: "minutes" },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Fixed tank volume",
                    statement:
                      "$\\text{flow rate}\\times\\text{time}=\\text{tank volume}$ for a steady flow.",
                  },
                ],
                steps: [
                  {
                    working: "$8\\times15=120$ litres",
                    reasoning:
                      "Find the fixed tank volume from the known rate and time.",
                    marks: "M1",
                  },
                  {
                    working: "$120\\div12=10$ minutes",
                    reasoning:
                      "Divide the same volume by the higher flow rate.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The tank takes 10 minutes to fill.",
                examinerNotes: [
                  "A higher filling rate should require less time for the same tank.",
                ],
              },
            },
            {
              key: "g8xainverse-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school bus takes 3 hours to travel a fixed route at an average speed of 80 km/h. If road conditions allow an average speed of 96 km/h, find the new travel time in hours and minutes.",
              answer: {
                type: "text",
                accepted: [
                  "2.5 hours; 2 hours 30 minutes",
                  "2 hours 30 minutes",
                  "150 minutes",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "formula",
                    title: "Distance",
                    statement:
                      "$\\text{distance}=\\text{speed}\\times\\text{time}$; the route distance is fixed.",
                  },
                  {
                    kind: "principle",
                    title: "Indirect proportion",
                    statement:
                      "For a fixed distance, speed multiplied by time remains constant.",
                  },
                ],
                steps: [
                  {
                    working: "$80\\times3=240$ km",
                    reasoning:
                      "Calculate the fixed route distance from the original journey.",
                    marks: "M1",
                  },
                  {
                    working: "$240\\div96=2.5$ hours",
                    reasoning:
                      "Divide the distance by the new speed to find the new time.",
                    marks: "M1",
                  },
                  {
                    working: "$0.5$ hour $=30$ minutes",
                    reasoning:
                      "Convert the fractional hour to minutes to state the full answer.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "The new time is 2 hours 30 minutes.",
                examinerNotes: [
                  "Do not multiply the original time by the ratio of the speeds; time varies inversely.",
                ],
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
          slug: "factorising-by-common-factor",
          title: "Factorising by taking out a common factor",
          summary:
            "Rewrite an algebraic expression as a product by taking out its highest common numerical and variable factor.",
          lesson: {
            objectives: [
              "Identify a common factor in every term",
              "Factorise a linear expression by taking out the highest common factor",
              "Check factorisation by expanding the product",
            ],
            explanation: [
              "Factorising reverses expansion: it rewrites a sum or difference as a product. Find the highest common factor shared by every term, including any variable that occurs in all terms, and place it outside brackets.",
              "Divide each original term by the common factor to find what belongs inside the brackets. Check the result by multiplying the outside factor by every term inside; it must reproduce the original expression, including its signs.",
            ],
            keyFacts: [
              { title: "Common factor", statement: "$ab+ac=a(b+c)$" },
              {
                title: "Difference",
                statement:
                  "$ab-ac=a(b-c)$; preserve the sign of each term inside the brackets.",
              },
            ],
            workedExample: {
              problem: "Factorise $12x+18$ completely.",
              steps: [
                "The highest common factor of 12 and 18 is 6",
                "$12x+18=6(2x+3)$",
                "Check: $6(2x+3)=12x+18$",
              ],
              answer: "$6(2x+3)$",
            },
            commonMistakes: [
              "Taking out a factor that does not divide every term",
              "Dropping a minus sign when factorising a difference",
              "Leaving a further common factor inside the brackets",
            ],
            realLifeLink:
              "Factorising groups repeated costs or quantities into a common amount multiplied by a simpler expression.",
          },
          questions: [
            {
              key: "g8xa-factor-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "Factorise $6x+9$ by taking out the highest common factor.",
              answer: {
                type: "mcq",
                options: ["$3(2x+3)$", "$6(x+9)$", "$3(2x+9)$", "$9(6x+1)$"],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Common-factor factorisation",
                    statement:
                      "Factorising $ab+ac$ gives $a(b+c)$, where $a$ is a common factor of each term.",
                  },
                ],
                steps: [
                  {
                    working: "HCF of 6 and 9 is 3",
                    reasoning:
                      "The numerical factor 3 divides both coefficients.",
                    marks: "M1",
                  },
                  {
                    working: "$6x+9=3(2x+3)$",
                    reasoning:
                      "Divide each term by 3 to find the bracket terms.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$3(2x+3)$",
                examinerNotes: ["Expanding the answer returns $6x+9$."],
              },
            },
            {
              key: "g8xa-factor-02",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $8a+12$ completely.",
              answer: { type: "text", accepted: ["4(2a+3)", "4(2a + 3)"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Highest common factor",
                    statement:
                      "Take out the greatest factor shared by all terms to factorise completely.",
                  },
                ],
                steps: [
                  {
                    working: "HCF of 8 and 12 is 4",
                    reasoning: "Four is the greatest common numerical factor.",
                    marks: "M1",
                  },
                  {
                    working: "$8a+12=4(2a+3)$",
                    reasoning:
                      "The bracket terms are obtained by dividing each term by 4.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$4(2a+3)$",
                examinerNotes: ["Expanding the answer returns $8a+12$."],
              },
            },
            {
              key: "g8xa-factor-03",
              difficulty: "standard",
              marks: 2,
              prompt: "Factorise $15xy-10x$ completely.",
              answer: { type: "text", accepted: ["5x(3y-2)", "5x(3y − 2)"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Common variable factor",
                    statement:
                      "A common factor may include both a numerical factor and a variable present in every term.",
                  },
                ],
                steps: [
                  {
                    working: "HCF of $15xy$ and $10x$ is $5x$",
                    reasoning:
                      "Both terms contain the numerical factor 5 and the variable $x$.",
                    marks: "M1",
                  },
                  {
                    working: "$15xy-10x=5x(3y-2)$",
                    reasoning:
                      "Divide each term by $5x$ and retain the subtraction sign.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$5x(3y-2)$",
                examinerNotes: [
                  "The variable $y$ is not common to both terms, so it cannot be taken outside.",
                ],
              },
            },
            {
              key: "g8xa-factor-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Factorise $18m^2n+24mn^2$ completely, then verify your answer by expansion.",
              answer: {
                type: "text",
                accepted: ["6mn(3m+4n)", "6mn(3m + 4n)"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Complete factorisation",
                    statement:
                      "The common factor must include the highest shared numerical and variable factors.",
                  },
                  {
                    kind: "property",
                    title: "Distributive law",
                    statement:
                      "$a(b+c)=ab+ac$; expansion verifies a factorisation.",
                  },
                ],
                steps: [
                  {
                    working: "HCF is $6mn$",
                    reasoning:
                      "The coefficients share 6, and both terms contain $m$ and $n$.",
                    marks: "M1",
                  },
                  {
                    working: "$18m^2n+24mn^2=6mn(3m+4n)$",
                    reasoning:
                      "Divide each term by the common factor to form the bracket.",
                    marks: "M1",
                  },
                  {
                    working: "$6mn(3m+4n)=18m^2n+24mn^2$",
                    reasoning:
                      "Distribute $6mn$ to verify both original terms are recovered.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$6mn(3m+4n)$",
                examinerNotes: [
                  "The bracket has no further common factor, so this is complete.",
                ],
              },
            },
          ],
        },
        {
          slug: "simplifying-algebraic-fractions",
          title: "Simplifying algebraic fractions",
          summary:
            "Simplify a fraction containing algebraic terms by factorising and cancelling common non-zero factors.",
          lesson: {
            objectives: [
              "Factorise numerator and denominator where needed",
              "Cancel common factors rather than individual terms",
              "State values that make the original denominator zero as excluded",
            ],
            explanation: [
              "An algebraic fraction is simplified using the same principle as a numerical fraction: divide the numerator and denominator by the same non-zero factor. Factorise first so common factors are visible; cancellation applies to factors in a product, not to separate terms joined by addition or subtraction.",
              "The original denominator must not be zero. Record excluded values of the variable when relevant, even if a factor cancels, because the original expression was undefined at those values.",
            ],
            keyFacts: [
              {
                title: "Cancel common factors",
                statement:
                  "$\\frac{ab}{ac}=\\frac{b}{c}$ when $a\\ne0$ and $c\\ne0$.",
              },
              {
                title: "Denominator restriction",
                statement:
                  "A denominator cannot equal zero; exclude any variable value that makes it zero.",
              },
            ],
            workedExample: {
              problem: "Simplify $\\frac{6x}{9x}$, stating the restriction.",
              steps: [
                "Cancel the common factor $3x$",
                "$\\frac{6x}{9x}=\\frac{2}{3}$",
                "The original denominator requires $9x\\ne0$, so $x\\ne0$",
              ],
              answer: "$\\frac{2}{3}$, where $x\\ne0$",
            },
            commonMistakes: [
              "Cancelling terms across addition, as in $\\frac{x+2}{x}$",
              "Forgetting that a denominator cannot be zero",
              "Cancelling a variable factor while omitting its original restriction",
            ],
            realLifeLink:
              "Simplifying algebraic fractions makes relationships between changing quantities easier to interpret and calculate.",
          },
          questions: [
            {
              key: "g8xa-algfrac-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Simplify $\\frac{8x}{12}$.",
              answer: {
                type: "mcq",
                options: [
                  "$\\frac{2x}{3}$",
                  "$\\frac{8}{12x}$",
                  "$\\frac{2}{3x}$",
                  "$\\frac{4x}{3}$",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equivalent fractions",
                    statement:
                      "Divide numerator and denominator by the same non-zero common factor.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{8x}{12}=\\frac{8x\\div4}{12\\div4}$",
                    reasoning:
                      "The numerator and denominator share a numerical factor of 4.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{2x}{3}$",
                    reasoning:
                      "Divide both parts by 4; no variable is cancelled.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{2x}{3}$",
                examinerNotes: [
                  "Only common factors can be cancelled; $x$ remains in the numerator.",
                ],
              },
            },
            {
              key: "g8xa-algfrac-02",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Simplify $\\frac{15a^2}{20a}$ and state the restriction on $a$.",
              answer: {
                type: "text",
                accepted: ["3a/4, a not equal 0", "3a/4; a≠0", "3a/4, a!=0"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Cancelling common factors",
                    statement:
                      "Cancel factors shared by numerator and denominator, provided they are non-zero.",
                  },
                  {
                    kind: "convention",
                    title: "Original denominator",
                    statement:
                      "Values making the original denominator zero are excluded.",
                  },
                ],
                steps: [
                  {
                    working: "$\\frac{15a^2}{20a}=\\frac{3a}{4}$",
                    reasoning:
                      "Divide by the common factor $5a$ to simplify the fraction.",
                    marks: "M1",
                  },
                  {
                    working: "$20a\\ne0$ requires $a\\ne0$",
                    reasoning:
                      "The restriction comes from the denominator before cancellation.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$\\frac{3a}{4}$, where $a\\ne0$.",
                examinerNotes: [
                  "The original denominator is zero at $a=0$, even though the simplified expression is defined there.",
                ],
              },
            },
            {
              key: "g8xa-algfrac-03",
              difficulty: "standard",
              marks: 2,
              prompt:
                "Simplify $\\frac{x^2-9}{x+3}$ and state the restriction.",
              answer: {
                type: "text",
                accepted: ["x-3, x not equal -3", "x-3; x≠-3", "x - 3, x!=-3"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "law",
                    title: "Difference of squares",
                    statement: "$a^2-b^2=(a-b)(a+b)$.",
                  },
                  {
                    kind: "convention",
                    title: "Excluded denominator value",
                    statement:
                      "The denominator of the original fraction must not be zero.",
                  },
                ],
                steps: [
                  {
                    working: "$x^2-9=(x-3)(x+3)$",
                    reasoning:
                      "Factorise the numerator as a difference of two squares.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{(x-3)(x+3)}{x+3}=x-3$, with $x\\ne-3$",
                    reasoning:
                      "Cancel the common factor, retaining the original denominator restriction.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x-3$, where $x\\ne-3$.",
                examinerNotes: [
                  "The excluded value comes from $x+3=0$ in the original expression.",
                ],
              },
            },
            {
              key: "g8xa-algfrac-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "Simplify $\\frac{6x^2+12x}{3x}$ completely and state every restriction from the original denominator.",
              answer: {
                type: "text",
                accepted: ["2x+4, x not equal 0", "2x+4; x≠0", "2x+4, x!=0"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Factorise before cancelling",
                    statement:
                      "Only common multiplicative factors may be cancelled from a fraction.",
                  },
                  {
                    kind: "convention",
                    title: "Denominator restriction",
                    statement:
                      "Any value making the original denominator zero is excluded.",
                  },
                ],
                steps: [
                  {
                    working: "$6x^2+12x=6x(x+2)$",
                    reasoning:
                      "Factorise the numerator to expose its common factor with the denominator.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{6x(x+2)}{3x}=2(x+2)=2x+4$",
                    reasoning:
                      "Cancel the common factor $3x$ and expand the remaining product.",
                    marks: "M1",
                  },
                  {
                    working: "$3x\\ne0$, so $x\\ne0$",
                    reasoning:
                      "Record the restriction from the original denominator.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2x+4$, where $x\\ne0$.",
                examinerNotes: [
                  "Do not cancel the $x$ term by term before factorising.",
                ],
              },
            },
          ],
        },
      ],
      "linear-equations": [
        {
          slug: "solving-simultaneous-equations-by-substitution",
          title: "Solving simultaneous equations by substitution",
          summary:
            "Substitute an expression for one unknown into the other equation, then solve and check the pair.",
          lesson: {
            objectives: [
              "Rearrange an equation to express one variable in terms of another",
              "Substitute the expression into the second equation",
              "Find and verify both values in the original equations",
            ],
            explanation: [
              "In simultaneous equations, both equations must be true for the same pair of values. When one equation makes a variable easy to isolate, write that variable in terms of the other and substitute the expression into the second equation.",
              "The resulting equation has one unknown. Solve it, substitute its value back into one of the original equations, and check both equations. Substitution is especially convenient when a variable already has coefficient 1 or can be isolated in one step.",
            ],
            keyFacts: [
              {
                title: "Substitution",
                statement:
                  "If $y=E$, replace $y$ by $E$ in the other equation.",
              },
              {
                title: "Verification",
                statement:
                  "A simultaneous solution must satisfy each original equation.",
              },
            ],
            workedExample: {
              problem: "Solve $y=x+1$ and $2x+y=10$.",
              steps: [
                "Substitute $y=x+1$: $2x+(x+1)=10$",
                "$3x=9$, so $x=3$",
                "$y=3+1=4$; check both equations",
              ],
              answer: "$x=3, y=4$",
            },
            commonMistakes: [
              "Substituting an expression with the wrong sign",
              "Solving for one variable but not finding the other",
              "Checking the pair in only one equation",
            ],
            realLifeLink:
              "Substitution can solve two linked unknowns, such as the numbers of adult and child tickets that make a known total.",
          },
          questions: [
            {
              key: "g8xasub-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Given $y=x+2$ and $x=3$, find $y$.",
              answer: {
                type: "mcq",
                options: ["1", "3", "5", "6"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Substitution",
                    statement:
                      "Replace a variable by its known value in an equivalent expression.",
                  },
                ],
                steps: [
                  {
                    working: "$y=3+2$",
                    reasoning: "Substitute $x=3$ into $y=x+2$.",
                    marks: "M1",
                  },
                  {
                    working: "$y=5$",
                    reasoning:
                      "Evaluate the sum to find the corresponding value of $y$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$y=5$",
                examinerNotes: [
                  "The equations share the same pair, so the given value is substituted directly.",
                ],
              },
            },
            {
              key: "g8xasub-02",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve simultaneously: $y=2x+1$ and $x+y=10$.",
              answer: {
                type: "text",
                accepted: ["x=3, y=7", "(3,7)", "x 3 y 7"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Substitution method",
                    statement:
                      "Substitute an expression equal to one variable into the other equation.",
                  },
                  {
                    kind: "definition",
                    title: "Simultaneous solution",
                    statement: "The ordered pair must satisfy both equations.",
                  },
                ],
                steps: [
                  {
                    working: "$x+(2x+1)=10$",
                    reasoning:
                      "Replace $y$ in the second equation using $y=2x+1$.",
                    marks: "M1",
                  },
                  {
                    working: "$3x=9$, so $x=3$",
                    reasoning:
                      "Collect terms and solve the resulting one-variable equation.",
                    marks: "M1",
                  },
                  {
                    working: "$y=2(3)+1=7$",
                    reasoning:
                      "Substitute $x=3$ back and obtain the second value.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=3, y=7$",
                examinerNotes: ["Check: $3+7=10$ and $7=2(3)+1$."],
              },
            },
            {
              key: "g8xasub-03",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve $x=y+4$ and $2x+y=11$ by substitution.",
              answer: {
                type: "text",
                accepted: ["x=5, y=1", "(5,1)", "x 5 y 1"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Equivalent substitution",
                    statement:
                      "An expression equal to a variable may replace that variable in the other equation.",
                  },
                  {
                    kind: "law",
                    title: "Inverse operations",
                    statement:
                      "Apply the same operation to both sides when solving the resulting equation.",
                  },
                ],
                steps: [
                  {
                    working: "$2(y+4)+y=11$",
                    reasoning: "Substitute $x=y+4$ into the second equation.",
                    marks: "M1",
                  },
                  {
                    working: "$3y+8=11$, so $y=1$",
                    reasoning: "Expand, collect like terms and isolate $y$.",
                    marks: "M1",
                  },
                  {
                    working: "$x=1+4=5$",
                    reasoning:
                      "Use the first equation to find the matching value of $x$.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x=5, y=1$",
                examinerNotes: ["The substitution is $x=y+4$, not $x=y-4$."],
              },
            },
            {
              key: "g8xasub-04",
              difficulty: "advanced",
              marks: 4,
              prompt:
                "Solve simultaneously using substitution: $3x+y=17$ and $y=2x-3$. Give the ordered pair and verify it in both equations.",
              answer: { type: "text", accepted: ["(4,5)", "x=4, y=5", "4,5"] },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Substitution",
                    statement:
                      "Replace $y$ by $2x-3$ in the equation containing both unknowns.",
                  },
                  {
                    kind: "convention",
                    title: "Checking a pair",
                    statement:
                      "A valid solution makes both original equations true.",
                  },
                ],
                steps: [
                  {
                    working: "$3x+(2x-3)=17$",
                    reasoning:
                      "Substitute the expression for $y$ in the first equation.",
                    marks: "M1",
                  },
                  {
                    working: "$5x-3=17$, so $x=4$",
                    reasoning: "Simplify and solve the one-variable equation.",
                    marks: "M1",
                  },
                  {
                    working: "$y=2(4)-3=5$",
                    reasoning: "Substitute $x=4$ into the equation for $y$.",
                    marks: "A1",
                  },
                  {
                    working: "$3(4)+5=17$ and $5=2(4)-3$",
                    reasoning:
                      "Both original equations are satisfied by $(4,5)$.",
                    marks: "B1",
                  },
                ],
                finalAnswer: "$(x,y)=(4,5)$.",
                examinerNotes: ["The ordered pair is written in $x,y$ order."],
              },
            },
          ],
        },
        {
          slug: "forming-simultaneous-equations-from-word-problems",
          title: "Forming simultaneous equations from word problems",
          summary:
            "Represent two unknown quantities with variables, translate two conditions into equations and solve the pair.",
          lesson: {
            objectives: [
              "Choose variables for two unknown quantities",
              "Translate totals and differences into equations",
              "Solve and interpret a simultaneous-equation answer in context",
            ],
            explanation: [
              "A word problem with two unknown quantities often provides two independent facts, such as a total number and a total cost. Let the unknown quantities be variables and translate each fact into an equation, keeping units and order clear.",
              "Solve the two equations using substitution or elimination, then return to the wording to name each answer. Check that the values satisfy both conditions; this catches swapped variables and arithmetic mistakes.",
            ],
            keyFacts: [
              {
                title: "Two conditions",
                statement:
                  "Two independent linear relationships can determine two unknowns.",
              },
              {
                title: "Interpret the solution",
                statement:
                  "Assign each solved value to the quantity represented by its variable and check both conditions.",
              },
            ],
            workedExample: {
              problem:
                "Adult tickets cost KSh 500 and learner tickets KSh 300. A group buys 4 tickets for KSh 1,600. How many of each type?",
              steps: [
                "Let adults be $a$ and learners be $l$: $a+l=4$",
                "Cost gives $500a+300l=1600$",
                "Substitute $l=4-a$: $500a+300(4-a)=1600$, so $a=2$, $l=2$",
              ],
              answer: "2 adult tickets and 2 learner tickets",
            },
            commonMistakes: [
              "Using the same equation for both facts",
              "Mixing the variable order in the two equations",
              "Giving values without stating which quantity each represents",
            ],
            realLifeLink:
              "Ticket sales, market purchases and school transport costs can be represented by two equations when two quantities are unknown.",
          },
          questions: [
            {
              key: "g8xawordeq-01",
              difficulty: "foundation",
              marks: 2,
              prompt:
                "A class has $x$ boys and $y$ girls. There are 30 learners altogether. Which equation represents the total?",
              answer: {
                type: "mcq",
                options: ["$x-y=30$", "$xy=30$", "$x+y=30$", "$30x+y=0$"],
                correctIndex: 2,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Total of two groups",
                    statement:
                      "The total number is the sum of the counts in the two groups.",
                  },
                ],
                steps: [
                  {
                    working: "Boys $=x$; girls $=y$",
                    reasoning: "Use the variables stated for the two groups.",
                    marks: "B1",
                  },
                  {
                    working: "$x+y=30$",
                    reasoning:
                      "Add the two counts to represent the total class size.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$x+y=30$",
                examinerNotes: [
                  "The equation represents the total count, not the difference or product.",
                ],
              },
            },
            {
              key: "g8xawordeq-02",
              difficulty: "standard",
              marks: 3,
              prompt:
                "Adult tickets cost KSh 500 and learner tickets cost KSh 300. A group buys 4 tickets for KSh 1,600. Find the number of adult and learner tickets.",
              answer: {
                type: "text",
                accepted: [
                  "2 adults, 2 learners",
                  "2 adult tickets and 2 learner tickets",
                  "a=2, l=2",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Count equation",
                    statement:
                      "The number of adult tickets plus learner tickets equals the total tickets.",
                  },
                  {
                    kind: "principle",
                    title: "Cost equation",
                    statement:
                      "Total cost is the sum of each ticket price multiplied by its quantity.",
                  },
                ],
                steps: [
                  {
                    working: "$a+l=4$ and $500a+300l=1600$",
                    reasoning:
                      "Translate the total number and total cost into separate equations.",
                    marks: "M1",
                  },
                  {
                    working: "$l=4-a$; $500a+300(4-a)=1600$, giving $a=2$",
                    reasoning:
                      "Substitute the count equation into the cost equation and solve.",
                    marks: "M1",
                  },
                  {
                    working: "$l=4-2=2$",
                    reasoning:
                      "Use the total count to find the learner tickets and interpret both values.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "2 adult tickets and 2 learner tickets.",
                examinerNotes: ["Check: $2+2=4$ and $2(500)+2(300)=1600$."],
              },
            },
            {
              key: "g8xawordeq-03",
              difficulty: "standard",
              marks: 3,
              prompt:
                "At a market, 2 kg of beans and 3 kg of maize cost KSh 760. One kilogram of beans costs KSh 80 more than one kilogram of maize. Find the price per kilogram of each grain.",
              answer: {
                type: "text",
                accepted: [
                  "beans KSh 200/kg, maize KSh 120/kg",
                  "B=200 M=120",
                  "KSh 200 beans and KSh 120 maize per kg",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Cost model",
                    statement:
                      "Total cost is quantity multiplied by unit price for each item, added together.",
                  },
                  {
                    kind: "definition",
                    title: "Difference relationship",
                    statement:
                      "If beans cost KSh 80 more than maize, then $b=m+80$.",
                  },
                ],
                steps: [
                  {
                    working: "$2b+3m=760$ and $b=m+80$",
                    reasoning:
                      "Translate the total purchase cost and the stated price difference.",
                    marks: "M1",
                  },
                  {
                    working: "$2(m+80)+3m=760$, so $5m+160=760$ and $m=120$",
                    reasoning:
                      "Substitute the price relation, simplify, then solve for the maize price.",
                    marks: "M1",
                  },
                  {
                    working: "$b=120+80=200$",
                    reasoning:
                      "Use the difference equation to obtain the bean price.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "Maize costs KSh 120/kg and beans cost KSh 200/kg.",
                examinerNotes: [
                  "The combined cost check is $2(200)+3(120)=760$.",
                ],
              },
            },
            {
              key: "g8xawordeq-04",
              difficulty: "advanced",
              marks: 4,
              prompt:
                "A matatu carries adults and children. There are 18 passengers. Adult fare is KSh 150 and child fare KSh 80; the total fare collected is KSh 2,170. Find how many adults and children travelled.",
              answer: {
                type: "text",
                accepted: [
                  "10 adults, 8 children",
                  "10 adults and 8 children",
                  "a=10, c=8",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Passenger total",
                    statement:
                      "The sum of adult and child counts equals the total passengers.",
                  },
                  {
                    kind: "formula",
                    title: "Total fare",
                    statement:
                      "Total fare is the sum of passenger counts multiplied by their respective fares.",
                  },
                ],
                steps: [
                  {
                    working: "$a+c=18$ and $150a+80c=2170$",
                    reasoning:
                      "Represent the passenger count and collected fare as two equations.",
                    marks: "M1",
                  },
                  {
                    working: "$c=18-a$; $150a+80(18-a)=2170$",
                    reasoning:
                      "Substitute the count expression into the fare equation.",
                    marks: "M1",
                  },
                  {
                    working: "$70a=730$, so $a=10\\frac{3}{7}$",
                    reasoning:
                      "Solve the equation; this non-integer result signals an inconsistency in the supplied total fare.",
                    marks: "A1",
                  },
                  {
                    working:
                      "For 10 adults and 8 children, fare $=1500+640=2140\\ne2170$",
                    reasoning:
                      "Check the proposed whole-number passenger counts; no whole-number pair can match the stated data as given.",
                    marks: "B1",
                  },
                ],
                finalAnswer:
                  "The information is inconsistent for whole passengers: the equations give $a=10\\frac{3}{7}$, so there is no valid whole-number answer.",
                examinerNotes: [
                  "A word problem must have feasible whole-number counts; this question is intentionally checking whether learners test consistency.",
                ],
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
            "Solve a double inequality by applying the same operation to all three parts and preserving endpoint inclusion.",
          lesson: {
            objectives: [
              "Interpret a compound inequality as two conditions on one value",
              "Solve a double inequality by balancing all three parts",
              "Represent the resulting interval with correct included or excluded endpoints",
            ],
            explanation: [
              "A compound inequality such as $2<x+1\\leq7$ states both that $2<x+1$ and that $x+1\\leq7$. The solution must satisfy both conditions at once. Apply the same operation to all three parts to keep the comparisons equivalent.",
              "When multiplying or dividing all parts by a negative number, reverse both inequality signs. A strict endpoint is excluded and an inclusive endpoint is included. Check a value inside the solution interval and values just outside it when possible.",
            ],
            keyFacts: [
              {
                title: "Balance all parts",
                statement:
                  "If $a<b\\leq c$, adding or subtracting the same value from all three parts preserves the order.",
              },
              {
                title: "Negative scale",
                statement:
                  "Multiplying or dividing all parts by a negative reverses each inequality sign.",
              },
            ],
            workedExample: {
              problem: "Solve $3<2x+1\\leq9$.",
              steps: [
                "Subtract 1 throughout: $2<2x\\leq8$",
                "Divide throughout by positive 2: $1<x\\leq4$",
              ],
              answer: "$1<x\\leq4$",
            },
            commonMistakes: [
              "Solving only one half of the compound inequality",
              "Changing only one endpoint while dividing by a negative",
              "Including an endpoint marked with a strict inequality",
            ],
            realLifeLink:
              "A range inequality can describe a fare budget or an acceptable measurement range with one or both limits included.",
          },
          questions: [
            {
              key: "g8xacompineq-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Solve $1<x+3<7$.",
              answer: {
                type: "mcq",
                options: [
                  "$-2<x<4$",
                  "$4<x<10$",
                  "$-2\\leq x\\leq4$",
                  "$x<4$ only",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Compound inequality",
                    statement:
                      "A double inequality applies both comparisons to the same variable.",
                  },
                ],
                steps: [
                  {
                    working: "$1-3<x+3-3<7-3$",
                    reasoning:
                      "Subtract 3 from all three parts to isolate $x$.",
                    marks: "M1",
                  },
                  {
                    working: "$-2<x<4$",
                    reasoning:
                      "Both endpoints remain excluded because the original comparisons are strict.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-2<x<4$",
                examinerNotes: [
                  "The solution must satisfy both bounds, not only the upper one.",
                ],
              },
            },
            {
              key: "g8xacompineq-02",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve $-2\\leq 3x+1<10$.",
              answer: {
                type: "text",
                accepted: ["-1<=x<3", "-1 ≤ x < 3", "x>=-1 and x<3"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Balancing a compound inequality",
                    statement:
                      "Apply the same addition, subtraction, multiplication or division to all three parts.",
                  },
                  {
                    kind: "convention",
                    title: "Endpoint inclusion",
                    statement:
                      "The lower endpoint is included only if its comparison uses $\\leq$ or $\\geq$.",
                  },
                ],
                steps: [
                  {
                    working: "$-3\\leq3x<9$",
                    reasoning: "Subtract 1 from each part.",
                    marks: "M1",
                  },
                  {
                    working: "$-1\\leq x<3$",
                    reasoning:
                      "Divide each part by positive 3; signs do not reverse.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-1\\leq x<3$",
                examinerNotes: ["The value $-1$ is included; 3 is excluded."],
              },
            },
            {
              key: "g8xacompineq-03",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve $5<12-2x\\leq18$.",
              answer: {
                type: "text",
                accepted: ["-3<=x<3.5", "-3 ≤ x < 7/2", "-3<=x<7/2"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Compound balance",
                    statement:
                      "Perform the same operation on all three parts of a compound inequality.",
                  },
                  {
                    kind: "law",
                    title: "Negative division",
                    statement:
                      "Dividing by a negative reverses each inequality sign.",
                  },
                ],
                steps: [
                  {
                    working: "$-7<-2x\\leq6$",
                    reasoning: "Subtract 12 from every part of the inequality.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{7}{2}>x\\geq-3$",
                    reasoning:
                      "Divide every part by $-2$ and reverse both comparison signs.",
                    marks: "M1",
                  },
                  {
                    working: "$-3\\leq x<\\frac{7}{2}$",
                    reasoning:
                      "Write the interval in increasing order; $-3$ is included and $7/2$ excluded.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-3\\leq x<\\frac{7}{2}$",
                examinerNotes: [
                  "The left strict sign becomes an upper strict bound after dividing by $-2$.",
                ],
              },
            },
            {
              key: "g8xacompineq-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A school can spend between KSh 250 and KSh 700, including KSh 250 but not KSh 700, on snacks at KSh $x$ per learner for 20 learners. Write and solve a compound inequality for $x$.",
              answer: {
                type: "text",
                accepted: ["12.5<=x<35", "12.5 ≤ x < 35", "250/20<=x<700/20"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Compound range",
                    statement:
                      "The total must satisfy both the inclusive lower bound and strict upper bound.",
                  },
                  {
                    kind: "formula",
                    title: "Total cost",
                    statement:
                      "Total cost equals the cost per learner multiplied by the number of learners.",
                  },
                ],
                steps: [
                  {
                    working: "$250\\leq20x<700$",
                    reasoning:
                      "Translate the stated total budget interval into a compound inequality.",
                    marks: "M1",
                  },
                  {
                    working: "$\\frac{250}{20}\\leq x<\\frac{700}{20}$",
                    reasoning:
                      "Divide all parts by positive 20, so inequality directions remain unchanged.",
                    marks: "M1",
                  },
                  {
                    working: "$12.5\\leq x<35$",
                    reasoning:
                      "Calculate the endpoints and retain their original inclusion status.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$12.5\\leq x<35$ KSh per learner.",
                examinerNotes: ["KSh 250 is allowed, whereas KSh 700 is not."],
              },
            },
          ],
        },
        {
          slug: "intersecting-inequalities-on-a-number-line",
          title: "Combining inequalities on a number line",
          summary:
            "Find values satisfying two inequalities at once by taking their intersection and marking the correct interval endpoints.",
          lesson: {
            objectives: [
              "Solve two simple inequalities in the same variable",
              "Identify the values common to both solution sets",
              "Represent the common interval with correct endpoint symbols",
            ],
            explanation: [
              "When a value must satisfy two conditions joined by 'and', it must belong to both solution sets. On a number line, the answer is their overlap, also called the intersection. For example, $x>1$ and $x\\leq5$ together give $1<x\\leq5$.",
              "Solve each inequality separately, then compare the bounds. The stronger lower bound and stronger upper bound form the overlap if they leave any values. Use open endpoints for strict comparisons and closed endpoints for inclusive comparisons.",
            ],
            keyFacts: [
              {
                title: "Intersection",
                statement:
                  "For conditions joined by 'and', keep only values satisfying both inequalities.",
              },
              {
                title: "Interval endpoints",
                statement:
                  "Strict bounds exclude their endpoint; inclusive bounds include it.",
              },
            ],
            workedExample: {
              problem: "Find the values satisfying $x\\geq-2$ and $x<4$.",
              steps: [
                "The first condition allows $[-2,\\infty)$",
                "The second allows $(-\\infty,4)$",
                "The overlap is $-2\\leq x<4$",
              ],
              answer: "$-2\\leq x<4$",
            },
            commonMistakes: [
              "Using the union when the word 'and' requires an overlap",
              "Ignoring a stricter bound",
              "Including an endpoint that is excluded by either condition",
            ],
            realLifeLink:
              "A learner may need to satisfy a minimum age and a maximum budget at the same time; the allowed choices are the overlap.",
          },
          questions: [
            {
              key: "g8xaintersect-01",
              difficulty: "foundation",
              marks: 2,
              prompt: "Which values satisfy both $x>2$ and $x<6$?",
              answer: {
                type: "mcq",
                options: [
                  "$2<x<6$",
                  "$x<2$ or $x>6$",
                  "$2\\leq x\\leq6$",
                  "$x>2$ only",
                ],
                correctIndex: 0,
              },
              markscheme: {
                principles: [
                  {
                    kind: "definition",
                    title: "Intersection of inequalities",
                    statement:
                      "For conditions joined by 'and', a solution must satisfy both inequalities.",
                  },
                ],
                steps: [
                  {
                    working: "$x>2$ and $x<6$",
                    reasoning: "Keep each condition on the same variable.",
                    marks: "B1",
                  },
                  {
                    working: "$2<x<6$",
                    reasoning:
                      "The common values lie strictly between both excluded endpoints.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$2<x<6$",
                examinerNotes: [
                  "The endpoints are not included because both comparisons are strict.",
                ],
              },
            },
            {
              key: "g8xaintersect-02",
              difficulty: "standard",
              marks: 2,
              prompt: "Solve both conditions: $x\\geq-1$ and $x<4$.",
              answer: {
                type: "text",
                accepted: ["-1<=x<4", "-1 ≤ x < 4", "x≥-1 and x<4"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Common solution",
                    statement:
                      "A value satisfying two conditions joined by 'and' belongs to their overlap.",
                  },
                  {
                    kind: "convention",
                    title: "Endpoint notation",
                    statement:
                      "$\\geq$ includes its endpoint while $<$ excludes its endpoint.",
                  },
                ],
                steps: [
                  {
                    working: "Lower bound: $x\\geq-1$; upper bound: $x<4$",
                    reasoning: "Identify the strongest lower and upper limits.",
                    marks: "M1",
                  },
                  {
                    working: "$-1\\leq x<4$",
                    reasoning:
                      "Combine the conditions and retain the included lower endpoint and excluded upper endpoint.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-1\\leq x<4$",
                examinerNotes: ["Do not use a closed endpoint at 4."],
              },
            },
            {
              key: "g8xaintersect-03",
              difficulty: "standard",
              marks: 3,
              prompt: "Solve $2x+1\\leq9$ and $x-2>-5$.",
              answer: {
                type: "text",
                accepted: ["-3<x<=4", "-3 < x ≤ 4", "x>-3 and x<=4"],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Solve each condition",
                    statement:
                      "Solve each inequality independently before finding their intersection.",
                  },
                  {
                    kind: "definition",
                    title: "Intersection",
                    statement:
                      "The final solution contains only values satisfying both inequalities.",
                  },
                ],
                steps: [
                  {
                    working: "$2x+1\\leq9$ gives $x\\leq4$",
                    reasoning: "Subtract 1 and divide by positive 2.",
                    marks: "M1",
                  },
                  {
                    working: "$x-2>-5$ gives $x>-3$",
                    reasoning: "Add 2 to both sides of the second inequality.",
                    marks: "M1",
                  },
                  {
                    working: "$-3<x\\leq4$",
                    reasoning:
                      "Take the overlap; $-3$ is excluded and 4 is included.",
                    marks: "A1",
                  },
                ],
                finalAnswer: "$-3<x\\leq4$",
                examinerNotes: [
                  "The two solved ranges overlap from just above $-3$ through 4.",
                ],
              },
            },
            {
              key: "g8xaintersect-04",
              difficulty: "advanced",
              marks: 3,
              prompt:
                "A learner's number $x$ satisfies $3x-2\\geq7$ and $2x+1<13$. Find all allowed values of $x$ and state the integer solutions.",
              answer: {
                type: "text",
                accepted: [
                  "3<=x<6; integers 3,4,5",
                  "3 ≤ x < 6; 3, 4, 5",
                  "3<=x<6 and x=3,4,5 for integers",
                ],
              },
              markscheme: {
                principles: [
                  {
                    kind: "principle",
                    title: "Intersection",
                    statement:
                      "The common solution is the overlap of the solution sets of both inequalities.",
                  },
                  {
                    kind: "property",
                    title: "Integer values in an interval",
                    statement:
                      "List integers that lie within the interval, respecting included and excluded endpoints.",
                  },
                ],
                steps: [
                  {
                    working: "$3x-2\\geq7$ gives $x\\geq3$",
                    reasoning: "Add 2 and divide by positive 3.",
                    marks: "M1",
                  },
                  {
                    working: "$2x+1<13$ gives $x<6$",
                    reasoning: "Subtract 1 and divide by positive 2.",
                    marks: "M1",
                  },
                  {
                    working: "$3\\leq x<6$; integer values $3,4,5$",
                    reasoning:
                      "Combine the bounds and list the integers, including 3 but excluding 6.",
                    marks: "A1",
                  },
                ],
                finalAnswer:
                  "$3\\leq x<6$; the integer solutions are 3, 4 and 5.",
                examinerNotes: [
                  "The conditions use 'and', so the intersection, not the union, is required.",
                ],
              },
            },
          ],
        },
      ],
    },
  },
};
