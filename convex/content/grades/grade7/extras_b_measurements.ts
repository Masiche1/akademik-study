import type { ConceptSeed, QuestionSeed } from "../../types.ts";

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
  markscheme: {
    principles,
    steps,
    finalAnswer,
    examinerNotes:
      examinerNotes.length > 0
        ? examinerNotes
        : [
            "Check that units are consistent and the requested quantity is labelled correctly.",
          ],
  },
});

const pythagoreanTriples: ConceptSeed = {
  slug: "pythagorean-triples-and-right-angle-checks",
  title: "Pythagorean triples and checking right angles",
  summary:
    "Recognise integer side-length triples and use the converse of the Pythagorean relationship to check for a right angle.",
  lesson: {
    objectives: [
      "Recognise common Pythagorean triples",
      "Test whether three lengths can form a right-angled triangle",
      "Use the converse relationship to check a corner",
    ],
    explanation: [
      "A Pythagorean triple is a set of three whole-number lengths that satisfies $a^2+b^2=c^2$. Familiar triples include 3, 4, 5 and their multiples, such as 6, 8, 10. The largest length must be tested as the possible hypotenuse.",
      "The converse is useful when a right angle is not marked. Arrange the three lengths from smallest to largest, square the two shorter lengths and add them, then compare with the square of the longest length. Equality shows the triangle is right-angled; otherwise it is not.",
      "For a practical check, measure three sides accurately and use the same unit. This checks the measured triangle, though careful measuring matters because small errors can affect the equality.",
    ],
    keyFacts: [
      {
        title: "Pythagorean triple",
        statement:
          "$a^2+b^2=c^2$ for a right-angled triangle, where $c$ is the longest side.",
      },
      {
        title: "Converse test",
        statement:
          "If the square of the longest side equals the sum of the squares of the other two, the triangle is right-angled.",
      },
    ],
    workedExample: {
      problem: "Do lengths 9 cm, 12 cm and 15 cm make a right-angled triangle?",
      steps: [
        "The longest side is 15 cm.",
        "$9^2+12^2=81+144=225$.",
        "$15^2=225$, so the two results are equal.",
      ],
      answer: "Yes, the triangle is right-angled.",
    },
    commonMistakes: [
      "Testing the shortest side as the hypotenuse",
      "Adding the side lengths instead of their squares",
      "Assuming every triangle with whole-number sides is right-angled",
    ],
    realLifeLink:
      "A carpenter or builder can use measured lengths to check whether a frame or corner is square.",
  },
  questions: [
    question(
      "g7xb-pyth-triple-1",
      "foundation",
      1,
      "Which set is a Pythagorean triple?",
      {
        type: "mcq",
        options: ["3, 4, 5", "3, 4, 6", "2, 3, 4", "5, 6, 8"],
        correctIndex: 0,
      },
      [
        {
          kind: "definition",
          title: "Pythagorean triple",
          statement:
            "A triple satisfies the square relationship for a right-angled triangle.",
        },
      ],
      [
        {
          working: "$3^2+4^2=9+16=25=5^2$.",
          reasoning:
            "The squares of the two shorter lengths add to the square of the longest length.",
          marks: "B1",
        },
      ],
      "3, 4 and 5",
    ),
    question(
      "g7xb-pyth-triple-2",
      "standard",
      2,
      "A triangular frame has sides 8 cm, 15 cm and 17 cm. Use the converse relationship to decide whether it is right-angled.",
      {
        type: "text",
        accepted: [
          "yes; 8 squared plus 15 squared equals 17 squared",
          "yes, right-angled",
          "yes; 64 + 225 = 289",
        ],
      },
      [
        {
          kind: "law",
          title: "Converse of Pythagoras",
          statement:
            "If the squares of the two shorter sides sum to the square of the longest side, the triangle is right-angled.",
        },
      ],
      [
        {
          working: "$8^2+15^2=64+225=289$.",
          reasoning:
            "Square and add the shorter sides because 17 cm is the longest side.",
          marks: "M1",
        },
        {
          working: "$17^2=289$, equal to 289.",
          reasoning: "Equality meets the converse test for a right angle.",
          marks: "A1",
        },
      ],
      "Yes; it is right-angled.",
    ),
    question(
      "g7xb-pyth-triple-3",
      "standard",
      2,
      "A triangle has side lengths 7 cm, 9 cm and 12 cm. Is it right-angled? Show the comparison.",
      {
        type: "text",
        accepted: [
          "no; 130 is not 144",
          "no, not right-angled",
          "130 != 144; not right-angled",
        ],
      },
      [
        {
          kind: "law",
          title: "Converse test",
          statement:
            "Compare the sum of the squares of the shorter sides with the square of the longest side.",
        },
      ],
      [
        {
          working: "$7^2+9^2=49+81=130$ and $12^2=144$.",
          reasoning:
            "The longest side, 12 cm, is the only possible hypotenuse.",
          marks: "M1",
        },
        {
          working: "$130\\ne144$.",
          reasoning:
            "The required equality fails, so the triangle is not right-angled.",
          marks: "A1",
        },
      ],
      "No; the squares sum to 130 cm$^2$, not 144 cm$^2$.",
    ),
    question(
      "g7xb-pyth-triple-4",
      "advanced",
      3,
      "A rectangular shamba corner is checked using a triangle whose sides measure 10 m, 24 m and 26 m. Show whether the longest side can be the diagonal of a right angle.",
      {
        type: "text",
        accepted: [
          "yes; 10 squared + 24 squared = 26 squared",
          "yes, because 100 + 576 = 676",
          "yes, right angled",
        ],
      },
      [
        {
          kind: "law",
          title: "Converse Pythagorean relationship",
          statement:
            "A triangle is right-angled if the square of its longest side equals the sum of the squares of the other sides.",
        },
      ],
      [
        {
          working: "Longest side is 26 m; $10^2+24^2=100+576=676$.",
          reasoning: "Use the two shorter lengths for the sum of squares.",
          marks: "M1",
        },
        {
          working: "$26^2=676$.",
          reasoning:
            "Calculate the square of the proposed diagonal for comparison.",
          marks: "M1",
        },
        {
          working: "Both results are 676.",
          reasoning:
            "The equality confirms the triangle is right-angled, so the lengths support a square corner check.",
          marks: "A1",
        },
      ],
      "Yes; $10^2+24^2=26^2$, so it is right-angled.",
    ),
  ],
};

