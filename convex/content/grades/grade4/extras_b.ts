import type { ConceptSeed, GradeExtras, QuestionSeed } from "../../types.ts";
import { extras as geometryAndDataExtras } from "./extras_b_part2.ts";

type Principle = QuestionSeed["markscheme"]["principles"][number];
type Step = QuestionSeed["markscheme"]["steps"][number];

const principle = (
  kind: Principle["kind"],
  title: string,
  statement: string,
): Principle => ({ kind, title, statement });
const question = (
  key: string,
  difficulty: QuestionSeed["difficulty"],
  marks: number,
  prompt: string,
  answer: QuestionSeed["answer"],
  principles: Principle[],
  steps: Step[],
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

const perimeter: ConceptSeed = {
  slug: "perimeter-of-rectangles-and-squares",
  title: "Perimeter of rectangles and squares",
  summary:
    "Find the distance around rectangles and squares by adding all side lengths or using equal-side relationships.",
  lesson: {
    objectives: [
      "Explain perimeter as the total distance around a closed shape",
      "Find the perimeter of rectangles and squares",
      "Use equal opposite sides to calculate efficiently",
    ],
    explanation: [
      "Perimeter is the length of the complete boundary of a flat shape. To find it, add the lengths of every side once. This measures how much fencing, edging or ribbon is needed to go all the way around.",
      "A rectangle has two equal lengths and two equal widths. So its perimeter is length + width + length + width, or twice the sum of its length and width. A square has four equal sides, so its perimeter is four times one side.",
      "All side lengths must use the same unit before they are added. Perimeter is a length, so an answer is written in cm, m or another length unit, not in square units.",
    ],
    keyFacts: [
      {
        title: "Rectangle",
        statement: "$P=2\\times(\\text{length}+\\text{width})$",
      },
      { title: "Square", statement: "$P=4\\times\\text{side length}$" },
      {
        title: "Perimeter unit",
        statement: "Perimeter uses ordinary length units such as cm or m.",
      },
    ],
    workedExample: {
      problem:
        "A rectangular garden is 9 m long and 4 m wide. Find its perimeter.",
      steps: [
        "Add the different side lengths: $9+4=13$ m.",
        "A rectangle has two lengths and two widths, so double the sum: $2\\times13=26$ m.",
        "Perimeter is a boundary length, so use metres.",
      ],
      answer: "26 m",
    },
    commonMistakes: [
      "Finding area by multiplying instead of perimeter by adding boundary lengths",
      "Adding only the length and width once",
      "Writing the answer in square units",
    ],
    realLifeLink:
      "A family can calculate the perimeter of a rectangular shamba bed to estimate the fencing needed around it.",
  },
  questions: [
    question(
      "g4xb-length-perimeter-1",
      "foundation",
      1,
      "A rectangle is 6 cm long and 3 cm wide. What is its perimeter?",
      {
        type: "mcq",
        options: ["9 cm", "18 cm", "18 cm²", "36 cm"],
        correctIndex: 1,
      },
      [
        principle(
          "definition",
          "Perimeter",
          "Perimeter is the total length of all sides around a shape.",
        ),
        principle(
          "property",
          "Rectangle sides",
          "Opposite sides of a rectangle are equal in length.",
        ),
      ],
      [
        {
          working: "$6+3+6+3=18$ cm.",
          reasoning:
            "The four boundary sides are 6 cm, 3 cm, 6 cm and 3 cm; adding them gives the perimeter.",
          marks: "B1",
        },
      ],
      "18 cm",
      ["9 cm adds just one length and one width; 18 cm² is an area unit."],
    ),
    question(
      "g4xb-length-perimeter-2",
      "standard",
      2,
      "A square paving tile has sides of 7 cm. Find its perimeter.",
      { type: "numeric", value: 28, unit: "cm" },
      [
        principle(
          "formula",
          "Square perimeter",
          "A square has four equal sides, so its perimeter is four times one side length.",
        ),
      ],
      [
        {
          working: "$4\\times7=28$ cm.",
          reasoning: "There are four equal boundary sides, each 7 cm long.",
          marks: "M1",
        },
        {
          working: "Perimeter $=28$ cm.",
          reasoning: "The total boundary length is stated in centimetres.",
          marks: "A1",
        },
      ],
      "28 cm",
    ),
    question(
      "g4xb-length-perimeter-3",
      "standard",
      2,
      "A rectangular flower bed is 3 m 40 cm long and 2 m 10 cm wide. Find its perimeter in metres.",
      { type: "numeric", value: 11, unit: "m" },
      [
        principle(
          "convention",
          "Common units",
          "Convert lengths to the same unit before adding; $100\\text{ cm}=1\\text{ m}$.",
        ),
        principle(
          "property",
          "Rectangle sides",
          "The two lengths and two widths form the full rectangular boundary.",
        ),
      ],
      [
        {
          working:
            "$3\\text{ m }40\\text{ cm}=3.4\\text{ m}$ and $2\\text{ m }10\\text{ cm}=2.1\\text{ m}$.",
          reasoning:
            "Changing both measurements to metres makes their addition valid.",
          marks: "M1",
        },
        {
          working: "$3.4+2.1+3.4+2.1=11$ m.",
          reasoning:
            "Add each of the two lengths and each of the two widths once.",
          marks: "A1",
        },
      ],
      "11 m",
      [
        "Do not add metres to centimetres until they have been converted to one unit.",
      ],
    ),
    question(
      "g4xb-length-perimeter-4",
      "advanced",
      3,
      "A rectangular school noticeboard has a perimeter of 30 cm and a length of 9 cm. What is its width?",
      { type: "numeric", value: 6, unit: "cm" },
      [
        principle(
          "formula",
          "Rectangle perimeter",
          "$P=2\\times(\\text{length}+\\text{width})$ because a rectangle has two equal lengths and two equal widths.",
        ),
      ],
      [
        {
          working: "$30\\div2=15$ cm.",
          reasoning:
            "The perimeter is twice the sum of one length and one width.",
          marks: "M1",
        },
        {
          working: "$15-9=6$ cm.",
          reasoning:
            "Subtract the known length from the half-perimeter to find the width.",
          marks: "M1",
        },
        {
          working: "The width is 6 cm.",
          reasoning:
            "The result is a side length and gives $2\\times(9+6)=30$ cm when checked.",
          marks: "A1",
        },
      ],
      "6 cm",
      [
        "Dividing the perimeter by two gives length plus width, not the width alone.",
      ],
    ),
  ],
};

const compareArea: ConceptSeed = {
  slug: "comparing-areas-with-square-units",
  title: "Comparing areas with square units",
  summary:
    "Compare the surface covered by shapes by counting equal square units, including shapes with different outlines.",
  lesson: {
    objectives: [
      "Count square units in each shape using a stated grid or row counts",
      "Compare two areas measured in the same unit",
      "Explain why outline or orientation alone does not decide which area is larger",
    ],
    explanation: [
      "Area measures the surface inside a shape. To compare two shapes fairly, cover or describe both using equal-sized square units. Count each complete unit once and do not leave gaps or count a square twice.",
      "The shape with more equal squares has the greater area. Two outlines can look quite different but have equal areas if each covers the same number of square units. Turning or rearranging a shape does not change how many square units cover it.",
      "When areas are given in different units, convert them first. When they use the same unit, compare the counts directly or subtract to find how many square units greater one is.",
    ],
    keyFacts: [
      {
        title: "Square-unit count",
        statement:
          "The number of equal unit squares covering a shape is its area in square units.",
      },
      {
        title: "Comparison",
        statement:
          "For areas in the same unit, the larger count represents the greater area.",
      },
      {
        title: "Same area",
        statement:
          "Different outlines can have equal areas when they contain the same number of equal squares.",
      },
    ],
    workedExample: {
      problem:
        "A tile pattern A covers 4 rows of 3 square tiles. Pattern B covers 2 rows of 6 square tiles. Which has the greater area?",
      steps: [
        "Pattern A covers $4\\times3=12$ tiles.",
        "Pattern B covers $2\\times6=12$ tiles.",
        "Both have 12 equal square tiles, so their areas are equal.",
      ],
      answer: "The patterns have equal area: 12 square tiles each.",
    },
    commonMistakes: [
      "Choosing the shape with the longer outline without counting its covered squares",
      "Counting a partial row as a full row",
      "Comparing numbers without checking that the square units are the same size",
    ],
    realLifeLink:
      "Learners can compare the area of two classroom display spaces by counting equal paper squares that cover each one.",
  },
  questions: [
    question(
      "g4xb-area-compare-1",
      "foundation",
      1,
      "Pattern A covers 3 rows of 4 equal square tiles. Pattern B covers 2 rows of 6 equal square tiles. Which statement is correct?",
      {
        type: "mcq",
        options: [
          "A has a greater area",
          "B has a greater area",
          "They have equal areas",
          "There is not enough information because their outlines differ",
        ],
        correctIndex: 2,
      },
      [
        principle(
          "principle",
          "Area by square units",
          "Equal areas are covered by the same number of equal-sized square units.",
        ),
      ],
      [
        {
          working: "A: $3\\times4=12$ tiles; B: $2\\times6=12$ tiles.",
          reasoning:
            "Multiplying rows by tiles in each row counts all square units in each pattern.",
          marks: "B1",
        },
      ],
      "They have equal areas: 12 square tiles each.",
      ["Different outlines do not prove different areas."],
    ),
    question(
      "g4xb-area-compare-2",
      "standard",
      2,
      "A mosaic covers 5 squares in its first row, 4 in its second row and 2 in its third row. What is its area in square units?",
      { type: "numeric", value: 11, unit: "square units" },
      [
        principle(
          "principle",
          "Counting covered squares",
          "Count each equal square unit in every row once to find area.",
        ),
      ],
      [
        {
          working: "$5+4+2=11$.",
          reasoning:
            "Adding the squares in the three rows counts all squares in the mosaic.",
          marks: "M1",
        },
        {
          working: "Area $=11$ square units.",
          reasoning:
            "Area is labelled in square units because the covered pieces are squares.",
          marks: "A1",
        },
      ],
      "11 square units",
    ),
    question(
      "g4xb-area-compare-3",
      "standard",
      2,
      "A square-grid diagram is described by its counts: a woven mat covers 14 square centimetres and a noticeboard panel covers 11 square centimetres. How much greater is the mat's area?",
      { type: "numeric", value: 3, unit: "cm²" },
      [
        principle(
          "principle",
          "Difference in area",
          "Subtract the smaller area from the larger when both use the same square unit.",
        ),
      ],
      [
        {
          working: "$14-11=3$ cm².",
          reasoning:
            "Both areas are measured in square centimetres, so their counts can be compared directly.",
          marks: "M1",
        },
        {
          working: "The mat's area is 3 cm² greater.",
          reasoning:
            "The difference is expressed in the same area unit as the given measurements.",
          marks: "A1",
        },
      ],
      "3 cm² greater",
    ),
    question(
      "g4xb-area-compare-4",
      "advanced",
      3,
      "Shape A covers three rows of 4 unit squares. Shape B covers three rows of 5 unit squares. State which shape has the greater area and by how many unit squares.",
      {
        type: "text",
        accepted: [
          "Shape B; 3 square units",
          "B has 3 more square units",
          "A is 12 and B is 15, so B is greater by 3",
        ],
      },
      [
        principle(
          "principle",
          "Compare square-unit areas",
          "Count equal square units in each shape, then subtract the smaller count from the larger.",
        ),
      ],
      [
        {
          working: "A: $3\\times4=12$; B: $3\\times5=15$ square units.",
          reasoning:
            "Rows times squares in each row gives the area of each shape.",
          marks: "M1",
        },
        {
          working: "$15-12=3$ square units.",
          reasoning:
            "Subtracting the smaller area from the greater gives the difference.",
          marks: "M1",
        },
        {
          working: "Shape B is greater by 3 square units.",
          reasoning: "B covers more equal unit squares than A.",
          marks: "A1",
        },
      ],
      "Shape B has the greater area by 3 square units.",
    ),
  ],
};

const estimateCapacity: ConceptSeed = {
  slug: "estimating-capacity-with-benchmarks",
  title: "Estimating capacity with benchmarks",
  summary:
    "Use familiar litre and millilitre quantities as benchmarks to make sensible estimates of container capacity.",
  lesson: {
    objectives: [
      "Use a familiar 1 L container as a capacity benchmark",
      "Estimate whether a container holds less or more than a benchmark",
      "Check estimates by comparing with known container quantities",
    ],
    explanation: [
      "Capacity is the greatest amount of liquid a container can hold. An estimate is a sensible close amount, not an exact measurement. A known 1 L bottle is a useful reference for visualising other containers.",
      "Compare a container with the benchmark: a small cup holds much less than 1 L, while a household bucket or large jerrycan holds several litres. For small amounts, a 500 mL bottle is half of a litre because $1\\text{ L}=1,000\\text{ mL}$.",
      "To estimate a group of containers, use the benchmark repeatedly. For example, four 1 L bottles hold about four litres altogether. Keep the units consistent and check that the answer is reasonable for the size of the container.",
    ],
    keyFacts: [
      { title: "Litre benchmark", statement: "$1\\text{ L}=1,000\\text{ mL}$" },
      {
        title: "Half a litre",
        statement: "$500\\text{ mL}=\\frac{1}{2}\\text{ L}$",
      },
      {
        title: "Repeated benchmark",
        statement:
          "Several 1 L containers hold the same number of litres as the number of containers.",
      },
    ],
    workedExample: {
      problem:
        "A dispenser contains the same amount as five full 1 L bottles. Estimate its capacity.",
      steps: [
        "Use one bottle as the 1 L benchmark.",
        "Five bottles hold $5\\times1=5$ L.",
        "The dispenser capacity is about 5 L.",
      ],
      answer: "About 5 L",
    },
    commonMistakes: [
      "Treating an estimate as an exact measured value",
      "Confusing 500 mL with 5 L",
      "Using a small cup as a benchmark for a large tank without repeated comparisons",
    ],
    realLifeLink:
      "A learner can estimate how much water a school container holds by comparing it with familiar 1 L bottles.",
  },
  questions: [
    question(
      "g4xb-capacity-benchmark-1",
      "foundation",
      1,
      "A household bucket is described as holding about five times as much as a 1 L bottle. Which is the most sensible estimate for its capacity?",
      {
        type: "mcq",
        options: ["5 mL", "500 mL", "5 L", "500 L"],
        correctIndex: 2,
      },
      [
        principle(
          "principle",
          "Using a benchmark",
          "If a container holds about five 1 L bottlefuls, its capacity is about 5 L.",
        ),
      ],
      [
        {
          working: "$5\\times1\\text{ L}=5\\text{ L}$.",
          reasoning:
            "Each bottle is the 1 L benchmark, and the bucket holds about five of them.",
          marks: "B1",
        },
      ],
      "About 5 L",
      [
        "5 mL and 500 mL are far below five litres; 500 L is far too large for the described bucket.",
      ],
    ),
    question(
      "g4xb-capacity-benchmark-2",
      "standard",
      2,
      "A school water station holds the same amount as four full 1 L bottles. Estimate its capacity in litres.",
      { type: "numeric", value: 4, unit: "L" },
      [
        principle(
          "principle",
          "Repeated capacity benchmark",
          "The total capacity of equal containers is the number of containers multiplied by the capacity of one container.",
        ),
      ],
      [
        {
          working: "$4\\times1=4$ L.",
          reasoning:
            "There are four bottlefuls, each with a capacity of one litre.",
          marks: "M1",
        },
        {
          working: "About 4 L.",
          reasoning: "The stated comparison gives an estimate in litres.",
          marks: "A1",
        },
      ],
      "About 4 L",
    ),
    question(
      "g4xb-capacity-benchmark-3",
      "standard",
      2,
      "A 2 L jug is filled using cups that each hold 500 mL. How many full cups are needed?",
      { type: "numeric", value: 4, unit: "cups" },
      [
        principle(
          "law",
          "Litre and millilitre relationship",
          "$1\\text{ L}=1,000\\text{ mL}$; compare capacities in the same unit.",
        ),
      ],
      [
        {
          working: "$2\\text{ L}=2,000\\text{ mL}$.",
          reasoning:
            "Convert the jug capacity to millilitres to match the cup capacity.",
          marks: "M1",
        },
        {
          working: "$2,000\\div500=4$ cups.",
          reasoning: "Four 500 mL cups make 2,000 mL altogether.",
          marks: "A1",
        },
      ],
      "4 full cups",
    ),
    question(
      "g4xb-capacity-benchmark-4",
      "advanced",
      3,
      "A water tank contains about the same amount as two 5 L jerrycans. A second tank contains about the same amount as one 5 L jerrycan and one 2 L bottle. How much greater is the first tank's estimated capacity?",
      { type: "numeric", value: 3, unit: "L" },
      [
        principle(
          "principle",
          "Estimate and compare capacities",
          "Use known container capacities to find each estimate, then subtract to compare them.",
        ),
      ],
      [
        {
          working: "First tank: $2\\times5=10$ L.",
          reasoning: "Two 5 L jerrycans provide the first capacity benchmark.",
          marks: "M1",
        },
        {
          working: "Second tank: $5+2=7$ L; $10-7=3$ L.",
          reasoning:
            "Add its benchmarks and subtract from the first tank's estimate.",
          marks: "M1",
        },
        {
          working: "The first tank holds about 3 L more.",
          reasoning:
            "The difference compares the two estimated capacities in litres.",
          marks: "A1",
        },
      ],
      "About 3 L more",
    ),
  ],
};

const estimateMass: ConceptSeed = {
  slug: "estimating-mass-with-benchmarks",
  title: "Estimating mass with benchmarks",
  summary:
    "Use familiar gram and kilogram masses to estimate and compare the mass of everyday objects.",
  lesson: {
    objectives: [
      "Use a familiar 1 kg packet as a mass benchmark",
      "Estimate whether an object is lighter or heavier than a benchmark",
      "Use repeated benchmark masses to estimate a total",
    ],
    explanation: [
      "Mass describes how heavy an object is. Estimating mass means choosing a close, sensible amount before using a scale. A sealed 1 kg packet of maize flour or sugar can act as a familiar benchmark.",
      "Compare an object with the packet: a small fruit is much lighter than 1 kg, while a full bag of several packets is heavier. A 500 g packet is half of 1 kg because $1\\text{ kg}=1,000\\text{ g}$.",
      "For several objects, add benchmark amounts or count how many benchmark packets would balance them. Convert kilograms and grams to the same unit when the estimate includes both.",
    ],
    keyFacts: [
      {
        title: "Kilogram benchmark",
        statement: "$1\\text{ kg}=1,000\\text{ g}$",
      },
      {
        title: "Half a kilogram",
        statement: "$500\\text{ g}=\\frac{1}{2}\\text{ kg}$",
      },
      {
        title: "Repeated mass",
        statement: "Five 1 kg packets have a combined mass of 5 kg.",
      },
    ],
    workedExample: {
      problem:
        "A basket is about as heavy as three 1 kg packets of maize flour. Estimate its mass.",
      steps: [
        "One packet is the 1 kg benchmark.",
        "Three packets have a mass of $3\\times1=3$ kg.",
        "The basket's estimated mass is about 3 kg.",
      ],
      answer: "About 3 kg",
    },
    commonMistakes: [
      "Choosing a mass that is unreasonable for the object's size",
      "Confusing mass with capacity or length",
      "Adding kilograms and grams without converting to one unit",
    ],
    realLifeLink:
      "At a Kenyan market, a seller can compare a produce basket with 1 kg packets before weighing it.",
  },
  questions: [
    question(
      "g4xb-mass-benchmark-1",
      "foundation",
      1,
      "A sealed packet of sugar has a mass of 1 kg. Which is a sensible estimate for the mass of a small mango?",
      {
        type: "mcq",
        options: ["About 1 g", "About 200 g", "About 20 kg", "About 200 kg"],
        correctIndex: 1,
      },
      [
        principle(
          "principle",
          "Mass benchmark",
          "An object smaller and lighter than a 1 kg packet should have a mass below 1 kg, often measured in grams.",
        ),
      ],
      [
        {
          working:
            "A small mango is much lighter than a 1 kg packet; 200 g is less than 1,000 g.",
          reasoning:
            "The benchmark rules out values far too small or far too large for one fruit.",
          marks: "B1",
        },
      ],
      "About 200 g",
      [
        "The question asks for an estimate, so 200 g is a sensible choice rather than an exact measurement.",
      ],
    ),
    question(
      "g4xb-mass-benchmark-2",
      "standard",
      2,
      "A bag of beans is about as heavy as three 1 kg packets. Estimate its mass in kilograms.",
      { type: "numeric", value: 3, unit: "kg" },
      [
        principle(
          "principle",
          "Repeated mass benchmark",
          "The mass of equal benchmark packets is their number multiplied by the mass of one packet.",
        ),
      ],
      [
        {
          working: "$3\\times1=3$ kg.",
          reasoning:
            "The bag is estimated to balance three packets, each with a mass of 1 kg.",
          marks: "M1",
        },
        {
          working: "About 3 kg.",
          reasoning:
            "The estimate is given in kilograms, matching the benchmark.",
          marks: "A1",
        },
      ],
      "About 3 kg",
    ),
    question(
      "g4xb-mass-benchmark-3",
      "standard",
      2,
      "How many full 500 g packets have the same mass as one 2 kg bag of rice?",
      { type: "numeric", value: 4, unit: "packets" },
      [
        principle(
          "law",
          "Kilogram and gram relationship",
          "$1\\text{ kg}=1,000\\text{ g}$; compare masses in the same unit.",
        ),
      ],
      [
        {
          working: "$2\\text{ kg}=2,000\\text{ g}$.",
          reasoning:
            "Convert the bag's mass to grams to match the packet mass.",
          marks: "M1",
        },
        {
          working: "$2,000\\div500=4$ packets.",
          reasoning: "Four 500 g packets total 2,000 g.",
          marks: "A1",
        },
      ],
      "4 packets",
    ),
    question(
      "g4xb-mass-benchmark-4",
      "advanced",
      3,
      "A market basket is estimated to balance four 1 kg packets and one 500 g packet. What is its estimated mass in grams?",
      { type: "numeric", value: 4500, unit: "g" },
      [
        principle(
          "law",
          "Convert before combining mass",
          "$1\\text{ kg}=1,000\\text{ g}$; express all masses in the same unit before adding.",
        ),
      ],
      [
        {
          working: "$4\\times1,000=4,000$ g.",
          reasoning:
            "Convert the four kilogram packets to grams using the kilogram relationship.",
          marks: "M1",
        },
        {
          working: "$4,000+500=4,500$ g.",
          reasoning:
            "Add the remaining packet's mass in grams to the converted mass.",
          marks: "M1",
        },
        {
          working: "Estimated mass $=4,500$ g.",
          reasoning:
            "The total is stated in the requested unit and is consistent with 4 kg 500 g.",
          marks: "A1",
        },
      ],
      "About 4,500 g",
    ),
  ],
};

const calendarTime: ConceptSeed = {
  slug: "calendar-days-weeks-and-months",
  title: "Calendar days, weeks and months",
  summary:
    "Use calendar relationships to count days and weeks and interpret dates across months.",
  lesson: {
    objectives: [
      "Use seven days as one week",
      "Read the order and lengths of months on a calendar",
      "Calculate simple durations using weeks and days",
    ],
    explanation: [
      "A calendar organises time into days, weeks and months. There are seven days in every week. Counting by whole weeks is quicker than counting every day one at a time.",
      "Months have different lengths: some have 30 days, some have 31, and February usually has 28 days. Use a calendar or the stated month length when a date calculation crosses a month boundary.",
      "For an elapsed duration, add the number of days to the start date, remembering that the next date is one day later. For a duration made of weeks and days, first change weeks into days using $1\\text{ week}=7\\text{ days}$, then add the extra days.",
    ],
    keyFacts: [
      { title: "Week", statement: "$1\\text{ week}=7\\text{ days}$" },
      { title: "Year", statement: "There are 12 months in one year." },
      {
        title: "Calendar month",
        statement:
          "Months can have 28, 30 or 31 days; use the calendar or given month length for date calculations.",
      },
    ],
    workedExample: {
      problem:
        "A school activity lasts 3 weeks and 2 days. How many days is that?",
      steps: [
        "Convert the weeks: $3\\times7=21$ days.",
        "Add the extra 2 days: $21+2=23$ days.",
      ],
      answer: "23 days",
    },
    commonMistakes: [
      "Treating a week as 10 days",
      "Assuming every month has 30 days",
      "Counting the starting date as one elapsed day when finding the date after a duration",
    ],
    realLifeLink:
      "Learners use calendars to plan school trips, market days, sports events and term activities.",
  },
  questions: [
    question(
      "g4xb-time-calendar-1",
      "foundation",
      1,
      "How many complete weeks are in 21 days?",
      {
        type: "mcq",
        options: ["2 weeks", "3 weeks", "4 weeks", "7 weeks"],
        correctIndex: 1,
      },
      [principle("law", "Days in a week", "$1\\text{ week}=7\\text{ days}$.")],
      [
        {
          working: "$21\\div7=3$ weeks.",
          reasoning:
            "Divide the number of days by seven to count complete weeks.",
          marks: "B1",
        },
      ],
      "3 weeks",
    ),
    question(
      "g4xb-time-calendar-2",
      "standard",
      2,
      "A school holiday begins on 1 May and lasts 3 weeks. On what date does the school reopen?",
      { type: "text", accepted: ["22 May", "22nd May", "May 22"] },
      [
        principle(
          "law",
          "Days in a week",
          "$1\\text{ week}=7\\text{ days}$; three weeks is 21 elapsed days.",
        ),
        principle(
          "convention",
          "Elapsed dates",
          "The date after a duration is found by counting elapsed days forward from the start date.",
        ),
      ],
      [
        {
          working: "$3\\times7=21$ days.",
          reasoning: "Convert the holiday length from weeks to days.",
          marks: "M1",
        },
        {
          working: "21 days after 1 May is 22 May.",
          reasoning:
            "The first elapsed day is 2 May, so adding 21 days gives 22 May.",
          marks: "A1",
        },
      ],
      "22 May",
    ),
    question(
      "g4xb-time-calendar-3",
      "standard",
      2,
      "September has 30 days. How many days are there from 1 September to 1 October?",
      { type: "numeric", value: 30, unit: "days" },
      [
        principle(
          "convention",
          "Calendar month length",
          "The number of elapsed days from the first day of one month to the first day of the next is the number of days in that month.",
        ),
      ],
      [
        {
          working: "September has 30 days.",
          reasoning:
            "The date interval runs through the whole of September, from its first day to the first day of October.",
          marks: "M1",
        },
        {
          working: "There are 30 elapsed days.",
          reasoning:
            "Use the stated length of September for the month-to-month interval.",
          marks: "A1",
        },
      ],
      "30 days",
    ),
    question(
      "g4xb-time-calendar-4",
      "advanced",
      3,
      "A school trip lasts 8 weeks and 3 days. How many days does it last altogether?",
      { type: "numeric", value: 59, unit: "days" },
      [
        principle(
          "law",
          "Weeks to days",
          "$1\\text{ week}=7\\text{ days}$; convert the weeks before adding extra days.",
        ),
      ],
      [
        {
          working: "$8\\times7=56$ days.",
          reasoning: "Eight weeks contain eight groups of seven days.",
          marks: "M1",
        },
        {
          working: "$56+3=59$ days.",
          reasoning:
            "Add the three additional days to the 56 days in the weeks.",
          marks: "M1",
        },
        {
          working: "The trip lasts 59 days.",
          reasoning: "The total is stated as a number of days.",
          marks: "A1",
        },
      ],
      "59 days",
      ["Do not use 10 days per week."],
    ),
  ],
};

const shoppingBudget: ConceptSeed = {
  slug: "shopping-bills-and-budgets",
  title: "Shopping bills and budgets",
  summary:
    "Add item costs, check a spending limit and find the money left in a simple shopping budget.",
  lesson: {
    objectives: [
      "Work out the cost of more than one item",
      "Compare a shopping total with a fixed budget",
      "Find the balance remaining after planned purchases",
    ],
    explanation: [
      "A budget is the amount of money available for a purpose. A shopping bill is the sum of the prices of all the items chosen. Add the prices carefully, lining up shillings and cents when they are included.",
      "Compare the total bill with the budget. If the bill is smaller than or equal to the budget, the items can be bought within the limit. If it is greater, the shopper must remove an item or choose something less costly.",
      "To find the balance left, subtract the bill from the budget. Check that the balance is not negative and that bill plus balance equals the original budget.",
    ],
    keyFacts: [
      {
        title: "Shopping total",
        statement: "$\\text{bill}=\\text{sum of item prices}$",
      },
      {
        title: "Budget balance",
        statement:
          "$\\text{balance} = \\text{budget} - \\text{bill}$ when the bill is within budget.",
      },
      {
        title: "Affordability",
        statement:
          "A purchase is within budget when its total cost is no greater than the money available.",
      },
    ],
    workedExample: {
      problem:
        "A learner has KSh 200. An exercise book costs KSh 75 and a ruler costs KSh 35. How much is left after buying both?",
      steps: [
        "Add the prices: $75+35=110$.",
        "Subtract the bill from the budget: $200-110=90$.",
        "Check: KSh 110 + KSh 90 = KSh 200.",
      ],
      answer: "KSh 90 remains.",
    },
    commonMistakes: [
      "Checking each item's price against the budget but not checking the combined bill",
      "Subtracting the budget from the bill",
      "Forgetting to include one item in the total",
    ],
    realLifeLink:
      "A learner can plan a market purchase or school-shopping list using the amount of pocket money available.",
  },
  questions: [
    question(
      "g4xb-money-budget-1",
      "foundation",
      1,
      "Wanjiku has KSh 100. A notebook costs KSh 45 and a ruler costs KSh 25. How much money remains after buying both?",
      { type: "numeric", value: 30, unit: "KSh" },
      [
        principle(
          "principle",
          "Bill and balance",
          "Add the item costs to find the bill, then subtract it from the budget to find the balance.",
        ),
      ],
      [
        {
          working: "Bill: KSh $45+25=70$; balance: KSh $100-70=30$.",
          reasoning:
            "Add both purchases, then subtract the bill from the available budget.",
          marks: "A1",
        },
      ],
      "KSh 30 remains.",
    ),
    question(
      "g4xb-money-budget-2",
      "standard",
      2,
      "A learner has a KSh 200 budget. A book costs KSh 65, a lunch box KSh 85 and a pen KSh 40. How much is left if all three are bought?",
      { type: "numeric", value: 10, unit: "KSh" },
      [
        principle(
          "principle",
          "Budget balance",
          "$\\text{balance}=\\text{budget}-\\text{total bill}$ when the purchases are affordable.",
        ),
      ],
      [
        {
          working: "Bill: $65+85+40=190$ KSh.",
          reasoning: "Add all three prices to find the total bill.",
          marks: "M1",
        },
        {
          working: "$200-190=10$ KSh.",
          reasoning:
            "Subtract the bill from the amount available to find the balance.",
          marks: "A1",
        },
      ],
      "KSh 10 remains.",
    ),
    question(
      "g4xb-money-budget-3",
      "standard",
      2,
      "Asha has KSh 220. Rice costs KSh 145, beans cost KSh 120 and cooking oil costs KSh 85. Which pair of items can she buy without going over budget?",
      {
        type: "mcq",
        options: [
          "Rice and beans",
          "Rice and cooking oil",
          "Beans and cooking oil",
          "All three items",
        ],
        correctIndex: 2,
      },
      [
        principle(
          "principle",
          "Check a budget",
          "Add the prices in a proposed purchase and compare the total with the available budget.",
        ),
      ],
      [
        {
          working:
            "Rice and beans: $145+120=265$; rice and oil: $145+85=230$; beans and oil: $120+85=205$.",
          reasoning: "Compare each pair's combined price with KSh 220.",
          marks: "M1",
        },
        {
          working: "KSh 205 is within KSh 220; the other pairs exceed it.",
          reasoning:
            "Only beans and cooking oil have a total no greater than the budget.",
          marks: "A1",
        },
      ],
      "Beans and cooking oil",
      [
        "A pair that costs more than KSh 220 is not affordable within the stated budget.",
      ],
    ),
    question(
      "g4xb-money-budget-4",
      "advanced",
      3,
      "Kamau has KSh 500 for school supplies. He buys 2 exercise books at KSh 65 each and 3 pens at KSh 25 each. Find his total bill and the amount left.",
      {
        type: "text",
        accepted: [
          "KSh 205 bill; KSh 295 left",
          "Total KSh 205; balance KSh 295",
          "205; 295",
        ],
      },
      [
        principle(
          "law",
          "Repeated prices",
          "For equal items, multiply the number bought by the price of one item.",
        ),
        principle(
          "principle",
          "Budget balance",
          "Subtract the total bill from the budget to find the remaining money.",
        ),
      ],
      [
        {
          working: "Books: $2\\times65=130$ KSh; pens: $3\\times25=75$ KSh.",
          reasoning: "Multiply each unit price by the number bought.",
          marks: "M1",
        },
        {
          working: "Bill: $130+75=205$ KSh; balance: $500-205=295$ KSh.",
          reasoning:
            "Add the two item subtotals, then subtract the bill from the budget.",
          marks: "M1",
        },
        {
          working: "Total bill KSh 205; KSh 295 remains.",
          reasoning:
            "Both the cost and the remaining amount are stated with their meanings.",
          marks: "A1",
        },
      ],
      "The bill is KSh 205 and KSh 295 remains.",
    ),
  ],
};

const measurementExtras: GradeExtras = {
  measurement: {
    concepts: {
      length: [perimeter],
      area: [compareArea],
      capacity: [estimateCapacity],
      mass: [estimateMass],
      time: [calendarTime],
      money: [shoppingBudget],
    },
  },
};

export const extras: GradeExtras = {
  ...measurementExtras,
  ...geometryAndDataExtras,
};
