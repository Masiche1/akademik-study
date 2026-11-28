import type { StrandSeed } from "../../types.ts";
import { concept } from "./_shared.ts";

const wholeNumber = concept({
  slug: "whole-numbers-place-value-rounding",
  title: "Whole numbers: place value, reading and rounding",
  summary:
    "Read, write, compare and round whole numbers up to 1,000,000 using place value.",
  principles: [
    {
      kind: "definition",
      title: "Place value",
      statement:
        "A digit's value depends on its position; each place to the left is ten times the value of the place to its right.",
    },
    {
      kind: "convention",
      title: "Rounding",
      statement:
        "To round to a place, inspect the digit immediately to its right: 5–9 rounds up, while 0–4 leaves the target digit unchanged.",
    },
  ],
  lesson: {
    objectives: [
      "Read and write whole numbers up to 1,000,000 in numerals and words",
      "Identify the value of a digit in a whole number",
      "Compare numbers and round to the nearest 10, 100 or 1,000",
    ],
    explanation: [
      "Whole numbers are arranged in place-value columns: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands and millions. A zero holds a place when there are no units in that column.",
      "For example, in 64,283, the 6 represents 60,000, the 4 represents 4,000, the 2 represents 200, the 8 represents 80 and the 3 represents 3. Read the number as sixty-four thousand, two hundred and eighty-three.",
      "To compare two numbers, compare their digits from the greatest place value. To round, identify the target digit and check the digit immediately to its right; do not change digits to its left.",
    ],
    keyFacts: [
      {
        title: "Expanded form",
        statement: "$64,283 = 60,000 + 4,000 + 200 + 80 + 3$",
      },
      {
        title: "Rounding decision",
        statement:
          "A following digit of 5 or more increases the target place by one; a digit below 5 leaves it unchanged.",
      },
    ],
    workedExample: {
      problem: "Round 47,658 to the nearest 100.",
      steps: [
        "The hundreds digit is 6.",
        "The digit to its right, in the tens place, is 5, so increase 6 to 7.",
        "Replace the tens and ones digits with zeros.",
      ],
      answer: "47,700",
    },
    commonMistakes: [
      "Rounding using a digit that is not immediately right of the target place",
      "Changing the digit to the left of the target place",
      "Dropping a zero that is needed as a place holder",
    ],
    realLifeLink:
      "A school can use place value to report the number of seedlings distributed across several counties and round the total for a clear estimate.",
  },
  questions: [
    {
      key: "g5-num-whole-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "What is the value of the digit 7 in 57,214?",
      answer: {
        type: "mcq",
        options: ["7", "70", "7,000", "70,000"],
        correctIndex: 2,
      },
      steps: [
        {
          working: "7 is in the thousands place, so its value is 7,000.",
          reasoning: "The position of the digit determines its value.",
          marks: "A1",
        },
      ],
      finalAnswer: "7,000",
    },
    {
      key: "g5-num-whole-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Write 32,406 in expanded form.",
      answer: {
        type: "text",
        accepted: ["30,000 + 2,000 + 400 + 6", "30 000 + 2 000 + 400 + 6"],
      },
      steps: [
        {
          working:
            "Identify the non-zero place values: 30,000, 2,000, 400 and 6.",
          reasoning:
            "Each addend represents the value of one digit in its place.",
          marks: "M1",
        },
        {
          working: "30,000 + 2,000 + 400 + 6",
          reasoning: "The tens place has zero, so no tens addend is needed.",
          marks: "A1",
        },
      ],
      finalAnswer: "30,000 + 2,000 + 400 + 6",
    },
    {
      key: "g5-num-whole-3",
      difficulty: "standard",
      marks: 2,
      prompt: "Write 70,305 in words.",
      answer: {
        type: "text",
        accepted: [
          "seventy thousand three hundred and five",
          "seventy thousand, three hundred and five",
        ],
      },
      steps: [
        {
          working: "70,000 is seventy thousand; 305 is three hundred and five.",
          reasoning:
            "Read each non-zero place-value group from left to right, retaining the zero tens as a placeholder.",
          marks: "M1",
        },
        {
          working: "70,305 is seventy thousand three hundred and five.",
          reasoning:
            "Join the thousands and hundreds groups to name the whole number accurately.",
          marks: "A1",
        },
      ],
      finalAnswer: "Seventy thousand three hundred and five",
    },
    {
      key: "g5-num-whole-4",
      difficulty: "advanced",
      marks: 2,
      prompt:
        "A maize cooperative collected 68,749 kg of maize. Round the amount to the nearest 1,000 kg.",
      answer: { type: "numeric", value: 69000, unit: "kg" },
      steps: [
        {
          working: "The thousands digit is 8 and the hundreds digit is 7.",
          reasoning:
            "The hundreds digit decides rounding to the nearest thousand.",
          marks: "M1",
        },
        {
          working: "Round 68,000 up to 69,000.",
          reasoning:
            "Since 7 is at least 5, increase the thousands digit by one.",
          marks: "A1",
        },
      ],
      finalAnswer: "69,000 kg",
    },
  ],
});