const circumference: ConceptSeed = {
  slug: "circumference-of-circles",
  title: "Circumference of circles",
  summary:
    "Find the distance around a circle from its diameter or radius using the circumference formula.",
  lesson: {
    objectives: [
      "Identify the radius and diameter",
      "Calculate circumference from diameter or radius",
      "Select and use a stated value of pi",
    ],
    explanation: [
      "The circumference is the distance all the way around a circle. The diameter crosses the centre and is twice the radius. Every circle has the same ratio of circumference to diameter, called pi ($\\pi$).",
      "Use $C=\\pi d$. If only the radius is known, first double it to get the diameter, or use the equivalent formula $C=2\\pi r$. The question may specify $\\pi=\\frac{22}{7}$ or $3.142$; use that value throughout.",
      "Keep the length unit in the answer. A circumference is a length, not an area, so it is written in cm, m or another ordinary unit, not square units.",
    ],
    keyFacts: [
      {
        title: "Circumference",
        statement: "$C=\\pi d=2\\pi r$, where $d=2r$.",
      },
      {
        title: "Units",
        statement: "Circumference is measured in length units.",
      },
    ],
    workedExample: {
      problem:
        "Find the circumference of a circle with diameter 14 cm using $\\pi=\\frac{22}{7}$.",
      steps: ["$C=\\pi d$", "$C=\\frac{22}{7}\\times14=44$ cm"],
      answer: "44 cm",
    },
    commonMistakes: [
      "Using radius as the diameter",
      "Using an unstated or different value of pi",
      "Giving a circumference in square units",
    ],
    realLifeLink:
      "Circumference helps estimate the distance travelled by a bicycle wheel in one full turn.",
  },
  questions: [
    question(
      "g7xb-circ-1",
      "foundation",
      1,
      "A circle has radius 5 cm. What is its diameter?",
      {
        type: "mcq",
        options: ["2.5 cm", "5 cm", "10 cm", "25 cm"],
        correctIndex: 2,
      },
      [
        {
          kind: "definition",
          title: "Diameter and radius",
          statement: "The diameter is twice the radius.",
        },
      ],
      [
        {
          working: "$d=2\\times5=10$ cm.",
          reasoning:
            "A diameter passes through the centre and contains two radii.",
          marks: "B1",
        },
      ],
      "10 cm",
    ),
    question(
      "g7xb-circ-2",
      "standard",
      2,
      "Find the circumference of a circular flower bed with diameter 21 m. Use $\\pi=\\frac{22}{7}$.",
      { type: "numeric", value: 66, unit: "m" },
      [{ kind: "formula", title: "Circumference", statement: "$C=\\pi d$." }],
      [
        {
          working: "$C=\\frac{22}{7}\\times21$.",
          reasoning: "The given 21 m is the diameter, so it is used directly.",
          marks: "M1",
        },
        {
          working: "$C=66$ m.",
          reasoning:
            "The result is the distance around the bed, measured in metres.",
          marks: "A1",
        },
      ],
      "66 m",
    ),
    question(
      "g7xb-circ-3",
      "standard",
      2,
      "A circular wheel has radius 7 cm. Find its circumference using $\\pi=\\frac{22}{7}$.",
      { type: "numeric", value: 44, unit: "cm" },
      [
        {
          kind: "formula",
          title: "Circumference from radius",
          statement: "$C=2\\pi r$.",
        },
      ],
      [
        {
          working: "$C=2\\times\\frac{22}{7}\\times7$.",
          reasoning:
            "The formula uses the radius, so no separate diameter is needed.",
          marks: "M1",
        },
        {
          working: "$C=44$ cm.",
          reasoning: "Cancel 7 and multiply; circumference has length units.",
          marks: "A1",
        },
      ],
      "44 cm",
    ),
    question(
      "g7xb-circ-4",
      "advanced",
      3,
      "A round water tank has diameter 2.4 m. Estimate the distance around it to 2 decimal places, using $\\pi=3.142$.",
      { type: "numeric", value: 7.54, tolerance: 0.01, unit: "m" },
      [
        { kind: "formula", title: "Circumference", statement: "$C=\\pi d$." },
        {
          kind: "convention",
          title: "Rounding",
          statement:
            "Round a calculated length to the requested number of decimal places.",
        },
      ],
      [
        {
          working: "$C=3.142\\times2.4$.",
          reasoning: "Multiply the specified value of pi by the diameter.",
          marks: "M1",
        },
        {
          working: "$C=7.5408$ m.",
          reasoning: "The product is the circumference before rounding.",
          marks: "M1",
        },
        {
          working: "$7.5408\\approx7.54$ m.",
          reasoning:
            "Rounding to two decimal places gives the requested estimate.",
          marks: "A1",
        },
      ],
      "Approximately 7.54 m",
    ),
  ],
};

