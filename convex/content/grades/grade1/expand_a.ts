import type { StrandSeed } from "../../types.ts";
import { bq, q1, num, mcq, text, makeConcept, table } from "../../_bulk.ts";

export const maths1ExpandA: StrandSeed = {
  slug: "patterns-and-space",
  title: "Patterns and Space",
  subStrands: [
    {
      slug: "algebra-patterns",
      title: "Number and Shape Patterns",
      description:
        "Spot, describe and continue number patterns and repeating shape patterns.",
      concepts: [
        makeConcept({
          slug: "number-patterns",
          title: "Number Patterns",
          summary:
            "Find the rule of a number pattern and say the next numbers.",
          principles: [
            {
              kind: "definition",
              title: "Number pattern",
              statement:
                "A number pattern is a set of numbers that follows a rule, such as adding the same number each time.",
            },
            {
              kind: "convention",
              title: "Counting patterns",
              statement:
                "Common patterns count by 1s, 2s, 5s or 10s going up, or go down by 1s, 2s or 10s.",
            },
          ],
          lesson: {
            objectives: [
              "Say the next number in a counting pattern",
              "Find a missing number in the middle of a pattern",
              "Tell whether a pattern counts by 1s, 2s, 5s or 10s, going up or down",
            ],
            explanation: [
              "A pattern repeats a rule. In 2, 4, 6, 8 we keep adding 2, so the pattern counts by twos.",
              "Patterns can go up or go down. 30, 28, 26, 24 goes down by 2 each time. 10, 20, 30 goes up by 10s.",
              "To find a missing number, find the rule first, then count on or count back from the number before the gap.",
            ],
            keyFacts: [
              {
                title: "Counting by twos",
                statement: "Even numbers 2, 4, 6, 8, 10 come from adding 2 each time.",
              },
              {
                title: "Find the rule",
                statement:
                  "Subtract the smaller number from the bigger one to see how much is added each step.",
              },
            ],
            workedExample: {
              problem:
                "Amina writes the pattern 5, 10, 15, __. What is the missing number?",
              steps: [
                "Each number is 5 more than the one before: 5 + 5 = 10, 10 + 5 = 15.",
                "The pattern counts by fives, so add 5 more: 15 + 5 = 20.",
              ],
              answer: "20",
            },
            commonMistakes: [
              "Counting by ones when the pattern actually counts by twos or fives",
              "Adding to find the rule but forgetting the pattern goes down",
              "Writing the next number but skipping the missing number in the middle",
            ],
            realLifeLink:
              "Counting by twos is used when counting pairs of shoes; counting by tens is used when counting bundles of sticks.",
            diagrams: [
              table(
                ["Pattern", "Rule", "Next number"],
                [
                  ["2, 4, 6, 8", "add 2", "10"],
                  ["5, 10, 15, 20", "add 5", "25"],
                  ["90, 80, 70", "take away 10", "60"],
                ],
                "Number patterns and their rules",
              ),
            ],
          },
          questions: [
            q1(
              "m1a-numpat-01",
              "foundation",
              "What number comes next: 2, 4, 6, 8, __?",
              num(10),
              "10",
              [
                "$8 + 2 = 10$ — the pattern adds 2 each time.",
                "The pattern counts by twos, so add 2 more to 8.",
              ],
            ),
            q1(
              "m1a-numpat-02",
              "foundation",
              "What number comes next: 5, 10, 15, 20, __?",
              num(25),
              "25",
              [
                "Add 5 to 20: $20 + 5 = 25$.",
                "The pattern counts by fives, so the next number is 25.",
              ],
            ),
            q1(
              "m1a-numpat-03",
              "foundation",
              "What number comes next: 1, 2, 3, 4, __?",
              num(5),
              "5",
              [
                "Add 1 to 4.",
                "Counting by ones, the next number after 4 is 5.",
              ],
            ),
            q1(
              "m1a-numpat-04",
              "foundation",
              "What number comes next: 30, 40, 50, __?",
              num(60),
              "60",
              [
                "Add 10 to 50: $50 + 10 = 60$.",
                "The pattern counts by tens, so the next number is 60.",
              ],
            ),
            q1(
              "m1a-numpat-05",
              "foundation",
              "What number comes next: 10, 20, 30, __?",
              num(40),
              "40",
              [
                "Add 10 to 30.",
                "Counting by tens: 30, then 40.",
              ],
            ),
            q1(
              "m1a-numpat-06",
              "foundation",
              "Counting by twos: 2, 4, 6, 8, 10, __?",
              num(12),
              "12",
              [
                "Add 2 to 10: $10 + 2 = 12$.",
                "Even numbers keep adding 2 each time.",
              ],
            ),
            q1(
              "m1a-numpat-07",
              "foundation",
              "What number comes next: 3, 6, 9, 12, __?",
              num(15),
              "15",
              [
                "Add 3 to 12: $12 + 3 = 15$.",
                "The pattern counts by threes.",
              ],
            ),
            q1(
              "m1a-numpat-08",
              "foundation",
              "A pattern goes 1, 3, 5, 7, __. What is the missing number?",
              num(9),
              "9",
              [
                "Each number is 2 more than the one before.",
                "Add 2 to 7 to get 9.",
              ],
            ),
            q1(
              "m1a-numpat-09",
              "foundation",
              "What number comes next: 25, 30, 35, __?",
              num(40),
              "40",
              [
                "Add 5 to 35: $35 + 5 = 40$.",
                "The pattern counts by fives.",
              ],
            ),
            q1(
              "m1a-numpat-10",
              "foundation",
              "Complete the pattern: 4, 8, 12, 16, __?",
              num(20),
              "20",
              [
                "Add 4 to 16: $16 + 4 = 20$.",
                "The pattern counts by fours.",
              ],
            ),
            q1(
              "m1a-numpat-11",
              "foundation",
              "What number comes next: 50, 45, 40, __?",
              num(35),
              "35",
              [
                "Take away 5 from 40: $40 - 5 = 35$.",
                "The pattern goes down by 5s.",
              ],
            ),
            q1(
              "m1a-numpat-12",
              "foundation",
              "A child counts by fives: 5, 10, 15, __. What is next?",
              num(20),
              "20",
              [
                "Add 5 to 15.",
                "Counting by fives gives 20 next.",
              ],
            ),
            q1(
              "m1a-numpat-13",
              "foundation",
              "What number comes next: 9, 8, 7, 6, __?",
              num(5),
              "5",
              [
                "Take away 1 from 6.",
                "The pattern counts backwards by ones.",
              ],
            ),
            q1(
              "m1a-numpat-14",
              "foundation",
              "Which number is missing: 2, 4, __, 8?",
              num(6),
              "6",
              [
                "The pattern adds 2 each time: 2, 4, then 6, then 8.",
                "The missing number is 6.",
              ],
            ),
            bq({
              key: "m1a-numpat-15",
              difficulty: "standard",
              prompt: "Find the missing number: 7, 14, __, 28.",
              answer: num(21),
              finalAnswer: "21",
              steps: [
                [
                  "14 - 7 = 7, so 7 is added at each step.",
                  "Find the rule by subtracting neighbouring numbers.",
                  "M1",
                ],
                [
                  "14 + 7 = 21, and 21 + 7 = 28.",
                  "The missing number keeps the pattern going to 28.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1a-numpat-16",
              "standard",
              "Find the missing number: 10, 20, __, 40.",
              num(30),
              "30",
              [
                "The pattern adds 10 each time.",
                "20 + 10 = 30, and 30 + 10 = 40.",
              ],
            ),
            q1(
              "m1a-numpat-17",
              "standard",
              "What is the rule of the pattern 5, 10, 15, 20?",
              mcq(
                [
                  "Counting by ones",
                  "Counting by twos",
                  "Counting by fives",
                  "Counting by tens",
                ],
                2,
              ),
              "Counting by fives",
              [
                "Each number is 5 more than the one before.",
                "The pattern counts by fives.",
              ],
            ),
            q1(
              "m1a-numpat-18",
              "standard",
              "What is the rule of the pattern 3, 6, 9, 12?",
              mcq(
                [
                  "Counting by ones",
                  "Counting by twos",
                  "Counting by threes",
                  "Counting by tens",
                ],
                2,
              ),
              "Counting by threes",
              [
                "12 - 9 = 3, so 3 is added each time.",
                "The pattern counts by threes.",
              ],
            ),
            q1(
              "m1a-numpat-19",
              "standard",
              "Find the missing number: 11, 22, 33, __.",
              num(44),
              "44",
              [
                "Each number is 11 more than the one before.",
                "33 + 11 = 44.",
              ],
            ),
            q1(
              "m1a-numpat-20",
              "standard",
              "A pattern is 100, 90, 80, __. What is next?",
              num(70),
              "70",
              [
                "Each number is 10 less than the one before.",
                "80 - 10 = 70.",
              ],
            ),
            q1(
              "m1a-numpat-21",
              "standard",
              "Which number comes next: 6, 12, 18, __?",
              num(24),
              "24",
              [
                "Add 6 to 18: $18 + 6 = 24$.",
                "The pattern counts by sixes.",
              ],
            ),
            q1(
              "m1a-numpat-22",
              "standard",
              "Otieno writes 4, 8, 12, 16. What is the rule?",
              mcq(
                [
                  "Add 2 each time",
                  "Add 4 each time",
                  "Add 8 each time",
                  "Count by tens",
                ],
                1,
              ),
              "Add 4 each time",
              [
                "8 - 4 = 4, 12 - 8 = 4, 16 - 12 = 4.",
                "Four is added at each step.",
              ],
            ),
            q1(
              "m1a-numpat-23",
              "standard",
              "Find the missing number: 15, 20, __, 30, 35.",
              num(25),
              "25",
              [
                "The pattern adds 5 each time.",
                "20 + 5 = 25, and 25 + 5 = 30.",
              ],
            ),
            q1(
              "m1a-numpat-24",
              "standard",
              "Kamau's pattern is 12, 14, 16, 18, __. What is next?",
              num(20),
              "20",
              [
                "Add 2 to 18: $18 + 2 = 20$.",
                "The pattern counts by twos.",
              ],
            ),
            q1(
              "m1a-numpat-25",
              "standard",
              "A pattern is 5, 10, 15, __, 25. What is missing?",
              num(20),
              "20",
              [
                "The pattern counts by fives.",
                "15 + 5 = 20, and 20 + 5 = 25.",
              ],
            ),
            q1(
              "m1a-numpat-26",
              "advanced",
              "What number comes next: 4, 7, 10, 13, __?",
              num(16),
              "16",
              [
                "Each number is 3 more than the one before.",
                "13 + 3 = 16.",
              ],
            ),
            q1(
              "m1a-numpat-27",
              "advanced",
              "What number comes next: 2, 4, 8, 16, __?",
              num(32),
              "32",
              [
                "Each number is double the one before: $16 \\times 2 = 32$.",
                "The next number is 32.",
              ],
            ),
            q1(
              "m1a-numpat-28",
              "advanced",
              "A pattern starts at 50 and goes down by 5 each time: 50, 45, 40, 35, __?",
              num(30),
              "30",
              [
                "Take away 5 from 35: $35 - 5 = 30$.",
                "The pattern goes down by 5s.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "shape-colour-patterns",
          title: "Repeating Shape and Colour Patterns",
          summary:
            "Spot the repeating part of a pattern of shapes and colours and say what comes next.",
          principles: [
            {
              kind: "definition",
              title: "Repeating pattern",
              statement:
                "A repeating pattern is made of a unit that comes again and again, like circle, square, circle, square.",
            },
            {
              kind: "convention",
              title: "Pattern units",
              statement:
                "AB means two things repeat (circle, square). ABC means three things repeat. AABB means two of one, then two of another.",
            },
          ],
          lesson: {
            objectives: [
              "Name the repeating unit of a pattern",
              "Say what shape or colour comes next",
              "Copy and continue a repeating pattern",
            ],
            explanation: [
              "A pattern has a repeating unit — the smallest part that repeats. In red, blue, red, blue the unit is red, blue (an AB pattern).",
              "In circle, square, triangle, circle, square, triangle the unit is three shapes (an ABC pattern).",
              "To continue a pattern, look at the unit and repeat it. After circle, square, circle, square comes circle again.",
            ],
            keyFacts: [
              {
                title: "Find the unit",
                statement:
                  "Find the shortest part that repeats; that is the unit of the pattern.",
              },
              {
                title: "AB pattern",
                statement:
                  "An AB pattern has two things in its unit, like triangle, circle, triangle, circle.",
              },
            ],
            workedExample: {
              problem:
                "Wanjiru has beads in this pattern: red, blue, red, blue, red, __. What colour bead comes next?",
              steps: [
                "The repeating unit is red, blue.",
                "After red comes blue, so the next bead is blue.",
              ],
              answer: "blue",
            },
            commonMistakes: [
              "Starting the pattern again from the beginning instead of continuing",
              "Missing a colour when the unit has three or more parts",
              "Thinking the unit is the whole row instead of the smallest repeating part",
            ],
            realLifeLink:
              "Beads, beads curtains, and tile patterns on floors are all repeating patterns that we can describe and continue.",
            diagrams: [
              table(
                ["Pattern", "Unit", "Type"],
                [
                  ["circle, square, circle, square", "circle, square", "AB"],
                  ["red, green, blue, red, green", "red, green, blue", "ABC"],
                  ["big, big, small, small", "big, big, small, small", "AABB"],
                ],
                "Repeating patterns and their units",
              ),
            ],
          },
          questions: [
            q1(
              "m1a-shpat-01",
              "foundation",
              "A pattern is: circle, square, circle, square, circle, __. What comes next?",
              mcq(["circle", "square", "triangle", "star"], 1),
              "square",
              [
                "The unit is circle, square; after circle comes square.",
                "The next shape is square.",
              ],
            ),
            q1(
              "m1a-shpat-02",
              "foundation",
              "A pattern is: red, blue, red, blue, __. What colour comes next?",
              mcq(["red", "blue", "green", "yellow"], 1),
              "blue",
              [
                "The unit is red, blue; after red comes blue.",
                "The next colour is blue.",
              ],
            ),
            q1(
              "m1a-shpat-03",
              "foundation",
              "A pattern is: big, small, big, small, big, __. What comes next?",
              mcq(["big", "small", "medium"], 1),
              "small",
              [
                "The unit is big, small; after big comes small.",
                "The next size is small.",
              ],
            ),
            q1(
              "m1a-shpat-04",
              "foundation",
              "A pattern is: triangle, triangle, square, triangle, triangle, square, __. What comes next?",
              mcq(["triangle", "square", "circle"], 0),
              "triangle",
              [
                "The unit is triangle, triangle, square (ABC with a double).",
                "After the square the pattern restarts, so triangle comes next.",
              ],
            ),
            q1(
              "m1a-shpat-05",
              "foundation",
              "The beads go: yellow, red, yellow, red, yellow, __. What colour is next?",
              mcq(["yellow", "red", "green"], 1),
              "red",
              [
                "The unit is yellow, red; after yellow comes red.",
                "The next bead is red.",
              ],
            ),
            q1(
              "m1a-shpat-06",
              "foundation",
              "A pattern is: star, moon, star, moon, star, moon, __. What comes next?",
              mcq(["star", "moon", "sun"], 0),
              "star",
              [
                "The unit is star, moon; after moon the pattern restarts with star.",
                "The next symbol is star.",
              ],
            ),
            q1(
              "m1a-shpat-07",
              "foundation",
              "A pattern is: up, down, up, down, up, __. What comes next?",
              mcq(["up", "down", "left"], 1),
              "down",
              [
                "The unit is up, down; after up comes down.",
                "The next arrow points down.",
              ],
            ),
            q1(
              "m1a-shpat-08",
              "foundation",
              "Which shape comes next: square, circle, square, circle, __?",
              mcq(["square", "circle", "triangle"], 0),
              "square",
              [
                "The unit is square, circle; after circle the pattern restarts with square.",
                "The next shape is square.",
              ],
            ),
            q1(
              "m1a-shpat-09",
              "foundation",
              "The pattern is: clapping, stamping, clapping, stamping, __. What action comes next?",
              mcq(["clapping", "stamping", "jumping"], 1),
              "stamping",
              [
                "The unit is clapping, stamping; after clapping comes stamping.",
                "The next action is stamping.",
              ],
            ),
            q1(
              "m1a-shpat-10",
              "foundation",
              "A pattern is: black, white, black, white, black, __. What colour comes next?",
              mcq(["black", "white", "grey"], 1),
              "white",
              [
                "The unit is black, white; after black comes white.",
                "The next colour is white.",
              ],
            ),
            q1(
              "m1a-shpat-11",
              "foundation",
              "A pattern is: heart, heart, star, heart, heart, star, __. What comes next?",
              mcq(["heart", "star", "circle"], 0),
              "heart",
              [
                "The unit is heart, heart, star; after the star the pattern restarts.",
                "The next symbol is heart.",
              ],
            ),
            q1(
              "m1a-shpat-12",
              "foundation",
              "A pattern is: thin, thick, thin, thick, thin, __. What comes next?",
              mcq(["thin", "thick", "medium"], 1),
              "thick",
              [
                "The unit is thin, thick; after thin comes thick.",
                "The next line is thick.",
              ],
            ),
            q1(
              "m1a-shpat-13",
              "foundation",
              "The flags go: green, white, black, green, white, black, __. What colour is next?",
              mcq(["green", "white", "black"], 0),
              "green",
              [
                "The unit is green, white, black; after black the pattern restarts.",
                "The next flag is green.",
              ],
            ),
            q1(
              "m1a-shpat-14",
              "foundation",
              "A pattern is: dot, line, dot, line, dot, __. What comes next?",
              mcq(["dot", "line", "square"], 1),
              "line",
              [
                "The unit is dot, line; after dot comes line.",
                "The next mark is a line.",
              ],
            ),
            q1(
              "m1a-shpat-15",
              "standard",
              "A pattern is: circle, square, triangle, circle, square, triangle, circle, __. What comes next?",
              mcq(["circle", "square", "triangle"], 1),
              "square",
              [
                "The unit is circle, square, triangle (an ABC pattern).",
                "After circle comes square.",
              ],
            ),
            q1(
              "m1a-shpat-16",
              "standard",
              "The pattern is: red, red, blue, red, red, blue, __. What colour comes next?",
              mcq(["red", "blue", "green"], 0),
              "red",
              [
                "The unit is red, red, blue; after blue the pattern restarts with red.",
                "The next colour is red.",
              ],
            ),
            q1(
              "m1a-shpat-17",
              "standard",
              "What is the repeating unit of: big, small, small, big, small, small?",
              mcq(["big, small", "big, small, small", "small, small", "big"], 1),
              "big, small, small",
              [
                "The shortest part that repeats is big, small, small.",
                "That is an AAB pattern.",
              ],
            ),
            q1(
              "m1a-shpat-18",
              "standard",
              "Which pattern is an AB pattern?",
              mcq(
                [
                  "circle, square, circle, square",
                  "red, green, blue, red, green, blue",
                  "big, big, small, big, big, small",
                  "1, 2, 3, 4, 5, 6",
                ],
                0,
              ),
              "circle, square, circle, square",
              [
                "An AB pattern has two things repeating.",
                "Only circle, square repeats a two-part unit.",
              ],
            ),
            q1(
              "m1a-shpat-19",
              "standard",
              "A pattern is: sunny, cloudy, rainy, sunny, cloudy, __. What comes next?",
              mcq(["sunny", "cloudy", "rainy"], 2),
              "rainy",
              [
                "The unit is sunny, cloudy, rainy.",
                "After cloudy comes rainy.",
              ],
            ),
            q1(
              "m1a-shpat-20",
              "standard",
              "Baraka draws: arrow right, arrow up, arrow right, arrow up, __. What comes next?",
              mcq(["arrow right", "arrow up", "arrow down"], 0),
              "arrow right",
              [
                "The unit is right, up; after up the pattern restarts with right.",
                "The next arrow points right.",
              ],
            ),
            q1(
              "m1a-shpat-21",
              "standard",
              "The pattern is: banana, orange, mango, banana, orange, __. What fruit comes next?",
              mcq(["banana", "orange", "mango"], 2),
              "mango",
              [
                "The unit is banana, orange, mango.",
                "After orange comes mango.",
              ],
            ),
            q1(
              "m1a-shpat-22",
              "standard",
              "A class lines up: boy, girl, boy, girl, boy, __. What comes next?",
              mcq(["boy", "girl", "teacher"], 1),
              "girl",
              [
                "The unit is boy, girl; after boy comes girl.",
                "The next person is a girl.",
              ],
            ),
            q1(
              "m1a-shpat-23",
              "standard",
              "The pattern is: clap, clap, stamp, clap, clap, stamp, __. What comes next?",
              mcq(["clap", "stamp", "jump"], 0),
              "clap",
              [
                "The unit is clap, clap, stamp; after stamp the pattern restarts.",
                "The next action is clap.",
              ],
            ),
            q1(
              "m1a-shpat-24",
              "standard",
              "A pattern is: short, tall, short, tall, short, tall, __. What comes next?",
              mcq(["short", "tall", "medium"], 0),
              "short",
              [
                "The unit is short, tall; the pattern ends with tall, so it restarts with short.",
                "The next size is short.",
              ],
            ),
            q1(
              "m1a-shpat-25",
              "standard",
              "The tiles go: red, blue, red, blue, red, blue, __. What colour is next?",
              mcq(["red", "blue", "green"], 0),
              "red",
              [
                "The unit is red, blue; after blue the pattern restarts with red.",
                "The next tile is red.",
              ],
            ),
            bq({
              key: "m1a-shpat-26",
              difficulty: "advanced",
              prompt: "A pattern is: A, B, B, A, B, B, __. What letter comes next?",
              answer: mcq(["A", "B", "C"], 0),
              finalAnswer: "A",
              steps: [
                [
                  "The repeating unit is A, B, B.",
                  "Find the shortest part that repeats.",
                  "M1",
                ],
                [
                  "The pattern ends with B, B, so the unit is complete and the next letter is A.",
                  "After the unit finishes, the pattern restarts with A.",
                  "A1",
                ],
              ],
            }),
            q1(
              "m1a-shpat-27",
              "advanced",
              "A pattern goes: 1 star, 2 stars, 1 star, 2 stars, 1 star, __. How many stars come next?",
              mcq(["1", "2", "3"], 1),
              "2",
              [
                "The unit is 1 star, 2 stars; after 1 star comes 2 stars.",
                "The next group has 2 stars.",
              ],
            ),
            q1(
              "m1a-shpat-28",
              "advanced",
              "Which of these continues the pattern: up, up, down, up, up, down, __?",
              mcq(["up", "down", "left"], 0),
              "up",
              [
                "The unit is up, up, down; after down the pattern restarts with up.",
                "The next arrow points up.",
              ],
            ),
          ],
        }),
      ],
    },
    {
      slug: "space-and-shapes",
      title: "Space and Shapes",
      description:
        "Name 2D shapes, count their sides and corners, and use position words.",
      concepts: [
        makeConcept({
          slug: "two-dimensional-shapes",
          title: "Two-Dimensional Shapes",
          summary:
            "Name circles, squares, rectangles and triangles and count their sides and corners.",
          principles: [
            {
              kind: "definition",
              title: "2D shape",
              statement:
                "A 2D shape is flat, like shapes drawn on paper: circles, squares, rectangles and triangles.",
            },
            {
              kind: "convention",
              title: "Sides and corners",
              statement:
                "A side is a straight edge; a corner is where two sides meet. A triangle has 3 sides and 3 corners.",
            },
          ],
          lesson: {
            objectives: [
              "Name common 2D shapes",
              "Count the sides and corners of a shape",
              "Match shapes to real-life objects",
            ],
            explanation: [
              "A circle is round with no sides or corners. A square has 4 equal sides and 4 corners. A rectangle has 4 sides with opposite sides equal. A triangle has 3 sides and 3 corners.",
              "We can find shapes all around us: a ball is round like a circle, a book cover looks like a rectangle, and a slice of pizza is a triangle.",
              "To count sides, trace around the shape with your finger and count each straight edge. To count corners, count each point where two sides meet.",
            ],
            keyFacts: [
              {
                title: "Circle",
                statement: "A circle is round and has no sides and no corners.",
              },
              {
                title: "Square and rectangle",
                statement:
                  "Both have 4 sides and 4 corners; a square has all sides equal.",
              },
              {
                title: "Triangle",
                statement: "A triangle has 3 sides and 3 corners.",
              },
            ],
            workedExample: {
              problem:
                "How many sides and corners does a rectangle have?",
              steps: [
                "Trace the rectangle: top, right, bottom, left — 4 sides.",
                "Corners are where sides meet: 4 corners.",
              ],
              answer: "4 sides and 4 corners",
            },
            commonMistakes: [
              "Saying a circle has 1 side or 0 corners incorrectly (it has no straight sides)",
              "Counting a curved edge as more than one side",
              "Mixing up squares and rectangles because both have 4 sides",
            ],
            realLifeLink:
              "Shapes are everywhere: clock faces are circles, windows are rectangles, and roof tops can be triangles.",
            diagrams: [
              table(
                ["Shape", "Sides", "Corners", "Looks like"],
                [
                  ["Circle", "0", "0", "a plate or coin"],
                  ["Square", "4", "4", "a window pane"],
                  ["Rectangle", "4", "4", "a door or book"],
                  ["Triangle", "3", "3", "a slice of pizza"],
                ],
                "Common 2D shapes",
              ),
            ],
          },
          questions: [
            q1(
              "m1a-2dshape-01",
              "foundation",
              "Which shape is round and has no sides or corners?",
              mcq(["Square", "Circle", "Triangle", "Rectangle"], 1),
              "Circle",
              [
                "A circle is round with a curved edge.",
                "It has no straight sides and no corners.",
              ],
            ),
            q1(
              "m1a-2dshape-02",
              "foundation",
              "How many sides does a triangle have?",
              num(3),
              "3",
              [
                "Trace the triangle: 3 straight edges.",
                "A triangle has 3 sides.",
              ],
            ),
            q1(
              "m1a-2dshape-03",
              "foundation",
              "How many corners does a square have?",
              num(4),
              "4",
              [
                "A square has 4 sides that meet at 4 corners.",
                "The answer is 4.",
              ],
            ),
            q1(
              "m1a-2dshape-04",
              "foundation",
              "Which shape has 4 equal sides?",
              mcq(["Circle", "Triangle", "Square", "Rectangle"], 2),
              "Square",
              [
                "A square has 4 sides that are all the same length.",
                "A rectangle's sides are not all equal.",
              ],
            ),
            q1(
              "m1a-2dshape-05",
              "foundation",
              "A coin is shaped like which 2D shape?",
              mcq(["Square", "Triangle", "Circle", "Rectangle"], 2),
              "Circle",
              [
                "A coin is round, like a circle.",
                "Coins have a curved edge with no corners.",
              ],
            ),
            q1(
              "m1a-2dshape-06",
              "foundation",
              "How many sides does a rectangle have?",
              num(4),
              "4",
              [
                "Trace the rectangle: top, right, bottom, left.",
                "A rectangle has 4 sides.",
              ],
            ),
            q1(
              "m1a-2dshape-07",
              "foundation",
              "Name the shape that has 3 sides and 3 corners.",
              text(["triangle", "a triangle"]),
              "triangle",
              [
                "A shape with 3 sides and 3 corners is a triangle.",
                "The name triangle means three angles.",
              ],
            ),
            q1(
              "m1a-2dshape-08",
              "foundation",
              "A door looks like which shape?",
              mcq(["Circle", "Triangle", "Rectangle", "Square"], 2),
              "Rectangle",
              [
                "A door is taller than it is wide, with 4 sides.",
                "That makes it a rectangle.",
              ],
            ),
            q1(
              "m1a-2dshape-09",
              "foundation",
              "How many corners does a circle have?",
              num(0),
              "0",
              [
                "A circle is curved all the way round.",
                "It has no corners.",
              ],
            ),
            q1(
              "m1a-2dshape-10",
              "foundation",
              "A slice of pizza is shaped like which 2D shape?",
              mcq(["Circle", "Square", "Triangle", "Rectangle"], 2),
              "Triangle",
              [
                "A pizza slice has 3 sides.",
                "It is a triangle.",
              ],
            ),
            q1(
              "m1a-2dshape-11",
              "foundation",
              "Which shape has no straight sides?",
              mcq(["Square", "Triangle", "Circle", "Rectangle"], 2),
              "Circle",
              [
                "A circle's edge is curved, not straight.",
                "All other shapes have straight sides.",
              ],
            ),
            q1(
              "m1a-2dshape-12",
              "foundation",
              "How many sides does a square have?",
              num(4),
              "4",
              [
                "Trace the square: 4 equal edges.",
                "A square has 4 sides.",
              ],
            ),
            q1(
              "m1a-2dshape-13",
              "foundation",
              "A window shaped like a square has how many corners?",
              num(4),
              "4",
              [
                "A square window has 4 corners.",
                "Each corner is where two sides meet.",
              ],
            ),
            q1(
              "m1a-2dshape-14",
              "foundation",
              "Which of these is NOT a 2D shape?",
              mcq(["Circle", "Square", "Cube", "Triangle"], 2),
              "Cube",
              [
                "A cube is a 3D shape — it has depth.",
                "2D shapes are flat.",
              ],
            ),
            q1(
              "m1a-2dshape-15",
              "standard",
              "How many sides and corners does a triangle have altogether?",
              num(6),
              "6",
              [
                "3 sides + 3 corners = 6.",
                "A triangle has 3 of each.",
              ],
            ),
            q1(
              "m1a-2dshape-16",
              "standard",
              "Which shape has more corners: a square or a triangle?",
              mcq(["Triangle", "Square", "They are equal", "Circle"], 1),
              "Square",
              [
                "A square has 4 corners; a triangle has 3.",
                "4 is more than 3.",
              ],
            ),
            q1(
              "m1a-2dshape-17",
              "standard",
              "A book cover looks like which shape?",
              mcq(["Circle", "Rectangle", "Triangle", "Square"], 1),
              "Rectangle",
              [
                "A book cover is longer than it is wide with 4 sides.",
                "That makes it a rectangle.",
              ],
            ),
            q1(
              "m1a-2dshape-18",
              "standard",
              "Which shape has the fewest sides?",
              mcq(["Square", "Circle", "Triangle", "Rectangle"], 1),
              "Circle",
              [
                "A circle has 0 sides; a triangle has 3, the others 4.",
                "Circle has the fewest.",
              ],
            ),
            q1(
              "m1a-2dshape-19",
              "standard",
              "A shape has 4 sides but only 2 are the same length pairs. What is it most likely?",
              mcq(["Square", "Rectangle", "Triangle", "Circle"], 1),
              "Rectangle",
              [
                "A rectangle has 4 sides with opposite sides equal.",
                "A square would have all 4 sides equal.",
              ],
            ),
            q1(
              "m1a-2dshape-20",
              "standard",
              "How many corners does a rectangle have?",
              num(4),
              "4",
              [
                "A rectangle has 4 sides meeting at 4 corners.",
                "The answer is 4.",
              ],
            ),
            q1(
              "m1a-2dshape-21",
              "standard",
              "A soccer ball panel and a plate are both shaped like a __.",
              mcq(["Square", "Triangle", "Circle", "Rectangle"], 2),
              "Circle",
              [
                "Both are round objects.",
                "Round objects match the circle shape.",
              ],
            ),
            q1(
              "m1a-2dshape-22",
              "standard",
              "Which shape has exactly 3 corners?",
              mcq(["Square", "Rectangle", "Circle", "Triangle"], 3),
              "Triangle",
              [
                "A triangle has 3 corners.",
                "Squares and rectangles have 4; a circle has 0.",
              ],
            ),
            q1(
              "m1a-2dshape-23",
              "standard",
              "A traffic sign shaped like an equilateral triangle has how many sides?",
              num(3),
              "3",
              [
                "All triangles have 3 sides.",
                "The answer is 3.",
              ],
            ),
            q1(
              "m1a-2dshape-24",
              "standard",
              "Which pair of shapes both have 4 sides?",
              mcq(
                [
                  "Circle and triangle",
                  "Square and rectangle",
                  "Circle and square",
                  "Triangle and circle",
                ],
                1,
              ),
              "Square and rectangle",
              [
                "Both squares and rectangles have 4 sides.",
                "Triangles have 3 and circles have 0.",
              ],
            ),
            q1(
              "m1a-2dshape-25",
              "standard",
              "A ruler is shaped like which 2D shape?",
              mcq(["Circle", "Square", "Rectangle", "Triangle"], 2),
              "Rectangle",
              [
                "A ruler is long, flat and has 4 sides.",
                "It matches a rectangle.",
              ],
            ),
            q1(
              "m1a-2dshape-26",
              "advanced",
              "Which shape has 4 sides and 4 corners but is NOT a square?",
              mcq(["Triangle", "Rectangle", "Circle", "Pentagon"], 1),
              "Rectangle",
              [
                "A rectangle has 4 sides and 4 corners.",
                "Unlike a square, its sides are not all equal.",
              ],
            ),
            q1(
              "m1a-2dshape-27",
              "advanced",
              "How many sides do 2 triangles have altogether?",
              num(6),
              "6",
              [
                "One triangle has 3 sides; two have $3 + 3 = 6$.",
                "The total is 6 sides.",
              ],
            ),
            q1(
              "m1a-2dshape-28",
              "advanced",
              "A shape has no corners and no straight sides. Which shape is it?",
              mcq(["Square", "Triangle", "Circle", "Rectangle"], 2),
              "Circle",
              [
                "Only a circle has a curved edge with no corners.",
                "All other shapes have corners and straight sides.",
              ],
            ),
          ],
        }),
        makeConcept({
          slug: "position-and-direction",
          title: "Position and Direction",
          summary:
            "Use words like above, below, left, right, inside, outside and between.",
          principles: [
            {
              kind: "definition",
              title: "Position words",
              statement:
                "Position words tell where something is: above, below, left, right, inside, outside, in front, behind and between.",
            },
            {
              kind: "convention",
              title: "Left and right",
              statement:
                "Left and right depend on which way you face. Your left hand is on your left side.",
            },
          ],
          lesson: {
            objectives: [
              "Use position words to describe where things are",
              "Tell left from right",
              "Put objects in order using first, next, last",
            ],
            explanation: [
              "We use position words to say where things are. The sun is above the tree; the roots are below the ground. A cat inside a box is surrounded by the box walls.",
              "Left and right are directions. Hold up your left hand — that side is your left. When you face forward, your left hand is on the left side of your body.",
              "We also order things: first, second, third, last. In a queue, the child at the front is first and the child at the back is last.",
            ],
            keyFacts: [
              {
                title: "Above and below",
                statement:
                  "Above means higher than; below means lower than.",
              },
              {
                title: "Inside and outside",
                statement:
                  "Inside means within a boundary; outside means beyond it.",
              },
              {
                title: "Left and right",
                statement:
                  "Left and right depend on the direction you face.",
              },
            ],
            workedExample: {
              problem:
                "A book is on the table. The table is on the floor. Where is the book?",
              steps: [
                "The book is above the table.",
                "The table is above the floor, so the book is above the floor too.",
              ],
              answer: "The book is above the table and above the floor",
            },
            commonMistakes: [
              "Mixing up left and right when facing a different direction",
              "Saying 'under' instead of 'below' or 'behind' when describing depth",
              "Confusing 'between' with 'next to'",
            ],
            realLifeLink:
              "Position words help us follow directions: 'put your left shoe on first', 'the shop is between the bank and the school'.",
            diagrams: [
              table(
                ["Word", "Meaning", "Example"],
                [
                  ["above", "higher than", "the moon is above the tree"],
                  ["below", "lower than", "the roots are below the ground"],
                  ["inside", "within", "a pencil inside a box"],
                  ["between", "in the middle of two", "a child between two friends"],
                ],
                "Position words",
              ),
            ],
          },
          questions: [
            q1(
              "m1a-position-01",
              "foundation",
              "The bird is flying ___ the tree. Which word fits?",
              mcq(["below", "above", "inside", "behind"], 1),
              "above",
              [
                "A flying bird is higher than the tree.",
                "Above means higher than.",
              ],
            ),
            q1(
              "m1a-position-02",
              "foundation",
              "The roots of a tree are ___ the ground. Which word fits?",
              mcq(["above", "below", "inside", "between"], 1),
              "below",
              [
                "Roots grow under the ground, lower than the surface.",
                "Below means lower than.",
              ],
            ),
            q1(
              "m1a-position-03",
              "foundation",
              "A pencil is ___ the box. Which word fits?",
              mcq(["outside", "inside", "above", "below"], 1),
              "inside",
              [
                "The pencil is within the box.",
                "Inside means within a boundary.",
              ],
            ),
            q1(
              "m1a-position-04",
              "foundation",
              "Hold up your left hand. Which side of your body is it on?",
              mcq(["Right", "Left", "Top", "Back"], 1),
              "Left",
              [
                "Your left hand is on your left side.",
                "That is how we know left from right.",
              ],
            ),
            q1(
              "m1a-position-05",
              "foundation",
              "The cat is hiding ___ the bed. Which word fits?",
              mcq(["above", "below", "inside", "behind"], 3),
              "behind",
              [
                "Hiding behind means at the back of the bed.",
                "Behind describes depth position.",
              ],
            ),
            q1(
              "m1a-position-06",
              "foundation",
              "A ball is ___ the box, not within it. Which word fits?",
              mcq(["inside", "between", "outside", "above"], 2),
              "outside",
              [
                "Outside means beyond the boundary of the box.",
                "The ball is not within the box.",
              ],
            ),
            q1(
              "m1a-position-07",
              "foundation",
              "Amina stands ___ Wanjiru and Kamau in the line. Which word fits?",
              mcq(["behind", "between", "above", "outside"], 1),
              "between",
              [
                "Between means in the middle of two people.",
                "Amina is in the middle of Wanjiru and Kamau.",
              ],
            ),
            q1(
              "m1a-position-08",
              "foundation",
              "The teacher stands ___ the class. Which word fits?",
              mcq(["below", "in front of", "behind", "inside"], 1),
              "in front of",
              [
                "The teacher faces the class from the front.",
                "In front of describes position facing the class.",
              ],
            ),
            q1(
              "m1a-position-09",
              "foundation",
              "The cloud is ___ the sky. Which word fits?",
              mcq(["below", "inside", "between", "outside"], 1),
              "inside",
              [
                "The cloud is within the sky.",
                "Inside means within.",
              ],
            ),
            q1(
              "m1a-position-10",
              "foundation",
              "The sun is ___ the horizon in the morning. Which word fits?",
              mcq(["below", "above", "inside", "behind"], 1),
              "above",
              [
                "The rising sun is higher than the horizon.",
                "Above means higher than.",
              ],
            ),
            q1(
              "m1a-position-11",
              "foundation",
              "In a queue, the child at the ___ is first. Which word fits?",
              mcq(["back", "front", "side", "top"], 1),
              "front",
              [
                "The first person in a queue stands at the front.",
                "Front describes the leading position.",
              ],
            ),
            q1(
              "m1a-position-12",
              "foundation",
              "The book is ___ the bag. Which word fits?",
              mcq(["inside", "outside", "above", "below"], 0),
              "inside",
              [
                "The book is within the bag.",
                "Inside means within.",
              ],
            ),
            q1(
              "m1a-position-13",
              "foundation",
              "The ant is ___ the table. Which word fits?",
              mcq(["above", "below", "inside", "between"], 1),
              "below",
              [
                "The ant is under the table, lower than it.",
                "Below means lower than.",
              ],
            ),
            q1(
              "m1a-position-14",
              "foundation",
              "Kamau is ___ the last child in the line. Which word fits?",
              mcq(["first", "between", "last", "middle"], 2),
              "last",
              [
                "The last child is at the end of the line.",
                "Last describes the final position.",
              ],
            ),
            q1(
              "m1a-position-15",
              "standard",
              "If you face the door, your left hand points to the ___.",
              mcq(["right", "left", "back", "ceiling"], 1),
              "left",
              [
                "Your left hand is always on your left side.",
                "Facing a direction does not change which hand is left.",
              ],
            ),
            q1(
              "m1a-position-16",
              "standard",
              "The shop is ___ the bank and the school. Which word fits?",
              mcq(["behind", "between", "above", "outside"], 1),
              "between",
              [
                "Between means in the middle of two places.",
                "The shop is in the middle of the bank and the school.",
              ],
            ),
            q1(
              "m1a-position-17",
              "standard",
              "Which is correct: the picture is ___ the wall?",
              mcq(["inside", "on", "between", "behind"], 1),
              "on",
              [
                "A picture hangs on the wall surface.",
                "On describes contact with a surface.",
              ],
            ),
            q1(
              "m1a-position-18",
              "standard",
              "The teacher says 'Put your right hand up.' Which hand should go up?",
              mcq(["Left hand", "Right hand", "Both hands", "Either hand"], 1),
              "Right hand",
              [
                "Right hand means the hand on your right side.",
                "That is the correct hand to raise.",
              ],
            ),
            q1(
              "m1a-position-19",
              "standard",
              "A ball is ___ the box and the bag. Which word fits?",
              mcq(["inside", "between", "above", "below"], 1),
              "between",
              [
                "Between means in the middle of two objects.",
                "The ball is between the box and the bag.",
              ],
            ),
            q1(
              "m1a-position-20",
              "standard",
              "The baby is ___ its mother. Which word fits?",
              mcq(["behind", "in front of", "between", "outside"], 1),
              "in front of",
              [
                "The baby faces away from the mother, in front.",
                "In front of describes facing position.",
              ],
            ),
            q1(
              "m1a-position-21",
              "standard",
              "Which object is likely to be below the table?",
              mcq(["A cup on the table", "A cat under the table", "A picture on the wall", "A clock above the door"], 1),
              "A cat under the table",
              [
                "Below the table means under it.",
                "A cat under the table is lower than the table surface.",
              ],
            ),
            q1(
              "m1a-position-22",
              "standard",
              "The runner is ___ the other runners. Which word fits?",
              mcq(["first", "last", "between", "above"], 0),
              "first",
              [
                "The first runner is at the front of the race.",
                "First describes the leading position.",
              ],
            ),
            q1(
              "m1a-position-23",
              "standard",
              "A fish is ___ the water. Which word fits?",
              mcq(["outside", "above", "inside", "behind"], 2),
              "inside",
              [
                "The fish is within the water.",
                "Inside means within.",
              ],
            ),
            bq({
              key: "m1a-position-24",
              difficulty: "standard",
              prompt:
                "If Amina is to the left of Baraka, then Baraka is to the ___ of Amina. Write the missing word.",
              answer: text(["right", "the right"]),
              finalAnswer: "right",
              steps: [
                [
                  "Position is relative: if Amina is on Baraka's left, then Baraka must be on Amina's right.",
                  "Think of two people facing each other.",
                  "M1",
                ],
                ["Baraka is to the right of Amina.", "The correct position word is right.", "A1"],
              ],
            }),
            q1(
              "m1a-position-25",
              "standard",
              "The picture hangs ___ the wall. Which word fits?",
              mcq(["inside", "on", "between", "below"], 1),
              "on",
              [
                "The picture is attached to the wall surface.",
                "On describes contact with a surface.",
              ],
            ),
            q1(
              "m1a-position-26",
              "advanced",
              "If you turn around to face the opposite direction, your left hand now points to the ___.",
              mcq(["left", "right", "front", "back"], 1),
              "right",
              [
                "Turning around changes which side of the room your left hand points to.",
                "Your left hand still points to your own left, but relative to the room it now points to the right side.",
              ],
            ),
            q1(
              "m1a-position-27",
              "advanced",
              "A, B and C stand in a line. B is between A and C. If A is first, who is last?",
              mcq(["A", "B", "C", "Cannot tell"], 2),
              "C",
              [
                "A is first, B is between, so C must be last.",
                "The order is A, B, C.",
              ],
            ),
            q1(
              "m1a-position-28",
              "advanced",
              "The bird is above the tree, and the tree is above the house. Where is the bird?",
              mcq(["Below the house", "Above the house", "Inside the house", "Between the tree and house"], 1),
              "Above the house",
              [
                "If the bird is above the tree and the tree is above the house, the bird is above the house too.",
                "Position chains: higher than the higher object is still higher.",
              ],
            ),
          ],
        }),
      ],
    },
  ],
};