const addition = concept({
  slug: "addition-whole-numbers",
  title: "Adding whole numbers",
  summary:
    "Add whole numbers accurately using place-value columns, regrouping and estimation.",
  principles: [
    {
      kind: "law",
      title: "Place-value addition",
      statement:
        "Add digits of equal place value, regrouping ten units of a place as one unit of the next place.",
    },
    {
      kind: "property",
      title: "Addition check",
      statement:
        "The order of addends may be changed without changing the sum; subtraction can check an addition.",
    },
  ],
  lesson: {
    objectives: [
      "Add whole numbers up to 1,000,000",
      "Regroup accurately across place-value columns",
      "Estimate and check an addition in a practical context",
    ],
    explanation: [
      "Write numbers so that ones, tens, hundreds and higher places are aligned. Add from the ones column towards the left.",
      "Whenever a column total is ten or more, write its ones digit in that column and carry the remaining ten or tens to the next column. This is regrouping, and it preserves the total value.",
      "Estimate by rounding addends to a convenient place before calculating. A subtraction check can help detect an error in the exact sum.",
    ],
    keyFacts: [
      {
        title: "Regrouping",
        statement:
          "$10$ ones $= 1$ ten; $10$ tens $= 1$ hundred; the same pattern continues.",
      },
      { title: "Commutative property", statement: "$a + b = b + a$" },
    ],
    workedExample: {
      problem: "Work out 28,476 + 15,859.",
      steps: [
        "Add ones: 6 + 9 = 15; write 5 and carry 1 ten.",
        "Add tens: 7 + 5 + 1 = 13; write 3 and carry 1 hundred.",
        "Continue through hundreds, thousands and ten-thousands with regrouping.",
        "The total is 44,335.",
      ],
      answer: "44,335",
    },
    commonMistakes: [
      "Misaligning digits by place value",
      "Forgetting to include a carried digit",
      "Estimating but reporting the estimate as the exact answer",
    ],
    realLifeLink:
      "A school can add enrolments from two streams to find the total number of learners attending a school event.",
  },
  questions: [
    {
      key: "g5-num-add-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A farmer harvested 2,315 kg of potatoes on Monday and 1,204 kg on Tuesday. What was the total harvest?",
      answer: {
        type: "mcq",
        options: ["3,419 kg", "3,519 kg", "1,111 kg", "3,509 kg"],
        correctIndex: 1,
      },
      steps: [
        {
          working: "2,315 + 1,204 = 3,519.",
          reasoning:
            "Add equal place values to combine the two harvest amounts.",
          marks: "A1",
        },
      ],
      finalAnswer: "3,519 kg",
      examinerNotes: [
        "Option 3,419 kg can result from not adding the hundreds correctly.",
      ],
    },
    {
      key: "g5-num-add-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Work out 6,785 + 4,968.",
      answer: { type: "numeric", value: 11753 },
      steps: [
        {
          working:
            "Add the ones and tens with regrouping: 5 + 8 = 13, then 8 + 6 + 1 = 15.",
          reasoning:
            "Regroup each group of ten into the next place so its value is retained.",
          marks: "M1",
        },
        {
          working:
            "Continue: hundreds 7 + 9 + 1 = 17; thousands 6 + 4 + 1 = 11. Sum = 11,753.",
          reasoning:
            "Carry through each place-value column and combine the digits in order.",
          marks: "A1",
        },
      ],
      finalAnswer: "11,753",
    },
    {
      key: "g5-num-add-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A matatu travelled 18,675 m before lunch and 23,480 m after lunch. How many metres did it travel altogether?",
      answer: { type: "numeric", value: 42155, unit: "m" },
      steps: [
        {
          working: "18,675 + 23,480",
          reasoning:
            "The two journey lengths are combined to find the total distance.",
          marks: "M1",
        },
        {
          working: "18,675 + 23,480 = 42,155",
          reasoning:
            "Add aligned place values, regrouping where a column totals ten or more.",
          marks: "A1",
        },
      ],
      finalAnswer: "42,155 m",
    },
    {
      key: "g5-num-add-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A county planted 27,864 tree seedlings in one ward and 18,957 in another. Estimate the total to the nearest thousand, then find the exact total.",
      answer: {
        type: "text",
        accepted: [
          "about 47,000; 46,821",
          "47,000; 46,821",
          "46,821, approximately 47,000",
        ],
      },
      steps: [
        {
          working: "27,864 rounds to 28,000 and 18,957 rounds to 19,000.",
          reasoning:
            "Rounding each addend to the nearest thousand gives a sensible estimate.",
          marks: "M1",
        },
        {
          working: "28,000 + 19,000 = 47,000.",
          reasoning: "The rounded addends give an estimate of 47,000.",
          marks: "A1",
        },
        {
          working: "27,864 + 18,957 = 46,821.",
          reasoning: "The exact sum is reasonably close to the estimate.",
          marks: "B1",
        },
      ],
      finalAnswer: "Estimate: 47,000 seedlings; exact total: 46,821 seedlings",
    },
  ],
});