const areaOfTriangleAndParallelogram: ConceptSeed = {
  slug: "areas-of-triangles-and-parallelograms",
  title: "Areas of triangles and parallelograms",
  summary:
    "Calculate areas using a perpendicular height and the appropriate base-area relationship.",
  lesson: {
    objectives: [
      "Find the area of a triangle from its base and perpendicular height",
      "Calculate the area of a parallelogram",
      "Choose the correct perpendicular height",
    ],
    explanation: [
      "A parallelogram can be rearranged by moving one triangular end to the other side to make a rectangle. Its area is therefore base multiplied by perpendicular height. The height is measured at right angles to the base, not along a sloping side.",
      "A diagonal divides a parallelogram into two equal-area triangles. This is why a triangle with the same base and perpendicular height has half the parallelogram's area: $A=\\frac{1}{2}bh$.",
      "Use consistent units for base and height, and report square units. A height may lie outside an obtuse triangle, but it is still the perpendicular distance to the base line.",
    ],
    keyFacts: [
      {
        title: "Triangle",
        statement: "$A=\\frac{1}{2}bh$, using perpendicular height $h$.",
      },
      {
        title: "Parallelogram",
        statement: "$A=bh$, using perpendicular height $h$.",
      },
    ],
    workedExample: {
      problem:
        "Find the area of a triangle with base 12 cm and perpendicular height 7 cm.",
      steps: [
        "$A=\\frac{1}{2}bh$",
        "$A=\\frac{1}{2}\\times12\\times7=42$ cm$^2$",
      ],
      answer: "42 cm$^2$",
    },
    commonMistakes: [
      "Forgetting the one-half factor for a triangle",
      "Using a sloping side instead of perpendicular height",
      "Writing a length unit instead of a square unit",
    ],
    realLifeLink:
      "These formulas help estimate the amount of material needed for triangular shade cloths and parallelogram-shaped plots.",
  },
  questions: [
    question(
      "g7xb-area-tri-1",
      "foundation",
      1,
      "A triangle has base 8 cm and perpendicular height 5 cm. What is its area?",
      {
        type: "mcq",
        options: ["13 cm$^2$", "20 cm$^2$", "40 cm$^2$", "80 cm$^2$"],
        correctIndex: 1,
      },
      [
        {
          kind: "formula",
          title: "Triangle area",
          statement: "$A=\\frac{1}{2}bh$.",
        },
      ],
      [
        {
          working: "$\\frac{1}{2}\\times8\\times5=20$ cm$^2$.",
          reasoning: "Multiply base by perpendicular height and take half.",
          marks: "B1",
        },
      ],
      "20 cm$^2$",
    ),
    question(
      "g7xb-area-tri-2",
      "standard",
      2,
      "A triangular banner has base 1.2 m and perpendicular height 0.8 m. Find its area.",
      { type: "numeric", value: 0.48, unit: "m^2" },
      [
        {
          kind: "formula",
          title: "Triangle area",
          statement: "$A=\\frac{1}{2}bh$.",
        },
      ],
      [
        {
          working: "$A=\\frac{1}{2}\\times1.2\\times0.8$.",
          reasoning: "Use the given perpendicular dimensions in metres.",
          marks: "M1",
        },
        {
          working: "$A=0.48$ m$^2$.",
          reasoning: "Half of 0.96 is 0.48; area uses square metres.",
          marks: "A1",
        },
      ],
      "0.48 m$^2$",
    ),
    question(
      "g7xb-area-tri-3",
      "standard",
      2,
      "A parallelogram plot has base 15 m and perpendicular height 9 m. Find its area.",
      { type: "numeric", value: 135, unit: "m^2" },
      [{ kind: "formula", title: "Parallelogram area", statement: "$A=bh$." }],
      [
        {
          working: "$A=15\\times9$.",
          reasoning:
            "A parallelogram has the same area as a rectangle with its base and perpendicular height.",
          marks: "M1",
        },
        {
          working: "$A=135$ m$^2$.",
          reasoning:
            "Multiply the perpendicular dimensions and use square metres.",
          marks: "A1",
        },
      ],
      "135 m$^2$",
    ),
    question(
      "g7xb-area-tri-4",
      "advanced",
      3,
      "A parallelogram has area 84 cm$^2$ and perpendicular height 7 cm. Find its base, then state the area of a triangle with the same base and height.",
      {
        type: "text",
        accepted: [
          "base 12 cm; triangle area 42 cm squared",
          "12 cm; 42 cm2",
          "12 cm and 42 cm^2",
        ],
      },
      [
        { kind: "formula", title: "Parallelogram area", statement: "$A=bh$." },
        {
          kind: "formula",
          title: "Triangle area",
          statement: "$A=\\frac{1}{2}bh$.",
        },
      ],
      [
        {
          working: "$b=84\\div7=12$ cm.",
          reasoning:
            "Rearrange $A=bh$ by dividing the area by the perpendicular height.",
          marks: "M1",
        },
        {
          working: "$A_{triangle}=\\frac{1}{2}\\times12\\times7$.",
          reasoning:
            "The triangle uses the same base and height, so its area is half the parallelogram's.",
          marks: "M1",
        },
        {
          working: "$A_{triangle}=42$ cm$^2$.",
          reasoning: "Half of 84 cm$^2$ is 42 cm$^2$.",
          marks: "A1",
        },
      ],
      "The base is 12 cm; the triangle's area is 42 cm$^2$.",
    ),
  ],
};

