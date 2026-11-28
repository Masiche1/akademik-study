import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, table, makeConcept } from "../../_bulk.ts";

export const maths6ExpandB: StrandSeed = {
  slug: "algebra-geometry-statistics",
  title: "Algebra, Geometry and Statistics",
  subStrands: [
    {
      slug: "number-and-algebra",
      title: "Number and Algebra",
      description:
        "Apply percentages to quantities and solve simple equations with one unknown.",
      concepts: [
        makeConcept({
          slug: "percentage-of-a-quantity",
          title: "Percentage of a quantity",
          summary:
            "Find a percentage of an amount, convert between percentages and decimals, and solve percentage word problems.",
          principles: [
            {
              kind: "definition",
              title: "Percent",
              statement: "$p\\% = \\frac{p}{100}$; a percentage is a number of parts per hundred.",
            },
            {
              kind: "convention",
              title: "Percentage to decimal",
              statement:
                "Divide the percentage by 100 to get a decimal; for example $25\\% = 0.25$.",
            },
            {
              kind: "law",
              title: "Percentage of a quantity",
              statement:
                "To find $p\\%$ of a quantity, multiply the quantity by $\\frac{p}{100}$ or by the matching decimal.",
            },
          ],
          lesson: {
            objectives: [
              "Explain a percentage as parts per hundred",
              "Convert percentages to decimals and vice versa",
              "Find a percentage of a given quantity",
              "Solve percentage word problems including discounts",
            ],
            explanation: [
              "A percentage means 'out of every 100'. So $30\\%$ is the same as $\\frac{30}{100}$ or $0.3$. To convert a percentage to a decimal, divide by 100; to convert a decimal to a percentage, multiply by 100.",
              "The word 'of' in a percentage problem means multiply. For example, $30\\%$ of $240$ means $0.3 \\times 240 = 72$. It is often easiest to write the percentage as a decimal first, then multiply.",
              "In shopping, a discount of $20\\%$ means the customer pays $80\\%$ of the original price. In exams, a score of $85\\%$ means the pupil earned $0.85$ of the total marks.",
            ],
            keyFacts: [
              {
                title: "Conversion",
                statement: "$p\\% = \\frac{p}{100} = 0.0p$ when $p$ is a single digit.",
              },
              {
                title: "Of means multiply",
                statement:
                  "Percentage of a quantity = percentage as a decimal × quantity.",
              },
            ],
            workedExample: {
              problem: "Find $35\\%$ of $200$.",
              steps: [
                "Convert $35\\%$ to a decimal: $35\\% = 0.35$.",
                "Multiply: $0.35 \\times 200 = 70$.",
                "State the answer: $70$.",
              ],
              answer: "70",
            },
            commonMistakes: [
              "Multiplying by 100 instead of dividing when converting a percentage to a decimal",
              "Adding the percentage to the quantity instead of finding the part",
              "Forgetting that 'of' means multiply",
            ],
            realLifeLink:
              "Percentages appear in shop discounts, exam results, mobile airtime bundles and survey results in Kenya.",
          },
          questions: [
            q1(
              "m6b-pct-01",
              "foundation",
              "Find $10\\%$ of $60$.",
              num(6),
              "6",
              ["$10\\%$ of $60 = 0.10 \\times 60 = 6$", "Percent means per hundred; ten percent of sixty is six."],
            ),
            q1(
              "m6b-pct-02",
              "foundation",
              "Find $50\\%$ of $80$.",
              num(40),
              "40",
              ["$0.5 \\times 80 = 40$", "Fifty percent is half, so half of 80 is 40."],
            ),
            q1(
              "m6b-pct-03",
              "foundation",
              "Find $25\\%$ of $80$.",
              num(20),
              "20",
              ["$0.25 \\times 80 = 20$", "A quarter of 80 is 20."],
            ),
            q1(
              "m6b-pct-04",
              "foundation",
              "Find $5\\%$ of $200$.",
              num(10),
              "10",
              ["$0.05 \\times 200 = 10$", "Five percent of 200 is one twentieth of 200."],
            ),
            q1(
              "m6b-pct-05",
              "foundation",
              "Find $100\\%$ of $56$.",
              num(56),
              "56",
              ["$1.00 \\times 56 = 56$", "One hundred percent means the whole amount."],
            ),
            q1(
              "m6b-pct-06",
              "foundation",
              "Which decimal is equal to $15\\%$?",
              mcq(["0.15", "1.5", "0.015", "15.0"], 0),
              "0.15",
              ["Divide 15 by 100: $15 \\div 100 = 0.15$", "A percentage is divided by 100 to become a decimal."],
            ),
            q1(
              "m6b-pct-07",
              "foundation",
              "Find $1\\%$ of $300$.",
              num(3),
              "3",
              ["$0.01 \\times 300 = 3$", "One percent is one hundredth, so one hundredth of 300 is 3."],
            ),
            q1(
              "m6b-pct-08",
              "standard",
              "Find $30\\%$ of $250$.",
              num(75),
              "75",
              ["$0.3 \\times 250 = 75$", "Convert 30% to 0.3 and multiply by 250."],
            ),
            q1(
              "m6b-pct-09",
              "standard",
              "Find $60\\%$ of $90$.",
              num(54),
              "54",
              ["$0.6 \\times 90 = 54$", "Sixty percent of 90 is six tenths of 90."],
            ),
            q1(
              "m6b-pct-10",
              "standard",
              "Find $12\\%$ of $400$.",
              num(48),
              "48",
              ["$0.12 \\times 400 = 48$", "Twelve percent of 400 is 48."],
            ),
            q1(
              "m6b-pct-11",
              "standard",
              "Find $45\\%$ of $80$.",
              num(36),
              "36",
              ["$0.45 \\times 80 = 36$", "Forty-five percent of 80 is 36."],
            ),
            q1(
              "m6b-pct-12",
              "standard",
              "Which is equal to $20\\%$ of $350$?",
              mcq(["70", "35", "700", "17.5"], 0),
              "70",
              ["$0.2 \\times 350 = 70$", "Two tenths of 350 is 70."],
            ),
            q1(
              "m6b-pct-13",
              "advanced",
              "In a class of 40 pupils, $25\\%$ are absent. How many pupils are absent?",
              num(10, "pupils"),
              "10 pupils",
              ["$0.25 \\times 40 = 10$", "Twenty-five percent of the class of 40 is 10 pupils."],
            ),
            q1(
              "m6b-pct-14",
              "standard",
              "Write $0.4$ as a percentage.",
              num(40, "%"),
              "40%",
              ["Multiply by 100: $0.4 \\times 100 = 40$", "A decimal is converted to a percentage by multiplying by 100."],
            ),
            q1(
              "m6b-pct-15",
              "standard",
              "Find $35\\%$ of $200$.",
              num(70),
              "70",
              ["$0.35 \\times 200 = 70$", "Thirty-five percent of 200 is 70."],
            ),
            bq({
              key: "m6b-pct-16",
              difficulty: "advanced",
              prompt:
                "A farmer harvests 2,400 kg of maize. If 15% of the harvest is damaged, how many kilograms are fit for sale?",
              answer: num(2040, "kg"),
              finalAnswer: "2,040 kg",
              steps: [
                ["Damaged maize: $0.15 \\times 2{,}400 = 360$ kg.", "Find the damaged part first.", "M1"],
                ["Fit for sale: $2{,}400 - 360 = 2{,}040$ kg.", "Subtract the damaged amount from the total.", "M1"],
                ["2,040 kg", "State the answer with its unit.", "A1"],
              ],
              notes: ["Accept 2040 without the comma."],
            }),
            bq({
              key: "m6b-pct-17",
              difficulty: "advanced",
              prompt:
                "A bicycle is marked at KSh 4,500. It is sold at a 20% discount. Find the discount and the selling price.",
              answer: text(["discount KSh 900, selling price KSh 3,600", "KSh 900 and KSh 3,600"]),
              finalAnswer: "Discount KSh 900; selling price KSh 3,600",
              steps: [
                ["Discount: $0.20 \\times 4{,}500 = $ KSh 900.", "Twenty percent of the marked price is the discount.", "M1"],
                ["Selling price: $4{,}500 - 900 = $ KSh 3,600.", "Subtract the discount from the original price.", "M1"],
                ["Discount KSh 900 and selling price KSh 3,600.", "Both requested amounts must be stated.", "A1"],
              ],
              notes: ["Accept answers given in either order if both are correct."],
            }),
          ],
        }),
        makeConcept({
          slug: "simple-equations",
          title: "Simple equations",
          summary:
            "Use letters for unknown numbers and solve one-step and two-step equations.",
          principles: [
            {
              kind: "definition",
              title: "Unknown",
              statement:
                "A letter such as $x$ or $n$ stands for an unknown number that can be found by solving the equation.",
            },
            {
              kind: "law",
              title: "Balance rule",
              statement:
                "Whatever operation is done to one side of an equation must be done to the other side to keep it balanced.",
            },
          ],
          lesson: {
            objectives: [
              "Recognise an unknown in an equation",
              "Solve one-step equations with addition, subtraction, multiplication and division",
              "Solve simple two-step equations",
              "Evaluate simple expressions by substituting a value",
            ],
            explanation: [
              "An equation has an equals sign and usually contains a letter for an unknown number. For example, in $x + 5 = 12$, the letter $x$ stands for a number that makes the equation true.",
              "To solve, undo the operations in reverse order. If $x + 5 = 12$, subtract 5 from both sides to get $x = 7$. If $3x = 21$, divide both sides by 3 to get $x = 7$.",
              "A two-step equation needs two undoing steps. For $3x + 5 = 20$, first subtract 5 to get $3x = 15$, then divide by 3 to get $x = 5$. Always check by substituting the answer back.",
            ],
            keyFacts: [
              {
                title: "Inverse operations",
                statement:
                  "Addition undoes subtraction; multiplication undoes division.",
              },
              {
                title: "Checking",
                statement:
                  "Substitute the solution into the original equation; both sides must be equal.",
              },
            ],
            workedExample: {
              problem: "Solve $4x - 7 = 13$.",
              steps: [
                "Add 7 to both sides: $4x = 20$.",
                "Divide both sides by 4: $x = 5$.",
                "Check: $4 \\times 5 - 7 = 20 - 7 = 13$.",
              ],
              answer: "$x = 5$",
            },
            commonMistakes: [
              "Changing only one side of the equation",
              "Undoing operations in the wrong order (for example dividing before subtracting)",
              "Forgetting to divide the whole side, not just the term with $x$",
            ],
            realLifeLink:
              "Equations help find missing prices, unknown quantities in recipes and values that complete a pattern.",
          },
          questions: [
            q1(
              "m6b-eq-01",
              "foundation",
              "Solve $x + 5 = 12$.",
              num(7),
              "$x = 7$",
              ["Subtract 5 from both sides: $x = 12 - 5 = 7$", "Undo the addition first."],
            ),
            q1(
              "m6b-eq-02",
              "foundation",
              "Find the missing number: $6 + \\square = 15$.",
              num(9),
              "9",
              ["$15 - 6 = 9$", "The missing addend is the difference between 15 and 6."],
            ),
            q1(
              "m6b-eq-03",
              "foundation",
              "Solve $x - 4 = 10$.",
              num(14),
              "$x = 14$",
              ["Add 4 to both sides: $x = 10 + 4 = 14$", "Undo the subtraction by adding."],
            ),
            q1(
              "m6b-eq-04",
              "foundation",
              "Solve $3x = 21$.",
              num(7),
              "$x = 7$",
              ["Divide both sides by 3: $x = 21 \\div 3 = 7$", "Undo multiplication by dividing."],
            ),
            q1(
              "m6b-eq-05",
              "foundation",
              "Solve $x \\div 5 = 6$.",
              num(30),
              "$x = 30$",
              ["Multiply both sides by 5: $x = 6 \\times 5 = 30$", "Undo division by multiplying."],
            ),
            q1(
              "m6b-eq-06",
              "foundation",
              "Evaluate $2x + 3$ when $x = 4$.",
              num(11),
              "11",
              ["$2 \\times 4 + 3 = 8 + 3 = 11$", "Substitute 4 for x, then follow the order of operations."],
            ),
            q1(
              "m6b-eq-07",
              "foundation",
              "In the equation $7 + y = 20$, what is the value of $y$?",
              mcq(["13", "27", "7", "20"], 0),
              "13",
              ["$y = 20 - 7 = 13$", "Subtract 7 from both sides."],
            ),
            q1(
              "m6b-eq-08",
              "standard",
              "Solve $x + 17 = 45$.",
              num(28),
              "$x = 28$",
              ["Subtract 17: $x = 45 - 17 = 28$", "Check: $28 + 17 = 45$."],
            ),
            q1(
              "m6b-eq-09",
              "standard",
              "Solve $7x = 84$.",
              num(12),
              "$x = 12$",
              ["Divide by 7: $x = 84 \\div 7 = 12$", "84 divided into 7 equal parts gives 12."],
            ),
            q1(
              "m6b-eq-10",
              "standard",
              "Find the missing divisor: $48 \\div \\square = 6$.",
              num(8),
              "8",
              ["$6 \\times 8 = 48$, so the divisor is 8", "Use the inverse of division: multiply 6 by the missing number."],
            ),
            q1(
              "m6b-eq-11",
              "standard",
              "Solve $3x + 5 = 20$.",
              num(5),
              "$x = 5$",
              ["Subtract 5: $3x = 15$; divide by 3: $x = 5$", "Undo addition first, then multiplication."],
            ),
            q1(
              "m6b-eq-12",
              "standard",
              "Solve $2x - 7 = 13$.",
              num(10),
              "$x = 10$",
              ["Add 7: $2x = 20$; divide by 2: $x = 10$", "Undo subtraction, then division."],
            ),
            q1(
              "m6b-eq-13",
              "standard",
              "Evaluate $4y - 1$ when $y = 3$.",
              num(11),
              "11",
              ["$4 \\times 3 - 1 = 12 - 1 = 11$", "Multiply first, then subtract."],
            ),
            q1(
              "m6b-eq-14",
              "advanced",
              "A number is doubled and then 5 is added to give 21. Find the number.",
              num(8),
              "8",
              ["$2n + 5 = 21$, so $2n = 16$ and $n = 8$", "Write the equation, then undo the operations in reverse."],
            ),
            q1(
              "m6b-eq-15",
              "standard",
              "What is the value of $5 + 2n$ when $n = 6$?",
              mcq(["17", "11", "22", "7"], 0),
              "17",
              ["$5 + 2 \\times 6 = 5 + 12 = 17$", "Substitute n = 6 and multiply before adding."],
            ),
            bq({
              key: "m6b-eq-16",
              difficulty: "advanced",
              prompt: "Solve $\\frac{x}{3} + 4 = 9$.",
              answer: num(15),
              finalAnswer: "$x = 15$",
              steps: [
                ["Subtract 4 from both sides: $\\frac{x}{3} = 5$.", "Undo the addition first.", "M1"],
                ["Multiply both sides by 3: $x = 15$.", "Undo the division by multiplying.", "M1"],
                ["$x = 15$", "Check: $\\frac{15}{3} + 4 = 5 + 4 = 9$.", "A1"],
              ],
            }),
            bq({
              key: "m6b-eq-17",
              difficulty: "advanced",
              prompt:
                "Kamau thinks of a number. He doubles it and adds 7 to get 31. Find Kamau's number.",
              answer: num(12),
              finalAnswer: "12",
              steps: [
                ["Let the number be $n$: $2n + 7 = 31$.", "Translate the words into an equation.", "M1"],
                ["Subtract 7: $2n = 24$; divide by 2: $n = 12$.", "Undo addition, then multiplication.", "M1"],
                ["$n = 12$", "Check: $2 \\times 12 + 7 = 31$.", "A1"],
              ],
              notes: ["Award M1 for the correct equation even if the final answer is wrong."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "geometry-and-transformation",
      title: "Geometry and Transformation",
      description:
        "Classify triangles and polygons, find lines of symmetry and understand reflection.",
      concepts: [
        makeConcept({
          slug: "triangles-and-symmetry",
          title: "Triangles, polygons and symmetry",
          summary:
            "Classify triangles and polygons by their sides and count lines of symmetry.",
          principles: [
            {
              kind: "definition",
              title: "Polygon",
              statement:
                "A polygon is a closed shape made of straight sides; its name comes from the number of sides.",
            },
            {
              kind: "definition",
              title: "Line of symmetry",
              statement:
                "A line of symmetry divides a shape into two parts that are mirror images of each other.",
            },
          ],
          lesson: {
            objectives: [
              "Name and classify triangles by their sides",
              "Name polygons by their number of sides",
              "Identify regular polygons",
              "State the number of lines of symmetry of common shapes",
            ],
            explanation: [
              "A triangle is a three-sided polygon. An equilateral triangle has three equal sides, an isosceles triangle has exactly two equal sides, and a scalene triangle has all sides different.",
              "Polygons are named by their number of sides: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), heptagon (7), octagon (8). A regular polygon has all sides equal and all angles equal.",
              "A line of symmetry folds a shape onto itself. A square has 4 lines of symmetry, a rectangle has 2, an equilateral triangle has 3 and a scalene triangle has none.",
            ],
            keyFacts: [
              {
                title: "Triangle types",
                statement:
                  "Equilateral: 3 equal sides; isosceles: 2 equal sides; scalene: no equal sides.",
              },
              {
                title: "Polygon names",
                statement:
                  "3 triangle, 4 quadrilateral, 5 pentagon, 6 hexagon, 7 heptagon, 8 octagon.",
              },
            ],
            workedExample: {
              problem:
                "A triangle has angles measuring $3x$, $4x$ and $5x$ degrees. Find $x$ and the largest angle.",
              steps: [
                "Angles in a triangle total $180^{\\circ}$: $3x + 4x + 5x = 180$.",
                "So $12x = 180$, giving $x = 15$.",
                "The largest angle is $5x = 5 \\times 15 = 75^{\\circ}$.",
              ],
              answer: "$x = 15$; largest angle $75^{\\circ}$",
            },
            commonMistakes: [
              "Calling a triangle with two equal sides equilateral",
              "Counting vertices instead of sides when naming a polygon",
              "Assuming every quadrilateral has four lines of symmetry",
            ],
            realLifeLink:
              "Triangles appear in roof trusses and bridge frames because they are strong; symmetry appears in flags, tiles and traditional baskets.",
          },
          questions: [
            q1(
              "m6b-sym-01",
              "foundation",
              "A triangle with three equal sides is called",
              mcq(["Equilateral", "Isosceles", "Scalene", "Right-angled"], 0),
              "Equilateral",
              ["Equilateral means all three sides are equal."],
            ),
            q1(
              "m6b-sym-02",
              "foundation",
              "A triangle with exactly two equal sides is called",
              mcq(["Isosceles", "Equilateral", "Scalene", "Obtuse"], 0),
              "Isosceles",
              ["Isosceles triangles have two equal sides."],
            ),
            q1(
              "m6b-sym-03",
              "foundation",
              "A triangle with all sides of different lengths is called",
              mcq(["Scalene", "Isosceles", "Equilateral", "Acute"], 0),
              "Scalene",
              ["Scalene means all sides are different."],
            ),
            q1(
              "m6b-sym-04",
              "foundation",
              "How many sides does a hexagon have?",
              num(6),
              "6",
              ["Hexa- means six; a hexagon has 6 sides."],
            ),
            q1(
              "m6b-sym-05",
              "foundation",
              "How many lines of symmetry does a square have?",
              num(4),
              "4",
              ["Two diagonals and two lines through midpoints of opposite sides."],
            ),
            q1(
              "m6b-sym-06",
              "foundation",
              "How many sides does a pentagon have?",
              num(5),
              "5",
              ["Penta- means five; a pentagon has 5 sides."],
            ),
            q1(
              "m6b-sym-07",
              "foundation",
              "A regular polygon is one in which",
              mcq(
                [
                  "All sides are equal and all angles are equal",
                  "Only the sides are equal",
                  "Only the angles are equal",
                  "The shape has no symmetry",
                ],
                0,
              ),
              "All sides are equal and all angles are equal",
              ["Regular means both sides and angles are equal."],
            ),
            q1(
              "m6b-sym-08",
              "standard",
              "How many lines of symmetry does an equilateral triangle have?",
              num(3),
              "3",
              ["Each line goes from a vertex to the midpoint of the opposite side."],
            ),
            q1(
              "m6b-sym-09",
              "standard",
              "How many sides does an octagon have?",
              num(8),
              "8",
              ["Octa- means eight; an octagon has 8 sides."],
            ),
            q1(
              "m6b-sym-10",
              "standard",
              "The three angles of any triangle add up to",
              mcq(["$180^{\\circ}$", "$90^{\\circ}$", "$360^{\\circ}$", "$270^{\\circ}$"], 0),
              "$180^{\\circ}$",
              ["The angle sum of a triangle is always 180 degrees."],
            ),
            q1(
              "m6b-sym-11",
              "advanced",
              "Two angles of a triangle are $50^{\\circ}$ and $70^{\\circ}$. Find the third angle.",
              num(60, "degrees"),
              "$60^{\\circ}$",
              ["$180 - 50 - 70 = 60^{\\circ}$", "Subtract the two known angles from 180 degrees."],
            ),
            q1(
              "m6b-sym-12",
              "standard",
              "How many lines of symmetry does a rectangle have?",
              num(2),
              "2",
              ["One through the middle horizontally and one vertically; the diagonals are not lines of symmetry."],
            ),
            q1(
              "m6b-sym-13",
              "standard",
              "Name the polygon that has 7 sides.",
              text(["heptagon", "Heptagon"]),
              "Heptagon",
              ["Hepta- means seven, so the polygon is a heptagon."],
            ),
            q1(
              "m6b-sym-14",
              "standard",
              "In an isosceles triangle, the angles opposite the equal sides are",
              mcq(["Equal", "Always $90^{\\circ}$", "Always different", "Sum to $360^{\\circ}$"], 0),
              "Equal",
              ["Equal sides face equal angles in an isosceles triangle."],
            ),
            q1(
              "m6b-sym-15",
              "standard",
              "Which of these shapes has no line of symmetry?",
              mcq(["Scalene triangle", "Square", "Rectangle", "Equilateral triangle"], 0),
              "Scalene triangle",
              ["A scalene triangle has all sides different, so it cannot be folded onto itself."],
            ),
            bq({
              key: "m6b-sym-16",
              difficulty: "advanced",
              prompt:
                "The three angles of a triangle are $3x$, $4x$ and $5x$ degrees. Find $x$ and the size of the largest angle.",
              answer: text(["$x = 15$ and largest angle $75^{\\circ}$", "x = 15, 75 degrees"]),
              finalAnswer: "$x = 15$; largest angle $75^{\\circ}$",
              steps: [
                ["$3x + 4x + 5x = 180$, so $12x = 180$.", "The angles of a triangle total 180 degrees.", "M1"],
                ["$x = 180 \\div 12 = 15$.", "Divide both sides by 12.", "M1"],
                ["Largest angle $= 5x = 75^{\\circ}$.", "The largest angle is 5 times x.", "A1"],
              ],
            }),
            bq({
              key: "m6b-sym-17",
              difficulty: "advanced",
              prompt:
                "A regular polygon has 8 equal sides and 8 equal angles. Name the polygon and state how many lines of symmetry it has.",
              answer: text(["octagon, 8 lines of symmetry", "octagon with 8"]),
              finalAnswer: "Octagon with 8 lines of symmetry",
              steps: [
                ["Eight sides means it is an octagon.", "Octa- means eight.", "M1"],
                ["A regular octagon has 8 lines of symmetry.", "Each line passes through a vertex and the midpoint of the opposite side.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "reflection",
          title: "Reflection",
          summary:
            "Understand reflection as a flip over a mirror line and identify lines of symmetry.",
          principles: [
            {
              kind: "definition",
              title: "Reflection",
              statement:
                "A reflection flips a shape over a mirror line so that every point is the same distance from the line on the opposite side.",
            },
            {
              kind: "law",
              title: "Properties of reflection",
              statement:
                "A reflected image is congruent to the original: same size, same shape, reversed orientation, and the same distance from the mirror line.",
            },
          ],
          lesson: {
            objectives: [
              "Describe what a reflection does to a shape",
              "Identify the mirror line as a line of symmetry",
              "Predict the image of simple shapes and letters under reflection",
              "Count lines of symmetry of letters and shapes",
            ],
            explanation: [
              "Reflection is like looking in a mirror: the image is flipped but stays the same size and shape. The line used is called the mirror line, and it is also a line of symmetry of the combined figure.",
              "Every point of the shape has an image point the same distance from the mirror line, on the other side. If a point is on the mirror line, its image is the point itself.",
              "Reflection reverses left and right but keeps distances, angles and area unchanged. Letters such as A, H, M, O, T, U, V, W, X and Y look the same when reflected in a vertical mirror line.",
            ],
            keyFacts: [
              {
                title: "Mirror rule",
                statement:
                  "Image distance from the mirror line equals object distance, on the opposite side.",
              },
              {
                title: "Preservation",
                statement:
                  "Reflection preserves size, shape, area and angles; only orientation is reversed.",
              },
            ],
            workedExample: {
              problem:
                "A point P is 4 cm to the left of a mirror line. Describe where its image P' is.",
              steps: [
                "The image is the same distance from the line but on the other side.",
                "So P' is 4 cm to the right of the mirror line.",
              ],
              answer: "4 cm to the right of the mirror line",
            },
            commonMistakes: [
              "Thinking reflection changes the size of a shape",
              "Putting the image on the same side of the mirror line",
              "Confusing reflection with rotation (turning)",
            ],
            realLifeLink:
              "Reflection explains how mirrors work, how butterflies' wings match, and why some Kenyan kanga designs look the same on both sides.",
          },
          questions: [
            q1(
              "m6b-refl-01",
              "foundation",
              "A reflection is best described as",
              mcq(
                [
                  "A flip over a mirror line",
                  "A turn around a point",
                  "A slide to the side",
                  "A change of size",
                ],
                0,
              ),
              "A flip over a mirror line",
              ["Reflection flips a shape over a mirror line."],
            ),
            q1(
              "m6b-refl-02",
              "foundation",
              "A reflected image is",
              mcq(
                [
                  "The same size and shape but reversed",
                  "Larger than the original",
                  "A different shape",
                  "Always a mirror image facing left",
                ],
                0,
              ),
              "The same size and shape but reversed",
              ["Reflection preserves size and shape but reverses orientation."],
            ),
            q1(
              "m6b-refl-03",
              "foundation",
              "A point is 3 cm from a mirror line. How far is its image from the line?",
              num(3, "cm"),
              "3 cm",
              ["The image is the same distance on the other side: 3 cm."],
            ),
            q1(
              "m6b-refl-04",
              "foundation",
              "The mirror line in a reflection is also called the",
              text(["line of symmetry", "mirror line"]),
              "Line of symmetry",
              ["The mirror line divides the figure into two matching halves."],
            ),
            q1(
              "m6b-refl-05",
              "foundation",
              "The letter b reflected in a vertical mirror line looks like",
              text(["d"]),
              "d",
              ["Flipping b left-to-right gives d."],
            ),
            q1(
              "m6b-refl-06",
              "foundation",
              "Does reflection change the size of a shape?",
              mcq(["No", "Yes, it doubles", "Yes, it halves", "Only for circles"], 0),
              "No",
              ["Reflection preserves size; only the position and orientation change."],
            ),
            q1(
              "m6b-refl-07",
              "foundation",
              "The image of a shape under reflection is always",
              mcq(
                [
                  "Congruent to the original shape",
                  "A different size",
                  "Rotated by 90 degrees",
                  "Half the original",
                ],
                0,
              ),
              "Congruent to the original shape",
              ["Reflection keeps the shape identical apart from flipping it."],
            ),
            q1(
              "m6b-refl-08",
              "standard",
              "The letter p reflected in a vertical mirror line looks like",
              mcq(["q", "b", "d", "p"], 0),
              "q",
              ["Flipping p left-to-right moves its bowl to the left, giving q."],
            ),
            q1(
              "m6b-refl-09",
              "advanced",
              "A point is 5 cm to the right of a mirror line. How far is its image from the line, and on which side?",
              num(5, "cm"),
              "5 cm on the left",
              ["Same distance, opposite side: 5 cm to the left of the line."],
            ),
            q1(
              "m6b-refl-10",
              "standard",
              "Which of these is NOT a reflection?",
              mcq(
                ["Turning a shape 90 degrees", "Flipping over a vertical line", "Flipping over a horizontal line", "Mirror image in water"],
                0,
              ),
              "Turning a shape 90 degrees",
              ["Turning is a rotation, not a reflection."],
            ),
            q1(
              "m6b-refl-11",
              "standard",
              "How many lines of symmetry does the capital letter A have?",
              num(1),
              "1",
              ["Only the vertical line through the middle folds A onto itself."],
            ),
            q1(
              "m6b-refl-12",
              "standard",
              "An isosceles triangle is folded along its line of symmetry. The two halves are",
              mcq(
                [
                  "Congruent mirror images",
                  "Different sizes",
                  "Rotated copies",
                  "Unrelated shapes",
                ],
                0,
              ),
              "Congruent mirror images",
              ["A line of symmetry produces two matching halves."],
            ),
            q1(
              "m6b-refl-13",
              "standard",
              "The letter H reflected in a horizontal mirror line looks like",
              mcq(["H", "N", "Z", "M"], 0),
              "H",
              ["H has both vertical and horizontal symmetry, so flipping it over a horizontal line leaves it unchanged."],
            ),
            q1(
              "m6b-refl-14",
              "standard",
              "How many lines of symmetry does a kite shape (like a diamond kite) typically have?",
              num(1),
              "1",
              ["Only the vertical line through its middle is a line of symmetry."],
            ),
            q1(
              "m6b-refl-15",
              "standard",
              "The word MOM reflected in a vertical mirror line reads",
              mcq(["MOM", "WOW", "MOW", "OWM"], 0),
              "MOM",
              ["MOM is the same forwards and backwards, so its reflection reads MOM."],
            ),
            bq({
              key: "m6b-refl-16",
              difficulty: "advanced",
              prompt:
                "A point lies 4 cm to the left of a mirror line. State the position of its image and explain why.",
              answer: text(["4 cm to the right of the mirror line", "on the right side, 4 cm away"]),
              finalAnswer: "The image is 4 cm to the right of the mirror line",
              steps: [
                ["Reflection places the image the same distance from the line on the opposite side.", "The mirror rule reverses the side but keeps the distance.", "M1"],
                ["The image is therefore 4 cm to the right of the mirror line.", "The point was 4 cm left, so the image is 4 cm right.", "A1"],
              ],
            }),
            bq({
              key: "m6b-refl-17",
              difficulty: "advanced",
              prompt:
                "State how many lines of symmetry each of these has: a square, an equilateral triangle, a rectangle and a scalene triangle.",
              answer: text(["4, 3, 2 and 0", "square 4, triangle 3, rectangle 2, scalene 0"]),
              finalAnswer: "4, 3, 2 and 0 lines of symmetry respectively",
              steps: [
                ["Square: 4; equilateral triangle: 3; rectangle: 2; scalene triangle: 0.", "Count the fold lines that map each shape onto itself.", "M1"],
                ["4, 3, 2, 0", "List the counts in the same order as the shapes.", "A1"],
              ],
              notes: ["Accept the answers in any clear order if each shape is matched correctly."],
            }),
          ],
        }),
      ],
    },
    {
      slug: "statistics",
      title: "Statistics",
      description:
        "Find measures of central tendency and read line graphs.",
      concepts: [
        makeConcept({
          slug: "measures-of-central-tendency",
          title: "Mean, mode and range",
          summary:
            "Calculate and interpret the mean, mode and range of a small data set.",
          principles: [
            {
              kind: "definition",
              title: "Mode",
              statement:
                "The mode is the value that appears most often in a data set.",
            },
            {
              kind: "definition",
              title: "Range",
              statement:
                "The range is the difference between the largest and smallest values: largest minus smallest.",
            },
            {
              kind: "definition",
              title: "Mean",
              statement:
                "The mean (average) is found by adding all values and dividing by the number of values.",
            },
          ],
          lesson: {
            objectives: [
              "Identify the mode of a data set",
              "Find the range of a data set",
              "Calculate the mean of a small data set",
              "Interpret what each measure tells about the data",
            ],
            explanation: [
              "The mode is the most frequent value. In $4, 7, 4, 9, 4$, the mode is 4 because it appears three times.",
              "The range measures spread: subtract the smallest value from the largest. For $4, 7, 4, 9, 4$, the range is $9 - 4 = 5$.",
              "The mean is the average: add all values then divide by how many there are. For $4, 7, 4, 9, 4$, the total is 28 and there are 5 values, so the mean is $28 \\div 5 = 5.6$.",
            ],
            keyFacts: [
              {
                title: "Mean formula",
                statement: "Mean = (sum of all values) divided by (number of values).",
              },
              {
                title: "Range formula",
                statement: "Range = largest value minus smallest value.",
              },
            ],
            workedExample: {
              problem:
                "Find the mean, mode and range of $12, 15, 18, 15, 20$.",
              steps: [
                "Total = $12 + 15 + 18 + 15 + 20 = 80$; mean = $80 \\div 5 = 16$.",
                "15 appears twice, so the mode is 15.",
                "Range = $20 - 12 = 8$.",
              ],
              answer: "Mean 16, mode 15, range 8",
            },
            commonMistakes: [
              "Dividing the total by the largest value instead of the number of values",
              "Finding the range by adding largest and smallest",
              "Choosing a value that appears only once as the mode",
            ],
            realLifeLink:
              "Mean, mode and range help compare exam scores, rainfall, crop yields and market prices across Kenyan counties.",
          },
          questions: [
            q1(
              "m6b-stat-01",
              "foundation",
              "Find the mode of $3, 5, 3, 7, 3$.",
              num(3),
              "3",
              ["3 appears three times, more than any other value."],
            ),
            q1(
              "m6b-stat-02",
              "foundation",
              "Find the range of $4, 9, 2, 7$.",
              num(7),
              "7",
              ["Largest 9, smallest 2: $9 - 2 = 7$."],
            ),
            q1(
              "m6b-stat-03",
              "foundation",
              "Find the mean of $2, 4, 6$.",
              num(4),
              "4",
              ["Total $= 12$; $12 \\div 3 = 4$."],
            ),
            q1(
              "m6b-stat-04",
              "foundation",
              "The mode of a data set is",
              mcq(
                [
                  "The value that appears most often",
                  "The largest value",
                  "The average of all values",
                  "The difference between largest and smallest",
                ],
                0,
              ),
              "The value that appears most often",
              ["Mode = most frequent value."],
            ),
            q1(
              "m6b-stat-05",
              "foundation",
              "Find the mean of $10, 20, 30$.",
              num(20),
              "20",
              ["Total 60 divided by 3 values gives 20."],
            ),
            q1(
              "m6b-stat-06",
              "foundation",
              "Find the range of $5, 5, 8, 12$.",
              num(7),
              "7",
              ["$12 - 5 = 7$."],
            ),
            q1(
              "m6b-stat-07",
              "foundation",
              "The range of a data set is",
              mcq(
                [
                  "Largest value minus smallest value",
                  "The most frequent value",
                  "The sum of all values",
                  "The middle value when ordered",
                ],
                0,
              ),
              "Largest value minus smallest value",
              ["Range measures the spread of the data."],
            ),
            q1(
              "m6b-stat-08",
              "standard",
              "Find the mean of $4, 8, 12, 16$.",
              num(10),
              "10",
              ["Total $= 40$; $40 \\div 4 = 10$."],
            ),
            q1(
              "m6b-stat-09",
              "standard",
              "Find the mean of $6, 8, 10, 12, 14$.",
              num(10),
              "10",
              ["Total $= 50$; $50 \\div 5 = 10$."],
            ),
            q1(
              "m6b-stat-10",
              "standard",
              "Find the mode of $2, 4, 4, 6, 8, 4$.",
              num(4),
              "4",
              ["4 appears three times, more than any other value."],
            ),
            q1(
              "m6b-stat-11",
              "standard",
              "The temperatures recorded were $18, 22, 19, 25, 20$ °C. Find the range.",
              num(7, "°C"),
              "$7^{\\circ}$C",
              ["$25 - 18 = 7^{\\circ}$C."],
            ),
            q1(
              "m6b-stat-12",
              "standard",
              "Find the mean of $15, 25, 35$.",
              num(25),
              "25",
              ["Total 75; $75 \\div 3 = 25$."],
            ),
            q1(
              "m6b-stat-13",
              "advanced",
              "For the data $4, 4, 6, 9$, state the mode and the range.",
              text(["mode 4, range 5", "4 and 5"]),
              "Mode 4; range 5",
              ["4 is most frequent; range $= 9 - 4 = 5$."],
            ),
            q1(
              "m6b-stat-14",
              "standard",
              "Find the mean of $8, 8, 10, 10, 14$.",
              num(10),
              "10",
              ["Total $= 50$; $50 \\div 5 = 10$."],
            ),
            q1(
              "m6b-stat-15",
              "standard",
              "Which of these is NOT a measure of central tendency?",
              mcq(["Range", "Mean", "Mode", "Median"], 0),
              "Range",
              ["Range measures spread, not central tendency; mean, mode and median are measures of centre."],
            ),
            bq({
              key: "m6b-stat-16",
              difficulty: "advanced",
              prompt:
                "For the data set $12, 15, 18, 15, 20$, find the mean, the mode and the range.",
              answer: text(["mean 16, mode 15, range 8", "16, 15, 8"]),
              finalAnswer: "Mean 16, mode 15, range 8",
              steps: [
                ["Total $= 80$; mean $= 80 \\div 5 = 16$.", "Add all values and divide by the count.", "M1"],
                ["Mode is 15 (appears twice); range $= 20 - 12 = 8$.", "Mode is most frequent; range is largest minus smallest.", "M1"],
                ["Mean 16, mode 15, range 8.", "State all three measures.", "A1"],
              ],
            }),
            bq({
              key: "m6b-stat-17",
              difficulty: "advanced",
              prompt:
                "The mean of the four numbers $4, 6, 8$ and $x$ is 7. Find $x$.",
              answer: num(10),
              finalAnswer: "$x = 10$",
              steps: [
                ["Mean 7 over 4 numbers means total $= 7 \\times 4 = 28$.", "Work backwards from the mean.", "M1"],
                ["Known sum $= 4 + 6 + 8 = 18$; so $x = 28 - 18 = 10$.", "Subtract the known values from the total.", "M1"],
                ["$x = 10$", "Check: mean of $4, 6, 8, 10$ is $28 \\div 4 = 7$.", "A1"],
              ],
            }),
          ],
        }),
        makeConcept({
          slug: "line-graphs",
          title: "Line graphs",
          summary:
            "Read and interpret line graphs that show change over time.",
          principles: [
            {
              kind: "convention",
              title: "Axes",
              statement:
                "On a line graph the horizontal axis usually shows time and the vertical axis shows the measured quantity.",
            },
            {
              kind: "definition",
              title: "Trend",
              statement:
                "A rising line shows increasing values; a falling line shows decreasing values; a horizontal line shows no change.",
            },
          ],
          lesson: {
            objectives: [
              "Identify when a line graph is the best choice",
              "Read values from a line graph",
              "Describe trends: rising, falling, flat or steep",
              "Interpret real-world changes shown on a line graph",
            ],
            explanation: [
              "A line graph shows how a quantity changes over time. Points are plotted for each measurement and joined by line segments so the trend is easy to see.",
              "A line that rises from left to right means the quantity is increasing; a falling line means it is decreasing; a horizontal line means it stays the same. A steeper line means a faster change.",
              "To read a value, find the point on the horizontal axis, go up to the line and across to the vertical axis. Always check the title and axis labels first.",
            ],
            keyFacts: [
              {
                title: "When to use",
                statement:
                  "Use a line graph for data that changes continuously over time, such as temperature or distance.",
              },
              {
                title: "Slope meaning",
                statement:
                  "Steeper slope = faster change; flat = no change.",
              },
            ],
            workedExample: {
              problem:
                "A line graph of a bus journey is flat between 10 am and 11 am, then rises. What happened?",
              steps: [
                "A flat section means the distance did not change.",
                "The bus stopped or rested during that hour.",
                "The rising section after means the bus started moving again.",
              ],
              answer: "The bus stopped, then continued its journey",
            },
            commonMistakes: [
              "Reading the vertical axis value at the wrong time",
              "Thinking a flat line means zero value rather than no change",
              "Using a line graph for categories that do not change over time",
            ],
            realLifeLink:
              "Line graphs track temperature through the day, rainfall over weeks, stock prices and a cyclist's distance over a journey.",
          },
          questions: [
            q1(
              "m6b-line-01",
              "foundation",
              "A line graph is most useful for showing",
              mcq(
                [
                  "Change over time",
                  "Favourite colours only",
                  "Sizes of unrelated objects",
                  "Votes for candidates",
                ],
                0,
              ),
              "Change over time",
              ["Line graphs show how a quantity changes with time."],
            ),
            q1(
              "m6b-line-02",
              "foundation",
              "On a line graph, the horizontal axis usually shows",
              mcq(["Time", "Money", "Names", "Colours"], 0),
              "Time",
              ["Time is plotted along the horizontal axis."],
            ),
            q1(
              "m6b-line-03",
              "foundation",
              "A line rising from left to right means the values are",
              mcq(["Increasing", "Decreasing", "Constant", "Zero"], 0),
              "Increasing",
              ["Rising lines show growth or increase."],
            ),
            q1(
              "m6b-line-04",
              "foundation",
              "The marked points on a line graph are called",
              mcq(["Data points", "Bar heights", "Slices", "Arrows"], 0),
              "Data points",
              ["Each measurement is plotted as a point."],
            ),
            q1(
              "m6b-line-05",
              "foundation",
              "A horizontal line on a line graph means",
              mcq(
                [
                  "The values stay the same",
                  "The values are zero",
                  "The values are increasing",
                  "The data is missing",
                ],
                0,
              ),
              "The values stay the same",
              ["No rise or fall means no change."],
            ),
            q1(
              "m6b-line-06",
              "foundation",
              "A steep line on a graph shows",
              mcq(
                [
                  "A rapid change",
                  "A slow change",
                  "No change",
                  "An error",
                ],
                0,
              ),
              "A rapid change",
              ["The steeper the line, the faster the change."],
            ),
            q1(
              "m6b-line-07",
              "foundation",
              "Using the table, what were the sales on Tuesday?",
              num(350, "KSh"),
              "KSh 350",
              ["Tuesday's value in the table is KSh 350."],
              table(
                ["Day", "Sales (KSh)"],
                [
                  ["Monday", "200"],
                  ["Tuesday", "350"],
                  ["Wednesday", "150"],
                  ["Thursday", "400"],
                ],
                "Weekly sales",
              ),
            ),
            q1(
              "m6b-line-08",
              "standard",
              "A line falling from left to right means the values are",
              mcq(["Decreasing", "Increasing", "Steady", "Negative"], 0),
              "Decreasing",
              ["Falling lines show decrease."],
            ),
            q1(
              "m6b-line-09",
              "standard",
              "Using the table, how much more were Thursday's sales than Wednesday's?",
              num(250, "KSh"),
              "KSh 250",
              ["$400 - 150 = 250$."],
              table(
                ["Day", "Sales (KSh)"],
                [
                  ["Monday", "200"],
                  ["Tuesday", "350"],
                  ["Wednesday", "150"],
                  ["Thursday", "400"],
                ],
                "Weekly sales",
              ),
            ),
            q1(
              "m6b-line-10",
              "standard",
              "On a line graph, the points are joined by lines mainly to",
              mcq(
                [
                  "Show the trend clearly",
                  "Make the graph colourful",
                  "Hide the data points",
                  "Save drawing time",
                ],
                0,
              ),
              "Show the trend clearly",
              ["Joining points shows how values change between measurements."],
            ),
            q1(
              "m6b-line-11",
              "standard",
              "A temperature line graph rises steadily from 6 am to 2 pm. This shows that",
              text(["the temperature was increasing", "temperature rose through the day"]),
              "The temperature was increasing",
              ["A steady rise means steady increase."],
            ),
            q1(
              "m6b-line-12",
              "standard",
              "Daily rainfall (mm) was: Mon 5, Tue 12, Wed 8, Thu 20. On which day was rainfall highest?",
              mcq(["Thursday", "Tuesday", "Monday", "Wednesday"], 0),
              "Thursday",
              ["20 mm is the largest value, on Thursday."],
            ),
            q1(
              "m6b-line-13",
              "standard",
              "Which statement about a line graph is FALSE?",
              mcq(
                [
                  "The line must always go up",
                  "A flat section means no change",
                  "Points represent measured values",
                  "The x-axis usually shows time",
                ],
                0,
              ),
              "The line must always go up",
              ["Lines can rise, fall or stay flat."],
            ),
            q1(
              "m6b-line-14",
              "advanced",
              "A cyclist's distance graph shows 0 km at 8 am and 30 km at 9 am. How far did the cyclist travel in the first hour?",
              num(30, "km"),
              "30 km",
              ["Distance changed from 0 to 30 km, so 30 km in one hour."],
            ),
            q1(
              "m6b-line-15",
              "standard",
              "The best graph for showing temperature over one week is a",
              mcq(["Line graph", "Pictograph", "Pie chart", "Bar graph of colours"], 0),
              "Line graph",
              ["Temperature changes continuously over time, so a line graph suits it."],
            ),
            bq({
              key: "m6b-line-16",
              difficulty: "advanced",
              prompt:
                "A shop's weekly sales (KSh) were: Mon 4,000, Tue 6,500, Wed 3,000, Thu 8,000, Fri 5,500. Find the total sales and the day with the highest sales.",
              answer: text(["total KSh 27,000; Thursday highest", "27,000 and Thursday"]),
              finalAnswer: "Total KSh 27,000; Thursday was highest",
              steps: [
                ["Total $= 4{,}000 + 6{,}500 + 3{,}000 + 8{,}000 + 5{,}500 = $ KSh 27,000.", "Add all five days' sales.", "M1"],
                ["Compare the values: 8,000 is the largest, on Thursday.", "Thursday's KSh 8,000 exceeds all other days.", "M1"],
                ["Total KSh 27,000; Thursday highest.", "State both requested results.", "A1"],
              ],
            }),
            bq({
              key: "m6b-line-17",
              difficulty: "advanced",
              prompt:
                "On a line graph of a cyclist's journey, the line is flat between 10 am and 11 am, then rises again. Explain what this shows.",
              answer: text(["the cyclist stopped or rested, then rode again", "distance did not change for an hour then increased"]),
              finalAnswer: "The cyclist stopped (distance unchanged), then continued riding",
              steps: [
                ["A flat section means the measured quantity did not change.", "No rise means no increase in distance.", "M1"],
                ["The cyclist stopped or rested for that hour, then continued the journey.", "The rising section after shows movement resumed.", "A1"],
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