const subtraction = concept({
  slug: "subtraction-whole-numbers",
  title: "Subtracting whole numbers",
  summary:
    "Subtract whole numbers using place-value regrouping and check differences with addition.",
  principles: [
    {
      kind: "principle",
      title: "Subtraction",
      statement:
        "The difference is found by subtracting corresponding place values, regrouping when a top digit is too small.",
    },
    {
      kind: "convention",
      title: "Check",
      statement:
        "The difference plus the number subtracted should equal the starting number.",
    },
  ],
  lesson: {
    objectives: [
      "Subtract whole numbers up to 1,000,000",
      "Regroup across zeroes when needed",
      "Check a difference by addition",
    ],
    explanation: [
      "In a subtraction, align digits by place value. Subtract from the ones place towards the left, regrouping if the top digit is smaller than the digit below it.",
      "To regroup, exchange one unit from the next place to the left for ten units in the current place. If that place contains zero, continue left until a non-zero digit can be exchanged.",
      "Check the answer by adding the difference to the number subtracted. The sum should equal the starting number.",
    ],
    keyFacts: [
      {
        title: "Regrouping",
        statement: "$1$ ten $= 10$ ones; $1$ hundred $= 10$ tens.",
      },
      {
        title: "Inverse check",
        statement: "$a - b = c$ can be checked by $c + b = a$.",
      },
    ],
    workedExample: {
      problem: "Work out 5,002 - 1,786.",
      steps: [
        "Regroup across the zeroes so the ones and tens can be subtracted.",
        "5,002 becomes 4 thousands, 9 hundreds, 9 tens and 12 ones.",
        "Subtract each column: 12 - 6 = 6; 9 - 8 = 1; 9 - 7 = 2; 4 - 1 = 3.",
      ],
      answer: "3,216",
    },
    commonMistakes: [
      "Subtracting the smaller digit from the larger in every column regardless of position",
      "Forgetting to reduce the digit borrowed from",
      "Failing to regroup through zeroes correctly",
    ],
    realLifeLink:
      "A market trader can subtract the number of crates sold from the starting stock to find how many remain.",
  },
  questions: [
    {
      key: "g5-num-sub-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "A shop had 950 exercise books and sold 300. How many books remained?",
      answer: {
        type: "mcq",
        options: ["650", "750", "1,250", "600"],
        correctIndex: 0,
      },
      steps: [
        {
          working: "950 - 300 = 650.",
          reasoning:
            "Subtract 3 hundreds from 9 hundreds; the tens and ones remain unchanged.",
          marks: "A1",
        },
      ],
      finalAnswer: "650 exercise books",
    },
    {
      key: "g5-num-sub-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Find the difference between 8,432 and 5,679.",
      answer: { type: "numeric", value: 2753 },
      steps: [
        {
          working:
            "Set out 8,432 - 5,679 in aligned place values and regroup in the ones, tens and hundreds.",
          reasoning:
            "Regrouping makes each top digit large enough for the subtraction in its column.",
          marks: "M1",
        },
        {
          working: "8,432 - 5,679 = 2,753.",
          reasoning:
            "The difference is 2,753; adding 5,679 checks back to 8,432.",
          marks: "A1",
        },
      ],
      finalAnswer: "2,753",
    },
    {
      key: "g5-num-sub-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A dairy cooperative collected 12,500 litres of milk and delivered 7,865 litres. How many litres remained?",
      answer: { type: "numeric", value: 4635, unit: "L" },
      steps: [
        {
          working: "12,500 - 7,865",
          reasoning:
            "The remaining quantity is the starting amount minus the delivered amount.",
          marks: "M1",
        },
        {
          working: "12,500 - 7,865 = 4,635.",
          reasoning:
            "Regroup across the zeroes; check because 7,865 + 4,635 = 12,500.",
          marks: "A1",
        },
      ],
      finalAnswer: "4,635 L",
    },
    {
      key: "g5-num-sub-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A stadium has 45,000 seats. If 28,764 people attend a match, how many seats are empty? Show how you check your answer.",
      answer: { type: "numeric", value: 16236, unit: "seats" },
      steps: [
        {
          working: "45,000 - 28,764",
          reasoning: "Empty seats are the capacity minus the occupied seats.",
          marks: "M1",
        },
        {
          working: "45,000 - 28,764 = 16,236.",
          reasoning:
            "Regroup across the zeroes to calculate each place value correctly.",
          marks: "A1",
        },
        {
          working: "28,764 + 16,236 = 45,000.",
          reasoning: "The inverse addition confirms the difference.",
          marks: "B1",
        },
      ],
      finalAnswer: "16,236 seats",
    },
  ],
});