const areaOfTrapeziumsAndRhombuses: ConceptSeed = {
  slug: "areas-of-trapeziums-and-rhombuses",
  title: "Areas of trapeziums and rhombuses",
  summary:
    "Find area by averaging parallel sides in a trapezium or multiplying a rhombus's diagonals and halving.",
  lesson: {
    objectives: [
      "Identify the parallel sides of a trapezium",
      "Calculate trapezium area using perpendicular height",
      "Use diagonals to find the area of a rhombus",
    ],
    explanation: [
      "The parallel sides of a trapezium may have different lengths. Its area is the average of those parallel sides multiplied by the perpendicular distance between them: $A=\\frac{1}{2}(a+b)h$. This can be understood by joining two matching trapeziums to form a parallelogram.",
      "A rhombus has equal sides, and its diagonals cross at right angles. The diagonals divide it into four right triangles, giving the area formula $A=\\frac{1}{2}d_1d_2$.",
      "Do not use the sloping side as the trapezium height. Label the parallel sides and measure the height at 90 degrees to them. Area answers need square units.",
    ],
    keyFacts: [
      {
        title: "Trapezium",
        statement:
          "$A=\\frac{1}{2}(a+b)h$, where $a$ and $b$ are parallel sides.",
      },
      {
        title: "Rhombus",
        statement:
          "$A=\\frac{1}{2}d_1d_2$, where $d_1$ and $d_2$ are diagonal lengths.",
      },
    ],
    workedExample: {
      problem:
        "A trapezium has parallel sides 6 cm and 10 cm and perpendicular height 4 cm. Find its area.",
      steps: [
        "$A=\\frac{1}{2}(6+10)\\times4$",
        "$A=\\frac{1}{2}\\times16\\times4=32$ cm$^2$",
      ],
      answer: "32 cm$^2$",
    },
    commonMistakes: [
      "Adding the parallel sides but forgetting to halve",
      "Using a non-perpendicular side as the height",
      "Using the perimeter instead of the rhombus diagonals",
    ],
    realLifeLink:
      "These calculations help estimate land, panels and fabric with trapezium or diamond-shaped outlines.",
  },
  questions: [
    question(
      "g7xb-area-trap-1",
      "foundation",
      1,
      "A trapezium has parallel sides 4 cm and 8 cm, with perpendicular height 3 cm. Find its area.",
      {
        type: "mcq",
        options: ["18 cm$^2$", "24 cm$^2$", "36 cm$^2$", "15 cm$^2$"],
        correctIndex: 0,
      },
      [
        {
          kind: "formula",
          title: "Trapezium area",
          statement: "$A=\\frac{1}{2}(a+b)h$.",
        },
      ],
      [
        {
          working: "$\\frac{1}{2}(4+8)\\times3=18$ cm$^2$.",
          reasoning:
            "Average the parallel sides, then multiply by the perpendicular height.",
          marks: "B1",
        },
      ],
      "18 cm$^2$",
    ),
    question(
      "g7xb-area-trap-2",
      "standard",
      2,
      "Find the area of a trapezium with parallel sides 9 m and 15 m and perpendicular height 6 m.",
      { type: "numeric", value: 72, unit: "m^2" },
      [
        {
          kind: "formula",
          title: "Trapezium area",
          statement: "$A=\\frac{1}{2}(a+b)h$.",
        },
      ],
      [
        {
          working: "$A=\\frac{1}{2}(9+15)\\times6$.",
          reasoning:
            "The two parallel sides are averaged before multiplying by the perpendicular height.",
          marks: "M1",
        },
        {
          working: "$A=\\frac{1}{2}\\times24\\times6=72$ m$^2$.",
          reasoning: "The product gives the enclosed area in square metres.",
          marks: "A1",
        },
      ],
      "72 m$^2$",
    ),
    question(
      "g7xb-area-trap-3",
      "standard",
      2,
      "A rhombus has diagonals 10 cm and 14 cm. Find its area.",
      { type: "numeric", value: 70, unit: "cm^2" },
      [
        {
          kind: "formula",
          title: "Rhombus area",
          statement: "$A=\\frac{1}{2}d_1d_2$.",
        },
      ],
      [
        {
          working: "$A=\\frac{1}{2}\\times10\\times14$.",
          reasoning:
            "The diagonals divide the rhombus into four right triangles, giving half their product.",
          marks: "M1",
        },
        {
          working: "$A=70$ cm$^2$.",
          reasoning: "Half of 140 is 70, expressed in square centimetres.",
          marks: "A1",
        },
      ],
      "70 cm$^2$",
    ),
    question(
      "g7xb-area-trap-4",
      "advanced",
      3,
      "A trapezium-shaped shamba has area 120 m$^2$. Its parallel sides are 8 m and 12 m. Find the perpendicular height.",
      { type: "numeric", value: 12, unit: "m" },
      [
        {
          kind: "formula",
          title: "Trapezium area",
          statement: "$A=\\frac{1}{2}(a+b)h$.",
        },
      ],
      [
        {
          working: "$120=\\frac{1}{2}(8+12)h$.",
          reasoning:
            "Substitute the area and parallel sides into the trapezium formula.",
          marks: "M1",
        },
        {
          working: "$120=10h$, so $h=120\\div10$.",
          reasoning:
            "The half-sum of the parallel sides is 10, so divide area by 10.",
          marks: "M1",
        },
        {
          working: "$h=12$ m.",
          reasoning: "Check: $\\frac{1}{2}\\times20\\times12=120$ m$^2$.",
          marks: "A1",
        },
      ],
      "The perpendicular height is 12 m.",
    ),
  ],
};

