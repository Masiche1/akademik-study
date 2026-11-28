import type { ConceptSeed, GradeExtras, QuestionSeed } from "../../types.ts";

const principle = (
  kind: QuestionSeed["markscheme"]["principles"][number]["kind"],
  title: string,
  statement: string,
): QuestionSeed["markscheme"]["principles"][number] => ({
  kind,
  title,
  statement,
});

const step = (
  working: string,
  reasoning: string,
  marks: string,
): QuestionSeed["markscheme"]["steps"][number] => ({
  working,
  reasoning,
  marks,
});

const question = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: QuestionSeed["markscheme"]["principles"],
  steps: QuestionSeed["markscheme"]["steps"],
  finalAnswer: string,
  examinerNotes: string[] = [],
): QuestionSeed => ({
  key,
  difficulty,
  marks,
  prompt,
  answer,
  markscheme: { principles, steps, finalAnswer, examinerNotes },
});

const placeValue = principle(
  "principle",
  "Place value",
  "Each digit's value depends on its place; zero holds an empty place so the other digits keep their correct values.",
);
const estimate = principle(
  "convention",
  "Rounding for an estimate",
  "Round each number to the place named, then calculate with the rounded numbers to get an estimate.",
);
const wholeOperation = principle(
  "law",
  "Place-value calculation",
  "Align digits in matching place-value columns and regroup when a column requires it.",
);
const multiplication = principle(
  "property",
  "Distributive property",
  "A factor can be multiplied by each place-value part of the other factor, then the partial products are added.",
);
const remainder = principle(
  "definition",
  "Division with remainder",
  "Dividend equals divisor multiplied by quotient plus remainder, and the remainder is smaller than the divisor.",
);
const fraction = principle(
  "definition",
  "Equal fraction parts",
  "The denominator names the number of equal parts and the numerator counts those parts.",
);
const decimalFraction = principle(
  "convention",
  "Tenths and hundredths",
  "One tenth is ten hundredths; a decimal digit in the tenths or hundredths place counts those equal parts of one whole.",
);