const multiplication = concept({
  slug: "multiplication-whole-numbers",
  title: "Multiplying whole numbers",
  summary:
    "Multiply whole numbers by one- and two-digit numbers using place value and efficient written methods.",
  principles: [
    {
      kind: "law",
      title: "Distributive property",
      statement: "$a \\times (b + c) = (a \\times b) + (a \\times c)$.",
    },
    {
      kind: "principle",
      title: "Place value in multiplication",
      statement:
        "A digit in a tens place represents ten times its face value and contributes a product in the tens place.",
    },
  ],
  lesson: {
    objectives: [
      "Multiply a whole number by a one- or two-digit number",
      "Use partitioning or a written method",
      "Solve equal-group and array problems",
    ],
    explanation: [
      "Multiplication finds the total in equal groups. For example, 4 groups of 6 can be written as 4 $\\times$ 6.",
      "Partition a factor to use known facts. To calculate 23 $\\times$ 4, find (20 $\\times$ 4) + (3 $\\times$ 4), then add the partial products.",
      "For a two-digit multiplier, multiply by its ones and tens separately. Remember that the tens digit represents tens, so that partial product is ten times the digit product.",
    ],
    keyFacts: [
      {
        title: "Multiplication",
        statement: "$a \\times b$ means $a$ equal groups of $b$.",
      },
      {
        title: "Zero property",
        statement: "$a \\times 0 = 0$ and $a \\times 1 = a$.",
      },
    ],
    workedExample: {
      problem: "Calculate 36 $\\times$ 7.",
      steps: [
        "Partition 36 into 30 + 6.",
        "30 $\\times$ 7 = 210 and 6 $\\times$ 7 = 42.",
        "Add the partial products: 210 + 42 = 252.",
      ],
      answer: "252",
    },
    commonMistakes: [
      "Treating the tens digit as ones in a two-digit multiplier",
      "Adding partial products incorrectly",
      "Confusing the number of groups with the size of each group",
    ],
    realLifeLink:
      "If a farmer plants 24 rows with 18 seedlings in each row, multiplication finds the total seedlings without counting one by one.",
  },
  questions: [
    {
      key: "g5-num-mul-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "There are 6 trays with 8 mangoes on each tray. How many mangoes are there?",
      answer: {
        type: "mcq",
        options: ["14", "42", "48", "56"],
        correctIndex: 2,
      },
      steps: [
        {
          working: "6 $\\times$ 8 = 48.",
          reasoning: "Six equal groups of eight are found by multiplication.",
          marks: "A1",
        },
      ],
      finalAnswer: "48 mangoes",
    },
    {
      key: "g5-num-mul-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Work out 248 $\\times$ 6.",
      answer: { type: "numeric", value: 1488 },
      steps: [
        {
          working: "(200 $\\times$ 6) + (40 $\\times$ 6) + (8 $\\times$ 6)",
          reasoning:
            "Partition 248 into hundreds, tens and ones to multiply each place value.",
          marks: "M1",
        },
        {
          working: "1,200 + 240 + 48 = 1,488.",
          reasoning: "Add the partial products to obtain the complete product.",
          marks: "A1",
        },
      ],
      finalAnswer: "1,488",
    },
    {
      key: "g5-num-mul-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A matatu makes 14 trips in a week, carrying 32 passengers on each trip. How many passenger journeys is that?",
      answer: { type: "numeric", value: 448, unit: "passenger journeys" },
      steps: [
        {
          working: "32 $\\times$ 14 = (32 $\\times$ 10) + (32 $\\times$ 4).",
          reasoning:
            "Partition 14 into 10 and 4 to account for its tens and ones.",
          marks: "M1",
        },
        {
          working: "320 + 128 = 448.",
          reasoning:
            "Add both partial products to count every passenger journey.",
          marks: "A1",
        },
      ],
      finalAnswer: "448 passenger journeys",
    },
    {
      key: "g5-num-mul-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A school buys 26 boxes of pencils. Each box has 48 pencils. How many pencils are bought?",
      answer: { type: "numeric", value: 1248, unit: "pencils" },
      steps: [
        {
          working: "48 $\\times$ 26 = (48 $\\times$ 20) + (48 $\\times$ 6).",
          reasoning:
            "Split 26 into 20 and 6 so the tens-place value is included.",
          marks: "M1",
        },
        {
          working: "48 $\\times$ 20 = 960; 48 $\\times$ 6 = 288.",
          reasoning: "Calculate each partial product using place value.",
          marks: "M1",
        },
        {
          working: "960 + 288 = 1,248.",
          reasoning:
            "The combined products give the total number in all boxes.",
          marks: "A1",
        },
      ],
      finalAnswer: "1,248 pencils",
    },
  ],
});

