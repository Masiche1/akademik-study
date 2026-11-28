import type { StrandSeed } from "../../types.ts";
import type { Answer } from "../../../schema/content.ts";
import { flow, makeConcept, s, table, vq } from "../../science/_helpers.ts";

/* KICD Grade 11 Mathematics.
 * Strands: Algebra; Geometry and Trigonometry. */

const mcq = (options: string[], correctIndex: number): Answer => ({
  type: "mcq",
  options,
  correctIndex,
});
const num = (value: number, unit?: string, tolerance?: number): Answer => ({
  type: "numeric",
  value,
  ...(unit ? { unit } : {}),
  ...(tolerance !== undefined ? { tolerance } : {}),
});
const text = (...accepted: string[]): Answer => ({ type: "text", accepted });

/* ------------------------------------------------------------------ */
/* Shared diagrams                                                    */
/* ------------------------------------------------------------------ */

const eliminationTable = table(
  ["Equation", "Operation", "Result"],
  [
    ["2x + 3y = 12", "Keep as equation 1", "Equation 1"],
    ["x - y = 1", "Multiply by 3", "3x - 3y = 3"],
    ["2x + 3y = 12", "Subtract the new equation", "-5y = 9 → y = -9/5"],
  ],
  "Elimination method for simultaneous equations",
);

const trigTable = table(
  ["Ratio", "Definition", "For angle θ"],
  [
    ["Sine", "sin θ = opposite / hypotenuse", "Opposite side over hypotenuse"],
    [
      "Cosine",
      "cos θ = adjacent / hypotenuse",
      "Adjacent side over hypotenuse",
    ],
    [
      "Tangent",
      "tan θ = opposite / adjacent",
      "Opposite side over adjacent side",
    ],
  ],
  "Trigonometric ratios in a right-angled triangle",
);

const solveFlow = flow(
  "Solving simultaneous linear equations",
  [
    ["Write equations", "Express both equations in standard form ax + by = c."],
    [
      "Choose method",
      "Use substitution if one variable has coefficient 1; use elimination otherwise.",
    ],
    [
      "Eliminate one variable",
      "Multiply equations so coefficients match, then add or subtract.",
    ],
    ["Solve for one variable", "Find the value of the remaining variable."],
    [
      "Back-substitute",
      "Substitute the found value into either original equation to get the other variable.",
    ],
    ["Check", "Verify the solution satisfies both original equations."],
  ],
  {
    caption: "Simultaneous equations give the point where two lines intersect.",
  },
);

/* ------------------------------------------------------------------ */
/* Strand: Algebra                                                      */
/* ------------------------------------------------------------------ */

