import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table } from "../../_bulk.ts";

export const maths3ExpandC: StrandSeed = {
  slug: "algebra-and-geometry",
  title: "Algebra and Geometry",
  subStrands: [
    {
      slug: "algebra-and-patterns",
      title: "Algebra and Patterns",
      description:
        "Find and extend number patterns, use algebraic rules and solve for missing numbers in simple equations.",
      concepts: [
        makeConcept({
          slug: "number-patterns",
          title: "Number Patterns",
          summary:
            "Recognise number patterns, describe the rule and find missing or next terms.",
          principles: [
            {
              kind: "definition",
              title: "Number pattern",
              statement:
                "A number pattern is a list of numbers that follows a rule, such as adding the same number each time or doubling.",
            },
            {
              kind: "convention",
              title: "Pattern rule",
              statement:
                "To describe a pattern, say what changes each step: 'add 5' or 'multiply by 2'. To extend it, apply the rule to the last term.",
            },
          ],
          lesson: {
            objectives: [
              "Identify the rule of a number pattern",
              "Find the next term and missing terms",
              "Create your own number pattern from a rule",
            ],
            explanation: [
              "A pattern repeats a rule: 2, 4, 6, 8 adds 2 each time; 3, 6, 12, 24 doubles each time. First find the rule by comparing neighbouring terms.",
              "Once you know the rule, apply it to any term. If a term is missing in the middle, work forwards from the term before it or backwards from the term after it.",
              "Patterns can grow (add or multiply) or shrink (subtract or divide). For example, 50, 45, 40, 35 subtracts 5 each time.",
            ],
            keyFacts: [
              {
                title: "Check the rule",
                statement:
                  "Subtract two neighbouring terms to test an 'add' or 'subtract' rule; divide them to test a 'multiply' or 'divide' rule.",
              },
              {
                title: "Middle gaps",
                statement:
                  "For a missing middle term, add the rule to the term before it, or subtract the rule from the term after it — both should give the same answer.",
              },
            ],
            workedExample: {
              problem: "Find the missing number: 7, 14, ?, 28, 35.",
              steps: [
                "14 - 7 = 7 and 35 - 28 = 7, so the rule is add 7.",
                "14 + 7 = 21, so the missing number is 21.",
              ],
              answer: "21",
            },
            commonMistakes: [
              "Guessing the next number by adding 1 instead of finding the real rule",
              "Using the rule on the wrong term when a middle term is missing",
              "Assuming every pattern adds — some multiply or divide",
            ],
            realLifeLink:
              "Patterns appear in skip counting, beadwork designs, tile arrangements and saving money each week.",
            diagrams: [
              table(
                ["Pattern", "Rule", "Next term"],
                [
                  ["2, 4, 6, 8, ...", "add 2", "10"],
                  ["5, 10, 15, 20, ...", "add 5", "25"],
                  ["3, 6, 12, 24, ...", "multiply by 2", "48"],
                  ["50, 45, 40, 35, ...", "subtract 5", "30"],
                ],
                "Common number patterns",
              ),
            ],
          },
          questions: [
            q1(
              "m3c-patterns-01",
              "foundation",
              "What is the next number in the pattern 2, 4, 6, 8, ...?",
              num(10),
              "10",
              ["The pattern adds 2 each time, so 8 + 2 = 10."],
            ),
            q1(
              "m3c-patterns-02",
              "foundation",
              "What is the next number in the pattern 5, 10, 15, 20, ...?",
              num(25),
              "25",
              ["The pattern adds 5 each time, so 20 + 5 = 25."],
            ),
            q1(
              "m3c-patterns-03",
              "foundation",
              "What is the next number in the pattern 3, 6, 9, 12, ...?",
              num(15),
              "15",
              ["The pattern adds 3 each time, so 12 + 3 = 15."],
            ),
            q1(
              "m3c-patterns-04",
              "foundation",
              "What is the next number in the pattern 1, 3, 5, 7, ...?",
              num(9),
              "9",
              ["The pattern adds 2 each time, so 7 + 2 = 9."],
            ),
            q1(
              "m3c-patterns-05",
              "foundation",
              "What is the next number in the pattern 10, 20, 30, 40, ...?",
              num(50),
              "50",
              ["The pattern adds 10 each time, so 40 + 10 = 50."],
            ),
            q1(
              "m3c-patterns-06",
              "foundation",
              "What is the next number in the pattern 20, 18, 16, 14, ...?",
              num(12),
              "12",
              ["The pattern subtracts 2 each time, so 14 - 2 = 12."],
            ),
            q1(
              "m3c-patterns-07",
              "foundation",
              "Which rule describes the pattern 4, 8, 12, 16, ...?",
              mcq(["Add 2 each time", "Add 4 each time", "Multiply by 4", "Subtract 4 each time"], 1),
              "Add 4 each time",
              ["Each term is 4 more than the previous one."],
            ),
            q1(
              "m3c-patterns-08",
              "standard",
              "Find the missing number: 7, 14, ?, 28, 35.",
              num(21),
              "21",
              ["The rule is add 7, so 14 + 7 = 21."],
            ),
            q1(
              "m3c-patterns-09",
              "standard",
              "Find the missing number: 50, 45, 40, ?, 30.",
              num(35),
              "35",
              ["The rule is subtract 5, so 40 - 5 = 35."],
            ),
            q1(
              "m3c-patterns-10",
              "standard",
              "What is the next number in the pattern 5, 9, 13, 17, ...?",
              num(21),
              "21",
              ["The rule is add 4, so 17 + 4 = 21."],
            ),
            q1(
              "m3c-patterns-11",
              "standard",
              "What is the next number in the pattern 100, 90, 80, 70, ...?",
              num(60),
              "60",
              ["The rule is subtract 10, so 70 - 10 = 60."],
            ),
            q1(
              "m3c-patterns-12",
              "standard",
              "Which set continues the pattern 3, 6, 9, 12?",
              mcq(["14, 16, 18", "15, 18, 21", "13, 15, 17", "16, 20, 24"], 1),
              "15, 18, 21",
              ["The rule is add 3, so 12 + 3 = 15, 15 + 3 = 18, 18 + 3 = 21."],
            ),
            q1(
              "m3c-patterns-13",
              "standard",
              "What is the next number in the pattern 2, 4, 8, 16, ...?",
              num(32),
              "32",
              ["Each term doubles, so 16 × 2 = 32."],
            ),
            q1(
              "m3c-patterns-16",
              "standard",
              "What is the next number in the pattern 96, 48, 24, 12, ...?",
              num(6),
              "6",
              ["Each term is halved, so 12 ÷ 2 = 6."],
            ),
            q1(
              "m3c-patterns-17",
              "standard",
              "Find the missing number: 1, 4, 9, 16, ...",
              num(25),
              "25",
              ["These are square numbers: 1×1, 2×2, 3×3, 4×4, so next is 5×5 = 25."],
            ),
            q1(
              "m3c-patterns-18",
              "advanced",
              "A pattern goes 1, 2, 4, 7, 11, ... where the amount added increases by 1 each time (add 1, then 2, then 3, then 4). What is the next number?",
              num(16),
              "16",
              ["The next step adds 5: 11 + 5 = 16."],
            ),
            q1(
              "m3c-patterns-19",
              "advanced",
              "Kamau counts down by 9s from 99: 99, 90, 81, 72, ... What is the next number?",
              num(63),
              "63",
              ["The rule is subtract 9, so 72 - 9 = 63."],
            ),
            q1(
              "m3c-patterns-20",
              "advanced",
              "Find the missing number: 2, 5, 11, 23, 47, ...",
              num(95),
              "95",
              ["Each term doubles and adds 1: 2×2+1=5, 5×2+1=11, 11×2+1=23, 23×2+1=47, so 47×2+1=95."],
            ),
          ],
        }),
        makeConcept({
          slug: "missing-numbers",
          title: "Missing Numbers and Simple Equations",
          summary:
            "Use inverse operations to find missing numbers in addition, subtraction, multiplication and division problems.",
          principles: [
            {
              kind: "definition",
              title: "Missing number",
              statement:
                "A missing number is an unknown value shown as ? that makes an equation true. Addition and subtraction are opposites, as are multiplication and division.",
            },
            {
              kind: "convention",
              title: "Inverse operations",
              statement:
                "To undo addition use subtraction; to undo subtraction use addition; to undo multiplication use division; to undo division use multiplication.",
            },
          ],
          lesson: {
            objectives: [
              "Find a missing number in addition and subtraction sentences",
              "Find a missing number in multiplication and division sentences",
              "Solve two-step problems with a missing number",
            ],
            explanation: [
              "For 5 + ? = 9, ask what added to 5 gives 9: 9 - 5 = 4, so ? = 4. For ? - 7 = 5, work backwards: 5 + 7 = 12.",
              "For ? × 4 = 24, divide: 24 ÷ 4 = 6. For ? ÷ 3 = 7, multiply: 7 × 3 = 21.",
              "Two-step problems need the inverse operations in reverse order. For ? × 3 + 2 = 14, first undo +2 (14 - 2 = 12), then undo ×3 (12 ÷ 3 = 4).",
            ],
            keyFacts: [
              {
                title: "Opposite operations",
                statement:
                  "Addition ↔ subtraction and multiplication ↔ division are inverse pairs — one undoes the other.",
              },
              {
                title: "Reverse order",
                statement:
                  "In a two-step equation, undo the last operation first, working backwards to the missing number.",
              },
            ],
            workedExample: {
              problem: "Find ?: ? ÷ 6 = 8.",
              steps: [
                "Division is undone by multiplication.",
                "? = 8 × 6 = 48.",
              ],
              answer: "48",
            },
            commonMistakes: [
              "Using the same operation instead of the inverse (adding when you should subtract)",
              "Undoing operations in the wrong order in two-step problems",
              "Forgetting that ? - 7 = 5 means ? = 5 + 7, not 5 - 7",
            ],
            realLifeLink:
              "Missing numbers appear when working out how many items fit in a box, how much money is needed, or balancing a scale.",
            diagrams: [
              table(
                ["Equation", "Inverse operation", "Missing number"],
                [
                  ["5 + ? = 9", "subtract", "4"],
                  ["? - 7 = 5", "add", "12"],
                  ["? × 4 = 24", "divide", "6"],
                  ["? ÷ 3 = 7", "multiply", "21"],
                ],
                "Finding missing numbers",
              ),
            ],
          },
          questions: [
            q1(
              "m3c-missing-01",
              "foundation",
              "What is the missing number: 5 + ? = 9?",
              num(4),
              "4",
              ["9 - 5 = 4."],
            ),
            q1(
              "m3c-missing-02",
              "foundation",
              "What is the missing number: ? - 7 = 5?",
              num(12),
              "12",
              ["5 + 7 = 12."],
            ),
            q1(
              "m3c-missing-03",
              "foundation",
              "What is the missing number: ? × 3 = 18?",
              num(6),
              "6",
              ["18 ÷ 3 = 6."],
            ),
            q1(
              "m3c-missing-04",
              "foundation",
              "What is the missing number: ? ÷ 4 = 6?",
              num(24),
              "24",
              ["6 × 4 = 24."],
            ),
            q1(
              "m3c-missing-05",
              "foundation",
              "What is the missing number: 8 + ? = 15?",
              num(7),
              "7",
              ["15 - 8 = 7."],
            ),
            q1(
              "m3c-missing-06",
              "foundation",
              "What is the missing number: 20 - ? = 13?",
              num(7),
              "7",
              ["20 - 13 = 7."],
            ),
            q1(
              "m3c-missing-07",
              "foundation",
              "What is the missing number: ? × 5 = 35?",
              num(7),
              "7",
              ["35 ÷ 5 = 7."],
            ),
            q1(
              "m3c-missing-08",
              "standard",
              "What is the missing number: ? + 25 = 60?",
              num(35),
              "35",
              ["60 - 25 = 35."],
            ),
            q1(
              "m3c-missing-10",
              "standard",
              "What is the missing number: 9 × ? = 54?",
              num(6),
              "6",
              ["54 ÷ 9 = 6."],
            ),
            q1(
              "m3c-missing-12",
              "standard",
              "If ? ÷ 8 = 7, what is the value of ?",
              text(["56"]),
              "56",
              ["? = 7 × 8 = 56."],
            ),
            q1(
              "m3c-missing-13",
              "standard",
              "Amina has some oranges. She shares them equally among 6 children and each gets 5. How many oranges did she have?",
              num(30, "oranges"),
              "30 oranges",
              ["Total = 6 × 5 = 30."],
            ),
            q1(
              "m3c-missing-14",
              "standard",
              "What is the missing number: ? × 6 + 4 = 40?",
              num(6),
              "6",
              ["Undo +4: 40 - 4 = 36. Undo ×6: 36 ÷ 6 = 6."],
            ),
            q1(
              "m3c-missing-15",
              "standard",
              "What is the missing number: ? ÷ 5 - 3 = 7?",
              num(50),
              "50",
              ["Undo -3: 7 + 3 = 10. Undo ÷5: 10 × 5 = 50."],
            ),
            q1(
              "m3c-missing-16",
              "standard",
              "Kamau thinks of a number, multiplies it by 4 and gets 48. What number did he think of?",
              num(12),
              "12",
              ["48 ÷ 4 = 12."],
            ),
            q1(
              "m3c-missing-17",
              "standard",
              "What is the missing number: 7 × ? - 10 = 25?",
              num(5),
              "5",
              ["Undo -10: 25 + 10 = 35. Undo ×7: 35 ÷ 7 = 5."],
            ),
            q1(
              "m3c-missing-18",
              "advanced",
              "Wanjiru buys ? packets of biscuits at KSh 20 each and pays KSh 20 for a drink. The total is KSh 140. Find ?. (Write the equation as ? × 20 + 20 = 140.)",
              num(6, "packets"),
              "6 packets",
              ["Undo +20: 140 - 20 = 120. Undo ×20: 120 ÷ 20 = 6."],
            ),
            q1(
              "m3c-missing-19",
              "advanced",
              "Find the missing number: 3 × ? + 7 = 34.",
              num(9),
              "9",
              ["Undo +7: 34 - 7 = 27. Undo ×3: 27 ÷ 3 = 9."],
            ),
            bq({
              key: "m3c-missing-20",
              difficulty: "advanced",
              prompt:
                "A number is divided by 6, then 8 is added to the answer, giving 20. Find the original number.",
              answer: num(72),
              finalAnswer: "72",
              steps: [
                ["Write the sentence: ? ÷ 6 + 8 = 20.", "Translate the words into an equation.", "M1"],
                ["Undo the +8 first: 20 - 8 = 12.", "Subtract 8 from both sides.", "M1"],
                ["Undo the ÷6: 12 × 6 = 72.", "Multiply by 6 to find the original number.", "A1"],
              ],
              notes: [
                "Check: 72 ÷ 6 = 12, and 12 + 8 = 20. Correct.",
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "geometry",
      title: "Geometry",
      description:
        "Measure perimeter and area of rectangles, and identify 2D shapes using their properties and lines of symmetry.",
      concepts: [
        makeConcept({
          slug: "area-and-perimeter",
          title: "Area and Perimeter",
          summary:
            "Find the perimeter and area of rectangles and simple shapes using standard units.",
          principles: [
            {
              kind: "definition",
              title: "Perimeter",
              statement:
                "Perimeter is the total distance around the outside of a shape. For a rectangle, perimeter = length + width + length + width, or 2 × (length + width).",
            },
            {
              kind: "definition",
              title: "Area",
              statement:
                "Area is the amount of surface a shape covers, measured in square units (cm², m²). The area of a rectangle = length × width.",
            },
          ],
          lesson: {
            objectives: [
              "Find the perimeter of a rectangle and other shapes",
              "Find the area of rectangles by counting squares and by multiplying",
              "Solve problems using perimeter and area together",
            ],
            explanation: [
              "Perimeter adds the lengths of all sides. A 5 cm by 3 cm rectangle has perimeter 5 + 3 + 5 + 3 = 16 cm. Remember to add all four sides.",
              "Area counts the squares that fit inside a shape. For a rectangle, area = length × width: a 5 cm by 3 cm rectangle has area 15 cm².",
              "Perimeter is measured in units like cm or m; area is measured in square units like cm² or m². Do not mix them up.",
            ],
            keyFacts: [
              {
                title: "Perimeter formula",
                statement: "Rectangle perimeter = 2 × (length + width).",
              },
              {
                title: "Area formula",
                statement: "Rectangle area = length × width, in square units.",
              },
            ],
            workedExample: {
              problem:
                "A garden is 8 m long and 5 m wide. Find its perimeter and area.",
              steps: [
                "Perimeter = 2 × (8 + 5) = 2 × 13 = 26 m.",
                "Area = 8 × 5 = 40 m².",
              ],
              answer: "Perimeter 26 m; area 40 m²",
            },
            commonMistakes: [
              "Adding only two sides for perimeter instead of all four",
              "Giving area in cm instead of cm² (square units)",
              "Using perimeter formula when the question asks for area",
            ],
            realLifeLink:
              "Perimeter is used for fencing a field or edging a page; area is used for carpet, tiles, paint and land measurement.",
            diagrams: [
              table(
                ["Rectangle", "Length", "Width", "Perimeter", "Area"],
                [
                  ["A", "5 cm", "3 cm", "16 cm", "15 cm²"],
                  ["B", "8 m", "4 m", "24 m", "32 m²"],
                  ["C", "10 cm", "6 cm", "32 cm", "60 cm²"],
                ],
                "Perimeter and area of rectangles",
              ),
            ],
          },
          questions: [
            q1(
              "m3c-area-01",
              "foundation",
              "What is the perimeter of a rectangle 5 cm long and 3 cm wide?",
              num(16, "cm"),
              "16 cm",
              ["5 + 3 + 5 + 3 = 16 cm."],
            ),
            q1(
              "m3c-area-02",
              "foundation",
              "What is the perimeter of a square with sides of 4 cm?",
              num(16, "cm"),
              "16 cm",
              ["4 × 4 = 16 cm."],
            ),
            q1(
              "m3c-area-03",
              "foundation",
              "What is the area of a rectangle 6 cm long and 2 cm wide?",
              num(12, "cm²"),
              "12 cm²",
              ["Area = 6 × 2 = 12 cm²."],
            ),
            q1(
              "m3c-area-04",
              "foundation",
              "A shape is covered by exactly 9 squares of 1 cm² each. What is its area?",
              num(9, "cm²"),
              "9 cm²",
              ["Area is the number of square units covering the shape: 9 cm²."],
            ),
            q1(
              "m3c-area-05",
              "foundation",
              "What is the perimeter of a rectangle 7 m long and 2 m wide?",
              num(18, "m"),
              "18 m",
              ["7 + 2 + 7 + 2 = 18 m."],
            ),
            q1(
              "m3c-area-06",
              "foundation",
              "What is the area of a square with sides of 5 cm?",
              num(25, "cm²"),
              "25 cm²",
              ["Area = 5 × 5 = 25 cm²."],
            ),
            q1(
              "m3c-area-07",
              "foundation",
              "The perimeter is the distance around a shape. What is area?",
              mcq(
                ["The distance around a shape", "The amount of surface a shape covers", "The number of sides", "The length of one side"],
                1,
              ),
              "The amount of surface a shape covers",
              ["Area measures the surface covered, in square units."],
            ),
            q1(
              "m3c-area-09",
              "standard",
              "Find the area of a rectangle 8 m long and 3 m wide.",
              num(24, "m²"),
              "24 m²",
              ["Area = 8 × 3 = 24 m²."],
            ),
            q1(
              "m3c-area-10",
              "standard",
              "A rectangle has an area of 20 cm² and a width of 4 cm. What is its length?",
              num(5, "cm"),
              "5 cm",
              ["Length = area ÷ width = 20 ÷ 4 = 5 cm."],
            ),
            q1(
              "m3c-area-11",
              "standard",
              "A rectangle has a perimeter of 20 cm and a length of 6 cm. What is its width?",
              num(4, "cm"),
              "4 cm",
              ["2 × (6 + w) = 20, so 6 + w = 10, so w = 4 cm."],
            ),
            q1(
              "m3c-area-12",
              "standard",
              "Which unit is used for measuring area?",
              mcq(["cm", "cm²", "cm³", "metres"], 1),
              "cm²",
              ["Area is measured in square units such as cm² or m²."],
            ),
            q1(
              "m3c-area-13",
              "standard",
              "A rectangular field is 15 m long and 10 m wide. How much fencing is needed to go all the way around it?",
              num(50, "m"),
              "50 m",
              ["Fencing goes around the perimeter: 2 × (15 + 10) = 50 m."],
            ),
            q1(
              "m3c-area-14",
              "standard",
              "A rectangle is 12 cm long and 5 cm wide. Find both its perimeter and its area.",
              mcq(
                ["Perimeter 34 cm, area 60 cm²", "Perimeter 60 cm, area 34 cm²", "Perimeter 17 cm, area 60 cm²", "Perimeter 34 cm, area 17 cm²"],
                0,
              ),
              "Perimeter 34 cm, area 60 cm²",
              ["Perimeter = 2 × (12 + 5) = 34 cm; area = 12 × 5 = 60 cm²."],
            ),
            q1(
              "m3c-area-16",
              "standard",
              "Two rectangles both have area 24 cm². Rectangle A is 8 cm × 3 cm; rectangle B is 6 cm × 4 cm. Which statement is true?",
              mcq(
                ["A has the bigger perimeter", "B has the bigger perimeter", "Both have the same perimeter", "Neither has a perimeter"],
                0,
              ),
              "A has the bigger perimeter",
              ["A perimeter = 2 × (8 + 3) = 22 cm; B perimeter = 2 × (6 + 4) = 20 cm."],
            ),
            q1(
              "m3c-area-17",
              "standard",
              "A classroom floor is 9 m by 7 m. How many square metres of carpet are needed to cover it?",
              num(63, "m²"),
              "63 m²",
              ["Area = 9 × 7 = 63 m²."],
            ),
            q1(
              "m3c-area-18",
              "advanced",
              "A rectangle has perimeter 30 cm and width 5 cm. Find its area.",
              num(50, "cm²"),
              "50 cm²",
              ["Length = (30 ÷ 2) - 5 = 15 - 5 = 10 cm. Area = 10 × 5 = 50 cm²."],
            ),
            q1(
              "m3c-area-19",
              "advanced",
              "A farmer wants to fence a rectangular plot of land 40 m long and 25 m wide. Fencing costs KSh 50 per metre. What is the total cost of the fencing?",
              num(6500, "shillings"),
              "KSh 6,500",
              ["Perimeter = 2 × (40 + 25) = 130 m. Cost = 130 × 50 = KSh 6,500."],
            ),
            bq({
              key: "m3c-area-20",
              difficulty: "advanced",
              prompt:
                "An L-shaped flower bed is made by joining a 6 m by 4 m rectangle and a 3 m by 2 m rectangle along one full side, so the total shape covers both rectangles with no overlap. Find the total area of the flower bed.",
              answer: num(30, "m²"),
              finalAnswer: "30 m²",
              steps: [
                ["Area of first rectangle: 6 × 4 = 24 m².", "Multiply length by width.", "M1"],
                ["Area of second rectangle: 3 × 2 = 6 m².", "Multiply length by width.", "M1"],
                ["Total area: 24 + 6 = 30 m².", "Add the two areas since there is no overlap.", "A1"],
              ],
              notes: ["Accept splitting the shape into any two rectangles that tile it."],
            }),
          ],
        }),
        makeConcept({
          slug: "shapes-and-symmetry",
          title: "2D Shapes and Symmetry",
          summary:
            "Name and classify 2D shapes by their sides and angles, and identify lines of symmetry.",
          principles: [
            {
              kind: "definition",
              title: "2D shapes",
              statement:
                "2D shapes are flat shapes. A triangle has 3 sides, a quadrilateral has 4 sides, and a pentagon has 5 sides. Circles have no straight sides.",
            },
            {
              kind: "definition",
              title: "Symmetry",
              statement:
                "A line of symmetry divides a shape into two matching halves. A square has 4 lines of symmetry; a rectangle has 2; an equilateral triangle has 3.",
            },
          ],
          lesson: {
            objectives: [
              "Name 2D shapes by their number of sides",
              "Classify shapes using properties such as equal sides and right angles",
              "Identify lines of symmetry in shapes and everyday objects",
            ],
            explanation: [
              "Shapes are named by their sides: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), octagon (8). Within quadrilaterals: a square has 4 equal sides and 4 right angles; a rectangle has 4 right angles but only opposite sides equal; a rhombus has 4 equal sides.",
              "A line of symmetry is a fold line that makes both halves match exactly. A square folds into halves 4 different ways; a rectangle only 2 ways (not along the diagonals); a circle has infinite lines of symmetry.",
              "Everyday objects show symmetry: butterflies, leaves, doors and the letter H all have at least one line of symmetry.",
            ],
            keyFacts: [
              {
                title: "Side counts",
                statement:
                  "Triangle = 3 sides, quadrilateral = 4, pentagon = 5, hexagon = 6, octagon = 8.",
              },
              {
                title: "Symmetry lines",
                statement:
                  "Square = 4, rectangle = 2, equilateral triangle = 3, circle = infinite.",
              },
            ],
            workedExample: {
              problem: "How many lines of symmetry does a rectangle have?",
              steps: [
                "Fold vertically through the middle: halves match.",
                "Fold horizontally through the middle: halves match.",
                "Folding along a diagonal does not match, so the rectangle has 2 lines of symmetry.",
              ],
              answer: "2 lines of symmetry",
            },
            commonMistakes: [
              "Thinking a rectangle has 4 lines of symmetry (it has only 2)",
              "Counting the circle's 'sides' as zero and calling it a polygon",
              "Confusing a square and a rectangle — a square is a special rectangle",
            ],
            realLifeLink:
              "Symmetry appears in buildings, butterflies, traditional Kanga patterns, flags and letters of the alphabet.",
            diagrams: [
              table(
                ["Shape", "Number of sides", "Lines of symmetry"],
                [
                  ["Equilateral triangle", "3", "3"],
                  ["Square", "4", "4"],
                  ["Rectangle", "4", "2"],
                  ["Regular pentagon", "5", "5"],
                  ["Circle", "0 (curved)", "Infinite"],
                ],
                "2D shapes and symmetry",
              ),
            ],
          },
          questions: [
            q1(
              "m3c-shapes-01",
              "foundation",
              "How many sides does a triangle have?",
              num(3, "sides"),
              "3 sides",
              ["A triangle always has 3 sides."],
            ),
            q1(
              "m3c-shapes-02",
              "foundation",
              "What is the name of a shape with 5 sides?",
              mcq(["Hexagon", "Pentagon", "Octagon", "Quadrilateral"], 1),
              "Pentagon",
              ["Penta means five, so a 5-sided shape is a pentagon."],
            ),
            q1(
              "m3c-shapes-03",
              "foundation",
              "How many lines of symmetry does a square have?",
              num(4, "lines"),
              "4 lines",
              ["A square folds into matching halves 4 ways."],
            ),
            q1(
              "m3c-shapes-04",
              "foundation",
              "Which shape has 4 equal sides and 4 right angles?",
              mcq(["Rectangle", "Rhombus", "Square", "Trapezium"], 2),
              "Square",
              ["Only a square has both 4 equal sides and 4 right angles."],
            ),
            q1(
              "m3c-shapes-05",
              "foundation",
              "How many sides does a hexagon have?",
              num(6, "sides"),
              "6 sides",
              ["Hexa means six."],
            ),
            q1(
              "m3c-shapes-06",
              "foundation",
              "Which of these shapes has NO straight sides?",
              mcq(["Triangle", "Square", "Circle", "Pentagon"], 2),
              "Circle",
              ["A circle is made of one curved line, not straight sides."],
            ),
            q1(
              "m3c-shapes-07",
              "foundation",
              "A line of symmetry divides a shape into two halves that are:",
              mcq(["Different sizes", "Matching exactly", "Both circles", "Random shapes"], 1),
              "Matching exactly",
              ["Both halves must match exactly when folded."],
            ),
            q1(
              "m3c-shapes-08",
              "standard",
              "How many lines of symmetry does a rectangle have?",
              num(2, "lines"),
              "2 lines",
              ["Only vertical and horizontal folds through the middle match; the diagonals do not."],
            ),
            q1(
              "m3c-shapes-09",
              "standard",
              "Which shape has exactly 4 sides and NO right angles?",
              mcq(["Square", "Rhombus", "Rectangle", "Pentagon"], 1),
              "Rhombus",
              ["A rhombus has 4 equal sides but its angles are not right angles."],
            ),
            q1(
              "m3c-shapes-10",
              "standard",
              "Which of these letters has a line of symmetry: F, S, H, or K?",
              mcq(["F", "S", "H", "K"], 2),
              "H",
              ["H folds into matching halves vertically; F, S and K do not."],
            ),
            q1(
              "m3c-shapes-12",
              "standard",
              "Which statement about a square and a rectangle is correct?",
              mcq(
                ["A square is also a rectangle", "A rectangle is never a square", "They have different numbers of sides", "A square has no right angles"],
                0,
              ),
              "A square is also a rectangle",
              ["A square satisfies all rectangle properties: 4 sides and 4 right angles."],
            ),
            q1(
              "m3c-shapes-13",
              "standard",
              "How many vertices (corners) does a triangle have?",
              num(3, "vertices"),
              "3 vertices",
              ["A triangle has 3 corners where its sides meet."],
            ),
            q1(
              "m3c-shapes-14",
              "standard",
              "Which everyday object typically has a line of symmetry?",
              mcq(["A stone", "A butterfly", "A crumpled paper", "A pile of sand"], 1),
              "A butterfly",
              ["A butterfly's wings match exactly along its body."],
            ),
            q1(
              "m3c-shapes-15",
              "standard",
              "A shape has 6 equal sides and 6 equal angles. What is it called?",
              mcq(["Pentagon", "Hexagon", "Octagon", "Heptagon"], 1),
              "Hexagon",
              ["Six sides means hexagon; equal sides and angles make it regular."],
            ),
            q1(
              "m3c-shapes-16",
              "standard",
              "Which shape has the MOST lines of symmetry?",
              mcq(["Rectangle", "Square", "Equilateral triangle", "Circle"], 3),
              "Circle",
              ["A circle can be folded along any diameter, giving infinite lines of symmetry."],
            ),
            q1(
              "m3c-shapes-18",
              "advanced",
              "Which shape has 4 sides, 4 right angles, but only its opposite sides equal (not all four)?",
              mcq(["Square", "Rhombus", "Rectangle", "Trapezium"], 2),
              "Rectangle",
              ["A non-square rectangle has 4 right angles with only opposite sides equal."],
            ),
            q1(
              "m3c-shapes-19",
              "advanced",
              "Baraka folds a piece of paper once and the two halves match exactly. What does this show?",
              mcq(
                ["The paper has an area", "The paper has a line of symmetry", "The paper is a circle", "The paper has 4 sides"],
                1,
              ),
              "The paper has a line of symmetry",
              ["Matching halves along a fold line means the fold is a line of symmetry."],
            ),
            bq({
              key: "m3c-shapes-20",
              difficulty: "advanced",
              prompt:
                "A regular hexagon is drawn on a page. Amasia says it has 6 lines of symmetry. Akinyi says it has 3. Who is correct? Explain your answer.",
              answer: text(["Amasia is correct — a regular hexagon has 6 lines of symmetry", "Amasia", "6 lines of symmetry"]),
              finalAnswer: "Amasia is correct: a regular hexagon has 6 lines of symmetry.",
              steps: [
                ["A regular hexagon has 6 equal sides and 6 equal angles.", "Identify the properties of the shape.", "M1"],
                ["Lines of symmetry pass through opposite vertices and through the midpoints of opposite sides.", "A regular polygon with n sides has n lines of symmetry.", "M1"],
                ["6 sides → 6 lines of symmetry, so Amasia is correct.", "Compare with the number of sides.", "A1"],
              ],
              notes: [
                "Award full marks for either naming Amasia or giving '6 lines of symmetry' with correct reasoning.",
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