const division = concept({
  slug: "division-whole-numbers",
  title: "Dividing whole numbers",
  summary:
    "Share and group whole numbers equally, interpreting remainders in context.",
  principles: [
    {
      kind: "definition",
      title: "Division",
      statement:
        "Division shares a quantity into equal groups or finds how many groups of a given size can be made.",
    },
    {
      kind: "law",
      title: "Inverse relationship",
      statement:
        "If $a \\div b = c$, then $c \\times b = a$ when the division is exact.",
    },
  ],
  lesson: {
    objectives: [
      "Divide whole numbers by one-digit divisors",
      "Use multiplication facts to check division",
      "Interpret a remainder in a practical situation",
    ],
    explanation: [
      "Division can mean sharing equally or counting equal-sized groups. The same calculation can describe either situation.",
      "Use known multiplication facts or partition the dividend into manageable parts. For example, 96 $\\div$ 4 can be found from (80 $\\div$ 4) + (16 $\\div$ 4).",
      "A remainder is what is left after making complete equal groups. In context, decide whether it stays as a remainder, is shared further, or means one extra container is needed.",
    ],
    keyFacts: [
      {
        title: "Division check",
        statement: "$divisor \\times quotient + remainder = dividend$",
      },
      {
        title: "Remainder",
        statement: "The remainder is always less than the divisor.",
      },
    ],
    workedExample: {
      problem: "Share 158 oranges equally among 6 groups.",
      steps: [
        "6 $\\times$ 26 = 156.",
        "158 - 156 = 2 oranges left.",
        "The quotient is 26 and the remainder is 2; the remainder is less than 6.",
      ],
      answer: "26 remainder 2",
    },
    commonMistakes: [
      "Writing a remainder equal to or greater than the divisor",
      "Ignoring what the remainder means in a story problem",
      "Using the wrong multiplication fact to check",
    ],
    realLifeLink:
      "A school can share books equally among classrooms and use the remainder to decide whether some classrooms need an extra book.",
  },
  questions: [
    {
      key: "g5-num-div-1",
      difficulty: "foundation",
      marks: 1,
      prompt:
        "Share 36 oranges equally among 4 children. How many does each child receive?",
      answer: { type: "mcq", options: ["8", "9", "10", "32"], correctIndex: 1 },
      steps: [
        {
          working: "36 $\\div$ 4 = 9.",
          reasoning:
            "Four groups of nine make 36, so each child receives nine.",
          marks: "A1",
        },
      ],
      finalAnswer: "9 oranges",
    },
    {
      key: "g5-num-div-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Calculate 936 $\\div$ 8.",
      answer: { type: "numeric", value: 117 },
      steps: [
        {
          working: "8 $\\times$ 100 = 800; 936 - 800 = 136.",
          reasoning:
            "Remove a convenient multiple of 8 to make the remaining division manageable.",
          marks: "M1",
        },
        {
          working: "136 $\\div$ 8 = 17; 100 + 17 = 117.",
          reasoning:
            "Combine the partial quotients; 117 $\\times$ 8 checks to 936.",
          marks: "A1",
        },
      ],
      finalAnswer: "117",
    },
    {
      key: "g5-num-div-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "A farmer packs 275 eggs into trays that hold 12 eggs each. How many full trays can be filled, and how many eggs remain?",
      answer: {
        type: "text",
        accepted: [
          "22 full trays, 11 eggs remain",
          "22 remainder 11",
          "22 trays and 11 eggs",
        ],
      },
      steps: [
        {
          working: "12 $\\times$ 22 = 264.",
          reasoning: "Twenty-two complete trays use 264 eggs.",
          marks: "M1",
        },
        {
          working: "275 - 264 = 11.",
          reasoning:
            "There are 11 eggs left, fewer than 12, so no additional full tray can be made.",
          marks: "A1",
        },
      ],
      finalAnswer: "22 full trays and 11 eggs",
    },
    {
      key: "g5-num-div-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "A school has 1,248 learners. Each bus can carry 48 learners. What is the least number of buses needed?",
      answer: { type: "numeric", value: 26, unit: "buses" },
      steps: [
        {
          working: "1,248 $\\div$ 48.",
          reasoning: "Divide the total learners by the capacity of one bus.",
          marks: "M1",
        },
        {
          working:
            "48 $\\times$ 20 = 960; remainder 288; 48 $\\times$ 6 = 288.",
          reasoning:
            "Twenty-six busloads account for all 1,248 learners exactly.",
          marks: "M1",
        },
        {
          working: "20 + 6 = 26.",
          reasoning:
            "Since there is no remaining learner, 26 buses are sufficient and least.",
          marks: "A1",
        },
      ],
      finalAnswer: "26 buses",
    },
  ],
});