export const algebra: StrandSeed = {
  slug: "algebra",
  title: "Algebra",
  subStrands: [
    {
      slug: "simultaneous-equations",
      title: "Simultaneous Equations",
      description:
        "Solve pairs of linear equations using substitution and elimination.",
      concepts: [
        makeConcept({
          slug: "solving-simultaneous-linear-equations",
          title: "Solving simultaneous linear equations",
          summary:
            "Use substitution and elimination to solve pairs of linear equations in two variables.",
          lesson: {
            objectives: [
              "Define simultaneous equations and their solution",
              "Solve by substitution when one coefficient is 1",
              "Solve by elimination when coefficients differ",
              "Check solutions in both equations",
            ],
            explanation: [
              "Simultaneous equations are two or more equations that must be true at the same time. Their solution is the pair of values that satisfies every equation. Graphically, it is the point where the lines intersect.",
              "The substitution method works best when one variable has coefficient 1. Rearrange one equation to make that variable the subject, then substitute the expression into the other equation. For example, if $x-y=1$, then $x=y+1$; substitute into $2x+3y=12$ to get $2(y+1)+3y=12$, then solve for $y$ and back-substitute for $x$.",
              "The elimination method works by making coefficients of one variable equal, then adding or subtracting to remove it. Multiply equations by constants so the coefficients match, then combine. The result is one equation in one variable, which is solved first, followed by back-substitution.",
              "Always check the solution by substituting both values into the original equations. A correct solution must satisfy both. If it does not, an arithmetic error has occurred.",
            ],
            keyFacts: [
              {
                title: "Simultaneous equations",
                statement:
                  "Two or more equations true at the same time; solution is the common point.",
              },
              {
                title: "Substitution",
                statement:
                  "Make one variable the subject and substitute into the other equation.",
              },
              {
                title: "Elimination",
                statement:
                  "Equalise coefficients and add/subtract to remove a variable.",
              },
              {
                title: "Check",
                statement:
                  "Verify the solution satisfies both original equations.",
              },
            ],
            workedExample: {
              problem: "Solve $2x+3y=12$ and $x-y=1$.",
              steps: [
                "From $x-y=1$, get $x=y+1$.",
                "Substitute: $2(y+1)+3y=12$ → $2y+2+3y=12$ → $5y=10$ → $y=2$.",
                "Back-substitute: $x=2+1=3$.",
                "Check: $2(3)+3(2)=12$ and $3-2=1$. Both satisfied.",
              ],
              answer: "$x=3, y=2$",
            },
            commonMistakes: [
              "Substituting into the same equation used for rearrangement",
              "Forgetting to check the solution in both equations",
              "Sign errors when multiplying through by a negative number",
            ],
            realLifeLink:
              "Simultaneous equations model real problems: finding two unknown prices, mixing two solutions to get a target concentration, or balancing two budgets.",
            diagrams: [eliminationTable, solveFlow],
          },
          principles: [
            {
              kind: "definition",
              title: "Simultaneous equations",
              statement:
                "Two or more equations that must be satisfied by the same values of the variables.",
            },
            {
              kind: "principle",
              title: "Substitution",
              statement:
                "Isolate one variable and substitute its expression into the other equation.",
            },
            {
              kind: "principle",
              title: "Elimination",
              statement:
                "Equalise coefficients and add or subtract equations to remove a variable.",
            },
          ],
          questions: [
            vq({
              key: "math11-alg-1",
              difficulty: "foundation",
              prompt: "The solution of simultaneous equations is:",
              answer: mcq(
                [
                  "Any pair of numbers",
                  "The pair of values that satisfies all equations at the same time",
                  "The larger of the two variables",
                  "The sum of the equations",
                ],
                1,
              ),
              finalAnswer:
                "The pair of values that satisfies all equations at the same time",
              steps: [
                s(
                  "Simultaneous equations share a common solution",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "math11-alg-2",
              difficulty: "foundation",
              prompt: "Solve $x+y=5$ and $x-y=1$.",
              answer: text("x=3, y=2", "x = 3 and y = 2"),
              finalAnswer: "$x=3, y=2$",
              steps: [
                s(
                  "Add the equations: $2x=6$ → $x=3$",
                  "Eliminate $y$ by addition.",
                  "M1",
                ),
                s("Substitute: $3+y=5$ → $y=2$", "Back-substitute.", "A1"),
              ],
            }),
            vq({
              key: "math11-alg-3",
              difficulty: "standard",
              prompt: "Solve $3x+2y=12$ and $x+y=4$ using substitution.",
              answer: text("x=4, y=0", "x = 4 and y = 0"),
              finalAnswer: "$x=4, y=0$",
              steps: [
                s(
                  "From $x+y=4$, get $y=4-x$",
                  "Make one variable the subject.",
                  "M1",
                ),
                s(
                  "Substitute: $3x+2(4-x)=12$ → $3x+8-2x=12$ → $x=4$",
                  "Solve for $x$.",
                  "M1",
                ),
                s("$y=4-4=0$", "Back-substitute.", "A1"),
              ],
            }),
            vq({
              key: "math11-alg-4",
              difficulty: "standard",
              prompt: "Solve $2x+3y=7$ and $3x-2y=4$ by elimination.",
              answer: text("x=2, y=1", "x = 2 and y = 1"),
              finalAnswer: "$x=2, y=1$",
              steps: [
                s(
                  "Multiply eq1 by 2: $4x+6y=14$; multiply eq2 by 3: $9x-6y=12$",
                  "Equalise coefficients of $y$.",
                  "M1",
                ),
                s("Add: $13x=26$ → $x=2$", "Eliminate $y$.", "M1"),
                s(
                  "Substitute: $2(2)+3y=7$ → $3y=3$ → $y=1$",
                  "Back-substitute.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "math11-alg-5",
              difficulty: "advanced",
              prompt:
                "A cinema sells adult tickets at KSh 300 and child tickets at KSh 150. On a day, 200 tickets were sold for KSh 45,000. Find the number of adult and child tickets sold.",
              answer: text("adult=100, child=100", "100 adult and 100 child"),
              finalAnswer: "100 adult tickets and 100 child tickets",
              steps: [
                s(
                  "Let $a$ = adults, $c$ = children: $a+c=200$ and $300a+150c=45000$",
                  "Set up simultaneous equations.",
                  "M1",
                ),
                s(
                  "Simplify second: $2a+c=300$; subtract first: $a=100$",
                  "Solve for $a$.",
                  "M1",
                ),
                s("$c=200-100=100$", "Solve for $c$.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Geometry and Trigonometry                                    */
/* ------------------------------------------------------------------ */

export const geometryTrigonometry: StrandSeed = {
  slug: "geometry-and-trigonometry",
  title: "Geometry and Trigonometry",
  subStrands: [
    {
      slug: "trigonometric-ratios",
      title: "Trigonometric Ratios",
      description:
        "Use sine, cosine and tangent ratios to find missing sides and angles in right-angled triangles.",
      concepts: [
        makeConcept({
          slug: "trigonometric-ratios-in-right-angled-triangles",
          title: "Trigonometric ratios in right-angled triangles",
          summary:
            "Define sine, cosine and tangent and use them to solve for unknown sides and angles.",
          lesson: {
            objectives: [
              "Define sine, cosine and tangent ratios",
              "Label opposite, adjacent and hypotenuse correctly",
              "Use ratios to find missing sides and angles",
              "Apply inverse trigonometric functions",
            ],
            explanation: [
              "Trigonometry studies relationships between sides and angles in triangles. In a right-angled triangle, the three primary ratios are defined for a given acute angle $\\theta$: sine ($\\sin\\theta$), cosine ($\\cos\\theta$) and tangent ($\\tan\\theta$).",
              "The hypotenuse is always the side opposite the right angle and is the longest side. The opposite side is opposite the angle $\\theta$; the adjacent side is next to $\\theta$ and is not the hypotenuse. Mixing up opposite and adjacent is the most common error.",
              "To find a missing side, choose the ratio that uses the known side and the unknown side. For example, if you know the hypotenuse and want the opposite side, use $\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$. To find a missing angle, use the inverse functions: $\\theta=\\sin^{-1}(\\frac{\\text{opposite}}{\\text{hypotenuse}})$.",
              "Trigonometry solves real problems: measuring heights of buildings, distances across rivers, and slopes. Always draw a clear diagram, label the sides relative to the angle, and choose the correct ratio.",
            ],
            keyFacts: [
              {
                title: "Sine",
                statement:
                  "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
              },
              {
                title: "Cosine",
                statement:
                  "$\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$",
              },
              {
                title: "Tangent",
                statement:
                  "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$",
              },
              {
                title: "Inverse",
                statement:
                  "$\\theta=\\sin^{-1}, \\cos^{-1}, \\tan^{-1}$ of the ratio",
              },
            ],
            workedExample: {
              problem:
                "In a right-angled triangle, the angle $\\theta=30^\\circ$, the hypotenuse is 10 cm. Find the opposite side.",
              steps: [
                "Opposite side = hypotenuse × $\\sin\\theta$.",
                "Opposite = $10\\sin30^\\circ = 10 \\times 0.5 = 5$ cm.",
              ],
              answer: "5 cm",
            },
            commonMistakes: [
              "Swapping opposite and adjacent sides",
              "Using degrees in calculator when it is set to radians (or vice versa)",
              "Forgetting that tangent does not involve the hypotenuse",
            ],
            realLifeLink:
              "Surveyors use trigonometry to measure inaccessible heights and distances, such as the height of a tower or the width of a river.",
            diagrams: [trigTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Sine",
              statement:
                "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
            },
            {
              kind: "definition",
              title: "Cosine",
              statement:
                "$\\cos\\theta=\\frac{\\text{adjacent}}{\\text{hypotenuse}}$",
            },
            {
              kind: "definition",
              title: "Tangent",
              statement:
                "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$",
            },
          ],
          questions: [
            vq({
              key: "math11-trig-1",
              difficulty: "foundation",
              prompt:
                "In a right-angled triangle, $\\sin\\theta$ is defined as:",
              answer: mcq(
                [
                  "$\\frac{\\text{adjacent}}{\\text{hypotenuse}}$",
                  "$\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
                  "$\\frac{\\text{opposite}}{\\text{adjacent}}$",
                  "$\\frac{\\text{hypotenuse}}{\\text{opposite}}$",
                ],
                1,
              ),
              finalAnswer:
                "$\\sin\\theta=\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
              steps: [
                s(
                  "Sine is opposite over hypotenuse",
                  "Recall the definition.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "math11-trig-2",
              difficulty: "foundation",
              prompt:
                "If the hypotenuse is 13 cm and the opposite side is 5 cm, find $\\sin\\theta$.",
              answer: num(0.3846, undefined, 0.001),
              finalAnswer: "$\\sin\\theta \\approx 0.385$",
              steps: [
                s(
                  "$\\sin\\theta=\\frac{5}{13}$",
                  "Apply the sine ratio.",
                  "M1",
                ),
                s("$=0.3846$", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "math11-trig-3",
              difficulty: "standard",
              prompt:
                "A ladder leans against a wall. The angle with the ground is $60^\\circ$ and the ladder is 8 m long. Find the height reached on the wall.",
              answer: num(6.928, "m", 0.01),
              finalAnswer: "6.93 m",
              steps: [
                s(
                  "Height = ladder × $\\sin60^\\circ$",
                  "Use sine ratio.",
                  "M1",
                ),
                s("$8 \\times 0.866 = 6.928$ m", "Calculate.", "A1"),
              ],
            }),
            vq({
              key: "math11-trig-4",
              difficulty: "standard",
              prompt:
                "In a right-angled triangle, the adjacent side is 4 cm and the opposite side is 3 cm. Find angle $\\theta$.",
              answer: num(36.87, "°", 0.01),
              finalAnswer: "$\\theta \\approx 36.87^\\circ$",
              steps: [
                s("$\\tan\\theta=\\frac{3}{4}$", "Use tangent ratio.", "M1"),
                s(
                  "$\\theta=\\tan^{-1}(0.75) \\approx 36.87^\\circ$",
                  "Use inverse tangent.",
                  "A1",
                ),
              ],
            }),
            vq({
              key: "math11-trig-5",
              difficulty: "advanced",
              prompt:
                "From a point on the ground 50 m from the base of a tower, the angle of elevation to the top is $40^\\circ$. Calculate the height of the tower.",
              answer: num(41.95, "m", 0.01),
              finalAnswer: "41.95 m",
              steps: [
                s(
                  "Height = distance × $\\tan40^\\circ$",
                  "Use tangent ratio.",
                  "M1",
                ),
                s("$50 \\times 0.8391 = 41.95$ m", "Calculate.", "A1"),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Strand: Statistics and Probability                                   */
/* ------------------------------------------------------------------ */

const groupedTable = table(
  ["Class interval", "Frequency"],
  [
    ["20–29", "4"],
    ["30–39", "8"],
    ["40–49", "6"],
    ["50–59", "2"],
  ],
  "Grouped frequency distribution of test scores",
);

export const statisticsAndProbability: StrandSeed = {
  slug: "statistics-and-probability",
  title: "Statistics and Probability",
  subStrands: [
    {
      slug: "data-handling",
      title: "Data Handling",
      description:
        "Organise and present data using frequency tables and measures of central tendency.",
      concepts: [
        makeConcept({
          slug: "frequency-tables-and-central-tendency",
          title: "Frequency tables and central tendency",
          summary:
            "Construct frequency tables and calculate mean, median and mode.",
          lesson: {
            objectives: [
              "Construct a frequency table from raw data",
              "Calculate mean, median and mode",
              "Interpret grouped frequency data",
            ],
            explanation: [
              "Statistics is the study of collecting, organising and interpreting data. A frequency table shows how often each value occurs, making raw data easier to analyse.",
              "The mean is the average: add all values and divide by the number of values. The median is the middle value when data is arranged in order. The mode is the most frequent value. Each gives a different view of the 'typical' value.",
              "For grouped data, we use class intervals (ranges) and midpoints to estimate measures. The modal class is the interval with the highest frequency.",
              "Choosing the right measure matters: mean is affected by extreme values, median resists outliers, and mode shows the most common value. For skewed data like income, median is often better.",
            ],
            keyFacts: [
              {
                title: "Mean",
                statement: "Sum of values divided by the number of values.",
              },
              {
                title: "Median",
                statement: "The middle value when data is arranged in order.",
              },
              {
                title: "Mode",
                statement: "The most frequently occurring value.",
              },
              {
                title: "Modal class",
                statement: "The class interval with the highest frequency.",
              },
            ],
            workedExample: {
              problem: "Find the mean, median and mode of 4, 7, 7, 9, 10.",
              steps: [
                "Mean: $(4+7+7+9+10)/5 = 37/5 = 7.4$",
                "Median: middle value is 7.",
                "Mode: 7 appears most often.",
              ],
              answer: "Mean = 7.4, median = 7, mode = 7",
            },
            commonMistakes: [
              "Forgetting to arrange data before finding the median",
              "Confusing mean with median — mean is affected by extreme values",
              "Using raw frequencies instead of midpoints for grouped data",
            ],
            realLifeLink:
              "Kenyan exam boards report mean scores to compare school performance; median shows typical performance without extreme outliers.",
            diagrams: [groupedTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Mean",
              statement: "The average: sum of values divided by count.",
            },
            {
              kind: "definition",
              title: "Median",
              statement: "The middle value of ordered data.",
            },
            {
              kind: "definition",
              title: "Mode",
              statement: "The most frequent value.",
            },
          ],
          questions: [
            vq({
              key: "math11-stat-1",
              difficulty: "foundation",
              prompt: "Find the mean of 3, 5, 7, 9, 11.",
              answer: num(7),
              finalAnswer: "7",
              steps: [
                s("Sum = 3+5+7+9+11 = 35", "Add values.", "M1"),
                s("Mean = 35/5 = 7", "Divide by count.", "A1"),
              ],
            }),
            vq({
              key: "math11-stat-2",
              difficulty: "foundation",
              prompt:
                "Study the table. Which class interval is the modal class?",
              diagram: groupedTable,
              answer: mcq(["20–29", "30–39", "40–49", "50–59"], 1),
              finalAnswer: "30–39",
              steps: [
                s(
                  "Modal class has the highest frequency: 8",
                  "Find highest frequency.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "math11-stat-3",
              difficulty: "standard",
              prompt: "Find the median of 12, 5, 18, 3, 15.",
              answer: num(12),
              finalAnswer: "12",
              steps: [
                s("Arrange: 3, 5, 12, 15, 18", "Order the data.", "M1"),
                s("Median = middle value = 12", "Identify middle.", "A1"),
              ],
            }),
            vq({
              key: "math11-stat-4",
              difficulty: "standard",
              prompt: "Find the mode of 2, 4, 4, 6, 8, 4, 10.",
              answer: num(4),
              finalAnswer: "4",
              steps: [
                s(
                  "4 appears three times, more than any other",
                  "Find most frequent.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "math11-stat-5",
              difficulty: "advanced",
              prompt:
                "A class of 20 students scored a mean of 65. If 5 students are absent and the mean of those present is 68, what was the total score of all 20 students if the absent 5 scored 0?",
              answer: text(
                "the question is ambiguous; if absent scored 0, total = 15×68 = 1020",
              ),
              finalAnswer: "1020 (15 present students × 68)",
              steps: [
                s(
                  "15 students present × 68 = 1020",
                  "Compute present total.",
                  "M1",
                ),
                s(
                  "Absent scored 0, so total = 1020",
                  "Add absent contribution.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
    {
      slug: "probability",
      title: "Probability",
      description: "Calculate probabilities of simple and compound events.",
      concepts: [
        makeConcept({
          slug: "basic-probability",
          title: "Basic probability",
          summary: "Calculate the probability of single and compound events.",
          lesson: {
            objectives: [
              "Define probability",
              "Calculate probability of single events",
              "Calculate probability of independent events",
            ],
            explanation: [
              "Probability measures the likelihood of an event occurring, expressed as a number between 0 and 1. A probability of 0 means impossible; 1 means certain; 0.5 means equally likely.",
              "For a single event, probability = number of favourable outcomes / total possible outcomes. When rolling a fair die, P(rolling a 6) = 1/6. When tossing a coin, P(heads) = 1/2.",
              "For independent events (events that do not affect each other), probabilities multiply. The probability of two heads in two coin tosses is $0.5 \\times 0.5 = 0.25$. For mutually exclusive events, probabilities add.",
              "Probability helps predict outcomes in games, weather, insurance and quality control. Understanding it helps make informed decisions under uncertainty.",
            ],
            keyFacts: [
              {
                title: "Probability",
                statement:
                  "Likelihood of an event, from 0 (impossible) to 1 (certain).",
              },
              {
                title: "Single event",
                statement: "Favourable outcomes / total outcomes.",
              },
              {
                title: "Independent events",
                statement:
                  "Probabilities multiply when events don't affect each other.",
              },
              {
                title: "Mutually exclusive",
                statement:
                  "Events that cannot happen together; probabilities add.",
              },
            ],
            workedExample: {
              problem:
                "A bag has 3 red and 7 blue marbles. Find P(drawing a red marble).",
              steps: [
                "Total marbles = 10; favourable = 3.",
                "P(red) = 3/10 = 0.3.",
              ],
              answer: "0.3 or 3/10",
            },
            commonMistakes: [
              "Confusing probability with percentage — probability is 0 to 1",
              "Adding probabilities for independent events instead of multiplying",
              "Forgetting to simplify fractions",
            ],
            realLifeLink:
              "Kenyan insurance companies use probability to calculate premiums; farmers use it to predict rainfall and crop outcomes.",
            diagrams: [groupedTable],
          },
          principles: [
            {
              kind: "definition",
              title: "Probability",
              statement:
                "The likelihood of an event occurring, expressed as 0 to 1.",
            },
            {
              kind: "principle",
              title: "Single event",
              statement: "P = favourable outcomes / total outcomes.",
            },
            {
              kind: "principle",
              title: "Independent events",
              statement:
                "Multiply probabilities for events that don't affect each other.",
            },
          ],
          questions: [
            vq({
              key: "math11-prob-1",
              difficulty: "foundation",
              prompt: "A fair die is rolled. What is P(rolling a 6)?",
              answer: num(0.1667, "", 0.001),
              finalAnswer: "1/6 ≈ 0.167",
              steps: [
                s(
                  "P(6) = 1 favourable / 6 total = 1/6",
                  "Apply formula.",
                  "B1",
                ),
              ],
            }),
            vq({
              key: "math11-prob-2",
              difficulty: "foundation",
              prompt:
                "A bag contains 5 red and 15 blue balls. Find P(drawing a red ball).",
              answer: num(0.25),
              finalAnswer: "0.25 or 1/4",
              steps: [
                s("P(red) = 5/(5+15) = 5/20 = 0.25", "Apply formula.", "B1"),
              ],
            }),
            vq({
              key: "math11-prob-3",
              difficulty: "standard",
              prompt: "Two coins are tossed. Find P(both heads).",
              answer: num(0.25),
              finalAnswer: "0.25 or 1/4",
              steps: [
                s("P(heads) = 0.5 for each toss", "Single probability.", "M1"),
                s("Independent: 0.5 × 0.5 = 0.25", "Multiply.", "A1"),
              ],
            }),
            vq({
              key: "math11-prob-4",
              difficulty: "standard",
              prompt:
                "A spinner has 8 equal sections: 3 red, 3 blue, 2 yellow. Find P(landing on yellow).",
              answer: num(0.25),
              finalAnswer: "0.25 or 1/4",
              steps: [s("P(yellow) = 2/8 = 0.25", "Apply formula.", "B1")],
            }),
            vq({
              key: "math11-prob-5",
              difficulty: "advanced",
              prompt:
                "A card is drawn from a standard 52-card deck, then replaced. Find P(drawing a heart then a king).",
              answer: num(0.0192, "", 0.0001),
              finalAnswer: "1/52",
              steps: [
                s(
                  "P(heart) = 13/52 = 0.25; P(king) = 4/52 ≈ 0.0769",
                  "Single probabilities.",
                  "M1",
                ),
                s(
                  "Independent (replaced): 0.25 × 0.0769 ≈ 0.0192",
                  "Multiply.",
                  "A1",
                ),
              ],
            }),
          ],
        }),
      ],
    },
  ],
};