const concepts: ConceptSeed[] = [
  {
    slug: "reading-and-writing-numbers-in-words",
    title: "Reading and writing numbers in words",
    summary:
      "Read and write whole numbers up to 100,000 using place value and correct number names.",
    lesson: {
      objectives: [
        "Read whole numbers up to 100,000 aloud and in words",
        "Write number names from numerals and numerals from number names",
        "Use zero as a placeholder when a place has no value",
      ],
      explanation: [
        "Read a whole number from its greatest place value to its ones. For example, 47,206 has 4 ten-thousands, 7 thousands, 2 hundreds, no tens and 6 ones.",
        "When writing the number name, say the value of each non-zero group in order. The zero in 47,206 is not spoken as a value, but it is essential in the numeral because it holds the tens place.",
        "To change a number name back to a numeral, place each named value in its column and write zeroes for missing places. Check by expanding the numeral to make sure every part matches the words.",
      ],
      keyFacts: [
        {
          title: "Place-value groups",
          statement:
            "Read from ten-thousands to thousands, hundreds, tens and ones.",
        },
        {
          title: "Placeholder zero",
          statement:
            "A zero keeps an empty place in the correct position, for example forty thousand and six is 40,006.",
        },
      ],
      workedExample: {
        problem: "Write 63,408 in words.",
        steps: [
          "Separate the number into 63 thousand and 408.",
          "Read 63 as sixty-three and 408 as four hundred and eight.",
          "Join the groups: sixty-three thousand, four hundred and eight.",
        ],
        answer: "Sixty-three thousand, four hundred and eight",
      },
      commonMistakes: [
        "Leaving out a zero when a place is empty, such as writing 6,408 for sixty thousand and four hundred and eight",
        "Reading each digit separately instead of grouping by place value",
        "Adding an extra zero when converting words to numerals",
      ],
      realLifeLink:
        "Reading number names carefully helps learners understand school enrolment totals, market quantities and county reports.",
    },
    questions: [
      question(
        "g4xa-words-1",
        "foundation",
        1,
        "Which is the correct way to write 25,306 in words?",
        {
          type: "mcq",
          options: [
            "Twenty-five thousand, three hundred and six",
            "Two thousand, five hundred and thirty-six",
            "Twenty-five thousand, thirty-six",
            "Twenty-five thousand, three hundred and sixty",
          ],
          correctIndex: 0,
        },
        [placeValue],
        [
          step(
            "25,306 = 25 thousand + 306.",
            "The 2 and 5 are in the ten-thousands and thousands places; 306 is three hundreds and six ones.",
            "B1",
          ),
        ],
        "Twenty-five thousand, three hundred and six",
        [
          "The zero tens must be kept in the numeral even though no tens are spoken.",
        ],
      ),
      question(
        "g4xa-words-2",
        "standard",
        2,
        "Write ‘forty-two thousand, seven hundred and nine’ as a numeral.",
        { type: "numeric", value: 42709 },
        [placeValue],
        [
          step(
            "42,000 + 700 + 9",
            "The number name gives 42 thousands, 7 hundreds, no tens and 9 ones.",
            "M1",
          ),
          step("42,709", "A zero holds the empty tens place.", "A1"),
        ],
        "42,709",
      ),
      question(
        "g4xa-words-3",
        "standard",
        2,
        "Write 80,054 in words.",
        {
          type: "text",
          accepted: [
            "eighty thousand and fifty-four",
            "eighty thousand, fifty-four",
            "eighty thousand and fifty four",
          ],
        },
        [placeValue],
        [
          step(
            "80,054 = 80,000 + 50 + 4.",
            "The thousands group is eighty thousand; the remaining non-zero places are five tens and four ones.",
            "M1",
          ),
          step(
            "Eighty thousand and fifty-four.",
            "The zero hundreds place is not spoken, but the 0 in the numeral holds it.",
            "A1",
          ),
        ],
        "Eighty thousand and fifty-four",
      ),
      question(
        "g4xa-words-4",
        "advanced",
        3,
        "A school report says ‘ninety thousand, two hundred and six learners’. Write the numeral and explain why it contains two zeroes.",
        {
          type: "text",
          accepted: [
            "90,206; zero thousands and zero tens",
            "90206; zero thousands and zero tens",
            "90,206; the thousands and tens places are empty",
          ],
        },
        [placeValue],
        [
          step(
            "Place 90 thousand and 206: 90,206.",
            "The number name identifies 90,000 and 206.",
            "M1",
          ),
          step(
            "The thousands and tens places contain zero.",
            "No additional thousands or tens are named, so zeroes hold those positions.",
            "M1",
          ),
          step(
            "The numeral is 90,206.",
            "Keeping both zeroes preserves the stated values of the other digits.",
            "A1",
          ),
        ],
        "90,206; the zeroes hold the empty thousands and tens places",
      ),
    ],
  },
  {
    slug: "estimating-sums-by-rounding",
    title: "Estimating sums by rounding",
    summary:
      "Round addends to a named place value before adding to estimate a total and check reasonableness.",
    lesson: {
      objectives: [
        "Round addends to the nearest ten, hundred or thousand",
        "Estimate a sum using rounded numbers",
        "Use an estimate to judge whether an exact addition answer is reasonable",
      ],
      explanation: [
        "An estimate is a nearby answer that is quicker to find than an exact total. First choose the rounding place requested, then round each addend separately.",
        "Add the rounded amounts using simple place-value addition. If a question does not name a rounding place, select a sensible one that makes the calculation easy and state it.",
        "An estimate is a check, not the exact answer. The exact sum should be close to the estimate; a very different result often means a place-value or regrouping error.",
      ],
      keyFacts: [
        {
          title: "Estimate",
          statement:
            "Round first, then add: an estimate is close to the exact sum, not necessarily equal to it.",
        },
        {
          title: "Rounding",
          statement:
            "The digit immediately after the chosen place decides whether to round down or up.",
        },
      ],
      workedExample: {
        problem: "Estimate 3,681 + 2,247 to the nearest hundred.",
        steps: [
          "3,681 rounds to 3,700 because the tens digit is 8.",
          "2,247 rounds to 2,200 because the tens digit is 4.",
          "Add: 3,700 + 2,200 = 5,900.",
        ],
        answer: "About 5,900",
      },
      commonMistakes: [
        "Adding the exact values when asked for an estimate",
        "Rounding only one addend",
        "Rounding to a different place from the one named",
      ],
      realLifeLink:
        "A market seller can quickly estimate the total cost of several purchases before adding the exact prices.",
    },
    questions: [
      question(
        "g4xa-estadd-1",
        "foundation",
        1,
        "Estimate 347 + 218 by rounding each number to the nearest hundred.",
        { type: "mcq", options: ["500", "600", "565", "700"], correctIndex: 0 },
        [estimate],
        [
          step(
            "347 rounds to 300 and 218 rounds to 200; 300 + 200 = 500.",
            "Both hundreds digits are rounded using the tens digit; 347 rounds down and 218 rounds down.",
            "B1",
          ),
        ],
        "About 500",
        [
          "Option 600 may result from rounding 347 up incorrectly; 347 is nearer 300 than 400.",
        ],
      ),
      question(
        "g4xa-estadd-2",
        "standard",
        2,
        "Estimate 4,768 + 3,149 to the nearest thousand.",
        { type: "numeric", value: 8000 },
        [estimate],
        [
          step(
            "4,768 rounds to 5,000 and 3,149 rounds to 3,000.",
            "The hundreds digit decides rounding to the nearest thousand.",
            "M1",
          ),
          step(
            "5,000 + 3,000 = 8,000.",
            "Adding the rounded thousands gives the estimated sum.",
            "A1",
          ),
        ],
        "About 8,000",
      ),
      question(
        "g4xa-estadd-3",
        "standard",
        2,
        "A school collected 2,438 bottle tops on Monday and 1,576 on Tuesday. Estimate the total to the nearest hundred.",
        { type: "numeric", value: 4000, unit: "bottle tops" },
        [estimate],
        [
          step(
            "2,438 rounds to 2,400 and 1,576 rounds to 1,600.",
            "The tens digit rounds each amount to the nearest hundred.",
            "M1",
          ),
          step(
            "2,400 + 1,600 = 4,000 bottle tops.",
            "Add the two rounded collections to estimate the total.",
            "A1",
          ),
        ],
        "About 4,000 bottle tops",
      ),
      question(
        "g4xa-estadd-4",
        "advanced",
        3,
        "A farmer recorded 18,694 kg of maize from one shamba and 27,321 kg from another. Estimate their combined harvest to the nearest thousand, then say whether an exact total of 46,015 kg is reasonable.",
        {
          type: "text",
          accepted: [
            "46,000 kg; yes, 46,015 is close",
            "about 46,000 kg; yes",
            "46,000; yes, because it is 15 kg away",
          ],
        },
        [
          estimate,
          principle(
            "principle",
            "Reasonableness check",
            "An exact calculation is reasonable when it is close to a suitable estimate of the same quantities.",
          ),
        ],
        [
          step(
            "18,694 rounds to 19,000 and 27,321 rounds to 27,000.",
            "The hundreds digits determine rounding to the nearest thousand.",
            "M1",
          ),
          step(
            "Estimate: 19,000 + 27,000 = 46,000 kg.",
            "The rounded amounts give a quick expected total.",
            "M1",
          ),
          step(
            "46,015 is 15 kg above 46,000, so it is reasonable.",
            "A difference of 15 kg is small compared with a harvest of about 46,000 kg.",
            "A1",
          ),
        ],
        "Estimated harvest: 46,000 kg; 46,015 kg is reasonable",
      ),
    ],
  },
  {
    slug: "addition-word-problems-across-zeroes",
    title: "Addition word problems with regrouping",
    summary:
      "Choose addition to combine quantities and regroup correctly across empty place-value columns.",
    lesson: {
      objectives: [
        "Identify when a word problem asks for a combined total",
        "Add multi-digit whole numbers with regrouping",
        "Keep zero placeholders aligned in columns",
      ],
      explanation: [
        "Words such as altogether, total and combined often signal that separate quantities should be added. Read the full question and identify all amounts that belong in the total.",
        "Write the addends with matching place values in the same columns, including zeroes. Add from ones to the greatest place, regrouping ten of one place as one unit in the next place.",
        "When several columns are empty or a column sum creates a carry, the written zeroes help preserve alignment. Estimate first and check the final total is sensible for the story.",
      ],
      keyFacts: [
        {
          title: "Addition in context",
          statement:
            "A combined total is found by adding all quantities that are being joined.",
        },
        {
          title: "Regrouping",
          statement:
            "Ten units in one place are exchanged for one unit in the place to the left.",
        },
      ],
      workedExample: {
        problem:
          "A school received 6,785 books in Term 1 and 4,628 books in Term 2. How many books were received?",
        steps: [
          "Both deliveries are combined, so add: 6,785 + 4,628.",
          "Add by place: ones 5 + 8 = 13; tens 8 + 2 + 1 = 11; hundreds 7 + 6 + 1 = 14; thousands 6 + 4 + 1 = 11.",
          "The total is 11,413 books.",
        ],
        answer: "11,413 books",
      },
      commonMistakes: [
        "Adding only one of the listed quantities",
        "Forgetting a carried ten in the next column",
        "Moving digits out of alignment when one addend has zeroes",
      ],
      realLifeLink:
        "Schools and community groups add harvests, donations or attendance totals from different days and locations.",
    },
    questions: [
      question(
        "g4xa-addstory-1",
        "foundation",
        1,
        "A library received 1,235 storybooks and 2,146 textbooks. Which operation finds how many books it received altogether?",
        {
          type: "mcq",
          options: [
            "1,235 + 2,146",
            "2,146 - 1,235",
            "1,235 × 2,146",
            "2,146 ÷ 1,235",
          ],
          correctIndex: 0,
        },
        [
          principle(
            "principle",
            "Combined total",
            "When separate quantities are joined to find an altogether amount, add them.",
          ),
        ],
        [
          step(
            "Use addition: 1,235 + 2,146.",
            "The question asks for both deliveries combined, not a difference or equal groups.",
            "B1",
          ),
        ],
        "Add 1,235 and 2,146",
      ),
      question(
        "g4xa-addstory-2",
        "standard",
        2,
        "A school collected 8,675 litres of rainwater in March and 7,458 litres in April. How many litres did it collect altogether?",
        { type: "numeric", value: 16133, unit: "L" },
        [wholeOperation],
        [
          step(
            "8,675 + 7,458 = 16,133.",
            "Align matching places and regroup in the ones, tens and hundreds columns.",
            "M1",
          ),
          step(
            "16,133 L",
            "Adding the two monthly amounts gives the combined water collected.",
            "A1",
          ),
        ],
        "16,133 L",
      ),
      question(
        "g4xa-addstory-3",
        "standard",
        2,
        "A farmer harvested 25,708 kg of maize and 9,684 kg of beans. Find the combined mass.",
        { type: "numeric", value: 35392, unit: "kg" },
        [wholeOperation],
        [
          step(
            "25,708 + 9,684 = 35,392.",
            "Use zero as a placeholder in the tens place and regroup the column totals.",
            "M1",
          ),
          step(
            "35,392 kg",
            "The sum combines the two harvest amounts and keeps their mass unit.",
            "A1",
          ),
        ],
        "35,392 kg",
        [
          "Do not shift the 9,684 left; its ones digit must align with the ones in 25,708.",
        ],
      ),
      question(
        "g4xa-addstory-4",
        "advanced",
        3,
        "A county planted 17,895 trees in one ward, 26,708 in another and 8,496 in a third. Find the total number of trees planted.",
        { type: "numeric", value: 53099, unit: "trees" },
        [
          wholeOperation,
          principle(
            "principle",
            "Adding several quantities",
            "To find one total from three amounts, add every amount once.",
          ),
        ],
        [
          step(
            "17,895 + 26,708 = 44,603.",
            "Combine the first two ward counts using place-value addition.",
            "M1",
          ),
          step(
            "44,603 + 8,496 = 53,099.",
            "Add the third ward count to the running total, regrouping as required.",
            "M1",
          ),
          step(
            "53,099 trees",
            "The final sum includes all three wards and is labelled in trees.",
            "A1",
          ),
        ],
        "53,099 trees",
      ),
    ],
  },
  {
    slug: "estimating-differences-by-rounding",
    title: "Estimating differences by rounding",
    summary:
      "Round a minuend and subtrahend to estimate a difference and check an exact subtraction.",
    lesson: {
      objectives: [
        "Round numbers to the same named place value",
        "Estimate a difference by subtracting rounded numbers",
        "Use the estimate to check the size of an exact answer",
      ],
      explanation: [
        "To estimate a difference, round both amounts to the place requested. Keep the order of the subtraction: round the amount being taken from and the amount being taken away separately.",
        "Subtract the rounded numbers. In everyday contexts, the estimate tells about how much remains or about how far apart two quantities are, rather than giving an exact result.",
        "Compare the exact answer with the estimate. It should be close, although rounding can make it a little larger or smaller.",
      ],
      keyFacts: [
        {
          title: "Estimated difference",
          statement:
            "Round both numbers to the stated place, then subtract the rounded subtrahend from the rounded minuend.",
        },
        {
          title: "Order matters",
          statement:
            "The starting amount stays first; reversing the subtraction can change the answer.",
        },
      ],
      workedExample: {
        problem: "Estimate 7,842 - 3,276 to the nearest hundred.",
        steps: [
          "7,842 rounds to 7,800.",
          "3,276 rounds to 3,300.",
          "7,800 - 3,300 = 4,500.",
        ],
        answer: "About 4,500",
      },
      commonMistakes: [
        "Rounding one number up and the other to a different place",
        "Subtracting the larger rounded amount from the smaller one",
        "Treating an estimate as the exact answer",
      ],
      realLifeLink:
        "A school can estimate how many more learners attended a sports day than a music festival without first doing a detailed subtraction.",
    },
    questions: [
      question(
        "g4xa-estsub-1",
        "foundation",
        1,
        "Estimate 684 - 243 by rounding to the nearest hundred.",
        { type: "mcq", options: ["400", "500", "441", "600"], correctIndex: 1 },
        [estimate],
        [
          step(
            "684 rounds to 700 and 243 rounds to 200; 700 - 200 = 500.",
            "Both values are rounded to the nearest hundred before subtraction.",
            "B1",
          ),
        ],
        "About 500",
        [
          "The correct estimate is 500; 400 distracts from subtracting exact-looking hundreds inconsistently.",
        ],
      ),
      question(
        "g4xa-estsub-2",
        "standard",
        2,
        "Estimate 9,316 - 4,782 to the nearest thousand.",
        { type: "numeric", value: 4000 },
        [estimate],
        [
          step(
            "9,316 rounds to 9,000; 4,782 rounds to 5,000.",
            "The hundreds digits determine each nearest-thousand rounding.",
            "M1",
          ),
          step(
            "9,000 - 5,000 = 4,000.",
            "Subtracting the rounded amounts gives the estimate.",
            "A1",
          ),
        ],
        "About 4,000",
      ),
      question(
        "g4xa-estsub-3",
        "standard",
        2,
        "A matatu route is 6,785 m long. A roadworks team has repaired 2,248 m. Estimate how many metres remain, to the nearest hundred.",
        { type: "numeric", value: 4600, unit: "m" },
        [estimate],
        [
          step(
            "6,785 rounds to 6,800; 2,248 rounds to 2,200.",
            "The nearest hundred is decided by each tens digit.",
            "M1",
          ),
          step(
            "6,800 - 2,200 = 4,600 m.",
            "Subtract repaired length from the total route to estimate the remaining length.",
            "A1",
          ),
        ],
        "About 4,600 m",
      ),
      question(
        "g4xa-estsub-4",
        "advanced",
        3,
        "A county has a target of 42,650 seedlings and has planted 18,372. Estimate how many are still needed to the nearest thousand. Is an exact answer of 24,278 reasonable?",
        {
          type: "text",
          accepted: [
            "about 25,000; yes",
            "25,000 seedlings; yes",
            "approximately 25,000; 24,278 is close",
          ],
        },
        [
          estimate,
          principle(
            "principle",
            "Reasonableness check",
            "An exact difference should be close to the estimate made from the same two amounts.",
          ),
        ],
        [
          step(
            "42,650 rounds to 43,000 and 18,372 rounds to 18,000.",
            "The hundreds digits determine rounding to the nearest thousand.",
            "M1",
          ),
          step(
            "43,000 - 18,000 = 25,000.",
            "Subtracting the rounded values estimates how many seedlings remain.",
            "M1",
          ),
          step(
            "24,278 is reasonably close to 25,000.",
            "The exact answer is 722 below the estimate, which is plausible after rounding.",
            "A1",
          ),
        ],
        "About 25,000 seedlings; 24,278 is reasonable",
      ),
    ],
  },
  {
    slug: "subtraction-word-problems-across-zeroes",
    title: "Subtraction word problems across zeroes",
    summary:
      "Solve contextual subtraction problems by regrouping across empty place-value columns.",
    lesson: {
      objectives: [
        "Recognise subtraction situations involving what remains or how many more are needed",
        "Regroup from a non-zero place across one or more zeroes",
        "Check a difference by adding it to the amount subtracted",
      ],
      explanation: [
        "Subtraction is useful when an amount is used, removed or compared with a target. Identify the starting amount and the amount taken away before setting out the calculation.",
        "If a place has zero but a smaller digit must be subtracted there, exchange from the nearest place to the left that has a value. The exchanged value moves through the empty places, turning each zero into ten units of the place to its right.",
        "After subtracting, add the difference to the amount taken away. If the sum returns to the starting amount, the calculation is checked.",
      ],
      keyFacts: [
        {
          title: "Regroup across zeroes",
          statement:
            "Exchange one unit from the nearest non-zero place to the left, passing ten units through each empty place.",
        },
        {
          title: "Check",
          statement: "Difference + amount taken away = starting amount.",
        },
      ],
      workedExample: {
        problem:
          "A water tank held 30,000 L. The school used 12,846 L. How much remains?",
        steps: [
          "Subtract: 30,000 - 12,846.",
          "Regroup 30,000 as 2 ten-thousands, 9 thousands, 9 hundreds, 9 tens and 10 ones.",
          "30,000 - 12,846 = 17,154 L; check 17,154 + 12,846 = 30,000.",
        ],
        answer: "17,154 L",
      },
      commonMistakes: [
        "Taking the smaller digit away from the larger digit in every column regardless of position",
        "Forgetting that exchanged units reduce the place they came from",
        "Reversing the starting amount and the amount used",
      ],
      realLifeLink:
        "Water use, school supplies and harvested crops often require finding what remains after some has been used or distributed.",
    },
    questions: [
      question(
        "g4xa-substory-1",
        "foundation",
        1,
        "A school had 20,000 exercise books and distributed 6,435. Which calculation finds the number left?",
        {
          type: "mcq",
          options: [
            "20,000 - 6,435",
            "20,000 + 6,435",
            "6,435 - 20,000",
            "20,000 × 6,435",
          ],
          correctIndex: 0,
        },
        [
          principle(
            "principle",
            "Amount remaining",
            "Subtract the amount distributed from the starting amount to find what remains.",
          ),
        ],
        [
          step(
            "20,000 - 6,435",
            "The school starts with 20,000 and gives some away, so the remaining amount is found by subtraction.",
            "B1",
          ),
        ],
        "Subtract 6,435 from 20,000",
      ),
      question(
        "g4xa-substory-2",
        "standard",
        2,
        "A school had 40,000 litres of water. It used 17,586 litres. How many litres remain?",
        { type: "numeric", value: 22414, unit: "L" },
        [wholeOperation],
        [
          step(
            "Regroup 40,000 across the empty hundreds, tens and ones places, then subtract 17,586.",
            "Exchanging from the ten-thousands place supplies enough units for the lower columns.",
            "M1",
          ),
          step(
            "40,000 - 17,586 = 22,414 L.",
            "The amount used is subtracted from the starting water supply.",
            "A1",
          ),
        ],
        "22,414 L",
      ),
      question(
        "g4xa-substory-3",
        "standard",
        2,
        "A county planned to distribute 50,000 seedlings and has already distributed 28,735. How many seedlings are still to distribute?",
        { type: "numeric", value: 21265, unit: "seedlings" },
        [
          wholeOperation,
          principle(
            "principle",
            "Missing amount",
            "Amount still needed equals the target minus the amount already completed.",
          ),
        ],
        [
          step(
            "50,000 - 28,735 = 21,265.",
            "Subtract the completed distribution from the target, regrouping across zeroes.",
            "M1",
          ),
          step(
            "21,265 seedlings",
            "The difference is the number still required to meet the target.",
            "A1",
          ),
        ],
        "21,265 seedlings",
      ),
      question(
        "g4xa-substory-4",
        "advanced",
        3,
        "A cooperative stored 70,000 kg of maize and sold 36,849 kg. How many kilograms remain? Show a check.",
        {
          type: "text",
          accepted: [
            "33,151 kg; check 33,151 + 36,849 = 70,000",
            "33,151; 33,151 + 36,849 = 70,000",
            "33,151 kg; addition check gives 70,000",
          ],
        },
        [
          wholeOperation,
          principle(
            "law",
            "Subtraction check",
            "Add the difference to the amount subtracted; the result should equal the starting amount.",
          ),
        ],
        [
          step(
            "70,000 - 36,849 = 33,151.",
            "Regroup from the ten-thousands across zero places before subtracting each column.",
            "M1",
          ),
          step(
            "33,151 + 36,849 = 70,000.",
            "The inverse addition returns the original store total, confirming the difference.",
            "M1",
          ),
          step(
            "33,151 kg remain.",
            "The checked difference is reported with the mass unit.",
            "A1",
          ),
        ],
        "33,151 kg remain; check: 33,151 + 36,849 = 70,000",
      ),
    ],
  },
  {
    slug: "multiplying-two-digit-numbers",
    title: "Multiplying two-digit numbers",
    summary:
      "Multiply two two-digit whole numbers by partitioning one factor and adding partial products.",
    lesson: {
      objectives: [
        "Partition a two-digit factor into tens and ones",
        "Find partial products and add them to obtain a two-digit by two-digit product",
        "Check a product using an estimate or inverse operation",
      ],
      explanation: [
        "A two-digit number is made from tens and ones. To multiply, split one factor into those parts and multiply each part by the other factor.",
        "For example, 24 × 13 can be calculated as 24 × 10 and 24 × 3. The distributive property means these partial products together equal 24 groups of 13.",
        "Add the partial products carefully, keeping the tens product in the correct place. An estimate using rounded factors helps check that the product is the right size.",
      ],
      keyFacts: [
        {
          title: "Partition",
          statement: "$a \\times (b+c)=(a \\times b)+(a \\times c)$",
        },
        {
          title: "Estimate",
          statement:
            "Round the factors to nearby tens and multiply to judge the size of the exact product.",
        },
      ],
      workedExample: {
        problem: "Work out 32 × 14.",
        steps: [
          "Partition 14 as 10 + 4.",
          "32 × 10 = 320 and 32 × 4 = 128.",
          "320 + 128 = 448.",
        ],
        answer: "448",
      },
      commonMistakes: [
        "Forgetting to multiply by the tens part",
        "Adding the partial products in the wrong place-value columns",
        "Multiplying only the digits and not their place values",
      ],
      realLifeLink:
        "If 24 learners each receive 13 seedlings for a school garden, two-digit multiplication finds the total seedlings needed.",
    },
    questions: [
      question(
        "g4xa-mul22-1",
        "foundation",
        1,
        "What is 12 × 11?",
        {
          type: "mcq",
          options: ["23", "121", "132", "1,212"],
          correctIndex: 2,
        },
        [multiplication],
        [
          step(
            "12 × 11 = 12 × (10 + 1) = 120 + 12 = 132.",
            "Ten groups and one group of 12 make eleven groups of 12.",
            "B1",
          ),
        ],
        "132",
        ["121 is 11 × 11, not 12 × 11."],
      ),
      question(
        "g4xa-mul22-2",
        "standard",
        2,
        "Work out 23 × 14.",
        { type: "numeric", value: 322 },
        [multiplication],
        [
          step(
            "23 × 14 = 23 × 10 + 23 × 4 = 230 + 92.",
            "Partitioning 14 into tens and ones includes both parts of the factor.",
            "M1",
          ),
          step(
            "230 + 92 = 322.",
            "The partial products combine to give the full product.",
            "A1",
          ),
        ],
        "322",
      ),
      question(
        "g4xa-mul22-3",
        "standard",
        2,
        "A school buys 16 boxes of pencils. Each box has 25 pencils. How many pencils are there altogether?",
        { type: "numeric", value: 400, unit: "pencils" },
        [
          multiplication,
          principle(
            "definition",
            "Equal groups",
            "The total in equal groups is the number of groups multiplied by the number in each group.",
          ),
        ],
        [
          step(
            "16 × 25 = 16 × (20 + 5) = 320 + 80.",
            "Partition 25 into 20 and 5, and multiply both parts by the 16 boxes.",
            "M1",
          ),
          step(
            "320 + 80 = 400 pencils.",
            "Adding the partial products gives the total number of pencils.",
            "A1",
          ),
        ],
        "400 pencils",
      ),
      question(
        "g4xa-mul22-4",
        "advanced",
        3,
        "A farmer plants 28 rows of sukuma wiki with 36 seedlings in each row. How many seedlings are planted?",
        { type: "numeric", value: 1008, unit: "seedlings" },
        [multiplication],
        [
          step(
            "Estimate: 30 × 40 = 1,200.",
            "Rounding the factors gives a check that the product should be near one thousand.",
            "B1",
          ),
          step(
            "28 × 36 = 28 × (30 + 6) = 840 + 168.",
            "The distributive property separates tens and ones into manageable partial products.",
            "M1",
          ),
          step(
            "840 + 168 = 1,008 seedlings.",
            "The exact product is close to the estimate and states the total seedlings.",
            "A1",
          ),
        ],
        "1,008 seedlings",
      ),
    ],
  },
  {
    slug: "multiplication-word-problems-two-digit-factors",
    title: "Multiplication word problems with two-digit factors",
    summary:
      "Model equal-group and array situations with two-digit factors and explain the product in context.",
    lesson: {
      objectives: [
        "Recognise equal groups or rectangular arrays in a word problem",
        "Choose multiplication with two-digit factors",
        "Give the product with the correct unit and check its size",
      ],
      explanation: [
        "Look for equal groups: a repeated number in each group and a stated number of groups. These quantities are multiplied to find a total.",
        "For two-digit factors, use a partitioned or written multiplication method. The partial products represent the total from the tens and ones parts, so none of the groups is missed.",
        "Explain what the product counts and include its unit. A rounded estimate is a useful check, especially in a story involving money, learners or produce.",
      ],
      keyFacts: [
        {
          title: "Equal groups",
          statement: "Number of groups × amount in each group = total amount.",
        },
        {
          title: "Product unit",
          statement:
            "The answer describes the same kind of item counted in each group.",
        },
      ],
      workedExample: {
        problem:
          "A school trip has 24 matatus with 18 learners in each. How many learners travel?",
        steps: [
          "There are 24 equal groups of 18 learners, so calculate 24 × 18.",
          "24 × 18 = 24 × (10 + 8) = 240 + 192.",
          "240 + 192 = 432 learners.",
        ],
        answer: "432 learners",
      },
      commonMistakes: [
        "Adding the group size and number of groups",
        "Using the story numbers in reverse as a subtraction",
        "Leaving the unit out of the final answer",
      ],
      realLifeLink:
        "Organisers use multiplication to plan learners' seating, classroom supplies and transport for school trips.",
    },
    questions: [
      question(
        "g4xa-mulstory-1",
        "foundation",
        1,
        "There are 12 trays with 15 mandazi on each tray. Which calculation finds the total number of mandazi?",
        {
          type: "mcq",
          options: ["12 + 15", "15 - 12", "12 × 15", "15 ÷ 12"],
          correctIndex: 2,
        },
        [
          principle(
            "definition",
            "Equal groups",
            "For equal groups, multiply the number of groups by the number in each group.",
          ),
        ],
        [
          step(
            "12 × 15",
            "There are 12 equal trays, each holding 15 mandazi.",
            "B1",
          ),
        ],
        "12 × 15",
      ),
      question(
        "g4xa-mulstory-2",
        "standard",
        2,
        "A class has 18 desks, with 24 learners' exercise books placed on each desk for a project. How many books are there?",
        { type: "numeric", value: 432, unit: "books" },
        [multiplication],
        [
          step(
            "18 × 24 = 18 × (20 + 4) = 360 + 72.",
            "Each of 18 desks has 24 books, so multiply groups by books per group.",
            "M1",
          ),
          step(
            "360 + 72 = 432 books.",
            "The partial products combine to give the total number of books.",
            "A1",
          ),
        ],
        "432 books",
      ),
      question(
        "g4xa-mulstory-3",
        "standard",
        2,
        "A market cooperative packs 32 oranges into each crate. How many oranges are in 21 crates?",
        { type: "numeric", value: 672, unit: "oranges" },
        [multiplication],
        [
          step(
            "21 × 32 = 21 × (30 + 2) = 630 + 42.",
            "Partitioning 32 and multiplying by 21 accounts for every crate.",
            "M1",
          ),
          step(
            "630 + 42 = 672 oranges.",
            "The product counts all oranges in the 21 equal crates.",
            "A1",
          ),
        ],
        "672 oranges",
      ),
      question(
        "g4xa-mulstory-4",
        "advanced",
        3,
        "For a school trip, 26 matatus each carry 24 learners. The trip fee is KSh 35 per learner. How many learners travel, and what is the total fee?",
        {
          type: "text",
          accepted: [
            "624 learners; KSh 21,840",
            "624; KSh 21,840",
            "624 learners and 21840 shillings",
          ],
        },
        [
          multiplication,
          principle(
            "principle",
            "Total cost",
            "Equal fees are added by multiplying the fee per learner by the number of learners.",
          ),
        ],
        [
          step(
            "26 × 24 = 26 × (20 + 4) = 520 + 104 = 624 learners.",
            "Multiply the number of matatus by the learners each carries to find all travellers.",
            "M1",
          ),
          step(
            "624 × 35 = 624 × (30 + 5) = 18,720 + 3,120 = 21,840.",
            "Multiplying the number of learners by the fee per learner gives the total fee.",
            "M1",
          ),
          step(
            "624 learners; total fee KSh 21,840.",
            "Both requested totals are stated, with the fee in Kenyan shillings.",
            "A1",
          ),
        ],
        "624 learners travel; the total fee is KSh 21,840",
      ),
    ],
  },
  {
    slug: "interpreting-division-remainders-in-context",
    title: "Interpreting remainders in context",
    summary:
      "Decide what a remainder means in sharing and grouping situations, including when another group is required.",
    lesson: {
      objectives: [
        "Write a division result as quotient and remainder",
        "Explain whether items remain or require an extra group",
        "Check that the remainder is less than the divisor",
      ],
      explanation: [
        "A quotient tells how many complete equal groups can be made, and the remainder is the number left after those complete groups. The remainder must be smaller than the divisor.",
        "The story decides how to interpret the remainder. If exercise books are shared equally, leftover books remain. If learners need seats in vehicles, even one learner who does not fit means one more vehicle is required.",
        "Check a division with a remainder by multiplying divisor by quotient and adding the remainder. Then describe the result in words so it answers the question, not just the calculation.",
      ],
      keyFacts: [
        {
          title: "Division check",
          statement: "Dividend = divisor × quotient + remainder.",
        },
        {
          title: "Context decides",
          statement:
            "A leftover may stay unused, or it may require one more group when everyone must be accommodated.",
        },
      ],
      workedExample: {
        problem:
          "A teacher takes 74 learners in vehicles that each hold 8. How many vehicles are needed?",
        steps: [
          "74 ÷ 8 = 9 remainder 2, because 8 × 9 = 72 and 74 - 72 = 2.",
          "Nine vehicles carry 72 learners, leaving 2 learners.",
          "Those 2 learners need another vehicle, so 10 vehicles are required.",
        ],
        answer: "10 vehicles",
      },
      commonMistakes: [
        "Ignoring a remainder when everyone must be accommodated",
        "Always adding one to the quotient even when the remainder can simply be left over",
        "Giving a remainder equal to or larger than the divisor",
      ],
      realLifeLink:
        "When arranging transport, learners and staff must all have seats, so a partially filled final matatu still counts as a vehicle.",
    },
    questions: [
      question(
        "g4xa-rem-1",
        "foundation",
        1,
        "A basket has 29 mangoes. Each bag holds 6 mangoes. How many full bags can be filled, and how many mangoes remain?",
        {
          type: "mcq",
          options: [
            "4 bags, 5 remain",
            "5 bags, 1 remains",
            "6 bags, 5 remain",
            "5 bags, 6 remain",
          ],
          correctIndex: 0,
        },
        [remainder],
        [
          step(
            "6 × 4 = 24; 29 - 24 = 5.",
            "Four full bags use 24 mangoes and five remain; 6 × 5 would exceed 29.",
            "B1",
          ),
        ],
        "4 full bags; 5 mangoes remain",
        ["The remainder 5 is smaller than the capacity 6 of one bag."],
      ),
      question(
        "g4xa-rem-2",
        "standard",
        2,
        "A class has 53 learners. Each group for a game must have 8 learners. How many full groups can be made and how many learners are left?",
        {
          type: "text",
          accepted: [
            "6 groups; 5 learners left",
            "6 groups and 5 left",
            "6 remainder 5",
            "6 R 5",
          ],
        },
        [remainder],
        [
          step(
            "8 × 6 = 48.",
            "Six complete groups use 48 learners without exceeding the total.",
            "M1",
          ),
          step(
            "53 - 48 = 5; 53 = 8 × 6 + 5.",
            "Five learners remain and 5 is less than the divisor 8.",
            "A1",
          ),
        ],
        "6 full groups; 5 learners left",
      ),
      question(
        "g4xa-rem-3",
        "standard",
        2,
        "Ninety-seven learners are going on a trip. Each matatu holds 12 learners. How many matatus are needed so every learner has a seat?",
        { type: "numeric", value: 9, unit: "matatus" },
        [
          remainder,
          principle(
            "principle",
            "Accommodating everyone",
            "When a remainder represents people who still need a place, one additional group is needed.",
          ),
        ],
        [
          step(
            "97 ÷ 12 = 8 remainder 1, since 12 × 8 = 96.",
            "Eight full matatus carry 96 learners, with one learner still needing a seat.",
            "M1",
          ),
          step(
            "8 + 1 = 9 matatus.",
            "The one remaining learner requires an additional matatu.",
            "A1",
          ),
        ],
        "9 matatus",
      ),
      question(
        "g4xa-rem-4",
        "advanced",
        3,
        "A farmer packs 158 kg of tomatoes into crates that hold 15 kg each. How many full crates can be filled, how many kilograms remain, and what is the minimum number of crates needed to pack all the tomatoes?",
        {
          type: "text",
          accepted: [
            "10 full crates; 8 kg remain; 11 crates needed",
            "10 crates full, 8 kg left, so 11 crates",
            "158 = 15 × 10 + 8; 11 crates",
          ],
        },
        [
          remainder,
          principle(
            "principle",
            "Packing all items",
            "A non-zero remainder needs an extra container when all items must be packed.",
          ),
        ],
        [
          step(
            "15 × 10 = 150; 158 - 150 = 8.",
            "Ten full crates hold 150 kg, leaving 8 kg.",
            "M1",
          ),
          step(
            "158 = 15 × 10 + 8, and 8 < 15.",
            "The quotient and remainder satisfy the division relationship.",
            "M1",
          ),
          step(
            "The 8 kg needs one more crate, so 11 crates are needed.",
            "A partially filled final crate is still required to pack all the tomatoes.",
            "A1",
          ),
        ],
        "10 full crates, 8 kg remain; 11 crates are needed altogether",
      ),
    ],
  },
  {
    slug: "comparing-and-ordering-fractions",
    title: "Comparing and ordering fractions",
    summary:
      "Compare and order fractions with the same denominator by counting equal-sized parts.",
    lesson: {
      objectives: [
        "Compare like fractions using their numerators",
        "Use comparison symbols correctly",
        "Arrange like fractions from smallest to largest or largest to smallest",
      ],
      explanation: [
        "When fractions have the same denominator, the parts are the same size. The fraction with more parts, shown by a greater numerator, is larger.",
        "Compare the numerators and keep the common denominator. For example, five eighths is greater than three eighths because both count eighth-sized parts and five parts are more than three.",
        "To order several like fractions, arrange their numerators in the requested order. Fractions with unlike denominators need a different comparison method and are not the focus of this skill.",
      ],
      keyFacts: [
        {
          title: "Like-fraction comparison",
          statement:
            "For fractions with the same denominator, the greater numerator names the greater fraction.",
        },
        {
          title: "Ordering",
          statement:
            "Order like fractions by ordering their numerators while keeping the common denominator.",
        },
      ],
      workedExample: {
        problem:
          "Arrange $\\frac{2}{7}$, $\\frac{6}{7}$ and $\\frac{4}{7}$ from smallest to largest.",
        steps: [
          "The denominators are all 7, so the parts are sevenths.",
          "Order the numerators: 2 < 4 < 6.",
          "The fractions are $\\frac{2}{7}<\\frac{4}{7}<\\frac{6}{7}$.",
        ],
        answer: "$\\frac{2}{7}, \\frac{4}{7}, \\frac{6}{7}$",
      },
      commonMistakes: [
        "Comparing denominators when they are all equal",
        "Thinking a larger denominator always means a larger fraction",
        "Changing the denominator while ordering like fractions",
      ],
      realLifeLink:
        "Learners can compare equal-sized portions of chapati, fruit or a shared harvest to decide who has more.",
    },
    questions: [
      question(
        "g4xa-frorder-1",
        "foundation",
        1,
        "Which is greater: $\\frac{3}{8}$ or $\\frac{5}{8}$?",
        {
          type: "mcq",
          options: [
            "$\\frac{3}{8}$",
            "$\\frac{5}{8}$",
            "They are equal",
            "Cannot compare",
          ],
          correctIndex: 1,
        },
        [
          fraction,
          principle(
            "property",
            "Compare like fractions",
            "When denominators are equal, compare the number of equal-sized parts counted by the numerators.",
          ),
        ],
        [
          step(
            "5 > 3, so $\\frac{5}{8}>\\frac{3}{8}$.",
            "Both fractions count eighths; five eighth-sized parts are more than three.",
            "B1",
          ),
        ],
        "$\\frac{5}{8}$ is greater",
      ),
      question(
        "g4xa-frorder-2",
        "standard",
        2,
        "Write the correct symbol: $\\frac{4}{9}$ ___ $\\frac{7}{9}$.",
        { type: "text", accepted: ["<", "less than"] },
        [fraction],
        [
          step(
            "Compare numerators: 4 < 7.",
            "The denominators match, so both fractions have ninth-sized parts.",
            "M1",
          ),
          step(
            "$\\frac{4}{9}<\\frac{7}{9}$.",
            "Four ninths is less than seven ninths.",
            "A1",
          ),
        ],
        "$\\frac{4}{9}<\\frac{7}{9}$",
      ),
      question(
        "g4xa-frorder-3",
        "standard",
        2,
        "Arrange $\\frac{6}{10}$, $\\frac{2}{10}$ and $\\frac{8}{10}$ from smallest to largest.",
        {
          type: "text",
          accepted: [
            "2/10, 6/10, 8/10",
            "$\\frac{2}{10}, \\frac{6}{10}, \\frac{8}{10}$",
            "two tenths, six tenths, eight tenths",
          ],
        },
        [fraction],
        [
          step(
            "Order the numerators: 2 < 6 < 8.",
            "Each fraction has the same denominator, so ordering numerators orders the fractions.",
            "M1",
          ),
          step(
            "$\\frac{2}{10}<\\frac{6}{10}<\\frac{8}{10}$.",
            "The fractions are written in increasing order while keeping tenths.",
            "A1",
          ),
        ],
        "$\\frac{2}{10}, \\frac{6}{10}, \\frac{8}{10}$",
      ),
      question(
        "g4xa-frorder-4",
        "advanced",
        3,
        "Amina ate $\\frac{3}{12}$ of a cake, Wanjiku ate $\\frac{7}{12}$ and Kamau ate $\\frac{5}{12}$. Who ate the most, and how much more did that learner eat than Amina?",
        {
          type: "text",
          accepted: [
            "Wanjiku; 4/12 more",
            "Wanjiku; four twelfths more",
            "Wanjiku ate 4/12 more than Amina",
          ],
        },
        [
          fraction,
          principle(
            "law",
            "Difference of like fractions",
            "Subtract the numerators and keep the common denominator to find a difference between like fractions.",
          ),
        ],
        [
          step(
            "7 > 5 > 3, so Wanjiku ate the most.",
            "The denominators are all 12, so compare the numerators.",
            "M1",
          ),
          step(
            "$\\frac{7}{12}-\\frac{3}{12}=\\frac{4}{12}$.",
            "Subtract the same-sized twelfths to find how much more Wanjiku ate than Amina.",
            "M1",
          ),
          step(
            "Wanjiku ate $\\frac{4}{12}$ more than Amina.",
            "The learner and the difference are both stated.",
            "A1",
          ),
        ],
        "Wanjiku ate the most, by $\\frac{4}{12}$ of the cake",
        [
          "The difference is four twelfths; simplifying to one third is also correct.",
        ],
      ),
    ],
  },
  {
    slug: "fractions-on-a-number-line",
    title: "Fractions on a number line",
    summary:
      "Locate and order simple fractions on a number line by dividing each whole into equal parts.",
    lesson: {
      objectives: [
        "Divide the interval from zero to one into equal parts",
        "Mark a fraction at the correct number of parts from zero",
        "Use number-line positions to compare simple fractions with like denominators",
      ],
      explanation: [
        "A number line shows that fractions are numbers with positions between whole numbers. The interval from 0 to 1 represents one whole.",
        "The denominator tells how many equal steps to make from 0 to 1. The numerator tells how many of those steps to move from 0 to locate the fraction.",
        "Fractions farther to the right are greater. For fractions with the same denominator, each step has the same size, so counting the steps makes their order clear.",
      ],
      keyFacts: [
        {
          title: "Denominator",
          statement:
            "The denominator divides each whole interval into that many equal steps.",
        },
        {
          title: "Numerator",
          statement:
            "The numerator counts the equal steps from zero to the fraction's position.",
        },
      ],
      workedExample: {
        problem: "Where is $\\frac{3}{5}$ between 0 and 1?",
        steps: [
          "Divide the interval from 0 to 1 into 5 equal steps.",
          "Count 3 steps from 0.",
          "The third mark is $\\frac{3}{5}$.",
        ],
        answer: "$\\frac{3}{5}$",
      },
      commonMistakes: [
        "Making unequal spaces between fraction marks",
        "Using the numerator as the number of equal divisions",
        "Starting to count the first mark as zero rather than as one step from zero",
      ],
      realLifeLink:
        "A number line helps learners see fractions as measurements, such as how far a runner has travelled along a one-kilometre route.",
    },
    questions: [
      question(
        "g4xa-frline-1",
        "foundation",
        1,
        "The space from 0 to 1 is divided into 4 equal parts. Which fraction is at the third mark after 0?",
        {
          type: "mcq",
          options: [
            "$\\frac{1}{4}$",
            "$\\frac{3}{4}$",
            "$\\frac{4}{3}$",
            "$\\frac{3}{1}$",
          ],
          correctIndex: 1,
        },
        [fraction],
        [
          step(
            "Each of 4 equal steps is one quarter; the third mark is $\\frac{3}{4}$.",
            "The denominator counts all equal parts and the numerator counts steps from zero.",
            "B1",
          ),
        ],
        "$\\frac{3}{4}$",
      ),
      question(
        "g4xa-frline-2",
        "standard",
        2,
        "A number line from 0 to 1 is divided into 6 equal parts. What fraction is at the fifth mark?",
        { type: "text", accepted: ["5/6", "$\\frac{5}{6}$", "five sixths"] },
        [fraction],
        [
          step(
            "There are 6 equal parts, so each step is a sixth.",
            "The denominator is the number of equal divisions in the whole interval.",
            "M1",
          ),
          step(
            "The fifth mark is $\\frac{5}{6}$.",
            "Five steps from zero identify the numerator as 5.",
            "A1",
          ),
        ],
        "$\\frac{5}{6}$",
      ),
      question(
        "g4xa-frline-3",
        "standard",
        2,
        "On a number line from 0 to 1 divided into 8 equal parts, which is farther to the right: $\\frac{3}{8}$ or $\\frac{6}{8}$?",
        { type: "text", accepted: ["6/8", "$\\frac{6}{8}$", "six eighths"] },
        [
          fraction,
          principle(
            "property",
            "Number-line order",
            "A number farther right on a number line has a greater value.",
          ),
        ],
        [
          step(
            "$\\frac{3}{8}$ is at the third step and $\\frac{6}{8}$ at the sixth.",
            "Each step is one eighth, counted from zero.",
            "M1",
          ),
          step(
            "$\\frac{6}{8}$ is farther right.",
            "The sixth step comes after the third step on the line.",
            "A1",
          ),
        ],
        "$\\frac{6}{8}$ is farther to the right",
      ),
      question(
        "g4xa-frline-4",
        "advanced",
        3,
        "A learner marks $\\frac{2}{5}$ and $\\frac{4}{5}$ on a line from 0 to 1. How many equal intervals lie between the marks, and what is the distance between them as a fraction of the whole?",
        {
          type: "text",
          accepted: [
            "2 intervals; 2/5",
            "two intervals; two fifths",
            "2 equal intervals, or 2/5",
          ],
        },
        [
          fraction,
          principle(
            "principle",
            "Distance between like fractions",
            "With the same denominator, the difference is found by subtracting the numerators and keeping the denominator.",
          ),
        ],
        [
          step(
            "$4 - 2 = 2$ equal intervals.",
            "The numerator difference counts steps from the second mark back to the first.",
            "M1",
          ),
          step(
            "Each interval is $\\frac{1}{5}$, so the distance is $\\frac{2}{5}$.",
            "Two fifth-sized steps make two fifths of the whole interval.",
            "M1",
          ),
          step(
            "There are 2 intervals; the distance is $\\frac{2}{5}$.",
            "Both the step count and fraction distance answer the question.",
            "A1",
          ),
        ],
        "2 equal intervals, or $\\frac{2}{5}$ of the whole",
      ),
    ],
  },
  {
    slug: "tenths-and-hundredths-as-fractions",
    title: "Tenths and hundredths as fractions",
    summary:
      "Write decimal tenths and hundredths as fractions and rename equivalent tenths and hundredths.",
    lesson: {
      objectives: [
        "Read tenths and hundredths from decimal place value",
        "Write a decimal with one or two decimal places as a fraction over 10 or 100",
        "Recognise equivalent tenths and hundredths",
      ],
      explanation: [
        "The first digit after a decimal point counts tenths. The second digit counts hundredths. This means 0.4 is four tenths, while 0.04 is four hundredths; the zero changes the place and therefore the value.",
        "Write tenths with denominator 10 and hundredths with denominator 100. For 0.36, the digits show 36 hundredths, so it is $\\frac{36}{100}$.",
        "Tenths can also be renamed as hundredths because each tenth contains ten hundredths. For example, $\\frac{3}{10}=\\frac{30}{100}$, matching the equal decimal values 0.3 and 0.30.",
      ],
      keyFacts: [
        {
          title: "Tenths",
          statement: "$0.1=\\frac{1}{10}$; the first decimal place is tenths.",
        },
        {
          title: "Hundredths",
          statement:
            "$0.01=\\frac{1}{100}$; the second decimal place is hundredths.",
        },
        {
          title: "Equivalent forms",
          statement:
            "$\\frac{a}{10}=\\frac{10a}{100}$ for tenths written as hundredths.",
        },
      ],
      workedExample: {
        problem: "Write 0.7 as a fraction with denominator 100.",
        steps: [
          "0.7 is seven tenths: $\\frac{7}{10}$.",
          "Multiply numerator and denominator by 10: $\\frac{7}{10}=\\frac{70}{100}$.",
          "So 0.7 is 70 hundredths.",
        ],
        answer: "$\\frac{70}{100}$",
      },
      commonMistakes: [
        "Writing 0.04 as four tenths instead of four hundredths",
        "Using the decimal digits as a numerator with the wrong denominator",
        "Changing the numerator without making an equivalent fraction",
      ],
      realLifeLink:
        "Fractions and decimals describe the same parts in measurements, such as 0.25 m being twenty-five hundredths of a metre.",
    },
    questions: [
      question(
        "g4xa-decfrac-1",
        "foundation",
        1,
        "What fraction is equal to 0.6?",
        {
          type: "mcq",
          options: [
            "$\\frac{6}{10}$",
            "$\\frac{6}{100}$",
            "$\\frac{60}{10}$",
            "$\\frac{1}{6}$",
          ],
          correctIndex: 0,
        },
        [decimalFraction],
        [
          step(
            "0.6 is 6 tenths, or $\\frac{6}{10}$.",
            "The first digit after the decimal point counts tenths.",
            "B1",
          ),
        ],
        "$\\frac{6}{10}$",
      ),
      question(
        "g4xa-decfrac-2",
        "standard",
        2,
        "Write 0.34 as a fraction with denominator 100.",
        {
          type: "text",
          accepted: ["34/100", "$\\frac{34}{100}$", "thirty-four hundredths"],
        },
        [decimalFraction],
        [
          step(
            "The digits 3 and 4 show 34 hundredths.",
            "The second decimal place is hundredths, so the denominator is 100.",
            "M1",
          ),
          step(
            "$0.34=\\frac{34}{100}$.",
            "Thirty-four hundredths is the fraction with numerator 34 and denominator 100.",
            "A1",
          ),
        ],
        "$\\frac{34}{100}$",
      ),
      question(
        "g4xa-decfrac-3",
        "standard",
        2,
        "Write $\\frac{8}{10}$ as a fraction with denominator 100.",
        {
          type: "text",
          accepted: ["80/100", "$\\frac{80}{100}$", "eighty hundredths"],
        },
        [
          decimalFraction,
          principle(
            "property",
            "Equivalent fractions",
            "Multiply both numerator and denominator by the same number to preserve a fraction's value.",
          ),
        ],
        [
          step(
            "Multiply the denominator 10 by 10 to get 100.",
            "The requested denominator is ten times the original denominator.",
            "M1",
          ),
          step(
            "Multiply the numerator too: $\\frac{8}{10}=\\frac{80}{100}$.",
            "Scaling both terms equally makes an equivalent fraction.",
            "A1",
          ),
        ],
        "$\\frac{80}{100}$",
      ),
      question(
        "g4xa-decfrac-4",
        "advanced",
        3,
        "Amina says 0.5 and $\\frac{45}{100}$ are equal because both are less than one half. Is she correct? Write both amounts as hundredths and compare them.",
        {
          type: "text",
          accepted: [
            "No; 0.5 = 50/100 and 50/100 > 45/100",
            "No, 0.50 is greater than 0.45",
            "No; 0.5 = 50/100 > 45/100",
          ],
        },
        [
          decimalFraction,
          principle(
            "property",
            "Compare like fractions",
            "With a common denominator, compare the numerators to compare the fractions.",
          ),
        ],
        [
          step(
            "0.5 = $\\frac{5}{10}=\\frac{50}{100}$.",
            "Five tenths is equivalent to fifty hundredths.",
            "M1",
          ),
          step(
            "$50 > 45$, so $\\frac{50}{100}>\\frac{45}{100}$.",
            "Both fractions have denominator 100, so compare their numerators.",
            "M1",
          ),
          step(
            "Amina is not correct; 0.5 is greater than $\\frac{45}{100}$.",
            "The comparison contradicts her claim of equality.",
            "A1",
          ),
        ],
        "No. $0.5=\\frac{50}{100}$, which is greater than $\\frac{45}{100}$",
      ),
    ],
  },
];

export const extras: GradeExtras = {
  numbers: {
    concepts: {
      "whole-numbers": [concepts[0]!],
      addition: [concepts[1]!, concepts[2]!],
      subtraction: [concepts[3]!, concepts[4]!],
      multiplication: [concepts[5]!, concepts[6]!],
      division: [concepts[7]!],
      fractions: [concepts[8]!, concepts[9]!],
      decimals: [concepts[10]!],
    },
  },
};