const fractions = concept({
  slug: "fractions-equivalence-comparison",
  title: "Fractions: equivalence, comparison and operations",
  summary:
    "Recognise equivalent fractions, compare fractions and solve Grade 5 addition and subtraction problems.",
  principles: [
    {
      kind: "definition",
      title: "Fraction",
      statement:
        "The denominator names the number of equal parts in a whole; the numerator names the parts considered.",
    },
    {
      kind: "property",
      title: "Equivalent fractions",
      statement:
        "$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$ for $k \\neq 0$.",
    },
    {
      kind: "principle",
      title: "Like denominators",
      statement:
        "For fractions with the same denominator, add or subtract numerators and keep the denominator.",
    },
  ],
  lesson: {
    objectives: [
      "Identify and generate equivalent fractions",
      "Compare fractions using equivalent forms",
      "Add and subtract fractions with like denominators and simple unlike denominators",
    ],
    explanation: [
      "A fraction describes equal parts of a whole. A fraction's value does not change when its numerator and denominator are multiplied or divided by the same non-zero number.",
      "Fractions with the same denominator name parts of the same size, so add or subtract their numerators. Keep the denominator unchanged, then simplify if possible.",
      "For simple unlike denominators, rename the fractions using a common denominator before adding or subtracting. A picture, fraction strip or common multiple can help show why parts must be the same size.",
    ],
    keyFacts: [
      {
        title: "Equivalent fractions",
        statement: "$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$",
      },
      {
        title: "Like fraction addition",
        statement: "$\\frac{a}{n} + \\frac{b}{n} = \\frac{a+b}{n}$",
      },
    ],
    workedExample: {
      problem: "Work out $\\frac{3}{8} + \\frac{2}{8}$.",
      steps: [
        "The denominators are the same, so add the numerators.",
        "$\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$.",
      ],
      answer: "$\\frac{5}{8}$",
    },
    commonMistakes: [
      "Adding denominators as well as numerators",
      "Changing only the denominator when making an equivalent fraction",
      "Comparing numerators without checking the denominators",
    ],
    realLifeLink:
      "A family can use fractions to describe portions of a mandazi recipe or the part of a shamba planted with different crops.",
  },
  questions: [
    {
      key: "g5-num-frac-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "Which fraction is greater: $\\frac{1}{2}$ or $\\frac{1}{4}$?",
      answer: {
        type: "mcq",
        options: [
          "$\\frac{1}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{6}$",
          "They are equal",
        ],
        correctIndex: 1,
      },
      steps: [
        {
          working:
            "$\\frac{1}{2} = \\frac{2}{4}$, and $\\frac{2}{4} > \\frac{1}{4}$. ",
          reasoning: "Rename to fourths to compare equal-sized parts.",
          marks: "A1",
        },
      ],
      finalAnswer: "$\\frac{1}{2}$",
    },
    {
      key: "g5-num-frac-2",
      difficulty: "standard",
      marks: 2,
      prompt:
        "Work out $\\frac{3}{10} + \\frac{4}{10}$. Give the answer in its simplest form.",
      answer: { type: "text", accepted: ["7/10", "seven tenths"] },
      steps: [
        {
          working: "$\\frac{3}{10} + \\frac{4}{10} = \\frac{7}{10}$. ",
          reasoning:
            "The denominators match, so add the numerators and keep the denominator.",
          marks: "M1",
        },
        {
          working: "$\\frac{7}{10}$ is already simplest.",
          reasoning: "Seven and ten have no common factor greater than one.",
          marks: "A1",
        },
      ],
      finalAnswer: "$\\frac{7}{10}$",
    },
    {
      key: "g5-num-frac-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "Work out $\\frac{5}{6} - \\frac{1}{3}$. Give the answer in its simplest form.",
      answer: { type: "text", accepted: ["1/2", "one half"] },
      steps: [
        {
          working: "$\\frac{1}{3} = \\frac{2}{6}$. ",
          reasoning:
            "Rename as sixths so both fractions count equal-sized parts.",
          marks: "M1",
        },
        {
          working:
            "$\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$. ",
          reasoning:
            "Subtract numerators, retain the denominator, then simplify by dividing top and bottom by 3.",
          marks: "A1",
        },
      ],
      finalAnswer: "$\\frac{1}{2}$",
    },
    {
      key: "g5-num-frac-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "At a school garden, $\\frac{2}{3}$ of a plot is planted with sukuma wiki. Wanjiku plants another $\\frac{1}{6}$ of the plot with spinach. What fraction is planted, and what fraction remains empty?",
      answer: {
        type: "text",
        accepted: [
          "5/6 planted; 1/6 empty",
          "5/6; 1/6",
          "five sixths planted and one sixth empty",
        ],
      },
      steps: [
        {
          working:
            "$\\frac{2}{3} = \\frac{4}{6}$; $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$. ",
          reasoning:
            "Rename thirds as sixths before adding unlike-sized parts.",
          marks: "M1",
        },
        {
          working: "$1 - \\frac{5}{6} = \\frac{1}{6}$. ",
          reasoning:
            "The whole plot is one; subtract the planted part to find the empty part.",
          marks: "M1",
        },
        {
          working: "Planted $\\frac{5}{6}$; empty $\\frac{1}{6}$. ",
          reasoning: "The parts total one whole, which checks the result.",
          marks: "A1",
        },
      ],
      finalAnswer: "$\\frac{5}{6}$ planted; $\\frac{1}{6}$ remains empty",
    },
  ],
});