const profitLossAndDiscount: ConceptSeed = {
  slug: "profit-loss-and-discount",
  title: "Profit, loss and discount",
  summary:
    "Compare buying and selling prices to calculate profit or loss, and apply percentage discounts to prices.",
  lesson: {
    objectives: [
      "Distinguish cost price from selling price",
      "Calculate profit or loss",
      "Find a discount and the reduced price",
    ],
    explanation: [
      "A trader makes a profit when the selling price is more than the cost price, and a loss when it is less. The amount is the difference between those prices. Keep both amounts in the same currency before comparing them.",
      "A discount reduces the marked price. Find the discount by calculating the stated percentage of the marked price, then subtract it from that price. A discount of 15% means 15 out of every 100 of the marked price.",
      "Check the context: a profit should make the selling price higher than the cost price, while a discounted price should be lower than the marked price.",
    ],
    keyFacts: [
      {
        title: "Profit or loss",
        statement:
          "Profit = selling price $-$ cost price; loss = cost price $-$ selling price.",
      },
      {
        title: "Discount",
        statement:
          "Discount amount = discount rate $\\times$ marked price; sale price = marked price $-$ discount.",
      },
    ],
    workedExample: {
      problem:
        "A stall buys a basket for KSh 800 and sells it for KSh 950. Find the profit.",
      steps: [
        "Profit = selling price $-$ cost price",
        "KSh 950 $-$ KSh 800 = KSh 150",
      ],
      answer: "KSh 150 profit",
    },
    commonMistakes: [
      "Reversing cost price and selling price",
      "Calling the reduced price the discount amount",
      "Calculating a percentage from the wrong starting price",
    ],
    realLifeLink:
      "Market traders compare costs and selling prices to plan fair prices and avoid losses.",
  },
  questions: [
    question(
      "g7xb-money-profit-1",
      "foundation",
      1,
      "A trader buys a sack of maize for KSh 2,400 and sells it for KSh 2,700. What is the profit?",
      {
        type: "mcq",
        options: ["KSh 300", "KSh 5,100", "KSh 2,700", "KSh 2,400"],
        correctIndex: 0,
      },
      [
        {
          kind: "definition",
          title: "Profit",
          statement:
            "Profit is the selling price minus the cost price when the selling price is greater.",
        },
      ],
      [
        {
          working: "KSh 2,700 $-$ KSh 2,400 = KSh 300.",
          reasoning: "Subtract the cost from the greater selling price.",
          marks: "B1",
        },
      ],
      "KSh 300 profit",
    ),
    question(
      "g7xb-money-profit-2",
      "standard",
      2,
      "A shop buys a kettle for KSh 1,850 and sells it for KSh 1,620. Find the loss.",
      { type: "numeric", value: 230, unit: "KSh" },
      [
        {
          kind: "definition",
          title: "Loss",
          statement:
            "Loss equals cost price minus selling price when the cost price is greater.",
        },
      ],
      [
        {
          working: "Loss = KSh 1,850 $-$ KSh 1,620.",
          reasoning:
            "The selling price is lower than the cost price, so this is a loss.",
          marks: "M1",
        },
        {
          working: "Loss = KSh 230.",
          reasoning: "The difference is the amount lost on the sale.",
          marks: "A1",
        },
      ],
      "KSh 230 loss",
    ),
    question(
      "g7xb-money-profit-3",
      "standard",
      2,
      "A school bag marked KSh 2,000 is discounted by 10%. Find the discount amount.",
      { type: "numeric", value: 200, unit: "KSh" },
      [
        {
          kind: "principle",
          title: "Percentage of an amount",
          statement: "A percentage is a number of parts out of 100.",
        },
      ],
      [
        {
          working: "$10\\%\\times2,000=\\frac{10}{100}\\times2,000$.",
          reasoning: "Calculate ten hundredths of the marked price.",
          marks: "M1",
        },
        {
          working: "Discount = KSh 200.",
          reasoning: "One tenth of KSh 2,000 is KSh 200.",
          marks: "A1",
        },
      ],
      "KSh 200",
    ),
    question(
      "g7xb-money-profit-4",
      "advanced",
      3,
      "A jacket marked KSh 3,600 is sold at a 15% discount. Find the sale price.",
      { type: "numeric", value: 3060, unit: "KSh" },
      [
        {
          kind: "principle",
          title: "Percentage discount",
          statement:
            "Find the discount as a percentage of the marked price, then subtract it from the marked price.",
        },
      ],
      [
        {
          working: "$15\\%\\times3,600=\\frac{15}{100}\\times3,600=540$.",
          reasoning:
            "The percentage discount is calculated from the marked price.",
          marks: "M1",
        },
        {
          working: "KSh 3,600 $-$ KSh 540.",
          reasoning:
            "Subtract the discount amount to find what the customer pays.",
          marks: "M1",
        },
        {
          working: "Sale price = KSh 3,060.",
          reasoning:
            "The discounted price is less than the marked price, as expected.",
          marks: "A1",
        },
      ],
      "KSh 3,060",
    ),
  ],
};

const commissionBillsAndPostalCharges: ConceptSeed = {
  slug: "commission-bills-and-postal-charges",
  title: "Commission, bills and postal charges",
  summary:
    "Calculate commission from sales and work out totals on simple service and postal bills.",
  lesson: {
    objectives: [
      "Find commission as a percentage of sales",
      "Add charges on a bill",
      "Apply a rate table to calculate a postal charge",
    ],
    explanation: [
      "Commission is payment based on the value of sales. If the commission rate is 5%, the commission is $\\frac{5}{100}$ of the sales value. A higher sales value at the same rate gives a higher commission.",
      "A bill lists amounts owed for goods or services. Add the listed charges to find the total, and subtract any amount already paid to find the balance. Read units and rate bands carefully before calculating postal charges.",
      "A rate table gives the charge for a stated weight, distance or service. First identify the correct row, then use the given charge; do not assume the cost changes linearly unless the table says so.",
    ],
    keyFacts: [
      {
        title: "Commission",
        statement: "Commission = commission rate $\\times$ sales value.",
      },
      {
        title: "Bill balance",
        statement: "Balance due = total charges $-$ amount already paid.",
      },
    ],
    workedExample: {
      problem:
        "A sales assistant earns 4% commission on sales of KSh 25,000. Find the commission.",
      steps: [
        "Commission $=\\frac{4}{100}\\times25,000$",
        "Commission = KSh 1,000",
      ],
      answer: "KSh 1,000",
    },
    commonMistakes: [
      "Using the commission percentage as a flat amount",
      "Forgetting to add all bill items",
      "Choosing a postal rate from the wrong row",
    ],
    realLifeLink:
      "Commission and bills are used in shops, delivery services and household budgeting.",
  },
  questions: [
    question(
      "g7xb-commission-1",
      "foundation",
      1,
      "A sales agent earns 5% commission on KSh 10,000 of sales. How much is the commission?",
      {
        type: "mcq",
        options: ["KSh 50", "KSh 500", "KSh 5,000", "KSh 10,500"],
        correctIndex: 1,
      },
      [
        {
          kind: "principle",
          title: "Commission",
          statement:
            "Commission is the stated fraction or percentage of sales value.",
        },
      ],
      [
        {
          working: "$\\frac{5}{100}\\times10,000=500$.",
          reasoning: "Five percent means five hundredths of the sales amount.",
          marks: "B1",
        },
      ],
      "KSh 500",
    ),
    question(
      "g7xb-commission-2",
      "standard",
      2,
      "A clerk earns 3% commission on KSh 48,000 of sales. Find the commission.",
      { type: "numeric", value: 1440, unit: "KSh" },
      [
        {
          kind: "principle",
          title: "Commission",
          statement:
            "Commission = percentage rate multiplied by the value of sales.",
        },
      ],
      [
        {
          working: "$\\frac{3}{100}\\times48,000$.",
          reasoning:
            "Convert 3% to a fraction of 100 and apply it to total sales.",
          marks: "M1",
        },
        {
          working: "Commission = KSh 1,440.",
          reasoning: "Three hundredths of 48,000 is 1,440.",
          marks: "A1",
        },
      ],
      "KSh 1,440",
    ),
    question(
      "g7xb-commission-3",
      "standard",
      2,
      "A water bill is KSh 1,240 and a refuse charge is KSh 180. If KSh 1,000 has been paid, find the balance due.",
      { type: "numeric", value: 420, unit: "KSh" },
      [
        {
          kind: "principle",
          title: "Bill balance",
          statement:
            "Add charges to get the total bill, then subtract payments already made.",
        },
      ],
      [
        {
          working: "Total bill = KSh 1,240 + KSh 180 = KSh 1,420.",
          reasoning: "Both listed charges must be included in the amount owed.",
          marks: "M1",
        },
        {
          working: "Balance = KSh 1,420 $-$ KSh 1,000 = KSh 420.",
          reasoning: "Subtract the payment already made from the full bill.",
          marks: "A1",
        },
      ],
      "KSh 420",
    ),
    question(
      "g7xb-commission-4",
      "advanced",
      3,
      "A post office charges KSh 80 for parcels up to 500 g and KSh 35 for every additional 250 g or part thereof. Find the charge for a 1,100 g parcel.",
      { type: "numeric", value: 185, unit: "KSh" },
      [
        {
          kind: "convention",
          title: "Part of a charge band",
          statement:
            "When a rate says 'or part thereof', any incomplete band is charged as a whole band.",
        },
      ],
      [
        {
          working: "Weight above 500 g: $1,100-500=600$ g.",
          reasoning: "The first 500 g is covered by the base charge.",
          marks: "M1",
        },
        {
          working:
            "600 g requires $\\lceil600\\div250\\rceil=3$ additional bands.",
          reasoning:
            "Two full bands cover 500 g and the remaining 100 g counts as another band.",
          marks: "M1",
        },
        {
          working: "Charge = KSh 80 + $3\\times$ KSh 35 = KSh 185.",
          reasoning:
            "Add the base charge and the three additional-band charges.",
          marks: "A1",
        },
      ],
      "KSh 185",
    ),
  ],
};

const timeAndTimetables: ConceptSeed = {
  slug: "12-and-24-hour-time-and-timetables",
  title: "12-hour and 24-hour time and timetables",
  summary:
    "Convert between 12-hour and 24-hour clock times and calculate elapsed time from schedules.",
  lesson: {
    objectives: [
      "Convert between 12-hour and 24-hour notation",
      "Read departure and arrival times from a timetable",
      "Calculate elapsed time across an hour or noon",
    ],
    explanation: [
      "The 24-hour clock counts from 00:00 at midnight to 23:59. For a p.m. time after 12 noon, add 12 to the hour; for a.m. times, the hour stays the same, with midnight written 00:00. Noon is 12:00.",
      "To find elapsed time, count forward from the start to the finish. For example, 10:45 to 11:00 is 15 minutes, then continue from 11:00. When a journey crosses midnight, include the remaining time to 24:00 and then the time after 00:00.",
      "A timetable states scheduled times, not necessarily the time a journey actually takes if there is a delay. Check whether times use a.m./p.m. or 24-hour notation before subtracting.",
    ],
    keyFacts: [
      {
        title: "Convert p.m. to 24-hour time",
        statement:
          "For times after noon, add 12 to the p.m. hour; 12 noon remains 12:00.",
      },
      {
        title: "Elapsed time",
        statement:
          "Elapsed time is the difference between the arrival and departure instants, counted forward.",
      },
    ],
    workedExample: {
      problem:
        "A matatu leaves at 2:35 p.m. and arrives at 4:10 p.m. Find the journey time.",
      steps: [
        "2:35 p.m. = 14:35 and 4:10 p.m. = 16:10.",
        "14:35 to 15:35 is 1 hour; 15:35 to 16:10 is 35 minutes.",
      ],
      answer: "1 hour 35 minutes",
    },
    commonMistakes: [
      "Adding 12 to 12 noon",
      "Subtracting minutes without regrouping an hour",
      "Confusing 07:00 with 7:00 p.m.",
    ],
    realLifeLink:
      "Reading timetables helps learners plan school trips and connect matatu departures with arrival times.",
  },
  questions: [
    question(
      "g7xb-time-clock-1",
      "foundation",
      1,
      "Write 6:25 p.m. using the 24-hour clock.",
      {
        type: "mcq",
        options: ["06:25", "12:25", "18:25", "16:25"],
        correctIndex: 2,
      },
      [
        {
          kind: "convention",
          title: "24-hour time",
          statement:
            "For p.m. hours after noon, add 12 to the 12-hour clock hour.",
        },
      ],
      [
        {
          working: "$6+12=18$.",
          reasoning: "6 p.m. is six hours after noon, which is hour 18.",
          marks: "B1",
        },
      ],
      "18:25",
    ),
    question(
      "g7xb-time-clock-2",
      "standard",
      2,
      "A school bus leaves at 08:35 and reaches the museum at 10:05. How long is the journey?",
      { type: "numeric", value: 90, unit: "minutes" },
      [
        {
          kind: "principle",
          title: "Elapsed time",
          statement:
            "Elapsed time is found by counting forward from departure to arrival.",
        },
      ],
      [
        {
          working: "08:35 to 09:35 is 1 hour.",
          reasoning: "Count to the next same minute to make a full hour.",
          marks: "M1",
        },
        {
          working: "09:35 to 10:05 is 30 minutes; total = 90 minutes.",
          reasoning: "Add 60 and 30 minutes to obtain the full journey time.",
          marks: "A1",
        },
      ],
      "1 hour 30 minutes",
    ),
    question(
      "g7xb-time-clock-3",
      "standard",
      2,
      "A ferry timetable lists departure at 22:40 and arrival at 00:15 the next day. Find the travel time.",
      { type: "numeric", value: 95, unit: "minutes" },
      [
        {
          kind: "convention",
          title: "Midnight",
          statement:
            "After 23:59, the 24-hour clock continues at 00:00 on the next day.",
        },
      ],
      [
        {
          working: "22:40 to 24:00 is 1 hour 20 minutes.",
          reasoning:
            "Count the remaining time to midnight on the departure day.",
          marks: "M1",
        },
        {
          working: "00:00 to 00:15 is 15 minutes; total = 95 minutes.",
          reasoning:
            "Add the time after midnight to 80 minutes before midnight.",
          marks: "A1",
        },
      ],
      "1 hour 35 minutes",
    ),
    question(
      "g7xb-time-clock-4",
      "advanced",
      3,
      "A school trip timetable shows the bus leaving at 07:48, reaching a stop at 09:05, leaving that stop at 09:22 and arriving at the destination at 10:10. How long is the total journey time, and how long is the stop?",
      {
        type: "text",
        accepted: [
          "2 hours 22 minutes total; 17 minutes stop",
          "142 minutes total; 17 minutes stop",
          "journey 2 h 22 min; stop 17 min",
        ],
      },
      [
        {
          kind: "principle",
          title: "Elapsed time",
          statement:
            "For each interval, count forward from its starting time to its ending time.",
        },
      ],
      [
        {
          working: "07:48 to 10:10 = 2 hours 22 minutes.",
          reasoning:
            "The total trip duration uses the first departure and final arrival, including the stop.",
          marks: "M1",
        },
        {
          working: "09:05 to 09:22 = 17 minutes.",
          reasoning:
            "The stop duration is the time between reaching and leaving the stop.",
          marks: "M1",
        },
        {
          working: "Total 142 minutes; stop 17 minutes.",
          reasoning: "Convert 2 hours 22 minutes to 142 minutes as a check.",
          marks: "A1",
        },
      ],
      "The total journey takes 2 hours 22 minutes, including a 17-minute stop.",
    ),
  ],
};