const decimals = concept({
  slug: "decimals-place-value-and-money",
  title: "Decimals: place value and money",
  summary:
    "Read, compare, order and add or subtract decimals to hundredths in measurement and money contexts.",
  principles: [
    {
      kind: "definition",
      title: "Decimal place value",
      statement:
        "The first digit after the decimal point represents tenths; the second represents hundredths.",
    },
    {
      kind: "convention",
      title: "Aligning decimals",
      statement:
        "When adding or subtracting decimals, align decimal points and use zero placeholders where needed.",
    },
  ],
  lesson: {
    objectives: [
      "Identify tenths and hundredths",
      "Compare decimals to two decimal places",
      "Add and subtract decimal amounts in practical settings",
    ],
    explanation: [
      "Decimals extend place value to the right of the ones place. In 4.27, 2 is two tenths and 7 is seven hundredths.",
      "Compare decimals by aligning their decimal points and comparing place values from left to right. Trailing zeroes do not change a decimal's value: 3.5 = 3.50.",
      "For addition and subtraction, line up decimal points, not the last digits. In money calculations, write amounts to two decimal places where appropriate and use KSh in the answer.",
    ],
    keyFacts: [
      {
        title: "Decimal fractions",
        statement: "$0.1 = \\frac{1}{10}$ and $0.01 = \\frac{1}{100}$.",
      },
      {
        title: "Equivalent decimals",
        statement:
          "$3.5 = 3.50$ because a zero in the hundredths place adds no value.",
      },
    ],
    workedExample: {
      problem:
        "Asha buys a pencil for KSh 12.50 and a ruler for KSh 8.75. Find the total cost.",
      steps: [
        "Align decimal points: 12.50 + 8.75.",
        "Add hundredths and tenths, regrouping 100 cents as KSh 1.",
        "12.50 + 8.75 = 21.25.",
      ],
      answer: "KSh 21.25",
    },
    commonMistakes: [
      "Aligning the last digits instead of the decimal points",
      "Treating hundredths as tenths",
      "Forgetting to carry when the hundredths sum is 10 or more",
    ],
    realLifeLink:
      "Decimal notation helps compare prices and calculate change when buying fruit or school supplies in a Kenyan shop.",
  },
  questions: [
    {
      key: "g5-num-dec-1",
      difficulty: "foundation",
      marks: 1,
      prompt: "In 6.38, what is the value of the digit 8?",
      answer: {
        type: "mcq",
        options: ["8 ones", "8 tenths", "8 hundredths", "8 thousands"],
        correctIndex: 2,
      },
      steps: [
        {
          working: "8 is the second digit after the decimal point.",
          reasoning: "The second decimal place is hundredths.",
          marks: "A1",
        },
      ],
      finalAnswer: "8 hundredths, or 0.08",
    },
    {
      key: "g5-num-dec-2",
      difficulty: "standard",
      marks: 2,
      prompt: "Arrange 2.08, 2.8 and 2.18 in ascending order.",
      answer: {
        type: "text",
        accepted: ["2.08, 2.18, 2.8", "2.08; 2.18; 2.80", "2.08 < 2.18 < 2.8"],
      },
      steps: [
        {
          working: "Write as 2.08, 2.18 and 2.80.",
          reasoning:
            "A trailing zero makes the decimal places easier to compare without changing value.",
          marks: "M1",
        },
        {
          working: "2.08 < 2.18 < 2.80.",
          reasoning: "Compare tenths first, then hundredths when tenths match.",
          marks: "A1",
        },
      ],
      finalAnswer: "2.08, 2.18, 2.8",
    },
    {
      key: "g5-num-dec-3",
      difficulty: "standard",
      marks: 2,
      prompt:
        "Find the total cost of a notebook costing KSh 45.75 and a pen costing KSh 18.50.",
      answer: { type: "numeric", value: 64.25, unit: "KSh" },
      steps: [
        {
          working: "45.75 + 18.50",
          reasoning:
            "Align decimal points because tenths are added to tenths and hundredths to hundredths.",
          marks: "M1",
        },
        {
          working: "45.75 + 18.50 = 64.25.",
          reasoning: "The sum gives the amount paid for both items.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 64.25",
    },
    {
      key: "g5-num-dec-4",
      difficulty: "advanced",
      marks: 3,
      prompt:
        "Kamau has KSh 100.00. He buys bread for KSh 62.75 and milk for KSh 28.50. How much change should he receive?",
      answer: { type: "numeric", value: 8.75, unit: "KSh" },
      steps: [
        {
          working: "62.75 + 28.50 = 91.25.",
          reasoning: "Find the combined cost before calculating the change.",
          marks: "M1",
        },
        {
          working: "100.00 - 91.25.",
          reasoning: "Change is the amount paid minus the total cost.",
          marks: "M1",
        },
        {
          working: "100.00 - 91.25 = 8.75.",
          reasoning:
            "The subtraction is aligned at the decimal point and represents Kenyan shillings.",
          marks: "A1",
        },
      ],
      finalAnswer: "KSh 8.75",
    },
  ],
});

export const numbers: StrandSeed = {
  slug: "numbers",
  title: "Numbers",
  subStrands: [
    {
      slug: "whole-numbers",
      title: "Whole numbers",
      description:
        "Place value, reading, writing, comparing and rounding whole numbers.",
      concepts: [wholeNumber],
    },
    {
      slug: "addition",
      title: "Addition",
      description:
        "Addition of whole numbers using place value and regrouping.",
      concepts: [addition],
    },
    {
      slug: "subtraction",
      title: "Subtraction",
      description: "Subtraction of whole numbers and checking differences.",
      concepts: [subtraction],
    },
    {
      slug: "multiplication",
      title: "Multiplication",
      description: "Multiplication of whole numbers in equal-group situations.",
      concepts: [multiplication],
    },
    {
      slug: "division",
      title: "Division",
      description:
        "Division of whole numbers and interpretation of remainders.",
      concepts: [division],
    },
    {
      slug: "fractions",
      title: "Fractions",
      description:
        "Equivalent fractions, comparison, addition and subtraction of fractions.",
      concepts: [fractions],
    },
    {
      slug: "decimals",
      title: "Decimals",
      description:
        "Decimal place value, comparison and decimal operations in money contexts.",
      concepts: [decimals],
    },
  ],
};