const averageSpeed: ConceptSeed = {
  slug: "average-speed-for-whole-journeys",
  title: "Average speed for whole journeys",
  summary:
    "Calculate average speed by dividing the total distance by the total elapsed travel time.",
  lesson: {
    objectives: [
      "Distinguish average speed from the speeds on separate stages",
      "Find total distance and elapsed time",
      "Calculate average speed with consistent units",
    ],
    explanation: [
      "Average speed describes the whole journey. It is total distance divided by total elapsed time, not usually the arithmetic average of the stage speeds. A longer time spent moving slowly affects the overall average more.",
      "For a journey with several stages, add the distances and add the times first. Convert minutes to hours if the answer is required in km/h, then divide total kilometres by total hours.",
      "If the question includes a stop, include it in the elapsed time only when it says total journey time or does not exclude stops. State the unit because km divided by hours gives km/h.",
    ],
    keyFacts: [
      {
        title: "Average speed",
        statement: "Average speed = total distance $\\div$ total elapsed time.",
      },
      {
        title: "Several stages",
        statement: "Add the stage distances and stage times before dividing.",
      },
    ],
    workedExample: {
      problem:
        "A van travels 120 km in 2 hours and then 60 km in 1 hour. Find its average speed for the whole journey.",
      steps: [
        "Total distance $=120+60=180$ km.",
        "Total time $=2+1=3$ h.",
        "Average speed $=180\\div3=60$ km/h.",
      ],
      answer: "60 km/h",
    },
    commonMistakes: [
      "Taking the simple mean of the stage speeds when times differ",
      "Dividing only one stage's distance by the total time",
      "Combining hours and minutes without conversion",
    ],
    realLifeLink:
      "Average speed helps a family estimate road-trip progress across different road conditions.",
  },
  questions: [
    question(
      "g7xb-avspeed-1",
      "foundation",
      1,
      "A cyclist travels 30 km in 2 hours. What is the average speed?",
      {
        type: "mcq",
        options: ["15 km/h", "28 km/h", "32 km/h", "60 km/h"],
        correctIndex: 0,
      },
      [
        {
          kind: "formula",
          title: "Average speed",
          statement: "Average speed = total distance divided by total time.",
        },
      ],
      [
        {
          working: "$30\\div2=15$ km/h.",
          reasoning: "Divide the distance travelled by the elapsed time.",
          marks: "B1",
        },
      ],
      "15 km/h",
    ),
    question(
      "g7xb-avspeed-2",
      "standard",
      2,
      "A matatu travels 90 km in 1.5 hours. Find its average speed.",
      { type: "numeric", value: 60, unit: "km/h" },
      [
        {
          kind: "formula",
          title: "Average speed",
          statement: "$v=\\frac{d}{t}$.",
        },
      ],
      [
        {
          working: "$v=90\\div1.5$.",
          reasoning:
            "Use distance divided by elapsed time with kilometres and hours.",
          marks: "M1",
        },
        {
          working: "$v=60$ km/h.",
          reasoning: "The units are kilometres per hour.",
          marks: "A1",
        },
      ],
      "60 km/h",
    ),
    question(
      "g7xb-avspeed-3",
      "standard",
      2,
      "A learner cycles 12 km in 40 minutes. Find the average speed in km/h.",
      { type: "numeric", value: 18, unit: "km/h" },
      [
        {
          kind: "convention",
          title: "Time conversion",
          statement:
            "60 minutes = 1 hour; convert time to hours for a speed in km/h.",
        },
        {
          kind: "formula",
          title: "Average speed",
          statement: "$v=\\frac{d}{t}$.",
        },
      ],
      [
        {
          working: "40 minutes $=\\frac{2}{3}$ hour.",
          reasoning:
            "Express the time in hours to match the requested speed unit.",
          marks: "M1",
        },
        {
          working: "$12\\div\\frac{2}{3}=18$ km/h.",
          reasoning:
            "Dividing by two-thirds is equivalent to multiplying by three-halves.",
          marks: "A1",
        },
      ],
      "18 km/h",
    ),
    question(
      "g7xb-avspeed-4",
      "advanced",
      3,
      "A bus travels 80 km in 1 hour, stops for 30 minutes, then travels 40 km in 1 hour. Find its average speed for the entire journey including the stop.",
      { type: "numeric", value: 48, unit: "km/h" },
      [
        {
          kind: "formula",
          title: "Average speed",
          statement:
            "Average speed is total distance divided by total elapsed time.",
        },
        {
          kind: "convention",
          title: "Stop included",
          statement:
            "When the problem says to include a stop, its duration is part of total elapsed time.",
        },
      ],
      [
        {
          working: "Total distance $=80+40=120$ km.",
          reasoning: "Add distances from both travel stages.",
          marks: "M1",
        },
        {
          working: "Total time $=1+0.5+1=2.5$ h.",
          reasoning: "Include the 30-minute stop as half an hour.",
          marks: "M1",
        },
        {
          working: "$120\\div2.5=48$ km/h.",
          reasoning:
            "Divide the whole distance by all elapsed time, including the stop.",
          marks: "A1",
        },
      ],
      "48 km/h",
    ),
  ],
};

const celsiusConversionAndNegativeTemperatures: ConceptSeed = {
  slug: "celsius-conversion-and-negative-temperatures",
  title: "Celsius conversion and negative temperatures",
  summary:
    "Convert Celsius readings to Fahrenheit and compare temperatures or changes across zero.",
  lesson: {
    objectives: [
      "Use the Celsius–Fahrenheit conversion rule",
      "Calculate temperature differences across zero",
      "Distinguish a temperature reading from a temperature change",
    ],
    explanation: [
      "Celsius readings can be negative, with zero separating temperatures above and below freezing. On a number line, moving to a greater temperature is moving right; the difference between two readings is their distance apart, so it is never negative.",
      "A Celsius temperature can be converted to Fahrenheit using $F=\\frac{9}{5}C+32$. Multiply the Celsius value by $\\frac{9}{5}$, then add 32. Use brackets when $C$ is negative so the multiplication is done before adding.",
      "A change in temperature is the final reading minus the initial reading. For example, moving from $-5$°C to $3$°C is an increase of 8°C, not 2°C, because the interval crosses zero.",
    ],
    keyFacts: [
      { title: "Celsius to Fahrenheit", statement: "$F=\\frac{9}{5}C+32$." },
      {
        title: "Temperature difference",
        statement:
          "Difference = absolute distance between the two readings on the number line.",
      },
    ],
    workedExample: {
      problem: "Convert 20°C to Fahrenheit.",
      steps: ["$F=\\frac{9}{5}\\times20+32$", "$F=36+32=68$°F"],
      answer: "68°F",
    },
    commonMistakes: [
      "Adding 32 before multiplying by $\\frac{9}{5}$",
      "Ignoring the negative sign in Celsius",
      "Subtracting temperatures without considering which reading is higher",
    ],
    realLifeLink:
      "Weather reports and some appliance instructions use different temperature scales, so conversion supports accurate interpretation.",
  },
  questions: [
    question(
      "g7xb-temp-convert-1",
      "foundation",
      1,
      "Convert 0°C to Fahrenheit using $F=\\frac{9}{5}C+32$.",
      {
        type: "mcq",
        options: ["0°F", "32°F", "9°F", "212°F"],
        correctIndex: 1,
      },
      [
        {
          kind: "formula",
          title: "Celsius to Fahrenheit",
          statement: "$F=\\frac{9}{5}C+32$.",
        },
      ],
      [
        {
          working: "$F=\\frac{9}{5}\\times0+32=32$°F.",
          reasoning: "Substitute zero Celsius into the stated conversion rule.",
          marks: "B1",
        },
      ],
      "32°F",
    ),
    question(
      "g7xb-temp-convert-2",
      "standard",
      2,
      "Convert 25°C to Fahrenheit using $F=\\frac{9}{5}C+32$.",
      { type: "numeric", value: 77, unit: "°F" },
      [
        {
          kind: "formula",
          title: "Celsius to Fahrenheit",
          statement: "$F=\\frac{9}{5}C+32$.",
        },
      ],
      [
        {
          working: "$F=\\frac{9}{5}\\times25+32$.",
          reasoning:
            "Substitute 25 for Celsius and multiply by $\\frac{9}{5}$ first.",
          marks: "M1",
        },
        {
          working: "$F=45+32=77$°F.",
          reasoning: "Add 32 after the multiplication.",
          marks: "A1",
        },
      ],
      "77°F",
    ),
    question(
      "g7xb-temp-convert-3",
      "standard",
      2,
      "Find the temperature rise from -7°C to 5°C.",
      { type: "numeric", value: 12, unit: "°C" },
      [
        {
          kind: "principle",
          title: "Temperature difference",
          statement: "The rise is the final reading minus the initial reading.",
        },
      ],
      [
        {
          working: "$5-(-7)=5+7$.",
          reasoning:
            "Subtracting a negative is equivalent to adding its positive distance from zero.",
          marks: "M1",
        },
        {
          working: "Rise = 12°C.",
          reasoning: "The readings are 12 degrees apart on the Celsius scale.",
          marks: "A1",
        },
      ],
      "12°C",
    ),
    question(
      "g7xb-temp-convert-4",
      "advanced",
      3,
      "At dawn a mountain station is at -4°C. By afternoon its temperature is 9°C warmer. Find the afternoon temperature, then convert it to Fahrenheit.",
      {
        type: "text",
        accepted: [
          "5°C; 41°F",
          "5 degrees celsius; 41 degrees fahrenheit",
          "5 c; 41 f",
        ],
      },
      [
        {
          kind: "principle",
          title: "Temperature increase",
          statement: "Add the temperature rise to the initial reading.",
        },
        {
          kind: "formula",
          title: "Celsius to Fahrenheit",
          statement: "$F=\\frac{9}{5}C+32$.",
        },
      ],
      [
        {
          working: "$-4+9=5$°C.",
          reasoning: "A rise moves 9 degrees up the Celsius number line.",
          marks: "M1",
        },
        {
          working: "$F=\\frac{9}{5}\\times5+32$.",
          reasoning:
            "Substitute the afternoon Celsius reading in the conversion formula.",
          marks: "M1",
        },
        {
          working: "$F=9+32=41$°F.",
          reasoning: "Complete the conversion in the required order.",
          marks: "A1",
        },
      ],
      "Afternoon temperature: 5°C, which is 41°F.",
    ),
  ],
};

export const measurementConcepts = {
  "pythagorean-relationship": [pythagoreanTriples],
  length: [circumference],
  area: [areaOfTriangleAndParallelogram, areaOfTrapeziumsAndRhombuses],
  money: [profitLossAndDiscount, commissionBillsAndPostalCharges],
  "time-distance-and-speed": [timeAndTimetables, averageSpeed],
  temperature: [celsiusConversionAndNegativeTemperatures],
} satisfies Record<string, ConceptSeed[]>;
